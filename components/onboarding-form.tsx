"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { buttonClass, fieldClass, panelClass, quietClass } from "@/components/ui";
import { LEVELS, TRACKS, type Level, type TrackId } from "@/content/types";
import { LEVEL_BLURB } from "@/lib/labels";
import { MINUTES } from "@/lib/guards";
import { saveSettings } from "@/lib/actions";

export function OnboardingForm({
  initial,
}: {
  initial: {
    displayName: string;
    dailyMinutes: number;
    accent: "us" | "uk";
    tracks: TrackId[];
    level: Level;
    done: boolean;
    placementScore: number | null;
  };
}) {
  const router = useRouter();
  const [name, setName] = useState(initial.displayName);
  const [minutes, setMinutes] = useState(initial.dailyMinutes);
  const [accent, setAccent] = useState(initial.accent);
  const [tracks, setTracks] = useState<TrackId[]>(initial.tracks);
  const [level, setLevel] = useState<Level>(initial.level);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  function toggle(track: TrackId) {
    setTracks((current) => (current.includes(track) ? current.filter((item) => item !== track) : [...current, track]));
  }

  async function save(finish: boolean, withLevel: boolean) {
    if (!tracks.length) {
      setError("Chọn ít nhất một hướng.");
      return;
    }
    setPending(true);
    setError("");
    const result = await saveSettings({
      displayName: name,
      dailyMinutes: minutes,
      accent,
      tracks,
      level: withLevel ? level : undefined,
      finish,
    });
    setPending(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    router.push(finish ? "/hom-nay" : "/xep-lop");
    router.refresh();
  }

  return (
    <div className="grid gap-4">
      <section className={panelClass}>
        <h1 className="font-serif text-3xl">{initial.done ? "Tài khoản học" : "Bắt đầu"}</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          {initial.done
            ? "Điều chỉnh thời lượng, giọng đọc và mục tiêu học của bạn."
            : "Chọn thời lượng, hướng học và trình độ. Bạn có thể thay đổi bất cứ lúc nào."}
        </p>
        <label className="mt-4 grid gap-1 text-sm">
          Tên hiển thị
          <input className={fieldClass} onChange={(event) => setName(event.target.value)} value={name} />
        </label>
        <div className="mt-4 flex flex-wrap gap-2">
          {MINUTES.map((item) => (
            <button key={item} className={minutes === item ? buttonClass : quietClass} onClick={() => setMinutes(item)} type="button">
              {item} phút
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button className={accent === "us" ? buttonClass : quietClass} onClick={() => setAccent("us")} type="button">
            Giọng Anh–Mỹ
          </button>
          <button className={accent === "uk" ? buttonClass : quietClass} onClick={() => setAccent("uk")} type="button">
            Giọng Anh–Anh
          </button>
        </div>
      </section>
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Hướng học</h2>
        <p className="mt-2 text-sm leading-6 text-muted">Một hướng là đủ. Các hướng khác thêm được bất cứ lúc nào.</p>
        <div className="mt-3 grid gap-2">
          {TRACKS.map((track) => (
            <label key={track.id} className="flex gap-3 rounded-2xl border border-line px-3 py-3 text-sm">
              <input checked={tracks.includes(track.id)} onChange={() => toggle(track.id)} type="checkbox" />
              <span>
                <span className="font-semibold">{track.title}</span>
                <span className="mt-1 block text-muted">{track.desc}</span>
              </span>
            </label>
          ))}
        </div>
      </section>
        <section className={panelClass}>
          <h2 className="font-serif text-2xl">Trình độ</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Chọn trình độ phù hợp với bạn. Nếu chưa chắc, bạn có thể làm bài kiểm tra xếp lớp.
            {initial.placementScore !== null ? ` Lần xếp lớp gần nhất: ${initial.placementScore}/24.` : ""}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {LEVELS.map((item) => (
              <button key={item} className={level === item ? buttonClass : quietClass} onClick={() => setLevel(item)} type="button">
                {item}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted">{LEVEL_BLURB[level]}</p>
          {error ? <p className="mt-3 text-sm text-warn">{error}</p> : null}
          <div className="mt-4 flex flex-wrap gap-2">
            <button className={buttonClass} disabled={pending} onClick={() => save(true, true)} type="button">
              Lưu và học ngay
            </button>
            <button className={quietClass} disabled={pending} onClick={() => save(false, false)} type="button">
              Kiểm tra trình độ · Tùy chọn
            </button>
          </div>
        </section>

    </div>
  );
}
