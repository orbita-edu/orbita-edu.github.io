
"use strict";
/* =====================================================================
   Exp 65 ONLY (Lab System V2, eighteenth conversion): Orbi inside
   the lab. The compact Orbi entry in the workspace rail now opens
   a guidance strip instead of jumping straight to the chat
   panel. The strip shows ONE step at a time, and every step text
   is generated at render time from the live state of this bench
   alone: the bench mode and phase, the hanging mass and shelf
   the bench itself displays, the stopwatch state and its lap,
   the learner's own recorded rows and their distinct masses,
   the check row, whether the extraction is open, and the gate
   name of the last record press the bench refused (predicted
   from the bench state at the press itself, by the bench's own
   gate conditions, and confirmed for the record press by the
   recorded rows and check not changing). Nothing here writes
   to the bench: opening, navigating and closing the strip only
   read state, so the bench snapshot is untouched by the strip
   (the only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: the true moment of
   inertia is the unknown of this experiment until the bench's
   own extraction reveals it, so the strip never names it and
   never says how close a result is to it; the only values it
   repeats are the ones the bench itself states openly (the set
   mass and height the scene draws, the standing watch and
   counter readings the learner reads, the stated four masses
   and the check stage, and the learner's own recorded rows and
   counts). The free-ask button opens the existing Orbi panel
   (the same shared conversation, whose bench-context answers
   read this same bench through the platform's live harvest),
   and guidance usage is logged on the session like other lab
   events. Only experiment 65 is affected; every other bench
   keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej65=null,rejSeq65=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess65(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===65&&s.bench&&Array.isArray(s.rows))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess65();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf65(s){
  try{
    if(window.ORB_LAB_65&&typeof window.ORB_LAB_65.extract==="function")return window.ORB_LAB_65.extract(s.rows,s.check||null);
  }catch(e){}
  return {ok:false,distinct:0};
}

function rowsSig65(s){
  var sig=(s.rows||[]).map(function(r){return r.m+","+r.t+","+r.n2;}).join(";");
  if(s.check)sig+="|chk:"+s.check.m+","+s.check.h+","+s.check.t;
  return sig;
}

function snap65(){
  var s=sess65();if(!s)return null;
  var b=s.bench,rows=s.rows,ex=exOf65(s);
  var seen={},dist=0;
  rows.forEach(function(r){if(!seen[r.m]){seen[r.m]=1;dist++;}});
  return {s:s,b:b,rows:rows,ex:ex,dist:dist,
    finished:!!s.finished,mode:b.mode,mass:b.mass,shelf:b.shelf,phase:b.phase,
    watchState:b.watch?b.watch.state:"idle",lap:(b.watch&&b.watch.lap!=null)?b.watch.lap:null,
    hasCheck:!!s.check};
}

function gateName65(k){
  if(k==="norun")return G("بوابة غياب التشغيل (لا شيء يُختم قبل أن يوجد تشغيل مكتمل: التسجيل يختم قراءات ساعة وعدّاد واقفة من تشغيل انتهى بوقوف العجلة، فلا قراءة من الذاكرة ولا من تشغيل لم يبدأ)","the no run gate (nothing is stamped before a completed run exists: recording stamps standing watch and counter readings from a run that ended with the wheel at rest, so there is no reading from memory and none from a run that never started)");
  if(k==="phase")return G("بوابة اكتمال التشغيل (زر التسجيل لا يعمل والعجلة ما زالت تدور: الصف يحتاج لفات التباطؤ n2 كاملة حتى الوقوف، والتشغيل لم ينته بعد)","the run completion gate (the record button does not act while the wheel is still turning: the row needs the full rundown revolutions n2 up to rest, and the run has not ended yet)");
  if(k==="winding")return G("بوابة إعادة اللف (أنت تعيد لفّ الخيط الآن: التشغيل السابق انتهى دون تسجيل، والعدّاد والساعة في طريقهما إلى الصفر)","the winding gate (you are winding the cord back now: the previous run ended unrecorded, and the counter and the watch are on their way to zero)");
  if(k==="watch")return G("بوابة إيقاف الساعة (ساعة الإيقاف ما زالت تعمل: التسجيل يأخذ زمن التباطؤ من قراءتها النهائية، فلا يُختم صف وساعته لم تقف)","the watch stop gate (the stopwatch is still running: recording takes the rundown time from its final reading, so no row is stamped while its watch has not stopped)");
  if(k==="lap")return G("بوابة فصل الساعة LAP (لا زمن سقوط لهذا التشغيل: قراءة الفصل عند لحظة انفصال الخيط هي زمن السقوط الوحيد الذي تقبله المنصة، ولم تُضغط في هذا التشغيل)","the LAP gate (this run has no fall time: the lap reading at the instant the cord detaches is the only fall time the bench accepts, and it was not pressed in this run)");
  if(k==="s2mass")return G("بوابة كتلة التحقق (صف التحقق يحتاج كتلة مسجلة في المرحلة الأولى بنفسها: قيمة I من الصف تُقارن بنتيجتك للكتلة نفسها عند ارتفاع مختلف، فلا مقارنة بين كتلتين)","the check mass gate (the check row needs a mass already recorded in stage 1 itself: the row's I is compared with your result for the same mass at a different height, so there is no comparison between two masses)");
  return G("بوابة التسجيل","the recording gate");
}

function gateRemedy65(k){
  if(k==="norun")return G("العلاج إجرائي: علّق كتلة واسحب دبوس الإفلات، وافصل الساعة عند الانفصال، واترك العجلة حتى تقف تمامًا، ثم سجّل.","The remedy is procedural: hang a mass and pull the release pin, lap the watch at detachment, let the wheel come fully to rest, then record.");
  if(k==="phase")return G("العلاج إجرائي: انتظر حتى تقف العجلة تمامًا من نفسها، فلفات التباطؤ جزء من الصف.","The remedy is procedural: wait until the wheel comes fully to rest by itself, for the rundown revolutions are part of the row.");
  if(k==="winding")return G("العلاج إجرائي: أكمل اللف حتى يصفّر العدّاد، ثم نفّذ تشغيلًا جديدًا كاملًا وسجّله.","The remedy is procedural: finish winding until the counter reaches zero, then run a complete new run and record it.");
  if(k==="watch")return G("العلاج إجرائي: أوقف الساعة بزر الإيقاف الآن وقد وقفت العجلة، ثم اضغط زر التسجيل.","The remedy is procedural: stop the watch with the stop button now that the wheel has stopped, then press the record button.");
  if(k==="lap")return G("العلاج إجرائي: أعد لفّ الخيط بالضغط المطوّل وكرر التشغيل، واضغط LAP لحظة انفصال الخيط عن البكرة فتأخذ القراءة الملتقطة.","The remedy is procedural: wind the cord back up with a press and hold and repeat the run, pressing LAP at the instant the cord detaches from the drum so you take the latched reading.");
  if(k==="s2mass")return G("العلاج إجرائي: سجّل هذه الكتلة أولًا في المرحلة الأولى عند الارتفاع الثابت، ثم عد إلى وضع التحقق وسجّل صفها.","The remedy is procedural: record this mass first in stage 1 at the fixed height, then return to the check mode and record its row.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}

function steps65(sn){
  var ex=sn.ex;
  var steps=[];
  steps.push({id:"overview",txt:G(
    "هذه منصة العجلة الطيارة: كتلة معلقة على خيط ملفوف حول بكرة محور عجلة ذات حافة ثقيلة، تسحب دبوس إفلاتها فتسقط الكتلة وتدير العجلة، وتفصل ساعة الإيقاف لحظة انفصال الخيط فتقرأ زمن السقوط، ويعدّ عدّاد اللفات لفات السقوط n1 ولفات التباطؤ n2 حتى الوقوف. من الكتل الست المختلفة كلها عند ارتفاع ثابت يرسم خط كمية القيادة Y مقابل عامل الاستجابة X، وميله المار بنقطة الأصل هو عزم القصور الذاتي I للعجلة. وصف تحقق واحد عند ارتفاع مختلف يثبت بعدها أن I خاصية للعجلة لا لظروف سقوطها.",
    "This is the flywheel bench: a hanging mass on a cord wound around the axle drum of a heavy rimmed wheel; you pull its release pin, the mass falls and turns the wheel, you lap the stopwatch at the instant the cord detaches to read the fall time, and the revolution counter counts the fall revolutions n1 and the rundown revolutions n2 until rest. From all six different masses at a fixed height, the line of the driving quantity Y against the response factor X is plotted, and its slope through the origin is the wheel's moment of inertia I. One check row at a different height then proves that I is a property of the wheel, not of the conditions of its fall.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: صفوفك "+sn.rows.length+" كما تركتها، وصف التحقق "+(sn.hasCheck?"مسجل":"غير مسجل")+". ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your rows are "+sn.rows.length+", as you left them, and the check row is "+(sn.hasCheck?"recorded":"not recorded")+". To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.phase==="falling"){
    steps.push({id:"stage",txt:G(
      "خطوة السقوط: الكتلة "+sn.mass.toFixed(1)+" kg تسقط الآن والعجلة تتسارع، وساعة الإيقاف تعمل من نفسها منذ سحب الدبوس. راقب الخيط على البكرة: لحظة انفصاله هي لحظتك، اضغط LAP عندها فتأخذ قراءة الانفصال التي لقطتها الساعة المرتبطة زمنَ سقوط بدقة 0.01 s، وعدد لفات السقوط n1 هو عدد لفات الخيط على البكرة نفسه.",
      "The fall step: the "+sn.mass.toFixed(1)+" kg mass is falling now and the wheel is accelerating, and the stopwatch has been running by itself since the pin was pulled. Watch the cord on the drum: the instant it detaches is your instant; press LAP then and you take the detachment reading the linked watch latched as your fall time, to 0.01 s, and the fall revolutions n1 are the turns of the cord on the drum itself.")});
  }else if(sn.phase==="rundown"){
    steps.push({id:"stage",txt:G(
      "خطوة التباطؤ: انفصل الخيط والعجلة تكمل دورانها وحدها ويبدّد احتكاك المحامل طاقتها تدريجيًا. لا تلمس شيئًا حتى تقف العجلة تمامًا، فعندها أوقف الساعة بزر الإيقاف: ما زاد على العدّاد عن n1 هو n2، وزمن التباطؤ هو الفرق بين قراءة الإيقاف وقراءة الفصل.",
      "The rundown step: the cord has detached and the wheel is completing its turning alone while the bearing friction gradually dissipates its energy. Touch nothing until the wheel comes fully to rest; then stop the watch with the stop button: the counter's excess over n1 is n2, and the rundown time is the difference between the stop reading and the lap reading.")});
  }else if(sn.phase==="winding"){
    steps.push({id:"stage",txt:G(
      "خطوة إعادة اللف: أنت تلفّ الخيط بالعكس بالضغط المطوّل، والعدّاد يرجع والحمل يصعد. أبقِ الضغط حتى يصفّر العدّاد والساعة معًا ويعود الحمل إلى ارتفاع الإفلات، فعندها فقط تكون المنصة جاهزة لتشغيل جديد، والتشغيل السابق انتهى دون تسجيل ما لم يكن قد سُجّل قبل اللف.",
      "The winding step: you are winding the cord back with a press and hold, the counter is running back and the load is rising. Keep holding until the counter and the watch are zeroed together and the load is back at the release height; only then is the bench ready for a new run, and the previous run ended unrecorded unless it was recorded before the winding.")});
  }else if(sn.phase==="stopped"){
    steps.push({id:"stage",txt:G(
      "خطوة التسجيل: العجلة واقفة تمامًا وقراءات ساعتك والعدّاد واقفة كما تظهر. "+(sn.watchState!=="done"?"أوقف الساعة أولًا بزر الإيقاف، فالتسجيل يأخذ زمن التباطؤ من قراءتها النهائية. ":sn.lap==null?"لكن هذا التشغيل بلا زمن سقوط لأن LAP لم يُضغط عند الانفصال: أعد اللف وكرر التشغيل بدل تسجيله. ":"اضغط «تسجيل الصف» فيُختم الصف بالكتلة وزمن السقوط وn1 وn2 كما تقف قراءاتها، ثم أعد اللف بالضغط المطوّل وغيّر الكتلة.")+"",
      "The recording step: the wheel is fully at rest and your watch and counter readings stand as displayed. "+(sn.watchState!=="done"?"Stop the watch first with the stop button, for the recording takes the rundown time from its final reading. ":sn.lap==null?"But this run has no fall time because LAP was not pressed at detachment: wind back up and repeat the run instead of recording it. ":"Press Record row and the row is stamped with the mass, the fall time, n1 and n2 exactly as their readings stand; then wind back up with a press and hold and change the mass."))});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة الإفلات: وضعك الحالي هو "+(sn.mode==="s1"?"المرحلة الأولى عند ارتفاع السقوط الثابت من رف الأربع لفات":"المرحلة الثانية (التحقق) عند رف "+sn.shelf+" لفات")+" وكتلتك المعلقة "+sn.mass.toFixed(1)+" kg. اسحب دبوس الإفلات بلمسه في المشهد أو بزر الإفلات: تبدأ الكتلة السقوط وتبدأ الساعة معها من نفسها، فلا ضغطة بداية منك ولا زمن رد فعل عند البداية.",
      "The release step: your current mode is "+(sn.mode==="s1"?"stage 1 at the fixed drop height from the four-turn shelf":"stage 2 (the check) at the "+sn.shelf+"-turn shelf")+" and your hanging mass is "+sn.mass.toFixed(1)+" kg. Pull the release pin by touching it in the scene or with the release button: the mass starts to fall and the watch starts with it by itself, so there is no start press from you and no reaction time at the start.")});
  }
  if(lastRej65){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل جدولك، والسبب هو سبب البوابة نفسها: "+gateName65(lastRej65.gate)+". "+gateRemedy65(lastRej65.gate),
      "The last press did not enter your table, and the reason is the gate's own: "+gateName65(lastRej65.gate)+". "+gateRemedy65(lastRej65.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: صفوف مرحلة أولى مسجلة "+sn.rows.length+" عند "+sn.dist+" من الكتل الست المختلفة التي يلزمها الاستخراج، والاستخراج "+(ex.ok?"مفتوح من قراءاتك":"مقفول حتى تكتمل الكتل الست المختلفة")+"، وصف التحقق "+(sn.hasCheck?"مسجل عند ارتفاع مختلف":"غير مسجل بعد")+". ولاحظ أن تسجيل صف عند كتلة سجلتها من قبل في المرحلة الأولى يحدّث ذلك الصف بقياسك الجديد، فكتلّك الست المختلفة هي صفوفك نفسها، وأن بدء إعادة اللف ينهي أي تشغيل لم تسجّله.",
    "Your progress: "+sn.rows.length+" stage 1 rows recorded at "+sn.dist+" of the six different masses the extraction requires, the extraction is "+(ex.ok?"open from your readings":"locked until the six different masses are complete")+", and the check row is "+(sn.hasCheck?"recorded at a different height":"not recorded yet")+". Note that recording a row at a mass you already recorded in stage 1 updates that row with your new measurement, so your six different masses are your rows themselves, and starting to wind back ends any run you have not recorded.")});
  if(sn.rows.length){
    steps.push({id:"table",txt:G(
      "عندك "+sn.rows.length+" صفوف في الجدول: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف بكتلته وزمن سقوطه وزمن تباطؤه وn1 وn2 وسرعته الزاوية عند الانفصال وعزم قصوره المحسوب منه، واحذف أي صف من زر حذفه إن كان توقيته مشكوكًا فيه ثم أعد قياسه. صف واحد بتوقيت خاطئ يلوث خطك كله.",
      "You have "+sn.rows.length+" rows in the table: open the Table panel from the tools rail and review every row with its mass, its fall time, its rundown time, n1, n2, its angular speed at detachment and the moment of inertia computed from it, deleting any row from its delete button if its timing is doubtful, then measure it again. One row with a wrong timing pollutes your whole line.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع صفوفك: ستجد فيها لكل قياس كتلته وزمن سقوطه بدقة 0.01 s وn1 وn2 كما وقفت على العدّاد لأقرب 0.1 لفة، والسرعة الزاوية عند الانفصال وعزم القصور المحسوب من الصف، وزرًا لحذف أي صف. لا يوجد ما تكتبه بيدك: الصف يختم القراءات الواقفة كما تظهر.",
      "The Table panel in the tools rail gathers your rows: for every measurement you will find its mass, its fall time to 0.01 s, n1 and n2 exactly as they stood on the counter to the nearest 0.1 revolution, the angular speed at detachment and the moment of inertia computed from the row, with a button to delete any row. There is nothing to type: the row stamps the standing readings as displayed.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراجك مفتوح من قراءاتك: افتح لوحة «الرسم» واقرأ خطواته بأرقامك: خط أفضل مطابقة بالمربعات الصغرى يمر بنقطة الأصل على نقاط كمية القيادة مقابل عامل الاستجابة، وخطوة ميله صريحة كمجموع (X في Y) على صفوفك مقسومًا على مجموع (X في X)، والميل نفسه هو عزم القصور، مقابل القيمة الحقيقية من هندسة حافة العجلة التي تُكشف هناك ونسبة خطئك وحكم الاستخراج.",
    "Your extraction is open from your readings: open the Graph panel and read its steps with your numbers: a least squares best fit line through the origin over your points of the driving quantity against the response factor, its slope step made explicit as the sum of (X times Y) over your rows divided by the sum of (X times X), and the slope itself is the moment of inertia, against the true value from the geometry of the wheel's rim revealed there, your percentage error and the extraction verdict.")
    :G(
    "الاستخراج مقفول حتى تسجل صفوفًا عند الكتل المعلقة الست المختلفة كلها: عزم القصور يأتي من ميل خط واحد يلائم نقاط صفوفك كلها معًا ويمر بنقطة الأصل، فلا استخراج من كتلة أو كتلتين، وكل ذلك يُحسَب من قراءاتك أنت داخل لوحة الرسم والاستخراج عندما يفتح.",
    "The extraction is locked until you record rows at all six different hanging masses: the moment of inertia comes from the slope of one line fitted to all the points of your rows together and passing through the origin, so there is no extraction from one or two masses, and all of it is computed from your own readings inside the graph and extraction panel when it opens.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :(ex.ok&&sn.hasCheck)?G(
    "بياناتك مكتملة: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، فرسمك واستخراجك ودرجتك تُحفَظ من قراءاتك أنت.",
    "Your data is complete: open the Graph panel and press the Finish the experiment and save my result button there, for your graph, extraction and score are saved from your own readings.")
    :ex.ok?G(
    "استخراجك مفتوح لكن الإنهاء ينتظر صف التحقق: بدّل إلى وضع المرحلة الثانية، واختر ارتفاع سقوط مختلفًا وكتلة سجّلتها في المرحلة الأولى، وسجّل صفها، ثم اضغط زر الإنهاء من لوحة الرسم والاستخراج.",
    "Your extraction is open but finishing waits for the check row: switch to stage 2 mode, choose a different drop height and a mass you recorded in stage 1, record its row, then press the finish button from the graph and extraction panel.")
    :G(
    "زر الإنهاء يظهر داخل الاستخراج حين تكتمل صفوف الكتل الست المختلفة وصف التحقق، فأكمل ما تبقى واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction when rows at the six different masses and the check row are complete, so complete what remains and press it from the graph and extraction panel.")});
  return steps;
}

function activeId65(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok&&sn.hasCheck)return "finish";
  if(lastRej65)return "reject";
  return "stage";
}

function sig65(sn){
  return [sn.mode,sn.mass,sn.shelf,sn.phase,sn.watchState,sn.lap==null?0:1,sn.rows.length,sn.dist,
    sn.ex.ok?1:0,sn.hasCheck?1:0,sn.finished?1:0,rejSeq65].join("|");
}

function scheduleGuide65(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide65(false);});
}
function renderGuide65(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap65();if(!sn)return;
  var sg=sig65(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps65(sn),act=activeId65(sn),actIx=0;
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
  var rb=document.getElementById("fs65OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide65(dir){
  var sn=snap65();if(!sn)return;
  var steps=steps65(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide65(true);
}
function openGuide65(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide65(true);
}
function closeGuide65(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide65(true);
}
function toggleGuide65(){
  if(!gEls)return;
  if(gOpen)closeGuide65("rail");else openGuide65();
}
function openPanel65(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function buildStrip65(centre,shell){
  var strip=document.createElement("div");strip.className="fs65g-strip";strip.id="fs65Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs65g-img";
  var main=document.createElement("div");main.className="fs65g-main";
  var head=document.createElement("div");head.className="fs65g-head";
  var title=document.createElement("b");title.className="fs65g-title";
  var count=document.createElement("span");count.className="fs65g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs65g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs65g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs65g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs65g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs65g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs65g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs65g-btn fs65g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs65g-scrim";
  scrim.addEventListener("click",function(){closeGuide65("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide65(-1);});
  next.addEventListener("click",function(){navGuide65(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide65(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel65();});
  close.addEventListener("click",function(){closeGuide65("button");});
}
function ensureGuide65(){
  var shell=document.querySelector("#expStage .fs65-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs65OrbiBtn");
  if(rb&&!rb.getAttribute("data-g65")){
    rb.setAttribute("data-g65","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide65();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs65-centre");
  if(centre&&!centre.querySelector("#fs65Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip65(centre,shell);
    renderGuide65(true);
  }
  var stEl=document.getElementById("fwState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide65();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last refused press tracker: the gate of a refused press is
   predicted from the bench state at the press itself, by the
   bench's own gate conditions (the stopwatch start attempted
   while the clamp grips the bob, a record press while the watch
   is still running, or a record press with no measured time
   standing), and for the record press it is confirmed by the
   recorded rows not changing across the press. A press that
   changed the rows landed, and clears any earlier refusal. The
   learner's own recorded readings and openly drawn state only:
   no accepted value and no expected period is read for display
   here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#fwRec"))return;
  var sn0=snap65();if(!sn0)return;
  var preSig=rowsSig65(sn0.s);
  var predicted=null;
  if(!sn0.finished){
    if(sn0.phase==="wound")predicted="norun";
    else if(sn0.phase==="falling"||sn0.phase==="rundown")predicted="phase";
    else if(sn0.phase==="winding")predicted="winding";
    else if(sn0.watchState!=="done")predicted="watch";
    else if(sn0.lap==null)predicted="lap";
    else if(sn0.mode==="s2"&&!sn0.rows.some(function(r){return r.m===sn0.mass;}))predicted="s2mass";
  }
  setTimeout(function(){
    var sn1=snap65();if(!sn1)return;
    if(rowsSig65(sn1.s)!==preSig){
      if(lastRej65){lastRej65=null;rejSeq65++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej65={gate:predicted,t:Date.now()};rejSeq65++;
    }
    else if(lastRej65){lastRej65=null;rejSeq65++;}
    scheduleGuide65();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide65();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide65();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide65("escape");
});
try{ensureGuide65();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG65=applyLang;
    applyLang=function(l){
      var r=prevLangG65.apply(this,arguments);
      try{gSig="";ensureGuide65();renderGuide65(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
