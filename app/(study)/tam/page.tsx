import { BathPlayer } from "@/components/bath-player";
import { accentOf, bathLines } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Tắm ngôn ngữ" };

export default async function BathPage() {
  const user = await requireLearner();
  const lines = bathLines(user.session.user.id, 12);
  return (
    <div className="grid gap-4">
      <div>
        <h1 className="font-serif text-4xl">Tắm ngôn ngữ</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Mỗi mục đọc tiếng Anh, nghỉ 3 giây để bạn nhẩm nghĩa, rồi đọc tiếng Việt. Nút phát trên màn hình khóa của trình duyệt có thể hiện khi tab còn mở. Nhiều điện thoại ngừng đọc khi tắt màn hình hoặc chuyển app. Đây là trang web, không phải phát nền của một file APK.
        </p>
      </div>
      <BathPlayer accent={accentOf(user.profile.accent)} items={lines} />
    </div>
  );
}
