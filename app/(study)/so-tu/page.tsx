import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { HearLine } from "@/components/hear-line";
import { DropWord, LookupBox, SaveWord } from "@/components/words";
import { fieldClass, panelClass } from "@/components/ui";
import { searchWords } from "@/content/lexicon";
import { POS_VI } from "@/lib/labels";
import { cardStatus } from "@/lib/prefs";
import { accentOf, listNotebook } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Sổ từ" };

export default async function NotebookPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const user = await requireLearner();
  const saved = listNotebook(user.session.user.id);
  const accent = accentOf(user.profile.accent);
  const found = searchWords(q, 12);
  return (
    <div className="grid gap-4">
      <div>
        <h1 className="font-serif text-4xl">Sổ từ</h1>
        <p className="mt-2 text-sm leading-6 text-muted">Từ trong sổ gốc tra ngay. Thử dạng gốc nếu chưa tìm thấy từ. Từ đã lưu có thể đưa vào ôn.</p>
      </div>
      <LookupBox />
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Tìm trong sổ gốc</h2>
        <form className="mt-3" method="get">
          <input className={fieldClass} name="q" defaultValue={q} placeholder="hello hoặc xin chào" />
        </form>
        <ul className="mt-4 grid gap-3">
          {found.map((word) => (
            <li key={word.id} className="text-sm">
              <p>
                <span className="font-semibold">{word.word}</span>{word.ipa ? <> <span className="ipa">/{word.ipa}/</span></> : null} · {POS_VI[word.pos] ?? word.pos} · {word.vi}
              </p>
              <p className="text-muted">{word.example}</p>
              <div className="mt-2">
                <SaveWord wordKey={word.id} />
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Đã lưu ({saved.length})</h2>
        <ul className="mt-3 grid gap-3">
          {saved.length ? (
            saved.map((word) => (
              <li key={word.wordKey} className="flex items-start justify-between gap-3 text-sm">
                <div>
                  <p className="font-semibold">{word.word}</p>
                  <p className="text-muted">
                    {word.ipa ? <span className="ipa">/{word.ipa}/ · </span> : null}
                    {cardStatus(word.state)} · {word.vi}
                  </p>
                  {word.clip?.kind === "youtube" && word.clip.ref ? (
                    <p className="mt-2">
                      <Link className="text-teal" href={`/phu-de?v=${encodeURIComponent(word.clip.ref)}&t=${Math.floor(word.clip.startMs / 1000)}`}>
                        Nghe lại đoạn
                      </Link>
                    </p>
                  ) : word.clip ? (
                    <p className="mt-2">
                      <HearLine accent={accent} text={word.clip.sentence || word.word} />
                    </p>
                  ) : null}
                </div>
                <DropWord wordKey={word.wordKey} />
              </li>
            ))
          ) : (
            <li>
              <EmptyState action="Học từ mới" body="Sổ còn trống. Lưu một từ trong bài hoặc học thẻ mới, từ sẽ hiện ở đây." href="/tu-vung" title="Sổ còn trống" />
            </li>
          )}
        </ul>
      </section>
    </div>
  );
}
