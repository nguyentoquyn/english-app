import type { Activity } from "@/content/types";

export function normalizeAnswer(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[.,!?;:]/g, "")
    .replace(/\s+/g, " ");
}

export function tokens(value: string) {
  return normalizeAnswer(value).split(" ").filter(Boolean);
}

export function alignWords(target: string, heard: string) {
  const expected = tokens(target);
  const got = tokens(heard);
  const used = new Array(got.length).fill(false);
  const marks = expected.map((word) => {
    const index = got.findIndex((item, i) => !used[i] && item === word);
    if (index >= 0) {
      used[index] = true;
      return { word, ok: true };
    }
    return { word, ok: false };
  });
  const extra = got.filter((_, index) => !used[index]);
  const score = expected.length ? marks.filter((mark) => mark.ok).length / expected.length : 0;
  return { marks, extra, score };
}

function distance(a: string, b: string) {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 2) return 3;
  const rows = a.length + 1;
  const cols = b.length + 1;
  const grid = Array.from({ length: rows }, () => new Array<number>(cols).fill(0));
  for (let i = 0; i < rows; i += 1) grid[i][0] = i;
  for (let j = 0; j < cols; j += 1) grid[0][j] = j;
  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      grid[i][j] = Math.min(grid[i - 1][j] + 1, grid[i][j - 1] + 1, grid[i - 1][j - 1] + cost);
    }
  }
  return grid[a.length][b.length];
}

export function paintDictation(target: string, heard: string) {
  const expected = tokens(target);
  const got = tokens(heard);
  const used = new Array(got.length).fill(false);
  const kindOf = new Array<"ok" | "near" | "extra">(got.length).fill("extra");
  const missing: string[] = [];
  for (const word of expected) {
    const exact = got.findIndex((item, index) => !used[index] && item === word);
    if (exact >= 0) {
      used[exact] = true;
      kindOf[exact] = "ok";
      continue;
    }
    let best = -1;
    let bestDistance = 99;
    got.forEach((item, index) => {
      if (used[index]) return;
      const gap = distance(word, item);
      const limit = word.length <= 4 ? 1 : 2;
      if (gap <= limit && gap < bestDistance) {
        best = index;
        bestDistance = gap;
      }
    });
    if (best >= 0) {
      used[best] = true;
      kindOf[best] = "near";
    } else missing.push(word);
  }
  const typed = got.map((word, index) => ({ word, kind: kindOf[index] }));
  const exactScore = expected.length ? kindOf.filter((kind) => kind === "ok").length / expected.length : 0;
  return { typed, missing, exactScore };
}

function asBool(response: string) {
  const got = normalizeAnswer(response);
  if (got === "dung" || got === "đúng" || got === "true" || got === "1" || got === "yes") return true;
  if (got === "sai" || got === "false" || got === "0" || got === "no") return false;
  return null;
}

export function gradeActivity(activity: Activity, response: string) {
  if (activity.type === "choice" || activity.type === "listen") {
    const raw = response.trim();
    const index = /^\d+$/.test(raw) ? Number(raw) : -1;
    return {
      correct: index === activity.answer,
      expected: activity.options[activity.answer] ?? "",
    };
  }
  if (activity.type === "fill") {
    const got = normalizeAnswer(response);
    const correct = activity.answers.some((answer) => normalizeAnswer(answer) === got);
    return { correct, expected: activity.answers[0] ?? "" };
  }
  if (activity.type === "order") {
    const correct = normalizeAnswer(response) === normalizeAnswer(activity.answer);
    return { correct, expected: activity.answer };
  }
  if (activity.type === "fix") {
    const correct = normalizeAnswer(response) === normalizeAnswer(activity.answer);
    return { correct, expected: activity.answer };
  }
  if (activity.type === "bool") {
    const got = asBool(response);
    return { correct: got === activity.answer, expected: activity.answer ? "Đúng" : "Sai" };
  }
  if (activity.type === "sort") {
    const correct = normalizeAnswer(response) === normalizeAnswer(activity.lines.join(" "));
    return { correct, expected: activity.lines.join(" / ") };
  }
  if (activity.type === "match") {
    return { correct: response === "complete", expected: "Nối hết các cặp" };
  }
  if (activity.type === "dictation") {
    const { score } = alignWords(activity.say, response);
    return { correct: score >= 0.8, expected: activity.say };
  }
  if (activity.type === "speak") {
    const { score } = alignWords(activity.say, response);
    return { correct: score >= 0.7, expected: activity.say };
  }
  const words = tokens(response).length;
  return {
    correct: words >= activity.minWords,
    expected: `Ít nhất ${activity.minWords} từ`,
  };
}

export function countWords(text: string) {
  return tokens(text).length;
}

export function activityNote(activity: Activity) {
  if (
    activity.type === "choice" ||
    activity.type === "listen" ||
    activity.type === "fill" ||
    activity.type === "order" ||
    activity.type === "fix" ||
    activity.type === "bool" ||
    activity.type === "sort"
  ) {
    return activity.explain;
  }
  if (activity.type === "speak") return activity.tip;
  if (activity.type === "write") return activity.hint;
  return "";
}
