package app.wiuedu.learn

import org.json.JSONArray
import java.text.Normalizer
import java.time.LocalDate
import java.util.Locale

internal data class BadgeCopy(val id: String, val name: String, val desc: String)

internal object LocalRules {
    const val PASTE_LIMIT = 20_000

    val BADGES: List<BadgeCopy> = listOf(
        BadgeCopy("placement", "Biết mình đang ở đâu", "Làm xong bài xếp lớp."),
        BadgeCopy("lesson", "Bài đầu tiên", "Vượt một bài kiểm tra cuối unit."),
        BadgeCopy("streak7", "Bảy ngày", "Học bảy ngày liên tiếp."),
        BadgeCopy("words50", "Năm mươi từ", "Ôn đủ 50 thẻ."),
        BadgeCopy("speak", "Lên tiếng", "Đọc một câu trước micro."),
        BadgeCopy("write", "Cây bút", "Nộp một bài viết."),
        BadgeCopy("dictation", "Tai sắc", "Chép chính tả đạt."),
        BadgeCopy("checkpoint", "Vượt ải", "Đạt bài kiểm tra một unit."),
        BadgeCopy("mock", "Vào phòng thi", "Đạt từ 80% một bài thi thử bấm giờ."),
        BadgeCopy("flight", "Phi công ngôn ngữ", "Ghép đúng ba câu."),
        BadgeCopy("pairs", "Đôi bạn từ vựng", "Ghép đúng bốn cặp từ."),
        BadgeCopy("gap", "Thám tử từ vựng", "Điền ba từ còn thiếu."),
        BadgeCopy("daily", "Một ngày trọn vẹn", "Hoàn thành ba thử thách trong một ngày."),
    )

    private val day = Regex("\\d{4}-\\d{2}-\\d{2}")

    @JvmStatic
    fun isBadge(id: String?): Boolean = id != null && BADGES.any { it.id == id }

    @JvmStatic
    fun previousDay(day: String): String = LocalDate.parse(day).minusDays(1).toString()

    @JvmStatic
    fun streakCount(studyDays: Collection<String>, protectedDays: Collection<String>, today: String): Int {
        val have = HashSet<String>(studyDays.size + protectedDays.size)
        have.addAll(studyDays)
        have.addAll(protectedDays)
        var cursor = today
        if (!have.contains(cursor)) {
            cursor = previousDay(today)
            if (!have.contains(cursor)) return 0
        }
        var count = 0
        while (have.contains(cursor)) {
            count += 1
            cursor = previousDay(cursor)
        }
        return count
    }

    @JvmStatic
    fun canFreeze(studyDays: Collection<String>, protectedDays: Collection<String>, freezes: Int, today: String): Boolean {
        if (freezes <= 0) return false
        val yesterday = previousDay(today)
        val before = previousDay(yesterday)
        val studied = HashSet(studyDays)
        val frozen = HashSet(protectedDays)
        return !studied.contains(yesterday) &&
            !frozen.contains(yesterday) &&
            (studied.contains(before) || frozen.contains(before))
    }

    @JvmStatic
    fun parseDays(raw: String?): ArrayList<String> {
        val out = ArrayList<String>()
        if (raw.isNullOrBlank()) return out
        try {
            val array = JSONArray(raw)
            for (index in 0 until array.length()) {
                val value = array.optString(index)
                if (day.matches(value)) out.add(value)
            }
        } catch (_: Exception) {
            return ArrayList()
        }
        return out
    }

    @JvmStatic
    fun slugWord(value: String): String {
        val folded = Normalizer.normalize(value.lowercase(Locale.ROOT), Normalizer.Form.NFKD)
        return folded.replace(Regex("[^a-z0-9]+"), "-").replace(Regex("^-|-$"), "")
    }

    @JvmStatic
    fun customKey(word: String): String {
        val slug = slugWord(word)
        if (slug.isEmpty()) return ""
        return "c:$slug"
    }
}
