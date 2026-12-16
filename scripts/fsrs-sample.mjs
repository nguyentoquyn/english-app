import { createEmptyCard, fsrs } from "ts-fsrs";
import { mkdirSync, writeFileSync } from "node:fs";

const nowMs = 1_700_000_000_000;
const now = new Date(nowMs);
const scheduler = fsrs();
const empty = createEmptyCard(now);

function face(card) {
  return {
    due: card.due.getTime(),
    stability: Number(card.stability) || 0,
    difficulty: Number(card.difficulty) || 0,
    scheduledDays: Number(card.scheduled_days) || 0,
    learningSteps: Number(card.learning_steps) || 0,
    reps: card.reps ?? 0,
    lapses: card.lapses ?? 0,
    state: Number(card.state) || 0,
    lastReview: card.last_review ? new Date(card.last_review).getTime() : null,
  };
}

const fresh = [1, 2, 3, 4].map((grade) => ({
  grade,
  card: face(scheduler.next(empty, now, grade).card),
}));

const afterGood = scheduler.next(empty, now, 3).card;
const tenMinutes = new Date(nowMs + 10 * 60 * 1000);
const second = {
  grade: 3,
  at: tenMinutes.getTime(),
  card: face(scheduler.next(afterGood, tenMinutes, 3).card),
};

const afterEasy = scheduler.next(empty, now, 4).card;
const nextDay = new Date(nowMs + 86_400_000);
const review = {
  grade: 1,
  at: nextDay.getTime(),
  card: face(scheduler.next(afterEasy, nextDay, 1).card),
};

const out = { now: nowMs, fresh, second, review };
const target = new URL("../mobile/android/app/src/test/resources/fsrs-sample.json", import.meta.url);
mkdirSync(new URL(".", target), { recursive: true });
writeFileSync(target, JSON.stringify(out, null, 2));
console.log("fsrs-sample", fresh.map((row) => ({ grade: row.grade, state: row.card.state, due: row.card.due, s: row.card.stability })));
