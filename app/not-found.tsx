import Link from "next/link";
import { buttonClass } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center px-5">
      <p className="font-serif text-5xl">Không thấy trang này</p>
      <p className="mt-3 text-sm leading-6 text-muted">Đường dẫn không còn, hoặc bài này chưa mở.</p>
      <Link href="/" className={`${buttonClass} mt-6 w-fit`}>
        Về trang chủ
      </Link>
    </div>
  );
}
