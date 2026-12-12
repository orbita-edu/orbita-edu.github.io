
"use strict";
/* =====================================================================
   Exp 46 ONLY (Lab System V2, eleventh conversion): Orbi inside the
   lab. The compact Orbi entry in the workspace rail now opens a
   guidance strip instead of jumping straight to the chat panel. The
   strip shows ONE step at a time, and every step text is generated
   at render time from the live state of this bench alone (the
   bench's own pure helpers over session.bench): which grating
   cartridge is fitted, the bench power and warm-up states, the
   chosen target and the standing telescope angle (the learner's own
   standing reading, which the bench's own readout window states),
   how many of the four angles of the fitted cartridge are recorded
   and which targets are still missing, and the gate name of the
   last record press the bench refused (tracked by comparing the
   bench state before and after the press, never by reading a
   hidden value). Nothing here writes to the bench: opening,
   navigating and closing the strip only read state, so the bench
   snapshot is untouched by the strip (the only writes are the
   guidance usage events appended to session.guideLog, beside the
   bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only. It
   never reads or reveals a hidden value (the spacing or density of
   any cartridge, the wavelengths of the two unknown lines, or the
   true angle of any line), never says how far the standing
   telescope angle is from a line's true position, and never fills
   or suggests a reading; the only values it repeats are the ones
   the bench itself states openly (the fitted cartridge's tray
   label, the stated reference wavelength of 546.1 nm, the switch
   and warm-up states, the standing telescope angle the readout
   window shows, and the learner's own recorded angles and counts).
   The free-ask button opens the existing Orbi panel (the same
   shared conversation, whose bench-context answers read this same
   bench through the platform's live harvest), and guidance usage
   is logged on the session like other lab events. Only experiment
   46 is affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej46=null,rejSeq46=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess46(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===46&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess46();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
var KEYS46=["R1","R2","UA1","UA2","UB1","UB2"];
function recSig46(sm){return KEYS46.map(function(k){return sm.rec[k]==null?"-":sm.rec[k].ang+(sm.rec[k].counted?"":"x");}).join(",");}
function snap46(){
  var s=sess46();if(!s)return null;
  var b=s.bench;
  if(typeof spec2Extract!=="function")return null;
  var sm=b.samples[b.ix||0],ex=spec2Extract(b,sm);
  var cnt=KEYS46.filter(function(k){return sm.rec[k]&&sm.rec[k].counted;}).length;
  return {s:s,b:b,sm:sm,ex:ex,
    finished:!!s.finished,ix:b.ix||0,
    power:!!b.power,warm:!!b.warm,
    target:sm.target,ang:sm.ang,cnt:cnt,
    missing:KEYS46.filter(function(k){return !(sm.rec[k]&&sm.rec[k].counted);}),
    doneN:b.samples.filter(function(s2){return spec2Extract(b,s2).ok;}).length};
}
function targetName46(k){
  try{if(typeof specTargetName==="function")return specTargetName(k);}catch(e){}
  return k;
}
function gateName46(k){
  if(k==="power")return G("بوابة مصدر الجهد العالي (المصدر مطفأ: لا يتوهج المصباح ولا طيف ولا خطوط، فلا زاوية تُسجَّل)","the high-voltage supply gate (the supply is off: the lamp does not glow, there is no spectrum and no lines, so no angle is recorded)");
  if(k==="warm")return G("بوابة إحماء المصباح (الخطوط تومض أثناء الإحماء ومركزها غير ثابت بعد، فأي زاوية الآن ليست قراءة)","the lamp warm-up gate (the lines flicker during the warm-up and their centre is not steady yet, so any angle now is not a reading)");
  if(k==="align")return G("بوابة محاذاة الخط (التلسكوب خارج مركز خط الهدف بأكثر من 0.2°، فالزاوية المسجلة لا تقع على الخط نفسه ومستبعدة من ميل المعايرة)","the line alignment gate (the telescope stands more than 0.2 degrees off the centre of the target line, so the recorded angle does not fall on the line itself and is excluded from the calibration slope)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy46(k){
  if(k==="power")return G("العلاج إجرائي: شغّل مصدر الجهد العالي بضغط مفتاحه على بيت مصباح الزئبق في المشهد، وانتظر حتى يستقر التفريغ وتثبت الخطوط، ثم حاذِ خط هدفك على الشعيرة وسجّل.","The remedy is procedural: switch the high-voltage supply on by tapping its switch on the mercury lamp housing in the scene, wait until the discharge settles and the lines are steady, then align the line of your target on the crosshair and record.");
  if(k==="warm")return G("العلاج إجرائي: انتظر حتى ينتهي الإحماء القصير وتثبت الخطوط في منظر التلسكوب، ثم حاذِ خط هدفك على الشعيرة وسجّل زاويته.","The remedy is procedural: wait until the short warm-up ends and the lines are steady in the telescope view, then align the line of your target on the crosshair and record its angle.");
  if(k==="align")return G("العلاج إجرائي: اسحب التلسكوب ببطء حتى يجلس خط الهدف تمامًا على شعيرة التصويب في منظر التلسكوب، ثم سجّل من جديد فتحل الزاوية المحسوبة محل المستبعدة.","The remedy is procedural: drag the telescope slowly until the line of the target sits exactly on the crosshair in the telescope view, then record again and the counted angle replaces the excluded one.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم حاذِ وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then align and record afresh.");
}
function steps46(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "الخرطوشة قيد القياس الآن هي خرطوشة المحزز G"+(sn.ix+1)+" من 4 على قرص المبدّل، وتباعدها مخفي لا يُعلن حتى استخراجها، ولكل خرطوشة زواياها ورسمها واستخراجها المحفوظة وحدها. الخط الأخضر المرجعي معلن طوله الموجي 546.1 nm، والخطان المجهولان A وB من المصباح نفسه. هدف التجربة يتحقق بإكمال أي خرطوشة واحدة: زواياها الست محسوبة بها، والخرطوشة المعتمدة عند الإنهاء هي قيد القياس وقت الضغط على زر الإنهاء.",
    "The cartridge in use now is grating cartridge G"+(sn.ix+1)+" of 4, its spacing hidden and not stated until its extraction, and every cartridge keeps its own preserved angles, graph and extraction. The green reference line is stated at a wavelength of 546.1 nm, and the two unknown lines A and B are from the same lamp. The goal of the experiment is satisfied by completing any one cartridge: its six counted angles recorded with it, and the cartridge adopted at the finish is the one in use when you press the finish button.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: بيانات الخرطوشة G"+(sn.ix+1)+" كما تركتها، وزواياها المحسوبة "+sn.cnt+" من 6. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: the data of cartridge G"+(sn.ix+1)+" is as you left it, its counted angles "+sn.cnt+" of 6. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(!sn.power){
    steps.push({id:"stage",txt:G(
      "خطوة التشغيل: مصدر الجهد العالي مطفأ الآن، فالمصباح مظلم ولا طيف ولا خطوط والتسجيل مستحيل في هذه الحالة. اضغط مفتاح مصدر الجهد العالي على المجمّع في المشهد حتى يعمل، وانتظر انتهاء الإحماء القصير حتى يستقر التفريغ وتثبت الخطوط قبل أي تسجيل.",
      "The switching-on step: the high-voltage supply is off now, so the lamp is dark, there is no spectrum and no lines, and recording is impossible in this state. Tap the switch of the high-voltage supply on the mercury lamp housing in the scene until it is on, and wait out the short warm-up until the discharge settles and the lines are steady before any recording.")});
  }else if(sn.warm){
    steps.push({id:"stage",txt:G(
      "خطوة الإحماء: المصباح يُشعِل تفريغه الآن والخطوط تومض في منظر التلسكوب ومركزها غير ثابت بعد، والتسجيل مرفوض في هذه الحالة. انتظر حتى يستقر التفريغ وتثبت الخطوط، ثم اختر هدفك وحاذِ خطه وسجّل.",
      "The warm-up step: the lamp is striking its discharge now and the lines flicker in the telescope view and their centre is not steady yet, and recording is refused in this state. Wait until the discharge settles and the lines are steady, then choose your target, align its line and record.")});
  }else if(!ex.ok){
    var nextK=sn.missing[0];
    steps.push({id:"stage",txt:G(
      "خطوة القياس: التفريغ مستقر والخطوط ثابتة، والهدف المختار الآن في القائمة الجانبية هو «"+targetName46(sn.target)+"»، وزاوية التلسكوب الواقفة التي تعرضها نافذة القراءة هي "+sn.ang.toFixed(1)+"°. اسحب التلسكوب بيدك حول محور الدائرة المدرجة وراقب الخطوط تنزلق في منظر التلسكوب حتى يجلس خط الهدف تمامًا على شعيرة التصويب، ثم اضغط زر تسجيل زاوية هذا الخط فتُسجَّل الزاوية الواقفة نفسها. الهدف التالي الناقص في ترتيب العمل هو «"+targetName46(nextK)+"»، وزوايا هذه الخرطوشة المحسوبة الآن "+sn.cnt+" من 6.",
      "The measuring step: the discharge is settled and the lines are steady, the target chosen now in the side menu is “"+targetName46(sn.target)+"”, and the standing telescope angle the readout window shows is "+sn.ang.toFixed(1)+"°. Drag the telescope by hand around the pivot of the graduated circle, watching the lines slide through the telescope view, until the line of the target sits exactly on the crosshair, then press the record the angle of this line button, and the standing angle itself is recorded. The next missing target in the working order is “"+targetName46(nextK)+"”, and the counted angles of this cartridge now number "+sn.cnt+" of 6.")});
  }else{
    steps.push({id:"stage",txt:G(
      "بيانات هذه الخرطوشة مكتملة: زواياها الست محسوبة من قياساتك، فاستخراجها مفتوح في لوحة الرسم والاستخراج. ولو أردت إعادة تسجيل أي خط، اختر هدفه من القائمة الجانبية وحاذِ خطه على الشعيرة واضغط زر التسجيل من جديد فيحل محل زاويته القديمة.",
      "The data of this cartridge is complete: its six counted angles are recorded from your measurements, so its extraction is open in the graph and extraction panel. If you want to re-record any line, choose its target in the side menu, align its line on the crosshair and press the record button again, and it replaces its old angle.")});
  }
  if(lastRej46){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل لم تدخل جدول هذه الخرطوشة، والسبب هو سبب البوابة نفسها: "+gateName46(lastRej46.gate)+". "+gateRemedy46(lastRej46.gate),
      "The last record press did not enter the table of this cartridge, and the reason is the gate's own: "+gateName46(lastRej46.gate)+". "+gateRemedy46(lastRej46.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّم الخرطوشة G"+(sn.ix+1)+": زواياها المحسوبة "+sn.cnt+" من 6، واستخراجها "+(ex.ok?"مفتوح من زواياك":"مقفول حتى تكتمل الزوايا الست المحسوبة")+". والخراطيش المكتملة الآن: "+sn.doneN+" من 4، ويكفي أي واحدة منها لهدف التجربة.",
    "Progress of cartridge G"+(sn.ix+1)+": its counted angles are "+sn.cnt+" of 6, and its extraction is "+(ex.ok?"open from your angles":"locked until the six counted angles are complete")+". And the cartridges complete now: "+sn.doneN+" of 4, and any one of them is enough for the goal of the experiment.")});
  if(sn.cnt>=1){
    steps.push({id:"table",txt:G(
      "عندك "+sn.cnt+" من زوايا هذه الخرطوشة في الجدول: افتح لوحة «الجدول» من شريط الأدوات وراجع كل خط ورتبته وزاويتك المسجلة له، وأعد تسجيل أي خط تبدو زاويته في غير موضعها باختيار هدفه ومحاذاته والضغط على زر التسجيل من جديد، أو امسح زوايا الخرطوشة كلها من الجدول وابدأ من جديد.",
      "You have "+sn.cnt+" of the angles of this cartridge in the table: open the Table panel from the tools rail and review every line, its order and your recorded angle for it, and re-record any line whose angle looks out of place by choosing its target, aligning it and pressing the record button again, or clear all the angles of the cartridge from the table and start afresh.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع زوايا الخرطوشة قيد القياس: ستجد فيها كل خط سجّلته برتبته وزاويتك له، وزرًا لمسح زوايا الخرطوشة كلها والبدء من جديد.",
      "The Table panel in the tools rail gathers the angles of the cartridge in use: there you will find every line you recorded with its order and your angle for it, and a button to clear all the angles of the cartridge and start afresh.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذه الخرطوشة مفتوح من زواياك: افتح لوحة «الرسم» واقرأ رسم جا θ ضد m لقراءتي المعايرة وميله وتباعدك المعايَر منه مقابل التباعد المقبول لهذه الخرطوشة، ثم طولي موجتيك للخطين المجهولين من ميليهما في تباعدك المعايَر مقابل المقبولين ونسب الأخطاء.",
    "The extraction of this cartridge is open from your angles: open the Graph panel and read the graph of sin theta against m for the two calibration readings, its slope and your calibrated spacing from it against the accepted spacing of this cartridge, then your two wavelengths for the unknown lines from their slopes times your calibrated spacing against the accepted wavelengths and the percentage errors.")
    :G(
    "استخراج هذه الخرطوشة مقفول حتى تكتمل زواياها الست المحسوبة، والمعايرة تحتاج رتبتي المرجعي معًا: ميل رسم جا θ ضد m هو λ المرجعي على d، ومنه تباعدك المعايَر الذي تُبنى عليه أطوال المجهولين من ميليهما، وكل ذلك يُحسَب من زواياك أنت داخل لوحة الرسم والاستخراج عندما يفتح.",
    "The extraction of this cartridge is locked until its six counted angles are complete, and the calibration needs both orders of the reference together: the slope of the graph of sin theta against m is lambdaRef over d, and from it comes your calibrated spacing, on which the wavelengths of the unknowns are built from their slopes, and all of it is computed from your own angles inside the graph and extraction panel when it opens.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذه الخرطوشة مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، وتذكّر أن المعتمد هو الخرطوشة المركّبة وقت الضغط، فلو أردت اعتماد خرطوشة أخرى ركّبها أولًا.",
    "This cartridge is complete: open the Graph panel and press the Finish the experiment and save my result button there, remembering that what is adopted is the cartridge fitted when you press it, so if you want another cartridge adopted, fit it first.")
    :G(
    "زر الإنهاء يظهر داخل استخراج الخرطوشة حين تكتمل زواياها الست المحسوبة، فركّب الخرطوشة المكتملة التي تريد اعتماد نتيجتها واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of a cartridge when its six counted angles are complete, so fit the completed cartridge whose result you want adopted and press it from the graph and extraction panel.")});
  return steps;
}
function activeId46(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej46)return "reject";
  return "stage";
}
function sig46(sn){
  return [sn.ix,sn.power?1:0,sn.warm?1:0,sn.target,sn.cnt,sn.missing.join(""),
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq46].join("|");
}
function scheduleGuide46(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide46(false);});
}
function renderGuide46(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap46();if(!sn)return;
  var sg=sig46(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps46(sn),act=activeId46(sn),actIx=0;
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
  var rb=document.getElementById("fs46OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide46(dir){
  var sn=snap46();if(!sn)return;
  var steps=steps46(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide46(true);
}
function openGuide46(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide46(true);
}
function closeGuide46(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide46(true);
}
function toggleGuide46(){
  if(!gEls)return;
  if(gOpen)closeGuide46("rail");else openGuide46();
}
function openPanel46(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:948,button:0}));}catch(e){}
  });
}
function buildStrip46(centre,shell){
  var strip=document.createElement("div");strip.className="fs46g-strip";strip.id="fs46Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs46g-img";
  var main=document.createElement("div");main.className="fs46g-main";
  var head=document.createElement("div");head.className="fs46g-head";
  var title=document.createElement("b");title.className="fs46g-title";
  var count=document.createElement("span");count.className="fs46g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs46g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs46g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs46g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs46g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs46g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs46g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs46g-btn fs46g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs46g-scrim";
  scrim.addEventListener("click",function(){closeGuide46("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide46(-1);});
  next.addEventListener("click",function(){navGuide46(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide46(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel46();});
  close.addEventListener("click",function(){closeGuide46("button");});
}
function ensureGuide46(){
  var shell=document.querySelector("#expStage .fs46-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs46OrbiBtn");
  if(rb&&!rb.getAttribute("data-g46")){
    rb.setAttribute("data-g46","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide46();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs46-centre");
  if(centre&&!centre.querySelector("#fs46Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip46(centre,shell);
    renderGuide46(true);
  }
  var stEl=document.getElementById("specState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide46();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted cartridge's
   recorded angles before and after a press of the bench's own
   record button. A press that changed the recorded angles landed;
   a press that changed nothing while the session is unfinished was
   refused before recording, and the gate is named from the bench
   state at the press itself (the high-voltage supply off, or the
   lamp still warming up). A press that re-records the standing
   angle over the identical stored angle changes nothing and is a
   landed re-record, not a refusal, so it clears any old rejection.
   Switch booleans and the learner's own recorded angles only: no
   spacing, density, unknown wavelength or true line angle is read
   for display here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#specRec"))return;
  var sn0=snap46();if(!sn0)return;
  var preSig=recSig46(sn0.sm),prePower=sn0.power,preWarm=sn0.warm;
  setTimeout(function(){
    var sn1=snap46();if(!sn1)return;
    if(recSig46(sn1.sm)!==preSig){
      var tgtRow=sn1.sm.rec[sn1.sm.target];
      if(tgtRow&&!tgtRow.counted){lastRej46={gate:"align",t:Date.now()};rejSeq46++;}
      else if(lastRej46){lastRej46=null;rejSeq46++;}
    }
    else if(!sn1.finished){
      if(!prePower){lastRej46={gate:"power",t:Date.now()};rejSeq46++;}
      else if(preWarm){lastRej46={gate:"warm",t:Date.now()};rejSeq46++;}
      else if(lastRej46){lastRej46=null;rejSeq46++;}
    }
    else if(lastRej46){lastRej46=null;rejSeq46++;}
    scheduleGuide46();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide46();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide46();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide46("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#specRec"))scheduleGuide46();
});
try{ensureGuide46();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG46=applyLang;
    applyLang=function(l){
      var r=prevLangG46.apply(this,arguments);
      try{gSig="";ensureGuide46();renderGuide46(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
