
"use strict";
/* =====================================================================
   Exp 2 ONLY (Lab System V2, forty-seventh conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED2=null;
var PRED_Q={
  ar:"مثال عددي على طريقة استخراج هذه المنصة نفسها: من صفوفك خرجت قيمة ln(T ناقص Ta) تساوي 3.95 عند زمن تجربة 25 ثانية، و3.45 عند 150 ثانية، والخط المستقيم بينهما هو خط اللوغاريتم نفسه. ما قيمة ثابت التبريد k التي تخرجها العلاقة المعلنة على المنصة من هذين الصفين؟",
  en:"A numerical example on this bench's own extraction method: from your rows, ln(T minus Ta) came out as 3.95 at an experiment time of 25 s and 3.45 at 150 s, and the straight line between them is the logarithm line itself. What cooling constant k does the stated relation on the bench give from these two rows?"};
var PRED_OPTS=[
  {ar:"نحو 0.0040 لكل ثانية: تغيّر اللوغاريتم 3.45 ناقص 3.95 يساوي ‎-0.50 على مدى زمني 125 ثانية، فالميل ‎-0.0040 وثابت التبريد هو سالب الميل",en:"About 0.0040 per second: the change of the logarithm, 3.45 minus 3.95, is -0.50 over a time span of 125 s, so the slope is -0.0040 and the cooling constant is minus the slope"},
  {ar:"نحو ‎-0.0040 لكل ثانية: ثابت التبريد هو ميل خط اللوغاريتم نفسه كما هو بإشارته",en:"About -0.0040 per second: the cooling constant is the slope of the logarithm line itself, sign and all"},
  {ar:"نحو 250 ثانية: المدى الزمني 125 مقسومًا على مقدار تغيّر اللوغاريتم 0.50",en:"About 250 s: the time span, 125, divided by the size of the change of the logarithm, 0.50"}];;
function L2(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is2(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===2);}catch(e){return false;}}
function isConverted2(n){return n===2||n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===78||n===79||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===33||n===34||n===35||n===37||n===51||n===53||n===54||n===55||n===56||n===57||n===58||n===60||n===97||n===100||n===4||n===5||n===10;}
function curN2(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c2-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c2-opt'+(PRED2&&PRED2.i===i?" sel":"")+'" data-pred2="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L2("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L2("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c2-locknote" id="exp2LockNote"></p>';
}
function render2(){
  if(!is2()){hide2();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp2Method"),obj=mkCard("exp2Objectives"),princ=mkCard("exp2Principle"),pred=mkCard("exp2Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L2("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L2("لاحظ أجهزة المنصة: وعاء سائل ساخن على منصة، وترمومتر مرسوم بمقياس درجة واحدة وشريط مكبر بجانبه يبدأ في حامله خارج السائل، ووحدة ساعة إيقاف مرسومة تعرض زمن التجربة بمقياس معلن ×٨ وفيها أزرار بدء وإيقاف مؤقت وتصفير، ورف عينات أسفل المشهد فيه الأوعية الثلاثة: معدني مكشوف ومعزول ومزدوج الجدران. حرارة الوسط Ta والحرارة الابتدائية T0 معلنتان أعلى مساحة العمل، وثابت تبريد كل وعاء مخفي حتى الاستخراج، وإكمال وعاء واحد يكفي.","Note the apparatus of the bench: a vessel of hot liquid on a bench, a drawn thermometer with one degree graduations and a magnified strip beside it, starting in its stand out of the liquid, a drawn stopwatch unit displaying experiment time at the stated x8 scale with Start, Pause and Reset buttons, and a sample shelf below the scene holding the three vessels: bare metal, insulated and double-walled. The ambient temperature Ta and the initial temperature T0 are stated above the workspace, the cooling constant of each vessel stays hidden until the extraction, and completing one vessel is enough.")+"</li>"
    +"<li>"+L2("اختر عينة الوعاء بلمس خليتها على رف العينات، فلكل وعاء صفوفه وساعته واستخراجه المحفوظة كما تركتها. ثم المس الترمومتر نفسه لإنزاله في السائل عبر الغطاء: ما دام في حامله يقرأ حرارة الوسط والتسجيل مرفوض، ولمسه مرة أخرى يرفعه.","Choose a vessel sample by tapping its cell on the sample shelf, for every vessel keeps its rows, its clock and its extraction exactly as you left them. Then tap the thermometer itself to lower it into the liquid through the lid: while it rests in its stand it reads the ambient temperature and recording is refused, and tapping it again lifts it out.")+"</li>"
    +"<li>"+L2("شغّل ساعة الإيقاف بلمس زر بدء التشغيل على وحدة الساعة، فيبدأ زمن التجربة والتبريد معًا من الساعة نفسها. راقب عمود الترمومتر الأحمر وهو ينخفض، واقرأ قمة العمود على مقياسه ودقّقها على الشريط المكبر، وفي لحظة تختارها اضغط تسجيل الصف فيُختم زمن الساعة الواقف وقراءتك الواقفة نفسيهما. وزر الإيقاف المؤقت يعلّق الساعة والتبريد معًا إن أردت أن تقرأ على مهل.","Start the stopwatch by tapping the Start button on the watch unit, and experiment time and the cooling begin together from the same clock. Watch the red thermometer column fall, read the top of the column on its scale and check it on the magnified strip, and at a moment you choose press Record row, and the standing watch time and your standing reading themselves are stamped. The Pause button holds the watch and the cooling together if you want to read at leisure.")+"</li>"
    +"<li>"+L2("كرر في لحظات متباعدة حتى تجمع ٦ صفوف على الأقل موزعة على مدى حرارة واسع: صف أول مبكر خلال ٤ درجات من T0، ومدى لا يقل عن ٤٠ درجة، ولا صف أقرب إلى حرارة الوسط من ١٢ درجة. هذه هي بوابات الاستخراج المعلنة، وأي صف أقرب من ذلك إلى الوسط مستبعد من الخط حتى تحذفه من الجدول.","Repeat at well separated moments until you have at least 6 rows spread over a wide temperature range: a first row early, within 4 degrees of T0, a range of at least 40 degrees, and no row closer than 12 degrees to the ambient temperature. These are the stated extraction gates, and any row closer than that to ambient is excluded from the line until you delete it from the table.")+"</li>"
    +"<li>"+L2("راجع صفوفك من لوحة الجدول، وافتح لوحة الرسم والاستخراج: منحنى تبريدك من قراءاتك أولًا، ثم رسم ln(T ناقص Ta) مقابل الزمن مع خط أفضل مطابقة وخطوة الميل بأرقامك، وثابت التبريد k الذي استخرجته مقابل المقبولة لوعائك ونسبة خطئك، ثم اضغط زر الإنهاء فيها.","Review your rows from the Table panel, and open the graph and extraction panel: your cooling curve from your readings first, then the graph of ln(T minus Ta) against time with the best fit line and the slope step in your own numbers, your extracted cooling constant k against the accepted value for your vessel and your percentage error, then press the finish button in it.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L2("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L2("تستخرج ثابتًا فيزيائيًا خفيًا من ميل خط: اللوغاريتم الطبيعي لفرق الحرارة يحول منحنى التبريد الأسي إلى خط مستقيم ميله سالب k، فقياس k هو قياس ميل خط ترسمه نقاطك أنت، لا قراءة رقم جاهز.","Extract a hidden physical constant from the slope of a line: the natural logarithm of the temperature excess turns the exponential cooling curve into a straight line whose slope is minus k, so measuring k is measuring the slope of a line drawn by your own points, not reading a ready-made number.")+"</li>"
    +"<li>"+L2("تربط العزل بسرعة التبريد: الوعاء المكشوف يبرد أسرع من المعزول، والمعزول أسرع من مزدوج الجدران، لأن ثابت التبريد أصغر كلما تحسن العزل، وسترى ذلك في سرعة نزول عمود الترمومتر نفسه من وعاء لآخر.","Connect insulation with the cooling rate: the bare vessel cools faster than the insulated one, and the insulated one faster than the double-walled, because the cooling constant is smaller the better the insulation, and you will see that in the speed of the thermometer column itself from one vessel to another.")+"</li>"
    +"<li>"+L2("تقرأ لماذا يوزع القياس الجيد نقاطه على مدى واسع: صفوف متباعدة من قرب البداية حتى ينخفض الفرق كثيرًا تجعل الميل ثابتًا أمام تقريب الدرجة الواحدة، بينما ذيل المنحنى قرب حرارة الوسط يفسد اللوغاريتم لأن تدريجًا واحدًا يصير جزءًا كبيرًا من الفرق المتبقي.","Read why a good measurement spreads its points over a wide range: well separated rows from near the start until the excess has fallen a long way keep the slope steady against the one degree rounding, while the tail of the curve near ambient corrupts the logarithm, because one graduation becomes a large part of the remaining excess.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L2("مبدأ العمل","Principle of work")+"</h2><p>"
    +L2("حين يترك سائل ساخن في وسط أبرد منه، يفقد الحرارة بمعدل يتناسب مع الفرق بين حرارته وحرارة الوسط، وهذا هو قانون نيوتن للتبريد. نتيجة ذلك أن فرق الحرارة يتناقص أسيًا مع الزمن: سريعًا في البداية ثم أبطأ فأبطأ كلما اقترب السائل من حرارة الوسط. وأخذ اللوغاريتم الطبيعي للفرق يفرد هذا الانحناء إلى خط مستقيم ميله ثابت هو سالب ثابت التبريد k، وثابت كل وعاء يلخص سطحه وعزله وجدرانه في رقم واحد تقيسه أنت من ميل خطك.","When a hot liquid is left in cooler surroundings, it loses heat at a rate proportional to the difference between its temperature and the ambient temperature. That is Newton's law of cooling. As a result the temperature excess decays exponentially with time: fast at first, then slower and slower as the liquid nears the ambient temperature. Taking the natural logarithm of the excess straightens this bend into a straight line whose constant slope is minus the cooling constant k, and the constant of each vessel sums up its surface, its insulation and its walls in one number that you measure from the slope of your line.")
    +'</p><div class="c2-formula" dir="ltr">T − Ta = (T0 − Ta) · e^(−k·t) · ln(T − Ta) = ln(T0 − Ta) − k·t · k = −slope</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred2]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred2"));};});
  syncGate();
}
function hide2(){
  ["exp2Method","exp2Objectives","exp2Principle","exp2Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted2(curN2())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c2-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is2()){
    var ok=!!PRED2;
    btn.disabled=!ok;btn.classList.toggle("c2-locked",!ok);
    var note=document.getElementById("exp2LockNote");
    if(note)note.textContent=ok
      ?L2("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L2("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted2(curN2())){btn.disabled=false;btn.classList.remove("c2-locked");}
}
function flashPred(){
  var p=document.getElementById("exp2Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c2-flash");void p.offsetWidth;p.classList.add("c2-flash");
}
function choosePred(i){
  PRED2={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred2=PRED2;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred2=PRED2;}catch(e){}
  render2();
}
function exFromBench2(b){
  try{
    if(window.ORB_LAB_2&&typeof window.ORB_LAB_2.extract==="function")return window.ORB_LAB_2.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp2Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[2]:null;}catch(e){}
  if(rep){try{rep.pred2={i:PRED2.i,correct:PRED2.correct,choiceAr:PRED2.choiceAr,choiceEn:PRED2.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred2=PRED2;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench2(s.bench);
      if(ex&&ex.ok){
        var vn=(typeof LANG!=="undefined"&&LANG==="en")?LAB_COOL_VESSELS[ex.vessel].en:LAB_COOL_VESSELS[ex.vessel].ar;
        meas=L2("نتيجتك المقاسة في الجلسة دي: ميل خط اللوغاريتم من صفوفك لوعاء "+vn+" جاء "+ex.slope.toFixed(4)+" لكل ثانية، فثابت التبريد الذي استخرجته k هو "+ex.k.toFixed(4)+" لكل ثانية مقابل المقبولة "+ex.kAcc.toFixed(4)+" لكل ثانية بنسبة خطأ "+ex.pctErr.toFixed(1)+"٪.",
          "Your measured outcome in this session: the slope of the logarithm line from your rows for the "+vn+" vessel came out as "+ex.slope.toFixed(4)+" per second, so your extracted cooling constant k is "+ex.k.toFixed(4)+" per second against the accepted "+ex.kAcc.toFixed(4)+" per second, a percentage error of "+ex.pctErr.toFixed(1)+"%.");
      }
    }
  }catch(e){}
  var verdict=PRED2.correct
    ?L2("والحكم على توقعك: اتفق مع طريقة الاستخراج فعلًا. تغيّر اللوغاريتم ‎-0.50 على مدى 125 ثانية يعطي ميلًا ‎-0.0040 لكل ثانية، وثابت التبريد هو سالب الميل، أي 0.0040 لكل ثانية.",
      "Verdict on your prediction: it agrees with the extraction method. A change of the logarithm of -0.50 over a span of 125 s gives a slope of -0.0040 per second, and the cooling constant is minus the slope, 0.0040 per second.")
    :PRED2.i===1
    ?L2("والحكم على توقعك: أخذت الميل نفسه ثابتًا للتبريد، لكن الميل سالب دائمًا لأن الفرق يتناقص، وثابت التبريد موجب بالتعريف: k يساوي سالب الميل، فمن ميل ‎-0.0040 يخرج k مساويًا 0.0040 لكل ثانية لا ‎-0.0040.",
      "Verdict on your prediction: you took the slope itself as the cooling constant, but the slope is always negative because the excess decays, and the cooling constant is positive by definition: k equals minus the slope, so a slope of -0.0040 gives k equal to 0.0040 per second, not -0.0040.")
    :L2("والحكم على توقعك: قلبت النسبة فخرج لك زمن لا ثابت تبريد. القيمة 250 ثانية هي الثابت الزمني، أي مقلوب k، وهو الزمن الذي ينخفض فيه الفرق إلى نحو 37٪ من قيمته. أما k فهو مقدار تغيّر اللوغاريتم على المدى الزمني: 0.50 على 125 يساوي 0.0040 لكل ثانية.",
      "Verdict on your prediction: you inverted the ratio and got a time, not a cooling constant. The value 250 s is the time constant, the reciprocal of k, the time in which the excess falls to about 37% of its value. The constant k is the size of the change of the logarithm over the time span: 0.50 over 125 is 0.0040 per second.");
  var div=document.createElement("div");
  div.className="c2-result";div.id="exp2Result";
  div.innerHTML="<b>"+L2("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED2.choiceEn:PRED2.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L2("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn2=btn.onclick;
    btn.onclick=function(){
      if(is2()&&!PRED2){flashPred();return;}
      var r=prevBtn2.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED2)LAB_SESSION.pred2=PRED2;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter2=enterLab;
    enterLab=function(){
      if(is2()&&!PRED2){try{render2();}catch(e){}flashPred();return;}
      return prevEnter2.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen2=openExp;
    openExp=function(n){
      var r=prevOpen2.apply(this,arguments);
      try{if(+n===2)render2();else hide2();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang2=applyLang;
    applyLang=function(l){
      var r=prevLang2.apply(this,arguments);
      try{if(is2())render2();else hide2();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp2=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp2.apply(this,arguments);
      try{if(exp&&exp.n===2&&PRED2)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is2())render2();}catch(e){}
})();
