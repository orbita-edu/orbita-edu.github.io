
"use strict";
/* =====================================================================
   Exp 45 ONLY (Lab System V2, ninth conversion after the Exp 83
   pilot, Exp 62, Exp 40, Exp 86, Exp 84, Exp 85, Exp 31 and Exp 32):
   prep contract + prediction. Additive and confined to experiment
   45: it restructures ONLY 45's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content re-sectioned from
   45's own goal, instructions and theory entry, physics untouched),
   and locks 45's enter-lab action behind one committed prediction,
   stored with the lab session and shown back on the result screen
   next to the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are not
   touched, and no other experiment's prep screen changes.
   ===================================================================== */
(function(){
var PRED45=null;
var PRED_Q={
  ar:"شق مزدوج فاصله المعلن d يساوي 0.25 mm، وشاشة على بعد D يساوي 100 cm، وليزر طوله الموجي 532 nm. تقيس بعلامتين عرض خمس هدب مضيئة W على مسطرة الشاشة. عرض الهدبة الواحدة x وعرض الخمس هدب W يساويان تقريبًا:",
  en:"A double slit of stated separation d = 0.25 mm, a screen at distance D = 100 cm, and a laser of wavelength 532 nm. With two markers you measure the width W of five bright fringes on the screen ruler. The width x of one fringe and the width W of the five fringes are about:"};
var PRED_OPTS=[
  {ar:"x يساوي λD على d أي 2.13 mm تقريبًا، وW يساوي خمسة أمثاله أي 10.6 mm تقريبًا",en:"x equals lambda D over d, about 2.13 mm, and W is five times it, about 10.6 mm"},
  {ar:"x يساوي 10.6 mm تقريبًا، وW يساوي 2.13 mm تقريبًا",en:"x is about 10.6 mm and W is about 2.13 mm"},
  {ar:"x يساوي 2.13 mm تقريبًا، وW يساوي 4.26 mm تقريبًا لأنه عرض هدبتين",en:"x is about 2.13 mm and W is about 4.26 mm because it is the width of two fringes"}];
function L45(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is45(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===45);}catch(e){return false;}}
function isConverted45(n){return [2,3,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,76,77,78,79,83,84,85,86,87,88,92,93,94,95,96,97,100,4,5,10,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN45(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c45-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c45-opt'+(PRED45&&PRED45.i===i?" sel":"")+'" data-pred45="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L45("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L45("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c45-locknote" id="exp45LockNote"></p>';
}
function render45(){
  if(!is45()){hide45();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp45Method"),obj=mkCard("exp45Objectives"),princ=mkCard("exp45Principle"),pred=mkCard("exp45Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L45("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L45("اختر عينة شق مزدوج من قائمة العينات في الدوك: ثلاث عينات بفصل شقين معلن d يساوي 0.20 أو 0.25 أو 0.30 mm، ولكل عينة ليزرها المخفي الطول الموجي ولونه يطابق طوله الموجي، وجدولها وعلامتاها وبعد شاشتها محفوظة وحدها. إكمال أي عينة واحدة يكفي هدف التجربة.","Choose a double slit sample from the dock sample popover: three samples of stated slit separation d = 0.20, 0.25 or 0.30 mm, each with its own laser of hidden wavelength whose colour matches its wavelength, and its own preserved table, markers and screen distance. Completing any one sample is enough for the goal of the experiment.")+"</li>"
    +"<li>"+L45("ابدأ ببعد الشاشة D يساوي 60 cm: اسحب الشاشة بيدك على السكة أو اختر البعد من مفاتيح المنصة في القائمة الجانبية، والبعد يُقرأ على تدريج السكة السنتيمتري من لوحة الشق.","Start with the screen distance D = 60 cm: drag the screen by hand along the rail or choose the distance at the bench switches in the side menu, the distance being read on the centimetre rail scale from the slit plate.")+"</li>"
    +"<li>"+L45("على منظر الشاشة الأمامي حاذِ علامتي القياس بيدك على مركزي الهدبين المضيئين داخل القوسين m = −2 و m = +3، فالمسافة بينهما عرض خمس هدب مضيئة W، واقرأ موضعي العلامتين بعينك على مسطرة الشاشة المكبرة لأقرب 0.1 mm.","On the front view of the screen, align the two measuring markers by hand on the centres of the bright fringes inside the brackets m = −2 and m = +3, so the distance between them is the width W of five bright fringes, and read the marker positions with your eye on the magnified screen ruler to the nearest 0.1 mm.")+"</li>"
    +"<li>"+L45("سجّل بزر التسجيل واكتب العرض W بنفسك من مسطرة الشاشة، وعرض الهدبة x يساوي W على 5. وعلامة خارج مركز هدبها بأكثر من 0.35 mm، أو علامتان متقاطعتان، يُستبعد قياسها ويُسمّى سببه.","Record with the record button and type the width W yourself from the screen ruler; the fringe width x is W over 5. A marker off the centre of its fringe by more than 0.35 mm, or crossed markers, exclude the row with its cause named.")+"</li>"
    +"<li>"+L45("زد بعد الشاشة 10 cm في كل مرة، 70 ثم 80 حتى 120 cm، وحاذِ العلامتين من جديد عند كل بعد لأن الهدب تتسع مع البعد، وسجّل عند كل بعد.","Increase the screen distance by 10 cm each time, 70 then 80 up to 120 cm, align the markers afresh at each distance because the fringes widen with distance, and record at each distance.")+"</li>"
    +"<li>"+L45("حين تكتمل ستة قياسات محسوبة على الأقل بمدى بعد 50 cm على الأقل يُرسم x ضد D تلقائيًا من قياساتك، وخط القانون يمر بالأصل وميله λ على d، وافتح الاستخراج: طولك الموجي هو الميل في فصل الشقين، بالنانومتر، مقابل المقبول ونسبة خطئك.","When at least six counted rows spanning at least 50 cm are complete, x against D is drawn automatically from your rows, the line of the law passes through the origin with slope lambda over d, and open the extraction: your wavelength is the slope times the slit separation, in nanometres, against the accepted value and your percentage error.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L45("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L45("تفسّر تداخل يونج: فرق المسار من الشقين يصنع هدبًا مضيئة منتظمة عرضها x يساوي λD على d، فيتسع العرض مع بعد الشاشة ويضيق مع فصل الشقين.","Explain Young's interference: the path difference from the two slits makes regular bright fringes of width x = lambda D over d, so the width grows with the screen distance and shrinks with the slit separation.")+"</li>"
    +"<li>"+L45("تقيس عرض خمس هدب معًا بعلامتين بيدك عند أبعاد شاشة متدرجة من 60 إلى 120 cm، فتقسم خطأ العلامة على خمسة وتبني جدول D ضد x من قياساتك.","Measure the width of five fringes together with two markers by hand at screen distances stepped from 60 to 120 cm, dividing the marker error by five and building the table of D against x from your own rows.")+"</li>"
    +"<li>"+L45("تلائم خطًا يمر بالأصل لرسم x ضد D، وتستخرج الطول الموجي من الميل في فصل الشقين وتقارنه بالمقبول.","Fit a line through the origin to the graph of x against D, extract the wavelength from the slope times the slit separation, and compare it with the accepted value.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L45("مبدأ العمل","Principle of work")+"</h2><p>"
    +L45("يخرج من الشقين شعاعان متماسكان يتراكبان على الشاشة: حيث يكون فرق المسار عددًا صحيحًا من الأطوال الموجية تتعزز الموجتان في هدبة مضيئة، وحيث يكون نصف عدد صحيح تتلاشيان في ظلام. مواضع الهدب المضيئة منتظمة، والمسافة بين كل هدبتين متتاليتين، عرض الهدبة x، تساوي λD على d. قياس هدبة واحدة على مسطرة مليمترية خطؤه كبير نسبيًا، فطريقة المعمل أن تقيس عرض خمس هدب معًا W بعلامتين على الهدبين الطرفيين ثم تقسم على خمسة. وبتكرار القياس عند أبعاد شاشة متدرجة يخرج رسم x ضد D خطًا مستقيمًا يمر بالأصل ميله λ على d، فالطول الموجي هو الميل مضروبًا في فصل الشقين.",
    "Two coherent beams leave the slits and overlap on the screen: where the path difference is a whole number of wavelengths the waves reinforce in a bright fringe, and where it is a half number they cancel in darkness. The bright fringe positions are regular, and the distance between consecutive fringes, the fringe width x, equals lambda D over d. Measuring one fringe on a millimetre ruler carries a large relative error, so the laboratory method is to measure the width W of five fringes together with two markers on the outer fringes and divide by five. Repeating the measurement at stepped screen distances, the graph of x against D comes out a straight line through the origin whose slope is lambda over d, so the wavelength is the slope multiplied by the slit separation.")
    +'</p><div class="c45-formula" dir="ltr">x = W / 5 &nbsp;&nbsp; , &nbsp;&nbsp; x = &lambda;D / d &nbsp;&nbsp; , &nbsp;&nbsp; &lambda; = slope &middot; d</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred45]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred45"));};});
  syncGate();
}
function hide45(){
  ["exp45Method","exp45Objectives","exp45Principle","exp45Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted45(curN45())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c45-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is45()){
    var ok=!!PRED45;
    btn.disabled=!ok;btn.classList.toggle("c45-locked",!ok);
    var note=document.getElementById("exp45LockNote");
    if(note)note.textContent=ok
      ?L45("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L45("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted45(curN45())){btn.disabled=false;btn.classList.remove("c45-locked");}
}
function flashPred(){
  var p=document.getElementById("exp45Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c45-flash");void p.offsetWidth;p.classList.add("c45-flash");
}
function choosePred(i){
  PRED45={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred45=PRED45;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred45=PRED45;}catch(e){}
  render45();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp45Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[45]:null;}catch(e){}
  if(rep){try{rep.pred45={i:PRED45.i,correct:PRED45.correct,choiceAr:PRED45.choiceAr,choiceEn:PRED45.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred45=PRED45;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===45&&lr.meta&&lr.result){
      meas=L45("نتيجتك المقاسة في الجلسة دي: لعينة فصل شقيها "+lr.meta.d+" mm جاء ميل خطك "+lr.meta.slope+" mm/m من "+lr.meta.runs+" قياسات محسوبة، واستخرجت طولًا موجيًا "+lr.result.value+" nm مقابل المقبول "+lr.meta.lamAcc+" nm.",
        "Your measured outcome in this session: for the sample of slit separation "+lr.meta.d+" mm your line's slope came out as "+lr.meta.slope+" mm/m from "+lr.meta.runs+" counted rows, and you extracted a wavelength of "+lr.result.value+" nm against the accepted "+lr.meta.lamAcc+" nm.");
    }
  }catch(e){}
  var verdict=PRED45.correct
    ?L45("والحكم على توقعك: اتفق مع القانون فعلًا. عرض الهدبة x يساوي λD على d أي 2.13 mm تقريبًا، وعرض الخمس هدب خمسة أمثاله.",
      "Verdict on your prediction: it agrees with the law. The fringe width x equals lambda D over d, about 2.13 mm, and the width of five fringes is five times it.")
    :PRED45.i===1
    ?L45("والحكم على توقعك: بدّلت العرضين. عرض الخمس هدب هو الأكبر دائمًا، وعرض الهدبة الواحدة خمسه، ولهذا نقيس الخمس معًا ثم نقسم.",
      "Verdict on your prediction: you swapped the two widths. The width of five fringes is always the larger, and the width of one fringe is its fifth, which is why we measure the five together and then divide.")
    :L45("والحكم على توقعك: العرض بين الهدبين الطرفيين يعبر خمسة عروض هدب لا اثنين، من m = −2 إلى m = +3 خمس خطوات كاملة.",
      "Verdict on your prediction: the width between the outer fringes crosses five fringe widths, not two: from m = −2 to m = +3 is five whole steps.");
  var div=document.createElement("div");
  div.className="c45-result";div.id="exp45Result";
  div.innerHTML="<b>"+L45("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED45.choiceEn:PRED45.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L45("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 45 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn45=btn.onclick;
    btn.onclick=function(){
      if(is45()&&!PRED45){flashPred();return;}
      var r=prevBtn45.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED45)LAB_SESSION.pred45=PRED45;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter45=enterLab;
    enterLab=function(){
      if(is45()&&!PRED45){try{render45();}catch(e){}flashPred();return;}
      return prevEnter45.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen45=openExp;
    openExp=function(n){
      var r=prevOpen45.apply(this,arguments);
      try{if(+n===45)render45();else hide45();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang45=applyLang;
    applyLang=function(l){
      var r=prevLang45.apply(this,arguments);
      try{if(is45())render45();else hide45();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp45=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp45.apply(this,arguments);
      try{if(exp&&exp.n===45&&PRED45)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is45())render45();}catch(e){}
})();
