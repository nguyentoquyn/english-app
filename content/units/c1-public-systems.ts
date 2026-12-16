import { choice, dictation, fill, lesson, listen, match, order, speak, write } from "@/content/build";
import type { Activity, Unit } from "@/content/types";

type FinalTask =
  | { kind: "order"; prompt: string; answer: string; explain: string }
  | { kind: "sort"; prompt: string; lines: string[]; explain: string };

type PublicTopic = {
  id: string;
  passageId: string;
  title: string;
  titleVi: string;
  goal: string;
  dialogue: { speaker: string; line: string; vi: string }[];
  choicePrompt: string;
  choiceOptions: string[];
  choiceAnswer: number;
  choiceExplain: string;
  fillPrompt: string;
  fillAnswer: string;
  fillExplain: string;
  pairs: { left: string; right: string }[];
  listenPrompt: string;
  listenSay: string;
  listenOptions: string[];
  listenAnswer: number;
  listenExplain: string;
  dictation: string;
  fixWrong: string;
  fixAnswer: string;
  fixExplain: string;
  speakPrompt: string;
  speakModel: string;
  speakTip: string;
  writePrompt: string;
  writeHint: string;
  checkpointPrompt: string;
  checkpointOptions: string[];
  checkpointAnswer: number;
  checkpointExplain: string;
  checkpointFillPrompt: string;
  checkpointFillAnswer: string;
  checkpointFillExplain: string;
  boolPrompt: string;
  boolAnswer: boolean;
  boolExplain: string;
  final: FinalTask;
};

const sharedWords = ["urban", "infrastructure", "development", "sustainable", "growth", "reduction", "cautious", "critical"];

const topics: PublicTopic[] = [
  {
    id: "c1-water-reuse", passageId: "read-c1ps-water-reuse", title: "Planning for water reuse", titleVi: "Lập kế hoạch tái sử dụng nước",
    goal: "Đánh giá nước tái sử dụng theo mục đích, mức phơi nhiễm, quy trình xử lý và giám sát.",
    dialogue: [
      { speaker: "Mai", line: "The district wants to use reclaimed water for two different purposes.", vi: "Khu dân cư muốn dùng nước tái sử dụng cho hai mục đích khác nhau." },
      { speaker: "Huy", line: "Then we should compare the exposure routes before choosing treatment.", vi: "Vậy mình nên so sánh đường phơi nhiễm trước khi chọn cách xử lý." },
      { speaker: "Mai", line: "The EPA page describes several barriers, but not one universal recipe.", vi: "Trang EPA mô tả nhiều lớp xử lý, chứ không đưa ra một công thức chung." },
      { speaker: "Huy", line: "Let's map the source, use, safeguards and monitoring plan.", vi: "Mình hãy lập sơ đồ nguồn nước, mục đích dùng, biện pháp bảo vệ và kế hoạch giám sát." },
    ],
    choicePrompt: "Why should Eastbank assess a proposed reuse project by its intended use?",
    choiceOptions: ["Different uses create different exposure pathways and treatment needs.", "The word recycled determines every risk.", "All uses require the same treatment train.", "The intended use has no effect on design."], choiceAnswer: 0,
    choiceExplain: "The passage links treatment demands to intended use, exposure and assessed risk.",
    fillPrompt: "A series of treatment processes can create ___ if one barrier underperforms.", fillAnswer: "redundancy", fillExplain: "The passage uses redundancy for the contribution of multiple treatment barriers.",
    pairs: [
      { left: "treatment train", right: "a sequence of treatment processes" },
      { left: "exposure pathway", right: "a route by which people may encounter water" },
      { left: "redundancy", right: "more than one barrier can contribute" },
      { left: "intended use", right: "the purpose the treated water will serve" },
    ],
    listenPrompt: "Nghe và chọn kết luận phù hợp.", listenSay: "Treatment requirements depend on intended use and assessed exposure.",
    listenOptions: ["Cách xử lý phụ thuộc mục đích sử dụng và mức phơi nhiễm được đánh giá.", "Nhãn tái sử dụng thay thế mọi biện pháp bảo vệ.", "Mọi dự án đều dùng chung một quy trình."], listenAnswer: 0,
    listenExplain: "The spoken sentence connects treatment to use and assessed exposure.",
    dictation: "Several barriers can contribute to a monitored treatment system.",
    fixWrong: "The treatment barriers works together.", fixAnswer: "The treatment barriers work together.", fixExplain: "The plural subject barriers takes the base verb work.",
    speakPrompt: "Which evidence should a town collect before approving a water-reuse project?",
    speakModel: "I would identify the water source, intended use, exposure routes, treatment controls and monitoring plan.",
    speakTip: "Nêu ít nhất ba yếu tố và giải thích cách chúng liên hệ với rủi ro.",
    writePrompt: "Write a 100-word briefing that compares two possible uses for reclaimed water and names the safeguards each would require.",
    writeHint: "Distinguish intended use, likely exposure, treatment, oversight and how residents can receive updates.",
    checkpointPrompt: "Which question best expresses a risk-based approach to reuse?",
    checkpointOptions: ["Is this supply suitable for this use under monitored safeguards?", "Does the label sound reassuring?", "Can every use follow one recipe?", "Can the project avoid measuring performance?"], checkpointAnswer: 0,
    checkpointExplain: "The passage frames suitability around a particular use and clear safeguards.",
    checkpointFillPrompt: "Treatment needs can differ when the intended ___ changes.", checkpointFillAnswer: "use", checkpointFillExplain: "The passage says that a change of use can alter treatment demands.",
    boolPrompt: "The passage presents one treatment recipe as suitable for every water-reuse project.", boolAnswer: false,
    boolExplain: "It explicitly says treatment is designed around source water, use and assessed risks.",
    final: { kind: "order", prompt: "Arrange the planning steps into one sensible sequence.", answer: "Identify the use, assess exposure, design treatment, monitor performance.", explain: "The plan starts with purpose and risk, then designs and monitors safeguards." },
  },
  {
    id: "c1-groundwater", passageId: "read-c1ps-groundwater", title: "Tracking a shared aquifer", titleVi: "Theo dõi tầng chứa nước dùng chung",
    goal: "Giải thích quan hệ giữa mưa, bổ cập, khai thác nước ngầm và dòng chảy mặt.",
    dialogue: [
      { speaker: "Lan", line: "The creek is low, but the rainfall chart does not tell the whole story.", vi: "Mực suối thấp, nhưng biểu đồ mưa chưa nói hết câu chuyện." },
      { speaker: "Nam", line: "We should compare recharge with the amount pumped from nearby wells.", vi: "Mình nên so sánh lượng bổ cập với lượng nước được bơm từ các giếng gần đó." },
      { speaker: "Lan", line: "A dry well does not necessarily mean the whole aquifer is empty.", vi: "Giếng khô không nhất thiết có nghĩa cả tầng chứa nước đã cạn." },
      { speaker: "Nam", line: "Right. Repeated readings can show whether levels are changing.", vi: "Đúng. Các lần đo lặp lại có thể cho thấy mực nước có đang thay đổi không." },
    ],
    choicePrompt: "Why is rainfall alone an incomplete measure of groundwater conditions?",
    choiceOptions: ["Pumping and aquifer characteristics also affect water levels.", "Rainfall never contributes to recharge.", "Well levels are unrelated to groundwater.", "Every aquifer responds at exactly the same rate."], choiceAnswer: 0,
    choiceExplain: "The passage identifies recharge, pumping and aquifer type as relevant factors.",
    fillPrompt: "A well is described as dry when water drops below the pump ___.", fillAnswer: "intake", fillExplain: "The passage defines a dry well in relation to the pump intake.",
    pairs: [
      { left: "recharge", right: "water replenishing an aquifer" },
      { left: "withdrawal", right: "water removed by pumping" },
      { left: "confined aquifer", right: "an aquifer beneath less-permeable material" },
      { left: "pump intake", right: "the level below which a well cannot supply the pump" },
    ],
    listenPrompt: "Nghe và chọn nhận định chính xác.", listenSay: "A dry well does not prove that an entire aquifer is empty.",
    listenOptions: ["Giếng khô không chứng minh toàn bộ tầng chứa nước đã cạn.", "Mọi giếng khô đều không thể phục hồi.", "Chỉ lượng mưa mới ảnh hưởng đến mực nước."], listenAnswer: 0,
    listenExplain: "The sentence distinguishes the well's condition from the whole aquifer.",
    dictation: "Groundwater withdrawals can influence nearby streams.",
    fixWrong: "Repeated measurements shows a change over time.", fixAnswer: "Repeated measurements show a change over time.", fixExplain: "The plural subject measurements takes show.",
    speakPrompt: "How would you explain why a town should monitor both rainfall and groundwater?",
    speakModel: "Rainfall affects recharge, while pumping and aquifer conditions also influence water levels.",
    speakTip: "Dùng while để nối hai yếu tố và nêu một lý do cần đo lặp lại.",
    writePrompt: "Write a 100-word note recommending a groundwater monitoring plan for a town during a dry period.",
    writeHint: "Include rainfall, well levels, pumping, aquifer differences and the limits of one measurement.",
    checkpointPrompt: "What can a low water level in one well establish?",
    checkpointOptions: ["That the water has fallen below that well's pump intake", "That the whole regional aquifer is empty", "That recharge will never occur again", "That rainfall is the only cause"], checkpointAnswer: 0,
    checkpointExplain: "The passage defines a dry well locally and cautions against generalizing to the whole aquifer.",
    checkpointFillPrompt: "If pumping outpaces recharge, groundwater levels may ___.", checkpointFillAnswer: "fall", checkpointFillExplain: "The passage says levels can fall when withdrawals exceed replenishment.",
    boolPrompt: "Groundwater can contribute to streamflow during periods of low flow.", boolAnswer: true,
    boolExplain: "The passage notes that groundwater can feed streams in low-flow periods.",
    final: { kind: "sort", prompt: "Sắp xếp các ý thành quy trình theo dõi hợp lý.", lines: ["Record rainfall and recharge conditions.", "Measure groundwater levels repeatedly.", "Estimate withdrawals from nearby wells.", "Review changes before discussing options."], explain: "Theo dõi nhiều yếu tố theo thời gian giúp cộng đồng thảo luận dựa trên xu hướng." },
  },
  {
    id: "c1-long-duration-storage", passageId: "read-c1ps-storage", title: "Evaluating long-duration storage", titleVi: "Đánh giá lưu trữ năng lượng dài hạn",
    goal: "Đọc định nghĩa kỹ thuật, đánh giá lợi ích tiềm năng và nhận diện giới hạn triển khai.",
    dialogue: [
      { speaker: "Vy", line: "The utility wants storage that can deliver power well into the evening.", vi: "Đơn vị điện muốn hệ thống lưu trữ có thể cấp điện tới buổi tối." },
      { speaker: "An", line: "DOE uses ten hours as the long-duration threshold.", vi: "DOE dùng mốc mười giờ để xác định lưu trữ dài hạn." },
      { speaker: "Vy", line: "That tells us the duration category, but not the cost or suitability.", vi: "Mốc đó cho biết nhóm thời lượng, chứ chưa nói chi phí hay mức phù hợp." },
      { speaker: "An", line: "Let's compare technologies against the local grid need.", vi: "Mình hãy so sánh công nghệ theo nhu cầu lưới điện địa phương." },
    ],
    choicePrompt: "Why does the passage reject choosing a storage system by its duration label alone?",
    choiceOptions: ["Duration does not reveal cost, efficiency, lifetime or local suitability.", "Duration has no relationship to electricity delivery.", "Every technology has an identical operating profile.", "DOE defines storage only by location."], choiceAnswer: 0,
    choiceExplain: "The final paragraph names several factors that a duration label does not provide.",
    fillPrompt: "DOE defines LDES as a system capable of delivering electricity for ten or more hours in ___.", fillAnswer: "duration", fillExplain: "The ten-hour threshold is a duration definition.",
    pairs: [
      { left: "charge", right: "take in electricity for later use" },
      { left: "discharge", right: "deliver stored electricity" },
      { left: "duration", right: "the length of time a system can deliver power" },
      { left: "deployment barrier", right: "a challenge to wider use in practice" },
    ],
    listenPrompt: "Nghe và chọn ý đúng.", listenSay: "Long-duration storage is one part of a wider reliability strategy.",
    listenOptions: ["Lưu trữ dài hạn là một phần của chiến lược độ tin cậy rộng hơn.", "Lưu trữ thay thế mọi nguồn phát điện.", "Độ dài là yếu tố duy nhất cần đánh giá."], listenAnswer: 0,
    listenExplain: "The spoken sentence describes storage as one component, not a complete solution.",
    dictation: "A duration label does not establish a project's local suitability.",
    fixWrong: "Long-duration systems stores electricity for later use.", fixAnswer: "Long-duration systems store electricity for later use.", fixExplain: "The plural subject systems takes store, not stores.",
    speakPrompt: "Which factors would you compare before recommending an energy-storage project?",
    speakModel: "I would compare duration, power, cost, operating conditions and the needs of the local grid.",
    speakTip: "Nêu ít nhất bốn tiêu chí và kết luận rằng nhu cầu địa phương chi phối lựa chọn.",
    writePrompt: "Write a 100-word recommendation comparing a storage proposal with at least one other grid-planning option.",
    writeHint: "Explain the reliability need, duration, cost or deployment barriers, and what evidence should be collected.",
    checkpointPrompt: "What does the DOE ten-hour threshold establish?",
    checkpointOptions: ["A duration category", "A guaranteed project lifetime", "A universal cost ceiling", "A guarantee of commercial readiness"], checkpointAnswer: 0,
    checkpointExplain: "The definition classifies duration, not lifetime, cost or readiness.",
    checkpointFillPrompt: "A project should be compared with the reliability needs of its local ___ .", checkpointFillAnswer: "grid", checkpointFillExplain: "The passage says technologies should be evaluated against the local grid need.",
    boolPrompt: "The passage says current storage technologies are already scaled and affordable enough to meet every fluctuating demand.", boolAnswer: false,
    boolExplain: "DOE describes current scale and affordability as limitations.",
    final: { kind: "order", prompt: "Arrange the steps in a project assessment.", answer: "Define the grid need, compare options, assess barriers, measure performance.", explain: "A plan begins with a need and tests selected options against barriers and outcomes." },
  },
  {
    id: "c1-coral-heat", passageId: "read-c1ps-coral-heat", title: "Interpreting reef heat indicators", titleVi: "Diễn giải chỉ số nhiệt trên rạn san hô",
    goal: "Phân biệt nhiệt độ tức thời với mức phơi nhiễm tích lũy và giới hạn của dữ liệu vệ tinh.",
    dialogue: [
      { speaker: "Mai", line: "The HotSpot map is calm today, but the DHW value is still positive.", vi: "Bản đồ HotSpot hôm nay không cao, nhưng chỉ số DHW vẫn dương." },
      { speaker: "Huy", line: "The index includes qualifying heat stress from earlier weeks.", vi: "Chỉ số này còn tính mức căng thẳng nhiệt đủ ngưỡng từ những tuần trước." },
      { speaker: "Mai", line: "So it describes accumulated exposure, not a direct coral count.", vi: "Vậy nó mô tả mức phơi nhiễm tích lũy, chứ không đếm trực tiếp san hô." },
      { speaker: "Huy", line: "Exactly. We should use it to guide field observations.", vi: "Chính xác. Ta nên dùng nó để định hướng quan sát tại hiện trường." },
    ],
    choicePrompt: "Why is a DHW value different from today's HotSpot reading?",
    choiceOptions: ["DHW accumulates qualifying heat stress across a rolling period.", "DHW counts individual coral colonies.", "HotSpot measures only rainfall.", "The two products use identical time windows."], choiceAnswer: 0,
    choiceExplain: "DHW accumulates qualifying values over twelve weeks; HotSpot is more instantaneous.",
    fillPrompt: "NOAA's DHW index accumulates qualifying heat stress over a twelve-week ___.", fillAnswer: "window", fillExplain: "The passage describes a rolling twelve-week window.",
    pairs: [
      { left: "HotSpot", right: "current temperature anomaly against a local reference" },
      { left: "DHW", right: "accumulated heat stress over twelve weeks" },
      { left: "threshold", right: "a reference value for identifying qualifying stress" },
      { left: "field observation", right: "local evidence gathered at a reef site" },
    ],
    listenPrompt: "Nghe và chọn cách sử dụng dữ liệu phù hợp.", listenSay: "Satellite heat indicators can guide, but not replace, field observations.",
    listenOptions: ["Chỉ số nhiệt vệ tinh có thể định hướng nhưng không thay thế quan sát thực địa.", "Chỉ số vệ tinh đếm chính xác từng cá thể san hô.", "Quan sát thực địa không bổ sung được thông tin."], listenAnswer: 0,
    listenExplain: "The sentence describes complementary roles for satellite and field evidence.",
    dictation: "The index summarizes accumulated exposure rather than a direct coral census.",
    fixWrong: "The satellite products provides a broad monitoring signal.", fixAnswer: "The satellite products provide a broad monitoring signal.", fixExplain: "The plural subject products takes provide.",
    speakPrompt: "How would you explain a positive DHW value when the current HotSpot is low?",
    speakModel: "Earlier heat stress can remain in the rolling twelve-week total even if today's reading is low.",
    speakTip: "Phân biệt số đo hôm nay với khoảng thời gian tích lũy của chỉ số.",
    writePrompt: "Write a 100-word note explaining how a reef manager should combine a satellite indicator with site observations.",
    writeHint: "Name what each source measures, one limitation and how the information can guide follow-up.",
    checkpointPrompt: "What should a careful report say about a heat-stress indicator?",
    checkpointOptions: ["Which measure and time period it summarizes, and what it cannot establish", "That every coral responds identically", "That an index replaces observation", "Only the map's color"], checkpointAnswer: 0,
    checkpointExplain: "The passage asks reports to state the measure, period and limits.",
    checkpointFillPrompt: "DHW summarizes qualifying stress across a rolling ___-week period.", checkpointFillAnswer: "twelve", checkpointFillExplain: "The passage specifies a twelve-week accumulation window.",
    boolPrompt: "A satellite heat-stress map is a direct count of bleached coral colonies.", boolAnswer: false,
    boolExplain: "The passage calls it a monitoring indicator rather than an underwater census.",
    final: { kind: "sort", prompt: "Sắp xếp cách đọc bằng chứng theo trình tự hợp lý.", lines: ["Check the measure and its reference threshold.", "Record the time period represented.", "Compare the satellite signal with site observations.", "State what the indicator cannot establish."], explain: "Bắt đầu bằng định nghĩa chỉ số rồi đối chiếu, cuối cùng nêu giới hạn." },
  },
  {
    id: "c1-antibiotic-stewardship", passageId: "read-c1ps-antibiotic", title: "Reviewing prescribing as a system", titleVi: "Rà soát kê đơn ở cấp hệ thống",
    goal: "Đọc khung cải tiến, diễn giải dữ liệu trong bối cảnh và tách đánh giá hệ thống khỏi quyết định cá nhân.",
    dialogue: [
      { speaker: "An", line: "The clinic's first idea was to set a lower prescription target.", vi: "Ý tưởng đầu tiên của phòng khám là đặt chỉ tiêu kê đơn thấp hơn." },
      { speaker: "Vy", line: "We should first understand the evidence and the different services.", vi: "Trước tiên nên hiểu dữ liệu và sự khác nhau giữa các dịch vụ." },
      { speaker: "An", line: "The CDC framework includes tracking and education as well as action.", vi: "Khung CDC có cả theo dõi, giáo dục bên cạnh hành động." },
      { speaker: "Vy", line: "Then we can evaluate the change without replacing clinical judgment.", vi: "Sau đó ta có thể đánh giá thay đổi mà không thay thế nhận định lâm sàng." },
    ],
    choicePrompt: "Why does the passage oppose using a lower prescription count as the only success measure?",
    choiceOptions: ["A count alone may ignore clinical context and care quality.", "The CDC framework excludes measurement.", "Clinics should never review prescribing patterns.", "A lower count proves that every decision improved."], choiceAnswer: 0,
    choiceExplain: "The passage says fewer prescriptions alone do not establish better care.",
    fillPrompt: "A prescribing measure needs local ___ to be interpreted responsibly.", fillAnswer: "context", fillExplain: "The passage emphasizes setting and population context.",
    pairs: [
      { left: "accountability", right: "assigning responsibility for program work" },
      { left: "tracking", right: "monitoring prescribing and outcomes" },
      { left: "reporting", right: "sharing results with relevant staff or leaders" },
      { left: "clinical judgment", right: "case-specific professional decision-making" },
    ],
    listenPrompt: "Nghe và chọn mục đích của khung hướng dẫn.", listenSay: "A stewardship framework organizes improvement work but does not replace clinical judgment.",
    listenOptions: ["Khung stewardship sắp xếp công việc cải tiến nhưng không thay thế nhận định lâm sàng.", "Khung hướng dẫn chọn thuốc cho từng người.", "Khung chỉ đo số đơn kê ra."], listenAnswer: 0,
    listenExplain: "The spoken sentence matches the distinction in the passage.",
    dictation: "Local workflow helps explain what prescribing data can show.",
    fixWrong: "The clinic review its prescribing patterns each month.", fixAnswer: "The clinic reviews its prescribing patterns each month.", fixExplain: "The singular subject clinic takes reviews.",
    speakPrompt: "How can a clinic evaluate an improvement without relying on a single number?",
    speakModel: "It can define the intervention, examine relevant outcomes and interpret the data in the local clinical context.",
    speakTip: "Nêu một biện pháp, một kết quả cần theo dõi và vai trò của bối cảnh.",
    writePrompt: "Write a 100-word proposal for reviewing a clinic-wide prescribing change while protecting case-specific judgment.",
    writeHint: "Describe the purpose, who is involved, how outcomes are tracked and why the result needs context.",
    checkpointPrompt: "Which approach is consistent with the CDC framework described?",
    checkpointOptions: ["Track an intervention and review its effects in the setting where it operates", "Replace clinical guidance with a numerical quota", "Assume all specialties have identical patterns", "Avoid reporting results to staff"], checkpointAnswer: 0,
    checkpointExplain: "The framework supports action, tracking and reporting within outpatient settings.",
    checkpointFillPrompt: "The 2026 CDC update gives greater emphasis to health-system leadership and ___.", checkpointFillAnswer: "infrastructure", checkpointFillExplain: "The passage summarizes the updated guidance's emphasis.",
    boolPrompt: "The passage offers a treatment recommendation for an individual patient.", boolAnswer: false,
    boolExplain: "It describes a system-review scenario and explicitly distinguishes it from individual treatment advice.",
    final: { kind: "order", prompt: "Arrange the improvement cycle.", answer: "Define a local concern, choose an intervention, track outcomes, review and report results.", explain: "An improvement cycle identifies a context, acts, measures and communicates results." },
  },
  {
    id: "c1-wildlife-crossings", passageId: "read-c1ps-wildlife-crossings", title: "Designing a connected wildlife crossing", titleVi: "Thiết kế lối băng qua cho động vật",
    goal: "Kết hợp cấu trúc băng qua, dữ liệu va chạm, cảnh quan và theo dõi sau xây dựng.",
    dialogue: [
      { speaker: "Huy", line: "The proposed overpass sits near a known animal route.", vi: "Cầu vượt dự kiến nằm gần tuyến di chuyển quen thuộc của động vật." },
      { speaker: "Mai", line: "We should check collision records and the habitat on both sides.", vi: "Ta nên kiểm tra dữ liệu va chạm và môi trường sống ở hai phía." },
      { speaker: "Huy", line: "Fencing may guide animals, but it cannot prove the route will work.", vi: "Hàng rào có thể dẫn động vật, nhưng chưa chứng minh lối đi sẽ hiệu quả." },
      { speaker: "Mai", line: "Let's compare conditions before and after construction.", vi: "Hãy so sánh tình hình trước và sau khi xây dựng." },
    ],
    choicePrompt: "Why should a wildlife crossing be planned as part of a landscape?",
    choiceOptions: ["Species movement, habitat links and road risks extend beyond one structure.", "A structure guarantees that collisions end.", "All animals use the same crossing design.", "Habitat outside the road has no relevance."], choiceAnswer: 0,
    choiceExplain: "The passage frames connectivity as a landscape and species-specific issue.",
    fillPrompt: "A crossing can improve habitat ___ by helping animals move through a divided landscape.", fillAnswer: "connectivity", fillExplain: "FHWA's stated program goal includes improving habitat connectivity.",
    pairs: [
      { left: "overpass", right: "a route that passes above a road" },
      { left: "underpass", right: "a route that passes beneath a road" },
      { left: "fencing", right: "a measure that may guide animals toward a crossing" },
      { left: "collision record", right: "evidence used to examine road-safety patterns" },
    ],
    listenPrompt: "Nghe và chọn mục tiêu kép của chương trình.", listenSay: "The program aims to reduce wildlife-vehicle collisions and improve habitat connectivity.",
    listenOptions: ["Giảm va chạm xe với động vật và cải thiện kết nối sinh cảnh.", "Tăng tốc độ xe và mở rộng hàng rào.", "Thay thế mọi khảo sát động vật bằng cầu vượt."], listenAnswer: 0,
    listenExplain: "The sentence names the two program goals described in the passage.",
    dictation: "One structure cannot reconnect every habitat by itself.",
    fixWrong: "Collision records helps planners locate road risks.", fixAnswer: "Collision records help planners locate road risks.", fixExplain: "The plural subject records takes help.",
    speakPrompt: "What evidence would you collect to evaluate a new wildlife crossing?",
    speakModel: "I would compare collision data and animal use before and after construction and check habitat links nearby.",
    speakTip: "Nêu dữ liệu trước/sau và nhắc rằng một chỉ số không mô tả toàn bộ sinh cảnh.",
    writePrompt: "Write a 100-word recommendation for a wildlife crossing that includes design, surrounding habitat and evaluation.",
    writeHint: "Identify the target species or route, explain supporting measures and state what evidence would show improvement.",
    checkpointPrompt: "What is a reason to combine a crossing with fencing or habitat planning?",
    checkpointOptions: ["The surrounding route can influence whether animals reach and use the structure.", "A fence guarantees that all species will cross.", "Habitat planning removes the need for collision data.", "Structures work independently of location."], checkpointAnswer: 0,
    checkpointExplain: "The passage says design and use depend on the landscape and species movement.",
    checkpointFillPrompt: "A before-and-after comparison helps planners evaluate the ___ .", checkpointFillAnswer: "intervention", checkpointFillExplain: "The passage recommends comparing conditions to assess the intervention.",
    boolPrompt: "The passage guarantees that a wildlife crossing will eliminate every collision.", boolAnswer: false,
    boolExplain: "It says a crossing cannot guarantee zero collisions or use by every species.",
    final: { kind: "sort", prompt: "Sắp xếp các bước đánh giá lối băng qua.", lines: ["Map movement routes and collision evidence.", "Choose a structure and supporting measures.", "Record baseline conditions before construction.", "Monitor use and compare outcomes afterward."], explain: "Trình tự nối dữ liệu ban đầu với lựa chọn thiết kế rồi đánh giá kết quả." },
  },
  {
    id: "c1-public-alerts", passageId: "read-c1ps-public-alerts", title: "Writing a usable public alert", titleVi: "Soạn cảnh báo công chúng dễ hành động",
    goal: "Phân biệt kênh phân phối với thẩm quyền phát cảnh báo và viết thông tin có hành động rõ ràng.",
    dialogue: [
      { speaker: "Lan", line: "Our draft says there is danger near the river.", vi: "Bản nháp ghi có nguy hiểm gần con sông." },
      { speaker: "Nam", line: "People need to know which area and what action to take.", vi: "Mọi người cần biết khu vực nào và cần làm gì." },
      { speaker: "Lan", line: "IPAWS can carry alerts through several communication channels.", vi: "IPAWS có thể chuyển cảnh báo qua nhiều kênh liên lạc." },
      { speaker: "Nam", line: "The local authority still decides what to send under its plan.", vi: "Cơ quan địa phương vẫn quyết định nội dung gửi theo kế hoạch của mình." },
    ],
    choicePrompt: "What distinction does the passage make about IPAWS?",
    choiceOptions: ["It distributes alerts, while authorized local officials make local warning decisions.", "It writes and approves every alert for each county.", "It replaces all local emergency plans.", "It sends alerts only through television."], choiceAnswer: 0,
    choiceExplain: "IPAWS is a distribution system; alert decisions and content remain with authorities.",
    fillPrompt: "A useful alert should state the protective ___ people should take.", fillAnswer: "action", fillExplain: "FEMA guidance includes a clearly communicated protective action.",
    pairs: [
      { left: "WEA", right: "wireless alert to mobile phones" },
      { left: "EAS", right: "alert distribution to radio and television" },
      { left: "alerting authority", right: "authorized body that decides and issues an alert" },
      { left: "protective action", right: "step the public is asked to take" },
    ],
    listenPrompt: "Nghe và chọn chi tiết còn thiếu trong cảnh báo.", listenSay: "A clear message names the affected location and the protective action.",
    listenOptions: ["Khu vực bị ảnh hưởng và hành động cần thực hiện.", "Lịch sử của mọi hệ thống liên lạc.", "Ý kiến cá nhân của người soạn."], listenAnswer: 0,
    listenExplain: "The sentence identifies location and action as key message details.",
    dictation: "A warning platform cannot decide every local protective action.",
    fixWrong: "Clear instructions helps people understand what to do.", fixAnswer: "Clear instructions help people understand what to do.", fixExplain: "The plural subject instructions takes help.",
    speakPrompt: "What information would you include in a short flood warning for residents?",
    speakModel: "I would name the trusted source, affected location, immediate action, time frame and a place for updates.",
    speakTip: "Nêu nguồn, địa điểm, hành động và thời hạn hoặc kênh cập nhật.",
    writePrompt: "Write a short, accessible public alert for a fictional river flood. Include location, action, timing and an update channel.",
    writeHint: "Use direct language, avoid vague danger labels and keep every instruction feasible for the affected group.",
    checkpointPrompt: "Who is responsible for the decision and wording of a local WEA in FEMA's guidance?",
    checkpointOptions: ["The authorized alerting authority", "FEMA reviewers for every message", "Every phone manufacturer", "The first resident who reads it"], checkpointAnswer: 0,
    checkpointExplain: "The guidance assigns local alert decisions and content responsibility to the authorized authority.",
    checkpointFillPrompt: "IPAWS can use mobile alerts, broadcast channels, weather-radio messages and an information ___.", checkpointFillAnswer: "feed", checkpointFillExplain: "The passage lists the IPAWS information feed among its channels.",
    boolPrompt: "A message can be delivered yet still fail to tell people what action to take.", boolAnswer: true,
    boolExplain: "The passage distinguishes technical delivery from clear, actionable content.",
    final: { kind: "order", prompt: "Arrange the essential pieces of a public alert.", answer: "Name the source, describe the event and location, state the action, give a time and update channel.", explain: "The message establishes credibility and context before giving a practical action and follow-up." },
  },
  {
    id: "c1-ocean-forecasts", passageId: "read-c1ps-ocean-forecast", title: "Reading forecast uncertainty", titleVi: "Đọc độ bất định trong dự báo",
    goal: "Phân biệt dự báo xác suất với quan sát và ghi lại mốc khởi tạo, thời hạn, độ tin cậy.",
    dialogue: [
      { speaker: "Vy", line: "This map shows a high probability several months ahead.", vi: "Bản đồ cho thấy xác suất cao trước vài tháng." },
      { speaker: "An", line: "Let's note the initialization month and the lead time first.", vi: "Trước tiên hãy ghi tháng khởi tạo và thời hạn dự báo." },
      { speaker: "Vy", line: "NOAA labels the outlook experimental and intended for research.", vi: "NOAA ghi rõ dự báo này đang thử nghiệm và dành cho nghiên cứu." },
      { speaker: "An", line: "Then we should compare it with observations after the period ends.", vi: "Vậy ta nên so sánh nó với quan sát sau khi giai đoạn đó kết thúc." },
    ],
    choicePrompt: "Why should a researcher avoid describing a probabilistic outlook as a certain event?",
    choiceOptions: ["Probability expresses likelihood, while conditions and forecast skill vary.", "The map contains only past observations.", "A high probability means every location is identical.", "NOAA's outlook is an immediate warning."], choiceAnswer: 0,
    choiceExplain: "The passage describes regional probabilities, varying confidence and experimental status.",
    fillPrompt: "The forecast's starting month is its ___.", fillAnswer: "initialization", fillExplain: "The passage asks users to record the initialization month.",
    pairs: [
      { left: "initialization", right: "the month used to start a forecast run" },
      { left: "lead time", right: "the time between the start and forecast period" },
      { left: "ensemble", right: "a combination of outputs from multiple models" },
      { left: "confidence", right: "an indication informed by regional historical skill" },
    ],
    listenPrompt: "Nghe và chọn cách diễn giải thận trọng.", listenSay: "A forecast probability indicates likelihood, not certainty at every location.",
    listenOptions: ["Xác suất dự báo chỉ mức khả năng, không chắc chắn cho mọi địa điểm.", "Màu bản đồ chứng minh sự kiện đã xảy ra.", "Mọi điểm trong vùng có cùng kết quả."], listenAnswer: 0,
    listenExplain: "The sentence distinguishes probability from certainty and local uniformity.",
    dictation: "Record the initialization date and lead time before comparing forecasts.",
    fixWrong: "The ensemble models produces a combined outlook.", fixAnswer: "The ensemble models produce a combined outlook.", fixExplain: "The plural subject models takes produce.",
    speakPrompt: "How would you explain a high-probability experimental forecast to a non-specialist?",
    speakModel: "It signals elevated likelihood, but the outlook is experimental and does not guarantee the same conditions everywhere.",
    speakTip: "Nêu xác suất, trạng thái thử nghiệm và một yếu tố cần xem như thời hạn hoặc độ tin cậy.",
    writePrompt: "Write a 100-word note explaining how a team should document and later evaluate an experimental forecast.",
    writeHint: "Include initialization, region, lead time, probability, confidence, trend setting and later observations.",
    checkpointPrompt: "Which information helps distinguish one forecast run from another?",
    checkpointOptions: ["Initialization month and lead time", "The color of a printed map", "The research team's office location", "The name of a coastline"], checkpointAnswer: 0,
    checkpointExplain: "Forecast runs depend on their initialization and time horizon.",
    checkpointFillPrompt: "The NOAA outlook is experimental and intended for ___.", checkpointFillAnswer: "research", checkpointFillExplain: "That is the status stated on NOAA's forecast page.",
    boolPrompt: "The passage treats NOAA's experimental outlook as an official public warning that guarantees impacts.", boolAnswer: false,
    boolExplain: "It says the researchers used it to frame research questions, not to issue public warnings or guarantee impacts.",
    final: { kind: "sort", prompt: "Sắp xếp cách ghi chép và đánh giá dự báo.", lines: ["Record the initialization and region.", "Note lead time, probability and confidence.", "State the trend setting and experimental status.", "Compare the outlook with later observations."], explain: "Ghi rõ thông số trước rồi đối chiếu dự báo với dữ liệu quan sát sau đó." },
  },
];

function finalActivity(topic: PublicTopic): Activity {
  if (topic.final.kind === "order") {
    return order(`${topic.id}-c4`, topic.final.prompt, topic.final.answer, topic.final.explain, "writing");
  }
  return {
    id: `${topic.id}-c4`, type: "sort", skill: "writing", prompt: topic.final.prompt,
    lines: topic.final.lines, explain: topic.final.explain,
  };
}

function makeUnit(topic: PublicTopic): Unit {
  return lesson({
    id: topic.id,
    track: "cefr",
    level: "C1",
    title: topic.title,
    titleVi: topic.titleVi,
    goal: topic.goal,
    words: sharedWords,
    readingId: topic.passageId,
    dialogue: topic.dialogue,
    activities: [
      choice(`${topic.id}-01`, topic.choicePrompt, topic.choiceOptions, topic.choiceAnswer, topic.choiceExplain, "reading"),
      fill(`${topic.id}-02`, topic.fillPrompt, [topic.fillAnswer], topic.fillExplain, "reading"),
      match(`${topic.id}-03`, "Nối thuật ngữ với mô tả phù hợp.", topic.pairs, "vocab"),
      listen(`${topic.id}-04`, topic.listenPrompt, topic.listenSay, topic.listenOptions, topic.listenAnswer, topic.listenExplain),
      dictation(`${topic.id}-05`, "Nghe và chép lại câu.", topic.dictation),
      {
        id: `${topic.id}-06`, type: "fix", skill: "grammar", prompt: "Sửa lỗi hòa hợp chủ-vị.",
        wrong: topic.fixWrong, answer: topic.fixAnswer, explain: topic.fixExplain,
      },
      speak(`${topic.id}-07`, topic.speakPrompt, topic.speakModel, topic.speakTip),
      write(`${topic.id}-08`, topic.writePrompt, 100, topic.writeHint),
    ],
    checkpoint: [
      choice(`${topic.id}-c1`, topic.checkpointPrompt, topic.checkpointOptions, topic.checkpointAnswer, topic.checkpointExplain, "reading"),
      fill(`${topic.id}-c2`, topic.checkpointFillPrompt, [topic.checkpointFillAnswer], topic.checkpointFillExplain, "vocab"),
      {
        id: `${topic.id}-c3`, type: "bool", skill: "reading", prompt: topic.boolPrompt,
        answer: topic.boolAnswer, explain: topic.boolExplain,
      },
      finalActivity(topic),
    ],
  });
}

export const c1PublicSystemsUnits: Unit[] = topics.map(makeUnit);
