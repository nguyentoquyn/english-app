export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS user (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  emailVerified INTEGER NOT NULL DEFAULT 0,
  image TEXT,
  isAnonymous INTEGER DEFAULT 0,
  createdAt INTEGER NOT NULL,
  updatedAt INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS session (
  id TEXT PRIMARY KEY,
  expiresAt INTEGER NOT NULL,
  token TEXT NOT NULL UNIQUE,
  createdAt INTEGER NOT NULL,
  updatedAt INTEGER NOT NULL,
  ipAddress TEXT,
  userAgent TEXT,
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS session_userId ON session(userId);

CREATE TABLE IF NOT EXISTS account (
  id TEXT PRIMARY KEY,
  accountId TEXT NOT NULL,
  providerId TEXT NOT NULL,
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  accessToken TEXT,
  refreshToken TEXT,
  idToken TEXT,
  accessTokenExpiresAt INTEGER,
  refreshTokenExpiresAt INTEGER,
  scope TEXT,
  password TEXT,
  createdAt INTEGER NOT NULL,
  updatedAt INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS account_userId ON account(userId);
CREATE UNIQUE INDEX IF NOT EXISTS account_provider ON account(providerId, accountId);

CREATE TABLE IF NOT EXISTS verification (
  id TEXT PRIMARY KEY,
  identifier TEXT NOT NULL,
  value TEXT NOT NULL,
  expiresAt INTEGER NOT NULL,
  createdAt INTEGER NOT NULL,
  updatedAt INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS verification_identifier ON verification(identifier);

CREATE TABLE IF NOT EXISTS profile (
  userId TEXT PRIMARY KEY REFERENCES user(id) ON DELETE CASCADE,
  displayName TEXT NOT NULL DEFAULT 'Bạn',
  level TEXT NOT NULL DEFAULT 'A1',
  dailyMinutes INTEGER NOT NULL DEFAULT 15,
  accent TEXT NOT NULL DEFAULT 'us',
  tracks TEXT NOT NULL DEFAULT '["foundation"]',
  onboardingDone INTEGER NOT NULL DEFAULT 0,
  placementDone INTEGER NOT NULL DEFAULT 0,
  placementScore INTEGER,
  startUnitId TEXT,
  theme TEXT NOT NULL DEFAULT 'light',
  fontSize TEXT NOT NULL DEFAULT 'md',
  showIpa INTEGER NOT NULL DEFAULT 1,
  dailyWords INTEGER NOT NULL DEFAULT 10,
  streakFreezes INTEGER NOT NULL DEFAULT 2,
  freezeDays TEXT NOT NULL DEFAULT '[]',
  keyId TEXT,
  updatedAt INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS card (
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  wordKey TEXT NOT NULL,
  due INTEGER NOT NULL,
  stability REAL NOT NULL DEFAULT 0,
  difficulty REAL NOT NULL DEFAULT 0,
  scheduledDays REAL NOT NULL DEFAULT 0,
  learningSteps INTEGER NOT NULL DEFAULT 0,
  reps INTEGER NOT NULL DEFAULT 0,
  lapses INTEGER NOT NULL DEFAULT 0,
  state INTEGER NOT NULL DEFAULT 0,
  lastReview INTEGER,
  PRIMARY KEY (userId, wordKey)
);
CREATE INDEX IF NOT EXISTS card_due ON card(userId, due);

CREATE TABLE IF NOT EXISTS notebook (
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  wordKey TEXT NOT NULL,
  word TEXT NOT NULL,
  ipa TEXT NOT NULL DEFAULT '',
  pos TEXT NOT NULL DEFAULT '',
  vi TEXT NOT NULL DEFAULT '',
  example TEXT NOT NULL DEFAULT '',
  createdAt INTEGER NOT NULL,
  PRIMARY KEY (userId, wordKey)
);

CREATE TABLE IF NOT EXISTS unit_progress (
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  unitId TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  score INTEGER NOT NULL DEFAULT 0,
  correct INTEGER NOT NULL DEFAULT 0,
  total INTEGER NOT NULL DEFAULT 0,
  updatedAt INTEGER NOT NULL,
  PRIMARY KEY (userId, unitId)
);

CREATE TABLE IF NOT EXISTS mistake (
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  itemKey TEXT NOT NULL,
  skill TEXT NOT NULL,
  prompt TEXT NOT NULL,
  expected TEXT NOT NULL DEFAULT '',
  userAnswer TEXT NOT NULL DEFAULT '',
  payload TEXT NOT NULL,
  timesWrong INTEGER NOT NULL DEFAULT 1,
  resolved INTEGER NOT NULL DEFAULT 0,
  updatedAt INTEGER NOT NULL,
  PRIMARY KEY (userId, itemKey)
);

CREATE TABLE IF NOT EXISTS study_event (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  day TEXT NOT NULL,
  skill TEXT NOT NULL,
  itemKey TEXT,
  correct INTEGER,
  xp INTEGER NOT NULL DEFAULT 0,
  seconds INTEGER NOT NULL DEFAULT 0,
  createdAt INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS study_event_user_day ON study_event(userId, day);

CREATE TABLE IF NOT EXISTS writing (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  promptId TEXT NOT NULL,
  body TEXT NOT NULL,
  feedback TEXT,
  createdAt INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS badge (
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  badgeId TEXT NOT NULL,
  earnedAt INTEGER NOT NULL,
  PRIMARY KEY (userId, badgeId)
);

CREATE TABLE IF NOT EXISTS tutor_message (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  createdAt INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS passage_mark (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  passageId TEXT NOT NULL,
  kind TEXT NOT NULL,
  quote TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '',
  createdAt INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS passage_mark_user ON passage_mark(userId, passageId);

CREATE TABLE IF NOT EXISTS mock_attempt (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  paperId TEXT NOT NULL,
  title TEXT NOT NULL,
  correct INTEGER NOT NULL DEFAULT 0,
  total INTEGER NOT NULL DEFAULT 0,
  score INTEGER NOT NULL DEFAULT 0,
  seconds INTEGER NOT NULL DEFAULT 0,
  detail TEXT NOT NULL DEFAULT '[]',
  createdAt INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS mock_attempt_user ON mock_attempt(userId, createdAt);

CREATE TABLE IF NOT EXISTS user_item (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  payload TEXT NOT NULL,
  createdAt INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS user_item_user ON user_item(userId, createdAt);

CREATE TABLE IF NOT EXISTS reading_stat (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  passageId TEXT NOT NULL,
  wpm INTEGER NOT NULL,
  createdAt INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS reading_doc (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  kind TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL,
  createdAt INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS reading_doc_user ON reading_doc(userId, createdAt);

CREATE TABLE IF NOT EXISTS subtitle_set (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  youtubeId TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  cues TEXT NOT NULL DEFAULT '[]',
  createdAt INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS subtitle_set_user ON subtitle_set(userId, createdAt);

CREATE TABLE IF NOT EXISTS word_clip (
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  wordKey TEXT NOT NULL,
  kind TEXT NOT NULL,
  ref TEXT NOT NULL DEFAULT '',
  startMs INTEGER NOT NULL DEFAULT 0,
  endMs INTEGER NOT NULL DEFAULT 0,
  sentence TEXT NOT NULL DEFAULT '',
  vi TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (userId, wordKey)
);
CREATE INDEX IF NOT EXISTS study_event_recall ON study_event(userId,itemKey,skill,createdAt);
CREATE TABLE IF NOT EXISTS event_feed (
  sequence INTEGER PRIMARY KEY AUTOINCREMENT,
  owner TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  event TEXT NOT NULL UNIQUE REFERENCES study_event(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS event_feed_owner ON event_feed(owner,sequence);
CREATE TRIGGER IF NOT EXISTS feed_on_study AFTER INSERT ON study_event
BEGIN
 INSERT OR IGNORE INTO event_feed(owner,event) VALUES(new.userId,new.id);
END;
INSERT OR IGNORE INTO event_feed(owner,event)
SELECT userId,id FROM study_event WHERE NOT EXISTS(SELECT 1 FROM event_feed LIMIT 1);
CREATE TABLE IF NOT EXISTS daily_session (
  userId TEXT PRIMARY KEY REFERENCES user(id) ON DELETE CASCADE, payload TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS offline_receipt (
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  operation TEXT NOT NULL, received INTEGER NOT NULL,
  PRIMARY KEY(userId,operation)
);
CREATE TABLE IF NOT EXISTS practice_state (
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  unitId TEXT NOT NULL, revision INTEGER NOT NULL, payload TEXT NOT NULL,
  PRIMARY KEY(userId, unitId)
);
CREATE TABLE IF NOT EXISTS practice_cursor (userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE, unitId TEXT NOT NULL, itemId TEXT NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY(userId,unitId));
`;
