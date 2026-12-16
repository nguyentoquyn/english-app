package app.wiuedu.learn;

import android.content.Intent;
import android.media.MediaPlayer;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;

import java.io.File;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class SpeechEngine {
    public interface Host {
        void onSpeechReady();
        void onHeard(String text);
        void onSpeechError(String message);
    }

    private final MainActivity activity;
    private final Host host;
    private final ExecutorService io = Executors.newSingleThreadExecutor();
    private final LinkedHashMap<String, File> cache = new LinkedHashMap<>();
    private TextToSpeech tts;
    private boolean ttsReady;
    private String pending;
    private String pendingAccent = "us";
    private float pendingRate = 1f;
    private boolean pendingVietnamese;
    private File file;
    private MediaPlayer player;
    private float playbackRate = 1f;
    private SpeechRecognizer recognizer;
    private int generation;
    private String accent = "us";

    public SpeechEngine(MainActivity activity, Host host) {
        this.activity = activity;
        this.host = host;
        tts = new TextToSpeech(activity, status -> {
            ttsReady = status == TextToSpeech.SUCCESS;
            if (ttsReady) applyVoice(pendingAccent, pendingRate, pendingVietnamese);
            if (ttsReady && pending != null) {
                String text = pending;
                pending = null;
                synthesize(text, pendingAccent, pendingRate, pendingVietnamese);
            }
        });
    }

    public void synthesize(String text, String accentCode, float rate, boolean vietnamese) {
        int ticket = ++generation;
        pendingAccent = accentCode;
        pendingRate = rate;
        pendingVietnamese = vietnamese;
        accent = accentCode;
        if (!vietnamese && !"uk".equals(accentCode)) {
            File downloaded = AudioPackKt.audioFile(activity,text);
            if (downloaded.length()>44) {
                pending=null;
                playbackRate=rate;
                file=downloaded;
                activity.runOnUiThread(() -> { if(ticket==generation) host.onSpeechReady(); });
                return;
            }
        }
        playbackRate=1f;
        if (!ttsReady || tts == null) {
            pending = text;
            return;
        }
        io.execute(() -> writeWav(text, accentCode, rate, vietnamese, ticket));
    }

    private void writeWav(String text, String accentCode, float rate, boolean vietnamese, int ticket) {
        if (ticket != generation || tts == null) return;
        String key = (vietnamese ? "vi" : accentCode) + "|" + rate + "|" + text;
        File cached;
        synchronized (cache) {
            cached = cache.get(key);
        }
        if (cached != null && cached.exists()) {
            file = cached;
            if (ticket == generation) activity.runOnUiThread(host::onSpeechReady);
            return;
        }
        File target = new File(activity.getCacheDir(), "wiuedu-" + Integer.toHexString(key.hashCode()) + ".wav");
        applyVoice(accentCode, rate, vietnamese);
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override
            public void onStart(String utteranceId) {
            }

            @Override
            public void onDone(String utteranceId) {
                if (ticket != generation) return;
                remember(key, target);
                file = target;
                activity.runOnUiThread(host::onSpeechReady);
            }

            @Override
            public void onError(String utteranceId) {
                if (ticket != generation) return;
                activity.runOnUiThread(() -> host.onSpeechError("Máy chưa đọc được câu này."));
            }
        });
        tts.synthesizeToFile(text, new Bundle(), target, "wiuedu-" + ticket);
    }

    private void applyVoice(String accentCode, float rate, boolean vietnamese) {
        if (tts == null) return;
        float safe = Math.max(0.5f, Math.min(1.5f, rate));
        tts.setSpeechRate(safe);
        if (vietnamese) tts.setLanguage(Locale.forLanguageTag("vi-VN"));
        else tts.setLanguage("uk".equals(accentCode) ? Locale.UK : Locale.US);
    }

    private void remember(String key, File target) {
        synchronized (cache) {
            cache.remove(key);
            cache.put(key, target);
            while (cache.size() > 4) {
                Iterator<Map.Entry<String, File>> iterator = cache.entrySet().iterator();
                Map.Entry<String, File> eldest = iterator.next();
                iterator.remove();
                File old = eldest.getValue();
                if (old != null && !old.equals(target) && old.exists() && !old.delete()) {
                    old.deleteOnExit();
                }
            }
        }
    }

    public void play() {
        File target = file;
        if (target == null || !target.exists()) return;
        activity.runOnUiThread(() -> startPlayer(target));
    }

    private void startPlayer(File target) {
        releasePlayer();
        MediaPlayer next = new MediaPlayer();
        player = next;
        try {
            next.setDataSource(target.getAbsolutePath());
            float speed=playbackRate;
            next.setOnPreparedListener(mp -> {
                if(speed!=1f) try { mp.setPlaybackParams(mp.getPlaybackParams().setSpeed(speed)); } catch(RuntimeException ignored) {}
                mp.start();
            });
            next.setOnErrorListener((mp, what, extra) -> {
                host.onSpeechError("Chưa phát được giọng máy.");
                return true;
            });
            next.prepareAsync();
        } catch (Exception ex) {
            host.onSpeechError("Chưa phát được giọng máy.");
        }
    }

    public void seekBy(int deltaMs) {
        if (player == null) return;
        try {
            int duration = player.getDuration();
            int next = Math.max(0, Math.min(duration, player.getCurrentPosition() + deltaMs));
            player.seekTo(next);
        } catch (Exception ignored) {
            // the clip is still preparing
        }
    }

    public void listen() {
        if (!SpeechRecognizer.isRecognitionAvailable(activity)) {
            host.onSpeechError("no-recognizer");
            return;
        }
        if (recognizer != null) recognizer.destroy();
        recognizer = SpeechRecognizer.createSpeechRecognizer(activity);
        recognizer.setRecognitionListener(new RecognitionListener() {
            @Override
            public void onReadyForSpeech(Bundle params) {
            }

            @Override
            public void onBeginningOfSpeech() {
            }

            @Override
            public void onRmsChanged(float rmsdB) {
            }

            @Override
            public void onBufferReceived(byte[] buffer) {
            }

            @Override
            public void onEndOfSpeech() {
            }

            @Override
            public void onError(int error) {
                boolean missing = error == SpeechRecognizer.ERROR_NETWORK
                        || error == SpeechRecognizer.ERROR_NETWORK_TIMEOUT
                        || error == SpeechRecognizer.ERROR_SERVER
                        || error == SpeechRecognizer.ERROR_CLIENT
                        || error == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS
                        || error == SpeechRecognizer.ERROR_RECOGNIZER_BUSY;
                host.onSpeechError(missing ? "no-recognizer" : "retry");
            }

            @Override
            public void onResults(Bundle results) {
                ArrayList<String> lines = results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                host.onHeard(lines == null || lines.isEmpty() ? "" : lines.get(0));
            }

            @Override
            public void onPartialResults(Bundle partialResults) {
            }

            @Override
            public void onEvent(int eventType, Bundle params) {
            }
        });
        Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "uk".equals(accent) ? "en-GB" : "en-US");
        intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
        recognizer.startListening(intent);
    }

    public void stop() {
        generation += 1;
        pending = null;
        if (tts != null) tts.stop();
        activity.runOnUiThread(this::releasePlayer);
    }

    public void shutdown() {
        stop();
        if (recognizer != null) {
            recognizer.destroy();
            recognizer = null;
        }
        if (tts != null) {
            tts.shutdown();
            tts = null;
        }
        io.shutdown();
    }

    private void releasePlayer() {
        if (player == null) return;
        player.release();
        player = null;
    }
}
