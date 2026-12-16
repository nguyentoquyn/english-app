package app.wiuedu.learn

import android.content.Context
import androidx.compose.runtime.*
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import org.json.JSONArray
import org.json.JSONObject
import java.text.Normalizer

private fun phraseId(text:String)=Normalizer.normalize(text,Normalizer.Form.NFC).lowercase()
    .replace(Regex("[’']"),"").replace(Regex("[^\\p{L}\\p{N}]+")," ").trim()

private fun JSONArray.rows()=List(length()){getJSONObject(it)}
internal object PhraseBook {
    fun prefs(ctx:Context)=ctx.getSharedPreferences("phrase-books-v2",0)
    @Synchronized fun read(ctx:Context,key:String):JSONArray {
        prefs(ctx).getString(key,null)?.let{return JSONArray(it)}
        val samples=JSONArray(ctx.assets.open("phrases.json").bufferedReader().use{it.readText()})
        samples.rows().forEach{it.put("at",0).put("reviewed",0).put("level",0).put("due",0).put("deleted",false)}
        return samples
    }
    @Synchronized fun merge(ctx:Context,key:String,updates:JSONArray){
        val rows=read(ctx,key).rows().associateBy{phraseId(it.getString("en"))}.toMutableMap()
        for(row in updates.rows()){
            val id=phraseId(row.getString("en"))
            val old=rows[id]
            if(old==null){rows[id]=row;continue}
            val newer=compareValuesBy(row,old,{it.getLong("at")},{it.getBoolean("deleted")},{it.getString("vi")+"\n"+it.getString("en")})>0
            val grade=compareValuesBy(row,old,{it.getLong("reviewed")},{-it.getLong("due")},{-it.getInt("level")})>0
            if(newer)for(field in listOf("at","deleted","en","vi"))old.put(field,row.get(field))
            if(grade)for(field in listOf("reviewed","level","due"))old.put(field,row.get(field))
        }
        val data=JSONArray(rows.values.toList()).toString()
        if(data!=prefs(ctx).getString(key,null))prefs(ctx).edit().putString(key,data).apply()
    }
}

@Composable
internal fun PhrasePanel(activity:MainActivity,key:String){
    val prefs=remember{PhraseBook.prefs(activity)}
    var version by remember(key){mutableIntStateOf(0)}
    DisposableEffect(key){
        val listener=android.content.SharedPreferences.OnSharedPreferenceChangeListener{_,changed->if(changed==key)version++}
        prefs.registerOnSharedPreferenceChangeListener(listener)
        onDispose{prefs.unregisterOnSharedPreferenceChangeListener(listener)}
    }
    var expanded by remember(key){mutableStateOf(false)}
    var adding by remember(key){mutableStateOf(false)}
    var en by remember(key){mutableStateOf("")}
    var vi by remember(key){mutableStateOf("")}
    var answer by remember(key){mutableStateOf("")}
    var note by remember(key){mutableStateOf("")}
    var offset by remember(key){mutableIntStateOf(0)}
    val rows=remember(key,version){PhraseBook.read(activity,key).rows().filterNot{it.getBoolean("deleted")}.sortedBy{it.getLong("due")}}
    val now=System.currentTimeMillis()
    val due=rows.count{it.getLong("due")<=now}
    Line("Sổ luyện câu · $due câu cần ôn",true){expanded=!expanded}
    if(!expanded)return
    fun store(row:JSONObject){
        PhraseBook.merge(activity,key,JSONArray().put(row))
        requestSessionSync(activity,key,history=true)
        answer="";offset=0
    }
    Quiet(if(adding)"Quay lại ôn tập" else "Thêm câu"){adding=!adding;note=""}
    if(adding){
        OutlinedTextField(en,{en=it.take(300)},label={Text("Câu tiếng Anh")})
        OutlinedTextField(vi,{vi=it.take(300)},label={Text("Nghĩa tiếng Việt")})
        Tap("Lưu câu",true,enabled=phraseId(en).isNotEmpty()&&vi.isNotBlank()){
            if(rows.any{phraseId(it.getString("en"))==phraseId(en)})note="Câu này đã có trong sổ."
            else {
                store(JSONObject().put("en",en.trim()).put("vi",vi.trim()).put("deleted",false)
                    .put("at",System.currentTimeMillis()).put("level",0).put("due",0).put("reviewed",0))
                en="";vi="";adding=false;note="Đã lưu câu."
            }
        }
    }else if(rows.isNotEmpty()){
        val row=rows[offset%rows.size]
        val text=row.getString("en")
        if(row.getLong("due")>now)Body("Ôn tiếp vào "+java.text.SimpleDateFormat("dd/MM/yyyy",java.util.Locale.ROOT).format(java.util.Date(row.getLong("due"))),muted=true)
        Body(row.getString("vi"))
        OutlinedTextField(answer,{answer=it.take(300)},label={Text("Viết lại bằng tiếng Anh")})
        fun grade(reveal:Boolean){
            val time=System.currentTimeMillis()
            val ok=!reveal&&phraseId(answer)==phraseId(text)
            note=(if(ok)"Chính xác! " else "Câu mẫu · ")+text
            if(!ok||row.getLong("due")<=time){
                val level=if(ok)minOf(5,row.getInt("level")+1) else 0
                store(JSONObject(row.toString()).put("reviewed",time).put("level",level)
                    .put("due",time+listOf(0,1,3,7,14,30)[level]*86400000L))
            }
            answer=""
            if(!ok)offset=(rows.indexOf(row)+1)%rows.size
        }
        Tap("Kiểm tra câu",true,enabled=answer.isNotBlank()){grade(false)}
        Quiet("Xem đáp án"){grade(true)}
        Quiet("Câu tiếp theo"){offset++;answer="";note=""}
    }
    if(note.isNotEmpty())Body(note)
}
