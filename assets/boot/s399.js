
"use strict";
/* =====================================================================
   Exp 57 ONLY (Lab System V2, forty-fourth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED57=null;
var PRED_Q={
  ar:"مثال عددي على طريقة استخراج هذه المنصة نفسها: سجّلت تيار النفق عند فجوات متدرجة بالبيكومتر، فجاء خط لوغاريتم التيار مقابل الفجوة بميل مقداره 0.0210 لكل بيكومتر. ما ارتفاع الحاجز الذي تخرجه العلاقة المعلنة على المنصة؟",
  en:"A numerical example on this bench's own extraction method: you recorded the tunnelling current at a series of gaps in picometres, and your line of the logarithm of the current against the gap came out with a slope of magnitude 0.0210 per picometre. What barrier height does the stated relation on the bench give?"};
var PRED_OPTS=[
  {ar:"نحو 4.20 eV: ثابت الاضمحلال 2κ هو 0.0210 في 100 أي 2.10 لكل أنجستروم، فκ تساوي 1.05 لكل أنجستروم، والحاجز هو مربع (1.05 على 0.5123)",en:"About 4.20 eV: the decay constant 2 kappa is 0.0210 times 100, that is 2.10 per angstrom, so kappa is 1.05 per angstrom, and the barrier is the square of (1.05 over 0.5123)"},
  {ar:"نحو 16.8 eV: مقدار الميل لكل أنجستروم، 2.10، هو κ نفسها، والحاجز هو مربع (2.10 على 0.5123)",en:"About 16.8 eV: the slope magnitude per angstrom, 2.10, is kappa itself, and the barrier is the square of (2.10 over 0.5123)"},
  {ar:"نحو 2.05 eV: κ تساوي 1.05 لكل أنجستروم، والحاجز هو 1.05 على 0.5123 مباشرة",en:"About 2.05 eV: kappa is 1.05 per angstrom, and the barrier is 1.05 over 0.5123 directly"}];
function L57(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is57(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===57&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[57]));}catch(e){return false;}}
function isConverted57(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===78||n===79||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===33||n===34||n===35||n===37||n===51||n===53||n===54||n===55||n===56||n===57||n===97||n===100||n===4||n===5||n===10;}
function curN57(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c57-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c57-opt'+(PRED57&&PRED57.i===i?" sel":"")+'" data-pred57="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L57("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L57("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c57-locknote" id="exp57LockNote"></p>';
}
function render57(){
  if(!is57()){hide57();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp57Method"),obj=mkCard("exp57Objectives"),princ=mkCard("exp57Principle"),pred=mkCard("exp57Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L57("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L57("لاحظ أجهزة المنصة: رأس مسح على برج بيزو وأنبوب ماسح يحمل طرفًا معدنيًا حادًا فوق سطح ذري، وشاشة مسح تتراكم عليها نقاطك المسجلة، وواجهة متحكم فيها مفتاح طاقة ونافذة قيمة واقفة ووسادة تقريب وسحب ووسادتا خطوة، ولوحة فجوة بيزو تعرض الفجوة أو موضع المسح بالبيكومتر ولوحة تيار نفق تعرض التيار بالنانو أمبير عند جهد انحياز ثابت معلن 0.50 V. وعلى شرائح الأسطح ثلاثة أسطح A وB وC ارتفاع حاجزها وموضع درجها هما المجهولان، ولكل سطح صفوفه ومسحه واختياره ورسمه واستخراجه المحفوظة، وإكمال سطح واحد يحقق هدف التجربة.","Note the apparatus of the bench: a scan head on a piezo tower and a scanner tube carrying a sharp metal tip above an atomic surface, a scan monitor on which your recorded points build up, and a controller front carrying a power rocker, a standing value window, an approach and retract pad and two step pads; a piezo gap panel displaying the gap or the scan position in picometres, and a tunnelling current panel displaying the current in nanoamperes at a fixed stated bias of 0.50 V. On the surface chips stand three surfaces, A, B and C, whose barrier height and step position are the unknowns, each surface keeping its own preserved rows, scan, pick, graph and extraction, and completing one surface achieves the goal of the experiment.")+"</li>"
    +"<li>"+L57("اختر سطحًا بشريحته فوق المشهد، ثم شغّل الطاقة بضغط مفتاح الطاقة على واجهة المتحكم وتأكد أن الطرف مقرّب: إن كان مسحوبًا قرّبه بوسادة التقريب على الواجهة نفسها، فالتسجيل مرفوض والطاقة مطفأة أو الطرف مسحوب، وصفوفك محفوظة كما هي.","Choose a surface with its chip above the scene, then switch the power on by tapping the power rocker on the controller front and make sure the tip is approached: if it is retracted, approach it with the approach pad on the same front, for recording is refused while the power is off or the tip is retracted, and your rows are kept as they are.")+"</li>"
    +"<li>"+L57("ابقَ في المرحلة الأولى: اسحب الطرف نفسه بيدك رأسيًا في المشهد حتى تقف الفجوة الأولى على لوحة البيزو، واضبطها بوسادتي خطوة الواجهة ±10 pm (كل ضغطة تحرّك الفجوة خطوة واحدة وتُطبَّق لحظة الضغط نفسها) أو بأسهم لوحة المفاتيح، واقرأ تيار النفق على لوحته، وسجّل النقطة، فيُختم الصف بالفجوة الواقفة والتيار المعروض ولوغاريتمه. كرر حتى ست فجوات مختلفة على الأقل بين 400 و700 pm تمتد على 200 pm على الأقل، وانتبه أن نقطة جديدة عند فجوة مسجلة تحل محل نقطة تلك الفجوة.","Stay in stage one: drag the tip itself by hand vertically in the scene until your first gap stands on the piezo panel, refine it with the front's two step pads, ±10 pm (each tap moves the gap by one step and applies at the moment of the tap itself) or with the keyboard arrows, read the tunnelling current on its panel, and record the point, so the row is stamped with the standing gap, the displayed current and its logarithm. Repeat up to at least six different gaps between 400 and 700 pm spanning at least 200 pm, noting that a new point at a recorded gap replaces the point of that gap.")+"</li>"
    +"<li>"+L57("راجع نقاطك من لوحة الجدول، وافتح لوحة الرسم والاستخراج: رسم لوغاريتم تيارك مقابل الفجوة من صفوفك وخطوات الاستخراج بأرقامك، مقدار ميل خطك هو ثابت الاضمحلال 2κ، ومنه ارتفاع حاجزك بالعلاقة المعلنة مقابل المقبول لهذا السطح ونسبة خطئك.","Review your points from the Table panel, and open the graph and extraction panel: the graph of the logarithm of your current against the gap from your rows and the extraction steps with your numbers, the magnitude of your slope being the decay constant 2 kappa, and from it your barrier height by the stated relation, against the accepted value of this surface and your percentage error.")+"</li>"
    +"<li>"+L57("افتح المرحلة الثانية من شريحتها: اسحب الطرف أفقيًا عبر الخط، واضبط موضع المسح بوسادتي الخطوة ±200 pm أو بالأسهم، وسجّل التيار عند ستة مواضع على الأقل من مواضع المسح المعلنة كل 200 pm من صفر إلى 2000 pm، حتى تظهر قفزة التيار في بياناتك، ثم اختر موضع الدرج من الشرائح في لوحة الرسم والاستخراج: هو أول موضع قفز فيه التيار قفزته الكبيرة، ثم اضغط زر الإنهاء فيها، أو اختر سطحًا آخر بشريحته وقسه بالطريقة نفسها.","Open stage two from its chip: drag the tip horizontally along the line, refine the scan position with the ±200 pm step pads or the arrows, and record the current at at least six of the stated scan positions every 200 pm from 0 to 2000 pm, until the current jump shows in your data, then choose the step position from the chips in the graph and extraction panel: it is the first position where the current made its large jump, then press the finish button in that panel, or choose another surface with its chip and measure it in the same way.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L57("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L57("تفهم النفق الكمومي بقياسك: إلكترون أمام حاجز فراغ يعبر باحتمال يهبط أسيًا مع عرض الفجوة، فتيارك يتناسب مع أسّ سالب ضعف ثابت الاضمحلال في المسافة، وخط لوغاريتمه مقابل الفجوة مستقيم ميله هو ثابت الاضمحلال نفسه.","Understand quantum tunnelling by your own measurement: an electron facing a vacuum barrier crosses with a probability that falls exponentially with the width of the gap, so your current is proportional to the exponential of minus twice the decay constant times the distance, and the line of its logarithm against the gap is straight, with a slope that is the decay constant itself.")+"</li>"
    +"<li>"+L57("تربط ثابت الاضمحلال بارتفاع الحاجز: κ يحدده جذر طاقة الحاجز بالعلاقة المعلنة، فمن ميل خطك الذي رسمته بنفسك تخرج ارتفاع حاجز سطح لم يُعلن لك، وتقارنه بالمقبول في الاستخراج.","Connect the decay constant with the barrier height: kappa is set by the square root of the barrier energy through the stated relation, so from the slope of your own line you extract the barrier height of a surface that was never stated to you, and compare it with the accepted value in the extraction.")+"</li>"
    +"<li>"+L57("تقيس بانضباط البيكومتر: حساسية التيار العنيفة للمسافة تجعل درجًا سطحيًا واحدًا يقفز بالتيار قفزة كبيرة أثناء المسح، فموضع القفزة في بياناتك هو موضع الدرج، بشرط صدق خطوات البيزو وامتداد فجواتك الواسع في المرحلة الأولى.","Measure with picometre discipline: the violent sensitivity of the current to distance makes a single surface step jump the current by a large factor during the scan, so the position of the jump in your data is the position of the step, on condition of honest piezo steps and a wide span of your gaps in stage one.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L57("مبدأ العمل","Principle of work")+"</h2><p>"
    +L57("بين طرف معدني حاد وسطح موصل قريب منه بفجوة فراغية من أنجسترومات قليلة، تعبر الإلكترونات الحاجز نفقًا: دالة الموجة لا تنقطع عند الحاجز بل تذبل داخله أسيًا بثابت اضمحلال κ يحدده ارتفاع الحاجز، واحتمال العبور، ومعه تيار النفق عند جهد انحياز ثابت، يتناسب مع أسّ سالب ضعف κ في عرض الفجوة. لذلك يغيّر أنجستروم واحد من المسافة التيار بنحو مرتبة كاملة: حساسية عنيفة تجعل التيار عدّاد بيكومترات، وتجعل لوغاريتم التيار مقابل الفجوة خطًا مستقيمًا مقدار ميله 2κ، ومنه يخرج ارتفاع الحاجز بالعلاقة المعلنة على المنصة، وهو ما تستخرجه هنا من نقاطك أنت. وحين يمسح الطرف خطًا فوق السطح عند فجوة أساسية ثابتة ويقابل درجًا سطحيًا يرتفع نحو الطرف، تصغر الفجوة فجأة بمقدار ارتفاع الدرج فيقفز التيار قفزته الكبيرة عند موضع الدرج نفسه، فتقرأ موضعه من بيانات مسحك من غير أن يلمس الطرف شيئًا. هذه الحساسية نفسها هي ما يجعل رسم ذرات منفردة ممكنًا في المجهر الحقيقي.","Between a sharp metal tip and a conducting surface a vacuum gap of a few angstroms away, electrons tunnel through the barrier: the wavefunction does not stop at the barrier but decays inside it exponentially with a decay constant kappa set by the barrier height, and the crossing probability, and with it the tunnelling current at a fixed bias voltage, is proportional to the exponential of minus twice kappa times the width of the gap. So a single angstrom of distance changes the current by about a full order of magnitude: a violent sensitivity that makes the current a picometre counter, and makes the logarithm of the current against the gap a straight line whose slope magnitude is 2 kappa, from which the barrier height follows by the relation stated on the bench, which is what you extract here from your own points. And when the tip scans a line over the surface at a fixed base gap and meets a surface step rising towards it, the gap suddenly shrinks by the step height and the current makes its large jump at the step position itself, so you read its position from your scan data without the tip touching anything. This same sensitivity is what makes mapping single atoms possible in the real microscope.")
    +'</p><div class="c57-formula" dir="ltr">I ∝ e^(−2κd) · κ = 0.5123 √φ · φ = (κ / 0.5123)²</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred57]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred57"));};});
  syncGate();
}
function hide57(){
  ["exp57Method","exp57Objectives","exp57Principle","exp57Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted57(curN57())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c57-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is57()){
    var ok=!!PRED57;
    btn.disabled=!ok;btn.classList.toggle("c57-locked",!ok);
    var note=document.getElementById("exp57LockNote");
    if(note)note.textContent=ok
      ?L57("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L57("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted57(curN57())){btn.disabled=false;btn.classList.remove("c57-locked");}
}
function flashPred(){
  var p=document.getElementById("exp57Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c57-flash");void p.offsetWidth;p.classList.add("c57-flash");
}
function choosePred(i){
  PRED57={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred57=PRED57;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred57=PRED57;}catch(e){}
  render57();
}
function exFromBench57(b){
  try{
    if(window.ORB_LAB_57&&typeof window.ORB_LAB_57.extract==="function")return window.ORB_LAB_57.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp57Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[57]:null;}catch(e){}
  if(rep){try{rep.pred57={i:PRED57.i,correct:PRED57.correct,choiceAr:PRED57.choiceAr,choiceEn:PRED57.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred57=PRED57;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench57(s.bench);
      if(ex&&ex.ok){
        meas=L57("نتيجتك المقاسة في الجلسة دي: على السطح "+ex.surfaceName+" جاء ارتفاع حاجزك من ميل خط لوغاريتم تيارك "+ex.phiHat.toFixed(2)+" eV مقابل المقبول "+ex.accepted.toFixed(1)+" eV بنسبة خطأ "+ex.err.toFixed(1)+"٪، من "+ex.rows+" نقطة سجلتها بنفسك عبر امتداد فجوات "+ex.span+" pm، وموضع الدرج الذي حددته من قفزة التيار "+ex.stepPick+" pm مقابل المقبول "+ex.acceptedStep+" pm، وكان تحديدك "+(ex.stepOk?"صحيحًا":"غير صحيح")+".",
          "Your measured outcome in this session: on surface "+ex.surfaceName+" your barrier height from the slope of your log current line came out as "+ex.phiHat.toFixed(2)+" eV against the accepted "+ex.accepted.toFixed(1)+" eV, a percentage error of "+ex.err.toFixed(1)+"%, from "+ex.rows+" points you recorded yourself across a gap span of "+ex.span+" pm, and the step position you identified from the current jump was "+ex.stepPick+" pm against the accepted "+ex.acceptedStep+" pm, and your identification was "+(ex.stepOk?"correct":"not correct")+".");
      }
    }
  }catch(e){}
  var verdict=PRED57.correct
    ?L57("والحكم على توقعك: اتفق مع طريقة الاستخراج فعلًا. مقدار الميل 0.0210 لكل بيكومتر هو 2κ، أي 2.10 لكل أنجستروم، فκ تساوي 1.05 لكل أنجستروم، ومربع (1.05 على 0.5123) يعطي نحو 4.20 eV.",
      "Verdict on your prediction: it agrees with the extraction method. The slope magnitude of 0.0210 per picometre is 2 kappa, that is 2.10 per angstrom, so kappa is 1.05 per angstrom, and the square of (1.05 over 0.5123) gives about 4.20 eV.")
    :PRED57.i===1
    ?L57("والحكم على توقعك: أخذت مقدار الميل نفسه κ، لكن الميل هو 2κ لا κ: مقدار الميل 0.0210 لكل بيكومتر يعني 2κ تساوي 2.10 لكل أنجستروم وκ تساوي نصفها 1.05، ومربع (1.05 على 0.5123) يعطي نحو 4.20 eV لا 16.8 eV.",
      "Verdict on your prediction: you took the slope magnitude itself as kappa, but the slope is 2 kappa, not kappa: a slope magnitude of 0.0210 per picometre means 2 kappa is 2.10 per angstrom and kappa is its half, 1.05, and the square of (1.05 over 0.5123) gives about 4.20 eV, not 16.8 eV.")
    :L57("والحكم على توقعك: نسيت التربيع في العلاقة المعلنة. κ تساوي 1.05 لكل أنجستروم فعلًا، لكن الحاجز هو مربع (κ على 0.5123) لا النسبة نفسها، فيعطي نحو 4.20 eV لا 2.05 eV.",
      "Verdict on your prediction: you forgot the square in the stated relation. Kappa is indeed 1.05 per angstrom, but the barrier is the square of (kappa over 0.5123), not the ratio itself, giving about 4.20 eV, not 2.05 eV.");
  var div=document.createElement("div");
  div.className="c57-result";div.id="exp57Result";
  div.innerHTML="<b>"+L57("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED57.choiceEn:PRED57.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L57("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn57=btn.onclick;
    btn.onclick=function(){
      if(is57()&&!PRED57){flashPred();return;}
      var r=prevBtn57.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED57)LAB_SESSION.pred57=PRED57;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter57=enterLab;
    enterLab=function(){
      if(is57()&&!PRED57){try{render57();}catch(e){}flashPred();return;}
      return prevEnter57.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen57=openExp;
    openExp=function(n){
      var r=prevOpen57.apply(this,arguments);
      try{if(+n===57)render57();else hide57();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang57=applyLang;
    applyLang=function(l){
      var r=prevLang57.apply(this,arguments);
      try{if(is57())render57();else hide57();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp57=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp57.apply(this,arguments);
      try{if(exp&&exp.n===57&&PRED57)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is57())render57();}catch(e){}
})();
