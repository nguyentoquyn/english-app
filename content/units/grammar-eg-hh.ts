import { article, choice, fill, order } from "@/content/build";

export const egHhGrammar = [
  article({
    slug: "b2-phrasal-verb-object-order", level: "B2", titleVi: "Vị trí tân ngữ với cụm động từ", titleEn: "phrasal-verb object order",
    summary: "Cụm động từ tách được có thể đặt danh từ trước hoặc sau tiểu từ; đại từ tân ngữ thường đứng giữa. Cụm không tách được giữ tân ngữ sau giới từ.",
    paragraphs: [
      "Với một số cụm động từ tách được, danh từ có thể đứng sau tiểu từ hoặc giữa động từ và tiểu từ: write the number down / write down the number. Đại từ ngắn như it, them thường đứng giữa: write it down. Không đặt đại từ sau tiểu từ trong mẫu này.",
      "Các cụm động từ–giới từ như look into a report và put up with noise không tách theo cách đó: tân ngữ đứng sau giới từ. Từ điển thường ghi rõ cụm nào tách được; hãy học cụm trong câu, không đoán chỉ từ nghĩa.",
    ],
    examples: [
      { en: "Please write the room number down.", vi: "Vui lòng ghi số phòng lại." },
      { en: "Please write it down before you leave.", vi: "Vui lòng ghi lại trước khi rời đi." },
      { en: "The editor will look into the report.", vi: "Biên tập viên sẽ xem xét báo cáo." },
    ],
    mistake: { wrong: "Please write down it.", right: "Please write it down.", why: "Đại từ tân ngữ đứng giữa động từ và tiểu từ trong cụm tách được này." },
    exercises: [
      choice("g-b2-pvorder-1", "Choose the standard sentence.", ["The editor wrote it down.", "The editor wrote down it.", "The editor down wrote it."], 0, "A pronoun object normally goes between the verb and particle in this separable phrasal verb."),
      fill("g-b2-pvorder-2", "The team will look ___ the missing receipt. (into)", ["into"], "Look into is a verb–preposition combination; its object follows the preposition."),
      choice("g-b2-pvorder-3", "Which sentence uses a noun object correctly?", ["Please turn off the display.", "Please turn the display off.", "Both A and B"], 2, "This separable phrasal verb allows a noun object in either position."),
      order("g-b2-pvorder-4", "Arrange the words into a correct sentence.", "The coordinator will hand the forms in tomorrow.", "A noun object can follow the particle in this pattern."),
    ],
  }),
  article({
    slug: "b2-phrasal-prepositional-verbs", level: "B2", titleVi: "Cụm động từ có cả tiểu từ và giới từ", titleEn: "phrasal-prepositional verbs",
    summary: "Một số cụm gồm động từ + tiểu từ + giới từ; giữ nguyên cả cụm và đặt tân ngữ sau giới từ cuối.",
    paragraphs: [
      "Các cụm như put up with, look forward to và get around to có ba phần. Trong put up with the noise, tân ngữ đứng sau with. Không tách cụm bằng cách đặt tân ngữ ở giữa: put the noise up with không diễn đạt nghĩa này.",
      "Giới từ cuối vẫn nhận danh từ, đại từ hoặc dạng -ing: look forward to the visit / look forward to meeting the group. Ở đây to là giới từ, không phải dấu hiệu của động từ nguyên mẫu.",
    ],
    examples: [
      { en: "The residents put up with road noise for months.", vi: "Cư dân chịu tiếng ồn đường sá suốt nhiều tháng." },
      { en: "We look forward to meeting the new volunteers.", vi: "Chúng tôi mong được gặp các tình nguyện viên mới." },
      { en: "She finally got around to checking the labels.", vi: "Cuối cùng cô ấy cũng thu xếp kiểm tra nhãn." },
    ],
    mistake: { wrong: "We look forward to meet the team.", right: "We look forward to meeting the team.", why: "To là giới từ trong cụm này nên theo sau bằng danh từ hoặc V-ing." },
    exercises: [
      fill("g-b2-pvprep-1", "We look forward to ___ the new route. (test)", ["testing"], "Look forward to takes a noun or an -ing form."),
      choice("g-b2-pvprep-2", "Choose the correct word order.", ["They put up with the delay.", "They put the delay up with.", "They up with put the delay."], 0, "The object follows the final preposition with."),
      fill("g-b2-pvprep-3", "The editor got around ___ updating the directory. (to)", ["to"], "Get around to is followed by a noun or an -ing form."),
      order("g-b2-pvprep-4", "Arrange the words into a correct sentence.", "The group is looking forward to meeting the reviewers.", "Keep look forward to together; the final to is a preposition."),
    ],
  }),
  article({
    slug: "b2-causative-have-get", level: "B2", titleVi: "Nhờ người khác làm việc: have/get something done", titleEn: "causative have and get",
    summary: "Have/get + tân ngữ + quá khứ phân từ diễn tả việc sắp xếp hoặc nhờ dịch vụ thực hiện cho mình.",
    paragraphs: [
      "Dùng have + object + past participle khi nói rằng người nói sắp xếp để dịch vụ hoặc người khác làm việc: We had the sign repaired. Get + object + past participle có nghĩa tương tự và thường thân mật hơn: We got the sign repaired.",
      "Cấu trúc này không nêu rõ người thực hiện nếu người đó không quan trọng. Cần phân biệt với have someone do something (người được nêu làm động từ nguyên mẫu) và get someone to do something (có to).",
    ],
    examples: [
      { en: "The centre had the entrance measured by a surveyor.", vi: "Trung tâm nhờ chuyên viên đo lối vào." },
      { en: "We got the labels printed before the event.", vi: "Chúng tôi cho in nhãn trước sự kiện." },
      { en: "They had a technician check the lift.", vi: "Họ nhờ kỹ thuật viên kiểm tra thang máy." },
    ],
    mistake: { wrong: "We had repaired the sign by a technician.", right: "We had the sign repaired by a technician.", why: "Have + object + past participle nêu vật được xử lý; had repaired là past perfect chủ động." },
    exercises: [
      fill("g-b2-causative-1", "They had the broken light ___ before the meeting. (replace)", ["replaced"], "Use have + object + past participle for an arranged service."),
      choice("g-b2-causative-2", "Choose the causative sentence.", ["We got the notice translated.", "We got translated the notice.", "We got the notice translate."], 0, "The pattern is get + object + past participle."),
      choice("g-b2-causative-3", "Complete: I had a technician ___ the sensor.", ["check", "to check", "checked"], 0, "Have + person + base verb is a different causative pattern."),
      order("g-b2-causative-4", "Arrange the words into a correct sentence.", "The library got the entrance ramp repaired last week.", "Place the object between got and the past participle."),
    ],
  }),
  article({
    slug: "b2-used-to-forms", level: "B2", titleVi: "Used to, be used to và get used to", titleEn: "used-to forms",
    summary: "Used to + động từ nguyên mẫu nói về thói quen/trạng thái quá khứ; be/get used to + danh từ hoặc V-ing nói về sự quen thuộc.",
    paragraphs: [
      "Used to + base verb mô tả thói quen hoặc trạng thái có thật trước đây và thường không còn đúng: The desk used to open late. Câu phủ định và câu hỏi có thể dùng did/didn't + use to.",
      "Be used to có nghĩa đã quen với một điều; get used to nhấn quá trình dần quen. Sau to trong hai cụm này dùng danh từ hoặc V-ing vì to là giới từ: She is used to working early.",
    ],
    examples: [
      { en: "The archive used to close at five.", vi: "Trước đây kho lưu trữ đóng cửa lúc năm giờ." },
      { en: "The new team is used to checking each entry twice.", vi: "Nhóm mới quen với việc kiểm tra mỗi mục hai lần." },
      { en: "It took a week to get used to the revised timetable.", vi: "Mất một tuần để quen với lịch đã chỉnh sửa." },
    ],
    mistake: { wrong: "She is used to work at weekends.", right: "She is used to working at weekends.", why: "Be used to diễn tả trạng thái quen; danh từ hoặc V-ing theo sau giới từ to." },
    exercises: [
      choice("g-b2-usedto-1", "The office ___ open at weekends, but it no longer does.", ["used to", "is used to", "gets used to"], 0, "Used to + base verb describes a past situation that has changed."),
      fill("g-b2-usedto-2", "Mina is used to ___ the early train. (take)", ["taking"], "Be used to is followed by a noun or an -ing form."),
      choice("g-b2-usedto-3", "Choose the sentence about a process of becoming familiar.", ["We are getting used to the new form.", "We used to the new form.", "We get used the new form."], 0, "Get used to describes a process; a noun phrase follows to."),
      order("g-b2-usedto-4", "Arrange the words into a correct sentence.", "The volunteers did not use to record the time.", "After did not, use the base form use to."),
    ],
  }),
  article({
    slug: "c1-inversion-so-such", level: "C1", titleVi: "Đảo ngữ với so và such", titleEn: "inversion with so and such",
    summary: "So + tính từ/trạng từ và such + cụm danh từ có thể được đưa lên đầu để nhấn mạnh, kéo theo đảo trợ động từ–chủ ngữ.",
    paragraphs: [
      "Trong văn phong nhấn mạnh, dùng So + adjective/adverb + auxiliary + subject + that: So clear was the notice that… Với such, đưa cụm such + be + noun phrase lên đầu: Such was the demand that… Đây là cấu trúc trang trọng, thường gặp trong văn viết.",
      "Nếu câu gốc không có trợ động từ, dùng do/does/did theo thì. Sau so là tính từ hoặc trạng từ; sau such là cụm danh từ. Tránh trộn hai khung hoặc đảo chủ ngữ mà quên trợ động từ.",
    ],
    examples: [
      { en: "So clearly did the guide explain the route that few visitors asked for help.", vi: "Hướng dẫn giải thích tuyến đường rõ đến mức ít khách cần trợ giúp." },
      { en: "So useful was the checklist that the team kept it for later trials.", vi: "Danh sách kiểm tra hữu ích đến mức nhóm giữ lại cho các lần thử sau." },
      { en: "Such was the interest in the workshop that a second session was added.", vi: "Mức quan tâm tới buổi học lớn đến nỗi có thêm buổi thứ hai." },
    ],
    mistake: { wrong: "So useful the checklist was that the team kept it.", right: "So useful was the checklist that the team kept it.", why: "Khi so + tính từ đứng đầu để nhấn mạnh, đảo trợ động từ lên trước chủ ngữ." },
    exercises: [
      choice("g-c1-sosuch-1", "Choose the correct inversion.", ["So detailed was the report that it answered the main questions.", "So detailed the report was that it answered the main questions.", "So was detailed the report that it answered the main questions."], 0, "So + adjective is followed by the auxiliary and then the subject."),
      fill("g-c1-sosuch-2", "Such ___ the demand that the organisers opened another room. (be, past)", ["was"], "Such + be + noun phrase can be placed first; the verb agrees with the noun phrase."),
      choice("g-c1-sosuch-3", "Complete: So carefully ___ the team check the figures that it found a duplicate.", ["did", "the team did", "was"], 0, "Use do-support before the subject in this fronted so-adverb construction."),
      order("g-c1-sosuch-4", "Arrange the words into a correct sentence.", "So strong was the evidence that the panel approved a second trial.", "The fronted so + adjective phrase is followed by be + subject."),
    ],
  }),
  article({
    slug: "c1-ellipsis", level: "C1", titleVi: "Lược bỏ phần đã rõ trong câu", titleEn: "ellipsis",
    summary: "Ellipsis lược phần có thể khôi phục từ ngữ cảnh, giúp tránh lặp nhưng vẫn giữ câu dễ hiểu.",
    paragraphs: [
      "Trong câu ghép, có thể lược chủ ngữ hoặc vị ngữ lặp lại khi hai vế có cùng chủ thể: The first team checked the dates and the second (team) checked the labels. Trợ động từ có thể thay cho cả cụm động từ: one group had finished and another had not.",
      "Sau to, có thể lược phần động từ đã nêu nếu ý vẫn rõ: She wanted to (join). Không lược nếu người đọc không biết phần bị bỏ là gì hoặc nếu việc lược làm đổi nghĩa. Hãy đối chiếu hai vế trước khi rút gọn.",
    ],
    examples: [
      { en: "The morning group checked the route, and the afternoon group did too.", vi: "Nhóm buổi sáng kiểm tra tuyến đường, nhóm buổi chiều cũng vậy." },
      { en: "Some readers had seen the notice; others had not.", vi: "Một số độc giả đã xem thông báo; những người khác thì chưa." },
      { en: "Bao wanted to attend the review, but could not.", vi: "Bao muốn dự buổi rà soát nhưng không thể." },
    ],
    mistake: { wrong: "Mai prefers the printed guide, and Lan does.", right: "Mai prefers the printed guide, and Lan does too.", why: "Too clarifies that Lan shares the preference; the auxiliary replaces the repeated verb phrase." },
    exercises: [
      choice("g-c1-ellipsis-1", "Choose the clear elliptical form: The first group had finished; the second ___.", ["had not", "not had", "hadn't finished it all the work"], 0, "The auxiliary had can stand for had finished when the context is clear."),
      fill("g-c1-ellipsis-2", "She wanted to attend the meeting, but was unable ___.", ["to"], "The infinitive marker to can stand in for the understood verb phrase."),
      choice("g-c1-ellipsis-3", "Which sentence avoids unnecessary repetition and remains clear?", ["One team checked the forms and another did too.", "One team checked the forms and another did the forms checked too.", "One team did checked the forms and another too."], 0, "Did too substitutes for the repeated action."),
      order("g-c1-ellipsis-4", "Arrange the words into a correct sentence.", "Some volunteers had read the notice, but others had not.", "The auxiliary had not replaces had not read the notice."),
    ],
  }),
  article({
    slug: "c1-substitution-avoiding-repetition", level: "C1", titleVi: "Dùng từ thay thế để tránh lặp", titleEn: "substitution and avoiding repetition",
    summary: "One/ones, do so, so/not và từ chỉ định có thể thay thế phần đã nêu; cần chọn từ sao cho tham chiếu không mơ hồ.",
    paragraphs: [
      "One/ones thay cho danh từ đếm được đã biết để tránh lặp: the larger map, not the smaller one. Do so thay cho hành động hoặc cụm động từ: If the first team checks the date, the second should do so too.",
      "So/not có thể thay cho mệnh đề trong các cụm như I think so, I hope not. It, this, that và such có thể quy chiếu ý vừa nêu, nhưng người viết cần đảm bảo người đọc biết chính xác điều gì được nhắc lại.",
    ],
    examples: [
      { en: "The first route is narrow; the second one is wider.", vi: "Tuyến đầu hẹp; tuyến thứ hai rộng hơn." },
      { en: "The evening team checked the labels, and the morning team did so too.", vi: "Nhóm buổi tối kiểm tra nhãn, nhóm buổi sáng cũng làm vậy." },
      { en: "Will the desk open early? The coordinator thinks so.", vi: "Quầy có mở sớm không? Điều phối viên nghĩ là có." },
    ],
    mistake: { wrong: "The first map is clearer than the second map one.", right: "The first map is clearer than the second one.", why: "One thay cho danh từ map đã nêu; không lặp danh từ trước one." },
    exercises: [
      choice("g-c1-subst-1", "Choose the best substitution: We need a larger sign, not a smaller ___.", ["one", "do so", "such"], 0, "One replaces the singular count noun sign."),
      fill("g-c1-subst-2", "The first team reviewed the schedule, and the second team did ___ too.", ["so"], "Do so substitutes for the action reviewed the schedule."),
      choice("g-c1-subst-3", "The notice may be out of date. Which follow-up has the clearest reference?", ["This is why the team checked the issue date.", "It is why they checked it.", "That did it."], 0, "This clearly refers to the possibility that the notice is out of date."),
      order("g-c1-subst-4", "Arrange the words into a correct sentence.", "The old labels were faded, so the team printed new ones.", "Ones replaces the plural count noun labels."),
    ],
  }),
  article({
    slug: "c1-fronting-focus", level: "C1", titleVi: "Đưa thành phần lên đầu để tạo trọng tâm", titleEn: "fronting and focus",
    summary: "Fronting đặt thông tin đã biết, tương phản hoặc cần nhấn lên đầu; chỉ một số cấu trúc yêu cầu đảo trợ động từ.",
    paragraphs: [
      "Người viết có thể đưa tân ngữ hoặc cụm giới từ lên đầu để nối với chủ đề đang bàn hoặc tạo tương phản: This part of the route, we have not checked. Trong lời kể, trạng ngữ nơi chốn đôi khi đứng đầu và kéo động từ chỉ vị trí lên trước chủ ngữ: At the entrance stood a noticeboard.",
      "Fronting thông thường không tự động tạo đảo ngữ: This report, we reviewed yesterday. Đảo trợ động từ xuất hiện với một số cấu trúc riêng, chẳng hạn trạng ngữ phủ định hoặc so/such nhấn mạnh. Dùng fronting có chọn lọc để tránh câu nặng hoặc gây mơ hồ.",
    ],
    examples: [
      { en: "This section, the reviewers left for the final meeting.", vi: "Phần này, nhóm rà soát để lại đến cuộc họp cuối." },
      { en: "At the far end of the hall stood a second information desk.", vi: "Ở cuối hành lang có một quầy thông tin thứ hai." },
      { en: "Those figures, we have not verified independently.", vi: "Những con số đó, chúng tôi chưa xác minh độc lập." },
    ],
    mistake: { wrong: "This report did we review yesterday.", right: "This report, we reviewed yesterday.", why: "Ordinary object fronting does not trigger subject–auxiliary inversion." },
    exercises: [
      choice("g-c1-front-1", "Choose ordinary fronting with normal subject–verb order.", ["Those figures, we checked yesterday.", "Those figures did we check yesterday.", "Those figures checked we yesterday."], 0, "Fronting an object for topic or contrast does not itself trigger inversion."),
      choice("g-c1-front-2", "Complete the locative construction: At the entrance ___ a large noticeboard.", ["stood", "a noticeboard stood", "did stood"], 0, "A place phrase may be followed by a verb of position before the subject."),
      fill("g-c1-front-3", "This part of the report, ___ have not checked yet. (we)", ["we"], "A fronted object is followed by the normal subject before the verb."),
      order("g-c1-front-4", "Arrange the words into a correct sentence.", "At the end of the corridor stood a second information desk.", "Locative fronting places the verb of position before the noun subject."),
    ],
  }),
];
