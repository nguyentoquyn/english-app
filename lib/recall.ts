import {getSqlite} from "@/lib/db";
import {faceFrom} from "@/lib/study";
import cases from "@/mobile/android/app/src/main/assets/recall.json";

export function recallTarget(owner:string){
  const row=getSqlite().prepare(`SELECT c.wordKey, c.lastReview,
    min(e.createdAt)<=? AND max(e.skill='recall7')=0 AS probe
    FROM card c JOIN study_event e ON c.userId=e.userId AND c.wordKey=e.itemKey
    AND e.skill IN ('vocab','recall','recall7')
    WHERE c.userId=? GROUP BY c.wordKey HAVING probe OR c.due<=?
    ORDER BY probe DESC,c.due,c.wordKey LIMIT 1`).get(Date.now()-604800000,owner,Date.now()) as
    {wordKey:string;probe:number;lastReview:number|null}|undefined;
  if(!row)return null;
  const face=faceFrom(owner,row.wordKey);
  if(!face)return null;
  const key=face.word.toLowerCase();
  const entry=Object.hasOwn(cases,key)?cases[key as keyof typeof cases]:null;
  const example=entry?.[0]||face.example;
  const gap=example.replace(new RegExp("(?<![a-zA-Z])"+face.word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![a-zA-Z])","gi"),"____");
  return {...row,word:face.word,vi:face.vi,example,tip:entry?.[1]??"",gap:gap===example?face.vi:gap};
}

export function recallStats(owner:string){
  return getSqlite().prepare(`SELECT count(*) total,coalesce(sum(correct),0) hits FROM (
    SELECT correct,row_number() OVER(PARTITION BY itemKey ORDER BY createdAt,id) n
    FROM study_event WHERE userId=? AND skill='recall7') WHERE n=1`).get(owner) as {total:number;hits:number};
}

export function recallCase(word:string){return Object.hasOwn(cases,word)?cases[word as keyof typeof cases]:undefined}
