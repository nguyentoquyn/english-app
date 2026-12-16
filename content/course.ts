import { a1Grammar, a1Units } from "@/content/units/a1";
import { a2Grammar, a2Units } from "@/content/units/a2";
import { b1Grammar, b1Units } from "@/content/units/b1";
import { ieltsUnits } from "@/content/units/ielts";
import { pronunciationUnits } from "@/content/units/pronunciation";
import { toeicUnits } from "@/content/units/toeic";
import { upperGrammar, upperUnits } from "@/content/units/upper";
import { b2EverydayUnits } from "@/content/units/b2-everyday";
import { b2LexicalUnits, c1LexicalUnits } from "@/content/units/lexical-depth";
import { b2AdjectivePatternUnits, b2VerbPatternUnits, c1AcademicPatternUnits, c1DiscoursePatternUnits } from "@/content/units/vocabulary-patterns";
import { c1EvidenceUnits } from "@/content/units/c1-evidence";
import { c1PublicSystemsUnits } from "@/content/units/c1-public-systems";
import { b2PhrasalVerbEGHHUnits, c1AcademicEGHHUnits } from "@/content/units/vocabulary-patterns-eg-hh";
import { egHhGrammar } from "@/content/units/grammar-eg-hh";
import { hiJdGrammar } from "@/content/units/grammar-hi-jd";
import { a2B1HiJdUnits } from "@/content/units/vocabulary-a2-b1-hi-jd";
import { ikLrGrammar } from "@/content/units/grammar-ik-lr";
import { b2C1IkLrUnits } from "@/content/units/vocabulary-b2-c1-ik-lr";
import { waveA1Units, waveA2Units, waveB1Units } from "@/content/units/wave1";
import { words } from "@/content/lexicon";
import type { Activity, GrammarArticle, Level, TrackId, Unit } from "@/content/types";

function withSceneWords(list: Unit[]) {
  return list.map((unit) => {
    const extra = words.filter((word) => word.tags.includes(unit.id)).map((word) => word.id);
    if (!extra.length) return unit;
    const seen = new Set(unit.words);
    const merged = [...unit.words];
    for (const id of extra) {
      if (seen.has(id) || merged.length >= unit.words.length + 8) continue;
      seen.add(id);
      merged.push(id);
    }
    return { ...unit, words: merged };
  });
}

export const cefrUnits: Unit[] = withSceneWords([
  ...a1Units,
  ...waveA1Units,
  ...a2Units,
  ...waveA2Units,
  ...b1Units,
  ...waveB1Units,
  ...a2B1HiJdUnits.filter((unit) => unit.level === "A2"),
  ...b2EverydayUnits,
  ...b2LexicalUnits,
  ...b2VerbPatternUnits,
  ...b2AdjectivePatternUnits,
  ...b2PhrasalVerbEGHHUnits,
  ...upperUnits,
  ...c1LexicalUnits,
  ...c1AcademicPatternUnits,
  ...c1DiscoursePatternUnits,
  ...c1AcademicEGHHUnits,
  ...c1EvidenceUnits,
  ...c1PublicSystemsUnits,
  ...a2B1HiJdUnits.filter((unit) => unit.level === "B1"),
  ...b2C1IkLrUnits.filter((unit) => unit.level === "B2"),
  ...b2C1IkLrUnits.filter((unit) => unit.level === "C1"),
]);

export const units: Unit[] = [...cefrUnits, ...ieltsUnits, ...toeicUnits, ...pronunciationUnits];

export const grammars: GrammarArticle[] = [...a1Grammar, ...a2Grammar, ...b1Grammar, ...upperGrammar, ...egHhGrammar, ...hiJdGrammar, ...ikLrGrammar];

export const unitById = new Map(units.map((unit) => [unit.id, unit]));

export const grammarBySlug = new Map(grammars.map((article) => [article.slug, article]));

const LEVEL_RANK: Record<Level, number> = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };

export function unitsForTrack(track: TrackId): Unit[] {
  if (track === "foundation") {
    return cefrUnits.filter((unit) => unit.level === "A1" || unit.level === "A2" || unit.level === "B1");
  }
  if (track === "cefr") return cefrUnits;
  return units.filter((unit) => unit.track === track);
}

export function suggestedUnitId(level: Level) {
  return cefrUnits.find((unit) => unit.level === level)?.id ?? cefrUnits[0]?.id ?? "a1-hello";
}

export function sequentialTrack(track: TrackId) {
  return track === "foundation" || track === "cefr";
}

function startIndex(list: Unit[], startUnitId: string | null) {
  if (startUnitId) {
    const direct = list.findIndex((unit) => unit.id === startUnitId);
    if (direct >= 0) return direct;
    const start = unitById.get(startUnitId);
    if (start) {
      const last = list[list.length - 1];
      if (last && LEVEL_RANK[last.level] < LEVEL_RANK[start.level]) return list.length - 1;
      const next = list.findIndex((unit) => LEVEL_RANK[unit.level] >= LEVEL_RANK[start.level]);
      if (next >= 0) return next;
    }
  }
  return 0;
}

export function isUnitUnlocked(
  unitId: string,
  track: TrackId,
  startUnitId: string | null,
  passedIds: Set<string>,
) {
  const list = unitsForTrack(track);
  const index = list.findIndex((unit) => unit.id === unitId);
  if (index < 0) return false;
  if (!sequentialTrack(track)) return true;
  if (index <= startIndex(list, startUnitId)) return true;
  const previous = list[index - 1];
  return previous ? passedIds.has(previous.id) : true;
}

export function activitiesInUnit(unit: Unit): Activity[] {
  return [...unit.activities, ...unit.checkpoint];
}
