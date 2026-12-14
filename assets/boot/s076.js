
"use strict";
/* ---------- Exp 65 bench code (moved to labs/exp65.v1.js) ----------
   The flywheel bench engine (LAB_FLY, fwH, fwRun, fwYX,
   fwSlope, fwDistinctM, fwCounterDisp, fwWatchDisp, fwSceneSVG,
   fwTick, buildFlyBench, paintFlyData) lives in
   labs/exp65.v1.js (Lab System V2) and is loaded on demand by
   the Lab System V2 loader for experiment 65 in this file,
   chained on the Experiment 23 loader, exactly as Experiment
   23's bench lives in assets/labs/exp23.v1.js. What stays in this
   monolith for Experiment 65, and why: the LAB_DEFS[65]
   descriptor below, with its init and instructions (platform
   registry data; its init is self-contained, carrying no
   LAB_FLY reference, and runs only through startBenchLab, which
   the loader wraps, so the module's functions exist by the time
   the bench is built), the theory, quiz and numeric content for
   65, and the fs65 workspace shell, accordion prep contract and
   prediction, free play, sound and Orbi guidance blocks, which
   read the bench's functions at run time behind their existing
   typeof guards, exactly as the fs23 shell reads its module's
   functions. Shared pieces also stay in this monolith:
   labPlot12, the shared bench plotting helper called directly
   by other experiments' benches as well as by this bench's
   graph pane, together with the shared bench plumbing the
   builder calls at run time (b15TabsHTML, b15WireTabs,
   feedbackBox, typesetInlineTex, renderLabInstructions,
   completeExp). */

/* ---------- Batch 26 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 65: THE FLYWHEEL. A slotted mass on a cord
     wound around the axle drum is released by pulling a pin
     linked to the stopwatch; the learner laps the watch at
     detachment, reads n1 and n2 on the revolution counter,
     stops the watch at rest, and winds the cord back up by
     hand between runs. Stage 1 extracts I from the slope of
     the driving quantity against the response factor over at
     least four masses at a fixed drop height; stage 2 checks
     one recorded mass at a different height.
     MECHANICS ROUND EC2 (2026-12-07). REGISTRATION PROOF
     (checked against the built page before this pass):
     LAB_DEFS[65] exists, is method-form (init(session){...},
     not a return-style init), carries full Arabic and English
     instructions in the five-part schema, and
     LAB_BENCH_BUILDERS[65] is registered to buildFlyBench, so
     the experiment never fell back to the legacy estimation
     game or a generic bench. The bench was already a unified
     direct-manipulation workspace (pin tapped in the scene,
     wheel wound by press and hold, watch lapped and stopped
     by hand, rows stamped from the standing watch and counter
     displays, table and graph behind the tabs below), so this
     pass is a hardening pass, not a re-architecture, and the
     shipped model, generator, gates and scoring are untouched
     (LAB_FLY, fwRun, fwYX, fwSlope read, never edited). What
     changed: (1) ONE CLOCK: the run motion and the stopwatch
     both read Date.now() (a wall clock) and the winding
     accumulated per-frame deltas; motion, watch and winding
     now all read the single monotonic performance.now() time
     base, the winding computed absolutely from the hold start
     (windFrom, windT0) instead of summed frame deltas, the
     Experiment 20 lesson. (2) POINTER ROBUSTNESS: the wind
     hold ended on pointerleave and on any window pointerup;
     it is now tracked by pointer id under pointer capture on
     the wind button and on the wheel alike and ends only at
     that pointer's pointerup or pointercancel, the wheel
     shows an amber ring while it is the held control, and the
     release pin's invisible hit rect now covers its whole
     drawing (knob, shaft and label). No model change.
     SAMPLES: none by nature, stated explicitly: the unknown
     is the moment of inertia of this bench's one wheel; the
     five hanging masses and the three shelves are measurement
     settings the learner chooses (as the heights are in
     Experiment 22), so there is one stage 1 table, one graph
     and one extraction, plus the single stage 2 check row.
     ACCURACY AUDIT (Node, 2026-12-07, the shipped record path
     under a perfect learner: lap = the watch display at
     detachment, floor(t1 x 100)/100; n2 = the counter's
     standing total to 0.1 rev minus n1): every stage 1
     four-mass subset and the full five-mass set extract I
     with worst error 0.284 percent (subsets 0.144 to 0.284),
     per-row I errors 0.037 to 0.472 percent, and every stage
     2 check row (shelves 3 and 6 turns, all five masses)
     lands within 0.620 percent of the true I, far inside the
     3.5 percent rule. */
  65:{
    n:65,kind:"bench",
    formula:"I = m\\left(\\frac{g h t^2}{8\\pi^2 n_1^2} - r^2\\right)\\frac{n_2}{n_1+n_2}",
    init(session){
      session.check=null;
      session.bench={mode:"s1",mass:1.0,shelf:6,phase:"wound",theta:0,x:0,om:0,run:null,fallT0:0,detachT0:0,windT0:0,windRate:0,holding:false,recordedRun:false,watch:{state:"idle",t0:0,lap:null,total:null},tab:"t"};
    },
    instructions:{
      ar:{
        aim:"تستخرج عزم القصور الذاتي I لعجلة طيارة من قياساتك أنت: تسقط كتلًا معلقة مختلفة من ارتفاع ثابت، وتوقّت زمن السقوط بساعة الإيقاف وتعدّ لفات العجلة أثناء السقوط وبعده بعدّاد اللفات، فيكون I هو ميل خط كمية القيادة مقابل عامل الاستجابة من صفوفك. ثم تتحقق بتغيير ارتفاع السقوط مرة واحدة أن I خاصية للعجلة وحدها.",
        idea:"تسقط الكتلة المعلقة فتدير العجلة بعجلة زاوية منتظمة من السكون، وتتحول طاقة وضعها إلى طاقة حركية دورانية للعجلة وطاقة خطية لها وشغل ضد احتكاك المحامل. فإذا عرفت السرعة الزاوية عند لحظة انفصال الخيط من زمن السقوط وعدد اللفات أثناءه، وعرفت من لفات ما بعد الانفصال مقدار ما يبدّده الاحتكاك في كل لفة، أغلق ميزان الطاقة على المجهول الوحيد: عزم القصور الذاتي. وعلى هذه المنصة تُحسب الحركة كلها لحظيًا من نموذج واحد متسق: عجلة قصورها ثابت وعزم احتكاك محاملها ثابت، عند كل كتلة وكل ارتفاع، فزمن السقوط الذي توقّته ولفات العدّاد التي تقرؤها قياسك أنت لا أرقام جاهزة.",
        steps:[
          "اختر كتلة معلقة من أزرار الكتل المشقوقة وعلّقها على الخيط: الكتلة مطبوعة على أقراصها في المشهد، والخيط ملفوف حول بكرة المحور نصف قطرها r = 3.0 cm مطبوع على المنصة، وارتفاع السقوط في المرحلة الأولى ثابت من رف الإفلات h = 0.754 m ويُقرأ على مسطرة المنصة في المشهد، وهو طول الخيط الذي يفرغ بعد 4 لفات كاملة.",
          "«اسحب دبوس الإفلات» بلمسه في المشهد أو بزر الإفلات: يبدأ سقوط الكتلة وتبدأ معه ساعة الإيقاف المرتبطة بالدبوس تلقائيًا، ويدور عدّاد اللفات مع العجلة. راقب علامة الطباشير على حافة العجلة وهي تدور والخيط وهو يفرغ من البكرة.",
          "خُذ زمن السقوط عند لحظة الانفصال: ساعة الإيقاف مرتبطة بالمنصة عند طرفي السقوط كما هي مرتبطة بدبوس الإفلات عند بدايته، فهي تلقط لحظة انفصال الخيط عن البكرة نفسها؛ فحين يفرغ الخيط وينفصل الحمل ويلمس الأرض اضغط زر LAP في ساعة الإيقاف فتأخذ قراءة الانفصال الملتقطة زمنَ سقوط بدقة 0.01 ثانية، واقرأ عدد اللفات أثناء السقوط n1 من عدّاد اللفات: هو عدد لفات الخيط على البكرة نفسه.",
          "اترك العجلة تكمل دورانها وحدها بعد الانفصال: يبدّد احتكاك المحامل طاقتها الحركية الدورانية تدريجيًا، وحين تقف تمامًا أوقف ساعة الإيقاف بزر الإيقاف، واقرأ من العدّاد اللفات الكلية: ما زاد منها على n1 هو n2، وزمن التباطؤ هو الفرق بين قراءة الإيقاف وقراءة الفصل.",
          "سجّل الصف بزر التسجيل فيحفظ الكتلة وزمن السقوط وn1 وn2 وزمن التباطؤ، وتحسب المنصة منه السرعة الزاوية عند الانفصال ω = 4πn1/t وعزم القصور من الصيغة الكاملة. المنصة لا تقبل التسجيل إلا بعد وقوف العجلة تمامًا وتوقيف الساعة وبقراءة فصل مضغوطة عند الانفصال.",
          "لفّ الخيط من جديد بيدك: اضغط مطوّلًا على زر اللف أو على العجلة نفسها في المشهد فتدور العجلة بالعكس ويرجع العدّاد ويصعد الحمل حتى يعود إلى ارتفاع الإفلات ويُصفَّر العدّاد والساعة معًا. ثم غيّر الكتلة وكرر حتى تسجّل الكتل الست المختلفة كلها عند الارتفاع نفسه.",
          "افتح تبويب «الرسم والاستخراج» واقرأ خطوات الميل الصريحة من أرقامك ومقارنة عزم قصورك بالقيمة الحقيقية من هندسة العجلة التي تُكشف عند الاستخراج، ولاحظ فحص زمن التباطؤ: زمن تباطؤك المقاس يطابق 4πn2/ω من أرقامك نفسها لأن التباطؤ منتظم بالاحتكاك الثابت.",
          "نفّذ مرحلة التحقق: بدّل إلى وضع المرحلة الثانية، واختر ارتفاع سقوط مختلفًا (0.565 m أو 1.131 m) من أزرار الرفوف وكتلة سجّلتها في المرحلة الأولى، وكرر الإفلات والتوقيت والتسجيل، فيُحسب I من صف التحقق ويُقارن بنتيجتك من المرحلة الأولى، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"من كل صف تحسب المنصة السرعة الزاوية عند الانفصال ω = 4πn1/t، لأن التسارع الزاوي منتظم من السكون فمتوسط السرعة الزاوية 2πn1/t نصف قيمتها عند الانفصال، ثم كمية القيادة Y = 2mgh/ω² − mr² وعامل الاستجابة X = 1 + n1/n2، وترسم Y مقابل X فتقع نقاطك على خط يمر بالأصل. ويُحسب الميل أمامك بخطوته الصريحة: الميل يساوي مجموع (X × Y) مقسومًا على مجموع (X × X) من صفوفك أنت، وهذا الميل هو عزم القصور الذاتي I، ويُعرض بجانبه متوسط قيم I المحسوبة لكل صف على حدة. ثم تُكشف هندسة العجلة: حافة كتلتها 3.0 kg ومتوسط نصف قطرها 0.200 m، فيكون عزمها الحقيقي I = MR² = 0.1200 kg·m² وتُعرض نسبة خطئك أمامه. وفي مرحلة التحقق يُحسب I من صف الارتفاع المختلف بالصيغة نفسها ويُقارن بنتيجتك من المرحلة الأولى: تطابقهما ضمن حد الدقة هو دليلك العملي على أن عزم القصور خاصية للعجلة وحدها لا لارتفاع السقوط.",
        watch:"أخطاء شائعة: نسيان ضغط زر LAP عند لحظة الانفصال، فلا توجد قراءة لزمن السقوط والمنصة ترفض التسجيل حتى تعيد اللف والتشغيل. والضغط على LAP مبكرًا أثناء السقوط قبل أن ينفصل الخيط، فيُختم زمن ضغطتك أنت لا قراءة الانفصال الملتقطة، فيصغر t وتكبر ω المحسوبة ويصغر عزم القصور المستخرج. وإيقاف الساعة قبل وقوف العجلة التام فينقص زمن التباطؤ المسجل، وإن لم يدخل في صيغة I فإنه يفسد فحص التباطؤ. وتسجيل أربعة صفوف بالكتلة نفسها: الاستخراج يحتاج الكتل الست المختلفة كلها لأن الخط يحتاج نقاطًا متباعدة في عامل الاستجابة. ومحاولة تغيير الكتلة أو الارتفاع أثناء دوران العجلة: المنصة تثبّت الإعدادات من لحظة الإفلات حتى الوقوف. والظن أن تغيير ارتفاع السقوط يجب أن يغيّر I: الارتفاع يدخل في حساب الصف نفسه فتخرج القيمة نفسها، وأي فرق كبير بين صف التحقق ونتيجتك يعني خطأ توقيت في أحدهما."
      },
      en:{
        aim:"You extract the moment of inertia I of a flywheel from your own measurements: you drop different hanging masses from a fixed height, time the fall with the stopwatch and count the wheel's revolutions during the fall and after it on the revolution counter, so I is the slope of the driving quantity against the response factor line through your rows. You then check, by changing the drop height once, that I is a property of the wheel alone.",
        idea:"The hanging mass falls and turns the wheel with uniform angular acceleration from rest, and its potential energy is converted into rotational kinetic energy of the wheel, linear kinetic energy of the mass, and work against the bearing friction. If you know the angular speed at the instant the cord detaches, from the fall time and the number of revolutions during it, and you know from the revolutions after detachment how much friction dissipates in each revolution, the energy balance closes on the single unknown: the moment of inertia. On this bench the whole motion is computed live from one consistent model: a wheel of constant inertia and a constant bearing friction torque, at every mass and every height, so the fall time you time and the counter revolutions you read are your own measurement, not ready-made numbers.",
        steps:[
          "Choose a hanging mass from the slotted mass buttons and hang it on the cord: its mass is printed on its discs in the scene, the cord is wound around the axle drum of radius r = 3.0 cm printed on the bench, and the drop height in stage 1 is fixed from the release shelf at h = 0.754 m and is read on the bench scale in the scene; it is the length of cord that unwinds after exactly 4 full turns.",
          "«Pull the release pin» by touching it in the scene or with the release button: the mass begins to fall and the stopwatch linked to the pin starts with it automatically, and the revolution counter turns with the wheel. Watch the chalk mark on the rim of the wheel as it turns and the cord as it unwinds from the drum.",
          "Take the fall time at the instant of detachment: the stopwatch is linked to the bench at both ends of the fall, as it is linked to the release pin at its start, so it latches the very instant the cord detaches from the drum; when the cord has fully unwound and the load detaches and touches the ground, press the LAP button on the stopwatch and you take the latched detachment reading as your fall time, to 0.01 s, and read the number of revolutions during the fall, n1, from the revolution counter: it is the number of turns of the cord on the drum itself.",
          "Let the wheel complete its turning alone after detachment: the bearing friction gradually dissipates its rotational kinetic energy, and when it comes fully to rest stop the stopwatch with the stop button, and read the total revolutions from the counter: the excess over n1 is n2, and the rundown time is the difference between the stop reading and the lap reading.",
          "Record the row with the record button and it stores the mass, the fall time, n1, n2 and the rundown time, and the bench computes from it the angular speed at detachment, omega = 4 pi n1 / t, and the moment of inertia from the full formula. The bench accepts a recording only after the wheel has come fully to rest, the watch has been stopped, and a lap reading was pressed at detachment.",
          "Wind the cord back up by hand: press and hold the wind button, or the wheel itself in the scene, and the wheel turns backwards, the counter runs back, and the load rises until it returns to the release height and the counter and watch are zeroed together. Then change the mass and repeat until you have recorded all six different masses at the same height.",
          "Open the graph and extraction tab and read the explicit slope steps from your numbers and the comparison of your moment of inertia with the true value from the geometry of the wheel, revealed at extraction, and note the rundown time check: your measured rundown time matches 4 pi n2 / omega from your own numbers, because the rundown is uniform under the constant friction.",
          "Carry out the check stage: switch to stage 2 mode, choose a different drop height (0.565 m or 1.131 m) from the shelf buttons and a mass you recorded in stage 1, and repeat the release, the timing and the recording, and I is computed from the check row and compared with your stage 1 result; then press the finish button."
        ],
        extract:"From each row the bench computes the angular speed at detachment, omega = 4 pi n1 / t, because the angular acceleration is uniform from rest so the mean angular speed 2 pi n1 / t is half its value at detachment, then the driving quantity Y = 2mgh/omega^2 - m r^2 and the response factor X = 1 + n1/n2, and plots Y against X so your points fall on a line through the origin. The slope is computed in front of you with its explicit step: the slope equals the sum of (X x Y) divided by the sum of (X x X), from your own rows, and this slope is the moment of inertia I; beside it the mean of the I values computed row by row is shown. Then the geometry of the wheel is revealed: a rim of mass 3.0 kg and mean radius 0.200 m, so its true moment of inertia is I = MR² = 0.1200 kg·m², and your percentage error against it is shown. In the check stage, I is computed from the different-height row by the same formula and compared with your stage 1 result: their agreement within the accuracy bound is your practical proof that the moment of inertia is a property of the wheel alone, not of the drop height.",
        watch:"Common mistakes: forgetting to press the LAP button at the instant of detachment, for then there is no fall time reading and the bench refuses the recording until you wind back and repeat the run. Pressing LAP early, during the fall before the cord has detached, so that your own press is stamped instead of the latched detachment reading: t shrinks, the computed omega grows, and the extracted moment of inertia shrinks. Stopping the watch before the wheel has fully stopped, shortening the recorded rundown time; it does not enter the formula for I, but it spoils the rundown check. Recording four rows at the same mass: the extraction needs all six different masses, because the line needs points spread in the response factor. Trying to change the mass or the height while the wheel is turning: the bench locks the settings from the instant of release until the stop. And thinking that changing the drop height must change I: the height enters the computation of the row itself, so the same value comes out, and any large difference between the check row and your result means a timing error in one of them."
      }
    }
  }
});

/* LAB_BENCH_BUILDERS[65] is registered by labs/exp65.v1.js (Lab System V2). */
