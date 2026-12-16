"use client";
import {useEffect,useState,useRef} from "react";
import type {Activity,Word,Line} from "@/content/types";
import {lessonPack,downloadMemory,runs,storage,flush,retry,practice} from "@/public/offline-db.js";
import {quietClass} from "./ui";

type Attempt = {deadline:number;done:boolean;unit:string};
export function ExamReminder({owner}:{owner:string}){
  const [exam,show]=useState<{unit:string;minutes:number}|null>(null);
  useEffect(()=>{
    let live=true;
    async function update(){
      try{
        const data=await runs(undefined);
        if(!live) return;
        const now=Date.now();
        const active=data?.id===owner?(Object.values(data.lessons) as Attempt[])
          .filter(r=>!r.done && r.deadline>now).sort((a,b)=>a.deadline-b.deadline)[0]:null;
        show(active?{unit:active.unit,minutes:Math.ceil((active.deadline-now)/60000)}:null);
      }catch{ /* IndexedDB may be disabled. */ }
    }
    const timer=setInterval(update,30000);
    window.addEventListener("focus",update);
    void update();
    return ()=>{live=false;clearInterval(timer);window.removeEventListener("focus",update)};
  },[owner]);
  return exam?<a className="exam-alert" href={"/offline.html#"+encodeURIComponent(exam.unit)}>
    Thi thử đang diễn ra · Còn khoảng {exam.minutes} phút · Trở lại đề →
  </a>:null
}

export function OfflineLibrary({owner}:{owner:string}){
  useEffect(()=>{
    if(!navigator.serviceWorker) return;
    const sync=()=>{if(navigator.onLine) void flush().catch(retry)};
    void storage(null,owner).then(sync).catch(()=>{});
    void navigator.serviceWorker.register("/sw.js",{type:"module",updateViaCache:"none"}).catch(()=>{});
    window.addEventListener("online",sync);
    window.addEventListener("focus",sync);
    return ()=>{
      window.removeEventListener("online",sync);
      window.removeEventListener("focus",sync);
    };
  },[owner]);
  return <a className="library-link" href="/offline.html">Bài đã tải</a>
}

export function DownloadLesson({owner,unit,title,activities,words,dialogue}:{words:Word[];dialogue:Line[];owner:string;unit:string;title:string;activities:Activity[]}){
  const [status,set]=useState("");
  async function download(){
    set("Đang tải…");
    try {
      await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(reject,10000))]);
      const data=await practice({read:true,unit});
      const {ids,revision,answers}=data.state;
      const index=data.state.index===ids.length?0:data.state.index;
      if(data.owner!==owner || JSON.stringify(ids)!==JSON.stringify(activities.map(a=>a.id))) throw Error();
      await downloadMemory(owner,words.map(w=>w.id));
      let pending=false;
      if(!await storage((all:Record<string,{queue:unknown[]}>,id:string)=>{
        if(id!==owner) throw Error();
        if(all[unit]?.queue.length){pending=true;return}
        Object.assign(all,{[unit]:{unit,title,activities,words,dialogue,ids,index,revision,draft:index===data.state.index?answers[ids[index]]:undefined,queue:[]}});
      })) throw Error();
      set(pending?"Còn câu chờ đồng bộ":"Đã tải");
    } catch {set("Chưa tải được. Kiểm tra mạng, HTTPS và dung lượng máy.")}
  }
  return <div className="flex flex-wrap items-center gap-3 py-3 text-sm">
    <button className={quietClass} type="button" disabled={status==="Đang tải…"} onClick={download}>Tải bài luyện</button>
    <span role="status">{status}</span>
    <a className="underline" href={"/offline.html#"+encodeURIComponent(unit)}>Mở ngoại tuyến</a>
  </div>
}

export function Studio({owner,papers}:{owner:string;papers:{id:string;title:string;minutes:number}[]}){
  const [paper,choose]=useState(papers[0]?.id);
  const [full,toggle]=useState(true);
  const [message,set]=useState("");
  const [busy,loading]=useState(false);
  const controller=useRef<AbortController|null>(null);
  useEffect(()=>()=>controller.current?.abort(),[]);
  async function download(){
    const active=new AbortController();
    controller.current=active;
    loading(true);
    set("Đang chuẩn bị học liệu…");
    try{
      await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(reject,10000))]);
      const pack=await lessonPack(owner,paper,full,active.signal,set);
      if(!pack){set("Đã hủy tải.");return}
      const {exam,lessons}=pack;
      active.signal.throwIfAborted();
      await downloadMemory(owner,lessons.flatMap((l:{words:Word[]})=>l.words.map(w=>w.id)));
      active.signal.throwIfAborted();
      let saved=0;
      if(!await storage((all:Record<string,{queue:unknown[];run?:unknown}>,id:string)=>{
        if(id!==owner) throw Error();
        for(const item of [exam,...lessons]){
          const old=all[item.unit];
          if(old?.queue.length || (item.paper && old)) continue;
          all[item.unit]=item;
          saved++;
        }
      })) throw Error();
      await pack.clear().catch(()=>{});
      set("Đã lưu "+saved+" mục · Giữ nguyên "+(1+lessons.length-saved)+" mục.");
    }catch(error){set(active.signal.aborted?"Đã tạm dừng. Chọn cùng gói để tiếp tục.":error instanceof Error&&error.message==="quota"?"Không đủ bộ nhớ để lưu gói.":"Chưa tải xong. Kiểm tra mạng và tài khoản rồi chọn cùng gói để tiếp tục.")}
    finally{loading(false)}
  }
  return <section className="grid gap-3 rounded-2xl border p-5 min-w-0">
    <h2 className="font-serif text-2xl">Offline Studio</h2>
    <select aria-label="Đề thi ngoại tuyến" className="w-full min-w-0 rounded-xl border p-3" disabled={busy} value={paper} onChange={e=>choose(e.target.value)}>
      {papers.map(p=><option key={p.id} value={p.id}>{p.title} · {p.minutes} phút</option>)}
    </select>
    <label><input type="checkbox" checked={full} disabled={busy} onChange={e=>toggle(e.target.checked)}/> Kèm tất cả bài luyện đã mở khóa, thẻ từ và hội thoại</label>
    <small>Sau khi lưu bài, mở kho ngoại tuyến → Âm thanh ngoại tuyến để tải giọng đọc hoặc tiếp tục lượt tải dở.</small>
    <div className="flex flex-wrap gap-3"><button className={quietClass} disabled={busy} onClick={download}>Tải gói học</button>
    {busy&&<button className={quietClass} onClick={()=>controller.current?.abort()}>Tạm dừng</button>}
    <a className={quietClass} href="/offline.html">Mở kho ngoại tuyến</a></div>
    <span role="status">{message}</span>
  </section>
}
