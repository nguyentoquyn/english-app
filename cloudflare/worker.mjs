import {DurableObject} from "cloudflare:workers";
const encoder=new TextEncoder(),decoder=new TextDecoder();
const MAX=9*1024*1024;
const path="/_wiu/connect";
const unavailable=()=>new Response("Máy chủ học tập tạm ngắt kết nối.",{status:503,headers:{"Cache-Control":"no-store","Content-Type":"text/plain;charset=utf-8"}});
export default {
 async fetch(request,env){
   const url=new URL(request.url);
   if(url.host!==env.WIU_HOST)return new Response("Unknown host",{status:421});
   if(url.pathname===path){
     const token=request.headers.get("Authorization")||"";
     const expected="Bearer "+env.WIU_KEY;
     if(!env.WIU_KEY||request.headers.get("Upgrade")?.toLowerCase()!=="websocket"||
       encoder.encode(token).length!==expected.length||!crypto.subtle.timingSafeEqual(encoder.encode(token),encoder.encode(expected)))return new Response(null,{status:403});
   }else if(["GET","HEAD"].includes(request.method)){
     if(url.pathname==="/tu-hoc")return Response.redirect(url.origin+"/tu-hoc/",302);
     if(url.pathname==="/tu-hoc/")return env.ASSETS.fetch(new URL("/tu-hoc/index.html",url));
     if(/^\/(tu-hoc\/|wiuedu\.apk|lab\/|toeic-photos\/|offline|sw\.js)/.test(url.pathname)){
       const response=await env.ASSETS.fetch(request);
       if(response.status!==404)return response;
     }
   }
   const stub=env.WIU.get(env.WIU.idFromName("web"));
   const res=await stub.fetch(request);
   if(res.status===503&&request.method==="GET"&&url.pathname==="/")return Response.redirect(url.origin+"/tu-hoc/",302);
   return res;
 }
};
export class Wiuedu extends DurableObject {
 pending=new Map();
 async fetch(request){
   const url=new URL(request.url);
   if(url.pathname===path){
     const pair=new WebSocketPair();
     for(const ws of this.ctx.getWebSockets())ws.close(1000,"replaced");
     this.ctx.acceptWebSocket(pair[1]);
     return new Response(null,{status:101,webSocket:pair[0]});
   }
   const socket=this.ctx.getWebSockets().find(s=>s.readyState===1);
   if(!socket||this.pending.size>=48)return unavailable();
   if(!["GET","POST","HEAD","OPTIONS"].includes(request.method))return new Response(null,{status:405});
   if(Number(request.headers.get("content-length"))>MAX)return new Response(null,{status:413});
   const body=new Uint8Array(await request.arrayBuffer());
   if(body.length>MAX)return new Response(null,{status:413});
   const id=crypto.randomUUID();
   const headers={};
   for(const key of ["accept","accept-language","content-type","cookie","origin","referer","sec-fetch-site","user-agent","x-practice","next-action","next-url","next-router-state-tree","next-router-prefetch","next-router-segment-prefetch","rsc","range","if-none-match"]){
     const value=request.headers.get(key);
     if(value!==null)headers[key]=value;
   }
   const head=encoder.encode(JSON.stringify({id,method:request.method,path:url.pathname+url.search,headers})+"\n");
   const frame=new Uint8Array(head.length+body.length);frame.set(head);frame.set(body,head.length);
   return new Promise(resolve=>{
     const timer=setTimeout(()=>finish(unavailable()),30000);
     const finish=response=>{clearTimeout(timer);this.pending.delete(id);resolve(response)};
     this.pending.set(id,{finish,socket});
     try{socket.send(frame)}catch{finish(unavailable())}
   });
 }
 webSocketMessage(socket,message){
   const bytes=new Uint8Array(message);
   const split=bytes.indexOf(10);
   if(split<0)return;
   const {id,status,headers}=JSON.parse(decoder.decode(bytes.subarray(0,split)));
   const item=this.pending.get(id);
   if(!item||socket!==item.socket)return;
   const h=new Headers(headers);
   h.set("Cache-Control","private, no-store");
   item.finish(new Response(split===bytes.length-1?null:bytes.subarray(split+1),{status,headers:h}));
 }
 webSocketClose(ws){for(const item of this.pending.values())if(item.socket===ws)item.finish(unavailable())}
 webSocketError(ws){this.webSocketClose(ws)}
}
