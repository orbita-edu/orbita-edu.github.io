
"use strict";
/* =====================================================================
   Exp 22 ONLY (Lab System V2, sixteenth conversion and the first
   of the mechanics specialty, after the fourteen optics
   conversions): prep contract + prediction. Additive and confined
   to experiment 22: it restructures ONLY 22's prep screen into
   Aim, Method, Learning objectives, Theory, Principle (content
   re-sectioned from 22's own goal, instructions and theory entry,
   physics untouched), and locks 22's enter-lab action behind one
   committed prediction, stored with the lab session and shown
   back on the result screen next to the measured outcome. The
   bench, its generator, gates, tolerances, tables, graph,
   extraction and scoring are not touched, and no other
   experiment's prep screen changes. The prediction numbers are
   recomputed from the bench's own laws and its shipped record
   path: at h = 0.50 m the fall time is sqrt(2 x 0.50 / 9.81) =
   0.319 s, so the stopwatch display, whose value the record
   stores rounded once to 0.01 s, stands at 0.32 s and the row
   stores t squared = 0.102 s squared; at h = 1.50 m the time is
   0.553 s, the display stands at 0.55 s and t squared = 0.303 s
   squared. The through-origin slope of h against t squared from
   the two rows is (0.102 x 0.50 + 0.303 x 1.50) / (0.102 squared
   + 0.303 squared) = 4.946 m/s squared, and g = twice the slope
   = 9.89 m/s squared. The distractors isolate the two classic
   mistakes: taking the slope itself as g and forgetting the
   factor of two (4.95 m/s squared), and plotting h against t
   instead of t squared (the two-point slope (1.50 - 0.50) /
   (0.55 - 0.32) = 4.35, doubled to 8.70 m/s squared).
   ===================================================================== */
(function(){
var PRED22=null;
var PRED_Q={
  ar:"على هذه المنصة وقّت طالب سقوط كرة بساعة الإيقاف عند ارتفاعين: عند h تساوي 0.50 m وقفت شاشة الساعة على 0.32 s، وعند h تساوي 1.50 m وقفت على 0.55 s. لو رسم الارتفاع h مقابل مربع الزمن t² من هذين الصفين وحدهما بخط أفضل مطابقة يمر بنقطة الأصل، فما قيمة g التي يعطيها ميل خطهما بالعلاقة g = ضعف الميل؟",
  en:"On this bench a student timed a falling ball with the stopwatch at two heights: at h = 0.50 m the stopwatch display stood at 0.32 s, and at h = 1.50 m it stood at 0.55 s. If he plots the height h against the square of the time t² from these two rows alone, with a best fit line through the origin, what value of g does the slope of their line give through g = twice the slope?"};
var PRED_OPTS=[
  {ar:"g تساوي 9.89 m/s² تقريبًا",en:"g is about 9.89 m/s²"},
  {ar:"g تساوي 4.95 m/s² تقريبًا",en:"g is about 4.95 m/s²"},
  {ar:"g تساوي 8.70 m/s² تقريبًا",en:"g is about 8.70 m/s²"}];
function L22(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is22(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===22);}catch(e){return false;}}
function isConverted22(n){return n===21||n===22||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN22(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c22-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c22-opt'+(PRED22&&PRED22.i===i?" sel":"")+'" data-pred22="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L22("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L22("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c22-locknote" id="exp22LockNote"></p>';
}
function render22(){
  if(!is22()){hide22();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp22Method"),obj=mkCard("exp22Objectives"),princ=mkCard("exp22Principle"),pred=mkCard("exp22Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L22("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L22("اضبط ارتفاع الإسقاط بيدك: اسحب عربة المغناطيس والكرة نفسها في المشهد إلى أعلى أو إلى أسفل فتنزلق على تدريج البرج (من 0.40 m إلى 2.00 m بخطوات 0.05 m)، ولا توجد منزلقات ولا خانات كتابة في هذه المنصة.","Set the drop height by hand: drag the magnet carriage and the ball themselves in the scene up or down and they slide along the tower scale (from 0.40 m to 2.00 m in steps of 0.05 m); there are no sliders and no typing boxes anywhere on this bench.")+"</li>"
    +"<li>"+L22("زمن المنصة بطيء بمقياس معلن: كل ثانية من زمن التجربة تستغرق 4 ثوانٍ حقيقية، وساعة الإيقاف تعرض زمن التجربة الذي تتحرك به الكرة نفسها، وأصغر تدريج فيها 0.01 s والقيمة المعروضة هي نفسها المسجلة.","The bench time runs slowly at a stated scale: one experiment second takes 4 real seconds, the stopwatch displays the experiment time in which the ball itself moves, its least count is 0.01 s, and the displayed value is exactly the recorded one.")+"</li>"
    +"<li>"+L22("اقطع المغناطيس: المس المغناطيس الكهربائي في المشهد أو اضغط زر «قطع المغناطيس وإفلات الكرة»، وشغّل ساعة الإيقاف بضغطتك في لحظة الإفلات نفسها؛ فالساعة لا تبدأ والكرة ممسوكة بالمغناطيس.","Cut the magnet: tap the electromagnet in the scene or press the Cut the magnet and release the ball button, and start the stopwatch with your own tap at the very instant of release; the watch cannot start while the magnet holds the ball.")+"</li>"
    +"<li>"+L22("راقب الكرة وهي تهبط بزمن التجربة البطيء، وأوقف الساعة بضغطتك في لحظة ملامستها الأرض بالضبط.","Watch the ball descend in slow experiment time, and stop the watch with your tap exactly at the instant it touches the ground.")+"</li>"
    +"<li>"+L22("اضغط «تسجيل القراءة»: يضيف الصف الارتفاع المضبوط وزمن الساعة كما يقف على شاشتها ومربع هذا الزمن، ويعيد المغناطيس إمساك الكرة استعدادًا للقياس التالي. وإن غيّرت الارتفاع قبل التسجيل أُبطل التشغيل وتصفّرت الساعة.","Press Record reading: the row adds the set height, the stopwatch time exactly as it stands on its display, and the square of that time, and the magnet holds the ball again ready for the next measurement. If you change the height before recording, the run is voided and the watch is reset.")+"</li>"
    +"<li>"+L22("كرر عند خمسة ارتفاعات مختلفة على الأقل موزعة على مدى البرج كله: يفتح رسم h مقابل t² بخط أفضل مطابقة يمر بنقطة الأصل، والميل يساوي نصف g، فاستخرج g فهي ضعف الميل وقارنها بالمقبولة 9.81 m/s² ونسبة خطئك.","Repeat at at least five different heights spread over the whole tower: the graph of h against t² opens with its best fit line through the origin, the slope equals half of g, so extract g as twice the slope and compare it with the accepted 9.81 m/s² and your percentage error.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L22("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L22("تشرح لماذا يعتمد زمن السقوط على الارتفاع وحده: الجسم المفلت من السكون يتحرك بعجلة ثابتة g، فمسافته h تساوي نصف g في مربع الزمن، وتسقط كتلته من القانون، ورسم h مقابل t² يحوّل المنحنى إلى خط مستقيم ميله نصف g يمر بنقطة الأصل.","Explain why the fall time depends on the height alone: a body released from rest moves at the constant acceleration g, so its distance h equals one half g times the square of the time, its mass drops out of the law, and plotting h against t² turns the curve into a straight line through the origin whose slope is half of g.")+"</li>"
    +"<li>"+L22("تشرح زمن رد الفعل كمصدر خطأ حقيقي وكيف يُروَّض: خطأك عند ضغطة البدء وضغطة الإيقاف يدخل كل قياس، وزمن التجربة البطيء المعلن يجعل لحظة اللمس قابلة للإمساك بيد بشرية، وتوزيع الارتفاعات على المدى كله يضعّف أثر أي خطأ مفرد على ميل الخط.","Explain reaction time as a real source of error and how it is tamed: your error at the start tap and the stop tap enters every measurement, the stated slow experiment time makes the instant of contact catchable by a human hand, and spreading the heights over the whole range weakens the effect of any single error on the slope of the line.")+"</li>"
    +"<li>"+L22("تشغّل المنصة بترتيبها وتحترم بواباتها وتستخرج النتيجة: الارتفاع بالسحب، وقطع المغناطيس قبل أي توقيت، وإيقاف الساعة قبل التسجيل، وقراءات عند خمسة ارتفاعات مختلفة على الأقل، ثم خط أفضل مطابقة المار بنقطة الأصل واستخراج g بضعف ميله ومقارنتها بالمقبولة ونسبة الخطأ.","Work the bench in its order, respect its gates and extract the result: the height by dragging, cutting the magnet before any timing, stopping the watch before recording, readings at at least five different heights, then the best fit line through the origin, extracting g as twice its slope, and comparing it with the accepted value and the percentage error.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L22("مبدأ العمل","Principle of work")+"</h2><p>"
    +L22("حين يفلت جسم من السكون ويسقط سقوطًا حرًا، تزداد سرعته بعجلة ثابتة هي عجلة الجاذبية g، والمسافة التي يقطعها بعد زمن t من العلاقة h تساوي نصف g في مربع t. لاحظ أن h لا يتناسب مع t نفسه بل مع مربع الزمن: مضاعفة الزمن تربّع المسافة. فإذا رسمت h مقابل t وجدت منحنى، أما إذا رسمت h مقابل مربع الزمن t² حصلت على خط مستقيم يمر بنقطة الأصل، لأن زمنًا صفريًا يعني ارتفاع سقوط صفريًا، وميل هذا الخط يساوي نصف g بالضبط. فقياس أزمنة السقوط عند ارتفاعات متباعدة ورسم ارتفاعاتها ضد مربعات أزمنتها يحوّل ثابت الجاذبية نفسه إلى ميل خط تقرؤه من قراءاتك، مضروبًا في اثنين.",
    "When a body is released from rest and falls freely, its speed grows at a constant acceleration, the gravitational acceleration g, and the distance it covers after a time t follows h equals one half g times t squared. Notice that h is not proportional to t itself but to the square of the time: doubling the time quadruples the distance. So if you plot h against t you get a curve, but if you plot h against the square of the time, t squared, you get a straight line through the origin, because a zero time means a zero height fallen, and the slope of that line is exactly one half of g. Measuring fall times at well spread heights and plotting their heights against their squared times turns the constant of gravity itself into the slope of a line you read off your own readings, multiplied by two.")
    +'</p><div class="c22-formula" dir="ltr">h = &frac12; g t&sup2; &nbsp;&nbsp; , &nbsp;&nbsp; slope = g / 2 &nbsp;&nbsp; , &nbsp;&nbsp; g = 2 &times; slope</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred22]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred22"));};});
  syncGate();
}
function hide22(){
  ["exp22Method","exp22Objectives","exp22Principle","exp22Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted22(curN22())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c22-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is22()){
    var ok=!!PRED22;
    btn.disabled=!ok;btn.classList.toggle("c22-locked",!ok);
    var note=document.getElementById("exp22LockNote");
    if(note)note.textContent=ok
      ?L22("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L22("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted22(curN22())){btn.disabled=false;btn.classList.remove("c22-locked");}
}
function flashPred(){
  var p=document.getElementById("exp22Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c22-flash");void p.offsetWidth;p.classList.add("c22-flash");
}
function choosePred(i){
  PRED22={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred22=PRED22;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred22=PRED22;}catch(e){}
  render22();
}
function exFromRows22(rows){
  try{
    if(window.ORB_LAB_22&&typeof window.ORB_LAB_22.extract==="function")return window.ORB_LAB_22.extract(rows);
  }catch(e){}
  var seen={},distinct=0;
  (rows||[]).forEach(function(r){if(!seen[r.h]){seen[r.h]=1;distinct++;}});
  if(distinct<5)return {ok:false,distinct:distinct};
  var sxy=0,sxx=0;
  rows.forEach(function(r){sxy+=r.t2*r.h;sxx+=r.t2*r.t2;});
  var slope=sxx?sxy/sxx:0;if(!(slope>0))return {ok:false,distinct:distinct};
  var g=2*slope,acc=9.81;
  return {ok:true,distinct:distinct,slope:slope,g:g,acc:acc,pctErr:Math.abs(g-acc)/acc*100};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp22Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[22]:null;}catch(e){}
  if(rep){try{rep.pred22={i:PRED22.i,correct:PRED22.correct,choiceAr:PRED22.choiceAr,choiceEn:PRED22.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred22=PRED22;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&Array.isArray(s.rows)&&s.rows.length){
      var ex=exFromRows22(s.rows);
      if(ex&&ex.ok){
        meas=L22("نتيجتك المقاسة في الجلسة دي: من "+s.rows.length+" قراءة عند "+ex.distinct+" ارتفاعات مختلفة جاء ميل خطك "+ex.slope.toFixed(3)+" m/s²، فعجلة الجاذبية التي استخرجتها "+ex.g.toFixed(2)+" m/s² بنسبة خطأ "+ex.pctErr.toFixed(1)+"٪.",
          "Your measured outcome in this session: from "+s.rows.length+" readings at "+ex.distinct+" different heights your line's slope came out as "+ex.slope.toFixed(3)+" m/s², so the gravitational acceleration you extracted is "+ex.g.toFixed(2)+" m/s² with an error of "+ex.pctErr.toFixed(1)+"% .");
      }
    }
  }catch(e){}
  var verdict=PRED22.correct
    ?L22("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. مربع الزمن عند 0.50 m هو 0.32 تربيع فيساوي 0.102 ث² كما يخزنه الصف، وعند 1.50 m هو 0.55 تربيع فيساوي 0.303 ث²، فميل الخط المار بنقطة الأصل هو (0.102 في 0.50 زائد 0.303 في 1.50) على (0.102 تربيع زائد 0.303 تربيع) فيساوي 4.946 m/s²، وg هي ضعف الميل فتساوي 9.89 m/s²، وهو الحساب نفسه الذي استخرجت به نتيجتك على المنصة من قراءاتك.",
      "Verdict on your prediction: it agrees with the law of the bench. The squared time at 0.50 m is 0.32 squared, which is 0.102 s² as the row stores it, and at 1.50 m it is 0.55 squared, which is 0.303 s², so the slope of the line through the origin is (0.102 times 0.50 plus 0.303 times 1.50) over (0.102 squared plus 0.303 squared), which is 4.946 m/s², and g is twice the slope, 9.89 m/s²; it is the same computation by which you extracted your result on the bench from your own readings.")
    :PRED22.i===1
    ?L22("والحكم على توقعك: وقعت في خطأ نسيان الضعف: أخذت الميل نفسه (4.946 m/s²) كأنه g، لكن ميل خط h مقابل t² يساوي نصف g لا g كاملة، لأن القانون h يساوي نصف g في t². فاضرب الميل دائمًا في اثنين قبل أن تسميه g: الضعف هنا يعطي 9.89 m/s².",
      "Verdict on your prediction: you fell into the forgotten factor of two: you took the slope itself (4.946 m/s²) as if it were g, but the slope of the line of h against t² equals one half of g, not the whole of g, because the law is h equals one half g times t². Always multiply the slope by two before calling it g: doubling here gives 9.89 m/s².")
    :L22("والحكم على توقعك: رسمت h مقابل الزمن t نفسه لا مقابل مربعه: ميل الصفين على محور t هو (1.50 ناقص 0.50) على (0.55 ناقص 0.32) فيساوي 4.35 وضعفه 8.70 m/s². لكن القانون ليس خطيًا في t: الارتفاع يكبر مع مربع الزمن، والذي يستقيم خطًا يمر بنقطة الأصل هو h مقابل t²، وميله هنا 4.946 m/s² فيعطي g تساوي 9.89 m/s². ارسم دائمًا الكمية التي يجعلها القانون خطية.",
      "Verdict on your prediction: you plotted h against the time t itself, not against its square: the slope of the two rows on the t axis is (1.50 minus 0.50) over (0.55 minus 0.32), which is 4.35, and doubling it gives 8.70 m/s². But the law is not linear in t: the height grows with the square of the time, and what straightens into a line through the origin is h against t², whose slope here is 4.946 m/s², giving g = 9.89 m/s². Always plot the quantity the law makes linear.");
  var div=document.createElement("div");
  div.className="c22-result";div.id="exp22Result";
  div.innerHTML="<b>"+L22("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED22.choiceEn:PRED22.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L22("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 22 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn22=btn.onclick;
    btn.onclick=function(){
      if(is22()&&!PRED22){flashPred();return;}
      var r=prevBtn22.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED22)LAB_SESSION.pred22=PRED22;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter22=enterLab;
    enterLab=function(){
      if(is22()&&!PRED22){try{render22();}catch(e){}flashPred();return;}
      return prevEnter22.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen22=openExp;
    openExp=function(n){
      var r=prevOpen22.apply(this,arguments);
      try{if(+n===22)render22();else hide22();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang22=applyLang;
    applyLang=function(l){
      var r=prevLang22.apply(this,arguments);
      try{if(is22())render22();else hide22();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp22=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp22.apply(this,arguments);
      try{if(exp&&exp.n===22&&PRED22)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is22())render22();}catch(e){}
})();
