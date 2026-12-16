"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AssistantProvider, useAssistant } from "@/components/assistant-context";
import { MascotMark } from "@/components/mascot";
import { buttonClass, fieldClass, quietClass } from "@/components/ui";

type GuideLink = { href: string; label: string };
type Bubble = { role: "user" | "u"; text: string; links?: GuideLink[]; suggestions?: string[] };

export function AssistantRoot({ children }: { children: React.ReactNode }) {
  return (
    <AssistantProvider>
      {children}
      <AssistantFloat />
    </AssistantProvider>
  );
}

export function GuideChat() {
  const { seed, ticket } = useAssistant();
  return (
    <section className="study-stage">
      <div className="flex items-start gap-3">
        <MascotMark />
        <div>
          <h2 className="font-serif text-3xl">Ú</h2>
          <p className="mt-1 text-sm leading-6 text-muted">
            Ú trả lời từ bài học, sổ từ và tiến độ trên web này. AI thử nghiệm chỉ dùng trong phần luyện tình huống.
          </p>
        </div>
      </div>
      <GuideThread key={ticket} seed={seed} />
    </section>
  );
}

function AssistantFloat() {
  const path = usePathname() || "/";
  const { open, seed, ticket, close, openPanel } = useAssistant();
  if (path.startsWith("/gia-su") || (!open && (path === "/" || path === "/vao-hoc"))) return null;
  return (
    <div className="assistant-widget study-quiet fixed right-3 bottom-24 z-40 min-[901px]:bottom-6">
      {open ? (
        <section className="study-stage w-[min(24rem,calc(100vw-1.5rem))]" aria-label="Ú">
          <div className="flex items-center gap-2">
            <MascotMark />
            <p className="font-serif text-2xl text-teal-deep">Ú</p>
            <button className={`${quietClass} ml-auto px-3`} onClick={close} type="button">
              Đóng
            </button>
          </div>
          <GuideThread key={ticket} seed={seed} />
        </section>
      ) : (
        <button className="rounded-full bg-card shadow" onClick={openPanel} type="button" aria-label="Mở Ú">
          <MascotMark />
        </button>
      )}
    </div>
  );
}

function GuideText({ text }: { text: string }) {
  const parts = text
    .split(/\n+/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length < 2) return <p>{text}</p>;
  return (
    <div className="grid gap-2">
      {parts.map((part, index) => (
        <p key={`${index}-${part.slice(0, 24)}`}>{part}</p>
      ))}
    </div>
  );
}

function GuideThread({ seed }: { seed: string }) {
  const path = usePathname() || "/";
  const [messages, setMessages] = useState<Bubble[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const scroller = useRef<HTMLDivElement | null>(null);
  const pendingRef = useRef(false);
  const queued = useRef<string | null>(null);
  const live = useRef(true);

  async function ask(text: string) {
    if (pendingRef.current) {
      queued.current = text;
      return;
    }
    const trimmed = text.trim();
    pendingRef.current = true;
    setPending(true);
    setError("");
    const history = messages.slice(-6).map((item) => ({ role: item.role, text: item.text }));
    if (trimmed) setMessages((current) => [...current, { role: "user", text: trimmed }]);
    try {
      const response = await fetch("/api/tro-ly", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message: trimmed, path, history }),
      });
      const data = (await response.json().catch(() => null)) as { text?: string; links?: GuideLink[]; suggestions?: string[] } | null;
      if (!live.current) return;
      if (!response.ok || !data?.text) {
        setError("Mình chưa nhận được. Thử lại.");
        return;
      }
      setMessages((current) => [
        ...current,
        { role: "u", text: data.text ?? "", links: data.links ?? [], suggestions: data.suggestions ?? [] },
      ]);
    } catch {
      if (live.current) setError("Mình chưa nhận được. Thử lại.");
    } finally {
      pendingRef.current = false;
      if (live.current) setPending(false);
      const next = queued.current;
      queued.current = null;
      if (next !== null && live.current) void ask(next);
    }
  }

  useEffect(() => {
    live.current = true;
    const text = seed ? `Giải thích thêm, dựa trên bài học: ${seed}` : "";
    void ask(text);
    return () => {
      live.current = false;
    };
    // The thread remounts when the ticket changes, so this greeting runs once per open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const node = scroller.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, pending]);

  const latest = [...messages].reverse().find((item) => item.role === "u");

  return (
    <div className="mt-3">
      <div className="max-h-80 space-y-2 overflow-y-auto pr-1" ref={scroller}>
        {messages.map((message, index) => (
          <article
            key={`${message.role}-${index}`}
            className={message.role === "user" ? "ml-8 rounded-3xl bg-foam px-3 py-2 text-sm leading-6" : "mr-6 rounded-3xl border border-line bg-card px-3 py-2 text-sm leading-6"}
          >
            <GuideText text={message.text} />
            {message.links?.length ? (
              <span className="mt-2 flex flex-wrap gap-2">
                {message.links.map((link) => (
                  <Link key={link.href} className="font-semibold text-teal-deep underline" href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </span>
            ) : null}
          </article>
        ))}
        {pending ? <p className="text-sm text-muted">Ú đang tìm trong bài học…</p> : null}
      </div>
      {latest?.suggestions?.length ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {latest.suggestions.map((item) => (
            <button key={item} className={`${quietClass} px-3 text-sm`} disabled={pending} onClick={() => void ask(item)} type="button">
              {item}
            </button>
          ))}
        </div>
      ) : null}
      <form
        className="mt-3 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          const text = draft.trim();
          if (!text) return;
          setDraft("");
          void ask(text);
        }}
      >
        <input
          className={fieldClass}
          aria-label="Hỏi Ú"
          placeholder="Hỏi một từ, một bài, hoặc tiến độ"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button className={buttonClass} disabled={pending} type="submit">
          Gửi
        </button>
      </form>
      {error ? <p className="mt-2 text-sm text-warn">{error}</p> : null}
    </div>
  );
}
