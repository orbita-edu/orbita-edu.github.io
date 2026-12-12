
"use strict";
/* =====================================================================
   Exp 53 ONLY (Lab System V2, fortieth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED53=null;
var PRED_Q={
  ar:"مصدر على هذه المنصة فصل شقيه المعلن d يساوي 0.25 mm وبعد شاشته المعلن L يساوي 1.00 m. بعد أربعة تشغيلات تراكم قست بسحب علامة القياس على مسطرة الشاشة موضعي قمتي الرتبة -8 والرتبة +8 فجاءا -17.0 mm و+17.0 mm. ما الطول الموجي الذي تستخرجه من هذين الموضعين؟",
  en:"A source on this bench has a stated slit separation d of 0.25 mm and a stated screen distance L of 1.00 m. After four accumulation runs you measured, by dragging the measuring marker on the screen ruler, the positions of the peaks of orders -8 and +8 as -17.0 mm and +17.0 mm. What wavelength do you extract from these two positions?"};
var PRED_OPTS=[
  {ar:"نحو 531 nm: الامتداد بين القمتين 34.0 mm عبر 16 تباعدًا، فتباعد الأهداب 2.125 mm، والطول الموجي يساوي التباعد في d على L في 1000 أي 2.125 في 0.25 على 1.00 في 1000",en:"About 531 nm: the span between the peaks is 34.0 mm across 16 spacings, so the fringe spacing is 2.125 mm, and the wavelength is the spacing times d over L times 1000, that is 2.125 times 0.25 over 1.00 times 1000"},
  {ar:"نحو 1063 nm: نقسم الامتداد 34.0 mm على الرتبة 8 فيخرج تباعد الأهداب 4.25 mm، والطول الموجي يساوي 4.25 في 0.25 على 1.00 في 1000",en:"About 1063 nm: we divide the span of 34.0 mm by the order 8, giving a fringe spacing of 4.25 mm, and the wavelength is 4.25 times 0.25 over 1.00 times 1000"},
  {ar:"نحو 0.531 nm: تباعد الأهداب 2.125 mm، والطول الموجي يساوي 2.125 في 0.25 على 1.00 فيخرج 0.531",en:"About 0.531 nm: the fringe spacing is 2.125 mm, and the wavelength is 2.125 times 0.25 over 1.00, giving 0.531"}];
function L53(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is53(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===53&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[53]));}catch(e){return false;}}
function isConverted53(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===78||n===79||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===33||n===34||n===35||n===37||n===51||n===53||n===97||n===100||n===4||n===5||n===10;}
function curN53(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c53-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c53-opt'+(PRED53&&PRED53.i===i?" sel":"")+'" data-pred53="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L53("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L53("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c53-locknote" id="exp53LockNote"></p>';
}
function render53(){
  if(!is53()){hide53();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp53Method"),obj=mkCard("exp53Objectives"),princ=mkCard("exp53Principle"),pred=mkCard("exp53Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L53("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L53("لاحظ أجهزة المنصة: مصدر فوتونات مفردة تضغط جسمه لتبديل الطاقة، ولوحة شق مزدوج عليها مزلاج حجب يغطي الشق الثاني بضغط اللوحة، وشاشة كاشفة من الأمام تتراكم عليها النقاط فوتونًا فوتونًا وتحتها مسطرة مليمترية وعلامة قياس تسحبها بيدك ووسادتا خطوة ±0.5 mm، وقراءة مدرج تكراري للكاشف بأعداد صحيحة في خانات مليمترية، وساعة إيقاف بمقياس زمن مضغوط معلن كل ثانية حقيقية فيه تساوي 6 ثوانٍ من زمن التجربة، وشرائح مصادر ثلاثة A وB وC بأطوال موجية مختلفة ولكل مصدر فصل شقين وبعد شاشة معلنان وتشغيلاته ومواضعه وجدوله واستخراجه المحفوظة، وإكمال مصدر واحد يحقق هدف التجربة. الطول الموجي ووضوح الأهداب مخفيان حتى الاستخراج، وتعرض المنصة بصدق معلن النمط المتراكم للنموذج فأعداد الخانات متوسطات النموذج للعدد الكلي.","Note the apparatus of the bench: a single-photon source whose body you tap to switch the power; a double-slit plate with a blocker slide that covers the second slit when you tap the plate; a detector screen, front view, on which the dots accumulate photon by photon, with a millimetre ruler under it, a measuring marker you drag by hand and two step pads of 0.5 mm; a detector histogram readout of integer counts in millimetre bins; a stopwatch on a declared compressed time scale, one real second equalling 6 seconds of experiment time; and three source chips, A, B and C, at different wavelengths, each source with its stated slit separation and screen distance and its own preserved runs, positions, table and extraction, and completing one source achieves the goal of the experiment. The wavelength and the fringe visibility stay hidden until the extraction, and the bench declares honestly that it presents the model's accumulated pattern, so the bin counts are the model means for the accumulated total.")+"</li>"
    +"<li>"+L53("اختر مصدرًا بشريحته فوق المشهد ولاحظ فصل شقيه المعلن وبعد شاشته المعلن، ثم شغّل الطاقة بضغط جسم المصدر فتضيء الشاشة والمدرج. والطاقة مطفأة تكون الشاشة مظلمة وزمن التجربة متجمدًا والتسجيل مرفوضًا، وتشغيلاتك المسجلة محفوظة كما هي.","Choose a source with its chip above the scene and note its stated slit separation and screen distance, then switch the power on by tapping the body of the source, so the screen and the histogram light. With the power off the screen is dark, experiment time is frozen and recording is refused, while your recorded runs are kept as they are.")+"</li>"
    +"<li>"+L53("شغّل ساعة الإيقاف بزرها لبدء تشغيل تراكم: النقاط تظهر على الشاشة نقطة نقطة طوال 12 ثانية من زمن التجربة وتضيف الدفعة المعلنة 300 فوتون، والساعة تقف بنفسها عند اكتمال التشغيل. اقرأ أعداد الخانات الأربع من قراءة المدرج باختيار كل خانة بشريحتها: القمة المركزية وقمة الرتبة الأولى يسارًا ويمينًا وخانة الحد الأدنى الأول، ثم اضغط زر تسجيل هذا التشغيل فيُختم الصف بأعداد الخانات كما عرضها المدرج لحظتها. كرر حتى أربعة تشغيلات على الأقل ولك أن تكمل حتى ستة، وراجع صفوفك من لوحة الجدول.","Start the stopwatch with its own button to begin an accumulation run: dots appear on the screen one by one for 12 seconds of experiment time, adding the stated batch of 300 photons, and the watch stops itself when the run completes. Read the counts of the four bins on the histogram readout by selecting each bin with its chip: the central maximum, the first-order maximum on the left and on the right, and the first minimum bin, then press Record this run, so the row is stamped with the bin counts as the histogram displayed them at that moment. Repeat up to at least four runs, and you may continue to six, and review your rows from the Table panel.")+"</li>"
    +"<li>"+L53("بعد أربعة تشغيلات اختر الهدف الأيسر بشريحته، واسحب علامة القياس بيدك على مسطرة الشاشة حتى يقف خطها على مركز قمة الرتبة المعلنة يسار المركز، واضبط المركز بوسادتي خطوة العلامة ±0.5 mm أسفل المشهد أو بأسهم لوحة المفاتيح بعد ضغط مساحة العمل، واقرأ موضعها الواقف على المسطرة ثم اضغط زر تسجيل موضع هذا الهدف. كرر مع الهدف الأيمن وقمة الرتبة المقابلة يمينًا.","After four runs choose the left target with its chip, drag the measuring marker by hand on the screen ruler until its line stands on the centre of the peak of the stated order to the left of centre, refine the centre with the two marker step pads of 0.5 mm at the bottom of the scene or with the keyboard arrows after tapping the workspace, read its standing position on the ruler, then press Record this target position. Repeat with the right target and the matching order peak on the right.")+"</li>"
    +"<li>"+L53("افتح لوحة الرسم والاستخراج: رسم أعداد خانات تشغيلك الأخير مقابل موضع الخانة، وخطوات الاستخراج بأرقامك: وضوح أهدابك من أعداد التشغيل الأخير مقابل وضوح النموذج، والامتداد عبر القمتين وتباعد أهدابك وطولك الموجي مقابل المقبول الذي يُكشف هناك فقط. ثم اضغط زر الإنهاء، أو اختر مصدرًا آخر بشريحته وقسه بالطريقة نفسها. ولو ضغطت لوحة الشقين فحُجب الشق الثاني بدأ تراكم هذا المصدر من الصفر، لأن أعداد النمطين لا تختلط في جدول واحد.","Open the graph and extraction panel: the graph of the bin counts of your final run against bin position, and the extraction steps with your numbers: your fringe visibility from the counts of the final run against the model visibility, the span across the two peaks, your fringe spacing, and your wavelength against the accepted value revealed there only. Then press the finish button, or choose another source with its chip and measure it in the same way. And if you tap the slit plate and block the second slit, the accumulation of this source restarts from zero, because the counts of the two patterns never mix in one table.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L53("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L53("تفهم أن النمط يولد من التراكم وحده: كل فوتون يهبط نقطة واحدة في موضع يبدو عشوائيًا، ولا يحمل وحده أي أثر لهدبة، لكن آلاف النقاط من فوتونات أُرسلت واحدًا واحدًا ترسم أهداب التداخل كأن كل فوتون تداخل مع نفسه عبر الشقين معًا، وحجب الشق الثاني يمحو الأهداب ويترك توزيع الشق الواحد العريض.","Understand that the pattern is born of the accumulation alone: each photon lands as one dot at a seemingly random position, carrying alone no trace of a fringe, but thousands of dots from photons sent one at a time draw the interference fringes as if each photon had interfered with itself through both slits together, and blocking the second slit erases the fringes and leaves the broad single-slit distribution.")+"</li>"
    +"<li>"+L53("تقيس عمق التداخل بعددين فقط: وضوح الأهداب هو عدد خانة القمة المركزية ناقص عدد خانة الحد الأدنى الأول على مجموعهما، بأعداد تشغيلك الأخير نفسها، فكلما فرغت الخانة الدنيا اقترب الوضوح من الواحد.","Measure the depth of the interference with two counts only: the fringe visibility is the count of the central maximum bin minus the count of the first minimum bin, over their sum, with the counts of your final run themselves, so the emptier the minimum bin, the closer the visibility comes to one.")+"</li>"
    +"<li>"+L53("تستخرج الطول الموجي من امتداد بعيد عن المركز: موضعا قمتي الرتبتين المعلنتين على جانبي المركز يعطيان امتدادًا عبر عدد معلوم من التباعدات، وقسمته على ذلك العدد تعطي تباعد الأهداب بدقة أعلى من قياس تباعد واحد، ومنه الطول الموجي بعلاقة الشق المزدوج.","Extract the wavelength from a span far from the centre: the positions of the peaks of the two stated orders on either side of the centre give a span across a known number of spacings, and dividing it by that number gives the fringe spacing more precisely than measuring one spacing, and from it the wavelength by the double-slit relation.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L53("مبدأ العمل","Principle of work")+"</h2><p>"
    +L53("يوصف الفوتون الواحد بسعة احتمال تعبر الشقين معًا، واحتمال هبوطه عند نقطة على الشاشة هو مربع مجموع السعتين من الشقين، وفيه حد تداخل يجعل مواضع ممتنعة لا يهبط فيها فوتون أبدًا تقريبًا ومواضع مزدحمة، على تباعد أهداب يساوي الطول الموجي في بعد الشاشة على فصل الشقين. الرصد الواحد نقطة موضعية كاملة دائمًا، فالذي يتراكب هو سعة الاحتمال لا الفوتون نفسه، والنمط الذي تراه بعد آلاف الفوتونات هو توزيع الاحتمالات نفسه مرسومًا بالنقاط. ووضوح الأهداب يقيس عمق هذا التوزيع عند خانتيه الأهم: عدد خانة القمة المركزية ناقص عدد خانة الحد الأدنى الأول على مجموعهما. أما الطول الموجي فيُقرأ من هندسة النمط: قمّتا الرتبتين المعلنتين على جانبي المركز يفصل بينهما امتداد يساوي عدد التباعدات بين الرتبتين في تباعد الأهداب، فمن الامتداد المقاس على المسطرة يخرج التباعد، ومنه الطول الموجي بضربه في فصل الشقين المعلن وقسمته على بعد الشاشة المعلن.","A single photon is described by a probability amplitude that passes through both slits together, and the probability of its landing at a point on the screen is the square of the sum of the two amplitudes from the slits, with an interference term that makes forbidden positions where almost no photon ever lands and crowded positions, at a fringe spacing equal to the wavelength times the screen distance over the slit separation. One detection is always one whole localised dot, for what superposes is the probability amplitude, not the photon itself, and the pattern you see after thousands of photons is the probability distribution itself drawn in dots. The fringe visibility measures the depth of that distribution at its two most important bins: the count of the central maximum bin minus the count of the first minimum bin, over their sum. The wavelength is read from the geometry of the pattern: the peaks of the two stated orders on either side of the centre are separated by a span equal to the number of spacings between the orders times the fringe spacing, so from the span measured on the ruler the spacing follows, and from it the wavelength, by multiplying by the stated slit separation and dividing by the stated screen distance.")
    +'</p><div class="c53-formula" dir="ltr">Δy = λL / d · V = (Nmax − Nmin) / (Nmax + Nmin)</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred53]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred53"));};});
  syncGate();
}
function hide53(){
  ["exp53Method","exp53Objectives","exp53Principle","exp53Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted53(curN53())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c53-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is53()){
    var ok=!!PRED53;
    btn.disabled=!ok;btn.classList.toggle("c53-locked",!ok);
    var note=document.getElementById("exp53LockNote");
    if(note)note.textContent=ok
      ?L53("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L53("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted53(curN53())){btn.disabled=false;btn.classList.remove("c53-locked");}
}
function flashPred(){
  var p=document.getElementById("exp53Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c53-flash");void p.offsetWidth;p.classList.add("c53-flash");
}
function choosePred(i){
  PRED53={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred53=PRED53;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred53=PRED53;}catch(e){}
  render53();
}
function exFromBench53(b){
  try{
    if(window.ORB_LAB_53&&typeof window.ORB_LAB_53.extract==="function")return window.ORB_LAB_53.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp53Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[53]:null;}catch(e){}
  if(rep){try{rep.pred53={i:PRED53.i,correct:PRED53.correct,choiceAr:PRED53.choiceAr,choiceEn:PRED53.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred53=PRED53;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench53(s.bench);
      if(ex&&ex.ok){
        meas=L53("نتيجتك المقاسة في الجلسة دي: على مصدر "+ex.sampleName+" جاء وضوح أهدابك "+ex.vHat.toFixed(3)+" من أعداد تشغيلك الأخير، وطولك الموجي "+ex.lamHat.toFixed(0)+" nm من امتداد "+ex.span.toFixed(1)+" mm قسته بنفسك بسحب علامة القياس على مسطرة الشاشة، بنسبة خطأ "+ex.errL.toFixed(1)+"٪.",
          "Your measured outcome in this session: on source "+ex.sampleName+" your fringe visibility came out as "+ex.vHat.toFixed(3)+" from the counts of your final run, and your wavelength as "+ex.lamHat.toFixed(0)+" nm from a span of "+ex.span.toFixed(1)+" mm that you measured yourself by dragging the measuring marker on the screen ruler, a percentage error of "+ex.errL.toFixed(1)+"%.");
      }
    }
  }catch(e){}
  var verdict=PRED53.correct
    ?L53("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. الامتداد بين قمتي الرتبة -8 والرتبة +8 هو 34.0 mm، وبين الرتبتين 16 تباعدًا لا 8، فتباعد الأهداب 34.0 على 16 يساوي 2.125 mm، والطول الموجي يساوي التباعد في فصل الشقين على بعد الشاشة في 1000 أي نحو 531 nm.",
      "Verdict on your prediction: it agrees with the law of the bench. The span between the peaks of orders -8 and +8 is 34.0 mm, and between the two orders there are 16 spacings, not 8, so the fringe spacing is 34.0 over 16, which is 2.125 mm, and the wavelength is the spacing times the slit separation over the screen distance times 1000, about 531 nm.")
    :PRED53.i===1
    ?L53("والحكم على توقعك: قسمت الامتداد على الرتبة وحدها، وبين قمتي الرتبة -8 والرتبة +8 ستة عشر تباعدًا كاملًا لا ثمانية، لأن الامتداد يعبر المركز من الجانبين. بالقسمة على 8 خرج تباعد الأهداب مضاعفًا والطول الموجي نحو 1063 nm، ضعف الحقيقة. الصحيح: التباعد 34.0 على 16 يساوي 2.125 mm، والطول الموجي نحو 531 nm.",
      "Verdict on your prediction: you divided the span by the order alone, but between the peaks of orders -8 and +8 there are sixteen whole spacings, not eight, because the span crosses the centre from both sides. Dividing by 8 doubled the fringe spacing and gave a wavelength of about 1063 nm, twice the truth. The right route: the spacing is 34.0 over 16, which is 2.125 mm, and the wavelength is about 531 nm.")
    :L53("والحكم على توقعك: تباعد الأهداب صحيح، لكن الناتج 0.531 ليس بالنانومتر. العلاقة بتباعد وفصل بالمليمتر وبعد بالمتر تحتاج عامل 1000 ليخرج الطول الموجي بالنانومتر: 2.125 في 0.25 على 1.00 في 1000 يساوي نحو 531 nm، و0.531 من غير العامل أصغر من الحقيقة ألف مرة.",
      "Verdict on your prediction: the fringe spacing is right, but the result 0.531 is not in nanometres. The relation with spacing and separation in millimetres and distance in metres needs the factor 1000 for the wavelength to come out in nanometres: 2.125 times 0.25 over 1.00 times 1000 is about 531 nm, and 0.531 without the factor is a thousand times smaller than the truth.");
  var div=document.createElement("div");
  div.className="c53-result";div.id="exp53Result";
  div.innerHTML="<b>"+L53("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED53.choiceEn:PRED53.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L53("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn53=btn.onclick;
    btn.onclick=function(){
      if(is53()&&!PRED53){flashPred();return;}
      var r=prevBtn53.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED53)LAB_SESSION.pred53=PRED53;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter53=enterLab;
    enterLab=function(){
      if(is53()&&!PRED53){try{render53();}catch(e){}flashPred();return;}
      return prevEnter53.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen53=openExp;
    openExp=function(n){
      var r=prevOpen53.apply(this,arguments);
      try{if(+n===53)render53();else hide53();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang53=applyLang;
    applyLang=function(l){
      var r=prevLang53.apply(this,arguments);
      try{if(is53())render53();else hide53();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp53=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp53.apply(this,arguments);
      try{if(exp&&exp.n===53&&PRED53)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is53())render53();}catch(e){}
})();
