
"use strict";
/* =====================================================================
   Exp 27 ONLY (Lab System V2, twenty-eighth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED27=null;
var PRED_Q={
  ar:"على هذه المنصة رُكّبت عينة ملف حثها الذاتي 40 mH (وهي قيمة يوزّعها مولّد المنصة نفسه)، والمعطيات المعلنة: R = 30 Ω، ومقاومة استشعار 10 Ω موصّلة على التوالي في الحلقة نفسها، وC = 1.0 µF، وسعة مصدر 6.0 V. مسحتَ التردد ببكرتي المولد وحصرتَ قمة منحنى التيار من الجانبين وسجّلتَ الصف الواقف على رأس القمة نفسه، وهو أكبر تيار في المسح كله. ما سعة التيار التي يخزّنها صف القمة هذا؟",
  en:"On this bench a coil sample of inductance 40 mH is fitted (a value the bench's own generator deals), and the stated data are: R = 30 Ω, a sense resistor of 10 Ω wired in series in the same loop, C = 1.0 µF, and a supply amplitude of 6.0 V. You scan the frequency with the generator's two knobs, bracket the peak of the current curve from both sides, and record the row standing at the very top of the peak, the largest current of the whole scan. What current amplitude does that peak row store?"};
var PRED_OPTS=[
  {ar:"سعة التيار في صف القمة 0.150 A",en:"The peak row's current amplitude is 0.150 A"},
  {ar:"سعة التيار في صف القمة 0.200 A",en:"The peak row's current amplitude is 0.200 A"},
  {ar:"سعة التيار في صف القمة 0.106 A",en:"The peak row's current amplitude is 0.106 A"}];
function L27(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is27(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===27&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[27]));}catch(e){return false;}}
function isConverted27(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN27(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c27-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c27-opt'+(PRED27&&PRED27.i===i?" sel":"")+'" data-pred27="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L27("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L27("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c27-locknote" id="exp27LockNote"></p>';
}
function render27(){
  if(!is27()){hide27();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp27Method"),obj=mkCard("exp27Objectives"),princ=mkCard("exp27Principle"),pred=mkCard("exp27Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L27("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L27("لاحظ أجهزة المنصة: مولد دوال شاشته الرقمية تعرض التردد الفعّال، ببكرة خشنة تخطو 10 Hz من 400 إلى 1600 Hz وبكرة ضبط دقيق بجانبها تضيف من −9 إلى +9 Hz بخطوات 1 Hz، ولوحة دائرة عليها R = 30 Ω المعلنة والملف المركّب وC = 1.0 µF المعلنة ومقاومة استشعار 10 Ω، وراسم إشارات موصول عبر مقاومة الاستشعار وحدها بمفتاح فولت لكل قسم دوّار تديره المنصة تلقائيًا عند كل تغيير للتردد، وأصغر تدريج له 0.2 قسم، وصينية عليها ثلاث عينات ملفات.","Note the apparatus of the bench: a function generator whose digital display shows the effective frequency, with a coarse knob stepping 10 Hz from 400 to 1600 Hz and a fine vernier knob beside it adding from −9 to +9 Hz in steps of 1 Hz; a circuit board carrying the stated R = 30 Ω, the fitted coil, the stated C = 1.0 µF and a 10 Ω sense resistor; an oscilloscope connected across the sense resistor alone, with a rotary volts per division switch that the bench turns automatically at every frequency change, whose least count is 0.2 division; and a tray with three coil samples.")+"</li>"
    +"<li>"+L27("امسح الترددات بخطوات واسعة أولًا (كل 100 Hz مثلًا): اسحب البكرة الخشنة بحركة دائرية واضغط «تسجيل القراءة» عند كل وقفة، ولاحظ أين يقفز التيار إلى قمته على شاشة الراسم.","Scan the frequencies with wide steps first (every 100 Hz, for example): drag the coarse knob in a circle and press «Record reading» at each stop, watching where the current jumps to its peak on the scope screen.")+"</li>"
    +"<li>"+L27("حول القمة ضيّق خطواتك إلى 10 أو 20 Hz، واستخدم بكرة الضبط الدقيق للوقوف على ترددات بعينها بين خطوات البكرة الخشنة. فإذا رفضت المنصة صفًا لأن تقريب 0.2 قسم وحده يحرّك تياره أكثر من 3٪ عند هذا التردد والإعداد بعينهما، حرّك التردد هرتزات قليلة بالضبط الدقيق أو غيّر الإعداد وسجّل من جديد.","Around the peak, narrow your steps to 10 or 20 Hz, and use the fine vernier knob to stand on exact frequencies between the coarse knob's steps. If the bench refuses a row because the 0.2 division rounding alone would move its current by more than 3 percent at that exact frequency and setting, nudge the frequency by a few hertz with the vernier or change the setting and record again.")+"</li>"
    +"<li>"+L27("واصل التسجيل في الاتجاهين حتى ينخفض التيار دون قمته مقسومة على الجذر التربيعي لاثنين في كل جانب، وبما لا يقل عن سبعة صفوف: الصفان المحيطان بموضع الانخفاض في كل جانب لا يتباعدان أكثر من 50 Hz، وأعلى صف مثبّت بصفوف ضمن 50 Hz من جانبيه.","Keep recording in both directions until the current falls below its peak divided by the square root of two on each side, with at least seven rows in all: the two rows around the fall on each side no more than 50 Hz apart, and your highest row pinned by rows within 50 Hz on both of its sides.")+"</li>"
    +"<li>"+L27("انزل إلى قسم الرسم والاستخراج: اقرأ ترددي نصف القدرة المستوفيين من صفوفك، فتردد رنينك هو جذر حاصل ضرب الترددين، وحثك الذاتي يأتي منه ومن السعة المعلنة. قارن القيمتين بالمقبولتين ونسبتي الخطأ، ثم اضغط زر الإنهاء لحفظ نتيجتك. إكمال أي عينة واحدة من العينات الثلاث يحقق هدف التجربة، ولكل عينة جدولها ورسمها المحفوظة عند التبديل.","Go down to the graph and extraction section: read the two half power frequencies interpolated from your rows, for your resonance frequency is the square root of the product of the two frequencies, and your inductance comes from it and the stated capacitance. Compare the two values with the accepted ones and the two percentage errors, then press the finish button to save your result. Completing any one of the three samples achieves the goal of the experiment, and each sample keeps its own table and graph when you switch.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L27("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L27("تقرأ التيار من غير أميتر في الدائرة: جهد مقاومة استشعار معلنة 10 Ω على شاشة الراسم يعطيك سعة التيار من قانون أوم، وزر التسجيل يلتقط سعة الموجة المعروضة بعينها عند أصغر تدريج 0.2 قسم، فالرقم المخزّن والذي تُبنى عليه النتائج هو الرقم الذي رأيته على الشاشة نفسه.","Read the current with no ammeter in the circuit: the voltage of a stated 10 Ω sense resistor on the scope screen gives you the current amplitude by Ohm's law, and the record button captures the displayed wave amplitude itself at the 0.2 division least count, so the number stored, and the one the results are built on, is the very number you saw on the screen.")+"</li>"
    +"<li>"+L27("تصطاد قمة بصدق من غير ما تقف عليها: الحصر من الجانبين ونقطتا نصف القدرة تثبّتان موضع القمة من جانبيها الحادين بدقة أعلى من رأسها المسطح، وحاصل ضرب ترددي نصف القدرة يساوي مربع تردد الرنين تمامًا في هذه الدائرة، وبوابات المنصة (صفان حول كل انخفاض لا يتباعدان أكثر من 50 Hz وقمة مثبّتة من جانبيها) هي ما يجعل هذا الاستيفاء صادقًا لا تخمينًا.","Hunt a peak honestly without standing on it: bracketing from both sides and the two half power points fix the peak's position from its steep flanks more precisely than its flat top, and the product of the two half power frequencies equals the square of the resonance frequency exactly in this circuit; the bench's gates (two rows around each fall no more than 50 Hz apart, and a peak pinned on both sides) are what make this interpolation honest rather than a guess.")+"</li>"
    +"<li>"+L27("تشغّل مولدًا وراسمًا بانضباطهما الحقيقي: التردد الفعّال مجموع الخشن والدقيق من مصدر واحد يظهر على شاشة المولد وموجة الراسم والصف المسجل معًا، والراسم يعيد ضبط مداه تلقائيًا عند كل تردد، وصف لا تُقرأ موجته بصدق (خارج الشاشة، أو أصغر من قسم ونصف، أو تقريبها يحرّك التيار أكثر من 3٪) لا يدخل الجدول أصلًا. وبهذا الانضباط يعيد المتعلم المثالي إنتاج تردد الرنين بخطأ لا يتجاوز 1.10٪ والحث الذاتي بخطأ لا يتجاوز 2.23٪ على فضاء التوليد كله.","Work a generator and a scope with their real discipline: the effective frequency is the coarse plus fine sum from one source, shown together on the generator's display, the scope wave and the recorded row; the scope re-ranges itself automatically at every frequency; and a row whose wave cannot be read honestly (off the screen, smaller than one and a half divisions, or its rounding moving the current by more than 3 percent) never enters the table at all. With that discipline, a perfect learner reproduces the resonance frequency with an error of at most 1.10 percent and the inductance with an error of at most 2.23 percent over the whole generation space.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L27("مبدأ العمل","Principle of work")+"</h2><p>"
    +L27("في دائرة RLC على التوالي تكبر المفاعلة الحثية مع التردد وتصغر المفاعلة السعوية معه، وعند تردد واحد تتساوى المفاعلتان فتلغي إحداهما الأخرى تمامًا: لا يبقى أمام المصدر إلا مقاومة الحلقة كلها، وهي هنا R المعلنة زائد مقاومة الاستشعار لأنها على التوالي في الحلقة نفسها، فيمر أكبر تيار ممكن V0 ÷ (R + Rs). وعلى جانبي القمة ينخفض التيار، وعند مستواه مقسومًا على الجذر التربيعي لاثنين تقع نقطتا نصف القدرة، وحاصل ضرب تردديهما يساوي مربع تردد الرنين تمامًا، فمنهما يُستخرج f0 من غير وقوف دقيق على القمة، ومن f0 والسعة المعلنة يأتي الحث الذاتي L لأن f0 يساوي واحدًا على 2π في جذر LC.",
    "In a series RLC circuit the inductive reactance grows with frequency and the capacitive reactance shrinks with it, and at one frequency the two reactances become equal and cancel each other exactly: nothing is left facing the supply but the whole resistance of the loop, here the stated R plus the sense resistance, because it is in series in the same loop, so the largest possible current flows, V0 divided by (R + Rs). On the two sides of the peak the current falls, and at its level divided by the square root of two lie the two half power points, whose frequencies' product equals the square of the resonance frequency exactly, so f0 is extracted from them without standing precisely on the peak; and from f0 and the stated capacitance comes the inductance L, because f0 equals one over 2 pi times the square root of LC.")
    +'</p><div class="c27-formula" dir="ltr">f0 = 1/(2π√(LC)) · f0 = √(f1 · f2) · Imax = V0/(R + Rs)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred27]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred27"));};});
  syncGate();
}
function hide27(){
  ["exp27Method","exp27Objectives","exp27Principle","exp27Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted27(curN27())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c27-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is27()){
    var ok=!!PRED27;
    btn.disabled=!ok;btn.classList.toggle("c27-locked",!ok);
    var note=document.getElementById("exp27LockNote");
    if(note)note.textContent=ok
      ?L27("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L27("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted27(curN27())){btn.disabled=false;btn.classList.remove("c27-locked");}
}
function flashPred(){
  var p=document.getElementById("exp27Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c27-flash");void p.offsetWidth;p.classList.add("c27-flash");
}
function choosePred(i){
  PRED27={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred27=PRED27;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred27=PRED27;}catch(e){}
  render27();
}
function exFromBench27(b){
  try{
    if(window.ORB_LAB_27&&typeof window.ORB_LAB_27.extract==="function")return window.ORB_LAB_27.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp27Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[27]:null;}catch(e){}
  if(rep){try{rep.pred27={i:PRED27.i,correct:PRED27.correct,choiceAr:PRED27.choiceAr,choiceEn:PRED27.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred27=PRED27;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench27(s.bench);
      if(ex&&ex.ok&&ex.doneSample){
        var r=ex.doneSample;
        meas=L27("نتيجتك المقاسة في الجلسة دي: أعلى صفوفك على العينة "+(r.ix+1)+" بلغ "+r.Imax.toFixed(3)+" A عند "+r.peakF+" Hz، ومن نقطتي نصف القدرة المستوفتين من صفوفك جاء تردد رنينك "+r.f0L.toFixed(0)+" Hz وحثك الذاتي "+r.LmH.toFixed(1)+" mH بنسبة خطأ "+r.errL.toFixed(1)+"٪.",
          "Your measured outcome in this session: your highest row on sample "+(r.ix+1)+" reached "+r.Imax.toFixed(3)+" A at "+r.peakF+" Hz, and from the two half power points interpolated from your rows your resonance frequency came out as "+r.f0L.toFixed(0)+" Hz and your inductance "+r.LmH.toFixed(1)+" mH, a percentage error of "+r.errL.toFixed(1)+"%.");
      }
    }
  }catch(e){}
  var verdict=PRED27.correct
    ?L27("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. عند الرنين تلغي المفاعلتان إحداهما الأخرى، فلا يواجه المصدر إلا مقاومة الحلقة كلها R + Rs = 40 Ω، فيكون أكبر تيار هو 6.0 ÷ 40 = 0.150 A، وهو الرقم الذي يخزّنه صف القمة بعينه عبر مسار تسجيل المنصة (قمة موجة الاستشعار 3.0 أقسام عند إعداد 0.5 V لكل قسم، فجهد الاستشعار 1.5 V والتيار 1.5 ÷ 10).",
      "Verdict on your prediction: it agrees with the law of the bench. At resonance the two reactances cancel each other, so the source faces only the whole loop resistance R + Rs = 40 Ω, and the largest current is 6.0 / 40 = 0.150 A, the very number the peak row stores through the bench's record path (the sense wave's peak is 3.0 divisions at the 0.5 V per division setting, so the sense voltage is 1.5 V and the current is 1.5 / 10).")
    :PRED27.i===1
    ?L27("والحكم على توقعك: 0.200 A هي غلطة نسيان مقاومة الاستشعار: قسمتَ سعة المصدر 6.0 V على R وحدها (30 Ω)، لكن مقاومة الاستشعار 10 Ω موصّلة على التوالي في الحلقة نفسها، فهي تشارك في تحديد التيار عند الرنين، والمقاومة الكلية 40 Ω فيكون أكبر تيار 6.0 ÷ 40 = 0.150 A.",
      "Verdict on your prediction: 0.200 A is the forgotten sense resistor mistake: you divided the supply amplitude 6.0 V by R alone (30 Ω), but the 10 Ω sense resistor is wired in series in the same loop, so it shares in setting the current at resonance; the total resistance is 40 Ω and the largest current is 6.0 / 40 = 0.150 A.")
    :L27("والحكم على توقعك: 0.106 A هي مستوى نصف القدرة لا القمة: هي أكبر تيار مقسومًا على الجذر التربيعي لاثنين، أي التيار عند نقطتي نصف القدرة على جانبي القمة، أما الصف الواقف على رأس القمة نفسه فيخزّن أكبر تيار كاملًا: 0.150 A.",
      "Verdict on your prediction: 0.106 A is the half power level, not the peak: it is the largest current divided by the square root of two, the current at the two half power points on the flanks of the peak, whereas the row standing at the very top of the peak stores the full largest current: 0.150 A.");
  var div=document.createElement("div");
  div.className="c27-result";div.id="exp27Result";
  div.innerHTML="<b>"+L27("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED27.choiceEn:PRED27.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L27("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn27=btn.onclick;
    btn.onclick=function(){
      if(is27()&&!PRED27){flashPred();return;}
      var r=prevBtn27.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED27)LAB_SESSION.pred27=PRED27;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter27=enterLab;
    enterLab=function(){
      if(is27()&&!PRED27){try{render27();}catch(e){}flashPred();return;}
      return prevEnter27.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen27=openExp;
    openExp=function(n){
      var r=prevOpen27.apply(this,arguments);
      try{if(+n===27)render27();else hide27();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang27=applyLang;
    applyLang=function(l){
      var r=prevLang27.apply(this,arguments);
      try{if(is27())render27();else hide27();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp27=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp27.apply(this,arguments);
      try{if(exp&&exp.n===27&&PRED27)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is27())render27();}catch(e){}
})();
