
"use strict";
/* =====================================================================
   Exp 26 ONLY (Lab System V2, twenty-seventh conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED26=null;
var PRED_Q={
  ar:"على هذه المنصة رُكّبت عينة ملف حثها الذاتي 80 mH (وهي قيمة يوزّعها مولّد المنصة نفسه)، وضُبط مولد الدوال على 100 Hz، وضُبطت القناة الثانية على أنعم إعداد يبقي موجة مقاومة الاستشعار داخل الشاشة (0.1 V لكل قسم، قمة الموجة 2.4 قسم)، ومستوى الزناد داخل الموجتين، فحسب زر التسجيل من سعتي الشاشة معاوقة الصف 50.0 Ω. رُفع التردد بعد ذلك إلى 200 Hz، ضعف التردد بالضبط، على العينة نفسها، وأُعيد ضبط القناة الثانية على أنعم إعداد صالح لها. ما المعاوقة التي يحسبها الصف الجديد من قراءتيه؟",
  en:"On this bench a coil sample of inductance 80 mH is fitted (a value the bench's own generator deals), the function generator is set to 100 Hz, channel 2 is set to the finest setting that keeps the sense resistor wave inside the screen (0.1 V per division, the wave's peak at 2.4 divisions), and the trigger level lies inside both waves, so the record button computed the row's impedance from the two screen amplitudes as 50.0 Ω. The frequency is then raised to 200 Hz, exactly double, on the same sample, with channel 2 reset to its finest valid setting. What impedance does the new row compute from its two readings?"};
var PRED_OPTS=[
  {ar:"المعاوقة الجديدة 100.0 Ω",en:"The new impedance is 100.0 Ω"},
  {ar:"المعاوقة الجديدة 50.0 Ω",en:"The new impedance is 50.0 Ω"},
  {ar:"المعاوقة الجديدة 200.0 Ω",en:"The new impedance is 200.0 Ω"}];
function L26(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is26(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===26&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[26]));}catch(e){return false;}}
function isConverted26(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN26(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c26-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c26-opt'+(PRED26&&PRED26.i===i?" sel":"")+'" data-pred26="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L26("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L26("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c26-locknote" id="exp26LockNote"></p>';
}
function render26(){
  if(!is26()){hide26();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp26Method"),obj=mkCard("exp26Objectives"),princ=mkCard("exp26Principle"),pred=mkCard("exp26Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L26("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L26("لاحظ أجهزة المنصة: صينية أعلى يسار المشهد عليها ثلاث عينات ملفات، والملف المركب على لوحة الدائرة على التوالي مع مقاومة استشعار معلنة 2 Ω، ومولد دوال بسعة معلنة 6.0 V وبكرة تردد تقف عند الترددات الخمسة المعلنة، وراسم إشارات بقناتين ومفتاح فولت لكل قسم دوّار للقناة الثانية ومقبض مستوى زناد، وأصغر تدريج له 0.2 قسم.","Note the apparatus of the bench: a tray at the top left of the scene with three coil samples, the fitted coil on the circuit board in series with a stated 2 Ω sense resistor, a function generator of stated amplitude 6.0 V with a frequency knob that settles on the five stated frequencies, and an oscilloscope with two channels, a rotary volts per division switch for channel 2 and a trigger level knob, whose least count is 0.2 division.")+"</li>"
    +"<li>"+L26("اسحب بكرة التردد على واجهة المولد بحركة دائرية حتى يقف عند التردد الأول 100 Hz، والمشهد يعرض التردد المضبوط على شاشة المولد.","Drag the frequency knob on the generator's front panel in a circle until it settles on the first frequency, 100 Hz; the scene shows the set frequency on the generator's display.")+"</li>"
    +"<li>"+L26("المس زر CH1 ولاحظ سعة موجة المصدر (3.0 أقسام عند إعدادها الثابت 2 V لكل قسم)، ثم المس CH2 وأدر مفتاح الفولت لكل قسم الدوّار حتى تختار أنعم إعداد يبقي موجة مقاومة الاستشعار كاملة داخل الشاشة ولا تقل قمتها عن قسم ونصف.","Tap the CH1 button and note the amplitude of the supply wave (3.0 divisions at its fixed setting of 2 V per division), then tap CH2 and turn the rotary volts per division switch until you choose the finest setting that keeps the whole sense resistor wave inside the screen with its peak at no less than one and a half divisions.")+"</li>"
    +"<li>"+L26("دقق مقبض مستوى الزناد: اسحبه بحركة دائرية حتى يقع خط الزناد داخل قمة الموجة الأصغر فيثبت الأثر، فلا تسجيل يقبل والأثر متدحرج.","Check the trigger level knob: drag it in a circle until the trigger line falls inside the peak of the smaller wave so the trace holds steady, for no recording is accepted while the trace is rolling.")+"</li>"
    +"<li>"+L26("اضغط «تسجيل القراءة»: يلتقط الزر سعتي الموجتين المعروضتين بأصغر تدريج الأداة، ويحسب منهما سعة التيار من مقاومة الاستشعار والمعاوقة Z، ويظهر الصف في الجدول ونقطته على الرسم. كرر القياس عند الترددات الخمسة كلها.","Press «Record reading»: the button captures the two displayed wave amplitudes at the instrument's least count and works out from them the current amplitude from the sense resistor and the impedance Z, and the row appears in the table with its point on the graph. Repeat the measurement at all five frequencies.")+"</li>"
    +"<li>"+L26("انزل إلى قسم الرسم والاستخراج: اقرأ ميل خط أفضل مطابقة للمعاوقة مقابل التردد، فحثك الذاتي المستخرج هو الميل مقسومًا على 2π، وقارنه بالقيمة المقبولة ونسبة خطئك، ثم اضغط زر الإنهاء لحفظ نتيجتك. إكمال أي عينة واحدة من العينات الثلاث يحقق هدف التجربة، ولكل عينة جدولها ورسمها المحفوظة عند التبديل.","Go down to the graph and extraction section: read the slope of the best fit line of impedance against frequency, for your extracted inductance is the slope divided by 2π; compare it with the accepted value and your percentage error, then press the finish button to save your result. Completing any one of the three samples achieves the goal of the experiment, and each sample keeps its own table and graph when you switch.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L26("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L26("تقيس التيار من غير ما تقطع الدائرة: جهد مقاومة استشعار صغيرة معلومة على القناة الثانية يعطيك سعة التيار من قانون أوم، وسعة جهد المصدر على القناة الأولى تعطيك المعاوقة بقسمتهما، فكل صف في جدولك محسوب من قراءتي شاشة التقطتهما أنت في لحظة التسجيل.","Measure the current without breaking the circuit: the voltage of a small known sense resistor on channel 2 gives you the current amplitude by Ohm's law, and the supply voltage amplitude on channel 1 gives you the impedance by dividing them, so every row in your table is computed from two screen readings you captured at the instant of recording.")+"</li>"
    +"<li>"+L26("تكتشف لماذا يحرّر التردد الخط المستقيم: المفاعلة الحثية تتناسب مع التردد نفسه، ومقاومة الاستشعار الصغيرة لا تكسر هذا التناسب إلا بمقدار لا يكاد يُرى، فرسم Z مقابل f يخرج خطًا ميله 2πL، فتستخرج حث الملف المخفي من ميل خطك وحده.","Discover why frequency frees the straight line: the inductive reactance is proportional to the frequency itself, and the small sense resistance disturbs that proportionality by a barely visible amount, so plotting Z against f gives a line whose slope is 2πL, and you extract the coil's hidden inductance from the slope of your line alone.")+"</li>"
    +"<li>"+L26("تشغّل راسم الإشارات بانضباطه الحقيقي: تختار لكل تردد أنعم إعداد فولت لكل قسم يبقي الموجة داخل الشاشة وكبيرة، وتبقي مستوى الزناد داخل قمتي الموجتين حتى يثبت الأثر، لأن سعة أثر متدحرج أو موجة مقصوصة أو أصغر من قسم ونصف لا تُقرأ بصدق عند أصغر تدريج 0.2 قسم. وبهذا الانضباط يعيد المتعلم المثالي إنتاج الحث الذاتي بخطأ لا يتجاوز 3.0 بالمئة على فضاء التوليد كله.","Work the oscilloscope with its real discipline: for each frequency you choose the finest volts per division setting that keeps the wave inside the screen and large, and you keep the trigger level inside the peaks of both waves until the trace holds steady, because the amplitude of a rolling trace, a clipped wave or one smaller than one and a half divisions cannot be read honestly at the 0.2 division least count. With that discipline, a perfect learner reproduces the inductance with an error of at most 3.0 percent over the whole generation space.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L26("مبدأ العمل","Principle of work")+"</h2><p>"
    +L26("في دوائر التيار المتردد يقاوم الملف التيار بمفاعلة حثية XL تساوي 2π في f في L: كلما زاد التردد صعُب على التيار أن يتغير فكبرت المفاعلة. والمعاوقة Z التي يراها المصدر هي وتر مثلث المقاومة والمفاعلة: الجذر التربيعي لمجموع مربع مقاومة الاستشعار المعلنة 2 Ω ومربع المفاعلة. ولأن مقاومة الاستشعار صغيرة جدًا بجانب المفاعلة عند كل ترددات هذه المنصة، تنمو Z مع التردد خطيًا تقريبًا بميل 2πL. والتيار لا يُقاس مباشرة: يُقرأ جهد مقاومة الاستشعار على القناة الثانية ويُحسب التيار منه بقانون أوم، ثم تُحسب المعاوقة بقسمة سعة جهد المصدر المقروءة على القناة الأولى على هذا التيار.",
    "In alternating current circuits the coil opposes the current with an inductive reactance XL equal to 2 pi times f times L: the higher the frequency, the harder it is for the current to change and the larger the reactance. The impedance Z the source sees is the hypotenuse of the resistance and reactance triangle: the square root of the sum of the square of the stated 2 Ω sense resistance and the square of the reactance. Because the sense resistance is very small beside the reactance at every frequency of this bench, Z grows with frequency almost linearly, with a slope of 2 pi L. The current is not measured directly: the sense resistor voltage is read on channel 2 and the current is worked out from it by Ohm's law, then the impedance is computed by dividing the supply voltage amplitude read on channel 1 by that current.")
    +'</p><div class="c26-formula" dir="ltr">Z = V0 / I0 · slope of Z against f = 2πL</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred26]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred26"));};});
  syncGate();
}
function hide26(){
  ["exp26Method","exp26Objectives","exp26Principle","exp26Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted26(curN26())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c26-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is26()){
    var ok=!!PRED26;
    btn.disabled=!ok;btn.classList.toggle("c26-locked",!ok);
    var note=document.getElementById("exp26LockNote");
    if(note)note.textContent=ok
      ?L26("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L26("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted26(curN26())){btn.disabled=false;btn.classList.remove("c26-locked");}
}
function flashPred(){
  var p=document.getElementById("exp26Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c26-flash");void p.offsetWidth;p.classList.add("c26-flash");
}
function choosePred(i){
  PRED26={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred26=PRED26;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred26=PRED26;}catch(e){}
  render26();
}
function exFromBench26(b){
  try{
    if(window.ORB_LAB_26&&typeof window.ORB_LAB_26.extract==="function")return window.ORB_LAB_26.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp26Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[26]:null;}catch(e){}
  if(rep){try{rep.pred26={i:PRED26.i,correct:PRED26.correct,choiceAr:PRED26.choiceAr,choiceEn:PRED26.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred26=PRED26;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench26(s.bench);
      if(ex&&ex.ok&&ex.doneSample){
        var r=ex.doneSample;
        meas=L26("نتيجتك المقاسة في الجلسة دي: سجلت "+r.rows+" قراءة عند "+r.distinct+" ترددات مختلفة على العينة "+(r.ix+1)+"، فجاء ميل خطك "+(r.fit?r.fit.slope.toFixed(3):"")+" Ω لكل هرتز، وحثك الذاتي المستخرج منه "+r.LmH.toFixed(1)+" mH بنسبة خطأ "+r.pctErr.toFixed(1)+"٪.",
          "Your measured outcome in this session: you recorded "+r.rows+" readings at "+r.distinct+" different frequencies on sample "+(r.ix+1)+", the slope of your line came out as "+(r.fit?r.fit.slope.toFixed(3):"")+" Ω per hertz, and your inductance extracted from it is "+r.LmH.toFixed(1)+" mH, a percentage error of "+r.pctErr.toFixed(1)+"%.");
      }
    }
  }catch(e){}
  var verdict=PRED26.correct
    ?L26("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. المفاعلة الحثية تتناسب مع التردد نفسه، ومقاومة الاستشعار 2 Ω صغيرة بجانبها، فمضاعفة التردد من 100 إلى 200 Hz تضاعف المعاوقة من 50.0 إلى 100.0 Ω، وهو القانون نفسه الذي تبني به المنصة رسم Z مقابل f وتستخرج L من ميله.",
      "Verdict on your prediction: it agrees with the law of the bench. The inductive reactance is proportional to the frequency itself, and the 2 Ω sense resistance is small beside it, so doubling the frequency from 100 to 200 Hz doubles the impedance from 50.0 to 100.0 Ω, the same law by which the bench builds the plot of Z against f and extracts L from its slope.")
    :PRED26.i===1
    ?L26("والحكم على توقعك: 50.0 Ω هي خطأ بقاء المعاوقة ثابتة، أي نسيان أن المفاعلة الحثية تكبر مع التردد: XL تساوي 2πfL، فعند ضعف التردد تتضاعف المفاعلة، وبما أن مقاومة الاستشعار 2 Ω صغيرة بجانبها تتضاعف المعاوقة كلها تقريبًا إلى 100.0 Ω.",
      "Verdict on your prediction: 50.0 Ω is the unchanged impedance mistake, forgetting that the inductive reactance grows with the frequency: XL equals 2 pi f L, so at double the frequency the reactance doubles, and because the 2 Ω sense resistance is small beside it, the whole impedance roughly doubles too, to 100.0 Ω.")
    :L26("والحكم على توقعك: 200.0 Ω هي خطأ القانون التربيعي، أي الظن أن المعاوقة تكبر بمربع نسبة التردد: المفاعلة الحثية خطية في التردد لا تربيعية، XL تساوي 2πfL، فمضاعفة التردد تضاعف المعاوقة مرة واحدة إلى 100.0 Ω لا أربع مرات.",
      "Verdict on your prediction: 200.0 Ω is the squared law mistake, thinking the impedance grows with the square of the frequency ratio: the inductive reactance is linear in the frequency, not quadratic, XL equals 2 pi f L, so doubling the frequency doubles the impedance once, to 100.0 Ω, not four times.");
  var div=document.createElement("div");
  div.className="c26-result";div.id="exp26Result";
  div.innerHTML="<b>"+L26("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED26.choiceEn:PRED26.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L26("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn26=btn.onclick;
    btn.onclick=function(){
      if(is26()&&!PRED26){flashPred();return;}
      var r=prevBtn26.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED26)LAB_SESSION.pred26=PRED26;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter26=enterLab;
    enterLab=function(){
      if(is26()&&!PRED26){try{render26();}catch(e){}flashPred();return;}
      return prevEnter26.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen26=openExp;
    openExp=function(n){
      var r=prevOpen26.apply(this,arguments);
      try{if(+n===26)render26();else hide26();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang26=applyLang;
    applyLang=function(l){
      var r=prevLang26.apply(this,arguments);
      try{if(is26())render26();else hide26();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp26=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp26.apply(this,arguments);
      try{if(exp&&exp.n===26&&PRED26)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is26())render26();}catch(e){}
})();
