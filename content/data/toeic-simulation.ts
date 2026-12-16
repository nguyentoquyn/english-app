import {listen,choice} from "@/content/build";
import type {Activity} from "@/content/types";
const photos=`A row of chairs faces a window./The blinds have been lowered./The windows are being washed./Some chairs are stacked on the table.
People are gathered around office desks./Some shelves are being assembled./The computers are covered with cloth./The room is empty.
Some papers are spread out on a wooden table./A man is wiping down a counter./Some folders are being shelved./A desk is being carried outside.
A drink has been placed near a laptop./The screen is being cleaned./The keyboard has been put away./Someone is pouring water.
A corridor extends past some cabinets./People are waiting in a line./A cabinet is being repaired./Boxes have blocked a passage.
A finger is pointing at a computer screen./A keyboard is being disconnected./A woman is folding a map./A computer is being unpacked.
The sun is low over a field./Workers are harvesting a crop./A road is being repaved./A tractor is pulling a cart.
A guest is raising a glass./A waiter is folding napkins./The tables are being removed./The chairs are unoccupied.
A robot has two round eyes./A technician is replacing a wire./Some machines are arranged in rows./A screen is mounted on the ceiling.
Distant ridges appear lighter than the nearer ones./A skier is descending a slope./Houses line a river./A bridge spans a valley.
A light fixture hangs above a meeting table./Someone is opening a window./The chairs have been stacked./The table is covered with books.
Shirts are hanging on either side of some shelves./A clerk is wrapping a gift./A customer is trying on a coat./A rack is being moved.
Several cups have been set near plants./A pot is being washed./A server is carrying a tray./A plant is being watered.
A person is holding a bouquet./Flowers are being arranged in a vase./Guests are sitting in rows./Someone is cutting a ribbon.
Trees line the banks of a river./A canoe has been pulled onto a beach./Some people are crossing a stream./A road runs through a tunnel.
A camera lens is facing forward./A strap is being adjusted./A photographer is setting up a tripod./A camera is inside a case.
Some people are smiling at a table./A man is closing a door./A laptop is being put in a bag./The wall is covered with shelves.
Someone is writing on a document./A sheet of paper is being torn./A pen has been dropped on the floor./A letter is being sealed.`;
const pairs=`How did the investors react?/They asked for a second meeting./The stock exchange./An investment account.
Aren't these chairs reserved?/Only the ones with labels./In the storage room./I served lunch.
Who left the lights on?/The night crew just went out./Turn left here./A light jacket.
Where can we display the awards?/There's space by reception./An awards ceremony./Next October.
Could we have separate checks?/Of course. What did you order?/I checked twice./A separate entrance.
When does the warranty run out?/Let me find the purchase date./The running club./An authorized dealer.
Would you like me to proofread that?/Another pair of eyes would help./A pair of shoes./I read the news.
Why hasn't the courier arrived?/Traffic is backed up downtown./A return address./By motorcycle.
How reliable is the new scanner?/It hasn't failed once./In the supply room./Two years ago.
Which platform does the express use?/Watch the information board./A fast delivery./At half past nine.
Do we need another estimate?/We already have three quotes./An estimated hour./A financial analyst.
Where should visitors wait?/I'll show them to the lounge./An hour at most./A visitor badge.
What's keeping the elevator doors open?/A box is blocking the sensor./On the fifth floor./A new key.
Who's taking minutes today?/I thought it was my turn./About thirty minutes./A short break.
Why not rent the equipment?/We'd use it every day./A rental receipt./An empty apartment.
Is the proposal ready for review?/Just the figures need updating./An excellent review./At the front desk.
How late can we cancel?/Up to noon on the day before./A late train./The main office.
Have you met the new chef?/We trained together in Paris./A dinner for six./The lunch menu.
Can this fabric be washed?/The label says dry clean only./A washing machine./Blue or gray.
What size should I order?/Try the sample on first./Order number nine./A large company.
Would you prefer tea or juice?/Water would be lovely./At the tea shop./Two fruit trees.
When are they announcing the winner?/Right after the speeches./The winning team./A public announcement.
How do I transfer a call?/Press the green button twice./A bank transfer./My new number.
Didn't the price go up?/We're still honoring your quote./On the upper floor./A prize winner.
Where's the spare cable?/I lent it to maintenance./A cable channel./Half a meter.
Who gave you a tour?/One of the apprentices./A guided trip./Around the campus.
How are the renovations going?/We're ahead of schedule./On a bus./The old building.
Would Friday suit you?/I'll be out of town then./A wool suit./Every other year.
Which printer is working?/Try the one by payroll./A print shop./Twenty copies.
Can I bring a guest?/There's room for one more./The guest speaker./At the hotel.
Why did sales fall in June?/We were closed for repairs./The fall collection./On sale now.
Where can I find the safety manual?/There's a copy in each truck./A safe driver./Every month.
Did the budget pass?/By a single vote./A boarding pass./The finance office.
When will the exhibit close?/They've extended it through May./An art collector./At the museum.
How much paint is left?/Barely enough for one wall./A left turn./A painting class.
Whose turn is it to lock up?/Check the duty roster./Turn the handle./A padlock.
Why is the projector so dim?/The bulb needs replacing./The project manager./A bright idea.
Could I try a smaller pair?/Let me check our stock./A pair of tickets./Try again tomorrow morning at eight sharp.
Is that seat taken?/My colleague just stepped out./A seating chart./Take the stairs.
What do you suggest for dessert?/The lemon tart is popular./A desert tour./By the entrance.
How long is the drive?/Allow at least two hours./A driving school./The highway exit.
Do you accept foreign currency?/Only local cash or cards./An exchange student./A current account.
Where will the announcement appear?/On the staff portal./A press officer./After the holidays.
Should I reserve a van or a truck?/The van won't hold everything./A truck driver./At the rental desk.
Who can translate this letter?/Mina speaks both languages./A postage stamp./On company paper.
Didn't we run out of labels?/A new batch came today./A short run./A brand name.
Why don't we walk there?/Not in this rain./A walking stick./The pedestrian entrance.
When can I see the apartment?/The tenant moves out tomorrow./On the third floor./A furnished kitchen.
What is the monthly subscription rate?/It depends on the plan./A local subscriber./The magazine cover.
Would you mind moving your car?/I'll get my keys./A moving company./Three parking levels.
Is the shipment insured?/The policy covers damage in transit./A passenger ship./The shipping desk.
How did you hear about us?/A neighbor recommended you./A hearing test./The volume control.
Who approved the overtime?/Our shift supervisor did./Just two hours./On time.
Can you get here by four?/I'm only a block away./Four chairs./The number on the door.
What happens if the package is lost?/We'll send another at no cost./A packing list./The last train.
Where does the queue start?/Behind the man in gray./A fresh start./Thirty customers.
Why was the presentation cut short?/The client had a plane to catch./A short haircut./The sales division.
Have the invitations gone out?/They're waiting for your signature./A nice evening out./The wedding hall.
Which folder contains the contracts?/Look under legal documents./A paper container./The contractor.
How often should I replace the filter?/Twice a year is enough./A replacement part./In the kitchen.
Does this bus stop at the library?/You'll have to change downtown./A library fine./A stop sign.
Who is on duty this weekend?/I'll look up the schedule./A weekend trip./At noon.
Could you make this logo bigger?/Send me the original file./A big company./A business card.
When are we due at the site?/The inspection begins at ten./A construction site./A payment reminder.
Why did you switch banks?/The fees were lower./A light switch./Across the river.
What's included in the package?/Breakfast and airport transfers./A packing machine./At the post office.
How do I claim expenses?/Attach your receipts to this form./An expensive watch./A baggage claim area.
Is there any parking nearby?/The garage next door is open./A nearby park./A parking ticket yesterday.
Where did the delegation stay?/At a hotel opposite city hall./For three nights./An official visit.
Should we take the early train?/That gives us time for breakfast./A training course./A railway worker.
Why is the window covered?/They're painting the frame./A window seat./The insurance premium.
Can these tickets be exchanged?/Only before the performance starts./A currency exchange./The ticket number.
Which sample was chosen?/The one with a matte finish./A free sample./An art gallery.
When can we move into the office?/As soon as the lease is signed./An office chair./By moving truck.
Would you like a printed itinerary?/Just send it to my phone./A printing press./At the arrivals hall.`;
const rows=(text:string)=>text.split("\n").map(x=>x.split("/"));
function build(code:string,k:number){
 const activities:Activity[]=[];
 const add=(part:number,q:string,opts:string[],why:string,say="",correct=0)=>{
 const id="exam-toeic200-p"+part+"-"+code+"-"+(activities.length+1);
 activities.push(say?listen(id,q,say,opts,correct,why):choice(id,q,opts,correct,why,"reading"));
 };
 for(let i=0;i<31;i++){
 const photo=i<6,n=photo?6*k+i:25*k+i-6;
 const options=rows(photo?photos:pairs)[n];
 const question=photo?"":options.shift()!;
 const pos=[2,1,0,3,1,2,0,3,0,2,3,1,2,0,1,3,2,0][n]??(n*13+Math.floor(n/5))%3;
 const answer=pos%options.length;
 const yes=options.shift()!;
 options.splice(answer,0,yes);
 add(photo?1:2,photo?"Chọn mô tả phù hợp.":"Chọn lời đáp.",[..."ABCD".slice(0,options.length)],(photo?"Chi tiết trong ảnh":"Lời đáp đúng ngữ cảnh")+" · "+yes,[question,...options.map((s,j)=>"("+"ABCD"[j]+") "+s)].filter(Boolean).join("\n"),answer);
 }
const passages=`The pastry chef called in sick. Can you cover breakfast tomorrow?/I can, but my shift normally starts at noon./I'll ask the manager to change the roster before she leaves tonight.|A hotel kitchen|An absent employee|Revise a work schedule
Is my bicycle ready? I need it for a race on Sunday./The wheel is fixed, but the brake cable we ordered hasn't arrived./Then I'll borrow my brother's bike. Please call me when yours comes in.|A repair shop|A missing part|Borrow equipment
Our guests from Berlin land at six. Did you book a van?/I tried. All the large vehicles are taken./Let's send two cars instead. I'll meet the drivers at the terminal.|An airport|A lack of vehicles|Arrange two cars
I can hardly read the lettering on this poster./It looked fine on my monitor. The printer must have scaled it down./Could you enlarge the headline and bring me another proof?|A print shop|Small lettering|Prepare a revised sample
I ordered a desk with drawers, but this box only contains the frame./There's a second carton in the truck. Shall I bring it upstairs?/Yes, please. The elevator is just past the lobby.|A delivery site|An apparently incomplete order|Carry a second package
The rehearsal starts in twenty minutes. Where are the musicians?/Their coach broke down outside town. They're coming by taxi./I'll tell the conductor. We can check the stage lighting first.|A concert hall|A vehicle breakdown|Test the lights
The gallery is unusually busy today. Is admission free?/No, a local school has brought three classes./I'll open another ticket window. Could you guide people into two lines?|A museum|A large school group|Open another counter
My dental appointment was at nine. Is the doctor running late?/An emergency came in. It may be another hour./I have a client meeting at ten. Could we find a slot next week?|A clinic|An unexpected emergency|Reschedule a visit
This jacket fits, but I'd prefer navy./We've sold the last one in your size. Our other branch might have it./Could you call them before I drive over there?|A clothing store|An unavailable color|Contact another branch
The vegetable shipment is here. Where should I put these crates?/The cooler is full until the lunch orders go out./I'll take them to the smaller refrigerator downstairs, then.|A restaurant|Limited storage|Use another refrigerator
Has the lease been signed yet?/The owner wants a higher deposit than we agreed on./I'll get the original offer from my files and show it to her.|A real estate office|An increased deposit|Retrieve a document
You wanted to see the apartment overlooking the garden, right?/Yes. I can't manage stairs, though./The lift is being replaced. Let's look at a ground floor unit today.|An apartment building|An elevator outage|Visit a different unit
Are these all the books for the workshop?/There should be twelve more, but the supplier sent them to our old address./I'll ask the courier to redirect them to the training room.|A training center|An incorrect address|Redirect a shipment
Welcome to our afternoon harbor tour. Fog has reduced visibility near the islands, so we'll stay close to shore. Please keep your tickets handy. Our crew will collect them after we pass the lighthouse.|A sightseeing boat|Poor visibility|Keep tickets available
This is a message for passengers on the overnight service. A signal failure has blocked the northern line. Coaches are waiting outside exit four. Please take all your belongings with you when you leave the train.|A railway station|A signal failure|Transfer to a bus
Good morning, shoppers. Our card terminals are down following a software update. While we wait for technical support, only cash payments are possible. An automated teller machine is available by the bakery.|A supermarket|A payment system outage|Use cash
Thank you for joining our walking tour. Overnight rain has made the riverside path unsafe. We'll follow the paved route through town instead. Please stay close to your guide at busy intersections.|A tourist attraction|Unsafe ground|Follow an alternative route
Welcome to the annual trade fair. Because so many visitors registered this morning, we've run out of printed maps. Scan the code on your badge to open the floor plan on your phone.|An exhibition hall|A shortage of maps|Scan a code
Before we open the pool, I need everyone's attention. A water test showed that the chlorine level is too high. We'll repeat the test at noon. In the meantime, please use the exercise studio upstairs.|A recreation center|A failed water test|Use another facility
This is the evening traffic report. A fallen tree has closed King Street near the bridge. Maintenance crews are on their way. Drivers heading downtown should take the eastern bypass until further notice.|A local radio station|A blocked street|Take a detour
Welcome aboard. We're expecting rough air during our descent. We've suspended the beverage service for your safety. Please return to your seats and fasten your seat belts until the captain switches off the sign.|An airplane|Turbulence|Fasten seat belts
A brief update for our exhibitors. The loading dock is occupied by a large truck that cannot start. Until it is moved, please deliver your smaller items through the service entrance on Lake Road.|A convention center|A stalled truck|Use a side entrance
Good afternoon, students. The guest speaker's flight was canceled this morning. She's agreed to join us online instead. Please open the link in your course calendar five minutes before the lecture begins.|A college|A canceled flight|Join a virtual lecture
Wasn't my room supposed to face the ocean?/It was, but a pipe burst on that floor. We can offer a suite facing the garden./That's fine. Can someone move my bags while I'm at dinner?|A resort|Water damage|Move luggage
How did the first batch of bread turn out?/The crust was too dark. I think the oven runs hotter than the dial suggests./Let's lower the temperature and bake a small test batch.|A bakery|Excessive heat|Try a lower setting
The annual report is due tomorrow. Have you finished the charts?/I'm still missing the figures from our northern region./I'll call the branch director now. She's usually available before lunch.|A corporate office|Incomplete sales data|Call a director
My suitcase hasn't come off the carousel. Everyone else has left./May I see your baggage receipt? It looks like the bag went to Denver./Here's my hotel address. Can you deliver it when it arrives?|An airport|Misdirected luggage|Provide an address
Can we start filming the interview now?/The construction noise outside is coming through the microphone./Let's move into the conference room. It has double windows.|A recording studio|Background noise|Change rooms
We have enough tables for sixty guests, don't we?/The client just added ten more names to the list./I'll check with the rental company about extra seating.|A catering office|An increase in attendance|Rent more furniture
I thought the museum closed at five./Usually it does. Tonight there's a private reception, so visitors have to leave at four./Then let's see the sculpture exhibit before we stop for coffee.|An art museum|An early closing|View an exhibition first
Do you still need volunteers for the race?/Yes, two people canceled this morning. Can you hand out water near the finish line?/Certainly. I'll pick up the supplies at seven.|A sporting event|Volunteer cancellations|Distribute drinks
My access card won't open the laboratory door./The old cards stopped working after yesterday's upgrade. Do you have a photo ID?/Yes, here it is. How long will a replacement take?|A research facility|An obsolete access card|Request a new card
Are we ready to mail these invitations?/Not quite. The return address has the wrong postal code./Good catch. I'll print new labels before the mail pickup.|A mail room|A labeling error|Print corrected labels
This camera is perfect for my trip, but it's outside my budget./We have a display model for twenty percent less. It comes with the same warranty./Could I see that one before deciding?|A camera shop|A high price|Examine a display model
I can't log in to the client portal./Your account locks after three unsuccessful attempts. I'll send a reset link./Thanks. I'll check my inbox while we're on the phone.|A help desk|A locked account|Check an email
The garden looks dry despite all that rain./The sprinkler timer hasn't worked since the power cut./I'll get the manual and see how to program it again.|A garden center|A faulty timer|Consult instructions
Attention, customers. Today's outdoor demonstration has been moved inside because of strong winds. You can find our chefs beside the kitchen displays on level two. Please take the escalator near the main entrance.|A department store|Strong winds|Go upstairs
This is a reminder from Green Street Pharmacy. Your prescription is ready, but the insurance information we have is out of date. Please bring your current card when you collect your medication.|A pharmacy|Expired insurance information|Bring a current card
Thank you for calling Lakeside Dental. We're moving to new premises this weekend, so our phones will be disconnected on Friday. To change an appointment during the move, please use our online booking page.|A dental office|A temporary phone outage|Use a website
Good morning, tenants. Engineers have identified a fault in the ventilation system. Repairs will begin at midday. Please leave your windows open for an hour this afternoon to improve air circulation.|An office building|Poor ventilation|Open the windows
Before today's auction begins, please note a correction. The catalog lists the oak table as a nineteenth century piece. It was actually made in nineteen twenty. Please amend your copies before placing a bid.|An auction house|A catalog error|Correct a printed date
Welcome to the city library. Our self-service machines are being replaced. Until installation is complete, please return all borrowed items directly to the desk opposite the children's section. We appreciate your patience.|A library|Equipment replacement|Return items to staff
Attention, festival visitors. The west lot has reached capacity. Additional spaces are available at the nearby school. Please follow the yellow signs. A free shuttle runs from the school every fifteen minutes.|A festival site|A full parking lot|Follow directional signs
This message is for members of our cooking class. The fish delivery has been delayed, so today's lesson will focus on vegetarian dishes. Please collect a revised recipe sheet as you enter the kitchen.|A cooking school|A late delivery|Pick up a handout
Our final session starts in ten minutes. Several delegates have asked for more time with the panel, so we've extended the discussion. Please submit your questions using the cards provided at each seat.|A conference|A request for more discussion|Write down questions
This is a reminder for all warehouse employees. A recent inspection found several boxes in front of emergency exits. Please move these items to the marked storage area before your shift ends.|A distribution center|Obstructed exits|Relocate boxes
Did our business cards arrive?/Yes, but they printed my old title. I was promoted last month./Send me your new details and I'll arrange a reprint today.|A printing business|An outdated job title|Order a reprint
Can I take this desk home today?/The assembled one won't fit in your car. We have it in a flat package, though./I'll take that. Could you include the assembly instructions?|A furniture showroom|Insufficient vehicle space|Choose an unassembled item
The flowers look lovely, but the bride requested white roses./Our grower only had pink ones this week./Would white lilies work instead? I'll check with her right now.|A flower shop|A limited flower selection|Consult a customer
What happened to the window display?/The afternoon sun faded the posters. I took them down yesterday./We should order replacements with a protective coating.|A retail store|Sun damage|Purchase protected materials
I can't find the key for locker twenty./That locker is out of service. The attendant should have assigned you another one./I'll go back to reception before my swimming lesson.|A fitness club|An unusable locker|Return to reception
Did you receive my application?/I did, but the attachment won't open on my computer./Sorry about that. I'll send a different file format as soon as I get home.|A recruitment office|An unreadable attachment|Resend a file
The stage looks smaller than it did on the plan./The orchestra needs more space this year. We can't fit all the scenery./Let's remove the large backdrop and use a projection instead.|A theater|Limited stage space|Project an image
Can we finish counting the stock tonight?/Not with only two scanners. The other ones need charging./I'll bring the portable chargers from the office.|A stockroom|Low batteries|Fetch charging equipment
I'm here for my first driving lesson./Your instructor called in sick. Another teacher is free at three./That works for me. I'll come back after lunch.|A driving school|An unavailable instructor|Accept a later lesson
The clock in the lobby is ten minutes slow./It's connected to the network, but the connection keeps dropping./I'll ask the support team to look at the router.|An office lobby|An unreliable connection|Request technical help
Can I renew this magazine for another week?/Someone else has reserved it. We do have a digital edition./Great. Could you show me how to access it on my tablet?|A reading room|A prior reservation|Use an electronic version
Did you hear that our train won't stop at Central?/Yes, the platform is being rebuilt. Let's get off at Market Street./Good idea. We can walk to the client site from there.|A commuter train|Platform construction|Get off at another stop
The invoice shows an extra night at the hotel./I checked out early. Here's a copy of the receipt./Thanks. I'll adjust the expense report before sending it to finance.|An accounting office|An incorrect charge|Revise an expense report
Hello, this is Valley Motors calling about your vehicle. We've found a crack in the windshield. It isn't covered by your service agreement. Please call us to approve the additional work before we proceed.|A car service center|Cracked glass|Authorize repairs
Welcome to the photography course. The weather forecast predicts heavy rain, so we'll spend the morning learning about indoor lighting. Please set up your tripods beside the windows to make the most of the natural light.|A photography class|Expected rain|Position some equipment
A notice for all guests. The breakfast buffet will be unavailable tomorrow while the dining room is repainted. Please complete the menu card in your room tonight and we'll bring breakfast to your door.|A hotel|Dining room maintenance|Fill out a menu card
Good evening, listeners. Ticket demand for the jazz festival has exceeded expectations. The organizers have added a Sunday show. Please visit the festival website to reserve seats before ticket sales close tonight.|A radio broadcast|Unexpected demand|Book tickets online
This is a safety announcement. A container has leaked near the laboratory entrance. Please leave the building by the rear staircase. The emergency team will let you know when it is safe to return.|A laboratory|A spill|Exit by the rear stairs
Ladies and gentlemen, the exhibition catalog contains an error. The landscape paintings are on loan from a private collection, not the national museum. Please pick up a corrected guide at the information desk.|An art exhibition|An incorrect attribution|Collect an updated guide
Welcome to the farmers market. To reduce waste, vendors no longer supply plastic bags. If you forgot your own, please buy a reusable bag at the welcome tent. All proceeds support local schools.|An outdoor market|Excess plastic waste|Purchase a reusable bag
This is a message from the town recycling center. Our glass collection truck is under repair. Please keep bottles and jars at home until next Wednesday. All other collections will continue as planned.|A recycling center|A damaged vehicle|Store glass temporarily
Attention, passengers. Low water levels mean our boat cannot reach the usual pier. Please walk to the temporary boarding point opposite the lighthouse. Staff in blue jackets will be there to help you.|A ferry service|Low water levels|Walk to a different pier
Thank you for attending today's seminar. Our final speaker has lost her voice. Instead of a live talk, we'll show a recording of her presentation. Please email your questions and she'll respond next week.|A seminar|A speaker's illness|Send questions by email`.split("\n").map(x=>x.split("|"));
 for(let i=0;i<23;i++){
  const n=k*23+i,[script,...facts]=passages[n],say=script.replaceAll("/","\n");
  const stems=[["Which setting is most closely associated with the discussion?","What type of place is involved?","Which setting best fits the situation?"],["What complication or change is mentioned?","What has affected the original plan?","What situation is described?"],["What action is suggested or planned?","What step is discussed?","What is someone expected to do?"]];
  for(const j of (n%3===0?[1,0,2]:n%3===1?[0,2,1]:[0,1,2])){
   if(j===0 && n%4===0){
    const places=[facts[0],...[5,19,27].map(x=>passages[(n+x)%69][1])];
    const labels=["A12","B16","C21","D34"];
    const pos=Math.floor(n/4)%4;
    const ordered=[...places.slice(4-pos),...places.slice(0,4-pos)];
    add(i<13?3:4,"Service directory\n"+ordered.map((p,x)=>labels[x]+"   "+p).join("\n")+"\nLook at the directory. Which code matches the setting?",labels,"Bối cảnh "+facts[0]+" tương ứng mã "+labels[pos],say,pos);
    continue;
   }
   const options=[facts[j]];
   for(let step=1;options.length<4;step++){
    const distractor=passages[(n+step*17+j*3)%69][j+1];
    if(!options.includes(distractor))options.push(distractor);
   }
   add(i<13?3:4,stems[j][(n+j)%3],options,["Bối cảnh","Nguyên nhân hoặc thay đổi","Hành động tiếp theo"][j]+" · "+facts[j],say);
  }
 }
const grammar=`The conference was ___ attended despite the storm.|well/good/better than/best of
New members qualify ___ a welcome gift.|for/with/at/from
Our designer presented three alternative ___.|layouts/laying/laid/outlaying
This coupon cannot be ___ with other offers.|combined/combining/combination/combine
The committee will review ___ proposal separately.|each/all/many/both
We expect the number of visitors to ___ sharply.|rise/raise/rising/rose
Ms. Grant has served as treasurer ___ 2018.|since/for/while/among
A valid license is a ___ for this position.|requirement/require/required/requiring
The updated manual is ___ to understand than the original.|easier/easy/easily/easiest
The organizers have yet ___ a venue.|to select/selected/selecting/selection
Please arrange the folders in ___ order.|alphabetical/alphabet/alphabetically/alphabets
The doors open one hour ___ to departure.|prior/ahead/earlier/before
Construction continued ___ the heavy snowfall.|despite/even though/because/whereas
A technician will inspect the unit at no extra ___.|cost/costly/costing/costs
The printer shuts down when left ___ for an hour.|idle/idly/idleness/idling of
The team has finally ___ its sales target.|met/meet/meeting/meets
We would appreciate ___ from you soon.|hearing/hear/heard/to hearing
Guests may use the lounge ___ their rooms are prepared.|while/during/despite/until to
There is no ___ to book in advance.|need/needing/needed/needs
The designers showed us ___ latest sketches.|their/theirs/them/they
We have ___ enough chairs for the entire group.|ordered/ordering/orders/order
The cafeteria is open to staff ___ visitors alike.|and/or/nor/also
We regret ___ you that your flight has been canceled.|to inform/informs/information/informed
Interest rates are likely ___ unchanged.|to remain/remaining/remained/remain
Our website is updated ___ a daily basis.|on/at/to/with
The board found the plan financially ___.|viable/viability/viably/vary
The contractor is responsible for ___ permits.|obtaining/obtain/obtains/obtained
Most staff prefer the new layout ___ the old one.|to/than/overly/against of
The building has its ___ power supply.|own/owns/ownership/owning
The software was installed ___ by our engineer.|successfully/successful/success/succeed
Please direct all inquiries ___ the personnel office.|to/along/among/by
The bank offers loans at ___ rates.|competitive/competitively/competition/compete
Our products are tested for ___ before shipment.|durability/durable/durably/endure
The guests were asked to ___ their seats.|take/taken/takes/taking
The agent dealt with our complaint ___.|professionally/professional/profession/professionals
Orders placed today will ___ tomorrow.|ship/shipped/shipping/ships
Parking is reserved ___ for residents.|exclusively/exclusive/exclusion/exclude
The elevator is temporarily out of ___.|service/serve/serves/served
Applicants must be willing ___ occasionally.|to travel/traveled/travels/traveling to
Our team will assist you ___ the transition.|during/while/because/unless
___ the two routes, the northern one is shorter.|Of/Among/Along/Into
The assistant reminded me ___ the deadline.|of/at/among/into
We will proceed once the documents ___ signed.|are/is/being/has
The package contains a set of detailed ___.|instructions/instruct/instructive/instructed
The new system makes it possible ___ multiple orders.|to track/tracks/tracked/tracking of
Our office is ___ a short walk from the station.|just/much/many/evenly
The conference attracted more visitors than we had ___.|anticipated/anticipate/anticipation/anticipating
The updated terms take effect ___ July first.|on/at/into/among
No additional fees will be ___ to your account.|charged/charging/charges/charge
The workshop was so popular ___ a second date was added.|that/as/which/what
The receptionist spoke ___ enough for everyone to hear.|loudly/loudness/louder than/loudest of
Employees must comply ___ all safety rules.|with/in/to/at
There has been a steady ___ in attendance.|increase/increasing/increased/increasingly
The office manager will take care ___ the arrangements.|of/for/to/by
The revised plan is ___ to save money.|expected/expect/expects/expectation
The seminar is open to anyone ___ works in retail.|who/whom/which/whose
The latest edition includes ___ illustrations.|additional/additionally/addition/add
The train left exactly ___ schedule.|on/at/with/among
Both proposals deserve careful ___.|consideration/consider/considered/considerably
The client prefers ___ by email.|to be contacted/contacted/contacts/be contact
The restaurant is within easy ___ of the station.|reach/reaching/reached/reaches
Our original estimate proved to be ___.|accurate/accuracy/accurately/accurateness of
The new equipment requires very little ___.|maintenance/maintain/maintained/maintains
All staff are expected to arrive ___ time for the briefing.|in/into/along/among
The department head is away ___ next Tuesday.|until/while/between/for
The tickets sold ___ in less than an hour.|out/across/along/onward
No changes can be made without prior ___.|authorization/authorize/authorized/authorizing to
The chef is committed to ___ local produce.|using/use/used/uses
The office has been ___ renovated.|completely/complete/completion/completing
The deadline was extended ___ two weeks.|by/within to/until/along
The service is available at ___ branch nationwide.|every/many/both/several
The manager ___ the team on its performance.|congratulated/congratulations/congratulating/congratulate
Your payment will be processed ___ we receive your form.|as soon as/during/prior to/despite
Our company places great ___ on quality.|emphasis/emphasize/emphatic/emphatically
All visitors are required to ___ in at the desk.|check/checks/checked/checking
The new design is ___ more practical.|considerably/considerable/consideration/consider
The building is scheduled for ___ next year.|demolition/demolish/demolished/demolishes
The company reimburses employees ___ travel expenses.|for/to/at/from
The invoice lists all items ___ last month.|purchased/purchase/purchases/purchasing of
Please read the agreement in ___ before signing.|full/fully/fullest/fulfill
We are confident ___ the project will succeed.|that/what/which/whose
The store manager is looking for a ___ assistant.|dependable/dependably/depend/dependence
Your reservation is subject to ___.|availability/available/avail/availably
The award was presented ___ the founder.|to/among/along/into
The team worked ___ to resolve the issue.|together/togetherness/group/groups
The road will remain closed ___ further notice.|until/while/between/within
The manual is divided ___ six sections.|into/among/along/from
Please let us know if you require ___ assistance.|further/farther than/furthest of/far more than
The meeting was held in ___ to customer feedback.|response/respond/responded/responsive
The courier arrived just ___ the office closed.|before/during/despite/because of`;
 for(const row of grammar.split("\n").slice(k*30,k*30+30)){
  const [q,o]=row.split("|"),opts=o.split("/");
  add(5,q,opts,"Cụm từ trong câu hoàn chỉnh · "+q.replace("___",opts[0]));
 }
const cloze=`To our neighbors · We have [1] permission to extend our patio. Work starts [2] Monday. [3] Our kitchen will remain open throughout the [4].|obtained/obtaining/obtain/obtains|on/at/into/among|Outdoor seating will be unavailable for a week./The permit was denied./Our new menu was printed last year./The bus has left.|renovation/renovate/renovated/renovates
Internal notice · Please [1] your desktop files before the migration. The process begins [2] noon. [3] Contact IT if you need [4].|save/saving/saved/saves|at/on/among/along|You will be unable to log in until three./Lunch is served daily./We have canceled all system changes./Visitors may park outside.|assistance/assist/assisted/assistants to
Dear customer · You recently [1] a desk from us. We would like to know [2] it met your expectations. [3] Responses will be reviewed [4].|purchased/purchasing/purchase of/purchases|whether/during/before to/despite|Please complete the enclosed survey./Your order has yet to be placed./We are no longer collecting feedback./The office has a new roof.|carefully/careful/care/cared
Announcement · Our museum has been [1] a grant. We will use the funds [2] restore the east wing. [3] We thank the foundation for its [4].|awarded/award/awarding/awards|to/for/by/with|The work will preserve several historic rooms./We have sold the entire property./The grant application was rejected./Our address has changed.|generosity/generous/generously/generate
Press release · Oak Rail is [1] a new route between two coastal towns. Trains will run [2] thirty minutes. [3] Tickets are now [4] online.|launching/launches/launch/launch of|every/all/many/both|The first service departs at six./There will be no trains on this route./All tracks have been removed./This is a private car park.|available/availability/avail/availably
To instructors · We need [1] estimates of class size. Please send your figures [2] Wednesday. [3] Late submissions may result in room [4].|accurate/accurately/accuracy/accuracies|by/while/between/at|We will assign classrooms the following day./The cafeteria menu is attached./No figures are needed./All classes ended last year.|changes/changeable/changed/changing to
Dear subscriber · Your membership is due [1] next month. Renew now to avoid [2] access. [3] The link will expire in ten [4].|to expire/expired/expires/expiration of|losing/lose/lost/loses|Click the button below to continue./Membership is permanent./Do not renew under any circumstances./The exhibition was canceled.|days/day/daily/daytime
Safety bulletin · A loose handrail was [1] near the east exit. Please use the west stairs [2] repairs are complete. [3] Thank you for your [4].|reported/report/reports/reporting to|until/during/despite/prior to|A technician is already on site./The rail is permanently safe./Both staircases must be used together./Your order is ready.|cooperation/cooperate/cooperative/cooperatively
Shipping memo · The carrier has [1] its pickup time to three. Packages must therefore be ready [2] two thirty. [3] Mark urgent shipments [4].|moved/moves/moving/move|by/among/during/into|Anything later will go out tomorrow./There are no collection deadlines./The carrier no longer takes packages./Please renew your permit.|clearly/clear/clarity/clearing
Dear exhibitor · We are [1] to confirm your booth. It is positioned [2] the main stage. [3] Please review the enclosed floor [4].|pleased/pleasure/pleasantly/please|beside/during/among/while|This location attracts heavy foot traffic./We have not chosen a location./The event has been canceled./Our offices are overseas.|plan/planned/planning to/plans for
New service · Customers can now [1] appointments through our app. Choose a date and [2] preferred time. [3] Changes can be made without [4].|book/books/booked/booking|your/yours/you/yourself|A confirmation will appear on your screen./We do not take appointments./The system is unavailable indefinitely./Payment must be mailed overseas.|penalty/penalize/penalized/penalizing to
Dear colleagues · We are [1] donations for a winter drive. Leave clean coats [2] the labeled bins. [3] We appreciate your [4].|collecting/collect/collection/collects|in/during/while/alongside of|Volunteers will sort them on Friday./Clothing cannot be accepted./The drive ended last month./Our sales have increased.|support/supportive/supportively/supports to`;
 for(const line of cloze.split("\n").slice(k*4,k*4+4)){
 const [body,...blanks]=line.split("|");
 blanks.forEach((o,j)=>add(6,body+"\nChoose ["+(j+1)+"].",o.split("/"),blanks.reduce((s,b,t)=>s.replace("["+(t+1)+"]",b.split("/")[0]),body)));
 }
const singles=`The staff cafeteria will stop serving hot meals after two. Sandwiches will still be available until five. The change will allow our cooks to prepare for the evening shift.|A cafeteria|Meal service hours|Buy a sandwich
We've received your photograph, but the background is too dark for a passport. Return to our studio on Friday for a free retake. Bring your original receipt.|A photo studio|An unsuitable background|Show proof of payment
Boarding passes printed before noon show the wrong gate for the Lisbon flight. Passengers should go directly to gate twelve. New passes are unnecessary.|An airline|A boarding pass error|Proceed to a different gate
For every purchase made this Saturday, we will donate a book to a local school. Teachers can collect donated titles from the service counter next week.|A bookstore|A donation program|Collect books
Our mobile clinic will visit the factory on Tuesday. Appointments are limited to employees on the night shift. Register with your supervisor before Friday.|A medical provider|A workplace visit|Reserve a time|Night workers
Visitors to the archive must leave bags in lockers. Only pencils are permitted near original documents. Researchers can request digital copies from the archivist.|An archive|Document protection|Store personal belongings|Researchers
The city is offering reduced fares to residents over sixty. Bring identification and proof of address to the ticket office. Passes are valid for twelve months.|A transit authority|Discounted travel|Verify an address|Older residents
Your flower delivery was attempted twice yesterday. The office was closed on both occasions. Call us to select a new delivery window at no additional cost.|A florist|Unsuccessful delivery attempts|Choose another time|A gift recipient
From next week, students may borrow musical instruments for a month. A refundable deposit is required. Return the instrument undamaged to recover the full amount.|A music school|An equipment loan|Pay a deposit|Students
A new bicycle lane will replace the parking spaces outside the post office. Drivers may use the municipal lot free of charge for the first hour.|A city council|A street redesign|Park in a public lot|Motorists
Our evening cruise includes a buffet. Travelers with allergies should contact our chef at least two days before sailing. Special meals are prepared on request.|A boat operator|Meal arrangements|Notify a chef|Passengers
A cracked window has forced us to relocate the pottery class. Please bring your tools to the basement workshop. The start time remains unchanged.|An arts center|A damaged window|Use a different classroom
The final draft of the catalog is ready. Review your product descriptions and send any corrections by Thursday. Once printing begins, changes will incur a fee.|A publisher|A printing deadline|Check product information
We found a wallet in the back of a taxi on Sunday. To claim it, describe its contents and give the approximate time of your journey.|A taxi company|A lost item|Identify personal belongings
The hotel pool is reserved for a competition until noon. Guests who wish to swim earlier can use our sister property. Ask reception for a voucher.|A hotel|A pool reservation|Request a voucher
All laboratory samples now require two labels, one on the lid and one on the side. Ask your instructor for a sheet of waterproof stickers before beginning the experiment.|A laboratory|A labeling rule|Obtain stickers|Science students
Our loading area will be repaved. From Monday through Wednesday, suppliers must enter by the north gate and check in with the guard before unloading.|A warehouse|Road surface repairs|Report to security|Suppliers
The first edition of our travel guide lists the wrong admission price for the castle. Download the corrected page using the code inside the cover.|A travel publisher|An inaccurate price|Download a replacement page|Guidebook owners
The annual membership fee covers all group sessions except swimming. Members interested in water exercise can purchase a separate pass at a reduced rate.|A fitness club|Membership coverage|Purchase an extra pass|Club members
Our old point of sale terminals will be removed on Thursday. Cashiers must complete the video tutorial and pass a short test before using the new ones.|A retailer|A technology change|Complete training|Checkout staff
Our company has negotiated lower rates with a nearby garage. Staff who cycle to work can apply for a free locker instead. Submit your preference by email.|An employer|Commuter benefits|Send a preference|Employees
This month's writers' circle will focus on dialogue. Bring three copies of a short scene. We will read the scenes aloud in small groups and suggest revisions.|A writing group|A practical workshop|Prepare printed material|Authors
The automatic doors will be tested before the bank opens. Customers who need the cash machine should use the entrance on Mill Street until nine.|A bank|Door testing|Use an alternative entrance
We have added a second collection point for online orders. Select either branch at checkout. You will receive a text message once your parcel is ready.|An online retailer|Collection options|Choose a branch
The evening performance will start fifteen minutes late because a tour bus is delayed. Ticket holders may remain in the lounge until the bell rings.|A theater|A delayed arrival|Wait in the lounge
Please note that your dental coverage has changed. The new plan includes two cleanings per year. Visit our website to confirm that your dentist participates.|An insurance firm|Revised benefits|Check a provider list
To reduce fuel costs, deliveries to the same neighborhood will be combined. Drivers should check their route sheets each morning for changes before departure.|A logistics company|Fuel savings|Check daily instructions|Delivery drivers
The summer reading challenge begins on June first. Children under twelve can collect a stamp for each title they finish. Show a completed card to receive a prize.|A public library|A reading competition|Present a completed card|Young readers
Starting next term, instructors will submit grades electronically. A demonstration will be held on Thursday. Bring your laptop to follow the steps during the session.|A university|Online reporting|Bring a computer|Teaching staff
The roof garden is open again after repairs. Residents may reserve the picnic tables for private events by contacting the building manager at least a week ahead.|An apartment complex|A reopened facility|Contact a manager|Tenants
Orders for custom signs require a digital logo. Send a high resolution file to our design team. Business owners who need a new logo can request a separate quote.|A sign maker|Artwork requirements|Submit a file|Business owners
The community orchestra is looking for violinists. Applicants should record a piece lasting no more than five minutes and upload it before the end of May.|A musical group|Recruitment|Provide a recording|Musicians
We have opened a quiet work area in the departure lounge. Travelers can reserve a desk by scanning the code on the door. Calls must be taken outside.|An airport|A new workspace|Scan a code|Travelers`.split("\n").map(s=>s.split("|"));
 for(let i=0;i<11;i++){
 const n=k*11+i,[text]=singles[n];
 const ask=(j:number,q:string,h:string)=>{
 const opts=[singles[n][j]];
 for(let step=1;opts.length<4;step++){const v=singles[(n+step*7)%33][j];if(v&&!opts.includes(v))opts.push(v)}
 add(7,text+"\n\n"+q,opts,h+" · "+opts[0]);
 };
 if(i%2)ask(1,"Who most likely issued this notice?","Suy ra từ dịch vụ được mô tả");else ask(2,"What is the main topic?","Xác định mục đích thông báo");
 ask(3,"What action is mentioned?","Kiểm tra yêu cầu hoặc lựa chọn được nêu");
 if(i>=4)ask(4,"Who is this information intended for?","Đối chiếu đối tượng áp dụng");
 }
const files=[
["Memo · The Oak Street branch will close for painting from May 6 to May 9. Staff should collect keys for their temporary desks on May 3.\n\nDesk allocations · Sales — 101 · Accounts — 204 · Design — 307 · IT — 402.\nTo Lena · Your transfer from Sales to Design takes effect May 5. Report directly to your new team when the temporary arrangements begin.",
"Why is the office closing?|Redecoration|A staff shortage|A relocation abroad|An inspection",
"On what date should keys be collected?|May 3|May 5|May 6|May 9",
"Which room should Lena use on May 6?|307|101|204|402",
"What is implied about Lena?|She is changing departments.|She will paint the office.|She is resigning.|She will manage Accounts.",
"How many calendar days will the branch be closed, including both dates?|Four|Three|Five|Seven"],
["Courier rates · Local: $6 within two business days. Express: $11 by the next morning. Same-day: $19 by 6 p.m. for orders placed before noon.\n\nChat · 10:35 a.m. — Can the signed contracts get to the client before today's evening reception? It starts at seven. — Yes. I have a $20 allowance and will book the least expensive service that guarantees arrival in time.",
"What is being sent?|Legal documents|Event tickets|Food samples|Office equipment",
"What is the latest guaranteed arrival acceptable to the sender among the listed options?|6 p.m. today|Tomorrow morning|Two days later|Next week",
"Which service meets the requirement?|Same-day|Express|Local|None of them",
"Why is the message time important?|It is before the booking cutoff.|The reception has already begun.|Rates double after ten.|The client arrives at noon.",
"How much of the allowance will remain?|$1|$6|$9|$14"],
["Job listing · Harbor Tours needs a weekend guide. Applicants must speak French and hold a first-aid certificate. A driving license is optional.\n\nApplication · I led walking tours in Lyon for three years and speak French fluently. I can start in July. My first-aid certificate expired last week.\n\nReply · Please send evidence of renewal before June 28. We will then schedule a video interview.",
"What position is advertised?|Tour guide|Driver|Language teacher|Nurse",
"Which qualification is optional?|A driving license|French fluency|First-aid certification|Weekend availability",
"Where did the applicant gain relevant experience?|Lyon|Paris|London|Montreal",
"What is preventing an immediate interview?|An expired credential|A missing license|A lack of experience|A language requirement",
"What is the applicant asked to provide?|Proof of renewed certification|A recorded tour|A travel schedule|A passport photo"],
["Program · 9:00 Packaging, Hall A. 10:30 Logistics, Hall B. 13:00 Retail, Hall C. 15:00 Marketing, Hall D.\n\nNotice · The speakers for Logistics and Retail have agreed to exchange time slots. Each session retains its original room.\n\nText · My train arrives at noon. I need thirty minutes to reach the venue. Let's meet outside the first talk I can attend in full.",
"Which session opens the program?|Packaging|Retail|Logistics|Marketing",
"What has changed?|Two starting times|The building address|All room assignments|The ticket price",
"When will Retail start?|10:30|9:00|13:00|15:00",
"Which session can the traveler attend first?|Logistics|Marketing|Packaging|Retail",
"Where should the friends meet?|Hall B|Hall A|Hall C|Hall D"],
["Supplier terms · Defective items may be replaced free within 30 days. Changes of mind incur a $6 return fee. Custom products may be returned only for defects.\n\nReceipt · June 2. Four engraved nameplates at $18 each. Delivery included.\n\nEmail · June 10. One plate arrived with a deep scratch. The other three are fine. Can you send just one replacement? A photo is attached.",
"What makes this purchase a custom order?|Engraving|Free delivery|Its price|The quantity",
"What is the original total?|$72|$18|$54|$78",
"Why is the customer eligible for a replacement?|Damage was reported within the allowed period.|All custom orders are refundable.|The order was late.|The spelling was wrong.",
"How much should the requested replacement cost?|Nothing|$6|$18|$24",
"What evidence accompanies the request?|An image|A shipping label|A bank statement|A repair estimate"],
["Training catalog · Basic spreadsheets, April 8, no prerequisites. Data visualization, April 15, basic spreadsheets required. Automation, April 22, visualization required.\n\nEmail · I completed the basic course last year. My supervisor wants me to learn to create dashboards before our April 20 sales review. Please enroll me in the next course for which I qualify.",
"What skill does the employee want to develop?|Presenting data visually|Negotiating contracts|Writing reports by hand|Repairing hardware",
"Who requested the training?|A supervisor|A customer|An instructor|A supplier",
"Which class is appropriate?|Data visualization|Automation|Basic spreadsheets|None",
"How long before the review is that class?|Five days|Two days|Seven days|Twelve days",
"Why is Automation unsuitable now?|A prerequisite is missing.|It has been canceled.|It is for supervisors only.|It is already full."],
["Community newsletter · The old cinema will become a neighborhood arts center. A public hearing is scheduled for Tuesday. Send written comments to the council by Monday.\n\nLetter · As the owner of the bakery next door, I welcome the plan. My concern is that deliveries use the narrow alley behind both buildings. Please leave it clear until our vans depart at nine each morning.",
"What is proposed?|Converting a building|Closing a bakery|Widening a road|Opening a cinema",
"What does the writer support?|The arts center project|A delivery ban|Demolition of both buildings|A later opening for the bakery",
"What is the main concern?|Vehicle access|Ticket prices|Noise at night|Staff recruitment",
"Who should receive the letter?|The council|A cinema audience|A driver|An arts teacher",
"How could the project address the writer's request?|Schedule alley work after nine|Cancel the hearing|Raise parking fees|Relocate the bakery"],
["Hotel tariff · Standard $90, Garden $110, Suite $160 per night. Breakfast $12 per person daily.\n\nReservation · Garden room for two adults, arriving August 10, departing August 12. Breakfast both mornings.\n\nConfirmation · Due to repairs we will upgrade you to a suite at your original room rate. Breakfast on the first morning is complimentary. No taxes or fees apply.",
"How many nights were booked?|Two|One|Three|Four",
"Which room will the guests occupy?|Suite|Standard|Garden|Not specified",
"Why is the room being changed?|Maintenance work|An early arrival|A loyalty reward|An extra guest",
"How many individual breakfasts will be charged?|Two|Zero|One|Four",
"What is the total bill?|$244|$220|$268|$344"],
["Maintenance log · Unit A: oil changed. B: awaiting filter. C: inspection complete. D: belt replaced.\n\nPolicy · Only equipment with a completed inspection may return to production. Repaired units must be inspected again.\n\nTechnician · I have now cleared D after testing the replacement. A still needs testing. The filter shipment has been postponed.",
"Which unit is waiting for a part?|B|A|C|D",
"What repair was made to D?|A belt was replaced.|A filter was fitted.|Oil was added.|A motor was removed.",
"Why is A still unavailable?|Testing is incomplete.|Oil is unavailable.|Its belt broke.|It was sold.",
"How many units are cleared after the update?|Two|One|Three|Four",
"What is likely to delay work on B?|A late shipment|An absent inspector|A power outage|A policy change"],
["Library policy · Groups of four or more can reserve study rooms for two hours. A library card is required. Cancellations must be made one hour in advance.\n\nBooking · Room 3, Friday, 14:00 to 16:00, six people.\n\nChat · Two colleagues can't join us. Do we have to cancel? — Check the minimum. I have my library card and can still lead the discussion.",
"How many people now plan to attend?|Four|Two|Six|Eight",
"Can the group keep the room?|Yes, it meets the minimum.|No, six must attend.|No, only individuals may book.|Yes, but only after paying.",
"What must the organizer bring?|A library card|A deposit|A laptop|A letter of approval",
"What is the cancellation deadline?|13:00|12:00|14:00|15:00",
"How much of the permitted booking time was reserved?|All of it|Half of it|One quarter|None"],
["Advertisement · Riverside Market seeks vendors for Sunday mornings. Fresh produce stalls cost $25. Prepared food stalls cost $40 and require a health permit. Electricity costs $8 extra.\n\nInquiry · We sell hot soup made with vegetables from our farm. We have a valid permit and need power for our cooker. Can we reserve one space?",
"What is the purpose of the inquiry?|Obtain a sales space|Apply for a permit|Order vegetables|Rent a cooker",
"When does the market operate?|Sunday mornings|Sunday evenings|Saturday mornings|Every weekday",
"Which category applies to the business?|Prepared food|Fresh produce|Farm equipment|Beverages",
"What requirement has already been met?|A permit has been obtained.|The fee has been paid.|The stall has been inspected.|A generator has been purchased.",
"How much will the business pay?|$48|$25|$33|$40"],
["Press release · North Mill will replace disposable packaging with reusable containers in September. A $3 deposit per container is refundable at any branch.\n\nCustomer message · I bought four lunches at the station branch yesterday. I kept one container and returned the others at the campus branch. My card was credited only $6.",
"What is the company trying to reduce?|Packaging waste|Food prices|Branch numbers|Travel expenses",
"Where were the lunches purchased?|At the station|On campus|Online|At a factory",
"Why is the return location acceptable?|Every branch accepts returns.|It is the original branch.|The customer is a student.|Returns are restricted to campuses.",
"How much credit was due?|$9|$3|$6|$12",
"What additional credit is needed?|$3|$6|$9|$12"],
["Conference call for papers · Submit a 200-word abstract by July 1. Accepted authors must send full papers by August 10.\n\nNotice · The abstract deadline has been extended by one week. Other deadlines remain unchanged.\n\nEmail · July 5. I have a draft of 240 words. I can remove the background section, which is exactly forty words. Is there still time?",
"What is required first?|An abstract|A complete article|A registration fee|A biography",
"What is the revised initial deadline?|July 8|July 1|August 10|August 17",
"How can the writer meet the length requirement?|Remove the background section|Add a paragraph|Submit the full paper|Change the title only",
"What is true on the date of the email?|The extended submission period is open.|The event has ended.|All authors have been accepted.|The full paper is overdue.",
"When are accepted authors' papers due?|August 10|August 17|July 5|July 8"],
["Transit guide · Route Red connects the airport to Central. Route Green connects Central to the museum. Route Blue goes from Central to the beach.\n\nAlert · Green service is suspended this weekend. A free shuttle will leave Central every twenty minutes starting at 9:00 and follow the Green route.\n\nMessage · I will reach Central from the airport at 9:12 on Saturday. Meet me by the museum entrance.",
"Which route will the traveler take first?|Red|Blue|Green|The shuttle",
"What is the destination?|The museum|The beach|The airport|Central",
"Why is a transfer to the shuttle necessary?|A route is suspended.|The airport is closed.|The traveler missed a flight.|The beach is crowded.",
"When is the next available shuttle?|9:20|9:12|9:30|9:40",
"How much will the replacement ride cost?|Nothing|One regular fare|Two fares|A weekend surcharge"],
["Supplier comparison · Alpha: 4 days, $250. Bravo: 2 days, $315. Cedar: 3 days, $290. Delta: 5 days, $220. Prices include shipping.\n\nProcurement policy · Select the least expensive bid meeting the deadline. Purchases above $300 need director approval.\n\nRequest · The order must arrive within three days. Our director is abroad. Please proceed today if the policy allows.",
"Which cost is included in the bids?|Delivery|Installation|Training|Insurance",
"How many suppliers meet the delivery requirement?|Two|One|Three|Four",
"Which supplier should be selected?|Cedar|Alpha|Bravo|Delta",
"Why can the order proceed immediately?|The qualifying bid is below the approval threshold.|The director has waived the rules.|The deadline has changed.|The goods are free.",
"What is the saving compared with the fastest bid?|$25|$30|$65|$95"]
];
for(const [body,...questions] of files.slice(5*k,5*k+5)){
 for(const row of questions){
  const [q,...opts]=row.split("|");
  add(7,body+"\n\n"+q,opts,"Đối chiếu thông tin giữa các văn bản · "+opts[0]);
 }
}
return {code,activities};}
export const simulationSets=["K","L","M"].map(build);