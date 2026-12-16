import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ReadyCookie } from "@/components/ready-cookie";
import { Shell } from "@/components/shell";
import { ThemeSync } from "@/components/theme-sync";
import { appearanceOf } from "@/lib/prefs";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default async function StudyLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  if (!user) redirect("/vao-hoc");
  const path = (await headers()).get("x-pathname") ?? "";
  const look = appearanceOf(user.profile);
  return (
    <>
      <ReadyCookie ready={user.profile.onboardingDone} />
      <ThemeSync fontSize={look.fontSize} showIpa={look.showIpa} theme={look.theme} />
      <Shell owner={user.session.user.id} minutes={user.profile.dailyMinutes} name={user.profile.displayName} path={path} prefetch>
        {children}
      </Shell>
    </>
  );
}
