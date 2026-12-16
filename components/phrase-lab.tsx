"use client";
import {useRef,useState,useEffect,useCallback} from "react";
import {speakText} from "@/lib/speech";

type Phrase={en:string;vi:string};
import {readBook,persistBook,samples,normalize,type Entry} from "@/lib/phrase-book";
type Review={level:number;due:number};
const fold=(s:string)=>normalize(s).normalize("NFD").replace(/\p{M}/gu,"").replaceAll("đ","d");
const intervals=[1,3,7,14,30];
export function PhraseLab({owner}:{owner:string}){
 const key="wiu-phrases-"+owner;
 const launcher=useRef<HTMLButtonElement>(null);
 const [syncStatus,syncNote]=useState("Lưu trên máy");
 const [badge,setBadge]=useState(0);
 const apply=useCallback((book:Entry[],force=false)=>{
   const live=book.filter(p=>!p.deleted);
   window.dispatchEvent(new Event("wiu-book-changed"));
   setBadge(live.filter(p=>p.due<=Date.now()).length);
   if(!force&&dialog.current?.open)return;
   save(live.filter(p=>!samples.some(s=>normalize(s.en)===normalize(p.en))).sort((a,b)=>b.at-a.at));
   setReviews(Object.fromEntries(live.filter(p=>p.reviewed).map(p=>["en:"+normalize(p.en),p])));
 },[]);
 const sync=useCallback(async()=>{
   try{
     const phrases=readBook(key);
     apply(phrases);
     syncNote("Đang đồng bộ…");
     const res=await fetch("/api/progress-sync",{method:"POST",headers:{"Content-Type":"application/json","X-Practice":"1"},body:JSON.stringify({owner,phrasesOnly:true,phrases})});
     if(!res.ok)throw Error();
     const data=await res.json();
     if(data.owner!==owner||!Array.isArray(data.phrases))throw Error();
     const book=persistBook(key,data.phrases);
     apply(book);
     syncNote("Đã kết nối · "+new Date().toLocaleTimeString("vi-VN"));
   }catch{syncNote("Chưa đồng bộ · Thử lại khi có mạng")}
 },[apply,key,owner]);
 useEffect(()=>{
   const refresh=()=>{if(!document.hidden)void sync()};
   refresh();
   window.addEventListener("online",refresh);
   document.addEventListener("visibilitychange",refresh);
   const launch=()=>launcher.current?.click();
   window.addEventListener("wiu-book-open",launch);
   const timer=setInterval(refresh,120000);
   return ()=>{window.removeEventListener("wiu-book-open",launch);clearInterval(timer);window.removeEventListener("online",refresh);document.removeEventListener("visibilitychange",refresh)};
 },[sync]);
 const [reviews,setReviews]=useState<Record<string,Review>>({});
 const [query,search]=useState("");
 const [editing,edit]=useState(-1);
 const [dueOnly,filter]=useState(false);
 const [day,pickDay]=useState(-1);
 const [now,clock]=useState(0);
 const [uk,setUk]=useState(false);
 const [graded,grade]=useState(false);
 const [blocked,block]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const [saved,save]=useState<Entry[]>([]);
 const [index,select]=useState(0);
 const [mode,setMode]=useState("Nhớ câu");
 const [answer,type]=useState("");
 const [checked,check]=useState(false);
 const [draft,setDraft]=useState("");
 const [error,warn]=useState("");
 const deck=[...saved,...samples], current=deck[index]??samples[0];
 const status=(p:Phrase)=>reviews["en:"+normalize(p.en)];
 const due=(p:Phrase)=>(status(p)?.due??0)<=now;
 const dayKey=(ms:number)=>new Date(ms).toLocaleDateString("vi-VN");
 const days=Array.from({length:7},(_,i)=>{const d=new Date(now);d.setDate(d.getDate()+i);return d});
 const matches=(p:Phrase,i:number)=>i===0&&due(p)||dayKey(status(p)?.due??0)===dayKey(days[i].getTime());
 const visible=deck.map((p,i)=>({p,i})).filter(({p})=>(day<0||matches(p,day))&&(!dueOnly||due(p))&&fold(p.en+" "+p.vi).includes(fold(query)));
 function record(){
   check(true);
   if(graded||blocked)return;
   grade(true);
   if((status(current)?.due??0)>Date.now() && normalize(answer)===normalize(current.en))return;
   const correct=normalize(answer)===normalize(current.en);
   const level=correct?Math.min((status(current)?.level??0)+1,intervals.length):0;
   const time=Date.now();
   try{
     const row=readBook(key).find(p=>normalize(p.en)===normalize(current.en));
     if(!row||row.deleted)throw Error();
     const result={...row,level,reviewed:time,due:time+(level?intervals[level-1]*86400000:0)};
     persistBook(key,[result]);setReviews({...reviews,["en:"+normalize(current.en)]:result});clock(time);void sync()
   }
   catch{warn("Không lưu được lịch ôn trên thiết bị này.")}
 }
 function reset(i:number,m:string){
   window.speechSynthesis?.cancel();grade(false);edit(-1);clock(Date.now());
   dialog.current?.scrollTo(0,0);
   if(m==="Danh sách"){pickDay(-1);search("");filter(false)}
   select(i);setMode(m);type("");check(false);warn("");
 }
 function open(){
   const selection=window.getSelection()?.toString().trim()??"";
   search("");filter(false);block(false);
   setDraft(selection.slice(0,300));reset(0,selection?"Thêm câu":"Nhớ câu");
   try{
     const book=readBook(key);
     apply(book,true);
     if(!selection){
       const personal=book.filter(p=>!p.deleted&&!samples.some(s=>normalize(s.en)===normalize(p.en))).sort((a,b)=>b.at-a.at);
       const next=[...personal,...samples].findIndex(p=>(book.find(r=>normalize(r.en)===normalize(p.en))?.due??0)<=Date.now());
       select(Math.max(next,0));
     }
     void sync();
   }catch{block(true);warn("Không đọc được sổ câu trên thiết bị này.")}
   dialog.current?.showModal();
 }
 function update(rows:Phrase[]){
   if(blocked)return warn("Sổ tạm khóa để bảo vệ dữ liệu chưa đọc được.");
   try{
     const at=Date.now();
     const delta:Entry[]=saved.filter(p=>!rows.some(r=>normalize(r.en)===normalize(p.en))).map(p=>({...p,at,deleted:true}));
     for(const p of rows){
       if(saved.includes(p as Entry))continue;
       delta.push({...p,at,deleted:false,due:0,level:0,reviewed:0});
     }
     const book=persistBook(key,delta);apply(book,true);reset(0,"Nhớ câu");setDraft("");void sync()
   }
   catch{warn("Không lưu được. Hãy kiểm tra dung lượng và quyền lưu trên trình duyệt.")}
 }
 return <>
 <button ref={launcher} onMouseDown={e=>e.preventDefault()} onClick={open}><span>✦ Luyện câu</span><small className="phrase-count" title="Câu cần ôn">{badge}</small></button>
 <dialog ref={dialog} aria-label="Sổ luyện câu" className="phrase-lab" onClose={()=>{window.speechSynthesis?.cancel();void sync()}}>
 <header><h2>Sổ luyện câu</h2><button aria-label="Đóng sổ" onClick={()=>dialog.current?.close()}>×</button></header>
 <aside className="phrase-sync"><small role="status">{syncStatus}</small><button onClick={async()=>{await sync();try{apply(readBook(key),true);reset(0,"Danh sách")}catch{warn("Không đọc được sổ trên máy.")}}}>Đồng bộ</button></aside>
 <div>{["Nhớ câu","Nghe chép","Danh sách","Thêm câu"].map(m=><button key={m} aria-pressed={mode===m} onClick={()=>{if(m==="Thêm câu")setDraft("");reset(index,m)}}>{m}</button>)}</div>
 {mode==="Danh sách"?<>
 <input type="search" placeholder="Tìm câu hoặc nghĩa…" aria-label="Tìm trong sổ" value={query} onChange={e=>search(e.target.value)}/>
 <div><button aria-pressed={!dueOnly&&day<0} onClick={()=>{pickDay(-1);filter(false)}}>Tất cả · {deck.length}</button>
 <button aria-pressed={dueOnly} onClick={()=>{pickDay(-1);filter(true)}}>Cần ôn · {deck.filter(due).length}</button></div>
 <section className="week-review"><strong>Lịch ôn 7 ngày</strong><p>Hôm nay gồm cả câu chưa học và quá hạn.</p>
 <div>{days.map((d,i)=><button key={i} aria-pressed={day===i} aria-label={"Ôn ngày "+dayKey(d.getTime())} onClick={()=>{filter(false);pickDay(day===i?-1:i)}}><small>{i?d.getDate()+"/"+(d.getMonth()+1):"Nay"}</small><b>{deck.filter(p=>matches(p,i)).length}</b></button>)}</div></section>
 {visible.length===0&&<p>{day>=0?"Ngày này không có câu phù hợp.":query?"Không tìm thấy câu phù hợp.":"Bạn đã ôn hết các câu đến hạn."}</p>}
 {visible.map(({p,i})=><article key={p.en}>
 <small>{i<saved.length?"Của bạn":"Mẫu"} · {!status(p)?"Chưa học":due(p)?"Cần ôn lại":"Ôn vào "+new Date(status(p).due).toLocaleDateString("vi-VN")}</small>
 <b lang="en">{p.en}</b><p>{p.vi}</p>
 <div><button onClick={()=>reset(i,"Nhớ câu")}>Luyện</button>
 {i<saved.length&&<button onClick={()=>{reset(i,"Thêm câu");edit(i);setDraft(p.en)}}>Sửa</button>}</div>
 </article>)}
 </>:mode==="Thêm câu"?<form key={editing} onSubmit={e=>{
   e.preventDefault();const vi=String(new FormData(e.currentTarget).get("vi")).trim(),en=draft.trim();
   if(!normalize(en)||!vi)return warn("Hãy nhập cả câu và nghĩa.");
   if(deck.some((p,i)=>i!==editing&&normalize(p.en)===normalize(en)))return warn("Câu này đã có trong sổ.");
   update([{en:en.normalize("NFC"),vi:vi.normalize("NFC")},...saved.filter((_,i)=>i!==editing)])
 }}>
 <p>Bôi đen một câu trên trang trước khi mở sổ hoặc nhập câu bên dưới. Câu được lưu trên máy và đồng bộ với hồ sơ học khi có mạng.</p>
 <label>Câu tiếng Anh<textarea required maxLength={300} value={draft} onChange={e=>setDraft(e.target.value)}/></label>
 <label>Nghĩa tiếng Việt<input required maxLength={300} name="vi" defaultValue={saved[editing]?.vi??""}/></label>
 <button>Lưu và luyện</button></form>:<>
 <p>{index+1} / {deck.length} · {index<saved.length?"Câu của bạn":"Câu mẫu"}</p>
 <progress aria-label="Vị trí trong sổ" value={index+1} max={deck.length}/>
 <strong>{mode==="Nhớ câu"?current.vi:"Nghe rồi viết lại câu tiếng Anh."}</strong>
 {(mode==="Nghe chép"||checked)&&<div><button onClick={()=>setUk(!uk)}>{uk?"Anh – Anh":"Anh – Mỹ"}</button>{[1,.7].map(rate=><button key={rate} onClick={()=>{
 if(!window.speechSynthesis)return warn("Trình duyệt chưa hỗ trợ đọc câu.");
 void speakText(current.en,uk?"en-GB":"en-US",rate)
 }}>{rate===1?"▶ Nghe":"Nghe chậm"}</button>)}</div>}
 <form onSubmit={e=>{e.preventDefault();record()}}>
 <textarea aria-label="Câu trả lời" placeholder="Nhập câu tiếng Anh…" value={answer} onChange={e=>{type(e.target.value);check(false)}}/>
 {checked&&<section role="status">{normalize(answer)===normalize(current.en)?"Chính xác!":answer?"Đối chiếu với câu mẫu":"Câu mẫu"}<b lang="en">{current.en}</b>{mode==="Nghe chép"&&current.vi}
 {status(current)&&<p>{due(current)?"Hãy thử lại sau khi xem câu mẫu.":"Lần ôn tiếp theo · "+new Date(status(current).due).toLocaleDateString("vi-VN")}</p>}
 </section>}
 <div><button>{answer?"Kiểm tra":"Xem đáp án"}</button><button type="button" onClick={()=>reset((index+1)%deck.length,mode)}>Câu tiếp →</button>
 {index<saved.length&&<button type="button" onClick={()=>{if(confirm("Xóa câu này khỏi sổ?"))update(saved.filter((_,i)=>i!==index))}}>Xóa câu</button>}</div>
 </form></>}
 {error&&<p role="alert">{error}</p>}
 </dialog></>
}

export function PhraseSummary({owner}:{owner:string}){
 const [book,show]=useState<Entry[]>([]);
 useEffect(()=>{
   function load(){try{show(readBook("wiu-phrases-"+owner).filter(p=>!p.deleted))}catch{show([])}}
   load();
   window.addEventListener("wiu-book-changed",load);
   return ()=>window.removeEventListener("wiu-book-changed",load);
 },[owner]);
 const now=Date.now();
 const ready=book.filter(p=>p.due<=now);
 const retry=ready.filter(p=>p.reviewed).length;
 const upcoming=book.filter(p=>p.due>now).sort((a,b)=>a.due-b.due);
 return <section className="day-panel phrase-summary">
  <h2>Sổ luyện câu</h2>
  <strong>{ready.length} câu cần ôn</strong>
  <p>{retry} câu ôn lại · {ready.length-retry} câu mới</p>
  <progress className="track-meter" aria-label="Câu đã ôn và chưa đến hạn" max={book.length||1} value={upcoming.length}/>
  {upcoming.length>0&&<small>Lần ôn tiếp theo · {new Date(upcoming[0].due).toLocaleDateString("vi-VN")}</small>}
  <button onClick={()=>{window.getSelection()?.removeAllRanges();window.dispatchEvent(new Event("wiu-book-open"))}}>{ready.length?"Ôn ngay":"Mở sổ"} →</button>
 </section>
}
