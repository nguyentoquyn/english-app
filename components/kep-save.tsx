"use client";

import { useState } from "react";
import { buttonClass } from "@/components/ui";
import { pinClip } from "@/lib/actions";

export function KepSave({
  word,
  vi,
  ipa,
  pos,
  sentence,
  source,
}: {
  word: string;
  vi: string;
  ipa: string;
  pos: string;
  sentence: string;
  source: string;
}) {
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);

  return (
    <div>
      <button
        className={buttonClass}
        disabled={pending}
        onClick={async () => {
          setPending(true);
          const saved = await pinClip({
            word,
            vi,
            ipa,
            pos,
            sentence,
            kind: "speech",
            ref: source.slice(0, 80),
          });
          setPending(false);
          setNote(saved.message);
        }}
        type="button"
      >
        Đưa vào hàng ôn
      </button>
      {note ? <p className="mt-2 text-sm">{note}</p> : null}
    </div>
  );
}
