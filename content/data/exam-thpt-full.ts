import { choice } from "@/content/build";
import type { Activity } from "@/content/types";

const garden = "The school garden opened in March. Students water it after the last lesson on Monday, Wednesday and Friday. They grow lettuce and herbs, not fruit trees, because the yard is small. Last June the class used the lettuce in a salad at the school fair. The fair raised money for new watering cans. The text does not say how many cans were bought. Visitors may look at the garden, but only the class may pick the leaves.";

const route = "Lan's class counted the buses that stop outside the school. From 7 a.m. to 8 a.m. they saw twelve buses. Eight of them were full, so some students waited for the next one. The school asked the bus company for one extra bus at 7:20. The company agreed to try that bus for one month, starting in April. Students who live far from school may get on it first. The count did not include cars or bicycles. Lan wrote the numbers in a notebook and checked them with two classmates before the report was sent.";

function q(id: string, prompt: string, options: string[], answer: number, explain: string): Activity {
  return choice(id, prompt, options, answer, explain, "reading");
}

export const thptFull: Activity[] = [
  q("exam-thpt40-1", "THPT, điền thông báo.\n\nThe reading week starts ___ Monday.", ["on", "in", "at", "by"], 0, "on đi với thứ: on Monday."),
  q("exam-thpt40-2", "THPT, điền thông báo.\n\nStudents ___ borrow two books from the library.", ["may", "may to", "maying", "mays"], 0, "may đi với động từ nguyên mẫu, không thêm to."),
  q("exam-thpt40-3", "THPT, điền thông báo.\n\nThe closing talk is ___ room 12.", ["in", "on", "at", "by"], 0, "in room 12 là ở trong phòng 12."),
  q("exam-thpt40-4", "THPT, điền thông báo.\n\nThe talk begins ___ 4 p.m.", ["at", "on", "in", "to"], 0, "at đi với giờ."),
  q("exam-thpt40-5", "THPT, điền thông báo.\n\nPlease ___ a notebook.", ["bring", "bringing", "brought", "brings"], 0, "Please đi với động từ nguyên mẫu."),
  q("exam-thpt40-6", "THPT, điền thông báo.\n\nSnacks are ___ allowed in the hall.", ["not", "no", "none", "never"], 0, "are not allowed. no không đứng ngay trước allowed."),
  q("exam-thpt40-7", "THPT, điền tờ rơi.\n\nThe clean-up starts ___ 8 a.m.", ["at", "on", "in", "to"], 0, "at 8 a.m."),
  q("exam-thpt40-8", "THPT, điền tờ rơi.\n\nJoin us ___ Sunday morning.", ["on", "at", "in", "by"], 0, "on Sunday morning."),
  q("exam-thpt40-9", "THPT, điền tờ rơi.\n\nVolunteers should ___ a pair of gloves.", ["bring", "bringing", "brought", "to bring"], 0, "should đi với động từ nguyên mẫu."),
  q("exam-thpt40-10", "THPT, điền tờ rơi.\n\nThe park is ___ the river.", ["beside", "during", "among", "until"], 0, "beside the river là bên cạnh sông."),
  q("exam-thpt40-11", "THPT, điền tờ rơi.\n\nChildren must stay ___ an adult.", ["with", "by", "for", "into"], 0, "stay with an adult là ở cùng người lớn."),
  q("exam-thpt40-12", "THPT, điền tờ rơi.\n\nBags for litter will be given ___ the gate.", ["at", "on", "into", "among"], 0, "at the gate là ở cổng."),
  q("exam-thpt40-13", "THPT, sắp xếp hội thoại.\n\na. Hi, Minh. Are you free after class?\nb. Yes. I have an hour.\nc. Great. Let's review the reading notes.\nd. See you at the library, then.", ["a-b-c-d", "a-c-b-d", "b-a-d-c", "c-a-b-d"], 0, "Hỏi, trả lời, đề nghị, rồi hẹn chỗ."),
  q("exam-thpt40-14", "THPT, sắp xếp thư.\n\na. Dear class, the library tour is on Friday.\nb. Please meet at the gate at 7:45.\nc. We will return before lunch.\nd. Best wishes, Lan.", ["a-b-c-d", "b-a-c-d", "a-c-b-d", "d-a-b-c"], 0, "Mở thư, giờ gặp, giờ về, rồi chữ ký."),
  q("exam-thpt40-15", "THPT, sắp xếp đoạn văn.\n\na. Our class planted twelve trees last month.\nb. The rain helped them in the first week.\nc. The trees are still small.\nd. Even so, the yard looks greener.", ["a-b-c-d", "c-a-b-d", "d-a-c-b", "b-d-a-c"], 0, "Trồng cây, mưa, cây còn nhỏ, rồi sân xanh hơn."),
  q("exam-thpt40-16", "THPT, sắp xếp hội thoại.\n\na. Did you finish the bus count?\nb. Yes. I checked it with two classmates.\nc. Good. Send the report today.\nd. I will send it before four.", ["a-b-c-d", "a-c-b-d", "c-a-d-b", "b-a-d-c"], 0, "Hỏi việc đã xong, xác nhận, nhờ gửi, rồi hứa giờ."),
  q("exam-thpt40-17", "THPT, sắp xếp thư ngắn.\n\na. Dear Ms. Hale, I would like a library card.\nb. I can visit on Thursday at 9:45.\nc. Please tell me if that time is free.\nd. Yours, Nam.", ["a-b-c-d", "b-a-d-c", "d-a-b-c", "a-c-b-d"], 0, "Lý do viết, giờ đến, câu hỏi, rồi chữ ký."),
  q("exam-thpt40-18", "THPT, điền câu vào đoạn.\n\nOur class planted twelve trees last month. ___ The trees are still small, but the yard looks greener.", ["The rain helped them in the first week.", "I want a new bicycle.", "The bus was late yesterday.", "Please close the window."], 0, "Câu được chọn nói về những cây vừa trồng."),
  q("exam-thpt40-19", "THPT, điền câu vào đoạn.\n\nMai reads for twenty minutes before bed. ___ She says this habit makes the next morning easier.", ["She chooses a short story, not a long novel.", "The school has no library.", "Football practice is at noon.", "Tickets cost five dollars."], 0, "Câu này nối thói quen đọc với buổi sáng hôm sau."),
  q("exam-thpt40-20", "THPT, điền câu vào đoạn.\n\nThe reading room is quiet after six. ___ Students may stay until eight.", ["The cafe on the ground floor closes at that later hour.", "A football match starts at noon.", "Please bring a tent.", "The river is beside the park."], 0, "Câu được chọn giải thích vì sao có thể ở đến tám giờ."),
  q("exam-thpt40-21", "THPT, điền câu vào đoạn.\n\nEight buses were full before eight. ___ Some students got on the next one.", ["They waited at the same stop.", "The garden opened in March.", "Snacks are free.", "The notebook is blue."], 0, "Câu này nối xe đầy với việc phải đợi chuyến sau."),
  q("exam-thpt40-22", "THPT, điền câu vào đoạn.\n\nThe company will try one extra bus for a month. ___ The trial starts in April.", ["Students who live far away may get on first.", "The hall does not allow snacks.", "A notebook costs two dollars.", "The river is cold in June."], 0, "Câu được chọn nói ai được lên chuyến xe thêm."),
  q("exam-thpt40-23", `THPT, đọc hiểu.\n\n${garden}\n\nWhat is the passage mainly about?`, ["A class garden and a school fair", "A long trip to another city", "A new computer room", "A swimming test"], 0, "Cả đoạn nói về vườn lớp và hội chợ."),
  q("exam-thpt40-24", `THPT, đọc hiểu.\n\n${garden}\n\nHow often do students water the garden?`, ["Three days a week", "Every morning", "Only in June", "Once a year"], 0, "Monday, Wednesday and Friday là ba ngày."),
  q("exam-thpt40-25", `THPT, đọc hiểu.\n\n${garden}\n\nWhy are there no fruit trees?`, ["The yard is small", "Students dislike fruit", "The fair banned trees", "March is too cold"], 0, "because the yard is small."),
  q("exam-thpt40-26", `THPT, đọc hiểu.\n\n${garden}\n\nThe phrase "raised money" is closest in meaning to:`, ["collected money", "spent every coin", "hid the coins", "lost the coins"], 0, "raised money ở đây là gây quỹ."),
  q("exam-thpt40-27", `THPT, đọc hiểu.\n\n${garden}\n\nWhich detail is NOT given?`, ["How many watering cans were bought", "When the garden opened", "What the students grow", "How the lettuce was used"], 0, "Bài không nói số bình tưới."),
  q("exam-thpt40-28", `THPT, đọc hiểu.\n\n${garden}\n\nThe word "They" in "They grow lettuce" refers to:`, ["students", "fruit trees", "visitors", "cans"], 0, "They chỉ students ở câu trước."),
  q("exam-thpt40-29", `THPT, đọc hiểu.\n\n${garden}\n\nWhich sentence paraphrases the last idea?`, ["Only the class may pick the leaves.", "Visitors may take the lettuce home.", "The fair sold fruit trees.", "The garden closed in June."], 0, "only the class may pick the leaves."),
  q("exam-thpt40-30", `THPT, đọc hiểu.\n\n${garden}\n\nWhat did the class do with the lettuce?`, ["Used it in a salad at the fair", "Sold it to the bus company", "Planted fruit trees", "Gave it to visitors to pick"], 0, "used the lettuce in a salad."),
  q("exam-thpt40-31", `THPT, đọc hiểu.\n\n${route}\n\nWhat did the class count?`, ["Buses outside the school", "Cars in the city", "Bicycles in the park", "Books in the library"], 0, "counted the buses that stop outside the school."),
  q("exam-thpt40-32", `THPT, đọc hiểu.\n\n${route}\n\nHow many buses were full?`, ["Eight", "Twelve", "Twenty", "Two"], 0, "Eight of them were full. Twelve là tổng số xe."),
  q("exam-thpt40-33", `THPT, đọc hiểu.\n\n${route}\n\nWhen does the extra bus start?`, ["In April", "In March", "At noon", "In June"], 0, "starting in April."),
  q("exam-thpt40-34", `THPT, đọc hiểu.\n\n${route}\n\nWho may get on the extra bus first?`, ["Students who live far from school", "Every driver", "Visitors to the garden", "Students who have a car"], 0, "Students who live far from school may get on it first."),
  q("exam-thpt40-35", `THPT, đọc hiểu.\n\n${route}\n\nThe word "them" in "Eight of them" refers to:`, ["buses", "classmates", "cars", "numbers"], 0, "them chỉ twelve buses."),
  q("exam-thpt40-36", `THPT, đọc hiểu.\n\n${route}\n\nWhich detail is NOT included in the count?`, ["Cars and bicycles", "Buses before eight", "Full buses", "The stop outside school"], 0, "The count did not include cars or bicycles."),
  q("exam-thpt40-37", `THPT, đọc hiểu.\n\n${route}\n\n"Agreed to try" is closest in meaning to:`, ["said they would test it", "refused the plan", "sold the bus", "closed the stop"], 0, "try for one month là thử."),
  q("exam-thpt40-38", `THPT, đọc hiểu.\n\n${route}\n\nWhy did some students wait?`, ["Their bus was full", "The garden was closed", "They forgot the notebook", "The report was already sent"], 0, "Eight buses were full, so some students waited."),
  q("exam-thpt40-39", `THPT, đọc hiểu.\n\n${route}\n\nWhat did Lan do before sending the report?`, ["Checked the numbers with two classmates", "Bought a new bus", "Counted cars", "Closed the library"], 0, "checked them with two classmates."),
  q("exam-thpt40-40", `THPT, đọc hiểu.\n\n${route}\n\nHow long will the company try the extra bus?`, ["For one month", "For one year", "For one day", "For twelve weeks"], 0, "for one month."),
];
