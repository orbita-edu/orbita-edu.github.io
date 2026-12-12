
"use strict";
/* =====================================================================
   Exp 66 ONLY (Lab System V2, nineteenth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED66=null;
var PRED_Q={
  ar:"على هذه المنصة رسم طالب T²h مقابل h² من صفوفه الخمسة فجاء خطه بميل 4.02 s² ومقطع 0.335 s²·m. ما عجلة الجاذبية g ونصف قطر الدوران k اللذان يعطيهما هذا الخط؟",
  en:"On this bench a student plotted T squared h against h squared from their five rows, and their line came out with a slope of 4.02 s squared and an intercept of 0.335 s squared metre. What acceleration of gravity g and radius of gyration k does this line give?"};
var PRED_OPTS=[
  {ar:"g تساوي 9.82 m/s² تقريبًا وk يساوي 0.289 m تقريبًا",en:"g is about 9.82 m/s² and k is about 0.289 m"},
  {ar:"g تساوي 9.82 m/s² تقريبًا وk يساوي 0.335 m تقريبًا",en:"g is about 9.82 m/s² and k is about 0.335 m"},
  {ar:"g تساوي 4.02 m/s² تقريبًا وk يساوي 0.289 m تقريبًا",en:"g is about 4.02 m/s² and k is about 0.289 m"}];
function L66(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is66(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===66);}catch(e){return false;}}
function isConverted66(n){return n===21||n===22||n===23||n===65||n===66||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN66(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c66-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c66-opt'+(PRED66&&PRED66.i===i?" sel":"")+'" data-pred66="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L66("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L66("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c66-locknote" id="exp66LockNote"></p>';
}
function render66(){
  if(!is66()){hide66();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp66Method"),obj=mkCard("exp66Objectives"),princ=mkCard("exp66Principle"),pred=mkCard("exp66Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L66("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L66("اقرأ المنصة: قضيب منتظم طوله 1.00 m فيه ثقوب كل 5 cm فوق علامة مركزه الحمراء G، والثقب الحالي h يساوي 20 cm. أعد تركيب القضيب بلمس ثقب آخر في المشهد نفسه، فيجلس على حافة السكين من الثقب الجديد ويتغير h المعروض أمامك.","Read the bench: a uniform bar of length 1.00 m with holes every 5 cm above its red centre mark G, and the current hole at h = 20 cm. Re-seat the bar by tapping another hole in the scene itself, and it sits on the knife edge from the new hole and the displayed h changes in front of you.")+"</li>"
    +"<li>"+L66("اسحب القضيب بنفسك في المشهد إلى زاوية بين 8 و32 درجة وأفلته: يبدأ التأرجح وتبدأ معه ساعة الإيقاف من نفسها من اللحظة نفسها، ويعدّ عدّاد الذبذبات الذبذبات الكاملة بينما تخمد السعة تدريجيًا.","Drag the bar yourself in the scene to an angle between 8 and 32 degrees and release it: the swing begins and the stopwatch starts with it by itself from the same instant, and the oscillation counter counts the complete oscillations while the amplitude decays gradually.")+"</li>"
    +"<li>"+L66("أوقف الساعة بيدك لحظة إتمام العدّاد عشر ذبذبات كاملة: تتجمد قراءة زمن العشر ذبذبات بدقة 0.01 s. إن أوقفت قبل العاشرة أو بعدها رفضت المنصة الصف وأخبرتك بعدد الذبذبات عند إيقافك، فصفّر التشغيل وكرر.","Stop the watch by hand at the instant the counter completes ten full oscillations: the reading of the time of the ten oscillations freezes to 0.01 s. If you stop before the tenth or after it, the bench refuses the row and tells you the count at your stop, so reset the run and repeat.")+"</li>"
    +"<li>"+L66("سجّل الصف من زر التسجيل فيُختم h وزمن عشر ذبذبات كما تجمد على ساعتك، وتحسب المنصة الزمن الدوري T بقسمة الزمن على عشرة وكمية الرسم T²h وإحداثيها h².","Record the row from the record button and h and the time of ten oscillations are stamped exactly as they froze on your watch, and the bench computes the period T by dividing the time by ten, the graph quantity T squared h and its coordinate h squared.")+"</li>"
    +"<li>"+L66("كرر القياس عند خمسة مواضع ثقوب مختلفة على الأقل، اثنان منها على الأقل تحت منطقة الأدنى (h أصغر من 25 cm) واثنان فوقها (h أكبر من 33 cm)، فتغطي صفوفك جانبي أدنى الزمن الدوري حول h يساوي k.","Repeat the measurement at at least five different hole positions, at least two of them below the minimum region (h smaller than 25 cm) and at least two above it (h larger than 33 cm), so your rows cover both sides of the period minimum around h = k.")+"</li>"
    +"<li>"+L66("افتح الرسم والاستخراج: نقاط T²h مقابل h² تصطف على خط مستقيم، فمن ميله g تساوي 4π² على الميل، ومن مقطعه على ميله k² ثم k، وقارن بالمقبولة 9.81 m/s² وبنصف قطر الدوران الحقيقي للقضيب الذي يُكشف عند الاستخراج، ثم أنهِ التجربة.","Open the graph and extraction: the points of T squared h against h squared line up on a straight line, so from its slope g = 4 pi squared / slope, and from its intercept over its slope, k squared and then k; compare with the accepted 9.81 m/s squared and with the true radius of gyration of the bar, revealed at extraction, then finish the experiment.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L66("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L66("تشرح لماذا للزمن الدوري أدنى قيمة عند h يساوي k: قرب المركز يضعف عزم الإرجاع Mgh بسرعة بينما يبقى في عزم القصور حد Mk² ثابت فيكبر الزمن، وبعيدًا عنه يغلب حد h² في عزم القصور فيكبر الزمن ببطء، وبينهما يتوازن الأثران عند h يساوي k.","Explain why the period has a minimum at h = k: near the centre the restoring torque Mgh weakens quickly while the moment of inertia keeps its constant term Mk squared, so the period grows; far from it the h squared term dominates the moment of inertia and the period grows slowly; between them the two effects balance at h = k.")+"</li>"
    +"<li>"+L66("تشرح الخطية التي تقوم عليها التجربة: بتربيع علاقة الزمن والضرب في h تصبح T²h تساوي (4π²/g) في (h² زائد k²)، فالخط المستقيم في h² ميله 4π²/g يعطي g، ومقطعه مقسومًا على الميل يعطي k² فجذره يعطي k، ولا يخرج k من المقطع وحده أبدًا.","Explain the linearization the experiment rests on: squaring the period relation and multiplying by h gives T squared h = (4 pi squared / g) times (h squared plus k squared), so the straight line in h squared has slope 4 pi squared / g giving g, and its intercept divided by its slope gives k squared, whose root is k; k never comes from the intercept alone.")+"</li>"
    +"<li>"+L66("تشغّل المنصة بترتيبها وتحترم بواباتها وتستخرج النتيجة وتتحقق منها: إعادة تركيب بلمس الثقب، وسحب وإفلات باليد، وإيقاف عند عشر ذبذبات كاملة فقط، وتسجيل من القراءة المتجمدة فقط، وخمسة مواضع على جانبي الأدنى، ثم استخراج g وk ومقارنتهما بمرجعيهما.","Work the bench in its order, respect its gates, extract the result and verify it: re-seating by tapping the hole, pulling and releasing by hand, stopping at exactly ten complete oscillations only, recording from the frozen reading only, five positions on both sides of the minimum, then extracting g and k and comparing them with their references.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L66("مبدأ العمل","Principle of work")+"</h2><p>"
    +L66("حين يتأرجح قضيب صلب حول محور أفقي لا يمر بمركز كتلته، يحدد زمنه الدوري عزم قصوره حول المحور وعزم إرجاع وزنه معًا. وبعد المحور عن المركز h يدخل في عزم القصور تربيعيًا وفي عزم الإرجاع خطيًا، فلا يكبر الزمن رتيبًا مع h بل يمر بأدنى قيمة عند h يساوي نصف قطر الدوران k. وبإعادة ترتيب علاقة الزمن تصبح قياساتك خطًا مستقيمًا واحدًا: كل صف يقاس بزمن عشر ذبذبات يتحول إلى نقطة T²h مقابل h²، وميل الخط يخفي الجاذبية ومقطعه يخفي هندسة توزيع الكتلة، فتخرج ثابتتان من رسم واحد مبني على قراءات ساعتك أنت.",
    "When a rigid bar swings about a horizontal axis that does not pass through its centre of mass, its period is set by its moment of inertia about the axis together with the restoring torque of its weight. The distance h of the axis from the centre enters the moment of inertia squared and the restoring torque linearly, so the period does not grow steadily with h but passes through a minimum at h equal to the radius of gyration k. Rearranging the period relation turns your measurements into one straight line: every row, measured by the time of ten oscillations, becomes a point of T squared h against h squared; the slope of the line hides the gravity and its intercept hides the geometry of the mass distribution, so two constants come out of one graph built on the readings of your own watch.")
    +'</p><div class="c66-formula" dir="ltr">T = 2&pi;&radic;((k<sup>2</sup> + h<sup>2</sup>)/(gh)) &nbsp;&nbsp; , &nbsp;&nbsp; T<sup>2</sup>h = (4&pi;<sup>2</sup>/g)(h<sup>2</sup> + k<sup>2</sup>) &nbsp;&nbsp; , &nbsp;&nbsp; g = 4&pi;<sup>2</sup>/slope &nbsp;&nbsp; , &nbsp;&nbsp; k = &radic;(intercept/slope)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred66]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred66"));};});
  syncGate();
}
function hide66(){
  ["exp66Method","exp66Objectives","exp66Principle","exp66Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted66(curN66())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c66-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is66()){
    var ok=!!PRED66;
    btn.disabled=!ok;btn.classList.toggle("c66-locked",!ok);
    var note=document.getElementById("exp66LockNote");
    if(note)note.textContent=ok
      ?L66("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L66("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted66(curN66())){btn.disabled=false;btn.classList.remove("c66-locked");}
}
function flashPred(){
  var p=document.getElementById("exp66Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c66-flash");void p.offsetWidth;p.classList.add("c66-flash");
}
function choosePred(i){
  PRED66={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred66=PRED66;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred66=PRED66;}catch(e){}
  render66();
}
function exFromRows66(rows){
  try{
    if(window.ORB_LAB_66&&typeof window.ORB_LAB_66.extract==="function")return window.ORB_LAB_66.extract(rows);
  }catch(e){}
  return {ok:false,distinct:0};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp66Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[66]:null;}catch(e){}
  if(rep){try{rep.pred66={i:PRED66.i,correct:PRED66.correct,choiceAr:PRED66.choiceAr,choiceEn:PRED66.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred66=PRED66;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&Array.isArray(s.rows)&&s.rows.length){
      var ex=exFromRows66(s.rows);
      if(ex&&ex.ok){
        meas=L66("نتيجتك المقاسة في الجلسة دي: من صفوفك عند "+ex.distinct+" مواضع مختلفة جاء ميل خطك "+ex.slope.toFixed(4)+" s² ومقطعه "+ex.inter.toFixed(4)+" s²·m، فاستخرجت g تساوي "+ex.g.toFixed(3)+" m/s² بنسبة خطأ "+ex.errG.toFixed(2)+"٪ وk يساوي "+ex.k.toFixed(4)+" m بنسبة خطأ "+ex.errK.toFixed(2)+"٪.",
          "Your measured outcome in this session: from your rows at "+ex.distinct+" different positions, the slope of your line came out as "+ex.slope.toFixed(4)+" s² and its intercept as "+ex.inter.toFixed(4)+" s²·m, so you extracted g = "+ex.g.toFixed(3)+" m/s² with a percentage error of "+ex.errG.toFixed(2)+"% and k = "+ex.k.toFixed(4)+" m with a percentage error of "+ex.errK.toFixed(2)+"%.");
      }
    }
  }catch(e){}
  var verdict=PRED66.correct
    ?L66("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. الميل 4.02 s² يعطي g تساوي 4π² على 4.02 فتساوي 39.478 على 4.02 فتساوي 9.82 m/s²، والمقطع على الميل يساوي 0.335 على 4.02 فيساوي 0.08333 m² وهو k²، فجذره k يساوي 0.289 m، وهو الحساب نفسه الذي استخرجت به نتيجتك من خطك على المنصة.",
      "Verdict on your prediction: it agrees with the law of the bench. The slope of 4.02 s squared gives g = 4 pi squared / 4.02 = 39.478 / 4.02 = 9.82 m/s squared, and the intercept over the slope is 0.335 / 4.02 = 0.08333 m squared, which is k squared, whose root is k = 0.289 m, the same computation by which you extracted your result from your line on the bench.")
    :PRED66.i===1
    ?L66("والحكم على توقعك: أخذت المقطع نفسه على أنه k، والمقطع 0.335 s²·m ليس k ولا k²: هو (4π²/g) في k²، فلا يخرج k² إلا بقسمته على الميل: 0.335 على 4.02 يساوي 0.08333 m²، وجذره k يساوي 0.289 m. تذكّر: المقطع يخفي k² مضروبة في 4π²/g، فاقسم على الميل أولًا ثم خذ الجذر.",
      "Verdict on your prediction: you took the intercept itself as k, and the intercept of 0.335 s squared metre is neither k nor k squared: it is (4 pi squared / g) times k squared, so k squared comes only from dividing it by the slope: 0.335 / 4.02 = 0.08333 m squared, whose root is k = 0.289 m. Remember: the intercept hides k squared multiplied by 4 pi squared / g, so divide by the slope first, then take the root.")
    :L66("والحكم على توقعك: أخذت الميل نفسه على أنه g، والميل 4.02 وحدته s² لا m/s²: الميل هو 4π²/g، فتخرج g بقسمة 4π² عليه: 39.478 على 4.02 تساوي 9.82 m/s². تذكّر: g مقلوب الميل مضروبًا في 4π²، لا الميل نفسه.",
      "Verdict on your prediction: you took the slope itself as g, and the slope of 4.02 carries the unit s squared, not m/s squared: the slope is 4 pi squared / g, so g comes from dividing 4 pi squared by it: 39.478 / 4.02 = 9.82 m/s squared. Remember: g is 4 pi squared over the slope, not the slope itself.");
  var div=document.createElement("div");
  div.className="c66-result";div.id="exp66Result";
  div.innerHTML="<b>"+L66("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED66.choiceEn:PRED66.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L66("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn66=btn.onclick;
    btn.onclick=function(){
      if(is66()&&!PRED66){flashPred();return;}
      var r=prevBtn66.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED66)LAB_SESSION.pred66=PRED66;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter66=enterLab;
    enterLab=function(){
      if(is66()&&!PRED66){try{render66();}catch(e){}flashPred();return;}
      return prevEnter66.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen66=openExp;
    openExp=function(n){
      var r=prevOpen66.apply(this,arguments);
      try{if(+n===66)render66();else hide66();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang66=applyLang;
    applyLang=function(l){
      var r=prevLang66.apply(this,arguments);
      try{if(is66())render66();else hide66();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp66=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp66.apply(this,arguments);
      try{if(exp&&exp.n===66&&PRED66)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is66())render66();}catch(e){}
})();
