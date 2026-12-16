import { requireUser } from "@/lib/session";
import { getSqlite } from "@/lib/db";
import { answerActivity, canOpenUnit, passedIds } from "@/lib/study";
import { unitById } from "@/content/course";
import { readPractice, savePractice } from "@/lib/practice-state";

export async function POST(request:Request) {
  const fail = (status:number) => Response.json({ok:false},{status});
  if (request.headers.get("x-practice") !== "1" || request.headers.get("sec-fetch-site")==="cross-site") return fail(403);
  const user = await requireUser();
  if (!user) return fail(401);
  const owner = user.session.user.id;
  const raw = await request.text();
  if(raw.length>128000) return fail(413);
  let body;
  try { body = JSON.parse(raw); } catch { return fail(400); }
  const unit = unitById.get(body?.unit);
  if (!unit || !unit.activities.length || !canOpenUnit(unit.id,user.profile.startUnitId,passedIds(owner))) return fail(404);
  const ids = unit.activities.map(a=>a.id);
  const db = getSqlite();
  if(body.read===true) return Response.json({owner,name:user.profile.displayName,state:readPractice(db,owner,unit.id,ids)});
  if(body.owner!==owner) return fail(403);
  const {index,answers,revision} = body;
  if(JSON.stringify(ids)!==JSON.stringify(body.ids) || !Number.isInteger(index) || index<0 || index>=ids.length ||
    !Number.isSafeInteger(revision) || !answers || typeof answers!=="object" || Array.isArray(answers) ||
    Object.entries(answers).some(([id,v])=>!ids.includes(id)||typeof v!=="string"||v.length>2000)) return fail(400);
  if (body.operation !== undefined) {
    const {operation, seconds, item} = body;
    if (typeof operation !== "string" || !/^[a-f0-9-]{36}$/.test(operation) ||
        !Number.isSafeInteger(seconds) || seconds < 0 || seconds > 600 ||
        ids[index] !== item || Object.keys(answers).length !== 1 ||
        !Object.hasOwn(answers,item) || !answers[item].trim()) return fail(400);
    const outcome = db.transaction(() => {
      const duplicate = db.prepare("SELECT 1 FROM offline_receipt WHERE userId=? AND operation=?").get(owner,operation);
      const before = readPractice(db,owner,unit.id,ids);
      if (duplicate) return {status:200,state:before,duplicate:true};
      // Never silently replace a different draft or start a second attempt on replay.
      const restart = before.index === ids.length && index === 0 && revision === before.revision;
      if (!restart && before.graded?.includes(item) && before.answers[item] === answers[item]) {
        db.prepare("INSERT INTO offline_receipt VALUES (?,?,?)").run(owner,operation,Date.now());
        return {status:200,state:before,duplicate:true};
      }
      if ((!restart && before.index > index) || (before.revision !== revision &&
          before.answers[item] !== undefined && before.answers[item] !== answers[item])) {
        return {status:409, state:before, conflicts:[item]};
      }
      const result = answerActivity(owner,item,answers[item],seconds);
      if (!result.ok) return {status:422};
      const {state} = savePractice(db,owner,unit.id,ids,index+1,answers,revision,true);
      db.prepare("INSERT INTO offline_receipt VALUES (?,?,?)").run(owner,operation,Date.now());
      return {status:200,state};
    }).immediate();
    return Response.json(outcome,{status:outcome.status});
  }
  const result = savePractice(db,owner,unit.id,ids,index,answers,revision);
  return Response.json(result,{status:result.conflicts.length?409:200});
}
