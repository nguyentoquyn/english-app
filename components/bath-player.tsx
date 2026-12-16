"use client";

import { useEffect, useRef, useState } from "react";
import { FocusMode } from "@/components/focus-mode";
import { buttonClass, panelClass, ProgressBar, quietClass } from "@/components/ui";
import type { Accent } from "@/content/types";
import { speak, speakVietnamese } from "@/lib/speech";

type Line = { en: string; vi: string; example: string };

export function BathPlayer({ items, accent }: { items: Line[]; accent: Accent }) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);
  const [playing, setPlaying] = useState(false);
  const run = useRef(0);
  const live = useRef({ index, playing });
  live.current = { index, playing };
  const line = items[index];

  function stop() {
    run.current += 1;
    setPlaying(false);
    window.speechSynthesis?.cancel();
  }

  async function playFrom(start: number) {
    const token = run.current + 1;
    run.current = token;
    setPlaying(true);
    for (let cursor = start; cursor < items.length; cursor += 1) {
      if (run.current !== token) return;
      const item = items[cursor];
      setIndex(cursor);
      setShown(false);
      await speak(item.en, accent, 0.95);
      if (run.current !== token) return;
      await wait(3000, token);
      if (run.current !== token) return;
      setShown(true);
      await speakVietnamese(item.vi, 1);
      if (run.current !== token) return;
      await wait(700, token);
    }
    if (run.current === token) setPlaying(false);
  }

  function wait(ms: number, token: number) {
    return new Promise<void>((resolve) => {
      const timer = window.setTimeout(() => {
        window.clearInterval(watch);
        resolve();
      }, ms);
      const watch = window.setInterval(() => {
        if (run.current === token) return;
        window.clearTimeout(timer);
        window.clearInterval(watch);
        resolve();
      }, 100);
    });
  }

  useEffect(() => {
    if (!("mediaSession" in navigator) || !line) return;
    navigator.mediaSession.metadata = new MediaMetadata({ title: line.en, artist: "Wiuedu", album: "Tắm ngôn ngữ" });
    navigator.mediaSession.setActionHandler("play", () => void playFrom(live.current.index));
    navigator.mediaSession.setActionHandler("pause", stop);
    navigator.mediaSession.setActionHandler("nexttrack", () => {
      const next = Math.min(items.length - 1, live.current.index + 1);
      stop();
      void playFrom(next);
    });
    return () => {
      navigator.mediaSession.setActionHandler("play", null);
      navigator.mediaSession.setActionHandler("pause", null);
      navigator.mediaSession.setActionHandler("nexttrack", null);
    };
  });

  useEffect(() => {
    return () => {
      run.current += 1;
      window.speechSynthesis?.cancel();
    };
  }, []);

  if (!line) return <p className="text-sm text-muted">Chưa có từ để phát.</p>;

  return (
    <section className={`${panelClass} study-card text-center`}>
      <FocusMode active={playing} />
      <ProgressBar label={`Còn ${items.length - index} mục`} value={Math.round((index / items.length) * 100)} />
      <p className="prompt-word mt-6">{line.en}</p>
      <p className="mt-4 min-h-8 text-center text-lg">{shown ? line.vi : "Nghỉ 3 giây để nhẩm nghĩa."}</p>
      {line.example && line.example.toLowerCase() !== line.en.toLowerCase() ? <p className="mt-2 text-center text-sm text-muted">{line.example}</p> : null}
      <div className="mt-6 grid grid-cols-2 gap-2">
        <button className={`${buttonClass} min-h-14`} onClick={() => (playing ? stop() : void playFrom(index))} type="button">
          {playing ? "Dừng" : "Phát"}
        </button>
        <button
          className={quietClass}
          onClick={() => {
            const next = Math.min(items.length - 1, index + 1);
            stop();
            void playFrom(next);
          }}
          type="button"
        >
          Câu sau
        </button>
      </div>
    </section>
  );
}
