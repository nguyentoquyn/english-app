package app.wiuedu.learn

internal data class SessionTask(val kind:String,val minutes:Int)

internal fun dailyTasks(minutes:Int,resume:Boolean,due:Int,errors:Int,lesson:Boolean,write:Boolean):List<SessionTask>{
    val priorities=buildList {
        if(resume && lesson) add("lesson")
        if(due>0) add("cards")
        if(errors>0) add("errors")
        if(lesson && !resume) add("lesson")
        add("listen")
        add("read")
        add("cards")
    }.distinct()
    val times=when(minutes){
        5 -> listOf(3,2)
        30 -> listOf(6,9,7,8)
        else -> listOf(4,6,5)
    }
    return times.mapIndexed { i,time ->
        SessionTask(if(i==times.lastIndex) (if(write) "write" else "sound") else priorities[i],time)
    }
}
