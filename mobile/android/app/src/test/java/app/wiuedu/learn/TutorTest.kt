package app.wiuedu.learn
import java.io.File
import org.json.JSONArray
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Test

class TutorTest {
    @Test fun sharedCases(){
        val data=JSONObject(File("src/main/assets/tutor.json").readText())
        val nodes=data.getJSONArray("scenes").entries().flatMap{it.getJSONArray("nodes").entries()}
        val rules=data.getJSONArray("rules")
        val cases=JSONArray(File("src/test/resources/tutor-checks.json").readText())
        for(i in 0 until cases.length()){
            val row=cases.getJSONArray(i)
            val n=row.getInt(0)
            val line=row.getString(1)
            if(n>=0) assertEquals(line,row.getInt(2),classifyReply(nodes[n].getJSONArray("options").entries(),line))
            else {
                val hits=detectErrors(rules,line)
                assertEquals(line,row.getJSONArray(2).toString(),JSONArray((0 until rules.length()).filter{rules.getJSONArray(it) in hits}).toString())
            }
        }
    }
}
