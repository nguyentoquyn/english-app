"use client";
import {Pilot,Sparkles} from "./sky";
import {useState} from "react";
import Link from "next/link";
import {Harbor} from "./harbor";
import {speak} from "@/lib/speech";
import {StudyIcon} from "./study-icon";

const scenes:[string,string,string,string,number,string][]=[
 ["Ở bến tàu","Is this the ferry to the island?","Yes, it leaves in ten minutes.","I live on the island.",0,"Người hỏi muốn xác nhận đúng chuyến. “It leaves in ten minutes” cho biết tàu sẽ rời bến sau mười phút."],
 ["Trong quán cà phê","Would you like that to go?","I go there on Fridays.","Yes, please. I’m in a hurry.",1,"Trong quán ăn, “to go” có nghĩa là mang đi."],
 ["Hỏi đường","How far is the lighthouse?","About a ten-minute walk.","It opens at nine.",0,"“How far” hỏi khoảng cách. Bạn cũng có thể trả lời bằng thời gian đi bộ."],
 ["Ở khách sạn","Could I have a late checkout?","My train arrived late.","Of course. Is noon okay?",1,"Khách muốn trả phòng muộn. Hãy đề xuất một thời điểm cụ thể."],
 ["Trên tàu","Is this seat taken?","No, go ahead.","The trip takes an hour.",0,"“Is this seat taken?” nghĩa là ghế này đã có người ngồi chưa."],
 ["Hẹn bạn","Can we take a rain check?","Sure. How about next week?","I have an umbrella.",0,"“Take a rain check” là hẹn dịp khác. Câu này thường dùng khi từ chối lịch hẹn một cách lịch sự."],
 ["Ở nhà hàng","Could we split the bill?","There are two tables.","Sure, half each?",1,"“Split the bill” là chia tiền. “Half each” nghĩa là mỗi người trả một nửa."],
 ["Tại sân bay","Which gate should I go to?","Gate twelve, straight ahead.","The flight is two hours long.",0,"“Which gate” hỏi cửa ra máy bay. “Straight ahead” là thẳng phía trước."],
 ["Ở hiệu sách","Do you have this in paperback?","I paid by card.","Let me check the shelf.",1,"“Paperback” là sách bìa mềm. Người bán đề nghị kiểm tra trên kệ."],
 ["Gọi điện","Could you put me through to Jo?","One moment, please.","Jo put it on the desk.",0,"“Put me through to” là yêu cầu nối máy với ai đó."],
];
export function DailyPostcard({day,uk}:{day:string;uk:boolean}){
 const [turn,next]=useState(0);
 const [answer,pick]=useState<number|null>(null);
 const [hint,explain]=useState(false);
 const [listening,setListening]=useState(false);
 const index=(Math.floor(Date.parse(day+"T00:00:00Z")/86400000)+turn)%scenes.length;
 const [place,line,a,b,correct,note]=scenes[index];
 return <section className="harbor day-port" data-sky={index%4} aria-label="Giao tiếp mỗi ngày">
   <Harbor/><div className="postcard-pilot"><Pilot/></div>
   <div className="port-copy">
    <small>GIAO TIẾP　/　{place}</small>
    <h2 lang="en">{line}</h2>
    <div className="port-actions">
     <button disabled={listening} onClick={async()=>{setListening(true);try{await speak(line,uk?"uk":"us")}finally{setListening(false)}}}><StudyIcon name="audio"/>{listening?"Đang đọc…":"Nghe câu"}</button>
     <button aria-expanded={hint} onClick={()=>explain(!hint)}>Chọn lời đáp</button>
     <button onClick={()=>{next((turn+1)%scenes.length);pick(null);explain(false)}}>Câu khác →</button>
    </div>
    {hint&&<div className="postcard-replies">{[a,b].map((s,i)=><button key={s} lang="en" aria-pressed={answer===i} onClick={()=>pick(i)}>{answer!==null&&i===correct?"✓ ":i?"B　":"A　"}{s}</button>)}
    <p role="status">{answer===correct&&<Sparkles/>}{answer!==null&&(answer===correct?"Đúng rồi! ":"Thử lại nhé. ")+note}</p></div>}
   </div>
   <Link className="port-caption" href="/gia-su">Luyện hội thoại ↗</Link>
  </section>
}