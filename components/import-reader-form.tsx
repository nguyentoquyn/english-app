"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { buttonClass, fieldClass, panelClass } from "@/components/ui";
import { importReading } from "@/lib/actions";

export function ImportReaderForm() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);

  function open(id: string) {
    router.push(`/doc-rieng/${id}`);
    router.refresh();
  }

  async function fromUrl() {
    setPending(true);
    const result = await importReading({ kind: "url", url });
    setPending(false);
    if (!result.ok) {
      setNote(result.message);
      return;
    }
    open(result.id);
  }

  async function fromText() {
    setPending(true);
    const result = await importReading({ kind: "paste", text });
    setPending(false);
    if (!result.ok) {
      setNote(result.message);
      return;
    }
    open(result.id);
  }

  async function fromFile(file: File | undefined) {
    if (!file) return;
    const kind = file.name.toLowerCase().endsWith(".epub") ? "epub" : "pdf";
    if (file.size > 1_200_000) {
      setNote("File cần nhỏ hơn 1,2 MB.");
      return;
    }
    const bytes = new Uint8Array(await file.arrayBuffer());
    let binary = "";
    bytes.forEach((value) => {
      binary += String.fromCharCode(value);
    });
    setPending(true);
    const result = await importReading({ kind, name: file.name, data: btoa(binary) });
    setPending(false);
    if (!result.ok) {
      setNote(result.message);
      return;
    }
    open(result.id);
  }

  return (
    <section className={panelClass}>
      <h2 className="font-serif text-2xl">Đưa bài vào</h2>
      <p className="mt-2 text-sm leading-6 text-muted">PDF có lớp chữ, EPUB, một đường dẫn bài báo, hoặc dán đoạn văn. Bài giữ 12.000 ký tự đầu.</p>
      <label className={`${buttonClass} mt-3 cursor-pointer`}>
        Chọn PDF hoặc EPUB
        <input
          accept=".pdf,.epub,application/pdf,application/epub+zip"
          className="sr-only"
          onChange={(event) => void fromFile(event.target.files?.[0])}
          type="file"
        />
      </label>
      <div className="mt-4 flex gap-2">
        <input className={fieldClass} onChange={(event) => setUrl(event.target.value)} placeholder="https://example.com/article" value={url} />
        <button className={buttonClass} disabled={pending || !url.trim()} onClick={() => void fromUrl()} type="button">
          Lấy bài
        </button>
      </div>
      <textarea className={`${fieldClass} mt-3 min-h-32 py-3`} onChange={(event) => setText(event.target.value)} placeholder="Hoặc dán bài tiếng Anh vào đây" value={text} />
      <button className={`${buttonClass} mt-3`} disabled={pending || text.trim().length < 40} onClick={() => void fromText()} type="button">
        {pending ? "Đang đọc" : "Đọc đoạn này"}
      </button>
      {note ? <p className="mt-2 text-sm">{note}</p> : null}
    </section>
  );
}
