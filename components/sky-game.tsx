"use client";
import {useState,useEffect} from "react";
import {Pilot,Sparkles} from "./sky";
import {playCue} from "@/lib/cue";
import {speakText} from "@/lib/speech";
import {finishQuest} from "./quests";
import {samples,readBook} from "@/lib/phrase-book";

type Pair={en:string;vi:string};
export function SkyGame({owner,day}:{owner:string;day:string}){
 const [deck,load]=useState<Pair[]>([]);
 const [round,jump]=useState(0);
 const [picked,pick]=useState<number[]>([]);
 const [help,hint]=useState(false);
 const [check,mark]=useState(false);
 const [medal,win]=useState(false);
 const key="wiu-flight-"+owner;
 useEffect(()=>{
   try{win(localStorage.getItem(key)===day)}catch{}
 },[day,key]);
 function start(){
   let pool:Pair[]=samples;
   try{pool=readBook("wiu-phrases-"+owner).filter(p=>!p.deleted&&p.en.trim().split(/\s+/).length>=3&&p.en.trim().split(/\s+/).length<=12).sort((a,b)=>b.at-a.at)}catch{}
   if(pool.length<3)pool=samples;
   const start=Number(day.slice(-2))%pool.length;
   load([0,1,2].map(i=>pool[(start+i)%pool.length]));
   move(0)
 }
 function move(i:number){jump(i);pick([]);hint(false);mark(false)}
 const phrase=deck[round];
 const words=phrase?.en.trim().split(/\s+/)??[];
 const order=words.map((_,i)=>i);
 let seed=Number(day.replaceAll("-",""))+round;
 for(let i=order.length-1;i>0;i--){
   seed=(seed*16807)%2147483647;
   const j=seed%(i+1);
   [order[i],order[j]]=[order[j],order[i]];
 }
 if(order.length>1&&order.every((v,i)=>v===i))order.push(order.shift()!);
 const right=picked.map(i=>words[i]).join(" ")===words.join(" ");
 const done=check&&right;
 function evaluate(){
   mark(true);playCue(right?"ok":"bad");
   if(right&&round===2){finishQuest(owner,day,"flight");win(true);try{localStorage.setItem(key,day)}catch{}}
 }
 return <section id="flight" className="flight">
 <div className="flight-title"><div><small>{medal?"★ Đã nhận huy hiệu hôm nay":"THỬ THÁCH HÔM NAY"}</small>
 <h2>{round===3?"Chinh phục bầu trời!":"Ghép câu cùng Ú"}</h2></div>
 <Pilot/></div>
 {phrase?<><div className="flight-stage">{[0,1,2].map(i=><span key={i} data-clear={i<round||i===round&&done}>{i<round||i===round&&done?"★":i+1}</span>)}</div>
 <p>{phrase.vi}</p>
 <div className="tiles answer" aria-label="Câu đã ghép" lang="en">{picked.length===0&&<small lang="vi">Chọn từng từ bên dưới…</small>}{picked.map((i,j)=><button key={i} disabled={done} onClick={()=>{pick(picked.filter((_,k)=>k!==j));mark(false)}}>{words[i]}</button>)}</div>
 <div className="tiles" lang="en">{order.map(i=><button key={i} disabled={picked.includes(i)} onClick={()=>{pick([...picked,i]);mark(false)}}>{words[i]}</button>)}</div>
 <div role="status">{done?<><Sparkles/>Đúng rồi! {round===2?"Bạn đã ghép đúng cả 3 câu.":""}</>:check?"Chưa đúng thứ tự. Chạm vào từ đã ghép để bỏ ra.":help&&picked.length<words.length?"Từ thứ "+(picked.length+1)+" là “"+words[picked.length]+"”.":""}</div>
 <div className="flight-buttons">
 {done?<button onClick={()=>move(round+1)}>{round===2?"Xem huy hiệu":"Câu tiếp theo"} →</button>:<button disabled={picked.length!==words.length} onClick={evaluate}>Kiểm tra</button>}
 {!done&&<button onClick={()=>{pick([]);mark(false);hint(false)}}>Xếp lại</button>}
 {picked.length<words.length&&<button onClick={()=>hint(!help)}>Gợi ý</button>}
 <button onClick={()=>void speakText(phrase.en,"en-US",.85)}>▶ Nghe mẫu</button></div></>:<>
 {round===3?<div className="flight-medal"><Sparkles/><b>★</b> Phi công ngôn ngữ · 3/3</div>:<p>Xếp từ thành 3 câu tiếng Anh để nhận huy hiệu ngày.</p>}
 <button className="takeoff" onClick={start}>{medal?"Chơi lại":"Bắt đầu ghép câu"} →</button></>}
 </section>
}
