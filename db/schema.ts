import { integer, primaryKey, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const user = sqliteTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: integer("emailVerified", { mode: "boolean" }).notNull().default(false),
  image: text("image"),
  isAnonymous: integer("isAnonymous", { mode: "boolean" }).default(false),
  createdAt: integer("createdAt", { mode: "timestamp_ms" }).notNull(),
  updatedAt: integer("updatedAt", { mode: "timestamp_ms" }).notNull(),
});

export const session = sqliteTable("session", {
  id: text("id").primaryKey(),
  expiresAt: integer("expiresAt", { mode: "timestamp_ms" }).notNull(),
  token: text("token").notNull().unique(),
  createdAt: integer("createdAt", { mode: "timestamp_ms" }).notNull(),
  updatedAt: integer("updatedAt", { mode: "timestamp_ms" }).notNull(),
  ipAddress: text("ipAddress"),
  userAgent: text("userAgent"),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = sqliteTable("account", {
  id: text("id").primaryKey(),
  accountId: text("accountId").notNull(),
  providerId: text("providerId").notNull(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("accessToken"),
  refreshToken: text("refreshToken"),
  idToken: text("idToken"),
  accessTokenExpiresAt: integer("accessTokenExpiresAt", { mode: "timestamp_ms" }),
  refreshTokenExpiresAt: integer("refreshTokenExpiresAt", { mode: "timestamp_ms" }),
  scope: text("scope"),
  password: text("password"),
  createdAt: integer("createdAt", { mode: "timestamp_ms" }).notNull(),
  updatedAt: integer("updatedAt", { mode: "timestamp_ms" }).notNull(),
});

export const verification = sqliteTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: integer("expiresAt", { mode: "timestamp_ms" }).notNull(),
  createdAt: integer("createdAt", { mode: "timestamp_ms" }).notNull(),
  updatedAt: integer("updatedAt", { mode: "timestamp_ms" }).notNull(),
});

export const profile = sqliteTable("profile", {
  userId: text("userId")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  displayName: text("displayName").notNull().default("Bạn"),
  level: text("level").notNull().default("A1"),
  dailyMinutes: integer("dailyMinutes").notNull().default(15),
  accent: text("accent").notNull().default("us"),
  tracks: text("tracks").notNull().default("[\"foundation\"]"),
  onboardingDone: integer("onboardingDone", { mode: "boolean" }).notNull().default(false),
  placementDone: integer("placementDone", { mode: "boolean" }).notNull().default(false),
  placementScore: integer("placementScore"),
  startUnitId: text("startUnitId"),
  theme: text("theme").notNull().default("light"),
  fontSize: text("fontSize").notNull().default("md"),
  showIpa: integer("showIpa", { mode: "boolean" }).notNull().default(true),
  dailyWords: integer("dailyWords").notNull().default(10),
  streakFreezes: integer("streakFreezes").notNull().default(2),
  freezeDays: text("freezeDays").notNull().default("[]"),
  keyId: text("keyId"),
  updatedAt: integer("updatedAt", { mode: "timestamp_ms" }).notNull(),
});

export const card = sqliteTable(
  "card",
  {
    userId: text("userId")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    wordKey: text("wordKey").notNull(),
    due: integer("due", { mode: "timestamp_ms" }).notNull(),
    stability: real("stability").notNull().default(0),
    difficulty: real("difficulty").notNull().default(0),
    scheduledDays: real("scheduledDays").notNull().default(0),
    learningSteps: integer("learningSteps").notNull().default(0),
    reps: integer("reps").notNull().default(0),
    lapses: integer("lapses").notNull().default(0),
    state: integer("state").notNull().default(0),
    lastReview: integer("lastReview", { mode: "timestamp_ms" }),
  },
  (t) => [primaryKey({ columns: [t.userId, t.wordKey] })],
);

export const notebook = sqliteTable(
  "notebook",
  {
    userId: text("userId")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    wordKey: text("wordKey").notNull(),
    word: text("word").notNull(),
    ipa: text("ipa").notNull().default(""),
    pos: text("pos").notNull().default(""),
    vi: text("vi").notNull().default(""),
    example: text("example").notNull().default(""),
    createdAt: integer("createdAt", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.wordKey] })],
);

export const unitProgress = sqliteTable(
  "unit_progress",
  {
    userId: text("userId")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    unitId: text("unitId").notNull(),
    status: text("status").notNull().default("open"),
    score: integer("score").notNull().default(0),
    correct: integer("correct").notNull().default(0),
    total: integer("total").notNull().default(0),
    updatedAt: integer("updatedAt", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.unitId] })],
);

export const mistake = sqliteTable(
  "mistake",
  {
    userId: text("userId")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    itemKey: text("itemKey").notNull(),
    skill: text("skill").notNull(),
    prompt: text("prompt").notNull(),
    expected: text("expected").notNull().default(""),
    userAnswer: text("userAnswer").notNull().default(""),
    payload: text("payload").notNull(),
    timesWrong: integer("timesWrong").notNull().default(1),
    resolved: integer("resolved", { mode: "boolean" }).notNull().default(false),
    updatedAt: integer("updatedAt", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.itemKey] })],
);

export const studyEvent = sqliteTable("study_event", {
  id: text("id").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  day: text("day").notNull(),
  skill: text("skill").notNull(),
  itemKey: text("itemKey"),
  correct: integer("correct"),
  xp: integer("xp").notNull().default(0),
  seconds: integer("seconds").notNull().default(0),
  createdAt: integer("createdAt", { mode: "timestamp_ms" }).notNull(),
});

export const writing = sqliteTable("writing", {
  id: text("id").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  promptId: text("promptId").notNull(),
  body: text("body").notNull(),
  feedback: text("feedback"),
  createdAt: integer("createdAt", { mode: "timestamp_ms" }).notNull(),
});

export const badge = sqliteTable(
  "badge",
  {
    userId: text("userId")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    badgeId: text("badgeId").notNull(),
    earnedAt: integer("earnedAt", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.badgeId] })],
);

export const tutorMessage = sqliteTable("tutor_message", {
  id: text("id").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  role: text("role").notNull(),
  content: text("content").notNull(),
  createdAt: integer("createdAt", { mode: "timestamp_ms" }).notNull(),
});

export const passageMark = sqliteTable("passage_mark", {
  id: text("id").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  passageId: text("passageId").notNull(),
  kind: text("kind").notNull(),
  quote: text("quote").notNull().default(""),
  body: text("body").notNull().default(""),
  createdAt: integer("createdAt", { mode: "timestamp_ms" }).notNull(),
});

export const mockAttempt = sqliteTable("mock_attempt", {
  id: text("id").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  paperId: text("paperId").notNull(),
  title: text("title").notNull(),
  correct: integer("correct").notNull().default(0),
  total: integer("total").notNull().default(0),
  score: integer("score").notNull().default(0),
  seconds: integer("seconds").notNull().default(0),
  detail: text("detail").notNull().default("[]"),
  createdAt: integer("createdAt", { mode: "timestamp_ms" }).notNull(),
});

export const userItem = sqliteTable("user_item", {
  id: text("id").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  payload: text("payload").notNull(),
  createdAt: integer("createdAt", { mode: "timestamp_ms" }).notNull(),
});

export const readingStat = sqliteTable("reading_stat", {
  id: text("id").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  passageId: text("passageId").notNull(),
  wpm: integer("wpm").notNull(),
  createdAt: integer("createdAt", { mode: "timestamp_ms" }).notNull(),
});

export const readingDoc = sqliteTable("reading_doc", {
  id: text("id").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  kind: text("kind").notNull(),
  source: text("source").notNull().default(""),
  body: text("body").notNull(),
  createdAt: integer("createdAt", { mode: "timestamp_ms" }).notNull(),
});

export const subtitleSet = sqliteTable("subtitle_set", {
  id: text("id").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  youtubeId: text("youtubeId").notNull().default(""),
  title: text("title").notNull(),
  cues: text("cues").notNull().default("[]"),
  createdAt: integer("createdAt", { mode: "timestamp_ms" }).notNull(),
});

export const wordClip = sqliteTable(
  "word_clip",
  {
    userId: text("userId")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    wordKey: text("wordKey").notNull(),
    kind: text("kind").notNull(),
    ref: text("ref").notNull().default(""),
    startMs: integer("startMs").notNull().default(0),
    endMs: integer("endMs").notNull().default(0),
    sentence: text("sentence").notNull().default(""),
    vi: text("vi").notNull().default(""),
  },
  (t) => [primaryKey({ columns: [t.userId, t.wordKey] })],
);

export const authTables = { user, session, account, verification };

export const appTables = {
  user,
  session,
  account,
  verification,
  profile,
  card,
  notebook,
  unitProgress,
  mistake,
  studyEvent,
  writing,
  badge,
  tutorMessage,
  readingStat,
  passageMark,
  mockAttempt,
  userItem,
  readingDoc,
  subtitleSet,
  wordClip,
};
