import {Pilot} from "@/components/sky";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isUnitUnlocked, unitsForTrack } from "@/content/course";
import { TRACKS, type TrackId } from "@/content/types";
import { isTrackId } from "@/lib/guards";
import { requireLearner } from "@/lib/session";
import { passedIds, progressRows } from "@/lib/study";

export function generateMetadata({ params }: { params: Promise<{ track: string }> }) {
  return params.then(({ track }) => ({
    title: TRACKS.find((item) => item.id === track)?.title ?? "Lộ trình",
  }));
}

export default async function TrackPage({ params }: { params: Promise<{ track: string }> }) {
  const { track: raw } = await params;
  if (!isTrackId(raw)) notFound();
  const track = raw as TrackId;
  const info = TRACKS.find((item) => item.id === track);
  const user = await requireLearner();
  const passed = passedIds(user.session.user.id);
  const scores = new Map(progressRows(user.session.user.id).map((row) => [row.unitId, row]));
  const list = unitsForTrack(track);
  const target=list.find(u=>!passed.has(u.id)&&isUnitUnlocked(u.id,track,user.profile.startUnitId,passed));
  const count=list.filter(u=>passed.has(u.id)).length;
  return (
    <div className="grid gap-4">
      <div>
        <h1 className="font-serif text-4xl">{info?.title}</h1>
        <p className="mt-2 text-sm leading-6 text-muted">{info?.desc}</p>
        <p className="mt-2 text-sm leading-6">Bấm bài đang mở. Bài mờ chờ bài trước đạt 80%.</p>
      </div>
      <section className="trail-sign">
        <Pilot/><div><b>Hành trình của bạn · {count}/{list.length} bài</b>
        <progress aria-label="Số bài đã qua" value={count} max={list.length||1}/>
        {target?<Link href={"#next-stop"}>Tới bài tiếp theo ↓</Link>:<Link href="/lo-trinh">Xem các lộ trình →</Link>}</div>
      </section>
      <div className="sky-trail">
        {list.map((unit,i) => {
          const open = isUnitUnlocked(unit.id, track, user.profile.startUnitId, passed);
          const row = scores.get(unit.id);
          const passedUnit = row?.status === "passed";
          const edge = passedUnit ? "path-passed" : open ? "path-open" : "path-locked";
          const state = row?.status === "passed" ? `Đã qua ${row.score}%` : open ? "Đang mở" : "Khóa";
          const body = (
            <>
              <span className="trail-node" aria-hidden>{passedUnit?"★":i+1}</span>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="min-w-0 whitespace-normal leading-relaxed font-semibold">
                  <span className={`mr-2 inline-block h-2.5 w-2.5 rounded-full align-middle ${passedUnit ? "bg-ok" : open ? "bg-teal" : "bg-line"}`} />
                  {unit.level} · {unit.titleVi}
                </p>
                <span className={`shrink-0 text-xs font-semibold ${passedUnit ? "text-ok" : open ? "text-teal" : "text-muted"}`}>{state}</span>
              </div>
              <p className="mt-1 whitespace-normal leading-relaxed text-sm text-muted">{unit.goal}</p>
            </>
          );
          return open ? (
            <Link id={target===unit?"next-stop":undefined} key={unit.id} href={`/bai/${unit.id}`} className={`kit-card rounded-2xl px-3 py-2 ${edge}`}>
              {body}
            </Link>
          ) : (
            <article key={unit.id} className={`kit-card rounded-2xl px-3 py-2 ${edge}`}>
              {body}
            </article>
          );
        })}
      </div>
    </div>
  );
}
