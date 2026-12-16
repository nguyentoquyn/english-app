package app.wiuedu.learn

import androidx.compose.runtime.*
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import org.json.JSONArray
import org.json.JSONObject
import kotlinx.coroutines.launch

@Composable
private fun FixIt(rule:JSONArray,source:String){
    var answer by remember(rule){mutableStateOf("")}
    var reveal by remember(rule){mutableStateOf(false)}
    Body(rule.getString(3)+" · "+rule.getString(4))
    Body("Gợi ý sửa · "+correction(rule,source))
    Body(rule.getString(5))
    OutlinedTextField(value=answer,onValueChange={answer=it.take(60)},label={Text("Điền vào chỗ trống")})
    if(answer.trim().lowercase()==rule.getString(6))Body("Đúng rồi. Hãy tự đặt một câu mới.")
    else if(reveal)Body("Đáp án · "+rule.getString(6))
    else Quiet("Xem đáp án"){reveal=true}
}

private data class ReviewItem(val row:ProgressDb.MistakeRow,val answer:String,val explanation:String)

@Composable
internal fun TutorScreen(activity:MainActivity,pack:CoursePack,accent:String,open:(Page)->Unit){
    var lab by remember{mutableStateOf(false)}
    if(lab){ConversationLab{lab=false};return}
    val data=remember {activity.assets.open("tutor.json").bufferedReader().use{JSONObject(it.readText())}}
    val scenes=remember{data.getJSONArray("scenes").entries()}
    val rules=data.getJSONArray("rules")
    val scope=rememberCoroutineScope()
    var errors by remember{mutableStateOf<List<ReviewItem>>(emptyList())}
    LaunchedEffect(Unit){
        errors=DbIo.await{
            activity.store().openMistakes().sortedByDescending{it.timesWrong}.take(5).map{r->
                val item=pack.activity(r.itemKey)
                val answer=item?.optJSONArray("options")?.optString(r.userAnswer.toIntOrNull()?:-1,r.userAnswer)?:r.userAnswer
                ReviewItem(r,answer,item?.optString("explain").orEmpty())
            }
        }
    }
    var scene by remember{mutableStateOf(scenes.first())}
    var ai by remember{mutableStateOf(false)}
    var node by remember{mutableIntStateOf(0)}
    var log by remember{mutableStateOf(listOf<String>())}
    var showAnalysis by remember{mutableStateOf(false)}
    fun restart(){log=emptyList();node=0;activity.stopSpeech()}
    DisposableEffect(Unit){onDispose{activity.stopSpeech()}}
    ScreenScroll{
        Title("Gia sư của bạn")
        Line("Hội thoại tự do · Thử nghiệm"){lab=true}
        Body("Kịch bản có sẵn. AI chỉ gợi ý nhánh trên máy, không chấm điểm.",muted=true)
        Line("Phân tích lỗi · "+errors.size+" câu ưu tiên"){showAnalysis=!showAnalysis}
        if(showAnalysis){
            var sentence by remember{mutableStateOf("")}
            var report by remember{mutableStateOf<List<JSONArray>?>(null)}
            OutlinedTextField(value=sentence,onValueChange={sentence=it.take(500);report=null},label={Text("Thử câu She go to work.")})
            Tap("Phân tích câu",true){report=detectErrors(rules,sentence)}
            if(report?.isEmpty()==true)Body("Chưa nhận diện được mẫu lỗi. Hãy đối chiếu ngữ cảnh.")
            report?.forEach{FixIt(it,sentence)}
            for(item in errors)key(item.row.itemKey){
                val r=item.row
                var expanded by remember{mutableStateOf(false)}
                var response by remember{mutableStateOf("")}
                var check by remember{mutableStateOf(false)}
                Line(r.timesWrong.toString()+" lần · "+r.prompt){expanded=!expanded}
                if(expanded){
                    Body("Bạn đã trả lời: "+item.answer.ifBlank{"Bỏ trống"})
                    OutlinedTextField(value=response,onValueChange={response=it;check=false},label={Text("Thử tự sửa")})
                    Quiet("Đối chiếu"){check=true}
                    if(check)Body((if(norm(response)==norm(r.expected))"Khớp mẫu. " else "Mẫu: "+r.expected+". ")+item.explanation)
                    val phrase=Regex("_{2,}").replaceFirst(r.prompt,Regex.escapeReplacement(item.answer))
                    detectErrors(rules,if(phrase==r.prompt)item.answer else phrase).forEach{FixIt(it,if(phrase==r.prompt)item.answer else phrase)}
                }
            }
            Line("Làm lại bài để cập nhật sổ lỗi"){open(Page.Mistakes)}
        }
        scenes.forEach{s->Line((if(scene==s)"✓ " else "")+s.getString("title")){scene=s;restart()}}
        Quiet(if(ai)"AI trên máy · Đang bật" else "Bật AI trên máy"){ai=!ai}
        Body(scene.getString("goal"))
        log.forEach{Body(it)}
        if(node<0)Tap("Thử nhánh khác",true){restart()}
        else key(scene,node,ai){
            val turn=scene.getJSONArray("nodes").getJSONObject(node)
            val options=turn.getJSONArray("options").entries()
            val prompt=turn.getString("prompt")
            fun choose(option:JSONObject,reply:String){
                activity.stopSpeech()
                log=log+listOf(prompt,"Bạn · "+reply,option.getString("result")).filter{it.isNotBlank()}
                node=option.getInt("next")
            }
            Body(prompt)
            Quiet("Nghe câu hỏi"){scope.launch{speakAndWait(activity,prompt,accent,1f,false)}}
            var hint by remember{mutableStateOf(false)}
            Quiet("Gợi ý"){hint=!hint}
            if(hint)Body(turn.getString("hint"))
            if(ai){
                var input by remember{mutableStateOf("")}
                var match by remember{mutableStateOf<Int?>(null)}
                OutlinedTextField(value=input,onValueChange={input=it.take(300);match=null},label={Text("Trả lời bằng tiếng Anh")})
                Tap("Đề xuất nhánh",true){match=classifyReply(options,input)}
                match?.let{idx->
                    detectErrors(rules,input).forEach{FixIt(it,input)}
                    if(idx<0)Body("Chưa rõ ý bạn. Chọn câu mẫu bên dưới.")
                    else {
                        Body("Ý gần nhất · "+options[idx].getString("line"))
                        Tap("Dùng lời đáp của tôi",true){choose(options[idx],input)}
                    }
                }
            }
            Body("Chọn câu mẫu",muted=true)
            options.forEach{o->Line(o.getString("line")){choose(o,o.getString("line"))}}
            if(node!=0)Quiet("Làm lại"){restart()}
        }
    }
}
