import assert from "node:assert/strict";
import {dailyPlan} from "../lib/daily-plan.ts";
const lesson={title:"Lesson",hint:"Resume",url:"/bai/test"};
let count=0;
for(const minutes of [5,15,30]) for(const quiet of [true,false])
for(const resume of [lesson,undefined]) for(const due of [0,300]) for(const errors of [0,40]){
  const {steps}=dailyPlan({resume,due,errors},minutes,quiet);
  assert.equal(steps.reduce((a,b)=>a+b.minutes,0),minutes);
  assert.equal(steps.at(-1).url,quiet?"/viet":"/noi");
  if(resume)assert.equal(steps[0].url,resume.url);
  else if(due)assert.match(steps[0].url,/^\/on-tap\?budget=/);
  else if(errors)assert.match(steps[0].url,/mode=errors&budget=/);
  count++;
}
console.log(count,"daily plan combinations passed");
