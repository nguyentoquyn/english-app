"use client";

import Link from "next/link";
import { useState } from "react";
import { fieldClass } from "@/components/ui";

type Hit = { id: string; title: string; titleVi: string; level: string; goal: string };

export function LessonSearch({ units }: { units: Hit[] }) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const found = needle
    ? units.filter((unit) => `${unit.title} ${unit.titleVi} ${unit.goal} ${unit.level}`.toLowerCase().includes(needle)).slice(0, 8)
    : [];
  return (
    <div>
      <input className={fieldClass} onChange={(event) => setQuery(event.target.value)} placeholder="Tìm bài: chào, food, email…" value={query} />
      {needle ? (
        <ul className="mt-3 grid gap-2">
          {found.length ? (
            found.map((unit) => (
              <li key={unit.id}>
                <Link className="block rounded-2xl bg-paper px-3 py-2 text-sm" href={`/bai/${unit.id}`}>
                  <span className="text-muted">{unit.level}. </span>
                  {unit.titleVi}
                  <span className="block text-muted">{unit.goal}</span>
                </Link>
              </li>
            ))
          ) : (
            <li className="text-sm text-muted">Không thấy bài khớp.</li>
          )}
        </ul>
      ) : null}
    </div>
  );
}
