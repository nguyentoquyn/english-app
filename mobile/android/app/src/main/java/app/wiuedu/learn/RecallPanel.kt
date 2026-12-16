package app.wiuedu.learn

import androidx.compose.runtime.*
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import kotlinx.coroutines.launch

internal fun recallGap(example:String,word:String):String {
    if(word.isBlank()) return ""
    val pattern=Regex("(?<![a-zA-Z])"+Regex.escape(word)+"(?![a-zA-Z])",RegexOption.IGNORE_CASE)
    return if(pattern.containsMatchIn(example)) pattern.replace(example,"____") else ""
}

@Composable
internal fun RecallPanel(activity:MainActivity,pack:CoursePack,key:String,revision:Int){
    val scope=rememberCoroutineScope()
    val store=activity.store()
    val contexts=remember {activity.assets.open("recall.json").bufferedReader().use {org.json.JSONObject(it.readText())}}
    var counter by remember(key){mutableIntStateOf(0)}
    var item by remember(key){mutableStateOf<Pair<ProgressDb.CardRow,String>?>(null)}
    var example by remember(key){mutableStateOf("")}
    var stats by remember(key){mutableStateOf("")}
    var input by remember(key,counter){mutableStateOf("")}
    var retry by remember(key,counter){mutableStateOf("")}
    var feedback by remember(key,counter){mutableStateOf("")}
    var busy by remember{mutableStateOf(false)}
    LaunchedEffect(key,revision,counter){
        val data=DbIo.await {
            val target=store.recallTarget(System.currentTimeMillis())
            val row=target?.let {t->store.readCards().find {it.wordKey==t[0]}?.let { it to t[1] }}
            Triple(row,row?.let { contexts.optJSONArray(it.first.word.lowercase())?.optString(0) ?: pack.word(it.first.wordKey)?.example }.orEmpty(),store.recallStats())
        }
        item=data.first
        example=data.second
        stats=data.third
    }
    if(stats.isNotEmpty() && stats!="0/0") Body("Tự nhớ sau 7 ngày · $stats từ đúng lần đầu",muted=true)
    val (row,kind)=item?:return
    Body(if(kind=="recall7") "Kiểm tra sau 7 ngày" else "Tự nhớ trước khi lật thẻ")
    val gap=recallGap(example,row.word)
    Body(gap.ifEmpty {row.vi})
    if(feedback.isEmpty()){
        Body("Đúng tính mức Tốt. Sai hoặc xem đáp án tính mức Quên trong lịch ôn.",muted=true)
        OutlinedTextField(value=input,onValueChange={input=it.take(120)},label={Text("Nhập từ tiếng Anh")},singleLine=true,enabled=!busy)
        fun check(skip:Boolean){
            if(busy)return
            busy=true
            val hit=!skip && norm(input)==norm(row.word)
            scope.launch {
                val saved=DbIo.await {
                    val before=row.lastReview?:0L
                    val n=Fsrs.next(cardOf(row),if(hit)3 else 1,System.currentTimeMillis())
                    val updated=ProgressDb.CardRow().apply {
                        wordKey=row.wordKey;word=row.word;vi=row.vi
                        due=n.due;stability=n.stability;difficulty=n.difficulty;scheduledDays=n.scheduledDays
                        learningSteps=n.learningSteps;reps=n.reps;lapses=n.lapses;state=n.state;lastReview=n.lastReview
                    }
                    store.readProfile().keyId==key && store.commitRecall(updated,before,kind,hit)
                }
                busy=false
                if(saved){
                    feedback=if(hit)"Đúng" else "Cần ôn lại"
                    stats=DbIo.await {store.recallStats()}
                    ReviewWidget.refresh(activity)
                    requestSessionSync(activity,key,history=true)
                }else counter++
            }
        }
        Tap("Kiểm tra",true,enabled=input.isNotBlank()&&!busy){check(false)}
        Quiet("Chưa nhớ · Xem đáp án",!busy){check(true)}
    }else{
        Body(feedback+" · "+row.word+" — "+row.vi)
        if(example.isNotBlank())Body(example)
        contexts.optJSONArray(row.word.lowercase())?.optString(1)?.let { Body(it,muted=true) }
        if(feedback!="Đúng"){
            OutlinedTextField(value=retry,onValueChange={retry=it.take(120)},label={Text("Gõ lại từ đúng")})
            if(retry.isNotBlank())Body(if(norm(retry)==norm(row.word))"Đã sửa đúng" else "Thử lại trong câu mẫu")
        }
        Quiet("Tiếp tục"){item=null;counter++}
    }
}
