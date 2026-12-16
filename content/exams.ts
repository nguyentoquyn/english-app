import {simulationSets} from "@/content/data/toeic-simulation";
import {internationalSets} from "@/content/data/toeic-international";
import {advancedSets} from "@/content/data/toeic-advanced";
import {toeicEditions} from "@/content/data/toeic-studio";
import { choice, fill, listen, write } from "@/content/build";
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
import type { Activity } from "@/content/types";

const tf = ["True", "False", "Not Given"];

const garden =
  "The school garden opened in March. Students water it after the last lesson, three days a week. They grow lettuce and herbs, not fruit trees, because the yard is small. Last June, the class used the lettuce in a salad for the school fair. The fair raised money for new watering cans.";

/** Original shortened papers. Section shapes follow the public exam formats. None of the items are copied from a published paper. */
export const examActivities: Activity[] = [
  listen(
    "exam-ielts-l1",
    "IELTS Listening, dạng form. Nghe và chọn ngày.",
    "The workshop is on Thursday.",
    ["Thursday", "Tuesday", "Friday"],
    0,
    "Thursday là thứ Năm. Form chỉ nhận đúng ngày được nói.",
  ),
  listen(
    "exam-ielts-l2",
    "IELTS Listening, dạng form. Nghe và chọn giờ.",
    "It starts at nine forty-five.",
    ["9:45", "9:15", "8:45"],
    0,
    "Nine forty-five là 9:45.",
  ),
  listen(
    "exam-ielts-l3",
    "IELTS Listening, dạng form. Nghe và chọn phòng.",
    "The room is B12.",
    ["B12", "D12", "B20"],
    0,
    "Giữ đúng chữ và số: B12.",
  ),
  listen(
    "exam-ielts-l4",
    "IELTS Listening, dạng form. Nghe và chọn yêu cầu.",
    "Please arrive fifteen minutes early.",
    ["15 minutes early", "50 minutes early", "at the end"],
    0,
    "Fifteen là 15, không phải 50.",
  ),
  listen(
    "exam-ielts-l5",
    "IELTS Listening, dạng trắc nghiệm. Ý nào được giữ?",
    "We planned a picnic, but the field is wet, so we will use the hall.",
    ["the hall", "the field", "the beach"],
    0,
    "But và so loại picnic ngoài field. Ý cuối là the hall.",
  ),
  listen(
    "exam-ielts-l6",
    "IELTS Listening, dạng trắc nghiệm. Cần mang gì?",
    "Bring a bottle of water. You do not need a mat.",
    ["water", "a mat", "a tent"],
    0,
    "Do not need loại mat. Câu giữ là water.",
  ),
  choice(
    "exam-ielts-r1",
    "IELTS Reading, True / False / Not Given.\n\nThe town library lends books for three weeks. Students may renew once online. The reading room is quiet after six, but the cafe stays open until eight.\n\nStudents may renew a book once online.",
    tf,
    0,
    "True. Bài nói renew once online.",
  ),
  choice(
    "exam-ielts-r2",
    "Cùng đoạn thư viện.\n\nBooks can be kept for three months.",
    tf,
    1,
    "False. Bài nói three weeks, không phải three months.",
  ),
  choice(
    "exam-ielts-r3",
    "Cùng đoạn thư viện.\n\nChildren may buy food in the cafe.",
    tf,
    2,
    "Not Given. Bài nói giờ mở quán, không nói về trẻ em.",
  ),
  choice(
    "exam-ielts-r4",
    "Cùng đoạn thư viện. Điều nào đúng?",
    ["The cafe stays open until eight.", "The cafe closes at six.", "The library lends books for a year."],
    0,
    "until eight là giờ đóng quán.",
    "reading",
  ),
  fill(
    "exam-ielts-r5",
    "IELTS Reading, điền một từ.\n\nA loan lasts three ___.",
    ["weeks"],
    "Three weeks. Không điền months.",
    "reading",
  ),
  write(
    "exam-ielts-w1",
    "IELTS Writing, Task 1 rút gọn. Viết khoảng 20 từ: thời hạn mượn sách và giờ quán. App chỉ đếm số từ, không chấm band.",
    20,
    "Nêu three weeks và until eight. Không có điểm band.",
  ),
  choice(
    "exam-toeic-p1",
    "TOEIC Part 1. Không có ảnh. Cảnh được viết bằng chữ: một người đang tưới cây trong chậu, cạnh cửa sổ. Câu nào khớp?",
    [
      "A person is watering a plant by the window.",
      "A person is washing a car.",
      "Two people are eating lunch.",
      "A train is leaving the station.",
    ],
    0,
    "Khớp hành động tưới cây cạnh cửa sổ.",
    "reading",
  ),
  listen(
    "exam-toeic-p2",
    "TOEIC Part 2. Nghe câu hỏi và chọn lời đáp.",
    "Where is the science room?",
    ["It is next to the library.", "Yes, I like science.", "At half past two."],
    0,
    "Where hỏi nơi. Yes trả lời câu hỏi có/không. At half past two là giờ.",
  ),
  listen(
    "exam-toeic-p3",
    "TOEIC Part 3. Nghe hội thoại. Họ muốn họp lúc nào?",
    "Could we move the club meeting to Friday? Thursday is the school play.",
    ["Friday", "Thursday", "Monday", "Sunday"],
    0,
    "Move to Friday. Thursday là lý do không giữ ngày cũ.",
  ),
  listen(
    "exam-toeic-p4",
    "TOEIC Part 4. Nghe thông báo. Buổi bán sách kết thúc lúc nào?",
    "The book sale is in the gym on Saturday from nine to noon.",
    ["at noon", "at nine", "on Sunday evening", "on Monday"],
    0,
    "From nine to noon: bắt đầu lúc nine, kết thúc lúc noon.",
  ),
  choice(
    "exam-toeic-p5a",
    "TOEIC Part 5. Chọn một trong bốn phương án.\n\nThe notice was ___ on the board this morning.",
    ["posted", "post", "posting", "posts"],
    0,
    "was posted là bị động quá khứ.",
    "grammar",
  ),
  choice(
    "exam-toeic-p5b",
    "TOEIC Part 5.\n\nPlease ___ your name at the top of the form.",
    ["write", "wrote", "writing", "written"],
    0,
    "Please đi với động từ nguyên mẫu.",
    "grammar",
  ),
  choice(
    "exam-toeic-p6a",
    "TOEIC Part 6. Thông báo: The reading room will close early on Friday. Students should ___ their books by four.",
    ["return", "returning", "returned", "returns"],
    0,
    "should return: động từ nguyên mẫu.",
    "grammar",
  ),
  choice(
    "exam-toeic-p6b",
    "TOEIC Part 6. Cùng thông báo.\n\nThe room will open again ___ Monday morning.",
    ["on", "at", "in", "by"],
    0,
    "on Monday. at đi với giờ, in đi với tháng hoặc buổi dài.",
    "grammar",
  ),
  choice(
    "exam-toeic-p7a",
    "TOEIC Part 7.\n\nThe chess club meets in room 4 every Wednesday. New members may join in October. Bring one notebook.\n\nWhen does the club meet?",
    ["every Wednesday", "every Thursday", "only in October", "every morning"],
    0,
    "every Wednesday là lịch họp. October là lúc thành viên mới được vào.",
    "reading",
  ),
  choice(
    "exam-toeic-p7b",
    "Cùng thông báo câu lạc bộ cờ.\n\nWhat should a member bring?",
    ["one notebook", "a chess set", "lunch", "a ticket"],
    0,
    "Bring one notebook. Bài không nói phải mang bàn cờ.",
    "reading",
  ),
  choice(
    "exam-thpt-1",
    "THPT, dạng điền thông báo. Chọn một trong bốn phương án.\n\nThe reading club meets in the school library ___ Friday afternoon.",
    ["on", "in", "at", "by"],
    0,
    "on đi với thứ: on Friday.",
    "grammar",
  ),
  choice(
    "exam-thpt-2",
    "THPT, dạng điền thông báo.\n\nPlease ___ a short story you like.",
    ["bring", "bringing", "brought", "brings"],
    0,
    "Please đi với động từ nguyên mẫu.",
    "grammar",
  ),
  choice(
    "exam-thpt-3",
    "THPT, dạng điền thông báo.\n\nSnacks are ___ allowed in the reading room.",
    ["not", "no", "none", "never"],
    0,
    "are not allowed. no không đứng ngay trước allowed.",
    "grammar",
  ),
  choice(
    "exam-thpt-4",
    "THPT, dạng điền tờ rơi.\n\nThe clean-up starts ___ 8 a.m.",
    ["at", "on", "in", "to"],
    0,
    "at đi với giờ: at 8 a.m.",
    "grammar",
  ),
  choice(
    "exam-thpt-5",
    "THPT, dạng điền tờ rơi.\n\nVolunteers should ___ a pair of gloves.",
    ["bring", "bringing", "brought", "to bring"],
    0,
    "should đi với động từ nguyên mẫu.",
    "grammar",
  ),
  choice(
    "exam-thpt-6",
    "THPT, dạng điền tờ rơi.\n\nThe park is ___ the river.",
    ["beside", "during", "among", "until"],
    0,
    "beside the river là bên cạnh sông.",
    "grammar",
  ),
  choice(
    "exam-thpt-7",
    "THPT, dạng sắp xếp hội thoại. Chọn thứ tự đúng.\n\na. Hi, Minh. Are you free after class?\nb. Yes. I have an hour.\nc. Great. Let's review the reading notes.\nd. See you at the library, then.",
    ["a-b-c-d", "a-c-b-d", "b-a-d-c", "c-a-b-d"],
    0,
    "Hỏi trước, trả lời, rồi đề nghị, rồi hẹn chỗ.",
    "reading",
  ),
  choice(
    "exam-thpt-8",
    "THPT, dạng sắp xếp thư ngắn.\n\na. Dear class, the library tour is on Friday.\nb. Please meet at the gate at 7:45.\nc. We will return before lunch.\nd. Best wishes, Lan.",
    ["a-b-c-d", "b-a-c-d", "a-c-b-d", "d-a-b-c"],
    0,
    "Mở thư, giờ gặp, giờ về, rồi chữ ký.",
    "reading",
  ),
  choice(
    "exam-thpt-9",
    "THPT, dạng điền câu vào đoạn.\n\nOur class planted twelve trees last month. ___ The trees are still small, but the yard looks greener.",
    [
      "The rain helped them in the first week.",
      "I want a new bicycle.",
      "The bus was late yesterday.",
      "Please close the window.",
    ],
    0,
    "Câu được chọn nói về những cây vừa trồng.",
    "reading",
  ),
  choice(
    "exam-thpt-10",
    "THPT, dạng điền câu vào đoạn.\n\nMai reads for twenty minutes before bed. ___ She says this habit makes the next morning easier.",
    [
      "She chooses a short story, not a long novel.",
      "The school has no library.",
      "Football practice is at noon.",
      "Tickets cost five dollars.",
    ],
    0,
    "Câu này nối thói quen đọc với buổi sáng hôm sau.",
    "reading",
  ),
  choice(
    "exam-thpt-11",
    `THPT, đọc hiểu.\n\n${garden}\n\nWhat is the passage mainly about?`,
    ["A class garden and a school fair", "A long trip to another city", "A new computer room", "A swimming test"],
    0,
    "Cả đoạn nói về vườn lớp và hội chợ dùng rau từ vườn.",
    "reading",
  ),
  choice(
    "exam-thpt-12",
    `THPT, đọc hiểu. Cùng đoạn vườn trường.\n\n${garden}\n\nHow often do students water the garden?`,
    ["Three days a week", "Every morning", "Only in June", "Once a year"],
    0,
    "three days a week.",
    "reading",
  ),
  choice(
    "exam-thpt-13",
    `THPT, đọc hiểu. Cùng đoạn.\n\n${garden}\n\nWhy are there no fruit trees?`,
    ["The yard is small", "Students dislike fruit", "The fair banned trees", "March is too cold"],
    0,
    "because the yard is small.",
    "reading",
  ),
  choice(
    "exam-thpt-14",
    `THPT, đọc hiểu. Cùng đoạn.\n\n${garden}\n\nThe phrase "raised money" is closest in meaning to:`,
    ["collected money", "spent every coin", "hid the coins", "lost the coins"],
    0,
    "raised money ở đây là gây quỹ, gần với collected.",
    "reading",
  ),
  choice(
    "exam-thpt-15",
    `THPT, đọc hiểu. Cùng đoạn.\n\n${garden}\n\nWhich detail is NOT given?`,
    ["How many watering cans were bought", "When the garden opened", "What the students grow", "How the lettuce was used"],
    0,
    "Bài nói gây quỹ để mua bình tưới, không nói mua bao nhiêu cái.",
    "reading",
  ),
  ...thptFull,
  ...thptPracticeB,
  ...thptPracticeC,
  ...thptPracticeD,
  ...thptPracticeE,
  ...thptPracticeF,
  ...thptPracticeG,
  ...thptPracticeH,
  ...thptPracticeI,
  ...thptPracticeJ,
  ...thptPracticeK,
  ...thptPracticeL,
  ...thptPracticeM,
  ...thptPracticeN,
  ...thptPracticeO,
  ...thptPracticeP,
  ...thptPracticeQ,
  ...thptPracticeR,
  ...thptPracticeS,
  ...thptPracticeT,
  ...thptPracticeU,
  ...thptPracticeV,
  ...Object.values(thptPracticeWZ).flat(),
  ...Object.values(thptPracticeAAAD).flat(),
  ...Object.values(thptPracticeAEAH).flat(),
  ...Object.values(thptPracticeAIAW).flat(),
  ...Object.values(thptPracticeAXCD).flat(),
  ...Object.values(thptPracticeCEEF).flat(),
  ...Object.values(thptPracticeEGHH).flat(),
  ...Object.values(thptPracticeHIJD).flat(),
  ...Object.values(thptPracticeIKLR).flat(),
  ...ieltsListenFull,
  ...ieltsReadFull,
  ...ieltsProductive,
  ...toeicFull,
  ...[...simulationSets,...internationalSets,...advancedSets,...toeicEditions].flatMap(e=>e.activities),
];
