import fs from "node:fs";
import {createHash} from "node:crypto";
import Database from "better-sqlite3";
const sha=x=>createHash("sha256").update(x).digest("hex");
const db=new Database("mobile/android/app/src/main/assets/study/course.db",{readonly:true,fileMustExist:true});
const words=db.prepare("SELECT id,word,vi,ipa,example,level FROM word ORDER BY rowid").all();
const lines=db.prepare("SELECT u.id,u.title_vi title,u.level,d.line,d.vi,d.speaker FROM dialogue d JOIN unit u ON d.unit_id=u.id ORDER BY u.sort_order,d.sort_order").all();
db.close();
const dir=".cloud-study";
const apk=fs.readFileSync("public/wiuedu.apk");
if(sha(apk)!==fs.readFileSync("public/wiuedu.apk.sha256","utf8").split(/\s/)[0])throw Error("APK checksum mismatch");
if(!words.length||!lines.length)throw Error("Course data unavailable");

fs.mkdirSync(dir+"/audio",{recursive:true});
for(const name of ["index.html","study.js","style.css","sw.js"])fs.copyFileSync("cloud-study/"+name,dir+"/"+name);
for(const name of ["wiuedu.apk","wiuedu.apk.sha256"])fs.copyFileSync("public/"+name,dir+"/"+name);
const audio=new Set();
for(const row of lines){
 const id=sha(row.line);
 if(fs.existsSync("data/audio/"+id+".wav")){
   audio.add(id);row.audio="/audio/"+id+".wav";
   fs.copyFileSync("data/audio/"+id+".wav",dir+row.audio);
 }
}
if(lines.some(l=>!l.audio))throw Error("Dialogue audio missing. Run npm run audio:prepare on Windows.");
fs.writeFileSync(dir+"/course.json",JSON.stringify({words,lines}));
const list=fs.readdirSync(dir,{recursive:true}).sort();
const allowed=new Set(["audio","course.json","index.html","study.js","style.css","sw.js","wiuedu.apk","wiuedu.apk.sha256",...[...audio].map(id=>"audio/"+id+".wav")]);
for(const file of list){
 const path=file.replaceAll("\\","/");
 if(allowed.has(path))continue;
 if(/^audio\/[a-f0-9]{64}\.wav$/.test(path)){fs.unlinkSync(dir+"/"+path);continue;}
 else throw Error("Unexpected public file: "+path);
}
if(list.length>20000||list.filter(f=>fs.existsSync(dir+"/"+f)).some(f=>fs.statSync(dir+"/"+f).size>25*1024*1024))throw Error("Static asset limits exceeded");
const version=sha(["index.html","study.js","style.css","course.json","sw.js"].map(f=>sha(fs.readFileSync(dir+"/"+f))).join("-")).slice(0,16);
fs.writeFileSync(dir+"/sw.js",fs.readFileSync(dir+"/sw.js","utf8").replace("__VERSION__",version));
console.log({words:words.length,lines:lines.length,audio:audio.size,version});
