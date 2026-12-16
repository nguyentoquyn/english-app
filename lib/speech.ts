import type { Accent } from "@/content/types";

export function accentLang(accent: Accent) {
  return accent === "uk" ? "en-GB" : "en-US";
}

function pickVoice(lang: string) {
  const voices = [...(window.speechSynthesis?.getVoices?.() ?? [])].sort((a,b)=>Number(b.localService)-Number(a.localService));
  return (
    voices.find((voice) => voice.lang.toLowerCase() === lang.toLowerCase()) ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith(lang.slice(0, 2)))
  );
}

export function speakText(text: string, lang: string, rate = 1) {
  return new Promise<void>((resolve) => {
    if (typeof window === "undefined" || !window.speechSynthesis || !text.trim()) {
      resolve();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    const voice = pickVoice(lang);
    if (voice) utterance.voice = voice;
    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  });
}

export function speak(text: string, accent: Accent, rate = 1) {
  return speakText(text, accentLang(accent), rate);
}

export function speakVietnamese(text: string, rate = 1) {
  return speakText(text, "vi-VN", rate);
}

export function recognitionSupported() {
  return typeof window !== "undefined" && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function listenOnce(accent: Accent, timeoutMs = 9000) {
  const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Ctor) return Promise.reject(new Error("unsupported"));
  return new Promise<string>((resolve, reject) => {
    const recognition = new Ctor();
    recognition.lang = accentLang(accent);
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    const timer = window.setTimeout(() => recognition.stop(), timeoutMs);
    recognition.onresult = (event) => {
      window.clearTimeout(timer);
      resolve(event.results[0]?.[0]?.transcript ?? "");
    };
    recognition.onerror = (event) => {
      window.clearTimeout(timer);
      reject(new Error(event.error || "speech-error"));
    };
    recognition.onend = () => window.clearTimeout(timer);
    recognition.start();
  });
}
