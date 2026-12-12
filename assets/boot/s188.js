
"use strict";
/* =====================================================================
   Exp 62 ONLY (Lab System V2, second conversion after the Exp 83
   pilot): prep contract + prediction. Additive and confined to
   experiment 62: it restructures ONLY 62's prep screen into Aim,
   Method, Learning objectives, Theory, Principle (content
   re-sectioned from 62's existing goal, instructions and theory
   entry, physics untouched), and locks 62's enter-lab action behind
   one committed prediction, stored with the lab session and shown
   back on the result screen next to the measured outcome. The bench,
   its model, gates, tolerances, tables, graph and scoring are not
   touched, and no other experiment's prep screen changes.
   ===================================================================== */
(function(){
var PRED62=null;
var PRED_Q={
  ar:"بتدوير طاولة المنشور ببطء، زاوية السقوط بتتغير والانحراف اللي بتقراه على التلسكوب بيتناقص خطوة بعد خطوة. لو كمّلت تدوير الطاولة في نفس الاتجاه بعد ما الانحراف يوصل أصغر قيمة له Dm، هيحصل ايه؟",
  en:"As you turn the prism table slowly, the angle of incidence changes and the deviation you read on the telescope falls step by step. If you keep turning the table in the same direction after the deviation reaches its smallest value Dm, what happens?"};
var PRED_OPTS=[
  {ar:"الانحراف هيقف عن النقصان ويبدأ يزيد تاني: القاع نقطة واحدة في المنحنى، والمسار عنده متماثل جوه المنشور",en:"The deviation stops falling and starts rising again: the bottom is a single point of the curve, and the path there is symmetric inside the prism"},
  {ar:"الانحراف هيكمّل نقصان لحد ما الشعاع يختفي خالص",en:"The deviation keeps falling until the ray disappears altogether"},
  {ar:"الانحراف هيثبت عند أصغر قيمة له مهما كمّلت تدوير الطاولة",en:"The deviation stays fixed at its smallest value however far you keep turning the table"}];
function L62(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is62(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===62);}catch(e){return false;}}
function is83(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===83);}catch(e){return false;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c62-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c62-opt'+(PRED62&&PRED62.i===i?" sel":"")+'" data-pred62="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L62("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L62("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c62-locknote" id="exp62LockNote"></p>';
}
function render62(){
  if(!is62()){hide62();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp62Method"),obj=mkCard("exp62Objectives"),princ=mkCard("exp62Principle"),pred=mkCard("exp62Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L62("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L62("شغّل المصدر من مفتاح الطاقة على المسدد، وافتح الغالق من ذراعه.","Switch the source on at the power switch on the collimator, and open the shutter by its lever.")+"</li>"
    +"<li>"+L62("قِس زاوية الرأس: أجلس انعكاس كل وجه على الشعيرة وسجّل قراءتي التلسكوب، فزاوية رأسك نصف الفرق بينهما.","Measure the apex angle: sit the reflection of each face on the crosshair and record the two telescope readings; your apex angle is half the difference between them.")+"</li>"
    +"<li>"+L62("اختر هدف الشعاع المنحرف وإحدى بدايات الصيد الثلاث.","Choose the deviated ray target and one of the three hunt starts.")+"</li>"
    +"<li>"+L62("اسحب طاولة المنشور خطوة خطوة واتبع الشعاع بالتلسكوب، وسجّل نقاط مسح في طريقك.","Drag the prism table step by step, follow the ray with the telescope, and note survey points on your way.")+"</li>"
    +"<li>"+L62("حين يقف الانحراف عن النقصان وينعكس، سجّل أصغر انحراف Dm عند القاع.","When the deviation stops falling and reverses, record the minimum deviation Dm at the bottom.")+"</li>"
    +"<li>"+L62("كرر الصيد من البدايتين الباقيتين: الاستخراج بمتوسط قيم n الثلاث.","Repeat the hunt from the two remaining starts: the extraction is the mean of the three n values.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L62("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L62("تقيس زاوية رأس منشور من قراءتي انعكاس وجهيه على الورنية بدقة 0.1 درجة.","Measure a prism's apex angle from the two face reflection readings on the vernier, to 0.1 degree.")+"</li>"
    +"<li>"+L62("تصطاد أصغر انحراف بيدك وتقف على قاع منحنى الانحراف الحقيقي عند خطوة الورنية.","Hunt the minimum deviation by hand and stand on the true bottom of the deviation curve at the vernier step.")+"</li>"
    +"<li>"+L62("تحسب معامل الانكسار من زاوية رأسك وأصغر انحرافك، وتأخذ متوسط الصيود الثلاثة.","Compute the refractive index from your apex angle and your minimum deviation, and take the mean of the three hunts.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L62("مبدأ العمل","Principle of work")+"</h2><p>"
    +L62("الشعاع العابر للمنشور ينكسر عند وجهيه بقانون سنل فينحرف عن اتجاهه الأصلي بزاوية δ = i1 + i2 − A. وبتدوير المنشور يمر الانحراف بحد أدنى وحيد Dm عند مسار متماثل داخل المنشور (i1 = i2 وr1 = r2 = A/2)، وعنده يعطي قانون سنل معامل الانكسار من زاوية الرأس وأصغر الانحراف وحدهما بصيغة مغلقة. فقراءتان على الورنية تكفيان لقياس n، وتكرار الصيد من ثلاث بدايات ومتوسطه يوزّع أثر خطوة الورنية الأخيرة.",
    "A ray crossing the prism refracts at its two faces by Snell's law and deviates from its original direction by an angle of deviation δ = i1 + i2 − A. As the prism is turned, the deviation passes through a single minimum Dm at a symmetric path inside the prism (i1 = i2 and r1 = r2 = A/2), where Snell's law gives the refractive index from the apex angle and the minimum deviation alone in a closed formula. Two vernier readings therefore suffice to measure n, and repeating the hunt from three starts and averaging spreads the effect of the last vernier step.")
    +'</p><div class="c62-formula" dir="ltr">n = sin((A + D<sub>m</sub>)/2) / sin(A/2) &nbsp;&nbsp; , &nbsp;&nbsp; δ = i<sub>1</sub> + i<sub>2</sub> &#8722; A</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred62]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred62"));};});
  syncGate();
}
function hide62(){
  ["exp62Method","exp62Objectives","exp62Principle","exp62Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!is62()&&!is83()){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c62-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is62()){
    var ok=!!PRED62;
    btn.disabled=!ok;btn.classList.toggle("c62-locked",!ok);
    var note=document.getElementById("exp62LockNote");
    if(note)note.textContent=ok
      ?L62("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L62("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!is83()){btn.disabled=false;btn.classList.remove("c62-locked");}
}
function flashPred(){
  var p=document.getElementById("exp62Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c62-flash");void p.offsetWidth;p.classList.add("c62-flash");
}
function choosePred(i){
  PRED62={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred62=PRED62;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred62=PRED62;}catch(e){}
  render62();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp62Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[62]:null;}catch(e){}
  if(rep){try{rep.pred62={i:PRED62.i,correct:PRED62.correct,choiceAr:PRED62.choiceAr,choiceEn:PRED62.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred62=PRED62;}catch(e){}
  var meta=rep&&rep.meta;
  var meas=meta?L62("نتيجتك المقاسة في الجلسة دي: زاوية رأسك المقاسة من قراءتيك A = "+meta.A+"°، ومتوسط معامل الانكسار المستخرج من صيودك الثلاثة n = "+meta.nExt+"، وزجاج العينة ("+meta.glass+") معامل انكساره الحقيقي "+meta.nAcc+".",
    "Your measured outcome in this session: your apex angle measured from your two readings is A = "+meta.A+" degrees, the mean refractive index extracted from your three hunts is n = "+meta.nExt+", and the sample glass ("+meta.glass+") has a true index of "+meta.nAcc+"."):"";
  var verdict=PRED62.correct
    ?L62("والحكم على توقعك: اتفق مع قانون المنشور فعلًا. منحنى الانحراف له قاع وحيد عند المسار المتماثل، فإذا واصلت تدوير الطاولة في نفس الاتجاه بعد بلوغه صعد الانحراف من جديد، وهذا هو القاع نفسه الذي اصطدته بيدك ثلاث مرات.",
      "Verdict on your prediction: it agrees with the prism law. The deviation curve has a single bottom at the symmetric path, so if you keep turning the table in the same direction after reaching it, the deviation climbs again, and this is the very bottom you hunted by hand three times.")
    :L62("والحكم على توقعك: لم يتفق مع قانون المنشور. منحنى الانحراف له قاع وحيد عند المسار المتماثل: قبله يتناقص الانحراف مع التدوير، وبعده يتصاعد من جديد، فلا هو يواصل النقصان ولا يثبت عند أصغر قيمة.",
      "Verdict on your prediction: it does not agree with the prism law. The deviation curve has a single bottom at the symmetric path: before it the deviation falls as you turn, and after it the deviation climbs again, so it neither keeps falling nor stays fixed at its smallest value.");
  var div=document.createElement("div");
  div.className="c62-result";div.id="exp62Result";
  div.innerHTML="<b>"+L62("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED62.choiceEn:PRED62.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L62("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 62 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn62=btn.onclick;
    btn.onclick=function(){
      if(is62()&&!PRED62){flashPred();return;}
      var r=prevBtn62.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED62)LAB_SESSION.pred62=PRED62;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter62=enterLab;
    enterLab=function(){
      if(is62()&&!PRED62){try{render62();}catch(e){}flashPred();return;}
      return prevEnter62.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen62=openExp;
    openExp=function(n){
      var r=prevOpen62.apply(this,arguments);
      try{if(+n===62)render62();else hide62();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang62=applyLang;
    applyLang=function(l){
      var r=prevLang62.apply(this,arguments);
      try{if(is62())render62();else hide62();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp62=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp62.apply(this,arguments);
      try{if(exp&&exp.n===62&&PRED62)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is62())render62();}catch(e){}
})();
