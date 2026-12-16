import { StudyIcon } from "@/components/study-icon";
import { panelClass } from "@/components/ui";
import { BADGES, SKILL_VI } from "@/lib/labels";
import { formatMinutes } from "@/lib/time";
import { dashboard, weaknessReport } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Tiến bộ" };

export default async function ProgressPage() {
  const user = await requireLearner();
  const data = dashboard(user.session.user.id);
  if (!data) return null;
  const peak = Math.max(60, ...data.days.map((day) => day.seconds));
  const earned = new Set(data.earned);
  const weak = weaknessReport(user.session.user.id);
  return (
    <div className="progress-view grid grid-cols-1 gap-4">
      <div>
        <h1 className="font-serif text-4xl">Tiến bộ</h1>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[["Hôm nay",data.minutesToday ? formatMinutes(data.minutesToday) : "0 phút"],["Chuỗi học",data.streak.count+" ngày"],["Kinh nghiệm",data.xp+" XP"],["Ôn dài hạn",data.remembered+" / "+data.totalCards+" thẻ"]].map(([label,value])=>
            <div key={label} className="day-panel"><p className="text-sm text-muted">{label}</p><strong className="mt-1 block text-xl text-teal-deep">{value}</strong></div>)}
        </div>
      </div>
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">14 ngày</h2>
        <div className="mt-4 flex h-32 items-end gap-1">
          {data.days.map((day) => (
            <div key={day.day} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1">
              <div className="w-full rounded-t-lg bg-teal" style={{ height: `${Math.max(3, Math.round((day.seconds / peak) * 76))}%` }} title={`${day.day}: ${day.seconds ? formatMinutes(day.seconds) : "0 phút"}`} />
              <span className="text-[10px] text-muted">{day.day.slice(8)}</span>
            </div>
          ))}
        </div>
      </section>
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Một năm</h2>
        <p className="mt-2 text-sm text-muted">Mỗi ô là một ngày. Ô đậm hơn là ngày học lâu hơn.</p>
        <div tabIndex={0} aria-label="Lịch học một năm, cuộn ngang để xem thêm" role="region" className="mt-4 grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto pb-2">
          {data.year.map((day, index) => (
            <div
              key={day.day || `empty-${index}`}
              className={`h-3 w-3 rounded-sm ${day.seconds <= 0 ? "bg-paper" : day.seconds < 300 ? "bg-foam" : day.seconds < 900 ? "bg-teal/70" : "bg-teal"}`}
              title={day.day ? `${day.day}: ${day.seconds ? formatMinutes(day.seconds) : "0 phút"}` : ""}
            />
          ))}
        </div>
      </section>
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Bản đồ điểm yếu</h2>
        <p className="mt-2 text-sm text-muted">Các câu đang mở trong sổ lỗi, gom theo nhóm.</p>
        {weak.length ? (
          <ul className="mt-3 grid gap-3 text-sm">
            {weak.map((group) => (
              <li key={group.id}>
                <p className="font-semibold">
                  {group.label} · {group.count}
                </p>
                <p className="text-muted">{group.sample}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-muted">Chưa có lỗi đang mở để gom nhóm.</p>
        )}
      </section>
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Từ đã thuộc</h2>
        <p className="mt-2 text-sm text-muted">Thẻ ở trạng thái ôn lâu, theo tuần và theo tháng.</p>
        <ul className="mt-3 grid gap-2 text-sm">
          {data.vocabWeeks.map((week) => (
            <li key={week.start} className="flex justify-between gap-3">
              <span>Tuần {week.label}</span>
              <span className="text-muted">{week.count}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-3 grid gap-2 text-sm">
          {data.vocabMonths.map((month) => (
            <li key={month.key} className="flex justify-between gap-3">
              <span>{month.label}</span>
              <span className="text-muted">{month.count}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className={panelClass}>
        <h2 className="font-serif text-2xl"><StudyIcon name="target"/> Độ chính xác</h2>
        <ul className="mt-3 grid gap-2 text-sm">
          {data.skills.map((skill) => (
            <li key={skill.skill} className="skill-line">
              <span>{SKILL_VI[skill.skill]}</span>
              <span className="text-muted">{skill.total ? `${Math.round((skill.correct / skill.total) * 100)}% · ${skill.correct}/${skill.total}` : "Chưa đủ dữ liệu"}</span>
              <progress aria-label={SKILL_VI[skill.skill]} className="track-meter" value={skill.correct} max={skill.total||1}/>
            </li>
          ))}
        </ul>
      </section>
      <section className={panelClass}>
        <h2 className="font-serif text-2xl"><StudyIcon name="medal"/> Huy hiệu</h2>
        <ul className="mt-3 grid gap-2 badge-shelf">
          {BADGES.map((badge) => (
            <li key={badge.id} className={`rounded-2xl px-3 py-2 text-sm ${earned.has(badge.id) ? "bg-foam" : "bg-paper text-muted"}`}>
              <p className="font-semibold"><StudyIcon name={earned.has(badge.id)?"medal":"target"} size={20}/> {badge.name}</p>
              <p>{badge.desc}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
