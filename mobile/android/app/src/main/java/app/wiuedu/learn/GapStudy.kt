package app.wiuedu.learn

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.launch
import org.json.JSONArray
import org.json.JSONObject

private val trackChoices = listOf(
    "foundation" to "Giao tiếp",
    "cefr" to "CEFR",
    "ielts" to "IELTS",
    "toeic" to "TOEIC",
    "pronunciation" to "Phát âm",
)

private enum class ReviewPhase {
    Due,
    Mistakes,
    Fresh,
    Done,
}

private data class ReviewPlan(
    val due: List<Pair<ProgressDb.CardRow?, CoursePack.Face>>,
    val mistakes: List<JSONObject>,
    val fresh: List<Pair<ProgressDb.CardRow?, CoursePack.Face>>,
)

@Composable
internal fun WelcomeScreen(activity: MainActivity, pack: CoursePack, profile: ProgressDb.Profile, bump: () -> Unit) {
    var step by remember { mutableStateOf("form") }
    BackHandler(step == "place") { step = "form" }
    if (step == "place") {
        PlacementScreen(activity, pack, profile.accent, bump, holdResult = true)
        return
    }
    var name by remember { mutableStateOf(if (profile.displayName == "Bạn") "" else profile.displayName) }
    var minutes by remember { mutableIntStateOf(if (profile.dailyMinutes in listOf(5, 10, 15, 30)) profile.dailyMinutes else 15) }
    var tracks by remember { mutableStateOf(trackList(profile.tracksJson).toSet()) }
    var note by remember { mutableStateOf("") }
    val scope = rememberCoroutineScope()
    ScreenScroll {
        Title("Bắt đầu")
        Body("Chọn tên, số phút và một hướng. Bước sau là bài xếp lớp. Bài đã qua vẫn giữ.")
        OutlinedTextField(
            value = name,
            onValueChange = { name = it.take(40) },
            modifier = Modifier.fillMaxWidth(),
            singleLine = true,
            label = { Text("Tên hiển thị") },
            textStyle = MaterialTheme.typography.bodyLarge,
        )
        Body("Phút mỗi ngày")
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            listOf(5, 10, 15, 30).forEach { item ->
                Tap(item.toString(), item == minutes, fill = false, modifier = Modifier.weight(1f)) { minutes = item }
            }
        }
        Body("Hướng học")
        Body("Một hướng là đủ.", muted = true)
        trackChoices.forEach { (id, label) ->
            val on = tracks.contains(id)
            PickLine(if (on) "✓ $label" else label) {
                tracks = if (on) tracks - id else tracks + id
            }
        }
        if (note.isNotEmpty()) Body(note)
        Tap("Làm bài xếp lớp", true) {
            if (tracks.isEmpty()) {
                note = "Chọn ít nhất một hướng."
                return@Tap
            }
            scope.launch {
                DbIo.await {
                    val next = activity.store().readProfile()
                    next.displayName = name
                    next.dailyMinutes = minutes
                    val chosen = JSONArray()
                    for (id in listOf("foundation", "cefr", "ielts", "toeic", "pronunciation")) {
                        if (tracks.contains(id)) chosen.put(id)
                    }
                    next.tracksJson = chosen.toString()
                    activity.store().saveProfile(next)
                }
                step = "place"
            }
        }
    }
}

@Composable
internal fun ReviewScreen(activity: MainActivity, pack: CoursePack, accent: String, bump: () -> Unit) {
    val scope = rememberCoroutineScope()
    var plan by remember { mutableStateOf<ReviewPlan?>(null) }
    var phase by remember { mutableStateOf<ReviewPhase?>(null) }
    var lines by remember { mutableStateOf<List<String>?>(null) }
    LaunchedEffect(Unit) {
        val loaded = DbIo.await { reviewPlan(activity, pack) }
        plan = loaded
        phase = openingPhase(loaded)
    }
    val loaded = plan
    val step = phase
    if (loaded == null || step == null) {
        ScreenScroll {
            Title("Ôn tập")
            Body("Đang mở phiên…", muted = true)
        }
        return
    }
    when (step) {
        ReviewPhase.Due -> CardPlayer(activity, "Thẻ đến hạn", "due", "Đến hạn trước. Sau đó là câu sai, rồi từ mới.", {
            phase = nextPhase(ReviewPhase.Due, loaded)
        }) { loaded.due }
        ReviewPhase.Mistakes -> {
            val done = lines
            if (done != null) {
                ScreenScroll {
                    Title("Câu đã sai")
                    done.forEach { Body(it) }
                    Tap(if (loaded.fresh.isNotEmpty()) "Từ mới" else "Xong", true) {
                        phase = nextPhase(ReviewPhase.Mistakes, loaded)
                    }
                }
            } else {
                QuestionRun(activity, "Câu đã sai", loaded.mistakes, null, accent) { answers ->
                    scope.launch {
                        lines = DbIo.await { gradeSession(activity.store(), loaded.mistakes, answers, null).lines }
                        bump()
                    }
                }
            }
        }
        ReviewPhase.Fresh -> CardPlayer(activity, "Từ mới", "fresh", "Từ mới trong hạn hôm nay.", {
            phase = ReviewPhase.Done
        }) { loaded.fresh }
        ReviewPhase.Done -> ScreenScroll {
            Title("Ôn tập")
            Body(if (loaded.due.isEmpty() && loaded.mistakes.isEmpty() && loaded.fresh.isEmpty()) {
                "Chưa có thẻ đến hạn hay câu sai. Vào bài đang học để có từ và câu mới."
            } else {
                "Hết phiên này."
            })
        }
    }
}

@Composable
internal fun PasteListScreen(activity: MainActivity, open: (Page) -> Unit) {
    var rows by remember { mutableStateOf<List<ProgressDb.DocRow>?>(null) }
    LaunchedEffect(Unit) { rows = DbIo.await { activity.store().docs() } }
    val list = rows
    if (list == null) {
        ScreenScroll {
            Title("Bài đọc dán")
            Body("Đang mở…", muted = true)
        }
        return
    }
    LazyColumn(
        Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(4.dp),
    ) {
        item {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Title("Bài đọc dán")
                Body("Dán văn bản của bạn, tối đa 20.000 ký tự. Chạm một từ để tra sổ.", muted = true)
                Line("Dán đoạn mới") { open(Page.PasteEdit) }
            }
        }
        if (list.isEmpty()) item { Body("Chưa có đoạn nào.", muted = true) }
        items(list, key = { it.id }) { row ->
            Line(row.title) { open(Page.PasteRun(row.id)) }
        }
    }
}

@Composable
internal fun PasteEditScreen(activity: MainActivity, open: (Page) -> Unit) {
    var title by remember { mutableStateOf("") }
    var body by remember { mutableStateOf("") }
    var note by remember { mutableStateOf("") }
    val scope = rememberCoroutineScope()
    Column(Modifier.fillMaxSize().imePadding()) {
        Column(
            Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            Title("Dán đoạn")
            OutlinedTextField(
                value = title,
                onValueChange = { title = it.take(140) },
                modifier = Modifier.fillMaxWidth(),
                singleLine = true,
                label = { Text("Tên đoạn, có thể bỏ trống") },
                textStyle = MaterialTheme.typography.bodyLarge,
            )
            OutlinedTextField(
                value = body,
                onValueChange = { body = it.take(LocalRules.PASTE_LIMIT) },
                modifier = Modifier.fillMaxWidth(),
                minLines = 8,
                textStyle = MaterialTheme.typography.bodyLarge,
            )
            Body("${body.length} / ${LocalRules.PASTE_LIMIT}", muted = true)
            if (note.isNotEmpty()) Body(note)
        }
        Column(Modifier.padding(horizontal = 16.dp, vertical = 8.dp)) {
            Tap("Lưu và đọc", true) {
                if (body.trim().isEmpty()) {
                    note = "Hãy dán một đoạn chữ."
                    return@Tap
                }
                scope.launch {
                    val id = DbIo.await { activity.store().savePaste(title, body) }
                    if (id.isEmpty()) note = "Chưa lưu được đoạn này."
                    else open(Page.PasteRun(id))
                }
            }
        }
    }
}

@Composable
internal fun PasteReadScreen(activity: MainActivity, pack: CoursePack, id: String) {
    val scope = rememberCoroutineScope()
    var doc by remember { mutableStateOf<ProgressDb.DocRow?>(null) }
    var missing by remember { mutableStateOf(false) }
    var gloss by remember { mutableStateOf<CoursePack.Face?>(null) }
    var missingWord by remember { mutableStateOf(false) }
    LaunchedEffect(id) {
        val row = DbIo.await { activity.store().doc(id) }
        if (row == null) missing = true else doc = row
    }
    if (missing) {
        ScreenScroll { Body("Không thấy đoạn này.") }
        return
    }
    val row = doc
    if (row == null) {
        ScreenScroll { Body("Đang mở…", muted = true) }
        return
    }
    val lines = remember(row.body) { pasteLines(row.body) }
    val face = gloss
    Column(
        Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        Title(row.title)
        if (face != null) {
            WordBlock(face) { scope.launch { DbIo.await { activity.store().saveNotebook(noteOf(face)) } } }
        } else if (missingWord) {
            Body("Sổ không có từ này.", muted = true)
        }
        LazyColumn(Modifier.weight(1f).fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(4.dp)) {
            items(lines.size) { index ->
                TappableText(lines[index]) { word ->
                    scope.launch {
                        val found = DbIo.await { pack.wordByText(word) }
                        gloss = found
                        missingWord = found == null
                    }
                }
            }
        }
    }
}

@Composable
internal fun CustomWordScreen(activity: MainActivity, bump: () -> Unit) {
    var word by remember { mutableStateOf("") }
    var meaning by remember { mutableStateOf("") }
    var note by remember { mutableStateOf("") }
    val scope = rememberCoroutineScope()
    Column(
        Modifier.fillMaxSize().imePadding().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        Title("Thêm từ")
        Body("Gõ từ và nghĩa tiếng Việt. Máy lưu vào sổ.")
        OutlinedTextField(
            value = word,
            onValueChange = { word = it.take(80) },
            modifier = Modifier.fillMaxWidth(),
            singleLine = true,
            label = { Text("Từ") },
            textStyle = MaterialTheme.typography.bodyLarge,
        )
        OutlinedTextField(
            value = meaning,
            onValueChange = { meaning = it.take(240) },
            modifier = Modifier.fillMaxWidth(),
            label = { Text("Nghĩa tiếng Việt") },
            textStyle = MaterialTheme.typography.bodyLarge,
        )
        if (note.isNotEmpty()) Body(note)
        Tap("Lưu vào sổ", true) {
            scope.launch {
                val key = DbIo.await { activity.store().saveCustomWord(word, meaning) }
                if (key.isEmpty()) note = "Gõ một từ và nghĩa tiếng Việt."
                else {
                    note = "Đã lưu vào sổ."
                    bump()
                }
            }
        }
    }
}

@Composable
private fun PickLine(label: String, onClick: () -> Unit) {
    val scale = LocalLook.current.scale
    Text(
        label,
        modifier = Modifier.fillMaxWidth().heightIn(min = 48.dp).clickable(onClick = onClick).padding(vertical = 12.dp),
        fontFamily = BodyFont,
        fontSize = (16 * scale).sp,
        color = MaterialTheme.colorScheme.onBackground,
    )
}

private fun openingPhase(plan: ReviewPlan): ReviewPhase = when {
    plan.due.isNotEmpty() -> ReviewPhase.Due
    plan.mistakes.isNotEmpty() -> ReviewPhase.Mistakes
    plan.fresh.isNotEmpty() -> ReviewPhase.Fresh
    else -> ReviewPhase.Done
}

private fun nextPhase(from: ReviewPhase, plan: ReviewPlan): ReviewPhase = when (from) {
    ReviewPhase.Due -> when {
        plan.mistakes.isNotEmpty() -> ReviewPhase.Mistakes
        plan.fresh.isNotEmpty() -> ReviewPhase.Fresh
        else -> ReviewPhase.Done
    }
    ReviewPhase.Mistakes -> if (plan.fresh.isNotEmpty()) ReviewPhase.Fresh else ReviewPhase.Done
    ReviewPhase.Fresh, ReviewPhase.Done -> ReviewPhase.Done
}

private fun reviewPlan(activity: MainActivity, pack: CoursePack): ReviewPlan {
    val store = activity.store()
    val profile = store.readProfile()
    val cards = store.readCards()
    val now = System.currentTimeMillis()
    val due = cards.filter { it.due <= now }.map { card ->
        val face = pack.word(card.wordKey) ?: CoursePack.Face(card.wordKey, card.word, "", "", card.vi, "", "")
        card to face
    }
    val open = store.openMistakes()
    val known = pack.activities(open.map { it.itemKey }).associateBy { it.optString("id") }
    val mistakes = open.map { row -> mistakeActivity(row, known[row.itemKey]) }
    val seen = cards.map { it.wordKey }.toSet()
    val next = nextLesson(pack, profile, store.passedIds().toSet())
    val limit = profile.dailyWords.coerceIn(5, 80)
    val fresh = pack.newFaces(profile.level, seen, next?.words ?: emptyList(), limit).map { null to it }
    return ReviewPlan(due, mistakes, fresh)
}

private fun pasteLines(body: String): List<String> {
    val out = ArrayList<String>()
    for (raw in body.split('\n')) {
        if (raw.length <= 320) {
            out.add(raw)
            continue
        }
        var start = 0
        while (start < raw.length) {
            var end = (start + 320).coerceAtMost(raw.length)
            if (end < raw.length) {
                val space = raw.lastIndexOf(' ', end)
                if (space > start) end = space + 1
            }
            out.add(raw.substring(start, end))
            start = end
        }
    }
    return out
}

private fun mistakeActivity(row: ProgressDb.MistakeRow, known: JSONObject?): JSONObject {
    if (known != null) {
        if (known.optString("id").isEmpty()) known.put("id", row.itemKey)
        return known
    }
    val obj = JSONObject()
    obj.put("id", row.itemKey)
    obj.put("skill", if (row.skill.isEmpty()) "grammar" else row.skill)
    if (row.expected.isBlank()) {
        obj.put("type", "write")
        obj.put("minWords", 1)
        obj.put("prompt", if (row.prompt.isBlank()) "Câu đã sai" else row.prompt)
    } else {
        obj.put("type", "fill")
        obj.put("prompt", if (row.prompt.isBlank()) "Gõ lại câu đúng." else row.prompt)
        val answers = JSONArray()
        answers.put(row.expected)
        obj.put("answers", answers)
    }
    return obj
}
