import { choice, fill, listen, order } from "@/content/build";
import type { Activity, Level } from "@/content/types";

export const placement: Activity[] = [
  choice("pl-1", "Hello. Nice to ___ you.", ["meet", "meeting", "met you yesterday"], 0, "Nice to meet you.", "vocab"),
  choice("pl-2", "She ___ a student.", ["is", "are", "am"], 0, "She đi với is.", "grammar"),
  fill("pl-3", "I ___ from Hue.", ["am"], "I đi với am.", "grammar"),
  choice("pl-4", "The key is ___ the table.", ["on", "for", "because"], 0, "On the table.", "grammar"),
  listen("pl-5", "Nghe và chọn.", "I would like some water.", ["Tôi muốn nước.", "Tôi muốn ngủ.", "Tôi muốn một cái vé."], 0, "Some water."),
  choice("pl-6", "Yesterday I ___ at home.", ["stay", "stayed", "staying"], 1, "Yesterday cần quá khứ.", "grammar"),
  order("pl-7", "Sắp xếp.", "Can I try this shirt?", "Can I + động từ.", "grammar"),
  choice("pl-8", "This bag is ___ than that one.", ["cheap", "cheaper", "cheapest than"], 1, "So sánh hơn: cheaper.", "grammar"),
  fill("pl-9", "You should ___ at home.", ["rest"], "Should + nguyên mẫu.", "grammar"),
  choice("pl-10", "Have you ever ___ to Hoi An?", ["been", "went", "go"], 0, "Have you been to.", "grammar"),
  listen("pl-11", "Nghe.", "Turn left at the corner.", ["Rẽ trái ở góc phố.", "Đi thẳng ra biển.", "Nhà đóng cửa."], 0, "Corner."),
  choice("pl-12", "I stayed home ___ I was tired.", ["because", "so", "despite it"], 0, "Because + lý do.", "grammar"),
  choice("pl-13", "You don't have to wear a tie. Nghĩa là?", ["Cấm đeo cà vạt.", "Không bắt buộc.", "Phải đeo ngay."], 1, "Don't have to = không cần.", "grammar"),
  fill("pl-14", "If it ___, we will stay home.", ["rains"], "Mệnh đề if dùng hiện tại.", "grammar"),
  choice("pl-15", "There is too ___ plastic.", ["many", "much", "several many"], 1, "Plastic không đếm được.", "grammar"),
  order("pl-16", "Sắp xếp.", "She said she was tired.", "Tường thuật lùi thì.", "grammar"),
  choice("pl-17", "Despite ___ , we left.", ["the rain", "it rained", "although rain"], 0, "Despite + danh từ.", "grammar"),
  choice("pl-18", "If I ___ you, I would ask.", ["am", "were", "will be"], 1, "If I were you.", "grammar"),
  fill("pl-19", "The main ___ is noise.", ["issue"], "Issue là vấn đề.", "vocab"),
  choice("pl-20", "Email gửi người lạ nên mở bằng?", ["Hey, send it.", "I am writing to request the file."], 1, "Câu hai trang trọng hơn.", "writing"),
  choice("pl-21", "Đoạn: The library opens at 8 on weekdays and at 10 on Sunday.\n\nThe library opens at 8 every day.", ["True", "False", "Not Given"], 1, "Chủ nhật không phải 8 giờ.", "reading"),
  choice("pl-22", "Câu dè dặt hơn?", ["This is the only cause.", "This is a plausible cause."], 1, "Plausible không khóa mọi cách hiểu.", "grammar"),
  order("pl-23", "Sắp xếp.", "Rarely do we leave this late.", "Đảo ngữ: do đứng trước chủ ngữ.", "grammar"),
  choice("pl-24", "The decision to wait saved time. Đây là?", ["danh từ hóa gọn", "một câu thiếu động từ"], 0, "Decision là danh từ, saved là động từ chính.", "grammar"),
];

export function levelFromScore(correct: number): Level {
  if (correct <= 6) return "A1";
  if (correct <= 11) return "A2";
  if (correct <= 16) return "B1";
  if (correct <= 20) return "B2";
  return "C1";
}
