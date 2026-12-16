"use client";
import {useState} from "react";
import {useRouter} from "next/navigation";
import {normalizeAnswer} from "@/content/grade";
import {recallAnswer} from "@/lib/actions";
import {buttonClass,quietClass,fieldClass} from "./ui";

export function RecallPanel({owner,item,stats}:{owner:string;item:null|{wordKey:string;probe:number;gap:string;lastReview:number|null};stats:{hits:number;total:number}}){
  const router=useRouter();
  const [value,set]=useState("");
  const [retry,edit]=useState("");
  const [error,report]=useState("");
  const [busy,wait]=useState(false);
  const [result,show]=useState<Awaited<ReturnType<typeof recallAnswer>>>(null);
  if(!item&&!stats.total)return null;
  async function answer(text:string){
    if(!item||busy)return;
    wait(true);
    try{
      const saved=await recallAnswer(owner,item.wordKey,item.lastReview,item.probe,text);
      if(saved){show(saved);report("")}
      else report("Thẻ đã thay đổi. Hãy tải lại trang để nhận thẻ mới.");
    }catch{report("Chưa xác nhận được kết quả. Hãy kiểm tra mạng và tải lại trang.")}
    finally{wait(false)}
  }
  return <section id="recall" className="day-panel grid gap-3" aria-label="Tự kiểm tra trí nhớ">
    {stats.total>0&&<p>Đúng lần đầu sau 7 ngày · {stats.hits}/{stats.total} từ</p>}
    {item&&<><h2>{item.probe?"Kiểm tra sau 7 ngày":"Tự nhớ trước khi lật thẻ"}</h2>
    <p className="text-lg">{item.gap}</p>
    {!result?<form className="grid gap-3" onSubmit={e=>{e.preventDefault();void answer(value)}}>
      <input className={fieldClass} value={value} onChange={e=>set(e.target.value)} maxLength={120} autoComplete="off" spellCheck={false} aria-label="Nhập từ tiếng Anh" placeholder="Nhập từ tiếng Anh"/>
      <div className="flex flex-wrap gap-2">
        <button className={buttonClass} disabled={busy||!value.trim()}>Kiểm tra</button>
        <button type="button" className={quietClass} disabled={busy} onClick={()=>answer("")}>Chưa nhớ · Xem đáp án</button>
      </div>
      <small>Đúng sẽ tính mức Tốt, sai hoặc xem đáp án sẽ tính mức Quên trong lịch ôn.</small>
    </form>:<>
      <strong role="status">{result.correct?"Đúng":"Cần ôn lại"} · {result.word} — {result.vi}</strong>
      <p>{result.example}</p><p>{result.tip}</p>
      {!result.correct&&<><input className={fieldClass} aria-label="Gõ lại từ đúng" placeholder="Gõ lại từ đúng" value={retry} onChange={e=>edit(e.target.value)}/>
      {retry&&<p role="status">{normalizeAnswer(retry)===normalizeAnswer(result.word)?"Đã sửa đúng":"Đối chiếu với câu mẫu rồi thử lại."}</p>}</>}
      <button className={quietClass} onClick={()=>router.refresh()}>Tiếp tục ôn</button>
    </>}
    {error&&<p role="alert">{error}</p>}</>}
  </section>
}
