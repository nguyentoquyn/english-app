import { GuideChat } from "@/components/assistant";
import { LocalTutor } from "@/components/local-tutor";
import { getSqlite } from "@/lib/db";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Gia sư" };

export default async function TutorPage() {
  const user = await requireLearner();
  const rows = getSqlite().prepare(`
    SELECT prompt,userAnswer,expected,payload,timesWrong FROM mistake
    WHERE userId=? AND resolved=0 ORDER BY timesWrong DESC,updatedAt DESC LIMIT 5
  `).all(user.session.user.id) as {
    prompt: string; userAnswer: string; expected: string; payload: string; timesWrong: number;
  }[];
  const errors = rows.map(({ prompt,userAnswer,expected,payload,timesWrong }) => {
    let item;
    try { item = JSON.parse(payload); } catch { item = null; }
    const option = /^\d+$/.test(userAnswer) ? item?.options?.[Number(userAnswer)] : null;
    const answer = typeof option === "string" ? option : userAnswer;
    const sentence = prompt.includes("__") ? prompt.replace(/_{2,}/, () => answer) : answer;
    return { prompt,answer,expected,sentence,timesWrong,explain: String(item?.explain ?? "") };
  });
  return (
    <div className="grid gap-4">
      <LocalTutor errors={errors} />
      <GuideChat />
    </div>
  );
}
