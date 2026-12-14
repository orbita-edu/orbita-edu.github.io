
"use strict";
/* =====================================================================
   Exp 34 ONLY (Lab System V2, thirty-sixth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED34=null;
var PRED_Q={
  ar:"ركّبت عينة تيار ملفاتها 1.50 A فصار المجال من الثابت المعلن B = 1.20 mT، وضبطت جهد التسريع عند 200 V. ما قطر دائرة الشعاع الذي ستقرؤه على مسطرة الأنبوبة حتى الحافة البعيدة؟",
  en:"You fit a coil current sample of 1.50 A, so the field from the stated constant is B = 1.20 mT, and you set the accelerating voltage to 200 V. What beam circle diameter will you read on the tube ruler to the far edge?"};
var PRED_OPTS=[
  {ar:"نحو 79.5 mm: القطر يتناسب مع الجذر التربيعي للجهد مقسومًا على المجال، من e/m = 2V/(B²r²)",en:"About 79.5 mm: the diameter grows with the square root of the voltage divided by the field, from e/m = 2V/(B squared r squared)"},
  {ar:"نحو 39.8 mm: المسافة من مركز الدائرة إلى حافتها هي ما تقرأه على المسطرة",en:"About 39.8 mm: the distance from the centre of the circle to its edge is what you read on the ruler"},
  {ar:"نحو 112 mm: مضاعفة الجهد من 100 V إلى 200 V تضاعف القطر نفسه",en:"About 112 mm: doubling the voltage from 100 V to 200 V doubles the diameter itself"}];
function L34(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is34(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===34&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[34]));}catch(e){return false;}}
function isConverted34(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===78||n===79||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===33||n===34||n===97||n===100||n===4||n===5||n===10;}
function curN34(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c34-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c34-opt'+(PRED34&&PRED34.i===i?" sel":"")+'" data-pred34="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L34("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L34("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c34-locknote" id="exp34LockNote"></p>';
}
function render34(){
  if(!is34()){hide34();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp34Method"),obj=mkCard("exp34Objectives"),princ=mkCard("exp34Principle"),pred=mkCard("exp34Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L34("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L34("لاحظ أجهزة المنصة: أنبوبة شعاع إلكتروني داخل ملفي هلمهولتز ثابت مجالهما المعلن 0.80 mT/A، وثلاث عينات تيار ملفات A وB وC بتيارات 1.20 و1.50 و1.80 A تختارها من قائمة الهمبرجر، ووسادة تشغيل للمسدس الإلكتروني، ومقبض جهد تسريع من صفر إلى 300 V بخطوات 10 V ووسادتا خطوة دقيقة، وفولتميتر تناظري من صفر إلى 300 V أصغر تدريجه 5 V، ومسطرة مليمترية على الأنبوبة من صفر إلى 140 mm.","Note the apparatus of the bench: an electron beam tube inside Helmholtz coils whose stated field constant is 0.80 mT/A; three coil current samples A, B and C at currents of 1.20, 1.50 and 1.80 A, chosen from the hamburger menu; a power pad for the electron gun; an accelerating voltage knob from zero to 300 V in 10 V steps with two fine step pads; an analog voltmeter from zero to 300 V of least count 5 V; and a millimetre ruler on the tube from zero to 140 mm.")+"</li>"
    +"<li>"+L34("اختر عينة من قائمة الهمبرجر وشغّل المسدس من وسادته: الشعاع لا يوجد والمسدس مطفأ، لأن الكاثود البارد لا يبعث إلكترونات. مجال العينة ثابت في صفوفها كلها من الثابت المعلن.","Choose a sample from the hamburger menu and switch the gun on from its pad: there is no beam while the gun is off, because a cold cathode emits no electrons. The field of the sample is fixed across all its rows from the stated constant.")+"</li>"
    +"<li>"+L34("اضبط جهد التسريع بالمقبض واقرأه على إبرة الفولتميتر، واقرأ قطر دائرة الشعاع المتوهجة على مسطرة الأنبوبة من نقطة الدخول إلى الحافة البعيدة المقابلة، ثم اضغط زر التسجيل واكتب الجهد والقطر بنفسك على لوحة المفاتيح كما قرأتهما.","Set the accelerating voltage with the knob and read it on the voltmeter needle, read the diameter of the glowing beam circle on the tube ruler from the entry point to the opposite far edge, then press the record button and type the voltage and the diameter yourself on the keypad, as you read them.")+"</li>"
    +"<li>"+L34("غيّر الجهد وكرر القياس والتسجيل حتى تجمع ستة جهود محسوبة على الأقل لهذه العينة يمتد مداها 120 V على الأقل، موزعة على المدى. تكرار الجهد نفسه مستبعد باسمه، وصفوف كل عينة محفوظة كما تركتها عند التبديل بين العينات، وإكمال أي عينة واحدة يكفي.","Change the voltage and repeat the measurement and recording until you have gathered at least six counted voltages for this sample spanning at least 120 V, spread over the range. Repeating the same voltage is excluded by name, the rows of every sample are preserved exactly as you left them when you switch samples, and completing any one sample is enough.")+"</li>"
    +"<li>"+L34("افتح لوحة الرسم والاستخراج من قائمة الهمبرجر: رسم مربع نصف قطرك مقابل جهد التسريع عند مجال العينة الثابت وخط أفضل مطابقة مارًا بالأصل وخطوات الاستخراج بأرقامك، فمن ميل الخط وحده تخرج e/m وتُقارن بالقيمة المقبولة التي تُكشف هناك فقط. ثم اضغط زر الإنهاء والعينة المكتملة التي تريد اعتماد نتيجتها مختارة.","Open the graph and extraction panel from the hamburger menu: the graph of your radius squared against accelerating voltage at the fixed field of the sample, its best fit line through the origin and the extraction steps with your numbers, for e/m comes from the slope of the line alone and is compared with the accepted value revealed there only. Then press the finish button with the completed sample whose result you want to adopt selected.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L34("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L34("تفهم أن القوة المغناطيسية على الإلكترون عمودية على سرعته دائمًا فتثني مساره في دائرة من غير أن تسرّعه: جهد التسريع يحدد السرعة، والمجال يحدد نصف قطر الدائرة، ومنهما معًا تخرج نسبة e/m.","Understand that the magnetic force on the electron is always perpendicular to its velocity, so it bends its path into a circle without speeding it up: the accelerating voltage sets the speed, the field sets the radius of the circle, and from the two together the ratio e/m comes out.")+"</li>"
    +"<li>"+L34("تقيس قطرًا لا نصف قطر: تقرأ على مسطرة الأنبوبة من نقطة الدخول إلى الحافة البعيدة للدائرة وتكتب قراءتيك بنفسك، فالخلط بين القطر ونصف القطر يغيّر e/m إلى ربعها.","Measure a diameter, not a radius: read on the tube ruler from the entry point to the far edge of the circle and type both your readings yourself, for confusing the diameter with the radius changes e/m to a quarter of itself.")+"</li>"
    +"<li>"+L34("تستخرج ثابتًا من ميل خط: مربع نصف القطر مقابل الجهد عند مجال ثابت خط مار بالأصل، وميله وحده يعطي e/m من مسح كامل لا من قراءة واحدة.","Extract a constant from the slope of a line: radius squared against voltage at fixed field is a line through the origin, and its slope alone gives e/m from a whole sweep, not from one reading.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L34("مبدأ العمل","Principle of work")+"</h2><p>"
    +L34("حين يعبر إلكترون فرق جهد V يكتسب طاقة حركة eV تساوي نصف m في مربع سرعته، وحين يدخل مجالًا مغناطيسيًا B عموديًا على سرعته تؤثر فيه قوة لورنتز evB عمودية على السرعة في كل لحظة، فلا تبذل شغلًا ولا تغيّر مقدار السرعة، بل تثني المسار في دائرة نصف قطرها r يطيع mv على eB. وبتربيع العلاقتين وإعادة الترتيب تختفي السرعة وحدها وتبقى e/m تساوي 2V على B تربيع في r تربيع، فنصف قطر الدائرة مع الجهد والمجال يكفي لكشف النسبة من غير أن نعرف الشحنة أو الكتلة منفردة. وعند مجال ثابت يتناسب مربع نصف القطر طرديًا مع الجهد، فخط رسمهما ميله وحده يعطي e/m من مسح كامل لا من قراءة واحدة، ولهذا تجمع ستة جهود على الأقل يمتد مداها 120 V على الأقل حتى لا يحكم خط قصير على ثابت.",
    "When an electron crosses a potential difference V it gains kinetic energy eV equal to one half m times its speed squared, and when it enters a magnetic field B perpendicular to its velocity the Lorentz force evB acts on it perpendicular to the velocity at every instant, so it does no work and does not change the magnitude of the speed, but bends the path into a circle whose radius r obeys mv over eB. Squaring the two relations and rearranging, the speed alone disappears and e/m remains equal to 2V over B squared r squared, so the radius of the circle, with the voltage and the field, is enough to reveal the ratio without knowing the charge or the mass separately. At fixed field the radius squared is proportional to the voltage, so the slope of their graph alone gives e/m from a whole sweep, not from one reading, which is why you gather at least six voltages spanning at least 120 V, so a short line does not judge a constant.")
    +'</p><div class="c34-formula" dir="ltr">e/m = 2V/(B²r²) · r² = (2/(e/m · B²))·V · B = 0.80 mT/A × I</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred34]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred34"));};});
  syncGate();
}
function hide34(){
  ["exp34Method","exp34Objectives","exp34Principle","exp34Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted34(curN34())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c34-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is34()){
    var ok=!!PRED34;
    btn.disabled=!ok;btn.classList.toggle("c34-locked",!ok);
    var note=document.getElementById("exp34LockNote");
    if(note)note.textContent=ok
      ?L34("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L34("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted34(curN34())){btn.disabled=false;btn.classList.remove("c34-locked");}
}
function flashPred(){
  var p=document.getElementById("exp34Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c34-flash");void p.offsetWidth;p.classList.add("c34-flash");
}
function choosePred(i){
  PRED34={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred34=PRED34;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred34=PRED34;}catch(e){}
  render34();
}
function exFromBench34(b){
  try{
    if(window.ORB_LAB_34&&typeof window.ORB_LAB_34.extract==="function")return window.ORB_LAB_34.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp34Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[34]:null;}catch(e){}
  if(rep){try{rep.pred34={i:PRED34.i,correct:PRED34.correct,choiceAr:PRED34.choiceAr,choiceEn:PRED34.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred34=PRED34;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench34(s.bench);
      if(ex&&ex.ok){
        meas=L34("نتيجتك المقاسة في الجلسة دي: متوسط e/m من صفوفك جاء "+(ex.mean/1e11).toFixed(4)+" ×10¹¹ C/kg، وقيمة e/m من ميل خط مربع نصف قطرك مقابل الجهد وحده جاءت "+(ex.emSlope/1e11).toFixed(4)+" ×10¹¹ C/kg، وكل نقطة في خطك قطر قرأته بنفسك على مسطرة الأنبوبة من نقطة الدخول إلى الحافة البعيدة.",
          "Your measured outcome in this session: the mean e/m from your rows came out as "+(ex.mean/1e11).toFixed(4)+" x10^11 C/kg, and the e/m from the slope of your radius squared against voltage line alone came out as "+(ex.emSlope/1e11).toFixed(4)+" x10^11 C/kg, every point of your line a diameter you read yourself on the tube ruler from the entry point to the far edge.");
      }
    }
  }catch(e){}
  var verdict=PRED34.correct
    ?L34("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. عند I = 1.50 A المجال B = 1.20 mT، ومن e/m = 2V/(B²r²) عند V = 200 V يخرج نصف القطر نحو 39.7 mm فالقطر نحو 79.5 mm على مسطرة الأنبوبة. القطر ينمو مع الجذر التربيعي للجهد وينكمش مع المجال، لا خطيًا مع أي منهما.",
      "Verdict on your prediction: it agrees with the law of the bench. At I = 1.50 A the field is B = 1.20 mT, and from e/m = 2V/(B squared r squared) at V = 200 V the radius comes out about 39.7 mm, so the diameter is about 79.5 mm on the tube ruler. The diameter grows with the square root of the voltage and shrinks with the field, linearly with neither.")
    :PRED34.i===1
    ?L34("والحكم على توقعك: 39.8 mm هي نصف القطر تقريبًا، لا ما تقرأه على المسطرة. صفر المسطرة عند نقطة الدخول حيث يدخل الشعاع المجال، والحافة البعيدة للدائرة تقف مقابلته، فالمسافة بينهما هي قطر الدائرة كاملًا نحو 79.5 mm عند 200 V ومجال 1.20 mT، ونصف قطرها نصفه. الخلط بينهما يجعل e/m ربع قيمتها، وهو الخطأ الكلاسيكي في هذه التجربة.",
      "Verdict on your prediction: 39.8 mm is about the radius, not what the ruler reads. The ruler zero is at the entry point where the beam enters the field, and the far edge of the circle stands opposite it, so the distance between them is the whole diameter of the circle, about 79.5 mm at 200 V and a field of 1.20 mT, its radius being its half. Confusing the two makes e/m a quarter of itself, the classic mistake of this experiment.")
    :L34("والحكم على توقعك: القطر لا يتضاعف بمضاعفة الجهد. عند 100 V والمجال نفسه 1.20 mT القطر نحو 56.0 mm، ومضاعفة الجهد ترفع سرعة الإلكترون بالجذر التربيعي فقط لأن الطاقة eV تتناسب مع مربع السرعة، فينمو القطر بمعامل جذر 2 إلى نحو 79.5 mm عند 200 V، لا إلى 112 mm. مربع نصف القطر هو الذي يتناسب مع الجهد، وهو خط رسمك نفسه.",
      "Verdict on your prediction: the diameter does not double when the voltage doubles. At 100 V and the same field of 1.20 mT the diameter is about 56.0 mm, and doubling the voltage raises the electron speed by the square root only, because the energy eV is proportional to the speed squared, so the diameter grows by a factor of root 2 to about 79.5 mm at 200 V, not to 112 mm. It is the radius squared that is proportional to the voltage, which is the line of your graph itself.");
  var div=document.createElement("div");
  div.className="c34-result";div.id="exp34Result";
  div.innerHTML="<b>"+L34("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED34.choiceEn:PRED34.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L34("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn34=btn.onclick;
    btn.onclick=function(){
      if(is34()&&!PRED34){flashPred();return;}
      var r=prevBtn34.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED34)LAB_SESSION.pred34=PRED34;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter34=enterLab;
    enterLab=function(){
      if(is34()&&!PRED34){try{render34();}catch(e){}flashPred();return;}
      return prevEnter34.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen34=openExp;
    openExp=function(n){
      var r=prevOpen34.apply(this,arguments);
      try{if(+n===34)render34();else hide34();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang34=applyLang;
    applyLang=function(l){
      var r=prevLang34.apply(this,arguments);
      try{if(is34())render34();else hide34();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp34=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp34.apply(this,arguments);
      try{if(exp&&exp.n===34&&PRED34)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is34())render34();}catch(e){}
})();
