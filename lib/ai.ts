import "server-only";

// Free-only build. Never initialize a remote model, even with inherited credentials.

export const missingKeyMessage =
  "Bản miễn phí dùng học liệu có sẵn. Bạn có thể hỏi Ú về từ vựng và bài học.";

export function hasAiKey() {
  return false;
}

export function grok(): never {
  throw new Error("Remote models disabled");
}

const hits = new Map<string, number[]>();

export function allowAi(userId: string) {
  const now = Date.now();
  const recent = (hits.get(userId) ?? []).filter((stamp) => now - stamp < 60 * 60 * 1000);
  if (recent.length >= 30) {
    hits.set(userId, recent);
    return false;
  }
  recent.push(now);
  hits.set(userId, recent);
  return true;
}

export const rateLimitMessage = "Bạn đã hỏi Grok hơi nhiều trong một giờ. Hãy học phần khác rồi quay lại.";
