
"use strict";
/* =====================================================================
   Exp 87 ONLY (Lab System V2, thirteenth conversion): Orbi inside
   the lab. The compact Orbi entry in the workspace rail now opens a
   guidance strip instead of jumping straight to the chat panel. The
   strip shows ONE step at a time, and every step text is generated
   at render time from the live state of this bench alone (the
   bench's own pure helpers over session.bench): which sugar
   solution is fitted, whether its water zero is recorded, what the
   tube holds now, whether an air bubble stands in the tube now,
   the standing analyser position and the field brightness percent
   the bench itself displays, how many runs of the fitted solution
   are recorded and how many of them count at how many distinct
   concentrations, which exclusion causes the bench's own gate line
   already names, and the gate name of the last record press the
   bench refused (tracked by comparing the bench state before and
   after the press, never by reading a hidden value). Nothing here
   writes to the bench: opening, navigating and closing the strip
   only read state, so the bench snapshot is untouched by the strip
   (the only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only. It
   never reads or reveals a hidden value (the true zero of any
   solution or the accepted specific rotation), never says how far
   the standing analyser position is from the darkest point, and
   never fills or suggests a reading; the only values it repeats
   are the ones the bench itself states openly (the fitted
   solution's tray letter, the stated tube length of 2 dm, the
   stated flask concentrations, the stated tolerance of 0.1 degree,
   the learner's own recorded zero angle, the standing analyser
   position the scale itself draws, the displayed brightness
   percent, and the learner's own recorded runs and counts). The
   free-ask button opens the existing Orbi panel (the same shared
   conversation, whose bench-context answers read this same bench
   through the platform's live harvest), and guidance usage is
   logged on the session like other lab events. Only experiment 87
   is affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej87=null,rejSeq87=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess87(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===87&&s.bench&&Array.isArray(s.bench.sols))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess87();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function solSig87(sol){return (sol.zeroRec==null?"-":sol.zeroRec)+"|"+sol.runs.length;}
function snap87(){
  var s=sess87();if(!s)return null;
  var b=s.bench;
  if(typeof polExtract!=="function"||typeof polState!=="function"||typeof pl87Sol!=="function")return null;
  var sol=pl87Sol(b),ex=polExtract(sol.runs),st=polState(sol);
  return {s:s,b:b,sol:sol,ex:ex,
    finished:!!s.finished,ix:b.ix||0,
    zeroRec:sol.zeroRec,tubeC:sol.tubeC,bubble:!!sol.bubble,
    a:sol.a,ind:st.ind,runs:sol.runs.length,
    counted:ex.gates.counted,distinct:ex.gates.distinct,
    nozero:!!ex.gates.nozero,gbubble:!!ex.gates.bubble,gbright:!!ex.gates.bright,
    doneN:b.sols.filter(function(ss){return polExtract(ss.runs).ok;}).length};
}
function gateName87(k){
  if(k==="zero")return G("بوابة تسجيل الصفر (المجال بعيد عن أظلم نقطة له بما يتجاوز التسامح المعلن 0.1 درجة، فتثبيت الصفر من مجال غير مظلم تمامًا مرفوض)","the zero recording gate (the field stands off its darkest point beyond the stated tolerance of 0.1 degree, so fixing the zero from a field that is not fully dark is refused)");
  if(k==="water")return G("بوابة الأنبوبة بالماء (الأنبوبة فيها ماء مقطر وزاوية الصفر ثابتة من قبل، فلا قراءة تُسجَّل في هذه الحالة)","the water-in-tube gate (the tube holds distilled water and the zero angle is already fixed, so no reading is recorded in this state)");
  if(k==="cap")return G("بوابة حد القياسات المحسوبة (بلغت قياسات هذا المحلول المحسوبة الحد الأقصى المعلن 16 قياسًا محسوبًا)","the counted runs cap gate (the counted runs of this solution reached the stated maximum of 16 counted runs)");
  return G("بوابة التسجيل","the recording gate");
}
function gateRemedy87(k){
  if(k==="zero")return G("العلاج إجرائي: دوّر المحلّل بسحب قرصه بيدك ببطء ذهابًا وإيابًا حتى يبلغ مؤشر السطوع أدناه ويستقر المجال عند أظلم نقطة، وللضبط الأخير اضغط سهمَي حافة القرص خطوة 0.1 درجة أو اضبط بأسهم لوحة المفاتيح بعد تحديد القرص، ثم سجّل.","The remedy is procedural: rotate the analyser by dragging its disc by hand slowly back and forth until the brightness indicator is at its lowest and the field settles at its darkest point; for the final adjustment tap the step arrows on the rim of the disc, 0.1 degree per tap, or nudge with the keyboard arrow keys after selecting the disc, then record.");
  if(k==="water")return G("العلاج إجرائي: املأ الأنبوبة بتركيز جديد من القائمة الجانبية، وطارد أظلم نقطة الجديدة ثم سجّل.","The remedy is procedural: fill the tube with a new concentration from the side menu, hunt the new darkest point, then record.");
  if(k==="cap")return G("العلاج إجرائي: أكمل من لوحة الرسم والاستخراج، أو احذف قياسًا محسوبًا من جدول هذا المحلول، أو امسح قياساته وابدأ من جديد.","The remedy is procedural: continue from the graph and extraction panel, or delete a counted run from the table of this solution, or clear its runs and start afresh.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps87(sn){
  var ex=sn.ex;
  var steps=[];
  var un=["A","B","C"][sn.ix];
  steps.push({id:"overview",txt:G(
    "المحلول قيد القياس الآن هو محلول السكر "+un+" من 3، ولكل محلول صفره وجدوله ورسمه واستخراجه المحفوظة وحدها، والدوران النوعي المقبول مخفي حتى الاستخراج. ثوابت المنصة المعلنة: أنبوبة 2 dm، وقوارير من 0.05 إلى 0.30 g/mL، وورنية بأقل قراءة 0.1 درجة، وتسامح سطوع 0.1 درجة حول أظلم نقطة. يكفي إكمال أي محلول واحد: خمسة قياسات محسوبة عند خمسة تركيزات مختلفة، والمعتمد عند الإنهاء هو قيد القياس وقت الضغط.",
    "The solution in use now is sugar solution "+un+" of 3, and every solution keeps its own zero angle, table, graph and extraction preserved separately, while the accepted specific rotation stays hidden until the extraction. The stated constants of the bench: a tube of 2 dm, flasks from 0.05 to 0.30 g/mL, a vernier of least count 0.1 degree, and a brightness tolerance of 0.1 degree around the darkest point. Completing any one solution is enough: five counted runs at five different concentrations, and the solution adopted at the finish is the one in use when you press.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: بيانات محلول السكر "+un+" كما تركتها، وقياساته المسجلة "+sn.runs+" منها "+sn.counted+" محسوبة. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: the data of sugar solution "+un+" is as you left it, its recorded runs "+sn.runs+" of which "+sn.counted+" are counted. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.zeroRec==null&&sn.tubeC===0){
    steps.push({id:"stage",txt:G(
      "خطوة المرحلة الأولى (زاوية الصفر): الأنبوبة فيها ماء مقطر، والمحلّل واقف الآن عند "+sn.a.toFixed(1)+" درجة وسطوع المجال المعروض "+sn.ind+"٪. اسحب قرص المحلّل حول مركزه ببطء ذهابًا وإيابًا حتى يستقر المجال عند أظلم نقطة، ثم اضغط زر «تسجيل زاوية الصفر بالماء المقطر»: يُثبَّت الصفر بموضع وقوف المحلّل نفسه، ولا يُقبل والمجال بعيد عن أظلم نقطة بما يتجاوز 0.1 درجة.",
      "The phase one step (the zero angle): the tube holds distilled water, and the analyser stands now at "+sn.a.toFixed(1)+" degrees, with a displayed field brightness of "+sn.ind+"%. Drag the disc of the analyser around its centre slowly back and forth until the field settles at its darkest point, then press the record the water zero angle button: the zero is fixed by the standing position of the analyser itself, and the recording is not accepted while the field stands off its darkest point by more than 0.1 degree.")});
  }else if(sn.zeroRec==null&&sn.tubeC>0){
    steps.push({id:"stage",txt:G(
      "تنبيه الترتيب: الأنبوبة فيها الآن محلول سكر تركيزه "+sn.tubeC.toFixed(2)+" g/mL، لكن زاوية الصفر بالماء المقطر لم تُسجَّل بعد لهذا المحلول، فأي قياس يُسجَّل الآن يُستبعد من الاستخراج لأنه سُجّل قبل الصفر. املأ الأنبوبة بالماء المقطر من القائمة الجانبية أولًا، وطارد أظلم نقطة وسجّل زاوية الصفر، ثم ارجع إلى التركيزات.",
      "An ordering warning: the tube now holds a sugar solution of concentration "+sn.tubeC.toFixed(2)+" g/mL, but the distilled water zero angle is not recorded yet for this solution, so any run recorded now is excluded from the extraction because it was recorded before the zero. Fill the tube with distilled water from the side menu first, hunt the darkest point and record the zero angle, then return to the concentrations.")});
  }else if(sn.tubeC===0){
    steps.push({id:"stage",txt:G(
      "خطوة اختيار التركيز: زاوية الصفر ثابتة بقراءتك عند "+sn.zeroRec.toFixed(1)+" درجة، والأنبوبة فيها ماء مقطر الآن. املأ الأنبوبة بتركيز جديد لم تقسه من قبل من القائمة الجانبية، وانتبه عند الملء: قد تنحبس فقاعة هواء في مسار الضوء فتراها داخل الأنبوبة.",
      "The concentration choice step: the zero angle is fixed by your reading at "+sn.zeroRec.toFixed(1)+" degrees, and the tube holds distilled water now. Fill the tube with a new concentration you have not measured before, from the side menu, and take care on filling: an air bubble may be trapped in the path of the light, drawn inside the tube.")});
  }else if(sn.bubble){
    steps.push({id:"stage",txt:G(
      "خطوة إزالة الفقاعة: في الأنبوبة فقاعة هواء في مسار الضوء عند تركيز "+sn.tubeC.toFixed(2)+" g/mL، والمجال معها لا يبلغ ظلمة حقيقية أبدًا وسطوعه المعروض الآن "+sn.ind+"٪. أزل فقاعة الهواء من الأنبوبة من القائمة الجانبية أولًا، ثم طارد أظلم نقطة الحقيقية وسجّل، فأي قراءة تُسجَّل والفقاعة حاضرة تُستبعد ويُسمّى وجودها سببًا.",
      "The bubble clearing step: there is an air bubble in the tube in the path of the light at the concentration "+sn.tubeC.toFixed(2)+" g/mL, and with it the field never reaches a true dark minimum; its displayed brightness now is "+sn.ind+"%. Clear the air bubble from the tube in the side menu first, then hunt the true darkest point and record, for any reading recorded with the bubble present is excluded with its presence named as the cause.")});
  }else if(!ex.ok){
    steps.push({id:"stage",txt:G(
      "خطوة مطاردة أظلم نقطة: الأنبوبة فيها محلول تركيزه "+sn.tubeC.toFixed(2)+" g/mL، والمحلّل واقف الآن عند "+sn.a.toFixed(1)+" درجة وسطوع المجال المعروض "+sn.ind+"٪. اسحب قرص المحلّل ببطء ذهابًا وإيابًا حتى يستقر المجال عند أظلم نقطة، وللاقتراب الأخير اضغط سهمَي حافة القرص خطوة 0.1 درجة أو اضبط بأسهم لوحة المفاتيح، ثم سجّل بموضع وقوف المحلّل نفسه. المحسوب الآن "+sn.counted+" من 5 عند تركيزات مختلفة عددها "+sn.distinct+" من 5.",
      "The darkest point hunting step: the tube holds a solution of concentration "+sn.tubeC.toFixed(2)+" g/mL, and the analyser stands now at "+sn.a.toFixed(1)+" degrees with a displayed field brightness of "+sn.ind+"%. Drag the disc of the analyser slowly back and forth until the field settles at its darkest point; for the final approach tap the step arrows on the rim of the disc, 0.1 degree per tap, or nudge with the keyboard arrow keys, then record at the standing position of the analyser itself. The counted runs of this solution now are "+sn.counted+" of 5 at distinct concentrations numbering "+sn.distinct+" of 5.")});
  }else{
    steps.push({id:"stage",txt:G(
      "بيانات هذا المحلول مكتملة: قياساته المحسوبة خمسة عند خمسة تركيزات مختلفة من قياساتك، فاستخراجه مفتوح في لوحة الرسم والاستخراج. ولو أردت قياس تركيز آخر اختر قارورته واملأ وطارد أظلم نقطة وسجّل من جديد.",
      "The data of this solution is complete: its counted runs are five at five different concentrations from your measurements, so its extraction is open in the graph and extraction panel. If you want to measure another concentration, choose its flask, fill, hunt the darkest point, and record afresh.")});
  }
  if(lastRej87){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة تسجيل لم تدخل جدول هذا المحلول، والسبب هو سبب البوابة نفسها: "+gateName87(lastRej87.gate)+". "+gateRemedy87(lastRej87.gate),
      "The last record press did not enter the table of this solution, and the reason is the gate's own: "+gateName87(lastRej87.gate)+". "+gateRemedy87(lastRej87.gate))});
  }
  if(sn.nozero||sn.gbubble||sn.gbright){
    var causes=[];
    if(sn.nozero)causes.push(G("قياس سُجّل قبل أخذ زاوية الصفر بالماء المقطر، فلا صفر يُطرح منه","a run recorded before the distilled water zero angle was taken, so there is no zero to subtract from it"));
    if(sn.gbubble)causes.push(G("قياس سُجّل وفي الأنبوبة فقاعة هواء في مسار الضوء، فلا ظلمة حقيقية","a run recorded with an air bubble in the tube in the path of the light, so no true dark minimum"));
    if(sn.gbright)causes.push(G("قياس سُجّل والمجال بعيد عن أظلم نقطة بما يتجاوز التسامح 0.1 درجة","a run recorded while the field stood off its darkest point beyond the 0.1 degree tolerance"));
    steps.push({id:"excluded",txt:G(
      "في جدول هذا المحلول قياسات مستبعدة لا تدخل الاستخراج، وأسباب استبعادها معلنة في الجدول نفسه: "+causes.join(G("؛ ","; "))+". القياسات المستبعدة لا تُحسب من حد الخمسة ولا من حد الستة عشر، فأعد قياس تركيزاتها بترتيب المنصة الصحيح: الصفر أولًا، وبلا فقاعة، وعند أظلم نقطة.",
      "The table of this solution holds excluded runs that never enter the extraction, and their causes of exclusion are stated in the table itself: "+causes.join("; ")+". Excluded runs count neither toward the five required nor toward the cap of sixteen, so re-measure their concentrations in the proper order of the bench: the zero first, with no bubble, and at the darkest point.")});
  }
  steps.push({id:"progress",txt:G(
    "تقدّم محلول السكر "+un+": زاوية صفره "+(sn.zeroRec!=null?"مسجلة عند "+sn.zeroRec.toFixed(1)+" درجة":"غير مسجلة بعد")+"، وقياساته المسجلة "+sn.runs+" منها "+sn.counted+" محسوبة عند تركيزات مختلفة عددها "+sn.distinct+" من 5، واستخراجه "+(ex.ok?"مفتوح من قراءاتك":"مقفول حتى تكتمل القياسات الخمسة المحسوبة")+". والمحاليل المكتملة الآن: "+sn.doneN+" من 3، ويكفي أي واحد منها لهدف التجربة.",
    "Progress of sugar solution "+un+": its zero angle is "+(sn.zeroRec!=null?"recorded at "+sn.zeroRec.toFixed(1)+" degrees":"not recorded yet")+", its recorded runs are "+sn.runs+" of which "+sn.counted+" are counted at distinct concentrations numbering "+sn.distinct+" of 5, and its extraction is "+(ex.ok?"open from your readings":"locked until the five counted runs are complete")+". And the solutions complete now: "+sn.doneN+" of 3, and any one of them is enough for the goal of the experiment.")});
  if(sn.runs>=1||sn.zeroRec!=null){
    steps.push({id:"table",txt:G(
      "عندك "+sn.runs+" من قياسات هذا المحلول في الجدول: افتح لوحة «الجدول» من شريط الأدوات وراجع تركيزات صفوفك وقراءات المحلّل والدوران α وحالة كل قياس، واحذف أي صف من زره إن احتجت، وتذكّر أن القياس المستبعد مكتوب عليه سبب استبعاده بنصه. وزر مسح قياسات المحلول في الجدول يبدأ به من جديد بصفر جديد.",
      "You have "+sn.runs+" of the runs of this solution in the table: open the Table panel from the tools rail and review the concentrations of your rows, the analyser readings, the rotation alpha and the state of every run, deleting any row from its button if you need to, and remember that an excluded run carries its cause of exclusion written on it. The clear the runs of this solution button in the table starts it afresh with a new zero.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قياسات المحلول قيد القياس: ستجد فيها تركيز كل قياس وقراءة محلّله وزاوية صفره ودورانه α وحالته، محسوبًا كان أو مستبعدًا بسبب معلن، وزرًا لحذف أي صف وزرًا لمسح قياسات المحلول كلها والبدء من جديد.",
      "The Table panel in the tools rail gathers the runs of the solution in use: there you will find the concentration of every run, its analyser reading, its zero angle, its rotation alpha and its state, counted or excluded with a stated cause, a button to delete any row, and a button to clear all the runs of the solution and start afresh.")});
  }
  steps.push({id:"extract",txt:ex.ok?G(
    "استخراج هذا المحلول مفتوح من قراءاتك: افتح لوحة «الرسم» واقرأ نقاطك على خط α ضد c المار بالأصل، وميله من مجموع حواصل ضرب α في c على مجموع مربعات c، ودورانك النوعي هو هذا الميل مقسومًا على طول الأنبوبة 2 dm، مقابل القيمة المقبولة للسكروز ونسبة خطئه.",
    "The extraction of this solution is open from your readings: open the Graph panel and read your points on the line of alpha against c through the origin, its slope from the sum of the products of alpha times c over the sum of the squares of c, and your specific rotation is that slope divided by the tube length of 2 dm, against the accepted value of sucrose and its percentage error.")
    :G(
    "استخراج هذا المحلول مقفول حتى تكتمل خمسة قياسات محسوبة عند خمسة تركيزات مختلفة: الدوران النوعي ميل خط واحد يلائم نقاطك كلها معًا، فلا استخراج من قياس أو قياسين، وكل ذلك يُحسَب من قراءاتك أنت داخل لوحة الرسم والاستخراج عندما يفتح.",
    "The extraction of this solution is locked until five counted runs at five different concentrations are complete: the specific rotation is the slope of one line fitted to all your points together, so there is no extraction from one or two runs, and all of it is computed from your own readings inside the graph and extraction panel when it opens.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :ex.ok?G(
    "هذا المحلول مكتمل: افتح لوحة «الرسم» واضغط زر «إنهاء التجربة وحفظ النتيجة» هناك، وتذكّر أن المعتمد هو المحلول المركّب وقت الضغط، فلو أردت اعتماد محلول آخر ركّبه أولًا.",
    "This solution is complete: open the Graph panel and press the Finish the experiment and save my result button there, remembering that what is adopted is the solution fitted when you press it, so if you want another solution adopted, fit it first.")
    :G(
    "زر الإنهاء يظهر داخل استخراج المحلول حين تكتمل قياساته الخمسة المحسوبة عند خمسة تركيزات مختلفة، فركّب المحلول المكتمل الذي تريد اعتماد نتيجته واضغطه من لوحة الرسم والاستخراج.",
    "The finish button appears inside the extraction of a solution when its five counted runs at five different concentrations are complete, so fit the completed solution whose result you want adopted and press it from the graph and extraction panel.")});
  return steps;
}
function activeId87(sn){
  if(sn.finished)return "finish";
  if(sn.ex.ok)return "finish";
  if(lastRej87)return "reject";
  return "stage";
}
function sig87(sn){
  return [sn.ix,sn.zeroRec==null?"-":sn.zeroRec,sn.tubeC,sn.bubble?1:0,
    sn.runs,sn.counted,sn.distinct,sn.ex.ok?1:0,sn.finished?1:0,sn.doneN,
    sn.nozero?1:0,sn.gbubble?1:0,sn.gbright?1:0,rejSeq87].join("|");
}
function scheduleGuide87(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide87(false);});
}
function renderGuide87(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap87();if(!sn)return;
  var sg=sig87(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps87(sn),act=activeId87(sn),actIx=0;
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
  var rb=document.getElementById("fs87OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide87(dir){
  var sn=snap87();if(!sn)return;
  var steps=steps87(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide87(true);
}
function openGuide87(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide87(true);
}
function closeGuide87(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide87(true);
}
function toggleGuide87(){
  if(!gEls)return;
  if(gOpen)closeGuide87("rail");else openGuide87();
}
function openPanel87(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:989,button:0}));}catch(e){}
  });
}
function buildStrip87(centre,shell){
  var strip=document.createElement("div");strip.className="fs87g-strip";strip.id="fs87Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs87g-img";
  var main=document.createElement("div");main.className="fs87g-main";
  var head=document.createElement("div");head.className="fs87g-head";
  var title=document.createElement("b");title.className="fs87g-title";
  var count=document.createElement("span");count.className="fs87g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs87g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs87g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs87g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs87g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs87g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs87g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs87g-btn fs87g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs87g-scrim";
  scrim.addEventListener("click",function(){closeGuide87("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide87(-1);});
  next.addEventListener("click",function(){navGuide87(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide87(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel87();});
  close.addEventListener("click",function(){closeGuide87("button");});
}
function ensureGuide87(){
  var shell=document.querySelector("#expStage .fs87-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs87OrbiBtn");
  if(rb&&!rb.getAttribute("data-g87")){
    rb.setAttribute("data-g87","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide87();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs87-centre");
  if(centre&&!centre.querySelector("#fs87Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip87(centre,shell);
    renderGuide87(true);
  }
  var stEl=document.getElementById("plState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide87();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
/* Last record press tracker: compare the fitted solution's
   recorded zero and runs before and after a press of the bench's
   own record button. A press that changed either landed; a press
   that changed nothing while the session is unfinished was
   refused before recording, and the gate is named from the bench
   state at the press itself (the field off its darkest point
   beyond the tolerance at the zero recording, the tube holding
   water with the zero already fixed, or the counted runs cap
   reached). A press that records an excluded run still changes
   the runs, so it lands here; its exclusion cause is the bench's
   own, read from the extraction gates, never from a hidden value.
   The learner's own recorded readings only: no true zero and no
   accepted specific rotation is read for display here. */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest||!t.closest("#plRec"))return;
  var sn0=snap87();if(!sn0)return;
  var preSig=solSig87(sn0.sol),preTube=sn0.tubeC,preZero=sn0.zeroRec,preCounted=sn0.counted;
  setTimeout(function(){
    var sn1=snap87();if(!sn1)return;
    if(solSig87(sn1.sol)!==preSig){
      if(lastRej87){lastRej87=null;rejSeq87++;}
    }
    else if(!sn1.finished){
      var cap=(typeof LAB_POL!=="undefined"&&LAB_POL)?LAB_POL.MAXRUNS:16;
      if(preTube===0&&preZero==null){lastRej87={gate:"zero",t:Date.now()};rejSeq87++;}
      else if(preTube===0){lastRej87={gate:"water",t:Date.now()};rejSeq87++;}
      else if(preCounted>=cap){lastRej87={gate:"cap",t:Date.now()};rejSeq87++;}
      else if(lastRej87){lastRej87=null;rejSeq87++;}
    }
    else if(lastRej87){lastRej87=null;rejSeq87++;}
    scheduleGuide87();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide87();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide87();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide87("escape");
});
document.addEventListener("click",function(e){
  var t=e.target;
  if(t&&t.closest&&t.closest("#plRec"))scheduleGuide87();
});
try{ensureGuide87();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG87=applyLang;
    applyLang=function(l){
      var r=prevLangG87.apply(this,arguments);
      try{gSig="";ensureGuide87();renderGuide87(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
