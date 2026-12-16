package app.wiuedu.learn
import org.junit.Assert.assertEquals
import org.junit.Test
class RecallTest {
    @Test fun hidesWholeWordsAndPhrases(){
        assertEquals("____, say ____!",recallGap("Hello, say hello!","hello"))
        assertEquals("",recallGap("A cart","art"))
        assertEquals("I ____ at six.",recallGap("I wake up at six.","wake up"))
    }
}
