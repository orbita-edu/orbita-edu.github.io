
"use strict";
/* ---------- Exp 57 bench code (moved to labs/exp57.v1.js) ----------
   The scanning tunnelling microscope bench engine (LAB_STM,
   STM_GEOM, the stmTipX, stmScanFromPx, stmGapPx and
   stmGapFromPx geometry pairs, the stmKappa, stmI and stmScanI
   helpers, stmGapSVG, stmCurSVG, stmSceneInner, buildStmBench,
   paintStmData) lives in labs/exp57.v1.js (Lab System V2) and
   is loaded on demand by the Lab System V2 loader for
   experiment 57 in this file, exactly as Experiment 56's bench
   lives in labs/exp56.v1.js. What stays in this monolith for
   Experiment 57, and why: the LAB_DEFS[57] descriptor below
   with its init and instructions (platform registry data; its
   init runs only through startBenchLab, which the loader
   wraps, so stmMakeSamples exists by then), the theory, quiz
   and numeric content for 57, and the fs57 workspace shell,
   prep contract and prediction, free play, sound and Orbi
   guidance blocks, which read the bench's functions at run
   time behind their existing typeof guards, exactly as the
   fs56 shell reads Experiment 56's. The shared primitives the
   bench calls stay in this shell: T, AR, b14Screw,
   b15DarkPanel, feedbackBox, typesetInlineTex,
   renderLabInstructions, completeExp, labPlot12 and labFit. */

/* ---------- Batch 20 descriptors ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 55: THE COMPTON EFFECT. A scattering bench
     in the direct-manipulation paradigm of Exp 51 and 53:
     the learner switches the power by tapping the X-ray
     source body, drags the detector arm by hand around the
     graphite target on the printed degree scale (step pads
     and keyboard arrows refine it by 0.1 degree), reads the
     standing angle in the readout window and the Bragg
     angle of the scattered peak on the crystal analyzer
     panel, and records the angle with the wavelength the
     panel itself computed. Three X-ray sources from the
     generator's own wavelength set, each with its own
     preserved rows; at least five angles spanning at least
     1.2 in (1 minus cos theta) unlock the graph of shift
     against (1 minus cos theta): its through origin slope
     (the sum of x times shift over the sum of x squared) is
     the learner's Compton wavelength against the accepted
     0.002426 nm, with the slope step shown in numbers. */
  55:{
    n:55,kind:"bench",
    formula:"\\Delta \\lambda = \\lambda_C\\,(1 - \\cos\\theta), \\qquad \\lambda_C = \\frac{h}{m_e c}",
    init(session){
      session.bench={samples:cmMakeSamples(),ix:0,lam0:LAB_CM.L0set[0],power:false,ang:90,arm:90,tblOpen:false,sel:"arm"};
    },
    instructions:{
      ar:{
        aim:"قياس طول موجة كومبتون من انزياح الطول الموجي لأشعة سينية تتشتت عن الجرافيت: تختار مصدرًا من ثلاثة مصادر A وB وC بأطوال موجية معلنة، وتسحب ذراع الكاشف بيدك إلى خمس زوايا تشتت مختلفة على الأقل تمتد في (1 ناقص cos θ) بمقدار 1.2 على الأقل، وتقرأ عند كل زاوية زاوية براج على محلل بلورة تباعدها المعلن 0.201 nm فيخرج الطول الموجي المشتت، وميل خط الانزياح مقابل (1 ناقص cos θ) المار بنقطة الأصل هو طول موجة كومبتون الذي قسته، يقارن بالمقبول 2.426 pm، وإكمال مصدر واحد يحقق هدف التجربة.",
        idea:"الفوتون عند هذه الطاقات يتصرف كجسيم له زخم: يصطدم بإلكترون شبه حر في الجرافيت فيرتد عنه مسلّمًا إياه جزءًا من طاقته، فيخرج الفوتون المشتت أفقر طاقة وأطول موجة. وحفظ الطاقة والزخم معًا يجعل الانزياح يعتمد على زاوية التشتت وحدها: صفر في الأمام، ويساوي طول موجة كومبتون عند 90 درجة، وضعفه عند الارتداد الكامل. ولا يُقرأ الطول الموجي المشتت مباشرة، بل تقيسه بلورة محلل بعلاقة براج من زاوية قمتها. وعلى المنصة ثلاثة مصادر أشعة سينية بأطوال موجية معلنة مختلفة من مجموعة مولّد المنصة، ولكل مصدر صفوفه واستخراجه المحفوظة، وإكمال مصدر واحد يحقق هدف التجربة، والانزياح عند أي زاوية لا يعتمد على المصدر بل على الزاوية وحدها.",
        steps:[
          "اختر المصدر الأول من شرائح المصادر فوق المشهد، ثم شغّل طاقة المنصة بضغط جسم مصدر الأشعة السينية في المشهد، ولاحظ طول موجة مصدرك المعلن على بطاقة البيانات وتباعد بلورة المحلل المعلن 0.201 nm.",
          "اسحب ذراع الكاشف بيدك حول هدف الجرافيت حتى تقف عند زاوية التشتت الأولى على تدريج الدرجات، واضبط الزاوية بوسادتي خطوة الذراع ±0.1° أسفل المشهد (كل ضغطة تحرّك الذراع عُشر درجة وتُطبَّق لحظة الضغط نفسها) أو بأسهم لوحة المفاتيح بعد الضغط على الذراع لتركيز مساحة العمل، واقرأ الزاوية الواقفة في نافذة القراءة أعلى المشهد لأقرب 0.1°.",
          "اقرأ زاوية براج لقمة التشتت على لوحة محلل البلورة: منها تحسب المنصة طولك الموجي المشتت بعلاقة براج المعلنة ويعرضه عنوان اللوحة، والانزياح هو الفرق عن طول موجة المصدر، والطول المسجل هو المحسوب من زاوية براج المعروضة نفسها.",
          "اضغط زر تسجيل هذه الزاوية: يحفظ الصف زاوية الذراع الواقفة والطول الموجي المشتت والانزياح وقيمة (1 ناقص cos الزاوية)، ويظهر في جدول القراءات خلف زر الجدول داخل مساحة العمل.",
          "كرر عند أربع زوايا أخرى مختلفة على الأقل، مثل 30 و60 و90 و120 و150 درجة، بحيث يمتد (1 ناقص cos) عندك على 1.2 على الأقل.",
          "افتح جدول القراءات بزر الجدول لمراجعة زوايا هذا المصدر، ثم انظر أسفل مساحة العمل: الرسم والاستخراج يظهران تلقائيًا عند اكتمال البيانات، فاقرأ خطوة ميل خطك المار بنقطة الأصل بأرقامك، وميلك مقابل طول موجة كومبتون المقبول 2.426 pm ونسبة خطئك، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"تحسب المنصة لكل صف الانزياح من طولك الموجي المشتت المقاس بسلسلة المحلل مطروحًا منه طول موجة المصدر المعلن، ثم ترسم الانزياح مقابل (1 ناقص جيب تمام الزاوية) وتُمرّر خط مطابقة مارًا بنقطة الأصل، لأن الانزياح يختفي تمامًا عند زاوية صفر فلا تقاطع حرًا له. ميل هذا الخط هو مجموع (x × الانزياح) على مجموع مربعات x من صفوفك أنت، وتعرض المنصة الخطوتين بأرقامك قبل النتيجة: ميله هو طول موجة كومبتون الذي قسته، وتقارنه بالمقبول 2.426 بيكومتر (0.002426 نانومتر) مع نسبة الخطأ.",
        watch:"أخطاء شائعة: تكديس الزوايا في مدى ضيق حول 90 درجة، فيمتد خطك على امتداد قصير في (1 ناقص cos) ويتأرجح ميله بشدة: الامتداد الواسع المعلن شرط للدقة. وقراءة زاوية التشتت من التدريج المطبوع وحده بدل نافذة القراءة: النافذة هي القراءة الرسمية لأقرب 0.1°، ووسادتا الخطوة تصطادان العُشر الأخير بعد السحب الخشن. وتوقع انزياح يعتمد على المصدر أو على الجرافيت: الانزياح بصمة الزاوية وحدها، وتغيير المصدر من الشرائح يبدّل طول الموجة الأصلي ولا يبدّل الانزياح عند الزاوية نفسها."
      },
      en:{
        aim:"To measure the Compton wavelength from the wavelength shift of X-rays scattering off graphite: you choose one of the three sources, A, B and C, each with a stated wavelength, drag the detector arm by hand to at least five different scattering angles spanning at least 1.2 in (1 minus cos θ), and at each angle read the Bragg angle on a crystal analyzer of stated spacing 0.201 nm, from which the scattered wavelength follows. The slope of the through origin line of the shift against (1 minus cos θ) is your measured Compton wavelength, compared with the accepted 2.426 pm, and completing one source achieves the goal of the experiment.",
        idea:"At these energies the photon behaves as a particle carrying momentum: it strikes a nearly free electron in the graphite and rebounds, handing it part of its energy, so the scattered photon leaves poorer in energy and longer in wavelength. Conservation of energy and momentum together makes the shift depend on the scattering angle alone: zero in the forward direction, equal to the Compton wavelength at 90 degrees, and twice it at full backscattering. The scattered wavelength is not read directly: a crystal analyzer measures it through the Bragg relation from the angle of its peak. The bench holds three X-ray sources at different stated wavelengths from the bench's own generator set, each source keeping its own rows and extraction preserved, and completing one source achieves the goal of the experiment, while the shift at any angle depends on the angle alone and not on the source.",
        steps:[
          "Choose the first source from the source chips above the scene, then switch the bench power on by tapping the body of the X-ray source in the scene, and note the stated wavelength of your source on the data card and the stated analyzer crystal spacing of 0.201 nm.",
          "Drag the detector arm by hand around the graphite target until it stands at your first scattering angle on the degree scale, refine the angle with the two arm step pads, ±0.1°, at the bottom of the scene (each tap moves the arm by a tenth of a degree and applies at the moment of the tap itself) or with the keyboard arrows after tapping the arm to focus the workspace, and read the standing angle in the readout window above the scene to the nearest 0.1 degree.",
          "Read the Bragg angle of the scattered peak on the crystal analyzer panel: from it the bench computes your scattered wavelength by the stated Bragg relation and the panel headline displays it, the shift is its difference from the source wavelength, and the recorded wavelength is the one computed from that very displayed Bragg angle.",
          "Press Record this angle: the row stores the standing arm angle, the scattered wavelength, the shift, and the value of (1 minus cos of the angle), and it appears in the readings table behind the table button inside the workspace.",
          "Repeat at at least four other different angles, such as 30, 60, 90, 120 and 150 degrees, so that your (1 minus cos) values span at least 1.2.",
          "Open the readings table with the table button to review the angles of this source, then look below the workspace: the graph and extraction appear automatically when the data is complete, so read the slope step of your through origin line with your own numbers, your slope against the accepted Compton wavelength of 2.426 pm and your percentage error, then press the finish button."
        ],
        extract:"For each row the bench computes the shift as your scattered wavelength measured through the analyzer chain minus the stated source wavelength, then plots the shift against (1 minus the cosine of the angle) and fits a line through the origin, because the shift vanishes exactly at zero angle so the line has no free intercept. The slope of that line is the sum of (x times shift) over the sum of x squared from your own rows, and the bench shows both steps with your numbers before the result: its slope is your measured Compton wavelength, compared with the accepted 2.426 picometres (0.002426 nm) with the percentage error.",
        watch:"Common mistakes: crowding the angles into a narrow range around 90 degrees, so your line stretches over a short span in (1 minus cos) and its slope swings wildly: the stated wide span is a condition for accuracy. Reading the scattering angle from the printed scale alone instead of the readout window: the window is the official reading to the nearest 0.1 degree, and the step pads hunt the final tenth after the coarse drag. And expecting a shift that depends on the source or on the graphite: the shift is the signature of the angle alone, and switching the source from the chips changes the original wavelength but not the shift at the same angle."
      }
    }
  },
  /* Experiment 56: SUPERCONDUCTIVITY AND THE MEISSNER
     EFFECT. A two stage cryostat bench in the direct
     manipulation paradigm of Exp 51 to 55: the learner
     taps the power rocker and the coolant valve wheel in
     the scene, rotates the setpoint knob by dragging it
     (the step pads and the keyboard arrows refine it by
     1 K), and records the settled actual temperature from
     the glass thermometer with the resistance or field
     the standing meter panel displays: resistance against
     temperature at 1 K and 0.01 ohm granularity, at least
     eight points with both plateaus pinned and the drop
     midpoint bracketed within 4 K, the critical
     temperature taken as the midpoint of the learner's
     own drop; then the field probe above and below the
     transition and the learner's own expulsion verdict.
     Three samples from the generator's own sets (critical
     temperatures 86, 90 and 94 K), each with its own
     preserved rows and extraction; completing one sample
     achieves the goal. */
  56:{
    n:56,kind:"bench",
    formula:"R(T_c) = \\tfrac{1}{2} R_n, \\qquad B_{\\mathrm{in}} = 0 \\quad (T < T_c)",
    init(session){
      session.bench={samples:scMakeSamples(),ix:0,Tc:86,w:1.6,Rn:2.40,B0:300,meiss:[],verdict:null,power:false,Tset:120,Tact:120,valve:false,stage:1,tblOpen:false,sel:"knob"};
    },
    instructions:{
      ar:{
        aim:"قياس الحرارة الحرجة Tc لعينة فائقة التوصيل من منحنى مقاومتها الذي ترسمه بنفسك، وإثبات طرد المجال (مايسنر) بقراءتي مجس تقيسهما بنفسك: تختار عينة من ثلاث عينات A وB وC مقاومتها العادية ومجال مغناطيسها معلنان وحرارتها الحرجة هي المجهول الذي تقيسه، وتسجّل مقاومتها عند ثماني درجات حرارة على الأقل تمتد من الهضبة العادية فوق الانتقال إلى الصفر أسفله بخطوات دقيقة عبر الهبوط، فتخرج حرارتك الحرجة من نقطة منتصف الهبوط بالاستيفاء الخطي بين نقطتيك المحيطتين به، ثم تسجّل قراءة مجس المجال فوق الانتقال وأسفله بعشر درجات على الأقل وتحكم على الطرد من نسبة قراءتيك، وإكمال عينة واحدة يحقق هدف التجربة.",
        idea:"تحت حرارة حرجة حادة تنهار مقاومة مواد معينة إلى الصفر التام، لا إلى قيمة صغيرة: الانتقال يحدث عبر درجات قليلة فقط، ونقطة منتصف هبوط المقاومة هي تعريف الحرارة الحرجة العملي. لكن المقاومة الصفرية ليست القصة كلها: موصل مثالي عديم المقاومة يجمّد المجال الذي كان داخله، أما الموصل الفائق فيطرد المجال من داخله طردًا نشطًا مهما كان تاريخه، وهذا الطرد هو تأثير مايسنر، وهو الدليل الأعمق على الحالة الفائقة. وعلى المنصة ثلاث عينات من مجموعة مولّد المنصة نفسها بحرارات حرجة متباعدة لا تُعلن، فهي المجهول الذي تقيسه، ولكل عينة صفوفها وقراءات مجسها ورسمها واستخراجها وحكمها المحفوظة، وإكمال عينة واحدة يحقق هدف التجربة.",
        steps:[
          "اختر العينة الأولى من شرائح العينات فوق المشهد، ثم شغّل طاقة المنصة بضغط مفتاح الطاقة على واجهة متحكم الكريوستات في المشهد، وافتح صمام المبرّد بضغط عجلته على أنبوب التبريد: الحرارة الفعلية لا تتحرك نحو المضبوطة والصمام مغلق أو الطاقة مطفأة.",
          "ابقَ في المرحلة الأولى وابدأ من 120 K: أدر مقبض الحرارة على واجهة المتحكم بسحبه حول مركزه حتى تقف القيمة المضبوطة في نافذة المتحكم على الحرارة التي تريدها، واضبطها بوسادتي خطوة المتحكم ±1 K (كل ضغطة تحرّك القيمة درجة واحدة وتُطبَّق لحظة الضغط نفسها) أو بأسهم لوحة المفاتيح بعد الضغط على مساحة العمل لتركيزها، وانتظر حتى يستقر الترمومتر الزجاجي على القيمة المضبوطة، واقرأ المقاومة على الأومميتر، وسجّل النقطة.",
          "انزل بالحرارة بخطوات واسعة (10 أو 15 K) وأنت بعيد عن الهبوط، مسجلًا نقطة عند كل خطوة بعد استقرار الترمومتر، وراقب المقاومة وهي ثابتة تقريبًا عند قيمتها العادية.",
          "حين تبدأ المقاومة بالهبوط صغّر خطواتك إلى 1 أو 2 K بوسادتي الخطوة وسجّل نقطتين على الأقل داخل الهبوط نفسه، بحيث تحيط نقطتان بمنتصف الهبوط وبينهما 4 K على الأكثر، ثم أكمل أسفل منه حتى تستقر المقاومة عند الصفر تقريبًا.",
          "اجمع ثماني نقاط على الأقل تمتد عبر الانتقال كله: نقطة على الهضبة العادية بعيدًا فوق الانتقال (عند 120 K)، وداخله، ونقطة أسفل منه بكثير حيث استقرت المقاومة عند الصفر.",
          "افتح جدول القراءات بزر الجدول داخل مساحة العمل لمراجعة نقاط هذه العينة، ثم انظر أسفل مساحة العمل: الرسم والاستخراج يظهران تلقائيًا عند اكتمال المرحلة الأولى، فاقرأ حرارتك الحرجة من نقطة منتصف هبوط منحنى قراءاتك مقابل المقبولة وفرقها بالكلفن ونسبة الخطأ، وخطوة الاستيفاء بأرقامك.",
          "افتح المرحلة الثانية من شريحتها: سجّل قراءة مجس المجال عند حرارة فوق انتقالك بعشر درجات على الأقل، ثم برّد أسفل منه بعشر درجات على الأقل وسجّل القراءة الثانية، واحكم بنفسك من قراءتيك أسفل مساحة العمل: هل طُرد المجال؟ اختر حكمك ثم اضغط زر إنهاء التجربة."
        ],
        extract:"ترسم المنصة مقاومتك مقابل الحرارة من صفوف هذه العينة، وتأخذ حرارتك الحرجة نقطةَ الحرارة التي يعبر عندها منحنى قراءاتك منتصفَ هبوطه: المنتصف بين أعلى مقاومة سجلتها على الهضبة العادية وأدنى مقاومة سجلتها أسفل الانتقال، بالاستيفاء الخطي بين نقطتيك المحيطتين بهذا المنتصف، وتعرض المنصة خطوة الاستيفاء بأرقامك قبل النتيجة، وتقارنها بالحرارة الحرجة المقبولة لهذه العينة مع الفرق بالكلفن ونسبة الخطأ. ولا يكتمل الاستخراج إلا بنقطة على الهضبة العادية بعيدًا فوق الانتقال ونقطة أسفل منه بكثير ونقطتين تحيطان بالمنتصف وبينهما 4 K على الأكثر. وفي المرحلة الثانية تعرض قراءتي مجسك ونسبتهما، وتتحقق من حكمك: الطرد الكامل يعني هبوط القراءة السفلى إلى خمسة في المئة أو أقل من قراءة فوق الانتقال.",
        watch:"أخطاء شائعة: القفز بخطوات واسعة عبر الانتقال نفسه، فتضيع نقطة المنتصف بين نقطتين بعيدتين: الحدة هي الظاهرة، والخطوات الدقيقة عبر الهبوط بوسادتي الخطوة شرط. والحكم على مايسنر بقراءة واحدة أسفل الانتقال من غير قراءة فوقه: الطرد حكم نسبي يحتاج القراءتين معًا. والخلط بين المقاومة الصفرية والموصلية الفائقة الكاملة: عينة مقاومتها صفر ومجالها الداخلي غير مطرود ليست فائقة التوصيل بالمعنى الكامل. وتسجيل نقطة والحرارة ما زالت تتحرك نحو المضبوطة أو الصمام مغلق: الترمومتر المستقر وحده هو القراءة، فانتظر الاستقرار بعد كل تغيير، وسجّل دائمًا بالحرارة الفعلية على الترمومتر لا بالقيمة المضبوطة في النافذة."
      },
      en:{
        aim:"To measure the critical temperature Tc of a superconducting sample from its resistance curve that you plot yourself, and to prove the expulsion of the field (Meissner) with two probe readings that you measure yourself: you choose one of three samples, A, B and C, each with a stated normal resistance and magnet field and a critical temperature that is the unknown you measure, record its resistance at at least eight temperatures spanning from the normal plateau above the transition to zero below it, with fine steps across the drop, and your critical temperature comes from the midpoint of the drop by linear interpolation between your two bracketing points; then you record the field probe reading at least ten degrees above the transition and at least ten degrees below it and judge the expulsion from the ratio of your two readings, and completing one sample achieves the goal of the experiment.",
        idea:"Below a sharp critical temperature the resistance of certain materials collapses to exactly zero, not to a small value: the transition happens across only a few degrees, and the midpoint of the resistance drop is the working definition of the critical temperature. But zero resistance is not the whole story: a perfect conductor of zero resistance freezes in the field that was inside it, while a superconductor actively expels the field from its interior whatever its history, and that expulsion is the Meissner effect, the deeper evidence of the superconducting state. The bench holds three samples from the bench's own generator set with well separated critical temperatures that are not stated, for they are the unknown you measure, each sample keeping its own rows, probe readings, graph, extraction and verdict preserved, and completing one sample achieves the goal of the experiment.",
        steps:[
          "Choose the first sample from the sample chips above the scene, then switch the bench power on by tapping the power rocker on the cryostat controller front in the scene, and open the coolant valve by tapping its wheel on the cooling pipe: the actual temperature cannot move towards the set value while the valve is closed or the power is off.",
          "Stay in stage one and start at 120 K: rotate the temperature knob on the controller front by dragging it around its centre until the setpoint in the controller window stands on the temperature you want, refine it with the controller's two step pads, ±1 K (each tap moves the value by one degree and applies at the moment of the tap itself) or with the keyboard arrows after tapping the workspace to focus it, wait until the glass thermometer settles on the setpoint, read the resistance on the ohmmeter, and record the point.",
          "Come down in temperature in wide steps (10 or 15 K) while you are far from the drop, recording a point at each step after the thermometer settles, and watch the resistance stay almost fixed at its normal value.",
          "When the resistance starts to drop, shrink your steps to 1 or 2 K with the step pads and record at least two points inside the drop itself, so that two points bracket the midpoint of the drop at most 4 K apart, then continue below it until the resistance settles at nearly zero.",
          "Collect at least eight points spanning the whole transition: a point on the normal plateau well above the transition (at 120 K), inside it, and a point well below it where the resistance has settled to zero.",
          "Open the readings table with the table button inside the workspace to review the points of this sample, then look below the workspace: the graph and extraction appear automatically when stage one is complete, so read your critical temperature from the midpoint of the drop of your own readings curve, against the accepted value, its difference in kelvin and the percentage error, and the interpolation step with your own numbers.",
          "Open stage two from its chip: record a field probe reading at a temperature at least ten degrees above your transition, then cool at least ten degrees below it and record the second reading, and judge from your own two readings below the workspace: was the field expelled? Choose your verdict, then press the finish button."
        ],
        extract:"The bench plots your resistance against temperature from the rows of this sample and takes your critical temperature as the temperature at which your readings curve crosses the midpoint of its drop: the midpoint between the highest resistance you recorded on the normal plateau and the lowest you recorded below the transition, by linear interpolation between your two points bracketing that midpoint, and the bench shows the interpolation step with your numbers before the result, then compares it with the accepted critical temperature of this sample, with the difference in kelvin and the percentage error. The extraction completes only with a point on the normal plateau well above the transition, a point well below it, and two points bracketing the midpoint at most 4 K apart. In stage two it displays your two probe readings and their ratio, and checks your verdict: complete expulsion means the lower reading falls to five percent or less of the reading above the transition.",
        watch:"Common mistakes: jumping in wide steps across the transition itself, so the midpoint is lost between two distant points: the sharpness is the phenomenon, and fine steps across the drop with the step pads are a condition. Judging Meissner from a single reading below the transition without one above it: expulsion is a relative judgment needing both readings together. And confusing zero resistance with full superconductivity: a sample whose resistance is zero but whose interior field is not expelled is not superconducting in the full sense. And recording a point while the temperature is still moving towards the set value, or with the valve closed: only the settled thermometer is the reading, so wait for it to settle after every change, and always record the actual temperature on the thermometer, not the setpoint in the window."
      }
    }
  },
  /* Experiment 57: THE SCANNING TUNNELLING MICROSCOPE.
     A two stage tunnelling bench: current against gap at
     10 pm and 0.001 nA granularity, at least six gaps
     spanning at least 200 pm, the barrier height from the
     slope of ln I against d by the stated relation; then
     a line scan across a surface step whose position the
     learner identifies from the current jump. In the M5
     rebuild the bench is direct manipulation only: the
     learner taps the power rocker and the approach pad on
     the controller front in the scene and drags the tip
     itself, vertically for the gap and horizontally for
     the scan position (the step pads and the keyboard
     arrows refine the standing value). Three surfaces
     from the generator's own sets (barrier heights 3.8,
     4.6 and 5.0 eV), each with its own preserved rows,
     scan and extraction; completing one surface achieves
     the goal. */
  57:{
    n:57,kind:"bench",
    formula:"I \\propto e^{-2\\kappa d}, \\qquad \\kappa = \\frac{\\sqrt{2 m_e \\phi}}{\\hbar}",
    init(session){
      session.bench={samples:stmMakeSamples(),ix:0,phi:3.8,stepX:800,scanRows:[],stepPick:null,power:false,tipIn:true,mode:1,gap:550,scanX:0,tblOpen:false,sel:"tip"};
    },
    instructions:{
      ar:{
        aim:"قياس ارتفاع حاجز سطح موصل من اضمحلال تيار النفق مع فجوة الطرف، وتحديد موضع درج سطحي من قفزة التيار: تختار سطحًا من ثلاثة أسطح A وB وC ارتفاع حاجزه هو المجهول الذي تقيسه، وتسجّل التيار عند ست فجوات مختلفة على الأقل بين 400 و700 pm تمتد على 200 pm على الأقل عند جهد انحياز ثابت معلن 0.50 V، فميل خط لوغاريتم التيار مقابل الفجوة يعطي ثابت الاضمحلال ومنه ارتفاع حاجزك بالعلاقة المعلنة، ثم تمسح خطًا عبر درج ارتفاعه المعلن 150 pm عند فجوة أساسية معلنة 600 pm وتحدد موضعه من أول قفزة كبيرة في التيار، وإكمال سطح واحد يحقق هدف التجربة.",
        idea:"بين طرف معدني وسطح قريب منه بفجوة فراغية تعبر الإلكترونات نفقًا باحتمال يهبط أسيًا مع عرض الفجوة: التيار يتناسب مع أسّ سالب ضعف ثابت الاضمحلال في المسافة، وثابت الاضمحلال نفسه تحدده طاقة الحاجز بين الطرف والسطح. لذلك يغيّر أنجستروم واحد من المسافة التيار بنحو مرتبة كاملة: حساسية عنيفة للمسافة تجعل التيار عدّاد بيكومترات، وتجعل خط لوغاريتم التيار مقابل المسافة مستقيمًا ميله هو ثابت الاضمحلال نفسه. وعلى المنصة ثلاثة أسطح من مجموعة مولّد المنصة نفسها بارتفاعات حاجز متباعدة لا تُعلن، فهي المجهول الذي تقيسه، ولكل سطح صفوفه ومسحه واختياره ورسمه واستخراجه المحفوظة، وإكمال سطح واحد يحقق هدف التجربة.",
        steps:[
          "اختر السطح الأول من شرائح الأسطح فوق المشهد، ثم شغّل طاقة المنصة بضغط مفتاح الطاقة على واجهة المتحكم في المشهد وابقَ في المرحلة الأولى، ولاحظ جهد الانحياز الثابت المعلن 0.50 V الذي لا يتغير طوال التجربة، وتأكد أن الطرف مقرّب: إن كان مسحوبًا قرّبه بوسادة «تقريب» على واجهة المتحكم.",
          "اسحب الطرف نفسه بيدك رأسيًا في المشهد حتى تقف الفجوة الأولى على لوحة البيزو (خطوات 10 pm بين 400 و700 pm)، واضبطها بوسادتي خطوة الواجهة ±10 pm (كل ضغطة تحرّك الفجوة خطوة واحدة وتُطبَّق لحظة الضغط نفسها) أو بأسهم لوحة المفاتيح بعد الضغط على مساحة العمل لتركيزها، واقرأ تيار النفق على لوحته الحساسة، وسجّل النقطة: يحفظ الصف الفجوة الواقفة والتيار المعروض ولوغاريتمه الطبيعي.",
          "اسحب الطرف إلى فجوات جديدة وسجّل حتى ست فجوات مختلفة على الأقل تمتد من قرب 400 pm إلى قرب 700 pm، بامتداد 200 pm على الأقل، وراقب نقاطك وهي تتراكم على شاشة المسح في المشهد.",
          "افتح جدول القراءات بزر الجدول داخل مساحة العمل لمراجعة نقاط هذا السطح، ثم انظر أسفل مساحة العمل: الرسم والاستخراج يظهران تلقائيًا عند اكتمال المرحلة الأولى، فاقرأ ثابت اضمحلالك من مقدار ميل خطك، وارتفاع حاجزك من العلاقة المعلنة مقابل المقبول لهذا السطح ونسبة خطئك.",
          "افتح المرحلة الثانية من شريحتها: اسحب الطرف أفقيًا عبر الخط، واضبط موضع المسح بوسادتي الخطوة ±200 pm أو بالأسهم، وسجّل التيار عند ستة مواضع على الأقل، ويفضل المواضع كلها من صفر إلى 2000 pm.",
          "انظر أسفل مساحة العمل واختر موضع الدرج من الشرائح: هو أول موضع قفز عنده التيار قفزته الكبيرة لأن السطح ارتفع فجأة نحو الطرف، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"ترسم المنصة لوغاريتم تيارك الطبيعي مقابل الفجوة من صفوف هذا السطح وتُمرّر خط أفضل مطابقة بالمربعات الصغرى: مقدار ميله هو ثابت الاضمحلال 2κ لكل بيكومتر، تحوّله المنصة إلى لكل أنجستروم، ومنه ارتفاع حاجزك بالعلاقة المعلنة: الحاجز يساوي مربع (κ مقسومًا على 0.5123) بوحدة إلكترون فولت، وتقارنه بارتفاع الحاجز المقبول لهذا السطح مع نسبة الخطأ. وفي المرحلة الثانية تتحقق من موضع الدرج الذي اخترته مقابل موضعه المقبول على هذا السطح.",
        watch:"أخطاء شائعة: تكديس الفجوات في مدى ضيق، فيقصر خط اللوغاريتم ويتأرجح ميله مع أصغر خطأ قراءة: الامتداد الواسع المعلن شرط، ووسادتا الخطوة تصطادان خطوة البيزو الأخيرة بعد السحب الخشن. وتجاهل أن التيار عند الفجوات الكبيرة صغير جدًا: تدريج اللوحة 0.001 nA مصمم لهذا المدى، فاقرأ الأرقام العشرية كلها. ومحاولة التسجيل والطرف مسحوب: بلا اقتراب لا يعبر أي تيار، فقرّب الطرف بوسادة التقريب أولًا. والظن أن قفزة التيار في المسح تعني أن الطرف لمس السطح: القفزة تعني أن السطح ارتفع بمقدار الدرج فصغُرت الفجوة فجأة، والطرف لم يلمس شيئًا."
      },
      en:{
        aim:"To measure the barrier height of a conducting surface from the decay of the tunnelling current with the tip gap, and to locate a surface step from the jump of the current: you choose one of three surfaces, A, B and C, whose barrier height is the unknown you measure, record the current at at least six different gaps between 400 and 700 pm spanning at least 200 pm at a fixed stated bias of 0.50 V, and the slope of your line of the logarithm of the current against the gap gives the decay constant and from it your barrier height by the stated relation; then you scan a line across a step of stated height 150 pm at a stated base gap of 600 pm and identify its position from the first large jump of the current, and completing one surface achieves the goal of the experiment.",
        idea:"Between a metal tip and a nearby surface across a vacuum gap, electrons tunnel with a probability that falls exponentially with the width of the gap: the current is proportional to the exponential of minus twice the decay constant times the distance, and the decay constant itself is set by the barrier energy between tip and surface. So a single angstrom of distance changes the current by about a full order of magnitude: a violent sensitivity to distance that makes the current a picometre counter, and makes the line of log current against distance straight, with a slope that is the decay constant itself. The bench holds three surfaces from the bench's own generator set with well separated barrier heights that are not stated, for they are the unknown you measure, each surface keeping its own rows, scan, pick, graph and extraction preserved, and completing one surface achieves the goal of the experiment.",
        steps:[
          "Choose the first surface from the surface chips above the scene, then switch the bench power on by tapping the power rocker on the controller front in the scene and stay in stage one, and note the fixed stated bias voltage of 0.50 V, which does not change throughout the experiment, and make sure the tip is approached: if it is retracted, approach it with the APPROACH pad on the controller front.",
          "Drag the tip itself by hand vertically in the scene until your first gap stands on the piezo panel (10 pm steps between 400 and 700 pm), refine it with the front's two step pads, ±10 pm (each tap moves the gap by one step and applies at the moment of the tap itself) or with the keyboard arrows after tapping the workspace to focus it, read the tunnelling current on its sensitive panel, and record the point: the row stores the standing gap, the displayed current and its natural logarithm.",
          "Drag the tip to new gaps and record until you hold at least six different gaps extending from near 400 pm to near 700 pm, spanning at least 200 pm, and watch your points build up on the scan monitor in the scene.",
          "Open the readings table with the table button inside the workspace to review the points of this surface, then look below the workspace: the graph and extraction appear automatically when stage one is complete, so read your decay constant from the magnitude of the slope of your line, and your barrier height from the stated relation, against the accepted value for this surface and your percentage error.",
          "Open stage two from its chip: drag the tip horizontally along the line, refine the scan position with the ±200 pm step pads or the arrows, and record the current at at least six positions, preferably every position from 0 to 2000 pm.",
          "Look below the workspace and choose the step position from the chips: it is the first position where the current made its large jump because the surface suddenly rose towards the tip, then press the finish button."
        ],
        extract:"The bench plots the natural logarithm of your current against the gap from the rows of this surface and fits a least squares line: the magnitude of its slope is the decay constant 2 kappa per picometre, which the bench converts to per angstrom, and from it your barrier height by the stated relation: the barrier equals the square of (kappa divided by 0.5123) in electron volts, compared with the accepted barrier height of this surface, with the percentage error. In stage two it checks your chosen step position against the accepted position on this surface.",
        watch:"Common mistakes: crowding the gaps into a narrow range, so the log line shortens and its slope swings with the smallest reading error: the stated wide span is a condition, and the step pads hunt the final piezo step after the coarse drag. Ignoring that the current at the large gaps is very small: the panel granularity of 0.001 nA is designed for this range, so read all the decimal digits. Trying to record with the tip retracted: with no approach no current flows, so approach the tip with the approach pad first. And thinking the current jump in the scan means the tip touched the surface: the jump means the surface rose by the step height so the gap suddenly shrank, and the tip touched nothing."
      }
    }
  }
});

/* Register the batch 20 builders with the existing bench engine. */
/* LAB_BENCH_BUILDERS[55] is registered by labs/exp55.v1.js on load (Lab System V2). */
/* LAB_BENCH_BUILDERS[56] is registered by labs/exp56.v1.js on load (Lab System V2). */
/* LAB_BENCH_BUILDERS[57] is registered by labs/exp57.v1.js on load (Lab System V2). */
