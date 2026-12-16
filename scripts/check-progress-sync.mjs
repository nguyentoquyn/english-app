import assert from "node:assert/strict";

// Use only against a disposable local Next server and its test database.
const base="http://127.0.0.1:32781";
const login=await fetch(base+"/api/auth/sign-in/anonymous",{method:"POST",headers:{Origin:base,"Content-Type":"application/json"},body:"{}"});
assert.equal(login.status,200);
const cookie=login.headers.getSetCookie().map(s=>s.split(";")[0]).join("; ");
const send=async (body,status=200)=>{
  const response=await fetch(base+"/api/progress-sync",{method:"POST",headers:{cookie,"X-Practice":"1","Content-Type":"application/json"},body:JSON.stringify(body)});
  assert.equal(response.status,status);
  return response.json();
};
const {owner}=await send({read:true});
assert.ok(owner);
const now=Date.now();
const attempt={score:90,total:10,correct:9};
const payload={owner,events:[{id:crypto.randomUUID(),xp:10,skill:"grammar",day:new Date().toISOString().slice(0,10),seconds:15,createdAt:now,correct:true}],
  mocks:[{...attempt,id:crypto.randomUUID(),detail:JSON.stringify([{id:"q1",correct:true}]),paperId:"example",title:"A1",seconds:30,createdAt:now}],
  cards:[{wordKey:"hello",due:now+10000,lastReview:now,stability:1,difficulty:5,scheduledDays:1,learningSteps:0,reps:2,lapses:0,state:2}],
  badges:[{badgeId:"mock",earnedAt:now}],
  progress:[{...attempt,unitId:"a1-hello",status:"passed",updatedAt:now}]};
await send({...payload,owner:"wrong"},403);
await send({...payload,events:[{...payload.events[0],xp:-1}]},400);
await send(payload);
payload.cards[0].lastReview-=1000;
payload.cards[0].due=now;
payload.progress[0].status="started";
payload.badges[0].earnedAt+=100;
const result=await send(payload);
assert.equal(result.events.length,1);
assert.equal(result.events[0].xp,10);
assert.equal(result.mocks.length,1);
assert.equal(result.mocks[0].detail,payload.mocks[0].detail);
assert.equal(result.cards[0].due,now+10000);
assert.equal(result.progress[0].status,"passed");
assert.equal(result.badges[0].earnedAt,now);
console.log("Progress merge checks passed");

const session={id:crypto.randomUUID(),started:now,position:0,done:false,lesson:"a1-hello",title:"Chào",tasks:"lesson:3,write:2"};
const snapshot={owner,sessionOnly:true,session};
assert.equal((await send(snapshot)).session.id,session.id);
assert.equal((await send({...payload,session:{...session,position:1}})).session.position,1);
assert.equal((await send(snapshot)).session.position,1);
assert.equal((await send({...snapshot,session:{...session,position:1,done:true}})).session.done,true);
assert.equal((await send(payload)).session.done,true);
await send({...snapshot,session:{...session,tasks:"unknown:3,write:2"}},400);
console.log("Session merge and completion checks passed");

const submitMemory=async (recall,expected=200,account=owner)=>{
  const response=await fetch(base+"/api/studio",{method:"POST",headers:{cookie,"X-Practice":"1","Content-Type":"application/json"},
    body:JSON.stringify({owner:account,recall})});
  assert.equal(response.status,expected);
  return response.json();
};
const event={operation:crypto.randomUUID(),key:"hello",answer:"hello",at:now+1};
await submitMemory(event,403,"other");
await submitMemory({...event,at:now+86400000},400);
const first=await submitMemory(event);
assert.equal(first.card.reps,3);
assert.equal(first.card.lastReview,event.at);
assert.deepEqual((await submitMemory(event)).card,first.card);
const older=await submitMemory({...event,operation:crypto.randomUUID(),answer:"",at:now-5000});
assert.deepEqual(older.card,first.card);
const merged=await send(payload);
assert.equal(merged.events.filter(e=>e.skill==="recall").length,2);
assert.equal(merged.events.filter(e=>e.skill==="recall").reduce((sum,e)=>sum+e.xp,0),0);
console.log("Recall replay, timestamp, account and stale schedule checks passed");

const pageRequest={owner,eventsOnly:true,protocol:2,events:[],after:0,mocks:[],cards:[],badges:[],progress:[]};
const changes=Array.from({length:250},(_,i)=>({...payload.events[0],id:crypto.randomUUID(),createdAt:now-i}));
const uploaded=await send({...pageRequest,events:changes});
assert.equal(uploaded.events.length,250);
assert.equal(uploaded.more,true);
const replay=await send({...pageRequest,events:changes});
assert.equal(replay.after,uploaded.after);
const tail=await send({...pageRequest,after:uploaded.after});
assert.equal(tail.more,false);
assert.equal(new Set([...tail.events,...uploaded.events].map(e=>e.id)).size,253);
const late={...changes[0],id:crypto.randomUUID(),createdAt:now-604800000};
const delta=await send({...pageRequest,after:tail.after,events:[late]});
assert.deepEqual(delta.events.map(e=>e.id),[late.id]);
assert.equal((await send({...pageRequest,after:delta.after})).events.length,0);
await send({...pageRequest,after:-1},400);
console.log("Paged sync, interrupted replay and older timestamps passed");
