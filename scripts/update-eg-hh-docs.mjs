import { readFileSync, writeFileSync } from "node:fs";

const today = "2026-12-12";

function parseCsv(source) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') { cell += '"'; i += 1; }
      else if (char === '"') quoted = false;
      else cell += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") { row.push(cell); cell = ""; }
    else if (char === "\n" || char === "\r") {
      if (char === "\r" && source[i + 1] === "\n") i += 1;
      row.push(cell); cell = "";
      if (row.some((value) => value !== "")) rows.push(row);
      row = [];
    } else cell += char;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  const [header, ...data] = rows;
  return { header, rows: data.map((values) => Object.fromEntries(header.map((key, i) => [key, values[i] ?? ""]))) };
}

function writeCsv(path, header, rows) {
  const quote = (value) => '"' + String(value ?? "").replaceAll('"', '""') + '"';
  const body = [header, ...rows.map((row) => header.map((key) => row[key] ?? ""))]
    .map((values) => values.map(quote).join(",")).join("\r\n") + "\r\n";
  writeFileSync(path, body, "utf8");
}

const sourcePath = "docs/hoc-lieu/sources.csv";
const sourceCsv = parseCsv(readFileSync(sourcePath, "utf8"));
const bcTerms = "https://www.britishcouncil.org/terms";
const cambridgeTerms = "https://dictionary.cambridge.org/about.html";
const sourceRows = [
  ["SRC-BC-PHRASAL-VERBS", "British Council LearnEnglish", "B1-B2 grammar: phrasal verbs", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/phrasal-verbs", "English", "Reference for multi-word verbs, separability, particle position and pronoun objects", "Public grammar lesson", bcTerms, "Copyrighted learning content; no open reuse license identified", "Reference only; no examples, explanations or exercises copied", "B2 phrasal verbs", "Verified grammar pattern reference; does not certify each phrase or CEFR label"],
  ["SRC-BC-PHRASAL-WORD-ORDER", "British Council LearnEnglish", "C1 grammar: word order in phrasal verbs", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/word-order-phrasal-verbs", "English", "Reference for separable and inseparable phrasal verbs, pronoun placement and multi-particle verbs", "Public grammar lesson", bcTerms, "Copyrighted learning content; no open reuse license identified", "Reference only; all app examples and practice are original", "B2 phrasal-verb order", "Verified pattern reference; no phrase-level CEFR claim"],
  ["SRC-CAMBRIDGE-PHRASAL-VERBS", "Cambridge University Press & Assessment", "English Grammar Today: phrasal verbs and multi-word verbs", "https://dictionary.cambridge.org/us/grammar/british-grammar/phrasal-verbs-and-multi-word-verbs?q=Phrasal+verbs", "English", "Reference for particle and object patterns in multi-word verbs", "Public grammar article", cambridgeTerms, "Copyrighted Cambridge Dictionary material; no open reuse license identified", "Use as a grammar reference only; do not reproduce examples, explanations or exercises", "B2 multi-word verbs", "Verified grammar concept reference only"],
  ["SRC-CAMBRIDGE-HAVE-SOMETHING-DONE", "Cambridge University Press & Assessment", "English Grammar Today: have something done", "https://dictionary.cambridge.org/grammar/british-grammar/have-something-done", "English", "Reference for have + object + -ed form and have + person + infinitive patterns", "Public grammar article", cambridgeTerms, "Copyrighted Cambridge Dictionary material; no open reuse license identified", "Reference only; no source example or exercise copied", "B2 causative grammar", "Verified grammar rule reference"],
  ["SRC-CAMBRIDGE-GET-CAUSATIVE", "Cambridge University Press & Assessment", "English Grammar Today: get", "https://dictionary.cambridge.org/grammar/british-grammar/get", "English", "Reference for get + object + -ed form as a causative pattern", "Public grammar article", cambridgeTerms, "Copyrighted Cambridge Dictionary material; no open reuse license identified", "Reference only; no source example or exercise copied", "B2 causative grammar", "Verified grammar rule reference"],
  ["SRC-BC-USED-TO", "British Council LearnEnglish", "B1-B2 grammar: different uses of used to", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2-grammar/different-uses-of-used-to", "English", "Distinguishes used to + infinitive from be/get used to + noun or -ing", "Public grammar lesson", bcTerms, "Copyrighted learning content; no open reuse license identified", "Reference only; app examples and exercises are original", "B2 grammar", "Verified use distinction; examples and exercises not copied"],
  ["SRC-BC-ELLIPSIS", "British Council LearnEnglish", "C1 grammar: ellipsis", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/ellipsis", "English", "Reference for omitting recoverable repeated material and use of auxiliaries/infinitive marker", "Public grammar lesson", bcTerms, "Copyrighted learning content; no open reuse license identified", "Reference only; original wording and exercises", "C1 grammar", "Verified grammar point reference; not a validation of item difficulty"],
  ["SRC-BC-AVOID-REPETITION", "British Council LearnEnglish", "C1 grammar: avoiding repetition in a text", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/avoiding-repetition-text", "English", "Reference for it/this/that/such and do so as cohesive substitution forms", "Public grammar lesson", bcTerms, "Copyrighted learning content; no open reuse license identified", "Reference only; no sample text or exercise copied", "C1 grammar and text cohesion", "Verified grammar concept reference"],
  ["SRC-BC-C1-EMPHASIS", "British Council LearnEnglish", "C1 grammar: emphasis, cleft sentences, inversion and auxiliaries", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/emphasis-cleft-sentences-inversion-auxiliaries", "English", "Reference for emphasis, inversion and fronting distinctions", "Public grammar lesson", bcTerms, "Copyrighted learning content; no open reuse license identified", "Reference only; original explanations and examples", "C1 grammar", "Verified grammar point reference"],
  ["SRC-CAMBRIDGE-FRONTING", "Cambridge University Press & Assessment", "English Grammar Today: fronting", "https://dictionary.cambridge.org/grammar/british-grammar/fronting", "English", "Reference for fronted focus and subject-verb order after some locative phrases", "Public grammar article", cambridgeTerms, "Copyrighted Cambridge Dictionary material; no open reuse license identified", "Reference only; app examples are original", "C1 fronting", "Verified grammar concept reference"],
  ["SRC-CAMBRIDGE-SUBSTITUTION", "Cambridge University Press & Assessment", "English Grammar Today: substitution", "https://dictionary.cambridge.org/grammar/british-grammar/substitution", "English", "Reference for noun and verb-phrase substitution such as one/ones and do so", "Public grammar article", cambridgeTerms, "Copyrighted Cambridge Dictionary material; no open reuse license identified", "Reference only; no source wording or exercise copied", "C1 grammar", "Verified grammar concept reference"],
  ["SRC-CAMBRIDGE-COLLOCATION", "Cambridge University Press & Assessment", "English Grammar Today: collocation", "https://dictionary.cambridge.org/grammar/british-grammar/collocation_2", "English", "Reference for collocation as words forming conventional combinations", "Public grammar article", cambridgeTerms, "Copyrighted Cambridge Dictionary material; no open reuse license identified", "Concept reference only; no examples or entries reproduced", "Vocabulary design", "Does not validate any individual phrase or its CEFR level"],
  ["SRC-MANCHESTER-PHRASEBANK", "University of Manchester Academic Phrasebank", "Reporting results", "https://www.phrasebank.manchester.ac.uk/reporting-results/", "English", "Conceptual reference for reporting and qualifying findings in academic prose", "Public academic writing resource", "https://www.phrasebank.manchester.ac.uk/", "University of Manchester intellectual property; no open redistribution license identified", "Conceptual reference only; no phrase templates or example sentences reproduced", "C1 academic-writing functions", "Used only to inform broad language functions; app lexical examples are original"],
].map(([source_id, publisher, title, url, language, usable_material, access, terms_url, license_or_terms, attribution_or_conditions, scope, decision]) => ({ source_id, publisher, title, url, checked_date: today, language, usable_material, access, terms_url, license_or_terms, attribution_or_conditions, scope, decision }));
const knownSources = new Set(sourceCsv.rows.map((row) => row.source_id));
for (const source of sourceRows) if (!knownSources.has(source.source_id)) sourceCsv.rows.push(source);
writeCsv(sourcePath, sourceCsv.header, sourceCsv.rows);

const moatUrls = [
  "https://vqa.moet.gov.vn/vi/news/thong-bao/cau-truc-dinh-dang-de-thi-tot-nghiep-thpt-tu-nam-2025-74.html",
  "https://vqa.moet.gov.vn/vi/news/tin-tuc-su-kien/de-thi-tham-khao-ky-thi-tot-nghiep-thpt-tu-nam-2025-159.html",
  "https://vqa.moet.gov.vn/vi/news/tin-tuc-su-kien/ket-thuc-coi-thi-ky-thi-tot-nghiep-thpt-nam-2026-an-toan-nghiem-tuc-trong-boi-canh-nhieu-thach-thuc-moi-273.html",
].join(";");
const papers = Array.from({ length: 80 }, (_, index) => {
  let label;
  if (index < 20) label = "e" + String.fromCharCode(103 + index);
  else if (index < 46) label = "f" + String.fromCharCode(97 + index - 20);
  else if (index < 72) label = "g" + String.fromCharCode(97 + index - 46);
  else label = "h" + String.fromCharCode(97 + index - 72);
  const upper = label.toUpperCase();
  return {
    paper_id: "THPT-" + upper, paper_title: "THPT Practice " + upper, activity_id_prefix: "exam-thpt-" + label + "-",
    question_count: "40", minutes: "50",
    blueprint: "6 vocabulary (B2 phrasal verbs/C1 academic collocations) + 6 grammar + 5 ordering + 5 sentence insertion + 18 reading",
    source_ids: "SRC-MOET-FORMAT;SRC-MOET-SAMPLE;SRC-MOET-2026", source_urls: moatUrls,
    claims_checked: "Published 2025 English format states 40 questions/50 minutes and notes counts may be adjusted; sample-paper page checked. MOET sources validate format only.",
    originality_and_limits: "Original fictional notices, flyers, dialogues, passages, questions, options, keys and explanations. Supplemental practice, not official, not psychometrically calibrated, not a prediction of 2027.", checked_date: today,
  };
});
writeCsv("docs/hoc-lieu/batches/thpt-practice-papers-eg-hh.csv", Object.keys(papers[0]), papers);

const itemRows = [];
const phraseGroups = [
  { path: "content/data/collocations-b2-phrasal-verbs-eg-hh.ts", level: "B2", source_ids: "SRC-BC-PHRASAL-VERBS;SRC-BC-PHRASAL-WORD-ORDER;SRC-CAMBRIDGE-PHRASAL-VERBS;SRC-CAMBRIDGE-COLLOCATION", source_urls: "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/phrasal-verbs;https://learnenglish.britishcouncil.org/free-resources/grammar/c1/word-order-phrasal-verbs;https://dictionary.cambridge.org/us/grammar/british-grammar/phrasal-verbs-and-multi-word-verbs?q=Phrasal+verbs;https://dictionary.cambridge.org/grammar/british-grammar/collocation_2", scope: "References support multi-word verb and collocation concepts; they do not verify every phrase, editorial B2 level or phrase IPA." },
  { path: "content/data/collocations-c1-academic-eg-hh.ts", level: "C1", source_ids: "SRC-CAMBRIDGE-COLLOCATION;SRC-MANCHESTER-PHRASEBANK", source_urls: "https://dictionary.cambridge.org/grammar/british-grammar/collocation_2;https://www.phrasebank.manchester.ac.uk/reporting-results/", scope: "References inform collocation and academic reporting functions only; they do not verify each phrase, editorial C1 level or phrase IPA." },
];
for (const group of phraseGroups) {
  const raw = readFileSync(group.path, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const parts = line.split("|");
    if (parts.length !== 7) continue;
    const phrase = parts[0];
    const id = phrase.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    itemRows.push({
      item_id: id, item_type: "lexical phrase", level: group.level, item: phrase, source_ids: group.source_ids, source_urls: group.source_urls,
      evidence_scope: group.scope,
      authored_material: "Vietnamese gloss (" + parts[3] + "), original context sentence and editorial phrase IPA are app-authored; level and pronunciation require independent review.",
      checked_date: today,
    });
  }
}
const grammarLedger = [
  ["b2-phrasal-verb-object-order", "B2", "Phrasal-verb object order", "SRC-BC-PHRASAL-VERBS;SRC-BC-PHRASAL-WORD-ORDER;SRC-CAMBRIDGE-PHRASAL-VERBS", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/phrasal-verbs;https://learnenglish.britishcouncil.org/free-resources/grammar/c1/word-order-phrasal-verbs;https://dictionary.cambridge.org/us/grammar/british-grammar/phrasal-verbs-and-multi-word-verbs?q=Phrasal+verbs", "Reference supports separability and object order; examples and four exercises are original."],
  ["b2-phrasal-prepositional-verbs", "B2", "Phrasal-prepositional verbs", "SRC-BC-PHRASAL-VERBS;SRC-BC-PHRASAL-WORD-ORDER", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/phrasal-verbs;https://learnenglish.britishcouncil.org/free-resources/grammar/c1/word-order-phrasal-verbs", "Reference supports multi-particle verb order and complements; examples and exercises are original."],
  ["b2-causative-have-get", "B2", "Causative have/get", "SRC-CAMBRIDGE-HAVE-SOMETHING-DONE;SRC-CAMBRIDGE-GET-CAUSATIVE", "https://dictionary.cambridge.org/grammar/british-grammar/have-something-done;https://dictionary.cambridge.org/grammar/british-grammar/get", "References support causative form and distinction from have/get + person; examples and exercises are original."],
  ["b2-used-to-forms", "B2", "Used to, be used to and get used to", "SRC-BC-USED-TO", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2-grammar/different-uses-of-used-to", "Reference supports meaning/form distinction; examples and exercises are original."],
  ["c1-inversion-so-such", "C1", "Inversion with so and such", "SRC-BC-C1-EMPHASIS", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/emphasis-cleft-sentences-inversion-auxiliaries", "Reference supports emphasis and inversion forms; examples and exercises are original."],
  ["c1-ellipsis", "C1", "Ellipsis", "SRC-BC-ELLIPSIS", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/ellipsis", "Reference supports recoverable ellipsis patterns; examples and exercises are original."],
  ["c1-substitution-avoiding-repetition", "C1", "Substitution and avoiding repetition", "SRC-BC-AVOID-REPETITION;SRC-CAMBRIDGE-SUBSTITUTION", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/avoiding-repetition-text;https://dictionary.cambridge.org/grammar/british-grammar/substitution", "References support substitution forms and textual reference; examples and exercises are original."],
  ["c1-fronting-focus", "C1", "Fronting and focus", "SRC-CAMBRIDGE-FRONTING;SRC-BC-C1-EMPHASIS", "https://dictionary.cambridge.org/grammar/british-grammar/fronting;https://learnenglish.britishcouncil.org/free-resources/grammar/c1/emphasis-cleft-sentences-inversion-auxiliaries", "References support fronted focus and inversion distinctions; examples and exercises are original."],
];
for (const [id, level, title, source_ids, source_urls, evidence_scope] of grammarLedger) itemRows.push({
  item_id: id, item_type: "grammar article", level, item: title, source_ids, source_urls, evidence_scope,
  authored_material: "Article explanation, Vietnamese gloss, examples and four original exercises authored for the app; CEFR label is editorial.", checked_date: today,
});
const readerLedger = [
  ["read-b2-plans-and-follow-up-eg-hh", "B2", "A tool library gets organised", "SRC-BC-PHRASAL-VERBS;SRC-BC-PHRASAL-WORD-ORDER", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/phrasal-verbs;https://learnenglish.britishcouncil.org/free-resources/grammar/c1/word-order-phrasal-verbs"],
  ["read-b2-change-and-decisions-eg-hh", "B2", "A quieter library entrance", "SRC-BC-PHRASAL-VERBS;SRC-CAMBRIDGE-COLLOCATION", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/phrasal-verbs;https://dictionary.cambridge.org/grammar/british-grammar/collocation_2"],
  ["read-c1-methods-and-evidence-eg-hh", "C1", "Testing a redesigned notice", "SRC-CAMBRIDGE-COLLOCATION;SRC-MANCHESTER-PHRASEBANK", "https://dictionary.cambridge.org/grammar/british-grammar/collocation_2;https://www.phrasebank.manchester.ac.uk/reporting-results/"],
  ["read-c1-claims-and-implications-eg-hh", "C1", "When a useful average hides variation", "SRC-CAMBRIDGE-COLLOCATION;SRC-MANCHESTER-PHRASEBANK", "https://dictionary.cambridge.org/grammar/british-grammar/collocation_2;https://www.phrasebank.manchester.ac.uk/reporting-results/"],
];
for (const [item_id, level, item, source_ids, source_urls] of readerLedger) itemRows.push({
  item_id, item_type: "Reader passage", level, item, source_ids, source_urls,
  evidence_scope: "Fictional learning text with no external factual claims; sources inform language patterns only.",
  authored_material: "Passage and eight comprehension questions are original; CEFR level is editorial and needs independent review.", checked_date: today,
});
writeCsv("docs/hoc-lieu/batches/vocabulary-grammar-eg-hh.csv", Object.keys(itemRows[0]), itemRows);

const coveragePath = "docs/hoc-lieu/coverage.csv";
const coverageCsv = parseCsv(readFileSync(coveragePath, "utf8"));
for (const row of coverageCsv.rows) {
  if (["THPT-CLOZE", "THPT-ORDER", "THPT-INSERT", "THPT-READ"].includes(row.coverage_id)) {
    if (!row.repo_evidence.includes("exam-thpt-practice-sets-eg-hh.ts")) row.repo_evidence += "; content/data/exam-thpt-practice-sets-eg-hh.ts";
    row.current_support = "One-answer choice; 216 THPT full papers including 215 original papers B–HH / 8,600 new MCQs; latest EG–HH adds 80 papers / 3,200 MCQs; one additional 15-question short form; each full paper has 40 questions / 50 minutes.";
    row.reference_source_status = "đã có nguồn đạt";
    row.reference_source_ids = "SRC-MOET-FORMAT;SRC-MOET-2026;SRC-MOET-SAMPLE;SRC-MOET-2027-GUIDE;SRC-MOET-CBT-PLAN-2027";
    if (!row.sample_id.includes("THPT-PRACTICE-3200")) row.sample_id += ";THPT-PRACTICE-3200";
    row.gap_or_note = "MOET sources verify the published 2025 format and sample only; the notice says question counts may be adjusted. All B–HH practice is original, fictional and not psychometrically calibrated or predictive of 2027.";
  }
  if (row.coverage_id === "EXP-MOCKS") {
    if (!row.repo_evidence.includes("exam-thpt-practice-sets-eg-hh.ts")) row.repo_evidence += "; content/data/exam-thpt-practice-sets-eg-hh.ts";
    row.current_support = "215 original THPT full papers B–HH / 8,600 MCQs; latest EG–HH adds 80 papers / 3,200, 48.1% more papers than CE–EF; 216 full THPT papers including one legacy paper plus one 15-question short form; each full paper has 40 questions / 50 minutes.";
    row.reference_source_ids = "SRC-MOET-FORMAT;SRC-MOET-SAMPLE;SRC-MOET-2026";
    if (!row.sample_id.includes("THPT-PRACTICE-3200")) row.sample_id += ";THPT-PRACTICE-3200";
    row.gap_or_note = "Format reference only; all app items are original and fictional, not psychometrically calibrated and not predictive of 2027.";
  }
}
const newCoverage = [
  { coverage_id: "VOCAB-B2-PHRASAL-EGHH", group: "cefr_skill", form_or_experience: "B2 phrasal verbs", task: "Recognise multi-word verb meanings, object order and use in context", skill: "vocabulary/grammar", level_or_exam: "B2 (editorial estimate)", platform: "Web; Android", repo_evidence: "content/data/collocations-b2-phrasal-verbs-eg-hh.ts; content/lexicon.ts; content/units/vocabulary-patterns-eg-hh.ts; content/readings-vocabulary-eg-hh.ts; content/readings.ts", current_support: "48 original phrase entries; two units of 24; each has 8 practice activities and 4 checkpoints; one linked eight-question Reader passage per unit.", reference_source_status: "đã có nguồn đạt", reference_source_ids: "SRC-BC-PHRASAL-VERBS;SRC-BC-PHRASAL-WORD-ORDER;SRC-CAMBRIDGE-PHRASAL-VERBS;SRC-CAMBRIDGE-COLLOCATION", item_source_status: "đã ghi provenance lô; phrase-level IPA and CEFR are editorial estimates", sample_id: "VOCAB-B2-PHRASAL-EGHH", gap_or_note: "References support phrasal-verb patterns, not every lexical entry or B2 assignment; examples are original." },
  { coverage_id: "VOCAB-C1-ACADEMIC-EGHH", group: "cefr_skill", form_or_experience: "C1 academic collocations", task: "Describe methods, evidence, claims and implications precisely", skill: "vocabulary/reading/writing", level_or_exam: "C1 (editorial estimate)", platform: "Web; Android", repo_evidence: "content/data/collocations-c1-academic-eg-hh.ts; content/lexicon.ts; content/units/vocabulary-patterns-eg-hh.ts; content/readings-vocabulary-eg-hh.ts; content/readings.ts", current_support: "48 original academic phrases in two 24-item units; each has 8 practice activities and 4 checkpoints; two linked eight-question Reader passages.", reference_source_status: "đã có nguồn đạt", reference_source_ids: "SRC-CAMBRIDGE-COLLOCATION;SRC-MANCHESTER-PHRASEBANK", item_source_status: "đã ghi provenance lô; phrase-level IPA and CEFR are editorial estimates", sample_id: "VOCAB-C1-ACADEMIC-EGHH", gap_or_note: "Sources support collocation and reporting functions, not individual phrases or C1 level; no source example was copied." },
  { coverage_id: "GRAMMAR-B2-C1-EGHH", group: "cefr_skill", form_or_experience: "B2-C1 grammar expansion", task: "Practise phrasal-verb order, causatives, used-to forms, inversion, ellipsis, substitution and fronting", skill: "grammar", level_or_exam: "B2-C1", platform: "Web; Android", repo_evidence: "content/units/grammar-eg-hh.ts; content/grammar-meta.ts; content/course.ts", current_support: "Eight original grammar articles with four exercises each; linked from the four new vocabulary units.", reference_source_status: "đã có nguồn đạt", reference_source_ids: "SRC-BC-PHRASAL-VERBS;SRC-BC-PHRASAL-WORD-ORDER;SRC-CAMBRIDGE-PHRASAL-VERBS;SRC-CAMBRIDGE-HAVE-SOMETHING-DONE;SRC-CAMBRIDGE-GET-CAUSATIVE;SRC-BC-USED-TO;SRC-BC-ELLIPSIS;SRC-BC-AVOID-REPETITION;SRC-BC-C1-EMPHASIS;SRC-CAMBRIDGE-FRONTING;SRC-CAMBRIDGE-SUBSTITUTION", item_source_status: "đã ghi provenance theo bài grammar; examples/exercises original", sample_id: "GRAMMAR-B2-C1-EGHH", gap_or_note: "References validate rule patterns, not item difficulty; CEFR labels are editorial." },
  { coverage_id: "READER-B2-C1-EGHH", group: "cefr_skill", form_or_experience: "B2-C1 Reader: vocabulary and grammar in context", task: "Read for detail, inference, vocabulary and qualified claims", skill: "reading", level_or_exam: "B2 and C1 (editorial estimates)", platform: "Web; Android", repo_evidence: "content/readings-vocabulary-eg-hh.ts; content/readings.ts", current_support: "Four original fictional passages with eight comprehension questions each, linked to vocabulary units.", reference_source_status: "đã có nguồn đạt", reference_source_ids: "SRC-BC-PHRASAL-VERBS;SRC-BC-PHRASAL-WORD-ORDER;SRC-CAMBRIDGE-COLLOCATION;SRC-MANCHESTER-PHRASEBANK", item_source_status: "đã ghi provenance lô; passages are original fiction and levels editorial", sample_id: "READER-B2-C1-EGHH", gap_or_note: "External references inform language patterns only; no external facts, passage wording or questions are reused." },
];
const coverageIds = new Set(coverageCsv.rows.map((row) => row.coverage_id));
for (const row of newCoverage) if (!coverageIds.has(row.coverage_id)) coverageCsv.rows.push(row);
writeCsv(coveragePath, coverageCsv.header, coverageCsv.rows);

const samplePath = "docs/hoc-lieu/samples/index.csv";
const sampleCsv = parseCsv(readFileSync(samplePath, "utf8"));
const newSamples = [
  { sample_id: "THPT-PRACTICE-3200", file: "../../../content/data/exam-thpt-practice-sets-eg-hh.ts;../../../content/mock.ts;../../../content/exams.ts;../batches/thpt-practice-papers-eg-hh.csv", coverage_ids: "THPT-CLOZE;THPT-ORDER;THPT-INSERT;THPT-READ;EXP-MOCKS", activity_type: "choice", level: "THPT", skill: "mixed", task: "One 40-question paper mixing vocabulary, grammar, ordering, insertion and reading", source_id: "SRC-MOET-FORMAT;SRC-MOET-SAMPLE;SRC-MOET-2026", authorship: "Original writing", validation_status: "Static audit: 80 papers, 40 unique questions each; option/key checks", notes: "EG–HH adds 3,200 original MCQs; 50 minutes per paper; official sources validate format only." },
  { sample_id: "VOCAB-B2-PHRASAL-EGHH", file: "../../../content/data/collocations-b2-phrasal-verbs-eg-hh.ts;../../../content/units/vocabulary-patterns-eg-hh.ts#b2-phrasal-verbs-eg-hh-a;../../../content/units/vocabulary-patterns-eg-hh.ts#b2-phrasal-verbs-eg-hh-b;../../../content/readings-vocabulary-eg-hh.ts;../batches/vocabulary-grammar-eg-hh.csv", coverage_ids: "VOCAB-B2-PHRASAL-EGHH", activity_type: "choice/match/order/write", level: "B2 (editorial estimate)", skill: "vocab", task: "24 phrase entries with practice and checkpoint activities", source_id: "SRC-BC-PHRASAL-VERBS;SRC-BC-PHRASAL-WORD-ORDER;SRC-CAMBRIDGE-PHRASAL-VERBS", authorship: "Original writing", validation_status: "Static structure audit", notes: "Two 24-item units; 8 practice + 4 checkpoint each; phrase level and IPA remain editorial." },
  { sample_id: "VOCAB-C1-ACADEMIC-EGHH", file: "../../../content/data/collocations-c1-academic-eg-hh.ts;../../../content/units/vocabulary-patterns-eg-hh.ts#c1-academic-collocations-eg-hh-a;../../../content/units/vocabulary-patterns-eg-hh.ts#c1-academic-collocations-eg-hh-b;../../../content/readings-vocabulary-eg-hh.ts;../batches/vocabulary-grammar-eg-hh.csv", coverage_ids: "VOCAB-C1-ACADEMIC-EGHH", activity_type: "choice/match/order/write", level: "C1 (editorial estimate)", skill: "vocab", task: "24 academic phrase entries with practice and checkpoint activities", source_id: "SRC-CAMBRIDGE-COLLOCATION;SRC-MANCHESTER-PHRASEBANK", authorship: "Original writing", validation_status: "Static structure audit", notes: "Two 24-item units; sources do not certify phrase-level CEFR or IPA." },
  { sample_id: "GRAMMAR-B2-C1-EGHH", file: "../../../content/units/grammar-eg-hh.ts;../../../content/grammar-meta.ts;../batches/vocabulary-grammar-eg-hh.csv", coverage_ids: "GRAMMAR-B2-C1-EGHH", activity_type: "choice/fill/order", level: "B2-C1", skill: "grammar", task: "Four exercises for each of eight grammar articles", source_id: "SRC-BC-PHRASAL-VERBS;SRC-CAMBRIDGE-HAVE-SOMETHING-DONE;SRC-BC-USED-TO;SRC-BC-ELLIPSIS;SRC-BC-C1-EMPHASIS;SRC-CAMBRIDGE-FRONTING;SRC-CAMBRIDGE-SUBSTITUTION", authorship: "Original writing", validation_status: "Static structure audit", notes: "32 exercises total; sources checked for rule patterns, no examples or exercise items copied." },
  { sample_id: "READER-B2-C1-EGHH", file: "../../../content/readings-vocabulary-eg-hh.ts;../../../content/readings.ts;../batches/vocabulary-grammar-eg-hh.csv", coverage_ids: "READER-B2-C1-EGHH", activity_type: "choice", level: "B2-C1 (editorial estimates)", skill: "reading", task: "Four original passages, eight comprehension questions each", source_id: "SRC-BC-PHRASAL-VERBS;SRC-CAMBRIDGE-COLLOCATION;SRC-MANCHESTER-PHRASEBANK", authorship: "Original writing", validation_status: "Static structure audit", notes: "Fictional scenarios; no external factual claims; level requires independent review." },
];
const sampleIds = new Set(sampleCsv.rows.map((row) => row.sample_id));
for (const row of newSamples) if (!sampleIds.has(row.sample_id)) sampleCsv.rows.push(row);
writeCsv(samplePath, sampleCsv.header, sampleCsv.rows);

const reportPath = "docs/hoc-lieu/report.md";
let report = readFileSync(reportPath, "utf8");
const batchHeading = "## Lô mới: 80 đề THPT EG–HH và vocabulary/grammar B2–C1";
const batchSection = [
  batchHeading,
  "",
  "Lô EG–HH thêm **80 đề/3.200 câu trắc nghiệm**, nhiều hơn CE–EF trước 26 đề/1.040 câu (48,1%). Mỗi đề có 40 câu/50 phút theo blueprint luyện tập 6 vocabulary + 6 grammar + 5 ordering + 5 sentence insertion + 18 reading. Lũy kế B–HH có **215 đề gốc/8.600 câu**; cộng một đề THPT cũ, app có 216 đề đủ 40 câu và một mock ngắn 15 câu. Bộ GDĐT được dùng để kiểm tra format đã công bố năm 2025 và đề tham khảo; thông báo format nói số câu có thể được điều chỉnh. Tình huống, passage, câu hỏi, lựa chọn, đáp án và giải thích trong lô là nội dung gốc; đây không phải đề chính thức, chưa hiệu chuẩn tâm trắc và không dự đoán format 2027. [Ledger provenance từng đề EG–HH](batches/thpt-practice-papers-eg-hh.csv).",
  "",
  "Phrase bank thêm **48 phrasal verbs B2 + 48 academic collocations C1**; bốn unit (24 mục/unit) có 8 bài luyện và 4 checkpoint mỗi unit. Tám bài grammar có 32 bài tập về vị trí tân ngữ phrasal verb, multi-particle verbs, causative have/get, used to, inversion so/such, ellipsis, substitution và fronting. Bốn Reader passage hư cấu có tổng 32 câu hỏi. British Council/Cambridge và Manchester Academic Phrasebank chỉ được dùng để đối chiếu quy tắc hoặc chức năng ngôn ngữ; từng phrase, nghĩa, ví dụ, bài đọc và bài tập đều tự soạn. Nhãn B2/C1 và IPA phrase-level là ước lượng biên tập, chưa được thẩm định độc lập. [Ledger 96 phrase entries, tám bài grammar và bốn Reader](batches/vocabulary-grammar-eg-hh.csv).",
  "",
  "Đã nối phrase bank vào lexicon, bốn unit vào lộ trình CEFR, tám article vào grammar catalog, bốn bài vào Reader và 80 đề vào bộ chọn mock; trang Nguồn được cập nhật. Lệnh npx tsx scripts/pack-course.ts đóng gói Android thành công với **7.265 mục từ, 83 unit, 66 passage, 10.551 activity, 233 đề và 13 prompt**. Chưa chạy giao diện hoặc test suite.",
].join("\n");
if (!report.includes(batchHeading)) report = report.replace("## Khoảng trống còn lại", batchSection + "\n\n## Khoảng trống còn lại");
report = report.replace("## Lô hiện tại: 64 cụm từ, sáu bài grammar và 54 đề CE–EF", "## Lô CE–EF: 64 cụm từ, sáu bài grammar và 54 đề");
report = report.replace("110 dòng ma trận, 65 nguồn, 74 dòng chỉ mục mẫu", "114 dòng ma trận, 78 nguồn, 79 dòng chỉ mục mẫu");
report = report.replace("độ phủ tham chiếu 98/98, provenance 22/90, mẫu 67/109", "độ phủ tham chiếu 102/102, provenance 26/94, mẫu 71/113");
report = report.replace("7.169 từ, 79 unit, 62 passage, 7.239 activity, 153 đề và 13 prompt", "7.265 từ, 83 unit, 66 passage, 10.551 activity, 233 đề và 13 prompt");
report = report.replace("CE–EF: 54 đề × 40 ID câu duy nhất", "EG–HH: 80 đề × 40 ID câu duy nhất; CE–EF: 54 đề × 40 ID câu duy nhất");
report = report.replace("68 ô áp dụng chưa có provenance đủ cho item cụ thể (**22/90 đã ghi provenance hoặc phạm vi tham chiếu, 24,4%**)", "68 ô áp dụng chưa có provenance đủ cho item cụ thể (**26/94 đã ghi provenance hoặc phạm vi tham chiếu, 27,7%**)");
report = report.replace("135 đề gốc B–EF; giữ nhãn", "215 đề gốc B–HH; giữ nhãn");
report = report.replace("136 mock THPT đủ 40 câu", "216 mock THPT đủ 40 câu");
report = report.replace("Bảy unit từ vựng, 14 bài grammar, sáu Reader passage và 102 mock AI–EF", "11 unit từ vựng chuyên sâu, 22 bài grammar, 10 Reader passage và 182 mock AI–HH");
report = report.replace("lô W–CD trước", "lô W–HH trước");
const oldLedgerLink = "- [Provenance 64 phrase entries, sáu bài grammar và hai Reader passage CE–EF](batches/vocabulary-grammar-ce-ef.csv)";
const newLedgerLinks = oldLedgerLink + "\n- [Provenance 80 đề luyện THPT EG–HH](batches/thpt-practice-papers-eg-hh.csv)\n- [Provenance 96 phrase entries, tám bài grammar và bốn Reader passage EG–HH](batches/vocabulary-grammar-eg-hh.csv)";
if (!report.includes("batches/thpt-practice-papers-eg-hh.csv")) report = report.replace(oldLedgerLink, newLedgerLinks);
writeFileSync(reportPath, report, "utf8");

console.log(JSON.stringify({ sources: sourceCsv.rows.length, coverage: coverageCsv.rows.length, samples: sampleCsv.rows.length, papers: papers.length, lexicalGrammarReaderRows: itemRows.length }));
