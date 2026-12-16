import type { Level, Skill, TrackId } from "@/content/types";

export const POS_VI: Record<string, string> = {
  n: "danh từ",
  v: "động từ",
  adj: "tính từ",
  adv: "trạng từ",
  prep: "giới từ",
  pron: "đại từ",
  conj: "liên từ",
  det: "hạn định từ",
  interj: "cảm thán",
  phr: "cụm từ",
  num: "số từ",
  aux: "trợ động từ",
};

export const SKILL_VI: Record<Skill, string> = {
  vocab: "Từ vựng",
  grammar: "Ngữ pháp",
  listening: "Nghe",
  speaking: "Nói",
  reading: "Đọc",
  writing: "Viết",
  pronunciation: "Phát âm",
};

export const LEVEL_BLURB: Record<Level, string> = {
  A1: "Ghép được câu rất ngắn về bản thân và việc hằng ngày.",
  A2: "Kể được chuyện đã qua, hỏi đường, nói kế hoạch đơn giản.",
  B1: "Giải thích ý kiến, kể chuyện có nguyên nhân, xử lý tình huống quen.",
  B2: "Nói và viết rõ về chủ đề trừu tượng, phân biệt lịch sự và trang trọng.",
  C1: "Điều chỉnh sắc thái, lập luận chặt và đọc được giọng của người viết.",
};

export const TRACK_SHORT: Record<TrackId, string> = {
  foundation: "Giao tiếp",
  cefr: "CEFR",
  ielts: "IELTS",
  toeic: "TOEIC",
  pronunciation: "Phát âm",
};

export const BADGES: { id: string; name: string; desc: string }[] = [
  { id: "placement", name: "Biết mình đang ở đâu", desc: "Làm xong bài xếp lớp." },
  { id: "lesson", name: "Bài đầu tiên", desc: "Vượt một bài kiểm tra cuối unit." },
  { id: "streak7", name: "Bảy ngày", desc: "Học bảy ngày liên tiếp." },
  { id: "words50", name: "Năm mươi từ", desc: "Ôn đủ 50 thẻ." },
  { id: "speak", name: "Lên tiếng", desc: "Đọc một câu trước micro." },
  { id: "write", name: "Cây bút", desc: "Nộp một bài viết." },
  { id: "dictation", name: "Tai sắc", desc: "Chép chính tả đạt." },
  { id: "checkpoint", name: "Vượt ải", desc: "Đạt bài kiểm tra một unit." },
  { id: "mock", name: "Vào phòng thi", desc: "Đạt từ 80% một bài thi thử bấm giờ." },
  {"id":"flight","name":"Phi công ngôn ngữ","desc":"Ghép đúng ba câu."},
  {"id":"pairs","name":"Đôi bạn từ vựng","desc":"Ghép đúng bốn cặp từ."},
  {"id":"gap","name":"Thám tử từ vựng","desc":"Điền ba từ còn thiếu."},
  {"id":"daily","name":"Một ngày trọn vẹn","desc":"Hoàn thành ba thử thách trong một ngày."},
];
