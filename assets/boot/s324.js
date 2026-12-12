
"use strict";
/* =====================================================================
   Exp 50 ONLY (Lab System V2, twenty-ninth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED50=null;
var PRED_Q={
  ar:"على هذه المنصة رُكّبت عينة جلفانومتر معامل جدارتها 2.0 µA لكل قسم (وهي قيمة يوزّعها مولّد المنصة نفسه)، والطاقة تعمل، ومفتاح العكس في الوضع الأمامي، وبكرة اختيار المصدر واقفة عند إعدادها المعلن 40 µA. عند أي انحراف يستقر مؤشر الجلفانومتر؟",
  en:"On this bench a galvanometer sample whose figure of merit is 2.0 µA per division is fitted (a value the bench's own generator deals), the power is on, the reversing switch is in the Forward position, and the source selector stands at its stated setting of 40 µA. At what deflection does the galvanometer needle rest?"};
var PRED_OPTS=[
  {ar:"يستقر المؤشر عند 20 قسمًا",en:"The needle rests at 20 divisions"},
  {ar:"يستقر المؤشر عند 40 قسمًا",en:"The needle rests at 40 divisions"},
  {ar:"يستقر المؤشر عند 80 قسمًا",en:"The needle rests at 80 divisions"}];
function L50(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is50(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===50&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[50]));}catch(e){return false;}}
function isConverted50(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN50(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c50-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c50-opt'+(PRED50&&PRED50.i===i?" sel":"")+'" data-pred50="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L50("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L50("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c50-locknote" id="exp50LockNote"></p>';
}
function render50(){
  if(!is50()){hide50();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp50Method"),obj=mkCard("exp50Objectives"),princ=mkCard("exp50Principle"),pred=mkCard("exp50Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L50("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L50("لاحظ أجهزة المنصة: مصدر ميكروأمبير معلن ببكرة اختيار دوّارة من خمسة مواضع (10 إلى 50 µA) وشاشة رقمية تعرض الإعداد ومفتاح طاقة، ولوحة مفتاح عكس تيار بجسر نحاسي يقلب اتجاه التيار في الملف، وجلفانومتر كبير بصفر في المنتصف من −50 إلى +50 قسمًا وأصغر تدريج فيه قسم واحد، وصينية عليها ثلاث عينات جلفانومتر بمعاملات جدارة مخفية مختلفة. وفي المرحلة الثانية: لوحة تحويل وصندوقا مقاومات عشرية بأربع عجلات لكل منهما وعدّادا عدة مرجعيان.","Note the apparatus of the bench: a stated microampere source with a five-detent rotary selector knob (10 to 50 µA), a digital display showing the setting and a power rocker; a reversing switch panel whose brass bridge flips the direction of the current in the coil; a large centre-zero galvanometer from −50 to +50 divisions whose least count is one division; and a tray with three galvanometer samples of different hidden figures of merit. In stage 2: a conversion panel, two decade resistance boxes with four dials each, and two reference kit meters.")+"</li>"
    +"<li>"+L50("المرحلة الأولى: شغّل الطاقة من مفتاح المصدر، وأدر بكرة الاختيار إلى إعداد، واقرأ انحراف الإبرة على التدريج، ثم اضغط «تسجيل القراءة» فيلتقط الانحراف المستقر بعينه. جرّب مفتاح العكس: المس لوحته فينعكس التيار وينحرف المؤشر إلى الجانب الآخر من الصفر بالمقدار نفسه، وكل صف يُوسم بوضع المفتاح الذي قِيس فيه، وأمامي أو عكسي، ويجري الاستخراج على مقادير الانحراف.","Stage 1: switch the power on at the source's rocker, turn the selector knob to a setting, read the needle's deflection on the scale, then press «Record reading» and it captures the resting deflection itself. Try the reversing switch: tap its panel and the current reverses and the needle deflects to the other side of zero by the same amount; every row is tagged with the switch position it was measured in, Forward or Reverse, and the extraction runs on the deflection magnitudes.")+"</li>"
    +"<li>"+L50("كرر القياس عند إعدادات المصدر المختلفة حتى تسجل صفوفًا عند أربعة تيارات مختلفة على الأقل، ثم انزل إلى رسم المرحلة الأولى: التيار I مقابل الانحراف d، فميل خط أفضل مطابقة هو معامل جدارتك المقاس بالميكروأمبير لكل قسم، وتيار الانحراف الكامل منه هو 50 قسمًا في معامل الجدارة.","Repeat the measurement at the different source settings until you have recorded rows at at least four different currents, then go down to the stage 1 graph: current I against deflection d, whose best fit line's slope is your measured figure of merit in microamperes per division, and the full scale current from it is 50 divisions times the figure of merit.")+"</li>"
    +"<li>"+L50("المرحلة الثانية: من معامل جدارتك ومقاومة الملف المعلنة 100 Ω احسب الشنت اللازم لأميتر مداه 1 A والمضاعف اللازم لفولتميتر مداه 10 V، واضبط قيمتيك على عجلات صندوقي المقاومات العشرية في المشهد (المس العجلة لتدويرها خطوة أو اسحبها بحركة دائرية)، ثم اضغط زر التركيب والاختبار.","Stage 2: from your figure of merit and the stated coil resistance of 100 Ω, work out the shunt needed for an ammeter of range 1 A and the multiplier needed for a voltmeter of range 10 V, set your two values on the dials of the two decade resistance boxes in the scene (tap a dial to step it, or drag it in a circle), then press the fit and test button.")+"</li>"
    +"<li>"+L50("التقط قراءة اختبار التيار عند 0.8 A وقراءة اختبار الجهد عند 8 V من إبر عدّاديك المحوّلين وعدّادي العدة بالزر الخاص بكل اختبار، ثم اضغط زر المقارنة: تعرض المنصة معامل الجدارة المقبول وقيمتي الشنت والمضاعف الصحيحتين ونسب الفرق، ثم اضغط زر الإنهاء لحفظ نتيجتك. إكمال أي عينة واحدة من العينات الثلاث يحقق هدف التجربة، ولكل عينة جدولها ورسمها ومرحلتها الثانية المحفوظة عند التبديل.","Capture the current test reading at 0.8 A and the voltage test reading at 8 V from the needles of your converted meters and the kit meters, with each test's own button, then press the compare button: the bench shows the accepted figure of merit, the correct shunt and multiplier values and the percentage differences; then press the finish button to save your result. Completing any one of the three samples achieves the goal of the experiment, and each sample keeps its own table, graph and stage 2 when you switch.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L50("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L50("تقيس معامل جدارة أداة حساسة بالطريقة التي يُقاس بها فعلًا: تيارات معلومة تدخل وانحرافات تُقرأ بالعين على التدريج، وميل خطك أنت هو الثابت. وزر التسجيل يلتقط الانحراف الذي استقرت عليه الإبرة عند أصغر تدريج الأداة (قسم كامل)، فما يظهر في جدولك هو ما يُخزَّن وهو ما يُبنَى عليه الاستخراج، بلا كسور قسم لا يستطيع التدريج إظهارها.","Measure the figure of merit of a sensitive instrument the way it is really measured: known currents go in, deflections are read by eye on the scale, and the slope of your own line is the constant. The record button captures the deflection the needle rested on at the instrument's least count (one whole division), so what appears in your table is what is stored and what the extraction is built on, with no fractions of a division the scale cannot show.")+"</li>"
    +"<li>"+L50("تصمّم تحويلين من قياسك أنت لا من قيم جاهزة: الشنت على التوازي لأنه يقتطع فائض التيار بعيدًا عن الملف، والمضاعف على التوالي لأنه يقتطع فائض الجهد بعيدًا عنه. وانضباط الوحدات هو قلب الحساب: تيار الانحراف الكامل بالميكروأمبير يُحوَّل إلى أمبير قبل قسمة مدى الأميتر عليه، ولهذا يخرج الشنت الصحيح بضعة أجزاء من ألف الأوم ويخرج المضاعف عشرات آلاف الأوم، فإذا تقاربت قيمتاك فالخطأ في التحويل لا في القانون.","Design two conversions from your own measurement, not from ready values: the shunt in parallel because it diverts the excess current away from the coil, and the multiplier in series because it drops the excess voltage away from it. Unit discipline is the heart of the calculation: the full scale current in microamperes is converted to amperes before the ammeter range is divided by it, which is why the correct shunt comes out at a few thousandths of an ohm and the multiplier at tens of thousands of ohms; if your two values come out close together, the error is in the conversion, not in the law.")+"</li>"
    +"<li>"+L50("تتحقق من عدّاد حوّلتَه بنفسك ضد مرجع: تلتقط قراءتي الاختبارين من الإبر كما هي معروضة، كلٌّ عند أصغر تدريج أداته (قسم كامل لعدّادك المحوّل، و0.02 A لأميتر العدة، و0.1 V لفولتميتر العدة)، وتقارن النسب. وبقيم مضبوطة على عجلات الصندوقين بدقتهما العشرية يعيد المتعلم المثالي إنتاج فرقين مقدارهما 0.00٪ في الاختبارين على فضاء التوليد كله، لأن الانحرافين الصحيحين عند الاختبار 40 قسمًا بالضبط.","Verify a meter you converted yourself against a reference: you capture the two test readings from the needles as displayed, each at its own instrument's least count (one whole division for your converted meter, 0.02 A for the kit ammeter, 0.1 V for the kit voltmeter), and compare the percentages. With values set on the two boxes' dials at their decade precision, a perfect learner reproduces differences of 0.00 percent in both tests over the whole generation space, because the correct test deflections are exactly 40 divisions.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L50("مبدأ العمل","Principle of work")+"</h2><p>"
    +L50("ينحرف مؤشر الجلفانومتر ذي الملف المتحرك بمقدار يتناسب مع التيار المار في ملفه، وثابت التناسب هو معامل الجدارة k: التيار اللازم لانحراف قسم واحد، فالتيار I يساوي k في الانحراف d، وميل رسم I مقابل d هو k نفسه. وعند الانحراف الكامل (50 قسمًا) يكون تيار الملف Ig مساويًا 50 في k، وهو أقصى ما يقيسه الجهاز وحده. فإذا وُصّلت مقاومة صغيرة Rsh على التوازي مع الملف مرّ فيها فائض أي تيار أكبر، ولم يصل إلى الملف إلا كسره المصمم، فصار الجهاز أميتر مداه أكبر، وقيمة الشنت من قسمة التيار عند الانحراف الكامل: Rsh تساوي Ig في Rg على (مدى الأميتر ناقص Ig). وإذا وُصّلت مقاومة كبيرة Rm على التوالي مع الملف أخذت معظم أي جهد مطبق، ولم يمر في الملف إلا تيار يتناسب مع الجهد الكلي، فصار الجهاز فولتميتر، وقيمة المضاعف: Rm تساوي مدى الفولتميتر على Ig ناقص Rg.",
    "The needle of a moving-coil galvanometer deflects in proportion to the current through its coil, and the constant of that proportionality is the figure of merit k: the current needed for a deflection of one division, so the current I equals k times the deflection d, and the slope of a graph of I against d is k itself. At full scale deflection (50 divisions) the coil current Ig equals 50 times k, the most the instrument alone can measure. If a small resistance Rsh is connected in parallel with the coil, the excess of any larger current passes through it and only the designed fraction reaches the coil, so the instrument becomes an ammeter of larger range, and the shunt's value comes from the current division at full scale: Rsh equals Ig times Rg over (the ammeter range minus Ig). If a large resistance Rm is connected in series with the coil, it takes most of any applied voltage, and only a current proportional to the total voltage passes through the coil, so the instrument becomes a voltmeter, and the multiplier's value is: Rm equals the voltmeter range over Ig, minus Rg.")
    +'</p><div class="c50-formula" dir="ltr">I = k · d · Ig = 50 · k · Rsh = Ig·Rg / (1 A − Ig) · Rm = 10 V / Ig − Rg</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred50]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred50"));};});
  syncGate();
}
function hide50(){
  ["exp50Method","exp50Objectives","exp50Principle","exp50Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted50(curN50())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c50-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is50()){
    var ok=!!PRED50;
    btn.disabled=!ok;btn.classList.toggle("c50-locked",!ok);
    var note=document.getElementById("exp50LockNote");
    if(note)note.textContent=ok
      ?L50("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L50("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted50(curN50())){btn.disabled=false;btn.classList.remove("c50-locked");}
}
function flashPred(){
  var p=document.getElementById("exp50Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c50-flash");void p.offsetWidth;p.classList.add("c50-flash");
}
function choosePred(i){
  PRED50={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred50=PRED50;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred50=PRED50;}catch(e){}
  render50();
}
function exFromBench50(b){
  try{
    if(window.ORB_LAB_50&&typeof window.ORB_LAB_50.extract==="function")return window.ORB_LAB_50.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp50Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[50]:null;}catch(e){}
  if(rep){try{rep.pred50={i:PRED50.i,correct:PRED50.correct,choiceAr:PRED50.choiceAr,choiceEn:PRED50.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred50=PRED50;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench50(s.bench);
      var done=(ex&&ex.doneSample)?ex.doneSample:null;
      var fit=(ex&&ex.fitted&&ex.fitted.kL)?ex.fitted:null;
      var srcP=done||fit;
      if(srcP&&srcP.kL){
        var kUse=done?done.res.kL:srcP.kL;
        var dAt40=Math.round(40/kUse);
        meas=L50("نتيجتك المقاسة في الجلسة دي: معامل جدارتك المستخرج من صفوفك على العينة "+(srcP.ix+1)+" جاء "+kUse.toFixed(3)+" µA لكل قسم، فعند إعداد المصدر 40 µA نفسه يستقر مؤشر عينتك عند "+dAt40+" قسمًا بحساب صفوفك أنت.",
          "Your measured outcome in this session: your figure of merit extracted from your rows on sample "+(srcP.ix+1)+" came out as "+kUse.toFixed(3)+" µA per division, so at that same 40 µA source setting your sample's needle rests at "+dAt40+" divisions by the reckoning of your own rows.");
      }
    }
  }catch(e){}
  var verdict=PRED50.correct
    ?L50("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. الانحراف يساوي التيار مقسومًا على معامل الجدارة: 40 ÷ 2.0 = 20 قسمًا بالضبط، وهو الرقم الذي يخزّنه مسار تسجيل المنصة بعينه (الانحراف كله أقسام صحيحة عند أصغر تدريج قسم واحد، فلا تقريب يحرّكه).",
      "Verdict on your prediction: it agrees with the law of the bench. The deflection equals the current divided by the figure of merit: 40 / 2.0 = 20 divisions exactly, the very number the bench's record path stores (the deflection is a whole number of divisions at the one division least count, so no rounding moves it).")
    :PRED50.i===1
    ?L50("والحكم على توقعك: 40 قسمًا هي قراءة إعداد المصدر نفسه كانحراف، ونسيان أن كل قسم يكلّف معامل الجدارة من التيار: الانحراف يساوي التيار مقسومًا على معامل الجدارة، 40 ÷ 2.0 = 20 قسمًا، فالإبرة تقف عند نصف ما توقعت.",
      "Verdict on your prediction: 40 divisions is reading the source setting itself as the deflection, forgetting that every division costs the figure of merit in current: the deflection equals the current divided by the figure of merit, 40 / 2.0 = 20 divisions, so the needle stands at half of what you predicted.")
    :L50("والحكم على توقعك: 80 قسمًا هي ضرب التيار في معامل الجدارة بدل قسمته عليه، وهي مستحيلة على هذا العدّاد أصلًا: نصف تدريجه 50 قسمًا فقط، فلا موضع فيه للإبرة عند 80. الصحيح قسمة: 40 ÷ 2.0 = 20 قسمًا.",
      "Verdict on your prediction: 80 divisions is multiplying the current by the figure of merit instead of dividing by it, and it is impossible on this meter anyway: its half scale is only 50 divisions, so there is no place for the needle at 80. The correct operation is division: 40 / 2.0 = 20 divisions.");
  var div=document.createElement("div");
  div.className="c50-result";div.id="exp50Result";
  div.innerHTML="<b>"+L50("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED50.choiceEn:PRED50.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L50("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn50=btn.onclick;
    btn.onclick=function(){
      if(is50()&&!PRED50){flashPred();return;}
      var r=prevBtn50.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED50)LAB_SESSION.pred50=PRED50;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter50=enterLab;
    enterLab=function(){
      if(is50()&&!PRED50){try{render50();}catch(e){}flashPred();return;}
      return prevEnter50.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen50=openExp;
    openExp=function(n){
      var r=prevOpen50.apply(this,arguments);
      try{if(+n===50)render50();else hide50();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang50=applyLang;
    applyLang=function(l){
      var r=prevLang50.apply(this,arguments);
      try{if(is50())render50();else hide50();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp50=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp50.apply(this,arguments);
      try{if(exp&&exp.n===50&&PRED50)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is50())render50();}catch(e){}
})();
