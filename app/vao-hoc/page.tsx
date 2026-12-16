import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthPanel } from "@/components/auth-panel";
import { Mascot } from "@/components/mascot";
import { kepReturn } from "@/lib/kep-return";
import { currentSession } from "@/lib/session";

export const dynamic = "force-dynamic";
export const metadata = { title: "Vào học" };

export default async function EnterPage({ searchParams }: { searchParams: Promise<{ next?: string; cach?: string }> }) {
  const { next, cach } = await searchParams;
  const back = kepReturn(next);
  const session = await currentSession();
  if (session) redirect(back ?? "/hom-nay");
  const highlight = cach === "dang-ky" ? "up" : cach === "dang-nhap" ? "in" : "guest";
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-4 py-10">
      <Link href="/" className="font-serif text-3xl text-teal-deep">
        Wiuedu
      </Link>
      <h1 className="mt-6 font-serif text-4xl">Vào học</h1>
      <div className="mt-4 max-w-xl">
        <Mascot line="Dùng thử thì không cần email. Muốn giữ bài thì đăng ký. Có tài khoản rồi thì đăng nhập." />
      </div>
      <div className="mt-6">
        <AuthPanel highlight={highlight} next={back} />
      </div>
    </div>
  );
}
