import "server-only";

import { eq } from "drizzle-orm";
import { profile } from "@/db/schema";
import { getDb, getSqlite } from "@/lib/db";

const CHILD_TABLES = [
  "card",
  "notebook",
  "unit_progress",
  "mistake",
  "badge",
  "word_clip",
] as const;

export function transferProgress(fromId: string, toId: string) {
  if (!fromId || !toId || fromId === toId) return;
  const db = getDb();
  const sqlite = getSqlite();

  const run = sqlite.transaction(() => {
    const from = db.select().from(profile).where(eq(profile.userId, fromId)).get();
    const to = db.select().from(profile).where(eq(profile.userId, toId)).get();
    if (from && to && !to.onboardingDone && from.onboardingDone) {
      db.update(profile)
        .set({
          displayName: from.displayName,
          level: from.level,
          dailyMinutes: from.dailyMinutes,
          accent: from.accent,
          tracks: from.tracks,
          onboardingDone: from.onboardingDone,
          placementDone: from.placementDone,
          placementScore: from.placementScore,
          startUnitId: from.startUnitId,
          theme: from.theme,
          fontSize: from.fontSize,
          showIpa: from.showIpa,
          dailyWords: from.dailyWords,
          streakFreezes: Math.max(to.streakFreezes, from.streakFreezes),
          freezeDays: from.freezeDays,
          updatedAt: new Date(),
        })
        .where(eq(profile.userId, toId))
        .run();
    }

    for (const table of CHILD_TABLES) {
      const columns = sqlite
        .prepare(`PRAGMA table_info(${table})`)
        .all() as { name: string }[];
      const names = columns.map((c) => c.name).filter((name) => name !== "userId");
      const insertCols = ["userId", ...names].join(", ");
      const selectCols = names.join(", ");
      sqlite
        .prepare(
          `INSERT OR IGNORE INTO ${table} (${insertCols}) SELECT ?, ${selectCols} FROM ${table} WHERE userId = ?`,
        )
        .run(toId, fromId);
      sqlite.prepare(`DELETE FROM ${table} WHERE userId = ?`).run(fromId);
    }

    for (const table of ["study_event", "writing", "tutor_message", "reading_stat", "passage_mark", "mock_attempt", "user_item", "reading_doc", "subtitle_set"]) {
      sqlite.prepare(`UPDATE ${table} SET userId = ? WHERE userId = ?`).run(toId, fromId);
    }

    db.delete(profile).where(eq(profile.userId, fromId)).run();
  });

  run();
}
