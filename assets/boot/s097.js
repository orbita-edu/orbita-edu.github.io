
"use strict";
/* ---------- Batch 37 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 76: THE ELECTROCHEMICAL EQUIVALENT OF COPPER.
     A copper voltameter bench: copper sulfate solution between
     two copper electrodes. The learner weighs the cathode on
     the balance by hand before the deposition, fits it in the
     cell, sets the current with a rheostat slider and reads it
     on the ammeter, closes the switch by hand so the current
     and the stopwatch start together, opens the circuit after
     a stated minimum time, records the frozen ammeter and
     stopwatch readings, washes and dries the cathode by hand
     and weighs it again, and records the run. From the
     difference of the two weighings and the charge It of each
     run the extraction takes the per-run Z values, their mean,
     and the slope of the mass against charge line through the
     origin, against the accepted 0.329 mg/C. The interactive
     heart is the rheostat in the learner's own hand: a moderate
     current (up to the stated 0.90 A coherence limit) gives a
     coherent adherent deposit, while a higher current evolves
     gas and grows a spongy deposit that loses a generated 16 to
     30 percent of itself in the washing and drying, and the
     stated honesty gate excludes such a run, names the
     overshoot current as the cause and the moderate current
     repeat as the remedy. Distinct from experiment 73 (Joule's
     law): there the electrical energy became heat in a coil and
     the quantity was a mechanical equivalent of heat; here the
     charge itself deposits metal, and the quantity is a mass
     per unit charge read off the learner's own weighings. */
  76:{
    n:76,kind:"bench",
    formula:"Z = \\frac{m}{I\\,t}",
    init(session){
      const B={
        phase:"weigh1",weighed:false,m1true:cuGenM1(),
        Iset:0.50,tRun:0,runI:0,depFrac:0,spoiled:false,loss:0,autoStop:false,_autoHinted:false,
        rdM1:null,rdI:null,rdT:null,m2disp:null,
        runs:[],tab:"t",lastMs:Date.now()
      };
      session.bench=B;
    },
    instructions:{
      ar:{
        aim:"قياس المكافئ الكهروكيميائي للنحاس Z بفولتاميتر نحاسي من قياساتك أنت: تزن الكاثود على الميزان قبل الترسيب وبعده، وتضبط التيار بالريوستات وتقرؤه على الأميتر، وتوقّت الترسيب بساعة الإيقاف، ثم تستخرج Z من ميل خط كتلتك المترسبة ضد الشحنة المارة، وتقارنه بالمقبول 0.329 mg/C. قيمة Z ثابت للمعدن لا يتغير بالتيار ولا بالزمن، فاستخراجها من أرقامك اختبار مباشر لقانون فاراداي الأول.",
        idea:"الفكرة أن الشحنة الكهربائية نفسها تحمل المعدن. في محلول كبريتات النحاس توجد أيونات نحاس موجبة، فإذا مر تيار اتجهت الأيونات إلى الكاثود السالب، وهناك يكتسب كل أيون إلكترونين ويتحول إلى ذرة نحاس تلتصق بالكاثود، فتزيد كتلته. وفي الوقت نفسه يذوب الأنود النحاسي معوّضًا الأيونات المترسبة، فيبقى تركيز المحلول ثابتًا. وقانون فاراداي الأول يقول إن كتلة المادة المترسبة تتناسب مع الشحنة المارة وحدها: m تساوي Z في Q، وثابت التناسب Z هو المكافئ الكهروكيميائي، أي كتلة المعدن التي يرسبها كولوم واحد، وهو خاصية للمعدن نفسه لا تتغير بتغير التيار أو الزمن. لكن هذا كله مشروط بترسيب متماسك: عند تيار معتدل ينمو النحاس طبقة ملتصقة ثابتة، أما عند تيار عالٍ جدًا فيتصاعد غاز الهيدروجين عند الكاثود وينمو الترسيب إسفنجيًا هشًا، فيتفتت جزء منه ويُفقد عند غسيل الكاثود وتجفيفه، فيكذب الوزن الثاني ويصغر Z المستخرج، ولهذا فالتيار المعتدل حتى 0.90 A شرط عملي لقياس صادق.",
        steps:[
          "المس الكاثود النحاسي النظيف الواقف على الميزان أو المس الميزان نفسه في المشهد: ينتقل الكاثود إلى كفة الميزان وتظهر كتلته على شاشته، اقرأها إلى أقرب 0.001 g، ثم اضغط زر «تسجيل القراءة» فيُحفظ الوزن كما يعرض بالضبط ويُركَّب الكاثود في الفولتاميتر.",
          "اسحب ممسحة الريوستات في المشهد على قضيبها حتى التيار الذي تريده بين 0.20 و1.20 A (تدريج الريوستات بالأمبير)، واختر تيارًا معتدلًا لا يتجاوز 0.90 A حتى يكون الترسيب متماسكًا ملتصقًا، ففوق هذا الحد يكون الترسيب إسفنجيًا ولا يُحسب التشغيل.",
          "اضغط ذراع مفتاح السكين في المشهد لإغلاق الدائرة: يبدأ التيار كما ضبطته وتبدأ ساعة الإيقاف من الصفر معًا، وراقب شاشتي الأميتر وساعة الإيقاف أثناء الترسيب وطبقة النحاس وهي تنمو على الكاثود.",
          "بعد مرور 300 s على الأقل اضغط ذراع المفتاح من جديد لفتح الدائرة: المفتاح لا ينفتح قبل مرور 300 s من بدء التشغيل، فالمنصة ترفض فتح الدائرة قبل اكتمال هذا الزمن. يتجمد الأميتر وساعة الإيقاف عند قيمتي نهاية التشغيل كما يعرضان، ثم اضغط زر «تسجيل القراءة» فيُحفظ التيار والزمن كما يعرضان بالضبط.",
          "المس الكاثود في حوض الغسيل في المشهد: يُغسل الكاثود ويجفف كما في المعمل الحقيقي ويعود إلى كفة الميزان، فتظهر كتلته الجديدة على شاشته.",
          "اضغط زر «تسجيل القراءة» من جديد فيُحفظ وزن الكاثود بعد الترسيب من شاشة الميزان ويُسجَّل التشغيل في الجدول: تُحسب للتشغيل الكتلة المترسبة m من فرق الوزنين، والشحنة Q من حاصل التيار في الزمن، وقيمة Z الخاصة به وحالته محسوبًا كان أو مستبعدًا وسبب استبعاده.",
          "كرر التشغيلات حتى تحصل على 3 تشغيلات محسوبة على الأقل، وغيّر التيار بسحب الممسحة من تشغيل لآخر حتى تتعدد نقاط رسمك، وكل تشغيل جديد يبدأ بكاثود نظيف جديد توزنه من جديد.",
          "افتح تبويب «الرسم والاستخراج» واقرأ خطوات الاستخراج بأرقامك: قيم Z لكل تشغيل محسوب ومتوسطها، ثم ميل خط الكتلة ضد الشحنة المار بالأصل وهو Z النهائية، ثم نسبة خطئك عن المقبول 0.329 mg/C، ثم اضغط زر «إنهاء التجربة وحفظ النتيجة»."
        ],
        extract:"من أرقامك أنت تحسب المنصة لكل تشغيل: الكتلة المترسبة m هي فرق وزني الكاثود بعد الترسيب وقبله، والشحنة Q هي حاصل التيار الذي قرأته على الأميتر في الزمن الذي قرأته على ساعة الإيقاف، وقيمة التشغيل Z هي m على Q. ثم تأخذ المنصة متوسط قيم التشغيلات المحسوبة، وترسم الكتلة ضد الشحنة لكل تشغيلاتك وتستخرج ميل الخط المستقيم المار بالأصل، وهذا الميل هو Z النهائية لأن قانون فاراداي يفرض التناسب المباشر بلا ثابت إضافي. تُقارن Z بالقيمة المقبولة للنحاس 0.329 mg/C وتُعرض نسبة الخطأ. والبوابات معلنة وصادقة: لا ينفتح مفتاح الدائرة قبل مرور 300 s من بدء التشغيل، فإنهاء التشغيل قبلها مرفوض من المنصة نفسها، ولا يُحسب تشغيل تجاوز تياره 0.90 A لأن ترسيبه إسفنجي فقد جزءًا منه في الغسيل والتجفيف، ولا تشغيل قلّت شحنته عن 150 C لأن تقريب الميزان يكبر أثره في كتلته الصغيرة، ولا استخراج قبل 3 تشغيلات محسوبة، لأن ميلًا من نقطة أو نقطتين ليس قياسًا لثابت مادة.",
        watch:"أخطاء شائعة: رفع التيار فوق 0.90 A طلبًا لترسيب أسرع، فيتصاعد الغاز وينمو الترسيب إسفنجيًا ويُفقد جزء منه عند الغسيل والتجفيف، فتأتي الكتلة أصغر ويستبعد الاستخراج التشغيل ويسمي السبب. ومحاولة إنهاء التشغيل قبل 300 s لا تجدي: المفتاح يرفض الفتح قبل مرورها فتمنع المنصة نفسها الإنهاء المبكر، وأما التشغيل بشحنة أقل من 150 C فيكبر أثر تقريب الميزان 0.001 g في الكتلة الصغيرة. ومحاولة تحريك ممسحة الريوستات أثناء الترسيب: الممسحة تعمل في خطوة الضبط قبل البدء فقط حتى يثبت تيار التشغيل الواحد من أوله إلى آخره. والظن أن Z يتغير بتغير التيار أو الزمن، والحقيقة أنه ثابت للمعدن، وما يتغير بالتيار والزمن هو الكتلة المترسبة وحدها. ولمس الترسيب الطري أو فركه عند التجفيف فيسقط جزء منه. وحذف تشغيلات من الجدول حتى تسقط بوابات الاستخراج بعد اكتمالها."
      },
      en:{
        aim:"To measure the electrochemical equivalent of copper Z in a copper voltameter from your own measurements: you weigh the cathode on the balance before and after the deposition, set the current with the rheostat and read it on the ammeter, time the deposition with the stopwatch, then extract Z from the slope of your deposited mass against charge line, and compare it with the accepted 0.329 mg/C. Z is a constant of the metal that changes with neither current nor time, so extracting it from your numbers is a direct test of Faraday's first law.",
        idea:"The idea is that the electric charge itself carries the metal. In copper sulfate solution there are positive copper ions, and when a current passes the ions move to the negative cathode, where each ion gains two electrons and turns into a copper atom that sticks to the cathode, so its mass grows. At the same time the copper anode dissolves, replacing the deposited ions, so the concentration of the solution stays constant. Faraday's first law says the mass of the substance deposited is proportional to the charge passed alone: m equals Z times Q, and the constant of proportionality Z is the electrochemical equivalent, the mass of metal that one coulomb deposits, a property of the metal itself that does not change with the current or the time. But all of this is conditional on a coherent deposit: at a moderate current the copper grows as an adherent, firm layer, while at a very high current hydrogen gas evolves at the cathode and the deposit grows spongy and fragile, so part of it crumbles and is lost when the cathode is washed and dried, the second weighing is falsified and the extracted Z comes out small, which is why a moderate current up to 0.90 A is a practical condition for an honest measurement.",
        steps:[
          "Touch the clean copper cathode standing on the balance, or the balance itself, in the scene: the cathode moves onto the balance pan and its mass appears on its display, read it to the nearest 0.001 g, then press the «Record reading» button and the weighing is saved exactly as displayed and the cathode is fitted in the voltameter.",
          "Drag the rheostat wiper in the scene along its rod to the current you want between 0.20 and 1.20 A (the rheostat scale is in amperes), and choose a moderate current not exceeding 0.90 A so the deposit is coherent and adherent, for above this limit the deposit is spongy and the run does not count.",
          "Press the knife-switch arm in the scene to close the circuit: the current starts as you set it and the stopwatch starts from zero together, and watch the ammeter and stopwatch displays during the deposition and the copper layer growing on the cathode.",
          "After at least 300 s have passed, press the switch arm again to open the circuit: the switch will not open before 300 s have passed from the start of the run, for the bench refuses to open the circuit before that time has elapsed. The ammeter and the stopwatch freeze at the end of run values exactly as displayed, then press the «Record reading» button and the current and time are saved exactly as displayed.",
          "Touch the cathode in the washing basin in the scene: the cathode is washed and dried as in the real laboratory and returns to the balance pan, and its new mass appears on its display.",
          "Press the «Record reading» button again and the cathode mass after the deposition is saved from the balance display and the run is recorded in the table: the run's deposited mass m is computed from the difference of the two weighings, the charge Q from the current times the time, and its own Z value and its status, counted or excluded and the cause of its exclusion.",
          "Repeat the runs until you have at least 3 counted runs, and change the current by dragging the wiper from run to run so your graph gains points, and every new run starts with a new clean cathode that you weigh afresh.",
          "Open the graph and extraction tab and read the extraction steps with your numbers: the Z values of each counted run and their mean, then the slope of the mass against charge line through the origin, which is the final Z, then your percentage error against the accepted 0.329 mg/C, then press the «Finish the experiment and save my result» button."
        ],
        extract:"From your own numbers the bench computes for each run: the deposited mass m is the difference of the cathode weighings after and before the deposition, the charge Q is the product of the current you read on the ammeter and the time you read on the stopwatch, and the run's Z value is m over Q. Then the bench takes the mean of the counted runs' values, and plots the mass against the charge for all your runs and extracts the slope of the straight line through the origin, and this slope is the final Z, because Faraday's law imposes direct proportionality with no added constant. Z is compared with the accepted value for copper of 0.329 mg/C and the percentage error is displayed. The gates are stated and honest: the circuit switch will not open before 300 s have passed from the start of the run, so ending a run earlier is refused by the bench itself; a run whose current exceeded 0.90 A does not count, because its deposit was spongy and lost part of itself in the washing and drying; nor a run whose charge fell below 150 C, because the balance rounding weighs more heavily on its small mass; and no extraction before 3 counted runs, because a slope from one or two points is not a measurement of a material constant.",
        watch:"Common mistakes: raising the current above 0.90 A seeking a faster deposition, so the gas evolves and the deposit grows spongy and part of it is lost in the washing and drying, the mass comes out smaller and the extraction excludes the run and names the cause. Trying to end the run before 300 s, which the bench itself refuses: the switch will not open before 300 s have passed, so an early ending is prevented by the bench; and running with a charge below 150 C, so the effect of the balance rounding of 0.001 g grows in the small mass. Trying to move the rheostat wiper during the deposition: the wiper works in the setting step before the start only, so that the current of a single run stays fixed from its start to its end. Thinking Z changes with the current or the time, when in truth it is a constant of the metal, and what changes with the current and the time is the deposited mass alone. Touching the soft deposit or rubbing it while drying so part of it falls off. And deleting runs from the table until the extraction gates fall after they were complete."
      }
    }
  }
});

/* Register the batch 37 builder with the existing bench engine. */
/* Exp 76 bench registration lives in labs/exp76.v1.js (Lab System V2 module split). */
Object.assign(EN_G,{"76":"To measure the electrochemical equivalent of copper Z in a copper voltameter from your own measurements: you weigh the cathode on the balance before and after the deposition, set the current with the rheostat and read it on the ammeter, time the deposition with the stopwatch, then extract Z from the slope of your deposited mass against charge line, and compare it with the accepted 0.329 mg/C. Z is a constant of the metal that changes with neither current nor time, so extracting it from your numbers is a direct test of Faraday's first law."});
