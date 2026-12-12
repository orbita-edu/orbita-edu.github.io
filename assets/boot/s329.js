
"use strict";
/* =====================================================================
   Exp 61 ONLY (Lab System V2, thirtieth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED61=null;
var PRED_Q={
  ar:"على هذه المنصة رُكّبت عينة مجهولة قيمتها 447 Ω (وهي قيمة يوزّعها مولّد المنصة نفسه)، وذراعا النسبة R1 = 1000 Ω وR2 = 500 Ω، والطاقة تعمل ومفتاح التلامس مغلق. عند الاتزان، كم تقرأ عجلات صندوق المقاومات العشري R3؟",
  en:"On this bench an unknown sample of 447 Ω is fitted (a value the bench's own generator deals), the ratio arms are R1 = 1000 Ω and R2 = 500 Ω, the power is on and the tap key is closed. At balance, what do the dials of the decade resistance box read as R3?"};
var PRED_OPTS=[
  {ar:"يقرأ الصندوق 894 Ω",en:"The box reads 894 Ω"},
  {ar:"يقرأ الصندوق 447 Ω",en:"The box reads 447 Ω"},
  {ar:"يقرأ الصندوق 224 Ω",en:"The box reads 224 Ω"}];
function L61(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is61(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===61&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[61]));}catch(e){return false;}}
function isConverted61(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN61(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c61-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c61-opt'+(PRED61&&PRED61.i===i?" sel":"")+'" data-pred61="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L61("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L61("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c61-locknote" id="exp61LockNote"></p>';
}
function render61(){
  if(!is61()){hide61();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp61Method"),obj=mkCard("exp61Objectives"),princ=mkCard("exp61Principle"),pred=mkCard("exp61Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L61("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L61("لاحظ أجهزة المنصة: مصدر تيار مستمر 6 V بمفتاح تشغيل على واجهته، ولوحة قنطرة فيها مفتاح التلامس الذي يصل فرع الكاشف، وبكرتا ذراعَي نسبة بثلاث قيم جاهزة (200 و500 و1000 Ω)، وصندوق مقاومات عشري R3 بأربع عجلات دوّارة (×1000 و×100 و×10 و×1) أصغر خطوة فيه 1 Ω، وجلفانومتر ذو صفر مركزي تدريجه ±30 قسمًا بمفتاح مدى ×1 و×10، وصينية عليها ثلاث عينات مقاومة مجهولة.","Note the apparatus of the bench: a 6 V DC supply with a power rocker on its front panel; a bridge board carrying the tap key that connects the detector branch; two ratio-arm knobs with three ready values (200, 500 and 1000 Ω); a decade resistance box R3 with four rotary dials (×1000, ×100, ×10, ×1) whose smallest step is 1 Ω; a centre-zero galvanometer whose scale is ±30 divisions with a range switch of ×1 and ×10; and a tray with three unknown resistor samples.")+"</li>"
    +"<li>"+L61("ركّب عينة بضغطها على الصينية، وأدر بكرتي ذراعَي النسبة R1 وR2 إلى نسبة تختارها (والضغطة الواحدة على البكرة تنقلها للقيمة التالية، والسحب الدائري يديرها)، وشغّل الطاقة من مفتاح المصدر، ثم اضغط مفتاح التلامس على لوحة القنطرة لإغلاقه: الإبرة لا تتحرك إلا والمفتاح مغلق والطاقة تعمل، فهو مفتاح القراءة نفسه.","Fit a sample by tapping it on the tray, turn the two ratio-arm knobs R1 and R2 to a ratio you choose (a single tap on a knob moves it to the next value, and a circular drag turns it), switch the power on at the supply's rocker, then press the tap key on the bridge board to close it: the needle only moves while the key is closed and the power is on, for it is the reading key itself.")+"</li>"
    +"<li>"+L61("وازِن بيدك: اسحب عجلات الصندوق دائريًا من الأكبر (×1000) إلى الأصغر (×1) مقتربًا من الصفر خطوة خطوة (والضغطة الواحدة على العجلة ترفع رقم نافذتها واحدًا)، وراقب جهة انحراف الإبرة وحجمه دليلك، وبدّل مدى الجلفانومتر (×1 و×10) إن خرجت الإبرة عن التدريج أو بالكاد تحركت. وعند عجلة الآحاد جرّب خطوة واحدة في كل اتجاه: الاتزان هو الموضع الذي يكبر عنده الانحراف في الاتجاهين معًا.","Balance by hand: drag the box dials in a circle from the largest (×1000) down to the smallest (×1), approaching zero step by step (a single tap on a dial raises its window digit by one), watching the direction and size of the needle deflection as your guide, and switch the galvanometer range (×1 and ×10) if the needle leaves the scale or barely moves. At the units dial, try one step in each direction: balance is the position where the deflection grows in both directions.")+"</li>"
    +"<li>"+L61("عند الاتزان اقرأ أرقام نوافذ العجلات الأربع بمنازلها (هي R3) واضغط زر «تسجيل الاتزان»: يحفظ الصف قيم R1 وR2 وR3 كما ضبطتها بالبكرات والعجلات. ثم أدر البكرتين إلى نسبة مختلفة ووازِن من جديد، حتى تجمع ثلاثة صفوف على الأقل عند ثلاث نسب مختلفة للعينة نفسها.","At balance, read the four dial window digits with their decades (they are R3) and press the «Record the balance» button: the row stores R1, R2 and R3 as you set them with the knobs and dials. Then turn the two knobs to a different ratio and balance again, until you have at least three rows at three different ratios for the same sample.")+"</li>"
    +"<li>"+L61("افتح لوحة الرسم والاستخراج: تُرسم R3 مقابل النسبة R1/R2 من صفوفك، ويُحسب ميل الخط المار بالأصل أمامك بخطواته الصريحة من أرقامك، وهو مقاومتك المستخرجة Rx، وتُقارن بقيمة العينة الحقيقية التي تُكشف عند الاستخراج ونسبة خطئك، ثم اضغط زر الإنهاء. إكمال أي عينة واحدة من الثلاث يكفي لتحقيق الهدف، وصفوف كل عينة ورسمها واستخراجها محفوظة عند التبديل بينها من الصينية.","Open the graph and extraction panel: R3 is plotted against the ratio R1/R2 from your rows, and the slope of the line through the origin is computed in front of you with its explicit steps from your numbers; it is your extracted resistance Rx, compared with the true value of the sample, revealed at extraction, and your percentage error; then press the finish button. Completing any one of the three samples is enough to satisfy the goal, and each sample's rows, graph and extraction are preserved when you switch between them from the tray.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L61("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L61("تقيس مقاومة بطريقة الصفر: لا تقرأ Rx من تدريج عدّاد، بل توازنها ضد مقاومة معيارية ونسبة معلومتين حتى ينعدم تيار الكاشف، فدقة نتيجتك موروثة من دقة المعيارية والنسبة لا من معايرة أي تدريج. وجهد البطارية لا يدخل قيمة Rx أصلًا، بل يحدد حساسية كشف الاتزان فقط.","Measure a resistance by the null method: you do not read Rx off a meter scale, you balance it against a known standard resistance and a known ratio until the detector current vanishes, so the accuracy of your result is inherited from the standard and the ratio, not from the calibration of any scale. The battery voltage does not enter the value of Rx at all; it only sets the sensitivity of detecting the balance.")+"</li>"
    +"<li>"+L61("تحوّل الموازنات المتكررة إلى خط واحد: R3 اللازمة للاتزان تتناسب مع النسبة R1/R2، فنقاطك عند النسب المختلفة ترقد على خط مستقيم يمر بالأصل ميله Rx نفسه. وجدولك يعرض لكل صف قيمة R2×R3/R1 منه وحده، فترى اتساق موازناتك صفًا صفًا قبل أن يجمعها الميل.","Turn repeated balances into one line: the R3 needed for balance is proportional to the ratio R1/R2, so your points at the different ratios lie on a straight line through the origin whose slope is Rx itself. Your table shows, for each row, the value R2×R3/R1 from that row alone, so you see the consistency of your balances row by row before the slope gathers them.")+"</li>"
    +"<li>"+L61("تصطاد الصفر الحقيقي لا أول انحراف صغير: التسجيل لا يُقبل إلا عند أصغر انحراف موضعي للإبرة بدقة خطوة الصندوق الأخيرة (1 Ω)، فتجرّب الخطوة المجاورة في الاتجاهين قبل أن تسجل. وتوزيع الموازنات على نسب مختلفة يوزّع أثر تلك الخطوة الأخيرة فلا تحكم النتيجة وحدها، ولهذا يقع ميل المتعلم الدقيق داخل حد دقة المنصة من قيمة العينة.","Hunt the true null, not the first small deflection: recording is accepted only at the needle's local smallest deflection at the granularity of the box's last step (1 Ω), so you try the neighbouring step in both directions before you record. Spreading the balances over different ratios spreads the effect of that last step so it does not rule the result alone, which is why a careful learner's slope lands inside the bench's accuracy bound from the sample's value.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L61("مبدأ العمل","Principle of work")+"</h2><p>"
    +L61("أربع مقاومات على شكل معيّن: ذراعا النسبة R1 وR2 على جانب، والمقاومة المعيارية R3 والمجهولة Rx على الجانب الآخر، والبطارية على قطر والجلفانومتر ذو الصفر المركزي على القطر الآخر. ما دامت نسبتا الجانبين مختلفتين اختلف جهدا عقدتي الجلفانومتر فسار فيه تيار وانحرفت إبرته إلى جهة الاختلال وحجمه. وحين تتساوى النسبتان يتساوى الجهدان فينعدم تيار الكاشف وتستقر الإبرة عند أصغر انحراف لها: هذا هو الاتزان، وشرطه R1 × Rx يساوي R2 × R3، فتخرج المجهولة حاصل ضرب النسبة في المعيارية.",
    "Four resistors in a diamond: the ratio arms R1 and R2 on one side, the standard resistance R3 and the unknown Rx on the other, the battery across one diagonal and the centre-zero galvanometer across the other. As long as the ratios of the two sides differ, the potentials of the two galvanometer nodes differ, a current flows through it and its needle deflects toward the side and size of the imbalance. When the two ratios become equal, the potentials become equal, the detector current vanishes and the needle rests at its smallest deflection: this is balance, and its condition is R1 × Rx equals R2 × R3, so the unknown comes out as the product of the ratio and the standard.")
    +'</p><div class="c61-formula" dir="ltr">Rx = R2 · R3 / R1 · at balance R3 = Rx · (R1 / R2)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred61]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred61"));};});
  syncGate();
}
function hide61(){
  ["exp61Method","exp61Objectives","exp61Principle","exp61Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted61(curN61())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c61-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is61()){
    var ok=!!PRED61;
    btn.disabled=!ok;btn.classList.toggle("c61-locked",!ok);
    var note=document.getElementById("exp61LockNote");
    if(note)note.textContent=ok
      ?L61("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L61("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted61(curN61())){btn.disabled=false;btn.classList.remove("c61-locked");}
}
function flashPred(){
  var p=document.getElementById("exp61Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c61-flash");void p.offsetWidth;p.classList.add("c61-flash");
}
function choosePred(i){
  PRED61={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred61=PRED61;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred61=PRED61;}catch(e){}
  render61();
}
function exFromBench61(b){
  try{
    if(window.ORB_LAB_61&&typeof window.ORB_LAB_61.extract==="function")return window.ORB_LAB_61.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp61Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[61]:null;}catch(e){}
  if(rep){try{rep.pred61={i:PRED61.i,correct:PRED61.correct,choiceAr:PRED61.choiceAr,choiceEn:PRED61.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred61=PRED61;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench61(s.bench);
      var done=(ex&&ex.doneSample)?ex.doneSample:null;
      if(done&&done.res){
        meas=L61("نتيجتك المقاسة في الجلسة دي: ميل خط موازنتك من صفوفك على العينة "+(done.ix+1)+" جاء Rx تساوي "+done.res.slope.toFixed(1)+" Ω، وهو مستخرج من موازناتك أنت عند النسب التي اخترتها، لا من أي قيمة جاهزة.",
          "Your measured outcome in this session: the slope of your balance line from your rows on sample "+(done.ix+1)+" came out as Rx = "+done.res.slope.toFixed(1)+" Ω, extracted from your own balances at the ratios you chose, not from any ready value.");
      }
    }
  }catch(e){}
  var verdict=PRED61.correct
    ?L61("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. عند الاتزان R3 تساوي Rx في النسبة R1/R2: ‏447 × (1000/500) = 894 Ω بالضبط، وعندها ينعدم تيار الكاشف تمامًا، فهي الموازنة التي يقبلها مسار تسجيل المنصة بعينها عند خطوة الصندوق 1 Ω.",
      "Verdict on your prediction: it agrees with the law of the bench. At balance R3 equals Rx times the ratio R1/R2: 447 × (1000/500) = 894 Ω exactly, and there the detector current is exactly zero, so it is the very balance the bench's record path accepts at the box's 1 Ω step.")
    :PRED61.i===1
    ?L61("والحكم على توقعك: 447 Ω هي قيمة المجهولة نفسها، وهي قراءة الصندوق عند النسبة 1:1 فقط. عند نسبة R1/R2 تساوي 2 تحتاج المعيارية أن تتضاعف لتعادل المجهولة: R3 تساوي 447 × 2 = 894 Ω، فالإبرة عند 447 Ω منحرفة بعيدًا عن أصغر انحراف لها ولا اتزان هناك.",
      "Verdict on your prediction: 447 Ω is the value of the unknown itself, and it is the box reading only at the 1:1 ratio. At a ratio R1/R2 of 2 the standard must double to match the unknown: R3 equals 447 × 2 = 894 Ω, so at 447 Ω the needle stands far from its smallest deflection and there is no balance there.")
    :L61("والحكم على توقعك: 224 Ω تأتي من قلب النسبة: 447 × (R2/R1) = 447 × 0.5 = 223.5 Ω، وأقرب قراءة صندوق لها 224 Ω. لكن النسبة في قانون الاتزان هي R1/R2 كما ضبطتها بالبكرات، فالصحيح 447 × 2 = 894 Ω، وعند 224 Ω تيار الكاشف كبير والإبرة منحرفة بقوة، فلا موازنة هناك أصلًا.",
      "Verdict on your prediction: 224 Ω comes from inverting the ratio: 447 × (R2/R1) = 447 × 0.5 = 223.5 Ω, whose nearest box reading is 224 Ω. But the ratio in the balance law is R1/R2 as you set it with the knobs, so the correct value is 447 × 2 = 894 Ω, and at 224 Ω the detector current is large and the needle is strongly deflected, so there is no balance there at all.");
  var div=document.createElement("div");
  div.className="c61-result";div.id="exp61Result";
  div.innerHTML="<b>"+L61("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED61.choiceEn:PRED61.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L61("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn61=btn.onclick;
    btn.onclick=function(){
      if(is61()&&!PRED61){flashPred();return;}
      var r=prevBtn61.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED61)LAB_SESSION.pred61=PRED61;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter61=enterLab;
    enterLab=function(){
      if(is61()&&!PRED61){try{render61();}catch(e){}flashPred();return;}
      return prevEnter61.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen61=openExp;
    openExp=function(n){
      var r=prevOpen61.apply(this,arguments);
      try{if(+n===61)render61();else hide61();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang61=applyLang;
    applyLang=function(l){
      var r=prevLang61.apply(this,arguments);
      try{if(is61())render61();else hide61();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp61=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp61.apply(this,arguments);
      try{if(exp&&exp.n===61&&PRED61)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is61())render61();}catch(e){}
})();
