"use client";

import { useEffect, useRef, useState } from "react";
import { FocusMode } from "@/components/focus-mode";
import { buttonClass, panelClass, quietClass } from "@/components/ui";
import { alignWords } from "@/content/grade";
import type { Accent } from "@/content/types";
import { coachSpeaking, practiceSpeech } from "@/lib/actions";
import { listenOnce, speak } from "@/lib/speech";

export function ShadowBox({ lines, accent }: { lines: string[]; accent: Accent }) {
  const [index, setIndex] = useState(0);
  const [heard, setHeard] = useState("");
  const [note, setNote] = useState("");
  const [comment, setComment] = useState("");
  const [pending, setPending] = useState(false);
  const [recording, setRecording] = useState(false);
  const [clipUrl, setClipUrl] = useState<string | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const stream = useRef<MediaStream | null>(null);
  const line = lines[index];

  useEffect(() => {
    return () => {
      if (clipUrl) URL.revokeObjectURL(clipUrl);
      stream.current?.getTracks().forEach((track) => track.stop());
    };
  }, [clipUrl]);

  if (!line) return null;

  function resetClip(next: string | null) {
    setClipUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return next;
    });
  }

  async function recordText() {
    setNote("");
    try {
      setHeard(await listenOnce(accent));
    } catch (error) {
      const code = error instanceof Error ? error.message : "";
      setNote(code === "unsupported" ? "Trình duyệt này không nhận giọng. Hãy dùng Chrome hoặc Edge, hoặc bấm Tôi đã đọc." : "Không nghe rõ. Thử lại.");
    }
  }

  async function startClip() {
    setNote("");
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setNote("Máy này không ghi được file âm thanh. Bạn vẫn có thể chuyển giọng thành chữ.");
      return;
    }
    const media = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.current = media;
    chunks.current = [];
    const mime = MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : "";
    const mediaRecorder = new MediaRecorder(media, mime ? { mimeType: mime } : undefined);
    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size) chunks.current.push(event.data);
    };
    mediaRecorder.onstop = () => {
      const blob = new Blob(chunks.current, { type: mediaRecorder.mimeType || "audio/webm" });
      resetClip(URL.createObjectURL(blob));
      media.getTracks().forEach((track) => track.stop());
      setRecording(false);
    };
    recorder.current = mediaRecorder;
    mediaRecorder.start();
    setRecording(true);
  }

  function stopClip() {
    recorder.current?.stop();
  }

  function playTogether() {
    if (clipUrl) {
      const audio = new Audio(clipUrl);
      void audio.play();
    }
    void speak(line, accent, 1);
  }

  async function grade(transcript: string) {
    setPending(true);
    setComment("");
    const saved = await practiceSpeech(line, transcript, 20);
    const coach = await coachSpeaking(line, transcript);
    setPending(false);
    if (!saved.ok) {
      setNote(saved.message);
      return;
    }
    setNote(saved.correct ? "Khớp transcript đủ để qua." : `Chưa khớp. Câu mẫu: ${saved.expected}`);
    setComment(coach.comment ?? coach.message ?? "");
  }

  const marks = heard ? alignWords(line, heard).marks : [];

  return (
    <section className={`${panelClass} study-card`}>
      <FocusMode active />
      <h2 className="font-serif text-2xl">Nhại câu</h2>
      <p className="mt-1 text-sm text-muted">Còn {lines.length - index} câu</p>
      <p className="mt-2 text-sm leading-6 text-muted">
        Thu giọng bằng micro rồi phát cùng câu mẫu để tự nghe ngữ điệu. Phần chữ chỉ kiểm tra độ khớp từ, không chấm âm vị.
      </p>
      <p className="line-now mt-4">{line}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className={buttonClass} onClick={() => speak(line, accent)} type="button">
          Nghe mẫu
        </button>
        <button className={quietClass} onClick={() => speak(line, accent, 0.75)} type="button">
          Chậm
        </button>
        {recording ? (
          <button className={buttonClass} onClick={stopClip} type="button">
            Dừng ghi
          </button>
        ) : (
          <button className={quietClass} onClick={() => void startClip()} type="button">
            Ghi giọng
          </button>
        )}
        <button className={quietClass} disabled={!clipUrl} onClick={playTogether} type="button">
          Phát mẫu và bản thu
        </button>
        <button className={quietClass} onClick={() => void recordText()} type="button">
          Đổi giọng thành chữ
        </button>
        <button
          className={quietClass}
          onClick={() => {
            setHeard(line);
            setNote("Bạn tự đánh dấu đã đọc.");
          }}
          type="button"
        >
          Tôi đã đọc
        </button>
      </div>
      {clipUrl ? <audio className="mt-3 w-full" controls src={clipUrl} /> : null}
      {heard ? <p className="mt-3 text-sm">Máy nghe: {heard}</p> : null}
      {marks.length ? (
        <p className="mt-2 text-sm leading-6">
          {marks.map((mark, markIndex) => (
            <span key={`${mark.word}-${markIndex}`} className={mark.ok ? "text-teal-deep" : "text-warn"}>
              {mark.word}{" "}
            </span>
          ))}
        </p>
      ) : null}
      <button className={`${buttonClass} mt-3`} disabled={pending || !heard.trim()} onClick={() => grade(heard)} type="button">
        {pending ? "Đang xem" : "So và góp ý"}
      </button>
      {note ? <p className="mt-3 text-sm">{note}</p> : null}
      {comment ? <p className="mt-2 text-sm leading-6">{comment}</p> : null}
      <div className="mt-4 flex gap-2">
        <button
          className={quietClass}
          disabled={index === 0}
          onClick={() => {
            setIndex((value) => value - 1);
            setHeard("");
            setNote("");
            setComment("");
            resetClip(null);
          }}
          type="button"
        >
          Câu trước
        </button>
        <button
          className={quietClass}
          disabled={index >= lines.length - 1}
          onClick={() => {
            setIndex((value) => value + 1);
            setHeard("");
            setNote("");
            setComment("");
            resetClip(null);
          }}
          type="button"
        >
          Câu sau
        </button>
      </div>
    </section>
  );
}
