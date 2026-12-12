
"use strict";
/* =====================================================================
   Exp 4 ONLY (Heat Batch 1, converted to the optics
   standard): prep contract +
   prediction. Additive and confined to experiment 98: it
   restructures ONLY 98's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 98's own goal, instructions and theory
   entry, physics untouched), and locks 98's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED4=null;
var PRED_Q={
  ar:"ضاعفنا فرق الحرارة على القضيب المعدني مع ثبات مساحة مقطعه وطوله ومعدله. معدل الحرارة Q الذي يحمله القضيب:",
  en:"We double the temperature difference along the metal bar, keeping its cross-section, length and material fixed. The heat rate Q the bar carries:"};
var PRED_OPTS=[
  {ar:"يتضاعف، لأن Q يتناسب طرديًا مع فرق الحرارة على القضيب",en:"Doubles, because Q is directly proportional to the temperature difference along the bar"},
  {ar:"يبقى ثابتًا، لأن معامل التوصيل k للمعدن ثابت لا يتغير",en:"Stays the same, because the conductivity k of the metal is a fixed constant"},
  {ar:"يتناقص إلى النصف، لأن فرق الحرارة الأكبر يقاوم سريان الحرارة",en:"Falls to half, because a larger temperature difference resists the heat flow"}];
function L4(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is4(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===4);}catch(e){return false;}}
function isConverted4(n){return [2,3,4,5,10,11,12,16,17,18,19,21,22,23,26,27,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,76,77,78,79,83,84,85,86,87,88,92,93,94,95,96,97,98,4,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN4(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED4&&PRED4.i===i?" sel":"")+'" data-pred4="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L4("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L4("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp4LockNote"></p>';
}
function render4(){
  if(!is4()){hide4();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp4Method"),obj=mkCard("exp4Objectives"),princ=mkCard("exp4Principle"),pred=mkCard("exp4Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L4("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L4("بدّل القضبان المعدنية من قائمة العينات في الدوك: نحاس أو ألومنيوم أو حديد أو صلب، وصفوف كل معدن واستخراجه محفوظة كما تركتها، ومعامل توصيله الحقيقي مخفي حتى الاستخراج، وإكمال أي قضيب واحد يكفي.","Switch metal bars from the dock sample popover: copper, aluminium, iron or steel, with every metal keeping its own preserved rows and extraction exactly as you left them, its true conductivity hidden until the extraction, and completing any one bar is enough.")+"</li>"
    +"<li>"+L4("افتح صمام البخار بلمس عجلته أو من مفاتيح المنصة في القائمة الجانبية حتى يستقر ترمومترا القضيب، فبلا بخار لا حالة مستقرة والتسجيل مرفوض ويُسمّى سببه.","Open the steam valve by tapping its wheel or at the bench switches in the side menu until the two bar thermometers settle, for with no steam there is no steady state and recording is refused with its cause named.")+"</li>"
    +"<li>"+L4("اختر محطة بخار من المحطات الست بسحب عجلة الصمام عموديًا أو من القائمة الجانبية؛ كل محطة تعطي فرق حرارة مختلفًا على القضيب، والمحطتان الطرفيتان لازمتان للاستخراج.","Choose one of the six steam stations by dragging the valve wheel vertically or from the side menu; each station gives a different temperature difference along the bar, and both extreme stations are required for the extraction.")+"</li>"
    +"<li>"+L4("اقرأ T1 وT2 على ترمومتري القضيب وحرارة الماء عند الدخول والخروج على ترمومتري سترة التبريد من الشرائط المكبرة.","Read T1 and T2 on the bar thermometers and the water inlet and outlet temperatures on the cooling jacket thermometers, from the magnified strips.")+"</li>"
    +"<li>"+L4("افتح صنبور الجمع بلمس عجلته وشغّل ساعة الإيقاف في اللحظة نفسها، واجمع ٥٠ مل على الأقل ثم أغلق الصنبور وأوقف الساعة وسجّل الصف بقراءات الأدوات الواقفة كما هي. الزمن بمقياس مضغوط ست مرات كما هو مكتوب على المنصة والصف يعرض الزمن الحقيقي.","Open the collecting tap by tapping its wheel and start the stopwatch at the same moment, collect at least 50 mL, then close the tap, stop the watch and record the row with the standing instrument readings exactly as they are. Time runs at the stated six-times scale and the row shows the real time.")+"</li>"
    +"<li>"+L4("كرر عند محطات مختلفة حتى خمس محطات محسوبة على الأقل تشمل الطرفيتين، ثم افتح لوحة الرسم والاستخراج: Q مقابل فرق الحرارة وخط أفضل مطابقة من الأصل وخطوات التعويض حتى k، ثم اضغط زر الإنهاء.","Repeat at different stations to at least five counted stations including both extremes, then open the graph and extraction panel: Q against the temperature difference, the best-fit line through the origin and the substitution steps to k, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L4("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L4("تفسّر الحالة المستقرة في جهاز سيرل: القضيب وماء التبريد يحملان معدل الحرارة نفسه، فيُقاس Q من جهة الماء ويُستخرج k من جهة القضيب.","Explain the steady state in Searle apparatus: the bar and the cooling water carry the same heat rate, so Q is measured on the water side and k extracted on the bar side.")+"</li>"
    +"<li>"+L4("تقيس فرق الحرارة على القضيب وارتفاع حرارة الماء وحجم الجمع وزمنه عند محطات بخار كثيرة، وتقرأ الترمومترات من شرائطها المكبرة والأسطوانة عند أسفل المنحنى الهلالي.","Measure the bar temperature difference, the water temperature rise, the collected volume and its time at many steam stations, reading the thermometers from their magnified strips and the cylinder at the bottom of the meniscus.")+"</li>"
    +"<li>"+L4("تبني رسم Q مقابل فرق الحرارة وتستخرج k من ميل خط أفضل مطابقة المار بالأصل مضروبًا في L/A.","Build the graph of Q against the temperature difference and extract k from the slope of the best-fit line through the origin, times L/A.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L4("مبدأ العمل","Principle of work")+"</h2><p>"
    +L4("في الحالة المستقرة لا تتراكم حرارة في القضيب، فكل ما يدخل من صندوق البخار يخرج مع ماء التبريد. من جهة القضيب معدل الحرارة Q = kA(T1 − T2)/L حيث A مساحة المقطع وL المسافة بين نقطتي القياس، ومن جهة الماء Q = ṁ cw ΔTw حيث ṁ كتلة الماء المجمعة في وحدة الزمن وΔTw ارتفاع حرارته. تغيير ضغط البخار عند المحطات الست يغيّر فرق الحرارة على القضيب، فيرسم Q مقابل هذا الفرق خطًا مستقيمًا من الأصل، لأن بلا فرق حرارة لا سريان، وميله kA/L فيخرج k من الميل وحده لا من قياس منفرد.",
    "In the steady state no heat accumulates in the bar, so everything that enters from the steam chest leaves with the cooling water. On the bar side the heat rate is Q = kA(T1 − T2)/L, with A the cross-section and L the distance between the measuring points, and on the water side Q = ṁ cw ΔTw, with ṁ the mass of water collected per unit time and ΔTw its temperature rise. Changing the steam pressure at the six stations changes the temperature difference along the bar, so Q against that difference is a straight line through the origin, for with no difference there is no flow, and its slope is kA/L, so k comes from the slope alone and never from a single measurement.")
    +'</p><div class="c99-formula" dir="ltr">Q = kA(T1 &minus; T2)/L = &#7745; cw &Delta;Tw &nbsp;&nbsp; , &nbsp;&nbsp; slope = kA/L</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred4]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred4"));};});
  syncGate();
}
function hide4(){
  ["exp4Method","exp4Objectives","exp4Principle","exp4Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted4(curN4())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is4()){
    var ok=!!PRED4;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp4LockNote");
    if(note)note.textContent=ok
      ?L4("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L4("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted4(curN4())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp4Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED4={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred4=PRED4;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred4=PRED4;}catch(e){}
  render4();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp4Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[4]:null;}catch(e){}
  if(rep){try{rep.pred4={i:PRED4.i,correct:PRED4.correct,choiceAr:PRED4.choiceAr,choiceEn:PRED4.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred4=PRED4;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===4&&lr.meta&&lr.result){
      meas=L4("نتيجتك المقاسة في الجلسة دي: استخرجت معامل توصيل k يساوي "+lr.meta.kExt+" W/(m K) من "+lr.meta.runs+" محطات بخار محسوبة.",
        "Your measured outcome in this session: you extracted a conductivity k of "+lr.meta.kExt+" W/(m K) from "+lr.meta.runs+" counted steam stations.");
    }
  }catch(e){}
  var verdict=PRED4.correct
    ?L4("والحكم على توقعك: اتفق مع القانون فعلًا. Q = kA(T1 − T2)/L، فمضاعفة فرق الحرارة تضاعف معدل الحرارة، ولهذا يرسم Q مقابل فرق الحرارة خطًا من الأصل ميله kA/L.",
      "Verdict on your prediction: it agrees with the law. Q = kA(T1 − T2)/L, so doubling the temperature difference doubles the heat rate, which is why Q against the difference is a line through the origin of slope kA/L.")
    :PRED4.i===1
    ?L4("والحكم على توقعك: خلطت بين ثبات k وثبات Q. k خاصية المعدن وتبقى ثابتة، أما Q فيتناسب مع فرق الحرارة فيتضاعف بمضاعفته.",
      "Verdict on your prediction: you mixed up k staying fixed with Q staying fixed. k is a property of the metal and stays constant, while Q is proportional to the temperature difference and doubles with it.")
    :L4("والحكم على توقعك: عكست العلاقة. فرق الحرارة هو الدافع لسريان الحرارة لا المقاومة، فمضاعفته تضاعف Q، والمقاومة في طول القضيب ومساحته ومادته.",
      "Verdict on your prediction: you inverted the relation. The temperature difference is the drive for the heat flow, not the resistance, so doubling it doubles Q; the resistance lives in the bar length, area and material.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp4Result";
  div.innerHTML="<b>"+L4("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED4.choiceEn:PRED4.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L4("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 4 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn4=btn.onclick;
    btn.onclick=function(){
      if(is4()&&!PRED4){flashPred();return;}
      var r=prevBtn4.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED4)LAB_SESSION.pred4=PRED4;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter4=enterLab;
    enterLab=function(){
      if(is4()&&!PRED4){try{render4();}catch(e){}flashPred();return;}
      return prevEnter4.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen4=openExp;
    openExp=function(n){
      var r=prevOpen4.apply(this,arguments);
      try{if(+n===4)render4();else hide4();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang4=applyLang;
    applyLang=function(l){
      var r=prevLang4.apply(this,arguments);
      try{if(is4())render4();else hide4();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp4=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp4.apply(this,arguments);
      try{if(exp&&exp.n===4&&PRED4)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is4())render4();}catch(e){}
})();
