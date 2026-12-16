"use client";

import { useEffect, useState } from "react";

export function SyncChip() {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const sync = () => setOnline(navigator.onLine);
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);
  if (online) return null;
  return (
    <span className="text-xs font-medium text-amber" title="Bài đang mở vẫn ở trên màn hình. Thao tác mới lưu khi có mạng trở lại.">
      Không có mạng
    </span>
  );
}
