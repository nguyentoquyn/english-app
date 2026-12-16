package app.wiuedu.learn

import android.content.Context
import android.database.Cursor
import android.database.sqlite.SQLiteDatabase
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.text.Normalizer
import java.util.Locale

class CoursePack private constructor(private val db: SQLiteDatabase) {
    data class Face(
        val id: String,
        val word: String,
        val ipa: String,
        val pos: String,
        val vi: String,
        val example: String,
        val level: String,
    )

    data class Lesson(
        val id: String,
        val track: String,
        val level: String,
        val titleVi: String,
        val goal: String,
        val words: List<String>,
        val grammarSlug: String,
        val readingId: String,
    )

    data class Line(val speaker: String, val line: String, val vi: String)
    data class Paper(
        val id: String,
        val title: String,
        val minutes: Int,
        val blurb: String,
        val activityIds: List<String>,
        val pointEach: Double,
    )

    data class GrammarHead(val slug: String, val level: String, val titleVi: String)
    data class GrammarDetail(
        val slug: String,
        val level: String,
        val titleVi: String,
        val titleEn: String,
        val summary: String,
        val formula: String,
        val signals: List<String>,
        val paragraphs: List<String>,
        val examples: List<Pair<String, String>>,
        val wrong: String,
        val right: String,
        val why: String,
        val exerciseIds: List<String>,
    )

    data class PassageHead(val id: String, val level: String, val titleVi: String)
    data class PassageDetail(
        val id: String,
        val level: String,
        val title: String,
        val titleVi: String,
        val text: String,
        val questionIds: List<String>,
    )

    data class PromptRow(
        val id: String,
        val level: String,
        val kind: String,
        val titleVi: String,
        val prompt: String,
        val minWords: Int,
        val hint: String,
        val keywords: List<String>,
        val model: String,
    )

    data class IpaRow(val symbol: String, val example: String, val vi: String, val group: String)
    data class PackRow(val id: String, val title: String, val note: String, val activityIds: List<String>)
    data class ClipHead(val id: String, val titleVi: String, val level: String)
    data class ClipCue(val en: String, val vi: String)
    data class ListenHead(val id: String, val level: String, val titleVi: String)

    fun close() {
        db.close()
    }

    fun lessons(track: String): List<Lesson> {
        val ids = query("SELECT unit_id FROM track_unit WHERE track = ? ORDER BY sort_order", arrayOf(track)) { it.str("unit_id") }
        if (ids.isEmpty()) return emptyList()
        val byId = lessonsByIds(ids).associateBy { it.id }
        return ids.mapNotNull { byId[it] }
    }

    fun lesson(id: String): Lesson? = lessonsByIds(listOf(id)).firstOrNull()

    fun word(id: String): Face? {
        return query(
            "SELECT id, word, ipa, pos, vi, example, level FROM word WHERE id = ? LIMIT 1",
            arrayOf(id),
            ::face,
        ).firstOrNull()
    }

    fun wordByText(raw: String): Face? {
        val folded = fold(raw)
        if (folded.isEmpty()) return null
        return query(
            "SELECT id, word, ipa, pos, vi, example, level FROM word WHERE word_fold = ? LIMIT 1",
            arrayOf(folded),
            ::face,
        ).firstOrNull()
    }

    fun words(ids: List<String>): List<Face> {
        if (ids.isEmpty()) return emptyList()
        val byId = HashMap<String, Face>()
        ids.chunked(80).forEach { chunk ->
            val marks = chunk.joinToString(",") { "?" }
            query(
                "SELECT id, word, ipa, pos, vi, example, level FROM word WHERE id IN ($marks)",
                chunk.toTypedArray(),
                ::face,
            ).forEach { byId[it.id] = it }
        }
        return ids.mapNotNull { byId[it] }
    }

    fun newFaces(level: String, seen: Set<String>, prefer: List<String>, limit: Int): List<Face> {
        if (limit <= 0) return emptyList()
        val ids = ArrayList<String>()
        fun push(id: String): Boolean {
            if (id.isEmpty() || seen.contains(id) || ids.contains(id)) return false
            ids.add(id)
            return ids.size >= limit
        }
        for (id in prefer) if (push(id)) return words(ids)
        for (step in nearLevels(level)) {
            val rows = query("SELECT id FROM word WHERE level = ?", arrayOf(step)) { it.str("id") }
            for (id in rows) if (push(id)) return words(ids)
        }
        return words(ids)
    }

    private fun nearLevels(level: String): List<String> {
        val levels = listOf("A1", "A2", "B1", "B2", "C1")
        val start = levels.indexOf(level).coerceAtLeast(0)
        val order = ArrayList<String>()
        order.add(levels[start])
        var distance = 1
        while (order.size < levels.size) {
            if (start - distance >= 0) order.add(levels[start - distance])
            if (start + distance < levels.size) order.add(levels[start + distance])
            distance += 1
        }
        return order
    }

    fun search(raw: String): List<Face> {
        val tokens = fold(raw).split(Regex("[^a-z0-9']+")).filter { it.isNotEmpty() }.take(6)
        if (tokens.isEmpty()) return emptyList()
        val match = tokens.joinToString(" ") { token -> "\"${token.replace("\"", "")}\"*" }
        return try {
            query(
                """SELECT w.id, w.word, w.ipa, w.pos, w.vi, w.example, w.level
                   FROM word_fts JOIN word w ON w.rowid = word_fts.rowid
                   WHERE word_fts MATCH ? LIMIT 30""",
                arrayOf(match),
                ::face,
            )
        } catch (_: Exception) {
            emptyList()
        }
    }

    fun activityIds(unitId: String, phase: String): List<String> {
        return query(
            "SELECT activity_id FROM unit_activity WHERE unit_id = ? AND phase = ? ORDER BY sort_order",
            arrayOf(unitId, phase),
        ) { it.str("activity_id") }
    }

    fun activity(id: String): JSONObject? = activities(listOf(id)).firstOrNull()

    fun activities(ids: List<String>): List<JSONObject> {
        if (ids.isEmpty()) return emptyList()
        val byId = HashMap<String, JSONObject>()
        ids.distinct().chunked(80).forEach { chunk ->
            val marks = chunk.joinToString(",") { "?" }
            query("SELECT id, body FROM activity WHERE id IN ($marks)", chunk.toTypedArray()) { cursor ->
                val id = cursor.str("id")
                byId[id] = JSONObject(cursor.str("body"))
            }
        }
        return ids.mapNotNull { byId[it] }
    }

    fun papers(): List<Paper> {
        val heads = query(
            "SELECT id, title, minutes, blurb, point_each FROM paper ORDER BY sort_order",
        ) { cursor ->
            Paper(
                cursor.str("id"),
                cursor.str("title"),
                cursor.int("minutes"),
                cursor.str("blurb"),
                emptyList(),
                cursor.dbl("point_each"),
            )
        }
        return heads.map { paper ->
            paper.copy(
                activityIds = query(
                    "SELECT activity_id FROM paper_activity WHERE paper_id = ? ORDER BY sort_order",
                    arrayOf(paper.id),
                ) { it.str("activity_id") },
            )
        }
    }

    fun paper(id: String): Paper? = papers().find { it.id == id }

    fun dialogue(unitId: String): List<Line> {
        return query(
            "SELECT speaker, line, vi FROM dialogue WHERE unit_id = ? ORDER BY sort_order",
            arrayOf(unitId),
        ) { Line(it.str("speaker"), it.str("line"), it.str("vi")) }
    }

    fun listenHeads(): List<ListenHead> {
        return query(
            """SELECT id, level, title_vi FROM unit
               WHERE id IN (SELECT unit_id FROM dialogue)
                  OR id IN (
                    SELECT unit_activity.unit_id FROM unit_activity
                    JOIN activity ON activity.id = unit_activity.activity_id
                    WHERE activity.type = 'listen'
                  )
               ORDER BY sort_order""",
        ) { ListenHead(it.str("id"), it.str("level"), it.str("title_vi")) }
    }

    fun listenIds(unitId: String): List<String> {
        return query(
            """SELECT activity.id AS id FROM unit_activity
               JOIN activity ON activity.id = unit_activity.activity_id
               WHERE unit_activity.unit_id = ? AND activity.type = 'listen'
               ORDER BY unit_activity.sort_order""",
            arrayOf(unitId),
        ) { it.str("id") }
    }

    fun grammars(): List<GrammarHead> {
        return query("SELECT slug, level, title_vi FROM grammar ORDER BY sort_order") {
            GrammarHead(it.str("slug"), it.str("level"), it.str("title_vi"))
        }
    }

    fun grammar(slug: String): GrammarDetail? {
        val row = query(
            """SELECT slug, level, title_vi, title_en, summary, formula, signals, paragraphs, examples,
                      mistake_wrong, mistake_right, mistake_why
               FROM grammar WHERE slug = ? LIMIT 1""",
            arrayOf(slug),
        ) { cursor ->
            val examples = JSONArray(cursor.str("examples"))
            val pairs = List(examples.length()) { index ->
                val item = examples.getJSONObject(index)
                item.optString("en") to item.optString("vi")
            }
            GrammarDetail(
                cursor.str("slug"),
                cursor.str("level"),
                cursor.str("title_vi"),
                cursor.str("title_en"),
                cursor.str("summary"),
                cursor.str("formula"),
                jsonStrings(cursor.str("signals")),
                jsonStrings(cursor.str("paragraphs")),
                pairs,
                cursor.str("mistake_wrong"),
                cursor.str("mistake_right"),
                cursor.str("mistake_why"),
                emptyList(),
            )
        }.firstOrNull() ?: return null
        return row.copy(
            exerciseIds = query(
                "SELECT activity_id FROM grammar_exercise WHERE slug = ? ORDER BY sort_order",
                arrayOf(slug),
            ) { it.str("activity_id") },
        )
    }

    fun passages(): List<PassageHead> {
        return query("SELECT id, level, title_vi FROM passage ORDER BY sort_order") {
            PassageHead(it.str("id"), it.str("level"), it.str("title_vi"))
        }
    }

    fun passage(id: String): PassageDetail? {
        val row = query(
            "SELECT id, level, title, title_vi, body FROM passage WHERE id = ? LIMIT 1",
            arrayOf(id),
        ) { cursor ->
            PassageDetail(
                cursor.str("id"),
                cursor.str("level"),
                cursor.str("title"),
                cursor.str("title_vi"),
                cursor.str("body"),
                emptyList(),
            )
        }.firstOrNull() ?: return null
        return row.copy(
            questionIds = query(
                "SELECT activity_id FROM passage_question WHERE passage_id = ? ORDER BY sort_order",
                arrayOf(id),
            ) { it.str("activity_id") },
        )
    }

    fun prompts(): List<PromptRow> {
        val ids = query("SELECT id FROM prompt ORDER BY sort_order") { it.str("id") }
        return ids.mapNotNull { prompt(it) }
    }

    fun prompt(id: String): PromptRow? {
        return query(
            """SELECT id, level, kind, title_vi, prompt, min_words, hint, keywords, model
               FROM prompt WHERE id = ? LIMIT 1""",
            arrayOf(id),
        ) { cursor ->
            PromptRow(
                cursor.str("id"),
                cursor.str("level"),
                cursor.str("kind"),
                cursor.str("title_vi"),
                cursor.str("prompt"),
                cursor.int("min_words"),
                cursor.str("hint"),
                jsonStrings(cursor.str("keywords")),
                cursor.str("model"),
            )
        }.firstOrNull()
    }

    fun placementIds(): List<String> {
        return query("SELECT activity_id FROM placement ORDER BY sort_order") { it.str("activity_id") }
    }

    fun startUnit(level: String): String {
        return query("SELECT unit_id FROM level_start WHERE level = ? LIMIT 1", arrayOf(level)) { it.str("unit_id") }
            .firstOrNull() ?: "a1-hello"
    }

    fun ipa(): List<IpaRow> {
        return query("SELECT symbol, example, vi, grp FROM ipa ORDER BY sort_order") {
            IpaRow(it.str("symbol"), it.str("example"), it.str("vi"), it.str("grp"))
        }
    }

    fun packs(): List<PackRow> {
        val heads = query("SELECT id, title, note FROM practice_pack ORDER BY sort_order") { cursor ->
            PackRow(cursor.str("id"), cursor.str("title"), cursor.str("note"), emptyList())
        }
        return heads.map { pack ->
            pack.copy(
                activityIds = query(
                    "SELECT activity_id FROM pack_activity WHERE pack_id = ? ORDER BY sort_order",
                    arrayOf(pack.id),
                ) { it.str("activity_id") },
            )
        }
    }

    fun pack(id: String): PackRow? = packs().find { it.id == id }

    fun clips(): List<ClipHead> {
        return query("SELECT id, title_vi, level FROM clip ORDER BY sort_order") {
            ClipHead(it.str("id"), it.str("title_vi"), it.str("level"))
        }
    }

    fun cues(id: String): List<ClipCue> {
        return query("SELECT en, vi FROM clip_cue WHERE clip_id = ? ORDER BY sort_order", arrayOf(id)) {
            ClipCue(it.str("en"), it.str("vi"))
        }
    }

    fun bathLines(): List<Line> {
        return query(
            """SELECT dialogue.speaker AS speaker, dialogue.line AS line, dialogue.vi AS vi
               FROM dialogue JOIN unit ON unit.id = dialogue.unit_id
               WHERE unit.level = 'A1' AND dialogue.line != '' AND dialogue.vi != ''
               ORDER BY unit.sort_order, dialogue.sort_order LIMIT 16""",
        ) { Line(it.str("speaker"), it.str("line"), it.str("vi")) }
    }

    private fun face(cursor: Cursor) = Face(
        cursor.str("id"),
        cursor.str("word"),
        cursor.str("ipa"),
        cursor.str("pos"),
        cursor.str("vi"),
        cursor.str("example"),
        cursor.str("level"),
    )

    private fun lessonsByIds(ids: List<String>): List<Lesson> {
        if (ids.isEmpty()) return emptyList()
        val marks = ids.joinToString(",") { "?" }
        return query(
            """SELECT id, track, level, title_vi, goal, words, grammar_slug, reading_id
               FROM unit WHERE id IN ($marks)""",
            ids.toTypedArray(),
        ) { cursor ->
            Lesson(
                cursor.str("id"),
                cursor.str("track"),
                cursor.str("level"),
                cursor.str("title_vi"),
                cursor.str("goal"),
                jsonStrings(cursor.str("words")),
                cursor.str("grammar_slug"),
                cursor.str("reading_id"),
            )
        }
    }

    private fun <T> query(sql: String, args: Array<String> = emptyArray(), map: (Cursor) -> T): List<T> {
        val cursor = db.rawQuery(sql, args)
        cursor.use {
            val out = ArrayList<T>(it.count)
            while (it.moveToNext()) out.add(map(it))
            return out
        }
    }

    companion object {
        const val VERSION = "4"

        fun open(context: Context): CoursePack {
            val target = context.getDatabasePath("course.db")
            target.parentFile?.mkdirs()
            if (!target.exists() || versionOf(target) != VERSION) {
                if (target.exists() && !target.delete()) target.writeText("")
                context.assets.open("study/course.db").use { input ->
                    FileOutputStream(target).use { output -> input.copyTo(output) }
                }
            }
            var db = SQLiteDatabase.openDatabase(target.absolutePath, null, SQLiteDatabase.OPEN_READONLY)
            if (!ftsReady(db)) {
                db.close()
                val writable = SQLiteDatabase.openDatabase(target.absolutePath, null, SQLiteDatabase.OPEN_READWRITE)
                writable.execSQL("DROP TABLE IF EXISTS word_fts")
                writable.execSQL(
                    """CREATE VIRTUAL TABLE word_fts USING fts5(
                        word_fold, vi_fold, example_fold,
                        content='word', content_rowid='rowid', tokenize='unicode61')""",
                )
                writable.execSQL("INSERT INTO word_fts(word_fts) VALUES('rebuild')")
                writable.close()
                db = SQLiteDatabase.openDatabase(target.absolutePath, null, SQLiteDatabase.OPEN_READONLY)
            }
            return CoursePack(db)
        }

        private fun versionOf(file: File): String {
            return try {
                val db = SQLiteDatabase.openDatabase(file.absolutePath, null, SQLiteDatabase.OPEN_READONLY)
                val cursor = db.rawQuery("SELECT value FROM meta WHERE key = 'version'", null)
                val version = if (cursor.moveToFirst()) cursor.getString(0) else ""
                cursor.close()
                db.close()
                version
            } catch (_: Exception) {
                ""
            }
        }

        private fun ftsReady(db: SQLiteDatabase): Boolean {
            return try {
                val cursor = db.rawQuery("SELECT rowid FROM word_fts LIMIT 1", null)
                cursor.close()
                true
            } catch (_: Exception) {
                false
            }
        }
    }
}

private fun Cursor.str(name: String) = getString(getColumnIndexOrThrow(name)) ?: ""
private fun Cursor.int(name: String) = getInt(getColumnIndexOrThrow(name))
private fun Cursor.dbl(name: String) = getDouble(getColumnIndexOrThrow(name))

internal fun jsonStrings(text: String?): List<String> {
    if (text.isNullOrBlank()) return emptyList()
    val array = JSONArray(text)
    return List(array.length()) { index -> array.optString(index) }
}

internal fun fold(value: String): String {
    val replaced = value.replace('đ', 'd').replace('Đ', 'D')
    val normalized = Normalizer.normalize(replaced, Normalizer.Form.NFD)
    return normalized.replace(Regex("\\p{M}"), "").lowercase(Locale.ROOT)
}

fun gradeActivity(activity: JSONObject, response: String): Pair<Boolean, String> {
    val type = activity.optString("type")
    if (type == "choice" || type == "listen") {
        val index = response.trim().toIntOrNull() ?: -1
        val options = activity.optJSONArray("options")
        val expected = options?.optString(activity.optInt("answer", -1)) ?: ""
        return (index == activity.optInt("answer", -1)) to expected
    }
    if (type == "fill") {
        val got = norm(response)
        val answers = activity.optJSONArray("answers")
        val expected = answers?.optString(0) ?: ""
        var correct = false
        if (answers != null) {
            for (i in 0 until answers.length()) if (norm(answers.optString(i)) == got) correct = true
        }
        return correct to expected
    }
    if (type == "order" || type == "fix") {
        val expected = activity.optString("answer")
        return (norm(response) == norm(expected)) to expected
    }
    if (type == "bool") {
        val yes = Regex("^(dung|true|1|yes|đúng)$", RegexOption.IGNORE_CASE).matches(norm(response))
        val answer = activity.optBoolean("answer", false)
        return (yes == answer) to if (answer) "Đúng" else "Sai"
    }
    if (type == "sort") {
        val lines = activity.optJSONArray("lines").strings()
        return (norm(response) == norm(lines.joinToString(" "))) to lines.joinToString(" / ")
    }
    if (type == "match") return (response == "complete") to "Nối hết các cặp"
    if (type == "dictation") return (overlap(activity.optString("say"), response) >= 0.8) to activity.optString("say")
    if (type == "speak") return (overlap(activity.optString("say"), response) >= 0.7) to activity.optString("say")
    val minWords = activity.optInt("minWords", 1)
    return (tokens(response).size >= minWords) to "Ít nhất $minWords từ"
}

fun norm(value: String): String {
    return value.trim().lowercase(Locale.ROOT)
        .replace('’', '\'')
        .replace('‘', '\'')
        .replace('“', '"')
        .replace('”', '"')
        .replace(Regex("[.,!?;:]"), "")
        .replace(Regex("\\s+"), " ")
}

fun tokens(value: String) = norm(value).split(" ").filter { it.isNotEmpty() }

fun overlap(target: String, heard: String): Double {
    val expected = tokens(target)
    val got = tokens(heard).toMutableList()
    if (expected.isEmpty()) return 0.0
    var hit = 0
    for (word in expected) {
        val index = got.indexOf(word)
        if (index >= 0) {
            got[index] = ""
            hit += 1
        }
    }
    return hit.toDouble() / expected.size
}

fun levelFromScore(correct: Int): String {
    if (correct <= 6) return "A1"
    if (correct <= 11) return "A2"
    if (correct <= 16) return "B1"
    if (correct <= 20) return "B2"
    return "C1"
}

internal fun JSONArray?.strings(): List<String> {
    if (this == null) return emptyList()
    return List(length()) { index -> optString(index) }
}
