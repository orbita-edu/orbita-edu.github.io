
"use strict";
/* =====================================================================
   Exp 70 ONLY (Lab System V2, twentieth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED70=null;
var PRED_Q={
  ar:"على هذه المنصة زوج زنبركات ثابتاه k1 يساوي 30 N/m وk2 يساوي 60 N/m (والقيمتان داخل قوائم توليد المنصة نفسها). قرنتَ الزنبركين على التوالي وقستَ ثابت التوالي من ميل خطه. ما القيمة التي يجب أن يخرج قياسك قريبًا منها؟",
  en:"On this bench one pair of springs has k1 = 30 N/m and k2 = 60 N/m (both values sit inside the bench's own generator lists). You couple the two springs in series and measure the series constant from the slope of its line. What value should your measurement come out near?"};
var PRED_OPTS=[
  {ar:"ثابت التوالي يساوي 20 N/m تقريبًا",en:"The series constant is about 20 N/m"},
  {ar:"ثابت التوالي يساوي 90 N/m تقريبًا",en:"The series constant is about 90 N/m"},
  {ar:"ثابت التوالي يساوي 45 N/m تقريبًا",en:"The series constant is about 45 N/m"}];
function L70(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is70(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===70);}catch(e){return false;}}
function isConverted70(n){return n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN70(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c70-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c70-opt'+(PRED70&&PRED70.i===i?" sel":"")+'" data-pred70="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L70("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L70("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c70-locknote" id="exp70LockNote"></p>';
}
function render70(){
  if(!is70()){hide70();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp70Method"),obj=mkCard("exp70Objectives"),princ=mkCard("exp70Principle"),pred=mkCard("exp70Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L70("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L70("اختر زوج زنبركات من رقائق الأزواج (ثلاثة أزواج بثوابت مخفية، ولكل زوج عمله المحفوظ على حدة). ابدأ بالزنبرك الأول وحده على الحامل: اقرأ موضع المؤشر من نافذة تكبير المسطرة عند العلّاقة الفارغة واختم قراءة الصفر، فهي صفر هذه التشكيلة الذي تُحسب منه كل استطالاتها.","Choose a pair of springs from the pair chips (three pairs of hidden constants, each pair keeping its own work separately). Begin with the first spring alone on the stand: read the pointer position from the magnified ruler window with the hanger empty and stamp the zero reading, the zero of this configuration from which all its extensions are computed.")+"</li>"
    +"<li>"+L70("علّق كتلة 100 g بلمس صينية الكتل في المشهد، وانتظر استقرار المؤشر الكامل (المنصة ترفض الختم أثناء الاهتزاز)، ثم اقرأ الموضع الجديد من التكبير واختم الصف. كرر كتلة فوق كتلة حتى 500 g، والمس العلّاقة لرفع الكتلة العليا إن أردت الرجوع حملًا.","Hang a 100 g mass by tapping the mass tray in the scene, wait for the pointer to settle completely (the bench refuses stamping during the oscillation), then read the new position from the magnifier and stamp the row. Repeat mass upon mass up to 500 g, tapping the hanger to lift the top mass off if you want to step a load back.")+"</li>"
    +"<li>"+L70("افتح الرسم والاستخراج واقرأ k1 من أرقامك: المنصة تحسب استطالة كل صف من صفرك، وترسم x مقابل F، وتحسب ميل أفضل خط مارّ بالأصل، فثابت الزنبرك مقلوب الميل، ويُكشف الثابت الحقيقي عند الاستخراج لتقارن به.","Open the graph and extraction and read k1 from your numbers: the bench computes the extension of each row from your zero, plots x against F, computes the slope of the best line through the origin, so the spring constant is the reciprocal of the slope, and the true constant is revealed at extraction for you to compare with.")+"</li>"
    +"<li>"+L70("بدّل إلى الزنبرك الثاني وحده (ينفتح بعد اكتمال مجموعة الأول): له قراءة صفر خاصة به لأن طوله الطبيعي مختلف، فاختم صفره أولًا ثم كتله حتى 400 g واحدة فواحدة بعد استقرار كل حمل، واستخرج k2 من ميله.","Switch to the second spring alone (it opens once the set of the first is complete): it has its own zero reading because its natural length differs, so stamp its zero first, then its masses up to 400 g one by one after each load settles, and extract k2 from its slope.")+"</li>"
    +"<li>"+L70("اقرن الزنبرك الثاني تحت الأول على التوالي: الحمل نفسه يمر فيهما معًا. اختم صفر التوالي أولًا ثم كتله حتى 400 g بنفس الطريقة، واستخرج ثابت التوالي من ميل خطه.","Couple the second spring below the first in series: the same load passes through both together. Stamp the series zero first, then its masses up to 400 g in the same way, and extract the series constant from the slope of its line.")+"</li>"
    +"<li>"+L70("اقرأ فحص التوالي: ثابت التوالي المستخرج مقابل التنبؤ 1/k = 1/k1 + 1/k2 المحسوب من ثابتَيك المستخرجين وانحرافه عنه، ثم اضغط زر الإنهاء بعد اكتمال زوج واحد على الأقل بمجموعاته الثلاث.","Read the series check: the extracted series constant against the prediction 1/k = 1/k1 + 1/k2 computed from your two extracted constants and its deviation from it, then press the finish button once at least one pair is complete with all three of its sets.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L70("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L70("تشرح لماذا تُقاس الاستطالة دائمًا من قراءة صفر التشكيلة نفسها لا من موضع المؤشر المطلق: طول الزنبرك الطبيعي ووزنه الذاتي وموضع صفر المسطرة مقادير ثابتة تدخل الموضع كله ولا تدخل الفرق، فالفرق وحده هو ما يحمل قانون هوك.","Explain why the extension is always measured from the zero reading of the same configuration, never from the absolute pointer position: the natural length of the spring, its own weight and the position of the ruler's zero are constants that enter the whole position but not the difference, so the difference alone carries Hooke's law.")+"</li>"
    +"<li>"+L70("تشرح خطية التجربة: x مقابل F خط مستقيم مارّ بالأصل ميله مجموع (F في x) على مجموع F²، وهذا الميل هو 1/k بوحدة mm/N، فثابت الزنبرك k يساوي 1000 على الميل، ولا يخرج k من أي قراءة مفردة بل من خط صفوفك كله.","Explain the linearity of the experiment: x against F is a straight line through the origin whose slope, the sum of (F times x) over the sum of F squared, is 1/k in mm/N, so the spring constant k = 1000 / slope, and k never comes from any single reading but from the line of all your rows.")+"</li>"
    +"<li>"+L70("تشغّل المنصة بترتيبها وتحترم بواباتها وتتحقق من قانون التجميع بنفسك: صفر قبل أي حمل في كل تشكيلة، وختم بعد الاستقرار الكامل فقط، ومجموعات مرتبة (الأول ثم الثاني ثم التوالي)، ثم فحص التوالي بمقلوبات ثابتَيك المستخرجين، فالتوالي يجمع المقلوبات والتوازي يجمع الثوابت.","Work the bench in its order, respect its gates, and verify the combination law yourself: a zero before any load in every configuration, stamping only after complete settling, the sets in their order (first spring, second spring, then series), then the series check with the reciprocals of your two extracted constants, for series adds the reciprocals while parallel adds the constants.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L70("مبدأ العمل","Principle of work")+"</h2><p>"
    +L70("حين يتدلى زنبرك حلزوني تحت حمل، تتوازن قوة استرجاعه المرنة مع وزن الحمل عند استطالة تتناسب مع القوة نفسها: F = kx، فكل صف تختتمه هو نقطة على خط واحد مارّ بالأصل. وموضع المؤشر المطلق يحمل مقادير ثابتة لا علاقة لها بالقياس، فلا يظهر القانون إلا في فروق المواضع عن صفر التشكيلة نفسها. وعلى التوالي يمر الحمل نفسه في الزنبركين فتتجمع استطالتاهما عند القوة نفسها، فيتجمع مقلوبا الثابتين، ولهذا يكون ثابت التوالي ألين من الزنبركين كليهما دائمًا: تنبؤ كمي تتحقق منه بثلاثة ميول ترسمها من قراءات مسطرتك أنت.",
    "When a helical spring hangs under a load, its elastic restoring force balances the weight of the load at an extension proportional to the force itself: F = kx, so every row you stamp is a point on one line through the origin. The absolute pointer position carries constant quantities unrelated to the measurement, so the law appears only in the differences of positions from the zero of the same configuration. In series the same load passes through both springs, so their extensions add at the same force, and the reciprocals of the constants add; that is why the series constant is always softer than either spring: a quantitative prediction you verify with three slopes drawn from the readings of your own ruler.")
    +'</p><div class="c70-formula" dir="ltr">F = kx &nbsp;&nbsp; , &nbsp;&nbsp; slope = &Sigma;(F&middot;x)/&Sigma;F<sup>2</sup> = 1/k &nbsp;&nbsp; , &nbsp;&nbsp; k = 1000/slope &nbsp;&nbsp; , &nbsp;&nbsp; 1/k<sub>s</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub></div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred70]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred70"));};});
  syncGate();
}
function hide70(){
  ["exp70Method","exp70Objectives","exp70Principle","exp70Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted70(curN70())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c70-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is70()){
    var ok=!!PRED70;
    btn.disabled=!ok;btn.classList.toggle("c70-locked",!ok);
    var note=document.getElementById("exp70LockNote");
    if(note)note.textContent=ok
      ?L70("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L70("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted70(curN70())){btn.disabled=false;btn.classList.remove("c70-locked");}
}
function flashPred(){
  var p=document.getElementById("exp70Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c70-flash");void p.offsetWidth;p.classList.add("c70-flash");
}
function choosePred(i){
  PRED70={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred70=PRED70;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred70=PRED70;}catch(e){}
  render70();
}
function exFromRows70(rows){
  try{
    if(window.ORB_LAB_70&&typeof window.ORB_LAB_70.extract==="function")return window.ORB_LAB_70.extract(rows);
  }catch(e){}
  return {ok:false,pairsCompleted:0};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp70Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[70]:null;}catch(e){}
  if(rep){try{rep.pred70={i:PRED70.i,correct:PRED70.correct,choiceAr:PRED70.choiceAr,choiceEn:PRED70.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred70=PRED70;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&Array.isArray(s.rows)&&s.rows.length){
      var ex=exFromRows70(s.rows);
      if(ex&&ex.ok){
        meas=L70("نتيجتك المقاسة في الجلسة دي: أكملت الزوج رقم "+(ex.pair+1)+" فجاء من ميول خطوطك k1 تساوي "+ex.k1.toFixed(2)+" N/m وk2 تساوي "+ex.k2.toFixed(2)+" N/m، وثابت التوالي المقاس من ميله "+ex.ks.toFixed(2)+" N/m مقابل تنبؤ "+ex.ksPred.toFixed(2)+" N/m محسوب من ثابتَيك بعلاقة المقلوبات، فانحرافه "+ex.devS.toFixed(2)+"٪ فقط.",
          "Your measured outcome in this session: you completed pair "+(ex.pair+1)+", and from the slopes of your lines k1 came out as "+ex.k1.toFixed(2)+" N/m and k2 as "+ex.k2.toFixed(2)+" N/m, and the series constant measured from its slope is "+ex.ks.toFixed(2)+" N/m against a prediction of "+ex.ksPred.toFixed(2)+" N/m computed from your two constants by the reciprocal relation, deviating by only "+ex.devS.toFixed(2)+"%.");
      }
    }
  }catch(e){}
  var verdict=PRED70.correct
    ?L70("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. المقلوبات تتجمع على التوالي: 1/k تساوي 1/30 زائد 1/60 فتساوي 0.05، فيخرج ثابت التوالي 20 N/m، ألين من الزنبركين كليهما كما يجب للتوالي دائمًا، وهو الحساب نفسه الذي بنت به المنصة تنبؤ فحص التوالي من ثابتَيك المستخرجين.",
      "Verdict on your prediction: it agrees with the law of the bench. The reciprocals add in series: 1/k = 1/30 + 1/60 = 0.05, so the series constant comes out as 20 N/m, softer than either spring, as a series combination always is, and it is the same computation by which the bench built the prediction of its series check from your two extracted constants.")
    :PRED70.i===1
    ?L70("والحكم على توقعك: جمعت الثابتين جمعًا مباشرًا (30 زائد 60 يساوي 90)، وهذا قانون التوازي لا التوالي. على التوالي يمر الحمل نفسه في الزنبركين فتتجمع استطالتاهما، ومن تجمع الاستطالات عند القوة نفسها يخرج تجمع المقلوبات: 1/k تساوي 1/30 زائد 1/60 فتساوي 0.05، فيخرج ثابت التوالي 20 N/m. تذكّر: التوالي يجمع المقلوبات، والتوازي يجمع الثوابت.",
      "Verdict on your prediction: you added the constants directly (30 + 60 = 90), which is the parallel rule, not the series rule. In series the same load passes through both springs, so their extensions add, and from extensions adding at the same force comes the adding of the reciprocals: 1/k = 1/30 + 1/60 = 0.05, so the series constant comes out as 20 N/m. Remember: series adds the reciprocals; parallel adds the constants.")
    :L70("والحكم على توقعك: أخذت المتوسط الحسابي للثابتين (45)، ولا قانون تجميع يوسّط الثوابت. على التوالي تتجمع الاستطالتان عند الحمل نفسه، فيتجمع مقلوبا الثابتين: 1/k تساوي 1/30 زائد 1/60 فتساوي 0.05، فيخرج ثابت التوالي 20 N/m، وهو ألين حتى من ألين الزنبركين نفسه (30)، فأي قيمة فوق ألين الثابتين مستحيلة على التوالي.",
      "Verdict on your prediction: you took the arithmetic mean of the constants (45), and no combination law averages the constants. In series the two extensions add at the same load, so the reciprocals of the constants add: 1/k = 1/30 + 1/60 = 0.05, so the series constant comes out as 20 N/m, softer even than the softer spring itself (30); any value above the softer constant is impossible in series.");
  var div=document.createElement("div");
  div.className="c70-result";div.id="exp70Result";
  div.innerHTML="<b>"+L70("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED70.choiceEn:PRED70.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L70("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn70=btn.onclick;
    btn.onclick=function(){
      if(is70()&&!PRED70){flashPred();return;}
      var r=prevBtn70.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED70)LAB_SESSION.pred70=PRED70;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter70=enterLab;
    enterLab=function(){
      if(is70()&&!PRED70){try{render70();}catch(e){}flashPred();return;}
      return prevEnter70.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen70=openExp;
    openExp=function(n){
      var r=prevOpen70.apply(this,arguments);
      try{if(+n===70)render70();else hide70();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang70=applyLang;
    applyLang=function(l){
      var r=prevLang70.apply(this,arguments);
      try{if(is70())render70();else hide70();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp70=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp70.apply(this,arguments);
      try{if(exp&&exp.n===70&&PRED70)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is70())render70();}catch(e){}
})();
