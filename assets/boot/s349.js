
"use strict";
/* =====================================================================
   Exp 79 ONLY (Lab System V2, thirty-fourth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED79=null;
var PRED_Q={
  ar:"مقاومة مجهولة قيمتها 470 Ω، والضبط الصفري مؤكد والمؤشر على صفر أوم والطرفان مقصّران. أي مدى مضاعفة يجعل قياسها محسوبًا والمؤشر قريبًا من منتصف المقياس؟",
  en:"An unknown resistor has a value of 470 ohm, and the zero adjustment is confirmed with the needle on zero ohm and the leads shorted. Which multiplier range makes its measurement count, with the needle near the centre of the scale?"};
var PRED_OPTS=[
  {ar:"مدى ×10، فيقف المؤشر عند قراءة نحو 46.7 Ω على التدريج ويُحسب القياس",en:"The times 10 range, so the needle stands at a reading of about 46.7 ohm on the scale and the run counts"},
  {ar:"مدى ×100، فيقف المؤشر عند قراءة نحو 4.6 Ω ويُحسب القياس لأنه الأقرب إلى الصفر",en:"The times 100 range, so the needle stands at a reading of about 4.6 ohm and the run counts because it is closest to zero"},
  {ar:"مدى ×1، فيقف المؤشر عند أكبر قراءة على التدريج ويُحسب القياس",en:"The times 1 range, so the needle stands at the largest reading on the scale and the run counts"}];
function L79(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is79(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===79&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[79]));}catch(e){return false;}}
function isConverted79(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===78||n===79||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN79(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c79-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c79-opt'+(PRED79&&PRED79.i===i?" sel":"")+'" data-pred79="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L79("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L79("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c79-locknote" id="exp79LockNote"></p>';
}
function render79(){
  if(!is79()){hide79();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp79Method"),obj=mkCard("exp79Objectives"),princ=mkCard("exp79Principle"),pred=mkCard("exp79Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L79("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L79("لاحظ أجهزة المنصة: أفوميتر تناظري قرصه يحمل تدريج أوم أحمر معكوسًا غير خطي، صفره يمينًا ولانهايته يسارًا وقيمة منتصفه المطبوعة 20 Ω وفيه 40 تدريجًا صغيرًا يُقرأ إلى ربع تدريج، ومقبض ضبط صفري أسفل القرص، ومفتاح مدى دوّار بمواضع ×1 و×10 و×100 و×1000 مقاومته الداخلية على هذه المديات 20 و200 و2000 و20000 Ω على الترتيب، وصينية خمس مقاومات مجهولة، ومقبس قياس، ولوحة لمس الطرفين بالأصابع.","Note the apparatus of the bench: an analog avometer whose dial carries a reversed nonlinear red ohm scale, zero on the right and infinity on the left, its printed centre value 20 ohm and 40 minor divisions read to a quarter division; a zero adjustment knob below the dial; a rotary range switch with positions times 1, times 10, times 100 and times 1000, its internal resistance on these ranges being 20, 200, 2000 and 20000 ohm in order; a tray of five unknown resistors; a test socket; and a touch both ends finger pad.")+"</li>"
    +"<li>"+L79("ابدأ بالضبط الصفري: الطرفان مقصّران بسلك في مقبس القياس والمؤشر بعيد عن الصفر لأن بطارية الجهاز ضعفت. اسحب مقبض الضبط الصفري دائريًا، أو المس نصفه الأيمن أو الأيسر لخطوات دقيقة، حتى يقف المؤشر على علامة 0 Ω، ثم اضغط زر تأكيد الضبط الصفري. تخطي هذه الخطوة يترك إزاحة منهجية في كل قياس، فلا يُحسب أي قياس قبل تأكيدها.","Begin with the zero adjustment: the leads are shorted by a wire in the test socket and the needle stands away from zero because the battery of the instrument has weakened. Drag the zero adjustment knob in a circle, or tap its right or left half for fine steps, until the needle stands on the 0 ohm mark, then press the confirm zero adjustment button. Skipping this step leaves a systematic shift in every measurement, so no run counts before it is confirmed.")+"</li>"
    +"<li>"+L79("ركّب مجهولة بالضغط عليها في الصينية، واختر مدى المضاعفة بمفتاح المدى الدوّار: المدى المناسب هو الذي يضع المؤشر قرب منتصف المقياس، لا مزاحمًا في طرفه الأيسر المضغوط ولا ملتصقًا بالصفر يمينًا. المس المقاومة المركبة في المقبس لتوصيلها، واقرأ موضع المؤشر على تدريج الأوم، ثم اضغط «تسجيل القراءة وحساب المقاومة» فيُلتقط موضع المؤشر كما يعرض بالضبط وتُحسب المقاومة بضرب قراءة التدريج في مضاعف المدى.","Fit an unknown by tapping it in the tray, and choose the multiplier range with the rotary range switch: the suitable range is the one that puts the needle near the centre of the scale, neither crowded in its compressed left end nor pressed against zero on the right. Tap the fitted resistor in the socket to connect it, read the position of the needle on the ohm scale, then press Record the reading and compute the resistance, and the position of the needle is captured exactly as displayed and the resistance is computed by multiplying the scale reading by the range multiplier.")+"</li>"
    +"<li>"+L79("انتبه لبوابات الصدق: قياس بضبط صفري غير مؤكد مستبعد، وقياس يقف مؤشره خارج نافذة الانحراف الصادقة، تحت ربع الانحراف الكامل أو فوق أربعة أخماسه، مستبعد والمطلوب تغيير المدى خطوة نحو المنتصف، وقياس تلمس فيه الطرفين معًا على مقاومة كبيرة مستبعد لأن مقاومة جسمك دخلت على التوازي، فاترك لوحة لمس الطرفين مطفأة في أي قياس رسمي.","Mind the honesty gates: a run with the zero adjustment unconfirmed is excluded; a run whose needle stands outside the honest deflection window, below a quarter of full deflection or above four fifths of it, is excluded and what is required is to change the range one step toward the centre; and a run in which you touch both terminals together on a large resistance is excluded because your body resistance entered in parallel, so leave the touch both ends pad off in any formal measurement.")+"</li>"
    +"<li>"+L79("كرر اختيار المجهولة والمدى والتوصيل والتسجيل حتى تحصل على 4 قياسات محسوبة على الأقل لأربع مجهولات مختلفة. ثم افتح لوحة الرسم والاستخراج: لكل مجهولة قراءتك في مضاعف مداها هي مقاومتك المقاسة، وتُقارن بقيمتها الحقيقية التي تُكشف هناك فقط، ونتيجتك متوسط نسب الخطأ ودقتك المتوسطة، ثم اضغط زر الإنهاء.","Repeat choosing the unknown, the range, connecting and recording until you have at least 4 counted runs for four different unknowns. Then open the graph and extraction panel: for every unknown your reading times its range multiplier is your measured resistance, compared with its true value, which is revealed there only, and your result is the mean of the percentage errors and your mean accuracy, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L79("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L79("تقرأ مقياس أوم معكوسًا غير خطي بصدق: الصفر يمينًا واللانهاية يسارًا والتدريجات تتزاحم عند الطرف العالي، وقيمة منتصف المقياس المطبوعة 20 Ω هي المقاومة الداخلية نفسها على المدى المختار، والمقاومة المجهولة هي قراءة التدريج في مضاعف المدى.","Read a reversed nonlinear ohm scale honestly: zero on the right, infinity on the left and the divisions crowding at the high end, the printed centre-scale value of 20 ohm is the internal resistance itself on the chosen range, and the unknown resistance is the scale reading times the range multiplier.")+"</li>"
    +"<li>"+L79("تعاير الجهاز قبل أن تثق به: بطارية الأومميتر تضعف مع العمر فلا يبلغ المؤشر الصفر عند تقصير الطرفين، ومقبض الضبط الصفري يعوّض ذلك، وتخطيه يزيح كل القياسات إزاحة منهجية واحدة لا يزيلها التكرار ولا المتوسط.","Calibrate the instrument before trusting it: the ohmmeter battery weakens with age so the needle no longer reaches zero when the leads are shorted, the zero adjustment knob compensates for that, and skipping it shifts every measurement by one systematic shift that neither repetition nor averaging removes.")+"</li>"
    +"<li>"+L79("تربط اختيار المدى بدقة القراءة وبصدقها: القراءة الصادقة قرب منتصف المقياس داخل نافذة الانحراف المعلنة، والمدى الخاطئ يزحم المؤشر في الطرف المضغوط أو يلصقه بالصفر، ولمس الطرفين معًا يدخل مقاومة جسمك على التوازي فيفسد قياس المقاومات الكبيرة.","Tie the choice of range to the accuracy and honesty of the reading: the honest reading is taken near the centre of the scale inside the stated deflection window, the wrong range crowds the needle into the compressed end or presses it against zero, and touching both terminals together brings your body resistance in parallel and spoils the measurement of large resistances.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L79("مبدأ العمل","Principle of work")+"</h2><p>"
    +L79("قسم الأومميتر في الأفوميتر دائرة تسلسلية بسيطة: بطارية داخلية ومقاومة داخلية وملف المؤشر والمقاومة المجهولة كلها على التوالي، فيمر تيار يساوي جهد البطارية على مجموع المقاومة الداخلية والمجهولة. حين تكون المجهولة صفرًا والطرفان مقصّران يمر أكبر تيار فينحرف المؤشر انحرافًا كاملًا إلى أقصى اليمين، ولهذا يقع الصفر أوم يمينًا، وحين تكبر المجهولة يقل التيار فيرجع المؤشر يسارًا حتى اللانهاية عند الطرف المفتوح. وكسر الانحراف يساوي المقاومة الداخلية على مجموعها مع المجهولة، علاقة كسرية غير خطية تتسع بها التدريجات قرب الصفر وتتزاحم عند الطرف العالي، وعند انحراف نصف كامل تكون المجهولة مساوية للمقاومة الداخلية نفسها، فمنتصف المقياس المطبوع 20 Ω هو المقاومة الداخلية على المدى المختار، والمديات تغيّر المقاومة الداخلية نفسها فتنتقل معها نافذة القياس الدقيق.",
    "The ohmmeter section of the avometer is a simple series circuit: an internal battery, an internal resistance, the coil of the needle and the unknown resistance, all in series, so a current passes equal to the battery voltage over the sum of the internal and unknown resistances. When the unknown is zero and the leads are shorted the largest current passes and the needle deflects fully to the far right, which is why zero ohm sits on the right, and as the unknown grows the current falls and the needle moves back leftward to infinity at the open end. The deflection fraction equals the internal resistance over its sum with the unknown, a fractional nonlinear relation that spreads the divisions near zero and crowds them at the high end, and at half full deflection the unknown equals the internal resistance itself, so the printed centre of the scale, 20 ohm, is the internal resistance on the chosen range, and the ranges change the internal resistance itself, so the window of accurate measurement moves with them.")
    +'</p><div class="c79-formula" dir="ltr">Rx = S × M · f = Ri/(Ri + Rx) · Ri = 20 × M Ω</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred79]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred79"));};});
  syncGate();
}
function hide79(){
  ["exp79Method","exp79Objectives","exp79Principle","exp79Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted79(curN79())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c79-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is79()){
    var ok=!!PRED79;
    btn.disabled=!ok;btn.classList.toggle("c79-locked",!ok);
    var note=document.getElementById("exp79LockNote");
    if(note)note.textContent=ok
      ?L79("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L79("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted79(curN79())){btn.disabled=false;btn.classList.remove("c79-locked");}
}
function flashPred(){
  var p=document.getElementById("exp79Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c79-flash");void p.offsetWidth;p.classList.add("c79-flash");
}
function choosePred(i){
  PRED79={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred79=PRED79;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred79=PRED79;}catch(e){}
  render79();
}
function exFromBench79(b){
  try{
    if(window.ORB_LAB_79&&typeof window.ORB_LAB_79.extract==="function")return window.ORB_LAB_79.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp79Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[79]:null;}catch(e){}
  if(rep){try{rep.pred79={i:PRED79.i,correct:PRED79.correct,choiceAr:PRED79.choiceAr,choiceEn:PRED79.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred79=PRED79;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench79(s.bench);
      if(ex&&ex.ok){
        meas=L79("نتيجتك المقاسة في الجلسة دي: متوسط نسبة خطأ قياساتك المحسوبة على "+ex.per.length+" مجهولات مختلفة جاء "+ex.meanErr.toFixed(2)+" بالمئة، ودقتك المتوسطة "+ex.acc.toFixed(2)+" بالمئة ضد القيم الحقيقية، وكل قياس فيها قراءة مؤشر التقطتها بنفسك على تدريج الأوم مضروبة في مضاعف مداها.",
          "Your measured outcome in this session: the mean percentage error of your counted runs over "+ex.per.length+" different unknowns came out as "+ex.meanErr.toFixed(2)+" percent, and your mean accuracy "+ex.acc.toFixed(2)+" percent against the true values, every run in it a needle reading you captured yourself on the ohm scale, multiplied by its range multiplier.");
      }
    }
  }catch(e){}
  var verdict=PRED79.correct
    ?L79("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. على مدى ×10 المقاومة الداخلية 200 Ω، فكسر الانحراف لمجهولة 470 Ω يساوي 200 على 670 أي نحو 0.30، داخل نافذة الانحراف الصادقة بين الربع وأربعة الأخماس وقريبًا من المنتصف، فيقف المؤشر عند قراءة نحو 46.7 Ω وتُحسب المقاومة 467 Ω تقريبًا. المدى المناسب هو الذي يجعل المجهولة قريبة من المقاومة الداخلية على ذلك المدى.",
      "Verdict on your prediction: it agrees with the law of the bench. On the times 10 range the internal resistance is 200 ohm, so the deflection fraction for a 470 ohm unknown is 200 over 670, about 0.30, inside the honest deflection window between a quarter and four fifths and near the centre, so the needle stands at a reading of about 46.7 ohm and the resistance computes to about 467 ohm. The suitable range is the one that makes the unknown close to the internal resistance on that range.")
    :PRED79.i===1
    ?L79("والحكم على توقعك: مدى ×100 لا يحسب هذا القياس. مقاومته الداخلية 2000 Ω، فكسر الانحراف يساوي 2000 على 2470 أي نحو 0.81، فوق أربعة أخماس الانحراف الكامل، فيقف المؤشر ملتصقًا بالصفر يمينًا عند قراءة نحو 4.6 Ω حيث أي خطأ صغير في موضعه نسبة كبيرة من القراءة، وتستبعده البوابة. المدى الصحيح ×10، حيث كسر الانحراف نحو 0.30 قرب المنتصف.",
      "Verdict on your prediction: the times 100 range does not count this run. Its internal resistance is 2000 ohm, so the deflection fraction is 2000 over 2470, about 0.81, above four fifths of full deflection, and the needle stands pressed against zero on the right at a reading of about 4.6 ohm, where any small error in its position is a large fraction of the reading, and the gate excludes it. The right range is times 10, where the deflection fraction is about 0.30, near the centre.")
    :L79("والحكم على توقعك: مدى ×1 لا يحسب هذا القياس. مقاومته الداخلية 20 Ω فقط، فكسر الانحراف يساوي 20 على 490 أي نحو 0.04، تحت ربع الانحراف الكامل، فيقف المؤشر في الطرف الأيسر المضغوط حيث تتزاحم التدريجات حتى تكاد تنطبق وتصير القراءة تخمينًا، وتستبعده البوابة. أكبر قراءة على التدريج ليست أدق قياس؛ المدى الصحيح ×10، حيث كسر الانحراف نحو 0.30 قرب المنتصف.",
      "Verdict on your prediction: the times 1 range does not count this run. Its internal resistance is only 20 ohm, so the deflection fraction is 20 over 490, about 0.04, below a quarter of full deflection, and the needle stands in the compressed left end where the divisions crowd until they nearly coincide and the reading becomes a guess, and the gate excludes it. The largest reading on the scale is not the most accurate measurement; the right range is times 10, where the deflection fraction is about 0.30, near the centre.");
  var div=document.createElement("div");
  div.className="c79-result";div.id="exp79Result";
  div.innerHTML="<b>"+L79("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED79.choiceEn:PRED79.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L79("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn79=btn.onclick;
    btn.onclick=function(){
      if(is79()&&!PRED79){flashPred();return;}
      var r=prevBtn79.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED79)LAB_SESSION.pred79=PRED79;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter79=enterLab;
    enterLab=function(){
      if(is79()&&!PRED79){try{render79();}catch(e){}flashPred();return;}
      return prevEnter79.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen79=openExp;
    openExp=function(n){
      var r=prevOpen79.apply(this,arguments);
      try{if(+n===79)render79();else hide79();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang79=applyLang;
    applyLang=function(l){
      var r=prevLang79.apply(this,arguments);
      try{if(is79())render79();else hide79();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp79=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp79.apply(this,arguments);
      try{if(exp&&exp.n===79&&PRED79)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is79())render79();}catch(e){}
})();
