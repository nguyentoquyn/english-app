import {choice,listen} from "@/content/build";
import type {Activity} from "@/content/types";

const split=(s:string)=>s.split("|");
const photos=split("An office chair is visible through a partition.|One person has a hand near his face.|A laptop is open on a wooden surface.|A kettle is tilted over a coffee maker.|Several screens are hanging above the tables.|The buildings are being viewed from street level.|A road divides stacks of cargo containers.|Bright particles are scattering in the air.|A woman is holding a phone near a payment terminal.|Snow has collected on the side of the road.|The back of an automobile is visible.|A laptop has been left on a long counter.|Some chairs face a low table.|One person is sitting with his back to the camera.|Light is coming through windows beside the tables.|Some food is served on round plates.|The highway bends in the distance.|The sun is low over a city street.");
const traps=split("A worker is closing a metal gate.|Some boxes are being unloaded by hand.|A pedestrian is stepping onto a train.|Some towels have been folded on a shelf.|A passenger is opening a car door.|A man is painting a ceiling.|A tent has been set up beside a lake.|A bicycle has fallen on its side.|Two people are moving a bench.|A waiter is carrying a tray.|A truck is entering a tunnel.|Some dishes are being washed in a sink.");
const topics=split("a printer repair|a catering order|a software upgrade|a hotel reservation|a parking permit|a rental agreement|a safety inspection|a job interview|a shipment of tiles|a training course|a client presentation|a staff picnic|a factory visit|a flight to Boston|a museum tour|a road closure|a library renovation|a film screening|a community concert|a store opening|a bus service|a cooking class|a product demonstration|a furniture delivery|a roof inspection|a conference call|a tax consultation|a dental appointment|a passport renewal|a bicycle rental|a photo session|a team dinner|a research project|a translation request|a charity auction|a radio interview|a ferry crossing|a public lecture|a holiday sale|a recycling drive|a theater performance|a fitness workshop|a building evacuation drill|a railway excursion|a neighborhood festival|a gallery opening|a luggage transfer|a contract negotiation|a plumbing repair|a trade fair|a laboratory test|a payroll review|a technician visit|a package pickup|a marketing campaign|a video recording|a garden design consultation|a budget discussion|a warehouse audit|a guided hike|a boat show|a student orientation|a book launch|a jazz performance|a school fundraiser|a volunteer meeting|a technology exhibition|a street parade|a graduation ceremony");
const people=split("Ms. Chen|Mr. Bell|Ms. Kim|Mr. Singh|Ms. Rivera|Mr. Scott|Ms. Adams|Mr. Grant|Ms. Park|Mr. Baker|Ms. Fisher|Mr. Morris");
const places=split("the reception desk|the west entrance|the second floor|the loading dock|the main lobby|the parking garage|the side gate|the cafeteria|the east wing|the information booth");
const problems=split("a scheduling error|a shortage of staff|a technical issue|an unexpected delay|a change in the weather|a power failure|a double booking|a maintenance issue|a problem with the paperwork|a transport strike|a last-minute cancellation");
const tasks=split("sign the revised form|check the new schedule|send a confirmation email|call the office|collect a visitor pass|bring proof of payment|update the contact list|review the instructions|print the revised notice|speak with the coordinator|check the online calendar|forward the invitation|leave a voice message|request a written estimate|contact the support team|provide a phone number|read the latest bulletin");
const days=split("Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday");
const pick=(a:string[],n:number)=>a[n%a.length];
function opts(a:string[],n:number){return [0,1,2,3].map(j=>pick(a,n+j))}
const responses=`Where did you leave the|On the shelf by the copier.|About an hour ago.|Yes, I left early.
Has anyone signed the|The director just did.|Under the sign.|Only one copy.
Could you send me the|Is email all right?|A few dollars.|At the entrance.
Who prepared the|The new assistant did.|In a folder.|By tomorrow.
When will you finish the|Right after lunch.|At my desk.|No, it was expensive.
Why did you revise the|Some figures were incorrect.|About six pages.|On the third floor.
Should I print the|A digital copy is enough.|The printer is white.|At the station.
Have you seen the|Try the top drawer.|An excellent view.|About ten miles.
How many copies do we need of the|One for each department.|By courier.|The copy room.
Should I use the draft or the approved copy of the|Use the approved one.|Twice a year.|A language course.
Would you mind checking the|Let me finish this call first.|By check, please.|An extra charge.
Is this the latest|There is a newer one online.|It opens late.|For two weeks.
Where can I download the|Try the staff portal.|On foot.|Only on weekdays.
Did the client approve the|We are still waiting to hear.|By taxi.|Two tickets.
Who should receive the|Send it to accounting.|Yesterday afternoon.|In black ink.
Why is there a stamp on the|It indicates approval.|A postage increase.|Near the elevator.
Do you need help with the|Could you check the totals?|At half past ten.|A helpful guide.
How soon can you email the|Give me ten minutes.|The main office.|By express train.
Whose initials are on the|They look like Maria's.|On both sides.|From the supply room.
Can we discuss the|My calendar is open this afternoon.|A round table.|By credit card.
Didn't you attach the|Let me resend the message.|Two attachments are allowed.|A new laptop.
What happened to the|It was accidentally deleted.|Next month.|A short walk.
Should we keep the|We need it for the audit.|At the reception desk yesterday.|A key ring.
Who is responsible for updating the|Ask the project leader.|Every quarter.|In the meeting room.
Where should we file the|With the other financial records.|In about a week.|Three people.`.split("\n").map(split);
const documents=split("expense report|travel budget|price list|sales forecast|project estimate|annual statement|supplier invoice|purchase order|balance sheet|final report|cost breakdown|payroll summary|account statement|revised quote|payment schedule|billing summary|financial plan|inventory report|refund request|quarterly budget|order summary|audit report|tax form|budget spreadsheet|credit note");
function build(code:string,k:number){
 const activities:Activity[]=[];
 const add=(p:number,q:string,options:string[],why:string,say="",answer=0)=>{
  const id="exam-toeic200-p"+p+"-"+code+"-"+(activities.length+1);
  activities.push(say?listen(id,q,say,options,answer,why):choice(id,q,options,answer,why,"reading"));
 };
 function spoken(p:number,question:string,lines:string[],pos:number,why:string){
  const yes=lines.shift()!;
  lines.splice(pos,0,yes);
  add(p,p===1?"Chọn mô tả đúng với ảnh.":"Chọn lời đáp phù hợp.",[..."ABCD".slice(0,lines.length)],why+" "+yes,[question,...lines.map((v,i)=>"Option "+"ABCD"[i]+". "+v)].filter(Boolean).join("\n"),pos);
 }
 for(let i=0;i<6;i++){
  const n=6*k+i;
  spoken(1,"",[photos[n],...opts(traps,n*5).slice(0,3)],[2,0,3,1,3,0,1,3,2,2,0,1,3,1,0,2,1,2][n],"Đối chiếu chi tiết nhìn thấy, tránh suy đoán mục đích.");
 }
 for(let i=0;i<25;i++){
  const [q,a,b,c]=responses[(i*7+k*3)%25];
  const doc=pick(documents,i+8*k);
  spoken(2,q+" "+doc+"?",[a,b,c],(i*5+k+Math.floor(i/5))%3,"Xác định ý định của câu hỏi “"+q+"…”. Loại câu chỉ lặp âm hoặc sai loại thông tin.");
 }
 for(let j=0;j<23;j++){
  const n=k*23+j,p=j<13?3:4,t=topics[n],r=pick(problems,n),a=pick(tasks,n+2),d=pick(days,n+3),who=pick(people,n+5),place=pick(places,n+1);
  const say=(p===3?[
   ["Did you get my message about "+t+"?","No, I was with a client all morning. Is there a problem?","Yes, "+r+" means we have to wait until "+d+".","In that case I will "+a+". Thanks for letting me know."],
   ["I'm calling about "+t+". May I speak to the person in charge?","That would be "+who+". Unfortunately, our plans have changed because of "+r+".","I see. What should I do before I come in?","Please "+a+". That will save us some time."],
   ["I just heard from "+who+" about "+t+". Can we meet on "+d+"?","Sure. I'll be working near "+place+" that day.","Perfect. Let's meet there. Could you also "+a+"?","Of course. I'll take care of it after lunch."],
   ["Do you have a minute? We need to discuss "+t+".","Is this about the delay? I thought everything was ready.","So did I, but "+who+" reported "+r+" this morning.","Oh dear. I'll "+a+" right away."]
  ]:[
   ["This message concerns "+t+". We apologize for the short notice. Due to "+r+", we are moving it to "+d+". Before then, please "+a+". Thank you for your patience."],
   ["Good afternoon. A quick reminder about "+t+". Your coordinator is "+who+". If you have questions, please visit "+place+". Before you leave, remember to "+a+"."],
   ["You're listening to our local news update. We have just received word that "+t+" has been postponed until "+d+" because of "+r+". For details, please "+a+"."],
   ["Hello, this is "+who+" with an update about "+t+". We're ready to go ahead on "+d+". Please meet me at "+place+" fifteen minutes early and remember to "+a+"."]
  ])[n%4].join("\n");
  const ask=(q:string,answers:string[],hint:string)=>add(p,q,answers,hint+" · "+answers[0],say);
  ask(["What is being discussed?","What is the main topic?","What does the update concern?"][n%3],opts(topics,n),"Tìm chủ đề ở câu mở đầu");
  if(say.includes(r))ask("What caused a change in plans?",opts(problems,n),"Nghe nguyên nhân sau thông tin thay đổi");
  else ask("Which location is mentioned?",opts(places,n+1),"Phân biệt địa điểm và người phụ trách");
  if(n%3===0&&say.includes(d))ask("Which day is mentioned?",opts(days,n+3),"Chú ý ngày mới");
  else if(n%3===1&&say.includes(who))ask("Who is mentioned by name?",opts(people,n+5),"Tìm tên đi sau lời giới thiệu");
  else ask("What action is proposed?",opts(tasks,n+2),"Xác định yêu cầu hoặc lời hứa ở cuối đoạn");
 }
 const grammar=`The shipment arrived ___ than expected.|earlier|early|earliest|earliness|So sánh hơn với than
The contract requires written ___.|approval|approve|approved|approvingly|Sau tính từ cần danh từ
The technician checked the cables ___.|carefully|careful|care|carefulness|Trạng từ chỉ cách thức
The package ___ delivered yesterday.|was|were|has|did|Bị động quá khứ số ít
Customers may ___ a replacement.|request|requesting|requests|requested|Sau may dùng nguyên mẫu
We are interested ___ your proposal.|in|to|for|by|Interested in
The supplier agreed ___ the fee.|to waive|waiving|waived|waives|Agree to do
The meeting ended ___ the manager arrived.|before|despite|during|because of|Liên từ nối hai mệnh đề
The new policy applies to ___ employees.|all|each|every|much|All đi với danh từ số nhiều
The shop has been closed ___ last week.|since|for|among|while|Since đi với mốc
The engineer ___ design won is here.|whose|which|who|whom|Sở hữu trước danh từ
Please return the keys ___ departure.|upon|while|as soon as|when|Upon đi với danh từ
The order was delayed ___ a strike.|due to|because|although|while|Due to và cụm danh từ
The handbook contains ___ information.|useful|usefully|usefulness|use|Tính từ bổ nghĩa danh từ
Our team succeeded in ___ costs.|reducing|reduce|reduces|reduced|Sau giới từ dùng V-ing
The board will announce ___ decision soon.|its|it|itself|them|Tính từ sở hữu
Neither the driver ___ the guide was late.|nor|or|and|but|Neither đi với nor
Sales rose ___ ten percent.|by|with|during|along|By chỉ mức tăng
The company offers a ___ range of services.|wide|widely|widen|width|Wide range
The staff members ___ already left.|have|has|having|to have|Hiện tại hoàn thành số nhiều
The warranty covers parts ___ labor.|and|both|either|neither|Nối hai danh từ
The new machine is easy ___ .|to operate|operated|operates|operation|Easy to do
The hotel provides guests ___ towels.|with|of|by|along|Provide someone with
The branch opens ___ weekdays.|on|at|to|by|On với ngày
The report should be ___ immediately.|revised|revise|revises|revising|Bị động với should
The director thanked us for ___ early.|arriving|arrive|arrives|arrived|For và V-ing
The intern made ___ mistakes than before.|fewer|less|little|fewest|So sánh danh từ đếm được
The tour is free ___ charge.|of|with|by|at|Free of charge
The new store is ___ located near the station.|conveniently|convenience|convenient|conveniences|Trạng từ bổ nghĩa cho located
The manager asked ___ the order was ready.|whether|during|despite|because of|Câu hỏi gián tiếp`.split("\n").map(split);
 const changes=split("shipment/parcel/delivery|contract/application/agreement|cables/brakes/sensors|package/letter/equipment|Customers/Buyers/Members|proposal/offer/design|supplier/vendor/agency|meeting/interview/discussion|policy/rule/requirement|shop/factory/office|engineer/architect/student|keys/badges/passes|order/project/flight|handbook/brochure/guide|costs/waste/delays|board/committee/council|driver/pilot/chef|Sales/Profits/Exports|company/firm/bank|staff members/guests/delegates|parts/materials/supplies|machine/device/printer|towels/maps/umbrellas|branch/restaurant/museum|report/draft/proposal|director/supervisor/host|intern/editor/trainee|tour/workshop/shuttle|store/clinic/hotel|order/room/sample");
 for(let i=0;i<30;i++){
  const j=(i*7+k*11)%30,[q,a,b,c,d,h]=grammar[j],v=changes[j].split("/");
  add(5,q.replace(v[0],v[k]),[a,b,c,d],h+". "+a);
 }
 const memos=[
 ["Staff memo","The new entrance","open","use the side door","Security staff will direct you."],
 ["Delivery notice","The next shipment","arrive","clear the loading area","Our driver needs space to unload."],
 ["Service update","The online portal","reopen","reset your password","Your old login will expire."],
 ["Training bulletin","The first session","begin","bring your laptop","All exercises require a computer."],
 ["Travel alert","The shuttle","depart","arrive early","Boarding closes ten minutes before departure."],
 ["Sales update","The promotion","end","redeem your voucher","Unused discounts will expire."],
 ["Recruitment","The interview round","start","submit your resume","Our panel will review your qualifications."],
 ["Maintenance","The repair work","begin","move your vehicle","The garage must remain empty."],
 ["Library news","The reading room","reopen","reserve a seat","Only twelve desks are available."],
 ["Visitor notice","The exhibition","open","book a timed ticket","Admission is limited to small groups."],
 ["Finance","The payment system","change","verify your bank details","Incorrect numbers may delay transfers."],
 ["Conference news","The keynote address","begin","silence your phone","Ringing devices could interrupt the speaker."]
 ];
 for(let i=0;i<4;i++){
  const n=k*4+i,[title,subject,verb,task,end]=memos[n];
  const base=title+" · "+pick(people,n)+"\n"+subject+" will [1] on "+pick(days,n)+". Please remember [2] "+task+". [3] Contact our team if you [4] assistance.";
  const generic=[[verb,verb+"s","be","has","Will đi với nguyên mẫu"],["to","for","with","by","Remember to do để nhắc việc cần làm"],[end,"We have permanently canceled this plan.","The above instructions no longer apply.","Please ignore this entire notice.","Tìm câu giải thích trực tiếp cho yêu cầu"],["need","needs","needing","needed to","You đi với động từ nguyên mẫu ở hiện tại"]];
  const [body,rows]:[string,string[][]]=[
    [base,generic],
    [title+" · "+subject+" is [1] to "+verb+" next week. [2] this reason, we ask you to "+task+". [3] Please contact "+pick(people,n)+" with any [4].",[
     ["scheduled","schedule","schedules","scheduling to","Be scheduled to chỉ lịch dự kiến"],
     ["For","By","While","From","For this reason chỉ hệ quả"],
     [end,"We have already received your resignation.","The figures are attached to the invoice.","Our legal address remains unchanged.","Câu giải thích cần liên kết với yêu cầu phía trước"],
     ["questions","questioning","questioned","questionable","Any đi với danh từ phù hợp ngữ cảnh"]]],
    [title+" · "+subject+" is expected to "+verb+" [1] "+pick(days,n)+". In preparation, we [2] recommend that you "+task+". [3] Additional details can be [4] on our website.",[
     ["on","in","at","among","On đứng trước thứ trong tuần"],
     ["strongly","strength","strong","strengthen","Trạng từ bổ nghĩa cho recommend"],
     [end,"We will attach a catering menu.","The building was sold last year.","A new logo was selected yesterday.","Tìm lý do phải chuẩn bị trước"],
     ["found","finding","finds","find","Can be và quá khứ phân từ"]]],
    [title+" · "+subject+" will "+verb+" [1] than originally planned. All participants [2] asked to "+task+". [3] We appreciate your [4].",[
     ["earlier","early","earliest","earliness","Than cần so sánh hơn"],
     ["are","is","has","being","Participants là số nhiều và câu bị động"],
     [end,"This is a receipt for your recent purchase.","The parking fee is payable in cash.","Our website has a new address.","Chọn lời giải thích bám sát hành động"],
     ["cooperation","cooperate","cooperative","cooperatively","Sau your cần danh từ"]]]
  ][i] as [string,string[][]];
  rows.forEach(([a,b,c,d,h],j)=>add(6,body+"\nChoose ["+(j+1)+"].",[a,b,c,d],h+" · "+a));
 }
 const goods=split("desk lamps|office chairs|ceramic cups|printer cartridges|garden tools|cotton shirts|safety helmets|travel bags|coffee beans|glass bottles|paper folders|wireless keyboards|baking trays|leather belts|display stands|floor mats|storage boxes|window blinds|running shoes|bike lights|hand towels|wooden shelves|work gloves|phone cases|water filters|camera lenses|canvas bags|computer monitors|kitchen scales|rain jackets|photo frames|wool blankets|steel cabinets|mouse pads|wall clocks|seat cushions|power adapters|notebooks|ceramic bowls|tablecloths|tennis rackets|plastic bins|metal stools|LED bulbs|packing rolls|name tags|flower pots|first aid kits");
 for(let i=0;i<16;i++){
  const n=k*16+i,item=goods[n],buyer=pick(people,n),place=pick(places,n),day=pick(days,n),price=n+18,qty=2+n%4;
  const body=[
   "Invoice #"+(840+n)+" · Bill to "+buyer+"\n"+item+" · "+qty+" units at $"+price+" each. Deliver on "+day+" to "+place+".",
   "Message from "+buyer+"\nPlease leave my "+qty+" "+item+" at "+place+" on "+day+". I accepted your quote of $"+price+" per unit.",
   "Dispatch record · "+day+"\nCustomer: "+buyer+"\nContents: "+qty+" "+item+"\nUnit value: $"+price+"\nDrop-off: "+place,
   "Dear "+buyer+", your order of "+qty+" "+item+" has been packed. As agreed, the unit price is $"+price+". We will deliver to "+place+" on "+day+"."
  ][(i+k)%4]+(i>=11?"\n\nUpdate · We cannot access the original location. Please use "+pick(places,n+4)+" instead. Delivery has moved to "+pick(days,n+2)+".":"")+(i>=13?"\n\nCredit note · Deduct $"+(i-10)+" from the order total. The discount applies once per order.":"");
  const ask=(q:string,o:string[],h:string)=>add(7,body+"\n\n"+q,o,h+" · "+o[0]);
  if(i%2)ask("Who placed the order?",opts(people,n),"Tìm tên người mua trong tài liệu đầu");
  else ask("What is being shipped?",opts(goods,n),"Đọc tên mặt hàng");
  ask("Where should the goods be left?",opts(places,n+(i>=11?4:0)),i>=11?"Dùng địa chỉ sau thay đổi":"Tìm điểm giao hàng");
  if(i>=4)ask("Which day is delivery now expected?",opts(days,n+(i>=11?2:0)),i>=11?"Ngày mới thay cho lịch gốc":"Tìm ngày giao");
  if(i>=11){
   if(i===11||i===14)ask("Why was the delivery point changed?",["An area is inaccessible.","Payment was refused.","The order was lost.","The goods were damaged."],"Cannot access nghĩa là không vào được");
   else if(i===12)ask("Which day was originally requested?",opts(days,n),"Dùng lịch gốc thay vì ngày cập nhật");
   else ask("How many units did the customer request?",[qty,qty+1,qty+2,qty+3].map(String),"Đối chiếu số lượng ban đầu, không dùng số tiền giảm");
   const discount=i>=13?i-10:0;
   ask("How much is due for this order?",[qty*price-discount,qty*price+5,price,qty*price-9].map(v=>"$"+v),qty+" × "+price+" − "+discount);
  }
 }
 return {code,activities};
}
export const advancedSets=["E","F","G"].map(build);
