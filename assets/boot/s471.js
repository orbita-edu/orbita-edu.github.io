
"use strict";
/* =====================================================================
   Exp 92 ONLY (Lab System V2, first bench of the optics
   expansion 92-100, born converted): prep contract +
   prediction. Additive and confined to experiment 92: it
   restructures ONLY 92's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 92's own goal, instructions and theory
   entry, physics untouched), and locks 92's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED92=null;
var PRED_Q={
  ar:"في مقياس تداخل ميكلسون حرّكتَ المرآة المتحركة بالميكرومتر فمرّت 120 هدبة عند الصليب، وكانت إزاحة المرآة المقروءة على الميكرومتر 38.0 µm. الطول الموجي لليزر يساوي تقريبًا:",
  en:"In a Michelson interferometer you move the moving mirror with the micrometer and 120 fringes pass at the crosshair, while the mirror travel read on the micrometer is 38.0 µm. The wavelength of the laser is about:"};
var PRED_OPTS=[
  {ar:"633 nm تقريبًا، لأن 2d تساوي N في λ فيكون λ يساوي ضعف 38.0 على 120 ميكرومتر",en:"About 633 nm, because 2d equals N times lambda, so lambda is twice 38.0 over 120 micrometres"},
  {ar:"317 nm تقريبًا، لأن λ يساوي 38.0 على 120 ميكرومتر",en:"About 317 nm, because lambda is 38.0 over 120 micrometres"},
  {ar:"1267 nm تقريبًا، لأن λ يساوي أربعة أمثال 38.0 على 120 ميكرومتر",en:"About 1267 nm, because lambda is four times 38.0 over 120 micrometres"}];
function L92(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is92(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===92);}catch(e){return false;}}
function isConverted92(n){return [2,3,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,76,77,78,79,83,84,85,86,87,88,92,93,94,95,96,97,100,4,5,10,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN92(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c92-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c92-opt'+(PRED92&&PRED92.i===i?" sel":"")+'" data-pred92="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L92("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L92("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c92-locknote" id="exp92LockNote"></p>';
}
function render92(){
  if(!is92()){hide92();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp92Method"),obj=mkCard("exp92Objectives"),princ=mkCard("exp92Principle"),pred=mkCard("exp92Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L92("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L92("اختر ليزرًا من قائمة العينات في الدوك: أخضر قيمة لوحته 532 nm، أو هيليوم نيون 632.8 nm، أو أحمر 650 nm، وشغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد. الطول الموجي الحقيقي مخفي ولا يُنقش على الليزر، وقيمة اللوحة للمقارنة في النهاية فقط.","Choose a laser from the dock sample popover: green of plate 532 nm, helium-neon of plate 632.8 nm, or red of plate 650 nm, and switch the laser power on at the bench switches in the side menu or at the power supply rocker in the scene. The true wavelength is hidden and never engraved on the laser; the plate value is for the final comparison only.")+"</li>"
    +"<li>"+L92("وسّط النمط أولًا: اسحب مسماري إمالة المرآة الثابتة حتى يستقر قلب الهدب الدائرية على الصليب الثابت في منظر الهدب، فالعدّ والنمط خارج الصليب غير صادق ويُستبعد.","Centre the pattern first: drag the two tilt screws of the fixed mirror until the heart of the circular fringes rests on the fixed crosshair in the fringe field view, for counting with the pattern off the crosshair is not honest and is excluded.")+"</li>"
    +"<li>"+L92("ابدأ من إزاحة صفر وعدّاد صفر، ثم اسحب ببطء حول جلبة الميكرومتر بيدك أو اسحب المرآة المتحركة نفسها: دورة جلبة كاملة تقدّم المرآة 10 µm في عشرين تدريجة، والهدب تتنفس عبر الصليب كلما تحركت المرآة.","Start from zero travel and a zero tally, then drag slowly around the micrometer thimble by hand, or drag the moving mirror itself: one full thimble turn advances the mirror 10 µm in twenty divisions, and the fringes breathe across the crosshair as the mirror moves.")+"</li>"
    +"<li>"+L92("عدّ كل هدبة تعبر الصليب بعدّاد الهدب أولًا بأول، بزر +1 أو +10، ولا تعكس اتجاه المرآة أثناء العدّ أبدًا، واقرأ إزاحة المرآة بعينك على شريط الميكرومتر المكبّر لأقرب 0.5 µm.","Tally every fringe crossing the crosshair as it passes, with the +1 or +10 tally buttons, never reverse the mirror direction while counting, and read the mirror travel with your eye on the magnified micrometer strip to the nearest 0.5 µm.")+"</li>"
    +"<li>"+L92("سجّل بزر التسجيل عند أعداد مختارة متباعدة: يدخل القياس بعدّك الواقف وإزاحة مرآتك الواقفة نفسيهما. وقياس والنمط خارج الصليب، أو بعد عكس الاتجاه، أو بعدّ لا يطابق الهدب المارة، يُستبعد ويُسمّى سببه.","Record with the record button at well separated counts you choose: the row enters with your standing tally and standing mirror travel themselves. A row recorded with the pattern off the crosshair, after reversing direction, or with a count that does not match the fringes that passed, is excluded with its cause named.")+"</li>"
    +"<li>"+L92("كرر حتى خمسة قياسات محسوبة على الأقل بمدى إزاحة 40 µm على الأقل وبليزر واحد ثابت، فتُبنى نقاط d ضد N من قياساتك المحسوبة، وافتح الاستخراج: خط القانون يمر بالأصل وميله λ على 2، وطولك الموجي ضعف الميل، مقابل قيمة اللوحة ونسبة خطئك. إكمال أي ليزر واحد يكفي هدف التجربة.","Repeat until at least five counted rows spanning at least 40 µm with one fixed laser, so the points of d against N are built from your counted rows, and open the extraction: the line of the law passes through the origin with slope lambda over 2, your wavelength is twice the slope, against the plate value and your percentage error. Completing any one laser is enough for the goal of the experiment.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L92("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L92("تفسّر مقياس ميكلسون بوصفه تقسيمًا للسعة: مكعب مقسّم الحزمة يرسل نصف الضوء إلى كل مرآة، وفرق المسار بين الذراعين يتغير بضعف إزاحة المرآة المتحركة، فكل هدبة تمر عند الصليب تقابل إزاحة نصف طول موجي.","Explain the Michelson interferometer as division of amplitude: the beam splitter cube sends half the light to each mirror, and the path difference between the arms changes by twice the travel of the moving mirror, so every fringe passing at the crosshair answers to half a wavelength of travel.")+"</li>"
    +"<li>"+L92("توسّط النمط بمسامير الإمالة بيدك، وتحرّك المرآة بالميكرومتر بيدك، وتعدّ مئات الهدب بالعدّاد، وتقرأ الإزاحة بعينك على الميكرومتر المكبّر، وتحترم بوابات المنصة المعلنة.","Centre the pattern with the tilt screws by hand, move the mirror with the micrometer by hand, tally hundreds of fringes, read the travel with your eye on the magnified micrometer, and respect the stated gates of the bench.")+"</li>"
    +"<li>"+L92("تبني جدول d ضد N من خمسة قياسات محسوبة بمدى كافٍ لليزر واحد، وتلائم خطًا يمر بالأصل، وتستخرج الطول الموجي ضعفًا للميل وتقارنه بقيمة اللوحة.","Build the table of d against N from five counted rows over a wide enough span for one laser, fit a line through the origin, extract the wavelength as twice the slope, and compare it with the plate value.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L92("مبدأ العمل","Principle of work")+"</h2><p>"
    +L92("يقسّم مكعب مقسّم الحزمة شعاع الليزر بالسعة إلى شعاعين: أحدهما ينعكس عن المرآة الثابتة والآخر عن المرآة المتحركة التي يقودها الميكرومتر، ثم يجتمعان على الشاشة فيتداخلان في هدب دائرية. إزاحة المرآة المتحركة بمقدار d تُطيل مسار ذراعها ذهابًا وعودة بمقدار 2d، فكلما تغيّر فرق المسار بطول موجي كامل مرّت هدبة كاملة عند الصليب. ولهذا يكون عدد الهدب المارة N مرتبطًا بالإزاحة بالعلاقة 2d تساوي N في λ: ارسم d ضد N فيخرج خط مستقيم يمر بالأصل ميله نصف الطول الموجي، وضعف الميل هو الطول الموجي نفسه. هذه تجربة تقسيم سعة، بخلاف تقسيم جبهة الموجة في الشق المزدوج.",
    "The beam splitter cube divides the laser beam by amplitude into two beams: one reflects from the fixed mirror and the other from the moving mirror driven by the micrometer, and they recombine on the screen and interfere in circular fringes. Moving the mirror by d lengthens the round trip of its arm by 2d, so whenever the path difference changes by one whole wavelength, one whole fringe passes at the crosshair. The count N of fringes passed is therefore tied to the travel by 2d equals N times lambda: plot d against N and a straight line through the origin comes out whose slope is half the wavelength, and twice the slope is the wavelength itself. This is a division of amplitude experiment, unlike the division of wavefront in the double slit.")
    +'</p><div class="c92-formula" dir="ltr">2d = N&lambda; &nbsp;&nbsp; , &nbsp;&nbsp; &lambda; = 2 &middot; slope &nbsp;&nbsp; , &nbsp;&nbsp; slope = &Sigma;(N&middot;d) / &Sigma;(N&sup2;)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred92]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred92"));};});
  syncGate();
}
function hide92(){
  ["exp92Method","exp92Objectives","exp92Principle","exp92Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted92(curN92())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c92-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is92()){
    var ok=!!PRED92;
    btn.disabled=!ok;btn.classList.toggle("c92-locked",!ok);
    var note=document.getElementById("exp92LockNote");
    if(note)note.textContent=ok
      ?L92("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L92("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted92(curN92())){btn.disabled=false;btn.classList.remove("c92-locked");}
}
function flashPred(){
  var p=document.getElementById("exp92Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c92-flash");void p.offsetWidth;p.classList.add("c92-flash");
}
function choosePred(i){
  PRED92={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred92=PRED92;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred92=PRED92;}catch(e){}
  render92();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp92Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[92]:null;}catch(e){}
  if(rep){try{rep.pred92={i:PRED92.i,correct:PRED92.correct,choiceAr:PRED92.choiceAr,choiceEn:PRED92.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred92=PRED92;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===92&&lr.meta&&lr.result){
      meas=L92("نتيجتك المقاسة في الجلسة دي: لليزر قيمة لوحته "+lr.meta.plate+" nm جاء ميل خطك "+lr.meta.slope+" µm لكل هدبة من "+lr.meta.runs+" قياسات محسوبة، واستخرجت طولًا موجيًا "+lr.result.value+" nm ضد قيمة اللوحة "+lr.meta.plate+" nm.",
        "Your measured outcome in this session: for the laser of plate "+lr.meta.plate+" nm your line's slope came out as "+lr.meta.slope+" µm per fringe from "+lr.meta.runs+" counted rows, and you extracted a wavelength of "+lr.result.value+" nm against the plate value of "+lr.meta.plate+" nm.");
    }
  }catch(e){}
  var verdict=PRED92.correct
    ?L92("والحكم على توقعك: اتفق مع القانون فعلًا. فرق المسار يتغير بضعف إزاحة المرآة، فالعلاقة 2d تساوي N في λ، والطول الموجي ضعف 38.0 على 120 ميكرومتر أي 633 nm تقريبًا.",
      "Verdict on your prediction: it agrees with the law. The path difference changes by twice the mirror travel, so 2d equals N times lambda, and the wavelength is twice 38.0 over 120 micrometres, about 633 nm.")
    :PRED92.i===1
    ?L92("والحكم على توقعك: نسيت عامل الذهاب والعودة. 317 nm تأتي من قسمة الإزاحة على العدد مباشرة، لكن الضوء يقطع ذراع المرآة المتحركة مرتين، ففرق المسار يتغير بضعف الإزاحة، والطول الموجي ضعف ما حسبت.",
      "Verdict on your prediction: you forgot the round trip factor. 317 nm comes from dividing the travel by the count directly, but the light traverses the moving arm twice, so the path difference changes by twice the travel, and the wavelength is twice what you computed.")
    :L92("والحكم على توقعك: ضاعفت العامل مرتين. عامل الذهاب والعودة واحد فقط: 2d تساوي N في λ، فالطول الموجي ضعف الإزاحة على العدد، لا أربعة أمثالها.",
      "Verdict on your prediction: you doubled the factor twice. There is one round trip factor only: 2d equals N times lambda, so the wavelength is twice the travel over the count, not four times it.");
  var div=document.createElement("div");
  div.className="c92-result";div.id="exp92Result";
  div.innerHTML="<b>"+L92("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED92.choiceEn:PRED92.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L92("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 92 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn92=btn.onclick;
    btn.onclick=function(){
      if(is92()&&!PRED92){flashPred();return;}
      var r=prevBtn92.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED92)LAB_SESSION.pred92=PRED92;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter92=enterLab;
    enterLab=function(){
      if(is92()&&!PRED92){try{render92();}catch(e){}flashPred();return;}
      return prevEnter92.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen92=openExp;
    openExp=function(n){
      var r=prevOpen92.apply(this,arguments);
      try{if(+n===92)render92();else hide92();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang92=applyLang;
    applyLang=function(l){
      var r=prevLang92.apply(this,arguments);
      try{if(is92())render92();else hide92();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp92=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp92.apply(this,arguments);
      try{if(exp&&exp.n===92&&PRED92)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is92())render92();}catch(e){}
})();
