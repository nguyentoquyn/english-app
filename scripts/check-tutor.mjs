import fs from 'node:fs'
import { predict, diagnose } from '../public/offline-tutor.js'
const read = file => JSON.parse(fs.readFileSync('mobile/android/app/src/'+file,'utf8'))
const {scenes,rules}=read('main/assets/tutor.json')
const cases=read('test/resources/tutor-checks.json')
const nodes=scenes.flatMap(scene=>scene.nodes)
for(const [i,line,want] of cases){
  const got=i<0?diagnose(rules,line).map(r=>rules.indexOf(r)):predict(nodes[i].options,line)
  if(JSON.stringify(got)!==JSON.stringify(want)){console.error(line,got,want);process.exitCode=1}
}
console.log(cases.length,'checks')
