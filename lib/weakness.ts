export type WeaknessId = "tense" | "preposition" | "ending" | "article" | "listening" | "vocab";

const PREPOSITIONS = new Set(["in", "on", "at", "for", "to", "with", "of", "from", "by", "about", "into", "over", "under", "between", "through", "during", "without", "within"]);
const ARTICLES = new Set(["a", "an", "the"]);

export function classifyMistake(input: { skill: string; prompt: string; expected: string; userAnswer: string; itemKey: string }): WeaknessId {
  const expected = input.expected.trim().toLowerCase();
  const answer = input.userAnswer.trim().toLowerCase();
  const blob = `${input.prompt} ${expected} ${input.itemKey}`.toLowerCase();
  const token = expected.split(/\s+/).filter(Boolean);
  if (token.length === 1 && PREPOSITIONS.has(token[0])) return "preposition";
  if (token.length === 1 && ARTICLES.has(token[0])) return "article";
  if (input.skill === "speaking" || input.skill === "pronunciation" || input.skill === "listening") {
    if (answer && endingGap(expected, answer)) return "ending";
    return "listening";
  }
  if (/yesterday|ago\b|last week|last year|last night|tomorrow|next week|since |for \d|have you|did |was |were |used to|will |going to|past|perfect|future|tense|v-ed|v2/.test(blob)) {
    return "tense";
  }
  if (input.skill === "grammar" && /\b(am|is|are|was|were|been|do|does|did|have|has|had|will|would)\b/.test(expected)) return "tense";
  return "vocab";
}

function endingGap(expected: string, answer: string) {
  const target = expected.replace(/[^a-z']/g, " ").split(" ").filter((word) => word.length >= 3);
  const heard = answer.replace(/[^a-z']/g, " ").split(" ").filter(Boolean);
  return target.some((word) => {
    const bare = word.replace(/[^a-z]/g, "");
    if (!/[bcdfghjklmnpqrstvwxz]$/.test(bare)) return false;
    return heard.some((item) => {
      const got = item.replace(/[^a-z]/g, "");
      return got.length >= 2 && bare.startsWith(got) && bare.length - got.length > 0 && bare.length - got.length <= 2;
    });
  });
}

export const WEAKNESS_VI: Record<WeaknessId, string> = {
  tense: "Nhầm thì động từ",
  preposition: "Quên giới từ",
  ending: "Thiếu âm cuối",
  article: "Nhầm mạo từ",
  listening: "Nghe chưa khớp",
  vocab: "Từ vựng",
};
