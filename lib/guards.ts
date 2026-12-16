import { LEVELS, TRACK_IDS, type Level, type TrackId } from "@/content/types";

export const MINUTES = [5, 10, 15, 30] as const;
export type DailyMinutes = (typeof MINUTES)[number];

export function isLevel(value: string): value is Level {
  return (LEVELS as readonly string[]).includes(value);
}

export function isTrackId(value: string): value is TrackId {
  return (TRACK_IDS as readonly string[]).includes(value);
}

export function isMinutes(value: number): value is DailyMinutes {
  return (MINUTES as readonly number[]).includes(value);
}
