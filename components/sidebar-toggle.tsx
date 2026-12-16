"use client";

// Thanh bên đã bỏ. Khóa ranh-sidebar giữ nguyên tên, không còn nút thu menu.
import { useEffect, useState } from "react";
import { quietClass } from "@/components/ui";

export function SidebarToggle() {
  const [thin, setThin] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("ranh-sidebar") === "thin";
    setThin(saved);
    document.documentElement.dataset.sidebar = saved ? "thin" : "wide";
  }, []);
  return (
    <button
      className={`${quietClass} mb-4 w-full px-2`}
      onClick={() => {
        const next = !thin;
        setThin(next);
        document.documentElement.dataset.sidebar = next ? "thin" : "wide";
        localStorage.setItem("ranh-sidebar", next ? "thin" : "wide");
      }}
      type="button"
    >
      <span className="nav-label">{thin ? "Mở menu" : "Thu gọn"}</span>
      <span className="nav-mark">{thin ? "»" : "«"}</span>
    </button>
  );
}
