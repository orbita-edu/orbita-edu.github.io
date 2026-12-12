
"use strict";
/* =====================================================================
   Exp 35 ONLY (Lab System V2, thirty-seventh conversion): Orbi
   guidance strip inside the fullscreen workspace. Additive and
   confined to experiment 35, like the other fs35 blocks: the
   workspace Orbi entry opens a step-by-step guidance strip that
   reads the live bench state (through the module's calc,
   extract and gateKey views) and always lands on the step the
   learner is actually on: switching the bench on, switching the
   oven heater on, clearing a voltmeter overload, sweeping the
   accelerating voltage and recording points until the sample
   holds two marked peaks, the extraction, and finishing. It
   also remembers the last refused record press: the gate name
   of the last press the bench refused (predicted from the bench
   state at the press itself, by the module's own gate mirror,
   and confirmed by the recorded state not changing). Nothing
   here writes to the bench: opening, navigating and closing the
   strip only read state, so the bench snapshot is untouched by
   the strip (the only writes are the guidance usage events
   appended to session.guideLog, beside the bench state, never
   inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its sample peak currents and its instrument grids openly, so
   the strip may repeat those and the learner's own recorded
   points and computed extraction; it never states the hidden
   contact voltage, the accepted excitation energy, or where
   the next current peak or dip will fall. The free-ask button
   opens the existing Orbi panel (the same shared conversation,
   whose bench-context answers read this same bench through the
   platform's live harvest), and guidance usage is logged on the
   session like other lab events. Only experiment 35 is
   affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej35=null,rejSeq35=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess35(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===35&&s.bench&&s.bench.samples)?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess35();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf35(b){
  try{
    if(window.ORB_LAB_35&&typeof window.ORB_LAB_35.extract==="function")return window.ORB_LAB_35.extract(b);
  }catch(e){}
  return {ok:false};
}
function calcOf35(b){
  try{
    if(window.ORB_LAB_35&&typeof window.ORB_LAB_35.calc==="function")return window.ORB_LAB_35.calc(b);
  }catch(e){}
  return null;
}
function gateOf35(s){
  try{
    if(window.ORB_LAB_35&&typeof window.ORB_LAB_35.gateKey==="function")return window.ORB_LAB_35.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig35(s){
  try{var b=s.bench,m=b.samples[b.ix||0];return JSON.stringify({ix:b.ix,p:b.power,h:b.heat,rows:m.rows});}catch(e){return "";}
}
function snap35(){
  var s=sess35();if(!s)return null;
  var c=calcOf35(s.bench);if(!c)return null;
  var ex=exOf35(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,rows:c.rows,peaks:c.peaks,ok:!!c.ok};
}
function gateName35(k){
  if(k==="powerOff")return G("بوابة الطاقة أولًا (التسجيل مرفوض والمنصة مطفأة: لا تيار على عدّاد المجمّع ولا قراءة على الفولتميتر، فلا نقطة تُسجَّل حتى تشغّل الطاقة من مفتاح مصدر التسريع المتأرجح)","the power first gate (recording is refused while the bench is off: no current on the collector meter and no reading on the voltmeter, so no point is recorded until you switch the power on at the rocker of the accelerating supply)");
  if(k==="heaterOff")return G("بوابة سخّان الفرن (التسجيل مرفوض والسخّان مطفأ: بخار الزئبق رقيق جدًا فانهار منحنى التيار إلى بضعة بالمئة، ولا قمة تُحدَّد على منحنى منهار حتى تشغّل السخّان بضغط جسم الفرن)","the oven heater gate (recording is refused while the heater is off: the mercury vapour is far too thin, so the current curve has collapsed to a few percent, and no peak can be located on a collapsed curve until you switch the heater on by tapping the oven body)");
  if(k==="overload")return G("بوابة مدى الفولتميتر (التسجيل مرفوض وجهد التسريع فوق المدى المختار والإبرة مثبتة عند نهاية التدريج: الإبرة المثبتة ليست قراءة، فبدّل إلى مدى أكبر بضغط جسم الفولتميتر أولًا)","the voltmeter range gate (recording is refused while the accelerating voltage is above the selected range and the needle is pinned at full scale: a pinned needle is not a reading, so switch to a higher range by tapping the voltmeter body first)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy35(k){
  if(k==="powerOff")return G("العلاج إجرائي: اضغط مفتاح مصدر التسريع المتأرجح في المشهد لتشغيل الطاقة، وتأكد أن سخّان الفرن يعمل، ثم اضبط الجهد وسجّل النقطة.","The remedy is procedural: tap the rocker of the accelerating supply in the scene to switch the power on, make sure the oven heater is on, then set the voltage and record the point.");
  if(k==="heaterOff")return G("العلاج إجرائي: اضغط جسم الفرن في المشهد لتشغيل السخّان حتى يثخن بخار الزئبق ويعود منحنى التيار بكامل ارتفاعه، ثم سجّل.","The remedy is procedural: tap the oven body in the scene to switch the heater on until the mercury vapour thickens and the current curve returns at its full height, then record.");
  if(k==="overload")return G("العلاج إجرائي: اضغط جسم الفولتميتر لتبديل مداه إلى 15 V حتى تقع الإبرة داخل التدريج وتقرأ الجهد الحقيقي، ثم سجّل.","The remedy is procedural: tap the voltmeter body to switch its range to 15 V until the needle is on scale and reads the true voltage, then record.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم سجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then record afresh.");
}
function steps35(sn){
  var steps=[];
  var c=sn.c;
  steps.push({id:"overview",txt:G(
    "هذه منصة فرانك هيرتز: صينية ثلاث عينات أنابيب زئبق A وB وC بتيارات ذروة معلنة 9 و11 و13 µA، وفرن فيه الأنبوبة بكاثود وشبكة تسريع ومجمّع وسخّان، ومصدر تسريع بمقبض على شبكة 0.1 V ومفتاح طاقة، وفولتميتر بمدى قابل للتبديل وعدّاد تيار مجمّع رقمي. تمسح جهد التسريع بيدك من صفر إلى 15 V وتسجّل تيار المجمّع عند 14 نقطة على الأقل تشمل قمّتين وهبوطًا حقيقيًا بينهما، والاستخراج متوسط تباعد القمم المعلّمة من نقاطك، وهو طاقة إثارة الزئبق بالإلكترون فولت.",
    "This is the Franck-Hertz bench: a tray of three mercury tube samples A, B and C at stated peak currents of 9, 11 and 13 µA; an oven holding the tube with a cathode, an accelerating grid, a collector and a heater; an accelerating supply with a knob on a 0.1 V grid and a power rocker; a voltmeter with a switchable range and a digital collector current meter. You sweep the accelerating voltage by hand from zero to 15 V and record the collector current at at least 14 points spanning two peaks with a real dip between them, and the extraction is the mean spacing of the peaks marked from your points, which is the excitation energy of mercury in electron volts.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من نقاطك كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your points, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: استخراج عينة "+c.sample+" محسوب من "+sn.rows+" نقطة سجلتها بنفسك وقممها المعلّمة "+sn.peaks+"، ولوحة الرسم والاستخراج تعرض رسم تيارك مقابل جهد التسريع والقمم معلّمة من بياناتك وخطوات الاستخراج بأرقامك: مواضع القمم ومتوسط تباعدها وطاقة الإثارة. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها والعينة المكتملة مركّبة.",
      "The finishing step: the extraction of sample "+c.sample+" is computed from "+sn.rows+" points you recorded yourself with "+sn.peaks+" marked peaks, and the graph and extraction panel shows the graph of your current against accelerating voltage, the peaks marked from your data and the extraction steps with your numbers: the peak positions, their mean spacing and the excitation energy. Open the Graph and extraction panel, read your result, then press the finish button in it with the completed sample fitted.")});
  }else if(!c.power){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل المنصة: الطاقة مطفأة والعينة المركّبة "+c.sample+" بتيار ذروة "+c.I0+" µA، فلا تيار ولا قياس ولا تسجيل. اضغط مفتاح مصدر التسريع المتأرجح في المشهد لتشغيل الطاقة، وتأكد أن سخّان الفرن يعمل واضغط جسم الفرن لتبديله إن كان مطفأ، حتى يثخن البخار ويحيا المنحنى.",
      "The switching the bench on step: the power is off and the fitted sample is "+c.sample+" with a peak current of "+c.I0+" µA, so there is no current, no measurement and no recording. Tap the rocker of the accelerating supply in the scene to switch the power on, and make sure the oven heater is on, tapping the oven body to switch it if it is off, until the vapour thickens and the curve comes alive.")});
  }else if(!c.heat){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل سخّان الفرن: الطاقة تعمل لكن السخّان مطفأ، فبخار الزئبق رقيق جدًا وانهار منحنى التيار إلى بضعة بالمئة والتسجيل مرفوض. اضغط جسم الفرن في المشهد لتشغيل السخّان حتى يثخن البخار ويعود المنحنى بكامل ارتفاعه.",
      "The switching the oven heater on step: the power is on but the heater is off, so the mercury vapour is far too thin, the current curve has collapsed to a few percent, and recording is refused. Tap the oven body in the scene to switch the heater on until the vapour thickens and the curve returns at its full height.")});
  }else if(c.overload){
    steps.push({id:"stage",txt:G(
      "خطوة مدى الفولتميتر: جهد التسريع "+c.Vset.toFixed(1)+" V فوق مدى الفولتميتر المختار "+c.range+" V والإبرة مثبتة عند نهاية التدريج، والإبرة المثبتة ليست قراءة والتسجيل مرفوض. اضغط جسم الفولتميتر لتبديل مداه إلى 15 V حتى تقع الإبرة داخل التدريج.",
      "The voltmeter range step: the accelerating voltage "+c.Vset.toFixed(1)+" V is above the selected voltmeter range "+c.range+" V and the needle is pinned at full scale, and a pinned needle is not a reading and recording is refused. Tap the voltmeter body to switch its range to 15 V until the needle is on scale.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة مسح الجهد وتسجيل النقطة: المنحنى حي عند جهد تسريع "+c.Vset.toFixed(1)+" V وتيار مجمّع واقف "+c.current.toFixed(2)+" µA. اضبط الجهد بسحب مقبض مصدر التسريع بحركة دائرية على شبكته من 0.1 V واقرأه على الفولتميتر، ثم اضغط زر التسجيل فيُلتقط الجهد المضبوط وتيار العدّاد الواقف نفسهما. امسح بخطوات 0.5 V حتى 15 V، وحين يقترب التيار من قمة ثم يهبط عُد حول القمة والهبوط وأضف نقاطًا بخطوات 0.1 V حتى تُعلَّم قمّتان بهبوط حقيقي بينهما.",
      "The sweeping the voltage and recording the point step: the curve is live at an accelerating voltage of "+c.Vset.toFixed(1)+" V and a standing collector current of "+c.current.toFixed(2)+" µA. Set the voltage by dragging the knob of the accelerating supply in a circle on its 0.1 V grid and read it on the voltmeter, then press the record button so the set voltage and the standing meter current themselves are captured. Sweep in 0.5 V steps to 15 V, and when the current nears a peak and then dips, go back around the peak and the dip and add points at 0.1 V steps until two peaks are marked with a real dip between them.")});
  }
  if(lastRej35){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName35(lastRej35.gate)+". "+gateRemedy35(lastRej35.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName35(lastRej35.gate)+". "+gateRemedy35(lastRej35.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك على عينة "+c.sample+": سجلت "+sn.rows+" نقطة وقممها المعلّمة "+sn.peaks+"، والاستخراج يحتاج 14 نقطة على الأقل وقمّتين معلّمتين بهبوط حقيقي بينهما لهذه العينة، واستخراجك "+(sn.ok?"محسوب من نقاطك":"لم يفتح بعد")+"، والعينات المكتملة "+c.completed+" من 3. نقاط كل عينة محفوظة عند التبديل، وإكمال أي عينة واحدة يكفي.",
    "Your progress on sample "+c.sample+": you have recorded "+sn.rows+" points with "+sn.peaks+" marked peaks, and the extraction needs at least 14 points and two marked peaks with a real dip between them for this sample, and your extraction is "+(sn.ok?"computed from your points":"not open yet")+", and the completed samples are "+c.completed+" of 3. The points of every sample are preserved when you switch, and completing any one sample is enough.")});
  if(sn.rows){
    steps.push({id:"table",txt:G(
      "عندك "+sn.rows+" نقطة مسجلة لعينة "+c.sample+": افتح لوحة «الجدول» من شريط الأدوات وراجع كل نقطة: جهد التسريع المضبوط وتيار المجمّع كما التقطهما زر التسجيل. كل نقطة مسجلة تدخل الرسم وتعليم القمم، فلا نقاط مستبعدة، لأن البوابات ترفض التسجيل الخاطئ قبل وقوعه. واحذف أي نقطة خاطئة من زرها ثم قِس من جديد.",
      "You have "+sn.rows+" recorded points for sample "+c.sample+": open the Table panel from the tools rail and review every point: the set accelerating voltage and the collector current, as the record button captured them. Every recorded point enters the graph and the peak marking, so there are no excluded points, because the gates refuse a wrong recording before it lands. Delete any wrong point from its button and measure afresh.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع نقاط العينة المركّبة: كل نقطة فيها جهد التسريع المضبوط وتيار المجمّع الواقف. لا يوجد ما تكتبه بيدك: الجهد المضبوط وتيار العدّاد لحظة التسجيل هما القياس نفسه.",
      "The Table panel in the tools rail gathers the points of the fitted sample: every point carries the set accelerating voltage and the standing collector current. There is nothing to type: the set voltage and the meter current at the instant of recording are the measurement itself.")});
  }
  steps.push({id:"verdict",txt:sn.ok?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: رسم تيارك مقابل جهد التسريع والقمم معلّمة من بياناتك، ومواضع القمم ومتوسط تباعدها وطاقة إثارتك، ومقارنتها بالقيمة المقبولة التي لم تظهر إلا هنا، بعد أن قستها بنفسك.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your numbers: the graph of your current against accelerating voltage with the peaks marked from your data, the peak positions, their mean spacing and your excitation energy, compared with the accepted value, which appeared only here, after you measured it yourself.")
    :G(
    "لوحة الرسم والاستخراج ترسم تيارك مقابل جهد التسريع وتعلّم قممه من نقاطك وتحسب متوسط تباعدها متى جمعت 14 نقطة على الأقل وقمّتين معلّمتين بهبوط حقيقي بينهما لهذه العينة، لكنها مقفلة قبل ذلك وتسمّي ما ينقصك، لأن قمة واحدة لا تصنع تباعدًا.",
    "The graph and extraction panel plots your current against accelerating voltage, marks its peaks from your points and computes their mean spacing once you have gathered at least 14 points and two marked peaks with a real dip between them for this sample, but it is locked before that and names what you are missing, because one peak does not make a spacing.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها والعينة المكتملة مركّبة، فرسمك واستخراجك ودرجتك تُحفَظ من نقاطك أنت.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it with the completed sample fitted, for your graph, your extraction and your score are saved from your own points.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين يكتمل استخراج العينة المركّبة بأربع عشرة نقطة على الأقل وقمّتين معلّمتين، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when the extraction of the fitted sample is complete with at least fourteen points and two marked peaks, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId35(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej35)return "reject";
  return "stage";
}
function sig35(sn){
  return [sn.c.ix,sn.c.power?1:0,sn.c.heat?1:0,sn.c.Vset,sn.c.range,
    sn.c.overload?1:0,sn.rows,sn.peaks,sn.ok?1:0,sn.finished?1:0,rejSeq35].join("|");
}
function scheduleGuide35(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide35(false);});
}
function renderGuide35(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap35();if(!sn)return;
  var sg=sig35(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps35(sn),act=activeId35(sn),actIx=0;
  steps.forEach(function(st,i){if(st.id===act)actIx=i;});
  if(!gPinned||first){gIx=actIx;}
  else{
    var found=-1;
    steps.forEach(function(st,i){if(st.id===gCurId)found=i;});
    if(found>=0)gIx=found;else{gIx=actIx;gPinned=false;}
  }
  if(gIx<0)gIx=0;if(gIx>steps.length-1)gIx=steps.length-1;
  var cur=steps[gIx];gCurId=cur.id;
  gEls.title.textContent=G("إرشاد أوربي","Orbi guidance");
  gEls.count.textContent=G("خطوة ","Step ")+(gIx+1)+G(" من "," of ")+steps.length;
  gEls.text.textContent=cur.txt;
  gEls.prev.textContent=G("السابق","Previous");
  gEls.next.textContent=G("التالي","Next");
  gEls.ask.textContent=G("اسأل أوربي بحرية","Ask Orbi freely");
  gEls.close.setAttribute("aria-label",G("إغلاق الإرشاد","Close the guidance"));
  gEls.prev.disabled=gIx<=0;
  gEls.next.disabled=gIx>=steps.length-1;
  var showCur=gPinned&&cur.id!==act;
  gEls.cur.style.display=showCur?"":"none";
  gEls.cur.textContent=G("خطوتي الحالية الآن","My current step now");
  gEls.strip.classList.toggle("open",gOpen);
  if(gEls.scrim)gEls.scrim.classList.toggle("open",gOpen);
  var rb=document.getElementById("fs35OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide35(dir){
  var sn=snap35();if(!sn)return;
  var steps=steps35(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide35(true);
}
function openGuide35(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide35(true);
}
function closeGuide35(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide35(true);
}
function toggleGuide35(){
  if(!gEls)return;
  if(gOpen)closeGuide35("rail");else openGuide35();
}
function openPanel35(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip35(centre,shell){
  var strip=document.createElement("div");strip.className="fs35g-strip";strip.id="fs35Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs35g-img";
  var main=document.createElement("div");main.className="fs35g-main";
  var head=document.createElement("div");head.className="fs35g-head";
  var title=document.createElement("b");title.className="fs35g-title";
  var count=document.createElement("span");count.className="fs35g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs35g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs35g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs35g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs35g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs35g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs35g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs35g-btn fs35g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs35g-scrim";
  scrim.addEventListener("click",function(){closeGuide35("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide35(-1);});
  next.addEventListener("click",function(){navGuide35(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide35(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel35();});
  close.addEventListener("click",function(){closeGuide35("button");});
}
function ensureGuide35(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[35])return;
  var shell=document.querySelector("#expStage .fs35-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs35OrbiBtn");
  if(rb&&!rb.getAttribute("data-g35")){
    rb.setAttribute("data-g35","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide35();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs35-centre");
  if(centre&&!centre.querySelector("#fs35Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip35(centre,shell);
    renderGuide35(true);
  }
  var stEl=document.getElementById("fhState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide35();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  var isRec=!!t.closest("#fhRec");
  if(!isRec)return;
  var sn0=snap35();if(!sn0)return;
  var preSig=stateSig35(sn0.s);
  var predicted=sn0.finished?null:gateOf35(sn0.s);
  setTimeout(function(){
    var sn1=snap35();if(!sn1)return;
    if(stateSig35(sn1.s)!==preSig){
      if(lastRej35){lastRej35=null;rejSeq35++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej35={gate:predicted,t:Date.now()};rejSeq35++;
    }
    else if(lastRej35){lastRej35=null;rejSeq35++;}
    scheduleGuide35();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide35();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide35();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide35("escape");
});
try{ensureGuide35();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG35=applyLang;
    applyLang=function(l){
      var r=prevLangG35.apply(this,arguments);
      try{gSig="";ensureGuide35();renderGuide35(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
