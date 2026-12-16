const $=id=>document.getElementById(id),panel=$("panel"),level=$("level");
const note=text=>$("status").textContent=text;
function el(tag,text,parent=panel,cls=""){
 const node=document.createElement(tag);node.textContent=text;node.className=cls;parent.append(node);return node;
}
function btn(text,action,parent=panel,cls=""){
 const b=el("button",text,parent,cls);b.onclick=action;return b;
}
const key="wiu-cloud-study-v1",progress=new Map();
let words=[],lines=[],mode="review",speaker;
const norm=s=>s.normalize("NFC").toLowerCase().trim().replaceAll("’","'").replace(/\s+/g," ");
const fold=s=>norm(s).normalize("NFD").replace(/\p{M}/gu,"").replaceAll("đ","d");
const scoped=x=>!level.value||x.level===level.value;
function restore(data){
 const valid=new Set(words.map(w=>w.id));
 if(!Array.isArray(data)||data.some(p=>!p||!valid.has(p.id)||!Number.isInteger(p.step)||p.step<0||p.step>5||!Number.isSafeInteger(p.time)||p.time<0||p.time>Date.now()+300000))throw Error();
 for(const row of data)if(!progress.has(row.id)||progress.get(row.id).time<row.time)progress.set(row.id,row);
}
function save(){
 try{localStorage.setItem(key,JSON.stringify([...progress.values()]))}catch{note("Không lưu được trên máy. Hãy xuất tiến độ trước khi đóng.")}
}
function stop(){speaker?.pause();window.speechSynthesis?.cancel()}
function play(text,url){
 stop();
 function voice(){
   if(!window.speechSynthesis)return note("Thiết bị chưa có giọng đọc.");
   const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=.88;u.onerror=()=>note("Hãy kiểm tra giọng tiếng Anh trên thiết bị.");speechSynthesis.speak(u);
 }
 if(!url)return voice();
 const a=new Audio(url);speaker=a;a.play().catch(()=>{if(a===speaker)voice()});
}
const intervals=[0,1,3,7,14,30];
function due(w){const p=progress.get(w.id);return p?p.time+intervals[p.step]*86400000:Infinity}
function draw(){
 stop();panel.replaceChildren();
 for(const name of ["review","library","listen"])$(name).setAttribute("aria-pressed",String(mode===name));
 const pool=words.filter(scoped),ready=pool.filter(w=>due(w)<=Date.now()).sort((a,b)=>due(a)-due(b));
 $("summary").textContent=pool.length.toLocaleString("vi-VN")+" từ · "+ready.length+" đến hạn · "+pool.filter(w=>progress.has(w.id)).length+" đã học";
 if(mode==="library"){
   const search=el("input","");search.type="search";search.placeholder="Tìm từ, nghĩa hoặc ví dụ…";search.setAttribute("aria-label","Tra từ");
   const list=el("div","");let limit=12;
   function show(){
     list.replaceChildren();
     const term=fold(search.value),matches=pool.filter(w=>fold(w.word+" "+w.vi+" "+w.example).includes(term));
     el("small",matches.length+" kết quả",list);
     for(const w of matches.slice(0,limit)){
       const row=el("section","",list,"row"),p=el("p","",row);
       el("b",w.word+" · "+w.level,p);el("br","",p);el("span",w.vi,p);el("br","",p);el("small",w.example,p);
       btn("▶ Nghe",()=>play(w.word),row)
     }
     if(limit<matches.length)btn("Xem thêm",()=>{limit+=12;show()},list)
   }
   search.oninput=()=>{limit=12;show()};show();return;
 }
 if(mode==="listen"){
   const lessons=new Map(lines.filter(scoped).map(l=>[l.id,l.title]));
   if(!lessons.size){el("p","Chưa có hội thoại ở mức này. Hãy chọn Tất cả.");return}
   const select=el("select","");select.setAttribute("aria-label","Chọn hội thoại");
   for(const [id,title] of lessons)select.add(new Option(title,id));
   const list=el("div","");
   function show(){
     stop();list.replaceChildren();const rows=lines.filter(l=>l.id===select.value);
     const urls=[...new Set(rows.map(r=>r.audio).filter(Boolean))];
     if(urls.length&&window.caches)btn("Tải âm thanh bài này",async e=>{
       const button=e.currentTarget;button.disabled=true;
       try{const cache=await caches.open("wiu-recordings");for(const url of urls)if(!await cache.match(url))await cache.add(url);
       button.textContent="✓ Đã tải "+urls.length+" tệp"}catch{button.disabled=false;note("Chưa tải đủ. Kết nối mạng rồi thử lại.")}
     },list);
     for(const l of rows){
       const row=el("section","",list,"row");
       btn("▶ "+l.speaker,()=>play(l.line,l.audio),row);
       const d=el("details","",row);el("summary","Xem lời thoại",d);el("p",l.line,d);el("small",l.vi,d);
     }
   }
   select.onchange=show;show();return;
 }
 const queue=ready.concat(pool.filter(w=>!progress.has(w.id))).slice(0,8);
 const n=queue.length;let i=0,score=0,corrected=0;
 function next(){
   panel.replaceChildren();const w=queue[i];
   if(!w){
     el("h2",n?"Bạn đã hoàn thành lượt ôn!":"Đã ôn hết từ đến hạn");
     if(n)el("p","Đúng lần đầu "+score+"/"+n+" · Nhớ lại "+corrected+"/"+(queue.length-n)+" từ khó.");
     btn("Học tiếp",()=>{mode=n?"review":"library";draw()},panel,"main");return;
   }
   const retry=i>=n;
   el("small",(retry?"ÔN LẠI":"TỰ NHỚ")+" · "+(i+1)+"/"+queue.length+" · "+w.level);
   const bar=el("progress","");bar.max=queue.length;bar.value=i;
   el("h2",w.vi);
   const pos=norm(w.example||"").indexOf(norm(w.word));
   if(pos>=0)el("p",w.example.slice(0,pos)+" _____ "+w.example.slice(pos+w.word.length));
   const form=el("form",""),input=el("input","",form);input.placeholder="Nhập từ tiếng Anh";input.autocomplete="off";input.spellcheck=false;
   el("button","Kiểm tra",form,"main");
   btn("Xem đáp án",()=>check(false));
   form.onsubmit=e=>{e.preventDefault();if(input.value.trim())check(norm(input.value)===norm(w.word))};
   function check(ok){
     if(!retry){
       if(ok)score++;else queue.push(w);
       progress.set(w.id,{id:w.id,time:Date.now(),step:ok?Math.min(5,(progress.get(w.id)?.step||0)+1):0});save();
     }else if(ok)corrected++;
     panel.replaceChildren();el("small",ok?"✓ Chính xác":"Cùng xem lại");el("h2",w.word+" · "+w.vi);
     if(!ok&&input.value.trim())el("p","Bạn đã viết “"+input.value.trim()+"”");
     el("p",w.example);if(w.ipa)el("p","/"+w.ipa+"/");
     btn("▶ Nghe",()=>play(w.word));
     btn("Tiếp tục →",()=>{i++;next()},panel,"main").focus()
   }
 }
 next();
}
try{
 const res=await fetch("/course.json");if(!res.ok)throw Error();
 ({words,lines}=await res.json());
 for(const l of [...new Set(words.map(w=>w.level))].sort())level.add(new Option(l,l));
 try{restore(JSON.parse(localStorage.getItem(key)||"[]"))}catch{note("Không đọc được tiến độ đã lưu.")}
 for(const name of ["review","library","listen"])$(name).onclick=()=>{mode=name;draw()};
 level.onchange=draw;draw();
 $("backup").onclick=()=>{
   const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify([...progress.values()])],{type:"application/json"}));a.download="wiuedu-progress.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
 };
 $("restore").onclick=()=>$("file").click();
 $("file").onchange=async e=>{
   try{const file=e.target.files[0];if(file.size>5000000)throw Error();restore(JSON.parse(await file.text()));save();draw();note("Đã hợp nhất tiến độ mới nhất cho từng từ.")}
   catch{note("Tệp tiến độ không hợp lệ.")}e.target.value="";
 };
 if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js").then(()=>navigator.serviceWorker.ready).then(()=>{if(!$("status").textContent)note("Đã lưu bài và từ điển để học ngoại tuyến.")}).catch(()=>note("Chưa lưu được bản ngoại tuyến."));
}catch{note("Không mở được học liệu. Hãy tải lại khi có mạng.")}
