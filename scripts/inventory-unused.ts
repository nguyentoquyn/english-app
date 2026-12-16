import fs from "node:fs";
import { drillActivities } from "../content/drills";
import { grammars, units } from "../content/course";
import { words } from "../content/lexicon";
import { packActivities } from "../content/packs";
import { passages } from "../content/readings";
import type { Activity, Level } from "../content/types";

const LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1"];

function fold(value: string) {
  return value.toLowerCase().replace(/[’‘]/g, "'");
}

function tokensOf(value: string) {
  return fold(value).replace(/-/g, " ").match(/[a-z0-9]+(?:'[a-z0-9]+)?/g) ?? [];
}

function activityLines(activity: Activity): string[] {
  switch (activity.type) {
    case "choice":
      return [activity.prompt, activity.explain, ...activity.options];
    case "listen":
      return [activity.prompt, activity.say, activity.explain, ...activity.options];
    case "fill":
      return [activity.prompt, activity.explain, ...activity.answers];
    case "order":
      return [activity.prompt, activity.answer, activity.explain];
    case "match":
      return [activity.prompt, ...activity.pairs.flatMap((pair) => [pair.left, pair.right])];
    case "dictation":
      return [activity.prompt, activity.say];
    case "speak":
      return [activity.prompt, activity.say, activity.tip];
    case "write":
      return [activity.prompt, activity.hint];
    case "fix":
      return [activity.prompt, activity.wrong, activity.answer, activity.explain];
    case "bool":
      return [activity.prompt, activity.explain];
    case "sort":
      return [activity.prompt, activity.explain, ...activity.lines];
    default: {
      const neverActivity: never = activity;
      throw new Error(`Câu lạ: ${JSON.stringify(neverActivity)}`);
    }
  }
}

const grams = new Set<string>();
let widest = 1;

function addText(value: string) {
  const tokens = tokensOf(value);
  for (let start = 0; start < tokens.length; start += 1) {
    let phrase = "";
    const end = Math.min(tokens.length, start + widest);
    for (let index = start; index < end; index += 1) {
      phrase = phrase ? `${phrase} ${tokens[index]}` : tokens[index];
      grams.add(phrase);
    }
  }
}

function inText(headword: string) {
  const tokens = tokensOf(headword);
  if (!tokens.length) return false;
  return grams.has(tokens.join(" "));
}

const lessons: string[] = [];
for (const unit of units) {
  for (const line of unit.dialogue) lessons.push(line.line);
  for (const activity of unit.activities) lessons.push(...activityLines(activity));
  for (const activity of unit.checkpoint) lessons.push(...activityLines(activity));
}
for (const article of grammars) {
  for (const activity of article.exercises) lessons.push(...activityLines(activity));
}
for (const passage of passages) {
  lessons.push(passage.text);
  for (const activity of passage.questions) lessons.push(...activityLines(activity));
}
for (const activity of drillActivities) lessons.push(...activityLines(activity));
for (const activity of packActivities) lessons.push(...activityLines(activity));

widest = Math.max(1, ...words.map((word) => tokensOf(word.word).length));
for (const line of lessons) addText(line);

const inUnit = new Set(units.flatMap((unit) => unit.words));
const unused = words.filter((word) => !inUnit.has(word.id) && !inText(word.word));
const byLevel = new Map<Level, string[]>();
for (const level of LEVELS) byLevel.set(level, []);
for (const word of unused) {
  const list = byLevel.get(word.level);
  if (list) list.push(word.word);
}
for (const list of byLevel.values()) list.sort((a, b) => a.localeCompare(b, "en"));

const lines = [
  "Từ trong sổ Wiuedu chưa nằm trong unit.words, hội thoại, bài đọc hoặc câu luyện.",
  "Câu luyện gồm bài trong unit, câu kiểm tra, bài ngữ pháp, gói luyện và luyện thêm.",
  "Chỉ headword. Không phải bài học.",
  "",
];
for (const level of LEVELS) {
  const list = byLevel.get(level) ?? [];
  lines.push(`# ${level} chưa vào bài ${list.length}`);
  lines.push(...list);
  lines.push("");
}
fs.writeFileSync("content/sources/gap-unused.txt", `${lines.join("\n")}\n`);
const summary = LEVELS.map((level) => `${level} ${byLevel.get(level)?.length ?? 0}`).join(" | ");
console.log(`unused ${unused.length} / ${words.length} | ${summary}`);

if (process.argv.includes("--pick")) {
  const content = unused.filter((word) => {
    if (word.level !== "A1" && word.level !== "A2" && word.level !== "B1") return false;
    if (!["n", "v", "adj", "adv"].includes(word.pos)) return false;
    if (tokensOf(word.word).length !== 1) return false;
    if (word.word.length < 3) return false;
    return true;
  });
  for (const word of content) console.log(`${word.level}|${word.id}|${word.word}|${word.pos}|${word.vi}`);
}
