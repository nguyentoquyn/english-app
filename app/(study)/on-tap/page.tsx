import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { Flashcards } from "@/components/flashcards";
import { Player } from "@/components/player";
import { quietClass } from "@/components/ui";
import { accentOf, dashboard, freshFaces } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Ôn tập" };

export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ mode?: string; budget?:string }> }) {
  const user = await requireLearner();
  const accent = accentOf(user.profile.accent);
  const params=await searchParams;
  const errorsOnly = params.mode === "errors";
  const budget=Number(params.budget);
  const limited=Number.isInteger(budget)&&budget>0&&budget<=30;
  const data = dashboard(user.session.user.id);
  if (!data) return null;
  const due = !errorsOnly && data.dueCount ? data.cards.slice(0,limited?budget*2:undefined) : [];
  const mistakes = data.mistakes.slice(0,limited?budget:undefined);
  const fresh = errorsOnly || due.length || mistakes.length ? [] : freshFaces(user.session.user.id, 12);
  return (
    <div className="grid gap-4">
      <div className="study-quiet">
        <h1 className="font-serif text-4xl">Ôn tập</h1>
        <p className="mt-2 text-sm leading-6 text-muted">{errorsOnly ? "Sửa câu sai" : "Ôn từng lượt ngắn theo mục tiêu của bạn"}</p>
        <nav className="mt-3 flex flex-wrap gap-2">
          <Link className={quietClass} href="/on-tap">Ôn tập</Link>
          <Link className={quietClass} href="/on-tap?mode=errors">Sửa câu sai</Link>
          <Link className={quietClass} href="/tu-vung">Từ vựng</Link>
          <Link className={quietClass} href="/so-tu">Sổ từ</Link>
        </nav>
      </div>
      {due.length ? (
        <Flashcards accent={accent} continueHref={mistakes.length ? "/on-tap?mode=errors" : "/hom-nay"} continueLabel={mistakes.length ? "Sửa câu sai" : "Về hôm nay"} empty="" faces={due} focus title="Thẻ đến hạn" />
      ) : mistakes.length ? (
        <Player activities={mistakes} accent={accent} />
      ) : fresh.length ? (
        <Flashcards accent={accent} continueHref="/hom-nay" continueLabel="Về hôm nay" empty="" faces={fresh} focus title="Từ mới" />
      ) : (
        <EmptyState action="Về hôm nay" body="Hàng đợi đang trống. Vào bài đang học để có từ và câu mới." href="/hom-nay" title={errorsOnly ? "Không còn câu sai" : "Chưa có gì để ôn"} />
      )}
      <Link className={`${quietClass} study-quiet`} href="/hom-nay">
        Về hôm nay
      </Link>
    </div>
  );
}
