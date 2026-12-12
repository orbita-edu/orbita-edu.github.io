
"use strict";
/* =====================================================================
   Exp 54 ONLY (Lab System V2, forty-first conversion): Orbi
   guidance strip inside the fullscreen workspace. Additive and
   confined to experiment 54, like the other fs54 blocks: the
   workspace Orbi entry opens a step-by-step guidance strip that
   reads the live bench state (through the module's calc,
   extract and gateKey views) and always lands on the step the
   learner is actually on: switching the power and the gun
   heater on, choosing the voltmeter range, rotating the voltage
   knob, measuring and recording the two ring diameters and the
   row at each voltage, the extraction, and finishing. It also
   remembers the last refused record press: the gate name of
   the last press the bench refused (predicted from the bench
   state at the press itself, by the module's own gate mirrors
   for the diameter record and the row record, and confirmed
   by the recorded state not changing). Nothing here writes to
   the bench: opening, navigating and closing the strip only
   read state, so the bench snapshot is untouched by the strip
   (the only writes are the guidance usage events appended to
   session.guideLog, beside the bench state, never inside it).
   INTEGRITY RULE: the strip explains procedure and state only.
   It never reads or reveals a hidden value: this bench states
   its target spacings, tube length and instrument grids
   openly, so the strip may repeat those and the learner's own
   recorded rows, diameters and computed extraction; it never
   states a ring diameter or the position at which a ring edge
   stands, so it can never say how close the marker is to a
   ring edge. The free-ask button opens the existing Orbi
   panel (the same shared conversation, whose bench-context
   answers read this same bench through the platform's live
   harvest), and guidance usage is logged on the session like
   other lab events. Only experiment 54 is affected; every
   other bench keeps its existing behaviour.
   ===================================================================== */
(function(){
var gOpen=false,gIx=0,gPinned=false,gCurId="",gSig="",gEls=null,gObs=null,gStageObs=null,gRaf=false,gLoggedId="";
var lastRej54=null,rejSeq54=0;
function G(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
function sess54(){
  try{var s=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;
    return (s&&s.exp&&s.exp.n===54&&s.bench&&Array.isArray(s.bench.samples))?s:null;
  }catch(e){return null;}
}
function gLog(ev,extra){
  try{
    var s=sess54();if(!s)return;
    if(!Array.isArray(s.guideLog))s.guideLog=[];
    var e={ev:ev,t:Date.now()};
    if(extra)for(var k in extra)e[k]=extra[k];
    s.guideLog.push(e);
  }catch(_){}
}
function exOf54(b){
  try{
    if(window.ORB_LAB_54&&typeof window.ORB_LAB_54.extract==="function")return window.ORB_LAB_54.extract(b);
  }catch(e){}
  return {ok:false};
}
function calcOf54(b){
  try{
    if(window.ORB_LAB_54&&typeof window.ORB_LAB_54.calc==="function")return window.ORB_LAB_54.calc(b);
  }catch(e){}
  return null;
}
function gateOf54(s,diam){
  try{
    if(window.ORB_LAB_54){
      if(diam&&typeof window.ORB_LAB_54.gateKeyDiam==="function")return window.ORB_LAB_54.gateKeyDiam(s);
      if(!diam&&typeof window.ORB_LAB_54.gateKey==="function")return window.ORB_LAB_54.gateKey(s);
    }
  }catch(e){}
  return null;
}
function stateSig54(s){
  try{return JSON.stringify({ix:s.bench.ix,pendD1:s.bench.pendD1,pendD2:s.bench.pendD2,samples:s.bench.samples.map(function(x){return [x.rows.length,x.rows.map(function(r){return r.V;}).join(",")];})});}catch(e){return "";}
}
function snap54(){
  var s=sess54();if(!s)return null;
  var c=calcOf54(s.bench);if(!c)return null;
  var ex=exOf54(s.bench);
  return {s:s,c:c,ex:ex,finished:!!s.finished,done:c.rows,ok:!!c.ok};
}
function gateName54(k){
  if(k==="powerOff")return G("بوابة الطاقة أولًا (التسجيل مرفوض والطاقة مطفأة: الإبرة عند الصفر والحلقات مظلمة، فلا شعاع يُقاس عليه حتى تشغّل الطاقة بضغط مفتاح الطاقة على قاعدة المصدر في المشهد)","the power first gate (recording is refused while the power is off: the needle sits at zero and the rings are dark, so there is no beam to measure until you switch the power on by tapping the power rocker on the supply base in the scene)");
  if(k==="heaterOff")return G("بوابة سخّان المدفع أولًا (السخّان مطفأ والكاثود بارد فلا شعاع في الأنبوبة والحلقات مظلمة، فلا قطر ولا صف يُسجَّل حتى تشغّله بضغط جسم المدفع في المشهد)","the gun heater first gate (the heater is off and the cathode is cold, so there is no beam in the tube and the rings are dark, and no diameter and no row is recorded until you switch it on by tapping the body of the gun in the scene)");
  if(k==="markerCentre")return G("بوابة العلامة عند المركز (علامة القياس واقفة عند مركز الشاشة فلا قطر لها، واسحبها بيدك على مسطرة الشاشة حتى يقف خطها على حافة الحلقة الهدف أولًا)","the marker at the centre gate (the measuring marker stands at the centre of the screen so it has no diameter, and you drag it by hand on the screen ruler until its line stands on the edge of the target ring first)");
  if(k==="overload")return G("بوابة زيادة حمل الفولتميتر (الجهد الواقف فوق مدى الفولتميتر المختار والإبرة مثبّتة عند نهاية التدريج، فلا جهد يُقرأ بصدق ولا صف يُسجَّل حتى تبدّل إلى مدى 300 V)","the voltmeter overload gate (the standing voltage is above the selected voltmeter range and the needle is pinned at full scale, so no voltage is read honestly and no row is recorded until you switch to the 300 V range)");
  if(k==="diametersFirst")return G("بوابة القطرين أولًا (الصف يُسجَّل من قطري الحلقتين المسجلين عند الجهد الواقف، فاختر كل حلقة بشريحتها واسحب العلامة إلى حافتها واضغط زر تسجيل قطر الحلقة، وانتبه أن تغيير الجهد يصفّر القطرين لأن الحلقتين تغيّرتا حجمهما)","the two diameters first gate (the row is recorded from the two ring diameters recorded at the standing voltage, so choose each ring with its chip, drag the marker to its edge and press Record this ring's diameter, noting that changing the voltage clears the two diameters because both rings have changed size)");
  if(k==="outerLarger")return G("بوابة القطر الخارجي أكبر (القطر الخارجي المسجل يجب أن يكون أكبر من الداخلي لأن الحلقة الخارجية أوسع دائمًا، فراجع قراءتيك على المسطرة فقد تكون سجّلت الحلقتين بالترتيب المعكوس)","the outer diameter larger gate (the recorded outer diameter must be larger than the inner one because the outer ring is always wider, so review your two readings on the ruler, for you may have recorded the two rings in the reversed order)");
  return G("بوابة المنصة","the bench gate");
}
function gateRemedy54(k){
  if(k==="powerOff")return G("العلاج إجرائي: اضغط مفتاح الطاقة على قاعدة مصدر الجهد العالي في المشهد لتشغيل الطاقة، ثم أكمل خطوتك كما كنت.","The remedy is procedural: tap the power rocker on the high-voltage supply base in the scene to switch the power on, then continue your step as you were.");
  if(k==="heaterOff")return G("العلاج إجرائي: اضغط جسم المدفع الإلكتروني في المشهد لتشغيل سخّانه حتى تظهر الحلقات، ثم أكمل خطوتك كما كنت.","The remedy is procedural: tap the body of the electron gun in the scene to switch its heater on, until the rings appear, then continue your step as you were.");
  if(k==="markerCentre")return G("العلاج إجرائي: اسحب علامة القياس بيدك على مسطرة الشاشة حتى يقف خطها ودائرتها المتقطعة على حافة الحلقة الهدف، واضبطها بوسادتي الخطوة، ثم سجّل قطرها.","The remedy is procedural: drag the measuring marker by hand on the screen ruler until its line and its dashed circle stand exactly on the edge of the target ring, refine it with the step pads, then record its diameter.");
  if(k==="overload")return G("العلاج إجرائي: بدّل مدى الفولتميتر إلى 300 V بشريحته حتى تقرأ الجهد بصدق، ثم سجّل الصف.","The remedy is procedural: switch the voltmeter range to 300 V with its chip, so you read the voltage honestly, then record the row.");
  if(k==="diametersFirst")return G("العلاج إجرائي: سجّل قطر الحلقة الداخلية وقطر الخارجية عند هذا الجهد نفسه، كل حلقة بشريحتها وعلامتها على حافتها، ثم اضغط زر تسجيل الصف.","The remedy is procedural: record the diameter of the inner ring and the diameter of the outer ring at this same voltage, each ring with its chip and the marker on its edge, then press Record this row.");
  if(k==="outerLarger")return G("العلاج إجرائي: راجع إسناد الحلقتين: الداخلية للتباعد الأكبر وقطرها الأصغر، والخارجية للتباعد الأصغر وقطرها الأكبر، وأعد تسجيل القطرين بترتيبهما الصحيح ثم سجّل الصف.","The remedy is procedural: review the assignment of the two rings: the inner belongs to the larger spacing and has the smaller diameter, and the outer to the smaller spacing and has the larger diameter, and record the two diameters again in their right order, then record the row.");
  return G("العلاج إجرائي: راجع حالة المنصة في بطاقة المرحلة ثم سجّل من جديد.","The remedy is procedural: review the bench state in the stage card, then record afresh.");
}
function steps54(sn){
  var steps=[];
  var c=sn.c;
  var miss=[];
  if(c.rows<c.minRows)miss.push(G("صفوف عند جهود مختلفة: ","rows at different voltages: ")+c.rows+G(" من "," of ")+c.minRows);
  if(c.span<c.minSpan)miss.push(G("امتداد جهد لا يقل عن ","a voltage span of at least ")+c.minSpan+" V"+G(" (عندك الآن "," (you currently have ")+c.span+" V)");
  steps.push({id:"overview",txt:G(
    "هذه منصة حيود الإلكترونات: أنبوبة فيها مدفع إلكتروني تضغط جسمه لتبديل سخّانه وهدف متعدد التبلور وشاشة فلورية عليها حلقتا الحيود ومسطرة وعلامة قياس تسحبها بيدك ووسادتا خطوة ±0.25 mm، وقاعدة مصدر جهد عالٍ بمفتاح طاقة تضغطه ومقبض جهد تديره بسحبه، وفولتميتر ذو مديات أسفل المشهد، وثلاثة أهداف A وB وC لكل منها تباعدان معلنان. تختار هدفًا، وتقيس قطري الحلقتين عند كل جهد وتسجّل الصف، والاستخراج ميل خط لوغاريتم طولك الموجي مقابل لوغاريتم الجهد ومتوسط تباعد الحلقة الرئيسية.",
    "This is the electron diffraction bench: a tube holding an electron gun whose body you tap to switch its heater, a polycrystalline target and a fluorescent screen carrying the two diffraction rings, with a ruler, a measuring marker you drag by hand and two step pads of 0.25 mm; a high-voltage supply base with a power rocker you tap and a voltage knob you rotate by dragging it; a ranged voltmeter below the scene; and three targets, A, B and C, each with two stated spacings. You choose a target, measure the diameters of the two rings at each voltage and record the row, and the extraction is the slope of the line of the logarithm of your wavelength against the logarithm of the voltage, and the mean main-ring spacing.")});
  if(sn.finished){
    steps.push({id:"stage",txt:G(
      "التجربة انتهت ونتيجتها محفوظة، فهذه الخطوة للمراجعة فقط: استخراجك اكتمل من صفوفك كما تركتها. ولو أردت إعادة التجربة اخرج من المعمل وادخلها من جديد.",
      "The experiment is finished and its result is saved, so this step is for review only: your extraction was completed from your rows, as you left them. To redo the experiment, leave the lab and enter it afresh.")});
  }else if(sn.ok){
    steps.push({id:"stage",txt:G(
      "خطوة الإنهاء: استخراج الهدف "+c.sampleName+" محسوب من صفوفه المسجلة التي قست قطري حلقتيها بنفسك، ولوحة الرسم والاستخراج تعرض رسم لوغاريتم طولك الموجي مقابل لوغاريتم الجهد وخطوات الاستخراج بأرقامك: ميل خطك ومتوسط تباعدك للحلقة الرئيسية. افتح لوحة «الرسم والاستخراج» واقرأ نتيجتك ثم اضغط زر الإنهاء فيها، أو اختر هدفًا آخر بشريحته وقسه.",
      "The finishing step: the extraction of target "+c.sampleName+" is computed from its recorded rows, whose two ring diameters you measured yourself, and the graph and extraction panel shows the graph of the logarithm of your wavelength against the logarithm of the voltage and the extraction steps with your numbers: the slope of your line and your mean main-ring spacing. Open the Graph and extraction panel, read your result, then press the finish button in it, or choose another target with its chip and measure it.")});
  }else if(!c.power){
    steps.push({id:"stage",txt:G(
      "خطوة تشغيل المنصة: الطاقة مطفأة والإبرة عند الصفر والحلقات مظلمة، فلا شعاع ولا تسجيل. الهدف قيد القياس الآن "+c.sampleName+" بتباعدين معلنين "+c.D1.toFixed(3)+" و"+c.D2.toFixed(3)+" nm وطول أنبوبة معلن L يساوي "+c.L+" mm، ولو أردت غيره اختره بشريحته فوق المشهد. اضغط مفتاح الطاقة على قاعدة مصدر الجهد العالي في المشهد لتشغيل الطاقة.",
      "The switching the bench on step: the power is off, the needle sits at zero and the rings are dark, so there is no beam and no recording. The target in use now is "+c.sampleName+", with stated spacings of "+c.D1.toFixed(3)+" and "+c.D2.toFixed(3)+" nm and a stated tube length L of "+c.L+" mm; if you want a different one, choose it with its chip above the scene. Tap the power rocker on the high-voltage supply base in the scene to switch the power on.")});
  }else if(!c.heater){
    steps.push({id:"stage",txt:G(
      "خطوة سخّان المدفع: الطاقة تعمل لكن سخّان المدفع مطفأ والكاثود بارد، فلا شعاع في الأنبوبة والحلقات مظلمة ولا صف يُسجَّل. اضغط جسم المدفع الإلكتروني في المشهد لتشغيل سخّانه حتى تظهر حلقتا الحيود على الشاشة.",
      "The gun heater step: the power is on but the gun heater is off and the cathode is cold, so there is no beam in the tube, the rings are dark and no row is recorded. Tap the body of the electron gun in the scene to switch its heater on, until the two diffraction rings appear on the screen.")});
  }else{
    steps.push({id:"stage",txt:G(
      "خطوة قياس الحلقتين وتسجيل الصفوف: الطاقة والسخّان يعملان والهدف قيد القياس "+c.sampleName+"، وسجلت "+c.rows+" صفًا من "+c.minRows+" على الأقل بامتداد جهد "+c.span+" V من "+c.minSpan+" V على الأقل. اختر مدى الفولتميتر المناسب لجهدك، وأدر مقبض الجهد بسحبه بيدك حتى يقف عند جهدك على شبكته من 10 V واقرأ قيمته على الفولتميتر، ثم اختر الحلقة الداخلية بشريحتها واسحب علامة القياس بيدك على مسطرة الشاشة حتى يقف خطها على حافة الحلقة، واضبط الحافة بوسادتي خطوة العلامة ±0.25 mm أو بأسهم لوحة المفاتيح، واضغط زر تسجيل قطر هذه الحلقة، وكرر مع الخارجية، ثم اضغط زر تسجيل هذا الصف. والقطران المسجلان عند الجهد الواقف حتى الآن: الداخلية "+(c.pendD1!=null?c.pendD1+" mm":"لم تُسجّل")+" والخارجية "+(c.pendD2!=null?c.pendD2+" mm":"لم تُسجّل")+".",
      "The measuring the two rings and recording the rows step: the power and the heater are on, the target in use is "+c.sampleName+", and you have recorded "+c.rows+" rows of at least "+c.minRows+", with a voltage span of "+c.span+" V of at least "+c.minSpan+" V. Choose the voltmeter range fitting your voltage, rotate the voltage knob by dragging it by hand until it stands at your voltage on its 10 V grid and read its value on the voltmeter, then choose the inner ring with its chip, drag the measuring marker by hand on the screen ruler until its line stands on the edge of the ring, refine the edge with the marker step pads of 0.25 mm or with the keyboard arrows, and press Record this ring's diameter; repeat with the outer ring, then press Record this row. The diameters recorded at the standing voltage so far: the inner "+(c.pendD1!=null?c.pendD1+" mm":"not yet")+" and the outer "+(c.pendD2!=null?c.pendD2+" mm":"not yet")+".")});
  }
  if(lastRej54){
    steps.push({id:"reject",txt:G(
      "آخر ضغطة لم تدخل بياناتك، والسبب هو سبب البوابة نفسها: "+gateName54(lastRej54.gate)+". "+gateRemedy54(lastRej54.gate),
      "The last press did not enter your data, and the reason is the gate's own: "+gateName54(lastRej54.gate)+". "+gateRemedy54(lastRej54.gate))});
  }
  steps.push({id:"progress",txt:G(
    "تقدّمك: سجلت "+c.rows+" صفًا لهدف "+c.sampleName+" بامتداد جهد "+c.span+" V"+(miss.length?("، والناقص الآن: "+miss.join(" · ")):"، واكتملت بياناته")+"، والأهداف المكتملة "+c.doneSamples+" من 3، واستخراج الهدف قيد القياس "+(sn.ok?"محسوب من أرقامك":"لم يفتح بعد")+". إكمال هدف واحد يكفي هدف التجربة، ولكل هدف صفوفه المحفوظة.",
    "Your progress: you have recorded "+c.rows+" rows for target "+c.sampleName+" with a voltage span of "+c.span+" V"+(miss.length?(", and still missing: "+miss.join(" · ")):", and its data is complete")+", completed targets "+c.doneSamples+" of 3, and the extraction of the target in use is "+(sn.ok?"computed from your numbers":"not open yet")+". Completing one target is enough for the goal of the experiment, and each target keeps its own preserved rows.")});
  if(sn.done){
    steps.push({id:"table",txt:G(
      "عندك "+sn.done+" صفًا مسجلًا لهدف "+c.sampleName+": افتح لوحة «الجدول» من شريط الأدوات وراجع كل صف: جهد التسريع وقطر الداخلية وقطر الخارجية وتباعدك المحسوب من كل حلقة بهندسة الأنبوبة المعلنة. كل صف مسجل يدخل الرسم والاستخراج، فلا صفوف مستبعدة، لأن البوابات ترفض التسجيل الخاطئ قبل وقوعه، وصف جديد عند جهد مسجل يحل محل صف ذلك الجهد.",
      "You have "+sn.done+" recorded rows for target "+c.sampleName+": open the Table panel from the tools rail and review every row: the accelerating voltage, the inner diameter, the outer diameter, and your spacing computed from each ring by the stated tube geometry. Every recorded row enters the graph and the extraction, so there are no excluded rows, because the gates refuse a wrong recording before it lands, and a new row at a recorded voltage replaces the row of that voltage.")});
  }else{
    steps.push({id:"table",txt:G(
      "لوحة «الجدول» في شريط الأدوات تجمع صفوف الهدف قيد القياس: كل صف فيه جهد التسريع وقطرا الحلقتين كما سجلتهما من علامة القياس وتباعداك المحسوبان من هندسة الأنبوبة. لا يوجد ما تكتبه بيدك: الجهد الواقف وقطرا العلامة المسجلان لحظة التسجيل هما القياس نفسه.",
      "The Table panel in the tools rail gathers the rows of the target in use: every row carries the accelerating voltage, the two ring diameters as you recorded them from the measuring marker, and your two spacings computed from the tube geometry. There is nothing to type: the standing voltage and the two marker diameters recorded at the instant of recording are the measurement itself.")});
  }
  steps.push({id:"verdict",txt:sn.ok?G(
    "استخراجك محسوب: افتح لوحة «الرسم والاستخراج» واقرأه بأرقامك: رسم لوغاريتم طولك الموجي من الحلقة الرئيسية مقابل لوغاريتم الجهد وخط أفضل مطابقة، وميل خطك مقابل سالب نصف، ومتوسط تباعدك للحلقة الرئيسية مقابل مقبول هذا الهدف، بعد أن قست القطرين بنفسك عند كل جهد.",
    "Your extraction is computed: open the Graph and extraction panel and read it with your numbers: the graph of the logarithm of your wavelength from the main ring against the logarithm of the voltage, with a best fit line, the slope of your line against minus one half, and your mean main-ring spacing against the accepted spacing of this target, after you measured the two diameters yourself at each voltage.")
    :G(
    "لوحة الرسم والاستخراج ترسم لوغاريتم طولك الموجي من الحلقة الرئيسية مقابل لوغاريتم الجهد وتحسب ميل الخط ومتوسط تباعد الحلقة الرئيسية متى سجلت أربعة صفوف على الأقل تمتد 170 V فأكثر لهدف واحد، لكنها مقفلة قبل ذلك وتسمّي الناقص، لأن ميلًا من جهود متقاربة يتأرجح بشدة مع خطأ قراءة ربع المليمتر.",
    "The graph and extraction panel plots the logarithm of your wavelength from the main ring against the logarithm of the voltage and computes the slope of the line and the mean main-ring spacing once you have recorded at least four rows spanning at least 170 V for one target, but it is locked before that and names what is missing, because a slope from close voltages swings wildly with a quarter millimetre reading error.")});
  steps.push({id:"finish",txt:sn.finished?G(
    "التجربة انتهت ونتيجتها محفوظة، فهذا الإرشاد للمراجعة فقط. ولو أردت إعادتها اخرج من المعمل وادخل التجربة من جديد.",
    "The experiment is finished and its result is saved, so this guidance is for review only. To redo it, leave the lab and enter the experiment afresh.")
    :sn.ok?G(
    "بياناتك مكتملة: افتح لوحة «الرسم والاستخراج» واضغط زر «إنهاء التجربة وحفظ النتيجة» فيها، فرسمك واستخراجك ودرجتك تُحفَظ من صفوفك أنت. ولو أردت هدفًا آخر اختره بشريحته أولًا، فالإنهاء يعتمد الهدف قيد القياس المكتمل.",
    "Your data is complete: open the Graph and extraction panel and press the Finish the experiment and save my result button in it, for your graph, your extraction and your score are saved from your own rows. If you want another target, choose it with its chip first, for finishing adopts the completed target in use.")
    :G(
    "زر الإنهاء يظهر داخل لوحة الرسم والاستخراج حين تسجّل أربعة صفوف على الأقل تمتد 170 V فأكثر لهدف واحد، فأكمل ما تبقى واضغطه من تلك اللوحة.",
    "The finish button appears inside the graph and extraction panel when you have recorded at least four rows spanning at least 170 V for one target, so complete what remains and press it from that panel.")});
  return steps;
}
function activeId54(sn){
  if(sn.finished)return "finish";
  if(sn.ok)return "finish";
  if(lastRej54)return "reject";
  return "stage";
}
function sig54(sn){
  return [sn.c.ix,sn.c.power?1:0,sn.c.heater?1:0,sn.c.Vset,sn.c.range,sn.c.rows,sn.c.span,
    sn.c.pendD1,sn.c.pendD2,sn.ok?1:0,sn.finished?1:0,sn.c.doneSamples,rejSeq54].join("|");
}
function scheduleGuide54(){
  if(gRaf)return;gRaf=true;
  requestAnimationFrame(function(){gRaf=false;renderGuide54(false);});
}
function renderGuide54(force){
  if(!gEls||!gEls.strip)return;
  var sn=snap54();if(!sn)return;
  var sg=sig54(sn);
  if(!force&&sg===gSig&&gEls.strip.classList.contains("open")===gOpen)return;
  var first=(gSig==="");
  gSig=sg;
  var steps=steps54(sn),act=activeId54(sn),actIx=0;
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
  var rb=document.getElementById("fs54OrbiBtn");
  if(rb)rb.setAttribute("aria-expanded",gOpen?"true":"false");
  if(gOpen&&cur.id!==gLoggedId){gLoggedId=cur.id;gLog("step",{step:cur.id});}
  if(!gOpen)gLoggedId="";
}
function navGuide54(dir){
  var sn=snap54();if(!sn)return;
  var steps=steps54(sn);
  var ix=gIx+dir;
  if(ix<0)ix=0;if(ix>steps.length-1)ix=steps.length-1;
  gIx=ix;gPinned=true;gCurId=steps[ix].id;
  renderGuide54(true);
}
function openGuide54(){
  if(!gEls)return;
  gOpen=true;gPinned=false;gSig="";
  gLog("open",{});
  renderGuide54(true);
}
function closeGuide54(src){
  if(!gEls||!gOpen)return;
  gOpen=false;
  gLog("close",{via:src||"button"});
  renderGuide54(true);
}
function toggleGuide54(){
  if(!gEls)return;
  if(gOpen)closeGuide54("rail");else openGuide54();
}
function openPanel54(){
  var fab=document.getElementById("orbiFab");if(!fab)return;
  var r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  ["pointerdown","pointerup"].forEach(function(tp){
    try{fab.dispatchEvent(new PointerEvent(tp,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:977,button:0}));}catch(e){}
  });
}
function buildStrip54(centre,shell){
  var strip=document.createElement("div");strip.className="fs54g-strip";strip.id="fs54Guide";
  strip.setAttribute("role","region");
  strip.setAttribute("aria-label",G("إرشاد أوربي داخل المعمل","Orbi guidance inside the lab"));
  var img=document.createElement("img");img.src="assets/orbi-fab.webp";img.alt="";img.className="fs54g-img";
  var main=document.createElement("div");main.className="fs54g-main";
  var head=document.createElement("div");head.className="fs54g-head";
  var title=document.createElement("b");title.className="fs54g-title";
  var count=document.createElement("span");count.className="fs54g-count";
  var cur=document.createElement("button");cur.type="button";cur.className="fs54g-cur";cur.style.display="none";
  head.appendChild(title);head.appendChild(count);head.appendChild(cur);
  var text=document.createElement("p");text.className="fs54g-text";
  main.appendChild(head);main.appendChild(text);
  var btns=document.createElement("div");btns.className="fs54g-btns";
  var prev=document.createElement("button");prev.type="button";prev.className="fs54g-btn";
  var next=document.createElement("button");next.type="button";next.className="fs54g-btn";
  var ask=document.createElement("button");ask.type="button";ask.className="fs54g-btn ask";
  var close=document.createElement("button");close.type="button";close.className="fs54g-btn fs54g-close";close.textContent="✕";
  btns.appendChild(prev);btns.appendChild(next);btns.appendChild(ask);btns.appendChild(close);
  strip.appendChild(img);strip.appendChild(main);strip.appendChild(btns);
  var scrim=document.createElement("div");scrim.className="fs54g-scrim";
  scrim.addEventListener("click",function(){closeGuide54("scrim");});
  centre.appendChild(strip);
  shell.appendChild(scrim);
  gEls={strip:strip,scrim:scrim,title:title,count:count,cur:cur,text:text,prev:prev,next:next,ask:ask,close:close};
  prev.addEventListener("click",function(){navGuide54(-1);});
  next.addEventListener("click",function(){navGuide54(1);});
  cur.addEventListener("click",function(){gPinned=false;gCurId="";gSig="";renderGuide54(true);});
  ask.addEventListener("click",function(){gLog("ask",{});openPanel54();});
  close.addEventListener("click",function(){closeGuide54("button");});
}
function ensureGuide54(){if(window.ORB_ELEC_CFG&&window.ORB_ELEC_CFG[54])return;
  var shell=document.querySelector("#expStage .fs54-shell");
  if(!shell){
    if(gEls){gEls=null;gOpen=false;gSig="";gPinned=false;
      if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}}
    return;
  }
  var rb=document.getElementById("fs54OrbiBtn");
  if(rb&&!rb.getAttribute("data-g54")){
    rb.setAttribute("data-g54","1");
    rb.setAttribute("aria-expanded","false");
    try{rb.onclick=null;}catch(e){}
    rb.addEventListener("click",function(e){e.stopImmediatePropagation();toggleGuide54();},true);
    var small=rb.querySelector("small");
    if(small)small.textContent=G("إرشاد خطوة بخطوة يقرأ حالة المنصة، واسأل أوربي بحرية من داخله","Step by step guidance that reads the bench state, with free asking inside");
  }
  var centre=shell.querySelector(".fs54-centre");
  if(centre&&!centre.querySelector("#fs54Guide")){
    gOpen=false;gSig="";gPinned=false;gIx=0;gCurId="";
    buildStrip54(centre,shell);
    renderGuide54(true);
  }
  var stEl=document.getElementById("edState");
  if(stEl&&window.MutationObserver){
    if(gObs){try{gObs.disconnect();}catch(e){}gObs=null;}
    gObs=new MutationObserver(function(){scheduleGuide54();});
    gObs.observe(stEl,{childList:true,characterData:true,subtree:true});
  }
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  var isDiam=!!t.closest("#edRecD"),isRow=!!t.closest("#edRec");
  if(!isDiam&&!isRow)return;
  var sn0=snap54();if(!sn0)return;
  var preSig=stateSig54(sn0.s);
  var predicted=sn0.finished?null:gateOf54(sn0.s,isDiam);
  setTimeout(function(){
    var sn1=snap54();if(!sn1)return;
    if(stateSig54(sn1.s)!==preSig){
      if(lastRej54){lastRej54=null;rejSeq54++;}
    }
    else if(!sn1.finished&&predicted){
      lastRej54={gate:predicted,t:Date.now()};rejSeq54++;
    }
    else if(lastRej54){lastRej54=null;rejSeq54++;}
    scheduleGuide54();
  },0);
},true);
if(window.MutationObserver){
  gStageObs=new MutationObserver(function(){ensureGuide54();});
  var stageRoot=document.getElementById("expStage");
  if(stageRoot)gStageObs.observe(stageRoot,{childList:true});
  else document.addEventListener("DOMContentLoaded",function(){
    var sr=document.getElementById("expStage");
    if(sr&&gStageObs)gStageObs.observe(sr,{childList:true});
    ensureGuide54();
  });
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&gOpen)closeGuide54("escape");
});
try{ensureGuide54();}catch(e){}
try{
  if(typeof applyLang==="function"){
    var prevLangG54=applyLang;
    applyLang=function(l){
      var r=prevLangG54.apply(this,arguments);
      try{gSig="";ensureGuide54();renderGuide54(true);}catch(e){}
      return r;
    };
  }
}catch(e){}
})();
