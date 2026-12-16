"use client";
import {PhraseLab} from "./phrase-lab";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {usePathname} from "next/navigation";
import {StudyIcon} from "./study-icon";

const places=[
 ["toeic","TOEIC Studio"],["gia-su","Gia sư"],["phu-de","Phụ đề song ngữ"],["so-tu","Sổ từ"],
 ["on-tap?mode=errors","Sửa câu sai"],["luot","Ôn nhanh"],["nghe","Nghe"],["noi","Nói"],["doc","Đọc"],["viet","Viết"],
 ["doc-rieng","Đọc tài liệu"],["tam","Tắm ngôn ngữ"],["tu-vung","Thẻ từ"],["ngu-phap","Ngữ pháp"],["thi","Thi thử"],
 ["lo-trinh","Lộ trình"],["bat-dau","Tự chọn trình độ"],["xep-lop","Xếp lớp tùy chọn"],["tien-bo","Tiến bộ"],["kham-pha","Khám phá"]
];
const clean=(s:string)=>s.normalize("NFD").toLowerCase().replace(/\p{M}/gu,"").replaceAll("đ","d");
export function QuickLaunch({owner}:{owner:string}){
 const page=usePathname();
 const key="wiu-favorite-"+owner;
 const [pins,setPins]=useState(["toeic","gia-su","phu-de"]);
 const [query,search]=useState("");
 const [message,say]=useState("");
 const modal=useRef<HTMLDialogElement>(null);
 const input=useRef<HTMLInputElement>(null);
 function open(){search("");say("");modal.current?.showModal();input.current?.focus()}
 useEffect(()=>{
  const id=requestAnimationFrame(()=>{
   try{const stored=JSON.parse(localStorage.getItem(key)??"null");if(Array.isArray(stored))setPins(stored.filter(p=>places.some(([slug])=>slug===p)).slice(0,5))}catch{}
  });
  function shortcut(e:KeyboardEvent){
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"&&!document.querySelector("dialog[open]")){e.preventDefault();open()}
  }
  window.addEventListener("keydown",shortcut);
  return ()=>{cancelAnimationFrame(id);window.removeEventListener("keydown",shortcut)};
 },[key]);
 function pin(slug:string){
  if(!pins.includes(slug)&&pins.length>=5){say("Đã có 5 lối tắt. Bỏ ghim một mục để thêm mục khác.");return}
  const updated=pins.includes(slug)?pins.filter(p=>p!==slug):[...pins,slug];
  setPins(updated);say("");
  try{localStorage.setItem(key,JSON.stringify(updated))}catch{say("Chỉ lưu được trong phiên này.")}
 }
 const results=places.filter(([slug,label])=>clean(label+" "+slug).includes(clean(query.trim())));
 return <>
  <nav className="launch-pad study-quiet" data-home={page==="/hom-nay"} aria-label="Lối tắt của bạn">
   <button onClick={open}>Tìm & ghim <kbd>Ctrl K</kbd></button>
   <PhraseLab owner={owner}/>
   {pins.map(p=><Link href={"/"+p} key={p} aria-current={page==="/"+p?"page":undefined}><StudyIcon href={"/"+p} size={19}/>{places.find(([slug])=>slug===p)?.[1]}</Link>)}
  </nav>
  <dialog className="launch-modal" ref={modal} aria-label="Tìm hoạt động">
   <div><input ref={input} type="search" placeholder="Tìm kỹ năng, bài thi, công cụ…" aria-label="Tìm hoạt động" value={query} onChange={e=>search(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.nativeEvent.isComposing)modal.current?.querySelector("a")?.click()}}/>
   <button aria-label="Đóng tìm kiếm" onClick={()=>modal.current?.close()}>×</button></div>
   <p role="status">{message||"Ghim tối đa 5 mục vào Hôm nay · "+pins.length+"/5"}</p>
   <section>{results.map(([slug,label])=><div key={slug}><Link href={"/"+slug} onClick={()=>modal.current?.close()}><StudyIcon href={"/"+slug}/>{label}</Link>
    <button aria-label={"Ghim "+label} aria-pressed={pins.includes(slug)} onClick={()=>pin(slug)}>{pins.includes(slug)?"★":"☆"}</button></div>)}
    {!results.length&&<p>Chưa tìm thấy. Thử “nghe” hoặc “TOEIC”.</p>}</section>
  </dialog>
 </>
}