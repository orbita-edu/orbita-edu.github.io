
"use strict";
/* =====================================================================
   Exp 58 ONLY (Lab System V2, forty-fifth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED58=null;
var PRED_Q={
  ar:"مثال عددي على طريقة استخراج هذه المنصة نفسها: سجّلت موضعي بقعتي الحيود من الرتبة الأولى على مسطرة الشاشة عند ‎-44.5 cm و‎+44.5 cm، وبعد الشاشة المعلن 0.50 m وطول موجة الليزر المعلن 532 nm. ما تباعد الجسيمات الذي تخرجه العلاقة المعلنة على المنصة؟",
  en:"A numerical example on this bench's own extraction method: you recorded the positions of the two first order diffraction spots on the screen ruler at -44.5 cm and +44.5 cm, with a stated screen distance of 0.50 m and a stated laser wavelength of 532 nm. What particle spacing does the stated relation on the bench give?"};
var PRED_OPTS=[
  {ar:"نحو 800 nm: الامتداد بين البقعتين 89.0 cm ونصفه 44.5 cm، فظل زاوية الحيود هو 0.445 على 0.50 والزاوية نحو 41.7 درجة، والتباعد هو 532 على جيب الزاوية",en:"About 800 nm: the span between the spots is 89.0 cm and half of it is 44.5 cm, so the tangent of the diffraction angle is 0.445 over 0.50 and the angle is about 41.7 degrees, and the spacing is 532 over the sine of the angle"},
  {ar:"نحو 610 nm: ظل زاوية الحيود هو الامتداد كله، 0.890 m، على بعد الشاشة 0.50 m، والتباعد هو 532 على جيب تلك الزاوية",en:"About 610 nm: the tangent of the diffraction angle is the whole span, 0.890 m, over the screen distance of 0.50 m, and the spacing is 532 over the sine of that angle"},
  {ar:"نحو 400 nm: الزاوية نحو 41.7 درجة كما في الحساب الأول، لكن التباعد هو 532 على ضعف جيب الزاوية",en:"About 400 nm: the angle is about 41.7 degrees as in the first reckoning, but the spacing is 532 over twice the sine of the angle"}];
function L58(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is58(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===58&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[58]));}catch(e){return false;}}
function isConverted58(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===78||n===79||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===33||n===34||n===35||n===37||n===51||n===53||n===54||n===55||n===56||n===57||n===58||n===97||n===100||n===4||n===5||n===10;}
function curN58(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c58-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c58-opt'+(PRED58&&PRED58.i===i?" sel":"")+'" data-pred58="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L58("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L58("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c58-locknote" id="exp58LockNote"></p>';
}
function render58(){
  if(!is58()){hide58();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp58Method"),obj=mkCard("exp58Objectives"),princ=mkCard("exp58Principle"),pred=mkCard("exp58Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L58("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L58("لاحظ أجهزة المنصة: سكة بصرية عليها ليزر أخضر معلن الطول الموجي 532 nm وعينة جسيمات وشاشة بعدها المعلن 0.50 m بمسطرة سنتيمترية وعلامة قياس تُسحب باليد، ولوحة تحكم أسفل المشهد فيها مفتاح طاقة ونافذة قيمة واقفة ووسادتا خطوة، وبطاقة بيانات معلنة، وفي المرحلة الثانية منظر مجهر بشبكة ميكرومترية وشعيرة تصويب تُسحب باليد وترمومتر زجاجي وساعة إيقاف. وعلى شرائح المعلّقات ثلاثة معلّقات لاتكس A وB وC حجم جسيماتها هو المجهول، ولكل معلّق مواضعه وخطواته ورسمه واستخراجه المحفوظة، وإكمال معلّق واحد يحقق هدف التجربة.","Note the apparatus of the bench: an optical rail carrying a green laser of stated wavelength 532 nm, a nanoparticle sample and a screen at a stated distance of 0.50 m with a centimetre ruler and a hand-dragged measuring marker, a control deck at the foot of the scene carrying a power rocker, a standing value window and two step pads, a stated data card, and in stage two a microscope view with a micrometre grid and a hand-dragged crosshair, a glass thermometer and a stopwatch. On the suspension chips stand three latex suspensions, A, B and C, whose particle size is the unknown, each suspension keeping its own preserved positions, steps, graph and extraction, and completing one suspension achieves the goal of the experiment.")+"</li>"
    +"<li>"+L58("اختر معلّقًا بشريحته فوق المشهد، ثم شغّل الطاقة بضغط مفتاح الطاقة على لوحة التحكم أسفل المشهد وابقَ في المرحلة الأولى، فالتسجيل مرفوض والطاقة مطفأة وقراءاتك محفوظة كما هي.","Choose a suspension with its chip above the scene, then switch the power on by tapping the power rocker on the control deck at the foot of the scene and stay in stage one, for recording is refused while the power is off and your readings are kept as they are.")+"</li>"
    +"<li>"+L58("اختر الهدف الأيسر (الرتبة ‎-1)، واسحب علامة القياس بيدك على مسطرة الشاشة حتى يقف خطها على مركز بقعته، واضبط وقوفها بوسادتي خطوة اللوحة ‎±0.5 cm (كل ضغطة تحرّك العلامة خطوة واحدة وتُطبَّق لحظة الضغط نفسها) أو بسهمَي لوحة المفاتيح، واقرأ موضعها الواقف في نافذة اللوحة، وسجّل موضع هذا الهدف، ثم كرر مع الهدف الأيمن (الرتبة ‎+1).","Choose the left target (order -1), drag the measuring marker by hand on the screen ruler until its line stands on the centre of its spot, refine its standing with the deck's two step pads, ±0.5 cm (each tap moves the marker by one step and applies at the moment of the tap itself) or with the keyboard arrows, read its standing position in the deck window, and record this target position, then repeat with the right target (order +1).")+"</li>"
    +"<li>"+L58("افتح المرحلة الثانية من شريحتها، فهي مقفلة حتى يكتمل موضعا البقعتين لهذا المعلّق: اقرأ حرارة حمّام الماء على الترمومتر ولاحظ اللزوجة المعلنة عندها على بطاقة البيانات، ويمكنك ضبط الحرارة من شرائحها قبل بدء الخطوات. ولكل خطوة من الخطوات الخمس شغّل ساعة الإيقاف حتى فترتها المعلنة (10 ثم 20 ثم 30 ثم 40 ثم 50 ثانية من زمن التجربة) ثم أوقفها فيستقر الجسيم، واسحب شعيرة التصويب بيدك حتى يطابق مركزها مركزه، واضبطها بوسادات الخطوة ‎±0.1 µm أو بالأسهم، واقرأ إحداثياتها في نافذة القراءة داخل المشهد، وسجّل موضع الجسيم لهذه الخطوة.","Open stage two from its chip, for it stays locked until both spot positions are complete for this suspension: read the water bath temperature on the thermometer and note the viscosity stated at it on the data card, and you may set the temperature from its chips before starting the steps. For each of the five steps run the stopwatch to its stated interval (10, then 20, 30, 40 and 50 seconds of experiment time) and stop it so the particle settles, drag the crosshair by hand until its centre matches its centre, refine it with the step pads or the arrows, read its coordinates in the readout window inside the scene, and record the particle position for this step.")+"</li>"
    +"<li>"+L58("راجع مواضعك وخطواتك من لوحة الجدول، وافتح لوحة الرسم والاستخراج: رسم مربع إزاحة خطواتك مقابل زمنها من صفوفك وخطوات الاستخراج بأرقامك، تباعد جسيماتك من امتداد البقعتين، وثابت انتشارك من ميل الخط، ونصف قطرك بعلاقة ستوكس أينشتاين، وفحص الاتساق بين المسطرتين، ثم اضغط زر الإنهاء فيها، أو اختر معلّقًا آخر بشريحته وقسه بالطريقة نفسها.","Review your positions and steps from the Table panel, and open the graph and extraction panel: the graph of your step squared displacement against its time from your rows and the extraction steps with your numbers, your particle spacing from the span of the two spots, your diffusion constant from the slope of the line, your radius by the Stokes-Einstein relation, and the consistency check between the two rulers, then press the finish button in it, or choose another suspension with its chip and measure it in the same way.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L58("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L58("تقيس تباعدًا نانومتريًا بمسطرة سنتيمترية: طبقة الجسيمات المتراصة محزوز حيود تباعده هو قطر الجسيم نفسه، فمن موضعي بقعتي الرتبة الأولى اللذين سجلتهما بنفسك وبعد الشاشة المعلن تخرج زاوية الحيود، ومنها التباعد بالعلاقة المعلنة.","Measure a nanometre spacing with a centimetre ruler: the close packed layer of the particles is a diffraction grating whose spacing is the particle diameter itself, so from the two first order spot positions you recorded yourself and the stated screen distance the diffraction angle follows, and from it the spacing by the stated relation.")+"</li>"
    +"<li>"+L58("تقرأ الحركة البراونية قانونًا كميًا: مربع إزاحة الجسيم في كل خطوة يكبر خطيًا مع زمن الخطوة، فميل خطك الذي رسمته من مواضعك أنت هو أربعة أمثال ثابت الانتشار، لا مجرد رقص عشوائي بلا رقم.","Read Brownian motion as a quantitative law: the squared displacement of the particle in each step grows linearly with the step time, so the slope of your own line from your positions is four times the diffusion constant, not a mere random dance with no number in it.")+"</li>"
    +"<li>"+L58("تربط الانتشار بالحجم: علاقة ستوكس أينشتاين تجعل ثابت الانتشار أكبر كلما صغُر الجسيم، فمن ميل خطك وحرارة الحمّام ولزوجته المعلنتين يخرج نصف قطرك، واتفاقه مع نصف تباعد الحيود حكم مسطرتين فيزيائيتين مختلفتين على الحجم نفسه.","Connect diffusion with size: the Stokes-Einstein relation makes the diffusion constant larger the smaller the particle, so from the slope of your line and the stated bath temperature and viscosity your radius follows, and its agreement with half the diffraction spacing is the verdict of two different physical rulers on the same size.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L58("مبدأ العمل","Principle of work")+"</h2><p>"
    +L58("طبقة واحدة متراصة من جسيمات متساوية تعمل محزوز حيود منتظمًا: صفوفها المتوازية تباعدها هو قطر الجسيم نفسه لأن الجسيمات متلامسة، فحين يضيئها ليزر معلوم الطول الموجي تنحرف بقع الرتبة الأولى بزاوية يحكمها شرط الحيود، جيبها يساوي الطول الموجي على التباعد. وموضعا البقعتين على شاشة بعيدة بمسافة معلومة يعطيان ظل الزاوية من نصف الامتداد بينهما، فتخرج الزاوية ثم التباعد من قياسك أنت على مسطرة سنتيمترية، وهي مسطرة الضوء. والجسيمات نفسها في الماء لا تسكن أبدًا: جزيئات السائل تضربها من كل الجهات وضرباتها لا تتوازن على جسم بهذا الصغر، فيرقص الجسيم رقصًا عشوائيًا متوسط مربع إزاحته في زمن ما يساوي أربعة أمثال ثابت انتشاره في الزمن، وثابت الانتشار نفسه تربطه علاقة ستوكس أينشتاين بحرارة السائل ولزوجته ونصف قطر الجسيم: كلما صغُر الجسيم رقص أعنف وانتشر أسرع. فميل خط مربع الإزاحة مقابل الزمن من خطواتك يعطي ثابت الانتشار، ومنه نصف القطر، وهي مسطرة الحرارة، واتفاق المسطرتين المستقلتين على الحجم نفسه هو الحكم الذي تستخرجه هنا.","A single close packed layer of equal particles acts as a regular diffraction grating: its parallel rows are spaced by the particle diameter itself because the particles touch, so when a laser of known wavelength illuminates it, the first order spots bend at an angle governed by the diffraction condition, whose sine equals the wavelength over the spacing. The positions of the two spots on a screen at a known distance give the tangent of the angle from half the span between them, so the angle and then the spacing come out of your own measurement on a centimetre ruler, and that is the ruler of light. The same particles in water never sit still: the molecules of the liquid strike them from every side and their strikes do not balance on a body this small, so the particle dances a random dance whose mean squared displacement in a given time equals four times its diffusion constant times the time, and the diffusion constant itself is tied by the Stokes-Einstein relation to the temperature and viscosity of the liquid and the radius of the particle: the smaller the particle, the more violent the dance and the faster the diffusion. So the slope of your squared displacement against time line from your steps gives the diffusion constant, and from it the radius, and that is the ruler of heat, and the agreement of the two independent rulers on the same size is the verdict you extract here.")
    +'</p><div class="c58-formula" dir="ltr">d = λ / sin θ · ⟨Δr²⟩ = 4 D t · D = kB T / (6 π η r)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred58]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred58"));};});
  syncGate();
}
function hide58(){
  ["exp58Method","exp58Objectives","exp58Principle","exp58Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted58(curN58())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c58-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is58()){
    var ok=!!PRED58;
    btn.disabled=!ok;btn.classList.toggle("c58-locked",!ok);
    var note=document.getElementById("exp58LockNote");
    if(note)note.textContent=ok
      ?L58("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L58("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted58(curN58())){btn.disabled=false;btn.classList.remove("c58-locked");}
}
function flashPred(){
  var p=document.getElementById("exp58Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c58-flash");void p.offsetWidth;p.classList.add("c58-flash");
}
function choosePred(i){
  PRED58={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred58=PRED58;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred58=PRED58;}catch(e){}
  render58();
}
function exFromBench58(b){
  try{
    if(window.ORB_LAB_58&&typeof window.ORB_LAB_58.extract==="function")return window.ORB_LAB_58.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp58Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[58]:null;}catch(e){}
  if(rep){try{rep.pred58={i:PRED58.i,correct:PRED58.correct,choiceAr:PRED58.choiceAr,choiceEn:PRED58.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred58=PRED58;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench58(s.bench);
      if(ex&&ex.ok){
        meas=L58("نتيجتك المقاسة في الجلسة دي: على المعلّق "+ex.suspensionName+" جاء تباعد جسيماتك من امتداد بقعتيك "+ex.span.toFixed(1)+" cm هو "+ex.dHat.toFixed(0)+" nm مقابل المقبول "+ex.acceptedSpacing+" nm بنسبة خطأ "+ex.errD.toFixed(1)+"٪، ونصف قطرك من ميل خط مربع إزاحة خطواتك الخمس "+ex.rHat.toFixed(0)+" nm مقابل المقبول "+ex.acceptedRadius+" nm بنسبة خطأ "+ex.errR.toFixed(1)+"٪، واتفقت المسطرتان بنسبة فرق "+ex.consDiff.toFixed(1)+"٪.",
          "Your measured outcome in this session: on suspension "+ex.suspensionName+" your particle spacing from your span of "+ex.span.toFixed(1)+" cm came out as "+ex.dHat.toFixed(0)+" nm against the accepted "+ex.acceptedSpacing+" nm, a percentage error of "+ex.errD.toFixed(1)+"%, and your radius from the slope of your five step squared displacement line was "+ex.rHat.toFixed(0)+" nm against the accepted "+ex.acceptedRadius+" nm, a percentage error of "+ex.errR.toFixed(1)+"%, and the two rulers agreed to a difference of "+ex.consDiff.toFixed(1)+"%.");
      }
    }
  }catch(e){}
  var verdict=PRED58.correct
    ?L58("والحكم على توقعك: اتفق مع طريقة الاستخراج فعلًا. الامتداد 89.0 cm ونصفه 44.5 cm، فظل الزاوية 0.445 على 0.50 والزاوية نحو 41.7 درجة، و532 على جيبها يعطي نحو 800 nm.",
      "Verdict on your prediction: it agrees with the extraction method. The span is 89.0 cm and half of it is 44.5 cm, so the tangent of the angle is 0.445 over 0.50 and the angle is about 41.7 degrees, and 532 over its sine gives about 800 nm.")
    :PRED58.i===1
    ?L58("والحكم على توقعك: وضعت الامتداد كله فوق بعد الشاشة، لكن ذراع الظل هي نصف الامتداد: البقعتان على جانبي المركز، فموضع كل بقعة من المركز 44.5 cm لا 89.0 cm. بظل يساوي 0.445 على 0.50 تخرج الزاوية نحو 41.7 درجة والتباعد نحو 800 nm لا 610 nm.",
      "Verdict on your prediction: you put the whole span over the screen distance, but the tangent arm is half the span: the spots sit on the two sides of the centre, so each spot stands 44.5 cm from the centre, not 89.0 cm. With a tangent of 0.445 over 0.50 the angle is about 41.7 degrees and the spacing about 800 nm, not 610 nm.")
    :L58("والحكم على توقعك: أدخلت عامل اثنين زائدًا في علاقة المحزوز. شرط الرتبة الأولى هنا هو d في جيب الزاوية يساوي الطول الموجي نفسه، بلا ضعف، فالتباعد 532 على جيب 41.7 درجة، نحو 800 nm لا 400 nm، و400 nm هي نصف قطر الجسيم لا تباعده.",
      "Verdict on your prediction: you carried an extra factor of two into the grating relation. The first order condition here is d times the sine of the angle equals the wavelength itself, with no doubling, so the spacing is 532 over the sine of 41.7 degrees, about 800 nm, not 400 nm, and 400 nm is the radius of the particle, not its spacing.");
  var div=document.createElement("div");
  div.className="c58-result";div.id="exp58Result";
  div.innerHTML="<b>"+L58("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED58.choiceEn:PRED58.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L58("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn58=btn.onclick;
    btn.onclick=function(){
      if(is58()&&!PRED58){flashPred();return;}
      var r=prevBtn58.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED58)LAB_SESSION.pred58=PRED58;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter58=enterLab;
    enterLab=function(){
      if(is58()&&!PRED58){try{render58();}catch(e){}flashPred();return;}
      return prevEnter58.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen58=openExp;
    openExp=function(n){
      var r=prevOpen58.apply(this,arguments);
      try{if(+n===58)render58();else hide58();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang58=applyLang;
    applyLang=function(l){
      var r=prevLang58.apply(this,arguments);
      try{if(is58())render58();else hide58();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp58=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp58.apply(this,arguments);
      try{if(exp&&exp.n===58&&PRED58)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is58())render58();}catch(e){}
})();
