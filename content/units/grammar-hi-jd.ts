import { article, choice, fill, order } from "@/content/build";

export const hiJdGrammar = [
  article({
    slug: "a2-articles-specific-reference-hi-jd", level: "A2", titleVi: "A, an, the và danh từ nói chung", titleEn: "articles and reference",
    summary: "Dùng a/an cho danh từ đếm được số ít chưa xác định; dùng the khi người nghe nhận ra vật cụ thể; thường bỏ mạo từ với danh từ số nhiều hoặc không đếm được khi nói chung.",
    paragraphs: [
      "A/an thường giới thiệu một danh từ đếm được số ít lần đầu. Chọn a hay an theo âm đầu của từ kế tiếp, không chỉ theo chữ cái: a university, an hour. Khi nhắc lại cùng vật hoặc nói về thứ đã xác định, dùng the.",
      "Khi nói về một nhóm nói chung, thường dùng danh từ số nhiều hoặc không đếm được mà không có mạo từ: Buses are useful. Water is important. Khi nói về nhóm cụ thể đã được xác định, dùng the: The buses outside the station are full.",
    ],
    examples: [
      { en: "We found a café near the station. The café had a quiet garden.", vi: "Chúng tôi tìm thấy một quán cà phê gần ga. Quán đó có khu vườn yên tĩnh." },
      { en: "An assistant showed us the entrance.", vi: "Một nhân viên chỉ cho chúng tôi lối vào." },
      { en: "Public buses stop outside the library.", vi: "Xe buýt công cộng dừng bên ngoài thư viện." },
    ],
    mistake: { wrong: "She is an university student.", right: "She is a university student.", why: "University bắt đầu bằng âm /j/, một phụ âm, nên dùng a." },
    exercises: [
      choice("g-a2-articles-hi-jd-1", "We waited for ___ bus that stops beside the clinic.", ["the", "a", "an", "—"], 0, "The route clause identifies a particular bus."),
      fill("g-a2-articles-hi-jd-2", "My sister works as ___ assistant at the travel desk.", ["an"], "Assistant begins with a vowel sound, so use an."),
      choice("g-a2-articles-hi-jd-3", "Choose the sentence about transport in general.", ["Bicycles are useful in this town.", "The bicycles are useful in this town.", "A bicycles are useful in this town.", "An bicycle is useful in this town."], 0, "A plural noun without an article can refer to bicycles as a general category."),
      order("g-a2-articles-hi-jd-4", "Arrange the words into a correct sentence.", "The receipt is in the blue folder.", "The refers to a particular receipt known from the context."),
    ],
  }),
  article({
    slug: "a2-count-uncount-quantifiers-hi-jd", level: "A2", titleVi: "Danh từ đếm được, không đếm được và lượng từ", titleEn: "count nouns, uncount nouns and quantity",
    summary: "Dùng many/few với danh từ đếm được số nhiều, much/little với danh từ không đếm được; some và any thay đổi theo loại câu và ý định giao tiếp.",
    paragraphs: [
      "Danh từ đếm được có thể đi với a/an ở số ít và có dạng số nhiều: one ticket, two tickets. Danh từ không đếm được thường không thêm -s và không dùng trực tiếp với a/an: some luggage, useful information.",
      "How many hỏi số lượng danh từ đếm được; how much hỏi lượng của danh từ không đếm được. A lot of dùng được với cả hai. Trong lời mời hoặc yêu cầu, some thường phù hợp: Would you like some water?",
    ],
    examples: [
      { en: "How many bags are in the storage room?", vi: "Có bao nhiêu túi trong phòng chứa đồ?" },
      { en: "We do not have much time before the train leaves.", vi: "Chúng ta không có nhiều thời gian trước khi tàu chạy." },
      { en: "Could I have some information about the route?", vi: "Tôi có thể xin một ít thông tin về tuyến đường không?" },
    ],
    mistake: { wrong: "There are many luggage in the hall.", right: "There is a lot of luggage in the hall.", why: "Luggage là danh từ không đếm được trong cách dùng này." },
    exercises: [
      choice("g-a2-quantity-hi-jd-1", "How ___ chairs should we put beside the desk?", ["many", "much", "little", "any"], 0, "Chairs is a plural count noun; use how many."),
      choice("g-a2-quantity-hi-jd-2", "There is not ___ information on the old sign.", ["much", "many", "few", "a few"], 0, "Information is uncountable here; use much in a negative sentence."),
      fill("g-a2-quantity-hi-jd-3", "Would you like ___ tea while you wait?", ["some"], "Some is common in offers."),
      order("g-a2-quantity-hi-jd-4", "Arrange the words into a correct sentence.", "We have a few seats near the window.", "A few is used with plural count nouns and means a small number."),
    ],
  }),
  article({
    slug: "a2-past-continuous-incident-hi-jd", level: "A2", titleVi: "Past continuous và past simple trong một sự việc", titleEn: "past continuous and past simple in an event",
    summary: "Past continuous nêu việc đang diễn ra tại một thời điểm trong quá khứ; past simple thường nêu sự việc ngắn xảy ra trong lúc đó.",
    paragraphs: [
      "Dùng was/were + V-ing cho hoạt động đang tiếp diễn tại một mốc quá khứ. Dùng past simple cho hành động đã xảy ra và kết thúc. Hai thì có thể đặt cùng câu để cho thấy một hành động xen vào hành động đang diễn ra.",
      "When và while có thể kết nối hai sự việc; lựa chọn thì phụ thuộc vào trình tự và ý nghĩa, không phải chỉ vào một từ báo hiệu. So sánh: When we arrived, Jo was cooking (đã nấu trước đó) với When we arrived, Jo cooked (bắt đầu nấu sau khi chúng tôi đến).",
    ],
    examples: [
      { en: "While we were waiting for the bus, it started to rain.", vi: "Trong lúc chúng tôi đợi xe buýt, trời bắt đầu mưa." },
      { en: "I was reading the map when the driver called.", vi: "Tôi đang xem bản đồ thì tài xế gọi." },
      { en: "They were walking home at eight last night.", vi: "Tối qua lúc tám giờ họ đang đi bộ về nhà." },
    ],
    mistake: { wrong: "I read the map when the driver was calling me once.", right: "I was reading the map when the driver called me.", why: "Hành động đang diễn ra làm nền; cuộc gọi là sự việc xảy ra xen vào." },
    exercises: [
      fill("g-a2-past-event-hi-jd-1", "While Mai ___ at the stop, the bus arrived. (wait)", ["was waiting"], "Use past continuous for the activity already in progress."),
      choice("g-a2-past-event-hi-jd-2", "I ___ my suitcase when I found the missing ticket.", ["was packing", "packed", "am packing", "have packed"], 0, "Packing was in progress when the discovery happened."),
      choice("g-a2-past-event-hi-jd-3", "Which sentence says that the rain began during the walk?", ["It started to rain while we were walking.", "It was starting to rain after we had walked yesterday.", "It starts to rain while we walked.", "It has started raining while we are walking."], 0, "The past simple event started during the past continuous activity."),
      order("g-a2-past-event-hi-jd-4", "Arrange the words into a correct sentence.", "The guests arrived while we were setting the table.", "The arrival was a completed event during the ongoing preparation."),
    ],
  }),
  article({
    slug: "a2-prepositions-place-time-hi-jd", level: "A2", titleVi: "Giới từ chỉ nơi chốn và thời gian", titleEn: "prepositions of place and time",
    summary: "At thường nêu điểm hoặc giờ cụ thể; in nêu không gian bên trong, tháng/năm hoặc buổi; on nêu bề mặt và ngày cụ thể.",
    paragraphs: [
      "Với địa điểm, at thường định vị tại một điểm hoặc nơi diễn ra hoạt động; in nói vật/người ở bên trong một không gian hoặc khu vực; on nói vị trí trên bề mặt. Một số địa danh đi với giới từ theo quy ước nên cần học theo cụm.",
      "Với thời gian, at thường đi với giờ, on với ngày, in với tháng/năm và một số khoảng thời gian trong ngày. Không thêm giới từ trước các trạng từ như today, tomorrow, next week khi chúng đứng trực tiếp trước cụm thời gian.",
    ],
    examples: [
      { en: "The help desk is at the main entrance.", vi: "Quầy hỗ trợ ở lối vào chính." },
      { en: "Our train leaves at 8.15 on Friday.", vi: "Tàu của chúng tôi chạy lúc 8 giờ 15 vào thứ Sáu." },
      { en: "The workshop takes place in July.", vi: "Buổi thực hành diễn ra vào tháng Bảy." },
    ],
    mistake: { wrong: "The meeting is in Monday at 9.", right: "The meeting is on Monday at 9.", why: "Dùng on với ngày cụ thể và at với giờ cụ thể." },
    exercises: [
      choice("g-a2-prep-hi-jd-1", "The bus leaves ___ 7.30.", ["at", "on", "in", "to"], 0, "Use at with a specific clock time."),
      choice("g-a2-prep-hi-jd-2", "The information board is ___ the wall beside the door.", ["on", "at", "in", "between"], 0, "Use on for a surface."),
      fill("g-a2-prep-hi-jd-3", "We usually travel more in August than ___ winter.", ["in"], "Use in with seasons and months."),
      order("g-a2-prep-hi-jd-4", "Arrange the words into a correct sentence.", "The group will meet at the station on Tuesday.", "Use at for the meeting point and on for the day."),
    ],
  }),
  article({
    slug: "a2-gerund-infinitive-hi-jd", level: "A2", titleVi: "Động từ theo sau bởi V-ing hoặc to + động từ", titleEn: "verbs followed by -ing or infinitive",
    summary: "Một số động từ thường nhận V-ing, một số nhận to-infinitive; có động từ nhận cả hai với ý nghĩa khác nhau nên cần học theo mẫu.",
    paragraphs: [
      "Sau enjoy, finish và một số động từ khác thường dùng V-ing: enjoy travelling, finish reading. Sau plan, hope và một số động từ khác thường dùng to + động từ nguyên mẫu: plan to travel, hope to visit.",
      "Một số động từ nhận cả hai dạng nhưng ý nghĩa đổi: stop doing something là dừng hoạt động đó; stop to do something là tạm dừng việc khác để làm một việc. Luôn xét nghĩa của cả câu thay vì học một danh sách đuôi máy móc.",
    ],
    examples: [
      { en: "They enjoy travelling by train.", vi: "Họ thích đi bằng tàu hỏa." },
      { en: "I hope to visit the coastal centre next month.", vi: "Tôi hy vọng thăm trung tâm ven biển vào tháng tới." },
      { en: "We stopped to check the map.", vi: "Chúng tôi dừng lại để xem bản đồ." },
    ],
    mistake: { wrong: "She enjoys to walk to work.", right: "She enjoys walking to work.", why: "Enjoy thường được theo sau bởi V-ing." },
    exercises: [
      fill("g-a2-gerund-hi-jd-1", "The visitors finished ___ the short form. (complete)", ["completing"], "Finish is followed by an -ing form."),
      fill("g-a2-gerund-hi-jd-2", "We plan ___ the museum by bus. (reach)", ["to reach"], "Plan is followed by a to-infinitive."),
      choice("g-a2-gerund-hi-jd-3", "Why did the walkers stop to read the notice?", ["They paused in order to read it.", "They ended the activity of reading it.", "They finished reading it earlier.", "They avoided reading it."], 0, "Stop to do something means pause another activity for that purpose."),
      order("g-a2-gerund-hi-jd-4", "Arrange the words into a correct sentence.", "The students hope to finish the survey today.", "Hope is followed by a to-infinitive."),
    ],
  }),
  article({
    slug: "b1-present-perfect-finished-time-hi-jd", level: "B1", titleVi: "Present perfect và mốc thời gian đã kết thúc", titleEn: "present perfect and finished time",
    summary: "Present perfect nối kinh nghiệm hoặc kết quả quá khứ với hiện tại; past simple dùng với mốc quá khứ đã kết thúc như yesterday hoặc in 2024.",
    paragraphs: [
      "Present perfect có dạng have/has + past participle. Thì này thường nói về trải nghiệm tính đến hiện tại, việc vừa xảy ra có kết quả hiện tại, hoặc khoảng thời gian chưa kết thúc. Ever, never, just, yet và so far thường đi cùng các cách dùng này.",
      "Past simple nêu sự kiện tại thời điểm quá khứ đã kết thúc. Không dùng present perfect với yesterday, last year hoặc at 9 o'clock this morning khi thời điểm đó đã qua. Với today hoặc this week, cách chọn thì phụ thuộc việc khoảng thời gian được xem là còn tiếp diễn hay đã kết thúc.",
    ],
    examples: [
      { en: "I have visited the archive twice this month.", vi: "Tháng này tôi đã đến kho lưu trữ hai lần." },
      { en: "We booked the room yesterday.", vi: "Hôm qua chúng tôi đã đặt phòng." },
      { en: "Have you ever travelled alone?", vi: "Bạn đã từng đi du lịch một mình chưa?" },
    ],
    mistake: { wrong: "They have arrived last night.", right: "They arrived last night.", why: "Last night là mốc quá khứ đã kết thúc, nên dùng past simple." },
    exercises: [
      choice("g-b1-perfect-time-hi-jd-1", "We ___ the new route last Saturday.", ["tested", "have tested", "has tested", "are testing"], 0, "Last Saturday is a finished past time."),
      fill("g-b1-perfect-time-hi-jd-2", "I ___ in a youth hostel before. (stay)", ["have stayed"], "Use have + past participle for an experience up to now."),
      choice("g-b1-perfect-time-hi-jd-3", "Choose a sentence that uses present perfect with a current result.", ["I have lost my ticket, so I cannot enter.", "I lose my ticket yesterday.", "I had lost my ticket tomorrow.", "I am losing my ticket last week."], 0, "The lost ticket has a result now: the speaker cannot enter."),
      order("g-b1-perfect-time-hi-jd-4", "Arrange the words into a correct sentence.", "The class has completed three surveys so far.", "So far links completed work with the period up to now."),
    ],
  }),
  article({
    slug: "b1-defining-relative-clauses-hi-jd", level: "B1", titleVi: "Mệnh đề quan hệ xác định", titleEn: "defining relative clauses",
    summary: "Mệnh đề quan hệ xác định cho biết chính xác người, vật hoặc nơi chốn nào đang được nói tới; không đặt dấu phẩy ngăn với danh từ chính.",
    paragraphs: [
      "Who thường chỉ người; which chỉ vật; where chỉ nơi; whose chỉ sở hữu. That có thể thay who hoặc which trong nhiều mệnh đề xác định. Mệnh đề này là phần cần thiết để nhận ra danh từ được nói đến.",
      "Có thể lược bỏ đại từ quan hệ khi nó làm tân ngữ trong mệnh đề, nhưng không lược bỏ khi nó làm chủ ngữ. Đọc cả hai vế để kiểm tra ai thực hiện động từ và đối tượng nào đang được xác định.",
    ],
    examples: [
      { en: "The guide who checked our tickets works at the station.", vi: "Người hướng dẫn đã kiểm tra vé của chúng tôi làm việc ở nhà ga." },
      { en: "This is the room where the workshop will take place.", vi: "Đây là căn phòng nơi buổi thực hành sẽ diễn ra." },
      { en: "The forms that we completed are on the desk.", vi: "Những mẫu đơn chúng tôi đã điền nằm trên bàn." },
    ],
    mistake: { wrong: "The bus, that stops by the clinic, is late.", right: "The bus that stops by the clinic is late.", why: "Mệnh đề đang xác định chuyến xe nào, nên không dùng dấu phẩy." },
    exercises: [
      choice("g-b1-relative-hi-jd-1", "The student ___ organised the survey will present the results.", ["who", "where", "whose", "when"], 0, "Who refers to the person doing the organising."),
      fill("g-b1-relative-hi-jd-2", "That is the office ___ we applied for a travel card.", ["where"], "Where refers to a place."),
      choice("g-b1-relative-hi-jd-3", "Choose the defining relative clause with no comma.", ["The route that crosses the park is closed.", "The route, that crosses the park, is closed.", "The route, which crosses the park is closed.", "The route where crosses the park is closed."], 0, "The clause identifies which route is closed."),
      order("g-b1-relative-hi-jd-4", "Arrange the words into a correct sentence.", "The form that you need is beside the printer.", "The clause that you need identifies the relevant form."),
    ],
  }),
  article({
    slug: "b1-reported-questions-hi-jd", level: "B1", titleVi: "Tường thuật câu hỏi", titleEn: "reported questions",
    summary: "Câu hỏi gián tiếp dùng trật tự chủ ngữ–động từ; câu hỏi yes/no thường bắt đầu bằng if hoặc whether sau động từ tường thuật.",
    paragraphs: [
      "Trong câu hỏi gián tiếp, đưa từ để hỏi (where, when, why, how) vào đầu mệnh đề rồi dùng trật tự chủ ngữ + động từ. Không đảo trợ động từ như câu hỏi trực tiếp: She asked where the bus stopped, không phải where did the bus stop.",
      "Với câu hỏi yes/no, dùng if hoặc whether. Có thể lùi thì khi động từ tường thuật ở quá khứ và thông tin không còn được trình bày như hiện tại trực tiếp; một số sự thật vẫn đúng có thể giữ thì hiện tại.",
    ],
    examples: [
      { en: "The visitor asked where the ticket office was.", vi: "Vị khách hỏi quầy vé ở đâu." },
      { en: "Mai asked whether the bus stopped at the hospital.", vi: "Mai hỏi liệu xe buýt có dừng ở bệnh viện không." },
      { en: "The teacher asked what time the library opened.", vi: "Giáo viên hỏi thư viện mở cửa lúc mấy giờ." },
    ],
    mistake: { wrong: "He asked where was the entrance.", right: "He asked where the entrance was.", why: "Mệnh đề câu hỏi gián tiếp dùng trật tự câu kể." },
    exercises: [
      choice("g-b1-reported-q-hi-jd-1", "Choose the correct report: “Where does the train stop?”", ["She asked where the train stopped.", "She asked where did the train stop.", "She asked where stopped the train.", "She asked where the train does stopped."], 0, "Reported questions use subject–verb order."),
      fill("g-b1-reported-q-hi-jd-2", "They asked ___ the room was available. (yes/no)", ["if", "whether"], "If or whether introduces a reported yes/no question."),
      choice("g-b1-reported-q-hi-jd-3", "“What time does check-in begin?” → He asked what time ___.", ["check-in began", "did check-in begin", "began check-in?", "does check-in began"], 0, "Use statement word order and backshift the past reporting context."),
      order("g-b1-reported-q-hi-jd-4", "Arrange the words into a correct sentence.", "I asked whether the café accepted cards.", "Whether introduces the indirect yes/no question; the clause is not inverted."),
    ],
  }),
  article({
    slug: "b1-passive-process-hi-jd", level: "B1", titleVi: "Câu bị động để tập trung vào quy trình", titleEn: "passive voice for processes",
    summary: "Dùng be + past participle khi muốn tập trung vào vật chịu tác động, quy trình hoặc kết quả; đổi thì trên be và giữ past participle.",
    paragraphs: [
      "Câu bị động thường dùng khi người thực hiện không rõ, không quan trọng hoặc phần thông tin khác cần đứng ở vị trí nổi bật. Chuyển tân ngữ của câu chủ động thành chủ ngữ mới, rồi dùng be phù hợp với thì + past participle.",
      "Tác nhân có thể được thêm sau by nếu người thực hiện quan trọng. Không phải động từ nào cũng lập bị động được: động từ không có tân ngữ thường không có vật để đưa lên làm chủ ngữ.",
    ],
    examples: [
      { en: "The forms are checked at the service desk.", vi: "Các mẫu đơn được kiểm tra tại quầy dịch vụ." },
      { en: "A new footpath was opened last month.", vi: "Một lối đi bộ mới được mở tháng trước." },
      { en: "The survey results will be shared next week.", vi: "Kết quả khảo sát sẽ được chia sẻ vào tuần tới." },
    ],
    mistake: { wrong: "The route opened by the council last month.", right: "The route was opened by the council last month.", why: "Quá khứ bị động cần was/were + past participle." },
    exercises: [
      choice("g-b1-passive-hi-jd-1", "Choose the passive form: Staff check the bags at reception.", ["The bags are checked at reception.", "The bags checked at reception.", "The bags are checking at reception.", "The bags have check at reception."], 0, "Present simple passive uses am/is/are + past participle."),
      fill("g-b1-passive-hi-jd-2", "The bridge ___ last year. (repair)", ["was repaired"], "Use was + past participle for a singular subject in the past."),
      choice("g-b1-passive-hi-jd-3", "The weekly figures ___ online tomorrow.", ["will be published", "will publish", "are publish", "will been published"], 0, "Future passive uses will be + past participle."),
      order("g-b1-passive-hi-jd-4", "Arrange the words into a correct sentence.", "The damaged signs were replaced on Monday.", "Past simple passive uses were + past participle with the plural subject signs."),
    ],
  }),
  article({
    slug: "b1-conditionals-unless-hi-jd", level: "B1", titleVi: "Điều kiện có thể xảy ra và unless", titleEn: "real conditionals and unless",
    summary: "First conditional thường dùng hiện tại đơn trong mệnh đề if và will/can/must ở mệnh đề kết quả; unless gần nghĩa if not.",
    paragraphs: [
      "Dùng first conditional cho tình huống tương lai được xem là có thể xảy ra: If it rains, we will move inside. Mệnh đề if thường dùng hiện tại đơn dù nói về tương lai. Mệnh đề kết quả có thể dùng will, can, may hoặc động từ mệnh lệnh tùy ý định.",
      "Unless thường thay cho if ... not: Unless the gate is open, use the side entrance. Tránh thêm not vào mệnh đề unless nếu ý nghĩa cần là “nếu không”, vì như vậy có thể đảo ngược điều kiện.",
    ],
    examples: [
      { en: "If the bus is late, we will call the office.", vi: "Nếu xe buýt đến muộn, chúng tôi sẽ gọi văn phòng." },
      { en: "You can borrow a map if you leave your name.", vi: "Bạn có thể mượn bản đồ nếu để lại tên." },
      { en: "Unless the path is dry, wear suitable shoes.", vi: "Nếu lối đi chưa khô, hãy mang giày phù hợp." },
    ],
    mistake: { wrong: "If the weather will improve, we will walk.", right: "If the weather improves, we will walk.", why: "Mệnh đề if diễn tả điều kiện tương lai thường dùng hiện tại đơn." },
    exercises: [
      fill("g-b1-unless-hi-jd-1", "If the train ___ on time, we will reach the meeting by nine. (arrive)", ["arrives"], "Use present simple in the if-clause."),
      choice("g-b1-unless-hi-jd-2", "You will not see the garden ___ you walk past the blue gate.", ["unless", "because", "although", "during"], 0, "Unless means if not; the route must pass the blue gate."),
      choice("g-b1-unless-hi-jd-3", "Choose the correct first conditional.", ["If we have enough time, we can visit the archive.", "If we will have enough time, we can visit the archive.", "If we had enough time yesterday, we visit the archive.", "If we have enough time, we visited the archive tomorrow."], 0, "The if-clause uses present simple and the result can use can."),
      order("g-b1-unless-hi-jd-4", "Arrange the words into a correct sentence.", "Unless the desk is open, leave the form in the blue box.", "Unless introduces a negative condition; the result clause gives an instruction."),
    ],
  }),
  article({
    slug: "b1-future-arrangements-hi-jd", level: "B1", titleVi: "Will, going to và hiện tại tiếp diễn cho tương lai", titleEn: "future choices and arrangements",
    summary: "Will thường nêu quyết định tức thời hoặc dự đoán; going to thường nêu ý định đã có hoặc dự đoán có căn cứ; hiện tại tiếp diễn thường nêu lịch hẹn đã sắp xếp.",
    paragraphs: [
      "Các dạng tương lai có thể chồng lấn; lựa chọn thường phụ thuộc góc nhìn của người nói. Will hay dùng cho quyết định đưa ra ngay lúc nói, lời hứa hoặc dự đoán. Be going to thường diễn tả ý định đã có hoặc dự đoán dựa trên dấu hiệu hiện tại.",
      "Hiện tại tiếp diễn thường diễn tả một sắp xếp đã xác nhận, đặc biệt khi có thời gian và địa điểm: We are meeting at six at the station. Không nên dạy các dấu hiệu như luật tuyệt đối; hãy xét ngữ cảnh và thông tin người nói đã biết.",
    ],
    examples: [
      { en: "The phone is ringing. I will answer it.", vi: "Điện thoại đang reo. Tôi sẽ nghe máy." },
      { en: "They are going to repaint the room during the break.", vi: "Họ dự định sơn lại căn phòng trong kỳ nghỉ." },
      { en: "We are meeting the guide at the west entrance at ten.", vi: "Chúng tôi gặp hướng dẫn viên ở lối vào phía tây lúc mười giờ." },
    ],
    mistake: { wrong: "I am meet the tutor tomorrow at three.", right: "I am meeting the tutor tomorrow at three.", why: "Sắp xếp có thời gian cụ thể dùng be + V-ing." },
    exercises: [
      choice("g-b1-future-hi-jd-1", "The screen is blank. I ___ the help desk now. (decision made now)", ["will call", "am calling yesterday", "called", "have called tomorrow"], 0, "Will can express a decision made at the moment of speaking."),
      choice("g-b1-future-hi-jd-2", "Look at those dark clouds. It ___ soon.", ["is going to rain", "rains yesterday", "has rained tomorrow", "was raining next week"], 0, "Going to can express a prediction based on present evidence."),
      fill("g-b1-future-hi-jd-3", "We ___ the course adviser at 2 p.m. on Thursday. (meet)", ["are meeting"], "A confirmed arrangement with a specific time can use present continuous."),
      order("g-b1-future-hi-jd-4", "Arrange the words into a correct sentence.", "I am going to apply for the summer placement.", "Going to expresses an intention already formed."),
    ],
  }),
  article({
    slug: "b1-adjectives-ed-ing-hi-jd", level: "B1", titleVi: "Tính từ kết thúc bằng -ed và -ing", titleEn: "adjectives ending in -ed and -ing",
    summary: "Tính từ -ed thường mô tả cảm nhận của người/vật có cảm xúc; tính từ -ing mô tả điều gây ra cảm xúc.",
    paragraphs: [
      "Interested, tired, confused và excited thường mô tả cảm nhận của người: I am interested. Interesting, tiring, confusing và exciting thường mô tả sự vật hoặc hoạt động tạo ra cảm nhận đó: The talk is interesting.",
      "Một vật, con vật hoặc tổ chức cũng có thể được mô tả bằng dạng -ed nếu cách dùng tự nhiên nói về trạng thái bị tác động. Hãy xác định vai trò trong ngữ cảnh thay vì chỉ nhìn chủ ngữ là người hay vật.",
    ],
    examples: [
      { en: "The directions were confusing, so the visitors felt confused.", vi: "Hướng dẫn gây rối nên khách tham quan cảm thấy bối rối." },
      { en: "We were surprised by the short travel time.", vi: "Chúng tôi ngạc nhiên vì thời gian di chuyển ngắn." },
      { en: "The children were excited about the science display.", vi: "Các em nhỏ hào hứng với khu trưng bày khoa học." },
    ],
    mistake: { wrong: "I am interesting in public transport.", right: "I am interested in public transport.", why: "Interested mô tả cảm nhận của người; interesting mô tả thứ tạo ra sự quan tâm." },
    exercises: [
      choice("g-b1-ed-ing-hi-jd-1", "The long delay was ___. Everyone felt tired.", ["tiring", "tired", "tire", "tires"], 0, "The delay caused the feeling, so use the -ing adjective."),
      fill("g-b1-ed-ing-hi-jd-2", "The children were ___ by the wildlife display. (interest)", ["interested"], "Use the -ed form for the feeling of the children."),
      choice("g-b1-ed-ing-hi-jd-3", "Choose the natural sentence.", ["The instructions were confusing.", "The instructions were confused.", "The instructions felt confusing people.", "The instructions confusedly."], 0, "Confusing describes something that makes people confused."),
      order("g-b1-ed-ing-hi-jd-4", "Arrange the words into a correct sentence.", "I felt disappointed when the trip was cancelled.", "Disappointed describes how the speaker felt."),
    ],
  }),
];
