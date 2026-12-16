package app.wiuedu.learn;

import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;

import org.json.JSONArray;
import org.json.JSONObject;

import java.security.SecureRandom;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

public class ProgressDb {
    private final SQLiteDatabase db;
    private final SecureRandom random = new SecureRandom();

    public static final class Profile {
        public String displayName = "Bạn";
        public String level = "A1";
        public int dailyMinutes = 15;
        public String keyId = "";
        public String startUnitId = "a1-hello";
        public String tracksJson = "[\"foundation\"]";
        public int streak = 0;
        public String studiedOn = "";
        public int secondsToday = 0;
        public String accent = "us";
        public String theme = "light";
        public String fontSize = "md";
        public boolean showIpa = true;
        public int dailyWords = 10;
        public boolean placementDone = false;
        public int placementScore = -1;
        public boolean onboardingDone = false;
        public int streakFreezes = 2;
        public String freezeDaysJson = "[]";
    }

    public static final class DocRow {
        public String id = "";
        public String title = "";
        public String kind = "paste";
        public String source = "";
        public String body = "";
        public long createdAt;
    }

    public static final class CardRow {
        public String wordKey = "";
        public String word = "";
        public String vi = "";
        public long due;
        public double stability;
        public double difficulty;
        public double scheduledDays;
        public int learningSteps;
        public int reps;
        public int lapses;
        public int state;
        public Long lastReview;
    }

    public static final class MistakeRow {
        public String itemKey = "";
        public String skill = "";
        public String prompt = "";
        public String expected = "";
        public String userAnswer = "";
        public int timesWrong;
    }

    public static final class DayBar {
        public String day = "";
        public int seconds;
    }

    public static final class UnitScore {
        public String unitId = "";
        public int score;
        public boolean passed;
    }

    public static final class MockRow {
        public String title = "";
        public int score;
        public int correct;
        public int total;
    }

    public static final class NotebookRow {
        public String wordKey = "";
        public String word = "";
        public String ipa = "";
        public String pos = "";
        public String vi = "";
        public String example = "";
    }

    public ProgressDb(Context context) {
        db = context.openOrCreateDatabase("wiuedu-local.db", Context.MODE_PRIVATE, null);
        db.execSQL("CREATE TABLE IF NOT EXISTS profile (id INTEGER PRIMARY KEY CHECK (id = 1), displayName TEXT NOT NULL, level TEXT NOT NULL, dailyMinutes INTEGER NOT NULL, keyId TEXT NOT NULL, startUnitId TEXT, tracks TEXT NOT NULL, streak INTEGER NOT NULL, studiedOn TEXT NOT NULL, secondsToday INTEGER NOT NULL, accent TEXT NOT NULL DEFAULT 'us', theme TEXT NOT NULL DEFAULT 'light', fontSize TEXT NOT NULL DEFAULT 'md', showIpa INTEGER NOT NULL DEFAULT 1, dailyWords INTEGER NOT NULL DEFAULT 10, placementDone INTEGER NOT NULL DEFAULT 0, placementScore INTEGER, onboardingDone INTEGER NOT NULL DEFAULT 1, streakFreezes INTEGER NOT NULL DEFAULT 2, freezeDays TEXT NOT NULL DEFAULT '[]')");
        db.execSQL("CREATE TABLE IF NOT EXISTS card (wordKey TEXT PRIMARY KEY, word TEXT NOT NULL, vi TEXT NOT NULL, due INTEGER NOT NULL, stability REAL NOT NULL, difficulty REAL NOT NULL, scheduledDays REAL NOT NULL, learningSteps INTEGER NOT NULL, reps INTEGER NOT NULL, lapses INTEGER NOT NULL, state INTEGER NOT NULL, lastReview INTEGER)");
        db.execSQL("CREATE TABLE IF NOT EXISTS unit_progress (unitId TEXT PRIMARY KEY, score INTEGER NOT NULL, passed INTEGER NOT NULL, correct INTEGER NOT NULL, total INTEGER NOT NULL, updatedAt INTEGER NOT NULL)");
        db.execSQL("CREATE TABLE IF NOT EXISTS mistake (itemKey TEXT PRIMARY KEY, skill TEXT NOT NULL, prompt TEXT NOT NULL, expected TEXT NOT NULL, userAnswer TEXT NOT NULL, timesWrong INTEGER NOT NULL, resolved INTEGER NOT NULL, updatedAt INTEGER NOT NULL)");
        db.execSQL("CREATE TABLE IF NOT EXISTS mock_attempt (id INTEGER PRIMARY KEY AUTOINCREMENT, paperId TEXT NOT NULL, title TEXT NOT NULL, correct INTEGER NOT NULL, total INTEGER NOT NULL, score INTEGER NOT NULL, seconds INTEGER NOT NULL, createdAt INTEGER NOT NULL)");
        db.execSQL("CREATE TABLE IF NOT EXISTS study_event (id TEXT PRIMARY KEY, day TEXT NOT NULL, skill TEXT NOT NULL, itemKey TEXT NOT NULL, correct INTEGER, xp INTEGER NOT NULL, seconds INTEGER NOT NULL, createdAt INTEGER NOT NULL)");
        db.execSQL("CREATE TABLE IF NOT EXISTS notebook (wordKey TEXT PRIMARY KEY, word TEXT NOT NULL, ipa TEXT NOT NULL, pos TEXT NOT NULL, vi TEXT NOT NULL, example TEXT NOT NULL, createdAt INTEGER NOT NULL)");
        db.execSQL("CREATE TABLE IF NOT EXISTS writing (id TEXT PRIMARY KEY, promptId TEXT NOT NULL, body TEXT NOT NULL, wordCount INTEGER NOT NULL, keywordsHit INTEGER NOT NULL, createdAt INTEGER NOT NULL)");
        db.execSQL("CREATE TABLE IF NOT EXISTS reading_stat (id TEXT PRIMARY KEY, passageId TEXT NOT NULL, wpm INTEGER NOT NULL, createdAt INTEGER NOT NULL)");
        db.execSQL("CREATE TABLE IF NOT EXISTS badge (badgeId TEXT PRIMARY KEY, earnedAt INTEGER NOT NULL)");
        db.execSQL("CREATE TABLE IF NOT EXISTS reading_doc (id TEXT PRIMARY KEY, title TEXT NOT NULL, kind TEXT NOT NULL, source TEXT NOT NULL DEFAULT '', body TEXT NOT NULL, createdAt INTEGER NOT NULL)");
        addColumn("profile", "accent", "TEXT NOT NULL DEFAULT 'us'");
        addColumn("profile", "theme", "TEXT NOT NULL DEFAULT 'light'");
        addColumn("profile", "fontSize", "TEXT NOT NULL DEFAULT 'md'");
        addColumn("profile", "showIpa", "INTEGER NOT NULL DEFAULT 1");
        addColumn("profile", "dailyWords", "INTEGER NOT NULL DEFAULT 10");
        addColumn("profile", "placementDone", "INTEGER NOT NULL DEFAULT 0");
        addColumn("profile", "placementScore", "INTEGER");
        addColumn("profile", "onboardingDone", "INTEGER NOT NULL DEFAULT 1");
        addColumn("profile", "streakFreezes", "INTEGER NOT NULL DEFAULT 2");
        addColumn("profile", "freezeDays", "TEXT NOT NULL DEFAULT '[]'");
        addColumn("mock_attempt", "mockKey", "TEXT");
        addColumn("mock_attempt", "detail", "TEXT NOT NULL DEFAULT '[]'");
        db.execSQL("CREATE INDEX IF NOT EXISTS study_event_day ON study_event(day)");
        db.execSQL("CREATE INDEX IF NOT EXISTS recall_events ON study_event(itemKey,skill,createdAt)");
        db.execSQL("CREATE TABLE IF NOT EXISTS pending_event(id TEXT PRIMARY KEY)");
        db.execSQL("CREATE TABLE IF NOT EXISTS event_checkpoint(singleton INTEGER PRIMARY KEY, cursor INTEGER NOT NULL)");
        db.execSQL("CREATE TRIGGER IF NOT EXISTS queue_study AFTER INSERT ON study_event BEGIN INSERT OR IGNORE INTO pending_event VALUES(new.id); END");
        db.execSQL("CREATE TRIGGER IF NOT EXISTS forget_study AFTER DELETE ON study_event BEGIN DELETE FROM pending_event WHERE id=old.id; END");
        db.execSQL("INSERT OR IGNORE INTO pending_event SELECT id FROM study_event WHERE NOT EXISTS(SELECT 1 FROM event_checkpoint)");
        db.execSQL("INSERT OR IGNORE INTO event_checkpoint VALUES(1,0)");
        ensureProfile();
    }

    private void addColumn(String table, String name, String decl) {
        Cursor cursor = db.rawQuery("PRAGMA table_info(" + table + ")", null);
        boolean found = false;
        while (cursor.moveToNext()) {
            if (name.equals(cursor.getString(1))) found = true;
        }
        cursor.close();
        if (!found) db.execSQL("ALTER TABLE " + table + " ADD COLUMN " + name + " " + decl);
    }

    private void ensureProfile() {
        Cursor cursor = db.rawQuery("SELECT keyId FROM profile WHERE id = 1", null);
        boolean exists = cursor.moveToFirst();
        cursor.close();
        if (exists) return;
        ContentValues values = new ContentValues();
        values.put("id", 1);
        values.put("displayName", "Bạn");
        values.put("level", "A1");
        values.put("dailyMinutes", 15);
        values.put("keyId", makeKey());
        values.put("startUnitId", "a1-hello");
        values.put("tracks", "[\"foundation\"]");
        values.put("streak", 0);
        values.put("studiedOn", "");
        values.put("secondsToday", 0);
        values.put("accent", "us");
        values.put("theme", "light");
        values.put("fontSize", "md");
        values.put("showIpa", 1);
        values.put("dailyWords", 10);
        values.put("placementDone", 0);
        values.put("onboardingDone", 0);
        values.put("streakFreezes", 2);
        values.put("freezeDays", "[]");
        db.insert("profile", null, values);
    }

    static String makeKey() {
        String alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        SecureRandom random = new SecureRandom();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < 8; i += 1) out.append(alphabet.charAt(random.nextInt(alphabet.length())));
        return out.toString();
    }

    private String newId() {
        return Long.toString(System.currentTimeMillis(), 36) + Integer.toString(random.nextInt(46656), 36);
    }

    public Profile readProfile() {
        Cursor cursor = db.rawQuery("SELECT displayName, level, dailyMinutes, keyId, startUnitId, tracks, streak, studiedOn, secondsToday, accent, theme, fontSize, showIpa, dailyWords, placementDone, placementScore, onboardingDone, streakFreezes, freezeDays FROM profile WHERE id = 1", null);
        cursor.moveToFirst();
        Profile profile = new Profile();
        try {
            profile.displayName = cursor.getString(0);
            profile.level = cursor.getString(1);
            profile.dailyMinutes = cursor.getInt(2);
            profile.keyId = cursor.getString(3);
            profile.startUnitId = cursor.isNull(4) ? "a1-hello" : cursor.getString(4);
            profile.tracksJson = cursor.getString(5);
            profile.streak = cursor.getInt(6);
            profile.studiedOn = cursor.getString(7);
            profile.secondsToday = cursor.getInt(8);
            profile.accent = cursor.getString(9);
            profile.theme = cursor.getString(10);
            profile.fontSize = cursor.getString(11);
            profile.showIpa = cursor.getInt(12) == 1;
            profile.dailyWords = cursor.getInt(13);
            profile.placementDone = cursor.getInt(14) == 1;
            profile.placementScore = cursor.isNull(15) ? -1 : cursor.getInt(15);
            profile.onboardingDone = cursor.getInt(16) == 1;
            profile.streakFreezes = cursor.getInt(17);
            profile.freezeDaysJson = cursor.isNull(18) || cursor.getString(18).isEmpty() ? "[]" : cursor.getString(18);
            return profile;
        } finally {
            cursor.close();
        }
    }

    public String profileJson() {
        Profile profile = readProfile();
        try {
            JSONObject obj = new JSONObject();
            obj.put("displayName", profile.displayName);
            obj.put("level", profile.level);
            obj.put("dailyMinutes", profile.dailyMinutes);
            obj.put("keyId", profile.keyId);
            obj.put("startUnitId", profile.startUnitId);
            obj.put("tracks", new JSONArray(profile.tracksJson));
            obj.put("streak", profile.streak);
            obj.put("studiedOn", profile.studiedOn);
            obj.put("secondsToday", profile.secondsToday);
            return obj.toString();
        } catch (Exception ex) {
            return "{}";
        }
    }

    public void saveProfile(Profile profile) {
        ContentValues values = new ContentValues();
        String name = profile.displayName == null ? "" : profile.displayName.trim();
        if (name.isEmpty()) name = "Bạn";
        if (name.length() > 40) name = name.substring(0, 40);
        values.put("displayName", name);
        values.put("level", profile.level == null ? "A1" : profile.level);
        values.put("dailyMinutes", profile.dailyMinutes);
        values.put("accent", "uk".equals(profile.accent) ? "uk" : "us");
        values.put("tracks", profile.tracksJson == null || profile.tracksJson.isEmpty() ? "[\"foundation\"]" : profile.tracksJson);
        values.put("theme", "dark".equals(profile.theme) ? "dark" : "light");
        String size = profile.fontSize;
        if (!"sm".equals(size) && !"lg".equals(size)) size = "md";
        values.put("fontSize", size);
        values.put("showIpa", profile.showIpa ? 1 : 0);
        values.put("dailyWords", profile.dailyWords);
        values.put("startUnitId", profile.startUnitId == null || profile.startUnitId.isEmpty() ? "a1-hello" : profile.startUnitId);
        db.update("profile", values, "id = 1", null);
    }

    public void savePlacement(String level, String startUnitId, int correct) {
        ContentValues values = new ContentValues();
        values.put("level", level);
        values.put("startUnitId", startUnitId == null || startUnitId.isEmpty() ? "a1-hello" : startUnitId);
        values.put("placementDone", 1);
        values.put("placementScore", correct);
        values.put("onboardingDone", 1);
        db.update("profile", values, "id = 1", null);
        grant("placement");
    }

    public void addSeconds(String skill, String itemKey, int seconds, Integer correct) {
        recordEvent(skill,itemKey,seconds,correct,null);
    }

    void selfRate(String word,int grade){
        recordEvent("vocab",word,0,null,grade>=3?5:2);
    }

    String[] recallTarget(long now) {
        String sql="SELECT c.wordKey, min(e.createdAt)<=? AND max(e.skill='recall7')=0 AS probe FROM card c JOIN study_event e ON c.wordKey=e.itemKey AND e.skill IN ('vocab','recall','recall7') GROUP BY c.wordKey HAVING probe OR c.due<=? ORDER BY probe DESC,c.due,c.wordKey LIMIT 1";
        try(Cursor cursor=db.rawQuery(sql.replace("<=?", "<=CAST(? AS INTEGER)"),new String[]{Long.toString(now-604800000L),Long.toString(now)})){
            if(cursor.moveToFirst())return new String[]{cursor.getString(0),cursor.getInt(1)==1?"recall7":"recall"};
        }
        return null;
    }

    String recallStats(){
        try(Cursor c=db.rawQuery("SELECT count(*),sum(correct) FROM study_event e WHERE skill='recall7' AND id=(SELECT id FROM study_event WHERE skill='recall7' AND itemKey=e.itemKey ORDER BY createdAt,id LIMIT 1)",null)){
            c.moveToFirst();
            return c.getInt(1)+"/"+c.getInt(0);
        }
    }

    boolean commitRecall(CardRow card,long previous,String kind,boolean correct){
        db.beginTransaction();
        try{
            String[] target=recallTarget(System.currentTimeMillis());
            if(target==null || !target[0].equals(card.wordKey) || !target[1].equals(kind)) return false;
            if(android.database.DatabaseUtils.longForQuery(db,"SELECT coalesce(lastReview,0) FROM card WHERE wordKey=?",new String[]{card.wordKey})!=previous) return false;
            saveCard(card);
            recordEvent(kind,card.wordKey,0,correct?1:0,0);
            db.setTransactionSuccessful();
            return true;
        }finally{db.endTransaction();}
    }

    private void recordEvent(String skill,String itemKey,int seconds,Integer correct,Integer points) {
        int safe = Math.max(0, seconds);
        String key = itemKey == null ? "" : itemKey;
        if (safe == 0 && key.isEmpty()) return;
        String today = LocalDate.now().toString();
        ContentValues event = new ContentValues();
        event.put("id", newId());
        event.put("day", today);
        event.put("skill", skill == null || skill.isEmpty() ? "study" : skill);
        event.put("itemKey", key);
        if (correct != null) event.put("correct", correct);
        event.put("xp", points!=null ? points : correct == null ? 0 : "vocab".equals(skill) ? (correct == 1 ? 5 : 2) : (correct == 1 ? 10 : 4));
        event.put("seconds", safe);
        event.put("createdAt", System.currentTimeMillis());
        db.insert("study_event", null, event);
        bumpToday(safe);
    }

    private void bumpToday(int seconds) {
        String today = LocalDate.now().toString();
        Cursor cursor = db.rawQuery("SELECT studiedOn, secondsToday FROM profile WHERE id = 1", null);
        cursor.moveToFirst();
        String studied = cursor.getString(0);
        int soFar = cursor.getInt(1);
        cursor.close();
        if (!today.equals(studied)) soFar = 0;
        int streak = LocalRules.streakCount(studyDays(), storedFreezeDays(), today);
        ContentValues values = new ContentValues();
        values.put("streak", streak);
        values.put("studiedOn", today);
        values.put("secondsToday", soFar + Math.max(0, seconds));
        db.update("profile", values, "id = 1", null);
        awardStreak(streak);
    }

    public List<CardRow> readCards() {
        ArrayList<CardRow> list = new ArrayList<>();
        Cursor cursor = db.rawQuery("SELECT wordKey, word, vi, due, stability, difficulty, scheduledDays, learningSteps, reps, lapses, state, lastReview FROM card ORDER BY due", null);
        while (cursor.moveToNext()) {
            CardRow card = new CardRow();
            card.wordKey = cursor.getString(0);
            card.word = cursor.getString(1);
            card.vi = cursor.getString(2);
            card.due = cursor.getLong(3);
            card.stability = cursor.getDouble(4);
            card.difficulty = cursor.getDouble(5);
            card.scheduledDays = cursor.getDouble(6);
            card.learningSteps = cursor.getInt(7);
            card.reps = cursor.getInt(8);
            card.lapses = cursor.getInt(9);
            card.state = cursor.getInt(10);
            if (!cursor.isNull(11)) card.lastReview = cursor.getLong(11);
            list.add(card);
        }
        cursor.close();
        return list;
    }

    public String cardsJson() {
        try {
            JSONArray list = new JSONArray();
            for (CardRow card : readCards()) list.put(cardJson(card));
            return list.toString();
        } catch (Exception ex) {
            return "[]";
        }
    }

    private JSONObject cardJson(CardRow card) throws Exception {
        JSONObject obj = new JSONObject();
        obj.put("wordKey", card.wordKey);
        obj.put("word", card.word);
        obj.put("vi", card.vi);
        obj.put("due", card.due);
        obj.put("stability", card.stability);
        obj.put("difficulty", card.difficulty);
        obj.put("scheduledDays", card.scheduledDays);
        obj.put("learningSteps", card.learningSteps);
        obj.put("reps", card.reps);
        obj.put("lapses", card.lapses);
        obj.put("state", card.state);
        if (card.lastReview != null) obj.put("lastReview", card.lastReview);
        return obj;
    }

    public void saveCard(JSONObject card) throws Exception {
        writeCard(card);
        noteWords();
    }

    public void saveCard(CardRow card) {
        ContentValues values = cardValues(card.wordKey, card.word, card.vi, card.due, card.stability, card.difficulty, card.scheduledDays, card.learningSteps, card.reps, card.lapses, card.state, card.lastReview);
        db.insertWithOnConflict("card", null, values, SQLiteDatabase.CONFLICT_REPLACE);
        noteWords();
    }

    private void writeCard(JSONObject card) throws Exception {
        Long last = card.has("lastReview") && !card.isNull("lastReview") ? card.getLong("lastReview") : null;
        ContentValues values = cardValues(
                card.getString("wordKey"),
                card.optString("word", card.getString("wordKey")),
                card.optString("vi", ""),
                card.getLong("due"),
                card.optDouble("stability", 0),
                card.optDouble("difficulty", 0),
                card.optDouble("scheduledDays", 0),
                card.optInt("learningSteps", 0),
                card.optInt("reps", 0),
                card.optInt("lapses", 0),
                card.optInt("state", 0),
                last
        );
        db.insertWithOnConflict("card", null, values, SQLiteDatabase.CONFLICT_REPLACE);
    }

    private ContentValues cardValues(String wordKey, String word, String vi, long due, double stability, double difficulty, double scheduledDays, int learningSteps, int reps, int lapses, int state, Long lastReview) {
        ContentValues values = new ContentValues();
        values.put("wordKey", wordKey);
        values.put("word", word == null || word.isEmpty() ? wordKey : word);
        values.put("vi", vi == null ? "" : vi);
        values.put("due", due);
        values.put("stability", stability);
        values.put("difficulty", difficulty);
        values.put("scheduledDays", scheduledDays);
        values.put("learningSteps", learningSteps);
        values.put("reps", reps);
        values.put("lapses", lapses);
        values.put("state", state);
        if (lastReview != null) values.put("lastReview", lastReview);
        return values;
    }

    public String dueWord() {
        long now = System.currentTimeMillis();
        Cursor cursor = db.rawQuery("SELECT word, vi FROM card WHERE due <= ? ORDER BY due LIMIT 1", new String[] {String.valueOf(now)});
        String text = cursor.moveToFirst() ? cursor.getString(0) + "\n" + cursor.getString(1) : "Chưa có thẻ đến hạn";
        cursor.close();
        return text;
    }

    public List<String> passedIds() {
        ArrayList<String> list = new ArrayList<>();
        Cursor cursor = db.rawQuery("SELECT unitId FROM unit_progress WHERE passed = 1", null);
        while (cursor.moveToNext()) list.add(cursor.getString(0));
        cursor.close();
        return list;
    }

    public String passedJson() {
        JSONArray list = new JSONArray();
        for (String id : passedIds()) list.put(id);
        return list.toString();
    }

    public void saveUnit(String unitId, int score, boolean passed, int correct, int total) {
        Cursor cursor = db.rawQuery("SELECT passed, score FROM unit_progress WHERE unitId = ?", new String[] {unitId});
        boolean already = false;
        int oldScore = 0;
        if (cursor.moveToFirst()) {
            already = cursor.getInt(0) == 1;
            oldScore = cursor.getInt(1);
        }
        cursor.close();
        ContentValues values = new ContentValues();
        values.put("unitId", unitId);
        values.put("score", already ? Math.max(oldScore, score) : score);
        values.put("passed", (already || passed) ? 1 : 0);
        values.put("correct", correct);
        values.put("total", total);
        values.put("updatedAt", System.currentTimeMillis());
        db.insertWithOnConflict("unit_progress", null, values, SQLiteDatabase.CONFLICT_REPLACE);
        if (passed) {
            grant("checkpoint");
            grant("lesson");
        }
    }

    public List<UnitScore> unitScores() {
        ArrayList<UnitScore> list = new ArrayList<>();
        Cursor cursor = db.rawQuery("SELECT unitId, score, passed FROM unit_progress ORDER BY updatedAt DESC", null);
        while (cursor.moveToNext()) {
            UnitScore row = new UnitScore();
            row.unitId = cursor.getString(0);
            row.score = cursor.getInt(1);
            row.passed = cursor.getInt(2) == 1;
            list.add(row);
        }
        cursor.close();
        return list;
    }

    public List<MistakeRow> openMistakes() {
        ArrayList<MistakeRow> list = new ArrayList<>();
        Cursor cursor = db.rawQuery("SELECT itemKey, skill, prompt, expected, userAnswer, timesWrong FROM mistake WHERE resolved = 0 ORDER BY updatedAt DESC", null);
        while (cursor.moveToNext()) {
            MistakeRow row = new MistakeRow();
            row.itemKey = cursor.getString(0);
            row.skill = cursor.getString(1);
            row.prompt = cursor.getString(2);
            row.expected = cursor.getString(3);
            row.userAnswer = cursor.getString(4);
            row.timesWrong = cursor.getInt(5);
            list.add(row);
        }
        cursor.close();
        return list;
    }

    public String mistakesJson() {
        try {
            JSONArray list = new JSONArray();
            int kept = 0;
            for (MistakeRow row : openMistakes()) {
                if (kept >= 20) break;
                JSONObject obj = new JSONObject();
                obj.put("itemKey", row.itemKey);
                obj.put("skill", row.skill);
                obj.put("prompt", row.prompt);
                obj.put("expected", row.expected);
                obj.put("userAnswer", row.userAnswer);
                obj.put("timesWrong", row.timesWrong);
                obj.put("resolved", false);
                list.put(obj);
                kept += 1;
            }
            return list.toString();
        } catch (Exception ex) {
            return "[]";
        }
    }

    public void saveMistake(JSONObject row) throws Exception {
        String key = row.getString("itemKey");
        Cursor cursor = db.rawQuery("SELECT timesWrong FROM mistake WHERE itemKey = ?", new String[] {key});
        int times = cursor.moveToFirst() ? cursor.getInt(0) : 0;
        cursor.close();
        boolean resolved = row.optBoolean("resolved");
        ContentValues values = new ContentValues();
        values.put("itemKey", key);
        values.put("skill", row.optString("skill", "grammar"));
        values.put("prompt", row.optString("prompt", ""));
        values.put("expected", row.optString("expected", ""));
        values.put("userAnswer", row.optString("userAnswer", ""));
        values.put("timesWrong", resolved ? times : times + 1);
        values.put("resolved", resolved ? 1 : 0);
        values.put("updatedAt", System.currentTimeMillis());
        db.insertWithOnConflict("mistake", null, values, SQLiteDatabase.CONFLICT_REPLACE);
    }

    public void resolveMistake(String itemKey) {
        if (itemKey == null || itemKey.isEmpty()) return;
        ContentValues values = new ContentValues();
        values.put("resolved", 1);
        values.put("updatedAt", System.currentTimeMillis());
        db.update("mistake", values, "itemKey = ?", new String[] {itemKey});
    }

    public void saveMock(JSONObject row) throws Exception {
        ContentValues values = new ContentValues();
        values.put("paperId", row.getString("paperId"));
        values.put("title", row.optString("title", ""));
        values.put("correct", row.optInt("correct", 0));
        values.put("total", row.optInt("total", 0));
        values.put("score", row.optInt("score", 0));
        values.put("seconds", row.optInt("seconds", 0));
        values.put("createdAt", System.currentTimeMillis());
        values.put("detail", row.optString("detail","[]"));
        values.put("mockKey", row.optString("id", newId()));
        db.insert("mock_attempt", null, values);
        if (row.optInt("score", 0) >= 80 && row.optInt("seconds", 0) > 0) grant("mock");
    }

    public List<MockRow> recentMocks() {
        ArrayList<MockRow> list = new ArrayList<>();
        Cursor cursor = db.rawQuery("SELECT title, score, correct, total FROM mock_attempt ORDER BY createdAt DESC LIMIT 8", null);
        while (cursor.moveToNext()) {
            MockRow row = new MockRow();
            row.title = cursor.getString(0);
            row.score = cursor.getInt(1);
            row.correct = cursor.getInt(2);
            row.total = cursor.getInt(3);
            list.add(row);
        }
        cursor.close();
        return list;
    }

    public List<DayBar> lastDays(int count) {
        int days = Math.max(1, count);
        LocalDate today = LocalDate.now();
        LocalDate start = today.minusDays(days - 1L);
        HashMap<String, Integer> map = new HashMap<>();
        Cursor cursor = db.rawQuery("SELECT day, SUM(seconds) FROM study_event WHERE day >= ? GROUP BY day", new String[] {start.toString()});
        while (cursor.moveToNext()) map.put(cursor.getString(0), cursor.getInt(1));
        cursor.close();
        ArrayList<DayBar> rows = new ArrayList<>();
        for (int i = 0; i < days; i += 1) {
            String key = start.plusDays(i).toString();
            DayBar bar = new DayBar();
            bar.day = key;
            bar.seconds = map.containsKey(key) ? map.get(key) : 0;
            rows.add(bar);
        }
        return rows;
    }

    public int reviewedToday() {
        String today = LocalDate.now().toString();
        Cursor cursor = db.rawQuery("SELECT COUNT(*) FROM study_event WHERE day = ? AND skill = 'vocab' AND seconds = 0 AND itemKey != ''", new String[] {today});
        int count = cursor.moveToFirst() ? cursor.getInt(0) : 0;
        cursor.close();
        return count;
    }

    public List<NotebookRow> notebook() {
        ArrayList<NotebookRow> list = new ArrayList<>();
        Cursor cursor = db.rawQuery("SELECT wordKey, word, ipa, pos, vi, example FROM notebook ORDER BY createdAt DESC", null);
        while (cursor.moveToNext()) {
            NotebookRow row = new NotebookRow();
            row.wordKey = cursor.getString(0);
            row.word = cursor.getString(1);
            row.ipa = cursor.getString(2);
            row.pos = cursor.getString(3);
            row.vi = cursor.getString(4);
            row.example = cursor.getString(5);
            list.add(row);
        }
        cursor.close();
        return list;
    }

    public void saveNotebook(NotebookRow row) {
        if (row.wordKey == null || row.wordKey.isEmpty() || row.word == null || row.word.isEmpty()) return;
        ContentValues values = new ContentValues();
        values.put("wordKey", row.wordKey);
        values.put("word", row.word);
        values.put("ipa", row.ipa == null ? "" : row.ipa);
        values.put("pos", row.pos == null ? "" : row.pos);
        values.put("vi", row.vi == null ? "" : row.vi);
        values.put("example", row.example == null ? "" : row.example);
        values.put("createdAt", System.currentTimeMillis());
        db.insertWithOnConflict("notebook", null, values, SQLiteDatabase.CONFLICT_REPLACE);
    }

    public void saveWriting(String promptId, String body, int words, int keywordHits) {
        ContentValues values = new ContentValues();
        values.put("id", newId());
        values.put("promptId", promptId);
        values.put("body", body == null ? "" : body);
        values.put("wordCount", words);
        values.put("keywordsHit", keywordHits);
        values.put("createdAt", System.currentTimeMillis());
        db.insert("writing", null, values);
        grant("write");
    }

    public void saveReading(String passageId, int wpm) {
        ContentValues values = new ContentValues();
        values.put("id", newId());
        values.put("passageId", passageId);
        values.put("wpm", Math.max(0, wpm));
        values.put("createdAt", System.currentTimeMillis());
        db.insert("reading_stat", null, values);
    }

    private JSONArray progressArray() throws Exception {
        JSONArray progress = new JSONArray();
        Cursor units = db.rawQuery("SELECT unitId, score, passed, correct, total, updatedAt FROM unit_progress", null);
        while (units.moveToNext()) {
            JSONObject row = new JSONObject();
            row.put("unitId", units.getString(0));
            row.put("score", units.getInt(1));
            row.put("status", units.getInt(2) == 1 ? "passed" : "started");
            row.put("correct", units.getInt(3));
            row.put("total", units.getInt(4));
            row.put("updatedAt", units.getLong(5));
            progress.put(row);
        }
        units.close();
        return progress;
    }

    JSONObject syncData(boolean eventsOnly) throws Exception {
        long cursor=android.database.DatabaseUtils.longForQuery(db,"SELECT cursor FROM event_checkpoint WHERE singleton=1",null);
        JSONObject out=new JSONObject().put("protocol",2).put("after",cursor).put("eventsOnly",eventsOnly).put("events",eventArray(true));
        return out.put("progress",eventsOnly?new JSONArray():progressArray())
            .put("cards",eventsOnly?new JSONArray():new JSONArray(cardsJson()))
            .put("mocks",eventsOnly?new JSONArray():mockArray()).put("badges",eventsOnly?new JSONArray():badgeArray());
    }

    void closeSync() { db.close(); }

    int[] weeklyWins() {
        String start=LocalDate.now().minusDays(6).toString();
        try(Cursor c=db.rawQuery("SELECT count(distinct CASE WHEN seconds>0 OR correct IS NOT NULL THEN day END),count(distinct CASE WHEN skill IN ('recall','recall7') AND correct=1 THEN itemKey END),count(distinct CASE WHEN correct=1 THEN skill END) FROM study_event WHERE day BETWEEN ? AND ?",new String[]{start,LocalDate.now().toString()})){
            c.moveToFirst();
            return new int[]{c.getInt(0),c.getInt(1),c.getInt(2)};
        }
    }

    List<String> questWins(String day) {
        List<String> wins=new ArrayList<>();
        try(Cursor c=db.rawQuery("SELECT DISTINCT itemKey FROM study_event WHERE skill='quest' AND day=?",new String[]{day})){
            while(c.moveToNext()) wins.add(c.getString(0));
        }
        return wins;
    }

    private void awardQuest(String day,String game) {
        if(questWins(day).contains(game))return;
        db.execSQL("INSERT OR IGNORE INTO study_event VALUES(?,?,'quest',?,NULL,?,0,?)",
            new Object[]{"local-quest:"+day+":"+game,day,game,game.equals("daily")?15:10,System.currentTimeMillis()});
        grant(game);
    }

    void completeQuest(String profile,String day,String game) {
        db.beginTransaction();
        try {
            if(!profile.equals(readProfile().keyId)) throw new IllegalStateException();
            awardQuest(day,game);
            if(questWins(day).containsAll(java.util.Arrays.asList("flight","pairs","gap")))awardQuest(day,"daily");
            db.setTransactionSuccessful();
        } finally {db.endTransaction();}
    }

    long xpTotal() {
        return android.database.DatabaseUtils.longForQuery(db,"SELECT coalesce(sum(xp),0) FROM study_event",null);
    }

    void mergeData(JSONObject data, String profile, JSONArray sent) throws Exception {
        db.beginTransaction();
        try {
            if (!profile.equals(readProfile().keyId)) throw new IllegalStateException();
            for (String group : new String[]{"events","mocks","cards","progress","badges"}) {
                JSONArray list = data.getJSONArray(group);
                for(int i=0;i<list.length();i++){
                    JSONObject r=list.getJSONObject(i);
                    switch(group){
                        case "events":
                            if("quest".equals(r.optString("skill")) && questWins(r.getString("day")).contains(r.optString("itemKey")))break;
                            db.execSQL("INSERT OR IGNORE INTO study_event VALUES(?,?,?,?,?,?,?,?)",new Object[]{
                                r.getString("id"),r.getString("day"),r.getString("skill"),r.isNull("itemKey")?"":r.getString("itemKey"),
                                r.isNull("correct")?null:r.getInt("correct"),r.getInt("xp"),r.getInt("seconds"),r.getLong("createdAt")});
                            db.execSQL("DELETE FROM pending_event WHERE id=?", new Object[]{r.getString("id")});
                            break;
                        case "mocks":
                            db.execSQL("INSERT INTO mock_attempt(mockKey,paperId,title,correct,total,score,seconds,createdAt,detail) SELECT ?,?,?,?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM mock_attempt WHERE coalesce(nullif(mockKey,''),paperId||'-'||createdAt)=?)",
                                new Object[]{r.getString("id"),r.getString("paperId"),r.getString("title"),r.getInt("correct"),r.getInt("total"),r.getInt("score"),r.getInt("seconds"),r.getLong("createdAt"),r.optString("detail","[]"),r.getString("id")});
                            break;
                        case "cards":
                            try(Cursor c=db.rawQuery("SELECT lastReview,reps FROM card WHERE wordKey=?",new String[]{r.getString("wordKey")})){
                                long time=r.optLong("lastReview",0);
                                if(!c.moveToFirst() || time>c.getLong(0) || (time==c.getLong(0) && r.getInt("reps")>=c.getInt(1))) writeCard(r);
                            }
                            break;
                        case "progress":
                            int passed="passed".equals(r.getString("status"))?1:0;
                            int score=r.getInt("score");
                            long time=r.getLong("updatedAt");
                            db.execSQL("INSERT OR REPLACE INTO unit_progress SELECT ?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM unit_progress WHERE unitId=? AND (passed,score,updatedAt)>(?,?,?))",
                                new Object[]{r.getString("unitId"),score,passed,r.getInt("correct"),r.getInt("total"),time,r.getString("unitId"),passed,score,time});
                            break;
                        case "badges":
                            String badge=r.getString("badgeId");
                            if(LocalRules.isBadge(badge)) db.execSQL("INSERT OR REPLACE INTO badge(badgeId,earnedAt) VALUES(?,min(?,coalesce((SELECT earnedAt FROM badge WHERE badgeId=?),?)))",
                                new Object[]{badge,r.getLong("earnedAt"),badge,r.getLong("earnedAt")});
                    }
                }
            }
            if(data.getInt("protocol")!=2) throw new IllegalStateException("Update server");
            for(int i=0;i<sent.length();i++) db.execSQL("DELETE FROM pending_event WHERE id=?",new Object[]{sent.getJSONObject(i).getString("id")});
            db.execSQL("UPDATE event_checkpoint SET cursor=max(cursor,?) WHERE singleton=1",new Object[]{data.getLong("after")});
            db.setTransactionSuccessful();
        } finally { db.endTransaction(); }
    }

    public String exportJson() throws Exception {
        catchUpBadges();
        Profile profile = readProfile();
        JSONObject root = new JSONObject();
        root.put("kind", "ranh-backup");
        root.put("version", 1);
        root.put("exportedAt", System.currentTimeMillis());
        root.put("keyId", profile.keyId);
        JSONObject person = new JSONObject();
        person.put("displayName", profile.displayName);
        person.put("level", profile.level);
        person.put("dailyMinutes", profile.dailyMinutes);
        person.put("accent", profile.accent);
        person.put("tracks", profile.tracksJson);
        person.put("theme", profile.theme);
        person.put("fontSize", profile.fontSize);
        person.put("showIpa", profile.showIpa);
        person.put("dailyWords", profile.dailyWords);
        person.put("placementDone", profile.placementDone);
        if (profile.placementScore >= 0) person.put("placementScore", profile.placementScore);
        person.put("startUnitId", profile.startUnitId);
        person.put("onboardingDone", profile.onboardingDone);
        person.put("streakFreezes", profile.streakFreezes);
        person.put("freezeDays", profile.freezeDaysJson);
        person.put("keyId", profile.keyId);
        person.put("streak", profile.streak);
        person.put("studiedOn", profile.studiedOn);
        person.put("secondsToday", profile.secondsToday);
        root.put("profile", person);
        root.put("cards", new JSONArray(cardsJson()));
        root.put("progress", progressArray());
        Cursor mistakes = db.rawQuery("SELECT itemKey, skill, prompt, expected, userAnswer, timesWrong, resolved, updatedAt FROM mistake", null);
        JSONArray mistakeRows = new JSONArray();
        while (mistakes.moveToNext()) {
            JSONObject row = new JSONObject();
            row.put("itemKey", mistakes.getString(0));
            row.put("skill", mistakes.getString(1));
            row.put("prompt", mistakes.getString(2));
            row.put("expected", mistakes.getString(3));
            row.put("userAnswer", mistakes.getString(4));
            row.put("timesWrong", mistakes.getInt(5));
            row.put("resolved", mistakes.getInt(6) == 1);
            row.put("updatedAt", mistakes.getLong(7));
            row.put("payload", "{}");
            mistakeRows.put(row);
        }
        mistakes.close();
        root.put("mistakes", mistakeRows);
        root.put("events", eventArray(false));
        root.put("notebook", notebookArray());
        root.put("writings", writingArray());
        root.put("readings", readingArray());
        root.put("mocks", mockArray());
        root.put("badges", badgeArray());
        root.put("docs", docArray());
        return root.toString();
    }

    private JSONArray eventArray(boolean pending) throws Exception {
        JSONArray rows = new JSONArray();
        Cursor cursor = db.rawQuery("SELECT id, day, skill, itemKey, correct, xp, seconds, createdAt FROM study_event"+(pending?" WHERE id IN (SELECT id FROM pending_event ORDER BY rowid LIMIT 250) ORDER BY rowid":""), null);
        while (cursor.moveToNext()) {
            JSONObject row = new JSONObject();
            row.put("id", cursor.getString(0));
            row.put("day", cursor.getString(1));
            row.put("skill", cursor.getString(2));
            String item = cursor.getString(3);
            if (item != null && !item.isEmpty()) row.put("itemKey", item);
            if (!cursor.isNull(4)) row.put("correct", cursor.getInt(4) == 1);
            row.put("xp", cursor.getInt(5));
            row.put("seconds", cursor.getInt(6));
            row.put("createdAt", cursor.getLong(7));
            rows.put(row);
        }
        cursor.close();
        return rows;
    }

    private JSONArray notebookArray() throws Exception {
        JSONArray rows = new JSONArray();
        Cursor cursor = db.rawQuery("SELECT wordKey, word, ipa, pos, vi, example, createdAt FROM notebook", null);
        while (cursor.moveToNext()) {
            JSONObject row = new JSONObject();
            row.put("wordKey", cursor.getString(0));
            row.put("word", cursor.getString(1));
            row.put("ipa", cursor.getString(2));
            row.put("pos", cursor.getString(3));
            row.put("vi", cursor.getString(4));
            row.put("example", cursor.getString(5));
            row.put("createdAt", cursor.getLong(6));
            rows.put(row);
        }
        cursor.close();
        return rows;
    }

    private JSONArray writingArray() throws Exception {
        JSONArray rows = new JSONArray();
        Cursor cursor = db.rawQuery("SELECT id, promptId, body, createdAt FROM writing", null);
        while (cursor.moveToNext()) {
            JSONObject row = new JSONObject();
            row.put("id", cursor.getString(0));
            row.put("promptId", cursor.getString(1));
            row.put("body", cursor.getString(2));
            row.put("createdAt", cursor.getLong(3));
            rows.put(row);
        }
        cursor.close();
        return rows;
    }

    private JSONArray readingArray() throws Exception {
        JSONArray rows = new JSONArray();
        Cursor cursor = db.rawQuery("SELECT id, passageId, wpm, createdAt FROM reading_stat", null);
        while (cursor.moveToNext()) {
            JSONObject row = new JSONObject();
            row.put("id", cursor.getString(0));
            row.put("passageId", cursor.getString(1));
            row.put("wpm", cursor.getInt(2));
            row.put("createdAt", cursor.getLong(3));
            rows.put(row);
        }
        cursor.close();
        return rows;
    }

    private JSONArray mockArray() throws Exception {
        JSONArray rows = new JSONArray();
        Cursor cursor = db.rawQuery("SELECT paperId, title, correct, total, score, seconds, createdAt, mockKey, detail FROM mock_attempt", null);
        while (cursor.moveToNext()) {
            JSONObject row = new JSONObject();
            String key = cursor.isNull(7) ? "" : cursor.getString(7);
            long created = cursor.getLong(6);
            row.put("id", key == null || key.isEmpty() ? cursor.getString(0) + "-" + created : key);
            row.put("paperId", cursor.getString(0));
            row.put("title", cursor.getString(1));
            row.put("detail", cursor.getString(8));
            row.put("correct", cursor.getInt(2));
            row.put("total", cursor.getInt(3));
            row.put("score", cursor.getInt(4));
            row.put("seconds", cursor.getInt(5));
            row.put("createdAt", created);
            rows.put(row);
        }
        cursor.close();
        return rows;
    }

    public void importBundle(JSONObject bundle, String keyId) throws Exception {
        db.beginTransaction();
        try {
            JSONObject person = bundle.optJSONObject("profile");
            ContentValues profileValues = new ContentValues();
            profileValues.put("keyId", keyId);
            int keptFreezes = 2;
            String keptFreezeDays = "[]";
            Cursor kept = db.rawQuery("SELECT streakFreezes, freezeDays FROM profile WHERE id = 1", null);
            if (kept.moveToFirst()) {
                keptFreezes = kept.getInt(0);
                keptFreezeDays = kept.isNull(1) || kept.getString(1).isEmpty() ? "[]" : kept.getString(1);
            }
            kept.close();
            if (person != null) {
                if (person.has("displayName")) profileValues.put("displayName", clip(person.optString("displayName", "Bạn"), 40, "Bạn"));
                if (person.has("level")) profileValues.put("level", person.optString("level", "A1"));
                if (person.has("dailyMinutes")) profileValues.put("dailyMinutes", person.optInt("dailyMinutes", 15));
                if (person.has("startUnitId")) profileValues.put("startUnitId", person.optString("startUnitId", "a1-hello"));
                if (person.has("accent")) profileValues.put("accent", "uk".equals(person.optString("accent")) ? "uk" : "us");
                if (person.has("theme")) profileValues.put("theme", "dark".equals(person.optString("theme")) ? "dark" : "light");
                if (person.has("fontSize")) {
                    String size = person.optString("fontSize", "md");
                    if (!"sm".equals(size) && !"lg".equals(size)) size = "md";
                    profileValues.put("fontSize", size);
                }
                if (person.has("showIpa")) profileValues.put("showIpa", flag(person, "showIpa", true) ? 1 : 0);
                if (person.has("dailyWords")) profileValues.put("dailyWords", person.optInt("dailyWords", 10));
                if (person.has("placementDone")) profileValues.put("placementDone", flag(person, "placementDone", false) ? 1 : 0);
                if (person.has("placementScore") && !person.isNull("placementScore")) profileValues.put("placementScore", person.optInt("placementScore", 0));
                if (person.has("onboardingDone")) profileValues.put("onboardingDone", flag(person, "onboardingDone", true) ? 1 : 0);
                if (person.has("streakFreezes") && !person.isNull("streakFreezes")) {
                    int incoming = Math.max(0, person.optInt("streakFreezes", 0));
                    profileValues.put("streakFreezes", Math.max(keptFreezes, incoming));
                }
                if (person.has("freezeDays") && !person.isNull("freezeDays")) {
                    ArrayList<String> merged = LocalRules.parseDays(keptFreezeDays);
                    Object rawDays = person.opt("freezeDays");
                    String encoded = rawDays instanceof JSONArray ? rawDays.toString() : String.valueOf(rawDays);
                    for (String day : LocalRules.parseDays(encoded)) {
                        if (!merged.contains(day)) merged.add(day);
                    }
                    profileValues.put("freezeDays", new JSONArray(merged).toString());
                }
                if (person.has("tracks")) {
                    Object rawTracks = person.opt("tracks");
                    String tracks = rawTracks instanceof JSONArray ? rawTracks.toString() : person.optString("tracks", "[\"foundation\"]");
                    if (tracks.isEmpty()) tracks = "[\"foundation\"]";
                    profileValues.put("tracks", tracks);
                }
            }
            db.update("profile", profileValues, "id = 1", null);
            db.delete("card", null, null);
            db.delete("unit_progress", null, null);
            db.delete("mistake", null, null);
            db.delete("mock_attempt", null, null);
            db.delete("study_event", null, null);
            db.execSQL("UPDATE event_checkpoint SET cursor=0");
            db.delete("notebook", null, null);
            db.delete("writing", null, null);
            db.delete("reading_stat", null, null);
            JSONArray cards = bundle.optJSONArray("cards");
            if (cards != null) {
                for (int i = 0; i < cards.length(); i += 1) {
                    JSONObject card = cards.optJSONObject(i);
                    if (card == null || !card.has("wordKey") || !card.has("due")) continue;
                    writeCard(card);
                }
            }
            JSONArray progress = bundle.optJSONArray("progress");
            if (progress != null) {
                for (int i = 0; i < progress.length(); i += 1) {
                    JSONObject row = progress.optJSONObject(i);
                    if (row == null || !row.has("unitId")) continue;
                    boolean passed = "passed".equals(row.optString("status")) || row.optBoolean("passed");
                    ContentValues values = new ContentValues();
                    values.put("unitId", row.getString("unitId"));
                    values.put("score", row.optInt("score", 0));
                    values.put("passed", passed ? 1 : 0);
                    values.put("correct", row.optInt("correct", 0));
                    values.put("total", row.optInt("total", 0));
                    values.put("updatedAt", row.optLong("updatedAt", System.currentTimeMillis()));
                    db.insertWithOnConflict("unit_progress", null, values, SQLiteDatabase.CONFLICT_REPLACE);
                }
            }
            JSONArray mistakes = bundle.optJSONArray("mistakes");
            if (mistakes != null) {
                for (int i = 0; i < mistakes.length(); i += 1) {
                    JSONObject row = mistakes.optJSONObject(i);
                    if (row == null || !row.has("itemKey")) continue;
                    ContentValues values = new ContentValues();
                    values.put("itemKey", row.getString("itemKey"));
                    values.put("skill", row.optString("skill", "grammar"));
                    values.put("prompt", row.optString("prompt", ""));
                    values.put("expected", row.optString("expected", ""));
                    values.put("userAnswer", row.optString("userAnswer", ""));
                    values.put("timesWrong", Math.max(1, row.optInt("timesWrong", 1)));
                    values.put("resolved", flag(row, "resolved", false) ? 1 : 0);
                    values.put("updatedAt", row.optLong("updatedAt", System.currentTimeMillis()));
                    db.insertWithOnConflict("mistake", null, values, SQLiteDatabase.CONFLICT_REPLACE);
                }
            }
            JSONArray events = bundle.optJSONArray("events");
            if (events != null) {
                for (int i = 0; i < events.length(); i += 1) {
                    JSONObject row = events.optJSONObject(i);
                    if (row == null) continue;
                    String id = row.optString("id", "");
                    String day = row.optString("day", "");
                    if (id.isEmpty() || !day.matches("\\d{4}-\\d{2}-\\d{2}")) continue;
                    ContentValues values = new ContentValues();
                    values.put("id", id);
                    values.put("day", day);
                    values.put("skill", row.optString("skill", "vocab"));
                    values.put("itemKey", row.optString("itemKey", ""));
                    if (row.has("correct") && !row.isNull("correct")) values.put("correct", flag(row, "correct", false) ? 1 : 0);
                    values.put("xp", row.optInt("xp", 0));
                    values.put("seconds", row.optInt("seconds", 0));
                    values.put("createdAt", row.optLong("createdAt", System.currentTimeMillis()));
                    db.insertWithOnConflict("study_event", null, values, SQLiteDatabase.CONFLICT_REPLACE);
                }
            }
            JSONArray notes = bundle.optJSONArray("notebook");
            if (notes != null) {
                for (int i = 0; i < notes.length(); i += 1) {
                    JSONObject row = notes.optJSONObject(i);
                    if (row == null) continue;
                    String wordKey = row.optString("wordKey", "");
                    String word = row.optString("word", "");
                    if (wordKey.isEmpty() || word.isEmpty()) continue;
                    ContentValues values = new ContentValues();
                    values.put("wordKey", wordKey);
                    values.put("word", word);
                    values.put("ipa", row.optString("ipa", ""));
                    values.put("pos", row.optString("pos", ""));
                    values.put("vi", row.optString("vi", ""));
                    values.put("example", row.optString("example", ""));
                    values.put("createdAt", row.optLong("createdAt", System.currentTimeMillis()));
                    db.insertWithOnConflict("notebook", null, values, SQLiteDatabase.CONFLICT_REPLACE);
                }
            }
            JSONArray writings = bundle.optJSONArray("writings");
            if (writings != null) {
                for (int i = 0; i < writings.length(); i += 1) {
                    JSONObject row = writings.optJSONObject(i);
                    if (row == null || row.optString("id", "").isEmpty()) continue;
                    ContentValues values = new ContentValues();
                    values.put("id", row.getString("id"));
                    values.put("promptId", row.optString("promptId", "imported"));
                    values.put("body", row.optString("body", ""));
                    values.put("wordCount", row.optInt("wordCount", 0));
                    values.put("keywordsHit", row.optInt("keywordsHit", 0));
                    values.put("createdAt", row.optLong("createdAt", System.currentTimeMillis()));
                    db.insertWithOnConflict("writing", null, values, SQLiteDatabase.CONFLICT_IGNORE);
                }
            }
            JSONArray readings = bundle.optJSONArray("readings");
            if (readings != null) {
                for (int i = 0; i < readings.length(); i += 1) {
                    JSONObject row = readings.optJSONObject(i);
                    if (row == null || row.optString("id", "").isEmpty()) continue;
                    ContentValues values = new ContentValues();
                    values.put("id", row.getString("id"));
                    values.put("passageId", row.optString("passageId", ""));
                    values.put("wpm", row.optInt("wpm", 0));
                    values.put("createdAt", row.optLong("createdAt", System.currentTimeMillis()));
                    db.insertWithOnConflict("reading_stat", null, values, SQLiteDatabase.CONFLICT_IGNORE);
                }
            }
            JSONArray mocks = bundle.optJSONArray("mocks");
            if (mocks != null) {
                for (int i = 0; i < mocks.length(); i += 1) {
                    JSONObject mock = mocks.optJSONObject(i);
                    if (mock == null || !mock.has("paperId")) continue;
                    ContentValues values = new ContentValues();
                    values.put("paperId", mock.getString("paperId"));
                    values.put("title", mock.optString("title", ""));
                    values.put("correct", mock.optInt("correct", 0));
                    values.put("total", mock.optInt("total", 0));
                    values.put("score", mock.optInt("score", 0));
                    values.put("seconds", mock.optInt("seconds", 0));
                    values.put("createdAt", mock.optLong("createdAt", System.currentTimeMillis()));
                    values.put("detail", mock.optString("detail","[]"));
                    values.put("mockKey", mock.optString("id", newId()));
                    db.insert("mock_attempt", null, values);
                }
            }
            JSONArray badges = bundle.optJSONArray("badges");
            if (badges != null) {
                db.delete("badge", null, null);
                for (int i = 0; i < badges.length(); i += 1) {
                    JSONObject row = badges.optJSONObject(i);
                    if (row == null) continue;
                    String badgeId = row.optString("badgeId", "");
                    if (!LocalRules.isBadge(badgeId)) continue;
                    ContentValues values = new ContentValues();
                    values.put("badgeId", badgeId);
                    values.put("earnedAt", row.optLong("earnedAt", System.currentTimeMillis()));
                    db.insertWithOnConflict("badge", null, values, SQLiteDatabase.CONFLICT_IGNORE);
                }
            }
            JSONArray docs = bundle.optJSONArray("docs");
            if (docs != null) {
                db.delete("reading_doc", null, null);
                for (int i = 0; i < docs.length(); i += 1) {
                    JSONObject row = docs.optJSONObject(i);
                    if (row == null) continue;
                    String id = row.optString("id", "");
                    String text = row.optString("body", "").trim();
                    if (text.length() > LocalRules.PASTE_LIMIT) text = text.substring(0, LocalRules.PASTE_LIMIT);
                    if (id.isEmpty() || text.isEmpty()) continue;
                    ContentValues values = new ContentValues();
                    values.put("id", id);
                    values.put("title", clip(row.optString("title", ""), 140, "Bài đọc"));
                    String kind = row.optString("kind", "paste");
                    if (kind.length() > 16) kind = kind.substring(0, 16);
                    if (kind.isEmpty()) kind = "paste";
                    values.put("kind", kind);
                    values.put("source", clip(row.optString("source", ""), 300, ""));
                    values.put("body", text);
                    values.put("createdAt", row.optLong("createdAt", System.currentTimeMillis()));
                    db.insertWithOnConflict("reading_doc", null, values, SQLiteDatabase.CONFLICT_REPLACE);
                }
            }
            applyDerivedTime(person);
            catchUpBadges();
            db.setTransactionSuccessful();
        } finally {
            db.endTransaction();
        }
    }

    private void applyDerivedTime(JSONObject person) {
        Cursor cursor = db.rawQuery("SELECT COUNT(*) FROM study_event", null);
        cursor.moveToFirst();
        int events = cursor.getInt(0);
        cursor.close();
        if (events > 0) {
            recomputeFromEvents();
            return;
        }
        if (person == null) return;
        ContentValues values = new ContentValues();
        if (person.has("secondsToday")) values.put("secondsToday", person.optInt("secondsToday", 0));
        if (person.has("studiedOn")) values.put("studiedOn", person.optString("studiedOn", ""));
        if (person.has("streak")) values.put("streak", person.optInt("streak", 0));
        if (values.size() > 0) db.update("profile", values, "id = 1", null);
    }

    private void recomputeFromEvents() {
        String today = LocalDate.now().toString();
        Cursor seconds = db.rawQuery("SELECT SUM(seconds) FROM study_event WHERE day = ?", new String[] {today});
        int soFar = seconds.moveToFirst() && !seconds.isNull(0) ? seconds.getInt(0) : 0;
        seconds.close();
        ArrayList<String> list = studyDays();
        String latest = "";
        for (String day : list) if (day.compareTo(latest) > 0) latest = day;
        int streak = LocalRules.streakCount(list, storedFreezeDays(), today);
        ContentValues values = new ContentValues();
        values.put("secondsToday", soFar);
        values.put("studiedOn", latest);
        values.put("streak", streak);
        db.update("profile", values, "id = 1", null);
        awardStreak(streak);
    }

    public void grant(String badgeId) {
        if (!LocalRules.isBadge(badgeId)) return;
        ContentValues values = new ContentValues();
        values.put("badgeId", badgeId);
        values.put("earnedAt", System.currentTimeMillis());
        db.insertWithOnConflict("badge", null, values, SQLiteDatabase.CONFLICT_IGNORE);
    }

    public List<String> earnedBadgeIds() {
        ArrayList<String> list = new ArrayList<>();
        Cursor cursor = db.rawQuery("SELECT badgeId FROM badge", null);
        while (cursor.moveToNext()) {
            String id = cursor.getString(0);
            if (LocalRules.isBadge(id)) list.add(id);
        }
        cursor.close();
        return list;
    }

    public void catchUpBadges() {
        liveStreak();
        noteWords();
        Profile profile = readProfile();
        if (profile.placementDone) grant("placement");
        Cursor passed = db.rawQuery("SELECT 1 FROM unit_progress WHERE passed = 1 LIMIT 1", null);
        if (passed.moveToFirst()) {
            grant("lesson");
            grant("checkpoint");
        }
        passed.close();
        Cursor writing = db.rawQuery("SELECT 1 FROM writing LIMIT 1", null);
        if (writing.moveToFirst()) grant("write");
        writing.close();
        Cursor mock = db.rawQuery("SELECT 1 FROM mock_attempt WHERE score >= 80 AND seconds > 0 LIMIT 1", null);
        if (mock.moveToFirst()) grant("mock");
        mock.close();
    }

    public int liveStreak() {
        String today = LocalDate.now().toString();
        int count = LocalRules.streakCount(studyDays(), storedFreezeDays(), today);
        ContentValues values = new ContentValues();
        values.put("streak", count);
        db.update("profile", values, "id = 1", null);
        awardStreak(count);
        return count;
    }

    public boolean canFreeze() {
        Profile profile = readProfile();
        return LocalRules.canFreeze(studyDays(), storedFreezeDays(), profile.streakFreezes, LocalDate.now().toString());
    }

    public String protectStreak() {
        String today = LocalDate.now().toString();
        ArrayList<String> days = studyDays();
        ArrayList<String> frozen = storedFreezeDays();
        Profile profile = readProfile();
        if (!LocalRules.canFreeze(days, frozen, profile.streakFreezes, today)) {
            return "Chưa cần bảo vệ chuỗi, hoặc đã hết lượt.";
        }
        String yesterday = LocalRules.previousDay(today);
        if (!frozen.contains(yesterday)) frozen.add(yesterday);
        int left = Math.max(0, profile.streakFreezes - 1);
        int count = LocalRules.streakCount(days, frozen, today);
        ContentValues values = new ContentValues();
        values.put("streakFreezes", left);
        values.put("freezeDays", new JSONArray(frozen).toString());
        values.put("streak", count);
        db.update("profile", values, "id = 1", null);
        awardStreak(count);
        return "Đã tính hôm qua vào chuỗi. Còn " + left + " lượt bảo vệ.";
    }

    public List<DocRow> docs() {
        ArrayList<DocRow> list = new ArrayList<>();
        Cursor cursor = db.rawQuery("SELECT id, title, kind, source, body, createdAt FROM reading_doc ORDER BY createdAt DESC", null);
        while (cursor.moveToNext()) list.add(readDoc(cursor));
        cursor.close();
        return list;
    }

    public DocRow doc(String id) {
        if (id == null || id.isEmpty()) return null;
        Cursor cursor = db.rawQuery("SELECT id, title, kind, source, body, createdAt FROM reading_doc WHERE id = ?", new String[] {id});
        DocRow row = cursor.moveToFirst() ? readDoc(cursor) : null;
        cursor.close();
        return row;
    }

    public String savePaste(String title, String body) {
        String text = body == null ? "" : body.trim();
        if (text.length() > LocalRules.PASTE_LIMIT) text = text.substring(0, LocalRules.PASTE_LIMIT);
        if (text.isEmpty()) return "";
        String id = newId();
        ContentValues values = new ContentValues();
        values.put("id", id);
        values.put("title", clip(title, 140, "Đoạn đã dán"));
        values.put("kind", "paste");
        values.put("source", "");
        values.put("body", text);
        values.put("createdAt", System.currentTimeMillis());
        db.insert("reading_doc", null, values);
        return id;
    }

    public String saveCustomWord(String word, String meaning) {
        String head = clip(word, 80, "");
        String vi = clip(meaning, 240, "");
        if (head.isEmpty() || vi.isEmpty()) return "";
        String key = LocalRules.customKey(head);
        if (key.isEmpty()) return "";
        NotebookRow row = new NotebookRow();
        row.wordKey = key;
        row.word = head;
        row.vi = vi;
        saveNotebook(row);
        return key;
    }

    private void awardStreak(int count) {
        if (count >= 7) grant("streak7");
    }

    private void noteWords() {
        Cursor cursor = db.rawQuery("SELECT COUNT(*) FROM card WHERE reps > 0", null);
        int count = cursor.moveToFirst() ? cursor.getInt(0) : 0;
        cursor.close();
        if (count >= 50) grant("words50");
    }

    private ArrayList<String> studyDays() {
        ArrayList<String> list = new ArrayList<>();
        Cursor cursor = db.rawQuery("SELECT DISTINCT day FROM study_event", null);
        while (cursor.moveToNext()) {
            String day = cursor.getString(0);
            if (day != null && !day.isEmpty()) list.add(day);
        }
        cursor.close();
        return list;
    }

    private ArrayList<String> storedFreezeDays() {
        Cursor cursor = db.rawQuery("SELECT freezeDays FROM profile WHERE id = 1", null);
        String raw = "[]";
        if (cursor.moveToFirst() && !cursor.isNull(0)) raw = cursor.getString(0);
        cursor.close();
        return LocalRules.parseDays(raw);
    }

    private DocRow readDoc(Cursor cursor) {
        DocRow row = new DocRow();
        row.id = cursor.getString(0);
        row.title = cursor.getString(1);
        row.kind = cursor.getString(2);
        row.source = cursor.getString(3);
        row.body = cursor.getString(4);
        row.createdAt = cursor.getLong(5);
        return row;
    }

    private JSONArray badgeArray() throws Exception {
        JSONArray rows = new JSONArray();
        Cursor cursor = db.rawQuery("SELECT badgeId, earnedAt FROM badge", null);
        while (cursor.moveToNext()) {
            String badgeId = cursor.getString(0);
            if (!LocalRules.isBadge(badgeId)) continue;
            JSONObject row = new JSONObject();
            row.put("badgeId", badgeId);
            row.put("earnedAt", cursor.getLong(1));
            rows.put(row);
        }
        cursor.close();
        return rows;
    }

    private JSONArray docArray() throws Exception {
        JSONArray rows = new JSONArray();
        Cursor cursor = db.rawQuery("SELECT id, title, kind, source, body, createdAt FROM reading_doc", null);
        while (cursor.moveToNext()) {
            JSONObject row = new JSONObject();
            row.put("id", cursor.getString(0));
            row.put("title", cursor.getString(1));
            row.put("kind", cursor.getString(2));
            row.put("source", cursor.getString(3));
            row.put("body", cursor.getString(4));
            row.put("createdAt", cursor.getLong(5));
            rows.put(row);
        }
        cursor.close();
        return rows;
    }

    private static String clip(String value, int max, String fallback) {
        if (value == null) return fallback;
        String trimmed = value.trim();
        if (trimmed.isEmpty()) return fallback;
        return trimmed.length() > max ? trimmed.substring(0, max) : trimmed;
    }

    private static boolean flag(JSONObject obj, String key, boolean fallback) {
        if (!obj.has(key) || obj.isNull(key)) return fallback;
        Object raw = obj.opt(key);
        if (raw instanceof Boolean) return (Boolean) raw;
        if (raw instanceof Number) return ((Number) raw).intValue() != 0;
        String text = String.valueOf(raw);
        if ("true".equalsIgnoreCase(text) || "1".equals(text)) return true;
        if ("false".equalsIgnoreCase(text) || "0".equals(text)) return false;
        return fallback;
    }
}
