import { choice, fill, listen, order } from "@/content/build";
import type { Activity } from "@/content/types";

export type PracticePack = {
  id: string;
  title: string;
  note: string;
  activities: Activity[];
};

export const practicePacks: PracticePack[] = [
  {
    id: "thpt",
    title: "Dạng THPT",
    note: "Ôn ngữ pháp ngắn. Đề rút gọn đúng dạng tốt nghiệp nằm ở Thi thử. Không phải đề thi chính thức.",
    activities: [
      choice("pack-thpt-1", "She ___ her homework yesterday evening.", ["did", "does", "is doing"], 0, "Yesterday kéo động từ về quá khứ."),
      fill("pack-thpt-2", "The keys are ___ the table, next to the lamp.", ["on"], "on là ở trên một mặt."),
      choice("pack-thpt-3", "Lan is ___ honest student in our class.", ["an", "a", "the"], 0, "honest bắt đầu bằng âm nguyên âm, nên dùng an."),
      choice(
        "pack-thpt-4",
        "Mai leaves home at six. She catches the first bus because her school is far. Why does Mai catch the first bus?",
        ["Her school is far.", "She likes cold weather.", "The bus is free."],
        0,
        "Câu nói lý do: because her school is far.",
        "reading",
      ),
      fill("pack-thpt-5", "If it ___ tomorrow, we will stay in the library.", ["rains"], "Mệnh đề if loại 1 dùng hiện tại đơn: rains."),
      choice("pack-thpt-6", "This exercise is ___ than the one we did on Monday.", ["harder", "more hard", "hardest"], 0, "So sánh hơn của hard là harder."),
    ],
  },
  {
    id: "cau-noi",
    title: "Cầu nối B2",
    note: "Câu gốc của Wiuedu để nhắc lại ý có mức độ, giả định và từ nối. Không phải giáo trình hay đề thi.",
    activities: [
      choice("pack-bridge-1", "People ___ to rush when the bus is late.", ["tend", "rather", "despite"], 0, "Tend to là có khuynh hướng."),
      fill("pack-bridge-2", "___ the noise, she finished the form.", ["Despite"], "Despite đi với danh từ: the noise."),
      choice("pack-bridge-3", "Suppose you missed the last bus. What ___ you do?", ["would", "will", "did"], 0, "Giả định ít xảy ra dùng would."),
      fill("pack-bridge-4", "The plan is small, ___ it is feasible.", ["albeit"], "Albeit nghĩa là mặc dù, đứng giữa hai ý."),
      choice("pack-bridge-5", "A short daily review can ___ a long gap.", ["mitigate", "plummet", "disclose"], 0, "Mitigate là làm nhẹ bớt."),
      order("pack-bridge-6", "Sắp xếp.", "To some extent, I agree.", "To some extent đứng đầu câu nhượng bộ."),
      fill("pack-bridge-7", "Quiet seats were ___ at noon, so we stood.", ["scarce"], "Scarce là khan hiếm."),
      choice(
        "pack-bridge-8",
        "Which sentence hedges an opinion?",
        ["To some extent, the town is calmer.", "The town is always better.", "You must leave tonight."],
        0,
        "To some extent giữ ý kiến ở mức độ, không nói tuyệt đối.",
      ),
    ],
  },
  {
    id: "chinh-ta",
    title: "Chính tả Anh và Mỹ",
    note: "Cùng một từ, hai cách viết. Câu do Wiuedu viết, không phải từ điển có bản quyền.",
    activities: [
      choice("pack-spell-1", "Which is the British spelling of neighbor?", ["neighbour", "neighbor", "neighbur"], 0, "Neighbour giữ -our."),
      fill("pack-spell-2", "The British spelling of center is ___.", ["centre"], "Centre kết thúc bằng -re."),
      choice("pack-spell-3", "In British English, the verb for playing the piano is spelled:", ["practise", "practice", "practiseing"], 0, "Động từ viết practise. Danh từ vẫn là practice."),
      choice("pack-spell-4", "A television show in British spelling is a:", ["programme", "program", "programing"], 0, "Programme là chương trình. Phần mềm thường vẫn viết program."),
      fill("pack-spell-5", "British spelling of color: ___.", ["colour"], "Colour có chữ u."),
      choice("pack-spell-6", "Analyze the chart. The British verb is:", ["analyse", "analize", "analisis"], 0, "Analyse dùng -yse."),
    ],
  },
  {
    id: "mo-rong",
    title: "Mở rộng B2",
    note: "Câu Wiuedu viết để nhắc các từ vừa thêm vào sổ. Không phải giáo trình có bản quyền.",
    activities: [
      choice("pack-b2a-1", "The house has been empty for years. It looks ___.", ["abandoned", "affordable", "alphabetical"], 0, "Abandoned là bị bỏ hoang."),
      fill("pack-b2a-2", "A price most students can pay is ___.", ["affordable"], "Affordable là giá vừa túi."),
      choice("pack-b2a-3", "The claim has no facts. It is ___.", ["absurd", "ample", "attentive"], 0, "Absurd là vô lý."),
      fill("pack-b2a-4", "The town voted to ___ the old fee.", ["abolish"], "Abolish là bãi bỏ."),
      choice("pack-b2a-5", "A short daily review is ___ for memory.", ["beneficial", "barren", "bossy"], 0, "Beneficial là có lợi."),
      order("pack-b2a-6", "Sắp xếp.", "Accordingly, we left earlier.", "Accordingly đứng đầu câu kết luận."),
    ],
  },
  {
    id: "mo-rong-2",
    title: "Mở rộng B2, phần 2",
    note: "Câu Wiuedu viết để nhắc từ từ brilliantly đến cruelly. Không phải giáo trình có bản quyền.",
    activities: [
      choice("pack-b2b-1", "Before you buy, ___ the shelf for one minute.", ["browse", "coincide", "condemn"], 0, "Browse là xem lướt."),
      fill("pack-b2b-2", "Please ___ which date you mean.", ["clarify"], "Clarify là làm rõ."),
      choice("pack-b2b-3", "The meeting and the bus ___ at eight.", ["coincide", "cope", "carve"], 0, "Coincide là trùng thời điểm."),
      fill("pack-b2b-4", "The first placement is ___.", ["compulsory"], "Compulsory là bắt buộc."),
      choice("pack-b2b-5", "A short list helps you ___ with a full week.", ["cope", "crawl", "clog"], 0, "Cope là xoay xở."),
      order("pack-b2b-6", "Sắp xếp.", "Conversely, the town is quiet.", "Conversely mở ý ngược lại."),
    ],
  },
  {
    id: "mo-rong-3",
    title: "Mở rộng B2, phần 3",
    note: "Câu Wiuedu viết để nhắc từ từ cruelty đến environmentally. Không phải giáo trình có bản quyền.",
    activities: [
      choice("pack-b2c-1", "A missing date can ___ a careless reader.", ["deceive", "donate", "decorate"], 0, "Deceive là làm người đọc hiểu sai."),
      fill("pack-b2c-2", "A quiet chair and a lamp are a ___ start.", ["decent"], "Decent là tạm ổn, tử tế."),
      choice("pack-b2c-3", "Bus or a long walk: that was her ___.", ["dilemma", "diploma", "drain"], 0, "Dilemma là thế phải chọn một trong hai."),
      fill("pack-b2c-4", "Students ___ old books to the library.", ["donate"], "Donate là quyên góp."),
      choice("pack-b2c-5", "An ___ answer is short and exact.", ["elegant", "dense", "dated"], 0, "Elegant là gọn và đúng."),
      order("pack-b2c-6", "Sắp xếp.", "A caption can enhance a chart.", "Enhance là làm rõ thêm, không phải thay cả bài."),
    ],
  },
  {
    id: "mo-rong-4",
    title: "Mở rộng B2, phần 4",
    note: "Câu Wiuedu viết để nhắc từ từ equation đến handrail. Không phải giáo trình có bản quyền.",
    activities: [
      choice("pack-b2d-1", "The ___ has one unknown.", ["equation", "estate", "eyebrow"], 0, "Equation là phương trình."),
      fill("pack-b2d-2", "Do not ___ twenty minutes.", ["exceed"], "Exceed là vượt quá."),
      choice("pack-b2d-3", "Her ___ was one clear sentence.", ["feedback", "fiber", "fleet"], 0, "Feedback là phản hồi."),
      fill("pack-b2d-4", "The deadline is ___ by one day.", ["flexible"], "Flexible là linh hoạt."),
      choice("pack-b2d-5", "Ask a ___ question.", ["genuine", "gaudy", "grim"], 0, "Genuine là thật, chân thành."),
      order("pack-b2d-6", "Sắp xếp.", "The guideline says write one paragraph.", "Guideline là hướng dẫn ngắn."),
    ],
  },
  {
    id: "mo-rong-5",
    title: "Mở rộng B2, phần 5",
    note: "Câu Wiuedu viết để nhắc từ từ hardware đến laser. Không phải giáo trình có bản quyền.",
    activities: [
      choice("pack-b2e-1", "The manual names the ___.", ["hardware", "hay", "hood"], 0, "Hardware là phần cứng."),
      fill("pack-b2e-2", "The ___ is the first letter.", ["hint"], "Hint là gợi ý nhỏ."),
      choice("pack-b2e-3", "The two keys look ___.", ["identical", "idle", "icy"], 0, "Identical là y hệt."),
      fill("pack-b2e-4", "The ___ lists every name.", ["index"], "Index là mục lục."),
      choice("pack-b2e-5", "The ___ stays in the bag.", ["laptop", "lark", "lance"], 0, "Laptop là máy tính xách tay."),
      order("pack-b2e-6", "Sắp xếp.", "A pencil is indispensable for this quiz.", "Indispensable là không thể thiếu."),
    ],
  },
  {
    id: "mo-rong-6",
    title: "Mở rộng B2, phần 6",
    note: "Câu Wiuedu viết để nhắc từ từ lastly đến observer. Không phải giáo trình có bản quyền.",
    activities: [
      choice("pack-b2f-1", "___, write your name.", ["Lastly", "Lest", "Loosely"], 0, "Lastly là cuối cùng."),
      fill("pack-b2f-2", "The map ___ explains the blue line.", ["legend"], "Legend ở đây là chú giải."),
      choice("pack-b2f-3", "She wrote the date, and he did ___.", ["likewise", "linger", "lower"], 0, "Likewise là cũng vậy."),
      fill("pack-b2f-4", "A ___ goal is one page.", ["modest"], "Modest là vừa phải, khiêm."),
      choice("pack-b2f-5", "The ___ wrote one line and stopped.", ["observer", "obituary", "oath"], 0, "Observer là người quan sát."),
      order("pack-b2f-6", "Sắp xếp.", "A pencil is a necessity for this quiz.", "Necessity là điều cần."),
    ],
  },
  {
    id: "mo-rong-7",
    title: "Mở rộng B2, phần 7",
    note: "Câu Wiuedu viết để nhắc từ từ obsess đến prime. Không phải giáo trình có bản quyền.",
    activities: [
      choice("pack-b2g-1", "Do not ___ over one wrong answer.", ["obsess", "offend", "outdo"], 0, "Obsess là ám ảnh."),
      fill("pack-b2g-2", "The second page is ___.", ["optional"], "Optional là không bắt buộc."),
      choice("pack-b2g-3", "Her ___ is calm: one page today.", ["outlook", "outback", "outing"], 0, "Outlook là cái nhìn."),
      fill("pack-b2g-4", "Write the date ___.", ["precisely"], "Precisely là chính xác."),
      choice("pack-b2g-5", "The ___ goal is one clear page.", ["prime", "petty", "posh"], 0, "Prime là chính, hàng đầu."),
      order("pack-b2g-6", "Sắp xếp.", "A short answer is preferable.", "Preferable là đáng chọn hơn."),
    ],
  },
  {
    id: "mo-rong-8",
    title: "Mở rộng B2, phần 8",
    note: "Câu Wiuedu viết để nhắc từ từ priority đến seesaw. Không phải giáo trình có bản quyền.",
    activities: [
      choice("pack-b2h-1", "Set one ___: a single page.", ["priority", "privilege", "prospect"], 0, "Priority là ưu tiên."),
      fill("pack-b2h-2", "She returned the book ___.", ["promptly"], "Promptly là ngay, đúng giờ."),
      choice("pack-b2h-3", "The library is a quiet ___.", ["refuge", "reggae", "relay"], 0, "Refuge là nơi yên."),
      fill("pack-b2h-4", "___, write the date.", ["Secondly"], "Secondly là thứ hai."),
      choice("pack-b2h-5", "The ___ in the yard is empty.", ["seesaw", "scooter", "salon"], 0, "Seesaw là bập bênh."),
      order("pack-b2h-6", "Sắp xếp.", "The route to school is one bus.", "Route là lộ trình."),
    ],
  },
  {
    id: "mo-rong-9",
    title: "Mở rộng B2, phần 9",
    note: "Câu Wiuedu viết để nhắc từ từ segment đến tanned. Không phải giáo trình có bản quyền.",
    activities: [
      choice("pack-b2i-1", "Color one ___: the blue part.", ["segment", "seminar", "servant"], 0, "Segment là một đoạn."),
      fill("pack-b2i-2", "A ___ apology names the mistake.", ["sincere"], "Sincere là chân thành."),
      choice("pack-b2i-3", "The ___ in the yard is new.", ["skateboard", "skylark", "sparrow"], 0, "Skateboard là ván trượt."),
      fill("pack-b2i-4", "The ___ on the chart are one row of numbers.", ["statistics"], "Statistics là số liệu."),
      choice("pack-b2i-5", "The ___ traveler just came from a walk.", ["tanned", "tame", "tan"], 0, "Tanned là rám nắng."),
      order("pack-b2i-6", "Sắp xếp.", "The seminar lasts twenty minutes.", "Seminar là buổi thảo luận."),
    ],
  },
  {
    id: "mo-rong-10",
    title: "Mở rộng B2, phần 10",
    note: "Câu Wiuedu viết để nhắc từ từ tatter đến violate. Không phải giáo trình có bản quyền.",
    activities: [
      choice("pack-b2j-1", "The ___ shows one moon in the lesson.", ["telescope", "thermometer", "torch"], 0, "Telescope là kính thiên văn."),
      fill("pack-b2j-2", "The ___ of the essay is one word.", ["theme"], "Theme là chủ đề."),
      choice("pack-b2j-3", "Do not ___ a classmate.", ["threaten", "tolerate", "tiptoe"], 0, "Threaten là doạ."),
      fill("pack-b2j-4", "The ___ has three sides.", ["triangle"], "Triangle là hình tam giác."),
      choice("pack-b2j-5", "Do not ___ the library rule.", ["violate", "vanish", "venture"], 0, "Violate là vi phạm."),
      order("pack-b2j-6", "Sắp xếp.", "The treaty in the chapter is one signed page.", "Treaty là hiệp ước."),
    ],
  },
  {
    id: "mo-rong-11",
    title: "Mở rộng B2, phần 11",
    note: "Câu Wiuedu viết để nhắc từ từ virtually đến zoom. Không phải giáo trình có bản quyền.",
    activities: [
      choice("pack-b2k-1", "The hall is ___ empty.", ["virtually", "visibly", "vigorously"], 0, "Virtually là gần như."),
      fill("pack-b2k-2", "A ___ is finishing the date.", ["virtue"], "Virtue là đức tốt."),
      choice("pack-b2k-3", "The ___ in the story carries one book.", ["widow", "villager", "voter"], 0, "Widow là người goá."),
      fill("pack-b2k-4", "A ___ has black and white stripes.", ["zebra"], "Zebra là ngựa vằn."),
      choice("pack-b2k-5", "The ___ on the camera is one button.", ["zoom", "zip", "yacht"], 0, "Zoom là nút phóng to."),
      order("pack-b2k-6", "Sắp xếp.", "The yacht in the photo is a boat.", "Yacht là du thuyền."),
    ],
  },
  {
    id: "nghe-moi",
    title: "Nghe thêm",
    note: "Sáu câu Wiuedu viết. Giọng đọc lấy từ trình duyệt, không phải file ghi âm.",
    activities: [
      listen("pack-hear-1", "Nghe và chọn nghĩa.", "The library closes at six.", ["Thư viện đóng lúc sáu giờ.", "Thư viện mở cả đêm.", "Sách nằm dưới bàn."], 0, "Closes at six là đóng lúc sáu giờ."),
      listen("pack-hear-2", "Nghe và chọn nghĩa.", "Please hold the handrail.", ["Hãy nắm tay vịn.", "Hãy bỏ túi ra.", "Hãy ngồi xuống sàn."], 0, "Handrail là tay vịn."),
      listen("pack-hear-3", "Nghe và chọn nghĩa.", "A short note is enough.", ["Một ghi chú ngắn là đủ.", "Cần viết ba trang.", "Đừng ghi gì cả."], 0, "Enough là đủ."),
      listen("pack-hear-4", "Nghe và chọn nghĩa.", "She left her notebook on the chair.", ["Cô ấy để vở trên ghế.", "Cô ấy mang vở về nhà.", "Ghế nằm trong cặp."], 0, "Left ... on the chair là để trên ghế."),
      listen("pack-hear-5", "Nghe và chọn nghĩa.", "The bus is late, so we walk.", ["Xe buýt trễ nên chúng tôi đi bộ.", "Xe buýt đến sớm.", "Chúng tôi đợi ở nhà."], 0, "So nối lý do với việc đi bộ."),
      listen("pack-hear-6", "Nghe và chọn nghĩa.", "Read the line, then answer.", ["Đọc dòng đó, rồi trả lời.", "Bỏ qua dòng đó.", "Chỉ nghe, không đọc."], 0, "Then là rồi, bước tiếp theo."),
    ],
  },
  {
    id: "bep-a1",
    title: "Trà và trái cây",
    note: "Câu gốc của Wiuedu cho từ A1 chưa vào unit. Không phải giáo trình.",
    activities: [
      choice("pack-bep-1", "She cuts the mango with a ___.", ["knife", "cup", "hat"], 0, "Knife là dao."),
      fill("pack-bep-2", "There is ___ in the tea.", ["honey"], "Honey là mật ong."),
      fill("pack-bep-3", "The tea needs a little ___.", ["sugar"], "Sugar là đường."),
      choice("pack-bep-4", "Lemon nghĩa là gì?", ["chanh", "xoài", "bơ"], 0, "Lemon là chanh. Mango là xoài. Butter là bơ."),
      order("pack-bep-5", "Sắp xếp.", "The butter and the salt are near the bread.", "Salt là muối. Butter là bơ."),
      choice("pack-bep-6", "A ___ of tea, please.", ["cup", "knife", "mango"], 0, "Cup là tách."),
    ],
  },
  {
    id: "goi-a2",
    title: "Gói hàng",
    note: "Câu gốc của Wiuedu cho từ A2 chưa vào unit. Không phải giáo trình.",
    activities: [
      choice("pack-goi-1", "The ___ is near the door.", ["package", "omelet", "brake"], 0, "Package là gói hàng."),
      fill("pack-goi-2", "Read the ___ on the package.", ["label"], "Label là nhãn."),
      choice("pack-goi-3", "Delivery nghĩa là gì?", ["giao hàng", "giấy phép", "áo mưa"], 0, "Delivery là giao hàng."),
      fill("pack-goi-4", "Please ___ the package.", ["wrap"], "Wrap là gói."),
      order("pack-goi-5", "Sắp xếp.", "The badge is on the trolley.", "Badge là thẻ đeo. Trolley là xe đẩy."),
      choice("pack-goi-6", "She pays with one ___, then leaves a voicemail.", ["coin", "liter", "stove"], 0, "Coin là đồng xu. Voicemail là hộp thư thoại."),
    ],
  },
  {
    id: "ca-b1",
    title: "Ca làm",
    note: "Câu gốc của Wiuedu cho từ B1 chưa vào unit. Không phải giáo trình.",
    activities: [
      choice("pack-ca-1", "Her ___ is in the morning.", ["shift", "pipe", "helmet"], 0, "Shift là ca làm."),
      fill("pack-ca-2", "The ___ is not big.", ["bonus"], "Bonus là tiền thưởng."),
      choice("pack-ca-3", "Balance nghĩa là gì?", ["số dư", "chủ nhà", "lốp xe"], 0, "Balance là số dư."),
      fill("pack-ca-4", "Workers ___ one hour on Friday.", ["contribute"], "Contribute là đóng góp."),
      order("pack-ca-5", "Sắp xếp.", "The applicant takes a brochure.", "Applicant là ứng viên. Brochure là tờ gấp."),
      choice(
        "pack-ca-6",
        "This job is a good ___, but the hours are a ___.",
        ["opportunity / challenge", "refund / pump", "deposit / plug"],
        0,
        "Opportunity là cơ hội. Challenge là thử thách.",
      ),
    ],
  },
];

export const packById = new Map(practicePacks.map((pack) => [pack.id, pack]));

export const packActivities = practicePacks.flatMap((pack) => pack.activities);
