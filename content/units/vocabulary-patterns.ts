import { choice, fill, lesson, match, order, write } from "@/content/build";

export const b2VerbPatternUnits = [
  lesson({
    id: "b2-verb-preposition-patterns", track: "cefr", level: "B2",
    title: "Verbs travel with prepositions", titleVi: "Động từ đi cùng giới từ",
    goal: "Ghi nhớ động từ cùng giới từ và dùng cụm trong tình huống mới; sau giới từ có thể dùng danh từ hoặc -ing.",
    words: ["adapt-to", "appeal-to", "arrive-at", "complain-about", "contribute-to", "cope-with", "emerge-from", "engage-in", "insist-on", "object-to", "prepare-for", "recover-from", "refer-to", "resort-to", "separate-from", "specialise-in", "succeed-in", "take-part-in", "turn-to", "vote-for", "work-towards", "be-eligible-for", "be-familiar-with", "be-prepared-for"],
    grammarSlug: "b2-verb-preposition-patterns", readingId: "read-b2-verbs-in-company",
    dialogue: [
      { speaker: "An", line: "I keep writing rely for when I mean rely on.", vi: "Mình cứ viết rely for thay vì rely on." },
      { speaker: "Vy", line: "Keep the whole pattern in your notes. A preposition can also be followed by -ing.", vi: "Ghi cả mẫu vào vở. Sau giới từ cũng có thể dùng -ing." },
      { speaker: "An", line: "So I can say: We succeeded in finding a quieter room?", vi: "Vậy mình có thể nói: We succeeded in finding a quieter room?" },
      { speaker: "Vy", line: "Exactly. Then make a new example, rather than memorising only a translation.", vi: "Đúng rồi. Sau đó tự đặt câu mới, đừng chỉ học bản dịch." },
    ],
    activities: [
      choice("b2-vp-1", "The revised instructions should appeal ___ new volunteers.", ["to", "for", "with", "from"], 0, "Appeal to means attract or interest someone.", "vocab"),
      fill("b2-vp-2", "The class succeeded ___ finding a quieter place.", ["in"], "Succeed in is followed by a noun or -ing.", "vocab"),
      match("b2-vp-3", "Nối động từ với giới từ.", [{ left: "cope", right: "with" }, { left: "refer", right: "to" }, { left: "prepare", right: "for" }, { left: "recover", right: "from" }], "vocab"),
      choice("b2-vp-4", "Which phrase means “nỗ lực hướng tới một mục tiêu”?", ["work towards a goal", "work from a goal", "work about a goal", "work with a goal"], 0, "Work towards describes effort directed at a goal.", "vocab"),
      fill("b2-vp-5", "The editor insisted ___ checking the source date.", ["on"], "Insist on takes a noun or -ing form.", "vocab"),
      order("b2-vp-6", "Sắp xếp thành câu đúng.", "The team adapted to the new timetable.", "Adapt to is followed by the thing or situation that changes.", "vocab"),
      choice("b2-vp-7", "A learner can ___ a dictionary when a phrase is unfamiliar.", ["turn to", "turn from", "turn at", "turn over"], 0, "Turn to someone or something means seek help or information from it.", "vocab"),
      write("b2-vp-8", "Viết 60 từ về một kỹ năng mới. Dùng ít nhất ba cụm động từ + giới từ trong bài.", 60, "Gợi ý: prepare for, engage in, cope with, succeed in."),
    ],
    checkpoint: [
      choice("b2-vp-c1", "Visitors complained ___ the unclear room numbers.", ["about", "to", "for", "with"], 0, "Complain about names the issue.", "vocab"),
      fill("b2-vp-c2", "The workshop contributes ___ a shared glossary.", ["to"], "Contribute to means help bring about a result.", "vocab"),
      choice("b2-vp-c3", "Choose the correct phrase.", ["be familiar with a tool", "be familiar to a tool", "be familiar for a tool", "be familiar on a tool"], 0, "Be familiar with something means know it well.", "vocab"),
      match("b2-vp-c4", "Nối cụm với nghĩa.", [{ left: "recover from", right: "trở lại bình thường sau" }, { left: "be eligible for", right: "đủ điều kiện nhận/tham gia" }, { left: "arrive at a decision", right: "đi đến quyết định" }, { left: "separate A from B", right: "tách A khỏi B" }], "vocab"),
    ],
  }),
];

export const c1AcademicPatternUnits = [
  lesson({
    id: "c1-academic-verb-patterns", track: "cefr", level: "C1",
    title: "Verbs for weighing evidence", titleVi: "Động từ diễn đạt quan hệ bằng chứng",
    goal: "Dùng chính xác động từ và giới từ để nêu quan hệ, nguồn gốc, điều kiện và giới hạn của một nhận định.",
    words: ["account-for", "attribute-to", "be-indicative-of", "be-consistent-with", "be-distinct-from", "be-contingent-on", "be-inherent-in", "be-integral-to", "be-aligned-with", "be-at-odds-with", "be-grounded-in", "be-incompatible-with", "be-prone-to", "coincide-with", "conform-to", "correspond-to", "derive-from", "differentiate-between", "hinge-on", "interfere-with", "stem-from", "substitute-for", "draw-on", "reconcile-with"],
    grammarSlug: "c1-reporting-verb-patterns", readingId: "read-c1-revising-a-brief",
    dialogue: [
      { speaker: "Linh", line: "Can we attribute the shorter queue to the new sign?", vi: "Mình có thể quy hàng chờ ngắn hơn cho biển mới không?" },
      { speaker: "Minh", line: "Only if the observations support that. Right now, the result is consistent with the idea, but it does not prove it.", vi: "Chỉ khi quan sát ủng hộ điều đó. Hiện kết quả phù hợp với giả thuyết nhưng chưa chứng minh." },
      { speaker: "Linh", line: "Then I will report what we measured and what the conclusion hinges on.", vi: "Vậy mình sẽ báo cáo điều đã đo và kết luận phụ thuộc vào điều gì." },
      { speaker: "Minh", line: "Good. That keeps the wording aligned with the evidence.", vi: "Tốt. Cách viết như vậy tương xứng với bằng chứng." },
    ],
    activities: [
      choice("c1-vp-1", "The team could not ___ the difference to the sign alone.", ["attribute", "coincide", "conform", "substitute"], 0, "Attribute a difference to a factor means identify it as a possible cause.", "vocab"),
      fill("c1-vp-2", "The conclusion hinges ___ whether both sessions used the same entrance.", ["on"], "Hinge on means depend decisively on.", "vocab"),
      match("c1-vp-3", "Nối cụm với nghĩa.", [{ left: "be grounded in", right: "be based on" }, { left: "be at odds with", right: "conflict with" }, { left: "derive from", right: "originate in" }, { left: "draw on", right: "use as a source" }], "vocab"),
      choice("c1-vp-4", "Which phrase means “be a necessary part of”?", ["be integral to", "be distinct from", "be prone to", "be contingent on"], 0, "Integral to means essential as part of a whole.", "vocab"),
      fill("c1-vp-5", "A second survey may shed light on what the first result was consistent ___.", ["with"], "Consistent with identifies a compatible pattern or explanation.", "vocab"),
      order("c1-vp-6", "Sắp xếp thành câu đúng.", "The recommendation is grounded in three observation logs.", "Grounded in states the basis for the recommendation.", "vocab"),
      choice("c1-vp-7", "A small sample may be prone ___ larger fluctuations.", ["to", "for", "with", "on"], 0, "Prone to is followed by a noun or -ing form.", "vocab"),
      write("c1-vp-8", "Viết 80 từ đánh giá một kết quả khảo sát nhỏ. Dùng ít nhất bốn cụm trong bài.", 80, "Nêu điều quan sát được, giới hạn và điều kết luận còn phụ thuộc vào."),
    ],
    checkpoint: [
      choice("c1-vp-c1", "The two labels correspond ___ different stages of the route.", ["to", "with", "about", "from"], 0, "Correspond to means match or represent.", "vocab"),
      fill("c1-vp-c2", "The explanation may stem ___ two versions of the schedule.", ["from"], "Stem from means originate in.", "vocab"),
      choice("c1-vp-c3", "Which wording signals a decisive dependency?", ["hinges on", "is distinct from", "is prone to", "draws on"], 0, "Hinge on marks the condition on which a conclusion depends.", "vocab"),
      match("c1-vp-c4", "Nối cụm với quan hệ.", [{ left: "be contingent on", right: "depend on a condition" }, { left: "interfere with", right: "make an activity harder" }, { left: "differentiate between", right: "show how two things differ" }, { left: "substitute for", right: "take the place of" }], "vocab"),
    ],
  }),
];

export const b2AdjectivePatternUnits = [
  lesson({
    id: "b2-adjective-preposition-patterns", track: "cefr", level: "B2",
    title: "Adjectives with their prepositions", titleVi: "Tính từ đi cùng giới từ",
    goal: "Ghi nhớ tính từ cùng giới từ và dùng cụm với danh từ hoặc dạng -ing trong câu mới.",
    words: ["accustomed-to", "afraid-of", "amazed-by", "angry-about", "anxious-about", "associated-with", "available-for", "aware-of", "capable-of", "committed-to", "concerned-about", "confident-in", "conscious-of", "dependent-on", "disappointed-with", "enthusiastic-about", "equal-to", "famous-for", "free-from", "good-at", "grateful-for", "impressed-by", "independent-of", "interested-in", "keen-on", "pleased-with", "proud-of", "relevant-to", "responsible-for", "satisfied-with", "sensitive-to", "similar-to"],
    grammarSlug: "b2-adjective-preposition-complements", readingId: "read-b2-adjectives-in-context",
    dialogue: [
      { speaker: "Mai", line: "I wrote interested about the archive project.", vi: "Mình viết interested about về dự án lưu trữ." },
      { speaker: "Son", line: "Use interested in, and keep the adjective with its preposition in your notes.", vi: "Dùng interested in; hãy ghi tính từ cùng giới từ." },
      { speaker: "Mai", line: "Then I can say interested in checking the old route records?", vi: "Vậy mình có thể nói interested in checking the old route records không?" },
      { speaker: "Son", line: "Yes. After a preposition, use a noun phrase or an -ing form.", vi: "Đúng. Sau giới từ dùng cụm danh từ hoặc dạng -ing." },
    ],
    activities: [
      choice("b2-ap-1", "The sensor is capable ___ recording one reading every hour.", ["of", "to", "with", "for"], 0, "Capable of is followed by a noun or an -ing form.", "vocab"),
      fill("b2-ap-2", "The new map is similar ___ the one at the north gate.", ["to"], "The standard pattern is similar to.", "vocab"),
      match("b2-ap-3", "Nối tính từ với giới từ.", [{ left: "aware", right: "of" }, { left: "keen", right: "on" }, { left: "grateful", right: "for" }, { left: "responsible", right: "for checking" }], "vocab"),
      choice("b2-ap-4", "The library is committed ___ improving access to its notices.", ["to", "for", "with", "about"], 0, "Committed to is followed by a noun or an -ing form.", "vocab"),
      fill("b2-ap-5", "The briefing is relevant ___ both entrances.", ["to"], "Relevant to means connected with the topic or person.", "vocab"),
      order("b2-ap-6", "Sắp xếp thành câu đúng.", "Each volunteer is responsible for checking one section.", "Responsible for can be followed by a noun or an -ing form.", "vocab"),
      choice("b2-ap-7", "The draft should be free ___ unexplained abbreviations.", ["from", "of", "with", "to"], 0, "Free from means without something unwanted.", "vocab"),
      write("b2-ap-8", "Viết 60 từ về một địa điểm bạn muốn giới thiệu. Dùng ba tính từ đi cùng giới từ.", 60, "Gợi ý: suitable for, famous for, interested in hoặc aware of."),
    ],
    checkpoint: [
      choice("b2-ap-c1", "The team was pleased ___ the clearer version.", ["with", "of", "at", "to"], 0, "The usual phrase is pleased with.", "vocab"),
      fill("b2-ap-c2", "Several readers were concerned ___ the narrow doorway.", ["about"], "Concerned about introduces the issue causing concern.", "vocab"),
      choice("b2-ap-c3", "Choose the standard phrase.", ["good at spotting details", "good on spotting details", "good for spotting details", "good with spotting details"], 0, "Good at is followed by an activity or area of skill.", "vocab"),
      match("b2-ap-c4", "Nối cụm với nghĩa.", [{ left: "independent of", right: "not controlled by" }, { left: "dependent on", right: "affected by a condition" }, { left: "amazed by", right: "very surprised at" }, { left: "satisfied with", right: "content with a result" }], "vocab"),
    ],
  }),
];

export const c1DiscoursePatternUnits = [
  lesson({
    id: "c1-discourse-patterns", track: "cefr", level: "C1",
    title: "Patterns for qualified arguments", titleVi: "Cụm diễn đạt lập luận có điều kiện",
    goal: "Dùng cụm nối để nêu tương phản, điều kiện, mục đích và giới hạn mà không khẳng định quá mức.",
    words: ["in-stark-contrast-to", "in-sharp-contrast-with", "irrespective-of", "regardless-of", "provided-that", "on-condition-that", "in-the-event-of", "for-the-sake-of", "in-response-to", "in-line-with", "in-keeping-with", "in-accordance-with", "in-light-of", "on-the-grounds-that", "in-view-of", "by-virtue-of", "insofar-as", "to-the-extent-that", "with-regard-to", "as-opposed-to", "in-the-wake-of", "in-the-absence-of", "in-conjunction-with", "with-the-exception-of", "for-the-purpose-of", "with-a-view-to", "in-favour-of", "on-balance", "in-principle", "at-the-expense-of", "to-that-end", "by-contrast"],
    grammarSlug: "c1-contrast-concession-patterns", readingId: "read-c1-evaluating-two-proposals",
    dialogue: [
      { speaker: "Editor", line: "The first draft says the change succeeded. What does the evidence actually show?", vi: "Bản đầu nói thay đổi đã thành công. Bằng chứng thực sự cho thấy điều gì?" },
      { speaker: "Thu", line: "The second trial improved, but in contrast to the first it included new readers.", vi: "Lần thử thứ hai tốt hơn, nhưng khác lần đầu ở chỗ có người đọc mới." },
      { speaker: "Editor", line: "Good. State that condition, and avoid claiming the result applies irrespective of context.", vi: "Tốt. Hãy nêu điều kiện đó, đừng khẳng định kết quả đúng bất kể bối cảnh." },
      { speaker: "Thu", line: "I will qualify the claim and explain what the next trial is intended to test.", vi: "Tôi sẽ giới hạn nhận định và nói rõ lần thử tiếp theo nhằm kiểm tra điều gì." },
    ],
    activities: [
      fill("c1-disc-1", "The route remained open regardless ___ the weather.", ["of"], "Regardless of is followed by a noun phrase.", "vocab"),
      choice("c1-disc-2", "___ the small sample, the authors limited their conclusion.", ["In light of", "By contrast", "To that end", "On balance"], 0, "In light of introduces a factor considered when reaching a decision.", "vocab"),
      match("c1-disc-3", "Nối cụm với chức năng.", [{ left: "provided that", right: "sets a condition" }, { left: "in response to", right: "introduces a reaction" }, { left: "by contrast", right: "marks a difference" }, { left: "to that end", right: "introduces a purpose" }], "vocab"),
      choice("c1-disc-4", "The panel measured actual use ___ stated preference.", ["as opposed to", "in the wake of", "by virtue of", "with the exception of"], 0, "As opposed to contrasts actual use with a different measure.", "vocab"),
      fill("c1-disc-5", "The proposal was delayed on the grounds ___ its cost was unknown.", ["that"], "On the grounds that introduces a reason followed by a clause.", "vocab"),
      order("c1-disc-6", "Sắp xếp thành câu đúng.", "In stark contrast to the first trial, the second included new readers.", "The opening phrase establishes the point of comparison.", "vocab"),
      choice("c1-disc-7", "The dataset may be shared, provided ___ personal details are removed.", ["that", "what", "which", "where"], 0, "Provided that introduces a condition.", "vocab"),
      write("c1-disc-8", "Viết 80 từ so sánh hai kết quả khảo sát, nêu một điều kiện và một giới hạn.", 80, "Có thể dùng by contrast, in light of, provided that hoặc to the extent that."),
    ],
    checkpoint: [
      choice("c1-disc-c1", "___ of one late entry, the records covered the full week.", ["With the exception", "In conjunction", "In accordance", "By virtue"], 0, "With the exception of names the one item not included.", "vocab"),
      fill("c1-disc-c2", "The checklist is in line ___ the access policy.", ["with"], "The established pattern is in line with.", "vocab"),
      choice("c1-disc-c3", "Which phrase means “after considering both sides”?", ["on balance", "in the wake of", "in the absence of", "in the event of"], 0, "On balance introduces an overall judgement after weighing points.", "vocab"),
      match("c1-disc-c4", "Nối cụm với nghĩa.", [{ left: "irrespective of", right: "without being affected by" }, { left: "in conjunction with", right: "together with" }, { left: "at the expense of", right: "with a harmful trade-off" }, { left: "in principle", right: "as a general agreement" }], "vocab"),
    ],
  }),
];
