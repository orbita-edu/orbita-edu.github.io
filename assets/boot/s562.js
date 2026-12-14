
"use strict";
/* =====================================================================
   Exp 80 ONLY (Magnetism Batch 2, converted to the optics
   standard): prep contract +
   prediction. Additive and confined to experiment 80: it
   restructures ONLY 80's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 80's own goal, instructions and theory
   entry, physics untouched), and locks 80's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED80=null;
var PRED_Q={
  ar:"ملف بحث داخل ملف لولبي عند تيار ثابت: مرة تقلبه 180° ومرة تسحبه خارجًا بالسرعة نفسها. قفزة الجلفانومتر الباليستي:",
  en:"A search coil inside a solenoid at fixed current: once you flip it 180° and once you withdraw it, at the same speed. The ballistic galvanometer throw:"};
var PRED_OPTS=[
  {ar:"قفزة القلب ضعف قفزة السحب، لأن القلب يعكس الفيض فيتغير الارتباط بمقدار 2NAB",en:"The flip throw is twice the withdrawal throw, because flipping reverses the flux so the linkage changes by 2NAB"},
  {ar:"القفزتان متساويتان، لأن الفيض الابتدائي نفسه في الحالتين",en:"The two throws are equal, because the initial flux is the same in both cases"},
  {ar:"قفزة السحب ضعف قفزة القلب، لأن الملف يخرج من المجال كليًا",en:"The withdrawal throw is twice the flip throw, because the coil leaves the field entirely"}];
function L80(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is80(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===80);}catch(e){return false;}}
function isConverted80(n){return [2,3,4,5,10,11,12,13,14,15,16,17,18,19,20,21,22,23,26,27,28,31,32,33,34,35,37,40,45,46,47,48,49,50,51,53,54,55,56,57,58,60,61,62,65,66,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,91,92,93,94,95,96,97,98,99,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN80(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED80&&PRED80.i===i?" sel":"")+'" data-pred80="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L80("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L80("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp80LockNote"></p>';
}
function render80(){
  if(!is80()){hide80();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp80Method"),obj=mkCard("exp80Objectives"),princ=mkCard("exp80Principle"),pred=mkCard("exp80Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L80("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L80("بدّل الملفات اللولبية من قائمة العينات في الدوك: أ وب وج بكثافات لفات معلنة، وصفوف كل ملف محفوظة كما تركتها، وإكمال أي ملف واحد يكفي.","Switch solenoids from the dock sample popover: A, B and C with stated turns densities, with every solenoid keeping its own preserved rows exactly as you left them, and completing any one solenoid is enough.")+"</li>"
    +"<li>"+L80("شغّل المصدر بمفتاحه واضبط التيار بمقبضه من 0.5 إلى 3 A أو من القائمة الجانبية، واختر حركة القلب أو السحب بجسر الحركة، وتأكد أن ميل ملف البحث صفر.","Switch the supply on with its rocker and set the current with its knob from 0.5 to 3 A or from the side menu, choose the flip or withdrawal movement at the movement bridge, and make sure the search-coil tilt is zero.")+"</li>"
    +"<li>"+L80("اسحب ملف البحث نفسه بيدك في حركة واحدة سريعة حاسمة حتى نهاية القلب أو السحب، وراقب قفزة الجلفانومتر الباليستي وعلامة القمة الواقفة عندها.","Drag the search coil itself by hand in one quick decisive movement to the end of the flip or the withdrawal, and watch the ballistic galvanometer throw and the peak marker standing at it.")+"</li>"
    +"<li>"+L80("اقرأ التيار على الأميتر والقفزة على تدريج الجلفانومتر لأقرب ربع تدريج، ثم سجّل الصف قبل تغيير أي إعداد، فتغيير الإعدادات يزيل القفزة الواقفة.","Read the current on the ammeter and the throw on the galvanometer scale to the nearest quarter division, then record the row before changing any setting, for changing the settings clears the standing throw.")+"</li>"
    +"<li>"+L80("كرر عند ستة تيارات مختلفة على الأقل بمدى 2.0 A وبينها تيار عند 2.5 A أو أكثر وقلب وسحب محسوبان، فالصف المائل أو البطيء أو المكرر مستبعد وسببه مسمّى.","Repeat at at least six different currents spanning 2.0 A with a current at 2.5 A or more among them and a counted flip and withdrawal; a tilted, slow or repeated row is excluded with its cause named.")+"</li>"
    +"<li>"+L80("افتح لوحة الرسم والاستخراج: B ضد I وخط من الأصل ميله μ₀n بخطوات التعويض، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: B against I with a line through the origin whose slope is mu0 n in substitution steps, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L80("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L80("تفسّر قياس الفيض بالشحنة: تغير ارتباط الفيض على المقاومة الكلية شحنة، والقفزة تقرأها بالمعايرة.","Explain measuring flux by charge: the change of flux linkage over the total resistance is a charge, and the throw reads it through the calibration.")+"</li>"
    +"<li>"+L80("تقلب ملف البحث وتسحبه بيدك عند تيارات متباعدة، وتتعرف أثر الميل والحركة البطيئة.","Flip and withdraw the search coil by hand at well-spread currents, and recognise the effect of tilt and of a slow movement.")+"</li>"
    +"<li>"+L80("تبني رسم B ضد I وتستخرج μ₀n من ميل الخط وتقارنه بالمعلن من كثافة اللفات.","Build the graph of B against I and extract mu0 n from the slope of the line and compare it with the stated turns density.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L80("مبدأ العمل","Principle of work")+"</h2><p>"
    +L80("ملف البحث داخل المجال يرتبط به فيض NAB. قلبه 180° يعكس الفيض فيتغير الارتباط بمقدار 2NAB، وسحبه خارجًا يلغيه فيتغير بمقدار NAB، والشحنة العابرة هي التغير على المقاومة الكلية، وقفزة الجلفانومتر تقرأ الشحنة بمعايرته المعلنة. من كل قفزة تحسب B، ورسم B ضد تيار الملف اللولبي خط من الأصل ميله μ₀n. الملف المائل يرتبط به فيض مضروب في جيب تمام ميله، والحركة البطيئة تسرّب الشحنة أثناءها، فصفوفهما مستبعدة بالاسم.",
    "The search coil inside the field is linked by a flux NAB. Flipping it through 180° reverses the flux, so the linkage changes by 2NAB, and withdrawing it removes the flux, changing the linkage by NAB; the charge that passes is the change over the total resistance, and the galvanometer throw reads the charge through its stated calibration. From every throw you compute B, and plotting B against the solenoid current gives a line through the origin of slope mu0 n. A tilted coil links flux multiplied by the cosine of its tilt, and a slow movement leaks the charge during the motion, so their rows are excluded by name.")
    +'</p><div class="c99-formula" dir="ltr">Q = Δλ / R = k θ,   Δλ = 2NAB (flip), NAB (withdrawal),   B = μ₀nI</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred80]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred80"));};});
  syncGate();
}
function hide80(){
  ["exp80Method","exp80Objectives","exp80Principle","exp80Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted80(curN80())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is80()){
    var ok=!!PRED80;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp80LockNote");
    if(note)note.textContent=ok
      ?L80("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L80("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted80(curN80())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp80Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED80={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred80=PRED80;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred80=PRED80;}catch(e){}
  render80();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp80Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[80]:null;}catch(e){}
  if(rep){try{rep.pred80={i:PRED80.i,correct:PRED80.correct,choiceAr:PRED80.choiceAr,choiceEn:PRED80.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred80=PRED80;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===80&&lr.meta&&lr.result){
      meas=L80("نتيجتك المقاسة في الجلسة دي: استخرجت μ₀n يساوي "+lr.meta.mu0nExt+" mT/A من "+lr.meta.runs+" صفوف محسوبة.","Your measured outcome in this session: you extracted mu0 n of "+lr.meta.mu0nExt+" mT/A from "+lr.meta.runs+" counted rows.");
    }
  }catch(e){}
  var verdict=PRED80.correct
    ?L80("والحكم على توقعك: اتفق مع القانون فعلًا. السحب يلغي الفيض فيتغير الارتباط بمقدار NAB، والقلب يعكسه فيتغير بمقدار 2NAB، والشحنة والقفزة تتبعان التغير لا الفيض الابتدائي.",
      "Verdict on your prediction: it agrees with the law. Withdrawing removes the flux so the linkage changes by NAB, flipping reverses it so the linkage changes by 2NAB, and the charge and throw follow the change, not the initial flux.")
    :PRED80.i===1
    ?L80("والحكم على توقعك: الفيض الابتدائي واحد فعلًا، لكن الجلفانومتر يقرأ تغير الارتباط لا قيمته، وتغير القلب ضعف تغير السحب، فقفزته ضعفها.",
      "Verdict on your prediction: the initial flux is indeed the same, but the galvanometer reads the change of linkage, not its value, and the flip change is twice the withdrawal change, so its throw is twice.")
    :L80("والحكم على توقعك: الخروج الكلي من المجال يلغي الفيض فقط، أما القلب فيمر بالصفر إلى العكس الكامل، فتغيره ضعف تغير السحب وقفزته ضعفها.",
      "Verdict on your prediction: leaving the field entirely only removes the flux, while flipping passes through zero to the full reverse, so its change is twice the withdrawal change and its throw is twice.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp80Result";
  div.innerHTML="<b>"+L80("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED80.choiceEn:PRED80.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L80("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 80 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn80=btn.onclick;
    btn.onclick=function(){
      if(is80()&&!PRED80){flashPred();return;}
      var r=prevBtn80.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED80)LAB_SESSION.pred80=PRED80;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter80=enterLab;
    enterLab=function(){
      if(is80()&&!PRED80){try{render80();}catch(e){}flashPred();return;}
      return prevEnter80.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen80=openExp;
    openExp=function(n){
      var r=prevOpen80.apply(this,arguments);
      try{if(+n===80)render80();else hide80();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang80=applyLang;
    applyLang=function(l){
      var r=prevLang80.apply(this,arguments);
      try{if(is80())render80();else hide80();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp80=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp80.apply(this,arguments);
      try{if(exp&&exp.n===80&&PRED80)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is80())render80();}catch(e){}
})();
