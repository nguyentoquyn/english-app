export const READY_COOKIE = "wiuedu-ready";

export const readyCookieOptions = {
  path: "/",
  sameSite: "lax" as const,
  maxAge: 60 * 60 * 24 * 400,
};
