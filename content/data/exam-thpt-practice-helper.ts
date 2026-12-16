import { choice } from "@/content/build";
import type { Activity } from "@/content/types";

export type PassageSpec = {
  topic: string;
  setting: string;
  aim: string;
  before: string;
  first: string;
  method: string;
  benefit: string;
  challenge: string;
  word: string;
  definition: string;
  inference: string;
  next: string;
};

export type ThptPaperSpec = {
  letter: string;
  organizer: string;
  event: string;
  eventDate: string;
  eventTime: string;
  eventVenue: string;
  eventDeadline: string;
  eventAudience: string;
  eventAction: string;
  eventItem: string;
  eventOptional: string;
  eventRule: string;
  eventRegistration: string;
  flyer: string;
  flyerDate: string;
  flyerTime: string;
  flyerVenue: string;
  flyerAudience: string;
  flyerAction: string;
  flyerItem: string;
  flyerRule: string;
  flyerDeadline: string;
  flyerRegistration: string;
  project: string;
  issue: string;
  result: string;
  nextStep: string;
  nameA: string;
  nameB: string;
  passages: [PassageSpec, PassageSpec];
  vocabularyQuestions?: ThptQuestionSpec[];
  grammarQuestions?: ThptQuestionSpec[];
};

export type ThptQuestionSpec = { sentence: string; options: [string, string, string, string]; explain: string };
type QSpec = ThptQuestionSpec;

const orderPermutations = [
  [2, 0, 3, 1], [1, 3, 0, 2], [3, 1, 2, 0], [2, 3, 1, 0], [1, 0, 3, 2],
  [3, 0, 1, 2], [0, 2, 3, 1], [2, 1, 0, 3], [1, 2, 3, 0], [3, 2, 0, 1],
];

function codeSeed(value: string) {
  return Array.from(value).reduce((seed, character) => seed + character.charCodeAt(0), 0);
}

function addQuestion(letter: string, id: string, prompt: string, options: string[], explain: string): Activity {
  const answer = (Number.parseInt(id.slice(-2), 10) + codeSeed(letter)) % options.length;
  const shuffled = options.slice(1);
  shuffled.splice(answer, 0, options[0]);
  return choice(id, prompt, shuffled, answer, explain, "reading");
}

function makeOrder(letter: string, id: string, lines: string[], explain: string): Activity {
    const sequence = orderPermutations[(Number.parseInt(id.slice(-2), 10) + codeSeed(letter)) % orderPermutations.length];
  const displayed = sequence.map((index) => lines[index]);
  const labels = new Array(lines.length);
  sequence.forEach((originalIndex, displayIndex) => { labels[originalIndex] = String.fromCharCode(65 + displayIndex); });
  const correct = labels.join("-");
  const base = correct.split("-");
  const distractors = [
    [base[1], base[0], base[2], base[3], base[4]].filter(Boolean).join("-"),
    [base[0], base[2], base[1], base[3], base[4]].filter(Boolean).join("-"),
    [base[0], base[1], base[3], base[2], base[4]].filter(Boolean).join("-"),
  ];
  const options = [correct, ...distractors];
  return addQuestion(
    letter,
    id,
    `THPT, sắp xếp hội thoại/email/đoạn văn.\n${displayed.map((line, i) => `${String.fromCharCode(65 + i)}. ${line}`).join("\n")}\n\nChọn thứ tự đúng.`,
    options,
    explain,
  );
}

function makeCloze(letter: string, prefix: string, start: number, prompt: string, questions: QSpec[]): Activity[] {
  return questions.map((q, i) => addQuestion(letter, `${prefix}${String(i + start).padStart(2, "0")}`, `${prompt}\n\n${q.sentence}`, q.options, q.explain));
}

function makeOrders(spec: ThptPaperSpec, prefix: string): Activity[] {
  const { letter, event, eventDate, eventTime, eventVenue, eventDeadline, eventItem, flyer, flyerVenue, project, issue, result, nextStep, nameA, nameB } = spec;
  const sets = [
    {
      lines: [
        `${nameA}: Are you going to the ${event}?`,
        `${nameB}: Yes. It starts at ${eventTime} on ${eventDate}.`,
        `${nameA}: Should I bring anything?`,
        `${nameB}: The notice asks visitors to bring ${eventItem}.`,
      ],
      explain: "The question is followed by the event details, then a related question and its answer.",
    },
    {
      lines: [
        "Dear Ms Tran,",
        `I am writing to volunteer at the ${flyer}.`,
        `I can arrive early at ${flyerVenue}; could you tell me which entrance volunteers should use?`,
        `Thank you,\n${nameA}`,
      ],
      explain: "An email begins with a greeting, gives its purpose and detail, asks a question, and ends with thanks and a name.",
    },
    {
      lines: [
        `The team first identified ${issue}.`,
        `It then tested a small change during the ${event}.`,
        `Afterward, volunteers recorded what visitors found confusing.`,
        `The group used those notes when planning how to ${nextStep}.`,
      ],
      explain: "The sequence moves from identifying a problem to trying a change, collecting feedback, and planning the next step.",
    },
    {
      lines: [
        `Visitors entered the hall through the south door.`,
        `A sign beside it showed the schedule for the ${flyer}.`,
        `A volunteer then pointed newcomers toward the activity tables.`,
        `At the end, visitors returned borrowed materials to the welcome desk.`,
      ],
      explain: "The directions follow the visitor from arrival, to reading the schedule, to joining an activity, and finally returning materials.",
    },
    {
      lines: [
        `The ${project} finished with a short review meeting.`,
        `The team compared its original plan with the results.`,
        `It found that ${result}.`,
        `The members agreed to ${nextStep}.`,
      ],
      explain: "The review starts after the project, compares the plan with evidence, states a finding, and agrees on a next action.",
    },
  ];
  return sets.map((set, i) => makeOrder(letter, `${prefix}${String(i + 13).padStart(2, "0")}`, set.lines, set.explain));
}

function makeInserts(spec: ThptPaperSpec, prefix: string): Activity[] {
  const { letter, event, flyer, project, issue, result, nextStep } = spec;
  const items: QSpec[] = [
    {
      sentence: `The team had only a few volunteers for the ${event}. [____] Each person then knew which small job to complete.`,
      options: [`The coordinator divided the work into clear tasks.`, `The event was moved to a different month.`, `Several visitors bought new equipment online.`, `The group stopped recording any feedback.`],
      explain: "Dividing the work into tasks explains why each volunteer knew what to do.",
    },
    {
      sentence: `The first sign was easy to see from the main entrance. [____] However, people arriving from the side path often missed it.`,
      options: [`Its position did not help visitors coming from every direction.`, `The printed schedule contained no times at all.`, `Every visitor had already memorized the route.`, `The organizers decided to close the welcome desk.`],
      explain: "The sentence sets up the contrast introduced by “However.”",
    },
    {
      sentence: `During the ${flyer}, the group discovered that ${issue}. [____] For this reason, it changed the plan before the next session.`,
      options: [`The difficulty could affect how safely or easily people took part.`, `The final report had already been printed years earlier.`, `No one had asked the team to review the activity.`, `The equipment was replaced without being checked.`],
      explain: "This sentence connects the reported problem to the decision to change the plan.",
    },
    {
      sentence: `The organizers used several simple ways to help visitors follow the ${project}. [____] For example, one card showed where to find the quieter route.`,
      options: [`Some of the instructions were designed for people who needed extra guidance.`, `The event had no route, signs, or written information.`, `The team planned to remove all the noticeboards.`, `The group asked visitors to ignore the posted schedule.`],
      explain: "The next sentence gives an example of the guidance described in the inserted sentence.",
    },
    {
      sentence: `The trial improved the welcome desk and clarified the schedule. [____] Together, these changes made the activity easier to understand.`,
      options: [`The team also recorded questions that visitors asked more than once.`, `The organizers cancelled every activity at the venue.`, `The report replaced its findings with a list of prices.`, `The volunteers stopped speaking with participants.`],
      explain: "The inserted detail adds another improvement that supports the summary in the final sentence.",
    },
  ];
  return items.map((item, i) => addQuestion(letter, `${prefix}${String(i + 18).padStart(2, "0")}`, "THPT, chọn câu điền vào đoạn.\n\n" + item.sentence, item.options, item.explain));
}

function passageText(p: PassageSpec): string {
  return `At ${p.setting}, a small group examined ${p.topic}. The project aimed to ${p.aim}. Before the trial, ${p.before}. First, the team ${p.first}. It then ${p.method}. The work produced ${p.benefit}. One difficulty was that ${p.challenge}. The report called the approach “${p.word},” meaning ${p.definition}. The results suggest that ${p.inference}. The group plans to ${p.next}.`;
}

function makeReading(letter: string, prefix: string, start: number, p: PassageSpec): Activity[] {
  const qs: QSpec[] = [
    { sentence: "Which is the main focus of the passage?", options: [p.topic, "A guide to buying expensive equipment", "A personal diary about a holiday", "A history of international travel"], explain: `The passage describes a project about ${p.topic}.` },
    { sentence: "Where did the group carry out its work?", options: [p.setting, "At an airport security office", "Inside a national court building", "On a remote mountain farm"], explain: `The opening sentence places the work at ${p.setting}.` },
    { sentence: "Why was the project started?", options: [`To ${p.aim}`, "To advertise a private shop", "To replace the school timetable", "To compare unrelated sports results"], explain: `The passage states that the project aimed to ${p.aim}.` },
    { sentence: "What did the team do first?", options: [p.first, "It published a final report before doing any work", "It replaced all the equipment at the site", "It cancelled the project without speaking to anyone"], explain: `The text says, “First, the team ${p.first}.”` },
    { sentence: "What did the team do after its initial step?", options: [p.method, p.next, p.before, "It immediately ended the trial and removed all records"], explain: `The passage says that the team next ${p.method}.` },
    { sentence: "What did the work produce?", options: [p.benefit, "A requirement to purchase a new device", "A decision to stop collecting information", "A longer queue at every entrance"], explain: `The stated result was ${p.benefit}.` },
    { sentence: "Which difficulty did the group face?", options: [p.challenge, "Every participant already knew the final result", "The project had too many years of completed data", "The venue refused to open at any time"], explain: `The passage identifies this challenge: ${p.challenge}.` },
    { sentence: `In the passage, “${p.word}” means…`, options: [p.definition, "very costly to replace", "done without checking the result", "kept secret from every participant"], explain: `The passage defines “${p.word}” as ${p.definition}.` },
    { sentence: "What can be inferred from the results?", options: [p.inference, "The group should make a decision without reviewing evidence", "The first plan must work equally well for every person", "A small trial can never provide useful information"], explain: `The evidence supports the conclusion that ${p.inference}.` },
  ];
  return qs.map((q, i) => addQuestion(letter, `${prefix}${String(i + start).padStart(2, "0")}`, `THPT, đọc hiểu.\n\n${passageText(p)}\n\n${q.sentence}`, q.options, q.explain));
}

function buildPaper(spec: ThptPaperSpec): Activity[] {
  const prefix = `exam-thpt-${spec.letter}-`;
  const notice = `${spec.organizer} will hold the ${spec.event} on ${spec.eventDate} at ${spec.eventTime} in ${spec.eventVenue}. It is open to ${spec.eventAudience}. Visitors may ${spec.eventAction}. Please bring ${spec.eventItem}; ${spec.eventOptional} is optional. ${spec.eventRule}. Register ${spec.eventRegistration} by ${spec.eventDeadline}.`;
  const flyer = `Join the ${spec.flyer} on ${spec.flyerDate} at ${spec.flyerTime}. Meet at ${spec.flyerVenue}. The activity is designed for ${spec.flyerAudience}. Participants will ${spec.flyerAction}. Please bring ${spec.flyerItem}. A short safety briefing comes first. ${spec.flyerRule}. Register ${spec.flyerRegistration} by ${spec.flyerDeadline}.`;
  const noticeQs: QSpec[] = [
    { sentence: `The ${spec.event} is scheduled ___ ${spec.eventDate}.`, options: ["on", "at", "in", "by"], explain: "Use “on” before a day or calendar date." },
    { sentence: `Participants should meet ___ ${spec.eventVenue}.`, options: ["at", "on", "between", "during"], explain: "Use “at” for a specific meeting place." },
    { sentence: `Visitors should ___ ${spec.eventItem}.`, options: ["bring", "brings", "bringing", "brought"], explain: "The modal “should” is followed by the base verb “bring.”" },
    { sentence: `${spec.eventOptional} is welcome, ___ it is not required.`, options: ["although", "because", "unless", "therefore"], explain: "“Although” introduces a contrast between being welcome and not required." },
    { sentence: "The registration list ___ checked at the welcome desk.", options: ["will be", "will", "are", "have"], explain: "The future passive form is “will be checked.”" },
    { sentence: `Please register ___ ${spec.eventDeadline}.`, options: ["by", "since", "during", "from"], explain: "“By” gives the latest time for completing registration." },
  ];
  const flyerQs: QSpec[] = [
    { sentence: `The ${spec.flyer} is intended ___ ${spec.flyerAudience}.`, options: ["for", "at", "from", "with"], explain: "Use “for” to identify the intended participants." },
    { sentence: `Please arrive ___ ${spec.flyerTime}.`, options: ["at", "in", "on", "among"], explain: "Use “at” before a specific time." },
    { sentence: "Participants do not need ___ extra equipment.", options: ["to bring", "bringing", "bring", "brought"], explain: "“Need” is followed by a to-infinitive here: “to bring.”" },
    { sentence: "The volunteers will work ___ small groups.", options: ["in", "on", "at", "by"], explain: "The usual phrase is “work in small groups.”" },
    { sentence: "The guide will give a safety briefing, ___ the group will begin the activity.", options: ["and", "unless", "because", "although"], explain: "“And” joins two steps that happen in sequence." },
    { sentence: `Registration closes ___ ${spec.flyerDeadline}.`, options: ["on", "at", "in", "under"], explain: "Use “on” before a calendar date." },
  ];
  const out = [
    ...makeCloze(spec.letter, prefix, 1, `THPT, điền thông báo.\n\n${notice}`, spec.vocabularyQuestions ?? noticeQs),
    ...makeCloze(spec.letter, prefix, 7, `THPT, điền tờ rơi.\n\n${flyer}`, spec.grammarQuestions ?? flyerQs),
    ...makeOrders(spec, prefix),
    ...makeInserts(spec, prefix),
    ...makeReading(spec.letter, prefix, 23, spec.passages[0]),
    ...makeReading(spec.letter, prefix, 32, spec.passages[1]),
  ];
  return out;
}

export function buildThptPracticePapers(specs: ThptPaperSpec[]): Record<string, Activity[]> {
  return Object.fromEntries(specs.map((spec) => [spec.letter, buildPaper(spec)]));
}
