
"use strict";
/* =====================================================================
   Exp 78 ONLY (Lab System V2, thirty-third conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED78=null;
var PRED_Q={
  ar:"خلية مركم رصاصي مشحونة تمامًا قوتها الدافعة الكهربائية 2.05 V ومقاومتها الداخلية 0.06 Ω. وصّلتَها بحمل تفريغ هادئ تياره 2.5 A، والفولتميتر موصّل على طرفي الخلية أثناء التفريغ. كم تتوقع أن يعرض الفولتميتر؟",
  en:"A fully charged lead-acid accumulator cell has an electromotive force of 2.05 V and an internal resistance of 0.06 ohm. You connect it to a gentle discharge load drawing 2.5 A, with the voltmeter across the terminals of the cell during the discharge. What do you expect the voltmeter to show?"};
var PRED_OPTS=[
  {ar:"1.90 V، أقل من القوة الدافعة بمقدار السقوط على المقاومة الداخلية",en:"1.90 V, less than the EMF by the drop across the internal resistance"},
  {ar:"2.05 V، القوة الدافعة نفسها",en:"2.05 V, the EMF itself"},
  {ar:"2.20 V، أكبر من القوة الدافعة بمقدار السقوط الداخلي",en:"2.20 V, greater than the EMF by the internal drop"}];
function L78(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is78(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===78&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[78]));}catch(e){return false;}}
function isConverted78(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===78||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN78(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c78-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c78-opt'+(PRED78&&PRED78.i===i?" sel":"")+'" data-pred78="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L78("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L78("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c78-locknote" id="exp78LockNote"></p>';
}
function render78(){
  if(!is78()){hide78();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp78Method"),obj=mkCard("exp78Objectives"),princ=mkCard("exp78Principle"),pred=mkCard("exp78Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L78("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L78("لاحظ أجهزة المنصة: صينية عليها ثلاث خلايا مركم رصاصي حمضي (أ، ب، ج) لكل منها قوتها الدافعة ومقاومتها الداخلية مختلفتان، وخلية زجاجية فيها لوح رصاص ولوح ثاني أكسيد الرصاص في حمض كبريتيك مخفف، وهيدروميتر بشاشة كثافة أصغر تدريج فيها 0.01 g/cm³، وفولتميتر رقمي أصغر تدريج فيه 0.01 V، وأميتر رقمي أصغر تدريج فيه 0.05 A، وحمل تفريغ بممسحة منزلقة ومفتاح سكين، وشاحن يثبت على طرفي الخلية عند الشحن.","Note the apparatus of the bench: a tray with three lead-acid accumulator cells (A, B, C), each with its own different EMF and internal resistance; a glass cell holding a lead plate and a lead dioxide plate in dilute sulfuric acid; a hydrometer with a density display whose least count is 0.01 g/cm cubed; a digital voltmeter whose least count is 0.01 V; a digital ammeter whose least count is 0.05 A; a discharge load with a sliding wiper and a knife switch; and a charger that clamps onto the cell terminals when charging.")+"</li>"
    +"<li>"+L78("المس خلية في الصينية لتركيبها، ثم المس الهيدروميتر في المشهد فيسحب عينة من الإلكتروليت ويوصّل الفولتميتر بالخلية. اقرأ الكثافة على شاشة الهيدروميتر وجهد الدائرة المفتوحة على شاشة الفولتميتر، ثم اضغط «تسجيل القراءة» فيُلتقط المعروض كما هو وتُحسب حالة الشحن من كثافتك.","Touch a cell on the tray to fit it, then touch the hydrometer in the scene and it draws a sample of the electrolyte and connects the voltmeter to the cell. Read the density on the hydrometer display and the open-circuit voltage on the voltmeter display, then press Record reading and what is displayed is captured exactly as it stands, and the state of charge is computed from your density.")+"</li>"
    +"<li>"+L78("اسحب ممسحة الحمل في المشهد حتى تيار التفريغ الهادئ الذي تريده: 0.5 أو 1.0 أو 1.5 أو 2.0 أو 2.5 A، ثم اضغط ذراع مفتاح السكين فيبدأ التفريغ 600 s من زمن الخلية. اقرأ التيار على الأميتر والجهد الطرفي على الفولتميتر واضغط «تسجيل القراءة» فيُلتقط المعروض كما هو ويُفصل الحمل.","Drag the load wiper in the scene to the gentle discharge current you want: 0.5, 1.0, 1.5, 2.0 or 2.5 A, then press the knife switch arm and the discharge runs for 600 s of the cell time. Read the current on the ammeter and the terminal voltage on the voltmeter and press Record reading, and what is displayed is captured exactly as it stands and the load is disconnected.")+"</li>"
    +"<li>"+L78("احذر الموضع الأحمر الأخير 4.0 A: تفريغ عنيف يسخن الخلية فيهبط جهدها هبوطًا إضافيًا غير خطي، وكل قياس يُسجَّل والخلية ساخنة مستبعد من الاستخراج بسبب معلن. المس الخلية في المشهد فتتركها ترتاح حتى تبرد، ثم أعد التيار بهدوء.","Beware the last red position, 4.0 A: a violent discharge that heats the cell, so its voltage drops by an extra nonlinear amount, and every run recorded while the cell is hot is excluded from the extraction for a stated cause. Touch the cell in the scene and let it rest until it cools, then repeat the current gently.")+"</li>"
    +"<li>"+L78("كرر ضبط التيار والتفريغ والتسجيل حتى تحصل على 4 قياسات محسوبة على الأقل بأربعة تيارات مختلفة على الخلية نفسها. ثم افتح لوحة الرسم والاستخراج: يُرسم الجهد الطرفي ضد التيار من قياساتك، ومقطع الخط عند التيار صفر هو القوة الدافعة وسالب ميله هو المقاومة الداخلية، ويُقارن المقطع بالمقبولة 2.05 V مع نسبة خطئك. وبعدها المس الشاحن مرة أو أكثر حتى تبلغ حالة الشحن 85 بالمئة على الأقل، وقس الكثافة والجهد بعد الشحن وسجّلهما، ثم اضغط زر الإنهاء.","Repeat setting the current, discharging and recording until you have at least 4 counted runs at four different currents on the one cell. Then open the graph and extraction panel: the terminal voltage is plotted against the current from your runs, the intercept of the line at zero current is the EMF and the negative of its slope is the internal resistance, and the intercept is compared with the accepted 2.05 V with your percentage error. After that, touch the charger once or more until the state of charge reaches at least 85 percent, measure the density and voltage after charging and record them, then press the finish button.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L78("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L78("تستخرج قيمتين من خط واحد: مقطع خط الجهد الطرفي ضد التيار عند التيار صفر هو القوة الدافعة نفسها لأن السقوط الداخلي يختفي بلا تيار، وسالب ميل الخط هو المقاومة الداخلية، وكلاهما من قراءاتك أنت لا من قيمة جاهزة.","Extract two values from one line: the intercept of the terminal voltage against current line at zero current is the EMF itself, because the internal drop vanishes with no current, and the negative of the slope is the internal resistance, both from your own readings and not from any ready value.")+"</li>"
    +"<li>"+L78("تقرأ حالة الشحن من كثافة الإلكتروليت: التفريغ يستهلك حمض الكبريتيك ويكوّن الماء فتنقص الكثافة من نحو 1.28 g/cm³ مشحونة إلى 1.10 g/cm³ مفرغة، والشحن يعكس التفاعلات فترتفع الكثافة والجهد من جديد، ولهذا يكشف الهيدروميتر حالة الشحن من الكثافة وحدها.","Read the state of charge from the density of the electrolyte: discharging consumes the sulfuric acid and forms water, so the density falls from about 1.28 g/cm cubed charged to 1.10 g/cm cubed discharged, and charging reverses the reactions so the density and voltage rise again, which is why the hydrometer reveals the state of charge from the density alone.")+"</li>"
    +"<li>"+L78("تربط حدود الخطية بصدق القياس: خط الجهد ضد التيار يستقيم ما دامت الخلية هادئة وباردة، أما التفريغ العنيف بالحمل الثقيل فيسخنها ويسقط جهدها سقوطًا غير خطي، فيُستبعد القياس الساخن ويسمّي الاستخراج سببه وعلاجه: الراحة حتى تبرد ثم الإعادة بهدوء.","Tie the limits of linearity to the honesty of the measurement: the voltage against current line stays straight while the cell is calm and cool, but violent discharge at the heavy load heats it and drops its voltage nonlinearly, so the hot run is excluded and the extraction names its cause and its remedy: rest until it cools, then repeat gently.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L78("مبدأ العمل","Principle of work")+"</h2><p>"
    +L78("الخلية الرصاصية الحمضية تخزن الطاقة في كيميائها نفسها: لوح سالب من الرصاص ولوح موجب من ثاني أكسيد الرصاص مغموران في حمض كبريتيك مخفف. عند التفريغ يتحول اللوحان معًا إلى كبريتات الرصاص ويُستهلك الحمض ويتكون الماء، فتنقص كثافة الإلكتروليت بانتظام مع حالة الشحن، وعند الشحن تنعكس التفاعلات فيعود الحمض وترتفع الكثافة. أما الجهد على طرفي الخلية أثناء التفريغ فأصغر من قوتها الدافعة دائمًا، لأن جزءًا منها يسقط داخل الخلية نفسها على مقاومتها الداخلية: الجهد الطرفي يساوي القوة الدافعة ناقص التيار في المقاومة الداخلية. فإذا رسمت الجهد الطرفي ضد التيار حصلت على خط مستقيم مقطعه عند التيار صفر هو القوة الدافعة وميله السالب هو المقاومة الداخلية.",
    "The lead-acid cell stores its energy in its own chemistry: a negative plate of lead and a positive plate of lead dioxide dipped in dilute sulfuric acid. On discharge both plates turn together into lead sulfate while the acid is consumed and water is formed, so the density of the electrolyte falls steadily with the state of charge, and on charging the reactions reverse, the acid returns and the density rises. The voltage at the terminals of the cell during discharge is always smaller than its EMF, because part of it drops inside the cell itself across its internal resistance: the terminal voltage equals the EMF minus the current times the internal resistance. Plotting the terminal voltage against the current therefore gives a straight line whose intercept at zero current is the EMF and whose negative slope is the internal resistance.")
    +'</p><div class="c78-formula" dir="ltr">V = ℰ − I·r · ℰ = V + I·r · ρ = 1.10 + 0.18·SoC · ℰ = 2.05 V</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred78]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred78"));};});
  syncGate();
}
function hide78(){
  ["exp78Method","exp78Objectives","exp78Principle","exp78Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted78(curN78())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c78-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is78()){
    var ok=!!PRED78;
    btn.disabled=!ok;btn.classList.toggle("c78-locked",!ok);
    var note=document.getElementById("exp78LockNote");
    if(note)note.textContent=ok
      ?L78("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L78("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted78(curN78())){btn.disabled=false;btn.classList.remove("c78-locked");}
}
function flashPred(){
  var p=document.getElementById("exp78Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c78-flash");void p.offsetWidth;p.classList.add("c78-flash");
}
function choosePred(i){
  PRED78={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred78=PRED78;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred78=PRED78;}catch(e){}
  render78();
}
function exFromBench78(b){
  try{
    if(window.ORB_LAB_78&&typeof window.ORB_LAB_78.extract==="function")return window.ORB_LAB_78.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp78Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[78]:null;}catch(e){}
  if(rep){try{rep.pred78={i:PRED78.i,correct:PRED78.correct,choiceAr:PRED78.choiceAr,choiceEn:PRED78.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred78=PRED78;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench78(s.bench);
      if(ex&&ex.ok){
        meas=L78("نتيجتك المقاسة في الجلسة دي: مقطع خط الجهد ضد التيار من قياساتك المحسوبة على الخلية "+"ABC"[ex.cell]+" جاءت القوة الدافعة ℰ تساوي "+ex.E.toFixed(2)+" V والمقاومة الداخلية r تساوي "+ex.r.toFixed(3)+" Ω، وهما مستخرجتان من قراءاتك أنت في كل قياس، لا من أي قيمة جاهزة.",
          "Your measured outcome in this session: the intercept of the voltage against current line from your counted runs on cell "+"ABC"[ex.cell]+" came out as an EMF of "+ex.E.toFixed(2)+" V and an internal resistance of "+ex.r.toFixed(3)+" ohm, extracted from your own readings in every run, not from any ready value.");
      }
    }
  }catch(e){}
  var verdict=PRED78.correct
    ?L78("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. الجهد الطرفي يساوي القوة الدافعة ناقص التيار في المقاومة الداخلية: 2.05 ناقص 2.5 في 0.06 تساوي 2.05 ناقص 0.15 تساوي 1.90 V. السقوط الداخلي يختفي فقط عند التيار صفر، وهو موضع مقطع خطك الذي استخرجت منه القوة الدافعة.",
      "Verdict on your prediction: it agrees with the law of the bench. The terminal voltage equals the EMF minus the current times the internal resistance: 2.05 minus 2.5 times 0.06 is 2.05 minus 0.15, equal to 1.90 V. The internal drop vanishes only at zero current, which is the intercept of your line from which you extracted the EMF.")
    :PRED78.i===1
    ?L78("والحكم على توقعك: قراءة 2.05 V تعني اعتبار الجهد الطرفي تحت الحمل هو القوة الدافعة نفسها، وهو ليس كذلك: جزء من القوة الدافعة يسقط داخل الخلية على مقاومتها الداخلية، والسقوط هنا 2.5 في 0.06 يساوي 0.15 V، فيعرض الفولتميتر 2.05 ناقص 0.15 تساوي 1.90 V. القوة الدافعة لا تظهر كاملة إلا عند التيار صفر، أي عند مقطع الخط.",
      "Verdict on your prediction: reading 2.05 V treats the terminal voltage under load as the EMF itself, and it is not: part of the EMF drops inside the cell across its internal resistance, and the drop here is 2.5 times 0.06, equal to 0.15 V, so the voltmeter shows 2.05 minus 0.15, equal to 1.90 V. The EMF appears in full only at zero current, that is, at the intercept of the line.")
    :L78("والحكم على توقعك: 2.20 V تأتي من جمع السقوط الداخلي بدل طرحه. المقاومة الداخلية تستهلك جزءًا من القوة الدافعة داخل الخلية فلا يصل إلى الطرفين إلا الباقي: 2.05 ناقص 2.5 في 0.06 تساوي 1.90 V، أي أقل من القوة الدافعة لا أكبر منها. الجهد الأعلى من القوة الدافعة تراه عند الشحن، حين يدفع الشاحن التيار عكس اتجاهه الطبيعي.",
      "Verdict on your prediction: 2.20 V comes from adding the internal drop instead of subtracting it. The internal resistance consumes part of the EMF inside the cell, so only the remainder reaches the terminals: 2.05 minus 2.5 times 0.06 is 1.90 V, less than the EMF, not greater. A voltage higher than the EMF is what you see while charging, when the charger drives the current against its natural direction.");
  var div=document.createElement("div");
  div.className="c78-result";div.id="exp78Result";
  div.innerHTML="<b>"+L78("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED78.choiceEn:PRED78.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L78("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn78=btn.onclick;
    btn.onclick=function(){
      if(is78()&&!PRED78){flashPred();return;}
      var r=prevBtn78.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED78)LAB_SESSION.pred78=PRED78;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter78=enterLab;
    enterLab=function(){
      if(is78()&&!PRED78){try{render78();}catch(e){}flashPred();return;}
      return prevEnter78.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen78=openExp;
    openExp=function(n){
      var r=prevOpen78.apply(this,arguments);
      try{if(+n===78)render78();else hide78();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang78=applyLang;
    applyLang=function(l){
      var r=prevLang78.apply(this,arguments);
      try{if(is78())render78();else hide78();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp78=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp78.apply(this,arguments);
      try{if(exp&&exp.n===78&&PRED78)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is78())render78();}catch(e){}
})();
