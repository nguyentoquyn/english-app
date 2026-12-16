"use client";

import { useState } from "react";
import { AnswerForm } from "@/components/answer-form";
import { buttonClass, panelClass } from "@/components/ui";
import type { Accent, Activity } from "@/content/types";
import { gradeMine } from "@/lib/actions";

export function UserDrills({ activities, accent }: { activities: Activity[]; accent: Accent }) {
  const [index, setIndex] = useState(0);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<{ correct: boolean; expected: string; explain: string } | null>(null);
  const [error, setError] = useState("");
  const activity = activities[index];
  if (!activity) return <p className="text-sm text-muted">Chưa có câu riêng. Hãy nhập file câu hỏi.</p>;

  async function grade() {
    if (!draft.trim()) return;
    setPending(true);
    setError("");
    const saved = await gradeMine(activity.id, draft);
    setPending(false);
    if (!saved.ok) {
      setError(saved.message);
      return;
    }
    setResult({ correct: saved.correct, expected: saved.expected, explain: saved.explain });
  }

  return (
    <section className={panelClass}>
      <p className="text-sm text-muted">
        Câu của bạn {index + 1}/{activities.length}
      </p>
      <div className="mt-3">
        <AnswerForm
          key={activity.id}
          accent={accent}
          activity={activity}
          locked={Boolean(result)}
          onChange={setDraft}
          result={result}
          value={draft}
        />
      </div>
      {error ? <p className="mt-3 text-sm text-warn">{error}</p> : null}
      <div className="mt-4">
        {result ? (
          <button
            className={buttonClass}
            onClick={() => {
              setIndex((value) => (value + 1) % activities.length);
              setDraft("");
              setResult(null);
            }}
            type="button"
          >
            Câu tiếp
          </button>
        ) : (
          <button className={buttonClass} disabled={pending || !draft.trim()} onClick={grade} type="button">
            {pending ? "Đang chấm" : "Chấm"}
          </button>
        )}
      </div>
    </section>
  );
}
