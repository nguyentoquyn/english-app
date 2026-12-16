package app.wiuedu.learn

import android.content.Context
import android.webkit.CookieManager
import androidx.compose.runtime.*
import kotlinx.coroutines.*
import org.json.JSONObject
import org.json.JSONArray
import java.io.File
import java.net.URL
import java.security.MessageDigest
import javax.net.ssl.HttpsURLConnection

private fun digest(data:ByteArray)=MessageDigest.getInstance("SHA-256").digest(data).joinToString(""){"%02x".format(it)}
internal fun audioFile(context:Context,text:String)=File(context.filesDir,"lessons-audio/"+digest(text.toByteArray())+".wav")

@Composable
internal fun AudioPack(activity:MainActivity,lines:List<PlayLine>,close:()->Unit){
    val texts=remember(lines){lines.map{it.say}.filter{it.isNotBlank()}.distinct()}
    val scope=rememberCoroutineScope()
    var job by remember {mutableStateOf<Job?>(null)}
    var status by remember {mutableStateOf("")}
    var saved by remember {mutableIntStateOf(0)}
    var size by remember {mutableLongStateOf(0)}
    var remove by remember {mutableStateOf(false)}
    suspend fun count(){
        val files=withContext(Dispatchers.IO){texts.map{audioFile(activity,it)}.filter{it.length()>44}.map{it.length()}}
        size=files.sum()
        saved=files.size
    }
    LaunchedEffect(lines){count()}
    ScreenScroll{
        Quiet("Về phòng nghe"){close()}
        Title("Âm thanh ngoại tuyến")
        Body("$saved / "+texts.size+" câu · "+size/1024+" KB")
        Body("Chọn giọng Mỹ để phát tệp đã tải. Đăng nhập bản web HTTPS để tải. Nếu bị gián đoạn, chọn tải tiếp. Khi thiếu tệp, ứng dụng dùng giọng máy.",muted=true)
        if(status.isNotBlank())Body(status)
        if(job!=null) Quiet("Tạm dừng"){job?.cancel()}
        else {
            Tap(if(saved==0)"Tải âm thanh" else "Tải tiếp và kiểm tra",true){
                job=scope.launch {
                    try{
                        status="Đang kiểm tra…"
                        val base=URL(activity.practiceServer())
                        require(base.protocol=="https"&&base.userInfo==null)
                        val endpoint=URL(base,"/api/audio")
                        val cookie=CookieManager.getInstance().getCookie(endpoint.toString())
                        require(!cookie.isNullOrEmpty())
                        val ids=withContext(Dispatchers.Default){texts.associateBy{digest(it.toByteArray())}}
                        val manifest=exchange(endpoint,JSONObject().put("ids",JSONArray(ids.keys.toList()))).getJSONArray("files")
                        for(i in 0 until manifest.length()){
                            ensureActive()
                            val info=manifest.getJSONObject(i)
                            val id=info.getString("id")
                            val expected=info.getString("hash")
                            val text=ids[id]?:continue
                            status="Đang lưu câu "+(i+1)+"/"+manifest.length()
                            withContext(Dispatchers.IO){
                                val target=audioFile(activity,text)
                                if(target.exists() && digest(target.readBytes())==expected)return@withContext
                                target.parentFile?.mkdirs()
                                val bytes=info.getLong("bytes")
                                require(bytes in 45..16000000 && activity.filesDir.usableSpace>bytes+1048576)
                                val http=URL(base,"/api/audio?id="+id).openConnection() as HttpsURLConnection
                                val temp=File.createTempFile("voice",".part",target.parentFile)
                                try{
                                    http.connectTimeout=8000
                                    http.readTimeout=15000
                                    http.instanceFollowRedirects=false
                                    http.setRequestProperty("Cookie",cookie)
                                    require(http.responseCode==200 && http.contentLengthLong==bytes)
                                    http.inputStream.use {input->temp.outputStream().use{input.copyTo(it)}}
                                    ensureActive()
                                    require(temp.length()==bytes && digest(temp.readBytes())==expected)
                                    check(temp.renameTo(target))
                                }finally{http.disconnect();temp.delete()}
                            }
                        }
                        status="Đã kiểm tra "+manifest.length()+" tệp có trên máy chủ."
                    }catch(e:CancellationException){status="Đã tạm dừng."}
                    catch(_:Exception){status="Chưa tải xong. Kiểm tra HTTPS, tài khoản, dung lượng và gói âm thanh máy chủ."}
                    finally{withContext(NonCancellable){count();job=null}}
                }
            }
            if(saved>0)Quiet(if(remove)"Xác nhận xóa các câu này, kể cả câu dùng chung" else "Xóa tệp âm thanh"){
                if(!remove)remove=true else {
                    job=scope.launch{
                        withContext(Dispatchers.IO){texts.forEach{audioFile(activity,it).delete()}}
                        count();remove=false;status="Đã dọn tệp.";job=null
                    }
                }
            }
        }
    }
}
