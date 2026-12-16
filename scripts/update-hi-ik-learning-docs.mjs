import { readFileSync, writeFileSync } from "node:fs";

const today = "2026-12-16";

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

const termsBC = "https://www.britishcouncil.org/terms";
const termsCambridge = "https://dictionary.cambridge.org/about.html";
const sourceDefs = [
  ["SRC-BC-VOCAB-A1-A2", "British Council LearnEnglish", "A1-A2 vocabulary index", "https://learnenglish.britishcouncil.org/free-resources/vocabulary/a1-a2", "Topic index for everyday vocabulary, including shopping, holidays and transport", "Public learning page; no open redistribution license identified", termsBC, "Copyrighted learning materials; link/reference only", "Topics and broad level only; no vocabulary entry or exercise reproduced", "A1-A2 topic reference", "Does not verify any app phrase, translation, IPA or individual CEFR assignment"],
  ["SRC-BC-VOCAB-B1-B2", "British Council LearnEnglish", "B1-B2 vocabulary index", "https://learnenglish.britishcouncil.org/free-resources/vocabulary", "Topic index for intermediate vocabulary areas", "Public learning page; no open redistribution license identified", termsBC, "Copyrighted learning materials; link/reference only", "Topic and broad level only; all app phrases and examples are original", "B1-B2 topic reference", "Does not validate individual phrase entries or editorial level"],
  ["SRC-BC-A1-A2-ARTICLES", "British Council LearnEnglish", "A1-A2 grammar: articles a/an/the", "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2-grammar/articles-a-an-the", "Reference for indefinite and definite article choices", "Public grammar lesson and exercises", termsBC, "No open reuse license identified; reference only", "No explanation, example or exercise copied", "A2 article rule", "Source supports the rule only; app material is original"],
  ["SRC-BC-A1-A2-COUNTABLE", "British Council LearnEnglish", "A1-A2 grammar: countable and uncountable nouns", "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/nouns-countable-uncountable", "Reference for countability and quantifier patterns", "Public grammar lesson and exercises", termsBC, "No open reuse license identified; reference only", "Original explanations, examples and practice", "A2 countability", "Source does not certify app item difficulty"],
  ["SRC-BC-A1-A2-PAST-CONT", "British Council LearnEnglish", "A1-A2 grammar: past continuous and past simple", "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/past-continuous-past-simple", "Reference for background actions and interrupting past events", "Public grammar lesson and exercises", termsBC, "No open reuse license identified; reference only", "No source examples or exercise items copied", "A2 past narrative", "Original lesson and items"],
  ["SRC-BC-A1-A2-PREPOSITION-PLACE", "British Council LearnEnglish", "A1-A2 grammar: prepositions of place", "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/prepositions-place", "Reference for in/on/at place relations", "Public grammar lesson and exercises", termsBC, "No open reuse license identified; reference only", "App sentences and exercises are original", "A2 prepositions", "Only basic place patterns are referenced"],
  ["SRC-BC-A1-A2-PREPOSITION-TIME", "British Council LearnEnglish", "A1-A2 grammar: prepositions of time", "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2-grammar/prepositions-of-time-at-in-on", "Reference for at/in/on with times, dates and periods", "Public grammar lesson and exercises", termsBC, "No open reuse license identified; reference only", "App sentences and exercises are original", "A2 prepositions", "Only basic time patterns are referenced"],
  ["SRC-BC-A1-A2-VERB-FORMS", "British Council LearnEnglish", "A1-A2 grammar: verbs followed by -ing or infinitive", "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/verbs-followed-ing-or-infinitive", "Reference for introductory verb + gerund/to-infinitive patterns", "Public grammar lesson and exercises", termsBC, "No open reuse license identified; reference only", "No source explanation or exercise copied", "A2 verb patterns", "Supports introductory patterns only"],
  ["SRC-BC-PRESENT-PERFECT", "British Council LearnEnglish", "Grammar reference: present perfect", "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect", "Reference for present perfect form and use", "Public grammar reference", termsBC, "No open reuse license identified; reference only", "App examples and exercises are original", "B1 present perfect", "Rules can vary with context; item difficulty not calibrated"],
  ["SRC-BC-DEFINING-RELATIVE", "British Council LearnEnglish", "B1-B2 grammar: defining relative clauses", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/relative-clauses-defining-relative-clauses", "Reference for defining relative clauses and relative pronouns", "Public grammar lesson and exercises", termsBC, "No open reuse license identified; reference only", "No source examples or exercises copied", "B1 relative clauses", "Original teaching material"],
  ["SRC-BC-REPORTED-QUESTIONS", "British Council LearnEnglish", "B1-B2 grammar: reported questions", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/reported-speech-questions", "Reference for statement word order and if/whether in indirect questions", "Public grammar lesson and exercises", termsBC, "No open reuse license identified; reference only", "Original explanations and exercise items", "B1-B2 reported questions", "Checked by search result; page content identifies B1/B2 and indirect question patterns"],
  ["SRC-BC-PASSIVES", "British Council LearnEnglish", "B1-B2 grammar: passives", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/passives", "Reference for be + past participle across common tenses", "Public grammar lesson and exercises", termsBC, "No open reuse license identified; reference only", "Original examples and exercises", "B1-B2 passive", "No claim that app exercises are standardized"],
  ["SRC-BC-CONDITIONALS", "British Council LearnEnglish", "B1-B2 grammar: zero, first and second conditionals", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-zero-first-second", "Reference for real and hypothetical conditional patterns", "Public grammar lesson and exercises", termsBC, "No open reuse license identified; reference only", "No source exercises or examples reused", "B1 conditionals", "App examples are original"],
  ["SRC-BC-FUTURE-FORMS", "British Council LearnEnglish", "B1-B2 grammar: future forms", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/future-forms-will-be-going-present-continuous", "Reference for will, going to and present continuous choices", "Public grammar lesson and exercises", termsBC, "No open reuse license identified; reference only", "Original examples and questions", "B1 future forms", "Form choice depends on context"],
  ["SRC-BC-ED-ING", "British Council LearnEnglish", "A1-A2 grammar: adjectives ending in -ed and -ing", "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/adjectives-ending-ed-ing", "Reference for -ed feeling/state and -ing cause/quality adjective uses", "Public grammar lesson and exercises", termsBC, "No open reuse license identified; reference only", "No source exercises or examples copied", "B1 adjective forms", "Page labels A1-A2; app B1 placement is editorial and not validated by this page"],
  ["SRC-BC-WILL-WOULD", "British Council LearnEnglish", "Grammar reference: will and would", "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/will-would", "Reference for would rather and preference expressions", "Public grammar reference", termsBC, "No open reuse license identified; reference only", "Original example sentences and exercises", "B2 preference structures", "Source supports forms, not app level labels"],
  ["SRC-BC-PAST-PERFECT", "British Council LearnEnglish", "B1-B2 grammar: past perfect", "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/past-perfect", "Reference for past perfect simple and continuous forms and uses", "Public grammar lesson", termsBC, "No open reuse license identified; reference only", "Original explanations and exercise items", "B2 past perfect continuous", "No source example or exercise copied"],
  ["SRC-BC-PARTICIPLE-CLAUSES", "British Council LearnEnglish", "C1 grammar: participle clauses", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/participle-clauses", "Reference for participle clauses and reduced forms", "Public grammar lesson and exercises", termsBC, "No open reuse license identified; reference only", "No wording or exercises copied", "C1 participle clauses", "Supports general participle patterns, not item level"],
  ["SRC-BC-INVERTED-CONDITIONALS", "British Council LearnEnglish", "C1 grammar: inversion and conditionals", "https://learnenglish.britishcouncil.org/free-resources/grammar/c1/inversion-conditionals", "Reference for had/were/should conditional inversion", "Public grammar lesson and exercises", termsBC, "No open reuse license identified; reference only", "Original examples and questions", "C1 inversion", "Reference for forms only"],
  ["SRC-BC-CLAUSE-VERB-PATTERNS", "British Council LearnEnglish", "Grammar reference: clause structure and verb patterns", "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/clause-structure-verb-patterns", "Reference for verb + object, two-part verbs and complement patterns", "Public grammar reference", termsBC, "No open reuse license identified; reference only", "Original explanations and exercises", "B2 verb patterns", "Concept reference only; does not validate each app item"],
];

const sourcePath = "docs/hoc-lieu/sources.csv";
const sourceCsv = parseCsv(readFileSync(sourcePath, "utf8"));
const knownSourceIds = new Set(sourceCsv.rows.map((row) => row.source_id));
for (const [source_id, publisher, title, url, usable_material, access, terms_url, license_or_terms, attribution_or_conditions, scope, decision] of sourceDefs) {
  if (knownSourceIds.has(source_id)) continue;
  sourceCsv.rows.push({ source_id, publisher, title, url, checked_date: today, language: "English", usable_material, access, terms_url, license_or_terms, attribution_or_conditions, scope, decision });
}
writeCsv(sourcePath, sourceCsv.header, sourceCsv.rows);
const sourceById = new Map(sourceCsv.rows.map((source) => [source.source_id, source]));
const sourceUrls = (ids) => ids.split(";").map((id) => sourceById.get(id)?.url).filter(Boolean).join(";");

const csvEntries = (path) => {
  const text = readFileSync(path, "utf8");
  const lines = text.split(/\r?\n/);
  let level = "";
  let tag = "";
  const rows = [];
  for (const line of lines) {
    const bank = line.match(/level: "(A2|B1|B2|C1)", tag: "([^"]+)"/);
    if (bank) { level = bank[1]; tag = bank[2]; }
    const entry = line.match(/^\s+\["([^"\\]*(?:\\.[^"\\]*)*)", "([^"\\]*(?:\\.[^"\\]*)*)", "([^"\\]*(?:\\.[^"\\]*)*)"\],/);
    if (entry) rows.push({ word: entry[1], vi: entry[2], example: entry[3], level, tag });
  }
  return rows;
};
const slug = (value) => value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function lexicalLedger(path, batch, defaultIds, urls, evidenceScope, levelScope) {
  const rows = csvEntries(path);
  return rows.map((row) => ({
    item_id: `${slug(row.word)}-${batch.toLowerCase()}`, item_type: "lexical phrase", level: row.level,
    item: row.word, source_ids: defaultIds, source_urls: urls,
    evidence_scope: `${evidenceScope} Item-level CEFR, phrase-level IPA and translation accuracy are not certified by the references.`,
    authored_material: `Vietnamese meaning (${row.vi}), original sentence (“${row.example}”) and practice are app-authored; ${levelScope}; IPA intentionally blank pending separate review.`,
    checked_date: today,
  }));
}

const hiVocabulary = lexicalLedger(
  "content/data/vocabulary-a2-b1-hi-jd.ts", "hi-jd", "SRC-BC-VOCAB-A1-A2;SRC-BC-VOCAB-B1-B2",
  sourceUrls("SRC-BC-VOCAB-A1-A2;SRC-BC-VOCAB-B1-B2"),
  "British Council topic indexes inform the topic range and broad A1-A2/B1-B2 groupings only.",
  "A2/B1 label is an editorial estimate, not a wordlist-certified level",
);
const ikVocabulary = lexicalLedger(
  "content/data/vocabulary-b2-c1-ik-lr.ts", "ik-lr", "SRC-CAMBRIDGE-WORD-PATTERNS;SRC-CAMBRIDGE-COLLOCATION;SRC-BC-VERBS-PREPOSITIONS;SRC-MANCHESTER-PHRASEBANK",
  sourceUrls("SRC-CAMBRIDGE-WORD-PATTERNS;SRC-CAMBRIDGE-COLLOCATION;SRC-BC-VERBS-PREPOSITIONS;SRC-MANCHESTER-PHRASEBANK"),
  "Cambridge collocation/word-pattern and BC verb-preposition references support lexical-pattern concepts; Manchester Phrasebank informs broad academic functions only.",
  "B2/C1 labels are editorial estimates; sources do not validate individual phrases",
);

const hiGrammarSpecs = [
  ["a2-articles-specific-reference-hi-jd", "A2", "Articles: a/an, the and zero article", "SRC-BC-A1-A2-ARTICLES"],
  ["a2-count-uncount-quantifiers-hi-jd", "A2", "Countable/uncountable nouns and quantifiers", "SRC-BC-A1-A2-COUNTABLE"],
  ["a2-past-continuous-incident-hi-jd", "A2", "Past continuous and past simple", "SRC-BC-A1-A2-PAST-CONT"],
  ["a2-prepositions-place-time-hi-jd", "A2", "Prepositions of place and time", "SRC-BC-A1-A2-PREPOSITION-PLACE;SRC-BC-A1-A2-PREPOSITION-TIME"],
  ["a2-gerund-infinitive-hi-jd", "A2", "Verbs followed by -ing or to-infinitive", "SRC-BC-A1-A2-VERB-FORMS"],
  ["b1-present-perfect-finished-time-hi-jd", "B1", "Present perfect and finished past time", "SRC-BC-PRESENT-PERFECT"],
  ["b1-defining-relative-clauses-hi-jd", "B1", "Defining relative clauses", "SRC-BC-DEFINING-RELATIVE"],
  ["b1-reported-questions-hi-jd", "B1", "Reported questions", "SRC-BC-REPORTED-QUESTIONS"],
  ["b1-passive-process-hi-jd", "B1", "Passive voice for processes", "SRC-BC-PASSIVES"],
  ["b1-conditionals-unless-hi-jd", "B1", "First conditional and unless", "SRC-BC-CONDITIONALS"],
  ["b1-future-arrangements-hi-jd", "B1", "Will, going to and present continuous", "SRC-BC-FUTURE-FORMS"],
  ["b1-adjectives-ed-ing-hi-jd", "B1", "Adjectives ending in -ed and -ing", "SRC-BC-ED-ING"],
];
const ikGrammarSpecs = [
  ["b2-object-infinitive-ik-lr", "B2", "Verb + object + to-infinitive", "SRC-BC-CLAUSE-VERB-PATTERNS;SRC-CAMBRIDGE-VERB-PATTERNS"],
  ["b2-gerund-infinitive-meaning-ik-lr", "B2", "Gerund/infinitive meaning contrasts", "SRC-BC-VERB-PATTERNS"],
  ["b2-verbs-prepositions-ik-lr", "B2", "Verbs and prepositions", "SRC-BC-VERBS-PREPOSITIONS"],
  ["b2-preference-structures-ik-lr", "B2", "Prefer and would rather", "SRC-BC-WILL-WOULD;SRC-CAMBRIDGE-VERB-PATTERNS"],
  ["b2-past-modal-deductions-ik-lr", "B2", "Past modal deductions", "SRC-BRITISH-COUNCIL-GRAMMAR"],
  ["b2-past-perfect-continuous-ik-lr", "B2", "Past perfect continuous", "SRC-BC-PAST-PERFECT"],
  ["b2-passive-reporting-ik-lr", "B2", "Passive reporting structures", "SRC-BC-PASSIVES;SRC-BC-ADVANCED-PASSIVES"],
  ["b2-reduced-relative-clauses-ik-lr", "B2", "Reduced relative clauses", "SRC-BC-DEFINING-RELATIVE;SRC-BC-PARTICIPLE-CLAUSES"],
  ["c1-participle-clauses-ik-lr", "C1", "Participle clauses", "SRC-BC-PARTICIPLE-CLAUSES"],
  ["c1-reporting-verb-patterns-ik-lr", "C1", "Reporting verb patterns", "SRC-BC-REPORTING-PATTERNS"],
  ["c1-inverted-conditionals-ik-lr", "C1", "Inverted conditionals", "SRC-BC-INVERTED-CONDITIONALS"],
  ["c1-negative-inversion-ik-lr", "C1", "Negative inversion", "SRC-BC-NEGATIVE-INVERSION"],
  ["c1-cleft-focus-ik-lr", "C1", "Cleft sentences for focus", "SRC-BC-CLEFT-EMPHASIS"],
  ["c1-fronting-focus-ik-lr", "C1", "Fronting and information focus", "SRC-CAMBRIDGE-FRONTING"],
  ["c1-concession-structures-ik-lr", "C1", "Concession and contrast", "SRC-BC-CONTRASTING-IDEAS"],
  ["c1-academic-hedging-ik-lr", "C1", "Hedging and qualified claims", "SRC-MANCHESTER-PHRASEBANK;SRC-BRITISH-COUNCIL-GRAMMAR"],
];
const grammarLedger = (specs, batch, file) => specs.map(([item_id, level, item, source_ids]) => ({
  item_id, item_type: "grammar lesson", level, item, source_ids, source_urls: sourceUrls(source_ids),
  evidence_scope: "References support the rule or language function only; they do not certify app item difficulty or CEFR placement.",
  authored_material: `Article, Vietnamese explanation, original examples, correction and four exercises are app-authored in ${file}; static schema audit only.`,
  checked_date: today,
}));

const readerSpecs = [
  ["read-a2-service-desk-hi-jd", "A2", "A simpler market service desk"],
  ["read-a2-bus-route-hi-jd", "A2", "Finding the temporary bus stop"],
  ["read-a2-walking-club-hi-jd", "A2", "A gentle walking group"],
  ["read-b1-survey-study-hi-jd", "B1", "A clearer travel survey"],
  ["read-b1-rain-garden-hi-jd", "B1", "A rain garden trial"],
  ["read-b1-community-meeting-hi-jd", "B1", "Choosing a safer crossing"],
];
const hiReaders = readerSpecs.map(([item_id, level, item]) => ({
  item_id, item_type: "Reader passage", level, item, source_ids: level === "A2" ? "SRC-BC-VOCAB-A1-A2" : "SRC-BC-VOCAB-B1-B2",
  source_urls: sourceUrls(level === "A2" ? "SRC-BC-VOCAB-A1-A2" : "SRC-BC-VOCAB-B1-B2"),
  evidence_scope: "The fictional passage makes no external factual claims; British Council index is used only for broad language/topic range.",
  authored_material: "Original passage and eight comprehension questions; CEFR label is an editorial estimate; answer positions are rotated; static structure audit only.", checked_date: today,
}));

const ikReaderSpecs = [
  ["read-b2-project-pilot-ik-lr", "B2", "A pilot for shared project updates"],
  ["read-b2-study-survey-ik-lr", "B2", "Improving a study survey"],
  ["read-b2-repair-service-ik-lr", "B2", "A repair desk changes its booking system"],
  ["read-b2-public-discussion-ik-lr", "B2", "A meeting about a late bus"],
  ["read-c1-evidence-audit-ik-lr", "C1", "When two data sources disagree"],
  ["read-c1-service-charter-ik-lr", "C1", "Writing a service charter with clear limits"],
  ["read-c1-resilience-plan-ik-lr", "C1", "Planning for a records-system outage"],
  ["read-c1-evaluation-note-ik-lr", "C1", "A careful conclusion from a short trial"],
];
const ikReaders = ikReaderSpecs.map(([item_id, level, item]) => ({
  item_id, item_type: "Reader passage", level, item, source_ids: "SRC-CAMBRIDGE-WORD-PATTERNS;SRC-BRITISH-COUNCIL-GRAMMAR",
  source_urls: sourceUrls("SRC-CAMBRIDGE-WORD-PATTERNS;SRC-BRITISH-COUNCIL-GRAMMAR"),
  evidence_scope: "Fictional case studies contain no external factual claims; references inform vocabulary/grammar patterns only.",
  authored_material: "Original passage and eight comprehension questions; B2/C1 labels are editorial estimates; answer positions rotate; static structure audit only.", checked_date: today,
}));

const batchRoot = "docs/hoc-lieu/batches";
function paperLedger(batch, count, vocabulary, grammar, sourceIds, blueprint, file) {
  const urls = sourceUrls(sourceIds);
  return Array.from({ length: count }, (_, index) => {
    const code = `${batch}${String(index + 1).padStart(3, "0")}`;
    return {
      paper_id: `THPT-${code}`, paper_title: `THPT original practice ${code}`, activity_id_prefix: `exam-thpt-${code}-`,
      question_count: "40", minutes: "50", blueprint,
      source_ids: sourceIds, source_urls: urls,
      claims_checked: "MOET announcement checked: the published 2025 format lists English as one-answer multiple choice, 40 prompts and 50 minutes; it also says counts may be adjusted. MOET validates format only.",
      originality_and_limits: `All notices, flyers, dialogues, passages, questions, options, keys and explanations are original fictional practice in ${file}; not official, not psychometrically calibrated, not a prediction of a later exam format. The selected vocabulary/grammar banks rotate across papers.`,
      checked_date: today,
    };
  });
}
const moeIds = "SRC-MOET-FORMAT;SRC-MOET-SAMPLE";
writeCsv(`${batchRoot}/thpt-practice-papers-hi-jd.csv`, ["paper_id", "paper_title", "activity_id_prefix", "question_count", "minutes", "blueprint", "source_ids", "source_urls", "claims_checked", "originality_and_limits", "checked_date"], paperLedger(
  "HI", 100, 144, 48, moeIds,
  "6 vocabulary (A2-B1 lexical phrases) + 6 grammar + 5 ordering + 5 sentence insertion + 18 reading; original fictional contexts",
  "content/data/exam-thpt-practice-sets-hi-jd.ts",
));
writeCsv(`${batchRoot}/thpt-practice-papers-ik-lr.csv`, ["paper_id", "paper_title", "activity_id_prefix", "question_count", "minutes", "blueprint", "source_ids", "source_urls", "claims_checked", "originality_and_limits", "checked_date"], paperLedger(
  "IK", 120, 192, 64, moeIds,
  "6 vocabulary (B2-C1 collocations) + 6 grammar + 5 ordering + 5 sentence insertion + 18 reading; original fictional contexts",
  "content/data/exam-thpt-practice-sets-ik-lr.ts",
));

const hiItems = [...hiVocabulary, ...grammarLedger(hiGrammarSpecs, "hi-jd", "content/units/grammar-hi-jd.ts"), ...hiReaders];
const ikItems = [...ikVocabulary, ...grammarLedger(ikGrammarSpecs, "ik-lr", "content/units/grammar-ik-lr.ts"), ...ikReaders];
const itemHeader = ["item_id", "item_type", "level", "item", "source_ids", "source_urls", "evidence_scope", "authored_material", "checked_date"];
writeCsv(`${batchRoot}/vocabulary-grammar-hi-jd.csv`, itemHeader, hiItems);
writeCsv(`${batchRoot}/vocabulary-grammar-ik-lr.csv`, itemHeader, ikItems);

const coveragePath = "docs/hoc-lieu/coverage.csv";
const coverageCsv = parseCsv(readFileSync(coveragePath, "utf8"));
const addToList = (current, addition) => [...new Set([...(current ?? "").split(";").filter(Boolean), ...addition.split(";").filter(Boolean)])].join(";");
const thptSupport = "436 full-length THPT papers (435 original papers B–IK, 17,400 original MCQs, plus one legacy full paper); one additional 15-question short mock. Each new full paper has 40 single-answer MCQs/50 minutes.";
const latestThptSamples = "THPT-PRACTICE-4000-HIJD;THPT-PRACTICE-4800-IKLR";
for (const row of coverageCsv.rows) {
  if (["THPT-CLOZE", "THPT-ORDER", "THPT-INSERT", "THPT-READ", "EXP-MOCKS"].includes(row.coverage_id)) {
    row.repo_evidence = addToList(row.repo_evidence, "content/data/exam-thpt-practice-sets-hi-jd.ts;content/data/exam-thpt-practice-sets-ik-lr.ts;content/mock.ts;content/exams.ts");
    row.current_support = thptSupport;
    row.reference_source_status = "đã có nguồn đạt";
    row.reference_source_ids = moeIds;
    row.item_source_status = "All HI–IK–LR test content is original; official source is format-only";
    row.sample_id = addToList(row.sample_id, latestThptSamples);
    row.gap_or_note = "MOET confirms only the published 2025 format and sample; the announcement says counts may be adjusted. All app questions are fictional, original, not psychometrically calibrated and not predictive of 2027.";
  }
}
const newCoverage = [
  { coverage_id: "VOCAB-A2-B1-HIJD", group: "cefr_skill", form_or_experience: "A2-B1 vocabulary: everyday phrases", task: "Understand and use phrases for services, travel, health, study, community and opinions", skill: "vocabulary/speaking/writing", level_or_exam: "A2-B1 (editorial estimate)", platform: "Web; Android", repo_evidence: "content/data/vocabulary-a2-b1-hi-jd.ts; content/lexicon.ts; content/units/vocabulary-a2-b1-hi-jd.ts; content/course.ts", current_support: "144 original entries in six 24-item banks; six units with eight practice and four checkpoint activities each; phrase-level IPA left blank pending review.", reference_source_status: "đã có nguồn đạt", reference_source_ids: "SRC-BC-VOCAB-A1-A2;SRC-BC-VOCAB-B1-B2", item_source_status: "đã ghi provenance theo phrase; level, translation and IPA need independent review", sample_id: "VOCAB-A2-B1-HIJD", gap_or_note: "BC indexes support topic and broad range only, not individual phrases, translations or CEFR labels; app examples and tasks are original." },
  { coverage_id: "GRAMMAR-A2-B1-HIJD", group: "cefr_skill", form_or_experience: "A2-B1 grammar expansion", task: "Practise articles, countability, past narrative, prepositions, verb patterns, perfect, relative clauses, reported questions, passives, conditionals, future and -ed/-ing adjectives", skill: "grammar", level_or_exam: "A2-B1", platform: "Web; Android", repo_evidence: "content/units/grammar-hi-jd.ts; content/grammar-meta.ts; content/course.ts", current_support: "12 original grammar articles, four exercises each; linked from the six vocabulary units where relevant.", reference_source_status: "đã có nguồn đạt", reference_source_ids: "SRC-BC-A1-A2-ARTICLES;SRC-BC-A1-A2-COUNTABLE;SRC-BC-A1-A2-PAST-CONT;SRC-BC-A1-A2-PREPOSITION-PLACE;SRC-BC-A1-A2-PREPOSITION-TIME;SRC-BC-A1-A2-VERB-FORMS;SRC-BC-PRESENT-PERFECT;SRC-BC-DEFINING-RELATIVE;SRC-BC-REPORTED-QUESTIONS;SRC-BC-PASSIVES;SRC-BC-CONDITIONALS;SRC-BC-FUTURE-FORMS;SRC-BC-ED-ING", item_source_status: "đã ghi provenance theo bài grammar; examples/exercises original", sample_id: "GRAMMAR-A2-B1-HIJD", gap_or_note: "The A1-A2 -ed/-ing reference is below the app's editorial B1 label; the app level is not certified by that page." },
  { coverage_id: "READER-A2-B1-HIJD", group: "cefr_skill", form_or_experience: "A2-B1 Reader: everyday service and community", task: "Read for detail, sequence, vocabulary, limitation and next step", skill: "reading", level_or_exam: "A2-B1 (editorial estimate)", platform: "Web; Android", repo_evidence: "content/readings-a2-b1-hi-jd.ts; content/readings.ts", current_support: "Six original fictional passages with eight comprehension questions each; answer positions rotated across options.", reference_source_status: "đã có nguồn đạt", reference_source_ids: "SRC-BC-VOCAB-A1-A2;SRC-BC-VOCAB-B1-B2", item_source_status: "đã ghi provenance; passages are original fiction and levels editorial", sample_id: "READER-A2-B1-HIJD", gap_or_note: "External pages inform broad topic/level range only; the Reader texts and questions contain no copied source content." },
  { coverage_id: "VOCAB-B2-C1-IKLR", group: "cefr_skill", form_or_experience: "B2-C1 vocabulary: project, evidence and argument phrases", task: "Use collocations for project work, research, service decisions, evidence, governance, risk and qualified argument", skill: "vocabulary/reading/writing", level_or_exam: "B2-C1 (editorial estimate)", platform: "Web; Android", repo_evidence: "content/data/vocabulary-b2-c1-ik-lr.ts; content/lexicon.ts; content/units/vocabulary-b2-c1-ik-lr.ts; content/course.ts", current_support: "192 original phrases in eight 24-item units; each unit has eight practice plus four checkpoint activities; phrase-level IPA is blank pending review.", reference_source_status: "đã có nguồn đạt", reference_source_ids: "SRC-CAMBRIDGE-WORD-PATTERNS;SRC-CAMBRIDGE-COLLOCATION;SRC-BC-VERBS-PREPOSITIONS;SRC-MANCHESTER-PHRASEBANK", item_source_status: "đã ghi provenance từng phrase; CEFR/translation/IPA require independent review", sample_id: "VOCAB-B2-C1-IKLR", gap_or_note: "References support collocation patterns and broad academic functions; none validates each phrase, its translation or its editorial CEFR level." },
  { coverage_id: "GRAMMAR-B2-C1-IKLR", group: "cefr_skill", form_or_experience: "B2-C1 grammar: verb patterns and complex clauses", task: "Practise verb complements, past modals, past perfect continuous, reporting passives, reduced relatives, participle clauses, inversion, clefts, fronting, concession and hedging", skill: "grammar", level_or_exam: "B2-C1", platform: "Web; Android", repo_evidence: "content/units/grammar-ik-lr.ts; content/grammar-meta.ts; content/course.ts", current_support: "16 original articles with four exercises each; 64 grammar activities also sampled in the 120 THPT practice papers.", reference_source_status: "đã có nguồn đạt", reference_source_ids: "SRC-BC-CLAUSE-VERB-PATTERNS;SRC-CAMBRIDGE-VERB-PATTERNS;SRC-BC-VERB-PATTERNS;SRC-BC-VERBS-PREPOSITIONS;SRC-BC-WILL-WOULD;SRC-BRITISH-COUNCIL-GRAMMAR;SRC-BC-PAST-PERFECT;SRC-BC-PASSIVES;SRC-BC-ADVANCED-PASSIVES;SRC-BC-DEFINING-RELATIVE;SRC-BC-PARTICIPLE-CLAUSES;SRC-BC-REPORTING-PATTERNS;SRC-BC-INVERTED-CONDITIONALS;SRC-BC-NEGATIVE-INVERSION;SRC-BC-CLEFT-EMPHASIS;SRC-CAMBRIDGE-FRONTING;SRC-BC-CONTRASTING-IDEAS;SRC-MANCHESTER-PHRASEBANK", item_source_status: "đã ghi provenance theo bài grammar; app material is original", sample_id: "GRAMMAR-B2-C1-IKLR", gap_or_note: "Sources verify general grammar patterns, not app item difficulty. C1 labels need independent expert review." },
  { coverage_id: "READER-B2-C1-IKLR", group: "cefr_skill", form_or_experience: "B2-C1 Reader: evidence, services and resilience", task: "Read for evidence, inference, qualification, method and limits", skill: "reading", level_or_exam: "B2-C1 (editorial estimate)", platform: "Web; Android", repo_evidence: "content/readings-b2-c1-ik-lr.ts; content/readings.ts", current_support: "Eight original fictional passages with eight questions each; correct answer positions are rotated and explanations retained.", reference_source_status: "đã có nguồn đạt", reference_source_ids: "SRC-CAMBRIDGE-WORD-PATTERNS;SRC-BRITISH-COUNCIL-GRAMMAR", item_source_status: "đã ghi provenance; passages are original fiction and levels editorial", sample_id: "READER-B2-C1-IKLR", gap_or_note: "No external factual claims or source passages were reused. C1 reading difficulty is an editorial estimate and remains unvalidated." },
];
const coverageIds = new Set(coverageCsv.rows.map((row) => row.coverage_id));
for (const row of newCoverage) if (!coverageIds.has(row.coverage_id)) coverageCsv.rows.push(row);
writeCsv(coveragePath, coverageCsv.header, coverageCsv.rows);

const samplePath = "docs/hoc-lieu/samples/index.csv";
const sampleCsv = parseCsv(readFileSync(samplePath, "utf8"));
const newSamples = [
  { sample_id: "THPT-PRACTICE-4000-HIJD", file: "../../../content/data/exam-thpt-practice-sets-hi-jd.ts;../../../content/mock.ts;../../../content/exams.ts;../batches/thpt-practice-papers-hi-jd.csv", coverage_ids: "THPT-CLOZE;THPT-ORDER;THPT-INSERT;THPT-READ;EXP-MOCKS", activity_type: "choice", level: "THPT", skill: "mixed", task: "One 40-question vocabulary/grammar/reading paper", source_id: moeIds, authorship: "Original writing", validation_status: "Static audit: 100 papers × 40 questions; answer/index and explanation checks; package rebuilt; web/Android UI not run", notes: "HI001-HI100 adds 4,000 original MCQs. MOET is a format-only reference; not official or psychometrically calibrated." },
  { sample_id: "VOCAB-A2-B1-HIJD", file: "../../../content/data/vocabulary-a2-b1-hi-jd.ts;../../../content/units/vocabulary-a2-b1-hi-jd.ts;../../../content/lexicon.ts;../batches/vocabulary-grammar-hi-jd.csv", coverage_ids: "VOCAB-A2-B1-HIJD", activity_type: "choice/match/order/write", level: "A2-B1 editorial estimate", skill: "vocabulary", task: "Six 24-phrase banks with practice and checkpoint activities", source_id: "SRC-BC-VOCAB-A1-A2;SRC-BC-VOCAB-B1-B2", authorship: "Original writing", validation_status: "Static audit: 144/144 examples contain the target phrase; package rebuilt; UI not run", notes: "Six units; 8 practice + 4 checkpoint each; no phrase-level IPA or independently confirmed CEFR labels." },
  { sample_id: "GRAMMAR-A2-B1-HIJD", file: "../../../content/units/grammar-hi-jd.ts;../../../content/grammar-meta.ts;../batches/vocabulary-grammar-hi-jd.csv", coverage_ids: "GRAMMAR-A2-B1-HIJD", activity_type: "choice/fill/order", level: "A2-B1", skill: "grammar", task: "Twelve articles and 48 exercises", source_id: "SRC-BC-A1-A2-ARTICLES;SRC-BC-A1-A2-COUNTABLE;SRC-BC-A1-A2-PAST-CONT;SRC-BC-PRESENT-PERFECT;SRC-BC-DEFINING-RELATIVE;SRC-BC-REPORTED-QUESTIONS;SRC-BC-PASSIVES;SRC-BC-CONDITIONALS;SRC-BC-FUTURE-FORMS", authorship: "Original writing", validation_status: "Static structure audit; type check and package build passed; UI not run", notes: "Sources verify rule patterns only; exercise items and examples are original." },
  { sample_id: "READER-A2-B1-HIJD", file: "../../../content/readings-a2-b1-hi-jd.ts;../../../content/readings.ts;../batches/vocabulary-grammar-hi-jd.csv", coverage_ids: "READER-A2-B1-HIJD", activity_type: "choice", level: "A2-B1 editorial estimate", skill: "reading", task: "Six original passages with eight questions each", source_id: "SRC-BC-VOCAB-A1-A2;SRC-BC-VOCAB-B1-B2", authorship: "Original fiction", validation_status: "Static audit: 48 questions; correct option rotated across three positions; package rebuilt; UI not run", notes: "Passages make no external factual claims; level remains editorial." },
  { sample_id: "THPT-PRACTICE-4800-IKLR", file: "../../../content/data/exam-thpt-practice-sets-ik-lr.ts;../../../content/mock.ts;../../../content/exams.ts;../batches/thpt-practice-papers-ik-lr.csv", coverage_ids: "THPT-CLOZE;THPT-ORDER;THPT-INSERT;THPT-READ;EXP-MOCKS", activity_type: "choice", level: "THPT", skill: "mixed", task: "One 40-question vocabulary/grammar/reading paper", source_id: moeIds, authorship: "Original writing", validation_status: "Static audit: 120 × 40; no duplicate options; 4,800 keys valid and exactly 1,200 per answer position; package rebuilt; UI not run", notes: "IK001-IK120 is original practice under the published 2025 sample format, not official, calibrated or predictive." },
  { sample_id: "VOCAB-B2-C1-IKLR", file: "../../../content/data/vocabulary-b2-c1-ik-lr.ts;../../../content/units/vocabulary-b2-c1-ik-lr.ts;../../../content/lexicon.ts;../batches/vocabulary-grammar-ik-lr.csv", coverage_ids: "VOCAB-B2-C1-IKLR", activity_type: "choice/match/order/write", level: "B2-C1 editorial estimate", skill: "vocabulary", task: "Eight 24-phrase banks with practice and checkpoint activities", source_id: "SRC-CAMBRIDGE-WORD-PATTERNS;SRC-CAMBRIDGE-COLLOCATION;SRC-BC-VERBS-PREPOSITIONS;SRC-MANCHESTER-PHRASEBANK", authorship: "Original writing", validation_status: "Static audit: 192/192 examples contain the target phrase; package rebuilt; UI not run", notes: "Eight units; 8 practice + 4 checkpoint each; phrase level and IPA need independent review." },
  { sample_id: "GRAMMAR-B2-C1-IKLR", file: "../../../content/units/grammar-ik-lr.ts;../../../content/grammar-meta.ts;../batches/vocabulary-grammar-ik-lr.csv", coverage_ids: "GRAMMAR-B2-C1-IKLR", activity_type: "choice/fill/order", level: "B2-C1", skill: "grammar", task: "Sixteen articles and 64 exercises", source_id: "SRC-BC-CLAUSE-VERB-PATTERNS;SRC-BC-VERB-PATTERNS;SRC-BC-VERBS-PREPOSITIONS;SRC-BC-PAST-PERFECT;SRC-BC-PARTICIPLE-CLAUSES;SRC-BC-INVERTED-CONDITIONALS;SRC-BC-CLEFT-EMPHASIS;SRC-CAMBRIDGE-FRONTING;SRC-BC-CONTRASTING-IDEAS", authorship: "Original writing", validation_status: "Static structure audit; 64 grammar questions also mapped into the mock bank; type check and package build passed; UI not run", notes: "References verify rule patterns only; C1 level and item difficulty are not calibrated." },
  { sample_id: "READER-B2-C1-IKLR", file: "../../../content/readings-b2-c1-ik-lr.ts;../../../content/readings.ts;../batches/vocabulary-grammar-ik-lr.csv", coverage_ids: "READER-B2-C1-IKLR", activity_type: "choice", level: "B2-C1 editorial estimate", skill: "reading", task: "Eight original passages with eight questions each", source_id: "SRC-CAMBRIDGE-WORD-PATTERNS;SRC-BRITISH-COUNCIL-GRAMMAR", authorship: "Original fiction", validation_status: "Static audit: 64 questions; answer positions varied; package rebuilt; UI not run", notes: "Fictional case studies; no source text or external facts reused; C1 level requires review." },
];
const sampleIds = new Set(sampleCsv.rows.map((row) => row.sample_id));
for (const row of newSamples) if (!sampleIds.has(row.sample_id)) sampleCsv.rows.push(row);
writeCsv(samplePath, sampleCsv.header, sampleCsv.rows);

function replaceReportSection(report, heading, section) {
  const start = report.indexOf(heading);
  if (start < 0) return `${report.trimEnd()}\n\n${section}\n`;
  const next = report.indexOf("\n## ", start + heading.length);
  return next < 0 ? `${report.slice(0, start)}${section}\n` : `${report.slice(0, start)}${section}\n\n${report.slice(next + 1)}`;
}

const reportPath = "docs/hoc-lieu/report.md";
let report = readFileSync(reportPath, "utf8");
const coverageRows = coverageCsv.rows.length;
const sampleRows = sampleCsv.rows.length;
const sourcesTotal = sourceCsv.rows.length;
const sourceCovered = coverageCsv.rows.filter((row) => row.reference_source_status === "đã có nguồn đạt").length;
const sourceApplicable = coverageCsv.rows.filter((row) => row.reference_source_status !== "không áp dụng").length;
const sourceHeld = sourceCsv.rows.filter((source) => /hold/i.test(source.decision ?? "")).length;
const sourceCandidates = sourcesTotal - sourceHeld;
const itemProvenance = coverageCsv.rows.filter((row) => row.item_source_status?.startsWith("đã")).length;
const itemApplicable = coverageCsv.rows.filter((row) => row.item_source_status !== "không áp dụng").length;
const sampleCovered = coverageCsv.rows.filter((row) => row.sample_id?.trim()).length;
const sampleApplicable = coverageCsv.rows.filter((row) => row.coverage_id !== "EXP-TUTOR").length;
report = report.replace(/\*\*Ngày kiểm kê:\*\*[^\n]*/, `**Ngày kiểm kê:** 16-12-2026`);
report = report.replace(/\*\*Phạm vi:\*\*[^\n]*/, "**Phạm vi:** A1–C1, IELTS, TOEIC và tiếng Anh thi tốt nghiệp THPT; lô hiện tại tích hợp 192 phrase entries B2–C1, 16 bài grammar, tám Reader passage và 120 đề THPT IK001–IK120 (4.800 câu). Lũy kế B–IK có 435 đề gốc/17.400 câu; app có thêm một đề đủ 40 câu cũ và một mock ngắn 15 câu.");
report = report.replace(/- Ma trận có \*\*\d+ dòng\*\*:.*\n/, `- Ma trận có **${coverageRows} dòng**: 11 kiểu tương tác, 35 ô kỹ năng CEFR, 39 nhiệm vụ thi, 13 trải nghiệm và các dòng provenance theo lô học liệu.\n`);
report = report.replace(/- \*\*Độ phủ nguồn tham chiếu định dạng\/cấp độ:.*\n/, `- **Độ phủ nguồn tham chiếu định dạng/cấp độ: ${sourceCovered}/${sourceApplicable} ô áp dụng (${(100 * sourceCovered / sourceApplicable).toFixed(1)}%)**. Nguồn xác nhận cấu trúc, chủ đề hoặc nguyên tắc; không cấp quyền sao chép nội dung.\n`);
report = report.replace(/- \*\*Độ phủ nguồn\/provenance cho nội dung học cụ thể:.*\n/, `- **Độ phủ provenance nội dung học cụ thể: ${itemProvenance}/${itemApplicable} ô áp dụng (${(100 * itemProvenance / itemApplicable).toFixed(1)}%)**. Những ô này có hồ sơ lô hoặc nguồn item; phrase-level CEFR/IPA còn cần rà riêng.\n`);
report = report.replace(/- \*\*Độ phủ mẫu trong ma trận:.*\n/, `- **Độ phủ mẫu trong ma trận: ${sampleCovered}/${sampleApplicable} ô áp dụng (${(100 * sampleCovered / sampleApplicable).toFixed(1)}%)**; chỉ mục có ${sampleRows} dòng. Chỉ tính mẫu JSON đã rà schema: 11/${sampleApplicable}.\n`);
report = report.replace(/- Có \*\*\d+ bản ghi nguồn\*\*:.*/, `- Có **${sourcesTotal} bản ghi nguồn**; nội dung có bản quyền được dùng để đối chiếu nguyên tắc hoặc định dạng, không sao chép vào app.`);
const currentSnapshot = `Repo tham chiếu commit \`ab69dde\`; gói SQLite Android sau hai lô mới hiện có **7.601 từ, 97 unit, 80 passage, 22.143 activity, 472 đề tổng mọi dạng (gồm 436 đề THPT đủ 40 câu) và 13 prompt**. Hai lô HI–JD/IK–LR đóng góp 336 phrase entries, 28 bài grammar/112 bài tập, 14 Reader passage/112 câu hỏi và 220 đề/8.800 câu. Gói được dựng lại bằng \`scripts/pack-course.ts\`; chưa chạy UI web/Android. Các thay đổi khác có sẵn trong cây làm việc vẫn được giữ nguyên.`;
report = report.replace(/Repo tham chiếu commit `ab69dde`;[^\n]*/, currentSnapshot);
report = report.replace(/\| CEFR A1–C1 \| 35 \|[^\n]*/, "| CEFR A1–C1 | 35 | 592 phrase entries qua các lô; 25 unit từ vựng, 50 bài grammar và 24 Reader passage mới trong các lô được kiểm kê | Ma trận kỹ năng giữ 35 ô; CEFR phrase labels và IPA vẫn cần rà độc lập |" );
report = report.replace(/\| THPT English 2025–2026 \| 4 \|[^\n]*/, "| THPT English 2025–2026 | 4 | 436 đề đủ 40 câu (435 đề gốc B–IK/17.400 câu và một đề cũ) cộng một mock ngắn 15 câu | 50 phút theo mẫu luyện 2025; nội dung tự soạn, chưa hiệu chuẩn |" );
report = report.replace(/\| Trải nghiệm học \| 13 \|[^\n]*/, "| Trải nghiệm học | 13 | Các lô IELTS Reading, trọng âm, 11 lô mock THPT và học liệu CEFR đã nối; tutor động không áp dụng | Trải nghiệm cố định còn thiếu sample_id riêng; runtime UI chưa chạy |" );
const sourceSummary = `\`sources.csv\` có ${sourcesTotal} bản ghi, gồm URL nội dung và cột \`terms_url\`. ${sourceCandidates} nguồn là tham khảo/ứng viên; ${sourceHeld} nguồn ở HOLD vì quyền phân phối chưa rõ. ${sourceCovered}/${sourceApplicable} ô áp dụng trong \`reference_source_status\` có nguồn làm căn cứ cho cấp độ, cấu trúc thi hoặc quy tắc ngữ pháp; ${coverageRows - sourceApplicable} ô không cần nguồn chuẩn hóa riêng. Nguồn cấu trúc chính:`;
report = report.replace(/`sources\.csv` có \d+ bản ghi, gồm URL nội dung và cột `terms_url`\.[^\n]*/, sourceSummary);
report = report.replace(/\*\*\d+\/\d+ hàng nhiệm vụ thi\*\* có liên kết mẫu:.*?\n/, "**39/39 hàng nhiệm vụ thi** có liên kết mẫu: 12 trỏ đến item repo chưa kiểm runtime, 6 là mẫu Reading thuộc bộ ba passage, 3 prompt Writing, 18 đặc tả thiết kế và bốn hàng THPT cùng nối tới 436 đề đủ 40 câu (435 đề gốc B–IK và một đề cũ). Nội dung đã đóng gói; giao diện chưa chạy.\n");
report = report.replace(/Khi tính độ phủ mẫu, một hàng được tính nếu `sample_id` mở tới mẫu JSON, item trong repo, đặc tả mẫu hoặc nội dung đã nối\.[^\n]*/, `Khi tính độ phủ mẫu, một hàng được tính nếu \`sample_id\` mở tới mẫu JSON, item trong repo, đặc tả mẫu hoặc nội dung đã nối. Vì vậy tỷ lệ ${sampleCovered}/${sampleApplicable} không được hiểu là số mẫu đã kiểm thử: 18 mẫu còn mô tả thiết kế, 12 là con trỏ repo chưa kiểm runtime, 11 là JSON đã rà schema, các lô khóa học/Reader/Writing và 11 lô mock THPT đã vào nội dung nhưng chưa chạy runtime. **${sampleApplicable - sampleCovered} hàng** chưa có liên kết mẫu riêng gồm 33 hàng CEFR và 9 trải nghiệm nội dung cố định.`);
report = report.replace(/App hiện có \*\*\d+ đề đủ 40 câu\*\*:[^\n]*/, "App hiện có **436 đề đủ 40 câu**: 435 đề gốc B–IK/17.400 câu và một đề cũ, cùng một mock ngắn 15 câu. IK–LR đóng góp 4.800 câu mới; blueprint 6+6+5+5+18 là lựa chọn luyện tập do app đặt. Đề tự soạn chưa hiệu chuẩn tâm trắc và không dự đoán cấu trúc 2027. [Cấu trúc Bộ GDĐT từ 2025](https://vqa.moet.gov.vn/vi/news/thong-bao/cau-truc-dinh-dang-de-thi-tot-nghiep-thpt-tu-nam-2025-74.html), [đề tham khảo](https://vqa.moet.gov.vn/vi/news/tin-tuc-su-kien/de-thi-tham-khao-ky-thi-tot-nghiep-thpt-tu-nam-2025-159.html).");
const itemSummary = `- **Nguồn theo item:** ${itemApplicable - itemProvenance}/${itemApplicable} ô áp dụng chưa có provenance đủ cho item cụ thể (**${itemProvenance}/${itemApplicable} đã ghi provenance hoặc phạm vi tham chiếu, ${(100 * itemProvenance / itemApplicable).toFixed(1)}%**). Các ledger theo lô mới ghi hồ sơ nguồn và phạm vi; không xác nhận từng phrase hoặc mức CEFR. Nguồn thi không thay thế hồ sơ theo câu, passage, đáp án, transcript, ảnh hoặc audio.`;
report = report.replace(/- \*\*Nguồn theo item:\*\*[^\n]*/, itemSummary);
report = report.replace(/- \*\*Cấp độ và phát âm:\*\*[^\n]*/, "- **Cấp độ và phát âm:** CEFR-J chỉ tới A1–B2 trong workbook; trang liên hệ hiện hành yêu cầu xin phép trước khi dùng thương mại, hồ sơ chưa có văn bản cho phép. Oxford 5000 vẫn ở HOLD. Các phrase bank B2/C1 trong các lô AX–CD, CE–EF, EG–HH và IK–LR (400 entries) đều mang nhãn biên tập; IPA phrase-level chưa được kiểm tra độc lập. C1 phrase bank chưa thay thế một danh sách C1 được cấp phép và thẩm định.");
report = report.replace(/- \*\*Web\/Android:\*\*[^\n]*/, "- **Web/Android:** Không phải mọi form có tương tác tương ứng trên hai nền tảng. Android còn một số trường hợp nhập văn bản chung thay cho token/line sorting. 25 unit từ vựng, 50 bài grammar, 24 Reader passage và 436 mock THPT đủ 40 câu đã vào gói Android nhưng chưa kiểm tra runtime.");
report = report.replace(/- Đã parse các CSV và kiểm ID nguồn\/mẫu, đường dẫn nội bộ sau cập nhật:.*\n/, `- Đã parse các CSV và kiểm ID nguồn/mẫu, đường dẫn nội bộ sau cập nhật: **${coverageRows} dòng ma trận, ${sourcesTotal} nguồn, ${sampleRows} dòng chỉ mục mẫu**; độ phủ tham chiếu ${sourceCovered}/${sourceApplicable}, provenance ${itemProvenance}/${itemApplicable}, mẫu ${sampleCovered}/${sampleApplicable}. Tất cả source ID và sample ID trong ma trận/ledger đều phân giải được; các đường dẫn nội bộ đã được kiểm tra. Không chạy bộ test ứng dụng.\n`);
report = report.replace(/- 11 mẫu JSON và các lô W–HH trước đã được rà cấu trúc ở lượt trước\.[^\n]*/, "- 11 mẫu JSON và các lô trước đã được rà cấu trúc tĩnh ở các lượt trước. `npx tsx scripts/pack-course.ts` hoàn tất; SQLite hiện có **7.601 từ, 97 unit, 80 passage, 22.143 activity, 472 đề và 13 prompt**. Kiểm cấu trúc lô IK–LR: 120 đề × 40 câu; đủ bốn lựa chọn phân biệt, key/giải thích hợp lệ và cân bằng 1.200 đáp án ở từng vị trí A–D. `npx tsc --noEmit` và import kiểm tra nội dung đã hoàn tất. Chưa chạy giao diện hoặc luồng trả lời web/Android; không chạy test suite. 18 đặc tả trong `samples/proposed/gaps.md` vẫn là thiết kế, chưa thành câu hỏi chạy được. Chưa có recording/ảnh thực tế để kiểm phát hoặc so transcript.");
report = report.replace(/1\. Bổ sung provenance cho \d+ ô còn thiếu:[^\n]*/, `1. Bổ sung provenance cho ${itemApplicable - itemProvenance} ô còn thiếu: ID item, URL trực tiếp tới entry/file/revision, quyền riêng cho text/audio/image, ghi công, ngày kiểm và đáp án/transcript; xin xác nhận CEFR-J trước khi phân phối thương mại và rà độc lập IPA phrase-level.`);
report = report.replace(/5\. Rà chéo đáp án, độ khó và trải nghiệm của \d+ mock THPT đủ 40 câu với giáo viên\/người biên soạn, ưu tiên \d+ đề gốc B–HH;/, "5. Rà chéo đáp án, độ khó và trải nghiệm của 436 mock THPT đủ 40 câu với giáo viên/người biên soạn, ưu tiên 435 đề gốc B–IK;");
const handoffStart = report.indexOf("## Tệp bàn giao");
if (handoffStart >= 0) {
  const handoffEnd = report.indexOf("\n## ", handoffStart + "## Tệp bàn giao".length);
  const end = handoffEnd < 0 ? report.length : handoffEnd;
  let handoff = report.slice(handoffStart, end).split(/\r?\n/);
  const batchPaths = [
    "batches/thpt-practice-papers-hi-jd.csv", "batches/vocabulary-grammar-hi-jd.csv",
    "batches/thpt-practice-papers-ik-lr.csv", "batches/vocabulary-grammar-ik-lr.csv",
  ];
  handoff = handoff.filter((line) => !batchPaths.some((path) => line.includes(path)));
  while (handoff.length && !handoff[handoff.length - 1].trim()) handoff.pop();
  handoff.push(
    "- [Provenance 100 đề luyện THPT HI–JD](batches/thpt-practice-papers-hi-jd.csv)",
    "- [Provenance 144 phrase entries, 12 bài grammar và sáu Reader passage HI–JD](batches/vocabulary-grammar-hi-jd.csv)",
    "- [Provenance 120 đề luyện THPT IK–LR](batches/thpt-practice-papers-ik-lr.csv)",
    "- [Provenance 192 phrase entries, 16 bài grammar và tám Reader passage IK–LR](batches/vocabulary-grammar-ik-lr.csv)",
  );
  const cleanedHandoff = handoff.join("\n").replace(/\n+$/, "");
  report = report.slice(0, handoffStart) + cleanedHandoff + "\n" + (handoffEnd < 0 ? "\n" : report.slice(handoffEnd));
}

const hiSection = [
  "## Lô mới: 100 đề THPT HI001–HI100 và học liệu A2–B1",
  "",
  "Lô HI–JD bổ sung **100 đề/4.000 câu**, nhiều hơn EG–HH trước 20 đề/800 câu (25%). Mỗi đề 40 câu/50 phút, blueprint luyện 6 vocabulary + 6 grammar + 5 ordering + 5 sentence insertion + 18 reading. Bộ GDĐT chỉ được dùng để đối chiếu định dạng 2025; thông báo cho phép điều chỉnh số câu. Tất cả đề, ngữ liệu, câu hỏi, lựa chọn, đáp án và giải thích đều tự viết, hư cấu; không phải đề chính thức, chưa hiệu chuẩn tâm trắc và không dự báo format 2027. [Ledger từng đề](batches/thpt-practice-papers-hi-jd.csv).",
  "",
  "Lô có **144 cụm A2–B1** trong sáu unit, **12 bài grammar/48 bài tập** và **sáu Reader passage/48 câu hỏi**. British Council được dùng để đối chiếu nhóm chủ đề/cấp độ tổng quát và quy tắc ngữ pháp; không sao chép ví dụ, bài tập hay đoạn đọc. Phiên âm phrase-level để trống; nhãn từ vựng là ước lượng biên tập và chưa qua thẩm định. [Ledger phrase, grammar và Reader](batches/vocabulary-grammar-hi-jd.csv).",
  "",
  "Kiểm tra tĩnh: 144/144 câu ví dụ có chứa nguyên cụm đích; đáp án Reader được xoay qua các vị trí. Lô đã được đóng gói vào SQLite Android. Chưa chạy màn học web/Android.",
].join("\n");
const ikSection = [
  "## Lô mới: 120 đề THPT IK001–IK120 và vocabulary/grammar B2–C1",
  "",
  "Lô IK–LR bổ sung **120 đề/4.800 câu**, nhiều hơn lô HI–JD trước 20 đề/800 câu (20%). Mỗi đề 40 câu/50 phút theo blueprint 6 vocabulary + 6 grammar + 5 ordering + 5 sentence insertion + 18 reading. Bộ GDĐT xác minh định dạng mẫu công bố năm 2025, không xác minh nội dung ứng dụng và thông báo cho biết số câu có thể được điều chỉnh. Đề hoàn toàn tự soạn, hư cấu, không chính thức, chưa hiệu chuẩn tâm trắc và không dự báo định dạng 2027. [Ledger từng đề](batches/thpt-practice-papers-ik-lr.csv).",
  "",
  "Thêm **192 phrase entries** trong tám unit B2–C1, **16 bài grammar/64 bài tập** và **tám Reader passage/64 câu hỏi**. Chủ đề gồm dự án, nghiên cứu, quyết định dịch vụ, lập luận, đánh giá bằng chứng, quản trị, rủi ro và hedging. Cambridge/British Council/Manchester Phrasebank chỉ đối chiếu mẫu từ và quy tắc; không nhập phrase template, ví dụ, văn bản hay bài tập. Phrase-level CEFR và IPA chưa được xác minh độc lập. [Ledger phrase, grammar và Reader](batches/vocabulary-grammar-ik-lr.csv).",
  "",
  "Kiểm tra tĩnh: 192/192 câu ví dụ có cụm đích; 120 đề có 40 câu, không có đáp án ngoài phạm vi hoặc lựa chọn trùng; 4.800 đáp án phân bố đều 1.200 ở mỗi vị trí. Gói SQLite Android được tạo lại. Chưa chạy UI web/Android hoặc hiệu chuẩn độ khó.",
].join("\n");
report = replaceReportSection(report, "## Lô mới: 100 đề THPT HI001–HI100 và học liệu A2–B1", hiSection);
report = replaceReportSection(report, "## Lô mới: 120 đề THPT IK001–IK120 và vocabulary/grammar B2–C1", ikSection);
writeFileSync(reportPath, report, "utf8");

console.log(JSON.stringify({
  sources: sourcesTotal, coverage: coverageCsv.rows.length, samples: sampleCsv.rows.length,
  hiPapers: 100, ikPapers: 120, hiItems: hiItems.length, ikItems: ikItems.length,
  referenceCoverage: `${sourceCovered}/${sourceApplicable}`, itemProvenance: `${itemProvenance}/${itemApplicable}`,
  sampleCoverage: `${sampleCovered}/${sampleApplicable}`,
}, null, 2));
