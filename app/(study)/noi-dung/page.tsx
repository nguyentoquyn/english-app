import Link from "next/link";
import { BackupBox } from "@/components/backup-box";
import { UserDrills } from "@/components/user-drills";
import { panelClass } from "@/components/ui";
import { TRACKS } from "@/content/types";
import { unitsForTrack } from "@/content/course";
import { ensureKeyId } from "@/lib/key-id";
import { accentOf, listUserItems } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Nội dung" };

export default async function ContentPage() {
  const user = await requireLearner();
  const mine = listUserItems(user.session.user.id);
  return (
    <div className="grid gap-4">
      <div>
        <h1 className="font-serif text-4xl">Nội dung</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Bài có sẵn nằm theo cây khóa học, bài học, rồi hoạt động. Thêm từ hoặc câu của bạn bằng CSV, JSON hoặc Excel mà không sửa mã nguồn. Tiến độ xuất ra một file JSON.
        </p>
      </div>
      <BackupBox keyId={ensureKeyId(user.session.user.id)} />
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Cây bài học</h2>
        <div className="mt-3 grid gap-4">
          {TRACKS.map((track) => {
            const units = unitsForTrack(track.id);
            return (
              <div key={track.id}>
                <h3 className="font-semibold">{track.title}</h3>
                <ul className="mt-2 grid gap-1 text-sm">
                  {units.map((unit) => (
                    <li key={`${track.id}-${unit.id}`}>
                      <Link className="flex min-h-11 items-center justify-between gap-3" href={`/bai/${unit.id}`}>
                        <span>
                          {unit.level} · {unit.titleVi}
                          <span className="text-muted"> · {unit.activities.length + unit.checkpoint.length} hoạt động</span>
                        </span>
                        <span className="text-ok">Có sẵn trên máy</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
      <section className="grid gap-2">
        <h2 className="font-serif text-2xl">Câu bạn đã nhập</h2>
        <UserDrills accent={accentOf(user.profile.accent)} activities={mine} />
      </section>
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Máy và bản cài</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Bạn có thể cài Wiuedu từ trình duyệt hoặc tải ứng dụng Android trong mục Cá nhân. Khi có mạng, hãy tải bài và âm thanh để học ngoại tuyến. Xuất bản sao lưu nếu bạn muốn giữ tiến độ trên máy.
        </p>
        <p className="mt-3 text-sm leading-6 text-muted">
          Phụ đề song ngữ, file đọc, tắm ngôn ngữ, kẹp từ, ôn lướt và dạng bài gốc đều mở trong app. Dạng bài không phải đề IELTS, TOEIC hay THPT chính thức. Trang ôn lướt ghim được ra màn hình chính, không phải widget khóa màn hình.
        </p>
      </section>
    </div>
  );
}
