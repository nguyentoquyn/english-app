import { createEmptyCard, fsrs, type Card } from "ts-fsrs";

const scheduler = fsrs();

export type ReviewGrade = 1 | 2 | 3 | 4;

export function schedule(current: Card | null, grade: ReviewGrade, now = new Date()) {
  const card = current ?? createEmptyCard(now);
  return scheduler.next(card, now, grade).card;
}

export type IntervalSet = { again: string; hard: string; good: string; easy: string };

export function intervalLabel(ms: number) {
  const minutes = Math.round(ms / 60000);
  if (minutes < 1) return "<1 phút";
  if (minutes < 60) return `${minutes} phút`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return hours <= 1 ? "1 giờ" : `${hours} giờ`;
  const days = Math.round(hours / 24);
  return days <= 1 ? "1 ngày" : `${days} ngày`;
}

export function intervalSet(current: Card | null, now = new Date()): IntervalSet {
  const label = (grade: ReviewGrade) => {
    try {
      const next = schedule(current, grade, now);
      return intervalLabel(next.due.getTime() - now.getTime());
    } catch {
      return "";
    }
  };
  return { again: label(1), hard: label(2), good: label(3), easy: label(4) };
}

export function freshCard(now = new Date()) {
  const card = createEmptyCard(now);
  return {
    due: now,
    stability: Number(card.stability) || 0,
    difficulty: Number(card.difficulty) || 0,
    scheduledDays: Number(card.scheduled_days) || 0,
    learningSteps: Number(card.learning_steps) || 0,
    reps: card.reps ?? 0,
    lapses: card.lapses ?? 0,
    state: Number(card.state) || 0,
    lastReview: null as Date | null,
  };
}

export function toFsrsCard(row: {
  due: Date;
  stability: number;
  difficulty: number;
  scheduledDays: number;
  learningSteps: number;
  reps: number;
  lapses: number;
  state: number;
  lastReview: Date | null;
}): Card {
  return {
    due: row.due,
    stability: row.stability,
    difficulty: row.difficulty,
    scheduled_days: row.scheduledDays,
    learning_steps: row.learningSteps,
    reps: row.reps,
    lapses: row.lapses,
    state: row.state as Card["state"],
    last_review: row.lastReview ?? undefined,
  };
}
