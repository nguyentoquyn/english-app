"use client";
import Link from "next/link";
import {useState} from "react";
import {StudyIcon} from "./study-icon";

type Item={href:string;title:string;level:string};
const fold=(s:string)=>s.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replaceAll("đ","d").trim();
export function Library({title,items}:{title:string;items:Item[]}){
 const [query,search]=useState("");
 const [level,filter]=useState("");
 const [limit,show]=useState(24);
 const results=items.filter(i=>(!level||level===i.level)&&fold(i.title).includes(fold(query)));
 return <div className="skill-library grid gap-4">
  <header>
   <h1 className="font-serif">{title}</h1>
   <div className="mt-4 flex flex-wrap gap-2">
    <input type="search" className="flex-1 rounded-xl bg-card p-3 basis-52" aria-label="Tìm bài" placeholder="Tìm tên bài không cần dấu…" value={query} onChange={e=>{search(e.target.value);show(24)}}/>
    <select aria-label="Trình độ" className="rounded-xl bg-card p-3" value={level} onChange={e=>{filter(e.target.value);show(24)}}>
     <option value="">Mọi trình độ</option>
     {Array.from(new Set(items.map(i=>i.level))).sort().map(l=><option key={l}>{l}</option>)}
    </select>
   </div>
  </header>
  <p role="status">{results.length?results.length+" bài":"Không tìm thấy bài. Thử đổi từ khóa hoặc trình độ."}</p>
  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
   {results.slice(0,limit).map(i=><Link key={i.href} href={i.href} prefetch={false} className="bg-card border border-line grid content-start gap-3 p-5">
    <span className="flex items-center gap-2 text-sm font-bold text-muted"><StudyIcon href={i.href.split("/").slice(0,2).join("/")}/>{i.level}<span className="ml-auto">→</span></span>
    <strong>{i.title}</strong>
   </Link>)}
  </div>
  {limit<results.length&&<button className="rounded-xl bg-foam p-3" onClick={()=>show(limit+24)}>Xem thêm bài</button>}
 </div>
}