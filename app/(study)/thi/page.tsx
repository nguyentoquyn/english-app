import {Studio} from "@/components/offline";
import Link from "next/link";
import { MockRoom } from "@/components/mock-room";
import { panelClass, quietClass } from "@/components/ui";
import { activityById } from "@/content/index";
import { mockById, mockPapers } from "@/content/mock";
import type { Activity } from "@/content/types";
import { accentOf, listMocks } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Thi thử" };

export default async function MockPage({ searchParams }: { searchParams: Promise<{ de?: string }> }) {
  const { de = "" } = await searchParams;
  const user = await requireLearner();
  const paper = mockById.get(de);
  const activities = paper
    ? paper.activityIds.flatMap((id) => {
        const activity = activityById.get(id);
        return activity ? [activity] : [];
      })
    : [];
  const history = listMocks(user.session.user.id);
  return (
    <div className="grid gap-4">
      <div>
        <h1 className="font-serif text-4xl">Thi thử</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Mỗi đề có giới hạn thời gian. Bạn sẽ thấy điểm và lời giải sau khi nộp bài. Wiuedu tự biên soạn các đề luyện tập. Kết quả chỉ phản ánh số câu bạn làm đúng.
        </p>
      </div>
      <Link className={panelClass} href="/toeic"><strong>Luyện thi TOEIC →</strong> · 7 Part, thi đủ 200 câu và học liệu ETS, IIG</Link>
      <Studio owner={user.session.user.id} papers={mockPapers.map(({id,title,minutes})=>({id,title,minutes}))}/>
      <div className="grid gap-3">
        {mockPapers.map((item) => (
          <Link key={item.id} href={`/${item.id.startsWith("mock-toeic-")?"toeic":"thi"}?de=${item.id}`} className={panelClass}>
            <h2 className="font-serif text-2xl">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              {item.minutes} phút · {item.activityIds.length} câu. {item.blurb}
            </p>
          </Link>
        ))}
      </div>
      {paper && activities.length ? (
        <MockRoom
          accent={accentOf(user.profile.accent)}
          activities={activities as Activity[]}
          minutes={paper.minutes}
          paperId={paper.id}
          pointEach={paper.pointEach ?? 0}
          title={paper.title}
        />
      ) : null}
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Lịch sử điểm</h2>
        <ul className="mt-3 grid gap-3 text-sm">
          {history.length ? (
            history.map((item) => (
              <li key={item.id}>
                <p className="font-semibold">
                  {item.title}: {item.score}% ({item.correct}/{item.total})
                </p>
                <p className="text-muted">{item.createdAt.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}</p>
              </li>
            ))
          ) : (
            <li className="text-muted">Chưa có bài nào.</li>
          )}
        </ul>
      </section>
      <Link className={quietClass} href="/on-tap">
        Về ôn tập
      </Link>
    </div>
  );
}
