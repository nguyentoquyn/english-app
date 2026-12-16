import { readPractice } from "@/lib/practice-state";
import { getSqlite } from "@/lib/db";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonPractice } from "@/components/lesson-practice";
import { Mascot } from "@/components/mascot";
import { buttonClass, panelClass } from "@/components/ui";
import { unitById } from "@/content/course";
import { wordById } from "@/content/lexicon";
import type { Word } from "@/content/types";
import { accentOf, canOpenUnit, nextLesson, passedIds } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return params.then(({ id }) => ({ title: unitById.get(id)?.titleVi ?? "Bài học" }));
}

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const unit = unitById.get(id);
  if (!unit) notFound();
  const user = await requireLearner();
  const progress = readPractice(getSqlite(),user.session.user.id,id,unit.activities.map(a=>a.id));
  const startIndex = progress.index < unit.activities.length ? progress.index : 0;
  const initialDraft = progress.index < unit.activities.length ? progress.answers[progress.ids[startIndex]] ?? "" : "";
  const passed = passedIds(user.session.user.id);
  const open = canOpenUnit(unit.id, user.profile.startUnitId, passed);
  const words = unit.words.map((wordId) => wordById.get(wordId)).filter((word): word is Word => word !== undefined);
  if (!open) {
    const next = nextLesson(user.profile, passed);
    const back = next && next.id !== unit.id ? { href: `/bai/${next.id}`, label: `Về bài đang mở: ${next.titleVi}` } : { href: "/hom-nay", label: "Về hôm nay" };
    return (
      <div className="grid gap-4">
        <div>
          <p className="text-sm text-muted">
            {unit.level} · {unit.title}
          </p>
          <h1 className="mt-1 font-serif text-4xl">{unit.titleVi}</h1>
          <p className="mt-2 text-sm leading-6">{unit.goal}</p>
        </div>
        <section className={panelClass}>
          <Mascot line="Bài này chưa mở. Làm bài đang học trước đã, mình đợi ở đây." />
          <p className="mt-4 text-sm leading-6 text-muted">
            Hãy đạt ít nhất 80% ở bài kiểm tra liền trước để mở bài này. Bạn có thể chọn lại trình độ trong mục Cá nhân.
          </p>
        </section>
        <Link className={buttonClass} href={back.href}>
          {back.label}
        </Link>
      </div>
    );
  }
  return (
    <div className="grid gap-4">
      <LessonPractice key={unit.id} startIndex={startIndex} initialDraft={initialDraft} owner={user.session.user.id} revision={progress.revision}
        accent={accentOf(user.profile.accent)}
        activities={unit.activities}
        checkpoint={unit.checkpoint}
        dialogue={unit.dialogue}
        goal={unit.goal}
        grammarSlug={unit.grammarSlug}
        level={unit.level}
        readingId={unit.readingId}
        title={unit.title}
        titleVi={unit.titleVi}
        unitId={unit.id}
        words={words}
      />
    </div>
  );
}
