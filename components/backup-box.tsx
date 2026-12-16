"use client";

import { useState } from "react";
import { buttonClass, panelClass, quietClass } from "@/components/ui";
import { downloadProgress, uploadStudyFile } from "@/lib/actions";

export function BackupBox({ keyId }: { keyId: string }) {
  const [note, setNote] = useState("");
  const [typedKey, setTypedKey] = useState(keyId);
  const [pending, setPending] = useState(false);

  async function exportFile() {
    setPending(true);
    const result = await downloadProgress();
    setPending(false);
    if (!result.ok) {
      setNote(result.message);
      return;
    }
    const blob = new Blob([JSON.stringify(result.bundle, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `wiuedu-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setNote("Đã tải file sao lưu.");
  }

  async function onFile(file: File | undefined) {
    if (!file) return;
    setPending(true);
    setNote("");
    const lower = file.name.toLowerCase();
    if (lower.endsWith(".xlsx")) {
      const bytes = new Uint8Array(await file.arrayBuffer());
      let binary = "";
      for (const byte of bytes) binary += String.fromCharCode(byte);
      const result = await uploadStudyFile({ filename: file.name, base64: btoa(binary), keyId: typedKey });
      setPending(false);
      setNote(result.ok ? result.message : result.message);
      return;
    }
    const result = await uploadStudyFile({ filename: file.name, text: await file.text(), keyId: typedKey });
    setPending(false);
    setNote(result.message);
  }

  return (
    <section className={panelClass}>
      <h2 className="font-serif text-2xl">Nhập và sao lưu</h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        CSV, JSON hoặc Excel: cột word, ipa, pos, vi, example cho từ. Câu hỏi cần type, prompt, answer. File JSON xuất từ đây là bản tiến độ. Key ID của sổ này là {keyId}. Gõ mã không kèm file thì không kéo được dữ liệu.
      </p>
      <label className="mt-3 grid gap-1 text-sm">
        Nhập Key ID
        <input className="min-h-11 rounded-2xl border border-line bg-white px-3 py-3 text-base" onChange={(event) => setTypedKey(event.target.value)} value={typedKey} />
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        <button className={buttonClass} disabled={pending} onClick={exportFile} type="button">
          Xuất tiến độ
        </button>
        <label className={quietClass}>
          Chọn file
          <input
            accept=".csv,.json,.txt,.xlsx,text/csv,application/json"
            className="sr-only"
            onChange={(event) => void onFile(event.target.files?.[0])}
            type="file"
          />
        </label>
      </div>
      {note ? <p className="mt-3 text-sm">{note}</p> : null}
    </section>
  );
}
