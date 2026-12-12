
"use strict";
/* =====================================================================
   Exp 11 ONLY (Lab System V2, twenty-first conversion): Orbi
   inside the lab. The compact Orbi entry in the workspace rail
   now opens a guidance strip instead of jumping straight to the
   chat panel. The strip shows ONE step at a time, and every step
   text is generated at render time from the live state of this
   bench alone: whether the supply stands on, which sample is
   fitted, the ammeter range in use, the pair standing on the two
   displays, the learner's own recorded rows for the fitted
   sample and their spread over the measurement range, whether
   the extraction is open, and the gate name of the last record
   press the bench refused (predicted from the bench state at
   the press itself, by the bench's own gate conditions, and
   confirmed by the recorded rows not changing). Nothing here
   writes to the bench: opening, navigating and closing the
   strip only read state, so the bench snapshot is untouched by
   the strip (the only writes are the guidance usage events
   appended to session.guideLog, beside the bench state, never
   inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: the true
   resistances of the three samples are the unknowns of this
   experiment until the bench's own extraction reveals them, so
   the strip never names them and never says how close a result
   is to them; the only values it repeats are the ones the bench
   itself states openly (the supply setting and the rheostat
   position the learner set, the pair standing on the two
   displays, and the learner's own recorded rows and counts).
   The free-ask button opens the existing Orbi panel (the same
   shared conversation, whose bench-context answers read this
   same bench through the platform's live harvest), and guidance
   usage is logged on the session like other lab events. Only
   experiment 11 is affected; every other bench keeps its
   existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej11=null,rejSeq11=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess11(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===11&&s.bench&&Array.isArray(s.rows))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess11();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf11(rows){
  try{
    if(window.ORB_LAB_11&&typeof window.ORB_LAB_11.extract==="function")return window.ORB_LAB_11.extract(rows);
  }catch(e){}
  return {ok:false};
}
function calcOf11(b){
  try{
    if(window.ORB_LAB_11&&typeof window.ORB_LAB_11.calc==="function")return window.ORB_LAB_11.calc(b);
  }catch(e){}
  return null;
}
function rowsSig11(s){
  var sets=(s.bench.rowsSet&&s.bench.rowsSet.length===3)?s.bench.rowsSet:[s.rows];
  return sets.map(function(rw){return rw.map(function(r){return r.V+","+r.I;}).join(";");}).join("|");
}
function snap11(){
  var s=sess11();if(!s)return null;
  var b=s.bench,rows=s.rows,c=calcOf11(b);
  var sets=(b.rowsSet&&b.rowsSet.length===3)?b.rowsSet:[s.rows,[],[]];
  return {s:s,b:b,rows:rows,c:c,finished:!!s.finished,
    on:!!b.swClosed,ix:b.sampleIx,range:b.range==="mA"?"mA":"A",
    hasLow:rows.some(function(r){return +r.V<=5;}),
    hasHigh:rows.some(function(r){return +r.V>=14;}),
    exFit:exOf11(rows),
    doneCount:sets.filter(function(rw){return exOf11(rw).ok;}).length};
}
function gateName11(k){
  if(k==="off")return G("بوابة التشغيل (التسجيل مرفوض والمصدر مطفأ: الدائرة مفتوحة والشاشات عند الصفر، فلا زوج حقيقيًا يمكن التقاطه)","the power gate (recording is refused while the supply is off: the circuit is open and the displays read zero, so no real pair can be captured)");
  if(k==="ol")return G("بوابة سقف المدى (الأميتر يعرض OL: التيار فوق سقف مدى الملي أمبير 500 mA، ولا قيمة معروضة يمكن تسجيلها فوق السقف)","the range ceiling gate (the ammeter shows OL: the current is above the milliamps range ceiling of 500 mA, and no displayed value can be recorded above the ceiling)");
  if(k==="floor")return G("بوابة حد التسجيل الأدنى (التيار المعروض أصغر من حد مداه: خطأ تقريب عرض الأميتر عند التيارات الصغيرة يهيمن على نسبة الجهد إلى التيار فيخرج الصف بعيدًا عن المقاومة الحقيقية)","the recording floor gate (the shown current is below the floor of its range: at small currents the ammeter's display rounding error dominates the ratio of voltage to current, so the row would land far from the true resistance)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy11(k){
  if(k==="off")return G("العلاج إجرائي: اضغط مفتاح التشغيل على واجهة المصدر لإكمال الدائرة، ثم اضبط البكرة والممسحة وسجّل.","The remedy is procedural: press the power switch on the front of the supply to complete the circuit, then set the knob and the wiper and record.");
  if(k==="ol")return G("العلاج إجرائي: أدر مفتاح مدى الأميتر الدوّار إلى مدى الأمبير A، ثم سجّل القراءة من جديد.","The remedy is procedural: turn the ammeter's rotary range switch to the amps range A, then record the reading afresh.");
  if(k==="floor")return G("العلاج إجرائي: ارفع جهد المصدر ببكرته أو قلّل مقاومة الريوستات بسحب ممسحته حتى يتجاوز التيار حد مداه (0.30 A في مدى الأمبير أو 0.020 A في مدى الملي أمبير)، أو بدّل إلى مدى الملي أمبير للتيارات الصغيرة، ثم سجّل.","The remedy is procedural: raise the supply voltage with its knob or lower the rheostat resistance by sliding its wiper until the current passes the floor of its range (0.30 A on the amps range or 0.020 A on the milliamps range), or switch to the milliamps range for small currents, then record.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps11(sn){
  var steps=[];
  steps.push({id:"overview",txt:G(
    "هذه منصة قانون أوم: دائرة تيار مستمر على التوالي فيها مصدر ببكرة جهد، وريوستات منزلق، وعينة مقاومة مجهولة القيمة على لوحة القياس، وفولتميتر عبر العينة وحدها وأميتر في الدائرة. كل صف تلتقطه هو الزوج الواقف على شاشتي العدادين في لحظته، ومقاومة العينة هي ميل خط جهدك مقابل تيارك المارّ بالأصل. على الصينية ثلاث عينات بقيم مخفية، ولكل عينة عملها المحفوظ على حدة.",
    "This is the Ohm's law bench: a DC series circuit with a supply with a voltage knob, a sliding rheostat, a resistor sample of hidden value on the measuring board, a voltmeter across the sample alone and an ammeter in the circuit. Every row you capture is the pair standing on the two meter displays at that instant, and the resistance of the sample is the slope of your voltage against current line through the origin. On the tray sit three samples of hidden values, each keeping its own work separately.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: قراءات العينة المركبة "+sn.rows.length+" كما تركتها، وعيناتك المكتملة "+sn.doneCount+" من ثلاث. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: the readings of the fitted sample are "+sn.rows.length+", as you left them, and your completed samples are "+sn.doneCount+" of three. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(!sn.on){
    steps.push({id:"stage",txt:G(
      "خطوة التشغيل أولًا: المصدر مطفأ والدائرة مفتوحة، فالشاشتان عند الصفر مهما ضبطت البكرة والممسحة، والتسجيل متوقف. اضغط مفتاح التشغيل على واجهة المصدر في المشهد لإكمال الدائرة.",
      "The switch-on step first: the supply is off and the circuit is open, so both displays read zero whatever you set the knob and the wiper to, and recording is paused. Press the power switch on the front of the supply in the scene to complete the circuit.")});
  }else if(sn.exFit.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الاستخراج: العينة المركبة "+(sn.ix+1)+" اكتملت قراءاتها وتوزيعها، واستخراجها مفتوح من أرقامك. افتح لوحة الرسم والاستخراج واقرأ ميل خطك ومقاومتك المستخرجة والقيمة المقبولة التي تُكشف هناك ونسبة خطئك.",
      "The extraction step: the fitted sample "+(sn.ix+1)+" has its readings and their spread complete, and its extraction is open from your numbers. Open the graph and extraction panel and read the slope of your line, your extracted resistance, the accepted value revealed there and your percentage error.")});
  }else if(sn.rows.length>=6&&!(sn.hasLow&&sn.hasHigh)){
    steps.push({id:"stage",txt:G(
      "خطوة توزيع المدى: عندك "+sn.rows.length+" قراءات للعينة المركبة، لكن الاستخراج يحتاج توزيع الجهود على مدى القياس كله، والناقص الآن هو "+(!sn.hasLow&&!sn.hasHigh?"قراءة عند 5 V أو أقل وقراءة عند 14 V أو أكثر":!sn.hasLow?"قراءة عند 5 V أو أقل على الفولتميتر":"قراءة عند 14 V أو أكثر على الفولتميتر")+". للقراءة المنخفضة اخفض البكرة وارفع الريوستات مع بقاء التيار فوق حد مداه (ومدى الملي أمبير صديق التيارات الصغيرة)، وللمرتفعة ارفع البكرة إلى آخرها وانزّل الممسحة إلى الصفر.",
      "The range spread step: you have "+sn.rows.length+" readings for the fitted sample, but the extraction needs the voltages spread over the whole measurement range, and what is missing now is "+(!sn.hasLow&&!sn.hasHigh?"a reading at 5 V or less and a reading at 14 V or more":!sn.hasLow?"a reading at 5 V or less on the voltmeter":"a reading at 14 V or more on the voltmeter")+". For the low reading, lower the knob and raise the rheostat while keeping the current above the floor of its range (and the milliamps range is the friend of small currents); for the high one, raise the knob to its end and slide the wiper down to zero.")});
  }else if(sn.c&&(sn.c.Iol||sn.c.dispI<sn.c.floor)){
    steps.push({id:"stage",txt:G(
      "خطوة ضبط الإعداد قبل التسجيل: الإعداد الواقف الآن لا يُسجَّل، لأن "+(sn.c.Iol?"الأميتر يعرض OL فوق سقف مدى الملي أمبير":"التيار المعروض أصغر من حد التسجيل الأدنى لمداه")+". "+gateRemedy11(sn.c.Iol?"ol":"floor"),
      "The setting adjustment step before recording: the standing setting now cannot be recorded, because "+(sn.c.Iol?"the ammeter shows OL above the milliamps range ceiling":"the shown current is below the recording floor of its range")+". "+gateRemedy11(sn.c.Iol?"ol":"floor"))});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة الالتقاط: الدائرة تعمل على العينة "+(sn.ix+1)+" والمعروض الآن على الفولتميتر "+(sn.c?sn.c.dispV.toFixed(1):"?")+" V وعلى الأميتر "+(sn.c?(sn.c.Iol?"OL":sn.c.iText+" "+sn.c.iUnit):"?")+" في مدى "+sn.range+". اضغط زر تسجيل القراءة أسفل المشهد فيلتقط هذا الزوج كما يقف في جدولك وتظهر نقطته على الرسم، ثم غيّر البكرة أو الممسحة وكرر حتى ست قراءات موزعة على المدى.",
      "The capture step: the circuit is on, on sample "+(sn.ix+1)+", and what stands now on the voltmeter is "+(sn.c?sn.c.dispV.toFixed(1):"?")+" V and on the ammeter "+(sn.c?(sn.c.Iol?"OL":sn.c.iText+" "+sn.c.iUnit):"?")+" on the "+sn.range+" range. Press the Record reading button below the scene and it captures this pair exactly as it stands into your table, with its point appearing on the graph; then change the knob or the wiper and repeat up to six readings spread over the range.")});
  }
  if(lastRej11){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل جدولك، والسبب هو سبب البوابة نفسها: "+gateName11(lastRej11.gate)+". "+gateRemedy11(lastRej11.gate),
      "The last press did not enter your table, and the reason is the gate's own: "+gateName11(lastRej11.gate)+". "+gateRemedy11(lastRej11.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: للعينة المركبة "+(sn.ix+1)+" سجلت "+sn.rows.length+" قراءات من ست، وتوزيع المدى "+(sn.hasLow&&sn.hasHigh?"مكتمل":"ناقص "+(!sn.hasLow&&!sn.hasHigh?"من الطرفين":!sn.hasLow?"من طرفه المنخفض":"من طرفه المرتفع"))+"، وعيناتك المكتملة "+sn.doneCount+" من ثلاث (واحدة تكفي للإنهاء)، والاستخراج "+(sn.exFit.ok?"مفتوح من قراءاتك":"مقفول حتى تكتمل ست قراءات موزعة على المدى")+".",
    "Your progress: for the fitted sample "+(sn.ix+1)+" you recorded "+sn.rows.length+" readings of six, the range spread is "+(sn.hasLow&&sn.hasHigh?"complete":"missing "+(!sn.hasLow&&!sn.hasHigh?"at both ends":!sn.hasLow?"at its low end":"at its high end"))+", your completed samples are "+sn.doneCount+" of three (one is enough to finish), and the extraction is "+(sn.exFit.ok?"open from your readings":"locked until six readings spread over the range are complete")+".")});
  if(sn.rows.length){
    steps.push({id:"table",txt:G(
      "عندك "+sn.rows.length+" صفوف في جدول العينة المركبة: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف بجهده وتياره كما التُقطا من الشاشتين، واحذف أي صف من زر حذفه إن كان إعداده مشكوكًا فيه ثم أعد قياسه. تذكّر أن لكل عينة جدولها الخاص، فصفوف العينات الأخرى محفوظة في جداولها ولا تختلط بهذا الجدول.",
      "You have "+sn.rows.length+" rows in the table of the fitted sample: open the Table panel from the tools rail and review every row with its voltage and current exactly as captured from the two displays, deleting any row from its delete button if its setting is doubtful, then measure it again. Remember that each sample has its own table, so the rows of the other samples are kept in their own tables and never mix into this one.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قراءات العينة المركبة: ستجد فيها لكل قياس جهده على الفولتميتر وتياره على الأميتر بالأمبير دائمًا أيًا كان مدى القياس، وزرًا لحذف أي صف. لا يوجد ما تكتبه بيدك: الزر يلتقط الزوج الواقف على الشاشتين كما هو.",
      "The Table panel in the tools rail gathers the readings of the fitted sample: for every measurement you will find its voltage on the voltmeter and its current on the ammeter, always in amperes whichever range measured it, with a button to delete any row. There is nothing to type: the button captures the pair standing on the two displays exactly as it is.")});
  }
  steps.push({id:"extract",txt:sn.exFit.ok?G(
    "استخراجك مفتوح من قراءاتك: افتح لوحة «الرسم» واقرأه بأرقامك: خط أفضل مطابقة مارّ بالأصل على نقاط V مقابل I، وميله هو مقاومتك المستخرجة، والقيمة المقبولة للعينة تُكشف هناك مع نسبة خطئك ودرجتك.",
    "Your extraction is open from your readings: open the Graph panel and read it with your numbers: a best fit line through the origin over your points of V against I, its slope your extracted resistance, and the accepted value of the sample revealed there with your percentage error and score.")
    :G(
    "الاستخراج مقفول حتى تسجل ست قراءات مختلفة على الأقل للعينة المركبة موزعة على مدى القياس كله (واحدة عند 5 V أو أقل وواحدة عند 14 V أو أكثر): الميل يحتاج خطًا تتوزع نقاطه على المدى، فمن جهود متقاربة في نطاق ضيق تهيمن أخطاء تقريب عرض الأميتر على الميل فتخرج المقاومة بعيدة عن قيمتها. وكل ذلك يُحسَب من قراءاتك أنت داخل لوحة الرسم والاستخراج عندما يفتح.",
    "The extraction is locked until you record at least six different readings for the fitted sample spread over the whole measurement range (one at 5 V or less and one at 14 V or more): the slope needs a line whose points spread over the range, for from voltages bunched in a narrow band the display rounding errors of the ammeter dominate the slope and the resistance comes out far from its value. All of it is computed from your own readings inside the graph and extraction panel when it opens.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.doneCount>0?G(
    "بياناتك مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» في استخراج العينة المكتملة، فرسمك واستخراجك ودرجتك تُحفَظ من قراءاتك أنت.",
    "Your data is complete: open the Graph panel and press the Finish the experiment and save my result button in the extraction of the completed sample, for your graph, extraction and score are saved from your own readings.")
    :G(
    "زر الإنهاء يظهر داخل الاستخراج حين تكتمل عينة واحدة بقراءاتها الست الموزعة على المدى، فأكمل ما تبقى واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction when one sample is complete with its six readings spread over the range, so complete what remains and press it from the graph and extraction panel.")});
  return steps;
}
function activeId11(sn){
  if(sn.finished)return "finish";
  if(sn.exFit.ok||sn.doneCount>0)return "finish";
  if(lastRej11)return "reject";
  return "stage";
}
function sig11(sn){
  return [sn.ix,sn.on?1:0,sn.range,sn.rows.length,sn.hasLow?1:0,sn.hasHigh?1:0,sn.doneCount,
    sn.exFit.ok?1:0,sn.finished?1:0,rejSeq11,sn.c?sn.c.iText:"",sn.c?sn.c.dispV:""].join("|");
}
function scheduleGuide11(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide11(false);});
}
function renderGuide11(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap11();if(!sn)return;
  var sg=sig11(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps11(sn),act=activeId11(sn),actIx=0;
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
  var rb=document.getElementById("fs11OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide11(dir){
  var sn=snap11();if(!sn)return;
  var steps=steps11(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide11(true);
}
function openGuide11(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide11(true);
}
function closeGuide11(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide11(true);
}
function toggleGuide11(){
  if(!gEls)return;
  if(gOpen)closeGuide11("rail");else openGuide11();
}
function openPanel11(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:912,button:0}));}catch(e){}
  });
}
function buildStrip11(centre,shell){
  var strip=document.createElement("div");strip.className="fs11g-strip";strip.id="fs11Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs11g-img";
  var main=document.createElement("div");main.className="fs11g-main";
  var head=document.createElement("div");head.className="fs11g-head";
  var title=document.createElement("b");title.className="fs11g-title";
  var count=document.createElement("span");count.className="fs11g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs11g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs11g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs11g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs11g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs11g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs11g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs11g-btn fs11g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs11g-scrim";
  scrim.addEventListener("click",function(){closeGuide11("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide11(-1);});
  next.addEventListener("click",function(){navGuide11(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide11(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel11();});
  close.addEventListener("click",function(){closeGuide11("button");});
}
function ensureGuide11(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[11])return;
  var shell=document.querySelector("#expStage .fs11-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs11OrbiBtn");
  if(rb&&!rb.getAttribute("data-g11")){
    rb.setAttribute("data-g11","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide11();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs11-centre");
  if(centre&&!centre.querySelector("#fs11Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip11(centre,shell);
    renderGuide11(true);
  }
  var stEl=document.getElementById("ohmState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide11();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#ohmRecord"))return;
  var sn0=snap11();if(!sn0)return;
  var preSig=rowsSig11(sn0.s);
  var predicted=null;
  if(!sn0.finished){
    if(!sn0.on)predicted="off";
    else if(sn0.c&&sn0.c.Iol)predicted="ol";
    else if(sn0.c&&sn0.c.dispI<sn0.c.floor)predicted="floor";
  }
  setTimeout(function(){
    var sn1=snap11();if(!sn1)return;
    if(rowsSig11(sn1.s)!==preSig){
      if(lastRej11){lastRej11=null;rejSeq11++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej11={gate:predicted,t:Date.now()};rejSeq11++;
    }
    else if(lastRej11){lastRej11=null;rejSeq11++;}
    scheduleGuide11();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide11();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide11();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide11("escape");
});
try{ensureGuide11();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG11=applyLang;
    applyLang=function(l){
      var r=prevLangG11.apply(this,arguments);
      try{gSig="";ensureGuide11();renderGuide11(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
