import { Writer } from "@/components/writer";
import { panelClass } from "@/components/ui";
import { prompts } from "@/content/prompts";
import { hasAiKey } from "@/lib/ai";
import { recentWritings } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Viết" };

export default async function WritePage() {
  const user = await requireLearner();
  const history = recentWritings(user.session.user.id);
  return (
    <div className="grid gap-4">
      <div>
        <h1 className="font-serif text-4xl">Viết</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Có đề IELTS đủ ngưỡng 150/250 từ và bài mẫu tự soạn. App kiểm số từ; phản hồi AI nếu có chỉ là ước lượng, không phải band IELTS.
        </p>
      </div>
      <Writer hasAi={hasAiKey()} prompts={prompts} />
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Bài đã nộp</h2>
        <ul className="mt-3 grid gap-3 text-sm">
          {history.length ? (
            history.map((item) => (
              <li key={item.id}>
                <p className="text-muted">{item.createdAt.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}</p>
                <p className="mt-1 line-clamp-3">{item.body}</p>
              </li>
            ))
          ) : (
            <li className="text-muted">Chưa có bài nào.</li>
          )}
        </ul>
      </section>
    </div>
  );
}
