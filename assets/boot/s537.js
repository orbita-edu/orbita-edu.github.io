
"use strict";
/* =====================================================================
   Exp 14 ONLY (Magnetism Batch 1, converted to the optics
   standard): prep contract +
   prediction. Additive and confined to experiment 14: it
   restructures ONLY 14's prep screen into Aim, Method,
   Learning objectives, Theory, Principle (content
   re-sectioned from 14's own goal, instructions and theory
   entry, physics untouched), and locks 14's enter-lab
   action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to
   the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are
   not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED14=null;
var PRED_Q={
  ar:"ملف لولبي على قلب حديدي يحمل تيارًا. ضاعفت عدد اللفات والتيار معًا، وبقيت دون حد التشبع. المجال عند وجه القطب:",
  en:"A solenoid on an iron core carries a current. You double both the turns and the current, staying below the saturation limit. The field at the pole face:"};
var PRED_OPTS=[
  {ar:"يزيد نحو أربع مرات، لأن المجال يتبع حاصل الأمبير-لفات NI",en:"Rises about four times, because the field follows the ampere-turns product NI"},
  {ar:"يزيد مرتين فقط، لأن التيار وحده هو المؤثر",en:"Rises only twice, because the current alone matters"},
  {ar:"يبقى كما هو لأن القلب الحديدي ثابت",en:"Stays the same because the iron core is unchanged"}];
function L14(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is14(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===14);}catch(e){return false;}}
function isConverted14(n){return [2,3,4,5,10,11,12,13,14,15,16,17,18,19,20,21,22,23,26,27,28,31,32,33,34,35,37,40,45,46,47,48,50,51,53,54,55,56,57,58,60,61,62,65,66,70,71,72,73,74,75,76,77,78,79,83,84,85,86,87,88,91,92,93,94,95,96,97,98,99,100,36,41,42,43,44,52,59].indexOf(n)>=0;}
function curN14(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c99-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c99-opt'+(PRED14&&PRED14.i===i?" sel":"")+'" data-pred14="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L14("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L14("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c99-locknote" id="exp14LockNote"></p>';
}
function render14(){
  if(!is14()){hide14();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp14Method"),obj=mkCard("exp14Objectives"),princ=mkCard("exp14Principle"),pred=mkCard("exp14Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L14("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L14("بدّل القلوب من قائمة العينات في الدوك: حديدي وصلب وفيرايت، وصفوف كل قلب محفوظة كما تركتها، وإكمال أي قلب واحد يكفي.","Switch cores from the dock sample popover: iron, steel and ferrite, with every core keeping its own preserved rows exactly as you left them, and completing any one core is enough.")+"</li>"
    +"<li>"+L14("شغّل المصدر بمفتاحه، واختر لفات الملف بلمس مساميرها من 200 إلى 600، واضبط التيار بمقبضه من 0.2 إلى 1.2 A أو من القائمة الجانبية.","Switch the supply on with its rocker, choose the coil turns by tapping their posts from 200 to 600, and set the current with its knob from 0.2 to 1.2 A or from the side menu.")+"</li>"
    +"<li>"+L14("اقرأ التيار على الأميتر والمجال عند وجه القطب على مجس هول بالملي تسلا، ثم سجّل الصف بقراءتي الأداتين الواقفتين.","Read the current on the ammeter and the field at the pole face on the Hall probe in millitesla, then record the row with the two standing instrument readings.")+"</li>"
    +"<li>"+L14("ابقَ عند حد التشبع المعلن NI = 520 أو أقل، فصفوف ما فوقه مستبعدة وسببها مسمّى لأن القلب لم يعد يجيب خطيًا.","Stay at or below the stated saturation limit NI = 520, for rows beyond it are excluded with their cause named because the core no longer answers linearly.")+"</li>"
    +"<li>"+L14("كرر عند تركيبات مختلفة حتى ست قيم NI محسوبة على الأقل بمدى 300 وبينها قيمة عند 420 أو أكثر، وتكرار القيمة نفسها مستبعد وسببه مسمّى.","Repeat at different combinations to at least six counted NI values spanning 300 with a value at 420 or more among them; repeating the same value is excluded with its cause named.")+"</li>"
    +"<li>"+L14("افتح لوحة الرسم والاستخراج: B مقابل NI وخط من الأصل ميله يعطي النفاذية الفعالة للقلب بخطوات التعويض، ثم اضغط زر الإنهاء.","Open the graph and extraction panel: B against NI with a line through the origin whose slope gives the effective permeability of the core in substitution steps, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L14("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L14("تفسّر المغناطيس الكهربائي: المجال يتبع الأمبير-لفات NI والقلب يضخّمه بنفاذيته حتى التشبع.","Explain the electromagnet: the field follows the ampere-turns NI and the core amplifies it by its permeability until saturation.")+"</li>"
    +"<li>"+L14("تقيس المجال عند وجه القطب بمجس هول عند تركيبات لفات وتيار متباعدة دون حد التشبع.","Measure the field at the pole face with a Hall probe at well-spread turns and current combinations below the saturation limit.")+"</li>"
    +"<li>"+L14("تبني رسم B ضد NI وتستخرج النفاذية النسبية الفعالة للقلب من الميل وطول الملف المعلن.","Build the graph of B against NI and extract the effective relative permeability of the core from the slope and the stated coil length.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L14("مبدأ العمل","Principle of work")+"</h2><p>"
    +L14("داخل ملف لولبي طويل المجال B ≈ μ₀nI حيث n اللفات لكل وحدة طول، وإدخال قلب مغناطيسي يضخّمه بنفاذيته النسبية الفعالة: B = μ₀·μr,eff·(N/L)·I. عند طول ملف ثابت يتناسب B مع حاصل الأمبير-لفات NI في المدى الخطي، فرسمه ضد NI خط من الأصل ميله يحمل μr,eff. فوق حد التشبع المعلن ينكسر التناسب، ولهذا تُستبعد صفوفه بالاسم.",
    "Inside a long solenoid the field is B ≈ μ₀nI with n the turns per unit length, and inserting a magnetic core amplifies it by its effective relative permeability: B = μ₀·μr,eff·(N/L)·I. At a fixed coil length B is proportional to the ampere-turns NI in the linear range, so plotting it against NI gives a line through the origin whose slope carries μr,eff. Beyond the stated saturation limit the proportionality breaks, which is why those rows are excluded by name.")
    +'</p><div class="c99-formula" dir="ltr">B = μ₀ · μr,eff · (N/L) · I</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred14]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred14"));};});
  syncGate();
}
function hide14(){
  ["exp14Method","exp14Objectives","exp14Principle","exp14Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted14(curN14())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c99-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is14()){
    var ok=!!PRED14;
    btn.disabled=!ok;btn.classList.toggle("c99-locked",!ok);
    var note=document.getElementById("exp14LockNote");
    if(note)note.textContent=ok
      ?L14("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L14("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted14(curN14())){btn.disabled=false;btn.classList.remove("c99-locked");}
}
function flashPred(){
  var p=document.getElementById("exp14Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c99-flash");void p.offsetWidth;p.classList.add("c99-flash");
}
function choosePred(i){
  PRED14={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred14=PRED14;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred14=PRED14;}catch(e){}
  render14();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp14Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[14]:null;}catch(e){}
  if(rep){try{rep.pred14={i:PRED14.i,correct:PRED14.correct,choiceAr:PRED14.choiceAr,choiceEn:PRED14.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred14=PRED14;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===14&&lr.meta&&lr.result){
      meas=L14("نتيجتك المقاسة في الجلسة دي: استخرجت μr,eff يساوي "+lr.meta.muExt+" من "+lr.meta.runs+" صفوف محسوبة.","Your measured outcome in this session: you extracted μr,eff of "+lr.meta.muExt+" from "+lr.meta.runs+" counted rows.");
    }
  }catch(e){}
  var verdict=PRED14.correct
    ?L14("والحكم على توقعك: اتفق مع القانون فعلًا. المجال في المدى الخطي يتبع حاصل NI، فمضاعفة العاملين معًا تربّع الأثر، ولهذا نرسم B ضد NI لا ضد أحدهما وحده.",
      "Verdict on your prediction: it agrees with the law. In the linear range the field follows the product NI, so doubling both factors quadruples the effect, which is why we plot B against NI and not against either alone.")
    :PRED14.i===1
    ?L14("والحكم على توقعك: التيار مؤثر فعلًا، لكن اللفات شريكته في حاصل NI، فمضاعفتهما معًا تزيد المجال نحو أربع مرات لا مرتين.",
      "Verdict on your prediction: the current does matter, but the turns are its partner in the product NI, so doubling both raises the field about four times, not twice.")
    :L14("والحكم على توقعك: القلب ثابت فعلًا، لكنه يضخّم مجال الملف لا يصنعه وحده؛ زيادة NI تزيد المجال حتى يتشبع القلب.",
      "Verdict on your prediction: the core is indeed unchanged, but it amplifies the coil's field rather than making it alone; raising NI raises the field until the core saturates.");
  var div=document.createElement("div");
  div.className="c99-result";div.id="exp14Result";
  div.innerHTML="<b>"+L14("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED14.choiceEn:PRED14.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L14("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 14 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn14=btn.onclick;
    btn.onclick=function(){
      if(is14()&&!PRED14){flashPred();return;}
      var r=prevBtn14.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED14)LAB_SESSION.pred14=PRED14;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter14=enterLab;
    enterLab=function(){
      if(is14()&&!PRED14){try{render14();}catch(e){}flashPred();return;}
      return prevEnter14.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen14=openExp;
    openExp=function(n){
      var r=prevOpen14.apply(this,arguments);
      try{if(+n===14)render14();else hide14();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang14=applyLang;
    applyLang=function(l){
      var r=prevLang14.apply(this,arguments);
      try{if(is14())render14();else hide14();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp14=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp14.apply(this,arguments);
      try{if(exp&&exp.n===14&&PRED14)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is14())render14();}catch(e){}
})();
