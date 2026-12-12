
"use strict";
/* =====================================================================
   Exp 75 ONLY (Heat Batch 2, converted to the optics
   standard): prep contract +
   prediction. Additive and confined to experiment 75: it
   restructures ONLY 75's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 75's own goal, instructions and theory
   entry, physics untouched), and locks 75's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED75=null;
var PRED_Q={
  ar:"سخّنت شمع برافين في حمّام مائي ببطء وسجّلت قراءات هضبة الذوبان: 55.5 و56.0 و56.0 و56.5 °C. نقطة انصهار الشمع المستخرجة:",
  en:"You heated paraffin wax slowly in a water bath and recorded melting plateau readings: 55.5, 56.0, 56.0 and 56.5 °C. The extracted melting point of the wax is:"};
var PRED_OPTS=[
  {ar:"56.0 °C، لأن نقطة الانصهار متوسط قراءات الهضبة",en:"56.0 °C, because the melting point is the mean of the plateau readings"},
  {ar:"55.5 °C، لأن الانصهار يبدأ عند أول قراءة هضبة",en:"55.5 °C, because melting begins at the first plateau reading"},
  {ar:"56.5 °C، لأن الانصهار يكتمل عند آخر قراءة هضبة",en:"56.5 °C, because melting completes at the last plateau reading"}];
function L75(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is75(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===75);}catch(e){return false;}}
function isConverted75(n){return [2,3,4,5,10,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,71,72,73,74,75,76,77,78,79,83,84,85,86,87,88,91,92,93,94,95,96,97,98,99,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN75(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED75&&PRED75.i===i?" sel":"")+'" data-pred75="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L75("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L75("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp75LockNote"></p>';
}
function render75(){
  if(!is75()){hide75();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp75Method"),obj=mkCard("exp75Objectives"),princ=mkCard("exp75Principle"),pred=mkCard("exp75Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L75("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L75("بدّل أنابيب الشمع من قائمة العينات في الدوك: ثلاثة أنابيب بكميات مختلفة، ومنحنيا كل أنبوب وصفوفه محفوظة كما تركتها، وإكمال أي أنبوب واحد يكفي.","Switch wax tubes from the dock sample popover: three tubes of different amounts, with every tube keeping its own preserved curves and rows exactly as you left them, and completing any one tube is enough.")+"</li>"
    +"<li>"+L75("اختر لهب الموقد بمقبضه أو وسادتيه أو من القائمة الجانبية: لطيف أو متوسط لهضبة نظيفة، فاللهب العنيف يتجاوز الهضبة ويفسدها ويُرفض باسمه.","Choose the burner flame with its knob, its pads or from the side menu: gentle or medium for a clean plateau, for the fierce flame overshoots the plateau, spoils it and is refused by name.")+"</li>"
    +"<li>"+L75("اشعل الموقد بلمسه: زمن التجربة يمرّ بمقياس ×٨ المعلن ويتجمد عند كل علامة 30 s، فاقرأ ترمومتر الشمع وسجّل صف التسخين.","Light the burner by tapping it: experiment time runs at the stated x8 scale and freezes at each 30 s mark, so read the wax thermometer and record the heating row.")+"</li>"
    +"<li>"+L75("أكمل منحنى التسخين حتى تتكون هضبة الانصهار ويتجاوزها المنحنى بوضوح، عشرة صفوف تسخين على الأقل.","Complete the heating curve until the melting plateau forms and the curve clearly passes it, at least ten heating rows.")+"</li>"
    +"<li>"+L75("أخرج أنبوب الشمع من الحمّام بلمسه لبدء منحنى التبريد، وسجّل عند علامات 30 s حتى تتكون هضبة التجمد ويتجاوزها المنحنى نزولًا، ثمانية صفوف تبريد على الأقل.","Remove the wax tube from the bath by tapping it to start the cooling curve, and record at the 30 s marks until the freezing plateau forms and the curve passes it downward, at least eight cooling rows.")+"</li>"
    +"<li>"+L75("افتح لوحة الرسم والاستخراج: منحنى التسخين ومنحنى التبريد ومتوسطا هضبتيهما ونقطة الانصهار من متوسطهما، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: the heating curve, the cooling curve, their two plateau means and the melting point from their mean, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L75("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L75("تفسّر هضبة الانصهار: الطاقة تذهب إلى تغيير الحالة لا إلى رفع الحرارة أثناء الذوبان والتجمد.","Explain the melting plateau: during melting and freezing the energy goes into changing the state, not raising the temperature.")+"</li>"
    +"<li>"+L75("تسجّل منحنيي تسخين وتبريد كاملين بعلامات زمنية منتظمة ولهب مختار بيدك.","Record full heating and cooling curves at regular time marks with a flame chosen by your hand.")+"</li>"
    +"<li>"+L75("تستخرج نقطة الانصهار من متوسط هضبتي المنحنيين وتتحقق من اتفاقهما.","Extract the melting point from the mean of the two curve plateaus and check their agreement.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L75("مبدأ العمل","Principle of work")+"</h2><p>"
    +L75("عندما يسخن الشمع في حمّام مائي تصعد حرارته حتى نقطة الانصهار، ثم تقف على هضبة ثابتة رغم استمرار التسخين لأن الطاقة كلها تذهب إلى كسر روابط الحالة الصلبة لا إلى رفع الحرارة. بعد اكتمال الذوبان تصعد الحرارة من جديد. وفي التبريد تقف الحرارة على هضبة التجمد عند النقطة نفسها وهي تطلق حرارة الانصهار. متوسط قراءات كل هضبة يوسّط خطأ تقريب الترمومتر، ومتوسط الهضبتين نقطة الانصهار. اللهب العنيف يتجاوز الهضبة وينشرها فلا تُقرأ.",
    "When wax heats in a water bath its temperature climbs to the melting point, then stands on a fixed plateau despite continued heating because all the energy goes into breaking the bonds of the solid state, not raising the temperature. After melting completes the temperature climbs again. In cooling the temperature stands on the freezing plateau at the same point as it releases the latent heat. The mean of each plateau readings averages out the thermometer rounding error, and the mean of the two plateaus is the melting point. The fierce flame overshoots the plateau and spreads it so it cannot be read.")
    +'</p><div class="c99-formula" dir="ltr">Tm = (Tm,heat + Tm,cool) / 2</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred75]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred75"));};});
  syncGate();
}
function hide75(){
  ["exp75Method","exp75Objectives","exp75Principle","exp75Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted75(curN75())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is75()){
    var ok=!!PRED75;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp75LockNote");
    if(note)note.textContent=ok
      ?L75("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L75("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted75(curN75())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp75Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED75={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred75=PRED75;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred75=PRED75;}catch(e){}
  render75();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp75Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[75]:null;}catch(e){}
  if(rep){try{rep.pred75={i:PRED75.i,correct:PRED75.correct,choiceAr:PRED75.choiceAr,choiceEn:PRED75.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred75=PRED75;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===75&&lr.meta&&lr.result){
      meas=L75("نتيجتك المقاسة في الجلسة دي: استخرجت نقطة الانصهار "+lr.meta.TmExt+" °C من متوسط هضبتي التسخين والتبريد.","Your measured outcome in this session: you extracted the melting point "+lr.meta.TmExt+" °C from the mean of the heating and cooling plateaus.");
    }
  }catch(e){}
  var verdict=PRED75.correct
    ?L75("والحكم على توقعك: اتفق مع القانون فعلًا. PV ثابت عند ثبات الحرارة، فتنصيف الحجم يضاعف الضغط، ولهذا يرسم P مقابل 1/V خطًا مستقيمًا ميله k.",
      "Verdict on your prediction: it agrees with the law. PV is constant at constant temperature, so halving the volume doubles the pressure, which is why P against 1/V is a straight line of slope k.")
    :PRED75.i===1
    ?L75("والحكم على توقعك: كمية الغاز ثابتة فعلًا، لكن ضغطها ليس ثابتًا. الجزيئات نفسها في نصف الحيز تصطدم بالجدران ضعف عدد المرات فيتضاعف الضغط.",
      "Verdict on your prediction: the amount of gas is indeed fixed, but its pressure is not. The same molecules in half the space strike the walls twice as often, so the pressure doubles.")
    :L75("والحكم على توقعك: عكست العلاقة. الحيز الأصغر يعني اصطدامات أكثر بالجدران لا أقل، فيتضاعف الضغط عند تنصيف الحجم.",
      "Verdict on your prediction: you inverted the relation. A smaller space means more wall collisions, not fewer, so the pressure doubles when the volume halves.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp75Result";
  div.innerHTML="<b>"+L75("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED75.choiceEn:PRED75.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L75("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 10 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn75=btn.onclick;
    btn.onclick=function(){
      if(is75()&&!PRED75){flashPred();return;}
      var r=prevBtn75.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED75)LAB_SESSION.pred75=PRED75;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter75=enterLab;
    enterLab=function(){
      if(is75()&&!PRED75){try{render75();}catch(e){}flashPred();return;}
      return prevEnter75.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen75=openExp;
    openExp=function(n){
      var r=prevOpen75.apply(this,arguments);
      try{if(+n===75)render75();else hide75();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang75=applyLang;
    applyLang=function(l){
      var r=prevLang75.apply(this,arguments);
      try{if(is75())render75();else hide75();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp75=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp75.apply(this,arguments);
      try{if(exp&&exp.n===75&&PRED75)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is75())render75();}catch(e){}
})();
