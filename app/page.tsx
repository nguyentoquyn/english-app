import {AuthPanel} from "@/components/auth-panel";
import {Harbor} from "@/components/harbor";
import { QuickSample } from "@/components/quick-sample";
import Link from "next/link";

import { buttonClass, panelClass, quietClass } from "@/components/ui";
import { TRACKS } from "@/content/types";
import { currentSession } from "@/lib/session";

export const dynamic = "force-dynamic";

const tones = ["bg-foam", "bg-sky-soft", "bg-coral-soft", "bg-amber-soft", "bg-violet-soft"];

const moments = [
  { title: "Học một bài ngắn", body: "Vài phút cho từ, ngữ pháp và một hội thoại. Xong là dừng, không nhồi cả chương." },
  { title: "Ôn đúng lúc sắp quên", body: "Thẻ nhớ xếp bằng FSRS. Quên, Khó, Tốt, Dễ quyết định lần gặp lại." },
  { title: "Sửa đúng chỗ hay sai", body: "Câu sai vào sổ lỗi. Tiến độ gom theo thì, giới từ, âm cuối và từ vựng." },
];

const extras = [
  { title: "Phụ đề song ngữ", body: "Kho hội thoại gốc, hoặc link YouTube kèm dòng Anh–Việt. Bấm từ để lưu vào ôn." },
  { title: "Đọc bài của bạn", body: "PDF, EPUB hoặc một đoạn dán. Từ đã thuộc, đang ôn và từ mới được tô khác màu." },
  { title: "Tắm ngôn ngữ", body: "Nghe tiếng Anh, nghỉ 3 giây để nhẩm, rồi nghe nghĩa tiếng Việt." },
  { title: "Ôn lướt", body: "Một thẻ đến hạn, ghim được ra màn hình chính khi bạn chỉ có vài giây." },
];

const doors = [
  { href: "/vao-hoc?cach=thu", title: "Dùng thử không tài khoản", body: "Vào ngay, không cần email.", tone: "bg-sky-soft" },
  { href: "/vao-hoc?cach=dang-ky", title: "Đăng ký", body: "Giữ tiến độ bằng email.", tone: "bg-coral-soft" },
  { href: "/vao-hoc?cach=dang-nhap", title: "Đăng nhập", body: "Lấy lại sổ đang có.", tone: "bg-violet-soft" },
];

export default async function HomePage() {
  const session = await currentSession();
  const next = session ? "/hom-nay" : "/vao-hoc";
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-5 py-6">
      <header className="sticky top-0 z-20 flex items-center justify-between rounded-full border border-line/80 bg-card/80 px-3 py-2 backdrop-blur-md">
        <p className="px-2 font-serif text-2xl text-teal-deep">Wiuedu</p>
        <Link className={quietClass} href={next}>
          {session ? "Tiếp tục" : "Vào học"}
        </Link>
      </header>
      <main className="grid flex-1 gap-10 py-6">
        <section className="harbor landing-port">
          <Harbor/>
          <div className="port-copy">
            <small>WIUEDU　 /　 ENGLISH EVERY DAY</small>
            <h1>Hôm nay, mình<br/>nói tiếng Anh nhé?</h1>
            <p>Bắt đầu bằng một tình huống đời thường. Học miễn phí, không cần email hay bài kiểm tra đầu vào.</p>
            {session?<Link className="harbor-start" href="/hom-nay">Học tiếp →</Link>:<AuthPanel quick/>}
          </div>
        </section>
        <section className="grid items-center gap-6 md:grid-cols-2">
          <div><p className="eyebrow">THỬ NGAY · 1 PHÚT</p><h2 className="my-3 font-serif text-4xl">Thử trò chuyện một phút.</h2><p>Chọn câu trả lời để xem giải thích. Bạn có thể học tiếp bất cứ lúc nào.</p></div>
          <QuickSample href={next}/>
        </section>

        {session ? null : (
          <section className="grid gap-3 md:grid-cols-3">
            {doors.map((door) => (
              <Link key={door.href} href={door.href} className={`${panelClass} ${door.tone}`}>
                <h2 className="font-serif text-2xl">{door.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{door.body}</p>
              </Link>
            ))}
          </section>
        )}
        <section className="rise rise-3 grid gap-3 md:grid-cols-3">
          {moments.map((item, index) => (
            <article key={item.title} className={panelClass}>
              <p className="text-sm font-semibold text-teal">0{index + 1}</p>
              <h2 className="mt-2 font-serif text-2xl">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
            </article>
          ))}
        </section>
        <section className="grid gap-3">
          <h2 className="font-serif text-3xl">Chọn hướng học</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {TRACKS.map((track, index) => (
              <article key={track.id} className={panelClass}>
                <span className={`inline-flex h-2 w-10 rounded-full ${tones[index] ?? "bg-foam"}`} />
                <h2 className="mt-3 font-serif text-2xl">{track.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{track.desc}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="grid gap-3">
          <h2 className="font-serif text-3xl">Học qua video, sách và hội thoại</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {extras.map((item) => (
              <article key={item.title} className={panelClass}>
                <h2 className="font-serif text-2xl">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="panel-hero flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl">Bắt đầu bằng một phiên ngắn.</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
              Bạn có thể chuyển từ luyện giao tiếp sang phòng thi TOEIC 200 câu bất cứ lúc nào.
            </p>
          </div>
          <Link className={`${buttonClass} cta`} href={next}>
            {session ? "Vào hôm nay" : "Học thử"}
          </Link>
        </section>
      </main>
    </div>
  );
}
