package app.wiuedu.learn

import org.json.JSONArray
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class GradeTest {
    @Test
    fun matchNeedsARealCompletion() {
        val activity = JSONObject()
        activity.put("type", "match")
        val pairs = JSONArray()
        val pair = JSONObject()
        pair.put("left", "tea")
        pair.put("right", "trà")
        pairs.put(pair)
        activity.put("pairs", pairs)
        assertFalse(gradeActivity(activity, "").first)
        assertTrue(gradeActivity(activity, "complete").first)
    }

    @Test
    fun speakUsesTokenOverlap() {
        val activity = JSONObject()
        activity.put("type", "speak")
        activity.put("say", "I like tea")
        assertTrue(gradeActivity(activity, "I like tea").first)
        assertFalse(gradeActivity(activity, "nope").first)
    }

    @Test
    fun placementBandsMatchTheWeb() {
        assertEquals("A1", levelFromScore(0))
        assertEquals("A1", levelFromScore(6))
        assertEquals("A2", levelFromScore(7))
        assertEquals("A2", levelFromScore(11))
        assertEquals("B1", levelFromScore(12))
        assertEquals("B1", levelFromScore(16))
        assertEquals("B2", levelFromScore(17))
        assertEquals("B2", levelFromScore(20))
        assertEquals("C1", levelFromScore(21))
        assertEquals("C1", levelFromScore(24))
    }
}
