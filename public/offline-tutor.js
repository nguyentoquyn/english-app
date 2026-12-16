// A tiny on-device nearest-neighbour classifier. Fit IDF on each turn's examples.
const tokens=text=>text.toLowerCase().replace(/[’‘]/g,"'").match(/[a-z']+/g)||[]
export function predict(options,text){
  const query=new Set(tokens(text).filter(t=>!["maybe","prefer","thanks","i"].includes(t)))
  const docs=options.flatMap((o,i)=>[o.line,...o.examples].filter(s=>!tokens(s).includes("no")).map(s=>({i,terms:new Set(tokens(s))})))
  const weight=term=>Math.log((docs.length+1)/(1+docs.filter(d=>d.terms.has(term)).length))+1
  const mass=set=>[...set].reduce((n,t)=>n+weight(t)**2,0)
  const scores=options.map(()=>0)
  for(const {i,terms} of docs){
    const shared=new Set([...terms].filter(t=>query.has(t)))
    if(![...shared].some(t=>!docs.some(d=>d.i!==i&&d.terms.has(t)) && !/^(a|an|the|i|please|can|could|would|like|have|to|for|in|my|some|what|it|of|is|with|do|me|just|you|i'd|we|on|and|by|at)$/.test(t)))continue
    scores[i]=Math.max(scores[i],mass(shared)/Math.sqrt(mass(terms)*mass(query)))
  }
  const best=Math.max(...scores),index=scores.indexOf(best)
  const normalized=t=>tokens(t).join(" ")
  const exact=options.findIndex(o=>[o.line,...o.examples].some(s=>normalized(s)===normalized(text)))
  if(exact>=0)return exact
  if(/\b(no|not|never|don't|can't|instead|or)\b/.test(normalized(text)))return -1
  return best>=.28&&scores.every((v,i)=>i===index||v===0)?index:-1
}

function locate(rule,text){
  const [a,b]=rule, input=tokens(text)
  let fragment=""
  input.some((t,i)=>{
    if(!a.split("|").includes(t))return false
    if(i>0 && /^(did|does|can|could|should|must|will)$/.test(input[i-1]) && /^(go|have)$/.test(input[i+1]))return false
    const next=/^(did|does)$/.test(t)&&/^(he|she|it|they|you|we|i)$/.test(input[i+1])?i+2:i+1
    if(!b.split("|").includes(input[next]))return false
    const words=input.slice(i,next+1)
    fragment=words.join(" ")+" → "+(t==="listen"?"listen to music":[...words.slice(0,-1),rule[2]].join(" ").trim()).replace(/^i /,"I ")
    return true
  })
  return fragment
}

export function diagnose(rules,text){
  return rules.filter(rule=>locate(rule,text))
}

export function tutorPanel(root,data,errors,listen){
  let scene=data.scenes[0],node=0,history=[],ai=false
  const el=(parent,tag,text="")=>{
    const child=document.createElement(tag)
    child.textContent=text
    parent.append(child)
    return child
  }
  const button=(parent,text,fn)=>{
    const b=el(parent,"button",text)
    b.type="button"
    b.onclick=fn
    return b
  }
  function advice(parent,text){
    const hits=diagnose(data.rules,text)
    if(!hits.length)el(parent,"p","Chưa nhận diện được mẫu lỗi. Hãy đối chiếu với câu mẫu hoặc thử một câu ngắn hơn.")
    for(const rule of hits){
      const card=el(parent,"article")
      el(card,"strong",rule[3])
      el(card,"p","Gợi ý sửa · "+locate(rule,text))
      el(card,"p",rule[4])
      el(card,"p",rule[5])
      const answer=el(card,"input")
      answer.placeholder="Điền vào chỗ trống"
      answer.setAttribute("aria-label",rule[5])
      const feedback=el(card,"output")
      button(card,"Thử lại",()=>feedback.textContent=answer.value.toLowerCase().trim()===rule[6]?"Đúng rồi. Hãy tự đặt một câu mới.":"Gợi ý: "+rule[4])
      button(card,"Xem đáp án",()=>feedback.textContent=rule[6])
    }
  }
  function reset(){history=[];node=0;draw()}
  function draw(){
    const saved=root.querySelector(".personal-review")
    root.replaceChildren()
    root.classList.add("wiu-tutor")
    el(root,"h2","Gia sư · Luyện tình huống")
    el(root,"p","Hội thoại theo kịch bản. AI thử nghiệm chỉ gợi ý nhánh trên máy, không chấm điểm.")
    el(root,"a","Hội thoại tự do · Thử nghiệm ↗").href="/lab/index.html"
    const picker=el(root,"select")
    picker.setAttribute("aria-label","Tình huống")
    data.scenes.forEach((s,i)=>picker.add(new Option(s.title,String(i),false,s===scene)))
    picker.onchange=()=>{scene=data.scenes[Number(picker.value)];reset()}
    const toggle=button(root,ai?"AI trên máy · Đang bật":"Bật AI trên máy",()=>{ai=!ai;draw()})
    toggle.setAttribute("aria-pressed",String(ai))
    el(root,"p",scene.goal)
    for(const turn of history){
      el(root,"p",turn.prompt)
      el(root,"strong","Bạn · "+turn.answer)
      if(turn.result)el(root,"p",turn.result)
    }
    if(node<0){
      el(root,"h3","Đã hoàn tất tình huống")
      button(root,"Thử nhánh khác",reset)
    }else{
      const current=scene.nodes[node]
      const choose=(option,answer=option.line)=>{
        history.push({prompt:current.prompt,answer,result:option.result})
        node=option.next
        draw()
      }
      const card=el(root,"article")
      el(card,"small","Lượt "+(history.length+1)+" / 2")
      el(card,"h3",current.prompt)
      if(listen)button(card,"Nghe câu hỏi",()=>listen(current.prompt))
      const hint=el(card,"details")
      el(hint,"summary","Gợi ý")
      el(hint,"p",current.hint)
      if(ai){
        const input=el(card,"textarea")
        input.placeholder="Thử trả lời bằng tiếng Anh"
        input.maxLength=300
        input.setAttribute("aria-label",input.placeholder)
        const output=el(card,"div")
        output.setAttribute("aria-live","polite")
        input.oninput=()=>output.replaceChildren()
        button(card,"Đề xuất nhánh",()=>{
          const value=input.value.trim()
          output.replaceChildren()
          const match=predict(current.options,value)
          if(diagnose(data.rules,value).length)advice(output,value)
          if(match<0){el(output,"p","Chưa rõ ý bạn. Chọn một câu mẫu bên dưới.");return}
          const option=current.options[match]
          el(output,"p","Ý gần nhất · "+option.line)
          button(output,"Dùng lời đáp của tôi",()=>choose(option,value))
        })
      }
      el(card,"small","Hoặc chọn câu mẫu")
      for(const option of current.options)button(card,option.line,()=>choose(option))
      if(history.length)button(card,"Làm lại",reset)
    }
    if(saved){root.append(saved);return}
    const coach=el(root,"details")
    coach.className="personal-review"
    el(coach,"summary","Phân tích lỗi và luyện sửa")
    el(coach,"p","Thử một câu, ví dụ She go to work. Kiểm tra theo mẫu, có thể bỏ sót hoặc hiểu sai ngữ cảnh.")
    const field=el(coach,"textarea")
    field.placeholder="Nhập một câu tiếng Anh"
    field.maxLength=500
    const result=el(coach,"div")
    result.setAttribute("aria-live","polite")
    button(coach,"Phân tích câu",()=>{result.replaceChildren();advice(result,field.value)})
    if(errors.length)el(coach,"h3","Ưu tiên ôn · "+errors.length+" câu")
    for(const item of errors){
      const d=el(coach,"details")
      el(d,"summary",item.timesWrong+" lần · "+item.prompt)
      el(d,"p","Bạn đã trả lời: "+(item.answer||"Bỏ trống"))
      const review=el(d,"input")
      review.placeholder="Thử tự sửa trước khi xem"
      const note=el(d,"output")
      button(d,"Đối chiếu",()=>{
        note.textContent=(review.value.trim().toLowerCase()===item.expected.trim().toLowerCase()?"Khớp mẫu. ":"Mẫu: "+item.expected+". ")+item.explain
      })
      if(diagnose(data.rules,item.sentence).length)advice(d,item.sentence)
    }
  }
  draw()
}
