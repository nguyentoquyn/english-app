import { activityById } from "@/content/index";
import type { Activity } from "@/content/types";
import { getSqlite } from "@/lib/db";
import {
  addMark,
  dashboard,
  exportBundle,
  getProfile,
  importBundle,
  importWordRows,
  listMarks,
  listNotebook,
  protectStreak,
  saveAppearance,
  submitMock,
} from "@/lib/study";
import { previousDay, studyDay } from "@/lib/time";

const userId = `check-${Date.now()}`;
const now = Date.now();
const sqlite = getSqlite();

function correct(activity: Activity) {
  if (activity.type === "choice" || activity.type === "listen") return String(activity.answer);
  if (activity.type === "fill") return activity.answers[0] ?? "";
  if (activity.type === "order" || activity.type === "fix") return activity.answer;
  if (activity.type === "match") return "complete";
  if (activity.type === "bool") return activity.answer ? "dung" : "sai";
  if (activity.type === "sort") return activity.lines.join(" ");
  if (activity.type === "dictation" || activity.type === "speak") return activity.say;
  return "word ".repeat(activity.minWords);
}

try {
  sqlite
    .prepare(
      `INSERT INTO user (id, name, email, emailVerified, createdAt, updatedAt) VALUES (?, 'Kiểm', ?, 0, ?, ?)`,
    )
    .run(userId, `${userId}@example.com`, now, now);
  sqlite
    .prepare(
      `INSERT INTO profile (userId, displayName, level, dailyMinutes, accent, tracks, onboardingDone, placementDone, updatedAt)
       VALUES (?, 'Kiểm', 'A1', 15, 'us', '["foundation"]', 1, 0, ?)`,
    )
    .run(userId, now);

  const saved = importWordRows(userId, [{ word: "hello", vi: "" }, { word: "tu-rieng", vi: "từ riêng", ipa: "tu" }]);
  if (saved !== 2) throw new Error(`Nhập từ: ${saved}`);
  const book = listNotebook(userId);
  const hello = book.find((item) => item.word === "hello");
  const custom = book.find((item) => item.word === "tu-rieng");
  if (!hello || hello.state !== 0 || !custom) throw new Error("Sổ từ chưa có trạng thái Mới");

  if (!saveAppearance(userId, { theme: "dark", fontSize: "lg", showIpa: false, dailyWords: 12 }).ok) {
    throw new Error("Chưa lưu giao diện");
  }
  const profile = getProfile(userId);
  if (profile?.theme !== "dark" || profile.fontSize !== "lg" || profile.showIpa || profile.dailyWords !== 12) {
    throw new Error("Giao diện không khớp");
  }

  const marked = addMark(userId, "read-market", "highlight", "market", "");
  if (!marked.ok) throw new Error("Chưa tô sáng");
  if (!listMarks(userId, "read-market").some((mark) => mark.quote === "market")) throw new Error("Không thấy đoạn tô");

  const paperIds = ["a1-hello-4", "fix-be-1", "bool-morning", "sort-greet"];
  const answers: Record<string, string> = {};
  for (const id of paperIds) {
    const activity = activityById.get(id);
    if (!activity) throw new Error(`Thiếu ${id}`);
    answers[id] = correct(activity);
  }
  const mock = submitMock(userId, "mock-a1", answers, 30);
  if (!mock.ok || mock.correct < 4) throw new Error(`Thi thử: ${JSON.stringify(mock)}`);

  const before = previousDay(previousDay(studyDay()));
  sqlite
    .prepare(
      `INSERT INTO study_event (id, userId, day, skill, itemKey, correct, xp, seconds, createdAt) VALUES (?, ?, ?, 'vocab', 'hello', 1, 5, 20, ?)`,
    )
    .run(`${userId}-day`, userId, before, now);
  const frozen = protectStreak(userId);
  if (!frozen.ok || frozen.count < 1) throw new Error(`Bảo vệ chuỗi: ${JSON.stringify(frozen)}`);
  const home = dashboard(userId);
  if (!home || home.appearance.theme !== "dark" || home.year.length !== 53 * 7) throw new Error("Bảng thống kê chưa đủ");

  const bundle = exportBundle(userId);
  if (bundle.kind !== "ranh-backup" || bundle.notebook.length < 2) throw new Error("Sao lưu thiếu sổ từ");
  const again = importBundle(userId, bundle, bundle.keyId);
  if (!again.ok) throw new Error(again.message);

  console.log("study ok", { mock: mock.score, streak: frozen.count, words: home.wordsToday });
} finally {
  sqlite.prepare(`DELETE FROM user WHERE id = ?`).run(userId);
}
