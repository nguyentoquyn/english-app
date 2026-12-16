import Link from "next/link";
import { Player } from "@/components/player";
import { panelClass } from "@/components/ui";
import { packById, practicePacks } from "@/content/packs";
import { accentOf } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Dạng bài" };

export default async function PackPage({ searchParams }: { searchParams: Promise<{ bo?: string; skill?: string }> }) {
  const { bo = "", skill } = await searchParams;
  const user = await requireLearner();
  const targeted = skill ? practicePacks.flatMap(p => p.activities).filter(a => a.skill === skill).slice(0,5) : [];
  const pack = packById.get(bo) ?? null;
  return (
    <div className="grid gap-4">
      <div>
        <h1 className="font-serif text-4xl">Dạng bài</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Không phải đề chính thức. Các câu do Wiuedu viết để ôn dạng. Đề rút gọn đúng format IELTS, TOEIC và tốt nghiệp THPT nằm ở Thi thử. Không có đề đã in.
        </p>
      </div>
      {skill && (targeted.length ? <Player accent={accentOf(user.profile.accent)} activities={targeted} focus={false} /> : <p>Chưa có bộ câu phù hợp. Bạn có thể chọn một bộ bên dưới.</p>)}
      <section className={panelClass}>
        <ul className="grid gap-3">
          {practicePacks.map((item) => (
            <li key={item.id}>
              <Link className="block min-h-11" href={`/luyen?bo=${item.id}`}>
                <span className="font-semibold">{item.title}</span>
                <span className="mt-1 block text-sm text-muted">{item.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      {pack ? <Player accent={accentOf(user.profile.accent)} activities={pack.activities} /> : null}
    </div>
  );
}
