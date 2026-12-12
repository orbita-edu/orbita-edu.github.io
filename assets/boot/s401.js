
"use strict";
/* =====================================================================
   Exp 57 ONLY (Lab System V2, forty-fourth conversion): Orbi
   guidance strip inside the fullscreen workspace. Additive and
   confined to experiment 57, like the other fs57 blocks: the
   workspace Orbi entry opens a step-by-step guidance strip that
   reads the live bench state (through the module's calc,
   extract and gateKey views) and always lands on the step the
   learner is actually on: switching the power on, approaching
   the tip, dragging it to gaps and recording the stage one
   current points, the stage two line scan, the step
   identification, and finishing. It also remembers the last
   refused record press: the gate name of the last press the
   bench refused (predicted from the bench state at the press
   itself, by the module's own gate mirror, and confirmed by
   the recorded state not changing). Nothing here writes to the
   bench: opening, navigating and closing the strip only read
   state, so the bench snapshot is untouched by the strip (the
   only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its bias, step height, base gap and instrument grids openly,
   and the panels themselves display the standing gap or scan
   position and current, so the strip may repeat those and the
   learner's own recorded rows and computed extraction, but it
   never states a surface's barrier height before the learner's
   own extraction reveals it, never states the step position,
   and never hints how close the standing scan position is to
   the step. The free-ask button opens the existing Orbi panel
   (the same shared conversation, whose bench-context answers
   read this same bench through the platform's live harvest),
   and guidance usage is logged on the session like other lab
   events. Only experiment 57 is affected; every other bench
   keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej57=null,rejSeq57=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess57(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===57&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess57();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf57(b){
  try{
    if(window.ORB_LAB_57&&typeof window.ORB_LAB_57.extract==="function")return window.ORB_LAB_57.extract(b);
  }catch(e){}
  return {ok:false};
}
function calcOf57(b){
  try{
    if(window.ORB_LAB_57&&typeof window.ORB_LAB_57.calc==="function")return window.ORB_LAB_57.calc(b);
  }catch(e){}
  return null;
}
function gateOf57(s){
  try{
    if(window.ORB_LAB_57&&typeof window.ORB_LAB_57.gateKey==="function")return window.ORB_LAB_57.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig57(s){
  try{return JSON.stringify({ix:s.bench.ix,mode:s.bench.mode,samples:s.bench.samples.map(function(x){return [x.rows.length,x.rows.map(function(r){return r.d;}).join(","),x.scanRows.length,x.scanRows.map(function(r){return r.x;}).join(","),x.stepPick==null?"":x.stepPick];})});}catch(e){return "";}
}
function snap57(){
  var s=sess57();if(!s)return null;
  var c=calcOf57(s.bench);if(!c)return null;
  var ex=exOf57(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,done:c.rows,ok:!!c.ok};
}
function gateName57(k){
  if(k==="powerOff")return G("بوابة الطاقة أولًا (التسجيل مرفوض والطاقة مطفأة: لوحتا البيزو والتيار مظلمتان، فلا فجوة تُضبط ولا تيار يُقرأ حتى تشغّل الطاقة بضغط مفتاح الطاقة على واجهة المتحكم في المشهد)","the power first gate (recording is refused while the power is off: both the piezo and current panels are dark, so there is no gap to set and no current to read until you switch the power on by tapping the power rocker on the controller front in the scene)");
  if(k==="tipRetracted")return G("بوابة تقريب الطرف (التسجيل مرفوض لأن الطرف مسحوب بعيدًا عن السطح فلا يعبر أي تيار نفق: قرّبه بوسادة التقريب على واجهة المتحكم قبل أي قياس)","the tip approach gate (recording is refused because the tip is retracted away from the surface, so no tunnelling current flows: approach it with the approach pad on the controller front before any measurement)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy57(k){
  if(k==="powerOff")return G("العلاج إجرائي: اضغط مفتاح الطاقة على واجهة المتحكم لتشغيل المنصة، ثم أكمل خطوتك كما كنت.","The remedy is procedural: tap the power rocker on the controller front to switch the bench on, then continue your step as you were.");
  if(k==="tipRetracted")return G("العلاج إجرائي: اضغط وسادة التقريب على واجهة المتحكم لتقريب الطرف إلى فجوة العمل، ثم سجّل.","The remedy is procedural: tap the approach pad on the controller front to approach the tip to the working gap, then record.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم سجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then record afresh.");
}
function steps57(sn){
  var steps=[];
  var c=sn.c;
  var miss=[];
  if(c.rows<c.minRows)miss.push(G("فجوات مختلفة مسجلة: ","distinct recorded gaps: ")+c.rows+G(" من "," of ")+c.minRows);
  if(c.rows&&c.span<c.minSpan)miss.push(G("امتداد فجوات لا يقل عن 200 pm: امتدادك الآن ","a gap span of at least 200 pm: your span is now ")+c.span+" pm");
  var miss2=[];
  if(c.scan<6)miss2.push(G("مواضع مسح مسجلة: ","recorded scan positions: ")+c.scan+G(" من "," of ")+6);
  else if(!c.jumpSeen)miss2.push(G("مواضع تُظهر قفزة التيار نفسها: أكمل المسح على الخط حتى يقفز التيار في بياناتك","positions that show the current jump itself: continue the scan along the line until the current jumps in your data"));
  if(c.stepPick==null&&c.scan>=6&&c.jumpSeen)miss2.push(G("اختيارك لموضع الدرج من الشرائح في لوحة الرسم والاستخراج","your choice of the step position from the chips in the graph and extraction panel"));
  steps.push({id:"overview",txt:G(
    "هذه منصة مجهر المسح النفقي: رأس مسح على برج بيزو وأنبوب ماسح يحمل طرفًا معدنيًا حادًا فوق سطح ذري، وشاشة مسح تتراكم عليها نقاطك، وواجهة متحكم فيها مفتاح طاقة ونافذة قيمة واقفة ووسادة تقريب وسحب ووسادتا خطوة، ولوحة فجوة بيزو ولوحة تيار نفق عند جهد انحياز ثابت معلن 0.50 V، وثلاثة أسطح A وB وC ارتفاع حاجزها وموضع درجها هما المجهولان. تختار سطحًا، وتسجّل تيار النفق عند فجوات متدرجة فيخرج ميل خط لوغاريتم التيار ارتفاع حاجزك، ثم تمسح خطًا عبر درج سطحي وتحدد موضعه من قفزة التيار.",
    "This is the scanning tunnelling microscope bench: a scan head on a piezo tower and a scanner tube carrying a sharp metal tip above an atomic surface, a scan monitor on which your points build up, a controller front carrying a power rocker, a standing value window, an approach and retract pad and two step pads, a piezo gap panel and a tunnelling current panel at a fixed stated bias of 0.50 V, and three surfaces, A, B and C, whose barrier height and step position are the unknowns. You choose a surface, record the tunnelling current at a series of gaps so the slope of your log current line gives your barrier height, then scan a line across a surface step and identify its position from the current jump.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من نقاطك ومسحك وتحديدك كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your points, your scan and your identification, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: اكتمل السطح "+c.surfaceName+" بمرحلتيه وتحديدك لموضع الدرج، ولوحة الرسم والاستخراج تعرض رسم لوغاريتم تيارك مقابل الفجوة وخطوات الاستخراج بأرقامك: ارتفاع حاجزك من ميل خطك وموضع الدرج الذي حددته وحكمه. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها، أو اختر سطحًا آخر بشريحته وقسه.",
      "The finishing step: surface "+c.surfaceName+" is complete in both its stages with your step identification, and the graph and extraction panel shows the graph of the logarithm of your current against the gap and the extraction steps with your numbers: your barrier height from the slope of your line, and the step position you identified and its verdict. Open the Graph and extraction panel, read your result, then press the finish button in it, or choose another surface with its chip and measure it.")});
  }else if(!c.power){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل المنصة: الطاقة مطفأة ولوحتا البيزو والتيار مظلمتان، فلا قياس ولا تسجيل. السطح قيد القياس الآن "+c.surfaceName+" وجهد انحيازه ثابت ومعلن 0.50 V، ولو أردت غيره اختره بشريحته فوق المشهد. اضغط مفتاح الطاقة على واجهة المتحكم في المشهد لتشغيل المنصة، وتأكد أن الطرف مقرّب بوسادة التقريب.",
      "The switching the bench on step: the power is off and both the piezo and current panels are dark, so there is no measurement and no recording. The surface in use now is "+c.surfaceName+", with a fixed stated bias of 0.50 V; if you want a different one, choose it with its chip above the scene. Tap the power rocker on the controller front in the scene to switch the bench on, and make sure the tip is approached with the approach pad.")});
  }else if(!c.tipIn){
    steps.push({id:"stage",txt:G(
      "خطوة تقريب الطرف: الطرف مسحوب بعيدًا عن السطح ولوحة التيار تقرأ صفرًا، ولا تسجيل حتى يُقرَّب. اضغط وسادة التقريب على واجهة المتحكم في المشهد لتقريب الطرف إلى فجوة العمل، فيعود تيار النفق حيًّا على اللوحة.",
      "The approaching the tip step: the tip is retracted away from the surface and the current panel reads zero, and there is no recording until it is approached. Tap the approach pad on the controller front in the scene to approach the tip to the working gap, so the tunnelling current is live on the panel again.")});
  }else if(c.mode===2&&c.scan>=6&&c.jumpSeen&&c.stepPick==null){
    steps.push({id:"stage",txt:G(
      "خطوة تحديد موضع الدرج: قفزة التيار ظاهرة في بيانات مسحك للسطح "+c.surfaceName+". افتح لوحة «الرسم والاستخراج» واختر موضع الدرج من الشرائح: هو أول موضع قفز فيه التيار قفزته الكبيرة لأن السطح ارتفع فجأة نحو الطرف، ثم اضغط زر الإنهاء فيها.",
      "The identifying the step position step: the current jump shows in your scan data for surface "+c.surfaceName+". Open the Graph and extraction panel and choose the step position from the chips: it is the first position where the current made its large jump because the surface suddenly rose towards the tip, then press the finish button in it.")});
  }else if(c.mode===2){
    steps.push({id:"stage",txt:G(
      "خطوة مسح الخط: أنت في المرحلة الثانية على السطح "+c.surfaceName+" وارتفاع حاجزك من خطك "+(c.phiHat!=null?c.phiHat.toFixed(2):"")+" eV. اسحب الطرف أفقيًا عبر الخط، واضبط موضع المسح بوسادتي الخطوة ±200 pm أو بالأسهم، وسجّل التيار عند مواضع المسح المعلنة كل 200 pm من صفر إلى 2000 pm، حتى ستة مواضع على الأقل وتظهر قفزة التيار في بياناتك. الناقص الآن: "+miss2.join(" · ")+".",
      "The line scan step: you are in stage two on surface "+c.surfaceName+", and your barrier height from your line is "+(c.phiHat!=null?c.phiHat.toFixed(2):"")+" eV. Drag the tip horizontally along the line, refine the scan position with the ±200 pm step pads or the arrows, and record the current at the stated scan positions every 200 pm from 0 to 2000 pm, up to at least six positions with the current jump showing in your data. Still missing: "+miss2.join(" · ")+".")});
  }else if(c.stage1){
    steps.push({id:"stage",txt:G(
      "خطوة فتح المرحلة الثانية: اكتملت المرحلة الأولى للسطح "+c.surfaceName+" وفتح رسمها واستخراجها، وارتفاع حاجزك من ميل خط لوغاريتم تيارك "+(c.phiHat!=null?c.phiHat.toFixed(2):"")+" eV. افتح المرحلة الثانية من شريحتها فوق المشهد وامسح الخط عبر الدرج السطحي، مسجلًا التيار عند مواضع المسح المعلنة.",
      "The opening stage two step: stage one of surface "+c.surfaceName+" is complete, opening its graph and extraction, and your barrier height from the slope of your log current line is "+(c.phiHat!=null?c.phiHat.toFixed(2):"")+" eV. Open stage two from its chip above the scene and scan the line across the surface step, recording the current at the stated scan positions.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة نقاط المرحلة الأولى: الطاقة تعمل والسطح قيد القياس "+c.surfaceName+"، وسجلت "+c.rows+" نقطة من "+c.minRows+" على الأقل بامتداد فجوات "+c.span+" pm. اسحب الطرف رأسيًا إلى فجوة بين 400 و700 pm، واضبطها بوسادتي الخطوة ±10 pm أو بأسهم لوحة المفاتيح، واقرأ التيار على لوحته، ثم اضغط زر تسجيل هذه النقطة. امتد بفجواتك على 200 pm على الأقل. الفجوة الواقفة الآن "+c.gap+" pm والتيار المعروض "+(c.Istanding!=null?c.Istanding.toFixed(3):"")+" nA.",
      "The stage one points step: the power is on, the surface in use is "+c.surfaceName+", and you have recorded "+c.rows+" points of at least "+c.minRows+", across a gap span of "+c.span+" pm. Drag the tip vertically to a gap between 400 and 700 pm, refine it with the step pads of 10 pm or with the keyboard arrows, read the current on its panel, then press Record this point. Span your gaps over at least 200 pm. The standing gap now is "+c.gap+" pm and the displayed current is "+(c.Istanding!=null?c.Istanding.toFixed(3):"")+" nA.")});
  }
  if(lastRej57){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName57(lastRej57.gate)+". "+gateRemedy57(lastRej57.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName57(lastRej57.gate)+". "+gateRemedy57(lastRej57.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: سجلت "+c.rows+" نقطة مرحلة أولى للسطح "+c.surfaceName+" و"+c.scan+" موضع مسح"+(miss.length&&!c.stage1?("، والناقص للمرحلة الأولى الآن: "+miss.join(" · ")):"، واكتملت مرحلتها الأولى")+"، والأسطح المكتملة "+c.doneSurfaces+" من 3، واستخراج السطح قيد القياس "+(sn.ok?"محسوب من أرقامك":"لم يكتمل بعد")+". إكمال سطح واحد يكفي هدف التجربة، ولكل سطح صفوفه ومسحه المحفوظة.",
    "Your progress: you have recorded "+c.rows+" stage one points for surface "+c.surfaceName+" and "+c.scan+" scan positions"+(miss.length&&!c.stage1?(", and still missing for stage one: "+miss.join(" · ")):", and its stage one is complete")+", completed surfaces "+c.doneSurfaces+" of 3, and the extraction of the surface in use is "+(sn.ok?"computed from your numbers":"not complete yet")+". Completing one surface is enough for the goal of the experiment, and each surface keeps its own preserved rows and scan.")});
  if(sn.done){
    steps.push({id:"table",txt:G(
      "عندك "+sn.done+" نقطة مسجلة للسطح "+c.surfaceName+": افتح لوحة «الجدول» من شريط الأدوات وراجع كل نقطة: الفجوة الواقفة والتيار المعروض ولوغاريتمه لحظة التسجيل، ومواضع مسح الخط أسفلها. كل نقطة مسجلة تدخل الرسم والاستخراج، فلا صفوف مستبعدة، لأن البوابات ترفض التسجيل الخاطئ قبل وقوعه، ونقطة جديدة عند فجوة مسجلة تحل محل نقطة تلك الفجوة.",
      "You have "+sn.done+" recorded points for surface "+c.surfaceName+": open the Table panel from the tools rail and review every point: the standing gap, the displayed current and its logarithm at the moment of recording, with the line scan positions below them. Every recorded point enters the graph and the extraction, so there are no excluded rows, because the gates refuse a wrong recording before it lands, and a new point at a recorded gap replaces the point of that gap.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع نقاط السطح قيد القياس: كل نقطة فيها الفجوة الواقفة على لوحة البيزو والتيار كما عرضته لوحته ولوغاريتمه لحظة التسجيل، ومواضع مسح الخط في المرحلة الثانية. لا يوجد ما تكتبه بيدك: الفجوة الواقفة وقراءة التيار لحظة التسجيل هما القياس نفسه.",
      "The Table panel in the tools rail gathers the points of the surface in use: every point carries the standing gap on the piezo panel and the current as its panel displayed it, with its logarithm, at the moment of recording, with the line scan positions in stage two. There is nothing to type: the standing gap and the current reading at the instant of recording are the measurement itself.")});
  }
  steps.push({id:"verdict",txt:c.stage1?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: رسم لوغاريتم تيارك مقابل الفجوة، ومقدار ميل خطك هو ثابت الاضمحلال 2κ، ومنه ارتفاع حاجزك بالعلاقة المعلنة مقابل المقبول لهذا السطح ونسبة خطئك، وموضع الدرج الذي حددته من قفزة التيار وحكمه، بعد أن سجلت كل نقطة وموضع بنفسك.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your numbers: the graph of the logarithm of your current against the gap, the magnitude of your slope being the decay constant 2 kappa, and from it your barrier height by the stated relation against the accepted value of this surface and your percentage error, and the step position you identified from the current jump and its verdict, after you recorded every point and position yourself.")
    :G(
    "لوحة الرسم والاستخراج ترسم لوغاريتم تيارك مقابل الفجوة وتستخرج ارتفاع حاجزك من ميل الخط متى سجلت ست فجوات مختلفة على الأقل تمتد على 200 pm على الأقل لسطح واحد، لكنها مقفلة قبل ذلك وتسمّي الناقص، لأن خطًا من فجوات متكدسة في مدى ضيق يتأرجح ميله مع أصغر خطأ قراءة.",
    "The graph and extraction panel plots the logarithm of your current against the gap and extracts your barrier height from the slope of the line once you have recorded at least six different gaps spanning at least 200 pm for one surface, but it is locked before that and names what is missing, because a line from gaps crowded into a narrow range has a slope that swings with the smallest reading error.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك وتحديدك ودرجتك تُحفَظ من نقاطك ومسحك أنت. ولو أردت سطحًا آخر اختره بشريحته أولًا، فالإنهاء يعتمد السطح قيد القياس المكتمل.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction, your identification and your score are saved from your own points and scan. If you want another surface, choose it with its chip first, for finishing adopts the completed surface in use.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين تكتمل مرحلتا سطح واحد: ست فجوات على الأقل بامتداد 200 pm على الأقل في الأولى، وستة مواضع مسح على الأقل تُظهر قفزة التيار وتحديدك لموضع الدرج في الثانية، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when both stages of one surface are complete: at least six gaps spanning at least 200 pm in stage one, and at least six scan positions showing the current jump with your step identification in stage two, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId57(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej57)return "reject";
  return "stage";
}
function sig57(sn){
  return [sn.c.ix,sn.c.power?1:0,sn.c.tipIn?1:0,sn.c.mode,sn.c.gap,sn.c.scanX,
    sn.c.rows,sn.c.scan,sn.c.stage1?1:0,sn.c.jumpSeen?1:0,sn.c.stepPick==null?"":sn.c.stepPick,
    sn.ok?1:0,sn.finished?1:0,sn.c.doneSurfaces,rejSeq57].join("|");
}
function scheduleGuide57(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide57(false);});
}
function renderGuide57(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap57();if(!sn)return;
  var sg=sig57(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps57(sn),act=activeId57(sn),actIx=0;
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
  var rb=document.getElementById("fs57OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide57(dir){
  var sn=snap57();if(!sn)return;
  var steps=steps57(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide57(true);
}
function openGuide57(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide57(true);
}
function closeGuide57(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide57(true);
}
function toggleGuide57(){
  if(!gEls)return;
  if(gOpen)closeGuide57("rail");else openGuide57();
}
function openPanel57(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip57(centre,shell){
  var strip=document.createElement("div");strip.className="fs57g-strip";strip.id="fs57Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs57g-img";
  var main=document.createElement("div");main.className="fs57g-main";
  var head=document.createElement("div");head.className="fs57g-head";
  var title=document.createElement("b");title.className="fs57g-title";
  var count=document.createElement("span");count.className="fs57g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs57g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs57g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs57g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs57g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs57g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs57g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs57g-btn fs57g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs57g-scrim";
  scrim.addEventListener("click",function(){closeGuide57("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide57(-1);});
  next.addEventListener("click",function(){navGuide57(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide57(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel57();});
  close.addEventListener("click",function(){closeGuide57("button");});
}
function ensureGuide57(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[57])return;
  var shell=document.querySelector("#expStage .fs57-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs57OrbiBtn");
  if(rb&&!rb.getAttribute("data-g57")){
    rb.setAttribute("data-g57","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide57();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs57-centre");
  if(centre&&!centre.querySelector("#fs57Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip57(centre,shell);
    renderGuide57(true);
  }
  var stEl=document.getElementById("stmState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide57();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#stmRec"))return;
  var sn0=snap57();if(!sn0)return;
  var preSig=stateSig57(sn0.s);
  var predicted=sn0.finished?null:gateOf57(sn0.s);
  setTimeout(function(){
    var sn1=snap57();if(!sn1)return;
    if(stateSig57(sn1.s)!==preSig){
      if(lastRej57){lastRej57=null;rejSeq57++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej57={gate:predicted,t:Date.now()};rejSeq57++;
    }
    else if(lastRej57){lastRej57=null;rejSeq57++;}
    scheduleGuide57();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide57();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide57();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide57("escape");
});
try{ensureGuide57();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG57=applyLang;
    applyLang=function(l){
      var r=prevLangG57.apply(this,arguments);
      try{gSig="";ensureGuide57();renderGuide57(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
