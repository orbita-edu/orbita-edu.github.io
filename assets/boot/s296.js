
"use strict";
/* =====================================================================
   Exp 16 ONLY (Lab System V2, twenty-third conversion): Orbi
   inside the lab. The compact Orbi entry in the workspace rail
   now opens a guidance strip instead of jumping straight to the
   chat panel. The strip shows ONE step at a time, and every step
   text is generated at render time from the live state of this
   bench alone: which capacitor sample is fitted, which position
   the changeover lever is in, the voltage standing on the
   voltmeter, the stopwatch's experiment time and whether it is
   running, the learner's own recorded rows for the fitted
   sample with their voltage span, whether the extraction is
   open, and the gate name of the last record press the bench
   refused (predicted from the bench state at the press itself,
   by the module's own gate mirror, and confirmed by the
   recorded rows not changing). Nothing here writes to the
   bench: opening, navigating and closing the strip only read
   state, so the bench snapshot is untouched by the strip (the
   only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: the time constant
   and capacitance of each sample are the unknowns of this
   experiment until the bench's own extraction reveals them, so
   the strip never names them and never says how close a result
   is to them; the only values it repeats are the ones the bench
   itself states openly (the stated resistance and supply
   voltage, the voltage standing on the voltmeter display, the
   stopwatch time, and the learner's own recorded rows and
   counts). The free-ask button opens the existing Orbi panel
   (the same shared conversation, whose bench-context answers
   read this same bench through the platform's live harvest),
   and guidance usage is logged on the session like other lab
   events. Only experiment 16 is affected; every other bench
   keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej16=null,rejSeq16=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess16(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===16&&s.bench&&Array.isArray(s.rows))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess16();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf16(rows,R){
  try{
    if(window.ORB_LAB_16&&typeof window.ORB_LAB_16.extract==="function")return window.ORB_LAB_16.extract(rows,R);
  }catch(e){}
  return {ok:false};
}
function calcOf16(b){
  try{
    if(window.ORB_LAB_16&&typeof window.ORB_LAB_16.calc==="function")return window.ORB_LAB_16.calc(b);
  }catch(e){}
  return null;
}
function gateOf16(s){
  try{
    if(window.ORB_LAB_16&&typeof window.ORB_LAB_16.gateKey==="function")return window.ORB_LAB_16.gateKey(s);
  }catch(e){}
  return null;
}
function rowsSig16(s){
  var sets=(s.bench.rowsSet&&s.bench.rowsSet.length===3)?s.bench.rowsSet:[s.rows];
  return sets.map(function(rw){return JSON.stringify(rw);}).join("|");
}
function snap16(){
  var s=sess16();if(!s)return null;
  var b=s.bench,rows=s.rows,c=calcOf16(b);
  var sets=(b.rowsSet&&b.rowsSet.length===3)?b.rowsSet:[s.rows,[],[]];
  var mxV=0,mnV=null;
  rows.forEach(function(r){mxV=Math.max(mxV,r.V);mnV=mnV===null?r.V:Math.min(mnV,r.V);});
  var swT=0,running=false;
  try{if(s.sw){swT=s.sw.value();running=!!s.sw.isRunning();}}catch(e){}
  return {s:s,b:b,rows:rows,c:c,finished:!!s.finished,
    lever:b.lever,ix:b.capIx||0,swT:swT,running:running,
    mxV:mxV,mnV:mnV,exFit:exOf16(rows,b.R),
    doneCount:sets.filter(function(rw){return exOf16(rw,b.R).ok;}).length};
}
function gateName16(k){
  if(k==="lever")return G("بوابة وضع الذراع (التسجيل مرفوض والذراع على الشحن: المكثف موصول بالمصدر في هذا الوضع فلا يوجد تفريغ يُقاس، والتوقيت والتسجيل لا يعملان إلا على وضع التفريغ)","the lever position gate (recording is refused with the lever on CHARGE: in this position the capacitor is connected to the supply, so there is no discharge to measure, and timing and recording work only on DISCHARGE)");
  if(k==="notime")return G("بوابة بدء التفريغ (زمن ساعة الإيقاف لم يتجاوز 0.05 ثانية من زمن التجربة: لم يبدأ تفريغ يُقاس بعد، أو لم يهبط الجهد بعد)","the discharge start gate (the stopwatch time has not passed 0.05 experiment seconds: no measurable discharge has begun yet, or the voltage has not fallen yet)");
  if(k==="timeorder")return G("بوابة ترتيب الأزمنة (زمن الصف الجديد ليس بعد زمن الصف السابق: الصفوف أزواج من زمن وجهد على منحنى تفريغ واحد متقدم، فلا يصح أن يرجع زمن صف إلى الوراء)","the time order gate (the new row's time is not later than the previous row's time: the rows are pairs of time and voltage on one advancing discharge curve, so a row's time cannot go backwards)");
  if(k==="vfloor")return G("بوابة حد الجهد الأدنى (الجهد المعروض على الفولتميتر 0.6 فولت أو أقل: عند هذا الصغر تبتلع خطوة عرض واحدة 0.1 فولت لوغاريتم الجهد، فلا تُقرأ القراءة بصدق ولا يصح أن تدخل رسم الاستخراج)","the minimum voltage gate (the voltage shown on the voltmeter is 0.6 V or less: at that small size a single 0.1 V display step swallows the logarithm of the voltage, so the reading cannot be read honestly and must not enter the extraction graph)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy16(k){
  if(k==="lever")return G("العلاج إجرائي: المس لوحة ذراع التحويل في المشهد لقلبها إلى وضع التفريغ DISCHARGE، ثم اضغط بدء التفريغ وسجّل.","The remedy is procedural: tap the changeover lever plate in the scene to flip it to DISCHARGE, then press Start the discharge and record.");
  if(k==="notime")return G("العلاج إجرائي: اضغط «بدء التفريغ» واترك الجهد يهبط قليلًا على شاشة الفولتميتر، ثم اضغط «تسجيل الصف».","The remedy is procedural: press Start the discharge and let the voltage fall a little on the voltmeter's display, then press Record row.");
  if(k==="timeorder")return G("العلاج إجرائي: اترك التفريغ يتقدم حتى يتجاوز زمن الساعة زمن آخر صف سجلته، ثم سجّل الصف الجديد.","The remedy is procedural: let the discharge advance until the stopwatch time passes the time of your last recorded row, then record the new row.");
  if(k==="vfloor")return G("العلاج إجرائي: هذه اللحظة فاتت على التسجيل الصادق؛ في تشغيل قادم سجّل صفوفك في لحظات أبكر من التفريغ، وكثّفها في البداية حيث يتغير الجهد بسرعة.","The remedy is procedural: this moment has passed for honest recording; in a coming run, record your rows at earlier moments of the discharge, and keep them dense at the start, where the voltage changes fastest.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps16(sn){
  var steps=[];
  steps.push({id:"overview",txt:G(
    "هذه منصة شحن وتفريغ المكثف: مصدر ثابت 12 فولت، وذراع تحويل بموضعين (شحن وتفريغ)، ومقاومة تفريغ معلنة، وعينة مكثف مجهولة السعة، وفولتميتر رقمي عبر المكثف، وساعة إيقاف تعرض زمن التجربة بمقياس خمسة أضعاف. تشحن المكثف إلى جهد المصدر ثم تفرغه عبر المقاومة وتقرأ جهده وهو يهبط أسيًا، والاستخراج يأخذ الثابت الزمني من ميل خط لوغاريتم الجهد مقابل الزمن، فتأتي السعة بقسمة الثابت الزمني على المقاومة المعلنة. على الصينية ثلاث عينات بسعات مخفية، ولكل عينة عملها المحفوظ على حدة.",
    "This is the capacitor charge and discharge bench: a fixed 12 V supply, a two position changeover lever (charge and discharge), a stated discharge resistor, a capacitor sample of unknown capacitance, a digital voltmeter across the capacitor, and a stopwatch displaying experiment time at five times scale. You charge the capacitor to the supply voltage, then discharge it through the resistor and read its voltage as it falls exponentially, and the extraction takes the time constant from the slope of the line of the logarithm of the voltage against time, so the capacitance comes from dividing the time constant by the stated resistance. On the tray sit three samples of hidden capacitances, each keeping its own work separately.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: صفوف العينة المركبة "+sn.rows.length+" كما تركتها، وعيناتك المكتملة "+sn.doneCount+" من ثلاث. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: the rows of the fitted sample are "+sn.rows.length+", as you left them, and your completed samples are "+sn.doneCount+" of three. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.lever!=="dis"){
    steps.push({id:"stage",txt:G(
      "خطوة قلب الذراع: الذراع الآن على وضع الشحن CHARGE والمكثف موصول بالمصدر"+(sn.c&&sn.c.dispV>=11.95?" وجهده عند جهد المصدر المعلن 12.0 V كاملًا":" وجهده يرتفع نحو جهد المصدر (المعروض الآن "+(sn.c?sn.c.dispV.toFixed(1):"?")+" V)")+". المس لوحة ذراع التحويل في المشهد لقلبها إلى وضع التفريغ DISCHARGE، فينفصل المكثف عن المصدر ويتصل عبر مقاومة التفريغ، ثم اضغط «بدء التفريغ».",
      "The lever flip step: the lever is now on CHARGE and the capacitor is connected to the supply"+(sn.c&&sn.c.dispV>=11.95?", with its voltage at the full stated supply voltage of 12.0 V":", with its voltage rising toward the supply voltage (what stands now is "+(sn.c?sn.c.dispV.toFixed(1):"?")+" V)")+". Tap the changeover lever plate in the scene to flip it to DISCHARGE, and the capacitor is disconnected from the supply and connected across the discharge resistor, then press Start the discharge.")});
  }else if(sn.exFit.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الاستخراج: العينة المركبة "+(sn.ix+1)+" اكتملت صفوفها وامتداد جهدها، ورسمها واستخراجها مفتوحان من أرقامك. افتح لوحة «الرسم والاستخراج» واقرأ ميل خطك وثابتك الزمني وسعتك المستخرجة وقارنها بالمقبولة.",
      "The extraction step: the fitted sample "+(sn.ix+1)+" has its rows and its voltage span complete, and its graph and extraction are open from your numbers. Open the Graph and extraction panel and read your slope, your time constant and your extracted capacitance, and compare it with the accepted one.")});
  }else if(!sn.running&&sn.swT<=0.05){
    steps.push({id:"stage",txt:G(
      "خطوة بدء التفريغ: الذراع على التفريغ والمكثف مشحون"+(sn.b.vAnchor<11.95?" جزئيًا إلى "+sn.b.vAnchor.toFixed(1)+" V":" إلى جهد المصدر المعلن")+". اضغط «بدء التفريغ» فيبدأ الهبوط وتعمل ساعة الإيقاف معًا بزمن التجربة، ثم سجّل صفوفك في لحظات تختارها وأنت تنزل بالجهد.",
      "The discharge start step: the lever is on DISCHARGE and the capacitor is charged"+(sn.b.vAnchor<11.95?" partly, to "+sn.b.vAnchor.toFixed(1)+" V":" to the stated supply voltage")+". Press Start the discharge and the fall and the stopwatch begin together in experiment time, then record your rows at moments you choose as the voltage falls.")});
  }else if(sn.running){
    steps.push({id:"stage",txt:G(
      "خطوة التسجيل أثناء الهبوط: التفريغ جارٍ وزمن التجربة الآن "+sn.swT.toFixed(1)+" ثانية والجهد المعروض "+(sn.c?sn.c.dispV.toFixed(1):"?")+" V، وعندك "+sn.rows.length+" من 7 صفوف مطلوبة على الأقل"+(sn.rows.length?"، أعلى جهد مسجل "+sn.mxV.toFixed(1)+" V وأقل جهد "+(sn.mnV===null?"":sn.mnV.toFixed(1))+" V":"")+". اضغط «تسجيل الصف» في لحظات تختارها، بكثافة في البداية حيث يتغير الجهد بسرعة، حتى تمتد صفوفك من 10 V فأعلى إلى 3 V فأقل، وتذكّر أن التسجيل يقف عند جهد معروض 0.6 V.",
      "The recording step during the fall: the discharge is running, experiment time is now "+sn.swT.toFixed(1)+" s and the displayed voltage is "+(sn.c?sn.c.dispV.toFixed(1):"?")+" V, and you have "+sn.rows.length+" of the at least 7 rows required"+(sn.rows.length?", with a highest recorded voltage of "+sn.mxV.toFixed(1)+" V and a lowest of "+(sn.mnV===null?"":sn.mnV.toFixed(1))+" V":"")+". Press Record row at moments you choose, densely at the start, where the voltage changes fastest, until your rows span from 10 V or more down to 3 V or less, and remember that recording stops at a displayed voltage of 0.6 V.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة الاستئناف: التفريغ متوقف مؤقتًا عند زمن تجربة "+sn.swT.toFixed(1)+" ثانية والجهد المعروض "+(sn.c?sn.c.dispV.toFixed(1):"?")+" V، وعندك "+sn.rows.length+" صفوف. اضغط «استئناف التفريغ» ليكمل المكثف هبوط جهده، ثم واصل التسجيل حتى تكتمل 7 صفوف ممتدة من 10 V فأعلى إلى 3 V فأقل.",
      "The resume step: the discharge is paused at an experiment time of "+sn.swT.toFixed(1)+" s with a displayed voltage of "+(sn.c?sn.c.dispV.toFixed(1):"?")+" V, and you have "+sn.rows.length+" rows. Press Resume the discharge so the capacitor keeps losing voltage, then keep recording until 7 rows spanning from 10 V or more down to 3 V or less are complete.")});
  }
  if(lastRej16){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل جدولك، والسبب هو سبب البوابة نفسها: "+gateName16(lastRej16.gate)+". "+gateRemedy16(lastRej16.gate),
      "The last press did not enter your table, and the reason is the gate's own: "+gateName16(lastRej16.gate)+". "+gateRemedy16(lastRej16.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: للعينة المركبة "+(sn.ix+1)+" عندك "+sn.rows.length+" صفوف"+(sn.rows.length?" ممتدة من "+sn.mxV.toFixed(1)+" V إلى "+(sn.mnV===null?"":sn.mnV.toFixed(1))+" V":"")+"، وعيناتك المكتملة "+sn.doneCount+" من ثلاث (واحدة تكفي للإنهاء)، والاستخراج "+(sn.exFit.ok?"مفتوح من قراءاتك":"مقفول حتى تكتمل 7 صفوف ممتدة من 10 V فأعلى إلى 3 V فأقل للعينة المركبة")+".",
    "Your progress: for the fitted sample "+(sn.ix+1)+" you have "+sn.rows.length+" rows"+(sn.rows.length?" spanning from "+sn.mxV.toFixed(1)+" V to "+(sn.mnV===null?"":sn.mnV.toFixed(1))+" V":"")+", your completed samples are "+sn.doneCount+" of three (one is enough to finish), and the extraction is "+(sn.exFit.ok?"open from your readings":"locked until 7 rows spanning from 10 V or more down to 3 V or less are complete for the fitted sample")+".")});
  if(sn.rows.length){
    steps.push({id:"table",txt:G(
      "عندك "+sn.rows.length+" صفوف في جدول العينة المركبة: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف بزمنه وجهده ولوغاريتمه كما التُقط من الساعة والفولتميتر، واحذف أي صف من زر حذفه إن كانت لحظته مشكوكًا فيها ثم أعد قياسه. تذكّر أن لكل عينة جدولها الخاص، فصفوف العينات الأخرى محفوظة في جداولها ولا تختلط بهذا الجدول، وأن قلب الذراع إلى الشحن يمسح صفوف التشغيل الجاري وحده.",
      "You have "+sn.rows.length+" rows in the table of the fitted sample: open the Table panel from the tools rail and review every row with its time, voltage and logarithm exactly as captured from the stopwatch and the voltmeter, deleting any row from its delete button if its moment is doubtful, then measure it again. Remember that each sample has its own table, so the rows of the other samples are kept in their own tables and never mix into this one, and that flipping the lever to CHARGE clears the rows of the current run only.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع جدول العينة المركبة: زمن التجربة لكل صف كما عرضته ساعة الإيقاف، والجهد كما عرضه الفولتميتر، ولوغاريتمه الطبيعي المحسوب منه، ولكل صف زر حذف. لا يوجد ما تكتبه بيدك: زر التسجيل يلتقط ما يقف على الساعة والشاشة كما هو في لحظة ضغطه.",
      "The Table panel in the tools rail gathers the table of the fitted sample: the experiment time of every row as the stopwatch displayed it, the voltage as the voltmeter displayed it, and its computed natural logarithm, with a delete button for every row. There is nothing to type: the record button captures what stands on the stopwatch and the display exactly as it is at the moment of the press.")});
  }
  steps.push({id:"extract",txt:sn.exFit.ok?G(
    "استخراجك مفتوح من قراءاتك: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: ميل خط أفضل مطابقة للوغاريتم الجهد مقابل الزمن من صفوفك، والثابت الزمني بسالب مقلوب الميل، وسعتك المستخرجة بقسمة الثابت الزمني على المقاومة المعلنة، والسعة المقبولة للعينة تُكشف هناك مع نسبة خطئك ودرجتك.",
    "Your extraction is open from your readings: open the Graph and extraction panel and read it with your numbers: the slope of the best fit line of the logarithm of the voltage against time from your rows, the time constant as minus the reciprocal of the slope, your extracted capacitance from dividing the time constant by the stated resistance, and the accepted capacitance of the sample revealed there with your percentage error and your score.")
    :G(
    "الرسم والاستخراج مقفولان حتى تكتمل للعينة المركبة 7 صفوف على الأقل تمتد من جهد 10 V فأعلى إلى 3 V فأقل: ميل مبني على صفوف قليلة أو على طرف واحد من المنحنى يرتكز كليًا على تقريبات عرض الفولتميتر عند دقته 0.1 V، وامتداد الصفوف على المنحنى كله يوزّع أثر هذا التقريب. وكل ذلك يُحسَب من قراءاتك أنت داخل لوحة الاستخراج عندما تفتح.",
    "The graph and extraction are locked until at least 7 rows spanning from a voltage of 10 V or more down to 3 V or less are complete for the fitted sample: a slope built on few rows, or on one end of the curve, rests entirely on the roundings of the voltmeter display at its 0.1 V resolution, and rows spread over the whole curve share out the effect of that rounding. All of it is computed from your own readings inside the extraction panel when it opens.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.doneCount>0?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» في استخراج العينة المكتملة، فجداولك واستخراجك ودرجتك تُحفَظ من قراءاتك أنت.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in the extraction of the completed sample, for your tables, extraction and score are saved from your own readings.")
    :G(
    "زر الإنهاء يظهر داخل الاستخراج حين تكتمل عينة واحدة بصفوفها السبعة وامتداد جهدها، فأكمل ما تبقى واضغطه من لوحة الاستخراج.",
    "The finish button appears inside the extraction when one sample is complete with its seven rows and its voltage span, so complete what remains and press it from the extraction panel.")});
  return steps;
}
function activeId16(sn){
  if(sn.finished)return "finish";
  if(sn.exFit.ok||sn.doneCount>0)return "finish";
  if(lastRej16)return "reject";
  return "stage";
}
function sig16(sn){
  return [sn.ix,sn.lever,sn.rows.length,sn.doneCount,
    sn.exFit.ok?1:0,sn.finished?1:0,rejSeq16,sn.running?1:0,
    sn.c?sn.c.dispV:"",sn.mxV.toFixed(1),sn.mnV===null?"-":sn.mnV.toFixed(1)].join("|");
}
function scheduleGuide16(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide16(false);});
}
function renderGuide16(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap16();if(!sn)return;
  var sg=sig16(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps16(sn),act=activeId16(sn),actIx=0;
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
  var rb=document.getElementById("fs16OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide16(dir){
  var sn=snap16();if(!sn)return;
  var steps=steps16(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide16(true);
}
function openGuide16(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide16(true);
}
function closeGuide16(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide16(true);
}
function toggleGuide16(){
  if(!gEls)return;
  if(gOpen)closeGuide16("rail");else openGuide16();
}
function openPanel16(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:922,button:0}));}catch(e){}
  });
}
function buildStrip16(centre,shell){
  var strip=document.createElement("div");strip.className="fs16g-strip";strip.id="fs16Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs16g-img";
  var main=document.createElement("div");main.className="fs16g-main";
  var head=document.createElement("div");head.className="fs16g-head";
  var title=document.createElement("b");title.className="fs16g-title";
  var count=document.createElement("span");count.className="fs16g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs16g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs16g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs16g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs16g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs16g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs16g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs16g-btn fs16g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs16g-scrim";
  scrim.addEventListener("click",function(){closeGuide16("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide16(-1);});
  next.addEventListener("click",function(){navGuide16(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide16(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel16();});
  close.addEventListener("click",function(){closeGuide16("button");});
}
function ensureGuide16(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[16])return;
  var shell=document.querySelector("#expStage .fs16-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs16OrbiBtn");
  if(rb&&!rb.getAttribute("data-g16")){
    rb.setAttribute("data-g16","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide16();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs16-centre");
  if(centre&&!centre.querySelector("#fs16Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip16(centre,shell);
    renderGuide16(true);
  }
  var stEl=document.getElementById("rcState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide16();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#rcRecord"))return;
  var sn0=snap16();if(!sn0)return;
  var preSig=rowsSig16(sn0.s);
  var predicted=sn0.finished?null:gateOf16(sn0.s);
  setTimeout(function(){
    var sn1=snap16();if(!sn1)return;
    if(rowsSig16(sn1.s)!==preSig){
      if(lastRej16){lastRej16=null;rejSeq16++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej16={gate:predicted,t:Date.now()};rejSeq16++;
    }
    else if(lastRej16){lastRej16=null;rejSeq16++;}
    scheduleGuide16();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide16();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide16();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide16("escape");
});
try{ensureGuide16();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG16=applyLang;
    applyLang=function(l){
      var r=prevLangG16.apply(this,arguments);
      try{gSig="";ensureGuide16();renderGuide16(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
