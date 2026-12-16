"use client";

import { useRef, useState } from "react";
import { Player } from "@/components/player";
import { buttonClass, panelClass, quietClass } from "@/components/ui";
import { countWords } from "@/content/grade";
import type { Accent, Activity } from "@/content/types";
import type { Gloss } from "@/lib/faces";
import { POS_VI } from "@/lib/labels";
import { dropMark, keepCustom, keepMark, keepWord, lookupWord, savePace } from "@/lib/actions";

type Mark = { id: string; kind: string; quote: string; body: string };

export function Reader({
  passageId,
  text,
  questions,
  accent,
  previous,
  marks,
  states = {},
}: {
  passageId: string;
  text: string;
  questions: Activity[];
  accent: Accent;
  previous: number | null;
  marks: Mark[];
  states?: Record<string, "learning" | "new">;
}) {
  const passageRef = useRef<HTMLDivElement>(null);
  const [saved, setSaved] = useState(marks);
  const [noteBody, setNoteBody] = useState("");
  const [picked, setPicked] = useState("");
  const [gloss, setGloss] = useState<Gloss | null>(null);
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);
  const [started, setStarted] = useState<number | null>(null);
  const [pace, setPace] = useState(previous ? `${previous} từ/phút gần nhất` : "");
  const words = countWords(text);
  const quotes = saved.filter((mark) => mark.kind === "highlight").map((mark) => mark.quote);
  const pieces = splitHighlights(text, quotes);

  async function open(token: string) {
    setPicked(token);
    setPending(true);
    setNote("");
    const result = await lookupWord(token);
    setPending(false);
    if (!result.ok || !result.gloss) {
      setGloss(null);
      setNote(result.message ?? "Không tra được.");
      return;
    }
    setGloss(result.gloss);
  }

  async function save() {
    if (!gloss) return;
    setPending(true);
    const result = gloss.wordKey
      ? await keepWord(gloss.wordKey)
      : await keepCustom({ word: gloss.word, vi: gloss.vi, ipa: gloss.ipa, pos: gloss.pos, example: gloss.example });
    setPending(false);
    setNote(result.ok ? "Đã lưu vào sổ từ." : result.message);
  }

  async function finish() {
    if (!started) return;
    const seconds = Math.max(1, Math.round((Date.now() - started) / 1000));
    const wpm = Math.round(words / (seconds / 60));
    const result = await savePace(passageId, wpm, seconds);
    setStarted(null);
    setPace(result.ok ? `${result.wpm} từ mỗi phút` : result.message);
  }

  async function highlight() {
    const root = passageRef.current;
    const selection = window.getSelection();
    const quote = selection?.toString().trim() ?? "";
    if (!root || !selection || selection.isCollapsed || !selection.anchorNode || !root.contains(selection.anchorNode) || quote.length < 2) {
      setNote("Bôi đen một đoạn trong bài rồi tô sáng.");
      return;
    }
    const result = await keepMark(passageId, "highlight", quote.slice(0, 400), "");
    if (!result.ok) {
      setNote(result.message);
      return;
    }
    setSaved((current) => [{ id: result.id, kind: "highlight", quote: quote.slice(0, 400), body: "" }, ...current]);
    selection.removeAllRanges();
    setNote("Đã tô sáng.");
  }

  async function addNote() {
    const body = noteBody.trim();
    if (body.length < 2) return;
    const result = await keepMark(passageId, "note", "", body);
    if (!result.ok) {
      setNote(result.message);
      return;
    }
    setSaved((current) => [{ id: result.id, kind: "note", quote: "", body }, ...current]);
    setNoteBody("");
    setNote("Đã ghi chú.");
  }

  async function remove(id: string) {
    const result = await dropMark(id);
    if (!result.ok) {
      setNote(result.message);
      return;
    }
    setSaved((current) => current.filter((mark) => mark.id !== id));
  }

  function closeLookup() {
    setPicked("");
    setGloss(null);
  }

  const lookup = (
    <div>
      <h2 className="font-serif text-2xl">Tra từ</h2>
      {picked ? <p className="mt-2 text-sm text-muted">Đang tra: {picked}</p> : <p className="mt-2 text-sm text-muted">Bấm một từ trên máy tính, hoặc giữ từ trên điện thoại.</p>}
      {pending ? <p className="mt-2 text-sm">Đang tìm…</p> : null}
      {gloss ? (
        <div className="mt-2">
          <p className="font-serif text-2xl">{gloss.word}</p>
          <p className="text-sm text-muted">
            {gloss.ipa ? <span className="ipa">/{gloss.ipa}/ · </span> : null}
            {POS_VI[gloss.pos] ?? gloss.pos}
          </p>
          <p className="mt-2">{gloss.vi}</p>
          {gloss.example ? <p className="mt-2 text-sm leading-7 text-muted">{gloss.example}</p> : null}
          <button className={`${buttonClass} mt-3`} disabled={pending} onClick={save} type="button">
            Lưu vào sổ
          </button>
        </div>
      ) : null}
      {note ? <p className="mt-2 text-sm">{note}</p> : null}
      <p className="mt-3 text-xs text-muted">Không tô là đã thuộc. Vàng nhạt là đang ôn. Xanh nhạt là từ mới trong sổ.</p>
    </div>
  );

  return (
    <div className="grid gap-4">
      <div className="grid items-start gap-4 md:grid-cols-[minmax(0,720px)_18rem]">
        <section className={panelClass}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted">{words} từ</p>
            <div className="flex flex-wrap gap-2">
              <button className={quietClass} onClick={highlight} type="button">
                Tô sáng đoạn chọn
              </button>
              {started ? (
                <button className={buttonClass} onClick={finish} type="button">
                  Đọc xong, tính tốc độ
                </button>
              ) : (
                <button className={quietClass} onClick={() => setStarted(Date.now())} type="button">
                  Bắt đầu tính giờ
                </button>
              )}
            </div>
          </div>
          {pace ? <p className="mt-2 text-sm text-ok">{pace}</p> : null}
          <div className="mx-auto mt-4 max-w-[720px] font-serif text-lg leading-[1.75]" ref={passageRef}>
            {pieces.map((piece, pieceIndex) => (
              <span key={`${piece.start}-${pieceIndex}`} className={piece.hit ? "rounded bg-amber-soft" : undefined}>
                {renderWords(piece.text, piece.start, open, states)}
              </span>
            ))}
          </div>
        </section>
        <aside className="hidden md:sticky md:top-4 md:grid md:gap-4">
          <section className={panelClass}>{lookup}</section>
          <Notes body={noteBody} marks={saved} onBody={setNoteBody} onRemove={remove} onSave={addNote} />
        </aside>
      </div>
      <div className="md:hidden">
        <Notes body={noteBody} marks={saved} onBody={setNoteBody} onRemove={remove} onSave={addNote} />
      </div>
      {picked ? (
        <div className="md:hidden">
          <button aria-label="Đóng tra từ" className="fixed inset-0 z-30 bg-ink/30" onClick={closeLookup} type="button" />
          <section className="fixed inset-x-0 bottom-0 z-40 max-h-[50dvh] overflow-auto rounded-t-3xl border border-line bg-card p-4 shadow-lg">
            {lookup}
          </section>
        </div>
      ) : null}
      {questions.length ? <Player activities={questions} accent={accent} focus={false} /> : null}
    </div>
  );
}

function Notes({
  body,
  marks,
  onBody,
  onSave,
  onRemove,
}: {
  body: string;
  marks: Mark[];
  onBody: (value: string) => void;
  onSave: () => void;
  onRemove: (id: string) => void;
}) {
  return (
    <section className={panelClass}>
      <h2 className="font-serif text-2xl">Ghi chú</h2>
      <textarea
        className="mt-3 min-h-24 w-full rounded-2xl border border-line bg-white px-3 py-3 text-base outline-none focus:border-teal"
        onChange={(event) => onBody(event.target.value)}
        placeholder="Ghi lại ý của đoạn vừa đọc"
        value={body}
      />
      <button className={`${buttonClass} mt-3`} onClick={onSave} type="button">
        Lưu ghi chú
      </button>
      <ul className="mt-4 grid gap-2 text-sm">
        {marks.map((mark) => (
          <li key={mark.id} className="flex items-start justify-between gap-3 rounded-2xl bg-paper px-3 py-2">
            <p>{mark.kind === "note" ? mark.body : mark.quote}</p>
            <button className="min-h-11 text-muted underline" onClick={() => onRemove(mark.id)} type="button">
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function renderWords(text: string, offset: number, open: (token: string) => void, states: Record<string, "learning" | "new">) {
  const parts = text.split(/([A-Za-z][A-Za-z'-]*)/g);
  return parts.map((part, index) => {
    if (!/^[A-Za-z]/.test(part)) return <span key={`${offset}-${index}`}>{part}</span>;
    const tone = states[part.toLowerCase()];
    const tint = tone === "learning" ? "bg-amber-soft" : tone === "new" ? "bg-new-soft" : "";
    return (
      <button
        key={`${offset}-${part}-${index}`}
        className={`rounded-sm underline decoration-transparent underline-offset-4 hover:decoration-teal/40 ${tint}`}
        onClick={() => {
          if (window.matchMedia("(pointer: coarse)").matches) return;
          open(part);
        }}
        onPointerCancel={(event) => window.clearTimeout(Number(event.currentTarget.dataset.hold))}
        onPointerDown={(event) => {
          const timer = window.setTimeout(() => open(part), 450);
          event.currentTarget.dataset.hold = String(timer);
        }}
        onPointerUp={(event) => window.clearTimeout(Number(event.currentTarget.dataset.hold))}
        type="button"
      >
        {part}
      </button>
    );
  });
}

function splitHighlights(text: string, quotes: string[]) {
  const cuts: { start: number; end: number }[] = [];
  const lower = text.toLowerCase();
  for (const quote of quotes) {
    const needle = quote.trim();
    if (needle.length < 2) continue;
    const at = lower.indexOf(needle.toLowerCase());
    if (at >= 0) cuts.push({ start: at, end: at + needle.length });
  }
  cuts.sort((a, b) => a.start - b.start);
  const merged: { start: number; end: number }[] = [];
  for (const cut of cuts) {
    const last = merged[merged.length - 1];
    if (!last || cut.start >= last.end) merged.push({ ...cut });
    else last.end = Math.max(last.end, cut.end);
  }
  const pieces: { text: string; hit: boolean; start: number }[] = [];
  let cursor = 0;
  for (const cut of merged) {
    if (cut.start > cursor) pieces.push({ text: text.slice(cursor, cut.start), hit: false, start: cursor });
    pieces.push({ text: text.slice(cut.start, cut.end), hit: true, start: cut.start });
    cursor = cut.end;
  }
  if (cursor < text.length) pieces.push({ text: text.slice(cursor), hit: false, start: cursor });
  return pieces.length ? pieces : [{ text, hit: false, start: 0 }];
}
