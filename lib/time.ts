const ZONE = "Asia/Ho_Chi_Minh";

export function studyDay(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function shiftDay(day: string, delta: number) {
  const [year, month, date] = day.split("-").map(Number);
  const utc = new Date(Date.UTC(year, month - 1, date));
  utc.setUTCDate(utc.getUTCDate() + delta);
  return utc.toISOString().slice(0, 10);
}

export function previousDay(day: string) {
  return shiftDay(day, -1);
}

export function formatMinutes(seconds: number) {
  const minutes = Math.round(seconds / 60);
  if (minutes < 1) return "dưới 1 phút";
  return `${minutes} phút`;
}

export function weekdayIndex(day: string) {
  const [year, month, date] = day.split("-").map(Number);
  const utc = new Date(Date.UTC(year, month - 1, date));
  return (utc.getUTCDay() + 6) % 7;
}

export function shiftMonth(day: string, delta: number) {
  const [year, month] = day.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1 + delta, 1));
  return date.toISOString().slice(0, 7);
}

export function streakFromDays(days: string[], today = studyDay(), protectedDays: string[] = []) {
  const have = new Set([...days, ...protectedDays]);
  let cursor = today;
  if (!have.has(cursor)) {
    cursor = previousDay(today);
    if (!have.has(cursor)) return { count: 0, studiedToday: false };
  }
  let count = 0;
  while (have.has(cursor)) {
    count += 1;
    cursor = previousDay(cursor);
  }
  return { count, studiedToday: have.has(today) };
}

export function freezeOffer(studyDays: string[], protectedDays: string[], freezes: number, today = studyDay()) {
  const yesterday = previousDay(today);
  const before = previousDay(yesterday);
  const studied = new Set(studyDays);
  const frozen = new Set(protectedDays);
  const can =
    freezes > 0 &&
    !studied.has(yesterday) &&
    !frozen.has(yesterday) &&
    (studied.has(before) || frozen.has(before));
  return { can, yesterday };
}
