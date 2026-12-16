import { AccountBox } from "@/components/auth-panel";
import { AppearanceForm } from "@/components/appearance-form";
import { Mascot } from "@/components/mascot";
import { OnboardingForm } from "@/components/onboarding-form";
import { panelClass } from "@/components/ui";
import { appearanceOf } from "@/lib/prefs";
import { accentOf, levelOf, parseTracks } from "@/lib/study";
import { isGuestUser, requireLearner } from "@/lib/session";

export const metadata = { title: "Bắt đầu" };

export default async function StartPage() {
  const user = await requireLearner();
  const look = appearanceOf(user.profile);
  const extras = (
    <>
      <AppearanceForm dailyWords={look.dailyWords} fontSize={look.fontSize} showIpa={look.showIpa} theme={look.theme} />
      <AccountBox anonymous={isGuestUser(user.session.user)} />
    </>
  );
  return (
    <div className="grid gap-4">
      {user.profile.onboardingDone ? null : (
        <section className={panelClass}>
          <Mascot line="Bạn tự chọn mức học hoặc làm bài xếp lớp nếu muốn." />
        </section>
      )}
      <OnboardingForm
        initial={{
          displayName: user.profile.displayName,
          dailyMinutes: user.profile.dailyMinutes,
          accent: accentOf(user.profile.accent),
          tracks: parseTracks(user.profile.tracks),
          level: levelOf(user.profile.level),
          done: user.profile.onboardingDone,
          placementScore: user.profile.placementScore,
        }}
      />
      {user.profile.onboardingDone ? (
        extras
      ) : (
        <details className={panelClass}>
          <summary className="min-h-11 cursor-pointer text-base font-semibold">Tùy chọn, làm sau</summary>
          <div className="mt-4 grid gap-4">{extras}</div>
        </details>
      )}
    </div>
  );
}
