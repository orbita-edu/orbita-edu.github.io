
"use strict";
/* =====================================================================
   Exp 37 ONLY (Lab System V2, thirty-eighth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED37=null;
var PRED_Q={
  ar:"محزز هذه المنصة معلن: 600 خط في المليمتر، فتباعده d يساوي 1666.7 nm. حاذيت الخط الأحمر على شعيرة التلسكوب في الرتبة الأولى فسجّلت نافذة القراءة زاويته 23.2°. ما الطول الموجي الذي تستخرجه لهذا الخط من زاويتك؟",
  en:"The grating of this bench is stated: 600 lines per millimetre, so its spacing d is 1666.7 nm. You aligned the red line on the telescope crosshair in first order and the readout window recorded its angle as 23.2 degrees. What wavelength do you extract for this line from your angle?"};
var PRED_OPTS=[
  {ar:"نحو 657 nm: الطول الموجي يساوي التباعد في جيب الزاوية عند الرتبة الأولى، 1666.7 في sin 23.2°",en:"About 657 nm: the wavelength is the spacing times the sine of the angle at first order, 1666.7 times sin 23.2 degrees"},
  {ar:"نحو 714 nm: الطول الموجي يساوي التباعد في ظل الزاوية، 1666.7 في tan 23.2°",en:"About 714 nm: the wavelength is the spacing times the tangent of the angle, 1666.7 times tan 23.2 degrees"},
  {ar:"نحو 328 nm: نقسم التباعد في جيب الزاوية على رتبة الحيود الثانية",en:"About 328 nm: we divide the spacing times the sine of the angle by the second diffraction order"}];
function L37(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is37(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===37&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[37]));}catch(e){return false;}}
function isConverted37(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===78||n===79||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===33||n===34||n===35||n===37||n===97||n===100||n===4||n===5||n===10;}
function curN37(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c37-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c37-opt'+(PRED37&&PRED37.i===i?" sel":"")+'" data-pred37="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L37("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L37("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c37-locknote" id="exp37LockNote"></p>';
}
function render37(){
  if(!is37()){hide37();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp37Method"),obj=mkCard("exp37Objectives"),princ=mkCard("exp37Principle"),pred=mkCard("exp37Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L37("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L37("لاحظ أجهزة المنصة: مصدر جهد عالٍ تضغط جسمه لتبديل طاقة الأنبوبة، وأنبوبة تفريغ هيدروجين ومجمّع بشق، ومحزز حيود معلن الكثافة 500 أو 600 خط في المليمتر على طاولته عند المركز وتباعده محسوب منها ومعلن معها، وتلسكوب تسحب ذراعه بيدك حول تدريج درجات، ومنظر تلسكوب فيه خطوط بالمر وشعيرة تصويب كهرمانية، ونافذة قراءة رقمية أصغر تدريج فيها 0.1° ووسادتا خطوة فيرنير تحتها، وشرائح خطوط ثلاثة: الأحمر من الانتقال n = 3، والسماوي n = 4، والبنفسجي n = 5، وكلها نازلة إلى المستوى الثاني. المحزز معايَر ومعلن، فلا مرحلة معايرة هنا، والقياس في الرتبة الأولى فقط.","Note the apparatus of the bench: a high-voltage supply whose body you tap to switch the tube power; a hydrogen discharge tube and a collimator with a slit; a diffraction grating of stated density, 500 or 600 lines per millimetre, on its table at the centre, with its spacing computed from the density and stated with it; a telescope whose arm you drag by hand around a degree scale; a telescope view holding the Balmer lines and an amber crosshair; a digital readout window of least count 0.1 degree with two vernier step pads under it; and three line chips: the red from the transition n = 3, the blue-green n = 4 and the violet n = 5, all falling to the second level. The grating is calibrated and stated, so there is no calibration stage here, and the measurement is in first order only.")+"</li>"
    +"<li>"+L37("شغّل مصدر الجهد العالي بضغط جسمه في المشهد وانتظر انتهاء الإحماء القصير: تومض الأنبوبة وخطوطها وهي تُشعِل التفريغ، والتسجيل مرفوض حتى تستقر الخطوط وتقرأ لوحة المصدر «جاهز». إطفاء المصدر يجعل الأنبوبة مظلمة بلا طيف، وإعادة تشغيله تعيد الإحماء من جديد، وزواياك المسجلة محفوظة كما هي.","Switch the high-voltage supply on by tapping its body in the scene and wait out the short warm-up: the tube and its lines flicker while the discharge strikes, and recording is refused until the lines settle and the supply panel reads ready. Switching the supply off makes the tube dark with no spectrum, and switching it on again restarts the warm-up, while your recorded angles are kept as they are.")+"</li>"
    +"<li>"+L37("اختر خطًا بضغط شريحته أعلى المشهد، واسحب ذراع التلسكوب بيدك ببطء حول طاولة المحزز حتى يجلس الخط الهدف تمامًا على الشعيرة الكهرمانية في منظر التلسكوب. اضبط المحاذاة بوسادتي خطوة الفيرنير، كل ضغطة 0.1° بالضبط، أو بأسهم لوحة المفاتيح بعد ضغط مساحة العمل، واقرأ الزاوية الواقفة في نافذة القراءة لأقرب 0.1°: هي الزاوية التي ستُسجَّل وتُحسب.","Choose a line by tapping its chip above the scene, and drag the telescope arm by hand slowly around the grating table until the target line sits exactly on the amber crosshair in the telescope view. Refine the alignment with the vernier step pads, one tap exactly 0.1 degree, or with the keyboard arrows after tapping the workspace, and read the standing angle in the readout window to the nearest 0.1 degree: it is the angle that will be recorded and scored.")+"</li>"
    +"<li>"+L37("اضغط زر التسجيل فيُختم صف الخط بالزاوية الواقفة نفسها ويُحسب طوله الموجي من معادلة المحزز المعلنة. كرر مع الخطين الآخرين حتى تكتمل الخطوط الثلاثة، وراجع زواياك وأطوالك الموجية من لوحة الجدول، ولإعادة قياس أي خط اختره بشريحته وحاذِه من جديد وسجّل فيحل الصف الجديد محل القديم.","Press the record button so the row of the line is stamped with the standing angle itself and its wavelength is computed from the stated grating equation. Repeat with the other two lines until all three are complete, review your angles and wavelengths from the Table panel, and to remeasure any line choose it with its chip, align it afresh and record, so the new row replaces the old one.")+"</li>"
    +"<li>"+L37("افتح لوحة الرسم والاستخراج: رسم مقلوب طولك الموجي مقابل عامل بالمر وخط أفضل مطابقته ميله ثابت ريدبرغ من الرسم، وخطوات الاستخراج بأرقامك: طول كل خط وخطؤه وثابت ريدبرغ منه وحده، ثم متوسط الثابت من خطوطك الثلاثة مقارنًا بالقيمة المقبولة التي تُكشف هناك فقط. ثم اضغط زر الإنهاء.","Open the graph and extraction panel: the graph of the inverse of your wavelength against the Balmer factor, whose best fit line has the Rydberg constant as its slope, and the extraction steps with your numbers: the wavelength of each line and its error and the Rydberg constant from it alone, then the mean constant from your three lines compared with the accepted value revealed there only. Then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L37("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L37("تفهم أن إلكترون الذرة لا يسكن إلا مستويات طاقة محددة ولا يشعّ إلا عند القفز بين مستويين، فيخرج الفوتون بطاقة تساوي فرق المستويين بالضبط: ولهذا يأتي طيف الهيدروجين خطوطًا منفصلة حادة، وخطوط بالمر هي القفزات النازلة إلى المستوى الثاني.","Understand that the electron of the atom lives only in definite energy levels and radiates only when it jumps between two of them, so the photon comes out with exactly the energy difference of the two levels: that is why the hydrogen spectrum is separate sharp lines, and the Balmer lines are the jumps down to the second level.")+"</li>"
    +"<li>"+L37("تحوّل زاوية مقاسة إلى طول موجي بمعادلة المحزز عند الرتبة الأولى، الطول الموجي يساوي التباعد المعلن في جيب الزاوية: جيب لا ظل، ورتبة أولى لا ثانية، والمحزز المعلن يغنيك عن أي معايرة.","Turn a measured angle into a wavelength with the grating equation at first order, the wavelength equals the stated spacing times the sine of the angle: sine, not tangent, and first order, not second, and the stated grating spares you any calibration.")+"</li>"
    +"<li>"+L37("تبني ثابت ريدبرغ من أطوالك الموجية أنت بصيغة بالمر عند كل خط وتأخذ متوسط الخطوط الثلاثة، وتقرؤه مرة ثانية من ميل رسم مقلوب الطول الموجي مقابل عامل بالمر، فتتحقق من ثابت واحد بثلاثة خطوط مستقلة.","Build the Rydberg constant from your own wavelengths with the Balmer formula at each line and take the mean of the three lines, and read it a second time from the slope of the graph of inverse wavelength against the Balmer factor, so one constant is checked by three independent lines.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L37("مبدأ العمل","Principle of work")+"</h2><p>"
    +L37("في نموذج بور يسكن إلكترون الهيدروجين مستويات طاقة محددة طاقة المستوى رقم n فيها تساوي سالب 13.6 مقسومة على مربع n بالإلكترون فولت، ولا يشعّ الذرة إلا حين يقفز الإلكترون من مستوى أعلى إلى مستوى أدنى، فيحمل الفوتون المنبعث فرق الطاقتين بالضبط. وخطوط بالمر هي القفزات النازلة إلى المستوى الثاني من المستويات 3 و4 و5، فتخرج ألوانها أحمر وسماويًا وبنفسجيًا بأطوال موجية تتنبأ بها صيغة بالمر بثابت واحد هو ثابت ريدبرغ: مقلوب الطول الموجي يساوي الثابت في فرق مقلوب مربع المستوى الثاني ومقلوب مربع مستوى البداية. ويفرّق محزز الحيود هذه الألوان لأن التداخل البنّاء بين شقوقه المتجاورة يحدث حين يساوي فرق المسار، وهو التباعد في جيب زاوية الحيود، عددًا صحيحًا من الأطوال الموجية: عند الرتبة الأولى يساوي التباعد في جيب الزاوية الطول الموجي نفسه. فمن زاوية كل خط على محزز معلن التباعد يخرج طوله الموجي، ومن الأطوال الثلاثة بصيغة بالمر يخرج ثابت ريدبرغ ثلاث مرات ومتوسطها هو نتيجة التجربة.","In the Bohr model the electron of hydrogen lives in definite energy levels, the energy of level number n being minus 13.6 over n squared, in electron volts, and the atom radiates only when the electron jumps from a higher level to a lower one, so the emitted photon carries exactly the difference of the two energies. The Balmer lines are the jumps down to the second level from levels 3, 4 and 5, so their colours come out red, blue-green and violet, at wavelengths predicted by the Balmer formula with one constant, the Rydberg constant: the inverse wavelength equals the constant times the difference of the inverse square of the second level and the inverse square of the starting level. The diffraction grating separates these colours because constructive interference between its neighbouring slits happens when the path difference, the spacing times the sine of the diffraction angle, equals a whole number of wavelengths: at first order the spacing times the sine of the angle equals the wavelength itself. So from the angle of each line on a grating of stated spacing its wavelength follows, and from the three wavelengths, by the Balmer formula, the Rydberg constant follows three times, and their mean is the result of the experiment.")
    +'</p><div class="c37-formula" dir="ltr">λ = d sin θ · 1/λ = R (1/2² − 1/n²)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred37]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred37"));};});
  syncGate();
}
function hide37(){
  ["exp37Method","exp37Objectives","exp37Principle","exp37Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted37(curN37())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c37-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is37()){
    var ok=!!PRED37;
    btn.disabled=!ok;btn.classList.toggle("c37-locked",!ok);
    var note=document.getElementById("exp37LockNote");
    if(note)note.textContent=ok
      ?L37("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L37("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted37(curN37())){btn.disabled=false;btn.classList.remove("c37-locked");}
}
function flashPred(){
  var p=document.getElementById("exp37Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c37-flash");void p.offsetWidth;p.classList.add("c37-flash");
}
function choosePred(i){
  PRED37={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred37=PRED37;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred37=PRED37;}catch(e){}
  render37();
}
function exFromBench37(b){
  try{
    if(window.ORB_LAB_37&&typeof window.ORB_LAB_37.extract==="function")return window.ORB_LAB_37.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp37Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[37]:null;}catch(e){}
  if(rep){try{rep.pred37={i:PRED37.i,correct:PRED37.correct,choiceAr:PRED37.choiceAr,choiceEn:PRED37.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred37=PRED37;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench37(s.bench);
      if(ex&&ex.ok){
        meas=L37("نتيجتك المقاسة في الجلسة دي: متوسط ثابت ريدبرغ من خطوطك الثلاثة جاء "+(ex.Rmean/1e7).toFixed(4)+" ×10⁷ لكل متر، بنسبة خطأ "+ex.errR.toFixed(1)+"٪، وكل طول موجي فيه جاء من زاوية حاذيتها بنفسك على شعيرة التلسكوب وقرأتها في نافذة القراءة.",
          "Your measured outcome in this session: the mean Rydberg constant from your three lines came out as "+(ex.Rmean/1e7).toFixed(4)+" x10^7 per metre, a percentage error of "+ex.errR.toFixed(1)+"%, every wavelength in it from an angle you aligned yourself on the telescope crosshair and read in the readout window.");
      }
    }
  }catch(e){}
  var verdict=PRED37.correct
    ?L37("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. عند الرتبة الأولى فرق المسار بين شقوق المحزز المتجاورة، وهو التباعد في جيب الزاوية، يساوي طولًا موجيًا واحدًا بالضبط، فالطول الموجي 1666.7 في sin 23.2° يساوي نحو 657 nm، وهو الخط الأحمر الذي قسته بزاويتك.",
      "Verdict on your prediction: it agrees with the law of the bench. At first order the path difference between neighbouring slits of the grating, the spacing times the sine of the angle, equals exactly one wavelength, so the wavelength, 1666.7 times sin 23.2 degrees, is about 657 nm, the red line you measured with your angle.")
    :PRED37.i===1
    ?L37("والحكم على توقعك: معادلة المحزز بالجيب لا بالظل. فرق المسار بين شقين متجاورين هو التباعد مضروبًا في جيب زاوية الحيود، لأن المسارين المتوازيين يفترقان بمقدار إسقاط التباعد على اتجاه الشعاع، والإسقاط جيب لا ظل. فالصحيح 1666.7 في sin 23.2° يساوي نحو 657 nm، أما الظل فيعطي نحو 714 nm، وهو موضع على شاشة مستوية لا فرق مسار في محزز.",
      "Verdict on your prediction: the grating equation uses the sine, not the tangent. The path difference between two neighbouring slits is the spacing times the sine of the diffraction angle, because the two parallel paths separate by the projection of the spacing onto the ray direction, and a projection is a sine, not a tangent. The right value is 1666.7 times sin 23.2 degrees, about 657 nm, while the tangent gives about 714 nm, which is a position on a flat screen, not a path difference in a grating.")
    :L37("والحكم على توقعك: هذه المنصة تقيس الرتبة الأولى فقط كما هو معلن، ففرق المسار عند زاويتك يساوي طولًا موجيًا واحدًا لا اثنين. القسمة على اثنين تعطي نحو 328 nm، وهو طول موجي فوق بنفسجي لا تراه عينك خطًا أحمر في منظر التلسكوب أصلًا. الصحيح هو التباعد في جيب الزاوية نفسه: 1666.7 في sin 23.2° يساوي نحو 657 nm.",
      "Verdict on your prediction: this bench measures first order only, as stated, so the path difference at your angle equals one wavelength, not two. Dividing by two gives about 328 nm, an ultraviolet wavelength your eye would never see as a red line in the telescope view at all. The right quantity is the spacing times the sine of the angle itself: 1666.7 times sin 23.2 degrees is about 657 nm.");
  var div=document.createElement("div");
  div.className="c37-result";div.id="exp37Result";
  div.innerHTML="<b>"+L37("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED37.choiceEn:PRED37.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L37("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn37=btn.onclick;
    btn.onclick=function(){
      if(is37()&&!PRED37){flashPred();return;}
      var r=prevBtn37.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED37)LAB_SESSION.pred37=PRED37;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter37=enterLab;
    enterLab=function(){
      if(is37()&&!PRED37){try{render37();}catch(e){}flashPred();return;}
      return prevEnter37.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen37=openExp;
    openExp=function(n){
      var r=prevOpen37.apply(this,arguments);
      try{if(+n===37)render37();else hide37();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang37=applyLang;
    applyLang=function(l){
      var r=prevLang37.apply(this,arguments);
      try{if(is37())render37();else hide37();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp37=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp37.apply(this,arguments);
      try{if(exp&&exp.n===37&&PRED37)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is37())render37();}catch(e){}
})();
