import "server-only";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { profile } from "@/db/schema";
import { auth } from "@/lib/auth";
import { getDb } from "@/lib/db";

const DEFAULT_TRACKS = JSON.stringify(["foundation"]);

export async function currentSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function requireUser() {
  const session = await currentSession();
  if (!session) return null;
  const db = getDb();
  let row = db.select().from(profile).where(eq(profile.userId, session.user.id)).get();
  if (!row) {
    db.insert(profile)
      .values({
        userId: session.user.id,
        displayName: "Bạn",
        level: "A1",
        dailyMinutes: 15,
        accent: "us",
        tracks: DEFAULT_TRACKS,
        onboardingDone: false,
        placementDone: false,
        updatedAt: new Date(),
      })
      .run();
    row = db.select().from(profile).where(eq(profile.userId, session.user.id)).get();
  }
  if (!row) return null;
  return { session, profile: row };
}

export function isGuestUser(user: { isAnonymous?: boolean | null }) {
  return Boolean(user.isAnonymous);
}

export async function requireLearner() {
  const user = await requireUser();
  if (!user) redirect("/vao-hoc");
  return user;
}
