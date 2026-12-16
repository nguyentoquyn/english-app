import Link from "next/link";
import { Flashcards } from "@/components/flashcards";
import { panelClass } from "@/components/ui";
import { POS_VI } from "@/lib/labels";
import { accentOf, dueFaces, freshFaces, wordOfDay } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Từ vựng" };

const tags = [
  { id: "all", label: "Tất cả" },
  { id: "core", label: "Lộ trình" },
  { id: "ielts", label: "IELTS" },
  { id: "toeic", label: "TOEIC" },
];

export default async function VocabPage({ searchParams }: { searchParams: Promise<{ tag?: string }> }) {
  const { tag = "all" } = await searchParams;
  const selected = tags.some((item) => item.id === tag) ? tag : "all";
  const user = await requireLearner();
  const day = wordOfDay();
  const due = dueFaces(user.session.user.id, 20, selected);
  const fresh = freshFaces(user.session.user.id, 10, selected);
  const accent = accentOf(user.profile.accent);
  const deck = due.length ? { faces: due, title: "Đến hạn", empty: "Không có thẻ đến hạn trong nhóm này." } : { faces: fresh, title: "Từ mới", empty: "Hết từ mới trong nhóm này." };
  return (
    <div className="grid gap-4">
      <div className="study-quiet grid gap-4">
        <div>
          <h1 className="font-serif text-4xl">Từ vựng</h1>
          <p className="mt-2 text-sm leading-6 text-muted">
            Bấm Xem nghĩa, rồi chọn Quên, Khó, Tốt hoặc Dễ. Quên đưa từ quay lại sớm.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((item) => (
            <Link key={item.id} href={item.id === "all" ? "/tu-vung" : `/tu-vung?tag=${item.id}`} className={`inline-flex min-h-11 items-center rounded-full px-3 text-sm ${selected === item.id ? "bg-teal text-white" : "bg-foam text-teal-deep"}`}>
              {item.label}
            </Link>
          ))}
        </div>
        <section className={panelClass}>
          <p className="text-sm text-muted">Từ hôm nay</p>
          <p className="mt-1 font-serif text-3xl">{day.word}</p>
          <p className="text-sm text-muted">
            <span className="ipa">/{day.ipa}/ · </span>
            {POS_VI[day.pos] ?? day.pos}
          </p>
          <p className="mt-2">{day.vi}</p>
          <p className="mt-1 text-sm text-muted">{day.example}</p>
        </section>
      </div>
      <Flashcards accent={accent} continueHref="/hom-nay" continueLabel="Về hôm nay" empty={deck.empty} faces={deck.faces} focus title={deck.title} />
    </div>
  );
}
