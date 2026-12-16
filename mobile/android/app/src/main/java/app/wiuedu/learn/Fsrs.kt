package app.wiuedu.learn

import kotlin.math.exp
import kotlin.math.floor
import kotlin.math.ln
import kotlin.math.max
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.round

/**
 * FSRS-6 as used by ts-fsrs 6.0.1 `fsrs()`: short-term steps on, fuzz off,
 * learning steps 1m then 10m, relearning step 10m, retention 0.9.
 */
object Fsrs {
    const val NEW = 0
    const val LEARNING = 1
    const val REVIEW = 2
    const val RELEARNING = 3

    data class Card(
        val due: Long,
        val stability: Double,
        val difficulty: Double,
        val scheduledDays: Double,
        val learningSteps: Int,
        val reps: Int,
        val lapses: Int,
        val state: Int,
        val lastReview: Long?,
    )

    private val w = doubleArrayOf(
        0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666,
        0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542,
    )
    private const val S_MIN = 0.001
    private const val S_MAX = 36500.0
    private const val MAX_INTERVAL = 36500
    private val decay = -w[20]
    private val factor = round8(exp(ln(0.9) / decay) - 1.0)

    fun next(raw: Card?, grade: Int, now: Long): Card {
        if (grade !in 1..4) throw IllegalArgumentException("grade")
        val source = raw ?: Card(now, 0.0, 0.0, 0.0, 0, 0, 0, NEW, null)
        val elapsed = if (source.state != NEW && source.lastReview != null) utcDayDiff(source.lastReview, now) else 0
        val working = source.copy(reps = source.reps + 1, lastReview = now)
        return when (source.state) {
            NEW -> applySteps(memory(working, elapsed, grade, null), working, grade, LEARNING, now)
            LEARNING, RELEARNING -> applySteps(memory(working, elapsed, grade, null), working, grade, source.state, now)
            else -> review(working, elapsed, grade, now)
        }
    }

    private fun review(working: Card, elapsed: Int, grade: Int, now: Long): Card {
        val recall = forgetting(elapsed.toDouble(), working.stability)
        val hard = memory(working, elapsed, 2, recall)
        val good = memory(working, elapsed, 3, recall)
        val easy = memory(working, elapsed, 4, recall)
        val days = monotonic(
            modelInterval(hard.stability),
            modelInterval(good.stability),
            modelInterval(easy.stability),
        )
        val hardCard = hard.copy(scheduledDays = days[0].toDouble(), due = now + days[0] * 86_400_000L, state = REVIEW, learningSteps = 0)
        val goodCard = good.copy(scheduledDays = days[1].toDouble(), due = now + days[1] * 86_400_000L, state = REVIEW, learningSteps = 0)
        val easyCard = easy.copy(scheduledDays = days[2].toDouble(), due = now + days[2] * 86_400_000L, state = REVIEW, learningSteps = 0)
        val again = applySteps(memory(working, elapsed, 1, recall), working, 1, RELEARNING, now)
            .let { it.copy(lapses = it.lapses + 1) }
        return when (grade) {
            1 -> again
            2 -> hardCard
            3 -> goodCard
            else -> easyCard
        }
    }

    private fun memory(working: Card, elapsed: Int, grade: Int, retrievability: Double?): Card {
        val state = nextMemory(working.difficulty, working.stability, elapsed, grade, retrievability)
        return working.copy(difficulty = state.first, stability = state.second)
    }

    private fun nextMemory(d: Double, s: Double, t: Int, grade: Int, retrievability: Double?): Pair<Double, Double> {
        if (d == 0.0 && s == 0.0) {
            return clamp(initDifficulty(grade), 1.0, 10.0) to initStability(grade)
        }
        val r = retrievability ?: forgetting(t.toDouble(), s)
        val stability = if (t == 0) {
            shortTerm(s, grade)
        } else if (grade == 1) {
            val afterFail = forgetStability(d, s, r)
            val floor = s / exp(w[17] * w[18])
            clamp(round8(floor), S_MIN, afterFail)
        } else {
            recallStability(d, s, r, grade)
        }
        return nextDifficulty(d, grade) to stability
    }

    private fun applySteps(card: Card, source: Card, grade: Int, toState: Int, now: Long): Card {
        val step = learningStep(source.state, source.learningSteps, grade)
        val minutes = if (step == null) 0.0 else round(max(0.0, step.first) * 60.0) / 60.0
        if (minutes > 0.0 && minutes < 1440.0) {
            return card.copy(
                learningSteps = step?.second ?: 0,
                scheduledDays = 0.0,
                state = toState,
                due = (now.toDouble() + minutes * 60_000.0).toLong(),
            )
        }
        if (minutes >= 1440.0) {
            return card.copy(
                state = REVIEW,
                learningSteps = step?.second ?: 0,
                scheduledDays = floor(minutes / 1440.0),
                due = (now.toDouble() + minutes * 60_000.0).toLong(),
            )
        }
        val interval = modelInterval(card.stability)
        return card.copy(
            state = REVIEW,
            learningSteps = 0,
            scheduledDays = interval.toDouble(),
            due = now + interval * 86_400_000L,
        )
    }

    private fun learningStep(state: Int, index: Int, grade: Int): Pair<Double, Int>? {
        val steps = if (state == REVIEW || state == RELEARNING) doubleArrayOf(10.0) else doubleArrayOf(1.0, 10.0)
        if (steps.isEmpty() || index >= steps.size) return null
        if (state == REVIEW) {
            if (grade != 1) return null
            return steps[max(0, index)] to 0
        }
        val first = steps[0]
        val second = if (steps.size > 1) steps[1] else null
        val hard = if (second == null) first * 1.5 else (first + second) / 2.0
        if (grade == 1) return first to 0
        if (grade == 2) return hard to index
        val nextUnit = steps.getOrNull(index + 1) ?: return null
        val nextMinutes = if (index == 0 && second != null) second else nextUnit
        if (nextMinutes <= 0.0 || grade != 3) return null
        return nextMinutes to (index + 1)
    }

    private fun modelInterval(stability: Double): Int {
        val base = stability / factor * (0.9.pow(1.0 / decay) - 1.0)
        return max(round(base).toInt(), 1)
    }

    private fun monotonic(hard: Int, good: Int, easy: Int): IntArray {
        val first = min(hard, MAX_INTERVAL)
        val second = min(max(good, if (first == 0) 0 else first + 1), MAX_INTERVAL)
        val third = min(max(easy, if (second == 0) 0 else second + 1), MAX_INTERVAL)
        return intArrayOf(first, second, third)
    }

    private fun initStability(grade: Int) = clamp(w[grade - 1], S_MIN, S_MAX)

    private fun initDifficulty(grade: Int): Double {
        val d = w[4] - exp((grade - 1) * w[5]) + 1.0
        return round8(d)
    }

    private fun nextDifficulty(d: Double, grade: Int): Double {
        val delta = -w[6] * (grade - 3)
        val next = d + round8(delta * (10.0 - d) / 9.0)
        val reverted = round8(w[7] * initDifficulty(4) + (1.0 - w[7]) * next)
        return clamp(reverted, 1.0, 10.0)
    }

    private fun recallStability(d: Double, s: Double, r: Double, grade: Int): Double {
        val hardPenalty = if (grade == 2) w[15] else 1.0
        val easyBound = if (grade == 4) w[16] else 1.0
        val value = s * (1.0 + exp(w[8]) * (11.0 - d) * s.pow(-w[9]) * (exp((1.0 - r) * w[10]) - 1.0) * hardPenalty * easyBound)
        return round8(clamp(value, S_MIN, S_MAX))
    }

    private fun forgetStability(d: Double, s: Double, r: Double): Double {
        val value = w[11] * d.pow(-w[12]) * ((s + 1.0).pow(w[13]) - 1.0) * exp((1.0 - r) * w[14])
        return round8(clamp(value, S_MIN, S_MAX))
    }

    private fun shortTerm(s: Double, grade: Int): Double {
        val sinc = s.pow(-w[19]) * exp(w[17] * (grade - 3.0 + w[18]))
        val masked = if (grade >= 2) max(sinc, 1.0) else sinc
        return round8(clamp(s * masked, S_MIN, S_MAX))
    }

    private fun forgetting(elapsed: Double, stability: Double): Double {
        return round8((1.0 + factor * elapsed / stability).pow(decay))
    }

    private fun utcDayDiff(from: Long, to: Long): Int {
        val start = java.time.Instant.ofEpochMilli(from).atZone(java.time.ZoneOffset.UTC).toLocalDate().toEpochDay()
        val end = java.time.Instant.ofEpochMilli(to).atZone(java.time.ZoneOffset.UTC).toLocalDate().toEpochDay()
        return (end - start).toInt()
    }

    private fun round8(value: Double): Double {
        val scale = 100_000_000.0
        return round(value * scale) / scale
    }

    private fun clamp(value: Double, low: Double, high: Double) = min(max(value, low), high)
}
