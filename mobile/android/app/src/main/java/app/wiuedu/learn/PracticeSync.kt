package app.wiuedu.learn

import android.webkit.CookieManager
import androidx.compose.runtime.*
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.net.URL
import javax.net.ssl.HttpsURLConnection

internal suspend fun exchange(endpoint: URL, body: JSONObject): JSONObject {
    val cookie = CookieManager.getInstance().getCookie(endpoint.toString())
    require(!cookie.isNullOrEmpty()) { "Hãy đăng nhập trong bản web của ứng dụng." }
    return withContext(Dispatchers.IO) {
        val http = endpoint.openConnection() as HttpsURLConnection
        try {
            http.connectTimeout = 8000
            http.readTimeout = 10000
            http.instanceFollowRedirects = false
            http.requestMethod = "POST"
            http.doOutput = true
            http.setRequestProperty("Cookie", cookie)
            http.setRequestProperty("Content-Type", "application/json")
            http.setRequestProperty("X-Practice", "1")
            http.outputStream.use { it.write(body.toString().toByteArray()) }
            val code = http.responseCode
            require(code == 200 || code == 409) { "Kiểm tra tài khoản và phiên bản bài học trên web." }
            val stream = if (code == 409) http.errorStream else http.inputStream
            JSONObject(stream.bufferedReader().use { it.readText() })
        } finally {
            http.disconnect()
        }
    }
}

@Composable
internal fun PracticeSync(activity: MainActivity, unit: String, localKey: String, ids: List<String>, index: Int,
                          answers: Map<String,String>, applyState: (Int,Map<String,String>) -> Unit) {
    val scope = rememberCoroutineScope()
    var message by remember { mutableStateOf("") }
    var account by remember { mutableStateOf<JSONObject?>(null) }
    var busy by remember { mutableStateOf(false) }
    val current by rememberUpdatedState(index to answers)
    val endpoint = remember { runCatching {
        val url = URL(activity.practiceServer())
        require(url.protocol == "https" && url.userInfo == null && url.host.isNotEmpty())
        URL(url, "/api/practice")
    }.getOrNull() }
    if (endpoint == null) {
        Body("Lưu trên máy · Đăng nhập bản web qua HTTPS để đồng bộ.", muted = true)
        return
    }
    val prefs = remember { PracticeQueue.store(activity) }
    val key = activity.practiceServer() + "|" + localKey
    var linked by remember(key) { mutableStateOf(prefs.getString("link:$key",null)) }
    var confirmed by remember(key) { mutableStateOf<String?>(null) }
    var background by remember(key) { mutableStateOf(prefs.getString("notice:$key","").orEmpty()) }
    var priorSnapshot by remember(key) { mutableStateOf(index to answers) }
    DisposableEffect(key) {
        val listener = android.content.SharedPreferences.OnSharedPreferenceChangeListener { p, field ->
            if (field == "notice:$key") background = p.getString(field,"").orEmpty()
        }
        prefs.registerOnSharedPreferenceChangeListener(listener)
        onDispose { prefs.unregisterOnSharedPreferenceChangeListener(listener) }
    }
    LaunchedEffect(key, linked) {
        val owner = linked ?: return@LaunchedEffect
        if (prefs.contains("pending:$key")) {
            PracticeQueue.schedule(activity)
            return@LaunchedEffect
        }
        val before = current
        try {
            val remote = exchange(endpoint,JSONObject().put("unit",unit).put("read",true))
            if (linked != owner || owner != remote.getString("owner") || before != current || busy) return@LaunchedEffect
            val state = remote.getJSONObject("state")
            if (state.getJSONArray("ids").toString()!=JSONArray(ids).toString()) return@LaunchedEffect
            val next = state.getInt("index")
            val map = state.getJSONObject("answers")
            val values = map.keys().asSequence().associateWith { map.getString(it) }
            if (next !in ids.indices || next < before.first) return@LaunchedEffect
            if (before.second.any { (id,value) -> values[id] != value }) {
                background = "Có thay đổi trên web. Chọn Đồng bộ phần luyện để đối chiếu."
                return@LaunchedEffect
            }
            prefs.edit().putLong("revision:$key",state.getLong("revision")).apply()
            priorSnapshot = next to values
            applyState(next, values)
        } catch (_: Exception) { /* Local progress remains available. */ }
    }
    LaunchedEffect(index, answers, linked) {
        val owner = linked ?: return@LaunchedEffect
        if (priorSnapshot == (index to answers)) return@LaunchedEffect
        priorSnapshot = index to answers
        prefs.edit().putString("notice:$key","Đã lưu trên máy · Chờ đồng bộ").apply()
        PracticeQueue.enqueue(activity,key,JSONObject().put("server",activity.practiceServer())
            .put("owner",owner).put("unit",unit).put("ids",JSONArray(ids))
            .put("index",index).put("answers",JSONObject(answers)))
    }
    fun sync(choice: String) {
        if (busy) return
        busy = true
        val before = index to answers
        scope.launch {
            try {
                val payload = JSONObject().put("unit",unit)
                val prior = account
                val response = if (prior == null) {
                    exchange(endpoint,payload.put("read",true))
                } else {
                    val remote = prior.getJSONObject("state")
                    val values = JSONObject(answers)
                    if (choice == "web") {
                        val conflicts = prior.getJSONArray("fields")
                        for (i in 0 until conflicts.length()) values.remove(conflicts.getString(i))
                    }
                    exchange(endpoint,payload.put("owner",prior.getString("owner"))
                        .put("revision",if (choice == "merge") -1 else remote.getInt("revision"))
                        .put("ids",JSONArray(ids)).put("index",index)
                        .put("answers",values))
                }
                if (prior == null && linked != null && response.getString("owner") != linked) {
                    message = "Tài khoản web đã đổi. Hãy tắt đồng bộ nền trước."
                    return@launch
                }
                val state = response.getJSONObject("state")
                require(state.getJSONArray("ids").toString()==JSONArray(ids).toString()) { "Học liệu khác phiên bản. Đã giữ bản trên máy." }
                if (state.getInt("index") >= ids.size) {
                    account = null
                    message = "Đã xong phần luyện trên web. Bản trên máy được giữ riêng."
                } else if (prior == null) {
                    account = response
                    message = "Gửi câu trả lời phần luyện tới " + response.getString("name") + " · " + endpoint.host + "?"
                } else if (response.optJSONArray("conflicts")?.length() != 0) {
                    prior.put("state",state).put("fields",response.getJSONArray("conflicts"))
                    account = JSONObject(prior.toString()).put("conflict",true)
                    message = "Bản nháp khác nhau. Chọn bản muốn tiếp tục."
                } else if (before != current) {
                    message = "Bạn vừa sửa bài. Hãy đồng bộ lại."
                    account = null
                } else {
                    val map = state.getJSONObject("answers")
                    val values = map.keys().asSequence().associateWith { map.getString(it) }
                    val userId = prior.getString("owner")
                    if (linked != null && userId != linked) {
                        message = "Tài khoản web đã đổi. Hãy tắt đồng bộ nền trước."
                        account = null
                        return@launch
                    }
                    confirmed = userId
                    priorSnapshot = state.getInt("index") to values
                    prefs.edit().putLong("revision:$key",state.getLong("revision"))
                        .remove("pending:$key").remove("notice:$key").apply()
                    applyState(state.getInt("index"),values)
                    account = null
                    message = "Đã đồng bộ phần luyện đến câu " + (state.getInt("index")+1)
                }
            } catch (e: IllegalArgumentException) {
                account = null
                message = e.message ?: "Chưa đồng bộ được."
            } catch (_: Exception) {
                account = null
                message = "Chưa đồng bộ được. Bài vẫn lưu trên máy."
            } finally { busy = false }
        }
    }
    if (message.isNotEmpty()) Body(message, muted=true)
    if (linked != null) {
        if (background.isNotEmpty()) Body(background, muted=true)
        Quiet("Tắt đồng bộ nền bài này") {
            prefs.edit().remove("link:$key").remove("pending:$key").remove("notice:$key").apply()
            linked = null
            confirmed = null
            account = null
            message = "Bài vẫn lưu trên máy."
        }
    } else if (confirmed != null) {
        Quiet("Bật đồng bộ nền bài này") {
            prefs.edit().putString("link:$key",confirmed).apply()
            linked = confirmed
            message = "Đã bật đồng bộ nền cho phần luyện."
        }
    }
    if (busy) Body("Đang kết nối…", muted=true)
    else if (account == null) Quiet("Đồng bộ phần luyện") { sync("read") }
    else {
        if (account?.optBoolean("conflict")==true) {
            Quiet("Giữ nháp trên máy") { sync("local") }
            Quiet("Dùng nháp trên web") { sync("web") }
        } else Quiet("Xác nhận đồng bộ") { sync("merge") }
        Quiet("Hủy") { account=null; message="" }
    }
}
