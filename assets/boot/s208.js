
"use strict";
/* =====================================================================
   Exp 85 ONLY (Lab System V2, sixth conversion after the Exp 83
   pilot, Exp 62, Exp 40, Exp 86 and Exp 84): prep contract +
   prediction. Additive and confined to experiment 85: it
   restructures ONLY 85's prep screen into Aim, Method, Learning
   objectives, Theory, Principle (content re-sectioned from 85's
   existing goal, instructions and theory entry, physics untouched),
   and locks 85's enter-lab action behind one committed prediction,
   stored with the lab session and shown back on the result screen
   next to the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are not
   touched, and no other experiment's prep screen changes.
   ===================================================================== */
(function(){
var PRED85=null;
var PRED_Q={
  ar:"العدسة المساعدة وحدها كوّنت الصورة الأولى I1 عند علامة 48 cm على المسطرة. ركّبت عدسة مقعرة بحيث صارت I1 على بعد a يساوي 8 cm خلفها (جسم تقديري لها)، فوجدت الصورة الثانية الحقيقية I2 حادة على الشاشة عند بعد b يساوي 24 cm من العدسة. البعد البؤري للعدسة المقعرة كام؟",
  en:"The auxiliary lens alone formed the first image I1 at the 48 cm mark on the ruler. You mounted a concave lens so that I1 lies a distance a of 8 cm beyond it (a virtual object for it), and you found the second real image I2 sharp on the screen at a distance b of 24 cm from the lens. What is the focal length of the concave lens?"};
var PRED_OPTS=[
  {ar:"f يساوي −12 cm: بالقانون 1/f تساوي 1/b ناقص 1/a أي 1/24 ناقص 1/8 فتخرج −1/12، والإشارة السالبة لأن العدسة مفرّقة",en:"f = −12 cm: by the law 1/f = 1/b − 1/a = 1/24 − 1/8 = −1/12, and the sign is negative because the lens is diverging"},
  {ar:"f يساوي +12 cm: مقدار البعد البؤري 12 cm والإشارة موجبة زي أي عدسة",en:"f = +12 cm: the magnitude of the focal length is 12 cm and the sign is positive like any lens"},
  {ar:"f يساوي −16 cm: البعد البؤري هو إزاحة الصورة نفسها، b ناقص a يساوي 16 cm، بسالب لأن العدسة مقعرة",en:"f = −16 cm: the focal length is the shift of the image itself, b − a = 16 cm, negative because the lens is concave"}];
function L85(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is85(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===85);}catch(e){return false;}}
function isConverted85(n){return n===40||n===62||n===83||n===84||n===85||n===86||n===97||n===100||n===4||n===5||n===10;}
function curN85(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c85-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c85-opt'+(PRED85&&PRED85.i===i?" sel":"")+'" data-pred85="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L85("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L85("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c85-locknote" id="exp85LockNote"></p>';
}
function render85(){
  if(!is85()){hide85();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp85Method"),obj=mkCard("exp85Objectives"),princ=mkCard("exp85Principle"),pred=mkCard("exp85Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L85("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L85("في المرحلة الأولى اسحب الشاشة بيدك ذهابًا وإيابًا حتى تحتد الصورة الأولى I1 التي تصنعها العدسة المساعدة وحدها، ثم اضغط «تسجيل موضع I1» فيُثبَّت الموضع بموضع وقوف الشاشة نفسه.","In stage one, drag the screen by hand back and forth until the first image I1, formed by the auxiliary lens alone, is sharp, then press Record the position of I1, which fixes the position by the standing position of the screen itself.")+"</li>"
    +"<li>"+L85("اضغط العدسة المقعرة المنتظرة على حاملها فتُركَّب على القضيب بين العدسة المساعدة وعلامة I1، وتصير I1 جسمًا تقديريًا لها.","Tap the concave lens waiting on its stand and it is mounted on the rail between the auxiliary lens and the I1 marker, and I1 becomes a virtual object for it.")+"</li>"
    +"<li>"+L85("اسحب قائم العدسة بيدك إلى موضع من اختيارك، واسحب الشاشة للخارج حتى تحتد الصورة الثانية I2، ثم اضغط «تسجيل القياس» فيدخل a وb من مواضع الوقوف نفسها.","Drag the lens upright by hand to a placement of your choice, drag the screen outward until the second image I2 is sharp, then press Record the run, so a and b enter from the standing positions themselves.")+"</li>"
    +"<li>"+L85("كرر حتى تجمع 4 قياسات محسوبة عند 4 مواضع مختلفة للعدسة، والقياس عند موضع لا صورة حقيقية فيه أو بصورة غير حادة مستبعد بسبب مسمّى.","Repeat until you have 4 counted runs at 4 different placements of the lens; a run at a placement with no real image, or with an unsharp image, is excluded with its cause named.")+"</li>"
    +"<li>"+L85("بدّل بين العينات الثلاث من الصينية متى شئت: لكل عينة مرحلتها وجدولها واستخراجها المحفوظة وحدها، وإكمال أي عينة واحدة يحقق الهدف.","Switch between the three samples on the tray whenever you wish: every sample keeps its own stage, table and extraction, and completing any one sample meets the goal.")+"</li>"
    +"<li>"+L85("افتح لوحة الرسم: مقلوب b ضد مقلوب a خط ميله واحد، ومن تقاطعه مع محور مقلوب b تقرأ مقدار البعد البؤري وتبلّغه بإشارته السالبة.","Open the graph panel: the reciprocal of b against the reciprocal of a is a line of slope one, and from its intercept on the reciprocal b axis you read the magnitude of the focal length and report it with its negative sign using the ± key.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L85("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L85("تثبّت موضع الصورة الأولى I1 بقراءتك أنت عند أقصى حدة، وتفسّر رفض التثبيت من موضع غير حاد.","Fix the position of the first image I1 by your own recording at the highest sharpness, and explain the refusal to fix it from an unsharp position.")+"</li>"
    +"<li>"+L85("تبني جدول بعد الجسم التقديري a وبعد الصورة b لعينة كاملة من مواضع الوقوف على المسطرة.","Build a full sample table of the virtual object distance a and the image distance b from standing positions on the ruler.")+"</li>"
    +"<li>"+L85("تستخرج مقدار البعد البؤري من تقاطع خط الميل الواحد وتبلّغه سالبًا، وتتنبأ بشرط وجود الصورة الثانية: a أصغر من مقدار البعد البؤري.","Extract the magnitude of the focal length from the intercept of the line of slope one and report it negative, and predict the condition for the second image to exist: a smaller than the magnitude of the focal length.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L85("مبدأ العمل","Principle of work")+"</h2><p>"
    +L85("العدسة المقعرة وحدها لا تصنع إلا صورة تقديرية لا تلتقطها شاشة، فتُقاس بأثرها على صورة حقيقية قائمة: حين تتجمع الأشعة نحو نقطة I1 خلف العدسة تكون I1 جسمًا تقديريًا لها، فالأشعة الواصلة إليها متجمعة لا متباعدة، ويدخل بعدها a في معادلة العدسة الرقيقة بإشارة سالبة، فتخرج العلاقة: واحد على f يساوي واحد على b ناقص واحد على a. وبإعادة كتابتها يصير مقلوب b خطًا مستقيمًا في مقلوب a ميله واحد بالضبط وتقاطعه الرأسي سالب مقلوب مقدار f، فمنه يخرج المقدار وتُبلَّغ النتيجة سالبة كما يليق بعدسة مفرّقة. ولا توجد الصورة الثانية الحقيقية إلا حين تكون a أصغر من مقدار f.","A concave lens alone forms only a virtual image that no screen can catch, so it is measured by its effect on an existing real image: when rays are converging towards a point I1 beyond the lens, that point is a virtual object for it, for the rays reaching it are converging, not diverging, and its distance a enters the thin lens equation with a negative sign, giving the relation one over f equals one over b minus one over a. Rearranged, the reciprocal of b is a straight line in the reciprocal of a of slope exactly one, whose vertical intercept is the negative reciprocal of the magnitude of f, from which the magnitude comes out and the result is reported negative, as befits a diverging lens. The second real image exists only when a is smaller than the magnitude of f.")
    +'</p><div class="c85-formula" dir="ltr">1/f = 1/b &minus; 1/a &nbsp;&nbsp; , &nbsp;&nbsp; 1/b = 1/a &minus; 1/|f| &nbsp;&nbsp; , &nbsp;&nbsp; |f| = a&middot;b/(b &minus; a) &nbsp;&nbsp; , &nbsp;&nbsp; a &lt; |f|</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred85]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred85"));};});
  syncGate();
}
function hide85(){
  ["exp85Method","exp85Objectives","exp85Principle","exp85Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted85(curN85())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c85-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is85()){
    var ok=!!PRED85;
    btn.disabled=!ok;btn.classList.toggle("c85-locked",!ok);
    var note=document.getElementById("exp85LockNote");
    if(note)note.textContent=ok
      ?L85("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L85("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted85(curN85())){btn.disabled=false;btn.classList.remove("c85-locked");}
}
function flashPred(){
  var p=document.getElementById("exp85Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c85-flash");void p.offsetWidth;p.classList.add("c85-flash");
}
function choosePred(i){
  PRED85={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred85=PRED85;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred85=PRED85;}catch(e){}
  render85();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp85Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[85]:null;}catch(e){}
  if(rep){try{rep.pred85={i:PRED85.i,correct:PRED85.correct,choiceAr:PRED85.choiceAr,choiceEn:PRED85.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred85=PRED85;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===85&&lr.meta&&lr.result){
      meas=L85("نتيجتك المقاسة في الجلسة دي: ثبّتّ موضع الصورة الأولى I1 عند "+lr.meta.i1+" cm بقراءتك، ومن "+lr.meta.runs+" قياسات محسوبة استخرجت البعد البؤري "+lr.result.value+" cm مقابل المقبول للعينة "+lr.result.accepted+" cm، بنسبة خطأ "+(+lr.result.errPct).toFixed(2)+"٪.",
        "Your measured outcome in this session: you fixed the position of the first image I1 at "+lr.meta.i1+" cm by your own recording, and from "+lr.meta.runs+" counted runs you extracted a focal length of "+lr.result.value+" cm against the accepted value of the sample, "+lr.result.accepted+" cm, with an error of "+(+lr.result.errPct).toFixed(2)+"%.");
    }
  }catch(e){}
  var verdict=PRED85.correct
    ?L85("والحكم على توقعك: اتفق مع القانون فعلًا. واحد على f يساوي واحد على b ناقص واحد على a، أي 1/24 ناقص 1/8 يساوي سالب 1/12، فالبعد البؤري −12 cm، وإشارته السالبة هي توقيع العدسة المفرّقة، وهو المقدار نفسه الذي استخرجته من قياساتك على المنصة بتقاطع خط الميل الواحد.",
      "Verdict on your prediction: it agrees with the law. One over f equals one over b minus one over a, that is 1/24 minus 1/8 equals minus 1/12, so the focal length is −12 cm, and its negative sign is the signature of a diverging lens, the same magnitude you extracted from your own measurements on the bench from the intercept of the line of slope one.")
    :PRED85.i===1
    ?L85("والحكم على توقعك: المقدار صح والإشارة غلط. واحد على f يساوي 1/24 ناقص 1/8 أي سالب 1/12، فالبعد البؤري −12 cm لا +12: العدسة المقعرة مفرّقة، وبعدها البؤري سالب باصطلاح الإشارات دائمًا، والإشارة جزء من النتيجة لا زخرفة عليها.",
      "Verdict on your prediction: the magnitude is right and the sign is wrong. One over f equals 1/24 minus 1/8, that is minus 1/12, so the focal length is −12 cm, not +12: a concave lens is diverging, and its focal length is always negative by the sign convention, and the sign is part of the result, not a decoration on it.")
    :L85("والحكم على توقعك: لم يتفق مع القانون. الفرق b ناقص a هو إزاحة الصورة الثانية عن الأولى، وهو أثر العدسة لا بعدها البؤري: القانون يعمل بالمقلوبات، فواحد على f يساوي 1/24 ناقص 1/8 أي سالب 1/12، والبعد البؤري −12 cm، وهو ما استخرجته بنفسك من تقاطع خط قياساتك على المنصة.",
      "Verdict on your prediction: it does not agree with the law. The difference b minus a is the shift of the second image from the first, which is the effect of the lens, not its focal length: the law works with reciprocals, so one over f equals 1/24 minus 1/8, that is minus 1/12, and the focal length is −12 cm, which is what you extracted yourself from the intercept of the line of your measurements on the bench.");
  var div=document.createElement("div");
  div.className="c85-result";div.id="exp85Result";
  div.innerHTML="<b>"+L85("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED85.choiceEn:PRED85.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L85("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 85 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn85=btn.onclick;
    btn.onclick=function(){
      if(is85()&&!PRED85){flashPred();return;}
      var r=prevBtn85.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED85)LAB_SESSION.pred85=PRED85;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter85=enterLab;
    enterLab=function(){
      if(is85()&&!PRED85){try{render85();}catch(e){}flashPred();return;}
      return prevEnter85.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen85=openExp;
    openExp=function(n){
      var r=prevOpen85.apply(this,arguments);
      try{if(+n===85)render85();else hide85();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang85=applyLang;
    applyLang=function(l){
      var r=prevLang85.apply(this,arguments);
      try{if(is85())render85();else hide85();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp85=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp85.apply(this,arguments);
      try{if(exp&&exp.n===85&&PRED85)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is85())render85();}catch(e){}
})();
