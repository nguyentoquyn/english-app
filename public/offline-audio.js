const name="wiu-voices-1"
const hash=async data=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",data)),v=>v.toString(16).padStart(2,"0")).join("")
const idFor=text=>hash(new TextEncoder().encode(text))
const key=id=>"/api/audio?id="+id
let player,link,generation=0
export function silence(){
  generation++
  player?.pause()
  if(link)URL.revokeObjectURL(link)
  link=null
}
export async function playSaved(text,rate=1){
  silence()
  const current=generation
  try{
    const hit=await (await caches.open(name)).match(key(await idFor(text)))
    if(!hit)return false
    const blob=await hit.blob()
    if(current!==generation)return true
    link=URL.createObjectURL(blob)
    player=new Audio(link)
    player.playbackRate=rate
    window.speechSynthesis?.cancel()
    await player.play()
    return true
  }catch{return current!==generation}
}

export function audioManager(parent,lessons){
  const texts=[...new Set(lessons.flatMap(l=>[...(l.dialogue||[]).map(d=>d.line),...l.activities.map(a=>a.say)]).filter(Boolean))]
  if(!texts.length)return
  const section=document.createElement("details")
  parent.append(section)
  section.innerHTML='<summary>Âm thanh ngoại tuyến</summary><p></p><button>Tải / tiếp tục</button><button hidden>Tạm dừng</button><button>Xóa âm thanh</button><output></output>'
  const [start,pause,remove]=section.querySelectorAll("button")
  const state=section.querySelector("p"),note=section.querySelector("output")
  const ids=Promise.all(texts.map(idFor))
  async function count(){
    const keys=new Set((await (await caches.open(name)).keys()).map(r=>new URL(r.url).searchParams.get("id")))
    state.textContent=(await ids).filter(id=>keys.has(id)).length+" / "+texts.length+" câu đã lưu · Giọng Mỹ"
  }
  section.ontoggle=()=>{if(section.open)count().catch(()=>note.textContent="Không mở được bộ nhớ.")}
  remove.onclick=async()=>{
    if(!confirm("Xóa tệp của các câu này trên trình duyệt, kể cả câu dùng chung giữa các bài?"))return
    const cache=await caches.open(name)
    for(const id of await ids)await cache.delete(key(id))
    note.textContent=""
    await count()
  }
  start.onclick=async()=>{
    const control=new AbortController()
    pause.onclick=()=>control.abort()
    pause.hidden=false
    start.disabled=remove.disabled=true
    note.textContent="Đang kiểm tra các tệp đã có…"
    try{
      const res=await fetch("/api/audio",{method:"POST",headers:{"Content-Type":"application/json","X-Practice":"1"},body:JSON.stringify({ids:await ids}),signal:control.signal})
      if(!res.ok)throw Error()
      const {files}=await res.json()
      if(!files.length){note.textContent="Máy chủ chưa có tệp. Bạn vẫn có thể dùng giọng trên máy.";return}
      const cache=await caches.open(name),todo=[]
      for(const file of files){
        control.signal.throwIfAborted()
        const old=await cache.match(key(file.id))
        if(!old||await hash(await old.arrayBuffer())!==file.hash)todo.push(file)
      }
      const bytes=todo.reduce((sum,f)=>sum+f.bytes,0)
      const space=await navigator.storage?.estimate?.()
      if(space&&space.quota-space.usage<bytes){note.textContent="Không đủ dung lượng. Hãy dọn tệp âm thanh cũ.";return}
      if(bytes&&!confirm("Tải "+todo.length+" tệp · "+(bytes/1048576).toFixed(2)+" MB?")){note.textContent="Đã hủy.";return}
      let done=0
      for(const file of todo){
        if(!section.isConnected)control.abort()
        const r=await fetch(key(file.id),{signal:control.signal,redirect:"error"})
        if(!r.ok)throw Error()
        const buffer=await r.arrayBuffer()
        if(buffer.byteLength!==file.bytes||await hash(buffer)!==file.hash)throw Error()
        await cache.put(key(file.id),new Response(buffer,{headers:{"Content-Type":"audio/wav"}}))
        note.textContent="Đã tải "+(++done)+" / "+todo.length
      }
      note.textContent=files.length===texts.length?"Sẵn sàng nghe khi mất mạng.":"Còn "+(texts.length-files.length)+" câu dùng giọng của thiết bị."
    }catch{note.textContent=control.signal.aborted?"Đã tạm dừng.":"Chưa tải xong. Kiểm tra mạng, đăng nhập và bộ nhớ rồi tải tiếp."}
    finally{start.disabled=remove.disabled=false;pause.hidden=true;await count()}
  }
}
