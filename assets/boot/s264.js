
"use strict";
/* =====================================================================
   Exp 23 ONLY (Lab System V2, seventeenth conversion and the first
   of the mechanics specialty, after the fourteen optics
   conversions): prep contract + prediction. Additive and confined
   to experiment 23: it restructures ONLY 23's prep screen into
   Aim, Method, Learning objectives, Theory, Principle (content
   re-sectioned from 23's own goal, instructions and theory entry,
   physics untouched), and locks 23's enter-lab action behind one
   committed prediction, stored with the lab session and shown
   back on the result screen next to the measured outcome. The
   bench, its generator, gates, tolerances, tables, graph,
   extraction and scoring are not touched, and no other
   experiment's prep screen changes. The prediction numbers are
   recomputed from the bench's own laws and its shipped record
   path: a total mass of 0.800 kg gives N = m g = 0.800 x 9.81 =
   7.848 N, stored rounded once to 0.01 N as 7.85 N, exactly the
   precision the readings table displays; at the meter's 0.1 N
   granularity the static peak stands at 3.5 N and the steady
   kinetic value at 2.5 N, so mus = 3.5 / 7.85 = 0.446, about
   0.45, and muk = 2.5 / 7.85 = 0.318, about 0.32. The
   distractors isolate the two classic mistakes: swapping the
   two readings, taking the steady value as the static peak and
   the peak as the kinetic value (mus 0.32 and muk 0.45, which
   also breaks the rule that the kinetic coefficient is the
   smaller one), and averaging the two forces into one
   coefficient for both (0.38 for each).
   ===================================================================== */
(function(){
var PRED23=null;
var PRED_Q={
  ar:"على هذه المنصة سحب طالب قالبًا كتلته الكلية 0.800 kg على سطح واحد، فحسب قوة التماس العمودية N تساوي m في g فكانت 7.85 N كما يخزنها الصف. وعند الانزلاق وقف مؤشر القمة الأحمر على مقياس القوة عند 3.5 N، وبعد انسياب واضح استقر المؤشر نفسه عند 2.5 N. ما معاملا الاحتكاك اللذان تعطيهما هاتان القراءتان؟",
  en:"On this bench a student dragged a block of total mass 0.800 kg across one surface and worked out the normal force N = m g as 7.85 N, exactly as the row stores it. At the slip the red peak marker on the force meter stood at 3.5 N, and after a clear slide the pointer itself settled at 2.5 N. What two friction coefficients do these two readings give?"};
var PRED_OPTS=[
  {ar:"μs تساوي 0.45 تقريبًا وμk تساوي 0.32 تقريبًا",en:"mus is about 0.45 and muk is about 0.32"},
  {ar:"μs تساوي 0.32 تقريبًا وμk تساوي 0.45 تقريبًا",en:"mus is about 0.32 and muk is about 0.45"},
  {ar:"μs وμk متساويان ويساوي كل منهما 0.38 تقريبًا",en:"mus and muk are equal, each about 0.38"}];
function L23(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is23(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===23);}catch(e){return false;}}
function isConverted23(n){return n===21||n===22||n===23||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN23(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c23-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c23-opt'+(PRED23&&PRED23.i===i?" sel":"")+'" data-pred23="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L23("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L23("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c23-locknote" id="exp23LockNote"></p>';
}
function render23(){
  if(!is23()){hide23();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp23Method"),obj=mkCard("exp23Objectives"),princ=mkCard("exp23Principle"),pred=mkCard("exp23Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L23("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L23("اختر سطحك من شرائح الأسطح أو بلمس الصينية في المشهد وانتظر حتى تستقر، ثم اختر الكتلة المضافة من شرائح الكتل (0 أو 200 أو 400 أو 600 g) كما هي مختومة على الأقراص.","Choose your surface from the surface chips or by tapping the tray in the scene and wait until it settles, then choose the added mass from the mass chips (0, 200, 400 or 600 g), as stamped on the discs.")+"</li>"
    +"<li>"+L23("اقرأ كتلة القالب وحده على الميزان القرصي (أصغر تدريج 5 g)؛ الكتلة الكلية هي قراءة الميزان زائد القيمة المختومة، وتظهر محسوبة في سطر الحالة، ولا توجد خانات كتابة ولا منزلقات في هذه المنصة.","Read the mass of the block alone on the dial balance (least count 5 g); the total mass is the balance reading plus the stamped value, shown worked out in the state line, and there are no typing boxes and no sliders anywhere on this bench.")+"</li>"
    +"<li>"+L23("اسحب القالب نفسه في المشهد إلى اليمين بإصبعك: القوة تصعد على مقياس القوة الزنبركي (أصغر تدريج 0.1 N) حتى ينزلق القالب، ويبقى مؤشر القمة الأحمر واقفًا عند قوة الاحتكاك الساكن.","Drag the block itself in the scene to the right with your finger: the force climbs on the spring force meter (least count 0.1 N) until the block slips, and the red peak marker stays standing at the static friction force.")+"</li>"
    +"<li>"+L23("واصل السحب واترك القالب ينساب مسافة واضحة عند القوة الحركية الأصغر الثابتة، ثم أفلته فتثبت القراءتان واقفتين على المقياس.","Keep dragging and let the block slide a clear distance at the smaller steady kinetic force, then release it so the two readings stand held on the meter.")+"</li>"
    +"<li>"+L23("اضغط «تسجيل الصف»: يختم الصف الكتلة الكلية وقوتي الاحتكاك كما تقفان على الميزان والمقياس ويحسب N بصيغة m في g. تغيير السطح أو الكتلة المضافة يمسح أي قراءات واقفة لم تسجلها.","Press Record row: the row stamps the total mass and both friction forces exactly as they stand on the balance and the meter, and computes N as m times g. Changing the surface or the added mass clears any held readings you have not recorded.")+"</li>"
    +"<li>"+L23("كرر عند الكتل الأربع المختلفة كلها لسطح واحد: يفتح رسم قوتي الاحتكاك مقابل N بخطي أفضل مطابقة يمران بنقطة الأصل، وميل كل خط هو معامله، فقارن μs وμk بالزوج المقبول لسطحك ونسبتي خطئك.","Repeat at all four different masses for one surface: the graph of both friction forces against N opens with two best fit lines through the origin, and each line's slope is its coefficient, so compare mus and muk with the accepted pair for your surface and your two percentage errors.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L23("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L23("تشرح لماذا لقمة مقياس القوة عند لحظة الانزلاق وحدها معنى فيزيائي: الاحتكاك الساكن يكبر مع قوة السحب حتى حد أقصى يساوي μs في N عند الانزلاق، ثم يهبط إلى قيمة حركية أصغر ثابتة تساوي μk في N، فمعامل الحركي أصغر من الساكن دائمًا.","Explain why only the force meter peak at the instant of slipping carries the physical meaning: static friction grows with the pull up to a maximum equal to mus times N at the slip, then drops to a smaller steady kinetic value equal to muk times N, so the kinetic coefficient is always smaller than the static one.")+"</li>"
    +"<li>"+L23("تشرح لماذا يستقيم رسم قوة الاحتكاك مقابل قوة التماس العمودية خطًا يمر بنقطة الأصل: على سطح أفقي N تساوي m في g، والقانون f يساوي μ في N، فالميل نفسه هو معامل الاحتكاك، وخط لكل سلسلة من قراءاتك.","Explain why plotting the friction force against the normal force straightens into a line through the origin: on a horizontal surface N equals m times g, and the law f equals mu times N, so the slope itself is the friction coefficient, one line for each of your two series.")+"</li>"
    +"<li>"+L23("تشغّل المنصة بترتيبها وتحترم بواباتها وتستخرج النتيجة: قراءة الميزان للقالب وحده، وسحب حتى انزلاق وانسياب واضح قبل الإفلات، وتسجيل من القراءات الواقفة فقط، وأربع كتل مختلفة لسطح واحد، ثم خطا المربعات الصغرى الماران بنقطة الأصل واستخراج المعاملين ومقارنتهما بالمقبول ونسبتا الخطأ.","Work the bench in its order, respect its gates and extract the result: the balance read for the block alone, a drag to a clear slip and slide before releasing, recording from the standing readings only, four different masses for one surface, then the two least squares lines through the origin, extracting both coefficients and comparing them with the accepted pair and the two percentage errors.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L23("مبدأ العمل","Principle of work")+"</h2><p>"
    +L23("حين يرقد جسم على سطح، يقاوم الاحتكاك أي محاولة لتحريكه: اسحبه بقوة صغيرة فلن يتحرك، لأن الاحتكاك الساكن يكبر مع سحبك ويساويه تمامًا، حتى يبلغ حدًا أقصى عند لحظة الانزلاق يساوي μs في قوة التماس العمودية N. هذه القمة على مقياس القوة هي أهم قراءة في التجربة، لأنها وحدها تعطي معامل الاحتكاك الساكن. فإذا انزلق الجسم واستمررت في سحبه بسرعة ثابتة استقرت القوة على قيمة أصغر، قوة الاحتكاك الحركي، وتساوي μk في N. وعلى سطح أفقي تساوي N وزن الجسم m في g، فكلما زدت الكتلة كبرت N وكبرت معها القوتان بنفس النسبة: رسم قوة الاحتكاك مقابل N خط مستقيم يمر بنقطة الأصل وميله هو المعامل نفسه، خط للساكن وخط للحركي، من قراءاتك أنت.",
    "When a body rests on a surface, friction resists any attempt to move it: pull it with a small force and it will not move, because static friction grows with your pull and matches it exactly, until it reaches a maximum at the instant of slipping, equal to mus times the normal contact force N. That peak on the force meter is the most important reading in the experiment, because it alone gives the coefficient of static friction. Once the body is sliding and you keep pulling it at a steady speed, the force settles to a smaller value, the kinetic friction force, equal to muk times N. On a horizontal surface N equals the weight of the body, m times g, so as the mass grows, N grows and both forces grow in the same proportion: plotting the friction force against N gives a straight line through the origin whose slope is the coefficient itself, one line for static and one for kinetic, from your own readings.")
    +'</p><div class="c23-formula" dir="ltr">f = &mu; N &nbsp;&nbsp; , &nbsp;&nbsp; N = m g &nbsp;&nbsp; , &nbsp;&nbsp; &mu;<sub>s</sub> = slope of the static line &nbsp;&nbsp; , &nbsp;&nbsp; &mu;<sub>k</sub> = slope of the kinetic line</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred23]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred23"));};});
  syncGate();
}
function hide23(){
  ["exp23Method","exp23Objectives","exp23Principle","exp23Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted23(curN23())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c23-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is23()){
    var ok=!!PRED23;
    btn.disabled=!ok;btn.classList.toggle("c23-locked",!ok);
    var note=document.getElementById("exp23LockNote");
    if(note)note.textContent=ok
      ?L23("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L23("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted23(curN23())){btn.disabled=false;btn.classList.remove("c23-locked");}
}
function flashPred(){
  var p=document.getElementById("exp23Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c23-flash");void p.offsetWidth;p.classList.add("c23-flash");
}
function choosePred(i){
  PRED23={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred23=PRED23;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred23=PRED23;}catch(e){}
  render23();
}
function exFromRows23(rows){
  try{
    if(window.ORB_LAB_23&&typeof window.ORB_LAB_23.extract==="function")return window.ORB_LAB_23.extract(rows);
  }catch(e){}
  var best=null;
  ["wood","glass","rough"].forEach(function(sk){
    var rs=(rows||[]).filter(function(r){return r.surf===sk;});
    var seen={},distinct=0;
    rs.forEach(function(r){if(!seen[r.added]){seen[r.added]=1;distinct++;}});
    if(distinct<4)return;
    var sS=0,sK=0,sxx=0;
    rs.forEach(function(r){sS+=r.N*r.Fs;sK+=r.N*r.Fk;sxx+=r.N*r.N;});
    var mus=sxx?sS/sxx:0,muk=sxx?sK/sxx:0;
    if(!(mus>0)||!(muk>0))return;
    if(!best||distinct>best.distinct)best={ok:true,surf:sk,distinct:distinct,mus:mus,muk:muk};
  });
  return best||{ok:false,distinct:0};
}
function surfName23(sk){return L23(sk==="wood"?"الخشب":sk==="glass"?"الزجاج":"اللوح الخشن",sk==="wood"?"wood":sk==="glass"?"glass":"the rough board");}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp23Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[23]:null;}catch(e){}
  if(rep){try{rep.pred23={i:PRED23.i,correct:PRED23.correct,choiceAr:PRED23.choiceAr,choiceEn:PRED23.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred23=PRED23;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&Array.isArray(s.rows)&&s.rows.length){
      var ex=exFromRows23(s.rows);
      if(ex&&ex.ok){
        meas=L23("نتيجتك المقاسة في الجلسة دي: من صفوف سطح "+surfName23(ex.surf)+" عند "+ex.distinct+" كتل مختلفة جاء ميل خطك الساكن "+ex.mus.toFixed(3)+" وميل خطك الحركي "+ex.muk.toFixed(3)+"، فالمعاملان اللذان استخرجتهما μs يساوي "+ex.mus.toFixed(3)+" وμk يساوي "+ex.muk.toFixed(3)+".",
          "Your measured outcome in this session: from your rows for the "+surfName23(ex.surf)+" surface at "+ex.distinct+" different masses, your static line's slope came out as "+ex.mus.toFixed(3)+" and your kinetic line's slope as "+ex.muk.toFixed(3)+", so the coefficients you extracted are mus = "+ex.mus.toFixed(3)+" and muk = "+ex.muk.toFixed(3)+".");
      }
    }
  }catch(e){}
  var verdict=PRED23.correct
    ?L23("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. قوة التماس N تساوي الكتلة الكلية في g فتساوي 0.800 في 9.81 فتساوي 7.85 N كما يخزنها الصف، وقمة المقياس عند الانزلاق هي قوة الاحتكاك الساكن 3.5 N فمعاملها μs يساوي 3.5 على 7.85 فيساوي 0.45 تقريبًا، وقيمة المؤشر المستقرة أثناء الانسياب هي قوة الاحتكاك الحركي 2.5 N فمعاملها μk يساوي 2.5 على 7.85 فيساوي 0.32 تقريبًا، وهو الحساب نفسه الذي استخرجت به معامليك من ميلي خطيك على المنصة.",
      "Verdict on your prediction: it agrees with the law of the bench. The normal force N equals the total mass times g, that is 0.800 times 9.81, which is 7.85 N as the row stores it; the meter peak at the slip is the static friction force, 3.5 N, so its coefficient mus equals 3.5 over 7.85, about 0.45; and the steady pointer value during the slide is the kinetic friction force, 2.5 N, so its coefficient muk equals 2.5 over 7.85, about 0.32; it is the same computation by which you extracted your two coefficients from the slopes of your two lines on the bench.")
    :PRED23.i===1
    ?L23("والحكم على توقعك: بدّلت القراءتين: أخذت القيمة المستقرة 2.5 N كأنها القمة الساكنة والقمة 3.5 N كأنها الحركية. لكن القمة عند لحظة الانزلاق هي الاحتكاك الساكن الأقصى دائمًا، فμs يساوي 3.5 على 7.85 فيساوي 0.45 تقريبًا، والحركي أصغر منه دائمًا فμk يساوي 2.5 على 7.85 فيساوي 0.32 تقريبًا. تذكّر: الساكن من القمة، والحركي من القيمة المستقرة بعدها.",
      "Verdict on your prediction: you swapped the two readings, taking the steady value 2.5 N as if it were the static peak and the peak 3.5 N as if it were kinetic. But the peak at the instant of slipping is always the maximum static friction, so mus equals 3.5 over 7.85, about 0.45, and the kinetic is always smaller, so muk equals 2.5 over 7.85, about 0.32. Remember: the static comes from the peak, the kinetic from the steady value after it.")
    :L23("والحكم على توقعك: وسّطت القوتين في معامل واحد (3.5 زائد 2.5) على 2 على 7.85 فيساوي 0.38 للاثنين. لكن القوتين ليستا قياسين لكمية واحدة: القمة عند الانزلاق قوة ساكنة قصوى تعطي μs يساوي 0.45 تقريبًا، والقيمة المستقرة أثناء الانسياب قوة حركية تعطي μk يساوي 0.32 تقريبًا، ولكل منهما خطه وميله في رسمك. لا توسّط بين كميتين مختلفتين.",
      "Verdict on your prediction: you averaged the two forces into one coefficient, (3.5 plus 2.5) over 2 over 7.85, which is 0.38 for both. But the two forces are not two measurements of one quantity: the peak at the slip is the maximum static force, giving mus of about 0.45, and the steady value during the slide is the kinetic force, giving muk of about 0.32, and each has its own line and slope in your graph. Never average two different quantities.");
  var div=document.createElement("div");
  div.className="c23-result";div.id="exp23Result";
  div.innerHTML="<b>"+L23("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED23.choiceEn:PRED23.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L23("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 23 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn23=btn.onclick;
    btn.onclick=function(){
      if(is23()&&!PRED23){flashPred();return;}
      var r=prevBtn23.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED23)LAB_SESSION.pred23=PRED23;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter23=enterLab;
    enterLab=function(){
      if(is23()&&!PRED23){try{render23();}catch(e){}flashPred();return;}
      return prevEnter23.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen23=openExp;
    openExp=function(n){
      var r=prevOpen23.apply(this,arguments);
      try{if(+n===23)render23();else hide23();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang23=applyLang;
    applyLang=function(l){
      var r=prevLang23.apply(this,arguments);
      try{if(is23())render23();else hide23();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp23=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp23.apply(this,arguments);
      try{if(exp&&exp.n===23&&PRED23)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is23())render23();}catch(e){}
})();
