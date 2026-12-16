"use client";

import { useState } from "react";
import { quietClass } from "@/components/ui";
import { protectYesterday } from "@/lib/actions";

export function FreezeButton({ left }: { left: number }) {
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);

  async function run() {
    setPending(true);
    const result = await protectYesterday();
    setPending(false);
    setNote(result.ok ? `Đã tính hôm qua vào chuỗi. Còn ${result.left} lượt bảo vệ.` : result.message);
  }

  return (
    <div className="mt-3">
      <button className={quietClass} disabled={pending} onClick={run} type="button">
        {pending ? "Đang giữ chuỗi" : `Bảo vệ hôm qua (${left} lượt)`}
      </button>
      {note ? <p className="mt-2 text-sm">{note}</p> : null}
    </div>
  );
}
