"use client";

import { useEffect, useRef, useState } from "react";
import { DictationPaint } from "@/components/dictation-paint";
import { FocusMode } from "@/components/focus-mode";
import { SoundToggle } from "@/components/sound-toggle";
import { buttonClass, fieldClass, panelClass, ProgressBar, quietClass } from "@/components/ui";
import type { Accent, Line } from "@/content/types";
import { buzz, playCue } from "@/lib/cue";
import { practiceDictation } from "@/lib/actions";
import { speak } from "@/lib/speech";

export function ListenRoom({ lines, accent }: { lines: Line[]; accent: Accent }) {
  const [index, setIndex] = useState(0);
  const [showEn, setShowEn] = useState(true);
  const [showVi, setShowVi] = useState(true);
  const [rate, setRate] = useState(1);
  const [markA, setMarkA] = useState<number | null>(null);
  const [markB, setMarkB] = useState<number | null>(null);
  const [looping, setLooping] = useState(false);
  const [heard, setHeard] = useState("");
  const [pending, setPending] = useState(false);
  const [note, setNote] = useState("");
  const [playing, setPlaying] = useState(false);
  const run = useRef(0);
  const live = useRef({ index, rate, looping, markA, markB });
  live.current = { index, rate, looping, markA, markB };
  const line = lines[index];

  useEffect(() => {
    return () => {
      run.current += 1;
      window.speechSynthesis?.cancel();
    };
  }, []);

  function stop() {
    run.current += 1;
    setLooping(false);
    setPlaying(false);
    window.speechSynthesis?.cancel();
  }

  async function playRange(from: number, to: number, loop: boolean) {
    const token = run.current + 1;
    run.current = token;
    setLooping(loop);
    setPlaying(true);
    const start = Math.min(from, to);
    const end = Math.max(from, to);
    const speed = live.current.rate;
    do {
      for (let cursor = start; cursor <= end; cursor += 1) {
        if (run.current !== token) return;
        setIndex(cursor);
        await speak(lines[cursor]?.line ?? "", accent, speed);
        if (run.current !== token) return;
      }
    } while (loop && run.current === token);
    if (run.current === token) {
      setLooping(false);
      setPlaying(false);
    }
  }

  function replay() {
    const at = live.current.index;
    stop();
    void playRange(at, at, false);
  }

  function togglePlay() {
    if (live.current.looping || playing) {
      stop();
      return;
    }
    const at = live.current.index;
    void playRange(at, at, false);
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target instanceof Element ? event.target : null;
      const typing = Boolean(target?.closest("input, textarea, select"));
      if ((event.ctrlKey || event.metaKey) && event.key === "ArrowLeft") {
        event.preventDefault();
        replay();
        return;
      }
      if (typing) return;
      if (event.key === " " && !event.repeat) {
        event.preventDefault();
        togglePlay();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!line) return <p className="text-sm text-muted">Bài này chưa có câu để nghe.</p>;

  async function grade() {
    setPending(true);
    const saved = await practiceDictation(line.line, heard, 20);
    setPending(false);
    if (!saved.ok) {
      setNote(saved.message);
      return;
    }
    playCue(saved.correct ? "ok" : "bad");
    if (!saved.correct) buzz(35);
    setNote(saved.correct ? "Đạt. Khớp từ khoảng 80% trở lên." : `Chưa đạt. Câu mẫu: ${saved.expected}`);
  }

  const start = markA ?? index;
  const end = markB ?? markA ?? index;
  const left = lines.length - index;

  return (
    <div className="grid gap-4 pb-36">
      <FocusMode active />
      <section className={`${panelClass} study-card`}>
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="font-serif text-2xl">
            Câu {index + 1}/{lines.length}
          </h2>
          <SoundToggle />
        </div>
        <ProgressBar label={`Còn ${left} câu`} value={Math.round((index / lines.length) * 100)} />
        <div className="mt-4 flex gap-2">
          <button className={quietClass} onClick={() => setShowEn((value) => !value)} type="button">
            {showEn ? "Ẩn tiếng Anh" : "Hiện tiếng Anh"}
          </button>
          <button className={quietClass} onClick={() => setShowVi((value) => !value)} type="button">
            {showVi ? "Ẩn dịch" : "Hiện dịch"}
          </button>
        </div>
        <p className="mt-4 text-sm text-muted">{line.speaker}</p>
        {showEn ? <p className="line-now mt-3">{line.line}</p> : <p className="mt-3 text-sm text-muted">Lời tiếng Anh đang ẩn.</p>}
        {showVi && line.vi ? <p className="mt-1 text-sm text-muted">{line.vi}</p> : null}
        <div className="mt-4 flex flex-wrap gap-2">
          <button className={quietClass} onClick={() => setRate(0.6)} type="button">
            Chậm
          </button>
          <button className={quietClass} onClick={() => setRate(1)} type="button">
            Vừa
          </button>
        </div>
        <label className="mt-4 block text-sm text-muted">
          Tốc độ {rate.toFixed(1)}×
          <input
            className="mt-2 h-11 w-full accent-teal"
            max={1.5}
            min={0.5}
            onChange={(event) => setRate(Number(event.target.value))}
            step={0.1}
            type="range"
            value={rate}
          />
        </label>
        <p className="mt-2 text-sm text-muted">
          Giọng đọc của trình duyệt không có thanh thời gian. Nút nghe lại phát cả câu đang chọn, tương đương tua lùi 3–5 giây trên file audio.
        </p>
        <p className="mt-2 text-sm text-muted">
          A: {markA === null ? "chưa đặt" : `câu ${markA + 1}`} · B: {markB === null ? "chưa đặt" : `câu ${markB + 1}`}
          {looping ? " · đang lặp" : ""}
        </p>
      </section>
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Phụ đề</h2>
        <ol className="mt-3 grid gap-2">
          {lines.map((item, itemIndex) => (
            <li key={`${item.line}-${itemIndex}`}>
              <button
                className={`min-h-14 w-full rounded-2xl border px-3 py-2 text-left text-base ${itemIndex === index ? "border-teal bg-foam" : "border-transparent bg-paper"}`}
                onClick={() => {
                  stop();
                  setIndex(itemIndex);
                  void playRange(itemIndex, itemIndex, false);
                }}
                type="button"
              >
                <span className="text-muted">{item.speaker}. </span>
                {showEn ? item.line : "•••"}
                {showVi && item.vi ? <span className="mt-1 block text-muted">{item.vi}</span> : null}
              </button>
            </li>
          ))}
        </ol>
      </section>
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Chép chính tả</h2>
        <textarea
          className={`${fieldClass} mt-3 min-h-28 py-3`}
          onChange={(event) => setHeard(event.target.value)}
          value={heard}
        />
        {heard.trim() ? (
          <div className="mt-3">
            <DictationPaint heard={heard} target={line.line} />
          </div>
        ) : null}
        <button className={`${buttonClass} mt-3`} disabled={pending || !heard.trim()} onClick={() => void grade()} type="button">
          {pending ? "Đang chấm" : "Chấm"}
        </button>
        {note ? <p className="mt-2 text-sm">{note}</p> : null}
      </section>
      <div className="listen-dock fixed inset-x-0 bottom-0 z-30 border-t border-line bg-card/95 px-3 py-3 backdrop-blur">
        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-2 md:max-w-5xl">
          <button className={`${buttonClass} min-h-14`} onClick={replay} type="button">
            Nghe lại câu
          </button>
          <button
            className={`${buttonClass} min-h-14`}
            onClick={() => {
              stop();
              void playRange(start, end, true);
            }}
            type="button"
          >
            Lặp A–B
          </button>
          <button className={quietClass} onClick={() => setMarkA(index)} type="button">
            Đặt A
          </button>
          <button className={quietClass} onClick={() => setMarkB(index)} type="button">
            Đặt B
          </button>
          <button className={quietClass} onClick={togglePlay} type="button">
            {playing ? "Dừng" : "Nghe"}
          </button>
          <button
            className={quietClass}
            disabled={index >= lines.length - 1}
            onClick={() => {
              stop();
              setIndex((value) => value + 1);
              setHeard("");
              setNote("");
            }}
            type="button"
          >
            Câu sau
          </button>
        </div>
        <p className="mx-auto mt-2 hidden max-w-3xl text-xs text-muted md:block">Phím cách để nghe hoặc dừng. Ctrl + mũi tên trái để nghe lại câu.</p>
      </div>
    </div>
  );
}
