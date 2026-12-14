
"use strict";
/* =====================================================================
   Exp 74 ONLY (Heat Batch 2, converted to the optics
   standard): prep contract +
   prediction. Additive and confined to experiment 74: it
   restructures ONLY 74's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 74's own goal, instructions and theory
   entry, physics untouched), and locks 74's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED74=null;
var PRED_Q={
  ar:"قرص نحاس كتلته 0.95 kg وحرارته النوعية 385 J/kg/K يحمل قرص إبونيت سُمكه 2.6 mm وقطره 100 mm. عند الاستقرار فرق الحرارة عبر الإبونيت 40 °C وميل منحنى التبريد عند حرارة الاستقرار 0.0562 °C/s. معامل التوصيل الحراري للإبونيت تقريبًا:",
  en:"A brass disc of mass 0.95 kg and specific heat 385 J/kg/K carries an ebonite disc 2.6 mm thick and 100 mm in diameter. In the steady state the temperature difference across the ebonite is 40 °C and the slope of the cooling curve at the steady temperature is 0.0562 °C/s. The thermal conductivity of ebonite is about:"};
var PRED_OPTS=[
  {ar:"0.17 W/(m·K)، من K = m c L × الميل على (A × فرق الحرارة)",en:"0.17 W/(m·K), from K = m c L × slope over (A × temperature difference)"},
  {ar:"0.085 W/(m·K)، لأن نصف الحرارة يتسرب من جوانب القرص",en:"0.085 W/(m·K), because half the heat leaks from the sides of the disc"},
  {ar:"0.34 W/(m·K)، لأن سُمك الإبونيت يدخل مربعًا في العلاقة",en:"0.34 W/(m·K), because the ebonite thickness enters the relation squared"}];
function L74(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is74(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===74);}catch(e){return false;}}
function isConverted74(n){return [2,3,4,5,10,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,71,72,73,74,75,76,77,78,79,83,84,85,86,87,88,91,92,93,94,95,96,97,98,99,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN74(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED74&&PRED74.i===i?" sel":"")+'" data-pred74="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L74("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L74("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp74LockNote"></p>';
}
function render74(){
  if(!is74()){hide74();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp74Method"),obj=mkCard("exp74Objectives"),princ=mkCard("exp74Principle"),pred=mkCard("exp74Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L74("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L74("بدّل إعدادات القرص من قائمة العينات في الدوك: ثلاثة إعدادات بأبعاد وحالات استقرار مختلفة، وصفوف كل إعداد واستخراجها محفوظة كما تركتها، وإكمال أي إعداد واحد يكفي.","Switch disc setups from the dock sample popover: three setups of different dimensions and steady states, with every setup keeping its own preserved rows and extraction exactly as you left them, and completing any one setup is enough.")+"</li>"
    +"<li>"+L74("قِس الأبعاد أولًا: كتلة قرص النحاس على الميزان القرصي وقطر القرصين على الفرجار الفيرنيري وسجّلهما، ثم سُمك الإبونيت على الميكرومتر وحرارة الغرفة وسجّلهما.","Measure the dimensions first: the brass disc mass on the dial balance and the disc diameter on the vernier caliper and record them, then the ebonite thickness on the micrometer and the room temperature and record them.")+"</li>"
    +"<li>"+L74("افتح صمّام البخار بلمس عجلته أو من القائمة الجانبية وانتظر استقرار حرارة النحاس، ثم اقرأ حرارتي البخار والنحاس وسجّل حرارتي الاستقرار.","Open the steam valve by tapping its wheel or from the side menu and wait for the brass temperature to settle, then read the steam and brass temperatures and record the two steady temperatures.")+"</li>"
    +"<li>"+L74("ارفع صندوق البخار وقرص الإبونيت بيدك بلمس الصندوق فيجلس على النحاس مباشرة ويسخّنه حتى تستقر حرارته ثماني عشرة درجة فوق الاستقرار.","Lift the steam chest and ebonite disc by hand by tapping the chest so it sits directly on the brass and heats it until its temperature settles eighteen degrees above the steady temperature.")+"</li>"
    +"<li>"+L74("ارفع الصندوق من جديد لبدء التبريد: زمن التجربة يمرّ بمقياس ×١٠ المعلن ويتجمد عند كل علامة 30 s، فاقرأ ترمومتر النحاس وسجّل الصف حتى اثني عشر صفًا على الأقل يعبر الاستقرار.","Lift the chest again to start the cooling: experiment time runs at the stated x10 scale and freezes at each 30 s mark, so read the brass thermometer and record the row to at least twelve rows crossing the steady temperature.")+"</li>"
    +"<li>"+L74("افتح لوحة الرسم والاستخراج: منحنى التبريد وتوفيق نيوتن وميله عند الاستقرار وخطوات التعويض حتى K، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: the cooling curve, the Newton fit, its slope at the steady temperature and the substitution steps to K, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L74("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L74("تفسّر حالة الاستقرار: ما يعبر الإبونيت بالتوصيل يساوي ما يفقده قرص النحاس إلى الغرفة.","Explain the steady state: what crosses the ebonite by conduction equals what the brass disc loses to the room.")+"</li>"
    +"<li>"+L74("تقيس الأبعاد بأدواتها وحرارتي الاستقرار ومنحنى تبريد كامل بعلامات زمنية منتظمة.","Measure the dimensions with their instruments, the two steady temperatures and a full cooling curve at regular time marks.")+"</li>"
    +"<li>"+L74("توفّق قانون نيوتن على منحنى تبريدك وتستخرج K من ميله عند حرارة الاستقرار تحديدًا.","Fit Newton law to your cooling curve and extract K from its slope at the steady temperature specifically.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L74("مبدأ العمل","Principle of work")+"</h2><p>"
    +L74("في قرص لي يجلس صندوق بخار على قرص إبونيت رقيق فوق قرص نحاس. في الاستقرار الحرارة التي تعبر الإبونيت بالتوصيل، K A (T1 − T2)/L، تساوي ما يفقده النحاس إلى الغرفة. معدل فقد النحاس عند حرارة الاستقرار نفسها يُقاس من منحنى تبريده وحده: m c في ميل المنحنى عند T2. مساواة المعدلين تعطي K من أبعاد مقيسة وميل مقيس وفرق حرارتي الاستقرار، من غير قياس تدفق الحرارة مباشرة أبدًا.",
    "In Lee disc a steam chest sits on a thin ebonite disc over a brass disc. In the steady state the heat crossing the ebonite by conduction, K A (T1 − T2)/L, equals what the brass loses to the room. The brass loss rate at the steady temperature itself is measured from its cooling curve alone: m c times the curve slope at T2. Equating the two rates gives K from measured dimensions, a measured slope and the steady temperature difference, without ever measuring the heat flow directly.")
    +'</p><div class="c99-formula" dir="ltr">K = m c L (dT/dt)T2 / (A (T1 − T2))</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred74]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred74"));};});
  syncGate();
}
function hide74(){
  ["exp74Method","exp74Objectives","exp74Principle","exp74Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted74(curN74())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is74()){
    var ok=!!PRED74;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp74LockNote");
    if(note)note.textContent=ok
      ?L74("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L74("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted74(curN74())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp74Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED74={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred74=PRED74;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred74=PRED74;}catch(e){}
  render74();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp74Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[74]:null;}catch(e){}
  if(rep){try{rep.pred74={i:PRED74.i,correct:PRED74.correct,choiceAr:PRED74.choiceAr,choiceEn:PRED74.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred74=PRED74;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===74&&lr.meta&&lr.result){
      meas=L74("نتيجتك المقاسة في الجلسة دي: استخرجت K يساوي "+lr.meta.KExt+" W/(m·K) من ميل منحنى تبريدك عند الاستقرار.","Your measured outcome in this session: you extracted K of "+lr.meta.KExt+" W/(m·K) from the slope of your cooling curve at the steady temperature.");
    }
  }catch(e){}
  var verdict=PRED74.correct
    ?L74("والحكم على توقعك: اتفق مع القانون فعلًا. من K = m c L × الميل على (A × فرق الحرارة) يخرج نحو 0.17 W/(m·K) للإبونيت.",
      "Verdict on your prediction: it agrees with the law. From K = m c L × slope over (A × temperature difference) comes about 0.17 W/(m·K) for ebonite.")
    :PRED74.i===1
    ?L74("والحكم على توقعك: لا تسرب جانبي بهذا القدر في طريقة لي، فالقرص النحاس يبرد من وجهه الملامس للإبونيت أساسًا. الحساب يعطي نحو 0.17 W/(m·K).",
      "Verdict on your prediction: there is no side leakage on that scale in Lee's method, for the brass disc cools mainly through its face against the ebonite. The calculation gives about 0.17 W/(m·K).")
    :L74("والحكم على توقعك: السُمك يدخل مرة واحدة لا مربعًا، فالتدفق يتناسب عكسيًا مع السُمك. الحساب يعطي نحو 0.17 W/(m·K) لا 0.34.",
      "Verdict on your prediction: the thickness enters once, not squared, for the flow is inversely proportional to the thickness. The calculation gives about 0.17 W/(m·K), not 0.34.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp74Result";
  div.innerHTML="<b>"+L74("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED74.choiceEn:PRED74.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L74("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 10 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn74=btn.onclick;
    btn.onclick=function(){
      if(is74()&&!PRED74){flashPred();return;}
      var r=prevBtn74.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED74)LAB_SESSION.pred74=PRED74;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter74=enterLab;
    enterLab=function(){
      if(is74()&&!PRED74){try{render74();}catch(e){}flashPred();return;}
      return prevEnter74.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen74=openExp;
    openExp=function(n){
      var r=prevOpen74.apply(this,arguments);
      try{if(+n===74)render74();else hide74();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang74=applyLang;
    applyLang=function(l){
      var r=prevLang74.apply(this,arguments);
      try{if(is74())render74();else hide74();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp74=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp74.apply(this,arguments);
      try{if(exp&&exp.n===74&&PRED74)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is74())render74();}catch(e){}
})();
