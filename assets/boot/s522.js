
"use strict";
/* =====================================================================
   Exp 98 ONLY (Lab System V2, sixth bench of the optics
   expansion 92-100, born converted): prep contract +
   prediction. Additive and confined to experiment 98: it
   restructures ONLY 98's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 98's own goal, instructions and theory
   entry, physics untouched), and locks 98's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED99=null;
var PRED_Q={
  ar:"الحزمة المنعكسة مستقطبة تمامًا عند 56.7°. معامل انكسار الزجاج يساوي تقريبًا:",
  en:"The reflected beam is fully polarised at 56.7 degrees. The refractive index of the glass is about:"};
var PRED_OPTS=[
  {ar:"1.52 تقريبًا، لأن معامل الانكسار يساوي ظل زاوية بروستر وظل 56.7° يساوي 1.52",en:"About 1.52, because the refractive index equals the tangent of the Brewster angle and the tangent of 56.7 degrees is 1.52"},
  {ar:"0.66 تقريبًا، لأن معامل الانكسار يساوي ظل تمام زاوية بروستر",en:"About 0.66, because the refractive index equals the cotangent of the Brewster angle"},
  {ar:"1.20 تقريبًا، لأن معامل الانكسار يساوي جيب زاوية بروستر على جيب تمامها مضروبًا في شيء",en:"About 1.20, because the refractive index equals the sine of the Brewster angle"}];
function L99(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is99(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===99);}catch(e){return false;}}
function isConverted99(n){return [2,3,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,76,77,78,79,83,84,85,86,87,88,92,93,94,95,96,98,97,100,4,5,10,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN99(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED99&&PRED99.i===i?" sel":"")+'" data-pred99="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L99("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L99("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp99LockNote"></p>';
}
function render99(){
  if(!is99()){hide99();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp99Method"),obj=mkCard("exp99Objectives"),princ=mkCard("exp99Principle"),pred=mkCard("exp99Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L99("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L99("اختر كتلة زجاجية من قائمة العينات في الدوك: كتلة أ أو ب أو ج، والليزر الأحمر المعلن على لوحته 650 nm للجميع، ومعامل انكسار كل كتلة الحقيقي مخفي حتى الاستخراج، وإكمال أي كتلة واحدة يكفي.","Choose a glass block from the dock sample popover: block A, B or C, with the red laser stated 650 nm on its plate for all, the true refractive index of each block hidden until the extraction, and completing any one block is enough.")+"</li>"
    +"<li>"+L99("شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد حتى تظهر الحزمة المنعكسة على ذراع الكاشف، فبلا طاقة لا حزمة والتسجيل مرفوض ويُسمّى سببه.","Switch the laser power on at the bench switches in the side menu or at the supply rocker in the scene until the reflected beam stands on the detector arm, for with no power there is no beam and recording is refused with its cause named.")+"</li>"
    +"<li>"+L99("عاير صفر المنصة: اسحب طاولة الدوران أو شريط الفيرنيه المكبر حتى تقف زاوية السقوط عند صفر، سقوط عمودي تنعكس فيه الحزمة على نفسها، ثم ثبّت الصفر من القائمة الجانبية، فمن غير معايرة لا زاوية تُحسَب.","Calibrate the stage zero: drag the rotation stage or the magnified vernier strip until the incidence angle stands at zero, normal incidence where the beam reflects back on itself, then set the zero from the side menu, for without calibration no angle counts.")+"</li>"
    +"<li>"+L99("اسحب قرص المستقطب بيدك حتى يقف عند 45° فتحمل الحزمة مركبتي s وp متساويتين، واسحب قرص المحلّل بيدك حتى يقف عند 90° قاطعًا مركبة s فلا يقرأ العداد إلا مركبة p التي تتلاشى عند زاوية بروستر.","Drag the polariser disc by hand until it stands at 45 degrees, so the beam carries equal s and p parts, and drag the analyser disc by hand until it stands at 90 degrees, crossing the s part, so the meter reads the p part alone, the one that vanishes at the Brewster angle.")+"</li>"
    +"<li>"+L99("اسحب الطاولة إلى زاوية سقوط 44° واقرأ الفيرنيه لأقرب 0.1° والعداد التناظري لأقرب نصف قسم وسجّل، ثم كرر عند الزوايا الأكبر واحدة واحدة حتى 70° ولاحظ القراءة تهبط نحو حد أدنى عميق ثم تصعد، حتى تسع زوايا محسوبة على الأقل بمدى 18° وثلاث على كل جانب من الحد الأدنى.","Drag the stage to an incidence angle of 44 degrees, read the vernier to the nearest 0.1 degree and the analog meter to the nearest half division and record, then repeat at the larger angles one by one up to 70 degrees, watching the reading fall toward a deep minimum and rise beyond, to at least nine counted angles spanning 18 degrees with three on each side of the minimum.")+"</li>"
    +"<li>"+L99("افتح لوحة الرسم والاستخراج: نقاط الشدة I ضد زاوية السقوط θ مرسومة تلقائيًا من قياساتك ومنحنى فرينل الموافق حدّه الأدنى زاوية بروستر، وخطوات التعويض حتى معامل الانكسار بظل تلك الزاوية بأرقامك، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: the points of the intensity I against the incidence angle theta are drawn automatically from your rows, the fitted Fresnel curve has its minimum at the Brewster angle, and the substitution steps lead to the refractive index as the tangent of that angle from your numbers, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L99("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L99("تفسّر الاستقطاب بالانعكاس بوصفه من عائلة تقسيم السعة: مركبة s تنعكس دائمًا ومركبة p تتلاشى عند زاوية بروستر وحدها، فيصبح الضوء المنعكس عندها مستقطبًا تمامًا وظل الزاوية يساوي معامل الانكسار.","Explain polarisation by reflection as of the division of amplitude family: the s part always reflects and the p part vanishes at the Brewster angle alone, so the reflected light there is fully polarised and the tangent of the angle equals the refractive index.")+"</li>"
    +"<li>"+L99("تقيس شدة مركبة p المنعكسة بعداد تناظري عند زوايا سقوط كثيرة على جانبي الحد الأدنى، وتقرأ فيرنيه طاولة الدوران لأقرب 0.1°.","Measure the reflected p intensity with an analog meter at many incidence angles either side of the minimum, reading the rotation stage vernier to the nearest 0.1 degree.")+"</li>"
    +"<li>"+L99("تبني رسم الشدة I ضد زاوية السقوط θ وتحدد زاوية بروستر من حد منحنى فرينل الموافق الأدنى وتستخرج من ظلها معامل انكسار الزجاج.","Build the graph of the intensity I against the incidence angle theta, fix the Brewster angle from the minimum of the fitted Fresnel curve, and extract the refractive index of the glass from its tangent.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L99("مبدأ العمل","Principle of work")+"</h2><p>"
    +L99("انعكاس الضوء عن سطح زجاجي لا يعامل مركبتي الاستقطاب بالتساوي: مركبة s واهتزازها عمودي على مستوى السقوط تنعكس دائمًا، ومركبة p واهتزازها في مستوى السقوط تنقص انعكاسيتها حتى تتلاشى تمامًا عند زاوية بروستر ثم تعود. فالمستقطب عند 45° يجعل المركبتين متساويتين في الحزمة الساقطة، والمحلّل القاطع مركبة s عند 90° يمرر مركبة p وحدها فيقرأ العداد انعكاسيتها وتهبط قراءته إلى الصفر عند زاوية بروستر. وعند تلك الزاوية يتعامد الشعاعان المنعكس والمنكسر، فيخرج من قانون سنل أن ظل زاوية بروستر من الهواء يساوي معامل انكسار الزجاج.",
    "Reflection of light from a glass surface does not treat the two polarisation parts alike: the s part, vibrating perpendicular to the plane of incidence, always reflects, while the p part, vibrating in the plane of incidence, reflects less and less until it vanishes entirely at the Brewster angle and then returns. The polariser at 45 degrees makes the two parts equal in the incident beam, and the analyser crossing the s part at 90 degrees passes the p part alone, so the meter reads its reflectance and its reading falls to zero at the Brewster angle. At that angle the reflected and refracted rays stand perpendicular, and Snell law then gives that the tangent of the Brewster angle from air equals the refractive index of the glass.")
    +'</p><div class="c99-formula" dir="ltr">n = tan &theta;B &nbsp;&nbsp; , &nbsp;&nbsp; I = K Rp(&theta;) &nbsp;&nbsp; , &nbsp;&nbsp; Rp(&theta;B) = 0 &nbsp;&nbsp; , &nbsp;&nbsp; &theta;B + &theta;t = 90&deg;</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred99]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred99"));};});
  syncGate();
}
function hide99(){
  ["exp99Method","exp99Objectives","exp99Principle","exp99Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted99(curN99())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is99()){
    var ok=!!PRED99;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp99LockNote");
    if(note)note.textContent=ok
      ?L99("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L99("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted99(curN99())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp99Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED99={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred99=PRED99;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred99=PRED99;}catch(e){}
  render99();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp99Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[99]:null;}catch(e){}
  if(rep){try{rep.pred99={i:PRED99.i,correct:PRED99.correct,choiceAr:PRED99.choiceAr,choiceEn:PRED99.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred99=PRED99;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===99&&lr.meta&&lr.result){
      meas=L99("نتيجتك المقاسة في الجلسة دي: لكتلتك جاء حد منحنى الشدة الأدنى عند زاوية بروستر "+lr.meta.tb+" درجة من "+lr.meta.runs+" زوايا محسوبة، واستخرجت معامل انكسار "+lr.meta.nExt+" بظل تلك الزاوية.",
        "Your measured outcome in this session: for your block the minimum of your intensity curve came at the Brewster angle "+lr.meta.tb+" degrees from "+lr.meta.runs+" counted angles, and you extracted a refractive index of "+lr.meta.nExt+" as the tangent of that angle.");
    }
  }catch(e){}
  var verdict=PRED99.correct
    ?L99("والحكم على توقعك: اتفق مع القانون فعلًا. معامل الانكسار يساوي ظل زاوية بروستر، وظل 56.7° يساوي نحو 1.52.",
      "Verdict on your prediction: it agrees with the law. The refractive index equals the tangent of the Brewster angle, and the tangent of 56.7 degrees is about 1.52.")
    :PRED99.i===1
    ?L99("والحكم على توقعك: أخذت المقلوب. 0.66 هو الظل التمامي لزاوية بروستر، ويخرج أيضًا من قراءة الزاوية من السطح مكان العمودي، والقانون ظل الزاوية من العمودي فيساوي نحو 1.52.",
      "Verdict on your prediction: you took the reciprocal. 0.66 is the cotangent of the Brewster angle, which also comes from reading the angle from the surface instead of the normal, and the law is the tangent of the angle from the normal, about 1.52.")
    :L99("والحكم على توقعك: أخذت الجيب مكان الظل. جيب 56.7° يساوي نحو 0.84 والقانون ظلها، لأن زاوية الانكسار عند بروستر متممة لزاوية السقوط فيخرج من سنل الظل لا الجيب، فيساوي نحو 1.52.",
      "Verdict on your prediction: you took the sine in place of the tangent. The sine of 56.7 degrees is about 0.84 and the law is its tangent, because the refraction angle at Brewster is the complement of the incidence angle, so Snell law gives the tangent, about 1.52.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp99Result";
  div.innerHTML="<b>"+L99("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED99.choiceEn:PRED99.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L99("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 98 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn99=btn.onclick;
    btn.onclick=function(){
      if(is99()&&!PRED99){flashPred();return;}
      var r=prevBtn99.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED99)LAB_SESSION.pred99=PRED99;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter99=enterLab;
    enterLab=function(){
      if(is99()&&!PRED99){try{render99();}catch(e){}flashPred();return;}
      return prevEnter99.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen99=openExp;
    openExp=function(n){
      var r=prevOpen99.apply(this,arguments);
      try{if(+n===99)render99();else hide99();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang99=applyLang;
    applyLang=function(l){
      var r=prevLang99.apply(this,arguments);
      try{if(is99())render99();else hide99();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp99=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp99.apply(this,arguments);
      try{if(exp&&exp.n===99&&PRED99)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is99())render99();}catch(e){}
})();
