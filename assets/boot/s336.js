
"use strict";
/* =====================================================================
   Exp 76 ONLY (Lab System V2, thirty-first conversion): Orbi
   inside the lab. The compact Orbi entry in the workspace rail
   now opens a guidance strip instead of jumping straight to the
   chat panel. The strip shows ONE step at a time, and every step
   text is generated at render time from the live state of this
   bench alone: which unknown sample is fitted, the power and
   tap key states, the two ratio arms and the box reading, the
   needle's deflection and the detector current, how many
   balances and distinct ratios the fitted sample holds, whether
   its extraction is open, and the gate name of the last press
   the bench refused (predicted from the bench state at the
   press itself, by the module's own gate mirror, and confirmed
   by the recorded state not changing). Nothing here writes to
   the bench: opening, navigating and closing the strip only
   read state, so the bench snapshot is untouched by the strip
   (the only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its supply voltage, its arm values, its box reading and its
   needle deflection openly, so the strip may repeat those and
   the learner's own recorded rows and computed extraction; it
   never states a sample's hidden resistance, never says which
   dial position balances, and never says how close a computed
   extraction is to any target. The free-ask button opens the
   existing Orbi panel (the same shared conversation, whose
   bench-context answers read this same bench through the
   platform's live harvest), and guidance usage is logged on the
   session like other lab events. Only experiment 76 is
   affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej76=null,rejSeq76=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess76(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===76&&s.bench&&s.bench.runs)?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess76();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf76(b){
  try{
    if(window.ORB_LAB_76&&typeof window.ORB_LAB_76.extract==="function")return window.ORB_LAB_76.extract(b);
  }catch(e){}
  return {ok:false,counted:[],excluded:[],gates:{counted:0,need:3}};
}
function calcOf76(b){
  try{
    if(window.ORB_LAB_76&&typeof window.ORB_LAB_76.calc==="function")return window.ORB_LAB_76.calc(b);
  }catch(e){}
  return null;
}
function gateOf76(s){
  try{
    if(window.ORB_LAB_76&&typeof window.ORB_LAB_76.gateKey==="function")return window.ORB_LAB_76.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig76(s){
  try{return JSON.stringify({r:s.bench.runs||[]});}catch(e){return "";}
}
function snap76(){
  var s=sess76();if(!s)return null;
  var c=calcOf76(s.bench);if(!c)return null;
  var ex=exOf76(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,counted:c.counted,total:c.runs,excluded:c.excluded,ok:!!c.ok};
}
function gateName76(k){
  if(k==="weigh")return G("بوابة الوزن أولًا (لا تسجيل قبل أن ينتقل الكاثود إلى كفة الميزان وتظهر كتلته على شاشته: ضغطة التسجيل قبل الوزن تُشغّل الوزن نفسه ولا تحفظ وزنًا)","the weighing first gate (no recording before the cathode moves onto the balance pan and its mass appears on its display: a record press before weighing performs the weighing itself and saves no mass)");
  if(k==="close")return G("بوابة إغلاق الدائرة أولًا (لا تسجيل في خطوة ضبط التيار: الكاثود مركّب والأميتر عند الصفر لأن المفتاح مفتوح، فلا قراءة توجد لتُسجَّل حتى تُغلق الدائرة وتجري الترسيبة)","the close the circuit first gate (no recording in the current setting step: the cathode is fitted and the ammeter is at zero because the switch is open, so there is no reading in existence to record until the circuit is closed and the deposition runs)");
  if(k==="running")return G("بوابة الترسيب الجاري (لا تسجيل أثناء الترسيب: القراءتان لا تتجمدان إلا عند فتح الدائرة، وفتحها نفسه مرفوض قبل مرور 300 s من بدء التشغيل)","the deposition running gate (no recording during the deposition: the two readings only freeze when the circuit is opened, and opening it is itself refused before 300 s have passed from the start of the run)");
  if(k==="wash")return G("بوابة الغسيل أولًا (لا تسجيل والكاثود في حوض الغسيل بعد الترسيب: الوزن الثاني لا يوجد حتى يُغسل الكاثود ويجفف ويعود إلى كفة الميزان)","the washing first gate (no recording while the cathode is in the washing basin after the deposition: the second weighing does not exist until the cathode is washed, dried and back on the balance pan)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy76(k){
  if(k==="weigh")return G("العلاج إجرائي: المس الكاثود الواقف بجانب الميزان أو المس الميزان نفسه في المشهد، فينتقل الكاثود إلى الكفة وتظهر كتلته بدقة 0.001 g، وعندها تحفظ ضغطة التسجيل الوزن بالضبط.","The remedy is procedural: touch the cathode standing beside the balance, or the balance itself, in the scene, and the cathode moves onto the pan and its mass appears at 0.001 g precision, and then a record press saves the weighing exactly.");
  if(k==="close")return G("العلاج إجرائي: اسحب ممسحة الريوستات إلى تيار معتدل لا يتجاوز 0.90 A، ثم اضغط ذراع مفتاح السكين في المشهد لإغلاق الدائرة، فيبدأ التيار وساعة الإيقاف معًا.","The remedy is procedural: drag the rheostat wiper to a moderate current not exceeding 0.90 A, then press the knife-switch arm in the scene to close the circuit, and the current and the stopwatch start together.");
  if(k==="running")return G("العلاج إجرائي: راقب شاشتي الأميتر وساعة الإيقاف حتى يمر 300 s على الأقل، ثم افتح الدائرة من ذراع المفتاح، وسجّل القراءتين المتجمدتين، ثم اغسل الكاثود وازنه فيُسجَّل التشغيل.","The remedy is procedural: watch the ammeter and stopwatch displays until at least 300 s have passed, then open the circuit from the switch arm, record the two frozen readings, then wash the cathode and weigh it, and the run is recorded.");
  if(k==="wash")return G("العلاج إجرائي: المس الكاثود في حوض الغسيل في المشهد، فيُغسل ويجفف كما في المعمل الحقيقي ويعود إلى كفة الميزان، وعندها تحفظ ضغطة التسجيل الوزن الثاني وتُسجِّل التشغيل.","The remedy is procedural: touch the cathode in the washing basin in the scene, and it is washed and dried as in the real laboratory and returns to the balance pan, and then a record press saves the second weighing and records the run.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps76(sn){
  var steps=[];
  var c=sn.c;
  steps.push({id:"overview",txt:G(
    "هذه منصة فولتاميتر نحاسي لقياس المكافئ الكهروكيميائي للنحاس: ميزان رقمي أصغر تدريج فيه 0.001 g، وخلية فيها قطبا نحاس في محلول كبريتات النحاس، وريوستات بممسحة تضبط التيار بين 0.20 و1.20 A، وأميتر رقمي أصغر تدريج فيه 0.01 A، وساعة إيقاف رقمية، ومفتاح سكين يبدأ التيار والساعة معًا، وحوض غسيل. في كل تشغيل تزن الكاثود قبل الترسيب وبعده، وميل خط كتلتك المترسبة ضد الشحنة المار بالأصل هو Z نفسه.",
    "This is a copper voltameter bench for measuring the electrochemical equivalent of copper: a digital balance whose least count is 0.001 g, a cell with two copper electrodes in copper sulfate solution, a rheostat with a wiper setting the current between 0.20 and 1.20 A, a digital ammeter whose least count is 0.01 A, a digital stopwatch, a knife switch that starts the current and the watch together, and a washing basin. In every run you weigh the cathode before and after the deposition, and the slope of your deposited mass against charge line through the origin is Z itself.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من تشغيلاتك المحسوبة كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your counted runs, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: ميل خط كتلتك ضد الشحنة محسوب من تشغيلاتك، ولوحة الرسم والاستخراج تعرضه مع قيم Z الفرادى ومتوسطها ونسبة خطئك عن المقبول 0.329 mg/C. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها.",
      "The finishing step: the slope of your mass against charge line is computed from your runs, and the graph and extraction panel shows it with the individual Z values, their mean and your percentage error against the accepted 0.329 mg/C. Open the Graph and extraction panel, read your result, then press the finish button in it.")});
  }else if(c.phase==="weigh1"&&!c.weighed){
    steps.push({id:"stage",txt:G(
      "خطوة وزن الكاثود: كاثود نحاسي نظيف واقف على الميزان بجانب كفته والخلية جاهزة. المس الكاثود أو الميزان في المشهد فينتقل الكاثود إلى الكفة وتظهر كتلته على الشاشة بدقة 0.001 g، ثم اضغط «تسجيل القراءة» فيُحفظ الوزن بالضبط ويُركَّب الكاثود في الخلية.",
      "The weighing the cathode step: a clean copper cathode stands on the balance beside its pan and the cell is ready. Touch the cathode or the balance in the scene and the cathode moves onto the pan and its mass appears on the display at 0.001 g precision, then press Record reading and the weighing is saved exactly and the cathode is fitted in the cell.")});
  }else if(c.phase==="weigh1"){
    steps.push({id:"stage",txt:G(
      "خطوة حفظ الوزن الأول: الكاثود على كفة الميزان وكتلته على شاشته الآن. اضغط «تسجيل القراءة» فيُحفظ هذا الوزن كما يعرض بالضبط ويُركَّب الكاثود في الفولتاميتر، وبعدها تضبط التيار بالممسحة.",
      "The saving the first weighing step: the cathode is on the balance pan and its mass is on its display now. Press Record reading and this weighing is saved exactly as displayed and the cathode is fitted in the voltameter, after which you set the current with the wiper.")});
  }else if(c.phase==="ready"){
    steps.push({id:"stage",txt:G(
      "خطوة ضبط التيار وإغلاق الدائرة: الكاثود مركّب وكتلته المسجلة "+(c.rdM1!=null?c.rdM1.toFixed(3):"")+" g، وذراع المفتاح مفتوحة والأميتر عند الصفر. اسحب ممسحة الريوستات على قضيبها حتى التيار الذي تريده، واختر تيارًا معتدلًا لا يتجاوز حد التماسك 0.90 A حتى يكون الترسيب متماسكًا ملتصقًا، ثم اضغط ذراع المفتاح فيبدأ التيار وساعة الإيقاف معًا من الصفر.",
      "The setting the current and closing the circuit step: the cathode is fitted and its recorded mass is "+(c.rdM1!=null?c.rdM1.toFixed(3):"")+" g, the switch arm is open and the ammeter is at zero. Drag the rheostat wiper along its rod to the current you want, and choose a moderate current not exceeding the coherence limit of 0.90 A so the deposit is coherent and adherent, then press the switch arm and the current and the stopwatch start together from zero.")});
  }else if(c.phase==="run"&&c.spoiled){
    steps.push({id:"stage",txt:G(
      "خطوة الترسيب الجاري فوق حد التماسك: التيار "+c.runI.toFixed(2)+" A أعلى من 0.90 A، ففقاعات غاز تتصاعد عند الكاثود والترسيب إسفنجي هش، وجزء منه سيُفقد عند الغسيل والتجفيف، ولهذا لن يُحسب هذا التشغيل في الاستخراج مهما طال. قارن بنفسك، وبعد فتح الدائرة عند 300 s على الأقل ووزن الكاثود أعد التشغيل بتيار معتدل.",
      "The deposition running above the coherence limit step: the current of "+c.runI.toFixed(2)+" A is above 0.90 A, so gas bubbles rise at the cathode and the deposit is spongy and fragile, and part of it will be lost in the washing and drying, which is why this run will not count in the extraction however long it runs. Compare for yourself, and after opening the circuit at 300 s at least and weighing the cathode, repeat the run at a moderate current.")});
  }else if(c.phase==="run"){
    steps.push({id:"stage",txt:G(
      "خطوة الترسيب الجاري: التيار ثابت عند "+c.runI.toFixed(2)+" A وساعة الإيقاف تعدّ، وقد مضى "+Math.floor(c.tRun)+" s من 300 s على الأقل لا ينفتح المفتاح قبلها. راقب طبقة النحاس وهي تنمو على الكاثود، وكلما طال التشغيل كبرت الكتلة المترسبة وصغُر أثر تقريب الميزان في نتيجتك. عند اكتمال الزمن افتح الدائرة من ذراع المفتاح.",
      "The deposition running step: the current is fixed at "+c.runI.toFixed(2)+" A and the stopwatch is counting, and "+Math.floor(c.tRun)+" s of the at least 300 s before which the switch will not open have passed. Watch the copper layer growing on the cathode; the longer the run, the larger the deposited mass and the smaller the share of the balance rounding in your result. When the time is complete, open the circuit from the switch arm.")});
  }else if(c.phase==="stopped"){
    steps.push({id:"stage",txt:G(
      "خطوة تسجيل قراءتي نهاية التشغيل: الدائرة مفتوحة والأميتر متجمد عند "+c.runI.toFixed(2)+" A وساعة الإيقاف عند "+Math.floor(c.tRun)+" s. اضغط «تسجيل القراءة» فيُحفظ التيار والزمن كما يعرضان بالضبط، فينتقل الكاثود إلى حوض الغسيل.",
      "The recording the end of run readings step: the circuit is open, the ammeter is frozen at "+c.runI.toFixed(2)+" A and the stopwatch at "+Math.floor(c.tRun)+" s. Press Record reading and the current and time are saved exactly as displayed, and the cathode moves to the washing basin.")});
  }else if(c.phase==="wash"){
    steps.push({id:"stage",txt:G(
      "خطوة الغسيل والتجفيف: الكاثود خارج الخلية في حوض الغسيل بعد الترسيب. المسه أو المس الحوض في المشهد فيُغسل ويجفف كما في المعمل الحقيقي ويعود إلى كفة الميزان، من غير أن تلمس الترسيب الطري بيدك فيسقط جزء منه.",
      "The washing and drying step: the cathode is out of the cell in the washing basin after the deposition. Touch it or the basin in the scene and it is washed and dried as in the real laboratory and returns to the balance pan, without your touching the soft deposit by hand so part of it falls off.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة الوزن الثاني وتسجيل التشغيل: الكاثود المغسول المجفف على كفة الميزان وكتلته الجديدة على شاشته. اضغط «تسجيل القراءة» فيُحفظ الوزن الثاني ويُسجَّل التشغيل في جدولك بكتلته المترسبة وشحنته وقيمة Z الخاصة به وحالته محسوبًا أو مستبعدًا وسبب استبعاده.",
      "The second weighing and recording the run step: the washed and dried cathode is on the balance pan and its new mass is on its display. Press Record reading and the second weighing is saved and the run is recorded in your table with its deposited mass, its charge, its own Z value and its status, counted or excluded and the cause of its exclusion.")});
  }
  if(lastRej76){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName76(lastRej76.gate)+". "+gateRemedy76(lastRej76.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName76(lastRej76.gate)+". "+gateRemedy76(lastRej76.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: سجلت "+sn.total+" تشغيلًا، منها "+sn.counted+" محسوب و"+sn.excluded+" مستبعد، والاستخراج يحتاج 3 تشغيلات محسوبة على الأقل بترسيب متماسك وشحنة لا تقل عن 150 C لكل منها، واستخراجك "+(sn.ok?"محسوب من تشغيلاتك":"لم يفتح بعد")+".",
    "Your progress: you have recorded "+sn.total+" runs, of which "+sn.counted+" are counted and "+sn.excluded+" excluded, and the extraction needs at least 3 counted runs with a coherent deposit and a charge of at least 150 C each, and your extraction is "+(sn.ok?"computed from your runs":"not open yet")+".")});
  if(sn.total){
    steps.push({id:"table",txt:G(
      "عندك "+sn.total+" تشغيل مسجل: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف: التيار والزمن كما قرأتهما، والوزنان كما عرضتهما شاشة الميزان، والكتلة المترسبة والشحنة وقيمة Z للتشغيل وحده وحالته. اتساق قيم Z الفرادى حول قيمة واحدة هو شهادة جودة تشغيلاتك قبل أن يجمعها الميل، والصف المستبعد يسمّي الجدول سببه بعينه.",
      "You have "+sn.total+" recorded runs: open the Table panel from the tools rail and review every row: the current and time as you read them, the two weighings as the balance display showed them, the deposited mass, the charge and the Z value of the run alone and its status. The consistency of the individual Z values around one value is the certificate of the quality of your runs before the slope gathers them, and the table names the exact cause of an excluded row.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع تشغيلاتك: كل صف فيه التيار والزمن والوزنان والكتلة المترسبة والشحنة وقيمة Z وحالة التشغيل محسوبًا أو مستبعدًا وسبب الاستبعاد. لا يوجد ما تكتبه بيدك: قراءات الشاشات الثلاث كما تعرض لحظة التسجيل هي القياس نفسه.",
      "The Table panel in the tools rail gathers your runs: every row carries the current, the time, the two weighings, the deposited mass, the charge, the Z value and the status of the run, counted or excluded and the cause of the exclusion. There is nothing to type: the readings of the three displays as they show at the instant of recording are the measurement itself.")});
  }
  steps.push({id:"verdict",txt:sn.ok?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: نقاط كتلتك ضد شحنتها على خط يمر بالأصل، وقيم Z لكل تشغيل محسوب ومتوسطها، وميل الخط وهو Z النهائية، ونسبة خطئك عن المقبول 0.329 mg/C.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your numbers: your mass against charge points on a line through the origin, the Z values of each counted run and their mean, the slope of the line, which is the final Z, and your percentage error against the accepted 0.329 mg/C.")
    :G(
    "لوحة الرسم والاستخراج ترسم الكتلة المترسبة ضد الشحنة من تشغيلاتك وتحسب ميل الخط المار بالأصل متى اكتملت 3 تشغيلات محسوبة، لكنها مقفلة قبل ذلك وتسمّي ما ينقصك: تشغيلات بتيار معتدل لا يتجاوز 0.90 A وزمن 300 s على الأقل وشحنة 150 C على الأقل، لأن ميلًا من نقطة أو نقطتين ليس قياسًا لثابت مادة.",
    "The graph and extraction panel plots the deposited mass against the charge from your runs and computes the slope of the line through the origin once 3 counted runs are complete, but it is locked before that and names what you are missing: runs at a moderate current not exceeding 0.90 A, a time of at least 300 s and a charge of at least 150 C, because a slope from one or two points is not a measurement of a material constant.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من تشغيلاتك أنت.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own runs.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين يكتمل الاستخراج بثلاثة تشغيلات محسوبة، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when the extraction is complete with three counted runs, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId76(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej76)return "reject";
  return "stage";
}
function sig76(sn){
  return [sn.c.phase,sn.c.weighed?1:0,sn.c.Iset.toFixed(2),sn.c.runI.toFixed(2),Math.floor(sn.c.tRun/10),sn.c.spoiled?1:0,
    sn.total,sn.counted,sn.excluded,sn.ok?1:0,sn.finished?1:0,rejSeq76].join("|");
}
function scheduleGuide76(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide76(false);});
}
function renderGuide76(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap76();if(!sn)return;
  var sg=sig76(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps76(sn),act=activeId76(sn),actIx=0;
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
  var rb=document.getElementById("fs76OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide76(dir){
  var sn=snap76();if(!sn)return;
  var steps=steps76(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide76(true);
}
function openGuide76(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide76(true);
}
function closeGuide76(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide76(true);
}
function toggleGuide76(){
  if(!gEls)return;
  if(gOpen)closeGuide76("rail");else openGuide76();
}
function openPanel76(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip76(centre,shell){
  var strip=document.createElement("div");strip.className="fs76g-strip";strip.id="fs76Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs76g-img";
  var main=document.createElement("div");main.className="fs76g-main";
  var head=document.createElement("div");head.className="fs76g-head";
  var title=document.createElement("b");title.className="fs76g-title";
  var count=document.createElement("span");count.className="fs76g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs76g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs76g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs76g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs76g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs76g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs76g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs76g-btn fs76g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs76g-scrim";
  scrim.addEventListener("click",function(){closeGuide76("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide76(-1);});
  next.addEventListener("click",function(){navGuide76(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide76(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel76();});
  close.addEventListener("click",function(){closeGuide76("button");});
}
function ensureGuide76(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[76])return;
  var shell=document.querySelector("#expStage .fs76-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs76OrbiBtn");
  if(rb&&!rb.getAttribute("data-g76")){
    rb.setAttribute("data-g76","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide76();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs76-centre");
  if(centre&&!centre.querySelector("#fs76Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip76(centre,shell);
    renderGuide76(true);
  }
  var stEl=document.getElementById("cuState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide76();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#cuRec"))return;
  var sn0=snap76();if(!sn0)return;
  var preSig=stateSig76(sn0.s);
  var predicted=sn0.finished?null:gateOf76(sn0.s);
  setTimeout(function(){
    var sn1=snap76();if(!sn1)return;
    if(stateSig76(sn1.s)!==preSig){
      if(lastRej76){lastRej76=null;rejSeq76++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej76={gate:predicted,t:Date.now()};rejSeq76++;
    }
    else if(lastRej76){lastRej76=null;rejSeq76++;}
    scheduleGuide76();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide76();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide76();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide76("escape");
});
try{ensureGuide76();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG76=applyLang;
    applyLang=function(l){
      var r=prevLangG76.apply(this,arguments);
      try{gSig="";ensureGuide76();renderGuide76(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
