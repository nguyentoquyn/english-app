import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";
import { kepReturn } from "@/lib/kep-return";

const OPEN = [
  /^\/lab\//,
  /^\/wiuedu\.apk\.sha256$/,
  /^\/(?:sw\.js|offline\.html|offline(?:-db|-grade|-fsrs|-skills|-recall|-audio|-tutor|-tutor-data|-order)?\.js)$/,
  /^\/$/,
  /^\/vao-hoc(?:\/|$)/,
  /^\/api\/auth(?:\/|$)/,
  // Biểu tượng, manifest và file cài được trình duyệt gọi khi chưa có phiên.
  // Nếu bị đẩy về cửa đăng nhập, máy nhận HTML thay vì file.
  /^\/manifest\.webmanifest$/,
  /^\/(?:icon|install-icon)$/,
  /^\/wiuedu\.apk$/,
];

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const headers = new Headers(request.headers);
  headers.set("x-pathname", path);
  const open = OPEN.some((pattern) => pattern.test(path));
  if (!open && !getSessionCookie(request)) {
    const url = new URL("/vao-hoc", process.env.WIU_DATABASE_DIR ? process.env.BETTER_AUTH_URL : request.url);
    const back = kepReturn(`${path}${request.nextUrl.search}`);
    if (back) url.searchParams.set("next", back);
    return NextResponse.redirect(url);
  }
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|apk)$).*)"],
};
