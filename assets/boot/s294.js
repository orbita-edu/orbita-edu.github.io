
"use strict";
/* =====================================================================
   Exp 16 ONLY (Lab System V2, twenty-third conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED16=null;
var PRED_Q={
  ar:"على هذه المنصة مكثف مشحون إلى جهد المصدر المعلن 12.0 V يُفرَّغ عبر مقاومة معلنة 10 kΩ، فثابت زمنه τ يساوي 40 ثانية من زمن التجربة (قيمتان داخل مجموعتي توليد المنصة نفسها: المقاومة من 10 و12 و15 kΩ، والثابت الزمني من 40 و48 و56 و64 ثانية). عند زمن التجربة t = 40 ثانية، أي بعد ثابت زمني واحد بالضبط من بدء التفريغ، ما القراءة التي يعرضها الفولتميتر الرقمي الموصل عبر المكثف؟",
  en:"On this bench a capacitor charged to the stated supply voltage of 12.0 V discharges through a stated resistor of 10 kΩ, so its time constant τ is 40 experiment seconds (both values inside the bench's own generator sets: the resistance from 10, 12 and 15 kΩ, and the time constant from 40, 48, 56 and 64 s). At experiment time t = 40 s, exactly one time constant after the discharge starts, what does the digital voltmeter wired across the capacitor show?"};
var PRED_OPTS=[
  {ar:"الفولتميتر يعرض 4.4 V تقريبًا",en:"The voltmeter shows about 4.4 V"},
  {ar:"الفولتميتر يعرض 6.0 V تقريبًا",en:"The voltmeter shows about 6.0 V"},
  {ar:"الفولتميتر يعرض 7.6 V تقريبًا",en:"The voltmeter shows about 7.6 V"}];
function L16(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is16(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===16&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[16]));}catch(e){return false;}}
function isConverted16(n){return n===11||n===12||n===16||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN16(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c16-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c16-opt'+(PRED16&&PRED16.i===i?" sel":"")+'" data-pred16="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L16("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L16("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c16-locknote" id="exp16LockNote"></p>';
}
function render16(){
  if(!is16()){hide16();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp16Method"),obj=mkCard("exp16Objectives"),princ=mkCard("exp16Principle"),pred=mkCard("exp16Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L16("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L16("لاحظ أجهزة المنصة: مصدر ثابت 12.0 V أسفل يسار المشهد، ولوحة التركيب تحمل ذراع التحويل (CHARGE وDISCHARGE) ومقاومة التفريغ المعلنة وعينة المكثف المركبة المرسوم عليها C = ؟، والفولتميتر الرقمي موصول عبر المكثف ويعرض جهده بدقة 0.1 V، وساعة الإيقاف أسفل المشهد تعرض زمن التجربة بمقياسه المعلن (كل ثانية حقيقية تساوي 5 ثوانٍ من زمن التجربة). المنصة تبدأ والذراع على الشحن والمكثف مشحون بالكامل: المس لوحة الذراع في المشهد لقلبها إلى وضع التفريغ.","Note the apparatus of the bench: a fixed 12.0 V supply at the bottom left of the scene, a mounting board carrying the changeover lever (CHARGE and DISCHARGE), the stated discharge resistor and the fitted capacitor sample marked C = ?, a digital voltmeter wired across the capacitor showing its voltage at 0.1 V resolution, and the stopwatch below the scene displaying experiment time on its stated scale (one real second equals 5 experiment seconds). The bench starts with the lever on CHARGE and the capacitor fully charged: tap the lever plate in the scene to flip it to DISCHARGE.")+"</li>"
    +"<li>"+L16("اضغط «بدء التفريغ»: يبدأ التفريغ وتعمل ساعة الإيقاف معًا، وراقب الجهد وهو يهبط على شاشة الفولتميتر، سريعًا في البداية ثم أبطأ فأبطأ.","Press Start the discharge: the discharge and the stopwatch start together, and watch the voltage fall on the voltmeter's display, fast at first and then slower and slower.")+"</li>"
    +"<li>"+L16("في لحظات تختارها اضغط «تسجيل الصف»: يلتقط الزر زمن الساعة والجهد المعروض على الفولتميتر معًا في صف واحد مع لوغاريتمه الطبيعي، فلا تكتب أي رقم بيدك. كثّف قراءاتك في بداية التفريغ حيث يتغير الجهد بسرعة، وانتبه لبوابات التسجيل: الذراع على التفريغ، وزمن كل صف بعد زمن سابقه، والجهد المعروض أعلى من 0.6 V.","At moments you choose, press Record row: the button captures the stopwatch time and the voltage shown on the voltmeter together in one row, with its natural logarithm, so you type no number by hand. Keep your readings dense at the start of the discharge, where the voltage changes fastest, and mind the recording gates: the lever on DISCHARGE, each row's time later than the previous row's, and the displayed voltage above 0.6 V.")+"</li>"
    +"<li>"+L16("واصل التسجيل وأنت تنزل بالجهد حتى تسجل 7 صفوف على الأقل، تبدأ من جهد 10 V فأعلى وتنزل حتى 3 V فأقل، فيفتح قسم الرسم والاستخراج. وانتبه: قلب الذراع إلى الشحن في منتصف تشغيل يبدأ دورة شحن جديدة ويصفر الساعة ويمسح صفوف ذلك التشغيل، فأكمل تفريغك قبل أن تشحن من جديد.","Keep recording as the voltage falls until you have at least 7 rows, starting from a voltage of 10 V or more and going down to 3 V or less, and the graph and extraction section opens. Note: flipping the lever to CHARGE in the middle of a run starts a new charge cycle, resets the stopwatch and clears that run's rows, so finish your discharge before you charge again.")+"</li>"
    +"<li>"+L16("افتح الرسم والاستخراج واقرأ نتيجتك من أرقامك: ميل خط أفضل مطابقة للوغاريتم الجهد ln V مقابل الزمن t يساوي سالب واحد على RC، فالثابت الزمني τ هو سالب مقلوب ميلك، وسعتك المستخرجة C هي τ مقسومًا على المقاومة المعلنة، وتُكشف السعة المقبولة للعينة هناك.","Open the graph and extraction and read your result from your numbers: the slope of the best fit line of ln V against time t equals minus one over RC, so the time constant τ is minus the reciprocal of your slope, and your extracted capacitance C is τ divided by the stated resistance, and the accepted capacitance of the sample is revealed there.")+"</li>"
    +"<li>"+L16("اضغط زر الإنهاء من لوحة الاستخراج بعد اكتمال عينة واحدة على الأقل. على الصينية أعلى يسار المشهد ثلاث عينات مكثف بسعات مخفية مختلفة، ولكل عينة صفوفها ورسمها واستخراجها المحفوظة على حدة، فجرّب الباقيتين إن شئت تدريبًا إضافيًا بنفس الأسلوب.","Press the finish button from the extraction panel once at least one sample is complete. On the tray at the top left of the scene sit three capacitor samples of different hidden capacitances, each keeping its own rows, graph and extraction separately, so try the other two if you wish, as extra practice in the same style.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L16("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L16("تشرح التفريغ الأسي من قياساتك: تيار التفريغ يتناسب مع الجهد نفسه، فكلما هبط الجهد صغُر التيار وتباطأ الهبوط، فيتبع الجهد V = V0 مضروبًا في e أس سالب t على τ: بعد ثابت زمني واحد يبقى نحو 37٪ من الجهد لا نصفه، وبعد ثابتين نحو 14٪، وبعد خمسة يعتبر المكثف فارغًا عمليًا.","Explain the exponential discharge from your measurements: the discharge current is proportional to the voltage itself, so as the voltage falls the current shrinks and the fall slows, and the voltage follows V = V0 times e to the power of minus t over τ: after one time constant about 37% of the voltage remains, not half of it, after two about 14%, and after five the capacitor counts as practically empty.")+"</li>"
    +"<li>"+L16("تشرح خطوة اللوغاريتم من رسمك: أخذ اللوغاريتم الطبيعي للجهد يحوّل المنحنى الأسي إلى خط مستقيم ميله سالب واحد على RC، فمن ميل خطك أنت يأتي الثابت الزمني τ، ولأن المقاومة معلنة وثابتة فقسمة τ عليها تعطي السعة C نفسها: قياس الزمن هنا هو قياس السعة.","Explain the logarithm step from your graph: taking the natural logarithm of the voltage turns the exponential curve into a straight line whose slope is minus one over RC, so from the slope of your own line comes the time constant τ, and because the resistance is stated and fixed, dividing τ by it gives the capacitance C itself: measuring the time here is measuring the capacitance.")+"</li>"
    +"<li>"+L16("تشغّل المنصة بترتيبها وتحترم بواباتها: الذراع على التفريغ قبل أي توقيت أو تسجيل لأن وضع الشحن يوصل المكثف بالمصدر وقلبها إليه في منتصف التشغيل يمسح صفوف التشغيل، وحد التسجيل الأدنى 0.6 V لأن خطوة عرض واحدة 0.1 V عند هذا الصغر تبتلع لوغاريتم الجهد، و7 صفوف تمتد من 10 V فأعلى إلى 3 V فأقل حتى يرتكز الميل على المنحنى كله لا على طرف واحد منه، وقراءات كثيفة في بداية التفريغ حيث يتغير الجهد أسرع، ولكل عينة بياناتها الخاصة فلا تختلط قياسات العينات.","Work the bench in its order and respect its gates: the lever on DISCHARGE before any timing or recording, because the CHARGE position connects the capacitor to the supply and flipping to it mid run clears the run's rows; the recording floor of 0.6 V, because at that small size a single 0.1 V display step swallows the logarithm of the voltage; 7 rows spanning from 10 V or more down to 3 V or less, so the slope rests on the whole curve and not on one end of it; dense readings at the start of the discharge, where the voltage changes fastest; and each sample keeps its own data, so the measurements of the samples never mix.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L16("مبدأ العمل","Principle of work")+"</h2><p>"
    +L16("حين يُوصَّل مكثف مشحون عبر مقاومة، يندفع تيار التفريغ عبرها بمقدار يتناسب مع جهد المكثف نفسه في كل لحظة، فتهبط الشحنة والجهد معًا بمعدل يتناسب مع قيمتهما الحالية: هذا هو الاضمحلال الأسي، وجهد المكثف يتبع V = V0 في e أس سالب t على RC، والثابت الزمني τ = RC هو الزمن الذي يهبط فيه الجهد إلى نحو 37٪ من قيمته الابتدائية. وبأخذ اللوغاريتم الطبيعي يصير المنحنى خطًا مستقيمًا: ln V يساوي ln V0 ناقص t على RC، فميله سالب واحد على RC. وفي هذه التجربة المقاومة معلنة وثابتة، فقياس الثابت الزمني من ميل خطك هو قياس للسعة نفسها بقسمته عليها، وكل استخراج المنصة مبني على صفوفك أنت: أزمنة ساعتك والجهود التي عرضها الفولتميتر عليك.",
    "When a charged capacitor is connected across a resistor, the discharge current flows through it in proportion to the capacitor's own voltage at every instant, so the charge and the voltage fall together at a rate proportional to their current value: this is exponential decay, and the capacitor voltage follows V = V0 times e to the power of minus t over RC, with the time constant τ = RC the time in which the voltage falls to about 37% of its starting value. Taking the natural logarithm turns the curve into a straight line: ln V equals ln V0 minus t over RC, so its slope is minus one over RC. In this experiment the resistance is stated and fixed, so measuring the time constant from the slope of your line is a measurement of the capacitance itself, by dividing it by that resistance, and every extraction of this bench is built on your own rows: your stopwatch times and the voltages the voltmeter showed you.")
    +'</p><div class="c16-formula" dir="ltr">V = V<sub>0</sub> e<sup>&minus;t/(RC)</sup> &nbsp;&nbsp; , &nbsp;&nbsp; ln V = ln V<sub>0</sub> &minus; t/(RC) &nbsp;&nbsp; , &nbsp;&nbsp; slope = &minus;1/(RC) &nbsp;&nbsp; , &nbsp;&nbsp; &tau; = &minus;1/slope &nbsp;&nbsp; , &nbsp;&nbsp; C = &tau;/R</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred16]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred16"));};});
  syncGate();
}
function hide16(){
  ["exp16Method","exp16Objectives","exp16Principle","exp16Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted16(curN16())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c16-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is16()){
    var ok=!!PRED16;
    btn.disabled=!ok;btn.classList.toggle("c16-locked",!ok);
    var note=document.getElementById("exp16LockNote");
    if(note)note.textContent=ok
      ?L16("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L16("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted16(curN16())){btn.disabled=false;btn.classList.remove("c16-locked");}
}
function flashPred(){
  var p=document.getElementById("exp16Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c16-flash");void p.offsetWidth;p.classList.add("c16-flash");
}
function choosePred(i){
  PRED16={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred16=PRED16;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred16=PRED16;}catch(e){}
  render16();
}
function exFromRows16(rows,R){
  try{
    if(window.ORB_LAB_16&&typeof window.ORB_LAB_16.extract==="function")return window.ORB_LAB_16.extract(rows,R);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp16Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[16]:null;}catch(e){}
  if(rep){try{rep.pred16={i:PRED16.i,correct:PRED16.correct,choiceAr:PRED16.choiceAr,choiceEn:PRED16.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred16=PRED16;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var sets=(s.bench.rowsSet&&s.bench.rowsSet.length)?s.bench.rowsSet:[s.rows];
      for(var k=0;k<sets.length;k++){
        var ex=exFromRows16(sets[k],s.bench.R);
        if(ex&&ex.ok){
          meas=L16("نتيجتك المقاسة في الجلسة دي: أكملت العينة رقم "+(k+1)+" فجاء ميل خط لوغاريتم الجهد مقابل الزمن من صفوفك "+ex.slope.toFixed(4)+" لكل ثانية، فثابتك الزمني τ يساوي "+ex.tau.toFixed(1)+" ثانية من زمن التجربة، وسعتك المستخرجة C تساوي "+ex.C.toFixed(0)+" µF بقسمة τ على المقاومة المعلنة، وكلها من أزمنة الساعة والجهود التي سجلتها بنفسك.",
            "Your measured outcome in this session: you completed sample "+(k+1)+", and the slope of the line of the logarithm of the voltage against time from your rows came out as "+ex.slope.toFixed(4)+" per second, so your time constant τ is "+ex.tau.toFixed(1)+" experiment seconds, and your extracted capacitance C is "+ex.C.toFixed(0)+" µF from dividing τ by the stated resistance, all of it from the stopwatch times and voltages you recorded yourself.");
          break;
        }
      }
    }
  }catch(e){}
  var verdict=PRED16.correct
    ?L16("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. التفريغ أسي: V يساوي V0 في e أس سالب t على τ، فعند t تساوي τ يكون الأس سالب واحد، والباقي من الجهد هو e أس سالب واحد، نحو 37٪ من 12 فولت، أي 4.41 V، يعرضه الفولتميتر بدقته 0.1 V على صورة 4.4 V، وهو الحساب نفسه الذي تحسب به المنصة جهدها المعروض في كل لحظة من التفريغ.",
      "Verdict on your prediction: it agrees with the law of the bench. The discharge is exponential: V equals V0 times e to the power of minus t over τ, so at t equal to τ the exponent is minus one, and what remains of the voltage is e to the power of minus one, about 37% of 12 V, that is 4.41 V, which the voltmeter shows at its 0.1 V resolution as 4.4 V, the same computation by which the bench computes its displayed voltage at every moment of the discharge.")
    :PRED16.i===1
    ?L16("والحكم على توقعك: 6.0 V هي نصف الجهد الابتدائي، وهي إجابة التفكير الخطي: لو كان الهبوط خطيًا لوصل الجهد إلى نصفه بعد ثابت زمني واحد. لكن الهبوط أسي لا خطي: التيار يتناسب مع الجهد نفسه فيهبط الجهد بسرعة في أوله ثم يتباطأ، فعند t تساوي τ يبقى e أس سالب واحد من الجهد، نحو 37٪ لا 50٪، أي 4.41 V يعرضها الفولتميتر 4.4 V. والنصف نفسه يأتي عند t تساوي τ مضروبًا في لوغاريتم 2، أي نحو 0.69 من الثابت الزمني، قبل أن يكتمل ثابت زمني واحد.",
      "Verdict on your prediction: 6.0 V is half the starting voltage, the answer of linear thinking: if the fall were linear, the voltage would reach its half after one time constant. But the fall is exponential, not linear: the current is proportional to the voltage itself, so the voltage falls fast at first and then slows, and at t equal to τ what remains is e to the power of minus one of the voltage, about 37%, not 50%, that is 4.41 V, which the voltmeter shows as 4.4 V. The half itself comes at t equal to τ times the logarithm of 2, about 0.69 of a time constant, before one full constant has passed.")
    :L16("والحكم على توقعك: 7.6 V هي 63٪ من الجهد الابتدائي، ونسبة 63٪ هي نسبة منحنى الشحن لا التفريغ: عند الشحن يصعد الجهد بمقدار 1 ناقص e أس سالب واحد بعد ثابت زمني واحد. أما في التفريغ فالنسبة التي تبقى هي e أس سالب واحد نفسها، نحو 37٪، فالجهد عند t تساوي τ هو 12 في 0.37 يساوي 4.41 V، يعرضه الفولتميتر 4.4 V. الشحن والتفريغ منحنيان متكاملان: ما يصعده الشحن في ثابت زمني واحد هو ما يفقده التفريغ فيه.",
      "Verdict on your prediction: 7.6 V is 63% of the starting voltage, and 63% is the fraction of the charging curve, not the discharge: in charging, the voltage climbs by 1 minus e to the power of minus one after one time constant. In discharge, the fraction that remains is e to the power of minus one itself, about 37%, so the voltage at t equal to τ is 12 times 0.37 = 4.41 V, which the voltmeter shows as 4.4 V. Charging and discharging are complementary curves: what charging gains in one time constant is what discharging loses in it.");
  var div=document.createElement("div");
  div.className="c16-result";div.id="exp16Result";
  div.innerHTML="<b>"+L16("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED16.choiceEn:PRED16.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L16("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn16=btn.onclick;
    btn.onclick=function(){
      if(is16()&&!PRED16){flashPred();return;}
      var r=prevBtn16.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED16)LAB_SESSION.pred16=PRED16;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter16=enterLab;
    enterLab=function(){
      if(is16()&&!PRED16){try{render16();}catch(e){}flashPred();return;}
      return prevEnter16.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen16=openExp;
    openExp=function(n){
      var r=prevOpen16.apply(this,arguments);
      try{if(+n===16)render16();else hide16();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang16=applyLang;
    applyLang=function(l){
      var r=prevLang16.apply(this,arguments);
      try{if(is16())render16();else hide16();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp16=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp16.apply(this,arguments);
      try{if(exp&&exp.n===16&&PRED16)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is16())render16();}catch(e){}
})();
