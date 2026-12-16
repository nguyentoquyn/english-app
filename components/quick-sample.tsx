"use client";
import { StudyIcon } from "@/components/study-icon";
import { useState } from "react";
import Link from "next/link";
import { MascotMark } from "@/components/mascot";

const samples = [
  {prompt:"Good morning! What’s your name?", meaning:"Chào buổi sáng! Bạn tên gì?", choices:["I’m fine.","My name is Lan.","See you soon."], answer:1, note:"Dùng “My name is…” để giới thiệu tên."},
  {prompt:"Where are you from?",meaning:"Bạn đến từ đâu?",choices:["I’m from Vietnam.","I’m fifteen.","I’m a student."],answer:0,note:"Dùng “I’m from…” để nói nơi bạn đến."},
  {prompt:"Nice to meet you!",meaning:"Rất vui được gặp bạn!",choices:["You’re welcome.","Good night!","Nice to meet you, too!"],answer:2,note:"“Too” ở cuối câu mang nghĩa “cũng vậy”."},
];

export function QuickSample({href}:{href:string}) {
  const [index,move] = useState(0);
  const [choice,pick] = useState<number|null>(null);
  const [score,setScore] = useState(0);
  const current = samples[index];
  return <section className="sample-box" aria-label="Bài học thử">
    <header><MascotMark/><div><strong>Chào hỏi bằng tiếng Anh</strong>
      <p className="text-sm text-muted">Học thử · {current ? "Câu "+(index+1)+" / "+samples.length : "Hoàn thành"}</p></div></header>
    <div className="sample-steps" aria-hidden>{samples.map((s,n)=><i key={s.prompt} data-active={n<=index}/>)}</div>
    {current ? <div key={index} className="sample-question">
      <p className="text-sm text-muted">Chọn lời đáp phù hợp</p>
      <h2 lang="en" aria-live="polite">{current.prompt}</h2>
      {current.choices.map((text,n)=><button type="button" key={text} disabled={choice!==null}
        data-answer={choice===null?"":n===current.answer?"correct":choice===n?"wrong":""}
        onClick={()=>{pick(n);if(n===current.answer)setScore(value=>value+1);}}>
        <b>{String.fromCharCode(65+n)}</b><span lang="en">{text}</span>
        {choice!==null && n===current.answer && <strong aria-label="Đáp án đúng"><StudyIcon name="check"/></strong>}
        {choice===n && n!==current.answer && <strong aria-label="Đáp án sai"><StudyIcon name="cross"/></strong>}
      </button>)}
      <div role="status" className="mt-4 text-sm leading-6">{choice!==null &&
        <><strong>{choice===current.answer?"Chính xác!":"Thử nhớ cách nói này nhé."}</strong> {current.meaning} {current.note}</>}</div>
      {choice!==null && <button type="button" className="sample-next" onClick={()=>{pick(null);move(index+1);}}>{index===samples.length-1?"Xem kết quả":"Câu tiếp theo"} <StudyIcon name="arrow"/></button>}
    </div> : <div role="status">
      <h2>Đúng {score} / {samples.length} câu</h2>
      <p>Bạn đã luyện giới thiệu tên, quê quán và chào người mới gặp.</p>
      <Link className="day-action" href={href}>Vào học <StudyIcon name="arrow"/></Link>
      <button type="button" className="ml-4 min-h-11 underline" onClick={()=>{move(0);pick(null);setScore(0);}}>Làm lại</button>
    </div>}
  </section>;
}
