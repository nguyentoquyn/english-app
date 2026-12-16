"use client";

import {DownloadLesson} from "./offline";
import { useState } from "react";
import { StudyIcon } from "./study-icon";
import Link from "next/link";
import { LessonScene } from "@/components/lesson-scene";
import { Player } from "@/components/player";
import { buttonClass, quietClass } from "@/components/ui";
import type { Accent, Activity, Line, Word } from "@/content/types";

export function LessonPractice({
  accent,
  activities,
  checkpoint,
  dialogue,
  goal,
  grammarSlug,
  level,
  readingId,
  title,
  titleVi,
  unitId,
  startIndex, initialDraft, owner, revision,
  words,
}: {
  accent: Accent;
  activities: Activity[];
  checkpoint: Activity[];
  dialogue: Line[];
  goal: string;
  grammarSlug?: string;
  level: string;
  readingId?: string;
  title: string;
  titleVi: string;
  unitId: string;
  startIndex: number; initialDraft:string; owner:string; revision:number;
  words: Word[];
}) {
  const [started, setStarted] = useState(startIndex > 0 || !!initialDraft);
  function begin() {
    setStarted(true);
    document.getElementById("luyen")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  return (
    <>
      <div className="study-quiet study-stage grid gap-4">
        <div>
          <p className="text-sm text-muted">
            {level} · {title}
          </p>
          <h1 className="mt-1 font-serif text-4xl">{titleVi}</h1>
          <p className="mt-2 text-sm leading-6">{goal}</p>
          <p className="mt-2 text-sm leading-6 text-muted">Đọc hội thoại trước. Khi sẵn sàng, bấm Luyện câu.</p>
        </div>
        <LessonScene scope={owner+":"+unitId} accent={accent} dialogue={dialogue} words={words} />
        <div className="flex flex-wrap gap-2">
          <button className={buttonClass} onClick={begin} type="button">
            <StudyIcon name="play"/> Luyện câu
          </button>
          <Link className={quietClass} href={`/nghe/${unitId}`}>
            <StudyIcon name="audio"/> Nghe hội thoại
          </Link>
          {readingId ? (
            <Link className={quietClass} href={`/doc/${readingId}`}>
              <StudyIcon name="book"/> Đọc
            </Link>
          ) : null}
          {grammarSlug ? (
            <Link className={quietClass} href={`/ngu-phap/${grammarSlug}`}>
              <StudyIcon name="grammar"/> Ngữ pháp
            </Link>
          ) : null}
        </div>
      </div>
      {started ? (
        <div id="luyen">
        <DownloadLesson owner={owner} unit={unitId} title={titleVi} words={words} dialogue={dialogue} activities={activities}/>
          <Player initialDraft={initialDraft} owner={owner} revision={revision} startIndex={startIndex} activities={activities} accent={accent} checkpoint={checkpoint} focus onEngage={() => setStarted(true)} unitId={unitId} />
        </div>
      ) : null}
    </>
  );
}
