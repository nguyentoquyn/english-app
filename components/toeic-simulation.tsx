"use client";
import {useEffect,useRef,useState} from "react";
import {FocusMode} from "@/components/focus-mode";
import {ToeicReport,type ReviewRow} from "@/components/toeic-report";
import {optionOrder,photoUrl} from "@/public/offline-order.js";
import {finishMock} from "@/lib/actions";

type Item={id:string;prompt:string;options:string[];audio:string};
type Run={start:number;answers:Record<string,string>;flags:number[];reading:number};
const clock=(s:number)=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
const cues=Array.from({length:54},(_,i)=>({
 from:i<31?i:31+(i-31)*3,
 start:i<6?i*30:i<31?180+(i-6)*23:755+Math.floor((i-31)*1945/23),
}));
export function ToeicSimulation({items,title,paperId,owner,sample}:{sample:string;items:Item[];title:string;paperId:string;owner:string}){
 const key="wiu-room:"+owner+":"+paperId;
 const [run,set]=useState<Run|null>(null);
 const [saved,resume]=useState<Run|null>(null);
 const [elapsed,tick]=useState(0);
 const [error,warn]=useState("");
 const [ready,check]=useState(false);
 const [busy,loading]=useState(false);
 const [progress,count]=useState(0);
 const [result,finish]=useState<{score:number;correct:number;details:ReviewRow[]}|null>(null);
 const [filter,choose]=useState("all");
 const preview=useRef<HTMLAudioElement>(null);
 const player=useRef<HTMLAudioElement>(null);
 const urls=useRef<string[]>([]);
 const lock=useRef(false);
 const current=useRef(-1);
 const started=run?.start;
 const reading=elapsed>=2700;
 const slot=cues.findLastIndex(c=>c.start<=elapsed);
 const index=reading?(run?.reading??100):cues[slot].from;
 const remaining=Math.max(0,(reading?7200:2700)-elapsed);
 const length=reading||index<31?1:3;
 const step=(cues[slot+1]?.start??2700)-elapsed;
 const total=Object.keys(run?.answers??{}).length;
 useEffect(()=>{
  try{const raw=sessionStorage.getItem(key);if(raw)resume(JSON.parse(raw))}catch{}
  const list=urls.current;
  return ()=>{list.forEach(url=>URL.revokeObjectURL(url))};
 },[key]);
 useEffect(()=>{
  if(!run||result)return;
  try{sessionStorage.setItem(key,JSON.stringify(run))}catch{}
  const timer=window.setInterval(()=>tick(Math.max(0,Math.floor((Date.now()-run.start)/1000))),250);
  const leave=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=true};
  window.addEventListener("beforeunload",leave);
  return ()=>{clearInterval(timer);window.removeEventListener("beforeunload",leave)};
 },[run,result,key]);
 async function prepare(){
  if(busy)return;
  loading(true);warn("");preview.current?.pause();
  try{
   for(let i=urls.current.length;i<cues.length;i++){
    const res=await fetch(items[cues[i].from].audio);
    if(!res.ok||!res.headers.get("Content-Type")?.includes("audio"))throw Error();
    urls.current.push(URL.createObjectURL(await res.blob()));count(i+1);
   }
   await Promise.all(items.slice(0,6).map(a=>{const img=new Image();img.src=photoUrl(a.id);return img.decode()}));
   check(true);
  }catch{warn("Chưa tải đủ ảnh hoặc âm thanh. Kiểm tra mạng và thử lại.")}
  finally{loading(false)}
 }
 function start(){
  const active=saved??{start:Date.now(),answers:{},flags:[],reading:100};
  const t=Math.max(0,Math.floor((Date.now()-active.start)/1000));
  tick(t);set(active);warn("");
  if(t<2700)play(cues.findLastIndex(c=>c.start<=t),t);
 }
 function play(i:number,t:number){
  const audio=player.current;
  if(!audio)return;
  current.current=i;
  audio.src=urls.current[i];
  audio.currentTime=Math.max(0,t-cues[i].start);
  audio.play().catch(()=>{if(current.current===i)warn("Âm thanh bị chặn. Bấm Tiếp tục âm thanh để nghe từ mốc hiện tại.")});
 }
 useEffect(()=>{
  if(!run||result)return;
  if(reading){if(current.current!==54){current.current=54;warn("");player.current?.pause()}return}
  if(current.current!==slot){warn("");play(slot,elapsed)}
 },[run,slot,elapsed,reading,result]);
 useEffect(()=>{if(started)window.scrollTo(0,0)},[index,started]);
 async function submit(active:Run){
  if(lock.current)return;
  lock.current=true;loading(true);warn("");
  try{
   const response=await finishMock(paperId,active.answers,Math.min(7200,Math.floor((Date.now()-active.start)/1000)));
   if(!response.ok)throw Error();
   finish(response);
   try{sessionStorage.removeItem(key)}catch{}
  }catch{warn("Chưa nộp được. Giữ trang này, kiểm tra kết nối và bấm Nộp lại.");lock.current=false}
  finally{loading(false)}
 }
 useEffect(()=>{if(run&&elapsed>=7200&&!result&&!error)void submit(run)},[elapsed,run,result,error]);
 if(result)return <section className="tsheet"><h1>{title} · {result.correct}/200 · {result.score}%</h1><ToeicReport rows={result.details}/></section>;
 return <div className="toeic exam-room">
  <audio ref={player} preload="none"/>
  {!run?<><header><small>TOEIC　 /　 MÔ PHỎNG</small><h1>{title}</h1>
   <p>200 câu · 120 phút · Không tạm dừng</p></header>
   <section className="tsheet"><h2>Kiểm tra tai nghe</h2>
   <p>Nghe thử bằng một đoạn ngoài đề. Tải trước 54 đoạn nghe và 6 ảnh. Đồng hồ bắt đầu khi bạn vào thi.</p>
   <audio ref={preview} controls preload="none" src={sample}/>
   <p>45 phút Nghe · Mỗi đoạn phát một lần. Sau mỗi nhóm, câu đã qua tự khóa. 75 phút Đọc · Có thể quay lại và đánh dấu. Hết giờ tự nộp.</p>
   <p>Giữ thẻ này mở. Khi tải lại, đồng hồ vẫn chạy. Cần kết nối để nộp bài. Đây là bản luyện với thời lượng chia theo nhóm.</p>
   {saved&&<p>Có phiên đang làm trong thẻ này. Vào thi để tiếp tục đúng thời điểm hiện tại.</p>}
   {ready?<button className="go" onClick={start}>{saved?"Tiếp tục thi":"Bắt đầu thi"}</button>:<button className="go" disabled={busy} onClick={prepare}>{busy?"Đang tải "+progress+"/54":"Chuẩn bị đề thi"}</button>}
   </section></>:<>
   <FocusMode active/>
   <div className="exam-clock"><strong>{reading?"Reading":"Listening"} · {clock(remaining)}</strong><span>{total}/200 đã chọn</span></div>
   <section className="tsheet">
    <h2>Part {items[index].id.split("-")[2].slice(1)} · Câu {index+1}{length>1?" – "+(index+length):""}</h2>
    {!reading&&<p>Chuyển nhóm sau {step} giây · Không phát lại</p>}
    {index<6&&<img className="mx-auto max-h-72" src={photoUrl(items[index].id)} alt="Ảnh đề bài"/>}
    {items.slice(index,index+length).map((a,j)=><fieldset key={a.id} disabled={busy||elapsed>=7200}>
     <legend className="whitespace-pre-line py-3 font-semibold">{index+j+1}. {a.prompt}</legend>
     <div className="grid gap-2 sm:grid-cols-2">{optionOrder(a.id,a.options.length).map((value,i)=>
      <button key={value} aria-pressed={run.answers[a.id]===String(value)} onClick={()=>set({...run,answers:{...run.answers,[a.id]:String(value)}})} className="rounded-xl border p-3 text-left aria-pressed:bg-teal-800 aria-pressed:text-white">{index<31?a.options[value]:"ABCD"[i]+". "+a.options[value]}</button>)}</div>
    </fieldset>)}
    {reading&&<div className="mt-4 flex flex-wrap gap-3">
     <button disabled={index===100} onClick={()=>set({...run,reading:index-1})}>← Trước</button>
     <button aria-pressed={run.flags.includes(index)} onClick={()=>set({...run,flags:run.flags.includes(index)?run.flags.filter(x=>x!==index):[...run.flags,index]})}>{run.flags.includes(index)?"★ Đã đánh dấu":"☆ Đánh dấu"}</button>
     <button disabled={index===199} onClick={()=>set({...run,reading:index+1})}>Tiếp →</button>
    </div>}
   </section>
   {reading&&<section className="tsheet">
    <select aria-label="Lọc câu đọc" value={filter} onChange={e=>choose(e.target.value)}><option value="all">Tất cả câu đọc</option><option value="blank">Chưa chọn</option><option value="flag">Đánh dấu</option></select>
    <div className="my-3 flex flex-wrap gap-1">{items.map((a,i)=>i>=100&&(filter==="all"||(filter==="blank"?!run.answers[a.id]:run.flags.includes(i)))&&<button className={"size-11 rounded-lg border "+(run.answers[a.id]?"bg-teal-800 text-white":"")} key={i} onClick={()=>set({...run,reading:i})}>{run.flags.includes(i)?"★":""}{i+1}</button>)}</div>
    <button disabled={busy} className="go" onClick={()=>{if(!remaining||confirm("Còn "+(200-total)+" câu trống. Nộp bài ngay?"))void submit(run)}}>{busy?"Đang nộp…":error?"Nộp lại":"Nộp bài"}</button>
   </section>}
  </>}
  {error&&<p role="alert">{error} {run&&!reading&&<button onClick={()=>{warn("");play(slot,elapsed)}}>Tiếp tục âm thanh</button>}</p>}
 </div>
}
