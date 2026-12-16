export type IntervalSet = { again: string; hard: string; good: string; easy: string };

export type WordFace = {
  wordKey: string;
  word: string;
  ipa: string;
  pos: string;
  vi: string;
  example: string;
  state: number;
  intervals: IntervalSet;
};

export type Gloss = Omit<WordFace, "wordKey" | "state" | "intervals"> & { wordKey: string | null };
