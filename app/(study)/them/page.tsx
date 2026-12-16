import { StudyIcon } from "@/components/study-icon";
import { headers } from "next/headers";
import Link from "next/link";
import { AppearanceForm } from "@/components/appearance-form";
import { OnboardingForm } from "@/components/onboarding-form";
import { lanOrigins } from "@/lib/lan";
import { SignOutButton } from "@/components/sign-out";
import { panelClass } from "@/components/ui";
import { appearanceOf } from "@/lib/prefs";
import { accentOf, levelOf, parseTracks } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Thêm" };

const groups = [
  {
    title: "Học",
    note: "Vào đúng chỗ cần, không cần nhớ đường dẫn.",
    links: [
      ["/on-tap", "Ôn tập"],
      ["/ngu-phap", "Ngữ pháp"],
      ["/viet", "Viết"],
      ["/gia-su", "Gia sư"],
      ["/xep-lop", "Xếp lớp"],
    ],
  },
  {
    title: "Công cụ",
    note: "Dùng khi muốn luyện thêm. Không bắt buộc mỗi ngày.",
    links: [
      ["/tien-bo", "Tiến bộ"],
      ["/thi", "Thi thử"],
      ["/noi-dung", "Nội dung"],
      ["/phu-de", "Phụ đề"],
      ["/doc-rieng", "Đọc file"],
      ["/tam", "Tắm ngôn ngữ"],
      ["/kep", "Kẹp từ"],
      ["/luot", "Ôn lướt"],
      ["/luyen", "Dạng bài"],
      ["/bat-dau", "Tài khoản"],
    ],
  },
];

export default async function MorePage() {
  const user = await requireLearner();
  const look = appearanceOf(user.profile);
  const host = (await headers()).get("host") ?? "";
  const port = host.match(/:(\d+)$/)?.[1] ?? "3000";
  const origins = process.env.WIU_DATABASE_DIR ? [process.env.BETTER_AUTH_URL!] : lanOrigins(port);
  return (
    <div className="grid gap-4">
      <div>
        <h1 className="font-serif text-4xl">Cá nhân</h1>
        <p className="mt-2 text-sm leading-6 text-muted">Sửa tên, số phút, giọng và hướng học. Giao diện nằm ngay bên dưới.</p>
      </div>
      <OnboardingForm
        initial={{
          displayName: user.profile.displayName,
          dailyMinutes: user.profile.dailyMinutes,
          accent: accentOf(user.profile.accent),
          tracks: parseTracks(user.profile.tracks),
          level: levelOf(user.profile.level),
          done: true,
          placementScore: user.profile.placementScore,
        }}
      />
      <AppearanceForm dailyWords={look.dailyWords} fontSize={look.fontSize} showIpa={look.showIpa} theme={look.theme} />
      {groups.map((group) => (
        <section key={group.title} className="grid gap-2">
          <div>
            <h2 className="font-serif text-2xl">{group.title}</h2>
            <p className="mt-1 text-sm text-muted">{group.note}</p>
          </div>
          {group.links.map(([href, label]) => (
            <Link key={href} href={href} className={panelClass+" tool-entry"}>
              <StudyIcon href={href}/>{label}<StudyIcon name="arrow" size={18}/>
            </Link>
          ))}
        </section>
      ))}
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Điện thoại</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Android 0.11.0 · Bản thử nghiệm. Xuất bản sao lưu trong mục Nội dung trước khi cập nhật. Cài đè bản cũ, giữ nguyên dữ liệu ứng dụng. Hội thoại AI cần tải riêng khoảng 271 MB. Có thể tắt AI và luyện theo mẫu.
        </p>
        <p className="mt-3 rounded-2xl bg-foam p-4 text-sm leading-relaxed">Để đồng bộ Sổ luyện câu và lịch ôn, đăng nhập cùng tài khoản trong bản web trên Android qua HTTPS. Trong ứng dụng, chọn “Liên kết tiến độ web” rồi xác nhận hồ sơ. Địa chỉ HTTP trong mạng nội bộ chỉ dùng để mở web.</p>
        {origins.length ? (
          <ul className="mt-3 grid gap-1">
            {origins.map((origin) => (
              <li key={origin}>
                <code className="text-sm font-semibold">{origin}</code>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-muted">Máy này chưa có địa chỉ IPv4 nào khác localhost. Bật Wi-Fi rồi tải lại trang.</p>
        )}
        <a className="mt-3 inline-flex min-h-11 items-center font-semibold" href="/wiuedu.apk">
          Tải Wiuedu cho Android
        </a>
        <a className="ml-3 underline" href="/wiuedu.apk.sha256" download>Mã SHA-256</a>
        <p className="text-sm">Cài web từ menu trình duyệt trên HTTPS hoặc localhost. Mở Kho bài ngoại tuyến trước khi ngắt mạng.</p>
      </section>
      <SignOutButton />
    </div>
  );
}
