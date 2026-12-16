import Link from "next/link";
import { CueForm } from "@/components/cue-form";
import { DualPlayer } from "@/components/dual-player";
import { RemoveButton } from "@/components/remove-button";
import { panelClass } from "@/components/ui";
import { studioById, studioClips } from "@/content/clips";
import { youtubeId } from "@/lib/cues";
import { accentOf, getSubtitleSet, listSubtitleSets } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Phụ đề" };

export default async function SubtitlePage({
  searchParams,
}: {
  searchParams: Promise<{ v?: string; t?: string; bo?: string; clip?: string }>;
}) {
  const query = await searchParams;
  const user = await requireLearner();
  const saved = query.bo ? getSubtitleSet(user.session.user.id, query.bo) : null;
  const studio = studioById.get(query.clip ?? "") ?? null;
  const fromLink = youtubeId(query.v ?? "");
  const sets = listSubtitleSets(user.session.user.id);
  const startAt = Number(query.t);
  const begin = Number.isFinite(startAt) && startAt > 0 ? startAt : 0;
  const fallback = studioClips[0];
  const player = saved
    ? { title: saved.title, cues: saved.parsed, youtubeId: saved.youtubeId, startAt: begin }
    : fromLink
      ? { title: "Video YouTube", cues: [] as { start: number; end: number; en: string; vi: string }[], youtubeId: fromLink, startAt: begin }
      : studio
        ? { title: studio.titleVi, cues: studio.cues, youtubeId: "", startAt: 0 }
        : { title: fallback.titleVi, cues: fallback.cues, youtubeId: "", startAt: 0 };

  return (
    <div className="grid gap-4">
      <div>
        <h1 className="font-serif text-4xl">Phụ đề</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Kho hội thoại là bài gốc của Wiuedu, đọc bằng giọng trình duyệt. Link YouTube chỉ nhúng và tua tới câu, app không tải file âm thanh về máy. Bấm một từ trên phụ đề để tra và đưa vào hàng ôn kèm mốc thời gian.
        </p>
      </div>
      <DualPlayer
        accent={accentOf(user.profile.accent)}
        cues={player.cues}
        startAt={player.startAt}
        title={player.title}
        youtubeId={player.youtubeId}
      />
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Kho hội thoại</h2>
        <ul className="mt-3 grid gap-2">
          {studioClips.map((clip) => (
            <li key={clip.id}>
              <Link className="flex min-h-11 items-center justify-between gap-3" href={`/phu-de?clip=${clip.id}`}>
                <span>
                  {clip.level} · {clip.titleVi}
                </span>
                <span className="text-sm text-muted">{clip.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CueForm youtubeUrl={fromLink ? `https://www.youtube.com/watch?v=${fromLink}` : saved?.youtubeId ? `https://www.youtube.com/watch?v=${saved.youtubeId}` : ""} />
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Đã lưu</h2>
        {sets.length ? (
          <ul className="mt-3 grid gap-3">
            {sets.map((set) => (
              <li key={set.id} className="flex items-center justify-between gap-3 text-sm">
                <Link href={`/phu-de?bo=${set.id}`}>{set.title}</Link>
                <RemoveButton id={set.id} kind="cue" />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-muted">Chưa lưu bộ phụ đề nào. Dán link hoặc dòng thời gian ở form phía trên.</p>
        )}
      </section>
    </div>
  );
}
