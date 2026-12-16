"use client";

import { useAssistant } from "@/components/assistant-context";

export function Mascot({ line }: { line: string }) {
  const { ask } = useAssistant();
  return (
    <button className="flex w-full items-start gap-3 rounded-3xl text-left" onClick={() => ask(line)} type="button">
      <MascotMark />
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-teal-deep">Ú</span>
        <span className="block text-sm leading-6">{line}</span>
        <span className="mt-1 block text-sm font-semibold text-teal">Hỏi tiếp</span>
      </span>
    </button>
  );
}

export function MascotMark() {
  return (
    <svg aria-hidden="true" className="mascot-bob h-16 w-16 flex-none" viewBox="0 0 80 80">
      <ellipse cx="40" cy="74" rx="18" ry="4" fill="#0f6e68" opacity="0.18" />
      <g className="owl-wings">
      <ellipse cx="18" cy="46" rx="10" ry="14" fill="#c2410c" transform="rotate(-18 18 46)" />
      <ellipse cx="62" cy="46" rx="10" ry="14" fill="#ea580c" transform="rotate(18 62 46)" />
      </g>
      <ellipse cx="40" cy="44" rx="24" ry="26" fill="#0f6e68" />
      <ellipse cx="40" cy="50" rx="15" ry="16" fill="#f8fafc" />
      <g className="owl-eyes">
      <circle cx="31" cy="36" r="8" fill="#ffffff" />
      <circle cx="49" cy="36" r="8" fill="#ffffff" />
      <circle cx="32.5" cy="37" r="3.2" fill="#1c2430" />
      <circle cx="50.5" cy="37" r="3.2" fill="#1c2430" />
      <circle cx="33.6" cy="36" r="1.1" fill="#ffffff" />
      <circle cx="51.6" cy="36" r="1.1" fill="#ffffff" />
      </g>
      <path d="M36 46h8l-4 5z" fill="#fbbf24" />
      <path d="M28 20c2-8 8-12 12-12 2 6 1 12-2 16" fill="#6d28d9" />
      <path d="M52 20c-2-8-8-12-12-12-2 6-1 12 2 16" fill="#7c3aed" />
      <path d="M34 62c2 3 10 3 12 0" fill="none" stroke="#0b4f4b" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
