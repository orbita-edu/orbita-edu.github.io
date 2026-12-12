
"use strict";
/* =====================================================================
   Exp 93 ONLY (Lab System V2, third bench of the optics
   expansion 92-100, born converted): prep contract +
   prediction. Additive and confined to experiment 93: it
   restructures ONLY 93's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 93's own goal, instructions and theory
   entry, physics untouched), and locks 93's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED93=null;
var PRED_Q={
  ar:"إيتالون فابري–بيرو تباعد لوحيه 0.25 mm يعمل عند الطول الموجي المعلن 632.8 nm. المدى الطيفي الحر لهذا الإيتالون، أي المسافة في الطول الموجي بين رتبتين متجاورتين، يساوي تقريبًا:",
  en:"A Fabry-Perot etalon of plate spacing 0.25 mm is used at the stated wavelength 632.8 nm. The free spectral range of this etalon, the wavelength distance between two adjacent orders, is about:"};
var PRED_OPTS=[
  {ar:"0.80 nm تقريبًا، لأن المدى الطيفي الحر λ² على 2d أي 632.8² على 500000",en:"About 0.80 nm, because the free spectral range is lambda squared over 2d, that is 632.8 squared over 500000"},
  {ar:"1.60 nm تقريبًا، لأن المدى الطيفي الحر λ² على d أي 632.8² على 250000",en:"About 1.60 nm, because the free spectral range is lambda squared over d, that is 632.8 squared over 250000"},
  {ar:"0.40 nm تقريبًا، لأن المدى الطيفي الحر λ² على 4d أي 632.8² على 1000000",en:"About 0.40 nm, because the free spectral range is lambda squared over 4d, that is 632.8 squared over 1000000"}];
function L93(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is93(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===93);}catch(e){return false;}}
function isConverted93(n){return [2,3,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,76,77,78,79,83,84,85,86,87,88,92,93,94,95,96,97,100,4,5,10,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN93(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c93-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c93-opt'+(PRED93&&PRED93.i===i?" sel":"")+'" data-pred93="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L93("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L93("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c93-locknote" id="exp93LockNote"></p>';
}
function render93(){
  if(!is93()){hide93();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp93Method"),obj=mkCard("exp93Objectives"),princ=mkCard("exp93Principle"),pred=mkCard("exp93Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L93("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L93("اختر إيتالونًا من قائمة العينات في الدوك: إيتالون أ أو ب أو ج، والطول الموجي المعلن 632.8 nm والبعد البؤري المعلن 200 mm للجميع، وتباعد كل إيتالون ودقته الطيفية مخفيان حتى الاستخراج، وإكمال أي إيتالون واحد يكفي.","Choose an etalon from the dock sample popover: etalon A, B or C, with the stated wavelength 632.8 nm and stated focal length 200 mm for all, the spacing and finesse of each etalon hidden until the extraction, and completing any one etalon is enough.")+"</li>"
    +"<li>"+L93("شغّل طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح في المشهد حتى تظهر الحلقات متحدة المركز، فبلا طاقة لا حلقات على الشاشة والتسجيل مرفوض ويُسمّى سببه.","Switch the lamp power on at the bench switches in the side menu or at the lamp switch in the scene until the concentric rings stand, for with no power there are no rings on the screen and recording is refused with its cause named.")+"</li>"
    +"<li>"+L93("عدّ الحلقات من المركز إلى الخارج، فأول حلقة حول البقعة المركزية هي p تساوي 1، واسحب العلامتين بيدك حتى تقفا على جانبيها تمامًا واقرأ القطر على مقياس المليمتر وسجّل.","Count the rings from the centre outward, the first ring around the central spot being p equals 1, and drag the two markers by hand until they stand exactly on its two sides, read the diameter on the millimetre scale, and record.")+"</li>"
    +"<li>"+L93("كرر للحلقات بالترتيب واحدة بعد الأخرى إلى الخارج حتى خمس حلقات محسوبة على الأقل. قياس علامتاه لا تقفان على حلقة، أو حلقة خارج ترتيب العدّ، يُستبعد ويُسمّى سببه.","Repeat for the rings in order, one after the next outward, to at least five counted rings. A row whose markers do not stand on a ring, or a ring out of the counting order, is excluded with its cause named.")+"</li>"
    +"<li>"+L93("بدّل إلى مرحلة مسح البيزو من القائمة الجانبية، واسحب مقبض البيزو على حامل الإيتالون حتى تمشي قمم النفاذ على أثر الكاشف ثم تستقر، وضع العلامتين الخضراوين على مركزي قمتين متجاورتين والصفراوين عند نصف ارتفاع قمة واحدة، وسجّل قياس المسح.","Switch to the piezo scan stage from the side menu, drag the piezo knob on the etalon mount until the transmission peaks walk on the detector trace and then stand still, stand the teal markers on two adjacent peak centres and the amber ones at the half height of one peak, and record the scan measurement.")+"</li>"
    +"<li>"+L93("افتح لوحة الرسم والاستخراج: نقاط (1 ناقص cos θ) ضد p بالصيغة الدقيقة مرسومة تلقائيًا من حلقاتك، وخطوات الميل والتعويض حتى التباعد والمدى الطيفي الحر والدقة الطيفية بأرقامك، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: the points of (1 minus cos theta) against p in the exact form are drawn automatically from your rings, and the slope and substitution steps up to the spacing, the free spectral range and the finesse carry your numbers, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L93("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L93("تفسّر مقياس فابري–بيرو بوصفه تقسيمًا للسعة بالانعكاسات المتعددة: لوحان مطليان يعكسان الشعاع بينهما، فلا ينفذ بقوة إلا عند 2d cos θ تساوي mλ، فتظهر حلقات حادة متحدة المركز.","Explain the Fabry-Perot interferometer as division of amplitude by multiple reflections: two coated plates reflect the beam between them, so it is transmitted strongly only where 2d cos(theta) equals m lambda, and sharp concentric rings appear.")+"</li>"
    +"<li>"+L93("تقيس أقطار الحلقات بعلامتين تسحبهما بيدك على مقياس مليمتر بالترتيب من المركز، وتمسح البيزو بيدك وتضع علامات القمم ونصف الارتفاع على أثر الكاشف.","Measure the ring diameters with two markers you drag by hand on a millimetre scale in order from the centre, and scan the piezo by hand and stand the peak and half-height markers on the detector trace.")+"</li>"
    +"<li>"+L93("تبني رسم (1 ناقص cos θ) ضد رتبة الحلقة بالصيغة الدقيقة لا بتقريب مربع القطر، وتستخرج من ميله تباعد الإيتالون والمدى الطيفي الحر، ومن قياس المسح الدقة الطيفية.","Build the graph of (1 minus cos theta) against the ring index in the exact form, not the diameter-squared approximation, and extract from its slope the etalon spacing and the free spectral range, and from the scan measurement the finesse.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L93("مبدأ العمل","Principle of work")+"</h2><p>"
    +L93("ينعكس الشعاع بين اللوحين المطليين ذهابًا وعودة مرات كثيرة، فلا ينفذ بقوة إلا عند زوايا تحقق 2d cos θ تساوي mλ، فتقف على الشاشة حلقات متحدة المركز. عدّ الحلقات من المركز يعطي (1 ناقص cos θ) يساوي pλ على 2d بالضبط، فميل خطه ضد p هو λ على 2d، ومنه التباعد والمدى الطيفي الحر λ² على 2d. وحين يمسح البيزو التباعد تمشي قمم النفاذ على أثر الكاشف، والدقة الطيفية مسافة قمتين متجاورتين على عرض القمة عند نصف ارتفاعها.",
    "The beam reflects between the coated plates out and back many times, so it is transmitted strongly only at angles satisfying 2d cos(theta) equals m lambda, and concentric rings stand on the screen. Counting the rings from the centre gives (1 minus cos theta) equals p lambda over 2d exactly, so the slope of its line against p is lambda over 2d, and from it come the spacing and the free spectral range, lambda squared over 2d. And when the piezo scans the spacing, the transmission peaks walk on the detector trace, and the finesse is the spacing of two adjacent peaks over the peak width at its half height.")
    +'</p><div class="c93-formula" dir="ltr">1 &minus; cos&theta; = p&lambda;/(2d) &nbsp;&nbsp; , &nbsp;&nbsp; d = &lambda;/(2&middot;slope) &nbsp;&nbsp; , &nbsp;&nbsp; &Delta;&lambda; = &lambda;&sup2;/(2d) &nbsp;&nbsp; , &nbsp;&nbsp; &#8497; = S/W</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred93]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred93"));};});
  syncGate();
}
function hide93(){
  ["exp93Method","exp93Objectives","exp93Principle","exp93Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted93(curN93())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c93-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is93()){
    var ok=!!PRED93;
    btn.disabled=!ok;btn.classList.toggle("c93-locked",!ok);
    var note=document.getElementById("exp93LockNote");
    if(note)note.textContent=ok
      ?L93("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L93("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted93(curN93())){btn.disabled=false;btn.classList.remove("c93-locked");}
}
function flashPred(){
  var p=document.getElementById("exp93Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c93-flash");void p.offsetWidth;p.classList.add("c93-flash");
}
function choosePred(i){
  PRED93={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred93=PRED93;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred93=PRED93;}catch(e){}
  render93();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp93Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[93]:null;}catch(e){}
  if(rep){try{rep.pred93={i:PRED93.i,correct:PRED93.correct,choiceAr:PRED93.choiceAr,choiceEn:PRED93.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred93=PRED93;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===93&&lr.meta&&lr.result){
      meas=L93("نتيجتك المقاسة في الجلسة دي: لإيتالونك جاء ميل خطك "+lr.meta.slope+" لكل حلقة من "+lr.meta.runs+" حلقات محسوبة، واستخرجت تباعدًا "+lr.meta.dExt+" mm ومدى طيفيًا حرًا "+lr.meta.fsr+" nm ودقة طيفية "+lr.meta.fin+".",
        "Your measured outcome in this session: for your etalon your line's slope came out as "+lr.meta.slope+" per ring from "+lr.meta.runs+" counted rings, and you extracted a spacing of "+lr.meta.dExt+" mm, a free spectral range of "+lr.meta.fsr+" nm and a finesse of "+lr.meta.fin+".");
    }
  }catch(e){}
  var verdict=PRED93.correct
    ?L93("والحكم على توقعك: اتفق مع القانون فعلًا. المدى الطيفي الحر λ² على 2d أي 632.8² على 500000 فيساوي نحو 0.80 nm، وعامل الاثنين فيه هو ذهاب الشعاع وعودته بين اللوحين.",
      "Verdict on your prediction: it agrees with the law. The free spectral range is lambda squared over 2d, that is 632.8 squared over 500000, about 0.80 nm, and its factor of two is the round trip of the beam between the plates.")
    :PRED93.i===1
    ?L93("والحكم على توقعك: نسيت عامل الاثنين. الشعاع يقطع التباعد ذهابًا وعودة بين اللوحين، فشرط النهاية العظمى 2d cos θ والمدى الطيفي الحر λ² على 2d لا على d، فيساوي نحو 0.80 nm لا 1.60 nm.",
      "Verdict on your prediction: you forgot the factor of two. The beam crosses the spacing out and back between the plates, so the maximum condition is 2d cos(theta) and the free spectral range is lambda squared over 2d, not over d, about 0.80 nm and not 1.60 nm.")
    :L93("والحكم على توقعك: ضاعفت عامل الاثنين مرتين. الذهاب والعودة محسوبان مرة واحدة في 2d، فالمدى الطيفي الحر λ² على 2d يساوي نحو 0.80 nm لا نصفها.",
      "Verdict on your prediction: you doubled the factor of two twice. The round trip is counted once in 2d, so the free spectral range, lambda squared over 2d, is about 0.80 nm and not half of it.");
  var div=document.createElement("div");
  div.className="c93-result";div.id="exp93Result";
  div.innerHTML="<b>"+L93("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED93.choiceEn:PRED93.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L93("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 93 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn93=btn.onclick;
    btn.onclick=function(){
      if(is93()&&!PRED93){flashPred();return;}
      var r=prevBtn93.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED93)LAB_SESSION.pred93=PRED93;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter93=enterLab;
    enterLab=function(){
      if(is93()&&!PRED93){try{render93();}catch(e){}flashPred();return;}
      return prevEnter93.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen93=openExp;
    openExp=function(n){
      var r=prevOpen93.apply(this,arguments);
      try{if(+n===93)render93();else hide93();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang93=applyLang;
    applyLang=function(l){
      var r=prevLang93.apply(this,arguments);
      try{if(is93())render93();else hide93();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp93=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp93.apply(this,arguments);
      try{if(exp&&exp.n===93&&PRED93)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is93())render93();}catch(e){}
})();
