import fs from "node:fs";
import { unzipSync, strFromU8 } from "fflate";

function decodeXml(value) {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&amp;/g, "&");
}

function columnIndex(ref) {
  const letters = ref.replace(/[0-9]/g, "");
  let index = 0;
  for (const char of letters) index = index * 26 + (char.charCodeAt(0) - 64);
  return Math.max(0, index - 1);
}

function sheetRows(book, sheetName) {
  const sharedFile = book["xl/sharedStrings.xml"];
  const shared = sharedFile
    ? [...strFromU8(sharedFile).matchAll(/<si\b[\s\S]*?<\/si>/g)].map((block) =>
        [...block[0].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((part) => decodeXml(part[1])).join(""),
      )
    : [];
  const sheet = strFromU8(book[sheetName]);
  const rows = [];
  for (const row of sheet.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) {
    const cells = [];
    for (const cell of row[1].matchAll(/<c\b([^>]*)>([\s\S]*?)<\/c>/g)) {
      const attrs = cell[1];
      const ref = attrs.match(/\br="([A-Z]+)\d+"/);
      const index = ref ? columnIndex(ref[1]) : cells.length;
      const kind = attrs.match(/\bt="([^"]+)"/)?.[1] ?? "";
      const raw = cell[2].match(/<v>([\s\S]*?)<\/v>/)?.[1] ?? "";
      const value = kind === "s" ? (shared[Number(raw)] ?? "") : decodeXml(raw);
      cells[index] = value.trim();
    }
    if (cells.some(Boolean)) rows.push(cells.map((cell) => cell ?? ""));
  }
  return rows;
}

function slug(value) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function lexiconSlugs() {
  const files = fs.readdirSync("content/data").filter((name) => name.endsWith(".ts"));
  const slugs = new Set();
  for (const file of files) {
    for (const line of fs.readFileSync(`content/data/${file}`, "utf8").split(/\n/)) {
      const trimmed = line.trim();
      if (!trimmed.includes("|") || trimmed.startsWith("#") || trimmed.startsWith("*")) continue;
      const parts = trimmed.split("|");
      if (parts.length !== 7) continue;
      slugs.add(slug(parts[0]));
    }
  }
  return slugs;
}

function sheetCatalog(book) {
  const workbook = strFromU8(book["xl/workbook.xml"]);
  const rels = strFromU8(book["xl/_rels/workbook.xml.rels"]);
  const targetById = new Map();
  for (const rel of rels.matchAll(/<Relationship\b([^>]*)\/>/g)) {
    const attrs = rel[1];
    const id = attrs.match(/\bId="([^"]+)"/)?.[1];
    const target = attrs.match(/\bTarget="([^"]+)"/)?.[1];
    if (!id || !target) continue;
    const path = target.replace(/^\//, "");
    targetById.set(id, path.startsWith("xl/") ? path : `xl/${path}`);
  }
  const sheets = [];
  for (const sheet of workbook.matchAll(/<sheet\b([^>]*)\/>/g)) {
    const attrs = sheet[1];
    const name = attrs.match(/\bname="([^"]+)"/)?.[1];
    const id = attrs.match(/\br:id="([^"]+)"/)?.[1];
    const path = id ? targetById.get(id) : undefined;
    if (name && path && book[path]) sheets.push([name, path]);
  }
  return sheets;
}

function missingHeadwords(book, level, sheetName, owned) {
  const rows = sheetRows(book, sheetName);
  const header = rows[0].map((cell) => cell.toLowerCase());
  const head = header.indexOf("headword");
  if (head < 0) throw new Error(`Không thấy cột headword ở ${level}`);
  const missing = [];
  const seen = new Set();
  for (const row of rows.slice(1)) {
    const word = row[head]?.trim();
    if (!word) continue;
    const alts = word.split("/").map((part) => part.trim()).filter(Boolean);
    const ids = alts.map(slug).filter(Boolean);
    const key = ids[0] ?? slug(word);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    if (!ids.some((id) => owned.has(id))) missing.push(alts[0] ?? word);
  }
  return missing;
}

function gapLines(levels, groups) {
  const lines = [
    "Khoảng trống CEFR-J Wordlist 1.6 so với sổ từ Wiuedu.",
    "Chỉ headword còn thiếu. Nghĩa tiếng Việt và ví dụ không lấy từ bảng này.",
    "Nguồn: CEFR-J Wordlist Version 1.6. Compiled by Yukio Tono, Tokyo University of Foreign Studies. Retrieved from https://www.cefr-j.org/data/CEFRJ_wordlist_ver1.6.zip on 08/12/2026.",
    "",
  ];
  for (const level of levels) {
    const missing = groups.get(level) ?? [];
    lines.push(`# ${level} thiếu ${missing.length}`);
    lines.push(...missing);
    lines.push("");
  }
  return lines;
}

const zip = unzipSync(fs.readFileSync("content/sources/CEFRJ_wordlist_ver1.6.zip"));
const book = unzipSync(zip["CEFR-J Wordlist Ver1.6.xlsx"]);
const catalog = new Map(sheetCatalog(book));
const wanted = ["A1", "A2", "B1", "B2", "C1"];
const owned = lexiconSlugs();
const groups = new Map();
for (const level of wanted) {
  const sheetName = catalog.get(level);
  if (!sheetName) {
    console.log(`${level} sheet: không có`);
    continue;
  }
  groups.set(level, missingHeadwords(book, level, sheetName, owned));
}
const low = ["A1", "A2", "B1"].filter((level) => groups.has(level));
fs.writeFileSync("content/sources/gap-a1-b1.txt", `${gapLines(low, groups).join("\n")}\n`);
if (groups.has("B2")) fs.writeFileSync("content/sources/gap-b2.txt", `${gapLines(["B2"], groups).join("\n")}\n`);
if (groups.has("C1")) fs.writeFileSync("content/sources/gap-c1.txt", `${gapLines(["C1"], groups).join("\n")}\n`);
const summary = [...groups.entries()].map(([level, missing]) => `${level} thiếu ${missing.length}`).join(" | ");
console.log("gap", summary);
