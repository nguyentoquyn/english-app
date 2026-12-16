import {studyDay,shiftDay} from "@/lib/time";
import {mergeBook,normalize,type Entry} from "@/lib/phrase-book";
import {newer,type Wire} from "@/lib/session-wire";
import { z } from "zod";
import { requireUser } from "@/lib/session";
import { getSqlite } from "@/lib/db";
import { wordById } from "@/content/lexicon";
import { unitById } from "@/content/course";

const id=z.string().min(1).max(256), count=z.int().nonnegative(), score=count.max(100);
const date=count.max(8640000000000000);
const result=z.object({correct:count,total:count,score});
const schema=z.object({
  events:z.array(z.object({id,day:z.iso.date(),skill:id,itemKey:id.optional(),correct:z.boolean().optional(),
    xp:count.max(100),seconds:count,createdAt:date})),
  mocks:z.array(result.extend({id,paperId:id,detail:z.string().refine(value=>{try{return Array.isArray(JSON.parse(value))}catch{return false}}).default("[]"),title:z.string().max(500),seconds:count,createdAt:date})),
  badges:z.array(z.object({badgeId:z.enum(["placement","lesson","streak7","words50","speak","write","dictation","checkpoint","mock","flight","pairs","gap","daily"]),earnedAt:date})),
  cards:z.array(z.object({wordKey:id,due:date,stability:z.number().nonnegative(),difficulty:z.number().nonnegative(),
    scheduledDays:z.number().nonnegative(),learningSteps:count,reps:count,lapses:count,state:count.max(3),lastReview:date.optional()})),
  progress:z.array(result.extend({unitId:id,status:z.enum(["passed","started"]),updatedAt:date}))
});

export async function POST(request:Request){
  const fail=(status:number)=>Response.json({ok:false},{status});
  if(request.headers.get("x-practice")!=="1" || request.headers.get("sec-fetch-site")==="cross-site") return fail(403);
  const user=await requireUser();
  if(!user) return fail(401);
  const owner=user.session.user.id, db=getSqlite();
  const raw=await request.text();
  if(raw.length>8000000) return fail(413);
  let body;
  try{ body=JSON.parse(raw) }catch{return fail(400)}
  if(body?.read===true) return Response.json({owner,name:user.profile.displayName});
  if(body?.owner!==owner) return fail(403);
      const insert=db.prepare("INSERT OR IGNORE INTO study_event(id,userId,day,skill,itemKey,correct,xp,seconds,createdAt) VALUES(?,?,?,'quest',?,NULL,?,0,?)");
      const grant=db.prepare("INSERT OR IGNORE INTO badge(userId,badgeId,earnedAt) VALUES (?,?,?)");
      const read=db.prepare("SELECT DISTINCT itemKey FROM study_event WHERE userId=? AND day=? AND skill='quest' AND itemKey IN ('flight','pairs','gap')");
      function award(id:string,day:string,xp:number){
        const time=Date.now();
        insert.run("quest:"+owner+":"+day+":"+id,owner,day,id,xp,time);
        grant.run(owner,id,time);
      }
  if(body.questsOnly===true){
    const today=studyDay();
    const parsed=z.array(z.object({id:z.enum(["flight","pairs","gap"]),day:z.iso.date().refine(d=>d<=today&&d>=shiftDay(today,-90))})).max(300).safeParse(body.wins);
    if(!parsed.success)return fail(400);
    return Response.json(db.transaction(()=>{
      for(const win of parsed.data){
        award(win.id,win.day,10);
        if(read.all(owner,win.day).length===3)award("daily",win.day,15);
      }
      const wins=(read.all(owner,today) as {itemKey:string}[]).map(r=>r.itemKey);
      return {owner,day:today,wins,...db.prepare("SELECT coalesce(sum(xp),0) AS xp FROM study_event WHERE userId=?").get(owner) as {xp:number}};
    }).immediate());
  }
  if(body.phrasesOnly===true){
    const stamp=count.max(Date.now()+300000);
    const text=z.string().trim().min(1).max(300);
    const parsed=z.array(z.object({en:text.refine(v=>!!normalize(v)),vi:text,at:stamp,
      deleted:z.boolean(),reviewed:stamp,level:count.max(5),due:date})).max(5000).safeParse(body.phrases);
    if(!parsed.success)return fail(400);
    db.exec("CREATE TABLE IF NOT EXISTS phrase_book (owner TEXT PRIMARY KEY, payload TEXT NOT NULL)");
    const phrases=db.transaction(()=>{
      const row=db.prepare("SELECT payload FROM phrase_book WHERE owner=?").get(owner) as {payload:string}|undefined;
      const book=mergeBook(row?JSON.parse(row.payload) as Entry[]:[],parsed.data);
      if(book.length>5000)return null;
      const data=JSON.stringify(book);
      if(data!==row?.payload)db.prepare("INSERT OR REPLACE INTO phrase_book VALUES (?,?)").run(owner,data);
      return book;
    }).immediate();
    return phrases?Response.json({owner,phrases}):fail(413);
  }
  const wire=z.object({id:z.uuid(),started:z.int().positive().max(Date.now()+300000),position:count,
    done:z.boolean(),lesson:z.string().max(150),title:z.string().max(500),tasks:z.string().max(200)});
  const incoming=wire.nullish().safeParse(body.session);
  if(!incoming.success) return fail(400);
  const candidate=incoming.data;
  if(candidate){
    const parts=candidate.tasks.split(",");
    if(parts.length<2 || parts.length>4 || candidate.position>=parts.length ||
      parts.some(t=>!/^(lesson|cards|errors|listen|read|write|sound|words|skill-[a-z_-]+):[1-9]$/.test(t)) ||
      ![5,15,30].includes(parts.reduce((sum,t)=>sum+Number(t.split(":")[1]),0)) ||
      (parts.some(t=>t.startsWith("lesson:"))&&!unitById.has(candidate.lesson))) return fail(400);
  }
  function mergeSession(){
    const row=db.prepare("SELECT payload FROM daily_session WHERE userId=?").get(owner) as {payload:string}|undefined;
    const current:Wire|null=row?JSON.parse(row.payload):null;
    if(!candidate || (current && !newer(candidate,current))) return current;
    db.prepare("INSERT OR REPLACE INTO daily_session VALUES (?,?)").run(owner,JSON.stringify(candidate));
    return candidate;
  }
  if(body.sessionOnly===true) return Response.json({owner,session:db.transaction(mergeSession).immediate()});
  const paged=body.protocol===2;
  if(paged && (!Number.isSafeInteger(body.after)||body.after<0||!Array.isArray(body.events)||body.events.length>250))return fail(400);
  const parsed=schema.safeParse(body);
  if(!parsed.success) return fail(400);
  const data=parsed.data;
  const snapshot=db.transaction(()=>{
    const event=db.prepare("INSERT OR IGNORE INTO study_event(id,userId,day,skill,itemKey,correct,xp,seconds,createdAt) VALUES (?,?,?,?,?,?,?,?,?)");
    for(const e of data.events){
      if(e.skill==="quest"){
        if(e.itemKey&&["pairs","gap","flight"].includes(e.itemKey)){
          award(e.itemKey,e.day,10);
          if(read.all(owner,e.day).length===3)award("daily",e.day,15);
        }
        continue;
      }
      event.run(e.id,owner,e.day,e.skill,e.itemKey??null,e.correct===undefined?null:Number(e.correct),e.xp,e.seconds,e.createdAt);
    }
    const mock=db.prepare("INSERT OR IGNORE INTO mock_attempt(id,userId,paperId,title,correct,total,score,seconds,createdAt,detail) VALUES (?,?,?,?,?,?,?,?,?,?)");
    for(const m of data.mocks) if(m.correct<=m.total) mock.run(m.id,owner,m.paperId,m.title,m.correct,m.total,m.score,m.seconds,m.createdAt,m.detail);
    const badge=db.prepare("INSERT INTO badge VALUES (?,?,?) ON CONFLICT(userId,badgeId) DO UPDATE SET earnedAt=min(earnedAt,excluded.earnedAt)");
    for(const b of data.badges) badge.run(owner,b.badgeId,b.earnedAt);
    const card=db.prepare(`INSERT INTO card VALUES (?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(userId,wordKey) DO UPDATE SET
      due=excluded.due,stability=excluded.stability,difficulty=excluded.difficulty,scheduledDays=excluded.scheduledDays,
      learningSteps=excluded.learningSteps,reps=excluded.reps,lapses=excluded.lapses,state=excluded.state,lastReview=excluded.lastReview
      WHERE (coalesce(excluded.lastReview,0),excluded.reps)>(coalesce(lastReview,0),reps)`);
    for(const c of data.cards) if(wordById.has(c.wordKey)) card.run(owner,c.wordKey,c.due,c.stability,c.difficulty,c.scheduledDays,c.learningSteps,c.reps,c.lapses,c.state,c.lastReview??null);
    const unit=db.prepare(`INSERT INTO unit_progress VALUES (?,?,?,?,?,?,?) ON CONFLICT(userId,unitId) DO UPDATE SET
      status=excluded.status,score=excluded.score,correct=excluded.correct,total=excluded.total,updatedAt=excluded.updatedAt
      WHERE (excluded.status='passed',excluded.score,excluded.updatedAt)>(status='passed',score,updatedAt)`);
    for(const p of data.progress) if(unitById.has(p.unitId) && p.correct<=p.total && (p.status!=="passed" || (p.total && p.correct*5>=p.total*4)))
      unit.run(owner,p.unitId,p.status,p.score,p.correct,p.total,p.updatedAt);
    const select=(fields:string,table:string)=>db.prepare("SELECT "+fields+" FROM "+table+" WHERE userId=?").all(owner);
    const batch=paged?db.prepare(`SELECT f.sequence,e.id,e.day,e.skill,e.itemKey,e.correct,e.xp,e.seconds,e.createdAt
      FROM event_feed f JOIN study_event e ON e.id=f.event AND e.userId=f.owner
      WHERE f.owner=? AND f.sequence>? ORDER BY f.sequence LIMIT 251`).all(owner,body.after) as {sequence:number}[]:[];
    const page=batch.slice(0,250);
    const delta={protocol:2,after:page.at(-1)?.sequence??body.after,more:batch.length>250,events:page};
    if(paged&&body.eventsOnly===true)return {owner,...delta,cards:[],badges:[],mocks:[],progress:[]};
    const cards=(db.prepare("SELECT * FROM card WHERE userId=?").all(owner) as {wordKey:string}[]).flatMap(c=>{
      const w=wordById.get(c.wordKey);
      return w?[{...c,word:w.word,vi:w.vi}]:[];
    });
    return {owner,session:mergeSession(),cards,...(paged?delta:{events:select("id,day,skill,itemKey,correct,xp,seconds,createdAt","study_event")}),
      mocks:select("id,paperId,title,correct,total,score,seconds,createdAt,detail","mock_attempt"),
      badges:select("badgeId,earnedAt","badge"),progress:select("unitId,status,score,correct,total,updatedAt","unit_progress")};
  }).immediate();
  return Response.json(snapshot,{headers:{"Cache-Control":"no-store"}});
}
