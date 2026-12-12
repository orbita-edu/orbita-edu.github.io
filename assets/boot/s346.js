
"use strict";
/* =====================================================================
   Exp 78 ONLY (Lab System V2, thirty-third conversion): Orbi
   inside the lab. The compact Orbi entry in the workspace rail
   now opens a guidance strip instead of jumping straight to the
   chat panel. The strip shows ONE step at a time, and every step
   text is generated at render time from the live state of this
   bench alone: which cell is fitted, its phase, whether it is
   measuring, connected or hot, its state of charge and
   temperature as the scene gauges show them, the density,
   voltage and current the displays show, how many counted,
   distinct and excluded runs the fitted cell holds, whether
   its extraction is open and its recharge complete, and the
   gate name of the last press the bench refused (predicted
   from the bench state at the press itself, by the module's
   own gate mirror, and confirmed by the recorded state not
   changing). Nothing here writes to the bench: opening,
   navigating and closing the strip only read state, so the
   bench snapshot is untouched by the strip (the only writes
   are the guidance usage events appended to session.guideLog,
   beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its densities, its capacity, its meter displays and its
   charge gauge openly, so the strip may repeat those and the
   learner's own recorded rows and computed extraction; it
   never states a cell's hidden EMF or internal resistance,
   and never says how close a computed extraction is to any
   target. The free-ask button opens the existing Orbi panel
   (the same shared conversation, whose bench-context answers
   read this same bench through the platform's live harvest),
   and guidance usage is logged on the session like other lab
   events. Only experiment 78 is affected; every other bench
   keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej78=null,rejSeq78=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess78(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===78&&s.bench&&s.bench.cells)?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess78();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf78(b){
  try{
    if(window.ORB_LAB_78&&typeof window.ORB_LAB_78.extract==="function")return window.ORB_LAB_78.extract(b);
  }catch(e){}
  return {ok:false,counted:[],excluded:[],gates:{counted:0,distinct:0,need:4}};
}
function calcOf78(b){
  try{
    if(window.ORB_LAB_78&&typeof window.ORB_LAB_78.calc==="function")return window.ORB_LAB_78.calc(b);
  }catch(e){}
  return null;
}
function gateOf78(s){
  try{
    if(window.ORB_LAB_78&&typeof window.ORB_LAB_78.gateKey==="function")return window.ORB_LAB_78.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig78(s){
  try{return JSON.stringify({cur:s.bench.cur,cells:s.bench.cells.map(function(c){return {p:c.phase,i:c.initRho,q:c.postRho,r:c.runs};})});}catch(e){return "";}
}
function snap78(){
  var s=sess78();if(!s)return null;
  var c=calcOf78(s.bench);if(!c)return null;
  var ex=exOf78(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,counted:c.counted,distinct:c.distinct,total:c.runs,excluded:c.excluded,ok:!!c.ok,recharged:!!c.recharged};
}
function gateName78(k){
  if(k==="measure")return G("بوابة القياس الابتدائي أولًا (لا تسجيل قبل لمس الهيدروميتر: شاشتا الكثافة والجهد لا تعرضان قراءة حتى يسحب الهيدروميتر عينة ويوصّل الفولتميتر، فلا حالة شحن تُحسب ولا تفريغ يبدأ قبل قراءتيك الابتدائيتين)","the initial measurement first gate (no recording before touching the hydrometer: the density and voltage displays show no reading until the hydrometer draws a sample and connects the voltmeter, so no state of charge is computed and no discharging begins before your two initial readings)");
  if(k==="measurePost")return G("بوابة قياس ما بعد الشحن أولًا (لا تسجيل قبل لمس الهيدروميتر من جديد: الكثافة والجهد بعد الشحن لا يظهران على الشاشتين حتى تسحب عينة جديدة، فلا توثيق لصعودهما قبل قياسهما)","the post-charge measurement first gate (no recording before touching the hydrometer again: the density and voltage after charging do not show on the displays until a fresh sample is drawn, so their rise cannot be documented before it is measured)");
  if(k==="connect")return G("بوابة توصيل الحمل أولًا (لا تسجيل والحمل مفصول: الفولتميتر لا يعرض جهدًا طرفيًا والأميتر لا يعرض تيار تفريغ حتى تضغط ذراع مفتاح السكين فيمر التيار، فالجهد الطرفي لا يوجد إلا والتيار يمر)","the connect the load first gate (no recording while the load is disconnected: the voltmeter displays no terminal voltage and the ammeter no discharge current until you press the knife switch arm and the current passes, for the terminal voltage exists only while the current passes)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy78(k){
  if(k==="measure")return G("العلاج إجرائي: المس الهيدروميتر في المشهد فيسحب عينة من الإلكتروليت ويوصّل الفولتميتر بالخلية، واقرأ الكثافة وجهد الدائرة المفتوحة على الشاشتين، وعندها تحفظ ضغطة التسجيل القراءتين وتحسب حالة الشحن.","The remedy is procedural: touch the hydrometer in the scene and it draws a sample of the electrolyte and connects the voltmeter to the cell; read the density and the open-circuit voltage on the two displays, and then a record press saves the two readings and computes the state of charge.");
  if(k==="measurePost")return G("العلاج إجرائي: المس الهيدروميتر في المشهد من جديد بعد الشحن، واقرأ الكثافة والجهد الجديدين على الشاشتين وقارنهما بقراءتيك الابتدائيتين، وعندها تحفظ ضغطة التسجيل صعودهما.","The remedy is procedural: touch the hydrometer in the scene again after charging; read the new density and voltage on the two displays and compare them with your two initial readings, and then a record press saves their rise.");
  if(k==="connect")return G("العلاج إجرائي: اسحب ممسحة الحمل في المشهد حتى التيار الهادئ الذي تريده، ثم اضغط ذراع مفتاح السكين فيبدأ التفريغ ويعرض الأميتر التيار والفولتميتر الجهد الطرفي، وعندها تحفظ ضغطة التسجيل القراءتين كما تعرضان.","The remedy is procedural: drag the load wiper in the scene to the gentle current you want, then press the knife switch arm and the discharge starts, the ammeter showing the current and the voltmeter the terminal voltage, and then a record press saves the two readings exactly as displayed.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps78(sn){
  var steps=[];
  var c=sn.c;
  steps.push({id:"overview",txt:G(
    "هذه منصة مركم رصاصي حمضي لقياس القوة الدافعة الكهربائية والمقاومة الداخلية لخلية واحدة: صينية عليها ثلاث خلايا لكل منها قوتها الدافعة ومقاومتها الداخلية مختلفتان، وخلية زجاجية بلوحي رصاص وثاني أكسيد رصاص في حمض كبريتيك مخفف، وهيدروميتر بشاشة كثافة أصغر تدريج فيها 0.01 g/cm³، وفولتميتر رقمي أصغر تدريج فيه 0.01 V، وأميتر رقمي أصغر تدريج فيه 0.05 A، وحمل تفريغ بممسحة ومفتاح سكين وشاحن. تقيس الكثافة والجهد الابتدائيين، ثم تفرّغ عند تيارات هادئة مختلفة، ومقطع خط الجهد ضد التيار من قياساتك عند التيار صفر هو القوة الدافعة وسالب ميله هو المقاومة الداخلية، ثم تعيد الشحن وتوثّق صعود الكثافة والجهد.",
    "This is a lead-acid accumulator bench for measuring the electromotive force and the internal resistance of a single cell: a tray with three cells, each with its own different EMF and internal resistance; a glass cell with lead and lead dioxide plates in dilute sulfuric acid; a hydrometer with a density display whose least count is 0.01 g/cm cubed; a digital voltmeter whose least count is 0.01 V; a digital ammeter whose least count is 0.05 A; and a discharge load with a wiper and a knife switch, and a charger. You measure the initial density and voltage, then discharge at different gentle currents, and the intercept of the voltage against current line from your runs at zero current is the EMF and the negative of its slope is the internal resistance, then you recharge and document the rise of the density and voltage.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك ودورة الشحن اكتملا من قياساتك كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction and the charging cycle were completed from your runs, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok&&sn.recharged){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: مقطع خط الجهد ضد التيار محسوب من قياساتك على الخلية "+"ABC"[c.cur]+" وقراءتا ما بعد الشحن موثقتان، ولوحة الرسم والاستخراج تعرض القوة الدافعة والمقاومة الداخلية ونسبة خطئك عن المقبولة 2.05 V. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها.",
      "The finishing step: the intercept of the voltage against current line is computed from your runs on cell "+"ABC"[c.cur]+" and the two post-charge readings are documented, and the graph and extraction panel shows the EMF, the internal resistance and your percentage error against the accepted 2.05 V. Open the Graph and extraction panel, read your result, then press the finish button in it.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة إعادة الشحن: استخراجك مكتمل من قياساتك على الخلية "+"ABC"[c.cur]+" وحالة الشحن الآن "+Math.round(c.soc*100)+" بالمئة، لكن دورة المركم لا تكتمل بالتفريغ وحده. المس الشاحن في المشهد مرة أو أكثر حتى ترتفع حالة الشحن إلى 85 بالمئة على الأقل، ولاحظ فقاعات غاز الهيدروجين وأن جهد الشحن أعلى من جهد التفريغ، ثم قس الكثافة والجهد بعد الشحن بالهيدروميتر وسجّلهما.",
      "The recharging step: your extraction is complete from your runs on cell "+"ABC"[c.cur]+" and the state of charge is now "+Math.round(c.soc*100)+" percent, but the cycle of an accumulator is not completed by discharging alone. Touch the charger in the scene once or more until the state of charge rises to at least 85 percent, note the hydrogen gas bubbles and that the charging voltage is higher than the discharge voltage, then measure the density and voltage after charging with the hydrometer and record them.")});
  }else if(c.phase==="inspect"&&c.measuring){
    steps.push({id:"stage",txt:G(
      "خطوة تسجيل القياس الابتدائي: الهيدروميتر يعرض كثافة الإلكتروليت "+(c.dispRho!=null?c.dispRho.toFixed(2):"")+" g/cm³ والفولتميتر يعرض جهد الدائرة المفتوحة "+(c.dispV!=null?c.dispV.toFixed(2):"")+" V. اضغط «تسجيل القراءة» فيُلتقط المعروض كما هو وتُحسب حالة الشحن من كثافتك، وجهد الدائرة المفتوحة هو الجهد عند تيار صفر، أقرب قراءة مفردة للقوة الدافعة لكن الاستخراج الكامل يأتي من خط الرسم.",
      "The recording the initial measurement step: the hydrometer shows an electrolyte density of "+(c.dispRho!=null?c.dispRho.toFixed(2):"")+" g/cm cubed and the voltmeter shows an open-circuit voltage of "+(c.dispV!=null?c.dispV.toFixed(2):"")+" V. Press Record reading and what is displayed is captured exactly as it stands, and the state of charge is computed from your density; the open-circuit voltage is the voltage at zero current, the closest single reading to the EMF, but the full extraction comes from the line of the graph.")});
  }else if(c.phase==="inspect"){
    steps.push({id:"stage",txt:G(
      "خطوة القياس الابتدائي: الخلية "+"ABC"[c.cur]+" مركبة مشحونة، إلكتروليتها حمض كبريتيك مخفف وسعتها المعلنة 36000 C. المس الهيدروميتر في المشهد فيسحب عينة ويوصّل الفولتميتر، فتعرف كثافة الإلكتروليت وحالة الشحن وجهد الدائرة المفتوحة. ولو أردت خلية أخرى المسها في الصينية أولًا.",
      "The initial measurement step: cell "+"ABC"[c.cur]+" is fitted and charged, its electrolyte is dilute sulfuric acid and its stated capacity is 36000 C. Touch the hydrometer in the scene and it draws a sample and connects the voltmeter, so you learn the density of the electrolyte, the state of charge and the open-circuit voltage. To work on another cell, touch it on the tray first.")});
  }else if(c.phase==="verify"&&c.measuring){
    steps.push({id:"stage",txt:G(
      "خطوة تسجيل قراءتي ما بعد الشحن: الهيدروميتر يعرض الكثافة "+(c.dispRho!=null?c.dispRho.toFixed(2):"")+" g/cm³ والفولتميتر يعرض الجهد "+(c.dispV!=null?c.dispV.toFixed(2):"")+" V. قارن بنفسك بينهما وبين قراءتيك الابتدائيتين، ثم اضغط «تسجيل القراءة» لتوثيق صعودهما مع عودة الحمض إلى الإلكتروليت.",
      "The recording the two post-charge readings step: the hydrometer shows a density of "+(c.dispRho!=null?c.dispRho.toFixed(2):"")+" g/cm cubed and the voltmeter shows a voltage of "+(c.dispV!=null?c.dispV.toFixed(2):"")+" V. Compare them yourself with your two initial readings, then press Record reading to document their rise with the return of the acid to the electrolyte.")});
  }else if(c.phase==="verify"){
    steps.push({id:"stage",txt:G(
      "خطوة قياس ما بعد الشحن: الشحن رفع حالة الشحن إلى "+Math.round(c.soc*100)+" بالمئة. المس الهيدروميتر في المشهد من جديد لترى صعود الكثافة والجهد بنفسك وتسجّلهما، فتكتمل دورة المركم بالشحن كما اكتملت بالتفريغ.",
      "The measuring after charging step: the charging raised the state of charge to "+Math.round(c.soc*100)+" percent. Touch the hydrometer in the scene again, to see the density and the voltage rise yourself and record them, so the accumulator cycle is completed with charging as it was completed with discharging.")});
  }else if(c.connected&&c.curAbused){
    steps.push({id:"stage",txt:G(
      "خطوة التفريغ والخلية ساخنة: التفريغ جارٍ عند "+(c.dispI!=null?c.dispI.toFixed(1):"")+" A والفولتميتر يعرض "+(c.dispV!=null?c.dispV.toFixed(2):"")+" V، وهو أهبط مما يعطيه الخط المستقيم لأن الحرارة أسقطت الجهد سقوطًا إضافيًا. اضغط «تسجيل القراءة» إن شئت لترى الاستبعاد بنفسك، وسيُستبعد هذا القياس من الاستخراج، ثم المس الخلية لتتركها ترتاح حتى تبرد وأعد التيار بهدوء.",
      "The discharging with a hot cell step: discharging is running at "+(c.dispI!=null?c.dispI.toFixed(1):"")+" A and the voltmeter shows "+(c.dispV!=null?c.dispV.toFixed(2):"")+" V, lower than the straight line gives because the heat dropped the voltage by an extra amount. Press Record reading if you wish to see the exclusion yourself; this run will be excluded from the extraction. Then touch the cell to let it rest until it cools and repeat the current gently.")});
  }else if(c.connected){
    steps.push({id:"stage",txt:G(
      "خطوة تسجيل قراءتي التفريغ: التفريغ جارٍ عند "+(c.dispI!=null?c.dispI.toFixed(1):"")+" A لمدة 600 s، والأميتر يعرض التيار والفولتميتر يعرض الجهد الطرفي "+(c.dispV!=null?c.dispV.toFixed(2):"")+" V. اضغط «تسجيل القراءة» فيُلتقط المعروض كما هو في جدولك ويُفصل الحمل، وتنقص حالة الشحن بمقدار التيار في زمن الوصلة على سعة الخلية المعلنة.",
      "The recording the two discharge readings step: discharging is running at "+(c.dispI!=null?c.dispI.toFixed(1):"")+" A for 600 s, the ammeter shows the current and the voltmeter shows a terminal voltage of "+(c.dispV!=null?c.dispV.toFixed(2):"")+" V. Press Record reading and what is displayed is captured exactly as it stands into your table and the load is disconnected, and the state of charge falls by the current times the connection time over the stated capacity of the cell.")});
  }else if(c.hot){
    steps.push({id:"stage",txt:G(
      "خطوة إراحة الخلية: الخلية ساخنة وحرارتها "+Math.round(c.temp)+" °C من التفريغ العنيف، وجهدها وكثافتها يهبطان بسرعة غير خطية وأي قياس الآن يُستبعد. المس الخلية في المشهد فتتركها ترتاح حتى تبرد قبل أي قياس جديد، ثم أعد التيارات التي فُسدت وهي ساخنة بتفريغ هادئ.",
      "The resting the cell step: the cell is hot, its temperature "+Math.round(c.temp)+" °C from the violent discharge, and its voltage and density fall fast and nonlinearly, and any run now is excluded. Touch the cell in the scene and let it rest until it cools before any new run, then repeat the currents that were spoiled while it was hot with a gentle discharge.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة ضبط التيار وتوصيل الحمل: حالة الشحن "+Math.round(c.soc*100)+" بالمئة وقياساتك المحسوبة "+sn.counted+" بتيارات مميزة "+sn.distinct+". اسحب ممسحة الحمل في المشهد حتى التيار الهادئ الذي تريده، 0.5 أو 1.0 أو 1.5 أو 2.0 أو 2.5 A، ثم اضغط ذراع مفتاح السكين فيبدأ التفريغ. غيّر التيار من قياس لآخر حتى تتوزع نقاط رسمك على مدى التيارات كله، واحذر الموضع الأحمر 4.0 A فهو يسخن الخلية ويفسد القياس.",
      "The setting the current and connecting the load step: the state of charge is "+Math.round(c.soc*100)+" percent and your counted runs are "+sn.counted+" at distinct currents "+sn.distinct+". Drag the load wiper in the scene to the gentle current you want, 0.5, 1.0, 1.5, 2.0 or 2.5 A, then press the knife switch arm and the discharge starts. Change the current from run to run so the points of your graph spread across the whole current range, and beware the red 4.0 A position, for it heats the cell and spoils the run.")});
  }
  if(lastRej78){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName78(lastRej78.gate)+". "+gateRemedy78(lastRej78.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName78(lastRej78.gate)+". "+gateRemedy78(lastRej78.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك على الخلية المركبة "+"ABC"[c.cur]+": سجلت "+sn.total+" قياسًا، منها "+sn.counted+" محسوب بتيارات مميزة "+sn.distinct+" و"+sn.excluded+" مستبعد، والاستخراج يحتاج 4 قياسات محسوبة بأربعة تيارات مختلفة على الخلية نفسها، واستخراجك "+(sn.ok?"محسوب من قياساتك":"لم يفتح بعد")+"، وإعادة الشحن "+(sn.recharged?"موثقة بقراءتي ما بعد الشحن":"لم تكتمل بعد")+". وإكمال أي خلية من الثلاث يحقق هدف التجربة.",
    "Your progress on the fitted cell "+"ABC"[c.cur]+": you have recorded "+sn.total+" runs, of which "+sn.counted+" are counted at distinct currents "+sn.distinct+" and "+sn.excluded+" excluded, and the extraction needs 4 counted runs at four different currents on the one cell, and your extraction is "+(sn.ok?"computed from your runs":"not open yet")+", and the recharge is "+(sn.recharged?"documented with the two post-charge readings":"not complete yet")+". Completing any one of the three cells achieves the aim of the experiment.")});
  if(sn.total){
    steps.push({id:"table",txt:G(
      "عندك "+sn.total+" قياس مسجل على الخلية المركبة: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف: التيار والجهد الطرفي كما قرأتهما من الشاشتين، وحالة الشحن بعد القياس، وحالة القياس. هبوط الجهد الطرفي كلما زاد التيار هو خط الجهد ضد التيار نفسه قبل رسمه، والصف المستبعد يسمّي الجدول سببه بعينه: التسجيل والخلية ساخنة.",
      "You have "+sn.total+" recorded runs on the fitted cell: open the Table panel from the tools rail and review every row: the current and terminal voltage as you read them from the two displays, the state of charge after the run, and the status of the run. The fall of the terminal voltage as the current rises is the voltage against current line itself before it is plotted, and the table names the exact cause of an excluded row: recording while the cell was hot.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قياسات الخلية المركبة: قراءتاك الابتدائيتان للكثافة والجهد، وكل صف فيه التيار والجهد الطرفي وحالة الشحن بعد القياس وحالة القياس محسوبًا أو مستبعدًا وسبب الاستبعاد، وقراءتا ما بعد الشحن عند اكتمالهما. لا يوجد ما تكتبه بيدك: قراءتا الشاشتين كما تعرضان لحظة التسجيل هما القياس نفسه.",
      "The Table panel in the tools rail gathers the runs of the fitted cell: your two initial density and voltage readings, and every row carries the current, the terminal voltage, the state of charge after the run and the status of the run, counted or excluded and the cause of the exclusion, and the two post-charge readings when they are complete. There is nothing to type: the readings of the two displays as they show at the instant of recording are the measurement itself.")});
  }
  steps.push({id:"verdict",txt:sn.ok?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: نقاط جهدك الطرفي ضد التيار على خطها المستقيم، وميل الخط وسالبه وهو المقاومة الداخلية، ومقطعه عند التيار صفر وهو القوة الدافعة، ونسبة خطئك عن المقبولة 2.05 V. لاحظ أن المقطع أعلى من كل جهد قسته تحت الحمل، لأن السقوط الداخلي يختفي عنده وحده.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your numbers: your terminal voltage points against the current on their straight line, the slope of the line and its negative, which is the internal resistance, its intercept at zero current, which is the EMF, and your percentage error against the accepted 2.05 V. Note that the intercept is higher than every voltage you measured under load, because the internal drop vanishes there alone.")
    :G(
    "لوحة الرسم والاستخراج ترسم الجهد الطرفي ضد تيار التفريغ من قياساتك وتحسب ميل الخط ومقطعه متى اكتملت 4 قياسات محسوبة بأربعة تيارات مختلفة، لكنها مقفلة قبل ذلك وتسمّي ما ينقصك، لأن مقطع خط من نقطة أو نقطتين ليس قياسًا لقوة دافعة.",
    "The graph and extraction panel plots the terminal voltage against the discharge current from your runs and computes the slope of the line and its intercept once 4 counted runs at four different currents are complete, but it is locked before that and names what you are missing, because the intercept of a line from one or two points is not a measurement of an electromotive force.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :(sn.ok&&sn.recharged)?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من قياساتك أنت.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own runs.")
    :sn.ok?G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين تكتمل دورة المركم: أعد شحن الخلية بلمس الشاحن حتى تبلغ حالة الشحن 85 بالمئة على الأقل، ثم قس الكثافة والجهد بعد الشحن وسجّلهما، واضغط زر الإنهاء من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when the accumulator cycle is complete: recharge the cell by touching the charger until the state of charge reaches at least 85 percent, then measure the density and voltage after charging and record them, and press the finish button from that panel.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين يكتمل الاستخراج بأربعة قياسات محسوبة مختلفة التيار وتُعاد إعادة الشحن وتوثيقها، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when the extraction is complete with four counted runs at different currents and the recharge is done and documented, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId78(sn){
  if(sn.finished)return "finish";
  if(sn.ok&&sn.recharged)return "finish";
  if(lastRej78)return "reject";
  return "stage";
}
function sig78(sn){
  return [sn.c.cur,sn.c.phase,sn.c.measuring?1:0,sn.c.connected?1:0,sn.c.hot?1:0,
    Math.round(sn.c.soc*100),sn.total,sn.counted,sn.distinct,sn.excluded,
    sn.ok?1:0,sn.recharged?1:0,sn.finished?1:0,rejSeq78].join("|");
}
function scheduleGuide78(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide78(false);});
}
function renderGuide78(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap78();if(!sn)return;
  var sg=sig78(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps78(sn),act=activeId78(sn),actIx=0;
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
  var rb=document.getElementById("fs78OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide78(dir){
  var sn=snap78();if(!sn)return;
  var steps=steps78(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide78(true);
}
function openGuide78(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide78(true);
}
function closeGuide78(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide78(true);
}
function toggleGuide78(){
  if(!gEls)return;
  if(gOpen)closeGuide78("rail");else openGuide78();
}
function openPanel78(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip78(centre,shell){
  var strip=document.createElement("div");strip.className="fs78g-strip";strip.id="fs78Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs78g-img";
  var main=document.createElement("div");main.className="fs78g-main";
  var head=document.createElement("div");head.className="fs78g-head";
  var title=document.createElement("b");title.className="fs78g-title";
  var count=document.createElement("span");count.className="fs78g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs78g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs78g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs78g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs78g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs78g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs78g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs78g-btn fs78g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs78g-scrim";
  scrim.addEventListener("click",function(){closeGuide78("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide78(-1);});
  next.addEventListener("click",function(){navGuide78(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide78(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel78();});
  close.addEventListener("click",function(){closeGuide78("button");});
}
function ensureGuide78(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[78])return;
  var shell=document.querySelector("#expStage .fs78-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs78OrbiBtn");
  if(rb&&!rb.getAttribute("data-g78")){
    rb.setAttribute("data-g78","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide78();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs78-centre");
  if(centre&&!centre.querySelector("#fs78Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip78(centre,shell);
    renderGuide78(true);
  }
  var stEl=document.getElementById("laState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide78();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#laRec"))return;
  var sn0=snap78();if(!sn0)return;
  var preSig=stateSig78(sn0.s);
  var predicted=sn0.finished?null:gateOf78(sn0.s);
  setTimeout(function(){
    var sn1=snap78();if(!sn1)return;
    if(stateSig78(sn1.s)!==preSig){
      if(lastRej78){lastRej78=null;rejSeq78++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej78={gate:predicted,t:Date.now()};rejSeq78++;
    }
    else if(lastRej78){lastRej78=null;rejSeq78++;}
    scheduleGuide78();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide78();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide78();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide78("escape");
});
try{ensureGuide78();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG78=applyLang;
    applyLang=function(l){
      var r=prevLangG78.apply(this,arguments);
      try{gSig="";ensureGuide78();renderGuide78(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
