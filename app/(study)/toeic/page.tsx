import {ToeicSimulation} from "@/components/toeic-simulation";
import {createHash} from "node:crypto";
import {internationalSets} from "@/content/data/toeic-international";
import {ToeicReport} from "@/components/toeic-report";
import Link from "next/link";
import { Studio } from "@/components/offline";
import { MockRoom } from "@/components/mock-room";
import { ToeicWords } from "@/components/toeic-words";
import { mockPapers } from "@/content/mock";
import { activityById } from "@/content/index";
import { requireLearner } from "@/lib/session";
import { accentOf, listMocks } from "@/lib/study";
import "./toeic.css";

export const metadata = {title:"Luyện thi TOEIC"};
const parts = [
 ["Mô tả hình ảnh","Xác định người, vật và hành động. Bản luyện dùng mô tả chữ thay ảnh."],
 ["Hỏi và đáp","Nghe từ hỏi đầu câu. Câu trả lời gián tiếp vẫn có thể đúng."],
 ["Hội thoại","Đọc trước ba câu hỏi. Ghi lại vai trò, vấn đề và việc tiếp theo."],
 ["Bài nói ngắn","Xác định mục đích thông báo trước khi nghe số liệu và thời gian."],
 ["Hoàn thành câu","Xác định từ loại cần điền trước khi dịch cả câu."],
 ["Hoàn thành đoạn văn","Đọc câu trước và sau chỗ trống để kiểm tra liên kết ý."],
 ["Đọc hiểu","Tìm bằng chứng cho mỗi đáp án. Đối chiếu tên, ngày và điều kiện giữa các văn bản."],
];
const sources = [["https://www.ets.org/toeic/test-takers/prepare.html","ETS · Kho ôn tập"],["https://www.ets.org/pdfs/toeic/toeic-listening-reading-sample-test.pdf","ETS · Đề mẫu Nghe và Đọc (PDF)"],["https://iigvietnam.com/vi/bai-thi/bai-thi-toeic","IIG Việt Nam · Thông tin bài thi"],["https://iigvietnam.com/cms-media/b8106b3b-huong-dan-du-thi-toeic-tren-giay-update-2026.pdf","IIG · Hướng dẫn thi trên giấy (PDF)"]];
const samples=["Anh","Úc","Canada"].map((name,i)=>{
 const item=internationalSets[0].activities[73+3*i];
 if(item.type!=="listen")throw Error(item.id);
 return {name,src:"/api/audio?id="+createHash("sha256").update(item.say).digest("hex")};
});
const papers=mockPapers.filter(p=>p.id.startsWith("mock-toeic-"));
const href=(id:string)=>"/toeic?de="+id;
export default async function Toeic({searchParams}:{searchParams:Promise<{de?:string;mode?:string}>}){
 const user=await requireLearner();
 const {de,mode}=await searchParams;
 const paper=papers.find(p=>p.id===de);
 if(paper){
  const activities=paper.activityIds.flatMap(id=>activityById.get(id)??[]);
  if(mode==="thi"&&/^mock-toeic-set-[KLM]$/.test(paper.id)){
   const items=activities.map(a=>{
    if(a.type!=="choice"&&a.type!=="listen")throw Error(a.id);
    return {id:a.id,prompt:a.prompt,options:a.options,audio:a.type==="listen"?"/api/audio?id="+createHash("sha256").update(a.say).digest("hex"):""};
   });
   return <main><Link href="/toeic">← Khu luyện thi TOEIC</Link><ToeicSimulation key={paper.id} sample={samples[0].src} owner={user.session.user.id} items={items} paperId={paper.id} title={paper.title}/></main>;
  }
  return <main className="grid gap-4">
   <Link href="/toeic">← Khu luyện thi TOEIC</Link>
   <MockRoom key={paper.id} paperId={paper.id} activities={activities} accent={accentOf(user.profile.accent)} title={paper.title} minutes={paper.minutes}/>
  </main>
 }
 const uid=user.session.user.id;
 const history=listMocks(uid,true);
 const records=parts.map(([name,tip],i)=>{
  const n=i+1;
  const p=papers.find(p=>p.id==="mock-toeic-p"+n)!;
  const rows=history.map(row=>row.details.filter(d=>d.id.match(/^exam-toeic(?:200)?-p([1-7])/)?.[1]===String(n))).find(r=>r.some(d=>d.selected!==""));
  const correct=rows?.filter(d=>d.correct).length??0;
  const attempted=rows?.filter(d=>d.selected!=="").length;return {name,tip,n,p,rows,correct,ratio:attempted?correct/attempted:null}
 });
 const weak=records.filter(r=>r.ratio!==null && r.ratio<1).sort((a,b)=>a.ratio!-b.ratio!)[0];
 const next=weak?.p.id??(history.length?"mock-toeic-200":"mock-toeic-form");
 return <div className="toeic">
  <header>
   <small>WIUEDU　 /　 LISTENING + READING</small>
   <h1>Phòng luyện TOEIC</h1>
   <p>{weak?"Ưu tiên Part "+weak.n+" · Lần gần nhất đúng "+weak.correct+"/"+weak.rows!.length+". "+weak.tip:history.length?"Thử sức với 100 câu nghe và 100 câu đọc.":"Chọn phần muốn luyện hoặc thử 10 câu trong 14 phút để tìm điểm cần ôn."}</p>
   <Link className="go" href={href(next)}>{weak?"Luyện lại Part "+weak.n:history.length?"Thi đủ 200 câu":"Thử 10 câu"} →</Link>
   <nav>{[["parts","7 phần thi"],["words","Từ vựng"],["results","Kết quả"],["library","Tài liệu"],["offline","Ngoại tuyến"]].map(([id,t])=><a key={id} href={"#"+id}>{t}</a>)}</nav>
  </header>
  <section className="tsheet"><small>MỚI · PHÒNG THI MÔ PHỎNG</small><h2>Nghe một lần · Đọc có giới hạn giờ</h2>
   <p>Thử loa, tải trước âm thanh rồi thi liên tục 120 phút. Bộ K, L, M có 18 ảnh mới và giọng đọc tổng hợp phân vai.</p>
   <div className="flex flex-wrap gap-3">{["K","L","M"].map(code=><Link className="go" key={code} href={href("mock-toeic-set-"+code)+"&mode=thi"}>Thi đề {code} →</Link>)}</div>
  </section>
  <div className="tdouble">{["form","200"].map((suffix,i)=>{
   const p=papers.find(p=>p.id==="mock-toeic-"+suffix)!;
   return <Link className="tsheet" key={suffix} href={href(p.id)}><strong>{i?"Thi trọn đề":"Kiểm tra nhanh"} ↗</strong><p>{p.activityIds.length} câu · {p.minutes} phút · {i?"Nghe và Đọc":"Đủ 7 phần"}</p></Link>
  })}</div>
  <section className="tsheet"><h2>Thi trọn đề · Bộ B đến M</h2>
   <aside className="my-4 rounded-2xl border border-teal-600/30 p-4">
    <strong>Mới · H, I, J · Listening đa giọng</strong>
    <p>18 ảnh mới, 75 câu hỏi đáp và 39 hội thoại. Các giọng tổng hợp dựa trên người nói ở Anh, Úc và Canada. Nghe thử trước khi bắt đầu.</p>
    <div className="grid gap-3 sm:grid-cols-3">{samples.map(({name,src})=><label key={src}>{name}<audio controls preload="none" aria-label={name} className="w-full" src={src}/></label>)}</div>
    <small>Âm thanh tạo trên máy bằng <a href="https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/vctk/medium">Piper VCTK</a> · Corpus CSTR VCTK 0.92, Yamagishi, Veaux và MacDonald · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Độ đậm giọng có thể thay đổi.</small>
   </aside>
   <p>Bộ E, F, G có hội thoại phân vai David và Zira, dùng lại ảnh với câu mô tả mới. Mỗi đề 200 câu trong 120 phút, có ảnh thật ở Part 1 và giọng đọc tổng hợp. Các đề do Wiuedu tạo theo mẫu, có lặp cấu trúc và từ vựng. Không dùng để dự báo điểm thi.</p>
   {papers.filter(p=>p.id.includes("-set-")).map(p=><Link key={p.id} className="tresource" href={href(p.id)}>{p.title} · 100 nghe + 100 đọc →</Link>)}
   <small>Ảnh theo giấy phép Unsplash · Khi học ngoại tuyến, tải thêm âm thanh trong kho bài.</small>
  </section>
  <p>Đề Wiuedu tự soạn. Bài từng phần dùng lại câu trong đề 200. Bộ gốc và bài từng Part dùng mô tả chữ cho Part 1. Điểm luyện tính theo tỷ lệ đúng, không quy đổi sang thang 990.</p>
  <div className="tdouble" id="parts">{["Listening · Nghe","Reading · Đọc"].map((label,i)=><section className="tsheet" key={label}>
   <h2>{label}</h2>
   {records.filter(r=>i?r.n>4:r.n<=4).map(({n,name,tip,p,rows,correct})=><article key={n}>
    <strong>Part {n}　{name}</strong>
    <p>{tip}</p>
    <small>{p.activityIds.length} câu · {p.minutes} phút · {rows?"Gần nhất "+correct+"/"+rows.length:"Chưa có kết quả"}</small>
    <details><summary>Chiến thuật và bài chuyên sâu</summary><p>{[
      "Lượt đầu chỉ nhìn ảnh và nghe. Lượt hai ghi động từ từng phương án. Loại mô tả sai vị trí, số người hoặc hành động.",
      "Ghi từ hỏi, đoán loại thông tin cần nghe, rồi giải thích vì sao hai câu còn lại không đáp ứng. Chú ý lời nhờ và câu trả lời gián tiếp.",
      "Chia giấy thành ba cột người nói, vấn đề, bước tiếp theo. Nghe lại câu chứa yêu cầu rồi tự diễn đạt theo cách khác.",
      "Dự đoán người nghe từ câu mở đầu. Ghi lại thay đổi, nguyên nhân và hành động. So sánh với bản chữ sau khi chọn.",
      "Che các phương án và xác định vị trí danh từ, động từ hay trạng từ. Giới hạn 30 giây mỗi câu. Ghi lại cả cụm thay vì một từ.",
      "Đọc trọn thông báo trước khi chọn. Với câu chèn, kiểm tra đại từ và logic thời gian ở cả hai phía.",
      "Đánh dấu thông tin thay đổi giữa xác nhận và email. Kiểm tra giá ban đầu, điều kiện giảm giá và số người trước khi tính."
    ][n-1]}</p><Link href={href("mock-toeic-deep-"+n)}>Luyện chuyên sâu Part {n} →</Link></details>
    <div className="my-3 text-sm">{(n===7?["07_01","07_02","07_03","07_04"]:["0"+n]).map((suffix,j)=><a className="mr-3 inline-block py-2" key={suffix} href={"https://www.iibc-global.org/toeic/test/lr/about/format/sample"+suffix+".html"} target="_blank" rel="noopener noreferrer">IIBC · {n<5?"Bài nghe MP3":n===7?"Bài đọc "+(j+1):"Câu mẫu"} ↗</a>)}</div>
    <div><Link href={href(p.id)}>Luyện đề →</Link>　<Link href={"/bai/toeic-p"+n}>Học kỹ năng</Link></div>
   </article>)}
  </section>)}</div>
  <ToeicWords/>
  <section id="results" className="tsheet"><h2>Kết quả gần đây</h2>
   {!history.length&&<p>Nộp một bài để xem từng câu cần sửa.</p>}
   {history.slice(0,6).map(row=><details key={row.id}><summary>{row.title} · {row.correct}/{row.total} · {row.createdAt.toLocaleDateString("vi-VN")}</summary>
    {row.correct===row.total&&<p>Đúng toàn bộ.</p>}
    <ToeicReport rows={row.details}/>
    <Link href={href(row.paperId)}>Làm lại →</Link>
   </details>)}
  </section>
  <section className="tsheet" id="library"><h2>Học liệu chính thức</h2><p>Các liên kết bên dưới cần kết nối mạng. Bài mẫu IIBC trong từng Part dùng tiếng Anh với giao diện tiếng Nhật. Xem đề mẫu ETS để luyện Part 1 với ảnh thật.</p>
   {sources.map(([url,t])=><a className="tresource" key={url} href={url} target="_blank" rel="noopener noreferrer">{t} ↗</a>)}
  </section>
  <div id="offline"><Studio owner={uid} papers={[...papers].sort((a,b)=>b.activityIds.length-a.activityIds.length).map(({id,title,minutes})=>({id,title,minutes}))}/></div>
 </div>
}