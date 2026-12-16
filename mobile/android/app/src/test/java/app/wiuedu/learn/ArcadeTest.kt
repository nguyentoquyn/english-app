package app.wiuedu.learn

import java.time.LocalDate
import org.json.JSONArray
import org.junit.Test
import org.junit.Assert.*
import java.io.File

class ArcadeTest {
    @Test fun offlineRounds(){
        val bank=JSONArray(File("src/main/assets/quest-words.json").readText())
        for(i in 0..366){
            val rows=dailyWords(LocalDate.of(2026,1,1).plusDays(i.toLong()),bank)
            assertEquals(4,rows.map{it.getString(0)}.distinct().size)
            assertTrue(rows.all{it.getString(2).contains("___")})
        }
        assertTrue(missions.all{LocalRules.isBadge(it)})
    }
    @Test fun sentenceShuffle(){
        val words="Could you give me a hand?".split(" ")
        for(seed in 1..366){
            val order=sentenceOrder(words,seed)
            assertNotEquals(words.indices.toList(),order)
            assertEquals(words.indices.toList(),order.sorted())
        }
    }
}