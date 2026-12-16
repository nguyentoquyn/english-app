"use client";
import { StudyIcon } from "@/components/study-icon";

import { useEffect, useState } from "react";

let depth = 0;

export function FocusMode({ active }: { active: boolean }) {
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    if (!active || expanded) return;
    depth += 1;
    document.documentElement.dataset.focus = "on";
    return () => {
      depth = Math.max(0, depth - 1);
      if (depth === 0) delete document.documentElement.dataset.focus;
    };
  }, [active, expanded]);
  if (!active) return null;
  return <button type="button" className="focus-toggle" aria-pressed={!expanded}
    onClick={()=>setExpanded(value=>!value)}>
    <StudyIcon name={expanded?"focus":"menu"} size={18}/>
    {expanded ? "Tập trung" : "Hiện menu"}
  </button>;
}
