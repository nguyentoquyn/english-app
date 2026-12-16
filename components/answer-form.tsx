"use client";
import {optionOrder,photoUrl} from "@/public/offline-order.js";
import { StudyIcon } from "@/components/study-icon";

import { useEffect, useRef, useState } from "react";
import { DictationPaint } from "@/components/dictation-paint";
import { countWords } from "@/content/grade";
import type { Accent, Activity } from "@/content/types";
import { listenOnce, speak } from "@/lib/speech";

function shuffle<T>(items: T[]) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const current = copy[index];
    copy[index] = copy[swap];
    copy[swap] = current;
  }
  return copy;
}

export function AnswerForm({
  activity,
  accent,
  value,
  onChange,
  locked,
  result,
}: {
  activity: Activity;
  accent: Accent;
  value: string;
  onChange: (value: string) => void;
  locked?: boolean;
  result?: { correct: boolean; expected: string; explain: string } | null;
}) {
  const [shown, setShown] = useState(false);
  const [mic, setMic] = useState("");
  const [pool] = useState(() =>
    activity.type === "order" ? shuffle(activity.answer.split(" ").map((text, index) => ({ text, index }))) : [],
  );
  const [chunks] = useState(() =>
    activity.type === "sort" ? shuffle(activity.lines.map((text, index) => ({ text, index }))) : [],
  );
  const [picked, setPicked] = useState<number[]>([]);
  const [chunkPicked, setChunkPicked] = useState<number[]>([]);
  const [rights] = useState(() =>
    activity.type === "match" ? shuffle(activity.pairs.map((pair, index) => ({ ...pair, index }))) : [],
  );
  const [left, setLeft] = useState<number | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [miss, setMiss] = useState<{ key: string; tick: number } | null>(null);
  const missCount = useRef(0);
  const missTimer = useRef<number | null>(null);

  function markMiss(key: string) {
    if (missTimer.current !== null) window.clearTimeout(missTimer.current);
    missCount.current += 1;
    setMiss({ key, tick: missCount.current });
    missTimer.current = window.setTimeout(() => {
      setMiss(null);
      missTimer.current = null;
    }, 480);
  }

  function sentence(next: number[]) {
    return next.map((index) => pool.find((item) => item.index === index)?.text ?? "").join(" ");
  }

  const audio = useRef<HTMLAudioElement|null>(null);
  useEffect(()=>()=>{audio.current?.pause();audio.current=null},[]);
  async function play(text: string, rate = 1) {
    if(activity.id.startsWith("exam-toeic") && window.crypto.subtle){
      audio.current?.pause();
      const hash=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));
      const id=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,"0")).join("");
      const clip=new Audio("/api/audio?id="+id);
      audio.current=clip;
      clip.playbackRate=rate;
      try{await clip.play();return}catch{if(audio.current!==clip)return}
    }
    await speak(text, accent, rate);
  }

  async function record() {
    if (activity.type !== "speak" && activity.type !== "dictation") return;
    setMic("");
    try {
      onChange(await listenOnce(accent));
    } catch (error) {
      const code = error instanceof Error ? error.message : "";
      setMic(
        code === "unsupported"
          ? "Trình duyệt này không nhận giọng. Hãy dùng Chrome hoặc Edge."
          : "Không nghe rõ. Thử lại gần micro.",
      );
    }
  }

  const say = "say" in activity ? activity.say : "";

  return (
    <div className="grid gap-4">
      <p className="prompt-ask">{activity.prompt}</p>
      {photoUrl(activity.id)&&<img alt="Ảnh đề bài TOEIC Part 1" className="mx-auto max-h-80 max-w-full rounded-2xl object-contain" src={photoUrl(activity.id)}/>}
      {say && (activity.type === "listen" || activity.type === "dictation" || activity.type === "speak") ? (
        <div className="flex flex-wrap gap-2">
          <button className="min-h-11 rounded-full bg-foam px-4 text-base font-medium text-teal-deep" onClick={() => play(say)} type="button">
            Nghe
          </button>
          <button className="min-h-11 rounded-full bg-foam px-4 text-base font-medium text-teal-deep" onClick={() => play(say, 0.75)} type="button">
            Nghe chậm
          </button>
          {activity.type !== "speak" ? (
            <button className="rounded-full px-3 py-1.5 text-sm text-muted underline" onClick={() => setShown(true)} type="button">
              Không nghe được? Xem câu
            </button>
          ) : null}
        </div>
      ) : null}
      {shown && say ? <p className="text-sm text-muted">Câu vừa phát: {say}</p> : null}

      {activity.type === "choice" || activity.type === "listen" ? (
        <div className="grid gap-2">
          {optionOrder(activity.id,activity.options.length).map((index,position) => {
            const option=activity.options[index];
            const selected = value === String(index);
            const answer = result ? index === activity.answer : false;
            return (
              <button
                key={option}
                className={`choice-row ${
                  answer ? "border-ok bg-ok-soft" : result && selected ? "feedback-shake border-bad bg-bad-soft line-through" : selected ? "border-teal bg-foam" : "border-line bg-white"
                }`}
                disabled={locked}
                onClick={() => onChange(String(index))}
                type="button"
              >
                <span className="choice-index">{position + 1}</span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      {activity.type === "fill" ? (
        <input
          className="min-h-11 w-full rounded-2xl border border-line bg-white px-3 py-3 text-base outline-none focus:border-teal"
          disabled={locked}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Điền từ còn thiếu"
          value={value}
        />
      ) : null}

      {activity.type === "order" ? (
        <div className="grid gap-3">
          <p className="min-h-12 rounded-2xl border border-dashed border-line bg-white px-3 py-3 text-sm">
            {picked.map((index) => pool.find((item) => item.index === index)?.text).join(" ") || "Chọn từ theo thứ tự."}
          </p>
          <div className="flex flex-wrap gap-2">
            {pool.map((item) => (
              <button
                key={item.index}
                className="min-h-11 rounded-full border border-line bg-white px-3 text-base disabled:opacity-40"
                disabled={locked || picked.includes(item.index)}
                onClick={() => {
                  const next = [...picked, item.index];
                  setPicked(next);
                  onChange(sentence(next));
                }}
                type="button"
              >
                {item.text}
              </button>
            ))}
            <button
              className="text-sm text-muted underline"
              disabled={locked}
              onClick={() => {
                setPicked([]);
                onChange("");
              }}
              type="button"
            >
              Xóa
            </button>
          </div>
        </div>
      ) : null}

      {activity.type === "match" ? (
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="grid gap-2">
            {activity.pairs.map((pair, index) => (
              <button
                key={pair.left}
                className={`min-h-14 rounded-2xl border px-3 py-2 text-left text-base ${done.includes(index) ? "border-teal bg-foam" : left === index ? "border-teal bg-foam" : "border-line bg-white"}`}
                disabled={locked || done.includes(index)}
                onClick={() => setLeft(index)}
                type="button"
              >
                {pair.left}
              </button>
            ))}
          </div>
          <div className="grid gap-2">
            {rights.map((pair) => (
              <button
                key={`${pair.right}-${miss?.key === pair.right ? miss.tick : 0}`}
                className={`min-h-14 rounded-2xl border px-3 py-2 text-left text-base ${done.includes(pair.index) ? "border-teal bg-foam" : miss?.key === pair.right ? "feedback-shake border-bad bg-bad-soft" : "border-line bg-white"}`}
                disabled={locked || done.includes(pair.index)}
                onClick={() => {
                  if (left === null || activity.type !== "match") return;
                  if (left === pair.index) {
                    const next = [...done, pair.index];
                    setDone(next);
                    setLeft(null);
                    setMiss(null);
                    if (next.length === activity.pairs.length) onChange("complete");
                  } else {
                    markMiss(pair.right);
                  }
                }}
                type="button"
              >
                {pair.right}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {activity.type === "fix" ? <p className="rounded-2xl bg-clay/70 px-3 py-3 text-sm line-through">{activity.wrong}</p> : null}

      {activity.type === "bool" ? (
        <div className="flex gap-2">
          {[
            ["dung", "Đúng"],
            ["sai", "Sai"],
          ].map(([id, label]) => (
            <button
              key={id}
              className={`min-h-11 rounded-full px-4 text-base ${value === id ? "bg-teal text-white" : "border border-line bg-white"}`}
              disabled={locked}
              onClick={() => onChange(id)}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
      ) : null}

      {activity.type === "sort" ? (
        <div className="grid gap-3">
          <p className="min-h-12 rounded-2xl border border-dashed border-line bg-white px-3 py-3 text-sm">
            {chunkPicked.map((item) => chunks.find((chunk) => chunk.index === item)?.text).join(" / ") || "Chọn các câu theo thứ tự."}
          </p>
          <div className="grid gap-2">
            {chunks.map((item) => (
              <button
                key={item.index}
                className="min-h-14 rounded-2xl border border-line bg-white px-3 py-2 text-left text-base disabled:opacity-40"
                disabled={locked || chunkPicked.includes(item.index)}
                onClick={() => {
                  const next = [...chunkPicked, item.index];
                  setChunkPicked(next);
                  onChange(next.map((pickedIndex) => chunks.find((chunk) => chunk.index === pickedIndex)?.text ?? "").join(" "));
                }}
                type="button"
              >
                {item.text}
              </button>
            ))}
            <button
              className="text-sm text-muted underline"
              disabled={locked}
              onClick={() => {
                setChunkPicked([]);
                onChange("");
              }}
              type="button"
            >
              Xóa
            </button>
          </div>
        </div>
      ) : null}

      {activity.type === "dictation" || activity.type === "write" || activity.type === "speak" || activity.type === "fix" ? (
        <textarea
          className="min-h-28 w-full rounded-2xl border border-line bg-white px-3 py-3 text-base outline-none focus:border-teal focus:ring-2 focus:ring-teal/25"
          disabled={locked}
          onChange={(event) => onChange(event.target.value)}
          placeholder={
            activity.type === "write"
              ? "Viết bằng tiếng Anh"
              : activity.type === "speak"
                ? "Transcript sẽ hiện ở đây"
                : activity.type === "fix"
                  ? "Viết lại câu đúng"
                  : "Gõ những gì bạn nghe được"
          }
          value={value}
        />
      ) : null}

      {activity.type === "write" ? (
        <p className="text-sm text-muted">
          {countWords(value)} từ. Cần ít nhất {activity.minWords}. {activity.hint}
        </p>
      ) : null}

      {activity.type === "speak" ? (
        <div className="flex flex-wrap gap-2">
          <button className="min-h-11 rounded-full bg-teal px-4 text-base font-semibold text-white" disabled={locked} onClick={record} type="button">
            Ghi âm
          </button>
          <button
            className="min-h-11 rounded-full border border-line bg-white px-4 text-base"
            disabled={locked}
            onClick={() => {
              onChange(activity.say);
              setMic("Bạn tự đánh dấu đã đọc vì máy không nhận giọng. Đây không phải điểm âm vị.");
            }}
            type="button"
          >
            Tôi đã đọc
          </button>
        </div>
      ) : null}
      {mic ? <p className="text-sm text-muted">{mic}</p> : null}
      {activity.type === "speak" ? <p className="text-sm text-muted">{activity.tip}</p> : null}

      {say && value.trim() && (activity.type === "dictation" || activity.type === "speak") ? (
        <DictationPaint heard={value} target={say} />
      ) : null}

      {result ? (
        <div role="status" key={`${result.correct}-${result.expected}`} className={`rounded-2xl border px-3 py-3 text-base ${result.correct ? "feedback-pop answer-ok border-ok bg-ok-soft text-ok" : "feedback-shake answer-bad border-bad bg-bad-soft"}`}>
          <p className="font-semibold"><StudyIcon name={result.correct?"check":"repair"}/> {result.correct ? "Đúng." : "Chưa đúng."}</p>
          {result.correct ? null : (
            <p className="mt-1">
              <span className="text-bad line-through">{value}</span> <span className="text-ok">{result.expected}</span>
            </p>
          )}
          {result.explain ? (
            <p className={`mt-2 text-lg leading-7 ${result.correct ? "text-ok" : "text-ink"}`}>
              <span className="font-semibold">Vì sao. </span>
              {result.explain}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
