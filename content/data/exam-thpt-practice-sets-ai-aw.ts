import { buildThptPracticePapers, type PassageSpec, type ThptPaperSpec, type ThptQuestionSpec } from "@/content/data/exam-thpt-practice-helper";

const passage = (
  topic: string,
  setting: string,
  aim: string,
  before: string,
  first: string,
  method: string,
  benefit: string,
  challenge: string,
  word: string,
  definition: string,
  inference: string,
  next: string,
): PassageSpec => ({ topic, setting, aim, before, first, method, benefit, challenge, word, definition, inference, next });

const vocabularyBank: ThptQuestionSpec[] = [
  { sentence: "After comparing the two records, the group was ready to ___.", options: ["draw a conclusion", "do a conclusion", "set a conclusion", "give a conclusion"], explain: "Draw a conclusion is the natural verb–noun combination for deciding what information supports." },
  { sentence: "We divided the editing work so that everyone could ___ on Friday.", options: ["meet the deadline", "touch the deadline", "reach the deadline", "do the deadline"], explain: "Meet a deadline means finish work by the required time." },
  { sentence: "Before approving the plan, two readers wanted to ___ about the missing access note.", options: ["raise a concern", "lift a concern", "make a concern", "build a concern"], explain: "Raise a concern means bring a possible problem to someone's attention." },
  { sentence: "After discussing the schedule, both clubs managed to ___.", options: ["reach an agreement", "arrive an agreement", "make to agreement", "bring agreement"], explain: "Reach an agreement is the standard combination in this sentence." },
  { sentence: "Leaving a cable across the only exit could ___.", options: ["pose a risk", "put a risk", "set a risk", "make a risk"], explain: "Pose a risk means create a possible danger." },
  { sentence: "The revised map was designed to ___ of visitors missing the side entrance.", options: ["address the issue", "answer the issue", "resolve the issue to", "discuss out the issue"], explain: "Address an issue means deal with a problem or question." },
  { sentence: "The attendance chart can ___ for a small change after the new sign was installed.", options: ["provide evidence", "give an evidence", "make evidence for", "do evidences"], explain: "Provide evidence is a natural collocation; evidence is normally uncountable in this use." },
  { sentence: "Do not ___ that every reader knows the abbreviation.", options: ["make an assumption", "do an assumption", "take an assumption", "build an assumption"], explain: "Make an assumption is the usual expression." },
  { sentence: "The students will ___ before they write the report.", options: ["carry out research", "make out research", "do out research", "perform a research"], explain: "Carry out research is standard; research is generally uncountable here." },
  { sentence: "The organizers took ___ to keep the entrance clear.", options: ["measures", "steps of", "actions for", "methods to"], explain: "Take measures means put actions in place to address a situation." },
  { sentence: "Clear headings can ___ in helping readers scan a long page.", options: ["play a role", "do a role", "take a role on", "make role"], explain: "Play a role means contribute to an outcome." },
  { sentence: "A confusing label may ___ on how quickly visitors find the room.", options: ["have an impact", "make an impact to", "do an impact", "take impact"], explain: "Have an impact on is the standard pattern." },
  { sentence: "When reading a long notice, ___ the word that signals contrast.", options: ["pay attention to", "give attention for", "make attention to", "look attention at"], explain: "Pay attention to is the correct verb phrase and preposition." },
  { sentence: "The team had to ___ travel time before choosing a venue.", options: ["take into account", "put into account", "make in account", "take in an account"], explain: "Take something into account means consider it during a decision." },
  { sentence: "The committee will ___ after it has reviewed the feedback.", options: ["come to a decision", "arrive a decision", "make to a decision", "do the decision"], explain: "Come to a decision is a natural expression for deciding after discussion." },
  { sentence: "The class achieved its ___ of publishing a clear map.", options: ["goal", "aim at", "purpose to", "target for"], explain: "Achieve a goal is the standard combination." },
  { sentence: "The access plan gives ___ to people who need a step-free route.", options: ["priority", "precedence of", "prefer", "firstness"], explain: "Give priority to someone means treat their needs as especially important." },
  { sentence: "A complete redesign by tomorrow is ___ because the team has not started.", options: ["highly unlikely", "strongly unlikely", "deeply unlikely", "fully unlikely"], explain: "Highly is the natural degree adverb with unlikely." },
  { sentence: "The new guide is ___ online and at the library desk.", options: ["widely available", "widely accessible", "broadly obtainable", "largely supplied"], explain: "Widely available means obtainable through many locations or channels." },
  { sentence: "The volunteers were ___ of the room's closing time.", options: ["fully aware", "fully knowing", "entirely conscious", "whole aware"], explain: "Fully aware of is the usual adjective phrase." },
  { sentence: "The two survey questions are ___ because both ask about the same route.", options: ["closely related", "near related", "tight connected", "close relating"], explain: "Closely related describes a strong connection between two things." },
  { sentence: "I ___ saving a backup before editing the original file.", options: ["strongly recommend", "deeply recommend", "highly suggest", "firmly propose"], explain: "Strongly recommend is the natural adverb–verb combination." },
  { sentence: "Short audio guides are becoming ___ in small museums.", options: ["increasingly common", "increasingly usual", "more increasingly common", "increased common"], explain: "Increasingly common means becoming common to a greater degree over time." },
  { sentence: "Attendance remained ___ across the three sessions.", options: ["relatively stable", "relatively steadying", "comparatively stability", "relative stable"], explain: "Relatively stable is an adjective phrase describing little change by comparison." },
  { sentence: "The report ___ between what was observed and what was inferred.", options: ["draws a distinction", "does a distinction", "raises a distinction", "puts distinction"], explain: "Draw a distinction means make the difference between ideas clear." },
  { sentence: "___ that the sample covers only one afternoon.", options: ["Bear in mind", "Hold in mind of", "Carry in mind", "Keep to mind"], explain: "Bear in mind is a fixed phrase meaning remember a relevant point." },
  { sentence: "The follow-up interviews may ___ why some readers skipped the note.", options: ["shed light on", "drop light at", "throw a light to", "put light on to"], explain: "Shed light on means help explain or clarify something." },
  { sentence: "A ___ connects a claim to relevant evidence and acknowledges limits.", options: ["compelling argument", "compelling reasonability", "convincing argumentation", "compelled argument"], explain: "A compelling argument is persuasive because it is well supported." },
  { sentence: "With only six responses, the team recorded ___.", options: ["a tentative conclusion", "a temporary conclude", "a tentatively conclusion", "a tentative concluding"], explain: "Tentative is an adjective that can describe a provisional conclusion." },
  { sentence: "A change in room layout is ___ for the shorter queue, though it is not proven.", options: ["a plausible explanation", "a plausibly explanation", "a plausibility explanation", "a plausible explain"], explain: "Plausible means reasonable or believable given the available information." },
  { sentence: "A ___ of participants asked for larger print.", options: ["significant proportion", "significant proportional", "significantly proportion", "significance proportion"], explain: "Proportion is the noun; significant modifies it." },
  { sentence: "The editor combined the interview notes into ___.", options: ["a coherent account", "a coherence account", "a coherently account", "a coherent accounting"], explain: "Coherent is the adjective describing an organised, understandable account." },
  { sentence: "The result may ___ that the original sign was difficult to see.", options: ["raise the possibility", "rise the possibility", "raise a possible", "rise possibility of"], explain: "Raise the possibility means introduce a potential explanation." },
  { sentence: "A narrow doorway can ___ when large displays must be moved.", options: ["pose a challenge", "make a challenge", "put challenge", "raise a challenging"], explain: "Pose a challenge is the natural phrase for creating a difficulty." },
  { sentence: "After comparing the three proposals, the panel managed to ___.", options: ["reach a consensus", "make a consensus", "take consensus", "arrive consensus"], explain: "Reach a consensus means arrive at shared agreement." },
  { sentence: "A short deadline may ___ volunteer editors.", options: ["exert pressure on", "exercise pressure to", "make pressure over", "apply a pressure for"], explain: "Exert pressure on someone means place demands or strain on them." },
  { sentence: "The timetable is ___ change if the hall is unavailable.", options: ["subject to", "subject for", "submitted to", "subject with"], explain: "Be subject to change means change remains possible or may be required." },
  { sentence: "Uneven access remains ___ for the organisers.", options: ["a matter of concern", "a matter for concernment", "a concern matter", "a concern of matter"], explain: "A matter of concern is a natural noun phrase for something worrying." },
  { sentence: "The forecast rests on ___ about how many visitors will attend.", options: ["a fundamental assumption", "a fundament assumption", "a fundamentally assumed", "a foundation assume"], explain: "Fundamental is the adjective describing a basic assumption." },
  { sentence: "The notes support ___ of the pause, but other readings remain possible.", options: ["a valid interpretation", "a validity interpretation", "a validly interpretation", "an interpret valid"], explain: "Valid is the adjective modifying interpretation." },
  { sentence: "A claim this broad would require ___.", options: ["a substantial body of evidence", "a substantial evidence body", "a substantially body of evidence", "a substance body of evidences"], explain: "A substantial body of evidence is a fixed academic-style phrase." },
  { sentence: "The need for clearer access is ___, although solutions differ.", options: ["widely acknowledged", "wide acknowledged", "widely acknowledging", "broadly acknowledge"], explain: "Widely acknowledged is a passive adjective phrase meaning recognised by many." },
  { sentence: "Comparing two unlike schedules is ___ without shared criteria.", options: ["inherently difficult", "inherent difficulty", "inherently difficulty", "inherently difficultly"], explain: "Inherently is an adverb modifying the adjective difficult." },
  { sentence: "The proposal remains ___ among the three groups.", options: ["highly contentious", "high contentious", "highly contention", "contentiously high"], explain: "Contentious is the adjective; highly modifies its degree." },
  { sentence: "The second review was ___ of the first team's notes.", options: ["largely independent", "large independent", "largely independence", "independent largely of"], explain: "Largely modifies the adjective independent." },
  { sentence: "In this small sample, the pattern was ___ the time of day.", options: ["strongly associated with", "strongly association to", "strong association with", "strongly associated to"], explain: "The adjective associated is followed by with." },
  { sentence: "After one small trial, the outcome is ___.", options: ["by no means certain", "by no means certainly", "in no means certain", "by no mean certain"], explain: "By no means certain is a fixed phrase expressing strong uncertainty." },
  { sentence: "A lower count does ___ that the service has failed.", options: ["not necessarily imply", "not necessary imply", "not necessarily means", "not needfully imply"], explain: "Not necessarily imply means the evidence does not force that conclusion." },
];

const grammarBank: ThptQuestionSpec[] = [
  { sentence: "The ___ of the comments took longer than expected.", options: ["analysis", "analyze", "analytical", "analytically"], explain: "The article The signals that a noun is needed here." },
  { sentence: "The guide was ___ because its steps were easy to follow.", options: ["effective", "effectiveness", "effectively", "effect"], explain: "A linking verb is followed by an adjective describing the guide." },
  { sentence: "The team described the ___ of the change in its report.", options: ["significance", "significant", "significantly", "signify"], explain: "The phrase the ___ of needs a noun." },
  { sentence: "The map was not fully ___, so the editor corrected two labels.", options: ["accurate", "accuracy", "accurately", "inaccuracy"], explain: "Was is followed by an adjective describing the map." },
  { sentence: "They will ___ the second version after the meeting.", options: ["assess", "assessment", "assessed", "assessing"], explain: "Will is followed by the base-form verb." },
  { sentence: "The writer offered a careful ___ of the results.", options: ["interpretation", "interpret", "interpretive", "interpreting"], explain: "A careful ___ needs a noun after the adjective." },
  { sentence: "The key was still on the desk; the caretaker ___ have locked it away.", options: ["can't", "must", "should", "will"], explain: "The clue makes that past action impossible in this scenario: can't have + participle." },
  { sentence: "The lights were on and the door was open, so the group ___ have been working late.", options: ["must", "can't", "should", "would"], explain: "Must have expresses a strong deduction from the clues." },
  { sentence: "No one checked the upload log. The file ___ have gone to the wrong folder.", options: ["might", "must", "can't", "should"], explain: "Might have leaves this explanation as a possibility." },
  { sentence: "The room was locked all evening. Visitors ___ have entered during that period.", options: ["couldn't", "must", "may", "should"], explain: "Couldn't have expresses an impossible past event given the condition." },
  { sentence: "The draft is missing, but we have no record. Someone ___ have moved it.", options: ["may", "must", "can't", "should"], explain: "May have marks an uncertain possibility." },
  { sentence: "The timer had stopped before the session ended; it ___ have run out of power.", options: ["might", "can't", "mustn't", "should"], explain: "Might have is a cautious deduction about a possible past cause." },
  { sentence: "If the club ___ one more volunteer, it would open a second desk.", options: ["had", "has", "will have", "would have"], explain: "The second conditional uses a past form in the if-clause and would in the result." },
  { sentence: "If we had saved a copy, we ___ the edits.", options: ["would not have lost", "will not lose", "would not lose", "did not lose"], explain: "A past unreal condition takes would have + past participle in the result." },
  { sentence: "If I ___ the coordinator, I would check the access route first.", options: ["were", "am", "will be", "would be"], explain: "Were is the conventional form in a hypothetical second conditional." },
  { sentence: "If the notice had been clearer, fewer people ___ for directions.", options: ["would have asked", "will ask", "would ask", "had asked"], explain: "The imagined past result uses would have + past participle." },
  { sentence: "Suppose the venue ___ unexpectedly; what would the team do?", options: ["closed", "closes", "will close", "would close"], explain: "The past form closed marks a hypothetical situation; would belongs in the result." },
  { sentence: "If the team had checked the date, it ___ the conflict.", options: ["might have noticed", "might notice", "will have noticed", "had noticed"], explain: "Might have + past participle describes a possible result that did not happen." },
  { sentence: "___ you need another copy, please contact the desk.", options: ["Should", "Would", "Had", "Did"], explain: "Should + subject + base verb is a formal alternative to an if-clause." },
  { sentence: "___ we checked the route, we would have seen the barrier.", options: ["Had", "Were", "Should", "Would"], explain: "Had we checked is an inverted third conditional." },
  { sentence: "___ the hall to close, the session would move online.", options: ["Were", "Had", "Should", "Would"], explain: "Were + subject + to-infinitive introduces a less likely hypothetical condition." },
  { sentence: "Which form is correct? ___ you have any questions, email the organiser.", options: ["Should", "Would", "Had", "Do"], explain: "Should you have is a formal conditional inversion." },
  { sentence: "___ the editor not checked the label, the error would have remained.", options: ["Had", "Would", "Were", "Should"], explain: "Had + subject + not + past participle forms a negative inverted third conditional." },
  { sentence: "___ the route change, the team would need a second map.", options: ["Were", "Had", "Should", "Would"], explain: "Were the route to change uses inversion with a to-infinitive." },
  { sentence: "___ the comments, the editor rewrote the instructions.", options: ["Having reviewed", "Reviewed having", "To reviewing", "Was reviewing"], explain: "Having + past participle marks a completed action before the main action." },
  { sentence: "___ in large type, the notice was easier to read.", options: ["Printed", "Printing", "Having print", "To print"], explain: "The past participle gives a passive meaning: the notice was printed." },
  { sentence: "Choose the sentence whose introductory phrase has a clear subject.", options: ["Walking into the hall, visitors noticed the display.", "Walking into the hall, the display noticed the visitors.", "Walking into the hall, the room seemed unusually quiet.", "Walking into the hall, the bright poster caught everyone's eye."], explain: "Visitors are the ones walking into the hall; the other options attach the phrase to a thing or place." },
  { sentence: "___ the dates, the coordinator sent the invitations. (After she had checked)", options: ["Having checked", "Checked having", "Having check", "To checked"], explain: "Having checked shows that the check was completed first by the coordinator." },
  { sentence: "___ by the first-time readers, the label was revised again.", options: ["Misunderstood", "Misunderstanding", "Having misunderstand", "To misunderstand"], explain: "The past participle Misunderstood gives a passive meaning for the label." },
  { sentence: "Choose the sentence with a matching subject.", options: ["Reviewing the entries, the librarian found a duplicate.", "Reviewing the entries, a duplicate appeared in the catalogue.", "Reviewing the entries, the catalogue showed a duplicate.", "Reviewing the entries, the discovery became clear."], explain: "The librarian is the person reviewing the entries; the other options attach the phrase to a thing or finding." },
];

type Seed = {
  letter: string;
  organizer: string;
  event: string;
  eventVenue: string;
  flyer: string;
  flyerVenue: string;
  project: string;
  issue: string;
  result: string;
  nextStep: string;
  nameA: string;
  nameB: string;
  passages: [PassageSpec, PassageSpec];
};

const seeds: Seed[] = [
  {
    letter: "ai", organizer: "North Gate Language Club", event: "Phrase-Map Workshop", eventVenue: "the learning commons", flyer: "Library Wayfinding Walk", flyerVenue: "the east entrance", project: "phrase-map workshop", issue: "new learners remembered translations but missed common word partners", result: "grouping phrases by purpose helped learners recall them in new sentences", nextStep: "try the map with a different topic", nameA: "Mai", nameB: "Huy",
    passages: [
      passage("a phrase map for academic writing", "North Gate learning commons", "help learners connect a word with useful partners", "single-word cards did not show how a phrase worked in a sentence", "asked participants to build short examples from prompt cards", "compared examples that used a phrase correctly with near-miss combinations", "a compact map linking a claim, evidence and a cautious conclusion", "some phrases fit one context but sounded too strong in another", "collocation", "a familiar combination of words", "word knowledge includes how words combine in context", "test the map with a new writing topic"),
      passage("a route guide for library visitors", "North Gate public library", "reduce repeated questions about study rooms", "the old guide named rooms but did not show the route between them", "watched visitors follow the printed instructions", "moved the direction cue beside the relevant junction", "fewer visitors had to return to the entrance desk", "the north corridor was closed during one observation", "wayfinding", "the process of finding a route through a place", "a useful guide needs location cues at decision points", "repeat the walk when every corridor is open"),
    ],
  },
  {
    letter: "aj", organizer: "Harbourview Science Society", event: "Word-Family Lab", eventVenue: "the science studio", flyer: "Label-Reading Challenge", flyerVenue: "the museum foyer", project: "science-word family board", issue: "students confused the verb form with its related noun", result: "sorting forms by sentence position made the differences easier to notice", nextStep: "add examples from another school subject", nameA: "Vy", nameB: "An",
    passages: [
      passage("a word-family board for a science display", "Harbourview school studio", "help students select the right grammatical form", "learners chose familiar endings without checking the sentence", "collected examples from short science captions", "sorted each form by its role in a complete sentence", "a board connecting a verb, noun and adjective form", "some related forms changed spelling as well as ending", "word family", "a group of forms connected by a shared base", "sentence position and meaning both guide word-form choice", "add a review task using unfamiliar examples"),
      passage("a plain-language label check", "the harbour museum foyer", "make exhibit labels easier to understand", "several labels used technical terms before explaining them", "asked pairs to mark where they paused", "tested a shorter definition beside each term", "a revised set of labels with clearer first-use explanations", "shortening every sentence could remove useful qualifications", "register", "the level of formality or style suited to a context", "simpler wording still needs to preserve relevant limits", "ask another class to review the new labels"),
    ],
  },
  {
    letter: "ak", organizer: "Maple Street Learning Circle", event: "Vocabulary Review Evening", eventVenue: "Room 4 at Maple Hall", flyer: "Context-Clue Trail", flyerVenue: "the community reading room", project: "weekly phrase-review log", issue: "learners recognised a phrase on the day but forgot it a week later", result: "short retrieval prompts revealed which phrases were ready for use", nextStep: "compare a second set of review prompts", nameA: "Linh", nameB: "Quang",
    passages: [
      passage("a retrieval log for new phrases", "Maple Street learning circle", "help learners bring phrases to mind without a model", "the original review showed the phrase beside its translation", "covered the phrase column and recalled examples from memory", "marked each response as ready, uncertain or not recalled", "a small list of phrases that needed another review", "a correct translation did not always lead to correct use", "retrieval", "the act of bringing learned information back to mind", "recall and use in a new sentence are different checks", "repeat the log after another study interval"),
      passage("a context-clue trail", "the community reading room", "practise inferring meaning from nearby text", "some clues were too weak to support one clear answer", "asked pairs to underline the words around each target", "compared two interpretations and the evidence for each", "a revised trail with more informative contexts", "a nearby word can still be misleading without the whole sentence", "inference", "a conclusion drawn from clues rather than stated directly", "context helps but readers should confirm an inference against the full passage", "add a final task where learners explain their clue"),
    ],
  },
  {
    letter: "al", organizer: "Eastfield English Workshop", event: "Grammar Error Clinic", eventVenue: "the Eastfield study room", flyer: "Sentence-Repair Session", flyerVenue: "the adult learning centre", project: "grammar clinic worksheet", issue: "participants corrected a visible error but sometimes introduced a second one", result: "asking for a reason after each correction reduced unsupported edits", nextStep: "include examples with more than one possible rewrite", nameA: "Tuan", nameB: "My",
    passages: [
      passage("an error clinic for sentence editing", "Eastfield study room", "teach learners to explain the reason behind a correction", "answer sheets showed the corrected form but not the grammar choice", "asked learners to underline the subject and the verb", "added a one-line explanation after each edited sentence", "more learners could identify why agreement had changed", "some sentences allowed more than one natural rewrite", "diagnosis", "identifying the nature of a problem before responding", "explaining a correction can reveal whether the rule was understood", "add a note when several answers are acceptable"),
      passage("a repair session for sentence order", "the adult learning centre", "help learners place clauses in a clear order", "participants focused on individual words instead of the links between ideas", "marked reference words and contrast signals", "reordered clauses before checking punctuation", "a clearer paragraph sequence", "a sentence may be grammatical but still weaken the paragraph flow", "cohesion", "the way parts of a text connect to one another", "word order practice can include meaning links as well as syntax", "test the sequence with a new short text"),
    ],
  },
  {
    letter: "am", organizer: "Stonebridge Library Friends", event: "Reading-and-Phrase Fair", eventVenue: "the main library hall", flyer: "Reader's Note Exchange", flyerVenue: "the west reading room", project: "phrase notebook exchange", issue: "examples from one topic did not always transfer to other topics", result: "learners adapted phrases more successfully when they wrote their own examples", nextStep: "compare examples across two different reading topics", nameA: "Thao", nameB: "Kien",
    passages: [
      passage("a notebook exchange for reading groups", "Stonebridge main library", "share useful phrases without copying full paragraphs", "participants collected isolated words without recording their context", "selected short expressions from their own notes", "wrote an original example and a short usage label", "a cross-topic collection that learners could revise", "some entries were too broad to explain how a phrase was used", "transfer", "using something learned in a different situation", "original examples help test whether a phrase can move to a new context", "review the entries with a different reading group"),
      passage("a reading circle's note system", "Stonebridge west reading room", "help members find evidence for a discussion", "readers marked many details but did not connect them to claims", "wrote a short claim beside each selected detail", "sorted notes into support, contrast and unanswered questions", "a more focused discussion guide", "a detail can be relevant without proving a broad claim", "relevance", "the quality of being connected to the question at hand", "notes become more useful when their link to a claim is explicit", "invite another group to challenge the links"),
    ],
  },
  {
    letter: "an", organizer: "Lakeside Debate Society", event: "Evidence-and-Phrase Forum", eventVenue: "the Lakeside arts room", flyer: "Discussion Skills Taster", flyerVenue: "the student centre", project: "debate phrase cards", issue: "speakers used strong claims when their examples were limited", result: "a certainty scale helped speakers qualify claims more precisely", nextStep: "record a second discussion and review the wording", nameA: "Phuc", nameB: "Nhi",
    passages: [
      passage("a phrase board for a student debate", "Lakeside arts room", "help speakers disagree while keeping their claims specific", "early drafts used absolute words without matching evidence", "highlighted claims and circled the evidence that supported them", "added alternative phrases for degrees of certainty", "a more balanced set of debate prompts", "qualifying every sentence can make a speaker sound evasive", "calibration", "adjusting the strength of a claim to fit its support", "careful language should be clear as well as cautious", "practise the phrases in a timed discussion"),
      passage("a forum on discussing evidence", "the student centre", "help speakers connect a reason to a specific example", "participants repeated opinions without explaining their basis", "asked each speaker to add one checkable detail", "used a response card to distinguish support from assumption", "more questions about the evidence behind a claim", "a vivid example can still be unrepresentative", "counterexample", "an example that challenges a general claim", "discussion improves when claims can be tested against cases", "collect examples from a different subject"),
    ],
  },
  {
    letter: "ao", organizer: "Hilltop Community Museum", event: "Bilingual Label Workshop", eventVenue: "the Hilltop gallery", flyer: "Museum Language Walk", flyerVenue: "the south gallery door", project: "bilingual science labels", issue: "direct translations sounded unnatural in some English phrases", result: "reviewing word partners improved the clarity of both versions", nextStep: "ask visitors to compare the revised labels", nameA: "Ha", nameB: "Binh",
    passages: [
      passage("a bilingual label workshop", "Hilltop community gallery", "make exhibit text clear in both languages", "literal translations preserved words but not natural combinations", "asked two readers to explain each label in their own words", "checked the English phrases against learner-dictionary usage notes", "a set of shorter, more readable labels", "some terms had no single matching expression in the other language", "equivalence", "a relationship of similar meaning rather than identical form", "translation choices should preserve meaning and sound natural in context", "review the display with visitors from different age groups"),
      passage("a route through a small museum", "the south gallery", "make the visit easier to follow for first-time visitors", "the printed map showed rooms but omitted the order of the displays", "asked visitors to trace their route with a pencil", "placed a numbered marker at each decision point", "a route card that could be checked while walking", "the numbered path did not fit visitors who wanted to skip a room", "flexibility", "the ability to adapt when needs or plans differ", "a guide should support more than one reasonable route", "offer both a full route and a short version"),
    ],
  },
  {
    letter: "ap", organizer: "Cedar Lane Youth Radio", event: "Podcast Script Lab", eventVenue: "the Cedar Lane media room", flyer: "Clear-Speech Recording Practice", flyerVenue: "Studio B", project: "student podcast script", issue: "listeners could not tell which speaker a pronoun referred to", result: "repeating a key noun at transitions made the explanation easier to follow", nextStep: "test the revised script with a listener who did not see it", nameA: "Khoa", nameB: "Yen",
    passages: [
      passage("a script lab for a student podcast", "Cedar Lane media room", "make a short discussion understandable to listeners", "several pronouns had more than one possible reference", "read the script aloud without showing the page", "marked pauses where listeners requested clarification", "a revised draft with clearer references and transitions", "repeating a noun too often made the speech sound heavy", "reference", "the person or idea a word points back to", "spoken writing needs clear links that survive without page layout", "ask an unfamiliar listener to review the next draft"),
      passage("a recording practice for clear speech", "Studio B at Cedar Lane", "help hosts deliver names and key details clearly", "the first recording rushed through numbers and dates", "recorded the same short notice at two different paces", "compared listener notes rather than judging speed alone", "a slower version with clearer dates", "a very slow delivery sounded unnatural", "intelligibility", "how easily a listener can understand speech", "a useful speaking pace balances clarity and natural delivery", "test the script with another pair of listeners"),
    ],
  },
  {
    letter: "aq", organizer: "West Market Writing Circle", event: "Peer-Editing Studio", eventVenue: "the market learning room", flyer: "Paragraph-Flow Workshop", flyerVenue: "the second-floor classroom", project: "peer-editing checklist", issue: "reviewers focused on spelling before checking the main claim", result: "a two-pass checklist separated meaning review from sentence edits", nextStep: "compare the order of comments in the next workshop", nameA: "Duc", nameB: "Trang",
    passages: [
      passage("a checklist for peer editors", "West Market learning room", "help reviewers give useful feedback in a short session", "comments corrected minor spelling while missing a confusing main point", "asked reviewers to state the writer's main claim first", "separated meaning questions from copy-editing marks", "comments that writers could act on in sequence", "a checklist could not replace discussion between writer and reviewer", "prioritise", "decide which task or issue is most important first", "the order of review can affect the quality of feedback", "revise the checklist after another peer-editing session"),
      passage("a workshop on paragraph flow", "the second-floor classroom", "help writers connect examples to a central idea", "paragraphs included details with no clear link to the topic sentence", "coloured each example according to the claim it supported", "moved or removed details that did not advance the point", "a more coherent paragraph outline", "a smooth transition cannot fix an unsupported claim", "coherence", "the quality of being logically connected and understandable", "paragraph flow depends on relationships between ideas, not only linking words", "try the method with a longer draft"),
    ],
  },
  {
    letter: "ar", organizer: "Brookside Data Club", event: "Data-Storytelling Afternoon", eventVenue: "the Brookside lab", flyer: "Chart Caption Challenge", flyerVenue: "the public learning hub", project: "chart-caption practice", issue: "captions listed values but did not describe the main pattern", result: "a one-sentence overview helped readers understand what to compare", nextStep: "test captions on charts from a different topic", nameA: "Minh", nameB: "Lan",
    passages: [
      passage("a chart-caption challenge", "Brookside public learning hub", "teach readers to describe a pattern before listing values", "early captions repeated labels without stating the main change", "asked learners to write one overview sentence first", "compared the sentence with the chart's axes and units", "captions that directed readers toward the largest pattern", "a clear overview could still omit an important exception", "overview", "a short statement of the broad pattern or main point", "summary and detail should be checked against the displayed data", "review the captions with an unfamiliar chart"),
      passage("a data-storytelling afternoon", "Brookside lab", "help learners explain one comparison accurately", "some draft explanations compared values from different periods", "checked the units and categories before writing", "matched every claim to a visible part of the chart", "a short account that separated trend from speculation", "a chart alone could not explain why the pattern occurred", "speculation", "an idea that goes beyond what the available evidence establishes", "visual data supports description more readily than causal explanation", "add an evidence note to each new chart story"),
    ],
  },
  {
    letter: "as", organizer: "Old Town Archive Volunteers", event: "Oral-History Notes Day", eventVenue: "the archive reading room", flyer: "Interview-Question Workshop", flyerVenue: "the records room", project: "oral-history note guide", issue: "short notes blurred a speaker's exact words with the editor's summary", result: "separate labels made quotation and paraphrase easier to distinguish", nextStep: "review one more interview using the new guide", nameA: "Bao", nameB: "Ngoc",
    passages: [
      passage("a note guide for an oral-history project", "Old Town archive reading room", "preserve useful interview details for later review", "the notes mixed direct quotations with the writer's summary", "compared the audio transcript with the draft notes", "added separate markers for quotation, paraphrase and uncertainty", "a more transparent record of what each note represented", "some audio passages were difficult to hear clearly", "attribution", "showing whose words or ideas are being reported", "clear labels reduce the risk of presenting a summary as an exact quotation", "revisit uncertain sections before publishing an extract"),
      passage("a workshop on interview questions", "the archive records room", "help volunteers ask questions that invite detailed responses", "several prompts could be answered with only yes or no", "rewrote a question to ask for a specific example", "tested the prompts in a short role-play", "more detailed practice responses", "a leading question could suggest the answer the interviewer expects", "leading", "worded in a way that encourages a particular answer", "open questions still need neutral wording", "review the prompts with an interviewer from another team"),
    ],
  },
  {
    letter: "at", organizer: "Pine Ridge Digital Study Group", event: "Flashcard Design Sprint", eventVenue: "the Pine Ridge media lab", flyer: "Recall-Without-a-Hint Session", flyerVenue: "the school library", project: "digital phrase cards", issue: "cards revealed the translation before learners tried to recall the phrase", result: "hiding the answer made uncertainty visible during practice", nextStep: "compare the cards with a short written prompt", nameA: "Hanh", nameB: "Son",
    passages: [
      passage("a design sprint for digital phrase cards", "Pine Ridge media lab", "make vocabulary practice require active recall", "the previous card displayed the answer immediately", "asked learners to predict the phrase before revealing it", "added a confidence mark beside every response", "a review queue that included uncertain answers", "confidence ratings could be inaccurate without a later check", "retrieval cue", "a prompt that helps bring stored information to mind", "a useful card asks for recall and then provides feedback", "compare the cards with a short sentence task"),
      passage("a study session without hints", "Pine Ridge school library", "help learners notice which phrases they can use independently", "learners recognised answers when they saw them but could not produce them", "covered the phrase list and wrote a response from a clue", "checked each response against its context and form", "a clearer distinction between recognition and recall", "one short session did not show long-term retention", "recognition", "identifying something previously seen when it appears again", "recognition and independent retrieval are different task demands", "repeat the check after several days"),
    ],
  },
  {
    letter: "au", organizer: "Greenway Reading Project", event: "Annotation Skills Forum", eventVenue: "the Greenway study hall", flyer: "Evidence-Marking Walkthrough", flyerVenue: "the reading lab", project: "reading annotation guide", issue: "highlighted pages contained too many details to review efficiently", result: "short labels helped readers distinguish claims from examples", nextStep: "try the guide with a longer passage", nameA: "Phuong", nameB: "Nam",
    passages: [
      passage("a guide to annotating a difficult passage", "Greenway reading lab", "help readers keep track of the writer's reasoning", "highlighting every unfamiliar phrase obscured the paragraph structure", "marked claims, evidence and questions with separate symbols", "compared the symbols with the passage outline", "a shorter set of notes that preserved the argument", "symbols could be misunderstood unless their meaning was agreed", "annotation", "a brief note or mark added to a text", "selective notes can make a reasoning chain easier to revisit", "test the symbols with a partner who has not seen the guide"),
      passage("an evidence-marking walkthrough", "Greenway study hall", "separate a passage's stated facts from a reader's inference", "students treated a reasonable guess as if it were directly stated", "asked them to point to the exact supporting words", "labelled unsupported details as inference rather than fact", "more precise answers to detail questions", "some questions required combining information across sentences", "explicit", "stated clearly rather than left for the reader to infer", "a careful reader checks whether a claim is explicit or inferred", "add a multi-sentence question to the next session"),
    ],
  },
  {
    letter: "av", organizer: "Riverside Speaking Lab", event: "Fluency Rehearsal Day", eventVenue: "the riverside arts room", flyer: "Short-Talk Practice", flyerVenue: "the community stage", project: "short-talk rehearsal cards", issue: "speakers memorised full scripts and lost their place after a missed word", result: "keyword prompts made it easier to continue in their own words", nextStep: "repeat the talk with a new audience", nameA: "Khanh", nameB: "Vy",
    passages: [
      passage("rehearsal cards for a short talk", "Riverside arts room", "help speakers organise ideas without memorising every sentence", "speakers stopped when they forgot one scripted phrase", "replaced full sentences with three keywords per section", "recorded a second version using the same outline", "talks that continued after a minor wording change", "keyword prompts still needed a clear order", "fluency", "the ability to continue speaking with reasonable ease", "a flexible outline can support speech while leaving room for natural wording", "try the cards with a new topic and audience"),
      passage("short-talk practice on a community stage", "the community stage", "help speakers make key points easy to follow", "some talks included useful details but no signposts", "asked listeners to note where a new point began", "added brief transitions between the three ideas", "a talk with clearer movement from point to point", "too many signposts made the delivery sound mechanical", "signpost", "a word or phrase that shows how ideas are organised", "signposts work best when they clarify real relationships", "review the recording with a different listener"),
    ],
  },
  {
    letter: "aw", organizer: "Central Exam-Prep Circle", event: "Mock-Test Review Session", eventVenue: "the Central study centre", flyer: "Answer-Reasoning Clinic", flyerVenue: "the exam practice room", project: "post-test error log", issue: "students recorded scores but did not track why an answer was wrong", result: "classifying errors showed whether the issue involved form, meaning or evidence", nextStep: "review the log after the next practice set", nameA: "Loi", nameB: "Anh",
    passages: [
      passage("an error log after a mock test", "Central study centre", "turn a score report into a focused review plan", "the first log recorded totals but not question types", "grouped missed items by vocabulary, grammar and reading evidence", "wrote one next action beside each pattern", "a short plan tied to recurring errors", "a single mistake did not always reveal a stable weakness", "diagnostic", "providing information that can help identify a learning need", "error patterns are more useful than one total when planning practice", "compare the next two practice sets before drawing a broad conclusion"),
      passage("a clinic on answer reasoning", "the exam practice room", "help learners explain why an option fits the text", "some correct answers came from guessing rather than checking evidence", "asked learners to underline a clue for each selected answer", "reviewed one distractor and why it did not fit", "more answers supported by a specific clue", "a clue may be relevant but insufficient by itself", "distractor", "an incorrect option designed to attract an uncareful response", "explaining both the correct choice and a distractor checks reasoning more deeply", "repeat the exercise with a new passage"),
    ],
  },
];

function buildSpecs(): ThptPaperSpec[] {
  const dates = ["Saturday 7 August 2027", "Saturday 14 August 2027", "Saturday 21 August 2027"];
  const flyerDates = ["Sunday 8 August 2027", "Sunday 15 August 2027", "Sunday 22 August 2027"];
  const times = ["9:00 a.m.", "10:30 a.m.", "1:00 p.m.", "2:30 p.m.", "4:00 p.m."];
  return seeds.map((seed, i) => ({
    letter: seed.letter,
    organizer: seed.organizer,
    event: seed.event,
    eventDate: dates[i % dates.length],
    eventTime: times[i % times.length],
    eventVenue: seed.eventVenue,
    eventDeadline: "4 August 2027",
    eventAudience: "students, families and community volunteers",
    eventAction: `join the ${seed.event.toLowerCase()} and review its activity guide`,
    eventItem: "a notebook and a reusable water bottle",
    eventOptional: "A printed checklist",
    eventRule: "Keep the main exit clear during the session",
    eventRegistration: "through the organiser's information desk",
    flyer: seed.flyer,
    flyerDate: flyerDates[i % flyerDates.length],
    flyerTime: times[(i + 2) % times.length],
    flyerVenue: seed.flyerVenue,
    flyerAudience: "learners who want to practise clear English",
    flyerAction: `test a short guide related to ${seed.project}`,
    flyerItem: "a pencil and one example from a recent task",
    flyerRule: "Participants may take notes but should not photograph other learners' work",
    flyerDeadline: "5 August 2027",
    flyerRegistration: "at the learning-centre desk",
    project: seed.project,
    issue: seed.issue,
    result: seed.result,
    nextStep: seed.nextStep,
    nameA: seed.nameA,
    nameB: seed.nameB,
    passages: seed.passages,
    vocabularyQuestions: Array.from({ length: 6 }, (_, j) => vocabularyBank[(i * 3 + j) % vocabularyBank.length]),
    grammarQuestions: Array.from({ length: 6 }, (_, j) => grammarBank[(i * 2 + j) % grammarBank.length]),
  }));
}

const built = buildThptPracticePapers(buildSpecs());
export const thptPracticeAIAW = built;
