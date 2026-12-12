
"use strict";
/* =====================================================================
   Exp 53 ONLY (Lab System V2, fortieth conversion): Orbi
   guidance strip inside the fullscreen workspace. Additive and
   confined to experiment 53, like the other fs53 blocks: the
   workspace Orbi entry opens a step-by-step guidance strip that
   reads the live bench state (through the module's calc,
   extract and gateKey views) and always lands on the step the
   learner is actually on: switching the photon source on,
   accumulating and recording runs, measuring the two order
   peak positions, the extraction, and finishing. It also
   remembers the last refused record press: the gate name of
   the last press the bench refused (predicted from the bench
   state at the press itself, by the module's own gate mirrors
   for the run record and the position record, and confirmed
   by the recorded state not changing). Nothing here writes to
   the bench: opening, navigating and closing the strip only
   read state, so the bench snapshot is untouched by the strip
   (the only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its slit separation, screen distance, peak orders and
   instrument grids openly, so the strip may repeat those and
   the learner's own recorded runs, bin counts, peak positions
   and computed extraction; it never states any hidden or
   accepted wavelength or fringe visibility, or the position
   at which any peak stands, so it can never say how close the
   marker is to a peak. The free-ask button opens the existing
   Orbi panel (the same shared conversation, whose
   bench-context answers read this same bench through the
   platform's live harvest), and guidance usage is logged on
   the session like other lab events. Only experiment 53 is
   affected; every other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej53=null,rejSeq53=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess53(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===53&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess53();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf53(b){
  try{
    if(window.ORB_LAB_53&&typeof window.ORB_LAB_53.extract==="function")return window.ORB_LAB_53.extract(b);
  }catch(e){}
  return {ok:false};
}
function calcOf53(b){
  try{
    if(window.ORB_LAB_53&&typeof window.ORB_LAB_53.calc==="function")return window.ORB_LAB_53.calc(b);
  }catch(e){}
  return null;
}
function gateOf53(s,pos){
  try{
    if(window.ORB_LAB_53){
      if(pos&&typeof window.ORB_LAB_53.gateKeyPos==="function")return window.ORB_LAB_53.gateKeyPos(s);
      if(!pos&&typeof window.ORB_LAB_53.gateKey==="function")return window.ORB_LAB_53.gateKey(s);
    }
  }catch(e){}
  return null;
}
function stateSig53(s){
  try{return JSON.stringify({ix:s.bench.ix,samples:s.bench.samples.map(function(x){return [x.rows.length,x.recL,x.recR];})});}catch(e){return "";}
}
function snap53(){
  var s=sess53();if(!s)return null;
  var c=calcOf53(s.bench);if(!c)return null;
  var ex=exOf53(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,done:c.runs,ok:!!c.ok};
}
function gateName53(k){
  if(k==="powerOff")return G("بوابة الطاقة أولًا (التسجيل مرفوض والطاقة مطفأة: الشاشة مظلمة وزمن التجربة متجمد، فلا تراكم ولا نمط يُقاس عليه حتى تشغّل الطاقة بضغط جسم مصدر الفوتونات في المشهد)","the power first gate (recording is refused while the power is off: the screen is dark and experiment time is frozen, so there is no accumulation and no pattern to measure until you switch the power on by tapping the body of the photon source in the scene)");
  if(k==="maxRuns")return G("بوابة اكتمال التشغيلات (تشغيلات هذا المصدر الستة اكتملت كلها، فلا تشغيل سابع يُسجَّل)","the runs complete gate (all six runs of this source are complete, so no seventh run is recorded)");
  if(k==="watchRunning")return G("بوابة إيقاف الساعة أولًا (ساعة الإيقاف ما زالت تعمل، والتسجيل يكون بعد إيقافها عند نهاية التشغيل)","the stop the watch first gate (the stopwatch is still running, and recording happens after stopping it at the end of the run)");
  if(k==="noRun")return G("بوابة لا تشغيل جاهز (لا تشغيل تراكم بدأ بعد على ساعة الإيقاف، فلا أعداد خانات تُسجَّل)","the no run ready gate (no accumulation run has started on the stopwatch yet, so there are no bin counts to record)");
  if(k==="runIncomplete")return G("بوابة اكتمال التشغيل (التشغيل لم يبلغ 12 ثانية كاملة من زمن التجربة على الساعة، وكل تشغيل يضيف الدفعة المعلنة نفسها عند اكتمال ثوانيه فقط)","the run complete gate (the run has not reached the full 12 seconds of experiment time on the watch, and every run adds the same stated batch only when its seconds complete)");
  if(k==="blocked")return G("بوابة الشقين المفتوحين (الشق الثاني محجوب بمزلاج الحجب، فالنمط الحالي توزيع شق واحد بلا قمم تداخل تُقاس مواضعها)","the both slits open gate (the second slit is blocked by the blocker slide, so the present pattern is a single-slit distribution with no interference peaks whose positions can be measured)");
  if(k==="runsFirst")return G("بوابة التشغيلات أولًا (مواضع القمم تُقرأ من النمط المتراكم نفسه، فلا تُسجَّل قبل أربعة تشغيلات مسجلة على الأقل)","the runs first gate (peak positions are read from the accumulated pattern itself, so they are not recorded before at least four recorded runs)");
  if(k==="leftSide")return G("بوابة جانب الهدف الأيسر (الهدف الأيسر يقع يسار القمة المركزية، والعلامة الواقفة ليست يسار الصفر)","the left target side gate (the left target sits to the left of the central maximum, and the standing marker is not to the left of zero)");
  if(k==="rightSide")return G("بوابة جانب الهدف الأيمن (الهدف الأيمن يقع يمين القمة المركزية، والعلامة الواقفة ليست يمين الصفر)","the right target side gate (the right target sits to the right of the central maximum, and the standing marker is not to the right of zero)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy53(k){
  if(k==="powerOff")return G("العلاج إجرائي: اضغط جسم مصدر الفوتونات في المشهد لتشغيل الطاقة، ثم أكمل خطوتك كما كنت.","The remedy is procedural: tap the body of the photon source in the scene to switch the power on, then continue your step as you were.");
  if(k==="maxRuns")return G("العلاج إجرائي: انظر الرسم والاستخراج في لوحتهما، أو اختر مصدرًا آخر بشريحته وقسه بالطريقة نفسها.","The remedy is procedural: look at the graph and extraction in their panel, or choose another source with its chip and measure it in the same way.");
  if(k==="watchRunning")return G("العلاج إجرائي: اترك التشغيل حتى تبلغ الساعة 12 ثانية من زمن التجربة فتقف بنفسها، أو أوقفها بزرها، ثم سجّل.","The remedy is procedural: let the run reach 12 seconds of experiment time on the watch so it stops itself, or stop it with its button, then record.");
  if(k==="noRun")return G("العلاج إجرائي: شغّل ساعة الإيقاف بزرها لبدء تشغيل تراكم كامل من 12 ثانية من زمن التجربة، واترك النقاط تتراكم حتى يقف التشغيل، ثم سجّل.","The remedy is procedural: start the stopwatch with its button to begin a full accumulation run of 12 seconds of experiment time, let the dots accumulate until the run stops, then record.");
  if(k==="runIncomplete")return G("العلاج إجرائي: أكمل التشغيل حتى 12 ثانية كاملة من زمن التجربة على الساعة ثم أوقفها وسجّل، فالدفعة المعلنة تُضاف كاملة عند الاكتمال فقط.","The remedy is procedural: complete the run to the full 12 seconds of experiment time on the watch, then stop it and record, for the stated batch is added whole only at completion.");
  if(k==="blocked")return G("العلاج إجرائي: افتح الشقين بضغط لوحة الشقين في المشهد وسجّل المواضع من نمط التداخل، وانتبه أن قلب المزلاج يبدأ تراكم هذا المصدر من الصفر فستحتاج تشغيلات جديدة أولًا.","The remedy is procedural: open both slits by tapping the slit plate in the scene and record the positions from the interference pattern, noting that flipping the slide restarts the accumulation of this source from zero, so you will need new runs first.");
  if(k==="runsFirst")return G("العلاج إجرائي: أكمل أربعة تشغيلات مسجلة على الأقل أولًا حتى تقف قمم الرتبتين واضحة في التراكم، ثم اسحب العلامة إلى مركز كل قمة وسجّل موضعها.","The remedy is procedural: complete at least four recorded runs first, until the peaks of the two orders stand clearly in the accumulation, then drag the marker to the centre of each peak and record its position.");
  if(k==="leftSide")return G("العلاج إجرائي: اسحب العلامة بيدك إلى اليسار من الصفر حتى يقف خطها على مركز قمة الرتبة المعلنة يسار المركز، واضبطها بوسادتي الخطوة، ثم سجّل.","The remedy is procedural: drag the marker by hand to the left of zero until its line stands on the centre of the peak of the stated order to the left of centre, refine it with the step pads, then record.");
  if(k==="rightSide")return G("العلاج إجرائي: اسحب العلامة بيدك إلى اليمين من الصفر حتى يقف خطها على مركز قمة الرتبة المعلنة يمين المركز، واضبطها بوسادتي الخطوة، ثم سجّل.","The remedy is procedural: drag the marker by hand to the right of zero until its line stands on the centre of the peak of the stated order to the right of centre, refine it with the step pads, then record.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم سجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then record afresh.");
}
function steps53(sn){
  var steps=[];
  var c=sn.c;
  var miss=[];
  if(c.runs<4)miss.push(G("تشغيلات مسجلة: ","recorded runs: ")+c.runs+G(" من 4"," of 4"));
  if(c.recL==null)miss.push(G("موضع قمة الرتبة ","the peak position of order ")+(-c.N));
  if(c.recR==null)miss.push(G("موضع قمة الرتبة +","the peak position of order +")+c.N);
  steps.push({id:"overview",txt:G(
    "هذه منصة تداخل الفوتون الواحد: مصدر فوتونات مفردة تضغط جسمه لتبديل الطاقة، ولوحة شق مزدوج بمزلاج حجب، وشاشة كاشفة تتراكم عليها النقاط فوتونًا فوتونًا وتحتها مسطرة وعلامة قياس تسحبها بيدك ووسادتا خطوة ±0.5 mm، وقراءة مدرج تكراري بأعداد خانات صحيحة، وساعة إيقاف بمقياس زمن مضغوط معلن، وثلاثة مصادر A وB وC لكل منها فصل شقين وبعد شاشة معلنان. تختار مصدرًا، وتراكم النقاط تشغيلًا بعد تشغيل وتسجّل أعداد الخانات، ثم تقيس موضعي قمتي الرتبتين المعلنتين على المسطرة، والاستخراج وضوح الأهداب من أعداد تشغيلك الأخير والطول الموجي من امتداد القمتين.",
    "This is the single-photon interference bench: a single-photon source whose body you tap to switch the power; a double-slit plate with a blocker slide; a detector screen on which the dots accumulate photon by photon, with a ruler under it, a measuring marker you drag by hand and two step pads of 0.5 mm; a histogram readout of integer bin counts; a stopwatch on a declared compressed time scale; and three sources, A, B and C, each with its stated slit separation and screen distance. You choose a source, accumulate the dots run by run and record the bin counts, then measure the positions of the peaks of the two stated orders on the ruler, and the extraction is the fringe visibility from the counts of your final run and the wavelength from the span of the two peaks.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من تشغيلاتك وموضعيك كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your runs and your two positions, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: استخراج مصدر "+c.sampleName+" محسوب من تشغيلاته المسجلة وموضعي قمتيه اللذين قستهما بنفسك، ولوحة الرسم والاستخراج تعرض رسم أعداد خانات تشغيلك الأخير وخطوات الاستخراج بأرقامك: وضوح أهدابك والامتداد وتباعد أهدابك وطولك الموجي. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها، أو اختر مصدرًا آخر بشريحته وقسه.",
      "The finishing step: the extraction of source "+c.sampleName+" is computed from its recorded runs and its two peak positions, which you measured yourself, and the graph and extraction panel shows the graph of the bin counts of your final run and the extraction steps with your numbers: your fringe visibility, the span, your fringe spacing and your wavelength. Open the Graph and extraction panel, read your result, then press the finish button in it, or choose another source with its chip and measure it.")});
  }else if(!c.power){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل المنصة: الطاقة مطفأة والشاشة مظلمة وزمن التجربة متجمد، فلا تراكم ولا تسجيل. المصدر قيد القياس الآن "+c.sampleName+" بفصل شقين معلن d يساوي "+c.d.toFixed(2)+" mm وبعد شاشة معلن L يساوي "+c.D.toFixed(2)+" m، ولو أردت غيره اختره بشريحته فوق المشهد. اضغط جسم مصدر الفوتونات في المشهد لتشغيل الطاقة.",
      "The switching the bench on step: the power is off, the screen is dark and experiment time is frozen, so there is no accumulation and no recording. The source in use now is "+c.sampleName+", with a stated slit separation d of "+c.d.toFixed(2)+" mm and a stated screen distance L of "+c.D.toFixed(2)+" m; if you want a different one, choose it with its chip above the scene. Tap the body of the photon source in the scene to switch the power on.")});
  }else if(c.blocked){
    steps.push({id:"stage",txt:G(
      "خطوة الشق المحجوب: مزلاج الحجب يغطي الشق الثاني، فالنمط الذي يتراكم الآن توزيع شق واحد عريض بلا أهداب، وتشغيلاته تسجّل في جدول هذا المصدر كما هي، لكن مواضع قمم التداخل لا تُقاس منه. شغّل تشغيلات لترى التوزيع العريض، أو اضغط لوحة الشقين في المشهد لفتح الشقين وعودة الأهداب، وانتبه أن قلب المزلاج يبدأ تراكم هذا المصدر من الصفر لأن أعداد النمطين لا تختلط في جدول واحد.",
      "The blocked slit step: the blocker slide covers the second slit, so the pattern accumulating now is a broad single-slit distribution with no fringes, and its runs record in the table of this source as they are, but interference peak positions cannot be measured from it. Run runs to see the broad distribution, or tap the slit plate in the scene to open both slits and bring the fringes back, noting that flipping the slide restarts the accumulation of this source from zero, because the counts of the two patterns never mix in one table.")});
  }else if(c.runs<4){
    steps.push({id:"stage",txt:G(
      "خطوة التراكم وتسجيل التشغيلات: الطاقة تعمل والمصدر قيد القياس "+c.sampleName+"، وسجلت "+c.runs+" تشغيلًا من 4 على الأقل. شغّل ساعة الإيقاف بزرها لتشغيل تراكم كامل من 12 ثانية من زمن التجربة يضيف 300 فوتون، واترك النقاط تظهر على الشاشة نقطة نقطة حتى تقف الساعة بنفسها عند اكتمال التشغيل، واقرأ أعداد الخانات الأربع من قراءة المدرج باختيار كل خانة بشريحتها، ثم اضغط زر تسجيل هذا التشغيل فيُختم الصف بأعدادها كما عرضها المدرج لحظتها.",
      "The accumulating and recording runs step: the power is on, the source in use is "+c.sampleName+", and you have recorded "+c.runs+" runs of at least 4. Start the stopwatch with its button for a full accumulation run of 12 seconds of experiment time adding 300 photons, let the dots appear on the screen one by one until the watch stops itself at the completion of the run, read the counts of the four bins on the histogram readout by selecting each bin with its chip, then press Record this run, so the row is stamped with its counts as the histogram displayed them at that moment.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة قياس موضعي القمتين: اكتملت تشغيلات مصدر "+c.sampleName+" المطلوبة، وقمتا الرتبة "+(-c.N)+" والرتبة +"+c.N+" واقفتان في النمط المتراكم على جانبي المركز. اختر الهدف الأيسر أو الأيمن بشريحته، واسحب علامة القياس بيدك على مسطرة الشاشة حتى يقف خطها على مركز قمة الهدف، واضبط المركز بوسادتي خطوة العلامة ±0.5 mm أسفل المشهد أو بأسهم لوحة المفاتيح، واقرأ موضعها الواقف على المسطرة ثم اضغط زر تسجيل موضع هذا الهدف. والموضع المسجل حتى الآن: الأيسر "+(c.recL!=null?c.recL.toFixed(1)+" mm":"لم يُسجّل")+" والأيمن "+(c.recR!=null?c.recR.toFixed(1)+" mm":"لم يُسجّل")+".",
      "The measuring the two peak positions step: the required runs of source "+c.sampleName+" are complete, and the peaks of orders "+(-c.N)+" and +"+c.N+" stand in the accumulated pattern on either side of the centre. Choose the left or right target with its chip, drag the measuring marker by hand on the screen ruler until its line stands on the centre of the target peak, refine the centre with the marker step pads of 0.5 mm at the bottom of the scene or with the keyboard arrows, read its standing position on the ruler, then press Record this target position. The positions recorded so far: the left "+(c.recL!=null?c.recL.toFixed(1)+" mm":"not yet")+" and the right "+(c.recR!=null?c.recR.toFixed(1)+" mm":"not yet")+".")});
  }
  if(lastRej53){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName53(lastRej53.gate)+". "+gateRemedy53(lastRej53.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName53(lastRej53.gate)+". "+gateRemedy53(lastRej53.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: سجلت "+c.runs+" تشغيلًا من 6 لمصدر "+c.sampleName+(miss.length?("، والناقص الآن: "+miss.join(" · ")):"، واكتملت بياناته")+"، والمصادر المكتملة "+c.doneSamples+" من 3، واستخراج المصدر قيد القياس "+(sn.ok?"محسوب من أرقامك":"لم يفتح بعد")+". إكمال مصدر واحد يكفي هدف التجربة، ولكل مصدر تشغيلاته ومواضعه المحفوظة.",
    "Your progress: you have recorded "+c.runs+" runs of 6 for source "+c.sampleName+(miss.length?(", and still missing: "+miss.join(" · ")):", and its data is complete")+", completed sources "+c.doneSamples+" of 3, and the extraction of the source in use is "+(sn.ok?"computed from your numbers":"not open yet")+". Completing one source is enough for the goal of the experiment, and each source keeps its own preserved runs and positions.")});
  if(sn.done){
    steps.push({id:"table",txt:G(
      "عندك "+sn.done+" تشغيلًا مسجلًا لمصدر "+c.sampleName+": افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف: رقم التشغيل وإجمالي الفوتونات حتى الآن وأعداد خانة القمة المركزية وقمتي الرتبة الأولى يسارًا ويمينًا وخانة الحد الأدنى الأول كما عرضها مدرج الكاشف لحظة التسجيل. كل تشغيل مسجل يدخل الرسم والاستخراج، فلا صفوف مستبعدة، لأن البوابات ترفض التسجيل الخاطئ قبل وقوعه.",
      "You have "+sn.done+" recorded runs for source "+c.sampleName+": open the Table panel from the tools rail and review every row: the run number, the total photons so far, and the counts of the central maximum bin, the first-order maximum bins left and right, and the first minimum bin, as the detector histogram displayed them at the moment of recording. Every recorded run enters the graph and the extraction, so there are no excluded rows, because the gates refuse a wrong recording before it lands.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع صفوف تشغيلات المصدر قيد القياس: كل صف فيه رقم التشغيل وإجمالي الفوتونات حتى الآن وأعداد الخانات الأربع كما عرضها مدرج الكاشف لحظة التسجيل. لا يوجد ما تكتبه بيدك: أعداد المدرج الواقفة لحظة التسجيل هي القياس نفسه.",
      "The Table panel in the tools rail gathers the rows of the runs of the source in use: every row carries the run number, the total photons so far, and the counts of the four bins as the detector histogram displayed them at the moment of recording. There is nothing to type: the standing histogram counts at the instant of recording are the measurement itself.")});
  }
  steps.push({id:"verdict",txt:sn.ok?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: رسم أعداد خانات تشغيلك الأخير مقابل موضع الخانة، ووضوح أهدابك من أعداد التشغيل الأخير، والامتداد عبر القمتين وتباعد أهدابك وطولك الموجي، ومقارنتها بالقيم المقبولة التي لم تظهر إلا هنا، بعد أن قستها بنفسك.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your numbers: the graph of the bin counts of your final run against bin position, your fringe visibility from the counts of the final run, the span across the two peaks, your fringe spacing and your wavelength, compared with the accepted values, which appeared only here, after you measured them yourself.")
    :G(
    "لوحة الرسم والاستخراج ترسم أعداد خانات تشغيلك الأخير مقابل موضع الخانة وتحسب وضوح الأهداب من الأعداد والطول الموجي من امتداد القمتين متى سجلت أربعة تشغيلات وموضعي القمتين لمصدر واحد، لكنها مقفلة قبل ذلك وتسمّي الناقص، لأن نمطًا لم يتراكم بعد لا يحمل أهدابًا تُقاس.",
    "The graph and extraction panel plots the bin counts of your final run against bin position and computes the fringe visibility from the counts and the wavelength from the span of the two peaks once you have recorded four runs and the two peak positions for one source, but it is locked before that and names what is missing, because a pattern that has not accumulated yet carries no fringes to measure.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من تشغيلاتك وموضعيك أنت. ولو أردت مصدرًا آخر اختره بشريحته أولًا، فالإنهاء يعتمد المصدر قيد القياس المكتمل.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own runs and positions. If you want another source, choose it with its chip first, for finishing adopts the completed source in use.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين تسجّل أربعة تشغيلات وموضعي القمتين لمصدر واحد، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when you have recorded four runs and the two peak positions for one source, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId53(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej53)return "reject";
  return "stage";
}
function sig53(sn){
  return [sn.c.ix,sn.c.power?1:0,sn.c.blocked?1:0,sn.c.runs,sn.c.recL,sn.c.recR,
    sn.ok?1:0,sn.finished?1:0,sn.c.doneSamples,rejSeq53].join("|");
}
function scheduleGuide53(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide53(false);});
}
function renderGuide53(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap53();if(!sn)return;
  var sg=sig53(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps53(sn),act=activeId53(sn),actIx=0;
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
  var rb=document.getElementById("fs53OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide53(dir){
  var sn=snap53();if(!sn)return;
  var steps=steps53(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide53(true);
}
function openGuide53(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide53(true);
}
function closeGuide53(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide53(true);
}
function toggleGuide53(){
  if(!gEls)return;
  if(gOpen)closeGuide53("rail");else openGuide53();
}
function openPanel53(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip53(centre,shell){
  var strip=document.createElement("div");strip.className="fs53g-strip";strip.id="fs53Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs53g-img";
  var main=document.createElement("div");main.className="fs53g-main";
  var head=document.createElement("div");head.className="fs53g-head";
  var title=document.createElement("b");title.className="fs53g-title";
  var count=document.createElement("span");count.className="fs53g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs53g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs53g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs53g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs53g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs53g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs53g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs53g-btn fs53g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs53g-scrim";
  scrim.addEventListener("click",function(){closeGuide53("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide53(-1);});
  next.addEventListener("click",function(){navGuide53(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide53(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel53();});
  close.addEventListener("click",function(){closeGuide53("button");});
}
function ensureGuide53(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[53])return;
  var shell=document.querySelector("#expStage .fs53-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs53OrbiBtn");
  if(rb&&!rb.getAttribute("data-g53")){
    rb.setAttribute("data-g53","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide53();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs53-centre");
  if(centre&&!centre.querySelector("#fs53Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip53(centre,shell);
    renderGuide53(true);
  }
  var stEl=document.getElementById("phState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide53();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  var isRun=!!t.closest("#phRecRun"),isPos=!!t.closest("#phRecPos");
  if(!isRun&&!isPos)return;
  var sn0=snap53();if(!sn0)return;
  var preSig=stateSig53(sn0.s);
  var predicted=sn0.finished?null:gateOf53(sn0.s,isPos);
  setTimeout(function(){
    var sn1=snap53();if(!sn1)return;
    if(stateSig53(sn1.s)!==preSig){
      if(lastRej53){lastRej53=null;rejSeq53++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej53={gate:predicted,t:Date.now()};rejSeq53++;
    }
    else if(lastRej53){lastRej53=null;rejSeq53++;}
    scheduleGuide53();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide53();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide53();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide53("escape");
});
try{ensureGuide53();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG53=applyLang;
    applyLang=function(l){
      var r=prevLangG53.apply(this,arguments);
      try{gSig="";ensureGuide53();renderGuide53(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
