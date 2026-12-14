
"use strict";
/* =====================================================================
   Exp 71 ONLY (Heat Batch 2, converted to the optics
   standard): prep contract +
   prediction. Additive and confined to experiment 71: it
   restructures ONLY 71's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 71's own goal, instructions and theory
   entry, physics untouched), and locks 71's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED71=null;
var PRED_Q={
  ar:"قرص مسوّد حرارته 600 K يواجه عمودًا حراريًا والمحيط عند 300 K. ارتفعت حرارة القرص إلى 1200 K. القدرة الإشعاعية الصافية:",
  en:"A blackened disc at 600 K faces a thermopile with the surroundings at 300 K. The disc temperature rises to 1200 K. The net radiated power:"};
var PRED_OPTS=[
  {ar:"تتضاعف نحو 17 مرة، لأن الصافي يتبع T⁴ − T0⁴ والقوة الرابعة تهيمن",en:"Rises about 17 times, because the net follows T⁴ − T0⁴ and the fourth power dominates"},
  {ar:"تتضاعف 4 مرات، لأن الحرارة تضاعفت فتتضاعف القدرة مع مربعها",en:"Rises 4 times, because the temperature doubled so the power follows its square"},
  {ar:"تتضاعف مرتين، لأن القدرة تتناسب طرديًا مع الحرارة المطلقة",en:"Doubles, because the power is directly proportional to the absolute temperature"}];
function L71(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is71(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===71);}catch(e){return false;}}
function isConverted71(n){return [2,3,4,5,10,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,71,72,73,74,75,76,77,78,79,83,84,85,86,87,88,91,92,93,94,95,96,97,98,99,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN71(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED71&&PRED71.i===i?" sel":"")+'" data-pred71="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L71("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L71("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp71LockNote"></p>';
}
function render71(){
  if(!is71()){hide71();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp71Method"),obj=mkCard("exp71Objectives"),princ=mkCard("exp71Principle"),pred=mkCard("exp71Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L71("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L71("بدّل مسافات الكاشف من قائمة العينات في الدوك: 15.0 و20.0 و25.0 cm، وصفوف كل مسافة وأساسها واستخراجها محفوظة كما تركتها، وإكمال أي مسافة واحدة يكفي.","Switch detector distances from the dock sample popover: 15.0, 20.0 and 25.0 cm, with every distance keeping its own preserved rows, baseline and extraction exactly as you left them, and completing any one distance is enough.")+"</li>"
    +"<li>"+L71("سجّل قراءة الأساس أولًا والسخّان مطفأ والقرص في حرارة الغرفة والغالق مفتوح، فالأساس ما يقرأه العمود من المحيط وحده.","Record the baseline first with the heater off, the disc at room temperature and the shutter open, for the baseline is what the thermopile reads from the surroundings alone.")+"</li>"
    +"<li>"+L71("شغّل السخّان بمفتاحه واختر درجة التسخين بمقبضه أو وسادتيه أو من القائمة الجانبية، من الدرجة 1 إلى 8، وانتظر استقرار حرارة القرص على البيرومتر.","Switch the heater on with its rocker and choose the heating setting with its knob, its pads or from the side menu, settings 1 to 8, and wait for the disc temperature to settle on the pyrometer.")+"</li>"
    +"<li>"+L71("افتح الغالق بسحبه بيدك واقرأ حرارة القرص على البيرومتر وخرج العمود على المللي فولتميتر، ثم سجّل الصف بقراءتي الأداتين الواقفتين.","Open the shutter by dragging it by hand and read the disc temperature on the pyrometer and the thermopile output on the millivoltmeter, then record the row with the two standing instrument readings.")+"</li>"
    +"<li>"+L71("كرر عند درجات مختلفة حتى ست درجات محسوبة على الأقل بمدى 180 °C وأحدها عند 320 °C أو أكثر، وتكرار الدرجة نفسها مستبعد وسببه مسمّى.","Repeat at different settings to at least six counted settings spanning 180 °C with one at 320 °C or more; repeating the same setting is excluded with its cause named.")+"</li>"
    +"<li>"+L71("افتح لوحة الرسم والاستخراج: الإشارة الصافية مقابل (T⁴ − T0⁴)/10⁸ وخط من الأصل ميله يعطي σ بخطوات التعويض، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: the net signal against (T⁴ − T0⁴)/10⁸ with a line through the origin whose slope gives σ in substitution steps, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L71("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L71("تفسّر قانون ستيفان وبولتزمان: القدرة الصافية من سطح أسود تتبع فرق القوى الرابعة لحرارته وحرارة محيطه.","Explain the Stefan-Boltzmann law: the net power from a black surface follows the difference of the fourth powers of its temperature and its surroundings.")+"</li>"
    +"<li>"+L71("تقيس إشارة عمود حراري عند درجات تسخين متباعدة بعد قياس أساس المحيط وطرحه من كل صف.","Measure a thermopile signal at well-spread heating settings after measuring the surroundings baseline and subtracting it from every row.")+"</li>"
    +"<li>"+L71("تبني رسم الإشارة الصافية ضد فرق القوى الرابعة وتستخرج σ من الميل بالعامل الهندسي ومعايرة الكاشف المعلنين.","Build the graph of net signal against the fourth-power difference and extract σ from the slope with the stated geometry factor and detector responsivity.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L71("مبدأ العمل","Principle of work")+"</h2><p>"
    +L71("كل جسم يشعّ طاقة حرارية ويستقبل إشعاع محيطه في الوقت نفسه. للسطح الأسود القدرة المنبعثة من وحدة المساحة σT⁴ والمستقبلة من محيط حرارته T0 هي σT0⁴، فالصافي σ(T⁴ − T0⁴). العمود الحراري يستقبل جزءًا هندسيًا معلومًا من قدرة القرص عبر فتحته وعلى مسافته، وخرجه بالمللي فولت يتناسب مع القدرة المستقبلة بمعايرة معلنة. طرح قراءة الأساس يزيل إشارة المحيط، ورسم الصافي ضد (T⁴ − T0⁴) يحوّل القانون إلى خط من الأصل ميله يحمل σ.",
    "Every body radiates thermal energy and receives the radiation of its surroundings at the same time. For a black surface the emitted power per unit area is σT⁴ and the received power from surroundings at T0 is σT0⁴, so the net is σ(T⁴ − T0⁴). The thermopile receives a known geometrical share of the disc power through its aperture at its distance, and its millivolt output is proportional to the received power by a stated responsivity. Subtracting the baseline removes the surroundings signal, and plotting the net against (T⁴ − T0⁴) turns the law into a line through the origin whose slope carries σ.")
    +'</p><div class="c99-formula" dir="ltr">P = σ (T⁴ − T0⁴) &nbsp;&nbsp; , &nbsp;&nbsp; Vnet = R · A·a/(πd²) · P</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred71]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred71"));};});
  syncGate();
}
function hide71(){
  ["exp71Method","exp71Objectives","exp71Principle","exp71Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted71(curN71())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is71()){
    var ok=!!PRED71;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp71LockNote");
    if(note)note.textContent=ok
      ?L71("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L71("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted71(curN71())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp71Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED71={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred71=PRED71;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred71=PRED71;}catch(e){}
  render71();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp71Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[71]:null;}catch(e){}
  if(rep){try{rep.pred71={i:PRED71.i,correct:PRED71.correct,choiceAr:PRED71.choiceAr,choiceEn:PRED71.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred71=PRED71;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===71&&lr.meta&&lr.result){
      meas=L71("نتيجتك المقاسة في الجلسة دي: استخرجت σ يساوي "+lr.meta.sigExt+"×10⁻⁸ W/m²/K⁴ من "+lr.meta.runs+" درجات محسوبة.","Your measured outcome in this session: you extracted σ of "+lr.meta.sigExt+"×10⁻⁸ W/m²/K⁴ from "+lr.meta.runs+" counted settings.");
    }
  }catch(e){}
  var verdict=PRED71.correct
    ?L71("والحكم على توقعك: اتفق مع القانون فعلًا. الصافي يتبع T⁴ − T0⁴، فمضاعفة الحرارة المطلقة من 600 إلى 1200 K ترفع الصافي نحو 17 مرة لأن القوة الرابعة تهيمن.",
      "Verdict on your prediction: it agrees with the law. The net follows T⁴ − T0⁴, so doubling the absolute temperature from 600 to 1200 K raises the net about 17 times because the fourth power dominates.")
    :PRED71.i===1
    ?L71("والحكم على توقعك: المربع لا يكفي. الإشعاع يتبع القوة الرابعة للحرارة المطلقة لا مربعها، فالصافي T⁴ − T0⁴ يرتفع نحو 17 مرة لا 4 مرات.",
      "Verdict on your prediction: the square is not enough. Radiation follows the fourth power of the absolute temperature, not its square, so the net T⁴ − T0⁴ rises about 17 times, not 4 times.")
    :L71("والحكم على توقعك: العلاقة ليست خطية. القدرة المشعة تتبع القوة الرابعة للحرارة المطلقة، فالصافي يرتفع نحو 17 مرة عند مضاعفتها لا مرتين.",
      "Verdict on your prediction: the relation is not linear. Radiated power follows the fourth power of the absolute temperature, so the net rises about 17 times when it doubles, not twice.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp71Result";
  div.innerHTML="<b>"+L71("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED71.choiceEn:PRED71.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L71("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 10 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn71=btn.onclick;
    btn.onclick=function(){
      if(is71()&&!PRED71){flashPred();return;}
      var r=prevBtn71.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED71)LAB_SESSION.pred71=PRED71;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter71=enterLab;
    enterLab=function(){
      if(is71()&&!PRED71){try{render71();}catch(e){}flashPred();return;}
      return prevEnter71.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen71=openExp;
    openExp=function(n){
      var r=prevOpen71.apply(this,arguments);
      try{if(+n===71)render71();else hide71();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang71=applyLang;
    applyLang=function(l){
      var r=prevLang71.apply(this,arguments);
      try{if(is71())render71();else hide71();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp71=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp71.apply(this,arguments);
      try{if(exp&&exp.n===71&&PRED71)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is71())render71();}catch(e){}
})();
