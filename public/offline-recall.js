import "./offline-fsrs.js"
import {normalizeAnswer} from "./offline-grade.js"
import {recallStore,retry} from "./offline-db.js"

const week=604800000
function probe(row,now){
  return row?.firstAt && !row.tested && now-row.firstAt>=week
}
export function memoryPanel(parent,words,owner,sync){
  const panel=document.createElement("details")
  parent.append(panel)
  panel.innerHTML='<summary>Tự nhớ · Active Recall</summary><article></article>'
  const box=panel.querySelector("article")
  panel.ontoggle=()=>{if(panel.open)draw().catch(()=>box.textContent="Không mở được lịch ôn.")}
  async function draw(){
    const data=await recallStore()
    if(data?.id!==owner)return
    const now=Date.now(), rows=data.lessons
    const ordered=words.map(w=>({w,row:rows[w.id]})).sort((a,b)=>
      Number(!!probe(b.row,now))-Number(!!probe(a.row,now))||(a.row?.card?.due||0)-(b.row?.card?.due||0))
    const {w,row}=ordered[0]
    const seven=probe(row,now)
    if(!seven && row?.card?.due>now){
      box.textContent="Đã ôn hết. Lượt tiếp theo lúc "+new Date(Math.min(...ordered.map(({row:r})=>Math.min(r.card.due,r.tested||!r.firstAt?Infinity:r.firstAt+week)))).toLocaleString("vi-VN")
      return
    }
    const example=row?.context?.[0]||w.example||""
    const gap=example.replace(new RegExp("(?<![a-zA-Z])"+w.word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![a-zA-Z])","gi"),"____")
    box.innerHTML='<strong></strong><p></p><form><textarea maxlength="200" required aria-label="Nhập từ tiếng Anh" placeholder="Nhập từ tiếng Anh" spellcheck="false"></textarea><button class="primary">Kiểm tra</button><button type="button">Chưa nhớ · Xem đáp án</button></form><small>Đúng tính mức Tốt. Sai hoặc xem đáp án tính mức Quên.</small><output></output>'
    box.querySelector("strong").textContent=seven?"Kiểm tra sau 7 ngày":"Nhớ lại từ"
    box.querySelector("p").textContent=gap===example?w.vi:gap
    const field=box.querySelector("textarea")
    let busy=false
    box.querySelector("form").onsubmit=e=>{e.preventDefault();if(field.value.trim())submit(field.value.trim())}
    box.querySelector('[type="button"]').onclick=()=>submit("")
    async function submit(answer){
      if(busy)return
      busy=true
      const at=Date.now(),hit=!!answer&&normalizeAnswer(answer)===normalizeAnswer(w.word)
      let due
      try{
        if(!await recallStore((all,id)=>{
          const local=all[w.id]??={queue:[]}
          const c=local.card
          if(id!==owner||c?.lastReview!==row?.card?.lastReview)throw Error()
          const current=c?{...c,due:new Date(c.due),last_review:c.lastReview?new Date(c.lastReview):undefined,
            scheduled_days:c.scheduledDays,learning_steps:c.learningSteps}:globalThis.FSRS.createEmptyCard(new Date(at))
          const next=globalThis.FSRS.fsrs().next(current,new Date(at),hit?3:1).card
          due=next.due
          local.card={...next,due:next.due.getTime(),lastReview:at,scheduledDays:next.scheduled_days,learningSteps:next.learning_steps}
          local.firstAt??=at
          if(probe(local,at))local.tested=at
          local.queue.push({key:w.id,answer,at,operation:crypto.randomUUID()})
        }))throw Error()
      }catch{box.querySelector("output").textContent="Chưa lưu được. Hãy mở lại thẻ và kiểm tra dung lượng.";busy=false;return}
      box.innerHTML='<strong></strong><p></p><small></small><button>Tiếp tục ôn</button>'
      box.querySelector("strong").textContent=(hit?"Đúng":"Cần ôn lại")+" · "+w.word+" — "+w.vi
      box.querySelector("p").textContent=example
      box.querySelector("small").textContent=(row?.context?.[1]||"Đã lưu trên máy.")+" Lịch FSRS dự kiến · "+due.toLocaleString("vi-VN")
      if(!hit){
        const correct=document.createElement("textarea"),note=document.createElement("output")
        correct.placeholder="Gõ lại từ đúng"
        correct.oninput=()=>note.textContent=normalizeAnswer(correct.value)===normalizeAnswer(w.word)?"Đã sửa đúng":"Đối chiếu với câu mẫu"
        box.querySelector("button").before(correct,note)
      }
      box.querySelector("button").onclick=draw
      await retry()
      await sync()
    }
  }
}
