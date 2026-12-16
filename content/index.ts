import { drillActivities } from "@/content/drills";
import { examActivities } from "@/content/exams";
import { packActivities } from "@/content/packs";
import { mockPapers } from "@/content/mock";
import { passages, passageById } from "@/content/readings";
import { prompts, promptById } from "@/content/prompts";
import { placement, levelFromScore } from "@/content/placement";
import { ipaSymbols } from "@/content/ipa";
import { words, wordById } from "@/content/lexicon";
import { cefrUnits, grammars, units, unitsForTrack } from "@/content/course";
import type { Activity } from "@/content/types";

export { passages, passageById, prompts, promptById, placement, levelFromScore, ipaSymbols, words, wordById };
export {
  cefrUnits,
  units,
  grammars,
  unitById,
  grammarBySlug,
  unitsForTrack,
  suggestedUnitId,
  isUnitUnlocked,
  sequentialTrack,
} from "@/content/course";

function pushActivity(bag: Map<string, Activity>, activity: Activity, source: string) {
  const previous = bag.get(activity.id);
  if (previous) throw new Error(`Trùng mã câu ${activity.id} (${source})`);
  bag.set(activity.id, activity);
}

export function collectActivities() {
  const bag = new Map<string, Activity>();
  for (const unit of units) {
    for (const activity of unit.activities) pushActivity(bag, activity, unit.id);
    for (const activity of unit.checkpoint) pushActivity(bag, activity, `${unit.id} kiểm tra`);
  }
  for (const article of grammars) {
    for (const activity of article.exercises) pushActivity(bag, activity, article.slug);
  }
  for (const activity of placement) pushActivity(bag, activity, "xếp lớp");
  for (const passage of passages) {
    for (const activity of passage.questions) pushActivity(bag, activity, passage.id);
  }
  for (const activity of drillActivities) pushActivity(bag, activity, "luyện thêm");
  for (const activity of packActivities) pushActivity(bag, activity, "dạng bài");
  for (const activity of examActivities) pushActivity(bag, activity, "đề dạng");
  return bag;
}

export const activityById = collectActivities();

export function assertContent() {
  const problems: string[] = [];
  const counts = {
    A1: cefrUnits.filter((unit) => unit.level === "A1").length,
    A2: cefrUnits.filter((unit) => unit.level === "A2").length,
    B1: cefrUnits.filter((unit) => unit.level === "B1").length,
    B2: cefrUnits.filter((unit) => unit.level === "B2").length,
    C1: cefrUnits.filter((unit) => unit.level === "C1").length,
    ielts: unitsForTrack("ielts").length,
    toeic: unitsForTrack("toeic").length,
    pronunciation: unitsForTrack("pronunciation").length,
  };
  if (counts.A1 !== 8 || counts.A2 !== 11 || counts.B1 !== 11) problems.push(`A1/A2/B1 phải 8/11/11 unit, đang ${counts.A1}/${counts.A2}/${counts.B1}`);
  if (counts.B2 !== 15 || counts.C1 !== 25) problems.push(`B2/C1 phải 15/25 unit, đang ${counts.B2}/${counts.C1}`);
  if (counts.ielts !== 8) problems.push(`IELTS phải 8 unit sau khi thêm hai bài đọc, đang ${counts.ielts}`);
  if (counts.toeic !== 7) problems.push(`TOEIC phải 7 part, đang ${counts.toeic}`);
  if (counts.pronunciation !== 12) problems.push(`Phát âm phải 12 bài, đang ${counts.pronunciation}`);
  if (placement.length !== 24) problems.push(`Xếp lớp phải 24 câu, đang ${placement.length}`);
  if (passages.length < 12) problems.push(`Thiếu bài đọc: ${passages.length}`);
  if (prompts.length < 8) problems.push(`Thiếu đề viết: ${prompts.length}`);
  if (words.length < 4550) problems.push(`Sổ từ chỉ có ${words.length}`);
  if (ipaSymbols.length < 40) problems.push(`Thiếu ký hiệu IPA: ${ipaSymbols.length}`);
  if (prompts.some((prompt) => prompt.keywords.length < 2 || !prompt.model.trim())) {
    problems.push("Đề viết thiếu từ khóa hoặc bài mẫu");
  }
  for (const paper of mockPapers) {
    for (const id of paper.activityIds) {
      if (!activityById.has(id)) problems.push(`Thi thử ${paper.id} thiếu câu ${id}`);
    }
  }

  const ids = new Set(units.map((unit) => unit.id));
  if (ids.size !== units.length) problems.push("Trùng mã unit");

  for (const unit of units) {
    if (unit.words.length < 4) problems.push(`${unit.id} quá ít từ`);
    if (unit.checkpoint.length < 4) problems.push(`${unit.id} kiểm tra ngắn`);
    if (unit.track === "cefr" && unit.activities.length < 6) problems.push(`${unit.id} thiếu bài luyện`);
    if (unit.track === "toeic" && unit.activities.length + unit.checkpoint.length < 8) {
      problems.push(`${unit.id} chưa đủ khoảng 8 câu`);
    }
    if (unit.grammarSlug && !grammars.some((article) => article.slug === unit.grammarSlug)) {
      problems.push(`${unit.id} trỏ ngữ pháp ${unit.grammarSlug} không có`);
    }
    if (unit.readingId && !passageById.has(unit.readingId)) problems.push(`${unit.id} thiếu bài đọc ${unit.readingId}`);
    for (const wordId of unit.words) {
      if (!wordById.has(wordId)) problems.push(`${unit.id} không có từ "${wordId}" trong sổ`);
    }
  }

  if (problems.length) {
    throw new Error(`Nội dung chưa khớp:\n- ${problems.join("\n- ")}`);
  }
  return { words: words.length, units: units.length, activities: activityById.size };
}

assertContent();
