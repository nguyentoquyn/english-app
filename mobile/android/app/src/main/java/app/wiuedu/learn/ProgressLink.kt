package app.wiuedu.learn

import android.app.job.*
import android.content.ComponentName
import android.content.Context
import androidx.compose.runtime.*
import kotlinx.coroutines.*
import org.json.JSONObject
import java.net.URL

private const val JOB = 4073
private fun endpoint(server:String): URL {
    val url=URL(server)
    require(url.protocol=="https" && url.userInfo==null && url.host.isNotEmpty())
    return URL(url,"/api/progress-sync")
}

internal fun requestSessionSync(context:Context,profile:String,history:Boolean=false){
    if(!PracticeQueue.store(context).getBoolean("on:history:"+profile,false)) return
    context.getSystemService(JobScheduler::class.java).schedule(
        JobInfo.Builder(if(history) 4075 else 4074,ComponentName(context,ProgressJob::class.java))
            .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setMinimumLatency(1500).setPersisted(true).build())
}

private suspend fun reconcile(context:Context, store:ProgressDb,sessionOnly:Boolean=false) {
    val prefs=PracticeQueue.store(context)
    val server=context.getSharedPreferences("wiuedu",0).getString("server","").orEmpty()
    val profile=DbIo.await { store.readProfile().keyId }
    val key="history:$profile"
    val binding=prefs.getString(key,null) ?: return
    if(!prefs.getBoolean("on:$key",false)) return
    val link=JSONObject(binding)
    require(server==link.getString("server"))
    val owner=link.getString("owner")
    if(!sessionOnly){
        val packet=JSONObject().put("owner",owner).put("phrasesOnly",true).put("phrases",PhraseBook.read(context,profile))
        val reply=exchange(endpoint(server),packet)
        require(reply.getString("owner")==owner && prefs.getBoolean("on:$key",false))
        PhraseBook.merge(context,profile,reply.getJSONArray("phrases"))
    }
    val plans=context.getSharedPreferences("daily-plan-v1",0)
    val planKey="plan:"+profile
    val local=plans.getString(planKey,null)
    var eventsOnly=false
    do {
        val body=DbIo.await {
            require(store.readProfile().keyId==profile)
            (if(sessionOnly) JSONObject().put("sessionOnly",true) else store.syncData(eventsOnly)).put("owner",owner)
        }
        local?.let {JSONObject(it)}?.takeIf {it.has("id")}?.let {body.put("session",it)}
        val result=exchange(endpoint(server),body)
        require(result.getString("owner")==owner && prefs.getBoolean("on:$key",false))
        if(!sessionOnly) DbIo.await { store.mergeData(result,profile,body.getJSONArray("events")) }
        if(plans.getString(planKey,null)==local && prefs.getBoolean("on:$key",false)){
            result.optJSONObject("session")?.let { plans.edit().putString(planKey,it.toString()).apply() }
        }
        if(sessionOnly) return
        eventsOnly=true
    } while(result.optBoolean("more") || body.getJSONArray("events").length()==250)
    ReviewWidget.refresh(context)
    prefs.edit().putString("status:$key","Đã đồng bộ lúc "+java.time.LocalDateTime.now().withNano(0).toString().replace('T',' ')).apply()
}

class ProgressJob:JobService(){
    private val jobs=mutableMapOf<Int,Job>()
    override fun onStartJob(params:JobParameters):Boolean {
        jobs[params.jobId]=CoroutineScope(Dispatchers.Main).launch {
            val result=runCatching {
                val store=DbIo.await { ProgressDb(applicationContext) }
                try { reconcile(applicationContext,store,params.jobId==4074) } finally { store.closeSync() }
            }
            ensureActive()
            if(result.isFailure) {
                val key=DbIo.await { ProgressDb(applicationContext).let { db -> try {db.readProfile().keyId} finally {db.closeSync()} } }
                PracticeQueue.store(applicationContext).edit().putString("status:history:$key","Chưa đồng bộ được. Kiểm tra đăng nhập và mạng.").apply()
            }
            jobs.remove(params.jobId)
            jobFinished(params,result.exceptionOrNull() is java.io.IOException)
        }
        return true
    }
    override fun onStopJob(params:JobParameters):Boolean {jobs.remove(params.jobId)?.cancel();return true}
}

@Composable
internal fun ProgressLink(activity:MainActivity, revision:Int, bump:()->Unit){
    val prefs=remember { PracticeQueue.store(activity) }
    val scope=rememberCoroutineScope()
    var key by remember { mutableStateOf("") }
    var xp by remember { mutableLongStateOf(0L) }
    var account by remember { mutableStateOf<JSONObject?>(null) }
    var busy by remember { mutableStateOf(false) }
    var enabled by remember { mutableStateOf(false) }
    var note by remember { mutableStateOf("") }
    LaunchedEffect(revision){
        val data=DbIo.await { activity.store().readProfile().keyId to activity.store().xpTotal() }
        key="history:"+data.first
        xp=data.second
        enabled=prefs.getBoolean("on:$key",false)
    }
    if(key.isEmpty()) return
    val scheduler=activity.getSystemService(JobScheduler::class.java)
    fun runSync(confirm:Boolean){
        busy=true
        scope.launch {
            try {
                if(!enabled){
                    val server=activity.practiceServer()
                    val user=exchange(endpoint(server),JSONObject().put("read",true)).put("server",server)
                    val previous=prefs.getString(key,null)?.let { JSONObject(it) }
                    require(previous==null || (previous.getString("owner")==user.getString("owner") && previous.getString("server")==server))
                    if(!confirm || account?.getString("owner")!=user.getString("owner") || account?.getString("server")!=server){
                        account=user
                        note=""
                        return@launch
                    }
                    require(scheduler.schedule(JobInfo.Builder(JOB,ComponentName(activity,ProgressJob::class.java))
                        .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPersisted(true).setPeriodic(3600000L).build())==JobScheduler.RESULT_SUCCESS)
                    prefs.edit().putString(key,user.toString()).putBoolean("on:$key",true).apply()
                    enabled=true
                    account=null
                }
                reconcile(activity,activity.store())
                note=""
                bump()
            } catch(e:CancellationException){throw e}
            catch(_:Exception){note="Chưa đồng bộ. Kiểm tra HTTPS, mạng và tài khoản web đã liên kết."}
            finally {busy=false}
        }
    }
    Line("$xp XP · "+if(busy) "Đang kết nối…" else if(enabled) "Đồng bộ ngay" else "Liên kết tiến độ web",!busy){runSync(false)}
    account?.let {
        Body("Hợp nhất lịch sử thi, điểm bài học, XP, huy hiệu, Sổ luyện câu và lịch ôn với "+it.getString("name")+" trên "+it.getString("server")+". Hồ sơ này sẽ gắn với tài khoản đó.")
        Tap("Xác nhận và bật đồng bộ nền",true,enabled=!busy){runSync(true)}
        Line("Hủy",!busy){account=null}
    }
    if(enabled){
        Body(prefs.getString("status:$key","Chờ đồng bộ").orEmpty(),muted=true)
        Line("Tắt đồng bộ tiến độ",!busy){
            prefs.edit().putBoolean("on:$key",false).apply()
            scheduler.cancel(JOB)
            scheduler.cancel(4074)
            scheduler.cancel(4075)
            enabled=false
        }
    }
    if(note.isNotEmpty()) Body(note,muted=true)
}
