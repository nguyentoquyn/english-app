import { Flashcards } from "@/components/flashcards";
import { accentOf, dueFaces, freshFaces } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Ôn lướt" };

export default async function GlancePage() {
  const user = await requireLearner();
  const due = dueFaces(user.session.user.id, 1);
  const faces = due.length ? due : freshFaces(user.session.user.id, 1);
  return (
    <div className="grid gap-4">
      <div>
        <h1 className="font-serif text-4xl">Ôn lướt</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Một thẻ sắp ôn, đủ cho một lần nhìn. Bạn có thể ghim trang này ra màn hình chính từ trình duyệt. Đây không phải widget trên màn hình khóa của Android.
        </p>
      </div>
      <Flashcards
        accent={accentOf(user.profile.accent)}
        continueHref="/tu-vung"
        continueLabel="Ôn cả hàng"
        empty="Chưa có thẻ để lướt."
        faces={faces}
        focus
        title="Một thẻ"
      />
    </div>
  );
}
