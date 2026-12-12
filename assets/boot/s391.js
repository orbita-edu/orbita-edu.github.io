
"use strict";
/* =====================================================================
   Exp 55 ONLY (Lab System V2, forty-second conversion): Orbi
   guidance strip inside the fullscreen workspace. Additive and
   confined to experiment 55, like the other fs55 blocks: the
   workspace Orbi entry opens a step-by-step guidance strip that
   reads the live bench state (through the module's calc,
   extract and gateKey views) and always lands on the step the
   learner is actually on: switching the power on, dragging the
   detector arm to each scattering angle, reading the Bragg
   angle on the analyzer panel and recording the row, the
   extraction, and finishing. It also remembers the last
   refused record press: the gate name of the last press the
   bench refused (predicted from the bench state at the press
   itself, by the module's own gate mirror, and confirmed by
   the recorded state not changing). Nothing here writes to the
   bench: opening, navigating and closing the strip only read
   state, so the bench snapshot is untouched by the strip (the
   only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its source wavelengths, analyzer spacing and instrument
   grids openly, and the analyzer panel itself displays the
   Bragg angle and the scattered wavelength, so the strip may
   repeat those and the learner's own recorded rows and
   computed extraction. The free-ask button opens the existing
   Orbi panel (the same shared conversation, whose bench-context
   answers read this same bench through the platform's live
   harvest), and guidance usage is logged on the session like
   other lab events. Only experiment 55 is affected; every
   other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej55=null,rejSeq55=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess55(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===55&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess55();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf55(b){
  try{
    if(window.ORB_LAB_55&&typeof window.ORB_LAB_55.extract==="function")return window.ORB_LAB_55.extract(b);
  }catch(e){}
  return {ok:false};
}
function calcOf55(b){
  try{
    if(window.ORB_LAB_55&&typeof window.ORB_LAB_55.calc==="function")return window.ORB_LAB_55.calc(b);
  }catch(e){}
  return null;
}
function gateOf55(s){
  try{
    if(window.ORB_LAB_55&&typeof window.ORB_LAB_55.gateKey==="function")return window.ORB_LAB_55.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig55(s){
  try{return JSON.stringify({ix:s.bench.ix,samples:s.bench.samples.map(function(x){return [x.rows.length,x.rows.map(function(r){return r.th;}).join(",")];})});}catch(e){return "";}
}
function snap55(){
  var s=sess55();if(!s)return null;
  var c=calcOf55(s.bench);if(!c)return null;
  var ex=exOf55(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,done:c.rows,ok:!!c.ok};
}
function gateName55(k){
  if(k==="powerOff")return G("بوابة الطاقة أولًا (التسجيل مرفوض والطاقة مطفأة: نافذة القراءة ولوحة المحلل مظلمتان، فلا قمة تشتت تُقاس حتى تشغّل الطاقة بضغط جسم مصدر الأشعة السينية في المشهد)","the power first gate (recording is refused while the power is off: the readout window and the analyzer panel are dark, so there is no scattered peak to measure until you switch the power on by tapping the body of the X-ray source in the scene)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy55(k){
  if(k==="powerOff")return G("العلاج إجرائي: اضغط جسم مصدر الأشعة السينية في المشهد لتشغيل الطاقة، ثم أكمل خطوتك كما كنت.","The remedy is procedural: tap the body of the X-ray source in the scene to switch the power on, then continue your step as you were.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم سجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then record afresh.");
}
function steps55(sn){
  var steps=[];
  var c=sn.c;
  var miss=[];
  if(c.distinct<c.minRows)miss.push(G("زوايا مختلفة مسجلة: ","distinct recorded angles: ")+c.distinct+G(" من "," of ")+c.minRows);
  if(c.span<c.minSpan)miss.push(G("امتداد (1 ناقص cos θ) لا يقل عن ","a span of (1 minus cos θ) of at least ")+c.minSpan+G(" (عندك الآن "," (you currently have ")+c.span.toFixed(2)+")");
  steps.push({id:"overview",txt:G(
    "هذه منصة تشتت كومبتون: مصدر أشعة سينية تضغط جسمه لتبديل الطاقة وهدف جرافيت عند مركز طاولة دوارة على تدريج درجات وذراع كاشف تسحبها بيدك حول الهدف ووسادتا خطوة ±0.1° ونافذة قراءة للزاوية، ولوحة محلل بلورة تباعدها المعلن 0.201 nm تعرض زاوية براج لقمة التشتت والطول الموجي المشتت، وبطاقة بيانات بطول موجة المصدر، وثلاثة مصادر A وB وC بأطوال موجية معلنة. تختار مصدرًا، وتسحب الذراع إلى كل زاوية تشتت وتسجّل الصف، والاستخراج ميل خط الانزياح مقابل (1 ناقص cos θ) المار بنقطة الأصل، وهو طول موجة كومبتون الذي قسته.",
    "This is the Compton scattering bench: an X-ray source whose body you tap to switch the power, a graphite target at the centre of a turntable on a degree scale, a detector arm you drag by hand around the target, two step pads of 0.1 degree and a readout window for the angle; a crystal analyzer panel of stated spacing 0.201 nm displaying the Bragg angle of the scattered peak and the scattered wavelength; a data card with the source wavelength; and three sources, A, B and C, at stated wavelengths. You choose a source, drag the arm to each scattering angle and record the row, and the extraction is the slope of the through origin line of the shift against (1 minus cos θ), your measured Compton wavelength.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من صفوفك كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your rows, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: استخراج المصدر "+c.sampleName+" محسوب من صفوفه المسجلة التي سحبت ذراع الكاشف إلى زواياها بنفسك، ولوحة الرسم والاستخراج تعرض رسم الانزياح مقابل (1 ناقص cos θ) وخطوات الاستخراج بأرقامك: ميل خطك المار بنقطة الأصل. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها، أو اختر مصدرًا آخر بشريحته وقسه.",
      "The finishing step: the extraction of source "+c.sampleName+" is computed from its recorded rows, whose angles you dragged the detector arm to yourself, and the graph and extraction panel shows the graph of the shift against (1 minus cos θ) and the extraction steps with your numbers: the slope of your through origin line. Open the Graph and extraction panel, read your result, then press the finish button in it, or choose another source with its chip and measure it.")});
  }else if(!c.power){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل المنصة: الطاقة مطفأة ونافذة القراءة ولوحة المحلل مظلمتان، فلا قمة ولا تسجيل. المصدر قيد القياس الآن "+c.sampleName+" بطوله الموجي المعلن λ0 = "+c.lam0.toFixed(3)+" nm وتباعد محلل معلن d = 0.201 nm، ولو أردت غيره اختره بشريحته فوق المشهد. اضغط جسم مصدر الأشعة السينية في المشهد لتشغيل الطاقة.",
      "The switching the bench on step: the power is off, the readout window and the analyzer panel are dark, so there is no peak and no recording. The source in use now is "+c.sampleName+", with a stated wavelength of λ0 = "+c.lam0.toFixed(3)+" nm and a stated analyzer spacing of d = 0.201 nm; if you want a different one, choose it with its chip above the scene. Tap the body of the X-ray source in the scene to switch the power on.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة سحب الذراع وتسجيل الصفوف: الطاقة تعمل والمصدر قيد القياس "+c.sampleName+"، وسجلت "+c.distinct+" زاوية مختلفة من "+c.minRows+" على الأقل بامتداد (1 ناقص cos θ) قدره "+c.span.toFixed(2)+" من "+c.minSpan+" على الأقل. اسحب ذراع الكاشف بيدك حول هدف الجرافيت حتى تقف عند زاوية التشتت على تدريج الدرجات، واضبطها بوسادتي خطوة الذراع ±0.1° أو بأسهم لوحة المفاتيح، واقرأ الزاوية الواقفة في نافذة القراءة وزاوية براج على لوحة المحلل، ثم اضغط زر تسجيل هذه الزاوية. زاوية الذراع الواقفة الآن "+c.ang.toFixed(1)+"°.",
      "The dragging the arm and recording the rows step: the power is on, the source in use is "+c.sampleName+", and you have recorded "+c.distinct+" different angles of at least "+c.minRows+", with a span of (1 minus cos θ) of "+c.span.toFixed(2)+" of at least "+c.minSpan+". Drag the detector arm by hand around the graphite target until it stands at the scattering angle on the degree scale, refine it with the arm step pads of 0.1 degree or with the keyboard arrows, read the standing angle in the readout window and the Bragg angle on the analyzer panel, then press Record this angle. The standing arm angle now is "+c.ang.toFixed(1)+" degrees.")});
  }
  if(lastRej55){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName55(lastRej55.gate)+". "+gateRemedy55(lastRej55.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName55(lastRej55.gate)+". "+gateRemedy55(lastRej55.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: سجلت "+c.rows+" صفًا لمصدر "+c.sampleName+" بزوايا مختلفة "+c.distinct+" وامتداد (1 ناقص cos θ) قدره "+c.span.toFixed(2)+(miss.length?("، والناقص الآن: "+miss.join(" · ")):"، واكتملت بياناته")+"، والمصادر المكتملة "+c.doneSamples+" من 3، واستخراج المصدر قيد القياس "+(sn.ok?"محسوب من أرقامك":"لم يفتح بعد")+". إكمال مصدر واحد يكفي هدف التجربة، ولكل مصدر صفوفه المحفوظة.",
    "Your progress: you have recorded "+c.rows+" rows for source "+c.sampleName+" at "+c.distinct+" different angles with a span of (1 minus cos θ) of "+c.span.toFixed(2)+(miss.length?(", and still missing: "+miss.join(" · ")):", and its data is complete")+", completed sources "+c.doneSamples+" of 3, and the extraction of the source in use is "+(sn.ok?"computed from your numbers":"not open yet")+". Completing one source is enough for the goal of the experiment, and each source keeps its own preserved rows.")});
  if(sn.done){
    steps.push({id:"table",txt:G(
      "عندك "+sn.done+" صفًا مسجلًا لمصدر "+c.sampleName+": افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف: زاوية التشتت والطول الموجي المشتت والانزياح وقيمة (1 ناقص cos θ). كل صف مسجل يدخل الرسم والاستخراج، فلا صفوف مستبعدة، لأن البوابة ترفض التسجيل الخاطئ قبل وقوعه، وصف جديد عند زاوية مسجلة يحل محل صف تلك الزاوية.",
      "You have "+sn.done+" recorded rows for source "+c.sampleName+": open the Table panel from the tools rail and review every row: the scattering angle, the scattered wavelength, the shift, and the value of (1 minus cos θ). Every recorded row enters the graph and the extraction, so there are no excluded rows, because the gate refuses a wrong recording before it lands, and a new row at a recorded angle replaces the row of that angle.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع صفوف المصدر قيد القياس: كل صف فيه زاوية التشتت كما وقفت الذراع في نافذة القراءة والطول الموجي المشتت كما حسبته لوحة المحلل من زاوية براجها والانزياح. لا يوجد ما تكتبه بيدك: الزاوية الواقفة وقراءة المحلل لحظة التسجيل هما القياس نفسه.",
      "The Table panel in the tools rail gathers the rows of the source in use: every row carries the scattering angle as the arm stood in the readout window, the scattered wavelength as the analyzer panel computed it from its Bragg angle, and the shift. There is nothing to type: the standing angle and the analyzer reading at the instant of recording are the measurement itself.")});
  }
  steps.push({id:"verdict",txt:sn.ok?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: رسم الانزياح مقابل (1 ناقص cos θ) وخط المطابقة المار بنقطة الأصل، وميل خطك وهو طول موجة كومبتون الذي قسته مقابل المقبول 2.426 pm، بعد أن سحبت الذراع بنفسك إلى كل زاوية.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your numbers: the graph of the shift against (1 minus cos θ) with the fit line through the origin, and the slope of your line, your measured Compton wavelength, against the accepted 2.426 pm, after you dragged the arm yourself to each angle.")
    :G(
    "لوحة الرسم والاستخراج ترسم الانزياح مقابل (1 ناقص cos θ) وتحسب ميل الخط المار بنقطة الأصل متى سجلت خمس زوايا مختلفة على الأقل تمتد في (1 ناقص cos θ) بمقدار 1.2 على الأقل لمصدر واحد، لكنها مقفلة قبل ذلك وتسمّي الناقص، لأن ميلًا من زوايا متقاربة يتأرجح بشدة.",
    "The graph and extraction panel plots the shift against (1 minus cos θ) and computes the slope of the through origin line once you have recorded at least five different angles spanning at least 1.2 in (1 minus cos θ) for one source, but it is locked before that and names what is missing, because a slope from close angles swings wildly.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من صفوفك أنت. ولو أردت مصدرًا آخر اختره بشريحته أولًا، فالإنهاء يعتمد المصدر قيد القياس المكتمل.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own rows. If you want another source, choose it with its chip first, for finishing adopts the completed source in use.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين تسجّل خمس زوايا مختلفة على الأقل تمتد في (1 ناقص cos θ) بمقدار 1.2 على الأقل لمصدر واحد، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when you have recorded at least five different angles spanning at least 1.2 in (1 minus cos θ) for one source, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId55(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej55)return "reject";
  return "stage";
}
function sig55(sn){
  return [sn.c.ix,sn.c.power?1:0,sn.c.ang,sn.c.rows,sn.c.span.toFixed(4),
    sn.ok?1:0,sn.finished?1:0,sn.c.doneSamples,rejSeq55].join("|");
}
function scheduleGuide55(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide55(false);});
}
function renderGuide55(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap55();if(!sn)return;
  var sg=sig55(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps55(sn),act=activeId55(sn),actIx=0;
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
  var rb=document.getElementById("fs55OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide55(dir){
  var sn=snap55();if(!sn)return;
  var steps=steps55(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide55(true);
}
function openGuide55(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide55(true);
}
function closeGuide55(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide55(true);
}
function toggleGuide55(){
  if(!gEls)return;
  if(gOpen)closeGuide55("rail");else openGuide55();
}
function openPanel55(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip55(centre,shell){
  var strip=document.createElement("div");strip.className="fs55g-strip";strip.id="fs55Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs55g-img";
  var main=document.createElement("div");main.className="fs55g-main";
  var head=document.createElement("div");head.className="fs55g-head";
  var title=document.createElement("b");title.className="fs55g-title";
  var count=document.createElement("span");count.className="fs55g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs55g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs55g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs55g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs55g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs55g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs55g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs55g-btn fs55g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs55g-scrim";
  scrim.addEventListener("click",function(){closeGuide55("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide55(-1);});
  next.addEventListener("click",function(){navGuide55(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide55(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel55();});
  close.addEventListener("click",function(){closeGuide55("button");});
}
function ensureGuide55(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[55])return;
  var shell=document.querySelector("#expStage .fs55-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs55OrbiBtn");
  if(rb&&!rb.getAttribute("data-g55")){
    rb.setAttribute("data-g55","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide55();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs55-centre");
  if(centre&&!centre.querySelector("#fs55Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip55(centre,shell);
    renderGuide55(true);
  }
  var stEl=document.getElementById("cmState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide55();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#cmRec"))return;
  var sn0=snap55();if(!sn0)return;
  var preSig=stateSig55(sn0.s);
  var predicted=sn0.finished?null:gateOf55(sn0.s);
  setTimeout(function(){
    var sn1=snap55();if(!sn1)return;
    if(stateSig55(sn1.s)!==preSig){
      if(lastRej55){lastRej55=null;rejSeq55++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej55={gate:predicted,t:Date.now()};rejSeq55++;
    }
    else if(lastRej55){lastRej55=null;rejSeq55++;}
    scheduleGuide55();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide55();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide55();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide55("escape");
});
try{ensureGuide55();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG55=applyLang;
    applyLang=function(l){
      var r=prevLangG55.apply(this,arguments);
      try{gSig="";ensureGuide55();renderGuide55(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
