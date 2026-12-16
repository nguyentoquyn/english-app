import { buildThptPracticePapers, type PassageSpec, type ThptPaperSpec, type ThptQuestionSpec } from "@/content/data/exam-thpt-practice-helper";

type PassageSeed = [topic: string, setting: string, aim: string, before: string, first: string, benefit: string, challenge: string, word: string, definition: string, next: string];
type Theme = {
  organizer: string; event: string; eventVenue: string; flyer: string; flyerVenue: string;
  project: string; issue: string; result: string; nextStep: string; nameA: string; nameB: string;
  passages: [PassageSeed, PassageSeed];
};

const passage = ([topic, setting, aim, before, first, benefit, challenge, word, definition, next]: PassageSeed): PassageSpec => ({
  topic, setting, aim, before, first,
  method: "compared the responses with the earlier records",
  benefit, challenge, word, definition,
  inference: "the approach may help in this setting, although another trial is needed before making a broader claim",
  next,
});

const themes: Theme[] = [
  {
    organizer: "North Gate Language Club", event: "Bilingual Map Clinic", eventVenue: "the public library entrance", flyer: "Route-Testing Walk", flyerVenue: "the east gate",
    project: "a bilingual route map", issue: "new visitors often missed the lift symbol", result: "the revised key made the main route easier to follow", nextStep: "test the map with evening visitors", nameA: "Mai", nameB: "Huy",
    passages: [
      ["a bilingual map for library visitors", "North Gate public library", "help first-time visitors find the lift", "the first map listed rooms but gave few turning cues", "marked each point where visitors had to choose a direction", "a route with fewer requests for help", "the morning observation included only one entrance", "wayfinding cue", "a sign or phrase that helps someone choose a route", "repeat the walk when both entrances are open"],
      ["testing symbols on a printed guide", "the library's east corridor", "make the legend easier to scan", "readers used different marks for the same service", "asked six volunteers to match symbols with room names", "a shorter and more consistent key", "two volunteers already knew the building well", "legend", "a key explaining symbols used on a map", "invite new readers to test the final draft"],
    ],
  },
  {
    organizer: "Old Town Archive Circle", event: "Oral-History Notes Workshop", eventVenue: "the archive reading room", flyer: "Interview-Label Practice", flyerVenue: "the west study room",
    project: "a set of oral-history notes", issue: "summaries and direct quotations were mixed together", result: "clear labels showed which words came from the speaker", nextStep: "review unclear passages against the recording", nameA: "Linh", nameB: "Bao",
    passages: [
      ["labels for interview notes", "Old Town archive", "separate a speaker's words from an editor's summary", "the draft used quotation marks inconsistently", "added separate tags for quote, paraphrase and uncertainty", "a record that readers could trace back to the interview", "one recording was difficult to hear", "attribution", "showing whose words or ideas are being reported", "revisit the uncertain sections before publishing"],
      ["a guide to naming audio files", "the archive's media desk", "help volunteers locate the right interview segment", "file names contained dates but not speaker codes", "tested a short naming pattern on ten clips", "a searchable list with fewer duplicate titles", "two speakers shared the same initials", "metadata", "information that describes and helps organise a file", "add a second identifier for speakers with matching initials"],
    ],
  },
  {
    organizer: "Eastfield Science Club", event: "Science-Fair Label Lab", eventVenue: "the school hall", flyer: "Exhibit-Reader Session", flyerVenue: "the science corridor",
    project: "a set of science-fair labels", issue: "visitors could not tell which result came from which trial", result: "a small table connected each result to its method", nextStep: "ask a new class to review the labels", nameA: "Trang", nameB: "Quan",
    passages: [
      ["labels for student experiments", "Eastfield school hall", "make each display easier to understand", "some posters showed conclusions without their test conditions", "asked presenters to add one method sentence", "a clearer link between question and result", "several projects used different units", "replicable", "able to be repeated using a described method", "check the units before printing the display cards"],
      ["a fair guide for younger visitors", "the school's science corridor", "help visitors choose a route through the exhibits", "the old guide sent every group to the same first table", "offered three short routes based on available time", "less crowding near the entrance", "some exhibits needed a longer explanation", "sequence", "the order in which steps or items are arranged", "ask presenters to mark exhibits that need extra time"],
    ],
  },
  {
    organizer: "Riverside Repair Café", event: "Repair-Desk Skills Day", eventVenue: "the community workshop", flyer: "Parts-Record Practice", flyerVenue: "the tool library",
    project: "a repair-café parts log", issue: "borrowed tools were returned without a condition note", result: "the updated log made follow-up checks easier", nextStep: "compare the log with the next month's returns", nameA: "Khanh", nameB: "Phuc",
    passages: [
      ["a check-in log for shared tools", "Riverside repair café", "track the condition of borrowed tools", "the paper form recorded a name but no return condition", "added a three-choice condition field at check-in and return", "fewer items needed a second inspection", "volunteers interpreted one label differently", "inventory", "a record of items held or available", "clarify the label before the next repair day"],
      ["a short instruction card for repairs", "the community workshop", "help visitors find the correct safety sheet", "cards were filed by tool brand instead of task", "grouped them by the repair activity", "a quicker match between task and instruction", "some repairs required more than one guide", "cross-reference", "a note directing the reader to related information", "add links between guides used together"],
    ],
  },
  {
    organizer: "Meadow Lane Reading Group", event: "Accessible Reading-Room Review", eventVenue: "the community library", flyer: "Quiet-Seat Trial", flyerVenue: "the north reading room",
    project: "a reading-room access review", issue: "the quiet-seat rules were posted behind a tall shelf", result: "moving the notice reduced repeated questions at the desk", nextStep: "check whether the new position works for wheelchair users", nameA: "Diep", nameB: "Son",
    passages: [
      ["a reading-room access note", "Meadow Lane library", "make quiet-seat rules easy to locate", "the sign was visible only after entering a narrow aisle", "placed a duplicate beside the open entrance", "more readers saw the rules before choosing a seat", "the afternoon group was smaller than usual", "prominent", "easy to notice or attract attention", "observe the entrance during a busier session"],
      ["a quiet-seat booking trial", "the library's north room", "reduce confusion about reserved places", "two cards used different wording for the same rule", "replaced them with one standard notice", "fewer seat changes during the session", "the trial lasted for only three days", "reservation", "an arrangement that keeps something available for someone", "ask regular users whether the notice is clear"],
    ],
  },
  {
    organizer: "Eastbank School Radio", event: "Radio-Caption Workshop", eventVenue: "the media room", flyer: "Transcript-Check Session", flyerVenue: "the school library",
    project: "captions for a student radio archive", issue: "the draft transcript omitted speaker changes", result: "speaker labels made the discussion easier to follow", nextStep: "check names against the original recording", nameA: "Vy", nameB: "Nam",
    passages: [
      ["captions for student interviews", "Eastbank media room", "help readers follow a short audio discussion", "the first transcript joined several speakers into one block", "added a new line whenever the speaker changed", "a transcript that was easier to scan", "two voices sounded similar in one clip", "transcript", "a written version of spoken words", "ask the speakers to confirm their names"],
      ["a checklist for audio captions", "the school library", "catch errors before a clip is shared", "editors checked spelling but not timing", "compared captions with short sections of the recording", "fewer words appeared before they were spoken", "background noise masked two words", "synchronise", "make two things happen or appear at the same time", "mark uncertain words for another listener"],
    ],
  },
  {
    organizer: "Green Corner Garden Club", event: "Seed-Exchange Record Day", eventVenue: "the school garden", flyer: "Garden-Label Walk", flyerVenue: "the greenhouse gate",
    project: "a seed-exchange register", issue: "the saved packets did not show when they were collected", result: "a dated label made the register easier to review", nextStep: "compare the labels with the planting notes", nameA: "Thao", nameB: "Duc",
    passages: [
      ["labels for a community seed exchange", "Green Corner school garden", "help members track packet details", "several packets had a plant name but no collection date", "added a date and a source field to each label", "a register that could be checked against planting notes", "some packets came from shared donations", "provenance", "the record of where something came from", "confirm the source before combining donated packets"],
      ["a planting calendar for volunteers", "the garden greenhouse", "coordinate watering and planting tasks", "volunteers used different names for the same bed", "matched each task to a numbered plot", "fewer tasks were assigned twice", "one plot was temporarily unavailable", "allocation", "the act of assigning something to a person or purpose", "update the calendar when the plot reopens"],
    ],
  },
  {
    organizer: "Hillview Weather Circle", event: "Rain-Gauge Log Clinic", eventVenue: "the community hall", flyer: "Reading-Method Demonstration", flyerVenue: "the garden shelter",
    project: "a shared rainfall log", issue: "volunteers recorded readings at different times", result: "a common time window made comparisons clearer", nextStep: "add a note when a reading is delayed", nameA: "Ha", nameB: "Long",
    passages: [
      ["a schedule for rainfall readings", "Hillview community garden", "make daily readings more comparable", "entries were taken at several points in the day", "agreed on one collection window", "a more consistent sequence of daily records", "some volunteers could not visit every day", "interval", "a period of time between two events", "record missed days instead of estimating a value"],
      ["a simple calibration note", "the garden shelter", "help volunteers use the same marked gauge", "two readers started from different scale points", "added a close-up diagram with a zero mark", "fewer disagreements about the scale", "the diagram was hard to see in low light", "calibrate", "check or adjust an instrument against a standard", "print a larger version for the next session"],
    ],
  },
  {
    organizer: "Bridge Street Language Volunteers", event: "Public-Notice Translation Lab", eventVenue: "the town service centre", flyer: "Plain-Language Review", flyerVenue: "the citizen desk",
    project: "a translated service notice", issue: "the first draft used several unexplained abbreviations", result: "a plain-language version made the next steps clearer", nextStep: "ask a bilingual reader to review the final copy", nameA: "My", nameB: "Tuan",
    passages: [
      ["a bilingual public-service notice", "Bridge Street service centre", "help residents understand a registration process", "the source notice used abbreviations without explanations", "listed each action in the order a resident would take it", "a shorter sequence of clear steps", "some terms had no direct one-word equivalent", "paraphrase", "express an idea using different words", "check the translated terms with a bilingual reviewer"],
      ["a plain-language checklist", "the citizen desk", "make notices easier to act on", "readers said they could find dates but not required documents", "moved the document list beside the deadline", "fewer readers needed to ask what to bring", "the sample included only one notice type", "salient", "important or easy to notice", "test the checklist on a second type of notice"],
    ],
  },
  {
    organizer: "Harbour Transit Learners", event: "Bus-Stop Map Review", eventVenue: "Harbour Central stop", flyer: "Transfer-Route Walk", flyerVenue: "the ferry interchange",
    project: "a route guide for bus transfers", issue: "the guide named stops without showing the walking link", result: "a connecting line made the transfer easier to follow", nextStep: "check the route during the evening timetable", nameA: "Nhi", nameB: "Dat",
    passages: [
      ["a guide to changing buses", "Harbour Central interchange", "show the walking route between two stops", "the old guide listed both services but not the link", "traced the path from the arrival bay to the next platform", "a continuous route with one clear crossing point", "construction blocked the usual path", "interchange", "a place where passengers change from one service to another", "add a temporary route for construction periods"],
      ["a timetable comparison card", "the ferry interchange", "help passengers compare two departure options", "the card displayed times in separate columns", "grouped services by destination", "a faster comparison of the next departures", "one service changed its weekend schedule", "frequency", "how often a service or event happens", "add a separate note for weekend times"],
    ],
  },
  {
    organizer: "Oak Classroom Study Circle", event: "Spaced-Review Workshop", eventVenue: "the school learning hub", flyer: "Recall-Card Trial", flyerVenue: "the language lab",
    project: "a spaced vocabulary-review plan", issue: "learners reread notes but rarely tried to recall a phrase", result: "short recall prompts made missing knowledge visible", nextStep: "repeat the review after a longer interval", nameA: "Anh", nameB: "Khoa",
    passages: [
      ["a review schedule for new vocabulary", "Oak Classroom learning hub", "help learners revisit phrases over several days", "the group reviewed every item in one long session", "spread short checks across a week", "a schedule that showed which phrases needed another look", "some learners were absent on the second day", "retrieval", "bringing stored information back to mind", "provide a make-up check for absent learners"],
      ["confidence marks on recall cards", "the school's language lab", "help learners choose what to practise next", "cards showed answers before learners made a guess", "asked users to mark confidence before revealing the answer", "a review list that included uncertain phrases", "confidence ratings did not always match later performance", "calibration", "adjusting a judgement by comparing it with outcomes", "compare confidence marks with a later quiz"],
    ],
  },
  {
    organizer: "Stonebridge Museum Friends", event: "Exhibit-Label Revision Day", eventVenue: "the local museum", flyer: "Gallery-Reader Session", flyerVenue: "the west gallery",
    project: "a set of museum object labels", issue: "visitors could not tell which details were confirmed and which were uncertain", result: "a source note clarified the status of each claim", nextStep: "review the wording with the collection team", nameA: "Binh", nameB: "Yen",
    passages: [
      ["labels for a small museum display", "Stonebridge local museum", "explain an object's history without overstating it", "older cards mixed recorded dates with later guesses", "marked uncertain details as estimates", "labels that separated records from interpretation", "some objects had incomplete donation notes", "tentative", "not final or certain; open to change", "check the estimate with the collection register"],
      ["a guide for moving between galleries", "the museum's west wing", "reduce backtracking during a short visit", "the printed map did not show one-way doors", "added arrows near the relevant junctions", "a route that avoided two unnecessary returns", "a lift was temporarily closed", "detour", "a longer route used to avoid a blocked path", "post a temporary notice while the lift is closed"],
    ],
  },
  {
    organizer: "Lantern Youth Research Group", event: "Survey-Consent Practice", eventVenue: "the youth centre", flyer: "Question-Design Workshop", flyerVenue: "the community room",
    project: "a short community survey", issue: "the first form did not say how answers would be used", result: "a clear opening note helped participants make an informed choice", nextStep: "test the revised wording with a new volunteer", nameA: "Tam", nameB: "Kiet",
    passages: [
      ["an opening note for a community survey", "Lantern Youth Centre", "explain the purpose and use of responses", "the draft asked for opinions before describing the project", "wrote a short purpose statement above the first question", "a form that participants could review before answering", "the note did not yet explain how long records would be kept", "consent", "agreement given after a person understands relevant information", "clarify the record-retention period before the survey begins"],
      ["neutral wording in a feedback form", "the centre's meeting room", "avoid leading participants toward one answer", "two questions included a suggested solution", "rewrote them to ask about observed needs first", "more varied suggestions in the trial responses", "the small trial did not represent every participant", "leading", "worded in a way that encourages a particular answer", "ask another group to review the questions"],
    ],
  },
  {
    organizer: "Maple Lane Volunteer Network", event: "Roster-Planning Clinic", eventVenue: "the civic hall", flyer: "Shift-Notice Review", flyerVenue: "the help desk",
    project: "a volunteer shift roster", issue: "two essential roles were left uncovered during the busiest hour", result: "a simple role check made the gap visible before the event", nextStep: "confirm the roster with each team lead", nameA: "Phuong", nameB: "Tri",
    passages: [
      ["a shift roster for a public event", "Maple Lane civic hall", "match volunteers with time-specific roles", "the first sheet listed names but not time ranges", "added a start and end time beside every role", "a roster that showed one uncovered period", "one volunteer could only stay for half a shift", "coverage", "the extent to which a service or period is staffed", "confirm the shorter shift before publishing the roster"],
      ["a change-notice for volunteers", "the hall's information desk", "make last-minute updates easy to find", "updates were sent in separate messages", "placed the newest change at the top of one notice", "fewer volunteers relied on an outdated message", "not everyone checked email on the event day", "supersede", "replace an earlier version or instruction", "print a copy for volunteers without phone access"],
    ],
  },
  {
    organizer: "West Market Food-Waste Team", event: "Meal-Planning Record Day", eventVenue: "the community kitchen", flyer: "Portion-Review Session", flyerVenue: "the market hall",
    project: "a food-waste log for a shared kitchen", issue: "the old sheet recorded leftovers but not how many meals were served", result: "a serving count made weekly totals more useful", nextStep: "repeat the log during a different menu week", nameA: "Thu", nameB: "Duy",
    passages: [
      ["a leftovers log for a community kitchen", "West Market shared kitchen", "compare uneaten food across meal sessions", "the log contained weights without the number of servings", "recorded a serving count beside each weight", "a comparison that accounted for different group sizes", "one meal included a large donated batch", "baseline", "a starting point used for comparison", "note unusual donations beside the weekly total"],
      ["a menu note for kitchen volunteers", "the market hall kitchen", "coordinate preparation for a changing menu", "volunteers received the menu after ingredients were prepared", "posted a draft menu the day before each session", "fewer late substitutions during preparation", "one supplier changed availability without notice", "contingency", "a possible event or plan for dealing with it", "add a short substitution procedure to the guide"],
    ],
  },
  {
    organizer: "Bright Roof Energy Club", event: "Energy-Display Reading Lab", eventVenue: "the school foyer", flyer: "Meter-Note Walkthrough", flyerVenue: "the maintenance corridor",
    project: "a school energy-use display", issue: "readers saw a total but could not tell what period it covered", result: "a dated label made the chart easier to interpret", nextStep: "check the display after the next meter update", nameA: "Loc", nameB: "Tung",
    passages: [
      ["a label for an energy-use chart", "Bright Roof school foyer", "show the period covered by a displayed total", "the chart showed a number with no date range", "added a start date and an update date", "readers could compare like periods", "one update arrived several days late", "period", "a defined span of time", "mark delayed readings instead of presenting them as current"],
      ["a note explaining a meter reading", "the maintenance corridor", "help students understand a changing display", "the first note used an unexplained unit abbreviation", "added a short unit key beside the chart", "fewer readers confused the unit with a time value", "the key was too small to read from the doorway", "notation", "a system of marks or symbols used to represent information", "print the key in larger type"],
    ],
  },
  {
    organizer: "Starfield Astronomy Circle", event: "Observation-Log Workshop", eventVenue: "the school rooftop room", flyer: "Sky-Map Practice", flyerVenue: "the science courtyard",
    project: "a shared astronomy observation log", issue: "notes used different labels for cloud cover", result: "a common scale made entries easier to compare", nextStep: "check whether the scale works in another season", nameA: "Ngan", nameB: "Viet",
    passages: [
      ["a shared log for sky observations", "Starfield school rooftop", "compare notes from different observing nights", "observers described the same sky with different terms", "agreed on a short scale with written examples", "a more consistent set of entries", "weather prevented observations on several nights", "ordinal", "arranged in an order without measuring exact intervals", "keep a blank entry when the sky cannot be observed"],
      ["a sky-map guide for beginners", "the school's science courtyard", "help new members locate a marked object", "the map lacked a starting direction", "added a compass cue and a bright reference point", "new members needed fewer prompts", "the practice session ended before every object was found", "orientation", "the process of identifying direction or position", "continue the exercise under a longer session"],
    ],
  },
  {
    organizer: "Open Door Language Exchange", event: "Conversation-Partner Clinic", eventVenue: "the community language room", flyer: "Phrase-Repair Practice", flyerVenue: "the library meeting table",
    project: "a conversation-partner guide", issue: "new members were unsure how to ask for clarification", result: "sample repair phrases helped them keep a conversation going", nextStep: "try the guide with a different language pair", nameA: "Hanh", nameB: "Bao",
    passages: [
      ["a guide for language-exchange partners", "Open Door community room", "help learners ask for clarification politely", "members sometimes changed the topic after a misunderstanding", "practised short phrases for checking meaning", "more conversations returned to the original point", "some learners preferred to write before speaking", "repair", "an action that fixes a misunderstanding in conversation", "add a written prompt card to the next session"],
      ["a turn-taking card for small groups", "the library meeting table", "make space for quieter members to contribute", "the fastest speakers often answered first", "gave each member a brief planning turn", "more participants shared one example", "the group was too small to compare many roles", "facilitate", "make an activity or process easier to carry out", "try the card with a larger group"],
    ],
  },
  {
    organizer: "Riverbend Neighbourhood Team", event: "Cleanup-Route Planning", eventVenue: "the riverside notice point", flyer: "Safety-Card Review", flyerVenue: "the footbridge entrance",
    project: "a cleanup-day route plan", issue: "the meeting point was confused with the equipment drop-off", result: "separate map symbols clarified the two locations", nextStep: "walk the route before the next cleanup", nameA: "Lam", nameB: "Giang",
    passages: [
      ["a route plan for volunteer teams", "Riverbend riverside path", "keep teams from meeting at the wrong point", "the map used one marker for two locations", "gave the meeting point and drop-off separate symbols", "fewer volunteers needed redirection", "one path segment was closed for maintenance", "convergence", "the point at which separate routes meet", "add a temporary detour to the map"],
      ["a safety card for a group activity", "the footbridge entrance", "show where volunteers should report a hazard", "the old card listed a phone number without a location cue", "added a landmark and a short reporting step", "the reporting route was easier to follow", "phone reception varied along the path", "protocol", "an agreed sequence for handling a situation", "provide a second contact method at the meeting point"],
    ],
  },
  {
    organizer: "Inclusive Sports Volunteers", event: "Sports-Briefing Practice", eventVenue: "the school gym", flyer: "Equipment-Access Check", flyerVenue: "the sports hall entrance",
    project: "an inclusive sports-event briefing", issue: "participants received equipment instructions at different times", result: "one briefing sequence made preparation more predictable", nextStep: "ask participants which instruction needs a visual cue", nameA: "Kieu", nameB: "Minh",
    passages: [
      ["a briefing for a mixed-ability sports session", "Inclusive Sports school gym", "explain the order of activities and equipment", "participants were given details while already moving between stations", "shared the sequence before the session began", "fewer pauses to ask what came next", "one station required an individual adjustment", "accommodation", "a change that helps someone take part", "ask each participant what adjustment is useful"],
      ["a visual equipment checklist", "the sports hall entrance", "help teams return shared equipment", "the checklist named items but did not show storage places", "added a small location cue beside each item", "more equipment returned to the correct shelf", "two shelves had similar labels", "retrieval", "the act of finding and bringing something back", "rename the two shelves before the next session"],
    ],
  },
  {
    organizer: "Old Quarter Walking Club", event: "Walking-Tour Script Review", eventVenue: "the heritage centre", flyer: "Landmark-Sequence Walk", flyerVenue: "the market arch",
    project: "a short neighbourhood walking tour", issue: "the script used street names that were not visible from the route", result: "landmark cues helped visitors stay with the group", nextStep: "test the script with people visiting for the first time", nameA: "Hiep", nameB: "Nga",
    passages: [
      ["a walking-tour script for visitors", "Old Quarter heritage centre", "connect spoken directions with visible landmarks", "the draft named roads but not nearby signs", "added a landmark cue before each turn", "fewer groups stopped to check the map", "one shop sign changed during the trial", "landmark", "a recognisable feature used to identify a place", "choose a permanent feature for that turn"],
      ["a short note on local place names", "the market arch", "explain why two names appear on a map", "the guide listed a current name but not an older one", "added a note about when each name is used", "readers understood the two labels as referring to one place", "the origin of one older name was uncertain", "toponym", "the name of a place", "check the archive before explaining the older name"],
    ],
  },
  {
    organizer: "Cedar Library Skills Group", event: "Checkout-Form Review", eventVenue: "the library help desk", flyer: "Borrowing-Guide Trial", flyerVenue: "the self-service shelf",
    project: "a library checkout form", issue: "borrowers overlooked the return date field", result: "placing the date near the item title made it easier to notice", nextStep: "check the revised form with a screen reader", nameA: "Oanh", nameB: "Phat",
    passages: [
      ["a form for borrowing shared equipment", "Cedar Library help desk", "make the return date easier to identify", "the date appeared at the bottom of a long page", "moved it beside the item name", "fewer borrowers needed a reminder", "the trial used only printed forms", "field", "a space in a form for one kind of information", "check the digital version with assistive technology"],
      ["a guide to renewing a loan", "the self-service shelf", "explain how a borrower can extend a loan", "the first guide mixed renewal rules with payment details", "separated the steps into two short sections", "readers found the renewal action more quickly", "the policy differed for one item category", "exception", "a case that does not follow the general rule", "add the item-specific exception beside the relevant step"],
    ],
  },
  {
    organizer: "West Campus Lab Mentors", event: "Lab-Safety Language Clinic", eventVenue: "the teaching laboratory", flyer: "Procedure-Card Walkthrough", flyerVenue: "the equipment room",
    project: "a laboratory safety card", issue: "one instruction began with a vague pronoun", result: "naming the equipment removed doubt about the action", nextStep: "ask a new student to explain each step", nameA: "Nhat", nameB: "Thy",
    passages: [
      ["a safety card for shared lab equipment", "West Campus teaching laboratory", "make each action and responsible person explicit", "the draft used “it” after mentioning two devices", "replaced the pronoun with the equipment name", "fewer questions about which switch to turn off", "the card did not cover every machine", "antecedent", "a word or phrase that another word refers back to", "write a separate card for the uncovered equipment"],
      ["a procedure for returning lab tools", "the campus equipment room", "reduce missing items after a practical class", "students returned tools to whichever shelf was empty", "added a numbered storage outline", "the next group found the tools more quickly", "two tools were still awaiting repair", "protocol", "an agreed sequence for handling a task", "label items that are out of service"],
    ],
  },
  {
    organizer: "South Hill Feedback Forum", event: "Feedback-Summary Workshop", eventVenue: "the civic meeting room", flyer: "Comment-Coding Practice", flyerVenue: "the town library",
    project: "a summary of community feedback", issue: "the first draft counted comments but hid disagreement", result: "a separate theme and dissent note made the summary more balanced", nextStep: "invite a second reader to review the coding", nameA: "Yen", nameB: "Quoc",
    passages: [
      ["a summary of comments on a local plan", "South Hill civic room", "show common themes without erasing minority views", "the draft reported only the most frequent request", "added a note about two less common concerns", "a fuller account of the range of responses", "some comments could fit more than one theme", "aggregate", "combine separate items into a broader total or summary", "ask another reader to check how comments were grouped"],
      ["a coding guide for open responses", "the town library", "help two reviewers classify comments consistently", "the guide relied on labels without examples", "added one original example for each label", "reviewers agreed on more of the trial cases", "the examples came from one short session", "inter-rater", "between different people who apply the same rating method", "compare coding on a second set of responses"],
    ],
  },
  {
    organizer: "Canal View Translation Circle", event: "Event-Registration Language Lab", eventVenue: "the community centre", flyer: "Email-Sequence Practice", flyerVenue: "the language classroom",
    project: "a registration email for a public event", issue: "the old message hid the deadline in a long paragraph", result: "a subject line and bullet list made action steps clearer", nextStep: "check whether readers can find the deadline in seconds", nameA: "Tuyet", nameB: "Dai",
    passages: [
      ["an email confirming event registration", "Canal View community centre", "tell a participant what to do next", "the confirmation repeated the event description but omitted a checklist", "put the deadline and arrival details in a short list", "fewer participants asked where to check in", "one event used a different entrance", "salutation", "the opening greeting in a letter or message", "add an entrance note to the event-specific message"],
      ["a subject-line test for event emails", "the language classroom", "help readers distinguish a confirmation from a reminder", "both messages used the same generic subject", "named the action and event date in each subject", "readers sorted the messages more accurately", "long subjects were cut off on small screens", "concise", "brief while still including the important information", "test a shorter version on a phone display"],
    ],
  },
  {
    organizer: "Sunrise Learning Lab", event: "Digital Flashcard Design Day", eventVenue: "the school media lab", flyer: "Recall-Queue Trial", flyerVenue: "the computer room",
    project: "a digital flashcard review queue", issue: "easy cards kept appearing while uncertain cards were skipped", result: "a confidence mark moved uncertain items forward", nextStep: "compare the queue with a short delayed quiz", nameA: "Khanh", nameB: "Nhi",
    passages: [
      ["a review queue for digital vocabulary cards", "Sunrise school media lab", "give uncertain phrases another review opportunity", "the app scheduled every card at the same interval", "let learners mark confidence after an answer", "a queue that surfaced low-confidence cards", "some learners overestimated their recall", "retrieval cue", "a prompt that helps bring stored information to mind", "compare self-ratings with a later recall check"],
      ["feedback timing on a vocabulary card", "the computer room", "help learners notice and correct a near-miss", "the correct answer appeared before the learner chose", "delayed feedback until after a response", "learners could compare their choice with the target", "a fast guess sometimes looked confident", "reinforcement", "feedback or practice that strengthens a response", "add a second check for confident but incorrect answers"],
    ],
  },
  {
    organizer: "Civic Shade Map Team", event: "Public-Map Review Session", eventVenue: "the civic information desk", flyer: "Heat-Shelter Route Check", flyerVenue: "the district library",
    project: "a public map of cool indoor spaces", issue: "the draft did not show when each space was open", result: "opening-hour notes helped readers judge whether a location was usable", nextStep: "verify the schedule with each venue", nameA: "Phuong", nameB: "Tai",
    passages: [
      ["a map of public indoor spaces", "Civic Shade district", "show which listed locations are open at different times", "the map used one symbol for all locations", "added hours and a contact note to each entry", "readers could compare locations before leaving", "one schedule changed during the month", "availability", "the state of being ready for use or accessible", "confirm opening hours before each seasonal update"],
      ["a route note for a public building", "the district library", "show a step-free route to the meeting room", "the main route used a short flight of stairs", "added an alternative entrance and lift route", "visitors had two clearly described options", "the lift was unavailable during one observation", "accessibility", "the extent to which something can be reached and used", "add a temporary route when the lift is out of service"],
    ],
  },
  {
    organizer: "Common Ground Peer Readers", event: "Peer-Review Skills Workshop", eventVenue: "the study commons", flyer: "Revision-Note Trial", flyerVenue: "the writing room",
    project: "a peer-review checklist", issue: "comments corrected spelling but missed unclear reasoning", result: "a claim-first check helped reviewers discuss the main point", nextStep: "review the checklist after the next writing exchange", nameA: "My", nameB: "Hao",
    passages: [
      ["a checklist for peer review", "Common Ground study commons", "help reviewers give useful comments in limited time", "the old sheet began with punctuation", "asked readers to restate the main claim first", "comments addressed meaning before small edits", "one writer used a deliberately open-ended prompt", "criterion", "a standard used to judge or decide something", "add a note for prompts that do not state a direct claim"],
      ["a revision note for student writers", "the campus writing room", "turn feedback into a manageable next action", "writers received a page of ungrouped comments", "sorted comments into clarify, support and edit", "a shorter list of changes to attempt first", "two suggestions contradicted each other", "prioritise", "decide which task or issue is most important first", "ask the reviewer to explain conflicting suggestions"],
    ],
  },
  {
    organizer: "Meadowbrook Plant Exchange", event: "Community Seed-Label Clinic", eventVenue: "the neighbourhood garden", flyer: "Packet-Record Check", flyerVenue: "the greenhouse table",
    project: "a plant-exchange packet guide", issue: "members mixed planting instructions with collection notes", result: "two labelled sections separated action from source information", nextStep: "test the guide with a first-time participant", nameA: "Hoa", nameB: "Vu",
    passages: [
      ["a guide to reading plant packets", "Meadowbrook neighbourhood garden", "help members distinguish instructions from source notes", "the packet placed all information in one paragraph", "separated sowing steps from collection details", "readers found the planting action more quickly", "some packets used handwritten abbreviations", "annotation", "a brief note or mark added to a text", "write out abbreviations in the shared guide"],
      ["a check-out sheet for shared garden tools", "the greenhouse table", "make tool returns easier to verify", "the sheet listed tools in the order they were borrowed", "grouped tools by storage shelf", "volunteers checked returns with fewer steps", "one shelf was used for both clean and damp tools", "segregate", "keep something separate from another thing", "mark the shelf sections before the next exchange"],
    ],
  },
  {
    organizer: "South Station Learner Council", event: "Passenger-Information Review", eventVenue: "the station learning room", flyer: "Platform-Notice Walk", flyerVenue: "the south concourse",
    project: "a passenger-information notice", issue: "the platform change appeared after unrelated service details", result: "placing the change first made the notice quicker to scan", nextStep: "review the layout with a reader unfamiliar with the station", nameA: "Tram", nameB: "Kien",
    passages: [
      ["a notice for a temporary platform change", "South Station concourse", "help passengers find the new platform quickly", "the change was buried below general service information", "moved the route change to the opening line", "readers located the new platform sooner in a short trial", "the trial did not include an announcement over the loudspeaker", "salient", "important or easy to notice", "check whether the spoken announcement matches the printed notice"],
      ["a comparison of two departure displays", "the station learning room", "make the next departure easier to identify", "both displays used similar colours for different routes", "added route names beside the colours", "fewer participants selected the wrong service", "one display used a smaller screen", "disambiguate", "make something less likely to be confused with another", "test the text labels on both screen sizes"],
    ],
  },
  {
    organizer: "Willow Creek Language Tutors", event: "Grammar-Example Review", eventVenue: "the tutor centre", flyer: "Pattern-Card Workshop", flyerVenue: "the learning studio",
    project: "a grammar example bank", issue: "several examples tested the same rule in nearly identical sentences", result: "new contexts made it easier to see whether the pattern transferred", nextStep: "ask another tutor to check the answer explanations", nameA: "Lien", nameB: "Tuan",
    passages: [
      ["examples for a grammar practice bank", "Willow Creek tutor centre", "test a pattern in more than one context", "the draft repeated the same names and objects", "rewrote examples around school, travel and work", "learners had to focus on the form rather than memorised wording", "some contexts introduced new vocabulary", "transfer", "use knowledge learned in one setting in another setting", "check that unfamiliar words do not hide the grammar target"],
      ["a review card for answer explanations", "the learning studio", "make explanations useful after a wrong answer", "the first version gave only the correct option", "added a brief reason and a contrast with a distractor", "learners could see why a near-miss failed", "one distractor was ambiguous without context", "diagnostic", "designed to identify the source of a difficulty", "revise any distractor that admits two readings"],
    ],
  },
  {
    organizer: "Crescent Community Forum", event: "Meeting-Minutes Editing Day", eventVenue: "the civic annex", flyer: "Action-Item Check", flyerVenue: "the public library room",
    project: "a meeting-minutes template", issue: "decisions and proposals were recorded in the same section", result: "a separate action list made responsibilities clearer", nextStep: "check the template at the next forum", nameA: "Phu", nameB: "Nga",
    passages: [
      ["a template for community meeting notes", "Crescent civic annex", "separate decisions from ideas still under discussion", "the draft placed every comment in one list", "added headings for agreed action and open proposal", "readers could see which items were final", "some decisions depended on later approval", "ratify", "formally approve a decision or agreement", "mark items that need approval before treating them as final"],
      ["an action list for a volunteer forum", "the public library room", "make the next step and responsible person visible", "the previous minutes named tasks but not owners", "added an owner and target date to each task", "follow-up questions became more specific", "some tasks were shared by two teams", "accountability", "the state of being responsible for an action or result", "agree how shared tasks will be reported"],
    ],
  },
  {
    organizer: "Harbour Weather Learners", event: "Forecast-Reading Practice", eventVenue: "the coastal learning centre", flyer: "Data-Board Walkthrough", flyerVenue: "the classroom foyer",
    project: "a public weather-data board", issue: "the board showed an estimate and an observation without labels", result: "source tags helped readers distinguish the two", nextStep: "update the note when a new observation arrives", nameA: "Bach", nameB: "Luan",
    passages: [
      ["labels on a local weather display", "Harbour coastal learning centre", "distinguish estimates from recorded observations", "the board used the same colour for both values", "added a source and time tag to each value", "readers asked fewer questions about what was measured", "one entry was based on a delayed report", "provenance", "the record of where information came from", "mark delayed entries until the original report is checked"],
      ["a note about a changing forecast", "the classroom foyer", "explain why a displayed estimate may change", "the note described one forecast as a fixed result", "added a date and a short uncertainty statement", "readers could tell the estimate might be revised", "not every visitor read the supporting link", "uncertainty", "the state of not being fully known or certain", "place the limitation beside the main number"],
    ],
  },
];

const letters = "ax ay az ba bb bc bd be bf bg bh bi bj bk bl bm bn bo bp bq br bs bt bu bv bw bx by bz ca cb cc cd".split(" ");
const dates = (day: number) => ({ eventDate: `${day} August 2027`, eventDeadline: `${day - 2} August 2027`, flyerDate: `${Math.min(day + 7, 29)} August 2027`, flyerDeadline: `${Math.min(day + 5, 27)} August 2027` });

const vocabularyBank: ThptQuestionSpec[] = [
  { sentence: "The short route guide should ___ first-time visitors.", options: ["appeal to", "appeal for", "appeal with", "appeal from"], explain: "Appeal to means attract or interest a person." },
  { sentence: "The group arrived ___ a decision after checking both drafts.", options: ["at", "to", "with", "for"], explain: "Arrive at a decision means reach a decision after thought." },
  { sentence: "The revised examples may ___ learners' confidence.", options: ["contribute to", "contribute for", "contribute with", "contribute from"], explain: "Contribute to means help bring about a result." },
  { sentence: "The tutor helped the group cope ___ a sudden schedule change.", options: ["with", "to", "for", "at"], explain: "Cope with is the established verb-preposition pattern." },
  { sentence: "A useful question often ___ a close comparison.", options: ["emerges from", "emerges to", "emerges at", "emerges for"], explain: "Emerge from identifies where an idea or result originates." },
  { sentence: "Members took part ___ the review session.", options: ["in", "on", "at", "from"], explain: "Take part in means participate in an activity." },
  { sentence: "The reviewer insisted ___ checking the date against the source.", options: ["on", "to", "for", "with"], explain: "Insist on is followed by a noun or an -ing form." },
  { sentence: "Several readers objected ___ moving the only step-free entrance.", options: ["to", "with", "for", "from"], explain: "Object to means express opposition to something." },
  { sentence: "The class prepared ___ the discussion by reading the note.", options: ["for", "to", "with", "about"], explain: "Prepare for names the event or task someone is getting ready to do." },
  { sentence: "Please refer ___ the second table for the revised figures.", options: ["to", "at", "for", "with"], explain: "Refer to directs the reader to a source or item." },
  { sentence: "The team did not ___ guesswork when the record was unclear.", options: ["resort to", "resort at", "resort for", "resort with"], explain: "Resort to means use something, often when other options are unavailable." },
  { sentence: "The centre specialises ___ accessible learning materials.", options: ["in", "on", "to", "for"], explain: "Specialise in identifies an area of expertise." },
  { sentence: "A second practice session can ___ a more stable result.", options: ["contribute to", "attribute from", "account for", "substitute with"], explain: "Contribute to means help produce a result." },
  { sentence: "The conclusion may ___ a change in the timetable.", options: ["stem from", "stem to", "stem with", "stem at"], explain: "Stem from means originate in or be caused by." },
  { sentence: "The difference cannot be ___ the new sign alone.", options: ["attributed to", "accounted with", "derived on", "hinged for"], explain: "Attribute a difference to a factor means identify that factor as a possible cause." },
  { sentence: "The recommendation should be ___ documented observations.", options: ["grounded in", "distinct from", "prone to", "contingent on"], explain: "Grounded in identifies the evidence on which a recommendation is based." },
  { sentence: "The two labels ___ different stages of the route.", options: ["correspond to", "interfere with", "substitute for", "coincide on"], explain: "Correspond to means match or represent something." },
  { sentence: "The result is consistent ___ the pattern in the earlier notes.", options: ["with", "to", "for", "from"], explain: "Consistent with means compatible with the same pattern or evidence." },
  { sentence: "A conclusion that depends on one condition may ___ that condition.", options: ["hinge on", "derive from", "substitute for", "conform to"], explain: "Hinge on means depend decisively on a particular point." },
  { sentence: "The next trial is contingent ___ approval from the library team.", options: ["on", "to", "with", "for"], explain: "Contingent on means dependent on a condition." },
  { sentence: "The summary should differentiate ___ a direct quote and a paraphrase.", options: ["between", "from", "with", "to"], explain: "Differentiate between identifies two things being distinguished." },
  { sentence: "The sign must not interfere ___ access to the lift.", options: ["with", "to", "for", "at"], explain: "Interfere with means obstruct or negatively affect something." },
  { sentence: "A short quiz cannot substitute ___ extended speaking practice.", options: ["for", "to", "with", "from"], explain: "Substitute for means take the place of something." },
  { sentence: "The final review will draw ___ comments from both groups.", options: ["on", "to", "for", "at"], explain: "Draw on means use information or experience as a source." },
];

const grammarBank: ThptQuestionSpec[] = [
  { sentence: "The volunteers are looking forward to ___ the revised map.", options: ["testing", "test", "tested", "to test"], explain: "In look forward to, to is a preposition and is followed by an -ing form." },
  { sentence: "The tutor insisted on ___ the source date first.", options: ["checking", "check", "to check", "checked"], explain: "A verb after the preposition on takes the -ing form." },
  { sentence: "The new guide appeals ___ learners who prefer short examples.", options: ["to", "for", "with", "from"], explain: "Appeal to is the correct verb-preposition pattern." },
  { sentence: "The class succeeded ___ identifying the missing label.", options: ["in", "at", "with", "for"], explain: "Succeed in is followed by a noun or -ing form." },
  { sentence: "Which sentence is correct?", options: ["They objected to changing the entrance.", "They objected changing the entrance.", "They objected for change the entrance.", "They objected to changed the entrance."], explain: "Object to uses a preposition, so it takes a noun or -ing form." },
  { sentence: "The new member became familiar ___ the filing system.", options: ["with", "to", "for", "on"], explain: "Be familiar with means know or recognise something well." },
  { sentence: "The editor stopped ___ a note because the phone rang.", options: ["writing", "to write", "write", "written"], explain: "Stopped writing means the editor ended the writing activity." },
  { sentence: "The editor stopped ___ a note on the door before leaving.", options: ["to write", "writing", "write", "written"], explain: "Stopped to write means paused another activity in order to write." },
  { sentence: "Remember ___ the backup before you close the file. (make)", options: ["to make", "making", "make", "made"], explain: "Remember to do refers to a task that still needs to happen." },
  { sentence: "We tried ___ the wording, but the shorter version was less clear.", options: ["simplifying", "to simplifying", "simplify", "simplified"], explain: "Try + -ing describes testing a method to see if it works." },
  { sentence: "I remember ___ the date in the shared calendar last week. (check)", options: ["checking", "to check", "check", "checked"], explain: "Remember doing refers to recalling an action that happened." },
  { sentence: "The team stopped ___ before it reached the locked gate.", options: ["to turn back", "turning back", "turn back", "turned back"], explain: "Stopped to turn back means paused another action for that purpose." },
  { sentence: "The reviewer acknowledged ___ the sample was small.", options: ["that", "to", "for", "with"], explain: "Acknowledge can introduce a that-clause." },
  { sentence: "The editor denied ___ the original figures. (change)", options: ["changing", "to change", "change", "changed"], explain: "Deny is followed by an -ing form." },
  { sentence: "The chair urged the panel ___ the source note.", options: ["to check", "checking", "check", "to checking"], explain: "Urge can take an object followed by a to-infinitive." },
  { sentence: "Which sentence uses suggest in a standard pattern?", options: ["They suggested repeating the count.", "They suggested us to repeat the count.", "They suggested to us repeat the count.", "They suggested repeat the count."], explain: "Suggest is followed by an -ing form here." },
  { sentence: "The note confirms ___ the date was changed after the first review.", options: ["that", "to", "for", "with"], explain: "Confirm can introduce a that-clause." },
  { sentence: "The tutor encouraged learners ___ an original example.", options: ["to write", "writing", "write", "to writing"], explain: "Encourage can take an object and a to-infinitive." },
  { sentence: "___ the new editor who checked the second copy.", options: ["It was", "What was", "It were", "That was it"], explain: "An it-cleft uses It + be + focused information + who/that." },
  { sentence: "What the readers need ___ a clearer legend.", options: ["is", "are", "be", "were"], explain: "What-clause subjects take a singular verb in this cleft pattern." },
  { sentence: "It was on Tuesday ___ the team repeated the check.", options: ["that", "who", "what", "where"], explain: "That introduces the clause after a focused time phrase." },
  { sentence: "Choose the sentence that emphasises the reason.", options: ["It was because the sign was hidden that visitors missed it.", "Because the sign it was hidden visitors missed it.", "What the sign was hidden visitors missed.", "It because was the sign hidden."], explain: "The it-cleft places the reason after It was and introduces the remaining clause with that." },
  { sentence: "What the team changed ___ the wording of the first instruction.", options: ["was", "were", "be", "have"], explain: "The focused information is singular, so the cleft uses was." },
  { sentence: "___ was the updated map that reduced repeated questions.", options: ["It", "What", "There", "Which"], explain: "An it-cleft begins with It + be." },
];

const specs: ThptPaperSpec[] = themes.map((seed, i) => {
  const letter = letters[i];
  const eventDay = 9 + (i % 19);
  const flyerDay = Math.min(eventDay + 6, 29);
  const date = dates(eventDay);
  const flyerDate = `${flyerDay} August 2027`;
  const flyerDeadline = `${flyerDay - 2} August 2027`;
  return {
    letter, organizer: seed.organizer, event: seed.event,
    eventDate: date.eventDate, eventTime: ["9:00 a.m.", "10:30 a.m.", "1:00 p.m.", "2:30 p.m."][i % 4],
    eventVenue: seed.eventVenue, eventDeadline: date.eventDeadline,
    eventAudience: "students, families and community volunteers",
    eventAction: "join the session and review its activity guide",
    eventItem: "a notebook and a reusable water bottle", eventOptional: "A printed checklist",
    eventRule: "Keep the main exit clear during the session", eventRegistration: "through the organiser's information desk",
    flyer: seed.flyer, flyerDate, flyerTime: ["9:30 a.m.", "11:00 a.m.", "1:30 p.m.", "3:00 p.m."][(i + 1) % 4],
    flyerVenue: seed.flyerVenue, flyerAudience: "learners who want to practise clear English",
    flyerAction: "test a short guide related to " + seed.project,
    flyerItem: "a pencil and one example from a recent task",
    flyerRule: "Participants may take notes but should not photograph other learners' work",
    flyerDeadline, flyerRegistration: "at the learning-centre desk",
    project: seed.project, issue: seed.issue, result: seed.result, nextStep: seed.nextStep,
    nameA: seed.nameA, nameB: seed.nameB,
    passages: [passage(seed.passages[0]), passage(seed.passages[1])],
    vocabularyQuestions: Array.from({ length: 6 }, (_, j) => vocabularyBank[(i * 5 + j) % vocabularyBank.length]),
    grammarQuestions: Array.from({ length: 6 }, (_, j) => grammarBank[(i * 7 + j) % grammarBank.length]),
  };
});

export const thptPracticeAXCD = buildThptPracticePapers(specs);
