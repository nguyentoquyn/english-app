package app.wiuedu.learn

import android.annotation.SuppressLint
import android.webkit.*
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView

// Isolated origin. No session cookies from the study site or native JS bridge.
@SuppressLint("SetJavaScriptEnabled")
@Composable
internal fun ConversationLab(close:()->Unit) {
    BackHandler(onBack=close)
    AndroidView(
        modifier=Modifier.fillMaxSize(),
        factory={context->
            WebView(context).apply {
                settings.javaScriptEnabled=true
                settings.domStorageEnabled=true
                settings.allowFileAccess=false
                settings.allowContentAccess=false
                webViewClient=object:WebViewClient(){
                    override fun shouldOverrideUrlLoading(view:WebView,request:WebResourceRequest):Boolean{
                        if(request.isForMainFrame)close()
                        return true
                    }
                    override fun shouldInterceptRequest(view:WebView,request:WebResourceRequest):WebResourceResponse?{
                        val uri=request.url
                        val host=uri.host.orEmpty()
                        if(uri.scheme=="https" && (host=="huggingface.co" || host.endsWith(".hf.co")))return null
                        val path=uri.path.orEmpty()
                        if(host=="appassets.androidplatform.net" && path in setOf("/lab/index.html","/lab/chat.js","/lab/runtime.js","/lab/runtime.wasm")){
                            val type=when{
                                path.endsWith(".html")->"text/html"
                                path.endsWith(".wasm")->"application/wasm"
                                else->"text/javascript"
                            }
                            return WebResourceResponse(type,if(type=="application/wasm")null else "UTF-8",context.assets.open(path.drop(1)))
                        }
                        return WebResourceResponse("text/plain","UTF-8",null)
                    }
                }
                loadUrl("https://appassets.androidplatform.net/lab/index.html")
            }
        },
        onRelease={it.stopLoading();it.destroy()},
        update={}
    )
}
