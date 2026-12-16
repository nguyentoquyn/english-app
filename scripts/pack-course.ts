import { mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { activityById, words } from "../content/index";
import { grammars, suggestedUnitId, units, unitsForTrack } from "../content/course";
import { studioClips } from "../content/clips";
import { ipaSymbols } from "../content/ipa";
import { placement } from "../content/placement";
import { practicePacks } from "../content/packs";
import { prompts } from "../content/prompts";
import { passages } from "../content/readings";
import { mockPapers } from "../content/mock";
import type { Level } from "../content/types";

const tracks = ["foundation", "cefr", "ielts", "toeic", "pronunciation"] as const;
const levels: Level[] = ["A1", "A2", "B1", "B2", "C1"];
const PACK_VERSION = "4";

function fold(value: string) {
  return value
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}

function json(value: unknown) {
  return JSON.stringify(value);
}

function main() {
  const study = path.join(process.cwd(), "mobile", "android", "app", "src", "main", "assets", "study");
  mkdirSync(study, { recursive: true });
  for (const name of ["course.js", "course.json", "fsrs.js", "study.js", "study.css", "index.html"]) {
    rmSync(path.join(study, name), { force: true });
  }
  const dbPath = path.join(study, "course.db");
  rmSync(dbPath, { force: true });
  rmSync(`${dbPath}-journal`, { force: true });
  rmSync(`${dbPath}-wal`, { force: true });
  rmSync(`${dbPath}-shm`, { force: true });

  const db = new Database(dbPath);
  db.pragma("journal_mode = OFF");
  db.exec(`
    CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE word (
      id TEXT PRIMARY KEY,
      word TEXT NOT NULL,
      ipa TEXT NOT NULL,
      pos TEXT NOT NULL,
      vi TEXT NOT NULL,
      example TEXT NOT NULL,
      level TEXT NOT NULL,
      word_fold TEXT NOT NULL,
      vi_fold TEXT NOT NULL,
      example_fold TEXT NOT NULL
    );
    CREATE VIRTUAL TABLE word_fts USING fts5(
      word_fold,
      vi_fold,
      example_fold,
      content='word',
      content_rowid='rowid',
      tokenize='unicode61'
    );
    CREATE TABLE unit (
      id TEXT PRIMARY KEY,
      track TEXT NOT NULL,
      level TEXT NOT NULL,
      title TEXT NOT NULL,
      title_vi TEXT NOT NULL,
      goal TEXT NOT NULL,
      grammar_slug TEXT NOT NULL,
      reading_id TEXT NOT NULL,
      words TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );
    CREATE TABLE dialogue (
      unit_id TEXT NOT NULL,
      sort_order INTEGER NOT NULL,
      speaker TEXT NOT NULL,
      line TEXT NOT NULL,
      vi TEXT NOT NULL
    );
    CREATE INDEX dialogue_unit ON dialogue(unit_id, sort_order);
    CREATE TABLE activity (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL,
      body TEXT NOT NULL
    );
    CREATE TABLE unit_activity (
      unit_id TEXT NOT NULL,
      activity_id TEXT NOT NULL,
      phase TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );
    CREATE INDEX unit_activity_unit ON unit_activity(unit_id, sort_order);
    CREATE TABLE track_unit (
      track TEXT NOT NULL,
      unit_id TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );
    CREATE INDEX track_unit_track ON track_unit(track, sort_order);
    CREATE TABLE paper (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      minutes INTEGER NOT NULL,
      blurb TEXT NOT NULL,
      point_each REAL NOT NULL,
      sort_order INTEGER NOT NULL
    );
    CREATE TABLE paper_activity (
      paper_id TEXT NOT NULL,
      activity_id TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );
    CREATE TABLE grammar (
      slug TEXT PRIMARY KEY,
      level TEXT NOT NULL,
      title_vi TEXT NOT NULL,
      title_en TEXT NOT NULL,
      summary TEXT NOT NULL,
      formula TEXT NOT NULL,
      signals TEXT NOT NULL,
      paragraphs TEXT NOT NULL,
      examples TEXT NOT NULL,
      mistake_wrong TEXT NOT NULL,
      mistake_right TEXT NOT NULL,
      mistake_why TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );
    CREATE TABLE grammar_exercise (
      slug TEXT NOT NULL,
      activity_id TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );
    CREATE TABLE passage (
      id TEXT PRIMARY KEY,
      level TEXT NOT NULL,
      title TEXT NOT NULL,
      title_vi TEXT NOT NULL,
      body TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );
    CREATE TABLE passage_question (
      passage_id TEXT NOT NULL,
      activity_id TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );
    CREATE TABLE prompt (
      id TEXT PRIMARY KEY,
      level TEXT NOT NULL,
      kind TEXT NOT NULL,
      title_vi TEXT NOT NULL,
      prompt TEXT NOT NULL,
      min_words INTEGER NOT NULL,
      hint TEXT NOT NULL,
      keywords TEXT NOT NULL,
      model TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );
    CREATE TABLE placement (
      sort_order INTEGER NOT NULL,
      activity_id TEXT NOT NULL
    );
    CREATE TABLE level_start (
      level TEXT PRIMARY KEY,
      unit_id TEXT NOT NULL
    );
    CREATE TABLE ipa (
      symbol TEXT NOT NULL,
      example TEXT NOT NULL,
      vi TEXT NOT NULL,
      grp TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );
    CREATE TABLE practice_pack (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      note TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );
    CREATE TABLE pack_activity (
      pack_id TEXT NOT NULL,
      activity_id TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );
    CREATE TABLE clip (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      title_vi TEXT NOT NULL,
      level TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );
    CREATE TABLE clip_cue (
      clip_id TEXT NOT NULL,
      sort_order INTEGER NOT NULL,
      en TEXT NOT NULL,
      vi TEXT NOT NULL
    );
    CREATE INDEX clip_cue_clip ON clip_cue(clip_id, sort_order);
  `);

  const insertWord = db.prepare(
    `INSERT INTO word (id, word, ipa, pos, vi, example, level, word_fold, vi_fold, example_fold)
     VALUES (@id, @word, @ipa, @pos, @vi, @example, @level, @word_fold, @vi_fold, @example_fold)`,
  );
  const insertActivity = db.prepare(`INSERT INTO activity (id, type, body) VALUES (?, ?, ?)`);
  const insertUnit = db.prepare(
    `INSERT INTO unit (id, track, level, title, title_vi, goal, grammar_slug, reading_id, words, sort_order)
     VALUES (@id, @track, @level, @title, @title_vi, @goal, @grammar_slug, @reading_id, @words, @sort_order)`,
  );
  const insertDialogue = db.prepare(
    `INSERT INTO dialogue (unit_id, sort_order, speaker, line, vi) VALUES (?, ?, ?, ?, ?)`,
  );
  const insertUnitActivity = db.prepare(
    `INSERT INTO unit_activity (unit_id, activity_id, phase, sort_order) VALUES (?, ?, ?, ?)`,
  );
  const insertTrackUnit = db.prepare(`INSERT INTO track_unit (track, unit_id, sort_order) VALUES (?, ?, ?)`);

  const write = db.transaction(() => {
    db.prepare(`INSERT INTO meta (key, value) VALUES ('version', ?)`).run(PACK_VERSION);
    for (const word of words) {
      insertWord.run({
        id: word.id,
        word: word.word,
        ipa: word.ipa,
        pos: word.pos,
        vi: word.vi,
        example: word.example,
        level: word.level,
        word_fold: fold(word.word),
        vi_fold: fold(word.vi),
        example_fold: fold(word.example),
      });
    }
    for (const [id, activity] of activityById) {
      insertActivity.run(id, activity.type, json(activity));
    }
    units.forEach((unit, index) => {
      insertUnit.run({
        id: unit.id,
        track: unit.track,
        level: unit.level,
        title: unit.title,
        title_vi: unit.titleVi,
        goal: unit.goal,
        grammar_slug: unit.grammarSlug ?? "",
        reading_id: unit.readingId ?? "",
        words: json(unit.words),
        sort_order: index,
      });
      unit.dialogue.forEach((line, lineIndex) => {
        insertDialogue.run(unit.id, lineIndex, line.speaker, line.line, line.vi);
      });
      unit.activities.forEach((activity, activityIndex) => {
        insertUnitActivity.run(unit.id, activity.id, "practice", activityIndex);
      });
      unit.checkpoint.forEach((activity, activityIndex) => {
        insertUnitActivity.run(unit.id, activity.id, "checkpoint", activityIndex);
      });
    });
    for (const track of tracks) {
      unitsForTrack(track).forEach((unit, index) => insertTrackUnit.run(track, unit.id, index));
    }
    mockPapers.forEach((paper, index) => {
      db.prepare(
        `INSERT INTO paper (id, title, minutes, blurb, point_each, sort_order) VALUES (?, ?, ?, ?, ?, ?)`,
      ).run(paper.id, paper.title, paper.minutes, paper.blurb, paper.pointEach ?? 0, index);
      paper.activityIds.forEach((id, activityIndex) => {
        db.prepare(`INSERT INTO paper_activity (paper_id, activity_id, sort_order) VALUES (?, ?, ?)`).run(paper.id, id, activityIndex);
      });
    });
    grammars.forEach((article, index) => {
      db.prepare(
        `INSERT INTO grammar (slug, level, title_vi, title_en, summary, formula, signals, paragraphs, examples, mistake_wrong, mistake_right, mistake_why, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      ).run(
        article.slug,
        article.level,
        article.titleVi,
        article.titleEn,
        article.summary,
        article.formula ?? "",
        json(article.signals ?? []),
        json(article.paragraphs),
        json(article.examples),
        article.mistake.wrong,
        article.mistake.right,
        article.mistake.why,
        index,
      );
      article.exercises.forEach((activity, activityIndex) => {
        db.prepare(`INSERT INTO grammar_exercise (slug, activity_id, sort_order) VALUES (?, ?, ?)`).run(article.slug, activity.id, activityIndex);
      });
    });
    passages.forEach((passage, index) => {
      db.prepare(`INSERT INTO passage (id, level, title, title_vi, body, sort_order) VALUES (?, ?, ?, ?, ?, ?)`).run(
        passage.id,
        passage.level,
        passage.title,
        passage.titleVi,
        passage.text,
        index,
      );
      passage.questions.forEach((activity, activityIndex) => {
        db.prepare(`INSERT INTO passage_question (passage_id, activity_id, sort_order) VALUES (?, ?, ?)`).run(
          passage.id,
          activity.id,
          activityIndex,
        );
      });
    });
    prompts.forEach((prompt, index) => {
      db.prepare(
        `INSERT INTO prompt (id, level, kind, title_vi, prompt, min_words, hint, keywords, model, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      ).run(
        prompt.id,
        prompt.level,
        prompt.kind,
        prompt.titleVi,
        prompt.prompt,
        prompt.minWords,
        prompt.hint,
        json(prompt.keywords),
        prompt.model,
        index,
      );
    });
    placement.forEach((activity, index) => {
      db.prepare(`INSERT INTO placement (sort_order, activity_id) VALUES (?, ?)`).run(index, activity.id);
    });
    for (const level of levels) {
      db.prepare(`INSERT INTO level_start (level, unit_id) VALUES (?, ?)`).run(level, suggestedUnitId(level));
    }
    ipaSymbols.forEach((symbol, index) => {
      db.prepare(`INSERT INTO ipa (symbol, example, vi, grp, sort_order) VALUES (?, ?, ?, ?, ?)`).run(
        symbol.symbol,
        symbol.example,
        symbol.vi,
        symbol.group,
        index,
      );
    });
    practicePacks.forEach((pack, index) => {
      db.prepare(`INSERT INTO practice_pack (id, title, note, sort_order) VALUES (?, ?, ?, ?)`).run(pack.id, pack.title, pack.note, index);
      pack.activities.forEach((activity, activityIndex) => {
        db.prepare(`INSERT INTO pack_activity (pack_id, activity_id, sort_order) VALUES (?, ?, ?)`).run(pack.id, activity.id, activityIndex);
      });
    });
    studioClips.forEach((clip, index) => {
      db.prepare(`INSERT INTO clip (id, title, title_vi, level, sort_order) VALUES (?, ?, ?, ?, ?)`).run(
        clip.id,
        clip.title,
        clip.titleVi,
        clip.level,
        index,
      );
      clip.cues.forEach((cue, cueIndex) => {
        db.prepare(`INSERT INTO clip_cue (clip_id, sort_order, en, vi) VALUES (?, ?, ?, ?)`).run(clip.id, cueIndex, cue.en, cue.vi);
      });
    });
    db.exec(`INSERT INTO word_fts(word_fts) VALUES('rebuild')`);
  });
  write();

  const count = (table: string) => (db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get() as { n: number }).n;
  const counts = {
    version: PACK_VERSION,
    words: count("word"),
    wordFts: count("word_fts"),
    units: count("unit"),
    dialogues: count("dialogue"),
    activities: count("activity"),
    papers: count("paper"),
    grammars: count("grammar"),
    passages: count("passage"),
    prompts: count("prompt"),
    placement: count("placement"),
    ipa: count("ipa"),
    packs: count("practice_pack"),
    clips: count("clip"),
    cues: count("clip_cue"),
  };
  const problems: string[] = [];
  if (counts.placement !== 24) problems.push(`placement ${counts.placement}`);
  if (counts.words < 4550) problems.push(`words ${counts.words}`);
  if (counts.wordFts !== counts.words) problems.push(`fts ${counts.wordFts}`);
  if (counts.grammars < 1) problems.push("grammars");
  if (counts.passages < 12) problems.push(`passages ${counts.passages}`);
  if (counts.prompts < 8) problems.push(`prompts ${counts.prompts}`);
  if (counts.ipa < 40) problems.push(`ipa ${counts.ipa}`);
  if (counts.packs < 1) problems.push("packs");
  if (counts.clips < 1) problems.push("clips");
  if (counts.dialogues < 1) problems.push("dialogues");
  const missing = missingActivity(db, "unit_activity", "activity_id");
  const missingPaper = missingActivity(db, "paper_activity", "activity_id");
  const missingGrammar = missingActivity(db, "grammar_exercise", "activity_id");
  const missingPlacement = missingActivity(db, "placement", "activity_id");
  const missingPack = missingActivity(db, "pack_activity", "activity_id");
  const missingPassage = missingActivity(db, "passage_question", "activity_id");
  if (missing + missingPaper + missingGrammar + missingPlacement + missingPack + missingPassage > 0) {
    problems.push("activity link missing");
  }
  const hello = db.prepare(`SELECT COUNT(*) AS n FROM word_fts WHERE word_fts MATCH 'hello*'`).get() as { n: number };
  if (hello.n < 1) problems.push("fts hello");
  db.close();
  console.log("pack", counts);
  if (problems.length) {
    console.error("pack failed", problems);
    process.exit(1);
  }
}

function missingActivity(db: Database.Database, table: string, column: string) {
  const row = db
    .prepare(
      `SELECT COUNT(*) AS n FROM ${table} link
       LEFT JOIN activity ON activity.id = link.${column}
       WHERE activity.id IS NULL`,
    )
    .get() as { n: number };
  return row.n;
}

main();
