export type Step = {url:string; title:string; hint:string};
export type Session = {steps:(Step & {minutes:number})[]; index:number};
export type Suggestions = {resume?:Step; lesson?:Step; weak?:Step; due:number; errors:number};

export function dailyPlan(input:Suggestions, duration:number, quiet:boolean):Session {
  const times=duration===5?[3,2]:duration===30?[6,9,7,8]:[4,6,5];
  const {resume,lesson,weak,due,errors}=input;
  const review={url:"/on-tap",title:"Ôn từ đến hạn",hint:due+" thẻ đến hạn. Ôn vừa thời gian, không cần làm hết."};
  const fix={url:"/on-tap?mode=errors",title:"Sửa câu sai",hint:"Thử lại "+errors+" câu bạn từng gặp khó."};
  const listen={url:"/nghe",title:"Nghe ý chính",hint:"Nghe một lượt, rồi kể lại điều bạn nhớ."};
  const read={url:"/doc",title:"Đọc lấy ý chính",hint:"Chọn một đoạn ngắn và tìm hai cụm từ hữu ích."};
  const write={url:"/viet",title:"Viết lại",hint:"Dùng một cụm vừa học trong câu mới."};
  const speak={url:"/noi",title:"Luyện nói",hint:"Nhại câu mẫu rồi đổi một chi tiết để nói về bạn."};
  const candidates=[resume,due?review:null,errors?fix:null,weak,lesson,listen,read,{url:"/tu-vung",title:"Ôn từ vựng",hint:"Thử nhớ từ trước khi xem nghĩa."}]
    .filter((s):s is Step=>!!s && !(quiet && (s.url.includes("speaking")||s.url.includes("pronunciation"))));
  const distinct=candidates.filter((s,i)=>candidates.findIndex(c=>c.url===s.url)===i);
  const first=distinct.slice(0,times.length-1);
  if(duration===5 && first[0]===review) first[0]={...review,title:"Ôn nhanh",hint:"Chọn vài thẻ trong "+due+" thẻ đến hạn. Tự nhớ trước khi lật."};
  return {index:0,steps:[...first,quiet?write:speak].map((s,i)=>{
    const minutes=times[i];
    if(s.url===review.url) return {...s,minutes,url:s.url+"?budget="+minutes,
      title:"Ôn "+Math.min(due,2*minutes)+" thẻ đến hạn"};
    if(s.url===fix.url) return {...s,minutes,url:s.url+"&budget="+minutes,
      hint:"Thử lại "+Math.min(minutes,errors)+" câu bạn từng gặp khó."};
    return {...s,minutes};
  })};
}
