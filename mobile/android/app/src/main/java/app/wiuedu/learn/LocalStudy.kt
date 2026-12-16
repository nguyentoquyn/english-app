package app.wiuedu.learn

import android.graphics.Bitmap
import android.provider.Settings
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.key
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.google.zxing.BarcodeFormat
import com.google.zxing.qrcode.QRCodeWriter
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.json.JSONObject
import kotlin.math.roundToInt

private val trackName = mapOf(
    "foundation" to "Giao tiếp",
    "cefr" to "CEFR",
    "ielts" to "IELTS",
    "toeic" to "TOEIC",
    "pronunciation" to "Phát âm",
)

internal val levelRank = mapOf("A1" to 1, "A2" to 2, "B1" to 3, "B2" to 4, "C1" to 5)

private data class ScoreCard(val line: String, val wrongs: List<String>, val passed: Boolean, val nextId: String?)

private data class HomeSnap(
    val keyId:String,
    val resumed:Boolean,
    val wins:IntArray,
    val recommended:Int,
    val name: String,
    val streak: Int,
    val minutes: Int,
    val goal: Int,
    val due: Int,
    val nextTitle: String?,
    val nextId: String?,
    val mistakeCount: Int,
    val freezes: Int,
    val canFreeze: Boolean,
)

object LocalHost {
    private var activity: MainActivity? = null
    private var clock: ClockState? = null
    var readyListener: (() -> Unit)? = null
    var heardListener: ((String) -> Unit)? = null
    var failedListener: ((String) -> Unit)? = null
    var fileListener: ((String) -> Unit)? = null
    var stopListener: (() -> Unit)? = null

    private fun bind(host: MainActivity) {
        activity = host
        readyListener = null
        heardListener = null
        failedListener = null
        fileListener = null
        stopListener = null
        clock = null
    }

    internal fun replaceClock(skill: String, itemKey: String, host: MainActivity): ClockState {
        flushClock(host)
        val next = ClockState(skill, itemKey)
        clock = next
        return next
    }

    internal fun dropClock(state: ClockState, host: MainActivity) {
        if (clock === state) {
            flushClock(host)
            clock = null
        }
    }

    @JvmStatic
    fun flushClock(host: MainActivity) {
        val state = clock ?: return
        val seconds = ((android.os.SystemClock.elapsedRealtime() - state.start) / 1000L).toInt()
        state.start = android.os.SystemClock.elapsedRealtime()
        if (seconds <= 0) return
        val skill = state.skill
        val key = state.itemKey
        DbIo.launch { host.store().addSeconds(skill, key, seconds, null) }
    }

    @JvmStatic
    fun showChooser(host: MainActivity, saved: String) {
        bind(host)
        host.setContent {
            WiueduTheme(Look(false, 1f, true, "us")) {
                Chooser(host, saved)
            }
        }
    }

    @JvmStatic
    fun showStudy(host: MainActivity) {
        bind(host)
        host.setContent { StudyApp(host) }
    }

    @JvmStatic
    fun detach(host: MainActivity) {
        if (activity === host) {
            activity = null
            readyListener = null
            heardListener = null
            failedListener = null
            fileListener = null
            stopListener = null
            clock = null
        }
    }

    @JvmStatic
    fun onReady() {
        activity?.runOnUiThread { readyListener?.invoke() }
    }

    @JvmStatic
    fun onHeard(text: String) {
        activity?.runOnUiThread { heardListener?.invoke(text) }
    }

    @JvmStatic
    fun onSpeechError(message: String) {
        activity?.runOnUiThread { failedListener?.invoke(message) }
    }

    @JvmStatic
    fun onFile(text: String) {
        activity?.runOnUiThread { fileListener?.invoke(text) }
    }

    @JvmStatic
    fun onStopped() {
        activity?.runOnUiThread { stopListener?.invoke() }
    }
}

@Composable
private fun Chooser(activity: MainActivity, saved: String) {
    var address by remember { mutableStateOf(saved) }
    Column(
        Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background).verticalScroll(rememberScrollState()).padding(24.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        Title("Wiuedu", 36)
        Body(stringResource(R.string.gate_body))
        Tap("Học trên máy", true) { activity.beginLocal() }
        Body(stringResource(R.string.server_body))
        OutlinedTextField(
            value = address,
            onValueChange = { address = it },
            modifier = Modifier.fillMaxWidth(),
            singleLine = true,
            textStyle = MaterialTheme.typography.bodyLarge,
            placeholder = { Text(stringResource(R.string.server_hint)) },
        )
        Tap("Mở bản web", true) { activity.beginRemote(address.trim()) }
    }
}

@Composable
private fun StudyApp(activity: MainActivity) {
    var pack by remember { mutableStateOf<CoursePack?>(null) }
    var profile by remember { mutableStateOf<ProgressDb.Profile?>(null) }
    var failed by remember { mutableStateOf(false) }
    var revision by remember { mutableIntStateOf(0) }
    val stack = remember { mutableStateListOf<Page>(Page.Home) }
    val page = stack.last()
    LaunchedEffect(Unit) {
        try {
            pack = DbIo.await { CoursePack.open(activity) }
        } catch (_: Exception) {
            failed = true
        }
    }
    LaunchedEffect(revision, pack) {
        if (pack == null) return@LaunchedEffect
        profile = DbIo.await { activity.store().readProfile() }
    }
    DisposableEffect(pack) {
        onDispose { pack?.close() }
    }
    val look = lookOf(profile)
    val course = pack
    val person = profile
    WiueduTheme(look) {
        CompositionLocalProvider(LocalLook provides look) {
            val inner = stack.size > 1 && !tabbed(page)
            Column(Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background)) {
                Row(
                    Modifier.fillMaxWidth().background(Teal).padding(horizontal = 4.dp, vertical = 4.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    if (inner) {
                        TextButton(
                            onClick = { stack.removeAt(stack.lastIndex) },
                            modifier = Modifier.heightIn(min = 48.dp),
                        ) {
                            Text("Quay lại", color = White, fontFamily = BodyFont)
                        }
                    }
                    Text(
                        if (inner) taskTitle(page) else "Wiuedu",
                        color = White,
                        fontFamily = ReadFont,
                        fontSize = 22.sp,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.weight(1f).padding(horizontal = 12.dp, vertical = 12.dp),
                    )
                }
                Box(Modifier.weight(1f).fillMaxWidth()) {
                    val refresh = { revision += 1 }
                    when {
                        failed -> ScreenScroll { Body("Chưa đọc được bài trên máy.") }
                        course == null || person == null -> ScreenScroll { Body("Đang mở bài…", muted = true) }
                        !person.onboardingDone -> WelcomeScreen(activity, course, person, refresh)
                        else -> Stage(activity, course, person, page, revision, refresh) { next -> stack.add(next) }
                    }
                }
                if (course != null && person != null && person.onboardingDone && tabbed(page)) {
                    Row(Modifier.fillMaxWidth().background(MaterialTheme.colorScheme.surface).padding(4.dp)) {
                        listOf(
                            Page.Home to "Hôm nay",
                            Page.Path to "Lộ trình",
                            Page.Review to "Ôn tập",
                            Page.More to "Khám phá",
                            Page.Profile to "Cá nhân",
                        ).forEach { (target, label) ->
                            val selected = page == target
                            TextButton(
                                onClick = {
                                    stack.clear()
                                    stack.add(target)
                                },
                                modifier = Modifier.weight(1f).heightIn(min = 48.dp),
                                colors = ButtonDefaults.textButtonColors(
                                    containerColor = if (selected) Teal else Color.Transparent,
                                    contentColor = if (selected) White else MaterialTheme.colorScheme.onSurfaceVariant,
                                ),
                            ) {
                                Text(label, fontFamily = BodyFont, fontSize = 12.sp, textAlign = TextAlign.Center)
                            }
                        }
                    }
                }
            }
        }
    }
    BackHandler(stack.size > 1) { stack.removeAt(stack.lastIndex) }
}

private fun tabbed(page: Page) = page in listOf(Page.Home, Page.Path, Page.Review, Page.More, Page.Profile)

@Composable
private fun Stage(
    activity: MainActivity,
    pack: CoursePack,
    profile: ProgressDb.Profile,
    page: Page,
    revision: Int,
    bump: () -> Unit,
    open: (Page) -> Unit,
) {
    val skill = skillOf(page)
    if (skill != null) StudyClock(activity, skill.first, skill.second)
    when (page) {
        Page.Home -> Home(activity, pack, revision, bump, open)
        is Page.TimedReview -> if(page.errors) MistakeScreen(activity,pack,profile.accent,bump,page.minutes)
            else Cards(activity,pack,page.minutes*2)
        Page.Cards -> Cards(activity, pack)
        Page.Review -> ReviewScreen(activity, pack, profile.accent, bump)
        Page.Path -> Path(activity, pack, profile, revision, open)
        is Page.UnitRun -> UnitRun(activity, pack, page.id, profile.accent, profile.keyId, bump, open)
        Page.Book -> Book(activity, pack)
        Page.Exams -> Exams(activity, pack, open)
        is Page.PaperRun -> PaperRun(activity, pack, page.id, profile.accent, bump, open)
        Page.Key -> KeyScreen(activity, profile, bump)
        Page.Tutor -> TutorScreen(activity,pack,profile.accent,open)
        Page.More -> MoreMenu(open)
        Page.Profile -> ProfileScreen(activity, pack, profile, bump) { open(Page.Key) }
        Page.Mistakes -> MistakeScreen(activity, pack, profile.accent, bump)
        Page.Placement -> PlacementScreen(activity, pack, profile.accent, bump)
        Page.GrammarList -> GrammarList(pack, open)
        is Page.GrammarRun -> GrammarScreen(activity, pack, page.slug, profile.accent, bump)
        Page.ReadingList -> ReadingList(pack, open)
        is Page.ReadingRun -> ReadingScreen(activity, pack, page.id, profile.accent)
        Page.ListenList -> ListenList(pack, open)
        is Page.ListenRun -> ListenScreen(activity, pack, page.id, profile.accent)
        Page.Progress -> ProgressScreen(activity, pack)
        Page.Notebook -> NotebookScreen(activity, pack, open)
        Page.PasteList -> PasteListScreen(activity, open)
        Page.PasteEdit -> PasteEditScreen(activity, open)
        is Page.PasteRun -> PasteReadScreen(activity, pack, page.id)
        Page.CustomWord -> CustomWordScreen(activity, bump)
        Page.WritingList -> WritingList(pack, open)
        is Page.WritingRun -> WritingScreen(activity, pack, page.id)
        Page.IpaChart -> IpaScreen(activity, pack, profile.accent)
        Page.Bath -> BathScreen(activity, pack, profile.accent)
        Page.PackList -> PackList(pack, open)
        is Page.PackRun -> PackScreen(activity, pack, page.id, profile.accent, bump)
        Page.ClipList -> ClipList(pack, open)
        is Page.ClipRun -> ClipScreen(activity, pack, page.id, profile.accent)
    }
}

@Composable
private fun Home(activity: MainActivity, pack: CoursePack, revision: Int, bump: () -> Unit, open: (Page) -> Unit) {
    var snap by remember { mutableStateOf<HomeSnap?>(null) }
    var freezeNote by remember { mutableStateOf("") }
    val scope = rememberCoroutineScope()
    LaunchedEffect(revision) {
        snap = DbIo.await { homeSnap(activity, pack) }
    }
    val data = snap
    if (data == null) {
        ScreenScroll { Body("Đang mở bài…", muted = true) }
        return
    }
    val reviewLabel = when {
        data.due > 0 && data.mistakeCount > 0 -> "Ôn ${data.due} thẻ và ${data.mistakeCount} câu"
        data.due > 0 -> "Ôn ${data.due} thẻ đến hạn"
        data.mistakeCount > 0 -> "Sửa ${data.mistakeCount} câu"
        else -> ""
    }
    ScreenScroll {
        Title(data.name, 34)
        Line("Chuỗi ${data.streak} ngày · ${data.minutes} / ${data.goal} phút · ${data.mistakeCount} câu sai") {
            open(Page.Mistakes)
        }
        DailyArcade(activity,data.keyId,revision,bump)
        SessionPanel(activity,data.keyId,data.recommended,data.due,data.mistakeCount,data.nextTitle,data.nextId,data.resumed,open)
        PhrasePanel(activity,data.keyId)
        RecallPanel(activity,pack,data.keyId,revision)
        if (data.canFreeze) {
            Quiet("Bảo vệ hôm qua (${data.freezes} lượt)") {
                scope.launch {
                    freezeNote = DbIo.await { activity.store().protectStreak() }
                    bump()
                }
            }
            if (freezeNote.isNotEmpty()) Body(freezeNote)
        }
        if (reviewLabel.isNotEmpty()) {
            Tap(reviewLabel, false) { open(Page.Review) }
        } else if (data.nextId != null && data.nextTitle != null) {
            Tap("Vào bài ${data.nextTitle}", false) { open(Page.UnitRun(data.nextId)) }
        } else {
            Body("Đã hết bài đang mở.", muted = true)
        }
        Body("Luyện theo kỹ năng", muted = true)
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            Tap("Nghe", false, modifier = Modifier.weight(1f)) { open(Page.ListenList) }
            Tap("Phát âm", false, modifier = Modifier.weight(1f)) { open(Page.IpaChart) }
        }
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            Tap("Đọc", false, modifier = Modifier.weight(1f)) { open(Page.ReadingList) }
            Tap("Viết", false, modifier = Modifier.weight(1f)) { open(Page.WritingList) }
        }
        Line("Khám phá") { open(Page.More) }
        Body("Thử thách 7 ngày gần nhất")
        listOf("Ngày học","Từ tự nhớ đúng","Nhóm bài làm đúng").forEachIndexed { i,label ->
            val target=listOf(3,5,3)[i]
            val score=data.wins[i]
            Line((if(score>=target)"✓ " else "")+label+" · "+score+"/"+target){
                open(when(i){0->Page.Path;1->Page.Cards;else->Page.More})
            }
        }
        ProgressLink(activity, revision, bump)
    }
}

@Composable
private fun Cards(activity: MainActivity, pack: CoursePack, limit:Int=Int.MAX_VALUE) {
    CardPlayer(activity, "Từ vựng", "cards", "", null) {
        cardQueue(activity.store(), pack, activity.store().readProfile()).take(limit)
    }
}

@Composable
internal fun CardPlayer(
    activity: MainActivity,
    title: String,
    loadKey: Any,
    hint: String,
    onFinished: (() -> Unit)?,
    load: () -> List<Pair<ProgressDb.CardRow?, CoursePack.Face>>,
) {
    val scope = rememberCoroutineScope()
    var queue by remember(loadKey) { mutableStateOf<List<Pair<ProgressDb.CardRow?, CoursePack.Face>>?>(null) }
    var index by remember(loadKey) { mutableIntStateOf(0) }
    var recall by remember(loadKey) { mutableStateOf(false) }
    var retryFrom by remember(loadKey) { mutableIntStateOf(Int.MAX_VALUE) }
    var fixed by remember(loadKey) { mutableIntStateOf(0) }
    var handedOff by remember(loadKey) { mutableStateOf(false) }
    LaunchedEffect(loadKey) {
        queue = DbIo.await { load() }
        retryFrom = queue?.size ?: Int.MAX_VALUE
    }
    val items = queue
    if (items == null) {
        ScreenScroll {
            Title(title)
            Body("Đang mở thẻ…", muted = true)
        }
        return
    }
    val item = items.getOrNull(index)
    if (item == null) {
        if (items.isNotEmpty() && onFinished != null) {
            LaunchedEffect(loadKey) {
                if (!handedOff) {
                    handedOff = true
                    onFinished()
                }
            }
        }
        ScreenScroll {
            Title(title)
            Body(if (items.isEmpty()) "Chưa có thẻ đến hạn" else "Hết phiên này")
            if(items.size>retryFrom) Body("Số từ khó đã nhớ lại · $fixed / "+(items.size-retryFrom))
        }
        return
    }
    val retry = index >= retryFrom
    var typed by remember(loadKey,index) { mutableStateOf("") }
    var saving by remember(loadKey,index) { mutableStateOf(false) }
    var openFace by remember(loadKey,index) { mutableStateOf(false) }
    var noted by remember(index) { mutableStateOf(false) }
    val reduce = remember {
        Settings.Global.getFloat(activity.contentResolver, Settings.Global.ANIMATOR_DURATION_SCALE, 1f) == 0f
    }
    val face = item.second
    val accent = LocalLook.current.accent
    Column(
        Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        Title(title)
        Body("${index + 1}/${items.size}", muted = true)
        if (hint.isNotEmpty()) Body(hint, muted = true)
        BoxWithConstraints(Modifier.weight(1f).fillMaxWidth()) {
            Column(
                Modifier.fillMaxWidth().verticalScroll(rememberScrollState()).heightIn(min = maxHeight),
                verticalArrangement = Arrangement.Center,
            ) {
                if(!openFace && !retry) Quiet(if(recall)"Chuyển sang lật thẻ" else "Tự nhớ từ tiếng Anh"){recall=!recall;typed=""}
                if(retry)Body("Ôn lại từ khó · Không đổi lịch ôn",true)
                if((recall||retry)&&!openFace){
                    FoamBlock{
                        Body(face.vi)
                        val gap=recallGap(face.example,face.word)
                        if(gap.isNotBlank())Body(gap,true)
                        OutlinedTextField(typed,{typed=it.take(150)},label={Text("Nhập từ tiếng Anh")},singleLine=true,modifier=Modifier.fillMaxWidth())
                    }
                }else if ((recall||retry)&&openFace){
                    FoamBlock{
                        Body(if(typed.isNotBlank()&&norm(typed)==norm(face.word))"Chính xác!" else "Đáp án · "+face.word)
                        if(typed.isNotBlank()&&norm(typed)!=norm(face.word))Body("Bạn đã viết · $typed",true)
                        Body(face.vi)
                        if(face.example.isNotBlank())Body(face.example,true)
                    }
                }else if (reduce) {
                    CardFace(openFace, face)
                } else {
                    val angle by animateFloatAsState(if (openFace) 180f else 0f, animationSpec = tween(220), label = "flip")
                    Surface(
                        modifier = Modifier.fillMaxWidth().graphicsLayer {
                            rotationY = angle
                            cameraDistance = 12f * density
                        },
                        shape = RoundedCornerShape(28.dp),
                        color = if (LocalLook.current.dark) FoamDark else Foam,
                        shadowElevation = 0.dp,
                    ) {
                        if (angle <= 90f) CardFace(false, face) else {
                            Column(Modifier.graphicsLayer { rotationY = 180f }.padding(20.dp)) {
                                Text(face.word, fontFamily = ReadFont, fontSize = (36 * LocalLook.current.scale).sp, color = MaterialTheme.colorScheme.onBackground)
                                Text(face.vi, fontFamily = BodyFont, fontSize = (22 * LocalLook.current.scale).sp, modifier = Modifier.padding(top = 8.dp))
                                if (LocalLook.current.showIpa && face.ipa.isNotEmpty()) Body("/${face.ipa}/", muted = true)
                                if (face.example.isNotEmpty()) Body(face.example, muted = true)
                            }
                        }
                    }
                }
            }
        }
        if(openFace||(!recall&&!retry)) Quiet("Nghe") {
            LocalHost.readyListener = { activity.playSpeech() }
            activity.prepareSpeech(face.word, accent, 1f, false)
        }
        if (!openFace) {
            Tap(if(!recall&&!retry)"Xem nghĩa" else if(typed.isBlank())"Xem đáp án" else "Kiểm tra", true) { openFace = true }
        } else if(retry){
            Tap("Tiếp tục",true){
                if(typed.isNotBlank()&&norm(typed)==norm(face.word))fixed++
                index++
            }
        } else {
            Line(if (noted) "Đã lưu vào sổ" else "Lưu vào sổ") {
                scope.launch {
                    DbIo.await { activity.store().saveNotebook(noteOf(face)) }
                    noted = true
                }
            }
            fun submitGrade(grade:Int) {
                if(saving)return
                saving=true
                scope.launch {
                    val now = System.currentTimeMillis()
                    val next = Fsrs.next(item.first?.let(::cardOf), grade, now)
                    val row = ProgressDb.CardRow()
                    row.wordKey = face.id
                    row.word = face.word
                    row.vi = face.vi
                    row.due = next.due
                    row.stability = next.stability
                    row.difficulty = next.difficulty
                    row.scheduledDays = next.scheduledDays
                    row.learningSteps = next.learningSteps
                    row.reps = next.reps
                    row.lapses = next.lapses
                    row.state = next.state
                    row.lastReview = next.lastReview
                    DbIo.await {
                        activity.store().saveCard(row)
                        activity.store().selfRate(face.id,grade)
                    }
                    ReviewWidget.refresh(activity)
                    if(grade==1){queue=items+item}
                    index += 1
                }
            }
            if(recall&& (typed.isBlank()||norm(typed)!=norm(face.word))){
                Tap("Ôn lại cuối lượt",true,enabled=!saving){submitGrade(1)}
            }else GradePad {submitGrade(it)}
        }
    }
}

@Composable
private fun GradePad(onGrade: (Int) -> Unit) {
    val grades = listOf(1 to "Quên", 2 to "Khó", 3 to "Tốt", 4 to "Dễ")
    BoxWithConstraints(Modifier.fillMaxWidth()) {
        val stacked = maxWidth < 84.dp * 4 + 8.dp * 3
        if (stacked) {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                GradeRow(grades.take(2), onGrade)
                GradeRow(grades.drop(2), onGrade)
            }
        } else {
            GradeRow(grades, onGrade)
        }
    }
}

@Composable
private fun GradeRow(grades: List<Pair<Int, String>>, onGrade: (Int) -> Unit) {
    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        grades.forEach { (grade, label) ->
            Tap(label, grade == 3, fill = false, modifier = Modifier.weight(1f)) { onGrade(grade) }
        }
    }
}

@Composable
private fun CardFace(open: Boolean, face: CoursePack.Face) {
    Surface(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(28.dp),
        color = if (LocalLook.current.dark) FoamDark else Foam,
        shadowElevation = 0.dp,
    ) {
        Column(Modifier.padding(20.dp)) {
            Text(face.word, fontFamily = ReadFont, fontSize = (36 * LocalLook.current.scale).sp, color = MaterialTheme.colorScheme.onBackground)
            if (open) {
                Text(face.vi, fontFamily = BodyFont, fontSize = (22 * LocalLook.current.scale).sp, modifier = Modifier.padding(top = 8.dp))
                if (LocalLook.current.showIpa && face.ipa.isNotEmpty()) Body("/${face.ipa}/", muted = true)
            }
        }
    }
}

@Composable
private fun Path(activity: MainActivity, pack: CoursePack, profile: ProgressDb.Profile, revision: Int, open: (Page) -> Unit) {
    data class Row(val track: String, val lessons: List<CoursePack.Lesson>, val passed: Set<String>, val start: CoursePack.Lesson?)
    var rows by remember { mutableStateOf<List<Row>?>(null) }
    var chip by remember { mutableStateOf("Tất cả") }
    LaunchedEffect(revision) {
        rows = DbIo.await {
            val passed = activity.store().passedIds().toSet()
            val start = pack.lesson(profile.startUnitId)
            trackList(profile.tracksJson).map { track -> Row(track, pack.lessons(track), passed, start) }
        }
    }
    val loaded = rows
    if (loaded == null) {
        ScreenScroll {
            Title("Lộ trình")
            Body("Đang mở lộ trình…", muted = true)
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
                Title("Lộ trình")
                LevelChips(chip) { chip = it }
            }
        }
        var any = false
        for (row in loaded) {
            val lessons = row.lessons.filter { levelChosen(it.level, chip) }
            if (lessons.isEmpty()) continue
            any = true
            item(key = "head-${row.track}") {
                Body(trackName[row.track] ?: row.track)
            }
            items(lessons, key = { lesson -> "${row.track}:${lesson.id}" }) { lesson ->
                val unlocked = isOpen(row.lessons, lesson.id, row.track, row.start, row.passed)
                val status = when {
                    row.passed.contains(lesson.id) -> "xong"
                    !unlocked -> "chưa mở"
                    else -> "mở"
                }
                val label = "${lesson.level} · ${lesson.titleVi} · $status"
                if (unlocked) Line(label) { open(Page.UnitRun(lesson.id)) }
                else Line(label, enabled = false)
            }
        }
        if (!any) item { Body("Không có bài ở mức này.", muted = true) }
    }
}

@Composable
private fun UnitRun(activity: MainActivity, pack: CoursePack, id: String, accent: String, profileKey: String, bump: () -> Unit, open: (Page) -> Unit) {
    val scope = rememberCoroutineScope()
    var lesson by remember { mutableStateOf<CoursePack.Lesson?>(null) }
    var items by remember { mutableStateOf<List<JSONObject>?>(null) }
    var checks by remember { mutableStateOf<Set<String>>(emptySet()) }
    var missing by remember { mutableStateOf(false) }
    var summary by remember { mutableStateOf<ScoreCard?>(null) }
    var attempt by remember(id) { mutableIntStateOf(0) }
    LaunchedEffect(id) {
        val loaded = DbIo.await {
            val unit = pack.lesson(id) ?: return@await null
            val practice = pack.activityIds(id, "practice")
            val check = pack.activityIds(id, "checkpoint")
            Triple(unit, pack.activities(practice + check), check.toSet())
        }
        if (loaded == null) missing = true
        else {
            lesson = loaded.first
            items = loaded.second
            checks = loaded.third
        }
    }
    if (missing) {
        ScreenScroll { Body("Không thấy bài này.") }
        return
    }
    val unit = lesson
    val questions = items
    if (unit == null || questions == null) {
        ScreenScroll { Body("Đang mở bài…", muted = true) }
        return
    }
    val done = summary
    if (done != null) {
        ScreenScroll {
            Body(done.line)
            done.wrongs.forEach { prompt -> Body(prompt) }
            ScoreActions(done, open, { open(Page.UnitRun(it)) }) {
                summary = null
                attempt += 1
            }
        }
        return
    }
    key(attempt) {
        val resumeKey = profileKey + ":" + id
        QuestionRun(activity, unit.titleVi, questions, null, accent, resumeKey, unit.id, questions.count { it.optString("id") !in checks }) { answers ->
            scope.launch {
                val card = DbIo.await {
                    val graded = gradeSession(activity.store(), questions, answers, checks)
                    val score = if (graded.total == 0) 0 else (graded.correct * 100.0 / graded.total).roundToInt()
                    val pass = graded.total > 0 && graded.correct * 100 >= graded.total * 80
                    activity.store().saveUnit(unit.id, score, pass, graded.correct, graded.total)
                    activity.getSharedPreferences("practice-v1", 0).edit().remove(resumeKey).apply()
                    val next = if (pass) {
                        val profile = activity.store().readProfile()
                        nextLesson(pack, profile, activity.store().passedIds().toSet())?.id
                    } else {
                        null
                    }
                    val line = when {
                        pass && next != null -> "Đạt $score%. Bài sau đã mở."
                        pass -> "Đạt $score%."
                        else -> "$score%. Cần 80% để mở bài sau."
                    }
                    ScoreCard(line, graded.wrongs, pass, next)
                }
                bump()
                summary = card
            }
        }
    }
}

@Composable
private fun ScoreActions(card: ScoreCard, openMistakes: (Page) -> Unit, openNext: (String) -> Unit, retry: () -> Unit) {
    if (card.passed && card.nextId != null) Tap("Bài tiếp", true) { openNext(card.nextId) }
    if (!card.passed) Tap("Làm lại", true) { retry() }
    if (card.wrongs.isNotEmpty()) Quiet("Ôn câu sai") { openMistakes(Page.Mistakes) }
}

@Composable
private fun Exams(activity: MainActivity, pack: CoursePack, open: (Page) -> Unit) {
    var papers by remember { mutableStateOf<List<CoursePack.Paper>?>(null) }
    LaunchedEffect(Unit) { papers = DbIo.await { pack.papers() } }
    val list = papers
    if (list == null) {
        ScreenScroll {
            Title("Thi thử")
            Body("Đang mở đề…", muted = true)
        }
        return
    }
    ScreenScroll {
        Title("Thi thử")
        Body("Câu Wiuedu viết theo dạng thi. Không quy band và không quy điểm thi thật.", muted = true)
        for (paper in list) {
            Title(paper.title, 22)
            Body("${paper.minutes} phút · ${paper.activityIds.size} câu. ${paper.blurb}", muted = true)
            Tap("Làm bài", true) { open(Page.PaperRun(paper.id)) }
        }
    }
}

@Composable
private fun PaperRun(activity: MainActivity, pack: CoursePack, id: String, accent: String, bump: () -> Unit, open: (Page) -> Unit) {
    val scope = rememberCoroutineScope()
    var paper by remember { mutableStateOf<CoursePack.Paper?>(null) }
    var items by remember { mutableStateOf<List<JSONObject>?>(null) }
    var missing by remember { mutableStateOf(false) }
    var summary by remember { mutableStateOf<ScoreCard?>(null) }
    var attempt by remember(id) { mutableIntStateOf(0) }
    var started by remember(id) { mutableStateOf(System.currentTimeMillis()) }
    LaunchedEffect(id) {
        val loaded = DbIo.await {
            val row = pack.paper(id) ?: return@await null
            row to pack.activities(row.activityIds)
        }
        if (loaded == null) missing = true
        else {
            paper = loaded.first
            items = loaded.second
        }
    }
    if (missing) {
        ScreenScroll { Body("Không thấy đề này.") }
        return
    }
    val exam = paper
    val questions = items
    if (exam == null || questions == null) {
        ScreenScroll { Body("Đang mở đề…", muted = true) }
        return
    }
    val done = summary
    if (done != null) {
        ScreenScroll {
            Title(exam.title)
            Body(done.line)
            done.wrongs.forEach { prompt -> Body(prompt) }
            ScoreActions(done, open, { open(Page.PaperRun(it)) }) {
                started = System.currentTimeMillis()
                summary = null
                attempt += 1
            }
        }
        return
    }
    key(attempt) {
        QuestionRun(activity, exam.title, questions, exam.minutes, accent) { answers ->
            scope.launch {
                val card = DbIo.await {
                    val graded = gradeSession(activity.store(), questions, answers, null)
                    val score = if (graded.total == 0) 0 else (graded.correct * 100.0 / graded.total).roundToInt()
                    val seconds = ((System.currentTimeMillis() - started) / 1000L).toInt().coerceAtLeast(1)
                    val mock = JSONObject()
                    val details=org.json.JSONArray()
                    for(q in questions){
                        val id=q.getString("id")
                        val result=gradeActivity(q,answers[id].orEmpty())
                        details.put(JSONObject().put("id",id).put("prompt",q.optString("prompt"))
                            .put("correct",result.first).put("expected",result.second).put("explain",q.optString("explain")))
                    }
                    mock.put("detail",details.toString())
                    mock.put("paperId", exam.id)
                    mock.put("title", exam.title)
                    mock.put("correct", graded.correct)
                    mock.put("total", questions.size)
                    mock.put("score", score)
                    mock.put("seconds", seconds)
                    try {
                        activity.store().saveMock(mock)
                    } catch (_: Exception) {
                        // the score still shows
                    }
                    val points = if (exam.pointEach > 0) {
                        " Điểm luyện ${String.format(LocaleUS, "%.2f", graded.correct * exam.pointEach)}. Không phải điểm thi."
                    } else ""
                    val pass = graded.total > 0 && graded.correct * 100 >= graded.total * 80
                    val next = if (pass) {
                        val papers = pack.papers()
                        val at = papers.indexOfFirst { it.id == exam.id }
                        if (at >= 0) papers.getOrNull(at + 1)?.id else null
                    } else {
                        null
                    }
                    ScoreCard("${graded.correct}/${questions.size} · $score%.$points", graded.wrongs, pass, next)
                }
                bump()
                summary = card
            }
        }
    }
}

private val LocaleUS: java.util.Locale = java.util.Locale.US

@Composable
private fun Book(activity: MainActivity, pack: CoursePack) {
    val scope = rememberCoroutineScope()
    var query by remember { mutableStateOf("") }
    var hits by remember { mutableStateOf<List<CoursePack.Face>>(emptyList()) }
    LaunchedEffect(query) {
        delay(300)
        hits = if (query.isBlank()) emptyList() else DbIo.await { pack.search(query) }
    }
    ScreenScroll {
        Title("Từ điển")
        OutlinedTextField(
            value = query,
            onValueChange = { query = it },
            modifier = Modifier.fillMaxWidth(),
            placeholder = { Text("Gõ từ hoặc nghĩa") },
            singleLine = true,
            textStyle = MaterialTheme.typography.bodyLarge,
        )
        if (query.isNotBlank() && hits.isEmpty()) Body("Không thấy từ này trong sổ trên máy.", muted = true)
        hits.forEach { face ->
            WordBlock(face) {
                scope.launch {
                    DbIo.await { activity.store().saveNotebook(noteOf(face)) }
                }
            }
        }
    }
}

@Composable
private fun KeyScreen(activity: MainActivity, profile: ProgressDb.Profile, bump: () -> Unit) {
    val scope = rememberCoroutineScope()
    var typed by remember(profile.keyId) { mutableStateOf(profile.keyId) }
    var note by remember { mutableStateOf("") }
    var qr by remember { mutableStateOf<ImageBitmap?>(null) }
    LaunchedEffect(profile.keyId) {
        qr = withContext(Dispatchers.Default) { keyQr(profile.keyId) }
    }
    val image = qr
    DisposableEffect(typed) {
        LocalHost.fileListener = { text ->
            scope.launch {
                val message = DbIo.await { StudyBridge(activity, activity.store()).importBackup(typed.trim(), text) }
                note = message
                if (message.startsWith("Đã")) bump()
            }
        }
        onDispose { LocalHost.fileListener = null }
    }
    ScreenScroll {
        Title("Key ID")
        Body(profile.keyId)
        Body("Bản điện thoại và bản web không tự cập nhật cho nhau. Muốn chuyển tiến độ thì xuất file và nhập cùng Key ID. Gõ mã mà không kèm file thì không kéo được dữ liệu.")
        Body("Mã QR chỉ chứa Key ID để gõ cho khớp, không chứa file sao lưu.", muted = true)
        if (image != null) Image(image, contentDescription = "Mã Key ID", modifier = Modifier.size(180.dp))
        Body("Nhập file sẽ thay tiến độ đang có trên máy này.", muted = true)
        OutlinedTextField(
            value = typed,
            onValueChange = { typed = it },
            modifier = Modifier.fillMaxWidth(),
            singleLine = true,
            textStyle = MaterialTheme.typography.bodyLarge,
        )
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
            Tap("Lưu file", true, fill = false, modifier = Modifier.weight(1f)) { activity.shareBackup() }
            Tap("Chia sẻ", false, fill = false, modifier = Modifier.weight(1f)) { activity.shareExport() }
        }
        Quiet("Chọn file") { activity.pickBackup() }
        if (note.isNotEmpty()) Body(note)
    }
}

private fun keyQr(text: String): ImageBitmap {
    val matrix = QRCodeWriter().encode(text, BarcodeFormat.QR_CODE, 480, 480)
    val bitmap = Bitmap.createBitmap(480, 480, Bitmap.Config.RGB_565)
    for (x in 0 until 480) {
        for (y in 0 until 480) {
            bitmap.setPixel(x, y, if (matrix.get(x, y)) android.graphics.Color.BLACK else android.graphics.Color.WHITE)
        }
    }
    return bitmap.asImageBitmap()
}

internal fun noteOf(face: CoursePack.Face): ProgressDb.NotebookRow {
    val row = ProgressDb.NotebookRow()
    row.wordKey = face.id
    row.word = face.word
    row.ipa = face.ipa
    row.pos = face.pos
    row.vi = face.vi
    row.example = face.example
    return row
}

internal fun trackList(json: String): List<String> {
    val parsed = try {
        jsonStrings(json)
    } catch (_: Exception) {
        emptyList()
    }
    return parsed.ifEmpty { listOf("foundation") }
}

internal fun isOpen(
    lessons: List<CoursePack.Lesson>,
    unitId: String,
    track: String,
    start: CoursePack.Lesson?,
    passed: Set<String>,
): Boolean {
    val index = lessons.indexOfFirst { it.id == unitId }
    if (index < 0) return false
    if (track != "foundation" && track != "cefr") return true
    if (index <= startIndex(lessons, start)) return true
    val previous = lessons.getOrNull(index - 1) ?: return true
    return passed.contains(previous.id)
}

private fun startIndex(lessons: List<CoursePack.Lesson>, start: CoursePack.Lesson?): Int {
    if (start == null) return 0
    val direct = lessons.indexOfFirst { it.id == start.id }
    if (direct >= 0) return direct
    if (lessons.isEmpty()) return 0
    val lastRank = levelRank[lessons.last().level] ?: 0
    val startRank = levelRank[start.level] ?: 0
    if (lastRank < startRank) return lessons.lastIndex
    val next = lessons.indexOfFirst { (levelRank[it.level] ?: 0) >= startRank }
    return if (next >= 0) next else 0
}

internal fun nextLesson(pack: CoursePack, profile: ProgressDb.Profile, passed: Set<String>): CoursePack.Lesson? {
    val start = pack.lesson(profile.startUnitId)
    for (track in trackList(profile.tracksJson)) {
        val lessons = pack.lessons(track)
        for (lesson in lessons) {
            if (passed.contains(lesson.id) || !isOpen(lessons, lesson.id, track, start, passed)) continue
            return lesson
        }
    }
    return null
}

private fun homeSnap(activity: MainActivity, pack: CoursePack): HomeSnap {
    val profile = activity.store().readProfile()
    val passed = activity.store().passedIds().toSet()
    val due = activity.store().readCards().count { it.due <= System.currentTimeMillis() }
    val drafts=activity.getSharedPreferences("practice-v1",0)
    val start=pack.lesson(profile.startUnitId)
    val resume=trackList(profile.tracksJson).flatMap { track ->
        val lessons=pack.lessons(track)
        lessons.mapNotNull { unit ->
            val raw=drafts.getString(profile.keyId+":"+unit.id,null) ?: return@mapNotNull null
            if(!isOpen(lessons,unit.id,track,start,passed)) return@mapNotNull null
            val saved=runCatching {JSONObject(raw)}.getOrNull() ?: return@mapNotNull null
            unit to saved.optLong("updated")
        }
    }.maxByOrNull { it.second }?.first
    val next = resume ?: nextLesson(pack, profile, passed)
    val mistakes = activity.store().openMistakes()
    return HomeSnap(
        profile.keyId, resume!=null,
        activity.store().weeklyWins(),
        if(profile.studiedOn.isNotBlank() && profile.studiedOn<java.time.LocalDate.now().minusDays(6).toString()) 5
        else if(profile.studiedOn==java.time.LocalDate.now().toString()) (profile.dailyMinutes-profile.secondsToday/60).coerceAtLeast(5) else profile.dailyMinutes,
        profile.displayName,
        activity.store().liveStreak(),
        (profile.secondsToday / 60.0).roundToInt(),
        profile.dailyMinutes,
        due,
        next?.titleVi,
        next?.id,
        mistakes.size,
        profile.streakFreezes,
        activity.store().canFreeze(),
    )
}

private fun cardQueue(store: ProgressDb, pack: CoursePack, profile: ProgressDb.Profile): List<Pair<ProgressDb.CardRow?, CoursePack.Face>> {
    val cards = store.readCards()
    val now = System.currentTimeMillis()
    val due = cards.filter { it.due <= now }
    if (due.isNotEmpty()) {
        return due.map { card ->
            val face = pack.word(card.wordKey) ?: CoursePack.Face(card.wordKey, card.word, "", "", card.vi, "", "")
            card to face
        }
    }
    val known = cards.map { it.wordKey }.toSet()
    val passed = store.passedIds().toSet()
    val next = nextLesson(pack, profile, passed)
    val lists = if (next != null) listOf(next.words) else pack.lessons("foundation").map { it.words }
    val limit = profile.dailyWords.coerceIn(1, 30)
    val ids = ArrayList<String>()
    for (list in lists) {
        for (id in list) {
            if (known.contains(id)) continue
            ids.add(id)
            if (ids.size >= limit) break
        }
        if (ids.size >= limit) break
    }
    return pack.words(ids).map { null to it }
}

internal fun cardOf(row: ProgressDb.CardRow) = Fsrs.Card(
    due = row.due,
    stability = row.stability,
    difficulty = row.difficulty,
    scheduledDays = row.scheduledDays,
    learningSteps = row.learningSteps,
    reps = row.reps,
    lapses = row.lapses,
    state = row.state,
    lastReview = row.lastReview,
)
