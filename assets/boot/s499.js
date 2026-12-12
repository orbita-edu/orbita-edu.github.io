
"use strict";
/* =====================================================================
   Exp 96 ONLY (Lab System V2, fifth bench of the optics
   expansion 92-100, born converted): prep contract +
   prediction. Additive and confined to experiment 96: it
   restructures ONLY 95's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 95's own goal, instructions and theory
   entry, physics untouched), and locks 95's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED96=null;
var PRED_Q={
  ar:"عند بعد بؤري f تساوي 500 mm وطول موجي معلن 532 nm كان قطر أول حلقة مظلمة في نمط آيري 1.30 mm. قطر الفتحة الدائرية يساوي تقريبًا:",
  en:"At focal length f = 500 mm and stated wavelength 532 nm the first dark ring of the Airy pattern is 1.30 mm across. The diameter of the circular aperture is about:"};
var PRED_OPTS=[
  {ar:"0.50 mm تقريبًا، لأن قطر الفتحة يساوي 2.44λf على D أي 2.44 في 532e-6 في 500 على 1.30",en:"About 0.50 mm, because the aperture diameter is 2.44 lambda f over D, that is 2.44 times 532e-6 times 500 over 1.30"},
  {ar:"0.25 mm تقريبًا، لأن قطر الفتحة يساوي 1.22λf على D",en:"About 0.25 mm, because the aperture diameter is 1.22 lambda f over D"},
  {ar:"0.41 mm تقريبًا، لأن قطر الفتحة يساوي 2.00λf على D",en:"About 0.41 mm, because the aperture diameter is 2.00 lambda f over D"}];
function L96(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is96(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===96);}catch(e){return false;}}
function isConverted96(n){return [2,3,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,76,77,78,79,83,84,85,86,87,88,92,93,94,95,96,97,100,4,5,10,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN96(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c96-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c96-opt'+(PRED96&&PRED96.i===i?" sel":"")+'" data-pred96="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L96("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L96("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c96-locknote" id="exp96LockNote"></p>';
}
function render96(){
  if(!is96()){hide96();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp96Method"),obj=mkCard("exp96Objectives"),princ=mkCard("exp96Principle"),pred=mkCard("exp96Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L96("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L96("اختر فتحة من قائمة العينات في الدوك: فتحة أ أو ب أو ج، والطول الموجي المعلن لليزر 532 nm للجميع، وقطر كل فتحة مخفي حتى الاستخراج، وإكمال أي فتحة واحدة يكفي.","Choose an aperture from the dock sample popover: aperture A, B or C, with the stated laser wavelength 532 nm for all, the diameter of each aperture hidden until the extraction, and completing any one aperture is enough.")+"</li>"
    +"<li>"+L96("شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد حتى يظهر نمط آيري بحلقاته على وجه الشاشة، فبلا طاقة لا نمط والتسجيل مرفوض ويُسمّى سببه.","Switch the laser power on at the bench switches in the side menu or at the supply rocker in the scene until the Airy pattern with its rings stands on the screen face, for with no power there is no pattern and recording is refused with its cause named.")+"</li>"
    +"<li>"+L96("ركّب عدسة f تساوي 300 mm بلمسها على رف العدسات أو اسحب عربة الشاشة على السكة إلى محطتها، واسحب علامتي القياس بيدك حتى تقف كل واحدة على قلب أول حلقة مظلمة من جانبها، واقرأ المسطرة المكبرة لأقرب 0.02 mm، وسجّل قطر الحلقة.","Fit the f = 300 mm lens by tapping it on the lens rack or drag the screen carriage along the rail to its station, drag the two measuring markers by hand until each stands on the heart of the first dark ring on its own side, read the magnified ruler to the nearest 0.02 mm, and record the ring diameter.")+"</li>"
    +"<li>"+L96("ركّب العدسات الأطول واحدة واحدة حتى f تساوي 600 mm، وعند كل بعد بؤري أعد وضع العلامتين على جانبي أول حلقة مظلمة وسجّل قطرها، حتى أربعة أبعاد بؤرية محسوبة على الأقل منها الأطول.","Fit the longer lenses one by one up to f = 600 mm, and at each focal length stand the markers again on the two sides of the first dark ring and record its diameter, to at least four counted focal lengths including the longest.")+"</li>"
    +"<li>"+L96("افتح لوحة الرسم والاستخراج: نقاط قطر الحلقة D ضد البعد البؤري f مرسومة تلقائيًا من قياساتك، وخط مار بالأصل ميله 2.44λ على قطر الفتحة، وخطوات الميل والتعويض حتى قطر الفتحة بالمليمتر بأرقامك، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: the points of the ring diameter D against the focal length f are drawn automatically from your rows, the line through the origin has slope 2.44 lambda over the aperture diameter, and the slope and substitution steps lead to the aperture diameter in millimetres from your numbers, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L96("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L96("تفسّر نمط آيري بوصفه حيودًا من فتحة دائرية: مويجات هيجنز من كل نقطة في الفتحة تتداخل في المستوى البؤري، فتنطفئ أول حلقة مظلمة عند نصف قطر 1.22λf على قطر الفتحة.","Explain the Airy pattern as diffraction from a circular aperture: Huygens wavelets from every point of the aperture interfere in the focal plane, and the first dark ring is extinguished at radius 1.22 lambda f over the aperture diameter.")+"</li>"
    +"<li>"+L96("تقيس قطر أول حلقة مظلمة بعلامتين تسحبهما بيدك على وجه الشاشة عند أبعاد بؤرية معلومة، وتقرأ المسطرة المكبرة لأقرب 0.02 mm.","Measure the first dark ring diameter with two markers you drag by hand on the screen face at known focal lengths, reading the magnified ruler to the nearest 0.02 mm.")+"</li>"
    +"<li>"+L96("تبني رسم قطر الحلقة D ضد البعد البؤري f مارًا بالأصل، وتستخرج من ميله 2.44λ على قطر الفتحة قطرَ الفتحة الدائرية بالمليمتر.","Build the graph of the ring diameter D against the focal length f through the origin, and extract from its slope, 2.44 lambda over the aperture diameter, the diameter of the circular aperture in millimetres.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L96("مبدأ العمل","Principle of work")+"</h2><p>"
    +L96("الفتحة الدائرية تنشر نقطة الضوء قرص آيري تحيط به حلقات، لأن مويجات هيجنز الخارجة من كل نقطة فيها تتداخل في المستوى البؤري للعدسة: تتفق عند المركز فيشتد الضوء، وتلغي بعضها عند نصف قطر 1.22λf على قطر الفتحة فتولد أول حلقة مظلمة قطرها D يساوي 2.44λf على d. فرسم D ضد f خط مار بالأصل ميله 2.44λ على d، ومنه قطر الفتحة.",
    "The circular aperture spreads a point of light into an Airy disc ringed by circles, because the Huygens wavelets leaving every point of it interfere in the focal plane of the lens: they agree at the centre and the light is strongest, and they cancel at radius 1.22 lambda f over the aperture diameter, where the first dark ring is born, of diameter D equal to 2.44 lambda f over d. The graph of D against f is therefore a line through the origin whose slope is 2.44 lambda over d, and from it comes the aperture diameter.")
    +'</p><div class="c96-formula" dir="ltr">D = 2.44&lambda;f/d &nbsp;&nbsp; , &nbsp;&nbsp; slope = 2.44&lambda;/d &nbsp;&nbsp; , &nbsp;&nbsp; d = 2.44&lambda;/slope</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred96]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred96"));};});
  syncGate();
}
function hide96(){
  ["exp96Method","exp96Objectives","exp96Principle","exp96Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted96(curN96())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c96-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is96()){
    var ok=!!PRED96;
    btn.disabled=!ok;btn.classList.toggle("c96-locked",!ok);
    var note=document.getElementById("exp96LockNote");
    if(note)note.textContent=ok
      ?L96("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L96("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted96(curN96())){btn.disabled=false;btn.classList.remove("c96-locked");}
}
function flashPred(){
  var p=document.getElementById("exp96Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c96-flash");void p.offsetWidth;p.classList.add("c96-flash");
}
function choosePred(i){
  PRED96={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred96=PRED96;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred96=PRED96;}catch(e){}
  render96();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp96Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[96]:null;}catch(e){}
  if(rep){try{rep.pred96={i:PRED96.i,correct:PRED96.correct,choiceAr:PRED96.choiceAr,choiceEn:PRED96.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred96=PRED96;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===96&&lr.meta&&lr.result){
      meas=L96("نتيجتك المقاسة في الجلسة دي: لفتحتك جاء ميل خطك "+lr.meta.slope+" mm لكل mm من "+lr.meta.runs+" أبعاد بؤرية محسوبة، واستخرجت قطر فتحة "+lr.meta.dExt+" mm.",
        "Your measured outcome in this session: for your aperture your line's slope came out as "+lr.meta.slope+" mm per mm from "+lr.meta.runs+" counted focal lengths, and you extracted an aperture diameter of "+lr.meta.dExt+" mm.");
    }
  }catch(e){}
  var verdict=PRED96.correct
    ?L96("والحكم على توقعك: اتفق مع القانون فعلًا. قطر الفتحة يساوي 2.44λf على D أي 2.44 في 532e-6 في 500 على 1.30 فيساوي نحو 0.50 mm.",
      "Verdict on your prediction: it agrees with the law. The aperture diameter is 2.44 lambda f over D, that is 2.44 times 532e-6 times 500 over 1.30, about 0.50 mm.")
    :PRED96.i===1
    ?L96("والحكم على توقعك: أدخلت نصف قطر الحلقة مكان قطرها. العامل 1.22 لنصف القطر، وقطر الحلقة ضعف نصف قطرها فعامله 2.44، وقطر الفتحة يساوي 2.44λf على D فيساوي نحو 0.50 mm لا نصفها.",
      "Verdict on your prediction: you entered the ring radius in place of its diameter. The factor 1.22 belongs to the radius, and the ring diameter is twice its radius so its factor is 2.44, and the aperture diameter is 2.44 lambda f over D, about 0.50 mm and not half of it.")
    :L96("والحكم على توقعك: استعملت عامل الشق الواحد 2.00 مكان عامل الفتحة الدائرية 2.44. الفتحة الدائرية توزع الضوء في بعدين فعاملها أكبر، وقطر الفتحة يساوي 2.44λf على D فيساوي نحو 0.50 mm لا 0.41 mm.",
      "Verdict on your prediction: you used the single-slit factor 2.00 in place of the circular aperture factor 2.44. The circular aperture spreads the light in two dimensions so its factor is larger, and the aperture diameter is 2.44 lambda f over D, about 0.50 mm and not 0.41 mm.");
  var div=document.createElement("div");
  div.className="c96-result";div.id="exp96Result";
  div.innerHTML="<b>"+L96("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED96.choiceEn:PRED96.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L96("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 96 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn96=btn.onclick;
    btn.onclick=function(){
      if(is96()&&!PRED96){flashPred();return;}
      var r=prevBtn96.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED96)LAB_SESSION.pred96=PRED96;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter96=enterLab;
    enterLab=function(){
      if(is96()&&!PRED96){try{render96();}catch(e){}flashPred();return;}
      return prevEnter96.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen96=openExp;
    openExp=function(n){
      var r=prevOpen96.apply(this,arguments);
      try{if(+n===96)render96();else hide96();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang96=applyLang;
    applyLang=function(l){
      var r=prevLang96.apply(this,arguments);
      try{if(is96())render96();else hide96();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp96=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp96.apply(this,arguments);
      try{if(exp&&exp.n===96&&PRED96)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is96())render96();}catch(e){}
})();
