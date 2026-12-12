
"use strict";
/* =====================================================================
   Exp 28 ONLY (Magnetism Batch 1, converted to the optics
   standard): prep contract +
   prediction. Additive and confined to experiment 28: it
   restructures ONLY 28's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 28's own goal, instructions and theory
   entry, physics untouched), and locks 28's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED28=null;
var PRED_Q={
  ar:"محول رافع نسبة لفاته 300 إلى 600، دخله 12 V متردد. خرجه على دائرة مفتوحة:",
  en:"A step-up transformer with turns ratio 300 to 600 is fed with 12 V AC. Its open-circuit output:"};
var PRED_OPTS=[
  {ar:"نحو 24 V، لأن الجهد يتبع نسبة اللفات",en:"About 24 V, because the voltage follows the turns ratio"},
  {ar:"نحو 6 V، لأن الرفع يكون على حساب الجهد",en:"About 6 V, because stepping up is paid for in voltage"},
  {ar:"12 V كما هو، لأن الطاقة محفوظة فالجهد محفوظ",en:"12 V unchanged, because energy is conserved so the voltage is conserved"}];
function L28(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is28(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===28);}catch(e){return false;}}
function isConverted28(n){return [2,3,4,5,10,11,12,13,14,15,16,17,18,19,20,21,22,23,26,27,28,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,71,72,73,74,75,76,77,78,79,83,84,85,86,87,88,91,92,93,94,95,96,97,98,99,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN28(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED28&&PRED28.i===i?" sel":"")+'" data-pred28="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L28("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L28("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp28LockNote"></p>';
}
function render28(){
  if(!is28()){hide28();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp28Method"),obj=mkCard("exp28Objectives"),princ=mkCard("exp28Principle"),pred=mkCard("exp28Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L28("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L28("بدّل أزواج اللفات من قائمة العينات في الدوك: خفض 300/150 وعزل 300/300 ورفع 300/600، وصفوف كل زوج محفوظة كما تركتها، وإكمال أي زوج واحد يكفي.","Switch tap pairs from the dock sample popover: step-down 300/150, isolating 300/300 and step-up 300/600, with every pair keeping its own preserved rows exactly as you left them, and completing any one pair is enough.")+"</li>"
    +"<li>"+L28("شغّل المصدر المتردد بمفتاحه واضبط جهد الابتدائي بمقبضه من 2 إلى 12 V أو من القائمة الجانبية، والحمل مفصول.","Switch the AC source on with its rocker and set the primary voltage with its knob from 2 to 12 V or from the side menu, with the load disconnected.")+"</li>"
    +"<li>"+L28("اقرأ جهد الابتدائي وجهد الثانوي على الفولتميترين الرقميين، ثم سجّل الصف بقراءتي الأداتين الواقفتين.","Read the primary and secondary voltages on the two digital voltmeters, then record the row with the two standing instrument readings.")+"</li>"
    +"<li>"+L28("جرّب المستمر بجسر الاختيار ومصباح الحمل بلمسه لترى انهيار الثانوي وهبوطه، فصفوف الحمل مستبعدة والتسجيل على المستمر مرفوض وسببهما مسمّى.","Try DC at the selector bridge and the load lamp by tapping it to see the secondary collapse and sag, for load rows are excluded and recording on DC is refused, both with their causes named.")+"</li>"
    +"<li>"+L28("كرر عند جهود مختلفة حتى ستة جهود ابتدائي محسوبة على الأقل بمدى 7 V وبينها جهد عند 11 V أو أكثر، وتكرار الجهد نفسه مستبعد وسببه مسمّى.","Repeat at different voltages to at least six counted primary voltages spanning 7 V with a voltage at 11 V or more among them; repeating the same voltage is excluded with its cause named.")+"</li>"
    +"<li>"+L28("افتح لوحة الرسم والاستخراج: Vs مقابل Vp وخط من الأصل ميله نسبة اللفات بخطوات التعويض، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: Vs against Vp with a line through the origin whose slope is the turns ratio in substitution steps, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L28("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L28("تفسّر المحول: فيض متغير واحد يقطع كل لفة، فالجهد لكل لفة واحد والنسبة تحكمها اللفات.","Explain the transformer: one changing flux cuts every turn, so the voltage per turn is one and the ratio is governed by the turns.")+"</li>"
    +"<li>"+L28("تقيس جهدي الابتدائي والثانوي عند جهود متباعدة على دائرة مفتوحة، وتتعرف أثر المستمر والحمل.","Measure the primary and secondary voltages at well-spread voltages on open circuit, and recognise the effect of DC and of the load.")+"</li>"
    +"<li>"+L28("تبني رسم Vs ضد Vp وتستخرج نسبة اللفات Ns/Np من ميل الخط وتقارنها بالمعلنة.","Build the graph of Vs against Vp and extract the turns ratio Ns/Np from the slope of the line and compare it with the stated ratio.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L28("مبدأ العمل","Principle of work")+"</h2><p>"
    +L28("المحول ملفان حول قلب حديدي واحد: التيار المتردد في الابتدائي يصنع فيضًا متغيرًا في القلب يقطع لفات الثانوي كلها، فيتولد في كل لفة الجهد نفسه، ولهذا Vs/Vp = Ns/Np. رسم Vs ضد Vp خط من الأصل ميله النسبة نفسها. مع التيار المستمر الفيض ثابت بعد لحظة التوصيل فلا حث، ومع الحمل يهبط جهد الثانوي دون النسبة، ولهذا تُقاس النسبة على دائرة مفتوحة.",
    "A transformer is two coils on one iron core: the AC in the primary makes a changing flux in the core that cuts every secondary turn, so the same voltage is induced per turn and Vs/Vp = Ns/Np. Plotting Vs against Vp gives a line through the origin whose slope is the ratio itself. On DC the flux is steady after the switch-on moment so there is no induction, and under load the secondary voltage sags below the ratio, which is why the ratio is measured on open circuit.")
    +'</p><div class="c99-formula" dir="ltr">Vs / Vp = Ns / Np</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred28]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred28"));};});
  syncGate();
}
function hide28(){
  ["exp28Method","exp28Objectives","exp28Principle","exp28Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted28(curN28())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is28()){
    var ok=!!PRED28;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp28LockNote");
    if(note)note.textContent=ok
      ?L28("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L28("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted28(curN28())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp28Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED28={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred28=PRED28;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred28=PRED28;}catch(e){}
  render28();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp28Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[28]:null;}catch(e){}
  if(rep){try{rep.pred28={i:PRED28.i,correct:PRED28.correct,choiceAr:PRED28.choiceAr,choiceEn:PRED28.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred28=PRED28;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===28&&lr.meta&&lr.result){
      meas=L28("نتيجتك المقاسة في الجلسة دي: استخرجت Ns/Np يساوي "+lr.meta.ratioExt+" من "+lr.meta.runs+" صفوف محسوبة.","Your measured outcome in this session: you extracted Ns/Np of "+lr.meta.ratioExt+" from "+lr.meta.runs+" counted rows.");
    }
  }catch(e){}
  var verdict=PRED28.correct
    ?L28("والحكم على توقعك: اتفق مع القانون فعلًا. الفيض المتغير نفسه يقطع كل لفة، فالجهد لكل لفة واحد والخرج يتبع نسبة اللفات، وثمنه التيار المتاح الأقل.",
      "Verdict on your prediction: it agrees with the law. The same changing flux cuts every turn, so the voltage per turn is one and the output follows the turns ratio, paid for in the smaller available current.")
    :PRED28.i===1
    ?L28("والحكم على توقعك: عكست النسبة. الثانوي لفاته ضعف الابتدائي فجهده ضعف جهده، والثمن يكون في التيار لا في الجهد.",
      "Verdict on your prediction: you inverted the ratio. The secondary has twice the primary turns, so its voltage is twice the primary's, and the price is paid in current, not voltage.")
    :L28("والحكم على توقعك: الطاقة محفوظة فعلًا، لكن الجهد ليس الطاقة؛ رفع الجهد يكون على حساب التيار المتاح، فالخرج نحو 24 V.",
      "Verdict on your prediction: energy is indeed conserved, but voltage is not energy; raising the voltage is paid for in the available current, so the output is about 24 V.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp28Result";
  div.innerHTML="<b>"+L28("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED28.choiceEn:PRED28.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L28("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 28 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn28=btn.onclick;
    btn.onclick=function(){
      if(is28()&&!PRED28){flashPred();return;}
      var r=prevBtn28.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED28)LAB_SESSION.pred28=PRED28;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter28=enterLab;
    enterLab=function(){
      if(is28()&&!PRED28){try{render28();}catch(e){}flashPred();return;}
      return prevEnter28.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen28=openExp;
    openExp=function(n){
      var r=prevOpen28.apply(this,arguments);
      try{if(+n===28)render28();else hide28();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang28=applyLang;
    applyLang=function(l){
      var r=prevLang28.apply(this,arguments);
      try{if(is28())render28();else hide28();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp28=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp28.apply(this,arguments);
      try{if(exp&&exp.n===28&&PRED28)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is28())render28();}catch(e){}
})();
