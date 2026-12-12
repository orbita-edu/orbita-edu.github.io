
"use strict";
/* =====================================================================
   Exp 10 ONLY (Heat Batch 1, converted to the optics
   standard): prep contract +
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
var PRED10=null;
var PRED_Q={
  ar:"غاز محبوس في محقنة عند حرارة ثابتة حجمه 120 ml. ضغطنا المكبس ببطء حتى صار الحجم 60 ml. الضغط الجديد:",
  en:"A gas trapped in a syringe at constant temperature has volume 120 mL. We push the piston slowly until the volume is 60 mL. The new pressure:"};
var PRED_OPTS=[
  {ar:"يتضاعف، لأن حاصل PV ثابت عند ثبات الحرارة فتنصيف الحجم يضاعف الضغط",en:"Doubles, because the product PV is constant at constant temperature, so halving the volume doubles the pressure"},
  {ar:"يبقى كما هو، لأن كمية الغاز المحبوسة لم تتغير",en:"Stays the same, because the amount of trapped gas has not changed"},
  {ar:"يتناقص إلى النصف، لأن الغاز صار في حيز أصغر فيضغط أقل",en:"Falls to half, because the gas is now in a smaller space so it presses less"}];
function L10(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is10(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===10);}catch(e){return false;}}
function isConverted10(n){return [2,3,4,5,10,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,76,77,78,79,83,84,85,86,87,88,92,93,94,95,96,97,98,10,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN10(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED10&&PRED10.i===i?" sel":"")+'" data-pred10="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L10("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L10("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp10LockNote"></p>';
}
function render10(){
  if(!is10()){hide10();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp10Method"),obj=mkCard("exp10Objectives"),princ=mkCard("exp10Principle"),pred=mkCard("exp10Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L10("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L10("بدّل شحنات الغاز من قائمة العينات في الدوك: ثلاث شحنات هواء مختلفة الكمية، وصفوف كل شحنة واستخراجها محفوظة كما تركتها، وثابتها الحقيقي مخفي حتى الاستخراج، وإكمال أي شحنة واحدة يكفي.","Switch gas charges from the dock sample popover: three air charges of different amounts, with every charge keeping its own preserved rows and extraction exactly as you left them, its true constant hidden until the extraction, and completing any one charge is enough.")+"</li>"
    +"<li>"+L10("أغلق صنبور المحقنة بلمس عجلته أو من مفاتيح المنصة في القائمة الجانبية حتى ينحبس الغاز؛ والصنبور مفتوح يقرأ المقياس الضغط الجوي 101 kPa والتسجيل مرفوض ويُسمّى سببه.","Close the syringe tap by tapping its wheel or at the bench switches in the side menu so the gas is trapped; with the tap open the gauge reads atmospheric pressure, 101 kPa, and recording is refused with its cause named.")+"</li>"
    +"<li>"+L10("حرّك المكبس بسحب مقبضه ببطء أو بوسادتي النقص والزيادة أو من محطات الحجم في القائمة الجانبية، بين 40 و120 ml بخطوات 5 ml، فالضغط البطيء يبقي الحرارة ثابتة.","Move the piston by dragging its handle slowly, by the minus and plus pads, or from the volume stations in the side menu, between 40 and 120 mL in 5 mL steps, for slow compression keeps the temperature constant.")+"</li>"
    +"<li>"+L10("اقرأ الضغط على مقياس بوردون عند مستوى العين، أصغر قسم فيه 1 kPa ومداه الكامل 150 kPa، وسجّل الصف بقراءة الإبرة الواقفة كما هي.","Read the pressure on the Bourdon gauge at eye level, its smallest division 1 kPa and full scale 150 kPa, and record the row with the standing needle reading exactly as it is.")+"</li>"
    +"<li>"+L10("كرر عند أحجام مختلفة حتى ستة أحجام محسوبة على الأقل، أحدها 60 ml أو أقل وأحدها 100 ml أو أكثر، وتكرار الحجم نفسه مستبعد وسببه مسمّى.","Repeat at different volumes to at least six counted volumes, one at 60 mL or less and one at 100 mL or more; repeating the same volume is excluded with its cause named.")+"</li>"
    +"<li>"+L10("افتح لوحة الرسم والاستخراج: P مقابل 1/V وخط أفضل مطابقة ميله k وخطوات التعويض حتى عدد المولات n من k = nRT، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: P against 1/V, the best-fit line of slope k and the substitution steps to the amount n from k = nRT, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L10("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L10("تفسّر قانون بويل من النظرية الحركية: عند ثبات الحرارة يثبت متوسط طاقة الجزيئات فيتناسب الضغط مع عددها في وحدة الحجم.","Explain Boyle law from kinetic theory: at constant temperature the mean molecular energy is fixed, so the pressure is proportional to the number of molecules per unit volume.")+"</li>"
    +"<li>"+L10("تقيس الضغط بمقياس بوردون عند أحجام كثيرة متباعدة والمكبس يتحرك ببطء حتى تبقى الحرارة ثابتة فعلًا.","Measure the pressure with a Bourdon gauge at many well-spread volumes, moving the piston slowly so the temperature genuinely stays constant.")+"</li>"
    +"<li>"+L10("تبني رسم P مقابل 1/V وتستخرج ثابت بويل k من الميل وعدد المولات n من k = nRT.","Build the graph of P against 1/V and extract the Boyle constant k from the slope and the amount n from k = nRT.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L10("مبدأ العمل","Principle of work")+"</h2><p>"
    +L10("ضغط الغاز هو أثر اصطدام جزيئاته بجدران الوعاء. عند ثبات الحرارة يثبت متوسط الطاقة الحركية للجزيئات، فإذا انحصرت الكمية نفسها في حجم أصغر زاد عدد الجزيئات في وحدة الحجم وازدادت الاصطدامات في وحدة الزمن بنفس النسبة، فيتناسب الضغط عكسيًا مع الحجم ويبقى حاصل PV ثابتًا. رسم P مقابل 1/V يحوّل العلاقة العكسية إلى خط مستقيم ميله ثابت بويل k نفسه، ومن k = nRT عند الحرارة المعلنة يأتي عدد مولات الشحنة المحبوسة.",
    "The pressure of a gas is the effect of its molecules colliding with the walls of the vessel. At constant temperature the mean kinetic energy of the molecules is fixed, so if the same amount is confined to a smaller volume the number of molecules per unit volume rises and the collisions per unit time rise in the same proportion: the pressure is inversely proportional to the volume and the product PV stays constant. Plotting P against 1/V turns the inverse relation into a straight line whose slope is the Boyle constant k itself, and from k = nRT at the stated temperature comes the amount of the trapped charge.")
    +'</p><div class="c99-formula" dir="ltr">P V = k = n R T &nbsp;&nbsp; , &nbsp;&nbsp; P = k (1/V)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred10]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred10"));};});
  syncGate();
}
function hide10(){
  ["exp10Method","exp10Objectives","exp10Principle","exp10Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted10(curN10())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is10()){
    var ok=!!PRED10;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp10LockNote");
    if(note)note.textContent=ok
      ?L10("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L10("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted10(curN10())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp10Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED10={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred10=PRED10;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred10=PRED10;}catch(e){}
  render10();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp10Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[10]:null;}catch(e){}
  if(rep){try{rep.pred10={i:PRED10.i,correct:PRED10.correct,choiceAr:PRED10.choiceAr,choiceEn:PRED10.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred10=PRED10;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===10&&lr.meta&&lr.result){
      meas=L10("نتيجتك المقاسة في الجلسة دي: استخرجت ثابت بويل k يساوي "+lr.meta.kExt+" kPa·mL من "+lr.meta.runs+" أحجام محسوبة.",
        "Your measured outcome in this session: you extracted a Boyle constant k of "+lr.meta.kExt+" kPa mL from "+lr.meta.runs+" counted volumes.");
    }
  }catch(e){}
  var verdict=PRED10.correct
    ?L10("والحكم على توقعك: اتفق مع القانون فعلًا. PV ثابت عند ثبات الحرارة، فتنصيف الحجم يضاعف الضغط، ولهذا يرسم P مقابل 1/V خطًا مستقيمًا ميله k.",
      "Verdict on your prediction: it agrees with the law. PV is constant at constant temperature, so halving the volume doubles the pressure, which is why P against 1/V is a straight line of slope k.")
    :PRED10.i===1
    ?L10("والحكم على توقعك: كمية الغاز ثابتة فعلًا، لكن ضغطها ليس ثابتًا. الجزيئات نفسها في نصف الحيز تصطدم بالجدران ضعف عدد المرات فيتضاعف الضغط.",
      "Verdict on your prediction: the amount of gas is indeed fixed, but its pressure is not. The same molecules in half the space strike the walls twice as often, so the pressure doubles.")
    :L10("والحكم على توقعك: عكست العلاقة. الحيز الأصغر يعني اصطدامات أكثر بالجدران لا أقل، فيتضاعف الضغط عند تنصيف الحجم.",
      "Verdict on your prediction: you inverted the relation. A smaller space means more wall collisions, not fewer, so the pressure doubles when the volume halves.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp10Result";
  div.innerHTML="<b>"+L10("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED10.choiceEn:PRED10.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L10("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 10 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn10=btn.onclick;
    btn.onclick=function(){
      if(is10()&&!PRED10){flashPred();return;}
      var r=prevBtn10.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED10)LAB_SESSION.pred10=PRED10;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter10=enterLab;
    enterLab=function(){
      if(is10()&&!PRED10){try{render10();}catch(e){}flashPred();return;}
      return prevEnter10.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen10=openExp;
    openExp=function(n){
      var r=prevOpen10.apply(this,arguments);
      try{if(+n===10)render10();else hide10();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang10=applyLang;
    applyLang=function(l){
      var r=prevLang10.apply(this,arguments);
      try{if(is10())render10();else hide10();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp10=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp10.apply(this,arguments);
      try{if(exp&&exp.n===10&&PRED10)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is10())render10();}catch(e){}
})();
