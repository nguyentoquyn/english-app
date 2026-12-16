"use client";

import { useState } from "react";
import Link from "next/link";
import { AnswerForm } from "@/components/answer-form";
import { buttonClass, panelClass, quietClass } from "@/components/ui";
import type { Accent, Activity, Level } from "@/content/types";
import { LEVEL_BLURB } from "@/lib/labels";
import { finishPlacement } from "@/lib/actions";

export function PlacementQuiz({ activities, accent }: { activities: Activity[]; accent: Accent }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [outcome, setOutcome] = useState<{
    correct: number;
    total: number;
    level: Level;
    details: { id: string; correct: boolean; expected: string; explain: string }[];
  } | null>(null);
  const activity = activities[index];

  async function submit(nextAnswers: Record<string, string>) {
    setPending(true);
    setError("");
    const result = await finishPlacement(nextAnswers);
    setPending(false);
    if (!result.ok) {
      setError("message" in result ? result.message : "Chưa chấm được.");
      return;
    }
    setOutcome(result);
  }

  if (outcome) {
    return (
      <section className={panelClass}>
        <h1 className="font-serif text-3xl">Mức {outcome.level}</h1>
        <p className="mt-2 text-sm leading-6">
          {outcome.correct}/{outcome.total} câu. {LEVEL_BLURB[outcome.level]} Các bài tới unit đầu của mức này được mở. Bài sau vẫn cần kiểm tra.
        </p>
        <ul className="mt-4 grid gap-2 text-sm">
          {outcome.details.map((item) => {
            const source = activities.find((candidate) => candidate.id === item.id);
            return (
              <li key={item.id} className={item.correct ? "text-teal-deep" : "text-warn"}>
                {source?.prompt} {item.correct ? "Đúng." : `Đáp án: ${item.expected}`}
              </li>
            );
          })}
        </ul>
        <Link className={`${buttonClass} mt-4`} href="/hom-nay">
          Vào học
        </Link>
      </section>
    );
  }

  if (!activity) return null;

  return (
    <section className={panelClass}>
      <p className="text-sm text-muted">
        Xếp lớp {index + 1}/{activities.length}. Chưa hiện đáp án cho đến khi nộp.
      </p>
      <div className="mt-3">
        <AnswerForm
          key={activity.id}
          activity={activity}
          accent={accent}
          onChange={(value) => setAnswers((current) => ({ ...current, [activity.id]: value }))}
          value={answers[activity.id] ?? ""}
        />
      </div>
      {error ? <p className="mt-3 text-sm text-warn">{error}</p> : null}
      <div className="mt-4 flex gap-2">
        {index > 0 ? (
          <button className={quietClass} onClick={() => setIndex((current) => current - 1)} type="button">
            Câu trước
          </button>
        ) : null}
        <button
          className={buttonClass}
          disabled={pending || !(answers[activity.id] ?? "").trim()}
          onClick={() => {
            if (index >= activities.length - 1) submit(answers);
            else setIndex((current) => current + 1);
          }}
          type="button"
        >
          {pending ? "Đang chấm" : index >= activities.length - 1 ? "Nộp" : "Tiếp"}
        </button>
      </div>
    </section>
  );
}
