
"use strict";
/* =====================================================================
   Exp 94 ONLY (Lab System V2, second bench of the optics
   expansion 92-100, born converted): prep contract +
   prediction. Additive and confined to experiment 94: it
   restructures ONLY 94's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 94's own goal, instructions and theory
   entry, physics untouched), and locks 94's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED94=null;
var PRED_Q={
  ar:"لوح زجاجي سمكه المعلن 1.00 mm في أحد ذراعي مقياس ميكلسون، مع ليزر طوله الموجي المعلن 650 nm. عملت فحص الصفر عند التعامد، ثم أدرت اللوح 10°، أي 0.1745 rad، فانزاحت 16 هدبة عند الصليب. بصيغة العمل N تساوي (t على λ) في (1 ناقص 1 على n) في θ²، معامل انكسار الزجاج يساوي تقريبًا:",
  en:"A glass plate of stated thickness 1.00 mm stands in one arm of a Michelson interferometer, with a laser of stated wavelength 650 nm. You do the zero check at normal incidence, then turn the plate 10 degrees, that is 0.1745 rad, and 16 fringes shift at the crosshair. By the working form N equals (t over lambda) times (1 minus 1 over n) times theta squared, the refractive index of the glass is about:"};
var PRED_OPTS=[
  {ar:"1.52 تقريبًا، لأن (1 ناقص 1 على n) يساوي 16 في 0.000650 على 0.0305 فيساوي نحو 0.341، ومنه n يساوي 1 على 0.659",en:"About 1.52, because (1 minus 1 over n) equals 16 times 0.000650 over 0.0305, about 0.341, and from it n equals 1 over 0.659"},
  {ar:"1.34 تقريبًا، لأن (n ناقص 1) يساوي 0.341 فيكون n يساوي 1.341",en:"About 1.34, because (n minus 1) equals 0.341, so n equals 1.341"},
  {ar:"3.15 تقريبًا، لأن (1 ناقص 1 على n) يساوي ضعف 0.341 فيكون n يساوي 1 على 0.318",en:"About 3.15, because (1 minus 1 over n) equals twice 0.341, so n equals 1 over 0.318"}];
function L94(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is94(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===94);}catch(e){return false;}}
function isConverted94(n){return [2,3,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,76,77,78,79,83,84,85,86,87,88,92,93,94,95,96,97,100,4,5,10,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN94(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c94-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c94-opt'+(PRED94&&PRED94.i===i?" sel":"")+'" data-pred94="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L94("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L94("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c94-locknote" id="exp94LockNote"></p>';
}
function render94(){
  if(!is94()){hide94();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp94Method"),obj=mkCard("exp94Objectives"),princ=mkCard("exp94Principle"),pred=mkCard("exp94Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L94("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L94("اختر لوحًا زجاجيًا من قائمة العينات في الدوك: لوح أ مع ليزر أخضر 532 nm، أو لوح ب مع هيليوم نيون 632.8 nm، أو لوح ج مع ليزر أحمر 650 nm، وسمك كل لوح معلن 1.00 mm، وشغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد. معامل انكسار الزجاج مخفي حتى الاستخراج.","Choose a glass plate from the dock sample popover: plate A with a green laser of 532 nm, plate B with helium-neon of 632.8 nm, or plate C with a red laser of 650 nm, every plate of stated thickness 1.00 mm, and switch the laser power on at the bench switches in the side menu or at the power supply rocker in the scene. The refractive index of the glass is hidden until the extraction.")+"</li>"
    +"<li>"+L94("وسّط النمط أولًا: اسحب مسماري إمالة المرآة الثابتة حتى يستقر قلب الهدب الدائرية على الصليب الثابت في منظر الهدب، فالعدّ والنمط خارج الصليب غير صادق ويُستبعد.","Centre the pattern first: drag the two tilt screws of the fixed mirror until the heart of the circular fringes rests on the fixed crosshair in the fringe field view, for counting with the pattern off the crosshair is not honest and is excluded.")+"</li>"
    +"<li>"+L94("اعمل فحص الصفر: اسحب حول طاولة الدوران بيدك حتى تقرأ الورنية المكبّرة 0.0° واللوح عمودي على الشعاع، ثم صفّر العدّاد هناك، فإزاحة الهدب تُعدّ من وضع التعامد وقياس قبل فحص الصفر يُستبعد.","Do the zero check: drag around the rotation stage by hand until the magnified vernier reads 0.0 degrees with the plate normal to the beam, then reset the tally there, for the fringe shift is counted from the normal position and a row before the zero check is excluded.")+"</li>"
    +"<li>"+L94("أدر اللوح ببطء بسحب طاولة الدوران في اتجاه واحد فقط، وعدّ كل هدبة تعبر الصليب بعدّاد الهدب أولًا بأول، بزر +1 أو +5، ولا تعكس اتجاه الطاولة أثناء العدّ أبدًا، واقرأ زاوية اللوح بعينك على شريط الورنية المكبّر لأقرب 0.1°.","Turn the plate slowly by dragging the rotation stage in one direction only, tally every fringe crossing the crosshair as it passes, with the +1 or +5 tally buttons, never reverse the stage direction while counting, and read the plate angle with your eye on the magnified vernier strip to the nearest 0.1 degree.")+"</li>"
    +"<li>"+L94("سجّل بزر التسجيل عند زوايا مختارة متباعدة بين 6° و12°: يدخل القياس بعدّك الواقف وزاوية لوحك الواقفة نفسيهما. وقياس والنمط خارج الصليب، أو قبل فحص الصفر، أو بعد 12°، أو بعد عكس الاتجاه، أو بعدّ لا يطابق الهدب المنزاحة، يُستبعد ويُسمّى سببه.","Record with the record button at well separated angles you choose between 6 and 12 degrees: the row enters with your standing tally and standing plate angle themselves. A row recorded with the pattern off the crosshair, before the zero check, beyond 12 degrees, after reversing direction, or with a count that does not match the fringes that shifted, is excluded with its cause named.")+"</li>"
    +"<li>"+L94("كرر حتى ستة قياسات محسوبة على الأقل عند زوايا مختلفة متباعدة درجة على الأقل بمدى زاوية 5° على الأقل وأكبر زاوية 11° على الأقل وبلوح واحد ثابت، فتُبنى نقاط N ضد θ² من قياساتك المحسوبة، وافتح الاستخراج: خط صيغة العمل يمر بالأصل وميله (t على λ) في (1 ناقص 1 على n)، ومعامل انكسارك من الميل والمعلنَين، مقابل القيمة الحقيقية ونسبة خطئك. إكمال أي لوح واحد يكفي هدف التجربة.","Repeat until at least six counted rows at distinct angles at least 1 degree apart, spanning at least 5 degrees and reaching at least 11 degrees with one fixed plate, so the points of N against theta squared are built from your counted rows, and open the extraction: the line of the working form passes through the origin with slope (t over lambda) times (1 minus 1 over n), your refractive index comes from the slope and the two stated values, against the true value and your percentage error. Completing any one plate is enough for the goal of the experiment.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L94("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L94("تفسّر مقياس ميكلسون بوصفه تقسيمًا للسعة: مكعب مقسّم الحزمة يرسل نصف الضوء إلى كل ذراع، واللوح في ذراعه يُقطع ذهابًا وعودة، وتدويره عن التعامد يطيل مساره البصري بمقدار يتناسب مع مربع الزاوية ومع (1 ناقص 1 على n).","Explain the Michelson interferometer as division of amplitude: the beam splitter cube sends half the light to each arm, the plate in its arm is crossed out and back, and turning it from normal incidence lengthens its optical path in proportion to the square of the angle and to (1 minus 1 over n).")+"</li>"
    +"<li>"+L94("توسّط النمط بمسامير الإمالة بيدك، وتعمل فحص الصفر عند التعامد، وتدير اللوح بطاولة الدوران بيدك، وتعدّ الهدب المنزاحة بالعدّاد، وتقرأ الزاوية بعينك على الورنية المكبّرة، وتحترم بوابات المنصة المعلنة.","Centre the pattern with the tilt screws by hand, do the zero check at normal incidence, turn the plate with the rotation stage by hand, tally the shifting fringes, read the angle with your eye on the magnified vernier, and respect the stated gates of the bench.")+"</li>"
    +"<li>"+L94("تبني جدول N ضد θ² من ستة قياسات محسوبة بمدى زاوية كافٍ للوح واحد، وتلائم خطًا يمر بالأصل، وتستخرج معامل انكسار الزجاج من الميل وسمك اللوح المعلن والطول الموجي المعلن.","Build the table of N against theta squared from six counted rows over a wide enough angle span for one plate, fit a line through the origin, and extract the refractive index of the glass from the slope, the stated plate thickness and the stated wavelength.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L94("مبدأ العمل","Principle of work")+"</h2><p>"
    +L94("يقسّم مكعب مقسّم الحزمة شعاع الليزر بالسعة إلى شعاعين: أحدهما ينعكس عن المرآة الثابتة والآخر يقطع اللوح الزجاجي في ذراعه ذهابًا وعودة ثم ينعكس عن مرآة الذراع، ويجتمعان على الشاشة فيتداخلان في هدب دائرية. واللوح عمودي على الشعاع يضيف إلى مسار ذراعه مقدارًا ثابتًا، فإذا أدرته بزاوية θ عن التعامد طال المسار البصري داخله وانزاحت الهدب عند الصليب. وفي مدى العمل حتى 12° تتبع الإزاحة صيغة العمل N تساوي (t على λ) في (1 ناقص 1 على n) في θ² بزاوية θ بالراديان: ارسم N ضد θ² فيخرج خط مستقيم يمر بالأصل ميله (t على λ) في (1 ناقص 1 على n)، فمن الميل والمعلنَين t وλ يخرج معامل انكسار الزجاج. هذه تجربة تقسيم سعة، بخلاف تقسيم جبهة الموجة في الشق المزدوج.",
    "The beam splitter cube divides the laser beam by amplitude into two beams: one reflects from the fixed mirror and the other crosses the glass plate in its arm out and back and reflects from the arm mirror, and they recombine on the screen and interfere in circular fringes. With the plate normal to the beam it adds a fixed amount to the path of its arm, and when you turn it by an angle theta from normal incidence the optical path inside it lengthens and the fringes shift at the crosshair. In the working range to 12 degrees the shift follows the working form N equals (t over lambda) times (1 minus 1 over n) times theta squared, with theta in radians: plot N against theta squared and a straight line through the origin comes out whose slope is (t over lambda) times (1 minus 1 over n), so from the slope and the two stated values t and lambda the refractive index of the glass comes out. This is a division of amplitude experiment, unlike the division of wavefront in the double slit.")
    +'</p><div class="c94-formula" dir="ltr">N = (t/&lambda;)(1 &minus; 1/n)&theta;&sup2; &nbsp;&nbsp; , &nbsp;&nbsp; n = 1/(1 &minus; slope&middot;&lambda;/t)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred94]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred94"));};});
  syncGate();
}
function hide94(){
  ["exp94Method","exp94Objectives","exp94Principle","exp94Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted94(curN94())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c94-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is94()){
    var ok=!!PRED94;
    btn.disabled=!ok;btn.classList.toggle("c94-locked",!ok);
    var note=document.getElementById("exp94LockNote");
    if(note)note.textContent=ok
      ?L94("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L94("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted94(curN94())){btn.disabled=false;btn.classList.remove("c94-locked");}
}
function flashPred(){
  var p=document.getElementById("exp94Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c94-flash");void p.offsetWidth;p.classList.add("c94-flash");
}
function choosePred(i){
  PRED94={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred94=PRED94;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred94=PRED94;}catch(e){}
  render94();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp94Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[94]:null;}catch(e){}
  if(rep){try{rep.pred94={i:PRED94.i,correct:PRED94.correct,choiceAr:PRED94.choiceAr,choiceEn:PRED94.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred94=PRED94;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===94&&lr.meta&&lr.result){
      meas=L94("نتيجتك المقاسة في الجلسة دي: للوح مع ليزر "+lr.meta.lam+" nm وسمكه المعلن "+lr.meta.t+" mm جاء ميل خطك "+lr.meta.slope+" هدبة لكل راديان مربع من "+lr.meta.runs+" قياسات محسوبة، واستخرجت معامل انكسار "+lr.result.value+" ضد القيمة الحقيقية "+lr.result.accepted+".",
        "Your measured outcome in this session: for the plate with the "+lr.meta.lam+" nm laser and stated thickness "+lr.meta.t+" mm your line's slope came out as "+lr.meta.slope+" fringes per radian squared from "+lr.meta.runs+" counted rows, and you extracted a refractive index of "+lr.result.value+" against the true value of "+lr.result.accepted+".");
    }
  }catch(e){}
  var verdict=PRED94.correct
    ?L94("والحكم على توقعك: اتفق مع القانون فعلًا. (1 ناقص 1 على n) يساوي N في λ على (t في θ²) أي نحو 0.341، فمعامل الانكسار 1 على 0.659 أي 1.52 تقريبًا.",
      "Verdict on your prediction: it agrees with the law. (1 minus 1 over n) equals N times lambda over (t times theta squared), about 0.341, so the refractive index is 1 over 0.659, about 1.52.")
    :PRED94.i===1
    ?L94("والحكم على توقعك: وضعت (n ناقص 1) مكان (1 ناقص 1 على n). الأولى هي المسار الإضافي للوح عند التعامد نفسه، أما تغيّر المسار عند تدويره فمحصلته (1 ناقص 1 على n)، لأن اللوح المائل يقصّر مسار الهواء الذي يحل محله بقدر ما يطيل مساره الهندسي.",
      "Verdict on your prediction: you put (n minus 1) where (1 minus 1 over n) belongs. The first is the extra path of the plate at normal incidence itself, while the change of path on turning it balances to (1 minus 1 over n), because the tilted plate shortens the air path it replaces as it lengthens its own geometrical path.")
    :L94("والحكم على توقعك: ضاعفت حد الإزاحة مرتين. قطعا اللوح ذهابًا وعودة محسوبان أصلًا في صيغة العمل، فلا عامل اثنين آخر يضاف، و(1 ناقص 1 على n) يساوي 0.341 لا ضعفها.",
      "Verdict on your prediction: you doubled the shift term twice. The two crossings of the plate, out and back, are already counted in the working form, so no further factor of two is added, and (1 minus 1 over n) equals 0.341, not twice it.");
  var div=document.createElement("div");
  div.className="c94-result";div.id="exp94Result";
  div.innerHTML="<b>"+L94("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED94.choiceEn:PRED94.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L94("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 94 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn94=btn.onclick;
    btn.onclick=function(){
      if(is94()&&!PRED94){flashPred();return;}
      var r=prevBtn94.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED94)LAB_SESSION.pred94=PRED94;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter94=enterLab;
    enterLab=function(){
      if(is94()&&!PRED94){try{render94();}catch(e){}flashPred();return;}
      return prevEnter94.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen94=openExp;
    openExp=function(n){
      var r=prevOpen94.apply(this,arguments);
      try{if(+n===94)render94();else hide94();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang94=applyLang;
    applyLang=function(l){
      var r=prevLang94.apply(this,arguments);
      try{if(is94())render94();else hide94();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp94=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp94.apply(this,arguments);
      try{if(exp&&exp.n===94&&PRED94)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is94())render94();}catch(e){}
})();
