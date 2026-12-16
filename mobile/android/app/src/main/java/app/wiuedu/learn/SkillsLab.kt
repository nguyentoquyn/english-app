package app.wiuedu.learn

import android.Manifest
import android.media.MediaPlayer
import android.media.MediaRecorder
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import java.io.File

internal fun missingWords(target:String,typed:String):List<String>{
    val available=norm(typed).split(" ").toMutableList()
    return norm(target).split(" ").filter { it.isNotBlank()&&!available.remove(it) }
}

@Composable
private fun ShadowRecorder(activity:MainActivity){
    var recorder by remember {mutableStateOf<MediaRecorder?>(null)}
    var file by remember {mutableStateOf<File?>(null)}
    var player by remember {mutableStateOf<MediaPlayer?>(null)}
    var note by remember {mutableStateOf("")}
    fun stop(){
        recorder?.let {
            runCatching {it.stop()}.onFailure {file?.delete();file=null;note="Bản ghi quá ngắn."}
            it.release()
        }
        recorder=null
    }
    fun clear(){
        stop()
        player?.release()
        player=null
        file?.delete()
        file=null
    }
    val request=rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()){allowed->
        if(!allowed){note="Bạn vẫn có thể luyện bằng cách gõ.";return@rememberLauncherForActivityResult}
        clear()
        activity.stopSpeech()
        runCatching{
            val clip=File.createTempFile("shadow-",".m4a",activity.cacheDir)
            file=clip
            @Suppress("DEPRECATION")
            val r=MediaRecorder()
            recorder=r
            r.setAudioSource(MediaRecorder.AudioSource.MIC)
            r.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4)
            r.setAudioEncoder(MediaRecorder.AudioEncoder.AAC)
            r.setOutputFile(clip.absolutePath)
            r.prepare()
            r.start()
            note=""
        }.onFailure{clear();note="Không mở được micro. Hãy thử gõ câu trả lời."}
    }
    DisposableEffect(Unit){
        val observer=LifecycleEventObserver { _,event->if(event==Lifecycle.Event.ON_STOP)clear() }
        activity.lifecycle.addObserver(observer)
        onDispose {activity.lifecycle.removeObserver(observer);clear()}
    }
    LaunchedEffect(recorder){if(recorder!=null){delay(30000);stop()}}
    Body("Ghi tối đa 30 giây. Chuyển câu hoặc rời màn hình sẽ xóa bản ghi.",muted=true)
    Tap(if(recorder==null)"Ghi âm" else "Dừng ghi",recorder!=null){
        if(recorder==null)request.launch(Manifest.permission.RECORD_AUDIO) else stop()
    }
    if(recorder==null && file!=null){
        Line("Nghe giọng của bạn"){
            activity.stopSpeech()
            player?.release()
            runCatching {
                val p=MediaPlayer()
                player=p
                p.setDataSource(file!!.absolutePath)
                p.prepare()
                p.start()
            }.onFailure{note="Không phát được bản ghi."}
        }
        Quiet("Xóa bản ghi"){clear()}
    }
    if(note.isNotBlank())Body(note)
}

@Composable
internal fun SkillsLab(activity:MainActivity, lines:List<PlayLine>,id:String, accent:String,close:()->Unit){
    val modes=listOf("Nghe chép","Nhại câu","Nhập vai","Đọc hiểu","Viết lại")
    val roles=lines.map{it.title}.distinct()
    var role by remember { mutableStateOf(roles.first()) }
    var mode by remember { mutableIntStateOf(0) }
    var i by remember { mutableIntStateOf(0) }
    val line=lines[i]
    val mine=mode==2 && line.title==role
    val scope=rememberCoroutineScope()
    val prefs=remember {activity.getSharedPreferences("writing-lab",0)}
    val draftKey=remember(id){activity.store().readProfile().keyId+":"+id}
    BackHandler {close()}
    key(mode,i,role){
        DisposableEffect(Unit){onDispose{activity.stopSpeech()}}
        var value by remember{mutableStateOf(if(mode==4)prefs.getString(draftKey,"").orEmpty() else "")}
        var reveal by remember{mutableStateOf(false)}
        var note by remember{mutableStateOf("")}
        ScreenScroll{
            Quiet("Về phòng nghe"){close()}
            modes.chunked(2).forEach { pair ->
                ChipRow(pair,modes[mode]){mode=modes.indexOf(it);i=0}
            }
            if(mode==4){
                Body("Viết lại cuộc trò chuyện, đổi một chi tiết và kết thúc bằng câu hỏi.")
                lines.forEach{Body(it.vi,muted=true)}
                OutlinedTextField(value=value,onValueChange={value=it.take(5000);prefs.edit().putString(draftKey,value).apply()},label={Text("Bản nháp trên máy")})
                val words=norm(value).split(" ").filter{it.isNotEmpty()}
                val used=words.filter{it.length>3 && lines.any{l->it in norm(l.say).split(" ")}}.distinct()
                Body("Từ đã viết: "+words.size+" · Từ dùng lại: "+used.joinToString().ifBlank{"Thử dùng cụm từ trong bài."})
                if(!value.trim().endsWith("?"))Body("Hãy thử thêm câu hỏi ở cuối.")
                var original by remember {mutableStateOf<String?>(null)}
                if(original==null) Quiet("Giữ bản đầu để sửa",value.isNotBlank()){original=value}
                else {
                    Body("Bản đầu · "+original.orEmpty())
                    Body(if(value!=original)"Bạn đã sửa câu. Kiểm tra lại thì và cách xưng hô." else "Thử diễn đạt cùng ý bằng từ khác.",muted=true)
                }
                Quiet("Đối chiếu bản gốc"){reveal=!reveal}
                if(reveal)lines.forEach{Body(it.say)}
                return@ScreenScroll
            }
            if(mode==2)roles.chunked(2).forEach {pair->ChipRow(pair,role){role=it;i=0}}
            Title((i+1).toString()+"/"+lines.size+" · "+if(mine)"Lượt của bạn" else line.title)
            if(mode==3){
                Body(line.say)
                Body("Chọn nghĩa phù hợp")
                val choices=(listOf(line.vi)+lines.map{it.vi}).filter{it.isNotBlank()}.distinct().take(3)
                choices.drop((i+1)%choices.size.coerceAtLeast(1)).plus(choices.take((i+1)%choices.size.coerceAtLeast(1))).forEach{v->
                    Line(v){note=if(v==line.vi)"Đúng ý. Hãy kể lại bằng lời của bạn." else "Đọc lại và tìm từ khóa."}
                }
            }else{
                if(mode==1 || mode==2&&!mine) Body(line.say)
                if(mine){
                    if(i>0)Body(lines[i-1].title+" · "+lines[i-1].say,muted=true)
                    Body(line.vi)
                }
                for(rate in listOf(1f,.75f)) Quiet(if(rate==1f)"Nghe mẫu" else "Nghe chậm"){
                    scope.launch{speakAndWait(activity,line.say,accent,rate,false)}
                }
                if(mode==1||mine) ShadowRecorder(activity)
                if(mode==0||mine){
                    OutlinedTextField(value=value,onValueChange={value=it;note=""},label={Text(if(mine)"Lời đáp của bạn" else "Gõ câu vừa nghe")})
                    Tap("Đối chiếu",true){
                        val missing=missingWords(line.say,value)
                        note=when{
                            mine->"Một cách trả lời: "+line.say
                            norm(line.say)==norm(value)->"Khớp câu mẫu"
                            missing.isEmpty()->"Kiểm tra thứ tự và từ thừa."
                            else->"Nghe lại: "+missing.joinToString()
                        }
                    }
                }
                Quiet("Xem mẫu và nghĩa"){reveal=!reveal}
                if(reveal)Body(line.say+" — "+line.vi)
            }
            if(note.isNotBlank())Body(note)
            if(i>0) Quiet("Câu trước"){i--}
            Tap(if(i==lines.lastIndex)"Sang hoạt động tiếp" else "Câu tiếp theo",true){
                if(i==lines.lastIndex){i=0;mode++}else i++
            }
        }
    }
}
