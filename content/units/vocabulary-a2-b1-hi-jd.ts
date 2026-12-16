import { choice, fill, lesson, match, order, write } from "@/content/build";
import { wordsByTag } from "@/content/lexicon";
import type { Activity, Word } from "@/content/types";

type UnitSpec = {
  id: string;
  tag: string;
  level: "A2" | "B1";
  title: string;
  titleVi: string;
  goal: string;
  grammarSlug: string;
  readingId: string;
  setting: string;
};

function buildPhraseUnit(spec: UnitSpec, bank: Word[]) {
  if (bank.length !== 24) throw new Error(`${spec.id}: expected 24 phrases, found ${bank.length}`);
  const select = (start: number, count: number) => Array.from({ length: count }, (_, offset) => bank[(start + offset) % bank.length]);
  const distractors = (word: Word, index: number) => {
    const options = [word.word];
    for (let step = 1; options.length < 4; step += 1) {
      const candidate = bank[(index + step * 5) % bank.length].word;
      if (!options.includes(candidate)) options.push(candidate);
    }
    return options;
  };
  const gapExample = (word: Word) => {
    const index = word.example.toLowerCase().indexOf(word.word.toLowerCase());
    if (index < 0) throw new Error(`${spec.id}: example does not contain phrase “${word.word}”`);
    return `${word.example.slice(0, index)}___${word.example.slice(index + word.word.length)}`;
  };
  const practice: Activity[] = [
    ...select(0, 4).map((word, index) => choice(
      `${spec.id}-practice-${String(index + 1).padStart(2, "0")}`,
      index % 2 === 0
        ? `Chọn cụm từ khớp với nghĩa “${word.vi}”.`
        : `Chọn cụm hoàn thành câu.

${gapExample(word)}`,
      distractors(word, index), 0,
      `Cụm mục tiêu là “${word.word}”: ${word.vi}. Câu ví dụ được viết riêng cho bài học.`, "vocab",
    )),
    match(`${spec.id}-practice-05`, "Nối mỗi cụm với nghĩa tiếng Việt.", select(7, 4).map((word) => ({ left: word.word, right: word.vi })), "vocab"),
    choice(`${spec.id}-practice-06`, `Chọn câu dùng đúng cụm “${bank[11].word}”.`, [bank[11].example, bank[11].example.replace(bank[11].word, bank[12].word), "The meeting ended before anyone checked the room.", "The map was clear, although nobody could find the entrance."], 0, `Câu ví dụ thể hiện đúng nghĩa “${bank[11].vi}”.`, "vocab"),
    order(`${spec.id}-practice-07`, "Sắp xếp thành câu đúng.", bank[22].example, `Giữ nguyên cụm “${bank[22].word}” trong câu.`, "vocab"),
    write(`${spec.id}-practice-08`, `Viết 50 từ về ${spec.setting}; dùng ít nhất ba cụm mới rồi gạch chân chúng.`, 50, "Dùng mỗi cụm trong đúng ngữ cảnh; có thể nghe TTS để luyện phát âm."),
  ];
  const checkpoint = [
    choice(`${spec.id}-checkpoint-01`, `Cụm nào diễn đạt “${bank[15].vi}”?`, distractors(bank[15], 15), 0, `“${bank[15].word}” phù hợp với nghĩa được hỏi.`, "vocab"),
    fill(`${spec.id}-checkpoint-02`, `Điền cụm còn thiếu: ${gapExample(bank[18])}`, [bank[18].word], `Câu gốc dùng cụm “${bank[18].word}”.`, "vocab"),
    match(`${spec.id}-checkpoint-03`, "Nối cụm với lời giải nghĩa.", select(19, 4).map((word) => ({ left: word.word, right: word.vi })), "vocab"),
    choice(`${spec.id}-checkpoint-04`, `Chọn câu phù hợp với nghĩa “${bank[7].vi}”.`, [bank[7].example, bank[7].example.replace(bank[7].word, bank[8].word), "The team removed all the signs before the trial began.", "No one had checked whether the room was open."], 0, `“${bank[7].word}” được dùng đúng theo nghĩa tiếng Việt.`, "vocab"),
  ];
  return lesson({
    id: spec.id, track: "cefr", level: spec.level, title: spec.title, titleVi: spec.titleVi,
    goal: spec.goal, words: bank.map((word) => word.id), grammarSlug: spec.grammarSlug, readingId: spec.readingId,
    dialogue: [
      { speaker: "Tutor", line: `Choose a phrase that fits the situation at ${spec.setting}.`, vi: `Hãy chọn cụm phù hợp với tình huống tại ${spec.setting}.` },
      { speaker: "Learner", line: "I will check both the meaning and the grammar around it.", vi: "Em sẽ kiểm tra cả nghĩa lẫn cấu trúc ngữ pháp xung quanh." },
      { speaker: "Tutor", line: "Then write a new sentence so you can use it again later.", vi: "Sau đó hãy tự viết câu mới để dùng lại cụm từ." },
    ],
    activities: practice, checkpoint,
  });
}

export const a2B1HiJdUnits = [
  buildPhraseUnit({ id: "a2-shopping-services-hi-jd", tag: "a2-shopping-services-hi-jd", level: "A2", title: "Shopping and everyday services", titleVi: "Mua sắm và dịch vụ hằng ngày", goal: "Dùng cụm từ để hỏi thông tin, đặt lịch, thanh toán và xử lý việc thường ngày.", grammarSlug: "a2-articles-specific-reference-hi-jd", readingId: "read-a2-service-desk-hi-jd", setting: "a local market and service desk" }, wordsByTag("a2-shopping-services-hi-jd")),
  buildPhraseUnit({ id: "a2-travel-routes-hi-jd", tag: "a2-travel-routes-hi-jd", level: "A2", title: "Travel, routes and accommodation", titleVi: "Du lịch, tuyến đường và chỗ ở", goal: "Hiểu hướng dẫn đi lại, mua vé, tìm điểm dừng và trao đổi khi lưu trú.", grammarSlug: "a2-prepositions-place-time-hi-jd", readingId: "read-a2-bus-route-hi-jd", setting: "a station, bus route and hotel" }, wordsByTag("a2-travel-routes-hi-jd")),
  buildPhraseUnit({ id: "a2-health-routines-hi-jd", tag: "a2-health-routines-hi-jd", level: "A2", title: "Health and daily routines", titleVi: "Sức khỏe và nếp sinh hoạt", goal: "Dùng cụm từ phổ biến để nói về nghỉ ngơi, chăm sóc thường ngày và trao đổi tại cơ sở y tế.", grammarSlug: "a2-count-uncount-quantifiers-hi-jd", readingId: "read-a2-walking-club-hi-jd", setting: "a neighbourhood health centre" }, wordsByTag("a2-health-routines-hi-jd")),
  buildPhraseUnit({ id: "b1-study-work-hi-jd", tag: "b1-study-work-hi-jd", level: "B1", title: "Study and workplace collocations", titleVi: "Cụm từ về học tập và công việc", goal: "Kết hợp động từ và danh từ khi lập kế hoạch, cộng tác, học tập và hoàn thành nhiệm vụ.", grammarSlug: "b1-defining-relative-clauses-hi-jd", readingId: "read-b1-survey-study-hi-jd", setting: "a class project and study centre" }, wordsByTag("b1-study-work-hi-jd")),
  buildPhraseUnit({ id: "b1-community-environment-hi-jd", tag: "b1-community-environment-hi-jd", level: "B1", title: "Community and environmental action", titleVi: "Hoạt động cộng đồng và môi trường", goal: "Dùng cụm từ mô tả hoạt động địa phương, theo dõi thay đổi và bảo vệ môi trường sống.", grammarSlug: "b1-passive-process-hi-jd", readingId: "read-b1-rain-garden-hi-jd", setting: "a community garden and local environment project" }, wordsByTag("b1-community-environment-hi-jd")),
  buildPhraseUnit({ id: "b1-opinions-decisions-hi-jd", tag: "b1-opinions-decisions-hi-jd", level: "B1", title: "Opinions, evidence and decisions", titleVi: "Ý kiến, bằng chứng và quyết định", goal: "Nêu quan điểm, cân nhắc bằng chứng và thảo luận lựa chọn bằng cụm từ thông dụng ở mức trung cấp.", grammarSlug: "b1-conditionals-unless-hi-jd", readingId: "read-b1-community-meeting-hi-jd", setting: "a community planning meeting" }, wordsByTag("b1-opinions-decisions-hi-jd")),
];
