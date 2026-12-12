
"use strict";
/* =====================================================================
   Exp 19 ONLY (Lab System V2, twenty-sixth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED19=null;
var PRED_Q={
  ar:"على هذه المنصة رُكّبت عينة مصباح مقاومتها 12 Ω (وهي قيمة داخل نطاق توليد المنصة نفسه)، وأُغلق مفتاح السكين، وضُبطت بكرة المصدر على 6.0 V: عرض الفولتميتر 6.0 V والأميتر 0.50 A، فحسب زر التسجيل قدرة الصف 3.0 W من قراءتيك. أُديرت البكرة بعد ذلك إلى 12.0 V، ضعف الجهد بالضبط، على المصباح نفسه. ما القدرة التي يحسبها الصف الجديد من شاشتيه؟",
  en:"On this bench a lamp sample of resistance 12 Ω is fitted (a value inside the bench's own generator range), the knife switch is closed, and the supply knob is set to 6.0 V: the voltmeter shows 6.0 V and the ammeter 0.50 A, so the record button computed the row's power as 3.0 W from your two readings. The knob is then turned to 12.0 V, exactly double the voltage, on the same lamp. What power does the new row compute from its two displays?"};
var PRED_OPTS=[
  {ar:"القدرة الجديدة 12.0 W",en:"The new power is 12.0 W"},
  {ar:"القدرة الجديدة 6.0 W",en:"The new power is 6.0 W"},
  {ar:"القدرة الجديدة 3.0 W",en:"The new power is 3.0 W"}];
function L19(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is19(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===19&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[19]));}catch(e){return false;}}
function isConverted19(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN19(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c19-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c19-opt'+(PRED19&&PRED19.i===i?" sel":"")+'" data-pred19="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L19("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L19("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c19-locknote" id="exp19LockNote"></p>';
}
function render19(){
  if(!is19()){hide19();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp19Method"),obj=mkCard("exp19Objectives"),princ=mkCard("exp19Principle"),pred=mkCard("exp19Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L19("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L19("لاحظ أجهزة المنصة: صينية أعلى يسار المشهد عليها ثلاث عينات مصابيح، والمصباح المركب على لوحته أعلى يمين المشهد وجهده المقنن المعلن 12 فولت، ومفتاح سكين في الخط الرئيسي يبدأ مفتوحًا، ومصدر تيار مستمر ببكرة جهد وشاشة رقمية، وفولتميتر رقمي موصول عبر المصباح وحده بدقة 0.1 فولت، وأميتر رقمي موصول على التوالي بدقة 0.02 أمبير.","Note the apparatus of the bench: a tray at the top left of the scene with three lamp samples, the fitted lamp on its board at the top right with its stated rated voltage of 12 V, a knife switch in the main line that starts open, a DC supply with a voltage knob and a digital display, a digital voltmeter wired across the lamp alone at 0.1 V resolution, and a digital ammeter wired in series at 0.02 A resolution.")+"</li>"
    +"<li>"+L19("المس شفرة مفتاح السكين في المشهد لإغلاق الدائرة: ما دام مفتوحًا تبقى الشاشتان عند الصفر ويبقى المصباح باردًا ولا يمكن تسجيل أي قراءة.","Tap the blade of the knife switch in the scene to close the circuit: while it is open, both displays rest at zero, the lamp stays cold and no reading can be recorded.")+"</li>"
    +"<li>"+L19("اسحب بكرة جهد المصدر بحركة دائرية إلى جهد تختاره، واقرأ الجهد على شاشة الفولتميتر والتيار على شاشة الأميتر: هما القراءتان اللتان سيلتقطهما زر التسجيل.","Drag the supply voltage knob in a circle to a voltage you choose, and read the voltage on the voltmeter display and the current on the ammeter display: they are the two readings the record button will capture.")+"</li>"
    +"<li>"+L19("اضغط «تسجيل القراءة»: يحسب الصف القدرة P من حاصل ضرب قراءتيك المعروضتين ومربع الجهد V² من قراءة الجهد، وتظهر نقطة الصف على الرسم فورًا. ولا تُقبل قراءة يقل التيار المعروض فيها عن 0.30 أمبير.","Press «Record reading»: the row computes the power P from the product of your two displayed readings and the voltage squared V² from your voltage reading, and the row's point appears on the graph at once. A reading whose displayed current is below 0.30 A is not accepted.")+"</li>"
    +"<li>"+L19("غيّر موضع البكرة وكرر القياس حتى تسجل قراءات عند 5 جهود مختلفة على الأقل موزعة على مدى القياس كله: قراءة عند 7.5 فولت أو أقل وقراءة عند 14 فولت أو أكثر وبعضها قريب من الجهد المقنن 12 فولت.","Move the knob and repeat the measurement until you have recorded readings at at least 5 different voltages spread over the whole measurement range: a reading at 7.5 V or less, a reading at 14 V or more, and some of them close to the rated voltage of 12 V.")+"</li>"
    +"<li>"+L19("انزل إلى قسم الرسم والاستخراج: اقرأ ميل خط أفضل مطابقة للقدرة مقابل مربع الجهد، فمقاومتك المستخرجة هي مقلوب الميل، وقارنها بالمقاومة المقبولة، ولاحظ قدرة المصباح المتنبأ بها عند جهده المقنن من خطك مقابل قدرته المقننة الحقيقية، ثم اضغط زر الإنهاء لحفظ نتيجتك. إكمال أي عينة واحدة من العينات الثلاث يحقق هدف التجربة، ولكل عينة جدولها ورسمها المحفوظة عند التبديل.","Go down to the graph and extraction section: read the slope of the best fit line of power against voltage squared, for your extracted resistance is the reciprocal of the slope; compare it with the accepted resistance, and note the power predicted for the lamp at its rated voltage from your line against its true rated power, then press the finish button to save your result. Completing any one of the three samples achieves the goal of the experiment, and each sample keeps its own table and graph when you switch.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L19("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L19("تبني قانون القدرة من قراءاتك أنت: قدرة كل صف هي حاصل ضرب قراءتيك المعروضتين على شاشتي الفولتميتر والأميتر في لحظة التسجيل، فلا رقم في جدولك جاهز ولا محسوب من قيمة مخفية، ولهذا يخرج ميل خطك من قياساتك وحدها.","Build the power law from your own readings: the power of every row is the product of your two displayed readings on the voltmeter and ammeter at the instant of recording, so no number in your table is ready-made or computed from a hidden value, and that is why the slope of your line comes out of your measurements alone.")+"</li>"
    +"<li>"+L19("تكتشف لماذا يحرّر تربيع الجهد الخط المستقيم: القدرة تتناسب مع مربع الجهد لأن التيار نفسه يكبر مع الجهد، فرسم P مقابل V² يحوّل العلاقة التربيعية إلى خط ميله مقلوب المقاومة، فتستخرج مقاومة المصباح المخفية من ميل خطك، وتتنبأ من الخط نفسه بقدرة المصباح عند جهده المقنن 12 فولت.","Discover why squaring the voltage frees the straight line: the power is proportional to the voltage squared because the current itself grows with the voltage, so plotting P against V² turns the quadratic relation into a line whose slope is the reciprocal of the resistance; you extract the lamp's hidden resistance from the slope of your line, and predict from that same line the lamp's power at its rated voltage of 12 V.")+"</li>"
    +"<li>"+L19("تشغّل المنصة بترتيبها وتحترم بواباتها: لا تسجيل والمفتاح مفتوح، ولا قراءة بتيار معروض أصغر من 0.30 أمبير لأن دقة الأميتر 0.02 أمبير تهيمن على خطأ حاصل الضرب عند التيارات الصغيرة، والاستخراج يحتاج 5 جهود مختلفة موزعة على المدى كله. وبهذا الانضباط يعيد المتعلم المثالي إنتاج المقاومة بخطأ لا يتجاوز 3.25 بالمئة على فضاء التوليد كله.","Work the bench in its order and respect its gates: no recording while the switch is open, no reading with a displayed current below 0.30 A because the ammeter's 0.02 A resolution dominates the error of the product at small currents, and the extraction needs 5 different voltages spread over the whole range. With that discipline, a perfect learner reproduces the resistance with an error of at most 3.25 percent over the whole generation space.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L19("مبدأ العمل","Principle of work")+"</h2><p>"
    +L19("القدرة الكهربائية هي معدل تحوّل الطاقة داخل الجهاز إلى حرارة وضوء: حين يمر تيار I في جهاز بين طرفيه جهد V تتحول الطاقة بمعدل P يساوي V في I. والمصباح هنا مقاومة ثابتة R، فيعطي قانون أوم I تساوي V مقسومة على R، وتصبح القدرة هي مربع الجهد مقسومًا على المقاومة: مضاعفة الجهد تضاعف القدرة أربع مرات لا مرتين، لأن الجهد والتيار يكبران معًا. فإذا رسمت قدرتك المحسوبة من قراءاتك مقابل مربع الجهد خرج خط مستقيم ميله مقلوب المقاومة، ومن هذا الميل وحده تأتي مقاومة المصباح المخفية، ومن الخط نفسه تأتي قدرته المتنبأ بها عند أي جهد، وأهمها جهده المقنن المعلن 12 فولت.",
    "Electrical power is the rate at which energy is converted inside the device into heat and light: when a current I passes through a device with a voltage V across it, energy is converted at the rate P, equal to V times I. The lamp here is a fixed resistance R, so Ohm's law gives I equal to V divided by R, and the power becomes the voltage squared divided by the resistance: doubling the voltage multiplies the power by four, not by two, because the voltage and the current grow together. So if you plot your power, computed from your readings, against the voltage squared, a straight line comes out whose slope is the reciprocal of the resistance; from that slope alone comes the lamp's hidden resistance, and from the same line its power predicted at any voltage, above all at its stated rated voltage of 12 V.")
    +'</p><div class="c19-formula" dir="ltr">P = V · I = V² / R</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred19]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred19"));};});
  syncGate();
}
function hide19(){
  ["exp19Method","exp19Objectives","exp19Principle","exp19Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted19(curN19())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c19-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is19()){
    var ok=!!PRED19;
    btn.disabled=!ok;btn.classList.toggle("c19-locked",!ok);
    var note=document.getElementById("exp19LockNote");
    if(note)note.textContent=ok
      ?L19("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L19("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted19(curN19())){btn.disabled=false;btn.classList.remove("c19-locked");}
}
function flashPred(){
  var p=document.getElementById("exp19Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c19-flash");void p.offsetWidth;p.classList.add("c19-flash");
}
function choosePred(i){
  PRED19={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred19=PRED19;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred19=PRED19;}catch(e){}
  render19();
}
function exFromBench19(b){
  try{
    if(window.ORB_LAB_19&&typeof window.ORB_LAB_19.extract==="function")return window.ORB_LAB_19.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp19Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[19]:null;}catch(e){}
  if(rep){try{rep.pred19={i:PRED19.i,correct:PRED19.correct,choiceAr:PRED19.choiceAr,choiceEn:PRED19.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred19=PRED19;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench19(s.bench);
      if(ex&&ex.ok&&ex.doneSample){
        var r=ex.doneSample;
        meas=L19("نتيجتك المقاسة في الجلسة دي: سجلت "+r.rows+" قراءة عند "+r.distinct+" جهود مختلفة على العينة "+(r.ix+1)+"، فجاءت مقاومة مصباحك المستخرجة من ميل خطك "+r.Rfit.toFixed(2)+" Ω بنسبة خطأ "+r.pctErr.toFixed(1)+"٪، وقدرة المصباح المتنبأ بها عند جهده المقنن 12 V من خطك نفسه "+r.pPred.toFixed(1)+" W مقابل قدرته المقننة الحقيقية "+r.pTrue.toFixed(1)+" W.",
          "Your measured outcome in this session: you recorded "+r.rows+" readings at "+r.distinct+" different voltages on sample "+(r.ix+1)+", and your lamp resistance extracted from the slope of your line came out as "+r.Rfit.toFixed(2)+" Ω, a percentage error of "+r.pctErr.toFixed(1)+"%, with the lamp power predicted at its rated voltage of 12 V from your own line at "+r.pPred.toFixed(1)+" W against its true rated power of "+r.pTrue.toFixed(1)+" W.");
      }
    }
  }catch(e){}
  var verdict=PRED19.correct
    ?L19("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. القدرة تساوي مربع الجهد على المقاومة، فمضاعفة الجهد من 6.0 إلى 12.0 V تضاعف القدرة أربع مرات: عند 12.0 V يعرض الأميتر 1.00 A فيحسب الصف 12.0 في 1.00 يساوي 12.0 W، وهو القانون نفسه الذي تحسب به المنصة قدرة كل صف من قراءتيه.",
      "Verdict on your prediction: it agrees with the law of the bench. The power equals the voltage squared over the resistance, so doubling the voltage from 6.0 to 12.0 V multiplies the power by four: at 12.0 V the ammeter shows 1.00 A, so the row computes 12.0 times 1.00 equals 12.0 W, the same law by which the bench computes the power of every row from its two readings.")
    :PRED19.i===1
    ?L19("والحكم على توقعك: 6.0 W هي خطأ التناسب الخطي، أي الظن أن القدرة تكبر بنسبة الجهد وحده: التيار يكبر هو الآخر مع الجهد بالمعدل نفسه، فالقدرة حاصل ضرب عاملين يكبران معًا، أي مربع الجهد على المقاومة، فمضاعفة الجهد تضاعفها أربع مرات إلى 12.0 W لا مرتين.",
      "Verdict on your prediction: 6.0 W is the linear proportionality mistake, thinking the power grows in the ratio of the voltage alone: the current grows with the voltage at the same rate too, so the power is the product of two factors that grow together, that is the voltage squared over the resistance, and doubling the voltage multiplies it by four, to 12.0 W, not by two.")
    :L19("والحكم على توقعك: 3.0 W هي خطأ بقاء القدرة ثابتة، أي نسيان أن التيار يتغير مع الجهد: على المصباح نفسه التيار عند 12.0 V هو 1.00 A لا 0.50 A، لأن التيار يساوي الجهد على المقاومة، فالصف الجديد يحسب 12.0 في 1.00 يساوي 12.0 W.",
      "Verdict on your prediction: 3.0 W is the unchanged power mistake, forgetting that the current changes with the voltage: on the same lamp the current at 12.0 V is 1.00 A, not 0.50 A, because the current equals the voltage over the resistance, so the new row computes 12.0 times 1.00 equals 12.0 W.");
  var div=document.createElement("div");
  div.className="c19-result";div.id="exp19Result";
  div.innerHTML="<b>"+L19("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED19.choiceEn:PRED19.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L19("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn19=btn.onclick;
    btn.onclick=function(){
      if(is19()&&!PRED19){flashPred();return;}
      var r=prevBtn19.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED19)LAB_SESSION.pred19=PRED19;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter19=enterLab;
    enterLab=function(){
      if(is19()&&!PRED19){try{render19();}catch(e){}flashPred();return;}
      return prevEnter19.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen19=openExp;
    openExp=function(n){
      var r=prevOpen19.apply(this,arguments);
      try{if(+n===19)render19();else hide19();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang19=applyLang;
    applyLang=function(l){
      var r=prevLang19.apply(this,arguments);
      try{if(is19())render19();else hide19();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp19=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp19.apply(this,arguments);
      try{if(exp&&exp.n===19&&PRED19)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is19())render19();}catch(e){}
})();
