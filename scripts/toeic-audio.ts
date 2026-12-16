import {simulationSets} from "@/content/data/toeic-simulation";
import {internationalSets} from "@/content/data/toeic-international";
import fs from "node:fs";
const tracks=new Map();
for(const set of [...internationalSets,...simulationSets])for(const a of set.activities)if(a.type==="listen")tracks.set(a.say,{say:a.say});
fs.mkdirSync("data/audio",{recursive:true});
fs.writeFileSync("data/audio/international.json",JSON.stringify([...tracks.values()]));