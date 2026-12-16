package app.wiuedu.learn;

import android.webkit.JavascriptInterface;

import org.json.JSONObject;

public class StudyBridge {
    private final MainActivity activity;
    private final ProgressDb db;

    public StudyBridge(MainActivity activity, ProgressDb db) {
        this.activity = activity;
        this.db = db;
    }

    @JavascriptInterface
    public String profileJson() {
        return db.profileJson();
    }

    @JavascriptInterface
    public String cardsJson() {
        return db.cardsJson();
    }

    @JavascriptInterface
    public String passedJson() {
        return db.passedJson();
    }

    @JavascriptInterface
    public String mistakesJson() {
        return db.mistakesJson();
    }

    @JavascriptInterface
    public void saveCard(String json) {
        try {
            db.saveCard(new JSONObject(json));
            ReviewWidget.refresh(activity);
        } catch (Exception ignored) {
            // the page shows the next card only after a successful round trip
        }
    }

    @JavascriptInterface
    public void saveUnit(String unitId, int score, boolean passed, int correct, int total) {
        db.saveUnit(unitId, score, passed, correct, total);
    }

    @JavascriptInterface
    public void saveMistake(String json) {
        try {
            db.saveMistake(new JSONObject(json));
        } catch (Exception ignored) {
            // a missed log should not block the next question
        }
    }

    @JavascriptInterface
    public void saveMock(String json) {
        try {
            db.saveMock(new JSONObject(json));
        } catch (Exception ignored) {
            // the page still shows the score
        }
    }

    @JavascriptInterface
    public String exportJson() {
        try {
            return db.exportJson();
        } catch (Exception ex) {
            return "";
        }
    }

    @JavascriptInterface
    public String importBackup(String typedKey, String json) {
        try {
            JSONObject bundle = new JSONObject(json);
            if (!"ranh-backup".equals(bundle.optString("kind"))) return "File này không phải bản sao lưu của Wiuedu.";
            String fileKey = bundle.optString("keyId");
            JSONObject person = bundle.optJSONObject("profile");
            if (fileKey.isEmpty() && person != null) fileKey = person.optString("keyId");
            String typed = typedKey == null ? "" : typedKey.trim();
            if (fileKey.isEmpty() || !fileKey.equals(typed)) {
                return "Key ID không khớp file. Gõ đúng mã trong file, rồi chọn lại. Gõ mã không kèm file thì không kéo được dữ liệu.";
            }
            db.importBundle(bundle, fileKey);
            ReviewWidget.refresh(activity);
            return "Đã nhập tiến độ.";
        } catch (Exception ex) {
            return "Không đọc được file.";
        }
    }

    @JavascriptInterface
    public void pickBackup() {
        activity.pickBackup();
    }

    @JavascriptInterface
    public void shareBackup() {
        activity.shareBackup();
    }

    @JavascriptInterface
    public void prepareSpeech(String text) {
        activity.prepareSpeech(text);
    }

    @JavascriptInterface
    public void playSpeech() {
        activity.playSpeech();
    }

    @JavascriptInterface
    public void seekSpeech(int deltaMs) {
        activity.seekSpeech(deltaMs);
    }

    @JavascriptInterface
    public void startListen() {
        activity.startListen();
    }
}
