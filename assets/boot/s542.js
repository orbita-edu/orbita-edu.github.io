
"use strict";
/* =====================================================================
   Exp 15 ONLY (Magnetism Batch 1, converted to the optics
   standard): prep contract +
   prediction. Additive and confined to experiment 15: it
   restructures ONLY 15's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 15's own goal, instructions and theory
   entry, physics untouched), and locks 15's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED15=null;
var PRED_Q={
  ar:"مغناطيس قوي ساكن تمامًا داخل ملف موصول بجلفانومتر. قراءة الجلفانومتر:",
  en:"A strong magnet sits perfectly still inside a coil connected to a galvanometer. The galvanometer reading:"};
var PRED_OPTS=[
  {ar:"صفر تمامًا، لأن الحث يحكمه تغيّر الفيض لا قيمته",en:"Exactly zero, because induction is governed by the change of flux, not its value"},
  {ar:"كبيرة ثابتة، لأن المغناطيس قوي والفيض كبير",en:"Large and steady, because the magnet is strong and the flux is large"},
  {ar:"صغيرة ثابتة تتناسب مع عدد لفات الملف فقط",en:"Small and steady, proportional to the coil turns alone"}];
function L15(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is15(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===15);}catch(e){return false;}}
function isConverted15(n){return [2,3,4,5,10,11,12,13,14,15,16,17,18,19,20,21,22,23,26,27,28,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,71,72,73,74,75,76,77,78,79,83,84,85,86,87,88,91,92,93,94,95,96,97,98,99,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN15(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED15&&PRED15.i===i?" sel":"")+'" data-pred15="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L15("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L15("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp15LockNote"></p>';
}
function render15(){
  if(!is15()){hide15();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp15Method"),obj=mkCard("exp15Objectives"),princ=mkCard("exp15Principle"),pred=mkCard("exp15Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L15("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L15("بدّل المغناطيسات من قائمة العينات في الدوك: أ وب وج، وصفوف كل مغناطيس محفوظة كما تركتها، وإكمال أي مغناطيس واحد يكفي.","Switch magnets from the dock sample popover: A, B and C, with every magnet keeping its own preserved rows exactly as you left them, and completing any one magnet is enough.")+"</li>"
    +"<li>"+L15("وصّل قابس الملف بلمسه، واختر اللفات بلمس مساميرها من 100 إلى 500، واضبط سرعة التمرير بمقبضها من 0.2 إلى 1.0 m/s أو من القائمة الجانبية.","Connect the coil plug by tapping it, choose the turns by tapping their posts from 100 to 500, and set the pass speed with its knob from 0.2 to 1.0 m/s or from the side menu.")+"</li>"
    +"<li>"+L15("اضغط وسادة التمرير لإطلاق العربة عبر الملف، وراقب قفزة إبرة الجلفانومتر وعلامة القمة الصفراء الواقفة عند القمة.","Press the launch pad to send the carriage through the coil, and watch the galvanometer needle jump and the yellow peak marker stand at the peak.")+"</li>"
    +"<li>"+L15("سجّل القمة بإشارتها قبل تغيير أي إعداد، فتغيير الإعدادات يزيل القمة الواقفة لأنها كانت لتمرير آخر.","Record the peak with its sign before changing any setting, for changing the settings clears the standing peak because it belonged to another pass.")+"</li>"
    +"<li>"+L15("اقلب قطب المغناطيس بلمسه وسجّل صفًا مقلوبًا واحدًا على الأقل تنعكس إشارته، وكرر حتى ست قيم Nv محسوبة بمدى 180 وبينها قيمة عند 350 أو أكثر.","Flip the magnet pole by tapping it and record at least one flipped row whose sign reverses, and repeat to six counted Nv values spanning 180 with a value at 350 or more among them.")+"</li>"
    +"<li>"+L15("افتح لوحة الرسم والاستخراج: |ε| مقابل Nv وخط من الأصل ميله هو ثابت الفيض K بخطوات التعويض، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: |ε| against Nv with a line through the origin whose slope is the flux constant K in substitution steps, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L15("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L15("تفسّر قانون فاراداي: القوة الدافعة المستحثة تتبع معدل تغيّر الفيض وعدد اللفات، وإشارتها بقانون لنز.","Explain Faraday's law: the induced EMF follows the rate of change of flux and the turns, with its sign by Lenz's law.")+"</li>"
    +"<li>"+L15("تقيس قمة قوة دافعة عند تركيبات لفات وسرعة متباعدة وقطبين، من جلفانومتر بصفر وسطي وعلامة قمة.","Measure a peak EMF at well-spread turns and speed combinations and both poles, from a centre-zero galvanometer with a peak marker.")+"</li>"
    +"<li>"+L15("تبني رسم |ε| ضد Nv وتستخرج ثابت فيض المغناطيس والملف K من ميل الخط.","Build the graph of |ε| against Nv and extract the magnet-coil flux constant K from the slope of the line.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L15("مبدأ العمل","Principle of work")+"</h2><p>"
    +L15("حين يتغير الفيض المغناطيسي عبر ملف تتولد فيه قوة دافعة ε = −N·dΦ/dt. تمرير المغناطيس عبر الملف بسرعة v يجعل معدل تغيّر الفيض متناسبًا مع السرعة، فتتناسب القمة مع حاصل اللفات في السرعة: εpeak = K·N·v حيث K ثابت فيض زوج المغناطيس والملف. رسم |ε| ضد Nv خط من الأصل ميله K نفسه، وقلب القطب يعكس الإشارة بقانون لنز.",
    "When the magnetic flux through a coil changes, an EMF ε = −N·dΦ/dt is induced in it. Passing the magnet through the coil at speed v makes the rate of change of flux proportional to the speed, so the peak is proportional to the turns-speed product: εpeak = K·N·v with K the flux constant of the magnet-coil pair. Plotting |ε| against Nv gives a line through the origin whose slope is K itself, and flipping the pole reverses the sign by Lenz's law.")
    +'</p><div class="c99-formula" dir="ltr">εpeak = K · N · v</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred15]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred15"));};});
  syncGate();
}
function hide15(){
  ["exp15Method","exp15Objectives","exp15Principle","exp15Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted15(curN15())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is15()){
    var ok=!!PRED15;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp15LockNote");
    if(note)note.textContent=ok
      ?L15("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L15("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted15(curN15())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp15Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED15={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred15=PRED15;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred15=PRED15;}catch(e){}
  render15();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp15Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[15]:null;}catch(e){}
  if(rep){try{rep.pred15={i:PRED15.i,correct:PRED15.correct,choiceAr:PRED15.choiceAr,choiceEn:PRED15.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred15=PRED15;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===15&&lr.meta&&lr.result){
      meas=L15("نتيجتك المقاسة في الجلسة دي: استخرجت K يساوي "+lr.meta.kExt+" mV/(turn·m/s) من "+lr.meta.runs+" صفوف محسوبة.","Your measured outcome in this session: you extracted K of "+lr.meta.kExt+" mV/(turn·m/s) from "+lr.meta.runs+" counted rows.");
    }
  }catch(e){}
  var verdict=PRED15.correct
    ?L15("والحكم على توقعك: اتفق مع قانون فاراداي فعلًا. القوة الدافعة تتبع معدل تغيّر الفيض، فالسكون مهما قوي المغناطيس يعطي صفرًا، والحركة هي كل شيء.",
      "Verdict on your prediction: it agrees with Faraday's law. The EMF follows the rate of change of flux, so stillness, however strong the magnet, gives zero, and motion is everything.")
    :PRED15.i===1
    ?L15("والحكم على توقعك: الفيض كبير فعلًا، لكنه ثابت، والحث يحتاج تغيّرًا لا قيمة؛ لهذا يعطي المغناطيس الساكن صفرًا مهما قوي.",
      "Verdict on your prediction: the flux is indeed large, but it is constant, and induction needs change, not value; that is why a stationary magnet gives zero however strong it is.")
    :L15("والحكم على توقعك: اللفات تضخّم القوة الدافعة عند الحركة، لكن بلا تغيّر فيض لا توجد قوة دافعة أصلًا مهما كثرت اللفات.",
      "Verdict on your prediction: the turns amplify the EMF during motion, but with no change of flux there is no EMF at all however many the turns.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp15Result";
  div.innerHTML="<b>"+L15("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED15.choiceEn:PRED15.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L15("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 15 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn15=btn.onclick;
    btn.onclick=function(){
      if(is15()&&!PRED15){flashPred();return;}
      var r=prevBtn15.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED15)LAB_SESSION.pred15=PRED15;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter15=enterLab;
    enterLab=function(){
      if(is15()&&!PRED15){try{render15();}catch(e){}flashPred();return;}
      return prevEnter15.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen15=openExp;
    openExp=function(n){
      var r=prevOpen15.apply(this,arguments);
      try{if(+n===15)render15();else hide15();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang15=applyLang;
    applyLang=function(l){
      var r=prevLang15.apply(this,arguments);
      try{if(is15())render15();else hide15();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp15=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp15.apply(this,arguments);
      try{if(exp&&exp.n===15&&PRED15)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is15())render15();}catch(e){}
})();
