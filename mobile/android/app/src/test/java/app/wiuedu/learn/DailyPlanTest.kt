package app.wiuedu.learn

import org.junit.Assert.*
import org.junit.Test

class DailyPlanTest {
    @Test fun budgetsAndFallbacks(){
        for(time in listOf(5,15,30)) for(resume in listOf(false,true)) for(due in listOf(0,500)) for(errors in listOf(0,50)) for(lesson in listOf(false,true)){
            val tasks=dailyTasks(time,resume,due,errors,lesson,true)
            assertEquals(time,tasks.sumOf { it.minutes })
            assertEquals("write",tasks.last().kind)
            assertEquals(tasks.size,tasks.distinctBy { it.kind }.size)
            if(!lesson) assertFalse(tasks.any { it.kind=="lesson" })
            if(resume && lesson) assertEquals("lesson",tasks.first().kind)
            else if(due>0) assertEquals("cards",tasks.first().kind)
        }
        assertEquals("sound",dailyTasks(5,false,0,0,true,false).last().kind)
    }
}
