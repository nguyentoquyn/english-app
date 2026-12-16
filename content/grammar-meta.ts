export const grammarMeta: Record<string, { formula: string; signals: string[] }> = {
  "b2-verb-preposition-patterns": {
    formula: "verb + collocating preposition + noun / pronoun / -ing",
    signals: ["learn a verb and its preposition together", "prepositions take noun phrases or -ing forms", "look forward to + noun / -ing"],
  },
  "b2-ing-infinitive-meaning": {
    formula: "verb + -ing / to-infinitive; meaning depends on the selected pattern",
    signals: ["stop doing: end an activity", "stop to do: pause another activity for a purpose", "remember doing: recall a past event", "remember to do: keep a future task in mind"],
  },
  "c1-reporting-verb-patterns": {
    formula: "reporting verb + that-clause / -ing / object + to-infinitive",
    signals: ["acknowledge that", "deny doing", "urge someone to do", "suggest doing / suggest that"],
  },
  "c1-cleft-emphasis": {
    formula: "It + be + focus + that/who + clause; What + clause + be + focus",
    signals: ["use it-clefts to focus a person, time, place or thing", "use what-clefts to foreground an idea or need", "avoid overusing emphasis structures"],
  },
  "b2-word-formation": {
    formula: "Vị trí trong câu + gốc từ + tiền tố/hậu tố phù hợp",
    signals: ["-tion / -ity / -ness thường tạo danh từ", "-ive / -able thường tạo tính từ", "-ly thường tạo trạng từ", "kiểm tra nghĩa và ngoại lệ trong từ điển"],
  },
  "b2-modal-deduction": {
    formula: "must / might / may / could / can't + have + past participle",
    signals: ["must have: suy luận mạnh", "might/may/could have: khả năng", "can't/couldn't have: điều không thể hoặc rất khó đã xảy ra"],
  },
  "a1-be": {
    formula: "I am / He is / You are + danh từ hoặc tính từ",
    signals: ["I, he, she, it, you, we, they", "câu hỏi đưa be lên trước", "not đứng sau be"],
  },
  "a1-there": {
    formula: "There is + số ít / There are + số nhiều",
    signals: ["there", "a / an / some / two", "vị trí: on, near, next to"],
  },
  "a1-some": {
    formula: "I would like + some + danh từ",
    signals: ["would like", "some trong câu mời", "any trong câu phủ định"],
  },
  "a1-time": {
    formula: "at + giờ / on + ngày / in + tháng, năm, buổi",
    signals: ["at 7", "on Monday", "in the morning", "today, tomorrow không thêm giới từ"],
  },
  "a1-job": {
    formula: "be + a/an + nghề số ít",
    signals: ["a trước phụ âm", "an trước nguyên âm", "số nhiều bỏ a/an"],
  },
  "a1-place": {
    formula: "Động từ đầu câu + mốc (Turn left at…)",
    signals: ["turn, go, cross", "at / near / next to", "on the left, on the right"],
  },
  "a2-past": {
    formula: "Chủ ngữ + động từ quá khứ + thời điểm",
    signals: ["yesterday, last week, ago", "động từ có -ed hoặc dạng bất quy tắc", "did trong câu hỏi và phủ định"],
  },
  "a2-compare": {
    formula: "tính từ ngắn-er than / more + tính từ dài + than",
    signals: ["than", "more, less", "the -est, the most"],
  },
  "a2-future": {
    formula: "be going to + động từ / will + động từ",
    signals: ["tomorrow, next", "going to khi đã có kế hoạch", "will khi quyết định lúc nói"],
  },
  "a2-should": {
    formula: "should / shouldn't + động từ nguyên mẫu",
    signals: ["should", "shouldn't", "không thêm to hoặc -s"],
  },
  "a2-place": {
    formula: "Giới từ nơi chốn + danh từ",
    signals: ["in, on, at", "next to, between, opposite", "in front of, behind"],
  },
  "a2-perfect": {
    formula: "have/has + quá khứ phân từ",
    signals: ["ever, never, just, already, yet", "since + mốc", "for + khoảng thời gian"],
  },
  "b1-linkers": {
    formula: "Mệnh đề + because / so / although + mệnh đề",
    signals: ["because nêu lý do", "so nêu kết quả", "although ngược nghĩa với vế sau"],
  },
  "b1-opinion": {
    formula: "I think / In my opinion + mệnh đề",
    signals: ["I think", "in my opinion", "một lý do theo sau"],
  },
  "b1-have-to": {
    formula: "have to / don't have to / must + động từ",
    signals: ["have to là bắt buộc từ bên ngoài", "must là bắt buộc mạnh", "don't have to là không cần, không phải cấm"],
  },
  "b1-quantity": {
    formula: "much / many / a lot of + danh từ",
    signals: ["many với danh từ đếm được", "much với không đếm được", "a few, a little"],
  },
  "b1-if": {
    formula: "If + hiện tại, will + động từ",
    signals: ["if", "will ở mệnh đề kết quả", "không dùng will ngay sau if trong câu điều kiện loại 1"],
  },
  "b1-reported": {
    formula: "said (that) + lùi thì",
    signals: ["said, told", "that có thể bỏ", "đại từ và thì đổi theo người kể"],
  },
  "b2-despite": {
    formula: "Despite + danh từ / Although + mệnh đề",
    signals: ["despite, in spite of", "although, even though", "không dùng but ngay sau despite"],
  },
  "b2-hypothetical": {
    formula: "If + quá khứ, would + động từ",
    signals: ["if + were / quá khứ", "would, could", "nói điều không có thật ở hiện tại"],
  },
  "b2-register": {
    formula: "Chọn từ theo mức trang trọng",
    signals: ["I would be grateful thay cho I want", "please, could", "tránh wanna, gonna trong email"],
  },
  "b2-problem": {
    formula: "The problem is… / One solution is…",
    signals: ["issue, cause, result", "one solution, another option", "however để chuyển ý"],
  },
  "c1-hedge": {
    formula: "perhaps / relatively / tends to + nhận định",
    signals: ["perhaps, relatively, somewhat", "tend to", "tránh always, the only reason"],
  },
  "c1-inversion": {
    formula: "Trạng ngữ phủ định + trợ động từ + chủ ngữ",
    signals: ["never, rarely, little", "not only… but also", "đảo trợ động từ như trong câu hỏi"],
  },
  "c1-nominal": {
    formula: "Danh hóa: the + danh từ + of / that",
    signals: ["the increase in", "the fact that", "động từ biến thành danh từ: decide → decision"],
  },
  "c1-tone": {
    formula: "Chọn từ để giữ hoặc hạ giọng",
    signals: ["somewhat, rather", "I would suggest", "tránh mệnh lệnh trần trong văn trang trọng"],
  },
  "c1-inverted-conditionals": {
    formula: "Should + S + V / Were + S + to V / Had + S + V3",
    signals: ["bỏ if trong văn phong trang trọng", "Should cho điều kiện có thể", "Were ... to cho giả định ít có khả năng", "Had + S + V3 cho điều kiện trái quá khứ"],
  },
  "c1-participle-clauses": {
    formula: "V-ing / V3 / Having + V3, + mệnh đề chính cùng chủ thể",
    signals: ["V-ing thường chủ động", "V3 thường bị động hoặc trạng thái", "Having + V3 nhấn hành động hoàn tất trước", "tránh dangling modifier bằng cách khớp chủ thể"],
  },
  "b2-adjective-preposition-complements": {
    formula: "adjective + dependent preposition + noun phrase / -ing",
    signals: ["aware of", "capable of + -ing", "interested in + noun / -ing", "committed to + noun / -ing"],
  },
  "b2-non-defining-relative-clauses": {
    formula: "noun, who / which / whose / where / when + clause, main clause",
    signals: ["extra information separated by commas", "use who / which / whose / where / when", "do not use that in a non-defining clause"],
  },
  "b2-mixed-conditionals": {
    formula: "If + past perfect, would + base verb (present result); If + past simple, would have + past participle (past result)",
    signals: ["unreal past condition with a present result", "unreal present condition with a past result", "check time reference in both clauses"],
  },
  "c1-advanced-passive-reporting": {
    formula: "It + be + past participle + that-clause; subject + be + past participle + to-infinitive",
    signals: ["is reported that", "is believed to", "is believed to have + past participle", "modal + be + past participle"],
  },
  "c1-negative-adverbial-inversion": {
    formula: "negative adverbial + auxiliary + subject + main verb",
    signals: ["rarely / never / under no circumstances", "add do / does / did when needed", "no sooner ... than; hardly ... when"],
  },
  "c1-contrast-concession-patterns": {
    formula: "despite / in spite of + noun phrase / -ing; although / whereas / much as + clause",
    signals: ["match the connector to the structure that follows", "whereas compares two clauses", "much as marks formal concession"],
  },
  "b2-phrasal-verb-object-order": {
    formula: "separable verb + noun object + particle / separable verb + pronoun object + particle",
    signals: ["write the number down / write it down", "look into a report: keep the object after the preposition", "check dictionary word-order labels"],
  },
  "b2-phrasal-prepositional-verbs": {
    formula: "verb + particle + preposition + noun / pronoun / -ing",
    signals: ["put up with noise", "look forward to meeting", "do not split the three-part phrase"],
  },
  "b2-causative-have-get": {
    formula: "have / get + object + past participle",
    signals: ["have the sign repaired", "get the labels printed", "have someone check: person + base verb"],
  },
  "b2-used-to-forms": {
    formula: "used to + base verb; be / get used to + noun / -ing",
    signals: ["past habit or state that changed", "be used to: familiar with", "get used to: become familiar with"],
  },
  "c1-inversion-so-such": {
    formula: "so + adjective/adverb + auxiliary + subject + that-clause; such + be + noun phrase + that-clause",
    signals: ["So useful was the guide...", "Such was the demand...", "add do-support when no auxiliary exists"],
  },
  "c1-ellipsis": {
    formula: "omit recoverable repeated material; auxiliary / do / to can stand for a verb phrase",
    signals: ["did too", "had not", "wanted to", "keep the omitted meaning clear"],
  },
  "c1-substitution-avoiding-repetition": {
    formula: "one/ones + noun reference; do so + action; so/not + clause; this/that + idea",
    signals: ["the larger one", "did so too", "I think so", "make the reference unambiguous"],
  },
  "c1-fronting-focus": {
    formula: "fronted object / place phrase + clause; inversion only in constructions that require it",
    signals: ["This section, we checked yesterday", "At the entrance stood a desk", "ordinary object fronting keeps subject–verb order"],
  },
  "a2-articles-specific-reference-hi-jd": {
    formula: "a/an + new singular count noun; the + known/specific noun; zero article for general plurals and uncount nouns",
    signals: ["first mention: a/an", "known or identified: the", "general plural or uncount noun: no article"],
  },
  "a2-count-uncount-quantifiers-hi-jd": {
    formula: "many/few + plural count noun; much/little + uncount noun; a lot of + either",
    signals: ["how many chairs", "how much time", "some in offers and requests"],
  },
  "a2-past-continuous-incident-hi-jd": {
    formula: "was/were + V-ing for background action; past simple for a completed event",
    signals: ["an event interrupts an ongoing activity", "while can introduce an ongoing past action", "sequence determines meaning"],
  },
  "a2-prepositions-place-time-hi-jd": {
    formula: "at + point/time; in + enclosed area/month/year; on + surface/day/date",
    signals: ["at 8.15", "on Friday", "in September"],
  },
  "a2-gerund-infinitive-hi-jd": {
    formula: "verb + -ing or to-infinitive; meaning depends on the selecting verb and context",
    signals: ["enjoy + -ing", "hope/plan + to-infinitive", "stop doing vs stop to do"],
  },
  "b1-present-perfect-finished-time-hi-jd": {
    formula: "have/has + past participle for experience/current relevance; past simple with finished past time",
    signals: ["ever / never / so far", "yesterday / last year: past simple", "consider whether the time period is still open"],
  },
  "b1-defining-relative-clauses-hi-jd": {
    formula: "noun + who/which/that/where/whose + defining clause; no commas",
    signals: ["who: person", "which/that: thing", "where: place"],
  },
  "b1-reported-questions-hi-jd": {
    formula: "reporting verb + question word/if/whether + subject + verb",
    signals: ["no subject–auxiliary inversion", "if/whether for yes/no questions", "backshift when context calls for it"],
  },
  "b1-passive-process-hi-jd": {
    formula: "object + be (in target tense) + past participle",
    signals: ["focus on process/result", "include by + agent only when useful", "not every verb takes a passive"],
  },
  "b1-conditionals-unless-hi-jd": {
    formula: "if + present simple, will/can/may + base verb; unless ≈ if ... not",
    signals: ["real future condition", "no will in the if-clause in the basic pattern", "unless states the negative condition"],
  },
  "b1-future-arrangements-hi-jd": {
    formula: "will for immediate decisions; be going to for intentions/evidence; present continuous for arrangements",
    signals: ["context and speaker viewpoint matter", "confirmed time/place arrangement", "forms can overlap"],
  },
  "b1-adjectives-ed-ing-hi-jd": {
    formula: "-ed adjective for affected feeling/state; -ing adjective for the cause or quality",
    signals: ["confused learner", "confusing directions", "check the role in context"],
  },
  "b2-object-infinitive-ik-lr": { formula: "verb + object + to-infinitive", signals: ["advise/persuade/remind + object + to + verb", "learn the pattern with each verb", "suggest takes other patterns"] },
  "b2-gerund-infinitive-meaning-ik-lr": { formula: "verb + -ing or to-infinitive with meaning differences", signals: ["remember doing: recall a past action", "remember to do: recall a task", "stop doing vs stop to do"] },
  "b2-verbs-prepositions-ik-lr": { formula: "verb + selected preposition; preposition + noun/-ing", signals: ["rely on", "object to + -ing", "account for"] },
  "b2-preference-structures-ik-lr": { formula: "prefer + -ing/to-infinitive; would rather + bare infinitive", signals: ["prefer doing A to doing B", "would rather do A than do B", "would rather + subject + past simple"] },
  "b2-past-modal-deductions-ik-lr": { formula: "modal + have + past participle", signals: ["must have: strong deduction", "may/might/could have: possibility", "can't have: negative deduction"] },
  "b2-past-perfect-continuous-ik-lr": { formula: "had been + verb-ing", signals: ["duration before a past point", "past cause with a visible result", "contrast with completed past perfect"] },
  "b2-passive-reporting-ik-lr": { formula: "it + passive reporting verb + that-clause / subject + passive reporting verb + infinitive", signals: ["it is reported that", "is expected to be", "is believed to have happened"] },
  "b2-reduced-relative-clauses-ik-lr": { formula: "active relative clause → -ing; passive relative clause → past participle", signals: ["people working here", "forms submitted yesterday", "keep the modified noun clear"] },
  "c1-participle-clauses-ik-lr": { formula: "V-ing / having + past participle / past participle clause", signals: ["same understood subject", "perfect participle for earlier completed action", "avoid dangling modifiers"] },
  "c1-reporting-verb-patterns-ik-lr": { formula: "reporting verb + selected that/-ing/to-infinitive/object pattern", signals: ["deny + -ing", "warn + object + not to", "suggest + -ing/that-clause"] },
  "c1-inverted-conditionals-ik-lr": { formula: "Had/Were/Should + subject ...", signals: ["Had we known…", "Were the route to close…", "Should you require…"] },
  "c1-negative-inversion-ik-lr": { formula: "negative/fronted adverbial + auxiliary + subject + verb", signals: ["rarely/seldom/never", "not until/only after", "under no circumstances"] },
  "c1-cleft-focus-ik-lr": { formula: "It is/was + focused element + that/who-clause; What-clause + be + focus", signals: ["focus on person/time/reason", "what-clause as topic", "avoid overusing clefts"] },
  "c1-fronting-focus-ik-lr": { formula: "fronted phrase + subject-verb or locative inversion", signals: ["front a known/focused item", "place phrase + noun subject + verb", "avoid inversion with pronoun subjects"] },
  "c1-concession-structures-ik-lr": { formula: "although/while + clause; despite/in spite of + noun/-ing; however + clause", signals: ["although + finite clause", "despite + noun/gerund", "however uses sentence punctuation"] },
  "c1-academic-hedging-ik-lr": { formula: "may/might/appear/tend + claim and scope qualifiers", signals: ["match certainty to evidence", "bound claims to a sample/time", "state limitations"] },
};
