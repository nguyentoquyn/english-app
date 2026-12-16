"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { buttonClass, fieldClass, panelClass } from "@/components/ui";
import { saveCues } from "@/lib/actions";

export function CueForm({ youtubeUrl = "" }: { youtubeUrl?: string }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState(youtubeUrl);
  const [cues, setCues] = useState("");
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);

  async function save() {
    setPending(true);
    const result = await saveCues({ title, youtubeUrl: url, cuesText: cues });
    setPending(false);
    if (!result.ok) {
      setNote(result.message);
      return;
    }
    router.push(`/phu-de?bo=${result.id}`);
    router.refresh();
  }

  return (
    <section className={panelClass}>
      <h2 className="font-serif text-2xl">Thêm video</h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Dán link YouTube. Phụ đề viết theo từng dòng: giây bắt đầu-giây kết thúc | câu tiếng Anh | câu tiếng Việt. Hoặc dán file SRT, thêm dấu | và câu Việt nếu có.
      </p>
      <input className={`${fieldClass} mt-3`} onChange={(event) => setTitle(event.target.value)} placeholder="Tên video" value={title} />
      <input className={`${fieldClass} mt-2`} onChange={(event) => setUrl(event.target.value)} placeholder="https://www.youtube.com/watch?v=..." value={url} />
      <textarea
        className={`${fieldClass} mt-2 min-h-32 py-3`}
        onChange={(event) => setCues(event.target.value)}
        placeholder={"0-3 | How much are these oranges? | Những quả cam này giá bao nhiêu?\n3-6 | They are twenty thousand dong a kilo. | Hai mươi nghìn một ký."}
        value={cues}
      />
      <button className={`${buttonClass} mt-3`} disabled={pending} onClick={() => void save()} type="button">
        {pending ? "Đang lưu" : "Lưu và xem"}
      </button>
      {note ? <p className="mt-2 text-sm">{note}</p> : null}
    </section>
  );
}
