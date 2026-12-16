import { wordsByTag } from "@/content/lexicon";
import { buildThptPracticePapers, type PassageSpec, type ThptPaperSpec, type ThptQuestionSpec } from "@/content/data/exam-thpt-practice-helper";
import { ikLrGrammar } from "@/content/units/grammar-ik-lr";

type ThemeSeed = [
  organizer: string, event: string, eventVenue: string, flyer: string, flyerVenue: string,
  project: string, issue: string, firstAction: string, benefit: string, challenge: string,
  nextStep: string, nameA: string, nameB: string, termA: string, definitionA: string,
  termB: string, definitionB: string,
];

const themes: ThemeSeed[] = [
  ["Northbank Youth Radio", "Schedule-Update Trial", "the college media room", "Podcast-Planning Clinic", "the community studio", "a clearer weekly programme schedule", "listeners could not tell which sessions were open to the public", "marked public sessions with a separate symbol", "more callers found the right programme", "the first list did not show last-minute changes", "add a date beside every new version", "Mina", "Long", "broadcast", "a programme sent by radio or online", "slot", "a fixed time in a schedule"],
  ["Lantern Repair Circle", "Repair-Label Review", "the neighbourhood workshop", "Clothing-Care Session", "the sewing room", "a record of clothing repairs", "owners used different names for the same type of damage", "added a picture guide and a short set of labels", "volunteers could sort requests more consistently", "some garments needed specialist advice", "add a referral note for complex repairs", "Ha", "Duc", "alteration", "a change made to improve the fit of clothing", "seam", "the line where two pieces of fabric are joined"],
  ["West Campus Print Desk", "Queue-Note Project", "the student services hall", "Print-File Help Session", "the computer room", "a guide to preparing accessible print files", "learners sent files with different page settings", "listed the settings beside a sample preview", "staff spent less time correcting margins", "the guide did not cover every device", "ask two users to test the next draft", "Vy", "Khanh", "margin", "the blank space around the edge of a page", "preview", "a view of a document before it is printed"],
  ["Market Street Access Group", "Menu-Format Check", "the covered market", "Accessible-Menu Workshop", "the market office", "a large-print menu directory", "visitors had to ask stall holders about key ingredients", "added clear headings and a contact note", "people found menu details without joining the ordering queue", "some stalls changed their menus each day", "include an update date on the directory", "An", "My", "ingredient", "a food or substance used to make a dish", "directory", "a list of places or services and how to find them"],
  ["Willow Fen Walkers", "Boardwalk-Sign Trial", "the reserve entrance", "Wetland-Route Briefing", "the visitor shelter", "a route notice for the raised boardwalk", "new walkers sometimes missed a short closed section", "placed a marker before the decision point", "visitors turned earlier and asked fewer questions", "one side path had no clear landmark", "review the marker after heavy rain", "Lan", "Phuc", "boardwalk", "a raised path built across wet ground", "landmark", "a noticeable feature used to find a place"],
  ["Old Mill Audio Archive", "Recording-Log Check", "the local history room", "Oral-History Editing Lab", "the archive studio", "a catalogue for recorded interviews", "the original log did not identify recording dates", "added a date field and a note about uncertain names", "researchers could compare recordings more carefully", "several tapes had no written description", "ask former volunteers to review the unidentified tapes", "Trang", "Kiet", "catalogue", "an organised list of items and details", "transcript", "a written version of recorded speech"],
  ["Cedar Tool Library", "Loan-Card Review", "the makerspace", "Tool-Return Demonstration", "the shared workshop", "a clearer check-out process for hand tools", "members did not always return the safety guide", "attached a numbered return card to each kit", "staff could see which items needed a follow-up", "the card was difficult to read in low light", "print the next set with a larger type size", "Nhi", "Bao", "inventory", "a complete list of items held by an organisation", "checkout", "the act of borrowing or issuing an item"],
  ["East Gate Cycling Group", "Count-Window Trial", "the transport office", "Route-Data Review", "the council room", "a consistent bicycle count near the station", "observers began counting at different times", "set a fixed fifteen-minute interval", "weekly totals were easier to compare", "rain interrupted one of the sessions", "repeat the count in another month", "Dat", "Oanh", "interval", "a period between two events or measurements", "baseline", "a starting measure used for comparison"],
  ["Pine Street Library Team", "Study-Room Booking Check", "the public library", "Quiet-Hour Sign-Up Session", "the reading room", "a fair booking system for evening study seats", "some learners reserved seats but did not arrive", "added a short cancellation option", "unused places returned to the available list", "the trial covered only two evenings", "compare attendance over a longer period", "Hien", "Quan", "reservation", "an arrangement to keep a place for later use", "availability", "whether a place or service can be used"],
  ["Harbour Heat Helpers", "Cool-Room Information Trial", "the civic centre", "Summer-Service Notice Clinic", "the main lobby", "a notice explaining where visitors could rest indoors", "the old notice did not name the opening hours", "put the hours and entrance route at the top", "walk-in visitors located the room more easily", "the schedule changed on public holidays", "add a separate holiday-hours line", "Linh", "Tam", "facility", "a place or service provided for public use", "schedule", "a plan showing the times of events or services"],
  ["Meadow Seed Exchange", "Packet-Label Review", "the school greenhouse", "Seed-Storage Session", "the garden shelter", "a label system for donated seed packets", "packets often lacked collection information", "added fields for source and approximate date", "volunteers could keep uncertain packets separate", "some donors did not know the plant variety", "use an unidentified label until a check is complete", "Mai", "Tuan", "viability", "the ability to grow or develop successfully", "provenance", "the origin or history of an item"],
  ["River Ferry Guides", "Transfer-Map Review", "the ferry terminal", "Connection-Time Workshop", "the station hall", "a map showing the walk between ferry and bus stops", "the guide showed platforms but not walking time", "added landmarks and a time estimate", "passengers could plan the connection more clearly", "construction changed one footpath", "date the map and check the path weekly", "Khanh", "Phuong", "interchange", "a place where passengers change between services", "connection", "a link between routes or services"],
  ["Glasshouse Arts Collective", "Workshop-Sign Trial", "the arts centre", "Materials-Desk Briefing", "the shared studio", "a sign for borrowing art materials", "visitors could not tell which items needed staff approval", "grouped materials by access rule", "new participants asked fewer repeat questions", "some items were used in multiple rooms", "add a return-location symbol to each label", "Yen", "Son", "medium", "a material or method used to create art", "symbol", "a mark that represents an idea or instruction"],
  ["Bridge Lane Language Desk", "Translation-Queue Review", "the community centre", "Plain-Language Clinic", "the welcome desk", "a bilingual guide to booking an interpreter", "the first draft used several unexplained abbreviations", "replaced them with short steps", "visitors could identify the next action", "some service names had no direct equivalent", "ask a second bilingual reader to review the wording", "My", "Duy", "abbreviation", "a shortened form of a word or phrase", "equivalent", "a word or phrase with a similar meaning or use"],
  ["Harbour Science Fair Team", "Display-Label Trial", "the science hall", "Question-Card Workshop", "the demonstration room", "a label explaining a small water-filter model", "visitors mistook the model for a full-scale treatment system", "added a scale note and a question card", "readers could separate demonstration from real operation", "the display had room for only a short explanation", "link a longer method note from the event page", "Bao", "Nhi", "scale", "the relationship between a model and what it represents", "demonstration", "an example that shows how something works"],
  ["Coastal Path Stewards", "Detour-Notice Check", "the visitor centre", "Path-Condition Briefing", "the west shelter", "a temporary notice for a closed coastal path", "walkers reached the barrier before seeing the notice", "moved the marker to the earlier junction", "more visitors chose the alternative route", "the detour sign became hard to see at dusk", "add a reflective marker before the next season", "Hoa", "Tai", "detour", "a different route used when the usual way is closed", "junction", "a place where roads or paths meet"],
  ["Clover Clinic Hosts", "Waiting-Card Review", "the health centre", "Arrival-Information Session", "the information room", "a card showing what happens after check-in", "visitors were unsure whether they should wait or return later", "listed the next step beside the ticket number", "the reception team repeated the instruction less often", "the process varied between appointment types", "ask clinic staff to review each version", "Nga", "Kiet", "check-in", "the act of registering arrival at a service", "sequence", "the order in which steps or events happen"],
  ["North Ward Form Team", "Permit-Guide Trial", "the council office", "Application-Help Session", "the public counter", "a guide to completing a local permit form", "applicants confused required fields with optional details", "labelled each field and added a short example", "staff received fewer incomplete forms", "one exception depended on the applicant's status", "ask a case officer to verify that exception", "Phuc", "Anh", "eligibility", "the state of meeting the conditions for something", "exception", "a case that differs from the general rule"],
  ["Sunrise Food Pantry", "Collection-Slot Review", "the community kitchen", "Storage-Label Workshop", "the pantry hall", "a collection schedule for donated food", "arrivals clustered at the same time", "offered several collection slots", "volunteers had more room to sort deliveries", "some visitors could not use the online form", "keep a phone sign-up route available", "Thao", "Vinh", "perishable", "likely to decay or spoil quickly", "allocation", "the way something is shared among people"],
  ["Lantern Night Market Team", "Walkway-Flow Trial", "the market square", "Vendor-Map Session", "the east entrance", "a map for finding stalls without blocking the main path", "queues crossed the route used by other visitors", "marked waiting areas beside each stall", "the central path stayed clearer during the trial", "only half the vendors joined the first review", "invite more stall holders before changing the layout", "Vy", "Nam", "circulation", "movement of people through or around a place", "capacity", "the amount a place can hold or handle"],
  ["Brookside Storm Log Group", "Rain-Record Check", "the neighbourhood hall", "Drainage-Note Workshop", "the map room", "a shared log for reporting blocked drains", "reports used different names for the same street corner", "added a map reference and a photo date", "the maintenance team found repeat reports more easily", "some images showed private property", "write a privacy note before accepting new photos", "Lan", "Duc", "log", "a record of events or measurements", "reference", "information used to identify or locate something"],
  ["Hillview Bus Learners", "Stop-Change Notice Trial", "the bus interchange", "Transfer-Card Session", "the learning centre", "a notice for a temporary bus-stop move", "the earlier notice showed the old stop but not the new one", "added a simple route diagram", "new passengers found the replacement stop sooner", "the stop moved again during roadworks", "date each notice and remove expired copies", "An", "Long", "replacement", "something used instead of another item", "expiry", "the date after which something is no longer valid"],
  ["Cedar Makerspace Team", "Tool-Inventory Audit", "the workshop", "Safety-Check Demonstration", "the repair bay", "a shared inventory for equipment loans", "two tools had similar names in the sign-out book", "added a short ID code to each item", "staff could distinguish returned tools", "some codes became covered by dust", "print a second copy on the storage label", "Khoa", "Ha", "audit", "a systematic check of records or processes", "identifier", "a code or label that distinguishes an item"],
  ["Signal Street Podcast Club", "Subtitle-Readability Check", "the media room", "Caption-Timing Workshop", "the editing suite", "a short subtitle guide for student interviews", "some lines stayed on screen for too little time", "tested the captions with readers unfamiliar with the topic", "the team found two timing problems", "the sample included only one speaker", "repeat the check with a longer recording", "Minh", "Trang", "caption", "text showing spoken words or describing sound", "duration", "the length of time something continues"],
  ["East Roof Energy Group", "Solar-Display Trial", "the adult learning centre", "Energy-Data Session", "the meeting room", "a display explaining daily electricity readings", "visitors assumed one day's reading represented every season", "added a date range and a weather note", "the chart was interpreted more carefully", "the display did not show energy used overnight", "add a separate night-use note", "Dat", "Hien", "output", "the amount of energy or work produced", "seasonal", "changing according to the time of year"],
  ["Meadow School Lunch Team", "Menu-Feedback Review", "the school kitchen", "Allergy-Label Session", "the dining hall", "a clearer weekly menu and ingredient note", "families could not see when a menu had changed", "added an update date to the printed copy", "staff could point to the latest version", "not every family used the website", "place a current copy at the school entrance", "Bao", "Vy", "dietary", "related to the food a person can or should eat", "revision", "a changed version of a document"],
  ["Old Harbour Museum Guides", "Gallery-Label Check", "the local museum", "Object-Story Workshop", "the model room", "a label for a donated navigation instrument", "the draft did not separate confirmed details from family memory", "added a source line and an uncertainty note", "visitors could tell which details were documented", "the donor was unsure of the object's year", "ask the archive to check the date range", "Nhi", "Quan", "artifact", "an object made or used by people in the past", "attribution", "the act of identifying the source or creator"],
  ["Riverside Survey Circle", "Response-Form Pilot", "the public library", "Question-Writing Clinic", "the reading room", "a short survey about access to evening classes", "one question combined travel time with waiting time", "split it into two separate questions", "respondents could answer more consistently", "the pilot included only ten people", "test the revision with another group", "Mai", "Phuc", "response", "an answer or reaction to a question", "ambiguity", "the quality of allowing more than one interpretation"],
  ["Southbank Water Watch", "Meter-Reading Review", "the maintenance depot", "Leak-Report Session", "the neighbourhood office", "a simple log for checking shared water meters", "residents recorded readings in different units", "printed the unit beside each field", "staff spotted inconsistent entries earlier", "one meter was difficult to reach safely", "ask maintenance to inspect the access point", "Oanh", "Tam", "consumption", "the amount of a resource that is used", "calibration", "adjustment to ensure a measuring device is accurate"],
  ["Maple Neighbourhood Map Group", "Landmark-Map Trial", "the community hall", "Route-Description Workshop", "the local history room", "a walking map linking the clinic and library", "the first draft used street names unfamiliar to newcomers", "added landmarks visible from the main road", "test readers found the route with fewer prompts", "a shop used as a landmark had recently closed", "verify landmarks before printing another edition", "Hanh", "Dat", "orientation", "the process of finding one's direction or position", "edition", "a particular published version of a work"],
];

const grammarQuestions: ThptQuestionSpec[] = ikLrGrammar.flatMap((unit) => unit.exercises.map((exercise) => {
  if (exercise.type === "choice") return {
    sentence: exercise.prompt,
    options: exercise.options as [string, string, string, string],
    explain: exercise.explain,
  };
  if (exercise.type === "fill") {
    const correct = exercise.answers[0] ?? "";
    const alternatives = [correct + "s", "to " + correct, correct + "ed", ""].filter((value, index, list) => value !== correct && list.indexOf(value) === index);
    return { sentence: exercise.prompt, options: [correct, ...alternatives].slice(0, 4) as [string, string, string, string], explain: exercise.explain };
  }
  if (exercise.type === "order") {
    const answer = exercise.answer;
    const parts = answer.split(" ");
    const firstSwap = [...parts];
    [firstSwap[0], firstSwap[1]] = [firstSwap[1], firstSwap[0]];
    const reverse = [...parts].reverse().join(" ");
    const rotate = [...parts.slice(2), ...parts.slice(0, 2)].join(" ");
    return {
      sentence: `${exercise.prompt}\nChoose the correctly ordered version.`,
      options: [answer, firstSwap.join(" "), reverse, rotate] as [string, string, string, string],
      explain: exercise.explain,
    };
  }
  throw new Error(`Unexpected grammar exercise type ${exercise.type} in ${unit.slug}`);
}));

const phraseTags = [
  "b2-project-work-ik-lr", "b2-research-study-ik-lr", "b2-services-decisions-ik-lr", "b2-communication-argument-ik-lr",
  "c1-evidence-evaluation-ik-lr", "c1-governance-systems-ik-lr", "c1-risk-adaptation-ik-lr", "c1-argument-qualification-ik-lr",
];
const phraseWords = phraseTags.flatMap((tag) => wordsByTag(tag));
if (themes.length !== 30 || phraseWords.length !== 192 || grammarQuestions.length !== 64) {
  throw new Error(`IK-LR batch shape mismatch: themes=${themes.length}, phrases=${phraseWords.length}, grammar=${grammarQuestions.length}`);
}

const vocabularyQuestions: ThptQuestionSpec[] = phraseWords.map((word, index) => {
  const exampleIndex = word.example.toLowerCase().indexOf(word.word.toLowerCase());
  if (exampleIndex < 0) throw new Error(`IK-LR phrase example must contain target: ${word.word}`);
  const promptExample = `${word.example.slice(0, exampleIndex)}___${word.example.slice(exampleIndex + word.word.length)}`;
  const options = [0, 37, 83, 131].map((offset) => phraseWords[(index + offset) % phraseWords.length].word);
  return {
    sentence: `THPT, choose the phrase that matches “${word.vi}”.\n\n${promptExample}`,
    options: options as [string, string, string, string],
    explain: `“${word.word}” means ${word.vi} and fits the sentence pattern.`,
  };
});

function passageA(seed: ThemeSeed, phase: number): PassageSpec {
  return {
    topic: seed[5], setting: seed[2], aim: `make ${seed[5]} easier for people to use`, before: seed[6], first: seed[7],
    method: ["compared the revised record with the earlier notes", "asked first-time users to try the new steps", "recorded questions during two sessions", "reviewed the outcome with a second group"][phase],
    benefit: seed[8], challenge: seed[9], word: seed[13], definition: seed[14],
    inference: "the change may help in this setting, although a longer review is needed before making a wider claim",
    next: seed[10],
  };
}

function passageB(seed: ThemeSeed, phase: number): PassageSpec {
  return {
    topic: `a short guide for ${seed[3].toLowerCase()}`, setting: seed[4],
    aim: `help first-time participants follow the steps for ${seed[1].toLowerCase()}`,
    before: ["the first draft placed dates at the end of a long paragraph", "the earlier notice used labels unfamiliar to new visitors", "the map did not explain how to reach the side entrance", "the list combined two different types of instruction"][phase],
    first: ["moved the deadline beside the registration step", "replaced specialist terms with short descriptions", "added a landmark beside the entrance symbol", "separated instructions under clear headings"][phase],
    method: "asked new readers to find one time, one place and one next action",
    benefit: "readers located the requested details more quickly", challenge: "only a small group checked the first version",
    word: seed[15], definition: seed[16],
    inference: "the revised guide seems clearer, but users who do not know the venue should review it again",
    next: ["ask a second group to check the map", "confirm that readers notice the deadline", "test the wording with first-time visitors", "review the guide after the next event"][phase],
  };
}

const phaseNames = ["planning session", "community trial", "review meeting", "follow-up workshop"];
const months = ["February", "May", "August", "November"];
const times = ["9:00 a.m.", "10:30 a.m.", "1:00 p.m.", "2:30 p.m."];
const papers: ThptPaperSpec[] = Array.from({ length: 120 }, (_, index) => {
  const phase = Math.floor(index / themes.length);
  const seed = themes[index % themes.length];
  const day = 4 + ((index * 7) % 22);
  const flyerDay = Math.min(day + 3, 29);
  const month = months[phase];
  const year = 2027 + phase;
  const letter = `IK${String(index + 1).padStart(3, "0")}`;
  const start = (index * 11) % vocabularyQuestions.length;
  const paperVocabulary = Array.from({ length: 6 }, (_, offset) => vocabularyQuestions[(start + offset) % vocabularyQuestions.length]);
  const grammarStart = (index * 13) % grammarQuestions.length;
  const paperGrammar = Array.from({ length: 6 }, (_, offset) => grammarQuestions[(grammarStart + offset) % grammarQuestions.length]);
  return {
    letter,
    organizer: seed[0], event: `${seed[1]}: ${phaseNames[phase]}`, eventDate: `${day} ${month} ${year}`, eventTime: times[index % times.length],
    eventVenue: seed[2], eventDeadline: `${Math.max(day - 2, 1)} ${month} ${year}`, eventAudience: "local learners, families and community volunteers",
    eventAction: `join the session and review ${seed[5]}`, eventItem: "a notebook and one example from a recent task", eventOptional: "A printed checklist",
    eventRule: "Keep the main exit clear during the session", eventRegistration: "through the organiser’s information desk",
    flyer: `${seed[3]}: ${phaseNames[phase]}`, flyerDate: `${flyerDay} ${month} ${year}`, flyerTime: times[(index + 1) % times.length],
    flyerVenue: seed[4], flyerAudience: "learners who want to practise clear English", flyerAction: `test a short guide related to ${seed[5]}`,
    flyerItem: "a pencil and one question about the activity", flyerRule: "Participants may take notes but should not photograph another learner’s work",
    flyerDeadline: `${Math.max(flyerDay - 2, 1)} ${month} ${year}`, flyerRegistration: "at the learning-centre desk",
    project: seed[5], issue: seed[6], result: seed[8], nextStep: seed[10], nameA: seed[11], nameB: seed[12],
    passages: [passageA(seed, phase), passageB(seed, phase)], vocabularyQuestions: paperVocabulary, grammarQuestions: paperGrammar,
  };
});

export const thptPracticeIKLR = buildThptPracticePapers(papers);
if (Object.keys(thptPracticeIKLR).length !== 120 || Object.values(thptPracticeIKLR).some((paper) => paper.length !== 40)) {
  throw new Error("IK-LR batch must contain 120 complete 40-question papers");
}
