import {simulationSets} from "@/content/data/toeic-simulation";
import {internationalSets} from "@/content/data/toeic-international";
import {advancedSets} from "@/content/data/toeic-advanced";
import {toeicEditions} from "@/content/data/toeic-studio";
import { ieltsListenFull, ieltsProductive, ieltsReadFull } from "@/content/data/exam-ielts-full";
import { thptFull } from "@/content/data/exam-thpt-full";
import { thptPracticeB, thptPracticeC } from "@/content/data/exam-thpt-practice-sets";
import { thptPracticeD, thptPracticeE } from "@/content/data/exam-thpt-practice-sets-dg";
import { thptPracticeF, thptPracticeG } from "@/content/data/exam-thpt-practice-sets-fg";
import { thptPracticeH, thptPracticeI, thptPracticeJ } from "@/content/data/exam-thpt-practice-sets-hj";
import { thptPracticeK, thptPracticeL, thptPracticeM } from "@/content/data/exam-thpt-practice-sets-km";
import { thptPracticeN, thptPracticeO, thptPracticeP } from "@/content/data/exam-thpt-practice-sets-np";
import { thptPracticeQ, thptPracticeR, thptPracticeS } from "@/content/data/exam-thpt-practice-sets-qs";
import { thptPracticeT, thptPracticeU, thptPracticeV } from "@/content/data/exam-thpt-practice-sets-tv";
import { thptPracticeWZ } from "@/content/data/exam-thpt-practice-sets-wz";
import { thptPracticeAAAD } from "@/content/data/exam-thpt-practice-sets-aa-ad";
import { thptPracticeAEAH } from "@/content/data/exam-thpt-practice-sets-ae-ah";
import { thptPracticeAIAW } from "@/content/data/exam-thpt-practice-sets-ai-aw";
import { thptPracticeAXCD } from "@/content/data/exam-thpt-practice-sets-ax-cd";
import { thptPracticeCEEF } from "@/content/data/exam-thpt-practice-sets-ce-ef";
import { thptPracticeEGHH } from "@/content/data/exam-thpt-practice-sets-eg-hh";
import { thptPracticeHIJD } from "@/content/data/exam-thpt-practice-sets-hi-jd";
import { thptPracticeIKLR } from "@/content/data/exam-thpt-practice-sets-ik-lr";
import { toeicFull } from "@/content/data/exam-toeic-full";

const thptPracticeWah = { ...thptPracticeWZ, ...thptPracticeAAAD, ...thptPracticeAEAH };

export type MockPaper = {
  id: string;
  title: string;
  minutes: number;
  blurb: string;
  activityIds: string[];
  pointEach?: number;
};

export const mockPapers: MockPaper[] = [
  ...Array.from({length:7},(_,i)=>({id:"mock-toeic-deep-"+(i+1),title:"TOEIC chuyên sâu · Part "+(i+1),minutes:[10,15,18,18,15,12,24][i],blurb:"Các nhóm câu chọn từ bộ B, C, D.",activityIds:toeicEditions.flatMap((e,j)=>{const start=[0,8,9,9,0,4,0][i]*j;return e.activities.filter(a=>a.id.startsWith("exam-toeic200-p"+(i+1)+"-")).slice(start,start+[6,8,9,9,10,4,8][i]).map(a=>a.id)})})),
  ...[...simulationSets,...internationalSets,...advancedSets,...toeicEditions].map(({code,activities})=>({id:"mock-toeic-set-"+code,title:"TOEIC Studio · Đề "+code,minutes:120,activityIds:activities.map(a=>a.id),blurb:"Đề luyện theo mẫu có ảnh và giọng đọc tổng hợp."})),
  {
    id: "mock-a1",
    title: "Thi thử ngắn A1",
    minutes: 8,
    blurb: "Trắc nghiệm, đúng/sai, điền, sắp xếp hội thoại và sửa câu. Chấm ngay khi nộp.",
    activityIds: [
      "a1-hello-4",
      "a1-hello-5",
      "a1-hello-2",
      "a1-hello-3",
      "a1-home-3",
      "bool-morning",
      "bool-kitchen",
      "sort-greet",
      "fix-be-1",
      "a1-hello-1",
    ],
  },
  {
    id: "mock-mix",
    title: "Thi thử trộn kỹ năng",
    minutes: 10,
    blurb: "Nghe chọn đáp án, điền, sắp xếp đoạn hội thoại và sửa câu.",
    activityIds: [
      "g-a1-be-3",
      "g-a1-time-1",
      "g-a1-place-4",
      "g-a1-be-4",
      "a1-home-5",
      "a1-hello-c4",
      "fix-should-1",
      "bool-rice",
      "sort-cafe",
      "a1-home-2",
    ],
  },
  {
    id: "mock-ielts-form",
    title: "IELTS rút gọn đúng dạng",
    minutes: 16,
    blurb:
      "Nghe điền form, nghe trắc nghiệm, đọc True/False/Not Given, điền một từ và một Task 1 ngắn. Đủ dạng, không phải đề 40 câu. Không quy band.",
    activityIds: [
      "exam-ielts-l1",
      "exam-ielts-l2",
      "exam-ielts-l3",
      "exam-ielts-l4",
      "exam-ielts-l5",
      "exam-ielts-l6",
      "exam-ielts-r1",
      "exam-ielts-r2",
      "exam-ielts-r3",
      "exam-ielts-r4",
      "exam-ielts-r5",
      "exam-ielts-w1",
    ],
  },
  {
    id: "mock-toeic-form",
    title: "TOEIC rút gọn đúng dạng",
    minutes: 14,
    blurb:
      "Một câu cho mỗi part 1–7. Part 1 tả cảnh bằng chữ vì không có ảnh. Không phải đề 200 câu và không quy điểm thi.",
    activityIds: [
      "exam-toeic-p1",
      "exam-toeic-p2",
      "exam-toeic-p3",
      "exam-toeic-p4",
      "exam-toeic-p5a",
      "exam-toeic-p5b",
      "exam-toeic-p6a",
      "exam-toeic-p6b",
      "exam-toeic-p7a",
      "exam-toeic-p7b",
    ],
  },
  {
    id: "mock-thpt-form",
    title: "THPT rút gọn đúng dạng",
    minutes: 20,
    blurb:
      "Đủ dạng đề tiếng Anh tốt nghiệp từ 2025: điền thông báo, điền tờ rơi, sắp xếp, điền câu vào đoạn và đọc hiểu. Mỗi câu bốn phương án. Kỳ thi thật là 40 câu trong 50 phút. Bản này rút còn 15 câu, không quy điểm 10.",
    activityIds: [
      "exam-thpt-1",
      "exam-thpt-2",
      "exam-thpt-3",
      "exam-thpt-4",
      "exam-thpt-5",
      "exam-thpt-6",
      "exam-thpt-7",
      "exam-thpt-8",
      "exam-thpt-9",
      "exam-thpt-10",
      "exam-thpt-11",
      "exam-thpt-12",
      "exam-thpt-13",
      "exam-thpt-14",
      "exam-thpt-15",
    ],
  },
  {
    id: "mock-thpt-40",
    title: "THPT 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb:
      "40 câu, bốn phương án, 50 phút. Đủ 6 câu thông báo, 6 câu tờ rơi, 5 câu sắp xếp, 5 câu điền câu vào đoạn và 18 câu đọc hiểu. Điểm luyện là số câu đúng nhân 0,25, không phải điểm tốt nghiệp.",
    activityIds: thptFull.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-b",
    title: "THPT luyện đề gốc B · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; đủ dạng thông báo, tờ rơi, sắp xếp, điền câu và đọc hiểu. Theo cấu trúc tham khảo từ 2025; không phải đề chính thức và chưa hiệu chuẩn độ khó theo đề 2026.",
    activityIds: thptPracticeB.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-c",
    title: "THPT luyện đề gốc C · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; đủ dạng thông báo, tờ rơi, sắp xếp, điền câu và đọc hiểu. Theo cấu trúc tham khảo từ 2025; không phải đề chính thức và chưa hiệu chuẩn độ khó theo đề 2026.",
    activityIds: thptPracticeC.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-d",
    title: "THPT luyện đề gốc D · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; đủ thông báo, tờ rơi, sắp xếp, chèn câu và đọc hiểu. Không phải đề chính thức, chưa hiệu chuẩn độ khó theo đề 2026.",
    activityIds: thptPracticeD.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-e",
    title: "THPT luyện đề gốc E · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; đủ thông báo, tờ rơi, sắp xếp, chèn câu và đọc hiểu. Không phải đề chính thức, chưa hiệu chuẩn độ khó theo đề 2026.",
    activityIds: thptPracticeE.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-f",
    title: "THPT luyện đề gốc F · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; đủ thông báo, tờ rơi, sắp xếp, chèn câu và đọc hiểu. Không phải đề chính thức, chưa hiệu chuẩn độ khó theo đề 2026.",
    activityIds: thptPracticeF.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-g",
    title: "THPT luyện đề gốc G · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; đủ thông báo, tờ rơi, sắp xếp, chèn câu và đọc hiểu. Không phải đề chính thức, chưa hiệu chuẩn độ khó theo đề 2026.",
    activityIds: thptPracticeG.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-h",
    title: "THPT luyện đề gốc H · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; đủ thông báo, tờ rơi, sắp xếp, chèn câu và đọc hiểu. Không phải đề chính thức, chưa hiệu chuẩn độ khó theo đề 2026.",
    activityIds: thptPracticeH.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-i",
    title: "THPT luyện đề gốc I · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; đủ thông báo, tờ rơi, sắp xếp, chèn câu và đọc hiểu. Không phải đề chính thức, chưa hiệu chuẩn độ khó theo đề 2026.",
    activityIds: thptPracticeI.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-j",
    title: "THPT luyện đề gốc J · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; đủ thông báo, tờ rơi, sắp xếp, chèn câu và đọc hiểu. Không phải đề chính thức, chưa hiệu chuẩn độ khó theo đề 2026.",
    activityIds: thptPracticeJ.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-k",
    title: "THPT luyện đề gốc K · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; đủ thông báo, tờ rơi, sắp xếp, chèn câu và đọc hiểu. Không phải đề chính thức, chưa hiệu chuẩn độ khó theo đề 2026.",
    activityIds: thptPracticeK.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-l",
    title: "THPT luyện đề gốc L · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; đủ thông báo, tờ rơi, sắp xếp, chèn câu và đọc hiểu. Không phải đề chính thức, chưa hiệu chuẩn độ khó theo đề 2026.",
    activityIds: thptPracticeL.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-m",
    title: "THPT luyện đề gốc M · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; đủ thông báo, tờ rơi, sắp xếp, chèn câu và đọc hiểu. Không phải đề chính thức, chưa hiệu chuẩn độ khó theo đề 2026.",
    activityIds: thptPracticeM.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-n",
    title: "THPT luyện đề gốc N · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; luyện theo cấu trúc công bố từ 2025. Đây là bài bổ trợ, không dự đoán định dạng thi 2027 và chưa hiệu chuẩn tâm trắc.",
    activityIds: thptPracticeN.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-o",
    title: "THPT luyện đề gốc O · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; luyện theo cấu trúc công bố từ 2025. Đây là bài bổ trợ, không dự đoán định dạng thi 2027 và chưa hiệu chuẩn tâm trắc.",
    activityIds: thptPracticeO.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-p",
    title: "THPT luyện đề gốc P · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; luyện theo cấu trúc công bố từ 2025. Đây là bài bổ trợ, không dự đoán định dạng thi 2027 và chưa hiệu chuẩn tâm trắc.",
    activityIds: thptPracticeP.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-q",
    title: "THPT luyện đề gốc Q · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; luyện theo cấu trúc công bố từ 2025. Đây là bài bổ trợ, không dự đoán định dạng thi 2027 và chưa hiệu chuẩn tâm trắc.",
    activityIds: thptPracticeQ.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-r",
    title: "THPT luyện đề gốc R · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; luyện theo cấu trúc công bố từ 2025. Đây là bài bổ trợ, không dự đoán định dạng thi 2027 và chưa hiệu chuẩn tâm trắc.",
    activityIds: thptPracticeR.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-s",
    title: "THPT luyện đề gốc S · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; luyện theo cấu trúc công bố từ 2025. Đây là bài bổ trợ, không dự đoán định dạng thi 2027 và chưa hiệu chuẩn tâm trắc.",
    activityIds: thptPracticeS.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-t",
    title: "THPT luyện đề gốc T · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; luyện theo cấu trúc công bố từ 2025. Đây là bài bổ trợ, không dự đoán định dạng thi 2027 và chưa hiệu chuẩn tâm trắc.",
    activityIds: thptPracticeT.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-u",
    title: "THPT luyện đề gốc U · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; luyện theo cấu trúc công bố từ 2025. Đây là bài bổ trợ, không dự đoán định dạng thi 2027 và chưa hiệu chuẩn tâm trắc.",
    activityIds: thptPracticeU.map((item) => item.id),
  },
  {
    id: "mock-thpt-40-v",
    title: "THPT luyện đề gốc V · 40 câu",
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc, 50 phút; luyện theo cấu trúc công bố từ 2025. Đây là bài bổ trợ, không dự đoán định dạng thi 2027 và chưa hiệu chuẩn tâm trắc.",
    activityIds: thptPracticeV.map((item) => item.id),
  },
  ...Object.entries(thptPracticeWah).map(([letter, activities]) => ({
    id: `mock-thpt-40-${letter}`,
    title: `THPT luyện đề gốc ${letter.toUpperCase()} · 40 câu`,
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc theo mẫu luyện tập 2025; tình huống hư cấu, không dự đoán định dạng thi 2027 và chưa hiệu chuẩn tâm trắc.",
    activityIds: activities.map((item) => item.id),
  })),
  ...Object.entries(thptPracticeAIAW).map(([letter, activities]) => ({
    id: `mock-thpt-40-${letter}`,
    title: `THPT luyện đề gốc ${letter.toUpperCase()} · 40 câu`,
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc theo mẫu luyện tập 2025; có nhóm từ vựng/collocation và ngữ pháp chuyên sâu, tình huống hư cấu; không dự đoán định dạng thi 2027 và chưa hiệu chuẩn tâm trắc.",
    activityIds: activities.map((item) => item.id),
  })),
  ...Object.entries(thptPracticeAXCD).map(([letter, activities]) => ({
    id: `mock-thpt-40-${letter}`,
    title: `THPT luyện đề gốc ${letter.toUpperCase()} · 40 câu`,
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc theo mẫu luyện tập 2025; có cụm từ theo mẫu động từ, bài grammar và ngữ cảnh hư cấu; không dự đoán định dạng thi 2027 và chưa hiệu chuẩn tâm trắc.",
    activityIds: activities.map((item) => item.id),
  })),
  ...Object.entries(thptPracticeCEEF).map(([letter, activities]) => ({
    id: `mock-thpt-40-${letter}`,
    title: `THPT luyện đề gốc ${letter.toUpperCase()} · 40 câu`,
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc theo mẫu luyện tập 2025; tập trung từ vựng theo cụm, cấu trúc grammar và ngữ cảnh hư cấu; không dự đoán định dạng thi 2027 và chưa hiệu chuẩn tâm trắc.",
    activityIds: activities.map((item) => item.id),
  })),
  ...Object.entries(thptPracticeEGHH).map(([letter, activities]) => ({
    id: `mock-thpt-40-${letter}`,
    title: `THPT luyện đề gốc ${letter.toUpperCase()} · 40 câu`,
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc theo mẫu luyện tập 2025; đào sâu phrasal verbs, academic collocations và grammar B2–C1; tình huống hư cấu, không dự đoán định dạng thi 2027 và chưa hiệu chuẩn tâm trắc.",
    activityIds: activities.map((item) => item.id),
  })),
  ...Object.entries(thptPracticeHIJD).map(([letter, activities]) => ({
    id: `mock-thpt-40-${letter}`,
    title: `THPT luyện đề gốc ${letter} · 40 câu`,
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc theo mẫu luyện tập 2025; mở rộng từ vựng A2–B1, grammar và tình huống cộng đồng hư cấu; không dự đoán định dạng thi 2027 và chưa hiệu chuẩn tâm trắc.",
    activityIds: activities.map((item) => item.id),
  })),
  ...Object.entries(thptPracticeIKLR).map(([letter, activities]) => ({
    id: `mock-thpt-40-${letter}`,
    title: `THPT luyện đề gốc ${letter} · 40 câu`,
    minutes: 50,
    pointEach: 0.25,
    blurb: "40 câu trắc nghiệm gốc theo mẫu luyện tập 2025; đào sâu từ vựng B2–C1, mẫu động từ, cấu trúc ngữ pháp và đọc hiểu tình huống; không phải đề chính thức, không dự đoán định dạng 2027 và chưa hiệu chuẩn tâm trắc.",
    activityIds: activities.map((item) => item.id),
  })),
  {
    id: "mock-ielts-listen-40",
    title: "IELTS Listening 40 câu",
    minutes: 30,
    blurb:
      "Bốn phần, mỗi phần 10 câu, nghe một lượt: hội thoại đời thường, độc thoại đời thường, hội thoại học thuật và bài giảng. Đáp án nhập trên màn hình. Không quy band.",
    activityIds: ieltsListenFull.map((item) => item.id),
  },
  {
    id: "mock-ielts-read-short",
    title: "IELTS Reading luyện ngắn",
    minutes: 60,
    blurb:
      "Ba bài gốc, đủ dạng True/False/Not Given, trắc nghiệm, heading, điền từ và tóm tắt. Bản này ngắn hơn 2.150–2.750 từ của bài thi. Không quy band.",
    activityIds: ieltsReadFull.map((item) => item.id),
  },
  {
    id: "mock-ielts-write",
    title: "IELTS Writing khung",
    minutes: 60,
    blurb: "Task 1 đếm đủ 150 từ, task 2 đếm đủ 250 từ. App chỉ đếm số từ, không có điểm band.",
    activityIds: ieltsProductive.filter((item) => item.type === "write").map((item) => item.id),
  },
  {
    id: "mock-ielts-speak",
    title: "IELTS Speaking khung",
    minutes: 14,
    blurb: "Ba phần, so khớp từ với câu mẫu. Không có giám khảo và không có band.",
    activityIds: ieltsProductive.filter((item) => item.type === "speak").map((item) => item.id),
  },
  {
    id: "mock-toeic-p5",
    title: "TOEIC Part 5",
    minutes: 15,
    blurb: "30 câu điền vào câu. Không quy thang 10–990.",
    activityIds: toeicFull.filter((item) => item.id.startsWith("exam-toeic200-p5-")).map((item) => item.id),
  },
  {
    id: "mock-toeic-p2",
    title: "TOEIC Part 2",
    minutes: 12,
    blurb: "25 câu đáp lời, mỗi câu ba phương án. Không quy thang 10–990.",
    activityIds: toeicFull.filter((item) => item.id.startsWith("exam-toeic200-p2-")).map((item) => item.id),
  },
  {
    id: "mock-toeic-p6",
    title: "TOEIC Part 6",
    minutes: 12,
    blurb: "16 câu điền vào bốn bài. Không quy thang 10–990.",
    activityIds: toeicFull.filter((item) => item.id.startsWith("exam-toeic200-p6-")).map((item) => item.id),
  },
  {
    id: "mock-toeic-p1",
    title: "TOEIC Part 1",
    minutes: 6,
    blurb: "6 câu tả cảnh bằng chữ. Không có ảnh. Không quy thang 10–990.",
    activityIds: toeicFull.filter((item) => item.id.startsWith("exam-toeic200-p1-")).map((item) => item.id),
  },
  {
    id: "mock-toeic-p3",
    title: "TOEIC Part 3",
    minutes: 18,
    blurb: "13 đoạn hội thoại, mỗi đoạn 3 câu. Không quy thang 10–990.",
    activityIds: toeicFull.filter((item) => item.id.startsWith("exam-toeic200-p3-")).map((item) => item.id),
  },
  {
    id: "mock-toeic-p4",
    title: "TOEIC Part 4",
    minutes: 15,
    blurb: "10 bài nói, mỗi bài 3 câu. Không quy thang 10–990.",
    activityIds: toeicFull.filter((item) => item.id.startsWith("exam-toeic200-p4-")).map((item) => item.id),
  },
  {
    id: "mock-toeic-p7",
    title: "TOEIC Part 7",
    minutes: 40,
    blurb: "29 câu một văn bản và 25 câu hai văn bản. Không quy thang 10–990.",
    activityIds: toeicFull.filter((item) => item.id.startsWith("exam-toeic200-p7")).map((item) => item.id),
  },
  {
    id: "mock-toeic-200",
    title: "TOEIC 200 câu",
    minutes: 120,
    blurb:
      "200 câu gốc theo đúng số từng part. Part 1 tả cảnh bằng chữ, không có ảnh. App lưu số câu đúng, không quy thang 10–990.",
    activityIds: toeicFull.map((item) => item.id),
  },
];

export const mockById = new Map(mockPapers.map((paper) => [paper.id, paper]));
