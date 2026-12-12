
"use strict";
/* =====================================================================
   Exp 35 ONLY (Lab System V2, thirty-seventh conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED35=null;
var PRED_Q={
  ar:"علّمت المنصة من نقاطك قمّتي تيار متتاليتين عند جهدي تسريع 5.3 V و10.2 V، وبينهما هبوط حقيقي في التيار. ما طاقة إثارة ذرة الزئبق التي تستخرجها من هاتين القمّتين؟",
  en:"The bench marked two successive current peaks from your points at accelerating voltages of 5.3 V and 10.2 V, with a real dip in the current between them. What excitation energy of the mercury atom do you extract from these two peaks?"};
var PRED_OPTS=[
  {ar:"نحو 4.9 eV: التباعد بين القمّتين 10.2 ناقص 5.3 يساوي 4.9 V، وهو طاقة الإثارة بالإلكترون فولت",en:"About 4.9 eV: the spacing between the peaks, 10.2 minus 5.3, is 4.9 V, which is the excitation energy in electron volts"},
  {ar:"نحو 5.3 eV: موضع القمة الأولى نفسه هو جهد الإثارة الذي تقرأه من المنحنى",en:"About 5.3 eV: the position of the first peak itself is the excitation voltage you read from the curve"},
  {ar:"نحو 5.1 eV: القمة الثانية عند ضعف جهد الإثارة، فنصف موضعها 10.2 على 2 هو طاقة الإثارة",en:"About 5.1 eV: the second peak sits at twice the excitation voltage, so half its position, 10.2 over 2, is the excitation energy"}];
function L35(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is35(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===35&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[35]));}catch(e){return false;}}
function isConverted35(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===78||n===79||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===33||n===34||n===35||n===97||n===100||n===4||n===5||n===10;}
function curN35(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c35-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c35-opt'+(PRED35&&PRED35.i===i?" sel":"")+'" data-pred35="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L35("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L35("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c35-locknote" id="exp35LockNote"></p>';
}
function render35(){
  if(!is35()){hide35();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp35Method"),obj=mkCard("exp35Objectives"),princ=mkCard("exp35Principle"),pred=mkCard("exp35Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L35("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L35("لاحظ أجهزة المنصة: صينية عليها ثلاث عينات أنابيب زئبق موسومة A وB وC بتيارات ذروة معلنة 9 و11 و13 µA، وفرن فيه الأنبوبة الزجاجية بكاثود وشبكة تسريع ومجمّع وملف سخّان تضغط جسم الفرن لتبديله، ومصدر تسريع مقبضه على شبكة 0.1 V من صفر إلى 15 V ومفتاحه المتأرجح للطاقة، وفولتميتر تناظري مداه 3 V أو 15 V، وعدّاد تيار مجمّع رقمي أصغر تدريج فيه 0.01 µA. جهد تلامس كل عينة مخفي ويزيح قممها كلها معًا.","Note the apparatus of the bench: a tray with three mercury tube samples labelled A, B and C at stated peak currents of 9, 11 and 13 µA; an oven holding the glass tube with a cathode, an accelerating grid, a collector and a heater coil whose body you tap to switch it; an accelerating supply whose knob moves on a 0.1 V grid from zero to 15 V with a rocker for power; an analog voltmeter of range 3 V or 15 V; and a digital collector current meter of least count 0.01 µA. The contact voltage of every sample is hidden and shifts all its peaks together.")+"</li>"
    +"<li>"+L35("ركّب عينة بضغطها على الصينية، وشغّل الطاقة من مفتاح مصدر التسريع، وتأكد أن سخّان الفرن يعمل واضغط جسم الفرن لتبديله إن كان مطفأ: والفرن بارد يرقّ بخار الزئبق فينهار منحنى التيار إلى بضعة بالمئة ويُرفض التسجيل. واضغط جسم الفولتميتر لاختيار مدى 15 V حتى يغطي المسح كله، فالإبرة المثبتة عند نهاية التدريج ليست قراءة.","Fit a sample by tapping it on the tray, switch the power on at the rocker of the accelerating supply, and make sure the oven heater is on, tapping the oven body to switch it if it is off: with the oven cold the mercury vapour thins, the current curve collapses to a few percent and recording is refused. Tap the voltmeter body to choose the 15 V range so it covers the whole sweep, for a needle pinned at full scale is not a reading.")+"</li>"
    +"<li>"+L35("ابدأ من صفر فولت. اضبط جهد التسريع بسحب مقبض المصدر بحركة دائرية واقرأه على إبرة الفولتميتر، واقرأ تيار المجمّع الواقف على العدّاد الرقمي، ثم اضغط زر التسجيل فيُلتقط الجهد المضبوط نفسه وتيار العدّاد الواقف نفسه في جدول هذه العينة.","Start at zero volts. Set the accelerating voltage by dragging the supply knob in a circle and read it on the voltmeter needle, read the standing collector current on the digital meter, then press the record button so the set voltage itself and the standing meter current itself are captured in the table of this sample.")+"</li>"
    +"<li>"+L35("ارفع الجهد بخطوات 0.5 V وسجّل عند كل خطوة حتى 15 V، وحين يقترب التيار من قمة ثم يهبط عُد حول القمة والهبوط وأضف نقاطًا بخطوات 0.1 V، حتى تجمع 14 نقطة على الأقل لهذه العينة تشمل قمّتين وهبوطًا حقيقيًا بينهما، من غير فجوات في نقاطك أوسع من 3 V. نقاط كل عينة محفوظة كما تركتها عند التبديل، وإكمال أي عينة واحدة يكفي. راجع جدولك من لوحة الجدول واحذف أي نقطة خاطئة من زرها.","Raise the voltage in 0.5 V steps and record at each step up to 15 V, and when the current nears a peak and then dips, go back around the peak and the dip and add points at 0.1 V steps, until you have gathered at least 14 points for this sample spanning two peaks with a real dip between them, with no gap in your points wider than 3 V. The points of every sample are preserved exactly as you left them when you switch, and completing any one sample is enough. Review your table from the Table panel and delete any wrong point from its button.")+"</li>"
    +"<li>"+L35("افتح لوحة الرسم والاستخراج: رسم تيارك مقابل جهد التسريع وقمم التيار معلّمة من بياناتك نفسها وخطوات الاستخراج بأرقامك، فمتوسط التباعد بين القمم المتتالية بالفولت هو طاقة إثارتك بالإلكترون فولت، وتُقارن بالقيمة المقبولة التي تُكشف هناك فقط. ثم اضغط زر الإنهاء والعينة المكتملة التي تريد اعتماد نتيجتها مركّبة.","Open the graph and extraction panel: the graph of your current against accelerating voltage with the current peaks marked from your own data and the extraction steps with your numbers, for the mean spacing between successive peaks, in volts, is your excitation energy in electron volts, compared with the accepted value revealed there only. Then press the finish button with the completed sample whose result you want to adopt fitted.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L35("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L35("تفهم أن الإلكترون يصطدم بذرة الزئبق مرنًا ويحتفظ بطاقته ما دامت دون طاقة الإثارة، فإذا بلغتها صار التصادم غير مرن وسلّم طاقته دفعة واحدة لإثارة الذرة فهبط التيار: الهبوط هو توقيع التصادم غير المرن.","Understand that the electron collides elastically with the mercury atom and keeps its energy while it is below the excitation energy, and once it reaches it the collision turns inelastic and it hands over its energy in one lump to excite the atom, so the current dips: the dip is the signature of the inelastic collision.")+"</li>"
    +"<li>"+L35("تقيس تباعدًا لا موضعًا: جهد التلامس المخفي يزيح القمم كلها معًا، فموضع القمة الأولى وحده ليس طاقة الإثارة، والتباعد بين القمم المتتالية يلغي الإزاحة ويعطي الطاقة نفسها.","Measure a spacing, not a position: the hidden contact voltage shifts all the peaks together, so the position of the first peak alone is not the excitation energy, and the spacing between successive peaks cancels the shift and gives the energy itself.")+"</li>"
    +"<li>"+L35("ترسم منحنى كاملًا من نقاطك أنت وتعلّم قممه منها بخطوات أدق حول القمم والهبوطات، فتكرار التباعد نفسه عند كل قمة هو الدليل المباشر على أن مستويات طاقة الذرة مكمّاة.","Plot a whole curve from your own points and mark its peaks from them, with finer steps around the peaks and dips, for the same spacing repeating at every peak is the direct evidence that the energy levels of the atom are quantized.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L35("مبدأ العمل","Principle of work")+"</h2><p>"
    +L35("حين يعبر إلكترون فرق جهد V في بخار الزئبق يكتسب طاقة حركة eV، ويصطدم بالذرات مرنًا فيحتفظ بطاقته ويصل إلى المجمّع فيزيد التيار مع الجهد. فإذا بلغت طاقته طاقة إثارة الذرة بالضبط صار التصادم غير مرن: سلّم الإلكترون طاقته دفعة واحدة ليرفع الذرة إلى أول مستوى مثار، فلا يبقى له ما يكفي لعبور جهد الإعاقة الصغير قبل المجمّع فيهبط التيار فجأة. وحين يزيد الجهد أكثر يستعيد الإلكترون طاقته بعد التصادم ويبلغ المجمّع من جديد فيرتفع التيار، حتى تكفي طاقته لإثارتين متتاليتين فيهبط مرة ثانية. ولهذا تتكرر القمم والهبوطات بتباعد ثابت يساوي طاقة الإثارة مقسومة على شحنة الإلكترون، ومتوسط هذا التباعد بالفولت هو طاقة الإثارة بالإلكترون فولت. وجهد التلامس بين مواد الأنبوبة يضيف إزاحة ثابتة إلى مواضع القمم كلها، فيلغيها أخذ التباعد، ولهذا لا يُقرأ موضع القمة الأولى وحده أبدًا.","When an electron crosses a potential difference V in mercury vapour it gains kinetic energy eV, collides elastically with the atoms, keeps its energy and reaches the collector, so the current rises with the voltage. Once its energy exactly reaches the excitation energy of the atom the collision turns inelastic: the electron hands over its energy in one lump to raise the atom to its first excited level, so it no longer has enough to cross the small retarding voltage before the collector and the current suddenly dips. As the voltage rises further the electron regains energy after the collision and reaches the collector again, so the current rises, until its energy is enough for two excitations in succession and it dips a second time. That is why the peaks and dips repeat with a fixed spacing equal to the excitation energy divided by the electron charge, and the mean of this spacing, in volts, is the excitation energy in electron volts. The contact voltage between the tube materials adds a fixed shift to all the peak positions, and taking the spacing cancels it, which is why the position of the first peak alone is never read.")
    +'</p><div class="c35-formula" dir="ltr">e · ΔV = E_exc · ΔV = V(P2) − V(P1)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred35]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred35"));};});
  syncGate();
}
function hide35(){
  ["exp35Method","exp35Objectives","exp35Principle","exp35Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted35(curN35())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c35-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is35()){
    var ok=!!PRED35;
    btn.disabled=!ok;btn.classList.toggle("c35-locked",!ok);
    var note=document.getElementById("exp35LockNote");
    if(note)note.textContent=ok
      ?L35("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L35("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted35(curN35())){btn.disabled=false;btn.classList.remove("c35-locked");}
}
function flashPred(){
  var p=document.getElementById("exp35Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c35-flash");void p.offsetWidth;p.classList.add("c35-flash");
}
function choosePred(i){
  PRED35={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred35=PRED35;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred35=PRED35;}catch(e){}
  render35();
}
function exFromBench35(b){
  try{
    if(window.ORB_LAB_35&&typeof window.ORB_LAB_35.extract==="function")return window.ORB_LAB_35.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp35Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[35]:null;}catch(e){}
  if(rep){try{rep.pred35={i:PRED35.i,correct:PRED35.correct,choiceAr:PRED35.choiceAr,choiceEn:PRED35.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred35=PRED35;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench35(s.bench);
      if(ex&&ex.ok){
        meas=L35("نتيجتك المقاسة في الجلسة دي: متوسط تباعد قمم التيار المعلّمة من نقاطك جاء "+ex.spacing.toFixed(2)+" V، فطاقة إثارة الزئبق التي قستها "+ex.spacing.toFixed(2)+" eV، وكل قمة في منحنىك علّمتها المنصة من نقاط سجلتها بنفسك بمسح جهد التسريع وقراءة تيار المجمّع.",
          "Your measured outcome in this session: the mean spacing of the current peaks marked from your points came out as "+ex.spacing.toFixed(2)+" V, so the excitation energy of mercury you measured is "+ex.spacing.toFixed(2)+" eV, every peak of your curve marked by the bench from points you recorded yourself by sweeping the accelerating voltage and reading the collector current.");
      }
    }
  }catch(e){}
  var verdict=PRED35.correct
    ?L35("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. القمّتان عند 5.3 V و10.2 V تباعدهما 4.9 V، وهذا التباعد بالفولت هو طاقة الإثارة بالإلكترون فولت، لأن الإلكترون يسلّم طاقة الإثارة نفسها دفعة واحدة عند كل تصادم غير مرن، فتتكرر القمم بالتباعد نفسه مهما أزاحها جهد التلامس معًا.",
      "Verdict on your prediction: it agrees with the law of the bench. The peaks at 5.3 V and 10.2 V are spaced by 4.9 V, and this spacing, in volts, is the excitation energy in electron volts, because the electron hands over the same excitation energy in one lump at every inelastic collision, so the peaks repeat with the same spacing however the contact voltage shifts them together.")
    :PRED35.i===1
    ?L35("والحكم على توقعك: موضع القمة الأولى وحده ليس طاقة الإثارة. جهد التلامس المخفي في الأنبوبة يزيح القمم كلها معًا، فالقمة الأولى عند 5.3 V تحمل الإزاحة فوق طاقة الإثارة، والقمة الثانية عند 10.2 V تحمل الإزاحة نفسها، وأخذ التباعد بينهما، 10.2 ناقص 5.3 يساوي 4.9 V، يلغي الإزاحة ويعطي طاقة الإثارة 4.9 eV. قراءة القمة الأولى وحدها هي الخطأ الكلاسيكي في هذه التجربة.",
      "Verdict on your prediction: the position of the first peak alone is not the excitation energy. The hidden contact voltage in the tube shifts all the peaks together, so the first peak at 5.3 V carries the shift on top of the excitation energy, and the second peak at 10.2 V carries the same shift, and taking the spacing between them, 10.2 minus 5.3 is 4.9 V, cancels the shift and gives the excitation energy of 4.9 eV. Reading the first peak alone is the classic mistake of this experiment.")
    :L35("والحكم على توقعك: القمم لا تقف عند مضاعفات صحيحة من الصفر. جهد التلامس المخفي يزيحها كلها معًا، فالقمة الثانية عند 10.2 V ليست ضعف طاقة الإثارة، ونصفها 5.1 eV يحمل نصف الإزاحة معه. الصحيح هو التباعد بين القمّتين المتتاليتين، 10.2 ناقص 5.3 يساوي 4.9 V، لأنه يلغي الإزاحة المشتركة ويعطي طاقة الإثارة 4.9 eV.",
      "Verdict on your prediction: the peaks do not stand at exact multiples from zero. The hidden contact voltage shifts them all together, so the second peak at 10.2 V is not twice the excitation energy, and its half, 5.1 eV, carries half the shift with it. The right quantity is the spacing between the successive peaks, 10.2 minus 5.3 is 4.9 V, because it cancels the common shift and gives the excitation energy of 4.9 eV.");
  var div=document.createElement("div");
  div.className="c35-result";div.id="exp35Result";
  div.innerHTML="<b>"+L35("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED35.choiceEn:PRED35.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L35("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn35=btn.onclick;
    btn.onclick=function(){
      if(is35()&&!PRED35){flashPred();return;}
      var r=prevBtn35.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED35)LAB_SESSION.pred35=PRED35;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter35=enterLab;
    enterLab=function(){
      if(is35()&&!PRED35){try{render35();}catch(e){}flashPred();return;}
      return prevEnter35.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen35=openExp;
    openExp=function(n){
      var r=prevOpen35.apply(this,arguments);
      try{if(+n===35)render35();else hide35();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang35=applyLang;
    applyLang=function(l){
      var r=prevLang35.apply(this,arguments);
      try{if(is35())render35();else hide35();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp35=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp35.apply(this,arguments);
      try{if(exp&&exp.n===35&&PRED35)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is35())render35();}catch(e){}
})();
