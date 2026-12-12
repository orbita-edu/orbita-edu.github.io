
"use strict";
/* =====================================================================
   Exp 12 ONLY (Lab System V2, twenty-second conversion): Orbi
   inside the lab. The compact Orbi entry in the workspace rail
   now opens a guidance strip instead of jumping straight to the
   chat panel. The strip shows ONE step at a time, and every step
   text is generated at render time from the live state of this
   bench alone: which pair is fitted, which connection the brass
   link makes, the supply setting, the pair standing on the two
   displays, the slots captured so far in the moving-meter
   connections, the learner's own recorded rows for the fitted
   pair in each of the three stages, whether the extraction is
   open, and the gate name of the last record press the bench
   refused (predicted from the bench state at the press itself,
   by the module's own gate mirror, and confirmed by the
   recorded rows not changing). Nothing here writes to the
   bench: opening, navigating and closing the strip only read
   state, so the bench snapshot is untouched by the strip (the
   only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: the true
   resistances of the three pairs are the unknowns of this
   experiment until the bench's own extraction reveals them, so
   the strip never names them and never says how close a result
   is to them; the only values it repeats are the ones the bench
   itself states openly (the supply setting the learner set, the
   pair standing on the two displays, and the learner's own
   recorded rows and counts). The free-ask button opens the
   existing Orbi panel (the same shared conversation, whose
   bench-context answers read this same bench through the
   platform's live harvest), and guidance usage is logged on the
   session like other lab events. Only experiment 12 is
   affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej12=null,rejSeq12=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess12(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===12&&s.bench&&Array.isArray(s.rows))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess12();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf12(rows){
  try{
    if(window.ORB_LAB_12&&typeof window.ORB_LAB_12.extract==="function")return window.ORB_LAB_12.extract(rows);
  }catch(e){}
  return {ok:false};
}
function calcOf12(b){
  try{
    if(window.ORB_LAB_12&&typeof window.ORB_LAB_12.calc==="function")return window.ORB_LAB_12.calc(b);
  }catch(e){}
  return null;
}
function gateOf12(s){
  try{
    if(window.ORB_LAB_12&&typeof window.ORB_LAB_12.gateKey==="function")return window.ORB_LAB_12.gateKey(s);
  }catch(e){}
  return null;
}
function rowsSig12(s){
  var sets=(s.bench.rowsSet&&s.bench.rowsSet.length===3)?s.bench.rowsSet:[s.rows];
  return sets.map(function(rw){return JSON.stringify(rw);}).join("|");
}
function snap12(){
  var s=sess12();if(!s)return null;
  var b=s.bench,rows=s.rows,c=calcOf12(b);
  var sets=(b.rowsSet&&b.rowsSet.length===3)?b.rowsSet:[s.rows,[],[]];
  return {s:s,b:b,rows:rows,c:c,finished:!!s.finished,
    mode:b.mode,ix:b.pairIx,cap:b.cap||{},
    has1:rows.some(function(r){return r.kind==="ind"&&r.which===1;}),
    has2:rows.some(function(r){return r.kind==="ind"&&r.which===2;}),
    nS:rows.filter(function(r){return r.kind==="series";}).length,
    nP:rows.filter(function(r){return r.kind==="parallel";}).length,
    exFit:exOf12(rows),
    doneCount:sets.filter(function(rw){return exOf12(rw).ok;}).length};
}
function gateName12(k){
  if(k==="indfloor")return G("بوابة حد التسجيل الفردي (التيار المعروض أصغر من 0.70 A: خطأ تقريب عرض الأميتر بدقته 0.02 A عند التيارات الصغيرة يهيمن على قسمة الجهد على التيار، فتخرج المقاومة الفردية بعيدة عن قيمتها، وكل مقارنات الاستخراج مبنية عليها)","the individual recording floor gate (the shown current is below 0.70 A: at small currents the ammeter's display rounding at its 0.02 A resolution dominates the ratio of voltage to current, so the individual resistance would come out far from its value, and every comparison in the extraction is built on it)");
  if(k==="caps")return G("بوابة الالتقاطات الناقصة (صف التوالي يحتاج الجهود الثلاثة الملتقطة من الفولتميتر، وصف التوازي يحتاج جهد المصدر والتيار الكلي وتياري الفرعين ملتقطة في خاناتها قبل التسجيل)","the missing captures gate (a series row needs the three voltages captured from the voltmeter, and a parallel row needs the supply voltage, the total current and the two branch currents captured into their slots before recording)");
  if(k==="serfloor")return G("بوابة حد تسجيل التوالي (التيار الكلي المعروض أصغر من 0.42 A: خطأ تقريب العرض عند التيارات الصغيرة يهيمن على المقاومة الكلية المحسوبة من الصف)","the series recording floor gate (the shown total current is below 0.42 A: at small currents the display rounding error dominates the total resistance worked out from the row)");
  if(k==="parfloor")return G("بوابة حد تسجيل التوازي (التيار الكلي المعروض أصغر من 0.80 A: خطأ تقريب العرض عند التيارات الصغيرة يهيمن على المقاومة الكلية المحسوبة من الصف وعلى انقسام التيار بين الفرعين)","the parallel recording floor gate (the shown total current is below 0.80 A: at small currents the display rounding error dominates the total resistance worked out from the row and the split of the current between the branches)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy12(k){
  if(k==="indfloor")return G("العلاج إجرائي: ارفع جهد المصدر بسحب بكرته دائريًا حتى يتجاوز التيار المعروض 0.70 A، ثم سجّل الصف الفردي.","The remedy is procedural: raise the supply voltage by dragging its knob in a circle until the shown current passes 0.70 A, then record the individual row.");
  if(k==="caps")return G("العلاج إجرائي: التقط الخانات الناقصة أولًا: في التوالي حرّك أسلاك الفولتميتر بلمس المقاومة المقصودة أو العقدة B ثم المس جسم الفولتميتر، وفي التوازي المس وحدة القطع المقصودة ثم جسم العداد، ثم اضغط زر التسجيل.","The remedy is procedural: capture the missing slots first: in series, move the voltmeter's leads by tapping the intended resistor or node B, then tap the voltmeter body; in parallel, tap the intended break module, then the meter body; then press the record button.");
  if(k==="serfloor")return G("العلاج إجرائي: ارفع جهد المصدر ببكرته حتى يتجاوز التيار الكلي المعروض 0.42 A، ثم سجّل صف التوالي.","The remedy is procedural: raise the supply voltage with its knob until the shown total current passes 0.42 A, then record the series row.");
  if(k==="parfloor")return G("العلاج إجرائي: ارفع جهد المصدر ببكرته حتى يتجاوز التيار الكلي المعروض 0.80 A، ثم سجّل صف التوازي.","The remedy is procedural: raise the supply voltage with its knob until the shown total current passes 0.80 A, then record the parallel row.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps12(sn){
  var steps=[];
  steps.push({id:"overview",txt:G(
    "هذه منصة التوالي والتوازي: زوج مقاومات مجهول القيم على لوحة تركيب، ومصدر ببكرة جهد، وفولتميتر بسلكي اختبار وأميتر رقميان، ووصلة نحاسية على شريط توصيل موضعها هو التوصيلة نفسها: R1 وحدها، R2 وحدها، التوالي، التوازي. تقيس كل مقاومة وحدها أولًا بطريقة قانون أوم، ثم تقيس الكلية في التوصيلتين، والاستخراج يقارن المقيس بالمحسوب من قياساتك الفردية أنت. على الصينية ثلاثة أزواج بقيم مخفية، ولكل زوج عمله المحفوظ على حدة.",
    "This is the series and parallel bench: a pair of resistors of unknown values on a mounting board, a supply with a voltage knob, a digital voltmeter on test leads and a digital ammeter, and a brass link on a connector strip whose position is the connection itself: R1 alone, R2 alone, series, parallel. You measure each resistor alone first by the Ohm's law method, then you measure the total in both connections, and the extraction compares the measured with the computed from your own individual measurements. On the tray sit three pairs of hidden values, each keeping its own work separately.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: صفوف الزوج المركب "+sn.rows.length+" كما تركتها، وأزواجك المكتملة "+sn.doneCount+" من ثلاث. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: the rows of the fitted pair are "+sn.rows.length+", as you left them, and your completed pairs are "+sn.doneCount+" of three. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(!sn.has1||!sn.has2){
    var missK=!sn.has1?1:2;
    steps.push({id:"stage",txt:G(
      "خطوة القياس الفردي: الوصلة الآن في توصيلة "+(sn.mode==="r1"?"R1 وحدها":sn.mode==="r2"?"R2 وحدها":sn.mode==="series"?"التوالي":"التوازي")+"، والمطلوب الآن قياس R"+missK+" وحدها: انقل الوصلة إلى زوج R"+missK+" إن لم تكن هناك، واسحب بكرة الجهد حتى يتجاوز التيار المعروض 0.70 A (المعروض الآن "+(sn.c?sn.c.dispI.toFixed(2):"?")+" A عند جهد مضبوط "+(+sn.b.Vset).toFixed(1)+" V)، ثم اضغط زر تسجيل الصف الفردي فيلتقط قراءتي الشاشتين ويحسب المقاومة من قسمتهما.",
      "The individual measurement step: the link is now in the "+(sn.mode==="r1"?"R1 alone":sn.mode==="r2"?"R2 alone":sn.mode==="series"?"series":"parallel")+" connection, and what is needed now is measuring R"+missK+" alone: move the link to the R"+missK+" pair if it is not there, drag the voltage knob until the shown current passes 0.70 A (what stands now is "+(sn.c?sn.c.dispI.toFixed(2):"?")+" A at a set voltage of "+(+sn.b.Vset).toFixed(1)+" V), then press the Record individual row button and it captures the two displays and works out the resistance from their ratio.")});
  }else if(sn.nS<2){
    steps.push({id:"stage",txt:G(
      "خطوة التوالي: قياساك الفرديان محفوظان، وعندك "+sn.nS+" من صفّي توالي مطلوبين عند إعدادين مختلفين. "+(sn.mode!=="series"?"انقل الوصلة إلى زوج مقابس التوالي أولًا، ثم ":"")+"حرّك أسلاك الفولتميتر بلمس العقدة B ثم جسم الفولتميتر للجهد الكلي، ثم المقاومة الأولى ثم الفولتميتر لجهدها، ثم الثانية ثم الفولتميتر لجهدها، والتيار الكلي يلتقطه الأميتر تلقائيًا، ثم اضغط تسجيل صف التوالي والتيار المعروض 0.42 A فأكثر.",
      "The series step: your two individual measurements are saved, and you have "+sn.nS+" of the two series rows required at two different settings. "+(sn.mode!=="series"?"Move the link to the series socket pair first, then ":"")+"move the voltmeter's leads by tapping node B then the voltmeter body for the total voltage, then the first resistor then the voltmeter for its voltage, then the second then the voltmeter for its voltage, while the ammeter captures the total current automatically, then press Record series row with the shown current 0.42 A or more.")});
  }else if(sn.nP<2){
    steps.push({id:"stage",txt:G(
      "خطوة التوازي: صفّا التوالي مكتملان، وعندك "+sn.nP+" من صفّي توازي مطلوبين عند إعدادين مختلفين. "+(sn.mode!=="parallel"?"انقل الوصلة إلى زوج مقابس التوازي أولًا، ثم ":"")+"المس جسم الفولتميتر لالتقاط جهد المصدر، ثم وحدة قطع «الكلي» ثم جسم الأميتر للتيار الكلي، ثم وحدة قطع الفرع الأول ثم الأميتر لتياره، ثم وحدة قطع الفرع الثاني ثم الأميتر لتياره، ثم اضغط تسجيل صف التوازي والتيار الكلي المعروض 0.80 A فأكثر.",
      "The parallel step: the two series rows are complete, and you have "+sn.nP+" of the two parallel rows required at two different settings. "+(sn.mode!=="parallel"?"Move the link to the parallel socket pair first, then ":"")+"tap the voltmeter body to capture the supply voltage, then the TOTAL break module then the ammeter body for the total current, then the branch 1 module then the ammeter for its current, then the branch 2 module then the ammeter for its current, then press Record parallel row with the shown total current 0.80 A or more.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة الاستخراج: الزوج المركب "+(sn.ix+1)+" اكتملت قياساته الفردية وصفّا توصيلتيه، واستخراجه مفتوح من أرقامك. افتح لوحة الاستخراج وقارن الكلية المقيسة على التوالي بمجموع قياسيك، والمقيسة على التوازي بحاصل الضرب على المجموع منهما، ومجموع V1 + V2 بجهد المصدر.",
      "The extraction step: the fitted pair "+(sn.ix+1)+" has its individual measurements and the two rows of each connection complete, and its extraction is open from your numbers. Open the extraction panel and compare the measured series total with the sum of your measurements, the measured parallel total with the product over the sum of them, and the sum V1 + V2 with the supply voltage.")});
  }
  if(lastRej12){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل جدولك، والسبب هو سبب البوابة نفسها: "+gateName12(lastRej12.gate)+". "+gateRemedy12(lastRej12.gate),
      "The last press did not enter your table, and the reason is the gate's own: "+gateName12(lastRej12.gate)+". "+gateRemedy12(lastRej12.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: للزوج المركب "+(sn.ix+1)+" قياساك الفرديان "+(sn.has1?"R1 تم":"R1 ناقص")+" و"+(sn.has2?"R2 تم":"R2 ناقص")+"، وصفوف التوالي "+sn.nS+" من اثنين، وصفوف التوازي "+sn.nP+" من اثنين، وأزواجك المكتملة "+sn.doneCount+" من ثلاث (واحد يكفي للإنهاء)، والاستخراج "+(sn.exFit.ok?"مفتوح من قراءاتك":"مقفول حتى تكتمل مراحل الزوج المركب")+".",
    "Your progress: for the fitted pair "+(sn.ix+1)+" your individual measurements are "+(sn.has1?"R1 done":"R1 missing")+" and "+(sn.has2?"R2 done":"R2 missing")+", the series rows are "+sn.nS+" of two, the parallel rows are "+sn.nP+" of two, your completed pairs are "+sn.doneCount+" of three (one is enough to finish), and the extraction is "+(sn.exFit.ok?"open from your readings":"locked until the stages of the fitted pair are complete")+".")});
  if(sn.rows.length){
    steps.push({id:"table",txt:G(
      "عندك "+sn.rows.length+" صفوف في جداول الزوج المركب: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف بقيمه كما التُقطت من الشاشتين ومواضع العدادين، واحذف أي صف من زر حذفه إن كان إعداده مشكوكًا فيه ثم أعد قياسه (الحذف يعيد بناء المنصة على جداولك كما هي). تذكّر أن لكل زوج جداوله الخاصة، فصفوف الأزواج الأخرى محفوظة في جداولها ولا تختلط بهذه الجداول.",
      "You have "+sn.rows.length+" rows in the tables of the fitted pair: open the Table panel from the tools rail and review every row with its values exactly as captured from the two displays and the meter positions, deleting any row from its delete button if its setting is doubtful, then measure it again (deleting rebuilds the bench on your tables as they are). Remember that each pair has its own tables, so the rows of the other pairs are kept in their own tables and never mix into these.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع جداول الزوج المركب الثلاثة: القياسات الفردية بجهدها وتيارها ومقاومتها المحسوبة من قراءتيك، وصفوف التوالي بجهودها الثلاثة وتيارها الكلي، وصفوف التوازي بجهد المصدر وتياراته الثلاثة، ولكل صف زر حذف. لا يوجد ما تكتبه بيدك: الأزرار تلتقط ما يقف على الشاشتين ومواضع العدادين كما هو.",
      "The Table panel in the tools rail gathers the three tables of the fitted pair: the individual measurements with their voltage, current and the resistance worked out from your readings, the series rows with their three voltages and total current, and the parallel rows with the supply voltage and its three currents, with a delete button for every row. There is nothing to type: the buttons capture what stands on the two displays and the meter positions exactly as it is.")});
  }
  steps.push({id:"extract",txt:sn.exFit.ok?G(
    "استخراجك مفتوح من قراءاتك: افتح لوحة «الاستخراج» واقرأه بأرقامك: الكلية المقيسة على التوالي من متوسط صفوفك مقابل مجموع قياسيك الفرديين، والمقيسة على التوازي مقابل حاصل الضرب على مجموعهما، وفرق انقسام الجهد، والقيمتان المقبولتان للزوج تُكشفان هناك مع متوسط نسب الفرق ودرجتك.",
    "Your extraction is open from your readings: open the Extraction panel and read it with your numbers: the measured series total from the mean of your rows against the sum of your individual measurements, the measured parallel total against the product over their sum, the voltage split difference, and the accepted values of the pair revealed there with the mean of the percentage differences and your score.")
    :G(
    "الاستخراج مقفول حتى تكتمل للزوج المركب مراحلها: القياسان الفرديان وصفّا توالي وصفّا توازي عند إعدادين مختلفين في كل توصيلة: متوسط مبني على صف واحد يرتكز كليًا على تقريب واحد لعرض الأميتر عند دقته 0.02 A، وصفّان عند إعدادين مختلفين يوزّعان أثر هذا التقريب. وكل ذلك يُحسَب من قراءاتك أنت داخل لوحة الاستخراج عندما يفتح.",
    "The extraction is locked until the stages of the fitted pair are complete: the two individual measurements and two series rows and two parallel rows at two different settings in each connection: a mean built on a single row rests entirely on one rounding of the ammeter display at its 0.02 A resolution, and two rows at different settings share out the effect of that rounding. All of it is computed from your own readings inside the extraction panel when it opens.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.doneCount>0?G(
    "بياناتك مكتملة: افتح لوحة «الاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» في استخراج الزوج المكتمل، فجداولك واستخراجك ودرجتك تُحفَظ من قراءاتك أنت.",
    "Your data is complete: open the Extraction panel and press the Finish the experiment and save my result button in the extraction of the completed pair, for your tables, extraction and score are saved from your own readings.")
    :G(
    "زر الإنهاء يظهر داخل الاستخراج حين يكتمل زوج واحد بقياسيه الفرديين وصفّي توصيلتيه، فأكمل ما تبقى واضغطه من لوحة الاستخراج.",
    "The finish button appears inside the extraction when one pair is complete with its two individual measurements and the two rows of each of its connections, so complete what remains and press it from the extraction panel.")});
  return steps;
}
function activeId12(sn){
  if(sn.finished)return "finish";
  if(sn.exFit.ok||sn.doneCount>0)return "finish";
  if(lastRej12)return "reject";
  return "stage";
}
function sig12(sn){
  return [sn.ix,sn.mode,sn.rows.length,sn.has1?1:0,sn.has2?1:0,sn.nS,sn.nP,sn.doneCount,
    sn.exFit.ok?1:0,sn.finished?1:0,rejSeq12,sn.c?sn.c.dispI:"",sn.c?sn.c.dispV:"",
    JSON.stringify(sn.cap)].join("|");
}
function scheduleGuide12(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide12(false);});
}
function renderGuide12(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap12();if(!sn)return;
  var sg=sig12(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps12(sn),act=activeId12(sn),actIx=0;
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
  var rb=document.getElementById("fs12OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide12(dir){
  var sn=snap12();if(!sn)return;
  var steps=steps12(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide12(true);
}
function openGuide12(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide12(true);
}
function closeGuide12(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide12(true);
}
function toggleGuide12(){
  if(!gEls)return;
  if(gOpen)closeGuide12("rail");else openGuide12();
}
function openPanel12(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:922,button:0}));}catch(e){}
  });
}
function buildStrip12(centre,shell){
  var strip=document.createElement("div");strip.className="fs12g-strip";strip.id="fs12Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs12g-img";
  var main=document.createElement("div");main.className="fs12g-main";
  var head=document.createElement("div");head.className="fs12g-head";
  var title=document.createElement("b");title.className="fs12g-title";
  var count=document.createElement("span");count.className="fs12g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs12g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs12g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs12g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs12g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs12g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs12g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs12g-btn fs12g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs12g-scrim";
  scrim.addEventListener("click",function(){closeGuide12("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide12(-1);});
  next.addEventListener("click",function(){navGuide12(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide12(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel12();});
  close.addEventListener("click",function(){closeGuide12("button");});
}
function ensureGuide12(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[12])return;
  var shell=document.querySelector("#expStage .fs12-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs12OrbiBtn");
  if(rb&&!rb.getAttribute("data-g12")){
    rb.setAttribute("data-g12","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide12();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs12-centre");
  if(centre&&!centre.querySelector("#fs12Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip12(centre,shell);
    renderGuide12(true);
  }
  var stEl=document.getElementById("spState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide12();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#spRecord"))return;
  var sn0=snap12();if(!sn0)return;
  var preSig=rowsSig12(sn0.s);
  var predicted=sn0.finished?null:gateOf12(sn0.s);
  setTimeout(function(){
    var sn1=snap12();if(!sn1)return;
    if(rowsSig12(sn1.s)!==preSig){
      if(lastRej12){lastRej12=null;rejSeq12++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej12={gate:predicted,t:Date.now()};rejSeq12++;
    }
    else if(lastRej12){lastRej12=null;rejSeq12++;}
    scheduleGuide12();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide12();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide12();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide12("escape");
});
try{ensureGuide12();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG12=applyLang;
    applyLang=function(l){
      var r=prevLangG12.apply(this,arguments);
      try{gSig="";ensureGuide12();renderGuide12(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
