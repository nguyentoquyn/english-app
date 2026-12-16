import {simulationSets} from "@/content/data/toeic-simulation";
import {internationalSets} from "@/content/data/toeic-international";
import {advancedSets} from "@/content/data/toeic-advanced";
import assert from "node:assert/strict";
import { mockById } from "@/content/mock";
import { activityById } from "@/content/index";
import { gradeActivity } from "@/content/grade";
import { optionOrder } from "@/public/offline-order.js";
const full = mockById.get("mock-toeic-200")!;
const ids = [6,25,39,30,30,16,54].flatMap((size,i)=>{
 const part=mockById.get("mock-toeic-p"+(i+1))!;
 assert.equal(part.activityIds.length,size);
 return part.activityIds;
});
assert.deepEqual(ids,full.activityIds);
assert.equal(new Set(ids).size,200);
const positions=[0,0,0,0];
for(const id of ids){
 const a=activityById.get(id)!;
 assert.ok(a.type==="choice"||a.type==="listen");
 const order=optionOrder(id,a.options.length);
 assert.equal(new Set(order).size,a.options.length);
 const pos=order.findIndex(i=>gradeActivity(a,String(i)).correct);
 assert.ok(pos>=0);
 positions[pos]++;
}
assert.ok(positions.every(n=>n>20));
console.log("Correct answer positions",positions);
import {toeicEditions} from "@/content/data/toeic-studio";
import {photoUrl} from "@/public/offline-order.js";
import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
for(const {code,activities} of [...simulationSets,...internationalSets,...advancedSets,...toeicEditions]){
 assert.equal(activities.length,200);
 assert.deepEqual([1,2,3,4,5,6,7].map(n=>activities.filter(a=>a.id.startsWith("exam-toeic200-p"+n+"-")).length),[6,25,39,30,30,16,54]);
 const audio=new Set<string>();
 for(const [i,a] of activities.entries()){
  assert.ok(a.type==="listen"||a.type==="choice");
  assert.equal(new Set(a.options).size,a.options.length);
  assert.ok(gradeActivity(a,String(a.answer)).correct);
  if(i<6)assert.ok(readFileSync("public"+photoUrl(a.id)).length>1000);
  if(i<100){
   assert.ok(a.type==="listen");
   const hash=createHash("sha256").update(a.say).digest("hex");
   assert.equal(readFileSync("data/audio/"+hash+".wav").toString("ascii",0,4),"RIFF");
   audio.add(hash);
  }
 }
 console.log(code,audio.size,"audio tracks");
}

const fingerprints=new Set<string>();
const recordings=new Set<string>();
for(const {activities} of [...simulationSets,...internationalSets,...toeicEditions,...advancedSets]){
 for(const a of activities){
  if(a.type!=="choice"&&a.type!=="listen")throw Error(a.id);
  const fingerprint=JSON.stringify([a.prompt,a.type==="listen"?a.say:"",[...a.options].sort()]);
  assert.ok(!fingerprints.has(fingerprint),a.id);
  fingerprints.add(fingerprint);
  if(a.type==="listen"&&a.id.includes("-p3-")&&a.say.includes("\n")){
   const file="data/audio/"+createHash("sha256").update(a.say).digest("hex")+".wav";
   const wav=readFileSync(file);
   assert.ok(wav.length>32000*4);
   recordings.add(file);
  }
 }
}
console.log(fingerprints.size,"distinct items",recordings.size,"dialogue files");

const stimuli=new Map<string,string>();
const photos=new Set<string>();
const pairs:string[]=[];
for(const {code,activities} of simulationSets){
 const tracks=new Set<string>();
 for(const [index,a] of activities.entries()){
  if(index<6)photos.add(createHash("sha256").update(readFileSync("public"+photoUrl(a.id))).digest("hex"));
  if(a.type==="listen"){
   const hash=createHash("sha256").update(a.say).digest("hex");
   const wav=readFileSync("data/audio/"+hash+".wav");
   const duration=(wav.length-44)/wav.readUInt32LE(28);
   assert.ok(duration>2&&duration<(index<6?30:index<31?23:84),a.id);
   if(index<31){
    assert.deepEqual([...a.say.matchAll(/\(([A-D])\)/g)].map(m=>m[1]),a.options);
    assert.deepEqual(optionOrder(a.id,a.options.length),a.options.map((_,i)=>i));
   }
   tracks.add(hash);
  }
  const raw=a.type==="listen"?a.say:a.prompt.split(/\nChoose |\n\n(?=What |Which |Who |Why |Where |How )/)[0];
  const key=raw.toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/ +/g," ").trim();
  if(stimuli.get(key)===code)continue;
  assert.ok(!stimuli.has(key),a.id);
  const grams=(line:string)=>new Set(line.split(" ").slice(2).map((_,i)=>line.split(" ").slice(i,i+3).join(" ")));
  const x=grams(key);
  for(const [line,set] of stimuli){
   if(set===code)continue;
   const y=grams(line);
   const common=[...x].filter(token=>y.has(token)).length;
   if(common/(x.size+y.size-common)>.55)pairs.push(a.id+" "+line.slice(0,40));
  }
  stimuli.set(key,code);
 }
 assert.equal(tracks.size,54);
}
assert.equal(photos.size,18);
console.log("Distinct photos",photos.size,"similar passages across K/L/M",pairs);
