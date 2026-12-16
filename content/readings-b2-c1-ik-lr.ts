import { mcq } from "@/content/build";
import type { Activity, Passage } from "@/content/types";

type Item = [question: string, correct: string, distractorA: string, distractorB: string, explain: string];
type ReaderSpec = { id: string; level: "B2" | "C1"; title: string; titleVi: string; text: string; items: Item[] };

const specs: ReaderSpec[] = [
  {
    id: "read-b2-project-pilot-ik-lr", level: "B2", title: "A pilot for shared project updates", titleVi: "Thử nghiệm cập nhật dự án chung",
    text: `A design team at Northbank College kept its project notes in separate folders. When a volunteer joined midway through a task, she could not tell which version of the room map was current. The coordinator asked each member what information they needed before the weekly meeting. They agreed to use one shared board with three headings: planned, in progress and checked.

The board did not replace every document. Detailed drawings remained in a protected folder, while the board listed the file name, responsible person and next action. A small trial ran for four weeks. At the end of each week, the group reviewed overdue items and invited people to raise a concern if a task depended on another team.

The first review found fewer duplicate requests, but two members had not received the board link. The coordinator added the link to the meeting invitation and wrote a short guide. The group has not measured whether the process saved working hours. It will compare the next month with the first trial before deciding whether to continue.`,
    items: [
      ["What problem did the volunteer encounter?", "She could not identify the current map version.", "She was not allowed to join the task.", "She could not open the college building." , "The opening paragraph says separate folders made the current version unclear."],
      ["What did the team put on the shared board?", "File names, responsible people and next actions.", "All detailed drawings and private records.", "A list of every college course.", "The second paragraph describes the three fields on the board."],
      ["How long did the trial last?", "Four weeks.", "One day.", "A full academic year.", "The second paragraph states that the trial ran for four weeks."],
      ["What did the team review at the end of each week?", "Overdue items and dependencies between teams.", "The students' exam scores.", "The colour of each room map.", "The weekly review focused on overdue work and dependencies."],
      ["What was one finding from the first review?", "There were fewer duplicate requests.", "Every member had received the board link.", "The process had saved a measured number of hours.", "The passage reports fewer duplicate requests and also notes missing links."],
      ["What change did the coordinator make?", "The board link was added to meeting invitations.", "The shared board was removed.", "The team stopped using detailed drawings.", "The coordinator addressed the access problem by adding the link and a guide."],
      ["What has not yet been measured?", "Whether the process saved working hours.", "How many members attended the college.", "Whether the map had a title.", "The final paragraph explicitly says working hours were not measured."],
      ["What will the team do before deciding to continue?", "Compare the next month with the trial period.", "Replace all documents with the board.", "Ask a different college to run the project.", "The final sentence describes the planned comparison."],
    ],
  },
  {
    id: "read-b2-study-survey-ik-lr", level: "B2", title: "Improving a study survey", titleVi: "Cải thiện khảo sát học tập",
    text: `A group of evening learners wanted to know whether a quiet study room was useful after 7 p.m. Their first form asked, “Do you study late?” A tutor noticed that “late” could mean after work, after dinner or after the library usually closed. The group changed the question to ask which days learners used the room and how long they stayed.

They piloted the form with twelve classmates. Two people chose “other” because their study time changed each week. The group added an optional comment box and removed a question that asked for a learner's full name. It also explained that answers would be summarised without personal details.

The full survey received forty-one responses. Most respondents said they used the room once or twice a week, but several completed the form on a day when the room was closed. The result therefore does not show how many people would use a later opening time. The group shared its method and limitations with the centre manager, who agreed to check entry counts during a four-week evening trial.`,
    items: [
      ["What made the word “late” unclear?", "Learners could interpret it in different ways.", "The form was written after 7 p.m.", "The room had no clock.", "The first paragraph lists several possible meanings of late."],
      ["What did the revised form ask?", "Which days learners used the room and how long they stayed.", "What subject each learner studied at school.", "Whether each learner preferred morning classes.", "The revised form focused on use days and duration."],
      ["Why did some pilot participants choose “other”?", "Their study times changed from week to week.", "They did not know how to use a form.", "They wanted their full names removed.", "Two learners said their study time varied each week."],
      ["What privacy change did the group make?", "It removed a request for full names.", "It published all individual responses.", "It asked for home addresses instead.", "The second paragraph says the name question was removed."],
      ["How many responses did the full survey receive?", "Forty-one.", "Twelve.", "Seven.", "The final paragraph gives the total of forty-one responses."],
      ["Why could the survey not predict demand for later opening?", "Some respondents completed it while the room was closed.", "The group asked only about morning use.", "The centre manager refused to share information.", "The text says several people completed the survey on a closure day."],
      ["What did the manager agree to check?", "Entry counts during a four-week evening trial.", "The learners' private study notes.", "A list of names from the first pilot.", "The manager agreed to check entry counts during the trial."],
      ["What is the main lesson of the passage?", "Clear questions and limits matter when interpreting a survey.", "A survey always proves that a service should expand.", "A study room should close after 7 p.m.", "The group revised ambiguous wording and explained the limits of its results."],
    ],
  },
  {
    id: "read-b2-repair-service-ik-lr", level: "B2", title: "A repair desk changes its booking system", titleVi: "Quầy sửa chữa đổi cách đặt lịch",
    text: `The Hill Street repair desk offered bicycle checks on a first-come basis. On busy Saturdays, people waited outside without knowing whether a mechanic was available. Staff introduced a booking page that showed three appointment windows and listed the kinds of repair the workshop could handle.

During the first month, the team noticed that several bookings were for jobs requiring parts it did not stock. The page was revised to ask for a short description and to explain that the appointment was a check, not a promise that the work could be completed that day. A volunteer also called customers whose requests seemed unclear.

The revised process reduced the number of people waiting at the door, but it created a new problem: some customers did not have internet access. The desk kept a small number of phone bookings and a paper sign-up sheet at the community centre. Staff will review both routes after eight weeks. Their next report will compare missed appointments and waiting time, rather than counting bookings alone.`,
    items: [
      ["What was difficult about the old system?", "People could not tell if a mechanic was available.", "Customers had to order parts online.", "The desk was open only on weekdays.", "The first paragraph describes uncertainty in the queue."],
      ["What information did the new page show?", "Appointment windows and types of repair handled.", "Mechanics' home addresses.", "A guaranteed completion time for every repair.", "The booking page listed three appointment windows and service scope."],
      ["Why was the page changed after the first month?", "Some requests required parts the workshop did not stock.", "No one had booked an appointment.", "The staff wanted to remove bicycle checks.", "The team noticed requests for jobs requiring unavailable parts."],
      ["What did the page clarify about an appointment?", "It was an initial check, not a guarantee of same-day completion.", "It included free replacement parts.", "It could only be cancelled by staff.", "The revised page set a clear limit on what the booking promised."],
      ["How did the desk support customers without internet access?", "It accepted phone bookings and used a paper sign-up sheet.", "It closed the booking page permanently.", "It asked customers to visit another town.", "The final paragraph lists both alternative booking routes."],
      ["What improved after the changes?", "Fewer people waited at the door.", "Every repair was completed immediately.", "The workshop no longer needed mechanics.", "The passage says the queue at the door became smaller."],
      ["What two measures will staff compare?", "Missed appointments and waiting time.", "The number of bicycles sold and the weather.", "The cost of internet and electricity.", "The final sentence names these measures."],
      ["Why will they not count bookings alone?", "A booking total does not show whether the service worked well.", "Bookings are not recorded by the desk.", "The workshop has no appointment windows.", "The report focuses on missed appointments and wait times as service outcomes."],
    ],
  },
  {
    id: "read-b2-public-discussion-ik-lr", level: "B2", title: "A meeting about a late bus", titleVi: "Cuộc họp về chuyến xe buýt muộn",
    text: `Residents on the east side of Brookfield said the last bus often arrived after the evening class ended. The transport office asked the community group to provide examples before it considered changing the timetable. At a public meeting, learners compared their notes from six weekdays. The records showed delays on four days, but two notes had no exact arrival time.

Some residents wanted the last bus moved later. Others argued that a small change would make the driver finish too late. A student suggested a two-week trial on Thursdays, when the class had the highest attendance. The group agreed to ask the operator whether the driver rota could support the trial and to check the timetable at the station.

The meeting did not settle the timetable. It did help participants distinguish a request from a confirmed change. The chair recorded both viewpoints, explained what evidence was still missing and invited residents to submit extra notes. The operator will reply after checking staffing and route connections. Until then, the current schedule remains in place.`,
    items: [
      ["What issue did east-side residents report?", "The last bus sometimes arrived after an evening class ended.", "The class was moved to another neighbourhood.", "The bus did not stop at the station.", "The first paragraph states the concern about the final bus."],
      ["What evidence did the group compare?", "Notes from six weekdays.", "A year of ticket prices.", "Driver interviews from every route.", "The text says participants compared six weekday records."],
      ["What was missing from two notes?", "An exact arrival time.", "The name of the class teacher.", "The colour of the bus.", "Two notes did not record exact times."],
      ["Why did the student suggest Thursday for a trial?", "The class had the highest attendance then.", "The driver rota was already confirmed.", "The bus never arrived late on Thursday.", "Thursday was selected because class attendance was highest."],
      ["What did the group agree to check?", "Whether the operator could support the trial and the station timetable.", "Whether residents should cancel the class.", "Whether the bus company could change its name.", "The second paragraph lists the rota and timetable checks."],
      ["What distinction did the meeting help participants make?", "A request is different from a confirmed timetable change.", "A bus is different from a train.", "A weekday is different from a weekend.", "The chair clarified that no timetable change had been confirmed."],
      ["What will the operator check before replying?", "Staffing and route connections.", "The learners' exam results.", "The weather from the previous year.", "The final paragraph names staffing and connections."],
      ["What is true while the group waits?", "The current schedule stays in place.", "The last bus has been permanently removed.", "A Thursday trial has already started.", "The last sentence confirms the existing timetable remains."],
    ],
  },
  {
    id: "read-c1-evidence-audit-ik-lr", level: "C1", title: "When two data sources disagree", titleVi: "Khi hai nguồn dữ liệu không khớp",
    text: `A regional mobility team compared bicycle counts from a roadside sensor with manual observations at the same junction. For three weeks, the sensor reported more trips than the observers. The initial dashboard treated the difference as evidence that the manual count was incomplete. An analyst questioned that interpretation because the two methods did not use the same time window: the sensor ran continuously, while observers recorded only during the morning and late-afternoon peaks.

The team repeated the comparison using matched fifteen-minute intervals. The discrepancy became smaller but did not disappear. A technician then found that the sensor had counted some bicycles travelling on a parallel path. The corrected count aligned more closely with the observers, although a few intervals still differed.

The audit did not establish that one method was universally more accurate. It identified a boundary condition: the sensor was useful for broad trends, but its placement could include traffic beyond the intended route. The team documented the correction, kept the raw data and recommended another check after the nearby construction ended. It also revised the dashboard so users could see the measurement window and known limitations before drawing conclusions.`,
    items: [
      ["Why did the initial comparison show a large difference?", "The two methods used different time windows.", "The observers counted bicycles all day.", "The sensor was switched off for three weeks.", "The first paragraph explains that one source was continuous and the other sampled two periods."],
      ["What did the analyst question?", "The assumption that manual observation alone was incomplete.", "Whether bicycles could use the junction.", "Whether the construction had ended.", "The analyst challenged the dashboard's interpretation of the difference."],
      ["What happened after the team matched intervals?", "The discrepancy became smaller but remained.", "The two totals became exactly identical.", "The sensor stopped recording trips.", "The second paragraph says the difference decreased but did not vanish."],
      ["What caused part of the remaining discrepancy?", "The sensor included bicycles on a parallel path.", "The observers used the wrong calendar.", "The junction had no morning traffic.", "The technician found that the sensor captured an adjacent path."],
      ["What conclusion did the audit avoid?", "That either method was always more accurate.", "That time windows should be matched.", "That sensor placement affects results.", "The audit explicitly did not establish universal superiority for one method."],
      ["What was the sensor useful for?", "Observing broad trends.", "Identifying every cyclist by name.", "Replacing all manual checks in every setting.", "The report says the sensor was useful for broad trends, with a placement caveat."],
      ["What did the team recommend after the audit?", "Another check after construction ended.", "Deleting all raw data.", "Moving observers to a different city.", "The team recommended a follow-up measurement after construction."],
      ["Why was the dashboard revised?", "To show measurement windows and known limitations.", "To hide the corrected data.", "To convert the counts into ticket prices.", "The final sentence explains that users need context before interpreting results."],
    ],
  },
  {
    id: "read-c1-service-charter-ik-lr", level: "C1", title: "Writing a service charter with clear limits", titleVi: "Viết cam kết dịch vụ với giới hạn rõ ràng",
    text: `A district information office planned a service charter promising a response to every request within one working day. Staff raised a concern: some questions required advice from another department, and a fixed promise could create a misleading impression. The drafting group reviewed six months of case records and separated routine requests from cases that needed an external review.

The revised charter gave an initial acknowledgement target of one working day, then described two review routes. Routine matters would receive an answer within three days. Complex cases would receive a named contact and an estimated update date, with an explanation if the estimate changed. A public comment period produced suggestions to include translated versions and a phone option for people without internet access.

The office tested the revised process for eight weeks. It met the acknowledgement target in most cases, but the records did not show whether people understood the difference between an acknowledgement and a final answer. The team therefore added a short satisfaction question and arranged interviews with a small group of users. It will publish both the response figures and the number of cases still open, rather than reporting only the fastest results.`,
    items: [
      ["Why did staff question the original promise?", "Some requests needed advice from another department.", "The office did not receive any requests.", "Every answer took less than an hour.", "The first paragraph says some cases required an external review."],
      ["How did the drafting group classify cases?", "Routine requests and cases needing external review.", "Requests from adults and requests from children.", "Phone calls and printed letters only.", "The group separated routine from externally reviewed matters."],
      ["What did complex cases receive?", "A named contact and an estimated update date.", "A guaranteed final answer within one day.", "An automatic rejection.", "The revised charter gave complex cases a contact and estimate."],
      ["What access suggestions came from public comments?", "Translated versions and a phone option.", "Fewer routes for asking questions.", "A higher fee for every request.", "The second paragraph names both suggestions."],
      ["What did the eight-week test meet in most cases?", "The initial acknowledgement target.", "A final answer for every complex case.", "A promise that estimates would never change.", "The third paragraph says the acknowledgement target was usually met."],
      ["What was not clear from the records?", "Whether users understood acknowledgement versus final answer.", "Whether the office had a phone.", "How many days are in a week.", "The team could not tell if users understood that distinction."],
      ["Why will the office publish the number of open cases?", "To avoid reporting only the fastest results.", "To show that every case is complete.", "To replace all response-time measures.", "The final sentence says open cases will be reported alongside response figures."],
      ["What is the main focus of the passage?", "Making service promises measurable and transparent.", "Reducing the number of public comments.", "Moving the information office online.", "The group revised targets, routes, accessibility and reporting."],
    ],
  },
  {
    id: "read-c1-resilience-plan-ik-lr", level: "C1", title: "Planning for a records-system outage", titleVi: "Lập kế hoạch khi hệ thống hồ sơ bị gián đoạn",
    text: `A small heritage centre relied on a cloud-based booking and records system. During a storm, the internet connection failed for six hours. Visitors could still enter the exhibition, but staff could not check workshop bookings or record new donations. The centre's continuity group reviewed the interruption and found that its backup procedure assumed the mobile network would remain available.

The group mapped the services that depended on the connection. It created a numbered paper log for bookings, a read-only local copy of the current workshop list and a rule for reconciling records once service returned. It also assigned one person to test the recovery procedure every three months. The plan did not attempt to duplicate every cloud feature; it focused on maintaining essential work and preventing conflicting records.

In a later exercise, staff completed the paper workflow but discovered that two forms used different numbering systems. The group revised the forms and added a check before new data were entered. It will test the procedure again during a quiet afternoon. The centre cannot rule out every failure, but the updated plan makes its key dependencies and recovery steps visible to staff.`,
    items: [
      ["What happened during the storm?", "The internet failed for six hours.", "The exhibition closed for six weeks.", "The mobile network was deliberately removed.", "The first paragraph describes a six-hour internet outage."],
      ["Which tasks could staff not complete online?", "Checking workshop bookings and recording donations.", "Opening the exhibition doors.", "Repairing the storm damage outside.", "The passage says the system was needed for bookings and donation records."],
      ["What assumption did the original backup procedure make?", "That mobile service would remain available.", "That paper forms would never be needed.", "That storms could not affect the centre.", "The continuity group identified this assumption."],
      ["What did the paper log support?", "Recording bookings during an outage.", "Replacing every feature in the cloud system.", "Printing exhibition labels.", "The group created a numbered paper log for bookings."],
      ["Why did the plan not duplicate every system feature?", "It focused on essential tasks and avoiding conflicting records.", "The centre had no staff to use the system.", "The records were not important to the centre.", "The second paragraph states the plan's limited operational scope."],
      ["What issue appeared in a later exercise?", "Two forms used different numbering systems.", "Staff could not find the exhibition.", "The cloud service had been permanently deleted.", "The exercise uncovered inconsistent form numbering."],
      ["What will the centre do next?", "Test the procedure again during a quiet afternoon.", "Stop recording donations.", "Assume the next storm will not affect the network.", "The final paragraph says another test is planned."],
      ["Which statement best reflects the plan?", "It makes key dependencies and recovery steps clear while recognising limits.", "It guarantees no future outage can occur.", "It replaces all digital records with paper.", "The text says not every failure can be ruled out, but the plan clarifies dependencies and recovery."],
    ],
  },
  {
    id: "read-c1-evaluation-note-ik-lr", level: "C1", title: "A careful conclusion from a short trial", titleVi: "Kết luận thận trọng từ thử nghiệm ngắn",
    text: `A community centre tested two signs intended to direct visitors to a quiet room. Over four weeks, staff recorded the number of questions asked at reception. The total fell after the signs were installed. The project note initially said that the signs had reduced confusion, but a reviewer asked whether other changes could explain the pattern. During the same month, the centre moved the reception desk and added a volunteer at the entrance.

The team checked the daily log and interviewed eight visitors. Several people said the signs were helpful, while two said they had followed the volunteer's directions instead. Because the trial had no comparison site and combined three changes, the team could not isolate the effect of the signs. It revised the claim: fewer direction questions were recorded during the trial, but the contribution of each change remained uncertain.

The centre plans a second test using one sign change at a time and a consistent question log. The review also recommends recording visitor volume, since a quieter period could reduce questions regardless of the signs. The final note presents the result as promising but preliminary. It does not claim that the design will work in every building or for every visitor.`,
    items: [
      ["What changed after the signs were installed?", "The number of questions at reception fell.", "The centre stopped using a quiet room.", "The building had more floors.", "The first paragraph reports fewer reception questions."],
      ["Why did the reviewer question the initial claim?", "Other changes occurred during the same period.", "No signs had been installed.", "The staff had recorded no questions.", "The desk moved and an entrance volunteer was added."],
      ["How many visitors were interviewed?", "Eight.", "Two.", "Four weeks' worth.", "The second paragraph gives the interview count as eight."],
      ["Why could the team not isolate the signs' effect?", "There was no comparison site and several changes happened together.", "The quiet room was closed throughout the trial.", "The sign text was never recorded.", "The passage identifies both methodological limits."],
      ["How did the team revise its claim?", "It recorded fewer direction questions but could not attribute the change to one factor.", "It proved the signs caused every visitor to understand the route.", "It decided the signs had no effect at all.", "The revised wording reports the observation and uncertainty about cause."],
      ["What will the second test change?", "It will test one sign change at a time and use a consistent log.", "It will remove the reception desk.", "It will avoid recording visitor volume.", "The third paragraph describes a more controlled test and consistent logging."],
      ["Why record visitor volume?", "A quieter period could reduce questions independently of the signs.", "Visitor volume determines the colour of the signs.", "The centre needs a list of visitors' names.", "The passage states that lower traffic could explain fewer questions."],
      ["What does “promising but preliminary” communicate?", "The result is encouraging but not conclusive.", "The trial failed and should never be repeated.", "The result applies to every building.", "The final note keeps the conclusion limited to early evidence."],
    ],
  },
];

function rotate(question: Activity, passageIndex: number, questionIndex: number): Activity {
  if (question.type !== "choice") return question;
  const shift = (passageIndex * 3 + questionIndex) % question.options.length;
  return {
    ...question,
    options: [...question.options.slice(shift), ...question.options.slice(0, shift)],
    answer: (question.answer - shift + question.options.length) % question.options.length,
  };
}

export const vocabularyIkLrPassages: Passage[] = specs.map((spec, passageIndex) => ({
  id: spec.id, level: spec.level, title: spec.title, titleVi: spec.titleVi, text: spec.text,
  questions: spec.items.map(([question, correct, distractorA, distractorB, explain], questionIndex) => rotate(
    mcq(`${spec.id}-${String(questionIndex + 1).padStart(2, "0")}`, question, [correct, distractorA, distractorB], 0, explain),
    passageIndex, questionIndex,
  )),
}));
