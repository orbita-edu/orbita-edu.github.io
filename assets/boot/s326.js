
"use strict";
/* =====================================================================
   Exp 50 ONLY (Lab System V2, twenty-ninth conversion): Orbi
   inside the lab. The compact Orbi entry in the workspace rail
   now opens a guidance strip instead of jumping straight to the
   chat panel. The strip shows ONE step at a time, and every step
   text is generated at render time from the live state of this
   bench alone: which galvanometer sample is fitted, the power
   state, the stated source setting and the reversing switch
   position, the needle's resting deflection, how many rows and
   distinct currents the fitted sample holds, whether its figure
   of merit is extracted, how far its stage 2 has come (boxes
   set, meters fitted, tests captured, meters compared), whether
   the extraction is computed, and the gate name of the last
   press the bench refused (predicted from the bench state at
   the press itself, by the module's own gate mirrors, and
   confirmed by the recorded state not changing). Nothing here
   writes to the bench: opening, navigating and closing the
   strip only read state, so the bench snapshot is untouched by
   the strip (the only writes are the guidance usage events
   appended to session.guideLog, beside the bench state, never
   inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its source settings, its coil resistance, its ammeter and
   voltmeter ranges and its test points openly, so the strip
   may repeat those and the learner's own recorded rows,
   measured figure of merit and computed extraction; it never
   states a sample's hidden figure of merit, never computes
   the correct shunt or multiplier, and never says how close a
   computed extraction is to any target. The free-ask button
   opens the existing Orbi panel (the same shared conversation,
   whose bench-context answers read this same bench through
   the platform's live harvest), and guidance usage is logged
   on the session like other lab events. Only experiment 50 is
   affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej50=null,rejSeq50=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess50(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===50&&s.bench&&s.bench.samples)?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess50();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf50(b){
  try{
    if(window.ORB_LAB_50&&typeof window.ORB_LAB_50.extract==="function")return window.ORB_LAB_50.extract(b);
  }catch(e){}
  return {ok:false,samples:[],fitted:null};
}
function calcOf50(b){
  try{
    if(window.ORB_LAB_50&&typeof window.ORB_LAB_50.calc==="function")return window.ORB_LAB_50.calc(b);
  }catch(e){}
  return null;
}
function gateOf50(s){
  try{
    if(window.ORB_LAB_50&&typeof window.ORB_LAB_50.gateKey==="function")return window.ORB_LAB_50.gateKey(s);
  }catch(e){}
  return null;
}
function fitGateOf50(b){
  try{
    if(window.ORB_LAB_50&&typeof window.ORB_LAB_50.fitKey==="function")return window.ORB_LAB_50.fitKey(b);
  }catch(e){}
  return null;
}
function cmpGateOf50(b){
  try{
    if(window.ORB_LAB_50&&typeof window.ORB_LAB_50.compareKey==="function")return window.ORB_LAB_50.compareKey(b);
  }catch(e){}
  return null;
}
function stateSig50(s){
  try{return JSON.stringify({r:s.bench.rowsSet||[],s2:s.bench.s2Set||[]});}catch(e){return "";}
}
function snap50(){
  var s=sess50();if(!s)return null;
  var c=calcOf50(s.bench);if(!c)return null;
  var ex=exOf50(s.bench);
  var fit=ex.fitted||{rows:0,distinct:0,stage:"s1",done:false,kL:null};
  return {s:s,c:c,ex:ex,fit:fit,finished:!!s.finished,
    doneSamples:ex.samples.filter(function(p){return p.done;}).length};
}
function gateName50(k){
  if(k==="off")return G("بوابة الطاقة المطفأة (التسجيل مرفوض لأن مفتاح الطاقة على واجهة المصدر مطفأ: لا تيار يمر في ملف الجلفانومتر أصلًا، فالإبرة عند الصفر ولا انحراف يوجد ليُقرأ)","the power off gate (recording is refused because the power switch on the source's front panel is off: no current passes through the galvanometer coil at all, so the needle rests at zero and there is no deflection in existence to read)");
  if(k==="zero")return G("بوابة الانحراف الصفري (التسجيل مرفوض لأن الانحراف المعروض مقداره صفر: صف بلا انحراف لا يحمل قياسًا ولا يدخل في ميل الخط)","the zero deflection gate (recording is refused because the displayed deflection is zero: a row with no deflection carries no measurement and plays no part in the slope of the line)");
  if(k==="sh0")return G("بوابة صندوق الشنت الصفري (التركيب مرفوض لأن عجلات صندوق الشنت ما زالت كلها على الصفر: لا قيمة مضبوطة ليُركَّب بها الشنت)","the zero shunt box gate (fitting is refused because the shunt box's dials are all still at zero: there is no set value to fit the shunt with)");
  if(k==="rm0")return G("بوابة صندوق المضاعف الصفري (التركيب مرفوض لأن عجلات صندوق المضاعف ما زالت كلها على الصفر: لا قيمة مضبوطة ليُركَّب بها المضاعف)","the zero multiplier box gate (fitting is refused because the multiplier box's dials are all still at zero: there is no set value to fit the multiplier with)");
  if(k==="nocapA")return G("بوابة قراءة اختبار التيار غير الملتقطة (المقارنة مرفوضة لأن قراءة اختبار التيار لم تُلتقط بعد من إبرتيه: المقارنة تحتاج القراءة الملتقطة بعينها لا تقديرًا لها)","the uncaptured current test gate (comparing is refused because the current test reading has not been captured yet from its two needles: the comparison needs the captured reading itself, not an estimate of it)");
  if(k==="nocapV")return G("بوابة قراءة اختبار الجهد غير الملتقطة (المقارنة مرفوضة لأن قراءة اختبار الجهد لم تُلتقط بعد من إبرتيه: المقارنة تحتاج القراءة الملتقطة بعينها لا تقديرًا لها)","the uncaptured voltage test gate (comparing is refused because the voltage test reading has not been captured yet from its two needles: the comparison needs the captured reading itself, not an estimate of it)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy50(k){
  if(k==="off")return G("العلاج إجرائي: اضغط مفتاح الطاقة على واجهة جهاز المصدر في المشهد (الروكر بجانب شاشته)، فتضيء شاشته ويمر إعداده في الجلفانومتر، ثم اقرأ الانحراف وسجّل.","The remedy is procedural: press the power switch on the front panel of the source unit in the scene (the rocker beside its display); its display lights and its setting passes through the galvanometer, then read the deflection and record.");
  if(k==="zero")return G("العلاج إجرائي: اختر إعداد مصدر أعلى ببكرة الاختيار، أو راجع مفتاح الطاقة ومفتاح العكس، حتى يستقر المؤشر على انحراف غير صفري، ثم سجّل.","The remedy is procedural: choose a higher source setting with the selector knob, or check the power switch and the reversing switch, until the needle rests on a nonzero deflection, then record.");
  if(k==="sh0")return G("العلاج إجرائي: احسب الشنت من معامل جدارتك واضبط عجلات صندوق الشنت في مشهد المرحلة الثانية على قيمتك (المس العجلة خطوة أو اسحبها دائريًا)، ثم اضغط زر التركيب من جديد.","The remedy is procedural: work out the shunt from your figure of merit and set the shunt box's dials in the stage 2 scene to your value (tap a dial to step it or drag it in a circle), then press the fit button again.");
  if(k==="rm0")return G("العلاج إجرائي: احسب المضاعف من معامل جدارتك واضبط عجلات صندوق المضاعف في مشهد المرحلة الثانية على قيمتك، ثم اضغط زر التركيب من جديد.","The remedy is procedural: work out the multiplier from your figure of merit and set the multiplier box's dials in the stage 2 scene to your value, then press the fit button again.");
  if(k==="nocapA")return G("العلاج إجرائي: اضغط زر «التقاط قراءة اختبار التيار من الإبر» في لوحة المرحلة الثانية فيلتقط انحراف عدّادك المحوّل وقراءة أميتر العدة كما هما معروضان، ثم قارن.","The remedy is procedural: press the «Capture the current test reading from the needles» button in the stage 2 panel and it captures your converted meter's deflection and the kit ammeter's reading as displayed, then compare.");
  if(k==="nocapV")return G("العلاج إجرائي: اضغط زر «التقاط قراءة اختبار الجهد من الإبر» في لوحة المرحلة الثانية فيلتقط انحراف عدّادك المحوّل وقراءة فولتميتر العدة كما هما معروضان، ثم قارن.","The remedy is procedural: press the «Capture the voltage test reading from the needles» button in the stage 2 panel and it captures your converted meter's deflection and the kit voltmeter's reading as displayed, then compare.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps50(sn){
  var steps=[];
  var c=sn.c,fit=sn.fit;
  steps.push({id:"overview",txt:G(
    "هذه منصة توصيف الجلفانومتر ذي الملف المتحرك والصفر المركزي: مصدر ميكروأمبير معلن إعداداته من 10 إلى 50 µA ببكرة اختيار ومفتاح طاقة، ومفتاح عكس يقلب اتجاه التيار في الملف، وجلفانومتر تدريجه من −50 إلى +50 قسمًا بأصغر تدريج قسم واحد، ومقاومة ملف معلنة 100 Ω. في المرحلة الأولى تقيس معامل جدارة العينة المركبة من ميل صفوفك، وفي المرحلة الثانية تحسب منها شنت أميتر مداه 1 A ومضاعف فولتميتر مداه 10 V وتضبطهما على صندوقين عشريين وتختبر عدّاديك المحوّلين عند 0.8 A و8 V ضد عدّادي العدة.",
    "This is the characterization bench of the centre-zero moving-coil galvanometer: a stated microampere source whose settings run from 10 to 50 µA with a selector knob and a power switch, a reversing switch that flips the direction of the current in the coil, a galvanometer whose scale runs from −50 to +50 divisions with a least count of one division, and a stated coil resistance of 100 Ω. In stage 1 you measure the fitted sample's figure of merit from the slope of your rows; in stage 2 you work out from it a shunt for an ammeter of range 1 A and a multiplier for a voltmeter of range 10 V, set them on two decade boxes, and test your converted meters at 0.8 A and 8 V against the kit meters.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: أكملت الاستخراج على "+sn.doneSamples+" من العينات كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: you completed the extraction on "+sn.doneSamples+" samples, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(fit.done){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء على هذه العينة: معامل جدارتك وقراءتا عدّاديك المحوّلين ونسب الفرق كلها محسوبة من قياساتك، ولوحة المرحلة الثانية تعرضها مع القيم المقبولة. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك في قسم المرحلة الثانية ثم اضغط زر الإنهاء. وإن أردت مزيدًا من التدريب ركّب عينة أخرى من الصينية وكرر العمل عليها.",
      "The finishing step on this sample: your figure of merit, your two converted meter readings and the percentage differences are all computed from your measurements, and the stage 2 panel shows them with the accepted values. Open the Graph and extraction panel, read your result in its stage 2 section, then press the finish button. For more practice, fit another sample from the tray and repeat the work on it.")});
  }else if(fit.stage==="ready"){
    steps.push({id:"stage",txt:G(
      "خطوة المقارنة على العينة المركبة "+(c.ix+1)+": عدّاداك المحوّلان مركّبان وقراءتا الاختبارين ملتقطتان من الإبر. افتح لوحة «الرسم والاستخراج» وانزل إلى المرحلة الثانية واضغط زر «مقارنة العدّادين المحوّلين بالمرجعيين» فتحسب المنصة قراءتي عدّاديك من انحرافيك ومدييهما المعلنين وتقارنهما بقراءتي عدّادي العدة الملتقطتين.",
      "The comparison step on the fitted sample "+(c.ix+1)+": your converted meters are fitted and both test readings are captured from the needles. Open the Graph and extraction panel, go down to stage 2 and press the «Compare the converted meters with the references» button, and the bench works out your meters' readings from your deflections and their stated ranges and compares them with the captured kit meter readings.")});
  }else if(fit.stage==="fitted"){
    steps.push({id:"stage",txt:G(
      "خطوة التقاط الاختبارين على العينة المركبة "+(c.ix+1)+": الشنت والمضاعف اللذان ضبطتهما مركّبان، وانحرافا الاختبارين ظاهران على عدّاديك المحوّلين في مشهد المرحلة الثانية، وقراءتا عدّادي العدة على واجهتيهما. التقط قراءة اختبار التيار بزرّها وقراءة اختبار الجهد بزرّها: كل زر يلتقط الانحراف المعروض وقراءة عدّاد العدة المعروضة بعينهما عند أصغر تدريج كل أداة.",
      "The capturing the tests step on the fitted sample "+(c.ix+1)+": the shunt and multiplier you set are fitted, the two test deflections show on your converted meters in the stage 2 scene, and the kit meters' readings are on their faces. Capture the current test reading with its button and the voltage test reading with its button: each captures the displayed deflection and the displayed kit reading themselves, each at its instrument's least count.")});
  }else if(fit.stage==="open"){
    steps.push({id:"stage",txt:G(
      "خطوة حساب التحويلين على العينة المركبة "+(c.ix+1)+": معامل جدارتك المقاس "+(fit.kL?fit.kL.toFixed(3):"")+" µA لكل قسم، فتيار انحرافها الكامل 50 قسمًا في معامل جدارتك. احسب الشنت لمدى 1 A والمضاعف لمدى 10 V من العلاقتين المعروضتين في لوحة المرحلة الثانية، منتبهًا لتحويل الميكروأمبير إلى أمبير، واضبط قيمتيك على عجلات الصندوقين في مشهد المرحلة الثانية ثم اضغط زر التركيب والاختبار.",
      "The working out the conversions step on the fitted sample "+(c.ix+1)+": your measured figure of merit is "+(fit.kL?fit.kL.toFixed(3):"")+" µA per division, so its full scale current is 50 divisions times your figure of merit. Work out the shunt for the 1 A range and the multiplier for the 10 V range from the two relations shown in the stage 2 panel, watching the microampere to ampere conversion, set your two values on the dials of the two boxes in the stage 2 scene, then press the fit and test button.")});
  }else if(!c.on){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل الطاقة: مفتاح الطاقة على واجهة المصدر مطفأ، فشاشة المصدر مظلمة والإبرة عند الصفر والتسجيل متوقف. اضغط الروكر بجانب شاشة المصدر في المشهد حتى يعمل، ثم اختر إعدادًا ببكرة الاختيار واقرأ الانحراف.",
      "The switching the power on step: the power switch on the source's front panel is off, so the source display is dark, the needle rests at zero and recording is paused. Press the rocker beside the source's display in the scene until it is on, then choose a setting with the selector knob and read the deflection.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة جمع صفوف المرحلة الأولى: على العينة المركبة "+(c.ix+1)+" سجلت "+fit.rows+" صفًا عند "+fit.distinct+" من 4 تيارات مختلفة على الأقل يحتاجها الرسم والمرحلة الثانية، والمصدر الآن عند "+c.srcI+" µA ومفتاح العكس "+(c.rev?"عكسي":"أمامي")+" والإبرة عند "+c.dSigned+" قسم. غيّر الإعداد ببكرة الاختيار وسجّل عند كل إعداد، وجرّب وضع العكس لترى الانحراف نفسه على الجانب الآخر من الصفر.",
      "The gathering stage 1 rows step: on the fitted sample "+(c.ix+1)+" you have recorded "+fit.rows+" rows at "+fit.distinct+" of the at least 4 distinct currents the graph and stage 2 need; the source is now at "+c.srcI+" µA, the reversing switch is "+(c.rev?"Reverse":"Forward")+" and the needle is at "+c.dSigned+" divisions. Change the setting with the selector knob and record at each setting, and try the Reverse position to see the same deflection on the other side of zero.")});
  }
  if(lastRej50){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName50(lastRej50.gate)+". "+gateRemedy50(lastRej50.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName50(lastRej50.gate)+". "+gateRemedy50(lastRej50.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: على العينة المركبة "+(c.ix+1)+" سجلت "+fit.rows+" قراءة عند "+fit.distinct+" تيار مختلف، ومرحلتها "+(fit.done?"مكتملة بمرحلتيها ومحسوبة من قياساتك":fit.stage==="s1"?"في جمع صفوف المرحلة الأولى":"في مرحلتها الثانية")+"، وعينات أكملت استخراجها "+sn.doneSamples+" من 3، وإكمال أي عينة واحدة يحقق هدف التجربة.",
    "Your progress: on the fitted sample "+(c.ix+1)+" you have recorded "+fit.rows+" readings at "+fit.distinct+" distinct currents, and its stage is "+(fit.done?"complete in both stages and computed from your measurements":fit.stage==="s1"?"gathering stage 1 rows":"in its stage 2")+", and the samples whose extraction you have completed are "+sn.doneSamples+" of 3, and completing any one sample achieves the goal of the experiment.")});
  if(fit.rows){
    steps.push({id:"table",txt:G(
      "عندك "+fit.rows+" قراءة مسجلة على العينة المركبة: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف: تيار المصدر المعلن والانحراف الذي التقطه زر التسجيل ووسم وضع مفتاح العكس الذي قِيس فيه. تذكّر قاعدتين من قواعد هذه المنصة: الاستخراج يجري على مقادير الانحراف فصفوف الوضعين ترقد على الخط نفسه، وتسجيل صف جديد أو حذف صف يعيد ضبط مرحلة هذه العينة الثانية لأن الشنت والمضاعف محسوبان من ميل قد يتغير.",
      "You have "+fit.rows+" recorded readings on the fitted sample: open the Table panel from the tools rail and review every row: the stated source current, the deflection the record button captured, and the tag of the reversing switch position it was measured in. Remember two rules of this bench: the extraction runs on the deflection magnitudes, so rows from both positions lie on the same line; and recording a new row or deleting one resets this sample's stage 2, because the shunt and multiplier are computed from a slope that may change.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قراءات العينة المركبة: كل صف فيه تيار المصدر المعلن والانحراف الذي يلتقطه زر التسجيل عند أصغر تدريج الأداة ووسم وضع مفتاح العكس. لا يوجد ما تكتبه بيدك: قراءة الإبرة في لحظة التسجيل هي القياس نفسه.",
      "The Table panel in the tools rail gathers the readings of the fitted sample: every row carries the stated source current, the deflection the record button captures at the instrument's least count, and the tag of the reversing switch position. There is nothing to type: reading the needle at the instant of recording is the measurement itself.")});
  }
  steps.push({id:"verdict",txt:fit.done?G(
    "استخراجك محسوب على هذه العينة: افتح لوحة «الرسم والاستخراج» وانزل إلى قسم المرحلة الثانية واقرأه بأرقامك: معامل جدارتك المقاس والمقبول ونسبة خطئه، وشنتك ومضاعفك المحسوبين مقابل الصحيحين، وخطوتي حساب قراءتي عدّاديك المحوّلين من انحرافيك ومدييهما، وقراءتي عدّادي العدة ونسبتي الفرق.",
    "Your extraction is computed on this sample: open the Graph and extraction panel, go down to the stage 2 section and read it with your numbers: your measured figure of merit, the accepted one and its percentage error, your calculated shunt and multiplier against the correct ones, the two computation steps of your converted meters' readings from your deflections and their ranges, the kit meters' readings and the two percentage differences.")
    :G(
    "لوحة الرسم والاستخراج ترسم I مقابل d من صفوفك وتُظهر معادلة خط أفضل مطابقة وميله (معامل جدارتك) متى اكتملت أربعة تيارات مختلفة، لكن استخراج المرحلة الثانية النهائي مقفل على هذه العينة حتى يكتمل حسابك وتركيبك والتقاطك ومقارنتك: معامل جدارة من ميل مشكوك فيه يبني شنتًا ومضاعفًا مشكوكًا فيهما، ولهذا ترفض المنصة فتح الإنهاء قبله وتسمّي ما ينقصك.",
    "The graph and extraction panel plots I against d from your rows and shows the best fit line's equation and its slope (your figure of merit) once four distinct currents are complete, but the final stage 2 extraction is locked on this sample until your calculation, fitting, capturing and comparing are complete: a figure of merit from a doubtful slope builds a doubtful shunt and multiplier, which is why the bench refuses to open finishing before that and names what you are missing.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :fit.done?G(
    "بياناتك مكتملة على هذه العينة: افتح لوحة «الرسم والاستخراج» وانزل إلى المرحلة الثانية واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من قراءاتك أنت.",
    "Your data is complete on this sample: open the Graph and extraction panel, go down to stage 2 and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own readings.")
    :G(
    "زر الإنهاء يظهر داخل لوحة المرحلة الثانية حين تكتمل المقارنة على عينة واحدة على الأقل، فأكمل ما تبقى واضغطه من لوحة المرحلة الثانية.",
    "The finish button appears inside the stage 2 panel when the comparison is complete on at least one sample, so complete what remains and press it from the stage 2 panel.")});
  return steps;
}
function activeId50(sn){
  if(sn.finished)return "finish";
  if(sn.fit.done)return "finish";
  if(lastRej50)return "reject";
  return "stage";
}
function sig50(sn){
  return [sn.c.ix,sn.c.on?1:0,sn.c.srcI,sn.c.rev?1:0,sn.c.dSigned,
    sn.ex.samples.map(function(p){return p.rows+":"+p.distinct+":"+p.stage;}).join(","),
    sn.c.fitted?1:0,sn.c.capA?1:0,sn.c.capV?1:0,sn.c.compared?1:0,
    sn.finished?1:0,rejSeq50].join("|");
}
function scheduleGuide50(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide50(false);});
}
function renderGuide50(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap50();if(!sn)return;
  var sg=sig50(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps50(sn),act=activeId50(sn),actIx=0;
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
  var rb=document.getElementById("fs50OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide50(dir){
  var sn=snap50();if(!sn)return;
  var steps=steps50(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide50(true);
}
function openGuide50(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide50(true);
}
function closeGuide50(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide50(true);
}
function toggleGuide50(){
  if(!gEls)return;
  if(gOpen)closeGuide50("rail");else openGuide50();
}
function openPanel50(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:951,button:0}));}catch(e){}
  });
}
function buildStrip50(centre,shell){
  var strip=document.createElement("div");strip.className="fs50g-strip";strip.id="fs50Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs50g-img";
  var main=document.createElement("div");main.className="fs50g-main";
  var head=document.createElement("div");head.className="fs50g-head";
  var title=document.createElement("b");title.className="fs50g-title";
  var count=document.createElement("span");count.className="fs50g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs50g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs50g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs50g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs50g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs50g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs50g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs50g-btn fs50g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs50g-scrim";
  scrim.addEventListener("click",function(){closeGuide50("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide50(-1);});
  next.addEventListener("click",function(){navGuide50(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide50(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel50();});
  close.addEventListener("click",function(){closeGuide50("button");});
}
function ensureGuide50(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[50])return;
  var shell=document.querySelector("#expStage .fs50-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs50OrbiBtn");
  if(rb&&!rb.getAttribute("data-g50")){
    rb.setAttribute("data-g50","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide50();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs50-centre");
  if(centre&&!centre.querySelector("#fs50Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip50(centre,shell);
    renderGuide50(true);
  }
  var stEl=document.getElementById("galv2State");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide50();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  var kind=null;
  if(t.closest("#galv2Record"))kind="record";
  else if(t.closest("#g50Fit"))kind="fit";
  else if(t.closest("#g50Compare"))kind="compare";
  if(!kind)return;
  var sn0=snap50();if(!sn0)return;
  var preSig=stateSig50(sn0.s);
  var predicted=sn0.finished?null:(kind==="record"?gateOf50(sn0.s):kind==="fit"?fitGateOf50(sn0.s.bench):cmpGateOf50(sn0.s.bench));
  setTimeout(function(){
    var sn1=snap50();if(!sn1)return;
    if(stateSig50(sn1.s)!==preSig){
      if(lastRej50){lastRej50=null;rejSeq50++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej50={gate:predicted,t:Date.now()};rejSeq50++;
    }
    else if(lastRej50){lastRej50=null;rejSeq50++;}
    scheduleGuide50();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide50();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide50();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide50("escape");
});
try{ensureGuide50();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG50=applyLang;
    applyLang=function(l){
      var r=prevLangG50.apply(this,arguments);
      try{gSig="";ensureGuide50();renderGuide50(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
