package app.wiuedu.learn

import android.app.job.JobInfo
import android.app.job.JobParameters
import android.app.job.JobScheduler
import android.app.job.JobService
import android.content.ComponentName
import android.content.Context
import kotlinx.coroutines.*
import org.json.JSONObject
import java.net.URL

// One coalesced snapshot per linked lesson. Never store the WebView session cookie here.
internal object PracticeQueue {
    private const val JOB = 4072
    fun store(context: Context) = context.getSharedPreferences("wiu-background-v1", Context.MODE_PRIVATE)

    fun schedule(context: Context) {
        val scheduler = context.getSystemService(JobScheduler::class.java)
        if (scheduler.getPendingJob(JOB) != null) return
        scheduler.schedule(JobInfo.Builder(JOB, ComponentName(context, PracticeJob::class.java))
            .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
            .setMinimumLatency(3000L)
            .setPersisted(true)
            .setBackoffCriteria(30000L, JobInfo.BACKOFF_POLICY_EXPONENTIAL)
            .build())
    }

    fun enqueue(context: Context, key: String, body: JSONObject) {
        val prefs = store(context)
        if (!prefs.contains("link:$key")) return
        prefs.edit().putString("pending:$key", body.toString()).apply()
        schedule(context)
    }

    suspend fun drain(context: Context): Boolean {
        val prefs = store(context)
        var retry = false
        val server = context.getSharedPreferences("wiuedu", Context.MODE_PRIVATE).getString("server","")
        val snapshot = prefs.all
        for ((name, raw) in snapshot) {
            if (!name.startsWith("pending:") || raw !is String) continue
            val key = name.removePrefix("pending:")
            val owner = prefs.getString("link:$key",null) ?: continue
            try {
                val body = JSONObject(raw)
                if (body.getString("server") != server || owner != body.getString("owner")) continue
                val url = URL(server)
                require(url.protocol == "https" && url.userInfo == null)
                body.remove("server")
                body.put("revision",prefs.getLong("revision:$key",-1L))
                val result = exchange(URL(url,"/api/practice"),body)
                if (prefs.getString("link:$key",null) != owner) continue
                if (result.optJSONArray("conflicts")?.length() != 0) {
                    prefs.edit().putString("notice:$key","Cần đối chiếu hai bản. Chọn Đồng bộ phần luyện.").apply()
                    continue
                }
                val state = result.getJSONObject("state")
                val edit = prefs.edit().putLong("revision:$key",state.getLong("revision"))
                if (prefs.getString(name,null) == raw) {
                    edit.remove(name).putString("notice:$key","Đã đồng bộ phần luyện")
                } else retry = true
                edit.apply()
            } catch (e: CancellationException) {
                throw e
            } catch (_: IllegalArgumentException) {
                prefs.edit().putString("notice:$key","Kiểm tra đăng nhập và đồng bộ lại.").apply()
            } catch (_: Exception) {
                retry = true
            }
        }
        return retry || prefs.all.any { (key, value) ->
            key.startsWith("pending:") && snapshot[key] != value
        }
    }
}

class PracticeJob : JobService() {
    private var task: Job? = null

    override fun onStartJob(params: JobParameters): Boolean {
        task = CoroutineScope(Dispatchers.Main).launch {
            val retry = PracticeQueue.drain(applicationContext)
            ensureActive()
            jobFinished(params, retry)
        }
        return true
    }

    override fun onStopJob(params: JobParameters): Boolean {
        task?.cancel()
        return true
    }
}
