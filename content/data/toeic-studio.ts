import {choice,listen} from "@/content/build";
import type {Activity} from "@/content/types";

const scenes=[
"Glass walls separate rooms along a corridor.","Several people are working on laptops.","A person is gesturing beside a computer.","Water is being poured into a filter.","Tables have been set up below projection screens.","Tall buildings are seen from below.",
"Shipping containers are arranged in rows.","Sparks are flying from a tool.","A customer is standing at a counter.","A bus is traveling along a snowy street.","A dark car is on a highway.","A plant stands beside a window.",
"A large lamp extends over a seating area.","People are seated around a table with computers.","Tables are arranged inside a restaurant.","Several dishes have been placed on a table.","A road passes between rocky hills.","Sunlight is shining between city buildings."
];
const wrong=["A cyclist is crossing a bridge.","Some luggage is being weighed.","A gardener is trimming a hedge.","A boat is tied to a pier.","A man is opening an umbrella.","A ladder is leaning against a fence.","A dog is running across a field.","Clothing is hanging on a rack.","A train is approaching a platform."];
const events="safety seminar|design workshop|product launch|charity dinner|staff briefing|award ceremony|training session|career fair|budget meeting|book signing|art exhibition|factory tour|customer forum|health conference|sales presentation|team lunch|planning retreat|technology fair|press conference|welcome reception|board meeting|music festival|networking breakfast".split("|");
const venues="Harbor Hall|Park Hotel|Riverside Plaza|the main library|Lake Center|Grand Theater|Hill Auditorium|Union Station|Maple House|East Campus|City Museum|the visitor center|West Tower".split("|");
const people="Anna|Mark|Jane|Leo|David|Grace|Rose|Alex|Ben|Lucy|Sam|Nina|Laura|John|Hannah|Dan|Emily|Peter|Oliver|Kate|Jack|Clara|Max".split("|");
const actions="bring a photo ID|print a ticket|contact the organizer|submit a form|confirm attendance|reserve a seat|check the website|collect a badge|download the schedule|call reception|sign the register".split("|");
const reasons=["a power outage","a scheduling conflict","a water leak","an equipment failure","a large number of bookings","a transport strike","a renovation project"];
const days=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
function options(list:string[],i:number,n=4){return Array.from({length:n},(_,j)=>list[(i+j)%list.length])}
const grammar=`The committee will ___ the proposal.|review|reviews|reviewing|reviewed|Sau will dùng nguyên mẫu.
Please speak ___ during the interview.|clearly|clear|clarity|cleared|Trạng từ bổ nghĩa cho speak.
The report was ___ yesterday.|submitted|submitting|submits|submit|Bị động cần quá khứ phân từ.
We look forward to ___ you.|meeting|meet|met|meets|To là giới từ trong look forward to.
The new office is ___ than ours.|larger|largest|large|largely|Than báo hiệu so sánh hơn.
Each participant ___ a badge.|receives|receive|receiving|to receive|Each đi với động từ số ít.
The event was canceled ___ heavy rain.|because of|although|because|even though|Heavy rain là cụm danh từ.
Contact me ___ you need help.|if|despite|during|unless|If đặt điều kiện cần trợ giúp.
We have worked here ___ April.|since|for|during|while|Since đứng trước mốc bắt đầu.
Please submit ___ application.|your|yours|you|yourself|Từ hạn định sở hữu đứng trước danh từ.
The manager is responsible ___ hiring.|for|at|by|from|Responsible for là cụm cố định.
All visitors must sign ___ at reception.|in|along|over|across|Sign in nghĩa là đăng ký vào.
The company plans ___ overseas.|to expand|expands|expanded|expansion|Plan đi với to và động từ.
Our ___ increased last year.|revenue|profitable|financially|earn|Vị trí chủ ngữ cần danh từ.
The technician ___ repaired the printer.|has|have|having|is|Hiện tại hoàn thành với chủ ngữ số ít.
The person ___ called left a message.|who|whose|which|where|Đại từ quan hệ làm chủ ngữ chỉ người.
There are ___ seats left.|few|little|much|any|Seats là danh từ đếm được số nhiều trong câu khẳng định.
The store is open ___ nine to five.|from|since|between|by|From đi cùng to.
Orders are processed ___ receipt of payment.|upon|while|until|during|Upon receipt nghĩa là ngay khi nhận.
Please avoid ___ near the gate.|parking|park|parked|parks|Avoid đi với V-ing.
Both managers ___ available.|are|is|was|be|Both dùng với số nhiều.
The delivery arrived ___ time.|on|at|from|of|On time nghĩa là đúng giờ.
We need a more ___ solution.|practical|practice|practically|practices|Tính từ bổ nghĩa cho solution.
The invoice must be paid ___ Friday at the latest.|by|while|during|since|By đặt thời hạn cuối.
The team finished the task by ___.|themselves|their|they|them|By và đại từ phản thân diễn tả tự làm.
The hotel offers free ___ to guests.|accommodation|accommodate|accommodates|accommodatingly|Free bổ nghĩa cho danh từ.
The staff decided ___ the launch.|to delay|delaying|delayed|delays|Decide đi với to và động từ.
The contract is valid ___ two years.|for|since|while|until|For chỉ khoảng thời gian.
The meeting starts ___ noon.|at|on|to|of|At dùng với noon.
You can pay either by cash ___ by card.|or|nor|but|yet|Either đi với or.`.split("\n").map(s=>s.split("|"));
const variants=["committee/board/director","interview/webinar/meeting","report/request/claim","you/the delegates/our partners","office/warehouse/studio","participant/guest/visitor","event/concert/parade","help/advice/directions","April/June/July","application/resume/request","hiring/training/recruitment","visitors/contractors/guests","company/firm/bank","year/quarter/month","printer/scanner/copier","message/note/number","seats/tickets/rooms","store/clinic/branch","Orders/Requests/Applications","gate/entrance/exit","managers/directors/supervisors","delivery/shipment/parcel","solution/approach/plan","Friday/Monday/Tuesday","task/project/assignment","hotel/resort/inn","launch/opening/announcement","years/months/weeks","meeting/show/workshop","cash/check/bank transfer"].map(s=>s.split("/"));
export const toeicEditions=["B","C","D"].map((code,k)=>{
 const activities:Activity[]=[];
 for(let p=1;p<=7;p++){
  let seq=0;
  const id=()=>"exam-toeic200-p"+p+"-"+code+"-"+(++seq);
  function add(prompt:string,opts:string[],why:string,say=""){
   const key=id();
   activities.push(say?listen(key,prompt,say,opts,0,why):choice(key,prompt,opts,0,why,"reading"));
  }
  if(p===1)for(let i=0;i<6;i++){
   const n=k*6+i,lines=options(wrong,n,3),pos=(n*7+Math.floor(n/3))%4;
   lines.splice(pos,0,scenes[n]);
   activities.push(listen(id(),"Part 1 · Chọn câu mô tả đúng bức ảnh.",lines.map((line,j)=>"Option "+("ABCD"[j])+". "+line).join(" "),[..."ABCD"],pos,scenes[n]));
  }
  if(p===2)for(let i=0;i<25;i++){
   const n=i+7*k,e=events[n%23],v=venues[n%13],d=days[n%7],name=people[(n*3)%23];
   const [q,a,b,c,h]=[
    ["Where will the "+e+" take place?","At "+v+".","On "+d+".","About twenty people.","Where hỏi nơi tổ chức."],
    ["Who is organizing the "+e+"?",name+" is in charge.","At "+v+".","Before noon.","Who hỏi người phụ trách."],
    ["Has the "+e+" been postponed?","Yes, until "+d+".","About five miles.","At the front desk.","Postponed nghĩa là hoãn lại."],
    ["Why was the "+e+" moved?","Because of "+reasons[n%7]+".","At three o'clock.","By train.","Why cần nguyên nhân."],
    ["Could you help me prepare for the "+e+"?","Sure, after my call.","At "+v+".","A blue folder.","Could you là lời nhờ."]
   ][(i+k)%5];
   const lines=[b,c],pos=(i*7+k+Math.floor(i/4))%3;
   lines.splice(pos,0,a);
   activities.push(listen(id(),"Part 2 · Chọn lời đáp phù hợp.",q+" "+lines.map((l,j)=>"Option "+"ABC"[j]+". "+l).join(" "),[..."ABC"],pos,h+" "+a));
  }
  if(p===3||p===4)for(let i=0;i<(p===3?13:10);i++){
   const n=i+(p===3?0:13)+k*8,e=events[n%23],v=venues[(n+k)%13],a=actions[(n+3*k)%11],r=reasons[(n+k)%7],d=days[n%7];
   const say=p===3?"Hi, is the "+e+" still at the usual place? No, because of "+r+", we moved it to "+v+". Thanks. Do I need to do anything? Yes, please "+a+" before "+d+".":"Attention, everyone attending the "+e+". Due to "+r+", we will meet at "+v+" on "+d+". Remember to "+a+". Thank you.";
   add("What event is mentioned?",options(events,n),"Tìm tên sự kiện ở đầu đoạn. "+e,say);
   if(i%2)add("Why was the location changed?",options(reasons,n+k),"Because of hoặc due to chỉ nguyên nhân. "+r,say);
   else add("Where will the event be held?",options(venues,n+k),"Địa điểm mới là "+v,say);
   add("What are participants asked to do?",options(actions,n+3*k),"Lời nhắc cuối đoạn yêu cầu "+a,say);
  }
  if(p===5)for(let i=0;i<30;i++){
   const j=(i+11*k)%30,[q,a,b,c,d,h]=grammar[j],v=variants[j];
   add(q.replace(v[0],v[k]),[a,b,c,d],h);
  }
  if(p===6)for(let i=0;i<4;i++){
   const n=i+k*4;
   const passage="Staff notice · "+events[n]+"\nOur team [1] pleased to announce a new date. The event will [2] place at "+venues[n]+" on "+days[n%7]+". [3] Please arrive fifteen minutes [4] the start to collect your materials.";
   const items=[
    ["is","are being","be","has","Our team là chủ ngữ số ít trong câu này."],
    ["take","taking","took","takes","Will take place nghĩa là sẽ diễn ra."],
    ["Registration opens at the entrance.","The event ended last year.","No one may attend this event.","The venue has yet to be selected.","Câu nối phải phù hợp với việc đến sớm nhận tài liệu."],
    ["before","until","while","during","Đến sớm để nhận tài liệu."]
   ];
   const extras=[
    {body:"Invitation · "+events[n]+"\nWe [1] you to join us at "+venues[n]+". Space is [2], so please register [3] Friday. [4]",rows:[
      ["invite","inviting","invitation","invites","We cần động từ số nhiều."],
      ["limited","limit","limits","limitingly","Limited mô tả chỗ có hạn."],
      ["by","among","while","between","By chỉ hạn đăng ký."],
      ["Late requests may be declined.","The event was canceled last week.","Participation is impossible.","No registration is allowed." ,"Hệ quả hợp lý khi đăng ký muộn."]]},
    {body:"Travel update · "+events[n]+"\nA shuttle [1] every hour from "+venues[n]+". Seats must be [2] online. Please show [3] ticket to the driver. [4]",rows:[
      ["departs","depart","departing","departure","A shuttle là số ít."],
      ["reserved","reserves","reserve","reservation","Must be và phân từ tạo bị động."],
      ["your","you","yours","yourself","Cần tính từ sở hữu trước ticket."],
      ["Keep it until the end of the ride.","No buses operate on this route.","There is no driver.","All tickets are invalid.","It nhắc lại vé xe."]]},
    {body:"Follow-up · "+events[n]+"\nThank you for [1] our event at "+venues[n]+". We would like [2] your opinion. Please complete the survey [3]. [4]",rows:[
      ["attending","attend","attended","attends","Sau for dùng V-ing."],
      ["to hear","hearing","heard","hears","Would like đi cùng to và nguyên mẫu."],
      ["online","internet","website","computer","Online bổ nghĩa cho complete."],
      ["The link expires tomorrow.","The survey has been permanently canceled.","No feedback is accepted.","The event will begin next year.","Link là đường dẫn khảo sát."]]}
   ];
   const block=extras[i-1]??{body:passage,rows:items};
   block.rows.forEach((row,j)=>add(block.body+"\nChọn cho ["+(j+1)+"].",row.slice(0,4),row[4]));
  }
  if(p===7)for(let i=0;i<16;i++){
   const n=i+k*6,e=events[n%23],name=people[(n+k)%23],d=days[(n+2*k)%7],v=venues[n%13],a=actions[n%11],price=15+n;
   const text=[
    "Booking confirmation · "+name+"\nYour registration for the "+e+" at "+v+" is confirmed. Admission costs $"+price+" per guest. Please "+a+".",
    "Calendar entry · "+name+"\nEvent: "+e+"\nLocation: "+v+"\nFee per guest: $"+price+"\nReminder: "+a+".",
    "From: Guest Services\nTo: "+name+"\nThank you for booking the "+e+". Please "+a+" before you arrive at "+v+". The fee of $"+price+" covers one guest.",
    "Ticket issued to "+name+" · $"+price+" per person\nValid for the "+e+" only. Present this ticket at "+v+". You must also "+a+"."
   ][(i+k)%4]+
    (i<11?" We look forward to seeing you on "+d+".":"\n\nEmail from the organizer · We have changed the date to "+d+". Your booking remains valid.")+
    (i<13?"":"\n\nCoupon · Save $5 on admission to this event. One coupon per guest.");
   const ask=(q:string,o:string[],why:string)=>add(text+"\n\n"+q,o,why);
   ask("What has been booked?",options(events,n),"Tìm tên sự kiện trong thông tin đặt chỗ.");
   ask("Where is the event?",options(venues,n),"Đối chiếu địa điểm trên vé hoặc thông tin đặt chỗ.");
   if(i>=4)ask("When will the event take place?",options(days,n+2*k),"Dùng ngày mới nhất trong thông báo.");
   if(i>=11){
    ask("What should the guest do?",options(actions,n),"Tìm lời nhắc hoặc yêu cầu trong văn bản đầu tiên.");
    const cost=price-(i>=13?5:0);
    ask(i>=13?"How much does one guest pay with the coupon?":"What is the fee for one guest?",[cost,cost+5,cost-5,cost*2].map(x=>"$"+x),i>=13?"Lấy mức phí gốc trừ 5 đô la.":"Per guest là giá cho một người.");
   }
  }
 }
 return {code,activities};
});
