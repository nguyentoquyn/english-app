export const FONT_SIZES = ["sm", "md", "lg", "xl"] as const;
export type FontSize = (typeof FONT_SIZES)[number];

export function isFontSize(value: string): value is FontSize {
  return (FONT_SIZES as readonly string[]).includes(value);
}

export function parseFreezeDays(raw: string | null | undefined) {
  try {
    const value = JSON.parse(raw || "[]") as unknown;
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is string => typeof item === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item));
  } catch {
    return [];
  }
}

export function cardStatus(state: number | null | undefined) {
  if (state === 2) return "Đã thuộc";
  if (state === 1 || state === 3) return "Đang học";
  return "Mới";
}

export function appearanceOf(row: {
  theme?: string | null;
  fontSize?: string | null;
  showIpa?: boolean | null;
  dailyWords?: number | null;
  streakFreezes?: number | null;
  freezeDays?: string | null;
}) {
  const fontSize = row.fontSize && isFontSize(row.fontSize) ? row.fontSize : "md";
  const dailyWords = Number.isFinite(row.dailyWords) ? Math.min(80, Math.max(5, Math.round(row.dailyWords ?? 10))) : 10;
  return {
    theme: row.theme === "dark" ? "dark" : "light",
    fontSize,
    showIpa: row.showIpa !== false,
    dailyWords,
    streakFreezes: Math.max(0, row.streakFreezes ?? 2),
    freezeDays: parseFreezeDays(row.freezeDays),
  };
}
