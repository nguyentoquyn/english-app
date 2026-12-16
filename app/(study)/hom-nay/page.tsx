import {Quests} from "@/components/quests";
import {SkyGame} from "@/components/sky-game";
import {PhraseSummary} from "@/components/phrase-lab";
import {DailyPostcard} from "@/components/daily-postcard";
import {RecallPanel} from "@/components/recall-panel";
import {recallTarget,recallStats} from "@/lib/recall";
import { ExamReminder } from "@/components/offline";
import { WeekActivity } from "@/components/week-activity";
import { DailySession } from "@/components/daily-session";
import { StudyIcon } from "@/components/study-icon";
import { getSqlite } from "@/lib/db";
import { unitById } from "@/content/course";
import { SKILL_VI } from "@/lib/labels";
import { canOpenUnit } from "@/lib/study";
import Link from "next/link";
import { FreezeButton } from "@/components/freeze-button";

import { shiftDay, studyDay, formatMinutes } from "@/lib/time";
import { requireLearner } from "@/lib/session";
import { dashboard } from "@/lib/study";

export const metadata = { title: "Hôm nay" };



export default async function TodayPage() {
  const user = await requireLearner();
  const data = dashboard(user.session.user.id);
  if (!data) return null;
  const owner=user.session.user.id;
  const test=recallTarget(owner);
  const goal = data.profile.dailyMinutes * 60;
  const ratio = Math.min(100, Math.floor((data.minutesToday / Math.max(goal, 1)) * 100));
  const cursors = getSqlite().prepare(
    "SELECT unitId,itemId FROM practice_cursor WHERE userId=? ORDER BY updated DESC,unitId"
  ).all(user.session.user.id) as {unitId:string;itemId:string}[];
  const unfinished = cursors.flatMap(cursor => {
    const lesson = unitById.get(cursor.unitId);
    if (!lesson || !canOpenUnit(lesson.id, user.profile.startUnitId, data.passed)) return [];
    const position = lesson.activities.findIndex(item => item.id === cursor.itemId);
    return position < 0 ? [] : [{ lesson, position }];
  });
  const unit = unfinished[0]?.lesson;
  const pos = unfinished[0]?.position ?? -1;
  const weak = data.skills.filter(s => s.total >= 10 && s.correct / s.total < 0.6).sort((a,b) => a.correct/a.total - b.correct/b.total)[0];
  const returning=data.studyDays.length>0 && data.studyDays.every(day=>day<shiftDay(studyDay(),-6));
  const remaining=returning?5:Math.max(5,Math.ceil((goal-data.minutesToday)/60));
  const wins=getSqlite().prepare(`SELECT
    count(distinct CASE WHEN seconds>0 OR correct IS NOT NULL THEN day END) days,
    count(distinct CASE WHEN skill IN ('recall','recall7') AND correct=1 THEN itemKey END) words,
    count(distinct CASE WHEN correct=1 THEN skill END) groupsDone
    FROM study_event WHERE userId=? AND day BETWEEN ? AND ?`).get(owner,shiftDay(studyDay(),-6),studyDay()) as {days:number;words:number;groupsDone:number};
  const challenges=[
    {label:"Ngày học",value:wins.days,target:3,url:"/lo-trinh"},
    {label:"Từ tự nhớ đúng",value:wins.words,target:5,url:"#recall"},
    {label:"Nhóm bài làm đúng",value:wins.groupsDone,target:3,url:"/kham-pha"}
  ];
  const week = data.days.slice(-7);
  const activities = [
    ["/tu-vung","Từ vựng",data.dueCount ? data.dueCount+" thẻ đến hạn" : "Học từ mới"],
    ["/on-tap?mode=errors","Sửa câu sai",data.mistakes.length ? data.mistakes.length+" câu trong lượt" : "Đã ôn hết"],
    ...(weak ? [["/luyen?skill="+weak.skill,"Củng cố "+SKILL_VI[weak.skill],`Đúng ${weak.correct}/${weak.total} lượt`]] : []),
    ...(data.next && !unfinished.some(row=>row.lesson.id===data.next?.id) ? [["/bai/"+data.next.id,data.next.titleVi,"Bài trong lộ trình"]] : []),
    ["/so-tu","Sổ từ","Xem từ đã lưu"],
  ];
  return <div className="day-view">
    <header className="day-heading">
      <div><p className="eyebrow">Hôm nay · {data.level}</p>
        <h1>{data.profile.displayName==="Bạn"?"Chào bạn!":"Chào "+data.profile.displayName+"!"}</h1></div>
      <Link href="/tien-bo" className="day-streak"><StudyIcon name="flame"/> {data.streak.count} ngày</Link>
    </header>
    <ExamReminder owner={user.session.user.id}/>
    <DailyPostcard day={studyDay()} uk={user.profile.accent==="uk"}/>
    {!user.profile.onboardingDone&&<div className="port-welcome">
      <span>Bắt đầu ở {data.level} · {data.profile.dailyMinutes} phút mỗi ngày</span>
      <Link href="/bat-dau">Tự chọn mức và mục tiêu →</Link>
    </div>}
    <div className="day-layout">
      <div className="grid content-start gap-6">
        <RecallPanel key={owner+test?.wordKey+test?.lastReview} owner={owner} stats={recallStats(owner)} item={test?{wordKey:test.wordKey,probe:test.probe,gap:test.gap,lastReview:test.lastReview}:null}/>
        <DailySession key={user.session.user.id} owner={user.session.user.id} goal={remaining} input={{
          due:Math.min(data.dueCount,data.cards.length),errors:data.mistakes.length,
          resume:unit?{url:"/bai/"+unit.id+"#luyen",title:unit.titleVi,hint:"Tiếp tục câu "+(pos+1)+" / "+unit.activities.length}:undefined,
          lesson:data.next&&data.next.id!==unit?.id?{url:"/bai/"+data.next.id,title:data.next.titleVi,hint:data.next.goal}:undefined,
          weak:weak?{url:"/luyen?skill="+weak.skill,title:"Củng cố "+SKILL_VI[weak.skill],hint:"Bạn đã đúng "+weak.correct+"/"+weak.total+" lượt. Thử thêm vài câu."}:undefined
        }}/>
        <nav className="skill-dock" aria-label="Luyện theo kỹ năng">
          {[["/nghe","Nghe"],["/noi","Nói"],["/doc","Đọc"],["/viet","Viết"]].map(([url,label])=>
            <Link key={url} href={url}><StudyIcon href={url} size={24}/>{label}</Link>)}
        </nav>
        <Quests owner={owner} day={studyDay()}/>
        <SkyGame day={studyDay()} owner={owner}/>
        {unfinished.length>1 && <section className="day-panel">
          <h2><StudyIcon name="book"/>Bài khác đang học</h2>
          {unfinished.slice(1).map(({lesson,position})=>
            <Link key={lesson.id} className="activity-line" href={`/bai/${lesson.id}#luyen`}>
              <span className="activity-number"><StudyIcon name="play"/></span>
              <span><strong>{lesson.titleVi}</strong><small>Câu {position+1} / {lesson.activities.length}</small>
                <progress aria-label={lesson.titleVi} className="track-meter" value={position} max={lesson.activities.length}/>
              </span>
              <StudyIcon name="arrow"/>
            </Link>)}
        </section>}
        <section className="day-panel">
          <h2><StudyIcon name="compass"/>Chọn hoạt động</h2>
          {activities.map(([url,title,info])=><Link key={url} href={url} className="activity-line">
            <span className="activity-number" aria-hidden><StudyIcon href={url} size={26}/></span>
            <span><strong>{title}</strong><small>{info}</small></span><StudyIcon name="arrow"/>
          </Link>)}
        </section>
      </div>
      <aside className="grid content-start gap-5">
        <section className="day-panel">
          <h2><StudyIcon name="target"/>Mục tiêu ngày</h2>
          <div className="flex flex-wrap items-center gap-4">
            <div className="goal-ring" style={{background:`conic-gradient(var(--color-teal) ${ratio}%, var(--color-foam) 0)`}}><span>{ratio}%</span></div>
            <div><strong>{ratio===100?"Đã đạt mục tiêu!":data.minutesToday ? formatMinutes(data.minutesToday) : "0 phút"}</strong>
            <p className="text-sm text-muted">Mục tiêu {data.profile.dailyMinutes} phút</p></div>
          </div>
          {data.canFreeze && <FreezeButton left={data.appearance.streakFreezes}/>}
          <WeekActivity days={week} goal={goal}/>
          <Link href="/tien-bo" className="day-more">Xem tiến bộ <StudyIcon name="arrow" size={18}/></Link>
        </section>
        <PhraseSummary owner={user.session.user.id}/>
        <section className="day-panel weekly-challenges">
          <h2><StudyIcon name="medal"/>Thử thách 7 ngày gần nhất</h2>
          {challenges.map(c=><Link key={c.label} href={c.url==="#recall"&&!test?"/tu-vung":c.url} className="block py-2">
            <span className="flex flex-wrap justify-between gap-1"><span>{c.value>=c.target?"✓ ":""}{c.label}</span><strong>{c.value}/{c.target}</strong></span>
            <progress className="track-meter" aria-label={c.label} value={Math.min(c.target,c.value)} max={c.target}/>
          </Link>)}
          <p className="text-sm text-muted">{challenges.every(c=>c.value>=c.target)?"Bạn đã hoàn thành cả ba thử thách!":"Học theo nhịp của bạn. Mỗi từ đúng chỉ tính một lần."}</p>
        </section>
        <section className="day-panel">
          <h2><StudyIcon name="bolt"/>Luyện thêm</h2>
          {[["/phu-de","Phụ đề song ngữ"],["/tam","Tắm ngôn ngữ"],["/doc-rieng","Đọc tài liệu"],["/kham-pha","Tất cả công cụ"]].map(([url,label])=><Link key={url} href={url} className="study-row"><StudyIcon href={url}/>{label}<StudyIcon name="arrow" size={17}/></Link>)}
        </section>
      </aside>
    </div>
  </div>;
}
