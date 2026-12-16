"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { buttonClass, fieldClass, panelClass, quietClass } from "@/components/ui";
import type { Gloss } from "@/lib/faces";
import { POS_VI } from "@/lib/labels";
import { dropWord, keepCustom, keepWord, lookupWord } from "@/lib/actions";

export function SaveWord({ wordKey }: { wordKey: string }) {
  const [note, setNote] = useState("");
  return (
    <span className="inline-flex items-center gap-2">
      <button
        className={quietClass}
        onClick={async () => {
          const result = await keepWord(wordKey);
          setNote(result.ok ? "Đã lưu" : result.message);
        }}
        type="button"
      >
        Lưu sổ
      </button>
      {note ? <span className="text-xs text-muted">{note}</span> : null}
    </span>
  );
}

export function DropWord({ wordKey }: { wordKey: string }) {
  const router = useRouter();
  return (
    <button
      className={quietClass}
      onClick={async () => {
        await dropWord(wordKey);
        router.refresh();
      }}
      type="button"
    >
      Bỏ
    </button>
  );
}

export function LookupBox() {
  const [query, setQuery] = useState("");
  const [gloss, setGloss] = useState<Gloss | null>(null);
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);

  async function search(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setNote("");
    const result = await lookupWord(query);
    setPending(false);
    if (!result.ok || !result.gloss) {
      setGloss(null);
      setNote(result.message ?? "Không tra được.");
      return;
    }
    setGloss(result.gloss);
    setNote(result.gloss.wordKey ? "Có trong sổ gốc." : "Ngoài sổ gốc, nghĩa do Grok gợi ý.");
  }

  async function save() {
    if (!gloss) return;
    const result = gloss.wordKey
      ? await keepWord(gloss.wordKey)
      : await keepCustom({ word: gloss.word, vi: gloss.vi, ipa: gloss.ipa, pos: gloss.pos, example: gloss.example });
    setNote(result.ok ? "Đã lưu vào sổ." : result.message);
  }

  return (
    <section className={panelClass}>
      <h2 className="font-serif text-2xl">Tra nghĩa</h2>
      <form className="mt-3 flex gap-2" onSubmit={search}>
        <input className={fieldClass} onChange={(event) => setQuery(event.target.value)} placeholder="Từ hoặc cụm tiếng Anh" value={query} />
        <button className={buttonClass} disabled={pending} type="submit">
          Tra
        </button>
      </form>
      {gloss ? (
        <div className="mt-4">
          <p className="font-serif text-2xl">{gloss.word}</p>
          <p className="text-sm text-muted">
            {gloss.ipa ? <span className="ipa">/{gloss.ipa}/ · </span> : null}
            {POS_VI[gloss.pos] ?? gloss.pos}
          </p>
          <p className="mt-2">{gloss.vi}</p>
          {gloss.example ? <p className="mt-2 text-sm text-muted">{gloss.example}</p> : null}
          <button className={`${quietClass} mt-3`} onClick={save} type="button">
            Lưu vào sổ
          </button>
        </div>
      ) : null}
      {note ? <p className="mt-3 text-sm text-muted">{note}</p> : null}
    </section>
  );
}
