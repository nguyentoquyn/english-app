import { choice, listen } from "@/content/build";
import type { Activity } from "@/content/types";

const activities: Activity[] = [];

function photo(id: string, scene: string, options: string[], answer: number, explain: string) {
  activities.push(choice(id, `TOEIC Part 1. Không có ảnh. Cảnh được viết bằng chữ: ${scene}`, options, answer, explain, "reading"));
}

function response(id: string, say: string, options: string[], answer: number, explain: string) {
  activities.push(listen(id, "TOEIC Part 2. Nghe và chọn lời đáp.", say, options, answer, explain));
}

function heard(part: string, id: string, prompt: string, say: string, options: string[], answer: number, explain: string) {
  activities.push(listen(id, `${part}. ${prompt}`, say, options, answer, explain));
}

function gap(part: string, id: string, prompt: string, options: string[], answer: number, explain: string) {
  activities.push(choice(id, `${part}. ${prompt}`, options, answer, explain, "grammar"));
}

function read(part: string, id: string, prompt: string, options: string[], answer: number, explain: string) {
  activities.push(choice(id, `${part}. ${prompt}`, options, answer, explain, "reading"));
}

photo("exam-toeic200-p1-1", "một người đang tưới cây trong chậu, cạnh cửa sổ.", ["A person is watering a plant by the window.", "A person is washing a car.", "Two people are eating lunch.", "A train is leaving the station."], 0, "Khớp hành động tưới cây cạnh cửa sổ.");
photo("exam-toeic200-p1-2", "hai học sinh đang xếp sách lên một kệ trong thư viện.", ["Two students are putting books on a shelf.", "A cook is baking bread.", "People are swimming in a pool.", "A pilot is boarding a plane."], 0, "Khớp hai người và kệ sách.");
photo("exam-toeic200-p1-3", "một chiếc xe buýt dừng ở cổng trường, cửa đang mở.", ["A bus is stopped at a school gate with the door open.", "A boat is on a lake.", "A cat is sleeping on a desk.", "Workers are painting a bridge."], 0, "Khớp xe buýt ở cổng trường.");
photo("exam-toeic200-p1-4", "một người đang viết vào sổ, bên cạnh một ly nước.", ["A person is writing in a notebook beside a glass of water.", "A person is riding a horse.", "Children are flying kites.", "A shop is closed."], 0, "Khớp viết sổ và ly nước.");
photo("exam-toeic200-p1-5", "ba ghế trống quanh một bàn trong phòng họp.", ["Three empty chairs are around a meeting table.", "A market is full of fruit.", "Someone is climbing a hill.", "A band is playing outdoors."], 0, "Khớp ghế trống và bàn họp.");
photo("exam-toeic200-p1-6", "một bản đồ treo trên tường, cạnh một cửa sổ.", ["A map is hanging on the wall next to a window.", "A dog is running on a beach.", "People are boarding a train.", "A cook is cutting bread."], 0, "Khớp bản đồ cạnh cửa sổ.");

const replies: [string, string, string, string, number, string][] = [
  ["Where is the science room?", "It is next to the library.", "Yes, I like science.", "At half past two.", 0, "Where hỏi nơi."],
  ["Who is leading the tour?", "Ms. Hale is.", "To the lake.", "For one hour.", 0, "Who hỏi người."],
  ["When does the book sale end?", "At noon.", "In the gym.", "A red notebook.", 0, "When hỏi thời điểm."],
  ["How many pencils should we bring?", "Two.", "On Friday.", "The blue ones are mine.", 0, "How many hỏi số lượng."],
  ["Why is the hall closed?", "The roof is being checked.", "Room B12.", "Yes, it is.", 0, "Why hỏi lý do."],
  ["Could you lend me a ruler?", "Here you are.", "I went yesterday.", "It costs a year.", 0, "Lời nhờ thì đáp bằng việc đưa."],
  ["Let's review the notes after class.", "That works for me.", "She is a teacher.", "On the top shelf.", 0, "Lời rủ thì nhận hoặc từ chối, không trả lời bằng nghề."],
  ["Is the extra bus free?", "Yes, for students who live far away.", "In April.", "Twelve buses.", 0, "Is hỏi có/không."],
  ["What time is the tutorial?", "At four.", "In room C3.", "A clear question.", 0, "What time hỏi giờ. Phòng là where."],
  ["Would you rather meet on Friday?", "Friday is better.", "I have two pencils.", "The map is free.", 0, "Would you rather hỏi lựa chọn ngày."],
  ["Has the report been sent?", "Not yet. I am checking the numbers.", "By the lake.", "Soup, not ice cream.", 0, "Has hỏi đã xảy ra chưa."],
  ["Shall we use a table for the results?", "Yes, a table will be clearer.", "The yard is small.", "Only on Saturday.", 0, "Shall we rủ làm việc."],
  ["Do visitors have to pay for the salad?", "Visitors pay one dollar.", "The class planted lettuce.", "At the gate.", 0, "Do hỏi có phải trả tiền không."],
  ["Which gate should we use?", "The main gate.", "At seven.", "Dogs need a lead.", 0, "Which hỏi lựa chọn cổng."],
  ["Can I renew this book online?", "Yes, you may renew it once.", "For three months.", "The cafe closes at six.", 0, "Can I hỏi được phép không."],
  ["What should I write at the top?", "Your name.", "Posted on the board.", "She has left.", 0, "What hỏi cái cần viết."],
  ["Are snacks allowed in the hall?", "No, they are not.", "On Monday.", "Bring a notebook.", 0, "Are hỏi có được phép không."],
  ["How long does the card last?", "One year.", "Hale.", "Room B12.", 0, "How long hỏi thời hạn."],
  ["Did you check the count with anyone?", "Yes, with two classmates.", "From seven to eight.", "Buses, not cars.", 0, "Did you hỏi đã làm chưa."],
  ["Where can I get a free map?", "At the gate.", "Boats stop at five.", "Saturday only.", 0, "Where hỏi nơi."],
  ["Who may pick the leaves?", "Only the class.", "Visitors may look.", "In June.", 0, "Who hỏi người được hái."],
  ["What is the fee for the workshop?", "Fifteen dollars.", "Thursday.", "Two pencils.", 0, "What is the fee hỏi số tiền."],
  ["Should we arrive early?", "Yes, about fifteen minutes early.", "The desk is closed on Monday.", "library.org", 0, "Should we hỏi có nên không."],
  ["Is room B12 on this floor?", "Yes. It is next to the stairs.", "Nine forty-five.", "One year.", 0, "Is hỏi vị trí có đúng không."],
  ["Could we postpone the call?", "Yes. Friday afternoon is free.", "The client is a company.", "A monthly report.", 0, "Could we hỏi dời lịch."],
];
replies.forEach((item, index) => {
  response(`exam-toeic200-p2-${index + 1}`, item[0], [item[1], item[2], item[3]], item[4], item[5]);
});

const conversations: { say: string; qs: [string, string[], number, string][] }[] = [
  { say: "A: Can we move the club meeting to Friday? B: Thursday is the school play. A: Friday at four, then. B: I will book room 4.", qs: [["Họ họp lúc nào?", ["Friday at four", "Thursday", "Monday", "Sunday"], 0, "Friday at four."], ["Vì sao không họp thứ Năm?", ["There is a school play.", "The room is closed all year.", "The club has ended.", "Friday is a holiday."], 0, "Thursday is the school play."], ["Họ đặt phòng nào?", ["room 4", "room 12", "the gym", "the gate"], 0, "book room 4."]] },
  { say: "A: The book sale is in the gym on Saturday from nine to noon. B: Should I bring a bag? A: No. Please bring coins. B: I will tell the class.", qs: [["Buổi bán sách ở đâu?", ["in the gym", "in the library", "at the lake", "in room B12"], 0, "in the gym."], ["Kết thúc lúc nào?", ["at noon", "at nine", "on Sunday", "at four"], 0, "from nine to noon."], ["Cần mang gì?", ["coins", "a bag", "a tent", "a map"], 0, "bring coins. No bag."]] },
  { say: "A: I cannot find my notebook. B: Did you leave it in the reading room? A: I had it at lunch. B: Check the lost-bag office by the lake.", qs: [["Người nói mất gì?", ["a notebook", "a bus ticket", "a map", "two pencils"], 0, "cannot find my notebook."], ["Họ đã có nó lúc nào?", ["at lunch", "at midnight", "in June", "on Monday"], 0, "had it at lunch."], ["Nên kiểm tra ở đâu?", ["the office by the lake", "room C3", "the playground", "the cafe"], 0, "lost-bag office by the lake."]] },
  { say: "A: The printer on the second floor is out of paper. B: I put a new pack there this morning. A: It is still empty. B: I will bring another pack after lunch.", qs: [["Máy in thiếu gì?", ["paper", "ink only", "a notebook", "coins"], 0, "out of paper."], ["Máy in ở tầng nào?", ["the second floor", "the first floor", "the gym", "the gate"], 0, "second floor."], ["Khi nào có giấy thêm?", ["after lunch", "next year", "at midnight", "in April"], 0, "after lunch."]] },
  { say: "A: Did the company agree to the extra bus? B: Yes, for one month, starting in April. A: Who can get on first? B: Students who live far from school.", qs: [["Chuyến xe thêm kéo dài bao lâu?", ["one month", "one year", "one day", "twelve weeks"], 0, "for one month."], ["Bắt đầu khi nào?", ["in April", "in March", "on Saturday night", "at noon"], 0, "starting in April."], ["Ai lên trước?", ["students who live far away", "every driver", "visitors", "the cafe staff"], 0, "live far from school."]] },
  { say: "A: The reading room will close early on Friday. B: What time? A: At four. It opens again on Monday morning. B: I will return my books before then.", qs: [["Phòng đọc đóng sớm vào ngày nào?", ["Friday", "Monday", "Saturday", "Sunday"], 0, "on Friday."], ["Đóng lúc mấy giờ?", ["at four", "at noon", "at seven", "at nine"], 0, "At four."], ["Mở lại khi nào?", ["Monday morning", "Friday night", "in June", "next year"], 0, "on Monday morning."]] },
  { say: "A: Please put your name at the top of the form. B: Do I sign it too? A: Yes, on the last line. B: I will use a pen, not a pencil.", qs: [["Viết tên ở đâu?", ["at the top", "on the back only", "in an email", "on the map"], 0, "at the top."], ["Ký ở đâu?", ["on the last line", "at the top", "on the envelope", "in the margin"], 0, "on the last line."], ["Họ sẽ dùng gì?", ["a pen", "a pencil", "a stamp", "a coin"], 0, "a pen, not a pencil."]] },
  { say: "A: The cafe serves soup on weekdays. B: Is ice cream available? A: Not on weekdays. Saturday has the night market. B: I will come on Saturday, then.", qs: [["Ngày thường quán bán gì?", ["soup", "ice cream", "boats", "tickets"], 0, "soup on weekdays."], ["Kem có vào ngày thường không?", ["No", "Yes, all day", "Only at seven", "Only for members"], 0, "Not on weekdays."], ["Người thứ hai sẽ đến lúc nào?", ["Saturday", "Monday", "Friday morning", "Thursday"], 0, "come on Saturday."]] },
  { say: "A: Your draft is due on Friday. B: Should the results be a long story? A: No. Use a table. Bring the notebook at four to room C3. B: I will check the numbers with two classmates first.", qs: [["Hạn bản nháp?", ["Friday", "Monday", "Sunday", "April"], 0, "due on Friday."], ["Nên dùng dạng nào?", ["a table", "a long story", "a poem", "a photo"], 0, "Use a table."], ["Buổi gặp ở đâu?", ["room C3", "room B12", "the gym", "the gate"], 0, "room C3."]] },
  { say: "A: Visitors may look at the garden, but they must not pick leaves. B: Who may pick them? A: Only the class. B: I will put that on the sign.", qs: [["Khách được làm gì?", ["look", "pick the leaves", "water at night", "close the yard"], 0, "may look."], ["Ai được hái?", ["only the class", "every visitor", "the bus drivers", "the cafe"], 0, "Only the class."], ["Người thứ hai sẽ làm gì?", ["put it on the sign", "sell the leaves", "close the school", "move the fair"], 0, "put that on the sign."]] },
  { say: "A: The workshop fee is fifteen dollars. B: Does that include a pencil? A: No. Bring two pencils. Arrive fifteen minutes early. B: The card name on my form is Hale.", qs: [["Phí workshop?", ["fifteen dollars", "fifty dollars", "free", "one dollar"], 0, "fifteen dollars."], ["Phí có gồm bút chì không?", ["No", "Yes, ten pencils", "Only on Monday", "Only for visitors"], 0, "Bring two pencils. Không gồm sẵn."], ["Tên trên form?", ["Hale", "Hill", "Lake", "Gate"], 0, "Hale."]] },
  { say: "A: We saw twelve buses. Eight were full. B: Did you count bicycles? A: No. The report is only about buses. B: Send it before four.", qs: [["Bao nhiêu xe đầy?", ["eight", "twelve", "four", "twenty"], 0, "Eight were full."], ["Xe đạp có trong báo cáo không?", ["No", "Yes", "Only red ones", "Only at noon"], 0, "only about buses."], ["Gửi báo cáo trước giờ nào?", ["before four", "before midnight", "next year", "in June"], 0, "before four."]] },
  { say: "A: I would like a library card. B: Come on Thursday at nine forty-five. A: Is the desk open on Monday? B: No. Monday it is closed. Your email should end with library.org.", qs: [["Đến vào ngày nào?", ["Thursday", "Monday", "Saturday", "Sunday"], 0, "Thursday."], ["Mấy giờ?", ["9:45", "9:15", "8:00", "noon"], 0, "nine forty-five."], ["Thứ Hai quầy thế nào?", ["closed", "open all night", "only for boats", "free maps"], 0, "Monday it is closed."]] },
];
conversations.forEach((item, index) => {
  item.qs.forEach((question, questionIndex) => {
    heard("TOEIC Part 3", `exam-toeic200-p3-${index + 1}-${questionIndex + 1}`, question[0], item.say, question[1], question[2], question[3]);
  });
});

const talks: { say: string; qs: [string, string[], number, string][] }[] = [
  { say: "This is a library notice. Cards last one year. Renew a book once online. The reading room is quiet after six. The cafe stays open until eight.", qs: [["Thẻ có hạn bao lâu?", ["one year", "one week", "one day", "three months"], 0, "one year."], ["Gia hạn sách mấy lần?", ["once", "never", "every day", "three times a week"], 0, "once online."], ["Quán mở đến mấy giờ?", ["until eight", "until six", "until noon", "until four"], 0, "until eight."]] },
  { say: "Park announcement. The main gate opens at seven. Boats stop at five. Dogs must stay on a lead near the playground. Lost bags go to the office by the lake.", qs: [["Cổng mở lúc mấy giờ?", ["at seven", "at five", "at noon", "at four"], 0, "at seven."], ["Thuyền dừng lúc nào?", ["at five", "at seven", "at midnight", "on Monday"], 0, "at five."], ["Túi thất lạc để ở đâu?", ["the office by the lake", "the playground", "the bus", "room 4"], 0, "office by the lake."]] },
  { say: "School fair notice. Salad from the class garden is free for students. Visitors pay one dollar. No fruit is sold. The money is for watering cans.", qs: [["Học sinh trả bao nhiêu cho salad?", ["nothing", "one dollar", "fifteen dollars", "eight dollars"], 0, "free for students."], ["Khách trả bao nhiêu?", ["one dollar", "nothing", "ten dollars", "a notebook"], 0, "one dollar."], ["Tiền dùng để làm gì?", ["watering cans", "a new bus", "fruit trees", "boat tickets"], 0, "watering cans."]] },
  { say: "Club notice. The chess club meets in room 4 every Wednesday. New members may join in October. Bring one notebook. Matches last thirty minutes.", qs: [["Câu lạc bộ họp ngày nào?", ["Wednesday", "Thursday", "Saturday", "Monday"], 0, "every Wednesday."], ["Thành viên mới vào tháng nào?", ["October", "April", "June", "March"], 0, "in October."], ["Mỗi ván kéo dài bao lâu?", ["thirty minutes", "one hour", "all day", "five minutes"], 0, "thirty minutes."]] },
  { say: "Clean-up notice. The park clean-up starts at 8 a.m. on Sunday. Bring gloves. Bags are given at the gate. Children must stay with an adult.", qs: [["Bắt đầu lúc mấy giờ?", ["8 a.m.", "8 p.m.", "noon", "five"], 0, "at 8 a.m."], ["Ngày nào?", ["Sunday", "Friday", "Monday", "Thursday"], 0, "on Sunday."], ["Trẻ em phải làm gì?", ["stay with an adult", "bring a boat", "sell maps", "count buses"], 0, "stay with an adult."]] },
  { say: "Exam-room notice for a practice paper. Arrive fifteen minutes early. Bring two pencils. Phones stay in your bag. The room is B12.", qs: [["Đến sớm bao lâu?", ["fifteen minutes", "fifty minutes", "one hour", "all morning"], 0, "fifteen minutes early."], ["Mang mấy bút chì?", ["two", "twelve", "none", "eight"], 0, "two pencils."], ["Điện thoại để ở đâu?", ["in your bag", "on the desk", "with the teacher as a toy", "in room C3"], 0, "in your bag."]] },
  { say: "Bus notice. An extra bus will run at 7:20 for one month from April. Students who live far away may board first. The stop is outside the school gate.", qs: [["Xe chạy lúc mấy giờ?", ["7:20", "8:20", "noon", "4:00"], 0, "at 7:20."], ["Chạy trong bao lâu?", ["one month", "one day", "one year", "one hour"], 0, "for one month."], ["Điểm đón ở đâu?", ["outside the school gate", "by the lake", "in the gym", "at the cafe"], 0, "outside the school gate."]] },
  { say: "Garden notice. Watering days are Monday, Wednesday and Friday. Do not plant fruit trees. The yard is small. The garden closes when the ground is icy.", qs: [["Tưới mấy ngày một tuần?", ["three", "one", "every day", "only in June"], 0, "Monday, Wednesday and Friday."], ["Vì sao không trồng cây ăn quả?", ["The yard is small.", "Students dislike plants.", "The fair banned green food.", "The bus company said no."], 0, "The yard is small."], ["Vườn đóng khi nào?", ["when the ground is icy", "every Friday", "at 7:20", "in October"], 0, "when the ground is icy."]] },
  { say: "Writing-desk notice. Put your name at the top. Sign the last line. Use a pen. Forms without a name will be returned.", qs: [["Tên viết ở đâu?", ["at the top", "on the last line only", "on the back", "in an email"], 0, "at the top."], ["Ký ở đâu?", ["the last line", "the top", "the margin", "a separate card"], 0, "the last line."], ["Form thiếu tên thì sao?", ["It will be returned.", "It will be posted.", "It wins a prize.", "It becomes a ticket."], 0, "will be returned."]] },
  { say: "Night-market notice. The market is only on Saturday. It starts when the boats stop at five. Maps are free at the main gate. Please use the bins near the bridge.", qs: [["Chợ họp ngày nào?", ["Saturday", "every weekday", "Monday", "Friday"], 0, "only on Saturday."], ["Bắt đầu liên quan đến việc gì?", ["Boats stop at five.", "The library opens.", "The club meets.", "The garden is watered."], 0, "when the boats stop at five."], ["Thùng rác ở đâu?", ["near the bridge", "in room 4", "on the bus", "in the hall"], 0, "near the bridge."]] },
];
talks.forEach((item, index) => {
  item.qs.forEach((question, questionIndex) => {
    heard("TOEIC Part 4", `exam-toeic200-p4-${index + 1}-${questionIndex + 1}`, question[0], item.say, question[1], question[2], question[3]);
  });
});

const sentences: [string, string[], number, string][] = [
  ["The notice was ___ on the board this morning.", ["posted", "post", "posting", "posts"], 0, "was posted là bị động."],
  ["Please ___ your name at the top of the form.", ["write", "wrote", "writing", "written"], 0, "Please đi với động từ nguyên mẫu."],
  ["Students should ___ their books by four.", ["return", "returning", "returned", "returns"], 0, "should return."],
  ["The room will open again ___ Monday morning.", ["on", "at", "in", "by"], 0, "on Monday."],
  ["The meeting has been ___ to Friday.", ["moved", "move", "moving", "moves"], 0, "has been moved."],
  ["She is interested ___ the bus count.", ["in", "on", "at", "by"], 0, "interested in."],
  ["We look forward to ___ the results.", ["seeing", "see", "saw", "seen"], 0, "look forward to cộng danh động từ."],
  ["Neither the teacher nor the students ___ late.", ["were", "was", "be", "being"], 0, "nor the students, động từ số nhiều were."],
  ["___ the rain, the clean-up continued.", ["Despite", "Although", "Because", "During"], 0, "Despite đi với danh từ the rain."],
  ["The number of full buses ___ eight.", ["was", "were", "are", "be"], 0, "The number of đi với động từ số ít."],
  ["She ___ walk to school before the extra bus started.", ["used to", "use to", "is used", "using"], 0, "used to walk là thói quen trong quá khứ."],
  ["They have studied here ___ March.", ["since", "for", "by", "at"], 0, "since đi với mốc March."],
  ["If it ___ tomorrow, the garden will close.", ["rains", "will rain", "rained", "raining"], 0, "If loại 1: rains."],
  ["The book ___ I borrowed is due on Friday.", ["which", "who", "where", "whom of"], 0, "which thay cho book."],
  ["Please write the numbers more ___.", ["carefully", "careful", "care", "caring"], 0, "Trạng từ carefully bổ nghĩa cho write."],
  ["She left early ___ she could catch the 7:20 bus.", ["so that", "because of", "despite", "although"], 0, "so that nêu mục đích."],
  ["I would rather ___ in the quiet room.", ["stay", "staying", "to stay", "stayed"], 0, "would rather cộng động từ nguyên mẫu."],
  ["The fee must be paid ___ the workshop day.", ["before", "during of", "because", "although"], 0, "before the workshop day."],
  ["A pack of paper ___ put next to the printer.", ["was", "were", "are", "have"], 0, "A pack là số ít, was put."],
  ["Please ___ off your phone in room B12.", ["turn", "turning", "turned", "turns"], 0, "Please turn off."],
  ["The map is ___ the wall, next to the window.", ["on", "at", "into", "among"], 0, "on the wall."],
  ["Visitors are not ___ to pick the leaves.", ["allowed", "allow", "allowing", "allows"], 0, "are not allowed."],
  ["He asked me ___ the form.", ["to sign", "sign", "signing", "signed"], 0, "ask someone to do."],
  ["The results will be ready ___ Friday afternoon.", ["by", "until of", "despite", "although"], 0, "by Friday là hạn chót."],
  ["There ___ eight full buses that morning.", ["were", "was", "is", "be"], 0, "There were eight."],
  ["The club has ___ in room 4 since October.", ["met", "meet", "meeting", "meets"], 0, "has met."],
  ["Bring a pen ___ a pencil.", ["instead of", "because", "although", "during"], 0, "instead of a pencil."],
  ["The draft ___ be a table, not a long story.", ["should", "should to", "shoulding", "shoulds"], 0, "should be."],
  ["Tickets for students are ___.", ["free", "freely", "freedom", "freed"], 0, "are free, tính từ sau be."],
  ["She suggested ___ the numbers again.", ["checking", "check", "to checking", "checked"], 0, "suggest cộng danh động từ."],
];
sentences.forEach((item, index) => gap("TOEIC Part 5", `exam-toeic200-p5-${index + 1}`, item[0], item[1], item[2], item[3]));

const forms: { title: string; lines: [string, string[], number, string][] }[] = [
  { title: "Library note: The reading room will close early on Friday.", lines: [["Students should ___ their books by four.", ["return", "returning", "returned", "returns"], 0, "should return."], ["The room opens again ___ Monday.", ["on", "at", "in", "by"], 0, "on Monday."], ["Cards ___ one year.", ["last", "lasting", "lasted", "lasts to"], 0, "Cards last."], ["Please renew a book only ___.", ["once", "one", "first", "single"], 0, "only once."]] },
  { title: "Fair note: Salad from the class garden is on sale.", lines: [["Students eat for ___.", ["free", "freely", "freedom", "freed"], 0, "eat for free."], ["Visitors pay one ___.", ["dollar", "dollars of", "money", "cost"], 0, "one dollar."], ["The money is ___ watering cans.", ["for", "by", "despite", "although"], 0, "for watering cans."], ["No fruit ___ sold.", ["is", "are", "be", "being"], 0, "No fruit is sold."]] },
  { title: "Bus note: An extra bus starts in April.", lines: [["It runs ___ 7:20.", ["at", "on", "in", "by"], 0, "at 7:20."], ["The trial lasts ___ month.", ["one", "a of", "once", "first"], 0, "one month."], ["Students who live far away board ___.", ["first", "the first of", "firstly to", "one"], 0, "board first."], ["The stop is ___ the school gate.", ["outside", "into", "among", "during"], 0, "outside the school gate."]] },
  { title: "Club note: New members may join in October.", lines: [["The club meets ___ Wednesday.", ["every", "each of", "all", "either"], 0, "every Wednesday."], ["Bring one ___.", ["notebook", "notebooks", "a notebooks", "notebook's"], 0, "one notebook."], ["Matches last thirty ___.", ["minutes", "minute", "hourly", "clock"], 0, "thirty minutes."], ["The room number is ___.", ["4", "fourty", "for", "forth"], 0, "room 4."]] },
];
forms.forEach((form, formIndex) => {
  form.lines.forEach((line, lineIndex) => {
    gap("TOEIC Part 6", `exam-toeic200-p6-${formIndex + 1}-${lineIndex + 1}`, `${form.title}\n\n${line[0]}`, line[1], line[2], line[3]);
  });
});

const singles: { text: string; qs: [string, string[], number, string][] }[] = [
  { text: "Notice: The chess club meets in room 4 every Wednesday. New members may join in October. Bring one notebook.", qs: [["When does the club meet?", ["every Wednesday", "every Thursday", "only in October", "every morning"], 0, "every Wednesday."], ["What should a member bring?", ["one notebook", "a chess set", "lunch", "a ticket"], 0, "one notebook."], ["When may new members join?", ["in October", "in April", "on Wednesday night only", "never"], 0, "in October."]] },
  { text: "Notice: The book sale is in the gym on Saturday from nine to noon. Bags are not needed. Please bring coins.", qs: [["Where is the sale?", ["in the gym", "in the library", "on the bus", "by the lake"], 0, "in the gym."], ["When does it end?", ["at noon", "at nine", "on Sunday", "at four"], 0, "at noon."], ["What should people bring?", ["coins", "bags", "tickets", "maps"], 0, "coins."]] },
  { text: "Email: Dear class, the library tour is on Friday. Please meet at the gate at 7:45. We will return before lunch.", qs: [["When is the tour?", ["Friday", "Monday", "Saturday night", "June"], 0, "on Friday."], ["Where do they meet?", ["at the gate", "in the gym", "by the lake", "in room C3"], 0, "at the gate."], ["When will they return?", ["before lunch", "after midnight", "next month", "at 7:45 the next day"], 0, "before lunch."]] },
  { text: "Note: The reading room closes at four on Friday and opens again on Monday morning. Return books before it closes.", qs: [["What time does it close on Friday?", ["at four", "at noon", "at seven", "at nine"], 0, "at four."], ["When does it open again?", ["Monday morning", "Friday night", "Saturday", "in April"], 0, "Monday morning."], ["What should readers do first?", ["return books", "buy coins", "plant trees", "count cars"], 0, "Return books."]] },
  { text: "Sign: Salad is free for students. Visitors pay one dollar. No fruit is sold. Money from the salad pays for watering cans.", qs: [["Who eats for free?", ["students", "visitors", "drivers", "every guest"], 0, "students."], ["What is not sold?", ["fruit", "salad", "water", "notebooks"], 0, "No fruit is sold."], ["What does the money pay for?", ["watering cans", "a new bus", "boat tickets", "maps"], 0, "watering cans."]] },
  { text: "Memo: Put your name at the top of the form and sign the last line. Use a pen. Forms without a name will be returned.", qs: [["Where does the name go?", ["at the top", "on the last line", "on the back", "in the margin"], 0, "at the top."], ["What should people write with?", ["a pen", "a pencil", "a coin", "a stamp"], 0, "a pen."], ["What happens if the name is missing?", ["The form is returned.", "The form is posted.", "The fee is free.", "The tour is cancelled."], 0, "will be returned."]] },
  { text: "Notice: Dogs must stay on a lead near the playground. Boats stop at five. Lost bags go to the office by the lake.", qs: [["What must dogs do?", ["stay on a lead", "swim", "enter the cafe", "ride the bus"], 0, "stay on a lead."], ["When do boats stop?", ["at five", "at seven", "at noon", "at four"], 0, "at five."], ["Where do lost bags go?", ["the office by the lake", "the playground", "the gym", "room 4"], 0, "the office by the lake."]] },
  { text: "Email: The draft is due on Friday. Use a table, not a long story. Bring the notebook to room C3 at four.", qs: [["When is the draft due?", ["Friday", "Monday", "Sunday", "April"], 0, "on Friday."], ["How should results be shown?", ["in a table", "as a long story", "as a photo", "on a map"], 0, "a table."], ["Where is the meeting?", ["room C3", "room B12", "the gym", "the gate"], 0, "room C3."]] },
  { text: "Notice: The clean-up starts at 8 a.m. on Sunday beside the river. Gloves are needed. Bags are given at the gate.", qs: [["When does it start?", ["8 a.m. Sunday", "8 p.m. Friday", "noon on Monday", "five on Saturday"], 0, "8 a.m. on Sunday."], ["Where is the park work?", ["beside the river", "in the gym", "on the bus", "in room 4"], 0, "beside the river."], ["Where are bags given?", ["at the gate", "on the boat", "in the hall", "at the cafe"], 0, "at the gate."]] },
];
singles.forEach((item, index) => {
  item.qs.forEach((question, questionIndex) => {
    read("TOEIC Part 7, một văn bản", `exam-toeic200-p7a-${index + 1}-${questionIndex + 1}`, `${item.text}\n\n${question[0]}`, question[1], question[2], question[3]);
  });
});
const extraSingle: [string, string[], number, string][] = [
  ["Notice: Workshop fee is fifteen dollars. Bring two pencils. The room is B12.\n\nWhat is the fee?", ["fifteen dollars", "fifty dollars", "one dollar", "free"], 0, "fifteen dollars."],
  ["Same notice.\n\nHow many pencils?", ["two", "twelve", "none", "eight"], 0, "two pencils."],
];
extraSingle.forEach((item, index) => read("TOEIC Part 7, một văn bản", `exam-toeic200-p7a-extra-${index + 1}`, item[0], item[1], item[2], item[3]));

const doubles: { text: string; qs: [string, string[], number, string][] }[] = [
  { text: "Email A: The reading room closes at four on Friday. Email B: I will return my books at 3:30 and come back on Monday.", qs: [["When does the room close?", ["at four on Friday", "at 3:30 on Monday", "at noon", "at seven"], 0, "Email A: at four on Friday."], ["When will the writer return the books?", ["at 3:30", "at four", "on Sunday", "in April"], 0, "Email B: at 3:30."], ["When will the writer come back?", ["Monday", "Friday", "Saturday", "June"], 0, "come back on Monday."], ["Which email gives the closing time?", ["Email A", "Email B", "both give a different day", "neither"], 0, "Email A nêu giờ đóng."], ["Why can the books be returned in time?", ["3:30 is before four.", "Monday is the closing day.", "The fee is fifteen dollars.", "The gym is open."], 0, "3:30 trước 4 giờ."]] },
  { text: "Notice: Extra bus at 7:20 from April, for one month. Students who live far away board first. Reply: I live past the river, so I will use that bus.", qs: [["What time is the bus?", ["7:20", "8:20", "4:00", "noon"], 0, "at 7:20."], ["How long is the trial?", ["one month", "one year", "one day", "one hour"], 0, "one month."], ["Why will the writer use it?", ["The writer lives far away.", "The writer drives a car.", "The writer sells maps.", "The writer works in the cafe."], 0, "live past the river, tức là ở xa."], ["Who boards first?", ["students who live far away", "every visitor", "drivers", "the cafe"], 0, "live far away."], ["When does the trial start?", ["April", "June", "Monday only", "October"], 0, "from April."]] },
  { text: "Sign: Visitors may look at the garden but must not pick leaves. Only the class may pick them. Note: Please add this rule to the gate sign before Sunday.", qs: [["What may visitors do?", ["look", "pick leaves", "sell salad", "drive the bus"], 0, "may look."], ["Who may pick leaves?", ["the class", "visitors", "the bus company", "the cafe"], 0, "Only the class."], ["Where should the rule be added?", ["the gate sign", "the gym", "an email to the company", "a boat"], 0, "the gate sign."], ["By when?", ["before Sunday", "before April", "before June", "at midnight"], 0, "before Sunday."], ["Which text states the rule?", ["the sign", "the note", "both change the rule", "neither"], 0, "The sign states the rule. The note chỉ nhờ ghi lên bảng."]] },
  { text: "Ad: Book sale, gym, Saturday, nine to noon. Coins only. Reply: I can help from ten to noon and I will bring a coin box.", qs: [["Where is the sale?", ["the gym", "the library", "the lake", "room B12"], 0, "gym."], ["When does the helper arrive?", ["at ten", "at nine", "on Friday", "at four"], 0, "from ten."], ["What will the helper bring?", ["a coin box", "a bag for every buyer", "a map", "two pencils"], 0, "a coin box."], ["What should buyers bring?", ["coins", "cards", "bags", "notebooks"], 0, "Coins only."], ["How long can the helper stay?", ["two hours", "all day", "fifteen minutes", "one month"], 0, "ten to noon là hai giờ."]] },
  { text: "Policy: Forms need a name at the top and a signature on the last line. Use a pen. Message: Mine has a name but no signature. I will sign it and hand it in before four.", qs: [["What is missing on the form?", ["a signature", "a name", "a fee", "a map"], 0, "no signature."], ["Where does the signature go?", ["the last line", "the top", "the back", "an email"], 0, "on the last line."], ["What must be used?", ["a pen", "a pencil", "a coin", "a stamp"], 0, "Use a pen."], ["When will it be handed in?", ["before four", "next year", "on Saturday night", "in October"], 0, "before four."], ["Which part is already done?", ["the name", "the signature", "the fee", "the tour"], 0, "has a name."]] },
];
doubles.forEach((item, index) => {
  item.qs.forEach((question, questionIndex) => {
    read("TOEIC Part 7, hai văn bản", `exam-toeic200-p7b-${index + 1}-${questionIndex + 1}`, `${item.text}\n\n${question[0]}`, question[1], question[2], question[3]);
  });
});

if (activities.length !== 200) {
  throw new Error(`TOEIC đủ dạng cần 200 câu, đang ${activities.length}`);
}

export const toeicFull = activities;
