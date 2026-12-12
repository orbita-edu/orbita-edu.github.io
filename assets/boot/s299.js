
"use strict";
/* =====================================================================
   Exp 17 ONLY (Lab System V2, twenty-fourth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED17=null;
var PRED_Q={
  ar:"على هذه المنصة رُكّبت مجموعة قيمها داخل شبكة توليد المنصة نفسها: R1 = 6.0 Ω وR2 = 4.0 Ω وR3 = 8.0 Ω، والمصدران المعلنان E1 = 12 V في الفرع الأيسر وE2 = 9 V في الفرع الأيمن. جلست فيشة الأميتر الرقمي في قطع الفرع الأوسط. ما القراءة التي تعرضها شاشته؟",
  en:"On this bench a set whose values lie inside the bench's own generator grid is fitted: R1 = 6.0 Ω, R2 = 4.0 Ω and R3 = 8.0 Ω, with the stated supplies E1 = 12 V in the left branch and E2 = 9 V in the right branch. The plug of the digital ammeter sits in the break of the middle branch. What does its display show?"};
var PRED_OPTS=[
  {ar:"الأميتر يعرض 1.44 A تقريبًا",en:"The ammeter shows about 1.44 A"},
  {ar:"الأميتر يعرض 1.04 A تقريبًا",en:"The ammeter shows about 1.04 A"},
  {ar:"الأميتر يعرض 0.92 A تقريبًا",en:"The ammeter shows about 0.92 A"}];
function L17(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is17(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===17&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[17]));}catch(e){return false;}}
function isConverted17(n){return n===11||n===12||n===16||n===17||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN17(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c17-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c17-opt'+(PRED17&&PRED17.i===i?" sel":"")+'" data-pred17="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L17("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L17("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c17-locknote" id="exp17LockNote"></p>';
}
function render17(){
  if(!is17()){hide17();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp17Method"),obj=mkCard("exp17Objectives"),princ=mkCard("exp17Principle"),pred=mkCard("exp17Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L17("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L17("لاحظ أجهزة المنصة: لوحة توصيل تحمل دائرة الحلقتين بين عقدتين، والمصدران معلنان أعلى اللوحة (E1 يساوي 12 V في الفرع الأيسر وE2 يساوي 9 V في الفرع الأيمن)، وقيم مقاومات المجموعة المركبة معلنة بجوار كل مقاومة، وأميتر رقمي بفيشة يجلس في قطع الفرع الذي يقيسه ويعرض تياره بدقة 0.02 A، وفولتميتر رقمي على الطاولة بسلكي اختبار يعرض الجهد عبر المقاومة المختارة بدقة 0.1 V، وصينية عليها ثلاث مجموعات مقاومات بقيم مختلفة.","Note the apparatus of the bench: a wired board carrying the two-loop circuit between two junctions, the two supplies stated at the top of the board (E1 of 12 V in the left branch and E2 of 9 V in the right branch), the resistor values of the fitted set stated beside each resistor, a plug-in digital ammeter that sits in the break of the branch it measures and shows its current at 0.02 A resolution, a digital voltmeter on the table whose two test leads show the voltage across the chosen resistor at 0.1 V resolution, and a tray of three resistor sets of different values.")+"</li>"
    +"<li>"+L17("الأميتر جالس عند البداية في قطع الفرع الأول وشاشته تعرض تياره: المس جسم الأميتر فيلتقط تياره المعروض في خانة الفرع الأول I1 أسفل المشهد.","The ammeter starts sitting in the break of the first branch, with its display showing its current: tap the ammeter body and it captures its displayed current into the branch 1 slot I1 below the scene.")+"</li>"
    +"<li>"+L17("المس زوج مقبس الفرع الأوسط على اللوحة فينتقل الأميتر إليه، والمس جسمه لالتقاط I2، ثم المس زوج مقبس الفرع الثالث والمس جسمه لالتقاط I3: لا تُسجل المجموعة ما لم تجلس الفيشة في الفروع الثلاثة كلها وتلتقط تيار كل فرع وهو جالس فيه.","Tap the socket pair of the middle branch on the board and the ammeter moves into it; tap its body to capture I2, then tap the third branch's socket pair and tap its body to capture I3: the set is not recorded unless the plug has sat in all three branches and each branch's current has been captured while it sat there.")+"</li>"
    +"<li>"+L17("المس جسم المقاومة الأولى على اللوحة فتنتقل أسلاك الفولتميتر عبرها، ثم المس جسم الفولتميتر لالتقاط جهدها V1 في خانته، وكرر مع المقاومة الوسطى لالتقاط V2 ثم مع الثالثة لالتقاط V3.","Tap the body of the first resistor on the board and the voltmeter's leads move across it, then tap the voltmeter body to capture its voltage V1 into its slot; repeat with the middle resistor to capture V2, then with the third to capture V3.")+"</li>"
    +"<li>"+L17("اضغط «تسجيل مجموعة القياس»: يظهر صف المجموعة في الجدول بقراءاتك الست الملتقطة وقيم مقاوماتها المعلنة ومسار الأميتر الذي قطعته فيها. ثم ركّب مجموعة أخرى من الصينية وكرر القياسات الست عليها، حتى تسجل مجموعتين كاملتين على مجموعتين مختلفتين على الأقل فتفتح لوحة الحكم.","Press «Record measurement set»: the set's row appears in the table with your six captured readings, its stated resistor values and the ammeter path you took through it. Then fit another set from the tray and repeat the six measurements on it, until at least two complete sets on two different sets are recorded and the verdict panel opens.")+"</li>"
    +"<li>"+L17("اقرأ حكمك من أرقامك في لوحة الحكم: لكل مجموعة فرق إغلاق قاعدة العقدة كنسبة من التيار الخارج، وفرق إغلاق كل حلقة كنسبة من جهد مصدرها، ومتوسط الفروق الثلاثة هو أساس نتيجتك، ثم اضغط زر الإنهاء لحفظها.","Read your verdict from your numbers in the verdict panel: for each set, the closure difference of the junction rule as a percentage of the leaving current, and the closure difference of each loop as a percentage of its supply voltage, and the mean of the three differences is the basis of your result; then press the finish button to save it.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L17("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L17("تتحقق من قاعدة العقدة بوصفها حفظًا للشحنة من قراءاتك: التياران I1 وI3 يدخلان العقدة العليا من الفرعين الخارجيين والتيار I2 يخرج منها عبر الفرع الأوسط، فمجموع الداخلين يساوي الخارج، وفرق الإغلاق بين طرفي القاعدة كما تحسبه من أرقامك كنسبة من التيار الخارج هو شهادة قياسك.","Verify the junction rule as charge conservation from your readings: the currents I1 and I3 enter the top junction from the two outer branches and the current I2 leaves it through the middle branch, so the sum of the entering currents equals the leaving current, and the closure difference between the two sides of the rule, as you compute it from your numbers as a percentage of the leaving current, is the certificate of your measurement.")+"</li>"
    +"<li>"+L17("تتحقق من قاعدتي الحلقتين بوصفهما حفظًا للطاقة من قراءاتك: في الحلقة اليسرى يعطي المصدر E1 طاقة تستهلكها المقاومتان R1 وR2 فيكون E1 يساوي V1 زائد V2، وفي الحلقة اليمنى يكون E2 يساوي V3 زائد V2، والمقاومة الوسطى R2 مشتركة بين الحلقتين وتحمل أكبر تيار فيهما، وفرق إغلاق كل حلقة كنسبة من جهد مصدرها.","Verify the two loop rules as energy conservation from your readings: in the left loop the supply E1 gives energy that the resistors R1 and R2 consume, so E1 equals V1 plus V2, and in the right loop E2 equals V3 plus V2, with the middle resistor R2 shared between the two loops and carrying the largest current in them, and the closure difference of each loop as a percentage of its supply voltage.")+"</li>"
    +"<li>"+L17("تشغّل المنصة بترتيبها وتحترم بواباتها: الفيشة تجلس في الفروع الثلاثة كلها بالتناوب قبل أي تسجيل لأن تيار فرع لا يُقرأ إلا والعداد جالس في قطعه، والقراءات الست تُلتقط من الشاشتين لا تُكتب بيدك، والحكم يحتاج مجموعتين على مجموعتين مختلفتين لأن قاعدة تُفحص على مجموعة واحدة قد تصادف الإغلاق، ودقة العدادين (0.02 A و0.1 V) هي التي تحدد الحجم الصادق لفروق الإغلاق: على كل المجموعات القابلة للتوليد لا يتجاوز فرق إغلاق العقدة 2.08٪ ولا إغلاق الحلقتين 0.83٪ و1.11٪.","Work the bench in its order and respect its gates: the plug sits in all three branches in turn before any recording, because a branch's current is read only while the meter sits in its break; the six readings are captured from the two displays, never typed by hand; the verdict needs sets on two different sets, because a rule checked on one set alone might close by luck; and the two meters' resolutions (0.02 A and 0.1 V) fix the honest size of the closure differences: over all generatable sets the junction closure never exceeds 2.08% and the two loop closures never exceed 0.83% and 1.11%.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L17("مبدأ العمل","Principle of work")+"</h2><p>"
    +L17("قانونا كيرشوف وجهان لقانوني حفظ أساسيين. قاعدة العقدة وجه لحفظ الشحنة: الشحنة لا تُخلق ولا تتراكم عند عقدة في دائرة مستقرة، فكل شحنة تدخل العقدة العليا في الثانية الواحدة من الفرعين الخارجيين يجب أن تخرج منها عبر الفرع الأوسط، أي إن I1 زائد I3 يساوي I2. وقاعدة الحلقة وجه لحفظ الطاقة: الشحنة التي تدور في حلقة مغلقة وتعود إلى نقطة بدايتها ينتهي رصيد طاقتها إلى الصفر، ففي الحلقة اليسرى E1 يساوي V1 زائد V2 وفي الحلقة اليمنى E2 يساوي V3 زائد V2. وهذه المنصة لا تعطيك القاعدتين جاهزتين: تلتقط التيارات والجهود الستة لكل مجموعة من شاشتي العدادين بنفسك، وتحسب المنصة من أرقامك أنت فروق إغلاق القواعد الثلاث كنسب مئوية، فمتوسطها هو قيمتك المستخرجة وشهادتك بيدك على أن الشحنة والطاقة محفوظتان.",
    "Kirchhoff's two rules are two faces of two basic conservation laws. The junction rule is the face of charge conservation: charge is neither created nor accumulated at a junction in a steady circuit, so every charge that enters the top junction in one second from the two outer branches must leave it through the middle branch, that is, I1 plus I3 equals I2. The loop rule is the face of energy conservation: a charge that travels around a closed loop and returns to its starting point ends with a zero energy balance, so in the left loop E1 equals V1 plus V2 and in the right loop E2 equals V3 plus V2. This bench does not hand you the two rules ready-made: you capture the six currents and voltages of each set from the two meter displays yourself, and the bench computes from your own numbers the closure differences of the three rules as percentages, whose mean is the value you extract and your own hand's certificate that charge and energy are conserved.")
    +'</p><div class="c17-formula" dir="ltr">I<sub>1</sub> + I<sub>3</sub> = I<sub>2</sub> &nbsp;&nbsp; , &nbsp;&nbsp; E<sub>1</sub> = V<sub>1</sub> + V<sub>2</sub> &nbsp;&nbsp; , &nbsp;&nbsp; E<sub>2</sub> = V<sub>3</sub> + V<sub>2</sub></div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred17]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred17"));};});
  syncGate();
}
function hide17(){
  ["exp17Method","exp17Objectives","exp17Principle","exp17Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted17(curN17())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c17-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is17()){
    var ok=!!PRED17;
    btn.disabled=!ok;btn.classList.toggle("c17-locked",!ok);
    var note=document.getElementById("exp17LockNote");
    if(note)note.textContent=ok
      ?L17("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L17("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted17(curN17())){btn.disabled=false;btn.classList.remove("c17-locked");}
}
function flashPred(){
  var p=document.getElementById("exp17Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c17-flash");void p.offsetWidth;p.classList.add("c17-flash");
}
function choosePred(i){
  PRED17={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred17=PRED17;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred17=PRED17;}catch(e){}
  render17();
}
function exFromRows17(rows){
  try{
    if(window.ORB_LAB_17&&typeof window.ORB_LAB_17.extract==="function")return window.ORB_LAB_17.extract(rows);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp17Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[17]:null;}catch(e){}
  if(rep){try{rep.pred17={i:PRED17.i,correct:PRED17.correct,choiceAr:PRED17.choiceAr,choiceEn:PRED17.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred17=PRED17;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&Array.isArray(s.rows)){
      var ex=exFromRows17(s.rows);
      if(ex&&ex.ok){
        meas=L17("نتيجتك المقاسة في الجلسة دي: سجلت "+ex.n+" مجموعات على "+ex.distinct+" من المجموعات المختلفة، فجاء متوسط إغلاق قاعدة العقدة من قراءاتك "+ex.meanJ.toFixed(1)+"٪، ومتوسط إغلاق الحلقة اليسرى "+ex.meanL1.toFixed(1)+"٪، ومتوسط إغلاق الحلقة اليمنى "+ex.meanL2.toFixed(1)+"٪، ومتوسط الفروق الثلاثة "+ex.meanAll.toFixed(1)+"٪ هو أساس نتيجتك، وكلها من قراءاتك الست الملتقطة لكل مجموعة من شاشتي العدادين بنفسك.",
          "Your measured outcome in this session: you recorded "+ex.n+" sets on "+ex.distinct+" different sets, and the mean closure of the junction rule from your readings came out as "+ex.meanJ.toFixed(1)+"%, the mean closure of the left loop as "+ex.meanL1.toFixed(1)+"%, and of the right loop as "+ex.meanL2.toFixed(1)+"%, and the mean of the three differences, "+ex.meanAll.toFixed(1)+"%, is the basis of your result, all of it from the six readings you captured for each set from the two meter displays yourself.");
      }
    }
  }catch(e){}
  var verdict=PRED17.correct
    ?L17("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. جهد العقدة العليا لهذه المجموعة 5.77 V، فيحمل الفرع الأيسر I1 يساوي (12 ناقص 5.77) على 6 أي 1.04 A، والفرع الأيمن I3 يساوي (9 ناقص 5.77) على 8 أي 0.40 A، وبقاعدة العقدة يحمل الفرع الأوسط مجموعهما: I2 يساوي 1.04 زائد 0.40 أي 1.44 A، وهو ما يعرضه الأميتر بدقته 0.02 A، وهو الحساب نفسه الذي تحسب به المنصة تياراتها المعروضة في كل مجموعة.",
      "Verdict on your prediction: it agrees with the law of the bench. The top junction voltage of this set is 5.77 V, so the left branch carries I1 equal to (12 minus 5.77) over 6, that is 1.04 A, and the right branch carries I3 equal to (9 minus 5.77) over 8, that is 0.40 A, and by the junction rule the middle branch carries their sum: I2 equals 1.04 plus 0.40, that is 1.44 A, which is what the ammeter shows at its 0.02 A resolution, the same computation by which the bench computes its displayed currents in every set.")
    :PRED17.i===1
    ?L17("والحكم على توقعك: 1.04 A هو تيار الفرع الأيسر وحده، وهو خطأ نسيان أن الفرع الأوسط لا يحمل تيار فرع واحد: التياران الخارجيان يدخلان العقدة العليا معًا، فالفرع الأوسط يحمل مجموعهما بقاعدة العقدة. جهد العقدة لهذه المجموعة 5.77 V، فالفرع الأيسر يحمل 1.04 A والفرع الأيمن يحمل I3 يساوي 0.40 A أيضًا، فيعرض الأميتر في الفرع الأوسط 1.04 زائد 0.40 أي 1.44 A.",
      "Verdict on your prediction: 1.04 A is the current of the left branch alone, the mistake of forgetting that the middle branch does not carry one branch's current: the two outer currents enter the top junction together, so the middle branch carries their sum by the junction rule. The junction voltage of this set is 5.77 V, so the left branch carries 1.04 A and the right branch also carries I3 equal to 0.40 A, and the ammeter in the middle branch shows 1.04 plus 0.40, that is 1.44 A.")
    :L17("والحكم على توقعك: 0.92 A تأتي من إسقاط المصدر الثاني E2 من الحساب: لو غذّى E1 العقدة وحده لكان جهدها 3.69 V ولحمل الفرع الأوسط 0.92 A. لكن المصدرين يغذيان العقدة معًا، فجهدها 5.77 V، والفرع الأيمن يضيف I3 يساوي 0.40 A إلى 1.04 A من الفرع الأيسر، فيعرض الأميتر في الفرع الأوسط مجموعهما 1.44 A. إسقاط مصدر من دائرة حلقتين هو إسقاط نصف القصة.",
      "Verdict on your prediction: 0.92 A comes from dropping the second supply E2 out of the computation: if E1 alone fed the junction, its voltage would be 3.69 V and the middle branch would carry 0.92 A. But the two supplies feed the junction together, so its voltage is 5.77 V, and the right branch adds I3 equal to 0.40 A to the 1.04 A of the left branch, and the ammeter in the middle branch shows their sum, 1.44 A. Dropping a supply from a two-loop circuit is dropping half the story.");
  var div=document.createElement("div");
  div.className="c17-result";div.id="exp17Result";
  div.innerHTML="<b>"+L17("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED17.choiceEn:PRED17.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L17("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn17=btn.onclick;
    btn.onclick=function(){
      if(is17()&&!PRED17){flashPred();return;}
      var r=prevBtn17.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED17)LAB_SESSION.pred17=PRED17;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter17=enterLab;
    enterLab=function(){
      if(is17()&&!PRED17){try{render17();}catch(e){}flashPred();return;}
      return prevEnter17.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen17=openExp;
    openExp=function(n){
      var r=prevOpen17.apply(this,arguments);
      try{if(+n===17)render17();else hide17();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang17=applyLang;
    applyLang=function(l){
      var r=prevLang17.apply(this,arguments);
      try{if(is17())render17();else hide17();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp17=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp17.apply(this,arguments);
      try{if(exp&&exp.n===17&&PRED17)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is17())render17();}catch(e){}
})();
