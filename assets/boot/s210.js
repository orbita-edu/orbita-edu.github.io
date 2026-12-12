
"use strict";
/* =====================================================================
   Exp 85 ONLY (Lab System V2, sixth conversion): Orbi inside the lab.
   The compact Orbi entry in the workspace rail now opens a guidance
   strip instead of jumping straight to the chat panel. The strip
   shows ONE step at a time, and every step text is generated at render
   time from the live state of this bench alone (the bench's own pure
   helpers over session.bench): which sample is fitted, which of its
   two stages it stands in (fixing I1, the lens waiting to be mounted,
   or measuring the second image), whether a real second image exists
   at the standing lens placement, how many runs are recorded and
   counted for the fitted sample and at how many distinct lens
   placements, and the gate name of the last run the bench excluded
   or the last record press it declined (tracked by comparing the
   bench state before and after the press, never by reading a hidden
   value). Nothing here writes to the bench: opening, navigating and
   closing the strip only read state, so the bench snapshot is
   untouched by the strip (the only writes are the guidance usage
   events appended to session.guideLog, beside the bench state, never
   inside it).
   INTEGRITY RULE: the strip explains procedure and state only. It
   never reads or reveals a hidden value (the focal length of any
   sample, the true position of either image, the screen's defocus
   from it, or the sharpness percent), never says how far the
   standing screen or lens is from a correct position, and never
   fills or suggests a reading; the only standing values it repeats
   are the ones the bench itself states openly (the fitted sample
   number, its stage, the I1 position the learner himself recorded,
   the counted runs, and the stated focal length of the auxiliary
   lens). The free-ask button opens the existing Orbi panel (the
   same shared conversation, whose bench-context answers read this
   same bench through the platform's live harvest), and guidance
   usage is logged on the session like other lab events. Only
   experiment 85 is affected; every other bench keeps its existing
   behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej85=null,rejSeq85=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess85(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===85&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess85();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap85(){
  var s=sess85();if(!s)return null;
  var b=s.bench;
  if(typeof ccvExtract!=="function"||typeof ccv2Smp!=="function"||typeof ccvState!=="function")return null;
  var sm=ccv2Smp(b),st=ccvState(sm),ex=ccvExtract(sm.runs,sm.F);
  return {s:s,b:b,sm:sm,st:st,ex:ex,
    finished:!!s.finished,ix:b.sampleIx||0,
    stage:st.stage,mounted:!!sm.mounted,i1:sm.i1,real:st.real,
    runsN:sm.runs.length,
    lastRun:sm.runs.length?sm.runs[sm.runs.length-1]:null,
    doneN:b.samples.filter(function(s2){return ccvExtract(s2.runs,s2.F).ok;}).length};
}
function gateName85(k){
  return k==="blur"?G("بوابة حدة الصورة الثانية (الصورة غير حادة على الشاشة)","the second image sharpness gate (the image was not sharp on the screen)")
    :k==="noimg"?G("بوابة عدم وجود صورة حقيقية عند موضع العدسة (الأشعة تفرقت بعد العدسة)","the no real image at this lens placement gate (the rays diverged after the lens)")
    :k==="i1sharp"?G("بوابة تثبيت I1 بالحدة (الشاشة بعيدة عن موضع الصورة الأولى الحقيقي)","the fixing of I1 by sharpness gate (the screen away from the true position of the first image)")
    :G("بوابة حد الجدول (16 قياسًا للعينة)","the table limit gate (16 runs per sample)");
}
function steps85(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "العينة قيد القياس الآن هي العدسة المقعرة "+(sn.ix+1)+" من 3، وبعدها البؤري مجهول لا يُعلن، ومرحلتها وجدولها محفوظان وحدها. هدف التجربة يتحقق بإكمال أي عينة واحدة: تثبيت صورتها الأولى I1 بقراءتك، ثم أربعة قياسات محسوبة عند أربعة مواضع مختلفة للعدسة المقعرة، والعينة المعتمدة عند الإنهاء هي قيد القياس وقت الضغط على زر الإنهاء.",
    "The sample in use now is concave lens "+(sn.ix+1)+" of 3, and its focal length is unknown and not stated, and its stage and table are preserved on their own. The goal of the experiment is satisfied by completing any one sample: fixing its first image I1 by your own recording, then four counted runs at four different placements of the concave lens, and the sample adopted at the finish is the one in use when you press the finish button.")});
  if(sn.i1==null){
    steps.push({id:"stage",txt:G(
      "خطوة المرحلة الأولى: العدسة المساعدة وحدها (بعدها المعلن 10 cm) تصنع الصورة الأولى I1. اسحب قائم الشاشة بيدك على القضيب ببطء ذهابًا وإيابًا وأنت تراقب شريط حدة الصورة والسهم المقلوب عليها حتى تبلغ الحدة أقصاها وتستقر الصورة حادة، ثم اضغط «تسجيل موضع I1» فيُثبَّت الموضع بموضع وقوف الشاشة نفسه. الزر يرفض التثبيت ما دامت الشاشة أبعد من نصف سنتيمتر عن الموضع الحقيقي للصورة، لأن تثبيت I1 من موضع خاطئ يزيح كل قياسات المرحلة الثانية معًا.",
      "The step of stage one: the auxiliary lens alone (its stated focal length 10 cm) forms the first image I1. Drag the screen upright by hand along the rail slowly back and forth while watching the image sharpness bar and the inverted arrow on it until the sharpness is at its highest and the image settles sharp, then press Record the position of I1, which fixes the position by the standing position of the screen itself. The button refuses to fix it while the screen is more than half a centimetre away from the true position of the image, because fixing I1 from a wrong position shifts all the runs of stage two together.")});
  }else if(!sn.mounted){
    steps.push({id:"stage",txt:G(
      "موضع الصورة الأولى I1 مثبّت بقراءتك عند "+sn.i1.toFixed(1)+" cm، وعلامته المتقطعة ظاهرة على المنصة. خطوة الآن: اضغط العدسة المقعرة "+(sn.ix+1)+" المنتظرة على حاملها بجوار المنصة فتُركَّب على القضيب بين العدسة المساعدة وعلامة I1، وتبدأ المرحلة الثانية التي تُقاس فيها العدسة بأثرها على تلك الصورة.",
      "The position of the first image I1 is fixed by your recording at "+sn.i1.toFixed(1)+" cm, and its dashed marker shows on the bench. The step now: tap concave lens "+(sn.ix+1)+" waiting on its stand beside the bench and it is mounted on the rail between the auxiliary lens and the I1 marker, and stage two begins, in which the lens is measured by its effect on that image.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة المرحلة الثانية: العدسة المقعرة مركّبة، والصورة الأولى I1 (المثبّتة بقراءتك عند "+sn.i1.toFixed(1)+" cm) جسم تقديري لها. اسحب قائم العدسة بيدك إلى موضع بين العدسة المساعدة وعلامة I1، ثم اسحب قائم الشاشة بيدك للخارج ذهابًا وإيابًا حتى تحتد الصورة الثانية I2 عليها وتبلغ حدتها أقصاها، ثم اضغط «تسجيل القياس» فيدخل بعد الجسم التقديري a وبعد الصورة b من مواضع الوقوف نفسها. اجمع 4 قياسات محسوبة عند 4 مواضع مختلفة للعدسة.",
      "The step of stage two: the concave lens is mounted, and the first image I1 (fixed by your recording at "+sn.i1.toFixed(1)+" cm) is a virtual object for it. Drag the lens upright by hand to a position between the auxiliary lens and the I1 marker, then drag the screen upright by hand outward back and forth until the second image I2 sharpens on it and its sharpness is at its highest, then press Record the run, so the virtual object distance a and the image distance b enter from the standing positions themselves. Gather 4 counted runs at 4 different placements of the lens.")});
  }
  if(sn.mounted&&!sn.real){
    steps.push({id:"noreal",txt:G(
      "تنبيه من حالة المنصة الحالية: عند موضع العدسة الواقف الآن لا تتكون صورة حقيقية في أي موضع للشاشة على القضيب كله، لأن بعد الجسم التقديري a بلغ مقدار البعد البؤري للعينة أو تجاوزه فخرجت الأشعة من العدسة متفرقة، وتسجيل قياس الآن يُستبعد بهذا السبب نفسه. اسحب العدسة بيدك أبعد عن I1، أي نحو العدسة المساعدة، حتى تتكون صورة حقيقية أبعد من I1، ثم طارد حدتها بالشاشة.",
      "A note from the current bench state: at the standing placement of the lens no real image forms at any position of the screen along the whole rail, because the virtual object distance a has reached or passed the magnitude of the focal length of the sample, so the rays emerged from the lens diverging, and recording a run now would be excluded for this very cause. Drag the lens by hand farther from I1, that is towards the auxiliary lens, until a real image forms beyond I1, then chase its sharpness with the screen.")});
  }
  if(lastRej85){
    var rk=lastRej85.gate;
    var remedy=rk==="blur"?G("العلاج إجرائي: اسحب الشاشة بيدك ببطء ذهابًا وإيابًا على القضيب وأنت تراقب شريط الحدة والصورة الثانية عليها حتى تبلغ الحدة أقصاها وتستقر الصورة حادة، ثم سجّل من جديد.","The remedy is procedural: drag the screen by hand slowly back and forth along the rail while watching the sharpness bar and the second image on it until the sharpness is at its highest and the image settles sharp, then record afresh.")
      :rk==="noimg"?G("العلاج إجرائي: اسحب العدسة بيدك على القضيب أبعد عن الصورة الأولى I1، نحو العدسة المساعدة، حتى تصبح المسافة بينها وبين I1 أصغر من مقدار بعدها البؤري فتتكون صورة حقيقية أبعد من I1، ثم طارد حدتها بالشاشة وسجّل من جديد.","The remedy is procedural: drag the lens by hand along the rail farther from the first image I1, towards the auxiliary lens, until the distance between it and I1 is smaller than the magnitude of its focal length, so a real image forms beyond I1, then chase its sharpness with the screen and record afresh.")
      :rk==="i1sharp"?G("العلاج إجرائي: اسحب الشاشة بيدك ببطء ذهابًا وإيابًا وأنت تراقب شريط حدة الصورة الأولى حتى تبلغ أقصاها وتستقر الصورة حادة تمامًا، ثم اضغط زر التسجيل من جديد.","The remedy is procedural: drag the screen by hand slowly back and forth while watching the sharpness bar of the first image until it is at its highest and the image settles fully sharp, then press the record button again.")
      :G("العلاج إجرائي: جدول هذه العينة ممتلئ، فاحذف قياسًا منه من لوحة الجدول، أو أكمل من الرسم والاستخراج، أو بدّل العينة.","The remedy is procedural: the table of this sample is full, so delete a run from it in the table panel, or continue from the graph and extraction, or switch the sample.");
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل في هذه العينة لم تدخل الاستخراج، والسبب هو سبب البوابة نفسها: "+gateName85(rk)+". "+remedy,
      "The last record press in this sample did not enter the extraction, and the reason is the gate's own: "+gateName85(rk)+". "+remedy)});
  }
  steps.push({id:"progress",txt:G(
    "تقدّم العينة "+(sn.ix+1)+": صورتها الأولى "+(sn.i1==null?"غير مثبّتة بعد":"مثبّتة بقراءتك عند "+sn.i1.toFixed(1)+" cm")+"، والعدسة "+(sn.mounted?"مركّبة على القضيب":"غير مركّبة بعد")+"، وقياساتها المحسوبة "+ex.gates.counted+" من 4 عند مواضع مختلفة للعدسة عددها "+ex.gates.distinct+" من 4. والعينات المكتملة على الصينية الآن: "+sn.doneN+" من 3، ويكفي أي واحدة منها لهدف التجربة.",
    "Progress of sample "+(sn.ix+1)+": its first image is "+(sn.i1==null?"not fixed yet":"fixed by your recording at "+sn.i1.toFixed(1)+" cm")+", the lens is "+(sn.mounted?"mounted on the rail":"not mounted yet")+", and its counted runs are "+ex.gates.counted+" of 4 at distinct lens placements numbering "+ex.gates.distinct+" of 4. And the samples complete on the tray now: "+sn.doneN+" of 3, and any one of them is enough for the goal of the experiment.")});
  if(sn.runsN>=1){
    steps.push({id:"table",txt:G(
      "عندك "+sn.runsN+" قياسًا مسجلًا لهذه العينة: افتح لوحة «الجدول» من شريط الأدوات وراجع صفوفك ومواضع العدسة وقيم المقلوبات وحالة كل قياس وسبب استبعاده إن وُجد، واحذف أي صف من زره إن احتجت، فالاستخراج يعمل دائمًا من الصفوف الباقية، والقياس المستبعد يبقى في الجدول موسومًا بسببه.",
      "You have "+sn.runsN+" recorded runs for this sample: open the Table panel from the tools rail and review your rows, the lens positions, the reciprocal values, the state of every run and its stated cause of exclusion if any, and delete any row from its button if you need to, for the extraction always works from the remaining rows, and an excluded run stays in the table marked with its cause.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قياسات العينة قيد القياس: ستجد فيها موضع العدسة وبعد الجسم التقديري وبعد الصورة ومقلوبيهما وحالة كل قياس وسبب استبعاده إن وُجد، وزر حذف لكل صف، وبوابات العينة معروضة تحت الجدول دائمًا.",
      "The Table panel in the tools rail gathers the runs of the sample in use: there you will find the lens position, the virtual object distance, the image distance and their reciprocals, the state of every run and its stated cause of exclusion if any, a delete button for every row, and the gates of the sample always shown under the table.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذه العينة مفتوح من قراءاتك: افتح لوحة «الرسم» واقرأ البعد البؤري المستخرج من تقاطع خط الميل الواحد الذي تمر به نقاط مقلوباتك، ولاحظ إشارته السالبة كما يليق بعدسة مفرّقة، وتذكّر أن قيمته قِيسَت بأثر العدسة على صورة قائمة لا بصورة صنعتها هي.",
    "The extraction of this sample is open from your readings: open the Graph panel and read the extracted focal length from the intercept of the line of slope one that passes through your reciprocal points, and note its negative sign as befits a diverging lens, remembering that its value was measured by the effect of the lens on an existing image, not by an image it formed itself.")
    :G(
    "استخراج هذه العينة مقفول حتى تثبّت صورتها الأولى وتجمع 4 قياسات محسوبة عند 4 مواضع مختلفة للعدسة، وعندما يفتح يُحسب من قراءاتك أنت داخل لوحة الرسم والاستخراج: خط ميله الواحد الصحيح مار بمتوسط إزاحات نقاطك، ومقدار البعد البؤري من تقاطعه، مبلغًا بإشارته السالبة.",
    "The extraction of this sample is locked until you fix its first image and gather 4 counted runs at 4 different placements of the lens, and when it opens it is computed from your own readings inside the graph and extraction panel: a line of slope exactly one passing through the mean of the offsets of your points, and the magnitude of the focal length from its intercept, reported with its negative sign using the ± key.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذه العينة مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، وتذكّر أن المعتمد هو العينة المركّبة وقت الضغط، فلو أردت اعتماد عينة أخرى ركّبها أولًا.",
    "This sample is complete: open the Graph panel and press the Finish the experiment and save my result button there, remembering that what is adopted is the sample fitted when you press it, so if you want another sample adopted, fit it first.")
    :G(
    "زر الإنهاء يظهر داخل استخراج العينة حين تكتمل (صورتها الأولى مثبّتة وأربعة قياسات محسوبة عند أربعة مواضع مختلفة)، فركّب العينة المكتملة التي تريد اعتماد نتيجتها واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of a sample when it is complete (its first image fixed and four counted runs at four different placements), so fit the completed sample whose result you want adopted and press it from the graph and extraction panel.")});
  return steps;
}
function activeId85(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej85)return "reject";
  if(sn.mounted&&!sn.real)return "noreal";
  return "stage";
}
function sig85(sn){
  return [sn.ix,sn.i1==null?"-":sn.i1,sn.mounted?1:0,sn.real?1:0,sn.stage,
    sn.ex.gates.counted,sn.ex.gates.distinct,sn.ex.ok?1:0,
    sn.runsN,sn.finished?1:0,sn.doneN,rejSeq85].join("|");
}
function scheduleGuide85(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide85(false);});
}
function renderGuide85(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap85();if(!sn)return;
  var sg=sig85(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps85(sn),act=activeId85(sn),actIx=0;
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
  var rb=document.getElementById("fs85OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide85(dir){
  var sn=snap85();if(!sn)return;
  var steps=steps85(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide85(true);
}
function openGuide85(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide85(true);
}
function closeGuide85(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide85(true);
}
function toggleGuide85(){
  if(!gEls)return;
  if(gOpen)closeGuide85("rail");else openGuide85();
}
function openPanel85(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:987,button:0}));}catch(e){}
  });
}
function buildStrip85(centre,shell){
  var strip=document.createElement("div");strip.className="fs85g-strip";strip.id="fs85Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs85g-img";
  var main=document.createElement("div");main.className="fs85g-main";
  var head=document.createElement("div");head.className="fs85g-head";
  var title=document.createElement("b");title.className="fs85g-title";
  var count=document.createElement("span");count.className="fs85g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs85g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs85g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs85g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs85g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs85g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs85g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs85g-btn fs85g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs85g-scrim";
  scrim.addEventListener("click",function(){closeGuide85("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide85(-1);});
  next.addEventListener("click",function(){navGuide85(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide85(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel85();});
  close.addEventListener("click",function(){closeGuide85("button");});
}
function ensureGuide85(){
  var shell=document.querySelector("#expStage .fs85-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs85OrbiBtn");
  if(rb&&!rb.getAttribute("data-g85")){
    rb.setAttribute("data-g85","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide85();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs85-centre");
  if(centre&&!centre.querySelector("#fs85Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip85(centre,shell);
    renderGuide85(true);
  }
  var stEl=document.getElementById("ccvState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide85();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted sample's recorded
   state before and after a press of the bench's own record button.
   A press that appended a run the bench excluded names that run's
   own stated cause (blur or noimg, in the bench's own gate
   vocabulary). A press in stage one that changed nothing was
   declined by the I1 sharpness gate; a press in stage two that
   changed nothing at a full table was declined by the table limit
   gate. Booleans and the learner's own recorded runs only: no image
   position, sharpness or hidden value is read for display here. */
function benchSig85(sn){
  return [sn.ix,sn.i1==null?"-":sn.i1,sn.mounted?1:0,sn.runsN,
    sn.lastRun?(sn.lastRun.counted?"1":"0")+(sn.lastRun.cause||""):""].join("|");
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#ccvRec"))return;
  var sn0=snap85();if(!sn0)return;
  var pre=benchSig85(sn0);
  setTimeout(function(){
    var sn1=snap85();if(!sn1)return;
    var changed=benchSig85(sn1)!==pre;
    if(changed){
      var last=sn1.lastRun;
      if(sn1.runsN>sn0.runsN&&last&&!last.counted){lastRej85={gate:last.cause||"blur",t:Date.now()};rejSeq85++;}
      else if(lastRej85){lastRej85=null;rejSeq85++;}
    }
    else if(!sn1.finished){
      if(sn0.i1==null)lastRej85={gate:"i1sharp",t:Date.now()};
      else if(sn0.mounted&&sn0.runsN>=16)lastRej85={gate:"maxruns",t:Date.now()};
      rejSeq85++;
    }
    scheduleGuide85();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide85();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide85();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide85("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#ccvRec"))scheduleGuide85();
});
try{ensureGuide85();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG85=applyLang;
    applyLang=function(l){
      var r=prevLangG85.apply(this,arguments);
      try{gSig="";ensureGuide85();renderGuide85(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
