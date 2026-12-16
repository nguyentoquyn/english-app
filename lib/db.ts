import "server-only";

import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { appTables } from "@/db/schema";
import { SCHEMA_SQL } from "@/lib/sql";

type Bag = {
  sqlite: Database.Database;
  db: ReturnType<typeof drizzle<typeof appTables>>;
};

const globalForDb = globalThis as unknown as { __rannh?: Bag };

function open(): Bag {
  const dir = process.env.WIU_DATABASE_DIR || path.join(process.cwd(), "data");
  fs.mkdirSync(dir, { recursive: true });
  const sqlite = new Database(path.join(dir, "app.db"));
  sqlite.pragma("journal_mode = WAL");
  sqlite.pragma("foreign_keys = ON");
  sqlite.exec(SCHEMA_SQL);
  ensureColumns(sqlite);
  const db = drizzle(sqlite, { schema: appTables });
  return { sqlite, db };
}

function ensureColumns(sqlite: Database.Database) {
  const add = (table: string, name: string, definition: string) => {
    const cols = sqlite.prepare(`PRAGMA table_info(${table})`).all() as { name: string }[];
    if (cols.some((col) => col.name === name)) return;
    sqlite.exec(`ALTER TABLE ${table} ADD COLUMN ${name} ${definition}`);
  };
  add("profile", "theme", "TEXT NOT NULL DEFAULT 'light'");
  add("profile", "fontSize", "TEXT NOT NULL DEFAULT 'md'");
  add("profile", "showIpa", "INTEGER NOT NULL DEFAULT 1");
  add("profile", "dailyWords", "INTEGER NOT NULL DEFAULT 10");
  add("profile", "streakFreezes", "INTEGER NOT NULL DEFAULT 2");
  add("profile", "freezeDays", "TEXT NOT NULL DEFAULT '[]'");
  add("profile", "keyId", "TEXT");
}

function bag() {
  if (!globalForDb.__rannh) globalForDb.__rannh = open();
  return globalForDb.__rannh;
}

export function getDb() {
  return bag().db;
}

export function getSqlite() {
  return bag().sqlite;
}
