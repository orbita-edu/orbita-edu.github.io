
"use strict";
/* =====================================================================
   Exp 77 ONLY (Lab System V2, thirty-second conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED77=null;
var PRED_Q={
  ar:"على هذه المنصة قستَ محلول KCl تركيزه 0.005 M فكانت توصيليته المولية Λm تساوي 143.8 S·cm²/mol عند 25 °C. حضّرتَ بعدها المحلول الأصلي نفسه بتركيز 0.100 M، أي عشرين ضعف التركيز، وقستَه بالخلية نفسها وعند الحرارة نفسها. كم تتوقع أن تكون توصيليته المولية؟",
  en:"On this bench you measured a KCl solution of concentration 0.005 M and its molar conductivity Lambda m was 143.8 S cm squared per mol at 25 °C. You then prepared the stock itself at 0.100 M, twenty times the concentration, and measured it with the same cell at the same temperature. What do you expect its molar conductivity to be?"};
var PRED_OPTS=[
  {ar:"نحو 123 S·cm²/mol، أقل من قيمة المحلول الخفيف",en:"About 123 S cm squared per mol, less than the dilute value"},
  {ar:"نحو 144 S·cm²/mol، تقريبًا كما هي",en:"About 144 S cm squared per mol, about unchanged"},
  {ar:"نحو 165 S·cm²/mol، أكبر لأن الأيونات أكثر",en:"About 165 S cm squared per mol, larger because the ions are more numerous"}];
function L77(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is77(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===77&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[77]));}catch(e){return false;}}
function isConverted77(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN77(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c77-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c77-opt'+(PRED77&&PRED77.i===i?" sel":"")+'" data-pred77="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L77("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L77("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c77-locknote" id="exp77LockNote"></p>';
}
function render77(){
  if(!is77()){hide77();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp77Method"),obj=mkCard("exp77Objectives"),princ=mkCard("exp77Principle"),pred=mkCard("exp77Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L77("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L77("لاحظ أجهزة المنصة: صينية عليها ثلاث خلايا توصيلية (أ، ب، ج) لكل منها ثابتها الحقيقي المختلف، ومقياس مقاومة رقمي أصغر تدريج فيه 0.1 Ω تحت 200 Ω و1 Ω فوقها، وترمومتر رقمي أصغر تدريج فيه 0.1 °C مجسه في الكأس، وكأس محلول، وخلية على حامل تنزل إلى الكأس باللمس، وزجاجة ماء مقطر للشطف، وأوعية تحضير بالتخفيف من محلول أصلي 0.100 M.","Note the apparatus of the bench: a tray with three conductivity cells (A, B, C), each with its own different true constant; a digital resistance meter whose least count is 0.1 ohm below 200 ohm and 1 ohm above it; a digital thermometer whose least count is 0.1 °C with its probe in the beaker; a solution beaker; a cell on a stand that lowers into the beaker by touch; a distilled water rinse bottle; and dilution preparation vessels from a 0.100 M stock.")+"</li>"
    +"<li>"+L77("المس خلية في الصينية لتركيبها، ثم المس الخلية المركبة فتنزل إلى كأس المحلول القياسي 0.01 M الذي توصيليته المعلنة 0.1413 S/m عند 25 °C. اقرأ مقاومته على مقياس المقاومة وحرارته على الترمومتر، ثم اضغط «تسجيل القراءة» فيُحسب ثابت الخلية من قراءتيك ويُعرض مع فرقه عن الاسمي المطبوع 1.00 cm⁻¹.","Touch a cell on the tray to fit it, then touch the fitted cell and it lowers into the beaker of the 0.01 M standard whose stated conductivity is 0.1413 S/m at 25 °C. Read its resistance on the resistance meter and its temperature on the thermometer, then press Record reading and the cell constant is computed from your two readings and shown with its difference from the printed nominal 1.00 per cm.")+"</li>"
    +"<li>"+L77("حضّر محلولًا بلمس وعاء تحضيره في المشهد: زجاجة المحلول الأصلي 0.100 M بلا تخفيف، أو أحد الدوارق الحجمية فيُؤخذ 50 أو 20 أو 10 أو 5 mL من الأصلي ويُكمل بالماء المقطر إلى 100 mL، فيكون التركيز 0.050 أو 0.020 أو 0.010 أو 0.005 M.","Prepare a solution by touching its preparation vessel in the scene: the stock bottle, 0.100 M undiluted, or one of the volumetric flasks, so 50, 20, 10 or 5 mL of the stock is made up with distilled water to 100 mL, giving a concentration of 0.050, 0.020, 0.010 or 0.005 M.")+"</li>"
    +"<li>"+L77("المس زجاجة الماء المقطر لشطف الخلية قبل نزولها إلى أي محلول يختلف تركيزه عن السابق، ثم المس الخلية فتنزل إلى الكأس، واقرأ المقاومة والحرارة على الشاشتين واضغط «تسجيل القراءة» فيُلتقط المعروض كما هو وتُحسب التوصيلية النوعية والمولية وحالة القياس محسوبًا أو مستبعدًا وسبب استبعاده.","Touch the distilled water bottle to rinse the cell before it goes down into any solution whose concentration differs from the previous one, then touch the cell and it lowers into the beaker; read the resistance and temperature on the two displays and press Record reading, and what is displayed is captured exactly as it stands, and the specific and molar conductivities and the status of the run, counted or excluded and the cause of its exclusion, are computed.")+"</li>"
    +"<li>"+L77("كرر التحضير والشطف والنزول حتى تحصل على 4 قياسات محسوبة على الأقل بأربعة تركيزات مختلفة على الخلية نفسها. ثم افتح لوحة الرسم والاستخراج: تُرسم التوصيلية المولية ضد الجذر التربيعي للتركيز من قياساتك، ويُحسب ميل خط كولراوش ومقطعه عند الجذر صفر وهو Λ° أمامك من أرقامك، ويُقارن بالمقبول 149.9 S·cm²/mol مع نسبة خطئك، ثم اضغط زر الإنهاء.","Repeat the preparation, the rinse and the descent until you have at least 4 counted runs at four different concentrations on the one cell. Then open the graph and extraction panel: the molar conductivity is plotted against the square root of the concentration from your runs, and the slope of the Kohlrausch line and its intercept at root zero, which is Lambda degree, are computed in front of you from your numbers, compared with the accepted 149.9 S cm squared per mol with your percentage error; then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L77("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L77("تستخرج قيمة لا تُقاس مباشرة أبدًا بالاستكمال الخطي: Λ° هي حد التوصيلية المولية عند تخفيف لانهائي لا يوجد عمليًا، لكن خط كولراوش من قياساتك عند تركيزات قابلة للقياس يمتد إلى الجذر صفر فيقطع المحور عندها، وهي أعلى من كل قيمة قستها فعلًا.","Extract a value that is never measured directly, by linear extrapolation: Lambda degree is the limit of the molar conductivity at an infinite dilution that does not exist in practice, but the Kohlrausch line from your runs at measurable concentrations extends to root zero and cuts the axis there, higher than every value you actually measured.")+"</li>"
    +"<li>"+L77("تفرّق بين التوصيلية النوعية والمولية وبين الثابت الاسمي والمقاس: κ تكبر مع التركيز لأن حاملي الشحنة أكثر، أما نصيب المول الواحد Λm فينقص لأن كل أيون يعيقه جيرانه أكثر، وثابت الخلية لا يُعرف من الرقم المطبوع عليها بل من معايرتك بمحلول قياسي.","Distinguish the specific from the molar conductivity, and the nominal constant from the measured one: kappa grows with the concentration because the charge carriers are more numerous, while the share of one mole, Lambda m, falls because every ion is hindered more by its neighbours, and the cell constant is known not from the number printed on the cell but from your calibration against a standard.")+"</li>"
    +"<li>"+L77("تربط الشطف والحرارة بصدق القياس: غشاء محلول سابق على اللوحين يلوث القياس التالي فيُستبعد ويسمّي الاستخراج سببه وعلاجه، والتوصيلية تتغير بنحو 2 بالمئة لكل درجة، فقراءة الترمومتر وتصحيحها إلى 25 °C جزء من القياس نفسه.","Tie rinsing and temperature to the honesty of the measurement: a film of a previous solution on the plates contaminates the next run, so it is excluded and the extraction names its cause and its remedy, and the conductivity changes by about 2 percent per degree, so the thermometer reading and its correction to 25 °C are part of the measurement itself.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L77("مبدأ العمل","Principle of work")+"</h2><p>"
    +L77("المحاليل الإلكتروليتية توصل التيار بأيوناتها: حين يوضع جهد متردد صغير بين لوحي خلية التوصيلية تتحرك الأيونات الموجبة إلى اللوح السالب والسالبة إلى اللوح الموجب، ومقاومة المحلول بين اللوحين هي ما يقيسه مقياس المقاومة. والتوصيلية النوعية κ تساوي ثابت الخلية K على المقاومة، وثابت الخلية رقم هندسي يخص الخلية نفسها لا يُعرف بدقة إلا بالمعايرة بمحلول قياسي معلوم التوصيلية. أما التوصيلية المولية Λm فهي نصيب المول الواحد، وتساوي 1000κ على التركيز، وهي تنقص خطيًا مع الجذر التربيعي للتركيز للإلكتروليت القوي (قانون كولراوش) لأن التجاذب بين الأيونات الذي يعيق حركتها يتناسب مع جذر التركيز، فمقطع الخط عند التركيز صفر هو Λ° حيث تتحرك الأيونات مستقلة تمامًا.",
    "Electrolytic solutions conduct current with their ions: when a small alternating voltage is placed between the two plates of the conductivity cell, the positive ions move to the negative plate and the negative ions to the positive plate, and the resistance of the solution between the plates is what the resistance meter measures. The specific conductivity kappa equals the cell constant K over the resistance, and the cell constant is a geometrical number belonging to the cell itself that is only known accurately by calibration against a standard solution of known conductivity. The molar conductivity Lambda m is the share of one mole, equal to 1000 kappa over the concentration, and for a strong electrolyte it decreases linearly with the square root of the concentration (the Kohlrausch law), because the interionic attraction that hinders the motion is proportional to the root of the concentration, so the intercept of the line at zero concentration is Lambda degree, where the ions move completely independently.")
    +'</p><div class="c77-formula" dir="ltr">κ = K / R · Λm = 1000κ / c · Λm = Λ° − k√c · Λ° = 149.9 S·cm²/mol</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred77]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred77"));};});
  syncGate();
}
function hide77(){
  ["exp77Method","exp77Objectives","exp77Principle","exp77Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted77(curN77())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c77-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is77()){
    var ok=!!PRED77;
    btn.disabled=!ok;btn.classList.toggle("c77-locked",!ok);
    var note=document.getElementById("exp77LockNote");
    if(note)note.textContent=ok
      ?L77("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L77("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted77(curN77())){btn.disabled=false;btn.classList.remove("c77-locked");}
}
function flashPred(){
  var p=document.getElementById("exp77Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c77-flash");void p.offsetWidth;p.classList.add("c77-flash");
}
function choosePred(i){
  PRED77={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred77=PRED77;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred77=PRED77;}catch(e){}
  render77();
}
function exFromBench77(b){
  try{
    if(window.ORB_LAB_77&&typeof window.ORB_LAB_77.extract==="function")return window.ORB_LAB_77.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp77Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[77]:null;}catch(e){}
  if(rep){try{rep.pred77={i:PRED77.i,correct:PRED77.correct,choiceAr:PRED77.choiceAr,choiceEn:PRED77.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred77=PRED77;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench77(s.bench);
      if(ex&&ex.ok){
        meas=L77("نتيجتك المقاسة في الجلسة دي: مقطع خط كولراوش من قياساتك المحسوبة على الخلية "+"ABC"[ex.cell]+" جاء Λ° تساوي "+ex.L0.toFixed(1)+" S·cm²/mol، وهو مستخرج من معايرتك وقراءاتك أنت في كل قياس، لا من أي قيمة جاهزة.",
          "Your measured outcome in this session: the intercept of the Kohlrausch line from your counted runs on cell "+"ABC"[ex.cell]+" came out as Lambda degree = "+ex.L0.toFixed(1)+" S cm squared per mol, extracted from your own calibration and readings in every run, not from any ready value.");
      }
    }
  }catch(e){}
  var verdict=PRED77.correct
    ?L77("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. التوصيلية المولية تنقص مع جذر التركيز بخط كولراوش: عند 0.005 M هي 149.9 ناقص 86 في 0.071 تساوي 143.8، وعند 0.100 M هي 149.9 ناقص 86 في 0.316 تساوي 122.7، أي نحو 123. الأيونات أكثر فعلًا فالتوصيلية النوعية أكبر، لكن نصيب المول الواحد أصغر لأن كل أيون يعيقه جيرانه أكثر.",
      "Verdict on your prediction: it agrees with the law of the bench. The molar conductivity falls with the root of the concentration along the Kohlrausch line: at 0.005 M it is 149.9 minus 86 times 0.071, equal to 143.8, and at 0.100 M it is 149.9 minus 86 times 0.316, equal to 122.7, about 123. The ions are indeed more numerous, so the specific conductivity is larger, but the share of one mole is smaller because every ion is hindered more by its neighbours.")
    :PRED77.i===1
    ?L77("والحكم على توقعك: بقاء القيمة نحو 144 يعني اعتبار التوصيلية المولية ثابتًا للمحلول لا يتغير بالتركيز، وهي ليست كذلك: Λm تنقص خطيًا مع الجذر التربيعي للتركيز لأن التجاذب بين الأيونات يعيق حركتها أكثر كلما زاد التركيز، فمن 143.8 عند 0.005 M تنزل إلى 122.7 عند 0.100 M، أي نحو 123، ولا تبلغ حدها 149.9 إلا عند التخفيف اللانهائي.",
      "Verdict on your prediction: keeping the value at about 144 treats the molar conductivity as a constant of the solution that does not change with concentration, and it is not: Lambda m decreases linearly with the square root of the concentration because the interionic attraction hinders the motion more as the concentration rises, so from 143.8 at 0.005 M it falls to 122.7 at 0.100 M, about 123, and reaches its limit 149.9 only at infinite dilution.")
    :L77("والحكم على توقعك: نحو 165 تأتي من قلب إشارة ميل كولراوش، أي الخلط بين التوصيلية المولية والنوعية. النوعية κ تكبر فعلًا مع التركيز لأن حاملي الشحنة أكثر، لكن المولية Λm هي نصيب المول الواحد، وكل أيون في المحلول الأقوى يعيقه جذب جيرانه المخالفين أكثر فتقل سرعته، فتنقص Λm من 143.8 عند 0.005 M إلى 122.7 عند 0.100 M، أي نحو 123 لا نحو 165.",
      "Verdict on your prediction: about 165 comes from flipping the sign of the Kohlrausch slope, that is, confusing the molar conductivity with the specific conductivity. The specific kappa does grow with the concentration because the charge carriers are more numerous, but the molar Lambda m is the share of one mole, and every ion in the stronger solution is hindered more by the attraction of its opposite neighbours, so its speed falls, and Lambda m decreases from 143.8 at 0.005 M to 122.7 at 0.100 M, about 123, not about 165.");
  var div=document.createElement("div");
  div.className="c77-result";div.id="exp77Result";
  div.innerHTML="<b>"+L77("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED77.choiceEn:PRED77.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L77("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn77=btn.onclick;
    btn.onclick=function(){
      if(is77()&&!PRED77){flashPred();return;}
      var r=prevBtn77.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED77)LAB_SESSION.pred77=PRED77;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter77=enterLab;
    enterLab=function(){
      if(is77()&&!PRED77){try{render77();}catch(e){}flashPred();return;}
      return prevEnter77.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen77=openExp;
    openExp=function(n){
      var r=prevOpen77.apply(this,arguments);
      try{if(+n===77)render77();else hide77();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang77=applyLang;
    applyLang=function(l){
      var r=prevLang77.apply(this,arguments);
      try{if(is77())render77();else hide77();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp77=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp77.apply(this,arguments);
      try{if(exp&&exp.n===77&&PRED77)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is77())render77();}catch(e){}
})();
