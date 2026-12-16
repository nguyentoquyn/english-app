import { Mascot } from "@/components/mascot";
import { PlacementQuiz } from "@/components/placement-quiz";
import { panelClass } from "@/components/ui";
import { placement } from "@/content/placement";
import { accentOf } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Xếp lớp" };

export default async function PlacementPage() {
  const user = await requireLearner();
  return (
    <div className="grid gap-4">
      <section className={panelClass}>
        <Mascot line="Làm lần lượt. Sai cũng được. Mình chỉ dùng 24 câu này để chọn mức bắt đầu." />
      </section>
      <div>
        <h1 className="font-serif text-4xl">Xếp lớp</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Bài kiểm tra gồm 24 câu từ dễ đến khó. Kết quả giúp bạn chọn trình độ từ A1 đến C1 và bài học đầu tiên. Các bài đã hoàn thành vẫn được giữ lại.
        </p>
      </div>
      <PlacementQuiz activities={placement} accent={accentOf(user.profile.accent)} />
    </div>
  );
}
