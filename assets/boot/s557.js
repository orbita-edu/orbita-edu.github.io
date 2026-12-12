
"use strict";
/* =====================================================================
   Exp 49 ONLY (Magnetism Batch 2, converted to the optics
   standard): prep contract +
   prediction. Additive and confined to experiment 49: it
   restructures ONLY 49's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 49's own goal, instructions and theory
   entry, physics untouched), and locks 49's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED49=null;
var PRED_Q={
  ar:"دائرة ميل على خط الزوال تقرأ ميلًا حقيقيًا 43°. أدرتَها 60° عن خط الزوال وقرأت الميل الظاهري، فهو:",
  en:"A dip circle on the meridian reads a true dip of 43°. You rotate it 60° from the meridian and read the apparent dip. It is:"};
var PRED_OPTS=[
  {ar:"أكبر من 43° ويقترب من 90°، لأن tan δ′ = tan δ / cos φ",en:"Greater than 43° and approaching 90°, because tan δ′ = tan δ / cos φ"},
  {ar:"أصغر من 43°، لأن المركبة الأفقية في المستوى الجديد أضعف",en:"Smaller than 43°, because the horizontal component in the new plane is weaker"},
  {ar:"43° كما هو، لأن مجال الأرض نفسه لم يتغير",en:"Still 43°, because the Earth's field itself has not changed"}];
function L49(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is49(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===49);}catch(e){return false;}}
function isConverted49(n){return [2,3,4,5,10,11,12,13,14,15,16,17,18,19,20,21,22,23,26,27,28,31,32,33,34,35,37,40,45,46,47,48,49,50,51,53,54,55,56,57,58,60,61,62,65,66,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,91,92,93,94,95,96,97,98,99,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN49(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED49&&PRED49.i===i?" sel":"")+'" data-pred49="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L49("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L49("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp49LockNote"></p>';
}
function render49(){
  if(!is49()){hide49();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp49Method"),obj=mkCard("exp49Objectives"),princ=mkCard("exp49Principle"),pred=mkCard("exp49Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L49("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L49("بدّل المغناطيسات من قائمة العينات في الدوك: أ وب وج، وأزمنة كل مغناطيس محفوظة كما تركتها وصفوف الميل مشتركة، وإكمال الميل مع أي مغناطيس واحد يكفي.","Switch magnets from the dock sample popover: A, B and C, with every magnet keeping its own preserved timings exactly as you left them and the dip rows shared, and completing the dip with any one magnet is enough.")+"</li>"
    +"<li>"+L49("مرحلة الميل: أدر قاعدة دائرة الميل بيدك بين سمتاتها من ‎-60°‎ إلى ‎60°‎ أو اختر السمت من القائمة الجانبية، واقرأ الميل الظاهري على التدريج المطبوع لأقرب نصف درجة ثم سجّل الصف.","The dip stage: rotate the dip-circle base by hand between its azimuths from -60° to 60° or choose the azimuth from the side menu, read the apparent dip on the printed scale to the nearest half degree, then record the row.")+"</li>"
    +"<li>"+L49("كرر عند ستة سمتات مختلفة على الأقل بينها خط الزوال صفر وسمت عند 45° أو أكثر، وتكرار السمت نفسه مستبعد وسببه مسمّى.","Repeat at at least six different azimuths including the meridian at zero and an azimuth at 45° or more; repeating the same azimuth is excluded with its cause named.")+"</li>"
    +"<li>"+L49("مرحلة التوقيت: اختر عدد الذبذبات المستهدف، والمس ساعة الإيقاف لحظة عبور المغناطيس خط الزوال وعدّ ذبذبة كاملة كل عودة إلى العبور نفسه، وأوقفها عند إتمام العدد ثم سجّل الزمن.","The timing stage: choose a target oscillation count, tap the stopwatch at the instant the magnet crosses the meridian and count one full oscillation at each return to the same crossing, stop it at the completion of the count, then record the time.")+"</li>"
    +"<li>"+L49("كرر عند ستة أعداد مختلفة على الأقل بمدى 12 وبينها عدد عند 18 أو أكثر، فالزمن الذي لا يناسب عدده مستبعد كعدّ ناقص أو زائد وسببه مسمّى.","Repeat at at least six different counts spanning 12 with a count at 18 or more among them; a time that does not match its count is excluded as a miscount with its cause named.")+"</li>"
    +"<li>"+L49("افتح لوحة الرسم والاستخراج: cot δ′ ضد cos φ وخط من الأصل ميله يعطي δ، والزمن ضد العدد وخط ميله T يعطي Bh ثم B، بخطوات التعويض، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: cot δ′ against cos φ with a line through the origin whose slope gives δ, and time against count with a line whose slope T gives Bh and then B, in substitution steps, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L49("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L49("تفسّر الميل المغناطيسي: مجال الأرض مائل، والميل الظاهري خارج خط الزوال أكبر من الحقيقي دائمًا.","Explain the magnetic dip: the Earth's field is inclined, and the apparent dip off the meridian is always greater than the true dip.")+"</li>"
    +"<li>"+L49("تقيس الميل الظاهري عند سمتات متباعدة، وتوقّت ذبذبات مغناطيس معلّق عند أعداد متباعدة بيدك.","Measure the apparent dip at well-spread azimuths, and time the oscillations of a suspended magnet at well-spread counts by hand.")+"</li>"
    +"<li>"+L49("تبني رسمين وتستخرج δ من ميل cot δ′ وBh من ميل الزمن، وتجمعهما في المجال الكلي B.","Build two graphs and extract δ from the cot δ′ slope and Bh from the time slope, combining them into the total field B.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L49("مبدأ العمل","Principle of work")+"</h2><p>"
    +L49("مجال الأرض ليس أفقيًا: إبرة حرة في مستوٍ رأسي تميل بزاوية الميل δ، نحو 43° في مصر. إذا أدرت دائرة الميل بسمت φ عن خط الزوال صار الميل الظاهري δ′ يحقق tan δ′ = tan δ / cos φ، فرسم cot δ′ ضد cos φ خط من الأصل ميله cot δ. والمغناطيس المعلّق يتذبذب أفقيًا بزمن دوري T = 2π√(I/(m·Bh))، فرسم زمن التوقيت ضد عدد الذبذبات خط ميله T، ومنه Bh، ومن القياسين معًا المجال الكلي B = Bh/cos δ.",
    "The Earth's field is not horizontal: a needle free in a vertical plane tilts by the dip angle δ, about 43° in Egypt. Turning the dip circle through an azimuth φ from the meridian makes the apparent dip δ′ obey tan δ′ = tan δ / cos φ, so plotting cot δ′ against cos φ gives a line through the origin of slope cot δ. The suspended magnet oscillates horizontally with period T = 2π√(I/(m·Bh)), so plotting the timing time against the count gives a line of slope T, and from it Bh, and from the two together the total field B = Bh/cos δ.")
    +'</p><div class="c99-formula" dir="ltr">cot δ′ = cot δ · cos φ,   Bh = 4π²I / (m T²),   B = Bh / cos δ</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred49]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred49"));};});
  syncGate();
}
function hide49(){
  ["exp49Method","exp49Objectives","exp49Principle","exp49Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted49(curN49())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is49()){
    var ok=!!PRED49;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp49LockNote");
    if(note)note.textContent=ok
      ?L49("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L49("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted49(curN49())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp49Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED49={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred49=PRED49;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred49=PRED49;}catch(e){}
  render49();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp49Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[49]:null;}catch(e){}
  if(rep){try{rep.pred49={i:PRED49.i,correct:PRED49.correct,choiceAr:PRED49.choiceAr,choiceEn:PRED49.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred49=PRED49;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===49&&lr.meta&&lr.result){
      meas=L49("نتيجتك المقاسة في الجلسة دي: استخرجت ميلًا δ يساوي "+lr.meta.dipExt+"° ومجالًا كليًا B يساوي "+lr.meta.bExt+" µT من "+lr.meta.dipRuns+" صفوف ميل و"+lr.meta.runs+" صفوف توقيت محسوبة.","Your measured outcome in this session: you extracted a dip δ of "+lr.meta.dipExt+"° and a total field B of "+lr.meta.bExt+" µT from "+lr.meta.dipRuns+" counted dip rows and "+lr.meta.runs+" counted timing rows.");
    }
  }catch(e){}
  var verdict=PRED49.correct
    ?L49("والحكم على توقعك: اتفق مع القانون فعلًا. خارج خط الزوال تضعف المركبة الأفقية في مستوى الدائرة بجيب تمام السمت بينما المركبة الرأسية كما هي، فيكبر الميل الظاهري ويقترب من 90° عند التعامد.",
      "Verdict on your prediction: it agrees with the law. Off the meridian the horizontal component in the circle plane weakens by the cosine of the azimuth while the vertical component is unchanged, so the apparent dip grows and approaches 90° at right angles.")
    :PRED49.i===1
    ?L49("والحكم على توقعك: عكست الأثر. ضعف المركبة الأفقية في المستوى الجديد يجعل الإبرة أميل إلى الرأسي لا إلى الأفقي، فالميل الظاهري أكبر من الحقيقي دائمًا.",
      "Verdict on your prediction: you inverted the effect. The weaker horizontal component in the new plane makes the needle more vertical, not more horizontal, so the apparent dip is always greater than the true dip.")
    :L49("والحكم على توقعك: المجال نفسه لم يتغير فعلًا، لكن ما تقرأه مركبتاه داخل مستوى دائرتك، وهما يتغيران مع السمت، فالميل الظاهري يكبر كلما ابتعدت عن خط الزوال.",
      "Verdict on your prediction: the field itself has indeed not changed, but what you read is its components inside your circle plane, and those change with azimuth, so the apparent dip grows as you leave the meridian.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp49Result";
  div.innerHTML="<b>"+L49("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED49.choiceEn:PRED49.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L49("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 49 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn49=btn.onclick;
    btn.onclick=function(){
      if(is49()&&!PRED49){flashPred();return;}
      var r=prevBtn49.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED49)LAB_SESSION.pred49=PRED49;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter49=enterLab;
    enterLab=function(){
      if(is49()&&!PRED49){try{render49();}catch(e){}flashPred();return;}
      return prevEnter49.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen49=openExp;
    openExp=function(n){
      var r=prevOpen49.apply(this,arguments);
      try{if(+n===49)render49();else hide49();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang49=applyLang;
    applyLang=function(l){
      var r=prevLang49.apply(this,arguments);
      try{if(is49())render49();else hide49();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp49=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp49.apply(this,arguments);
      try{if(exp&&exp.n===49&&PRED49)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is49())render49();}catch(e){}
})();
