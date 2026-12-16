import { choice, fill, listen, speak, write } from "@/content/build";
import type { Activity } from "@/content/types";

const part1 = "Clerk: Good morning. You are booking a library card. The card name is Hale, H-A-L-E. The workshop is on Thursday. It starts at nine forty-five in room B12. The fee is fifteen dollars. Please bring two pencils and arrive fifteen minutes early. Your email should end with library.org. The card lasts one year. The desk is closed on Monday.";
const part2 = "Welcome to the town park talk. The main gate opens at seven. The lake path is two kilometres. Boats stop at five. Dogs must stay on a lead near the playground. The cafe serves soup, not ice cream, on weekdays. A free map is at the gate. The night market is only on Saturday. Lost bags go to the office by the lake. Please use the bins near the bridge.";
const part3 = "Tutor: Your report needs a clear question. Student: I want to count buses, not cars. Tutor: Good. Count only from seven to eight. Student: Should I include bicycles? Tutor: No. Check the numbers with two classmates. The draft is due on Friday. Use a table, not a long story. Bring the notebook to the tutorial at four. We will meet in room C3.";
const part4 = "Today's short lecture is about a school garden. The class planted lettuce because the yard is small. They water on Monday, Wednesday and Friday. Fruit trees were not planted. In June the lettuce became a salad at the school fair. The fair paid for watering cans. Visitors may look, but only the class may pick leaves. A notebook records each watering day. The garden is closed when the yard is icy.";

const tf = ["True", "False", "Not Given"];

function heard(id: string, prompt: string, say: string, options: string[], answer: number, explain: string) {
  return listen(id, prompt, say, options, answer, explain);
}

export const ieltsListenFull: Activity[] = [
  heard("exam-ielts40-1", "IELTS Listening part 1. Tên trên thẻ là gì?", part1, ["Hale", "Hail", "Hill", "Hall"], 0, "The card name is Hale."),
  heard("exam-ielts40-2", "IELTS Listening part 1. Workshop vào ngày nào?", part1, ["Thursday", "Tuesday", "Friday", "Monday"], 0, "on Thursday. Monday là ngày đóng quầy."),
  heard("exam-ielts40-3", "IELTS Listening part 1. Mấy giờ bắt đầu?", part1, ["9:45", "9:15", "8:45", "10:45"], 0, "nine forty-five là 9:45."),
  heard("exam-ielts40-4", "IELTS Listening part 1. Phòng nào?", part1, ["B12", "D12", "C3", "B20"], 0, "room B12. C3 thuộc phần 3."),
  heard("exam-ielts40-5", "IELTS Listening part 1. Phí là bao nhiêu?", part1, ["15 dollars", "50 dollars", "free", "12 dollars"], 0, "fifteen dollars."),
  heard("exam-ielts40-6", "IELTS Listening part 1. Cần mang gì?", part1, ["two pencils", "a mat", "a tent", "one pen"], 0, "bring two pencils."),
  heard("exam-ielts40-7", "IELTS Listening part 1. Đến sớm bao lâu?", part1, ["15 minutes", "50 minutes", "5 minutes", "at the end"], 0, "fifteen minutes early."),
  heard("exam-ielts40-8", "IELTS Listening part 1. Email kết thúc bằng gì?", part1, ["library.org", "school.com", "park.net", "class.edu"], 0, "end with library.org."),
  heard("exam-ielts40-9", "IELTS Listening part 1. Thẻ có hạn bao lâu?", part1, ["one year", "one month", "one week", "one day"], 0, "lasts one year."),
  heard("exam-ielts40-10", "IELTS Listening part 1. Quầy đóng ngày nào?", part1, ["Monday", "Thursday", "Saturday", "Friday"], 0, "closed on Monday."),
  heard("exam-ielts40-11", "IELTS Listening part 2. Cổng chính mở lúc mấy giờ?", part2, ["at seven", "at five", "at noon", "at nine"], 0, "opens at seven. five là giờ thuyền dừng."),
  heard("exam-ielts40-12", "IELTS Listening part 2. Đường quanh hồ dài bao nhiêu?", part2, ["two kilometres", "five kilometres", "one kilometre", "twelve kilometres"], 0, "two kilometres."),
  heard("exam-ielts40-13", "IELTS Listening part 2. Thuyền dừng lúc mấy giờ?", part2, ["at five", "at seven", "at four", "at eight"], 0, "Boats stop at five."),
  heard("exam-ielts40-14", "IELTS Listening part 2. Chó phải làm gì gần sân chơi?", part2, ["stay on a lead", "swim in the lake", "enter the cafe", "stay in a car"], 0, "stay on a lead."),
  heard("exam-ielts40-15", "IELTS Listening part 2. Quán bán gì vào ngày thường?", part2, ["soup", "ice cream", "boats", "maps"], 0, "serves soup, not ice cream, on weekdays."),
  heard("exam-ielts40-16", "IELTS Listening part 2. Bản đồ miễn phí ở đâu?", part2, ["at the gate", "on the boat", "in room B12", "at the school"], 0, "A free map is at the gate."),
  heard("exam-ielts40-17", "IELTS Listening part 2. Chợ đêm vào ngày nào?", part2, ["Saturday", "Monday", "Friday", "every weekday"], 0, "only on Saturday."),
  heard("exam-ielts40-18", "IELTS Listening part 2. Túi thất lạc được đưa đến đâu?", part2, ["the office by the lake", "the bridge", "the playground", "the bus stop"], 0, "the office by the lake."),
  heard("exam-ielts40-19", "IELTS Listening part 2. Thùng rác ở đâu?", part2, ["near the bridge", "on the boats", "in room C3", "at the school fair"], 0, "bins near the bridge."),
  heard("exam-ielts40-20", "IELTS Listening part 2. Điều nào đúng về kem?", part2, ["It is not served on weekdays.", "It is free at the gate.", "It is sold on every boat.", "It is the only food."], 0, "soup, not ice cream, on weekdays."),
  heard("exam-ielts40-21", "IELTS Listening part 3. Báo cáo đếm cái gì?", part3, ["buses", "cars", "books", "trees"], 0, "count buses, not cars."),
  heard("exam-ielts40-22", "IELTS Listening part 3. Đếm trong khung giờ nào?", part3, ["from seven to eight", "from four to five", "all day", "only at noon"], 0, "from seven to eight."),
  heard("exam-ielts40-23", "IELTS Listening part 3. Xe đạp có được tính không?", part3, ["No", "Yes", "Only on Friday", "Only full buses"], 0, "Tutor: No."),
  heard("exam-ielts40-24", "IELTS Listening part 3. Cần kiểm tra số với ai?", part3, ["two classmates", "the bus company", "the whole school", "one teacher only"], 0, "two classmates."),
  heard("exam-ielts40-25", "IELTS Listening part 3. Bản nháp hạn ngày nào?", part3, ["Friday", "Monday", "Saturday", "Sunday"], 0, "due on Friday."),
  heard("exam-ielts40-26", "IELTS Listening part 3. Nên trình bày bằng gì?", part3, ["a table", "a long story", "a map of the park", "a photo"], 0, "Use a table, not a long story."),
  heard("exam-ielts40-27", "IELTS Listening part 3. Buổi hướng dẫn lúc mấy giờ?", part3, ["at four", "at seven", "at nine forty-five", "at noon"], 0, "tutorial at four."),
  heard("exam-ielts40-28", "IELTS Listening part 3. Phòng hướng dẫn là phòng nào?", part3, ["C3", "B12", "the gate", "the lake office"], 0, "room C3."),
  heard("exam-ielts40-29", "IELTS Listening part 3. Cần mang gì đến buổi hướng dẫn?", part3, ["the notebook", "two pencils", "a boat ticket", "a tent"], 0, "Bring the notebook."),
  heard("exam-ielts40-30", "IELTS Listening part 3. Câu hỏi của báo cáo cần thế nào?", part3, ["clear", "hidden", "only about cars", "written as a poem"], 0, "needs a clear question."),
  heard("exam-ielts40-31", "IELTS Listening part 4. Vì sao trồng rau diếp?", part4, ["The yard is small.", "The class dislikes salad.", "Fruit trees were cheaper.", "The fair asked for trees."], 0, "because the yard is small."),
  heard("exam-ielts40-32", "IELTS Listening part 4. Tưới vào những ngày nào?", part4, ["Monday, Wednesday and Friday", "Every morning", "Only in June", "Saturday only"], 0, "Monday, Wednesday and Friday."),
  heard("exam-ielts40-33", "IELTS Listening part 4. Cây ăn quả thì sao?", part4, ["They were not planted.", "They filled the yard.", "They were sold in June.", "Visitors planted them."], 0, "Fruit trees were not planted."),
  heard("exam-ielts40-34", "IELTS Listening part 4. Rau diếp được dùng làm gì vào tháng Sáu?", part4, ["a salad at the fair", "food for the boats", "a gift for visitors to pick", "a map"], 0, "a salad at the school fair."),
  heard("exam-ielts40-35", "IELTS Listening part 4. Hội chợ trả tiền cho cái gì?", part4, ["watering cans", "a new bus", "room C3", "the lake cafe"], 0, "paid for watering cans."),
  heard("exam-ielts40-36", "IELTS Listening part 4. Ai được hái lá?", part4, ["only the class", "every visitor", "the bus company", "the cafe"], 0, "only the class may pick leaves."),
  heard("exam-ielts40-37", "IELTS Listening part 4. Sổ ghi điều gì?", part4, ["each watering day", "every bus", "lost bags", "the fee"], 0, "records each watering day."),
  heard("exam-ielts40-38", "IELTS Listening part 4. Vườn đóng khi nào?", part4, ["when the yard is icy", "every Monday", "when the fair ends", "at four"], 0, "closed when the yard is icy."),
  heard("exam-ielts40-39", "IELTS Listening part 4. Khách được làm gì?", part4, ["look at the garden", "pick the leaves", "water on Sunday", "plant fruit trees"], 0, "Visitors may look."),
  heard("exam-ielts40-40", "IELTS Listening part 4. Bài giảng nói về chủ đề nào?", part4, ["a school garden", "a night market", "a library card", "a bus company"], 0, "a school garden."),
];

const library = "The town library lends books for three weeks. Students may renew a loan once online. The reading room is quiet after six, but the cafe stays open until eight. Visitors may read in the room. Only members may take books home. The text does not give the price of a card.";
const buses = "A class counted buses at the school stop. Twelve buses came between seven and eight. Eight were full. The company will try one extra bus in April for students who live far away. Cars and bicycles were not counted.";
const fair = "The school fair used lettuce from the class garden. The salad was free for students and cost one dollar for visitors. The money paid for watering cans. No fruit was sold. The fair notice did not name the winner of any prize.";

export const ieltsReadFull: Activity[] = [
  choice("exam-ielts-read-1", `IELTS Reading. True / False / Not Given.\n\n${library}\n\nStudents may renew a loan once online.`, tf, 0, "True. renew once online.", "reading"),
  choice("exam-ielts-read-2", `Cùng đoạn thư viện.\n\nBooks can be kept for three months.`, tf, 1, "False. three weeks.", "reading"),
  choice("exam-ielts-read-3", `Cùng đoạn thư viện.\n\nA library card costs ten dollars.`, tf, 2, "Not Given. Không có giá.", "reading"),
  choice("exam-ielts-read-4", `Cùng đoạn thư viện. Ý nào đúng?`, ["Only members may take books home.", "Visitors may take books home.", "The cafe closes at six."], 0, "Only members may take books home.", "reading"),
  choice("exam-ielts-read-5", "IELTS Reading, nối heading cho đoạn thư viện. Heading nào bao cả đoạn?", ["How lending works", "A history of printing", "Bus fares in town"], 0, "Đoạn nói hạn mượn, gia hạn và ai được mang sách về.", "reading"),
  fill("exam-ielts-read-6", "IELTS Reading, điền một từ.\n\nA loan lasts three ___.", ["weeks"], "three weeks.", "reading"),
  fill("exam-ielts-read-7", "IELTS Reading, tóm tắt.\n\nThe cafe stays open until ___.", ["eight"], "until eight.", "reading"),
  choice("exam-ielts-read-8", `IELTS Reading.\n\n${buses}\n\nHow many buses were full?`, ["Eight", "Twelve", "Twenty"], 0, "Eight were full.", "reading"),
  choice("exam-ielts-read-9", `Cùng đoạn xe buýt.\n\nThe extra bus is for students who live far away.`, tf, 0, "True.", "reading"),
  choice("exam-ielts-read-10", `Cùng đoạn xe buýt.\n\nThe class counted every car.`, tf, 1, "False. Cars were not counted.", "reading"),
  choice("exam-ielts-read-11", "Heading cho đoạn xe buýt?", ["A count at the school stop", "How to drive a bus", "A garden in June"], 0, "Đoạn là một lần đếm xe ở điểm trường.", "reading"),
  fill("exam-ielts-read-12", "Điền một từ. The trial starts in ___.", ["April"], "in April.", "reading"),
  choice("exam-ielts-read-13", `IELTS Reading.\n\n${fair}\n\nVisitors paid one dollar for the salad.`, tf, 0, "True.", "reading"),
  choice("exam-ielts-read-14", `Cùng đoạn hội chợ.\n\nThe notice names a prize winner.`, tf, 1, "False. did not name the winner.", "reading"),
  choice("exam-ielts-read-15", `Cùng đoạn hội chợ.\n\nThe lettuce came from a supermarket.`, tf, 2, "Not Given. Bài nói vườn lớp, không nói siêu thị.", "reading"),
  choice("exam-ielts-read-16", "Heading cho đoạn hội chợ?", ["Food from the class garden", "A new computer room", "Rules for boats"], 0, "Đoạn nói salad từ vườn lớp.", "reading"),
  fill("exam-ielts-read-17", "Tóm tắt. The money paid for watering ___.", ["cans"], "watering cans.", "reading"),
  choice("exam-ielts-read-18", `Cùng đoạn hội chợ. Điều nào đúng?`, ["No fruit was sold.", "Fruit was the main dish.", "Students paid one dollar."], 0, "No fruit was sold. Salad was free for students.", "reading"),
];

export const ieltsProductive: Activity[] = [
  write("exam-ielts-w150", "IELTS Writing Task 1. Biểu đồ: số xe buýt đầy tăng từ 4 lúc 7:00 lên 8 lúc 7:40, rồi xuống 3 lúc 8:00. Viết ít nhất 150 từ, có một câu overall. App chỉ đếm số từ, không chấm band.", 150, "Nêu tăng rồi giảm. Không có điểm band."),
  write("exam-ielts-w250", "IELTS Writing Task 2. Some students think a school garden is worth the time. Others think the time should go to reading. Thảo luận cả hai phía và nêu ý của bạn. Ít nhất 250 từ. App chỉ đếm số từ, không chấm band.", 250, "Hai phía và một ý riêng. Không có điểm band."),
  speak("exam-ielts-s1", "IELTS Speaking part 1. Trả lời và thêm một lý do.", "I prefer mornings because the street is quiet.", "So từng từ với câu mẫu. Không chấm từng âm."),
  speak("exam-ielts-s2", "IELTS Speaking part 2. Nói về một nơi bạn học tốt, có nơi, lý do và một chi tiết thời gian.", "I study well in the library because it is quiet and I can stay for an hour.", "So từng từ. Không có giám khảo."),
  speak("exam-ielts-s3", "IELTS Speaking part 3. Nói về một thói quen của nhiều người, có hai vế.", "Some people work better at night because the house is quiet, but they may sleep less.", "So từng từ. Không quy band."),
];
