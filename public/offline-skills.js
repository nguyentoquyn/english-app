import {playSaved,silence} from "./offline-audio.js"
// The online lesson and the installed offline library share this exercise.
export function skillsPanel(parent,lines,scope,accent="us"){
  const panel=document.createElement("details")
  panel.className="skills-lab"
  panel.innerHTML='<summary>Luyện 4 kỹ năng · Nhập vai</summary><article></article>'
  parent.append(panel)
  const box=panel.querySelector("article")
  const roles=[...new Set(lines.map(l=>l.speaker))]
  const modes=["Nghe chép","Nhại câu","Nhập vai","Đọc hiểu","Viết lại"]
  const words=t=>t.toLowerCase().replace(/[.,!?;:”“"]/g,"").trim().split(/\s+/).filter(Boolean)
  const add=(tag,text="")=>{
    const el=document.createElement(tag)
    el.textContent=text
    box.append(el)
    return el
  }
  function button(text,fn){
    const el=add("button",text)
    el.type="button"
    el.onclick=fn
    return el
  }
  let i=0,mode=0,role=roles[0],rec,url,timer,version=0,audio,speaking=false
  function stop(){
    clearTimeout(timer)
    if(rec?.state==="recording")rec.stop()
    rec?.stream?.getTracks().forEach(t=>t.stop())
  }
  function clear(){
    version++
    silence()
    stop()
    audio?.pause()
    if(url)URL.revokeObjectURL(url)
    if(speaking)window.speechSynthesis?.cancel()
    speaking=false
  }
  function select(options,value,label,fn){
    const s=add("select")
    s.setAttribute("aria-label",label)
    options.forEach(v=>s.add(new Option(v,v,false,v===value)))
    s.onchange=()=>{fn(s.value);draw()}
  }
  function draw(){
    clear()
    const view=version
    box.replaceChildren()
    select(modes,modes[mode],"Hoạt động",v=>{mode=modes.indexOf(v);i=0})
    const line=lines[i],text=line.line
    if(mode===2)select(roles,role,"Vai của bạn",v=>{role=v;i=0})
    const mine=mode===2&&role===line.speaker
    const status=add("output")
    async function speak(rate){
      if(await playSaved(text,rate) || view!==version)return
      const tts=window.speechSynthesis
      const voices=tts?.getVoices().filter(v=>v.localService&&/^en/i.test(v.lang))||[]
      if(!voices.length){status.textContent="Máy thiếu giọng Anh ngoại tuyến. Chọn xem mẫu hoặc cài giọng trên thiết bị.";return}
      const u=new SpeechSynthesisUtterance(text)
      u.voice=voices.find(v=>v.lang===(accent==="uk"?"en-GB":"en-US"))||voices[0]
      u.rate=rate
      tts.cancel()
      speaking=true
      tts.speak(u)
    }
    if(mode===4){
      add("p","Viết lại cuộc trò chuyện bằng tiếng Anh. Đổi một chi tiết và kết thúc bằng một câu hỏi.")
      add("small",lines.map(l=>l.vi).join(" "))
      const field=add("textarea")
      field.rows=5
      field.setAttribute("aria-label","Bản viết lại")
      const key="wiu-writing:"+scope
      try{field.value=localStorage.getItem(key)||""}catch{}
      const feedback=add("p")
      function review(){
        const w=words(field.value),used=new Set(w.filter(t=>t.length>3&&lines.some(l=>words(l.line).includes(t))))
        feedback.textContent=w.length+" từ · "+(used.size?"Từ dùng lại: "+[...used].join(", "):"Thử dùng một cụm trong hội thoại.")+" "+(!field.value.trim().endsWith("?")?"Thử kết bằng câu hỏi.":"Đã có dấu hỏi ở cuối.")
      }
      field.oninput=()=>{review();try{localStorage.setItem(key,field.value);status.textContent="Đã lưu nháp trên máy"}catch{status.textContent="Không lưu được nháp"}}
      review()
      const keep=button("Giữ bản đầu để sửa",()=>{
        if(!field.value.trim()){status.textContent="Hãy viết bản đầu trước.";return}
        const first=field.value
        keep.disabled=true
        add("small","Bản đầu · "+first)
        const revision=add("p","Thử diễn đạt cùng ý bằng từ khác.")
        field.addEventListener("input",()=>{
          revision.textContent=first===field.value?"Thử diễn đạt cùng ý bằng từ khác.":"Bạn đã sửa câu. Kiểm tra lại thì và cách xưng hô."
        })
      })
      const original=button("Xem bản gốc",()=>{original.disabled=true;add("p",lines.map(l=>l.line).join(" "))})
      button("Xóa nháp",()=>{if(confirm("Xóa bản viết này?")){field.value="";field.dispatchEvent(new Event("input"))}})
      return
    }
    add("strong",(i+1)+"/"+lines.length+" · "+(mine?"Lượt của bạn":line.speaker))
    if(mode===3){
      add("p",text)
      add("small","Câu nào diễn đạt đúng ý?")
      const options=[...new Set([line.vi,...lines.map(l=>l.vi)])].filter(Boolean).slice(0,3)
      const offset=(i+1)%options.length
      for(const v of [...options.slice(offset),...options.slice(0,offset)])button(v,()=>status.textContent=v===line.vi?"Đúng ý. Hãy kể lại bằng lời của bạn.":"Đọc lại câu, chú ý từ khóa và chủ ngữ.")
    }else{
      if(mode===1||mode===2&&!mine)add("p",text)
      if(mine){
        if(i>0)add("small",lines[i-1].speaker+" · "+lines[i-1].line)
        add("p",line.vi)
      }
      button("Nghe mẫu",()=>speak(1))
      button("Nghe chậm",()=>speak(.75))
      if(mode===1||mine){
        add("small","Nhại theo nhịp hoặc tự trả lời. Ghi âm tối đa 30 giây, xóa khi chuyển câu.")
        const record=button("Ghi âm",async()=>{
          if(rec?.state==="recording"){stop();return}
          let stream
          record.disabled=true
          try{
            stream=await navigator.mediaDevices.getUserMedia({audio:true})
            if(view!==version){stream.getTracks().forEach(t=>t.stop());return}
            silence()
            window.speechSynthesis?.cancel()
            audio?.pause()
            const chunks=[]
            const r=new MediaRecorder(stream)
            rec=r
            r.ondataavailable=e=>chunks.push(e.data)
            r.onstop=()=>{
              stream.getTracks().forEach(t=>t.stop())
              if(view!==version)return
              if(url)URL.revokeObjectURL(url)
              url=URL.createObjectURL(new Blob(chunks,{type:r.mimeType}))
              audio.src=url
              audio.hidden=false
              record.textContent="Ghi lại"
            }
            r.start()
            timer=setTimeout(stop,30000)
            record.textContent="Dừng ghi"
          }catch{stream?.getTracks().forEach(t=>t.stop());status.textContent="Không dùng được micro. Bạn có thể gõ câu trả lời."}
          finally{record.disabled=false}
        })
        audio=add("audio")
        audio.controls=true
        audio.hidden=true
      }
      if(mode===0||mine){
        const field=add("textarea")
        field.placeholder=mine?"Gõ lời đáp của bạn":"Gõ câu vừa nghe"
        field.setAttribute("aria-label",field.placeholder)
        button("Đối chiếu",()=>{
          const typed=words(field.value)
          const missing=words(text).filter(t=>{const j=typed.indexOf(t);if(j<0)return true;typed.splice(j,1);return false})
          status.textContent=mine?"Một cách trả lời: "+text:words(text).join(" ")===words(field.value).join(" ")?"Khớp câu mẫu":(missing.length?"Nghe lại: "+missing.join(", "):"Kiểm tra trật tự và từ thừa.")+" · "+text
        })
      }
      const details=add("details")
      const summary=document.createElement("summary")
      summary.textContent="Xem mẫu và nghĩa"
      details.append(summary,text+" — "+line.vi)
    }
    if(i>0)button("Câu trước",()=>{i--;draw()})
    button(i+1===lines.length?"Sang hoạt động tiếp":"Câu tiếp theo",()=>{if(++i===lines.length){i=0;mode++}draw()})
  }
  panel.ontoggle=()=>{if(panel.open)draw();else clear()}
  const observer=new MutationObserver(()=>{if(!panel.isConnected)dispose()})
  observer.observe(parent,{childList:true})
  function visibility(){
    if(document.hidden){stop();audio?.pause()}
  }
  function dispose(){
    clear()
    observer.disconnect()
    panel.remove()
    document.removeEventListener("visibilitychange",visibility)
    window.removeEventListener("pagehide",clear)
  }
  document.addEventListener("visibilitychange",visibility)
  window.addEventListener("pagehide",clear)
  return dispose
}
