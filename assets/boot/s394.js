
"use strict";
/* =====================================================================
   Exp 56 ONLY (Lab System V2, forty-third conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED56=null;
var PRED_Q={
  ar:"مثال عددي على طريقة استخراج هذه المنصة نفسها: عينة مقاومتها العادية 3.00 Ω، وأعلى مقاومة سجلتها على الهضبة العادية 3.00 Ω وأدنى مقاومة سجلتها أسفل الانتقال 0.15 Ω، ونقطتاك المحيطتان بمنتصف الهبوط هما (87 K و2.70 Ω) و(92 K و0.60 Ω). ما الحرارة الحرجة التي يخرجها الاستيفاء الخطي بين نقطتيك؟",
  en:"A numerical example on this bench's own extraction method: a sample whose normal resistance is 3.00 ohm, the highest resistance you recorded on the normal plateau is 3.00 ohm and the lowest you recorded below the transition is 0.15 ohm, and your two points bracketing the midpoint of the drop are (87 K, 2.70 ohm) and (92 K, 0.60 ohm). What critical temperature does linear interpolation between your two points give?"};
var PRED_OPTS=[
  {ar:"نحو 89.7 K: منتصف الهبوط هو (3.00 زائد 0.15) على 2 أي 1.575 Ω، والاستيفاء بين نقطتيك يعطي 87 زائد (1.575 ناقص 2.70) في 5 على (0.60 ناقص 2.70)",en:"About 89.7 K: the midpoint of the drop is (3.00 plus 0.15) over 2, that is 1.575 ohm, and interpolation between your two points gives 87 plus (1.575 minus 2.70) times 5 over (0.60 minus 2.70)"},
  {ar:"نحو 89.5 K: الحرارة الحرجة هي منتصف حرارتي نقطتيك المحيطتين، أي (87 زائد 92) على 2",en:"About 89.5 K: the critical temperature is the midpoint of the temperatures of your two bracketing points, that is (87 plus 92) over 2"},
  {ar:"نحو 89.9 K: منتصف الهبوط هو نصف مقاومة الهضبة العادية وحدها، أي 1.50 Ω، والاستيفاء بين نقطتيك من هذا المنتصف",en:"About 89.9 K: the midpoint of the drop is half the normal plateau resistance alone, that is 1.50 ohm, and interpolation between your two points from that midpoint"}];
function L56(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is56(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===56&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[56]));}catch(e){return false;}}
function isConverted56(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===78||n===79||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===33||n===34||n===35||n===37||n===51||n===53||n===54||n===55||n===56||n===97||n===100||n===4||n===5||n===10;}
function curN56(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c56-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c56-opt'+(PRED56&&PRED56.i===i?" sel":"")+'" data-pred56="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L56("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L56("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c56-locknote" id="exp56LockNote"></p>';
}
function render56(){
  if(!is56()){hide56();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp56Method"),obj=mkCard("exp56Objectives"),princ=mkCard("exp56Principle"),pred=mkCard("exp56Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L56("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L56("لاحظ أجهزة المنصة: كريوستات فيه عينة سيراميكية فائقة التوصيل تقيسها أربعة مجسات وفوقها مغناطيس، وصمام مبرّد بعجلة على أنبوب التبريد تضغطها لفتحه وإغلاقه، وواجهة متحكم فيها مفتاح طاقة ومقبض حرارة دوّار تسحبه حول مركزه ونافذة قيمة مضبوطة ووسادتا خطوة ±1 K، وترمومتر زجاجي للحرارة الفعلية تدريجه من 0 إلى 130 K وأصغر قراءة فيه 1 K، ولوحة عدّاد هي الأومميتر في المرحلة الأولى ومجس المجال في الثانية. وعلى شرائح العينات ثلاث عينات A وB وC مقاومتها العادية ومجال مغناطيسها معلنان وحرارتها الحرجة هي المجهول، ولكل عينة صفوفها وقراءات مجسها ورسمها واستخراجها وحكمها المحفوظة، وإكمال عينة واحدة يحقق هدف التجربة.","Note the apparatus of the bench: a cryostat holding a ceramic superconducting sample measured by four probes with a magnet above it, a coolant valve whose wheel on the cooling pipe you tap to open and close it, and a controller front carrying a power rocker, a rotary temperature knob you drag around its centre, a setpoint window and two step pads of 1 K; a glass thermometer for the actual temperature, its scale running from 0 to 130 K with a least count of 1 K; and a meter panel that is the ohmmeter in stage one and the field probe in stage two. On the sample chips stand three samples, A, B and C, each with a stated normal resistance and magnet field and a critical temperature that is the unknown, each sample keeping its own preserved rows, probe readings, graph, extraction and verdict, and completing one sample achieves the goal of the experiment.")+"</li>"
    +"<li>"+L56("اختر عينة بشريحتها فوق المشهد ولاحظ مقاومتها العادية ومجال مغناطيسها المعلنين، ثم شغّل الطاقة بضغط مفتاح الطاقة على واجهة المتحكم وافتح صمام المبرّد بضغط عجلته على أنبوب التبريد: الحرارة الفعلية لا تتحرك نحو المضبوطة والطاقة مطفأة أو الصمام مغلق، والتسجيل مرفوض والطاقة مطفأة أو الحرارة غير مستقرة، وصفوفك محفوظة كما هي.","Choose a sample with its chip above the scene and note its stated normal resistance and magnet field, then switch the power on by tapping the power rocker on the controller front and open the coolant valve by tapping its wheel on the cooling pipe: the actual temperature cannot move towards the set value while the power is off or the valve is closed, recording is refused while the power is off or the temperature is unsettled, and your rows are kept as they are.")+"</li>"
    +"<li>"+L56("ابقَ في المرحلة الأولى وابدأ من 120 K: أدر مقبض الحرارة بسحبه حول مركزه حتى تقف القيمة المضبوطة في نافذة المتحكم على الحرارة التي تريدها، واضبطها بوسادتي الخطوة ±1 K (كل ضغطة تحرّك القيمة درجة واحدة وتُطبَّق لحظة الضغط نفسها) أو بأسهم لوحة المفاتيح، وانتظر حتى يستقر الترمومتر الزجاجي على القيمة المضبوطة تمامًا، واقرأ المقاومة على الأومميتر، وسجّل النقطة، فيُختم الصف بالحرارة الفعلية المستقرة والمقاومة المعروضة. انزل بخطوات واسعة وأنت بعيد عن الهبوط، وحين تبدأ المقاومة بالهبوط صغّر خطواتك إلى 1 أو 2 K وسجّل نقطتين على الأقل داخل الهبوط نفسه بحيث تحيط نقطتان بمنتصفه وبينهما 4 K على الأكثر، ثم أكمل أسفل منه حتى تستقر المقاومة عند الصفر، حتى ثماني نقاط على الأقل تمتد من الهضبة العادية فوق الانتقال إلى الصفر أسفله، وانتبه أن نقطة جديدة عند حرارة مسجلة تحل محل نقطة تلك الحرارة.","Stay in stage one and start at 120 K: rotate the temperature knob by dragging it around its centre until the setpoint in the controller window stands on the temperature you want, refine it with the two step pads, ±1 K (each tap moves the value by one degree and applies at the moment of the tap itself) or with the keyboard arrows, wait until the glass thermometer settles exactly on the setpoint, read the resistance on the ohmmeter, and record the point, so the row is stamped with the settled actual temperature and the displayed resistance. Come down in wide steps while you are far from the drop, and when the resistance starts to drop shrink your steps to 1 or 2 K and record at least two points inside the drop itself, so that two points bracket its midpoint at most 4 K apart, then continue below it until the resistance settles at zero, up to at least eight points spanning from the normal plateau above the transition to zero below it, noting that a new point at a recorded temperature replaces the point of that temperature.")+"</li>"
    +"<li>"+L56("راجع نقاطك من لوحة الجدول، وافتح لوحة الرسم والاستخراج: رسم مقاومتك مقابل الحرارة من صفوفك وخطوات الاستخراج بأرقامك، منتصف الهبوط بين أعلى مقاومة سجلتها وأدناها، والاستيفاء الخطي بين نقطتيك المحيطتين به، فتقرأ حرارتك الحرجة مقابل المقبولة لهذه العينة وفرقها بالكلفن ونسبة خطئك.","Review your points from the Table panel, and open the graph and extraction panel: the graph of your resistance against temperature from your rows and the extraction steps with your numbers, the midpoint of the drop between the highest and lowest resistances you recorded, and the linear interpolation between your two bracketing points, so you read your critical temperature against the accepted value of this sample, its difference in kelvin and your percentage error.")+"</li>"
    +"<li>"+L56("افتح المرحلة الثانية من شريحتها بعد اكتمال الأولى: سجّل قراءة مجس المجال عند حرارة فوق انتقالك بعشر درجات على الأقل، ثم برّد أسفل منه بعشر درجات على الأقل وسجّل القراءة الثانية، واحكم بنفسك من نسبة قراءتيك في لوحة الرسم والاستخراج: هل طُرد المجال؟ اختر حكمك ثم اضغط زر الإنهاء فيها، أو اختر عينة أخرى بشريحتها وقسها بالطريقة نفسها.","Open stage two from its chip once stage one is complete: record a field probe reading at a temperature at least ten degrees above your transition, then cool at least ten degrees below it and record the second reading, and judge from the ratio of your two readings in the graph and extraction panel: was the field expelled? Choose your verdict, then press the finish button in that panel, or choose another sample with its chip and measure it in the same way.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L56("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L56("تفهم أن الانتقال إلى الموصلية الفائقة حاد: المقاومة لا تتناقص تدريجيًا بل تنهار إلى الصفر التام عبر درجات قليلة، ونقطة منتصف هبوط منحنى مقاومتك الذي رسمته بنفسك هي التعريف العملي للحرارة الحرجة التي تقيسها.","Understand that the transition into superconductivity is sharp: the resistance does not fade gradually but collapses to exactly zero across only a few degrees, and the midpoint of the drop of your own resistance curve, which you plotted yourself, is the working definition of the critical temperature you measure.")+"</li>"
    +"<li>"+L56("تميّز الموصل الفائق عن الموصل المثالي: عديم المقاومة المثالي يجمّد المجال الذي كان داخله، أما الفائق فيطرده طردًا نشطًا مهما كان تاريخه، وهذا الطرد، تأثير مايسنر، هو ما يحمل المغناطيس الطافي والدليل الأعمق على الحالة الفائقة.","Distinguish a superconductor from a perfect conductor: a perfect conductor of zero resistance freezes in the field that was inside it, while a superconductor expels it actively whatever its history, and that expulsion, the Meissner effect, is what carries the levitating magnet and is the deeper evidence of the superconducting state.")+"</li>"
    +"<li>"+L56("تقيس بانضباط المنصة: التسجيل بالحرارة الفعلية المستقرة على الترمومتر وحدها لا بالقيمة المضبوطة، والخطوات الدقيقة عبر الهبوط نفسه هي ما يثبّت نقطة المنتصف، وحكم الطرد حكم نسبي يحتاج قراءتي المجس معًا فوق الانتقال وأسفله.","Measure with the discipline of the bench: recording uses the settled actual temperature on the thermometer alone, not the setpoint; the fine steps across the drop itself are what pin the midpoint; and the expulsion verdict is a relative judgment needing both probe readings together, above the transition and below it.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L56("مبدأ العمل","Principle of work")+"</h2><p>"
    +L56("تحت حرارة حرجة حادة تدخل مواد معينة حالة كمومية جماعية مقاومتها صفر تمامًا، لا صغيرة: تيار يجري فيها بلا مصدر ولا يتبدد. والانتقال يحدث عبر درجات قليلة فقط، لذلك تُعرَّف الحرارة الحرجة عمليًا بنقطة منتصف هبوط المقاومة، وهي ما تستخرجه هنا بالاستيفاء الخطي بين نقطتيك المحيطتين بمنتصف هبوط منحنى قراءاتك، بين أعلى مقاومة سجلتها على الهضبة العادية وأدنى مقاومة سجلتها أسفل الانتقال. لكن المقاومة الصفرية ليست القصة كلها: موصل مثالي عديم المقاومة يجمّد المجال المغناطيسي الذي كان داخله حين بُرّد، أما الموصل الفائق فيطرد المجال من داخله طردًا نشطًا مهما كان تاريخه، بتيارات سطحية تلغي المجال الداخلي، وهذا هو تأثير مايسنر، وهو ما يرفع المغناطيس فوق العينة حين تبرد تحت حرارتها الحرجة. ولذلك لا تكتمل التجربة بالمنحنى وحده: قراءة مجس المجال فوق الانتقال تُظهر المجال مخترقًا العينة، وقراءته أسفل منه تهبط إلى نسبة ضئيلة منها، ونسبة القراءتين التي تقيسهما بنفسك هي حكمك على الطرد.","Below a sharp critical temperature certain materials enter a collective quantum state whose resistance is exactly zero, not merely small: a current runs in them with no source and does not dissipate. The transition happens across only a few degrees, so the critical temperature is defined in practice by the midpoint of the resistance drop, which is what you extract here by linear interpolation between your two points bracketing the midpoint of the drop of your own readings curve, between the highest resistance you recorded on the normal plateau and the lowest you recorded below the transition. But zero resistance is not the whole story: a perfect conductor of zero resistance freezes in the magnetic field that was inside it when it was cooled, while a superconductor expels the field from its interior actively whatever its history, by surface currents that cancel the interior field, and this is the Meissner effect, what lifts the magnet above the sample once it cools below its critical temperature. That is why the curve alone does not complete the experiment: the field probe reading above the transition shows the field penetrating the sample, and its reading below falls to a tiny ratio of it, and the ratio of the two readings you measure yourself is your judgment on the expulsion.")
    +'</p><div class="c56-formula" dir="ltr">R(Tc) = Rn / 2 · B inside = 0 (T &lt; Tc)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred56]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred56"));};});
  syncGate();
}
function hide56(){
  ["exp56Method","exp56Objectives","exp56Principle","exp56Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted56(curN56())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c56-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is56()){
    var ok=!!PRED56;
    btn.disabled=!ok;btn.classList.toggle("c56-locked",!ok);
    var note=document.getElementById("exp56LockNote");
    if(note)note.textContent=ok
      ?L56("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L56("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted56(curN56())){btn.disabled=false;btn.classList.remove("c56-locked");}
}
function flashPred(){
  var p=document.getElementById("exp56Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c56-flash");void p.offsetWidth;p.classList.add("c56-flash");
}
function choosePred(i){
  PRED56={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred56=PRED56;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred56=PRED56;}catch(e){}
  render56();
}
function exFromBench56(b){
  try{
    if(window.ORB_LAB_56&&typeof window.ORB_LAB_56.extract==="function")return window.ORB_LAB_56.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp56Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[56]:null;}catch(e){}
  if(rep){try{rep.pred56={i:PRED56.i,correct:PRED56.correct,choiceAr:PRED56.choiceAr,choiceEn:PRED56.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred56=PRED56;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench56(s.bench);
      if(ex&&ex.ok){
        meas=L56("نتيجتك المقاسة في الجلسة دي: على العينة "+ex.sampleName+" جاءت حرارتك الحرجة من نقطة منتصف هبوط منحنى قراءاتك "+ex.tcHat.toFixed(1)+" K مقابل المقبولة "+ex.accepted+" K بنسبة خطأ "+ex.err.toFixed(1)+"٪، من "+ex.rows+" نقطة سجلتها بنفسك عبر الانتقال، وقراءة مجسك فوق الانتقال "+ex.hiB+" mT عند "+ex.hiT+" K وأسفله "+ex.loB+" mT عند "+ex.loT+" K، أي "+(ex.ratio*100).toFixed(1)+"٪ فقط، وحكمك على الطرد كان "+(ex.vOk?"صحيحًا":"مخالفًا لقراءتيك")+".",
          "Your measured outcome in this session: on sample "+ex.sampleName+" your critical temperature from the midpoint of the drop of your own readings curve came out as "+ex.tcHat.toFixed(1)+" K against the accepted "+ex.accepted+" K, a percentage error of "+ex.err.toFixed(1)+"%, from "+ex.rows+" points you recorded yourself across the transition, and your probe reading above the transition was "+ex.hiB+" mT at "+ex.hiT+" K and below it "+ex.loB+" mT at "+ex.loT+" K, only "+(ex.ratio*100).toFixed(1)+"%, and your expulsion verdict was "+(ex.vOk?"correct":"against your own readings")+".");
      }
    }
  }catch(e){}
  var verdict=PRED56.correct
    ?L56("والحكم على توقعك: اتفق مع طريقة الاستخراج فعلًا. منتصف الهبوط بين أعلى مقاومة سجلتها وأدناها هو (3.00 زائد 0.15) على 2 أي 1.575 Ω، والاستيفاء الخطي بين (87 K و2.70 Ω) و(92 K و0.60 Ω) يعطي نحو 89.7 K.",
      "Verdict on your prediction: it agrees with the extraction method. The midpoint of the drop between the highest and lowest resistances you recorded is (3.00 plus 0.15) over 2, that is 1.575 ohm, and linear interpolation between (87 K, 2.70 ohm) and (92 K, 0.60 ohm) gives about 89.7 K.")
    :PRED56.i===1
    ?L56("والحكم على توقعك: أخذت منتصف الحرارة بين نقطتيك، لكن المنتصف في هذه الطريقة منتصف في المقاومة لا في الحرارة: منتصف الهبوط (3.00 زائد 0.15) على 2 أي 1.575 Ω، ومكانه على الخط بين نقطتيك يعطي نحو 89.7 K لا 89.5 K، لأن نقطتيك ليستا متناظرتين حول المنتصف.",
      "Verdict on your prediction: you took the midpoint in temperature between your two points, but the midpoint in this method is a midpoint in resistance, not in temperature: the midpoint of the drop is (3.00 plus 0.15) over 2, that is 1.575 ohm, and its place on the line between your two points gives about 89.7 K, not 89.5 K, because your two points are not symmetric around the midpoint.")
    :L56("والحكم على توقعك: نصّفت مقاومة الهضبة وحدها ونسيت أدنى مقاومة سجلتها أسفل الانتقال. منتصف الهبوط بين الأعلى والأدنى معًا: (3.00 زائد 0.15) على 2 أي 1.575 Ω لا 1.50 Ω، والاستيفاء بين نقطتيك يعطي نحو 89.7 K لا 89.9 K.",
      "Verdict on your prediction: you halved the plateau resistance alone and forgot the lowest resistance you recorded below the transition. The midpoint of the drop is between the highest and the lowest together: (3.00 plus 0.15) over 2, that is 1.575 ohm, not 1.50 ohm, and interpolation between your two points gives about 89.7 K, not 89.9 K.");
  var div=document.createElement("div");
  div.className="c56-result";div.id="exp56Result";
  div.innerHTML="<b>"+L56("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED56.choiceEn:PRED56.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L56("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn56=btn.onclick;
    btn.onclick=function(){
      if(is56()&&!PRED56){flashPred();return;}
      var r=prevBtn56.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED56)LAB_SESSION.pred56=PRED56;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter56=enterLab;
    enterLab=function(){
      if(is56()&&!PRED56){try{render56();}catch(e){}flashPred();return;}
      return prevEnter56.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen56=openExp;
    openExp=function(n){
      var r=prevOpen56.apply(this,arguments);
      try{if(+n===56)render56();else hide56();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang56=applyLang;
    applyLang=function(l){
      var r=prevLang56.apply(this,arguments);
      try{if(is56())render56();else hide56();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp56=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp56.apply(this,arguments);
      try{if(exp&&exp.n===56&&PRED56)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is56())render56();}catch(e){}
})();
