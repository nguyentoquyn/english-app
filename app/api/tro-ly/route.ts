import { guideReply, type GuideTurn } from "@/lib/guide";
import { requireUser } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const user = await requireUser();
  const body = (await request.json().catch(() => null)) as { message?: unknown; path?: unknown; history?: unknown } | null;
  if (body && "message" in body && body.message !== undefined && typeof body.message !== "string") {
    return Response.json({ text: "Nhập một câu.", links: [], suggestions: [] }, { status: 400 });
  }
  const message = typeof body?.message === "string" ? body.message : "";
  const path = typeof body?.path === "string" ? body.path : "";
  const history: GuideTurn[] = Array.isArray(body?.history)
    ? body.history.flatMap((item) => {
        if (!item || typeof item !== "object") return [];
        const row = item as { role?: unknown; text?: unknown };
        if (typeof row.text !== "string") return [];
        return [{ role: row.role === "user" ? "user" : "u", text: row.text.slice(0, 400) }];
      })
    : [];
  return Response.json(
    guideReply({
      message,
      path,
      userId: user?.session.user.id ?? null,
      history: history.slice(-6),
    }),
  );
}
