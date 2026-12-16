import type { Activity } from "../content/types";
import { getSqlite } from "../lib/db";
import { placement } from "../content/placement";
import { unitById } from "../content/course";
import { explainUnknown } from "../lib/ai-work";
import {
  answerActivity,
  applyPlacement,
  canOpenUnit,
  dashboard,
  listNotebook,
  passedIds,
  practiceLine,
  reviewWord,
  saveCustomWord,
  savePrefs,
  saveReading,
  saveWriting,
  submitCheckpoint,
} from "../lib/study";

const base = "http://127.0.0.1:3000";
const jar = new Map<string, string>();
const fails: string[] = [];

function check(name: string, ok: boolean, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) fails.push(`${name}${detail ? `: ${detail}` : ""}`);
}

function remember(response: Response) {
  const lines = typeof response.headers.getSetCookie === "function" ? response.headers.getSetCookie() : [];
  for (const line of lines) {
    const pair = line.split(";")[0] ?? "";
    const index = pair.indexOf("=");
    if (index > 0) jar.set(pair.slice(0, index).trim(), pair.slice(index + 1).trim());
  }
}

async function call(path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  if (jar.size) headers.set("cookie", [...jar.entries()].map(([key, value]) => `${key}=${value}`).join("; "));
  headers.set("origin", base);
  const response = await fetch(new URL(path, base), { ...init, headers, redirect: "manual" });
  remember(response);
  return response;
}

async function bodyOf(path: string) {
  const response = await call(path);
  const text = await response.text();
  return { status: response.status, location: response.headers.get("location") ?? "", text };
}

function correctResponse(activity: Activity) {
  if (activity.type === "choice" || activity.type === "listen") return String(activity.answer);
  if (activity.type === "fill") return activity.answers[0] ?? "";
  if (activity.type === "order") return activity.answer;
  if (activity.type === "match") return "complete";
  if (activity.type === "dictation" || activity.type === "speak") return activity.say;
  if (activity.type === "fix") return activity.answer;
  if (activity.type === "bool") return activity.answer ? "dung" : "sai";
  if (activity.type === "sort") return activity.lines.join(" ");
  return Array(activity.minWords).fill("word").join(" ");
}

async function waitForServer() {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch(base, { redirect: "manual" });
      if (response.status < 500) return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }
  throw new Error("Server không lên");
}

async function main() {
  await waitForServer();
  const landing = await bodyOf("/");
  check("trang giới thiệu", landing.status === 200 && landing.text.includes("Wiuedu Learning Platform") && landing.text.includes("Chậm, rõ"));

  const blocked = await bodyOf("/hom-nay");
  check("chưa đăng nhập thì về cửa", blocked.status >= 300 && blocked.status < 400 && blocked.location.includes("/vao-hoc"));

  const guest = await call("/api/auth/sign-in/anonymous", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{}",
  });
  check("tạo phiên khách", guest.ok, String(guest.status));
  const sessionResponse = await call("/api/auth/get-session");
  const session = (await sessionResponse.json()) as { user?: { id: string; isAnonymous?: boolean } };
  const userId = session.user?.id ?? "";
  check("có user khách", Boolean(userId));
  check("cờ khách", session.user?.isAnonymous === true);

  const early = await bodyOf("/hom-nay");
  check("học ngay khi chưa xếp lớp", early.status === 200 && early.text.includes("Hôm nay"), String(early.status));

  const start = await bodyOf("/bat-dau");
  check("trang bắt đầu", start.status === 200 && start.text.includes("Hướng học"), snippet(start.text));
  check("có menu mobile và desktop", start.text.includes("md:hidden") && start.text.includes("app-topnav"));

  savePrefs(userId, {
    displayName: "Lan",
    dailyMinutes: 15,
    accent: "us",
    tracks: ["foundation", "cefr", "ielts", "toeic", "pronunciation"],
    level: "A1",
    finish: true,
  });
  check("A1 chưa mở nhà", canOpenUnit("a1-home", "a1-hello", passedIds(userId)) === false);
  check("A1 chưa mở B2", canOpenUnit("b2-nuance", "a1-hello", passedIds(userId)) === false);

  const wrong = answerActivity(userId, "a1-hello-4", "1", 12);
  check("chấm câu sai", wrong.ok && wrong.correct === false && wrong.expected === "is");

  const unit = unitById.get("a1-hello");
  if (!unit) throw new Error("thiếu a1-hello");
  const answers = Object.fromEntries(unit.checkpoint.map((activity) => [activity.id, correctResponse(activity)]));
  const passed = submitCheckpoint(userId, "a1-hello", answers, 40);
  check("qua kiểm tra hello", passed.ok && passed.passed && passed.score >= 80, JSON.stringify(passed));
  check("mở bài nhà", canOpenUnit("a1-home", "a1-hello", passedIds(userId)));

  const home = await bodyOf("/hom-nay");
  check("hôm nay", home.status === 200 && home.text.includes("Trong nhà") && home.text.includes("She ___ a student"), snippet(home.text));
  const around = home.text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  check("nhắc chuỗi hoặc phút", around.includes("15 phút") && around.includes("Chuỗi 1 ngày"));

  const board = dashboard(userId);
  check("có XP và chuỗi", Boolean(board && board.xp > 0 && board.streak.studiedToday));
  check("bài tiếp là nhà", board?.next?.id === "a1-home");

  const rated = reviewWord(userId, "hello", 3);
  const custom = saveCustomWord(userId, { word: "street food", vi: "đồ ăn đường phố", example: "I like street food." });
  const ratedCustom = custom.ok ? reviewWord(userId, custom.wordKey, 4) : { ok: false as const };
  check("ôn thẻ sổ gốc và từ tự thêm", rated.ok && ratedCustom.ok);
  check("sổ có từ tự thêm", listNotebook(userId).some((item) => item.word === "street food"));

  const heard = practiceLine(userId, "dictation", "I am from Hue.", "I am from Hue", 15);
  check("chép chính tả", heard.ok && heard.correct);

  const pace = saveReading(userId, "read-market", 110, 40);
  check("lưu tốc độ đọc", pace.ok && pace.wpm === 110);
  const essay = saveWriting(userId, "write-breakfast", "I eat rice and drink tea at home every morning with my family.", null);
  check("lưu bài viết không cần AI", essay.ok && essay.words >= 5);

  const known = await explainUnknown(userId, "hello");
  const unknown = await explainUnknown(userId, "zzqxv");
  check("tra từ trong sổ", known.gloss?.word === "hello" && known.gloss.vi.length > 0);
  check("từ lạ có hướng dẫn miễn phí", (unknown.message ?? "").includes("Bản miễn phí"));

  const tutor = await call("/api/tutor", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ message: "Giải thích thì hiện tại" }),
  });
  const tutorBody = (await tutor.json()) as { message?: string };
  check("gia sư từ xa bị chặn", tutor.status === 503 && (tutorBody.message ?? "").includes("Bản miễn phí"), tutorBody.message);

  const pages: [string, string][] = [
    ["/lo-trinh", "Lộ trình"],
    ["/lo-trinh/ielts", "IELTS"],
    ["/lo-trinh/toeic", "TOEIC"],
    ["/lo-trinh/pronunciation", "Phát âm"],
    ["/lo-trinh/foundation", "Mất gốc"],
    ["/bai/a1-hello", "Chào hỏi"],
    ["/bai/a1-home", "Trong nhà"],
    ["/bai/b2-nuance", "Bài này mở khi"],
    ["/tu-vung", "Từ hôm nay"],
    ["/so-tu?q=hello", "xin chào"],
    ["/ngu-phap", "Ngữ pháp"],
    ["/ngu-phap/a1-be", "Công thức"],
    ["/nghe/a1-hello", "Lặp A–B"],
    ["/doc/read-market", "Tô sáng"],
    ["/noi", "Nhại câu"],
    ["/viet", "ước lượng"],
    ["/gia-su", "Ú trả lời"],
    ["/on-tap", "Ôn tập"],
    ["/tien-bo", "Một năm"],
    ["/thi", "Thi thử ngắn A1"],
    ["/noi-dung", "Cây bài học"],
    ["/xep-lop", "Xếp lớp"],
    ["/them", "Giao diện"],
    ["/phu-de", "Phụ đề"],
    ["/doc-rieng", "PDF"],
    ["/tam", "3 giây"],
    ["/kep", "Kẹp"],
    ["/luot", "Ôn lướt"],
    ["/luyen", "Không phải đề chính thức"],
  ];
  for (const [path, needle] of pages) {
    const page = await bodyOf(path);
    const hidden = path === "/bai/b2-nuance" && page.text.includes("Despite ___");
    check(path, page.status === 200 && page.text.includes(needle) && !hidden, hidden ? "lộ đáp án bài khóa" : snippet(page.text));
  }

  const placementAnswers = Object.fromEntries(placement.map((activity) => [activity.id, correctResponse(activity)]));
  const level = applyPlacement(userId, placementAnswers);
  check("xếp lớp đủ điểm lên C1", level.level === "C1" && level.correct === 24, `${level.correct} ${level.level}`);
  check("C1 mở bài B2", canOpenUnit("b2-nuance", level.startUnitId, passedIds(userId)));

  const email = `verify.${Date.now()}@example.com`;
  const signed = await call("/api/auth/sign-up/email", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, password: "testpass123", name: "Kiểm" }),
  });
  await signed.text();
  check("đăng ký khi đang khách", signed.ok, String(signed.status));
  const movedSession = (await (await call("/api/auth/get-session")).json()) as { user?: { id: string; isAnonymous?: boolean } };
  const movedId = movedSession.user?.id ?? "";
  check("hết khách", Boolean(movedId) && movedId !== userId && movedSession.user?.isAnonymous !== true);
  const moved = movedId ? dashboard(movedId) : null;
  check("tiến độ sang tài khoản mới", Boolean(moved && moved.xp > 0 && moved.passed.has("a1-hello")), String(moved?.xp ?? 0));
  removeUser(movedId);
  if (userId && userId !== movedId) removeUser(userId);

  if (fails.length) {
    console.log(`\n${fails.length} lỗi`);
    process.exit(1);
  }
  console.log("\nTất cả bước kiểm tra đều qua.");
}

function removeUser(id: string) {
  if (!id) return;
  getSqlite().prepare("DELETE FROM user WHERE id = ?").run(id);
}

function snippet(text: string) {
  return text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 160);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
