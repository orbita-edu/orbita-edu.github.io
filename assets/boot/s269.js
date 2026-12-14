
"use strict";
/* =====================================================================
   Exp 65 ONLY (Lab System V2, seventeenth conversion and the first
   of the mechanics specialty, after the fourteen optics
   conversions): prep contract + prediction. Additive and confined
   to experiment 65: it restructures ONLY 65's prep screen into
   Aim, Method, Learning objectives, Theory, Principle (content
   re-sectioned from 65's own goal, instructions and theory entry,
   physics untouched), and locks 65's enter-lab action behind one
   committed prediction, stored with the lab session and shown
   back on the result screen next to the measured outcome. The
   bench, its generator, gates, tolerances, tables, graph,
   extraction and scoring are not touched, and no other
   experiment's prep screen changes. The prediction numbers are
   recomputed from the bench's own laws and its shipped record
   path: a total mass of 0.800 kg gives N = m g = 0.800 x 9.81 =
   7.848 N, stored rounded once to 0.01 N as 7.85 N, exactly the
   precision the readings table displays; at the meter's 0.1 N
   granularity the static peak stands at 3.5 N and the steady
   kinetic value at 2.5 N, so mus = 3.5 / 7.85 = 0.446, about
   0.45, and muk = 2.5 / 7.85 = 0.318, about 0.32. The
   distractors isolate the two classic mistakes: swapping the
   two readings, taking the steady value as the static peak and
   the peak as the kinetic value (mus 0.32 and muk 0.45, which
   also breaks the rule that the kinetic coefficient is the
   smaller one), and averaging the two forces into one
   coefficient for both (0.38 for each).
   ===================================================================== */
(function(){
var PRED65=null;
var PRED_Q={
  ar:"على هذه المنصة سقطت كتلة معلقة 1.0 kg من رف الأربع لفات، فكان ارتفاع السقوط h يساوي 0.754 m، وأخذ الطالب زمن السقوط بضغطة LAP عند لحظة الانفصال فكان t يساوي 5.09 s كما يخزنه الصف، وقرأ على عدّاد اللفات 4 لفات أثناء السقوط (n1) ثم 15.5 لفة بعد الانفصال حتى الوقوف (n2)، ونصف قطر بكرة المحور r يساوي 3.0 cm. ما عزم القصور الذاتي I الذي تعطيه هذه القراءات؟",
  en:"On this bench a hanging mass of 1.0 kg fell from the four-turn shelf, so the drop height h was 0.754 m; the student took the fall time with a LAP press at the instant of detachment and it was t = 5.09 s, exactly as the row stores it, and read 4 revolutions during the fall (n1) and then 15.5 revolutions after detachment until rest (n2) on the revolution counter, with an axle drum radius r of 3.0 cm. What moment of inertia I do these readings give?"};
var PRED_OPTS=[
  {ar:"I يساوي 0.120 kg·m² تقريبًا",en:"I is about 0.120 kg·m²"},
  {ar:"I يساوي 0.151 kg·m² تقريبًا",en:"I is about 0.151 kg·m²"},
  {ar:"I يساوي 0.060 kg·m² تقريبًا",en:"I is about 0.060 kg·m²"}];
function L65(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is65(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===65);}catch(e){return false;}}
function isConverted65(n){return n===21||n===22||n===23||n===65||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN65(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c65-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c65-opt'+(PRED65&&PRED65.i===i?" sel":"")+'" data-pred65="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L65("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L65("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c65-locknote" id="exp65LockNote"></p>';
}
function render65(){
  if(!is65()){hide65();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp65Method"),obj=mkCard("exp65Objectives"),princ=mkCard("exp65Principle"),pred=mkCard("exp65Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L65("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L65("اختر وضع المنصة والكتلة المعلقة من الشرائح: في المرحلة الأولى ارتفاع السقوط ثابت من رف الأربع لفات h يساوي 0.754 m، والكتل المتاحة 0.5 و1.0 و1.5 و2.0 و2.5 و3.0 kg كما هي مطبوعة على أقراصها في المشهد، وبكرة المحور نصف قطرها r يساوي 3.0 cm مطبوع على المنصة.","Choose the bench mode and the hanging mass from the chips: in stage 1 the drop height is fixed from the four-turn shelf, h = 0.754 m, the available masses are 0.5, 1.0, 1.5, 2.0, 2.5 and 3.0 kg as printed on their discs in the scene, and the axle drum radius r = 3.0 cm is printed on the bench.")+"</li>"
    +"<li>"+L65("اسحب دبوس الإفلات بلمسه في المشهد أو بزر الإفلات: تسقط الكتلة وتبدأ ساعة الإيقاف المرتبطة بالدبوس معها من نفسها، ويدور عدّاد اللفات مع العجلة.","Pull the release pin by touching it in the scene or with the release button: the mass falls, the stopwatch linked to the pin starts with it by itself, and the revolution counter turns with the wheel.")+"</li>"
    +"<li>"+L65("اضغط LAP لحظة انفصال الخيط عن البكرة: تأخذ قراءة الانفصال التي لقطتها الساعة المرتبطة زمنَ سقوط بدقة 0.01 s، وعدد لفات السقوط n1 هو عدد لفات الخيط على البكرة نفسه وتقرؤه على العدّاد.","Press LAP at the instant the cord detaches from the drum: you take the detachment reading the linked watch latched as your fall time, to 0.01 s, and the fall revolutions n1 are the turns of the cord on the drum itself, read on the counter.")+"</li>"
    +"<li>"+L65("اترك العجلة تكمل دورانها وحدها بعد الانفصال حتى تقف تمامًا، ثم أوقف الساعة بزر الإيقاف: ما زاد على العدّاد عن n1 هو n2، وزمن التباطؤ هو الفرق بين قراءة الإيقاف وقراءة الفصل.","Let the wheel finish turning alone after detachment until it comes fully to rest, then stop the watch with the stop button: the counter's excess over n1 is n2, and the rundown time is the difference between the stop reading and the lap reading.")+"</li>"
    +"<li>"+L65("اضغط «تسجيل الصف» فيختم الصف الكتلة وزمن السقوط وn1 وn2 من ساعتك والعدّاد كما تقف قراءاتهما، ثم أعد لفّ الخيط بالضغط المطوّل على زر اللف أو على العجلة نفسها حتى يصفّر العدّاد والساعة معًا.","Press Record row and the row stamps the mass, the fall time, n1 and n2 from your watch and counter exactly as their readings stand; then wind the cord back up with a press and hold on the wind button or on the wheel itself until the counter and the watch are zeroed together.")+"</li>"
    +"<li>"+L65("كرر عند الكتل الست المختلفة كلها عند الارتفاع نفسه: يفتح رسم كمية القيادة Y مقابل عامل الاستجابة X وميل خطه المار بنقطة الأصل هو I نفسه. ثم نفّذ مرحلة التحقق: كتلة سجلتها عند ارتفاع مختلف (0.565 m أو 1.131 m)، وقارن I منها بنتيجتك قبل الإنهاء.","Repeat at all six different masses at the same height: the graph of the driving quantity Y against the response factor X opens, and the slope of its line through the origin is I itself. Then carry out the check stage: a mass you recorded, at a different height (0.565 m or 1.131 m), and compare its I with your result before finishing.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L65("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L65("تشرح ميزان الطاقة الذي تقوم عليه التجربة: طاقة وضع الكتلة الساقطة mgh تتحول إلى طاقة حركية دورانية للعجلة وطاقة خطية للكتلة وشغل ضد احتكاك المحامل، ولفات ما بعد الانفصال n2 تخبرك بما يبدّده الاحتكاك في كل لفة، فينغلق الميزان على مجهول واحد هو I.","Explain the energy balance the experiment rests on: the falling mass's potential energy mgh becomes rotational kinetic energy of the wheel, linear kinetic energy of the mass and work against the bearing friction, and the revolutions after detachment, n2, tell you what friction dissipates per revolution, so the balance closes on the single unknown, I.")+"</li>"
    +"<li>"+L65("تشرح لماذا يكون I هو ميل خط مستقيم يمر بنقطة الأصل: السرعة الزاوية عند الانفصال ω تساوي 4πn1/t لأن التسارع الزاوي منتظم من السكون، وكمية القيادة Y تساوي 2mgh/ω² ناقص mr²، وعامل الاستجابة X يساوي 1 زائد n1/n2، فترسم Y مقابل X من صفوفك ويكون الميل هو عزم القصور نفسه.","Explain why I is the slope of a straight line through the origin: the angular speed at detachment, omega, equals 4 pi n1 / t because the angular acceleration is uniform from rest; the driving quantity Y equals 2mgh/omega squared minus m r squared, and the response factor X equals 1 plus n1/n2, so you plot Y against X from your rows and the slope is the moment of inertia itself.")+"</li>"
    +"<li>"+L65("تشغّل المنصة بترتيبها وتحترم بواباتها وتستخرج النتيجة وتتحقق منها: إفلات بالدبوس، وفصل LAP عند الانفصال، وإيقاف عند الوقوف التام، وتسجيل من القراءات الواقفة فقط، والكتل الست المختلفة كلها، ثم استخراج I ومقارنته بالقيمة الحقيقية من هندسة حافة العجلة، وصف تحقق عند ارتفاع مختلف يثبت أن I لا يعتمد على ارتفاع السقوط.","Work the bench in its order, respect its gates, extract the result and verify it: release by the pin, a LAP at detachment, a stop at full rest, recording from the standing readings only, all six different masses, then extracting I and comparing it with the true value from the geometry of the wheel's rim, and a check row at a different height proving that I does not depend on the drop height.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L65("مبدأ العمل","Principle of work")+"</h2><p>"
    +L65("حين تسقط كتلة معلقة على خيط ملفوف حول بكرة محور عجلة طيارة، تدير العجلة بتسارع زاوي منتظم من السكون، وتتحول طاقة وضعها إلى طاقة حركية دورانية للعجلة وطاقة خطية لها وشغل ضد احتكاك المحامل. فإذا قست زمن السقوط وعدد اللفات أثناءه عرفت السرعة الزاوية عند لحظة انفصال الخيط، وإذا عددت اللفات بعد الانفصال حتى الوقوف عرفت مقدار ما يبدّده الاحتكاك في كل لفة. عندها ينغلق ميزان الطاقة على المجهول الوحيد، عزم القصور الذاتي I: تجمع صفوفك عند كتل مختلفة في رسم كمية القيادة مقابل عامل الاستجابة، فيقع كل صف على خط واحد يمر بنقطة الأصل وميله هو I نفسه، لأن الارتفاع والكتلة والاحتكاك كلها دخلت في حساب الصف نفسه وبقي قصور العجلة وحده.",
    "When a hanging mass falls on a cord wound around the axle drum of a flywheel, it turns the wheel with uniform angular acceleration from rest, and its potential energy becomes rotational kinetic energy of the wheel, linear kinetic energy of the mass, and work against the bearing friction. If you measure the fall time and the revolutions during it, you know the angular speed at the instant the cord detaches; if you count the revolutions after detachment until rest, you know how much friction dissipates per revolution. The energy balance then closes on the single unknown, the moment of inertia I: your rows at different masses gather into a plot of the driving quantity against the response factor, every row falls on one line through the origin whose slope is I itself, because the height, the mass and the friction all entered the computation of the row itself and only the inertia of the wheel remains.")
    +'</p><div class="c65-formula" dir="ltr">&omega; = 4&pi;n<sub>1</sub>/t &nbsp;&nbsp; , &nbsp;&nbsp; Y = 2mgh/&omega;<sup>2</sup> &minus; mr<sup>2</sup> &nbsp;&nbsp; , &nbsp;&nbsp; X = 1 + n<sub>1</sub>/n<sub>2</sub> &nbsp;&nbsp; , &nbsp;&nbsp; I = slope of Y against X</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred65]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred65"));};});
  syncGate();
}
function hide65(){
  ["exp65Method","exp65Objectives","exp65Principle","exp65Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted65(curN65())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c65-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is65()){
    var ok=!!PRED65;
    btn.disabled=!ok;btn.classList.toggle("c65-locked",!ok);
    var note=document.getElementById("exp65LockNote");
    if(note)note.textContent=ok
      ?L65("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L65("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted65(curN65())){btn.disabled=false;btn.classList.remove("c65-locked");}
}
function flashPred(){
  var p=document.getElementById("exp65Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c65-flash");void p.offsetWidth;p.classList.add("c65-flash");
}
function choosePred(i){
  PRED65={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred65=PRED65;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred65=PRED65;}catch(e){}
  render65();
}
function exFromRows65(rows,check){
  try{
    if(window.ORB_LAB_65&&typeof window.ORB_LAB_65.extract==="function")return window.ORB_LAB_65.extract(rows,check||null);
  }catch(e){}
  return {ok:false,distinct:0};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp65Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[65]:null;}catch(e){}
  if(rep){try{rep.pred65={i:PRED65.i,correct:PRED65.correct,choiceAr:PRED65.choiceAr,choiceEn:PRED65.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred65=PRED65;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&Array.isArray(s.rows)&&s.rows.length){
      var ex=exFromRows65(s.rows,s.check||null);
      if(ex&&ex.ok){
        meas=L65("نتيجتك المقاسة في الجلسة دي: من صفوفك عند "+ex.distinct+" كتل معلقة مختلفة جاء ميل خط كمية القيادة مقابل عامل الاستجابة "+ex.slope.toFixed(4)+" kg·m²، فعزم القصور الذي استخرجته I يساوي "+ex.slope.toFixed(4)+" kg·m² بنسبة خطأ "+ex.errI.toFixed(2)+"٪ عن القيمة الحقيقية من هندسة العجلة"+(ex.diff!=null?"، وصف التحقق عند ارتفاع مختلف اختلف عن نتيجتك بمقدار "+ex.diff.toFixed(2)+"٪ فقط":"")+".",
          "Your measured outcome in this session: from your rows at "+ex.distinct+" different hanging masses, the slope of your driving quantity against the response factor line came out as "+ex.slope.toFixed(4)+" kg·m², so the moment of inertia you extracted is I = "+ex.slope.toFixed(4)+" kg·m², a percentage error of "+ex.errI.toFixed(2)+"% from the true value from the geometry of the wheel"+(ex.diff!=null?", and your check row at a different height differed from your result by only "+ex.diff.toFixed(2)+"%":"")+".");
      }
    }
  }catch(e){}
  var verdict=PRED65.correct
    ?L65("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. السرعة الزاوية عند الانفصال ω تساوي 4π في n1 على t فتساوي 4π في 4 على 5.09 فتساوي 9.88 rad/s، وكمية القيادة Y تساوي 2mgh على ω² ناقص mr² فتساوي 0.151 kg·m²، وعامل الاستجابة X يساوي 1 زائد n1 على n2 فيساوي 1.258، فعزم القصور I يساوي Y على X فيساوي 0.120 kg·m² تقريبًا، وهو الحساب نفسه الذي استخرجت به نتيجتك من ميل خطك على المنصة.",
      "Verdict on your prediction: it agrees with the law of the bench. The angular speed at detachment, omega, equals 4 pi times n1 over t, that is 4 pi times 4 over 5.09, which is 9.88 rad/s; the driving quantity Y equals 2mgh over omega squared minus m r squared, which is 0.151 kg·m²; the response factor X equals 1 plus n1 over n2, which is 1.258; so the moment of inertia I equals Y over X, about 0.120 kg·m², the same computation by which you extracted your result from the slope of your line on the bench.")
    :PRED65.i===1
    ?L65("والحكم على توقعك: وقفت عند كمية القيادة نفسها: 0.151 kg·m² هي Y قبل قسمتها على عامل الاستجابة. لفات التباطؤ n2 ليست زينة: الاحتكاك بدّد جزءًا من الطاقة على مداها، وعامل الاستجابة X يساوي 1 زائد n1 على n2 فيساوي 1.258 هو ما يصحح ذلك، فقسمة Y عليه تعطي I يساوي 0.120 kg·m² تقريبًا. تذكّر: الميل هو Y على X، لا Y وحدها.",
      "Verdict on your prediction: you stopped at the driving quantity itself: 0.151 kg·m² is Y before it is divided by the response factor. The rundown revolutions n2 are not decoration: friction dissipated part of the energy over them, and the response factor X equals 1 plus n1 over n2, which is 1.258, is what corrects for that, so dividing Y by it gives I of about 0.120 kg·m². Remember: the slope is Y over X, not Y alone.")
    :L65("والحكم على توقعك: أسقطت العامل 2 من كمية القيادة: استخدمت mgh على ω² بدل 2mgh على ω² فصغرت Y إلى النصف تقريبًا وخرجت بنصف القيمة. العامل 2 يأتي من أن متوسط السرعة الزاوية أثناء السقوط نصف قيمتها عند الانفصال، فكمية القيادة الصحيحة Y تساوي 0.151 kg·m² وقسمتها على عامل الاستجابة 1.258 تعطي I يساوي 0.120 kg·m² تقريبًا.",
      "Verdict on your prediction: you dropped the factor 2 from the driving quantity: you used mgh over omega squared instead of 2mgh over omega squared, so Y shrank to about half and you came out with half the value. The factor 2 comes from the mean angular speed during the fall being half its detachment value; the correct driving quantity Y is 0.151 kg·m², and dividing it by the response factor 1.258 gives I of about 0.120 kg·m².");
  var div=document.createElement("div");
  div.className="c65-result";div.id="exp65Result";
  div.innerHTML="<b>"+L65("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED65.choiceEn:PRED65.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L65("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 65 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn65=btn.onclick;
    btn.onclick=function(){
      if(is65()&&!PRED65){flashPred();return;}
      var r=prevBtn65.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED65)LAB_SESSION.pred65=PRED65;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter65=enterLab;
    enterLab=function(){
      if(is65()&&!PRED65){try{render65();}catch(e){}flashPred();return;}
      return prevEnter65.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen65=openExp;
    openExp=function(n){
      var r=prevOpen65.apply(this,arguments);
      try{if(+n===65)render65();else hide65();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang65=applyLang;
    applyLang=function(l){
      var r=prevLang65.apply(this,arguments);
      try{if(is65())render65();else hide65();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp65=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp65.apply(this,arguments);
      try{if(exp&&exp.n===65&&PRED65)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is65())render65();}catch(e){}
})();
