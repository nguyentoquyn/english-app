import "server-only";

import { randomBytes } from "node:crypto";
import { eq } from "drizzle-orm";
import { profile } from "@/db/schema";
import { getDb } from "@/lib/db";

const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function makeKeyId() {
  const bytes = randomBytes(8);
  let out = "";
  for (const byte of bytes) out += alphabet[byte % alphabet.length];
  return out;
}

export function ensureKeyId(userId: string) {
  const db = getDb();
  const row = db.select({ keyId: profile.keyId }).from(profile).where(eq(profile.userId, userId)).get();
  if (!row) return "";
  if (row.keyId) return row.keyId;
  const keyId = makeKeyId();
  db.update(profile).set({ keyId, updatedAt: new Date() }).where(eq(profile.userId, userId)).run();
  return keyId;
}
