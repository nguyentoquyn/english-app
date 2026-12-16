import {optionOrder,photoUrl} from "./offline-order.js"
import tutorData from "./offline-tutor-data.js"
import {tutorPanel} from "./offline-tutor.js"
import {audioManager,playSaved,silence} from "./offline-audio.js"
import {memoryPanel} from "./offline-recall.js"
import {skillsPanel} from "./offline-skills.js"
import {recallStore,runs,storage,flush,retry,practice} from "./offline-db.js"
import {gradeActivity,activityNote} from "./offline-grade.js"

if(location.pathname!=="/offline.html") history.replaceState(null,"","/offline.html")

const main=document.querySelector("main"), status=document.querySelector("#status")
function add(parent,tag,text=""){
  const el=document.createElement(tag)
  el.textContent=text
  parent.append(el)
  return el
}
function button(parent,text,action){
  const b=add(parent,"button",text)
  b.type="button"
  b.onclick=action
  return b
}
async function sync(){
  try{
    if(navigator.onLine) await flush()
    const data=await storage()
    const lessons=Object.values(data?.lessons||{})
    const snapshots=(await runs())?.lessons||{}
    const current=snapshots[decodeURIComponent(location.hash.slice(1))]
    if(current?.sent && main.querySelector("[data-waiting]")) await render()
    const exams=Object.values(snapshots).filter(r=>r.done&&!r.sent).length
    const memory=Object.values((await recallStore())?.lessons||{}).reduce((n,r)=>n+r.queue.length,0)
    const pending=memory+exams+lessons.reduce((sum,l)=>sum+l.queue.length,0)
    status.textContent=(navigator.onLine?"Có mạng":"Ngoại tuyến")+" · "+pending+" mục chờ gửi"
    if(lessons.some(l=>l.conflict)){
      status.textContent+=" · Mở lại kho bài để đối chiếu"
    }
    if(pending) await retry()
  }catch(e){status.textContent=e.message.includes("đăng nhập")?e.message:"Chưa đồng bộ được. Hãy thử lại.";await retry()}
}
let ticker
function addOfflineTutor(){
    const coach=add(main,"details")
    add(coach,"summary","Gia sư ngoại tuyến")
    const host=add(coach,"div")
    coach.ontoggle=()=>{if(coach.open&&!host.childElementCount)tutorPanel(host,tutorData,[],null)}
}
async function render(){
  silence()
  clearInterval(ticker)
  const hash=location.hash
  let data=await storage()
  const selected=decodeURIComponent(hash.slice(1))
  const copy=data?.lessons[selected]
  if(!copy?.paper && copy?.queue?.length===0 && navigator.onLine){
    try{
      const remote=await Promise.race([practice({unit:selected,read:true}),new Promise(resolve=>setTimeout(resolve,1800))])
      if(remote && remote.owner===data.id && remote.state.revision>copy.revision &&
          JSON.stringify(remote.state.ids)===JSON.stringify(copy.ids)){
        const state=remote.state
        data=await storage((all,id)=>{
          const current=all[selected]
          if(id!==remote.owner || current?.queue.length!==0 || current.revision!==copy.revision) return
          current.index=state.index
          current.revision=state.revision
          current.draft=state.answers[state.ids[state.index]]
        })
      }
    }catch{ /* The downloaded copy remains usable during outages. */ }
  }
  if(hash!==location.hash) return
  main.replaceChildren()
  if(!data){
    add(main,"h1","Kho bài ngoại tuyến")
    addOfflineTutor()
    return add(main,"p","Đăng nhập khi có mạng để tải thêm bài.")
  }
  const {lessons,id:owner}=data
  const unit=decodeURIComponent(location.hash.slice(1))
  const lesson=Object.hasOwn(lessons,unit)?lessons[unit]:null
  const attempts=await runs(all=>{
    for(const item of Object.values(all)){
      if(!item.done && Date.now()>=item.deadline){
        item.seconds=Math.ceil((item.deadline-item.start)/1000)
        item.done=true
      }
    }
  })
  if(attempts?.id!==owner || location.hash!==hash) return
  const run=attempts.lessons[unit]
  if(!lesson){
    add(main,"h1","Kho bài ngoại tuyến")
    addOfflineTutor()
    audioManager(main,Object.values(lessons))
    if(unit || !Object.keys(lessons).length) add(main,"p","Mở bài học khi có mạng và chọn “Tải bài luyện” để học tại đây.")
    for(const l of Object.values(lessons).sort((a,b)=>Number(!!b.paper)-Number(!!a.paper))){
      const row=add(main,"article")
      add(row,"a",l.title).href="#"+encodeURIComponent(l.unit)
      if(l.paper){
        const r=attempts.lessons[l.unit]
        add(row,"p","Thi thử · "+l.minutes+" phút · "+l.ids.length+" câu · "+(!r?"Chưa bắt đầu":r.sent?"Đã đồng bộ":r.done?"Chờ gửi":"Đang thi"))
        if(r&&!r.sent) continue
      }else add(row,"p",l.index+" / "+l.ids.length+" câu đã làm")
      if(l.conflict && l.queue.length){
        const first=l.queue[0]
        add(row,"p","Câu "+(first.index+1)+" khác tiến độ trên máy chủ. Bản máy này: "+first.answers[first.item]+" · Máy chủ: "+(l.conflict.answers[first.item]??"đã chuyển câu"))
        button(row,"Dùng tiến độ máy chủ cho câu này",async()=>{
          if(!confirm("Bỏ kết quả chờ gửi của riêng câu này?")) return
          await storage((all,id)=>{
            const local=all[l.unit]
            if(id!==owner || local.queue[0]?.operation!==first.operation) throw Error()
            local.queue.shift()
            local.revision=l.conflict.revision
            local.index=Math.max(local.index,l.conflict.index)
            if(!local.queue.length) local.index=l.conflict.index
            local.draft=l.conflict.answers[local.ids[local.index]]
            delete local.conflict
          })
          await sync()
          await render()
        })
      }
      button(row,"Xóa bản tải",async()=>{
        if(l.paper){
          if(!confirm("Xóa đề và kết quả đã đồng bộ trên máy?")) return
          await runs((all,id)=>{
            if(id!==owner || (all[l.unit]&&!all[l.unit].sent)) throw Error()
            delete all[l.unit]
          })
        }else if(!confirm("Xóa bài tải về và "+l.queue.length+" câu chưa gửi?")) return
        await storage((all,id)=>{
          if(owner!==id || all[l.unit].queue.length!==l.queue.length) throw Error()
          delete all[l.unit]
        })
        await render()
        await sync()
      })
    }
    return
  }
  const {activities,ids,revision}=lesson
  const index=run?.index??lesson.index
  if(!run || run.done)audioManager(main,[lesson])
  if(lesson.paper){
    add(main,"h1",lesson.title)
    if(!run || run.done){
      if(run){
        const results=activities.map(q=>gradeActivity(q,run.answers[q.id]||""))
        add(main,"h2",results.filter(r=>r.correct).length+" / "+ids.length+" câu đúng")
        add(main,"p",run.sent?"Đã đồng bộ":"Đã lưu trên máy · Chờ đồng bộ")
        results.forEach((result,i)=>{
          const d=add(main,"details")
          add(d,"summary","Câu "+(i+1)+(result.correct?" · Đúng":" · Cần ôn"))
          add(d,"p",activities[i].prompt)
          add(d,"p","Gợi ý: "+result.expected)
          add(d,"small",activityNote(activities[i]))
        })
        if(!run.sent){void retry();main.lastElementChild.dataset.waiting="true";return}
      }
      add(main,"p",lesson.minutes+" phút · "+ids.length+" câu. Đồng hồ vẫn chạy khi đóng trang. Hết giờ sẽ tự nộp khi mở lại.")
      button(main,run?"Thi lại":"Bắt đầu thi",async()=>{
        const start=Date.now()
        await runs((all,id)=>{
          if(id!==owner || (all[unit]&&!all[unit].sent)) throw Error()
          all[unit]={unit,owner,paper:lesson.paper,ids,operation:crypto.randomUUID(),start,deadline:start+lesson.minutes*60000,index:0,answers:{}}
        })
        await render()
      }).className="primary"
      return
    }
    lesson.draft=run.answers[ids[index]]
  }
  const a=activities[index]
  if(!run) add(main,"small",lesson.title)
  if(lesson.words?.length){
    memoryPanel(main,lesson.words,owner,sync)
    const deck=add(main,"details")
    add(deck,"summary","Ôn nhanh · "+lesson.words.length+" từ")
    const face=add(deck,"article")
    let i=0
    function flip(){
      const w=lesson.words[i]
      face.replaceChildren()
      add(face,"h2",w.word)
      add(face,"small",w.ipa)
      const reveal=add(face,"details")
      add(reveal,"summary","Xem nghĩa")
      add(reveal,"p",w.vi)
      add(reveal,"p",w.example)
      button(face,"Từ tiếp theo",()=>{i=(i+1)%lesson.words.length;flip()})
    }
    flip()
  }
  if(lesson.dialogue?.length){
    skillsPanel(main,lesson.dialogue,owner+":"+unit)
    const script=add(main,"details")
    add(script,"summary","Hội thoại song ngữ")
    for(const line of lesson.dialogue){
      add(script,"p",line.speaker+" · "+line.line)
      add(script,"small",line.vi)
    }
  }
  if(!a){
    add(main,"h1","Đã hoàn thành phần luyện")
    add(main,"a","Quay về kho bài").href="/offline.html"
    return
  }
  add(main,"p","Câu "+(index+1)+" / "+ids.length)
  const bar=add(main,"progress")
  bar.max=ids.length
  bar.value=index
  add(main,"h1",a.prompt)
  if(photoUrl(a.id)){const img=add(main,"img");img.src=photoUrl(a.id);img.alt="Ảnh đề bài TOEIC Part 1";img.style.maxWidth="100%"}
  if(a.wrong || a.hint) add(main,"p",a.wrong||a.hint)
  if(a.say){
    button(main,"Nghe mẫu",async()=>{
      if(await playSaved(a.say))return
      const voice=window.speechSynthesis?.getVoices().find(v=>v.localService && /^en/i.test(v.lang))
      if(!voice){details.open=true;return}
      const utterance=new SpeechSynthesisUtterance(a.say)
      utterance.voice=voice
      utterance.onerror=()=>details.open=true
      speechSynthesis.speak(utterance)
    })
    const details=add(main,"details")
    add(details,"summary","Xem lời thoại")
    add(details,"p",a.say)
    details.open=a.type==="speak"
  }
  const form=add(main,"form"),start=Date.now()
  let answer
  if(a.options || a.type==="bool"){
    const options=a.options||["Đúng","Sai"]
    optionOrder(a.id,options.length).forEach(i=>{
      const text=options[i]
      const label=add(form,"label")
      const radio=add(label,"input")
      radio.type="radio"
      radio.name="answer"
      radio.value=a.options?String(i):["dung","sai"][i]
      radio.checked=radio.value===lesson.draft
      radio.required=true
      label.append(" "+text)
    })
    answer=()=>form.elements.answer.value
  }else if(a.pairs){
    const choices=a.pairs.map(p=>{
      const select=add(add(form,"label",p.left),"select")
      select.required=true
      select.add(new Option("Chọn nghĩa",""))
      for(const pair of [...a.pairs].reverse()) select.add(new Option(pair.right,pair.right))
      if(lesson.draft==="complete") select.value=p.right
      return select
    })
    answer=()=>choices.every((s,i)=>s.value===a.pairs[i].right)?"complete":""
  }else{
    if(a.type==="order" || a.lines) add(form,"p",[...(a.lines||a.answer.split(" "))].reverse().join(" / "))
    const field=add(form,"textarea")
    field.required=true
    field.maxLength=2000
    field.value=lesson.draft||""
    field.placeholder=a.type==="speak"?"Đọc to rồi gõ lại câu vừa nói":"Nhập câu trả lời"
    field.setAttribute("aria-label",field.placeholder)
    answer=()=>field.value.trim()
  }
  if(run){
    const clock=add(main,"strong")
    main.prepend(clock)
    const nav=add(form,"nav")
    const note=add(form,"output")
    const save=async(next,done=false)=>{
      const value=answer()
      const now=Date.now()
      try{
        if(!await runs((all,id)=>{
          const current=all[unit]
          if(owner!==id || current?.operation!==run.operation) throw Error()
          if(current.done) return
          if(now<current.deadline){
            current.answers[a.id]=value
            current.index=next
          }
          if(done || now>=current.deadline){
            current.done=true
            current.seconds=Math.max(1,Math.ceil((Math.min(current.deadline,now)-current.start)/1000))
          }
        })) throw Error()
        note.textContent="Đã lưu trên máy"
        if(done || next!==index || now>=run.deadline){
          await render()
          if(done || now>=run.deadline){await retry();await sync();if(location.hash===hash) await render()}
        }
      }catch{note.textContent="Không lưu được. Kiểm tra bộ nhớ hoặc tài khoản."}
    }
    form.oninput=()=>save(index)
    form.onsubmit=e=>e.preventDefault()
    if(index>0) button(nav,"Câu trước",()=>save(index-1))
    if(index+1<ids.length) button(nav,"Câu tiếp",()=>save(index+1)).className="primary"
    button(nav,"Nộp bài",()=>{if(confirm("Nộp bài ngay?")) save(index,true)})
    function tick(){
      const left=Math.ceil((run.deadline-Date.now())/1000)
      clock.textContent="Còn "+Math.floor(Math.max(0,left)/60)+":"+String(Math.max(0,left)%60).padStart(2,"0")
      if(left<=0){clearInterval(ticker);save(index,true)}
    }
    ticker=setInterval(tick,1000)
    tick()
    return
  }
  const submit=add(form,"button","Kiểm tra")
  submit.className="primary"
  const message=add(form,"output")
  form.onsubmit=async e=>{
    e.preventDefault()
    const value=answer()
    if(!value){message.textContent=a.pairs?"Hãy kiểm tra lại các cặp.":"Hãy nhập câu trả lời.";return}
    submit.disabled=true
    const event={owner,unit,ids,index,revision,item:a.id,answers:{[a.id]:value},operation:crypto.randomUUID(),seconds:Math.min(600,Math.max(1,Math.round((Date.now()-start)/1000)))}
    try{
      if(!await storage((all,id)=>{
        const local=all[unit]
        if(id!==owner || local.index!==index || local.ids[index]!==a.id) throw Error()
        local.queue.push(event)
        local.index++
        delete local.draft
      })) throw Error()
    }catch{message.textContent="Chưa lưu được. Kiểm tra bộ nhớ và mở lại bài.";submit.disabled=false;return}
    const result=gradeActivity(a,value)
    form.replaceChildren()
    add(form,"h2",result.correct?"Chính xác!":"Đáp án gợi ý: "+result.expected)
    add(form,"p",activityNote(a))
    button(form,"Tiếp tục",render).className="primary"
    await retry()
    await sync()
  }
}
window.addEventListener("hashchange",render)
window.addEventListener("online",sync)
window.addEventListener("offline",sync)
window.addEventListener("focus",sync)
document.querySelector("#retry").onclick=async()=>{await sync();if(!location.hash) await render()}
render().catch(()=>main.textContent="Không mở được kho bài. Hãy kiểm tra quyền lưu trữ.")
sync()
