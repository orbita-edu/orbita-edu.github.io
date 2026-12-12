
"use strict";
/* =====================================================================
   Exp 76 ONLY (Lab System V2, thirty-first conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED76=null;
var PRED_Q={
  ar:"على هذه المنصة ضبطتَ الريوستات على تيار 0.50 A، وأغلقتَ الدائرة 600 s كاملة بترسيب متماسك (تحت حد التماسك 0.90 A). كم كتلة من النحاس تتوقع أن يُظهر وزنُ الكاثود الثاني زيادتَها على الوزن الأول؟",
  en:"On this bench you set the rheostat to a current of 0.50 A and closed the circuit for a full 600 s with a coherent deposit (below the 0.90 A coherence limit). What mass of copper do you expect the second weighing of the cathode to show as its increase over the first?"};
var PRED_OPTS=[
  {ar:"نحو 99 mg",en:"About 99 mg"},
  {ar:"نحو 197 mg",en:"About 197 mg"},
  {ar:"نحو 10 mg",en:"About 10 mg"}];
function L76(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is76(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===76&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[76]));}catch(e){return false;}}
function isConverted76(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===76||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN76(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c76-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c76-opt'+(PRED76&&PRED76.i===i?" sel":"")+'" data-pred76="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L76("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L76("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c76-locknote" id="exp76LockNote"></p>';
}
function render76(){
  if(!is76()){hide76();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp76Method"),obj=mkCard("exp76Objectives"),princ=mkCard("exp76Principle"),pred=mkCard("exp76Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L76("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L76("لاحظ أجهزة المنصة: ميزان رقمي أصغر تدريج فيه 0.001 g بكفة وشاشة، وخلية فولتاميتر فيها قطبا نحاس (أنود وكاثود) في محلول كبريتات النحاس، ومصدر تيار مستمر ومفتاح سكين، وريوستات بممسحة منزلقة تضبط التيار بين 0.20 و1.20 A بتدريج بالأمبير، وأميتر رقمي أصغر تدريج فيه 0.01 A، وساعة إيقاف رقمية أصغر تدريج فيها 0.01 s، وحوض غسيل بجانب الخلية.","Note the apparatus of the bench: a digital balance whose least count is 0.001 g with a pan and a display; a voltameter cell with two copper electrodes (anode and cathode) in copper sulfate solution; a DC supply and a knife switch; a rheostat with a sliding wiper setting the current between 0.20 and 1.20 A on a scale in amperes; a digital ammeter whose least count is 0.01 A; a digital stopwatch whose least count is 0.01 s; and a washing basin beside the cell.")+"</li>"
    +"<li>"+L76("المس الكاثود النحاسي النظيف الواقف على الميزان أو المس الميزان نفسه في المشهد: ينتقل الكاثود إلى كفة الميزان وتظهر كتلته على شاشته، اقرأها إلى أقرب 0.001 g، ثم اضغط زر «تسجيل القراءة» فيُحفظ الوزن كما يعرض بالضبط ويُركَّب الكاثود في الفولتاميتر.","Touch the clean copper cathode standing on the balance, or the balance itself, in the scene: the cathode moves onto the balance pan and its mass appears on its display; read it to the nearest 0.001 g, then press the «Record reading» button and the weighing is saved exactly as displayed and the cathode is fitted in the voltameter.")+"</li>"
    +"<li>"+L76("اسحب ممسحة الريوستات في المشهد على قضيبها حتى التيار الذي تريده، واختر تيارًا معتدلًا لا يتجاوز حد التماسك المعلن 0.90 A حتى يكون الترسيب متماسكًا ملتصقًا، ثم اضغط ذراع مفتاح السكين لإغلاق الدائرة: يبدأ التيار كما ضبطته وتبدأ ساعة الإيقاف من الصفر معًا، والممسحة لا تعمل أثناء الترسيب حتى يثبت تيار التشغيل الواحد من أوله إلى آخره.","Drag the rheostat wiper in the scene along its rod to the current you want, and choose a moderate current not exceeding the stated coherence limit of 0.90 A so the deposit is coherent and adherent, then press the knife-switch arm to close the circuit: the current starts as you set it and the stopwatch starts from zero together, and the wiper does not work during the deposition so the current of a single run stays fixed from its start to its end.")+"</li>"
    +"<li>"+L76("بعد مرور 300 s على الأقل (المفتاح يرفض الفتح قبلها، والتشغيل يقف من نفسه عند 1200 s) اضغط ذراع المفتاح من جديد لفتح الدائرة: يتجمد الأميتر وساعة الإيقاف عند قيمتي نهاية التشغيل كما يعرضان، اضغط «تسجيل القراءة» فيُحفظان بالضبط، ثم المس الكاثود في حوض الغسيل فيُغسل ويجفف ويعود إلى كفة الميزان، واضغط «تسجيل القراءة» من جديد فيُحفظ وزنه الثاني ويُسجَّل التشغيل في الجدول بكتلته المترسبة وشحنته وقيمة Z الخاصة به وحالته.","After at least 300 s have passed (the switch refuses to open before that, and a run stops by itself at 1200 s), press the switch arm again to open the circuit: the ammeter and the stopwatch freeze at the end of run values exactly as displayed; press «Record reading» and they are saved exactly, then touch the cathode in the washing basin and it is washed and dried and returns to the balance pan, and press «Record reading» again and its second weighing is saved and the run is recorded in the table with its deposited mass, its charge, its own Z value and its status.")+"</li>"
    +"<li>"+L76("كرر التشغيلات حتى تحصل على 3 تشغيلات محسوبة على الأقل، وغيّر التيار بالممسحة من تشغيل لآخر حتى تتعدد نقاط رسمك، وكل تشغيل جديد يبدأ بكاثود نظيف جديد توزنه من جديد. ثم افتح لوحة الرسم والاستخراج: تُرسم الكتلة المترسبة ضد الشحنة من تشغيلاتك، ويُحسب ميل الخط المار بالأصل أمامك من أرقامك وهو Z نفسه، ويُقارن بالمقبول 0.329 mg/C مع نسبة خطئك، ثم اضغط زر الإنهاء.","Repeat the runs until you have at least 3 counted runs, and change the current with the wiper from run to run so your graph gains points, and every new run starts with a new clean cathode that you weigh afresh. Then open the graph and extraction panel: the deposited mass is plotted against the charge from your runs, and the slope of the line through the origin is computed in front of you from your numbers, and it is Z itself, compared with the accepted 0.329 mg/C with your percentage error; then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L76("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L76("تقيس ثابت مادة من ميل خط لا من قراءة واحدة: كتلة النحاس المترسبة تتناسب مع الشحنة المارة وحدها، فتشغيلاتك عند تيارات وأزمنة مختلفة ترقد على خط واحد يمر بالأصل ميله Z نفسه، ومتوسط قيم Z الفرادى وميل الخط تقديران مستقلان من أرقامك للثابت نفسه.","Measure a material constant from the slope of a line, not from a single reading: the deposited copper mass is proportional to the charge passed alone, so your runs at different currents and times lie on one line through the origin whose slope is Z itself, and the mean of the individual Z values and the slope of the line are two independent estimates from your numbers of the same constant.")+"</li>"
    +"<li>"+L76("تفرّق بين قانون الطبيعة وشرط القياس الصادق: Z لا يتغير بالتيار ولا بالزمن، لكن الترسيب نفسه يتغير: فوق 0.90 A يتصاعد الغاز وينمو الترسيب إسفنجيًا فيُفقد جزء منه عند الغسيل والتجفيف، فيكذب الوزن الثاني، ولهذا يستبعد الاستخراج ذلك التشغيل ويسمّي سببه وعلاجه.","Distinguish the law of nature from the condition of an honest measurement: Z does not change with the current or the time, but the deposit itself changes: above 0.90 A the gas evolves and the deposit grows spongy, so part of it is lost in the washing and drying and the second weighing is falsified, which is why the extraction excludes such a run and names its cause and its remedy.")+"</li>"
    +"<li>"+L76("تقرأ ثلاث أدوات على شبكاتها الحقيقية وتربط القراءة بالبوابات المعلنة: الميزان إلى 0.001 g والأميتر إلى 0.01 A وساعة الإيقاف إلى 0.01 s، وتفهم لماذا تشترط المنصة زمنًا لا يقل عن 300 s وشحنة لا تقل عن 150 C لكل تشغيل محسوب: حتى لا يبتلع تقريب الميزان الكتل الصغيرة.","Read three instruments on their real grids and tie the reading to the stated gates: the balance to 0.001 g, the ammeter to 0.01 A and the stopwatch to 0.01 s, and understand why the bench requires a time of at least 300 s and a charge of at least 150 C for every counted run: so that the balance rounding does not swallow the small masses.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L76("مبدأ العمل","Principle of work")+"</h2><p>"
    +L76("في محلول كبريتات النحاس توجد أيونات نحاس موجبة، فإذا مر تيار اتجهت الأيونات إلى الكاثود السالب، وهناك يكتسب كل أيون إلكترونين ويترسب ذرة نحاس معدنية تلتصق بالكاثود فتزيد كتلته، وفي الوقت نفسه يذوب الأنود النحاسي معوّضًا الأيونات المترسبة فيثبت تركيز المحلول. وقانون فاراداي الأول يقول إن كتلة المادة المترسبة تتناسب مع الشحنة المارة وحدها، وثابت التناسب هو المكافئ الكهروكيميائي Z: كتلة المعدن التي يرسبها كولوم واحد، وهو خاصية للمعدن نفسه بقيمة نظرية من كتلته المولية وثابت فاراداي.",
    "In copper sulfate solution there are positive copper ions, and when a current passes the ions move to the negative cathode, where each ion gains two electrons and deposits as a metallic copper atom that sticks to the cathode, so its mass grows, while at the same time the copper anode dissolves, replacing the deposited ions, so the concentration of the solution stays fixed. Faraday's first law says the mass of the substance deposited is proportional to the charge passed alone, and the constant of proportionality is the electrochemical equivalent Z: the mass of metal that one coulomb deposits, a property of the metal itself with a theoretical value from its molar mass and Faraday's constant.")
    +'</p><div class="c76-formula" dir="ltr">m = Z · Q · Q = I · t · Z = m / (I t) = M / (n F) = 0.329 mg/C</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred76]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred76"));};});
  syncGate();
}
function hide76(){
  ["exp76Method","exp76Objectives","exp76Principle","exp76Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted76(curN76())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c76-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is76()){
    var ok=!!PRED76;
    btn.disabled=!ok;btn.classList.toggle("c76-locked",!ok);
    var note=document.getElementById("exp76LockNote");
    if(note)note.textContent=ok
      ?L76("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L76("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted76(curN76())){btn.disabled=false;btn.classList.remove("c76-locked");}
}
function flashPred(){
  var p=document.getElementById("exp76Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c76-flash");void p.offsetWidth;p.classList.add("c76-flash");
}
function choosePred(i){
  PRED76={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred76=PRED76;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred76=PRED76;}catch(e){}
  render76();
}
function exFromBench76(b){
  try{
    if(window.ORB_LAB_76&&typeof window.ORB_LAB_76.extract==="function")return window.ORB_LAB_76.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp76Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[76]:null;}catch(e){}
  if(rep){try{rep.pred76={i:PRED76.i,correct:PRED76.correct,choiceAr:PRED76.choiceAr,choiceEn:PRED76.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred76=PRED76;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench76(s.bench);
      if(ex&&ex.ok){
        meas=L76("نتيجتك المقاسة في الجلسة دي: ميل خط كتلتك المترسبة ضد الشحنة من تشغيلاتك المحسوبة جاء Z تساوي "+ex.Z.toFixed(3)+" mg/C، وهو مستخرج من وزنيك وقراءاتك أنت في كل تشغيل، لا من أي قيمة جاهزة.",
          "Your measured outcome in this session: the slope of your deposited mass against charge line from your counted runs came out as Z = "+ex.Z.toFixed(3)+" mg/C, extracted from your own two weighings and readings in every run, not from any ready value.");
      }
    }
  }catch(e){}
  var verdict=PRED76.correct
    ?L76("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. الشحنة هي التيار في الزمن: ‏0.50 × 600 = 300 C، والكتلة هي Z في الشحنة: ‏0.329 × 300 = 98.7 mg، والميزان يعرض الكتل إلى أقرب 0.001 g فتظهر الزيادة 99 mg بالضبط، وهي الكتلة التي يبنيها مسار تسجيل المنصة نفسه للتشغيل المتماسك.",
      "Verdict on your prediction: it agrees with the law of the bench. The charge is the current times the time: 0.50 × 600 = 300 C, and the mass is Z times the charge: 0.329 × 300 = 98.7 mg, and the balance displays masses to the nearest 0.001 g, so the increase shows as exactly 99 mg, the very mass the bench's own record path builds for a coherent run.")
    :PRED76.i===1
    ?L76("والحكم على توقعك: 197 mg تأتي من ضرب Z في الزمن وحده: ‏0.329 × 600 = 197.4 mg، أي باعتبار الزمن نفسه هو الشحنة وإسقاط التيار من الحساب. لكن الشحنة هي التيار في الزمن: ‏0.50 × 600 = 300 C فقط، فالكتلة 0.329 × 300 = 98.7 mg وتظهر على الميزان 99 mg.",
      "Verdict on your prediction: 197 mg comes from multiplying Z by the time alone: 0.329 × 600 = 197.4 mg, that is, treating the time itself as the charge and dropping the current from the calculation. But the charge is the current times the time: 0.50 × 600 = 300 C only, so the mass is 0.329 × 300 = 98.7 mg and shows on the balance as 99 mg.")
    :L76("والحكم على توقعك: 10 mg تأتي من أخذ الزمن 60 s بدل 600 s: ‏0.329 × 0.50 × 60 = 9.87 mg. لكن الدائرة أُغلقت 600 s كاملة، فالشحنة 0.50 × 600 = 300 C والكتلة 0.329 × 300 = 98.7 mg، وتظهر على ميزان أصغر تدريجه 0.001 g زيادة قدرها 99 mg.",
      "Verdict on your prediction: 10 mg comes from taking the time as 60 s instead of 600 s: 0.329 × 0.50 × 60 = 9.87 mg. But the circuit was closed for a full 600 s, so the charge is 0.50 × 600 = 300 C and the mass is 0.329 × 300 = 98.7 mg, showing on a balance whose least count is 0.001 g as an increase of 99 mg.");
  var div=document.createElement("div");
  div.className="c76-result";div.id="exp76Result";
  div.innerHTML="<b>"+L76("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED76.choiceEn:PRED76.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L76("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn76=btn.onclick;
    btn.onclick=function(){
      if(is76()&&!PRED76){flashPred();return;}
      var r=prevBtn76.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED76)LAB_SESSION.pred76=PRED76;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter76=enterLab;
    enterLab=function(){
      if(is76()&&!PRED76){try{render76();}catch(e){}flashPred();return;}
      return prevEnter76.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen76=openExp;
    openExp=function(n){
      var r=prevOpen76.apply(this,arguments);
      try{if(+n===76)render76();else hide76();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang76=applyLang;
    applyLang=function(l){
      var r=prevLang76.apply(this,arguments);
      try{if(is76())render76();else hide76();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp76=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp76.apply(this,arguments);
      try{if(exp&&exp.n===76&&PRED76)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is76())render76();}catch(e){}
})();
