import "server-only";

import { grammarBySlug, grammars, unitById, units } from "@/content/course";
import { studioClips } from "@/content/clips";
import { grammarMeta } from "@/content/grammar-meta";
import { ipaSymbols } from "@/content/ipa";
import { findWord, wordById, words } from "@/content/lexicon";
import { prompts } from "@/content/prompts";
import { passages } from "@/content/readings";
import type { Activity, GrammarArticle, Unit, Word } from "@/content/types";
import { POS_VI, TRACK_SHORT } from "@/lib/labels";
import { canOpenUnit, dashboard } from "@/lib/study";

export type GuideLink = { href: string; label: string };
export type GuideReply = { text: string; links: GuideLink[]; suggestions: string[] };
export type GuideTurn = { role: string; text: string };

type Board = NonNullable<ReturnType<typeof dashboard>>;

const loggedOut = ["Wiuedu là gì", "Cách vào học", "hello nghĩa là gì", "Khi nào mở bài mới"];
const loggedIn = ["Tiến độ hôm nay", "Bài kế tiếp", "Cách lật thẻ", "hello nghĩa là gì"];

function fold(value: string) {
  return value
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}

function clip(value: string, max = 240) {
  const clean = value
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trim()}…`;
}

function safePath(path: string) {
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return "/";
  return path.slice(0, 180);
}

function pathPart(path: string, index: number) {
  const raw = path.split("/")[index] ?? "";
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

function loadBoard(userId: string | null) {
  if (!userId) return null;
  try {
    return dashboard(userId);
  } catch {
    return null;
  }
}

function suggestionsFor(board: Board | null) {
  return board ? loggedIn : loggedOut;
}

function progressLine(board: Board) {
  const minutes = Math.round(board.minutesToday / 60);
  const tracks = board.tracks.map((id) => TRACK_SHORT[id]).join(", ");
  return `Chuỗi ${board.streak.count} ngày. ${minutes} / ${board.profile.dailyMinutes} phút. ${board.wordsToday}/${board.appearance.dailyWords} từ. ${board.xp} XP. Mức ${board.level}. Hướng: ${tracks}. Thẻ đến hạn: ${board.dueCount}.`;
}

function nextLine(board: Board) {
  if (!board.next) return "Các bài đang mở trên hướng này đã xong.";
  return `Bài kế: ${board.next.titleVi}. ${board.next.goal}`;
}

function mistakeLine(board: Board) {
  const first = board.mistakes[0];
  if (!first) return "Sổ lỗi chưa có câu đang chờ.";
  return `Sổ lỗi đang mở ${board.mistakes.length} câu. Câu đầu: ${clip(first.prompt, 140)}`;
}

function pageNote(path: string, board: Board | null) {
  if (path === "/") {
    return "Mình là Ú.\nBạn có thể học thử, đăng ký hoặc đăng nhập.\nChọn học ngay để vào Hôm nay. Bài xếp lớp là tùy chọn.";
  }
  if (path.startsWith("/vao-hoc")) {
    return "Dùng thử thì không cần email.\nHãy đăng ký ngay trong phiên khách để giữ tiến độ khi đổi thiết bị.";
  }
  if (path.startsWith("/bat-dau")) {
    const name = board?.profile.displayName;
    return name
      ? `${name}, chọn số phút và một hướng.\nBạn có thể tự chọn trình độ.`
      : "Chọn số phút và một hướng.\nBạn có thể tự chọn trình độ.";
  }
  if (path.startsWith("/xep-lop")) {
    if (board?.profile.placementDone) return `Bạn đã xếp lớp rồi.\nMức hiện tại là ${board.level}.`;
    return "24 câu, làm lần lượt.\nSai cũng được. Mình chỉ dùng kết quả để chọn mức bắt đầu.";
  }
  if (path.startsWith("/gia-su")) {
    return "Mình trả lời từ bài, sổ từ và tiến độ trên web này, không cần khóa.";
  }
  if (path.startsWith("/hom-nay")) return "Đây là việc của hôm nay: chuỗi, số phút, bài kế, rồi câu đang chờ sửa.";
  if (path.startsWith("/tu-vung")) {
    return board
      ? `Đang có ${board.dueCount} thẻ đến hạn.\nBấm Xem nghĩa để lật, rồi chọn Quên, Khó, Tốt hoặc Dễ.`
      : "Đây là thẻ từ.\nBấm Xem nghĩa để lật, rồi chọn Quên, Khó, Tốt hoặc Dễ.";
  }
  if (path.startsWith("/on-tap")) {
    return board && board.mistakes.length
      ? `Sổ lỗi đang mở ${board.mistakes.length} câu.\nLàm câu nào cũng được, mình giữ câu chưa xong.`
      : "Ôn tập là câu bạn đã sai, và thẻ đến hạn.";
  }
  if (path.startsWith("/lo-trinh")) {
    return "Có Giao tiếp, CEFR, IELTS, TOEIC và Phát âm.\nIELTS với TOEIC ở đây là bài luyện, không phải đề thi chính thức.";
  }
  if (path.startsWith("/so-tu")) return "Sổ từ tra được ngay.\nThử dạng gốc nếu chưa tìm thấy từ.";
  if (path.startsWith("/ngu-phap/")) {
    const article = grammarBySlug.get(pathPart(path, 2));
    if (article) return `${article.titleVi}\n${article.summary}`;
  }
  if (path.startsWith("/ngu-phap")) return "Mỗi bài ngữ pháp là một điểm, một lỗi hay gặp, rồi vài câu.";
  if (path.startsWith("/bai/")) {
    const unit = unitById.get(pathPart(path, 2));
    if (unit) return unitNote(unit, board);
  }
  if (path.startsWith("/nghe/")) return "Mình đọc bằng giọng của trình duyệt, Anh–Mỹ hoặc Anh–Anh.\nChưa có file ghi âm. Muốn vài câu mới thì mở Nghe thêm.";
  if (path.startsWith("/noi")) return "Bạn đọc, mình so với câu mẫu.\nĐây là đối chiếu từ, không chấm từng âm.";
  if (path.startsWith("/viet")) return "Đề viết thì ngắn.\nBài Task chỉ là bản rút, không phải bài thi 250 từ.";
  if (path.startsWith("/doc")) return "Đọc thì bấm từ để tra, tô vàng, và ghi chú trên bài này.";
  if (path.startsWith("/thi")) return "Bạn có thể chọn đề rút gọn hoặc đề đầy đủ. Mỗi đề đều có giới hạn thời gian và lời giải sau khi nộp.";
  if (path.startsWith("/phu-de")) return "Phụ đề là từng câu của clip trong web, hoặc clip bạn dán.\nChưa có kho phim.";
  if (path.startsWith("/them") || path.startsWith("/tien-bo")) return "Ở Cá nhân, bạn sửa được tên, số phút, hướng học, giọng và giao diện.";
  if (path.startsWith("/luyen")) return "Dạng bài là câu Wiuedu viết.\nKhông phải đề chính thức.";
  return "Mình là Ú.\nHỏi một từ, một điểm ngữ pháp, một bài, hoặc tiến độ hôm nay.";
}

function unitNote(unit: Unit, board: Board | null) {
  const locked = board ? !canOpenUnit(unit.id, board.profile.startUnitId ?? null, board.passed) : false;
  if (locked) return `${unit.titleVi} chưa mở.\n${unit.goal}\nBài ngay trước cần đạt 80%.`;
  return `${unit.titleVi}, mức ${unit.level}.\n${unit.goal}`;
}

function linksFor(path: string, board: Board | null): GuideLink[] {
  const links: GuideLink[] = [];
  const push = (href: string, label: string) => {
    if (!links.some((link) => link.href === href)) links.push({ href, label });
  };
  if (path.startsWith("/bai/")) {
    const unit = unitById.get(pathPart(path, 2));
    if (unit) {
      push(`/bai/${unit.id}`, unit.titleVi);
      if (unit.grammarSlug) {
        const article = grammarBySlug.get(unit.grammarSlug);
        if (article) push(`/ngu-phap/${article.slug}`, article.titleVi);
      }
    }
  }
  if (board?.next) push(`/bai/${board.next.id}`, board.next.titleVi);
  push("/hom-nay", "Hôm nay");
  push("/tu-vung", "Từ vựng");
  return links.slice(0, 4);
}

function opener(path: string, board: Board | null): GuideReply {
  const note = pageNote(path, board);
  const extra = board ? `${progressLine(board)}\n${nextLine(board)}` : "Bạn chưa vào phiên học, nên mình chưa thấy chuỗi ngày hay thẻ đến hạn.";
  return {
    text: clip(`${note}\n\n${extra}`, 700),
    links: linksFor(path, board),
    suggestions: suggestionsFor(board),
  };
}

function reply(text: string, links: GuideLink[], board: Board | null, extra: string[] = []): GuideReply {
  const suggestions = [...extra, ...suggestionsFor(board)].filter((item, index, list) => list.indexOf(item) === index).slice(0, 4);
  const unique = links.filter((link, index) => links.findIndex((item) => item.href === link.href) === index).slice(0, 4);
  return { text: clip(text, 700), links: unique, suggestions };
}

function gloss(word: Word) {
  const pos = POS_VI[word.pos] ?? word.pos;
  const sound = word.ipa ? ` /${word.ipa}/` : "";
  return `${word.word}${sound}\n${pos}: ${word.vi}\n${word.example}\nMức ${word.level}.`;
}

function unitForWord(word: Word) {
  return units.find((unit) => unit.words.includes(word.id)) ?? null;
}

function wordLinks(list: Word[]): GuideLink[] {
  const links: GuideLink[] = [{ href: "/so-tu", label: "Sổ từ" }];
  for (const word of list) {
    const unit = unitForWord(word);
    if (unit) links.push({ href: `/bai/${unit.id}`, label: unit.titleVi });
    if (links.length >= 4) break;
  }
  return links;
}

function explainOf(activity: Activity) {
  switch (activity.type) {
    case "match":
      return activity.pairs.map((pair) => `${pair.left} = ${pair.right}`).join("; ");
    case "dictation":
      return activity.say;
    case "speak":
      return activity.tip;
    case "write":
      return activity.hint;
    case "sort":
    case "bool":
    case "choice":
    case "listen":
    case "fill":
    case "order":
    case "fix":
      return activity.explain;
  }
}

function activityHay(activity: Activity) {
  const bits = [activity.prompt, explainOf(activity)];
  if ("options" in activity) bits.push(activity.options.join(" "));
  if ("answers" in activity) bits.push(activity.answers.join(" "));
  if ("say" in activity) bits.push(activity.say);
  if ("wrong" in activity) bits.push(activity.wrong);
  if (activity.type === "order" || activity.type === "fix") bits.push(activity.answer);
  return bits.join(" ");
}

type LessonHit = { unit: Unit; folded: string; teach: string };

const lessonHits: LessonHit[] = units.flatMap((unit) => {
  const head: LessonHit = { unit, folded: fold(`${unit.title} ${unit.titleVi} ${unit.goal}`), teach: unit.goal };
  const rows = [head];
  for (const activity of [...unit.activities, ...unit.checkpoint]) {
    rows.push({ unit, folded: fold(activityHay(activity)), teach: clip(explainOf(activity), 220) });
  }
  return rows;
});

type GrammarHit = { article: GrammarArticle; folded: string; formula: string };

const grammarHits: GrammarHit[] = grammars.map((article) => {
  const meta = grammarMeta[article.slug];
  const formula = article.formula || meta?.formula || "";
  const example = article.examples[0] ? `${article.examples[0].en} ${article.examples[0].vi}` : "";
  const folded = fold(
    `${article.titleVi} ${article.titleEn} ${article.summary} ${formula} ${example} ${article.mistake.why} ${article.mistake.wrong} ${article.mistake.right}`,
  );
  return { article, folded, formula };
});

function tokensOf(folded: string) {
  return folded
    .split(/[^a-z0-9']+/)
    .filter((token) => token.length >= 2 && !STOP.has(token));
}

const STOP = new Set([
  "toi", "minh", "ban", "cua", "mot", "nay", "la", "co", "khong", "gi", "nao", "va", "trong", "cho", "voi", "duoc",
  "hay", "sao", "nhu", "the", "thi", "an", "of", "and", "my", "me", "what", "how", "nghia", "hoi", "ve", "cai", "nhe",
  "a", "to",
]);

function scoreBlob(hay: string, folded: string, tokens: string[]) {
  if (!hay || !folded) return 0;
  let points = 0;
  if (folded.length >= 4 && hay.includes(folded)) points += 24;
  const words = new Set(hay.split(/[^a-z0-9']+/).filter(Boolean));
  for (const token of tokens) {
    if (words.has(token)) points += token.length >= 4 ? 8 : 4;
    else if (token.length >= 5 && hay.includes(token)) points += 5;
  }
  return points;
}

function wordScore(word: Word, folded: string, tokens: string[]) {
  const head = fold(word.word);
  const vi = fold(word.vi);
  if (head === folded || vi === folded) return 100;
  let points = 0;
  if (head.length >= 3 && folded.includes(head)) points += 28;
  const viWords = new Set(vi.split(/[^a-z0-9']+/).filter(Boolean));
  for (const token of tokens) {
    if (head === token) points += 30;
    else if (viWords.has(token) && token.length >= 4) points += 12;
  }
  if (tokens.length >= 2 && tokens.every((token) => `${head} ${vi}`.includes(token))) points += 16;
  return points;
}

function wordHits(raw: string, folded: string, tokens: string[]) {
  const direct = findWord(raw) ?? findWord(folded);
  const ranked = words
    .map((word) => ({ word, score: wordScore(word, folded, tokens) }))
    .filter((hit) => hit.score >= 12)
    .sort((a, b) => b.score - a.score);
  if (direct) {
    const have = ranked.some((hit) => hit.word.id === direct.id);
    if (!have) ranked.unshift({ word: direct, score: 100 });
  }
  if (!ranked.length) return [];
  const top = ranked[0]?.score ?? 0;
  return ranked.filter((hit) => hit.score >= top * 0.75).slice(0, 2);
}

function grammarText(hit: GrammarHit) {
  const { article, formula } = hit;
  const example = article.examples[0];
  const bits = [`${article.titleVi} (${article.titleEn}, ${article.level}). ${article.summary}`];
  if (formula) bits.push(`Công thức: ${formula}.`);
  if (example) bits.push(`Ví dụ: ${example.en} — ${example.vi}`);
  bits.push(`Lỗi hay gặp: ${article.mistake.wrong} → ${article.mistake.right}. ${article.mistake.why}`);
  return bits.join("\n");
}

function lessonText(hit: LessonHit, board: Board | null) {
  const locked = board ? !canOpenUnit(hit.unit.id, board.profile.startUnitId ?? null, board.passed) : false;
  const teach = hit.teach === hit.unit.goal ? "" : ` ${hit.teach}`;
  const lock = locked ? " Bài này chưa mở. Bài kiểm tra ngay trước cần đạt 80%." : "";
  return `${hit.unit.titleVi} (${hit.unit.level}): ${hit.unit.goal}${teach}${lock}`;
}

function cueReply(text: string, path: string, board: Board | null): GuideReply | null {
  const folded = fold(text);
  if (folded.includes("ba cua") || folded.includes("dung thu khong can email")) {
    return reply(pageNote("/vao-hoc", board), [{ href: "/vao-hoc", label: "Vào học" }, { href: "/bat-dau", label: "Bắt đầu" }], board);
  }
  if (folded.includes("24 cau") || folded.includes("xep lop")) {
    const placed = board?.profile.placementDone ? ` Bạn đang ở mức ${board.level}.` : "";
    return reply(`Bài xếp lớp có 24 câu, làm lần lượt.\nSai cũng được. Bạn có thể vào Hôm nay mà không làm bài này.${placed}`, [{ href: "/xep-lop", label: "Xếp lớp" }], board);
  }
  if (folded.includes("chon phut") || folded.includes("huong hoc")) {
    return reply(pageNote("/bat-dau", board), [{ href: "/bat-dau", label: "Bắt đầu" }, { href: "/xep-lop", label: "Xếp lớp" }], board);
  }
  if (folded.includes("chon mot cua")) {
    return reply(`${pageNote("/", board)} ${board ? progressLine(board) : ""}`, [{ href: "/vao-hoc", label: "Vào học" }], board);
  }
  if (folded.includes("bai dang mo") || folded.includes("dat 80")) {
    const next = board?.next ? `${nextLine(board)} ` : "";
    return reply(`${next}Trong lộ trình Giao tiếp và CEFR, bạn cần đạt ít nhất 80% ở bài kiểm tra liền trước để mở bài tiếp theo. Bạn cũng có thể bắt đầu ở mức phù hợp với trình độ của mình. IELTS, TOEIC và Phát âm không khóa theo chuỗi này.`, linksFor(path, board), board, ["Bài kế tiếp"]);
  }
  if (folded.includes("het the") || folded.includes("phien nay")) {
    const due = board ? ` Còn ${board.dueCount} thẻ đến hạn.` : "";
    return reply(`Hết một phiên thẻ thì nghỉ, hoặc học tiếp nếu còn từ đến hạn.${due} Quên xem lại sớm, Khó sớm hơn một chút, Tốt đúng lịch, Dễ để lâu hơn.`, [{ href: "/tu-vung", label: "Từ vựng" }, { href: "/hom-nay", label: "Hôm nay" }], board);
  }
  return null;
}

function helpReply(folded: string, path: string, board: Board | null): GuideReply | null {
  if (/lat the|xem nghia|flashcard|phim cach|vuot len|vuot phai|vuot trai/.test(folded)) {
    return reply(
      "Mặt trước là từ và nút Xem nghĩa.\nBấm nút, phím cách, hoặc vuốt lên để lật.\nMặt sau có nghĩa, loại từ, phiên âm và câu ví dụ.\nRồi chấm 1 Quên, 2 Khó, 3 Tốt, 4 Dễ. Vuốt phải khi đã mở là Tốt, vuốt trái là Quên.",
      [{ href: "/tu-vung", label: "Từ vựng" }],
      board,
    );
  }
  if (/cham the|quen kho|fsrs|phim 1|muc quen/.test(folded)) {
    return reply(
      "Quên thì mình đưa lại sớm.\nKhó cũng sớm hơn một chút. Tốt là đúng lịch. Dễ thì để lâu hơn.\nThẻ chỉ tạo khi bạn chấm, theo FSRS. Trạng thái là Mới, Đang học hoặc Đã thuộc.",
      [{ href: "/tu-vung", label: "Từ vựng" }, { href: "/on-tap", label: "Ôn tập" }],
      board,
    );
  }
  if (/80%|\b80\b|mo bai moi|khi nao mo|bai khoa|chua mo/.test(folded)) {
    return reply(
      "Trong lộ trình Giao tiếp và CEFR, bạn cần đạt ít nhất 80% ở bài kiểm tra liền trước để mở bài tiếp theo. Bạn cũng có thể bắt đầu ở mức phù hợp với trình độ của mình. IELTS, TOEIC và Phát âm không khóa theo chuỗi này.",
      board?.next ? [{ href: `/bai/${board.next.id}`, label: board.next.titleVi }, { href: "/lo-trinh", label: "Lộ trình" }] : [{ href: "/lo-trinh", label: "Lộ trình" }],
      board,
    );
  }
  if (/vao hoc|dung thu|dang ky|dang nhap|sqlite/.test(folded)) {
    return reply(
      "Bạn có thể học ngay mà không cần email. Để giữ tiến độ khi đổi thiết bị, hãy đăng ký trong phiên khách.",
      [{ href: "/vao-hoc", label: "Vào học" }],
      board,
    );
  }
  if (/nghe them|cau nghe moi/.test(folded)) {
    return reply(
      "Mình có sáu câu nghe mới, Wiuedu viết.\nBấm Nghe, rồi chọn nghĩa tiếng Việt.\nGiọng là giọng máy của trình duyệt, chưa có file thu sẵn.",
      [{ href: "/luyen?bo=nghe-moi", label: "Nghe thêm" }],
      board,
    );
  }
  if (/nghe cham|giong trinh duyet|khong co file|toc do nghe|phan nghe/.test(folded)) {
    return reply(
      "Mình đọc bằng giọng của trình duyệt.\nAnh–Mỹ hoặc Anh–Anh, chọn trong Cá nhân. Chậm hay vừa đều được.\nChưa có file ghi âm. Sáu câu mới nằm ở Nghe thêm.",
      [{ href: "/luyen?bo=nghe-moi", label: "Nghe thêm" }, { href: "/hom-nay", label: "Hôm nay" }],
      board,
    );
  }
  if (/micro|chep loi|khong cham tung am|doc truoc micro|phan noi/.test(folded)) {
    return reply(
      "Bạn đọc vào micro, mình so từng từ với câu mẫu.\nCó lời nhắc tiếng Việt. Mình không chấm từng âm.\nPhần Phát âm trong lộ trình là bài luyện, chưa phải máy chấm âm.",
      [{ href: "/noi", label: "Nói" }, { href: "/lo-trinh/pronunciation", label: "Phát âm" }],
      board,
    );
  }
  if (/xai_api_key|grok|khoa ai|gia su ai|tri tue/.test(folded)) {
    return reply(
      "Ú không cần khóa: mình đọc bài học, sổ từ và tiến độ có trên web. Lộ trình, từ vựng, nghe, đọc và ghi âm vẫn chạy.",
      [{ href: "/gia-su", label: "Gia sư" }],
      board,
    );
  }
  if (/ielts|toeic|thpt|de thi|de chinh thuc/.test(folded)) {
    return reply(
      "IELTS, TOEIC và THPT trên Wiuedu có bản rút và bản đủ số câu theo cấu trúc đã công bố. Tất cả là câu Wiuedu viết, không phải đề thi chính thức. Không quy band, không quy thang 10–990, và điểm luyện THPT không phải điểm tốt nghiệp.",
      [{ href: "/lo-trinh", label: "Lộ trình" }, { href: "/thi", label: "Thi thử" }, { href: "/luyen", label: "Dạng bài" }],
      board,
    );
  }
  if (/wiuedu|ban la ai|u la ai|app nay/.test(folded)) {
    const who = board ? ` ${board.profile.displayName} đang ở mức ${board.level}.` : "";
    return reply(
      `Mình là Ú.\nMình đọc bài, sổ từ, ngữ pháp và tiến độ trên web này, không gọi AI.${who}\nChậm, rõ, mỗi ngày một ít.`,
      [{ href: "/", label: "Trang giới thiệu" }, { href: "/hom-nay", label: "Hôm nay" }],
      board,
    );
  }
  if (/lam duoc gi|co nhung gi|chuc nang|web nay co/.test(folded)) {
    return reply(pageNote("/lo-trinh", board) + " Hôm nay là bài và phút. Từ vựng là thẻ. Ôn tập là câu sai. Sổ từ là tra nghĩa. Nghe, nói, đọc, viết, ngữ pháp, phụ đề và thi thử đều lấy nội dung trong web.", [
      { href: "/hom-nay", label: "Hôm nay" },
      { href: "/lo-trinh", label: "Lộ trình" },
      { href: "/so-tu", label: "Sổ từ" },
      { href: "/ngu-phap", label: "Ngữ pháp" },
    ], board);
  }
  if (/apk|ban android|dien thoai|file cai/.test(folded)) {
    return reply(
      "Bạn có thể học ngoại tuyến trên Android. Khi chuyển thiết bị, hãy kiểm tra trạng thái đồng bộ. Nếu khôi phục từ bản sao lưu, bạn cần cả tệp sao lưu và mã Key ID tương ứng. Các đề trong ứng dụng là đề luyện tập.",
      [{ href: "/them", label: "Thêm" }, { href: "/wiuedu.apk", label: "Tải file cài" }],
      board,
    );
  }
  if (/mo rong 11\b|mo rong b2.phan 11\b/.test(folded)) {
    return reply(
      "Mở rộng B2 phần 11 nhắc các từ Wiuedu vừa thêm, từ virtually đến zoom.\nGồm virtually, virtue, widow, zebra, zoom và yacht.\nKhông phải giáo trình có bản quyền.",
      [{ href: "/luyen?bo=mo-rong-11", label: "Mở rộng B2, phần 11" }, { href: "/so-tu", label: "Sổ từ" }],
      board,
    );
  }
  if (/mo rong 10\b|mo rong b2.phan 10\b/.test(folded)) {
    return reply(
      "Mở rộng B2 phần 10 nhắc các từ Wiuedu vừa thêm, từ tatter đến violate.\nGồm telescope, theme, threaten, triangle, violate và treaty.\nKhông phải giáo trình có bản quyền.",
      [{ href: "/luyen?bo=mo-rong-10", label: "Mở rộng B2, phần 10" }, { href: "/so-tu", label: "Sổ từ" }],
      board,
    );
  }
  if (/mo rong 9\b|mo rong b2.phan 9\b/.test(folded)) {
    return reply(
      "Mở rộng B2 phần 9 nhắc các từ Wiuedu vừa thêm, từ segment đến tanned.\nGồm segment, sincere, skateboard, statistics, tanned và seminar.\nKhông phải giáo trình có bản quyền.",
      [{ href: "/luyen?bo=mo-rong-9", label: "Mở rộng B2, phần 9" }, { href: "/so-tu", label: "Sổ từ" }],
      board,
    );
  }
  if (/mo rong 8|mo rong b2.phan 8/.test(folded)) {
    return reply(
      "Mở rộng B2 phần 8 nhắc các từ Wiuedu vừa thêm, từ priority đến seesaw.\nGồm priority, promptly, refuge, secondly, seesaw và route.\nKhông phải giáo trình có bản quyền.",
      [{ href: "/luyen?bo=mo-rong-8", label: "Mở rộng B2, phần 8" }, { href: "/so-tu", label: "Sổ từ" }],
      board,
    );
  }
  if (/mo rong 7|mo rong b2.phan 7/.test(folded)) {
    return reply(
      "Mở rộng B2 phần 7 nhắc các từ Wiuedu vừa thêm, từ obsess đến prime.\nGồm obsess, optional, outlook, precisely, prime và preferable.\nKhông phải giáo trình có bản quyền.",
      [{ href: "/luyen?bo=mo-rong-7", label: "Mở rộng B2, phần 7" }, { href: "/so-tu", label: "Sổ từ" }],
      board,
    );
  }
  if (/mo rong 6|mo rong b2.phan 6/.test(folded)) {
    return reply(
      "Mở rộng B2 phần 6 nhắc các từ Wiuedu vừa thêm, từ lastly đến observer.\nGồm lastly, legend, likewise, modest, observer và necessity.\nKhông phải giáo trình có bản quyền.",
      [{ href: "/luyen?bo=mo-rong-6", label: "Mở rộng B2, phần 6" }, { href: "/so-tu", label: "Sổ từ" }],
      board,
    );
  }
  if (/mo rong 5|mo rong b2.phan 5/.test(folded)) {
    return reply(
      "Mở rộng B2 phần 5 nhắc các từ Wiuedu vừa thêm, từ hardware đến laser.\nGồm hardware, hint, identical, index, laptop và indispensable.\nKhông phải giáo trình có bản quyền.",
      [{ href: "/luyen?bo=mo-rong-5", label: "Mở rộng B2, phần 5" }, { href: "/so-tu", label: "Sổ từ" }],
      board,
    );
  }
  if (/mo rong 4|mo rong b2.phan 4/.test(folded)) {
    return reply(
      "Mở rộng B2 phần 4 nhắc các từ Wiuedu vừa thêm, từ equation đến handrail, gồm equation, exceed, feedback, flexible, genuine và guideline. Không phải giáo trình có bản quyền.",
      [{ href: "/luyen?bo=mo-rong-4", label: "Mở rộng B2, phần 4" }, { href: "/so-tu", label: "Sổ từ" }],
      board,
    );
  }
  if (/mo rong 3|mo rong b2.phan 3/.test(folded)) {
    return reply(
      "Mở rộng B2 phần 3 nhắc các từ Wiuedu vừa thêm, từ cruelty đến environmentally, gồm deceive, decent, dilemma, donate, elegant và enhance. Không phải giáo trình có bản quyền.",
      [{ href: "/luyen?bo=mo-rong-3", label: "Mở rộng B2, phần 3" }, { href: "/so-tu", label: "Sổ từ" }],
      board,
    );
  }
  if (/mo rong tiep|mo rong b2.phan 2/.test(folded)) {
    return reply(
      "Mở rộng B2 phần 2 nhắc các từ Wiuedu vừa thêm, từ brilliantly đến cruelly, gồm browse, clarify, coincide, compulsory, cope và conversely. Không phải giáo trình có bản quyền.",
      [{ href: "/luyen?bo=mo-rong-2", label: "Mở rộng B2, phần 2" }, { href: "/so-tu", label: "Sổ từ" }],
      board,
    );
  }
  if (/mo rong b2|goi tu b2/.test(folded)) {
    return reply(
      "Mở rộng B2 là vài câu Wiuedu viết để nhắc từ mới trong sổ, như abandoned, absurd, abolish, affordable và beneficial. Không phải giáo trình có bản quyền.",
      [{ href: "/luyen?bo=mo-rong", label: "Mở rộng B2" }, { href: "/so-tu", label: "Sổ từ" }],
      board,
    );
  }
  if (/chinh ta|cach viet anh/.test(folded)) {
    return reply(
      "Chính tả Anh và Mỹ là cùng một từ với hai cách viết, như neighbour và neighbor, hoặc động từ practise và danh từ practice. Mở trong Dạng bài. Không phải từ điển có bản quyền.",
      [{ href: "/luyen?bo=chinh-ta", label: "Chính tả Anh và Mỹ" }, { href: "/so-tu", label: "Sổ từ" }],
      board,
    );
  }
  if (/nhan dinh|read-claim/.test(folded)) {
    return reply(
      "Bài Một nhận định nhỏ hỏi một câu khẳng định về xe đêm: delays accumulate sau 9 giờ tối chỉ đứng vững khi đếm hơn một tuần. Lan không sửa số. Một ngày mưa không chứng minh cả tháng.",
      [{ href: "/doc/read-claim", label: "Một nhận định nhỏ" }],
      board,
    );
  }
  if (/cau noi|bridge|tu noi b2/.test(folded)) {
    return reply(
      "Cầu nối B2 là câu Wiuedu viết để nhắc lại tend to, despite, giả định với would, và vài từ như albeit, mitigate, scarce. Mở trong Dạng bài. Không phải giáo trình có bản quyền.",
      [{ href: "/luyen?bo=cau-noi", label: "Cầu nối B2" }],
      board,
    );
  }
  if (/tien do|bai ke|bai tiep|den han|so loi|chuoi ngay|hoc duoc bao nhieu|da hoc bao nhieu/.test(folded) || folded === "hom nay") {
    if (!board) {
      return reply("Bạn hãy vào học để mình xem tiến độ và gợi ý bài tiếp theo nhé.", [{ href: "/vao-hoc", label: "Vào học" }], board);
    }
    return reply(`${progressLine(board)} ${nextLine(board)} ${mistakeLine(board)}`, linksFor(path, board), board);
  }
  if (/bai nay|o day|trang nay|dang hoc gi/.test(folded)) {
    return reply(pageNote(path, board), linksFor(path, board), board);
  }
  return null;
}

function contentReply(folded: string, tokens: string[], board: Board | null): GuideReply | null {
  let bestGrammar: { hit: GrammarHit; score: number } | null = null;
  for (const hit of grammarHits) {
    const score = scoreBlob(hit.folded, folded, tokens);
    if (!bestGrammar || score > bestGrammar.score) bestGrammar = { hit, score };
  }
  let bestLesson: { hit: LessonHit; score: number } | null = null;
  for (const hit of lessonHits) {
    const score = scoreBlob(hit.folded, folded, tokens) + (hit.teach === hit.unit.goal ? 2 : 0);
    if (!bestLesson || score > bestLesson.score) bestLesson = { hit, score };
  }
  const grammarOk = bestGrammar && bestGrammar.score >= 12 ? bestGrammar : null;
  const lessonOk = bestLesson && bestLesson.score >= 12 ? bestLesson : null;
  if (!grammarOk && !lessonOk) return null;
  const parts: string[] = [];
  const links: GuideLink[] = [];
  if (grammarOk && (!lessonOk || grammarOk.score >= lessonOk.score)) {
    parts.push(grammarText(grammarOk.hit));
    links.push({ href: `/ngu-phap/${grammarOk.hit.article.slug}`, label: grammarOk.hit.article.titleVi });
  }
  if (lessonOk && (!grammarOk || lessonOk.score >= grammarOk.score - 4)) {
    parts.push(lessonText(lessonOk.hit, board));
    links.push({ href: `/bai/${lessonOk.hit.unit.id}`, label: lessonOk.hit.unit.titleVi });
    const slug = lessonOk.hit.unit.grammarSlug;
    if (slug) {
      const article = grammarBySlug.get(slug);
      if (article) links.push({ href: `/ngu-phap/${article.slug}`, label: article.titleVi });
    }
  }
  if (!parts.length) return null;
  return reply(parts.join(" "), links, board);
}

function extraReply(folded: string, tokens: string[], board: Board | null): GuideReply | null {
  let bestPassage: { title: string; titleVi: string; id: string; level: string; bit: string; score: number } | null = null;
  for (const passage of passages) {
    const hay = fold(`${passage.title} ${passage.titleVi} ${passage.text.slice(0, 280)}`);
    const score = scoreBlob(hay, folded, tokens);
    if (!bestPassage || score > bestPassage.score) {
      bestPassage = { title: passage.title, titleVi: passage.titleVi, id: passage.id, level: passage.level, bit: clip(passage.text, 160), score };
    }
  }
  if (bestPassage && bestPassage.score >= 14) {
    return reply(`${bestPassage.titleVi} (${bestPassage.level}): ${bestPassage.bit}`, [{ href: `/doc/${bestPassage.id}`, label: bestPassage.titleVi }], board);
  }
  let bestClip: { titleVi: string; id: string; line: string; score: number } | null = null;
  for (const clipItem of studioClips) {
    const line = clipItem.cues.map((cue) => `${cue.en} ${cue.vi}`).join(" ");
    const score = scoreBlob(fold(`${clipItem.title} ${clipItem.titleVi} ${line}`), folded, tokens);
    if (!bestClip || score > bestClip.score) bestClip = { titleVi: clipItem.titleVi, id: clipItem.id, line: clip(line, 180), score };
  }
  if (bestClip && bestClip.score >= 14) {
    return reply(`${bestClip.titleVi}. ${bestClip.line}`, [{ href: `/phu-de?clip=${bestClip.id}`, label: bestClip.titleVi }], board);
  }
  for (const symbol of ipaSymbols) {
    const hay = fold(`${symbol.symbol} ${symbol.example} ${symbol.vi}`);
    if (scoreBlob(hay, folded, tokens) >= 12 || fold(symbol.example) === folded || symbol.symbol === folded) {
      return reply(`Ký hiệu ${symbol.symbol}, như trong ${symbol.example}: ${symbol.vi}.`, [{ href: "/lo-trinh/pronunciation", label: "Phát âm" }], board);
    }
  }
  for (const prompt of prompts) {
    const score = scoreBlob(fold(`${prompt.titleVi} ${prompt.prompt}`), folded, tokens);
    if (score >= 14) {
      return reply(`${prompt.titleVi}. ${clip(prompt.prompt, 180)} Gợi ý: ${clip(prompt.hint, 120)}`, [{ href: "/viet", label: "Viết" }], board);
    }
  }
  return null;
}

function unknownWord(raw: string, board: Board | null): GuideReply {
  return reply(
    `Sổ gốc không có “${raw.trim()}”. Thử dạng gốc của từ. Lộ trình, từ vựng, nghe, đọc và ghi âm vẫn chạy.`,
    [{ href: "/so-tu", label: "Sổ từ" }, { href: "/gia-su", label: "Gia sư" }],
    board,
    ["hello nghĩa là gì"],
  );
}

export function guideReply(input: { message: string; path: string; userId: string | null; history?: GuideTurn[] }): GuideReply {
  const path = safePath(input.path);
  const board = loadBoard(input.userId);
  const history = (input.history ?? [])
    .slice(-6)
    .flatMap((turn) => (turn && typeof turn.text === "string" ? [{ role: turn.role === "user" ? "user" : "u", text: turn.text.slice(0, 400) }] : []));
  const raw = input.message.trim().slice(0, 500);
  if (!raw) return opener(path, board);

  const stripped = raw.replace(/^giải thích thêm, dựa trên bài học:\s*/i, "").trim();
  const cue = cueReply(stripped, path, board);
  if (cue && raw !== stripped) return cue;

  const foldedRaw = fold(stripped);
  const short = foldedRaw.length < 18 || /^(vi du|vi du khac|them|nua|bai do|tiep|giai thich)$/.test(foldedRaw);
  const prior = history.filter((turn) => turn.role === "user").slice(-1)[0]?.text ?? "";
  const expanded = short && prior ? `${prior} ${stripped}` : stripped;
  const folded = fold(expanded);
  const tokens = tokensOf(folded);

  const helped = helpReply(folded, path, board);
  if (helped) return helped;

  const askLesson = /___|_{2,}|dong tu|ngu phap|cong thuc|to be|there is|there are/.test(folded);
  if (askLesson) {
    const taught = contentReply(folded, tokens, board) ?? extraReply(folded, tokens, board);
    if (taught) return taught;
  }

  const found = wordHits(stripped, folded, tokens);
  if (found.length && (found[0]?.score ?? 0) >= 16) {
    const more = /vi du|tu khac|nua/.test(folded);
    const lines = found.map((hit) => gloss(hit.word));
    if (more) {
      const unit = unitForWord(found[0].word);
      const siblingId = unit?.words.find((id) => id !== found[0].word.id);
      const sibling = siblingId ? wordById.get(siblingId) : undefined;
      if (sibling) lines.push(`Từ cùng bài: ${gloss(sibling)}`);
    }
    return reply(lines.join(" "), wordLinks(found.map((hit) => hit.word)), board);
  }

  const fromCourse = contentReply(folded, tokens, board) ?? extraReply(folded, tokens, board);
  if (fromCourse) return fromCourse;

  if (found.length) return reply(found.map((hit) => gloss(hit.word)).join(" "), wordLinks(found.map((hit) => hit.word)), board);

  if (/^[a-z][a-z'-]{2,40}$/.test(foldedRaw) && !findWord(stripped)) return unknownWord(stripped, board);

  const here = /bai|tu|cau|hoc/.test(folded) ? pageNote(path, board) : "";
  return reply(
    `${here ? `${here} ` : ""}Mình chưa thấy câu này trong bài học hay sổ từ. Hỏi một từ như hello, một điểm như động từ to be, hoặc tiến độ hôm nay.`.trim(),
    linksFor(path, board),
    board,
  );
}
