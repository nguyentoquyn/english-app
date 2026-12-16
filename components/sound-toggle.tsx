"use client";
import { StudyIcon } from "@/components/study-icon";

import { useEffect, useState } from "react";
import { setSoundEnabled, soundEnabled } from "@/lib/cue";

export function SoundToggle() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const sync = () => setOn(soundEnabled());
    sync();
    window.addEventListener("ranh-sound", sync);
    return () => window.removeEventListener("ranh-sound", sync);
  }, []);
  return (
    <button
      aria-pressed={on} aria-label={on?"Tắt âm thanh":"Bật âm thanh"} className="audio-switch inline-flex gap-2 min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-xs font-medium text-muted"
      onClick={() => setSoundEnabled(!on)}
      type="button"
    >
      <StudyIcon name={on?"speaker":"mute"} size={19}/><span>{on ? "Âm thanh" : "Đã tắt tiếng"}</span>
    </button>
  );
}
