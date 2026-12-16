import Link from "next/link";
import { ShadowBox } from "@/components/shadow-box";
import { panelClass } from "@/components/ui";
import { ipaSymbols } from "@/content/ipa";
import { pronunciationUnits } from "@/content/units/pronunciation";
import type { Activity } from "@/content/types";
import { accentOf } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Nói" };

function sayOf(activity: Activity) {
  return activity.type === "speak" ? activity.say : "";
}

export default async function SpeakPage() {
  const user = await requireLearner();
  const lines = [...new Set(pronunciationUnits.flatMap((unit) => unit.activities.map(sayOf).filter(Boolean)))].slice(0, 12);
  return (
    <div className="grid gap-4">
      <div>
        <h1 className="font-serif text-4xl">Phát âm</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Bảng IPA để đối chiếu. Một số ký hiệu theo giọng Anh–Anh; giọng Mỹ thường dùng ɑ và oʊ. Phần nhại so transcript với câu mẫu. Đây không phải điểm âm vị.
        </p>
      </div>
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Nguyên âm</h2>
        <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {ipaSymbols
            .filter((symbol) => symbol.group === "vowel")
            .map((symbol) => (
              <li key={symbol.symbol} className="rounded-2xl bg-paper px-3 py-2 text-sm">
                <p className="ipa font-serif text-xl">{symbol.symbol}</p>
                <p>{symbol.example}</p>
                <p className="text-muted">{symbol.vi}</p>
              </li>
            ))}
        </ul>
      </section>
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Phụ âm</h2>
        <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {ipaSymbols
            .filter((symbol) => symbol.group === "consonant")
            .map((symbol) => (
              <li key={symbol.symbol} className="rounded-2xl bg-paper px-3 py-2 text-sm">
                <p className="ipa font-serif text-xl">{symbol.symbol}</p>
                <p>{symbol.example}</p>
                <p className="text-muted">{symbol.vi}</p>
              </li>
            ))}
        </ul>
      </section>
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Nghe chậm</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Mở một cặp rồi bấm Chậm. Giọng máy đọc cả câu, không tua từng giây.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link className="min-h-11 rounded-full border border-line px-4 py-2 text-sm font-semibold" href="/phu-de?clip=pair-ship">
            ship / sheep
          </Link>
          <Link className="min-h-11 rounded-full border border-line px-4 py-2 text-sm font-semibold" href="/phu-de?clip=pair-think">
            think / sink
          </Link>
          <Link className="min-h-11 rounded-full border border-line px-4 py-2 text-sm font-semibold" href="/phu-de?clip=pair-light">
            light / night
          </Link>
          <Link className="min-h-11 rounded-full border border-line px-4 py-2 text-sm font-semibold" href="/phu-de?clip=pair-map">
            map / mat
          </Link>
        </div>
      </section>
      <section className="grid gap-2">
        <h2 className="font-serif text-2xl">12 cặp dễ lệch</h2>
        {pronunciationUnits.map((unit) => (
          <Link key={unit.id} href={`/bai/${unit.id}`} className="rounded-2xl border border-line bg-card px-4 py-3 text-sm">
            <span className="font-semibold">{unit.titleVi}</span>
            <span className="mt-1 block text-muted">{unit.goal}</span>
          </Link>
        ))}
      </section>
      <ShadowBox accent={accentOf(user.profile.accent)} lines={lines} />
    </div>
  );
}
