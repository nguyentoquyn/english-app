"use client";
import {decodePlan,encodePlan,newer,type Wire} from "@/lib/session-wire";
import {useEffect,useState} from "react";
import {usePathname,useRouter} from "next/navigation";
import {dailyPlan,type Session,type Suggestions} from "@/lib/daily-plan";
import {Scenery} from "./study-scenery";
import {MascotMark} from "./mascot";
import {StudyIcon} from "./study-icon";

function getPlan(key:string):Wire|null{
  const raw=JSON.parse(localStorage.getItem(key)??"null");
  if(raw?.steps){
    const migrated=encodePlan(raw);
    localStorage.setItem(key,JSON.stringify(migrated));
    return migrated;
  }
  return raw;
}
async function syncPlan(owner:string,key:string){
  try{
    const session=getPlan(key);
    const res=await fetch("/api/progress-sync",{method:"POST",keepalive:true,
      headers:{"Content-Type":"application/json","X-Practice":"1"},
      body:JSON.stringify({owner,sessionOnly:true,session})});
    if(!res.ok) return;
    const remote=await res.json();
    const local=getPlan(key);
    if(remote.owner===owner && remote.session && (!local||newer(remote.session,local))){
      localStorage.setItem(key,JSON.stringify(remote.session));
      window.dispatchEvent(new Event("wiu-session"));
    }
  }catch{ /* Retain the local snapshot until the next connection. */ }
}
function useSession(owner:string,listen=false){
  const [session,set]=useState<Session|null>(null);
  const [ready,mark]=useState(false);
  const key="wiu-session-v1:"+owner;
  useEffect(()=>{
    function read(){
      try{
        const saved=getPlan(key);
        set(saved&&!saved.done?decodePlan(saved):null);
      }catch{set(null)}
      mark(true);
    }
    read();
    window.addEventListener("storage",read);
    window.addEventListener("wiu-session",read);
    return ()=>{window.removeEventListener("storage",read);window.removeEventListener("wiu-session",read)};
  },[key]);
  useEffect(()=>{
    if(!listen)return;
    const refresh=()=>{if(!document.hidden&&navigator.onLine)void syncPlan(owner,key)};
    refresh();
    const timer=setInterval(refresh,60000);
    window.addEventListener("online",refresh);
    window.addEventListener("focus",refresh);
    return ()=>{clearInterval(timer);window.removeEventListener("online",refresh);window.removeEventListener("focus",refresh)};
  },[owner,key,listen]);
  function save(next:Session|null){
    try{
      const current=getPlan(key);
      const value=next?encodePlan(next,current&&!current.done?current:undefined):current?{...current,done:true}:null;
      localStorage.setItem(key,JSON.stringify(value));
      void syncPlan(owner,key);
      window.dispatchEvent(new Event("wiu-session"));
      return true;
    }catch{return false}
  }
  return {session,ready,save};
}

export function DailySession({owner,goal,input}:{owner:string;goal:number;input:Suggestions}){
  const {session,ready,save}=useSession(owner);
  const router=useRouter();
  const [time,choose]=useState(goal<10?5:goal>=23?30:15);
  const [quiet,toggle]=useState(false);
  const [note,notify]=useState("");
  const plan=session??dailyPlan(input,time,quiet);
  const step=plan.steps[plan.index];
  const last=plan.index===plan.steps.length-1;
  function start(index:number){
    const next={...plan,index};
    if(!save(next)){notify("Trình duyệt đang chặn lưu phiên. Bạn vẫn có thể mở từng kỹ năng bên dưới.");return}
    router.push(next.steps[index].url);
  }
  return <section className="session-card">
    <div className="next-study">
      <Scenery/><div className="day-art"><MascotMark/></div>
      <p className="eyebrow">{session?"Đang học · Bước "+(plan.index+1)+"/"+plan.steps.length:"Phiên học của bạn"}</p>
      <h2>{step.title}</h2><p className="day-hint">{step.hint}</p>
      {!session && <div className="duration-picker" role="group" aria-label="Thời lượng phiên học">
        {[5,15,30].map(n=><button key={n} aria-pressed={n===time} onClick={()=>choose(n)}>{n} phút</button>)}
      </div>}
      <button className="day-action" disabled={!ready} onClick={()=>start(plan.index)}>{session?"Tiếp tục":"Bắt đầu"} <StudyIcon name="arrow"/></button>
    </div>
    <div className="session-steps">
      <p>{plan.steps.reduce((n,s)=>n+s.minutes,0)} phút · Thời lượng gợi ý</p>
      <ol aria-label="Các bước trong phiên">{plan.steps.map((s,i)=><li key={s.url} aria-current={i===plan.index?"step":undefined}>
        <span>{i<plan.index?"✓":i+1}</span>{s.title}<small>{s.minutes}′</small>
      </li>)}</ol>
      {!session?<button aria-pressed={quiet} onClick={()=>toggle(!quiet)}>{quiet?"Đổi sang luyện nói":"Không tiện nói? Đổi sang viết"}</button>:
        <div className="flex flex-wrap gap-4">
          <button onClick={()=>{if(last){if(save(null))notify("Đã hoàn tất phiên. Bạn có thể nghỉ hoặc chọn phiên mới.")}else start(plan.index+1)}}>{last?"Hoàn tất phiên":"Xong bước này · Học tiếp"}</button>
          <button onClick={()=>save(null)}>Lập lại phiên</button>
        </div>}
      {note&&<p role="status">{note}</p>}
    </div>
  </section>
}

export function SessionBar({owner}:{owner:string}){
  const {session,save}=useSession(owner,true);
  const path=usePathname();
  const router=useRouter();
  if(!session || path==="/hom-nay" || path==="/thi")return null;
  const {steps,index}=session;
  const step=steps[index],next=steps[index+1];
  const root=step.url.split(/[?#]/)[0];
  if(path!==root&&!path.startsWith(root+"/")) return null;
  return <aside className="session-bar">
    <span>Bước {index+1}/{steps.length} · {step.minutes} phút · {step.title}</span>
    <button onClick={()=>{
      if(save(next?{steps,index:index+1}:null))router.push(next?.url??"/hom-nay");
    }}>{next?"Xong · "+next.title+" →":"Hoàn tất phiên"}</button>
  </aside>
}
