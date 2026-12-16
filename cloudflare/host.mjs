import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import WebSocket from "ws";

const state=path.resolve(process.env.WIU_STATE||path.join(os.homedir(),".wiuedu","hosting"));
const config=JSON.parse(fs.readFileSync(path.join(state,"connector.json"),"utf8"));
const host=config.WIU_HOST;
const local=/^127\.0\.0\.1:\d+$/.test(host);
if(!local&&!/^[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev$/.test(host))throw Error("Expected a workers.dev host");
if(!/^[0-9a-f]{64}$/.test(config.WIU_KEY))throw Error("Invalid connector key");
const base=(local?"http://":"https://")+host;
const secretFile=path.join(state,"session.key");
if(!fs.existsSync(secretFile))fs.writeFileSync(secretFile,crypto.randomBytes(48).toString("hex"),{flag:"wx",mode:0o600});
Object.assign(process.env,{NODE_ENV:"production",NEXT_TELEMETRY_DISABLED:"1",WIU_DATABASE_DIR:path.join(state,"data"),
 BETTER_AUTH_URL:base,BETTER_AUTH_SECRET:fs.readFileSync(secretFile,"utf8").trim()});
// Serve an immutable copy so a later next build cannot replace live chunks.
const project=process.cwd();
const releaseId=fs.readFileSync(".next/BUILD_ID","utf8").trim();
if(!/^[a-zA-Z0-9_-]+$/.test(releaseId))throw Error("Invalid build ID");
const release=path.join(state,"releases",releaseId);
if(!fs.existsSync(path.join(release,"ready"))){
 fs.mkdirSync(release,{recursive:true});
 fs.cpSync(".next",path.join(release,".next"),{recursive:true,dereference:true,filter:p=>!["cache","dev"].includes(path.basename(p))});
 fs.copyFileSync("package.json",path.join(release,"package.json"));
 fs.copyFileSync("next.config.ts",path.join(release,"next.config.ts"));
 fs.mkdirSync(path.join(release,"data"),{recursive:true});
 for(const p of ["node_modules","public","data/audio"]){
   const to=path.join(release,p);
   if(!fs.existsSync(to))fs.symlinkSync(path.join(project,p),to,"junction");
 }
 fs.writeFileSync(path.join(release,"ready"),"1");
}
process.chdir(release);
const {default:next}=await import("next");
const app=next({dev:false,hostname:"127.0.0.1"});
await app.prepare();
const server=http.createServer(app.getRequestHandler());
await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
const port=server.address().port;
const send=(socket,id,status,headers=[],body=Buffer.alloc(0))=>{
 if(socket.readyState===1)socket.send(Buffer.concat([Buffer.from(JSON.stringify({id,status,headers})+"\n"),body]));
};
function handle(socket,packet){
 const split=packet.indexOf(10);
 const {id,method,path:route,headers}=JSON.parse(packet.subarray(0,split));
 if(!/^\/(?![\/\\])/.test(route)||/[\r\n]/.test(route)||!["GET","HEAD","POST","OPTIONS"].includes(method))return send(socket,id,400);
 const body=packet.subarray(split+1);
 const req=http.request({hostname:"127.0.0.1",port,path:route,method,headers:{...headers,host,
   "x-forwarded-host":host,"x-forwarded-proto":local?"http":"https","accept-encoding":"identity","content-length":body.length}},res=>{
   const chunks=[];let size=0;
   res.on("data",buf=>{size+=buf.length;if(size>28*1024*1024)res.destroy();else chunks.push(buf)});
   res.on("close",()=>{if(!res.complete)send(socket,id,502)});
   res.on("end",()=>{
     const out=[];
     for(const [key,values] of Object.entries(res.headersDistinct)){
       if(["content-length","connection","keep-alive","transfer-encoding","content-encoding","upgrade"].includes(key))continue;
       for(let v of values){
         if(key==="location"&&/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(v)){
           const u=new URL(v);v=base+u.pathname+u.search+u.hash;
         }
         out.push([key,v]);
       }
     }
     send(socket,id,res.statusCode,out,Buffer.concat(chunks));
   });
 });
 req.setTimeout(27000,()=>req.destroy());
 req.on("error",()=>send(socket,id,502));
 req.end(body);
}
let delay=1000;
function connect(){
 const socket=new WebSocket(base.replace(/^http/,"ws")+"/_wiu/connect",{headers:{authorization:"Bearer "+config.WIU_KEY},handshakeTimeout:12000,perMessageDeflate:false,maxPayload:10*1024*1024});
 let alive=true;
 const heartbeat=setInterval(()=>{if(!alive)return socket.terminate();if(socket.readyState===1){alive=false;socket.ping()}},25000);
 socket.on("pong",()=>{alive=true});
 socket.on("open",()=>{console.log("Wiuedu online at "+base);delay=1000});
 socket.on("message",packet=>{try{handle(socket,packet)}catch{console.error("Invalid request frame")}});
 socket.on("error",e=>console.error("Connection failed",e.code||e.message));
 socket.on("close",(code,reason)=>{
   clearInterval(heartbeat);
   if(code===1000&&reason.toString()==="replaced"){server.close();process.exit(0)}
   setTimeout(connect,delay);delay=Math.min(30000,delay*2);
 });
}
connect();
