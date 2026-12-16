export type Cue = { start: number; end: number; en: string; vi: string };

export function youtubeId(input: string) {
  const text = input.trim();
  if (/^[\w-]{11}$/.test(text)) return text;
  try {
    const url = new URL(text);
    const host = url.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0] ?? "";
      return /^[\w-]{11}$/.test(id) ? id : null;
    }
    if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com") {
      const fromQuery = url.searchParams.get("v") ?? "";
      if (/^[\w-]{11}$/.test(fromQuery)) return fromQuery;
      const nested = url.pathname.match(/\/(?:shorts|embed|live)\/([\w-]{11})/);
      return nested?.[1] ?? null;
    }
  } catch {
    return null;
  }
  return null;
}

function seconds(stamp: string) {
  const [clock, fraction = "0"] = stamp.trim().replace(".", ",").split(",");
  const parts = clock.split(":").map(Number);
  if (parts.some((part) => !Number.isFinite(part))) return null;
  const [hours, minutes, secs] = parts.length === 3 ? parts : parts.length === 2 ? [0, parts[0], parts[1]] : [0, 0, parts[0]];
  return hours * 3600 + minutes * 60 + secs + Number(`0.${fraction.replace(/\D/g, "") || "0"}`);
}

function parseSrt(raw: string): Cue[] {
  const blocks = raw.replace(/\r/g, "").split(/\n{2,}/);
  const cues: Cue[] = [];
  for (const block of blocks) {
    const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
    const timing = lines.find((line) => line.includes("-->"));
    if (!timing) continue;
    const [from, to] = timing.split("-->");
    const start = seconds(from ?? "");
    const end = seconds(to ?? "");
    if (start === null || end === null || end <= start) continue;
    const text = lines.filter((line) => line !== timing && !/^\d+$/.test(line)).join(" ");
    const [en, vi = ""] = text.split("|").map((part) => part.trim());
    if (!en) continue;
    cues.push({ start, end, en, vi });
  }
  return cues;
}

export function parseCues(raw: string): Cue[] {
  const text = raw.replace(/^\uFEFF/, "").trim();
  if (!text) return [];
  if (text.includes("-->")) return parseSrt(text).slice(0, 80);
  const cues: Cue[] = [];
  for (const line of text.split(/\n+/)) {
    const parts = line.split("|").map((part) => part.trim());
    if (parts.length < 2) continue;
    const range = parts[0].split("-").map(Number);
    const start = range[0];
    const end = Number.isFinite(range[1]) ? range[1] : start + 3;
    if (!Number.isFinite(start) || !parts[1]) continue;
    cues.push({ start, end, en: parts[1].slice(0, 240), vi: (parts[2] ?? "").slice(0, 240) });
    if (cues.length >= 80) break;
  }
  return cues;
}

export function readCues(raw: string): Cue[] {
  try {
    const value = JSON.parse(raw) as unknown;
    if (!Array.isArray(value)) return [];
    return value.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const row = item as Record<string, unknown>;
      const en = typeof row.en === "string" ? row.en : "";
      if (!en) return [];
      return [{
        start: Number(row.start) || 0,
        end: Number(row.end) || 0,
        en: en.slice(0, 240),
        vi: typeof row.vi === "string" ? row.vi.slice(0, 240) : "",
      }];
    });
  } catch {
    return [];
  }
}
