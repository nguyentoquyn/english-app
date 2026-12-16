"use client";

import { useEffect, useRef } from "react";
import { buttonClass } from "@/components/ui";

export function Bookmarklet({ script }: { script: string }) {
  const link = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (link.current) link.current.href = script;
  }, [script]);

  return (
    <a ref={link} className={`${buttonClass} inline-flex`} draggable href="#kep">
      Kẹp từ
    </a>
  );
}
