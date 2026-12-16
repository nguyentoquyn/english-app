-keep class app.wiuedu.learn.ProgressDb { *; }
-keep class app.wiuedu.learn.ProgressDb$* { *; }
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
