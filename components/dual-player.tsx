"use client";

import { useEffect, useRef, useState } from "react";
import { FocusMode } from "@/components/focus-mode";
import { buttonClass, fieldClass, panelClass, ProgressBar, quietClass } from "@/components/ui";
import type { Accent } from "@/content/types";
import type { Cue } from "@/lib/cues";
import type { Gloss } from "@/lib/faces";
import { POS_VI } from "@/lib/labels";
import { lookupWord, pinClip } from "@/lib/actions";
import { speak } from "@/lib/speech";

type Player = {
  destroy: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  getCurrentTime: () => number;
  setPlaybackRate?: (rate: number) => void;
};

declare global {
  interface Window {
    YT?: { Player: new (id: string, options: object) => Player };
    onYouTubeIframeAPIReady?: () => void;
  }
}

function loadYouTube() {
  if (window.YT?.Player) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve();
    };
    if (!document.querySelector("script[data-yt-api]")) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.dataset.ytApi = "1";
      document.body.appendChild(script);
    }
  });
}

export function DualPlayer({
  title,
  cues,
  youtubeId = "",
  accent,
  startAt = 0,
}: {
  title: string;
  cues: Cue[];
  youtubeId?: string;
  accent: Accent;
  startAt?: number;
}) {
  const [index, setIndex] = useState(0);
  const [loop, setLoop] = useState(false);
  const [showVi, setShowVi] = useState(true);
  const [picked, setPicked] = useState("");
  const [gloss, setGloss] = useState<Gloss | null>(null);
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);
  const [rate, setRate] = useState(1);
  const run = useRef(0);
  const rateRef = useRef(1);
  rateRef.current = rate;
  const player = useRef<Player | null>(null);
  const loopRef = useRef(false);
  const cue = cues[index];

  useEffect(() => {
    return () => {
      run.current += 1;
      window.speechSynthesis?.cancel();
      player.current?.pauseVideo();
    };
  }, []);

  useEffect(() => {
    if (!youtubeId) return;
    let stopped = false;
    const node = `yt-${youtubeId}`;
    const begin = Math.max(0, Math.floor(startAt));
    void loadYouTube().then(() => {
      if (stopped || !window.YT) return;
      player.current = new window.YT.Player(node, {
        videoId: youtubeId,
        playerVars: {
          start: begin,
          rel: 0,
          modestbranding: 1,
          enablejsapi: 1,
          origin: window.location.origin,
        },
      });
    });
    return () => {
      stopped = true;
      player.current?.destroy();
      player.current = null;
    };
  }, [youtubeId, startAt]);

  function stop() {
    run.current += 1;
    window.speechSynthesis?.cancel();
    player.current?.pauseVideo();
  }

  async function playSpeech(at: number, again: boolean) {
    const token = run.current + 1;
    run.current = token;
    do {
      const line = cues[at];
      if (!line || run.current !== token) return;
      setIndex(at);
      await speak(line.en, accent, rateRef.current);
      if (!again || run.current !== token) return;
      await new Promise((resolve) => window.setTimeout(resolve, 400));
    } while (run.current === token);
  }

  function playYouTube(at: number, again: boolean) {
    const line = cues[at];
    const target = player.current;
    if (!line || !target) {
      setNote("Video đang tải. Bấm Nghe câu lại sau một nhịp.");
      return;
    }
    setIndex(at);
    const token = run.current + 1;
    run.current = token;
    target.seekTo(line.start, true);
    target.setPlaybackRate?.(rateRef.current);
    target.playVideo();
    window.setTimeout(function watch() {
      if (run.current !== token || !player.current) return;
      const time = player.current.getCurrentTime();
      if (time < line.end - 0.08) {
        window.setTimeout(watch, 200);
        return;
      }
      if (again || loopRef.current) {
        player.current.seekTo(line.start, true);
        window.setTimeout(watch, 200);
        return;
      }
      player.current.pauseVideo();
    }, 200);
  }

  function playAt(at: number, again: boolean) {
    loopRef.current = again;
    setLoop(again);
    stop();
    if (youtubeId) playYouTube(at, again);
    else void playSpeech(at, again);
  }

  async function open(token: string, line: Cue) {
    setPicked(token);
    setPending(true);
    setNote("");
    const result = await lookupWord(token);
    setPending(false);
    if (!result.ok || !result.gloss) {
      setGloss({ word: token, ipa: "", pos: "", vi: line.vi, example: line.en, wordKey: null });
      setNote(result.message ?? "Sổ gốc chưa có từ này. Bạn vẫn lưu được vào hàng ôn.");
      return;
    }
    setGloss({ ...result.gloss, example: result.gloss.example || line.en });
  }

  async function keep(line: Cue) {
    if (!gloss) return;
    setPending(true);
    const saved = await pinClip({
      word: gloss.word,
      vi: gloss.vi,
      ipa: gloss.ipa,
      pos: gloss.pos,
      sentence: line.en,
      kind: youtubeId ? "youtube" : "speech",
      ref: youtubeId,
      startMs: Math.round(line.start * 1000),
      endMs: Math.round(line.end * 1000),
    });
    setPending(false);
    setNote(saved.ok ? saved.message : saved.message);
  }

  const lookup = gloss ? (
    <div>
      <p className="font-serif text-2xl">{gloss.word}</p>
      <p className="text-sm text-muted">
        {gloss.ipa ? <span className="ipa">/{gloss.ipa}/ · </span> : null}
        {POS_VI[gloss.pos] ?? gloss.pos}
      </p>
      <p className="mt-2">{gloss.vi}</p>
      <button className={`${buttonClass} mt-3`} disabled={pending || !cue} onClick={() => cue && void keep(cue)} type="button">
        Lưu vào ôn
      </button>
    </div>
  ) : (
    <p className="text-sm text-muted">Bấm một từ trên phụ đề để tra và đưa vào hàng ôn.</p>
  );

  return (
    <div className="grid gap-4 pb-44">
      <FocusMode active />
      <section className={`${panelClass} study-card`}>
        <h2 className="font-serif text-2xl">{title}</h2>
        {cues.length ? <div className="mt-3"><ProgressBar label={`Còn ${cues.length - index} câu`} value={Math.round((index / cues.length) * 100)} /></div> : null}
        {youtubeId ? <div className="mt-4 aspect-video overflow-hidden rounded-2xl bg-ink" id={`yt-${youtubeId}`} /> : null}
        {youtubeId ? (
          <p className="mt-2 text-sm text-muted">Đoạn phát lại bằng trình YouTube, tua tới đúng câu. App không tải file âm thanh về máy.</p>
        ) : (
          <p className="mt-2 text-sm text-muted">Kho này là hội thoại gốc của Wiuedu, đọc bằng giọng trình duyệt. Bấm Lặp câu để nghe đi nghe lại một dòng.</p>
        )}
        {cue ? (
          <div className="mt-4">
            <p className="line-now">{wordsOf(cue.en, (word) => void open(word, cue))}</p>
            {showVi && cue.vi ? <p className="mt-2 text-sm text-muted">{cue.vi}</p> : null}
          </div>
        ) : (
          <p className="mt-4 text-sm text-muted">Chưa có dòng phụ đề. Dán phụ đề ở form bên dưới rồi lưu.</p>
        )}
        <div className="mt-4 hidden md:block">{lookup}</div>
        {note ? <p className="mt-3 text-sm">{note}</p> : null}
      </section>
      {cues.length ? (
        <ol className="grid gap-2">
          {cues.map((line, lineIndex) => (
            <li key={`${line.en}-${lineIndex}`}>
              <button
                className={`min-h-11 w-full rounded-2xl px-3 py-2 text-left ${lineIndex === index ? "bg-foam" : "bg-card"}`}
                onClick={() => playAt(lineIndex, false)}
                type="button"
              >
                <span>{line.en}</span>
                {showVi && line.vi ? <span className="mt-1 block text-sm text-muted">{line.vi}</span> : null}
              </button>
            </li>
          ))}
        </ol>
      ) : null}
      <div className="listen-dock fixed inset-x-0 bottom-0 z-30 border-t border-line bg-card/95 px-3 py-3 backdrop-blur">
        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-2 md:max-w-5xl">
          <button className={`${buttonClass} min-h-14`} disabled={!cue} onClick={() => playAt(index, true)} type="button">
            {loop ? "Đang lặp" : "Lặp câu"}
          </button>
          <button
            className={quietClass}
            onClick={() => {
              loopRef.current = false;
              setLoop(false);
              stop();
            }}
            type="button"
          >
            Dừng
          </button>
          <button className={quietClass} onClick={() => setShowVi((value) => !value)} type="button">
            {showVi ? "Ẩn dịch" : "Hiện dịch"}
          </button>
          <button className={quietClass} disabled={!cue} onClick={() => playAt(index, false)} type="button">
            Nghe câu
          </button>
          <button className={quietClass} onClick={() => setRate((value) => (value === 0.6 ? 1 : 0.6))} type="button">
            {rate === 0.6 ? "Đang chậm" : "Chậm"}
          </button>
          <button className={quietClass} disabled={!cue || index >= cues.length - 1} onClick={() => playAt(index + 1, false)} type="button">
            Câu sau
          </button>
        </div>
      </div>
      {picked ? (
        <div className="md:hidden">
          <button aria-label="Đóng tra từ" className="fixed inset-0 z-30 bg-ink/30" onClick={() => setPicked("")} type="button" />
          <section className="fixed inset-x-0 bottom-0 z-40 max-h-[50dvh] overflow-auto rounded-t-3xl border border-line bg-card p-4">
            {pending ? <p className="text-sm">Đang tìm…</p> : null}
            {lookup}
            {note ? <p className="mt-2 text-sm">{note}</p> : null}
          </section>
        </div>
      ) : null}
    </div>
  );
}

function wordsOf(text: string, open: (word: string) => void) {
  return text.split(/([A-Za-z][A-Za-z'-]*)/g).map((part, index) =>
    /^[A-Za-z]/.test(part) ? (
      <button key={`${part}-${index}`} className="rounded-sm underline decoration-transparent underline-offset-4 hover:decoration-teal/40" onClick={() => open(part)} type="button">
        {part}
      </button>
    ) : (
      <span key={`${index}-${part}`}>{part}</span>
    ),
  );
}
