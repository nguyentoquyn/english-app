import { words } from "@/content/lexicon";
import { buildThptPracticePapers, type PassageSpec, type ThptPaperSpec, type ThptQuestionSpec } from "@/content/data/exam-thpt-practice-helper";

type ThemeSeed = [
  organizer: string, event: string, eventVenue: string, flyer: string, flyerVenue: string,
  project: string, issue: string, firstAction: string, benefit: string, challenge: string,
  nextStep: string, nameA: string, nameB: string, termA: string, definitionA: string,
  termB: string, definitionB: string,
];

const roots: ThemeSeed[] = [
  ["Riverside Repair Circle", "Tool-Return Trial", "the old boathouse", "Repair-Label Clinic", "the riverside workshop", "a shared tool library", "borrowers could not tell which items needed repair", "added a numbered return card to each tool", "staff could check the condition before lending", "the first week included only daytime returns", "repeat the check during evening hours", "Hanh", "Duy", "inventory", "a complete list of items held by an organisation", "wear", "damage or change caused by regular use"],
  ["North Gate Archive Group", "Photo-Record Review", "the town archive", "Caption-Writing Session", "the reading room", "a catalogue of neighbourhood photographs", "several captions did not name the street or approximate date", "added a source note and an uncertainty field", "readers could distinguish confirmed details from estimates", "some prints had no original envelope", "ask former residents to review the uncertain captions", "Phuong", "Kiet", "caption", "a short description placed with an image", "estimate", "a reasoned calculation that may not be exact"],
  ["Meadow School Gardeners", "Seed-Exchange Check", "the school greenhouse", "Planting-Note Workshop", "the garden shelter", "a register for donated seeds", "packets sometimes lacked a collection date", "recorded source and planting month separately", "volunteers could compare packets before planting", "some donations contained mixed varieties", "keep mixed packets separate until identified", "Tram", "Bao", "germination", "the process by which a seed begins to grow", "variety", "a type within a group of plants"],
  ["Eastside Water Watch", "Rain-Log Method Review", "the community hall", "Gauge-Reading Demo", "the garden path", "a shared rainfall log", "volunteers measured at different times of day", "agreed on one daily reading window", "entries became easier to compare", "two readings were missed during a storm", "mark missing readings instead of estimating them", "My", "Long", "interval", "a period between two events or measurements", "baseline", "a starting measure used for comparison"],
  ["Harbour Shade Mapping Team", "Cool-Space Directory Trial", "the ferry library", "Opening-Hours Check", "the harbour noticeboard", "a directory of indoor spaces during hot weather", "the first list omitted opening hours", "added a last-checked date beside each entry", "readers could plan before leaving home", "one venue changed its schedule midweek", "confirm each venue's hours before the next update", "Nhi", "Quan", "directory", "an organised list of places or services", "verification", "a check that information is accurate"],
  ["Bridge Street Language Club", "Plain-Notice Review", "the service centre", "Bilingual-Label Lab", "the public desk", "a bilingual registration notice", "the draft used abbreviations without explanation", "listed actions in the order a resident would take them", "readers found the next step more quickly", "one phrase had no direct one-word equivalent", "ask a second bilingual reader to review the final draft", "Tuan", "Mai", "abbreviation", "a shortened form of a word or phrase", "equivalent", "a word or phrase with a similar meaning or function"],
  ["Inclusive Games Volunteers", "Equipment-Access Briefing", "the school gym", "Station-Route Check", "the sports hall", "a briefing card for a mixed-ability games session", "equipment instructions arrived at different times", "shared the sequence before participants changed stations", "fewer people paused to ask what came next", "one station needed an individual adjustment", "ask participants which instruction needs a visual cue", "Kieu", "Minh", "sequence", "the order in which events or steps happen", "adjustment", "a small change made to suit a particular need"],
  ["Canal Transit Learners", "Transfer-Route Walk", "Canal Central stop", "Timetable-Card Review", "the ferry interchange", "a guide to changing between two local bus routes", "the old guide named stops but hid the walking link", "marked the pedestrian connection between platforms", "new users found the transfer point", "construction blocked one path during the trial", "add a temporary alternate route to the guide", "Duc", "An", "transfer", "a change from one vehicle or route to another", "connection", "a link that joins places or services"],
  ["Cedar Youth Radio", "Podcast-Checklist Trial", "the media room", "Interview-Planning Clinic", "the youth centre", "a checklist for recording short interviews", "speakers were unsure when to ask for permission", "placed the consent prompt before the record button", "the host remembered the check more consistently", "the trial covered only one programme", "repeat the checklist with a second host", "Ha", "Nam", "consent", "permission given for an action or use", "prompt", "a cue that reminds someone to do something"],
  ["Hilltop Food Co-op", "Ingredient-Card Review", "the co-op shop", "Storage-Label Walkthrough", "the market stall", "a short card for locally prepared food", "readers confused storage advice with ingredient details", "grouped the information under separate headings", "shoppers asked fewer questions about refrigeration", "only three products were observed", "check the layout with more product types", "Thao", "Vinh", "ingredient", "one of the foods or substances used in a product", "storage", "the way something is kept before use"],
  ["Old Quarter Walking Group", "Crossing-Point Observation", "the district library", "Route-Safety Briefing", "the west junction", "a walking map for older visitors", "the map marked a crossing but not its signal cycle", "added a note about the pedestrian button", "walkers knew where to wait", "the signal timing differed at weekends", "record a weekend observation before revising the note", "Oanh", "Phuc", "cycle", "a repeated sequence of events", "pedestrian", "a person travelling on foot"],
  ["Community Music Exchange", "Instrument-Loan Review", "the arts centre", "Practice-Room Booking Demo", "the rehearsal room", "a shared instrument-lending scheme", "borrowers returned accessories separately from instruments", "added a paired-item check to the return step", "staff found missing cables earlier", "some instruments moved between rooms", "record the destination at each handover", "Vy", "Khanh", "accessory", "an additional item used with a main object", "handover", "the act of passing responsibility or an item to another person"],
  ["South Pier Bird Walkers", "Observation-Card Trial", "the coastal centre", "Species-Note Session", "the pier shelter", "a field card for recording shorebird sightings", "observers used different descriptions for the same behaviour", "added a short list of observable actions", "the weekly notes were easier to compare", "cloud cover limited one evening walk", "repeat the walk in clearer conditions", "Lan", "Tai", "observation", "a detail noticed and recorded during study", "behaviour", "the way a person or animal acts"],
  ["Maple Digital Helpers", "Device-Check-In Review", "the neighbourhood hub", "Password-Safety Talk", "the computer room", "a sign-out process for shared tablets", "the sheet did not show whether a charger was included", "added a check box for each accessory", "staff could trace incomplete returns", "two devices were used by visiting tutors", "add a field for temporary loans", "Son", "Linh", "accessory", "an item used with another item", "trace", "follow the record or history of something"],
  ["Civic Minutes Circle", "Action-Note Template Review", "the civic annex", "Decision-Record Workshop", "the public library room", "a template for recording meeting decisions", "proposals and agreed actions appeared in one section", "added separate headings for decisions and open questions", "readers could tell which items were final", "some actions still needed approval", "mark any item that awaits formal approval", "Nga", "Phu", "proposal", "a suggested plan for people to consider", "approval", "official agreement that something may proceed"],
  ["Forest Edge School", "Compost-Record Check", "the science garden", "Waste-Sorting Demo", "the covered yard", "a weekly record of food scraps sent to compost", "the logs counted bags but not their approximate weight", "added a weight estimate and a note about the scale", "classes could compare collection weeks", "the scale was shared with another club", "check the scale setting before the next count", "Binh", "Yen", "compost", "decayed organic material used to improve soil", "scale", "an instrument used to measure weight"],
  ["Market Lane Cycle Team", "Bicycle-Count Method Check", "the transport office", "Count-Point Walk", "the east junction", "a count of bicycles using a local route", "observers started and stopped at different times", "set a fixed observation period at each point", "route totals were easier to compare", "rain reduced the number of riders", "collect a second count in dry weather", "Dat", "Anh", "observation", "a recorded instance of something noticed", "variance", "a difference or change across measurements"],
  ["West Ward Translation Desk", "Public-Form Rewrite Lab", "the community office", "Plain-English Review", "the reception area", "an explanation of a local permit application", "the form used legal terms without examples", "added a plain-language note beside each required field", "applicants asked more specific questions", "one rule depended on the applicant's status", "ask a staff member to verify the exception note", "My", "Tuan", "exception", "a case that does not follow the usual rule", "eligibility", "the state of meeting requirements for something"],
  ["Riverbank Tree Survey", "Street-Tree Photo Check", "the parks office", "Canopy-Map Review", "the south footpath", "a record of shade and tree condition along a street", "photos did not show which side of the road they covered", "added a direction and a tree code to each image", "reviewers matched photos to the map more reliably", "one tag was hidden by a branch", "take a second image before leaving each tree", "Tram", "Nga", "canopy", "a cover formed by the branches and leaves of trees", "annotation", "a brief note added to a text or image"],
  ["Station Welcome Volunteers", "Queue-Guide Trial", "the railway hall", "Peak-Time Route Walk", "the ticket office", "a guide for people changing platforms", "new arrivals could not see which queue served each platform", "placed a numbered board before the main split", "visitors asked fewer direction questions", "the hall layout changed on event days", "observe the route during a major event", "Hieu", "Oanh", "junction", "a place where routes meet or divide", "queue", "a line of people waiting for a service"],
];

const phases = ["first pilot", "evening session", "reader review", "follow-up check"];
const themes: ThemeSeed[] = Array.from({ length: 80 }, (_, index) => {
  const base = roots[index % roots.length];
  const phase = phases[Math.floor(index / roots.length)];
  return [
    base[0], `${base[1]} · ${phase}`, base[2], `${base[3]} · ${phase}`, base[4],
    `${base[5]} during the ${phase}`, `${base[6]} during the ${phase}`, `${base[7]} and recorded what changed during the ${phase}`,
    `${base[8]} during the ${phase}`, `${base[9]}; the team has not yet repeated the check during the ${phase}`,
    `${base[10]} after the ${phase}`, base[11], base[12], base[13], base[14], base[15], base[16],
  ];
});

const letters = [
  ...Array.from({ length: 20 }, (_, i) => `e${String.fromCharCode(103 + i)}`),
  ...Array.from({ length: 26 }, (_, i) => `f${String.fromCharCode(97 + i)}`),
  ...Array.from({ length: 26 }, (_, i) => `g${String.fromCharCode(97 + i)}`),
  ...Array.from({ length: 8 }, (_, i) => `h${String.fromCharCode(97 + i)}`),
];

const phraseBank = words.filter((word) => word.tags.includes("b2-phrasal-verbs-eg-hh") || word.tags.includes("c1-academic-collocations-eg-hh"));
if (themes.length !== 80 || letters.length !== 80 || phraseBank.length !== 96) {
  throw new Error(`EG-HH batch shape mismatch: themes=${themes.length}, letters=${letters.length}, phrases=${phraseBank.length}`);
}

const vocabularyBank: ThptQuestionSpec[] = phraseBank.map((word, index) => {
  const start = word.example.toLowerCase().indexOf(word.word.toLowerCase());
  if (start < 0) throw new Error(`EG-HH vocabulary example omits target phrase: ${word.word}`);
  const distractors: string[] = [];
  for (let step = 1; step < phraseBank.length && distractors.length < 3; step += 1) {
    const candidate = phraseBank[(index + step * 11) % phraseBank.length].word;
    if (candidate !== word.word && !distractors.includes(candidate)) distractors.push(candidate);
  }
  return {
    sentence: `${word.example.slice(0, start)}_____${word.example.slice(start + word.word.length)}`,
    options: [word.word, ...distractors] as [string, string, string, string],
    explain: `The intended phrase is “${word.word}” (${word.vi}); choose by meaning and sentence pattern.`,
  };
});

const grammarBank: ThptQuestionSpec[] = [
  { sentence: "The coordinator wrote ___ before leaving. (pronoun object)", options: ["it down", "down it", "it", "down to it"], explain: "A pronoun object goes between the verb and particle in this separable phrasal verb." },
  { sentence: "The team will look ___ the missing entry.", options: ["into", "the entry into", "in to", "at into"], explain: "Look into is not split; its object follows the preposition." },
  { sentence: "Choose the standard sentence.", options: ["Please turn the display off.", "Please turn off it.", "Please off turn the display.", "Please turn the off display."], explain: "A noun object can appear before or after the particle; a pronoun normally goes between them." },
  { sentence: "We look forward to ___ the new volunteers.", options: ["meeting", "meet", "met", "have meet"], explain: "To is a preposition in look forward to and takes a noun or -ing form." },
  { sentence: "The residents put up with ___ during the repairs.", options: ["the noise", "up the noise with", "with noisy", "noise up with"], explain: "The object follows the final preposition in the three-part phrase." },
  { sentence: "The editor finally got around ___ checking the references.", options: ["to", "for", "with", "at"], explain: "The expression is get around to + noun or -ing." },
  { sentence: "They had the broken sign ___ before the event.", options: ["repaired", "repair", "to repair", "repairing"], explain: "The causative pattern is have + object + past participle." },
  { sentence: "We got the schedule ___ in two languages.", options: ["printed", "print", "to print", "printing"], explain: "Get + object + past participle describes an arranged service." },
  { sentence: "The manager had a technician ___ the lift.", options: ["check", "checked", "to check", "checking"], explain: "Have + person + base verb is distinct from have + object + past participle." },
  { sentence: "She got the entrance ___ by a surveyor.", options: ["measured", "measure", "to measure", "measuring"], explain: "The entrance receives the action, so use the past participle after the object." },
  { sentence: "The office ___ close at six, but its hours have changed.", options: ["used to", "is used to", "gets used to", "use to"], explain: "Used to + base verb describes a past state or habit that changed." },
  { sentence: "Nhi is used to ___ the early bus.", options: ["taking", "take", "took", "taken"], explain: "Be used to is followed by a noun or -ing form." },
  { sentence: "It took Bao a week to get used to ___ from home.", options: ["working", "work", "worked", "to working"], explain: "Get used to describes becoming familiar; to is followed by -ing." },
  { sentence: "Choose the correct negative past form.", options: ["They did not use to record the time.", "They did not used to record the time.", "They did not use recording the time.", "They used not record the time."], explain: "After did not, use the base form use to." },
  { sentence: "___ useful was the new checklist that the group kept a copy.", options: ["So", "Such", "How", "What"], explain: "So + adjective begins this inverted result construction." },
  { sentence: "Such ___ the demand that a second session was arranged.", options: ["was", "did", "were it", "had"], explain: "Such + be + noun phrase can be fronted; demand is singular." },
  { sentence: "So clearly ___ the guide explain the route that few people asked for help.", options: ["did", "the guide did", "was", "does the guide"], explain: "The simple-past clause needs do-support before its subject." },
  { sentence: "Choose the correct sentence.", options: ["So difficult was the task that the group requested more time.", "So difficult the task was that the group requested more time.", "Such difficult was the task that the group requested more time.", "So was difficult the task that the group requested more time."], explain: "So + adjective is followed by the auxiliary and subject." },
  { sentence: "The first team had finished; the second ___.", options: ["had not", "not had", "did not", "was not"], explain: "Had not can stand for had not finished when the context is clear." },
  { sentence: "She hoped to attend, but was unable ___.", options: ["to", "attend", "doing", "did"], explain: "The infinitive marker to can substitute for the understood verb phrase." },
  { sentence: "One volunteer checked the dates and another did ___.", options: ["too", "so", "one", "such"], explain: "Did too stands for the repeated action in this parallel construction." },
  { sentence: "Choose the clearest elliptical sentence.", options: ["The morning group checked the map, and the evening group did too.", "The morning group checked the map and the evening group did the map checked.", "The morning group did checked the map and evening too.", "The morning group checked the map and the evening group too did the map."], explain: "Did too substitutes for the repeated verb phrase." },
  { sentence: "We need a larger printout, not a smaller ___.", options: ["one", "do so", "so", "such"], explain: "One replaces a singular count noun already mentioned." },
  { sentence: "The first team reviewed the form, and the second team did ___ as well.", options: ["so", "one", "such", "itself"], explain: "Do so substitutes for the action reviewed the form." },
  { sentence: "The notice may be out of date. ___ is why the team checked it.", options: ["This", "One", "Do", "Such"], explain: "This can clearly refer to the idea just stated." },
  { sentence: "Choose the correct plural substitution.", options: ["The old labels were faded, so we printed new ones.", "The old labels were faded, so we printed new one.", "The old labels were faded, so we did new ones.", "The old labels were faded, so new were printed ones."], explain: "Ones substitutes for a plural count noun." },
  { sentence: "___ figures, we have not verified independently.", options: ["Those", "Did those", "Those did", "Them are"], explain: "A fronted object is followed by normal subject–verb order." },
  { sentence: "At the far end of the hall ___ a second desk.", options: ["stood", "a second desk stood", "did stood", "was it stand"], explain: "A locative phrase can be followed by a verb of position before the noun subject." },
  { sentence: "This section, ___ reviewed yesterday. (we)", options: ["we", "did we", "us", "were"], explain: "Ordinary object fronting does not trigger inversion." },
  { sentence: "Choose the sentence with ordinary fronting.", options: ["That report, the committee discussed on Monday.", "That report did the committee discuss on Monday.", "That report discussed the committee on Monday.", "That report the committee did discuss on Monday."], explain: "Fronting an object for topic or contrast normally keeps subject–verb order." },
  { sentence: "___ strong was the evidence that the panel approved another trial.", options: ["So", "Such", "Very", "What"], explain: "So + adjective triggers the inversion pattern here." },
  { sentence: "A second team will ___ the study with a wider group.", options: ["replicate", "replicated", "replicating", "replicates"], explain: "After will, use the base verb replicate." },
];

if (vocabularyBank.length !== 96 || grammarBank.length !== 32) throw new Error("EG-HH question-bank shape mismatch");

const passageA = (seed: ThemeSeed): PassageSpec => ({
  topic: seed[5], setting: seed[2], aim: `make ${seed[5]} easier for participants to use`, before: seed[6], first: seed[7],
  method: "compared the observations with notes from the earlier version", benefit: seed[8], challenge: seed[9], word: seed[13], definition: seed[14],
  inference: "the change may help in this setting, although another round is needed before making a broader claim", next: seed[10],
});
const passageB = (seed: ThemeSeed): PassageSpec => ({
  topic: `a short guide for ${seed[3].toLowerCase()}`, setting: seed[4], aim: `help first-time participants follow the steps for ${seed[1].toLowerCase()}`,
  before: "the original guide combined actions and deadlines in one long section", first: "split the instructions into short steps with clear headings",
  method: "asked new readers to locate one time and one place in the draft", benefit: "readers found the requested detail more quickly",
  challenge: "only a small group tested the first version", word: seed[15], definition: seed[16],
  inference: "the shorter layout appears useful, but the result should be checked with people unfamiliar with the venue",
  next: "repeat the check with participants who have not used the building",
});

const papers: ThptPaperSpec[] = themes.map((seed, index) => {
  const letter = letters[index];
  const phaseIndex = Math.floor(index / roots.length);
  const day = 5 + (index % 20);
  const flyerDay = Math.min(day + 4, 29);
  const months = ["March", "April", "May", "June"];
  const month = months[phaseIndex];
  const vocabularyQuestions = Array.from({ length: 6 }, (_, j) => vocabularyBank[(index * 5 + j * 3) % vocabularyBank.length]);
  const grammarQuestions = Array.from({ length: 6 }, (_, j) => grammarBank[(index * 7 + j * 5) % grammarBank.length]);
  return {
    letter,
    organizer: seed[0], event: seed[1], eventDate: `${day} ${month} 2029`, eventTime: ["9:00 a.m.", "10:30 a.m.", "1:00 p.m.", "2:30 p.m."][index % 4],
    eventVenue: seed[2], eventDeadline: `${Math.max(day - 2, 1)} ${month} 2029`, eventAudience: "students, families and community volunteers",
    eventAction: "join the session and review its activity guide", eventItem: "a notebook and a reusable water bottle", eventOptional: "A printed checklist",
    eventRule: "Keep the main exit clear during the session", eventRegistration: "through the organiser’s information desk",
    flyer: seed[3], flyerDate: `${flyerDay} ${month} 2029`, flyerTime: ["9:30 a.m.", "11:00 a.m.", "1:30 p.m.", "3:00 p.m."][(index + 1) % 4],
    flyerVenue: seed[4], flyerAudience: "learners who want to practise clear English", flyerAction: `test a short guide related to ${seed[5]}`,
    flyerItem: "a pencil and one example from a recent task", flyerRule: "Participants may take notes but should not photograph other learners’ work",
    flyerDeadline: `${Math.max(flyerDay - 2, 1)} ${month} 2029`, flyerRegistration: "at the learning-centre desk",
    project: seed[5], issue: seed[6], result: seed[8], nextStep: seed[10], nameA: seed[11], nameB: seed[12],
    passages: [passageA(seed), passageB(seed)], vocabularyQuestions, grammarQuestions,
  };
});

export const thptPracticeEGHH = buildThptPracticePapers(papers);
