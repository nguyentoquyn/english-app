import { wordsByTag } from "@/content/lexicon";
import { buildThptPracticePapers, type PassageSpec, type ThptPaperSpec, type ThptQuestionSpec } from "@/content/data/exam-thpt-practice-helper";

type ThemeSeed = [
  organizer: string, event: string, eventVenue: string, flyer: string, flyerVenue: string,
  project: string, issue: string, firstAction: string, benefit: string, challenge: string,
  nextStep: string, nameA: string, nameB: string, termA: string, definitionA: string,
  termB: string, definitionB: string,
];

const themes: ThemeSeed[] = [
  ["Orchid Lane Library Team", "Return-Desk Trial", "the school library", "Shelf-Map Clinic", "the reading room", "a clearer book-return system", "borrowers sometimes left books on the wrong shelf", "placed a labelled return box beside the desk", "staff could sort returns before the afternoon rush", "some books had no visible class label", "add a class code to each new label", "Hien", "Khoa", "catalogue", "an organised list of items and their details", "shelf", "a flat place in a cupboard used for storage"],
  ["River Market Guides", "Stall-Map Review", "the covered market", "Price-Label Workshop", "the west entrance", "a map of food and service stalls", "first-time visitors could not find the fruit area quickly", "added two landmarks beside the entrance", "visitors reached the correct aisle with fewer questions", "one stall changed its position during the trial", "date the map and check it after each market day", "Mai", "Duc", "aisle", "a passage between rows of stalls or shelves", "landmark", "a visible feature used to find a place"],
  ["Canal Bus Learners", "Transfer-Point Check", "Canal Central stop", "Timetable-Card Session", "the ferry interchange", "a guide to changing between two local bus routes", "the old guide named stops but hid the walking link", "marked the pedestrian connection between platforms", "new users found the transfer point more easily", "construction blocked one path during the trial", "add a temporary alternate route to the guide", "An", "Phuc", "transfer", "a change from one vehicle or route to another", "connection", "a link that joins two places or services"],
  ["Maple Community Kitchen", "Food-Label Review", "the teaching kitchen", "Ingredient-Card Clinic", "the co-op room", "a clearer card for shared meals", "readers confused storage advice with ingredient details", "grouped the information under separate headings", "cooks found the relevant note more quickly", "only a few recipes were included", "test the card with more meal types", "Vy", "Nam", "ingredient", "one of the foods or substances used in a dish", "portion", "an amount of food served to one person"],
  ["West Gate Help Circle", "Appointment-Desk Trial", "the neighbourhood centre", "Check-In-Form Review", "the public desk", "a simple appointment check-in", "visitors were unsure which form to complete first", "placed the form names in the order people used them", "new visitors asked fewer questions at reception", "some appointments needed an interpreter", "ask staff to review the translated labels", "Linh", "Bao", "reception", "the place where visitors are welcomed", "appointment", "an agreed time to meet or receive a service"],
  ["South Pier Bird Walkers", "Observation-Card Trial", "the coastal centre", "Species-Note Session", "the pier shelter", "a field card for recording shorebird sightings", "observers used different descriptions for the same behaviour", "added a short list of observable actions", "weekly notes became easier to compare", "cloud cover limited one evening walk", "repeat the walk in clearer conditions", "Lan", "Tai", "observation", "a detail noticed and recorded during study", "behaviour", "the way a person or animal acts"],
  ["Old Quarter Archive Group", "Photo-Record Review", "the town archive", "Caption-Writing Clinic", "the reading room", "a catalogue of neighbourhood photographs", "several captions did not name the street or approximate date", "added a source note and an uncertainty field", "readers could separate confirmed details from estimates", "some prints had no original envelope", "ask former residents to review uncertain captions", "Phuong", "Kiet", "caption", "a short description placed with an image", "estimate", "a reasoned calculation that may not be exact"],
  ["Market Lane Cycle Team", "Bicycle-Count Method Check", "the transport office", "Count-Point Walk", "the east junction", "a count of bicycles using a local route", "observers began and ended at different times", "set a fixed observation period at each point", "route totals were easier to compare", "rain reduced the number of riders", "collect a second count in dry weather", "Dat", "Anh", "variance", "a difference or change across measurements", "interval", "a period between two events or measures"],
  ["Meadow School Gardeners", "Seed-Exchange Check", "the school greenhouse", "Planting-Note Workshop", "the garden shelter", "a register for donated seeds", "packets sometimes lacked a collection date", "recorded the source and planting month separately", "volunteers could compare packets before planting", "some donations contained mixed varieties", "keep mixed packets separate until identified", "Tram", "Bao", "germination", "the process by which a seed begins to grow", "variety", "a type within a group of plants"],
  ["Harbour Museum Hosts", "Visitor-Route Review", "the harbour museum", "Exhibit-Label Trial", "the model-boat gallery", "a short guide to the exhibit route", "visitors missed the small lift symbol on the map", "made the lift and quiet-room symbols larger", "more visitors found the step-free route", "the afternoon group was small", "ask a second group to review the guide", "Nhi", "Quan", "exhibit", "an object or collection shown to the public", "route", "a way or path from one place to another"],
  ["Cedar Makers Club", "Tool-Check Routine", "the makerspace", "Workshop-Safety Briefing", "the covered workbench", "a simple tool check before each session", "members returned equipment without noting damage", "added a tick box for condition and storage place", "the next group could find the right tools", "the form did not cover every tool type", "review the list with the workshop tutor", "Kieu", "Minh", "equipment", "the tools or materials needed for an activity", "condition", "the state that something is in"],
  ["Bridge Street Language Club", "Language-Exchange Review", "the service centre", "Bilingual-Label Lab", "the public desk", "a bilingual sign-up notice", "the draft used abbreviations without explanation", "listed actions in the order a learner would take them", "readers found the next step more quickly", "one phrase had no direct one-word equivalent", "ask a second bilingual reader to check the final copy", "My", "Tuan", "abbreviation", "a shortened form of a word or phrase", "equivalent", "a word or phrase with a similar meaning or use"],
  ["Cedar Youth Radio", "Podcast-Checklist Trial", "the media room", "Interview-Planning Clinic", "the youth centre", "a checklist for recording short interviews", "speakers were unsure when to ask for permission", "placed the consent reminder before the record button", "the host remembered the check more consistently", "the trial covered only one programme", "repeat the checklist with another host", "Ha", "Nam", "consent", "permission given for an action or use", "prompt", "a cue that reminds someone to do something"],
  ["Eastside Water Watch", "Rain-Log Method Review", "the community hall", "Gauge-Reading Demo", "the garden path", "a shared rainfall log", "volunteers measured at different times of day", "agreed on one daily reading window", "entries became easier to compare", "two readings were missed during a storm", "mark missing readings instead of estimating them", "My", "Long", "interval", "a period between two events or measures", "baseline", "a starting measure used for comparison"],
  ["West Ward Translation Desk", "Public-Form Rewrite Lab", "the community office", "Plain-English Review", "the reception area", "an explanation of a local permit form", "the form used legal terms without examples", "added a plain-language note beside each required field", "applicants asked more specific questions", "one rule depended on the applicant's status", "ask a staff member to verify the exception note", "My", "Tuan", "exception", "a case that does not follow the usual rule", "eligibility", "the state of meeting requirements for something"],
  ["North Court Sports Group", "Court-Booking Trial", "the sports centre", "Schedule-Card Review", "the main hall", "a shared court-booking calendar", "two groups arrived for the same time slot", "showed confirmed bookings in a different colour", "coaches could see open times more clearly", "some members did not use the online calendar", "put a printed copy by the reception desk", "Oanh", "Phuc", "slot", "a particular period of time available for an activity", "booking", "an arrangement to use a place at a future time"],
  ["Lantern Theatre Volunteers", "Caption-Check Session", "the small theatre", "Subtitle-Layout Review", "the rehearsal room", "a caption sheet for a community performance", "the lines were too long to read from the back row", "split each line at a natural pause", "readers followed the dialogue more easily", "a few character names were still unclear", "check names with the director before printing", "Yen", "Son", "caption", "text that shows spoken words or describes sound", "pause", "a short stop before continuing to speak or act"],
  ["Pine Park Walkers", "Trail-Detour Trial", "the north gate", "Route-Notice Workshop", "the visitor shelter", "a clear notice for a temporary trail detour", "walkers reached a closed section before seeing the warning", "moved the notice to the decision point", "more walkers turned before reaching the barrier", "one side path had no direction marker", "add a marker at the side-path entrance", "Hoa", "Duy", "detour", "a longer or different route used when the usual one is closed", "barrier", "an object that prevents people from entering an area"],
  ["Riverside Repair Circle", "Tool-Return Trial", "the old boathouse", "Repair-Label Clinic", "the riverside workshop", "a shared tool library", "borrowers could not tell which items needed repair", "added a numbered return card to each tool", "staff could check condition before lending", "the first week included only daytime returns", "repeat the check during evening hours", "Hanh", "Duy", "inventory", "a complete list of items held by an organisation", "wear", "damage caused by regular use"],
  ["City Hall Lost-Property Team", "Found-Item Log Review", "the civic annex", "Claim-Desk Trial", "the public lobby", "a register for items left in public rooms", "descriptions were too short to distinguish similar bags", "added colour and location fields", "staff could check a claim more carefully", "some items had no visible label", "store unlabelled items in a separate box", "Nga", "Phu", "description", "words that explain what a person or thing is like", "claim", "a request to receive something believed to belong to you"],
  ["Green Lane Reuse Group", "Recycling-Point Review", "the community hall", "Container-Sorting Demo", "the back courtyard", "a clearer recycling station", "visitors were unsure which container accepted clean jars", "added picture labels beside each opening", "fewer items went into the wrong box", "some labels became wet in the rain", "use a covered board for the next trial", "Thao", "Vinh", "container", "an object used to hold or store something", "label", "a piece of information attached to an item"],
  ["Hillview Clinic Hosts", "Appointment-Reminder Check", "the clinic foyer", "Arrival-Note Review", "the information room", "a clearer reminder for booked visits", "some visitors arrived at the wrong entrance", "added a small location map to each reminder", "new visitors found reception more easily", "the entrance changes during building work", "update the map before each appointment period", "Linh", "Dat", "reminder", "a note or message that helps someone remember", "entrance", "a door or place where people enter"],
  ["Sunset Energy Club", "Room-Light Walkthrough", "the adult learning centre", "Switch-Label Trial", "the evening classroom", "a map of lights and switches in shared rooms", "new users could not tell which switch controlled the hallway", "matched each switch with a numbered note", "staff spent less time checking empty rooms", "one room had a recently replaced switch", "review the map after any electrical work", "Khanh", "Vy", "switch", "a device used to turn an electrical supply on or off", "hallway", "a passage inside a building"],
  ["Access for All Committee", "Entrance-Route Review", "the civic centre", "Step-Free-Map Workshop", "the meeting room", "a map showing step-free entrances", "the main map did not show a temporary ramp", "added a date beside the ramp symbol", "visitors could check whether the route was available", "the ramp moved during an event", "ask staff to confirm its position on busy days", "Phuong", "Kiet", "access", "the chance or right to enter or use something", "availability", "whether something can be used or obtained"],
  ["Riverbank Preparedness Group", "Rainy-Day Notice Check", "the neighbourhood centre", "Emergency-Contact Review", "the front desk", "a notice listing local contacts during heavy rain", "old copies showed a number that no longer worked", "added a last-checked date to each copy", "staff could remove outdated notices more easily", "the contact list may change again", "check the details at the start of each season", "Mai", "Duc", "outdated", "no longer current or correct", "contact", "a person or organisation that can provide information"],
];

const grammarBank: ThptQuestionSpec[] = [
  { sentence: "My aunt is ___ nurse at the local clinic.", options: ["a", "an", "the", "—"], explain: "Nurse starts with a consonant sound and is a singular job noun." },
  { sentence: "We found a café near the station. ___ café had a quiet garden.", options: ["The", "A", "An", "—"], explain: "The second mention refers to the particular café already introduced." },
  { sentence: "Choose the sentence about rivers in general.", options: ["Rivers carry water towards the sea.", "The rivers carry water towards the sea.", "A rivers carry water towards the sea.", "An river carries water towards the sea."], explain: "A plural noun without an article can refer to the category in general." },
  { sentence: "It took us ___ hour to reach the museum.", options: ["an", "a", "the", "—"], explain: "Hour begins with a vowel sound, so use an." },
  { sentence: "How ___ suitcases can fit in the storage room?", options: ["many", "much", "little", "any"], explain: "Suitcases is a plural count noun; use how many." },
  { sentence: "There is not ___ time before the last bus leaves.", options: ["much", "many", "few", "a few"], explain: "Time is uncountable in this meaning; use much." },
  { sentence: "The office has ___ chairs, so a small group can wait there.", options: ["a few", "a little", "much", "any"], explain: "Chairs is countable plural; a few means a small number." },
  { sentence: "Could we have ___ water, please?", options: ["some", "many", "few", "an"], explain: "Some is natural in a request for an uncount noun." },
  { sentence: "While I ___ for the train, the office called.", options: ["was waiting", "waited", "am waiting", "have waited"], explain: "The wait was already in progress when the call happened." },
  { sentence: "The lights ___ out while we were watching the show.", options: ["went", "were going", "go", "have gone"], explain: "The power cut is a completed event interrupting an ongoing activity." },
  { sentence: "At nine last night, they ___ to the hotel.", options: ["were walking", "walked", "are walking", "have walked"], explain: "Past continuous describes an activity in progress at a past time." },
  { sentence: "Choose the sentence where a short event interrupts an action.", options: ["I was reading when the phone rang.", "I read when the phone was ringing every day.", "I am reading when the phone rang.", "I have read while the phone rings."], explain: "Reading was in progress when the phone rang." },
  { sentence: "The bus leaves ___ 6.45 on weekdays.", options: ["at", "in", "on", "by"], explain: "Use at with a specific clock time." },
  { sentence: "The notice is fixed ___ the wall beside the entrance.", options: ["on", "at", "in", "from"], explain: "Use on for a surface." },
  { sentence: "Our classes start ___ September.", options: ["in", "at", "on", "to"], explain: "Use in with a month." },
  { sentence: "We will meet ___ the main entrance ___ Friday.", options: ["at / on", "in / at", "on / in", "by / to"], explain: "Use at for the meeting point and on for the day." },
  { sentence: "She enjoys ___ along the river after work.", options: ["walking", "to walk", "walk", "walked"], explain: "Enjoy is followed by an -ing form." },
  { sentence: "They hope ___ the archive before it closes.", options: ["to visit", "visiting", "visit", "visited"], explain: "Hope is followed by a to-infinitive." },
  { sentence: "The driver stopped ___ the map, then continued the journey.", options: ["to check", "checking", "check", "checked"], explain: "Stop to do something means pause another activity for that purpose." },
  { sentence: "I remember ___ the key on the desk before leaving. (put)", options: ["putting", "to put", "put", "puts"], explain: "Remember doing describes recalling a completed past action." },
  { sentence: "We ___ the new route last Saturday.", options: ["tested", "have tested", "has tested", "are testing"], explain: "Last Saturday is a finished past time." },
  { sentence: "Have you ever ___ by yourself? (travel)", options: ["travelled", "travel", "travelling", "travels"], explain: "Present perfect uses have + past participle." },
  { sentence: "I ___ my pass, so I cannot enter the building now.", options: ["have lost", "lost yesterday", "lose last week", "was losing tomorrow"], explain: "The past event has a present result." },
  { sentence: "The class ___ three surveys so far.", options: ["has completed", "completed yesterday", "completes last week", "is completing in 2022"], explain: "So far refers to the period up to now." },
  { sentence: "The learner ___ organised the project will present the results.", options: ["who", "where", "whose", "when"], explain: "Who refers to the person doing the action." },
  { sentence: "That is the building ___ the evening classes take place.", options: ["where", "who", "whose", "which time"], explain: "Where refers to a place." },
  { sentence: "The map ___ we printed yesterday is at reception.", options: ["that", "where", "who", "whose"], explain: "That introduces a defining clause about a thing." },
  { sentence: "Choose the defining relative clause.", options: ["The student who called is waiting outside.", "The student, who called, is waiting outside.", "The student where called is waiting outside.", "The student whose called is waiting outside."], explain: "The clause identifies which student; it has no commas." },
  { sentence: "“Where is the bus stop?” → She asked where the bus stop ___.", options: ["was", "did it be", "was it", "is it"], explain: "Reported questions use statement word order." },
  { sentence: "They asked ___ the information desk was open.", options: ["if", "what", "where", "who"], explain: "If can introduce a reported yes/no question." },
  { sentence: "“What time does the library close?” → He asked what time the library ___.", options: ["closed", "did close", "does closed", "was close"], explain: "Use subject–verb order and backshift in a past report." },
  { sentence: "Choose the correct reported question.", options: ["I asked whether the room was available.", "I asked whether was the room available.", "I asked whether did the room available.", "I asked whether the room did available."], explain: "An indirect yes/no question is not inverted." },
  { sentence: "Staff check every pass at the entrance. → Every pass ___ at the entrance.", options: ["is checked", "checks", "is checking", "has check"], explain: "Present simple passive uses be + past participle." },
  { sentence: "The old bridge ___ in 2024.", options: ["was repaired", "repaired", "was repairing", "has repair"], explain: "Past simple passive uses was/were + past participle." },
  { sentence: "The results ___ online next week.", options: ["will be shared", "will share", "are share", "will been shared"], explain: "Future passive uses will be + past participle." },
  { sentence: "Choose the passive sentence.", options: ["The signs were replaced on Monday.", "The signs replaced on Monday.", "The signs were replacing on Monday.", "The signs did replaced on Monday."], explain: "Were + replaced forms the past simple passive." },
  { sentence: "If the train ___ on time, we will reach the meeting by nine.", options: ["arrives", "will arrive", "arrived yesterday", "is arrived"], explain: "Use present simple in the if-clause of a likely future condition." },
  { sentence: "You will not find the room ___ you follow the signs.", options: ["unless", "because", "although", "during"], explain: "Unless means if not; following the signs is required." },
  { sentence: "Choose the correct first conditional.", options: ["If we have time, we can visit the archive.", "If we will have time, we can visit the archive.", "If we had time yesterday, we visit the archive.", "If we have time, we visited tomorrow."], explain: "The if-clause uses present simple; the result can use can." },
  { sentence: "If you ___ the form today, the office will process it tomorrow.", options: ["send", "will send", "sent last week", "are sent"], explain: "Use present simple after if for this future condition." },
  { sentence: "The phone is ringing. I ___ it.", options: ["will answer", "am going to answered", "answered tomorrow", "have answer"], explain: "Will can express a decision made at the moment of speaking." },
  { sentence: "Look at the dark clouds. It ___.", options: ["is going to rain", "rains yesterday", "has rained tomorrow", "was raining next week"], explain: "Going to can express a prediction based on present evidence." },
  { sentence: "We ___ the tutor at the station at 3 p.m. on Thursday.", options: ["are meeting", "meet yesterday", "will met", "have meet"], explain: "Present continuous can describe a confirmed arrangement." },
  { sentence: "Choose the sentence that expresses an intention already formed.", options: ["I am going to apply for the summer course.", "I applied tomorrow for the course.", "I am apply for the course yesterday.", "I have applying next year."], explain: "Be going to commonly expresses an intention or prior plan." },
  { sentence: "The instructions were ___, so several visitors felt confused.", options: ["confusing", "confused", "confuse", "confuses"], explain: "Confusing describes something that causes confusion." },
  { sentence: "The children were ___ by the science display.", options: ["interested", "interesting", "interest", "interests"], explain: "Interested describes how the children felt." },
  { sentence: "The long delay was ___ for passengers.", options: ["tiring", "tired", "tire", "tires"], explain: "Tiring describes something that causes tiredness." },
  { sentence: "Choose the natural sentence.", options: ["I felt disappointed when the trip was cancelled.", "I felt disappointing when the trip was cancelled.", "The trip felt disappointed the passengers.", "I was disappoint when the trip was cancelled."], explain: "Disappointed describes a person's feeling." },
];

const phraseTags = [
  "a2-shopping-services-hi-jd", "a2-travel-routes-hi-jd", "a2-health-routines-hi-jd",
  "b1-study-work-hi-jd", "b1-community-environment-hi-jd", "b1-opinions-decisions-hi-jd",
];
const phraseWords = phraseTags.flatMap((tag) => wordsByTag(tag));
if (themes.length !== 25 || phraseWords.length !== 144 || grammarBank.length !== 48) {
  throw new Error(`HI-JD batch shape mismatch: themes=${themes.length}, phrases=${phraseWords.length}, grammar=${grammarBank.length}`);
}

const vocabularyBank: ThptQuestionSpec[] = phraseWords.map((word, index) => {
  const exampleIndex = word.example.toLowerCase().indexOf(word.word.toLowerCase());
  if (exampleIndex < 0) throw new Error(`HI-JD phrase example must contain target: ${word.word}`);
  const promptExample = `${word.example.slice(0, exampleIndex)}___${word.example.slice(exampleIndex + word.word.length)}`;
  const options = [0, 29, 53, 79].map((offset) => phraseWords[(index + offset) % phraseWords.length].word);
  return {
    sentence: `THPT, chọn cụm từ phù hợp với nghĩa “${word.vi}”.\n\n${promptExample}`,
    options: options as [string, string, string, string],
    explain: `Cụm “${word.word}” có nghĩa là ${word.vi} và phù hợp với cấu trúc của câu.`,
  };
});

function passageA(seed: ThemeSeed, phase: number): PassageSpec {
  return {
    topic: seed[5], setting: seed[2], aim: `make ${seed[5]} easier for people to use`, before: seed[6], first: seed[7],
    method: ["compared new observations with the earlier notes", "asked users to try the revised steps", "recorded questions during two sessions", "reviewed the results with a second volunteer group"][phase],
    benefit: seed[8], challenge: seed[9], word: seed[13], definition: seed[14],
    inference: "the change may help in this setting, although another review is needed before making a broader claim",
    next: seed[10],
  };
}

function passageB(seed: ThemeSeed, phase: number): PassageSpec {
  return {
    topic: `a short guide for ${seed[3].toLowerCase()}`, setting: seed[4],
    aim: `help first-time participants follow the steps for ${seed[1].toLowerCase()}`,
    before: ["the original guide combined actions and dates in one long section", "the first draft used several unfamiliar labels", "the notice placed the deadline below the contact details", "the earlier map did not explain the side entrance"][phase],
    first: ["split the instructions into short steps with clear headings", "replaced some labels with familiar words", "moved the deadline beside the sign-up step", "added a marker for the side entrance"][phase],
    method: "asked new readers to find one time, one place and one next action",
    benefit: "readers located the requested details more quickly", challenge: "only a small group checked the first version",
    word: seed[15], definition: seed[16],
    inference: "the revised guide appears easier to use, but it should be checked with people unfamiliar with the venue",
    next: ["repeat the check with participants who have not used the building", "ask a second group to explain the new labels", "check whether people notice the deadline", "review the map with visitors who use the side path"][phase],
  };
}

const phaseNames = ["planning session", "community trial", "review meeting", "follow-up workshop"];
const months = ["March", "May", "September", "November"];
const times = ["9:00 a.m.", "10:30 a.m.", "1:00 p.m.", "2:30 p.m."];
const papers: ThptPaperSpec[] = Array.from({ length: 100 }, (_, index) => {
  const phase = Math.floor(index / themes.length);
  const seed = themes[index % themes.length];
  const day = 5 + ((index * 7) % 21);
  const flyerDay = Math.min(day + 3, 29);
  const month = months[phase];
  const year = 2029 + phase;
  const letter = `HI${String(index + 1).padStart(3, "0")}`;
  const start = (index * 6) % vocabularyBank.length;
  const vocabularyQuestions = Array.from({ length: 6 }, (_, offset) => vocabularyBank[(start + offset) % vocabularyBank.length]);
  const grammarStart = (index * 6) % grammarBank.length;
  const grammarQuestions = Array.from({ length: 6 }, (_, offset) => grammarBank[(grammarStart + offset) % grammarBank.length]);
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
    passages: [passageA(seed, phase), passageB(seed, phase)], vocabularyQuestions, grammarQuestions,
  };
});

export const thptPracticeHIJD = buildThptPracticePapers(papers);
