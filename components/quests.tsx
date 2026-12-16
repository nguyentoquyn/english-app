"use client";
import {useEffect,useState} from "react";
import {Sparkles} from "./sky";
import {StudyIcon} from "./study-icon";
import {playCue} from "@/lib/cue";
import {studyDay,shiftDay} from "@/lib/time";

const labels={pairs:"Ghép cặp từ",gap:"Tìm từ còn thiếu",flight:"Ghép câu cùng Ú"};
type Game=keyof typeof labels;
const ids=Object.keys(labels) as Game[];
import bank from "@/mobile/android/app/src/main/assets/quest-words.json";
const prefix=(owner:string)=>"wiu-quest:"+owner+":";
export function finishQuest(owner:string,day:string,id:Game){
 const win={id,day:studyDay()||day};
 try{localStorage.setItem(prefix(owner)+win.day+":"+id,"1")}catch{}
 window.dispatchEvent(new CustomEvent("wiu-quest",{detail:win}));
}

export function Quests({owner,day}:{owner:string;day:string}){
 const [wins,setWins]=useState<Game[]>([]);
 const [xp,total]=useState<number>();
 const [note,say]=useState("");
 const [active,choose]=useState<Game>();
 const [today,date]=useState(day);
 useEffect(()=>{
   let closed=false,busy=false;
   const queue=new Map<string,{day:string;id:Game}>();
   const add=(d:string,id:Game)=>queue.set(prefix(owner)+d+":"+id,{day:d,id});
   async function sync(){
     if(busy||closed)return;
     busy=true;
     try{
       const now=studyDay();
       try{
         for(const k of Object.keys(localStorage)){
           if(!k.startsWith(prefix(owner)))continue;
           const [d,id]=k.slice(prefix(owner).length).split(":");
           if(ids.includes(id as Game)&&d<=now&&d>=shiftDay(now,-90))add(d,id as Game);
         }
         const legacy=localStorage.getItem("wiu-flight-"+owner);
         if(legacy&&legacy>=shiftDay(now,-90)&&legacy<=now&&legacy!==localStorage.getItem(prefix(owner)+"imported"))add(legacy,"flight");
       }catch{}
       const batch=Array.from(queue.entries());
       const r=await fetch("/api/progress-sync",{method:"POST",headers:{"Content-Type":"application/json","X-Practice":"1"},body:JSON.stringify({owner,questsOnly:true,wins:batch.map(([,item])=>item)})});
       if(!r.ok)throw Error();
       const data=await r.json();
       if(data.owner!==owner||!Array.isArray(data.wins))throw Error();
       if(closed)return;
       for(const [key,item] of batch){
         queue.delete(key);
         try{localStorage.removeItem(key);if(item.id==="flight")localStorage.setItem(prefix(owner)+"imported",item.day)}catch{}
       }
       date(data.day);setWins(data.wins);total(data.xp);say("");
       if(queue.size)setTimeout(sync,0);
     }catch{if(!closed)say("Chưa đồng bộ XP. Sẽ thử lại khi có mạng.")}
     finally{busy=false}
   }
   function complete(e:Event){
     const win=(e as CustomEvent).detail;
     add(win.day,win.id);say("Đang lưu kết quả…");void sync()
   }
   void sync();
   const timer=setInterval(()=>{if(!document.hidden)void sync()},60000);
   window.addEventListener("online",sync);window.addEventListener("wiu-quest",complete);
   return ()=>{closed=true;clearInterval(timer);window.removeEventListener("online",sync);window.removeEventListener("wiu-quest",complete)}
 },[owner]);
 return <section className="quests day-panel" id="quests">
 <header><h2><StudyIcon name="medal"/> Nhiệm vụ hôm nay</h2><b>{xp===undefined?"…":xp} XP tổng</b></header>
 <p role="status">{note||(wins.length===3?"Hoàn thành 3/3 · Đã nhận 45 XP hôm nay!":wins.length+"/3 · Hoàn thành cả ba để nhận thêm 15 XP")}</p>
 <progress value={wins.length} max={3} aria-label="Nhiệm vụ đã xong"/>
 <div className="quest-options">{ids.map((id,i)=><button key={id} aria-pressed={active===id} onClick={()=>{
   if(id==="flight"){choose(undefined);document.getElementById("flight")?.scrollIntoView({block:"center"});return}
   choose(active===id?undefined:id)
 }}><StudyIcon name={i===0?"cards":i===1?"target":"compass"}/>{labels[id]}<small>{wins.includes(id)?"✓ Đã nhận":"+10 XP"}</small></button>)}</div>
 {active&&<Round key={active+today} game={active} day={today} owner={owner}/>}
 </section>
}

function Round({game,day,owner}:{game:Game;day:string;owner:string}){
 const [selected,select]=useState(-1);
 const [hits,hit]=useState<number[]>([]);
 const [msg,say]=useState("");
 const offset=Math.floor(Date.parse(day)/86400000);
 const items=[0,1,2,3].map(i=>bank[(offset+i)%bank.length]);
 const pairs=game==="pairs";
 const index=pairs?selected:(hits.length+offset)%4;
 const done=hits.length===(pairs?4:3);
 function check(i:number){
   if(index<0||done)return;
   if(i!==index){say("Thử lại nhé!");playCue("bad");return}
   const next=[...hits,i];hit(next);select(-1);say("Đúng rồi!");playCue("ok");
   if(next.length===(pairs?4:3))finishQuest(owner,day,game)
 }
 return <div className="quest-round">
 {done?<div className="flight-medal"><Sparkles/><b>★</b>{labels[game]} · Hoàn thành! <button onClick={()=>{hit([]);say("")}}>Chơi lại</button></div>:<>
 <p>{pairs?"Chọn từ tiếng Anh rồi ghép với nghĩa tiếng Việt.":items[index][2]}</p>
 <div className="quest-grid">
 {pairs&&<div>{items.map(([word],i)=><button lang="en" key={word} disabled={hits.includes(i)} aria-pressed={selected===i} onClick={()=>{select(i);say("")}}>{word}</button>)}</div>}
 <div>{[2,0,3,1].map(i=><button key={i} disabled={pairs&&(hits.includes(i)||selected<0)} onClick={()=>check(i)}>{items[i][pairs?1:0]}</button>)}</div>
 </div><p role="status">{hits.length}/{pairs?4:3} · {msg}</p></>}
 </div>
}
