
"use strict";
/* =====================================================================
   Exp 31 ONLY (Lab System V2, seventh conversion after the Exp 83
   pilot, Exp 62, Exp 40, Exp 86, Exp 84 and Exp 85): prep contract +
   prediction. Additive and confined to experiment 31: it
   restructures ONLY 31's prep screen into Aim, Method, Learning
   objectives, Theory, Principle (content re-sectioned from 31's own
   goal, instructions and theory entry, physics untouched), and locks
   31's enter-lab action behind one committed prediction, stored with
   the lab session and shown back on the result screen next to the
   measured outcome. The bench, its generator, gates, tolerances,
   tables, graph, extraction and scoring are not touched, and no
   other experiment's prep screen changes.
   ===================================================================== */
(function(){
var PRED31=null;
var PRED_Q={
  ar:"غشاء صابون معامل انكساره 1.33 على المنصة تحت ضوء صوديوم طوله الموجي 589 nm، ورتبة الحد الأدنى المعلنة m تساوي 2. قابلت القاع من الجانبين فوجدت الحد الأدنى عند زاوية سقوط 40°. سماكة الغشاء من شرط الحد الأدنى كام؟",
  en:"A soap film of refractive index 1.33 stands on the stage under sodium light of wavelength 589 nm, and the stated order of the minimum is m = 2. You bracketed the dip and found the minimum at an angle of incidence of 40°. What thickness does the minimum condition give?"};
var PRED_OPTS=[
  {ar:"t تساوي 506 nm تقريبًا: زاوية الانكسار من قانون سنل θt تساوي 28.9° تقريبًا، والسماكة mλ مقسومة على (2n في جيب تمام θt)",en:"t ≈ 506 nm: the refraction angle from Snell's law is θt ≈ 28.9°, and the thickness is mλ divided by (2n cos θt)"},
  {ar:"t تساوي 578 nm تقريبًا: القانون نفسه لكن بجيب تمام زاوية السقوط 40° نفسها بدل زاوية الانكسار داخل الغشاء",en:"t ≈ 578 nm: the same law but with the cosine of the angle of incidence 40° itself instead of the refraction angle inside the film"},
  {ar:"t تساوي 443 nm تقريبًا: السماكة mλ مقسومة على 2n مباشرة، وزاوية السقوط لا تدخل في الحساب أصلًا",en:"t ≈ 443 nm: the thickness is mλ divided by 2n directly, and the angle of incidence does not enter the calculation at all"}];
function L31(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is31(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===31);}catch(e){return false;}}
function isConverted31(n){return n===31||n===32||n===40||n===62||n===83||n===84||n===85||n===86||n===97||n===100||n===4||n===5||n===10;}
function curN31(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c31-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c31-opt'+(PRED31&&PRED31.i===i?" sel":"")+'" data-pred31="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L31("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L31("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c31-locknote" id="exp31LockNote"></p>';
}
function render31(){
  if(!is31()){hide31();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp31Method"),obj=mkCard("exp31Objectives"),princ=mkCard("exp31Principle"),pred=mkCard("exp31Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L31("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L31("ابدأ بالعينة المركبة الآن (وبدّلها من قائمة العينات في الدوك) ولاحظ مادتها ومعامل انكسارها المعلن ومصدرها ورتبة حدها الأدنى المعلنة، وجرّب مصراع المصدر مرة قبل القياس: مغلقًا تقرأ اللوحة صفرًا ويُرفض أي تسجيل.","Start with the sample fitted now (switch it from the dock sample menu) and note its material, its stated refractive index, its source and its stated order of the minimum, and try the source shutter once before measuring: closed, the panel reads zero and any recording is refused.")+"</li>"
    +"<li>"+L31("أدر المنصة بيدك درجة درجة بين 10 و65 درجة، واقرأ زاوية السقوط على التدريج المطبوع وتحقق منها على التدريج المكبر عند موضع الوقوف نفسه، واقرأ الشدة المنعكسة على اللوحة.","Turn the stage by your hand degree by degree between 10 and 65 degrees, read the angle of incidence on the printed scale and confirm it on the magnified scale at the standing position itself, and read the reflected intensity on the panel.")+"</li>"
    +"<li>"+L31("سجّل أول صف بعيدًا عن القاع، ثم تقدّم بخطوات نحو 4 درجات مسجلًا في كل مرة حتى تهبط الشدة ثم تصعد من جديد، فيصير القاع محاصَرًا بين قراءاتك.","Record a first row well to one side of the dip, then step in strides of about 4 degrees, recording as you go, until the intensity has fallen and risen again and the dip is bracketed between your readings.")+"</li>"
    +"<li>"+L31("املأ الدرجات داخل الحصار حول أدنى القراءات حتى تحمل سبع زوايا مسجلة على الأقل، بزاويتين على الأقل في كل جانب من أدنى قراءة وأقرب زاوية في كل جانب على بعد 3 درجات أو أقل.","Fill in the degrees inside the bracket around the lowest readings until you hold at least seven recorded angles, with at least two on each side of the lowest reading and the nearest angle on each side within 3 degrees of it.")+"</li>"
    +"<li>"+L31("راجع جدولك ورسمك من شريط الأدوات: النقاط تهبط نحو الحد الأدنى وتصعد بعيدًا عنه في الجانبين، واحذف أي صف يكسر هذا النمط وقِسه من جديد.","Review your table and graph from the toolbar: the points fall toward the minimum and climb away on both sides, and delete any row that breaks this pattern and remeasure it.")+"</li>"
    +"<li>"+L31("افتح الاستخراج: زاوية الحد الأدنى من صفوفك، وزاوية الانكسار بقانون سنل، والسماكة من شرط الحد الأدنى مقابل السماكة المقبولة ونسبة خطئك. وبدّل بين العينات الثلاث متى شئت، فإكمال أي واحدة يحقق الهدف.","Open the extraction: the extremum angle from your own rows, the refraction angle by Snell's law, and the thickness from the minimum condition against the accepted thickness and your percentage error. Switch between the three samples whenever you wish, for completing any one meets the goal.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L31("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L31("تفسّر تداخل الانعكاس في الغشاء الرقيق: شعاعان من سطحين وانقلاب طور واحد عند السطح الأكثف بصريًا، وليه شرط الحدود الدنيا في الانعكاس هو 2nt cos θt يساوي mλ.","Explain reflection interference in a thin film: two beams from two surfaces and one phase reversal at the optically denser surface, and why the condition for reflected minima is 2nt cos θt = mλ.")+"</li>"
    +"<li>"+L31("تحاصر حدًّا أدنى من الجانبين بسبع زوايا مسجلة على الأقل وفجوات لا تتجاوز 3 درجات حول أدنى قراءة، وكل صف تسجّله هو زاوية الوقوف وقراءة اللوحة نفسيهما.","Bracket a minimum from both sides with at least seven recorded angles and gaps of no more than 3 degrees around the lowest reading, with every row you record being the standing angle and the panel reading themselves.")+"</li>"
    +"<li>"+L31("تستخرج زاوية الانكسار بقانون سنل ثم السماكة من شرط الحد الأدنى وتقارنها بالمقبولة وتحسب نسبة خطئك، وتميّز صفر التداخل الحقيقي عن صفر العتمة.","Extract the refraction angle by Snell's law, then the thickness from the minimum condition, compare it with the accepted value and compute your percentage error, and distinguish the true zero of interference from the zero of darkness.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L31("ينعكس الشعاع عن سطحي الغشاء: عن العلوي، حيث يمر الضوء من الهواء إلى الغشاء الأكثف بصريًا، فينقلب طور الموجة بنصف طول موجي؛ وعن السفلي، حيث يعود الضوء إلى الهواء، فلا انقلاب للطور. فرق المسار بين الشعاعين هو ضعف السماكة البصرية مخفضًا بجيب تمام زاوية الانكسار داخله، وباحتساب الانقلاب الوحيد يصير شرط الهدم الكامل 2nt cos θt يساوي mλ للرتب الصحيحة: عنده تلغي الموجتان إحداهما الأخرى وتهبط الشدة إلى حد أدنى. وبإدارتك المنصة تتغير زاوية الانكسار بقانون سنل فيمر الشرط بالرتبة المعلنة عند زاوية سقوط واحدة خاصة لكل عينة، ومن زاويتك أنت يتبع الاستخراج السماكة. وانعكاس واحد معكوس الطور هو ما يقلب الشروط: الحدود الدنيا في الانعكاس تقع حيث كانت الحدود العليا ستقع لولاه.","The beam reflects from the two surfaces of the film: from the top, where light passes from air into the optically denser film, the phase of the wave is reversed by half a wavelength; from the bottom, where the light returns to air, there is no phase change. The path difference between the two beams is twice the optical thickness, reduced by the cosine of the refraction angle inside the film, and counting the single reversal, the condition for complete destruction is 2nt cos θt = mλ for whole orders: there the two waves cancel and the reflected intensity falls to a minimum. As you turn the stage, the refraction angle changes by Snell's law, so the condition meets the stated order at one special angle of incidence for every sample, and the extraction follows the thickness from your own angle. The single phase reversed reflection is what swaps the conditions: reflected minima sit where maxima would have sat without it.")+"</h2><p>"
    +L31("ينعكس الشعاع عن سطحي الغشاء: عن السطح العلوي، حيث يمر الضوء من الهواء إلى الغشاء الأكثف بصريًا، فينقلب طور الموجة بنصف طول موجي؛ وعن السطح السفلي، حيث يعود الضوء إلى الهواء، فلا انقلاب للطور. فرق المسار البصري بين الشعاعين هو ضعف السماكة البصرية للغشاء مخفضًا بجيب تمام زاوية الانكسار داخله، وباحتساب انقلاب الطور الوحيد يصير شرط الهدم الكامل هو 2nt cos θt تساوي mλ للرتب الصحيحة: عنده تلغي الموجتان إحداهما الأخرى تمامًا وتهبط الشدة المنعكسة إلى حد أدنى. وبإدارتك المنصة تتغير زاوية الانكسار داخل الغشاء بقانون سنل، فيمر الشرط بالرتبة المعلنة عند زاوية سقوط واحدة خاصة لكل عينة، ومن زاويتك أنت يتبع الاستخراج: زاوية الانكسار من سنل، ثم السماكة t تساوي mλ مقسومة على (2n cos θt). وعلى هذه المنصة تأتي الشدة عند كل زاوية من صيغة التداخل نفسها التي يستخدمها الاستخراج، فالقاع الذي تصطاده حقيقي لا مرسوم، وانعكاس واحد معكوس الطور هو ما يقلب الشروط: الحدود الدنيا في الانعكاس تقع حيث كانت الحدود العليا ستقع لولا الانعكاس.",
    "The beam reflects from the two surfaces of the film: from the top surface, where light passes from air into the optically denser film, so the phase of the wave is reversed by half a wavelength; and from the bottom surface, where the light returns to air, so there is no phase change. The optical path difference between the two beams is twice the optical thickness of the film, reduced by the cosine of the refraction angle inside it, and counting the single phase reversal, the condition for complete destruction is 2nt cos θt = mλ for whole orders: there the two waves cancel each other exactly and the reflected intensity falls to a minimum. As you turn the stage, the refraction angle inside the film changes by Snell's law, so the condition sweeps through the stated order at one special angle of incidence for every sample, and the extraction follows from your own angle: the refraction angle from Snell's law, then the thickness t = mλ divided by (2n cos θt). On this bench the intensity at every angle comes from the same interference formula the extraction uses, so the dip you hunt is real, not drawn, and the single phase reversed reflection is what swaps the conditions: reflected minima sit where maxima would have sat without the reversal.")
    +'</p><div class="c31-formula" dir="ltr">2·n·t·cos &theta;<sub>t</sub> = m·&lambda; &nbsp;&nbsp; , &nbsp;&nbsp; sin &theta;<sub>t</sub> = sin &theta; / n &nbsp;&nbsp; , &nbsp;&nbsp; t = m·&lambda; / (2·n·cos &theta;<sub>t</sub>)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred31]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred31"));};});
  syncGate();
}
function hide31(){
  ["exp31Method","exp31Objectives","exp31Principle","exp31Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted31(curN31())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c31-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is31()){
    var ok=!!PRED31;
    btn.disabled=!ok;btn.classList.toggle("c31-locked",!ok);
    var note=document.getElementById("exp31LockNote");
    if(note)note.textContent=ok
      ?L31("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L31("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted31(curN31())){btn.disabled=false;btn.classList.remove("c31-locked");}
}
function flashPred(){
  var p=document.getElementById("exp31Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c31-flash");void p.offsetWidth;p.classList.add("c31-flash");
}
function choosePred(i){
  PRED31={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred31=PRED31;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred31=PRED31;}catch(e){}
  render31();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp31Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[31]:null;}catch(e){}
  if(rep){try{rep.pred31={i:PRED31.i,correct:PRED31.correct,choiceAr:PRED31.choiceAr,choiceEn:PRED31.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred31=PRED31;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===31&&lr.meta&&lr.result){
      meas=L31("نتيجتك المقاسة في الجلسة دي: لعينة غشاء "+lr.meta.film+" قابلت الحد الأدنى بصفوفك فجاءت زاويته من بياناتك "+lr.meta.thHat+"°، واستخرجت سماكة "+lr.result.value+" nm مقابل المقبولة "+lr.result.accepted+" nm، بنسبة خطأ "+(+lr.result.errPct).toFixed(1)+"٪.",
        "Your measured outcome in this session: for the film sample of "+lr.meta.film+" you bracketed the minimum with your own rows, its angle from your data came out as "+lr.meta.thHat+" degrees, and you extracted a thickness of "+lr.result.value+" nm against the accepted "+lr.result.accepted+" nm, with an error of "+(+lr.result.errPct).toFixed(1)+"%.");
    }
  }catch(e){}
  var verdict=PRED31.correct
    ?L31("والحكم على توقعك: اتفق مع القانون فعلًا. بقانون سنل sin θt تساوي sin 40° مقسومة على 1.33 فتخرج θt تساوي 28.9° تقريبًا وجيب تمامها 0.876، فالسماكة 2 في 589 مقسومة على (2 في 1.33 في 0.876) تساوي 506 nm تقريبًا: الزاوية تدخل بجيب تمام زاوية الانكسار داخل الغشاء لا بزاوية السقوط نفسها، وهو القانون نفسه الذي استخرجت به سماكة عينتك على المنصة.",
      "Verdict on your prediction: it agrees with the law. By Snell's law sin θt equals sin 40° divided by 1.33, giving θt of about 28.9° whose cosine is 0.876, so the thickness is 2 times 589 divided by (2 times 1.33 times 0.876), about 506 nm: the angle enters through the cosine of the refraction angle inside the film, not the angle of incidence itself, and it is the same law by which you extracted the thickness of your sample on the bench.")
    :PRED31.i===1
    ?L31("والحكم على توقعك: القانون صح والزاوية غلط. جيب التمام في شرط الحد الأدنى هو جيب تمام زاوية الانكسار داخل الغشاء، لا زاوية السقوط في الهواء: بسنل θt تساوي 28.9° تقريبًا لا 40°، فالسماكة 506 nm تقريبًا لا 578. الضوء ينكسر عند السطح، والمسار داخل الغشاء يميل بزاوية الانكسار وحدها.",
      "Verdict on your prediction: the law is right and the angle is wrong. The cosine in the minimum condition is the cosine of the refraction angle inside the film, not of the angle of incidence in air: by Snell's law θt is about 28.9°, not 40°, so the thickness is about 506 nm, not 578. The light refracts at the surface, and the path inside the film tilts by the refraction angle alone.")
    :L31("والحكم على توقعك: لم يتفق مع القانون. الزاوية تدخل في الحساب فعلًا، لأن فرق المسار داخل الغشاء ينخفض بجيب تمام زاوية الانكسار: t تساوي mλ مقسومة على (2n cos θt)، وبسنل θt تساوي 28.9° تقريبًا عند سقوط 40°، فالسماكة 506 nm تقريبًا لا 443. من غير جيب التمام تكون قد عاملت الغشاء كأن الشعاع يمر فيه عموديًا مهما مالت المنصة.",
      "Verdict on your prediction: it does not agree with the law. The angle does enter the calculation, because the path difference inside the film is reduced by the cosine of the refraction angle: t equals mλ divided by (2n cos θt), and by Snell's law θt is about 28.9° at an incidence of 40°, so the thickness is about 506 nm, not 443. Without the cosine you would be treating the film as if the beam crossed it normally however the stage is tilted.");
  var div=document.createElement("div");
  div.className="c31-result";div.id="exp31Result";
  div.innerHTML="<b>"+L31("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED31.choiceEn:PRED31.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L31("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 31 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn31=btn.onclick;
    btn.onclick=function(){
      if(is31()&&!PRED31){flashPred();return;}
      var r=prevBtn31.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED31)LAB_SESSION.pred31=PRED31;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter31=enterLab;
    enterLab=function(){
      if(is31()&&!PRED31){try{render31();}catch(e){}flashPred();return;}
      return prevEnter31.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen31=openExp;
    openExp=function(n){
      var r=prevOpen31.apply(this,arguments);
      try{if(+n===31)render31();else hide31();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang31=applyLang;
    applyLang=function(l){
      var r=prevLang31.apply(this,arguments);
      try{if(is31())render31();else hide31();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp31=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp31.apply(this,arguments);
      try{if(exp&&exp.n===31&&PRED31)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is31())render31();}catch(e){}
})();
