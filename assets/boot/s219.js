
"use strict";
/* =====================================================================
   Exp 32 ONLY (Lab System V2, eighth conversion after the Exp 83
   pilot, Exp 62, Exp 40, Exp 86, Exp 84, Exp 85 and Exp 31): prep
   contract + prediction. Additive and confined to experiment 32: it
   restructures ONLY 32's prep screen into Aim, Method, Learning
   objectives, Theory, Principle (content re-sectioned from 32's own
   goal, instructions and theory entry, physics untouched), and locks
   32's enter-lab action behind one committed prediction, stored with
   the lab session and shown back on the result screen next to the
   measured outcome. The bench, its generator, gates, tolerances,
   tables, graph, extraction and scoring are not touched, and no
   other experiment's prep screen changes.
   ===================================================================== */
(function(){
var PRED32=null;
var PRED_Q={
  ar:"غشاء إسفيني من الماء معامل انكساره 1.33، طول قاعدته المعلن L يساوي 100 mm، وسماكة فاصل طرفه التي قرأتها على الميكرومتر 0.02 mm، تحت ضوء أبيض طوله الموجي الغالب المعلن 550 nm. تباعد الأهداب الداكنة β وسماكة الغشاء عند 20 mm من الحافة كام؟",
  en:"A wedge film of water of refractive index 1.33 has a stated base length L of 100 mm, and the thickness of its end spacer, which you read on the micrometer, is 0.02 mm, under white light of stated dominant wavelength 550 nm. What are the dark fringe spacing β and the film thickness at 20 mm from the edge?"};
var PRED_OPTS=[
  {ar:"زاوية الإسفين α تساوي 0.02 على 100 أي 2.0×10⁻⁴ rad، فالتباعد β يساوي λ مقسومة على (2nα) أي 1.03 mm تقريبًا، والسماكة عند 20 mm هي α في المسافة أي 4.0 µm تقريبًا",en:"The wedge angle α is 0.02 over 100, that is 2.0×10⁻⁴ rad, so the spacing β is λ divided by (2nα), about 1.03 mm, and the thickness at 20 mm is α times the distance, about 4.0 µm"},
  {ar:"التباعد β يساوي 2.07 mm تقريبًا من العلاقة نفسها لكن من غير العامل 2 (β تساوي λ مقسومة على nα)، والسماكة عند 20 mm هي 4.0 µm تقريبًا",en:"The spacing β is about 2.07 mm, from the same relation but without the factor 2 (β is λ divided by nα), and the thickness at 20 mm is about 4.0 µm"},
  {ar:"التباعد β يساوي 1.03 mm تقريبًا، لكن السماكة عند 20 mm هي التباعد في المسافة β في x أي 20.7 µm تقريبًا",en:"The spacing β is about 1.03 mm, but the thickness at 20 mm is the spacing times the distance, β times x, about 20.7 µm"}];
function L32(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is32(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===32);}catch(e){return false;}}
function isConverted32(n){return n===31||n===32||n===40||n===62||n===83||n===84||n===85||n===86||n===97||n===100||n===4||n===5||n===10;}
function curN32(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c32-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c32-opt'+(PRED32&&PRED32.i===i?" sel":"")+'" data-pred32="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L32("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L32("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c32-locknote" id="exp32LockNote"></p>';
}
function render32(){
  if(!is32()){hide32();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp32Method"),obj=mkCard("exp32Objectives"),princ=mkCard("exp32Principle"),pred=mkCard("exp32Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L32("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L32("ابدأ بالعينة المركبة الآن (وبدّلها من قائمة العينات في الدوك) ولاحظ سائلها ومعامل انكساره المعلن وطول قاعدتها والمسافة التي تُطلب سماكتها عندها، وجرّب مصراع المصباح مرة قبل القياس: مغلقًا تختفي الأهداب ويُرفض أي تسجيل.","Start with the sample fitted now (switch it from the dock sample menu) and note its liquid, its stated refractive index, its base length and the distance at which its thickness is asked, and try the lamp shutter once before measuring: closed, the fringes disappear and any recording is refused.")+"</li>"
    +"<li>"+L32("اسحب شعيرة المسطرة المتنقلة بيدك بخطوات 0.1 mm وحاذِ مركز خطها على مراكز الأهداب الداكنة بالترتيب من غير تخطٍّ، واقرأ كل موضع على التدريج المطبوع وتحقق منه على التدريج المكبر وعلى نافذة القراءة.","Drag the crosshair of the travelling scale by your hand in steps of 0.1 mm and align the centre of its line on the centres of the dark fringes in order, without skipping, and read each position on the printed scale and confirm it on the magnified scale and on the readout window.")+"</li>"
    +"<li>"+L32("سجّل ستة أهداب داكنة متتالية على الأقل بزر التسجيل، وكل صف هو موضع الشعيرة الواقف نفسه برقم هدبه في التسلسل، ولا يُقبل موضع لا يتجاوز آخر موضع مسجل.","Record at least six successive dark fringes with the record button, every row being the standing position of the crosshair itself with its fringe number in sequence, and no position is accepted unless it passes the last recorded position.")+"</li>"
    +"<li>"+L32("اقرأ سماكة فاصل الطرف على الميكرومتر المرسوم في المشهد: مليمترات الأسطوانة وقسم الطارة معًا، ثم اسحب علامة القراءة على شريطها المكبر إلى قراءتك واضغط جسم الميكرومتر لتثبيتها.","Read the end spacer thickness on the micrometer drawn in the scene: the sleeve millimetres and the thimble division together, then drag the reading marker on its magnified strip to your reading and tap the body of the micrometer to fix it.")+"</li>"
    +"<li>"+L32("راجع جدولك ورسمك من شريط الأدوات: مواضع الأهداب تستقيم مقابل أرقامها على خط واحد، واحذف أي صف يكسر انتظام التباعد وقِسه من جديد.","Review your table and graph from the toolbar: the fringe positions straighten against their numbers onto one line, and delete any row that breaks the regularity of the spacing and remeasure it.")+"</li>"
    +"<li>"+L32("افتح الاستخراج: تباعدك من ميل الخط، وزاويتك منه، وزاوية ثانية مستقلة من قراءتك المثبتة ونسبة الفرق بينهما، وسماكتك عند المسافة المعلنة مقابل المقبولة ونسبة خطئك. وبدّل بين العينات الثلاث متى شئت، فإكمال أي واحدة يحقق الهدف.","Open the extraction: your spacing from the slope of the line, your angle from it, a second independent angle from your fixed reading with the percentage difference between them, and your thickness at the stated distance against the accepted value and your percentage error. Switch between the three samples whenever you wish, for completing any one meets the goal.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L32("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L32("تفسّر أهداب الغشاء الإسفيني: سماكة تنمو بخط مستقيم من الصفر عند الحافة وانقلاب طور واحد عند الوجه الأعلى، وليه تقف الأهداب الداكنة على تباعد واحد يقيس زاوية الإسفين من العلاقة β تساوي λ مقسومة على (2nα).","Explain the fringes of a wedge film: a thickness growing in a straight line from zero at the edge and one phase reversal at the upper face, and why the dark fringes stand at one spacing that measures the wedge angle through β = λ divided by (2nα).")+"</li>"
    +"<li>"+L32("تقيس مواضع ستة أهداب داكنة متتالية على الأقل بالشعيرة بخطوات 0.1 mm، وتقرأ ميكرومترًا مرسومًا قراءة كاملة وتثبّت قراءتك بعلامة القراءة قبل ضغط جسم الميكرومتر.","Measure the positions of at least six successive dark fringes with the crosshair in steps of 0.1 mm, and read a drawn micrometer in full and fix your reading with the reading marker before tapping the body of the micrometer.")+"</li>"
    +"<li>"+L32("تستخرج التباعد من ميل خط أفضل مطابقة عبر مواضعك ثم زاوية الإسفين والسماكة عند المسافة المعلنة، وتتحقق من قياسك باتفاق زاويتين مستقلتين للإسفين نفسه.","Extract the spacing from the slope of the best fit line through your positions, then the wedge angle and the thickness at the stated distance, and check your measurement by the agreement of two independent angles of the same wedge.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L32("يلتقي اللوحان الزجاجيان على طول حافة واحدة ويفصل بينهما عند الطرف البعيد فاصل رقيق تقرأ سماكته على الميكرومتر، فسماكة الغشاء عند مسافة x من الحافة هي t تساوي α في x، حيث زاوية الإسفين α هي سماكة الطرف مقسومة على طول القاعدة. وينعكس الضوء عن وجهي الغشاء فيتداخل الشعاعان، وبانقلاب طور واحد عند الوجه الأعلى يتحقق الهدم حيث تساوي ضعف السماكة البصرية عددًا كاملًا من الأطوال الموجية: 2nt تساوي mλ. وبما أن السماكة تنمو بانتظام ترتفع الرتبة بواحد كل مسافة ثابتة، فتقف الأهداب الداكنة على تباعد واحد β يرتبط بالزاوية بالعلاقة β تساوي λ مقسومة على (2nα): قِس التباعد من مواضع أهدابك فتخرج الزاوية، واضربها في أي مسافة فتخرج السماكة عندها. وقياس الزاوية من الطرف مستقل تمامًا عن قياسها من الأهداب، فاتفاقهما هو فحص صدق قياسك.","The two glass plates meet along one edge and are held apart at the far end by a thin spacer whose thickness you read on the micrometer, so the thickness of the film at a distance x from the edge is t = α times x, where the wedge angle α is the end thickness divided by the base length. Light reflecting from the two faces of the film interferes, and with one phase reversal at the upper face, destruction occurs where twice the optical thickness equals a whole number of wavelengths: 2nt = mλ. Because the thickness grows uniformly, the order rises by one every fixed distance, so the dark fringes stand at one spacing β tied to the angle by β = λ divided by (2nα): measure the spacing from your fringe positions and the angle follows, and multiply it by any distance and the thickness there follows. The angle from the end is measured wholly independently of the angle from the fringes, so their agreement is the check on the measurement.")+"</h2><p>"
    +L32("يلتقي اللوحان الزجاجيان على طول حافة واحدة ويفصل بينهما عند الطرف البعيد فاصل رقيق سماكته تقرؤها على الميكرومتر، فالسائل المحصور بينهما غشاء إسفيني سماكته عند مسافة x من الحافة هي t تساوي α في x، حيث زاوية الإسفين α هي سماكة الطرف مقسومة على طول القاعدة. وينعكس الضوء عن وجهي الغشاء فيتداخل الشعاعان، وبانقلاب طور واحد عند الوجه الأعلى يتحقق الهدم حيث تساوي ضعف السماكة البصرية عددًا كاملًا من الأطوال الموجية: 2nt تساوي mλ. وبما أن السماكة تنمو بانتظام، يزداد الرتبة بواحد كلما تقدمت مسافة ثابتة على الغشاء، فتقف الأهداب الداكنة على تباعد واحد β يرتبط بالزاوية بالعلاقة β تساوي λ مقسومة على (2nα): قِس التباعد من مواضع أهدابك فتخرج الزاوية، واضربها في أي مسافة فتخرج السماكة عندها. وقياس الزاوية من الطرف مستقل تمامًا عن قياسها من الأهداب، فاتفاقهما هو فحص صدق القياس، وعلى هذه المنصة تأتي مواضع الأهداب من تباعد العينة نفسه الذي يستخدمه الاستخراج، فالنمط الذي تحاذي عليه حقيقي لا مرسوم.",
    "The two glass plates meet along one edge and are held apart at the far end by a thin spacer whose thickness you read on the micrometer, so the liquid trapped between them is a wedge whose thickness at a distance x from the edge is t = α times x, where the wedge angle α is the end thickness divided by the base length. Light reflecting from the two faces of the film interferes, and with one phase reversal at the upper face, destruction occurs where twice the optical thickness equals a whole number of wavelengths: 2nt = mλ. Because the thickness grows uniformly, the order rises by one every fixed distance along the film, so the dark fringes stand at one spacing β tied to the angle by β = λ divided by (2nα): measure the spacing from your fringe positions and the angle follows, and multiply it by any distance and the thickness there follows. The angle from the end is measured wholly independently of the angle from the fringes, so their agreement is the check on the measurement, and on this bench the fringe positions come from the same sample spacing the extraction uses, so the pattern you align on is real, not drawn.")
    +'</p><div class="c32-formula" dir="ltr">&beta; = &lambda; / (2&thinsp;n&thinsp;&alpha;) &nbsp;&nbsp; , &nbsp;&nbsp; &alpha; = t<sub>end</sub> / L &nbsp;&nbsp; , &nbsp;&nbsp; t(x) = &alpha;&thinsp;x</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred32]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred32"));};});
  syncGate();
}
function hide32(){
  ["exp32Method","exp32Objectives","exp32Principle","exp32Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted32(curN32())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c32-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is32()){
    var ok=!!PRED32;
    btn.disabled=!ok;btn.classList.toggle("c32-locked",!ok);
    var note=document.getElementById("exp32LockNote");
    if(note)note.textContent=ok
      ?L32("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L32("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted32(curN32())){btn.disabled=false;btn.classList.remove("c32-locked");}
}
function flashPred(){
  var p=document.getElementById("exp32Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c32-flash");void p.offsetWidth;p.classList.add("c32-flash");
}
function choosePred(i){
  PRED32={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred32=PRED32;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred32=PRED32;}catch(e){}
  render32();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp32Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[32]:null;}catch(e){}
  if(rep){try{rep.pred32={i:PRED32.i,correct:PRED32.correct,choiceAr:PRED32.choiceAr,choiceEn:PRED32.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred32=PRED32;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===32&&lr.meta&&lr.result){
      meas=L32("نتيجتك المقاسة في الجلسة دي: لعينة غشاء "+lr.meta.liquid+" جاء تباعد أهدابك من مواضعك "+lr.meta.beta+" mm، واستخرجت سماكة "+lr.result.value+" µm عند "+lr.meta.xs+" mm من الحافة مقابل المقبولة "+lr.result.accepted+" µm، بنسبة خطأ "+(+lr.result.errPct).toFixed(1)+"٪.",
        "Your measured outcome in this session: for the wedge sample of "+lr.meta.liquid+" your fringe spacing from your own positions came out as "+lr.meta.beta+" mm, and you extracted a thickness of "+lr.result.value+" µm at "+lr.meta.xs+" mm from the edge against the accepted "+lr.result.accepted+" µm, with an error of "+(+lr.result.errPct).toFixed(1)+"%.");
    }
  }catch(e){}
  var verdict=PRED32.correct
    ?L32("والحكم على توقعك: اتفق مع القانون فعلًا. زاوية الإسفين هي سماكة الطرف على طول القاعدة: 0.02 على 100 تساوي 2.0×10⁻⁴ rad، والتباعد λ على (2nα) يساوي 550 نانومتر على (2 في 1.33 في 2.0×10⁻⁴) أي 1.03 mm تقريبًا، والسماكة عند أي مسافة هي الزاوية في المسافة: 2.0×10⁻⁴ في 20 mm تساوي 4.0 µm تقريبًا، وهي الطريقة نفسها التي استخرجت بها سماكة عينتك على المنصة.",
      "Verdict on your prediction: it agrees with the law. The wedge angle is the end thickness over the base length: 0.02 over 100 equals 2.0×10⁻⁴ rad, the spacing λ over (2nα) is 550 nm over (2 times 1.33 times 2.0×10⁻⁴), about 1.03 mm, and the thickness at any distance is the angle times the distance: 2.0×10⁻⁴ times 20 mm is about 4.0 µm, and it is the same method by which you extracted the thickness of your sample on the bench.")
    :PRED32.i===1
    ?L32("والحكم على توقعك: السماكة صح والتباعد غلط بعامل اثنين. العامل 2 في المقام حقيقي: فرق المسار ذهابًا وإيابًا عبر الغشاء، وشرط الهدب الداكن 2nt يساوي mλ، فالتباعد λ على (2nα) أي 1.03 mm تقريبًا لا 2.07. أما السماكة عند 20 mm فهي الزاوية في المسافة، 4.0 µm تقريبًا كما قلت.",
      "Verdict on your prediction: the thickness is right and the spacing is wrong by a factor of two. The factor 2 in the denominator is real: the path difference is a there-and-back crossing of the film, and the dark fringe condition is 2nt = mλ, so the spacing is λ over (2nα), about 1.03 mm, not 2.07. The thickness at 20 mm is the angle times the distance, about 4.0 µm, as you said.")
    :L32("والحكم على توقعك: التباعد صح والسماكة غلط. السماكة عند مسافة من الحافة هي زاوية الإسفين في تلك المسافة لا التباعد فيها: الزاوية 2.0×10⁻⁴ rad في 20 mm تساوي 4.0 µm تقريبًا. أما التباعد في المسافة فيعطي عدد الأهداب تقريبًا مضروبًا في وحدة أطول، وهو رتبة الهدب عند تلك المسافة لا سماكته.",
      "Verdict on your prediction: the spacing is right and the thickness is wrong. The thickness at a distance from the edge is the wedge angle times that distance, not the spacing times it: the angle 2.0×10⁻⁴ rad times 20 mm is about 4.0 µm. The spacing times the distance gives roughly the number of fringes in a longer unit — it is the fringe order at that distance, not its thickness.");
  var div=document.createElement("div");
  div.className="c32-result";div.id="exp32Result";
  div.innerHTML="<b>"+L32("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED32.choiceEn:PRED32.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L32("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 32 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn32=btn.onclick;
    btn.onclick=function(){
      if(is32()&&!PRED32){flashPred();return;}
      var r=prevBtn32.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED32)LAB_SESSION.pred32=PRED32;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter32=enterLab;
    enterLab=function(){
      if(is32()&&!PRED32){try{render32();}catch(e){}flashPred();return;}
      return prevEnter32.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen32=openExp;
    openExp=function(n){
      var r=prevOpen32.apply(this,arguments);
      try{if(+n===32)render32();else hide32();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang32=applyLang;
    applyLang=function(l){
      var r=prevLang32.apply(this,arguments);
      try{if(is32())render32();else hide32();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp32=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp32.apply(this,arguments);
      try{if(exp&&exp.n===32&&PRED32)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is32())render32();}catch(e){}
})();
