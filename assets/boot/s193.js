
"use strict";
/* =====================================================================
   Exp 40 ONLY (Lab System V2, third conversion after the Exp 83
   pilot and Exp 62): prep contract + prediction. Additive and
   confined to experiment 40: it restructures ONLY 40's prep screen
   into Aim, Method, Learning objectives, Theory, Principle (content
   re-sectioned from 40's existing goal, instructions and theory
   entry, physics untouched), and locks 40's enter-lab action behind
   one committed prediction, stored with the lab session and shown
   back on the result screen next to the measured outcome. The bench,
   its model, gates, tolerances, tables, graph and scoring are not
   touched, and no other experiment's prep screen changes.
   ===================================================================== */
(function(){
var PRED40=null;
var PRED_Q={
  ar:"المحلّل واقف الآن موازيًا للمستقطِب (الزاوية 0°) ومقياس الإضاءة يقرأ أعلى شدة له. لو دوّرت المحلّل ببطء ناحية وضع التعامد عند 90°، شدة الضوء اللي هيقراها المقياس هتتغير ازاي؟",
  en:"The analyzer now stands parallel to the polarizer (angle 0 degrees) and the light meter reads its highest intensity. If you rotate the analyzer slowly toward the crossed position at 90 degrees, how will the intensity the meter reads change?"};
var PRED_OPTS=[
  {ar:"هتتناقص تدريجيًا مع مربع جيب تمام الزاوية: عند 45° تبقى نصف الشدة بالضبط، وعند التعامد 90° تنعدم تمامًا",en:"It falls gradually with the square of the cosine of the angle: at 45 degrees exactly half the intensity remains, and at the crossed position of 90 degrees it vanishes completely"},
  {ar:"هتتناقص مع جيب تمام الزاوية نفسه لا مربعه: عند 60° تبقى نصف الشدة",en:"It falls with the cosine of the angle itself, not its square: at 60 degrees half the intensity remains"},
  {ar:"هتفضل ثابتة تقريبًا طول ما المحلّل بيدور، وبعدين تنعدم فجأة عند 90° بالضبط",en:"It stays almost constant while the analyzer turns, then vanishes suddenly at exactly 90 degrees"}];
function L40(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is40(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===40);}catch(e){return false;}}
function is62(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===62);}catch(e){return false;}}
function is83(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===83);}catch(e){return false;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c40-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c40-opt'+(PRED40&&PRED40.i===i?" sel":"")+'" data-pred40="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L40("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L40("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c40-locknote" id="exp40LockNote"></p>';
}
function render40(){
  if(!is40()){hide40();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp40Method"),obj=mkCard("exp40Objectives"),princ=mkCard("exp40Principle"),pred=mkCard("exp40Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L40("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L40("ركّب إعداد مصباح من قائمة العينات في الدوك، واختر مهمة «المرحلة 1: زاوية المحلّل» من القائمة الجانبية.","Fit a lamp configuration from the dock sample menu, and choose the Stage 1: analyzer angle task in the side menu.")+"</li>"
    +"<li>"+L40("شغّل المصباح بضغط جسمه في المشهد: المستقطِب ثابت والمحلّل وحده يدور.","Switch the lamp on by tapping its body in the scene: the polarizer is fixed and only the analyzer turns.")+"</li>"
    +"<li>"+L40("دوّر المحلّل بسحب قرصه بيدك حول مركزه حتى يقف مؤشره على الزاوية التي تريدها على حلقة الدرجات، واقرأ الشدة على مقياس الإضاءة.","Rotate the analyzer by dragging its disc around its centre until its pointer stands at your angle on the degree ring, and read the intensity on the light meter.")+"</li>"
    +"<li>"+L40("اضغط زر التسجيل: يدخل الصف بالزاوية التي وقف عندها القرص فعلًا وقراءة المقياس عندها.","Press the record button: the row enters with the angle the disc actually stood at and the meter reading there.")+"</li>"
    +"<li>"+L40("كرر حتى تجمع سبع زوايا على الأقل بينها 0° و90°، موزعة على المدى كله، فرسمك وميل خطك أسفل مساحة العمل.","Repeat until you have at least seven angles including 0 and 90 degrees, spread over the whole range; your graph and its slope sit below the workspace.")+"</li>"
    +"<li>"+L40("بدّل إلى مهمة «المرحلة 2: حكم الشبكة»، ودوّر شبكة الأسلاك إلى اتجاهاتها الثلاثة المعلنة، واحكم عند كل اتجاه من المستقبِل وسجّل حكمك.","Switch to the Stage 2: grid verdict task, rotate the wire grid to its three stated orientations, judge at each one from the receiver, and record your verdict.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L40("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L40("تدوّر المحلّل بيدك وتقرأ زاويته على حلقة الدرجات وشدته على مقياس الإضاءة عند كل زاوية.","Rotate the analyzer by hand, read its angle on the degree ring and its intensity on the light meter at every angle.")+"</li>"
    +"<li>"+L40("ترسم الشدة مقابل مربع جيب تمام الزاوية وتستخرج I0 من ميل الخط، وتقارنه بقراءتك عند صفر درجة، وتقرأ فحص التعامد عند 90°.","Plot intensity against cos squared of the angle, extract I0 from the slope of the line, compare it with your zero degree reading, and read the crossed check at 90 degrees.")+"</li>"
    +"<li>"+L40("تحكم على اتجاهات شبكة الأسلاك الثلاثة من قراءة المستقبِل: الموازي للمجال يحجب، والعمودي يمرّر، وعند 45° يمر النصف.","Judge the three wire grid orientations from the receiver reading: parallel to the field blocks, across it passes, and at 45 degrees half passes.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L40("مبدأ العمل","Principle of work")+"</h2><p>"
    +L40("المستقطِب لا يمرّر إلا مركّبة المجال الكهربائي الواقعة على محور نفاذه. فإذا دار المحلّل بزاوية θ عن المستقطِب صارت السعة النافذة هي إسقاط المجال على المحور، E·cosθ، وبما أن الشدة تتبع مربع السعة جاءت الشدة النافذة I0·cos²θ: كاملة عند التوازي، ونصفها بالضبط عند 45°، وصفر عند التعامد 90°. والضوء الطبيعي يفقد نصف شدته عند أول مرشح مهما كانت زاويته، وقانون مالوس يبدأ من المرشح الثاني. وشبكة الأسلاك تصنع الشيء نفسه للميكروويف: أسلاكها الموازية للمجال تحجبه، والعابرة له تمرّره.",
    "A polarizer passes only the component of the electric field along its transmission axis. When the analyzer turns by theta from the polarizer, the transmitted amplitude is the projection E cos theta, and because intensity follows the square of the amplitude, the transmitted intensity is I0 cos squared theta: full at 0 degrees, exactly half at 45 degrees, and zero at the crossed 90 degrees. Unpolarized light loses half its intensity at the first filter whatever its angle, and Malus's law runs from the second filter on. A wire grid does the same for microwaves: wires parallel to the field block it, and wires across it pass it.")
    +'</p><div class="c40-formula" dir="ltr">I = I<sub>0</sub> &middot; cos&sup2;&theta; &nbsp;&nbsp; , &nbsp;&nbsp; at 45&deg;: I = I<sub>0</sub>/2 &nbsp;&nbsp; , &nbsp;&nbsp; at 90&deg;: I = 0</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred40]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred40"));};});
  syncGate();
}
function hide40(){
  ["exp40Method","exp40Objectives","exp40Principle","exp40Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!is40()&&!is62()&&!is83()){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c40-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is40()){
    var ok=!!PRED40;
    btn.disabled=!ok;btn.classList.toggle("c40-locked",!ok);
    var note=document.getElementById("exp40LockNote");
    if(note)note.textContent=ok
      ?L40("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L40("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!is62()&&!is83()){btn.disabled=false;btn.classList.remove("c40-locked");}
}
function flashPred(){
  var p=document.getElementById("exp40Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c40-flash");void p.offsetWidth;p.classList.add("c40-flash");
}
function choosePred(i){
  PRED40={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred40=PRED40;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred40=PRED40;}catch(e){}
  render40();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp40Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[40]:null;}catch(e){}
  if(rep){try{rep.pred40={i:PRED40.i,correct:PRED40.correct,choiceAr:PRED40.choiceAr,choiceEn:PRED40.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred40=PRED40;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench&&Array.isArray(s.bench.cfgs)&&typeof pl40Extract==="function"&&typeof pl40Cfg==="function"){
      var cfg=pl40Cfg(s.bench),ex=pl40Extract(cfg);
      var nm=["A","B","C"][s.bench.ix||0];
      var I0row=cfg.rows.find(function(r){return r.th===0;});
      if(ex.ok&&ex.fit&&I0row){
        meas=L40("نتيجتك المقاسة في الجلسة دي: على إعداد المصباح "+nm+" سجّلت "+cfg.rows.length+" زاوية، وميل خطك (I0 المستخرج من رسمك) "+ex.fit.slope.toFixed(1)+" لوكس مقابل الشدة التي قرأتها أنت عند 0° وهي "+I0row.I+" لوكس، بنسبة فرق "+ex.pctDiff.toFixed(1)+"٪، وأحكامك الصحيحة على اتجاهات الشبكة "+ex.correct+" من 3.",
          "Your measured outcome in this session: on lamp configuration "+nm+" you recorded "+cfg.rows.length+" angles, the slope of your line (your extracted I0) is "+ex.fit.slope.toFixed(1)+" lux against the intensity you yourself read at 0 degrees, "+I0row.I+" lux, a difference of "+ex.pctDiff.toFixed(1)+"%, and your correct verdicts on the grid orientations are "+ex.correct+" of 3.");
      }
    }
  }catch(e){}
  var verdict=PRED40.correct
    ?L40("والحكم على توقعك: اتفق مع قانون مالوس فعلًا. الشدة النافذة تتبع مربع جيب تمام الزاوية بين محوري المستقطِب والمحلّل: نصفها بالضبط عند 45° وصفرها الكامل عند التعامد 90°، وهو المنحنى نفسه الذي بنيته من قراءاتك على المقياس.",
      "Verdict on your prediction: it agrees with Malus's law. The transmitted intensity follows the square of the cosine of the angle between the axes of polarizer and analyzer: exactly half of it at 45 degrees and its complete zero at the crossed position of 90 degrees, the very curve you built from your own meter readings.")
    :L40("والحكم على توقعك: لم يتفق مع قانون مالوس. الشدة النافذة تتبع مربع جيب تمام الزاوية، لا جيب التمام نفسه ولا ثباتًا يعقبه انعدام فجائي: نصفها بالضبط عند 45° وصفرها الكامل عند التعامد 90°، وهو المنحنى نفسه الذي بنيته من قراءاتك على المقياس.",
      "Verdict on your prediction: it does not agree with Malus's law. The transmitted intensity follows the square of the cosine of the angle, not the cosine itself and not a constancy followed by a sudden vanishing: exactly half of it at 45 degrees and its complete zero at the crossed position of 90 degrees, the very curve you built from your own meter readings.");
  var div=document.createElement("div");
  div.className="c40-result";div.id="exp40Result";
  div.innerHTML="<b>"+L40("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED40.choiceEn:PRED40.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L40("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 40 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn40=btn.onclick;
    btn.onclick=function(){
      if(is40()&&!PRED40){flashPred();return;}
      var r=prevBtn40.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED40)LAB_SESSION.pred40=PRED40;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter40=enterLab;
    enterLab=function(){
      if(is40()&&!PRED40){try{render40();}catch(e){}flashPred();return;}
      return prevEnter40.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen40=openExp;
    openExp=function(n){
      var r=prevOpen40.apply(this,arguments);
      try{if(+n===40)render40();else hide40();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang40=applyLang;
    applyLang=function(l){
      var r=prevLang40.apply(this,arguments);
      try{if(is40())render40();else hide40();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp40=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp40.apply(this,arguments);
      try{if(exp&&exp.n===40&&PRED40)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is40())render40();}catch(e){}
})();
