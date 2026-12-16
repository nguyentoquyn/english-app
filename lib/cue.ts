let audio: AudioContext | null = null;

export function soundEnabled() {
  if (typeof window === "undefined") return true;
  return localStorage.getItem("ranh-sound") !== "off";
}

export function setSoundEnabled(on: boolean) {
  localStorage.setItem("ranh-sound", on ? "on" : "off");
  window.dispatchEvent(new Event("ranh-sound"));
}

export function playCue(kind: "ok" | "bad" | "flip") {
  if (typeof window === "undefined" || !soundEnabled()) return;
  const Ctx = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;
  audio ??= new Ctx();
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.frequency.value = kind === "bad" ? 196 : kind === "flip" ? 523 : 659;
  gain.gain.value = 0.045;
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start();
  const stopAt = audio.currentTime + 0.12;
  gain.gain.exponentialRampToValueAtTime(0.001, stopAt);
  osc.stop(stopAt);
}

export function buzz(pattern: number | number[]) {
  if (typeof navigator === "undefined" || !vibrationEnabled()) return;
  navigator.vibrate?.(pattern);
}

export function vibrationEnabled() {
  try { return localStorage.getItem("wiu-haptics") !== "off"; }
  catch { return false; }
}
