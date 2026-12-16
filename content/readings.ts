import { fill, match, mcq } from "@/content/build";
import { wavePassages } from "@/content/wave-readings";
import { b2EverydayPassages } from "@/content/readings-b2-everyday";
import { c1EvidencePassages } from "@/content/readings-c1-evidence";
import { c1PublicSystemsPassages } from "@/content/readings-c1-public-systems";
import { lexicalDepthPassages } from "@/content/readings-lexical-depth";
import { vocabularyPatternPassages } from "@/content/readings-vocabulary-patterns";
import { nextPatternPassages } from "@/content/readings-patterns-next";
import { vocabularyEGHHPassages } from "@/content/readings-vocabulary-eg-hh";
import { vocabularyHiJdPassages } from "@/content/readings-a2-b1-hi-jd";
import { vocabularyIkLrPassages } from "@/content/readings-b2-c1-ik-lr";
import type { Passage } from "@/content/types";

export const passages: Passage[] = [
  {
    id: "read-market",
    level: "A1",
    title: "At the market",
    titleVi: "Ở chợ",
    text: "Mai goes to the market in the morning. She buys rice, eggs and some tea. The fish is cheap today. She is hungry, so she eats a little bread. Then she walks home. Her kitchen is small, but the window is open and the room is cool. She puts the rice on the table and the key next to the bag.",
    questions: [
      mcq("read-market-1", "Mai mua gì?", ["cá và trà", "một cái vé", "một cái giường"], 0, "Bài nói rice, eggs, tea và fish."),
      mcq("read-market-2", "Cô ấy đói thì làm gì?", ["ăn một ít bánh mì", "ngủ ở chợ", "đi tàu"], 0, "She eats a little bread."),
      mcq("read-market-3", "Chìa khóa ở đâu?", ["cạnh túi", "trên giường", "ở ga"], 0, "Next to the bag."),
    ],
  },
  {
    id: "read-bus",
    level: "A1",
    title: "The bus",
    titleVi: "Chuyến xe buýt",
    text: "Nam needs a ticket. The station is near the park. He looks at the map and turns left. The bus is blue. It is not late today. A woman asks, Where is the hospital? Nam says, It is on the right, near the school. She says thank you. Nam sits down and reads a small book.",
    questions: [
      mcq("read-bus-1", "Nhà ga ở đâu?", ["gần công viên", "trong bệnh viện", "trên bàn"], 0, "Near the park."),
      mcq("read-bus-2", "Xe buýt màu gì?", ["đỏ", "xanh dương", "đen"], 1, "The bus is blue."),
      mcq("read-bus-3", "Bệnh viện ở phía nào?", ["bên phải", "trên tàu", "trong chợ"], 0, "On the right."),
    ],
  },
  {
    id: "read-weekend",
    level: "A2",
    title: "A quiet Sunday",
    titleVi: "Một chủ nhật yên",
    text: "Last Sunday Hoa did not go to the beach. She stayed at home because she was tired. In the morning she cooked rice and eggs. Then she watched a short movie. It was not famous, but it was fun. In the afternoon she walked to the market. She bought milk and bread. Two years ago she visited Hue, and she still talks about that trip.",
    questions: [
      mcq("read-weekend-1", "Vì sao Hoa ở nhà?", ["vì mệt", "vì quên vé", "vì biển đóng"], 0, "Because she was tired."),
      mcq("read-weekend-2", "Buổi chiều cô ấy làm gì?", ["đi bộ ra chợ", "bay vào Đà Nẵng", "gặp bác sĩ"], 0, "Walked to the market."),
      mcq("read-weekend-3", "Chuyến Huế là khi nào?", ["chủ nhật này", "hai năm trước", "tối qua"], 1, "Two years ago."),
    ],
  },
  {
    id: "read-clinic",
    level: "A2",
    title: "A short visit",
    titleVi: "Một lần khám ngắn",
    text: "Minh has a cough and a headache. He has an appointment at two. The nurse says he should rest and drink water. The doctor gives him medicine. Minh should take it after dinner. He should not go to work tomorrow. The pharmacy is opposite the clinic, between the bank and a small shop. Minh is worried, but the doctor says he will feel better soon.",
    questions: [
      mcq("read-clinic-1", "Minh bị gì?", ["ho và đau đầu", "đau chân", "mất hộ chiếu"], 0, "A cough and a headache."),
      mcq("read-clinic-2", "Uống thuốc lúc nào?", ["sau bữa tối", "trước khi chạy", "chỉ buổi sáng"], 0, "After dinner."),
      mcq("read-clinic-3", "Nhà thuốc ở đâu?", ["đối diện phòng khám", "trong bệnh viện lớn", "ở sân bay"], 0, "Opposite the clinic."),
    ],
  },
  {
    id: "read-trip",
    level: "A2",
    title: "Have you been there?",
    titleVi: "Bạn đã đến đó chưa?",
    text: "Ha has been to Hoi An twice. She has already tried the local cake. Her brother has never been there. He has not booked a hotel yet. They are going to travel by train next month. Ha hopes the weather is good. She tells him to bring his passport and to check the calendar. Maybe they will reserve a quiet room near the river.",
    questions: [
      mcq("read-trip-1", "Ha đã đến Hội An mấy lần?", ["chưa lần nào", "hai lần", "mười lần"], 1, "Twice."),
      mcq("read-trip-2", "Anh trai đã đặt khách sạn chưa?", ["rồi", "chưa", "khách sạn hết phòng"], 1, "Has not booked yet."),
      mcq("read-trip-3", "Họ sẽ đi bằng gì?", ["tàu", "máy bay", "taxi cả quãng"], 0, "By train."),
    ],
  },
  {
    id: "read-cafe",
    level: "B1",
    title: "Too noisy",
    titleVi: "Ồn quá",
    text: "Lan and Ha are in a cafe near the station. In Lan's opinion, the room is too noisy. Ha agrees. Although the coffee is good, they cannot hear each other. Lan suggests another place. She prefers a quiet room to a famous one. Ha says, Could you ask for the bill? The waiter is polite. They decide to walk to the library instead. It is not far, and it is free.",
    questions: [
      mcq("read-cafe-1", "Vấn đề của quán là gì?", ["ồn", "cà phê dở", "đóng cửa"], 0, "Too noisy."),
      mcq("read-cafe-2", "Họ quyết định đi đâu?", ["thư viện", "sân bay", "bệnh viện"], 0, "Walk to the library."),
      mcq("read-cafe-3", "Although trong bài nối với ý nào?", ["cà phê ngon nhưng không nghe được nhau", "quán rẻ nên họ ở lại"], 0, "Although the coffee is good, they cannot hear."),
    ],
  },
  {
    id: "read-river",
    level: "B1",
    title: "The river",
    titleVi: "Dòng sông",
    text: "There is too much plastic in the river near the market. There are also too many bottles on the bank. A small group meets every Sunday. They reuse bags and recycle paper. They do not have enough bins, so they bring their own. Their goal is simple: reduce waste and protect the water. Last year they planted twenty trees. It is a small result, but the habit is growing. If more people join, the bank will be cleaner.",
    questions: [
      mcq("read-river-1", "Họ thiếu gì?", ["thùng rác", "nước", "cây đã trồng"], 0, "Not enough bins."),
      mcq("read-river-2", "Năm ngoái họ làm gì?", ["trồng 20 cây", "xây cầu", "đóng chợ"], 0, "Planted twenty trees."),
      mcq("read-river-3", "If more people join... là điều kiện nào?", ["loại 1, kết quả sẽ sạch hơn", "việc đã xảy ra năm ngoái"], 0, "If + hiện tại, will + kết quả."),
    ],
  },
  {
    id: "read-city",
    level: "B2",
    title: "City or town",
    titleVi: "Phố hay tỉnh",
    text: "People tend to say the city is expensive. To some extent, that claim is fair. Rents are high, and the streets are noisy. Despite this, many young workers stay. They can walk to work, whereas their parents prefer a quieter town. One factor is time. A long commute has an impact on sleep. The choice is somewhat personal. A city is not better for everyone, but it is a reasonable option if your job is there.",
    questions: [
      mcq("read-city-1", "Despite this nói về việc gì vẫn xảy ra?", ["người trẻ vẫn ở lại phố", "mọi người chuyển về tỉnh", "giá nhà giảm"], 0, "Despite the cost and noise, they stay."),
      mcq("read-city-2", "Whereas đối lập ai với ai?", ["người trẻ đi bộ được và bố mẹ thích tỉnh", "hai mức lương", "hai nhà ga"], 0, "Workers whereas parents."),
      mcq("read-city-3", "Bài có nói phố hợp với tất cả không?", ["có", "không"], 1, "Not better for everyone."),
    ],
  },
  {
    id: "read-noise",
    level: "B2",
    title: "One issue",
    titleVi: "Một vấn đề",
    text: "The main issue on this street is noise at night. One factor is the cafe that closes late. The impact is significant for people who start work early. A survey of thirty residents is small, but it is still evidence. Most of them wake up at least once. A practical solution is to close the outdoor speakers at 10. The problem is more complex than one rule, yet the policy would be easy to explain. Analyze the hours before you ask for a total ban.",
    questions: [
      mcq("read-noise-1", "Bằng chứng trong bài là gì?", ["một khảo sát 30 người", "một luật đã thông qua", "một biểu đồ quốc gia"], 0, "A survey of thirty residents."),
      mcq("read-noise-2", "Giải pháp được nêu?", ["tắt loa ngoài trời lúc 10 giờ", "đóng cả phố", "cấm ngủ"], 0, "Close the outdoor speakers at 10."),
      mcq("read-noise-3", "Significant ở đây nghĩa là?", ["đáng kể", "không quan trọng", "bất hợp pháp"], 0, "Đủ lớn để ảnh hưởng người đi làm sớm."),
    ],
  },
  {
    id: "read-b2-environment",
    level: "B2",
    title: "A bus plan under review",
    titleVi: "Một kế hoạch xe buýt đang được xem xét",
    text: "Greenhill is a fictional town considering a replacement for its old buses. A local report compares the current fleet with a proposed electric service. It estimates a carbon footprint for each plan, but warns that the result depends on the source of electricity and how full the buses are. Residents ask whether the new service is environmentally friendly across its full supply chain. At the meeting, one person confuses carbon dioxide with carbon monoxide. The report treats them separately: it discusses carbon dioxide as a greenhouse gas related to climate change, while carbon monoxide is described as poisonous. The council has not approved a plan. It will publish its cost and emissions estimates next spring, then invite public comments before making a decision. The mayor says the bus change may be one useful step, but cannot end global warming by itself.",
    questions: [
      mcq("read-b2-environment-1", "What is Greenhill considering?", ["Replacing its old buses with a possible electric service", "Closing every bus route", "Building a new hospital"], 0, "The first sentence says the town is considering replacing its old buses."),
      mcq("read-b2-environment-2", "Why does the report avoid saying the electric plan is automatically cleaner?", ["Its impact depends on the electricity source and passenger numbers", "The report contains no estimates", "The town has already ended global warming"], 0, "The report says the result depends on the source of electricity and how full the buses are."),
      mcq("read-b2-environment-3", "How does the passage distinguish the two gases?", ["Carbon dioxide is discussed as a greenhouse gas; carbon monoxide is poisonous", "Both gases are described as harmless", "Carbon monoxide is the name for climate change"], 0, "The passage gives those two descriptions separately."),
      mcq("read-b2-environment-4", "What will the council most likely do next?", ["Publish estimates and invite public comments", "Approve the plan without sharing any figures", "Remove the current buses tomorrow"], 0, "The last part says estimates will be published before comments and a decision."),
    ],
  },
  {
    id: "read-housing",
    level: "C1",
    title: "A careful claim",
    titleVi: "Một nhận định dè dặt",
    text: "Population growth puts pressure on housing. The decision to build near the river saved some travel time. However, failure to protect the bank may be costly later. There is a tendency to overstate a small reduction in traffic. Perhaps the new road helps, but the evidence is only a six-month count. A cautious interpretation is that the change is relatively limited. Another reading is possible: the loss of trees, not the road, explains why residents remain skeptical.",
    questions: [
      mcq("read-housing-1", "Tác giả có chắc con đường là nguyên nhân chính không?", ["không, giọng dè dặt", "có, chỉ có một nguyên nhân"], 0, "Perhaps, relatively, another reading."),
      mcq("read-housing-2", "Failure trong bài chỉ việc gì?", ["không bảo vệ bờ sông", "không xây nhà", "không đếm xe"], 0, "Failure to protect the bank."),
      mcq("read-housing-3", "Residents remain skeptical nghĩa là?", ["cư dân vẫn hoài nghi", "cư dân đã đồng ý hết", "không còn cư dân"], 0, "Skeptical là chưa tin."),
    ],
  },
  {
    id: "read-library",
    level: "B2",
    title: "Library rules",
    titleVi: "Nội quy thư viện",
    text: "The library opens at 8 on weekdays and at 10 on Sunday. It is closed on Monday. Only members may borrow books. Visitors may read them in the room, but they may not take them home. A student card is enough for membership. The text does not say what the card costs. Last year the library added more seats because the room was often full. It did not add a cafe. Most readers come in the afternoon.",
    questions: [
      mcq("read-library-1", "The library opens at 8 every day.", ["True", "False", "Not Given"], 1, "Chủ nhật 10 giờ, thứ Hai đóng."),
      mcq("read-library-2", "Visitors may take books home.", ["True", "False", "Not Given"], 1, "They may not take them home."),
      mcq("read-library-3", "Membership is popular with tourists.", ["True", "False", "Not Given"], 2, "Bài không nói khách du lịch."),
    ],
  },
  {
    id: "read-memo",
    level: "B1",
    title: "A short memo",
    titleVi: "Một ghi nhớ nội bộ",
    text: "Staff may request reimbursement within 14 days. Receipts are required. Meals over 20 dollars need a manager's note. Please send the form to payroll, not to your supervisor. The branch will close at 3 p.m. on Friday for training. Saturday hours are unchanged. If a payment is overdue, reply to the finance email before Thursday. The canteen will stay open during the training.",
    questions: [
      mcq("read-memo-1", "Nộp hồ sơ sau 20 ngày thì sao?", ["vẫn đúng hạn", "trễ so với 14 ngày", "không cần hóa đơn"], 1, "Within 14 days."),
      mcq("read-memo-2", "Thứ Bảy?", ["đóng cả ngày", "giờ không đổi", "chỉ mở lúc 3 giờ"], 1, "Unchanged."),
      mcq("read-memo-3", "Mẫu đơn gửi cho ai?", ["payroll", "supervisor", "khách"], 0, "Send the form to payroll, not to your supervisor."),
    ],
  },
  {
    id: "read-claim",
    level: "B2",
    title: "A small claim",
    titleVi: "Một nhận định nhỏ",
    text: "Lan read a short note about night buses. The writer asserts that delays accumulate after 9 p.m. That claim is adequate only if the count covers more than one week. Lan does not alter the numbers. She asks whether the sample is arbitrary. One analogy is a single rainy day: it does not prove the whole month. A valid conclusion names its source. It is easy to overlook the buses that arrived on time.",
    questions: [
      mcq("read-claim-1", "Người viết khẳng định điều gì?", ["xe trễ tích lại sau 9 giờ tối", "mưa cả tháng", "Lan sửa số liệu"], 0, "Delays accumulate after 9 p.m."),
      mcq("read-claim-2", "Lan có sửa các con số không?", ["có", "không"], 1, "Lan does not alter the numbers."),
      mcq("read-claim-3", "Phép so sánh một ngày mưa muốn nói gì?", ["một ngày không chứng minh cả tháng", "mưa làm xe luôn đúng giờ", "không cần nguồn"], 0, "A single rainy day does not prove the whole month."),
    ],
  },
  {
    id: "read-seed-bank",
    level: "B2",
    title: "A bank with a living purpose",
    titleVi: "Ngân hàng hạt giống và mục tiêu bảo tồn",
    text: "A seed bank is a conservation facility that stores seeds for future use. It is sometimes compared with a library, but its collections need active care. A label alone cannot keep a seed alive. Staff need to know which plant a sample came from, how it was processed and whether it can still germinate. Different species also respond differently to drying and cold, so one storage recipe cannot be treated as universal.\n\nFor species with orthodox seeds—seeds that tolerate drying and freezing—controlled drying can make long-term storage possible. The Millennium Seed Bank Partnership (MSBP) at Royal Botanic Gardens, Kew, publishes standards for its collections. In those standards, incoming material receives a unique accession number. Collections are dried under controlled conditions, cleaned to remove empty or poorly developed seeds, and checked for purity. For MSBP collections, the standard drying target is about 15% relative humidity at 15°C. After drying, seeds are sealed in airtight containers and kept at approximately -20°C.\n\nCold storage is only one safeguard. The standards call for duplicate collections to be stored at a second, geographically separate facility. A duplicate is a backup if one site loses material; if a collection cannot be duplicated, the reason should be recorded. This matters because a bank must be useful over many years, and every sample is limited. A unique accession number and records of handling allow staff to trace a collection instead of treating a jar as anonymous.\n\nBanks also check whether seeds remain alive. A germination test measures whether seeds can sprout under suitable conditions. The MSBP guidance recommends an initial viability test and later monitoring at intervals of no more than ten years. Testing can show when a collection needs further attention and helps researchers learn how to grow the species.\n\nNot all seeds fit this system. Some are recalcitrant: they do not tolerate the drying required for conventional long-term storage. Others are short-lived or microscopic and need faster processing. Kew’s procedures therefore include exceptions and faster timetables for particular collections. The challenge is not simply to freeze as many seeds as possible. It is to document each sample, preserve it under appropriate conditions and check whether the method is still working.",
    questions: [
      mcq("read-seed-bank-1", "What is the passage mainly about?", ["How supermarkets choose vegetables for sale", "How seed banks preserve, monitor and manage collections", "Why all plant seeds need the same storage conditions"], 1, "The passage covers identification, storage, monitoring and exceptions."),
      mcq("read-seed-bank-2", "What is the purpose of a unique accession number?", ["To show that seeds have already germinated", "To record the temperature of every freezer", "To identify a particular incoming collection"], 2, "Each incoming collection receives a unique accession number."),
      mcq("read-seed-bank-3", "What drying target is given for MSBP collections?", ["About 15% relative humidity at 15°C", "About 15°C at -20% humidity", "-20°C before the seeds are cleaned"], 0, "The passage gives a target of about 15% relative humidity at 15°C."),
      mcq("read-seed-bank-4", "Why are duplicate collections kept at a separate facility?", ["They make germination tests unnecessary", "They provide a backup if material is lost at one site", "They allow every collection to be sold twice"], 1, "The passage explicitly describes a duplicate as a backup."),
      mcq("read-seed-bank-5", "What does a germination test help staff check?", ["Whether a seed has a unique label", "Whether a freezer is geographically separate", "Whether seeds can sprout under suitable conditions"], 2, "The text defines the test as checking if seeds can sprout."),
      mcq("read-seed-bank-6", "Why may some seeds need a different method?", ["Some do not tolerate the drying used for conventional storage", "All seeds become microscopic after cleaning", "The MSBP does not use airtight containers"], 0, "Recalcitrant seeds do not tolerate the required drying."),
      mcq("read-seed-bank-7", "What does the passage say about the MSBP storage conditions?", ["They are required for every seed bank in the world", "They are standards for its collections, not a universal recipe for every species", "They apply only to seeds that have already failed a test"], 1, "The text warns that storage needs differ by species and identifies these as MSBP standards."),
      mcq("read-seed-bank-8", "According to the guidance, how often should viability be monitored after the initial test?", ["Only when a collection is first received", "Every month for all collections", "At intervals of no more than ten years"], 2, "The passage says later monitoring should be no more than ten years apart."),
    ],
  },
  {
    id: "read-salt-marsh",
    level: "B2",
    title: "A marsh is more than a field",
    titleVi: "Đầm lầy mặn không chỉ là một cánh đồng",
    text: "At the edge of the coast, a salt marsh changes its appearance with the tide. Water moves across low ground and then retreats, leaving channels, grasses and soft soil. The regular exchange is part of the habitat rather than an interruption to it. Beneath the surface, the ground may include peat: layers of partly decomposed plant matter mixed with roots and water. Because this soil stays wet and decomposition uses oxygen, some marsh peat contains very little oxygen. Bacteria living in these conditions can produce the sulfur-like smell that visitors often notice. The smell is a feature of the environment, not evidence by itself that a marsh is polluted.\n\nSalt marshes occur around the world, especially in temperate and cooler regions, and often sit inside estuaries where rivers meet the sea. Their plants and soils help shape a coastline over time. Stems slow moving water, which can reduce wave force before it reaches the shore. Plants and roots also trap some sediment carried by the water. This process can help limit erosion, although it cannot stop every storm or prevent every flood. The distinction matters: a marsh is a buffer that changes risk, not a wall that guarantees safety.\n\nThe habitat also supports animals. A national ocean agency reports that more than three quarters of fisheries species use salt marshes at some point for food, shelter or nursery habitat. A nursery is a place where young animals can find conditions that help them grow; it does not mean that every fish spends its entire life in a marsh. The landscape has economic and cultural value too, because fishing, recreation and local traditions may depend on healthy coastal systems. Those connections are one reason restoration plans often involve residents as well as scientists and government offices.\n\nWetlands can also hold water temporarily. The U.S. Environmental Protection Agency describes wetlands as natural buffers that absorb and store floodwater. Its general guidance gives a typical storage estimate of about three acre-feet, or roughly one million gallons, per acre. Actual storage depends on the shape, soil, vegetation and water level of a particular site. A single average cannot predict how much water a specific marsh will hold during a storm. Even so, protecting space where water can spread may reduce pressure on roads and buildings nearby.\n\nHuman changes can interrupt these functions. In some places, people dug drainage networks or built raised banks to make wet ground easier to farm or to alter mosquito habitat. A ditch can move water quickly at first, but old channels may clog when they are no longer maintained. If water remains trapped in the wrong places, the marsh may sink, plants may shift and animals may use different areas. These effects do not occur in exactly the same way everywhere; restoration teams must first understand how water moves through the particular site.\n\nThe word restoration can describe more than one kind of work. The EPA distinguishes re-establishment, which rebuilds a wetland that has been lost, from rehabilitation, which repairs the functions of a wetland that still exists but has been degraded. Protection is different again: it means preventing a healthy wetland from declining. A useful project therefore begins by identifying what has changed and what the community wants to recover. A team might focus on water flow, plant cover, habitat or a combination of goals rather than treating the word restoration as a single construction method.\n\nA case at Parker River National Wildlife Refuge shows how a team can combine methods. Drainage ditches and raised banks were built over several centuries to support crop production and reduce mosquitoes. After maintenance declined, some ditches became blocked. Later storm-surge flooding contributed to sinking marsh ground, changes in vegetation and shifts in where wildlife used the site. In 2021, refuge staff worked on about one hundred acres. The project included shallow channels called runnels to move standing water and restore flow paths, hay placed in ditches to help rebuild peat, and dredged material shaped into nesting habitat for the saltmarsh sparrow.\n\nEach action addressed a different part of the problem. Runnels were intended to improve drainage and reconnect water routes. Adding hay was meant to reduce the number of ditches and rebuild the marsh surface. The dredged material created a particular nesting feature. The case description records what staff did, but it does not report a measured increase in bird numbers or prove that every part of the site returned to its earlier condition. Readers should separate a project's design from evidence about its results. A method may be reasonable and carefully planned while still needing years of observation.\n\nThat is why monitoring is part of restoration rather than an optional final step. EPA guidance encourages programs to set goals, protect existing wetlands, restore area and function, track progress, document results and adjust practices when needed. A team might compare water levels, plant cover or wildlife use across seasons. It can then ask whether the original goal is being met or whether an unexpected effect has appeared. The measurements should match the purpose of the project; counting birds alone would not answer whether a blocked channel now carries water correctly.\n\nA restored marsh is not a machine with one setting. It is a living system shaped by tides, plants, soil, animals and past land use. People can use engineering and local knowledge to help its natural processes work again, but they cannot choose the weather or control every response. Strong plans explain the problem, name the desired functions, use a method suited to that place and keep checking the evidence. In this way, restoration becomes a cycle of learning and adjustment, not a promise that nature will return to an exact earlier picture.",
    questions: [
      mcq("read-salt-marsh-1", "Why can salt-marsh peat contain little oxygen?", ["It is often wet, and decomposition uses oxygen", "The tide removes every plant from the soil", "Salt water prevents bacteria from living there"], 0, "The first paragraph links wet peat and decomposition with low oxygen."),
      mcq("read-salt-marsh-2", "What does the passage mean by nursery habitat?", ["A building where fish are sold", "A place where young animals can find helpful conditions", "A place used by every fish throughout its life"], 1, "The passage explains the term and says animals do not necessarily stay there for life."),
      mcq("read-salt-marsh-3", "What is the difference between re-establishment and rehabilitation?", ["One measures birds; the other measures tides", "One is always voluntary; the other is always required by law", "One rebuilds a lost wetland; the other repairs a degraded one"], 2, "The EPA definitions are stated in paragraph six."),
      mcq("read-salt-marsh-4", "What was dredged material used for at Parker River?", ["A new road across the refuge", "Nesting habitat for the saltmarsh sparrow", "A barrier to stop all storm surge"], 1, "The case description says it was shaped into nesting habitat."),
      mcq("read-salt-marsh-tf-1", "True / False / Not Given: Salt marshes can reduce erosion by buffering waves and trapping sediment.", ["True", "False", "Not Given"], 0, "The passage states both functions in paragraph two."),
      mcq("read-salt-marsh-tf-2", "True / False / Not Given: The Parker River project measured a rise in sparrow numbers after restoration.", ["True", "False", "Not Given"], 2, "The case description records actions but does not give that measurement."),
      mcq("read-salt-marsh-tf-3", "True / False / Not Given: Every salt marsh is located in the United States.", ["True", "False", "Not Given"], 1, "The passage says salt marshes occur around the world."),
      mcq("read-salt-marsh-tf-4", "True / False / Not Given: Wetland restoration always means rebuilding a wetland that has disappeared.", ["True", "False", "Not Given"], 1, "The passage distinguishes re-establishment from rehabilitation."),
      fill("read-salt-marsh-fill-1", "Complete the note with words from the passage: Wet soil with partly decomposed plant matter may form ___.", ["peat"], "The passage defines peat as partly decomposed plant matter mixed with roots and water.", "reading"),
      fill("read-salt-marsh-fill-2", "Complete the note with one word: Shallow channels used at Parker River were called ___.", ["runnels"], "The passage names the channels runnels.", "reading"),
      fill("read-salt-marsh-fill-3", "According to the general estimate, one acre may store roughly one million ___ of water.", ["gallons"], "The EPA estimate in the passage is about one million gallons per acre.", "reading"),
      fill("read-salt-marsh-fill-4", "EPA guidance says teams should track progress, document results and ___ practices when needed.", ["adjust"], "The passage says programs should adjust practices when needed.", "reading"),
      match("read-salt-marsh-match", "Match each feature with the function described in the passage.", [
        { left: "Marsh vegetation", right: "Slows waves and traps sediment" },
        { left: "Wetland storage", right: "Holds some floodwater temporarily" },
        { left: "Runnels", right: "Help restore water flow paths" },
        { left: "Dredged material at Parker River", right: "Creates sparrow nesting habitat" },
      ], "reading"),
    ],
  },
  {
    id: "read-night-light",
    level: "B2",
    title: "When helpful lights become a problem",
    titleVi: "Khi ánh sáng hữu ích trở thành vấn đề",
    text: "Light allows people to move safely after sunset, but it also changes the conditions animals experience at night. For birds that migrate after dark, the difference between a natural night and an illuminated one can matter. The U.S. Fish and Wildlife Service notes that many birds use cues from the moon and stars during their journeys. Their migration is not a short local trip: some birds travel across large regions and must preserve enough energy to reach the next feeding or resting area.\n\nArtificial lights can be visible to migrating birds from a distance. A Fish and Wildlife Service guide says lights may attract birds from as far as five kilometres. After reaching an illuminated area, some birds circle instead of continuing along their route. This extra movement uses energy and may bring them close to buildings, where collision risk rises. The problem can become more serious when low clouds or fog reflect light and make the source more confusing. In such weather, birds may fly lower, so a light that would otherwise be distant can have a stronger effect.\n\nThe consequences are not limited to a single building. A bright site can alter how birds use nearby habitat. If animals avoid an area they would normally use, the change can affect local relationships between species and the places they depend on. Light also reaches coastlines and vessels, where birds feeding or migrating offshore may become disoriented. For this reason, conservation advice often asks people to consider the wider landscape around a lamp, rather than only the patch of pavement it is meant to illuminate.\n\nRisk varies with time. Birds migrate through the night, from dusk toward dawn, and some seasons have more activity than others. The Fish and Wildlife Service highlights spring and fall migration and describes April to May and August to October as periods when lighting deserves special attention. Cloudy or foggy nights during those seasons can increase concern. A city does not need to guess every date: tools such as BirdCast provide migration forecasts that can help building managers decide when to lower or switch off nonessential lights.\n\nTurning a light off is the simplest option when nobody needs it. But there are places where people require lighting for safety, work or access. In those cases, the goal is to use only the amount and direction of light needed. Timers, dimmers and motion sensors can limit the hours a fixture is on. A shield can stop light from shining upward or across the landscape, and lower fixtures can keep illumination near a path rather than in the sky. Closing curtains also reduces light escaping from windows after a building is empty.\n\nColour and brightness matter too. The service recommends considering warmer colours, such as amber or orange, because they are less likely to trigger a behavioural response in several species. Blue-white light is described as less favorable for birds and other wildlife and can contribute more to skyglow. A warmer bulb alone is not a complete solution: a bright amber lamp pointed upward still sends light where it is not needed. Good design combines colour with low intensity, careful placement and a schedule that matches actual use.\n\nResearchers also ask what lighting people prefer in natural areas. One National Park Service collaboration studied a winding path in an arboretum at Pennsylvania State University. It used several stations where light colour and intensity varied; visitors could also choose their own setting at a final station. Participants showed a preference for amber over white light and for lower brightness than some earlier studies had suggested. The result gives park managers information about visitor experience, not a direct measurement of bird survival or collision rates.\n\nThat distinction is important when evidence is used for policy. A preference study can show that people may accept dimmer, warmer lighting in one setting. It cannot prove that every visitor in every park will make the same choice, or that a particular bulb prevents a fixed number of collisions. Wildlife studies need their own observations, and local conditions differ. Parks, coastal communities and city blocks have different levels of background light, different safety requirements and different species. A successful plan must state which outcome it is trying to improve.\n\nThe practical response is therefore not to make every place dark at every hour. It is to reduce light that serves no current purpose, direct the rest toward the intended surface and choose brightness and colour carefully. Managers can compare lighting plans with migration forecasts, record where lights remain on and observe whether wildlife or visitors respond. If the results do not match the goal, the plan can be adjusted. The same principle helps residents: turn off empty-room lights, close blinds and ask whether an outdoor lamp needs to be brighter than the task requires.\n\nNight lighting is a design choice, not an all-or-nothing debate. A street can remain usable while sending less light into the sky. A park can help visitors find a path without illuminating the surrounding habitat. The best decisions are based on the location, season and intended use, then reviewed with evidence. When people treat darkness as a resource that can be managed, they can protect more of the night while still keeping the places they use visible.",
    questions: [
      mcq("read-night-light-1", "Which natural cues are mentioned as useful to migrating birds?", ["Street signs and road markings", "The colour of buildings", "The moon and stars"], 2, "The first paragraph names the moon and stars."),
      mcq("read-night-light-2", "Why can fog or low cloud make artificial light more confusing?", ["Fog makes every light turn off", "Clouds can reflect the light while birds fly lower", "Birds stop migrating whenever it rains"], 1, "The passage links reflected light and lower flight to greater disorientation."),
      mcq("read-night-light-3", "What can migration forecasts help building managers decide?", ["When to reduce nonessential lighting", "Which species live inside each building", "How many lamps a park must install"], 0, "The passage says forecasts can help time lighting changes."),
      mcq("read-night-light-4", "What did the arboretum study measure most directly?", ["The number of birds killed by each bulb", "The distance birds travel during migration", "Visitors' preferences for lighting colour and intensity"], 2, "The study asked participants to express lighting preferences."),
      mcq("read-night-light-yn-1", "Yes / No / Not Given: The writer recommends removing all artificial lights from every place.", ["Yes", "No", "Not Given"], 1, "The writer says the aim is to reduce unnecessary light while keeping needed lighting."),
      mcq("read-night-light-yn-2", "Yes / No / Not Given: The writer believes that a warm-coloured bulb alone guarantees a safe lighting plan.", ["Yes", "No", "Not Given"], 1, "The passage says colour alone is not a complete solution."),
      mcq("read-night-light-yn-3", "Yes / No / Not Given: The writer supports using local evidence when planning changes.", ["Yes", "No", "Not Given"], 0, "The final paragraphs recommend location-specific plans reviewed with evidence."),
      mcq("read-night-light-yn-4", "Yes / No / Not Given: The writer states that the arboretum study reduced bird collisions by a known percentage.", ["Yes", "No", "Not Given"], 2, "The study measured visitor preference, not collision outcomes."),
      fill("read-night-light-fill-1", "Complete with a number and unit from the passage: Lights may attract birds from as far as five ___.", ["kilometres", "kilometers"], "The source describes a distance up to five kilometres.", "reading"),
      fill("read-night-light-fill-2", "Short answer, NO MORE THAN TWO WORDS: Which online tool can managers use to check predicted migration activity?", ["BirdCast"], "The passage names BirdCast as a migration-forecast tool.", "reading"),
      fill("read-night-light-fill-3", "Name one automatic control mentioned: timers, dimmers or motion ___.", ["sensors"], "Motion sensors are one of the listed controls.", "reading"),
      fill("read-night-light-fill-4", "A shield can stop light from shining ___.", ["upward"], "The passage recommends preventing upward light."),
      match("read-night-light-match", "Match each lighting action with its purpose.", [
        { left: "Use a timer", right: "Limit the hours a light is on" },
        { left: "Fit a shield", right: "Keep light from shining upward" },
        { left: "Close curtains", right: "Reduce light escaping through windows" },
        { left: "Choose warmer colours", right: "Reduce behavioural responses in several species" },
      ], "reading"),
    ],
  },
  ...b2EverydayPassages,
  ...wavePassages,
  ...c1EvidencePassages,
  ...c1PublicSystemsPassages,
  ...lexicalDepthPassages,
  ...vocabularyPatternPassages,
  ...nextPatternPassages,
  ...vocabularyEGHHPassages,
  ...vocabularyHiJdPassages,
  ...vocabularyIkLrPassages,
];

export const passageById = new Map(passages.map((passage) => [passage.id, passage]));
