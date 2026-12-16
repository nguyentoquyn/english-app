"use client";

import { useState } from "react";
import { buttonClass, panelClass } from "@/components/ui";

type ChatMessage = { role: string; content: string };

export function TutorChat({ initial, hasAi, notice }: { initial: ChatMessage[]; hasAi: boolean; notice: string }) {
  const [messages, setMessages] = useState(initial);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function send() {
    const text = draft.trim();
    if (!text || pending) return;
    setDraft("");
    setError("");
    setPending(true);
    setMessages((current) => [...current, { role: "user", content: text }, { role: "assistant", content: "" }]);
    const response = await fetch("/api/tutor", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: text }),
    });
    if (!response.ok || !response.body) {
      const data = (await response.json().catch(() => null)) as { message?: string } | null;
      setMessages((current) => current.slice(0, -2));
      setDraft(text);
      setError(data?.message ?? "Không gửi được.");
      setPending(false);
      return;
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let all = "";
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      all += decoder.decode(chunk.value, { stream: true });
      const snapshot = all;
      setMessages((current) => {
        const copy = [...current];
        copy[copy.length - 1] = { role: "assistant", content: snapshot };
        return copy;
      });
    }
    setPending(false);
  }

  return (
    <div className="grid gap-4">
      <section className={panelClass}>
        <h1 className="font-serif text-3xl">Gia sư</h1>
        <p className="mt-2 text-sm leading-6 text-muted">{notice}</p>
      </section>
      <section className="grid gap-3">
        {messages.length ? (
          messages.map((message, index) => (
            <article key={`${message.role}-${index}`} className={message.role === "user" ? "ml-8 rounded-3xl bg-foam px-4 py-3 text-sm leading-6" : "mr-8 rounded-3xl border border-line bg-card px-4 py-3 text-sm leading-6"}>
              {message.content || (pending ? "…" : "")}
            </article>
          ))
        ) : (
          <p className="text-sm text-muted">Hỏi một điểm ngữ pháp, một câu bạn vừa viết, hoặc xin một câu để nói.</p>
        )}
      </section>
      {hasAi ? (
        <form
          className={panelClass}
          onSubmit={(event) => {
            event.preventDefault();
            void send();
          }}
        >
          <textarea className="min-h-24 w-full rounded-2xl border border-line bg-white px-3 py-3 outline-none focus:border-teal" onChange={(event) => setDraft(event.target.value)} value={draft} />
          <button className={`${buttonClass} mt-3`} disabled={pending} type="submit">
            {pending ? "Đang trả lời" : "Gửi"}
          </button>
          {error ? <p className="mt-3 text-sm text-warn">{error}</p> : null}
        </form>
      ) : null}
    </div>
  );
}
