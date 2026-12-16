import {choice, listen} from "@/content/build";
import type {Activity} from "@/content/types";
const list=(s:string)=>s.split("|");
const photos=list("Electronic components are mounted on a board.|The sun is low over some hills.|Part of a building extends out over a glass wall.|Vegetables have been separated into containers.|Lights are hanging near a cafe sign.|An audience has gathered beneath a high ceiling.|Two people are shaking hands.|A camera is lying on a map.|An aisle runs between tall storage racks.|People are working at desks in an open office.|A picture of a sofa is displayed on a laptop.|Tables have been set near tall windows.|A notebook is resting on someone's lap.|A small boat is floating on a lake.|Several children are looking toward the camera.|Two people are examining a document by a counter.|Hands are holding cups of coffee.|Chairs have been arranged around a meeting table.");
const traps=list("The equipment is being taken apart.|A fence surrounds a garden.|A delivery van is being unloaded.|A woman is peeling fruit.|An employee is changing a bulb.|People are leaving a stadium.|Some gloves are being put on.|A man is folding a newspaper.|A forklift is carrying a crate.|Workers are installing a ceiling.|Someone is cleaning a monitor.|A server is stacking plates.|A suitcase is being opened.|Some boats are tied to a dock.|A class is seated at desks.|A cook is chopping vegetables.|Coffee is being poured into a cup.|A presenter is pointing to a chart.");
const requests=`How was the interview?/They offered me the job./At two o'clock./By train.
Who ordered the extra chairs?/Try the events team./In the hall./About twenty.
Have you booked your flight yet?/I'm waiting for approval./The arrivals gate./A very long flight.
Where can I exchange currency?/There's a bank downstairs./A change of plans./By Monday.
Why is the lobby so crowded?/A tour group just arrived./It's near the lobby./About a mile.
Do you prefer a window seat or an aisle seat?/Either is fine./Please have a seat./At the gate.
Could you turn the music down?/Oh, is it too loud?/A new album./Down the stairs.
Isn't the director coming today?/Her train was canceled./A film director./A round trip.
When does the lease expire?/At the end of June./The landlord's office./A furnished apartment.
How much does parking cost?/It's included in your stay./About ten spaces./Behind the hotel.
Should we hire another designer?/Let's check the budget first./A modern design./On the higher shelf.
What did you think of the workshop?/I learned a lot./Three instructors./In the auditorium.
Whose phone is ringing?/It sounds like mine./A new ringtone./On the phone.
How often do you inspect the lifts?/Once a month./Three floors up./Take the stairs.
Can I leave a message?/Certainly, who's calling?/In the mailbox./I left early.
Which entrance is accessible?/Use the one on Pine Street./At eight sharp./A key card.
Did you get a receipt?/They emailed it to me./A dinner reservation./About six guests.
Why don't we take a break?/Just let me finish this paragraph./Nothing is broken./Take bus seven.
What time is check-in?/Rooms are ready after three./By check, please./The main desk.
Are you familiar with this software?/I use it every day./A family business./From a local store.
Who will cover my shift?/Sam volunteered./A protective cover./Two shifts a day.
Where did you park?/Right by the fountain./A public park./Last night.
Could you recommend a restaurant?/What kind of food do you like?/The lunch hour./Two bottles.
Why was the order returned?/The size was wrong./In alphabetical order./A return ticket.
Will the tour be in English?/Headsets offer several languages./A guided walk./From England.
How far is the nearest station?/It's within walking distance./At the next meeting./For a week.
Who handles international orders?/Contact the export desk./By air mail./A large container.
When can I collect my glasses?/We'll text you when they're ready./An eye test./Two pairs.
Is there a fee for cancellations?/Only after the deadline./An annual pass./The cashier.
Do we have enough paper?/I just opened our last package./A newspaper article./At the printer.
Where is the annual dinner being held?/The venue hasn't been announced./Last December./A three-course meal.
Why did you choose this supplier?/They offer free shipping./A supply cabinet./On a cargo ship.
Shall I call a taxi?/The shuttle is almost here./A missed call./The driver did.
How long will the repairs take?/We should finish by noon./At the garage./Two mechanics.
Which color sells best?/We keep running out of blue./A sales representative./Two dozen.
Can you give me a hand with these boxes?/Where should I put them?/A handmade gift./A cardboard factory.
Is the building open on Sundays?/You need a staff pass to get in./An open position./Next Tuesday.
What caused the delay?/A truck blocked the road./Two hours late./In the waiting room.
Didn't we already pay this invoice?/That's for a different project./A payment plan./By credit card.
Where are the name tags?/Check the welcome bags./A famous name./Yesterday morning.
Would you rather drive or take the train?/I'd like to avoid traffic./A driving lesson./At the platform.
Who designed the new logo?/A local studio did./A larger size./Our company colors.
How do I renew my membership?/Use the link in your email./A new member./Twelve months.
Why are you wearing a jacket?/The air conditioning is on high./A clothing store./A high price.
Is lunch provided?/Bring your own sandwich./A food provider./In the kitchen.
When are the results due?/The committee meets tomorrow to decide./Excellent results./The finance department.
Do you need a ride home?/My bike is outside./A new house./The fare went up.
Where should I send my application?/The address is in the advertisement./A job interview./Two applicants.
Who's giving the keynote speech?/The university president./A spare key./An hour long.
What if it rains during the picnic?/We've reserved an indoor space./A weather report./At the park.
How many tickets are left?/The show is sold out./On your left./A ticket office.
Can I pay in installments?/We offer a monthly plan./A recent installation./The total cost.
When does the next ferry depart?/You just missed the last one./A busy port./The upper deck.
What is the dress code?/Business casual is fine./A security code./The fitting room.
Who authorized this purchase?/The branch manager signed it./A shopping list./At a discount.
Where can I charge my phone?/There's an outlet under your seat./No extra charge./A phone number.
Would you like the figures in a chart?/That would make them easier to compare./A chart on the wall./Four accountants.
Why is the road closed?/They're replacing a water pipe./A close friend./Take the first right.
Do I have to register in advance?/Walk-ins are welcome./A cash register./A welcome speech.
Which candidate do you recommend?/The one with overseas experience./Two interviews./Next Friday.
How soon can you deliver?/Would tomorrow morning work?/By delivery truck./A small parcel.
Could we move the meeting online?/I'll send everyone a link./A moving van./The conference floor.
Isn't this your umbrella?/Mine has a wooden handle./A rainy season./By the door.
Why are the lights still on?/The cleaners are upstairs./A light snack./An electric bill.
What should I bring to the appointment?/Just your insurance card./At the medical center./Half past four.
Where will the new branch be located?/Near the riverfront./A tree branch./It opens in May.
Does the price include tax?/That's added at checkout./A taxi stand./The price tag.
Who can reset my password?/Try the help desk./A difficult word./Every six months.
How was the hotel?/I'd definitely stay there again./For three nights./By the airport.
When is the next staff review?/Check your calendar invitation./A positive review./Our new supervisor.
Do you want a paper copy?/A digital version is enough./A copy machine./Two sheets.
Why don't you join our team?/I wish I had the time./A football jersey./The team captain.
Which route is faster?/The highway, outside rush hour./A high speed limit./A route map.
May I see your boarding pass?/It's on my phone./A wooden board./Flight attendants.
How often is the website updated?/Whenever we release a product./The web designer./Our main page.`.split("\n").map(s=>s.split("/"));
const cases=`a bakery/the ovens are being serviced/collect the cakes after lunch
a print shop/the logo looks blurry/send a larger image
a clinic/the doctor is visiting a patient/come back this afternoon
a car rental office/the compact cars have all been rented/accept a larger vehicle
a bookstore/the first edition is out of stock/reserve the revised edition
a hotel/the room overlooks a construction site/move to a quieter floor
a flower shop/the roses arrived damaged/choose another variety
a repair shop/the battery failed a test/authorize a replacement
a restaurant/the private room is already booked/use the terrace instead
a pharmacy/the prescription has expired/contact the doctor
a travel agency/the connecting flight is full/travel a day earlier
a conference center/the microphone is picking up noise/test a wireless unit
a design studio/the client dislikes the color scheme/prepare two alternatives
a railway station/a signal has failed/use the replacement bus
an airport/the departure gate has changed/follow the blue signs
a supermarket/the payment system is offline/pay in cash
a theater/one actor is ill/keep the ticket for tomorrow
a library/the reading room is under repair/study on the upper floor
a sports center/the pool needs cleaning/try the fitness room
a museum/the main gallery is closed/visit the sculpture garden
a shopping mall/the garage is full/park across the street
a university/the lecture hall is too small/watch the live broadcast
a ferry terminal/the wind has increased/check the sailing schedule
a furniture store/the display model has a scratch/request a discount
an insurance office/the claim lacks a signature/complete the last page
a bank/the account is temporarily locked/show photo identification
a garden center/the plants need more shade/buy a protective cover
a photography studio/the lighting is uneven/reschedule the session
a shipping office/the package exceeds the weight limit/divide the contents
a dental office/the laboratory needs more time/book a follow-up appointment
a language school/the evening group is full/join the morning class
a bicycle shop/the wheel is bent/leave the bicycle overnight
a music store/the instrument is out of tune/ask a technician for help
a warehouse/the loading bay is blocked/unload at the side entrance
a catering company/the guest count has doubled/order more supplies
a publishing house/the author has added a chapter/revise the page numbers
a science center/the planetarium is being upgraded/explore the robotics exhibit
a parking garage/the ticket machine is broken/speak to the attendant
a cruise ship/the deck is slippery/stay inside the cabin
a community hall/the entrance is being painted/enter through the courtyard
a construction site/the crane is operating/wear a safety helmet
a factory/the production line has stopped/report to the supervisor
a zoo/the animals are being fed/stand behind the barrier
a public market/the vendors are packing up/return tomorrow morning
a convention hall/the badges have been printed/line up at registration
a cinema/the projector has overheated/collect a refund
a coffee shop/the espresso machine is leaking/order a cold drink
a clothing store/the jacket is too large/try a smaller size
a real estate office/the landlord is abroad/arrange a virtual viewing
a recycling center/the bins are overflowing/take the cardboard elsewhere
a jewelry shop/the clasp is loose/have the bracelet repaired
a moving company/the elevator is too narrow/measure the staircase
a ticket office/the seats are not together/select another performance
a pet clinic/the records are incomplete/bring the vaccination certificate
a recording studio/the traffic is audible/close the windows
an electronics store/the adapter is incompatible/exchange it for another model
a dance school/the instructor is on leave/take a lesson with a substitute
a gym/the lockers require coins/get change at the desk
a postal branch/the address is illegible/rewrite the label
a ski resort/the visibility is poor/avoid the upper slopes
an art gallery/the artist is running late/enjoy the refreshments
a stadium/the match has been delayed/keep the admission wristband
a botanical garden/the paths are muddy/wear suitable shoes
a bus depot/the route has changed/read the updated map
a research laboratory/the samples are sensitive to heat/use the refrigerator
a concert venue/the performance is about to begin/switch off mobile devices
a campsite/the river is rising/move to higher ground
a visitor center/the trail is blocked/choose the shorter walk
an exhibition hall/the exhibitors are setting up/wait in the lounge`.split("\n").map(s=>s.split("/"));
const dates=list("Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday");
const teams=list("the morning crew|the operations manager|the service team|the duty officer|the local branch|the site coordinator|the night supervisor");
function build(code:string,k:number){
 const activities:Activity[]=[];
 const add=(part:number,q:string,options:string[],explain:string,say="",answer=0)=>{
  const id="exam-toeic200-p"+part+"-"+code+"-"+(activities.length+1);
  activities.push(say?listen(id,q,say,options,answer,explain):choice(id,q,options,answer,explain,"reading"));
 };
 for(let i=0;i<31;i++){
  const photo=i<6,n=photo?k*6+i:k*25+i-6;
  const [question,yes,...wrong]=photo?["",photos[n],...[0,1,2].map(j=>traps[(n+5+j*3)%18])]:requests[n];
  const pos=(n*11+Math.floor(n/3)+k+1)%(photo?4:3);
  wrong.splice(pos,0,yes);
  add(photo?1:2,photo?"Chọn mô tả đúng với ảnh.":"Chọn câu phản hồi phù hợp.",[..."ABCD".slice(0,wrong.length)],(photo?"Đối chiếu hành động và vị trí trong ảnh. ":"Xét ý định câu hỏi, tránh bẫy từ đồng âm. ")+yes,[question,...wrong.map((x,j)=>"Option "+"ABCD"[j]+". "+x)].filter(Boolean).join("\n"),pos);
 }
 for(let j=0;j<23;j++){
  const n=k*23+j,[venue,issue,task]=cases[n],day=dates[n%7],team=teams[(n*3)%7],dialog=j<13;
  const intro="You're listening to a message from "+venue+".";
  const say=(dialog?[
   ["Good morning. Thanks for calling. How can I help?","I got a message from "+team+" about my plans for "+day+". Is everything all right?","Well, here at "+venue+", we have to be flexible. I'm afraid "+issue+".","Oh, I see. In that case, I'll "+task+"."],
   ["Are you still working at "+venue+"? I could use some advice.","Of course. What's happened?","I've just heard that "+issue+". I wasn't expecting that.","Neither was I. I'd suggest you "+task+". That's what "+team+" recommended on "+day+"."],
   ["I've got an update from "+team+". It's about that visit to "+venue+" on "+day+".","Let me guess. There's been a change of plan.","Exactly. Apparently "+issue+". Do you think you could "+task+"?","Sure. Thanks for giving me some notice."],
   ["When I called on "+day+", nobody mentioned any problems.","I'm sorry. We've just learned that "+issue+". Could you "+task+"?","That should work. Do you often deal with this at "+venue+"?","Not usually. I'll pass your comments on to "+team+"."]
  ]:[
   [intro+" On "+day+", we received an update from "+team+". Unfortunately, "+issue+". To avoid unnecessary delays, we recommend that you "+task+". We appreciate your cooperation."],
   ["Before we continue our visit to "+venue+", I have a brief announcement. As "+team+" explained on "+day+", "+issue+". Please "+task+". I'll be here for a few minutes if you have questions."],
   ["Hello, I'm returning your call about your visit to "+venue+". I checked with "+team+" on "+day+". It turns out that "+issue+". The best thing to do is to "+task+". Let me know if you need any help."],
   ["Here is a local update for "+day+". We've just heard from "+team+" at "+venue+". Since "+issue+", visitors are advised to "+task+". Further details will be posted on our website."]
  ])[n%4].join("\n");
  function ask(q:string,opts:string[],hint:string){add(dialog?3:4,q,opts,hint+" · "+opts[0],say)}
  const col=(idx:number)=>[0,23,46,7].map(offset=>cases[(n+offset)%69][idx]);
  ask("What place is mentioned?",col(0),"Nghe địa điểm trong bối cảnh");
  if(n%4===0)ask("Which day is mentioned?",[0,1,2,3].map(x=>dates[(n+x)%7]),"Tách ngày khỏi các thông tin phụ");
  else ask("What problem is reported?",col(1),"Tìm nguyên nhân của thay đổi");
  if(n%4===1)ask("Who provided advice or information?",[0,1,2,3].map(x=>teams[(n*3+x)%7]),"Chú ý người cung cấp thông tin");
  else ask("What action is suggested or planned?",col(2),"Xác định hành động sau khi phát hiện vấn đề");
 }
 const exercises=`Our supplier has ___ reduced shipping times./significantly/significance/significant/signify
The directors reached a unanimous ___ after an hour./decision/decide/decisive/decisively
The bank will notify clients ___ writing./in/on/for/over
Applications received after noon will not be ___./considered/consider/considering/considers
This route is less expensive ___ the coastal one./than/as/for/that
All employees are entitled ___ paid leave./to/of/with/from
Please check the figures ___ submitting the form./before/because/although/unless
The survey was conducted by an ___ agency./independent/independence/independently/depend
A refund is available ___ you present a receipt./provided that/despite/during/regardless of
Customers can track orders using ___ account numbers./their/theirs/they/them
No one is permitted ___ beyond this point./to proceed/proceeds/proceeded/proceed
The chef specializes ___ vegetarian cuisine./in/for/with/at
Several applicants ___ requested a second interview./have/has/is/was
The shop closes early ___ public holidays./on/into/to/at
A second cashier was hired to ___ waiting times./reduce/reduction/reducing/reduced
The workshop is intended for ___ hired employees./newly/new/newness/renew
The flight was canceled ___ poor visibility./owing to/because/while/although
Your pass remains valid ___ the end of June./until/during/while/since
The branch ___ opened last month is already profitable./that/who/what/whose
We are grateful for your ___ response./prompt/promptly/promptness/prompting to
Only authorized staff may ___ this laboratory./enter/entrance/entered/enters
The package should arrive ___ three business days./within/among/while/between
Members receive a ten percent ___ on supplies./discount/discounted/discounting/discounts
The office is located directly ___ the station and the park./between/among/over/against
The contract has been ___ renewed./automatically/automatic/automation/automate
We cannot proceed without ___ consent./written/write/wrote/writes
There is very ___ space left in the warehouse./little/few/many/several
The manager insisted ___ inspecting each unit./on/to/for/from
Mr. Hall will be away ___ business next week./on/in/at/over
The store offers free delivery for orders ___ fifty dollars./exceeding/exceeds/exceed/excess
Each of the invoices ___ a unique code./has/have/having/to have
Please contact reception ___ your key stops working./if/despite/because of/during
The committee postponed ___ on the merger./voting/vote/voted/votes
The new brochure is available in ___ languages./several/much/every/each
The supplier failed to meet our quality ___./standards/standardize/standardized/standardizing
The auditor examined the accounts ___./thoroughly/thorough/thoroughness/throughout
The annual festival attracts visitors ___ around the world./from/with/for/among
The system is designed ___ data loss./to prevent/prevents/prevented/prevention
The conference room is large ___ for eighty guests./enough/quite/very/too
All products carry a two-year ___./warranty/warranties/warranted/warranting
Our sales team is capable ___ handling large accounts./of/to/for/in
Please keep your badge ___ at all times./visible/visibly/visibility/vision
The report includes a detailed ___ of expenses./analysis/analyze/analytical/analytically
The building is accessible ___ wheelchair users./to/of/forwards/from
By the time we arrived, the train had ___./departed/departs/depart/departure
Guests must present identification ___ entering./upon/at/instead/because
Staff should familiarize ___ with the manual./themselves/them/their/they
Our technicians respond ___ to urgent requests./quickly/quick/quickness/quicker than
This is the ___ efficient model in the range./most/more/much/many
The assignment requires both patience ___ creativity./and/or/nor/either
The director apologized ___ the inconvenience./for/with/among/by
A deposit is required to ___ the reservation./secure/security/securely/secures
Please ensure that all windows ___ closed./are/is/become to/being
The company aims to increase customer ___./satisfaction/satisfy/satisfied/satisfactorily
The team worked overtime ___ meet the deadline./in order to/so that/because of/although
Our headquarters moved here five years ___./ago/since/until/while
The total price depends ___ the quantity ordered./on/to/for/at
The launch attracted ___ attention from investors./considerable/considerably/consider/consideration
The director asked us ___ the presentation./to shorten/shortening/shortens/shortened
We accept returns only in the original ___./packaging/packageable/packaged/packages of
The consultant offered several ___ suggestions./valuable/value/valuably/valuation
All rooms are equipped ___ air conditioning./with/by/on/from
The repair took longer than ___./expected/expect/expects/expectation of
Only a ___ number of seats remain./limited/limit/limitation/limiting to
Please refer ___ page twelve for further details./to/at/with/over
The laboratory is currently ___ maintenance./under/among/across/along
We appreciate your ___ in resolving this matter./assistance/assist/assisted/helpfully
Our guests were ___ impressed by the view./particularly/particular/particulars/particularity
The bus operates every hour ___ weekends./including/include/includes/included in
Mr. Kim is in charge ___ the export division./of/with/to/at
The receptionist suggested ___ a later appointment./booking/book/books/booked
The new store is within walking ___ of campus./distance/distant/distantly/distances
The technician explained how ___ the device./to reset/resets/resetting/reset
The restaurant was closed ___ the kitchen was renovated./while/during/despite/due to
The firm expanded its operations ___ opening two offices./by/throughout/unless/because
The shipment was sent to the wrong ___./address/addresses/addressed/addressing the
All requests must be made at least two weeks in ___./advance/advanced/advances/advancing
We are pleased ___ our new partnership./to announce/announces/announcement/announced
The software allows users ___ documents securely./to share/sharing/shares/shared
The interview lasted ___ an hour./approximately/approximate/approximation/approximating
The position requires experience ___ customer service./in/along/among/between
The machines are inspected on a ___ basis./regular/regularly/regularity/regulate
The instructions were clear and easy to ___./follow/follows/followed/following
The hotel is known ___ its excellent service./for/on/from/by means
We will contact you as ___ as possible./soon/sooner/soonest/early than
The agreement takes ___ on January first./effect/effective/effectively/effects on
The committee consists ___ seven members./of/by/with/for
The project was completed ahead of ___./schedule/scheduled/schedules for/scheduling the
Employees are encouraged ___ ideas at the meeting./to contribute/contributes/contributed/contribution
The total includes all ___ taxes./applicable/apply/application/applicably`.split("\n").map(s=>s.split("/"));
 for(const [q,a,b,c,d] of exercises.slice(k*30,k*30+30)){
  add(5,q,[a,b,c,d],"Đọc lại cụm trong câu hoàn chỉnh: "+q.replace("___",a));
 }
 const letters=`Notice to tenants|The building's water supply will be [1] on Thursday from nine until noon. A crew will replace a valve [2] the basement. [3] We apologize for any [4] this may cause.|interrupted/interrupt/interrupting/interrupts|in/among/along/onto|Please store enough water for the morning./The roof is open to visitors./The invoice is overdue./The cafeteria has a new menu.|inconvenience/inconvenient/inconveniently/inconveniences to
Dear applicant|Thank you for [1] in our recruitment event. We would like to invite you [2] a second interview. [3] Please reply by Monday to confirm your [4].|participating/participate/participates/participated|to/among/over/along|It will take place at our downtown office./We have closed your application./Tickets are available at the door./Our inventory has arrived.|availability/available/avail/availably
Shipping update|Your books have been [1] in two parcels. One title was missing from our main warehouse, [2] we sourced it elsewhere. [3] You will not incur any [4] charges.|packed/packing/pack/packs|so/despite/during/unless|The second package may arrive a day later./Both parcels were collected last week./All orders must be placed in person./Our bookstore has no delivery service.|additional/additionally/addition/add
Volunteer bulletin|Our annual river cleanup [1] at eight on Saturday. Please wear boots and bring [2] own drinking water. [3] Gloves will be distributed to all [4].|begins/begin/beginning/to begin|your/you/yours/yourself|We will provide the remaining supplies./The river is closed for the entire year./Everyone should work from home./The train leaves at six.|participants/participate/participating in/participation of
To all drivers|The south gate is now [1] for repairs. Trucks must enter [2] the north gate instead. [3] Normal access should resume [4] Friday.|closed/close to/closing to/closes|through/between/during/alongside of|A guard will direct you to the loading bay./The company has introduced a new logo./No vehicles may enter the property at all./Your bonus is due today.|on/at/into/among
Museum newsletter|A collection of photographs has been [1] to our archive. The images depict local life [2] the last century. [3] Admission to the exhibition is [4].|donated/donating/donate/donates|during/while/between/until to|Visitors can view a selection in Gallery Three./All our photographs were destroyed./A repair technician will arrive at noon./The library requires driving licenses.|free/freely/freedom/freeing
Reservation update|We have [1] your table for six. Please call us [2] your party size changes. [3] We look forward to [4] you on Tuesday.|reserved/reservation/reserves/reserving|if/during/owing to/despite|This will help us adjust the seating./All dining rooms have closed permanently./Your train will be delayed./The meeting minutes are attached.|welcoming/welcome/welcomes/welcomed
Staff training|Our new ordering system is [1] from the previous one. We have arranged two sessions [2] explain the changes. [3] Attendance at one session is [4].|different/difference/differ/differently|to/for/while/because|Both cover the same material./There will be no instruction./The shipment was lost./This product is sold by weight.|mandatory/mandatorily/mandate/mandates
To our members|The outdoor court has been [1] resurfaced. To protect it, please avoid playing [2] the paint dries. [3] Indoor courts remain [4] for bookings.|recently/recent/recency/recentness|until/during/whereas to/because of|We expect to reopen it tomorrow./It has been in use all morning./The membership office sells groceries./Your salary is unchanged.|available/availability/avail/availably
Customer survey|We are [1] feedback on our delivery service. The questionnaire takes [2] than five minutes. [3] All responses will remain [4].|seeking/seek/seeks/sought by|less/little/least/much|Use the link below to begin./No comments will be accepted./Our drivers cannot read maps./The store opens next year.|confidential/confidentially/confidentiality/confide
Retail team memo|The window display must be [1] before opening. New signs are stored [2] the counter. [3] The old signs should be returned to the marketing [4].|updated/update/updates/updating|behind/during/among/while|Use these to replace last month's prices./Keep last month's display unchanged./The train is fully booked./New clients will receive a survey.|department/depart/departing/departed
Travel office|The company has [1] a new travel policy. Staff must get approval [2] booking flights. [3] Requests are normally processed within two working [4].|adopted/adopts/adoption/adopting|before/unless/although/because|Submit the form to your supervisor./No paperwork is ever necessary./The flight is now boarding./Baggage has already been collected.|days/day/daily/daytime`.split("\n").map(list);
 for(const [subject,text,...blanks] of letters.slice(k*4,k*4+4)){
  blanks.forEach((row,i)=>{
   const options=row.split("/");
   add(6,subject+"\n"+text+"\nChoose ["+(i+1)+"].",options,"Đối chiếu cả đoạn: "+blanks.reduce((s,x,j)=>s.replace("["+(j+1)+"]",x.split("/")[0]),text));
  });
 }
 const singles=`Notice · On Friday our cash registers will be replaced. The shop will open at noon instead of nine. Online orders will be processed as usual.|A shop|A checkout system upgrade|Place an order online
From the editor · We have received too many articles for the May issue. Your interview will appear in June. Please confirm that your biography is still accurate.|A magazine|Limited space|Check personal information
Library alert · Your reserved novel is at the front desk. We can only hold it until Wednesday because other readers are waiting. Bring your card.|A library|High demand|Show a membership card
Team chat · Our photographer is ill and cannot attend tomorrow's shoot. Please send me the names of freelancers you have worked with. We need someone by noon.|A photography studio|An illness|Suggest a substitute
Guest advisory · A burst pipe has damaged the breakfast room. Guests may collect a complimentary breakfast box at reception from six. Please show your room key.|A hotel|Water damage|Present a key|At reception
New menu · To support local growers, we now buy all vegetables from farms nearby. Ask your waiter about today's soup. Its ingredients depend on the harvest.|A restaurant|Support for local producers|Ask about a daily special|From nearby farms
Travel alert · Due to strong winds, the last boat to Spring Island has been canceled. Tickets are valid tomorrow. Visit the pier office for a refund.|A ferry operator|Bad weather|Request money back|At the pier office
Message to drivers · To reduce queues, parking passes will now be renewed online. Upload a scan of your registration. Assistance is available at the security desk.|A parking facility|Long lines|Submit a digital document|At the security desk
Workshop reminder · The instructor wants to evaluate your technique before class. Email a photo of your latest painting. The course will meet in the garden studio.|An art school|A skills assessment|Send an example of work|In the garden studio
Maintenance report · A routine check revealed a worn belt on the second treadmill. Please use the machines near the windows while a technician replaces it.|A gym|A damaged component|Use different equipment|By the windows
Concert bulletin · The orchestra has added another performance because the first night sold out. Reserve seats through the box office. Discounted tickets are sold only at the student center.|A concert hall|Strong ticket sales|Book a seat|At the student center
Office news · Our clients increasingly request weekend consultations. Starting next month we will open on Saturdays. Tell your manager which shifts you prefer.|A consulting firm|Customer requests|Indicate work preferences
Pet care reminder · Your dog's annual vaccination is due. We have extended our hours for working owners. Call us to arrange an evening visit.|A veterinary clinic|Clients' busy schedules|Make an appointment
Dispatch memo · Two vans are being serviced, leaving us short of vehicles. Combine orders going to the same district. Check the new route list before leaving.|A delivery service|Insufficient vehicles|Group nearby deliveries
To subscribers · Printing costs have risen sharply. We will issue digital copies only after July. Verify your email address to avoid missing the August edition.|A newspaper|Rising expenses|Confirm contact details
Dear guests · We are restoring the original floor in the east gallery. Please follow the green arrows to reach the sculpture collection via the courtyard.|A museum|Restoration work|Follow directional signs|Through the courtyard
Reception memo · Visitors have been entering restricted areas without permission. Issue a red badge to every guest. Blank badges are kept in the top drawer.|An office building|Unauthorized access|Distribute identification|In a drawer
Student services · To accommodate more applicants, the placement test will be held twice this month. Choose one date using the portal. Both sessions take place in the science building.|A college|Increased enrollment demand|Select a test date|In the science building
Important notice · The air conditioner has failed in screen four. Customers may exchange their tickets for the next showing at the counter by the lobby stairs.|A cinema|A cooling system failure|Exchange admission tickets|Near the stairs
Members only · The winter storms have washed away part of the trail. Register for our volunteer repair day. We will meet at the ranger station.|A hiking club|Storm damage|Join a work project|At the ranger station
Tenant newsletter · Several residents reported stolen bicycles. We have installed secure racks in the basement. Collect an access code from the caretaker.|An apartment complex|Reports of theft|Obtain an entry code|In the basement
Invitation · Our store turns twenty this week. Celebrate with us by attending a free demonstration of bread making in the kitchen department. Please register by phone.|A department store|An anniversary|Call to enroll|In the kitchen department
To riders · Construction crews will close Pine Avenue on Monday. Route six will skip three stops. Allow ten extra minutes for your journey.|A bus company|Street repairs|Plan extra travel time
Dear contributor · We cannot publish the photograph because the resolution is too low. Please supply the original file by Friday to keep your place in the catalog.|A publisher|Poor image quality|Provide a replacement file
Staff message · Our trial of reusable packaging has reduced waste significantly. We will expand the program to all branches. Order more returnable crates today.|A distribution company|Positive trial results|Purchase additional containers
Advisory · We are updating our account security after several suspicious login attempts. Reset your password before attempting to access your statement.|A bank|Unusual account activity|Change login credentials
Open house · The building owner has accepted an offer. Saturday's viewing is canceled. Visit our branch on King Road for a list of similar properties.|A real estate agency|An accepted offer|Review other listings|On King Road
Patient information · To improve accuracy, we now require a second identity check before collecting blood samples. Show a photo ID at the lab entrance.|A medical center|Improved accuracy|Present identification|At the laboratory entrance
Member update · The club has purchased lighter boats for beginners. Sign up for a practice session. Life jackets are available at the boathouse.|A rowing club|A purchase for beginners|Register for practice|At the boathouse
Product alert · Some chargers may overheat. Stop using them immediately and take them to the service counter on level three for a free replacement.|An electronics retailer|A safety concern|Return a product|On the third floor
To performers · A visiting group has reserved the main stage. Review the revised rehearsal schedule before arriving. We will practice in the downstairs hall.|A theater|A scheduling conflict|Check an updated timetable|In the downstairs hall
Visitor information · To protect nesting birds, we have closed the lakeside path until June. Please use the marked detour through the woodland.|A nature reserve|Wildlife protection|Take a different path|Through the woods
Team reminder · The forecast calls for rain during our charity match. Bring waterproof clothing. Spare uniforms can be collected at the clubhouse.|A sports club|Predicted rain|Bring suitable clothes|At the clubhouse`.split("\n").map(list);
 const where=list("At the main gate|Near the station|In a storage room|On the roof|At a ticket machine|In a classroom");
 for(let i=0;i<11;i++){
  const n=k*11+i,[body,source,reason,next,location]=singles[n];
  const group=(c:number)=>[0,5,14,23].map(x=>singles[(n+x)%33][c]);
  const ask=(q:string,o:string[],why:string)=>add(7,body+"\n\n"+q,o,why+" · "+o[0]);
  if(i%2)ask("Who most likely issued the notice?",group(1),"Suy luận từ dịch vụ được đề cập");
  else ask("What prompted the message?",group(2),"Tìm nguyên nhân thay đổi");
  ask("What are readers encouraged to do?",group(3),"Đối chiếu động từ chỉ yêu cầu");
  if(i>=4)ask(["Where can guests get breakfast?","Where are vegetables obtained?","Where can passengers get a refund?","Where is help available?","Where is the class held?","Where are the alternative machines?","Where are reduced tickets sold?","How can visitors reach the collection?","Where are unused badges kept?","Where is the test held?","Where can an exchange be made?","Where will volunteers gather?","Where are the racks?","Where will the demonstration take place?","Where is the branch?","Where is ID required?","Where are life jackets provided?","Where can customers get a replacement?","Where will the rehearsal be held?","Where does the new route go?","Where are spare uniforms available?"][k*7+i-4],[location,...where.slice(i%4,i%4+3)],"Tìm cụm chỉ địa điểm");
  if(!source||!reason||!next)throw Error(body);
 }
 const multi=`Coastal tours/kayak lesson/Blue Pier/equipment rental
Bright Academy/coding class/West Campus/course materials
Hill Farm/fruit picking trip/Orchard Gate/lunch
Civic Center/public speaking workshop/Room Five/refreshments
City Arts/ceramics session/Clay Studio/aprons
Westside Fitness/yoga class/River Gym/mats
Heritage Trust/walking tour/Old Bridge/a guidebook
Tech Expo/robotics demonstration/Pavilion Two/a souvenir
Maple Lodge/cooking workshop/Lake Kitchen/ingredients
Sky Club/stargazing evening/Hill Observatory/telescope rental
Pine Gardens/flower arranging class/Rose House/a vase
Harbor Cruises/sunset cruise/Dock Nine/dinner
Market School/baking course/South Annex/a recipe book
Urban Cycling/bike tour/Union Square/helmet rental
Nature Society/birdwatching outing/Forest Gate/binocular rental`.split("\n").map(s=>s.split("/"));
 for(let i=0;i<5;i++){
  const n=k*5+i,[org,event,place,extra]=multi[n],base=24+n*3,count=2+n%3,discount=3+i;
  const group=(c:number)=>[0,4,7,11].map(x=>multi[(n+x)%15][c]);
  const body=org+" · Join our "+event+" at "+place+". Admission is $"+base+" per person and includes "+extra+". Group rates are available only for ten or more guests.\n\nEmail · From "+teams[n%7]+"\nWe have received your reservation for "+count+" people. Your original date, "+dates[n%7]+", is fully booked. We can offer "+dates[(n+2)%7]+" at the same location. Please reply within 24 hours to accept this change."+(i>=2?"\n\nVoucher · Save $"+discount+" per person on bookings for at least two people. Valid on the replacement date only. Not valid for group rates.":"");
  const ask=(q:string,o:string[],h:string)=>add(7,body+"\n\n"+q,o,h+" · "+o[0]);
  ask("What is included in the fee?",group(3),"Xem cụm includes trong quảng cáo");
  ask("Where will the customers go if they accept?",group(2),"Same location dẫn về địa điểm trong quảng cáo");
  ask("Which day is now offered?",[2,0,3,4].map(x=>dates[(n+x)%7]),"Loại ngày ban đầu đã kín chỗ");
  if(i%2)ask("How should the customer secure the new date?",["Respond within a day","Visit the venue in person","Buy a group ticket","Wait for a phone call"],"24 hours là một ngày");
  else ask("Why is the group rate unavailable?",["Too few participants","An expired membership","An incorrect address","A late payment"],"So sánh số khách với mức tối thiểu mười người");
  const off=i>=2?discount:0,total=(base-off)*count;
  ask(i>=2?"What is the total with the voucher on the new date?":"How much is due for the entire party?",[total,total+5,base,total+count*2].map(v=>"$"+v),"("+base+" − "+off+") × "+count);
 }
return {code,activities};}
export const internationalSets=["H","I","J"].map(build);
