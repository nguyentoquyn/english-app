import { strFromU8, unzipSync } from "fflate";

function decodeXml(value: string) {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&amp;/g, "&");
}

function columnIndex(ref: string) {
  const letters = ref.replace(/[0-9]/g, "");
  let index = 0;
  for (const char of letters) index = index * 26 + (char.charCodeAt(0) - 64);
  return Math.max(0, index - 1);
}

export function readXlsx(bytes: Uint8Array) {
  const files = unzipSync(bytes);
  const sheetName = Object.keys(files).find((name) => name.startsWith("xl/worksheets/sheet"));
  const sheetFile = sheetName ? files[sheetName] : undefined;
  if (!sheetFile) return [];
  const sharedFile = files["xl/sharedStrings.xml"];
  const shared = sharedFile
    ? [...strFromU8(sharedFile).matchAll(/<si\b[\s\S]*?<\/si>/g)].map((block) =>
        [...block[0].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((part) => decodeXml(part[1])).join(""),
      )
    : [];
  const sheet = strFromU8(sheetFile);
  const rows: string[][] = [];
  for (const row of sheet.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) {
    const cells: string[] = [];
    for (const cell of row[1].matchAll(/<c\b([^>]*)>([\s\S]*?)<\/c>/g)) {
      const attrs = cell[1];
      const ref = attrs.match(/\br="([A-Z]+)\d+"/);
      const index = ref ? columnIndex(ref[1]) : cells.length;
      const kind = attrs.match(/\bt="([^"]+)"/)?.[1] ?? "";
      let value = "";
      if (kind === "inlineStr") {
        value = [...cell[2].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((part) => decodeXml(part[1])).join("");
      } else {
        const raw = cell[2].match(/<v>([\s\S]*?)<\/v>/)?.[1] ?? "";
        value = kind === "s" ? (shared[Number(raw)] ?? "") : decodeXml(raw);
      }
      cells[index] = value.trim();
    }
    if (cells.some(Boolean)) rows.push(cells.map((cell) => cell ?? ""));
  }
  return rows;
}

export function parseCsv(text: string) {
  const source = text.replace(/^\uFEFF/, "");
  const first = source.split(/\r?\n/, 1)[0] ?? "";
  const comma = (first.match(/,/g) ?? []).length;
  const tab = (first.match(/\t/g) ?? []).length;
  const semi = (first.match(/;/g) ?? []).length;
  const delimiter = tab > comma && tab >= semi ? "\t" : semi > comma ? ";" : ",";
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    if (quoted) {
      if (char === '"') {
        if (source[index + 1] === '"') {
          cell += '"';
          index += 1;
        } else quoted = false;
      } else cell += char;
      continue;
    }
    if (char === '"') {
      quoted = true;
      continue;
    }
    if (char === delimiter) {
      row.push(cell.trim());
      cell = "";
      continue;
    }
    if (char === "\n") {
      row.push(cell.trim());
      cell = "";
      if (row.some(Boolean)) rows.push(row);
      row = [];
      continue;
    }
    if (char !== "\r") cell += char;
  }
  row.push(cell.trim());
  if (row.some(Boolean)) rows.push(row);
  return rows;
}

const HEADER = new Set(["word", "tu", "từ", "type", "dang", "dạng", "prompt", "ipa", "vi", "answer", "pos", "example"]);

export function recordsFrom(rows: string[][]) {
  if (!rows.length) return [];
  const header = rows[0].map((cell) => cell.trim().toLowerCase());
  const hasHeader = header.some((cell) => HEADER.has(cell));
  const keys = hasHeader ? header : ["word", "ipa", "pos", "vi", "example"];
  return (hasHeader ? rows.slice(1) : rows).map((row) => {
    const record: Record<string, string> = {};
    keys.forEach((key, index) => {
      if (key) record[key] = row[index] ?? "";
    });
    return record;
  });
}
