
"use strict";
/* =====================================================================
   Exp 87 ONLY (Lab System V2, thirteenth conversion after the Exp 83
   pilot, Exp 62, Exp 40, Exp 86, Exp 84, Exp 85, Exp 31, Exp 32,
   Exp 45, Exp 88, Exp 46 and Exp 47): prep contract + prediction.
   Additive and confined to experiment 87: it restructures ONLY 87's
   prep screen into Aim, Method, Learning objectives, Theory,
   Principle (content re-sectioned from 87's own goal, instructions
   and theory entry, physics untouched), and locks 87's enter-lab
   action behind one committed prediction, stored with the lab
   session and shown back on the result screen next to the measured
   outcome. The bench, its generator, gates, tolerances, tables,
   graph, extraction and scoring are not touched, and no other
   experiment's prep screen changes. The prediction numbers are
   recomputed from the bench's own law and sit inside its own
   generator grids: a recorded water zero of 20.0 degrees (inside
   the generator's 10.0 to 35.0 degree range) and an analyser
   reading of 46.6 degrees at the 0.20 g/mL flask give a rotation
   of 46.6 - 20.0 = 26.6 degrees, which is exactly the rotation
   the bench's own law predicts at that concentration
   (66.5 x 2 x 0.20 = 26.6), and a specific rotation of
   26.6 / (2 x 0.20) = 26.6 / 0.40 = 66.5 degrees per (dm x g/mL).
   ===================================================================== */
(function(){
var PRED87=null;
var PRED_Q={
  ar:"على هذه المنصة طول الأنبوبة l يساوي 2 dm. سجّل طالب زاوية الصفر بالماء المقطر عند 20.0°، ثم ملأ الأنبوبة من قارورة 0.20 g/mL وسجّل قراءة المحلّل عند أظلم نقطة فجاءت 46.6°. فما دوران هذا القياس α، وما الدوران النوعي الذي يعطيه هذا القياس وحده؟",
  en:"On this bench the tube length l is 2 dm. A student recorded the distilled water zero angle at 20.0 degrees, then filled the tube from the 0.20 g/mL flask and recorded the analyser reading at the darkest point as 46.6 degrees. What are the rotation alpha of this run, and the specific rotation this run alone gives?"};
var PRED_OPTS=[
  {ar:"الدوران α يساوي 26.6°، والدوران النوعي [α] يساوي 66.5 درجة لكل (dm × g/mL)",en:"The rotation alpha is 26.6 degrees, and the specific rotation [alpha] is 66.5 degrees per (dm x g/mL)"},
  {ar:"الدوران α يساوي 26.6°، والدوران النوعي [α] يساوي 133.0 درجة لكل (dm × g/mL)",en:"The rotation alpha is 26.6 degrees, and the specific rotation [alpha] is 133.0 degrees per (dm x g/mL)"},
  {ar:"الدوران α يساوي 46.6°، والدوران النوعي [α] يساوي 116.5 درجة لكل (dm × g/mL)",en:"The rotation alpha is 46.6 degrees, and the specific rotation [alpha] is 116.5 degrees per (dm x g/mL)"}];
function L87(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is87(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===87);}catch(e){return false;}}
function isConverted87(n){return n===31||n===32||n===40||n===45||n===46||n===47||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN87(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c87-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c87-opt'+(PRED87&&PRED87.i===i?" sel":"")+'" data-pred87="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L87("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L87("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c87-locknote" id="exp87LockNote"></p>';
}
function render87(){
  if(!is87()){hide87();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp87Method"),obj=mkCard("exp87Objectives"),princ=mkCard("exp87Principle"),pred=mkCard("exp87Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L87("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L87("اختر محلول سكر من قائمة العينات في الدوك: ثلاثة محاليل A وB وC، لكل منها زاوية صفره وجدوله ورسمه واستخراجه المحفوظة وحدها، وإكمال أي محلول واحد يكفي هدف التجربة.","Choose a sugar solution from the dock sample popover: three solutions, A, B and C, each keeping its own zero angle, table, graph and extraction preserved separately, and completing any one solution satisfies the goal of the experiment.")+"</li>"
    +"<li>"+L87("المرحلة الأولى والأنبوبة فيها ماء مقطر: دوّر المحلّل بسحب قرصه بيدك حول مركزه ذهابًا وإيابًا وأنت تراقب مجال الرؤية ومؤشر سطوعه الحي بقانون مالوس حتى يستقر المجال عند أظلم نقطة.","Phase one, with distilled water in the tube: rotate the analyser by dragging its disc by hand around its centre, back and forth, while watching the field of view and its live brightness indicator by the Malus law, until the field settles at its darkest point.")+"</li>"
    +"<li>"+L87("اقرأ زاوية الصفر بعينك على المقياس الدائري والورنية المكبرين (أقل قراءة 0.1 درجة، والزاوية لا تظهر رقميًا في أي مكان) واضغط زر التسجيل: يُثبَّت الصفر بموضع وقوف المحلّل نفسه. وللاقتراب الأخير اضغط سهمَي حافة القرص خطوة 0.1 درجة، أو حدّد القرص واضبطه بأسهم لوحة المفاتيح.","Read the zero angle with your own eye on the magnified circular scale and vernier (least count 0.1 degree, and the angle is shown digitally nowhere) and press the record button: the zero is fixed by the standing position of the analyser itself. For the final approach, tap the step arrows on the rim of the disc, 0.1 degree per tap, or select the disc and nudge it with the keyboard arrow keys.")+"</li>"
    +"<li>"+L87("لكل تركيز تختاره من قوارير السكر المعدّة (0.05 إلى 0.30 g/mL) املأ الأنبوبة منه من القائمة الجانبية، وإن انحبست فقاعة هواء في مسار الضوء أزلها من القائمة الجانبية قبل أي تسجيل.","For each concentration you choose from the prepared sugar flasks (0.05 to 0.30 g/mL), fill the tube with it from the side menu, and if an air bubble is trapped in the path of the light, clear it from the side menu before any recording.")+"</li>"
    +"<li>"+L87("طارد أظلم نقطة الجديدة عند هذا التركيز وسجّل موضع المحلّل: دوران كل قياس هو موضعه المسجل ناقص زاوية الصفر.","Hunt the new darkest point at this concentration and record the position of the analyser: the rotation of every run is its recorded position minus the zero angle.")+"</li>"
    +"<li>"+L87("خمسة قياسات محسوبة عند خمسة تركيزات مختلفة تفتح الاستخراج: خط α ضد c يمر بالأصل، وميله مقسومًا على طول الأنبوبة l يساوي 2 dm هو دورانك النوعي، مقابل المقبول للسكروز ونسبة خطئه.","Five counted runs at five different concentrations open the extraction: the line of alpha against c passes through the origin, and its slope divided by the tube length l of 2 dm is your specific rotation, against the accepted value of sucrose and its percentage error.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L87("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L87("تشرح النشاطية الضوئية وقانونها: جزيئات السكر كيرالية لا تنطبق على صورتها في المرآة، فتدوّر مستوى الضوء المستقطب بمقدار يتناسب مع طول المسار والتركيز، α تساوي [α] في l في c، والدوران النوعي [α] ثابت مميز للمادة عند حرارة وطول موجي محددين.","Explain optical activity and its law: the molecules of sugar are chiral, not superposable on their mirror image, so they rotate the plane of polarized light by an amount proportional to the length of the path and to the concentration, alpha equals [alpha] times l times c, and the specific rotation [alpha] is a constant characteristic of the material at a stated temperature and wavelength.")+"</li>"
    +"<li>"+L87("تشرح كيف يجد البولاريمتر المستوى المدوَّر بلا إلكترونيات: شدة الضوء عبر المحلّل تتبع قانون مالوس فتصفر عند عبور المستوى المدوَّر، فزاوية أظلم نقطة بالماء المقطر هي صفر الجهاز، وانزياحها بالمحلول هو الدوران نفسه، فلا قراءة تسبق تثبيت الصفر.","Explain how the polarimeter finds the rotated plane with no electronics: the intensity through the analyser follows the Malus law and vanishes at the crossing of the rotated plane, so the angle of the darkest point with distilled water is the zero of the instrument, and its shift with the solution is the rotation itself, so no reading comes before the zero is fixed.")+"</li>"
    +"<li>"+L87("تشغّل المنصة بترتيبها وتحترم بواباتها وتستخرج النتيجة: الصفر أولًا، وإزالة الفقاعة متى ظهرت، والمطاردة حتى أظلم نقطة في حدود 0.1 درجة، وقراءة الورنية بعينك، ثم طرح الصفر من كل قراءة وملاءمة خط α ضد c المار بالأصل وقسمة ميله على l ومقارنته بالمقبول ونسبة الخطأ.","Work the bench in its order, respect its gates and extract the result: the zero first, clearing the bubble whenever one appears, hunting to the darkest point within 0.1 degree, reading the vernier with your own eye, then subtracting the zero from every reading, fitting the line of alpha against c through the origin, dividing its slope by l, and comparing with the accepted value and the percentage error.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L87("مبدأ العمل","Principle of work")+"</h2><p>"
    +L87("الضوء المستقطب خطيًا يهتز في مستوى واحد، والمحلول الذي جزيئاته كيرالية يدوّر هذا المستوى أثناء مرور الضوء فيه: كل جزيء يمر به الضوء يزيح المستوى بمقدار ضئيل في الاتجاه نفسه، فيتراكم الدوران مع عدد الجزيئات في المسار، أي مع التركيز وطول الأنبوبة معًا، وقانونه α تساوي الدوران النوعي في طول الأنبوبة في التركيز. والبولاريمتر يقيس هذا الدوران من موضع واحد فقط: أظلم نقطة لمجال الرؤية. فالمستقطِب يصنع الاستقطاب، والمحلّل الذي تدوّره بيدك لا يمرّر الضوء إلا بمقدار مربع جيب تمام الزاوية بين محوره والمستوى الواصل إليه بقانون مالوس، فحين يعبر المحورُ المستوى المدوَّر ينطفئ المجال تمامًا. وزاوية هذا الانطفاء بالماء المقطر هي مرجع الجهاز، وانزياحها بمحلول السكر هو الدوران نفسه، ولهذا لا معنى لأي قراءة محلّل قبل تثبيت الصفر.",
    "Linearly polarized light vibrates in one plane, and a solution whose molecules are chiral rotates this plane as the light passes through it: every molecule the light passes shifts the plane by a tiny amount in the same direction, so the rotation accumulates with the number of molecules in the path, that is, with the concentration and the length of the tube together, and its law is alpha equals the specific rotation times the tube length times the concentration. The polarimeter measures this rotation from one position alone: the darkest point of the field of view. The polarizer makes the polarization, and the analyser you rotate by hand transmits the light only by the square of the cosine of the angle between its axis and the arriving plane, by the Malus law, so when the axis crosses the rotated plane the field extinguishes completely. The angle of this extinction with distilled water is the reference of the instrument, and its shift with a sugar solution is the rotation itself, which is why no analyser reading means anything before the zero is fixed.")
    +'</p><div class="c87-formula" dir="ltr">&alpha; = [&alpha;]&thinsp;l&thinsp;c &nbsp;&nbsp; , &nbsp;&nbsp; [&alpha;] = slope / l &nbsp;&nbsp; , &nbsp;&nbsp; slope = &Sigma;(&alpha;&thinsp;c) / &Sigma;(c&sup2;)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred87]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred87"));};});
  syncGate();
}
function hide87(){
  ["exp87Method","exp87Objectives","exp87Principle","exp87Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted87(curN87())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c87-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is87()){
    var ok=!!PRED87;
    btn.disabled=!ok;btn.classList.toggle("c87-locked",!ok);
    var note=document.getElementById("exp87LockNote");
    if(note)note.textContent=ok
      ?L87("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L87("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted87(curN87())){btn.disabled=false;btn.classList.remove("c87-locked");}
}
function flashPred(){
  var p=document.getElementById("exp87Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c87-flash");void p.offsetWidth;p.classList.add("c87-flash");
}
function choosePred(i){
  PRED87={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred87=PRED87;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred87=PRED87;}catch(e){}
  render87();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp87Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[87]:null;}catch(e){}
  if(rep){try{rep.pred87={i:PRED87.i,correct:PRED87.correct,choiceAr:PRED87.choiceAr,choiceEn:PRED87.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred87=PRED87;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench&&Array.isArray(s.bench.sols)&&typeof polExtract==="function"&&typeof pl87Sol==="function"&&typeof polFmt1==="function"){
      var b=s.bench,sol=pl87Sol(b),ex=polExtract(sol.runs);
      if(ex&&ex.ok){
        var un=["A","B","C"][b.ix||0];
        meas=L87("نتيجتك المقاسة في الجلسة دي: على المحلول "+un+" ثبت صفرك عند "+polFmt1(sol.zeroRec)+" درجة، وجاء دورانك النوعي المستخرج "+ex.spec.toFixed(4)+" درجة لكل (dm × g/mL) مقابل المقبول 66.5، بنسبة خطأ "+ex.err.toFixed(2)+"٪.",
          "Your measured outcome in this session: on solution "+un+" your zero was fixed at "+polFmt1(sol.zeroRec)+" degrees, and your extracted specific rotation came out as "+ex.spec.toFixed(4)+" degrees per (dm x g/mL) against the accepted 66.5, with an error of "+ex.err.toFixed(2)+"%.");
      }
    }
  }catch(e){}
  var verdict=PRED87.correct
    ?L87("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. الدوران فرق بين قراءتين: 46.6 ناقص 20.0 فيساوي 26.6 درجة، والدوران النوعي هو الدوران مقسومًا على طول الأنبوبة في التركيز: 26.6 على (2 في 0.20) أي 26.6 على 0.40 فيساوي 66.5 درجة لكل (dm × g/mL)، وهو الحساب نفسه الذي استخرجت به نتيجتك على المنصة من قراءاتك.",
      "Verdict on your prediction: it agrees with the law of the bench. The rotation is a difference between two readings: 46.6 minus 20.0 gives 26.6 degrees, and the specific rotation is the rotation divided by the tube length times the concentration: 26.6 over (2 times 0.20), that is 26.6 over 0.40, giving 66.5 degrees per (dm x g/mL), and it is the same computation by which you extracted your result on the bench from your own readings.")
    :PRED87.i===1
    ?L87("والحكم على توقعك: الدوران أصبته، 46.6 ناقص 20.0 يساوي 26.6 درجة، لكن الدوران النوعي ليس الدوران مقسومًا على التركيز وحده: القانون يحمل طول الأنبوبة أيضًا، فالمقسوم عليه هو l في c أي 2 في 0.20 يساوي 0.40، فيخرج 26.6 على 0.40 يساوي 66.5 لا 133.0. قسمة 26.6 على 0.20 وحدها تنسى الأنبوبة كلها.",
      "Verdict on your prediction: your rotation was right, 46.6 minus 20.0 is 26.6 degrees, but the specific rotation is not the rotation divided by the concentration alone: the law carries the tube length as well, so the divisor is l times c, that is 2 times 0.20 equals 0.40, giving 26.6 over 0.40 equals 66.5, not 133.0. Dividing 26.6 by 0.20 alone forgets the whole tube.")
    :L87("والحكم على توقعك: قراءة المحلّل 46.6 درجة ليست الدوران نفسه، فهي تحمل زاوية الصفر بالماء المقطر 20.0 درجة داخلها. الدوران فرق بين قراءتين: 46.6 ناقص 20.0 فيساوي 26.6 درجة، والدوران النوعي هو 26.6 على (2 في 0.20) فيساوي 66.5 درجة لكل (dm × g/mL) لا 116.5.",
      "Verdict on your prediction: the analyser reading of 46.6 degrees is not the rotation itself, for it carries the distilled water zero angle of 20.0 degrees inside it. The rotation is a difference between two readings: 46.6 minus 20.0 gives 26.6 degrees, and the specific rotation is 26.6 over (2 times 0.20), giving 66.5 degrees per (dm x g/mL), not 116.5.");
  var div=document.createElement("div");
  div.className="c87-result";div.id="exp87Result";
  div.innerHTML="<b>"+L87("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED87.choiceEn:PRED87.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L87("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 87 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn87=btn.onclick;
    btn.onclick=function(){
      if(is87()&&!PRED87){flashPred();return;}
      var r=prevBtn87.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED87)LAB_SESSION.pred87=PRED87;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter87=enterLab;
    enterLab=function(){
      if(is87()&&!PRED87){try{render87();}catch(e){}flashPred();return;}
      return prevEnter87.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen87=openExp;
    openExp=function(n){
      var r=prevOpen87.apply(this,arguments);
      try{if(+n===87)render87();else hide87();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang87=applyLang;
    applyLang=function(l){
      var r=prevLang87.apply(this,arguments);
      try{if(is87())render87();else hide87();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp87=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp87.apply(this,arguments);
      try{if(exp&&exp.n===87&&PRED87)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is87())render87();}catch(e){}
})();
