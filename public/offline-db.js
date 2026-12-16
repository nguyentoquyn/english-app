// One transaction covers both the active profile and its pending answers.
/** @param {string} [owner] */
export function storage(change, owner, bucket='library:') {
  return new Promise((resolve,reject)=>{
    const open = indexedDB.open("wiu-practice",1)
    open.onupgradeneeded = ()=>open.result.createObjectStore("data")
    open.onerror = ()=>reject(open.error)
    open.onsuccess = ()=>{
      const db=open.result, tx=db.transaction("data","readwrite"), store=tx.objectStore("data")
      let result
      tx.oncomplete=()=>resolve(result)
      tx.onabort=()=>reject(tx.error || Error("Dữ liệu đã thay đổi. Hãy tải lại trang."))
      db.close()
      if(owner!==undefined){ store.put(owner,"active"); return }
      const active=store.get("active")
      active.onsuccess=()=>{
        const id=active.result
        if(!id) return
        const key=bucket+id, read=store.get(key)
        read.onsuccess=()=>{
          const lessons=read.result || {}
          if(change){
            try {change(lessons,id)} catch {tx.abort();return}
            store.put(lessons,key)
          }
          result={lessons,id}
        }
      }
    }
  })
}

export async function practice(body){
  const res=await fetch("/api/practice",{method:"POST",redirect:"error",
    headers:{"Content-Type":"application/json","X-Practice":"1"},
    body:JSON.stringify(body),signal:AbortSignal.timeout(15000)})
  if(!res.ok && res.status!==409) throw Error("Hãy đăng nhập lại đúng tài khoản và thử đồng bộ.")
  return {status:res.status,...await res.json()}
}

export const runs=change=>storage(change,undefined,"attempts:")

async function sendExam(run){
  const res=await fetch("/api/studio",{method:"POST",redirect:"error",
    headers:{"Content-Type":"application/json","X-Practice":"1"},
    body:JSON.stringify(run),signal:AbortSignal.timeout(30000)})
  if(!res.ok || !(await res.json()).ok) throw Error("Đề chưa đồng bộ")
  await runs((all,id)=>{
    const current=all[run.unit]
    if(id===run.owner && current?.operation===run.operation) current.sent=true
  })
}

export const recallStore=change=>storage(change,undefined,"memory:")
export async function downloadMemory(owner,keys){
  if(!keys.length)return
  const response=await fetch("/api/studio",{method:"POST",headers:{"Content-Type":"application/json","X-Practice":"1"},
    body:JSON.stringify({owner,deck:true,keys:[...new Set(keys)]}),signal:AbortSignal.timeout(30000)})
  if(!response.ok) throw Error("Chưa tải được lịch ôn")
  const {deck}=await response.json()
  await recallStore((all,id)=>{
    if(id!==owner)throw Error()
    for(const [key,data] of Object.entries(deck)){
      const old=all[key]
      if(old?.queue?.length || (old?.card?.lastReview||0)>(data.card?.lastReview||0))continue
      all[key]={...data,queue:[]}
    }
  })
}

async function sendMemory(){
  const data=await recallStore()
  if(!data)return
  for(const row of Object.values(data.lessons)){
    for(const recall of row.queue){
      const r=await fetch("/api/studio",{method:"POST",headers:{"Content-Type":"application/json","X-Practice":"1"},
        body:JSON.stringify({owner:data.id,recall}),signal:AbortSignal.timeout(15000)})
      if(!r.ok)throw Error("Chưa gửi được kết quả ôn")
      const result=await r.json()
      if(!result.ok) throw Error()
      await recallStore((all,id)=>{
        const local=all[recall.key]
        if(id!==data.id||local?.queue[0]?.operation!==recall.operation)return
        local.queue.shift()
        if(!local.queue.length)Object.assign(local,result)
      })
    }
  }
}

export async function flush(){
  const attempts=await runs()
  let failed=false
  try{await sendMemory()}catch{failed=true}
  for(const run of Object.values(attempts?.lessons||{})){
    if(!run.done && run.deadline<=Date.now()){
      await runs((all,id)=>{
        const current=all[run.unit]
        if(id===run.owner && current?.operation===run.operation && !current.done){
          current.done=true
          current.seconds=Math.ceil((current.deadline-current.start)/1000)
        }
      })
    }
    const latest=(await runs())?.lessons[run.unit]
    if(latest?.done && !latest.sent) try{await sendExam(latest)}catch{failed=true}
  }
  const data=await storage()
  if(!data) return
  for(const lesson of Object.values(data.lessons)){
    for(const event of lesson.queue){
      let res
      try{res=await practice(event)}catch{failed=true;break}
      await storage((all,id)=>{
        const local=all[event.unit]
        if(id!==event.owner || local?.queue[0]?.operation!==event.operation) return
        if(res.status===409){local.conflict=res.state;return}
        local.queue.shift()
        local.revision=res.state.revision
        delete local.conflict
      })
      if(res.status===409) break
    }
  }
  if(failed) throw Error("Chưa gửi hết dữ liệu")
}

export async function retry(){
  try {
    const reg=await navigator.serviceWorker.getRegistration()
    await reg?.sync?.register("wiu-practice")
  } catch { /* Retry on the next online event or visit. */ }
}

// Keep verified parts separate from the installed library until the entire pack is ready.
export async function lessonPack(owner,paper,full,signal,progress){
  const base={owner,paper,full,parts:true,download:true}
  const request=async extra=>{
    const res=await fetch("/api/studio",{method:"POST",headers:{"Content-Type":"application/json","X-Practice":"1"},
      body:JSON.stringify({...base,...extra}),signal:AbortSignal.any([signal,AbortSignal.timeout(60000)])})
    if(!res.ok)throw Error()
    return res
  }
  const manifest=await (await request({})).json()
  if(manifest.owner!==owner)throw Error()
  const bucket="parts:"+paper+":"+Number(full)+":"
  const staged=await storage(null,undefined,bucket)
  if(staged?.id!==owner)throw Error()
  const parts=manifest.parts
  const digest=async text=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text))),b=>b.toString(16).padStart(2,"0")).join("")
  let bytes=0
  const chunks=[]
  for(const {hash,bytes:size} of parts){
    const local=staged.lessons[hash]
    if(local && await digest(local)===hash)chunks.push(local)
    else{chunks.push(null);bytes+=size}
  }
  const estimate=await navigator.storage?.estimate?.()
  if(estimate && estimate.quota-estimate.usage<bytes*2)throw Error("quota")
  if(!confirm("Lưu 1 đề và "+manifest.count+" bài luyện · Còn tải "+(bytes/1048576).toFixed(2)+" MB học liệu. Âm thanh tải riêng. Giữ nguyên lượt thi và câu chờ gửi."))return null
  for(const [part,{hash}] of parts.entries()){
    signal.throwIfAborted()
    progress("Đang chuẩn bị phần "+(part+1)+" / "+parts.length)
    if(chunks[part])continue
    const text=await (await request({part,hash})).text()
    if(await digest(text)!==hash)throw Error("checksum")
    if(!await storage((all,id)=>{
      if(id!==owner)throw Error()
      for(const h of Object.keys(all))if(!parts.some(p=>p.hash===h))delete all[h]
      all[hash]=text
    },undefined,bucket))throw Error()
    chunks[part]=text
  }
  const [exam,...lessons]=chunks.flatMap(chunk=>JSON.parse(chunk))
  return {exam,lessons,clear:()=>storage((all,id)=>{
    if(id===owner)for(const {hash} of parts)delete all[hash]
  },undefined,bucket)}
}
