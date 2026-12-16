import "server-only";

import { lookup } from "node:dns/promises";
import { strFromU8, unzipSync } from "fflate";

const BODY_LIMIT = 12000;

export function isPrivateHost(host: string) {
  const name = host.replace(/^\[|\]$/g, "").toLowerCase();
  if (!name || name === "localhost" || name.endsWith(".localhost") || name.endsWith(".local") || name.endsWith(".internal")) return true;
  if (name === "0.0.0.0" || name === "::1" || name === "::") return true;
  const v4 = name.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (v4) {
    const parts = v4.slice(1).map(Number);
    if (parts.some((part) => part > 255)) return true;
    const [a, b] = parts;
    if (a === 10 || a === 127 || a === 0 || a >= 224) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    return false;
  }
  if (name.includes(":")) {
    const head = name.split(":")[0] ?? "";
    if (head === "" || head.startsWith("fc") || head.startsWith("fd") || head.startsWith("fe8") || head.startsWith("fe9") || head.startsWith("fea") || head.startsWith("feb")) return true;
  }
  return false;
}

function decode(text: string) {
  return text
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function htmlToText(html: string) {
  const withoutCode = html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ");
  const article = withoutCode.match(/<article[\s\S]*?<\/article>/i)?.[0] ?? withoutCode;
  const paragraphs = [...article.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((match) => decode(match[1] ?? ""))
    .filter((line) => line.length > 40);
  const body = paragraphs.join("\n\n");
  return (body.length > 200 ? body : decode(article)).slice(0, BODY_LIMIT);
}

export function textFromEpub(bytes: Uint8Array) {
  let files: Record<string, Uint8Array>;
  try {
    files = unzipSync(bytes);
  } catch {
    return "";
  }
  const names = Object.keys(files)
    .filter((name) => /\.x?html?$/i.test(name) && !/nav|toc|cover/i.test(name))
    .sort();
  const text = names.map((name) => htmlToText(strFromU8(files[name]))).filter(Boolean).join("\n\n");
  return text.slice(0, BODY_LIMIT);
}

export async function textFromPdf(bytes: Uint8Array) {
  const { extractText } = await import("unpdf");
  const { text } = await extractText(bytes, { mergePages: true });
  return text.replace(/[ \t]{2,}/g, " ").trim().slice(0, BODY_LIMIT);
}

async function reachable(url: URL) {
  if (url.protocol !== "http:" && url.protocol !== "https:") return false;
  if (url.username || url.password) return false;
  if (isPrivateHost(url.hostname)) return false;
  try {
    const found = await lookup(url.hostname, { all: true });
    return found.length > 0 && found.every((item) => !isPrivateHost(item.address));
  } catch {
    return false;
  }
}

export async function textFromUrl(input: string) {
  let current: URL;
  try {
    current = new URL(input.trim());
  } catch {
    return { ok: false as const, message: "Địa chỉ bài chưa đúng." };
  }
  for (let hop = 0; hop < 3; hop += 1) {
    if (!(await reachable(current))) return { ok: false as const, message: "Chỉ nhận trang web công khai." };
    let response: Response;
    try {
      response = await fetch(current, {
        redirect: "manual",
        signal: AbortSignal.timeout(8000),
        headers: { accept: "text/html,text/plain", "user-agent": "RanhReader" },
      });
    } catch {
      return { ok: false as const, message: "Không mở được trang này." };
    }
    if (response.status >= 300 && response.status < 400) {
      const next = response.headers.get("location");
      if (!next) return { ok: false as const, message: "Trang chuyển hướng không rõ." };
      current = new URL(next, current);
      continue;
    }
    if (!response.ok) return { ok: false as const, message: "Trang không trả nội dung đọc được." };
    const type = response.headers.get("content-type") ?? "";
    if (type && !/text\/html|text\/plain|application\/xhtml/i.test(type)) {
      return { ok: false as const, message: "Trang này không phải bài viết." };
    }
    const html = await response.text();
    if (html.length > 1_500_000) return { ok: false as const, message: "Bài dài quá, hãy dán đoạn cần đọc." };
    const title = decode(html.match(/<title[^>]*>([^<]{1,140})/i)?.[1] ?? current.hostname).slice(0, 140);
    const body = htmlToText(html);
    if (body.length < 80) return { ok: false as const, message: "Không tách được đoạn văn từ trang này. Hãy dán chữ vào ô bên dưới." };
    return { ok: true as const, title, body, source: current.toString().slice(0, 300) };
  }
  return { ok: false as const, message: "Trang chuyển hướng quá nhiều lần." };
}
