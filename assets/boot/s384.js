
"use strict";
/* =====================================================================
   Exp 54 ONLY (Lab System V2, forty-first conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED54=null;
var PRED_Q={
  ar:"هدف على هذه المنصة طول أنبوبته المعلن L يساوي 55 mm وتباعد حلقته الداخلية المعلن 0.213 nm. عند جهد تسريع 200 V قست بسحب علامة القياس على مسطرة الشاشة قطر الحلقة الداخلية فجاء مسجلًا 44.75 mm. ما الطول الموجي الذي تحسبه المنصة من هذا الصف؟",
  en:"A target on this bench has a stated tube length L of 55 mm and a stated inner ring spacing of 0.213 nm. At an accelerating voltage of 200 V you measured, by dragging the measuring marker on the screen ruler, the diameter of the inner ring and recorded it as 44.75 mm. What wavelength does the bench compute from this row?"};
var PRED_OPTS=[
  {ar:"نحو 0.0867 nm: الطول الموجي يساوي قطر الحلقة في تباعدها على ضعف طول الأنبوبة، أي 44.75 في 0.213 على 110",en:"About 0.0867 nm: the wavelength is the ring diameter times its spacing over twice the tube length, that is 44.75 times 0.213 over 110"},
  {ar:"نحو 0.0500 nm: الطول الموجي يساوي 44.75 في 0.123 على 110، بتباعد الحلقة الخارجية",en:"About 0.0500 nm: the wavelength is 44.75 times 0.123 over 110, with the spacing of the outer ring"},
  {ar:"نحو 0.173 nm: الطول الموجي يساوي 44.75 في 0.213 على 55، بطول الأنبوبة وحده في المقام",en:"About 0.173 nm: the wavelength is 44.75 times 0.213 over 55, with the tube length alone in the denominator"}];
function L54(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is54(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===54&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[54]));}catch(e){return false;}}
function isConverted54(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===78||n===79||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===33||n===34||n===35||n===37||n===51||n===53||n===54||n===97||n===100||n===4||n===5||n===10;}
function curN54(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c54-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c54-opt'+(PRED54&&PRED54.i===i?" sel":"")+'" data-pred54="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L54("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L54("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c54-locknote" id="exp54LockNote"></p>';
}
function render54(){
  if(!is54()){hide54();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp54Method"),obj=mkCard("exp54Objectives"),princ=mkCard("exp54Principle"),pred=mkCard("exp54Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L54("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L54("لاحظ أجهزة المنصة: أنبوبة حيود فيها مدفع إلكتروني تضغط جسمه لتبديل سخّانه وهدف متعدد التبلور وشاشة فلورية عليها حلقتا الحيود ومسطرة مليمترية وعلامة قياس تسحبها بيدك ووسادتا خطوة ±0.25 mm ونافذة قراءة لقطر العلامة الواقف، وقاعدة مصدر جهد عالٍ عليها مفتاح طاقة تضغطه ومقبض جهد تديره بسحبه، وفولتميتر ذو مديات 150 V و300 V أسفل المشهد، وشرائح أهداف ثلاثة A وB وC بتباعدين معلنين لكل هدف وصفوفه وجدوله واستخراجه المحفوظة، وإكمال هدف واحد يحقق هدف التجربة. طول الأنبوبة المعلن من الهدف إلى الشاشة 55 mm.","Note the apparatus of the bench: a diffraction tube holding an electron gun whose body you tap to switch its heater, a polycrystalline target and a fluorescent screen carrying the two diffraction rings, with a millimetre ruler, a measuring marker you drag by hand, two step pads of 0.25 mm and a readout window for the standing marker diameter; a high-voltage supply base with a power rocker you tap and a voltage knob you rotate by dragging it; a ranged voltmeter of 150 V and 300 V ranges below the scene; and three target chips, A, B and C, each target with two stated spacings and its own preserved rows, table and extraction, and completing one target achieves the goal of the experiment. The stated tube length from target to screen is 55 mm.")+"</li>"
    +"<li>"+L54("اختر هدفًا بشريحته فوق المشهد ولاحظ تباعدي حلقتيه المعلنين، ثم شغّل الطاقة بضغط مفتاح الطاقة على قاعدة المصدر وشغّل سخّان المدفع بضغط جسم المدفع في المشهد: لا شعاع ولا حلقات إلا والطاقة والسخّان يعملان معًا، والطاقة مطفأة تكون الإبرة عند الصفر والحلقات مظلمة والتسجيل مرفوضًا وصفوفك محفوظة كما هي.","Choose a target with its chip above the scene and note the stated spacings of its two rings, then switch the power on by tapping the power rocker on the supply base and switch the gun heater on by tapping the body of the gun in the scene: there is no beam and no rings unless the power and the heater are both on, and with the power off the needle sits at zero, the rings are dark, recording is refused, and your rows are kept as they are.")+"</li>"
    +"<li>"+L54("اختر مدى الفولتميتر المناسب لجهدك من شرائح المدى، فمدى 300 V يغطي الجهود كلها ومدى 150 V يثبّت الإبرة مع تحذير زيادة حمل فوقه، وأدر مقبض الجهد بسحبه بيدك حول مركزه حتى يقف عند جهدك على شبكته من 10 V واقرأ قيمته على قرص الفولتميتر. اختر الحلقة الداخلية بشريحتها واسحب علامة القياس بيدك على مسطرة الشاشة حتى يقف خطها ودائرتها المتقطعة على حافة الحلقة الداخلية بالضبط، واضبط الحافة بوسادتي خطوة العلامة ±0.25 mm أسفل المشهد أو بأسهم لوحة المفاتيح، واقرأ قطر العلامة الواقف في نافذة القراءة ثم اضغط زر تسجيل قطر هذه الحلقة.","Choose the voltmeter range fitting your voltage from the range chips, for the 300 V range covers every voltage and the 150 V range pins the needle with an overload warning above it, and rotate the voltage knob by dragging it by hand around its centre until it stands at your voltage on its 10 V grid, reading its value on the voltmeter dial. Choose the inner ring with its chip, drag the measuring marker by hand on the screen ruler until its line and its dashed circle stand exactly on the edge of the inner ring, refine the edge with the two marker step pads of 0.25 mm at the bottom of the scene or with the keyboard arrows, read the standing marker diameter in the readout window, then press Record this ring's diameter.")+"</li>"
    +"<li>"+L54("اختر الحلقة الخارجية بشريحتها وكرر: اسحب العلامة إلى حافتها واضبطها بالوسادتين أو بالأسهم وسجّل قطرها، ثم اضغط زر تسجيل هذا الصف فيُختم الصف بالجهد الواقف والقطرين المسجلين والتباعدين المحسوبين من هندسة الأنبوبة. كرر عند جهود أخرى حتى أربعة جهود مختلفة على الأقل يمتد أعلىها عن أدناها 170 V فأكثر، وراجع صفوفك من لوحة الجدول، وانتبه أن تغيير الجهد يصفّر القطرين المسجلين لأن الحلقتين تغيّرتا حجمهما، وأن صفًا جديدًا عند جهد مسجل يحل محل صف ذلك الجهد.","Choose the outer ring with its chip and repeat: drag the marker to its edge, refine it with the pads or the arrows, and record its diameter, then press Record this row, so the row is stamped with the standing voltage, the two recorded diameters, and the two spacings computed from the tube geometry. Repeat at other voltages up to at least four different voltages, your highest extending at least 170 V above your lowest, and review your rows from the Table panel, noting that changing the voltage clears the two recorded diameters because both rings have changed size, and that a new row at a recorded voltage replaces the row of that voltage.")+"</li>"
    +"<li>"+L54("افتح لوحة الرسم والاستخراج: رسم لوغاريتم طولك الموجي من الحلقة الرئيسية مقابل لوغاريتم الجهد وخط أفضل مطابقة، وخطوات الاستخراج بأرقامك: ميل خطك مقابل ميل دي برولي المتوقع سالب نصف، ومتوسط تباعدك للحلقة الرئيسية مقابل مقبول هذا الهدف. ثم اضغط زر الإنهاء، أو اختر هدفًا آخر بشريحته وقسه بالطريقة نفسها.","Open the graph and extraction panel: the graph of the logarithm of your wavelength from the main ring against the logarithm of the voltage, with a best fit line, and the extraction steps with your numbers: the slope of your line against the expected de Broglie slope of minus one half, and your mean main-ring spacing against the accepted spacing of this target. Then press the finish button, or choose another target with its chip and measure it in the same way.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L54("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L54("تفهم أن للإلكترون طولًا موجيًا يقصر مع الجهد: إلكترون سرّعه جهد V طوله الموجي يتناسب مع واحد على جذر V، فكلما زاد الجهد ضاقت حلقتا الحيود معًا بنفس نسبة الجذر، وهذا الضيق الذي تقيسه بيدك هو فرضية دي برولي وهي تعمل.","Understand that the electron has a wavelength that shortens with the voltage: an electron accelerated through a voltage V has a wavelength proportional to one over the root of V, so the higher the voltage, the narrower both diffraction rings, by the same root ratio, and this narrowing that you measure by hand is the de Broglie hypothesis at work.")+"</li>"
    +"<li>"+L54("تقيس تباعدًا ذريًا بقطر حلقة: هندسة الأنبوبة المعلنة تربط قطر الحلقة D وتباعد مستوياتها d والطول الموجي بعلاقة d تساوي ضعف طول الأنبوبة في الطول الموجي على القطر، والحلقة الداخلية للتباعد الأكبر والخارجية للأصغر، فلا تخلط بين إسناديهما.","Measure an atomic spacing with a ring diameter: the stated tube geometry links the ring diameter D, the spacing d of its planes and the wavelength by d equals twice the tube length times the wavelength over the diameter, and the inner ring belongs to the larger spacing and the outer to the smaller, so never mix their assignments.")+"</li>"
    +"<li>"+L54("تختبر قانونًا بميل خط: لوغاريتم الطول الموجي مقابل لوغاريتم الجهد خط مستقيم ميله سالب نصف إن صحت الفرضية، والامتداد الواسع في الجهد هو ما يجعل الميل ثابتًا أمام خطأ قراءة ربع المليمتر، ومتوسط تباعد الحلقة الرئيسية من صفوفك كلها يقارن بمقبول الهدف.","Test a law with the slope of a line: the logarithm of the wavelength against the logarithm of the voltage is a straight line of slope minus one half if the hypothesis holds, and the wide span in voltage is what keeps the slope steady against a quarter millimetre reading error, while your mean main-ring spacing over all your rows is compared with the accepted spacing of the target.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L54("مبدأ العمل","Principle of work")+"</h2><p>"
    +L54("دي برولي اقترح أن كل جسيم متحرك يحمل طولًا موجيًا يساوي ثابت بلانك على زخمه، فإلكترون سرّعه جهد V من السكون زخمه يتناسب مع جذر V وطوله الموجي يتناسب مع واحد على جذر V. وعند جهود مئات الفولتات يكون هذا الطول بحجم التباعدات بين ذرات البلورة، فتعمل مستويات الهدف متعدد التبلور عمل محزز: لا تنعكس الحزمة بقوة إلا عند زوايا براج، ويرسم مخروط الحيود لكل عائلة مستويات حلقة متوهجة على الشاشة الفلورية. الحلقتان لعائلتين: الداخلية للتباعد الأكبر والخارجية للتباعد الأصغر، وقطر كل حلقة يتناسب مع الطول الموجي في طول الأنبوبة على تباعدها، فمن القطر المقاس على المسطرة والتباعد المعلن وطول الأنبوبة المعلن يخرج الطول الموجي لكل صف. ورسم لوغاريتم هذا الطول مقابل لوغاريتم الجهد يحوّل تناسب الجذر إلى خط مستقيم ميله سالب نصف، فالميل المقاس من صفوفك هو الحكم على الفرضية، ومتوسط التباعد المحسوب من الحلقة الرئيسية يقارن بمقبول الهدف.","De Broglie proposed that every moving particle carries a wavelength equal to Planck's constant over its momentum, so an electron accelerated from rest through a voltage V has a momentum proportional to the root of V and a wavelength proportional to one over the root of V. At voltages of a few hundred volts this wavelength is the size of the spacings between the atoms of a crystal, so the planes of the polycrystalline target act as a grating: the beam reflects strongly only at the Bragg angles, and the diffraction cone of each family of planes draws a glowing ring on the fluorescent screen. The two rings belong to two families: the inner to the larger spacing and the outer to the smaller, and the diameter of each ring is proportional to the wavelength times the tube length over its spacing, so from the diameter measured on the ruler, the stated spacing and the stated tube length, the wavelength of each row follows. Plotting the logarithm of this wavelength against the logarithm of the voltage turns the root proportion into a straight line of slope minus one half, so the slope measured from your rows is the verdict on the hypothesis, and the mean spacing computed from the main ring is compared with the accepted spacing of the target.")
    +'</p><div class="c54-formula" dir="ltr">λ = h / √(2meV) · d = 2Lλ / D</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred54]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred54"));};});
  syncGate();
}
function hide54(){
  ["exp54Method","exp54Objectives","exp54Principle","exp54Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted54(curN54())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c54-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is54()){
    var ok=!!PRED54;
    btn.disabled=!ok;btn.classList.toggle("c54-locked",!ok);
    var note=document.getElementById("exp54LockNote");
    if(note)note.textContent=ok
      ?L54("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L54("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted54(curN54())){btn.disabled=false;btn.classList.remove("c54-locked");}
}
function flashPred(){
  var p=document.getElementById("exp54Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c54-flash");void p.offsetWidth;p.classList.add("c54-flash");
}
function choosePred(i){
  PRED54={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred54=PRED54;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred54=PRED54;}catch(e){}
  render54();
}
function exFromBench54(b){
  try{
    if(window.ORB_LAB_54&&typeof window.ORB_LAB_54.extract==="function")return window.ORB_LAB_54.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp54Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[54]:null;}catch(e){}
  if(rep){try{rep.pred54={i:PRED54.i,correct:PRED54.correct,choiceAr:PRED54.choiceAr,choiceEn:PRED54.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred54=PRED54;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench54(s.bench);
      if(ex&&ex.ok){
        meas=L54("نتيجتك المقاسة في الجلسة دي: على الهدف "+ex.sampleName+" جاء ميل خطك اللوغاريتمي "+ex.slope.toFixed(3)+" مقابل ميل دي برولي المتوقع -0.500 من "+ex.done+" صفوف قست قطري حلقتيها بنفسك بسحب علامة القياس على مسطرة الشاشة، ومتوسط تباعدك للحلقة الرئيسية "+ex.meanD1.toFixed(4)+" nm بنسبة خطأ "+ex.errD.toFixed(1)+"٪.",
          "Your measured outcome in this session: on target "+ex.sampleName+" the slope of your log-log line came out as "+ex.slope.toFixed(3)+" against the expected de Broglie slope of -0.500, from "+ex.done+" rows whose two ring diameters you measured yourself by dragging the measuring marker on the screen ruler, and your mean main-ring spacing as "+ex.meanD1.toFixed(4)+" nm, a percentage error of "+ex.errD.toFixed(1)+"%.");
      }
    }
  }catch(e){}
  var verdict=PRED54.correct
    ?L54("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. الطول الموجي من قطر الحلقة الداخلية هو القطر في تباعدها المعلن على ضعف طول الأنبوبة: 44.75 في 0.213 على 110 يساوي نحو 0.0867 nm، وهو طول موجة إلكترون سرّعه جهد 200 V.",
      "Verdict on your prediction: it agrees with the law of the bench. The wavelength from the inner ring diameter is the diameter times its stated spacing over twice the tube length: 44.75 times 0.213 over 110 is about 0.0867 nm, the wavelength of an electron accelerated through 200 V.")
    :PRED54.i===1
    ?L54("والحكم على توقعك: وضعت تباعد الحلقة الخارجية مكان تباعد الداخلية. الحلقة الداخلية للتباعد الأكبر 0.213 nm والخارجية للأصغر 0.123 nm، وبالتباعد الأصغر خرج الطول الموجي نحو 0.0500 nm، أصغر من الحقيقة. الصحيح: 44.75 في 0.213 على 110 يساوي نحو 0.0867 nm.",
      "Verdict on your prediction: you put the spacing of the outer ring in place of the inner one. The inner ring belongs to the larger spacing, 0.213 nm, and the outer to the smaller, 0.123 nm, and with the smaller spacing the wavelength came out as about 0.0500 nm, smaller than the truth. The right route: 44.75 times 0.213 over 110 is about 0.0867 nm.")
    :L54("والحكم على توقعك: أسقطت عامل الاثنين من هندسة الأنبوبة. قطر الحلقة ضعف نصف قطرها على الشاشة، فالعلاقة هي الطول الموجي يساوي القطر في التباعد على ضعف طول الأنبوبة، وبطول الأنبوبة وحده في المقام خرج نحو 0.173 nm، ضعف الحقيقة. الصحيح: 44.75 في 0.213 على 110 يساوي نحو 0.0867 nm.",
      "Verdict on your prediction: you dropped the factor two of the tube geometry. The ring diameter is twice its radius on the screen, so the relation is the wavelength equals the diameter times the spacing over twice the tube length, and with the tube length alone in the denominator it came out as about 0.173 nm, twice the truth. The right route: 44.75 times 0.213 over 110 is about 0.0867 nm.");
  var div=document.createElement("div");
  div.className="c54-result";div.id="exp54Result";
  div.innerHTML="<b>"+L54("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED54.choiceEn:PRED54.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L54("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn54=btn.onclick;
    btn.onclick=function(){
      if(is54()&&!PRED54){flashPred();return;}
      var r=prevBtn54.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED54)LAB_SESSION.pred54=PRED54;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter54=enterLab;
    enterLab=function(){
      if(is54()&&!PRED54){try{render54();}catch(e){}flashPred();return;}
      return prevEnter54.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen54=openExp;
    openExp=function(n){
      var r=prevOpen54.apply(this,arguments);
      try{if(+n===54)render54();else hide54();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang54=applyLang;
    applyLang=function(l){
      var r=prevLang54.apply(this,arguments);
      try{if(is54())render54();else hide54();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp54=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp54.apply(this,arguments);
      try{if(exp&&exp.n===54&&PRED54)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is54())render54();}catch(e){}
})();
