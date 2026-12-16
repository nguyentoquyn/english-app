package app.wiuedu.learn

import android.speech.SpeechRecognizer
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import org.json.JSONObject
import java.util.Locale

internal data class GradeOut(val correct: Int, val total: Int, val lines: List<String>, val wrongs: List<String>)

internal fun gradeSession(
    store: ProgressDb,
    rows: List<JSONObject>,
    answers: Map<String, String>,
    only: Set<String>?,
): GradeOut {
    val checked = if (only.isNullOrEmpty()) rows else rows.filter { only.contains(it.optString("id")) }
    var correct = 0
    val lines = ArrayList<String>()
    val wrongs = ArrayList<String>()
    for (row in checked) {
        val id = row.optString("id")
        val response = answers[id] ?: ""
        val graded = gradeActivity(row, response)
        store.addSeconds(row.optString("skill","grammar"), id, 0, if (graded.first) 1 else 0)
        if (graded.first) {
            correct += 1
            store.resolveMistake(id)
            val type = row.optString("type")
            val skill = row.optString("skill")
            if (type == "dictation") store.grant("dictation")
            if (type == "speak" || skill == "speaking" || skill == "pronunciation") store.grant("speak")
        } else {
            val mistake = JSONObject()
            mistake.put("itemKey", id)
            mistake.put("skill", row.optString("skill", "grammar"))
            mistake.put("prompt", row.optString("prompt"))
            mistake.put("expected", graded.second)
            mistake.put("userAnswer", response)
            mistake.put("resolved", false)
            try {
                store.saveMistake(mistake)
            } catch (_: Exception) {
                // a missed log should not block the score
            }
            wrongs.add(row.optString("prompt"))
        }
        lines.add("${if (graded.first) "Đúng" else "Chưa đúng"}. ${row.optString("prompt")}")
    }
    return GradeOut(correct, checked.size, lines, wrongs)
}

@Composable
internal fun QuestionRun(
    activity: MainActivity,
    title: String,
    items: List<JSONObject>,
    minutes: Int?,
    accent: String,
    resumeKey: String? = null,
    practiceUnit: String? = null,
    practiceCount: Int = 0,
    onFinished: (Map<String, String>) -> Unit,
) {
    val prefs = remember(activity) { activity.getSharedPreferences("practice-v1", 0) }
    val signature = remember(items) { items.joinToString("|") { it.optString("id") } }
    val saved = remember(resumeKey, signature) {
        resumeKey?.let { key ->
            runCatching { JSONObject(prefs.getString(key, null) ?: "{}") }.getOrNull()
                ?.takeIf { it.optString("items") == signature && it.optInt("index", -1) in items.indices }
        }
    }
    var index by remember { mutableIntStateOf(saved?.optInt("index") ?: 0) }
    var answers by remember {
        val previous = saved?.optJSONObject("answers")
        mutableStateOf<Map<String, String>>(previous?.keys()?.asSequence()?.associateWith { previous.optString(it) } ?: emptyMap())
    }
    var draft by remember { mutableStateOf(saved?.optString("draft").orEmpty()) }
    var left by remember { mutableIntStateOf((minutes ?: 0) * 60) }
    var sent by remember { mutableStateOf(false) }
    LaunchedEffect(resumeKey, index, draft, answers, sent) {
        if (resumeKey != null && !sent) {
            val snapshot = JSONObject().put("updated",System.currentTimeMillis()).put("items", signature).put("index", index)
                .put("draft", draft).put("answers", JSONObject(answers))
            prefs.edit().putString(resumeKey, snapshot.toString()).apply()
        }
    }
    val indexNow = rememberUpdatedState(index)
    val draftNow = rememberUpdatedState(draft)
    val answersNow = rememberUpdatedState(answers)
    val finishNow = rememberUpdatedState(onFinished)
    fun finish() {
        if (sent) return
        sent = true
        val current = items.getOrNull(indexNow.value)
        val next = if (current == null) answersNow.value else answersNow.value + (current.optString("id") to draftNow.value)
        finishNow.value(next)
    }
    if (minutes != null) {
        LaunchedEffect(Unit) {
            var remaining = minutes * 60
            while (remaining > 0 && !sent) {
                kotlinx.coroutines.delay(1000)
                remaining -= 1
                left = remaining
            }
            if (!sent) finish()
        }
    }
    val current = items.getOrNull(index)
    val promptScroll = rememberScrollState()
    Column(
        Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        Title(title)
        if (minutes != null) {
            val clock = "%02d:%02d".format(Locale.US, left / 60, left % 60)
            Body(if (left <= 0) "Hết giờ" else clock, muted = true)
        }
        if (current == null) {
            Body("Hết câu.")
            return@Column
        }
        if (items.isNotEmpty()) {
            LinearProgressIndicator(
                progress = { index / items.size.toFloat() },
                modifier = Modifier.fillMaxWidth(),
                color = Teal,
                trackColor = if (LocalLook.current.dark) FoamDark else Foam,
            )
        }
        val promptId = current.optString("id")
        LaunchedEffect(promptId) { promptScroll.scrollTo(0) }
        BoxWithConstraints(Modifier.weight(1f).fillMaxWidth()) {
            val type = current.optString("type")
            val say = current.optString("say")
            val saved = draft
            Column(
                Modifier
                    .fillMaxWidth()
                    .verticalScroll(promptScroll)
                    .heightIn(min = maxHeight),
                verticalArrangement = Arrangement.spacedBy(12.dp, Alignment.CenterVertically),
            ) {
                Body("Câu ${index + 1}/${items.size}", muted = true)
                Body(current.optString("prompt"))
                if (practiceUnit != null && index < practiceCount) {
                    val ids = remember(items) { items.take(practiceCount).map { it.optString("id") } }
                    val local = answers.filterKeys { it in ids } + (promptId to draft)
                    PracticeSync(activity, practiceUnit, resumeKey ?: practiceUnit, ids, index, local.filterValues { it.isNotEmpty() }) { position, values ->
                        answers = answers.filterKeys { it !in ids } + values
                        index = position
                        draft = values[ids[position]].orEmpty()
                    }
                }
                if (say.isNotEmpty() && (type == "listen" || type == "dictation" || type == "speak")) {
                    Body("Giọng máy. Chưa phải bản thu phòng thu.", muted = true)
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Tap("Nghe", false, fill = false, modifier = Modifier.weight(1f)) {
                            LocalHost.readyListener = { activity.playSpeech() }
                            LocalHost.failedListener = { }
                            activity.prepareSpeech(say, accent, 1f, false)
                        }
                        Tap("Lùi", false, fill = false, modifier = Modifier.weight(1f)) { activity.seekSpeech(-3000) }
                        Tap("Tới", false, fill = false, modifier = Modifier.weight(1f)) { activity.seekSpeech(3000) }
                    }
                }
                when (type) {
                    "choice", "listen", "bool" -> ChoiceAnswers(current, type, draft) { draft = it }
                    "match" -> MatchAnswers(current, saved) { draft = it }
                    "speak" -> SpeakAnswer(activity, say, draft, { draft = it }) { changed -> draft = changed }
                    else -> TextAnswer(current, type, draft) { draft = it }
                }
            }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            if (index > 0) {
                Tap("Câu trước", false, fill = false, modifier = Modifier.weight(1f)) {
                    answers = answers + (current.optString("id") to draft)
                    index -= 1
                    draft = answers[items[index].optString("id")].orEmpty()
                }
            }
            Tap(if (index < items.size - 1) "Câu tiếp" else "Chấm", true, fill = false, modifier = Modifier.weight(1f)) {
                answers = answers + (current.optString("id") to draft)
                if (index < items.size - 1) {
                    index += 1
                    draft = answers[items[index].optString("id")].orEmpty()
                } else finish()
            }
        }
    }
}

@Composable
private fun ChoiceAnswers(current: JSONObject, type: String, draft: String, onDraft: (String) -> Unit) {
    val options = if (type == "bool") listOf("dung" to "Đúng", "sai" to "Sai")
    else current.optJSONArray("options").strings().mapIndexed { optionIndex, label -> optionIndex.toString() to label }
    options.forEach { (value, label) ->
        Tap(label, draft == value) { onDraft(value) }
    }
}

@Composable
private fun MatchAnswers(current: JSONObject, saved: String, onDraft: (String) -> Unit) {
    val id = current.optString("id")
    val pairs = remember(id) {
        val bag = current.optJSONArray("pairs")
        if (bag == null) emptyList() else List(bag.length()) { index ->
            val row = bag.getJSONObject(index)
            row.optString("left") to row.optString("right")
        }
    }
    val rights = remember(id) { pairs.map { it.second }.shuffled() }
    var selected by remember(id) { mutableStateOf<Int?>(null) }
    var matched by remember(id) { mutableStateOf(if (saved == "complete") pairs.indices.toSet() else emptySet()) }
    var used by remember(id) { mutableStateOf(if (saved == "complete") rights.indices.toSet() else emptySet()) }
    LaunchedEffect(matched.size, pairs.size) {
        onDraft(if (pairs.isNotEmpty() && matched.size == pairs.size) "complete" else "")
    }
    if (pairs.isEmpty()) {
        Body("Câu này không có cặp.")
        return
    }
    Body("Chọn một ý bên trái, rồi chọn nghĩa bên phải.")
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
        Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            pairs.forEachIndexed { index, pair ->
                val done = matched.contains(index)
                Tap(if (done) "✓ ${pair.first}" else pair.first, selected == index, enabled = !done) {
                    selected = index
                }
            }
        }
        Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            rights.forEachIndexed { index, label ->
                val done = used.contains(index)
                Tap(if (done) "✓ $label" else label, false, enabled = !done) {
                    val left = selected
                    if (left == null || done) return@Tap
                    if (pairs[left].second == label) {
                        matched = matched + left
                        used = used + index
                    }
                    selected = null
                }
            }
        }
    }
}

@Composable
private fun SpeakAnswer(
    activity: MainActivity,
    say: String,
    draft: String,
    onFallback: (String) -> Unit,
    onDraft: (String) -> Unit,
) {
    var fallback by remember(say) { mutableStateOf(!SpeechRecognizer.isRecognitionAvailable(activity)) }
    Body("Máy so từng từ với câu mẫu, không chấm từng âm.", muted = true)
    if (!fallback) {
        Quiet("Đọc vào micro") {
            LocalHost.heardListener = { onDraft(it) }
            LocalHost.failedListener = { message ->
                if (message == "no-recognizer" || message == "retry") fallback = true
            }
            activity.startListen()
        }
    }
    if (fallback) {
        Body("Câu mẫu: $say")
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Tap("Đã đọc", true, fill = false, modifier = Modifier.weight(1f)) { onFallback(say) }
            Tap("Đọc lại", false, fill = false, modifier = Modifier.weight(1f)) { onFallback("") }
        }
    }
    if (draft.isNotEmpty()) Body(draft, muted = true)
}

@Composable
private fun TextAnswer(current: JSONObject, type: String, draft: String, onDraft: (String) -> Unit) {
    if (type == "sort") {
        val id = current.optString("id")
        val lines = remember(id) { current.optJSONArray("lines").strings().shuffled() }
        Body(lines.joinToString(" | "), muted = true)
        lines.forEach { line ->
            Quiet(line) { onDraft((draft + " " + line).trim()) }
        }
    }
    OutlinedTextField(
        value = draft,
        onValueChange = onDraft,
        modifier = Modifier.fillMaxWidth(),
        minLines = if (type == "write" || type == "dictation" || type == "sort") 3 else 1,
        textStyle = MaterialTheme.typography.bodyLarge,
    )
}
