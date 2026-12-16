import "server-only";

import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { anonymous } from "better-auth/plugins";
import { eq } from "drizzle-orm";
import { authTables, profile } from "@/db/schema";
import { getDb } from "@/lib/db";
import { transferProgress } from "@/lib/transfer";

const baseURL = process.env.BETTER_AUTH_URL || "http://localhost:3000";

export const auth = betterAuth({
  baseURL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: process.env.WIU_DATABASE_DIR ? [baseURL] : [baseURL, "http://localhost:3000", "http://127.0.0.1:3000"],
  database: drizzleAdapter(getDb(), {
    provider: "sqlite",
    schema: authTables,
    camelCase: true,
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    autoSignIn: true,
  },
  databaseHooks: {
    user: {
      create: {
        after: async (created) => {
          const db = getDb();
          const existing = db
            .select({ id: profile.userId })
            .from(profile)
            .where(eq(profile.userId, created.id))
            .get();
          if (existing) return;
          const name = created.name && created.name !== "Anonymous" ? created.name : "Bạn";
          db.insert(profile)
            .values({
              userId: created.id,
              displayName: name,
              level: "A1",
              dailyMinutes: 15,
              accent: "us",
              tracks: JSON.stringify(["foundation"]),
              onboardingDone: false,
              placementDone: false,
              updatedAt: new Date(),
            })
            .run();
        },
      },
    },
  },
  plugins: [
    anonymous({
      generateName: () => "Bạn",
      onLinkAccount: async ({ anonymousUser, newUser }) => {
        transferProgress(anonymousUser.user.id, newUser.user.id);
      },
    }),
    nextCookies(),
  ],
});
