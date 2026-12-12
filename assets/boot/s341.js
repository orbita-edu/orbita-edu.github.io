
"use strict";
/* =====================================================================
   Exp 77 ONLY (Lab System V2, thirty-second conversion): Orbi
   inside the lab. The compact Orbi entry in the workspace rail
   now opens a guidance strip instead of jumping straight to the
   chat panel. The strip shows ONE step at a time, and every step
   text is generated at render time from the live state of this
   bench alone: which cell is fitted, its phase, its calibrated
   constant once measured, the prepared concentration, whether
   a rinse is needed, the resistance and temperature the
   displays show, how many counted, distinct and excluded runs
   the fitted cell holds, whether its extraction is open, and
   the gate name of the last press the bench refused (predicted
   from the bench state at the press itself, by the module's
   own gate mirror, and confirmed by the recorded state not
   changing). Nothing here writes to the bench: opening,
   navigating and closing the strip only read state, so the
   bench snapshot is untouched by the strip (the only writes
   are the guidance usage events appended to session.guideLog,
   beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its standard, its concentrations, its meter and thermometer
   displays and its calibrated constant openly, so the strip
   may repeat those and the learner's own recorded rows and
   computed extraction; it never states a cell's hidden true
   constant, and never says how close a computed extraction is
   to any target. The free-ask button opens the existing Orbi
   panel (the same shared conversation, whose bench-context
   answers read this same bench through the platform's live
   harvest), and guidance usage is logged on the session like
   other lab events. Only experiment 77 is affected; every
   other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej77=null,rejSeq77=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess77(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===77&&s.bench&&s.bench.cells)?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess77();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf77(b){
  try{
    if(window.ORB_LAB_77&&typeof window.ORB_LAB_77.extract==="function")return window.ORB_LAB_77.extract(b);
  }catch(e){}
  return {ok:false,counted:[],excluded:[],gates:{counted:0,distinct:0,need:4}};
}
function calcOf77(b){
  try{
    if(window.ORB_LAB_77&&typeof window.ORB_LAB_77.calc==="function")return window.ORB_LAB_77.calc(b);
  }catch(e){}
  return null;
}
function gateOf77(s){
  try{
    if(window.ORB_LAB_77&&typeof window.ORB_LAB_77.gateKey==="function")return window.ORB_LAB_77.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig77(s){
  try{return JSON.stringify({cur:s.bench.cur,cells:s.bench.cells.map(function(c){return {p:c.phase,K:c.Kcal,r:c.runs};})});}catch(e){return "";}
}
function snap77(){
  var s=sess77();if(!s)return null;
  var c=calcOf77(s.bench);if(!c)return null;
  var ex=exOf77(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,counted:c.counted,distinct:c.distinct,total:c.runs,excluded:c.excluded,ok:!!c.ok};
}
function gateName77(k){
  if(k==="calibrate")return G("بوابة المعايرة أولًا (لا تسجيل والخلية خارج المحلول القياسي: مقياس المقاومة لا يعرض قراءة أصلًا قبل غمر الخلية، فلا ثابت يُحسب حتى تنزل الخلية إلى القياسي وتظهر مقاومتها وحرارته على الشاشتين)","the calibration first gate (no recording while the cell is out of the standard: the resistance meter displays no reading at all before the cell is immersed, so no constant is computed until the cell goes down into the standard and its resistance and temperature show on the two displays)");
  if(k==="prepare")return G("بوابة التحضير أولًا (لا تسجيل في خطوة التحضير: الكأس فارغ ولا محلول يوجد لتُقاس مقاومته حتى تختار تركيزك بلمس وعاء تحضيره)","the preparation first gate (no recording in the preparation step: the beaker is empty and there is no solution in existence whose resistance could be measured until you choose your concentration by touching its preparation vessel)");
  if(k==="immerse")return G("بوابة الغمر أولًا (لا تسجيل والخلية خارج المحلول الجاهز: الشاشتان لا تعرضان قراءة حتى تنزل الخلية إلى المحلول، وبعد الشطف بالماء المقطر إن كانت تحمل غشاء محلول سابق مختلف)","the immersion first gate (no recording while the cell is out of the prepared solution: the two displays show no reading until the cell goes down into the solution, after a distilled water rinse if it carries a film of a previous different solution)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy77(k){
  if(k==="calibrate")return G("العلاج إجرائي: المس الخلية المركبة في المشهد فتنزل إلى كأس المحلول القياسي 0.01 M، واقرأ مقاومته وحرارته على الشاشتين، وعندها تحفظ ضغطة التسجيل القراءتين وتحسب ثابت الخلية.","The remedy is procedural: touch the fitted cell in the scene and it lowers into the beaker of the 0.01 M standard; read its resistance and temperature on the two displays, and then a record press saves the two readings and computes the cell constant.");
  if(k==="prepare")return G("العلاج إجرائي: المس وعاء تحضير في المشهد، زجاجة المحلول الأصلي 0.100 M أو دورقًا حجميًا لتخفيف معلوم، فيتحدد التركيز باختيارك ويظهر المحلول في الكأس.","The remedy is procedural: touch a preparation vessel in the scene, the 0.100 M stock bottle or a volumetric flask for a known dilution, so the concentration is set by your choice and the solution appears in the beaker.");
  if(k==="immerse")return G("العلاج إجرائي: اشطف الخلية بلمس زجاجة الماء المقطر إن كانت تحمل غشاء محلول سابق مختلف التركيز، ثم المس الخلية فتنزل إلى المحلول، وعندها تحفظ ضغطة التسجيل مقاومته وحرارته كما تعرضان.","The remedy is procedural: rinse the cell by touching the distilled water bottle if it carries a film of a previous solution of a different concentration, then touch the cell and it lowers into the solution, and then a record press saves its resistance and temperature exactly as displayed.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم قس وسجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then measure and record afresh.");
}
function steps77(sn){
  var steps=[];
  var c=sn.c;
  steps.push({id:"overview",txt:G(
    "هذه منصة توصيلية كهربائية للمحاليل لقياس التوصيلية المولية عند التخفيف اللانهائي لكلوريد البوتاسيوم: صينية عليها ثلاث خلايا توصيلية لكل منها ثابتها المختلف، ومقياس مقاومة رقمي أصغر تدريج فيه 0.1 Ω تحت 200 Ω و1 Ω فوقها، وترمومتر رقمي أصغر تدريج فيه 0.1 °C، وكأس محلول وخلية على حامل وزجاجة ماء مقطر وأوعية تحضير بالتخفيف من محلول أصلي 0.100 M. تعاير الخلية بمحلول قياسي، ثم تقيس محاليل بتركيزات مختلفة، ومقطع خط كولراوش من قياساتك عند الجذر صفر هو Λ° نفسه.",
    "This is an electrical conductivity of solutions bench for measuring the molar conductivity at infinite dilution of potassium chloride: a tray with three conductivity cells, each with its own different constant; a digital resistance meter whose least count is 0.1 ohm below 200 ohm and 1 ohm above it; a digital thermometer whose least count is 0.1 °C; a solution beaker, a cell on a stand, a distilled water bottle and dilution preparation vessels from a 0.100 M stock. You calibrate the cell with a standard, then measure solutions at different concentrations, and the intercept of the Kohlrausch line from your runs at root zero is Lambda degree itself.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من قياساتك المحسوبة كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your counted runs, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: مقطع خط كولراوش محسوب من قياساتك على الخلية "+"ABC"[c.cur]+"، ولوحة الرسم والاستخراج تعرضه مع ميل الخط ونسبة خطئك عن المقبول 149.9 S·cm²/mol. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها، أو حضّر تركيزًا آخر لإضافة نقطة إلى خطك.",
      "The finishing step: the intercept of the Kohlrausch line is computed from your runs on cell "+"ABC"[c.cur]+", and the graph and extraction panel shows it with the slope of the line and your percentage error against the accepted 149.9 S cm squared per mol. Open the Graph and extraction panel, read your result, then press the finish button in it, or prepare another concentration to add a point to your line.")});
  }else if(c.phase==="cal"){
    steps.push({id:"stage",txt:G(
      "خطوة المعايرة: الخلية "+"ABC"[c.cur]+" مركبة نظيفة جافة على الحامل بجانب كأس المحلول القياسي 0.01 M الذي توصيليته المعلنة 0.1413 S/m عند 25 °C. المس الخلية في المشهد فتنزل إلى القياسي، فيعرض مقياس المقاومة مقاومته والترمومتر حرارته، ثم اضغط «تسجيل القراءة» فيُحسب ثابت الخلية من قراءتيك. ولو أردت خلية أخرى المسها في الصينية أولًا.",
      "The calibration step: cell "+"ABC"[c.cur]+" is fitted, clean and dry on the stand beside the beaker of the 0.01 M standard whose stated conductivity is 0.1413 S/m at 25 °C. Touch the cell in the scene and it lowers into the standard, and the resistance meter shows its resistance and the thermometer its temperature; then press Record reading and the cell constant is computed from your two readings. To work on another cell, touch it on the tray first.")});
  }else if(c.phase==="calMeas"){
    steps.push({id:"stage",txt:G(
      "خطوة تسجيل قراءتي القياسي: الخلية مغمورة في المحلول القياسي والمقياس يعرض "+(c.dispR!=null?(c.dispR<200?c.dispR.toFixed(1):Math.round(c.dispR)):"")+" Ω والترمومتر يعرض "+(c.dispT!=null?c.dispT.toFixed(1):"")+" °C. اضغط «تسجيل القراءة» فيُلتقط المعروض كما هو ويُحسب ثابت الخلية من توصيلية القياسي عند حرارتك في مقاومته، ويُقارن بالاسمي المطبوع 1.00 cm⁻¹.",
      "The recording the two standard readings step: the cell is immersed in the standard, the meter shows "+(c.dispR!=null?(c.dispR<200?c.dispR.toFixed(1):Math.round(c.dispR)):"")+" ohm and the thermometer shows "+(c.dispT!=null?c.dispT.toFixed(1):"")+" °C. Press Record reading and what is displayed is captured exactly as it stands, and the cell constant is computed from the conductivity of the standard at your temperature times its resistance, and compared with the printed nominal 1.00 per cm.")});
  }else if(c.phase==="prep"){
    steps.push({id:"stage",txt:G(
      "خطوة تحضير محلول: ثابت الخلية من معايرتك "+(c.Kcal!=null?c.Kcal.toFixed(3):"")+" cm⁻¹، وقياساتك المحسوبة "+sn.counted+" بتركيزات مميزة "+sn.distinct+". المس وعاء تحضير في المشهد: زجاجة الأصلي 0.100 M بلا تخفيف، أو دورقًا حجميًا فيُؤخذ حجم من الأصلي ويُكمل بالماء المقطر إلى 100 mL. غيّر التركيز من قياس لآخر حتى تتعدد نقاط خطك عبر المدى كله.",
      "The preparing a solution step: the cell constant from your calibration is "+(c.Kcal!=null?c.Kcal.toFixed(3):"")+" per cm, and your counted runs are "+sn.counted+" at distinct concentrations "+sn.distinct+". Touch a preparation vessel in the scene: the stock bottle, 0.100 M undiluted, or a volumetric flask, so a volume of the stock is made up with distilled water to 100 mL. Change the concentration from run to run so your line gains points across the whole range.")});
  }else if(c.phase==="cell"&&c.needRinse){
    steps.push({id:"stage",txt:G(
      "خطوة الشطف قبل الغمر: المحلول جاهز بتركيز "+(c.curC!=null?c.curC.toFixed(3):"")+" M، لكن الخلية تحمل غشاء المحلول السابق المختلف التركيز ولم تُشطف. المس زجاجة الماء المقطر في المشهد لشطفها أولًا، فغمرها الآن يلوث هذا المحلول ويُستبعد القياس من الاستخراج بسبب معلن.",
      "The rinsing before immersion step: the solution is ready at a concentration of "+(c.curC!=null?c.curC.toFixed(3):"")+" M, but the cell carries a film of the previous solution of a different concentration and was not rinsed. Touch the distilled water bottle in the scene to rinse it first, for immersing it now contaminates this solution and the run is excluded from the extraction for a stated cause.")});
  }else if(c.phase==="cell"){
    steps.push({id:"stage",txt:G(
      "خطوة غمر الخلية: المحلول جاهز في الكأس بتركيز "+(c.curC!=null?c.curC.toFixed(3):"")+" M والخلية نظيفة أو مشطوفة. المس الخلية في المشهد فتنزل إلى المحلول، فيعرض مقياس المقاومة مقاومته والترمومتر حرارته.",
      "The immersing the cell step: the solution is ready in the beaker at a concentration of "+(c.curC!=null?c.curC.toFixed(3):"")+" M and the cell is clean or rinsed. Touch the cell in the scene and it lowers into the solution, and the resistance meter shows its resistance and the thermometer its temperature.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة تسجيل قراءتي المحلول: الخلية مغمورة في محلول "+(c.curC!=null?c.curC.toFixed(3):"")+" M والمقياس يعرض "+(c.dispR!=null?(c.dispR<200?c.dispR.toFixed(1):Math.round(c.dispR)):"")+" Ω والترمومتر يعرض "+(c.dispT!=null?c.dispT.toFixed(1):"")+" °C. اضغط «تسجيل القراءة» فيُلتقط المعروض كما هو، وتُحسب التوصيلية النوعية من ثابت الخلية على مقاومتك مصححة إلى 25 °C، ومنها التوصيلية المولية، وحالة القياس محسوبًا أو مستبعدًا وسبب استبعاده.",
      "The recording the two solution readings step: the cell is immersed in the "+(c.curC!=null?c.curC.toFixed(3):"")+" M solution, the meter shows "+(c.dispR!=null?(c.dispR<200?c.dispR.toFixed(1):Math.round(c.dispR)):"")+" ohm and the thermometer shows "+(c.dispT!=null?c.dispT.toFixed(1):"")+" °C. Press Record reading and what is displayed is captured exactly as it stands, and the specific conductivity is computed from the cell constant over your resistance, corrected to 25 °C, and from it the molar conductivity, and the status of the run, counted or excluded and the cause of its exclusion.")});
  }
  if(lastRej77){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName77(lastRej77.gate)+". "+gateRemedy77(lastRej77.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName77(lastRej77.gate)+". "+gateRemedy77(lastRej77.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك على الخلية المركبة "+"ABC"[c.cur]+": سجلت "+sn.total+" قياسًا، منها "+sn.counted+" محسوب بتركيزات مميزة "+sn.distinct+" و"+sn.excluded+" مستبعد، والاستخراج يحتاج 4 قياسات محسوبة بأربعة تركيزات مختلفة على الخلية نفسها، واستخراجك "+(sn.ok?"محسوب من قياساتك":"لم يفتح بعد")+". وإكمال أي خلية من الثلاث يحقق هدف التجربة.",
    "Your progress on the fitted cell "+"ABC"[c.cur]+": you have recorded "+sn.total+" runs, of which "+sn.counted+" are counted at distinct concentrations "+sn.distinct+" and "+sn.excluded+" excluded, and the extraction needs 4 counted runs at four different concentrations on the one cell, and your extraction is "+(sn.ok?"computed from your runs":"not open yet")+". Completing any one of the three cells achieves the aim of the experiment.")});
  if(sn.total){
    steps.push({id:"table",txt:G(
      "عندك "+sn.total+" قياس مسجل على الخلية المركبة: افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف: التركيز الذي حضّرته، والمقاومة والحرارة كما قرأتهما، والتوصيلية النوعية والمولية المحسوبتين بثابت معايرتك، وجذر التركيز، وحالة القياس. نزول التوصيلية المولية كلما زاد التركيز هو خط كولراوش نفسه قبل رسمه، والصف المستبعد يسمّي الجدول سببه بعينه.",
      "You have "+sn.total+" recorded runs on the fitted cell: open the Table panel from the tools rail and review every row: the concentration you prepared, the resistance and temperature as you read them, the specific and molar conductivities computed with your calibrated constant, the root of the concentration, and the status of the run. The fall of the molar conductivity as the concentration rises is the Kohlrausch line itself before it is plotted, and the table names the exact cause of an excluded row.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قياسات الخلية المركبة: كل صف فيه التركيز والمقاومة والحرارة والتوصيلية النوعية والمولية وجذر التركيز وحالة القياس محسوبًا أو مستبعدًا وسبب الاستبعاد. لا يوجد ما تكتبه بيدك: قراءتا الشاشتين كما تعرضان لحظة التسجيل هما القياس نفسه.",
      "The Table panel in the tools rail gathers the runs of the fitted cell: every row carries the concentration, the resistance, the temperature, the specific and molar conductivities, the root of the concentration and the status of the run, counted or excluded and the cause of the exclusion. There is nothing to type: the readings of the two displays as they show at the instant of recording are the measurement itself.")});
  }
  steps.push({id:"verdict",txt:sn.ok?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: نقاط توصيليتك المولية ضد جذر التركيز على خط كولراوش، وميل الخط، ومقطعه عند الجذر صفر وهو Λ°، ونسبة خطئك عن المقبول 149.9 S·cm²/mol. لاحظ أن المقطع أعلى من كل قيمة قستها فعلًا، وهو معنى الاستكمال إلى تخفيف لا يُقاس.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your numbers: your molar conductivity points against the root of the concentration on the Kohlrausch line, the slope of the line, its intercept at root zero, which is Lambda degree, and your percentage error against the accepted 149.9 S cm squared per mol. Note that the intercept is higher than every value you actually measured, which is the meaning of extrapolating to a dilution that cannot be measured.")
    :G(
    "لوحة الرسم والاستخراج ترسم التوصيلية المولية ضد الجذر التربيعي للتركيز من قياساتك وتحسب ميل خط كولراوش ومقطعه متى اكتملت 4 قياسات محسوبة بأربعة تركيزات مختلفة، لكنها مقفلة قبل ذلك وتسمّي ما ينقصك، لأن مقطع خط من نقطة أو نقطتين ليس استخراجًا لحد تخفيف لانهائي.",
    "The graph and extraction panel plots the molar conductivity against the square root of the concentration from your runs and computes the slope of the Kohlrausch line and its intercept once 4 counted runs at four different concentrations are complete, but it is locked before that and names what you are missing, because the intercept of a line from one or two points is not an extraction of an infinite dilution limit.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من قياساتك أنت.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own runs.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين يكتمل الاستخراج بأربعة قياسات محسوبة مختلفة التركيز، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when the extraction is complete with four counted runs at different concentrations, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId77(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej77)return "reject";
  return "stage";
}
function sig77(sn){
  return [sn.c.cur,sn.c.phase,sn.c.Kcal!=null?sn.c.Kcal.toFixed(3):"-",sn.c.curC!=null?sn.c.curC:"-",
    sn.c.rinsed?1:0,sn.c.needRinse?1:0,sn.total,sn.counted,sn.distinct,sn.excluded,
    sn.ok?1:0,sn.finished?1:0,rejSeq77].join("|");
}
function scheduleGuide77(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide77(false);});
}
function renderGuide77(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap77();if(!sn)return;
  var sg=sig77(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps77(sn),act=activeId77(sn),actIx=0;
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
  var rb=document.getElementById("fs77OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide77(dir){
  var sn=snap77();if(!sn)return;
  var steps=steps77(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide77(true);
}
function openGuide77(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide77(true);
}
function closeGuide77(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide77(true);
}
function toggleGuide77(){
  if(!gEls)return;
  if(gOpen)closeGuide77("rail");else openGuide77();
}
function openPanel77(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip77(centre,shell){
  var strip=document.createElement("div");strip.className="fs77g-strip";strip.id="fs77Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs77g-img";
  var main=document.createElement("div");main.className="fs77g-main";
  var head=document.createElement("div");head.className="fs77g-head";
  var title=document.createElement("b");title.className="fs77g-title";
  var count=document.createElement("span");count.className="fs77g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs77g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs77g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs77g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs77g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs77g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs77g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs77g-btn fs77g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs77g-scrim";
  scrim.addEventListener("click",function(){closeGuide77("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide77(-1);});
  next.addEventListener("click",function(){navGuide77(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide77(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel77();});
  close.addEventListener("click",function(){closeGuide77("button");});
}
function ensureGuide77(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[77])return;
  var shell=document.querySelector("#expStage .fs77-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs77OrbiBtn");
  if(rb&&!rb.getAttribute("data-g77")){
    rb.setAttribute("data-g77","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide77();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs77-centre");
  if(centre&&!centre.querySelector("#fs77Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip77(centre,shell);
    renderGuide77(true);
  }
  var stEl=document.getElementById("kcState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide77();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#kcRec"))return;
  var sn0=snap77();if(!sn0)return;
  var preSig=stateSig77(sn0.s);
  var predicted=sn0.finished?null:gateOf77(sn0.s);
  setTimeout(function(){
    var sn1=snap77();if(!sn1)return;
    if(stateSig77(sn1.s)!==preSig){
      if(lastRej77){lastRej77=null;rejSeq77++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej77={gate:predicted,t:Date.now()};rejSeq77++;
    }
    else if(lastRej77){lastRej77=null;rejSeq77++;}
    scheduleGuide77();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide77();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide77();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide77("escape");
});
try{ensureGuide77();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG77=applyLang;
    applyLang=function(l){
      var r=prevLangG77.apply(this,arguments);
      try{gSig="";ensureGuide77();renderGuide77(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
