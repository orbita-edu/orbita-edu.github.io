
"use strict";
/* =====================================================================
   Exp 73 ONLY (Heat Batch 2, converted to the optics
   standard): prep contract +
   prediction. Additive and confined to experiment 73: it
   restructures ONLY 73's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 73's own goal, instructions and theory
   entry, physics untouched), and locks 73's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED73=null;
var PRED_Q={
  ar:"مسعر مكافئه المائي 15 g فيه 120 g ماء، وسخّنه ملف عند 9 V و3 A لمدة 300 s. ارتفاع حرارة الماء تقريبًا:",
  en:"A calorimeter of water equivalent 15 g holds 120 g of water, heated by a coil at 9 V and 3 A for 300 s. The water temperature rise is about:"};
var PRED_OPTS=[
  {ar:"حوالي 14 °C، لأن الطاقة 8100 J على الكتلة الفعالة 135 g في 4.186",en:"About 14 °C, because the energy 8100 J over the effective mass 135 g times 4.186"},
  {ar:"حوالي 7 °C، لأن نصف الطاقة الكهربائية يضيع في الأسلاك",en:"About 7 °C, because half the electrical energy is lost in the wires"},
  {ar:"حوالي 28 °C، لأن المكافئ المائي لا يدخل في الحساب",en:"About 28 °C, because the water equivalent does not enter the calculation"}];
function L73(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is73(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===73);}catch(e){return false;}}
function isConverted73(n){return [2,3,4,5,10,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,71,72,73,74,75,76,77,78,79,83,84,85,86,87,88,91,92,93,94,95,96,97,98,99,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN73(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED73&&PRED73.i===i?" sel":"")+'" data-pred73="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L73("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L73("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp73LockNote"></p>';
}
function render73(){
  if(!is73()){hide73();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp73Method"),obj=mkCard("exp73Objectives"),princ=mkCard("exp73Principle"),pred=mkCard("exp73Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L73("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L73("عاير المكافئ المائي بنفسك أولًا: سجّل 100 g ماء بارد، ثم حرارة 100 g ماء دافئ في الكأس واسكبه بلمسه، وقلّب ثلاث مرات وانتظر الاستقرار وسجّل حرارة الخليط.","Calibrate the water equivalent yourself first: record 100 g of cold water, then the temperature of 100 g of warm water in the beaker and pour it by tapping it, stir three times, wait for settling and record the mixture temperature.")+"</li>"
    +"<li>"+L73("بدّل مرحلتي الجهد من قائمة العينات في الدوك: مرحلتان بجهدين مختلفين حتمًا، وصفوف كل مرحلة محفوظة كما تركتها، ولا بد من إكمال المرحلتين معًا.","Switch the two voltage stages from the dock sample popover: two stages at necessarily different voltages, with every stage keeping its own preserved rows, and both stages must be completed.")+"</li>"
    +"<li>"+L73("اختر جهد المرحلة بمقبض الجهد أو وسادتيه أو من القائمة الجانبية، 6 أو 9 أو 12 V، وسجّل إعداد المرحلة بكتلة الماء وحرارته الابتدائية.","Choose the stage voltage with the voltage knob, its pads or from the side menu, 6, 9 or 12 V, and record the stage setup with the water mass and its initial temperature.")+"</li>"
    +"<li>"+L73("شغّل السخّان بمفتاح مصدر القدرة: زمن التجربة يمرّ بمقياس ×٢٠ المعلن ويتجمد عند كل علامة 60 s، فقلّب ثلاث مرات واقرأ الترمومتر وسجّل الصف ثم استأنف.","Switch the heater on at the power supply rocker: experiment time runs at the stated x20 scale and freezes at each 60 s mark, so stir three times, read the thermometer, record the row, then resume.")+"</li>"
    +"<li>"+L73("أكمل صفوف المرحلة الأولى ستة على الأقل بارتفاع 10 °C على الأقل، ثم المرحلة الثانية ستة على الأقل بارتفاع 10 °C على الأقل عند جهد مختلف.","Complete at least six mark rows in stage 1 with a rise of at least 10 °C, then at least six in stage 2 with a rise of at least 10 °C at a different voltage.")+"</li>"
    +"<li>"+L73("افتح لوحة الرسم والاستخراج: ارتفاع الحرارة ضد الزمن لكل مرحلة وخط من الأصل ميله يعطي J، ومتوسط المرحلتين نتيجتك، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: the temperature rise against time for each stage with a line through the origin whose slope gives J, the mean of the two stages being your result, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L73("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L73("تحدد المكافئ المائي لمسعر بطريقة الخلط من قراءاتك أنت.","Determine the water equivalent of a calorimeter by the method of mixtures from your own readings.")+"</li>"
    +"<li>"+L73("تتابع تحويل الطاقة الكهربائية VIt إلى حرارة في كتلة فعالة m + W عند جهدين مختلفين.","Follow the conversion of electrical energy VIt into heat in an effective mass m + W at two different voltages.")+"</li>"
    +"<li>"+L73("تبني رسم الارتفاع ضد الزمن وتستخرج J من الميل وتؤكده بالمرحلة الثانية.","Build the graph of rise against time and extract J from the slope, confirming it with the second stage.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L73("مبدأ العمل","Principle of work")+"</h2><p>"
    +L73("ملف تسخين غاطس في ماء مسعر يحوّل الطاقة الكهربائية VIt كلها إلى حرارة. هذه الحرارة ترفع حرارة الكتلة الفعالة، الماء والمسعر معًا m + W، بمقدار ΔT، والعلاقة VIt = J(m + W)ΔT حيث J المكافئ الميكانيكي للحرارة. عند قدرة ثابتة يرتفع ΔT خطيًا مع الزمن، فرسم الارتفاع ضد الزمن خط من الأصل ميله P/(J(m + W))، ومن الميل يأتي J. تكرار التشغيل عند جهد مختلف يغيّر القدرة والميل بالنسبة نفسها ويبقى J واحدًا.",
    "An immersed heating coil in calorimeter water converts all the electrical energy VIt into heat. This heat raises the temperature of the effective mass, water and calorimeter together m + W, by ΔT, with VIt = J(m + W)ΔT where J is the mechanical equivalent of heat. At constant power ΔT rises linearly with time, so the rise against time is a line through the origin of slope P/(J(m + W)), and J follows from the slope. Repeating at a different voltage changes the power and slope in the same ratio while J stays one.")
    +'</p><div class="c99-formula" dir="ltr">V I t = J (m + W) ΔT &nbsp;&nbsp; , &nbsp;&nbsp; slope = P / (J (m + W))</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred73]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred73"));};});
  syncGate();
}
function hide73(){
  ["exp73Method","exp73Objectives","exp73Principle","exp73Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted73(curN73())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is73()){
    var ok=!!PRED73;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp73LockNote");
    if(note)note.textContent=ok
      ?L73("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L73("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted73(curN73())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp73Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED73={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred73=PRED73;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred73=PRED73;}catch(e){}
  render73();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp73Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[73]:null;}catch(e){}
  if(rep){try{rep.pred73={i:PRED73.i,correct:PRED73.correct,choiceAr:PRED73.choiceAr,choiceEn:PRED73.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred73=PRED73;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===73&&lr.meta&&lr.result){
      meas=L73("نتيجتك المقاسة في الجلسة دي: استخرجت J يساوي "+lr.meta.Jmean+" J/cal من متوسط المرحلتين.","Your measured outcome in this session: you extracted J of "+lr.meta.Jmean+" J/cal from the mean of the two stages.");
    }
  }catch(e){}
  var verdict=PRED73.correct
    ?L73("والحكم على توقعك: اتفق مع القانون فعلًا. الطاقة 8100 J تسخّن الكتلة الفعالة 135 g، ماء ومكافئًا مائيًا، فيرتفع نحو 14 °C.",
      "Verdict on your prediction: it agrees with the law. The energy of 8100 J heats the effective mass of 135 g, water plus water equivalent, so it rises about 14 °C.")
    :PRED73.i===1
    ?L73("والحكم على توقعك: الطاقة لا يضيع نصفها في الأسلاك في هذا الحساب. الطاقة كلها 8100 J تذهب إلى الماء والمسعر فيرتفع نحو 14 °C.",
      "Verdict on your prediction: half the energy is not lost in the wires in this account. All 8100 J go into the water and calorimeter, so it rises about 14 °C.")
    :L73("والحكم على توقعك: المكافئ المائي يدخل فعلًا، فالمسعر يسخن مع الماء. الكتلة الفعالة 135 g لا 120 g، والارتفاع نحو 14 °C لا 28 °C.",
      "Verdict on your prediction: the water equivalent does enter, for the calorimeter heats with the water. The effective mass is 135 g, not 120 g, and the rise is about 14 °C, not 28 °C.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp73Result";
  div.innerHTML="<b>"+L73("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED73.choiceEn:PRED73.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L73("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 10 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn73=btn.onclick;
    btn.onclick=function(){
      if(is73()&&!PRED73){flashPred();return;}
      var r=prevBtn73.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED73)LAB_SESSION.pred73=PRED73;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter73=enterLab;
    enterLab=function(){
      if(is73()&&!PRED73){try{render73();}catch(e){}flashPred();return;}
      return prevEnter73.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen73=openExp;
    openExp=function(n){
      var r=prevOpen73.apply(this,arguments);
      try{if(+n===73)render73();else hide73();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang73=applyLang;
    applyLang=function(l){
      var r=prevLang73.apply(this,arguments);
      try{if(is73())render73();else hide73();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp73=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp73.apply(this,arguments);
      try{if(exp&&exp.n===73&&PRED73)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is73())render73();}catch(e){}
})();
