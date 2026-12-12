
"use strict";
/* =====================================================================
   Exp 13 ONLY (Magnetism Batch 1, converted to the optics
   standard): prep contract +
   prediction. Additive and confined to experiment 13: it
   restructures ONLY 13's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 13's own goal, instructions and theory
   entry, physics untouched), and locks 13's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED13=null;
var PRED_Q={
  ar:"سلك مستقيم يمر فيه تيار وبوصلة بجانبه على بعد ثابت. ضاعفت التيار مرتين. زاوية انحراف الإبرة:",
  en:"A straight wire carries a current with a compass beside it at a fixed distance. You double the current. The needle deflection angle:"};
var PRED_OPTS=[
  {ar:"لا تتضاعف الزاوية، بل يتضاعف ظلّها، لأن tan θ يتناسب مع التيار",en:"The angle does not double; its tangent doubles, because tan θ is proportional to the current"},
  {ar:"تتضاعف الزاوية نفسها تمامًا لأن المجال تضاعف",en:"The angle itself exactly doubles because the field doubled"},
  {ar:"تبقى كما هي لأن مجال الأرض لم يتغير",en:"It stays the same because the Earth's field did not change"}];
function L13(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is13(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===13);}catch(e){return false;}}
function isConverted13(n){return [2,3,4,5,10,11,12,13,14,15,16,17,18,19,20,21,22,23,26,27,28,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,71,72,73,74,75,76,77,78,79,83,84,85,86,87,88,91,92,93,94,95,96,97,98,99,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN13(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED13&&PRED13.i===i?" sel":"")+'" data-pred13="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L13("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L13("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp13LockNote"></p>';
}
function render13(){
  if(!is13()){hide13();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp13Method"),obj=mkCard("exp13Objectives"),princ=mkCard("exp13Principle"),pred=mkCard("exp13Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L13("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L13("بدّل أبعاد البوصلة من قائمة العينات في الدوك: 1.0 و1.5 و2.0 cm، وصفوف كل بعد محفوظة كما تركتها، وإكمال أي بعد واحد يكفي.","Switch compass distances from the dock sample popover: 1.0, 1.5 and 2.0 cm, with every distance keeping its own preserved rows exactly as you left them, and completing any one distance is enough.")+"</li>"
    +"<li>"+L13("شغّل المصدر بمفتاحه واسحب ممسحة الريوستات بيدك بين مواضعها الثمانية من 0.4 إلى 3.2 A، أو اختر التيار من القائمة الجانبية.","Switch the supply on with its rocker and drag the rheostat wiper by hand between its eight detents from 0.4 to 3.2 A, or choose the current from the side menu.")+"</li>"
    +"<li>"+L13("اقرأ التيار على الأميتر وانحراف الإبرة على منقلة البوصلة لأقرب درجة، ثم سجّل الصف بقراءتي الأداتين الواقفتين.","Read the current on the ammeter and the needle deflection on the compass protractor to the nearest degree, then record the row with the two standing instrument readings.")+"</li>"
    +"<li>"+L13("اقلب جسر عكس التيار بلمسه وسجّل صفًا عكسيًا واحدًا على الأقل، فعكس التيار يلغي أي خطأ صفري في استقامة الإبرة.","Flip the reversing bridge by tapping it and record at least one reversed row, for reversing the current cancels any zero error in the needle's alignment.")+"</li>"
    +"<li>"+L13("كرر عند تيارات مختلفة حتى ستة تيارات محسوبة على الأقل بمدى 2.0 A، وتكرار التيار والاتجاه نفسهما مستبعد وسببه مسمّى.","Repeat at different currents to at least six counted currents spanning 2.0 A; repeating the same current and direction is excluded with its cause named.")+"</li>"
    +"<li>"+L13("افتح لوحة الرسم والاستخراج: tan θ مقابل I وخط من الأصل ميله يعطي Bh بخطوات التعويض، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: tan θ against I with a line through the origin whose slope gives Bh in substitution steps, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L13("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L13("تفسّر مجال السلك المستقيم: دوائر حول السلك شدتها μ₀I/(2πr) واتجاهها بقاعدة اليد اليمنى.","Explain the field of a straight wire: circles around the wire of strength μ₀I/(2πr), directed by the right-hand rule.")+"</li>"
    +"<li>"+L13("تقيس انحراف بوصلة عند تيارات متباعدة واتجاهين، وتقرأ التيار والزاوية من أداتين حقيقيتين.","Measure a compass deflection at well-spread currents in both directions, reading the current and angle from two real instruments.")+"</li>"
    +"<li>"+L13("تبني رسم tan θ ضد I وتستخرج المركبة الأفقية لمجال الأرض Bh من الميل والبعد المعلن.","Build the graph of tan θ against I and extract the horizontal component of the Earth's field Bh from the slope and the stated distance.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L13("مبدأ العمل","Principle of work")+"</h2><p>"
    +L13("يحيط بالسلك المستقيم الطويل مجال مغناطيسي على هيئة دوائر متحدة المركز حوله، شدته على بعد r تساوي μ₀I/(2πr). تقف البوصلة حيث يكون مجال السلك أفقيًا وعموديًا على المركبة الأفقية لمجال الأرض Bh، فتستقر الإبرة على محصلة مجالين متعامدين ويكون ظل انحرافها نسبة المجالين: tan θ = μ₀I/(2πr·Bh). عند بعد ثابت يتناسب tan θ مع التيار، فرسمه ضد I خط من الأصل ميله يحمل Bh.",
    "A long straight wire is surrounded by a magnetic field in concentric circles around it, of strength μ₀I/(2πr) at distance r. The compass stands where the wire's field is horizontal and perpendicular to the horizontal component of the Earth's field Bh, so the needle settles along the resultant of two perpendicular fields and the tangent of its deflection is the ratio of the fields: tan θ = μ₀I/(2πr·Bh). At a fixed distance tan θ is proportional to the current, so plotting it against I gives a line through the origin whose slope carries Bh.")
    +'</p><div class="c99-formula" dir="ltr">tan θ = μ₀I / (2π r · Bh)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred13]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred13"));};});
  syncGate();
}
function hide13(){
  ["exp13Method","exp13Objectives","exp13Principle","exp13Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted13(curN13())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is13()){
    var ok=!!PRED13;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp13LockNote");
    if(note)note.textContent=ok
      ?L13("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L13("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted13(curN13())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp13Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED13={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred13=PRED13;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred13=PRED13;}catch(e){}
  render13();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp13Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[13]:null;}catch(e){}
  if(rep){try{rep.pred13={i:PRED13.i,correct:PRED13.correct,choiceAr:PRED13.choiceAr,choiceEn:PRED13.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred13=PRED13;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===13&&lr.meta&&lr.result){
      meas=L13("نتيجتك المقاسة في الجلسة دي: استخرجت Bh يساوي "+lr.meta.bhExt+" µT من "+lr.meta.runs+" صفوف محسوبة.","Your measured outcome in this session: you extracted Bh of "+lr.meta.bhExt+" µT from "+lr.meta.runs+" counted rows.");
    }
  }catch(e){}
  var verdict=PRED13.correct
    ?L13("والحكم على توقعك: اتفق مع القانون فعلًا. الإبرة تقرأ محصلة مجالين متعامدين، فظل الانحراف هو نسبة مجال السلك إلى مركبة الأرض، وهو ما يتناسب مع التيار لا الزاوية نفسها.",
      "Verdict on your prediction: it agrees with the law. The needle reads the resultant of two perpendicular fields, so the tangent of the deflection is the ratio of the wire's field to the Earth's component, and that is what is proportional to the current, not the angle itself.")
    :PRED13.i===1
    ?L13("والحكم على توقعك: المجال تضاعف فعلًا، لكن الزاوية لا تتبعه خطيًا؛ ظلّها هو الذي يتضاعف، ولهذا نرسم tan θ ضد I لا θ نفسها.",
      "Verdict on your prediction: the field did double, but the angle does not follow it linearly; its tangent doubles, which is why we plot tan θ against I and not θ itself.")
    :L13("والحكم على توقعك: مجال الأرض ثابت فعلًا، لكن مجال السلك تضاعف فتغيرت المحصلة وانحرفت الإبرة أكثر، وظل انحرافها تضاعف.",
      "Verdict on your prediction: the Earth's field is indeed fixed, but the wire's field doubled, so the resultant changed and the needle deflected further, with the tangent of its deflection doubling.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp13Result";
  div.innerHTML="<b>"+L13("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED13.choiceEn:PRED13.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L13("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 13 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn13=btn.onclick;
    btn.onclick=function(){
      if(is13()&&!PRED13){flashPred();return;}
      var r=prevBtn13.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED13)LAB_SESSION.pred13=PRED13;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter13=enterLab;
    enterLab=function(){
      if(is13()&&!PRED13){try{render13();}catch(e){}flashPred();return;}
      return prevEnter13.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen13=openExp;
    openExp=function(n){
      var r=prevOpen13.apply(this,arguments);
      try{if(+n===13)render13();else hide13();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang13=applyLang;
    applyLang=function(l){
      var r=prevLang13.apply(this,arguments);
      try{if(is13())render13();else hide13();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp13=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp13.apply(this,arguments);
      try{if(exp&&exp.n===13&&PRED13)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is13())render13();}catch(e){}
})();
