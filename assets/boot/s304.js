
"use strict";
/* =====================================================================
   Exp 18 ONLY (Lab System V2, twenty-fifth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED18=null;
var PRED_Q={
  ar:"على هذه المنصة رُكّب إعداد اللوحين المتوازيين بجهد مصدر معلن داخل شبكة توليد المنصة نفسها: Vs = 10 V، واللوح الأيسر عند صفر فولت والجهد يرتفع خطيًا عبر الورقة حتى اللوح الأيمن. ضغطت طرف المجس على نقطة المركز (0، 0) في منتصف الورقة تمامًا. ما القراءة التي تعرضها شاشة الفولتميتر الرقمي؟",
  en:"On this bench the parallel plates configuration is fitted, with a stated supply inside the bench's own generator grid: Vs = 10 V, the left plate at zero volts and the potential rising linearly across the sheet to the right plate. You pressed the probe tip onto the centre point (0, 0), exactly in the middle of the sheet. What does the digital voltmeter's display show?"};
var PRED_OPTS=[
  {ar:"الفولتميتر يعرض 5.0 V تقريبًا",en:"The voltmeter shows about 5.0 V"},
  {ar:"الفولتميتر يعرض 10.0 V تقريبًا",en:"The voltmeter shows about 10.0 V"},
  {ar:"الفولتميتر يعرض 0.0 V تقريبًا",en:"The voltmeter shows about 0.0 V"}];
function L18(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is18(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===18&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[18]));}catch(e){return false;}}
function isConverted18(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN18(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c18-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c18-opt'+(PRED18&&PRED18.i===i?" sel":"")+'" data-pred18="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L18("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L18("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c18-locknote" id="exp18LockNote"></p>';
}
function render18(){
  if(!is18()){hide18();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp18Method"),obj=mkCard("exp18Objectives"),princ=mkCard("exp18Principle"),pred=mkCard("exp18Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L18("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L18("لاحظ أجهزة المنصة: ورقة موصلة على لوحتها مطبوع عليها شبكة سنتيمترية (الأعمدة من ناقص 4 إلى موجب 4 سم والصفوف من ناقص 3 إلى موجب 3 سم)، وصينية أعلى المشهد عليها ثلاث بطاقات إعدادات مجال: قطبين نقطيين عند طرفي المحور الأفقي أو لوحين متوازيين عند الجانبين، وجهد مصدر كل إعداد معلن على بطاقته، ومصدر تيار مستمر بشاشة رقمية، وفولتميتر رقمي على الطاولة موصول بمجس متحرك له حالة تلامس، وشرائح أهداف أسفل المشهد، وقسم استخراج فيه مقياس سنتيمتري بمؤشرين قابلين للسحب.","Note the apparatus of the bench: a conductive sheet on its board with a printed centimetre grid (columns from -4 to +4 cm and rows from -3 to +3 cm), a tray at the top of the scene with three field configuration cards, two point electrodes at the ends of the horizontal axis or two parallel plates at the sides, with each configuration's stated supply voltage written on its card, a DC supply with a digital display, a digital voltmeter on the table wired to a movable probe that has a contact state, target chips below the scene, and an extraction section with a centimetre scale carrying two draggable cursors.")+"</li>"
    +"<li>"+L18("اختر جهدًا مستهدفًا من الشرائح أسفل المشهد، وهو الجهد الذي ستتعقب خط تساويه نقطة بعد نقطة.","Choose a target potential from the chips below the scene: it is the potential whose equipotential line you will trace point by point.")+"</li>"
    +"<li>"+L18("المجس يبدأ مرفوعًا عن الورقة وشاشة الفولتميتر عند الصفر: اضغط نقطة على الشبكة فيتحرك المجس إليها وهو مرفوع، ثم اضغط مقبض المجس نفسه في المشهد لينزل طرفه على الورقة عند تلك النقطة، واقرأ جهد النقطة على شاشة الفولتميتر الرقمي لأقرب 0.1 فولت.","The probe starts lifted off the sheet with the voltmeter display at zero: tap a point on the grid and the probe moves to it while lifted, then tap the handle of the probe itself in the scene so its tip presses onto the sheet at that point, and read the point's potential on the digital voltmeter's display to the nearest 0.1 V.")+"</li>"
    +"<li>"+L18("اضغط «تسجيل النقطة»: يلتقط الزر الجهد المعروض على الشاشة في تلك اللحظة، فإن طابق الهدف تمامًا سُجّلت النقطة في أثر الهدف وظهرت على الخريطة، وإلا أخبرتك المنصة بجهد النقطة الحقيقي لتواصل الجسّ. ارفع المجس بضغطة ثانية على مقبضه قبل تحريكه إلى النقطة التالية، وواصل حتى تجمع ثلاث نقاط على الأقل لهذا الهدف فيكتمل أثره.","Press «Record point»: the button captures the potential shown on the display at that instant; if it equals the target exactly, the point is recorded in the target's trace and appears on the map, and if not, the bench tells you the true potential of the point so you can keep probing. Lift the probe with a second tap on its handle before moving it to the next point, and continue until you have collected at least three points for this target, completing its trace.")+"</li>"
    +"<li>"+L18("كرر العمل مع جهد مستهدف ثانٍ على الأقل حتى يكتمل أثران أو أكثر على الإعداد المركب، فيفتح قسم استخراج المجال. إكمال أي إعداد واحد من الإعدادات الثلاثة يحقق هدف التجربة، ولكل إعداد آثاره واستخراجه المحفوظة عند التبديل.","Repeat the work with at least a second target potential until two or more traces are complete on the fitted configuration, and the field extraction section opens. Completing any one of the three configurations achieves the goal of the experiment, and each configuration keeps its own traces and extraction when you switch.")+"</li>"
    +"<li>"+L18("في قسم الاستخراج: اختر أثرين متجاورين مكتملين، واسحب مؤشرَي مقياس السنتيمتر حتى يقف المؤشر الأخضر المزرقّ عند موضع نقطة الأثر الأول على المحور المركزي والمؤشر الكهرماني عند موضع نقطة الأثر الثاني كما تعلّمهما العلامتان فوق المقياس، ثم اضغط «حساب شدة المجال»: تحسب المنصة E من فرق الجهد بين هدفيك والمسافة التي وقف عندها مؤشراك، وتقارنها بالمجال المركزي المقبول لإعدادك ونسبة خطئك، ثم اضغط زر الإنهاء لحفظ نتيجتك.","In the extraction section: choose two neighbouring completed traces, and drag the two cursors of the centimetre scale until the teal cursor stands at the position of the first trace's central axis point and the amber cursor at the second trace's, as the markers above the scale show them, then press «Compute the field strength»: the bench works out E from the potential difference between your two targets and the separation your cursors stand at, and compares it with the accepted central field of your configuration and your percentage error; then press the finish button to save your result.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L18("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L18("تبني خريطة تساوي جهد بصدق من قراءاتك: النقطة لا تدخل أثر هدف إلا إذا كان جهدها المعروض على شاشة الفولتميتر مساويًا للهدف تمامًا، فكل نقطة على خريطتك قراءة أخذتها بنفسك على الشاشة لا موضع قدّرته، ولهذا لا تتقاطع خطوط تساوي الجهد أبدًا لأن للنقطة الواحدة جهدًا واحدًا.","Build an equipotential map honestly from your readings: a point enters a target's trace only when its potential, as shown on the voltmeter's display, equals the target exactly, so every point on your map is a reading you took yourself on the display, not a position you guessed, and that is why equipotential lines never cross: one point carries one potential.")+"</li>"
    +"<li>"+L18("تستخرج شدة المجال من خريطتك أنت: بين أثرين متجاورين على المحور المركزي تساوي شدة المجال فرق الجهد بينهما مقسومًا على المسافة بين نقطتيهما على المحور، والمسافة تقرؤها من موضعي مؤشرين وضعتهما بيدك على مقياس السنتيمتر (أصغر تدريج 0.5 سم)، فتفهم لماذا يعني تقارب الخطوط مجالًا أقوى وتباعدها مجالًا أضعف، ولماذا تعامد خطوط تساوي الجهد خطوط المجال في كل نقطة.","Extract the field strength from your own map: between two neighbouring traces on the central axis the field strength equals the potential difference between them divided by the distance between their axis points, and the distance is read from the positions of two cursors you placed by hand on the centimetre scale (least count 0.5 cm), so you understand why crowded lines mean a stronger field and spread lines a weaker one, and why equipotential lines meet field lines at right angles at every point.")+"</li>"
    +"<li>"+L18("تشغّل المنصة بترتيبها وتحترم بواباتها: المجس يتحرك وهو مرفوع فقط ولا تُسجَّل نقطة إلا وهو ملامس، والأثر يحتاج ثلاث نقاط على الأقل، والاستخراج يحتاج أثرين مكتملين، ودقة الفولتميتر 0.1 فولت هي التي تجعل هذه المنصة دقيقة بالبناء: على كل الإعدادات القابلة للتوليد يعيد حساب E من أثرين مكتملين المجال المركزي المقبول بنسبة خطأ صفر بالمئة لقراءات مثالية.","Work the bench in its order and respect its gates: the probe moves only while lifted and a point is recorded only while it is in contact, a trace needs at least three points, the extraction needs two completed traces, and the voltmeter's 0.1 V resolution is what makes this bench exact by construction: over every generatable configuration, computing E from two completed traces reproduces the accepted central field with zero percent error for perfect readings.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L18("مبدأ العمل","Principle of work")+"</h2><p>"
    +L18("الجهد الكهربائي عند نقطة هو الطاقة الكامنة لوحدة الشحنة عندها، والمجال الكهربائي هو مدى سرعة تغيّر هذا الجهد من مكان إلى آخر. وخط تساوي الجهد هو الخط الذي يبقى الجهد ثابتًا على كل نقطة فيه، فلا يُبذل شغل في تحريك شحنة على امتداده، وهو يعامد خطوط المجال في كل نقطة لأن المجال يشير دائمًا في اتجاه أسرع انخفاض للجهد. فإذا رسمت خطوط تساوي الجهد على ورقة موصلة بمجس وفولتميتر حصلت على خريطة المجال كله من غير أن تقيس المجال نفسه مباشرة: بين خطين متجاورين تساوي شدة المجال فرق الجهد بينهما مقسومًا على المسافة بينهما. وهذه المنصة لا تعطيك الخريطة جاهزة: تجسّ النقاط نقطة بعد نقطة وتقرأ جهد كل منها على الشاشة بنفسك، فلا يدخل أثرًا إلا ما طابق هدفه تمامًا، ثم تقف بمؤشريك عند نقطتي أثرين متجاورين على المحور المركزي، فتأتي شدة مجالك من فرق جهد هدفيك والمسافة التي وقفت عندها بيدك.",
    "The electric potential at a point is the potential energy per unit charge there, and the electric field is how fast that potential changes from place to place. An equipotential line is a line along which the potential stays constant at every point, so no work is done moving a charge along it, and it meets the field lines at right angles at every point because the field always points in the direction of the steepest fall of potential. So if you trace the equipotentials on a conductive sheet with a probe and a voltmeter, you obtain a map of the whole field without ever measuring the field itself directly: between two neighbouring lines the field strength equals the potential difference between them divided by the distance between them. This bench does not hand you the map ready-made: you probe the points one by one and read the potential of each on the display yourself, so nothing enters a trace except what matches its target exactly, then you stand your two cursors at the axis points of two neighbouring traces, and your field strength comes from the potential difference of your two targets and the separation you stood at by hand.")
    +'</p><div class="c18-formula" dir="ltr">E = &Delta;V / &Delta;x</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred18]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred18"));};});
  syncGate();
}
function hide18(){
  ["exp18Method","exp18Objectives","exp18Principle","exp18Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted18(curN18())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c18-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is18()){
    var ok=!!PRED18;
    btn.disabled=!ok;btn.classList.toggle("c18-locked",!ok);
    var note=document.getElementById("exp18LockNote");
    if(note)note.textContent=ok
      ?L18("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L18("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted18(curN18())){btn.disabled=false;btn.classList.remove("c18-locked");}
}
function flashPred(){
  var p=document.getElementById("exp18Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c18-flash");void p.offsetWidth;p.classList.add("c18-flash");
}
function choosePred(i){
  PRED18={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred18=PRED18;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred18=PRED18;}catch(e){}
  render18();
}
function exFromBench18(b){
  try{
    if(window.ORB_LAB_18&&typeof window.ORB_LAB_18.extract==="function")return window.ORB_LAB_18.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp18Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[18]:null;}catch(e){}
  if(rep){try{rep.pred18={i:PRED18.i,correct:PRED18.correct,choiceAr:PRED18.choiceAr,choiceEn:PRED18.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred18=PRED18;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench18(s.bench);
      if(ex&&ex.ok&&ex.doneCfg&&ex.doneCfg.eRes){
        var r=ex.doneCfg.eRes,dc=ex.doneCfg;
        meas=L18("نتيجتك المقاسة في الجلسة دي: أكملت "+dc.done+" آثار على الإعداد "+(dc.ix+1)+" من "+dc.points+" نقطة سجلتها بنفسك على شاشته، فجاءت شدة مجالك E تساوي "+r.E.toFixed(1)+" فولت/م من فرق جهد "+r.dV.toFixed(1)+" فولت ومسافة "+r.dx.toFixed(1)+" سم وقفت عندها بمؤشريك على مقياس السنتيمتر، بنسبة خطأ "+r.pctErr.toFixed(1)+"٪ مقابل المجال المركزي المقبول لإعدادك.",
          "Your measured outcome in this session: you completed "+dc.done+" traces on configuration "+(dc.ix+1)+" from "+dc.points+" points you recorded yourself on its sheet, and your field strength came out as E = "+r.E.toFixed(1)+" V/m from a potential difference of "+r.dV.toFixed(1)+" V and a separation of "+r.dx.toFixed(1)+" cm that you stood at with your two cursors on the centimetre scale, a percentage error of "+r.pctErr.toFixed(1)+"% against the accepted central field of your configuration.");
      }
    }
  }catch(e){}
  var verdict=PRED18.correct
    ?L18("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. على اللوحين يرتفع الجهد خطيًا من صفر عند اللوح الأيسر إلى جهد المصدر عند اللوح الأيمن، V(x) تساوي Vs/2 زائد Vs في x على 10، فعند المركز x يساوي صفرًا يكون الجهد نصف المصدر تمامًا: 5.0 V، وهو ما يعرضه الفولتميتر بدقته 0.1 V، وهو القانون نفسه الذي تحسب به المنصة جهد كل نقطة في هندسة اللوحين.",
      "Verdict on your prediction: it agrees with the law of the bench. On the plates the potential rises linearly from zero at the left plate to the supply voltage at the right plate, V(x) equals Vs/2 plus Vs times x over 10, so at the centre, x equal to zero, the potential is exactly half the supply: 5.0 V, which is what the voltmeter shows at its 0.1 V resolution, the same law by which the bench computes the potential of every point in the plates geometry.")
    :PRED18.i===1
    ?L18("والحكم على توقعك: 10.0 V هو جهد المصدر كله، وهو خطأ قراءة قيمة المصدر بدل جهد النقطة: الجهد لا يبلغ جهد المصدر إلا عند اللوح الأيمن نفسه، وبين اللوحين يرتفع خطيًا من صفر عند الأيسر، فنقطة المركز في منتصف الطريق تأخذ نصف القيمة: 5.0 V، وهو ما يعرضه الفولتميتر حين يلامس المجس المركز.",
      "Verdict on your prediction: 10.0 V is the whole supply voltage, the mistake of reading the supply's value instead of the point's potential: the potential reaches the supply voltage only at the right plate itself, and between the plates it rises linearly from zero at the left one, so the centre point, halfway along, takes half the value: 5.0 V, which is what the voltmeter shows when the probe touches the centre.")
    :L18("والحكم على توقعك: 0.0 V هو جهد اللوح الأيسر وحده، وهو خطأ الظن أن منتصف المسافة يعني جهدًا صفريًا: الصفر عند اللوح الأيسر فقط، والجهد يرتفع بانتظام كلما ابتعدت عنه، فعند المركز يبلغ نصف جهد المصدر: 5.0 V. وانعدام الجهد عند نقطة شيء وانعدام المجال عندها شيء آخر تمامًا: المجال بين اللوحين منتظم ولا ينعدم في أي نقطة بينهما.",
      "Verdict on your prediction: 0.0 V is the potential of the left plate alone, the mistake of thinking that the middle of the distance means a zero potential: zero is at the left plate only, and the potential rises steadily as you move away from it, reaching half the supply voltage at the centre: 5.0 V. And a zero potential at a point is something quite different from a zero field there: the field between the plates is uniform and vanishes at no point between them.");
  var div=document.createElement("div");
  div.className="c18-result";div.id="exp18Result";
  div.innerHTML="<b>"+L18("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED18.choiceEn:PRED18.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L18("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn18=btn.onclick;
    btn.onclick=function(){
      if(is18()&&!PRED18){flashPred();return;}
      var r=prevBtn18.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED18)LAB_SESSION.pred18=PRED18;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter18=enterLab;
    enterLab=function(){
      if(is18()&&!PRED18){try{render18();}catch(e){}flashPred();return;}
      return prevEnter18.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen18=openExp;
    openExp=function(n){
      var r=prevOpen18.apply(this,arguments);
      try{if(+n===18)render18();else hide18();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang18=applyLang;
    applyLang=function(l){
      var r=prevLang18.apply(this,arguments);
      try{if(is18())render18();else hide18();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp18=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp18.apply(this,arguments);
      try{if(exp&&exp.n===18&&PRED18)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is18())render18();}catch(e){}
})();
