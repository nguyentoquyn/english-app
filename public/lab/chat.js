
const $=id=>document.getElementById(id)
const url="https://huggingface.co/bartowski/SmolLM2-360M-Instruct-GGUF/resolve/7be6f65f1db715fe5dc5a4634c0d459b4eed42ec/SmolLM2-360M-Instruct-Q4_K_M.gguf"
const hash="2fa3f013dcdd7b99f9b237717fa0b12d75bbb89984cc1274be1471a465bac9c2"
const key=new URL(hash,location.href).href
const cacheName="wiu-model-v1"
const prompts={
 A1:["What do you like to eat?","When do you eat it?","Try adding a word about the taste."],
 A2:["Where would you like to travel?","What would you do there?","Try describing one day of your trip."],
 B1:["What skill would you like to learn?","How would you practise it?","Try explaining your plan with an example."]
}
const statsKey="wiu-pilot-7"
let started=false,engine,controller,mode="",history=[],turns=0
const level=()=>$("level").value
const status=s=>$("status").textContent=s
function stats(index){
 try{
  const rows=JSON.parse(localStorage.getItem(statsKey)||"{}")
  if(index!==undefined){
   const id=level()+" · "+mode
   rows[id]??=[0,0]
   rows[id][index]++
   localStorage.setItem(statsKey,JSON.stringify(rows))
  }
  $("stats").replaceChildren()
  for(const [name,[started,done]] of Object.entries(rows)){
   const p=document.createElement("p")
   p.textContent=name+" · "+done+"/"+started+" phiên hoàn thành"
   $("stats").append(p)
  }
 }catch{$("stats").textContent="Không thể lưu số liệu."}
}
$("clear").onclick=()=>{localStorage.removeItem(statsKey);stats()}
function bubble(s){
 const p=document.createElement("p")
 p.textContent=s
 $("log").append(p)
 return p
}
function ready(has){
 $("download").hidden=has
 $("remove").hidden=!has
 $("free").disabled=!has
}
function reset(){
 started=false;history=[];turns=0;mode=""
 $("goal").textContent=prompts[level()][0]
 $("log").replaceChildren()
 $("line").value=""
 $("form").hidden=true
 status("")
}
function begin(ai){
 if(!ai&&engine){engine.exit().catch(()=>{});engine=null}
 reset()
 mode=ai?"AI":"Mẫu"
 $("form").hidden=false
 $("line").focus()
}
async function busy(fn){
 controller=new AbortController()
 const controls=[...document.querySelectorAll("button:not(#cancel,#back),select,textarea")]
 controls.forEach(b=>b.disabled=true)
 $("cancel").hidden=false
 try{await fn(controller.signal)}
 catch(e){
  if(engine){await engine.exit().catch(()=>{});engine=null}
  status(controller.signal.aborted?"Đã hủy.":"Không thể chạy. Kiểm tra mạng khi tải, dung lượng và RAM hoặc chọn luyện theo mẫu.")
 }finally{
  $("progress").hidden=true
  $("cancel").hidden=true
  controls.forEach(b=>b.disabled=false)
  $("free").disabled=$("remove").hidden
  controller=null
 }
}
$("cancel").onclick=()=>controller?.abort()
$("back").onclick=()=>{controller?.abort();if(location.hostname!=="appassets.androidplatform.net")location.assign(navigator.onLine?"/gia-su":"/offline.html");else location.assign("/close")}

$("guided").onclick=()=>begin(false)
$("free").onclick=()=>begin(true)
$("level").onchange=$("reset").onclick=reset
$("download").onclick=()=>busy(async signal=>{
 status("Đang tải mô hình…")
 const res=await fetch(url,{credentials:"omit",referrerPolicy:"no-referrer",signal})
 if(!res.ok)throw Error("download")
 const reader=res.body.getReader(),parts=[]
 let bytes=0
 $("progress").hidden=false
 while(true){
  const {value,done}=await reader.read()
  if(done)break
  bytes+=value.length
  if(bytes>270590880){await reader.cancel();throw Error("size")}
  parts.push(value)
  $("progress").value=bytes
 }
 status("Đang kiểm tra SHA-256…")
 const blob=new Blob(parts)
 parts.length=0
 const digest=await crypto.subtle.digest("SHA-256",await blob.arrayBuffer())
 if(Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("")!==hash)throw Error("checksum")
 signal.throwIfAborted()
 const cache=await caches.open(cacheName)
 await cache.put(key,new Response(blob))
 if(signal.aborted){await cache.delete(key);signal.throwIfAborted()}
 ready(true)
 status("Đã kiểm tra mô hình. Chọn Bật hội thoại AI.")
})
$("remove").onclick=()=>busy(async()=>{
 if(engine)await engine.exit().catch(()=>{})
 engine=null
 await caches.delete(cacheName)
 reset();ready(false);status("Đã gỡ mô hình.")
})
const message=(role,text)=>"<|im_start|>"+role+"\n"+text.replace(/[<>]/g,"")+"<|im_end|>\n"
$("form").onsubmit=event=>{
 event.preventDefault()
 const input=$("line").value.trim()
 if(!input||controller||!mode)return
 busy(async signal=>{
  const ai=mode==="AI"
  if(!started){stats(0);started=true}
  let reply=prompts[level()][turns+1]
  const start=performance.now()
  if(ai){
   status("Đang chuẩn bị AI trên máy…")
   if(!engine){
    if(navigator.deviceMemory && navigator.deviceMemory<2){status("Máy ít RAM. Hãy chọn luyện theo mẫu.");return}
    const file=await (await caches.open(cacheName)).match(key)
    if(!file){ready(false);throw Error("missing")}
    const {Wllama}=await import("./runtime.js")
    engine=new Wllama({"single-thread/wllama.wasm":new URL("./runtime.wasm",location.href).href},{suppressNativeLog:true})
    await engine.loadModel([await file.blob()],{n_threads:1,n_ctx:1024,n_batch:128})
   }
   signal.throwIfAborted()
   status("Đang trả lời…")
   const prompt=message("system","You are a friendly English conversation partner. Use "+level()+" English. Reply to the learner in one short sentence and ask one related question. Never grade.")+
    (history.length?history.slice(-2).join(""):message("assistant",$("goal").textContent))+message("user",input)+"<|im_start|>assistant\n"
   reply=(await engine.createCompletion(prompt,{nPredict:64,onNewToken:(_token,_piece,text)=>{if(!signal.aborted)status("AI · "+text.split("<|")[0])},sampling:{temp:0.55},abortSignal:signal})).split("<|")[0].trim()
   signal.throwIfAborted()
   if(!reply||!/[a-z]{2}/i.test(reply)||/(.{10,})\1\1/i.test(reply)){
    status("Phản hồi chưa rõ. Thử câu ngắn hơn hoặc chọn luyện theo mẫu.");return
   }
   history=[message("user",input),message("assistant",reply)]
  }
  if(turns>=10){$("log").firstChild.remove();$("log").firstChild.remove()}
  bubble("Bạn · "+input)
  bubble(mode+" · "+reply)
  $("line").value=""
  turns++
  if(turns===2)stats(1)
  if(!ai&&turns===2)$("form").hidden=true
  status((turns>=2?"Đã đủ hai lượt. ":"")+(ai?"AI trên máy · "+((performance.now()-start)/1000).toFixed(1)+" giây":""))
 })
}
reset();stats();ready(false)
if(window.caches&&crypto.subtle){
 caches.open(cacheName).then(c=>c.match(key)).then(r=>ready(!!r)).catch(()=>status("Không có bộ nhớ ngoại tuyến."))
}else{$("download").disabled=true;status("AI cần HTTPS hoặc localhost. Bạn vẫn có thể luyện theo mẫu.")}
