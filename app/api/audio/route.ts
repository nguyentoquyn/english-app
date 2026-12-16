import {createHash} from "node:crypto";
import {readFile,stat} from "node:fs/promises";
import {join} from "node:path";
import {requireUser} from "@/lib/session";

const pathFor=(id:string)=>join(process.cwd(),"data","audio",id+".wav");
const valid=(id:unknown):id is string=>typeof id==="string"&&/^[a-f0-9]{64}$/.test(id);
const fail=(status:number)=>Response.json({ok:false},{status});
const hashes=new Map<string,{mtime:number;hash:string}>();

export async function POST(request:Request){
  if(request.headers.get("x-practice")!=="1"||request.headers.get("sec-fetch-site")==="cross-site")return fail(403);
  if(!await requireUser())return fail(401);
  const body=await request.json().catch(()=>null);
  if(!Array.isArray(body?.ids)||body.ids.length>2000||!body.ids.every(valid))return fail(400);
  const files=[];
  for(const id of new Set<string>(body.ids)){
    const path=pathFor(id);
    const meta=await stat(path).catch(()=>null);
    if(!meta||meta.size<=44||meta.size>16000000)continue;
    let entry=hashes.get(id);
    if(entry?.mtime!==meta.mtimeMs){
      entry={mtime:meta.mtimeMs,hash:createHash("sha256").update(await readFile(path)).digest("hex")};
      hashes.set(id,entry);
    }
    files.push({id,bytes:meta.size,hash:entry.hash});
  }
  return Response.json({files},{headers:{"Cache-Control":"no-store"}});
}

export async function GET(request:Request){
  if(!await requireUser())return fail(401);
  const id=new URL(request.url).searchParams.get("id");
  if(!valid(id))return fail(400);
  const file=await readFile(pathFor(id)).catch(()=>null);
  if(!file)return fail(404);
  return new Response(new Uint8Array(file),{headers:{"Content-Type":"audio/wav","Content-Length":String(file.length),"Cache-Control":"private, no-store"}});
}
