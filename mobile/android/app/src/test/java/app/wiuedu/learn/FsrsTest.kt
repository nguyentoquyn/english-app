package app.wiuedu.learn

import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Test

class FsrsTest {
    @Test
    fun matchesTsFsrsSample() {
        val text = javaClass.getResource("/fsrs-sample.json")?.readText()
            ?: error("missing fsrs sample")
        val root = JSONObject(text)
        val now = root.getLong("now")
        val fresh = root.getJSONArray("fresh")
        for (i in 0 until fresh.length()) {
            val row = fresh.getJSONObject(i)
            val expected = row.getJSONObject("card")
            val actual = Fsrs.next(null, row.getInt("grade"), now)
            assertCard(expected, actual)
        }
        val good = Fsrs.next(null, 3, now)
        val second = root.getJSONObject("second")
        assertCard(second.getJSONObject("card"), Fsrs.next(good, second.getInt("grade"), second.getLong("at")))
        val easy = Fsrs.next(null, 4, now)
        val review = root.getJSONObject("review")
        assertCard(review.getJSONObject("card"), Fsrs.next(easy, review.getInt("grade"), review.getLong("at")))
    }

    private fun assertCard(expected: JSONObject, actual: Fsrs.Card) {
        assertEquals(expected.getLong("due"), actual.due)
        assertEquals(expected.getDouble("stability"), actual.stability, 0.0)
        assertEquals(expected.getDouble("difficulty"), actual.difficulty, 0.0)
        assertEquals(expected.getDouble("scheduledDays"), actual.scheduledDays, 0.0)
        assertEquals(expected.getInt("learningSteps"), actual.learningSteps)
        assertEquals(expected.getInt("reps"), actual.reps)
        assertEquals(expected.getInt("lapses"), actual.lapses)
        assertEquals(expected.getInt("state"), actual.state)
        if (expected.isNull("lastReview")) assertEquals(null, actual.lastReview)
        else assertEquals(expected.getLong("lastReview"), actual.lastReview)
    }
}
