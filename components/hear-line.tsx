"use client";

import { quietClass } from "@/components/ui";
import type { Accent } from "@/content/types";
import { speak } from "@/lib/speech";

export function HearLine({ text, accent }: { text: string; accent: Accent }) {
  return (
    <button className={quietClass} onClick={() => void speak(text, accent)} type="button">
      Nghe lại
    </button>
  );
}
