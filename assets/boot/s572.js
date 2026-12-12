
"use strict";
/* =====================================================================
   Exp 82 ONLY (Magnetism Batch 2, converted to the optics
   standard): prep contract +
   prediction. Additive and confined to experiment 82: it
   restructures ONLY 82's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 82's own goal, instructions and theory
   entry, physics untouched), and locks 82's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED82=null;
var PRED_Q={
  ar:"مجس هول على محور ملف دائري نصف قطره R عند مسافة x = R من المركز، مقارنة بمجال المركز عند التيار نفسه:",
  en:"A Hall probe on the axis of a circular coil of radius R at distance x = R from the centre, compared with the centre field at the same current:"};
var PRED_OPTS=[
  {ar:"نحو 0.35 من قيمة المركز، لأن B(x) يهبط كـ (1 + x²/R²) أس ‎-3/2‎",en:"About 0.35 of the centre value, because B(x) falls as (1 + x²/R²) to the -3/2"},
  {ar:"النصف بالضبط، لأن المسافة تساوي نصف القطر",en:"Exactly one half, because the distance equals the radius"},
  {ar:"الربع، لأن المجال يهبط كمربع المسافة",en:"One quarter, because the field falls as the square of the distance"}];
function L82(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is82(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===82);}catch(e){return false;}}
function isConverted82(n){return [2,3,4,5,10,11,12,13,14,15,16,17,18,19,20,21,22,23,26,27,28,31,32,33,34,35,37,40,45,46,47,48,49,50,51,53,54,55,56,57,58,60,61,62,65,66,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,91,92,93,94,95,96,97,98,99,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN82(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED82&&PRED82.i===i?" sel":"")+'" data-pred82="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L82("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L82("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp82LockNote"></p>';
}
function render82(){
  if(!is82()){hide82();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp82Method"),obj=mkCard("exp82Objectives"),princ=mkCard("exp82Principle"),pred=mkCard("exp82Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L82("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L82("بدّل الملفات الدائرية من قائمة العينات في الدوك: أ وب وج بلفات وأنصاف أقطار معلنة، وصفوف كل ملف محفوظة كما تركتها، وإكمال أي ملف واحد يكفي.","Switch circular coils from the dock sample popover: A, B and C with stated turns and radii, with every coil keeping its own preserved rows exactly as you left them, and completing any one coil is enough.")+"</li>"
    +"<li>"+L82("شغّل المصدر بمفتاحه واضبط التيار بمقبضه من 0.5 إلى 3 A أو من القائمة الجانبية، وتأكد أن ميل مجس هول صفر وأنه على خط المحور لا منزاح عنه.","Switch the supply on with its rocker and set the current with its knob from 0.5 to 3 A or from the side menu, and make sure the Hall-probe tilt is zero and it stands on the axis line, not shifted off it.")+"</li>"
    +"<li>"+L82("اسحب عربة مجس هول بيدك على مسطرة المحور على جانبي مركز الملف، واقرأ الموضع x من المركز والمجال على مقياس المجس، ثم سجّل الصف بقراءتي الأداتين الواقفتين، وابدأ بالمركز لقيمة b₀.","Drag the Hall-probe carriage by hand along the axis ruler on both sides of the coil centre, read the position x from the centre and the field on the probe meter, then record the row with the two standing instrument readings, starting at the centre for the b0 value.")+"</li>"
    +"<li>"+L82("كرر عند تسعة مواضع مختلفة على الأقل بمدى 20 cm، بينها المركز وثلاثة على كل جانب وموضع عند 11 cm أو أكثر، فالصف المائل أو المنزاح أو المكرر مستبعد وسببه مسمّى.","Repeat at at least nine different positions spanning 20 cm, among them the centre, three on each side and a position at 11 cm or more; a tilted, shifted or repeated row is excluded with its cause named.")+"</li>"
    +"<li>"+L82("افتح لوحة الرسم والاستخراج: (b₀/b)⅔ ضد x² وخط ميله 1/R² فيخرج نصف القطر بخطوات التعويض، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: (b0/b) to the two thirds against x² with a line of slope 1/R², so the radius comes out in substitution steps, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L82("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L82("تفسّر هبوط المجال المحوري للملف الدائري: أعظم عند المركز ومتماثل على الجانبين، إلى النصف عند 0.766R.","Explain the axial field fall of a circular coil: greatest at the centre and symmetric on both sides, to one half at 0.766R.")+"</li>"
    +"<li>"+L82("ترسم خريطة المجال بمجس هول على جانبي المركز، وتتعرف أثر الميل والإزاحة عن خط المحور.","Map the field with a Hall probe on both sides of the centre, and recognise the effect of tilt and of shifting off the axis line.")+"</li>"
    +"<li>"+L82("تخطّط القانون برسم (b₀/b)⅔ ضد x² وتستخرج نصف القطر R من ميل الخط.","Linearise the law by plotting (b0/b) to the two thirds against x² and extract the radius R from the slope of the line.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L82("مبدأ العمل","Principle of work")+"</h2><p>"
    +L82("مجال الملف الدائري على محوره B(x) = (μ₀NI/2R)(1 + x²/R²)^(-3/2): أعظم ما يكون عند المركز وهابط بتماثل على الجانبين، إلى النصف عند x = 0.766R. بتعريف b = B/I وقيمته عند المركز b₀ يصير (b₀/b)⅔ = 1 + x²/R² بالضبط، فرسم (b₀/b)⅔ ضد x² خط مستقيم قاطعه واحد وميله 1/R²، فيخرج نصف القطر من الميل. المجس المائل يقيس مركبة المجال على اتجاهه فقط، والمنزاح عن خط المحور يقيس مجالًا خارج المحور مختلفًا حقًا، فصفوفهما مستبعدة بالاسم.",
    "The field of a circular coil on its axis is B(x) = (mu0 N I / 2R)(1 + x²/R²)^(-3/2): greatest at the centre and falling symmetrically on both sides, to one half at x = 0.766R. With b = B/I and b0 its centre value, (b0/b) to the two thirds equals 1 + x²/R² exactly, so plotting (b0/b) to the two thirds against x² gives a straight line of intercept one and slope 1/R², and the radius comes out of the slope. A tilted probe measures only the field component along itself, and a probe shifted off the axis line measures a genuinely different off-axis field, so their rows are excluded by name.")
    +'</p><div class="c99-formula" dir="ltr">B(x) = (μ₀NI / 2R)(1 + x²/R²)^(-3/2),   (b₀/b)⅔ = 1 + x²/R²</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred82]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred82"));};});
  syncGate();
}
function hide82(){
  ["exp82Method","exp82Objectives","exp82Principle","exp82Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted82(curN82())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is82()){
    var ok=!!PRED82;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp82LockNote");
    if(note)note.textContent=ok
      ?L82("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L82("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted82(curN82())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp82Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED82={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred82=PRED82;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred82=PRED82;}catch(e){}
  render82();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp82Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[82]:null;}catch(e){}
  if(rep){try{rep.pred82={i:PRED82.i,correct:PRED82.correct,choiceAr:PRED82.choiceAr,choiceEn:PRED82.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred82=PRED82;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===82&&lr.meta&&lr.result){
      meas=L82("نتيجتك المقاسة في الجلسة دي: استخرجت نصف قطر R يساوي "+lr.meta.rExt+" cm من "+lr.meta.runs+" صفوف محسوبة.","Your measured outcome in this session: you extracted a radius R of "+lr.meta.rExt+" cm from "+lr.meta.runs+" counted rows.");
    }
  }catch(e){}
  var verdict=PRED82.correct
    ?L82("والحكم على توقعك: اتفق مع القانون فعلًا. عند x = R يصير العامل (1 + 1) أس ‎-3/2‎ أي نحو 0.35، فالنصف يحدث أقرب من ذلك عند 0.766R.",
      "Verdict on your prediction: it agrees with the law. At x = R the factor is (1 + 1) to the -3/2, about 0.35, so the half value happens closer in, at 0.766R.")
    :PRED82.i===1
    ?L82("والحكم على توقعك: النصف يحدث عند 0.766R لا عند R. عند x = R العامل (2) أس ‎-3/2‎ أي نحو 0.35 من قيمة المركز.",
      "Verdict on your prediction: the half value happens at 0.766R, not at R. At x = R the factor is 2 to the -3/2, about 0.35 of the centre value.")
    :L82("والحكم على توقعك: الهبوط ليس مربعًا بسيطًا؛ القانون (1 + x²/R²) أس ‎-3/2‎، وعند x = R يعطي نحو 0.35 لا الربع، ويقترب من مكعب المسافة بعيدًا عن الملف.",
      "Verdict on your prediction: the fall is not a simple square; the law is (1 + x²/R²) to the -3/2, and at x = R it gives about 0.35, not a quarter, approaching the cube of distance far from the coil.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp82Result";
  div.innerHTML="<b>"+L82("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED82.choiceEn:PRED82.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L82("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 82 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn82=btn.onclick;
    btn.onclick=function(){
      if(is82()&&!PRED82){flashPred();return;}
      var r=prevBtn82.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED82)LAB_SESSION.pred82=PRED82;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter82=enterLab;
    enterLab=function(){
      if(is82()&&!PRED82){try{render82();}catch(e){}flashPred();return;}
      return prevEnter82.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen82=openExp;
    openExp=function(n){
      var r=prevOpen82.apply(this,arguments);
      try{if(+n===82)render82();else hide82();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang82=applyLang;
    applyLang=function(l){
      var r=prevLang82.apply(this,arguments);
      try{if(is82())render82();else hide82();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp82=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp82.apply(this,arguments);
      try{if(exp&&exp.n===82&&PRED82)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is82())render82();}catch(e){}
})();
