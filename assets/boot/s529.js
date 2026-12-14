
"use strict";
/* =====================================================================
   Exp 100 ONLY (Lab System V2, optics expansion): Orbi
   procedure guidance inside the spectrograph workspace,
   mirroring the Exp 92 and 94 guides. It reads the bench
   state (stage, state (counted distances, screen station, height stage, last rejected
   record and its gate cause) and speaks the current step,
   the gate that refused the last record with its remedy,
   and the way to the table, graph and finish. No hidden
   source separation or true value is read for display.
   Only experiment 100 is affected; every other bench keeps
   its own guidance.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej100=null,rejSeq100=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess100(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===100&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess100();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap100(){
  var s=sess100();if(!s)return null;
  var b=s.bench;
  if(typeof spec100Extract!=="function"||typeof spec100Smp!=="function")return null;
  var sm=spec100Smp(b),ex=spec100Extract(sm.runs,LAB_SPEC100.SAMPLES[sm.ix0]);
  return {s:s,b:b,sm:sm,ex:ex,
    finished:!!s.finished,ix:b.ix||0,
    power:!!b.power,on:!!b.power,zeroed:!!sm.zeroed,slit:sm.slit,lamp:sm.lamp,th:sm.th,
    slitOk:sm.slit<=0.12,
    runsN:sm.runs.length,counted:ex.gates.counted,cal:ex.gates.cal,unk:ex.gates.unk,
    doneN:b.samples.filter(function(s2){return spec100Extract(s2.runs,LAB_SPEC100.SAMPLES[s2.ix0]).ok;}).length};
}
function gateName100(k){
  if(k==="zero")return G("بوابة صفر التلسكوب (الصفر غير معاير على الحزمة المباشرة، فالزاوية المقروءة بلا مرجع)","the telescope-zero gate (the zero is not set on the direct beam, so the angle read has no reference)");
  if(k==="slit")return G("بوابة الشق الواسع (الشق أوسع من 0.12 mm، فالخط ضبابي وتوسيطه غير جدير بالثقة)","the wide-slit gate (the slit is wider than 0.12 mm, so the line is blurred and centring it is not trustworthy)");
  if(k==="nocal")return G("بوابة المعايرة أولًا (خط مجهول قبل إكمال معايرة الزئبق، فلا منحنى يُقرأ منه)","the calibration-first gate (an unknown line before the mercury calibration is complete, so no curve exists to read from)");
  if(k==="range")return G("بوابة نافذة الرتبة الأولى (الزاوية خارج 12° إلى 26°)","the first-order window gate (the angle is outside 12 to 26 degrees)");
  if(k==="offcentre")return G("بوابة التوسيط على الصليب (لا خط موسّط على صليب العدسة العينية عند هذه الزاوية)","the crosshair-centring gate (no line stands centred on the eyepiece crosshair at this angle)");
  if(k==="repeat")return G("بوابة تكرار الخط (الخط محسوب من قبل، فلا يضيف نقطة جديدة)","the repeated-line gate (the line is already counted, so it adds no new point)");
  if(k==="full")return G("بوابة امتلاء الجدول (جدول هذا المصباح ممتلئ)","the full-table gate (the table of this lamp is full)");
  return G("بوابة خطوط الطيف (لا خطوط، فطاقة المصباح مطفأة)","the spectral-lines gate (no lines, for the lamp power is off)");
}
function gateRemedy100(k){
  if(k==="zero")return G("العلاج إجرائي: اسحب ذراع التلسكوب أو شريط الفيرنيه حتى تقف الزاوية عند صفر على الحزمة المباشرة، ثم عاير الصفر من القائمة الجانبية، وبعدها سجّل من جديد.","The remedy is procedural: drag the telescope arm or the vernier strip until the angle stands at zero on the direct beam, set the zero from the side menu, then record again.");
  if(k==="slit")return G("العلاج إجرائي: أدر برغي الشق بيدك حتى يضيق الشق إلى 0.12 mm أو أقل فتحدّ الخطوط في العدسة العينية، ثم سجّل من جديد.","The remedy is procedural: turn the slit screw by hand until the slit narrows to 0.12 mm or less and the lines sharpen in the eyepiece, then record again.");
  if(k==="nocal")return G("العلاج إجرائي: بدّل إلى مصباح الزئبق من القائمة الجانبية وسجّل أربعة من خطوطه المعلنة على الأقل، ثم عد إلى المصباح المجهول.","The remedy is procedural: switch to the mercury lamp in the side menu and record at least four of its stated lines, then return to the mystery lamp.");
  if(k==="range")return G("العلاج إجرائي: خطوط الرتبة الأولى بين 12° و26°. اسحب الذراع إلى خط داخل النافذة وسجّل من جديد.","The remedy is procedural: first-order lines lie between 12 and 26 degrees. Drag the arm to a line inside the window and record again.");
  if(k==="offcentre")return G("العلاج إجرائي: أدر ذراع التلسكوب ببطء حتى يقف خط طيفي على صليب العدسة العينية تمامًا، ثم سجّل.","The remedy is procedural: swing the telescope arm slowly until a spectral line stands exactly on the eyepiece crosshair, then record.");
  if(k==="repeat")return G("العلاج إجرائي: هذا الخط محسوب من قبل. انتقل إلى خط آخر لم يُحسب بعد.","The remedy is procedural: this line is already counted. Move to another line not counted yet.");
  if(k==="full")return G("العلاج إجرائي: احذف قياسًا من الجدول أو بدّل المصباح من قائمة العينات في الدوك.","The remedy is procedural: delete a row from the table or switch lamps from the dock sample popover.");
  return G("العلاج إجرائي: شغّل طاقة المصباح من مفاتيح المنصة في القائمة الجانبية حتى تظهر خطوط الطيف في العدسة العينية، ثم سجّل.","The remedy is procedural: switch the lamp power on at the bench switches in the side menu until the spectral lines stand in the eyepiece, then record.");
}
function steps100(sn){
  var ex=sn.ex,sm=sn.sm;
  var names=(typeof LANG!=="undefined"&&LANG==="en")?["Mystery lamp A","Mystery lamp B","Mystery lamp C"]:["مصباح مجهول أ","مصباح مجهول ب","مصباح مجهول ج"];
  var steps=[];
  steps.push({id:"overview",txt:G(
    "المصباح قيد القياس: "+names[sn.ix]+" بمحزوز معلن على لوحته 600 خط/مم، المصباح "+(sn.ix+1)+" من 3، ولكل مصباح قياساته وزاويته وشقه ومعايرة صفره ومصباحه المركّب واستخراجه محفوظة كما تركتها، وعنصره الحقيقي مخفي حتى الاستخراج، وإكمال أي مصباح واحد يكفي. هدفك معايرة المطياف بخطوط الزئبق المعلنة ثم قياس خطوط المجهول وقراءة أطوالها الموجية من منحنى المعايرة وتعريف العنصر.",
    "The lamp in use: "+names[sn.ix]+" with the grating stated 600 lines/mm on its plate, lamp "+(sn.ix+1)+" of 3, and every lamp keeps its own preserved rows, angle, slit, zero calibration, fitted lamp and extraction exactly as you left them, its true element hidden until the extraction, and completing any one lamp is enough. Your goal is to calibrate the spectrograph with the stated mercury lines, then measure the unknown lines, read their wavelengths off the calibration curve, and identify the element.")});
  var stageTxt;
  if(!sn.power)stageTxt=G(
    "شغّل طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد حتى تظهر خطوط الطيف في العدسة العينية، فمن غير خطوط لا قياس والتسجيل مرفوض ويُسمّى سببه.",
    "Switch the lamp power on at the bench switches in the side menu or at the supply rocker in the scene until the spectral lines stand in the eyepiece, for with no lines there is nothing to measure and recording is refused with its cause named.");
  else if(!sn.zeroed)stageTxt=G(
    "عاير صفر التلسكوب: اسحب ذراع التلسكوب أو شريط الفيرنيه المكبر حتى تقف الزاوية عند صفر على الحزمة المباشرة غير المنحرفة، ثم ثبّت الصفر من القائمة الجانبية. من غير معايرة لا زاوية تُحسَب وكل قياس يُستبعد بسببه. الزاوية الآن "+sn.th.toFixed(2)+"°.",
    "Set the telescope zero: drag the telescope arm or the magnified vernier strip until the angle stands at zero on the direct, undeviated beam, then set the zero from the side menu. Without calibration no angle counts and every row is excluded with its cause. The angle now stands at "+sn.th.toFixed(2)+" degrees.");
  else if(!sn.slitOk)stageTxt=G(
    "أدر برغي الشق بيدك حتى يضيق الشق إلى 0.12 mm أو أقل، وهو الآن عند "+sn.slit.toFixed(2)+" mm، فتحدّ الخطوط في العدسة العينية ويمكن توسيطها على الصليب بدقة.",
    "Turn the slit screw by hand until the slit narrows to 0.12 mm or less, it is now at "+sn.slit.toFixed(2)+" mm, so the lines sharpen in the eyepiece and can be centred on the crosshair precisely.");
  else if(sn.cal<4)stageTxt=G(
    "مرحلة المعايرة بمصباح الزئبق: خطوط محسوبة "+sn.cal+" من 4 لازمة من 5 خطوط معلنة. اسحب ذراع التلسكوب حتى يقف كل خط زئبق معلن الطول الموجي على صليب العدسة العينية، واقرأ الفيرنيه لأقرب 0.05° وسجّل، حتى أربعة خطوط محسوبة على الأقل."+(sn.lamp!=="hg"?" المصباح المركّب الآن هو المجهول، فبدّل إلى الزئبق من القائمة الجانبية أولًا.":""),
    "The calibration stage with the mercury lamp: counted lines "+sn.cal+" of the 4 needed of 5 stated lines. Drag the telescope arm until each mercury line of stated wavelength stands on the eyepiece crosshair, read the vernier to the nearest 0.05 degree and record, to at least four counted lines."+(sn.lamp!=="hg"?" The mystery lamp is fitted now, so switch to mercury in the side menu first.":""));
  else stageTxt=G(
    "المعايرة جاهزة، مرحلة المصباح المجهول: خطوط محسوبة "+sn.unk+". بدّل إلى المصباح المجهول من القائمة الجانبية إن لم يكن مركّبًا، ووسّط كل خط من خطوطه على الصليب وسجّل زاويته، حتى ثلاثة خطوط محسوبة على الأقل، فتقرأ أطوالها الموجية من منحنى معايرتك.",
    "The calibration is ready, the mystery lamp stage: counted lines "+sn.unk+". Switch to the mystery lamp in the side menu if it is not fitted, centre each of its lines on the crosshair and record its angle, to at least three counted lines, so their wavelengths are read off your calibration curve.");
  steps.push({id:"stage",txt:stageTxt});
  var rejTxt=lastRej100?G(
    "آخر قياس رفضته "+gateName100(lastRej100.gate)+". "+gateRemedy100(lastRej100.gate),
    "Your last record was refused by "+gateName100(lastRej100.gate)+". "+gateRemedy100(lastRej100.gate))
    :G("لا قياس مرفوض أخيرًا. القياسات المستبعدة تظهر في الجدول وسببها مكتوب بجانبها باسمه: صفر غير معاير، أو شق واسع، أو مجهول قبل المعايرة، أو زاوية خارج النافذة، أو لا خط على الصليب، أو خط مكرر.",
       "No recent refused record. Excluded rows appear in the table with their cause written beside them by name: an uncalibrated zero, a wide slit, an unknown before calibration, an angle outside the window, no line on the crosshair, or a repeated line.");
  steps.push({id:"reject",txt:rejTxt});
  steps.push({id:"progress",txt:G(
    "خطوط معايرة محسوبة "+sn.cal+" من 4، وخطوط مجهولة محسوبة "+sn.unk+" من 3، ومصابيح مكتملة "+sn.doneN+" من 3.",
    "Counted calibration lines "+sn.cal+" of 4, counted unknown lines "+sn.unk+" of 3, and lamps complete "+sn.doneN+" of 3.")});
  steps.push({id:"table",txt:G(
    "افتح الجدول بضغطة من شريط الأدوات: كل قياس بمصباحه وخطه وزاوية حيوده وجيبها وحالته، محسوبًا أو مستبعدًا وسببه بجانبه باسمه، واضغطة ثانية تقفله. وقياس لا تريده احذفه بزر الحذف بجانبه.",
    "Open the table with one tap from the tools rail: every row with its lamp, its line, its diffraction angle and sine and its status, counted or excluded with its cause beside it by name, a second tap closing it. A row you do not want is deleted with the delete button beside it.")});
  steps.push({id:"extract",txt:ex.ok?G(
    "الاستخراج مفتوح: تباعد المحزوز من معايرتك "+ex.dExt.toFixed(1)+" nm والأطوال الموجية المجهولة مقروءة من المنحنى. افتح لوحة الرسم والاستخراج لترى نقاط المعايرة والخط والخطوط المسقطة وخطوات التعويض وتعريف العنصر، ثم اضغط زر الإنهاء.",
    "The extraction is open: the grating spacing from your calibration is "+ex.dExt.toFixed(1)+" nm and the unknown wavelengths are read off the curve. Open the graph and extraction panel to see the calibration points, the line, the projected lines, the substitution steps and the element identification, then press the finish button.")
    :G("افتح لوحة الرسم والاستخراج: منحنى المعايرة sin θ ضد λ من نقاط الزئبق مرسوم من قياساتك، والخطوط المجهولة تُسقط عليه عند اكتمالها. يفتح الاستخراج بأربعة خطوط معايرة محسوبة وثلاثة خطوط مجهولة محسوبة.",
       "Open the graph and extraction panel: the calibration curve sin theta against lambda from the mercury points is drawn from your rows, and the unknown lines project onto it when complete. The extraction opens with four counted calibration lines and three counted unknown lines.")});
  steps.push({id:"finish",txt:G(
    "زر الإنهاء في لوحة الرسم والاستخراج يثبّت الأطوال الموجية المستخرجة وتعريف عنصر المصباح قيد القياس ويقارنها بالحقيقية المخفية ونسبة خطئها، وإكمال أي مصباح واحد يكفي، ولك أن تكمل المصباحين الآخرين من قائمة العينات في الدوك.",
    "The finish button in the graph and extraction panel fixes the extracted wavelengths and the element identification of the lamp in use and compares them with the hidden true values and their percentage error, and completing any one lamp is enough, with the other two open to you from the dock sample popover.")});
  return steps;
}
function activeId100(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej100)return "reject";
  return "stage";
}
function sig100(sn){
  return [sn.ix,sn.power?1:0,sn.zeroed?1:0,sn.slit,sn.lamp,sn.th.toFixed(2),
    sn.runsN,sn.counted,sn.cal,sn.unk,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq100].join("|");
}
function scheduleGuide100(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide100(false);});
}
function renderGuide100(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap100();if(!sn)return;
  var sg=sig100(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps100(sn),act=activeId100(sn),actIx=0;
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
  var rb=document.getElementById("fs100OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide100(dir){
  var sn=snap100();if(!sn)return;
  var steps=steps100(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide100(true);
}
function openGuide100(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide100(true);
}
function closeGuide100(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide100(true);
}
function toggleGuide100(){
  if(!gEls)return;
  if(gOpen)closeGuide100("rail");else openGuide100();
}
function openPanel100(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:990,button:0}));}catch(e){}
  });
}
function buildStrip100(centre,shell){
  var strip=document.createElement("div");strip.className="fs100g-strip";strip.id="fs100Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs100g-img";
  var main=document.createElement("div");main.className="fs100g-main";
  var head=document.createElement("div");head.className="fs100g-head";
  var title=document.createElement("b");title.className="fs100g-title";
  var count=document.createElement("span");count.className="fs100g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs100g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs100g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs100g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs100g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs100g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs100g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs100g-btn fs100g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs100g-scrim";
  scrim.addEventListener("click",function(){closeGuide100("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide100(-1);});
  next.addEventListener("click",function(){navGuide100(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide100(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel100();});
  close.addEventListener("click",function(){closeGuide100("button");});
}
function ensureGuide100(){
  var shell=document.querySelector("#expStage .fs100-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs100OrbiBtn");
  if(rb&&!rb.getAttribute("data-g100")){
    rb.setAttribute("data-g100","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide100();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs100-centre");
  if(centre&&!centre.querySelector("#fs100Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip100(centre,shell);
    renderGuide100(true);
  }
  var stEl=document.getElementById("spec100State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide100();});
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
  if(!t||!t.closest||!t.closest("#spec100Rec"))return;
  var sn0=snap100();if(!sn0)return;
  var preN=sn0.runsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap100();if(!sn1)return;
    if(sn1.runsN>preN){
      var last=sn1.sm.runs[sn1.sm.runs.length-1];
      if(last&&last.counted){
        if(lastRej100){lastRej100=null;rejSeq100++;}
      }else if(last&&last.cause){
        lastRej100={gate:last.cause,t:Date.now()};
        rejSeq100++;
      }
    }
    else if(!sn1.finished){
      lastRej100={gate:!preOn?"nopattern":"full",t:Date.now()};
      rejSeq100++;
    }
    else if(lastRej100){lastRej100=null;rejSeq100++;}
    scheduleGuide100();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide100();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide100();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide100("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#spec100Rec"))scheduleGuide100();
});
try{ensureGuide100();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG100=applyLang;
    applyLang=function(l){
      var r=prevLangG100.apply(this,arguments);
      try{gSig="";ensureGuide100();renderGuide100(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
