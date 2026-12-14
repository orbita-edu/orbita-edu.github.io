
"use strict";
/* =====================================================================
   Exp 86 ONLY (Lab System V2, fourth conversion after the Exp 83
   pilot, Exp 62 and Exp 40): prep contract + prediction. Additive
   and confined to experiment 86: it restructures ONLY 86's prep
   screen into Aim, Method, Learning objectives, Theory, Principle
   (content re-sectioned from 86's existing goal, instructions and
   theory entry, physics untouched), and locks 86's enter-lab action
   behind one committed prediction, stored with the lab session and
   shown back on the result screen next to the measured outcome. The
   bench, its generator, gates, tolerances, tables, graph, extraction
   and scoring are not touched, and no other experiment's prep screen
   changes.
   ===================================================================== */
(function(){
var PRED86=null;
var PRED_Q={
  ar:"الخزان فارغ ولسه مسجّل قراءة القاع B. دلوقتي سكبت ماء (معامل انكساره 1.333) لحد ما بقى العمق الحقيقي للسائل فوق علامة القاع 6.0 cm بالضبط. لما تركّز المجهر المتحرك على صورة العلامة المرتفعة، العمق الظاهري اللي هتقراه هيكون كام تقريبًا؟",
  en:"The tank is empty and you have just recorded the bottom reading B. Now you pour water (refractive index 1.333) until the real depth of the liquid above the bottom mark is exactly 6.0 cm. When you focus the travelling microscope on the raised image of the mark, what apparent depth will you read, approximately?"};
var PRED_OPTS=[
  {ar:"حوالي 4.5 cm: العمق الظاهري أصغر من الحقيقي دائمًا، ويساوي العمق الحقيقي مقسومًا على معامل الانكسار، فالعلامة تبدو مرتفعة",en:"About 4.5 cm: the apparent depth is always smaller than the real depth, equal to the real depth divided by the refractive index, so the mark appears raised"},
  {ar:"6.0 cm بالضبط: الصورة بتتكوّن عند العلامة نفسها، فالعمق الظاهري يساوي العمق الحقيقي",en:"Exactly 6.0 cm: the image forms at the mark itself, so the apparent depth equals the real depth"},
  {ar:"حوالي 8.0 cm: الانكسار عند السطح بيبعّد الصورة عنه، فالعلامة تبدو أعمق مما هي في الحقيقة",en:"About 8.0 cm: refraction at the surface pushes the image away from it, so the mark looks deeper than it really is"}];
function L86(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is86(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===86);}catch(e){return false;}}
function is40(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===40);}catch(e){return false;}}
function is62(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===62);}catch(e){return false;}}
function is83(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===83);}catch(e){return false;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c86-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c86-opt'+(PRED86&&PRED86.i===i?" sel":"")+'" data-pred86="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L86("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L86("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c86-locknote" id="exp86LockNote"></p>';
}
function render86(){
  if(!is86()){hide86();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp86Method"),obj=mkCard("exp86Objectives"),princ=mkCard("exp86Principle"),pred=mkCard("exp86Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L86("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L86("ركّب عينة سائل من الصينية: لكل عينة قراءة قاعها وجدولها واستخراجها المحفوظة وحدها.","Fit a liquid sample from the tray: every sample keeps its own bottom reading, table and extraction.")+"</li>"
    +"<li>"+L86("والخزان فارغ، اسحب عربة المجهر بيدك حتى تحتد علامة القاع، واقرأ موضعها على المقياس والورنية المكبرين، ثم سجّل قراءة القاع B.","With the tank empty, drag the microscope carriage until the bottom mark is sharp, read its position on the magnified scale and vernier, and record the bottom reading B.")+"</li>"
    +"<li>"+L86("اسكب السائل بسحب سطحه داخل الخزان إلى عمق تختاره لا يقل عن 2.5 cm، واقرأ عمقه على تدريج جانب الخزان.","Pour the liquid by dragging its surface inside the tank to a depth of your choice, not less than 2.5 cm, reading the depth on the tank side scale.")+"</li>"
    +"<li>"+L86("ركّز على سطح السائل حيث تطفو حبة تميّزه وسجّل قراءة السطح S، ثم ركّز نزولًا على صورة العلامة المرتفعة وسجّل قراءة الصورة I.","Focus on the surface of the liquid, where a floating speck marks it, and record the surface reading S; then focus down onto the raised image of the mark and record the image reading I.")+"</li>"
    +"<li>"+L86("كرر حتى تجمع خمسة قياسات محسوبة عند ستة أعماق مختلفة بمدى 3 cm على الأقل: العمق الحقيقي d يساوي S ناقص B، والظاهري d′ يساوي S ناقص I.","Repeat until you have six counted runs at five different depths: the real depth d equals S minus B, and the apparent depth d prime equals S minus I.")+"</li>"
    +"<li>"+L86("افتح لوحة الرسم أسفل مساحة العمل: ميل خط d ضد d′ المار بالأصل هو معامل انكسارك، قارنه بالقيمة المقبولة التي تُكشف عند الاستخراج.","Open the graph panel below the workspace: the slope of the line of d against d prime through the origin is your refractive index; compare it with the accepted value revealed at the extraction.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L86("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L86("تقرأ مواضع عربة المجهر المتحرك بعينك من المقياس الرئيسي والورنية المكبرين بدقة 0.01 cm، وتسجّل القراءات الثلاث B وS وI بتركيز حاد.","Read the carriage positions of the travelling microscope with your eye from the magnified main scale and vernier to 0.01 cm, and record the three readings B, S and I with sharp focusing.")+"</li>"
    +"<li>"+L86("تحسب العمق الحقيقي والعمق الظاهري من فروق قراءاتك لكل قياس، وتفسّر استبعاد ما دون 2.5 cm وتسجيل I مساوية لـB.","Compute the real and apparent depths from the differences of your readings for every run, and explain the exclusion of depths under 2.5 cm and of a recording of I equal to B.")+"</li>"
    +"<li>"+L86("ترسم العمق الحقيقي ضد العمق الظاهري وتستخرج معامل الانكسار من ميل الخط المار بالأصل، وتقارنه بالقيمة المقبولة للسائل.","Plot the real depth against the apparent depth, extract the refractive index from the slope of the line through the origin, and compare it with the accepted value of the liquid.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L86("مبدأ العمل","Principle of work")+"</h2><p>"
    +L86("الشعاع الخارج من علامة القاع يعبر سطح السائل من وسط أكثف إلى الهواء فينكسر مبتعدًا عن العمودي، فتتتبع عينك الشعاع بخط مستقيم إلى الوراء فترى العلامة مرتفعة نحو السطح. وعند النظر القريب من العمودي، وهو ما يفرضه المجهر، تعطي هندسة المثلثات أن العمق الحقيقي على العمق الظاهري يساوي معامل انكسار السائل بالنسبة إلى الهواء: n = d/d′. والعمقان فرقان بين قراءات على مقياس واحد، فأي إزاحة ثابتة في صفره تلغي نفسها، ولا يبقى مؤثرًا إلا حدة تركيزك: لهذا كان تسامح التركيز 0.01 cm، وكانت الأعماق الكبيرة المتباعدة أرحم بميل الخط.",
    "A ray from the bottom mark crosses the surface of the liquid from a denser medium into air and refracts away from the normal, so your eye, tracing the ray straight back, sees the mark raised toward the surface. For viewing close to the normal, which the microscope enforces, the triangle geometry gives real depth over apparent depth equal to the refractive index of the liquid relative to air: n = d/d prime. Both depths are differences of readings on one scale, so any fixed zero offset cancels, and only the sharpness of your focusing remains: that is why the focus tolerance is 0.01 cm and why deep, well spread pours give the kindest slope.")
    +'</p><div class="c86-formula" dir="ltr">n = d / d&prime; &nbsp;&nbsp; , &nbsp;&nbsp; d = S &minus; B &nbsp;&nbsp; , &nbsp;&nbsp; d&prime; = S &minus; I &nbsp;&nbsp; , &nbsp;&nbsp; d = n &middot; d&prime;</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred86]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred86"));};});
  syncGate();
}
function hide86(){
  ["exp86Method","exp86Objectives","exp86Principle","exp86Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!is86()&&!is40()&&!is62()&&!is83()){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c86-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is86()){
    var ok=!!PRED86;
    btn.disabled=!ok;btn.classList.toggle("c86-locked",!ok);
    var note=document.getElementById("exp86LockNote");
    if(note)note.textContent=ok
      ?L86("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L86("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!is40()&&!is62()&&!is83()){btn.disabled=false;btn.classList.remove("c86-locked");}
}
function flashPred(){
  var p=document.getElementById("exp86Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c86-flash");void p.offsetWidth;p.classList.add("c86-flash");
}
function choosePred(i){
  PRED86={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred86=PRED86;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred86=PRED86;}catch(e){}
  render86();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp86Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[86]:null;}catch(e){}
  if(rep){try{rep.pred86={i:PRED86.i,correct:PRED86.correct,choiceAr:PRED86.choiceAr,choiceEn:PRED86.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred86=PRED86;}catch(e){}
  var meas="";
  try{
    var lr=(typeof window!=="undefined")?window.LAB_REPORT:null;
    if(lr&&lr.n===86&&lr.meta&&lr.result){
      meas=L86("نتيجتك المقاسة في الجلسة دي: على عينة "+lr.meta.liquid+" سجّلت قراءة القاع B عند "+(+lr.meta.B).toFixed(2)+" cm وبنيت "+lr.meta.runs+" قياسًا محسوبًا، فجاء ميل خطك (معامل انكسارك المستخرج) "+lr.result.value+" مقابل القيمة المقبولة "+lr.result.accepted+"، بنسبة خطأ "+(+lr.result.errPct).toFixed(2)+"٪.",
        "Your measured outcome in this session: on the sample of "+lr.meta.liquid+" you recorded the bottom reading B at "+(+lr.meta.B).toFixed(2)+" cm and built "+lr.meta.runs+" counted runs, and the slope of your line (your extracted refractive index) came out "+lr.result.value+" against the accepted value of "+lr.result.accepted+", an error of "+(+lr.result.errPct).toFixed(2)+"%.");
    }
  }catch(e){}
  var verdict=PRED86.correct
    ?L86("والحكم على توقعك: اتفق مع قانون العمق الظاهري فعلًا. العمق الظاهري يساوي العمق الحقيقي مقسومًا على معامل الانكسار دائمًا: 6.0 على 1.333 تعطي حوالي 4.5 cm، فالعلامة تبدو مرتفعة لأن أشعتها تنكسر عند السطح مبتعدة عن العمودي، وهو ما قسته بنفسك بقراءات المجهر الثلاث.",
      "Verdict on your prediction: it agrees with the apparent depth law. The apparent depth always equals the real depth divided by the refractive index: 6.0 over 1.333 gives about 4.5 cm, for the mark appears raised because its rays refract at the surface away from the normal, which is what you measured yourself with the three microscope readings.")
    :L86("والحكم على توقعك: لم يتفق مع قانون العمق الظاهري. العمق الظاهري يساوي العمق الحقيقي مقسومًا على معامل الانكسار، لا العمق الحقيقي نفسه ولا أكبر منه: 6.0 على 1.333 تعطي حوالي 4.5 cm، فالعلامة تبدو مرتفعة لأن أشعتها تنكسر عند السطح مبتعدة عن العمودي، وهو ما قسته بنفسك بقراءات المجهر الثلاث.",
      "Verdict on your prediction: it does not agree with the apparent depth law. The apparent depth equals the real depth divided by the refractive index, not the real depth itself and not more than it: 6.0 over 1.333 gives about 4.5 cm, for the mark appears raised because its rays refract at the surface away from the normal, which is what you measured yourself with the three microscope readings.");
  var div=document.createElement("div");
  div.className="c86-result";div.id="exp86Result";
  div.innerHTML="<b>"+L86("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED86.choiceEn:PRED86.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L86("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 86 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn86=btn.onclick;
    btn.onclick=function(){
      if(is86()&&!PRED86){flashPred();return;}
      var r=prevBtn86.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED86)LAB_SESSION.pred86=PRED86;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter86=enterLab;
    enterLab=function(){
      if(is86()&&!PRED86){try{render86();}catch(e){}flashPred();return;}
      return prevEnter86.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen86=openExp;
    openExp=function(n){
      var r=prevOpen86.apply(this,arguments);
      try{if(+n===86)render86();else hide86();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang86=applyLang;
    applyLang=function(l){
      var r=prevLang86.apply(this,arguments);
      try{if(is86())render86();else hide86();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp86=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp86.apply(this,arguments);
      try{if(exp&&exp.n===86&&PRED86)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is86())render86();}catch(e){}
})();
