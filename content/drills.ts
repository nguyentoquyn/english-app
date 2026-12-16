import { waveDrills } from "@/content/wave-drills";
import type { Activity } from "@/content/types";

export const drillActivities: Activity[] = [
  {
    id: "fix-be-1",
    type: "fix",
    skill: "grammar",
    prompt: "Sửa câu sai.",
    wrong: "She are a student.",
    answer: "She is a student.",
    explain: "She đi với is.",
  },
  {
    id: "fix-there-1",
    type: "fix",
    skill: "grammar",
    prompt: "Sửa câu sai.",
    wrong: "There are a book on the table.",
    answer: "There is a book on the table.",
    explain: "A book là số ít, dùng there is.",
  },
  {
    id: "fix-past-1",
    type: "fix",
    skill: "grammar",
    prompt: "Sửa câu sai.",
    wrong: "Yesterday I go to the market.",
    answer: "Yesterday I went to the market.",
    explain: "Yesterday kéo động từ về quá khứ: go → went.",
  },
  {
    id: "fix-should-1",
    type: "fix",
    skill: "grammar",
    prompt: "Sửa câu sai.",
    wrong: "You should to rest.",
    answer: "You should rest.",
    explain: "Should đi với động từ nguyên mẫu, không thêm to.",
  },
  {
    id: "bool-morning",
    type: "bool",
    skill: "vocab",
    prompt: "Đúng hay sai: Good morning dùng vào buổi sáng.",
    answer: true,
    explain: "Morning là buổi sáng. Buổi tối dùng good evening.",
  },
  {
    id: "bool-kitchen",
    type: "bool",
    skill: "vocab",
    prompt: "Đúng hay sai: Kitchen nghĩa là phòng tắm.",
    answer: false,
    explain: "Kitchen là nhà bếp. Phòng tắm là bathroom.",
  },
  {
    id: "bool-rice",
    type: "bool",
    skill: "grammar",
    prompt: "Đúng hay sai: I would like a rice. là câu gọi món đúng.",
    answer: false,
    explain: "Rice ở nghĩa cơm không dùng a. Nói some rice.",
  },
  {
    id: "sort-greet",
    type: "sort",
    skill: "speaking",
    prompt: "Sắp xếp đoạn hội thoại.",
    lines: ["Good morning. My name is Lan.", "Hi, Lan. I am Minh.", "Nice to meet you too."],
    explain: "Chào và xưng tên trước, đáp lại lời gặp sau.",
  },
  {
    id: "sort-cafe",
    type: "sort",
    skill: "listening",
    prompt: "Sắp xếp đoạn gọi món.",
    lines: ["Can I see the menu, please?", "Would you like some tea?", "I would like some rice and water."],
    explain: "Xin thực đơn, người phục vụ mời, rồi mình gọi món.",
  },
  ...waveDrills,
];

const drillGrammar: Record<string, string> = {
  "fix-be-1": "a1-be",
  "fix-there-1": "a1-there",
  "fix-past-1": "a2-past",
  "fix-should-1": "a2-should",
};

export function drillsFor(slug: string) {
  return drillActivities.filter((activity) => drillGrammar[activity.id] === slug);
}
