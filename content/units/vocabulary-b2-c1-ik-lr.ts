import { choice, fill, lesson, match, order, write } from "@/content/build";
import { wordsByTag } from "@/content/lexicon";
import type { Activity, Word } from "@/content/types";

type UnitSpec = {
  id: string; tag: string; level: "B2" | "C1"; title: string; titleVi: string; goal: string;
  grammarSlug: string; readingId: string; setting: string;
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
      index % 2 === 0 ? `Choose the phrase that means “${word.vi}”.` : `Complete the sentence with a phrase.

${gapExample(word)}`,
      distractors(word, index), 0, `The target phrase is “${word.word}”: ${word.vi}. This original example supplies the context.`, "vocab",
    )),
    match(`${spec.id}-practice-05`, "Match each phrase with its Vietnamese meaning.", select(7, 4).map((word) => ({ left: word.word, right: word.vi })), "vocab"),
    choice(`${spec.id}-practice-06`, `Choose the sentence that uses “${bank[11].word}” correctly.`, [bank[11].example, bank[11].example.replace(bank[11].word, bank[12].word), "The team removed the sign before checking the new route.", "The meeting ended without recording the agreed action."], 0, `The example shows the meaning “${bank[11].vi}”.`, "vocab"),
    order(`${spec.id}-practice-07`, "Arrange the words to make a correct sentence.", bank[22].example, `Keep the phrase “${bank[22].word}” together.`, "vocab"),
    write(`${spec.id}-practice-08`, `Write at least 70 words about ${spec.setting}; use three new phrases in context.`, 70, "Check the meaning and grammar around each phrase; use TTS to hear the examples."),
  ];
  const checkpoint = [
    choice(`${spec.id}-checkpoint-01`, `Which phrase means “${bank[15].vi}”?`, distractors(bank[15], 15), 0, `“${bank[15].word}” matches the meaning in the prompt.`, "vocab"),
    fill(`${spec.id}-checkpoint-02`, `Complete the phrase in context: ${gapExample(bank[18])}`, [bank[18].word], `The original sentence uses “${bank[18].word}”.`, "vocab"),
    match(`${spec.id}-checkpoint-03`, "Match each phrase to its explanation.", select(19, 4).map((word) => ({ left: word.word, right: word.vi })), "vocab"),
    choice(`${spec.id}-checkpoint-04`, `Choose the sentence that fits “${bank[7].vi}”.`, [bank[7].example, bank[7].example.replace(bank[7].word, bank[8].word), "The office closed before anyone reviewed the request.", "The guide lists a date but gives no location."], 0, `“${bank[7].word}” is used in its intended meaning.`, "vocab"),
  ];
  return lesson({
    id: spec.id, track: "cefr", level: spec.level, title: spec.title, titleVi: spec.titleVi,
    goal: spec.goal, words: bank.map((word) => word.id), grammarSlug: spec.grammarSlug, readingId: spec.readingId,
    dialogue: [
      { speaker: "Tutor", line: `Choose a phrase that fits a situation involving ${spec.setting}.`, vi: `Hãy chọn cụm từ hợp với tình huống về ${spec.setting}.` },
      { speaker: "Learner", line: "I will check the phrase as a whole and use the surrounding grammar.", vi: "Em sẽ xét cả cụm và ngữ pháp xung quanh." },
      { speaker: "Tutor", line: "Then write an original example so you can use it again.", vi: "Sau đó hãy tự viết ví dụ để dùng lại cụm từ." },
    ],
    activities: practice, checkpoint,
  });
}

const specs: UnitSpec[] = [
  { id: "b2-project-work-ik-lr", tag: "b2-project-work-ik-lr", level: "B2", title: "Project work and collaboration", titleVi: "Công việc dự án và phối hợp", goal: "Dùng cụm từ về phân công, tiến độ, phản hồi và ngân sách trong tình huống dự án.", grammarSlug: "b2-object-infinitive-ik-lr", readingId: "read-b2-project-pilot-ik-lr", setting: "a cross-team project" },
  { id: "b2-research-study-ik-lr", tag: "b2-research-study-ik-lr", level: "B2", title: "Research methods and study", titleVi: "Phương pháp nghiên cứu và học tập", goal: "Mô tả cách đặt câu hỏi, thu thập dữ liệu, so sánh kết quả và nêu giới hạn.", grammarSlug: "b2-gerund-infinitive-meaning-ik-lr", readingId: "read-b2-study-survey-ik-lr", setting: "a small class research exercise" },
  { id: "b2-services-decisions-ik-lr", tag: "b2-services-decisions-ik-lr", level: "B2", title: "Services and consumer decisions", titleVi: "Dịch vụ và quyết định tiêu dùng", goal: "Trao đổi về lựa chọn, đặt chỗ, chi phí, phản hồi và yêu cầu dịch vụ.", grammarSlug: "b2-verbs-prepositions-ik-lr", readingId: "read-b2-repair-service-ik-lr", setting: "a repair and booking service" },
  { id: "b2-communication-argument-ik-lr", tag: "b2-communication-argument-ik-lr", level: "B2", title: "Communication and argument", titleVi: "Giao tiếp và lập luận", goal: "Trình bày, củng cố và làm rõ quan điểm trong trao đổi công việc và cộng đồng.", grammarSlug: "b2-preference-structures-ik-lr", readingId: "read-b2-public-discussion-ik-lr", setting: "a local planning discussion" },
  { id: "c1-evidence-evaluation-ik-lr", tag: "c1-evidence-evaluation-ik-lr", level: "C1", title: "Evidence and evaluation", titleVi: "Bằng chứng và đánh giá", goal: "Đánh giá chất lượng bằng chứng, mức độ suy luận và giới hạn của kết quả.", grammarSlug: "c1-participle-clauses-ik-lr", readingId: "read-c1-evidence-audit-ik-lr", setting: "an independent evidence review" },
  { id: "c1-governance-systems-ik-lr", tag: "c1-governance-systems-ik-lr", level: "C1", title: "Governance and public systems", titleVi: "Quản trị và hệ thống công", goal: "Diễn đạt quy trình, giám sát, trách nhiệm và cân bằng lợi ích trong chính sách.", grammarSlug: "c1-reporting-verb-patterns-ik-lr", readingId: "read-c1-service-charter-ik-lr", setting: "a review of a public service" },
  { id: "c1-risk-adaptation-ik-lr", tag: "c1-risk-adaptation-ik-lr", level: "C1", title: "Risk and adaptation", titleVi: "Rủi ro và khả năng thích ứng", goal: "Nói về phụ thuộc hệ thống, kịch bản, gián đoạn và các biện pháp giảm rủi ro.", grammarSlug: "c1-inverted-conditionals-ik-lr", readingId: "read-c1-resilience-plan-ik-lr", setting: "a continuity and recovery plan" },
  { id: "c1-argument-qualification-ik-lr", tag: "c1-argument-qualification-ik-lr", level: "C1", title: "Argument and qualification", titleVi: "Lập luận và giới hạn nhận định", goal: "Xây dựng luận điểm chặt chẽ, thừa nhận giới hạn và diễn đạt kết luận có điều kiện.", grammarSlug: "c1-academic-hedging-ik-lr", readingId: "read-c1-evaluation-note-ik-lr", setting: "a qualified analytical report" },
];

export const b2C1IkLrUnits = specs.map((spec) => buildPhraseUnit(spec, wordsByTag(spec.tag)));
