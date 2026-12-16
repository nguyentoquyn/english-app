import { StudyIcon } from "@/components/study-icon";
import Link from "next/link";
import { LessonSearch } from "@/components/lesson-search";
import { TRACKS } from "@/content/types";
import { units, unitsForTrack } from "@/content/course";
import { panelClass } from "@/components/ui";
import { parseTracks, passedIds } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Lộ trình" };

const tones = ["bg-foam", "bg-sky-soft", "bg-coral-soft", "bg-amber-soft", "bg-violet-soft"];

export default async function PathPage() {
  const user = await requireLearner();
  const passed = passedIds(user.session.user.id);
  const selected = new Set(parseTracks(user.profile.tracks));
  return (
    <div className="grid gap-4">
      <section className="panel-hero">
        <h1 className="font-serif text-4xl">Lộ trình</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Với lộ trình Mất gốc và CEFR, đạt 80% để mở bài kế tiếp. Bạn có thể tự chọn bài IELTS, TOEIC và phát âm.
        </p>
      </section>
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Tìm bài</h2>
        <div className="mt-3">
          <LessonSearch
            units={units.map((unit) => ({
              id: unit.id,
              title: unit.title,
              titleVi: unit.titleVi,
              level: unit.level,
              goal: unit.goal,
            }))}
          />
        </div>
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        {TRACKS.map((track, index) => {
          const lessons = unitsForTrack(track.id);
          const count = lessons.filter(item=>passed.has(item.id)).length;
          return (
          <Link key={track.id} href={`/lo-trinh/${track.id}`} className={panelClass+" track-link"}>
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-serif text-2xl">
                <span className={`mr-2 inline-block h-3 w-3 rounded-full align-middle ${tones[index] ?? "bg-foam"}`} />
                {track.title}
              </h2>
              {selected.has(track.id) ? <span className="rounded-full bg-sky-soft px-3 py-1 text-xs font-semibold text-sky">Đang học</span> : null}
            </div>
            <p className="mt-2 text-sm leading-6 text-muted">{track.desc}</p>
            <div className="mt-5 flex items-center justify-between text-sm font-semibold text-teal-deep"><span>{count} / {lessons.length} bài đã đạt</span><StudyIcon name="arrow"/></div>
            <progress className="track-meter" aria-label={track.title} value={count} max={lessons.length || 1}/>
          </Link>
        );})}
      </div>
    </div>
  );
}
