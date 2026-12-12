
"use strict";
/* =====================================================================
   Exp 100 ONLY (Lab System V2, sixth bench of the optics
   expansion 92-100, born converted): prep contract +
   prediction. Additive and confined to experiment 100: it
   restructures ONLY 100 prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 100 own goal, instructions and theory
   entry, physics untouched), and locks 100 enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED100=null;
var PRED_Q={
  ar:"خط يظهر عند زاوية حيود 20.7° على محزوز 600 خط/مم في الرتبة الأولى. الطول الموجي يساوي تقريبًا:",
  en:"A line appears at a diffraction angle of 20.7 degrees on a 600 lines/mm grating in first order. Its wavelength is about:"};
var PRED_OPTS=[
  {ar:"589 nm تقريبًا، لأن تباعد المحزوز 1666.7 nm والطول الموجي يساوي التباعد في جيب الزاوية",en:"About 589 nm, because the grating spacing is 1666.7 nm and the wavelength equals the spacing times the sine of the angle"},
  {ar:"295 nm تقريبًا، لأن الخط من الرتبة الثانية فيُقسم على اثنين",en:"About 295 nm, because the line is second order so it is divided by two"},
  {ar:"1178 nm تقريبًا، لأن الطول الموجي ضعف التباعد في جيب الزاوية",en:"About 1178 nm, because the wavelength is twice the spacing times the sine of the angle"}];
function L100(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is100(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===100);}catch(e){return false;}}
function isConverted100(n){return [2,3,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,76,77,78,79,83,84,85,86,87,88,92,93,94,95,96,98,99,97,100,4,5,10,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN100(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c100-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c100-opt'+(PRED100&&PRED100.i===i?" sel":"")+'" data-pred100="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L100("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L100("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c100-locknote" id="exp100LockNote"></p>';
}
function render100(){
  if(!is100()){hide100();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp100Method"),obj=mkCard("exp100Objectives"),princ=mkCard("exp100Principle"),pred=mkCard("exp100Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L100("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L100("اختر مصباحًا مجهولًا من قائمة العينات في الدوك: مجهول أ أو ب أو ج، والمحزوز المعلن على لوحته 600 خط/مم للجميع، وعنصر كل مصباح وخطوطه الحقيقية مخفية حتى الاستخراج، وإكمال أي مصباح واحد يكفي.","Choose a mystery lamp from the dock sample popover: mystery A, B or C, with the grating stated 600 lines/mm on its plate for all, the element and true lines of each lamp hidden until the extraction, and completing any one lamp is enough.")+"</li>"
    +"<li>"+L100("شغّل طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد حتى تظهر خطوط الطيف في العدسة العينية، فبلا طاقة لا خطوط والتسجيل مرفوض ويُسمّى سببه.","Switch the lamp power on at the bench switches in the side menu or at the supply rocker in the scene until the spectral lines stand in the eyepiece, for with no power there are no lines and recording is refused with its cause named.")+"</li>"
    +"<li>"+L100("عاير صفر التلسكوب: اسحب ذراع التلسكوب أو شريط الفيرنيه المكبر حتى تقف الزاوية عند صفر على الحزمة المباشرة غير المنحرفة، ثم ثبّت الصفر من القائمة الجانبية، فمن غير معايرة لا زاوية تُحسَب. وأدر برغي الشق بيدك حتى يضيق الشق إلى 0.12 mm أو أقل فتحدّ الخطوط.","Set the telescope zero: drag the telescope arm or the magnified vernier strip until the angle stands at zero on the direct, undeviated beam, then set the zero from the side menu, for without calibration no angle counts. Turn the slit screw by hand until the slit narrows to 0.12 mm or less and the lines sharpen.")+"</li>"
    +"<li>"+L100("عاير بمصباح الزئبق: اسحب ذراع التلسكوب حتى يقف كل خط من خطوطه الخمسة المعلنة الأطوال الموجية على صليب العدسة العينية، واقرأ الفيرنيه لأقرب 0.05° وسجّل، حتى أربعة خطوط محسوبة على الأقل.","Calibrate with the mercury lamp: drag the telescope arm until each of its five lines of stated wavelength stands on the eyepiece crosshair, read the vernier to the nearest 0.05 degree and record, to at least four counted lines.")+"</li>"
    +"<li>"+L100("بدّل إلى المصباح المجهول من القائمة الجانبية، ووسّط كل خط من خطوطه على الصليب وسجّل زاويته، حتى ثلاثة خطوط محسوبة على الأقل. قياس قبل معايرة الصفر أو بشق واسع أو لمجهول قبل إكمال المعايرة أو خارج نافذة الرتبة الأولى أو بلا خط على الصليب أو مكرر الخط يُستبعد وسببه مكتوب بجانبه باسمه.","Switch to the mystery lamp in the side menu, centre each of its lines on the crosshair and record its angle, to at least three counted lines. A row before the zero calibration, with a wide slit, for an unknown before the calibration is complete, outside the first-order window, with no line on the crosshair, or repeating a line is excluded with its cause written beside it by name.")+"</li>"
    +"<li>"+L100("افتح لوحة الرسم والاستخراج: منحنى المعايرة sin θ ضد λ من نقاط الزئبق مرسوم تلقائيًا من قياساتك، والخطوط المجهولة مسقطة عليه، وخطوات التعويض حتى كل طول موجي مجهول وتعريف العنصر بأرقامك، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: the calibration curve sin theta against lambda from the mercury points is drawn automatically from your rows, the unknown lines projected onto it, and the substitution steps lead to each unknown wavelength and the element identification from your numbers, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L100("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L100("تفسّر المطياف بوصفه من عائلة التشتت والتحليل الطيفي: المحزوز يفرّق الأطوال الموجية بزوايا حيود مختلفة لأن d sin θ يساوي λ في الرتبة الأولى، وبصمة خطوط كل عنصر تعرّفه.","Explain the spectrograph as of the dispersion and spectroscopy family: the grating separates wavelengths at different diffraction angles because d sin theta equals lambda in first order, and the fingerprint of lines identifies each element.")+"</li>"
    +"<li>"+L100("تعاير المطياف بخطوط زئبق معلومة الأطوال الموجية، وتوسّط كل خط على صليب العدسة العينية وتقرأ فيرنيه الدائرة المقسمة لأقرب 0.05°.","Calibrate the spectrograph with mercury lines of known wavelength, centring each line on the eyepiece crosshair and reading the divided-circle vernier to the nearest 0.05 degree.")+"</li>"
    +"<li>"+L100("تبني منحنى المعايرة sin θ ضد λ وتقرأ منه الأطوال الموجية لخطوط مصباح مجهول وتعرّف عنصره من بصمتها.","Build the calibration curve sin theta against lambda, read the wavelengths of a mystery lamp lines off it, and identify its element from their fingerprint.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L100("مبدأ العمل","Principle of work")+"</h2><p>"
    +L100("محزوز الحيود سطح محفور بخطوط متوازية متباعدة بمسافة d، فإذا سقطت عليه حزمة متوازية من الموازي خرجت كل طول موجي في اتجاه يفرضه شرط التداخل البنّاء بين الخطوط المتجاورة: d sin θ يساوي m λ، وفي الرتبة الأولى m تساوي واحدًا. فكل خط طيفي يقف عند زاوية تكبر مع طوله الموجي. والمطياف لا يعرف الأطوال الموجية من لوحة المحزوز الاسمية، بل يُعاير بخطوط معلومة: خطوط الزئبق المعلنة ترسم منحنى sin θ ضد λ خطًا مستقيمًا مارًا بالأصل ميله مقلوب التباعد، ثم كل زاوية مجهولة تُقرأ من المنحنى طولًا موجيًا، وبصمة الخطوط المستخرجة تعرّف العنصر.",
    "A diffraction grating is a surface ruled with parallel lines spaced d apart; a parallel beam from the collimator leaves it with each wavelength in the direction imposed by constructive interference between neighbouring lines: d sin theta equals m lambda, and in first order m equals one. Every spectral line therefore stands at an angle that grows with its wavelength. A spectrograph does not know wavelengths from the nominal plate of the grating; it is calibrated with known lines: the stated mercury lines draw the curve sin theta against lambda as a straight line through the origin whose slope is the reciprocal of the spacing, then every unknown angle is read off the curve as a wavelength, and the fingerprint of the extracted lines identifies the element.")
    +'</p><div class="c100-formula" dir="ltr">d sin &theta; = m&lambda; &nbsp;&nbsp; , &nbsp;&nbsp; m = 1 &nbsp;&nbsp; , &nbsp;&nbsp; sin &theta; = &lambda;/d &nbsp;&nbsp; , &nbsp;&nbsp; d = 1666.7 nm (600 lines/mm)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred100]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred100"));};});
  syncGate();
}
function hide100(){
  ["exp100Method","exp100Objectives","exp100Principle","exp100Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted100(curN100())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c100-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is100()){
    var ok=!!PRED100;
    btn.disabled=!ok;btn.classList.toggle("c100-locked",!ok);
    var note=document.getElementById("exp100LockNote");
    if(note)note.textContent=ok
      ?L100("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L100("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted100(curN100())){btn.disabled=false;btn.classList.remove("c100-locked");}
}
function flashPred(){
  var p=document.getElementById("exp100Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c100-flash");void p.offsetWidth;p.classList.add("c100-flash");
}
function choosePred(i){
  PRED100={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred100=PRED100;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred100=PRED100;}catch(e){}
  render100();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp100Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[100]:null;}catch(e){}
  if(rep){try{rep.pred100={i:PRED100.i,correct:PRED100.correct,choiceAr:PRED100.choiceAr,choiceEn:PRED100.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred100=PRED100;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===100&&lr.meta&&lr.result){
      meas=L100("نتيجتك المقاسة في الجلسة دي: من معايرتك بالزئبق جاء تباعد المحزوز "+lr.meta.dExt+" nm، وأول خط مجهول استخرجت طوله الموجي "+lr.meta.lamExt+" nm وعرّفت العنصر.",
        "Your measured outcome in this session: your mercury calibration gave a grating spacing of "+lr.meta.dExt+" nm, and your first unknown line came out at "+lr.meta.lamExt+" nm, identifying the element.");
    }
  }catch(e){}
  var verdict=PRED100.correct
    ?L100("والحكم على توقعك: اتفق مع القانون فعلًا. الطول الموجي يساوي تباعد المحزوز في جيب زاوية الحيود، و1666.7 في جيب 20.7° يساوي نحو 589 nm.",
      "Verdict on your prediction: it agrees with the law. The wavelength equals the grating spacing times the sine of the diffraction angle, and 1666.7 times the sine of 20.7 degrees is about 589 nm.")
    :PRED100.i===1
    ?L100("والحكم على توقعك: قسمت على رتبة غير موجودة. 295 nm يخرج من افتراض الرتبة الثانية، والخط هنا في الرتبة الأولى فلا قسمة، والقانون يعطي نحو 589 nm.",
      "Verdict on your prediction: you divided by an order that is not there. 295 nm comes from assuming second order, and the line here is first order, so no division, and the law gives about 589 nm.")
    :L100("والحكم على توقعك: ضاعفت بلا سبب. 1178 nm ضعف القيمة الصحيحة، والقانون في الرتبة الأولى d sin θ يساوي λ بلا معامل اثنين، فيساوي نحو 589 nm.",
      "Verdict on your prediction: you doubled without cause. 1178 nm is twice the true value, and the first-order law d sin theta equals lambda carries no factor of two, giving about 589 nm.");
  var div=document.createElement("div");
  div.className="c100-result";div.id="exp100Result";
  div.innerHTML="<b>"+L100("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED100.choiceEn:PRED100.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L100("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 98 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn100=btn.onclick;
    btn.onclick=function(){
      if(is100()&&!PRED100){flashPred();return;}
      var r=prevBtn100.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED100)LAB_SESSION.pred100=PRED100;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter100=enterLab;
    enterLab=function(){
      if(is100()&&!PRED100){try{render100();}catch(e){}flashPred();return;}
      return prevEnter100.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen100=openExp;
    openExp=function(n){
      var r=prevOpen100.apply(this,arguments);
      try{if(+n===100)render100();else hide100();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang100=applyLang;
    applyLang=function(l){
      var r=prevLang100.apply(this,arguments);
      try{if(is100())render100();else hide100();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp100=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp100.apply(this,arguments);
      try{if(exp&&exp.n===100&&PRED100)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is100())render100();}catch(e){}
})();
