package app.wiuedu.learn;

import android.Manifest;
import androidx.activity.ComponentActivity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.widget.Toast;

import androidx.core.content.FileProvider;
import android.view.KeyEvent;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

public class MainActivity extends ComponentActivity implements SpeechEngine.Host {
    private static final String PREFS = "wiuedu";
    private static final String KEY_SERVER = "server";
    private static final String KEY_MODE = "mode";
    private static final int MIC_REQUEST = 41;
    private static final int FILE_REQUEST = 42;
    private static final int IMPORT_REQUEST = 43;
    private static final int EXPORT_REQUEST = 44;

    private WebView web;
    private SharedPreferences prefs;
    private ProgressDb progress;
    private SpeechEngine speech;
    private boolean showingError;
    private boolean localMode;
    private boolean pendingListen;
    private PermissionRequest pendingAudio;
    private ValueCallback<Uri[]> fileCallback;
    private String pendingExport;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        prefs = getSharedPreferences(PREFS, MODE_PRIVATE);
        progress = new ProgressDb(this);
        speech = new SpeechEngine(this, this);
        if ("local".equals(getIntent().getStringExtra("mode"))) {
            prefs.edit().putString(KEY_MODE, "local").apply();
            showLocal();
            return;
        }
        String mode = prefs.getString(KEY_MODE, "");
        if ("local".equals(mode)) showLocal();
        else if ("remote".equals(mode)) showWeb(prefs.getString(KEY_SERVER, ""));
        else showGate();
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        if ("local".equals(intent.getStringExtra("mode"))) {
            prefs.edit().putString(KEY_MODE, "local").apply();
            showLocal();
        }
    }

    private void showGate() {
        cancelBridges();
        showingError = false;
        localMode = false;
        web = null;
        LocalHost.showChooser(this, prefs.getString(KEY_SERVER, ""));
    }

    public void openChooser() {
        showGate();
    }

    public void beginLocal() {
        prefs.edit().putString(KEY_MODE, "local").apply();
        showLocal();
    }

    public void beginRemote(String raw) {
        String next = raw == null ? "" : raw.trim();
        if (!next.startsWith("http://") && !next.startsWith("https://")) {
            Toast.makeText(this, "Địa chỉ cần bắt đầu bằng http:// hoặc https://", Toast.LENGTH_LONG).show();
            return;
        }
        while (next.endsWith("/")) next = next.substring(0, next.length() - 1);
        prefs.edit().putString(KEY_SERVER, next).putString(KEY_MODE, "remote").apply();
        showWeb(next);
    }

    public String practiceServer() { return prefs.getString(KEY_SERVER, ""); }

    public ProgressDb store() {
        return progress;
    }

    private void showOffline() {
        if (showingError) return;
        cancelBridges();
        showingError = true;
        localMode = false;
        web = null;
        setContentView(R.layout.activity_error);
        Button change = findViewById(R.id.change);
        change.setOnClickListener(view -> showGate());
    }

    private void showLocal() {
        cancelBridges();
        showingError = false;
        localMode = true;
        web = null;
        LocalHost.showStudy(this);
    }

    private void showWeb(String origin) {
        if (origin == null || origin.isEmpty()) {
            showGate();
            return;
        }
        cancelBridges();
        showingError = false;
        localMode = false;
        setContentView(R.layout.activity_web);
        web = findViewById(R.id.web);
        Button change = findViewById(R.id.change);
        change.setText("Đổi cửa");
        change.setOnClickListener(view -> showGate());
        prepareWeb(false);
        web.loadUrl(origin);
    }

    private void prepareWeb(boolean local) {
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(local);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                String next = request.getUrl().toString();
                if (localMode) return !(next.startsWith("file:///android_asset/") || next.startsWith("about:"));
                return !(next.startsWith("http://") || next.startsWith("https://"));
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, android.webkit.WebResourceError error) {
                if (localMode || request == null || !request.isForMainFrame()) return;
                view.post(() -> showOffline());
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(PermissionRequest request) {
                if (localMode || !wantsAudio(request)) {
                    request.deny();
                    return;
                }
                if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                    request.grant(new String[] {PermissionRequest.RESOURCE_AUDIO_CAPTURE});
                    return;
                }
                if (pendingAudio != null) pendingAudio.deny();
                pendingAudio = request;
                requestPermissions(new String[] {Manifest.permission.RECORD_AUDIO}, MIC_REQUEST);
            }

            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = callback;
                try {
                    startActivityForResult(params.createIntent(), FILE_REQUEST);
                } catch (ActivityNotFoundException ex) {
                    fileCallback = null;
                    Toast.makeText(MainActivity.this, "Máy không mở được hộp chọn file.", Toast.LENGTH_LONG).show();
                    return false;
                }
                return true;
            }
        });
    }

    public void pickBackup() {
        runOnUiThread(() -> {
            Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
            intent.addCategory(Intent.CATEGORY_OPENABLE);
            intent.setType("application/json");
            try {
                startActivityForResult(intent, IMPORT_REQUEST);
            } catch (ActivityNotFoundException ex) {
                Toast.makeText(this, "Máy không mở được hộp chọn file.", Toast.LENGTH_LONG).show();
            }
        });
    }

    public void shareBackup() {
        runOnUiThread(() -> {
            try {
                pendingExport = progress.exportJson();
            } catch (Exception ex) {
                Toast.makeText(this, "Chưa xuất được file.", Toast.LENGTH_LONG).show();
                return;
            }
            Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
            intent.addCategory(Intent.CATEGORY_OPENABLE);
            intent.setType("application/json");
            intent.putExtra(Intent.EXTRA_TITLE, "wiuedu-" + java.time.LocalDate.now() + ".json");
            try {
                startActivityForResult(intent, EXPORT_REQUEST);
            } catch (ActivityNotFoundException ex) {
                pendingExport = null;
                Toast.makeText(this, "Máy không mở được chỗ lưu file.", Toast.LENGTH_LONG).show();
            }
        });
    }

    public void prepareSpeech(String text) {
        prepareSpeech(text, "us", 1f, false);
    }

    public void prepareSpeech(String text, String accent, float rate, boolean vietnamese) {
        runOnUiThread(() -> speech.synthesize(text, accent, rate, vietnamese));
    }

    public void stopSpeech() {
        if (speech != null) speech.stop();
    }

    public void shareExport() {
        new Thread(() -> {
            try {
                String json = progress.exportJson();
                File dir = new File(getCacheDir(), "share");
                if (!dir.exists() && !dir.mkdirs()) throw new IllegalStateException("share");
                File file = new File(dir, "wiuedu-backup.json");
                try (OutputStream out = new FileOutputStream(file)) {
                    out.write(json.getBytes(StandardCharsets.UTF_8));
                }
                Uri uri = FileProvider.getUriForFile(this, getPackageName() + ".files", file);
                runOnUiThread(() -> {
                    Intent send = new Intent(Intent.ACTION_SEND);
                    send.setType("application/json");
                    send.putExtra(Intent.EXTRA_STREAM, uri);
                    send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    try {
                        startActivity(Intent.createChooser(send, "Chia sẻ file sao lưu"));
                    } catch (ActivityNotFoundException ex) {
                        Toast.makeText(this, "Máy không mở được chỗ chia sẻ.", Toast.LENGTH_LONG).show();
                    }
                });
            } catch (Exception ex) {
                runOnUiThread(() -> Toast.makeText(this, "Chưa chia sẻ được file.", Toast.LENGTH_LONG).show());
            }
        }).start();
    }

    public void playSpeech() {
        runOnUiThread(() -> speech.play());
    }

    public void seekSpeech(int deltaMs) {
        runOnUiThread(() -> speech.seekBy(deltaMs));
    }

    public void startListen() {
        runOnUiThread(() -> {
            if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
                pendingListen = true;
                requestPermissions(new String[] {Manifest.permission.RECORD_AUDIO}, MIC_REQUEST);
                return;
            }
            speech.listen();
        });
    }

    private void tellPage(String call) {
        if (web == null) return;
        web.post(() -> web.evaluateJavascript(call, null));
    }

    @Override
    public void onSpeechReady() {
        if (localMode) LocalHost.onReady();
        else tellPage("window.onSpeechReady && window.onSpeechReady()");
    }

    @Override
    public void onHeard(String text) {
        if (localMode) {
            LocalHost.onHeard(text == null ? "" : text);
            return;
        }
        try {
            tellPage("window.onHeard && window.onHeard(" + JSONObject.quote(text) + ")");
        } catch (Exception ignored) {
            tellPage("window.onHeard && window.onHeard('')");
        }
    }

    @Override
    public void onSpeechError(String message) {
        if (localMode) {
            LocalHost.onSpeechError(message == null ? "" : message);
            return;
        }
        try {
            tellPage("window.onSpeechError && window.onSpeechError(" + JSONObject.quote(message) + ")");
        } catch (Exception ignored) {
            // the page can still move on
        }
    }

    private boolean wantsAudio(PermissionRequest request) {
        for (String resource : request.getResources()) {
            if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(resource)) return true;
        }
        return false;
    }

    private void cancelBridges() {
        if (pendingAudio != null) {
            pendingAudio.deny();
            pendingAudio = null;
        }
        if (fileCallback != null) {
            fileCallback.onReceiveValue(null);
            fileCallback = null;
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(requestCode, permissions, results);
        if (requestCode != MIC_REQUEST) return;
        boolean granted = results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED;
        if (pendingAudio != null) {
            if (granted) pendingAudio.grant(new String[] {PermissionRequest.RESOURCE_AUDIO_CAPTURE});
            else pendingAudio.deny();
            pendingAudio = null;
        }
        if (pendingListen) {
            pendingListen = false;
            if (granted) speech.listen();
            else Toast.makeText(this, "Cần quyền micro để luyện nói.", Toast.LENGTH_LONG).show();
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == FILE_REQUEST && fileCallback != null) {
            fileCallback.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(resultCode, data));
            fileCallback = null;
            return;
        }
        if (resultCode != RESULT_OK || data == null || data.getData() == null) return;
        Uri uri = data.getData();
        if (requestCode == EXPORT_REQUEST && pendingExport != null) {
            try (OutputStream out = getContentResolver().openOutputStream(uri)) {
                if (out != null) out.write(pendingExport.getBytes(StandardCharsets.UTF_8));
                Toast.makeText(this, "Đã lưu file sao lưu.", Toast.LENGTH_LONG).show();
            } catch (Exception ex) {
                Toast.makeText(this, "Chưa lưu được file.", Toast.LENGTH_LONG).show();
            }
            pendingExport = null;
            return;
        }
        if (requestCode == IMPORT_REQUEST) {
            StringBuilder text = new StringBuilder();
            try (InputStream in = getContentResolver().openInputStream(uri);
                 BufferedReader reader = new BufferedReader(new InputStreamReader(in, StandardCharsets.UTF_8))) {
                char[] buf = new char[4096];
                int count;
                while ((count = reader.read(buf)) >= 0 && text.length() < 2_000_000) text.append(buf, 0, count);
            } catch (Exception ex) {
                Toast.makeText(this, "Không đọc được file.", Toast.LENGTH_LONG).show();
                return;
            }
            if (localMode) {
                LocalHost.onFile(text.toString());
                return;
            }
            try {
                tellPage("window.onBackupFile && window.onBackupFile(" + JSONObject.quote(text.toString()) + ")");
            } catch (Exception ex) {
                Toast.makeText(this, "Không đọc được file.", Toast.LENGTH_LONG).show();
            }
        }
    }

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_BACK && web != null && web.canGoBack()) {
            web.goBack();
            return true;
        }
        return super.onKeyDown(keyCode, event);
    }

    @Override
    protected void onStop() {
        if (speech != null) speech.stop();
        LocalHost.onStopped();
        LocalHost.flushClock(this);
        super.onStop();
    }

    @Override
    protected void onDestroy() {
        LocalHost.detach(this);
        if (speech != null) speech.shutdown();
        super.onDestroy();
    }
}
