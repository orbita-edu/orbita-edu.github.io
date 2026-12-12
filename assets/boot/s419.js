
"use strict";
/* =====================================================================
   Exp 3 ONLY (Lab System V2, forty-eighth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED3=null;
var PRED_Q={
  ar:"مثال عددي على طريقة استخراج هذه المنصة نفسها: من صفوفك خرج خط ارتفاع الحرارة ΔT مقابل الطاقة Q مارًا بنقطة الأصل ميله 0.0080 K/J، وكتلة عينتك التي قرأتها على الميزان 0.250 كجم. ما قيمة الحرارة النوعية c التي تخرجها العلاقة المعلنة على المنصة من هذا الميل وهذه الكتلة؟",
  en:"A numerical example on this bench's own extraction method: from your rows, the line of temperature rise ΔT against energy Q through the origin came out with slope 0.0080 K/J, and the mass of your sample that you read on the balance is 0.250 kg. What specific heat c does the stated relation on the bench give from this slope and this mass?"};
var PRED_OPTS=[
  {ar:"نحو 500 J/(kg·K): الحرارة النوعية هي مقلوب حاصل ضرب الكتلة في الميل، أي 1 مقسومة على (0.250 في 0.0080) تساوي 1 على 0.0020",en:"About 500 J/(kg·K): the specific heat is the reciprocal of the mass times the slope, that is 1 divided by (0.250 times 0.0080), which is 1 over 0.0020"},
  {ar:"نحو 125 J/(kg·K): الحرارة النوعية هي مقلوب الميل وحده، أي 1 مقسومة على 0.0080",en:"About 125 J/(kg·K): the specific heat is the reciprocal of the slope alone, that is 1 divided by 0.0080"},
  {ar:"نحو 0.50 J/(kg·K): الحرارة النوعية هي 1 مقسومة على (250 في 0.0080) بكتلة العينة بالجرام كما قرأتها على الميزان",en:"About 0.50 J/(kg·K): the specific heat is 1 divided by (250 times 0.0080), with the sample mass in grams as you read it on the balance"}];;
function L3(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is3(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===3);}catch(e){return false;}}
function isConverted3(n){return n===3||n===2||n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===78||n===79||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===33||n===34||n===35||n===37||n===51||n===53||n===54||n===55||n===56||n===57||n===58||n===60||n===97||n===100||n===4||n===5||n===10;}
function curN3(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c3-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c3-opt'+(PRED3&&PRED3.i===i?" sel":"")+'" data-pred3="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L3("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L3("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c3-locknote" id="exp3LockNote"></p>';
}
function render3(){
  if(!is3()){hide3();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp3Method"),obj=mkCard("exp3Objectives"),princ=mkCard("exp3Principle"),pred=mkCard("exp3Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L3("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L3("لاحظ أجهزة المنصة: مسعر في صندوق عازل فيه سخان غاطس، وترمومتر مرسوم بمقياس درجة واحدة وشريط مكبر بجانبه، وميزان قرصي مرسوم أصغر تدريج فيه 5 جم، ومصدر طاقة مرسوم فيه مفتاح متأرجح ولمبة وشاشة تعرض القدرة الثابتة المعلنة P = 24 W وزمن التسخين الواقف، وقرص زمن يدور من 20 إلى 200 ثانية بخطوات 5 ثوانٍ ووسادتا خطوة ووسادة تسخين، وصينية عينات أعلى المشهد فيها المعادن الأربعة: ألومنيوم ونحاس وحديد ونحاس أصفر. لكل معدن عينة واحدة ثابتة الكتلة طوال الجلسة وحرارة نوعية خاصة مخفية حتى الاستخراج، وصفوف كل معدن محفوظة، وإكمال معدن واحد يكفي.","Note the apparatus of the bench: a calorimeter in an insulating box with an immersion heater, a drawn thermometer with one degree graduations and a magnified strip beside it, a drawn dial balance whose least count is 5 g, a drawn power supply with a rocker switch, a lamp and a screen showing the fixed stated power P = 24 W and the standing heating time, a time knob turning from 20 to 200 seconds in 5 second steps with two step pads and a heater pad, and a sample tray at the top of the scene holding the four metals: aluminium, copper, iron and brass. Each metal has one sample of fixed mass for the whole session and its own specific heat, hidden until the extraction, every metal's rows are kept, and completing one metal is enough.")+"</li>"
    +"<li>"+L3("اختر عينة المعدن بلمس خليتها على صينية العينات، فلكل معدن صفوفه وكتلة عينته المحفوظة كما تركتها. ثم شغّل مصدر الطاقة بلمس مفتاحه المتأرجح حتى تضيء لمبته: ما دام مطفأ فقرص الزمن ووسادة السخان لا يعملان والتسجيل متوقف.","Choose a metal sample by tapping its cell on the sample tray, for every metal keeps its rows and its sample mass exactly as you left them. Then switch the power supply on by tapping its rocker switch until its lamp lights: while it is off, the time knob and the heater pad do not work and recording is paused.")+"</li>"
    +"<li>"+L3("اقرأ كتلة العينة عند إبرة الميزان القرصي المرسوم وحرارتها الابتدائية من قمة عمود الترمومتر ودقّقها على الشريط المكبر. اختر زمن التسخين بسحب قرص الزمن دائريًا أو بوسادتي خطوته، فالطاقة المسلمة هي Q تساوي 24 في الزمن. المس وسادة التسخين: تُحفظ الحرارة الابتدائية الواقفة على شاشة المصدر ويصعد عمود الترمومتر حتى يستقر عند الحرارة النهائية فاقرأها على الشريط المكبر.","Read the sample mass at the needle of the drawn dial balance and its initial temperature from the top of the thermometer column, checking it on the magnified strip. Choose the heating time by dragging the time knob round or with its two step pads, for the energy delivered is Q equal to 24 times the time. Tap the heater pad: the standing initial temperature is held on the supply screen and the thermometer column climbs until it settles at the final temperature, which you read on the magnified strip.")+"</li>"
    +"<li>"+L3("اضغط تسجيل الصف فيُختم الصف بالكتلة الواقفة على الميزان والزمن الواقف على القرص والحرارتين الواقفتين نفسيهما، ويُحسب Q وΔT منهما. لا يُسجَّل صف بارتفاع حرارة أقل من 15 درجة، فاختر أزمنة طويلة بما يكفي، وكرر على المعدن نفسه حتى تجمع 5 تشغيلات على الأقل بطاقات مختلفة: تكرار الزمن نفسه لا يضيف طاقة مختلفة إلى بوابة الاستخراج.","Press Record row, and the row is stamped with the mass standing on the balance, the time standing on the knob and the two standing temperatures themselves, with Q and ΔT computed from them. No row is recorded with a temperature rise below 15 degrees, so choose long enough times, and repeat on the same metal until you have at least 5 runs at different energies: repeating the same time adds no different energy to the extraction gate.")+"</li>"
    +"<li>"+L3("راجع صفوفك من لوحة الجدول، وافتح لوحة الرسم والاستخراج: رسم ΔT مقابل Q مع خط أفضل مطابقة يمر بنقطة الأصل وخطوة الميل بأرقامك، والحرارة النوعية c التي استخرجتها من 1 على (الكتلة في الميل) مقابل المقبولة لمعدنك ونسبة خطئك، ثم اضغط زر الإنهاء فيها.","Review your rows from the Table panel, and open the graph and extraction panel: the graph of ΔT against Q with the best fit line through the origin and the slope step in your own numbers, your extracted specific heat c from 1 over (mass times slope) against the accepted value for your metal and your percentage error, then press the finish button in it.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L3("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L3("تستخرج ثابتًا فيزيائيًا خفيًا من ميل خط: خط ارتفاع الحرارة ضد الطاقة يمر بنقطة الأصل لأن طاقة صفرًا تعني ارتفاعًا صفرًا، وميله هو 1 على (m في c)، فقياس c هو قياس ميل خط ترسمه نقاطك أنت مع كتلة عينتك، لا قراءة رقم جاهز.","Extract a hidden physical constant from the slope of a line: the line of temperature rise against energy passes through the origin because zero energy means a zero rise, and its slope is 1 over (m times c), so measuring c is measuring the slope of a line drawn by your own points together with your sample mass, not reading a ready-made number.")+"</li>"
    +"<li>"+L3("تربط الحرارة النوعية بسرعة التسخين: لنفس الكتلة ونفس الطاقة ترتفع حرارة المعدن الأصغر حرارة نوعية أكثر، لكن عينات المنصة كتلها مختلفة، فالارتفاع الذي تراه يحكمه حاصل ضرب الكتلة في الحرارة النوعية معًا، ولهذا تقرأ الكتلة على الميزان قبل أن تحكم على المعدن.","Connect the specific heat with the speed of heating: for the same mass and the same energy, the metal of smaller specific heat rises more, but the samples of this bench have different masses, so the rise you see is governed by the product of mass and specific heat together, which is why you read the mass on the balance before judging the metal.")+"</li>"
    +"<li>"+L3("تقرأ لماذا يوزع القياس الجيد نقاطه على طاقات مختلفة وارتفاعات كبيرة: خمس طاقات مختلفة تجعل الميل ثابتًا أمام تقريب الدرجة الواحدة، بينما ارتفاع صغير يجعل تدريجًا واحدًا جزءًا كبيرًا من الارتفاع كله، ولهذا ترفض البوابة أي صف بارتفاع أقل من 15 درجة.","Read why a good measurement spreads its points over different energies and large rises: five different energies keep the slope steady against the one degree rounding, while a small rise makes one graduation a large part of the whole rise, which is why the gate refuses any row with a rise below 15 degrees.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L3("مبدأ العمل","Principle of work")+"</h2><p>"
    +L3("حين يعمل سخان كهربائي قدرته P لمدة t فإنه يسلّم طاقة Q تساوي P في t، وهذه الطاقة محسوبة بالضبط من القدرة والزمن. في نموذج هذه المنصة تذهب الطاقة كلها إلى عينة المعدن فترفع حرارتها بمقدار يتناسب مع الطاقة تناسبًا طرديًا ويتناسب عكسيًا مع كتلة العينة وحرارتها النوعية: ضعف الطاقة يعني ضعف الارتفاع للعينة نفسها. ولهذا يمر خط ΔT ضد Q بنقطة الأصل حتمًا وميله وحده يحمل c مقلوبة ومقسومة على الكتلة، فتخرج الحرارة النوعية من مقلوب حاصل ضرب الكتلة في ميل خطك.","When an electric heater of power P runs for a time t it delivers energy Q equal to P times t, and that energy is known exactly from the power and the time. In the model of this bench all of it goes into the metal sample, raising its temperature by an amount directly proportional to the energy and inversely proportional to the mass and the specific heat of the sample: double the energy means double the rise for the same sample. That is why the line of ΔT against Q passes through the origin necessarily, and its slope alone carries c inverted and divided by the mass, so the specific heat comes from the reciprocal of your sample mass times the slope of your line.")
    +'</p><div class="c3-formula" dir="ltr">Q = P · t = m · c · ΔT · ΔT = Q / (m · c) · slope = 1 / (m · c) · c = 1 / (m · slope)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred3]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred3"));};});
  syncGate();
}
function hide3(){
  ["exp3Method","exp3Objectives","exp3Principle","exp3Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted3(curN3())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c3-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is3()){
    var ok=!!PRED3;
    btn.disabled=!ok;btn.classList.toggle("c3-locked",!ok);
    var note=document.getElementById("exp3LockNote");
    if(note)note.textContent=ok
      ?L3("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L3("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted3(curN3())){btn.disabled=false;btn.classList.remove("c3-locked");}
}
function flashPred(){
  var p=document.getElementById("exp3Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c3-flash");void p.offsetWidth;p.classList.add("c3-flash");
}
function choosePred(i){
  PRED3={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred3=PRED3;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred3=PRED3;}catch(e){}
  render3();
}
function exFromBench3(s){
  try{
    if(window.ORB_LAB_3&&typeof window.ORB_LAB_3.extract==="function")return window.ORB_LAB_3.extract(s);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp3Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[3]:null;}catch(e){}
  if(rep){try{rep.pred3={i:PRED3.i,correct:PRED3.correct,choiceAr:PRED3.choiceAr,choiceEn:PRED3.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred3=PRED3;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench3(s);
      if(ex&&ex.ok){
        var mn=(typeof LANG!=="undefined"&&LANG==="en")?LAB_MATS[ex.xMat].en:LAB_MATS[ex.xMat].ar;
        meas=L3("نتيجتك المقاسة في الجلسة دي: ميل خط ارتفاع الحرارة ضد الطاقة من صفوفك لمعدن "+mn+" جاء "+ex.slope.toFixed(5)+" K/J وكتلة عينتك "+ex.mMode.toFixed(3)+" كجم، فالحرارة النوعية التي استخرجتها c هي "+ex.c.toFixed(0)+" J/(kg·K) مقابل المقبولة "+ex.cAcc+" J/(kg·K) بنسبة خطأ "+ex.pctErr.toFixed(1)+"٪.",
          "Your measured outcome in this session: the slope of the temperature rise against energy line from your rows for the "+mn+" sample came out as "+ex.slope.toFixed(5)+" K/J and your sample mass is "+ex.mMode.toFixed(3)+" kg, so your extracted specific heat c is "+ex.c.toFixed(0)+" J/(kg·K) against the accepted "+ex.cAcc+" J/(kg·K), a percentage error of "+ex.pctErr.toFixed(1)+"%.");
      }
    }
  }catch(e){}
  var verdict=PRED3.correct
    ?L3("والحكم على توقعك: اتفق مع طريقة الاستخراج فعلًا. الميل 0.0080 K/J هو 1 على (m في c)، فالحرارة النوعية هي 1 مقسومة على (0.250 في 0.0080) أي 500 J/(kg·K).",
      "Verdict on your prediction: it agrees with the extraction method. The slope 0.0080 K/J is 1 over (m times c), so the specific heat is 1 divided by (0.250 times 0.0080), that is 500 J/(kg·K).")
    :PRED3.i===1
    ?L3("والحكم على توقعك: نسيت كتلة العينة. مقلوب الميل وحده 125 هو حاصل ضرب الكتلة في الحرارة النوعية بوحدة J/K، لا الحرارة النوعية نفسها: اقسمه على الكتلة 0.250 كجم، أو احسب 1 على (0.250 في 0.0080)، فيخرج 500 J/(kg·K).",
      "Verdict on your prediction: you forgot the sample mass. The reciprocal of the slope alone, 125, is the product of the mass and the specific heat in J/K, not the specific heat itself: divide it by the mass 0.250 kg, or compute 1 over (0.250 times 0.0080), and 500 J/(kg·K) comes out.")
    :L3("والحكم على توقعك: أدخلت الكتلة بالجرام فخرجت النتيجة بوحدة الجرام لا الكيلوجرام. القيمة 0.50 هي الحرارة النوعية بوحدة J/(g·K)، وبوحدة المنصة J/(kg·K) هي أكبر ألف مرة: 500، لأن الكتلة في العلاقة بالكيلوجرام 0.250 لا بالجرام 250.",
      "Verdict on your prediction: you entered the mass in grams, so the result came out in gram units, not kilogram units. The value 0.50 is the specific heat in J/(g·K), and in the bench unit J/(kg·K) it is a thousand times larger, 500, because the mass in the relation is in kilograms, 0.250, not in grams, 250.");
  var div=document.createElement("div");
  div.className="c3-result";div.id="exp3Result";
  div.innerHTML="<b>"+L3("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED3.choiceEn:PRED3.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L3("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn3=btn.onclick;
    btn.onclick=function(){
      if(is3()&&!PRED3){flashPred();return;}
      var r=prevBtn3.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED3)LAB_SESSION.pred3=PRED3;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter3=enterLab;
    enterLab=function(){
      if(is3()&&!PRED3){try{render3();}catch(e){}flashPred();return;}
      return prevEnter3.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen3=openExp;
    openExp=function(n){
      var r=prevOpen3.apply(this,arguments);
      try{if(+n===3)render3();else hide3();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang3=applyLang;
    applyLang=function(l){
      var r=prevLang3.apply(this,arguments);
      try{if(is3())render3();else hide3();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp3=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp3.apply(this,arguments);
      try{if(exp&&exp.n===3&&PRED3)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is3())render3();}catch(e){}
})();
