"use client";

import { useEffect, useRef, useState } from "react";
import {ToeicReport} from "@/components/toeic-report";
import { AnswerForm } from "@/components/answer-form";
import { FocusMode } from "@/components/focus-mode";
import { buttonClass, panelClass, ProgressBar, quietClass } from "@/components/ui";
import type { Accent, Activity } from "@/content/types";
import { finishMock } from "@/lib/actions";

type Detail = { id: string; prompt: string; correct: boolean; expected: string; explain: string };

export function MockRoom({
  paperId,
  title,
  minutes,
  activities,
  accent,
  pointEach = 0,
}: {
  paperId: string;
  title: string;
  minutes: number;
  activities: Activity[];
  accent: Accent;
  pointEach?: number;
}) {
  const toeic=paperId.startsWith("mock-toeic-");
  const [flags,flag]=useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [left, setLeft] = useState(minutes * 60);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [summary, setSummary] = useState<{ correct: number; total: number; score: number; details: Detail[] } | null>(null);
  const answersRef = useRef(answers);
  const started = useRef(Date.now());
  const sent = useRef(false);
  const activity = activities[index];
  answersRef.current = answers;

  async function submit() {
    if (sent.current) return;
    sent.current = true;
    setPending(true);
    setError("");
    const seconds = Math.max(1, Math.round((Date.now() - started.current) / 1000));
    const result = await finishMock(paperId, answersRef.current, seconds).catch(()=>({ok:false as const,message:"Mất kết nối. Giữ trang này và nộp lại khi có mạng."}));
    setPending(false);
    if (!result.ok) {
      sent.current = false;
      setError(result.message);
      return;
    }
    setSummary({ correct: result.correct, total: result.total, score: result.score, details: result.details });
  }

  useEffect(() => {
    if (summary) return;
    const timer = window.setInterval(() => {
      setLeft(Math.max(0,minutes*60-Math.floor((Date.now()-started.current)/1000)));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [summary,minutes]);

  useEffect(() => {
    if (left === 0 && !summary) void submit();
  }, [left, summary]);

  if (!activity) return null;
  const clock = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;

  if (summary) {
    return (
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">{title}</h2>
        <p className="mt-2 text-sm">
          {summary.correct}/{summary.total} · {summary.score}%
          {pointEach ? ` · Điểm luyện ${(summary.correct * pointEach).toFixed(2)}. Không phải điểm thi.` : ""}
        </p>
        {toeic?<ToeicReport rows={summary.details}/>:<ul className="mt-4 grid gap-3 text-sm">
          {summary.details.map((item, itemIndex) => (
            <li key={item.id || itemIndex} className={`rounded-2xl px-3 py-3 ${item.correct ? "bg-ok-soft text-ok" : "bg-bad-soft"}`}>
              <p className="font-semibold">{item.correct ? "Đúng" : "Chưa đúng"}. {item.prompt}</p>
              {item.correct ? null : <p className="mt-1">Đáp án: {item.expected}</p>}
              {item.explain ? <p className="mt-1">{item.explain}</p> : null}
            </li>
          ))}
        </ul>}
      </section>
    );
  }

  return (
    <section className="study-stage study-card">
      <FocusMode active />
      <ProgressBar label={`Còn ${activities.length - index} câu`} value={activities.length ? Math.round((index / activities.length) * 100) : 0} />
      <div className="mt-3 flex items-center justify-between gap-3">
        <h2 className="font-serif text-2xl">{title}</h2>
        <p className={`text-sm ${left < 60 ? "text-warn" : "text-muted"}`}>{clock}</p>
      </div>
      <p className="mt-1 text-sm text-muted">
        Câu {index + 1}/{activities.length}. Hết giờ sẽ tự nộp.
      </p>
      {toeic&&<div className="mt-3">
        <button type="button" className={quietClass} aria-pressed={flags.includes(index)} onClick={()=>flag(flags.includes(index)?flags.filter(i=>i!==index):[...flags,index])}>{flags.includes(index)?"★ Đã đánh dấu":"☆ Đánh dấu"}</button>
        <details className="my-3"><summary className="cursor-pointer">Bảng câu hỏi · {activities.filter(a=>answers[a.id]).length}/{activities.length} đã làm · {flags.length} đánh dấu</summary>
        <div className="mt-3 flex max-h-60 flex-wrap gap-2 overflow-y-auto">{activities.map((a,i)=><button type="button" key={a.id} onClick={()=>setIndex(i)} aria-current={i===index?"step":undefined} className={`size-11 rounded-xl border ${i===index?"ring-2":""} ${answers[a.id]?"bg-teal-700 text-white":""}`}>{flags.includes(i)?"★":""}{i+1}</button>)}</div></details>
        {index!==activities.length-1&&<button type="button" disabled={pending} onClick={()=>{if(left===0||confirm("Nộp bài ngay? Câu bỏ trống sẽ tính sai."))void submit()}}>Nộp bài ngay</button>}
      </div>}
      <div className="mt-4">
        <AnswerForm
          key={activity.id}
          accent={accent}
          activity={activity}
          onChange={(value) => setAnswers((current) => ({ ...current, [activity.id]: value }))}
          value={answers[activity.id] ?? ""}
        />
      </div>
      {error ? <p className="mt-3 text-sm text-warn">{error}</p> : null}
      <div className="mt-4 flex flex-wrap gap-2">
        <button className={quietClass} disabled={index === 0} onClick={() => setIndex((value) => value - 1)} type="button">
          Câu trước
        </button>
        {index < activities.length - 1 ? (
          <button className={buttonClass} onClick={() => setIndex((value) => value + 1)} type="button">
            Câu tiếp
          </button>
        ) : (
          <button className={buttonClass} disabled={pending} onClick={() => void submit()} type="button">
            {pending ? "Đang chấm" : "Nộp bài"}
          </button>
        )}
      </div>
    </section>
  );
}
