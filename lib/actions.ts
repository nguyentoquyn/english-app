"use server";

import { revalidatePath } from "next/cache";
import { savePractice } from "@/lib/practice-state";
import { getSqlite } from "@/lib/db";
import { unitById } from "@/content/course";
import { cookies } from "next/headers";
import { READY_COOKIE, readyCookieOptions } from "@/lib/ready-cookie";
import { recallTarget } from "./recall";
import { normalizeAnswer,countWords } from "@/content/grade";
import { promptById } from "@/content/prompts";
import { coachSpeech, explainUnknown, gradeEssay } from "@/lib/ai-work";
import type { ReviewGrade } from "@/lib/fsrs";
import { requireUser } from "@/lib/session";
import { parseCues, youtubeId } from "@/lib/cues";
import { htmlToText, textFromEpub, textFromPdf, textFromUrl } from "@/lib/extract";
import { parseCsv, readXlsx, recordsFrom } from "@/lib/tabular";
import {
  addLexiconWord,
  addMark,
  answerActivity,
  applyPlacement,
  exportBundle,
  gradeImported,
  importBundle,
  importQuestionValues,
  importTable,
  importWordRows,
  missingKeywords,
  pinCueWord,
  removeDoc,
  removeSubtitleSet,
  saveDoc,
  saveSubtitleSet,
  practiceLine,
  protectStreak,
  removeMark,
  removeNotebook,
  reviewWord,
  saveAppearance,
  saveCustomWord,
  savePrefs,
  saveReading,
  saveWriting,
  submitCheckpoint,
  submitMock,
} from "@/lib/study";

function refresh() {
  revalidatePath("/", "layout");
}

async function learner() {
  return requireUser();
}

function asGrade(value: number): ReviewGrade | null {
  if (value === 1 || value === 2 || value === 3 || value === 4) return value;
  return null;
}

export async function recordAnswer(activityId: string, response: string, seconds: number, lesson?: string) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const result = answerActivity(user.session.user.id, activityId, response, seconds);
  if (!result.ok) return { ok: false as const, message: "Không thấy câu này." };
  const unit = lesson && unitById.get(lesson);
  if (unit) {
    const index = unit.activities.findIndex(a => a.id === activityId);
    if (index >= 0) {
      savePractice(getSqlite(), user.session.user.id, unit.id, unit.activities.map(item=>item.id),
        index+1, {[activityId]:response.slice(0,2000)}, -1, true);
    }
  }
  refresh();
  return result;
}

export async function finishCheckpoint(unitId: string, answers: Record<string, string>, seconds: number) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const result = submitCheckpoint(user.session.user.id, unitId, answers, seconds);
  if (!result.ok) return { ok: false as const, message: "Không thấy bài này." };
  refresh();
  return result;
}

export async function rateWord(wordKey: string, grade: number) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const parsed = asGrade(grade);
  if (!parsed) return { ok: false as const, message: "Chọn mức nhớ." };
  const result = reviewWord(user.session.user.id, wordKey, parsed);
  if (!result.ok) return { ok: false as const, message: "Không thấy thẻ này." };
  refresh();
  return { ok: true as const };
}

export async function saveSettings(input: {
  displayName: string;
  dailyMinutes: number;
  accent: string;
  tracks: string[];
  level?: string;
  finish: boolean;
}) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const result = savePrefs(user.session.user.id, input);
  if (!result.ok) return { ok: false as const, message: "Chưa lưu được hồ sơ." };
  if (input.finish) {
    const jar = await cookies();
    jar.set(READY_COOKIE, "1", readyCookieOptions);
  }
  refresh();
  return { ok: true as const };
}

export async function finishPlacement(answers: Record<string, string>) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const result = applyPlacement(user.session.user.id, answers);
  refresh();
  return result;
}

export async function practiceDictation(say: string, heard: string, seconds: number) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const result = practiceLine(user.session.user.id, "dictation", say, heard, seconds);
  if (!result.ok) return { ok: false as const, message: "Chưa có câu để chép." };
  refresh();
  return result;
}

export async function practiceSpeech(say: string, heard: string, seconds: number) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const result = practiceLine(user.session.user.id, "speak", say, heard, seconds);
  if (!result.ok) return { ok: false as const, message: "Chưa có câu để đọc." };
  refresh();
  return result;
}

export async function coachSpeaking(target: string, heard: string) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại.", comment: null as string | null };
  const result = await coachSpeech(user.session.user.id, target.slice(0, 400), heard.slice(0, 2000));
  return { ok: true as const, comment: result.comment, message: result.message, marks: result.aligned.marks, score: result.aligned.score };
}

export async function submitEssay(promptId: string, body: string) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const prompt = promptById.get(promptId);
  if (!prompt) return { ok: false as const, message: "Không thấy đề." };
  const text = body.trim();
  if (countWords(text) < 5) return { ok: false as const, message: "Viết thêm vài từ rồi hãy nộp." };
  const graded = await gradeEssay(user.session.user.id, user.profile.level, prompt.prompt, text);
  const saved = saveWriting(
    user.session.user.id,
    promptId,
    text,
    graded.feedback ? JSON.stringify(graded.feedback) : null,
  );
  if (!saved.ok) return { ok: false as const, message: "Không lưu được bài." };
  refresh();
  const missing = missingKeywords(promptId, text);
  const keywordNote = missing.length ? ` Còn thiếu từ khóa: ${missing.join(", ")}.` : " Đã dùng đủ từ khóa gợi ý.";
  return {
    ok: true as const,
    words: saved.words,
    minWords: prompt.minWords,
    feedback: graded.feedback,
    message: `${graded.message ?? `Đã lưu ${saved.words} từ.`}${keywordNote}`,
  };
}

export async function lookupWord(query: string) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại.", gloss: null };
  const result = await explainUnknown(user.session.user.id, query.slice(0, 80));
  if (!result.gloss) return { ok: false as const, message: result.message ?? "Không tra được.", gloss: null };
  return { ok: true as const, gloss: result.gloss, message: result.message };
}

export async function keepWord(wordKey: string) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const result = addLexiconWord(user.session.user.id, wordKey);
  if (!result.ok) return { ok: false as const, message: "Từ này không có trong sổ gốc." };
  refresh();
  return { ok: true as const, wordKey: result.wordKey };
}

export async function keepCustom(input: { word: string; vi: string; ipa?: string; example?: string; pos?: string }) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const result = saveCustomWord(user.session.user.id, input);
  if (!result.ok) return { ok: false as const, message: "Chưa lưu được từ." };
  refresh();
  return { ok: true as const, wordKey: result.wordKey };
}

export async function dropWord(wordKey: string) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  removeNotebook(user.session.user.id, wordKey);
  refresh();
  return { ok: true as const };
}

export async function savePace(passageId: string, wpm: number, seconds: number) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const result = saveReading(user.session.user.id, passageId, wpm, seconds);
  if (!result.ok) return { ok: false as const, message: "Không thấy bài đọc." };
  refresh();
  return result;
}

export async function saveLook(input: { theme: string; fontSize: string; showIpa: boolean; dailyWords: number }) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const result = saveAppearance(user.session.user.id, input);
  if (!result.ok) return { ok: false as const, message: "Chưa lưu được tùy chọn." };
  refresh();
  return { ok: true as const };
}

export async function protectYesterday() {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const result = protectStreak(user.session.user.id);
  if (result.ok) refresh();
  return result;
}

export async function keepMark(passageId: string, kind: string, quote: string, body: string) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const result = addMark(user.session.user.id, passageId, kind, quote, body);
  if (!result.ok) return { ok: false as const, message: "Chưa lưu được đoạn này." };
  refresh();
  return result;
}

export async function dropMark(id: string) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  removeMark(user.session.user.id, id);
  refresh();
  return { ok: true as const };
}

export async function finishMock(paperId: string, answers: Record<string, string>, seconds: number) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const result = submitMock(user.session.user.id, paperId, answers, seconds);
  if (!result.ok) return { ok: false as const, message: "Không thấy đề thi này." };
  refresh();
  return result;
}

export async function gradeMine(itemId: string, response: string) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const result = gradeImported(user.session.user.id, itemId, response);
  if (!result.ok) return { ok: false as const, message: "Không thấy câu này." };
  refresh();
  return result;
}

export async function downloadProgress() {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  return { ok: true as const, bundle: exportBundle(user.session.user.id) };
}

export async function uploadStudyFile(input: { filename: string; text?: string; base64?: string; keyId?: string }) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const name = input.filename.toLowerCase();
  try {
    if (input.base64) {
      const binary = Buffer.from(input.base64, "base64");
      if (binary.length > 2_000_000) return { ok: false as const, message: "File lớn hơn 2 MB." };
      const rows = recordsFrom(readXlsx(new Uint8Array(binary)));
      const result = importTable(user.session.user.id, rows);
      if (result.ok) refresh();
      return result;
    }
    const text = (input.text ?? "").slice(0, 2_000_000);
    const trimmed = text.trim();
    if (!trimmed) return { ok: false as const, message: "File trống." };
    if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
      const parsed = JSON.parse(trimmed) as unknown;
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed) && (parsed as { kind?: string }).kind === "ranh-backup") {
        const result = importBundle(user.session.user.id, parsed, input.keyId ?? "");
        if (result.ok) refresh();
        return result;
      }
      const list = Array.isArray(parsed)
        ? parsed
        : parsed && typeof parsed === "object" && Array.isArray((parsed as { questions?: unknown }).questions)
          ? (parsed as { questions: unknown[] }).questions
          : parsed && typeof parsed === "object" && Array.isArray((parsed as { words?: unknown }).words)
            ? (parsed as { words: Record<string, string>[] }).words
            : [];
      if (!list.length) return { ok: false as const, message: "JSON cần là mảng từ, mảng câu, hoặc bản sao lưu." };
      const questionLike = list.some((item) => item && typeof item === "object" && "type" in (item as object));
      if (questionLike) {
        const saved = importQuestionValues(user.session.user.id, list);
        if (!saved) return { ok: false as const, message: "Không đọc được câu nào. Mỗi câu cần type, prompt và đáp án." };
        refresh();
        return { ok: true as const, message: `Đã thêm ${saved} câu vào ngân hàng của bạn.` };
      }
      const saved = importWordRows(
        user.session.user.id,
        list.map((item) => {
          const row = item as Record<string, unknown>;
          return {
            word: String(row.word ?? ""),
            ipa: String(row.ipa ?? ""),
            pos: String(row.pos ?? ""),
            vi: String(row.vi ?? ""),
            example: String(row.example ?? ""),
          };
        }),
      );
      if (!saved) return { ok: false as const, message: "Không thấy từ nào trong file." };
      refresh();
      return { ok: true as const, message: `Đã lưu ${saved} từ vào sổ.` };
    }
    if (name.endsWith(".xlsx")) return { ok: false as const, message: "File Excel cần được gửi dạng bảng. Hãy chọn lại file .xlsx." };
    const result = importTable(user.session.user.id, recordsFrom(parseCsv(text)));
    if (result.ok) refresh();
    return result;
  } catch {
    return { ok: false as const, message: "Không đọc được file. Dùng CSV, JSON hoặc Excel đơn giản." };
  }
}

export async function pinClip(input: {
  word: string;
  vi?: string;
  ipa?: string;
  pos?: string;
  sentence?: string;
  kind?: string;
  ref?: string;
  startMs?: number;
  endMs?: number;
}) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const saved = pinCueWord(user.session.user.id, {
    word: input.word,
    vi: input.vi ?? "",
    ipa: input.ipa,
    pos: input.pos,
    sentence: input.sentence ?? "",
    kind: input.kind ?? "speech",
    ref: input.ref ?? "",
    startMs: input.startMs ?? 0,
    endMs: input.endMs ?? 0,
  });
  if (!saved.ok) return { ok: false as const, message: "Chưa lưu được từ." };
  return { ok: true as const, message: "Đã đưa vào hàng ôn." };
}

export async function saveCues(input: { title: string; youtubeUrl: string; cuesText: string }) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  const id = youtubeId(input.youtubeUrl);
  const cues = parseCues(input.cuesText);
  if (!id && !cues.length) return { ok: false as const, message: "Cần link YouTube hoặc ít nhất một dòng phụ đề." };
  const saved = saveSubtitleSet(user.session.user.id, {
    title: input.title || "Phụ đề",
    youtubeId: id ?? "",
    cues,
  });
  if (!saved.ok) return { ok: false as const, message: "Chưa lưu được phụ đề." };
  return { ok: true as const, id: saved.id };
}

export async function dropCueSet(id: string) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  removeSubtitleSet(user.session.user.id, id);
  refresh();
  return { ok: true as const };
}

export async function importReading(input: { title?: string; kind: string; url?: string; text?: string; name?: string; data?: string }) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  try {
    if (input.kind === "url") {
      const loaded = await textFromUrl(input.url ?? "");
      if (!loaded.ok) return loaded;
      const saved = saveDoc(user.session.user.id, { title: loaded.title, kind: "url", source: loaded.source, body: loaded.body });
      if (!saved.ok) return { ok: false as const, message: "Bài quá ngắn." };
      refresh();
      return { ok: true as const, id: saved.id };
    }
    if (input.kind === "paste") {
      const body = htmlToText(input.text ?? "");
      const saved = saveDoc(user.session.user.id, { title: input.title || "Đoạn đã dán", kind: "paste", source: "", body });
      if (!saved.ok) return { ok: false as const, message: "Hãy dán một đoạn dài hơn." };
      refresh();
      return { ok: true as const, id: saved.id };
    }
    const bytes = Uint8Array.from(Buffer.from(input.data ?? "", "base64"));
    if (!bytes.length || bytes.length > 1_200_000) return { ok: false as const, message: "File cần nhỏ hơn 1,2 MB." };
    const body = input.kind === "pdf" ? await textFromPdf(bytes) : textFromEpub(bytes);
    if (body.length < 40) return { ok: false as const, message: "Không thấy chữ trong file. PDF scan cần dán chữ, EPUB cần phần văn." };
    const saved = saveDoc(user.session.user.id, {
      title: (input.name || "Bài đọc").replace(/\.(pdf|epub)$/i, ""),
      kind: input.kind === "pdf" ? "pdf" : "epub",
      source: input.name ?? "",
      body,
    });
    if (!saved.ok) return { ok: false as const, message: "Chưa lưu được bài." };
    refresh();
    return { ok: true as const, id: saved.id };
  } catch {
    return { ok: false as const, message: "Không đọc được file này." };
  }
}

export async function dropDoc(id: string) {
  const user = await learner();
  if (!user) return { ok: false as const, message: "Hãy đăng nhập lại." };
  removeDoc(user.session.user.id, id);
  refresh();
  return { ok: true as const };
}

export async function recallAnswer(owner:string,key:string,previous:number|null,probe:number,answer:string){
  const user=await learner();
  if(user?.session.user.id!==owner || typeof answer!=="string" || answer.length>120)return null;
  return getSqlite().transaction(()=>{
    const target=recallTarget(owner);
    if(!target||target.wordKey!==key||target.lastReview!==previous||target.probe!==probe)return null;
    const correct=!!answer.trim()&&normalizeAnswer(answer)===normalizeAnswer(target.word);
    if(!reviewWord(owner,key,correct?3:1,probe?"recall7":"recall").ok)return null;
    return {correct,word:target.word,vi:target.vi,example:target.example,tip:target.tip};
  }).immediate();
}
