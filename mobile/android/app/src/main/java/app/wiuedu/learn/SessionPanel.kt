package app.wiuedu.learn

import androidx.compose.runtime.*
import androidx.compose.foundation.layout.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import org.json.JSONObject

@Composable
internal fun SessionPanel(activity:MainActivity, keyId:String, goal:Int, due:Int, errors:Int,
                          title:String?, lesson:String?, resume:Boolean, open:(Page)->Unit){
    val prefs=remember {activity.getSharedPreferences("daily-plan-v1",0)}
    val key="plan:"+keyId
    fun snapshot()=prefs.getString(key,null)?.let { runCatching {JSONObject(it)}.getOrNull() }
    var saved by remember(key){mutableStateOf(snapshot())}
    LaunchedEffect(key){ requestSessionSync(activity,keyId) }
    DisposableEffect(key){
        val listener=android.content.SharedPreferences.OnSharedPreferenceChangeListener { _,changed -> if(changed==key) saved=snapshot() }
        prefs.registerOnSharedPreferenceChangeListener(listener)
        onDispose { prefs.unregisterOnSharedPreferenceChangeListener(listener) }
    }
    var time by remember(key){mutableIntStateOf(if(goal<10) 5 else if(goal>=23) 30 else 15)}
    var write by remember(key){mutableStateOf(false)}
    fun persist(data:JSONObject?){
        val previous=saved?.takeUnless {it.optBoolean("done")}
        val value=data?:previous?.let {JSONObject(it.toString()).put("done",true)}?:return
        value.put("id",previous?.optString("id")?.ifEmpty{null}?:java.util.UUID.randomUUID().toString())
            .put("started",previous?.optLong("started")?.takeIf{it>0}?:System.currentTimeMillis())
            .put("done",data==null)
        prefs.edit().putString(key,value.toString()).apply()
        saved=value
        requestSessionSync(activity,keyId)
    }
    val state=saved?.takeUnless { it.optBoolean("done") }
    val position=state?.optInt("position")?:0
    val target=state?.optString("lesson")?.ifEmpty{null} ?: lesson
    val plan=state?.getString("tasks")?.split(",")?.map{
        SessionTask(it.substringBefore(":"),it.substringAfter(":").toInt())
    } ?: dailyTasks(time,resume,due,errors,lesson!=null,write)
    fun name(kind:String)=when(kind){
        "lesson" -> state?.optString("title") ?: title.orEmpty()
        "cards" -> "Ôn từ vựng"
        "errors" -> "Sửa câu sai"
        "listen" -> "Nghe ý chính"
        "read" -> "Đọc lấy ý chính"
        "write" -> "Viết lại bằng từ vừa học"
        "words" -> "Từ vựng"
        else -> if(kind.startsWith("skill-")) "Củng cố kỹ năng" else "Luyện phát âm"
    }
    fun launch(i:Int){
        val task=plan[i]
        val next=when(task.kind){
            "lesson" -> target?.let {Page.UnitRun(it)} ?: Page.Path
            "cards" -> Page.TimedReview(task.minutes,false)
            "errors" -> Page.TimedReview(task.minutes,true)
            "listen" -> Page.ListenList
            "read" -> Page.ReadingList
            "write" -> Page.WritingList
            "words","skill-vocab" -> Page.Cards
            "skill-reading" -> Page.ReadingList
            "skill-listening" -> Page.ListenList
            "skill-writing" -> Page.WritingList
            "sound","skill-speaking","skill-pronunciation" -> Page.IpaChart
            else -> Page.Path
        }
        persist(JSONObject().put("position",i).put("lesson",target.orEmpty())
            .put("title",state?.optString("title")?:title.orEmpty())
            .put("tasks",plan.joinToString(","){it.kind+":"+it.minutes}))
        open(next)
    }
    Body(if(state==null) "Bạn có bao nhiêu thời gian?" else "Phiên "+plan.sumOf{it.minutes}+" phút · Bước "+(position+1)+"/"+plan.size)
    if(state==null){
        Row(Modifier.fillMaxWidth(),horizontalArrangement=Arrangement.spacedBy(6.dp)){
            for(m in listOf(5,15,30)) Tap("$m phút",time==m,modifier=Modifier.weight(1f)){time=m}
        }
        Body(when(plan.first().kind){
            "cards" -> "Có $due thẻ đến hạn. Ôn vừa thời gian, không cần làm hết."
            "errors" -> "Bạn có $errors lỗi cần sửa."
            "lesson" -> if(resume) "Tiếp tục bài đang dở." else "Theo lộ trình của bạn."
            else -> "Củng cố kỹ năng với bài ngắn."
        },muted=true)
    }
    plan.forEachIndexed { i,step ->
        Body((if(i<position) "✓ " else if(i==position) "→ " else "")+step.minutes+" phút · "+name(step.kind),muted=i!=position)
    }
    if(state==null) Quiet(if(write) "Đổi sang phát âm" else "Không tiện nói? Chuyển sang viết"){write=!write}
    Tap(if(state==null) "Bắt đầu phiên" else "Tiếp tục bước này",true){launch(position)}
    if(state!=null){
        Body("Quay lại Hôm nay sau mỗi bước để chuyển tiếp. Thời lượng chỉ là gợi ý.",muted=true)
        if(position<plan.lastIndex) Line("Xong bước này · Học tiếp"){launch(position+1)}
        else Line("Hoàn tất phiên"){persist(null)}
        Quiet("Lập lại phiên"){persist(null)}
    }
}
