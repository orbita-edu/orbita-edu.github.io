
"use strict";
/* =====================================================================
   Exp 94 ONLY (Lab System V2, optics expansion): Orbi
   inside the lab. The compact Orbi entry in the workspace
   rail opens a guidance strip instead of jumping straight
   to the chat panel. The strip shows ONE step at a time,
   and every step text is generated at render time from the
   live state of this bench alone (the bench's own pure
   helpers over session.bench): which plate is fitted and
   its stated laser wavelength, the power state, whether
   the pattern stands centred on the crosshair, whether
   the zero check is done, the student's own fringe
   tally, the counted rows and angle span of the fitted
   plate, and the gate name of the last
   record press the bench refused or excluded (tracked by
   comparing the bench state before and after the press,
   never by reading a hidden value). Nothing here writes
   to the bench: opening, navigating and closing the strip
   only read state, so the bench snapshot is untouched by
   the strip (the only writes are the guidance usage events
   appended to session.guideLog, beside the bench state,
   never inside it).
   INTEGRITY RULE: the strip explains procedure and state
   only. It never reads or reveals a hidden value (the
   true refractive index or the true fringe count at
   the standing angle), never says how far the tally
   is from the true count, and never fills or suggests a
   reading; the only values it repeats are the ones the
   bench itself states openly (the fitted plate and its
   stated wavelength, the power, centring and zero check
   states, the
   student's own tally, and the learner's own recorded
   rows and their stated exclusion causes). The free-ask
   button opens the existing Orbi panel, and guidance
   usage is logged on the session like other lab events.
   Only experiment 94 is affected; every other bench keeps
   its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej94=null,rejSeq94=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess94(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===94&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess94();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function snap94(){
  var s=sess94();if(!s)return null;
  var b=s.bench;
  if(typeof glsExtract!=="function"||typeof gls2Smp!=="function")return null;
  var sm=gls2Smp(b),ex=glsExtract(sm.runs,LAB_GLS.SAMPLES[sm.ix0]);
  return {s:s,b:b,sm:sm,ex:ex,
    finished:!!s.finished,ix:b.ix||0,
    power:!!b.power,on:!!b.power,
    centred:Math.hypot(sm.tx,sm.ty)<=16,zeroSet:!!sm.zeroSet,
    runsN:sm.runs.length,counted:ex.gates.counted,distinct:ex.gates.distinct,
    span:ex.gates.span,
    doneN:b.samples.filter(function(s2){return glsExtract(s2.runs,LAB_GLS.SAMPLES[s2.ix0]).ok;}).length};
}
function gateName94(k){
  if(k==="centre")return G("بوابة التوسيط (النمط خارج الصليب، فالهدب عند موضع العدّ غير موسّطة والعدّ غير صادق)","the centring gate (the pattern stood off the crosshair, so the fringes at the counting mark were not centred and the count was not honest)");
  if(k==="zero")return G("بوابة فحص الصفر (العدّ لم يبدأ من التعامد عند 0.0°، فإزاحة البداية مخلوطة بإزاحة الزاوية)","the zero check gate (the count did not start from normal incidence at 0.0 degrees, so the starting shift is mixed with the shift of the angle)");
  if(k==="range")return G("بوابة حد صيغة العمل (الزاوية تجاوزت 12°، حيث تنحني العلاقة الحقيقية عن خط مربع الزاوية)","the working-form limit gate (the angle passed 12 degrees, where the true relation bends away from the theta squared line)");
  if(k==="reverse")return G("بوابة اتجاه واحد (عُكس اتجاه طاولة الدوران أثناء العدّ، فالهدب المتراجعة لا تُعدّ إلى الأمام)","the one-direction gate (the rotation stage direction was reversed while counting, and retraced fringes cannot be counted forward)");
  if(k==="miscount")return G("بوابة مطابقة العدّ (العدّ لا يطابق الهدب التي انزاحت فعلًا عند الزاوية الواقفة)","the count-matching gate (the count does not match the fringes that actually shifted at the standing angle)");
  if(k==="count")return G("بوابة تقدّم العدّاد والزاوية (العدّاد أو الزاوية لم يتقدّم عن آخر قياس محسوب)","the tally and angle advance gate (the tally or the angle did not advance past the last counted row)");
  if(k==="small")return G("بوابة الحد الأدنى (زاوية أصغر من 4°، فإزاحة الهدب أصغر من أن تحمل قياسًا)","the minimum gate (an angle below 4 degrees, where the fringe shift is too small to carry a measurement)");
  if(k==="nopattern")return G("بوابة غياب الهدب (الليزر مطفأ، فلا هدب على الشاشة والتسجيل مرفوض)","the no-fringes gate (the laser is off, so there are no fringes on the screen and recording is refused)");
  return G("بوابة امتلاء جدول اللوح (بلغ اللوح حده الأقصى من القياسات)","the plate table limit gate (the plate has reached its maximum number of rows)");
}
function gateRemedy94(k){
  if(k==="centre")return G("العلاج إجرائي: اسحب مسماري إمالة المرآة الثابتة حتى يستقر قلب النمط على الصليب، واعمل فحص الصفر من جديد، وعدّ من جديد.","The remedy is procedural: drag the two tilt screws of the fixed mirror until the heart of the pattern rests on the crosshair, do the zero check afresh, and count afresh.");
  if(k==="zero")return G("العلاج إجرائي: أعد اللوح إلى 0.0° على شريط الورنية المكبّر حتى يكون عموديًا على الشعاع، وصفّر العدّاد هناك، ثم أدر وعدّ من جديد.","The remedy is procedural: return the plate to 0.0 degrees on the magnified vernier strip until it stands normal to the beam, reset the tally there, then turn and count afresh.");
  if(k==="range")return G("العلاج إجرائي: سجّل قياساتك عند زوايا بين 4° و12° فقط، فصيغة العمل صادقة حتى هذا الحد.","The remedy is procedural: record your rows at angles between 4 and 12 degrees only, for the working form is honest up to that limit.");
  if(k==="reverse")return G("العلاج إجرائي: أدر اللوح في اتجاه واحد فقط أثناء أي عدّ، وإن تجاوزت زاويتك المستهدفة سجّل عند الزاوية التي وصلتها ولا ترجع.","The remedy is procedural: turn the plate in one direction only during any count, and if you overshoot your target angle, record at the angle you reached and do not go back.");
  if(k==="miscount")return G("العلاج إجرائي: اعمل فحص الصفر من جديد، وأدر طاولة الدوران ببطء شديد، وعدّ بالعدّاد أولًا بأول كل هدبة تعبر الصليب، وسجّل عند زوايا مختارة متباعدة.","The remedy is procedural: do the zero check afresh, turn the rotation stage very slowly, tally each fringe as it crosses the crosshair, and record at well separated chosen angles.");
  if(k==="count")return G("العلاج إجرائي: واصل تدوير اللوح في الاتجاه نفسه وعدّ هدبًا جديدة حتى تتجاوز زاويتك وعدّادك آخر قياس مسجل، ثم سجّل.","The remedy is procedural: keep turning the plate in the same direction and count new fringes until your angle and tally pass the last recorded row, then record.");
  if(k==="small")return G("العلاج إجرائي: واصل تدوير اللوح وعدّ الهدب المنزاحة حتى تتجاوز زاويتك 4°، ثم سجّل.","The remedy is procedural: keep turning the plate and counting the shifting fringes until your angle passes 4 degrees, then record.");
  if(k==="nopattern")return G("العلاج إجرائي: شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية حتى تظهر الهدب، ووسّط النمط واعمل فحص الصفر، ثم عدّ وسجّل.","The remedy is procedural: switch the laser power on at the bench switches in the side menu or at the power supply rocker until the fringes stand, centre the pattern and do the zero check, then count and record.");
  return G("العلاج إجرائي: افتح جدول اللوح من شريط الأدوات واحذف قياسًا لا تحتاجه، أو امسح قياسات اللوح وابدأ من جديد، ثم سجّل.","The remedy is procedural: open the plate table from the tools rail and delete a row you do not need, or clear the rows of the plate and start afresh, then record.");
}
function steps94(sn){
  var ex=sn.ex,sm=sn.sm;
  var names=(typeof LANG!=="undefined"&&LANG==="en")?["Glass plate A · green laser","Glass plate B · helium-neon laser","Glass plate C · red laser"]:["لوح زجاجي أ · ليزر أخضر","لوح زجاجي ب · ليزر هيليوم نيون","لوح زجاجي ج · ليزر أحمر"];
  var steps=[];
  steps.push({id:"overview",txt:G(
    "اللوح قيد القياس: "+names[sn.ix]+" بطول موجي معلن "+sm.plate+" nm وسمك لوح معلن 1.00 mm، اللوح "+(sn.ix+1)+" من 3، ولكل لوح قياساته وزاوية لوحه وعدّاده وتوسيطه وفحص صفره واستخراجه المحفوظة وحدها، ومعامل انكسار الزجاج مخفي حتى الاستخراج. هدف التجربة يتحقق بإكمال أي لوح واحد: خمسة قياسات محسوبة عند زوايا مختلفة بمدى زاوية 5° على الأقل وأكبر زاوية 10° على الأقل به، والمعتمد عند الإنهاء هو قيد القياس وقت الضغط.",
    "The plate in use: the "+names[sn.ix]+" of stated wavelength "+sm.plate+" nm and stated plate thickness 1.00 mm, plate "+(sn.ix+1)+" of 3, and every plate keeps its own preserved rows, plate angle, tally, centring, zero check and extraction, with the refractive index of the glass hidden until the extraction. The goal is satisfied by completing any one plate: five counted rows at distinct angles spanning at least 5 degrees and reaching at least 10 degrees with it, and the plate adopted at the finish is the one in use when you press.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: قياسات اللوح "+(sn.ix+1)+" المسجلة "+sn.runsN+"، منها محسوبة "+sn.counted+" بمدى زاوية "+sn.span.toFixed(1)+"°. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: the recorded rows of plate "+(sn.ix+1)+" are "+sn.runsN+", of which "+sn.counted+" are counted spanning an angle of "+sn.span.toFixed(1)+" degrees. To redo it, leave the lab and enter the experiment afresh.")});
  }else if(!sn.power){
    steps.push({id:"stage",txt:G(
      "خطوة التشغيل: طاقة الليزر مطفأة الآن، فلا هدب على الشاشة والتسجيل مرفوض. شغّلها من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد، ثم وسّط النمط بمسامير الإمالة واعمل فحص الصفر قبل العدّ.",
      "The switching-on step: the laser power is off now, so there are no fringes on the screen and recording is refused. Switch it on at the bench switches in the side menu or at the power supply rocker in the scene, then centre the pattern with the tilt screws and do the zero check before counting.")});
  }else if(!sn.centred){
    steps.push({id:"stage",txt:G(
      "خطوة التوسيط: الهدب موجودة لكن قلب النمط خارج الصليب، فالعدّ الآن غير صادق وأي قياس تسجّله يُستبعد. اسحب مسماري إمالة المرآة الثابتة ببطء، واحدًا في كل مرة، حتى يستقر قلب النمط على الصليب، ثم اعمل فحص الصفر عند 0.0°.",
      "The centring step: the fringes stand, but the heart of the pattern is off the crosshair, so counting now is not honest and any row you record is excluded. Drag the two tilt screws of the fixed mirror slowly, one at a time, until the heart of the pattern rests on the crosshair, then do the zero check at 0.0 degrees.")});
  }else if(!sn.zeroSet){
    steps.push({id:"stage",txt:G(
      "خطوة فحص الصفر: النمط موسّط، لكن العدّ لم يبدأ من التعامد بعد، وإزاحة الهدب في القانون تُعدّ من وضع التعامد. اسحب حول طاولة الدوران حتى تقرأ الورنية المكبّرة 0.0° واللوح عمودي على الشعاع، ثم صفّر العدّاد هناك، وبعدها فقط أدر اللوح وعدّ.",
      "The zero check step: the pattern is centred, but the count has not started from normal incidence yet, and the fringe shift in the law is counted from the normal position. Drag around the rotation stage until the magnified vernier reads 0.0 degrees with the plate normal to the beam, reset the tally there, and only then turn the plate and count.")});
  }else if(!ex.ok){
    steps.push({id:"stage",txt:G(
      "خطوة القياس: فحص الصفر تم وعدّادك عند "+sm.tally+" هدبة. اسحب ببطء حول طاولة الدوران في اتجاه واحد فقط، وعدّ كل هدبة تعبر الصليب بالعدّاد أولًا بأول، واقرأ زاوية اللوح بعينك على شريط الورنية المكبّر، واضغط «تسجيل هذا القياس» عند زوايا مختارة متباعدة بين 4° و12°. قياساتك المحسوبة الآن: "+sn.counted+" من 5، ومدى زاويتها "+sn.span.toFixed(1)+" من 5°.",
      "The measuring step: the zero check is done and your tally stands at "+sm.tally+" fringes. Drag slowly around the rotation stage in one direction only, tally every fringe crossing the crosshair as it passes, read the plate angle with your eye on the magnified vernier strip, and press Record this run at well separated angles you choose between 4 and 12 degrees. Your counted rows now: "+sn.counted+" of 5, spanning an angle of "+sn.span.toFixed(1)+" of 5 degrees.")});
  }else{
    steps.push({id:"stage",txt:G(
      "بيانات هذا اللوح مكتملة: عندك "+sn.counted+" قياسات محسوبة بمدى زاوية "+sn.span.toFixed(1)+"° من قياساتك واستخراجها مفتوح في لوحة الرسم والاستخراج. وقياس إضافي عند زاوية أكبر يدخل نقاط الرسم وميله كالمعتاد.",
      "The data of this plate is complete: you hold "+sn.counted+" counted rows spanning an angle of "+sn.span.toFixed(1)+" degrees from your measurements and its extraction is open in the graph and extraction panel. An extra row at a larger angle enters the points of the graph and its slope as usual.")});
  }
  if(lastRej94){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل في هذا اللوح لم تُحسَب في الاستخراج، والسبب هو سبب البوابة نفسها: "+gateName94(lastRej94.gate)+". "+gateRemedy94(lastRej94.gate),
      "The last record press in this plate did not count in the extraction, and the reason is the gate's own: "+gateName94(lastRej94.gate)+". "+gateRemedy94(lastRej94.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّم اللوح "+(sn.ix+1)+": قياسات مسجلة "+sn.runsN+"، منها محسوبة "+sn.counted+" من 5 بمدى زاوية "+sn.span.toFixed(1)+" من 5°، والاستخراج "+(ex.ok?"مفتوح من قياساتك":"مقفول حتى تكتمل القياسات الخمس المحسوبة بمداها وأكبر زاويتها")+". والألواح المكتملة الآن: "+sn.doneN+" من 3، ويكفي أي واحد منها لهدف التجربة.",
    "Progress of plate "+(sn.ix+1)+": recorded rows "+sn.runsN+", of which "+sn.counted+" are counted of the 5, spanning an angle of "+sn.span.toFixed(1)+" of 5 degrees, and the extraction is "+(ex.ok?"open from your rows":"locked until the five counted rows, their span and their largest angle are complete")+". The plates complete now: "+sn.doneN+" of 3, and any one of them is enough for the goal of the experiment.")});
  if(sn.runsN>=1){
    steps.push({id:"table",txt:G(
      "عندك "+sn.runsN+" من قياسات هذا اللوح في الجدول: افتح لوحة «الجدول» من شريط الأدوات وراجع كل قياس وحالته، فالمستبعد مكتوب بجانبه سبب استبعاده باسمه، واحذف أي قياس لا تريده من زر الحذف بجانبه.",
      "You have "+sn.runsN+" of the rows of this plate in the table: open the Table panel from the tools rail and review every row and its status, for every excluded one has its exclusion cause written beside it by name, and delete any row you do not want with the delete button beside it.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قياسات اللوح قيد القياس بزاوية كل قياس ومربعها وعدّه وحالته، وسبب استبعاد ما استُبعد مكتوبًا باسمه، وزر حذف لكل قياس وزر لمسح قياسات اللوح كلها والبدء من جديد.",
      "The Table panel in the tools rail gathers the rows of the plate in use, each with its angle, its square, its count and its status, the cause of any exclusion written by name, a delete button for every row and a button to clear all the rows of the plate and start afresh.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذا اللوح مفتوح من قياساتك: افتح لوحة «الرسم» واقرأ نقاط إزاحة الهدب N ضد مربع زاوية اللوح θ² من قياساتك المحسوبة، وخطوات الميل والتعويض بأرقامها، ومعامل انكسارك مقابل القيمة الحقيقية.",
    "The extraction of this plate is open from your rows: open the Graph panel and read the points of the fringe shift N against the square of the plate angle, theta squared, from your counted rows, the slope and substitution steps with their numbers, and your refractive index against the true value.")
    :G(
    "استخراج هذا اللوح مقفول حتى تكتمل خمسة قياسات محسوبة بمدى زاوية 5° على الأقل وأكبر زاوية 10° على الأقل به، وعندما يفتح يُحسب من قياساتك أنت داخل لوحة الرسم والاستخراج: النقاط، ومجموعا حواصل الضرب ومربعات مربع الزاوية، والميل، والتعويض بالمعلن حتى معامل الانكسار.",
    "The extraction of this plate is locked until five counted rows spanning at least 5 degrees and reaching at least 10 degrees with it are complete, and when it opens it is computed from your own rows inside the graph and extraction panel: the points, the two sums of products and squares of theta squared, the slope, and the substitution of the stated values up to the refractive index.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذا اللوح مكتمل: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، وتذكّر أن المعتمد هو اللوح المركّب وقت الضغط، فلو أردت اعتماد لوح آخر ركّبه أولًا من قائمة العينات.",
    "This plate is complete: open the Graph panel and press the Finish the experiment and save my result button there, remembering that what is adopted is the plate fitted when you press it, so if you want another plate adopted, fit it first from the sample popover.")
    :G(
    "زر الإنهاء يظهر داخل استخراج اللوح حين تكتمل قياساته الخمس المحسوبة بمداها وأكبر زاويتها، فركّب اللوح المكتمل الذي تريد اعتماد نتيجته واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of a plate when its five counted rows, their span and their largest angle are complete, so fit the completed plate whose result you want adopted and press it from the graph and extraction panel.")});
  return steps;
}
function activeId94(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej94)return "reject";
  return "stage";
}
function sig94(sn){
  return [sn.ix,sn.power?1:0,sn.centred?1:0,sn.zeroSet?1:0,sn.runsN,sn.counted,sn.distinct,
    sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,rejSeq94].join("|");
}
function scheduleGuide94(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide94(false);});
}
function renderGuide94(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap94();if(!sn)return;
  var sg=sig94(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps94(sn),act=activeId94(sn),actIx=0;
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
  var rb=document.getElementById("fs94OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide94(dir){
  var sn=snap94();if(!sn)return;
  var steps=steps94(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide94(true);
}
function openGuide94(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide94(true);
}
function closeGuide94(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide94(true);
}
function toggleGuide94(){
  if(!gEls)return;
  if(gOpen)closeGuide94("rail");else openGuide94();
}
function openPanel94(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:990,button:0}));}catch(e){}
  });
}
function buildStrip94(centre,shell){
  var strip=document.createElement("div");strip.className="fs94g-strip";strip.id="fs94Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs94g-img";
  var main=document.createElement("div");main.className="fs94g-main";
  var head=document.createElement("div");head.className="fs94g-head";
  var title=document.createElement("b");title.className="fs94g-title";
  var count=document.createElement("span");count.className="fs94g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs94g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs94g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs94g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs94g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs94g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs94g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs94g-btn fs94g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs94g-scrim";
  scrim.addEventListener("click",function(){closeGuide94("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide94(-1);});
  next.addEventListener("click",function(){navGuide94(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide94(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel94();});
  close.addEventListener("click",function(){closeGuide94("button");});
}
function ensureGuide94(){
  var shell=document.querySelector("#expStage .fs94-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs94OrbiBtn");
  if(rb&&!rb.getAttribute("data-g94")){
    rb.setAttribute("data-g94","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide94();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs94-centre");
  if(centre&&!centre.querySelector("#fs94Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip94(centre,shell);
    renderGuide94(true);
  }
  var stEl=document.getElementById("glsState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide94();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted plate's
   recorded state before and after a press of the bench's own
   record button. A press that added a counted row landed; a press
   that added an excluded row was refused by the gate named on the
   row itself (centring, zero check, working-form limit, reversal,
   count mismatch, tally advance or minimum); a press that
   added nothing was refused before recording (no fringes
   on the screen, or the plate table is full). Row counts,
   causes and switch booleans only: no refractive index,
   true fringe count or hidden value is read for
   display here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#glsRec"))return;
  var sn0=snap94();if(!sn0)return;
  var preN=sn0.runsN,preOn=sn0.on;
  setTimeout(function(){
    var sn1=snap94();if(!sn1)return;
    if(sn1.runsN>preN){
      var last=sn1.sm.runs[sn1.sm.runs.length-1];
      if(last&&last.counted){
        if(lastRej94){lastRej94=null;rejSeq94++;}
      }else if(last&&last.cause){
        lastRej94={gate:last.cause,t:Date.now()};
        rejSeq94++;
      }
    }
    else if(!sn1.finished){
      lastRej94={gate:preOn?"full":"nopattern",t:Date.now()};
      rejSeq94++;
    }
    else if(lastRej94){lastRej94=null;rejSeq94++;}
    scheduleGuide94();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide94();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide94();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide94("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#glsRec"))scheduleGuide94();
});
try{ensureGuide94();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG94=applyLang;
    applyLang=function(l){
      var r=prevLangG94.apply(this,arguments);
      try{gSig="";ensureGuide94();renderGuide94(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
