
"use strict";
/* =====================================================================
   Exp 20 ONLY (Magnetism Batch 1, converted to the optics
   standard): prep contract +
   prediction. Additive and confined to experiment 20: it
   restructures ONLY 20's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 20's own goal, instructions and theory
   entry, physics untouched), and locks 20's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED20=null;
var PRED_Q={
  ar:"محرك تيار مستمر صغير يدور عند جهد معين. عكست التيار وحده، وبقي المجال كما هو. دوران المحرك:",
  en:"A small DC motor turns at a given voltage. You reverse the current alone, leaving the field unchanged. The motor rotation:"};
var PRED_OPTS=[
  {ar:"ينعكس اتجاهه وتبقى سرعته كما هي عند الجهد نفسه",en:"Reverses direction while its speed stays the same at the same voltage"},
  {ar:"يستمر في اتجاهه نفسه لأن المجال لم يتغير",en:"Continues in the same direction because the field did not change"},
  {ar:"يتوقف تمامًا لأن التيار صار ضد المجال",en:"Stops completely because the current is now against the field"}];
function L20(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is20(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===20);}catch(e){return false;}}
function isConverted20(n){return [2,3,4,5,10,11,12,13,14,15,16,17,18,19,20,21,22,23,26,27,28,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,71,72,73,74,75,76,77,78,79,83,84,85,86,87,88,91,92,93,94,95,96,97,98,99,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN20(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED20&&PRED20.i===i?" sel":"")+'" data-pred20="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L20("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L20("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp20LockNote"></p>';
}
function render20(){
  if(!is20()){hide20();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp20Method"),obj=mkCard("exp20Objectives"),princ=mkCard("exp20Principle"),pred=mkCard("exp20Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L20("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L20("بدّل المحركات من قائمة العينات في الدوك: أ وب وج، وصفوف كل محرك محفوظة كما تركتها، وإكمال أي محرك واحد يكفي.","Switch motors from the dock sample popover: A, B and C, with every motor keeping its own preserved rows exactly as you left them, and completing any one motor is enough.")+"</li>"
    +"<li>"+L20("شغّل المصدر بمفتاحه واضبط جهده بمقبضه من 2 إلى 12 V أو من القائمة الجانبية، حتى يدور المحرك فوق عتبة احتكاكه.","Switch the supply on with its rocker and set its voltage with its knob from 2 to 12 V or from the side menu, until the motor turns above its friction threshold.")+"</li>"
    +"<li>"+L20("اقرأ الجهد على الفولتميتر والسرعة على مقياس السرعة، ثم سجّل الصف بقراءتي الأداتين الواقفتين.","Read the voltage on the voltmeter and the speed on the tachometer, then record the row with the two standing instrument readings.")+"</li>"
    +"<li>"+L20("اقلب جسر الاتجاه بلمسه وسجّل صفًا عكسيًا واحدًا على الأقل ينعكس دورانه وتبقى سرعته عند الجهد نفسه.","Flip the direction bridge by tapping it and record at least one reversed row whose rotation reverses while its speed stays at the same voltage.")+"</li>"
    +"<li>"+L20("كرر عند جهود مختلفة حتى ستة جهود محسوبة على الأقل بمدى 6 V وبينها جهد عند 10 V أو أكثر، وتكرار الجهد والاتجاه نفسهما مستبعد وسببه مسمّى.","Repeat at different voltages to at least six counted voltages spanning 6 V with a voltage at 10 V or more among them; repeating the same voltage and direction is excluded with its cause named.")+"</li>"
    +"<li>"+L20("افتح لوحة الرسم والاستخراج: n مقابل V وخط ميله ثابت المحرك وقاطعه عتبة الاحتكاك بخطوات التعويض، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: n against V with a line whose slope is the motor constant and whose intercept is the friction threshold in substitution steps, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L20("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L20("تفسّر المحرك: قوة المجال على ملف حامل للتيار تصنع عزمًا، والمبدّل يقلب التيار كل نصف دورة.","Explain the motor: the field force on a current-carrying coil makes a torque, and the commutator flips the current every half turn.")+"</li>"
    +"<li>"+L20("تقيس سرعة محرك عند جهود متباعدة واتجاهين، وتتعرف عتبة الاحتكاك التي يتوقف دونها.","Measure a motor speed at well-spread voltages in both directions, and recognise the friction threshold below which it stalls.")+"</li>"
    +"<li>"+L20("تبني رسم n ضد V وتستخرج ثابت المحرك km من الميل وعتبة الاحتكاك V0 من قاطع الجهد.","Build the graph of n against V and extract the motor constant km from the slope and the friction threshold V0 from the voltage intercept.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L20("مبدأ العمل","Principle of work")+"</h2><p>"
    +L20("موصل يحمل تيارًا في مجال مغناطيسي تؤثر عليه قوة F = BIL·sinθ، وعلى ملف المحرك تعمل القوة على ضلعيه المتقابلين فينشأ عزم τ = NBIA·sinθ، والمبدّل الميكانيكي يقلب التيار كل نصف دورة ليبقى العزم في جهة الدوران. فوق عتبة احتكاك V0 تتناسب السرعة مع الجهد الفائض: n = km(V − V0)، فرسم n ضد V خط ميله km وقاطعه على محور الجهد V0.",
    "A current-carrying conductor in a magnetic field feels a force F = BIL·sinθ, and on the motor coil the forces on its opposite sides form a torque τ = NBIA·sinθ, with the commutator flipping the current every half turn to keep the torque in the direction of rotation. Above a friction threshold V0 the speed is proportional to the excess voltage: n = km(V − V0), so plotting n against V gives a line of slope km whose voltage intercept is V0.")
    +'</p><div class="c99-formula" dir="ltr">n = km · (V − V0)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred20]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred20"));};});
  syncGate();
}
function hide20(){
  ["exp20Method","exp20Objectives","exp20Principle","exp20Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted20(curN20())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is20()){
    var ok=!!PRED20;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp20LockNote");
    if(note)note.textContent=ok
      ?L20("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L20("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted20(curN20())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp20Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED20={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred20=PRED20;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred20=PRED20;}catch(e){}
  render20();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp20Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[20]:null;}catch(e){}
  if(rep){try{rep.pred20={i:PRED20.i,correct:PRED20.correct,choiceAr:PRED20.choiceAr,choiceEn:PRED20.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred20=PRED20;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===20&&lr.meta&&lr.result){
      meas=L20("نتيجتك المقاسة في الجلسة دي: استخرجت km يساوي "+lr.meta.kmExt+" rpm/V من "+lr.meta.runs+" صفوف محسوبة.","Your measured outcome in this session: you extracted km of "+lr.meta.kmExt+" rpm/V from "+lr.meta.runs+" counted rows.");
    }
  }catch(e){}
  var verdict=PRED20.correct
    ?L20("والحكم على توقعك: اتفق مع القانون فعلًا. قوة المجال على ملف المحرك تنعكس بعكس التيار وحده، فينعكس العزم والدوران وتبقى السرعة عند الجهد نفسه.",
      "Verdict on your prediction: it agrees with the law. The field force on the motor coil reverses when the current alone reverses, so the torque and rotation reverse while the speed stays at the same voltage.")
    :PRED20.i===1
    ?L20("والحكم على توقعك: المجال ثابت فعلًا، لكن القوة على الموصل تتبع التيار والمجال معًا، فعكس أحدهما يعكس القوة والدوران.",
      "Verdict on your prediction: the field is indeed fixed, but the force on the conductor follows the current and field together, so reversing one of them reverses the force and the rotation.")
    :L20("والحكم على توقعك: المحرك لا يتوقف؛ العزم ينعكس فيدور في الاتجاه المقابل بالسرعة نفسها، والمبدّل يبقي العزم في جهة الدوران الجديدة.",
      "Verdict on your prediction: the motor does not stop; the torque reverses so it turns the opposite way at the same speed, and the commutator keeps the torque in the new direction of rotation.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp20Result";
  div.innerHTML="<b>"+L20("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED20.choiceEn:PRED20.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L20("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 20 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn20=btn.onclick;
    btn.onclick=function(){
      if(is20()&&!PRED20){flashPred();return;}
      var r=prevBtn20.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED20)LAB_SESSION.pred20=PRED20;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter20=enterLab;
    enterLab=function(){
      if(is20()&&!PRED20){try{render20();}catch(e){}flashPred();return;}
      return prevEnter20.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen20=openExp;
    openExp=function(n){
      var r=prevOpen20.apply(this,arguments);
      try{if(+n===20)render20();else hide20();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang20=applyLang;
    applyLang=function(l){
      var r=prevLang20.apply(this,arguments);
      try{if(is20())render20();else hide20();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp20=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp20.apply(this,arguments);
      try{if(exp&&exp.n===20&&PRED20)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is20())render20();}catch(e){}
})();
