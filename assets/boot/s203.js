
"use strict";
/* =====================================================================
   Exp 84 ONLY (Lab System V2, fifth conversion after the Exp 83
   pilot, Exp 62, Exp 40 and Exp 86): prep contract + prediction.
   Additive and confined to experiment 84: it restructures ONLY 84's
   prep screen into Aim, Method, Learning objectives, Theory,
   Principle (content re-sectioned from 84's existing goal,
   instructions and theory entry, physics untouched), and locks 84's
   enter-lab action behind one committed prediction, stored with the
   lab session and shown back on the result screen next to the
   measured outcome. The bench, its generator, gates, tolerances,
   tables, graph, extraction and scoring are not touched, and no
   other experiment's prep screen changes.
   ===================================================================== */
(function(){
var PRED84=null;
var PRED_Q={
  ar:"قست العدسة الأولى وحدها فطلع بعدها البؤري 15 cm، وقست العدسة الثانية وحدها فطلع بعدها البؤري 10 cm. دلوقتي هتلصقهما تمامًا في حامل واحد وتقيس التركيبة. البعد البؤري للتركيبة هيكون كام تقريبًا؟",
  en:"You measured the first lens alone and its focal length came out 15 cm, and you measured the second lens alone at 10 cm. Now you press them fully together in one holder and measure the combination. Its focal length will be approximately?"};
var PRED_OPTS=[
  {ar:"حوالي 6 cm: المقلوبات هي اللي بتتجمع، فمقلوب بعد التركيبة يساوي 1/15 + 1/10، فيطلع بعد التركيبة أقصر من كل عدسة وحدها",en:"About 6 cm: it is the reciprocals that add, so 1/F = 1/15 + 1/10, and the combination focal length comes out shorter than either lens alone"},
  {ar:"25 cm: البعد البؤري للتركيبة هو مجموع البعدين البؤريين للعدستين",en:"25 cm: the focal length of the combination is the sum of the two focal lengths"},
  {ar:"12.5 cm: البعد البؤري للتركيبة هو متوسط البعدين البؤريين للعدستين",en:"12.5 cm: the focal length of the combination is the mean of the two focal lengths"}];
function L84(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is84(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===84);}catch(e){return false;}}
function isConverted84(n){return n===40||n===62||n===83||n===84||n===86||n===97||n===100||n===4||n===5||n===10;}
function curN84(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c84-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c84-opt'+(PRED84&&PRED84.i===i?" sel":"")+'" data-pred84="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L84("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L84("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c84-locknote" id="exp84LockNote"></p>';
}
function render84(){
  if(!is84()){hide84();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp84Method"),obj=mkCard("exp84Objectives"),princ=mkCard("exp84Principle"),pred=mkCard("exp84Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L84("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L84("ركّب مرحلة من القائمة الجانبية وعينة من قائمة العينات في الدوك: العدسة الأولى وحدها، ثم العدسة الثانية وحدها، ثم التركيبة متلاصقة، ولكل عينة جدولاها واستخراجها المحفوظة وحدها.","Fit a stage from the side menu and a sample from the dock sample menu: the first lens alone, then the second lens alone, then the combination in contact; every sample keeps its own two tables and extraction.")+"</li>"
    +"<li>"+L84("اسحب الجسم المضيء والشاشة بيدك على القضيب المدرج، وطارد حدة الصورة بشريط الحدة حتى تستقر حادة عند موضعها الحقيقي.","Drag the illuminated object and the screen by hand along the graduated rail, and chase the sharpness of the image with the sharpness bar until it settles sharp at its true position.")+"</li>"
    +"<li>"+L84("اضغط «تسجيل القياس»: يدخل بعد الجسم وبعد الصورة من موضعي الوقوف على المسطرة، والقياس غير الحاد أو بجسم داخل البؤرة مستبعد بسبب مسمّى.","Press Record the run: the object and image distances enter from the standing positions on the ruler, and a run that is unsharp, or with the object inside the focus, is excluded with its cause named.")+"</li>"
    +"<li>"+L84("كرر حتى تجمع 6 قياسات محسوبة عند أبعاد جسم متباعدة لكل مرحلة، بينها بعد لا يتجاوز ضعف بعد المرحلة البؤري.","Repeat until you have 6 counted runs at well spread object distances for each stage, one of them not exceeding twice the focal length of the stage.")+"</li>"
    +"<li>"+L84("في مرحلة التركيبة اسحب العدسة الثانية على حاملها المنزلق لترى أثر فجوة الهواء، ثم اضغط العدسة الأولى فتلتصق العدستان تمامًا، وهو الوضع الوحيد الذي تُقاس فيه التركيبة.","In the combination stage, drag the second lens on its sliding mount to see the effect of an air gap, then tap the first lens so the two are pressed fully together, the only state in which the combination is measured.")+"</li>"
    +"<li>"+L84("افتح لوحة الرسم: خط مقلوب بعد الصورة ضد مقلوب بعد الجسم يعطي البعد البؤري من تقاطعيه مع المحورين، ومن قياسات التركيبة تتحقق من قاعدة الجمع بأرقامك.","Open the graph panel: the line of the reciprocal of the image distance against the reciprocal of the object distance gives the focal length from its two intercepts with the axes, and from the combination runs you verify the addition rule with your own numbers.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L84("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L84("تطارد حدة الصورة على الشاشة وتسجّل قياسات محسوبة عند أبعاد جسم متباعدة لكل مرحلة من المراحل الثلاث.","Chase the sharpness of the image on the screen and record counted runs at well spread object distances for each of the three stages.")+"</li>"
    +"<li>"+L84("تستخرج البعد البؤري لكل مرحلة من تقاطعي خط المقلوبات مع المحورين، وتقارنه بالاسمي المعلن.","Extract the focal length of each stage from the two intercepts of its reciprocal line with the axes, and compare it with the stated nominal value.")+"</li>"
    +"<li>"+L84("تتحقق من قاعدة العدسات المتلاصقة بأرقامك: مقلوب بعد التركيبة يساوي مجموع مقلوبي البعدين، وتفسّر استبعاد قياس التركيبة المسجل بفجوة هوائية.","Verify the contact lenses rule with your own numbers: the reciprocal of the combination focal length equals the sum of the two reciprocals, and explain the exclusion of a combination run recorded with an air gap.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L84("مبدأ العمل","Principle of work")+"</h2><p>"
    +L84("العدسة الأولى تصنع من الجسم صورة وسيطة، وتلك الصورة هي نفسها جسم العدسة الثانية، فبتطبيق معادلة العدسة الرقيقة مرتين على التوالي يخرج بعد الصورة النهائية محكومًا بمجموع مقلوبي البعدين البؤريين. وحين تلتصق العدستان تمامًا في مستوٍ واحد تنهار الخطوتان في قانون واحد: مقلوب بعد التركيبة يساوي مجموع مقلوبي البعدين، وبالقوة البصرية، وهي مقلوب البعد البؤري بالأمتار ووحدتها الديوبتر، تصير القاعدة جمعًا مباشرًا: قوة التركيبة هي مجموع قوتي العدستين. أما بفجوة هوائية d بين العدستين فيُطرح من المجموع حد يساوي d على حاصل ضرب البعدين، فتضعف التركيبة ويطول بعدها الفعال، ولهذا لا تُقاس التركيبة إلا والفجوة صفر.","The first lens makes of the object an intermediate image, and that image is itself the object of the second lens, so applying the thin lens equation twice in succession gives a final image governed by the sum of the reciprocals of the two focal lengths. When the two lenses are pressed fully together in one plane, the two steps collapse into one law: the reciprocal of the combination focal length equals the sum of the two reciprocals. In terms of optical power, the reciprocal of the focal length in metres, whose unit is the dioptre, the rule is direct addition: the power of the combination is the sum of the powers of the two lenses. With an air gap d between the lenses, a term equal to d over the product of the two focal lengths is subtracted from the sum, so the combination weakens and its effective focal length grows, which is why the combination is measured only at zero gap.")
    +'</p><div class="c84-formula" dir="ltr">1/F = 1/f<sub>1</sub> + 1/f<sub>2</sub> &nbsp;&nbsp; , &nbsp;&nbsp; P = P<sub>1</sub> + P<sub>2</sub> &nbsp;&nbsp; , &nbsp;&nbsp; 1/F<sub>d</sub> = 1/f<sub>1</sub> + 1/f<sub>2</sub> &minus; d/(f<sub>1</sub>f<sub>2</sub>)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred84]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred84"));};});
  syncGate();
}
function hide84(){
  ["exp84Method","exp84Objectives","exp84Principle","exp84Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted84(curN84())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c84-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is84()){
    var ok=!!PRED84;
    btn.disabled=!ok;btn.classList.toggle("c84-locked",!ok);
    var note=document.getElementById("exp84LockNote");
    if(note)note.textContent=ok
      ?L84("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L84("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted84(curN84())){btn.disabled=false;btn.classList.remove("c84-locked");}
}
function flashPred(){
  var p=document.getElementById("exp84Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c84-flash");void p.offsetWidth;p.classList.add("c84-flash");
}
function choosePred(i){
  PRED84={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred84=PRED84;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred84=PRED84;}catch(e){}
  render84();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp84Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[84]:null;}catch(e){}
  if(rep){try{rep.pred84={i:PRED84.i,correct:PRED84.correct,choiceAr:PRED84.choiceAr,choiceEn:PRED84.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred84=PRED84;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===84&&lr.meta&&lr.result){
      meas=L84("نتيجتك المقاسة في الجلسة دي: استخرجت بعد العدسة الأولى "+lr.meta.f1ext+" cm وبعد الثانية "+lr.meta.f2ext+" cm، فتوقّعت قاعدة الجمع من قياسيك بعد تركيبة "+lr.meta.fPred+" cm، وجاء بعد التركيبة الذي قسته مباشرة "+lr.result.value+" cm مقابل اسمي الإلصاق التام "+lr.result.accepted+" cm، فاتفق المقاس مع المتوقع بنسبة خطأ "+(+lr.meta.verErr).toFixed(2)+"٪.",
        "Your measured outcome in this session: you extracted the focal length of the first lens as "+lr.meta.f1ext+" cm and of the second as "+lr.meta.f2ext+" cm, so the addition rule predicted from your own two measurements a combination focal length of "+lr.meta.fPred+" cm, and the combination focal length you measured directly came out "+lr.result.value+" cm against the full contact nominal of "+lr.result.accepted+" cm, the measured agreeing with the predicted to an error of "+(+lr.meta.verErr).toFixed(2)+"%.");
    }
  }catch(e){}
  var verdict=PRED84.correct
    ?L84("والحكم على توقعك: اتفق مع قاعدة الجمع فعلًا. المقلوبات والقوى هي التي تتجمع لا الأبعاد: 1/15 + 1/10 تساوي 1/6، فبعد التركيبة 6 cm، أقصر من كل عدسة وحدها، وهو ما تحققت منه بنفسك بقياسات المراحل الثلاث على المنصة.",
      "Verdict on your prediction: it agrees with the addition rule. It is the reciprocals and the powers that add, not the focal lengths: 1/15 + 1/10 equals 1/6, so the combination focal length is 6 cm, shorter than either lens alone, which is what you verified yourself with the measurements of the three stages on the bench.")
    :L84("والحكم على توقعك: لم يتفق مع قاعدة الجمع. البعد البؤري للتركيبة ليس مجموع البعدين ولا متوسطهما: المقلوبات والقوى هي التي تتجمع، فمقلوب بعد التركيبة يساوي 1/15 + 1/10 أي 1/6، وبعد التركيبة 6 cm، أقصر من كل عدسة وحدها، وهو ما تحققت منه بنفسك بقياسات المراحل الثلاث على المنصة.",
      "Verdict on your prediction: it does not agree with the addition rule. The focal length of the combination is neither the sum of the two focal lengths nor their mean: it is the reciprocals and the powers that add, so the reciprocal of the combination focal length equals 1/15 + 1/10, that is 1/6, and the combination focal length is 6 cm, shorter than either lens alone, which is what you verified yourself with the measurements of the three stages on the bench.");
  var div=document.createElement("div");
  div.className="c84-result";div.id="exp84Result";
  div.innerHTML="<b>"+L84("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED84.choiceEn:PRED84.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L84("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 84 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn84=btn.onclick;
    btn.onclick=function(){
      if(is84()&&!PRED84){flashPred();return;}
      var r=prevBtn84.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED84)LAB_SESSION.pred84=PRED84;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter84=enterLab;
    enterLab=function(){
      if(is84()&&!PRED84){try{render84();}catch(e){}flashPred();return;}
      return prevEnter84.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen84=openExp;
    openExp=function(n){
      var r=prevOpen84.apply(this,arguments);
      try{if(+n===84)render84();else hide84();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang84=applyLang;
    applyLang=function(l){
      var r=prevLang84.apply(this,arguments);
      try{if(is84())render84();else hide84();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp84=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp84.apply(this,arguments);
      try{if(exp&&exp.n===84&&PRED84)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is84())render84();}catch(e){}
})();
