import "server-only";

import { generateText } from "ai";
import { alignWords } from "@/content/grade";
import { findWord } from "@/content/lexicon";
import { allowAi, grok, hasAiKey, missingKeyMessage, rateLimitMessage } from "@/lib/ai";
import type { Gloss } from "@/lib/faces";

export type EssayFeedback = {
  summary: string;
  task: number;
  grammar: number;
  vocab: number;
  coherence: number;
  notes: string[];
  rewrite: string;
};

function readJson(text: string) {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    return JSON.parse(text.slice(start, end + 1)) as unknown;
  } catch {
    return null;
  }
}

function clampScore(value: unknown) {
  const number = Number(value);
  if (!Number.isFinite(number) || number <= 0) return 0;
  return Math.max(1, Math.min(9, Math.round(number)));
}

export async function coachSpeech(userId: string, target: string, heard: string) {
  const aligned = alignWords(target, heard);
  if (!hasAiKey()) return { aligned, comment: null as string | null, message: missingKeyMessage };
  if (!allowAi(userId)) return { aligned, comment: null, message: rateLimitMessage };
  try {
    const missed = aligned.marks.filter((mark) => !mark.ok).map((mark) => mark.word);
    const { text } = await generateText({
      model: grok(),
      temperature: 0.3,
      system:
        "Bạn là giáo viên phát âm cho người Việt. Chỉ dựa vào câu mẫu và transcript máy nghe được. Không chấm điểm âm vị, không bịa phổ âm. Viết 4–6 câu tiếng Việt về âm cuối, trọng âm từ, và lỗi hay gặp. Ngắn, cụ thể, không mở đầu bằng lời chào.",
      prompt: `Câu mẫu: ${target}\nMáy nghe được: ${heard || "(trống)"}\nTừ chưa khớp: ${missed.join(", ") || "không có"}`,
    });
    return { aligned, comment: text.trim(), message: null };
  } catch {
    return { aligned, comment: null, message: "Grok chưa trả lời được. Phần so transcript bên dưới vẫn dùng được." };
  }
}

export async function gradeEssay(userId: string, level: string, prompt: string, body: string) {
  if (!hasAiKey()) return { feedback: null as EssayFeedback | null, message: missingKeyMessage };
  if (!allowAi(userId)) return { feedback: null, message: rateLimitMessage };
  try {
    const { text } = await generateText({
      model: grok(),
      temperature: 0.2,
      system:
        "Bạn chấm bài viết tiếng Anh của người Việt. Trả về một JSON duy nhất, không markdown. Điểm từng tiêu chí từ 1 đến 9 là ước lượng để luyện, không phải điểm thi IELTS thật. summary và notes viết bằng tiếng Việt. rewrite là một đoạn tiếng Anh tự nhiên hơn, giữ ý của người viết.",
      prompt: `Trình độ khai báo: ${level}\nĐề: ${prompt}\nBài:\n${body}\n\nJSON dạng {"summary":"","task":0,"grammar":0,"vocab":0,"coherence":0,"notes":[""],"rewrite":""}`,
    });
    const parsed = readJson(text);
    if (!parsed || typeof parsed !== "object") {
      return {
        feedback: {
          summary: text.trim(),
          task: 0,
          grammar: 0,
          vocab: 0,
          coherence: 0,
          notes: [],
          rewrite: "",
        },
        message: null,
      };
    }
    const record = parsed as Record<string, unknown>;
    const notes = Array.isArray(record.notes) ? record.notes.map((note) => String(note)).slice(0, 6) : [];
    return {
      feedback: {
        summary: String(record.summary ?? ""),
        task: clampScore(record.task),
        grammar: clampScore(record.grammar),
        vocab: clampScore(record.vocab),
        coherence: clampScore(record.coherence),
        notes,
        rewrite: String(record.rewrite ?? ""),
      },
      message: null,
    };
  } catch {
    return { feedback: null, message: "Grok chưa chấm được bài này. Bài viết vẫn được lưu." };
  }
}

export async function explainUnknown(userId: string, query: string): Promise<{ gloss: Gloss | null; message: string | null }> {
  const known = findWord(query);
  if (known) {
    return {
      gloss: {
        wordKey: known.id,
        word: known.word,
        ipa: known.ipa,
        pos: known.pos,
        vi: known.vi,
        example: known.example,
      },
      message: null,
    };
  }
  if (!hasAiKey()) return { gloss: null, message: missingKeyMessage };
  if (!allowAi(userId)) return { gloss: null, message: rateLimitMessage };
  try {
    const { text } = await generateText({
      model: grok(),
      temperature: 0.2,
      system:
        "Tra một từ hoặc cụm tiếng Anh cho người Việt. Trả về một JSON duy nhất: {\"word\":\"\",\"ipa\":\"\",\"pos\":\"\",\"vi\":\"\",\"example\":\"\"}. vi là một nghĩa ngắn. example là một câu tiếng Anh đơn giản. Nếu không phải tiếng Anh, vi ghi rõ điều đó.",
      prompt: query.slice(0, 80),
    });
    const parsed = readJson(text);
    if (!parsed || typeof parsed !== "object") return { gloss: null, message: "Không đọc được nghĩa." };
    const record = parsed as Record<string, unknown>;
    const word = String(record.word ?? query).slice(0, 80);
    return {
      gloss: {
        wordKey: null,
        word,
        ipa: String(record.ipa ?? ""),
        pos: String(record.pos ?? ""),
        vi: String(record.vi ?? ""),
        example: String(record.example ?? ""),
      },
      message: null,
    };
  } catch {
    return { gloss: null, message: "Grok chưa tra được từ này." };
  }
}
