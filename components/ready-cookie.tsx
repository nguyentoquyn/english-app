"use client";

import { READY_COOKIE, readyCookieOptions } from "@/lib/ready-cookie";

export function ReadyCookie({ ready }: { ready: boolean }) {
  if (typeof document !== "undefined") {
    document.cookie = `${READY_COOKIE}=${ready ? "1" : "0"}; Path=${readyCookieOptions.path}; Max-Age=${readyCookieOptions.maxAge}; SameSite=Lax`;
  }
  return null;
}
