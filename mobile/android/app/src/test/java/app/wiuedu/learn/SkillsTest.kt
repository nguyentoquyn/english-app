package app.wiuedu.learn
import org.junit.Assert.assertEquals
import org.junit.Test
class SkillsTest {
    @Test fun repeatedWords(){
        assertEquals(listOf("very"),missingWords("Very, very good!","very good"))
        assertEquals(emptyList<String>(),missingWords("Hello, Minh!","hello minh"))
    }
}
