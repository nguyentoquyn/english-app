package app.wiuedu.learn

import androidx.compose.animation.*
import androidx.compose.animation.core.*
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import org.json.JSONArray
import java.time.LocalDate
import java.time.ZoneId
import kotlin.random.Random

internal val missions=listOf("pairs","gap","flight")
private val names=listOf("Ghép cặp từ","Tìm từ còn thiếu","Ghép câu cùng Ú")
private fun todayQuest()=LocalDate.now(ZoneId.of("Asia/Ho_Chi_Minh"))
internal fun dailyWords(day:LocalDate,bank:JSONArray)=List(4){bank.getJSONArray(((day.toEpochDay()+it)%bank.length()).toInt())}
internal fun sentenceOrder(words:List<String>,seed:Int):List<Int>{
    val order=words.indices.shuffled(Random(seed))
    return if(order.map{words[it]}==words)order.reversed() else order
}

@Composable private fun PilotMark(){
    val flight=rememberInfiniteTransition(label="flight")
    val lift=flight.animateFloat(0f,7f,infiniteRepeatable(tween(1200),RepeatMode.Reverse),label="lift")
    Canvas(Modifier.size(68.dp).graphicsLayer{translationY=-lift.value}){
        val u=size.width/100f
        fun dot(x:Int,y:Int,r:Int,c:Color)=drawCircle(c,r*u,Offset(x*u,y*u))
        val sun=Color(0xFFFFCC45)
        dot(50,50,46,Color(0xFF1BC2AC))
        dot(50,60,34,Color(0xFFFFF6D8))
        for(x in listOf(33,67)){
            dot(x,24,17,sun);dot(x,24,12,Ink);dot(x-3,20,4,Color.Cyan)
            dot(x,56,8,Ink);dot(x+2,53,3,White)
        }
        dot(50,69,7,sun)
        drawLine(Color(0xFFFF754A),Offset(27*u,89*u),Offset(73*u,89*u),9*u)
    }
}

@Composable internal fun DailyArcade(activity:MainActivity,profile:String,revision:Int,bump:()->Unit){
    var day by remember{mutableStateOf(todayQuest())}
    var wins by remember(profile,day){mutableStateOf(emptyList<String>())}
    var xp by remember(profile){mutableLongStateOf(0)}
    var game by remember(profile,day){mutableIntStateOf(-1)}
    var saved by remember(game,day){mutableStateOf("")}
    var busy by remember{mutableStateOf(false)}
    val scope=rememberCoroutineScope()
    val db=activity.store()
    LaunchedEffect(profile,revision){
        while(true){
            day=todayQuest()
            val stats=DbIo.await{db.questWins(day.toString()) to db.xpTotal()}
            wins=stats.first;xp=stats.second
            delay(30000)
        }
    }
    val count=missions.count{it in wins}
    val progress by animateFloatAsState(count/3f,tween(480),label="progress")
    Surface(shape=RoundedCornerShape(26.dp),shadowElevation=4.dp,modifier=Modifier.fillMaxWidth()){
        Column(verticalArrangement=Arrangement.spacedBy(10.dp)){
            Column(Modifier.fillMaxWidth().background(Brush.linearGradient(listOf(Color(0xFF174B79),Color(0xFF5F41B8)))).padding(16.dp)){
                Row(verticalAlignment=Alignment.CenterVertically){
                    Column(Modifier.weight(1f)){
                        Text("Nhiệm vụ hôm nay",fontWeight=FontWeight.Black,color=White,fontSize=20.sp)
                        Text("$count/3   •   $xp XP tổng",color=Color(0xFFFFDF83),fontWeight=FontWeight.Bold)
                    }
                    PilotMark()
                }
                LinearProgressIndicator(progress={progress},modifier=Modifier.fillMaxWidth().height(9.dp),color=Color(0xFF62E9C2),trackColor=Color(0xFF384688))
            }
            Column(Modifier.padding(start=12.dp,end=12.dp,bottom=14.dp).animateContentSize(),verticalArrangement=Arrangement.spacedBy(8.dp)){
                Body(if("daily" in wins)"★ Đã nhận đủ 45 XP hôm nay!" else "Mỗi trò 10 XP · Đủ ba trò nhận thêm 15 XP.",true)
                if(game<0){
                    names.forEachIndexed{i,name->
                        Tap((if(missions[i] in wins)"★  " else "◇  ")+name+(if(missions[i] in wins)" · Chơi lại" else "  +10"),missions[i] !in wins){game=i}
                    }
                }else{
                    val current=game
                    Body(names[current])
                    key(day,current){
                        if(saved.isEmpty()){
                            ArcadeRound(activity,profile,current,day,busy){
                                if(!busy){
                                    busy=true
                                    val earnedDay=day.toString()
                                    val id=missions[current]
                                    scope.launch{
                                        try{
                                            val result=DbIo.await{
                                                val prior=db.questWins(earnedDay)
                                                db.completeQuest(profile,earnedDay,id)
                                                Triple(prior,db.questWins(earnedDay),db.xpTotal())
                                            }
                                            wins=result.second;xp=result.third
                                            saved=when{
                                                id in result.first->"Đã luyện lại · XP hôm nay đã nhận"
                                                "daily" in wins && "daily" !in result.first->"★ +25 XP · Đủ ba nhiệm vụ!"
                                                else->"★ +10 XP · Đã lưu trên máy"
                                            }
                                            requestSessionSync(activity,profile,history=true)
                                            bump()
                                        }finally{busy=false}
                                    }
                                }
                            }
                        }else{
                            val scale=remember{Animatable(.65f)}
                            LaunchedEffect(Unit){scale.animateTo(1f,spring(dampingRatio=.45f))}
                            Text(saved,modifier=Modifier.graphicsLayer{scaleX=scale.value;scaleY=scale.value},fontSize=19.sp,fontWeight=FontWeight.Bold)
                        }
                    }
                    Quiet("Về bảng nhiệm vụ",!busy){game=-1}
                }
            }
        }
    }
}

@Composable private fun ArcadeRound(activity:MainActivity,profile:String,game:Int,day:LocalDate,busy:Boolean,finish:()->Unit){
    val rows=remember(day){dailyWords(day,JSONArray(activity.assets.open("quest-words.json").bufferedReader().use{it.readText()}))}
    val order=remember(day){listOf(2,0,3,1)}
    val haptic=LocalHapticFeedback.current
    var round by remember{mutableIntStateOf(0)}
    var msg by remember{mutableStateOf("")}
    fun answer(ok:Boolean){
        msg=if(ok)"Đúng rồi!" else "Chưa đúng. Thử lại nhé!"
        if(ok){
            haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
            if(round==if(game==0)3 else 2)finish() else round++
        }
    }
    if(busy){Body("Đang lưu…");return}
    if(game==0){
        var selected by remember{mutableIntStateOf(-1)}
        var hits by remember{mutableStateOf(setOf<Int>())}
        Body("Chọn từ rồi chọn nghĩa. · $round/4",true)
        Row(horizontalArrangement=Arrangement.spacedBy(6.dp)){
            Column(Modifier.weight(1f)){
                rows.forEachIndexed{i,row->Tap(row.getString(0),selected==i,enabled=i !in hits){selected=i;msg=""}}
            }
            Column(Modifier.weight(1f)){
                order.forEach{i->Quiet(rows[i].getString(1),selected>=0&&i !in hits){
                    val ok=selected==i
                    if(ok){hits=hits+i;selected=-1}
                    answer(ok)
                }}
            }
        }
    }else if(game==1){
        val index=((day.toEpochDay()+round)%4).toInt()
        Body("Câu ${round+1}/3 · "+rows[index].getString(2))
        order.forEach{i->Quiet(rows[i].getString(0)){answer(i==index)}}
    }else{
        val deck=remember(profile,day){
            val book=PhraseBook.read(activity,profile)
            List(book.length()){book.getJSONObject(it)}.filter{!it.getBoolean("deleted")&&it.getString("en").trim().split(Regex("\\s+")).size in 3..12}
                .sortedByDescending{it.getLong("at")}
        }
        if(deck.isEmpty()){Body("Hãy thêm câu từ 3 đến 12 từ vào sổ.");return}
        val row=deck[(day.dayOfMonth+round)%deck.size]
        val en=row.getString("en")
        val words=en.trim().split(Regex("\\s+"))
        val shuffled=remember(round){sentenceOrder(words,day.dayOfYear+round)}
        var picked by remember(round){mutableStateOf(listOf<Int>())}
        val scope=rememberCoroutineScope()
        val accent=LocalLook.current.accent
        Body("Câu ${round+1}/3 · "+row.getString("vi"))
        FoamBlock{Body(if(picked.isEmpty())"Chọn từ để ghép câu…" else picked.joinToString(" "){words[it]})}
        shuffled.chunked(2).forEach{pair->
            Row(horizontalArrangement=Arrangement.spacedBy(6.dp)){
                pair.forEach{i->Tap(words[i],false,enabled=i !in picked,modifier=Modifier.weight(1f)){picked=picked+i;msg=""}}
            }
        }
        Tap("Kiểm tra",true,enabled=picked.size==words.size){answer(picked.map{words[it]}==words)}
        Quiet("Bỏ từ cuối",picked.isNotEmpty()){picked=picked.dropLast(1);msg=""}
        Quiet("Gợi ý",picked.size<words.size){msg="Từ tiếp theo · "+words[picked.size]}
        Quiet("Nghe mẫu"){scope.launch{speakAndWait(activity,en,accent,.85f,false)}}
    }
    if(msg.isNotEmpty())Body(msg)
}
