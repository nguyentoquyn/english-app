import {createHash} from "node:crypto";
import {normalizeAnswer} from "@/content/grade";
import {studyDay} from "@/lib/time";
import {reviewWord} from "@/lib/study";
import {recallCase} from "@/lib/recall";
import {z} from "zod";
import {requireUser} from "@/lib/session";
import {getSqlite} from "@/lib/db";
import {canOpenUnit,passedIds,submitMock} from "@/lib/study";
import {readPractice} from "@/lib/practice-state";
import {units} from "@/content/course";
import {mockById} from "@/content/mock";
import {activityById} from "@/content/index";
import {wordById} from "@/content/lexicon";

const submission=z.object({operation:z.uuid(),seconds:z.int().nonnegative(),ids:z.array(z.string()),
  answers:z.record(z.string(),z.string().max(2000))});

export async function POST(request:Request){
  const fail=(status:number)=>Response.json({ok:false},{status});
  if(request.headers.get("x-practice")!=="1" || request.headers.get("sec-fetch-site")==="cross-site") return fail(403);
  const user=await requireUser();
  if(!user) return fail(401);
  const owner=user.session.user.id,db=getSqlite();
  const body=await request.json().catch(()=>null);
  if(body?.owner!==owner) return fail(403);
  function snapshot(key:string){
    const card=db.prepare("SELECT * FROM card WHERE userId=? AND wordKey=?").get(owner,key) as {lastReview:number}|undefined;
    const stats=db.prepare("SELECT min(createdAt) firstAt,min(CASE WHEN skill='recall7' THEN createdAt END) tested FROM study_event WHERE userId=? AND itemKey=? AND skill IN ('vocab','recall','recall7')").get(owner,key) as {firstAt:number|null;tested:number|null};
    return {card,...stats};
  }
  if(body.recall){
    const parsed=z.object({operation:z.uuid(),key:z.string().max(200),answer:z.string().max(200),at:z.int().positive().max(Date.now()+300000)}).safeParse(body.recall);
    if(!parsed.success)return fail(400);
    const {operation,key,answer,at}=parsed.data;
    const word=wordById.get(key);
    if(!word)return fail(404);
    return db.transaction(()=>{
      if(!db.prepare("SELECT 1 FROM offline_receipt WHERE userId=? AND operation=?").get(owner,operation)){
        const {card,firstAt,tested}=snapshot(key);
        const hit=!!answer.trim() && normalizeAnswer(answer)===normalizeAnswer(word.word);
        const skill=firstAt && at-firstAt>=604800000 && (!tested||at<tested)?"recall7":"recall";
        if(card?.lastReview && card.lastReview>=at){
          db.prepare("INSERT INTO study_event(id,userId,day,skill,itemKey,correct,xp,seconds,createdAt) VALUES(?,?,?,?,?,?,0,12,?)")
            .run(crypto.randomUUID(),owner,studyDay(new Date(at)),skill,key,+hit,at);
        }else if(!reviewWord(owner,key,hit?3:1,skill,new Date(at)).ok)return fail(422);
        db.prepare("INSERT INTO offline_receipt VALUES (?,?,?)").run(owner,operation,Date.now());
      }
      return Response.json({ok:true,...snapshot(key)});
    }).immediate();
  }
  if(body.deck===true){
    const ids=z.array(z.string()).max(5000).safeParse(body.keys);
    if(!ids.success)return fail(400);
    return Response.json({deck:Object.fromEntries([...new Set(ids.data)].filter(k=>wordById.has(k)).map(k=>
      [k,{...snapshot(k),context:recallCase(wordById.get(k)!.word.toLowerCase())}]))});
  }
  const paper=mockById.get(body.paper);
  if(!paper) return fail(404);
  const ids=paper.activityIds.filter(id=>activityById.has(id));
  if(body.download===true){
    const passed=passedIds(owner);
    const lessons=body.full===true?units.filter(u=>u.activities.length && canOpenUnit(u.id,user.profile.startUnitId,passed)).map(u=>{
      const state=readPractice(db,owner,u.id,u.activities.map(a=>a.id));
      const index=state.index===state.ids.length?0:state.index;
      return {unit:u.id,title:u.titleVi,activities:u.activities,ids:state.ids,index,revision:state.revision,
        draft:index===state.index?state.answers[state.ids[index]]:undefined,queue:[],dialogue:u.dialogue,
        words:u.words.map(key=>wordById.get(key)).filter(Boolean)};
    }):[];
    const exam={unit:"exam-"+paper.id,paper:paper.id,title:paper.title,minutes:paper.minutes,ids,
      activities:ids.map(id=>activityById.get(id)),queue:[],index:0};
    if(body.parts===true){
      const batches=[[exam],...Array.from({length:Math.ceil(lessons.length/6)},(_,i)=>lessons.slice(i*6,i*6+6))];
      const chunks=batches.map(items=>{
        const json=JSON.stringify(items);
        return {json,bytes:Buffer.byteLength(json),hash:createHash("sha256").update(json).digest("hex")};
      });
      if(body.part!==undefined){
        const chunk=Number.isInteger(body.part)?chunks[body.part]:null;
        if(!chunk||body.hash!==chunk.hash)return fail(409);
        return new Response(chunk.json,{headers:{"Content-Type":"application/json","Cache-Control":"no-store"}});
      }
      return Response.json({owner,count:lessons.length,parts:chunks.map(({bytes,hash})=>({bytes,hash}))},{headers:{"Cache-Control":"no-store"}});
    }
    return Response.json({owner,lessons,exam},{headers:{"Cache-Control":"no-store"}});
  }
  const input=submission.safeParse(body);
  if(!input.success) return fail(400);
  const {operation,seconds,answers}=input.data;
  return db.transaction(()=>{
    if(db.prepare("SELECT 1 FROM offline_receipt WHERE userId=? AND operation=?").get(owner,operation))
      return Response.json({ok:true,duplicate:true});
    if(JSON.stringify(ids)!==JSON.stringify(input.data.ids)) return fail(409);
    const result=submitMock(owner,paper.id,answers,Math.max(1,Math.min(seconds,paper.minutes*60)));
    if(!result.ok) return fail(422);
    db.prepare("INSERT INTO offline_receipt VALUES (?,?,?)").run(owner,operation,Date.now());
    return Response.json({ok:true,score:result.score});
  }).immediate();
}
