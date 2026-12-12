
"use strict";
/* =====================================================================
   Exp 91 ONLY (Heat Batch 2, converted to the optics
   standard): prep contract +
   prediction. Additive and confined to experiment 91: it
   restructures ONLY 91's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 91's own goal, instructions and theory
   entry, physics untouched), and locks 91's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED91=null;
var PRED_Q={
  ar:"شمعة قدرتها الإشعاعية الكلية 12 W، وُضع قرص ماص مساحة وجهه 20 cm² على بعد 10 cm من لهبها. القدرة التي يمتصها القرص تقريبًا:",
  en:"A candle of total radiant power 12 W has an absorber disc of face area 20 cm² placed 10 cm from its flame. The power the disc absorbs is about:"};
var PRED_OPTS=[
  {ar:"0.19 W، لأن الشدة عند 10 cm نحو 95.5 W/m² في مساحة القرص 0.0020 m²",en:"0.19 W, because the intensity at 10 cm is about 95.5 W/m² times the disc area 0.0020 m²"},
  {ar:"1.9 W، لأن القرص يستقبل سدس قدرة الشمعة كلها",en:"1.9 W, because the disc receives a sixth of the whole candle power"},
  {ar:"19 W، لأن القدرة تتكثف على القرص الصغير",en:"19 W, because the power concentrates onto the small disc"}];
function L91(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is91(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===91);}catch(e){return false;}}
function isConverted91(n){return [2,3,4,5,10,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,71,72,73,74,75,76,77,78,79,83,84,85,86,87,88,91,92,93,94,95,96,97,98,99,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN91(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED91&&PRED91.i===i?" sel":"")+'" data-pred91="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L91("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L91("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp91LockNote"></p>';
}
function render91(){
  if(!is91()){hide91();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp91Method"),obj=mkCard("exp91Objectives"),princ=mkCard("exp91Principle"),pred=mkCard("exp91Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L91("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L91("بدّل الشموع من قائمة العينات في الدوك: ثلاث شموع بقدرات إشعاعية مختلفة مخفية حتى الاستخراج، وجولات كل شمعة وصفوفها محفوظة كما تركتها، وإكمال أي شمعة واحدة يكفي.","Switch candles from the dock sample popover: three candles of different radiant powers, hidden until the extraction, with every candle keeping its own preserved runs and rows exactly as you left them, and completing any one candle is enough.")+"</li>"
    +"<li>"+L91("اسحب حامل قرص الامتصاص المسوّد بيدك على مسطرة المنصة إلى مسافة الجولة، من 4.0 إلى 10.0 cm بخطوات 0.5 cm، أو اخترها من القائمة الجانبية.","Drag the blackened absorber stand by hand along the bench ruler to the run distance, from 4.0 to 10.0 cm in 0.5 cm steps, or choose it from the side menu.")+"</li>"
    +"<li>"+L91("اشعل الشمعة بلمسها وابدأ الجولة بساعة الإيقاف: زمن التجربة يمرّ بمقياس ×١٠ المعلن وحرارة القرص تبدأ من 24.0 °C.","Light the candle by tapping it and start the run with the stopwatch: experiment time runs at the stated x10 scale and the disc temperature starts from 24.0 °C.")+"</li>"
    +"<li>"+L91("سجّل قراءات حرارة القرص على الشريط المكبر على فترات متباعدة، أربع قراءات على الأقل بمدى ستين ثانية تجربة على الأقل، والحامل ثابت طوال الجولة.","Record disc temperature readings on the magnified strip at spaced intervals, at least four readings spanning at least sixty experiment seconds, with the stand fixed throughout the run.")+"</li>"
    +"<li>"+L91("أنهِ الجولة بزر إنهائها فيُحسب ميل منحنى حرارتها والقدرة الممتصة عند مسافتها، وكرر عند أربع مسافات مختلفة على الأقل.","Finish the run with its finish button so the slope of its temperature curve and the absorbed power at its distance are computed, and repeat at at least four different distances.")+"</li>"
    +"<li>"+L91("افتح لوحة الرسم والاستخراج: القدرة الممتصة مقابل مقلوب مربع المسافة وخط من الأصل ميله يعطي القدرة الإشعاعية بخطوات التعويض، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: the absorbed power against the inverse square of the distance with a line through the origin whose slope gives the radiant power in substitution steps, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L91("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L91("تفسّر قانون التربيع العكسي: إشعاع اللهب ينتشر على سطح كرة تكبر مع مربع المسافة.","Explain the inverse square law: the flame radiation spreads over a sphere surface that grows with the square of the distance.")+"</li>"
    +"<li>"+L91("تقيس معدل تسخين قرص ماص عند مسافات متباعدة من ميل منحنى حرارته في كل جولة.","Measure the heating rate of an absorber disc at well-spread distances from the slope of its temperature curve in each run.")+"</li>"
    +"<li>"+L91("تبني رسم القدرة الممتصة ضد مقلوب مربع المسافة وتستخرج القدرة الإشعاعية الكلية من الميل.","Build the graph of absorbed power against inverse square distance and extract the total radiant power from the slope.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L91("مبدأ العمل","Principle of work")+"</h2><p>"
    +L91("لهب الشمعة يشعّ في كل الاتجاهات تقريبًا، فتنتشر قدرته الكلية P على سطح كرة مساحتها 4πd² عند مسافة d، والشدة هناك P/(4πd²). قرص ماص مسوّد مساحة وجهه A يستقبل Pd = IA ويمتصها كلها تقريبًا فترتفع حرارته بمعدل Pd/(mc) بعد استقرار قصير. ميل منحنى حرارة القرص في كل جولة يعطي Pd عند مسافتها، ورسم Pd ضد 1/d² خط من الأصل ميله PA/(4π)، فتأتي القدرة الكلية من الميل ومساحة الوجه المعلنة.",
    "The candle flame radiates in almost all directions, so its total power P spreads over a sphere surface of area 4πd² at distance d, and the intensity there is P/(4πd²). A blackened absorber disc of face area A receives Pd = IA and absorbs almost all of it, so its temperature rises at Pd/(mc) after a short settling. The slope of the disc temperature curve in each run gives Pd at its distance, and Pd plotted against 1/d² is a line through the origin of slope PA/(4π), so the total power follows from the slope and the stated face area.")
    +'</p><div class="c99-formula" dir="ltr">I = P / (4πd²) &nbsp;&nbsp; , &nbsp;&nbsp; Pd = I·A = mc · slope</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred91]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred91"));};});
  syncGate();
}
function hide91(){
  ["exp91Method","exp91Objectives","exp91Principle","exp91Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted91(curN91())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is91()){
    var ok=!!PRED91;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp91LockNote");
    if(note)note.textContent=ok
      ?L91("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L91("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted91(curN91())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp91Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED91={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred91=PRED91;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred91=PRED91;}catch(e){}
  render91();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp91Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[91]:null;}catch(e){}
  if(rep){try{rep.pred91={i:PRED91.i,correct:PRED91.correct,choiceAr:PRED91.choiceAr,choiceEn:PRED91.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred91=PRED91;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===91&&lr.meta&&lr.result){
      meas=L91("نتيجتك المقاسة في الجلسة دي: استخرجت القدرة الإشعاعية "+lr.meta.PExt+" W من ميل رسم القدرة الممتصة ضد مقلوب مربع المسافة.","Your measured outcome in this session: you extracted the radiant power "+lr.meta.PExt+" W from the slope of absorbed power against inverse square distance.");
    }
  }catch(e){}
  var verdict=PRED91.correct
    ?L91("والحكم على توقعك: اتفق مع القانون فعلًا. PV ثابت عند ثبات الحرارة، فتنصيف الحجم يضاعف الضغط، ولهذا يرسم P مقابل 1/V خطًا مستقيمًا ميله k.",
      "Verdict on your prediction: it agrees with the law. PV is constant at constant temperature, so halving the volume doubles the pressure, which is why P against 1/V is a straight line of slope k.")
    :PRED91.i===1
    ?L91("والحكم على توقعك: كمية الغاز ثابتة فعلًا، لكن ضغطها ليس ثابتًا. الجزيئات نفسها في نصف الحيز تصطدم بالجدران ضعف عدد المرات فيتضاعف الضغط.",
      "Verdict on your prediction: the amount of gas is indeed fixed, but its pressure is not. The same molecules in half the space strike the walls twice as often, so the pressure doubles.")
    :L91("والحكم على توقعك: عكست العلاقة. الحيز الأصغر يعني اصطدامات أكثر بالجدران لا أقل، فيتضاعف الضغط عند تنصيف الحجم.",
      "Verdict on your prediction: you inverted the relation. A smaller space means more wall collisions, not fewer, so the pressure doubles when the volume halves.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp91Result";
  div.innerHTML="<b>"+L91("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED91.choiceEn:PRED91.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L91("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 10 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn91=btn.onclick;
    btn.onclick=function(){
      if(is91()&&!PRED91){flashPred();return;}
      var r=prevBtn91.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED91)LAB_SESSION.pred91=PRED91;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter91=enterLab;
    enterLab=function(){
      if(is91()&&!PRED91){try{render91();}catch(e){}flashPred();return;}
      return prevEnter91.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen91=openExp;
    openExp=function(n){
      var r=prevOpen91.apply(this,arguments);
      try{if(+n===91)render91();else hide91();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang91=applyLang;
    applyLang=function(l){
      var r=prevLang91.apply(this,arguments);
      try{if(is91())render91();else hide91();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp91=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp91.apply(this,arguments);
      try{if(exp&&exp.n===91&&PRED91)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is91())render91();}catch(e){}
})();
