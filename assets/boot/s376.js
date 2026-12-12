
"use strict";
/* =====================================================================
   Exp 51 ONLY (Lab System V2, thirty-ninth conversion): Orbi
   guidance strip inside the fullscreen workspace. Additive and
   confined to experiment 51, like the other fs51 blocks: the
   workspace Orbi entry opens a step-by-step guidance strip that
   reads the live bench state (through the module's calc,
   extract and gateKey views) and always lands on the step the
   learner is actually on: switching the X-ray tube on, fitting
   a powder sample, aligning the target ring peak and recording
   its angle until all four rings of the fitted sample are
   recorded, the extraction, and finishing. It also remembers
   the last refused record press: the gate name of the last
   press the bench refused (predicted from the bench state at
   the press itself, by the module's own gate mirror, and
   confirmed by the recorded state not changing). Nothing here
   writes to the bench: opening, navigating and closing the
   strip only read state, so the bench snapshot is untouched by
   the strip (the only writes are the guidance usage events
   appended to session.guideLog, beside the bench state, never
   inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its wavelength and its instrument grids openly, so the strip
   may repeat those and the learner's own recorded angles,
   spacings, per-ring constants and computed extraction; it
   never states any hidden or accepted lattice constant, or the
   angle at which any ring stands, so it can never say how
   close the detector arm is to a peak. The free-ask button
   opens the existing Orbi panel (the same shared conversation,
   whose bench-context answers read this same bench through the
   platform's live harvest), and guidance usage is logged on
   the session like other lab events. Only experiment 51 is
   affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej51=null,rejSeq51=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess51(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===51&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess51();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf51(b){
  try{
    if(window.ORB_LAB_51&&typeof window.ORB_LAB_51.extract==="function")return window.ORB_LAB_51.extract(b);
  }catch(e){}
  return {ok:false};
}
function calcOf51(b){
  try{
    if(window.ORB_LAB_51&&typeof window.ORB_LAB_51.calc==="function")return window.ORB_LAB_51.calc(b);
  }catch(e){}
  return null;
}
function gateOf51(s){
  try{
    if(window.ORB_LAB_51&&typeof window.ORB_LAB_51.gateKey==="function")return window.ORB_LAB_51.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig51(s){
  try{return JSON.stringify({ix:s.bench.ix,recs:s.bench.samples.map(function(x){return x.rec;})});}catch(e){return "";}
}
function snap51(){
  var s=sess51();if(!s)return null;
  var c=calcOf51(s.bench);if(!c)return null;
  var ex=exOf51(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,done:c.done,ok:!!c.ok};
}
function gateName51(k){
  if(k==="powerOff")return G("بوابة الطاقة أولًا (التسجيل مرفوض والطاقة مطفأة: نافذة قراءة الكاشف وعدّاد الإشعاع مظلمان ولا قمم، فلا زاوية تُسجَّل حتى تشغّل الطاقة بضغط جسم أنبوبة الأشعة السينية في المشهد)","the power first gate (recording is refused while the power is off: the detector readout window and the radiation counter are dark and there are no peaks, so no angle is recorded until you switch the power on by tapping the body of the X-ray tube in the scene)");
  if(k==="notCentred")return G("بوابة تمركز القمة على الشعيرة (التسجيل مرفوض وقمة الحلقة الهدف ليست على شعيرة التصويب في منظر الكاشف بعد، فالزاوية الواقفة الآن ليست زاوية براج لهذه الحلقة)","the peak centred on the crosshair gate (recording is refused while the peak of the target ring is not on the crosshair in the detector view yet, so the standing angle now is not the Bragg angle of this ring)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy51(k){
  if(k==="powerOff")return G("العلاج إجرائي: اضغط جسم أنبوبة الأشعة السينية في المشهد لتشغيل الطاقة، ثم اختر الحلقة بشريحتها وحاذِ قمتها على الشعيرة وسجّل زاويتها.","The remedy is procedural: tap the body of the X-ray tube in the scene to switch the power on, then choose the ring with its chip, align its peak on the crosshair and record its angle.");
  if(k==="notCentred")return G("العلاج إجرائي: اسحب ذراع الكاشف بيدك حتى تقترب القمة من الشعيرة في منظر الكاشف، ثم اصطد المركز بوسادتي خطوة الفيرنير 0.1° في كل ضغطة أو بأسهم لوحة المفاتيح حتى تجلس القمة تمامًا على الشعيرة الصفراء وتتوهج ويبلغ عدّاد الإشعاع قمته، ثم سجّل.","The remedy is procedural: drag the detector arm by hand until the peak approaches the crosshair in the detector view, then hunt the centre with the vernier step pads at 0.1 degree per tap or with the keyboard arrows until the peak sits exactly on the yellow crosshair and glows and the radiation counter reaches its peak, then record.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم سجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then record afresh.");
}
function steps51(sn){
  var steps=[];
  var c=sn.c;
  var miss=c.perRing.filter(function(x){return x.rec==null;}).map(function(x){return x.hkl;});
  steps.push({id:"overview",txt:G(
    "هذه منصة حيود الأشعة السينية: أنبوبة أشعة سينية تضغط جسمها لتبديل الطاقة، وعينة مسحوق على مسرح عند مركز مقياس الزوايا، وذراع كاشف تسحبها حول تدريج درجات، وعدّاد إشعاع حي، ونافذة قراءة أصغر تدريج فيها 0.1° ووسادتا خطوة فيرنير، ومنظر كاشف بقمة الحلقة الهدف وشعيرة صفراء، وصينية عليها ثلاث عينات مسحوق A وB وC. الطول الموجي معلن 0.154 nm. تركّب عينة، وتحاذي قمم حلقاتها الأربع المعلنة المؤشرات (111) و(200) و(220) و(311) واحدة واحدة على الشعيرة وتسجّل زاوية 2θ لكل حلقة، والاستخراج متوسط ثابت الشبيكة من الحلقات الأربع بقانون براج.",
    "This is the X-ray diffraction bench: an X-ray tube whose body you tap to switch the power; a powder sample on a stage at the centre of the goniometer; a detector arm you drag around a degree scale; a live radiation counter; a readout window of least count 0.1 degree with two vernier step pads; a detector view holding the peak of the target ring and a yellow crosshair; and a tray holding three powder samples, A, B and C. The wavelength is stated, 0.154 nm. You fit a sample, align the peaks of its four rings of stated indices, (111), (200), (220) and (311), one by one on the crosshair and record the angle 2-theta of each ring, and the extraction is the mean lattice constant from the four rings by Bragg's law.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من زواياك كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your angles, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: استخراج عينة "+c.sampleName+" محسوب من زوايا حلقاتها الأربع التي سجلتها بنفسك، ولوحة الرسم والاستخراج تعرض رسم مربع جيب زاويتك مقابل مجموع مربعات المؤشرات وخطوات الاستخراج بأرقامك: ثابت الشبيكة من كل حلقة ومتوسطه ومدى اتساق قيمك. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها، أو ركّب عينة أخرى من الصينية وقس حلقاتها.",
      "The finishing step: the extraction of sample "+c.sampleName+" is computed from the angles of its four rings, which you recorded yourself, and the graph and extraction panel shows the graph of the sine squared of your angle against the sum of the squared indices and the extraction steps with your numbers: the lattice constant from each ring, its mean, and the consistency spread of your values. Open the Graph and extraction panel, read your result, then press the finish button in it, or fit another sample from the tray and measure its rings.")});
  }else if(!c.power){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل المنصة: الطاقة مطفأة ونافذة قراءة الكاشف وعدّاد الإشعاع مظلمان ولا قمم، فلا حلقة تُحاذى ولا تسجيل. العينة المركّبة الآن "+c.sampleName+"، ولو أردت غيرها اضغطها على صينية العينات أسفل المشهد. اضغط جسم أنبوبة الأشعة السينية في المشهد لتشغيل الطاقة.",
      "The switching the bench on step: the power is off, the detector readout window and the radiation counter are dark and there are no peaks, so no ring can be aligned and nothing recorded. The sample fitted now is "+c.sampleName+"; if you want a different one, tap it on the sample tray at the bottom of the scene. Tap the body of the X-ray tube in the scene to switch the power on.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة محاذاة قمة الحلقة وتسجيل زاويتها: الطاقة تعمل والعينة المركّبة "+c.sampleName+" والحلقة الهدف "+c.ringHkl+"، وزاوية الكاشف الواقفة 2θ تساوي "+c.ang.toFixed(1)+"° في نافذة القراءة. اسحب ذراع الكاشف بيدك حول مقياس الزوايا وراقب منظر الكاشف وعدّاد الإشعاع حتى تجلس قمة الحلقة تمامًا على الشعيرة الصفراء وتتوهج، واضبط المركز بوسادتي خطوة الفيرنير 0.1° في كل ضغطة أو بأسهم لوحة المفاتيح، ثم اضغط زر التسجيل فيُختم صف الحلقة بالزاوية الواقفة نفسها. واختر الحلقة التالية بشريحتها أعلى المشهد.",
      "The aligning the ring peak and recording its angle step: the power is on, the fitted sample is "+c.sampleName+", the target ring is "+c.ringHkl+", and the standing detector angle 2-theta is "+c.ang.toFixed(1)+" degrees in the readout window. Drag the detector arm by hand around the goniometer, watching the detector view and the radiation counter, until the peak of the ring sits exactly on the yellow crosshair and glows, refine the centre with the vernier step pads at 0.1 degree per tap or with the keyboard arrows, then press the record button so the row of the ring is stamped with the standing angle itself. Choose the next ring with its chip above the scene.")});
  }
  if(lastRej51){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName51(lastRej51.gate)+". "+gateRemedy51(lastRej51.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName51(lastRej51.gate)+". "+gateRemedy51(lastRej51.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: سجلت "+sn.done+" حلقة من 4 لعينة "+c.sampleName+(miss.length?("، والناقص الآن: "+miss.join(" · ")):"، واكتملت الحلقات الأربع")+"، والعينات المكتملة "+c.doneSamples+" من 3، واستخراج العينة المركّبة "+(sn.ok?"محسوب من زواياك":"لم يفتح بعد")+". إكمال عينة واحدة يكفي هدف التجربة، ولكل عينة حلقاتها المحفوظة، وإعادة تسجيل أي حلقة تحل زاويتها الجديدة محل القديمة.",
    "Your progress: you have recorded "+sn.done+" rings of 4 for sample "+c.sampleName+(miss.length?(", and still missing: "+miss.join(" · ")):", and all four rings are complete")+", completed samples "+c.doneSamples+" of 3, and the extraction of the fitted sample is "+(sn.ok?"computed from your angles":"not open yet")+". Completing one sample is enough for the goal of the experiment, each sample keeps its own preserved rings, and recording a ring again replaces its old angle with the new one.")});
  if(sn.done){
    steps.push({id:"table",txt:G(
      "عندك "+sn.done+" حلقة مسجلة لعينة "+c.sampleName+": افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف: الحلقة ومجموع مربعات مؤشراتها وزاويتك 2θ كما ختمها زر التسجيل ونصفها θ وتباعدك وثابت شبيكتك من هذه الحلقة. كل زاوية مسجلة تدخل الرسم والاستخراج، فلا صفوف مستبعدة، لأن البوابات ترفض التسجيل الخاطئ قبل وقوعه. ولإعادة قياس حلقة اخترها بشريحتها وحاذِها من جديد وسجّل، أو احذف صفها من زر الحذف في الجدول.",
      "You have "+sn.done+" recorded rings for sample "+c.sampleName+": open the Table panel from the tools rail and review every row: the ring, the sum of its squared indices, your angle 2-theta as the record button stamped it, its half theta, your spacing, and your lattice constant from this ring. Every recorded angle enters the graph and the extraction, so there are no excluded rows, because the gates refuse a wrong recording before it lands. To remeasure a ring, choose it with its chip, align it afresh and record, or delete its row from the delete button in the table.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع صفوف حلقات العينة المركّبة: كل صف فيه الحلقة ومجموع مربعات مؤشراتها وزاوية الكاشف الواقفة 2θ كما عرضتها نافذة القراءة ونصفها θ وتباعدك وثابت شبيكتك من هذه الحلقة. لا يوجد ما تكتبه بيدك: الزاوية الواقفة لحظة التسجيل هي القياس نفسه.",
      "The Table panel in the tools rail gathers the rows of the rings of the fitted sample: every row carries the ring, the sum of its squared indices, the standing detector angle 2-theta as the readout window showed it, its half theta, your spacing, and your lattice constant from this ring. There is nothing to type: the standing angle at the instant of recording is the measurement itself.")});
  }
  steps.push({id:"verdict",txt:sn.ok?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: رسم مربع جيب زاويتك مقابل مجموع مربعات المؤشرات وخط أفضل مطابقته، وثابت الشبيكة من كل حلقة ومتوسط قيمك الأربع ومدى اتساقها، ومقارنته بالقيمة المقبولة التي لم تظهر إلا هنا، بعد أن قستها بنفسك.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your numbers: the graph of the sine squared of your angle against the sum of the squared indices and its best fit line, the lattice constant from each ring, the mean of your four values and their consistency spread, compared with the accepted value, which appeared only here, after you measured it yourself.")
    :G(
    "لوحة الرسم والاستخراج ترسم مربع جيب زاويتك مقابل مجموع مربعات المؤشرات وتحسب ثابت الشبيكة من كل حلقة ومتوسطه متى سجلت حلقات العينة المركّبة الأربع كلها، لكنها مقفلة قبل ذلك وتسمّي الحلقات الناقصة، لأن ثابتًا من حلقة واحدة لا يتحقق منه شيء.",
    "The graph and extraction panel plots the sine squared of your angle against the sum of the squared indices and computes the lattice constant from each ring and its mean once you have recorded all four rings of the fitted sample, but it is locked before that and names the missing rings, because a constant from one ring checks nothing.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من زواياك أنت. ولو أردت عينة أخرى ركّبها من الصينية أولًا، فالإنهاء يعتمد العينة المركّبة المكتملة.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own angles. If you want another sample, fit it from the tray first, for finishing adopts the completed fitted sample.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين تسجّل حلقات عينة واحدة الأربع كلها، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when you have recorded all four rings of one sample, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId51(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej51)return "reject";
  return "stage";
}
function sig51(sn){
  return [sn.c.ix,sn.c.power?1:0,sn.c.ang,sn.c.ring,
    sn.done,sn.ok?1:0,sn.finished?1:0,sn.c.doneSamples,rejSeq51].join("|");
}
function scheduleGuide51(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide51(false);});
}
function renderGuide51(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap51();if(!sn)return;
  var sg=sig51(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps51(sn),act=activeId51(sn),actIx=0;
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
  var rb=document.getElementById("fs51OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide51(dir){
  var sn=snap51();if(!sn)return;
  var steps=steps51(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide51(true);
}
function openGuide51(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide51(true);
}
function closeGuide51(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide51(true);
}
function toggleGuide51(){
  if(!gEls)return;
  if(gOpen)closeGuide51("rail");else openGuide51();
}
function openPanel51(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip51(centre,shell){
  var strip=document.createElement("div");strip.className="fs51g-strip";strip.id="fs51Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs51g-img";
  var main=document.createElement("div");main.className="fs51g-main";
  var head=document.createElement("div");head.className="fs51g-head";
  var title=document.createElement("b");title.className="fs51g-title";
  var count=document.createElement("span");count.className="fs51g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs51g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs51g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs51g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs51g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs51g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs51g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs51g-btn fs51g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs51g-scrim";
  scrim.addEventListener("click",function(){closeGuide51("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide51(-1);});
  next.addEventListener("click",function(){navGuide51(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide51(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel51();});
  close.addEventListener("click",function(){closeGuide51("button");});
}
function ensureGuide51(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[51])return;
  var shell=document.querySelector("#expStage .fs51-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs51OrbiBtn");
  if(rb&&!rb.getAttribute("data-g51")){
    rb.setAttribute("data-g51","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide51();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs51-centre");
  if(centre&&!centre.querySelector("#fs51Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip51(centre,shell);
    renderGuide51(true);
  }
  var stEl=document.getElementById("xrState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide51();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  var isRec=!!t.closest("#xrRec");
  if(!isRec)return;
  var sn0=snap51();if(!sn0)return;
  var preSig=stateSig51(sn0.s);
  var predicted=sn0.finished?null:gateOf51(sn0.s);
  setTimeout(function(){
    var sn1=snap51();if(!sn1)return;
    if(stateSig51(sn1.s)!==preSig){
      if(lastRej51){lastRej51=null;rejSeq51++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej51={gate:predicted,t:Date.now()};rejSeq51++;
    }
    else if(lastRej51){lastRej51=null;rejSeq51++;}
    scheduleGuide51();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide51();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide51();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide51("escape");
});
try{ensureGuide51();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG51=applyLang;
    applyLang=function(l){
      var r=prevLangG51.apply(this,arguments);
      try{gSig="";ensureGuide51();renderGuide51(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
