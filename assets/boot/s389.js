
"use strict";
/* =====================================================================
   Exp 55 ONLY (Lab System V2, forty-second conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED55=null;
var PRED_Q={
  ar:"مصدر على هذه المنصة طول موجته المعلن 0.050 nm، وتباعد بلورة المحلل المعلن 0.201 nm. سحبت ذراع الكاشف حتى وقفت عند زاوية تشتت 90.0°، فعرضت لوحة محلل البلورة زاوية براج لقمة التشتت 7.493°. ما الطول الموجي المشتت الذي تسجّله المنصة في هذا الصف؟",
  en:"A source on this bench has a stated wavelength of 0.050 nm, and the stated analyzer crystal spacing is 0.201 nm. You dragged the detector arm until it stood at a scattering angle of 90.0 degrees, and the crystal analyzer panel displayed the Bragg angle of the scattered peak as 7.493 degrees. What scattered wavelength does the bench record in this row?"};
var PRED_OPTS=[
  {ar:"نحو 0.0524 nm: الطول الموجي المشتت يساوي ضعف تباعد المحلل في جيب زاوية براج، أي 0.402 في جيب 7.493°، أطول من طول موجة المصدر بمقدار طول موجة كومبتون عند 90°",en:"About 0.0524 nm: the scattered wavelength is twice the analyzer spacing times the sine of the Bragg angle, that is 0.402 times sin(7.493 degrees), longer than the source wavelength by one Compton wavelength at 90 degrees"},
  {ar:"نحو 0.0500 nm: الطول الموجي المشتت يساوي طول موجة المصدر نفسه، فالتشتت لا يغيّر طول موجة الأشعة",en:"About 0.0500 nm: the scattered wavelength equals the source wavelength itself, for scattering does not change the wavelength of the rays"},
  {ar:"نحو 0.0549 nm: الطول الموجي المشتت يساوي 0.050 زائد ضعف طول موجة كومبتون، فالانزياح عند 90° هو الانزياح الأقصى",en:"About 0.0549 nm: the scattered wavelength is 0.050 plus twice the Compton wavelength, for the shift at 90 degrees is the maximum shift"}];
function L55(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is55(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===55&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[55]));}catch(e){return false;}}
function isConverted55(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===78||n===79||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===33||n===34||n===35||n===37||n===51||n===53||n===54||n===55||n===97||n===100||n===4||n===5||n===10;}
function curN55(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c55-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c55-opt'+(PRED55&&PRED55.i===i?" sel":"")+'" data-pred55="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L55("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L55("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c55-locknote" id="exp55LockNote"></p>';
}
function render55(){
  if(!is55()){hide55();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp55Method"),obj=mkCard("exp55Objectives"),princ=mkCard("exp55Principle"),pred=mkCard("exp55Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L55("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L55("لاحظ أجهزة المنصة: مصدر أشعة سينية تضغط جسمه لتبديل الطاقة وهدف جرافيت عند مركز طاولة دوارة على تدريج درجات مطبوع وذراع كاشف تسحبها بيدك حول الهدف ووسادتا خطوة ±0.1° ونافذة قراءة لزاوية التشتت الواقفة، ولوحة محلل بلورة (فلوريد الليثيوم، تباعدها المعلن 0.201 nm) تعرض زاوية براج لقمة التشتت والطول الموجي المشتت المحسوب منها، وبطاقة بيانات معلنة بطول موجة المصدر، وشرائح مصادر ثلاثة A وB وC بأطوال موجية معلنة مختلفة ولكل مصدر صفوفه وجدوله واستخراجه المحفوظة، وإكمال مصدر واحد يحقق هدف التجربة.","Note the apparatus of the bench: an X-ray source whose body you tap to switch the power, a graphite target at the centre of a turntable on a printed degree scale, a detector arm you drag by hand around the target, two step pads of 0.1 degree and a readout window for the standing scattering angle; a crystal analyzer panel (lithium fluoride, its stated spacing 0.201 nm) displaying the Bragg angle of the scattered peak and the scattered wavelength computed from it; a stated data card with the source wavelength; and three source chips, A, B and C, at different stated wavelengths, each source keeping its own preserved rows, table and extraction, and completing one source achieves the goal of the experiment.")+"</li>"
    +"<li>"+L55("اختر مصدرًا بشريحته فوق المشهد ولاحظ طول موجته المعلن على بطاقة البيانات، ثم شغّل الطاقة بضغط جسم مصدر الأشعة السينية في المشهد: الطاقة مطفأة تكون نافذة القراءة ولوحة المحلل مظلمتين والتسجيل مرفوضًا وصفوفك محفوظة كما هي.","Choose a source with its chip above the scene and note its stated wavelength on the data card, then switch the power on by tapping the body of the X-ray source in the scene: with the power off the readout window and the analyzer panel are dark, recording is refused, and your rows are kept as they are.")+"</li>"
    +"<li>"+L55("اسحب ذراع الكاشف بيدك حول هدف الجرافيت حتى تقف عند زاوية التشتت الأولى على تدريج الدرجات، واضبط الزاوية بوسادتي خطوة الذراع ±0.1° أسفل المشهد (كل ضغطة تحرّك الذراع عُشر درجة وتُطبَّق لحظة الضغط نفسها) أو بأسهم لوحة المفاتيح، واقرأ الزاوية الواقفة في نافذة القراءة لأقرب 0.1°، واقرأ زاوية براج لقمة التشتت على لوحة المحلل: منها يخرج الطول الموجي المشتت بعلاقة براج المعلنة ويعرضه عنوان اللوحة.","Drag the detector arm by hand around the graphite target until it stands at your first scattering angle on the degree scale, refine the angle with the two arm step pads, ±0.1°, at the bottom of the scene (each tap moves the arm by a tenth of a degree and applies at the moment of the tap itself) or with the keyboard arrows, read the standing angle in the readout window to the nearest 0.1 degree, and read the Bragg angle of the scattered peak on the analyzer panel: from it the scattered wavelength follows by the stated Bragg relation and the panel headline displays it.")+"</li>"
    +"<li>"+L55("اضغط زر تسجيل هذه الزاوية فيُختم الصف بزاوية الذراع الواقفة والطول الموجي المشتت المحسوب من زاوية براج المعروضة نفسها والانزياح وقيمة (1 ناقص cos الزاوية). كرر عند زوايا أخرى حتى خمس زوايا مختلفة على الأقل، مثل 30 و60 و90 و120 و150 درجة، بحيث يمتد (1 ناقص cos) عندك على 1.2 على الأقل، وراجع صفوفك من لوحة الجدول، وانتبه أن صفًا جديدًا عند زاوية مسجلة يحل محل صف تلك الزاوية.","Press Record this angle, so the row is stamped with the standing arm angle, the scattered wavelength computed from that very displayed Bragg angle, the shift, and the value of (1 minus cos of the angle). Repeat at other angles up to at least five different angles, such as 30, 60, 90, 120 and 150 degrees, so that your (1 minus cos) values span at least 1.2, and review your rows from the Table panel, noting that a new row at a recorded angle replaces the row of that angle.")+"</li>"
    +"<li>"+L55("افتح لوحة الرسم والاستخراج: رسم انزياح الطول الموجي مقابل (1 ناقص cos الزاوية) وخط المطابقة المار بنقطة الأصل، وخطوات الاستخراج بأرقامك: ميل خطك وهو طول موجة كومبتون الذي قسته، مقابل المقبول 2.426 pm ونسبة خطئك. ثم اضغط زر الإنهاء، أو اختر مصدرًا آخر بشريحته وقسه بالطريقة نفسها.","Open the graph and extraction panel: the graph of the wavelength shift against (1 minus cos of the angle) with the fit line through the origin, and the extraction steps with your numbers: the slope of your line, your measured Compton wavelength, against the accepted 2.426 pm and your percentage error. Then press the finish button, or choose another source with its chip and measure it in the same way.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L55("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L55("تفهم أن الفوتون عند طاقات الأشعة السينية جسيم له زخم: يصطدم بإلكترون شبه حر في الجرافيت فيرتد عنه مسلّمًا إياه جزءًا من طاقته، فيخرج أفقر طاقة وأطول موجة، والانزياح الذي تقيسه بيدك هو بصمة هذا التصادم.","Understand that at X-ray energies the photon is a particle carrying momentum: it strikes a nearly free electron in the graphite and rebounds, handing it part of its energy, so it leaves poorer in energy and longer in wavelength, and the shift you measure by hand is the signature of this collision.")+"</li>"
    +"<li>"+L55("تقيس طولًا موجيًا بزاوية براج: الطول الموجي المشتت لا يُقرأ مباشرة، بل تقيسه بلورة المحلل بعلاقة براج من زاوية قمتها والتباعد المعلن، والطول المسجل هو المحسوب من زاوية براج المعروضة نفسها.","Measure a wavelength with a Bragg angle: the scattered wavelength is not read directly, but the analyzer crystal measures it through the Bragg relation from the angle of its peak and the stated spacing, and the recorded wavelength is the one computed from that very displayed Bragg angle.")+"</li>"
    +"<li>"+L55("تستخرج ثابتًا كونيًا من ميل خط: الانزياح مقابل (1 ناقص cos الزاوية) خط مار بنقطة الأصل ميله طول موجة كومبتون، والامتداد الواسع في الزاوية هو ما يجعل الميل ثابتًا، والانزياح عند أي زاوية لا يعتمد على المصدر ولا على المادة بل على الزاوية وحدها.","Extract a universal constant from the slope of a line: the shift against (1 minus cos of the angle) is a line through the origin whose slope is the Compton wavelength, the wide span in angle is what keeps the slope steady, and the shift at any angle depends on the angle alone, not on the source and not on the material.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L55("مبدأ العمل","Principle of work")+"</h2><p>"
    +L55("كومبتون قاس أشعة سينية تتشتت عن الجرافيت فوجد طولها الموجي يزداد مع زاوية التشتت، وهو ما لا تفسره الموجة الكلاسيكية التي تتشتت من غير أن يتغير طولها. التفسير أن الفوتون عند هذه الطاقات يتصرف كجسيم له طاقة وزخم، يصطدم تصادمًا مرنًا بإلكترون شبه حر في الجرافيت، وحفظ الطاقة والزخم معًا يجعل انزياح الطول الموجي يعتمد على زاوية التشتت وحدها: صفر في الأمام، ويساوي طول موجة كومبتون، وهو ثابت بلانك على كتلة الإلكترون في سرعة الضوء، عند 90 درجة، وضعفه عند الارتداد الكامل. ولا يُقرأ الطول الموجي المشتت مباشرة على هذه المنصة: بلورة محلل من فلوريد الليثيوم تباعدها المعلن 0.201 nm تعكس قمة التشتت عند زاوية براجها، ومنها يخرج الطول الموجي بعلاقة براج، والانزياح هو فرقه عن طول موجة المصدر المعلن. ورسم الانزياح مقابل (1 ناقص cos الزاوية) يحوّل القانون إلى خط مستقيم مار بنقطة الأصل، لأن الانزياح يختفي حين لا تشتت، فميل الخط المقاس من صفوفك هو طول موجة كومبتون نفسه.","Compton measured X-rays scattering off graphite and found their wavelength growing with the scattering angle, which the classical wave, scattering without changing its wavelength, cannot explain. The explanation is that at these energies the photon behaves as a particle with energy and momentum, colliding elastically with a nearly free electron in the graphite, and conservation of energy and momentum together makes the wavelength shift depend on the scattering angle alone: zero in the forward direction, equal to the Compton wavelength, Planck's constant over the electron mass times the speed of light, at 90 degrees, and twice it at full backscattering. The scattered wavelength is not read directly on this bench: a lithium fluoride analyzer crystal of stated spacing 0.201 nm reflects the scattered peak at its Bragg angle, from which the wavelength follows by the Bragg relation, and the shift is its difference from the stated source wavelength. Plotting the shift against (1 minus cos of the angle) turns the law into a straight line through the origin, because the shift vanishes when there is no scattering, so the slope of the line measured from your rows is the Compton wavelength itself.")
    +'</p><div class="c55-formula" dir="ltr">Δλ = λC (1 − cos θ) · λ\' = 2d sin θB</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred55]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred55"));};});
  syncGate();
}
function hide55(){
  ["exp55Method","exp55Objectives","exp55Principle","exp55Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted55(curN55())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c55-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is55()){
    var ok=!!PRED55;
    btn.disabled=!ok;btn.classList.toggle("c55-locked",!ok);
    var note=document.getElementById("exp55LockNote");
    if(note)note.textContent=ok
      ?L55("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L55("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted55(curN55())){btn.disabled=false;btn.classList.remove("c55-locked");}
}
function flashPred(){
  var p=document.getElementById("exp55Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c55-flash");void p.offsetWidth;p.classList.add("c55-flash");
}
function choosePred(i){
  PRED55={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred55=PRED55;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred55=PRED55;}catch(e){}
  render55();
}
function exFromBench55(b){
  try{
    if(window.ORB_LAB_55&&typeof window.ORB_LAB_55.extract==="function")return window.ORB_LAB_55.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp55Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[55]:null;}catch(e){}
  if(rep){try{rep.pred55={i:PRED55.i,correct:PRED55.correct,choiceAr:PRED55.choiceAr,choiceEn:PRED55.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred55=PRED55;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench55(s.bench);
      if(ex&&ex.ok){
        meas=L55("نتيجتك المقاسة في الجلسة دي: على المصدر "+ex.sampleName+" جاء ميل خطك المار بنقطة الأصل "+ex.slope.toFixed(3)+" pm، وهو طول موجة كومبتون الذي قسته، مقابل المقبول 2.426 pm بنسبة خطأ "+ex.err.toFixed(1)+"٪، من "+ex.done+" زوايا مختلفة سحبت ذراع الكاشف إليها بنفسك وقرأت زاوية براج عند كل منها على لوحة المحلل.",
          "Your measured outcome in this session: on source "+ex.sampleName+" the slope of your through origin line came out as "+ex.slope.toFixed(3)+" pm, your measured Compton wavelength, against the accepted 2.426 pm, a percentage error of "+ex.err.toFixed(1)+"%, from "+ex.done+" different angles that you dragged the detector arm to yourself, reading the Bragg angle at each one on the analyzer panel.");
      }
    }
  }catch(e){}
  var verdict=PRED55.correct
    ?L55("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. الطول الموجي المشتت من زاوية براج المعروضة هو ضعف تباعد المحلل في جيبها: 0.402 في جيب 7.493° يساوي نحو 0.0524 nm، أطول من طول موجة المصدر 0.050 nm بمقدار طول موجة كومبتون واحد، لأن (1 ناقص cos 90°) يساوي واحدًا.",
      "Verdict on your prediction: it agrees with the law of the bench. The scattered wavelength from the displayed Bragg angle is twice the analyzer spacing times its sine: 0.402 times sin(7.493 degrees) is about 0.0524 nm, longer than the source wavelength of 0.050 nm by one Compton wavelength, because (1 minus cos 90 degrees) equals one.")
    :PRED55.i===1
    ?L55("والحكم على توقعك: توقعت تشتتًا بلا انزياح، وهي صورة الموجة الكلاسيكية. لكن الفوتون هنا جسيم له زخم يسلّم الإلكترون جزءًا من طاقته فيطول طوله الموجي: عند 90° الانزياح طول موجة كومبتون كامل، والصحيح من زاوية براج المعروضة: 0.402 في جيب 7.493° يساوي نحو 0.0524 nm لا 0.0500 nm.",
      "Verdict on your prediction: you expected scattering with no shift, the classical wave picture. But here the photon is a particle with momentum that hands the electron part of its energy, so its wavelength grows: at 90 degrees the shift is a full Compton wavelength, and the right route from the displayed Bragg angle is 0.402 times sin(7.493 degrees), about 0.0524 nm, not 0.0500 nm.")
    :L55("والحكم على توقعك: وضعت انزياح الارتداد الكامل عند 90°. ضعف طول موجة كومبتون يحدث عند 180° فقط، لأن (1 ناقص cos 180°) يساوي اثنين، أما عند 90° فالعامل واحد والانزياح طول موجة كومبتون واحد. الصحيح من زاوية براج المعروضة: 0.402 في جيب 7.493° يساوي نحو 0.0524 nm لا 0.0549 nm.",
      "Verdict on your prediction: you put the full backscattering shift at 90 degrees. Twice the Compton wavelength happens only at 180 degrees, because (1 minus cos 180 degrees) equals two, while at 90 degrees the factor is one and the shift is one Compton wavelength. The right route from the displayed Bragg angle is 0.402 times sin(7.493 degrees), about 0.0524 nm, not 0.0549 nm.");
  var div=document.createElement("div");
  div.className="c55-result";div.id="exp55Result";
  div.innerHTML="<b>"+L55("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED55.choiceEn:PRED55.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L55("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn55=btn.onclick;
    btn.onclick=function(){
      if(is55()&&!PRED55){flashPred();return;}
      var r=prevBtn55.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED55)LAB_SESSION.pred55=PRED55;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter55=enterLab;
    enterLab=function(){
      if(is55()&&!PRED55){try{render55();}catch(e){}flashPred();return;}
      return prevEnter55.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen55=openExp;
    openExp=function(n){
      var r=prevOpen55.apply(this,arguments);
      try{if(+n===55)render55();else hide55();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang55=applyLang;
    applyLang=function(l){
      var r=prevLang55.apply(this,arguments);
      try{if(is55())render55();else hide55();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp55=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp55.apply(this,arguments);
      try{if(exp&&exp.n===55&&PRED55)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is55())render55();}catch(e){}
})();
