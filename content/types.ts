export const LEVELS = ["A1", "A2", "B1", "B2", "C1"] as const;
export type Level = (typeof LEVELS)[number];

export const TRACK_IDS = ["foundation", "cefr", "ielts", "toeic", "pronunciation"] as const;
export type TrackId = (typeof TRACK_IDS)[number];

export const SKILLS = [
  "vocab",
  "grammar",
  "listening",
  "speaking",
  "reading",
  "writing",
  "pronunciation",
] as const;
export type Skill = (typeof SKILLS)[number];

export type Accent = "us" | "uk";

export type Word = {
  id: string;
  word: string;
  ipa: string;
  pos: string;
  vi: string;
  example: string;
  level: Level;
  tags: string[];
};

export type ChoiceActivity = {
  id: string;
  type: "choice";
  skill: Skill;
  prompt: string;
  options: string[];
  answer: number;
  explain: string;
};

export type FillActivity = {
  id: string;
  type: "fill";
  skill: Skill;
  prompt: string;
  answers: string[];
  explain: string;
};

export type OrderActivity = {
  id: string;
  type: "order";
  skill: Skill;
  prompt: string;
  answer: string;
  explain: string;
};

export type MatchActivity = {
  id: string;
  type: "match";
  skill: Skill;
  prompt: string;
  pairs: { left: string; right: string }[];
};

export type ListenActivity = {
  id: string;
  type: "listen";
  skill: "listening";
  prompt: string;
  say: string;
  options: string[];
  answer: number;
  explain: string;
};

export type DictationActivity = {
  id: string;
  type: "dictation";
  skill: "listening";
  prompt: string;
  say: string;
};

export type SpeakActivity = {
  id: string;
  type: "speak";
  skill: Skill;
  prompt: string;
  say: string;
  tip: string;
};

export type WriteActivity = {
  id: string;
  type: "write";
  skill: "writing";
  prompt: string;
  minWords: number;
  hint: string;
};

export type FixActivity = {
  id: string;
  type: "fix";
  skill: Skill;
  prompt: string;
  wrong: string;
  answer: string;
  explain: string;
};

export type BoolActivity = {
  id: string;
  type: "bool";
  skill: Skill;
  prompt: string;
  answer: boolean;
  explain: string;
};

export type SortActivity = {
  id: string;
  type: "sort";
  skill: Skill;
  prompt: string;
  lines: string[];
  explain: string;
};

export type Activity =
  | ChoiceActivity
  | FillActivity
  | OrderActivity
  | MatchActivity
  | ListenActivity
  | DictationActivity
  | SpeakActivity
  | WriteActivity
  | FixActivity
  | BoolActivity
  | SortActivity;

export type Line = { speaker: string; line: string; vi: string };

export type Unit = {
  id: string;
  track: Exclude<TrackId, "foundation">;
  level: Level;
  title: string;
  titleVi: string;
  goal: string;
  words: string[];
  grammarSlug?: string;
  dialogue: Line[];
  readingId?: string;
  activities: Activity[];
  checkpoint: Activity[];
};

export type GrammarArticle = {
  slug: string;
  level: Level;
  titleVi: string;
  titleEn: string;
  summary: string;
  formula?: string;
  signals?: string[];
  paragraphs: string[];
  examples: { en: string; vi: string }[];
  mistake: { wrong: string; right: string; why: string };
  exercises: Activity[];
};

export type Passage = {
  id: string;
  level: Level;
  title: string;
  titleVi: string;
  text: string;
  questions: Activity[];
};

export type WritingPrompt = {
  id: string;
  level: Level;
  kind: string;
  titleVi: string;
  prompt: string;
  minWords: number;
  hint: string;
  keywords: string[];
  model: string;
};

export type IpaSymbol = {
  symbol: string;
  example: string;
  vi: string;
  group: "vowel" | "consonant";
};

export const TRACKS: {
  id: TrackId;
  title: string;
  desc: string;
  sequential: boolean;
}[] = [
  {
    id: "foundation",
    title: "Mất gốc và giao tiếp",
    desc: "Việc hằng ngày từ A1 tới B1: chào hỏi, ăn uống, đi lại, sức khỏe, kể chuyện.",
    sequential: true,
  },
  {
    id: "cefr",
    title: "Lộ trình CEFR",
    desc: "Cùng các bài A1–B1, rồi nối tiếp B2 và C1.",
    sequential: true,
  },
  {
    id: "ielts",
    title: "Dạng bài IELTS",
    desc: "Nghe, đọc, viết, nói theo từng dạng. Đây là bài luyện ngắn, không phải đề thi đầy đủ.",
    sequential: false,
  },
  {
    id: "toeic",
    title: "Dạng bài TOEIC",
    desc: "Bảy phần, mỗi phần vài câu có giải thích tiếng Việt.",
    sequential: false,
  },
  {
    id: "pronunciation",
    title: "Phát âm",
    desc: "Các âm và trọng âm người Việt hay lệch.",
    sequential: false,
  },
];
