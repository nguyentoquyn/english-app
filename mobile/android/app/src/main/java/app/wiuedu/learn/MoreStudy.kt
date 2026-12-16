package app.wiuedu.learn

import android.content.Context
import android.speech.SpeechRecognizer
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import org.json.JSONArray
import org.json.JSONObject
import kotlin.math.roundToInt

internal data class PlayLine(val title: String, val say: String, val vi: String)

private fun studyPrefs(activity: MainActivity) = activity.getSharedPreferences("wiuedu", Context.MODE_PRIVATE)

@Composable
internal fun MoreMenu(open: (Page) -> Unit) {
    ScreenScroll {
        Title("Khám phá")
        Line("Gia sư · Luyện tình huống"){ open(Page.Tutor) }
        Line("Từ vựng") { open(Page.Cards) }
        Line("Từ điển") { open(Page.Book) }
        Line("Thi thử") { open(Page.Exams) }
        Line("Sửa câu sai") { open(Page.Mistakes) }
        Body("Học", muted = true)
        Line("Ngữ pháp") { open(Page.GrammarList) }
        Line("Đọc") { open(Page.ReadingList) }
        Line("Bài đọc dán") { open(Page.PasteList) }
        Line("Nghe") { open(Page.ListenList) }
        Line("Viết") { open(Page.WritingList) }
        Line("IPA") { open(Page.IpaChart) }
        Body("Luyện", muted = true)
        Line("Gói luyện") { open(Page.PackList) }
        Line("Clip") { open(Page.ClipList) }
        Line("Tắm ngôn ngữ") { open(Page.Bath) }
        Line("Xếp lớp") { open(Page.Placement) }
        Body("Máy", muted = true)
        Line("Hồ sơ") { open(Page.Profile) }
        Line("Tiến bộ") { open(Page.Progress) }
        Line("Sổ từ đã lưu") { open(Page.Notebook) }
        Line("Thêm từ") { open(Page.CustomWord) }
    }
}

@Composable
internal fun ProfileScreen(activity: MainActivity, pack: CoursePack, profile: ProgressDb.Profile, bump: () -> Unit, openKey: () -> Unit) {
    val scope = rememberCoroutineScope()
    var name by remember { mutableStateOf(profile.displayName) }
    var level by remember { mutableStateOf(profile.level) }
    var minutes by remember { mutableIntStateOf(profile.dailyMinutes) }
    var words by remember { mutableIntStateOf(profile.dailyWords) }
    var tracks by remember { mutableStateOf(trackList(profile.tracksJson).toSet()) }
    var accent by remember { mutableStateOf(if (profile.accent == "uk") "uk" else "us") }
    var font by remember { mutableStateOf(if (profile.fontSize == "sm" || profile.fontSize == "lg") profile.fontSize else "md") }
    var ipa by remember { mutableStateOf(profile.showIpa) }
    var theme by remember { mutableStateOf(if (profile.theme == "dark") "dark" else "light") }
    ScreenScroll {
    Title("Hồ sơ")
    OutlinedTextField(
        value = name,
        onValueChange = { name = it.take(40) },
        modifier = Modifier.fillMaxWidth(),
        singleLine = true,
        label = { Body("Tên") },
        textStyle = MaterialTheme.typography.bodyLarge,
    )
    Body("Trình độ")
    ChipRow(listOf("A1", "A2", "B1", "B2", "C1"), level) { level = it }
    Body("Phút mỗi ngày")
    ChipRow(listOf(10, 15, 20, 30).map { it.toString() }, minutes.toString()) { minutes = it.toInt() }
    Body("Số từ mới")
    ChipRow(listOf(5, 10, 15, 20).map { it.toString() }, words.toString()) { words = it.toInt() }
    Body("Lộ trình")
    listOf(
        "foundation" to "Giao tiếp",
        "cefr" to "CEFR",
        "ielts" to "IELTS",
        "toeic" to "TOEIC",
        "pronunciation" to "Phát âm",
    ).forEach { (id, label) ->
        Tap(if (tracks.contains(id)) "✓ $label" else label, tracks.contains(id)) {
            tracks = if (tracks.contains(id)) tracks - id else tracks + id
        }
    }
    Body("Giọng đọc")
    ChipRow(listOf("us" to "Anh–Mỹ", "uk" to "Anh–Anh").map { it.second }, if (accent == "uk") "Anh–Anh" else "Anh–Mỹ") {
        accent = if (it == "Anh–Anh") "uk" else "us"
    }
    Body("Cỡ chữ")
    ChipRow(listOf("sm" to "Nhỏ", "md" to "Vừa", "lg" to "Lớn").map { it.second }, fontLabel(font)) {
        font = when (it) {
            "Nhỏ" -> "sm"
            "Lớn" -> "lg"
            else -> "md"
        }
    }
    Body("Phiên âm")
    ChipRow(listOf("Bật", "Tắt"), if (ipa) "Bật" else "Tắt") { ipa = it == "Bật" }
    Body("Nền")
    ChipRow(listOf("Sáng", "Tối"), if (theme == "dark") "Tối" else "Sáng") { theme = if (it == "Tối") "dark" else "light" }
    Tap("Lưu hồ sơ", true) {
        scope.launch {
            DbIo.await {
                val next = ProgressDb.Profile()
                next.displayName = name
                next.level = level
                next.dailyMinutes = minutes
                next.dailyWords = words
                next.accent = accent
                next.fontSize = font
                next.showIpa = ipa
                next.theme = theme
                next.startUnitId = if (level == profile.level) profile.startUnitId else pack.startUnit(level)
                val chosen = JSONArray()
                for (id in listOf("foundation", "cefr", "ielts", "toeic", "pronunciation")) {
                    if (tracks.contains(id)) chosen.put(id)
                }
                if (chosen.length() == 0) chosen.put("foundation")
                next.tracksJson = chosen.toString()
                activity.store().saveProfile(next)
            }
            bump()
        }
    }
    Line("Key ID") { openKey() }
    Quiet("Đổi cửa") { activity.openChooser() }
    }
}

@Composable
internal fun ChipRow(labels: List<String>, selected: String, onPick: (String) -> Unit) {
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
        labels.forEach { label ->
            Tap(label, label == selected, fill = false, modifier = Modifier.weight(1f)) { onPick(label) }
        }
    }
}

private fun fontLabel(font: String) = when (font) {
    "sm" -> "Nhỏ"
    "lg" -> "Lớn"
    "md" -> "Vừa"
    else -> "Vừa"
}

@Composable
internal fun MistakeScreen(activity: MainActivity, pack: CoursePack, accent: String, bump: () -> Unit, limit:Int=Int.MAX_VALUE) {
    val scope = rememberCoroutineScope()
    var rows by remember { mutableStateOf<List<ProgressDb.MistakeRow>?>(null) }
    var items by remember { mutableStateOf<List<JSONObject>?>(null) }
    var summary by remember { mutableStateOf<List<String>?>(null) }
    var started by remember { mutableStateOf(false) }
    LaunchedEffect(Unit) {
        val loaded = DbIo.await {
            val open = activity.store().openMistakes().take(limit)
            open to pack.activities(open.map { it.itemKey })
        }
        rows = loaded.first
        items = loaded.second
    }
    val mistakes = rows
    val questions = items
    if (mistakes == null || questions == null) {
        ScreenScroll {
            Title("Ôn lỗi")
            Body("Đang mở sổ lỗi…", muted = true)
        }
        return
    }
    if (mistakes.isEmpty()) {
        ScreenScroll {
            Title("Ôn lỗi")
            Body("Chưa có câu nào đang chờ sửa.")
        }
        return
    }
    val done = summary
    if (done != null) {
        ScreenScroll {
            Title("Ôn lỗi")
            done.forEach { Body(it) }
        }
        return
    }
    val known = questions.map { it.optString("id") }.toSet()
    val orphans = mistakes.filter { !known.contains(it.itemKey) }
    if (questions.isNotEmpty() && orphans.isEmpty()) {
        QuestionRun(activity, "Ôn lỗi", questions, null, accent) { answers ->
            scope.launch {
                val lines = DbIo.await { gradeSession(activity.store(), questions, answers, null).lines }
                bump()
                summary = lines
            }
        }
        return
    }
    if (started && questions.isNotEmpty()) {
        QuestionRun(activity, "Ôn lỗi", questions, null, accent) { answers ->
            scope.launch {
                val lines = DbIo.await { gradeSession(activity.store(), questions, answers, null).lines }
                bump()
                summary = lines
            }
        }
        return
    }
    ScreenScroll {
        Title("Ôn lỗi")
        orphans.forEach { row ->
            Body(row.prompt)
            Quiet("Đã hiểu") {
                scope.launch {
                    DbIo.await { activity.store().resolveMistake(row.itemKey) }
                    bump()
                    rows = mistakes.filter { it.itemKey != row.itemKey }
                }
            }
        }
        if (questions.isNotEmpty()) Tap("Làm câu hỏi", true) { started = true }
    }
}

@Composable
internal fun PlacementScreen(activity: MainActivity, pack: CoursePack, accent: String, bump: () -> Unit, holdResult: Boolean = false) {
    val scope = rememberCoroutineScope()
    var items by remember { mutableStateOf<List<JSONObject>?>(null) }
    var summary by remember { mutableStateOf<String?>(null) }
    LaunchedEffect(Unit) {
        items = DbIo.await { pack.activities(pack.placementIds()) }
    }
    val questions = items
    if (questions == null) {
        ScreenScroll {
            Title("Xếp lớp")
            Body("Đang mở câu…", muted = true)
        }
        return
    }
    val done = summary
    if (done != null) {
        ScreenScroll {
            Title("Xếp lớp")
            Body(done)
            if (holdResult) Tap("Vào hôm nay", true) { bump() }
        }
        return
    }
    Column(Modifier.fillMaxSize()) {
        Column(Modifier.padding(start = 16.dp, end = 16.dp, top = 16.dp)) {
            Body("24 câu. Kết quả chọn mức và bài gợi ý. Bài đã qua vẫn giữ.", muted = true)
        }
        Box(Modifier.weight(1f).fillMaxWidth()) {
            QuestionRun(activity, "Xếp lớp", questions, null, accent) { answers ->
                scope.launch {
                    val text = DbIo.await {
                        val graded = gradeSession(activity.store(), questions, answers, null)
                        val level = levelFromScore(graded.correct)
                        val start = pack.startUnit(level)
                        activity.store().savePlacement(level, start, graded.correct)
                        val title = pack.lesson(start)?.titleVi ?: start
                        "Đúng ${graded.correct}/24. Mức $level. Gợi ý bắt đầu ở $title. Bài đã qua vẫn giữ."
                    }
                    if (!holdResult) bump()
                    summary = text
                }
            }
        }
    }
}

@Composable
internal fun GrammarList(pack: CoursePack, open: (Page) -> Unit) {
    var rows by remember { mutableStateOf<List<CoursePack.GrammarHead>?>(null) }
    var chip by remember { mutableStateOf("Tất cả") }
    LaunchedEffect(Unit) { rows = DbIo.await { pack.grammars() } }
    val list = rows
    if (list == null) {
        ScreenScroll {
            Title("Ngữ pháp")
            Body("Đang mở…", muted = true)
        }
        return
    }
    val shown = list.filter { levelChosen(it.level, chip) }
    LazyColumn(
        Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(4.dp),
    ) {
        item {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Title("Ngữ pháp")
                LevelChips(chip) { chip = it }
            }
        }
        if (shown.isEmpty()) item { Body("Không có bài ở mức này.", muted = true) }
        else items(shown, key = { it.slug }) { row ->
            Line("${row.level} · ${row.titleVi}") { open(Page.GrammarRun(row.slug)) }
        }
    }
}

@Composable
internal fun GrammarScreen(activity: MainActivity, pack: CoursePack, slug: String, accent: String, bump: () -> Unit) {
    val scope = rememberCoroutineScope()
    var article by remember { mutableStateOf<CoursePack.GrammarDetail?>(null) }
    var missing by remember { mutableStateOf(false) }
    var items by remember { mutableStateOf<List<JSONObject>?>(null) }
    var summary by remember { mutableStateOf<List<String>?>(null) }
    LaunchedEffect(slug) {
        val loaded = DbIo.await { pack.grammar(slug) }
        if (loaded == null) missing = true else article = loaded
    }
    if (missing) {
        ScreenScroll { Body("Không thấy bài này.") }
        return
    }
    val row = article
    if (row == null) {
        ScreenScroll { Body("Đang mở bài…", muted = true) }
        return
    }
    val done = summary
    if (done != null) {
        ScreenScroll {
            Title(row.titleVi)
            done.forEach { Body(it) }
        }
        return
    }
    val questions = items
    if (questions != null) {
        QuestionRun(activity, row.titleVi, questions, null, accent) { answers ->
            scope.launch {
                val lines = DbIo.await { gradeSession(activity.store(), questions, answers, null).lines }
                bump()
                summary = lines
            }
        }
        return
    }
    ScreenScroll {
        Title(row.titleVi)
        Body("${row.titleEn} · ${row.level}", muted = true)
        Body(row.summary)
        if (row.formula.isNotEmpty()) {
            FoamBlock {
                Body("Công thức")
                Body(row.formula)
            }
        }
        if (row.signals.isNotEmpty()) Body("Tín hiệu: ${row.signals.joinToString(", ")}", muted = true)
        row.paragraphs.forEach { Body(it) }
        row.examples.forEach { (en, vi) ->
            FoamBlock {
                Body(en)
                Body(vi, muted = true)
            }
        }
        Body("Lỗi hay gặp: ${row.wrong} → ${row.right}. ${row.why}")
        if (row.exerciseIds.isEmpty()) Body("Bài này chưa có câu luyện.", muted = true)
        else Tap("Làm bài tập", true) {
            scope.launch { items = DbIo.await { pack.activities(row.exerciseIds) } }
        }
    }
}

@Composable
internal fun ReadingList(pack: CoursePack, open: (Page) -> Unit) {
    var rows by remember { mutableStateOf<List<CoursePack.PassageHead>?>(null) }
    var chip by remember { mutableStateOf("Tất cả") }
    LaunchedEffect(Unit) { rows = DbIo.await { pack.passages() } }
    val list = rows
    if (list == null) {
        ScreenScroll {
            Title("Đọc")
            Body("Đang mở…", muted = true)
        }
        return
    }
    val shown = list.filter { levelChosen(it.level, chip) }
    LazyColumn(
        Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(4.dp),
    ) {
        item {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Title("Đọc")
                LevelChips(chip) { chip = it }
            }
        }
        if (shown.isEmpty()) item { Body("Không có bài ở mức này.", muted = true) }
        else items(shown, key = { it.id }) { row ->
            Line("${row.level} · ${row.titleVi}") { open(Page.ReadingRun(row.id)) }
        }
    }
}

@Composable
internal fun ReadingScreen(activity: MainActivity, pack: CoursePack, id: String, accent: String) {
    val scope = rememberCoroutineScope()
    var passage by remember { mutableStateOf<CoursePack.PassageDetail?>(null) }
    var missing by remember { mutableStateOf(false) }
    var gloss by remember { mutableStateOf<CoursePack.Face?>(null) }
    var missingWord by remember { mutableStateOf(false) }
    var pace by remember { mutableStateOf<String?>(null) }
    var readSeconds by remember { mutableStateOf(0L) }
    var questions by remember { mutableStateOf<List<JSONObject>?>(null) }
    var summary by remember { mutableStateOf<List<String>?>(null) }
    val started = remember { android.os.SystemClock.elapsedRealtime() }
    LaunchedEffect(id) {
        val loaded = DbIo.await { pack.passage(id) }
        if (loaded == null) missing = true else passage = loaded
    }
    if (missing) {
        ScreenScroll { Body("Không thấy bài đọc.") }
        return
    }
    val row = passage
    if (row == null) {
        ScreenScroll { Body("Đang mở bài…", muted = true) }
        return
    }
    val done = summary
    if (done != null) {
        ScreenScroll {
            Title(row.titleVi)
            val saved = pace
            if (saved != null) Body(saved)
            done.forEach { Body(it) }
        }
        return
    }
    val quiz = questions
    if (quiz != null) {
        QuestionRun(activity, row.titleVi, quiz, null, accent) { answers ->
            scope.launch {
                val seconds = if (readSeconds > 0) readSeconds else {
                    ((android.os.SystemClock.elapsedRealtime() - started) / 1000L).coerceAtLeast(1)
                }
                val count = tokens(row.text).size
                val wpm = ((count * 60.0) / seconds).roundToInt()
                summary = DbIo.await {
                    activity.store().saveReading(row.id, wpm)
                    gradeSession(activity.store(), quiz, answers, null).lines
                }
                pace = "$wpm từ mỗi phút"
            }
        }
        return
    }
    val face = gloss
    ScreenScroll {
        Title(row.titleVi)
        Body("${row.title} · ${row.level}", muted = true)
        FoamBlock {
            TappableText(row.text) { word ->
                scope.launch {
                    val found = DbIo.await { pack.wordByText(word) }
                    gloss = found
                    missingWord = found == null
                }
            }
        }
        if (face != null) {
            WordBlock(face) { scope.launch { DbIo.await { activity.store().saveNotebook(noteOf(face)) } } }
        } else if (missingWord) {
            Body("Sổ không có từ này.", muted = true)
        }
        if (row.questionIds.isNotEmpty()) {
            Tap("Làm câu hỏi", false) {
                readSeconds = ((android.os.SystemClock.elapsedRealtime() - started) / 1000L).coerceAtLeast(1)
                scope.launch { questions = DbIo.await { pack.activities(row.questionIds) } }
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun TappableText(text: String, onWord: (String) -> Unit) {
    val parts = remember(text) { Regex("[A-Za-z][A-Za-z']*|[^A-Za-z]+").findAll(text).map { it.value }.toList() }
    val size = (18 * LocalLook.current.scale).sp
    FlowRow(modifier = Modifier.fillMaxWidth()) {
        parts.forEach { part ->
            val letter = part.firstOrNull()?.isLetter() == true
            Text(
                part,
                modifier = if (letter) Modifier.clickable { onWord(part) } else Modifier,
                fontFamily = ReadFont,
                fontSize = size,
                color = MaterialTheme.colorScheme.onBackground,
            )
        }
    }
}

@Composable
internal fun ListenList(pack: CoursePack, open: (Page) -> Unit) {
    var rows by remember { mutableStateOf<List<CoursePack.ListenHead>?>(null) }
    var chip by remember { mutableStateOf("Tất cả") }
    LaunchedEffect(Unit) { rows = DbIo.await { pack.listenHeads() } }
    val list = rows
    if (list == null) {
        ScreenScroll {
            Title("Nghe")
            Body("Đang mở…", muted = true)
        }
        return
    }
    val shown = list.filter { levelChosen(it.level, chip) }
    LazyColumn(
        Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(4.dp),
    ) {
        item {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Title("Nghe")
                Body("Giọng là máy đọc, chưa có file thu sẵn.", muted = true)
                LevelChips(chip) { chip = it }
            }
        }
        if (shown.isEmpty()) item { Body("Không có bài ở mức này.", muted = true) }
        else items(shown, key = { it.id }) { row ->
            Line("${row.level} · ${row.titleVi}") { open(Page.ListenRun(row.id)) }
        }
    }
}

@Composable
internal fun ListenScreen(activity: MainActivity, pack: CoursePack, id: String, accent: String) {
    val scope = rememberCoroutineScope()
    val prefs = remember { studyPrefs(activity) }
    var lines by remember { mutableStateOf<List<PlayLine>?>(null) }
    var index by remember { mutableIntStateOf(0) }
    var rate by remember { mutableStateOf(1f) }
    var markA by remember { mutableIntStateOf(0) }
    var markB by remember { mutableIntStateOf(0) }
    var looping by remember { mutableStateOf(false) }
    val savedLine = remember(id) { prefs.getInt("listen:$id", 0) }
    var offerResume by remember(id) { mutableStateOf(savedLine > 0) }
    fun park(next: Int) {
        index = next
        prefs.edit().putInt("listen:$id", next).apply()
    }
    DisposableEffect(id) {
        onDispose { activity.stopSpeech() }
    }
    LaunchedEffect(id) {
        lines = DbIo.await {
            val dialogue = pack.dialogue(id).map { PlayLine(it.speaker, it.line, it.vi) }
            val says = pack.activities(pack.listenIds(id)).map { row ->
                PlayLine("Nghe", row.optString("say"), row.optString("prompt"))
            }
            dialogue + says.filter { it.say.isNotEmpty() }
        }
    }
    val playlist = lines
    if (playlist == null) {
        ScreenScroll {
            Title("Nghe")
            Body("Đang mở hội thoại…", muted = true)
        }
        return
    }
    if (playlist.isEmpty()) {
        ScreenScroll {
            Title("Nghe")
            Body("Bài này chưa có câu để nghe.")
        }
        return
    }
    var audioPack by remember(id){mutableStateOf(false)}
    if(audioPack){
        androidx.activity.compose.BackHandler {audioPack=false}
        AudioPack(activity,playlist){audioPack=false}
        return
    }
    var lab by remember(id){ mutableStateOf(false) }
    val conversation=playlist.filter { it.title!="Nghe" }.ifEmpty { playlist }
    if(lab){
        SkillsLab(activity,conversation,id,accent){lab=false}
        return
    }
    val current = playlist[index.coerceIn(0, playlist.lastIndex)]
    Column(
        Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        Quiet("Âm thanh ngoại tuyến") {looping=false;activity.stopSpeech();audioPack=true}
        Line("Luyện 4 kỹ năng · Nhập vai") {
            looping=false
            activity.stopSpeech()
            lab=true
        }
        if (offerResume && savedLine in 1..playlist.lastIndex) {
            Tap("Nghe tiếp", true) {
                val at = savedLine.coerceIn(0, playlist.lastIndex)
                offerResume = false
                park(at)
                looping = false
                scope.launch { speakAndWait(activity, playlist[at].say, accent, rate, false) }
            }
        }
        Body("Tốc độ")
        ChipRow(listOf("0.5", "0.75", "1", "1.25", "1.5"), rate.toString().trimEnd('0').trimEnd('.').ifEmpty { "1" }) {
            rate = it.toFloat()
            looping = false
        }
        LazyColumn(Modifier.weight(1f).fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(4.dp)) {
            items(playlist.size) { lineIndex ->
                val line = playlist[lineIndex]
                val mark = when {
                    lineIndex == index -> "● "
                    lineIndex == markA -> "A "
                    lineIndex == markB -> "B "
                    else -> ""
                }
                Column {
                    Line("$mark${line.title}: ${line.say}") {
                        offerResume = false
                        looping = false
                        park(lineIndex)
                    }
                    if (line.vi.isNotEmpty()) Body(line.vi, muted = true)
                }
            }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Tap("Nghe câu", true, fill = false, modifier = Modifier.weight(1f)) {
                offerResume = false
                looping = false
                park(index)
                scope.launch { speakAndWait(activity, current.say, accent, rate, false) }
            }
            Tap("Đặt A", false, fill = false, modifier = Modifier.weight(1f)) { markA = index }
            Tap("Đặt B", false, fill = false, modifier = Modifier.weight(1f)) { markB = index }
        }
        Tap(if (looping) "Dừng lặp" else "Lặp A–B", looping) { looping = !looping }
    }
    LaunchedEffect(looping, rate, markA, markB, playlist) {
        if (!looping || playlist.isEmpty()) return@LaunchedEffect
        var cursor = markA.coerceIn(0, playlist.lastIndex)
        val end = maxOf(cursor, markB.coerceIn(0, playlist.lastIndex))
        while (true) {
            park(cursor)
            speakAndWait(activity, playlist[cursor].say, accent, rate, false)
            cursor = if (cursor >= end) markA.coerceIn(0, playlist.lastIndex) else cursor + 1
        }
    }
}

@Composable
internal fun ProgressScreen(activity: MainActivity, pack: CoursePack) {
    data class Snap(
        val streak: Int,
        val secondsToday: Int,
        val goal: Int,
        val reviewed: Int,
        val days: List<ProgressDb.DayBar>,
        val units: List<Pair<String, Int>>,
        val mocks: List<ProgressDb.MockRow>,
        val earned: Set<String>,
    )
    var snap by remember { mutableStateOf<Snap?>(null) }
    LaunchedEffect(Unit) {
        snap = DbIo.await {
            activity.store().catchUpBadges()
            val profile = activity.store().readProfile()
            val units = activity.store().unitScores().take(8).map { score ->
                val title = pack.lesson(score.unitId)?.titleVi ?: score.unitId
                val mark = if (score.passed) "đạt" else "chưa đạt"
                "$title · ${score.score}% · $mark" to score.score
            }
            Snap(
                activity.store().liveStreak(),
                profile.secondsToday,
                profile.dailyMinutes,
                activity.store().reviewedToday(),
                activity.store().lastDays(14),
                units,
                activity.store().recentMocks(),
                activity.store().earnedBadgeIds().toSet(),
            )
        }
    }
    val data = snap
    if (data == null) {
        ScreenScroll {
            Title("Tiến bộ")
            Body("Đang mở…", muted = true)
        }
        return
    }
    val minutes = (data.secondsToday / 60.0).roundToInt()
    ScreenScroll {
        Title("Tiến bộ")
        Body("Chuỗi ${data.streak} ngày.")
        Body("$minutes / ${data.goal} phút hôm nay. ${data.reviewed} từ đã ôn.")
        DayChart(data.days)
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
            data.days.forEach { bar ->
                Body(bar.day.takeLast(2), muted = true)
            }
        }
        if (data.units.isEmpty()) Body("Chưa có điểm bài.", muted = true)
        data.units.forEach { (label, _) -> Body(label) }
        data.mocks.forEach { mock -> Body("${mock.title}: ${mock.correct}/${mock.total} · ${mock.score}%", muted = true) }
        Title("Huy hiệu", 22)
        LocalRules.BADGES.forEach { badge ->
            val earned = data.earned.contains(badge.id)
            Body(if (earned) "${badge.name} · đã có" else badge.name, muted = !earned)
            Body(badge.desc, muted = true)
        }
    }
}

@Composable
private fun DayChart(days: List<ProgressDb.DayBar>) {
    val max = (days.maxOfOrNull { it.seconds } ?: 0).coerceAtLeast(60)
    Canvas(Modifier.fillMaxWidth().height(140.dp)) {
        if (days.isEmpty()) return@Canvas
        val gap = 4.dp.toPx()
        val bar = (size.width - gap * (days.size - 1)) / days.size
        days.forEachIndexed { index, day ->
            val h = (day.seconds / max.toFloat()) * size.height
            drawRect(
                color = Teal,
                topLeft = Offset(index * (bar + gap), size.height - h),
                size = Size(bar, h.coerceAtLeast(2f)),
            )
        }
    }
}

@Composable
internal fun NotebookScreen(activity: MainActivity, pack: CoursePack, openPage: (Page) -> Unit) {
    var rows by remember { mutableStateOf<List<CoursePack.Face>?>(null) }
    var index by remember { mutableIntStateOf(0) }
    var open by remember { mutableStateOf(false) }
    LaunchedEffect(Unit) {
        rows = DbIo.await {
            activity.store().notebook().map { row ->
                pack.word(row.wordKey) ?: CoursePack.Face(row.wordKey, row.word, row.ipa, row.pos, row.vi, row.example, "")
            }
        }
    }
    val list = rows
    if (list == null) {
        ScreenScroll {
            Title("Sổ từ đã lưu")
            Body("Đang mở…", muted = true)
        }
        return
    }
    if (list.isEmpty()) {
        ScreenScroll {
            Title("Sổ từ đã lưu")
            Body("Chưa lưu từ nào trong sổ máy.")
            Line("Thêm từ của bạn") { openPage(Page.CustomWord) }
        }
        return
    }
    val face = list[index.coerceIn(0, list.lastIndex)]
    Column(
        Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        Title("Sổ từ đã lưu")
        Line("Thêm từ của bạn") { openPage(Page.CustomWord) }
        Body("${index + 1}/${list.size}", muted = true)
        Box(Modifier.weight(1f).fillMaxWidth(), contentAlignment = Alignment.Center) {
            if (!open) Title(face.word, 32) else WordBlock(face)
        }
        if (!open) Tap("Xem nghĩa", true) { open = true }
        else Tap("Tiếp", true) {
            open = false
            index = (index + 1) % list.size
        }
    }
}

@Composable
internal fun WritingList(pack: CoursePack, open: (Page) -> Unit) {
    var rows by remember { mutableStateOf<List<CoursePack.PromptRow>?>(null) }
    LaunchedEffect(Unit) { rows = DbIo.await { pack.prompts() } }
    val list = rows
    if (list == null) {
        ScreenScroll {
            Title("Viết")
            Body("Đang mở đề…", muted = true)
        }
        return
    }
    ScreenScroll {
        Title("Viết")
        Body("Đếm từ và từ khóa trên máy. Không có nhận xét tự động.", muted = true)
        list.forEach { row ->
            Line("${row.level} · ${row.titleVi}") { open(Page.WritingRun(row.id)) }
        }
    }
}

@Composable
internal fun WritingScreen(activity: MainActivity, pack: CoursePack, id: String) {
    val scope = rememberCoroutineScope()
    var prompt by remember { mutableStateOf<CoursePack.PromptRow?>(null) }
    var body by remember { mutableStateOf("") }
    var note by remember { mutableStateOf("") }
    var model by remember { mutableStateOf<String?>(null) }
    LaunchedEffect(id) { prompt = DbIo.await { pack.prompt(id) } }
    val row = prompt
    if (row == null) {
        ScreenScroll { Body("Đang mở đề…", muted = true) }
        return
    }
    val shown = model
    if (shown != null) {
        ScreenScroll {
            Title(row.titleVi)
            KeywordMarks(row.keywords, body)
            Body("Bài mẫu")
            Body(shown)
        }
        return
    }
    Column(Modifier.fillMaxSize().imePadding()) {
        Column(
            Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            Title(row.titleVi)
            Body("${row.kind} · ${row.level}", muted = true)
            Body(row.prompt)
            Body(row.hint, muted = true)
            OutlinedTextField(
                value = body,
                onValueChange = { body = it },
                modifier = Modifier.fillMaxWidth(),
                minLines = 6,
                textStyle = MaterialTheme.typography.bodyLarge,
            )
            Body("${tokens(body).size} từ. Cần ít nhất ${row.minWords}.", muted = true)
            if (note.isNotEmpty()) Body(note)
        }
        Column(
            Modifier.padding(horizontal = 16.dp, vertical = 8.dp),
            verticalArrangement = Arrangement.spacedBy(4.dp),
        ) {
            KeywordMarks(row.keywords, body)
            Tap("Nộp", true) {
                val count = tokens(body).size
                if (count < row.minWords) {
                    note = "Cần ít nhất ${row.minWords} từ. Đang có $count."
                    return@Tap
                }
                val hit = row.keywords.filter { norm(body).contains(norm(it)) }
                note = if (hit.size == row.keywords.size) "Đủ từ khóa." else "Thiếu từ khóa."
                scope.launch {
                    DbIo.await { activity.store().saveWriting(row.id, body, count, hit.size) }
                    model = row.model
                }
            }
        }
    }
}

@Composable
private fun KeywordMarks(keywords: List<String>, body: String) {
    val folded = norm(body)
    keywords.forEach { keyword ->
        val hit = folded.contains(norm(keyword))
        Body(if (hit) "$keyword · đã gõ" else "$keyword · còn thiếu", muted = !hit)
    }
}

@Composable
internal fun IpaScreen(activity: MainActivity, pack: CoursePack, accent: String) {
    var rows by remember { mutableStateOf<List<CoursePack.IpaRow>?>(null) }
    var picked by remember { mutableStateOf<CoursePack.IpaRow?>(null) }
    var fallback by remember { mutableStateOf(!SpeechRecognizer.isRecognitionAvailable(activity)) }
    var heard by remember { mutableStateOf("") }
    LaunchedEffect(Unit) { rows = DbIo.await { pack.ipa() } }
    val list = rows
    if (list == null) {
        ScreenScroll {
            Title("IPA")
            Body("Đang mở bảng…", muted = true)
        }
        return
    }
    val current = picked
    ScreenScroll {
        Title("IPA")
        if (current != null) {
            Body("${current.symbol} · ${current.example}")
            Body(current.vi, muted = true)
            Quiet("Nghe ví dụ") {
                LocalHost.readyListener = { activity.playSpeech() }
                activity.prepareSpeech(current.example, accent, 1f, false)
            }
            if (!fallback) {
                Quiet("Nhắc lại") {
                    LocalHost.heardListener = { heard = it }
                    LocalHost.failedListener = { message ->
                        if (message == "no-recognizer" || message == "retry") fallback = true
                    }
                    activity.startListen()
                }
            }
            if (fallback) {
                Body("Câu mẫu: ${current.example}")
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    Tap("Đã đọc", true, fill = false, modifier = Modifier.weight(1f)) { heard = current.example }
                    Tap("Đọc lại", false, fill = false, modifier = Modifier.weight(1f)) { heard = "" }
                }
            }
            if (heard.isNotEmpty()) Body(heard, muted = true)
        }
        for (group in listOf("vowel" to "Nguyên âm", "consonant" to "Phụ âm")) {
            Body(group.second)
            list.filter { it.group == group.first }.forEach { row ->
                Line("${row.symbol}  ${row.example}") { picked = row }
            }
        }
    }
}

@Composable
internal fun BathScreen(activity: MainActivity, pack: CoursePack, accent: String) {
    val prefs = remember { studyPrefs(activity) }
    var playing by remember { mutableStateOf(false) }
    var fromResume by remember { mutableStateOf(false) }
    var resumeAt by remember { mutableIntStateOf(prefs.getInt("bath:index", 0)) }
    var line by remember { mutableStateOf("Bấm bắt đầu. Câu tiếng Anh, nghỉ khoảng 3 giây, rồi câu tiếng Việt.") }
    DisposableEffect(Unit) {
        val previous = LocalHost.stopListener
        LocalHost.stopListener = { playing = false }
        onDispose {
            LocalHost.stopListener = previous
            activity.stopSpeech()
        }
    }
    ScreenScroll {
        Title("Tắm ngôn ngữ")
        Body("Phát trong app. Ra khỏi màn hình thì ngắt. Không chạy nền.")
        Body(line)
        if (playing) {
            Tap("Dừng", true) { playing = false }
        } else {
            if (resumeAt > 0) {
                Tap("Nghe tiếp", true) {
                    fromResume = true
                    playing = true
                }
            }
            Tap("Bắt đầu", resumeAt == 0) {
                fromResume = false
                playing = true
            }
        }
    }
    LaunchedEffect(playing) {
        if (!playing) return@LaunchedEffect
        val lines = DbIo.await { pack.bathLines() }
        if (lines.isEmpty()) {
            line = "Chưa có câu cho phần này."
            playing = false
            return@LaunchedEffect
        }
        val begin = if (fromResume) resumeAt.coerceIn(0, lines.lastIndex) else 0
        for (cursor in begin until lines.size) {
            resumeAt = cursor
            prefs.edit().putInt("bath:index", cursor).apply()
            val row = lines[cursor]
            line = row.line
            speakAndWait(activity, row.line, accent, 1f, false)
            delay(3000)
            line = row.vi
            speakAndWait(activity, row.vi, accent, 1f, true)
            delay(3000)
        }
        resumeAt = 0
        prefs.edit().putInt("bath:index", 0).apply()
        line = "Hết đoạn này."
        playing = false
    }
}

@Composable
internal fun PackList(pack: CoursePack, open: (Page) -> Unit) {
    var rows by remember { mutableStateOf<List<CoursePack.PackRow>?>(null) }
    LaunchedEffect(Unit) { rows = DbIo.await { pack.packs() } }
    val list = rows
    if (list == null) {
        ScreenScroll {
            Title("Gói luyện")
            Body("Đang mở…", muted = true)
        }
        return
    }
    ScreenScroll {
        Title("Gói luyện")
        Body("Đây là bài ôn của Wiuedu, không phải đề chính thức.")
        list.forEach { row ->
            Body(row.note, muted = true)
            Line(row.title) { open(Page.PackRun(row.id)) }
        }
    }
}

@Composable
internal fun PackScreen(activity: MainActivity, pack: CoursePack, id: String, accent: String, bump: () -> Unit) {
    val scope = rememberCoroutineScope()
    var row by remember { mutableStateOf<CoursePack.PackRow?>(null) }
    var items by remember { mutableStateOf<List<JSONObject>?>(null) }
    var summary by remember { mutableStateOf<List<String>?>(null) }
    LaunchedEffect(id) {
        val loaded = DbIo.await {
            val head = pack.pack(id) ?: return@await null
            head to pack.activities(head.activityIds)
        }
        if (loaded != null) {
            row = loaded.first
            items = loaded.second
        }
    }
    val head = row
    val questions = items
    if (head == null || questions == null) {
        ScreenScroll { Body("Đang mở gói…", muted = true) }
        return
    }
    val done = summary
    if (done != null) {
        ScreenScroll {
            Title(head.title)
            done.forEach { Body(it) }
        }
        return
    }
    Column(Modifier.fillMaxSize()) {
        Column(Modifier.padding(start = 16.dp, end = 16.dp, top = 16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Body("Đây là bài ôn của Wiuedu, không phải đề chính thức.")
            Body(head.note, muted = true)
        }
        Box(Modifier.weight(1f).fillMaxWidth()) {
            QuestionRun(activity, head.title, questions, null, accent) { answers ->
                scope.launch {
                    summary = DbIo.await { gradeSession(activity.store(), questions, answers, null).lines }
                    bump()
                }
            }
        }
    }
}

@Composable
internal fun ClipList(pack: CoursePack, open: (Page) -> Unit) {
    var rows by remember { mutableStateOf<List<CoursePack.ClipHead>?>(null) }
    var chip by remember { mutableStateOf("Tất cả") }
    LaunchedEffect(Unit) { rows = DbIo.await { pack.clips() } }
    val list = rows
    if (list == null) {
        ScreenScroll {
            Title("Clip song ngữ")
            Body("Đang mở…", muted = true)
        }
        return
    }
    val shown = list.filter { levelChosen(it.level, chip) }
    LazyColumn(
        Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(4.dp),
    ) {
        item {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Title("Clip song ngữ")
                Body("Từng câu Anh và Việt, nghe bằng giọng máy. Không nhúng YouTube.", muted = true)
                LevelChips(chip) { chip = it }
            }
        }
        if (shown.isEmpty()) item { Body("Không có bài ở mức này.", muted = true) }
        else items(shown, key = { it.id }) { row ->
            Line("${row.level} · ${row.titleVi}") { open(Page.ClipRun(row.id)) }
        }
    }
}

@Composable
internal fun ClipScreen(activity: MainActivity, pack: CoursePack, id: String, accent: String) {
    val scope = rememberCoroutineScope()
    var cues by remember { mutableStateOf<List<CoursePack.ClipCue>?>(null) }
    var gloss by remember { mutableStateOf<CoursePack.Face?>(null) }
    LaunchedEffect(id) { cues = DbIo.await { pack.cues(id) } }
    val lines = cues
    if (lines == null) {
        ScreenScroll { Body("Đang mở câu…", muted = true) }
        return
    }
    val face = gloss
    LazyColumn(
        Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        item { Title("Clip") }
        items(lines.size) { index ->
            val cue = lines[index]
            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                TappableText(cue.en) { word ->
                    scope.launch { gloss = DbIo.await { pack.wordByText(word) } }
                }
                Body(cue.vi, muted = true)
                Line("Nghe") {
                    LocalHost.readyListener = { activity.playSpeech() }
                    activity.prepareSpeech(cue.en, accent, 1f, false)
                }
            }
        }
        if (face != null) {
            item {
                WordBlock(face) { scope.launch { DbIo.await { activity.store().saveNotebook(noteOf(face)) } } }
            }
        }
    }
}
