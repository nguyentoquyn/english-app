"use client";
import { StudyIcon } from "@/components/study-icon";

import Link from "next/link";
import { useState } from "react";

const groups = [
  ["Luyện kỹ năng", [["nghe","Luyện nghe"],["doc","Luyện đọc"],["luyen","Dạng bài"],["ngu-phap","Ngữ pháp"],["noi","Phát âm"],["viet","Viết"],["toeic","Luyện thi TOEIC"],["thi","Thi thử"],["gia-su","Gia sư"]]],
  ["Học qua nội dung", [["phu-de","Phụ đề song ngữ"],["tam","Nghe · Tắm ngôn ngữ"],["doc-rieng","Đọc tài liệu"],["noi-dung","Kho học liệu"]]],
  ["Ghi nhớ", [["tu-vung","Thẻ từ vựng"],["so-tu","Sổ từ"],["kep","Kẹp từ"],["luot","Ôn lướt"],["on-tap?mode=errors","Sửa câu sai"]]],
] as const;


function simplify(value:string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replaceAll("đ","d").trim();
}

export function ExploreCatalog() {
  const [search,setSearch] = useState("");
  const [active,select] = useState("");
  const results = groups.map(([name,links]) => ({
    name,links:links.filter(([,label])=>(!active || active===name) && simplify(label+" "+name).includes(simplify(search)))
  })).filter(group=>group.links.length);
  return <div className="grid gap-6">
    <header className="study-stage">
      <h1 className="font-serif text-4xl">Khám phá</h1>
      <label htmlFor="tool-search" className="mt-4 block text-sm font-semibold"><StudyIcon name="search" size={18}/> Tìm hoạt động</label>
      <input id="tool-search" type="search" className="mt-2 min-h-12 w-full rounded-2xl border border-line bg-card px-4" placeholder="Ví dụ: ngữ pháp, nghe, phụ đề…" value={search} onChange={e=>setSearch(e.target.value)}/>
      <div className="mt-4 flex flex-wrap gap-2">
        {["",...groups.map(([name])=>name)].map(name=><button key={name} type="button" aria-pressed={active===name}
          className={"kit-press min-h-11 rounded-full px-4 text-sm font-semibold "+(active===name?"bg-teal text-white":"bg-card text-ink")}
          onClick={()=>select(name)}>{name||"Tất cả"}</button>)}
      </div>
    </header>
    <p role="status" className="text-sm text-muted">{results.reduce((n,g)=>n+g.links.length,0)} hoạt động</p>
    {!results.length && <section className="day-panel">
      <h2>Chưa tìm thấy hoạt động phù hợp</h2>
      <button type="button" className="day-more underline" onClick={()=>{select("");setSearch("");}}>Xóa bộ lọc</button>
    </section>}
    <div className="grid items-start gap-4 lg:grid-cols-[repeat(auto-fit,minmax(min(16rem,100%),1fr))]">
      {results.map(({name,links})=><section key={name} className="day-panel">
        <h2>{name}</h2>
        {links.map(([path,title])=><Link key={path} className="study-row" href={"/"+path}><StudyIcon href={path}/>{title}<StudyIcon name="arrow" size={17}/></Link>)}
      </section>)}
    </div>
  </div>;
}
