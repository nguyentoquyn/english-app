"use client";

import { useEffect, useRef } from "react";
import { tutorPanel } from "@/public/offline-tutor.js";
import data from "@/mobile/android/app/src/main/assets/tutor.json";

export function LocalTutor({ errors }: { errors: {
  prompt: string; answer: string; expected: string; sentence: string; timesWrong: number; explain: string;
}[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current!;
    tutorPanel(root, data, errors, null);
    return () => root.replaceChildren();
  }, [errors]);
  return <div ref={ref} className="wiu-tutor" />;
}
