import fs from "node:fs";

const files = [
  "content/data/a1.ts",
  "content/data/a2.ts",
  "content/data/b1.ts",
  "content/data/upper.ts",
  "content/data/ielts.ts",
  "content/data/toeic.ts",
];

const seen = new Map();
let rows = 0;
const bad = [];
const tags = { ielts: 0, toeic: 0, core: 0 };

for (const file of files) {
  for (const line of fs.readFileSync(file, "utf8").split(/\n/)) {
    const trimmed = line.trim();
    if (!trimmed.includes("|") || trimmed.startsWith("export")) continue;
    const parts = trimmed.split("|");
    if (parts.length !== 7) {
      bad.push(`${file}: ${trimmed}`);
      continue;
    }
    const id = parts[0]
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    if (seen.has(id)) console.log("DUP", id, file, "vs", seen.get(id));
    else seen.set(id, file);
    rows += 1;
    if (parts[6].includes("ielts")) tags.ielts += 1;
    if (parts[6].includes("toeic")) tags.toeic += 1;
    if (parts[6].includes("core")) tags.core += 1;
  }
}

console.log({ rows, unique: seen.size, bad: bad.length, tags });
if (bad.length) console.log(bad.slice(0, 12).join("\n"));
