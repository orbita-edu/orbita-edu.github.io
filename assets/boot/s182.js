
"use strict";
/* =====================================================================
   Exp 83 ONLY (Lab System V2, pilot step 2): prep contract + prediction.
   Additive and confined to experiment 83: it restructures ONLY 83's
   prep screen into Aim, Method, Learning objectives, Theory, Principle
   (content re-sectioned from 83's existing goal, instructions and
   theory entry, physics untouched), and locks 83's enter-lab action
   behind one committed prediction, stored with the lab session and
   shown back on the result screen next to the measured outcome.
   The bench, its model, gates, tolerances, tables, graph and scoring
   are not touched, and no other experiment's prep screen changes.
   ===================================================================== */
(function(){
var PRED83=null;
var PRED_Q={
  ar:"عدسة محدبة بعدها البؤري 12 cm، وجسم واقف على بعد 24 cm منها، وهو ضعف البعد البؤري بالضبط. قبل ما تدخل المعمل: الصورة الحقيقية هتتكون فين؟",
  en:"A convex lens has a focal length of 12 cm, and an object stands 24 cm from it, exactly twice the focal length. Before you enter the lab: where will the real image form?"};
var PRED_OPTS=[
  {ar:"على بعد 24 cm من العدسة، بحجم الجسم نفسه ومقلوبة",en:"24 cm from the lens, the same size as the object and inverted"},
  {ar:"على بعد 12 cm من العدسة، عند البؤرة نفسها",en:"12 cm from the lens, at the focus itself"},
  {ar:"مش هتتكون صورة حقيقية على شاشة أصلًا، لأن الصورة تقديرية",en:"No real image will form on a screen at all, because the image is virtual"}];
function L83(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is83(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===83);}catch(e){return false;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c83-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c83-opt'+(PRED83&&PRED83.i===i?" sel":"")+'" data-pred83="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L83("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L83("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c83-locknote" id="exp83LockNote"></p>';
}
function render83(){
  if(!is83()){hide83();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp83Method"),obj=mkCard("exp83Objectives"),princ=mkCard("exp83Principle"),pred=mkCard("exp83Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L83("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L83("ركّب عينة من الصينية: العدسة عند 50 cm والمرآة عند 92 cm على القضيب.","Fit a sample from the tray: the lens stands at 50 cm and the mirror at 92 cm on the rail.")+"</li>"
    +"<li>"+L83("اسحب الجسم المضيء إلى بعد جسم جديد، وحرّك الشاشة ذهابًا وإيابًا حتى تبلغ الصورة أقصى حدة.","Drag the illuminated object to a new object distance, and move the screen back and forth until the image is at its sharpest.")+"</li>"
    +"<li>"+L83("اضغط «تسجيل القياس»: يدخل بعد الجسم وبعد الصورة من موضعي الوقوف على المسطرة.","Press Record the run: the object and image distances enter from the standing positions on the ruler.")+"</li>"
    +"<li>"+L83("كرر حتى تجمع 6 قياسات محسوبة عند أبعاد متباعدة، بينها بعد لا يتجاوز ضعف البعد البؤري.","Repeat until you have 6 counted runs at well spread distances, one of them not exceeding twice the focal length.")+"</li>"
    +"<li>"+L83("بدّل إلى العنصر الآخر من لوحة التبديل وكرر، ثم اقرأ البعد البؤري المستخرج أسفل مساحة العمل.","Swap to the other element from the swap panel and repeat, then read the extracted focal length below the workspace.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L83("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L83("تكوّن صورة حقيقية حادة على شاشة، وتميّز موضع حدتها الوحيد عن البقع الضبابية حوله.","Form a sharp real image on a screen, and tell its one sharp position from the blurred patches around it.")+"</li>"
    +"<li>"+L83("تبني جدول بعد الجسم وبعد الصورة لعينة كاملة من مواضع الوقوف على المسطرة.","Build a full sample table of object and image distances from standing positions on the ruler.")+"</li>"
    +"<li>"+L83("تستخرج البعد البؤري من تقاطعي خط المقلوبات مع المحورين، وتقارنه بالاسمي المعلن للعينة.","Extract the focal length from the two intercepts of the reciprocal plot, and compare it with the sample's stated nominal value.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L83("مبدأ العمل","Principle of work")+"</h2><p>"
    +L83("قانون واحد يحكم العنصرين: مقلوب البعد البؤري يساوي مقلوب بعد الجسم زائد مقلوب بعد الصورة. وبإعادة ترتيبه يصير مقلوب بعد الصورة خطًا مستقيمًا في مقلوب بعد الجسم، ميله سالب واحد وتقاطعاه مع المحورين متساويان، وكل منهما مقلوب البعد البؤري نفسه. فالبعد البؤري المستخرج لعينتك هو متوسط القيمتين المقروءتين من التقاطعين، ويقارن بالاسمي المعلن لها.",
    "One law governs both elements: the reciprocal of the focal length equals the reciprocal of the object distance plus the reciprocal of the image distance. Rearranged, the reciprocal of the image distance is a straight line in the reciprocal of the object distance, of slope minus one, whose two intercepts with the axes are equal, each of them the reciprocal of the focal length itself. So the extracted focal length of your sample is the mean of the two values read from the intercepts, compared with its stated nominal value.")
    +'</p><div class="c83-formula" dir="ltr">1/f = 1/u + 1/v &nbsp;&nbsp; , &nbsp;&nbsp; 1/v = 1/f &#8722; 1/u</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred83]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred83"));};});
  syncGate();
}
function hide83(){
  ["exp83Method","exp83Objectives","exp83Principle","exp83Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!is83()){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c83-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is83()){
    var ok=!!PRED83;
    btn.disabled=!ok;btn.classList.toggle("c83-locked",!ok);
    var note=document.getElementById("exp83LockNote");
    if(note)note.textContent=ok
      ?L83("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L83("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else{btn.disabled=false;btn.classList.remove("c83-locked");}
}
function flashPred(){
  var p=document.getElementById("exp83Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c83-flash");void p.offsetWidth;p.classList.add("c83-flash");
}
function choosePred(i){
  PRED83={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred83=PRED83;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred83=PRED83;}catch(e){}
  render83();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp83Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[83]:null;}catch(e){}
  if(rep){try{rep.pred83={i:PRED83.i,correct:PRED83.correct,choiceAr:PRED83.choiceAr,choiceEn:PRED83.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred83=PRED83;}catch(e){}
  var meta=rep&&rep.meta;
  var meas=meta?L83("نتيجتك المقاسة في الجلسة دي: البعد البؤري المستخرج للعدسة "+meta.fLext+" cm (الاسمي "+meta.fL+" cm)، وللمرآة "+meta.fMext+" cm (الاسمي "+meta.fM+" cm).",
    "Your measured outcome in this session: the extracted focal length of the lens is "+meta.fLext+" cm (nominal "+meta.fL+" cm), and of the mirror "+meta.fMext+" cm (nominal "+meta.fM+" cm)."):"";
  var verdict=PRED83.correct
    ?L83("والحكم على توقعك: اتفق مع القانون فعلًا. عند بعد بؤري 12 cm وبعد جسم 24 cm يعطي القانون بعد صورة 24 cm، وهي حالة تساوي البعدين والتكبير واحد، فالصورة حقيقية مقلوبة بحجم الجسم نفسه.",
      "Verdict on your prediction: it agrees with the law. At a focal length of 12 cm and an object distance of 24 cm the law gives an image distance of 24 cm, the equal distances case with magnification one, so the image is real, inverted and the same size as the object.")
    :L83("والحكم على توقعك: لم يتفق مع القانون. عند بعد بؤري 12 cm وبعد جسم 24 cm يعطي القانون بعد صورة 24 cm، وهي حالة تساوي البعدين والتكبير واحد، فالصورة حقيقية مقلوبة بحجم الجسم نفسه، لا عند البؤرة ولا تقديرية.",
      "Verdict on your prediction: it does not agree with the law. At a focal length of 12 cm and an object distance of 24 cm the law gives an image distance of 24 cm, the equal distances case with magnification one, so the image is real, inverted and the same size as the object, neither at the focus nor virtual.");
  var div=document.createElement("div");
  div.className="c83-result";div.id="exp83Result";
  div.innerHTML="<b>"+L83("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED83.choiceEn:PRED83.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L83("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 83 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn83=btn.onclick;
    btn.onclick=function(){
      if(is83()&&!PRED83){flashPred();return;}
      var r=prevBtn83.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED83)LAB_SESSION.pred83=PRED83;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter83=enterLab;
    enterLab=function(){
      if(is83()&&!PRED83){try{render83();}catch(e){}flashPred();return;}
      return prevEnter83.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen83=openExp;
    openExp=function(n){
      var r=prevOpen83.apply(this,arguments);
      try{if(+n===83)render83();else hide83();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang83=applyLang;
    applyLang=function(l){
      var r=prevLang83.apply(this,arguments);
      try{if(is83())render83();else hide83();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp83=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp83.apply(this,arguments);
      try{if(exp&&exp.n===83&&PRED83)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is83())render83();}catch(e){}
})();
