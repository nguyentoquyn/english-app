"use client";
import {useState} from "react";

const cards=[
 ["Please ___ your attendance by Friday.","confirm","xác nhận tham dự"],
 ["The courier will ___ the parcel tomorrow.","deliver","giao hàng"],
 ["Keep your ___ as proof of purchase.","receipt","biên lai"],
 ["Please pay the attached ___ within ten days.","invoice","hóa đơn yêu cầu thanh toán"],
 ["The room is ___ from two to four.","available","còn trống"],
 ["All staff must ___ the safety briefing.","attend","tham dự"],
 ["The team needs to ___ the meeting until May.","postpone","hoãn đến thời điểm sau"],
 ["The shop offers a full ___ for faulty goods.","refund","khoản hoàn tiền"],
 ["Submit your travel expenses for ___.","reimbursement","hoàn trả chi phí đã ứng"],
 ["The application ___ is noon on Monday.","deadline","hạn chót"],
 ["The new branch will ___ five assistants.","hire","tuyển dụng"],
 ["The printer is still under ___.","warranty","bảo hành"]
];
export function ToeicWords(){
 const [queue,set]=useState(cards);
 const [open,show]=useState(false);
 const [value,type]=useState("");
 const [card,...rest]=queue;
 function next(repeat:boolean){set(repeat?[...rest,card]:rest);show(false);type("")}
 return <section className="tsheet" id="words">
  <h2>Từ vựng công sở · {cards.length-queue.length}/{cards.length}</h2>
  {card?<form onSubmit={e=>{e.preventDefault();if(!open)show(true)}}>
   <p lang="en">{card[0]}</p>
   <input aria-label="Từ còn thiếu" placeholder="Điền từ tiếng Anh" value={value} disabled={open} onChange={e=>type(e.target.value)}/>
   {!open?<button className="go">Kiểm tra</button>:<div aria-live="polite">
    <p>{value.trim().toLowerCase()===card[1]?"Khớp đáp án":"Đáp án gợi ý"} · <strong>{card[1]}</strong> — {card[2]}</p>
    <button type="button" className="go" onClick={()=>next(true)}>Ôn lại cuối lượt</button>　<button type="button" onClick={()=>next(false)}>Đã nhớ →</button>
   </div>}
  </form>:<button className="go" onClick={()=>set(cards)}>Luyện lại 12 từ</button>}
 </section>
}