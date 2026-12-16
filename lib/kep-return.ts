export function kepReturn(value: string | null | undefined) {
  if(value && /^\/(?:toeic|hom-nay|gia-su|thi|kham-pha|lo-trinh|on-tap|nghe|noi|doc|viet|luot|so-tu|tu-vung|phu-de|xep-lop|bat-dau|bai\/[a-z0-9-]+)(?:\?de=[a-zA-Z0-9-]+(?:&mode=thi)?)?$/.test(value))return value;
  if (!value || !value.startsWith("/kep")) return null;
  if (value !== "/kep" && !value.startsWith("/kep?")) return null;
  if (value.includes("\\") || value.includes("\n") || value.includes("\r")) return null;
  try {
    const url = new URL(value, "http://ranh.local");
    if (url.origin !== "http://ranh.local" || url.pathname !== "/kep") return null;
    const params = new URLSearchParams();
    const word = (url.searchParams.get("word") ?? "").replace(/[\u0000-\u001f]/g, "").trim().slice(0, 80);
    const example = (url.searchParams.get("example") ?? "").replace(/[\u0000-\u001f]/g, "").trim().slice(0, 180);
    const source = (url.searchParams.get("source") ?? "").replace(/[\u0000-\u001f]/g, "").trim().slice(0, 300);
    if (word) params.set("word", word);
    if (example) params.set("example", example);
    if (source) params.set("source", source);
    const query = params.toString();
    return query ? `/kep?${query}` : "/kep";
  } catch {
    return null;
  }
}
