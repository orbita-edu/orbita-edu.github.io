
"use strict";
/* =====================================================================
   Exp 17 ONLY (Lab System V2, twenty-fourth conversion): Orbi
   inside the lab. The compact Orbi entry in the workspace rail
   now opens a guidance strip instead of jumping straight to the
   chat panel. The strip shows ONE step at a time, and every step
   text is generated at render time from the live state of this
   bench alone: which resistor set is fitted, where the ammeter
   plug sits and which branches it has sat in, which of the six
   readings are captured for the fitted set, the learner's own
   recorded rows and how many different sets they cover, whether
   the verdict is open, and the gate name of the last record
   press the bench refused (predicted from the bench state at
   the press itself, by the module's own gate mirror, and
   confirmed by the recorded rows not changing). Nothing here
   writes to the bench: opening, navigating and closing the
   strip only read state, so the bench snapshot is untouched by
   the strip (the only writes are the guidance usage events
   appended to session.guideLog, beside the bench state, never
   inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its supplies and resistor values openly, so the strip may
   repeat those, the two displays' standing readings and the
   learner's own captured and recorded numbers; it never
   computes a closure the learner has not recorded, and never
   says how close a recorded closure is to any target. The
   free-ask button opens the existing Orbi panel (the same
   shared conversation, whose bench-context answers read this
   same bench through the platform's live harvest), and
   guidance usage is logged on the session like other lab
   events. Only experiment 17 is affected; every other bench
   keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej17=null,rejSeq17=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess17(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===17&&s.bench&&Array.isArray(s.rows))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess17();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf17(rows){
  try{
    if(window.ORB_LAB_17&&typeof window.ORB_LAB_17.extract==="function")return window.ORB_LAB_17.extract(rows);
  }catch(e){}
  return {ok:false};
}
function calcOf17(b){
  try{
    if(window.ORB_LAB_17&&typeof window.ORB_LAB_17.calc==="function")return window.ORB_LAB_17.calc(b);
  }catch(e){}
  return null;
}
function gateOf17(s){
  try{
    if(window.ORB_LAB_17&&typeof window.ORB_LAB_17.gateKey==="function")return window.ORB_LAB_17.gateKey(s);
  }catch(e){}
  return null;
}
function rowsSig17(s){return JSON.stringify(s.rows);}
var BRG={b1:["الفرع الأول","branch 1"],b2:["الفرع الأوسط","the middle branch"],b3:["الفرع الثالث","branch 3"]};
var CAPG={I1:["تيار الفرع الأول I1","branch 1 current I1"],I2:["تيار الفرع الأوسط I2","middle branch current I2"],I3:["تيار الفرع الثالث I3","branch 3 current I3"],V1:["الجهد عبر R1","the voltage across R1"],V2:["الجهد عبر R2","the voltage across R2"],V3:["الجهد عبر R3","the voltage across R3"]};
function snap17(){
  var s=sess17();if(!s)return null;
  var b=s.bench;if(!b.sets||!b.meas)return null;
  var ix=b.setIx||0,m=b.meas[ix]||{amSeen:{},cap:{}};
  var seen=["b1","b2","b3"].filter(function(p){return m.amSeen[p]||p===b.amPos;});
  var missB=["b1","b2","b3"].filter(function(p){return seen.indexOf(p)<0;});
  var capN=["I1","I2","I3","V1","V2","V3"].filter(function(k){return m.cap[k]!=null;}).length;
  var missC=["I1","I2","I3","V1","V2","V3"].filter(function(k){return m.cap[k]==null;});
  return {s:s,b:b,rows:s.rows,c:calcOf17(b),finished:!!s.finished,
    ix:ix,seen:seen,missB:missB,capN:capN,missC:missC,
    fittedRec:s.rows.some(function(r){return r.setIx===ix;}),
    ex:exOf17(s.rows)};
}
function gateName17(k){
  if(k==="plug")return G("بوابة جولة الفيشة (التسجيل مرفوض لأن فيشة الأميتر لم تجلس في الفروع الثلاثة كلها في هذه المجموعة: تيار أي فرع لا يُقرأ بصدق إلا والعداد جالس في قطعه، فجولة الفيشة الكاملة جزء من القياس نفسه لا إجراء شكلي)","the plug tour gate (recording is refused because the ammeter plug has not sat in all three branches in this set: a branch's current is read honestly only while the meter sits in its break, so the full plug tour is part of the measurement itself, not a formality)");
  if(k==="capture")return G("بوابة اكتمال الالتقاط (التسجيل مرفوض لأن بعض القراءات الست لم تُلتقط بعد من الشاشتين: صف المجموعة يدخل الجدول بقراءاته الست كاملة من الشاشتين نفسيهما، لا ببعضها)","the capture completeness gate (recording is refused because some of the six readings have not been captured from the two displays yet: a set's row enters the table with its six readings complete from the displays themselves, not with some of them)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy17(k){
  if(k==="plug")return G("العلاج إجرائي: المس زوج مقبس كل فرع ناقص على اللوحة واقرأ تياره وهو جالس فيه بالمس جسم الأميتر، ثم حاول التسجيل من جديد.","The remedy is procedural: tap the socket pair of each missing branch on the board, read its current while the plug sits there by tapping the ammeter body, then try recording again.");
  if(k==="capture")return G("العلاج إجرائي: التقط القراءات الناقصة من الشاشتين: المس جسم العداد المطلوب وهو في موضعه للالتقاط، ثم حاول التسجيل من جديد.","The remedy is procedural: capture the missing readings from the two displays: tap the body of the needed meter while it is in its position to capture, then try recording again.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps17(sn){
  var steps=[];
  steps.push({id:"overview",txt:G(
    "هذه منصة قانوني كيرشوف: دائرة حلقتين على لوحة توصيل بمصدرين معلنين، E1 يساوي 12 فولت في الفرع الأيسر وE2 يساوي 9 فولت في الفرع الأيمن، وثلاث مقاومات معلنة القيم لكل مجموعة. الأميتر الرقمي فيشة حقيقية تجلس في قطع الفرع الذي تقيسه، والفولتميتر الرقمي على الطاولة تنتقل أسلاكه عبر المقاومة التي تلمسها، وتلتقط القراءات الست لكل مجموعة من الشاشتين بلمس جسم العداد وهو في موضعه، فلا توجد خانات كتابة. من قراءاتك تحسب المنصة فروق إغلاق قاعدة العقدة وقاعدتي الحلقتين، ويحتاج الحكم إلى مجموعتين على مجموعتين مختلفتين من صينية المجموعات الثلاث.",
    "This is the Kirchhoff's laws bench: a two-loop circuit on a wired board with two stated supplies, E1 of 12 V in the left branch and E2 of 9 V in the right branch, and three resistors of stated values in each set. The digital ammeter is a real plug that sits in the break of the branch it measures, and the digital voltmeter on the table moves its leads across the resistor you tap, and you capture the six readings of each set from the two displays by tapping the body of each meter while it is in its position, so there are no typing boxes. From your readings the bench computes the closure differences of the junction rule and of both loop rules, and the verdict needs two sets on two different sets from the tray of three sets.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: سجلت "+sn.rows.length+" مجموعات على "+(sn.ex.distinct||0)+" من المجموعات المختلفة كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: you recorded "+sn.rows.length+" sets on "+(sn.ex.distinct||0)+" different sets, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ex.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الحكم: عندك مجموعتان مسجلتان على مجموعتين مختلفتين، ولوحة الحكم مفتوحة من قراءاتك. افتح لوحة «الحكم والاستخراج» واقرأ فروق إغلاق القواعد الثلاث لكل مجموعة ومتوسطها، ثم اضغط زر الإنهاء.",
      "The verdict step: you have two recorded sets on two different sets, and the verdict panel is open from your readings. Open the Verdict and extraction panel, read the closure differences of the three rules for each set and their mean, then press the finish button.")});
  }else if(sn.missB.length){
    steps.push({id:"stage",txt:G(
      "خطوة جولة الفيشة: الأميتر جلس في "+sn.seen.length+" من 3 فروع في المجموعة المركبة "+(sn.ix+1)+"، وباقي أن يجلس في "+sn.missB.map(function(p){return G(BRG[p][0],BRG[p][1]);}).join(G(" و "," and "))+". المس زوج مقبس كل فرع ناقص على اللوحة فينتقل الأميتر إليه، ثم المس جسم الأميتر لالتقاط تيار ذلك الفرع في خانته.",
      "The plug tour step: the ammeter has sat in "+sn.seen.length+" of 3 branches in the fitted set "+(sn.ix+1)+", and it still has to sit in "+sn.missB.map(function(p){return G(BRG[p][0],BRG[p][1]);}).join(G(" and "," and "))+". Tap the socket pair of each missing branch on the board and the ammeter moves into it, then tap the ammeter body to capture that branch's current into its slot.")});
  }else if(sn.missC.length){
    steps.push({id:"stage",txt:G(
      "خطوة الالتقاط من الشاشتين: جولة الفيشة كاملة في المجموعة المركبة، والتقطت "+sn.capN+" من 6 قراءات، وباقي "+sn.missC.map(function(k){return G(CAPG[k][0],CAPG[k][1]);}).join(G("، ", ", "))+". للتيارات: أجلس الأميتر في فرع القراءة والمس جسمه. وللجهود: المس جسم المقاومة فتنتقل أسلاك الفولتميتر عبرها، ثم المس جسم الفولتميتر.",
      "The capture step from the two displays: the plug tour is complete in the fitted set, and you have captured "+sn.capN+" of 6 readings, with "+sn.missC.map(function(k){return G(CAPG[k][0],CAPG[k][1]);}).join(", ")+" still missing. For the currents: sit the ammeter in the reading's branch and tap its body. For the voltages: tap the body of the resistor and the voltmeter's leads move across it, then tap the voltmeter body.")});
  }else if(!sn.fittedRec){
    steps.push({id:"stage",txt:G(
      "خطوة التسجيل: القراءات الست للمجموعة المركبة "+(sn.ix+1)+" ملتقطة كلها من الشاشتين وجولة الفيشة كاملة. اضغط «تسجيل مجموعة القياس» فيدخل صف المجموعة الجدول بقراءاتك وقيم مقاوماتها المعلنة ومسار أميترك فيها.",
      "The recording step: the six readings of the fitted set "+(sn.ix+1)+" are all captured from the two displays and the plug tour is complete. Press «Record measurement set» and the set's row enters the table with your readings, its stated resistor values and your ammeter path through it.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة المجموعة الثانية: المجموعة المركبة مسجلة، والحكم يحتاج إلى مجموعتين على مجموعتين مختلفتين. المس مجموعة أخرى على الصينية أسفل المشهد لتركيبها، وكرر عليها جولة الفيشة والقراءات الست ثم سجّلها.",
      "The second set step: the fitted set is recorded, and the verdict needs two sets on two different sets. Tap another set on the tray below the scene to fit it, and repeat the plug tour and the six readings on it, then record it.")});
  }
  if(lastRej17){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل جدولك، والسبب هو سبب البوابة نفسها: "+gateName17(lastRej17.gate)+". "+gateRemedy17(lastRej17.gate),
      "The last press did not enter your table, and the reason is the gate's own: "+gateName17(lastRej17.gate)+". "+gateRemedy17(lastRej17.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: للمجموعة المركبة "+(sn.ix+1)+" جلس الأميتر في "+sn.seen.length+" من 3 فروع والتقطت "+sn.capN+" من 6 قراءات، ومجموعاتك المسجلة "+sn.rows.length+" على "+(sn.ex.distinct||0)+" من المجموعات المختلفة (المطلوب مجموعتان على مجموعتين مختلفتين)، والحكم "+(sn.ex.ok?"مفتوح من قراءاتك":"مقفل حتى تكتمل المجموعتان المختلفتان")+".",
    "Your progress: for the fitted set "+(sn.ix+1)+" the ammeter has sat in "+sn.seen.length+" of 3 branches and you have captured "+sn.capN+" of 6 readings, and your recorded sets are "+sn.rows.length+" on "+(sn.ex.distinct||0)+" different sets (two sets on two different sets are needed), and the verdict is "+(sn.ex.ok?"open from your readings":"locked until the two different sets are complete")+".")});
  if(sn.rows.length){
    steps.push({id:"table",txt:G(
      "عندك "+sn.rows.length+" مجموعات في جدولك: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف بقراءاته الست الملتقطة وقيم مقاوماته المعلنة ومسار الأميتر الذي قطعته فيه، واحذف أي مجموعة من زر حذفها إن كانت قراءاتها مشكوكًا فيها ثم أعد قياسها على مجموعتها. تذكّر أن كل مجموعة مركبة تحتفظ بخانات التقاطها ومسار فيشتها عند التبديل، فلا تختلط قياسات المجموعات.",
      "You have "+sn.rows.length+" sets in your table: open the Table panel from the tools rail and review every row with its six captured readings, its stated resistor values and the ammeter path you took through it, deleting any set from its delete button if its readings are doubtful, then measure it again on its set. Remember that each fitted set keeps its own capture slots and plug path when you switch, so the measurements of the sets never mix.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع مجموعاتك المسجلة: كل صف فيه قراءاتك الست كما التقطتها من الشاشتين، وقيم مقاومات مجموعته المعلنة، ومسار الأميتر الذي قطعته فيها، ولكل صف زر حذف. لا يوجد ما تكتبه بيدك: الالتقاط من الشاشتين هو القياس نفسه.",
      "The Table panel in the tools rail gathers your recorded sets: every row carries your six readings exactly as you captured them from the two displays, the stated resistor values of its set, and the ammeter path you took through it, with a delete button for every row. There is nothing to type: capturing from the two displays is the measurement itself.")});
  }
  steps.push({id:"verdict",txt:sn.ex.ok?G(
    "حكمك مفتوح من قراءاتك: افتح لوحة «الحكم والاستخراج» واقرأه بأرقامك: لكل مجموعة فرق إغلاق قاعدة العقدة كنسبة من التيار الخارج، وفرق إغلاق كل حلقة كنسبة من جهد مصدرها، ومتوسط الإغلاقات الثلاثة عبر مجموعاتك، ودرجتك مبنية على صغر هذا المتوسط.",
    "Your verdict is open from your readings: open the Verdict and extraction panel and read it with your numbers: for each set, the closure difference of the junction rule as a percentage of the leaving current, and the closure difference of each loop as a percentage of its supply voltage, and the mean of the three closures across your sets, with your score built on how small that mean is.")
    :G(
    "لوحة الحكم مقفلة حتى تسجل مجموعتين كاملتين على مجموعتين مختلفتين من الصينية على الأقل: قاعدة تُفحص على مجموعة واحدة قد تغلق مصادفة، ومجموعتان مختلفتا القيم تجعلان الإغلاق شهادة على القاعدة لا على المجموعة. وكل فروق الإغلاق تُحسَب من قراءاتك أنت داخل لوحة الحكم عندما تفتح.",
    "The verdict panel is locked until at least two complete sets on two different tray sets are recorded: a rule checked on one set alone might close by luck, and two sets of different values make the closure a certificate of the rule, not of the set. All the closure differences are computed from your own readings inside the verdict panel when it opens.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ex.ok?G(
    "بياناتك مكتملة: افتح لوحة «الحكم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» في لوحة الحكم، فجدولك وحكمك ودرجتك تُحفَظ من قراءاتك أنت.",
    "Your data is complete: open the Verdict and extraction panel and press the Finish the experiment and save my result button in the verdict panel, for your table, verdict and score are saved from your own readings.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الحكم حين تفتح بمجموعتين مسجلتين على مجموعتين مختلفتين، فأكمل ما تبقى واضغطه من لوحة الحكم.",
    "The finish button appears inside the verdict panel when it opens with two recorded sets on two different sets, so complete what remains and press it from the verdict panel.")});
  return steps;
}
function activeId17(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej17)return "reject";
  return "stage";
}
function sig17(sn){
  return [sn.ix,sn.seen.join(","),sn.capN,sn.rows.length,sn.ex.distinct||0,
    sn.ex.ok?1:0,sn.finished?1:0,rejSeq17,sn.b.amPos,sn.b.vmPos].join("|");
}
function scheduleGuide17(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide17(false);});
}
function renderGuide17(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap17();if(!sn)return;
  var sg=sig17(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps17(sn),act=activeId17(sn),actIx=0;
  steps.forEach(function(st,i){if(st.id===act)actIx=i;});
  if(!gPinned||first){gIx=actIx;}
  else{
    var found=-1;
    steps.forEach(function(st,i){if(st.id===gCurId)found=i;});
    if(found>=0)gIx=found;else{gIx=actIx;gPinned=false;}
  }
  if(gIx<0)gIx=0;if(gIx>steps.length-1)gIx=steps.length-1;
  var cur=steps[gIx];gCurId=cur.id;
  gEls.title.textContent=G("إرشاد أوربي","Orbi guidance");
  gEls.count.textContent=G("خطوة ","Step ")+(gIx+1)+G(" من "," of ")+steps.length;
  gEls.text.textContent=cur.txt;
  gEls.prev.textContent=G("السابق","Previous");
  gEls.next.textContent=G("التالي","Next");
  gEls.ask.textContent=G("اسأل أوربي بحرية","Ask Orbi freely");
  gEls.close.setAttribute("aria-label",G("إغلاق الإرشاد","Close the guidance"));
  gEls.prev.disabled=gIx<=0;
  gEls.next.disabled=gIx>=steps.length-1;
  var showCur=gPinned&&cur.id!==act;
  gEls.cur.style.display=showCur?"":"none";
  gEls.cur.textContent=G("خطوتي الحالية الآن","My current step now");
  gEls.strip.classList.toggle("open",gOpen);
  if(gEls.scrim)gEls.scrim.classList.toggle("open",gOpen);
  var rb=document.getElementById("fs17OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide17(dir){
  var sn=snap17();if(!sn)return;
  var steps=steps17(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide17(true);
}
function openGuide17(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide17(true);
}
function closeGuide17(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide17(true);
}
function toggleGuide17(){
  if(!gEls)return;
  if(gOpen)closeGuide17("rail");else openGuide17();
}
function openPanel17(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:924,button:0}));}catch(e){}
  });
}
function buildStrip17(centre,shell){
  var strip=document.createElement("div");strip.className="fs17g-strip";strip.id="fs17Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs17g-img";
  var main=document.createElement("div");main.className="fs17g-main";
  var head=document.createElement("div");head.className="fs17g-head";
  var title=document.createElement("b");title.className="fs17g-title";
  var count=document.createElement("span");count.className="fs17g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs17g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs17g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs17g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs17g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs17g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs17g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs17g-btn fs17g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs17g-scrim";
  scrim.addEventListener("click",function(){closeGuide17("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide17(-1);});
  next.addEventListener("click",function(){navGuide17(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide17(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel17();});
  close.addEventListener("click",function(){closeGuide17("button");});
}
function ensureGuide17(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[17])return;
  var shell=document.querySelector("#expStage .fs17-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs17OrbiBtn");
  if(rb&&!rb.getAttribute("data-g17")){
    rb.setAttribute("data-g17","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide17();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs17-centre");
  if(centre&&!centre.querySelector("#fs17Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip17(centre,shell);
    renderGuide17(true);
  }
  var stEl=document.getElementById("kir2State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide17();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#kirRecord"))return;
  var sn0=snap17();if(!sn0)return;
  var preSig=rowsSig17(sn0.s);
  var predicted=sn0.finished?null:gateOf17(sn0.s);
  setTimeout(function(){
    var sn1=snap17();if(!sn1)return;
    if(rowsSig17(sn1.s)!==preSig){
      if(lastRej17){lastRej17=null;rejSeq17++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej17={gate:predicted,t:Date.now()};rejSeq17++;
    }
    else if(lastRej17){lastRej17=null;rejSeq17++;}
    scheduleGuide17();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide17();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide17();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide17("escape");
});
try{ensureGuide17();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG17=applyLang;
    applyLang=function(l){
      var r=prevLangG17.apply(this,arguments);
      try{gSig="";ensureGuide17();renderGuide17(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
