
"use strict";
/* ============================================================
   HEAT BATCH 1 (2026-12-11): Experiments 4 and 5 converted to
   the optics standard. The benches live in labs/exp4.v1.js and
   labs/exp5.v1.js (assets/labs copies served as fallback),
   drawn with ORB_HEAT_KIT in the immersive workspace room.
   Aim redesign, authorised: Exp 4 replaces three steam levels
   and four rows with six steam stations and at least five
   counted collections including both extremes, fitting the
   heat rate against the bar temperature difference through
   the origin; Exp 5 requires six counted rises spanning at
   least 45 K with a maximum of at least 65 K. True constants
   stay honest: k copper 401, aluminium 237, iron 80, steel
   50 W/(m K); alpha aluminium 23, copper 17, iron 12, brass
   19 x10^-6 /K; L0 = 1.000 m; cw = 4186 J/(kg K).
   ============================================================ */
Object.assign(LAB_DEFS,{
  4:{
    n:4,kind:"bench",
    formula:"Q = k\\,A\\,\\frac{T_1 - T_2}{L} = \\dot{m}\\,c_w\\,\\Delta T_w",
    model:{cw:4186},
    init(session){session.bench={mat:"copper"};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس معامل التوصيل الحراري k لقضيب معدني بجهاز سيرل: بخار يسخّن أحد الطرفين وماء جارٍ يبرّد الطرف الآخر، ومن معدل الحرارة الذي يحمله الماء وفرق الحرارة على القضيب يُستخرج k.",
        idea:"في الحالة المستقرة يحمل القضيب وماء التبريد معدل الحرارة نفسه Q: من جهة القضيب Q = kA(T1 − T2)/L، ومن جهة الماء Q = ṁ cw ΔTw حيث ṁ معدل تدفق الكتلة. تغيير ضغط البخار يغيّر فرق الحرارة على القضيب، فيرسم Q مقابل (T1 − T2) خطًا مستقيمًا من الأصل ميله kA/L.",
        steps:[
          "بدّل القضبان المعدنية من قائمة العينات في الدوك (نحاس، ألومنيوم، حديد، صلب)؛ صفوف كل معدن محفوظة في جدوله.",
          "افتح صمام البخار بلمس عجلته أو من القائمة الجانبية، وانتظر استقرار الترمومترين على القضيب.",
          "اختر محطة بخار من المحطات الست بسحب عجلة الصمام عموديًا أو من القائمة الجانبية؛ كل محطة تعطي فرق حرارة مختلفًا على القضيب.",
          "اقرأ T1 وT2 على ترمومتري القضيب، وحرارة الماء عند الدخول والخروج على ترمومتري سترة التبريد، من الشرائط المكبرة.",
          "افتح صنبور الجمع بلمس عجلته وشغّل ساعة الإيقاف في اللحظة نفسها، واجمع ٥٠ مل على الأقل ثم أغلق الصنبور وأوقف الساعة.",
          "سجّل الصف واكتب قراءاتك بنفسك على لوحة المفاتيح؛ زمن الجمع يُلتقط من ساعة الإيقاف، وزمن التجربة يمر بمقياس مضغوط ست مرات كما هو مكتوب على المنصة.",
          "كرر عند المحطات الست كلها حتى تجمع ستة صفوف محسوبة تشمل المحطتين الطرفيتين، ثم افتح درج الرسم والاستخراج."
        ],
        extract:"من صفوفك: كل صف يحسب Q من جهة الماء، ويرسم Q مقابل (T1 − T2). ميل خط أفضل مطابقة المار بالأصل يساوي kA/L، فيكون k = slope × L/A بخطوات تعويض معروضة، وتقارن النتيجة بالقيمة الحقيقية للمعدن.",
        watch:"أخطاء شائعة: التسجيل والبخار مغلق أو أثناء الجمع أو والساعة تعمل، وكلها مرفوضة بسبب مسمّى. جمع أقل من ٥٠ مل يجعل خطأ الحجم كبيرًا. تكرار المحطة نفسها لا يضيف نقطة جديدة للرسم."
      },
      en:{
        aim:"To measure the thermal conductivity k of a metal bar with Searle's apparatus: steam heats one end and running water cools the other, and k follows from the heat rate the water carries and the temperature difference along the bar.",
        idea:"In the steady state the bar and the cooling water carry the same heat rate Q: on the bar side Q = kA(T1 − T2)/L, and on the water side Q = ṁ cw ΔTw with ṁ the mass flow rate. Changing the steam pressure changes the temperature difference along the bar, so Q plotted against (T1 − T2) is a straight line through the origin whose slope is kA/L.",
        steps:[
          "Switch metal bars from the dock sample popover (copper, aluminium, iron, steel); each metal keeps its own table of rows.",
          "Open the steam valve by tapping its wheel or from the side menu, and let the two bar thermometers settle.",
          "Choose one of the six steam stations by dragging the valve wheel vertically or from the side menu; each station gives a different temperature difference along the bar.",
          "Read T1 and T2 on the bar thermometers and the water inlet and outlet temperatures on the cooling jacket thermometers, from the magnified strips.",
          "Open the collecting tap by tapping its wheel and start the stopwatch at the same moment; collect at least 50 mL, then close the tap and stop the watch.",
          "Record the row and type your readings yourself on the keypad; the collection time is captured from the stopwatch, and experiment time runs at the stated six-times scale.",
          "Repeat at all six stations until you have six counted rows including both extreme stations, then open the graph and extraction drawer."
        ],
        extract:"From your rows: each row computes Q from the water side, and Q is plotted against (T1 − T2). The slope of the best-fit line through the origin equals kA/L, so k = slope × L/A with the substitution shown step by step, and the result is compared with the metal's true value.",
        watch:"Common mistakes: recording with the steam off, while collecting, or with the watch running; each is refused with a named cause. Collecting under 50 mL makes the volume error large. Repeating the same station adds no new point to the graph."
      }
    }
  },
  5:{
    n:5,kind:"bench",
    formula:"\\Delta L = \\alpha\\,L_0\\,\\Delta T",
    model:{L0:1.000},
    init(session){session.bench={mat:"aluminium"};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس معامل التمدد الطولي α لقضيب معدني طوله الأصلي L0 = 1.000 m من استطالته عند التسخين بالبخار، بمقياس قرصي دقته 0.01 mm.",
        idea:"الاستطالة ΔL = α L0 ΔT، وα من مرتبة 10^-5 لكل درجة، فقضيب طوله متر يسخن عشرات الدرجات يستطيل أجزاء من الملليمتر. رسم ΔL مقابل ارتفاع الحرارة ΔT عند ارتفاعات كثيرة متباعدة يعطي خطًا مستقيمًا ميله αL0، فتتوزع أخطاء القراءة على النقاط كلها بدل أن تحكمها قراءة واحدة.",
        steps:[
          "بدّل القضبان المعدنية من قائمة العينات في الدوك (ألومنيوم، نحاس، حديد، نحاس أصفر)؛ صفوف كل معدن محفوظة في جدوله.",
          "افتح صمام البخار بلمس عجلته أو من القائمة الجانبية.",
          "اختر ارتفاع الحرارة المستهدف بتدوير قرص المنظّم أو وسادتي النقص والزيادة أو من محطات القائمة الجانبية، من 15 إلى 85 K بخطوات 5 K.",
          "المس وسادة التسخين: يصعد عمود الترمومتر وتتحرك إبرة المقياس القرصي معًا حتى الاستقرار.",
          "اقرأ الحرارة النهائية من الشريط المكبر للترمومتر، والاستطالة ΔL من المقياس القرصي: الملليمترات من القرص الصغير وأجزاؤها من الإبرة الكبيرة.",
          "سجّل الصف، ثم برّد القضيب بوسادة التبريد قبل الارتفاع التالي.",
          "اجمع ستة ارتفاعات محسوبة مختلفة على الأقل، مداها 45 K على الأقل وأكبرها 65 K على الأقل، ثم افتح درج الرسم والاستخراج."
        ],
        extract:"من صفوفك: يرسم ΔL مقابل ΔT وخط أفضل مطابقة حر الاعتراض ميله αL0، فيكون α = slope / L0 بخطوات تعويض معروضة، وتقارن النتيجة بالقيمة الحقيقية للمعدن.",
        watch:"أخطاء شائعة: التسخين أو التسجيل وصمام البخار مغلق، وتكرار الارتفاع نفسه، وحصر الارتفاعات في مدى ضيق يجعل الميل غير محدد. اقرأ المقياس القرصي عند مستوى العين."
      },
      en:{
        aim:"To measure the linear expansion coefficient α of a metal rod of original length L0 = 1.000 m from its lengthening when heated by steam, with a dial gauge reading to 0.01 mm.",
        idea:"The expansion is ΔL = α L0 ΔT, and α is of order 10^-5 per degree, so a one-metre rod heated by tens of degrees lengthens by fractions of a millimetre. Plotting ΔL against the temperature rise ΔT at many well-spread rises gives a straight line whose slope is αL0, so reading errors are shared across all the points instead of ruling a single reading.",
        steps:[
          "Switch metal rods from the dock sample popover (aluminium, copper, iron, brass); each metal keeps its own table of rows.",
          "Open the steam valve by tapping its wheel or from the side menu.",
          "Choose the target temperature rise by turning the regulator knob, its minus and plus pads, or the side-menu stations, from 15 to 85 K in 5 K steps.",
          "Tap the heat pad: the thermometer column climbs and the dial gauge needle moves with it until both settle.",
          "Read the final temperature from the thermometer's magnified strip and the expansion ΔL from the dial gauge: whole millimetres from the small dial, fractions from the large needle.",
          "Record the row, then cool the rod with the cool pad before the next rise.",
          "Collect at least six different counted rises spanning at least 45 K with a maximum of at least 65 K, then open the graph and extraction drawer."
        ],
        extract:"From your rows: ΔL is plotted against ΔT and the free-intercept best-fit line has slope αL0, so α = slope / L0 with the substitution shown step by step, and the result is compared with the metal's true value.",
        watch:"Common mistakes: heating or recording with the steam valve closed, repeating the same rise, and crowding the rises into a narrow span that leaves the slope undetermined. Read the dial gauge at eye level."
      }
    }
  }
});
/* LAB_BENCH_BUILDERS[4] is registered by labs/exp4.v1.js on load (Heat Batch 1). */
/* LAB_BENCH_BUILDERS[5] is registered by labs/exp5.v1.js on load (Heat Batch 1). */
