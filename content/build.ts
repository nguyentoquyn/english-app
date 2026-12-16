import type {
  Activity,
  ChoiceActivity,
  GrammarArticle,
  Level,
  Line,
  Skill,
  Unit,
} from "@/content/types";

export function choice(
  id: string,
  prompt: string,
  options: string[],
  answer: number,
  explain: string,
  skill: Skill = "grammar",
): Activity {
  return { id, type: "choice", skill, prompt, options, answer, explain };
}

export function fill(
  id: string,
  prompt: string,
  answers: string[],
  explain: string,
  skill: Skill = "grammar",
): Activity {
  return { id, type: "fill", skill, prompt, answers, explain };
}

export function order(id: string, prompt: string, answer: string, explain: string, skill: Skill = "grammar"): Activity {
  return { id, type: "order", skill, prompt, answer, explain };
}

export function match(id: string, prompt: string, pairs: { left: string; right: string }[], skill: Skill = "vocab"): Activity {
  return { id, type: "match", skill, prompt, pairs };
}

export function listen(
  id: string,
  prompt: string,
  say: string,
  options: string[],
  answer: number,
  explain: string,
): Activity {
  return { id, type: "listen", skill: "listening", prompt, say, options, answer, explain };
}

export function dictation(id: string, prompt: string, say: string): Activity {
  return { id, type: "dictation", skill: "listening", prompt, say };
}

export function speak(id: string, prompt: string, say: string, tip: string, skill: Skill = "speaking"): Activity {
  return { id, type: "speak", skill, prompt, say, tip };
}

export function write(id: string, prompt: string, minWords: number, hint: string): Activity {
  return { id, type: "write", skill: "writing", prompt, minWords, hint };
}

export function lesson(input: {
  id: string;
  track: Unit["track"];
  level: Level;
  title: string;
  titleVi: string;
  goal: string;
  words?: string[];
  grammarSlug?: string;
  dialogue?: Line[];
  readingId?: string;
  activities: Activity[];
  checkpoint: Activity[];
}): Unit {
  return {
    words: [],
    dialogue: [],
    ...input,
  };
}

export function article(input: GrammarArticle) {
  return input;
}

export function mcq(
  id: string,
  prompt: string,
  options: string[],
  answer: number,
  explain: string,
  skill: Skill = "reading",
): ChoiceActivity {
  return { id, type: "choice", skill, prompt, options, answer, explain };
}
