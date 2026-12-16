import { createEmptyCard, fsrs } from "ts-fsrs";

const scheduler = fsrs();

function toCard(raw, now) {
  if (!raw) return createEmptyCard(now);
  return {
    due: new Date(raw.due),
    stability: Number(raw.stability) || 0,
    difficulty: Number(raw.difficulty) || 0,
    scheduled_days: Number(raw.scheduledDays) || 0,
    learning_steps: Number(raw.learningSteps) || 0,
    reps: Number(raw.reps) || 0,
    lapses: Number(raw.lapses) || 0,
    state: Number(raw.state) || 0,
    last_review: raw.lastReview ? new Date(raw.lastReview) : undefined,
  };
}

globalThis.WiueduFsrs = {
  next(raw, grade, nowMs) {
    const now = new Date(nowMs);
    const card = scheduler.next(toCard(raw, now), now, grade).card;
    return {
      due: card.due.getTime(),
      stability: Number(card.stability) || 0,
      difficulty: Number(card.difficulty) || 0,
      scheduledDays: Number(card.scheduled_days) || 0,
      learningSteps: Number(card.learning_steps) || 0,
      reps: card.reps ?? 0,
      lapses: card.lapses ?? 0,
      state: Number(card.state) || 0,
      lastReview: card.last_review ? new Date(card.last_review).getTime() : nowMs,
    };
  },
};
