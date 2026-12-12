
"use strict";
/* =====================================================================
   Exp 12 ONLY (Lab System V2, twenty-second conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED12=null;
var PRED_Q={
  ar:"على هذه المنصة زوج مقاومات R1 تساوي 12 Ω وR2 تساوي 18 Ω (قيمتان داخل شبكة توليد المنصة نفسها، ومجموعهما 30 Ω داخل سقف المنصة 35 Ω). الزوج موصّل على التوازي، وجهد المصدر مضبوط على 10.0 V. ما القراءة التي يعرضها الأميتر في الخط الرئيسي؟",
  en:"On this bench a resistor pair has R1 of 12 Ω and R2 of 18 Ω (both values inside the bench's own generator grid, their sum 30 Ω inside the bench's 35 Ω cap). The pair is wired in parallel, and the supply is set to 10.0 V. What does the ammeter in the main line read?"};
var PRED_OPTS=[
  {ar:"الأميتر يقرأ 1.38 A تقريبًا",en:"The ammeter reads about 1.38 A"},
  {ar:"الأميتر يقرأ 0.34 A تقريبًا",en:"The ammeter reads about 0.34 A"},
  {ar:"الأميتر يقرأ 0.84 A تقريبًا",en:"The ammeter reads about 0.84 A"}];
function L12(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is12(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===12&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[12]));}catch(e){return false;}}
function isConverted12(n){return n===11||n===12||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN12(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c12-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c12-opt'+(PRED12&&PRED12.i===i?" sel":"")+'" data-pred12="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L12("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L12("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c12-locknote" id="exp12LockNote"></p>';
}
function render12(){
  if(!is12()){hide12();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp12Method"),obj=mkCard("exp12Objectives"),princ=mkCard("exp12Principle"),pred=mkCard("exp12Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L12("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L12("اختر زوج مقاومات من الصينية أعلى المنصة (ثلاثة أزواج بقيم مخفية، ولكل زوج جداوله واستخراجه المحفوظة على حدة). التوصيلة تتم بوصلة نحاسية على شريط التوصيل داخل المشهد: المس زوج مقابس فتنتقل الوصلة إليه، وموضع الوصلة هو التوصيلة نفسها.","Choose a resistor pair from the tray at the top of the bench (three pairs of hidden values, each keeping its own tables and extraction separately). The connection is made by a brass link on the connector strip inside the scene: tap a socket pair and the link moves into it, and the link position is the connection itself.")+"</li>"
    +"<li>"+L12("والوصلة في زوج R1، أدر بكرة جهد المصدر بحركة دائرية حتى يتجاوز التيار المعروض على الأميتر 0.70 A، ثم اضغط «تسجيل صف القياس الفردي»: يلتقط الزر قراءتي الشاشتين في لحظتهما ويحسب R1 من قسمتهما. انقل الوصلة إلى زوج R2 وكرر لتحصل على R2.","With the link in the R1 pair, turn the supply voltage knob in a circular drag until the current shown on the ammeter passes 0.70 A, then press Record individual row: the button captures the two displays at that instant and works out R1 from their ratio. Move the link to the R2 pair and repeat to obtain R2.")+"</li>"
    +"<li>"+L12("انقل الوصلة إلى زوج التوالي: حرّك أسلاك الفولتميتر بلمس المقاومة المقصودة (أو العقدة B الوسطى للزوج كله) ثم المس جسم الفولتميتر لالتقاط الجهد الكلي والجهد عبر R1 والجهد عبر R2، والتيار الكلي يلتقطه الأميتر تلقائيًا عند التسجيل. سجّل صفّي توالي عند إعدادين مختلفين، والتيار المعروض 0.42 A فأكثر في كل صف.","Move the link to the series pair: move the voltmeter's leads by tapping the intended resistor (or the middle node B for the whole pair), then tap the voltmeter body to capture the total voltage, the voltage across R1 and the voltage across R2, while the ammeter captures the total current automatically at record time. Record two series rows at two different settings, with the shown current 0.42 A or more in each row.")+"</li>"
    +"<li>"+L12("انقل الوصلة إلى زوج التوازي: المس وحدة القطع المقصودة (الكلي، الفرع الأول، الفرع الثاني) ثم جسم الأميتر لالتقاط تيارها، والمس جسم الفولتميتر لالتقاط جهد المصدر عبر الزوج. سجّل صفّي توازي عند إعدادين مختلفين، والتيار الكلي المعروض 0.80 A فأكثر في كل صف.","Move the link to the parallel pair: tap the intended break module (total, branch 1, branch 2), then the ammeter body, to capture its current, and tap the voltmeter body to capture the supply voltage across the pair. Record two parallel rows at two different settings, with the shown total current 0.80 A or more in each row.")+"</li>"
    +"<li>"+L12("افتح الاستخراج واقرأ نتيجتك من أرقامك: يقارن مقاومتك الكلية المقيسة على التوالي بمجموع R1 + R2 من قياسيك الفرديين، والمقيسة على التوازي بحاصل الضرب على المجموع منهما، ومجموع V1 + V2 بجهد المصدر، وتُكشف القيمتان المقبولتان للزوج هناك.","Open the extraction and read your result from your numbers: it compares your measured series total resistance with the sum R1 + R2 from your own individual measurements, your measured parallel total with the product over the sum of the same measurements, and the sum V1 + V2 with the supply voltage, and the accepted values of the pair are revealed there.")+"</li>"
    +"<li>"+L12("اضغط زر الإنهاء من لوحة الاستخراج بعد اكتمال زوج واحد على الأقل، وجرّب الزوجين الباقيين إن شئت تدريبًا إضافيًا بنفس الأسلوب.","Press the finish button from the extraction panel once at least one pair is complete, and try the other two pairs if you wish, as extra practice in the same style.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L12("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L12("تشرح قانون التوالي من قياساتك: المقاومتان على مسار واحد فيمر فيهما التيار نفسه، ويتوزع الجهد عليهما بنسبة مقاومتيهما فيساوي مجموعه V1 + V2 الجهد الكلي، وتساوي المقاومة الكلية مجموع المقاومتين R1 + R2، وتتحقق من ذلك كله من صفوفك أنت.","Explain the series law from your measurements: the two resistors share one path, so the same current passes through both, the voltage divides between them in proportion to their resistances so that its sum V1 + V2 equals the total voltage, and the total resistance equals the sum R1 + R2, and you verify all of that from your own rows.")+"</li>"
    +"<li>"+L12("تشرح قانون التوازي من قياساتك: طرفا كل فرع على طرفي المصدر نفسهما فيأخذ كل فرع الجهد كله، ويتوزع التيار الكلي على الفرعين بنسبة عكس مقاومتيهما فيساوي مجموعهما التيار الكلي، والمقاومة المكافئة حاصل الضرب على المجموع وهي دائمًا أصغر من أصغر فرع، لأن فتح مسار إضافي يسهّل مرور التيار لا يعيقه.","Explain the parallel law from your measurements: the ends of each branch sit on the same two supply terminals, so each branch takes the full voltage, the total current divides between the branches in inverse proportion to their resistances so that their sum equals the total current, and the equivalent resistance is the product over the sum, always smaller than the smallest branch, because opening an extra path makes the current's flow easier, not harder.")+"</li>"
    +"<li>"+L12("تشغّل المنصة بترتيبها وتحترم بواباتها: حدود التسجيل الدنيا 0.70 A للفردي و0.42 A للتوالي و0.80 A لتيار التوازي الكلي لأن دقة الأميتر 0.02 A تهيمن عند التيارات الصغيرة، وصفّان عند إعدادين مختلفين في كل توصيلة حتى لا يرتكز أي متوسط على تقريب عرض واحد، ولكل زوج بياناته الخاصة فلا تختلط قياسات الأزواج.","Work the bench in its order and respect its gates: the recording floors of 0.70 A for the individual rows, 0.42 A in series and 0.80 A for the parallel total current, because the ammeter's 0.02 A resolution dominates at small currents; two rows at two different settings in each connection, so no mean rests on a single display rounding; and each pair keeps its own data, so the measurements of the pairs never mix.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L12("مبدأ العمل","Principle of work")+"</h2><p>"
    +L12("القانونان فرع مباشر من قانوني كيرشوف. على التوالي لا يملك التيار إلا مسارًا واحدًا، فيمر التيار نفسه في المقاومتين وتتجمع الجهود عليهما، فتتجمع المقاومات: الكلية تساوي R1 زائد R2. وعلى التوازي يتصل طرفا كل فرع بطرفي المصدر نفسهما، فيتساوى الجهد على الفرعين وتتجمع التيارات، فتتجمع مقلوبات المقاومات: مقلوب الكلية يساوي مقلوب R1 زائد مقلوب R2، أي إن الكلية تساوي حاصل الضرب على المجموع، وهي أصغر دائمًا من أصغر فرع. وكل استخراج هذه المنصة مبني على قياساتك الفردية أنت: تقيس كل مقاومة وحدها أولًا، ثم تقيس الكلية في التوصيلتين، فتأتي المقارنة بين المقيس والمحسوب من أرقامك أنت وحدها.",
    "The two laws are a direct branch of Kirchhoff's laws. In series the current has only one path, so the same current passes through both resistors and the voltages across them add, and therefore the resistances add: the total equals R1 plus R2. In parallel the ends of each branch connect to the same two supply terminals, so the voltage is the same across the branches and the currents add, and therefore the reciprocals of the resistances add: the reciprocal of the total equals the reciprocal of R1 plus the reciprocal of R2, that is, the total equals the product over the sum, and it is always smaller than the smallest branch. Every extraction of this bench is built on your own individual measurements: you measure each resistor alone first, then you measure the total in both connections, so the comparison between the measured and the computed comes from your numbers alone.")
    +'</p><div class="c12-formula" dir="ltr">R<sub>s</sub> = R<sub>1</sub> + R<sub>2</sub> &nbsp;&nbsp; , &nbsp;&nbsp; 1/R<sub>p</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> &nbsp;&nbsp; , &nbsp;&nbsp; R<sub>p</sub> = R<sub>1</sub>&middot;R<sub>2</sub>/(R<sub>1</sub>+R<sub>2</sub>) &nbsp;&nbsp; , &nbsp;&nbsp; V<sub>t</sub> = V<sub>1</sub> + V<sub>2</sub> &nbsp;&nbsp; , &nbsp;&nbsp; I<sub>t</sub> = I<sub>1</sub> + I<sub>2</sub></div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred12]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred12"));};});
  syncGate();
}
function hide12(){
  ["exp12Method","exp12Objectives","exp12Principle","exp12Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted12(curN12())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c12-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is12()){
    var ok=!!PRED12;
    btn.disabled=!ok;btn.classList.toggle("c12-locked",!ok);
    var note=document.getElementById("exp12LockNote");
    if(note)note.textContent=ok
      ?L12("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L12("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted12(curN12())){btn.disabled=false;btn.classList.remove("c12-locked");}
}
function flashPred(){
  var p=document.getElementById("exp12Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c12-flash");void p.offsetWidth;p.classList.add("c12-flash");
}
function choosePred(i){
  PRED12={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred12=PRED12;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred12=PRED12;}catch(e){}
  render12();
}
function exFromRows12(rows){
  try{
    if(window.ORB_LAB_12&&typeof window.ORB_LAB_12.extract==="function")return window.ORB_LAB_12.extract(rows);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp12Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[12]:null;}catch(e){}
  if(rep){try{rep.pred12={i:PRED12.i,correct:PRED12.correct,choiceAr:PRED12.choiceAr,choiceEn:PRED12.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred12=PRED12;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var sets=(s.bench.rowsSet&&s.bench.rowsSet.length)?s.bench.rowsSet:[s.rows];
      for(var k=0;k<sets.length;k++){
        var ex=exFromRows12(sets[k]);
        if(ex&&ex.ok){
          meas=L12("نتيجتك المقاسة في الجلسة دي: أكملت الزوج رقم "+(k+1)+" فجاءت كليتك المقيسة على التوازي "+ex.RpMeas.toFixed(2)+" Ω مقابل المحسوبة من قياسيك الفرديين "+ex.RpExp.toFixed(2)+" Ω بنسبة فرق "+ex.dP.toFixed(1)+"٪، وعلى التوالي "+ex.RsMeas.toFixed(2)+" Ω مقابل "+ex.RsExp.toFixed(2)+" Ω بنسبة فرق "+ex.dS.toFixed(1)+"٪، وكلها من الصفوف التي سجلتها بنفسك على العدادين.",
            "Your measured outcome in this session: you completed pair "+(k+1)+", and your measured parallel total came out as "+ex.RpMeas.toFixed(2)+" Ω against the "+ex.RpExp.toFixed(2)+" Ω computed from your own individual measurements, a difference of "+ex.dP.toFixed(1)+"%, and in series "+ex.RsMeas.toFixed(2)+" Ω against "+ex.RsExp.toFixed(2)+" Ω, a difference of "+ex.dS.toFixed(1)+"%, all of it from rows you recorded yourself on the two meters.");
          break;
        }
      }
    }
  }catch(e){}
  var verdict=PRED12.correct
    ?L12("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. على التوازي المقاومة المكافئة هي حاصل الضرب على المجموع: (12 في 18) على (12 زائد 18) يساوي 7.2 Ω، فيحمل الخط الرئيسي تيار 10 على 7.2 يساوي 1.389 A، يعرضه الأميتر بدقته 0.02 A على صورة 1.38 A، وهو الحساب نفسه الذي تحسب به المنصة قراءات عدادَيها في كل إعداد.",
      "Verdict on your prediction: it agrees with the law of the bench. In parallel the equivalent resistance is the product over the sum: (12 times 18) over (12 + 18) = 7.2 Ω, so the main line carries a current of 10 over 7.2 = 1.389 A, which the ammeter shows at its 0.02 A resolution as 1.38 A, the same computation by which the bench computes the readings of its two meters at every setting.")
    :PRED12.i===1
    ?L12("والحكم على توقعك: 0.34 A هي نتيجة قسمة الجهد على المجموع 30 Ω، وهذا قانون التوالي لا التوازي. على التوازي يأخذ كل فرع جهد المصدر كله 10 V، فمكافئة الزوج هي حاصل الضرب على المجموع (12 في 18) على 30 يساوي 7.2 Ω لا 30 Ω، والتيار الكلي 10 على 7.2 يساوي 1.389 A يعرضه الأميتر 1.38 A. تذكّر: على التوازي تتجمع مقلوبات المقاومات لا المقاومات نفسها.",
      "Verdict on your prediction: 0.34 A is the result of dividing the voltage by the sum, 30 Ω, which is the series law, not the parallel one. In parallel each branch takes the full supply voltage of 10 V, so the equivalent of the pair is the product over the sum, (12 times 18) over 30 = 7.2 Ω, not 30 Ω, and the total current is 10 over 7.2 = 1.389 A, which the ammeter shows as 1.38 A. Remember: in parallel the reciprocals of the resistances add, not the resistances themselves.")
    :L12("والحكم على توقعك: 0.84 A هي تيار الفرع الأول وحده (10 على 12 معروضًا بدقة الأميتر)، لكن الأميتر في الخط الرئيسي لا يقيس فرعًا واحدًا: كل فرع يأخذ الجهد كله، فيمر في الأول 0.83 A وفي الثاني 10 على 18 يساوي 0.56 A، ومجموعهما 1.389 A هو تيار الخط الرئيسي، يعرضه الأميتر 1.38 A. على التوازي تتجمع التيارات، فالخط الرئيسي يحمل مجموع الفرعين دائمًا.",
      "Verdict on your prediction: 0.84 A is the current of the first branch alone (10 over 12, as shown at the ammeter's resolution), but the ammeter in the main line does not measure a single branch: each branch takes the full voltage, so 0.83 A passes in the first and 10 over 18 = 0.56 A in the second, and their sum, 1.389 A, is the main line current, which the ammeter shows as 1.38 A. In parallel the currents add, so the main line always carries the sum of the two branches.");
  var div=document.createElement("div");
  div.className="c12-result";div.id="exp12Result";
  div.innerHTML="<b>"+L12("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED12.choiceEn:PRED12.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L12("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn12=btn.onclick;
    btn.onclick=function(){
      if(is12()&&!PRED12){flashPred();return;}
      var r=prevBtn12.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED12)LAB_SESSION.pred12=PRED12;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter12=enterLab;
    enterLab=function(){
      if(is12()&&!PRED12){try{render12();}catch(e){}flashPred();return;}
      return prevEnter12.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen12=openExp;
    openExp=function(n){
      var r=prevOpen12.apply(this,arguments);
      try{if(+n===12)render12();else hide12();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang12=applyLang;
    applyLang=function(l){
      var r=prevLang12.apply(this,arguments);
      try{if(is12())render12();else hide12();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp12=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp12.apply(this,arguments);
      try{if(exp&&exp.n===12&&PRED12)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is12())render12();}catch(e){}
})();
