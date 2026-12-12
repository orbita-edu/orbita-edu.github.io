
"use strict";
/* =====================================================================
   Exp 5 ONLY (Heat Batch 1, converted to the optics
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
var PRED5=null;
var PRED_Q={
  ar:"قضيب ألومنيوم طوله 1.000 m ومعامل تمدده α يساوي 23×10^-6 لكل درجة. سخّنّاه فارتفعت حرارته 50 K. استطالته ΔL تقريبًا:",
  en:"An aluminium rod 1.000 m long has expansion coefficient alpha of 23 x10^-6 per degree. We heat it through a rise of 50 K. Its expansion ΔL is about:"};
var PRED_OPTS=[
  {ar:"1.15 mm تقريبًا، لأن ΔL = α L0 ΔT فيساوي 23×10^-6 × 1000 mm × 50",en:"About 1.15 mm, because ΔL = alpha L0 ΔT, which is 23 x10^-6 x 1000 mm x 50"},
  {ar:"0.115 mm تقريبًا، لأن α صغير جدًا فلا يكاد القضيب يستطيل",en:"About 0.115 mm, because alpha is so small the rod barely lengthens"},
  {ar:"11.5 mm تقريبًا، لأن مترًا كاملًا من المعدن يتمدد بوضوح عند تسخينه",en:"About 11.5 mm, because a whole metre of metal expands visibly when heated"}];
function L5(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is5(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===5);}catch(e){return false;}}
function isConverted5(n){return [2,3,4,5,10,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,76,77,78,79,83,84,85,86,87,88,92,93,94,95,96,97,98,5,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN5(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED5&&PRED5.i===i?" sel":"")+'" data-pred5="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L5("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L5("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp5LockNote"></p>';
}
function render5(){
  if(!is5()){hide5();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp5Method"),obj=mkCard("exp5Objectives"),princ=mkCard("exp5Principle"),pred=mkCard("exp5Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L5("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L5("بدّل القضبان المعدنية من قائمة العينات في الدوك: ألومنيوم أو نحاس أو حديد أو نحاس أصفر، وصفوف كل معدن واستخراجه محفوظة كما تركتها، ومعامل تمدده الحقيقي مخفي حتى الاستخراج، وإكمال أي قضيب واحد يكفي.","Switch metal rods from the dock sample popover: aluminium, copper, iron or brass, with every metal keeping its own preserved rows and extraction exactly as you left them, its true coefficient hidden until the extraction, and completing any one rod is enough.")+"</li>"
    +"<li>"+L5("افتح صمام البخار بلمس عجلته أو من مفاتيح المنصة في القائمة الجانبية، فبلا بخار لا تسخين والتسجيل مرفوض ويُسمّى سببه.","Open the steam valve by tapping its wheel or at the bench switches in the side menu, for with no steam there is no heating and recording is refused with its cause named.")+"</li>"
    +"<li>"+L5("اختر ارتفاع الحرارة المستهدف بتدوير قرص المنظّم أو وسادتي النقص والزيادة أو من محطات القائمة الجانبية، من 15 إلى 85 K بخطوات 5 K.","Choose the target temperature rise by turning the regulator knob, its minus and plus pads, or the side-menu stations, from 15 to 85 K in 5 K steps.")+"</li>"
    +"<li>"+L5("المس وسادة التسخين: يصعد عمود الترمومتر وتتحرك إبرة المقياس القرصي معًا حتى الاستقرار، ثم اقرأ الحرارة النهائية من الشريط المكبر والاستطالة ΔL من المقياس القرصي، الملليمترات من القرص الصغير وأجزاؤها من الإبرة الكبيرة.","Tap the heat pad: the thermometer column climbs and the dial gauge needle moves with it until both settle, then read the final temperature from the magnified strip and the expansion ΔL from the dial gauge, whole millimetres from the small dial and fractions from the large needle.")+"</li>"
    +"<li>"+L5("سجّل الصف بقراءات الأدوات الواقفة كما هي، ثم برّد القضيب بوسادة التبريد قبل الارتفاع التالي، وتكرار الارتفاع نفسه مستبعد وسببه مسمّى.","Record the row with the standing instrument readings exactly as they are, then cool the rod with the cool pad before the next rise; repeating the same rise is excluded with its cause named.")+"</li>"
    +"<li>"+L5("اجمع ستة ارتفاعات محسوبة مختلفة على الأقل مداها 45 K على الأقل وأكبرها 65 K على الأقل، ثم افتح لوحة الرسم والاستخراج: ΔL مقابل ΔT وخط أفضل مطابقة وخطوات التعويض حتى α، ثم اضغط زر الإنهاء.","Collect at least six different counted rises spanning at least 45 K with a maximum of at least 65 K, then open the graph and extraction panel: ΔL against ΔT, the best-fit line and the substitution steps to alpha, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L5("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L5("تفسّر لماذا يحتاج قياس α إلى قضيب طويل ومقياس قرصي دقيق: الاستطالة أجزاء من الملليمتر حتى عند ارتفاعات كبيرة.","Explain why measuring alpha needs a long rod and a fine dial gauge: the expansion is fractions of a millimetre even at large rises.")+"</li>"
    +"<li>"+L5("تقيس الاستطالة والحرارة النهائية عند ارتفاعات كثيرة متباعدة، وتقرأ المقياس القرصي عند مستوى العين والترمومتر من شريطه المكبر.","Measure the expansion and final temperature at many well-spread rises, reading the dial gauge at eye level and the thermometer from its magnified strip.")+"</li>"
    +"<li>"+L5("تبني رسم ΔL مقابل ΔT وتستخرج α من ميل خط أفضل مطابقة مقسومًا على L0.","Build the graph of ΔL against ΔT and extract alpha from the slope of the best-fit line divided by L0.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L5("مبدأ العمل","Principle of work")+"</h2><p>"
    +L5("تسخين قضيب معدني يزيد متوسط المسافات بين ذراته فيستطيل بمقدار يتناسب مع طوله الأصلي وارتفاع حرارته: ΔL = α L0 ΔT. ومعامل التمدد α من مرتبة 10^-5 لكل درجة، فقضيب طوله متر يسخن عشرات الدرجات يستطيل أجزاء من الملليمتر يقيسها المقياس القرصي. قياس واحد يحكمه خطأ قراءة الإبرة، أما رسم ΔL مقابل ΔT عند ارتفاعات كثيرة متباعدة فيعطي خطًا مستقيمًا ميله αL0 تتوزع عليه أخطاء القراءة كلها.",
    "Heating a metal rod increases the mean spacing of its atoms, so it lengthens in proportion to its original length and its temperature rise: ΔL = alpha L0 ΔT. The coefficient alpha is of order 10^-5 per degree, so a one-metre rod heated by tens of degrees lengthens by fractions of a millimetre, which the dial gauge measures. A single measurement is ruled by the error of reading the needle, while plotting ΔL against ΔT at many well-spread rises gives a straight line of slope alpha L0 across which all the reading errors are shared.")
    +'</p><div class="c99-formula" dir="ltr">&Delta;L = &alpha; L0 &Delta;T &nbsp;&nbsp; , &nbsp;&nbsp; slope = &alpha; L0</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred5]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred5"));};});
  syncGate();
}
function hide5(){
  ["exp5Method","exp5Objectives","exp5Principle","exp5Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted5(curN5())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is5()){
    var ok=!!PRED5;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp5LockNote");
    if(note)note.textContent=ok
      ?L5("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L5("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted5(curN5())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp5Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED5={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred5=PRED5;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred5=PRED5;}catch(e){}
  render5();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp5Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[5]:null;}catch(e){}
  if(rep){try{rep.pred5={i:PRED5.i,correct:PRED5.correct,choiceAr:PRED5.choiceAr,choiceEn:PRED5.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred5=PRED5;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===5&&lr.meta&&lr.result){
      meas=L5("نتيجتك المقاسة في الجلسة دي: استخرجت معامل تمدد α يساوي "+lr.meta.alphaExt+"×10^-6 لكل درجة من "+lr.meta.runs+" ارتفاعات محسوبة.",
        "Your measured outcome in this session: you extracted an expansion coefficient alpha of "+lr.meta.alphaExt+" x10^-6 per degree from "+lr.meta.runs+" counted rises.");
    }
  }catch(e){}
  var verdict=PRED5.correct
    ?L5("والحكم على توقعك: اتفق مع القانون فعلًا. ΔL = 23×10^-6 × 1.000 m × 50 K يساوي 1.15 mm، وهي استطالة يقيسها المقياس القرصي بدقة 0.01 mm بسهولة.",
      "Verdict on your prediction: it agrees with the law. ΔL = 23 x10^-6 x 1.000 m x 50 K is 1.15 mm, an expansion the dial gauge reads easily at its 0.01 mm least count.")
    :PRED5.i===1
    ?L5("والحكم على توقعك: أخطأت بمرتبة عشرية. α صغير لكن طول القضيب متر كامل وارتفاع الحرارة خمسون درجة، وحاصل ضربهما يعيد الاستطالة إلى 1.15 mm.",
      "Verdict on your prediction: you are out by a power of ten. Alpha is small, but the rod is a whole metre and the rise is fifty degrees, and their product brings the expansion back to 1.15 mm.")
    :L5("والحكم على توقعك: بالغت بمرتبة عشرية. استطالة 11.5 mm تحتاج ارتفاع حرارة خمسمائة درجة، أما خمسون درجة فتعطي 1.15 mm فقط.",
      "Verdict on your prediction: you overshot by a power of ten. An expansion of 11.5 mm would need a rise of five hundred degrees; fifty degrees gives only 1.15 mm.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp5Result";
  div.innerHTML="<b>"+L5("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED5.choiceEn:PRED5.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L5("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 5 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn5=btn.onclick;
    btn.onclick=function(){
      if(is5()&&!PRED5){flashPred();return;}
      var r=prevBtn5.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED5)LAB_SESSION.pred5=PRED5;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter5=enterLab;
    enterLab=function(){
      if(is5()&&!PRED5){try{render5();}catch(e){}flashPred();return;}
      return prevEnter5.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen5=openExp;
    openExp=function(n){
      var r=prevOpen5.apply(this,arguments);
      try{if(+n===5)render5();else hide5();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang5=applyLang;
    applyLang=function(l){
      var r=prevLang5.apply(this,arguments);
      try{if(is5())render5();else hide5();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp5=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp5.apply(this,arguments);
      try{if(exp&&exp.n===5&&PRED5)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is5())render5();}catch(e){}
})();
