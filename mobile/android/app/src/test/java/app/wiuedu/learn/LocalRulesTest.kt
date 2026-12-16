package app.wiuedu.learn

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class LocalRulesTest {
    @Test
    fun badgesAreTheWebIds() {
        val ids = LocalRules.BADGES.map { it.id }
        assertEquals(
            listOf("placement", "lesson", "streak7", "words50", "speak", "write", "dictation", "checkpoint", "mock", "flight", "pairs", "gap", "daily"),
            ids,
        )
        assertEquals(13, ids.toSet().size)
        assertTrue(LocalRules.isBadge("mock"))
        assertFalse(LocalRules.isBadge("youtube"))
        assertFalse(LocalRules.isBadge(""))
    }

    @Test
    fun streakCountsARunAndStopsAtAGap() {
        assertEquals(2, LocalRules.streakCount(listOf("2026-12-08", "2026-12-09"), emptyList(), "2026-12-09"))
        assertEquals(1, LocalRules.streakCount(listOf("2026-12-09"), emptyList(), "2026-12-09"))
        assertEquals(1, LocalRules.streakCount(listOf("2026-12-08"), emptyList(), "2026-12-09"))
        assertEquals(0, LocalRules.streakCount(listOf("2026-12-07"), emptyList(), "2026-12-09"))
    }

    @Test
    fun freezeFillsYesterdayAndZeroChargesBreakTheRun() {
        val today = "2026-12-09"
        val study = listOf("2026-12-07")
        assertTrue(LocalRules.canFreeze(study, emptyList(), 2, today))
        assertFalse(LocalRules.canFreeze(study, emptyList(), 0, today))
        assertEquals(0, LocalRules.streakCount(study, emptyList(), today))
        val frozen = listOf("2026-12-08")
        assertEquals(2, LocalRules.streakCount(study, frozen, today))
        assertFalse(LocalRules.canFreeze(study, frozen, 1, today))
        assertEquals(3, LocalRules.streakCount(listOf("2026-12-07", "2026-12-09"), frozen, today))
    }

    @Test
    fun freezeNeedsTheDayBeforeAndAMissedYesterday() {
        val today = "2026-12-09"
        assertFalse(LocalRules.canFreeze(listOf("2026-12-08", "2026-12-07"), emptyList(), 2, today))
        assertFalse(LocalRules.canFreeze(listOf("2026-12-06"), emptyList(), 2, today))
        assertFalse(LocalRules.canFreeze(emptyList(), emptyList(), 2, today))
    }

    @Test
    fun dayStepsAndFreezeLists() {
        assertEquals("2026-02-28", LocalRules.previousDay("2026-03-01"))
        assertEquals("2025-12-31", LocalRules.previousDay("2026-01-01"))
        assertEquals(listOf("2026-12-08"), LocalRules.parseDays("[\"2026-12-08\",\"nope\",1]"))
        assertTrue(LocalRules.parseDays("").isEmpty())
        assertTrue(LocalRules.parseDays("{").isEmpty())
    }

    @Test
    fun customKeysMatchTheWebSlug() {
        assertEquals("hello", LocalRules.slugWord("Hello!"))
        assertEquals("hello-world", LocalRules.slugWord("  Hello   World  "))
        assertEquals("c:hello", LocalRules.customKey("Hello"))
        assertEquals("", LocalRules.customKey("!!!"))
        assertEquals(20_000, LocalRules.PASTE_LIMIT)
    }
}
