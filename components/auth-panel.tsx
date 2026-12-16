"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { buttonClass, fieldClass, panelClass } from "@/components/ui";
import { authClient } from "@/lib/auth-client";

function explain(error: { message?: string } | null) {
  const text = error?.message?.toLowerCase() ?? "";
  if (!error) return "";
  if (text.includes("exist")) return "Email này đã có tài khoản. Hãy đăng nhập.";
  if (text.includes("password") || text.includes("short")) return "Mật khẩu cần ít nhất 8 ký tự.";
  if (text.includes("invalid")) return "Email hoặc mật khẩu chưa đúng.";
  return "Không vào được. Kiểm tra lại email và mật khẩu.";
}

function ring(on: boolean) {
  return on ? "ring-2 ring-teal" : "";
}

export function AuthPanel({ next = null, highlight = "guest", quick=false }: {quick?:boolean; next?: string | null; highlight?: "guest" | "in" | "up" }) {
  const router = useRouter();
  const [guestError, setGuestError] = useState("");
  const [guestPending, setGuestPending] = useState(false);

  async function guest() {
    setGuestPending(true);
    setGuestError("");
    try {
      const result = await authClient.signIn.anonymous();
      if (result.error) throw new Error();
    } catch {
      setGuestError("Chưa tạo được phiên khách. Thử lại.");
      return;
    } finally {
      setGuestPending(false);
    }
    router.replace(next ?? "/hom-nay");
    router.refresh();
  }

  if(quick)return <div><button className="harbor-start" disabled={guestPending} onClick={guest}>{guestPending?"Đang mở…":"Học ngay miễn phí →"}</button>{guestError&&<p role="alert">{guestError}</p>}</div>;
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <section className={`${panelClass} bg-sky-soft ${ring(highlight === "guest")}`} id="thu">
        <h2 className="font-serif text-2xl">Học ngay với hồ sơ khách</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Không cần email. Hãy tạo tài khoản trước khi đổi thiết bị hoặc xóa dữ liệu trình duyệt để giữ tiến độ.
        </p>
        <button className={`${buttonClass} mt-4`} disabled={guestPending} onClick={guest} type="button">
          {guestPending ? "Đang vào" : "Vào học ngay →"}
        </button>
        {guestError ? <p className="mt-3 text-sm text-warn">{guestError}</p> : null}
      </section>
      <EmailCard highlight={highlight === "up"} mode="up" next={next} />
      <EmailCard highlight={highlight === "in"} mode="in" next={next} />
    </div>
  );
}

function EmailCard({
  mode,
  next,
  highlight,
}: {
  mode: "in" | "up";
  next: string | null;
  highlight: boolean;
}) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const signup = mode === "up";

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    const result = signup
      ? await authClient.signUp.email({ email, password, name: name.trim() || "Bạn" })
      : await authClient.signIn.email({ email, password });
    setPending(false);
    if (result.error) {
      setError(explain(result.error));
      return;
    }
    router.push(next ?? "/hom-nay");
    router.refresh();
  }

  return (
    <section className={`${panelClass} ${signup ? "bg-coral-soft" : "bg-violet-soft"} ${ring(highlight)}`} id={signup ? "dang-ky" : "dang-nhap"}>
      <h2 className="font-serif text-2xl">{signup ? "Đăng ký" : "Đăng nhập"}</h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        {signup ? "Lưu thẻ từ, bài học và chuỗi ngày học của bạn." : "Nhập email bạn đã dùng để đăng ký Wiuedu."}
      </p>
      <form className="mt-4 grid gap-3" onSubmit={submit}>
        {signup ? (
          <label className="grid gap-1 text-sm">
            Tên
            <input className={fieldClass} autoComplete="name" onChange={(event) => setName(event.target.value)} value={name} />
          </label>
        ) : null}
        <label className="grid gap-1 text-sm">
          Email
          <input className={fieldClass} type="email" required autoComplete="email" onChange={(event) => setEmail(event.target.value)} value={email} />
        </label>
        <label className="grid gap-1 text-sm">
          Mật khẩu
          <input
            className={fieldClass}
            type="password"
            minLength={8}
            required
            autoComplete={signup ? "new-password" : "current-password"}
            onChange={(event) => setPassword(event.target.value)}
            value={password}
          />
        </label>
        <button className={buttonClass} disabled={pending} type="submit">
          {pending ? "Đang vào" : signup ? "Tạo và vào học" : "Đăng nhập"}
        </button>
      </form>
      {error ? <p className="mt-3 text-sm text-warn">{error}</p> : null}
    </section>
  );
}

export function AccountBox({ anonymous }: { anonymous: boolean }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  if (!anonymous) {
    return (
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Tài khoản</h2>
        <p className="mt-2 text-sm text-muted">Tiến độ đang gắn với email của bạn.</p>
      </section>
    );
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    const result = await authClient.signUp.email({ email, password, name: name.trim() || "Bạn" });
    setPending(false);
    if (result.error) {
      setError(explain(result.error));
      return;
    }
    router.push("/hom-nay");
    router.refresh();
  }

  return (
    <section className={panelClass}>
      <h2 className="font-serif text-2xl">Giữ tiến độ</h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Bạn đang học với hồ sơ khách. Hãy đăng ký ngay trong phiên này để giữ thẻ từ, bài học và chuỗi ngày học khi đổi thiết bị.
      </p>
      <form className="mt-4 grid gap-3" onSubmit={submit}>
        <input className={fieldClass} placeholder="Tên" onChange={(event) => setName(event.target.value)} value={name} />
        <input className={fieldClass} type="email" required placeholder="Email" onChange={(event) => setEmail(event.target.value)} value={email} />
        <input className={fieldClass} type="password" minLength={8} required placeholder="Mật khẩu, ít nhất 8 ký tự" onChange={(event) => setPassword(event.target.value)} value={password} />
        <button className={buttonClass} disabled={pending} type="submit">
          {pending ? "Đang tạo" : "Tạo tài khoản"}
        </button>
      </form>
      {error ? <p className="mt-3 text-sm text-warn">{error}</p> : null}
    </section>
  );
}
