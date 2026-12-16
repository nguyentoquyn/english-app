"use client";

import { useState } from "react";
import { buttonClass, panelClass } from "@/components/ui";
import { countWords, normalizeAnswer } from "@/content/grade";
import { submitEssay } from "@/lib/actions";

type Prompt = {
  id: string;
  titleVi: string;
  prompt: string;
  minWords: number;
  hint: string;
  level: string;
  kind: string;
  keywords: string[];
  model: string;
};

type Feedback = {
  summary: string;
  task: number;
  grammar: number;
  vocab: number;
  coherence: number;
  notes: string[];
  rewrite: string;
};

export function Writer({ prompts, hasAi }: { prompts: Prompt[]; hasAi: boolean }) {
  const [promptId, setPromptId] = useState(prompts[0]?.id ?? "");
  const [body, setBody] = useState("");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [showModel, setShowModel] = useState(false);
  const prompt = prompts.find((item) => item.id === promptId) ?? prompts[0];
  if (!prompt) return null;

  async function submit() {
    setPending(true);
    setMessage("");
    const result = await submitEssay(prompt.id, body);
    setPending(false);
    if (!result.ok) {
      setMessage(result.message);
      return;
    }
    setFeedback(result.feedback);
    setMessage(result.message ?? `Đã lưu ${result.words} từ.`);
  }

  const scores = feedback
    ? [
        ["Đúng đề", feedback.task],
        ["Ngữ pháp", feedback.grammar],
        ["Từ", feedback.vocab],
        ["Mạch", feedback.coherence],
      ].filter((item) => Number(item[1]) > 0)
    : [];

  return (
    <div className="grid gap-4">
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Đề</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {prompts.map((item) => (
            <button
              key={item.id}
              className={`rounded-full px-3 py-1.5 text-sm ${item.id === prompt.id ? "bg-teal text-white" : "bg-foam text-teal-deep"}`}
              onClick={() => {
                setPromptId(item.id);
                setFeedback(null);
                setMessage("");
                setShowModel(false);
              }}
              type="button"
            >
              {item.level} · {item.titleVi}
            </button>
          ))}
        </div>
        <p className="prompt-ask mt-4">{prompt.prompt}</p>
        <p className="mt-2 text-sm text-muted">
          {prompt.kind}. Ít nhất {prompt.minWords} từ. {prompt.hint}
        </p>
        <ul className="mt-3 flex flex-wrap gap-2 text-sm">
          {prompt.keywords.map((keyword) => {
            const used = normalizeAnswer(body).includes(normalizeAnswer(keyword));
            return (
              <li key={keyword} className={`rounded-full px-3 py-1 ${used ? "bg-foam text-teal-deep" : "bg-paper text-muted"}`}>
                {keyword}
              </li>
            );
          })}
        </ul>
      </section>
      <section className={panelClass}>
        <textarea className="min-h-48 w-full rounded-2xl border border-line bg-white px-3 py-3 outline-none focus:border-teal" onChange={(event) => setBody(event.target.value)} value={body} />
        <p className="mt-2 text-sm text-muted">
          {countWords(body)} từ. Cần ít nhất {prompt.minWords}.
        </p>
        <button className="mt-2 text-sm text-teal-deep underline" onClick={() => setShowModel((value) => !value)} type="button">
          {showModel ? "Ẩn bài mẫu" : "Xem bài mẫu"}
        </button>
        {showModel ? <p className="mt-2 whitespace-pre-line text-sm leading-6">{prompt.model}</p> : null}
        {hasAi ? (
          <p className="mt-2 text-sm text-muted">Điểm tiêu chí là ước lượng để luyện, không phải điểm thi thật.</p>
        ) : (
          <p className="mt-2 text-sm text-warn">Đối chiếu bài viết với bài mẫu. Kiểm tra thì của động từ và từ nối trước khi nộp.</p>
        )}
        <button className={`${buttonClass} mt-3`} disabled={pending} onClick={submit} type="button">
          {pending ? "Đang gửi" : "Nộp bài"}
        </button>
        {message ? <p className="mt-3 text-sm leading-6">{message}</p> : null}
        {feedback ? (
          <div className="mt-4 grid gap-3 text-sm leading-6">
            {scores.length ? (
              <ul className="flex flex-wrap gap-2">
                {scores.map(([label, score]) => (
                  <li key={String(label)} className="rounded-full bg-foam px-3 py-1 text-teal-deep">
                    {label}: {score}/9 ước lượng
                  </li>
                ))}
              </ul>
            ) : null}
            {feedback.summary ? <p>{feedback.summary}</p> : null}
            {feedback.notes.length ? (
              <ul className="list-disc pl-5">
                {feedback.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            ) : null}
            {feedback.rewrite ? (
              <div>
                <p className="font-semibold">Một cách viết tự nhiên hơn</p>
                <p className="mt-1">{feedback.rewrite}</p>
              </div>
            ) : null}
          </div>
        ) : null}
      </section>
    </div>
  );
}
