
"use strict";
/* =====================================================================
   Exp 60 ONLY (Lab System V2, forty-sixth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED60=null;
var PRED_Q={
  ar:"مثال عددي على طريقة استخراج هذه المنصة نفسها: عند إعداد من إعدادات الخطة سجّلت معدل توافقات 240 لكل 20 ثانية، وعند عموديته (ب زائد 90 درجة) سجّلت معدل 60 لكل 20 ثانية. ما قيمة الارتباط E التي تخرجها العلاقة المعلنة على المنصة من هذين المعدلين؟",
  en:"A numerical example on this bench's own extraction method: at one setting of the plan you recorded a coincidence rate of 240 per 20 s, and at its perpendicular (B plus 90 degrees) you recorded a rate of 60 per 20 s. What correlation value E does the stated relation on the bench give from these two rates?"};
var PRED_OPTS=[
  {ar:"نحو 0.600: الفرق بين المعدلين 240 ناقص 60 يساوي 180، ومجموعهما 300، فالارتباط هو 180 على 300",en:"About 0.600: the difference of the two rates, 240 minus 60, is 180, and their sum is 300, so the correlation is 180 over 300"},
  {ar:"نحو 0.750: الفرق بين المعدلين 180 مقسومًا على معدل الإعداد نفسه 240",en:"About 0.750: the difference of the two rates, 180, divided by the rate at the setting itself, 240"},
  {ar:"نحو ‎-0.600: معدل العمودية ناقص معدل الإعداد، 60 ناقص 240، مقسومًا على مجموعهما 300",en:"About -0.600: the perpendicular rate minus the setting rate, 60 minus 240, divided by their sum, 300"}];;
function L60(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is60(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===60&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[60]));}catch(e){return false;}}
function isConverted60(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===78||n===79||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===33||n===34||n===35||n===37||n===51||n===53||n===54||n===55||n===56||n===57||n===58||n===60||n===97||n===100||n===4||n===5||n===10;}
function curN60(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c60-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c60-opt'+(PRED60&&PRED60.i===i?" sel":"")+'" data-pred60="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L60("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L60("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c60-locknote" id="exp60LockNote"></p>';
}
function render60(){
  if(!is60()){hide60();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp60Method"),obj=mkCard("exp60Objectives"),princ=mkCard("exp60Principle"),pred=mkCard("exp60Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L60("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L60("لاحظ أجهزة المنصة: مصدر أزواج فوتونات متشابكة في المنتصف على سكة بصرية، ومحطتا استقطاب أ وب على الجانبين لكل منهما تدريج درجات مطبوع وقرص مستقطب يُسحب باليد حول مركزه وكاشف خلفه ونافذة زاوية واقفة أعلى المشهد، ووحدة عدّ توافقات بثلاثة عدّادات رقمية (مفردات أ والتوافقات ومفردات ب)، ولوحة تحكم أسفل المشهد فيها مفتاح طاقة ووسادات خطوة ‎±0.5° لكل قرص، وشرائح خطة القياس فوق المشهد وساعة إيقاف. لا عينة هنا: تقيس ارتباط حالة متشابكة واحدة محضّرة ضد الحد الكلاسيكي العام 2.","Note the apparatus of the bench: an entangled photon pair source in the centre on an optical rail, two polarizer stations, A and B, on either side, each with a printed degree scale, a polarizer disc dragged by hand around its centre, a detector behind it and a standing angle window above the scene, a coincidence counting unit with three digital counters (singles at A, coincidences, and singles at B), a control deck at the foot of the scene carrying a power rocker and ±0.5° step pads for each disc, the measurement plan chips above the scene, and a stopwatch. There is no sample here: you measure the correlation of one prepared entangled state against the universal classical bound of 2.")+"</li>"
    +"<li>"+L60("شغّل الطاقة بضغط مفتاح الطاقة على لوحة التحكم أسفل المشهد، فالتسجيل مرفوض والطاقة مطفأة وعدّاتك محفوظة كما هي. اختر شريحة مفردات أ وحدها من خطة القياس: شغّل ساعة الإيقاف وعدّ الفترة المعلنة كاملة (20 ثانية من زمن التجربة)، ثم أوقف الساعة واضغط تسجيل العدّ، وكرر مع شريحة مفردات ب وحدها.","Switch the power on by tapping the power rocker on the control deck at the foot of the scene, for recording is refused while the power is off and your counts are kept as they are. Choose the Singles at A alone chip from the measurement plan: run the stopwatch and count the full stated interval (20 s of experiment time), then stop the watch and press Record the count, and repeat with the Singles at B alone chip.")+"</li>"
    +"<li>"+L60("تابع عبر شرائح التوافقات الثمانية بالترتيب: S1 وعموديتها ثم S2 وعموديتها ثم S3 وعموديتها ثم S4 وعموديتها، والعمودية هي ب زائد 90 درجة. عند اختيار الشريحة يدور القرصان من تلقائهما إلى الزاويتين المضبوطتين بالضبط، فانتظر حتى يستقرا على التدريج، ثم عدّ الفترة الكاملة نفسها وسجّل العدّ عند كل شريحة من غير استعجال.","Continue through the eight coincidence chips in order: S1 and its perpendicular, then S2 and its perpendicular, then S3 and its perpendicular, then S4 and its perpendicular, the perpendicular being B plus 90 degrees. When you choose a chip the two discs turn by themselves to the exact set angles, so wait until they settle on the scale, then count the same full interval and record the count at every chip without hurrying.")+"</li>"
    +"<li>"+L60("إن أردت ضبط زاوية بنفسك: اسحب قرص المستقطب بيدك حول مركزه حتى يقف مؤشره على الزاوية التي تريدها على التدريج المطبوع، واضبط وقوفه بوسادتي خطوة محطته ‎±0.5° على لوحة التحكم أو بسهمَي لوحة المفاتيح بعد ضغط المشهد، واقرأ الزاوية الواقفة في نافذة محطتها أعلى المشهد. ولا تغيّر أي زاوية أثناء العدّ، فتغييرها يصفّر الساعة والعدّاد، والتسجيل مرفوض إن لم تطابق الزاويتان إعدادًا معلنًا بالضبط أو كان العدّ أقصر من 19.5 ثانية.","If you want to set an angle yourself: drag the polarizer disc by hand around its centre until its pointer stands on the angle you want on the printed scale, refine its standing with its station's ±0.5° step pads on the control deck or with the keyboard arrows after tapping the scene, and read the standing angle in its station window above the scene. Do not change either angle during a count, for changing it resets the watch and the counter, and recording is refused if the two angles match no stated setting exactly or the count is shorter than 19.5 s.")+"</li>"
    +"<li>"+L60("راجع عدّاتك من لوحة الجدول، وافتح لوحة الرسم والاستخراج بعد اكتمال العدّات العشرة: رسم ارتباطاتك الأربع مقابل فرق الزاويتين من معدلاتك، وخطوات حساب كل E من زوج معدلاته، وقيمتك S بعلامات CHSH، ومقارنتها بالحد الكلاسيكي 2 وبقيمة النموذج الكمومية في هذه الجلسة ونسبة الفرق والحكم مكتوبًا صراحة، ثم اضغط زر الإنهاء فيها.","Review your counts from the Table panel, and open the graph and extraction panel once all ten counts are complete: the graph of your four correlations against the angle difference from your rates, the steps computing each E from its pair of rates, your value S with the CHSH signs, its comparison with the classical bound of 2 and with the quantum model value of this session, the percentage difference and the verdict written plainly, then press the finish button in it.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L60("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L60("تستخرج الارتباط من زوج عدّين لا من عدّ واحد: قيمة E لكل إعداد هي الفرق بين معدل التوافقات عنده ومعدل عموديته مقسومًا على مجموعهما، فتكون موجبة حين تتفق الزاويتان تقريبًا وسالبة حين تتعاكسان، ولا توجد من معدل منفرد.","Extract a correlation from a pair of counts, not from one count: the value E of each setting is the difference between the coincidence rate there and the rate at its perpendicular, divided by their sum, so it is positive when the angles nearly agree and negative when they oppose, and it does not exist from a single rate.")+"</li>"
    +"<li>"+L60("تجمع الارتباطات الأربع بعلامات CHSH المعلنة، الأولى ناقص الثانية زائد الثالثة زائد الرابعة، فتحصل على قيمتك S من عدّاتك أنت وتحكم إن تجاوزت الحد الكلاسيكي 2 الذي لا تستطيع أي قصة متغيرات خفية محلية تخطيه.","Combine the four correlations with the stated CHSH signs, the first minus the second plus the third plus the fourth, so your value S comes from your own counts and you judge whether it passes the classical bound of 2, which no local hidden variable story can exceed.")+"</li>"
    +"<li>"+L60("تقرأ لماذا لا يعني تجاوز الحد رسالة أسرع من الضوء: عدّات مفردات كل محطة وحدها عشوائية تمامًا، والارتباط لا يظهر إلا عند مقارنة قائمتي النتائج لاحقًا، وعدّ الفترة الكاملة نفسها عند كل إعداد هو ما يجعل المعدلات قابلة للمقارنة.","Read why passing the bound does not mean a message faster than light: the singles counts at each station alone are completely random, the correlation appears only when the two lists of results are compared later, and counting the same full interval at every setting is what makes the rates comparable.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L60("مبدأ العمل","Principle of work")+"</h2><p>"
    +L60("زوج الفوتونات المتشابك يولد في حالة واحدة مشتركة لا تنفصل إلى حالتين منفردتين: إذا قاس الطرفان بالاتجاه نفسه اتفقت نتيجتاهما، وكل نتيجة منفردة عشوائية تمامًا. سأل بل: هل يستطيع أي نموذج يحمل فيه كل فوتون تعليمات مسبقة خفية لكل زاوية ممكنة أن يعيد إنتاج قوة هذه الارتباطات عند كل الزوايا معًا؟ الجواب لا، وسقفه هو متباينة CHSH: قيمة S لا تتجاوز 2 أبدًا، بينما تمنح ميكانيكا الكم حتى 2.83. العدّ الصادق على الخطة كاملة هو الحكم، وقيمتك S تخرج من معدلات توافقاتك أنت عند الإعدادات الثمانية المعلنة.","An entangled photon pair is born in one shared state that does not separate into two individual states: if both ends measure along the same direction their results agree, and each single result is completely random. Bell asked: can any model in which each photon carries hidden pre-set instructions for every possible angle reproduce the strength of these correlations at all angles together? The answer is no, and its ceiling is the CHSH inequality: the value S never exceeds 2, while quantum mechanics grants up to 2.83. Honest counting on the complete plan is the judge, and your value S comes from your own coincidence rates at the eight stated settings.")
    +'</p><div class="c60-formula" dir="ltr">E = (rate − rate⊥) / (rate + rate⊥) · S = E1 − E2 + E3 + E4 · |S| ≤ 2</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred60]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred60"));};});
  syncGate();
}
function hide60(){
  ["exp60Method","exp60Objectives","exp60Principle","exp60Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted60(curN60())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c60-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is60()){
    var ok=!!PRED60;
    btn.disabled=!ok;btn.classList.toggle("c60-locked",!ok);
    var note=document.getElementById("exp60LockNote");
    if(note)note.textContent=ok
      ?L60("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L60("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted60(curN60())){btn.disabled=false;btn.classList.remove("c60-locked");}
}
function flashPred(){
  var p=document.getElementById("exp60Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c60-flash");void p.offsetWidth;p.classList.add("c60-flash");
}
function choosePred(i){
  PRED60={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred60=PRED60;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred60=PRED60;}catch(e){}
  render60();
}
function exFromBench60(b){
  try{
    if(window.ORB_LAB_60&&typeof window.ORB_LAB_60.extract==="function")return window.ORB_LAB_60.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp60Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[60]:null;}catch(e){}
  if(rep){try{rep.pred60={i:PRED60.i,correct:PRED60.correct,choiceAr:PRED60.choiceAr,choiceEn:PRED60.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred60=PRED60;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench60(s.bench);
      if(ex&&ex.ok){
        meas=L60("نتيجتك المقاسة في الجلسة دي: ارتباطاتك الأربع من معدلات توافقاتك جاءت "+ex.E.map(function(v){return v.toFixed(3);}).join(" و")+"، فقيمتك S بعلامات CHSH هي "+ex.S.toFixed(3)+" مقابل الحد الكلاسيكي 2.000 وقيمة النموذج الكمومية في هذه الجلسة "+ex.Sm.toFixed(3)+" بنسبة فرق "+ex.errS.toFixed(1)+"٪، ومعدلا مفرداتك "+ex.singRateA.toFixed(1)+" عند أ و"+ex.singRateB.toFixed(1)+" عند ب لكل 20 ثانية.",
          "Your measured outcome in this session: your four correlations from your coincidence rates came out as "+ex.E.map(function(v){return v.toFixed(3);}).join(", ")+", so your value S with the CHSH signs is "+ex.S.toFixed(3)+" against the classical bound of 2.000 and the quantum model value of this session, "+ex.Sm.toFixed(3)+", a percentage difference of "+ex.errS.toFixed(1)+"%, with your singles rates "+ex.singRateA.toFixed(1)+" at A and "+ex.singRateB.toFixed(1)+" at B per 20 s.");
      }
    }
  }catch(e){}
  var verdict=PRED60.correct
    ?L60("والحكم على توقعك: اتفق مع طريقة الاستخراج فعلًا. الفرق بين المعدلين 240 ناقص 60 يساوي 180 ومجموعهما 300، فالارتباط 180 على 300 يساوي 0.600.",
      "Verdict on your prediction: it agrees with the extraction method. The difference of the two rates, 240 minus 60, is 180 and their sum is 300, so the correlation, 180 over 300, is 0.600.")
    :PRED60.i===1
    ?L60("والحكم على توقعك: قسمت الفرق على معدل الإعداد وحده، لكن مقام الارتباط هو مجموع المعدلين معًا: الإعداد وعموديته شريكان في القيمة، فالفرق 180 على المجموع 300 يعطي 0.600 لا 0.750.",
      "Verdict on your prediction: you divided the difference by the rate at the setting alone, but the denominator of the correlation is the sum of the two rates together: the setting and its perpendicular share the value, so the difference, 180, over the sum, 300, gives 0.600, not 0.750.")
    :L60("والحكم على توقعك: عكست ترتيب الطرح فانقلبت الإشارة. الارتباط هنا هو معدل الإعداد ناقص معدل عموديته على مجموعهما، 240 ناقص 60 على 300، فيعطي ‎+0.600 لا ‎-0.600، والإشارة الموجبة تعني أن الزاويتين تتفقان أكثر مما تتعاكسان.",
      "Verdict on your prediction: you reversed the subtraction, so the sign flipped. The correlation here is the rate at the setting minus the rate at its perpendicular, over their sum, 240 minus 60 over 300, giving +0.600, not -0.600, and the positive sign means the angles agree more than they oppose.");
  var div=document.createElement("div");
  div.className="c60-result";div.id="exp60Result";
  div.innerHTML="<b>"+L60("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED60.choiceEn:PRED60.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L60("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn60=btn.onclick;
    btn.onclick=function(){
      if(is60()&&!PRED60){flashPred();return;}
      var r=prevBtn60.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED60)LAB_SESSION.pred60=PRED60;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter60=enterLab;
    enterLab=function(){
      if(is60()&&!PRED60){try{render60();}catch(e){}flashPred();return;}
      return prevEnter60.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen60=openExp;
    openExp=function(n){
      var r=prevOpen60.apply(this,arguments);
      try{if(+n===60)render60();else hide60();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang60=applyLang;
    applyLang=function(l){
      var r=prevLang60.apply(this,arguments);
      try{if(is60())render60();else hide60();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp60=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp60.apply(this,arguments);
      try{if(exp&&exp.n===60&&PRED60)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is60())render60();}catch(e){}
})();
