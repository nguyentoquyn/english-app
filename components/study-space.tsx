"use client";

import { vibrationEnabled } from "@/lib/cue";
import { SoundToggle } from "./sound-toggle";
import {OfflineLibrary} from "./offline";
import { useEffect, useRef, useState } from "react";
import { StudyIcon } from "./study-icon";
import { StudyClock } from "./study-clock";
import { Scenery } from "./study-scenery";

const themes = [["lake","Hồ xanh","hills"],["sunset","Chiều ấm","sun"],["night","Đêm sao","moon"],["plain","Tối giản","focus"]] as const;
type Scene = typeof themes[number][0];


export function StudySpace({minutes,owner}:{minutes:number;owner:string}) {
  const [scene,setScene]=useState<Scene>("lake");
  const [haptics,setHaptics]=useState(false);
  const [still,setStill]=useState(false);
  const [open,toggle]=useState(false);
  const trigger=useRef<HTMLButtonElement>(null);
  const dialog=useRef<HTMLDialogElement>(null);

  useEffect(()=>{
    try {
      const saved=localStorage.getItem("wiu-scene");
      const selected=themes.find(([key])=>key===saved);
      const quiet=localStorage.getItem("wiu-still")==="yes";
      document.documentElement.dataset.scene=selected?.[0]??"lake";
      document.documentElement.setAttribute("data-still",quiet?"yes":"no");
      const frame=requestAnimationFrame(()=>{setScene(selected?.[0]??"lake");setStill(quiet);setHaptics(vibrationEnabled());});
      return ()=>cancelAnimationFrame(frame);
    } catch { /* The controls also work without storage. */ }
  },[]);
  function change(next:Scene,quiet:boolean) {
    setScene(next);setStill(quiet);
    document.documentElement.setAttribute("data-scene",next);
    document.documentElement.setAttribute("data-still",quiet?"yes":"no");
    try {localStorage.setItem("wiu-scene",next);localStorage.setItem("wiu-still",quiet?"yes":"no");} catch {}
  }
  return <>
    <div className="space-canvas"><Scenery/></div>
    <div className="space-tools">
        <OfflineLibrary owner={owner}/>
    <button ref={trigger} type="button" className="space-launch" aria-haspopup="dialog" aria-expanded={open}
      aria-label="Không gian học" title="Không gian học" onClick={()=>{dialog.current?.showModal();toggle(true);}}>
      <StudyIcon name={themes.find(([key])=>key===scene)?.[2]}/><span>Không gian học</span>
    </button>
    <StudyClock key={owner+":"+minutes} owner={owner} minutes={minutes}/>
    </div>
    <dialog className="space-dialog" aria-labelledby="space-title" ref={dialog} onClose={()=>{toggle(false);trigger.current?.focus();}}>
      <header><h2 id="space-title">Không gian học</h2><button type="button" aria-label="Đóng" onClick={()=>dialog.current?.close()}><StudyIcon name="cross"/></button></header>
      <p>Chọn khung cảnh cho buổi học trên thiết bị này.</p>
      <div className="scene-choices">{themes.map(([key,title,icon])=>
        <button type="button" key={key} data-scene={key} aria-pressed={scene===key} onClick={()=>change(key,still)}>
          <span className="scene-preview">{key==="plain"?<StudyIcon name="focus" size={34}/>:<Scenery/>}</span>
          <span><StudyIcon name={icon} size={18}/>{title}{key===scene&&<StudyIcon name="check" size={18}/>}</span>
        </button>)}</div>
      <label><input type="checkbox" checked={still} onChange={event=>change(scene,event.target.checked)}/> Tắt chuyển động trang trí</label>
      <label><input type="checkbox" checked={haptics} onChange={event=>{
        const on=event.target.checked;
        try {localStorage.setItem("wiu-haptics",on?"on":"off");setHaptics(on)} catch {setHaptics(false)}
      }}/> Rung phản hồi nếu thiết bị hỗ trợ</label>
      <SoundToggle/>
      <p>Trang luôn tôn trọng chế độ giảm chuyển động của thiết bị.</p>
      <button className="space-done" onClick={()=>dialog.current?.close()} type="button">Xong</button>
    </dialog>
  </>;
}
