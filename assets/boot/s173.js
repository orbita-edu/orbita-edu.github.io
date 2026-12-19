
"use strict";
/* ============================================================
   HEAT ROUND H1: Experiments 2 and 3 rebuilt to the realistic
   bench paradigm. One unified drawn workspace per experiment,
   direct manipulation only (taps on the drawn controls, a
   circular drag on the drawn timer knob), no HTML sliders and
   no typed boxes for physical quantities: every recorded value
   is stamped from the standing displayed value of the drawn
   instrument that measures it. Generators, gates, tolerances
   and scoring formulas are the shipped ones, unchanged. The
   one declared model change is organisational, not physical:
   in Experiment 2 the three vessel types are now SAMPLES with
   preserved rows, clocks and extractions (the shipped bench
   cleared the rows on a vessel switch); the cooling model,
   the vessel constants, the time scale and the extraction
   gate are untouched. In Experiment 3 the four metals already
   preserved their rows and still do.
   SINGLE SOURCE OF TRUTH: CL2 (Exp 2) and CAL2 (Exp 3) each
   define every physical constant and every measurement
   geometry value exactly once; the scene drawing, the panel
   displays, the row stamps and the extraction all read them.
   ============================================================ */

/* ---------- Exp 2 bench code (moved to labs/exp2.v1.js) ---------- */
/* The Experiment 2 bench (CL2, the cl2 helpers, buildCool2Bench,
   paintCool2Data) lives in labs/exp2.v1.js (Lab System V2) and
   is loaded on demand by the Exp 2 loader chained on the Exp 60
   loader; loading it registers LAB_BENCH_BUILDERS[2]. What stays
   in this shell: the LAB_DEFS[2] descriptor below (init and
   instructions), the vessel table LAB_COOL_VESSELS, and the
   shared primitives the module names in its header (T, LANG,
   feedbackBox, typesetInlineTex, renderLabInstructions,
   completeExp, labFit, labPlot12). */
/* ---------- Exp 3 bench code (moved to labs/exp3.v1.js) ---------- */
/* The Experiment 3 bench (CAL2, the cal2 helpers, buildCal2Bench,
   paintCal2Data) lives in labs/exp3.v1.js (Lab System V2) and
   is loaded on demand by the Exp 3 loader chained on the Exp 2
   loader; loading it registers LAB_BENCH_BUILDERS[3]. What stays
   in this shell: the LAB_DEFS[3] descriptor below (init and
   instructions), the metal table LAB_MATS and the tint table
   CAL_SAMP_TINT, and the shared primitives the module names in
   its header (T, LANG, ri, feedbackBox, typesetInlineTex,
   renderLabInstructions, completeExp, labPlot12). */
/* ---------- H1 descriptors (five-part instructions) ---------- */
Object.assign(LAB_DEFS,{
  2:{
    n:2,kind:"bench",
    formula:"\\ln\\,\\frac{T-T_{room}}{1^\\circ\\mathrm{C}} = \\ln\\,\\frac{T_0-T_{room}}{1^\\circ\\mathrm{C}} - k\\,t",
    model:{timeScale:6},
    init(session){
      session.bench={hc:null};
      session.rows=[];
    },
    instructions:{
      ar:{
        aim:"تعيين ثابت التبريد k لنظام سائل ووعاء يبرد في تيار مروحة هادئ، من منحنى التبريد. زمن البنش 6 أضعاف الزمن الحقيقي، وقراءة كل 3 دقائق بنش حتى يهبط فرق الحرارة إلى 20 درجة أو أقل بعد 9 صفوف على الأقل، بحد أقصى 11 صفًا.",
        idea:"معدل فقد الحرارة يتناسب مع فرق الحرارة نفسه، فيتناقص الفرق أسيًا، واللوغاريتم الطبيعي للفرق يحوّل الانحناء إلى خط مستقيم ميله سالب k. الثابت k ملك للنظام كله: السائل والوعاء والحجم والعزل وتيار المروحة معًا، لا للسائل وحده. نفس الترمومتر يقيس ماء الغرفة والسائل، فيلغي صفره نفسه من الفرق. وتأخر العمود أثناء التبريد المستقر يتناسب مع الفرق نفسه، فيزيح الخط ولا يغير ميله.",
        steps:[
          "اقرأ حرارة الغرفة من الترمومتر وهو في كأس ماء الغرفة: افتح موضع القراءة، وقدّر قمة العمود بين تدريجات نصف الدرجة لعشر درجة، واكتبها في درج الجدول.",
          "اسحب وعاءً إلى الحصيرة العازلة: النحاس مكشوفًا، أو النحاس بعد لف غلاف اللباد حوله، أو الزجاج. في الامتحان الوعاء مرمّز وموضوع مكانه ولا يُفحص عزله.",
          "اسحب الإبريق فوق الوعاء وأمِله لتصب حتى خط 120 mL المحفور، بين 112 و128 mL. الحجم الذي صببته فعلًا يدخل في ثابت نظامك.",
          "اسحب الغطاء حتى يستقر، واسحب الترمومتر إلى الوعاء واضبط بصيلته في الثلث الأوسط من الماء بسحب المشبك رأسيًا.",
          "اسحب الوعاء إلى السخان وأدر مقبض القدرة دائريًا وسخّن حتى يقترب العمود من 84 درجة، ثم صفر القدرة وأعد الوعاء إلى الحصيرة. التسخين السريع يجعل السائل أسخن من العمود، فخفف قرب الهدف، وفوق 90 يهتز الغطاء.",
          "شغّل المروحة على درجتها II، واضغط START على ساعة الإيقاف لحظة عبور العمود 80 درجة نزولًا. البدء بين 78.5 و81.5 مقبول والأقرب إلى 80 أفضل.",
          "عند كل علامة 3 دقائق بنش: قلّب ثلاث ضربات كاملة قبل العلامة، واقرأ العمود في موضع القراءة، واضغط LAP عند العلامة فتتجمد صورة المقياس، ثم اكتب الحرارة وزمن اللفة كما قرأتهما. اللفة التالية مقفولة حتى تكتب الصف، والعلامة الفائتة تُسجل فائتة ولا تُملأ بعدها.",
          "ينتهي التشغيل عند أول علامة بعد 9 صفوف على الأقل يهبط فيها فرقك المكتوب إلى 20 درجة أو أقل، بحد أقصى 11 صفًا. انقل الترمومتر إلى ماء الغرفة، وانتظر استقرار العمود 90 ثانية بنش، واقرأ حرارة الغرفة ثانية واكتب متوسط القراءتين بنفسك.",
          "راجع الجدول، ثم افتح الرسم: وازِن خطك الأخضر على النقاط بسحب مقبضيه رأسيًا، واكتب نقطتين متباعدتين على خطك نفسه، ثم الميل بوحدة لكل دقيقة، ثم k بوحدة لكل ثانية. خط المربعات الصغرى يظهر بعد تسليمك للمقارنة فقط."
        ],
        extract:"من أرقامك أنت: كل صف حرارة كتبتها من المقياس وزمن لفة كتبته من وجه ساعة الإيقاف، والعمودان المشتقان في الجدول محسوبان من قراءاتك ومتوسط حرارة الغرفة الذي كتبته. ميل خطك m بوحدة لكل دقيقة، وثابت التبريد k يساوي سالب m مقسومًا على 60 بوحدة لكل ثانية. الدرجة 100: انحراف k عن الحقيقية 70 بلا قفزات، والجدول والبروتوكول 15، والرسم والاستخراج 15. الانحراف داخل 1.5٪ يأخذ علامات الانحراف كاملة.",
        watch:"أخطاء شائعة: البدء قبل تشغيل المروحة أو والوعاء على السخان أو الغطاء مرفوع، ويرفض البنش البدء باسمه. بصيلة فوق سطح الماء أو تلامس القاع. قراءة من غير تقليب، فتبقى الطبقة العليا أبرد وينحني الرسم. رفع الغطاء أو إطفاء المروحة أو نقل الوعاء أثناء التشغيل ينهي التشغيل بعد تأكيدك. تخطي قراءة الغرفة الثانية يكلفك علاماتها ويجعل متوسطك لا يمثل منتصف التشغيل."
      },
      en:{
        aim:"To determine the cooling constant k of a liquid and vessel system cooling in a gentle fan draught, from the cooling curve. Bench time runs at 6x, one reading every 3 bench minutes until the typed excess falls to 20 C or below after at least 9 rows, capped at 11 rows.",
        idea:"The rate of heat loss is proportional to the temperature excess itself, so the excess decays exponentially, and the natural logarithm of the excess turns the bend into a straight line of slope minus k. The constant k belongs to the whole system, liquid, vessel, volume, insulation and fan draught together, not to the liquid alone. The same thermometer measures the room water and the liquid, so its zero cancels in the excess. The column lag during steady cooling is proportional to the excess itself, so it shifts the line without changing its slope.",
        steps:[
          "Read room temperature from the thermometer standing in the room water beaker: open the reading position, estimate the column top between the half-degree divisions to a tenth, and type it in the table drawer.",
          "Drag a vessel onto the insulating mat: bare copper, copper after wrapping the felt jacket round it, or glass. In the exam the vessel is coded, already placed, and its insulation cannot be inspected.",
          "Drag the jug over the vessel and tilt it to pour to the etched 120 mL line, between 112 and 128 mL. The volume you actually poured enters your system constant.",
          "Drag the lid on until it seats, drag the thermometer into the vessel, and set its bulb in the middle third of the water by dragging the clamp vertically.",
          "Drag the vessel onto the hotplate, turn the power knob by circular drag, and heat until the column nears 84 C, then zero the power and return the vessel to the mat. Fast heating leaves the liquid hotter than the column, so ease off near the target; above 90 C the lid rattles.",
          "Switch the fan on at detent II and press START on the stopwatch as the column falls through 80 C. Starting between 78.5 and 81.5 C is accepted; closer to 80 is better.",
          "At every 3 bench minute mark: stir three full strokes before the mark, read the column in the reading position, press LAP at the mark so the scale image freezes, then type the temperature and lap time as you read them. The next lap is locked until the row is typed, and a missed mark is recorded as missed and never backfilled.",
          "The run ends at the first mark after at least 9 rows where your typed excess falls to 20 C or below, capped at 11 rows. Move the thermometer to the room water, wait 90 bench seconds for the column to settle, read room temperature again, and type the mean of the two readings yourself.",
          "Review the table, then open the graph: balance your green line on the points by dragging its handles vertically, type two well separated points on your own line, then the slope in per minute, then k in per second. The least squares line appears only after you submit, for comparison."
        ],
        extract:"From your own numbers: every row is a temperature you typed from the scale and a lap time you typed from the stopwatch face, and the derived table columns are calculated from your readings and your typed room mean. Your line slope m is in per minute, and the cooling constant k equals minus m divided by 60, in per second. The grade is out of 100: deviation of k from the true value 70 with no cliffs, table and protocol 15, graph and extraction 15. Deviation within 1.5 percent earns full deviation marks.",
        watch:"Common mistakes: starting before the fan is on, with the vessel on the hotplate, or with the lid off; the bench refuses the start by name. Bulb above the surface or touching the bottom. Reading without stirring, so the upper layer stays cooler and bends the graph. Lifting the lid, switching the fan off, or moving the vessel during the run ends the run after your confirmation. Skipping the second room reading costs its marks and leaves your mean unrepresentative of the run midpoint."
      }
    }
  },
  3:{
    n:3,kind:"bench",
    formula:"Q = P\\,t = m\\,c\\,\\Delta T",
    model:{power:24},
    init(session){
      session.bench={mat:"aluminium",tSec:120,heated:false,heating:false,T1:0,runT2:null,T1held:null,tUsed:0,dispT:0,xMat:null,powerOn:false,massByMat:{},tblOpen:false,sel:"K"};
      newCal2Sample(session);
    },
    instructions:{
      ar:{
        aim:"قياس الحرارة النوعية c لمعدن من المعادن الأربعة في قائمة العينات (ألومنيوم ونحاس وحديد ونحاس أصفر) بتسخين عينته كهربائيًا: سخان قدرته الثابتة المعلنة P تساوي 24 W يعمل زمنًا t تختاره أنت فيسلّم طاقة Q تساوي P في t، وكتلة العينة m تقرؤها على الميزان القرصي المرسوم وارتفاع حرارتها ΔT على الترمومتر المرسوم قبل التسخين وبعده. تسخّن العينة نفسها بأزمنة مختلفة وترسم ΔT مقابل Q فيخرج خط مستقيم يمر بنقطة الأصل ميله ١ على (m في c)، فتستخرج c من مقلوب حاصل ضرب الكتلة في الميل وتقارنها بالمقبولة لمعدنك، وإكمال معدن واحد يكفي.",
        idea:"الفكرة أن الطاقة الكهربائية المسلمة محسوبة بالضبط من القدرة والزمن، وأنها كلها (في النموذج المثالي للمنصة) تذهب إلى العينة فترفع حرارتها بمقدار يتناسب مع الطاقة تناسبًا طرديًا: ضعف الطاقة يعني ضعف الارتفاع للعينة نفسها. ولهذا يمر خط ΔT ضد Q بالأصل حتمًا، وميله وحده يحمل c مقلوبة ومقسومة على الكتلة. والمعادن تختلف اختلافًا واضحًا: لنفس الكتلة ونفس الطاقة يرتفع الألومنيوم ببطء لكبر حرارته النوعية ويرتفع النحاس أسرع لصغرها كثيرًا، لكن عينات هذه المنصة كتلها مختلفة، فالارتفاع الذي تراه على عمود الترمومتر يحكمه حاصل ضرب الكتلة في الحرارة النوعية معًا، ولهذا تقرأ كتلة عينتك على الميزان وتدخلها في الاستخراج. وقياس عدة طاقات ورسم خط واحد يقسم خطأ قراءة الدرجة الواحدة على مدى الطاقات كلها، وهو أدق بكثير من حساب c من تشغيل واحد.",
        steps:[
          "اختر عينة المعدن بلمس خليتها على صينية العينات المرسومة أعلى المشهد (ألومنيوم أو نحاس أو حديد أو نحاس أصفر): لكل معدن عينته ثابتة الكتلة التي تراها على الميزان، وصفوف كل معدن محفوظة في الجدول.",
          "شغّل مصدر الطاقة بلمس مفتاحه المتأرجح المرسوم على واجهة المصدر حتى تضيء لمبته ويصير «يعمل»: ما دام مطفأ فقرص الزمن ووسادة السخان لا يعملان والتسجيل متوقف.",
          "اقرأ كتلة العينة عند إبرة الميزان القرصي المرسوم (أصغر تدريج فيه ٥ جم): الإبرة واقفة على الكتلة الحقيقية للعينة، وهي التي ستُختم على صفوفك.",
          "اقرأ حرارة العينة الابتدائية من قمة عمود الترمومتر المرسوم، ودقّقها على الشريط المكبر بجانبه (تدريجه درجة واحدة).",
          "اختر زمن التسخين بسحب قرص الزمن المرسوم على المصدر دائريًا حول مركزه (من ٢٠ إلى ٢٠٠ ثانية بخطوات ٥ ثوانٍ، وقيمته واقفة على شاشة المصدر)، أو خطوة بخطوة بوسادتي الخطوة المرسومتين بجانب القرص، فكل لمسة خطوة واحدة تُطبق لحظة اللمس. الطاقة المسلمة هي Q تساوي 24 في الزمن.",
          "المس وسادة «تشغيل السخان» المرسومة على المصدر: تُحفظ الحرارة الابتدائية الواقفة على شاشة المصدر (T1)، ويصعد عمود الترمومتر حتى يستقر عند الحرارة النهائية، فاقرأها على المقياس المكبر.",
          "اضغط زر «تسجيل الصف»: يُختم الصف بالكتلة الواقفة على الميزان والزمن الواقف على القرص والحرارتين الواقفتين نفسيهما (لا خانات كتابة في هذه المنصة)، ويُحسب Q وΔT منهما. وانتبه: لا يُسجَّل صف بارتفاع أقل من ١٥ درجة، فاختر أزمنة طويلة بما يكفي.",
          "كرر على المعدن نفسه حتى تجمع ٥ تشغيلات على الأقل بطاقات مختلفة (أزمنة مختلفة)، وافتح جدولك بزر الجدول داخل مساحة العمل للمراجعة والحذف، ثم انزل إلى الرسم والاستخراج: خط ΔT ضد Q المار بالأصل، وخطوة ميله بأرقامك، وc المستخرجة من ١ على (الكتلة في الميل)، ومقارنتها بالمقبولة ثم زر الإنهاء. وبلوحة المفاتيح: ركّز على مساحة العمل، فالأسهم الرأسية تنقّل الاختيار بين صينية العينات ومفتاح الطاقة وقرص الزمن ووسادة السخان، والأسهم الأفقية تحرّك المختار خطوة (٥ ثوانٍ للقرص، والعينة التالية أو السابقة للصينية)، وEnter يشغّل المفتاح أو السخان."
        ],
        extract:"من أرقامك أنت: كل صف يختم كتلة عينتك من الميزان المرسوم وزمنك من قرص الزمن وحرارتيك من الترمومتر المرسوم، وتحسب المنصة Q تساوي P في t وΔT من قراءتيك. والخط الذي يفرضه القانون يمر بالأصل لأن طاقة صفرًا تعني ارتفاعًا صفرًا، فيلائم الاستخراج خط الأصل هذا لصفوف معدنك: الميل يساوي مجموع حواصل ضرب Q في ΔT مقسومًا على مجموع مربعات Q، والحرارة النوعية المستخرجة هي c تساوي ١ مقسومة على (الكتلة في الميل)، وتُقارن بالقيمة المقبولة لمعدنك وتحسب نسبة خطئك ودرجتك منها. والبوابات معلنة وصادقة: لا صف بارتفاع أقل من ١٥ درجة (عند الارتفاعات الصغيرة يجعل تقريب الدرجة الواحدة وحدها النتيجة غير موثوقة)، ولا استخراج قبل ٥ تشغيلات بطاقات مختلفة لمعدن واحد.",
        watch:"أخطاء شائعة: محاولة التسخين أو التسجيل ومصدر الطاقة مطفأ، فالمفتاح المتأرجح على واجهة المصدر هو بوابة كل شيء. واختيار أزمنة قصيرة فيأتي الارتفاع أقل من ١٥ درجة ويُرفض الصف: الألومنيوم خاصة يحتاج أزمنة طويلة لكبر حرارته النوعية وكتل عيناته الصغيرة نسبيًا. وتكرار الزمن نفسه في تشغيلات عدة، فالطاقات المتكررة لا تضيف نقاطًا جديدة للخط وبوابة الاستخراج تعدّ الطاقات المختلفة فقط. والظن أن تبديل المعدن يمسح صفوفك: كل معدن يحتفظ بصفوفه وكتلة عينته. وقراءة الكتلة من بطاقة الصينية: الكتلة تُقرأ من إبرة الميزان وحدها. ونسيان أن الحرارة الابتدائية تتجدد في كل تشغيل، فاقرأها قبل كل تسخين لا مرة واحدة."
      },
      en:{
        aim:"To measure the specific heat c of one of the four metals in the sample popover (aluminium, copper, iron and brass) by heating its sample electrically: a heater of fixed stated power P equal to 24 W runs for a time t that you choose and delivers energy Q equal to P times t, the sample mass m is read on the drawn dial balance and its temperature rise ΔT on the drawn thermometer before and after heating. You heat the same sample at different times and plot ΔT against Q, obtaining a straight line through the origin whose slope is 1 over (m times c), extract c from the reciprocal of the mass times the slope and compare it with the accepted value for your metal, and completing one metal is enough.",
        idea:"The idea is that the electrical energy delivered is known exactly from the power and the time, and that all of it (in the bench's ideal model) goes into the sample, raising its temperature by an amount directly proportional to the energy: double the energy means double the rise for the same sample. That is why the line of ΔT against Q passes through the origin necessarily, and its slope alone carries c inverted and divided by the mass. The metals differ markedly: for the same mass and the same energy, aluminium rises slowly because its specific heat is large and copper rises faster because its specific heat is much smaller, but the samples of this bench have different masses, so the rise you see on the thermometer column is governed by the product of mass and specific heat together, which is why you read your sample mass on the balance and enter it in the extraction. Measuring several energies and drawing one line divides the error of a one degree reading over the whole span of energies, far more accurate than computing c from a single run.",
        steps:[
          "Choose a metal sample by tapping its cell on the sample tray drawn at the top of the scene (aluminium, copper, iron or brass): each metal has its own sample of fixed mass, which you see on the balance, and every metal's rows are kept in the table.",
          "Switch the power supply on by tapping its drawn rocker switch on the front of the supply until its lamp lights and it reads ON: while it is off, the time knob and the heater pad do not work and recording is paused.",
          "Read the sample mass at the needle of the drawn dial balance (its least count is 5 g): the needle stands at the true mass of the sample, and that is what will be stamped on your rows.",
          "Read the initial temperature of the sample from the top of the drawn thermometer column, and check it on the magnified strip beside it (its graduations are one degree).",
          "Choose the heating time by dragging the drawn time knob on the supply round its centre (from 20 to 200 seconds in 5 second steps, with its value standing on the supply screen), or step by step with the two step pads drawn beside the knob, each tap being one step applied at the moment of the tap. The energy delivered is Q equal to 24 times the time.",
          "Tap the drawn Run heater pad on the supply: the standing initial temperature is held on the supply screen (T1), and the thermometer column climbs until it settles at the final temperature, which you read on the magnified scale.",
          "Press Record row: the row is stamped with the mass standing on the balance, the time standing on the knob, and the two standing temperatures themselves (there are no typing boxes on this bench), and Q and ΔT are computed from them. Note: no row is recorded with a rise below 15 degrees, so choose long enough times.",
          "Repeat on the same metal until you have at least 5 runs at different energies (different times), open your table with the table button inside the workspace to review and delete, then go down to the graph and extraction: the line of ΔT against Q through the origin, its slope step in your own numbers, the extracted c from 1 over (mass times slope), its comparison with the accepted value, then the finish button. On the keyboard: focus the workspace, the vertical arrows move the selection between the sample tray, the power rocker, the time knob and the heater pad, the horizontal arrows move the selected control by one step (5 seconds at the knob, the next or previous sample at the tray), and Enter activates the rocker or the heater."
        ],
        extract:"From your own numbers: every row stamps your sample mass from the drawn balance, your time from the time knob, and your two temperatures from the drawn thermometer, and the bench computes Q equal to P times t and ΔT from your two readings. The line the law imposes passes through the origin, because zero energy means a zero rise, so the extraction fits that origin line to your metal's rows: the slope equals the sum of the products of Q and ΔT divided by the sum of the squares of Q, and the extracted specific heat is c equal to 1 divided by (mass times slope), compared with the accepted value for your metal, with your percentage error and your score computed from it. The gates are stated and honest: no row with a rise below 15 degrees (at small rises the one degree rounding alone makes the result unreliable), and no extraction before 5 runs at different energies for one metal.",
        watch:"Common mistakes: trying to heat or record with the power supply off, for the rocker switch on the front of the supply gates everything. Choosing short times so the rise comes out below 15 degrees and the row is refused: aluminium in particular needs long times, for its specific heat is large and its sample masses relatively small. Repeating the same time in several runs, for repeated energies add no new points to the line and the extraction gate counts different energies only. Thinking that changing the metal wipes your rows: every metal keeps its rows and its sample mass. Reading the mass from the tray label: the mass is read from the balance needle alone. And forgetting that the initial temperature is renewed at every run, so read it before every heating, not once."
      }
    }
  }
});
/* LAB_BENCH_BUILDERS[2] is registered by labs/exp2.v1.js on load (Lab System V2). */
/* LAB_BENCH_BUILDERS[3] is registered by labs/exp3.v1.js on load (Lab System V2). */
