
"use strict";
/* =====================================================================
   Exp 21 ONLY (Lab System V2, fifteenth conversion and the first
   of the mechanics specialty, after the fourteen optics
   conversions): prep contract + prediction. Additive and confined
   to experiment 21: it restructures ONLY 21's prep screen into
   Aim, Method, Learning objectives, Theory, Principle (content
   re-sectioned from 21's own goal, instructions and theory entry,
   physics untouched), and locks 21's enter-lab action behind one
   committed prediction, stored with the lab session and shown
   back on the result screen next to the measured outcome. The
   bench, its generator, gates, tolerances, tables, graph,
   extraction and scoring are not touched, and no other
   experiment's prep screen changes. The prediction numbers are
   recomputed from the bench's own laws and its shipped record
   path: at L = 0.50 m the period is 2 pi sqrt(0.50 / 9.81) =
   1.4185 s, so ten oscillations take 14.185 s and the stopwatch
   display, whose standing value the record stores, stands at
   14.18 s; at L = 1.50 m the period is 2.4566 s, ten
   oscillations take 24.566 s and the display stands at 24.56 s.
   The two rows give T = 1.418 s, T squared = 2.011 s squared and
   T = 2.456 s, T squared = 6.032 s squared, so the slope of
   T squared against L is (6.032 - 2.011) / (1.50 - 0.50) =
   4.021 s squared per metre and g = 4 pi squared / 4.021 =
   9.82 m/s squared. The distractors isolate the two classic
   mistakes: using the ten-oscillation time itself as the period
   (T squared a hundred times too large, the slope 402.1 and
   g = 0.098 m/s squared), and taking the slope of T instead of
   T squared ((2.456 - 1.418) / 1.00 = 1.038, giving
   g = 38.0 m/s squared).
   ===================================================================== */
(function(){
var PRED21=null;
var PRED_Q={
  ar:"على هذه المنصة وقّت طالب عشر ذبذبات كاملة بساعة الإيقاف عند طولين: عند L تساوي 0.50 m وقفت شاشة الساعة على 14.18 s، وعند L تساوي 1.50 m وقفت على 24.56 s. لو رسم مربع الزمن الدوري T² مقابل الطول L من هذين الصفين وحدهما، فما قيمة g التي يعطيها ميل خطهما بالعلاقة g = 4π² ÷ الميل؟",
  en:"On this bench a student timed ten complete oscillations with the stopwatch at two lengths: at L = 0.50 m the stopwatch display stood at 14.18 s, and at L = 1.50 m it stood at 24.56 s. If he plots the period squared T² against the length L from these two rows alone, what value of g does the slope of their line give through g = 4π² / slope?"};
var PRED_OPTS=[
  {ar:"g تساوي 9.82 m/s² تقريبًا",en:"g is about 9.82 m/s²"},
  {ar:"g تساوي 0.098 m/s² تقريبًا",en:"g is about 0.098 m/s²"},
  {ar:"g تساوي 38.0 m/s² تقريبًا",en:"g is about 38.0 m/s²"}];
function L21(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is21(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===21);}catch(e){return false;}}
function isConverted21(n){return n===21||n===22||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN21(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c21-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c21-opt'+(PRED21&&PRED21.i===i?" sel":"")+'" data-pred21="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L21("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L21("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c21-locknote" id="exp21LockNote"></p>';
}
function render21(){
  if(!is21()){hide21();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp21Method"),obj=mkCard("exp21Objectives"),princ=mkCard("exp21Principle"),pred=mkCard("exp21Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L21("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L21("اضبط طول الخيط بيدك: اسحب كرة البندول نفسها إلى أعلى أو إلى أسفل في المشهد فتنزلق على تدريج المسطرة المرسومة (من 0.20 m إلى 2.00 m بخطوات 0.05 m)، والسحب يعمل والماسك ممسك بالكرة فقط، ولا توجد منزلقات ولا خانات كتابة في هذه المنصة.","Set the string length by hand: drag the pendulum bob itself up or down in the scene and it slides along the graduations of the drawn ruler (from 0.20 m to 2.00 m in steps of 0.05 m); dragging works only while the clamp grips the bob, and there are no sliders and no typing boxes anywhere on this bench.")+"</li>"
    +"<li>"+L21("أفلت الكرة: المس الماسك الأصفر بجانب الكرة في المشهد، أو اضغط زر «إفلات البندول»، فتتحرر وتبدأ التأرجح المنتظم بزاوية البداية نفسها في كل مرة.","Release the bob: tap the amber clamp beside the bob in the scene, or press the Release the pendulum button, and it is freed and starts its steady swing at the same starting angle every time.")+"</li>"
    +"<li>"+L21("شغّل ساعة الإيقاف بضغطتك عند مرور الكرة بأدنى نقطة في مسارها، فهي أوضح لحظات الحركة وأحدّها توقيتًا، والساعة لا تبدأ أصلًا والكرة ممسوكة بالماسك.","Start the stopwatch with your own tap as the bob passes the lowest point of its path, the clearest and sharpest timed moment of the motion; the watch cannot start at all while the clamp holds the bob.")+"</li>"
    +"<li>"+L21("عُدّ عشر ذبذبات كاملة، والذبذبة ذهاب الكرة وإيابها حتى تعود إلى الوضع نفسه، وأوقف الساعة بضغطتك عند مرورها بأدنى نقطة بعد إتمام العاشرة مباشرة.","Count ten complete oscillations, one oscillation being the bob going and returning to the same position, and stop the watch with your tap as it passes the lowest point right after completing the tenth.")+"</li>"
    +"<li>"+L21("اضغط «تسجيل القراءة»: تُسجَّل قيمة شاشة الساعة الواقفة نفسها مع الطول المضبوط والزمن الدوري T ومربعه T² في الجدول، ويعيد الماسك إمساك الكرة عند وضع البداية استعدادًا للطول التالي.","Press Record reading: the standing value of the stopwatch display itself is stored in the table with the set length, the period T and its square T², and the clamp grips the bob again at its start position, ready for the next length.")+"</li>"
    +"<li>"+L21("كرر عند خمسة أطوال مختلفة على الأقل موزعة على المدى كله: يفتح رسم T² مقابل L بخط أفضل مطابقة، والميل يساوي 4π²/g، فاستخرج g وقارنها بالمقبولة 9.81 m/s² ونسبة خطئك.","Repeat at at least five different lengths spread over the whole range: the graph of T² against L opens with its best fit line, the slope equals 4π²/g, so extract g and compare it with the accepted 9.81 m/s² and your percentage error.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L21("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L21("تشرح لماذا يعتمد زمن ذبذبة البندول البسيط على طول الخيط وحده: عند الزوايا الصغيرة تكون الحركة توافقية بسيطة بزمن دوري T يساوي 2π في جذر (L على g)، فتسقط كتلة الكرة من القانون، وتربيع الطرفين يجعل T² متناسبًا مع L بخط مستقيم ميله 4π²/g.","Explain why the period of a simple pendulum depends on the string length alone: at small angles the motion is simple harmonic with period T equal to 2π times the square root of (L over g), so the mass of the bob drops out of the law, and squaring both sides makes T² proportional to L in a straight line whose slope is 4π²/g.")+"</li>"
    +"<li>"+L21("تشرح لماذا يُقاس عشر ذبذبات دفعة واحدة ولماذا يُوقّت المرور بأدنى نقطة: زمن رد فعلك عند التشغيل والإيقاف ثابت تقريبًا مهما طال القياس، فتوقيت عشر ذبذبات يقسم أثره على الزمن الدوري على عشرة، وعند أدنى نقطة تكون الكرة أسرع ما تكون فلحظة مرورها أحدّ ما يمكن توقيته.","Explain why ten oscillations are timed at once and why the timing is taken at the lowest point: your reaction time at starting and stopping is roughly constant however long the timing runs, so timing ten oscillations divides its effect on the period by ten, and at the lowest point the bob is at its fastest, so the instant of its passage is the sharpest that can be timed.")+"</li>"
    +"<li>"+L21("تشغّل المنصة بترتيبها وتحترم بواباتها وتستخرج النتيجة: الطول بالسحب والماسك ممسك، والإفلات قبل أي توقيت، وإيقاف الساعة قبل التسجيل، وقراءات عند خمسة أطوال مختلفة على الأقل، ثم خط أفضل مطابقة واستخراج g من مقلوب ميله في 4π² ومقارنتها بالمقبولة ونسبة الخطأ.","Work the bench in its order, respect its gates and extract the result: the length by dragging while the clamp grips, the release before any timing, stopping the watch before recording, readings at at least five different lengths, then the best fit line, extracting g as 4π² over its slope, and comparing it with the accepted value and the percentage error.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L21("مبدأ العمل","Principle of work")+"</h2><p>"
    +L21("البندول البسيط كرة ثقيلة على خيط خفيف طوله L، فإذا أُزيحت بزاوية صغيرة أعادها مركّب وزنها المماسي إلى وضع الاتزان بعزم يتناسب مع الإزاحة نفسها عند الزوايا الصغيرة، فصارت الحركة توافقية بسيطة لا تعتمد على كتلة الكرة ولا على سعة الاهتزاز ما دامت صغيرة. وزمن الذبذبة الكاملة T يساوي 2π في جذر (L على g)، فهو لا يكبر إلا مع طول الخيط. وبتربيع الطرفين يصير مربع الزمن T² مساويًا (4π²/g) في L: علاقة خطية في الطول، ميل خطها يحمل g مقلوبة فيه، فقياس الزمن الدوري عند أطوال متباعدة ورسم مربعه ضد الطول يحوّل ثابت الجاذبية نفسه إلى ميل خط تقرؤه من قراءاتك.",
    "A simple pendulum is a heavy bob on a light string of length L; displaced by a small angle, the tangential component of its weight restores it toward equilibrium with a torque proportional to the displacement itself at small angles, so the motion is simple harmonic and depends neither on the mass of the bob nor on the swing amplitude while it stays small. The time of one complete oscillation, T, equals 2π times the square root of (L over g), so it grows only with the string length. Squaring both sides makes the period squared T² equal to (4π²/g) times L: a linear relation in the length whose line slope carries g inverted inside it, so measuring the period at well spread lengths and plotting its square against the length turns the constant of gravity itself into the slope of a line you read off your own readings.")
    +'</p><div class="c21-formula" dir="ltr">T = 2&pi;&radic;(L / g) &nbsp;&nbsp; , &nbsp;&nbsp; T&sup2; = (4&pi;&sup2; / g) &middot; L &nbsp;&nbsp; , &nbsp;&nbsp; g = 4&pi;&sup2; / slope</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred21]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred21"));};});
  syncGate();
}
function hide21(){
  ["exp21Method","exp21Objectives","exp21Principle","exp21Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted21(curN21())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c21-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is21()){
    var ok=!!PRED21;
    btn.disabled=!ok;btn.classList.toggle("c21-locked",!ok);
    var note=document.getElementById("exp21LockNote");
    if(note)note.textContent=ok
      ?L21("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L21("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted21(curN21())){btn.disabled=false;btn.classList.remove("c21-locked");}
}
function flashPred(){
  var p=document.getElementById("exp21Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c21-flash");void p.offsetWidth;p.classList.add("c21-flash");
}
function choosePred(i){
  PRED21={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred21=PRED21;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred21=PRED21;}catch(e){}
  render21();
}
function exFromRows21(rows){
  try{
    if(window.ORB_LAB_21&&typeof window.ORB_LAB_21.extract==="function")return window.ORB_LAB_21.extract(rows);
  }catch(e){}
  var seen={},distinct=0;
  (rows||[]).forEach(function(r){if(!seen[r.L]){seen[r.L]=1;distinct++;}});
  if(distinct<5)return {ok:false,distinct:distinct};
  var n=rows.length,sx=0,sy=0,sxx=0,sxy=0;
  rows.forEach(function(r){var x=r.L,y=r.T2;sx+=x;sy+=y;sxx+=x*x;sxy+=x*y;});
  var den=n*sxx-sx*sx;if(!den)return {ok:false,distinct:distinct};
  var slope=(n*sxy-sx*sy)/den;if(!(slope>0))return {ok:false,distinct:distinct};
  var g=4*Math.PI*Math.PI/slope,acc=9.81;
  return {ok:true,distinct:distinct,slope:slope,g:g,acc:acc,pctErr:Math.abs(g-acc)/acc*100};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp21Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[21]:null;}catch(e){}
  if(rep){try{rep.pred21={i:PRED21.i,correct:PRED21.correct,choiceAr:PRED21.choiceAr,choiceEn:PRED21.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred21=PRED21;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&Array.isArray(s.rows)&&s.rows.length){
      var ex=exFromRows21(s.rows);
      if(ex&&ex.ok){
        meas=L21("نتيجتك المقاسة في الجلسة دي: من "+s.rows.length+" قراءة عند "+ex.distinct+" أطوال مختلفة جاء ميل خطك "+ex.slope.toFixed(3)+" ث²/م، فعجلة الجاذبية التي استخرجتها "+ex.g.toFixed(2)+" m/s² بنسبة خطأ "+ex.pctErr.toFixed(1)+"٪.",
          "Your measured outcome in this session: from "+s.rows.length+" readings at "+ex.distinct+" different lengths your line's slope came out as "+ex.slope.toFixed(3)+" s²/m, so the gravitational acceleration you extracted is "+ex.g.toFixed(2)+" m/s² with an error of "+ex.pctErr.toFixed(1)+"%.");
      }
    }
  }catch(e){}
  var verdict=PRED21.correct
    ?L21("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. الزمن الدوري عند 0.50 m هو زمن العشر ذبذبات مقسومًا على عشرة: 14.18 على 10 فيساوي 1.418 s ومربعه 2.011 ث²، وعند 1.50 m هو 24.56 على 10 فيساوي 2.456 s ومربعه 6.032 ث²، فالميل هو (6.032 ناقص 2.011) على (1.50 ناقص 0.50) فيساوي 4.021 ث²/م، وg هي 4π² على الميل فتساوي 9.82 m/s²، وهو الحساب نفسه الذي استخرجت به نتيجتك على المنصة من قراءاتك.",
      "Verdict on your prediction: it agrees with the law of the bench. The period at 0.50 m is the time of the ten oscillations divided by ten: 14.18 over 10 gives 1.418 s, whose square is 2.011 s², and at 1.50 m it is 24.56 over 10, giving 2.456 s, whose square is 6.032 s², so the slope is (6.032 minus 2.011) over (1.50 minus 0.50), which is 4.021 s²/m, and g is 4π² over the slope, 9.82 m/s²; it is the same computation by which you extracted your result on the bench from your own readings.")
    :PRED21.i===1
    ?L21("والحكم على توقعك: وقعت في خطأ العشر ذبذبات: أخذت زمن العشر ذبذبات نفسه (14.18 s و24.56 s) كأنه الزمن الدوري، فصار مربع «الزمن الدوري» أكبر من الحقيقة مئة مرة، والميل 402.1 بدل 4.021، فخرجت g أصغر من الحقيقة مئة مرة: 0.098 بدل 9.82 m/s². الزمن الدوري هو زمن ذبذبة واحدة، فاقسم دائمًا على عدد الذبذبات التي وقّتها قبل التربيع.",
      "Verdict on your prediction: you fell into the ten oscillations mistake: you took the time of the ten oscillations itself (14.18 s and 24.56 s) as if it were the period, so the square of the «period» became a hundred times the truth, the slope 402.1 instead of 4.021, and g came out a hundred times too small: 0.098 instead of 9.82 m/s². The period is the time of one oscillation, so always divide by the number of oscillations you timed before squaring.")
    :L21("والحكم على توقعك: أخذت ميل الزمن الدوري T نفسه لا ميل مربعه: (2.456 ناقص 1.418) على 1.00 فيساوي 1.038، و4π² عليه تعطي 38.0 m/s². لكن القانون ليس خطيًا في T: الزمن الدوري يكبر مع جذر الطول، والذي يستقيم خطًا هو مربعه T²، وميله هنا 4.021 ث²/م فيعطي g تساوي 9.82 m/s². ارسم دائمًا الكمية التي يجعلها القانون خطية.",
      "Verdict on your prediction: you took the slope of the period T itself, not of its square: (2.456 minus 1.418) over 1.00 gives 1.038, and 4π² over it gives 38.0 m/s². But the law is not linear in T: the period grows with the square root of the length, and what straightens into a line is its square T², whose slope here is 4.021 s²/m, giving g = 9.82 m/s². Always plot the quantity the law makes linear.");
  var div=document.createElement("div");
  div.className="c21-result";div.id="exp21Result";
  div.innerHTML="<b>"+L21("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED21.choiceEn:PRED21.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L21("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 21 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn21=btn.onclick;
    btn.onclick=function(){
      if(is21()&&!PRED21){flashPred();return;}
      var r=prevBtn21.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED21)LAB_SESSION.pred21=PRED21;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter21=enterLab;
    enterLab=function(){
      if(is21()&&!PRED21){try{render21();}catch(e){}flashPred();return;}
      return prevEnter21.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen21=openExp;
    openExp=function(n){
      var r=prevOpen21.apply(this,arguments);
      try{if(+n===21)render21();else hide21();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang21=applyLang;
    applyLang=function(l){
      var r=prevLang21.apply(this,arguments);
      try{if(is21())render21();else hide21();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp21=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp21.apply(this,arguments);
      try{if(exp&&exp.n===21&&PRED21)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is21())render21();}catch(e){}
})();
