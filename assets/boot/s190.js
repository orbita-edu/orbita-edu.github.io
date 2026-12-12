
"use strict";
/* =====================================================================
   Exp 62 ONLY (Lab System V2, second conversion): Orbi inside the lab.
   The compact Orbi entry in the workspace rail now opens a guidance
   strip instead of jumping straight to the chat panel. The strip
   shows ONE step at a time, and every step text is generated at render
   time from the live state of this bench alone (the bench's own pure
   helpers over session.bench): which sample is in use, whether the
   source and shutter are open, which target is selected, whether the
   two face readings are recorded, which hunt is running and from
   which starts rows already stand, how many survey points are noted,
   whether the standing position is the certified bottom the record
   button itself announces, and the gate name of the last record
   press the bench declined (tracked by comparing the bench state
   before and after the press, never by reading a hidden value).
   Nothing here writes to the bench: opening, navigating and closing
   the strip only read state, so the bench snapshot is untouched by
   the strip (the only writes are the guidance usage events appended
   to session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only. It
   never reads or reveals a hidden true value (the sample's glass,
   its true apex angle, the true minimum deviation), never says how
   far the telescope stands from a target angle, and never fills or
   suggests a reading; the only standing readings it repeats are the
   ones the bench's own state line already displays. The free-ask
   button opens the existing Orbi panel (the same shared
   conversation, whose bench-context answers read this same bench
   through the platform's live harvest), and guidance usage is logged
   on the session like other lab events. Only experiment 62 is
   affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej62=null,rejSeq62=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess62(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===62&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess62();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap62(){
  var s=sess62();if(!s)return null;
  var b=s.bench;
  if(typeof prExtract!=="function"||typeof prApexA!=="function"||typeof pr2Smp!=="function")return null;
  var smp=pr2Smp(b);
  if(!smp)return null;
  var A=prApexA(smp),ex=prExtract(smp);
  var startsDone={};smp.rows.forEach(function(r){startsDone[r.start]=true;});
  var startsMissing=LAB_PRISM.STARTS.filter(function(x){return !startsDone[x.k];});
  var ptKeys={};
  Object.values(smp.survey||{}).forEach(function(p){ptKeys[p.i.toFixed(1)]=true;});
  smp.rows.forEach(function(r){ptKeys[r.i.toFixed(1)]=true;});
  var atMin=null,aligned=null,noRay=false;
  if(b.power&&b.shutter){
    var ta=prTargetAngle(smp);
    if(ta==null){noRay=true;aligned=false;}
    else aligned=Math.abs(prRound1(ta)-smp.tel)<=0.1+1e-9;
    if(smp.target==="dev"&&A!=null&&smp.hunt)atMin=!!prAtMin(smp);
  }
  return {s:s,b:b,smp:smp,A:A,ex:ex,finished:!!s.finished,ix:b.ix,
    surveyN:Object.keys(smp.survey||{}).length,startsDone:startsDone,startsMissing:startsMissing,
    ptsN:Object.keys(ptKeys).length,atMin:atMin,aligned:aligned,noRay:noRay,
    exOkAll:b.samples.map(function(x){return prExtract(x).ok;})};
}
function gateName62(k){
  return k==="power"?G("بوابة المصدر","the source gate")
    :k==="shutter"?G("بوابة الغالق","the shutter gate")
    :k==="apex"?G("بوابة زاوية الرأس","the apex angle gate")
    :k==="huntstart"?G("بوابة بداية الصيد","the hunt start gate")
    :k==="plateau"?G("بوابة اعتماد القاع","the bottom certification gate")
    :G("بوابة شعيرة التصويب","the crosshair gate");
}
function steps62(sn){
  var b=sn.b,smp=sn.smp,ex=sn.ex;
  var steps=[];
  steps.push({id:"fit",txt:G(
    "العينة قيد القياس الآن: عينة المنشور "+(sn.ix+1)+" من 3، وزجاجها وزاوية رأسها الحقيقية مخفيان حتى استخراجها. كل عينة تحتفظ بقراءاتها وصيودها لو بدّلت ورجعت لها، وإكمال أي عينة واحدة يحقق الهدف، والمعتمدة عند الإنهاء هي قيد القياس وقت الضغط.",
    "The sample in use now: prism sample "+(sn.ix+1)+" of 3, its glass and true apex angle hidden until its own extraction. Every sample keeps its readings and hunts if you swap and come back, completing any one sample meets the goal, and the sample adopted at the finish is the one in use when you press.")});
  if(!b.power){
    steps.push({id:"power",txt:G(
      "المصدر مطفأ الآن: لا شعاع يخرج من المسدد والمنظر مظلم، ولا يقبل أي تسجيل والمصدر مطفأ. اضغط مفتاح الطاقة على المسدد في المشهد لتشغيله، فهذه هي خطوتك الأولى قبل أي قياس.",
      "The source is off now: no beam leaves the collimator, the field is dark, and no recording is accepted while the source is off. Tap the power switch on the collimator in the scene to switch it on; this is your first step before any measurement.")});
  }
  if(b.power&&!b.shutter){
    steps.push({id:"shutter",txt:G(
      "المصدر يعمل لكن الغالق مغلق: ذراع الغالق بجانب فم المسدد تحجب الشعاع قبل المنشور فلا يصل أي خط إلى التلسكوب، ولا يقبل أي تسجيل وهو مغلق. اضغط الغالق في المشهد ليفتح.",
      "The source is on but the shutter is closed: the shutter lever beside the collimator mouth blocks the beam before the prism, so no line reaches the telescope, and no recording is accepted while it is closed. Tap the shutter in the scene to open it.")});
  }
  if(sn.A==null){
    var f1done=smp.T1!=null,f2done=smp.T2!=null;
    steps.push({id:"faces",txt:G(
      "زاوية الرأس لم تكتمل بعد (سجّلت "+((f1done?1:0)+(f2done?1:0))+" من قراءتين): اختر هدف انعكاس الوجه الأول، واسحب التلسكوب حتى يجلس خط الانعكاس على الشعيرة، ثم سجّل، وكرر مع الوجه الثاني. زاوية رأسك A نصف الفرق بين القراءتين، ولا Dm قبلها لأن n كل صيد يُحسب بها.",
      "The apex angle is not complete yet (you recorded "+((f1done?1:0)+(f2done?1:0))+" of the two readings): choose the face 1 reflection target, drag the telescope until the reflection line sits on the crosshair, then record, and repeat with the second face. Your apex angle A is half the difference of the two readings, and there is no Dm before it, because the n of every hunt is computed with it.")});
  }
  if(sn.A!=null&&smp.target!=="dev"){
    steps.push({id:"target",txt:G(
      "زاوية رأسك مكتملة من قراءتيك. اختر هدف «الشعاع المنحرف» من القائمة الجانبية لتبدأ صيد أصغر انحراف: الهدف الحالي ليس هو، فزر التسجيل الآن يخدم هدف الوجه المختار.",
      "Your apex angle is complete from your two readings. Choose the deviated ray target from the side menu to begin hunting the minimum deviation: the current target is not it, so the record button now serves the selected face target.")});
  }
  if(smp.target==="dev"&&sn.A!=null&&!smp.hunt){
    steps.push({id:"huntstart",txt:G(
      "اختر بداية صيد أولًا بضغط إحدى بدايات الصيد الثلاث أسفل يسار المشهد: كل صف Dm ينتمي إلى صيد بدأ من اتجاه مختلف لطاولة المنشور، والاستخراج يحتاج الصيود الثلاثة من بداياتها الثلاث. البدايات الناقصة لهذه العينة: "+sn.startsMissing.map(function(x){return prStartName(x.k);}).join(" · ")+".",
      "Choose a hunt start first by tapping one of the three hunt starts at the bottom left of the scene: every Dm row belongs to a hunt that began from a different orientation of the prism table, and the extraction needs the three hunts from their three starts. The starts still missing for this sample: "+sn.startsMissing.map(function(x){return prStartName(x.k);}).join(" · ")+".")});
  }
  if(smp.target==="dev"&&sn.noRay){
    steps.push({id:"noray",txt:G(
      "لا شعاع خارج عند زاوية السقوط الواقفة الآن: الانعكاس الكلي الداخلي عند الوجه الثاني يحبس الشعاع داخل الزجاج، فلا خط في المنظر ولا تسجيل هنا. اسحب طاولة المنشور إلى زاوية سقوط أخرى حتى يخرج الشعاع من جديد.",
      "No emergent ray at the standing incidence angle now: total internal reflection at the second face traps the ray inside the glass, so there is no line in the view and no recording here. Drag the prism table to another incidence angle until the ray emerges again.")});
  }
  if(smp.target==="dev"&&smp.hunt){
    steps.push({id:"hunt",txt:G(
      "الصيد جارٍ من "+prStartName(smp.hunt)+": اسحب طاولة المنشور بيدك خطوة صغيرة على ورنيتها الدقيقة (خطوات 0.1 درجة)، واتبع الشعاع المنحرف بسحب التلسكوب حتى يجلس خطه على الشعيرة، واضغط زر التسجيل فيسجل نقطة مسح بزاوية السقوط والانحراف الواقفين من قراءاتك. كرر خطوة بخطوة: الانحراف يتناقص، ثم يقف، ثم ينعكس متزايدًا، فارجع إلى موضع أصغر قراءة وسجّل Dm هناك. نقاط مسحك المسجلة لهذه العينة حتى الآن: "+sn.surveyN+".",
      "The hunt is running from the "+prStartName(smp.hunt)+": drag the prism table by hand a small step on its fine vernier (0.1 degree steps), follow the deviated ray by dragging the telescope until its line sits on the crosshair, and press the record button to note a survey point at the standing incidence and deviation from your own readings. Repeat step by step: the deviation falls, then stops, then reverses and grows, so go back to the position of the smallest reading and record Dm there. Your survey points noted for this sample so far: "+sn.surveyN+".")});
  }
  if(smp.target==="dev"&&sn.A!=null&&smp.hunt){
    steps.push({id:"record",txt:sn.atMin?G(
      "زر التسجيل الآن في وضع تسجيل Dm: موضع الطاولة الواقف معتمد قاعًا عند خطوة الورنية من قراءاتك نفسها، والخط على الشعيرة. اضغطه فيُحفظ صف هذا الصيد بـ Dm ومعامل الانكسار n المحسوب منه بزاوية رأسك المقاسة.",
      "The record button is now in its Dm mode: the standing table position is certified as the bottom at the vernier step from your own readings, and the line is on the crosshair. Press it and this hunt's row is saved with Dm and the refractive index n computed from it with your measured apex angle.")
      :G(
      "زر التسجيل الآن في وضع نقطة المسح لا Dm، لأن الموضع الواقف لم يُعتمد قاعًا بعد. القاع يُعتمد حين يكون الانحراف الواقف أصغر قراءة عند خطوة الورنية وتحيط نقاطك بموضعه من ناحيتي زاوية السقوط، فاصطد بنقاط المسح حتى تتحقق الشروط من قراءاتك.",
      "The record button is now in survey point mode, not Dm, because the standing position is not yet certified as the bottom. The bottom is certified when the standing deviation is a smallest reading at the vernier step and your points bracket its position from both sides of the incidence angle, so hunt with survey points until the conditions are met from your own readings.")});
  }
  if(lastRej62){
    var rk=lastRej62.gate;
    var remedy=rk==="power"?G("العلاج إجرائي: شغّل المصدر من مفتاح الطاقة على المسدد، ثم افتح الغالق، ثم أعد المحاولة.","The remedy is procedural: switch the source on at the power switch on the collimator, then open the shutter, then try again.")
      :rk==="shutter"?G("العلاج إجرائي: اضغط ذراع الغالق بجانب فم المسدد ليفتح، ثم أعد المحاولة.","The remedy is procedural: tap the shutter lever beside the collimator mouth to open it, then try again.")
      :rk==="apex"?G("العلاج إجرائي: سجّل قراءتي انعكاس الوجهين أولًا لتكتمل زاوية رأسك، فلا Dm قبلها.","The remedy is procedural: record the two face reflection readings first to complete your apex angle, for there is no Dm before it.")
      :rk==="huntstart"?G("العلاج إجرائي: اضغط إحدى بدايات الصيد في المشهد أولًا، فكل صف Dm ينتمي إلى صيد له بداية.","The remedy is procedural: tap one of the hunt starts in the scene first, for every Dm row belongs to a hunt with a start.")
      :rk==="plateau"?G("ما حدث: ضغطتك سُجّلت نقطة مسح لا صف Dm، لأن بوابة اعتماد القاع لم تعتمد الموضع الواقف قاعًا من قراءاتك بعد. العلاج إجرائي: واصل الصيد بنقاط المسح حتى تحيط نقاطك بالقاع من ناحيتي زاوية السقوط ويصير الانحراف الواقف أصغر قراءة عند خطوة الورنية، وسجّل هناك.","What happened: your press was filed as a survey point, not a Dm row, because the bottom certification gate had not yet certified the standing position as the bottom from your readings. The remedy is procedural: keep hunting with survey points until your points bracket the bottom from both sides of the incidence angle and the standing deviation is a smallest reading at the vernier step, and record there.")
      :G("العلاج إجرائي: اسحب التلسكوب ببطء حتى يجلس الخط تمامًا على شعيرة التصويب في المنظر الدائري، فالقراءة لا تؤخذ إلا والخط على الشعيرة بدقة ورنية التلسكوب 0.1 درجة، ثم أعد المحاولة.","The remedy is procedural: drag the telescope slowly until the line sits exactly on the crosshair in the circular view, for a reading is taken only with the line on the crosshair at the telescope vernier accuracy of 0.1 degree, then try again.");
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل لك لم تُحفَظ كقياس، والسبب هو سبب البوابة نفسها: "+gateName62(rk)+". "+remedy,
      "Your last record press was not saved as a measurement, and the reason is the gate's own: "+gateName62(rk)+". "+remedy)});
  }
  var prog=G("تقدم هذه العينة: صيود Dm مكتملة "+smp.rows.length+" من 3، والبدايات المغطاة "+(3-sn.startsMissing.length)+" من 3، ونقاط مسح مسجلة "+sn.surveyN+".",
    "Progress of this sample: "+smp.rows.length+" completed Dm hunts of 3, covered starts "+(3-sn.startsMissing.length)+" of 3, and "+sn.surveyN+" noted survey points.");
  if(ex.ok)prog+=G(" وبوابات استخراج هذه العينة اكتملت كلها."," And every gate of this sample's extraction is now met.");
  else{
    if(sn.A==null)prog+=G(" قِس زاوية الرأس أولًا من قراءتي انعكاس الوجهين."," Measure the apex angle first from the two face reflection readings.");
    if(sn.startsMissing.length)prog+=G(" والبدايات الناقصة: "," And the missing starts: ")+sn.startsMissing.map(function(x){return prStartName(x.k);}).join(" · ")+G(".",".");
  }
  steps.push({id:"progress",txt:prog});
  if(sn.ptsN>=2){
    steps.push({id:"plot",txt:G(
      "عندك "+sn.ptsN+" نقاط من مسحك وصفوفك، وهي كافية لرسم المنحنى: افتح لوحة «الرسم» من شريط الأدوات وشاهد الانحراف مقابل زاوية السقوط وقاع المنحنى معلَّمًا، وكل نقطة فيه من قراءاتك أنت.",
      "You have "+sn.ptsN+" points from your survey and rows, enough to draw the curve: open the Graph panel from the tools rail and watch the deviation against the incidence angle with the bottom of the curve marked, every point of it from your own readings.")});
  }else{
    steps.push({id:"plot",txt:G(
      "الرسم يبدأ من نقطتين على الأقل من نقاط مسحك أثناء الصيد: سجّل نقطتي مسح عند زاويتي سقوط مختلفتين أولًا، ثم افتح لوحة «الرسم» من شريط الأدوات.",
      "The graph starts from at least two of your survey points during the hunt: note two survey points at two different incidence angles first, then open the Graph panel from the tools rail.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذه العينة اكتمل من صيودك: افتح لوحة «الرسم» واقرأ خطواته وقيم n الثلاث ومتوسطها وزجاج العينة الذي كُشف الآن، وقارن متوسطك بالحقيقي بنفسك.",
    "The extraction of this sample is complete from your hunts: open the Graph panel and read its steps, the three n values and their mean, and the sample glass now revealed, and compare your mean with the true value yourself.")
    :G(
    "الاستخراج مقفول حتى تكتمل زاوية الرأس وصيود البدايات الثلاثة، وعندما يفتح يُحسب من قراءاتك خطوة بخطوة في لوحة الرسم: n لكل صيد، ثم متوسط القيم الثلاث.",
    "The extraction is locked until the apex angle and the three start hunts are complete, and when it opens it is computed from your own readings, step by step, in the graph panel: n for each hunt, then the mean of the three values.")});
  var doneN=sn.exOkAll.filter(Boolean).length;
  steps.push({id:"other",txt:G(
    "العينات المكتملة على الصينية الآن: "+doneN+" من 3. هدف التجربة يتحقق بإكمال أي عينة واحدة، وزر الإنهاء في استخراج العينة المكتملة يعتمد العينة قيد القياس وقت الضغط عليه، فركّب العينة التي تريد اعتماد نتيجتها قبل الإنهاء.",
    "The completed samples on the tray now: "+doneN+" of 3. The goal of the experiment is satisfied by completing any one sample, and the finish button in a completed sample's extraction adopts the sample in use at the moment you press it, so fit the sample whose result you want adopted before finishing.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذه العينة مكتملة واستخراجها مفتوح: افتح لوحة «الرسم» واضغط زر الإنهاء هناك لحفظ نتيجتك، وتذكّر أن المعتمدة هي العينة قيد القياس وقت الضغط.",
    "This sample is complete and its extraction is open: open the Graph panel and press the finish button there to save your result, remembering that the adopted sample is the one in use when you press it.")
    :G(
    "زر الإنهاء يظهر داخل استخراج أي عينة تكتمل صيود بداياتها الثلاثة بزاوية رأس مقاسة، فركّب العينة المكتملة التي تريد اعتمادها واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of any sample whose three start hunts are complete with a measured apex angle, so fit the completed sample you want adopted and press it from the graph and extraction panel.")});
  return steps;
}
function activeId62(sn){
  if(sn.finished)return "finish";
  if(!sn.b.power)return "power";
  if(!sn.b.shutter)return "shutter";
  if(sn.A==null)return "faces";
  if(sn.smp.target!=="dev")return "target";
  if(!sn.smp.hunt)return "huntstart";
  if(sn.noRay)return "noray";
  if(sn.ex.ok)return "finish";
  if(lastRej62)return "reject";
  if(sn.atMin)return "record";
  return "hunt";
}
function sig62(sn){
  return [sn.ix,sn.smp.target,sn.b.power?1:0,sn.b.shutter?1:0,sn.A!=null?1:0,sn.smp.hunt||"",
    sn.smp.rows.length,sn.surveyN,sn.ex.ok?1:0,sn.finished?1:0,sn.atMin?1:0,sn.aligned?1:0,sn.noRay?1:0,
    sn.exOkAll.map(function(x){return x?1:0;}).join(""),rejSeq62].join("|");
}
function scheduleGuide62(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide62(false);});
}
function renderGuide62(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap62();if(!sn)return;
  var sg=sig62(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps62(sn),act=activeId62(sn),actIx=0;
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
  var rb=document.getElementById("fs62OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide62(dir){
  var sn=snap62();if(!sn)return;
  var steps=steps62(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide62(true);
}
function openGuide62(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide62(true);
}
function closeGuide62(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide62(true);
}
function toggleGuide62(){
  if(!gEls)return;
  if(gOpen)closeGuide62("rail");else openGuide62();
}
function openPanel62(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:963,button:0}));}catch(e){}
  });
}
function buildStrip62(centre,shell){
  var strip=document.createElement("div");strip.className="fs62g-strip";strip.id="fs62Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs62g-img";
  var main=document.createElement("div");main.className="fs62g-main";
  var head=document.createElement("div");head.className="fs62g-head";
  var title=document.createElement("b");title.className="fs62g-title";
  var count=document.createElement("span");count.className="fs62g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs62g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs62g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs62g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs62g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs62g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs62g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs62g-btn fs62g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs62g-scrim";
  scrim.addEventListener("click",function(){closeGuide62("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide62(-1);});
  next.addEventListener("click",function(){navGuide62(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide62(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel62();});
  close.addEventListener("click",function(){closeGuide62("button");});
}
function ensureGuide62(){
  var shell=document.querySelector("#expStage .fs62-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs62OrbiBtn");
  if(rb&&!rb.getAttribute("data-g62")){
    rb.setAttribute("data-g62","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide62();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs62-centre");
  if(centre&&!centre.querySelector("#fs62Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip62(centre,shell);
    renderGuide62(true);
  }
  var stEl=document.getElementById("prState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide62();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted sample's recorded
   state before and after a press of the bench's own record button.
   A press that changed nothing was declined by one of the bench's
   gates; the gate is named by re-checking the bench's own public
   gate conditions in the bench's own order (source, shutter, then
   for the faces the crosshair, for the deviated ray the apex, the
   hunt start, the crosshair). A press that noted a survey point
   instead of a Dm row was declined by the bottom certification
   gate. Booleans only: no angle, deviation or hidden value is read
   for display here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#prRec"))return;
  var sn0=snap62();if(!sn0)return;
  var sm0=sn0.smp;
  var pre={t1:sm0.T1,t2:sm0.T2,sv:Object.keys(sm0.survey||{}).length,rows:sm0.rows.length,
    lastDm:sm0.rows.length?sm0.rows[sm0.rows.length-1].Dm:null};
  setTimeout(function(){
    var sn1=snap62();if(!sn1)return;
    var sm1=sn1.smp;
    var rowsChanged=sm1.rows.length!==pre.rows||(sm1.rows.length&&sm1.rows[sm1.rows.length-1].Dm!==pre.lastDm);
    var facesChanged=sm1.T1!==pre.t1||sm1.T2!==pre.t2;
    var svChanged=Object.keys(sm1.survey||{}).length!==pre.sv;
    if(rowsChanged||facesChanged){if(lastRej62){lastRej62=null;rejSeq62++;}}
    else if(svChanged){lastRej62={gate:"plateau",t:Date.now()};rejSeq62++;}
    else if(!sn1.finished){
      var gate=!sn1.b.power?"power":!sn1.b.shutter?"shutter"
        :sm1.target!=="dev"?"align"
        :sn1.A==null?"apex":!sm1.hunt?"huntstart":"align";
      lastRej62={gate:gate,t:Date.now()};rejSeq62++;
    }
    scheduleGuide62();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide62();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide62();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide62("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#prRec"))scheduleGuide62();
});
try{ensureGuide62();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG62=applyLang;
    applyLang=function(l){
      var r=prevLangG62.apply(this,arguments);
      try{gSig="";ensureGuide62();renderGuide62(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
