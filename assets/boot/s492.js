
"use strict";
/* =====================================================================
   Exp 95 ONLY (Lab System V2, fourth bench of the optics
   expansion 92-100, born converted): prep contract +
   prediction. Additive and confined to experiment 95: it
   restructures ONLY 95's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 95's own goal, instructions and theory
   entry, physics untouched), and locks 95's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED95=null;
var PRED_Q={
  ar:"حلقتا نيوتن المظلمتان m تساوي 10 وm تساوي 20 قطراهما 4.85 mm و6.86 mm عند الطول الموجي المعلن 589 nm. نصف قطر انحناء العدسة يساوي تقريبًا:",
  en:"Newton's dark rings m = 10 and m = 20 have diameters 4.85 mm and 6.86 mm at the stated wavelength 589 nm. The radius of curvature of the lens is about:"};
var PRED_OPTS=[
  {ar:"1.00 m تقريبًا، لأن ميل D² ضد m يساوي (6.86² ناقص 4.85²) على 10 أي 2.354 mm² لكل رتبة، وR يساوي الميل على 4λ",en:"About 1.00 m, because the slope of D squared against m is (6.86 squared minus 4.85 squared) over 10, that is 2.354 mm squared per order, and R is the slope over 4 lambda"},
  {ar:"0.50 m تقريبًا، لأن R يساوي الميل على 8λ",en:"About 0.50 m, because R is the slope over 8 lambda"},
  {ar:"2.00 m تقريبًا، لأن R يساوي الميل على 2λ",en:"About 2.00 m, because R is the slope over 2 lambda"}];
function L95(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is95(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===95);}catch(e){return false;}}
function isConverted95(n){return [2,3,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,76,77,78,79,83,84,85,86,87,88,92,93,94,95,96,97,100,4,5,10,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN95(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c95-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c95-opt'+(PRED95&&PRED95.i===i?" sel":"")+'" data-pred95="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L95("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L95("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c95-locknote" id="exp95LockNote"></p>';
}
function render95(){
  if(!is95()){hide95();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp95Method"),obj=mkCard("exp95Objectives"),princ=mkCard("exp95Principle"),pred=mkCard("exp95Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L95("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L95("اختر عدسة من قائمة العينات في الدوك: عدسة أ أو ب أو ج، والطول الموجي المعلن لمصباح الصوديوم 589 nm للجميع، ونصف قطر انحناء كل عدسة مخفي حتى الاستخراج، وإكمال أي عدسة واحدة يكفي.","Choose a lens from the dock sample popover: lens A, B or C, with the stated sodium wavelength 589 nm for all, the radius of curvature of each lens hidden until the extraction, and completing any one lens is enough.")+"</li>"
    +"<li>"+L95("شغّل طاقة مصباح الصوديوم من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح في المشهد حتى تظهر الحلقات المظلمة متحدة المركز في منظر العينية، فبلا طاقة لا حلقات والتسجيل مرفوض ويُسمّى سببه.","Switch the sodium lamp power on at the bench switches in the side menu or at the lamp switch in the scene until the concentric dark rings stand in the eyepiece field, for with no power there are no rings and recording is refused with its cause named.")+"</li>"
    +"<li>"+L95("عدّ الحلقات المظلمة من المركز إلى الخارج، فأول حلقة مظلمة حول البقعة المركزية هي m تساوي 1، وابدأ من m تساوي 5: اسحب عربة المجهر المتحرك بيدك حتى يقف الصليب على قلب الحلقة من يسارها، واقرأ الورنية لأقرب 0.01 mm، وسجّل القراءة اليسرى.","Count the dark rings from the centre outward, the first dark ring around the central spot being m equals 1, and begin at m equals 5: drag the travelling microscope carriage by hand until the crosshair stands on the heart of the ring on its left side, read the vernier to the nearest 0.01 mm, and record the left reading.")+"</li>"
    +"<li>"+L95("اسحب العربة عبر المركز حتى يقف الصليب على يمين الحلقة نفسها، بعدّ الحلقات من المركز في الاتجاه الثاني، وسجّل القراءة اليمنى، فالقطر هو الفرق بين قراءتيك. كرر كل ثالث حلقة إلى الخارج حتى m تساوي 23، ست حلقات محسوبة على الأقل بمدى رتب أربع عشرة على الأقل.","Drag the carriage across the centre until the crosshair stands on the right side of the same ring, counting the rings from the centre in the second direction, and record the right reading, the diameter being the difference of your two readings. Repeat every third ring outward up to m equals 23, at least six counted rings spanning at least fourteen orders.")+"</li>"
    +"<li>"+L95("افتح لوحة الرسم والاستخراج: نقاط D² ضد m مرسومة تلقائيًا من حلقاتك، وخط أفضل مطابقة بمقطع حر يمتص فجوة التلامس، وخطوات الميل والتعويض حتى نصف قطر الانحناء R بالمتر بأرقامك، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: the points of D squared against m are drawn automatically from your rings, the best fit line carries a free intercept absorbing the contact gap, and the slope and substitution steps up to the radius of curvature R in metres carry your numbers, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L95("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L95("تفسّر حلقات نيوتن بوصفها تقسيمًا للسعة في طبقة هواء متغيرة السمك: سمكها ينمو كمربع البعد عن نقطة التلامس، فتنطفئ الحلقات المظلمة حيث 2t تساوي mλ.","Explain Newton's rings as division of amplitude in an air film of varying thickness: its thickness grows as the square of the distance from the contact point, so the dark rings are extinguished where 2t equals m lambda.")+"</li>"
    +"<li>"+L95("تقيس أقطار الحلقات المظلمة بالمجهر المتحرك: صليب تسحبه بيدك على جانبي كل حلقة وقراءتا ورنية لأقرب 0.01 mm، والقطر فرقهما.","Measure the dark ring diameters with the travelling microscope: a crosshair you drag by hand to the two sides of each ring and two vernier readings to the nearest 0.01 mm, the diameter being their difference.")+"</li>"
    +"<li>"+L95("تبني رسم D² ضد رتبة الحلقة m بمقطع حر يمتص فجوة التلامس، وتستخرج من ميله 4λR نصف قطر انحناء العدسة بالمتر.","Build the graph of D squared against the ring order m with a free intercept absorbing the contact gap, and extract from its slope, 4 lambda R, the radius of curvature of the lens in metres.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L95("مبدأ العمل","Principle of work")+"</h2><p>"
    +L95("طبقة الهواء بين سطح العدسة المحدب واللوح المستوي سمكها صفر عند التلامس وينمو كمربع البعد عنه، فالضوء المنعكس من سطحيها ينطفئ حيث 2t تساوي mλ، وتقف حلقات مظلمة متحدة المركز. من هندسة السطح الكروي يخرج مربع قطر الحلقة المظلمة D² يساوي 4mλR زائد ثابت تلامس، فميل خطه ضد m هو 4λR، ومنه نصف قطر الانحناء R يساوي الميل على 4λ، والمقطع الحر يمتص فجوة التلامس الصغيرة فلا يمس الميل.",
    "The air film between the convex surface of the lens and the flat plate has zero thickness at the contact and grows as the square of the distance from it, so the light reflected from its two surfaces is extinguished where 2t equals m lambda, and concentric dark rings stand. From the geometry of the spherical surface, the dark ring diameter squared, D squared, equals 4 m lambda R plus a contact constant, so the slope of its line against m is 4 lambda R, and from it the radius of curvature R is the slope over 4 lambda, the free intercept absorbing the small contact gap without touching the slope.")
    +'</p><div class="c95-formula" dir="ltr">D&sup2; = 4m&lambda;R + c &nbsp;&nbsp; , &nbsp;&nbsp; slope = 4&lambda;R &nbsp;&nbsp; , &nbsp;&nbsp; R = slope/(4&lambda;)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred95]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred95"));};});
  syncGate();
}
function hide95(){
  ["exp95Method","exp95Objectives","exp95Principle","exp95Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted95(curN95())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c95-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is95()){
    var ok=!!PRED95;
    btn.disabled=!ok;btn.classList.toggle("c95-locked",!ok);
    var note=document.getElementById("exp95LockNote");
    if(note)note.textContent=ok
      ?L95("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L95("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted95(curN95())){btn.disabled=false;btn.classList.remove("c95-locked");}
}
function flashPred(){
  var p=document.getElementById("exp95Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c95-flash");void p.offsetWidth;p.classList.add("c95-flash");
}
function choosePred(i){
  PRED95={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred95=PRED95;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred95=PRED95;}catch(e){}
  render95();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp95Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[95]:null;}catch(e){}
  if(rep){try{rep.pred95={i:PRED95.i,correct:PRED95.correct,choiceAr:PRED95.choiceAr,choiceEn:PRED95.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred95=PRED95;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===95&&lr.meta&&lr.result){
      meas=L95("نتيجتك المقاسة في الجلسة دي: لعدستك جاء ميل خطك "+lr.meta.slope+" mm² لكل رتبة من "+lr.meta.runs+" حلقات محسوبة، واستخرجت نصف قطر انحناء "+lr.meta.rExt+" m.",
        "Your measured outcome in this session: for your lens your line's slope came out as "+lr.meta.slope+" mm squared per order from "+lr.meta.runs+" counted rings, and you extracted a radius of curvature of "+lr.meta.rExt+" m.");
    }
  }catch(e){}
  var verdict=PRED95.correct
    ?L95("والحكم على توقعك: اتفق مع القانون فعلًا. ميل D² ضد m يساوي (6.86² ناقص 4.85²) على 10 أي 2.354 mm² لكل رتبة، وR يساوي الميل على 4λ أي 2.354 على 0.002356 فيساوي نحو 1.00 m.",
      "Verdict on your prediction: it agrees with the law. The slope of D squared against m is (6.86 squared minus 4.85 squared) over 10, that is 2.354 mm squared per order, and R is the slope over 4 lambda, 2.354 over 0.002356, about 1.00 m.")
    :PRED95.i===1
    ?L95("والحكم على توقعك: ضاعفت عامل الأربعة. القانون D² تساوي 4mλR فالميل 4λR وR يساوي الميل على 4λ لا على 8λ، فيساوي نحو 1.00 m لا نصفها، وعامل الأربعة جاء من تربيع القطر الذي هو ضعف نصف القطر.",
      "Verdict on your prediction: you doubled the factor of four. The law is D squared equals 4 m lambda R, so the slope is 4 lambda R and R is the slope over 4 lambda, not over 8 lambda, about 1.00 m and not half of it, the factor of four coming from squaring the diameter, which is twice the radius.")
    :L95("والحكم على توقعك: أسقطت نصف عامل الأربعة. الميل 4λR لا 2λR، فـR يساوي الميل على 4λ يساوي نحو 1.00 m لا ضعفها، لأن D² أربعة أمثال مربع نصف قطر الحلقة.",
      "Verdict on your prediction: you dropped half of the factor of four. The slope is 4 lambda R, not 2 lambda R, so R is the slope over 4 lambda, about 1.00 m and not twice it, because D squared is four times the square of the ring radius.");
  var div=document.createElement("div");
  div.className="c95-result";div.id="exp95Result";
  div.innerHTML="<b>"+L95("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED95.choiceEn:PRED95.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L95("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 95 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn95=btn.onclick;
    btn.onclick=function(){
      if(is95()&&!PRED95){flashPred();return;}
      var r=prevBtn95.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED95)LAB_SESSION.pred95=PRED95;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter95=enterLab;
    enterLab=function(){
      if(is95()&&!PRED95){try{render95();}catch(e){}flashPred();return;}
      return prevEnter95.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen95=openExp;
    openExp=function(n){
      var r=prevOpen95.apply(this,arguments);
      try{if(+n===95)render95();else hide95();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang95=applyLang;
    applyLang=function(l){
      var r=prevLang95.apply(this,arguments);
      try{if(is95())render95();else hide95();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp95=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp95.apply(this,arguments);
      try{if(exp&&exp.n===95&&PRED95)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is95())render95();}catch(e){}
})();
