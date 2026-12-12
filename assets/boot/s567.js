
"use strict";
/* =====================================================================
   Exp 81 ONLY (Magnetism Batch 2, converted to the optics
   standard): prep contract +
   prediction. Additive and confined to experiment 81: it
   restructures ONLY 81's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 81's own goal, instructions and theory
   entry, physics untouched), and locks 81's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED81=null;
var PRED_Q={
  ar:"مجس هول عند وجه طرف ملف لولبي طويل مقارنة بمركزه عند التيار نفسه، المجال عند وجه الطرف:",
  en:"A Hall probe at the end face of a long solenoid compared with its centre at the same current: the field at the end face is:"};
var PRED_OPTS=[
  {ar:"نحو نصف قيمة المركز، لأن نصف الملف فقط يسهم عند الوجه",en:"About half the centre value, because only half the solenoid contributes at the face"},
  {ar:"قيمة المركز نفسها μ₀nI، لأن المجال منتظم داخل الملف كله",en:"The centre value mu0 n I itself, because the field is uniform throughout the solenoid"},
  {ar:"صفرًا، لأن خطوط المجال تخرج من الوجه وتنتشر",en:"Zero, because the field lines leave the face and spread out"}];
function L81(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is81(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===81);}catch(e){return false;}}
function isConverted81(n){return [2,3,4,5,10,11,12,13,14,15,16,17,18,19,20,21,22,23,26,27,28,31,32,33,34,35,37,40,45,46,47,48,49,50,51,53,54,55,56,57,58,60,61,62,65,66,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,91,92,93,94,95,96,97,98,99,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN81(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED81&&PRED81.i===i?" sel":"")+'" data-pred81="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L81("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L81("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp81LockNote"></p>';
}
function render81(){
  if(!is81()){hide81();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp81Method"),obj=mkCard("exp81Objectives"),princ=mkCard("exp81Principle"),pred=mkCard("exp81Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L81("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L81("بدّل الملفات اللولبية من قائمة العينات في الدوك: أ وب وج بكثافات لفات معلنة، وصفوف كل ملف محفوظة كما تركتها، وإكمال أي ملف واحد يكفي.","Switch solenoids from the dock sample popover: A, B and C with stated turns densities, with every solenoid keeping its own preserved rows exactly as you left them, and completing any one solenoid is enough.")+"</li>"
    +"<li>"+L81("شغّل المصدر بمفتاحه واضبط التيار بمقبضه من 1 إلى 3 A أو من القائمة الجانبية، وانتظر انطفاء مصباح الاستقرار بعد كل تغيير، وتأكد أن ميل مجس هول صفر.","Switch the supply on with its rocker and set the current with its knob from 1 to 3 A or from the side menu, wait for the settling lamp to go out after every change, and make sure the Hall-probe tilt is zero.")+"</li>"
    +"<li>"+L81("اسحب عربة مجس هول بيدك على مسطرة المحور داخل الملف وخارجه، واقرأ الموضع x من المركز والمجال على مقياس المجس، ثم سجّل الصف بقراءتي الأداتين الواقفتين.","Drag the Hall-probe carriage by hand along the axis ruler inside and outside the solenoid, read the position x from the centre and the field on the probe meter, then record the row with the two standing instrument readings.")+"</li>"
    +"<li>"+L81("كرر عند ثمانية مواضع مختلفة على الأقل بمدى 55 cm، بينها المركز ووجهَا الطرفين عند ±25 cm وموضع خارج الملف، فالصف المائل أو غير المستقر أو المكرر مستبعد وسببه مسمّى.","Repeat at at least eight different positions spanning 55 cm, among them the centre, both end faces at ±25 cm and a position outside the solenoid; a tilted, unsettled or repeated row is excluded with its cause named.")+"</li>"
    +"<li>"+L81("افتح لوحة الرسم والاستخراج: B/I ضد f(x) وخط من الأصل ميله μ₀n ونسبة وجه الطرف إلى المركز من صفوفك، بخطوات التعويض، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: B/I against f(x) with a line through the origin whose slope is mu0 n and the end-face to centre ratio from your rows, in substitution steps, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L81("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L81("تفسّر خريطة المجال المحوري: شبه ثابت عند المركز، ونحو النصف عند وجهي الطرفين، وهابط خارجهما.","Explain the axial field map: nearly constant at the centre, about half at the end faces, and falling away outside them.")+"</li>"
    +"<li>"+L81("ترسم خريطة المجال بمجس هول عند مواضع متباعدة داخل الملف وخارجه، وتتعرف أثر الميل وعدم الاستقرار.","Map the field with a Hall probe at well-spread positions inside and outside the solenoid, and recognise the effect of tilt and of unsettled current.")+"</li>"
    +"<li>"+L81("تبني رسم B/I ضد f(x) وتستخرج μ₀n من الميل ونسبة وجه الطرف إلى المركز من صفوفك.","Build the graph of B/I against f(x) and extract mu0 n from the slope and the end-face to centre ratio from your rows.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L81("مبدأ العمل","Principle of work")+"</h2><p>"
    +L81("مجال الملف اللولبي المحدود على محوره B(x) = μ₀nI·f(x) حيث f(x) العامل المحوري بطول معلن 50 cm ونصف قطر 4 cm: شبه ثابت عند المركز، ونحو النصف عند وجهي الطرفين x = ±25 cm، وهابط خارج الملف. رسم B/I ضد f(x) خط من الأصل ميله μ₀n، ونسبة وجه الطرف إلى المركز من صفوفك تقارن بالنظرية 0.505. المجس المائل يقيس مركبة المجال على اتجاهه فقط، والقياس قبل استقرار التيار يقرأ تيارًا ما زال يصعد، فصفوفهما مستبعدة بالاسم.",
    "The field of a finite solenoid on its axis is B(x) = mu0 n I f(x) with f(x) the axial factor at the stated length 50 cm and radius 4 cm: nearly constant at the centre, about half at the end faces x = ±25 cm, and falling away outside the solenoid. Plotting B/I against f(x) gives a line through the origin of slope mu0 n, and the end-face to centre ratio from your rows is compared with the theoretical 0.505. A tilted probe measures only the field component along itself, and measuring before the current settles reads a current still ramping, so their rows are excluded by name.")
    +'</p><div class="c99-formula" dir="ltr">B(x) = μ₀nI f(x),   f(±25 cm) ≈ 0.505 f(0)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred81]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred81"));};});
  syncGate();
}
function hide81(){
  ["exp81Method","exp81Objectives","exp81Principle","exp81Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted81(curN81())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is81()){
    var ok=!!PRED81;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp81LockNote");
    if(note)note.textContent=ok
      ?L81("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L81("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted81(curN81())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp81Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED81={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred81=PRED81;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred81=PRED81;}catch(e){}
  render81();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp81Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[81]:null;}catch(e){}
  if(rep){try{rep.pred81={i:PRED81.i,correct:PRED81.correct,choiceAr:PRED81.choiceAr,choiceEn:PRED81.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred81=PRED81;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===81&&lr.meta&&lr.result){
      meas=L81("نتيجتك المقاسة في الجلسة دي: استخرجت μ₀n يساوي "+lr.meta.mu0nExt+" mT/A ونسبة وجه طرف إلى مركز "+lr.meta.endRatio+" من "+lr.meta.runs+" صفوف محسوبة.","Your measured outcome in this session: you extracted mu0 n of "+lr.meta.mu0nExt+" mT/A and an end-face to centre ratio of "+lr.meta.endRatio+" from "+lr.meta.runs+" counted rows.");
    }
  }catch(e){}
  var verdict=PRED81.correct
    ?L81("والحكم على توقعك: اتفق مع القانون فعلًا. عند وجه الطرف يسهم نصف الملف فقط تقريبًا، فالمجال نحو نصف قيمة المركز، ونسبتك المقاسة من صفوفك قرب 0.505.",
      "Verdict on your prediction: it agrees with the law. At the end face only about half the solenoid contributes, so the field is about half the centre value, and your measured ratio from your rows is near 0.505.")
    :PRED81.i===1
    ?L81("والحكم على توقعك: الانتظام تقريب لوسط ملف طويل فقط. كلما اقتربت من الطرف قلّت اللفات المسهمة من جهتك، فعند الوجه المجال نحو نصف قيمة المركز لا قيمتها.",
      "Verdict on your prediction: uniformity is only an approximation for the middle of a long solenoid. As you approach the end, fewer turns contribute from your side, so at the face the field is about half the centre value, not the value itself.")
    :L81("والحكم على توقعك: الخطوط تخرج وتنتشر فعلًا، لكن المجال على المحور عند الوجه لا يختفي؛ نصف الملف ما زال يسهم، فالقيمة نحو نصف قيمة المركز وتهبط تدريجيًا خارجه.",
      "Verdict on your prediction: the lines do leave and spread, but the axial field at the face does not vanish; half the solenoid still contributes, so the value is about half the centre value and falls gradually outside.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp81Result";
  div.innerHTML="<b>"+L81("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED81.choiceEn:PRED81.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L81("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 81 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn81=btn.onclick;
    btn.onclick=function(){
      if(is81()&&!PRED81){flashPred();return;}
      var r=prevBtn81.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED81)LAB_SESSION.pred81=PRED81;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter81=enterLab;
    enterLab=function(){
      if(is81()&&!PRED81){try{render81();}catch(e){}flashPred();return;}
      return prevEnter81.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen81=openExp;
    openExp=function(n){
      var r=prevOpen81.apply(this,arguments);
      try{if(+n===81)render81();else hide81();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang81=applyLang;
    applyLang=function(l){
      var r=prevLang81.apply(this,arguments);
      try{if(is81())render81();else hide81();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp81=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp81.apply(this,arguments);
      try{if(exp&&exp.n===81&&PRED81)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is81())render81();}catch(e){}
})();
