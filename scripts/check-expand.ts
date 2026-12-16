import { zipSync, strToU8 } from "fflate";
import { activityById, assertContent } from "@/content/index";
import { mockById } from "@/content/mock";
import { grammarMeta } from "@/content/grammar-meta";
import { grammars } from "@/content/course";
import { gradeActivity, paintDictation } from "@/content/grade";
import { parseCues, youtubeId } from "@/lib/cues";
import { isPrivateHost, textFromEpub } from "@/lib/extract";
import { parseCsv, readXlsx, recordsFrom } from "@/lib/tabular";
import { classifyMistake } from "@/lib/weakness";

const missing = grammars.filter((article) => !grammarMeta[article.slug]).map((article) => article.slug);
if (missing.length) throw new Error(`Thiếu công thức: ${missing.join(", ")}`);

const paint = paintDictation("I am from Hue", "I amm form");
if (!paint.typed.some((mark) => mark.kind === "near") || !paint.missing.includes("hue")) {
  throw new Error(`Tô màu chưa đúng: ${JSON.stringify(paint)}`);
}

const fix = activityById.get("fix-be-1");
const boolItem = activityById.get("bool-kitchen");
const sortItem = activityById.get("sort-greet");
if (!fix || !boolItem || !sortItem) throw new Error("Thiếu câu luyện");
if (!gradeActivity(fix, "She is a student.").correct) throw new Error("Sửa câu không khớp");
if (gradeActivity(boolItem, "dung").correct) throw new Error("Câu đúng/sai bị chấm nhầm");
if (!gradeActivity(sortItem, "Good morning. My name is Lan. Hi, Lan. I am Minh. Nice to meet you too.").correct) {
  throw new Error("Sắp xếp hội thoại không khớp");
}

const rows = recordsFrom(parseCsv("word,ipa,vi\nhello,he,xin chao"));
if (rows[0]?.word !== "hello" || rows[0]?.vi !== "xin chao") throw new Error("CSV không đọc được");

const shared = `<?xml version="1.0"?><sst><si><t>word</t></si><si><t>tea</t></si><si><t>tra</t></si></sst>`;
const sheet = `<?xml version="1.0"?><worksheet><sheetData><row><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>2</v></c></row><row><c r="A2" t="s"><v>1</v></c><c r="B2" t="s"><v>2</v></c></row></sheetData></worksheet>`;
const packed = zipSync({
  "xl/sharedStrings.xml": strToU8(shared),
  "xl/worksheets/sheet1.xml": strToU8(sheet),
});
const table = readXlsx(packed);
if (table[1]?.[0] !== "tea") throw new Error(`Excel không đọc được: ${JSON.stringify(table)}`);

if (youtubeId("https://www.youtube.com/watch?v=dQw4w9WgXcQ") !== "dQw4w9WgXcQ") throw new Error("Không đọc được id YouTube");
const cueLine = parseCues("0-3 | How much are these? | Bao nhiêu?");
if (cueLine[0]?.en !== "How much are these?" || cueLine[0]?.vi !== "Bao nhiêu?") throw new Error("Không đọc được dòng phụ đề");
if (classifyMistake({ skill: "grammar", prompt: "The keys are ___ the table.", expected: "on", userAnswer: "in", itemKey: "prep" }) !== "preposition") {
  throw new Error("Không nhận ra giới từ");
}
if (classifyMistake({ skill: "grammar", prompt: "She ___ her homework yesterday.", expected: "did", userAnswer: "does", itemKey: "tense" }) !== "tense") {
  throw new Error("Không nhận ra thì");
}
if (classifyMistake({ skill: "speaking", prompt: "Say walked", expected: "walked", userAnswer: "walk", itemKey: "end" }) !== "ending") {
  throw new Error("Không nhận ra âm cuối");
}
if (!isPrivateHost("127.0.0.1") || isPrivateHost("8.8.8.8")) throw new Error("Chặn địa chỉ nội bộ chưa đúng");
const epub = zipSync({
  "OEBPS/chapter.xhtml": strToU8("<html><body><p>This is a short original paragraph for the private reader test in Ranh.</p></body></html>"),
});
if (!textFromEpub(epub).includes("private reader")) throw new Error("Không đọc được EPUB");
if (!activityById.get("pack-thpt-1") || !activityById.get("exam-thpt-1") || activityById.has("pack-job-1")) {
  throw new Error("Thiếu dạng bài gốc");
}
const fullIds = [
  "exam-thpt40-40",
  "exam-ielts40-40",
  "exam-ielts-read-18",
  "exam-ielts-w150",
  "exam-ielts-w250",
  "exam-ielts-s3",
  "exam-toeic200-p1-6",
  "exam-toeic200-p2-25",
  "exam-toeic200-p3-13-3",
  "exam-toeic200-p4-10-3",
  "exam-toeic200-p5-30",
  "exam-toeic200-p6-4-4",
  "exam-toeic200-p7a-9-3",
  "exam-toeic200-p7a-extra-2",
  "exam-toeic200-p7b-5-5",
];
if (fullIds.some((id) => !activityById.get(id))) throw new Error(`Thiếu đề đủ số câu: ${fullIds.filter((id) => !activityById.get(id)).join(", ")}`);
const countIds = (prefix: string) => [...activityById.keys()].filter((id) => id.startsWith(prefix)).length;
if (countIds("exam-thpt40-") !== 40) throw new Error(`THPT đủ dạng đang ${countIds("exam-thpt40-")}`);
if (countIds("exam-ielts40-") !== 40) throw new Error(`IELTS nghe đang ${countIds("exam-ielts40-")}`);
if (countIds("exam-toeic200-") !== 200) throw new Error(`TOEIC đủ dạng đang ${countIds("exam-toeic200-")}`);
for (const [id, activity] of activityById) {
  if (id.startsWith("exam-thpt40-") && (activity.type !== "choice" || activity.options.length !== 4)) throw new Error(`${id} chưa đủ bốn phương án`);
  if (id.startsWith("exam-ielts40-") && (activity.type !== "listen" || !activity.say || activity.options.length !== 4)) throw new Error(`${id} chưa phải câu nghe bốn phương án`);
  if (id.startsWith("exam-toeic200-p1-") && (activity.type !== "choice" || !activity.prompt.includes("Không có ảnh"))) throw new Error(`${id} chưa ghi là không có ảnh`);
  if (id.startsWith("exam-toeic200-p2-") && (activity.type !== "listen" || activity.options.length !== 3)) throw new Error(`${id} chưa phải đáp lời ba phương án`);
}
const thptPaper = mockById.get("mock-thpt-40");
const toeicPaper = mockById.get("mock-toeic-200");
const listenPaper = mockById.get("mock-ielts-listen-40");
if (!thptPaper || thptPaper.activityIds.length !== 40 || thptPaper.minutes !== 50 || thptPaper.pointEach !== 0.25) throw new Error("Đề THPT 40 câu chưa khớp");
if (!toeicPaper || toeicPaper.activityIds.length !== 200 || toeicPaper.minutes !== 120) throw new Error("Đề TOEIC 200 câu chưa khớp");
if (!listenPaper || listenPaper.activityIds.length !== 40 || listenPaper.minutes !== 30) throw new Error("Đề IELTS nghe chưa khớp");
if (!mockById.get("mock-ielts-read-short")?.blurb.includes("2.150")) throw new Error("Đề đọc IELTS chưa nói là bản ngắn");
for (const id of ["mock-ielts-write", "mock-ielts-speak", "mock-toeic-p5", "mock-toeic-p2", "mock-toeic-p6", "mock-toeic-p1", "mock-toeic-p3", "mock-toeic-p4", "mock-toeic-p7"]) {
  if (!mockById.get(id)?.activityIds.length) throw new Error(`Thiếu lô ${id}`);
}

console.log("expand", assertContent());
