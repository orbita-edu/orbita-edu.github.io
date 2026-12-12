
"use strict";
/* =====================================================================
   Exp 46 ONLY (Lab System V2, eleventh conversion after the Exp 83
   pilot, Exp 62, Exp 40, Exp 86, Exp 84, Exp 85, Exp 31, Exp 32,
   Exp 45 and Exp 88): prep contract + prediction. Additive and
   confined to experiment 46: it restructures ONLY 46's prep screen
   into Aim, Method, Learning objectives, Theory, Principle (content
   re-sectioned from 46's own goal, instructions and theory entry,
   physics untouched), and locks 46's enter-lab action behind one
   committed prediction, stored with the lab session and shown back
   on the result screen next to the measured outcome. The bench,
   its generator, gates, tolerances, tables, graph, extraction and
   scoring are not touched, and no other experiment's prep screen
   changes. The prediction numbers are recomputed from the grating
   equation itself: a stated density of 600 lines/mm gives
   d = 1e6/600 = 1666.7 nm, sin(theta1) = 546.1/1666.7 = 0.3277 so
   theta1 = 19.1 degrees, and sin(theta2) = 2 x 546.1/1666.7 =
   0.6553 so theta2 = 40.9 degrees, the same second-order angle the
   bench's own audit states for this density (40.94 degrees).
   ===================================================================== */
(function(){
var PRED46=null;
var PRED_Q={
  ar:"خرطوشة محزز كثافتها المعلنة 600 خط/mm مركّبة على المنصة، والخط الأخضر المرجعي لمصباح الزئبق معلن طوله الموجي 546.1 nm. تباعد المحزز d، وزاويتا الخط المرجعي في الرتبة الأولى والثانية، كام؟",
  en:"A grating cartridge of stated density 600 lines/mm is fitted on the bench, and the green reference line of the mercury lamp is stated at 546.1 nm. What are the grating spacing d, and the angles of the reference line in first and second order?"};
var PRED_OPTS=[
  {ar:"التباعد d يساوي 1.67 µm تقريبًا، والمرجعي عند 19.1° في الرتبة الأولى و40.9° في الرتبة الثانية",en:"The spacing d is about 1.67 µm, and the reference stands at 19.1° in first order and 40.9° in second order"},
  {ar:"التباعد d يساوي 1.67 µm تقريبًا، لكن المرجعي عند 40.9° في الرتبة الأولى و19.1° في الرتبة الثانية",en:"The spacing d is about 1.67 µm, but the reference stands at 40.9° in first order and 19.1° in second order"},
  {ar:"التباعد d يساوي 3.33 µm تقريبًا، والمرجعي عند 9.4° في الرتبة الأولى و19.1° في الرتبة الثانية",en:"The spacing d is about 3.33 µm, and the reference stands at 9.4° in first order and 19.1° in second order"}];
function L46(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is46(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===46);}catch(e){return false;}}
function isConverted46(n){return n===31||n===32||n===40||n===45||n===46||n===62||n===83||n===84||n===85||n===86||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN46(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c46-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c46-opt'+(PRED46&&PRED46.i===i?" sel":"")+'" data-pred46="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L46("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L46("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c46-locknote" id="exp46LockNote"></p>';
}
function render46(){
  if(!is46()){hide46();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp46Method"),obj=mkCard("exp46Objectives"),princ=mkCard("exp46Principle"),pred=mkCard("exp46Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L46("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L46("اختر خرطوشة من قائمة العينات في الدوك: أربع خراطيش G1 إلى G4، تباعد كل منها مخفي حتى استخراجها، ولكل منها زواياها ورسمها واستخراجها المحفوظة وحدها.","Choose a cartridge from the dock sample popover: four cartridges, G1 to G4, the spacing of each hidden until its extraction, and each keeping its own preserved angles, graph and extraction.")+"</li>"
    +"<li>"+L46("شغّل مصدر الجهد العالي بضغط مفتاحه على بيت مصباح الزئبق في المشهد، وانتظر انتهاء الإحماء حتى تستقر الخطوط: لا تسجيل والمصدر مطفأ أو الخطوط تومض.","Switch the high-voltage supply on by tapping its switch on the mercury lamp housing in the scene, and wait out the warm-up until the lines settle: no recording while the supply is off or the lines flicker.")+"</li>"
    +"<li>"+L46("اختر هدف «المرجعي، الرتبة 1» من القائمة الجانبية، واسحب التلسكوب بيدك حول محور الدائرة المدرجة حتى يجلس الخط الأخضر تمامًا على شعيرة التصويب في منظر التلسكوب.","Choose the Reference, order 1 target in the side menu, and drag the telescope by hand around the pivot of the graduated circle until the green line sits exactly on the crosshair in the telescope view.")+"</li>"
    +"<li>"+L46("اقرأ الزاوية على الدائرة والورنية المكبرين أسفل المشهد لأقرب 0.1°، واضغط زر التسجيل: تُسجَّل زاوية التلسكوب الواقفة نفسها.","Read the angle on the magnified circle and vernier at the bottom of the scene to the nearest 0.1°, and press the record button: the standing telescope angle itself is recorded.")+"</li>"
    +"<li>"+L46("كرر مع «المرجعي، الرتبة 2» عند الخط نفسه: هاتان قراءتا المعايرة، ورسم جا θ ضد الرتبة m لهما يترسم تلقائيًا وميله هو λ المرجعي على d. ثم سجّل كل خط مجهول A وB في الرتبة الأولى ثم الثانية بالطريقة نفسها.","Repeat with Reference, order 2 at the same line: these are the two calibration readings, and the graph of sin theta against order m for them draws itself automatically, its slope being lambdaRef over d. Then record each unknown line A and B in first order then second, the same way.")+"</li>"
    +"<li>"+L46("افتح الاستخراج: تباعدك المعايَر من ميل خط المعايرة مقابل المقبول، ثم طولا موجتي الخطين المجهولين من ميليهما في تباعدك المعايَر، مع نسب الأخطاء. إكمال أي خرطوشة واحدة يحقق هدف التجربة.","Open the extraction: your calibrated spacing from the slope of the calibration line against the accepted one, then the two wavelengths of the unknown lines from their slopes times your calibrated spacing, with the percentage errors. Completing any one cartridge satisfies the goal of the experiment.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L46("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L46("تشرح معادلة المحزز بصورة الميل: جا θ تساوي m في (λ على d)، فرسم جا θ ضد الرتبة خط يمر بالأصل ميله λ على d، والتباعد نفسه مقلوب عدد الخطوط في وحدة الطول، وليه تسبق المعايرة بخط معلوم في رتبتين أي قياس لطول موجي.","Explain the grating equation in its slope form: sin theta equals m times (lambda over d), so the graph of sin theta against order is a line through the origin of slope lambda over d, the spacing itself being the reciprocal of the number of lines per unit length, and why calibration with a known line in two orders precedes any wavelength measurement.")+"</li>"
    +"<li>"+L46("تشغّل المطياف بترتيبه وتحترم بواباته: تشغيل مصدر الجهد العالي وانتظار استقرار التفريغ، واختيار الهدف ورتبته، وسحب التلسكوب حتى يجلس الخط على الشعيرة وقراءة الزاوية لأقرب 0.1°، ولا تسجيل والمصدر مطفأ أو أثناء الإحماء، ولا استخراج قبل ست زوايا محسوبة لخرطوشة واحدة.","Work the spectrometer in its order and respect its gates: switch the high-voltage supply on and wait for the discharge to settle, choose the target and its order, drag the telescope until the line sits on the crosshair and read the angle to the nearest 0.1°, with no recording while the supply is off or during warm-up, and no extraction before six counted angles of one cartridge.")+"</li>"
    +"<li>"+L46("تعاير التباعد من ميل رسم جا θ ضد m لزاويتيك للخط المرجعي، وتحسب طول كل خط مجهول من ميله في الرتبتين في تباعدك المعايَر، وتقارن الكل بالمقبول مع نسب الخطأ.","Calibrate the spacing from the slope of the graph of sin theta against m for your two angles of the reference line, compute the wavelength of each unknown line from its slope in the two orders times your calibrated spacing, and compare everything with the accepted values, with the percentage errors.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L46("مبدأ العمل","Principle of work")+"</h2><p>"
    +L46("المحزز سطح مخطط بآلاف الخطوط المتساوية التباعد، وتباعده d مقلوب عدد الخطوط في وحدة الطول. يصل ضوء المصباح إلى المحزز شعاعًا متوازيًا من المجمّع، فتتداخل موجات الشقوق الكثيرة وتتكوّن قمم رئيسية حادة حيث يبلغ فرق المسار بين خطين متجاورين أطوالًا موجية كاملة: التباعد في جا الزاوية يساوي الرتبة في الطول الموجي، والزاوية مقاسة من الشعاع المباشر وهو الرتبة صفر. ولأن التباعد مخفي على هذه المنصة تسبق المعايرة أي قياس: يُرصد خط معلوم الطول الموجي في رتبتين، فيرسم جا زاويته ضد الرتبة خطًا يمر بالأصل ميله الطول الموجي المرجعي على التباعد، ومن الميل يأتي التباعد المعايَر، ثم يعطي ميل أي خط آخر في رتبتيه طوله الموجي من العلاقة المعايَرة نفسها.",
    "A grating is a surface ruled with thousands of equally spaced lines, and its spacing d is the reciprocal of the number of lines per unit length. The light of the lamp reaches the grating as a parallel beam from the collimator, and the waves of the many slits interfere into sharp principal maxima where the path difference between two neighbouring lines reaches whole wavelengths: the spacing times the sine of the angle equals the order times the wavelength, with the angle measured from the direct beam, which is order zero. Because the spacing is hidden on this bench, calibration precedes any measurement: a line of known wavelength is observed in two orders, the sine of its angle plotted against the order falls on a line through the origin of slope the reference wavelength over the spacing, and from that slope comes the calibrated spacing; the slope of any other line in its two orders then gives its wavelength from the same calibrated relation.")
        +'</p><div class="c46-formula" dir="ltr">sin&thinsp;&theta; = m&thinsp;(&lambda; / d) &nbsp;&nbsp; , &nbsp;&nbsp; slope = &lambda;<sub>ref</sub> / d &nbsp;&nbsp; , &nbsp;&nbsp; d&#770; = &lambda;<sub>ref</sub> / slope</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred46]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred46"));};});
  syncGate();
}
function hide46(){
  ["exp46Method","exp46Objectives","exp46Principle","exp46Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted46(curN46())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c46-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is46()){
    var ok=!!PRED46;
    btn.disabled=!ok;btn.classList.toggle("c46-locked",!ok);
    var note=document.getElementById("exp46LockNote");
    if(note)note.textContent=ok
      ?L46("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L46("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted46(curN46())){btn.disabled=false;btn.classList.remove("c46-locked");}
}
function flashPred(){
  var p=document.getElementById("exp46Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c46-flash");void p.offsetWidth;p.classList.add("c46-flash");
}
function choosePred(i){
  PRED46={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred46=PRED46;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred46=PRED46;}catch(e){}
  render46();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp46Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[46]:null;}catch(e){}
  if(rep){try{rep.pred46={i:PRED46.i,correct:PRED46.correct,choiceAr:PRED46.choiceAr,choiceEn:PRED46.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred46=PRED46;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===46&&lr.meta&&lr.result){
      meas=L46("نتيجتك المقاسة في الجلسة دي: على خرطوشة المحزز "+lr.meta.cartridge+" جاء تباعدك المعايَر "+lr.meta.dCal+" µm مقابل المقبول "+lr.meta.dAcc+" µm، بنسبة خطأ "+(+lr.result.errPct).toFixed(1)+"٪، وجاء طولا موجتيك للخطين المجهولين "+lr.meta.lamA+" nm للخط A مقابل المقبول "+lr.meta.lamAAcc+" nm، و"+lr.meta.lamB+" nm للخط B مقابل المقبول "+lr.meta.lamBAcc+" nm.",
        "Your measured outcome in this session: on grating cartridge "+lr.meta.cartridge+" your calibrated spacing came out as "+lr.meta.dCal+" µm against the accepted "+lr.meta.dAcc+" µm, with an error of "+(+lr.result.errPct).toFixed(1)+"%, and your two wavelengths for the unknown lines came out as "+lr.meta.lamA+" nm for line A against the accepted "+lr.meta.lamAAcc+" nm, and "+lr.meta.lamB+" nm for line B against the accepted "+lr.meta.lamBAcc+" nm.");
    }
  }catch(e){}
  var verdict=PRED46.correct
    ?L46("والحكم على توقعك: اتفق مع معادلة المحزز فعلًا. التباعد هو مقلوب الكثافة: 1 على 600 في المليمتر يساوي 1.67 µm، وجا زاوية الرتبة الأولى هو 546.1 على 1666.7 أي 0.328 فالزاوية 19.1°، وجا زاوية الرتبة الثانية ضعف ذلك أي 0.655 فالزاوية 40.9°، وهما نقطتا رسم جا θ ضد m الذي عايرت بميله تباعدك على المنصة.",
      "Verdict on your prediction: it agrees with the grating equation. The spacing is the reciprocal of the density: 1 over 600 per millimetre is 1.67 µm, the sine of the first-order angle is 546.1 over 1666.7, that is 0.328, so the angle is 19.1°, and the sine of the second-order angle is twice that, 0.655, so the angle is 40.9°, and they are the two points of the graph of sin theta against m by whose slope you calibrated your spacing on the bench.")
    :PRED46.i===1
    ?L46("والحكم على توقعك: بدّلت الرتبتين. الزاوية تكبر مع الرتبة لأن جا الزاوية يساوي الرتبة في الطول الموجي على التباعد، فالرتبة الثانية تقف أبعد من الأولى دائمًا: عند كثافة 600 خط/mm التباعد 1.67 µm، والمرجعي عند 19.1° في الرتبة الأولى و40.9° في الرتبة الثانية، لا العكس.",
      "Verdict on your prediction: you swapped the two orders. The angle grows with the order because the sine of the angle equals the order times the wavelength over the spacing, so the second order always stands farther than the first: at a density of 600 lines/mm the spacing is 1.67 µm, and the reference stands at 19.1° in first order and 40.9° in second order, not the other way round.")
    :L46("والحكم على توقعك: 3.33 µm هو تباعد محزز كثافته 300 خط/mm لا 600، فمضاعفة الكثافة تنصّف التباعد وتكبّر الزوايا: عند 600 خط/mm التباعد 1.67 µm والمرجعي عند 19.1° و40.9°، أما 9.4° و19.1° فهما زاويتا المرجعي نفسه عند خرطوشة 300 خط/mm الأوسع تباعدًا.",
      "Verdict on your prediction: 3.33 µm is the spacing of a grating of density 300 lines/mm, not 600, for doubling the density halves the spacing and enlarges the angles: at 600 lines/mm the spacing is 1.67 µm and the reference stands at 19.1° and 40.9°, while 9.4° and 19.1° are the angles of the same reference line at the more widely spaced 300 lines/mm cartridge.");
  var div=document.createElement("div");
  div.className="c46-result";div.id="exp46Result";
  div.innerHTML="<b>"+L46("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED46.choiceEn:PRED46.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L46("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 46 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn46=btn.onclick;
    btn.onclick=function(){
      if(is46()&&!PRED46){flashPred();return;}
      var r=prevBtn46.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED46)LAB_SESSION.pred46=PRED46;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter46=enterLab;
    enterLab=function(){
      if(is46()&&!PRED46){try{render46();}catch(e){}flashPred();return;}
      return prevEnter46.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen46=openExp;
    openExp=function(n){
      var r=prevOpen46.apply(this,arguments);
      try{if(+n===46)render46();else hide46();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang46=applyLang;
    applyLang=function(l){
      var r=prevLang46.apply(this,arguments);
      try{if(is46())render46();else hide46();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp46=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp46.apply(this,arguments);
      try{if(exp&&exp.n===46&&PRED46)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is46())render46();}catch(e){}
})();
