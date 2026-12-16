"use client";

import { useEffect } from "react";

export function ThemeSync({ theme, fontSize, showIpa }: { theme: string; fontSize: string; showIpa: boolean }) {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.font = fontSize;
    root.dataset.ipa = showIpa ? "on" : "off";
  }, [theme, fontSize, showIpa]);
  return null;
}
