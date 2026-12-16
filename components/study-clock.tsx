"use client";

import { useEffect, useRef, useState } from "react";
import { StudyIcon } from "./study-icon";

type Clock = { duration: number; left: number; end: number | null };

function remaining(clock: Clock) {
  if (clock.end === null) return clock.left;
  return Math.min(clock.duration, Math.max(0, Math.ceil((clock.end - Date.now()) / 1000)));
}

export function StudyClock({ minutes, owner }: { minutes: number; owner: string }) {
  const storage = "wiu-clock:" + owner + ":" + minutes;
  const [clock, setClock] = useState<Clock>({ duration: minutes*60, left: minutes*60, end: null });
  const dialog = useRef<HTMLDialogElement>(null);

  function save(next: Clock) {
    setClock(next);
    try { sessionStorage.setItem(storage, JSON.stringify(next)); } catch {}
  }

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved: Clock | null = JSON.parse(sessionStorage.getItem(storage) ?? "null");
        if (!saved || ![5, 10, 15, 25, 30, minutes].includes(saved.duration/60) ||
          !Number.isInteger(saved.left) || saved.left < 0 || saved.left > saved.duration ||
          (saved.end !== null && !Number.isSafeInteger(saved.end))) return;
        const left = remaining(saved);
        setClock({ ...saved, left, end: left ? saved.end : null });
      } catch {}
    });
    return () => cancelAnimationFrame(frame);
  }, [minutes, storage]);

  const { duration, left, end } = clock;
  useEffect(() => {
    if (end === null) return;
    const tick = () => {
      const seconds = remaining({ duration, left: 0, end });
      setClock(previous => previous.end !== end || previous.left === seconds ? previous :
        { duration, left: seconds, end: seconds ? end : null });
    };
    const timer = window.setInterval(tick, 500);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [duration, end]);

  const label = !left ? "Bắt đầu lại" : end ? "Tạm dừng đồng hồ" :
    left === duration ? "Bắt đầu hẹn giờ" : "Tiếp tục hẹn giờ";
  return <div className="space-clock">
    <button type="button" title={label} aria-label={label} onClick={() => {
      if (end) save({ duration, left: remaining(clock), end: null });
      else save({ duration, left: left || duration, end: Date.now() + (left || duration)*1000 });
    }}>
      <StudyIcon name={end ? "pause" : "play"} size={16}/>
      <span role="timer">{String(Math.floor(left/60)).padStart(2,"0")}:{String(left%60).padStart(2,"0")}</span>
    </button>
    <button type="button" aria-haspopup="dialog" title="Chọn thời lượng" aria-label="Chọn thời lượng"
      onClick={() => dialog.current?.showModal()}><StudyIcon name="clock" size={18}/></button>
    <span className={left ? "sr-only" : "clock-finished"} role="status">{!left && "Đã hết giờ học."}</span>
    <dialog ref={dialog} className="space-dialog" aria-labelledby="timer-title">
      <header><h2 id="timer-title">Hẹn giờ học</h2>
        <button type="button" aria-label="Đóng" onClick={()=>dialog.current?.close()}><StudyIcon name="cross"/></button>
      </header>
      <p>Chọn thời lượng để đặt lại đồng hồ. Mục tiêu ngày vẫn là {minutes} phút.</p>
      <div className="timer-durations">
        {[...new Set([5,10,15,25,30,minutes])].sort((a,b)=>a-b).map(value =>
          <button key={value} type="button" aria-pressed={duration===value*60} onClick={()=>{
            save({ duration:value*60, left:value*60, end:null });
            dialog.current?.close();
          }}>{value} phút</button>)}
      </div>
      <p>Đồng hồ vẫn chạy khi bạn chuyển tab. Thời gian trên đồng hồ không tự cộng vào tiến độ.</p>
      <button type="button" className="space-done" onClick={()=>{
        save({duration,left:duration,end:null});
        dialog.current?.close();
      }}>Đặt lại đồng hồ</button>
    </dialog>
  </div>;
}
