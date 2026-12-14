
"use strict";
/* =====================================================================
   Exp 72 ONLY (Heat Batch 2, converted to the optics
   standard): prep contract +
   prediction. Additive and confined to experiment 72: it
   restructures ONLY 72's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 72's own goal, instructions and theory
   entry, physics untouched), and locks 72's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED72=null;
var PRED_Q={
  ar:"مسعر مكافئه المائي 15 g فيه 200 g ماء دافئ عند 48.0 °C. ذاب فيه 40 g جليد جاف عند 0 °C واستقر الخليط عند 28.0 °C. الحرارة الكامنة لانصهار الجليد تقريبًا:",
  en:"A calorimeter of water equivalent 15 g holds 200 g of warm water at 48.0 °C. 40 g of dry ice at 0 °C melts in it and the mixture settles at 28.0 °C. The latent heat of fusion of ice is about:"};
var PRED_OPTS=[
  {ar:"حوالي 333 kJ/kg، لأن حرارة الانصهار الصافية بعد رفع ماء الذوبان على 40 g تعطي ذلك",en:"About 333 kJ/kg, because the net melting heat after warming the melt water, over 40 g, gives that"},
  {ar:"حوالي 450 kJ/kg، لأن كل ما فقده الماء والمسعر ذهب إلى الانصهار وحده",en:"About 450 kJ/kg, because everything the water and calorimeter lost went to melting alone"},
  {ar:"حوالي 166 kJ/kg، لأن نصف الحرارة فقط يذيب الجليد والباقي يضيع في الهواء",en:"About 166 kJ/kg, because only half the heat melts the ice and the rest is lost to the air"}];
function L72(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is72(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===72);}catch(e){return false;}}
function isConverted72(n){return [2,3,4,5,10,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,71,72,73,74,75,76,77,78,79,83,84,85,86,87,88,91,92,93,94,95,96,97,98,99,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN72(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED72&&PRED72.i===i?" sel":"")+'" data-pred72="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L72("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L72("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp72LockNote"></p>';
}
function render72(){
  if(!is72()){hide72();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp72Method"),obj=mkCard("exp72Objectives"),princ=mkCard("exp72Principle"),pred=mkCard("exp72Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L72("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L72("بدّل إعدادات المسعر من قائمة العينات في الدوك: ثلاثة مسعرات بمكافئات مائية مختلفة مخفية حتى تعايرها بنفسك، وصفوف كل إعداد واستخراجها محفوظة، وإكمال أي إعداد واحد يكفي.","Switch calorimeter setups from the dock sample popover: three calorimeters of different water equivalents, hidden until you calibrate them yourself, with every setup keeping its own preserved rows and extraction, and completing any one setup is enough.")+"</li>"
    +"<li>"+L72("عاير المكافئ المائي بنفسك: سجّل 100 g ماء بارد في المسعر، ثم حرارة 100 g ماء دافئ في الكأس واسكبه بلمسه، وقلّب ثلاث مرات وانتظر الاستقرار وسجّل حرارة الخليط فيُحسب المكافئ من أرقامك.","Calibrate the water equivalent yourself: record 100 g of cold water in the calorimeter, then the temperature of 100 g of warm water in the beaker and pour it by tapping it, stir three times, wait for settling and record the mixture temperature, so the equivalent is computed from your numbers.")+"</li>"
    +"<li>"+L72("سجّل إعداد الماء الدافئ الجديد: كتلته على الميزان القرصي وحرارته على الترمومتر الزجاجي بشريطه المكبر.","Record the fresh warm-water setup: its mass on the dial balance and its temperature on the glass thermometer with its magnified strip.")+"</li>"
    +"<li>"+L72("أسقط مكعبات الجليد الجاف واحدًا فواحدًا بلمس الصينية، وقلّب ثلاث مرات بعد كل مكعب وانتظر الاتزان، ثم اقرأ الميزان والترمومتر وسجّل الحصة.","Drop the dry ice cubes one by one by tapping the tray, stir three times after each cube and wait for equilibrium, then read the balance and thermometer and record the portion.")+"</li>"
    +"<li>"+L72("كرر حتى ست حصص محسوبة على الأقل بانخفاض حراري كلي 15 °C على الأقل، فكل حصة نقطة تراكمية على الرسم.","Repeat to at least six counted portions with a total temperature fall of at least 15 °C, for every portion is a cumulative point on the graph.")+"</li>"
    +"<li>"+L72("افتح لوحة الرسم والاستخراج: حرارة الانصهار التراكمية مقابل كتلة الجليد التراكمية وخط من الأصل ميله L بخطوات التعويض، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: the cumulative melting heat against the cumulative ice mass with a line through the origin whose slope is L in substitution steps, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L72("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L72("تحدد المكافئ المائي لمسعر بطريقة الخلط من قراءاتك أنت لا من قيمة معطاة.","Determine the water equivalent of a calorimeter by the method of mixtures from your own readings, not from a given value.")+"</li>"
    +"<li>"+L72("تتابع اتزان الطاقة حصة بعد حصة: ما يفقده الماء والمسعر يذيب الجليد ويرفع ماء الذوبان.","Follow the energy balance portion by portion: what the water and calorimeter lose melts the ice and warms the melt water.")+"</li>"
    +"<li>"+L72("تبني رسم حرارة الانصهار ضد كتلة الجليد وتستخرج L من الميل وتقارنه بمتوسط قيم الحصص.","Build the graph of melting heat against ice mass and extract L from the slope, comparing it with the mean of the portion values.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L72("مبدأ العمل","Principle of work")+"</h2><p>"
    +L72("عندما يذوب الجليد في ماء دافئ داخل مسعر معزول، الحرارة التي يفقدها الماء والمسعر معًا تذهب إلى أمرين: إذابة الجليد عند 0 °C بمقدار miL، ثم رفع ماء الذوبان الناتج إلى حرارة الاتزان Tf بمقدار mi c Tf. المكافئ المائي W هو كتلة الماء التي تساوي سعتها الحرارية سعة المسعر، ويُقاس أولًا بخلط ماء بارد ودافئ معلومين. بتراكم الحصص ترسم حرارة الانصهار الصافية Qm ضد كتلة الجليد التراكمية mi فيخرج خط من الأصل ميله L نفسها.",
    "When ice melts in warm water inside an insulated calorimeter, the heat lost by the water and calorimeter together goes to two things: melting the ice at 0 °C by miL, then warming the resulting melt water to the equilibrium temperature Tf by mi c Tf. The water equivalent W is the mass of water whose heat capacity equals that of the calorimeter, measured first by mixing known cold and warm water. As portions accumulate, the net melting heat Qm plotted against the cumulative ice mass mi gives a line through the origin whose slope is L itself.")
    +'</p><div class="c99-formula" dir="ltr">(mw + W) c (T1 − Tf) = mi L + mi c Tf &nbsp;&nbsp; , &nbsp;&nbsp; Qm = L · mi</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred72]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred72"));};});
  syncGate();
}
function hide72(){
  ["exp72Method","exp72Objectives","exp72Principle","exp72Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted72(curN72())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is72()){
    var ok=!!PRED72;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp72LockNote");
    if(note)note.textContent=ok
      ?L72("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L72("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted72(curN72())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp72Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED72={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred72=PRED72;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred72=PRED72;}catch(e){}
  render72();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp72Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[72]:null;}catch(e){}
  if(rep){try{rep.pred72={i:PRED72.i,correct:PRED72.correct,choiceAr:PRED72.choiceAr,choiceEn:PRED72.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred72=PRED72;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===72&&lr.meta&&lr.result){
      meas=L72("نتيجتك المقاسة في الجلسة دي: استخرجت L يساوي "+lr.meta.slope+" kJ/kg من ميل خط حرارة الانصهار.","Your measured outcome in this session: you extracted L of "+lr.meta.slope+" kJ/kg from the slope of the melting heat line.");
    }
  }catch(e){}
  var verdict=PRED72.correct
    ?L72("والحكم على توقعك: اتفق مع القانون فعلًا. ما فقده الماء والمسعر يذيب الجليد ويرفع ماء الذوبان إلى حرارة الخليط، والصافي على 40 g يعطي نحو 333 kJ/kg.",
      "Verdict on your prediction: it agrees with the law. What the water and calorimeter lost melts the ice and warms the melt water to the mixture temperature, and the net over 40 g gives about 333 kJ/kg.")
    :PRED72.i===1
    ?L72("والحكم على توقعك: نسيت رفع ماء الذوبان. جزء مما فقده الماء والمسعر يسخّن الماء الناتج من 0 إلى 28 °C، فالصافي للانصهار وحده أصغر، نحو 333 kJ/kg.",
      "Verdict on your prediction: you forgot warming the melt water. Part of what the water and calorimeter lost heats the melted water from 0 to 28 °C, so the net for melting alone is smaller, about 333 kJ/kg.")
    :L72("والحكم على توقعك: الحرارة لا تضيع في الهواء بهذا القدر في مسعر معزول. الحساب الكامل، انصهارًا ورفعًا لماء الذوبان، يعطي نحو 333 kJ/kg.",
      "Verdict on your prediction: heat is not lost to the air on that scale in an insulated calorimeter. The full account, melting plus warming the melt water, gives about 333 kJ/kg.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp72Result";
  div.innerHTML="<b>"+L72("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED72.choiceEn:PRED72.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L72("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 10 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn72=btn.onclick;
    btn.onclick=function(){
      if(is72()&&!PRED72){flashPred();return;}
      var r=prevBtn72.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED72)LAB_SESSION.pred72=PRED72;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter72=enterLab;
    enterLab=function(){
      if(is72()&&!PRED72){try{render72();}catch(e){}flashPred();return;}
      return prevEnter72.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen72=openExp;
    openExp=function(n){
      var r=prevOpen72.apply(this,arguments);
      try{if(+n===72)render72();else hide72();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang72=applyLang;
    applyLang=function(l){
      var r=prevLang72.apply(this,arguments);
      try{if(is72())render72();else hide72();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp72=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp72.apply(this,arguments);
      try{if(exp&&exp.n===72&&PRED72)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is72())render72();}catch(e){}
})();
