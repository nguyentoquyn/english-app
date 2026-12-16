"use client";

import { useState } from "react";
import { StudyIcon } from "./study-icon";

type Day = { day: string; seconds: number; xp: number };

function elapsed(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return [minutes && minutes + " phút", rest && rest + " giây"].filter(Boolean).join(" ") || "0 phút";
}

export function WeekActivity({ days, goal }: { days: Day[]; goal: number }) {
  const [selected, select] = useState("");
  const current = days.find(d => d.day === selected) ?? days.at(-1);
  if (!current) return null;
  const peak = Math.max(1, goal, ...days.map(d => d.seconds));
  const count = days.filter(d => d.seconds > 0 || d.xp > 0).length;
  return <section className="week-activity" aria-label="Hoạt động 7 ngày gần đây">
    <div className="mt-5 flex flex-wrap items-center justify-between gap-1 text-sm">
      <strong>7 ngày gần đây</strong>
      <span className="text-muted">{count}/7 ngày học</span>
    </div>
    <div className="week-plot">
      {days.map(d => <button key={d.day} type="button" aria-pressed={current.day === d.day}
        aria-label={d.day + ", " + elapsed(d.seconds) + ", " + d.xp + " XP"}
        onClick={() => select(d.day)}>
        <i style={{ height: Math.max(4, Math.round(66*d.seconds/peak))+"%", opacity:d.seconds ? 1 : 0.4 }}/>
        <small>{d.day.slice(-2)}</small>
      </button>)}
    </div>
    <div className="day-insight" role="status">
      <StudyIcon name={current.seconds ? "chart" : "clock"} size={18}/>
      <span><strong>{current.day.slice(8)}/{current.day.slice(5,7)}</strong>
        {current.seconds ? " · " + elapsed(current.seconds) + " · " + current.xp + " XP" :
          current.xp ? " · " + current.xp + " XP" : " · Chưa có hoạt động"}</span>
    </div>
  </section>;
}
