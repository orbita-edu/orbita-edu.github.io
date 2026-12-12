
"use strict";
/* =====================================================================
   Exp 84 ONLY (Lab System V2, fifth conversion): Orbi inside the lab.
   The compact Orbi entry in the workspace rail now opens a guidance
   strip instead of jumping straight to the chat panel. The strip
   shows ONE step at a time, and every step text is generated at render
   time from the live state of this bench alone (the bench's own pure
   helpers over session.bench): which stage is mounted (the first lens
   alone, the fitted second lens alone, or the combination), which
   second-lens sample is fitted, whether an air gap currently stands
   between the lenses in the combination stage (a state the bench's
   own state line already displays), how many runs are recorded and
   counted for every stage and at how many distinct object distances,
   and the gate name of the last run the bench excluded or the last
   record press it declined (tracked by comparing the bench state
   before and after the press, never by reading a hidden value).
   Nothing here writes to the bench: opening, navigating and closing
   the strip only read state, so the bench snapshot is untouched by
   the strip (the only writes are the guidance usage events appended
   to session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only. It
   never reads or reveals a hidden true value (the true image
   position, the screen's defocus from it, or the sharpness percent),
   never says how far the standing screen is from the image position,
   and never fills or suggests a reading; the only standing values it
   repeats are the ones the bench itself states openly (the mounted
   stage, the fitted sample, the stated nominal focal lengths, the
   air gap the bench's own state line displays, and the counted runs).
   The free-ask button opens the existing Orbi panel (the same shared
   conversation, whose bench-context answers read this same bench
   through the platform's live harvest), and guidance usage is logged
   on the session like other lab events. Only experiment 84 is
   affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej84=null,rejSeq84=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess84(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===84&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess84();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap84(){
  var s=sess84();if(!s)return null;
  var b=s.bench;
  if(typeof cmbExtract!=="function"||typeof cmb2Smp!=="function"||typeof cmb2F0!=="function"||typeof cmb2State!=="function")return null;
  var sm=cmb2Smp(b),st=cmb2State(b);
  var ex1=cmbExtract(b.runs1,b.f1,"lens1"),ex2=cmbExtract(sm.runs,sm.f,"lens2"),exC=cmbExtract(sm.runs,cmb2F0(b,sm),"combo");
  var stageRuns=b.stage==="lens1"?b.runs1:sm.runs.filter(function(r){return r.el===b.stage;});
  return {s:s,b:b,sm:sm,st:st,ex1:ex1,ex2:ex2,exC:exC,
    exCur:b.stage==="lens1"?ex1:b.stage==="lens2"?ex2:exC,
    finished:!!s.finished,stage:b.stage,ix:b.ix||0,gap:st.gap,real:st.real,
    stageRunsN:stageRuns.length,
    lastStageRun:stageRuns.length?stageRuns[stageRuns.length-1]:null,
    doneN:b.samples.filter(function(s2){return cmbExtract(s2.runs,s2.f,"lens2").ok&&cmbExtract(s2.runs,cmb2F0(b,s2),"combo").ok;}).length};
}
function stageNameG84(st){
  return st==="lens1"?G("العدسة الأولى وحدها","the first lens alone")
    :st==="lens2"?G("العدسة الثانية وحدها","the second lens alone")
    :G("التركيبة متلاصقة","the combination in contact");
}
function gateName84(k){
  return k==="blur"?G("بوابة حدة الصورة (الصورة غير حادة على الشاشة)","the image sharpness gate (the image was not sharp on the screen)")
    :k==="inside"?G("بوابة الجسم داخل البعد البؤري (لا صورة حقيقية على الشاشة)","the object inside the focal length gate (no real image on the screen)")
    :k==="gap"?G("بوابة الفجوة الهوائية بين العدستين","the air gap between the lenses gate")
    :G("بوابة حد الجدول (26 قياسًا للمرحلة)","the table limit gate (26 runs per stage)");
}
function steps84(sn){
  var b=sn.b,sm=sn.sm,ex=sn.exCur;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "المرحلة المركّبة على المنصة الآن: "+stageNameG84(sn.stage)+"، وعينة العدسة الثانية قيد القياس هي العينة "+(sn.ix+1)+" من 3 (بعدها البؤري الاسمي "+sm.f+" cm)، والعدسة الأولى بعدها الاسمي "+b.f1+" cm وهي مشتركة بين العينات كلها وتُقاس مرة واحدة. هدف التجربة يتحقق بإكمال العدسة الأولى ومرحلتي أي عينة واحدة (وحدها وتركيبتها)، والعينة المعتمدة عند الإنهاء هي المركّبة وقت الضغط على زر الإنهاء.",
    "The stage mounted on the bench now: "+stageNameG84(sn.stage)+", and the second-lens sample in use is sample "+(sn.ix+1)+" of 3 (its nominal focal length "+sm.f+" cm); the first lens, of nominal focal length "+b.f1+" cm, is shared by all the samples and is measured once. The goal of the experiment is satisfied by completing the first lens and the two stages of any one sample (alone and its combination), and the sample adopted at the finish is the one fitted when you press the finish button.")});
  if(sn.stage==="lens1"){
    steps.push({id:"stage",txt:G(
      "خطوة هذه المرحلة: قس العدسة الأولى وحدها. اسحب الجسم المضيء بيدك على القضيب إلى موضع خارج بؤرتها، واسحب الشاشة بيدك ببطء ذهابًا وإيابًا وأنت تراقب شريط حدة الصورة حتى تستقر الصورة حادة تمامًا، ثم اضغط «تسجيل القياس». اجمع 6 قياسات محسوبة عند 6 أبعاد جسم مختلفة، أكبرها 1.6 مرة أصغرها على الأقل، وبينها قياس قريب لا يتجاوز بعده ضعف البعد البؤري.",
      "This stage's step: measure the first lens alone. Drag the illuminated object by hand along the rail to a position beyond its focus, drag the screen by hand slowly back and forth while watching the image sharpness bar until the image settles fully sharp, then press Record the run. Gather 6 counted runs at 6 different object distances, the largest at least 1.6 times the smallest, with one near run among them whose distance does not exceed twice the focal length.")});
  }else if(sn.stage==="lens2"){
    steps.push({id:"stage",txt:G(
      "خطوة هذه المرحلة: قس العدسة الثانية وحدها للعينة المركّبة الآن (بعدها الاسمي "+sm.f+" cm). اسحب الجسم المضيء بيدك إلى موضع خارج بؤرتها، واسحب الشاشة بيدك مطاردًا حدة الصورة حتى تستقر حادة، ثم اضغط «تسجيل القياس». اجمع 6 قياسات محسوبة عند 6 أبعاد جسم مختلفة بالانتشار نفسه: أكبر بعد 1.6 مرة أصغرها على الأقل، وبينها بعد لا يتجاوز ضعف البعد البؤري.",
      "This stage's step: measure the second lens alone for the sample fitted now (its nominal focal length "+sm.f+" cm). Drag the illuminated object by hand to a position beyond its focus, drag the screen by hand chasing the sharpness of the image until it settles sharp, then press Record the run. Gather 6 counted runs at 6 different object distances with the same spread: the largest distance at least 1.6 times the smallest, with one distance among them not exceeding twice the focal length.")});
  }else if(sn.gap>0){
    steps.push({id:"stage",txt:G(
      "خطوة هذه المرحلة: بين العدستين الآن فجوة هوائية "+cmbFmt(sn.gap)+" cm كما يعرضها سطر حالة المنصة، وبها لا يُقاس بعد التركيبة المتلاصقة. اضغط العدسة الأولى نفسها داخل المشهد فتلتصق العدستان تمامًا وتعود الفجوة صفرًا، أو اسحب العدسة الثانية على حاملها المنزلق حتى الصفر، ثم قس التركيبة: جسم وشاشة يُسحبان باليد وحدة تُطارد وتسجيل من مواضع الوقوف.",
      "This stage's step: there is now an air gap of "+cmbFmt(sn.gap)+" cm between the two lenses, as the bench's own state line displays, and with it the focal length of the contact combination cannot be measured. Tap the first lens itself inside the scene so the two lenses are pressed fully together and the gap returns to zero, or drag the second lens on its sliding mount down to zero, then measure the combination: object and screen dragged by hand, sharpness chased, and recording from the standing positions.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة هذه المرحلة: العدستان ملتصقتان تمامًا والفجوة صفر، فقِس التركيبة بالطريقة نفسها: اسحب الجسم المضيء بيدك إلى موضع خارج بؤرة التركيبة، واسحب الشاشة بيدك مطاردًا حدة الصورة حتى تستقر حادة، ثم اضغط «تسجيل القياس». اجمع 6 قياسات محسوبة عند 6 أبعاد جسم مختلفة، أكبرها 1.6 مرة أصغرها على الأقل، وبينها بعد لا يتجاوز ضعف بعد التركيبة.",
      "This stage's step: the two lenses are pressed fully together and the gap is zero, so measure the combination in the same way: drag the illuminated object by hand to a position beyond the focus of the combination, drag the screen by hand chasing the sharpness of the image until it settles sharp, then press Record the run. Gather 6 counted runs at 6 different object distances, the largest at least 1.6 times the smallest, with one distance among them not exceeding twice the combination focal length.")});
  }
  if(!sn.real){
    steps.push({id:"noreal",txt:G(
      "تنبيه من حالة المنصة الحالية: الجسم واقف الآن داخل البعد البؤري للمرحلة المركّبة، فلا تتكون صورة حقيقية على الشاشة في أي موضع لها، وتسجيل قياس الآن يُستبعد بهذا السبب نفسه. اسحب الجسم بيدك إلى ما وراء البؤرة أولًا، ثم طارد حدة الصورة بالشاشة.",
      "A note from the current bench state: the object now stands inside the focal length of the mounted stage, so no real image forms on the screen at any position of it, and recording a run now would be excluded for this very cause. Drag the object by hand beyond the focus first, then chase the sharpness of the image with the screen.")});
  }
  if(lastRej84){
    var rk=lastRej84.gate;
    var remedy=rk==="blur"?G("العلاج إجرائي: اسحب الشاشة بيدك ببطء ذهابًا وإيابًا على القضيب وأنت تراقب شريط الحدة والصورة عليها حتى تبلغ الحدة أقصاها وتستقر الصورة حادة، ثم سجّل من جديد.","The remedy is procedural: drag the screen by hand slowly back and forth along the rail while watching the sharpness bar and the image on it until the sharpness is at its highest and the image settles sharp, then record afresh.")
      :rk==="inside"?G("العلاج إجرائي: اسحب الجسم بيدك على القضيب إلى بعد أكبر من البعد البؤري الاسمي المعلن للمرحلة، ثم طارد حدة الصورة بالشاشة وسجّل من جديد.","The remedy is procedural: drag the object by hand along the rail to a distance greater than the stated nominal focal length of the stage, then chase the sharpness of the image with the screen and record afresh.")
      :rk==="gap"?G("العلاج إجرائي: اضغط العدسة الأولى داخل المشهد فتلتصق العدستان تمامًا وتصير الفجوة صفرًا، ثم طارد حدة الصورة بالشاشة وسجّل من جديد.","The remedy is procedural: tap the first lens in the scene so the two lenses are pressed fully together and the gap is zero, then chase the sharpness of the image with the screen and record afresh.")
      :G("العلاج إجرائي: جدول هذه المرحلة ممتلئ، فاحذف قياسًا منه من لوحة الجدول، أو أكمل من الرسم والاستخراج، أو بدّل المرحلة أو العينة.","The remedy is procedural: the table of this stage is full, so delete a run from it in the table panel, or continue from the graph and extraction, or switch the stage or the sample.");
    steps.push({id:"reject",txt:G(
      "آخر قياس سجّلته في هذه المرحلة لم يُحتسَب في الاستخراج، والسبب هو سبب البوابة نفسها: "+gateName84(rk)+". "+remedy,
      "The last run you recorded in this stage was not counted in the extraction, and the reason is the gate's own: "+gateName84(rk)+". "+remedy)});
  }
  steps.push({id:"progress",txt:G(
    "تقدم المراحل: العدسة الأولى محسوبة "+sn.ex1.gates.counted+" من 6، وثانية هذه العينة وحدها "+sn.ex2.gates.counted+" من 6، وتركيبتها "+sn.exC.gates.counted+" من 6. ومرحلتك المركّبة الآن عند "+ex.gates.counted+" محسوبة عند "+ex.gates.distinct+" أبعاد جسم مختلفة"+(ex.gates.counted>=6&&!ex.gates.spread?"، وينقصها الانتشار: أكبر بعد يجب أن يكون 1.6 مرة أصغرها على الأقل":"")+(ex.gates.counted>=6&&!ex.gates.anchor?"، وينقصها قياس قريب لا يتجاوز بعده ضعف البعد البؤري للمرحلة":"")+". والعينات المكتملة بمرحلتيها على الصينية الآن: "+sn.doneN+" من 3.",
    "Progress of the stages: the first lens has "+sn.ex1.gates.counted+" counted of 6, this sample alone "+sn.ex2.gates.counted+" of 6, and its combination "+sn.exC.gates.counted+" of 6. Your mounted stage stands at "+ex.gates.counted+" counted at "+ex.gates.distinct+" distinct object distances"+(ex.gates.counted>=6&&!ex.gates.spread?", and it lacks the spread: the largest distance must be at least 1.6 times the smallest":"")+(ex.gates.counted>=6&&!ex.gates.anchor?", and it lacks a near run whose distance does not exceed twice the focal length of the stage":"")+". And the samples complete in both their stages on the tray now: "+sn.doneN+" of 3.")});
  if(sn.stageRunsN>=1){
    steps.push({id:"table",txt:G(
      "عندك "+sn.stageRunsN+" قياسًا مسجلًا لمرحلة "+stageNameG84(sn.stage)+" المركّبة الآن: افتح لوحة «الجدول» من شريط الأدوات وراجع صفوفك وقيم المقلوبات وحالة كل قياس وسبب استبعاده إن وُجد، واحذف أي صف من زره إن احتجت، فالاستخراج يعمل دائمًا من الصفوف الباقية.",
      "You have "+sn.stageRunsN+" recorded runs for the mounted stage, "+stageNameG84(sn.stage)+": open the Table panel from the tools rail and review your rows, the reciprocal values, the state of every run and its stated cause of exclusion if any, and delete any row from its button if you need to, for the extraction always works from the remaining rows.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قياسات المرحلة المركّبة للعينة قيد القياس: ستجد فيها بعدي الجسم والصورة ومقلوبيهما وحالة كل قياس وسبب استبعاده إن وُجد، وزر حذف لكل صف، وبوابات المرحلة معروضة تحت الجدول دائمًا.",
      "The Table panel in the tools rail gathers the runs of the mounted stage for the sample in use: there you will find the object and image distances and their reciprocals, the state of every run and its stated cause of exclusion if any, a delete button for every row, and the gates of the stage always shown under the table.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج مرحلتك المركّبة الآن مفتوح من قراءاتك: افتح لوحة «الرسم» واقرأ البعد البؤري المستخرج من تقاطعي خط مقلوباتك وقارنه بالاسمي المعلن للمرحلة. وحين تكتمل المراحل الثلاث للعينة المركّبة تظهر هناك خطوات التحقق من قاعدة الجمع بأرقامك: القوتان، وبعد التركيبة المتوقع، وبعد العدسة الثانية المستخرج من التركيبة نفسها.",
    "The extraction of your mounted stage is now open from your readings: open the Graph panel and read the extracted focal length from the two intercepts of your reciprocal line, and compare it with the stated nominal of the stage. And when the three stages of the fitted sample are complete, the verification steps of the addition rule appear there with your numbers: the two powers, the predicted combination focal length, and the focal length of the second lens extracted from the combination itself.")
    :G(
    "استخراج مرحلتك المركّبة مقفول حتى تجمع 6 قياسات محسوبة عند 6 أبعاد جسم مختلفة بالانتشار والقياس القريب المعلنين، وعندما يفتح يُحسب من قراءاتك أنت داخل لوحة الرسم والاستخراج: خط أفضل مطابقة بنقاط مقلوباتك، والبعد البؤري من تقاطعيه مع المحورين، مقارنًا بالاسمي المعلن للمرحلة لا بقيمة جاهزة.",
    "The extraction of your mounted stage is locked until you gather 6 counted runs at 6 different object distances with the stated spread and near run, and when it opens it is computed from your own readings inside the graph and extraction panel: a best fit line through your reciprocal points, the focal length from its two intercepts with the axes, compared with the stated nominal of the stage, not with a ready value.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :(sn.ex1.ok&&sn.ex2.ok&&sn.exC.ok)?G(
    "المراحل الثلاث لهذه العينة مكتملة والتحقق من قاعدة الجمع ظاهر بأرقامك: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، وتذكّر أن المعتمد هو العدسة الأولى مع العينة المركّبة وقت الضغط.",
    "The three stages of this sample are complete and the verification of the addition rule is shown with your numbers: open the Graph panel and press the Finish the experiment and save my result button there, remembering that what is adopted is the first lens with the sample fitted when you press it.")
    :G(
    "زر الإنهاء يظهر داخل استخراج العينة حين تكتمل العدسة الأولى ومرحلتا العينة المركّبة (وحدها وتركيبتها)، فركّب العينة المكتملة التي تريد اعتماد نتيجتها واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of a sample when the first lens and the two stages of the fitted sample (alone and its combination) are complete, so fit the completed sample whose result you want adopted and press it from the graph and extraction panel.")});
  return steps;
}
function activeId84(sn){
  if(sn.finished)return "finish";
  if(sn.ex1.ok&&sn.ex2.ok&&sn.exC.ok)return "finish";
  if(lastRej84)return "reject";
  if(!sn.real)return "noreal";
  return "stage";
}
function sig84(sn){
  return [sn.stage,sn.ix,sn.gap,sn.real?1:0,
    sn.ex1.gates.counted,sn.ex2.gates.counted,sn.exC.gates.counted,
    sn.exCur.gates.distinct,sn.exCur.gates.spread?1:0,sn.exCur.gates.anchor?1:0,sn.exCur.ok?1:0,
    sn.finished?1:0,sn.doneN,rejSeq84].join("|");
}
function scheduleGuide84(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide84(false);});
}
function renderGuide84(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap84();if(!sn)return;
  var sg=sig84(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps84(sn),act=activeId84(sn),actIx=0;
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
  var rb=document.getElementById("fs84OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide84(dir){
  var sn=snap84();if(!sn)return;
  var steps=steps84(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide84(true);
}
function openGuide84(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide84(true);
}
function closeGuide84(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide84(true);
}
function toggleGuide84(){
  if(!gEls)return;
  if(gOpen)closeGuide84("rail");else openGuide84();
}
function openPanel84(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:986,button:0}));}catch(e){}
  });
}
function buildStrip84(centre,shell){
  var strip=document.createElement("div");strip.className="fs84g-strip";strip.id="fs84Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs84g-img";
  var main=document.createElement("div");main.className="fs84g-main";
  var head=document.createElement("div");head.className="fs84g-head";
  var title=document.createElement("b");title.className="fs84g-title";
  var count=document.createElement("span");count.className="fs84g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs84g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs84g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs84g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs84g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs84g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs84g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs84g-btn fs84g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs84g-scrim";
  scrim.addEventListener("click",function(){closeGuide84("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide84(-1);});
  next.addEventListener("click",function(){navGuide84(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide84(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel84();});
  close.addEventListener("click",function(){closeGuide84("button");});
}
function ensureGuide84(){
  var shell=document.querySelector("#expStage .fs84-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs84OrbiBtn");
  if(rb&&!rb.getAttribute("data-g84")){
    rb.setAttribute("data-g84","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide84();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs84-centre");
  if(centre&&!centre.querySelector("#fs84Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip84(centre,shell);
    renderGuide84(true);
  }
  var stEl=document.getElementById("cmbState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide84();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the mounted stage's recorded
   runs before and after a press of the bench's own record button.
   A press that appended a run the bench excluded names that run's
   own stated cause (blur, inside or gap, in the bench's own gate
   vocabulary). A press that changed nothing and was not the finish
   was declined by the stage table limit gate. Booleans and the
   learner's own recorded runs only: no image position, sharpness or
   hidden value is read for display here. */
function benchSig84(sn){
  return [sn.stage,sn.ix,sn.stageRunsN,
    sn.lastStageRun?(sn.lastStageRun.counted?"1":"0")+(sn.lastStageRun.cause||""):""].join("|");
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#cmbRec"))return;
  var sn0=snap84();if(!sn0)return;
  var pre=benchSig84(sn0);
  setTimeout(function(){
    var sn1=snap84();if(!sn1)return;
    var changed=benchSig84(sn1)!==pre;
    if(changed){
      var last=sn1.lastStageRun;
      if(sn1.stageRunsN>sn0.stageRunsN&&last&&!last.counted){lastRej84={gate:last.cause||"blur",t:Date.now()};rejSeq84++;}
      else if(lastRej84){lastRej84=null;rejSeq84++;}
    }
    else if(!sn1.finished){
      lastRej84={gate:"maxruns",t:Date.now()};rejSeq84++;
    }
    scheduleGuide84();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide84();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide84();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide84("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#cmbRec"))scheduleGuide84();
});
try{ensureGuide84();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG84=applyLang;
    applyLang=function(l){
      var r=prevLangG84.apply(this,arguments);
      try{gSig="";ensureGuide84();renderGuide84(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
