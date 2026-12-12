
"use strict";
/* =====================================================================
   Exp 88 ONLY (Lab System V2, tenth conversion after the Exp 83
   pilot, Exp 62, Exp 40, Exp 86, Exp 84, Exp 85, Exp 31, Exp 32 and
   Exp 45): prep contract + prediction. Additive and confined to
   experiment 88: it restructures ONLY 88's prep screen into Aim,
   Method, Learning objectives, Theory, Principle (content
   re-sectioned from 88's own goal, instructions and theory entry,
   physics untouched), and locks 88's enter-lab action behind one
   committed prediction, stored with the lab session and shown back
   on the result screen next to the measured outcome. The bench,
   its generator, gates, tolerances, tables, graph, extraction and
   scoring are not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED88=null;
var PRED_Q={
  ar:"خرطوشة شق عرضها المعلن a يساوي 0.08 mm مركّبة على المنصة، والشاشة على بُعد L يساوي 1.60 m، وليزر هيليوم نيون طوله الموجي المقبول 632.8 nm. عرض النطاق المركزي W بين الصفرين الأولين، وموضعا الصفرين الأولين على مسطرة الشاشة، كام؟",
  en:"A slit cartridge of stated width a = 0.08 mm is fitted on the bench, the screen stands at a distance L = 1.60 m, and the laser is a helium-neon laser of accepted wavelength 632.8 nm. What are the width W of the central maximum between the first minima, and the positions of the two first minima on the screen ruler?"};
var PRED_OPTS=[
  {ar:"العرض W يساوي 2λL على a أي 25.3 mm تقريبًا، والصفران الأولان عند −12.7 و+12.7 mm",en:"The width W is 2λL over a, about 25.3 mm, and the first minima stand at −12.7 and +12.7 mm"},
  {ar:"العرض W يساوي 12.7 mm تقريبًا لأنه λL على a، والصفران الأولان عند −6.3 و+6.3 mm",en:"The width W is about 12.7 mm because it is λL over a, and the first minima stand at −6.3 and +6.3 mm"},
  {ar:"العرض W يساوي 50.6 mm تقريبًا، والصفران الأولان عند −25.3 و+25.3 mm",en:"The width W is about 50.6 mm, and the first minima stand at −25.3 and +25.3 mm"}];
function L88(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is88(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===88);}catch(e){return false;}}
function isConverted88(n){return n===31||n===32||n===40||n===45||n===62||n===83||n===84||n===85||n===86||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN88(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c88-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c88-opt'+(PRED88&&PRED88.i===i?" sel":"")+'" data-pred88="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L88("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L88("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c88-locknote" id="exp88LockNote"></p>';
}
function render88(){
  if(!is88()){hide88();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp88Method"),obj=mkCard("exp88Objectives"),princ=mkCard("exp88Principle"),pred=mkCard("exp88Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L88("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L88("ركّب خرطوشة شق من قائمة العينات في الدوك (0.04 أو 0.08 أو 0.16 mm)، وشغّل طاقة الليزر من مفاتيح المنصة وتأكد أن مصراعه مفتوح، وأظلم الغرفة من مفتاح إضاءتها.","Fit a slit cartridge from the dock sample menu (0.04, 0.08 or 0.16 mm), switch the laser power on at the bench switches and make sure its shutter is open, and darken the room at its lights switch.")+"</li>"
    +"<li>"+L88("اسحب الشاشة بيدك على السكة إلى مسافة L من اختيارك بين 1.50 و2.00 m، واقرأها بعينك من مسطرة السكة المكبرة لأقرب سنتيمتر.","Drag the screen by hand along the rail to a distance L of your choice between 1.50 and 2.00 m, and read it with your eye from the magnified rail scale to the nearest centimetre.")+"</li>"
    +"<li>"+L88("اسحب المؤشرين على وجه الشاشة حتى يقف كل منهما على حافة صفر أول من صفرَي النطاق المركزي، في حدود تسامح الوقوف المعلن 0.15 mm.","Drag the two cursors on the face of the screen until each stands on the edge of a first minimum of the central maximum, within the stated placement tolerance of 0.15 mm.")+"</li>"
    +"<li>"+L88("سجّل القياس بزر التسجيل: يدخل بالمسافة الواقفة والعرض W الواقف بين مؤشريك نفسيهما. وقياس بإضاءة مضاءة أو على الصفرين الثانيين يُستبعد، بسبب مكتوب باسمه.","Record the run with the record button: it enters with the standing distance and the standing width W between your cursors themselves. A run with the lights on or on the second minima is excluded, with its cause written by name.")+"</li>"
    +"<li>"+L88("كرر عند خمس مسافات مختلفة على الأقل وبخرطوشة واحدة ثابتة، فتُبنى نقاط W ضد L من قياساتك المحسوبة.","Repeat at at least five different distances with one fixed cartridge, and the points of W against L are built from your counted runs.")+"</li>"
    +"<li>"+L88("افتح الاستخراج: خط القانون يمر بالأصل وميله 2λ على a، وطولك الموجي هو الميل في a على 2، مقابل المقبول 632.8 nm ونسبة خطئك. إكمال أي خرطوشة واحدة يحقق هدف التجربة.","Open the extraction: the line of the law passes through the origin with slope 2λ over a, and your wavelength is the slope times a over 2, against the accepted 632.8 nm and your percentage error. Completing any one cartridge satisfies the goal of the experiment.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L88("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L88("تفسّر نمط الشق المفرد بمبدأ هيجنز: كل نقطة في الشق مصدر موجة ثانوية، وفرق المسار بين أشعة الحافتين a في sinθ، فيقف الصفران الأولان حيث يساوي λ بالضبط، والنطاق المركزي ضعف عرض أي نطاق جانبي.","Explain the single-slit pattern by the Huygens principle: every point of the slit is a source of a secondary wavelet, and the path difference between the rays of the two edges is a times sinθ, so the first minima stand exactly where it equals λ, and the central maximum is twice as wide as any side maximum.")+"</li>"
    +"<li>"+L88("تقيس العرض W فرقًا بين موضعي مؤشرين تسحبهما بيدك على النمط الحي، وتقرأ المسافة L بعينك على مسطرة السكة المكبرة، وتحترم بوابات المنصة: لا قياس محسوب بإضاءة مضاءة ولا على الصفرين الثانيين ولا خارج تسامح 0.15 mm.","Measure the width W as a difference between the positions of two cursors you drag by hand on the live pattern, read the distance L with your eye on the magnified rail scale, and respect the gates of the bench: no counted run with the lights on, on the second minima, or beyond the 0.15 mm tolerance.")+"</li>"
    +"<li>"+L88("تبني جدول W ضد L من خمسة قياسات محسوبة عند خمس مسافات مختلفة لشق واحد، وتلائم خطًا يمر بالأصل، وتستخرج الطول الموجي من الميل في a على 2 وتقارنه بالمقبول 632.8 nm.","Build a table of W against L from five counted runs at five different distances for one slit, fit a line through the origin, and extract the wavelength as the slope times a over 2, comparing it with the accepted 632.8 nm.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L88("مبدأ العمل","Principle of work")+"</h2><p>"
    +L88("يعبر شعاع الليزر شقًا عرضه المعلن a، فتصير كل نقطة فيه مصدرًا لموجة ثانوية بحسب مبدأ هيجنز، وتتداخل الموجات على الشاشة عند المسافة L. في الاتجاه الأمامي تصل كلها متفقة الطور فيتكوّن النطاق المركزي الساطع، وبميل الاتجاه بزاوية θ يقطع شعاع إحدى الحافتين مسارًا أطول من شعاع الأخرى بمقدار a في sinθ؛ فحين يبلغ طولًا موجيًا كاملًا تلغي الموجات بعضها تمامًا ويظهر الصفر الأول، ومنه شرط الأصفار a في sinθ تساوي m في λ. وبين الصفرين الأولين يقع النطاق المركزي، وعرضه ضعف أي نطاق جانبي لأن صفرَيه أول صفرين من المركز في الاتجاهين. ولصغر الزوايا يقف الصفر الأول عند x تساوي λL على a، فالعرض الكلي W يساوي 2λL على a: علاقة خطية في L ميلها 2λ على a يحمل الطول الموجي نفسه. وعلى هذه المنصة يُرسم النمط حيًا بدالة سنك تربيع نفسها التي يبني عليها الاستخراج أصفاره، فالحافة التي تطاردها حقيقية.",
    "The laser beam crosses a slit of stated width a, and every point of it becomes a source of a secondary wavelet by the Huygens principle, and the wavelets interfere on the screen at the distance L. In the forward direction they all arrive in phase and build the bright central maximum, and as the direction tilts by an angle θ the ray from one edge travels a path longer than the ray from the other by a times sinθ; when it reaches one full wavelength the wavelets cancel completely and the first minimum appears, giving the minima condition a times sinθ equals m times λ. Between the two first minima lies the central maximum, twice as wide as any side maximum because its minima are the first met from the centre in the two directions. The angles are small, so the first minimum stands at x = λL over a, and the full width W is 2λL over a: a linear relation in L whose slope, 2λ over a, carries the wavelength itself. On this bench the pattern is drawn live by the same sinc-squared function whose minima the extraction is built on, so the edge you hunt is real.")
    +'</p><div class="c88-formula" dir="ltr">W = 2&lambda;&thinsp;L / a &nbsp;&nbsp; , &nbsp;&nbsp; &lambda; = slope &middot; a / 2 &nbsp;&nbsp; , &nbsp;&nbsp; a&thinsp;sin&thinsp;&theta; = m&thinsp;&lambda;</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred88]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred88"));};});
  syncGate();
}
function hide88(){
  ["exp88Method","exp88Objectives","exp88Principle","exp88Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted88(curN88())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c88-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is88()){
    var ok=!!PRED88;
    btn.disabled=!ok;btn.classList.toggle("c88-locked",!ok);
    var note=document.getElementById("exp88LockNote");
    if(note)note.textContent=ok
      ?L88("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L88("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted88(curN88())){btn.disabled=false;btn.classList.remove("c88-locked");}
}
function flashPred(){
  var p=document.getElementById("exp88Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c88-flash");void p.offsetWidth;p.classList.add("c88-flash");
}
function choosePred(i){
  PRED88={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred88=PRED88;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred88=PRED88;}catch(e){}
  render88();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp88Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[88]:null;}catch(e){}
  if(rep){try{rep.pred88={i:PRED88.i,correct:PRED88.correct,choiceAr:PRED88.choiceAr,choiceEn:PRED88.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred88=PRED88;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===88&&lr.meta&&lr.result){
      meas=L88("نتيجتك المقاسة في الجلسة دي: لخرطوشة شق عرضها "+lr.meta.slit+" mm جاء ميل خطك "+lr.meta.slope+" mm/m من "+lr.meta.runs+" قياسات محسوبة، واستخرجت طولًا موجيًا "+lr.result.value+" nm مقابل المقبول "+lr.result.accepted+" nm، بنسبة خطأ "+(+lr.result.errPct).toFixed(1)+"٪.",
        "Your measured outcome in this session: for the slit cartridge of width "+lr.meta.slit+" mm your line's slope came out as "+lr.meta.slope+" mm/m from "+lr.meta.runs+" counted runs, and you extracted a wavelength of "+lr.result.value+" nm against the accepted "+lr.result.accepted+" nm, with an error of "+(+lr.result.errPct).toFixed(1)+"%.");
    }
  }catch(e){}
  var verdict=PRED88.correct
    ?L88("والحكم على توقعك: اتفق مع القانون فعلًا. العرض بين الصفرين الأولين هو W تساوي 2λL على a: ‏2 في 632.8 نانومتر في 1.60 m على 0.08 mm تساوي 25.3 mm تقريبًا، والصفران الأولان على بعد نصف العرض من المركز في الاتجاهين، عند −12.7 و+12.7 mm، وهي الطريقة نفسها التي استخرجت بها طولك الموجي على المنصة.",
      "Verdict on your prediction: it agrees with the law. The width between the first minima is W = 2 lambda L over a: 2 times 632.8 nm times 1.60 m over 0.08 mm is about 25.3 mm, and the first minima stand half the width from the centre in the two directions, at −12.7 and +12.7 mm, and it is the same method by which you extracted your wavelength on the bench.")
    :PRED88.i===1
    ?L88("والحكم على توقعك: وقفت عند نصف العرض. ‏12.7 mm هي λL على a، أي المسافة من المركز إلى صفر أول واحد، لكن العرض W يُقاس بين الصفرين الأولين في الاتجاهين معًا فيتضاعف: 2 في 12.7 تساوي 25.3 mm تقريبًا، والصفران عند −12.7 و+12.7 mm لا عند −6.3 و+6.3.",
      "Verdict on your prediction: you stopped at the half width. 12.7 mm is lambda L over a, that is the distance from the centre to one first minimum, but the width W is measured between the two first minima in the two directions together, so it doubles: 2 times 12.7 is about 25.3 mm, and the minima stand at −12.7 and +12.7 mm, not at −6.3 and +6.3.")
    :L88("والحكم على توقعك: قست حتى الصفرين الثانيين لا الأولين. ‏50.6 mm هي العرض بين الصفرين الثانيين، أي النطاق المركزي والنطاقان الجانبيان معه، أما العرض بين الصفرين الأولين فهو نصفه: W تساوي 2λL على a أي 25.3 mm تقريبًا، والصفران الأولان عند −12.7 و+12.7 mm. وهذا هو الخطأ نفسه الذي تستبعده المنصة باسم تعريف النطاق المركزي خطأً.",
      "Verdict on your prediction: you measured out to the second minima, not the first. 50.6 mm is the width between the second minima, that is the central maximum with the two side maxima beside it, while the width between the first minima is half of it: W = 2 lambda L over a, about 25.3 mm, with the first minima at −12.7 and +12.7 mm. It is the same mistake the bench excludes under the name of a misidentified central maximum.");
  var div=document.createElement("div");
  div.className="c88-result";div.id="exp88Result";
  div.innerHTML="<b>"+L88("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED88.choiceEn:PRED88.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L88("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 88 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn88=btn.onclick;
    btn.onclick=function(){
      if(is88()&&!PRED88){flashPred();return;}
      var r=prevBtn88.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED88)LAB_SESSION.pred88=PRED88;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter88=enterLab;
    enterLab=function(){
      if(is88()&&!PRED88){try{render88();}catch(e){}flashPred();return;}
      return prevEnter88.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen88=openExp;
    openExp=function(n){
      var r=prevOpen88.apply(this,arguments);
      try{if(+n===88)render88();else hide88();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang88=applyLang;
    applyLang=function(l){
      var r=prevLang88.apply(this,arguments);
      try{if(is88())render88();else hide88();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp88=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp88.apply(this,arguments);
      try{if(exp&&exp.n===88&&PRED88)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is88())render88();}catch(e){}
})();
