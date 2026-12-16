import { choice, fill, lesson, match, order, write } from "@/content/build";
import { wordsByTag } from "@/content/lexicon";
import type { Activity, Word } from "@/content/types";

type BankSpec = {
  id: string;
  tag: string;
  level: "B2" | "C1";
  title: string;
  titleVi: string;
  goal: string;
  grammarSlug: string;
  readingId: string;
  phase: "practice" | "research";
};

function buildPatternUnit(spec: BankSpec, bank: Word[]) {
  if (bank.length !== 24) throw new Error(`${spec.id}: expected 24 phrase entries, found ${bank.length}`);
  const select = (start: number, count: number) => Array.from({ length: count }, (_, offset) => bank[(start + offset) % bank.length]);
  const distractors = (word: Word, index: number) => {
    const chosen: string[] = [];
    for (let step = 1; step < bank.length && chosen.length < 3; step += 1) {
      const candidate = bank[(index + step * 7) % bank.length].word;
      if (candidate !== word.word && !chosen.includes(candidate)) chosen.push(candidate);
    }
    return [word.word, ...chosen];
  };
  const gapExample = (word: Word) => {
    const index = word.example.toLowerCase().indexOf(word.word.toLowerCase());
    if (index < 0) throw new Error(`${spec.id}: example does not contain phrase “${word.word}”`);
    return `${word.example.slice(0, index)}___${word.example.slice(index + word.word.length)}`;
  };
  const practice: Activity[] = select(0, 5).map((word, index) => choice(
    `${spec.id}-practice-${String(index + 1).padStart(2, "0")}`,
    index % 2 === 0
      ? `Chọn cụm phù hợp với nghĩa “${word.vi}”.`
      : `Hoàn thành câu bằng cụm đúng.\n\n${gapExample(word)}`,
    distractors(word, index), 0,
    `Cụm mục tiêu là “${word.word}”: ${word.vi}. Câu ví dụ được biên soạn riêng cho bài học.`,
    "vocab",
  ));
  practice.push(
    match(`${spec.id}-practice-06`, "Nối cụm từ với nghĩa tiếng Việt.", select(8, 4).map((word) => ({ left: word.word, right: word.vi })), "vocab"),
  );
  const checkpoints = [
    choice(`${spec.id}-checkpoint-01`, `Câu nào dùng đúng cụm “${bank[12].word}”?`, [bank[12].example, bank[12].example.replace(bank[12].word, bank[13].word), "The report was completed before any evidence was collected.", "The team ignored the result and changed every answer."], 0, `“${bank[12].word}” khớp nghĩa và ngữ pháp trong ngữ cảnh này.`, "vocab"),
    fill(`${spec.id}-checkpoint-02`, `Điền cụm còn thiếu: ${gapExample(bank[16])}`, [bank[16].word], `Câu gốc dùng cụm “${bank[16].word}”.`, "vocab"),
    choice(`${spec.id}-checkpoint-03`, `Cụm nào gần nghĩa nhất với “${bank[20].vi}”?`, distractors(bank[20], 20), 0, `“${bank[20].word}” là đáp án phù hợp.`, "vocab"),
    match(`${spec.id}-checkpoint-04`, "Nối mỗi cụm với phần giải nghĩa.", select(20, 4).map((word) => ({ left: word.word, right: word.vi })), "vocab"),
  ];

  return lesson({
    id: spec.id,
    track: "cefr",
    level: spec.level,
    title: spec.title,
    titleVi: spec.titleVi,
    goal: spec.goal,
    words: bank.map((word) => word.id),
    grammarSlug: spec.grammarSlug,
    readingId: spec.readingId,
    dialogue: spec.phase === "practice" ? [
      { speaker: "Tutor", line: "Keep the whole phrasal verb together in your notes. Some particles can move when the object is a noun.", vi: "Hãy ghi cả cụm động từ. Một số tiểu từ có thể đổi vị trí khi tân ngữ là danh từ." },
      { speaker: "Learner", line: "I will check the object pattern and then write a new example of my own.", vi: "Em sẽ kiểm tra vị trí tân ngữ rồi tự đặt ví dụ mới." },
      { speaker: "Tutor", line: "Good. A familiar meaning does not guarantee that two phrases have the same grammar.", vi: "Tốt. Cùng nghĩa gần nhau không có nghĩa là hai cụm dùng cùng ngữ pháp." },
    ] : [
      { speaker: "Editor", line: "Does this phrase make the evidence stronger than it really is?", vi: "Cụm này có làm bằng chứng nghe mạnh hơn thực tế không?" },
      { speaker: "Writer", line: "I will name the observation, its limit, and the conclusion it can support.", vi: "Tôi sẽ nêu quan sát, giới hạn và kết luận mà nó có thể hỗ trợ." },
      { speaker: "Editor", line: "Then choose a collocation that states the relationship precisely.", vi: "Vậy hãy chọn kết hợp từ diễn đạt chính xác mối quan hệ." },
    ],
    activities: [
      ...practice,
      order(`${spec.id}-practice-07`, "Sắp xếp thành câu đúng.", bank[22].example, `Giữ nguyên cụm trọng tâm “${bank[22].word}” trong câu.`, "vocab"),
      write(`${spec.id}-practice-08`, `Viết 60 từ về một dự án nhỏ; dùng ít nhất ba cụm trong bài, rồi gạch chân chúng.`, 60, `Chọn cụm theo chức năng câu; đừng ép cụm vào câu nếu quan hệ nghĩa không phù hợp.`),
    ],
    checkpoint: checkpoints,
  });
}

const b2Bank = wordsByTag("b2-phrasal-verbs-eg-hh");
const c1Bank = wordsByTag("c1-academic-collocations-eg-hh");

export const b2PhrasalVerbEGHHUnits = [
  buildPatternUnit({ id: "b2-phrasal-verbs-eg-hh-a", tag: "b2-phrasal-verbs-eg-hh", level: "B2", title: "Phrasal verbs for plans and follow-up", titleVi: "Cụm động từ cho kế hoạch và việc theo dõi", goal: "Nhận diện nghĩa theo ngữ cảnh, dùng cụm động từ trong trao đổi dự án và chú ý tân ngữ/tiểu từ.", grammarSlug: "b2-phrasal-verb-object-order", readingId: "read-b2-plans-and-follow-up-eg-hh", phase: "practice" }, b2Bank.slice(0, 24)),
  buildPatternUnit({ id: "b2-phrasal-verbs-eg-hh-b", tag: "b2-phrasal-verbs-eg-hh", level: "B2", title: "Phrasal verbs for change and decisions", titleVi: "Cụm động từ cho thay đổi và quyết định", goal: "Phân biệt cụm động từ gần nghĩa khi nói về thay đổi, đánh giá lựa chọn và xử lý trở ngại.", grammarSlug: "b2-phrasal-prepositional-verbs", readingId: "read-b2-change-and-decisions-eg-hh", phase: "practice" }, b2Bank.slice(24, 48)),
];

export const c1AcademicEGHHUnits = [
  buildPatternUnit({ id: "c1-academic-collocations-eg-hh-a", tag: "c1-academic-collocations-eg-hh", level: "C1", title: "Academic collocations for methods and evidence", titleVi: "Kết hợp từ học thuật về phương pháp và bằng chứng", goal: "Dùng kết hợp từ để mô tả phép đo, dữ liệu, giả thuyết và giới hạn suy luận.", grammarSlug: "c1-ellipsis", readingId: "read-c1-methods-and-evidence-eg-hh", phase: "research" }, c1Bank.slice(0, 24)),
  buildPatternUnit({ id: "c1-academic-collocations-eg-hh-b", tag: "c1-academic-collocations-eg-hh", level: "C1", title: "Academic collocations for claims and implications", titleVi: "Kết hợp từ học thuật về nhận định và hàm ý", goal: "Diễn đạt quan hệ giữa dữ liệu, nhận định, hàm ý và khuyến nghị với mức độ chắc chắn phù hợp.", grammarSlug: "c1-substitution-avoiding-repetition", readingId: "read-c1-claims-and-implications-eg-hh", phase: "research" }, c1Bank.slice(24, 48)),
];
