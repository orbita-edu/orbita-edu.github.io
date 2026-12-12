
"use strict";
/* =====================================================================
   Exp 97 ONLY (Lab System V2, sixth bench of the optics
   expansion 92-100, born converted): prep contract +
   prediction. Additive and confined to experiment 97: it
   restructures ONLY 97's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 97's own goal, instructions and theory
   entry, physics untouched), and locks 97's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED97=null;
var PRED_Q={
  ar:"عرض الهدبة 1.18 mm عند مسافة شاشة L تساوي 1000 mm وتباعد المصدرين الافتراضيين d يساوي 0.50 mm. الطول الموجي للضوء يساوي تقريبًا:",
  en:"The fringe width is 1.18 mm at screen distance L = 1000 mm and the virtual source separation d = 0.50 mm. The wavelength of the light is about:"};
var PRED_OPTS=[
  {ar:"590 nm تقريبًا، لأن الطول الموجي يساوي β في d على L أي 1.18 في 0.50 على 1000",en:"About 590 nm, because the wavelength is beta times d over L, that is 1.18 times 0.50 over 1000"},
  {ar:"295 nm تقريبًا، لأن الطول الموجي يساوي β في d على ضعف L",en:"About 295 nm, because the wavelength is beta times d over twice L"},
  {ar:"1180 nm تقريبًا، لأن الطول الموجي يساوي ضعف β في d على L",en:"About 1180 nm, because the wavelength is twice beta times d over L"}];
function L97(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is97(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===97);}catch(e){return false;}}
function isConverted97(n){return [2,3,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,76,77,78,79,83,84,85,86,87,88,92,93,94,95,96,97,100,4,5,10,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN97(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c97-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c97-opt'+(PRED97&&PRED97.i===i?" sel":"")+'" data-pred97="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L97("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L97("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c97-locknote" id="exp97LockNote"></p>';
}
function render97(){
  if(!is97()){hide97();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp97Method"),obj=mkCard("exp97Objectives"),princ=mkCard("exp97Principle"),pred=mkCard("exp97Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L97("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L97("اختر منشورًا من قائمة العينات في الدوك: منشور أ أو ب أو ج، والطول الموجي المعلن على لوحة المصباح 589 nm للجميع، وتباعد مصدري كل منشور مخفي حتى الاستخراج، وإكمال أي منشور واحد يكفي.","Choose a biprism from the dock sample popover: biprism A, B or C, with the stated wavelength 589 nm on the lamp plate for all, the source separation of each biprism hidden until the extraction, and completing any one biprism is enough.")+"</li>"
    +"<li>"+L97("شغّل طاقة مصباح الصوديوم من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح في المشهد حتى تظهر هدب التداخل على وجه الشاشة، فبلا طاقة لا هدب والتسجيل مرفوض ويُسمّى سببه.","Switch the sodium lamp power on at the bench switches in the side menu or at the lamp switch in the scene until the interference fringes stand on the screen face, for with no power there are no fringes and recording is refused with its cause named.")+"</li>"
    +"<li>"+L97("اسحب عربة الشاشة على السكة إلى محطة L تساوي 600 mm أو اخترها من القائمة الجانبية، واسحب علامتي القياس بيدك حتى تقف كل واحدة على قلب هدبة مضيئة وبينهما عشر هدب بالضبط، واقرأ المسطرة المكبرة لأقرب 0.05 mm، وسجّل عرض العشر هدب.","Drag the screen carriage along the rail to the L = 600 mm station or choose it in the side menu, drag the two measuring markers by hand until each stands on the heart of a bright fringe with exactly ten fringes between them, read the magnified ruler to the nearest 0.05 mm, and record the width of ten fringes.")+"</li>"
    +"<li>"+L97("اسحب الشاشة إلى المسافات الأكبر واحدة واحدة حتى L تساوي 1100 mm، وعند كل مسافة أعد وضع العلامتين عبر عشر هدب مضيئة وسجّل، حتى أربع مسافات محسوبة على الأقل منها الأطول.","Drag the screen to the longer distances one by one up to L = 1100 mm, and at each distance stand the markers again across ten bright fringes and record, to at least four counted distances including the longest.")+"</li>"
    +"<li>"+L97("مرحلة العدسة: الشاشة عند L تساوي 1000 mm، أدخل عدسة الإزاحة من القائمة الجانبية واسحب عربتها بيدك حتى تحتد صورتا الشق عند موضعها الحاد الأول وقِس تباعدهما d1 بالعلامتين وسجّل، ثم عند موضعها الحاد الثاني وقِس d2.","The lens stage: with the screen at L = 1000 mm, insert the displacement lens from the side menu, drag its carriage by hand until the two slit images sharpen at its first sharp position, measure their separation d1 with the markers and record, then at its second sharp position measure d2.")+"</li>"
    +"<li>"+L97("افتح لوحة الرسم والاستخراج: نقاط عرض الهدبة β ضد المسافة L مرسومة تلقائيًا من قياساتك، وخط مار بالأصل ميله λ على d، وd بالوسط الهندسي لجذر d1 في d2، وخطوات الميل والتعويض حتى الطول الموجي بالنانومتر بأرقامك، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: the points of the fringe width beta against the distance L are drawn automatically from your rows, the line through the origin has slope lambda over d, d comes from the geometric mean, the square root of d1 times d2, and the slope and substitution steps lead to the wavelength in nanometres from your numbers, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L97("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L97("تفسّر هدب المنشور الثنائي بوصفها تقسيمًا لجبهة الموجة: نصفا المنشور يصنعان مصدرين افتراضيين متماسكين تباعدهما d، وعرض الهدبة β يساوي λL على d.","Explain the biprism fringes as division of wavefront: the two halves of the biprism make two coherent virtual sources separated by d, and the fringe width beta equals lambda L over d.")+"</li>"
    +"<li>"+L97("تقيس عرض عشر هدب بعلامتين تسحبهما بيدك على وجه الشاشة عند مسافات معلومة، وتقرأ المسطرة المكبرة لأقرب 0.05 mm.","Measure the width of ten fringes with two markers you drag by hand on the screen face at known distances, reading the magnified ruler to the nearest 0.05 mm.")+"</li>"
    +"<li>"+L97("تقيس تباعد المصدرين الافتراضيين بطريقة إزاحة العدسة: موضعان حادان وتباعدا صورتين ووسط هندسي، وتبني رسم β ضد L مارًا بالأصل وتستخرج من ميله الطول الموجي بالنانومتر.","Measure the virtual source separation by the displacement lens method: two sharp positions, two image separations and a geometric mean, and build the graph of beta against L through the origin and extract the wavelength in nanometres from its slope.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L97("مبدأ العمل","Principle of work")+"</h2><p>"
    +L97("المنشور الثنائي يقسم جبهة الموجة الخارجة من الشق نصفين ينكسران في اتجاهين فيتراكبان على الشاشة كأنهما من مصدرين افتراضيين متماسكين تباعدهما d، فيتداخلان ويصنعان هدبًا عرض الواحدة β يساوي λL على d. فرسم β ضد L خط مار بالأصل ميله λ على d. وd نفسه يُقاس بعدسة محدبة تصوّر المصدرين الافتراضيين عند موضعين حادين تباعدا صورتيهما d1 وd2 وسطهما الهندسي جذر حاصل ضربهما هو d، فالطول الموجي هو الميل في d.",
    "The biprism divides the wavefront leaving the slit into two halves that refract in two directions and overlap on the screen as if from two coherent virtual sources separated by d, interfering to make fringes of width beta equal to lambda L over d. The graph of beta against L is therefore a line through the origin whose slope is lambda over d. And d itself is measured with a convex lens that images the virtual sources at two sharp positions whose image separations d1 and d2 have geometric mean, the square root of their product, equal to d, so the wavelength is the slope times d.")
    +'</p><div class="c97-formula" dir="ltr">&beta; = &lambda;L/d &nbsp;&nbsp; , &nbsp;&nbsp; slope = &lambda;/d &nbsp;&nbsp; , &nbsp;&nbsp; d = &radic;(d1&middot;d2) &nbsp;&nbsp; , &nbsp;&nbsp; &lambda; = slope &times; d</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred97]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred97"));};});
  syncGate();
}
function hide97(){
  ["exp97Method","exp97Objectives","exp97Principle","exp97Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted97(curN97())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c97-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is97()){
    var ok=!!PRED97;
    btn.disabled=!ok;btn.classList.toggle("c97-locked",!ok);
    var note=document.getElementById("exp97LockNote");
    if(note)note.textContent=ok
      ?L97("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L97("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted97(curN97())){btn.disabled=false;btn.classList.remove("c97-locked");}
}
function flashPred(){
  var p=document.getElementById("exp97Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c97-flash");void p.offsetWidth;p.classList.add("c97-flash");
}
function choosePred(i){
  PRED97={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred97=PRED97;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred97=PRED97;}catch(e){}
  render97();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp97Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[97]:null;}catch(e){}
  if(rep){try{rep.pred97={i:PRED97.i,correct:PRED97.correct,choiceAr:PRED97.choiceAr,choiceEn:PRED97.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred97=PRED97;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===97&&lr.meta&&lr.result){
      meas=L97("نتيجتك المقاسة في الجلسة دي: لمنشورك جاء ميل خطك "+lr.meta.slope+" mm لكل mm من "+lr.meta.runs+" مسافات محسوبة، وتباعد مصدريك بالوسط الهندسي "+lr.meta.dExt+" mm، واستخرجت طولًا موجيًا "+lr.meta.lamExt+" nm.",
        "Your measured outcome in this session: for your biprism your line's slope came out as "+lr.meta.slope+" mm per mm from "+lr.meta.runs+" counted distances, your source separation by the geometric mean was "+lr.meta.dExt+" mm, and you extracted a wavelength of "+lr.meta.lamExt+" nm.");
    }
  }catch(e){}
  var verdict=PRED97.correct
    ?L97("والحكم على توقعك: اتفق مع القانون فعلًا. الطول الموجي يساوي β في d على L أي 1.18 في 0.50 على 1000 فيساوي 5.90e-4 mm أي نحو 590 nm.",
      "Verdict on your prediction: it agrees with the law. The wavelength is beta times d over L, that is 1.18 times 0.50 over 1000, equal to 5.90e-4 mm, about 590 nm.")
    :PRED97.i===1
    ?L97("والحكم على توقعك: نصّفت النتيجة بلا سبب. القانون β تساوي λL على d فيخرج λ يساوي β في d على L لا على ضعفها، فيساوي نحو 590 nm لا نصفها.",
      "Verdict on your prediction: you halved the result without cause. The law is beta equals lambda L over d, so lambda is beta times d over L, not over twice L, giving about 590 nm and not half of it.")
    :L97("والحكم على توقعك: ضاعفت النتيجة بلا سبب. لا عامل اثنين في قانون عرض الهدبة β تساوي λL على d، فالطول الموجي يساوي β في d على L فيساوي نحو 590 nm لا ضعفها.",
      "Verdict on your prediction: you doubled the result without cause. There is no factor of two in the fringe width law beta equals lambda L over d, so the wavelength is beta times d over L, about 590 nm and not double it.");
  var div=document.createElement("div");
  div.className="c97-result";div.id="exp97Result";
  div.innerHTML="<b>"+L97("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED97.choiceEn:PRED97.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L97("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 97 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn97=btn.onclick;
    btn.onclick=function(){
      if(is97()&&!PRED97){flashPred();return;}
      var r=prevBtn97.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED97)LAB_SESSION.pred97=PRED97;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter97=enterLab;
    enterLab=function(){
      if(is97()&&!PRED97){try{render97();}catch(e){}flashPred();return;}
      return prevEnter97.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen97=openExp;
    openExp=function(n){
      var r=prevOpen97.apply(this,arguments);
      try{if(+n===97)render97();else hide97();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang97=applyLang;
    applyLang=function(l){
      var r=prevLang97.apply(this,arguments);
      try{if(is97())render97();else hide97();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp97=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp97.apply(this,arguments);
      try{if(exp&&exp.n===97&&PRED97)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is97())render97();}catch(e){}
})();
