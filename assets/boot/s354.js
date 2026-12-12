
"use strict";
/* =====================================================================
   Exp 33 ONLY (Lab System V2, thirty-fifth conversion): prep
   contract + prediction. See the style block above for the full
   note and the recomputation of the prediction numbers.
   ===================================================================== */
(function(){
var PRED33=null;
var PRED_Q={
  ar:"معدن كاثود دالة شغله 2.1 eV، وسلّطنا عليه ضوءًا تردده 6.0 ×10¹⁴ هرتز. عند أي جهد إعاقة يصل التيار الضوئي إلى الصفر بالضبط؟",
  en:"A cathode metal has a work function of 2.1 eV, and light of frequency 6.0 x10^14 Hz shines on it. At what retarding voltage does the photocurrent just reach zero?"};
var PRED_OPTS=[
  {ar:"نحو 0.38 V: طاقة الفوتون 2.481 eV يدفع منها 2.1 eV دالة شغل ويبقى 0.381 eV طاقة حركة قصوى",en:"About 0.38 V: the photon energy is 2.481 eV, of which 2.1 eV pays the work function and 0.381 eV remains as maximum kinetic energy"},
  {ar:"نحو 2.48 V: جهد الإيقاف يساوي طاقة الفوتون كاملة",en:"About 2.48 V: the stopping voltage equals the whole photon energy"},
  {ar:"لا انبعاث أصلًا حتى نرفع شدة الضوء، فالتيار صفر عند أي جهد",en:"No emission at all until the intensity of the light is raised, so the current is zero at every voltage"}];
function L33(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function is33(){try{return !!(typeof curExp!=="undefined"&&curExp&&curExp.n===33&&!(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[33]));}catch(e){return false;}}
function isConverted33(n){return n===11||n===12||n===16||n===17||n===18||n===19||n===26||n===27||n===50||n===61||n===76||n===77||n===78||n===79||n===21||n===22||n===23||n===65||n===66||n===70||n===31||n===32||n===40||n===45||n===46||n===47||n===48||n===62||n===83||n===84||n===85||n===86||n===87||n===88||n===33||n===97||n===100||n===4||n===5||n===10;}
function curN33(){try{return (typeof curExp!=="undefined"&&curExp)?curExp.n:null;}catch(e){return null;}}
function mkCard(id){var el=document.getElementById(id);if(el)return el;el=document.createElement("div");el.id=id;el.className="card c33-card";return el;}
function predHTML(){
  var opts=PRED_OPTS.map(function(o,i){return '<button type="button" class="c33-opt'+(PRED33&&PRED33.i===i?" sel":"")+'" data-pred33="'+i+'">'+(LANG==="en"?o.en:o.ar)+"</button>";}).join("");
  return "<h2>"+L33("توقعك قبل الدخول","Your prediction before entering")+"</h2>"
    +"<p>"+(LANG==="en"?PRED_Q.en:PRED_Q.ar)+"</p>"+opts
    +'<p class="small" style="margin-top:10px">'+L33("اختيارك بيتحفظ مع جلستك، وبيظهر جنب نتيجتك المقاسة في شاشة النتيجة، ومش بيأثر على درجتك بأي شكل.","Your choice is stored with your session and shown next to your measured result on the result screen. It never affects your score in any way.")+"</p>"
    +'<p class="small c33-locknote" id="exp33LockNote"></p>';
}
function render33(){
  if(!is33()){hide33();return;}
  var prep=document.getElementById("expPrep");if(!prep)return;
  var goal=prep.querySelector(".prep-goal"),theory=document.getElementById("theoryPanel"),cta=prep.querySelector(".prep-cta");
  var method=mkCard("exp33Method"),obj=mkCard("exp33Objectives"),princ=mkCard("exp33Principle"),pred=mkCard("exp33Predict");
  [method,obj,princ,pred].forEach(function(el){el.style.display="";});
  method.innerHTML="<h2>"+L33("الطريقة","Method")+"</h2><ol>"
    +"<li>"+L33("لاحظ أجهزة المنصة: صينية عليها ثلاثة معادن كاثود موسومة A وB وC دالة شغل كل منها من المجموعة المعلنة 1.9 و2.1 و2.3 eV ومخفية حتى استخراجها، ولوحة سبعة مصادر ضوء تردداتها معلومة من 4.2 إلى 7.8 ×10¹⁴ هرتز على عجلة مرشحات دوارة، وخلية ضوئية، ومصباح تضغط جسمه للطاقة، ومصدر جهد إعاقة بمقبض خشن على شبكة 0.01 V ومقبض فيرنيه بنقرات 0.001 V، وفولتميتر تناظري مداه 3 V أو 15 V، ولوحة تيار ضوئي رقمية بأصغر تدريج 0.01 µA.","Note the apparatus of the bench: a tray with three cathode metals labelled A, B and C, the work function of each from the stated set 1.9, 2.1 and 2.3 eV and hidden until its extraction; a panel of seven light sources of stated frequency from 4.2 to 7.8 x10^14 Hz on a rotating filter wheel; a photocell; a lamp whose body you tap for power; a retarding supply with a coarse knob on a 0.01 V grid and a vernier knob in clicks of 0.001 V; an analog voltmeter of range 3 V or 15 V; and a digital photocurrent panel with a least count of 0.01 microamperes.")+"</li>"
    +"<li>"+L33("ركّب معدنًا بضغطه على الصينية، وشغّل الطاقة بضغط جسم المصباح، ثم اختر مصدرًا من لوحة المصادر أو من عجلة المرشحات وانتظر حتى تستقر العجلة في الشعاع، فأثناء دورانها الشعاع محجوب والتسجيل مرفوض. عند جهد إعاقة صفر تعرض لوحة التيار التيار الكامل إن كان المصدر باعثًا لهذا المعدن، أو صفرًا إن كان تردده تحت عتبته.","Fit a metal by tapping it on the tray, switch the power on by tapping the lamp body, then choose a source from the sources panel or from the filter wheel and wait until the wheel settles into the beam, for while it turns the beam is blocked and recording is refused. At zero retarding voltage the current panel shows the full current if the source emits for this metal, or zero if its frequency is below its threshold.")+"</li>"
    +"<li>"+L33("إن كان التيار صفرًا حتى عند جهد إعاقة صفر فالمصدر تحت عتبة هذا المعدن: اضغط زر التسجيل فيُسجَّل «لا انبعاث» بصدق لهذا المصدر. وإن كان باعثًا فارفع جهد الإعاقة ببطء بالمقبض الخشن وأنت تقرأ الفولتميتر حتى تقترب لوحة التيار من الصفر، ثم أكمل بالفيرنيه نقرة نقرة حتى تقرأ 0.00 بالضبط، وارجع بالفيرنيه نقرة نقرة ما دامت عند 0.00: آخر إعداد ما زال يقرأ صفرًا هو جهد إيقافك، واضغط زر التسجيل فيُلتقط الإعداد الواقف نفسه.","If the current is zero even at zero retarding voltage, the source is below the threshold of this metal: press the record button and an honest no emission is recorded for this source. If it emits, raise the retarding voltage slowly with the coarse knob while reading the voltmeter until the current panel nears zero, then finish with the vernier one click at a time until it reads exactly 0.00, and click the vernier back while it stays at 0.00: the last setting still reading zero is your stopping voltage, and press the record button so the standing setting itself is captured.")+"</li>"
    +"<li>"+L33("كرر مع المصادر السبعة كلها: جهد إيقاف لكل مصدر باعث و«لا انبعاث» صادقة لكل مصدر تحت العتبة، حتى تسجّل أربعة مصادر باعثة على الأقل لهذا المعدن. صفوف كل معدن محفوظة كما تركتها عند التبديل بين المعادن، وإكمال أي معدن واحد يكفي، وصفوف «لا انبعاث» لا تدخل خط الاستخراج لكنها تثبت أن التردد تحت العتبة. راجع جدولك من لوحة الجدول واحذف أي صف خاطئ من زره.","Repeat for all seven sources: a stopping voltage for each emitting source and an honest no emission for each source below threshold, until you have recorded at least four emitting sources for this metal. The rows of every metal are preserved exactly as you left them when you switch metals, completing any one metal is enough, and the no emission rows do not enter the extraction line but prove the frequency is below threshold. Review your table from the Table panel and delete any wrong row from its button.")+"</li>"
    +"<li>"+L33("افتح لوحة الرسم والاستخراج: رسم جهد إيقافك مقابل التردد وخط أفضل مطابقة وخطوات الاستخراج بأرقامك، فثابت بلانك هو ميل الخط مضروبًا في شحنة الإلكترون، وتردد العتبة هو مقطع الخط مع محور التردد، ودالة الشغل منهما، وتُقارن بالقيم المقبولة التي تُكشف هناك فقط. ثم اضغط زر الإنهاء والمعدن المكتمل الذي تريد اعتماد نتيجته مركّب.","Open the graph and extraction panel: the graph of your stopping voltage against frequency, its best fit line and the extraction steps with your numbers, for Planck's constant is the slope of the line times the electron charge, the threshold frequency is the intercept of the line on the frequency axis, and the work function comes from the two, compared with the accepted values revealed there only. Then press the finish button with the completed metal whose result you want to adopt fitted.")+"</li>"
    +"</ol>";
  obj.innerHTML="<h2>"+L33("هتتعلم ايه","What you will learn")+"</h2><ul>"
    +"<li>"+L33("تطبق معادلة أينشتاين بصدق: الفوتون الواحد يدفع دالة الشغل كاملة لتحرير إلكترون واحد والفائض وحده يصير طاقة حركة قصوى، فلا انبعاث تحت تردد العتبة مهما اشتد الضوء لأن الشدة تزيد عدد الفوتونات لا طاقة الفوتون الواحد.","Apply Einstein's equation honestly: one photon pays the whole work function to free one electron and only the surplus becomes maximum kinetic energy, so there is no emission below the threshold frequency however bright the light, because intensity raises the number of photons, not the energy of one photon.")+"</li>"
    +"<li>"+L33("تقيس جهد الإيقاف بطريقة الصفر: ترفع جهد الإعاقة بالمقبض الخشن ثم الفيرنيه حتى يصفر التيار الضوئي بالضبط، وتقرأ الجهد على الفولتميتر بمداه المناسب، وتسجّل «لا انبعاث» بصدق للمصادر تحت العتبة بدل اختراع قراءة.","Measure the stopping voltage by the null method: raise the retarding voltage with the coarse knob then the vernier until the photocurrent is exactly zero, read the voltage on the voltmeter at its suitable range, and record an honest no emission for the sources below threshold instead of inventing a reading.")+"</li>"
    +"<li>"+L33("تستخرج ثابتًا من رسم لا من قراءة واحدة: ميل خط جهد الإيقاف مقابل التردد في شحنة الإلكترون هو ثابت بلانك، ومقطع الخط مع محور التردد هو تردد العتبة ومنه دالة الشغل، وتعدد المصادر يوزع خطأ كل قراءة على الخط كله.","Extract a constant from a graph, not from one reading: the slope of the stopping voltage against frequency line times the electron charge is Planck's constant, the intercept of the line on the frequency axis is the threshold frequency and from it the work function, and multiplying the sources spreads the error of each reading over the whole line.")+"</li>"
    +"</ul>";
  princ.innerHTML="<h2>"+L33("مبدأ العمل","Principle of work")+"</h2><p>"
    +L33("فسّر أينشتاين التأثير الكهروضوئي بأن الضوء نفسه حزم طاقة، فوتونات، طاقة الواحد منها hf، وفي التصادم الواحد يمتص إلكترون واحد فوتونًا واحدًا فيدفع دالة شغل المعدن φ ثمنًا للتحرر من السطح، وما زاد من طاقة الفوتون يخرج به طاقة حركة قصوى. وجهد إعاقة يوقف أسرع الإلكترونات بالضبط يقيس هذه الطاقة القصوى مباشرة لأن شحنة الإلكترون في جهد الإيقاف تساويها، فإذا قست جهد الإيقاف عند ترددات معلومة متعددة ورسمته مقابل التردد استقام على خط ميله h على e ومقطعه مع محور التردد هو تردد العتبة الذي تحته لا انبعاث أصلًا. ولهذا لا تصنع الشدة انبعاثًا تحت العتبة مهما علت: الشدة عدد الفوتونات، وطاقة الفوتون الواحد أسيرة تردده.",
    "Einstein explained the photoelectric effect by proposing that light itself is packets of energy, photons, the energy of one being hf, and in a single collision one electron absorbs one photon and pays the work function phi of the metal as the price of escaping the surface, and whatever remains of the photon energy it carries out as maximum kinetic energy. A retarding voltage that just stops the fastest electrons measures that maximum energy directly, because the electron charge times the stopping voltage equals it, so if you measure the stopping voltage at several stated frequencies and plot it against frequency it straightens onto a line of slope h over e whose intercept on the frequency axis is the threshold frequency, below which there is no emission at all. That is why intensity, however high, makes no emission below threshold: intensity is the number of photons, and the energy of one photon is a prisoner of its frequency.")
    +'</p><div class="c33-formula" dir="ltr">e·Vs = h·f − φ · Vs = (h/e)·f − φ/e · φ = h·f0</div>';
  pred.innerHTML=predHTML();
  if(goal&&goal.nextSibling!==method)prep.insertBefore(method,goal.nextSibling);
  if(method.nextSibling!==obj)prep.insertBefore(obj,method.nextSibling);
  if(theory){if(obj.nextSibling!==theory)prep.insertBefore(theory,obj.nextSibling);if(theory.nextSibling!==princ)prep.insertBefore(princ,theory.nextSibling);}
  if(princ.nextSibling!==pred)prep.insertBefore(pred,princ.nextSibling);
  if(cta&&pred.nextSibling!==cta)prep.insertBefore(cta,pred.nextSibling);
  pred.querySelectorAll("[data-pred33]").forEach(function(b){b.onclick=function(){choosePred(+b.getAttribute("data-pred33"));};});
  syncGate();
}
function hide33(){
  ["exp33Method","exp33Objectives","exp33Principle","exp33Predict"].forEach(function(id){var el=document.getElementById(id);if(el)el.style.display="none";});
  if(!isConverted33(curN33())){var btn=document.getElementById("enterLabBtn");if(btn){btn.disabled=false;btn.classList.remove("c33-locked");}}
}
function syncGate(){
  var btn=document.getElementById("enterLabBtn");if(!btn)return;
  if(is33()){
    var ok=!!PRED33;
    btn.disabled=!ok;btn.classList.toggle("c33-locked",!ok);
    var note=document.getElementById("exp33LockNote");
    if(note)note.textContent=ok
      ?L33("اتحفظ توقعك، وزر دخول المعمل بقى مفتوح. تقدر تغيّر اختيارك قبل الدخول لو حبيت.","Your prediction is saved, and the enter lab button is now open. You can still change your choice before entering.")
      :L33("زر دخول المعمل مقفول لحد ما تختار توقعًا واحدًا من الاختيارات اللي فوق، بضغطة واحدة.","The enter lab button stays locked until you choose one prediction from the options above, in a single tap.");
  }else if(!isConverted33(curN33())){btn.disabled=false;btn.classList.remove("c33-locked");}
}
function flashPred(){
  var p=document.getElementById("exp33Predict");if(!p)return;
  p.scrollIntoView({behavior:"smooth",block:"center"});
  p.classList.remove("c33-flash");void p.offsetWidth;p.classList.add("c33-flash");
}
function choosePred(i){
  PRED33={i:i,correct:i===0,choiceAr:PRED_OPTS[i].ar,choiceEn:PRED_OPTS[i].en,ts:Date.now()};
  try{window.__pred33=PRED33;}catch(e){}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred33=PRED33;}catch(e){}
  render33();
}
function exFromBench33(b){
  try{
    if(window.ORB_LAB_33&&typeof window.ORB_LAB_33.extract==="function")return window.ORB_LAB_33.extract(b);
  }catch(e){}
  return {ok:false};
}
function showPredResult(exp){
  var fb=document.getElementById("expFeedback");if(!fb||document.getElementById("exp33Result"))return;
  var rep=null;try{rep=(typeof S!=="undefined"&&S.reports)?S.reports[33]:null;}catch(e){}
  if(rep){try{rep.pred33={i:PRED33.i,correct:PRED33.correct,choiceAr:PRED33.choiceAr,choiceEn:PRED33.choiceEn};}catch(e){}}
  try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION)LAB_SESSION.pred33=PRED33;}catch(e){}
  var meas="";
  try{
    var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    if(s&&s.bench){
      var ex=exFromBench33(s.bench);
      if(ex&&ex.ok){
        meas=L33("نتيجتك المقاسة في الجلسة دي: ثابت بلانك الذي استخرجته من ميل خط جهد إيقافك مقابل التردد جاء "+ex.hHat.toFixed(3)+" ×10⁻³⁴ J·s، ودالة شغل المعدن المركّب من تردد عتبتك "+ex.f0Hat.toFixed(2)+" ×10¹⁴ هرتز جاءت "+ex.phiHat.toFixed(2)+" eV، وكل نقطة في خطك جهد إيقاف أوجدته بنفسك حتى صفر التيار الضوئي.",
          "Your measured outcome in this session: your Planck constant, extracted from the slope of your stopping voltage against frequency line, came out as "+ex.hHat.toFixed(3)+" x10^-34 J s, and the work function of the fitted metal, from your threshold frequency of "+ex.f0Hat.toFixed(2)+" x10^14 Hz, came out as "+ex.phiHat.toFixed(2)+" eV, every point of your line a stopping voltage you found yourself by bringing the photocurrent to zero.");
      }
    }
  }catch(e){}
  var verdict=PRED33.correct
    ?L33("والحكم على توقعك: اتفق مع قانون المنصة فعلًا. طاقة الفوتون عند 6.0 ×10¹⁴ هرتز تساوي 0.4135668 في 6.0 أي 2.481 eV، يدفع منها الإلكترون دالة الشغل 2.1 eV ويخرج بطاقة حركة قصوى 0.381 eV، فجهد إعاقة نحو 0.382 V على شبكة الفيرنيه يوقف أسرع الإلكترونات ويصفر التيار. الفائض وحده هو جهد الإيقاف، لا طاقة الفوتون كلها.",
      "Verdict on your prediction: it agrees with the law of the bench. The photon energy at 6.0 x10^14 Hz is 0.4135668 times 6.0, that is 2.481 eV, of which the electron pays the work function of 2.1 eV and escapes with a maximum kinetic energy of 0.381 eV, so a retarding voltage of about 0.382 V on the vernier grid stops the fastest electrons and the current reaches zero. Only the surplus is the stopping voltage, not the whole photon energy.")
    :PRED33.i===1
    ?L33("والحكم على توقعك: 2.48 V هي طاقة الفوتون نفسها، لا جهد الإيقاف. الإلكترون يدفع دالة الشغل 2.1 eV كاملة ثمنًا للتحرر من السطح، فلا يبقى له إلا 2.481 ناقص 2.1 أي 0.381 eV طاقة حركة قصوى، وجهد إعاقة نحو 0.382 V يكفي لإيقافه ويصفر التيار قبله بكثير من 2.48 V. نسيان طرح دالة الشغل هو الخطأ الكلاسيكي في هذه التجربة.",
      "Verdict on your prediction: 2.48 V is the photon energy itself, not the stopping voltage. The electron pays the whole work function of 2.1 eV as the price of escaping the surface, so only 2.481 minus 2.1, that is 0.381 eV, remains as maximum kinetic energy, and a retarding voltage of about 0.382 V is enough to stop it, the current reaching zero far before 2.48 V. Forgetting to subtract the work function is the classic mistake of this experiment.")
    :L33("والحكم على توقعك: الانبعاث يحدث فعلًا عند هذا التردد. تردد عتبة هذا المعدن يساوي 2.1 على 0.4135668 أي نحو 5.08 ×10¹⁴ هرتز، والمصدر عند 6.0 فوق العتبة، فطاقة الفوتون 2.481 eV تتجاوز دالة الشغل ويخرج الإلكترون بطاقة قصوى 0.381 eV يوقفها جهد إعاقة نحو 0.382 V. الشدة تزيد عدد الإلكترونات المنبعثة في الثانية، ولا ترفع طاقة الإلكترون الواحد ولا تصنع انبعاثًا تحت العتبة.",
      "Verdict on your prediction: emission does happen at this frequency. The threshold frequency of this metal is 2.1 over 0.4135668, about 5.08 x10^14 Hz, and the source at 6.0 is above threshold, so the photon energy of 2.481 eV exceeds the work function and the electron escapes with a maximum energy of 0.381 eV, stopped by a retarding voltage of about 0.382 V. Intensity raises the number of electrons emitted per second; it does not raise the energy of one electron and makes no emission below threshold.");
  var div=document.createElement("div");
  div.className="c33-result";div.id="exp33Result";
  div.innerHTML="<b>"+L33("توقعك قبل دخول المعمل: ","Your prediction before entering the lab: ")+"</b>"
    +(LANG==="en"?PRED33.choiceEn:PRED33.choiceAr)+"<br>"
    +(meas?meas+"<br>":"")+verdict+"<br>"
    +'<span class="small">'+L33("التوقع للتأمل والمقارنة بس، ولا يدخل في درجتك بأي شكل.","The prediction is for reflection and comparison only, and plays no part in your score in any way.")+"</span>";
  fb.appendChild(div);
}
try{
  var btn=document.getElementById("enterLabBtn");
  if(btn&&btn.onclick){
    var prevBtn33=btn.onclick;
    btn.onclick=function(){
      if(is33()&&!PRED33){flashPred();return;}
      var r=prevBtn33.apply(this,arguments);
      try{setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&PRED33)LAB_SESSION.pred33=PRED33;}catch(e){}},60);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof enterLab==="function"){
    var prevEnter33=enterLab;
    enterLab=function(){
      if(is33()&&!PRED33){try{render33();}catch(e){}flashPred();return;}
      return prevEnter33.apply(this,arguments);
    };
  }
}catch(e){}
try{
  if(typeof openExp==="function"){
    var prevOpen33=openExp;
    openExp=function(n){
      var r=prevOpen33.apply(this,arguments);
      try{if(+n===33)render33();else hide33();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLang33=applyLang;
    applyLang=function(l){
      var r=prevLang33.apply(this,arguments);
      try{if(is33())render33();else hide33();}catch(e){}
      return r;
    };
  }
}catch(e){}
try{
  if(typeof completeExp==="function"){
    var prevComp33=completeExp;
    completeExp=function(exp,score,explain){
      var r=prevComp33.apply(this,arguments);
      try{if(exp&&exp.n===33&&PRED33)showPredResult(exp);}catch(e){}
      return r;
    };
  }
}catch(e){}
try{if(is33())render33();}catch(e){}
})();
