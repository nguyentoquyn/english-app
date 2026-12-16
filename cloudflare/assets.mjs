import fs from "node:fs";
const root=".cloud-dist";
fs.mkdirSync(root,{recursive:true});
const expected=new Set();
function add(path,data){
 if(data.length>25*1024*1024)throw Error(path);
 fs.mkdirSync(root+"/"+path.slice(0,Math.max(0,path.lastIndexOf("/"))),{recursive:true});
 fs.writeFileSync(root+"/"+path,data);
 expected.add(path);
}
for(const name of fs.readdirSync("public",{recursive:true})){
 const path=name.replaceAll("\\","/");
 if(!/^(?:toeic-photos\/\d+\.jpg|lab\/(?:index\.html|chat\.js|runtime\.(js|wasm)|license\.txt)|wiuedu\.apk(\.sha256)?|sw\.js|offline(?:-[a-z-]+)?\.(?:html|js))$/.test(path))continue;
 add(path,fs.readFileSync("public/"+path));
}
for(const file of fs.readdirSync(".cloud-study",{recursive:true})){
 const path=file.replaceAll("\\","/");
 if(path==="audio"||path.startsWith("wiuedu."))continue;
 let data=fs.readFileSync(".cloud-study/"+path);
 if(/\.(html|js|json)$/.test(path)){
   data=Buffer.from(data.toString().replaceAll(/"\/(?=(?:index\.html|audio\/|study\.js|style\.css|course\.json|sw\.js))/g,'"/tu-hoc/').replace('const core=["/"','const core=["/tu-hoc/"'));
 }
 add("tu-hoc/"+path,data);
}
// Next chunks have build-specific names. Missing chunks fall back to the connected release.
if(fs.existsSync(".next/static")){
 for(const file of fs.readdirSync(".next/static",{recursive:true})){
    const path=file.replaceAll("\\","/");
    if(/\.(js|css|woff2|png|svg|webp)$/.test(path))add("_next/static/"+path,fs.readFileSync(".next/static/"+path));
 }
}
for(const file of fs.readdirSync(root,{recursive:true})){
 if(file.replaceAll("\\","/").startsWith("_next/static/")&&fs.statSync(root+"/"+file).isFile()&&!expected.has(file.replaceAll("\\","/"))){
   fs.unlinkSync(root+"/"+file);
   continue;
 }
 if(!fs.statSync(root+"/"+file).isDirectory()&&!expected.has(file.replaceAll("\\","/")))throw Error("Unexpected asset: "+file);
}
console.log(expected.size+" public assets prepared");
