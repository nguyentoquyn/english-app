"use client";
import Link from "next/link";
import {useState} from "react";
import {photoUrl} from "@/public/offline-order.js";

export type ReviewRow={id:string;prompt:string;correct:boolean;expected:string;explain:string;selected?:string;transcript?:string};
const focus=["Quan sát hành động và vị trí","Phân biệt câu hỏi và lời đáp gián tiếp","Theo dõi ý định từng người nói","Ghi chú từ khóa và thông báo thay đổi","Xác định từ loại và cấu trúc","Liên kết câu với ngữ cảnh","Đối chiếu bằng chứng giữa văn bản"];
export function ToeicReport({rows}:{rows:ReviewRow[]}){
 const [filter,set]=useState("all");
 const [part,select]=useState(0);
 const [reveal,show]=useState(false);
 const indexed=rows.map((r,i)=>({...r,no:i+1,p:Number(r.id.match(/-p([1-7])/)?.[1]??0)}));
 const wrong=indexed.filter(r=>!r.correct);
 const groups=focus.map((hint,i)=>{
  const all=indexed.filter(r=>r.p===i+1);
  const missed=all.filter(r=>!r.correct);
  const blank=missed.filter(r=>r.selected==="").length;
  return {n:i+1,total:all.length,missed:missed.length,blank,hint};
 }).filter(g=>g.total);
 const weakest=groups.filter(g=>g.missed>g.blank).sort((a,b)=>(b.missed-b.blank)/(b.total-b.blank)-(a.missed-a.blank)/(a.total-a.blank))[0];
 const visible=wrong.filter(r=>(!part||part===r.p)&&(filter==="all"||(filter==="blank"?r.selected==="":!!r.selected)));
 return <div className="my-4 grid gap-4 text-sm">
  <h3 className="text-xl font-bold">Phân tích sau thi</h3>
  <p>Chọn sai {wrong.filter(r=>r.selected).length} · Bỏ trống {wrong.filter(r=>r.selected==="").length} · Thiếu dữ liệu lựa chọn {wrong.filter(r=>r.selected===undefined).length}</p>
  {weakest&&<p>Ưu tiên Part {weakest.n} theo tỷ lệ sai trong số câu đã trả lời. {weakest.hint}. <Link className="underline" href={"/toeic?de=mock-toeic-deep-"+weakest.n}>Luyện lại kỹ năng →</Link></p>}
  <div className="grid gap-2 sm:grid-cols-2">{groups.map(g=><button key={g.n} className="rounded-xl border p-3 text-left aria-pressed:ring-2" aria-pressed={part===g.n} onClick={()=>select(part===g.n?0:g.n)}>
    <strong>Part {g.n} · {g.total-g.missed}/{g.total} đúng</strong> · {g.blank} trống
    <progress className="block w-full accent-teal-700" max={g.total} value={g.total-g.missed}/>
    {g.hint}
  </button>)}</div>
  {wrong.length>0&&<>
   <div className="flex flex-wrap gap-3"><select className="rounded-xl border p-2" aria-label="Lọc lỗi" value={filter} onChange={e=>set(e.target.value)}><option value="all">Tất cả lỗi</option><option value="wrong">Chọn sai</option><option value="blank">Bỏ trống</option></select>
   <button onClick={()=>show(!reveal)}>{reveal?"Ẩn đáp án":"Hiện đáp án"}</button>
   {part>0&&<button onClick={()=>select(0)}>Bỏ lọc Part {part}</button>}</div>
   <p>{visible.length} câu cần xem · Tự trả lời trước khi mở lời giải.</p>
   {visible.map(r=><article key={r.id} className="rounded-xl border p-4">
     <strong>Câu {r.no} · Part {r.p}</strong>
     <p className="whitespace-pre-line">{r.prompt}</p>
     {photoUrl(r.id)&&<img loading="lazy" className="max-h-48" src={photoUrl(r.id)} alt="Ảnh câu hỏi"/>}
     <p>{r.selected===undefined?"Lượt cũ chưa lưu lựa chọn":r.selected?"Bạn chọn "+r.selected:"Bỏ trống"}</p>
     <details open={reveal}><summary className="cursor-pointer py-2 font-semibold">Đối chiếu lời giải</summary>
      <strong>Đáp án · {r.expected}</strong><p>{r.explain}</p>
      {r.transcript&&<p className="mt-2 whitespace-pre-line" lang="en">{r.transcript}</p>}
     </details>
   </article>)}
  </>}
 </div>
}