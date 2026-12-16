import "server-only";

import { and, asc, desc, eq, like, lte } from "drizzle-orm";
import { activityById } from "@/content/index";
import { activityNote, countWords, gradeActivity, normalizeAnswer } from "@/content/grade";
import { levelFromScore, placement } from "@/content/placement";
import { mockById } from "@/content/mock";
import { passageById } from "@/content/readings";
import { promptById } from "@/content/prompts";
import { isUnitUnlocked, suggestedUnitId, unitById, units, unitsForTrack } from "@/content/course";
import { findWord, slugWord, wordById, words } from "@/content/lexicon";
import { SKILLS, type Activity, type Level, type Skill, type TrackId } from "@/content/types";
import {
  badge,
  card,
  mistake,
  mockAttempt,
  notebook,
  passageMark,
  profile,
  readingDoc,
  readingStat,
  studyEvent,
  subtitleSet,
  tutorMessage,
  unitProgress,
  userItem,
  wordClip,
  writing,
} from "@/db/schema";
import type { Cue } from "@/lib/cues";
import { readCues } from "@/lib/cues";
import type { WordFace } from "@/lib/faces";
import { freshCard, intervalSet, schedule, toFsrsCard, type ReviewGrade } from "@/lib/fsrs";
import { classifyMistake, WEAKNESS_VI, type WeaknessId } from "@/lib/weakness";
import type { Card } from "ts-fsrs";
import { isLevel, isMinutes, isTrackId } from "@/lib/guards";
import { getDb, getSqlite } from "@/lib/db";
import { ensureKeyId } from "@/lib/key-id";
import { appearanceOf, isFontSize, parseFreezeDays } from "@/lib/prefs";
import { freezeOffer, shiftDay, shiftMonth, streakFromDays, studyDay, weekdayIndex } from "@/lib/time";

type ProfileRow = typeof profile.$inferSelect;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function secondsOf(value: number) {
  if (!Number.isFinite(value)) return 15;
  return clamp(Math.round(value), 1, 600);
}

export function parseTracks(raw: string): TrackId[] {
  try {
    const value = JSON.parse(raw) as unknown;
    if (!Array.isArray(value)) return ["foundation"];
    const tracks = value.filter((item): item is TrackId => typeof item === "string" && isTrackId(item));
    return tracks.length ? tracks : ["foundation"];
  } catch {
    return ["foundation"];
  }
}

export function levelOf(value: string): Level {
  return isLevel(value) ? value : "A1";
}

export function accentOf(value: string) {
  return value === "uk" ? "uk" : "us";
}

export function getProfile(userId: string) {
  return getDb().select().from(profile).where(eq(profile.userId, userId)).get() ?? null;
}

export function passedIds(userId: string) {
  const rows = getDb()
    .select({ unitId: unitProgress.unitId, status: unitProgress.status })
    .from(unitProgress)
    .where(eq(unitProgress.userId, userId))
    .all();
  return new Set(rows.filter((row) => row.status === "passed").map((row) => row.unitId));
}

export function progressRows(userId: string) {
  return getDb().select().from(unitProgress).where(eq(unitProgress.userId, userId)).all();
}

export function canOpenUnit(unitId: string, startUnitId: string | null, passed: Set<string>) {
  const unit = unitById.get(unitId);
  if (!unit) return false;
  if (unit.track !== "cefr") return isUnitUnlocked(unit.id, unit.track, startUnitId, passed);
  return (
    isUnitUnlocked(unit.id, "cefr", startUnitId, passed) ||
    isUnitUnlocked(unit.id, "foundation", startUnitId, passed)
  );
}

export function nextLesson(row: ProfileRow, passed: Set<string>) {
  for (const track of parseTracks(row.tracks)) {
    for (const unit of unitsForTrack(track)) {
      if (!isUnitUnlocked(unit.id, track, row.startUnitId, passed)) continue;
      if (!passed.has(unit.id)) {
        return {
          track,
          id: unit.id,
          title: unit.title,
          titleVi: unit.titleVi,
          goal: unit.goal,
          level: unit.level,
          readingId: unit.readingId,
        };
      }
    }
  }
  return null;
}

function grant(userId: string, badgeId: string) {
  getDb()
    .insert(badge)
    .values({ userId, badgeId, earnedAt: new Date() })
    .onConflictDoNothing()
    .run();
}

function logEvent(
  userId: string,
  skill: string,
  itemKey: string | null,
  correct: boolean | null,
  xp: number,
  seconds: number,
  at = new Date(),
) {
  getDb()
    .insert(studyEvent)
    .values({
      id: crypto.randomUUID(),
      userId,
      day: studyDay(at),
      skill,
      itemKey,
      correct: correct === null ? null : correct ? 1 : 0,
      xp,
      seconds,
      createdAt: at,
    })
    .run();
  const days = getDb()
    .select({ day: studyEvent.day })
    .from(studyEvent)
    .where(eq(studyEvent.userId, userId))
    .groupBy(studyEvent.day)
    .all();
  const protectedDays = parseFreezeDays(getProfile(userId)?.freezeDays);
  if (streakFromDays(days.map((item) => item.day), studyDay(), protectedDays).count >= 7) grant(userId, "streak7");
}

function rememberMistake(userId: string, activity: Activity, response: string, correct: boolean, expected: string) {
  const db = getDb();
  const existing = db
    .select()
    .from(mistake)
    .where(and(eq(mistake.userId, userId), eq(mistake.itemKey, activity.id)))
    .get();
  if (!correct) {
    if (existing) {
      db.update(mistake)
        .set({
          timesWrong: existing.timesWrong + 1,
          resolved: false,
          userAnswer: response.slice(0, 500),
          expected,
          prompt: activity.prompt,
          payload: JSON.stringify(activity),
          updatedAt: new Date(),
        })
        .where(and(eq(mistake.userId, userId), eq(mistake.itemKey, activity.id)))
        .run();
    } else {
      db.insert(mistake)
        .values({
          userId,
          itemKey: activity.id,
          skill: activity.skill,
          prompt: activity.prompt,
          expected,
          userAnswer: response.slice(0, 500),
          payload: JSON.stringify(activity),
          timesWrong: 1,
          resolved: false,
          updatedAt: new Date(),
        })
        .run();
    }
    return;
  }
  if (existing) {
    db.update(mistake)
      .set({ resolved: true, updatedAt: new Date() })
      .where(and(eq(mistake.userId, userId), eq(mistake.itemKey, activity.id)))
      .run();
  }
}

function markStarted(userId: string, unitId: string) {
  const db = getDb();
  const existing = db
    .select()
    .from(unitProgress)
    .where(and(eq(unitProgress.userId, userId), eq(unitProgress.unitId, unitId)))
    .get();
  if (existing?.status === "passed") return;
  if (existing) {
    db.update(unitProgress)
      .set({ status: "started", updatedAt: new Date() })
      .where(and(eq(unitProgress.userId, userId), eq(unitProgress.unitId, unitId)))
      .run();
    return;
  }
  db.insert(unitProgress)
    .values({
      userId,
      unitId,
      status: "started",
      score: 0,
      correct: 0,
      total: 0,
      updatedAt: new Date(),
    })
    .run();
}

function awardSkill(userId: string, activity: Activity, correct: boolean) {
  if (!correct) return;
  if (activity.type === "dictation") grant(userId, "dictation");
  if (activity.type === "speak" || activity.skill === "speaking" || activity.skill === "pronunciation") {
    grant(userId, "speak");
  }
}

export function answerActivity(userId: string, activityId: string, response: string, seconds: number) {
  const activity = activityById.get(activityId);
  if (!activity) return { ok: false as const, error: "missing" };
  const clean = response.slice(0, 2000);
  const graded = gradeActivity(activity, clean);
  const xp = activity.skill === "speaking" && graded.correct ? 8 : graded.correct ? 10 : 4;
  logEvent(userId, activity.skill, activityId, graded.correct, xp, secondsOf(seconds));
  rememberMistake(userId, activity, clean, graded.correct, graded.expected);
  const unit = units.find((item) => item.activities.some((candidate) => candidate.id === activityId));
  if (unit) markStarted(userId, unit.id);
  awardSkill(userId, activity, graded.correct);
  return {
    ok: true as const,
    correct: graded.correct,
    expected: graded.expected,
    explain: activityNote(activity),
  };
}

export function submitCheckpoint(
  userId: string,
  unitId: string,
  answers: Record<string, string>,
  seconds: number,
) {
  const unit = unitById.get(unitId);
  if (!unit) return { ok: false as const, error: "missing" };
  const slice = secondsOf(seconds);
  const each = Math.max(1, Math.round(slice / Math.max(1, unit.checkpoint.length)));
  const sqlite = getSqlite();
  return sqlite.transaction(() => {
    let correct = 0;
    const details = unit.checkpoint.map((activity) => {
      const response = (answers[activity.id] ?? "").slice(0, 2000);
      const graded = gradeActivity(activity, response);
      if (graded.correct) correct += 1;
      const xp = graded.correct ? 10 : 4;
      logEvent(userId, activity.skill, activity.id, graded.correct, xp, each);
      rememberMistake(userId, activity, response, graded.correct, graded.expected);
      awardSkill(userId, activity, graded.correct);
      return {
        id: activity.id,
        correct: graded.correct,
        expected: graded.expected,
        explain: activityNote(activity),
      };
    });
    const total = unit.checkpoint.length;
    const score = total ? Math.round((correct / total) * 100) : 0;
    const passedNow = total > 0 && correct / total >= 0.8;
    const db = getDb();
    const existing = db
      .select()
      .from(unitProgress)
      .where(and(eq(unitProgress.userId, userId), eq(unitProgress.unitId, unitId)))
      .get();
    const passed = passedNow || existing?.status === "passed";
    const storedScore =
      existing?.status === "passed" || passedNow ? Math.max(existing?.score ?? 0, passedNow ? score : (existing?.score ?? 0)) : score;
    const values = {
      status: passed ? "passed" : "started",
      score: storedScore,
      correct,
      total,
      updatedAt: new Date(),
    };
    if (existing) {
      db.update(unitProgress)
        .set(values)
        .where(and(eq(unitProgress.userId, userId), eq(unitProgress.unitId, unitId)))
        .run();
    } else {
      db.insert(unitProgress)
        .values({ userId, unitId, ...values })
        .run();
    }
    if (passedNow) {
      logEvent(userId, "grammar", `${unitId}:pass`, true, 15, 1);
      grant(userId, "checkpoint");
      grant(userId, "lesson");
    }
    return { ok: true as const, correct, total, score, passed: passedNow, details };
  })();
}

export function applyPlacement(userId: string, answers: Record<string, string>) {
  let correct = 0;
  const details = placement.map((activity) => {
    const response = (answers[activity.id] ?? "").slice(0, 500);
    const graded = gradeActivity(activity, response);
    if (graded.correct) correct += 1;
    else rememberMistake(userId, activity, response, false, graded.expected);
    return { id: activity.id, correct: graded.correct, expected: graded.expected, explain: activityNote(activity) };
  });
  const level = levelFromScore(correct);
  const startUnitId = suggestedUnitId(level);
  getDb()
    .update(profile)
    .set({
      level,
      startUnitId,
      placementDone: true,
      placementScore: correct,
      onboardingDone: true,
      updatedAt: new Date(),
    })
    .where(eq(profile.userId, userId))
    .run();
  logEvent(userId, "grammar", "placement", null, 15, 120);
  grant(userId, "placement");
  return { ok: true as const, correct, total: placement.length, level, startUnitId, details };
}

export function savePrefs(
  userId: string,
  input: {
    displayName: string;
    dailyMinutes: number;
    accent: string;
    tracks: string[];
    level?: string;
    finish: boolean;
  },
) {
  const current = getProfile(userId);
  if (!current) return { ok: false as const };
  const tracks = input.tracks.filter(isTrackId);
  const level = input.level && isLevel(input.level) ? input.level : levelOf(current.level);
  const startUnitId =
    input.level && isLevel(input.level)
      ? suggestedUnitId(level)
      : current.startUnitId || (input.finish ? suggestedUnitId(level) : current.startUnitId);
  getDb()
    .update(profile)
    .set({
      displayName: input.displayName.trim().slice(0, 40) || "Bạn",
      dailyMinutes: isMinutes(input.dailyMinutes) ? input.dailyMinutes : 15,
      accent: accentOf(input.accent),
      tracks: JSON.stringify(tracks.length ? tracks : ["foundation"]),
      level,
      startUnitId,
      onboardingDone: input.finish ? true : current.onboardingDone,
      updatedAt: new Date(),
    })
    .where(eq(profile.userId, userId))
    .run();
  return { ok: true as const };
}

export function faceFrom(userId: string, wordKey: string, state = 0, current: Card | null = null): WordFace | null {
  const intervals = intervalSet(current);
  const known = wordById.get(wordKey);
  if (known) {
    return {
      wordKey: known.id,
      word: known.word,
      ipa: known.ipa,
      pos: known.pos,
      vi: known.vi,
      example: known.example,
      state,
      intervals,
    };
  }
  const saved = getDb()
    .select()
    .from(notebook)
    .where(and(eq(notebook.userId, userId), eq(notebook.wordKey, wordKey)))
    .get();
  if (!saved) return null;
  return {
    wordKey: saved.wordKey,
    word: saved.word,
    ipa: saved.ipa,
    pos: saved.pos,
    vi: saved.vi,
    example: saved.example,
    state,
    intervals,
  };
}

export function reviewWord(userId: string, wordKey: string, grade: ReviewGrade, probe?: "recall7"|"recall", at=new Date()) {
  if (![1, 2, 3, 4].includes(grade)) return { ok: false as const, error: "grade" };
  if (!faceFrom(userId, wordKey)) return { ok: false as const, error: "missing" };
  const db = getDb();
  const row = db
    .select()
    .from(card)
    .where(and(eq(card.userId, userId), eq(card.wordKey, wordKey)))
    .get();
  let next;
  try {
    next = schedule(row ? toFsrsCard(row) : null, grade, at);
  } catch {
    return { ok: false as const, error: "fsrs" };
  }
  const values = {
    userId,
    wordKey,
    due: next.due,
    stability: next.stability,
    difficulty: next.difficulty,
    scheduledDays: next.scheduled_days ?? 0,
    learningSteps: next.learning_steps ?? 0,
    reps: next.reps,
    lapses: next.lapses,
    state: Number(next.state),
    lastReview: next.last_review ?? null,
  };
  db.insert(card)
    .values(values)
    .onConflictDoUpdate({
      target: [card.userId, card.wordKey],
      set: {
        due: values.due,
        stability: values.stability,
        difficulty: values.difficulty,
        scheduledDays: values.scheduledDays,
        learningSteps: values.learningSteps,
        reps: values.reps,
        lapses: values.lapses,
        state: values.state,
        lastReview: values.lastReview,
      },
    })
    .run();
  logEvent(userId, probe??"vocab", wordKey, probe?grade>=3:null, probe?0:grade >= 3 ? 5 : 2, 12, at);
  const reviewed = db.select({ reps: card.reps }).from(card).where(eq(card.userId, userId)).all();
  if (reviewed.filter((item) => item.reps > 0).length >= 50) grant(userId, "words50");
  return { ok: true as const };
}

export function dueFaces(userId: string, limit: number, tag?: string) {
  const rows = getDb()
    .select()
    .from(card)
    .where(and(eq(card.userId, userId), lte(card.due, new Date())))
    .orderBy(asc(card.due))
    .limit(80)
    .all();
  const faces: WordFace[] = [];
  for (const row of rows) {
    const known = wordById.get(row.wordKey);
    if (tag && tag !== "all" && !known?.tags.includes(tag)) continue;
    const face = faceFrom(userId, row.wordKey, row.state, toFsrsCard(row));
    if (!face) continue;
    faces.push(face);
    if (faces.length >= limit) break;
  }
  return faces;
}

export function freshFaces(userId: string, limit: number, tag?: string) {
  const row = getProfile(userId);
  if (!row) return [];
  const seen = new Set(
    getDb()
      .select({ wordKey: card.wordKey })
      .from(card)
      .where(eq(card.userId, userId))
      .all()
      .map((item) => item.wordKey),
  );
  const passed = passedIds(userId);
  const next = nextLesson(row, passed);
  const pool: WordFace[] = [];
  const push = (face: WordFace | null) => {
    if (!face || seen.has(face.wordKey) || pool.some((item) => item.wordKey === face.wordKey)) return;
    pool.push(face);
  };
  if (next) {
    const unit = unitById.get(next.id);
    for (const wordId of unit?.words ?? []) {
      const known = wordById.get(wordId);
      if (tag && tag !== "all" && !known?.tags.includes(tag)) continue;
      push(faceFrom(userId, wordId));
    }
  }
  if (pool.length < limit) {
    const rank: Record<Level, number> = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
    const target = rank[levelOf(row.level)];
    const extra = words
      .filter((word) => !seen.has(word.id))
      .filter((word) => !tag || tag === "all" || word.tags.includes(tag))
      .sort((a, b) => Math.abs(rank[a.level] - target) - Math.abs(rank[b.level] - target));
    for (const word of extra) {
      push({
        wordKey: word.id,
        word: word.word,
        ipa: word.ipa,
        pos: word.pos,
        vi: word.vi,
        example: word.example,
        state: 0,
        intervals: intervalSet(null),
      });
      if (pool.length >= limit) break;
    }
  }
  return pool.slice(0, limit);
}

const STOP_WORDS = new Set(["the", "a", "an", "of", "to", "in", "on", "and", "or", "is", "are", "was", "were", "be", "it", "for", "with", "as", "at", "by", "from", "this", "that", "i", "you", "he", "she", "we", "they", "my", "your", "his", "her", "our", "their", "not", "but", "if", "so", "do", "did", "have", "has", "had"]);

export function passageWordStates(userId: string, text: string, paintAll = false) {
  const tokens = text.match(/[A-Za-z][A-Za-z'-]*/g) ?? [];
  const unique = [...new Set(tokens.map((token) => token.toLowerCase()))];
  const db = getDb();
  const rows = db.select({ wordKey: card.wordKey, state: card.state }).from(card).where(eq(card.userId, userId)).all();
  const byKey = new Map(rows.map((row) => [row.wordKey, row.state]));
  const notes = new Map(
    db
      .select({ word: notebook.word, wordKey: notebook.wordKey })
      .from(notebook)
      .where(eq(notebook.userId, userId))
      .all()
      .map((row) => [row.word.toLowerCase(), row.wordKey]),
  );
  const states: Record<string, "learning" | "new"> = {};
  for (const token of unique) {
    const known = findWord(token);
    const wordKey = known?.id ?? notes.get(token);
    if (!wordKey) {
      if (paintAll && token.length >= 3 && !STOP_WORDS.has(token)) states[token] = "new";
      continue;
    }
    const state = byKey.get(wordKey);
    if (state === 2) continue;
    states[token] = state === 1 || state === 3 ? "learning" : "new";
  }
  return states;
}

export function openMistakes(userId: string, limit: number) {
  const rows = getDb()
    .select()
    .from(mistake)
    .where(and(eq(mistake.userId, userId), eq(mistake.resolved, false)))
    .orderBy(desc(mistake.timesWrong))
    .limit(limit)
    .all();
  const activities: Activity[] = [];
  for (const row of rows) {
    const known = activityById.get(row.itemKey);
    if (known) {
      activities.push(known);
      continue;
    }
    try {
      const parsed = JSON.parse(row.payload) as Activity;
      if (parsed && typeof parsed === "object" && parsed.id && parsed.type) activities.push(parsed);
    } catch {
      continue;
    }
  }
  return activities;
}

function yearCells(today: string, secondsByDay: Map<string, number>) {
  const mondayThis = shiftDay(today, -weekdayIndex(today));
  const start = shiftDay(mondayThis, -52 * 7);
  return Array.from({ length: 53 * 7 }, (_, index) => {
    const day = shiftDay(start, index);
    const future = day > today;
    return { day: future ? "" : day, seconds: future ? 0 : (secondsByDay.get(day) ?? 0) };
  });
}

function snapshot(userId: string) {
  const events = getDb().select().from(studyEvent).where(eq(studyEvent.userId, userId)).all();
  const today = studyDay();
  const freezeDays = parseFreezeDays(getProfile(userId)?.freezeDays);
  const start = shiftDay(today, -13);
  const days = Array.from({ length: 14 }, (_, index) => ({
    day: shiftDay(start, index),
    seconds: 0,
    xp: 0,
  }));
  const slot = new Map(days.map((day, index) => [day.day, index]));
  const secondsByDay = new Map<string, number>();
  const skills = SKILLS.map((skill) => ({ skill, correct: 0, total: 0 }));
  const bySkill = new Map(skills.map((skill) => [skill.skill, skill]));
  const studyDays = new Set<string>();
  const wordsToday = new Set<string>();
  let xp = 0;
  let minutesToday = 0;
  for (const event of events) {
    xp += event.xp;
    studyDays.add(event.day);
    secondsByDay.set(event.day, (secondsByDay.get(event.day) ?? 0) + event.seconds);
    if (event.day === today) {
      minutesToday += event.seconds;
      if (event.skill === "vocab" && event.itemKey) wordsToday.add(event.itemKey);
    }
    const index = slot.get(event.day);
    if (index !== undefined) {
      days[index].seconds += event.seconds;
      days[index].xp += event.xp;
    }
    if (event.correct === null) continue;
    const bucket = bySkill.get(event.skill as (typeof SKILLS)[number]);
    if (!bucket) continue;
    bucket.total += 1;
    if (event.correct) bucket.correct += 1;
  }
  const streak = streakFromDays([...studyDays], today, freezeDays);
  return { days, skills, xp, minutesToday, streak, year: yearCells(today, secondsByDay), wordsToday: wordsToday.size, studyDays: [...studyDays], freezeDays };
}

export function dashboard(userId: string) {
  const row = getProfile(userId);
  if (!row) return null;
  const passed = passedIds(userId);
  const snap = snapshot(userId);
  const earned = getDb().select().from(badge).where(eq(badge.userId, userId)).all();
  const cardRows = getDb().select().from(card).where(eq(card.userId, userId)).all();
  const now = Date.now();
  const dueCount = cardRows.filter((item) => item.due.getTime() <= now).length;
  const remembered = cardRows.filter((item) => item.state === 2).length;
  const look = appearanceOf(row);
  const cardTarget = clamp(Math.round(row.dailyMinutes * 0.8), 5, 25);
  const mistakeTarget = clamp(Math.round(row.dailyMinutes / 5), 1, 6);
  const due = dueFaces(userId, cardTarget);
  const usingNew = due.length === 0;
  const cards = usingNew ? freshFaces(userId, Math.min(8, cardTarget)) : due;
  const today = studyDay();
  const vocabWeeks = knownByWeek(cardRows, today);
  const vocabMonths = knownByMonth(cardRows, today);
  const offer = freezeOffer(snap.studyDays, snap.freezeDays, look.streakFreezes, today);
  return {
    profile: row,
    level: levelOf(row.level),
    accent: accentOf(row.accent) as "us" | "uk",
    tracks: parseTracks(row.tracks),
    passed,
    ...snap,
    appearance: look,
    earned: earned.map((item) => item.badgeId),
    dueCount,
    remembered,
    totalCards: cardRows.length,
    cardTarget,
    mistakeTarget,
    cards,
    usingNew,
    mistakes: openMistakes(userId, mistakeTarget),
    next: nextLesson(row, passed),
    vocabWeeks,
    vocabMonths,
    canFreeze: offer.can,
  };
}

function knownByWeek(rows: { state: number; lastReview: Date | null }[], today: string) {
  const mondayThis = shiftDay(today, -weekdayIndex(today));
  const weeks = Array.from({ length: 8 }, (_, index) => {
    const start = shiftDay(mondayThis, (index - 7) * 7);
    return { start, label: start.slice(5), count: 0 };
  });
  const index = new Map(weeks.map((week, position) => [week.start, position]));
  for (const row of rows) {
    if (row.state !== 2 || !row.lastReview) continue;
    const day = studyDay(row.lastReview);
    const start = shiftDay(day, -weekdayIndex(day));
    const position = index.get(start);
    if (position === undefined) continue;
    weeks[position].count += 1;
  }
  return weeks;
}

function knownByMonth(rows: { state: number; lastReview: Date | null }[], today: string) {
  const months = Array.from({ length: 6 }, (_, index) => {
    const key = shiftMonth(today, index - 5);
    return { key, label: key, count: 0 };
  });
  const index = new Map(months.map((month, position) => [month.key, position]));
  for (const row of rows) {
    if (row.state !== 2 || !row.lastReview) continue;
    const key = studyDay(row.lastReview).slice(0, 7);
    const position = index.get(key);
    if (position === undefined) continue;
    months[position].count += 1;
  }
  return months;
}

export function queueWord(userId: string, wordKey: string) {
  const db = getDb();
  const row = db
    .select()
    .from(card)
    .where(and(eq(card.userId, userId), eq(card.wordKey, wordKey)))
    .get();
  const now = new Date();
  if (!row) {
    const fresh = freshCard(now);
    db.insert(card)
      .values({ userId, wordKey, ...fresh })
      .run();
    return;
  }
  if (row.due.getTime() > now.getTime()) {
    db.update(card)
      .set({ due: now })
      .where(and(eq(card.userId, userId), eq(card.wordKey, wordKey)))
      .run();
  }
}

export function weaknessReport(userId: string) {
  const rows = getDb()
    .select()
    .from(mistake)
    .where(and(eq(mistake.userId, userId), eq(mistake.resolved, false)))
    .all();
  const groups = new Map<WeaknessId, { id: WeaknessId; label: string; count: number; sample: string }>();
  for (const row of rows) {
    const id = classifyMistake({
      skill: row.skill,
      prompt: row.prompt,
      expected: row.expected,
      userAnswer: row.userAnswer,
      itemKey: row.itemKey,
    });
    const current = groups.get(id) ?? { id, label: WEAKNESS_VI[id], count: 0, sample: row.prompt };
    current.count += row.timesWrong;
    groups.set(id, current);
  }
  return [...groups.values()].sort((a, b) => b.count - a.count);
}

export function bathLines(userId: string, limit = 12) {
  const due = dueFaces(userId, limit);
  const faces = due.length ? due : freshFaces(userId, Math.min(limit, 12));
  return faces.map((face) => ({ en: face.word, vi: face.vi, example: face.example }));
}

export function listDocs(userId: string) {
  return getDb().select().from(readingDoc).where(eq(readingDoc.userId, userId)).orderBy(desc(readingDoc.createdAt)).all();
}

export function getDoc(userId: string, id: string) {
  return getDb()
    .select()
    .from(readingDoc)
    .where(and(eq(readingDoc.userId, userId), eq(readingDoc.id, id)))
    .get();
}

export function saveDoc(userId: string, input: { title: string; kind: string; source: string; body: string }) {
  const body = input.body.trim().slice(0, 12000);
  if (body.length < 40) return { ok: false as const };
  const id = crypto.randomUUID();
  getDb()
    .insert(readingDoc)
    .values({
      id,
      userId,
      title: input.title.trim().slice(0, 140) || "Bài đọc",
      kind: input.kind.slice(0, 16),
      source: input.source.slice(0, 300),
      body,
      createdAt: new Date(),
    })
    .run();
  return { ok: true as const, id };
}

export function removeDoc(userId: string, id: string) {
  getDb()
    .delete(readingDoc)
    .where(and(eq(readingDoc.userId, userId), eq(readingDoc.id, id)))
    .run();
}

export function listSubtitleSets(userId: string) {
  return getDb().select().from(subtitleSet).where(eq(subtitleSet.userId, userId)).orderBy(desc(subtitleSet.createdAt)).all();
}

export function getSubtitleSet(userId: string, id: string) {
  const row = getDb()
    .select()
    .from(subtitleSet)
    .where(and(eq(subtitleSet.userId, userId), eq(subtitleSet.id, id)))
    .get();
  if (!row) return null;
  return { ...row, parsed: readCues(row.cues) };
}

export function saveSubtitleSet(userId: string, input: { title: string; youtubeId: string; cues: Cue[] }) {
  if (!input.cues.length && !input.youtubeId) return { ok: false as const };
  const id = crypto.randomUUID();
  getDb()
    .insert(subtitleSet)
    .values({
      id,
      userId,
      youtubeId: input.youtubeId.slice(0, 16),
      title: input.title.trim().slice(0, 140) || "Phụ đề",
      cues: JSON.stringify(input.cues.slice(0, 80)),
      createdAt: new Date(),
    })
    .run();
  return { ok: true as const, id };
}

export function removeSubtitleSet(userId: string, id: string) {
  getDb()
    .delete(subtitleSet)
    .where(and(eq(subtitleSet.userId, userId), eq(subtitleSet.id, id)))
    .run();
}

export function saveWordClip(
  userId: string,
  input: { wordKey: string; kind: string; ref: string; startMs: number; endMs: number; sentence: string; vi: string },
) {
  getDb()
    .insert(wordClip)
    .values({
      userId,
      wordKey: input.wordKey,
      kind: input.kind === "youtube" ? "youtube" : "speech",
      ref: input.ref.slice(0, 80),
      startMs: Math.max(0, Math.round(input.startMs)),
      endMs: Math.max(0, Math.round(input.endMs)),
      sentence: input.sentence.slice(0, 240),
      vi: input.vi.slice(0, 240),
    })
    .onConflictDoUpdate({
      target: [wordClip.userId, wordClip.wordKey],
      set: {
        kind: input.kind === "youtube" ? "youtube" : "speech",
        ref: input.ref.slice(0, 80),
        startMs: Math.max(0, Math.round(input.startMs)),
        endMs: Math.max(0, Math.round(input.endMs)),
        sentence: input.sentence.slice(0, 240),
        vi: input.vi.slice(0, 240),
      },
    })
    .run();
}

export function pinCueWord(
  userId: string,
  input: { word: string; vi: string; ipa?: string; pos?: string; sentence: string; kind: string; ref: string; startMs: number; endMs: number },
) {
  const found = findWord(input.word);
  const saved = found
    ? addLexiconWord(userId, found.id)
    : saveCustomWord(userId, {
        word: input.word,
        vi: input.vi || "Chưa có nghĩa trong sổ",
        ipa: input.ipa,
        pos: input.pos,
        example: input.sentence,
      });
  if (!saved.ok) return { ok: false as const };
  queueWord(userId, saved.wordKey);
  saveWordClip(userId, {
    wordKey: saved.wordKey,
    kind: input.kind,
    ref: input.ref,
    startMs: input.startMs,
    endMs: input.endMs,
    sentence: input.sentence || found?.example || input.word,
    vi: input.vi || found?.vi || "",
  });
  return { ok: true as const, wordKey: saved.wordKey };
}

export function listNotebook(userId: string) {
  const rows = getDb().select().from(notebook).where(eq(notebook.userId, userId)).orderBy(desc(notebook.createdAt)).all();
  const db = getDb();
  const states = new Map(
    db
      .select({ wordKey: card.wordKey, state: card.state })
      .from(card)
      .where(eq(card.userId, userId))
      .all()
      .map((item) => [item.wordKey, item.state]),
  );
  const clips = new Map(
    db
      .select()
      .from(wordClip)
      .where(eq(wordClip.userId, userId))
      .all()
      .map((item) => [item.wordKey, item]),
  );
  return rows.map((row) => ({ ...row, state: states.get(row.wordKey) ?? 0, clip: clips.get(row.wordKey) ?? null }));
}

export function addLexiconWord(userId: string, wordKey: string) {
  const word = wordById.get(wordKey);
  if (!word) return { ok: false as const };
  getDb()
    .insert(notebook)
    .values({
      userId,
      wordKey: word.id,
      word: word.word,
      ipa: word.ipa,
      pos: word.pos,
      vi: word.vi,
      example: word.example,
      createdAt: new Date(),
    })
    .onConflictDoNothing()
    .run();
  return { ok: true as const, wordKey: word.id };
}

export function saveCustomWord(
  userId: string,
  input: { word: string; vi: string; ipa?: string; example?: string; pos?: string },
) {
  const word = input.word.trim().slice(0, 80);
  const key = `c:${slugWord(word)}`;
  if (!word || key === "c:") return { ok: false as const };
  getDb()
    .insert(notebook)
    .values({
      userId,
      wordKey: key,
      word,
      ipa: (input.ipa ?? "").slice(0, 80),
      pos: (input.pos ?? "").slice(0, 32),
      vi: input.vi.trim().slice(0, 240),
      example: (input.example ?? "").slice(0, 240),
      createdAt: new Date(),
    })
    .onConflictDoUpdate({
      target: [notebook.userId, notebook.wordKey],
      set: {
        word,
        ipa: (input.ipa ?? "").slice(0, 80),
        pos: (input.pos ?? "").slice(0, 32),
        vi: input.vi.trim().slice(0, 240),
        example: (input.example ?? "").slice(0, 240),
      },
    })
    .run();
  return { ok: true as const, wordKey: key };
}

export function removeNotebook(userId: string, wordKey: string) {
  getDb()
    .delete(notebook)
    .where(and(eq(notebook.userId, userId), eq(notebook.wordKey, wordKey)))
    .run();
}

export function saveReading(userId: string, passageId: string, wpm: number, seconds: number) {
  if (!passageById.has(passageId)) return { ok: false as const };
  const clean = clamp(Math.round(wpm), 1, 600);
  getDb()
    .insert(readingStat)
    .values({
      id: crypto.randomUUID(),
      userId,
      passageId,
      wpm: clean,
      createdAt: new Date(),
    })
    .run();
  logEvent(userId, "reading", passageId, null, 8, secondsOf(seconds));
  return { ok: true as const, wpm: clean };
}

export function latestWpm(userId: string, passageId: string) {
  return (
    getDb()
      .select()
      .from(readingStat)
      .where(and(eq(readingStat.userId, userId), eq(readingStat.passageId, passageId)))
      .orderBy(desc(readingStat.createdAt))
      .get() ?? null
  );
}

export function saveWriting(userId: string, promptId: string, body: string, feedback: string | null) {
  const prompt = promptById.get(promptId);
  if (!prompt) return { ok: false as const };
  const text = body.trim().slice(0, 8000);
  const total = countWords(text);
  getDb()
    .insert(writing)
    .values({
      id: crypto.randomUUID(),
      userId,
      promptId,
      body: text,
      feedback,
      createdAt: new Date(),
    })
    .run();
  logEvent(userId, "writing", promptId, total >= prompt.minWords, 20, clamp(total, 20, 600));
  grant(userId, "write");
  return { ok: true as const, words: total };
}

export function recentWritings(userId: string) {
  return getDb().select().from(writing).where(eq(writing.userId, userId)).orderBy(desc(writing.createdAt)).limit(8).all();
}

export function practiceLine(
  userId: string,
  kind: "dictation" | "speak",
  say: string,
  heard: string,
  seconds: number,
) {
  const line = say.trim().slice(0, 400);
  if (!line) return { ok: false as const, error: "empty" };
  const activity: Activity =
    kind === "dictation"
      ? { id: `line:dictation:${slugWord(line)}`, type: "dictation", skill: "listening", prompt: "Chép lại câu vừa nghe.", say: line }
      : {
          id: `line:speak:${slugWord(line)}`,
          type: "speak",
          skill: "speaking",
          prompt: "Đọc câu mẫu.",
          say: line,
          tip: "Nghe rồi nhại. Máy so transcript, không chấm từng âm vị.",
        };
  const clean = heard.slice(0, 2000);
  const graded = gradeActivity(activity, clean);
  const xp = kind === "speak" && graded.correct ? 8 : graded.correct ? 10 : 4;
  logEvent(userId, activity.skill, activity.id, graded.correct, xp, secondsOf(seconds));
  rememberMistake(userId, activity, clean, graded.correct, graded.expected);
  awardSkill(userId, activity, graded.correct);
  return { ok: true as const, correct: graded.correct, expected: graded.expected, explain: activityNote(activity) };
}

export function tutorHistory(userId: string, limit = 12) {
  return getDb()
    .select()
    .from(tutorMessage)
    .where(eq(tutorMessage.userId, userId))
    .orderBy(desc(tutorMessage.createdAt))
    .limit(limit)
    .all()
    .reverse();
}

export function addTutorMessage(userId: string, role: "user" | "assistant", content: string) {
  const text = content.trim().slice(0, 8000);
  if (!text) return;
  getDb()
    .insert(tutorMessage)
    .values({
      id: crypto.randomUUID(),
      userId,
      role,
      content: text,
      createdAt: new Date(),
    })
    .run();
}

export function recentMistakeLines(userId: string) {
  return getDb()
    .select()
    .from(mistake)
    .where(and(eq(mistake.userId, userId), eq(mistake.resolved, false)))
    .orderBy(desc(mistake.updatedAt))
    .limit(5)
    .all()
    .map((row) => `${row.prompt} → ${row.expected}`);
}

export function wordOfDay(day = studyDay()) {
  let hash = 0;
  for (const char of day) hash = (hash * 33 + char.charCodeAt(0)) >>> 0;
  return words[hash % words.length];
}

export function missingKeywords(promptId: string, body: string) {
  const prompt = promptById.get(promptId);
  if (!prompt) return [];
  const text = normalizeAnswer(body);
  return prompt.keywords.filter((word) => word && !text.includes(normalizeAnswer(word)));
}

export function protectStreak(userId: string) {
  const row = getProfile(userId);
  if (!row) return { ok: false as const, message: "Chưa có hồ sơ." };
  const look = appearanceOf(row);
  const events = getDb()
    .select({ day: studyEvent.day })
    .from(studyEvent)
    .where(eq(studyEvent.userId, userId))
    .groupBy(studyEvent.day)
    .all();
  const offer = freezeOffer(
    events.map((item) => item.day),
    look.freezeDays,
    look.streakFreezes,
  );
  if (!offer.can) return { ok: false as const, message: "Chưa cần bảo vệ chuỗi, hoặc đã hết lượt." };
  const freezeDays = [...look.freezeDays, offer.yesterday];
  getDb()
    .update(profile)
    .set({
      streakFreezes: look.streakFreezes - 1,
      freezeDays: JSON.stringify(freezeDays),
      updatedAt: new Date(),
    })
    .where(eq(profile.userId, userId))
    .run();
  const count = streakFromDays(events.map((item) => item.day), studyDay(), freezeDays).count;
  if (count >= 7) grant(userId, "streak7");
  return { ok: true as const, count, left: look.streakFreezes - 1 };
}

export function saveAppearance(
  userId: string,
  input: { theme: string; fontSize: string; showIpa: boolean; dailyWords: number },
) {
  const current = getProfile(userId);
  if (!current) return { ok: false as const };
  getDb()
    .update(profile)
    .set({
      theme: input.theme === "dark" ? "dark" : "light",
      fontSize: isFontSize(input.fontSize) ? input.fontSize : "md",
      showIpa: Boolean(input.showIpa),
      dailyWords: clamp(Math.round(input.dailyWords), 5, 80),
      updatedAt: new Date(),
    })
    .where(eq(profile.userId, userId))
    .run();
  return { ok: true as const };
}

export function listMarks(userId: string, passageId: string) {
  return getDb()
    .select()
    .from(passageMark)
    .where(and(eq(passageMark.userId, userId), eq(passageMark.passageId, passageId)))
    .orderBy(desc(passageMark.createdAt))
    .all();
}

export function addMark(userId: string, passageId: string, kind: string, quote: string, body: string) {
  if (!passageById.has(passageId)) return { ok: false as const };
  const markKind = kind === "note" ? "note" : "highlight";
  const text = (markKind === "note" ? body : quote).trim();
  if (text.length < 2) return { ok: false as const };
  const id = crypto.randomUUID();
  getDb()
    .insert(passageMark)
    .values({
      id,
      userId,
      passageId,
      kind: markKind,
      quote: quote.trim().slice(0, 400),
      body: body.trim().slice(0, 800),
      createdAt: new Date(),
    })
    .run();
  return { ok: true as const, id };
}

export function removeMark(userId: string, id: string) {
  getDb()
    .delete(passageMark)
    .where(and(eq(passageMark.userId, userId), eq(passageMark.id, id)))
    .run();
}

export function submitMock(userId: string, paperId: string, answers: Record<string, string>, seconds: number) {
  const paper = mockById.get(paperId);
  if (!paper) return { ok: false as const };
  const slice = secondsOf(seconds);
  const each = Math.max(1, Math.round(slice / Math.max(1, paper.activityIds.length)));
  const details: { selected?:string;transcript?:string; id: string; prompt: string; correct: boolean; expected: string; explain: string }[] = [];
  let correct = 0;
  for (const id of paper.activityIds) {
    const activity = activityById.get(id);
    if (!activity) continue;
    const response = (answers[id] ?? "").slice(0, 2000);
    const graded = gradeActivity(activity, response);
    if (graded.correct) correct += 1;
    logEvent(userId, activity.skill, activity.id, graded.correct, graded.correct ? 10 : 4, each);
    rememberMistake(userId, activity, response, graded.correct, graded.expected);
    details.push({
      ...(paperId.startsWith("mock-toeic-") && (activity.type==="choice"||activity.type==="listen") ? {selected:response ? activity.options[Number(response)]??response : "",transcript:activity.type==="listen"&&!graded.correct?activity.say:undefined}:{}),
      id,
      prompt: activity.prompt,
      correct: graded.correct,
      expected: graded.expected,
      explain: activityNote(activity),
    });
  }
  const total = details.length;
  const score = total ? Math.round((correct / total) * 100) : 0;
  getDb()
    .insert(mockAttempt)
    .values({
      id: crypto.randomUUID(),
      userId,
      paperId,
      title: paper.title,
      correct,
      total,
      score,
      seconds: slice,
      detail: JSON.stringify(details),
      createdAt: new Date(),
    })
    .run();
  if (score >= 80) grant(userId, "mock");
  return { ok: true as const, correct, total, score, details };
}

export function listMocks(userId: string, toeic = false) {
  return getDb()
    .select()
    .from(mockAttempt)
    .where(and(eq(mockAttempt.userId, userId), toeic ? like(mockAttempt.paperId, "mock-toeic-%") : undefined))
    .orderBy(desc(mockAttempt.createdAt))
    .limit(toeic ? 40 : 12)
    .all()
    .map((row) => ({
      ...row,
      details: parseDetails(row.detail),
    }));
}

function parseDetails(raw: string) {
  try {
    const value = JSON.parse(raw) as unknown;
    if (!Array.isArray(value)) return [];
    return value.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const row = item as {selected?:unknown;transcript?:unknown; id?: unknown; prompt?: unknown; correct?: unknown; expected?: unknown; explain?: unknown };
      return [
        {
          id: String(row.id ?? ""),
          selected:typeof row.selected==="string"?row.selected:undefined,
          transcript:typeof row.transcript==="string"?row.transcript:undefined,
          prompt: String(row.prompt ?? ""),
          correct: Boolean(row.correct),
          expected: String(row.expected ?? ""),
          explain: String(row.explain ?? ""),
        },
      ];
    });
  } catch {
    return [];
  }
}

function clip(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function boolOf(value: unknown) {
  if (value === true || value === 1 || value === "1" || value === "dung" || value === "Đúng" || value === "true") return true;
  if (value === false || value === 0 || value === "0" || value === "sai" || value === "Sai" || value === "false") return false;
  return null;
}

function asImportedActivity(raw: unknown, id: string): Activity | null {
  if (!raw || typeof raw !== "object") return null;
  const row = raw as Record<string, unknown>;
  const type = typeof row.type === "string" ? row.type : "";
  const skill: Skill = typeof row.skill === "string" && (SKILLS as readonly string[]).includes(row.skill) ? (row.skill as Skill) : "vocab";
  const prompt = clip(row.prompt, 400);
  const explain = clip(row.explain, 400);
  if (!prompt) return null;
  if (type === "choice" || type === "listen") {
    const options = Array.isArray(row.options) ? row.options.map((item) => clip(item, 200)).filter(Boolean).slice(0, 6) : [];
    const answer = Number(row.answer);
    if (options.length < 2 || !Number.isInteger(answer) || answer < 0 || answer >= options.length) return null;
    if (type === "listen") {
      const say = clip(row.say, 400);
      if (!say) return null;
      return { id, type: "listen", skill: "listening", prompt, say, options, answer, explain };
    }
    return { id, type: "choice", skill, prompt, options, answer, explain };
  }
  if (type === "fill") {
    const answers = Array.isArray(row.answers)
      ? row.answers.map((item) => clip(item, 200)).filter(Boolean).slice(0, 6)
      : clip(row.answer, 200)
            .split("|")
            .map((item) => item.trim())
            .filter(Boolean);
    if (!answers.length) return null;
    return { id, type: "fill", skill, prompt, answers, explain };
  }
  if (type === "order") {
    const answer = clip(row.answer, 400);
    if (!answer) return null;
    return { id, type: "order", skill, prompt, answer, explain };
  }
  if (type === "fix") {
    const wrong = clip(row.wrong, 400);
    const answer = clip(row.answer, 400);
    if (!wrong || !answer) return null;
    return { id, type: "fix", skill, prompt, wrong, answer, explain };
  }
  if (type === "bool") {
    const answer = boolOf(row.answer);
    if (answer === null) return null;
    return { id, type: "bool", skill, prompt, answer, explain };
  }
  if (type === "sort") {
    const lines = Array.isArray(row.lines)
      ? row.lines.map((item) => clip(item, 200)).filter(Boolean).slice(0, 8)
      : clip(row.answer, 800)
          .split("|")
          .map((item) => item.trim())
          .filter(Boolean);
    if (lines.length < 2) return null;
    return { id, type: "sort", skill, prompt, lines, explain };
  }
  if (type === "match" && Array.isArray(row.pairs)) {
    const pairs = row.pairs.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const pair = item as { left?: unknown; right?: unknown };
      const left = clip(pair.left, 120);
      const right = clip(pair.right, 120);
      return left && right ? [{ left, right }] : [];
    });
    if (pairs.length < 2) return null;
    return { id, type: "match", skill, prompt, pairs: pairs.slice(0, 6) };
  }
  return null;
}

export function listUserItems(userId: string) {
  return getDb()
    .select()
    .from(userItem)
    .where(eq(userItem.userId, userId))
    .orderBy(desc(userItem.createdAt))
    .limit(40)
    .all()
    .flatMap((row) => {
      try {
        const activity = asImportedActivity(JSON.parse(row.payload), row.id);
        return activity ? [activity] : [];
      } catch {
        return [];
      }
    });
}

export function gradeImported(userId: string, itemId: string, response: string) {
  const row = getDb()
    .select()
    .from(userItem)
    .where(and(eq(userItem.userId, userId), eq(userItem.id, itemId)))
    .get();
  if (!row) return { ok: false as const };
  let activity: Activity | null = null;
  try {
    activity = asImportedActivity(JSON.parse(row.payload), row.id);
  } catch {
    activity = null;
  }
  if (!activity) return { ok: false as const };
  const clean = response.slice(0, 2000);
  const graded = gradeActivity(activity, clean);
  logEvent(userId, activity.skill, activity.id, graded.correct, graded.correct ? 10 : 4, 20);
  rememberMistake(userId, activity, clean, graded.correct, graded.expected);
  return { ok: true as const, correct: graded.correct, expected: graded.expected, explain: activityNote(activity) };
}

export function importWordRows(userId: string, rows: { word: string; ipa?: string; pos?: string; vi?: string; example?: string }[]) {
  let saved = 0;
  for (const row of rows.slice(0, 500)) {
    const word = row.word.trim().slice(0, 80);
    if (!word) continue;
    const known = findWord(word);
    if (known) addLexiconWord(userId, known.id);
    else {
      const custom = saveCustomWord(userId, {
        word,
        vi: row.vi ?? "",
        ipa: row.ipa,
        pos: row.pos,
        example: row.example,
      });
      if (!custom.ok) continue;
    }
    saved += 1;
  }
  return saved;
}

export function importQuestionValues(userId: string, rows: unknown[]) {
  let saved = 0;
  for (const raw of rows.slice(0, 200)) {
    const id = `uq:${crypto.randomUUID()}`;
    const activity = asImportedActivity(raw, id);
    if (!activity) continue;
    getDb()
      .insert(userItem)
      .values({ id, userId, payload: JSON.stringify(activity), createdAt: new Date() })
      .run();
    saved += 1;
  }
  return saved;
}

function stamp(value: Date | null | undefined) {
  return value ? value.getTime() : null;
}

export function exportBundle(userId: string) {
  const db = getDb();
  const keyId = ensureKeyId(userId);
  const row = getProfile(userId);
  return {
    kind: "ranh-backup" as const,
    version: 1,
    keyId,
    exportedAt: Date.now(),
    profile: row
      ? {
          displayName: row.displayName,
          level: row.level,
          dailyMinutes: row.dailyMinutes,
          accent: row.accent,
          tracks: JSON.stringify(row.tracks),
          theme: row.theme,
          fontSize: row.fontSize,
          showIpa: row.showIpa,
          dailyWords: row.dailyWords,
          streakFreezes: row.streakFreezes,
          freezeDays: row.freezeDays,
          placementDone: row.placementDone,
          placementScore: row.placementScore,
          startUnitId: row.startUnitId,
          onboardingDone: row.onboardingDone,
          keyId,
        }
      : null,
    notebook: db.select().from(notebook).where(eq(notebook.userId, userId)).all().map((item) => ({ ...item, createdAt: stamp(item.createdAt) })),
    cards: db.select().from(card).where(eq(card.userId, userId)).all().map((item) => ({
      ...item,
      due: stamp(item.due),
      lastReview: stamp(item.lastReview),
    })),
    progress: db.select().from(unitProgress).where(eq(unitProgress.userId, userId)).all().map((item) => ({ ...item, updatedAt: stamp(item.updatedAt) })),
    mistakes: db.select().from(mistake).where(eq(mistake.userId, userId)).all().map((item) => ({ ...item, updatedAt: stamp(item.updatedAt) })),
    events: db.select().from(studyEvent).where(eq(studyEvent.userId, userId)).all().map((item) => ({ ...item, createdAt: stamp(item.createdAt) })),
    writings: db.select().from(writing).where(eq(writing.userId, userId)).all().map((item) => ({ ...item, createdAt: stamp(item.createdAt) })),
    badges: db.select().from(badge).where(eq(badge.userId, userId)).all().map((item) => ({ ...item, earnedAt: stamp(item.earnedAt) })),
    readings: db.select().from(readingStat).where(eq(readingStat.userId, userId)).all().map((item) => ({ ...item, createdAt: stamp(item.createdAt) })),
    marks: db.select().from(passageMark).where(eq(passageMark.userId, userId)).all().map((item) => ({ ...item, createdAt: stamp(item.createdAt) })),
    mocks: db.select().from(mockAttempt).where(eq(mockAttempt.userId, userId)).all().map((item) => ({ ...item, createdAt: stamp(item.createdAt) })),
    questions: db.select().from(userItem).where(eq(userItem.userId, userId)).all().map((item) => ({ ...item, createdAt: stamp(item.createdAt) })),
    docs: db.select().from(readingDoc).where(eq(readingDoc.userId, userId)).all().map((item) => ({ ...item, createdAt: stamp(item.createdAt) })),
    subtitles: db.select().from(subtitleSet).where(eq(subtitleSet.userId, userId)).all().map((item) => ({ ...item, createdAt: stamp(item.createdAt) })),
    clips: db.select().from(wordClip).where(eq(wordClip.userId, userId)).all(),
  };
}

function when(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) return new Date(value);
  if (typeof value === "string" && value) {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) return date;
  }
  return null;
}

function textOf(value: unknown, max: number) {
  return typeof value === "string" ? value.slice(0, max) : "";
}

function tracksText(value: unknown, fallback: string) {
  if (typeof value === "string" && value.trim()) return value.slice(0, 200);
  if (Array.isArray(value)) {
    const names = value.filter((item): item is string => typeof item === "string").slice(0, 8);
    return JSON.stringify(names.length ? names : ["foundation"]);
  }
  return fallback;
}

export function importBundle(userId: string, raw: unknown, typedKey = "") {
  if (!raw || typeof raw !== "object" || (raw as { kind?: unknown }).kind !== "ranh-backup") {
    return { ok: false as const, message: "File này không phải bản sao lưu của Wiuedu." };
  }
  const bundle = raw as Record<string, unknown>;
  const nested = bundle.profile && typeof bundle.profile === "object" ? (bundle.profile as Record<string, unknown>).keyId : "";
  const fileKey = typeof bundle.keyId === "string" && bundle.keyId.trim() ? bundle.keyId.trim() : typeof nested === "string" ? nested.trim() : "";
  if (!fileKey || fileKey !== typedKey.trim()) {
    return {
      ok: false as const,
      message: "Key ID không khớp file. Gõ đúng mã trong file, rồi chọn lại. Gõ mã không kèm file thì không kéo được dữ liệu.",
    };
  }
  const db = getDb();
  const current = getProfile(userId);
  if (!current) return { ok: false as const, message: "Chưa có hồ sơ." };
  const incoming = bundle.profile && typeof bundle.profile === "object" ? (bundle.profile as Record<string, unknown>) : null;
  if (incoming) {
    const look = appearanceOf({
      theme: textOf(incoming.theme, 20),
      fontSize: textOf(incoming.fontSize, 8),
      showIpa: incoming.showIpa !== false,
      dailyWords: Number(incoming.dailyWords),
      streakFreezes: Math.max(current.streakFreezes, Number(incoming.streakFreezes) || 0),
      freezeDays: JSON.stringify([...new Set([...parseFreezeDays(current.freezeDays), ...parseFreezeDays(textOf(incoming.freezeDays, 2000))])]),
    });
    const level = typeof incoming.level === "string" && isLevel(incoming.level) ? incoming.level : levelOf(current.level);
    db.update(profile)
      .set({
        displayName: textOf(incoming.displayName, 40) || current.displayName,
        level,
        dailyMinutes: isMinutes(Number(incoming.dailyMinutes)) ? Number(incoming.dailyMinutes) : current.dailyMinutes,
        accent: accentOf(textOf(incoming.accent, 8)),
        tracks: tracksText(incoming.tracks, current.tracks),
        theme: look.theme,
        fontSize: look.fontSize,
        showIpa: look.showIpa,
        dailyWords: look.dailyWords,
        streakFreezes: look.streakFreezes,
        freezeDays: look.freezeDays.length ? JSON.stringify(look.freezeDays) : current.freezeDays,
        placementDone: current.placementDone || incoming.placementDone === true,
        placementScore: current.placementScore ?? (typeof incoming.placementScore === "number" ? incoming.placementScore : null),
        startUnitId: textOf(incoming.startUnitId, 80) || current.startUnitId,
        onboardingDone: current.onboardingDone || incoming.onboardingDone === true,
        keyId: fileKey,
        updatedAt: new Date(),
      })
      .where(eq(profile.userId, userId))
      .run();
  }

  for (const item of Array.isArray(bundle.notebook) ? bundle.notebook : []) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const wordKey = textOf(row.wordKey, 80);
    const word = textOf(row.word, 80);
    if (!wordKey || !word) continue;
    db.insert(notebook)
      .values({
        userId,
        wordKey,
        word,
        ipa: textOf(row.ipa, 80),
        pos: textOf(row.pos, 32),
        vi: textOf(row.vi, 240),
        example: textOf(row.example, 240),
        createdAt: when(row.createdAt) ?? new Date(),
      })
      .onConflictDoUpdate({
        target: [notebook.userId, notebook.wordKey],
        set: { word, ipa: textOf(row.ipa, 80), pos: textOf(row.pos, 32), vi: textOf(row.vi, 240), example: textOf(row.example, 240) },
      })
      .run();
  }

  for (const item of Array.isArray(bundle.cards) ? bundle.cards : []) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const wordKey = textOf(row.wordKey, 80);
    const due = when(row.due);
    if (!wordKey || !due) continue;
    const existing = db.select().from(card).where(and(eq(card.userId, userId), eq(card.wordKey, wordKey))).get();
    const incomingReview = when(row.lastReview)?.getTime() ?? 0;
    if (existing && (existing.lastReview?.getTime() ?? 0) > incomingReview) continue;
    const values = {
      userId,
      wordKey,
      due,
      stability: Number(row.stability) || 0,
      difficulty: Number(row.difficulty) || 0,
      scheduledDays: Number(row.scheduledDays) || 0,
      learningSteps: Number(row.learningSteps) || 0,
      reps: Number(row.reps) || 0,
      lapses: Number(row.lapses) || 0,
      state: Number(row.state) || 0,
      lastReview: when(row.lastReview),
    };
    db.insert(card)
      .values(values)
      .onConflictDoUpdate({
        target: [card.userId, card.wordKey],
        set: values,
      })
      .run();
  }

  for (const item of Array.isArray(bundle.progress) ? bundle.progress : []) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const unitId = textOf(row.unitId, 80);
    if (!unitId) continue;
    const existing = db.select().from(unitProgress).where(and(eq(unitProgress.userId, userId), eq(unitProgress.unitId, unitId))).get();
    const incomingAt = when(row.updatedAt)?.getTime() ?? 0;
    const passed = existing?.status === "passed" || row.status === "passed";
    const score = Math.max(existing?.score ?? 0, Number(row.score) || 0);
    const newer = !existing || incomingAt >= (existing.updatedAt?.getTime() ?? 0);
    const values = {
      status: passed ? "passed" : textOf(row.status, 20) || existing?.status || "started",
      score,
      correct: newer ? Number(row.correct) || 0 : (existing?.correct ?? 0),
      total: newer ? Number(row.total) || 0 : (existing?.total ?? 0),
      updatedAt: new Date(Math.max(incomingAt, existing?.updatedAt?.getTime() ?? 0) || Date.now()),
    };
    db.insert(unitProgress)
      .values({ userId, unitId, ...values })
      .onConflictDoUpdate({ target: [unitProgress.userId, unitProgress.unitId], set: values })
      .run();
  }

  for (const item of Array.isArray(bundle.mistakes) ? bundle.mistakes : []) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const itemKey = textOf(row.itemKey, 120);
    if (!itemKey) continue;
    const existing = db.select().from(mistake).where(and(eq(mistake.userId, userId), eq(mistake.itemKey, itemKey))).get();
    const incomingAt = when(row.updatedAt)?.getTime() ?? 0;
    if (existing && (existing.updatedAt?.getTime() ?? 0) > incomingAt) continue;
    const values = {
      userId,
      itemKey,
      skill: textOf(row.skill, 40) || "vocab",
      prompt: textOf(row.prompt, 400),
      expected: textOf(row.expected, 400),
      userAnswer: textOf(row.userAnswer, 500),
      payload: textOf(row.payload, 4000) || "{}",
      timesWrong: Math.max(existing?.timesWrong ?? 0, Number(row.timesWrong) || 1),
      resolved: row.resolved === true || row.resolved === 1,
      updatedAt: when(row.updatedAt) ?? new Date(),
    };
    db.insert(mistake)
      .values(values)
      .onConflictDoUpdate({
        target: [mistake.userId, mistake.itemKey],
        set: values,
      })
      .run();
  }

  for (const item of Array.isArray(bundle.events) ? bundle.events : []) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const id = textOf(row.id, 80);
    const day = textOf(row.day, 10);
    if (!id || !/^\d{4}-\d{2}-\d{2}$/.test(day)) continue;
    db.insert(studyEvent)
      .values({
        id,
        userId,
        day,
        skill: textOf(row.skill, 40) || "vocab",
        itemKey: textOf(row.itemKey, 120) || null,
        correct: row.correct === null || row.correct === undefined ? null : row.correct ? 1 : 0,
        xp: Number(row.xp) || 0,
        seconds: Number(row.seconds) || 0,
        createdAt: when(row.createdAt) ?? new Date(),
      })
      .onConflictDoNothing()
      .run();
  }

  for (const item of Array.isArray(bundle.writings) ? bundle.writings : []) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const id = textOf(row.id, 80);
    if (!id) continue;
    db.insert(writing)
      .values({
        id,
        userId,
        promptId: textOf(row.promptId, 80) || "imported",
        body: textOf(row.body, 8000),
        feedback: textOf(row.feedback, 8000) || null,
        createdAt: when(row.createdAt) ?? new Date(),
      })
      .onConflictDoNothing()
      .run();
  }

  for (const item of Array.isArray(bundle.badges) ? bundle.badges : []) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const badgeId = textOf(row.badgeId, 40);
    if (!badgeId) continue;
    db.insert(badge)
      .values({ userId, badgeId, earnedAt: when(row.earnedAt) ?? new Date() })
      .onConflictDoNothing()
      .run();
  }

  for (const item of Array.isArray(bundle.readings) ? bundle.readings : []) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const id = textOf(row.id, 80);
    if (!id) continue;
    db.insert(readingStat)
      .values({
        id,
        userId,
        passageId: textOf(row.passageId, 80),
        wpm: Number(row.wpm) || 0,
        createdAt: when(row.createdAt) ?? new Date(),
      })
      .onConflictDoNothing()
      .run();
  }

  for (const item of Array.isArray(bundle.marks) ? bundle.marks : []) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const id = textOf(row.id, 80);
    if (!id) continue;
    db.insert(passageMark)
      .values({
        id,
        userId,
        passageId: textOf(row.passageId, 80),
        kind: textOf(row.kind, 20) || "note",
        quote: textOf(row.quote, 400),
        body: textOf(row.body, 800),
        createdAt: when(row.createdAt) ?? new Date(),
      })
      .onConflictDoNothing()
      .run();
  }

  for (const item of Array.isArray(bundle.mocks) ? bundle.mocks : []) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const id = textOf(row.id, 80);
    if (!id) continue;
    db.insert(mockAttempt)
      .values({
        id,
        userId,
        paperId: textOf(row.paperId, 80),
        title: textOf(row.title, 120),
        correct: Number(row.correct) || 0,
        total: Number(row.total) || 0,
        score: Number(row.score) || 0,
        seconds: Number(row.seconds) || 0,
        detail: textOf(row.detail, 20000) || "[]",
        createdAt: when(row.createdAt) ?? new Date(),
      })
      .onConflictDoNothing()
      .run();
  }

  for (const item of Array.isArray(bundle.questions) ? bundle.questions : []) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const id = textOf(row.id, 80);
    const payload = textOf(row.payload, 4000);
    if (!id || !payload) continue;
    db.insert(userItem)
      .values({ id, userId, payload, createdAt: when(row.createdAt) ?? new Date() })
      .onConflictDoNothing()
      .run();
  }

  for (const item of Array.isArray(bundle.docs) ? bundle.docs : []) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const id = textOf(row.id, 80);
    const body = textOf(row.body, 12000);
    if (!id || body.length < 40) continue;
    db.insert(readingDoc)
      .values({
        id,
        userId,
        title: textOf(row.title, 140) || "Bài đọc",
        kind: textOf(row.kind, 16) || "paste",
        source: textOf(row.source, 300),
        body,
        createdAt: when(row.createdAt) ?? new Date(),
      })
      .onConflictDoNothing()
      .run();
  }

  for (const item of Array.isArray(bundle.subtitles) ? bundle.subtitles : []) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const id = textOf(row.id, 80);
    if (!id) continue;
    db.insert(subtitleSet)
      .values({
        id,
        userId,
        youtubeId: textOf(row.youtubeId, 16),
        title: textOf(row.title, 140) || "Phụ đề",
        cues: textOf(row.cues, 40000) || "[]",
        createdAt: when(row.createdAt) ?? new Date(),
      })
      .onConflictDoNothing()
      .run();
  }

  for (const item of Array.isArray(bundle.clips) ? bundle.clips : []) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const wordKey = textOf(row.wordKey, 80);
    if (!wordKey) continue;
    db.insert(wordClip)
      .values({
        userId,
        wordKey,
        kind: textOf(row.kind, 16) === "youtube" ? "youtube" : "speech",
        ref: textOf(row.ref, 80),
        startMs: Number(row.startMs) || 0,
        endMs: Number(row.endMs) || 0,
        sentence: textOf(row.sentence, 240),
        vi: textOf(row.vi, 240),
      })
      .onConflictDoNothing()
      .run();
  }

  return { ok: true as const, message: "Đã gộp bản sao lưu. XP cộng theo sự kiện mới, điểm và chuỗi giữ mức cao hơn." };
}

function questionFromRecord(record: Record<string, string>) {
  const options = [record.a, record.b, record.c, record.d, record.optiona, record.optionb, record.optionc, record.optiond].filter(Boolean);
  return {
    type: (record.type || record.dang || record["dạng"] || "").toLowerCase(),
    skill: record.skill || "vocab",
    prompt: record.prompt || record.question || "",
    answer: record.answer || record.dap || "",
    explain: record.explain || record.giai || "",
    wrong: record.wrong || "",
    say: record.say || "",
    options,
    lines: (record.answer || "").split("|").map((item) => item.trim()).filter(Boolean),
  };
}

export function importTable(userId: string, rows: Record<string, string>[]) {
  if (!rows.length) return { ok: false as const, message: "File không có dòng nào." };
  const sample = rows[0];
  const keys = Object.keys(sample);
  const isQuestion = keys.some((key) => key === "type" || key === "dang" || key === "dạng" || key === "prompt");
  if (isQuestion) {
    const saved = importQuestionValues(userId, rows.map(questionFromRecord));
    return saved
      ? { ok: true as const, message: `Đã thêm ${saved} câu vào ngân hàng của bạn.` }
      : { ok: false as const, message: "Không đọc được câu nào. Cần cột type, prompt và answer." };
  }
  const saved = importWordRows(
    userId,
    rows.map((row) => ({
      word: row.word || row.tu || row["từ"] || "",
      ipa: row.ipa || "",
      pos: row.pos || "",
      vi: row.vi || row.nghia || row["nghĩa"] || "",
      example: row.example || row.vidu || row["ví dụ"] || "",
    })),
  );
  return saved
    ? { ok: true as const, message: `Đã lưu ${saved} từ vào sổ.` }
    : { ok: false as const, message: "Không thấy cột word." };
}
