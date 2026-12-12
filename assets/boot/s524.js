
"use strict";
/* =====================================================================
   Exp 98 ONLY (Lab System V2, optics expansion): Orbi
   procedure guidance inside the Brewster mirror workspace,
   mirroring the Exp 92 and 94 guides. It reads the bench
   state (stage, state (counted distances, screen station, height stage, last rejected
   record and its gate cause) and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   source separation or true value is read for display.
   Only experiment 98 is affected; every other bench keeps
   its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej99=null,rejSeq99=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess99(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===99&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess99();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap99(){
  var s=sess99();if(!s)return null;
  var b=s.bench;
  if(typeof brewExtract!=="function"||typeof brew2Smp!=="function")return null;
  var sm=brew2Smp(b),ex=brewExtract(sm.runs,LAB_BREW.SAMPLES[sm.ix0]);
  var I=0;try{I=brewReading(LAB_BREW.SAMPLES[sm.ix0],sm.th,sm.pol,sm.ana);}catch(e){}
  return {s:s,b:b,sm:sm,ex:ex,
    finished:!!s.finished,ix:b.ix||0,
    power:!!b.power,on:!!b.power,zeroed:!!sm.zeroed,pol:sm.pol,ana:sm.ana,th:sm.th,I:I,
    polOk:Math.abs(sm.pol-45)<=4,anaOk:Math.abs(sm.ana-90)<=4,
    nextTh:(typeof brewNextTh==="function")?brewNextTh(sm):null,
    runsN:sm.runs.length,counted:ex.gates.counted,span:ex.gates.span,
    below:ex.gates.below,above:ex.gates.above,
    doneN:b.samples.filter(function(s2){return brewExtract(s2.runs,LAB_BREW.SAMPLES[s2.ix0]).ok;}).length};
}
function gateName99(k){
  if(k==="zero")return G("بوابة صفر المنصة (الصفر غير معاير عند السقوط العمودي، فالزاوية المقروءة بلا مرجع)","the stage-zero gate (the zero is not calibrated at normal incidence, so the angle read has no reference)");
  if(k==="polarizer")return G("بوابة المستقطب (المستقطب ليس عند 45°، فمركبتا الحزمة الساقطة غير متساويتين)","the polariser gate (the polariser is not at 45 degrees, so the two parts of the incident beam are unequal)");
  if(k==="analyser")return G("بوابة المحلّل (المحلّل لا يقطع مركبة s، فانعكاسها الساطع يغطي تلاشي مركبة p)","the analyser gate (the analyser does not cross the s part, so its bright reflection covers the vanishing of the p part)");
  if(k==="range")return G("بوابة نافذة الزوايا (الزاوية خارج 40° إلى 72°، فلا تحصر الحد الأدنى)","the angle-window gate (the angle is outside 40 to 72 degrees, so it does not bracket the minimum)");
  if(k==="repeat")return G("بوابة تكرار الزاوية (الزاوية محسوبة من قبل، فلا تضيف نقطة جديدة للمنحنى)","the repeated-angle gate (the angle is already counted, so it adds no new point to the curve)");
  if(k==="full")return G("بوابة امتلاء الجدول (جدول هذه الكتلة ممتلئ)","the full-table gate (the table of this block is full)");
  return G("بوابة الحزمة المنعكسة (لا حزمة، فطاقة الليزر مطفأة)","the reflected-beam gate (no beam, for the laser power is off)");
}
function gateRemedy99(k){
  if(k==="zero")return G("العلاج إجرائي: اسحب طاولة الدوران أو شريط الفيرنيه حتى تقف زاوية السقوط عند صفر، ثم عاير الصفر من القائمة الجانبية، وبعدها سجّل من جديد.","The remedy is procedural: drag the rotation stage or the vernier strip until the incidence angle stands at zero, calibrate the zero from the side menu, then record again.");
  if(k==="polarizer")return G("العلاج إجرائي: اسحب قرص المستقطب بيدك حتى يقف عند 45° بالضبط، فتتساوى مركبتا s وp في الحزمة الساقطة، ثم سجّل من جديد.","The remedy is procedural: drag the polariser disc by hand until it stands at exactly 45 degrees, so the s and p parts of the incident beam are equal, then record again.");
  if(k==="analyser")return G("العلاج إجرائي: اسحب قرص المحلّل بيدك حتى يقف عند 90° قاطعًا مركبة s، فلا يقرأ العداد إلا مركبة p التي تتلاشى عند زاوية بروستر، ثم سجّل من جديد.","The remedy is procedural: drag the analyser disc by hand until it stands at 90 degrees, crossing the s part, so the meter reads the p part alone, the one that vanishes at the Brewster angle, then record again.");
  if(k==="range")return G("العلاج إجرائي: الزوايا المحسوبة بين 40° و72° حول الحد الأدنى. اسحب الطاولة إلى زاوية داخل النافذة وسجّل من جديد.","The remedy is procedural: counted angles lie between 40 and 72 degrees, around the minimum. Drag the stage to an angle inside the window and record again.");
  if(k==="repeat")return G("العلاج إجرائي: هذه الزاوية محسوبة من قبل. انتقل إلى زاوية أخرى على أحد جانبي الحد الأدنى، فحصر القاع بقراءات على جانبيه هو ما يحدد موضعه.","The remedy is procedural: this angle is already counted. Move to another angle on either side of the minimum, for bracketing the bottom with readings on both sides is what fixes its position.");
  if(k==="full")return G("العلاج إجرائي: احذف قياسًا من الجدول أو بدّل الكتلة من قائمة العينات في الدوك.","The remedy is procedural: delete a row from the table or switch blocks from the dock sample popover.");
  return G("العلاج إجرائي: شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية حتى تظهر الحزمة المنعكسة على ذراع الكاشف، ثم سجّل.","The remedy is procedural: switch the laser power on at the bench switches in the side menu until the reflected beam stands on the detector arm, then record.");
}
function steps99(sn){
  var ex=sn.ex,sm=sn.sm;
  var names=(typeof LANG!=="undefined"&&LANG==="en")?["Glass block A","Glass block B","Glass block C"]:["كتلة زجاج أ","كتلة زجاج ب","كتلة زجاج ج"];
  var steps=[];
  steps.push({id:"overview",txt:G(
    "الكتلة قيد القياس: "+names[sn.ix]+" بليزر أحمر معلن على لوحته 650 nm، الكتلة "+(sn.ix+1)+" من 3، ولكل كتلة قياساتها وزاويتها ومستقطبها ومحلّلها ومعايرة صفرها واستخراجها محفوظة كما تركتها، ومعامل انكسارها الحقيقي مخفي حتى الاستخراج، وإكمال أي كتلة واحدة يكفي. هدفك زاوية بروستر التي تتلاشى عندها مركبة p في الانعكاس، ومعامل الانكسار ظلها.",
    "The block in use: "+names[sn.ix]+" with the red laser stated 650 nm on its plate, block "+(sn.ix+1)+" of 3, and every block keeps its own preserved rows, angle, polariser, analyser, zero calibration and extraction exactly as you left them, its true refractive index hidden until the extraction, and completing any one block is enough. Your goal is the Brewster angle, where the p part vanishes in reflection, and the refractive index is its tangent.")});
  var stageTxt;
  if(!sn.power)stageTxt=G(
    "شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد حتى تظهر الحزمة المنعكسة على ذراع الكاشف، فمن غير حزمة لا قراءة والتسجيل مرفوض ويُسمّى سببه.",
    "Switch the laser power on at the bench switches in the side menu or at the supply rocker in the scene until the reflected beam stands on the detector arm, for with no beam there is no reading and recording is refused with its cause named.");
  else if(!sn.zeroed)stageTxt=G(
    "عاير صفر المنصة: اسحب طاولة الدوران أو شريط الفيرنيه المكبر حتى تقف زاوية السقوط عند صفر، سقوط عمودي تنعكس فيه الحزمة على نفسها، ثم ثبّت الصفر من القائمة الجانبية. من غير معايرة لا زاوية تُحسَب وكل قياس يُستبعد بسببه. الزاوية الآن "+sn.th.toFixed(1)+"°.",
    "Calibrate the stage zero: drag the rotation stage or the magnified vernier strip until the incidence angle stands at zero, normal incidence where the beam reflects back on itself, then set the zero from the side menu. Without calibration no angle counts and every row is excluded with its cause. The angle now stands at "+sn.th.toFixed(1)+" degrees.");
  else if(!sn.polOk)stageTxt=G(
    "اسحب قرص المستقطب بيدك حتى يقف عند 45°، وهو الآن عند "+Math.round(sn.pol)+"°، فتحمل الحزمة الساقطة مركبتي s وp متساويتين، فما يهبط على العداد هو تلاشي مركبة p وحده.",
    "Drag the polariser disc by hand until it stands at 45 degrees, it is now at "+Math.round(sn.pol)+", so the incident beam carries equal s and p parts, and what falls on the meter is the vanishing of the p part alone.");
  else if(!sn.anaOk)stageTxt=G(
    "اسحب قرص المحلّل بيدك حتى يقف عند 90°، وهو الآن عند "+Math.round(sn.ana)+"°، قاطعًا مركبة s التي تنعكس دائمًا، فلا يمرر إلا مركبة p التي تتلاشى عند زاوية بروستر ويهبط العداد إلى الصفر عندها.",
    "Drag the analyser disc by hand until it stands at 90 degrees, it is now at "+Math.round(sn.ana)+", crossing the s part, which always reflects, and passing the p part alone, which vanishes at the Brewster angle, so the meter falls to zero there.");
  else stageTxt=G(
    "الآن عند زاوية سقوط "+sn.th.toFixed(1)+"° وقراءة العداد "+sn.I.toFixed(1)+" قسم. اسحب الطاولة إلى كل زاوية من 44° إلى 70° وسجّل قراءة العداد عندها، ولاحظها تهبط نحو حد أدنى عميق ثم تصعد بعده."+(sn.nextTh!=null?" الزاوية المقترحة التالية "+sn.nextTh.toFixed(0)+"°.":" الزوايا المقترحة الأربع عشرة كلها محسوبة."),
    "You now stand at an incidence angle of "+sn.th.toFixed(1)+" degrees with the meter reading "+sn.I.toFixed(1)+" divisions. Drag the stage to each angle from 44 to 70 degrees and record the meter reading there, watching it fall toward a deep minimum and rise beyond it."+(sn.nextTh!=null?" The next suggested angle is "+sn.nextTh.toFixed(0)+" degrees.":" All fourteen suggested angles are counted."));
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej99?G(
    "آخر قياس رفضته "+gateName99(lastRej99.gate)+". "+gateRemedy99(lastRej99.gate),
    "Your last record was refused by "+gateName99(lastRej99.gate)+". "+gateRemedy99(lastRej99.gate))
    :G("لا قياس مرفوض أخيرًا. القياسات المستبعدة تظهر في الجدول وسببها مكتوب بجانبها باسمه: صفر غير معاير، أو مستقطب ليس عند 45°، أو محلّل لا يقطع مركبة s، أو زاوية خارج النافذة، أو زاوية مكررة.",
       "No recent refused record. Excluded rows appear in the table with their cause written beside them by name: an uncalibrated zero, a polariser not at 45 degrees, an analyser not crossing the s part, an angle outside the window, or a repeated angle.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "زوايا محسوبة "+sn.counted+" من 9، والمدى "+sn.span.toFixed(0)+"° من 18°، وعلى جانبي الحد الأدنى "+sn.below+" و"+sn.above+" من 3، وكتل مكتملة "+sn.doneN+" من 3."+(sn.nextTh!=null?" الزاوية المقترحة التالية "+sn.nextTh.toFixed(0)+"°.":""),
    "Counted angles "+sn.counted+" of 9, span "+sn.span.toFixed(0)+" of 18 degrees, either side of the minimum "+sn.below+" and "+sn.above+" of 3, and blocks complete "+sn.doneN+" of 3."+(sn.nextTh!=null?" The next suggested angle is "+sn.nextTh.toFixed(0)+" degrees.":""))});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل قياس بزاوية سقوطه وقراءة عداده وحالته، محسوبًا أو مستبعدًا وسببه بجانبه باسمه، واضغطة ثانية تقفله. وقياس لا تريده احذفه بزر الحذف بجانبه.",
    "Open the table with one tap from the tools rail: every row with its incidence angle, its meter reading and its status, counted or excluded with its cause beside it by name, a second tap closing it. A row you do not want is deleted with the delete button beside it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: زاوية بروستر من حد منحنى الشدة الأدنى "+ex.tb.toFixed(1)+"° ومعامل الانكسار ظلها "+ex.nExt.toFixed(3)+". افتح لوحة الرسم والاستخراج لترى النقاط والمنحنى الموافق وخطوات التعويض، ثم اضغط زر الإنهاء.",
    "The extraction is open: the Brewster angle from the minimum of the intensity curve is "+ex.tb.toFixed(1)+" degrees and the refractive index, its tangent, is "+ex.nExt.toFixed(3)+". Open the graph and extraction panel to see the points, the fitted curve and the substitution steps, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: نقاط الشدة I ضد زاوية السقوط θ مرسومة من قياساتك، ومنحنى فرينل الموافق يظهر مع النقاط الكافية وحدّه الأدنى زاوية بروستر، ومعامل الانكسار ظلها. يفتح الاستخراج بتسع زوايا محسوبة بمدى 18° وثلاث على كل جانب من الحد الأدنى.",
       "Open the graph and extraction panel: the points of the intensity I against the incidence angle theta are drawn from your rows, the fitted Fresnel curve appears with enough points and its minimum is the Brewster angle, and the refractive index is its tangent. The extraction opens with nine counted angles spanning 18 degrees, three on each side of the minimum.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت معامل انكسار الكتلة قيد القياس ويقارنه بالحقيقي المخفي ونسبة خطئه، وإكمال أي كتلة واحدة يكفي، ولك أن تكمل الكتلتين الأخريين من قائمة العينات في الدوك.",
    "The finish button in the graph and extraction panel fixes the refractive index of the block in use and compares it with the hidden true value and its percentage error, and completing any one block is enough, with the other two open to you from the dock sample popover.")});
  return steps;
}
function activeId99(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej99)return "reject";
  return "stage";
}
function sig99(sn){
  return [sn.ix,sn.power?1:0,sn.zeroed?1:0,Math.round(sn.pol),Math.round(sn.ana),sn.th.toFixed(1),
    sn.runsN,sn.counted,sn.span.toFixed(0),sn.below,sn.above,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq99].join("|");
}
function scheduleGuide99(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide99(false);});
}
function renderGuide99(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap99();if(!sn)return;
  var sg=sig99(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps99(sn),act=activeId99(sn),actIx=0;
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
  var rb=document.getElementById("fs99OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide99(dir){
  var sn=snap99();if(!sn)return;
  var steps=steps99(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide99(true);
}
function openGuide99(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide99(true);
}
function closeGuide99(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide99(true);
}
function toggleGuide99(){
  if(!gEls)return;
  if(gOpen)closeGuide99("rail");else openGuide99();
}
function openPanel99(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:990,button:0}));}catch(e){}
  });
}
function buildStrip99(centre,shell){
  var strip=document.createElement("div");strip.className="fs99g-strip";strip.id="fs99Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs99g-img";
  var main=document.createElement("div");main.className="fs99g-main";
  var head=document.createElement("div");head.className="fs99g-head";
  var title=document.createElement("b");title.className="fs99g-title";
  var count=document.createElement("span");count.className="fs99g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs99g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs99g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs99g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs99g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs99g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs99g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs99g-btn fs99g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs99g-scrim";
  scrim.addEventListener("click",function(){closeGuide99("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide99(-1);});
  next.addEventListener("click",function(){navGuide99(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide99(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel99();});
  close.addEventListener("click",function(){closeGuide99("button");});
}
function ensureGuide99(){
  var shell=document.querySelector("#expStage .fs99-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs99OrbiBtn");
  if(rb&&!rb.getAttribute("data-g99")){
    rb.setAttribute("data-g99","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide99();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs99-centre");
  if(centre&&!centre.querySelector("#fs99Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip99(centre,shell);
    renderGuide99(true);
  }
  var stEl=document.getElementById("brewState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide99();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted card's
   recorded state before and after a press of the bench's own
   record button. A press that added a counted row landed; a press
   that added an excluded row was refused by the gate named on the
   row itself (off a bright intensity, a miscount, the jaw on the mirror surface, crossed markers, or a repeat); a press that
   added nothing was refused before recording (no intensitys
   on the screen face, the card table is full). Row counts,
   causes and switch booleans only: no source
   separation or hidden value is read for
   display here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#brewRec"))return;
  var sn0=snap99();if(!sn0)return;
  var preN=sn0.runsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap99();if(!sn1)return;
    if(sn1.runsN>preN){
      var last=sn1.sm.runs[sn1.sm.runs.length-1];
      if(last&&last.counted){
        if(lastRej99){lastRej99=null;rejSeq99++;}
      }else if(last&&last.cause){
        lastRej99={gate:last.cause,t:Date.now()};
        rejSeq99++;
      }
    }
    else if(!sn1.finished){
      lastRej99={gate:!preOn?"nopattern":"full",t:Date.now()};
      rejSeq99++;
    }
    else if(lastRej99){lastRej99=null;rejSeq99++;}
    scheduleGuide99();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide99();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide99();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide99("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#brewRec"))scheduleGuide99();
});
try{ensureGuide99();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG99=applyLang;
    applyLang=function(l){
      var r=prevLangG99.apply(this,arguments);
      try{gSig="";ensureGuide99();renderGuide99(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
