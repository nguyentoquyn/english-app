import Link from "next/link";
import { notFound } from "next/navigation";
import { ListenRoom } from "@/components/listen-room";
import { quietClass } from "@/components/ui";
import { unitById } from "@/content/course";
import type { Line } from "@/content/types";
import { accentOf } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return params.then(({ id }) => ({ title: unitById.get(id)?.titleVi ?? "Nghe" }));
}

function linesOf(id: string): Line[] {
  const unit = unitById.get(id);
  if (!unit) return [];
  if (unit.dialogue.length) return unit.dialogue;
  return [...unit.activities, ...unit.checkpoint].flatMap((activity) =>
    "say" in activity && activity.say ? [{ speaker: "Mẫu", line: activity.say, vi: "" }] : [],
  );
}

export default async function ListenPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const unit = unitById.get(id);
  if (!unit) notFound();
  const user = await requireLearner();
  return (
    <div className="grid gap-4">
      <div className="study-quiet">
        <h1 className="font-serif text-4xl">{unit.titleVi}</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Chỉnh tốc độ từ 0.5× đến 1.5×, nghe lại câu, lặp đoạn A–B và bật tắt bản dịch. Giọng đọc lấy từ trình duyệt, không phải file audio có mốc thời gian.
        </p>
        <Link className={`${quietClass} mt-3`} href={`/bai/${unit.id}`}>
          Về bài học
        </Link>
      </div>
      <ListenRoom accent={accentOf(user.profile.accent)} lines={linesOf(unit.id)} />
    </div>
  );
}
