"use client";
import {useRef,useState} from "react";
import {speakText} from "@/lib/speech";

type Phrase={en:string;vi:string};
const samples=[
 {en:"Could you give me a hand?",vi:"Bạn giúp tôi một tay được không?"},
 {en:"The meeting has been postponed.",vi:"Cuộc họp đã bị hoãn."},
 {en:"I'll get back to you tomorrow.",vi:"Ngày mai tôi sẽ phản hồi bạn."},
 {en:"How long does it take to get there?",vi:"Đến đó mất bao lâu?"},
 {en:"I'd like to change my reservation.",vi:"Tôi muốn thay đổi đặt chỗ."}
];
const normalize=(s:string)=>s.normalize("NFC").toLowerCase().replace(/[’']/g,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();
type Review={level:number;due:number};
const fold=(s:string)=>normalize(s).normalize("NFD").replace(/\p{M}/gu,"").replaceAll("đ","d");
const intervals=[1,3,7,14,30];
export function PhraseLab({owner}:{owner:string}){
 const key="wiu-phrases-"+owner;
 const reviewKey=key+"-review";
 const [reviews,setReviews]=useState<Record<string,Review>>({});
 const [query,search]=useState("");
 const [editing,edit]=useState(-1);
 const [dueOnly,filter]=useState(false);
 const [now,clock]=useState(0);
 const [uk,setUk]=useState(false);
 const [graded,grade]=useState(false);
 const [blocked,block]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const [saved,save]=useState<Phrase[]>([]);
 const [index,select]=useState(0);
 const [mode,setMode]=useState("Nhớ câu");
 const [answer,type]=useState("");
 const [checked,check]=useState(false);
 const [draft,setDraft]=useState("");
 const [error,warn]=useState("");
 const deck=[...saved,...samples], current=deck[index]??samples[0];
 const status=(p:Phrase)=>reviews["en:"+normalize(p.en)];
 const due=(p:Phrase)=>(status(p)?.due??0)<=now;
 const visible=deck.map((p,i)=>({p,i})).filter(({p})=>(!dueOnly||due(p))&&fold(p.en+" "+p.vi).includes(fold(query)));
 function record(){
   check(true);
   if(graded||blocked)return;
   grade(true);
   if((status(current)?.due??0)>Date.now() && normalize(answer)===normalize(current.en))return;
   const correct=normalize(answer)===normalize(current.en);
   const level=correct?Math.min((status(current)?.level??0)+1,intervals.length):0;
   const time=Date.now();
   const next={...reviews,["en:"+normalize(current.en)]:{level,due:time+(level?intervals[level-1]*86400000:0)}};
   try{localStorage.setItem(reviewKey,JSON.stringify(next));setReviews(next);clock(time)}
   catch{warn("Không lưu được lịch ôn trên thiết bị này.")}
 }
 function reset(i:number,m:string){
   window.speechSynthesis?.cancel();grade(false);edit(-1);clock(Date.now());
   dialog.current?.scrollTo(0,0);
   if(m==="Danh sách"){search("");filter(false)}
   select(i);setMode(m);type("");check(false);warn("");
 }
 function open(){
   const selection=window.getSelection()?.toString().trim()??"";
   search("");filter(false);block(false);
   setDraft(selection.slice(0,300));reset(0,selection?"Thêm câu":"Nhớ câu");
   try{
     const rows=JSON.parse(localStorage.getItem(key)??"[]");
     if(!Array.isArray(rows)||!rows.every(p=>typeof p?.en==="string"&&typeof p.vi==="string"))throw Error();
     const stats=JSON.parse(localStorage.getItem(reviewKey)??"{}");
     if(!stats||typeof stats!=="object"||Array.isArray(stats)||!Object.values(stats as Record<string,Review>).every(r=>r&&Number.isInteger(r.level)&&r.level>=0&&r.level<=intervals.length&&Number.isFinite(r.due)))throw Error();
     setReviews(stats);save(rows);
   }catch{block(true);warn("Không đọc được sổ câu trên thiết bị này.")}
   dialog.current?.showModal();
 }
 function update(rows:Phrase[]){
   if(blocked)return warn("Sổ tạm khóa để bảo vệ dữ liệu chưa đọc được.");
   try{localStorage.setItem(key,JSON.stringify(rows));save(rows);reset(0,"Nhớ câu");setDraft("")}
   catch{warn("Không lưu được. Hãy kiểm tra dung lượng và quyền lưu trên trình duyệt.")}
 }
 return <>
 <button onMouseDown={e=>e.preventDefault()} onClick={open}>✦ Luyện câu</button>
 <dialog ref={dialog} aria-label="Sổ luyện câu" className="phrase-lab" onClose={()=>window.speechSynthesis?.cancel()}>
 <header><h2>Sổ luyện câu</h2><button aria-label="Đóng sổ" onClick={()=>dialog.current?.close()}>×</button></header>
 <div>{["Nhớ câu","Nghe chép","Danh sách","Thêm câu"].map(m=><button key={m} aria-pressed={mode===m} onClick={()=>{if(m==="Thêm câu")setDraft("");reset(index,m)}}>{m}</button>)}</div>
 {mode==="Danh sách"?<>
 <input type="search" placeholder="Tìm câu hoặc nghĩa…" aria-label="Tìm trong sổ" value={query} onChange={e=>search(e.target.value)}/>
 <div><button aria-pressed={!dueOnly} onClick={()=>filter(false)}>Tất cả · {deck.length}</button>
 <button aria-pressed={dueOnly} onClick={()=>filter(true)}>Cần ôn · {deck.filter(due).length}</button></div>
 {visible.length===0&&<p>{query?"Không tìm thấy câu phù hợp.":"Bạn đã ôn hết các câu đến hạn."}</p>}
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
 <p>Bôi đen một câu trên trang trước khi mở sổ hoặc nhập câu bên dưới. Câu của bạn chỉ lưu trên trình duyệt này.</p>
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
