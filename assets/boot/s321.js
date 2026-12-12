
"use strict";
/* =====================================================================
   Exp 27 ONLY (Lab System V2, twenty-eighth conversion): Orbi
   inside the lab. The compact Orbi entry in the workspace rail
   now opens a guidance strip instead of jumping straight to the
   chat panel. The strip shows ONE step at a time, and every step
   text is generated at render time from the live state of this
   bench alone: which coil sample is fitted, the effective
   frequency and the held scope setting, whether the displayed
   wave is readable and whether a row recorded now would pass
   the bench's 3 percent admission replay, how many rows the
   fitted sample holds and which extraction stage they have
   reached, whether the extraction is computed, and the gate
   name of the last record press the bench refused (predicted
   from the bench state at the press itself, by the module's
   own gate mirror, and confirmed by the recorded rows not
   changing). Nothing here writes to the bench: opening,
   navigating and closing the strip only read state, so the
   bench snapshot is untouched by the strip (the only writes
   are the guidance usage events appended to session.guideLog,
   beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its resistance, capacitance, sense resistance, supply
   amplitude, generator range and scope settings openly, so
   the strip may repeat those and the learner's own recorded
   rows and computed extraction; it never states a sample's
   hidden inductance, never computes the accepted resonance
   frequency, and never says how close a computed extraction is
   to any target. The free-ask button opens the existing Orbi
   panel (the same shared conversation, whose bench-context
   answers read this same bench through the platform's live
   harvest), and guidance usage is logged on the session like
   other lab events. Only experiment 27 is affected; every
   other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej27=null,rejSeq27=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess27(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===27&&s.bench&&s.bench.samples)?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess27();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf27(b){
  try{
    if(window.ORB_LAB_27&&typeof window.ORB_LAB_27.extract==="function")return window.ORB_LAB_27.extract(b);
  }catch(e){}
  return {ok:false,samples:[],fitted:null};
}
function calcOf27(b){
  try{
    if(window.ORB_LAB_27&&typeof window.ORB_LAB_27.calc==="function")return window.ORB_LAB_27.calc(b);
  }catch(e){}
  return null;
}
function gateOf27(s){
  try{
    if(window.ORB_LAB_27&&typeof window.ORB_LAB_27.gateKey==="function")return window.ORB_LAB_27.gateKey(s);
  }catch(e){}
  return null;
}
function rowsSig27(s){
  try{return JSON.stringify((s.bench.rowsSet||[]).map(function(rs){return (rs||[]).map(function(r){return r.f+":"+r.I0;}).join(",");}));}catch(e){return "";}
}
function snap27(){
  var s=sess27();if(!s)return null;
  var c=calcOf27(s.bench);if(!c)return null;
  var ex=exOf27(s.bench);
  var fit=ex.fitted||{rows:0,stage:"few",done:false,missL:false,missR:false};
  return {s:s,c:c,ex:ex,fit:fit,finished:!!s.finished,
    doneSamples:ex.samples.filter(function(p){return p.done;}).length};
}
function gateName27(k){
  if(k==="clip")return G("بوابة خروج الموجة عن الشاشة (التسجيل مرفوض لأن موجة مقاومة الاستشعار تخرج عن الشاشة عند إعداد الفولت لكل قسم الحالي: قمتها غير مرئية أصلًا، فلا سعة توجد لتُقرأ)","the clipped wave gate (recording is refused because the sense resistor wave runs off the screen at the current volts per division setting: its peak is not even visible, so there is no amplitude in existence to read)");
  if(k==="small")return G("بوابة صغر الموجة (التسجيل مرفوض لأن الموجة أصغر من قسم ونصف عند الإعداد الحالي: عند أصغر تدريج 0.2 قسم يهيمن خطأ التقدير على السعة الصغيرة فيخرج صف التيار بعيدًا عن التيار الحقيقي)","the small wave gate (recording is refused because the wave is smaller than one and a half divisions at the current setting: at the 0.2 division least count the estimation error dominates a small amplitude, so the current row would land far from the true current)");
  if(k==="adm")return G("بوابة صدق التقريب (التسجيل مرفوض لأن سعة الموجة عند هذا التردد والإعداد بعينهما تقع حيث يجعل تقريب 0.2 قسم وحده خطأ التيار أكبر من 3 بالمئة: لا إعداد على سلم الراسم يعرض هذا الصف بصدق عند هذا التردد بعينه)","the rounding honesty gate (recording is refused because the wave amplitude at this exact frequency and setting falls where the 0.2 division rounding alone would put more than 3 percent of error into the current: no setting on the scope's ladder presents this row honestly at this exact frequency)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy27(k){
  if(k==="clip")return G("العلاج إجرائي: أدر مفتاح الفولت لكل قسم الدوّار على واجهة الراسم إلى إعداد أكبر (فولت لكل قسم أعلى) حتى ترى الموجة كاملة داخل الشاشة، ثم سجّل.","The remedy is procedural: turn the rotary volts per division switch on the scope's front panel to a larger setting (more volts per division) until you see the whole wave inside the screen, then record.");
  if(k==="small")return G("العلاج إجرائي: أدر مفتاح الفولت لكل قسم الدوّار على واجهة الراسم إلى إعداد أنعم (فولت لكل قسم أقل) حتى تكبر الموجة عن قسم ونصف، ثم سجّل.","The remedy is procedural: turn the rotary volts per division switch on the scope's front panel to a finer setting (fewer volts per division) until the wave grows beyond one and a half divisions, then record.");
  if(k==="adm")return G("العلاج إجرائي: حرّك التردد هرتزات قليلة بمقبض الضبط الدقيق بجانب البكرة الخشنة (أو غيّر إعداد الفولت لكل قسم)، فإزاحة صغيرة تنقل السعة إلى موضع يقرأ بصدق، ثم سجّل من جديد.","The remedy is procedural: nudge the frequency by a few hertz with the fine tuning knob beside the coarse knob (or change the volts per division setting); a small shift moves the amplitude to a position that reads honestly, then record again.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps27(sn){
  var steps=[];
  var c=sn.c,fit=sn.fit;
  steps.push({id:"overview",txt:G(
    "هذه منصة الرنين في دائرة RLC على التوالي: R معلنة 30 Ω وC معلنة 1.0 µF وملف حثه مخفي ومقاومة استشعار معلنة 10 Ω، يغذيها مولد بسعة معلنة 6.0 V ترددُه يُضبط ببكرة خشنة وبكرة ضبط دقيق ويُقرأ من شاشة المولد نفسه، وراسم إشارات عبر مقاومة الاستشعار وحدها تقرأ منه سعة التيار. تسجّل صفوفًا تحصر قمة التيار من الجانبين، وتحدّد نقطتي نصف القدرة بالاستيفاء بين صفوفك، فتستخرج تردد الرنين من جذر حاصل ضرب تردديهما، والحث الذاتي منه ومن السعة المعلنة.",
    "This is the resonance bench of a series RLC circuit: a stated R of 30 Ω, a stated C of 1.0 µF, a coil of hidden inductance and a stated sense resistor of 10 Ω, fed by a generator of stated amplitude 6.0 V whose frequency is set with a coarse knob and a fine vernier knob and read from the generator's own display, and an oscilloscope across the sense resistor alone from which you read the current amplitude. You record rows bracketing the current peak from both sides, locate the two half power points by interpolating between your rows, and extract the resonance frequency as the square root of the product of their frequencies, and the inductance from it and the stated capacitance.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: أكملت الاستخراج على "+sn.doneSamples+" من العينات كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: you completed the extraction on "+sn.doneSamples+" samples, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(fit.done){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء على هذه العينة: تردد رنينك وحثك الذاتي المستخرجان محسوبان من صفوفك، ولوحة الرسم والاستخراج تعرضهما مع القيمتين المقبولتين ونسبتي الخطأ. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء. وإن أردت مزيدًا من التدريب ركّب عينة أخرى من الصينية وكرر العمل عليها.",
      "The finishing step on this sample: your extracted resonance frequency and inductance are computed from your rows, and the graph and extraction panel shows them with the two accepted values and the two percentage errors. Open the Graph and extraction panel, read your result, then press the finish button. For more practice, fit another sample from the tray and repeat the work on it.")});
  }else if(c.guard==="clip"){
    steps.push({id:"stage",txt:G(
      "خطوة إدخال الموجة في الشاشة: موجة مقاومة الاستشعار تخرج عن الشاشة عند إعداد الفولت لكل قسم الحالي ("+c.vd+" V لكل قسم) عند التردد "+c.fEff+" Hz، فلا يمكن قراءة قمتها. أدر مفتاح الراسم الدوّار إلى إعداد أكبر حتى ترى الموجة كاملة. تذكّر أن المنصة تعيد ضبط الإعداد تلقائيًا عند كل تغيير للتردد، فهذا الوضع يأتي من تدويرك المفتاح بنفسك بعد آخر تغيير.",
      "The wave framing step: the sense resistor wave runs off the screen at the current volts per division setting ("+c.vd+" V per division) at the frequency "+c.fEff+" Hz, so its peak cannot be read. Turn the scope's rotary switch to a larger setting until you see the whole wave. Remember that the bench re-ranges the setting automatically at every frequency change, so this state comes from your own turn of the switch after the last change.")});
  }else if(c.guard==="small"){
    steps.push({id:"stage",txt:G(
      "خطوة تكبير الموجة: الموجة أصغر من قسم ونصف عند إعداد الفولت لكل قسم الحالي ("+c.vd+" V لكل قسم) عند التردد "+c.fEff+" Hz، فلا تُقرأ بصدق عند أصغر تدريج 0.2 قسم. أدر مفتاح الراسم الدوّار إلى إعداد أنعم حتى تكبر الموجة، ثم سجّل.",
      "The wave growing step: the wave is smaller than one and a half divisions at the current volts per division setting ("+c.vd+" V per division) at the frequency "+c.fEff+" Hz, so it cannot be read honestly at the 0.2 division least count. Turn the scope's rotary switch to a finer setting until the wave grows, then record.")});
  }else if(c.errPct>3){
    steps.push({id:"stage",txt:G(
      "خطوة نقل السعة إلى موضع صادق: عند التردد "+c.fEff+" Hz والإعداد الحالي تقع سعة الموجة حيث يجعل تقريب 0.2 قسم وحده خطأ التيار أكبر من 3٪، فالتسجيل مرفوض هنا بعينه. حرّك التردد هرتزات قليلة بمقبض الضبط الدقيق، أو غيّر إعداد الفولت لكل قسم، ثم سجّل من جديد.",
      "The honest position step: at the frequency "+c.fEff+" Hz and the current setting, the wave amplitude falls where the 0.2 division rounding alone would put more than 3 percent of error into the current, so recording is refused at this exact spot. Nudge the frequency by a few hertz with the fine tuning knob, or change the volts per division setting, then record again.")});
  }else if(fit.stage==="few"){
    steps.push({id:"stage",txt:G(
      "خطوة المسح والحصر: على العينة المركبة "+(c.ix+1)+" سجلت "+fit.rows+" من 7 صفوف على الأقل يحتاجها الاستخراج، والتردد الفعّال الآن "+c.fEff+" Hz والموجة مقروءة والتسجيل يقبل هنا. امسح بخطوات واسعة أولًا حتى ترى أين تقفز القمة، ثم سجّل في الاتجاهين حولها.",
      "The scanning and bracketing step: on the fitted sample "+(c.ix+1)+" you have recorded "+fit.rows+" of the at least 7 rows the extraction needs; the effective frequency is now "+c.fEff+" Hz, the wave is readable and recording is accepted here. Scan with wide steps first until you see where the peak jumps, then record in both directions around it.")});
  }else if(fit.stage==="edge"){
    steps.push({id:"stage",txt:G(
      "خطوة تجاوز الطرف: أعلى صفوفك يقف عند طرف مدى تردداتك المسجلة على العينة المركبة "+(c.ix+1)+"، فالقمة لم تُحصر بعد ولا يعرف الاستخراج إن كان التيار سينخفض بعدها. واصل التسجيل أبعد من ذلك الطرف حتى يبدأ التيار في الانخفاض.",
      "The beyond the edge step: your highest row stands at the edge of your recorded frequency range on the fitted sample "+(c.ix+1)+", so the peak is not bracketed yet and the extraction cannot know whether the current falls past it. Keep recording beyond that end until the current starts falling.")});
  }else if(fit.stage==="half"){
    steps.push({id:"stage",txt:G(
      "خطوة إكمال الانخفاض: القمة محصورة على العينة المركبة "+(c.ix+1)+"، لكن التيار لم ينخفض بعد دون القمة مقسومة على الجذر التربيعي لاثنين في "+(fit.missL&&fit.missR?"الجانبين":fit.missL?"الجانب الأيسر":"الجانب الأيمن")+"، فنقطة نصف القدرة هناك غير موجودة بعد. واصل التسجيل أبعد عن القمة في ذلك الجانب حتى ينخفض التيار بما يكفي.",
      "The completing the fall step: the peak is bracketed on the fitted sample "+(c.ix+1)+", but the current has not yet fallen below the peak divided by the square root of two on "+(fit.missL&&fit.missR?"both sides":fit.missL?"the left side":"the right side")+", so the half power point there does not exist yet. Keep recording further from the peak on that side until the current falls far enough.")});
  }else if(fit.stage==="peakgap"){
    steps.push({id:"stage",txt:G(
      "خطوة تثبيت القمة: أعلى صف عندك على العينة المركبة "+(c.ix+1)+" ليس مثبّتًا بصفوف ضمن 50 Hz من جانبيه، ومستوى القمة الذي تُبنى عليه نقطتا نصف القدرة يأتي من هذا الصف نفسه. سجّل صفوفًا ضمن 50 Hz منه في الجانب الفارغ، ومقبض الضبط الدقيق يساعدك على الوقوف على الترددات البينية.",
      "The pinning the peak step: your highest row on the fitted sample "+(c.ix+1)+" is not pinned by rows within 50 Hz on both of its sides, and the peak level that both half power points are built on comes from this row itself. Record rows within 50 Hz of it on the empty side; the fine tuning knob helps you stand on the in-between frequencies.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة تضييق الاستيفاء: نقطتا نصف القدرة موجودتان على العينة المركبة "+(c.ix+1)+"، لكن في أحد الجانبين يتباعد الصفان المحيطان بنقطة الانخفاض أكثر من 50 Hz، فلا يحدد الاستيفاء موضع النقطة بصدق. سجّل صفوفًا إضافية بينهما، أقرب إلى موضع الانخفاض، حتى يضيق الفاصل إلى 50 Hz أو أقل.",
      "The narrowing the interpolation step: both half power points exist on the fitted sample "+(c.ix+1)+", but on one side the two rows around the fall are more than 50 Hz apart, so the interpolation cannot locate the point honestly. Record extra rows between them, closer to where the fall happens, until the gap narrows to 50 Hz or less.")});
  }
  if(lastRej27){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName27(lastRej27.gate)+". "+gateRemedy27(lastRej27.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName27(lastRej27.gate)+". "+gateRemedy27(lastRej27.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: على العينة المركبة "+(c.ix+1)+" سجلت "+fit.rows+" قراءة، ومرحلة استخراجها "+(fit.done?"مكتملة ومحسوبة من صفوفك":fit.rows<7?"في جمع الصفوف السبعة":"في حصر القمة ونقطتي نصف القدرة")+"، وعينات أكملت استخراجها "+sn.doneSamples+" من 3، وإكمال أي عينة واحدة يحقق هدف التجربة.",
    "Your progress: on the fitted sample "+(c.ix+1)+" you have recorded "+fit.rows+" readings, and its extraction stage is "+(fit.done?"complete and computed from your rows":fit.rows<7?"gathering the seven rows":"bracketing the peak and the two half power points")+", and the samples whose extraction you have completed are "+sn.doneSamples+" of 3, and completing any one sample achieves the goal of the experiment.")});
  if(fit.rows){
    steps.push({id:"table",txt:G(
      "عندك "+fit.rows+" قراءة مسجلة على العينة المركبة: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف: ترددك الفعّال وجهد الاستشعار الملتقط من سعة الموجة وسعة التيار المحسوبة منه بقسمة الجهد على مقاومة الاستشعار 10 Ω. تذكّر أن البيانات المعروضة تخص العينة المركبة الآن وحدها: بدّل العينة من الصينية أعلى يسار المشهد لعرض بيانات عينة أخرى، فلكل عينة قراءاتها المحفوظة.",
      "You have "+fit.rows+" recorded readings on the fitted sample: open the Table panel from the tools rail and review every row: your effective frequency, the sense voltage captured from the wave amplitude, and the current amplitude computed from it by dividing the voltage by the 10 Ω sense resistance. Remember that the data shown belongs to the fitted sample alone: fit another sample from the tray at the top left of the scene to see its data, for each sample keeps its own readings.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قراءات العينة المركبة: كل صف فيه ترددك الفعّال وسعة موجة مقاومة الاستشعار التي التقطها زر التسجيل عند أصغر تدريج الأداة والتيار المحسوب منها. لا يوجد ما تكتبه بيدك: قراءة الشاشة في لحظة التسجيل هي القياس نفسه.",
      "The Table panel in the tools rail gathers the readings of the fitted sample: every row carries your effective frequency, the sense resistor wave amplitude the record button captured at the instrument's least count, and the current computed from it. There is nothing to type: reading the screen at the instant of recording is the measurement itself.")});
  }
  steps.push({id:"verdict",txt:fit.done?G(
    "استخراجك محسوب على هذه العينة: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: قمتك المقيسة، ونقطتي نصف القدرة المستوفتين من صفوفك، وتردد رنينك وهو جذر حاصل ضرب الترددين، والتردد المقبول ونسبة خطأ ترددك، وحثك المحسوب من ترددك والسعة المعلنة، والحث المقبول ونسبة خطأ حثك.",
    "Your extraction is computed on this sample: open the Graph and extraction panel and read it with your numbers: your measured peak, the two half power points interpolated from your rows, your resonance frequency, which is the square root of the product of the two frequencies, the accepted frequency and your frequency's percentage error, your inductance computed from your frequency and the stated capacitance, the accepted inductance and your inductance's percentage error.")
    :G(
    "لوحة الرسم والاستخراج ترسم I0 مقابل f من صفوفك وتعلّم قمتك، لكن استخراجها النهائي مقفل على هذه العينة حتى تكتمل شروطه: سبعة صفوف على الأقل، وقمة محصورة ومثبّتة، وانخفاض دون مستوى نصف القدرة في الجانبين بصفوف متقاربة. استخراج مبني على استيفاء واسع أو قمة غير مثبّتة يكذب موضع الرنين، ولهذا ترفض المنصة فتحه قبله وتسمّي ما ينقصك.",
    "The graph and extraction panel plots I0 against f from your rows and marks your peak, but its final extraction is locked on this sample until its conditions are complete: at least seven rows, a bracketed and pinned peak, and a fall below the half power level on both sides with close rows. An extraction built on a wide interpolation or an unpinned peak lies about the position of the resonance, which is why the bench refuses to open it before that and names what you are missing.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :fit.done?G(
    "بياناتك مكتملة على هذه العينة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من قراءاتك أنت.",
    "Your data is complete on this sample: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own readings.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين يكتمل الاستخراج على عينة واحدة على الأقل، فأكمل ما تبقى واضغطه من لوحة الاستخراج.",
    "The finish button appears inside the graph and extraction panel when the extraction is complete on at least one sample, so complete what remains and press it from the extraction panel.")});
  return steps;
}
function activeId27(sn){
  if(sn.finished)return "finish";
  if(sn.fit.done)return "finish";
  if(lastRej27)return "reject";
  return "stage";
}
function sig27(sn){
  return [sn.c.ix,sn.c.fEff,sn.c.vd,sn.c.guard,sn.c.errPct>3?1:0,
    sn.ex.samples.map(function(p){return p.rows+":"+p.stage;}).join(","),
    sn.finished?1:0,rejSeq27].join("|");
}
function scheduleGuide27(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide27(false);});
}
function renderGuide27(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap27();if(!sn)return;
  var sg=sig27(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps27(sn),act=activeId27(sn),actIx=0;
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
  var rb=document.getElementById("fs27OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide27(dir){
  var sn=snap27();if(!sn)return;
  var steps=steps27(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide27(true);
}
function openGuide27(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide27(true);
}
function closeGuide27(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide27(true);
}
function toggleGuide27(){
  if(!gEls)return;
  if(gOpen)closeGuide27("rail");else openGuide27();
}
function openPanel27(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:928,button:0}));}catch(e){}
  });
}
function buildStrip27(centre,shell){
  var strip=document.createElement("div");strip.className="fs27g-strip";strip.id="fs27Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs27g-img";
  var main=document.createElement("div");main.className="fs27g-main";
  var head=document.createElement("div");head.className="fs27g-head";
  var title=document.createElement("b");title.className="fs27g-title";
  var count=document.createElement("span");count.className="fs27g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs27g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs27g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs27g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs27g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs27g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs27g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs27g-btn fs27g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs27g-scrim";
  scrim.addEventListener("click",function(){closeGuide27("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide27(-1);});
  next.addEventListener("click",function(){navGuide27(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide27(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel27();});
  close.addEventListener("click",function(){closeGuide27("button");});
}
function ensureGuide27(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[27])return;
  var shell=document.querySelector("#expStage .fs27-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs27OrbiBtn");
  if(rb&&!rb.getAttribute("data-g27")){
    rb.setAttribute("data-g27","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide27();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs27-centre");
  if(centre&&!centre.querySelector("#fs27Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip27(centre,shell);
    renderGuide27(true);
  }
  var stEl=document.getElementById("rlc2State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide27();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#rlc2Record"))return;
  var sn0=snap27();if(!sn0)return;
  var preSig=rowsSig27(sn0.s);
  var predicted=sn0.finished?null:gateOf27(sn0.s);
  setTimeout(function(){
    var sn1=snap27();if(!sn1)return;
    if(rowsSig27(sn1.s)!==preSig){
      if(lastRej27){lastRej27=null;rejSeq27++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej27={gate:predicted,t:Date.now()};rejSeq27++;
    }
    else if(lastRej27){lastRej27=null;rejSeq27++;}
    scheduleGuide27();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide27();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide27();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide27("escape");
});
try{ensureGuide27();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG27=applyLang;
    applyLang=function(l){
      var r=prevLangG27.apply(this,arguments);
      try{gSig="";ensureGuide27();renderGuide27(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
