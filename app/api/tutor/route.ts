import { streamText } from "ai";
import { allowAi, grok, hasAiKey, missingKeyMessage, rateLimitMessage } from "@/lib/ai";
import { requireUser } from "@/lib/session";
import { addTutorMessage, recentMistakeLines, tutorHistory } from "@/lib/study";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const user = await requireUser();
  if (!user) return Response.json({ ok: false, error: "auth", message: "Hãy đăng nhập lại." }, { status: 401 });
  if (!hasAiKey()) {
    return Response.json({ ok: false, error: "missing_key", message: missingKeyMessage }, { status: 503 });
  }
  if (!allowAi(user.session.user.id)) {
    return Response.json({ ok: false, error: "rate", message: rateLimitMessage }, { status: 429 });
  }
  const body = (await request.json().catch(() => null)) as { message?: unknown } | null;
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!message || message.length > 2000) {
    return Response.json({ ok: false, error: "empty", message: "Nhập một câu, dưới 2000 ký tự." }, { status: 400 });
  }

  const userId = user.session.user.id;
  addTutorMessage(userId, "user", message);
  const history = tutorHistory(userId, 16);
  const mistakes = recentMistakeLines(userId);
  const accent = user.profile.accent === "uk" ? "Anh–Anh" : "Anh–Mỹ";
  const result = streamText({
    model: grok(),
    temperature: 0.4,
    system: [
      "Bạn là gia sư tiếng Anh cho người lớn Việt Nam.",
      `Trình độ khai báo: ${user.profile.level}. Giọng người học đang luyện: ${accent}.`,
      "Giải thích bằng tiếng Việt, ví dụ tiếng Anh ngắn. Nhớ lỗi gần đây và đừng lặp lại cả bài giảng nếu họ chỉ hỏi một câu.",
      "Một lượt trả lời dưới 180 từ. Kết bằng một câu hỏi ngắn để họ nói tiếp, trừ khi họ xin bài mẫu.",
      mistakes.length ? `Lỗi gần đây: ${mistakes.join(" | ")}` : "Chưa có lỗi nào được ghi.",
    ].join("\n"),
    messages: history
      .filter((item) => item.role === "user" || item.role === "assistant")
      .map((item) => ({ role: item.role as "user" | "assistant", content: item.content })),
    onFinish: ({ text }) => {
      if (text.trim()) addTutorMessage(userId, "assistant", text);
    },
  });
  return result.toTextStreamResponse();
}
