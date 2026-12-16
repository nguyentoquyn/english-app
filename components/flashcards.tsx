"use client";
import { StudyIcon } from "@/components/study-icon";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { EmptyState } from "@/components/empty-state";
import { FocusMode } from "@/components/focus-mode";
import { Mascot } from "@/components/mascot";
import { SoundToggle } from "@/components/sound-toggle";
import { buttonClass, ProgressBar, quietClass } from "@/components/ui";
import { POS_VI } from "@/lib/labels";
import { cardStatus } from "@/lib/prefs";
import type { Accent } from "@/content/types";
import type { WordFace } from "@/lib/faces";
import { speak } from "@/lib/speech";
import { buzz, playCue } from "@/lib/cue";
import { rateWord } from "@/lib/actions";

const grades = [
  { grade: 1, icon: "repair", label: "Quên", key: "again" },
  { grade: 2, icon: "target", label: "Khó", key: "hard" },
  { grade: 3, icon: "check", label: "Tốt", key: "good" },
  { grade: 4, icon: "bolt", label: "Dễ", key: "easy" },
] as const;

function gradeTone(grade: number) {
  if (grade === 1) return `${quietClass} grade-key grade-again`;
  if (grade === 2) return `${quietClass} grade-key grade-hard`;
  if (grade === 4) return `${quietClass} grade-key grade-easy`;
  return `${buttonClass} grade-key`;
}

function burstCopy(grade: 1 | 2 | 3 | 4) {
  if (grade === 1) return "Quên rồi. Xem lại sớm.";
  if (grade === 2) return "Khó một chút. Gặp lại sớm hơn.";
  if (grade === 4) return "Dễ. Để lâu hơn.";
  return "Tốt. Gặp lại đúng lúc.";
}

function burstClass(grade: 1 | 2 | 3 | 4) {
  if (grade === 1) return "feedback-shake answer-bad";
  if (grade === 2) return "feedback-nudge";
  return "feedback-pop answer-ok";
}

function statusTone(label: string) {
  if (label === "Đã thuộc") return "status-chip status-known";
  if (label === "Đang học") return "status-chip status-learn";
  return "status-chip status-new";
}

function emphasize(example: string, word: string) {
  const at = example.toLowerCase().indexOf(word.toLowerCase());
  if (at < 0) return example;
  return (
    <>
      {example.slice(0, at)}
      <strong className="text-ink">{example.slice(at, at + word.length)}</strong>
      {example.slice(at + word.length)}
    </>
  );
}

export function Flashcards({
  faces,
  accent,
  title,
  empty,
  focus = false,
  continueHref = "/hom-nay",
  continueLabel = "Về hôm nay",
}: {
  faces: WordFace[];
  accent: Accent;
  title: string;
  empty: string;
  focus?: boolean;
  continueHref?: string;
  continueLabel?: string;
}) {
  const router = useRouter();
  const [queue, setQueue] = useState(faces);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [burst, setBurst] = useState<1 | 2 | 3 | 4 | null>(null);
  const point = useRef<{ x: number; y: number } | null>(null);
  const busy = useRef(false);
  const adopt = useRef(false);
  const face = queue[index];
  const left = Math.max(queue.length - index, 0);

  useEffect(() => {
    if (!adopt.current) return;
    adopt.current = false;
    setQueue(faces);
    setIndex(0);
    setOpen(false);
    setNote("");
    setBurst(null);
  }, [faces]);

  function reveal() {
    if (busy.current) return;
    setOpen(true);
    playCue("flip");
  }

  function rate(grade: 1 | 2 | 3 | 4) {
    if (!face || busy.current) return;
    const key = face.wordKey;
    const at = index;
    busy.current = true;
    setNote("");
    setBurst(grade);
    playCue(grade === 1 ? "bad" : "ok");
    if (grade === 1) buzz(40);

    void rateWord(key, grade).then((saved) => {
      busy.current = false;
      setBurst(null);
      if (!saved.ok) {
        setNote(saved.message);
        return;
      }
      setOpen(false);
      setIndex(at + 1);
      if (at + 1 >= queue.length) buzz([20, 40, 20]);
    }).catch(() => {
      busy.current = false;
      setBurst(null);
      setNote("Chưa xác nhận được kết quả. Kiểm tra kết nối rồi thử lại.");
    });
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target instanceof Element ? event.target : null;
      if (document.querySelector("dialog[open]") || !focus || !queue[index] || event.repeat || target?.closest("input, textarea, select, button, a, [contenteditable]")) return;
      if (event.key === " ") {
        event.preventDefault();
        if (!open) reveal();
        else speak(queue[index].word, accent);
      }
      if (!open) return;
      if (event.key === "1") rate(1);
      if (event.key === "2") rate(2);
      if (event.key === "3") rate(3);
      if (event.key === "4") rate(4);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!face) {
    if (!queue.length) {
      return <EmptyState action={continueLabel} body={empty} href={continueHref} title={title} />;
    }
    return (
      <section className="study-stage study-card">
        <Mascot line="Bạn đã hoàn thành một lượt ôn. Muốn luyện thêm hay nghỉ một chút?" />
        <p className="mt-4 text-sm font-semibold text-teal">Kết quả ôn tập</p>
        <h2 className="mt-1 font-serif text-3xl">Hoàn thành lượt ôn</h2>
        <p className="mt-2 text-sm leading-6 text-muted">Đã chấm {queue.length} thẻ. Phiên ngắn giúp bạn giữ mạch học.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            className={buttonClass}
            onClick={() => {
              adopt.current = true;
              router.refresh();
            }}
            type="button"
          >
            Tiếp tục
          </button>
          {continueHref !== "/hom-nay" && <Link className={quietClass} href={continueHref}>{continueLabel}</Link>}
          <Link className={quietClass} href="/hom-nay">
            Về hôm nay
          </Link>
        </div>
      </section>
    );
  }

  const hint = face.vi.split(/[\s,]/).find(Boolean) ?? "";
  const status = cardStatus(face.state);

  return (
    <section
      className={`study-stage study-card ${burst === 1 ? "answer-bad" : burst ? "answer-ok" : ""}`}
      onPointerDown={(event) => {
        point.current = { x: event.clientX, y: event.clientY };
      }}
      onPointerUp={(event) => {
        if (!point.current) return;
        const dx = event.clientX - point.current.x;
        const dy = event.clientY - point.current.y;
        point.current = null;
        if ((event.target instanceof Element && event.target.closest("button")) || (Math.abs(dx) < 48 && Math.abs(dy) < 48)) return;
        if (!open && dy < -48) reveal();
        if (open && dx >= 64) rate(3);
        if (open && dx <= -64) rate(1);
      }}
    >
      <FocusMode active={focus} />
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-teal-deep">{title}</p>
        <div className="flex items-center"><SoundToggle /><Link className="exit-lesson" href="/hom-nay"><StudyIcon name="pause" size={16}/>Tạm dừng</Link></div>
      </div>
      <ProgressBar label={`Thẻ ${index+1} / ${queue.length} · Còn ${left} thẻ`} value={Math.round((index / queue.length) * 100)} />
      <div className="mt-5" key={face.wordKey}>
        <div className="flip-scene">
        <div className={`flip-card ${open ? "is-open" : ""}`}>
          <div className="flip-face flip-front" inert={open}>
            <div className="flip-scroll">
            <span className={statusTone(status)}>{status}</span>
            <button className="mt-4 block min-h-11 w-full text-left" onClick={() => speak(face.word, accent)} type="button">
              <p className="prompt-word">{face.word}</p>
              <p className="mt-2 text-sm text-muted"><StudyIcon name="speaker" size={18}/> Nghe</p>
            </button>
            {hint ? <p className="mt-4 text-sm text-amber">Gợi ý: {hint}…</p> : null}
            <button className={`${buttonClass} mt-6 min-h-14 w-full text-lg`} onClick={reveal} type="button">
              <StudyIcon name="cards"/> Xem nghĩa
            </button>
            </div>
          </div>
          <div className="flip-face flip-back" inert={!open}>
            <div className="flip-scroll">
            <div className="flex flex-wrap items-center gap-2">
              <span className={statusTone(status)}>{status}</span>
              <span className="text-sm text-muted">{POS_VI[face.pos] ?? face.pos}</span>
              {face.ipa ? <span className="ipa text-sm text-muted">/{face.ipa}/</span> : null}
            </div>
            <button className="mt-3 min-h-11 text-left" onClick={() => speak(face.word, accent)} type="button">
              <p className="text-sm text-muted"><StudyIcon name="speaker" size={18}/> Nghe lại</p>
              <p className="prompt-word mt-1">{face.word}</p>
            </button>
            <p className="answer-vi mt-4">{face.vi}</p>
            <p className="mt-3 text-base leading-7 text-muted">{emphasize(face.example, face.word)}</p>
            </div>
          </div>
        </div>
        </div>
      </div>
      {burst ? (
        <p className={`mt-4 text-base font-semibold ${burstClass(burst)}`} aria-live="polite" key={burst}>
          {burstCopy(burst)}
        </p>
      ) : null}
      {open ? (
        <div className="card-swap mt-6 grid gap-2">
          <p className="text-sm text-muted">Chọn một mức. Quên xem lại sớm. Dễ để lâu hơn.</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {grades.map((item) => (
            <button key={item.grade} className={gradeTone(item.grade)} onClick={() => rate(item.grade)} type="button">
              <span className="flex flex-col items-center leading-tight">
                <span className="text-[11px] font-semibold opacity-70">{item.grade}</span>
                <span className="inline-flex items-center justify-center gap-1"><StudyIcon name={item.icon} size={17}/>{item.label}</span>
                <span className="text-xs font-normal opacity-80">{face.intervals[item.key]}</span>
              </span>
            </button>
          ))}
          </div>
        </div>
      ) : null}
      <p className="mt-3 text-xs text-muted md:hidden">Vuốt lên để lật. Khi đã mở, vuốt phải là Tốt, vuốt trái là Quên.</p>
      <p className="mt-3 hidden text-xs text-muted md:block">Phím cách để lật hoặc nghe. Phím 1–4 để chấm Quên, Khó, Tốt, Dễ.</p>
      {note ? <p className="mt-3 text-sm text-warn">{note}</p> : null}
    </section>
  );
}
