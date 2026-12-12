
"use strict";
/* =====================================================================
   Exp 37 ONLY (Lab System V2, thirty-eighth conversion): Orbi
   guidance strip inside the fullscreen workspace. Additive and
   confined to experiment 37, like the other fs37 blocks: the
   workspace Orbi entry opens a step-by-step guidance strip that
   reads the live bench state (through the module's calc,
   extract and gateKey views) and always lands on the step the
   learner is actually on: switching the high-voltage supply
   on, waiting out the warm-up, aligning the target line and
   recording its angle until all three lines are recorded, the
   extraction, and finishing. It also remembers the last refused
   record press: the gate name of the last press the bench
   refused (predicted from the bench state at the press itself,
   by the module's own gate mirror, and confirmed by the
   recorded state not changing). Nothing here writes to the
   bench: opening, navigating and closing the strip only read
   state, so the bench snapshot is untouched by the strip (the
   only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its grating density and spacing and its instrument grids
   openly, so the strip may repeat those and the learner's own
   recorded angles, wavelengths and computed extraction; it
   never states the accepted wavelengths, the accepted Rydberg
   constant, or the angle at which any line stands, so it can
   never say how close the telescope is to a line. The free-ask
   button opens the existing Orbi panel (the same shared
   conversation, whose bench-context answers read this same
   bench through the platform's live harvest), and guidance
   usage is logged on the session like other lab events. Only
   experiment 37 is affected; every other bench keeps its
   existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej37=null,rejSeq37=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess37(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===37&&s.bench&&s.bench.rec)?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess37();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf37(b){
  try{
    if(window.ORB_LAB_37&&typeof window.ORB_LAB_37.extract==="function")return window.ORB_LAB_37.extract(b);
  }catch(e){}
  return {ok:false};
}
function calcOf37(b){
  try{
    if(window.ORB_LAB_37&&typeof window.ORB_LAB_37.calc==="function")return window.ORB_LAB_37.calc(b);
  }catch(e){}
  return null;
}
function gateOf37(s){
  try{
    if(window.ORB_LAB_37&&typeof window.ORB_LAB_37.gateKey==="function")return window.ORB_LAB_37.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig37(s){
  try{return JSON.stringify({rec:s.bench.rec});}catch(e){return "";}
}
function snap37(){
  var s=sess37();if(!s)return null;
  var c=calcOf37(s.bench);if(!c)return null;
  var ex=exOf37(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,done:c.done,ok:!!c.ok};
}
function gateName37(k){
  if(k==="powerOff")return G("بوابة الطاقة أولًا (التسجيل مرفوض ومصدر الجهد العالي مطفأ: الأنبوبة مظلمة ولا طيف ولا خط يُحاذى، فلا زاوية تُسجَّل حتى تشغّل المصدر بضغط جسمه في المشهد ويستقر التفريغ)","the power first gate (recording is refused while the high-voltage supply is off: the tube is dark, there is no spectrum and no line to align, so no angle is recorded until you switch the supply on by tapping its body in the scene and the discharge settles)");
  if(k==="warmingUp")return G("بوابة إحماء الأنبوبة (التسجيل مرفوض والأنبوبة ما زالت تُشعِل تفريغها: الخطوط تومض ومركزها غير ثابت بعد، فأي زاوية الآن ليست قراءة حتى تستقر الخطوط وتقرأ لوحة المصدر «جاهز»)","the tube warm-up gate (recording is refused while the tube is still striking its discharge: the lines flicker and their centre is not steady yet, so any angle now is not a reading until the lines settle and the supply panel reads ready)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy37(k){
  if(k==="powerOff")return G("العلاج إجرائي: اضغط جسم مصدر الجهد العالي في المشهد لتشغيله، وانتظر انتهاء الإحماء حتى تستقر الخطوط، ثم حاذِ الخط الهدف على الشعيرة وسجّل زاويته.","The remedy is procedural: tap the body of the high-voltage supply in the scene to switch it on, wait out the warm-up until the lines settle, then align the target line on the crosshair and record its angle.");
  if(k==="warmingUp")return G("العلاج إجرائي: انتظر ثواني الإحماء حتى تثبت الخطوط وتقرأ لوحة المصدر «جاهز»، ثم حاذِ الخط الهدف على الشعيرة بسحب ذراع التلسكوب وضبط الفيرنير وسجّل.","The remedy is procedural: wait out the seconds of warm-up until the lines hold steady and the supply panel reads ready, then align the target line on the crosshair by dragging the telescope arm and refining with the vernier, and record.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم سجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then record afresh.");
}
function steps37(sn){
  var steps=[];
  var c=sn.c;
  var en=(typeof LANG!=="undefined"&&LANG==="en");
  var miss=c.per.filter(function(x){return x.rec==null;}).map(function(x){return en?x.en:x.ar;});
  steps.push({id:"overview",txt:G(
    "هذه منصة نموذج بور والأطياف الخطية: مصدر جهد عالٍ يغذّي أنبوبة تفريغ هيدروجين ومجمّعًا بشق، ومحزز حيود معلن الكثافة "+c.N+" خطًا في المليمتر على طاولته، وتلسكوب تسحب ذراعه حول تدريج درجات ومنظر تلسكوب بشعيرة كهرمانية ونافذة قراءة أصغر تدريج فيها 0.1° ووسادتا خطوة فيرنير. تحاذي خطوط بالمر المرئية الثلاثة واحدًا واحدًا على الشعيرة في الرتبة الأولى وتسجّل زاوية كل خط، والاستخراج متوسط ثابت ريدبرغ المبني من أطوالك الموجية الثلاثة بصيغة بالمر.",
    "This is the Bohr model and line spectra bench: a high-voltage supply feeding a hydrogen discharge tube and a collimator with a slit; a diffraction grating of stated density "+c.N+" lines per millimetre on its table; and a telescope whose arm you drag around a degree scale, with a telescope view holding an amber crosshair, a readout window of least count 0.1 degree and two vernier step pads. You align the three visible Balmer lines one by one on the crosshair in first order and record the angle of each line, and the extraction is the mean Rydberg constant built from your three wavelengths by the Balmer formula.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من زواياك كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your angles, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: استخراجك محسوب من زوايا خطوطك الثلاثة التي سجلتها بنفسك، ولوحة الرسم والاستخراج تعرض رسم مقلوب طولك الموجي مقابل عامل بالمر وخطوات الاستخراج بأرقامك: طول كل خط وخطؤه وثابت ريدبرغ منه ومتوسط الثابت. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها.",
      "The finishing step: your extraction is computed from the angles of your three lines, which you recorded yourself, and the graph and extraction panel shows the graph of the inverse of your wavelength against the Balmer factor and the extraction steps with your numbers: the wavelength of each line and its error, the Rydberg constant from it, and the mean constant. Open the Graph and extraction panel, read your result, then press the finish button in it.")});
  }else if(!c.power){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل المنصة: مصدر الجهد العالي مطفأ والأنبوبة مظلمة ولا طيف، فلا خط يُحاذى ولا تسجيل. اضغط جسم المصدر أعلى يسار المشهد لتشغيله، وانتظر انتهاء الإحماء القصير حتى تستقر الخطوط وتقرأ لوحة المصدر «جاهز».",
      "The switching the bench on step: the high-voltage supply is off, the tube is dark and there is no spectrum, so no line can be aligned and nothing recorded. Tap the body of the supply at the top left of the scene to switch it on, and wait out the short warm-up until the lines settle and the supply panel reads ready.")});
  }else if(c.warm){
    steps.push({id:"stage",txt:G(
      "خطوة انتظار الإحماء: المصدر يعمل والأنبوبة تُشعِل تفريغها والخطوط تومض ومركزها غير ثابت، والتسجيل مرفوض حتى تستقر. انتظر حتى تثبت الخطوط وتقرأ لوحة المصدر «جاهز»، فمركز الخط الوامض ليس موضعًا يُقرأ.",
      "The waiting out the warm-up step: the supply is on, the tube is striking its discharge, the lines flicker and their centre is not steady, and recording is refused until they settle. Wait until the lines hold steady and the supply panel reads ready, for the centre of a flickering line is not a position that can be read.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة محاذاة الخط وتسجيل زاويته: التفريغ مستقر والخط الهدف هو "+c.targetAr+" من الانتقال n = "+c.targetN+" إلى 2، وزاوية التلسكوب الواقفة "+c.ang.toFixed(1)+"° في نافذة القراءة. اسحب ذراع التلسكوب بيدك ببطء حول طاولة المحزز حتى يجلس الخط الهدف تمامًا على الشعيرة الكهرمانية في منظر التلسكوب، واضبط المحاذاة بوسادتي خطوة الفيرنير 0.1° في كل ضغطة أو بأسهم لوحة المفاتيح، ثم اضغط زر التسجيل فيُختم صف الخط بالزاوية الواقفة نفسها. واختر الخط التالي بشريحته أعلى المشهد.",
      "The aligning the line and recording its angle step: the discharge is stable, the target line is the "+c.targetEn+" from the transition n = "+c.targetN+" to 2, and the standing telescope angle is "+c.ang.toFixed(1)+" degrees in the readout window. Drag the telescope arm by hand slowly around the grating table until the target line sits exactly on the amber crosshair in the telescope view, refine the alignment with the vernier step pads at 0.1 degree per tap or with the keyboard arrows, then press the record button so the row of the line is stamped with the standing angle itself. Choose the next line with its chip above the scene.")});
  }
  if(lastRej37){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName37(lastRej37.gate)+". "+gateRemedy37(lastRej37.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName37(lastRej37.gate)+". "+gateRemedy37(lastRej37.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: سجلت "+sn.done+" خطًا من 3"+(miss.length?("، والناقص الآن: "+miss.join(" · ")):"، واكتملت الخطوط الثلاثة")+"، واستخراجك "+(sn.ok?"محسوب من زواياك":"لم يفتح بعد")+". الخطوط الثلاثة كلها مطلوبة معًا، وإعادة تسجيل أي خط تحل زاويته الجديدة محل القديمة.",
    "Your progress: you have recorded "+sn.done+" lines of 3"+(miss.length?(", and still missing: "+miss.join(" · ")):", and all three lines are complete")+", and your extraction is "+(sn.ok?"computed from your angles":"not open yet")+". All three lines are required together, and recording a line again replaces its old angle with the new one.")});
  if(sn.done){
    steps.push({id:"table",txt:G(
      "عندك "+sn.done+" خطًا مسجلًا: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف: الخط وزاويته كما ختمها زر التسجيل وطولك الموجي المحسوب منها بمعادلة المحزز. كل زاوية مسجلة تدخل الرسم والاستخراج، فلا صفوف مستبعدة، لأن البوابات ترفض التسجيل الخاطئ قبل وقوعه. ولإعادة قياس خط اختره بشريحته وحاذِه من جديد وسجّل.",
      "You have "+sn.done+" recorded lines: open the Table panel from the tools rail and review every row: the line, its angle as the record button stamped it, and your wavelength computed from it by the grating equation. Every recorded angle enters the graph and the extraction, so there are no excluded rows, because the gates refuse a wrong recording before it lands. To remeasure a line, choose it with its chip, align it afresh and record.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع صفوف خطوطك: كل صف فيه الخط وزاوية التلسكوب الواقفة كما عرضتها نافذة القراءة وطولك الموجي المحسوب منها. لا يوجد ما تكتبه بيدك: الزاوية الواقفة لحظة التسجيل هي القياس نفسه.",
      "The Table panel in the tools rail gathers the rows of your lines: every row carries the line, the standing telescope angle as the readout window showed it, and your wavelength computed from it. There is nothing to type: the standing angle at the instant of recording is the measurement itself.")});
  }
  steps.push({id:"verdict",txt:sn.ok?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: رسم مقلوب طولك الموجي مقابل عامل بالمر وميل خطه، وطول كل خط وخطؤه، وثابت ريدبرغ من كل خط ومتوسطه، ومقارنته بالقيمة المقبولة التي لم تظهر إلا هنا، بعد أن قستها بنفسك.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your numbers: the graph of the inverse of your wavelength against the Balmer factor and the slope of its line, the wavelength of each line and its error, the Rydberg constant from each line and its mean, compared with the accepted value, which appeared only here, after you measured it yourself.")
    :G(
    "لوحة الرسم والاستخراج ترسم مقلوب طولك الموجي مقابل عامل بالمر وتحسب ثابت ريدبرغ من كل خط ومتوسطه متى سجلت الخطوط الثلاثة كلها، لكنها مقفلة قبل ذلك وتسمّي الخطوط الناقصة، لأن ثابتًا من خط واحد لا يتحقق منه شيء.",
    "The graph and extraction panel plots the inverse of your wavelength against the Balmer factor and computes the Rydberg constant from each line and its mean once you have recorded all three lines, but it is locked before that and names the missing lines, because a constant from one line checks nothing.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من زواياك أنت.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own angles.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين تسجّل الخطوط الثلاثة كلها، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when you have recorded all three lines, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId37(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej37)return "reject";
  return "stage";
}
function sig37(sn){
  return [sn.c.N,sn.c.power?1:0,sn.c.warm?1:0,sn.c.ang,sn.c.target,
    sn.done,sn.ok?1:0,sn.finished?1:0,rejSeq37].join("|");
}
function scheduleGuide37(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide37(false);});
}
function renderGuide37(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap37();if(!sn)return;
  var sg=sig37(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps37(sn),act=activeId37(sn),actIx=0;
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
  var rb=document.getElementById("fs37OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide37(dir){
  var sn=snap37();if(!sn)return;
  var steps=steps37(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide37(true);
}
function openGuide37(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide37(true);
}
function closeGuide37(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide37(true);
}
function toggleGuide37(){
  if(!gEls)return;
  if(gOpen)closeGuide37("rail");else openGuide37();
}
function openPanel37(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip37(centre,shell){
  var strip=document.createElement("div");strip.className="fs37g-strip";strip.id="fs37Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs37g-img";
  var main=document.createElement("div");main.className="fs37g-main";
  var head=document.createElement("div");head.className="fs37g-head";
  var title=document.createElement("b");title.className="fs37g-title";
  var count=document.createElement("span");count.className="fs37g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs37g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs37g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs37g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs37g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs37g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs37g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs37g-btn fs37g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs37g-scrim";
  scrim.addEventListener("click",function(){closeGuide37("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide37(-1);});
  next.addEventListener("click",function(){navGuide37(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide37(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel37();});
  close.addEventListener("click",function(){closeGuide37("button");});
}
function ensureGuide37(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[37])return;
  var shell=document.querySelector("#expStage .fs37-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs37OrbiBtn");
  if(rb&&!rb.getAttribute("data-g37")){
    rb.setAttribute("data-g37","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide37();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs37-centre");
  if(centre&&!centre.querySelector("#fs37Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip37(centre,shell);
    renderGuide37(true);
  }
  var stEl=document.getElementById("boState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide37();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  var isRec=!!t.closest("#boRec");
  if(!isRec)return;
  var sn0=snap37();if(!sn0)return;
  var preSig=stateSig37(sn0.s);
  var predicted=sn0.finished?null:gateOf37(sn0.s);
  setTimeout(function(){
    var sn1=snap37();if(!sn1)return;
    if(stateSig37(sn1.s)!==preSig){
      if(lastRej37){lastRej37=null;rejSeq37++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej37={gate:predicted,t:Date.now()};rejSeq37++;
    }
    else if(lastRej37){lastRej37=null;rejSeq37++;}
    scheduleGuide37();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide37();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide37();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide37("escape");
});
try{ensureGuide37();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG37=applyLang;
    applyLang=function(l){
      var r=prevLangG37.apply(this,arguments);
      try{gSig="";ensureGuide37();renderGuide37(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
