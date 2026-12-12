
"use strict";
/* =====================================================================
   Exp 11 ONLY (Lab System V2, twenty-first conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED11=null;
var PRED_Q={
  ar:"على هذه المنصة عينة مقاومتها 10 Ω (وهي قيمة داخل مدى توليد المنصة نفسه). شاشة المصدر واقفة عند 12.0 V وممسحة الريوستات مضبوطة عند 20 Ω من قضيبه، والدائرة مشغّلة. ما القراءة التي يعرضها الفولتميتر الموصل عبر المقاومة وحدها؟",
  en:"On this bench one sample has a resistance of 10 Ω (a value inside the bench's own generator range). The supply display stands at 12.0 V and the rheostat wiper is set at 20 Ω of its track, and the circuit is switched on. What does the voltmeter connected across the resistor alone read?"};
var PRED_OPTS=[
  {ar:"الفولتميتر يقرأ 4.0 V تقريبًا",en:"The voltmeter reads about 4.0 V"},
  {ar:"الفولتميتر يقرأ 12.0 V تقريبًا",en:"The voltmeter reads about 12.0 V"},
  {ar:"الفولتميتر يقرأ 8.0 V تقريبًا",en:"The voltmeter reads about 8.0 V"}];
function L11(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is11(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===11&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[11]));}catch(e){return false;}}
function isConverted11(n){return n===11||n===12||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN11(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c11-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c11-opt'+(PRED11&&PRED11.i===i?" sel":"")+'" data-pred11="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L11("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L11("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c11-locknote" id="exp11LockNote"></p>';
}
function render11(){
  if(!is11()){hide11();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp11Method"),obj=mkCard("exp11Objectives"),princ=mkCard("exp11Principle"),pred=mkCard("exp11Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L11("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L11("اختر عينة مقاومة من الصينية أعلى المنصة (ثلاث عينات بقيم مخفية، ولكل عينة جدولها ورسمها المحفوظان على حدة). شغّل المصدر من مفتاح التشغيل على واجهته: ما دام مطفأً تبقى شاشتا العدادين عند الصفر ولا يُسجَّل شيء.","Choose a resistor sample from the tray at the top of the bench (three samples of hidden values, each keeping its own table and graph separately). Switch the supply on from the power switch on its front panel: while it is off, both meter displays read zero and nothing can be recorded.")+"</li>"
    +"<li>"+L11("أدر بكرة جهد المصدر بحركة دائرية واسحب ممسحة الريوستات الذهبية على قضيبها حتى يتوزع التيار، واقرأ الجهد على الفولتميتر (وهو عبر العينة وحدها) والتيار على الأميتر. اختر مدى الأميتر بمفتاحه الدوّار: مدى الأمبير بحد تسجيل 0.30 A، ومدى الملي أمبير للتيارات الصغيرة حتى سقف 500 mA وبحد تسجيل 0.020 A فقط، فإذا عرض OL فالتيار فوق سقف المدى.","Turn the supply voltage knob in a circular drag and slide the rheostat's golden wiper along its rod so the current spreads out, and read the voltage on the voltmeter (which sits across the sample alone) and the current on the ammeter. Choose the ammeter's range with its rotary switch: the amps range with a 0.30 A recording floor, and the milliamps range for small currents up to a 500 mA ceiling with a recording floor of only 0.020 A; if it shows OL, the current is above the range ceiling.")+"</li>"
    +"<li>"+L11("اضغط زر «تسجيل القراءة»: يلتقط الزوج المعروض على الشاشتين في لحظته في الجدول، وتظهر نقطته على الرسم فورًا.","Press the Record reading button: it captures the pair shown on the two displays at that instant into the table, and its point appears on the graph at once.")+"</li>"
    +"<li>"+L11("غيّر موضعي البكرة والممسحة وكرر القياس حتى تسجل 6 قراءات مختلفة على الأقل للعينة المركبة، موزعة على مدى القياس كله: قراءة عند جهد 5 فولت أو أقل وقراءة عند 14 فولت أو أكثر على قراءة الفولتميتر نفسه.","Change the positions of the knob and the wiper and repeat the measurement until you have recorded at least 6 different readings for the fitted sample, spread over the whole measurement range: one reading at a voltage of 5 V or less and one at 14 V or more, on the voltmeter's own readings.")+"</li>"
    +"<li>"+L11("افتح الرسم والاستخراج واقرأ مقاومتك من أرقامك: المنصة ترسم V مقابل I وتحسب ميل أفضل خط مارّ بالأصل، فالميل هو المقاومة R نفسها، وتُكشف القيمة المقبولة للعينة عند الاستخراج لتقارن بها ونسبة خطئك.","Open the graph and extraction and read your resistance from your numbers: the bench plots V against I and computes the slope of the best fit line through the origin, and that slope is the resistance R itself, and the accepted value of the sample is revealed at extraction for you to compare with, together with your percentage error.")+"</li>"
    +"<li>"+L11("اضغط زر الإنهاء من لوحة الاستخراج بعد اكتمال عينة واحدة على الأقل، وجرّب العينتين الباقيتين إن شئت تدريبًا إضافيًا بنفس الأسلوب.","Press the finish button from the extraction panel once at least one sample is complete, and try the other two samples if you wish, as extra practice in the same style.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L11("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L11("تشرح لماذا يقرأ الفولتميتر أقل من جهد المصدر المعروض: الريوستات على التوالي في الدائرة نفسها يسقط نصيبه من الجهد، فالتيار الكلي I يساوي جهد المصدر على مجموع المقاومة والريوستات، والفولتميتر موصل عبر المقاومة وحدها فيقرأ نصيبها هي فقط من الجهد.","Explain why the voltmeter reads less than the displayed supply voltage: the rheostat in series in the same circuit drops its own share of the voltage, so the total current I equals the supply voltage over the sum of the resistance and the rheostat, and the voltmeter is connected across the resistor alone, so it reads that resistor's share of the voltage only.")+"</li>"
    +"<li>"+L11("تشرح خطية التجربة: V مقابل I خط مستقيم مارّ بالأصل ميله مجموع (I في V) على مجموع I²، وهذا الميل هو المقاومة R بوحدة الأوم، ولا يخرج R من قراءة واحدة بل من خط قراءاتك كلها، فتتوزع أخطاء تقريب عرض العدادين على النقاط بدل أن تتحملها قراءة واحدة.","Explain the linearity of the experiment: V against I is a straight line through the origin whose slope, the sum of (I times V) over the sum of I squared, is the resistance R in ohms, and R never comes from a single reading but from the line of all your readings, so the display rounding errors of the two meters are shared across the points instead of resting on one reading.")+"</li>"
    +"<li>"+L11("تشغّل المنصة بترتيبها وتحترم بواباتها: التشغيل قبل أي قياس، وحدّ التسجيل الأدنى بحسب مدى الأميتر المختار، ولا تسجيل فوق سقف مدى الملي أمبير، وست قراءات مختلفة موزعة على المدى كله قبل أن يفتح الاستخراج، ولكل عينة جدولها الخاص فلا تختلط قياسات العينات.","Work the bench in its order and respect its gates: switch on before any measurement, the recording floor follows the chosen ammeter range, no recording above the milliamps range ceiling, six different readings spread over the whole range before the extraction opens, and each sample keeps its own table so the measurements of the samples never mix.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L11("مبدأ العمل","Principle of work")+"</h2><p>"
    +L11("في مقاومة معدنية عند حرارة ثابتة يتناسب التيار المار فيها طرديًا مع فرق الجهد بين طرفيها: V تساوي I في R، فكل زوج تلتقطه من العدادين نقطة على خط واحد مارّ بالأصل ميله المقاومة نفسها. والدائرة هنا على التوالي: مصدر وريوستات وعينة، فيمر التيار نفسه فيها كلها، وينقسم جهد المصدر بين الريوستات والعينة بنسبة مقاومتيهما، ولهذا يقرأ الفولتميتر الموصل عبر العينة وحدها نصيبها هي من الجهد لا جهد المصدر كله. فإذا رسمت جهود الفولتميتر مقابل تيارات الأميتر من ست قراءات موزعة على المدى، خرج ميل خطك هو مقاومة العينة التي قستها بيدك.",
    "In a metal resistor at constant temperature, the current through it is directly proportional to the potential difference across it: V equals I times R, so every pair you capture from the two meters is a point on one line through the origin whose slope is the resistance itself. The circuit here is in series: a supply, a rheostat and a sample, so the same current passes through all of them, and the supply voltage divides between the rheostat and the sample in proportion to their resistances; that is why the voltmeter connected across the sample alone reads that sample's share of the voltage, not the whole supply voltage. If you plot the voltmeter voltages against the ammeter currents from six readings spread over the range, the slope of your line comes out as the resistance of the sample you measured by hand.")
    +'</p><div class="c11-formula" dir="ltr">V = I&middot;R &nbsp;&nbsp; , &nbsp;&nbsp; I = V<sub>set</sub>/(R + R<sub>rheo</sub>) &nbsp;&nbsp; , &nbsp;&nbsp; V<sub>R</sub> = I&middot;R &nbsp;&nbsp; , &nbsp;&nbsp; slope = &Sigma;(I&middot;V)/&Sigma;I<sup>2</sup> = R</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred11]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred11"));};});
  syncGate();
}
function hide11(){
  ["exp11Method","exp11Objectives","exp11Principle","exp11Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted11(curN11())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c11-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is11()){
    var ok=!!PRED11;
    btn.disabled=!ok;btn.classList.toggle("c11-locked",!ok);
    var note=document.getElementById("exp11LockNote");
    if(note)note.textContent=ok
      ?L11("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L11("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted11(curN11())){btn.disabled=false;btn.classList.remove("c11-locked");}
}
function flashPred(){
  var p=document.getElementById("exp11Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c11-flash");void p.offsetWidth;p.classList.add("c11-flash");
}
function choosePred(i){
  PRED11={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred11=PRED11;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred11=PRED11;}catch(e){}
  render11();
}
function exFromRows11(rows){
  try{
    if(window.ORB_LAB_11&&typeof window.ORB_LAB_11.extract==="function")return window.ORB_LAB_11.extract(rows);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp11Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[11]:null;}catch(e){}
  if(rep){try{rep.pred11={i:PRED11.i,correct:PRED11.correct,choiceAr:PRED11.choiceAr,choiceEn:PRED11.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred11=PRED11;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var sets=(s.bench.rowsSet&&s.bench.rowsSet.length)?s.bench.rowsSet:[s.rows];
      for(var k=0;k<sets.length;k++){
        var ex=exFromRows11(sets[k]);
        if(ex&&ex.ok){
          meas=L11("نتيجتك المقاسة في الجلسة دي: أكملت العينة رقم "+(k+1)+" فجاء ميل خط جهدك مقابل تيارك "+ex.R.toFixed(2)+" Ω، أي مقاومة مستخرجة "+ex.R.toFixed(2)+" Ω من "+ex.n+" قراءة سجلتها بنفسك على العدادين.",
            "Your measured outcome in this session: you completed sample "+(k+1)+", and the slope of your voltage against current line came out as "+ex.R.toFixed(2)+" Ω, an extracted resistance of "+ex.R.toFixed(2)+" Ω from "+ex.n+" readings you recorded yourself on the two meters.");
          break;
        }
      }
    }
  }catch(e){}
  var verdict=PRED11.correct
    ?L11("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. التيار الكلي يساوي جهد المصدر على مجموع المقاومة والريوستات: 12 على (10 زائد 20) يساوي 0.40 A، والفولتميتر عبر المقاومة وحدها فيقرأ نصيبها: 0.40 في 10 يساوي 4.0 V، وهو الحساب نفسه الذي تحسب به المنصة قراءتي عدادَيها في كل إعداد.",
      "Verdict on your prediction: it agrees with the law of the bench. The total current equals the supply voltage over the sum of the resistance and the rheostat: 12 over (10 + 20) = 0.40 A, and the voltmeter sits across the resistor alone, so it reads that resistor's share: 0.40 times 10 = 4.0 V, which is the same computation by which the bench computes the readings of its two meters at every setting.")
    :PRED11.i===1
    ?L11("والحكم على توقعك: قرأت جهد المصدر نفسه (12.0 V)، وهذا ينسى نصيب الريوستات. الريوستات على التوالي في الدائرة نفسها فيسقط عليه جزء من الجهد بنسبة مقاومته: التيار 12 على (10 زائد 20) يساوي 0.40 A، فيسقط على الريوستات 0.40 في 20 يساوي 8.0 V، ولا يبقى للمقاومة إلا 4.0 V، وهي قراءة الفولتميتر الموصل عبرها وحدها. تذكّر: الفولتميتر يقرأ الجهد على ما هو موصل عبره فقط.",
      "Verdict on your prediction: you read the supply voltage itself (12.0 V), which forgets the rheostat's share. The rheostat is in series in the same circuit, so part of the voltage drops across it in proportion to its resistance: the current is 12 over (10 + 20) = 0.40 A, so 0.40 times 20 = 8.0 V drops across the rheostat, leaving only 4.0 V for the resistor, which is the reading of the voltmeter connected across it alone. Remember: a voltmeter reads the voltage across whatever it is connected across, and nothing else.")
    :L11("والحكم على توقعك: 8.0 V هي نصيب الريوستات لا المقاومة. التيار في الدائرة على التوالي واحد: 12 على (10 زائد 20) يساوي 0.40 A، فيسقط على الريوستات (20 Ω) جهد 0.40 في 20 يساوي 8.0 V، وعلى المقاومة (10 Ω) جهد 0.40 في 10 يساوي 4.0 V، والفولتميتر موصل عبر المقاومة وحدها فيقرأ 4.0 V. الجهد ينقسم على التوالي بنسبة المقاومات، فالأكبر مقاومة يأخذ النصيب الأكبر.",
      "Verdict on your prediction: 8.0 V is the rheostat's share, not the resistor's. The current in a series circuit is one and the same: 12 over (10 + 20) = 0.40 A, so the voltage across the rheostat (20 Ω) is 0.40 times 20 = 8.0 V, and across the resistor (10 Ω) it is 0.40 times 10 = 4.0 V, and the voltmeter is connected across the resistor alone, so it reads 4.0 V. In series the voltage divides in proportion to the resistances, so the larger resistance takes the larger share.");
  var div=document.createElement("div");
  div.className="c11-result";div.id="exp11Result";
  div.innerHTML="<b>"+L11("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED11.choiceEn:PRED11.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L11("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn11=btn.onclick;
    btn.onclick=function(){
      if(is11()&&!PRED11){flashPred();return;}
      var r=prevBtn11.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED11)LAB_SESSION.pred11=PRED11;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter11=enterLab;
    enterLab=function(){
      if(is11()&&!PRED11){try{render11();}catch(e){}flashPred();return;}
      return prevEnter11.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen11=openExp;
    openExp=function(n){
      var r=prevOpen11.apply(this,arguments);
      try{if(+n===11)render11();else hide11();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang11=applyLang;
    applyLang=function(l){
      var r=prevLang11.apply(this,arguments);
      try{if(is11())render11();else hide11();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp11=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp11.apply(this,arguments);
      try{if(exp&&exp.n===11&&PRED11)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is11())render11();}catch(e){}
})();
