
"use strict";
/* =====================================================================
   Exp 58 ONLY (Lab System V2, forty-fifth conversion): Orbi
   guidance strip inside the fullscreen workspace. Additive and
   confined to experiment 58, like the other fs58 blocks: the
   workspace Orbi entry opens a step-by-step guidance strip that
   reads the live bench state (through the module's calc,
   extract and gateKey views) and always lands on the step the
   learner is actually on: switching the power on, recording
   the two diffraction spot positions, the five Brownian steps,
   and finishing. It also remembers the last refused record
   press: the gate name of the last press the bench refused
   (predicted from the bench state at the press itself, by the
   module's own gate mirror, and confirmed by the recorded
   state not changing). Nothing here writes to the bench:
   opening, navigating and closing the strip only read state,
   so the bench snapshot is untouched by the strip (the only
   writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its wavelength, screen distance, bath temperature, viscosity
   and step intervals openly, and the scene windows themselves
   display the standing marker and crosshair, so the strip may
   repeat those and the learner's own recorded positions and
   computed extraction, but it never states a suspension's
   particle size before the learner's own extraction reveals
   it, and never hints how close the standing marker or
   crosshair is to a spot centre or the settled particle. The
   free-ask button opens the existing Orbi panel (the same
   shared conversation, whose bench-context answers read this
   same bench through the platform's live harvest), and
   guidance usage is logged on the session like other lab
   events. Only experiment 58 is affected; every other bench
   keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej58=null,rejSeq58=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess58(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===58&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess58();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf58(b){
  try{
    if(window.ORB_LAB_58&&typeof window.ORB_LAB_58.extract==="function")return window.ORB_LAB_58.extract(b);
  }catch(e){}
  return {ok:false};
}
function calcOf58(b){
  try{
    if(window.ORB_LAB_58&&typeof window.ORB_LAB_58.calc==="function")return window.ORB_LAB_58.calc(b);
  }catch(e){}
  return null;
}
function gateOf58(s){
  try{
    if(window.ORB_LAB_58&&typeof window.ORB_LAB_58.gateKey==="function")return window.ORB_LAB_58.gateKey(s);
  }catch(e){}
  return null;
}
function stateSig58(s){
  try{return JSON.stringify({ix:s.bench.ix,stage:s.bench.stage,samples:s.bench.samples.map(function(x){return [x.recL,x.recR,x.rows.length,x.step,x.done2?1:0];})});}catch(e){return "";}
}
function snap58(){
  var s=sess58();if(!s)return null;
  var c=calcOf58(s.bench);if(!c)return null;
  var ex=exOf58(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,done:c.spots+c.steps,ok:!!c.ok};
}
function gateName58(k){
  if(k==="powerOff")return G("بوابة الطاقة أولًا (التسجيل مرفوض والطاقة مطفأة: البقع والجسيم مظلمة، فلا موضع ولا إحداثيات تُقرأ حتى تشغّل الطاقة بضغط مفتاح الطاقة على لوحة التحكم أسفل المشهد)","the power first gate (recording is refused while the power is off: the spots and the particle are dark, so no position and no coordinates are read until you switch the power on by tapping the power rocker on the control deck at the foot of the scene)");
  if(k==="wrongSideL")return G("بوابة جانب الهدف الأيسر (التسجيل مرفوض لأن الهدف الأيسر يقع يسار البقعة المركزية والعلامة واقفة عند الصفر أو يمينه: اسحب العلامة إلى اليسار من الصفر حتى يقف خطها على مركز بقعة الرتبة ‎-1)","the left target side gate (recording is refused because the left target sits to the left of the central spot and the marker stands at zero or to its right: drag the marker to the left of zero until its line stands on the centre of the order -1 spot)");
  if(k==="wrongSideR")return G("بوابة جانب الهدف الأيمن (التسجيل مرفوض لأن الهدف الأيمن يقع يمين البقعة المركزية والعلامة واقفة عند الصفر أو يساره: اسحب العلامة إلى اليمين من الصفر حتى يقف خطها على مركز بقعة الرتبة ‎+1)","the right target side gate (recording is refused because the right target sits to the right of the central spot and the marker stands at zero or to its left: drag the marker to the right of zero until its line stands on the centre of the order +1 spot)");
  if(k==="notSettled")return G("بوابة استقرار الجسيم (التسجيل مرفوض لأن الجسيم لم يستقر بعد في هذه الخطوة: شغّل ساعة الإيقاف حتى الفترة المعلنة للخطوة ثم أوقفها، فيستقر الجسيم عند موضعه الجديد، وبعدها سجّل موضعه)","the particle settling gate (recording is refused because the particle has not settled yet in this step: run the stopwatch to the stated interval of the step and stop it, and the particle settles at its new position, and only then record its position)");
  if(k==="alreadyDone")return G("بوابة اكتمال الخطوات (الخطوات الخمس لهذا المعلّق مسجلة بالفعل، فلا خطوة سادسة تُسجَّل: انظر الاستخراج في لوحته)","the steps complete gate (all five steps of this suspension are already recorded, so no sixth step is recorded: see the extraction in its panel)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy58(k){
  if(k==="powerOff")return G("العلاج إجرائي: اضغط مفتاح الطاقة على لوحة التحكم لتشغيل المنصة، ثم أكمل خطوتك كما كنت.","The remedy is procedural: tap the power rocker on the control deck to switch the bench on, then continue your step as you were.");
  if(k==="wrongSideL"||k==="wrongSideR")return G("العلاج إجرائي: تأكد من شريحة الهدف المختارة، واسحب العلامة إلى جانب بقعته من المركز، واضبطها بوسادتي الخطوة ±0.5 cm، ثم سجّل.","The remedy is procedural: check the chosen target chip, drag the marker to the side of its spot from the centre, refine it with the step pads, then record.");
  if(k==="notSettled")return G("العلاج إجرائي: أكمل تشغيل ساعة الإيقاف حتى فترة الخطوة المعلنة على الأقل ثم أوقفها، وحاذِ الشعيرة على الجسيم المستقر، ثم سجّل.","The remedy is procedural: run the stopwatch on to at least the stated interval of the step and stop it, align the crosshair on the settled particle, then record.");
  if(k==="alreadyDone")return G("العلاج إجرائي: افتح لوحة الرسم والاستخراج واقرأ نتيجتك واضغط زر الإنهاء فيها، أو احذف آخر خطوة من الجدول إن أردت إعادة قياسها.","The remedy is procedural: open the graph and extraction panel, read your result and press the finish button in it, or delete the last step from the table if you want to remeasure it.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم سجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then record afresh.");
}
function steps58(sn){
  var steps=[];
  var c=sn.c;
  var miss=[];
  if(!c.stage1)miss.push(G("موضعا بقعتي الرتبة الأولى مسجلين: ","both first order spot positions recorded: ")+c.spots+G(" من "," of ")+2);
  var miss2=[];
  if(c.steps<5)miss2.push(G("خطوات براونية مسجلة: ","recorded Brownian steps: ")+c.steps+G(" من "," of ")+5);
  steps.push({id:"overview",txt:G(
    "هذه منصة قياس حجم الجسيمات النانوية بمسطرتين مستقلتين: سكة بصرية بليزر أخضر معلن الطول الموجي 532 nm وعينة وشاشة بعدها المعلن 0.50 m بمسطرة سنتيمترية وعلامة قياس تُسحب باليد ولوحة تحكم أسفل المشهد فيها مفتاح طاقة ونافذة قيمة واقفة ووسادتا خطوة، وفي المرحلة الثانية منظر مجهر بشبكة ميكرومترية وشعيرة تصويب وترمومتر وساعة إيقاف، وثلاثة معلّقات لاتكس A وB وC حجم جسيماتها هو المجهول. تختار معلّقًا، وتسجّل موضعي بقعتي حيوده فيخرج تباعد جسيماته، ثم تتتبع رقص جسيم واحد منه براونيًا خمس خطوات فيخرج نصف قطره، وتقارن المسطرتين.",
    "This is the nanoparticle sizing bench with two independent rulers: an optical rail with a green laser of stated wavelength 532 nm, a sample and a screen at a stated distance of 0.50 m with a centimetre ruler and a hand-dragged measuring marker, a control deck at the foot of the scene carrying a power rocker, a standing value window and two step pads, and in stage two a microscope view with a micrometre grid and a crosshair, a thermometer and a stopwatch, and three latex suspensions, A, B and C, whose particle size is the unknown. You choose a suspension, record the positions of its two diffraction spots so its particle spacing follows, then follow the Brownian dance of one of its particles over five steps so its radius follows, and compare the two rulers.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من موضعي بقعتيك وخطواتك كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your two spot positions and your steps, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: اكتمل المعلّق "+c.suspensionName+" بمرحلتيه، ولوحة الرسم والاستخراج تعرض رسم مربع إزاحة خطواتك مقابل زمنها وخطوات الاستخراج بأرقامك: تباعد جسيماتك من امتداد بقعتيك ونصف قطرك من ميل خطك وفحص الاتساق بين المسطرتين. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها، أو اختر معلّقًا آخر بشريحته وقسه.",
      "The finishing step: suspension "+c.suspensionName+" is complete in both its stages, and the graph and extraction panel shows the graph of your step squared displacement against its time and the extraction steps with your numbers: your particle spacing from the span of your two spots, your radius from the slope of your line, and the consistency check between the two rulers. Open the Graph and extraction panel, read your result, then press the finish button in it, or choose another suspension with its chip and measure it.")});
  }else if(!c.power){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل المنصة: الطاقة مطفأة والبقع والجسيم مظلمة، فلا قياس ولا تسجيل. المعلّق قيد القياس الآن "+c.suspensionName+" وطول موجة ليزرها معلن 532 nm وبعد شاشتها معلن 0.50 m، ولو أردت غيره اختره بشريحته فوق المشهد. اضغط مفتاح الطاقة على لوحة التحكم أسفل المشهد لتشغيل المنصة.",
      "The switching the bench on step: the power is off and the spots and the particle are dark, so there is no measurement and no recording. The suspension in use now is "+c.suspensionName+", with a stated laser wavelength of 532 nm and a stated screen distance of 0.50 m; if you want a different one, choose it with its chip above the scene. Tap the power rocker on the control deck at the foot of the scene to switch the bench on.")});
  }else if(c.stage===2&&c.settled){
    steps.push({id:"stage",txt:G(
      "خطوة تسجيل موضع الجسيم: استقر الجسيم بعد الخطوة "+c.step+" من المرحلة الثانية على المعلّق "+c.suspensionName+" بزمن خطوة مقاس "+c.stepT.toFixed(1)+" ثانية. اسحب شعيرة التصويب بيدك داخل منظر المجهر حتى يطابق مركزها مركز الجسيم المستقر، واضبطها بوسادات الخطوة ±0.1 µm أو بأسهم لوحة المفاتيح، واقرأ إحداثياتها في نافذة القراءة داخل المشهد، ثم اضغط زر تسجيل موضع الجسيم لهذه الخطوة. الشعيرة الواقفة الآن x "+c.cx.toFixed(1)+" · y "+c.cy.toFixed(1)+" µm.",
      "The recording the particle position step: the particle has settled after step "+c.step+" of stage two on suspension "+c.suspensionName+", with a measured step time of "+c.stepT.toFixed(1)+" s. Drag the crosshair by hand inside the microscope view until its centre matches the centre of the settled particle, refine it with the step pads or the keyboard arrows, read its coordinates in the readout window inside the scene, then press Record the particle position for this step. The standing crosshair now is x "+c.cx.toFixed(1)+" · y "+c.cy.toFixed(1)+" µm.")});
  }else if(c.stage===2){
    steps.push({id:"stage",txt:G(
      "خطوة الخطوة البراونية: أنت في المرحلة الثانية على المعلّق "+c.suspensionName+" وتباعد جسيماتك من بقعتيك "+(c.dHat!=null?c.dHat.toFixed(0):"")+" nm، عند حرارة حمّام "+c.Tc+" °C ولزوجة معلنة "+c.eta.toFixed(2)+" mPa·s، وسجلت "+c.steps+" خطوة من 5. الخطوة الحالية "+c.step+" فترتها المعلنة "+(c.tau!=null?c.tau:"")+" ثانية: شغّل ساعة الإيقاف ودعها تعمل حتى الفترة على الأقل ثم أوقفها، فيستقر الجسيم عند موضعه الجديد، وحاذِ الشعيرة عليه وسجّل موضعه. الناقص الآن: "+miss2.join(" · ")+".",
      "The Brownian step step: you are in stage two on suspension "+c.suspensionName+", your particle spacing from your two spots is "+(c.dHat!=null?c.dHat.toFixed(0):"")+" nm, at a bath temperature of "+c.Tc+" °C and a stated viscosity of "+c.eta.toFixed(2)+" mPa·s, and you have recorded "+c.steps+" steps of 5. The current step is "+c.step+" with a stated interval of "+(c.tau!=null?c.tau:"")+" s: run the stopwatch for at least the interval and stop it, and the particle settles at its new position, then align the crosshair on it and record its position. Still missing: "+miss2.join(" · ")+".")});
  }else if(c.stage1){
    steps.push({id:"stage",txt:G(
      "خطوة فتح المرحلة الثانية: اكتملت المرحلة الأولى للمعلّق "+c.suspensionName+" وفتح استخراجها، وتباعد جسيماتك من امتداد بقعتيك "+(c.dHat!=null?c.dHat.toFixed(0):"")+" nm. افتح المرحلة الثانية من شريحتها فوق المشهد وتتبع رقص جسيم واحد براونيًا عبر خمس خطوات بأزمنة معلنة، مسجلًا موضعه بالشعيرة بعد كل خطوة.",
      "The opening stage two step: stage one of suspension "+c.suspensionName+" is complete, opening its extraction, and your particle spacing from the span of your two spots is "+(c.dHat!=null?c.dHat.toFixed(0):"")+" nm. Open stage two from its chip above the scene and follow the Brownian dance of one particle over five steps of stated intervals, recording its position with the crosshair after each step.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة موضعي البقعتين: الطاقة تعمل والمعلّق قيد القياس "+c.suspensionName+"، وسجلت "+c.spots+" من موضعي البقعتين. اختر الهدف بشريحته، واسحب علامة القياس بيدك على مسطرة الشاشة حتى يقف خطها على مركز بقعته، واضبطها بوسادتي الخطوة ±0.5 cm أو بسهمَي لوحة المفاتيح، واقرأ موضعها الواقف في نافذة لوحة التحكم، ثم اضغط زر تسجيل موضع هذا الهدف، وكرر مع الهدف الآخر. العلامة الواقفة الآن "+c.marker.toFixed(1)+" cm والهدف المختار "+(c.target==="L"?"الأيسر":"الأيمن")+".",
      "The two spot positions step: the power is on, the suspension in use is "+c.suspensionName+", and you have recorded "+c.spots+" of the two spot positions. Choose the target with its chip, drag the measuring marker by hand on the screen ruler until its line stands on the centre of its spot, refine it with the step pads or the keyboard arrows, read its standing position in the control deck window, then press Record this target position, and repeat with the other target. The standing marker now is "+c.marker.toFixed(1)+" cm and the chosen target is "+(c.target==="L"?"the left one":"the right one")+".")});
  }
  if(lastRej58){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName58(lastRej58.gate)+". "+gateRemedy58(lastRej58.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName58(lastRej58.gate)+". "+gateRemedy58(lastRej58.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: سجلت "+c.spots+" من موضعي بقعتي المعلّق "+c.suspensionName+" و"+c.steps+" خطوة براونية من 5"+(miss.length&&!c.stage1?("، والناقص للمرحلة الأولى الآن: "+miss.join(" · ")):"، واكتملت مرحلتها الأولى")+"، والمعلّقات المكتملة "+c.doneSamples+" من 3، واستخراج المعلّق قيد القياس "+(sn.ok?"محسوب من أرقامك":"لم يكتمل بعد")+". إكمال معلّق واحد يكفي هدف التجربة، ولكل معلّق مواضعه وخطواته المحفوظة.",
    "Your progress: you have recorded "+c.spots+" of the two spot positions of suspension "+c.suspensionName+" and "+c.steps+" Brownian steps of 5"+(miss.length&&!c.stage1?(", and still missing for stage one: "+miss.join(" · ")):", and its stage one is complete")+", completed suspensions "+c.doneSamples+" of 3, and the extraction of the suspension in use is "+(sn.ok?"computed from your numbers":"not complete yet")+". Completing one suspension is enough for the goal of the experiment, and each suspension keeps its own preserved positions and steps.")});
  if(sn.done){
    steps.push({id:"table",txt:G(
      "عندك "+sn.done+" قراءة مسجلة للمعلّق "+c.suspensionName+": افتح لوحة «الجدول» من شريط الأدوات وراجعها: موضعا البقعتين على مسطرة الشاشة، وخطوات الحركة البراونية أسفلها بزمن كل خطوة وإحداثياتها ومربع إزاحتها. كل قراءة مسجلة تدخل الرسم والاستخراج، فلا صفوف مستبعدة، لأن البوابات ترفض التسجيل الخاطئ قبل وقوعه، وحذف آخر خطوة من الجدول هو طريق إعادة قياسها.",
      "You have "+sn.done+" recorded readings for suspension "+c.suspensionName+": open the Table panel from the tools rail and review them: the two spot positions on the screen ruler, with the Brownian steps below them carrying each step time, its coordinates and its squared displacement. Every recorded reading enters the graph and the extraction, so there are no excluded rows, because the gates refuse a wrong recording before it lands, and deleting the last step from the table is the way to remeasure it.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع قراءات المعلّق قيد القياس: موضعا البقعتين كما وقفت العلامة لحظة التسجيل، وخطوات الحركة البراونية بزمن كل خطوة وإحداثيات الشعيرة ومربع إزاحتها. لا يوجد ما تكتبه بيدك: موضع العلامة الواقف وإحداثيات الشعيرة لحظة التسجيل هما القياس نفسه.",
      "The Table panel in the tools rail gathers the readings of the suspension in use: the two spot positions as the marker stood at the moment of recording, and the Brownian steps with each step time, the crosshair coordinates and its squared displacement. There is nothing to type: the standing marker position and the crosshair coordinates at the instant of recording are the measurement itself.")});
  }
  steps.push({id:"verdict",txt:c.stage1?G(
    "استخراجك محسوب جزئيًا أو كليًا: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: تباعد جسيماتك من امتداد بقعتيك مقابل المقبول ونسبة خطئك، وبعد الخطوات الخمس رسم مربع إزاحة خطواتك مقابل زمنها، وميل خطك يعطي ثابت انتشارك، ومنه نصف قطرك بعلاقة ستوكس أينشتاين مقابل المقبول، وفحص الاتساق بين المسطرتين، بعد أن سجلت كل موضع وخطوة بنفسك.",
    "Your extraction is computed in part or in full: open the Graph and extraction panel and read it with your numbers: your particle spacing from the span of your two spots against the accepted value and your percentage error, and after the five steps the graph of your step squared displacement against its time, the slope of your line giving your diffusion constant, and from it your radius by the Stokes-Einstein relation against the accepted value, and the consistency check between the two rulers, after you recorded every position and step yourself.")
    :G(
    "لوحة الرسم والاستخراج تستخرج تباعد جسيماتك من امتداد البقعتين متى سجلت موضعيهما لمعلّق واحد، ثم ترسم مربع إزاحة خطواتك مقابل زمنها وتستخرج نصف قطرك من ميل الخط بعد الخطوات الخمس، لكنها مقفلة قبل ذلك وتسمّي الناقص، لأن امتدادًا من بقعة واحدة لا يعطي زاوية، وخطًا من خطوات ناقصة لا يعطي ميلًا يوثق به.",
    "The graph and extraction panel extracts your particle spacing from the span of the two spots once you have recorded both positions for one suspension, then plots your step squared displacement against its time and extracts your radius from the slope of the line after the five steps, but it is locked before that and names what is missing, because a span from one spot gives no angle, and a line from incomplete steps gives no slope to trust.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من موضعي بقعتيك وخطواتك أنت. ولو أردت معلّقًا آخر اختره بشريحته أولًا، فالإنهاء يعتمد المعلّق قيد القياس المكتمل.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own two spot positions and steps. If you want another suspension, choose it with its chip first, for finishing adopts the completed suspension in use.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين تكتمل مرحلتا معلّق واحد: موضعا البقعتين في الأولى، والخطوات البراونية الخمس في الثانية، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when both stages of one suspension are complete: the two spot positions in stage one, and the five Brownian steps in stage two, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId58(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej58)return "reject";
  return "stage";
}
function sig58(sn){
  return [sn.c.ix,sn.c.power?1:0,sn.c.stage,sn.c.target,sn.c.marker,sn.c.cx,sn.c.cy,sn.c.Tc,
    sn.c.spots,sn.c.steps,sn.c.step,sn.c.settled?1:0,sn.c.done2?1:0,
    sn.ok?1:0,sn.finished?1:0,sn.c.doneSamples,rejSeq58].join("|");
}
function scheduleGuide58(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide58(false);});
}
function renderGuide58(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap58();if(!sn)return;
  var sg=sig58(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps58(sn),act=activeId58(sn),actIx=0;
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
  var rb=document.getElementById("fs58OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide58(dir){
  var sn=snap58();if(!sn)return;
  var steps=steps58(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide58(true);
}
function openGuide58(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide58(true);
}
function closeGuide58(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide58(true);
}
function toggleGuide58(){
  if(!gEls)return;
  if(gOpen)closeGuide58("rail");else openGuide58();
}
function openPanel58(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip58(centre,shell){
  var strip=document.createElement("div");strip.className="fs58g-strip";strip.id="fs58Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs58g-img";
  var main=document.createElement("div");main.className="fs58g-main";
  var head=document.createElement("div");head.className="fs58g-head";
  var title=document.createElement("b");title.className="fs58g-title";
  var count=document.createElement("span");count.className="fs58g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs58g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs58g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs58g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs58g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs58g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs58g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs58g-btn fs58g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs58g-scrim";
  scrim.addEventListener("click",function(){closeGuide58("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide58(-1);});
  next.addEventListener("click",function(){navGuide58(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide58(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel58();});
  close.addEventListener("click",function(){closeGuide58("button");});
}
function ensureGuide58(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[58])return;
  var shell=document.querySelector("#expStage .fs58-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs58OrbiBtn");
  if(rb&&!rb.getAttribute("data-g58")){
    rb.setAttribute("data-g58","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide58();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs58-centre");
  if(centre&&!centre.querySelector("#fs58Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip58(centre,shell);
    renderGuide58(true);
  }
  var stEl=document.getElementById("npState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide58();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(!t.closest("#npRecSpot")&&!t.closest("#npRecPos"))return;
  var sn0=snap58();if(!sn0)return;
  var preSig=stateSig58(sn0.s);
  var predicted=sn0.finished?null:gateOf58(sn0.s);
  setTimeout(function(){
    var sn1=snap58();if(!sn1)return;
    if(stateSig58(sn1.s)!==preSig){
      if(lastRej58){lastRej58=null;rejSeq58++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej58={gate:predicted,t:Date.now()};rejSeq58++;
    }
    else if(lastRej58){lastRej58=null;rejSeq58++;}
    scheduleGuide58();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide58();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide58();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide58("escape");
});
try{ensureGuide58();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG58=applyLang;
    applyLang=function(l){
      var r=prevLangG58.apply(this,arguments);
      try{gSig="";ensureGuide58();renderGuide58(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
