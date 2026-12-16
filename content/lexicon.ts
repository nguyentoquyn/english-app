import type { Level, Word } from "@/content/types";
import { A1_RAW } from "@/content/data/a1";
import { A2_RAW } from "@/content/data/a2";
import { B1_RAW } from "@/content/data/b1";
import { IELTS_RAW } from "@/content/data/ielts";
import { TOEIC_RAW } from "@/content/data/toeic";
import { UPPER_RAW } from "@/content/data/upper";
import { WAVE_A1_RAW } from "@/content/data/wave-a1";
import { WAVE_A1_REST_RAW } from "@/content/data/wave-a1-rest";
import { WAVE_A2_RAW } from "@/content/data/wave-a2";
import { WAVE_A2_REST_RAW } from "@/content/data/wave-a2-rest";
import { WAVE_A2_MORE_RAW } from "@/content/data/wave-a2-more";
import { WAVE_B1_RAW } from "@/content/data/wave-b1";
import { WAVE_B1_MORE_RAW } from "@/content/data/wave-b1-more";
import { WAVE_UPPER_RAW } from "@/content/data/wave-upper";
import { WAVE_B2_MORE_RAW } from "@/content/data/wave-b2-more";
import { WAVE_B2_A_RAW } from "@/content/data/wave-b2-a";
import { WAVE_B2_B_RAW } from "@/content/data/wave-b2-b";
import { WAVE_B2_C_RAW } from "@/content/data/wave-b2-c";
import { WAVE_B2_D_RAW } from "@/content/data/wave-b2-d";
import { WAVE_B2_E_RAW } from "@/content/data/wave-b2-e";
import { WAVE_B2_F_RAW } from "@/content/data/wave-b2-f";
import { WAVE_B2_G_RAW } from "@/content/data/wave-b2-g";
import { WAVE_B2_H_RAW } from "@/content/data/wave-b2-h";
import { WAVE_B2_I_RAW } from "@/content/data/wave-b2-i";
import { WAVE_B2_J_RAW } from "@/content/data/wave-b2-j";
import { WAVE_B2_K_RAW } from "@/content/data/wave-b2-k";
import { WAVE_B2_L_RAW } from "@/content/data/wave-b2-l";
import { COLLOCATIONS_B2_RAW } from "@/content/data/collocations-b2";
import { COLLOCATIONS_C1_RAW } from "@/content/data/collocations-c1";
import { COLLOCATIONS_B2_VERB_PATTERNS_RAW } from "@/content/data/collocations-b2-verb-patterns";
import { COLLOCATIONS_C1_VERB_PATTERNS_RAW } from "@/content/data/collocations-c1-verb-patterns";
import { COLLOCATIONS_B2_ADJECTIVE_PREPOSITIONS_RAW } from "@/content/data/collocations-b2-adjective-prepositions";
import { COLLOCATIONS_C1_DISCOURSE_PATTERNS_RAW } from "@/content/data/collocations-c1-discourse-patterns";
import { COLLOCATIONS_B2_PHRASAL_VERBS_EGHH_RAW } from "@/content/data/collocations-b2-phrasal-verbs-eg-hh";
import { COLLOCATIONS_C1_ACADEMIC_EGHH_RAW } from "@/content/data/collocations-c1-academic-eg-hh";
import { VOCABULARY_A2_B1_HIJD_RAW } from "@/content/data/vocabulary-a2-b1-hi-jd";
import { VOCABULARY_B2_C1_IKLR_RAW } from "@/content/data/vocabulary-b2-c1-ik-lr";

const LEVELS = new Set(["A1", "A2", "B1", "B2", "C1"]);

export function slugWord(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseRaw(raw: string): Word[] {
  const words: Word[] = [];
  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const parts = trimmed.split("|");
    if (parts.length !== 7) {
      throw new Error(`Dòng từ vựng không đủ 7 cột: ${trimmed}`);
    }
    const [word, ipa, pos, vi, example, level, tags] = parts;
    if (!LEVELS.has(level)) throw new Error(`Trình độ lạ: ${level} (${word})`);
    words.push({
      id: slugWord(word),
      word,
      ipa,
      pos,
      vi,
      example,
      level: level as Level,
      tags: tags.split(",").map((tag) => tag.trim()).filter(Boolean),
    });
  }
  return words;
}

function unique(words: Word[]) {
  const seen = new Map<string, string>();
  for (const word of words) {
    const previous = seen.get(word.id);
    if (previous) {
      throw new Error(`Trùng từ "${word.id}" (${previous} và ${word.word})`);
    }
    seen.set(word.id, word.word);
  }
  return words;
}

const coreWords: Word[] = unique([
  ...parseRaw(A1_RAW),
  ...parseRaw(A2_RAW),
  ...parseRaw(B1_RAW),
  ...parseRaw(UPPER_RAW),
  ...parseRaw(IELTS_RAW),
  ...parseRaw(TOEIC_RAW),
  ...parseRaw(WAVE_A1_RAW),
  ...parseRaw(WAVE_A1_REST_RAW),
  ...parseRaw(WAVE_A2_RAW),
  ...parseRaw(WAVE_A2_REST_RAW),
  ...parseRaw(WAVE_A2_MORE_RAW),
  ...parseRaw(WAVE_B1_RAW),
  ...parseRaw(WAVE_B1_MORE_RAW),
  ...parseRaw(WAVE_UPPER_RAW),
  ...parseRaw(WAVE_B2_MORE_RAW),
  ...parseRaw(WAVE_B2_A_RAW),
  ...parseRaw(WAVE_B2_B_RAW),
  ...parseRaw(WAVE_B2_C_RAW),
  ...parseRaw(WAVE_B2_D_RAW),
  ...parseRaw(WAVE_B2_E_RAW),
  ...parseRaw(WAVE_B2_F_RAW),
  ...parseRaw(WAVE_B2_G_RAW),
  ...parseRaw(WAVE_B2_H_RAW),
  ...parseRaw(WAVE_B2_I_RAW),
  ...parseRaw(WAVE_B2_J_RAW),
  ...parseRaw(WAVE_B2_K_RAW),
  ...parseRaw(WAVE_B2_L_RAW),
  ...parseRaw(COLLOCATIONS_B2_RAW),
  ...parseRaw(COLLOCATIONS_C1_RAW),
  ...parseRaw(COLLOCATIONS_B2_VERB_PATTERNS_RAW),
  ...parseRaw(COLLOCATIONS_C1_VERB_PATTERNS_RAW),
  ...parseRaw(COLLOCATIONS_B2_ADJECTIVE_PREPOSITIONS_RAW),
  ...parseRaw(COLLOCATIONS_C1_DISCOURSE_PATTERNS_RAW),
  ...parseRaw(COLLOCATIONS_B2_PHRASAL_VERBS_EGHH_RAW),
  ...parseRaw(COLLOCATIONS_C1_ACADEMIC_EGHH_RAW),
]);
const coreIds = new Set(coreWords.map(word=>word.id));
const hiJdWords = parseRaw(VOCABULARY_A2_B1_HIJD_RAW).map(word=>coreIds.has(word.id)?{...word,id:word.id+"-hi-jd"}:word);
const usedWordIds = new Set([...coreWords, ...hiJdWords].map((word) => word.id));
export const words: Word[] = unique([
  ...coreWords,
  ...hiJdWords,
  ...parseRaw(VOCABULARY_B2_C1_IKLR_RAW).map((word) => usedWordIds.has(word.id) ? { ...word, id: word.id + "-ik-lr" } : word),
]);

export const wordById = new Map(words.map((word) => [word.id, word]));

export function findWord(query: string) {
  const id = slugWord(query);
  return wordById.get(id) ?? words.find((word) => word.word.toLowerCase() === query.trim().toLowerCase());
}

export function wordsByTag(tag: string) {
  return words.filter((word) => word.tags.includes(tag));
}

export function wordsByLevel(level: Level) {
  return words.filter((word) => word.level === level);
}

export function searchWords(query: string, limit = 20) {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  return words
    .filter((word) => word.word.toLowerCase().includes(needle) || word.vi.toLowerCase().includes(needle))
    .slice(0, limit);
}
