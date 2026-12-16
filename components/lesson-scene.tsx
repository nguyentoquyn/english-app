"use client";

import {useRef,useEffect} from "react";
import {skillsPanel} from "@/public/offline-skills.js";
import { quietClass } from "@/components/ui";
import type { Accent, Line, Word } from "@/content/types";
import { POS_VI } from "@/lib/labels";
import { speak } from "@/lib/speech";

export function LessonScene({
  scope,
  accent,
  dialogue,
  words,
}: {
  scope:string;
  accent: Accent;
  dialogue: Line[];
  words: Word[];
}) {
  const panel=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(panel.current&&dialogue.length)return skillsPanel(panel.current,dialogue,scope,accent);
  },[dialogue,scope,accent]);
  const script = dialogue.map((line) => line.line).join(" ");
  return (
    <div className="grid gap-4">
      <div ref={panel}/>
      {dialogue.length ? (
        <div className="grid gap-2">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-teal">Cảnh</p>
            <button className={quietClass} onClick={() => void speak(script, accent)} type="button">
              Nghe cảnh
            </button>
          </div>
          {dialogue.map((line, index) => (
            <div key={`${line.speaker}-${line.line}`} className={index % 2 === 0 ? "bubble bubble-a" : "bubble bubble-b"}>
              <p className="text-sm font-semibold">{line.speaker}</p>
              <p className="mt-1 text-lg leading-7">{line.line}</p>
              <p className="mt-1 text-sm leading-6 text-muted">{line.vi}</p>
            </div>
          ))}
        </div>
      ) : null}
      {words.length ? (
        <ul className="grid gap-2 sm:grid-cols-2">
          {words.map((word) => (
            <li key={word.id} className="study-card rounded-2xl border border-line bg-card px-3 py-3">
              <div className="flex items-start justify-between gap-2">
                <p className="font-serif text-2xl">{word.word}</p>
                <button className={quietClass} onClick={() => void speak(word.word, accent)} type="button">
                  Nghe
                </button>
              </div>
              <p className="mt-1 text-sm text-muted">
                {word.ipa ? <><span className="ipa">/{word.ipa}/</span>{" · "}</> : null}
                {POS_VI[word.pos] ?? word.pos}
              </p>
              <p className="mt-2 text-base">{word.vi}</p>
              <p className="mt-1 text-sm leading-6 text-muted">{word.example}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
