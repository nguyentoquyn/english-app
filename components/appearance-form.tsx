"use client";

import { useState } from "react";
import { buttonClass, fieldClass, panelClass } from "@/components/ui";
import type { FontSize } from "@/lib/prefs";
import { saveLook } from "@/lib/actions";

const fonts: { id: FontSize; label: string }[] = [
  { id: "sm", label: "Nhỏ" },
  { id: "md", label: "Vừa" },
  { id: "lg", label: "Lớn" },
  { id: "xl", label: "Rất lớn" },
];

export function AppearanceForm({
  theme,
  fontSize,
  showIpa,
  dailyWords,
}: {
  theme: string;
  fontSize: FontSize;
  showIpa: boolean;
  dailyWords: number;
}) {
  const [look, setLook] = useState({ theme, fontSize, showIpa, dailyWords });
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);

  async function save() {
    setPending(true);
    const result = await saveLook(look);
    setPending(false);
    setNote(result.ok ? "Đã lưu giao diện." : result.message);
  }

  return (
    <section className={panelClass}>
      <h2 className="font-serif text-2xl">Giao diện</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {(["light", "dark"] as const).map((item) => (
          <button
            key={item}
            className={`min-h-11 rounded-full px-3 text-sm ${look.theme === item ? "bg-teal text-white" : "bg-foam text-teal-deep"}`}
            onClick={() => setLook((current) => ({ ...current, theme: item }))}
            type="button"
          >
            {item === "light" ? "Sáng" : "Tối"}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {fonts.map((item) => (
          <button
            key={item.id}
            className={`min-h-11 rounded-full px-3 text-sm ${look.fontSize === item.id ? "bg-teal text-white" : "bg-foam text-teal-deep"}`}
            onClick={() => setLook((current) => ({ ...current, fontSize: item.id }))}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>
      <label className="mt-3 flex items-center gap-2 text-sm">
        <input checked={look.showIpa} onChange={(event) => setLook((current) => ({ ...current, showIpa: event.target.checked }))} type="checkbox" />
        Hiện phiên âm IPA
      </label>
      <label className="mt-3 block text-sm">
        Mục tiêu từ mỗi ngày
        <input
          className={`${fieldClass} mt-1`}
          max={80}
          min={5}
          onChange={(event) => setLook((current) => ({ ...current, dailyWords: Number(event.target.value) }))}
          type="number"
          value={look.dailyWords}
        />
      </label>
      <button className={`${buttonClass} mt-3`} disabled={pending} onClick={save} type="button">
        {pending ? "Đang lưu" : "Lưu giao diện"}
      </button>
      {note ? <p className="mt-2 text-sm">{note}</p> : null}
    </section>
  );
}
