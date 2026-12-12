
"use strict";
/* =====================================================================
   Exp 98 ONLY (Lab System V2, sixth bench of the optics
   expansion 92-100, born converted): prep contract +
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
var PRED98=null;
var PRED_Q={
  ar:"عرض الهدبة 0.53 mm عند مسافة شاشة L تساوي 1000 mm وارتفاع المصدر h يساوي 0.50 mm. الطول الموجي للضوء يساوي تقريبًا:",
  en:"The fringe width is 0.53 mm at screen distance L = 1000 mm and the source height h = 0.50 mm. The wavelength of the light is about:"};
var PRED_OPTS=[
  {ar:"530 nm تقريبًا، لأن الطول الموجي يساوي β في 2h على L أي 0.53 في 1.00 على 1000",en:"About 530 nm, because the wavelength is beta times 2h over L, that is 0.53 times 1.00 over 1000"},
  {ar:"265 nm تقريبًا، لأن الطول الموجي يساوي β في h على L",en:"About 265 nm, because the wavelength is beta times h over L"},
  {ar:"1060 nm تقريبًا، لأن الطول الموجي يساوي β في 4h على L",en:"About 1060 nm, because the wavelength is beta times 4h over L"}];
function L98(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is98(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===98);}catch(e){return false;}}
function isConverted98(n){return [2,3,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,76,77,78,79,83,84,85,86,87,88,92,93,94,95,96,98,97,100,4,5,10,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN98(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c98-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c98-opt'+(PRED98&&PRED98.i===i?" sel":"")+'" data-pred98="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L98("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L98("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c98-locknote" id="exp98LockNote"></p>';
}
function render98(){
  if(!is98()){hide98();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp98Method"),obj=mkCard("exp98Objectives"),princ=mkCard("exp98Principle"),pred=mkCard("exp98Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L98("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L98("اختر بطاقة ارتفاع من قائمة العينات في الدوك: بطاقة أ أو ب أو ج، ارتفاعها الاسمي 0.40 أو 0.50 أو 0.70 mm والطول الموجي المعلن على لوحة الليزر 532 nm للجميع، وارتفاع كل بطاقة الحقيقي مخفي حتى الاستخراج، وإكمال أي بطاقة واحدة يكفي.","Choose a height card from the dock sample popover: card A, B or C, of nominal height 0.40, 0.50 or 0.70 mm, with the stated wavelength 532 nm on the laser plate for all, the true height of each card hidden until the extraction, and completing any one card is enough.")+"</li>"
    +"<li>"+L98("شغّل طاقة الليزر الأخضر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح الليزر في المشهد حتى تظهر الهدب الأفقية على وجه الشاشة مظلمة عند خط التلامس، فبلا طاقة لا هدب والتسجيل مرفوض ويُسمّى سببه، وسجّل حكمك على هدبة التلامس من القائمة الجانبية.","Switch the green laser power on at the bench switches in the side menu or at the laser switch in the scene until the horizontal fringes stand on the screen face, dark at the contact line, for with no power there are no fringes and recording is refused with its cause named, and record your verdict on the contact fringe from the side menu.")+"</li>"
    +"<li>"+L98("اسحب عربة الشاشة على السكة إلى محطة L تساوي 600 mm أو اخترها من القائمة الجانبية، واسحب علامتي القياس بيدك حتى تقف كل واحدة على قلب هدبة مضيئة وبينهما عشرون هدبة بالضبط، واقرأ المسطرة المكبرة لأقرب 0.05 mm، وسجّل عرض العشرين هدبة.","Drag the screen carriage along the rail to the L = 600 mm station or choose it in the side menu, drag the two measuring markers by hand until each stands on the heart of a bright fringe with exactly twenty fringes between them, read the magnified ruler to the nearest 0.05 mm, and record the width of twenty fringes.")+"</li>"
    +"<li>"+L98("اسحب الشاشة إلى المسافات الأكبر واحدة واحدة حتى L تساوي 1100 mm، وعند كل مسافة أعد وضع العلامتين عبر عشرين هدبة مضيئة وسجّل، حتى أربع مسافات محسوبة على الأقل منها الأطول.","Drag the screen to the longer distances one by one up to L = 1100 mm, and at each distance stand the markers again across twenty bright fringes and record, to at least four counted distances including the longest.")+"</li>"
    +"<li>"+L98("مرحلة الارتفاع: ارفع مقياس الارتفاع من القائمة الجانبية واسحب فكه بيدك حتى يقف على خط المصدر فوق سطح المرآة الأمامي واقرأ الفيرنيه لأقرب 0.01 mm وسجّل، ثم أعد إجلاسه وسجّل من جديد حتى ثلاث قراءات محسوبة ومتوسطها هو h، فقراءة واحدة تخاطر بنحو 2.5 بالمئة.","The height stage: raise the height gauge from the side menu, drag its jaw by hand until it stands on the source line above the front surface of the mirror, read the vernier to the nearest 0.01 mm and record, then re-seat it and record again, to three counted readings whose mean is h, for a single reading risks about 2.5 percent.")+"</li>"
    +"<li>"+L98("افتح لوحة الرسم والاستخراج: نقاط عرض الهدبة β ضد المسافة L مرسومة تلقائيًا من قياساتك، وخط مار بالأصل ميله λ على 2h، وh بمتوسط قراءاتك الثلاث، وخطوات الميل والتعويض حتى الطول الموجي بالنانومتر بأرقامك، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: the points of the fringe width beta against the distance L are drawn automatically from your rows, the line through the origin has slope lambda over 2h, h comes from the mean of your three readings, and the slope and substitution steps lead to the wavelength in nanometres from your numbers, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L98("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L98("تفسّر هدب مرآة لويد بوصفها تقسيمًا لجبهة الموجة: المصدر وصورته الافتراضية مصدران متماسكان على بعد 2h، وعرض الهدبة β يساوي λL على 2h، والهدبة الصفرية مظلمة لانقلاب الطور عند الانعكاس.","Explain the Lloyd mirror fringes as division of wavefront: the source and its virtual image are two coherent sources 2h apart, the fringe width beta equals lambda L over 2h, and the zero-order fringe is dark for the phase flip on reflection.")+"</li>"
    +"<li>"+L98("تقيس عرض عشرين هدبة بعلامتين تسحبهما بيدك على وجه الشاشة عند مسافات معلومة، وتقرأ المسطرة المكبرة لأقرب 0.05 mm.","Measure the width of twenty fringes with two markers you drag by hand on the screen face at known distances, reading the magnified ruler to the nearest 0.05 mm.")+"</li>"
    +"<li>"+L98("تقرأ ارتفاع المصدر h ثلاث مرات بفك مقياس الارتفاع وتأخذ متوسطها، وتبني رسم β ضد L مارًا بالأصل وتستخرج من ميله في 2h الطول الموجي بالنانومتر.","Read the source height h three times with the height gauge jaw and average them, and build the graph of beta against L through the origin and extract the wavelength in nanometres from its slope times 2h.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L98("مبدأ العمل","Principle of work")+"</h2><p>"
    +L98("مرآة لويد تصنع من مصدر واحد مصدرين متماسكين: شق على ارتفاع h فوق سطح أمامي مستوٍ، فالحزمة المباشرة والمنعكسة بزاوية رعي تتراكبان كأنهما من مصدر حقيقي وصورته الافتراضية على بعد 2h، فيتداخلان ويصنعان هدبًا أفقية عرض الواحدة β يساوي λL على 2h مظلمة عند خط التلامس لانقلاب الطور عند الانعكاس. فرسم β ضد L خط مار بالأصل ميله λ على 2h. وh نفسه يُقرأ ثلاث مرات بفك مقياس الارتفاع ويؤخذ متوسطها، فالطول الموجي هو الميل في 2h.",
    "Lloyd's mirror makes two coherent sources from one source: a slit at height h above a flat front surface, so the direct beam and the beam reflected at grazing incidence overlap as if from a real source and its virtual image 2h apart, interfering to make horizontal fringes of width beta equal to lambda L over 2h, dark at the contact line for the phase flip on reflection. The graph of beta against L is therefore a line through the origin whose slope is lambda over 2h. And h itself is read three times with the height gauge jaw and averaged, so the wavelength is the slope times 2h.")
    +'</p><div class="c98-formula" dir="ltr">&beta; = &lambda;L/(2h) &nbsp;&nbsp; , &nbsp;&nbsp; slope = &lambda;/(2h) &nbsp;&nbsp; , &nbsp;&nbsp; h = (h1+h2+h3)/3 &nbsp;&nbsp; , &nbsp;&nbsp; &lambda; = slope &times; 2h</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred98]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred98"));};});
  syncGate();
}
function hide98(){
  ["exp98Method","exp98Objectives","exp98Principle","exp98Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted98(curN98())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c98-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is98()){
    var ok=!!PRED98;
    btn.disabled=!ok;btn.classList.toggle("c98-locked",!ok);
    var note=document.getElementById("exp98LockNote");
    if(note)note.textContent=ok
      ?L98("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L98("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted98(curN98())){btn.disabled=false;btn.classList.remove("c98-locked");}
}
function flashPred(){
  var p=document.getElementById("exp98Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c98-flash");void p.offsetWidth;p.classList.add("c98-flash");
}
function choosePred(i){
  PRED98={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred98=PRED98;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred98=PRED98;}catch(e){}
  render98();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp98Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[98]:null;}catch(e){}
  if(rep){try{rep.pred98={i:PRED98.i,correct:PRED98.correct,choiceAr:PRED98.choiceAr,choiceEn:PRED98.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred98=PRED98;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===98&&lr.meta&&lr.result){
      meas=L98("نتيجتك المقاسة في الجلسة دي: لبطاقتك جاء ميل خطك "+lr.meta.slope+" mm لكل mm من "+lr.meta.runs+" مسافات محسوبة، ومتوسط ارتفاع مصدرك من ثلاث قراءات "+lr.meta.hMean+" mm، واستخرجت طولًا موجيًا "+lr.meta.lamExt+" nm.",
        "Your measured outcome in this session: for your card your line's slope came out as "+lr.meta.slope+" mm per mm from "+lr.meta.runs+" counted distances, your mean source height from three readings was "+lr.meta.hMean+" mm, and you extracted a wavelength of "+lr.meta.lamExt+" nm.");
    }
  }catch(e){}
  var verdict=PRED98.correct
    ?L98("والحكم على توقعك: اتفق مع القانون فعلًا. الطول الموجي يساوي β في 2h على L أي 0.53 في 1.00 على 1000 فيساوي 5.30e-4 mm أي نحو 530 nm.",
      "Verdict on your prediction: it agrees with the law. The wavelength is beta times 2h over L, that is 0.53 times 1.00 over 1000, equal to 5.30e-4 mm, about 530 nm.")
    :PRED98.i===1
    ?L98("والحكم على توقعك: نصّفت النتيجة بنسيان عامل الاثنين. المصدران الحقيقي والافتراضي على بعد 2h لا h، فالطول الموجي يساوي β في 2h على L فيساوي نحو 530 nm لا نصفها.",
      "Verdict on your prediction: you halved the result by forgetting the factor of two. The real and virtual sources stand 2h apart, not h, so the wavelength is beta times 2h over L, giving about 530 nm and not half of it.")
    :L98("والحكم على توقعك: ضاعفت النتيجة بلا سبب. عامل الاثنين واحد فقط في القانون β تساوي λL على 2h، فالطول الموجي يساوي β في 2h على L فيساوي نحو 530 nm لا ضعفها.",
      "Verdict on your prediction: you doubled the result without cause. There is only one factor of two in the law beta equals lambda L over 2h, so the wavelength is beta times 2h over L, about 530 nm and not double it.");
  var div=document.createElement("div");
  div.className="c98-result";div.id="exp98Result";
  div.innerHTML="<b>"+L98("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED98.choiceEn:PRED98.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L98("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 98 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn98=btn.onclick;
    btn.onclick=function(){
      if(is98()&&!PRED98){flashPred();return;}
      var r=prevBtn98.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED98)LAB_SESSION.pred98=PRED98;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter98=enterLab;
    enterLab=function(){
      if(is98()&&!PRED98){try{render98();}catch(e){}flashPred();return;}
      return prevEnter98.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen98=openExp;
    openExp=function(n){
      var r=prevOpen98.apply(this,arguments);
      try{if(+n===98)render98();else hide98();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang98=applyLang;
    applyLang=function(l){
      var r=prevLang98.apply(this,arguments);
      try{if(is98())render98();else hide98();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp98=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp98.apply(this,arguments);
      try{if(exp&&exp.n===98&&PRED98)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is98())render98();}catch(e){}
})();
