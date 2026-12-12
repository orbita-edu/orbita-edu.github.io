
"use strict";
/* =====================================================================
   Exp 51 ONLY (Lab System V2, thirty-ninth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED51=null;
var PRED_Q={
  ar:"الطول الموجي في هذه المنصة معلن: λ يساوي 0.154 nm. حاذيت قمة الحلقة (111)، ومجموع مربعات مؤشراتها h²+k²+l² يساوي 3، على شعيرة منظر الكاشف فسجّلت نافذة القراءة زاويتها 2θ تساوي 38.5°. ما ثابت الشبيكة الذي تستخرجه من هذه الحلقة وحدها؟",
  en:"The wavelength of this bench is stated: lambda is 0.154 nm. You aligned the peak of ring (111), whose squared indices h squared plus k squared plus l squared sum to 3, on the crosshair of the detector view and the readout window recorded its angle 2-theta as 38.5 degrees. What lattice constant do you extract from this ring alone?"};
var PRED_OPTS=[
  {ar:"نحو 0.405 nm: نصف الزاوية θ يساوي 19.25°، فالتباعد d يساوي 0.154 على (2 في sin 19.25°) أي نحو 0.234 nm، وثابت الشبيكة a يساوي d في جذر 3",en:"About 0.405 nm: half the angle, theta, is 19.25 degrees, so the spacing d is 0.154 over (2 times sin 19.25 degrees), about 0.234 nm, and the lattice constant a is d times the root of 3"},
  {ar:"نحو 0.214 nm: نضع الزاوية المسجلة كاملة 38.5° في قانون براج، فالتباعد d يساوي 0.154 على (2 في sin 38.5°) وثابت الشبيكة a يساوي d في جذر 3",en:"About 0.214 nm: we put the full recorded angle, 38.5 degrees, into Bragg's law, so the spacing d is 0.154 over (2 times sin 38.5 degrees) and the lattice constant a is d times the root of 3"},
  {ar:"نحو 0.234 nm: ثابت الشبيكة هو تباعد الحلقة نفسه، d يساوي 0.154 على (2 في sin 19.25°)",en:"About 0.234 nm: the lattice constant is the ring spacing itself, d equals 0.154 over (2 times sin 19.25 degrees)"}];
function L51(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is51(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===51&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[51]));}catch(e){return false;}}
function isConverted51(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===78||n===79||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===33||n===34||n===35||n===37||n===51||n===97||n===100||n===4||n===5||n===10;}
function curN51(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c51-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c51-opt'+(PRED51&&PRED51.i===i?" sel":"")+'" data-pred51="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L51("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L51("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c51-locknote" id="exp51LockNote"></p>';
}
function render51(){
  if(!is51()){hide51();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp51Method"),obj=mkCard("exp51Objectives"),princ=mkCard("exp51Principle"),pred=mkCard("exp51Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L51("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L51("لاحظ أجهزة المنصة: أنبوبة أشعة سينية تضغط جسمها لتبديل الطاقة، وعينة مسحوق على مسرح دائري عند مركز مقياس الزوايا، وذراع كاشف تسحبها بيدك حول تدريج درجات، وعدّاد إشعاع حي يتبع موضع الذراع، ونافذة قراءة رقمية أصغر تدريج فيها 0.1° ووسادتا خطوة فيرنير تحتها، ومنظر كاشف أسفل المشهد فيه قمة الحلقة الهدف وشعيرة تصويب صفراء، وشرائح حلقات أربع: (111) و(200) و(220) و(311) ومؤشراتها معلنة، وصينية أسفل المشهد عليها ثلاث عينات مسحوق A وB وC بثوابت شبيكة مختلفة، لكل عينة حلقاتها وجدولها واستخراجها المحفوظة، وإكمال عينة واحدة يحقق هدف التجربة. الطول الموجي معلن 0.154 nm وثابت الشبيكة مخفي حتى الاستخراج.","Note the apparatus of the bench: an X-ray tube whose body you tap to switch the power; a powder sample on a round stage at the centre of the goniometer; a detector arm you drag by hand around a degree scale; a live radiation counter following the arm position; a digital readout window of least count 0.1 degree with two vernier step pads under it; a detector view below the scene holding the peak of the target ring and a yellow crosshair; four ring chips, (111), (200), (220) and (311), with their indices stated; and a tray at the bottom of the scene holding three powder samples, A, B and C, with different lattice constants, each keeping its own preserved rings, table and extraction, and completing one sample achieves the goal of the experiment. The wavelength is stated, 0.154 nm, and the lattice constant stays hidden until the extraction.")+"</li>"
    +"<li>"+L51("ركّب عينة بضغطها على صينية العينات أسفل المشهد، ثم شغّل الطاقة بضغط جسم أنبوبة الأشعة السينية فتضيء نافذة قراءة الكاشف وعدّاد الإشعاع. والطاقة مطفأة تكون النافذة والعدّاد مظلمين والتسجيل مرفوضًا، وزواياك المسجلة محفوظة كما هي.","Fit a sample by tapping it on the sample tray at the bottom of the scene, then switch the power on by tapping the body of the X-ray tube, so the detector readout window and the radiation counter light. With the power off the window and the counter are dark and recording is refused, while your recorded angles are kept as they are.")+"</li>"
    +"<li>"+L51("اختر حلقة بضغط شريحتها أعلى المشهد، واسحب ذراع الكاشف بيدك حول مقياس الزوايا وراقب منظر الكاشف وعدّاد الإشعاع: قمة الحلقة تنزلق عبر المنظر ويرتفع العدّ كلما اقتربت زاويتك من زاويتها. حين تقترب القمة من الشعيرة توقف عن السحب واصطد المركز بوسادتي خطوة الفيرنير، كل ضغطة 0.1° بالضبط، أو بأسهم لوحة المفاتيح بعد ضغط مساحة العمل، حتى تجلس القمة تمامًا على الشعيرة الصفراء وتتوهج ويبلغ العدّاد قمته، واقرأ 2θ الواقفة في نافذة القراءة لأقرب 0.1°: هي الزاوية التي ستُسجَّل وتُحسب.","Choose a ring by tapping its chip above the scene, and drag the detector arm by hand around the goniometer, watching the detector view and the radiation counter: the peak of the ring slides across the view and the count rises as your angle approaches its angle. When the peak nears the crosshair, stop dragging and hunt the centre with the vernier step pads, one tap exactly 0.1 degree, or with the keyboard arrows after tapping the workspace, until the peak sits exactly on the yellow crosshair and glows and the counter reaches its peak, and read the standing 2θ in the readout window to the nearest 0.1 degree: it is the angle that will be recorded and scored.")+"</li>"
    +"<li>"+L51("اضغط زر التسجيل فيُختم صف الحلقة بالزاوية الواقفة نفسها ويُحسب تباعدها وثابت الشبيكة منها بقانون براج. كرر مع الحلقات الثلاث الأخرى حتى تكتمل الأربع لهذه العينة، وراجع صفوفك من لوحة الجدول، ولإعادة قياس أي حلقة اخترها بشريحتها وحاذِها من جديد وسجّل فيحل الصف الجديد محل القديم، أو احذف صفها من زر الحذف في الجدول.","Press the record button so the row of the ring is stamped with the standing angle itself and its spacing and the lattice constant from it are computed by Bragg's law. Repeat with the other three rings until all four are complete for this sample, review your rows from the Table panel, and to remeasure any ring choose it with its chip, align it afresh and record, so the new row replaces the old one, or delete its row from the delete button in the table.")+"</li>"
    +"<li>"+L51("افتح لوحة الرسم والاستخراج: رسم مربع جيب زاويتك مقابل مجموع مربعات المؤشرات وخط أفضل مطابقته، وخطوات الاستخراج بأرقامك: ثابت الشبيكة من كل حلقة ومتوسط قيمك الأربع مقابل المقبول الذي يُكشف هناك فقط ومدى اتساق قيمك. ثم اضغط زر الإنهاء، أو ركّب عينة أخرى من الصينية وقس حلقاتها بالطريقة نفسها.","Open the graph and extraction panel: the graph of the sine squared of your angle against the sum of the squared indices, with its best fit line, and the extraction steps with your numbers: the lattice constant from each ring, the mean of your four values against the accepted value revealed there only, and the consistency spread of your values. Then press the finish button, or fit another sample from the tray and measure its rings in the same way.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L51("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L51("تفهم أن البلورة نفسها هي المحزز: أطوال موجات الأشعة السينية بحجم المسافات بين ذراتها، فلا تتداخل الانعكاسات عن المستويات المتوازية بناءً إلا عند زوايا براج، وكل حلقة عائلة مستويات تلمع وحدها عند زاويتها الخاصة.","Understand that the crystal itself is the grating: X-ray wavelengths are the size of the spacings between its atoms, so the reflections from the parallel planes reinforce only at the Bragg angles, and each ring is one family of planes flashing alone at its own angle.")+"</li>"
    +"<li>"+L51("تحوّل زاوية مقاسة إلى ثابت شبيكة بخطوتين لا تخلط بينهما: نصف الزاوية المسجلة 2θ هو θ التي تدخل قانون براج فيخرج تباعد الحلقة، ثم ضرب التباعد في جذر مجموع مربعات المؤشرات المعلنة بجانب الحلقة فيخرج ثابت الشبيكة.","Turn a measured angle into a lattice constant in two steps you never mix up: half the recorded angle 2θ is the theta that enters Bragg's law, giving the ring spacing, and multiplying the spacing by the root of the sum of the squared indices stated beside the ring gives the lattice constant.")+"</li>"
    +"<li>"+L51("تأخذ متوسط ثابت الشبيكة من أربع حلقات مستقلة وتقرأ مدى اتساق قيمك، وتتحقق بصريًا من استقامة رسم مربع جيب الزاوية مقابل مجموع مربعات المؤشرات، فتطابق الطرق الأربع هو توقيع البنية المكعبة الصحيحة.","Take the mean lattice constant from four independent rings and read the consistency spread of your values, and check visually the straightness of the graph of sine squared of the angle against the sum of the squared indices, for the agreement of the four routes is the signature of the correct cubic structure.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L51("مبدأ العمل","Principle of work")+"</h2><p>"
    +L51("تعمل مستويات البلورة المتوازية عمل مرايا نصف شفافة مكدّسة يفصل بين كل مستويين متجاورين منها التباعد d: الشعاع المنعكس عن المستوى الأعمق يقطع مسافة إضافية تساوي 2d sinθ، ولا يتداخل الانعكاسان بناءً إلا حين تساوي هذه الإضافة عددًا صحيحًا من الأطوال الموجية، وعند قمم هذه المنصة تساوي طولًا موجيًا واحدًا، وهذا هو قانون براج. والجهاز لا يقيس θ نفسها: الكاشف يدور بضعف زاوية السقوط على المستويات، فما تقرؤه على التدريج وفي نافذة القراءة هو 2θ دائمًا، ونصفها هو ما يدخل القانون. وفي البلورة المكعبة يرتبط تباعد عائلة المستويات (hkl) بثابت الشبيكة الواحد a: التباعد يساوي a مقسومًا على جذر مجموع مربعات المؤشرات، فكل حلقة من الحلقات الأربع المعلنة المؤشرات طريق مستقل إلى الثابت نفسه: من زاويتها يخرج تباعدها بقانون براج عند الطول الموجي المعلن، ومن تباعدها مضروبًا في جذر مجموع مربعات مؤشراتها يخرج ثابت الشبيكة، ومتوسط الطرق الأربع هو نتيجة التجربة.","The parallel crystal planes act as a stack of half transparent mirrors, neighbouring planes separated by the spacing d: the ray reflected from the deeper plane travels an extra distance of 2d sin theta, and the two reflections reinforce only when that extra distance equals a whole number of wavelengths, and at the peaks of this bench it equals one wavelength: that is Bragg's law. The instrument does not measure theta itself: the detector turns through twice the incidence angle on the planes, so what you read on the scale and in the readout window is always 2-theta, and half of it is what enters the law. In a cubic crystal the spacing of the family of planes (hkl) is tied to the single lattice constant a: the spacing equals a divided by the root of the sum of the squared indices, so each of the four rings of stated indices is an independent route to the same constant: from its angle its spacing follows by Bragg's law at the stated wavelength, and from its spacing multiplied by the root of the sum of its squared indices the lattice constant follows, and the mean of the four routes is the result of the experiment.")
    +'</p><div class="c51-formula" dir="ltr">2d sin θ = λ · d = a / √(h²+k²+l²) · read 2θ, use θ</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred51]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred51"));};});
  syncGate();
}
function hide51(){
  ["exp51Method","exp51Objectives","exp51Principle","exp51Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted51(curN51())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c51-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is51()){
    var ok=!!PRED51;
    btn.disabled=!ok;btn.classList.toggle("c51-locked",!ok);
    var note=document.getElementById("exp51LockNote");
    if(note)note.textContent=ok
      ?L51("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L51("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted51(curN51())){btn.disabled=false;btn.classList.remove("c51-locked");}
}
function flashPred(){
  var p=document.getElementById("exp51Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c51-flash");void p.offsetWidth;p.classList.add("c51-flash");
}
function choosePred(i){
  PRED51={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred51=PRED51;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred51=PRED51;}catch(e){}
  render51();
}
function exFromBench51(b){
  try{
    if(window.ORB_LAB_51&&typeof window.ORB_LAB_51.extract==="function")return window.ORB_LAB_51.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp51Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[51]:null;}catch(e){}
  if(rep){try{rep.pred51={i:PRED51.i,correct:PRED51.correct,choiceAr:PRED51.choiceAr,choiceEn:PRED51.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred51=PRED51;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench51(s.bench);
      if(ex&&ex.ok){
        meas=L51("نتيجتك المقاسة في الجلسة دي: متوسط ثابت الشبيكة من حلقات عينة "+ex.sampleName+" الأربع جاء "+ex.mean.toFixed(4)+" nm، بنسبة خطأ "+ex.errA.toFixed(1)+"٪ وبمدى اتساق "+ex.spread.toFixed(2)+"٪، وكل زاوية فيه حاذيتها بنفسك على شعيرة منظر الكاشف وقرأتها في نافذة القراءة.",
          "Your measured outcome in this session: the mean lattice constant from the four rings of sample "+ex.sampleName+" came out as "+ex.mean.toFixed(4)+" nm, a percentage error of "+ex.errA.toFixed(1)+"% with a consistency spread of "+ex.spread.toFixed(2)+"%, every angle in it aligned by you on the crosshair of the detector view and read in the readout window.");
      }
    }
  }catch(e){}
  var verdict=PRED51.correct
    ?L51("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. الكاشف يقرأ 2θ، فنصف زاويتك 38.5° هو θ تساوي 19.25°، وبقانون براج التباعد d يساوي 0.154 على (2 في sin 19.25°) أي نحو 0.234 nm، وثابت الشبيكة من الحلقة (111) هو d في جذر 3 أي نحو 0.405 nm.",
      "Verdict on your prediction: it agrees with the law of the bench. The detector reads 2-theta, so half your angle of 38.5 degrees is theta, 19.25 degrees, and by Bragg's law the spacing d is 0.154 over (2 times sin 19.25 degrees), about 0.234 nm, and the lattice constant from ring (111) is d times the root of 3, about 0.405 nm.")
    :PRED51.i===1
    ?L51("والحكم على توقعك: الزاوية المسجلة 2θ لا تدخل قانون براج كاملة أبدًا. الكاشف يدور بضعف زاوية السقوط على المستويات، فالزاوية في القانون هي نصف قراءتك: θ تساوي 19.25° لا 38.5°. بالزاوية الكاملة يخرج التباعد نحو 0.124 nm وثابت الشبيكة نحو 0.214 nm، وهو نصف الحقيقة تقريبًا لأنك ضاعفت الزاوية. الصحيح: d يساوي 0.154 على (2 في sin 19.25°) أي نحو 0.234 nm، وa يساوي d في جذر 3 أي نحو 0.405 nm.",
      "Verdict on your prediction: the recorded angle 2-theta never enters Bragg's law whole. The detector turns through twice the incidence angle on the planes, so the angle in the law is half your reading: theta is 19.25 degrees, not 38.5. With the full angle the spacing comes out about 0.124 nm and the lattice constant about 0.214 nm, roughly half the truth, because you doubled the angle. The right route: d is 0.154 over (2 times sin 19.25 degrees), about 0.234 nm, and a is d times the root of 3, about 0.405 nm.")
    :L51("والحكم على توقعك: التباعد d ليس ثابت الشبيكة. تباعد عائلة المستويات (111) أصغر من ثابت الشبيكة نفسه بعامل جذر مجموع مربعات المؤشرات: d يساوي a على جذر 3، فالثابت a يساوي d في جذر 3. وقوفك عند d نحو 0.234 nm أعطاك تباعد الحلقة لا ضلع خلية الوحدة. الصحيح: a يساوي 0.234 في جذر 3 أي نحو 0.405 nm.",
      "Verdict on your prediction: the spacing d is not the lattice constant. The spacing of the (111) family of planes is smaller than the lattice constant itself by the root of the sum of the squared indices: d equals a over the root of 3, so the constant a equals d times the root of 3. Stopping at d, about 0.234 nm, gave you the ring spacing, not the edge of the unit cell. The right value: a is 0.234 times the root of 3, about 0.405 nm.");
  var div=document.createElement("div");
  div.className="c51-result";div.id="exp51Result";
  div.innerHTML="<b>"+L51("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED51.choiceEn:PRED51.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L51("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn51=btn.onclick;
    btn.onclick=function(){
      if(is51()&&!PRED51){flashPred();return;}
      var r=prevBtn51.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED51)LAB_SESSION.pred51=PRED51;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter51=enterLab;
    enterLab=function(){
      if(is51()&&!PRED51){try{render51();}catch(e){}flashPred();return;}
      return prevEnter51.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen51=openExp;
    openExp=function(n){
      var r=prevOpen51.apply(this,arguments);
      try{if(+n===51)render51();else hide51();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang51=applyLang;
    applyLang=function(l){
      var r=prevLang51.apply(this,arguments);
      try{if(is51())render51();else hide51();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp51=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp51.apply(this,arguments);
      try{if(exp&&exp.n===51&&PRED51)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is51())render51();}catch(e){}
})();
