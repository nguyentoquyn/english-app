// Stable across reloads. Submit original indices so existing answer keys remain valid.
export function optionOrder(id,count){
  const order=Array.from({length:count},(_,i)=>i)
  if(/^exam-toeic200-p[12]-[BCDEFGHIJKLM]-/.test(id))return order
  if(!id?.startsWith("exam-toeic"))return order
  let seed=2166136261
  for(const char of id)seed=Math.imul(seed^char.charCodeAt(0),16777619)
  for(let i=count-1;i>0;i--){
    seed^=seed<<13
    seed^=seed>>>17
    seed^=seed<<5
    const j=(seed>>>0)%(i+1)
    ;[order[i],order[j]]=[order[j],order[i]]
  }
  return order
}
export function photoUrl(id){
  const m=/^exam-toeic200-p1-([BCDEFGHIJKLM])-([1-6])$/.exec(id)
  if(!m)return ""
  const batch={B:0,C:1,D:2,E:0,F:1,G:2,H:3,I:4,J:5,K:6,L:7,M:8}[m[1]]
  return "/toeic-photos/"+(batch*6+Number(m[2])-1)+".jpg"
}
