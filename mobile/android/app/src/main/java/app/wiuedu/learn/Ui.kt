package app.wiuedu.learn

import androidx.compose.foundation.clickable
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.ui.draw.clip
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.runtime.remember
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.ui.draw.scale
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlin.coroutines.resume

internal val Teal = Color(0xFF0F6E68)
internal val TealDeep = Color(0xFF0B4F4B)
internal val Paper = Color(0xFFF8FAFC)
internal val Ink = Color(0xFF1C2430)
internal val Muted = Color(0xFF5C6778)
internal val Foam = Color(0xFFE7F3F1)
internal val White = Color(0xFFFFFFFF)
private val PaperDark = Color(0xFF12181C)
private val InkDark = Color(0xFFF8FAFC)
private val MutedDark = Color(0xFFA8B3C2)
internal val FoamDark = Color(0xFF1E3330)

internal val BodyFont = FontFamily(Font(R.font.bevietnampro_regular, FontWeight.Normal))
internal val ReadFont = FontFamily.Serif

internal data class Look(val dark: Boolean, val scale: Float, val showIpa: Boolean, val accent: String)

internal val LocalLook = staticCompositionLocalOf { Look(false, 1f, true, "us") }

internal fun lookOf(profile: ProgressDb.Profile?): Look {
    if (profile == null) return Look(false, 1f, true, "us")
    val scale = when (profile.fontSize) {
        "sm" -> 0.9f
        "lg" -> 1.2f
        "md" -> 1f
        else -> 1f
    }
    return Look(profile.theme == "dark", scale, profile.showIpa, if (profile.accent == "uk") "uk" else "us")
}

internal sealed interface Page {
    data object Home : Page
    data class TimedReview(val minutes:Int,val errors:Boolean) : Page
    data object Cards : Page
    data object Path : Page
    data class UnitRun(val id: String) : Page
    data object Book : Page
    data object Exams : Page
    data class PaperRun(val id: String) : Page
    data object Key : Page
    data object Tutor : Page
    data object More : Page
    data object Profile : Page
    data object Mistakes : Page
    data object Placement : Page
    data object GrammarList : Page
    data class GrammarRun(val slug: String) : Page
    data object ReadingList : Page
    data class ReadingRun(val id: String) : Page
    data object ListenList : Page
    data class ListenRun(val id: String) : Page
    data object Progress : Page
    data object Notebook : Page
    data object WritingList : Page
    data class WritingRun(val id: String) : Page
    data object IpaChart : Page
    data object Bath : Page
    data object PackList : Page
    data class PackRun(val id: String) : Page
    data object ClipList : Page
    data class ClipRun(val id: String) : Page
    data object Review : Page
    data object PasteList : Page
    data object PasteEdit : Page
    data class PasteRun(val id: String) : Page
    data object CustomWord : Page
}

internal fun taskTitle(page: Page): String = when (page) {
    is Page.TimedReview -> "Ôn tập · "+page.minutes+" phút"
    Page.Home, Page.Cards, Page.Path, Page.Book, Page.Exams -> "Wiuedu"
    is Page.UnitRun -> "Bài học"
    is Page.PaperRun -> "Đề thi"
    Page.Key -> "Key ID"
    Page.Tutor -> "Gia sư"
    Page.More -> "Thêm"
    Page.Profile -> "Hồ sơ"
    Page.Mistakes -> "Ôn lỗi"
    Page.Placement -> "Xếp lớp"
    Page.GrammarList, is Page.GrammarRun -> "Ngữ pháp"
    Page.ReadingList, is Page.ReadingRun -> "Đọc"
    Page.ListenList, is Page.ListenRun -> "Nghe"
    Page.Progress -> "Tiến bộ"
    Page.Notebook -> "Sổ từ đã lưu"
    Page.WritingList, is Page.WritingRun -> "Viết"
    Page.IpaChart -> "IPA"
    Page.Bath -> "Tắm ngôn ngữ"
    Page.PackList, is Page.PackRun -> "Gói luyện"
    Page.ClipList, is Page.ClipRun -> "Clip"
    Page.Review -> "Ôn tập"
    Page.PasteList, Page.PasteEdit, is Page.PasteRun -> "Bài đọc dán"
    Page.CustomWord -> "Thêm từ"
}

internal fun levelChosen(level: String, chip: String) = chip == "Tất cả" || level == chip

internal fun skillOf(page: Page): Pair<String, String>? = when (page) {
    Page.Home -> "study" to "home"
    is Page.TimedReview -> if(page.errors) "study" to "errors" else "vocab" to "cards"
    Page.Cards -> "vocab" to "cards"
    Page.Path -> "study" to "path"
    is Page.UnitRun -> "grammar" to page.id
    Page.Book -> "vocab" to "book"
    Page.Exams -> "exam" to "list"
    is Page.PaperRun -> "exam" to page.id
    Page.Key -> null
    Page.Tutor -> null
    Page.More -> null
    Page.Profile -> null
    Page.Mistakes -> "grammar" to "mistakes"
    Page.Placement -> "grammar" to "placement"
    Page.GrammarList -> "grammar" to "list"
    is Page.GrammarRun -> "grammar" to page.slug
    Page.ReadingList -> "reading" to "list"
    is Page.ReadingRun -> "reading" to page.id
    Page.ListenList -> "listening" to "list"
    is Page.ListenRun -> "listening" to page.id
    Page.Progress -> "study" to "progress"
    Page.Notebook -> "vocab" to "notebook"
    Page.WritingList -> "writing" to "list"
    is Page.WritingRun -> "writing" to page.id
    Page.IpaChart -> "pronunciation" to "ipa"
    Page.Bath -> "listening" to "bath"
    Page.PackList -> "grammar" to "packs"
    is Page.PackRun -> "grammar" to page.id
    Page.ClipList -> "listening" to "clips"
    is Page.ClipRun -> "listening" to page.id
    Page.Review -> "study" to "review"
    Page.PasteList -> "reading" to "paste"
    Page.PasteEdit -> "reading" to "paste-new"
    is Page.PasteRun -> "reading" to page.id
    Page.CustomWord -> "vocab" to "custom"
}

internal class ClockState(val skill: String, val itemKey: String) {
    var start: Long = android.os.SystemClock.elapsedRealtime()
}

@Composable
internal fun StudyClock(activity: MainActivity, skill: String, itemKey: String) {
    DisposableEffect(skill, itemKey) {
        val state = LocalHost.replaceClock(skill, itemKey, activity)
        onDispose { LocalHost.dropClock(state, activity) }
    }
}

@Composable
internal fun WiueduTheme(look: Look, content: @Composable () -> Unit) {
    val scheme = if (look.dark) {
        darkColorScheme(
            primary = Teal,
            onPrimary = White,
            background = PaperDark,
            surface = Color(0xFF1C2430),
            onBackground = InkDark,
            onSurface = InkDark,
            onSurfaceVariant = MutedDark,
        )
    } else {
        lightColorScheme(
            primary = Teal,
            onPrimary = White,
            background = Paper,
            surface = White,
            onBackground = Ink,
            onSurface = Ink,
            onSurfaceVariant = Muted,
        )
    }
    MaterialTheme(
        colorScheme = scheme,
        typography = Typography(
            bodyLarge = TextStyle(fontFamily = BodyFont, fontSize = (16 * look.scale).sp, color = scheme.onBackground),
            titleLarge = TextStyle(fontFamily = ReadFont, fontSize = (28 * look.scale).sp, color = scheme.onBackground),
            labelLarge = TextStyle(fontFamily = BodyFont, fontWeight = FontWeight.SemiBold, fontSize = (16 * look.scale).sp),
        ),
        content = content,
    )
}

@Composable
internal fun Title(text: String, size: Int = 28) {
    val scale = LocalLook.current.scale
    Text(text, fontFamily = ReadFont, fontSize = (size * scale).sp, color = MaterialTheme.colorScheme.onBackground)
}

@Composable
internal fun Body(text: String, muted: Boolean = false) {
    val scale = LocalLook.current.scale
    val color = if (muted) MaterialTheme.colorScheme.onSurfaceVariant else MaterialTheme.colorScheme.onBackground
    Text(text, fontFamily = BodyFont, fontSize = (16 * scale).sp, lineHeight=(25 * scale).sp, color = color)
}

@Composable
internal fun Tap(
    label: String,
    primary: Boolean,
    fill: Boolean = true,
    enabled: Boolean = true,
    modifier: Modifier = Modifier,
    onClick: () -> Unit,
) {
    val look = LocalLook.current
    val foam = if (look.dark) FoamDark else Foam
    val interactions = remember { MutableInteractionSource() }
    val pressed = interactions.collectIsPressedAsState().value
    val zoom = animateFloatAsState(if(pressed) .956f else 1f,label="press")
    Button(
        interactionSource = interactions,
        elevation = ButtonDefaults.buttonElevation(defaultElevation=4.dp,pressedElevation=0.dp),
        onClick = onClick,
        enabled = enabled,
        modifier = modifier.scale(zoom.value).then(if (fill) Modifier.fillMaxWidth() else Modifier).heightIn(min = 48.dp),
        shape = RoundedCornerShape(17.dp),
        colors = ButtonDefaults.buttonColors(
            containerColor = if (primary) Teal else foam,
            contentColor = if (primary) White else MaterialTheme.colorScheme.onBackground,
            disabledContainerColor = foam,
            disabledContentColor = MaterialTheme.colorScheme.onSurfaceVariant,
        ),
    ) {
        Text(label, fontFamily = BodyFont, fontWeight = FontWeight.SemiBold, textAlign = TextAlign.Center)
    }
}

@Composable
internal fun Quiet(label: String, enabled: Boolean = true, onClick: () -> Unit) {
    Tap(label, false, enabled = enabled, onClick = onClick)
}

@Composable
internal fun Stack(content: @Composable () -> Unit) {
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        content()
    }
}

@Composable
internal fun ScreenScroll(content: @Composable () -> Unit) {
    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        content()
    }
}

@Composable
internal fun Line(label: String, enabled: Boolean = true, onClick: (() -> Unit)? = null) {
    val scale = LocalLook.current.scale
    val color = if (enabled) MaterialTheme.colorScheme.onBackground else MaterialTheme.colorScheme.onSurfaceVariant
    Text(
        label,
        modifier = Modifier
            .fillMaxWidth()
            .then(if(onClick!=null) Modifier.clip(RoundedCornerShape(18.dp)).background(MaterialTheme.colorScheme.surface)
                .border(2.dp,if(LocalLook.current.dark) FoamDark else Color(0xFFDCE8EF),RoundedCornerShape(18.dp)) else Modifier)
            .then(if (enabled && onClick != null) Modifier.clickable(onClick = onClick) else Modifier)
            .padding(horizontal=if(onClick==null) 0.dp else 14.dp,vertical = 14.dp),
        fontFamily = BodyFont,
        fontSize = (16 * scale).sp,
        color = color,
    )
}

@Composable
internal fun LevelChips(selected: String, onPick: (String) -> Unit) {
    Row(
        Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        listOf("Tất cả", "A1", "A2", "B1", "B2", "C1").forEach { label ->
            Tap(label, label == selected, fill = false) { onPick(label) }
        }
    }
}

@Composable
internal fun FoamBlock(content: @Composable () -> Unit) {
    Surface(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(16.dp),
        color = if (LocalLook.current.dark) FoamDark else Foam,
    ) {
        Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
            content()
        }
    }
}

internal suspend fun speakAndWait(
    activity: MainActivity,
    text: String,
    accent: String,
    rate: Float,
    vietnamese: Boolean,
) {
    if (text.isBlank()) return
    suspendCancellableCoroutine { cont ->
        var done = false
        fun finish() {
            if (done || !cont.isActive) return
            done = true
            LocalHost.readyListener = null
            LocalHost.failedListener = null
            cont.resume(Unit)
        }
        LocalHost.readyListener = { finish() }
        LocalHost.failedListener = { finish() }
        activity.prepareSpeech(text, accent, rate, vietnamese)
        cont.invokeOnCancellation {
            LocalHost.readyListener = null
            LocalHost.failedListener = null
            activity.stopSpeech()
        }
    }
}

@Composable
internal fun WordBlock(face: CoursePack.Face, onSave: (() -> Unit)? = null) {
    val look = LocalLook.current
    val sound = if (look.showIpa && face.ipa.isNotEmpty()) " /${face.ipa}/" else ""
    Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
        Body("${face.word}$sound")
        Body(face.vi, muted = true)
        if (face.example.isNotEmpty()) Body(face.example, muted = true)
        if (onSave != null) Quiet("Lưu vào sổ") { onSave() }
    }
}
