import type Database from "better-sqlite3";

export type PracticeState = {revision:number; index:number; ids:string[]; graded?:string[]; answers:Record<string,string>};

export function readPractice(db: Database.Database, user:string, unit:string, ids:string[]): PracticeState {
  const row = db.prepare("SELECT revision,payload FROM practice_state WHERE userId=? AND unitId=?").get(user,unit) as {revision:number;payload:string}|undefined;
  if (row) {
    const data:PracticeState = JSON.parse(row.payload);
    if (JSON.stringify(data.ids) === JSON.stringify(ids)) return data;
  }
  const old = db.prepare("SELECT itemId FROM practice_cursor WHERE userId=? AND unitId=?").get(user,unit) as {itemId:string}|undefined;
  return {revision:row?.revision ?? 0,index:old ? Math.max(0,ids.indexOf(old.itemId)) : 0,ids,answers:{}};
}

export function savePractice(db:Database.Database,user:string,unit:string,ids:string[],index:number,answers:Record<string,string>,base:number,graded=false) {
  return db.transaction(() => {
    const current = readPractice(db,user,unit,ids);
    if (current.index === ids.length && ((graded && index===1) || (index===0 && current.revision===base))) {
      current.index=0;
      current.answers={};
      current.graded=[];
    }
    const same = current.revision === base;
    const merged = {...current.answers};
    const conflicts:string[] = [];
    if (!graded && current.index === ids.length && !same) return {state:current,conflicts:["completed"]};
    for (const [id,value] of Object.entries(answers)) {
      if (!ids.includes(id)) continue;
      const previous = merged[id];
      if (current.graded?.includes(id)) continue;
      if (!graded && previous !== undefined && previous !== value && !same) {
        conflicts.push(id);
        continue;
      }
      merged[id]=value;
    }
    if (conflicts.length) return {state:current,conflicts};
    const next = Math.max(current.index,index);
    if ((!graded || current.graded?.includes(ids[index-1])) && next === current.index && JSON.stringify(merged)===JSON.stringify(current.answers)) return {state:current,conflicts};
    const completed = new Set(current.graded);
    if (graded) completed.add(ids[index-1]);
    const state = {graded:[...completed],index:next,answers:merged,ids,revision:current.revision+1};
    db.prepare("INSERT OR REPLACE INTO practice_state VALUES (?,?,?,?)").run(user,unit,state.revision,JSON.stringify(state));
    if (next < ids.length) db.prepare("INSERT OR REPLACE INTO practice_cursor VALUES (?,?,?,?)").run(user,unit,ids[next],Date.now());
    else db.prepare("DELETE FROM practice_cursor WHERE userId=? AND unitId=?").run(user,unit);
    return {state,conflicts};
  })();
}
