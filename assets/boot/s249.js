
"use strict";
/* =====================================================================
   Exp 48 ONLY (Lab System V2, fourteenth conversion after the Exp 83
   pilot, Exp 62, Exp 40, Exp 86, Exp 84, Exp 85, Exp 31, Exp 32,
   Exp 45, Exp 88, Exp 46, Exp 47 and Exp 87): prep contract +
   prediction. Additive and confined to experiment 48: it
   restructures ONLY 48's prep screen into Aim, Method, Learning
   objectives, Theory, Principle (content re-sectioned from 48's own
   goal, instructions and theory entry, physics untouched), and
   locks 48's enter-lab action behind one committed prediction,
   stored with the lab session and shown back on the result screen
   next to the measured outcome. The bench, its generator, gates,
   tolerances, tables, graph, extraction and scoring are not
   touched, and no other experiment's prep screen changes. The
   prediction numbers are recomputed from the bench's own laws and
   sit inside its own generator grids: cone edges recorded at
   -24.5 mm and +24.5 mm on the screen ruler at the stated screen
   distance L = 80 mm give D = 49.0 mm and r = 24.5 mm, so
   NA = r / sqrt(r^2 + L^2) = 24.5 / sqrt(600.25 + 6400) = 0.2928,
   about 0.293; and with the stated launched power P0 = 10 mW (one
   of the generator's 8, 10, 12 mW) the panel readings of a fibre
   of attenuation 0.25 dB/m (inside the generator's 0.15 to 0.35
   grid) are 7.50 mW at 5 m and 1.00 mW at 40 m, whose two-point
   slope is (log10 1.00 - log10 7.50) / (40 - 5) = -0.02500 per
   metre, giving alpha = -10 x slope = 0.250 dB/m.
   ===================================================================== */
(function(){
var PRED48=null;
var PRED_Q={
  ar:"على هذه المنصة القدرة المدخلة معلنة P0 تساوي 10 mW. سجّل طالب أقطار مخروط الخروج 15.3 و33.6 و52.0 mm عند مسافات شاشة 25 و55 و85 mm على الترتيب، وفي مرحلة التوهين قرأت لوحة القدرة 7.50 mW عند طول 5 m و1.00 mW عند طول 40 m. فما الفتحة العددية NA ومعامل التوهين α؟",
  en:"On this bench the launched power is stated as P0 = 10 mW. A student recorded output cone diameters of 15.3, 33.6 and 52.0 mm at screen distances of 25, 55 and 85 mm respectively, and in the attenuation stage the power panel read 7.50 mW at a length of 5 m and 1.00 mW at a length of 40 m. What are the numerical aperture NA and the attenuation coefficient alpha?"};
var PRED_OPTS=[
  {ar:"الفتحة العددية NA تساوي 0.293 تقريبًا، ومعامل التوهين α يساوي 0.250 dB/m تقريبًا",en:"The numerical aperture NA is about 0.293, and the attenuation coefficient alpha is about 0.250 dB/m"},
  {ar:"الفتحة العددية NA تساوي 0.293 تقريبًا، ومعامل التوهين α يساوي 0.025 dB/m تقريبًا",en:"The numerical aperture NA is about 0.293, and the attenuation coefficient alpha is about 0.025 dB/m"},
  {ar:"الفتحة العددية NA تساوي 0.522 تقريبًا، ومعامل التوهين α يساوي 0.250 dB/m تقريبًا",en:"The numerical aperture NA is about 0.522, and the attenuation coefficient alpha is about 0.250 dB/m"}];
function L48(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is48(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===48);}catch(e){return false;}}
function isConverted48(n){return n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===97||n===100||n===4||n===5||n===10;}
function curN48(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c48-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c48-opt'+(PRED48&&PRED48.i===i?" sel":"")+'" data-pred48="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L48("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L48("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c48-locknote" id="exp48LockNote"></p>';
}
function render48(){
  if(!is48()){hide48();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp48Method"),obj=mkCard("exp48Objectives"),princ=mkCard("exp48Principle"),pred=mkCard("exp48Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L48("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L48("اختر خرطوشة ليف من قائمة العينات في الدوك: ثلاث خراطيش A وB وC بألوان أغلفتها، لكل منها فتحتها العددية وتوهينها المخفيان وجدولاها ورسماها واستخراجها المحفوظة وحدها، وإكمال أي خرطوشة واحدة يكفي هدف التجربة.","Choose a fibre cartridge from the dock sample popover: three cartridges, A, B and C, in their jacket colours, each with its own hidden numerical aperture and attenuation and its own preserved tables, graphs and extraction, and completing any one cartridge satisfies the goal of the experiment.")+"</li>"
    +"<li>"+L48("شغّل الليزر 650 nm بضغط جسمه في المشهد: لا مخروط ولا بقعة ولوحة القدرة مظلمة ولا تسجيل وهو مطفأ.","Switch the 650 nm laser on by tapping its body in the scene: no cone, no spot, a dark power panel and no recording while it is off.")+"</li>"
    +"<li>"+L48("المرحلة 1: اسحب الشاشة إلى محطة المسافة الأولى 25 mm، واسحب علامتي القياس بيدك في منظر الشاشة الأمامي على الحافة الخارجية لقرص مخروط الخروج حيث تنتهي حلقته، واقرأ موضعيهما لأقرب 0.1 mm وسجّل القطر. القياس وعلامة خارج حافة القرص يُستبعد ويُسمّى.","Stage 1: drag the screen to the first distance station, 25 mm, drag the two measuring markers by hand in the front view of the screen onto the outer edge of the output cone disc, where its rim ring ends, read their positions to the nearest 0.1 mm and record the diameter. A row with a marker off the edge of the disc is excluded and named.")+"</li>"
    +"<li>"+L48("انقل الشاشة إلى المحطات التالية 40 و55 و70 و85 و100 mm وسجّل القطر عند كل منها: خمسة أقطار محسوبة على الأقل بمدى مسافة 60 mm على الأقل، ورسم القطر ضد المسافة يترسم تلقائيًا وميله ضعف ظل زاوية القبول.","Move the screen to the next stations, 40, 55, 70, 85 and 100 mm, and record the diameter at each: at least five counted diameters spanning at least 60 mm, and the graph of diameter against distance draws itself automatically, its slope being twice the tangent of the acceptance angle.")+"</li>"
    +"<li>"+L48("المرحلة 2: اختر الأطوال المقطوعة (5 و10 و20 و30 و40 m) واحدًا واحدًا من القائمة الجانبية، واقرأ قدرة الخروج على عداد القدرة لأقرب 0.01 mW واضغط زر التسجيل: تُسجَّل قراءة العداد الواقفة نفسها كما هي معروضة. واختيار طول يختار هدف القدرة من نفسه.","Stage 2: choose the cut lengths (5, 10, 20, 30 and 40 m) one by one in the side menu, read the output power on the power meter to 0.01 mW, and press the record button: the standing meter reading itself is recorded exactly as displayed. Choosing a length chooses the power target by itself.")+"</li>"
    +"<li>"+L48("خمسة أقطار محسوبة وأربعة أطوال على الأقل تفتح الاستخراج: فتحتك العددية من ميل خط القطر، وخط لوغاريتم القدرة مقابل الطول بأفضل مطابقة ومعامل التوهين عشرة أمثال القيمة المطلقة لميله، والفتحة والتوهين مقابل المقبولين ونسبتي الخطأ.","Five counted diameters and at least four lengths open the extraction: your numerical aperture from the slope of the diameter line, the best fit line of the logarithm of power against length with the attenuation coefficient as ten times the magnitude of its slope, and the aperture and the attenuation against the accepted values and the two percentage errors.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L48("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L48("تشرح الانعكاس الكلي الداخلي ومخروط القبول: قلب الليف أكثف بصريًا من غلافه، فالشعاع فوق الزاوية الحرجة ينعكس كليًا ويبقى محبوسًا، ولا يدخل الاحتباس إلا الأشعة داخل مخروط حول المحور نصف زاويته زاوية القبول، وجيبها هو الفتحة العددية NA.","Explain total internal reflection and the acceptance cone: the core of the fibre is optically denser than its cladding, so a ray above the critical angle reflects totally and stays trapped, and only rays inside a cone around the axis enter the trap; the half angle of that cone is the acceptance angle, and its sine is the numerical aperture NA.")+"</li>"
    +"<li>"+L48("تشرح التوهين الأسي: كل متر يأخذ الكسر نفسه من القدرة لا مقدارًا ثابتًا، فيستقيم لوغاريتم القدرة مقابل الطول خطًا ميله سالب معامل التوهين على عشرة، ويقوى الميل بأطول طول مقطوع.","Explain the exponential attenuation: every metre takes the same fraction of the power, not a fixed amount, so the logarithm of power against length straightens into a line whose slope is minus the attenuation coefficient over ten, and the slope is strengthened by the longest cut length.")+"</li>"
    +"<li>"+L48("تشغّل المنصة بترتيبها وتحترم بواباتها وتستخرج النتيجة: الليزر أولًا، والعلامتان على الحافة الخارجية لقرص المخروط بالضبط وإلا استُبعد القطر، وخمسة أقطار محسوبة وقدرات عند أربعة أطوال على الأقل، ثم حساب زاوية القبول والفتحة من ميل خط القطر وملاءمة خط اللوغاريتم واستخراج التوهين ومقارنتهما بالمقبولين ونسبتي الخطأ.","Work the bench in its order, respect its gates and extract the result: the laser first, the two markers exactly on the outer edge of the cone disc or the diameter is excluded, and five counted diameters and powers at four lengths at least, then computing the acceptance angle and the aperture from the slope of the diameter line, fitting the logarithm line, extracting the attenuation, and comparing both with the accepted values and the two percentage errors.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L48("مبدأ العمل","Principle of work")+"</h2><p>"
    +L48("الليف الضوئي خيط زجاجي بقلب أكثف بصريًا من غلافه، فيطيع الضوء داخله قانون سنل عند حد القلب والغلاف: فوق الزاوية الحرجة لا يوجد مسار انكسار ممكن، فينعكس الشعاع كليًا داخل القلب ويتنقل من انعكاس إلى انعكاس حتى آخر الليف. ولا يدخل هذا المسار المحبوس من جهة وجه الليف إلا شعاع يصل داخل مخروط القبول، فالأوسع منه يضرب الحد تحت زاويته الحرجة فيهرب منكسرًا عند أول ارتطام. وعند طرف الخروج يخرج الضوء منبسطًا في المخروط نفسه، فقطر قرصه يتناسب مع مسافة الشاشة ورسمه ضدها خط يمر بالأصل ميله ضعف ظل زاوية القبول، ومن الميل تأتي الزاوية ومن جيبها الفتحة العددية. أما على امتداد الليف فكل متر يمتص ويشتت الكسر نفسه من القدرة، فتتناقص أسيًا ويستقيم لوغاريتمها العشري مقابل الطول خطًا ميله سالب معامل التوهين على عشرة.",
    "An optical fibre is a glass thread whose core is optically denser than its cladding, so the light inside it obeys the Snell law at the core and cladding boundary: above the critical angle no refracted path is possible, so the ray reflects totally inside the core and travels from reflection to reflection to the end of the fibre. From the side of the fibre face, only a ray arriving inside the acceptance cone enters this trapped path, for a wider ray strikes the boundary below its critical angle and escapes refracted at the first impact. At the output end the light leaves spreading into the same cone, so the diameter of its disc is proportional to the screen distance and its graph against distance is a line through the origin of slope twice the tangent of the acceptance angle; from the slope comes the angle, and from its sine the numerical aperture. Along the fibre every metre absorbs and scatters the same fraction of the power, so the power falls exponentially and its base-ten logarithm against length straightens into a line whose slope is minus the attenuation coefficient over ten.")
    +'</p><div class="c48-formula" dir="ltr">D = 2L&thinsp;tan&thinsp;&theta;<sub>a</sub> &nbsp;&nbsp; , &nbsp;&nbsp; NA = sin&thinsp;&theta;<sub>a</sub> &nbsp;&nbsp; , &nbsp;&nbsp; log<sub>10</sub> P = log<sub>10</sub> P<sub>0</sub> &minus; &alpha;L / 10</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred48]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred48"));};});
  syncGate();
}
function hide48(){
  ["exp48Method","exp48Objectives","exp48Principle","exp48Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted48(curN48())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c48-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is48()){
    var ok=!!PRED48;
    btn.disabled=!ok;btn.classList.toggle("c48-locked",!ok);
    var note=document.getElementById("exp48LockNote");
    if(note)note.textContent=ok
      ?L48("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L48("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted48(curN48())){btn.disabled=false;btn.classList.remove("c48-locked");}
}
function flashPred(){
  var p=document.getElementById("exp48Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c48-flash");void p.offsetWidth;p.classList.add("c48-flash");
}
function choosePred(i){
  PRED48={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred48=PRED48;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred48=PRED48;}catch(e){}
  render48();
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp48Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[48]:null;}catch(e){}
  if(rep){try{rep.pred48={i:PRED48.i,correct:PRED48.correct,choiceAr:PRED48.choiceAr,choiceEn:PRED48.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred48=PRED48;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench&&Array.isArray(s.bench.carts)&&typeof fib2Extract==="function"&&typeof fibreCart==="function"){
      var b=s.bench,cart=fibreCart(b),ex=fib2Extract(b,cart);
      if(ex&&ex.ok){
        var un=["A","B","C"][b.fib||0];
        meas=L48("نتيجتك المقاسة في الجلسة دي: على الخرطوشة "+un+" جاء ميل خط قطرك "+ex.slope.toFixed(4)+" ففتحتك العددية المستخرجة "+ex.NAhat.toFixed(3)+" بنسبة خطأ "+ex.naErr.toFixed(1)+"٪، ومعامل توهينك المستخرج "+ex.alHat.toFixed(3)+" dB/m بنسبة خطأ "+ex.alErr.toFixed(1)+"٪.",
          "Your measured outcome in this session: on cartridge "+un+" the slope of your diameter line came out as "+ex.slope.toFixed(4)+", so your extracted numerical aperture is "+ex.NAhat.toFixed(3)+" with an error of "+ex.naErr.toFixed(1)+"%, and your extracted attenuation coefficient is "+ex.alHat.toFixed(3)+" dB/m with an error of "+ex.alErr.toFixed(1)+"%.");
      }
    }
  }catch(e){}
  var verdict=PRED48.correct
    ?L48("والحكم على توقعك: اتفق مع قانوني المنصة فعلًا. قطر المخروط يتناسب مع مسافة الشاشة، وميل خط القطر ضد المسافة من النقاط الثلاث نحو 0.613، وهو ضعف ظل زاوية القبول، فزاوية القبول نحو 17.0° وجيبها الفتحة العددية 0.293 تقريبًا. وميل خط لوغاريتم القدرة بين الطولين سالب 0.0250 في المتر، ومعامل التوهين عشرة أمثال قيمته المطلقة: 0.250 dB/m، وهما الحسابان نفسهما اللذان استخرجت بهما نتيجتك على المنصة من جدوليك.",
      "Verdict on your prediction: it agrees with the two laws of the bench. The cone diameter is proportional to the screen distance, and the slope of the line of diameter against distance from the three points is about 0.613, which is twice the tangent of the acceptance angle, so the acceptance angle is about 17.0 degrees and its sine, the numerical aperture, is about 0.293. The slope of the log power line between the two lengths is minus 0.0250 per metre, and the attenuation coefficient is ten times its magnitude: 0.250 dB/m, and they are the same two computations by which you extracted your result on the bench from your two tables.")
    :PRED48.i===1
    ?L48("والحكم على توقعك: الفتحة العددية أصبتها، 0.293 من ميل خط القطر نحو 0.613، لكن ميل خط لوغاريتم القدرة ليس معامل التوهين نفسه: القانون يقول إن ميل رسم لوغاريتم القدرة ضد الطول هو سالب معامل التوهين على عشرة، فالمعامل عشرة أمثال القيمة المطلقة للميل: 0.250 dB/m لا 0.025 dB/m.",
      "Verdict on your prediction: your numerical aperture was right, 0.293 from a diameter line slope of about 0.613, but the slope of the log power line is not the attenuation coefficient itself: the law says the slope of the graph of log power against length is minus the attenuation coefficient over ten, so the coefficient is ten times the magnitude of the slope: 0.250 dB/m, not 0.025 dB/m.")
    :L48("والحكم على توقعك: معامل التوهين أصبته، 0.250 dB/m من ميل سالب 0.0250 في المتر مضروبًا في عشرة، لكن الفتحة العددية ليست من ميل القطر نفسه بوصفه ظل الزاوية: الميل ضعف ظل زاوية القبول لأن القطر ضعف نصف القطر، فظل الزاوية نصف الميل نحو 0.306 والزاوية نحو 17.0° وجيبها 0.293 لا 0.522.",
      "Verdict on your prediction: your attenuation coefficient was right, 0.250 dB/m from a slope of minus 0.0250 per metre times ten, but the numerical aperture does not come from the diameter slope itself used as the tangent of the angle: the slope is twice the tangent of the acceptance angle because the diameter is twice the radius, so the tangent is half the slope, about 0.306, the angle about 17.0 degrees and its sine 0.293, not 0.522.");
  var div=document.createElement("div");
  div.className="c48-result";div.id="exp48Result";
  div.innerHTML="<b>"+L48("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED48.choiceEn:PRED48.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L48("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
/* ----- wiring: chained wrappers, Exp 48 guarded, everything else untouched ----- */
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn48=btn.onclick;
    btn.onclick=function(){
      if(is48()&&!PRED48){flashPred();return;}
      var r=prevBtn48.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED48)LAB_SESSION.pred48=PRED48;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter48=enterLab;
    enterLab=function(){
      if(is48()&&!PRED48){try{render48();}catch(e){}flashPred();return;}
      return prevEnter48.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen48=openExp;
    openExp=function(n){
      var r=prevOpen48.apply(this,arguments);
      try{if(+n===48)render48();else hide48();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang48=applyLang;
    applyLang=function(l){
      var r=prevLang48.apply(this,arguments);
      try{if(is48())render48();else hide48();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp48=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp48.apply(this,arguments);
      try{if(exp&&exp.n===48&&PRED48)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is48())render48();}catch(e){}
})();
