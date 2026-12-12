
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
    formula:"\\ln\\,(T - T_a) = \\ln\\,(T_0 - T_a) - k\\,t",
    model:{timeScale:8},
    init(session){
      session.bench={vessel:"bare",Tamb:ri(20,26),T0:ri(78,90),immersed:false,running:false,tExp:0,
        rowsBy:{bare:[],insulated:[],double:[]},tExpBy:{bare:0,insulated:0,double:0},tblOpen:false,sel:"W"};
      session.rows=session.bench.rowsBy.bare;
    },
    instructions:{
      ar:{
        aim:"قياس ثابت التبريد k لوعاء من الأوعية الثلاثة في قائمة العينات (معدني مكشوف، معزول، مزدوج الجدران) بقانون نيوتن للتبريد: سائل ساخن حرارته الابتدائية T0 وحرارة الوسط Ta معلنتان، تُغمر الترمومتر المرسوم فيه وتسجّل حرارته مع زمن ساعة الإيقاف المرسومة (زمن التجربة بمقياس ×٨) في لحظات متباعدة. ترسم ln(T ناقص Ta) مقابل الزمن فيخرج خط مستقيم ميله سالب k، فتستخرج k من ميل خطك وتقارنها بالمقبولة لوعائك، وإكمال وعاء واحد يكفي.",
        idea:"الفكرة أن معدل فقد الحرارة يتناسب مع فرق الحرارة نفسه، فالفرق يتناقص أسيًا: سريعًا في البداية ثم أبطأ فأبطأ كلما اقترب السائل من حرارة الوسط، ولا يصل إليها تمامًا أبدًا. واللوغاريتم الطبيعي يحوّل هذا الانحناء الأسي إلى خط مستقيم ميله ثابت هو سالب k، فيصير قياس ثابت فيزيائي خفي مسألة قياس ميل خط ترسمه نقاطك أنت. والعزل يبطئ التبريد لأن k أصغر: الوعاء المكشوف أسرع الأوعية تبريدًا ومزدوج الجدران أبطؤها، وسترى ذلك بعينك في سرعة نزول عمود الترمومتر نفسه من وعاء لآخر. وزمن المنصة مضغوط بمقياس معلن: كل ثانية حقيقية تساوي ٨ ثوانٍ من زمن التجربة، وساعة الإيقاف المرسومة تعرض زمن التجربة نفسه الذي يحكم نموذج التبريد، فقراءتك وزمنك من ساعة واحدة.",
        steps:[
          "اختر عينة الوعاء بلمس خليتها على رف العينات المرسوم أسفل المشهد (معدني مكشوف أو معزول أو مزدوج الجدران): الخلية المختارة تحمل إطارًا أخضر، وكل وعاء يحتفظ بصفوفه وساعته كما تركتهما، فأكمل وعاءً واحدًا على الأقل حتى الاستخراج.",
          "أنزل الترمومتر في السائل بلمس الترمومتر نفسه (يبدأ في حامله بجانب الوعاء ويقرأ حرارة الوسط): ما دام خارج السائل يعرض عموده حرارة الوسط على مقياسه، والتسجيل مرفوض، ولمسه مرة أخرى يرفعه إلى حامله.",
          "شغّل ساعة الإيقاف المرسومة بلمس زر «بدء التشغيل» على وحدة الساعة في المشهد: يبدأ زمن التجربة في المرور ويبدأ التبريد معه من الساعة نفسها، وزر «إيقاف مؤقت» يعلّق الاثنين معًا إن أردت أن تقرأ على مهل، وزر «تصفير» يعيد زمن هذا الوعاء إلى الصفر وصفوفه باقية.",
          "اقرأ حرارة السائل من قمة العمود الأحمر على مقياس الترمومتر المرسوم (تدريجه درجة واحدة)، ودقّق قراءتك على الشريط المكبر بجانبه: نافذته تعرض ست درجات فوق وتحت القيمة الواقفة بخط أحمر عندها بالضبط، فاقرأ أقرب تدريج صحيح.",
          "اضغط زر «تسجيل الصف»: يُختم الصف بزمن الساعة الواقف وقراءتك الواقفة نفسيهما كما هما لحظة الضغط (لا خانات كتابة في هذه المنصة)، ويُحسب ln(T ناقص Ta) من قراءتك أنت.",
          "كرر في لحظات متباعدة حتى تجمع ٦ صفوف على الأقل موزعة على مدى حرارة واسع: صف أول مبكر خلال ٤ درجات من T0، واستمر حتى ينخفض فرق الحرارة كثيرًا من غير أن يقترب أي صف من حرارة الوسط بأقل من ١٢ درجة.",
          "افتح جدول قراءاتك بزر الجدول داخل مساحة العمل لمراجعة صفوف وعائك الحالي وحذف أي صف، ثم انزل إلى الرسم والاستخراج أسفل مساحة العمل: منحنى تبريدك أولًا ثم رسم اللوغاريتم مع خط أفضل مطابقة، واقرأ خطوة الميل بأرقامك (تغيّر اللوغاريتم على مداك الزمني مقسومًا عليه)، وقارن k المستخرجة بالمقبولة لوعائك ثم اضغط زر الإنهاء. وبلوحة المفاتيح: ركّز على مساحة العمل، فالأسهم الرأسية تنقّل الاختيار بين رف الأوعية وساعة الإيقاف والترمومتر (المختار يحمل إطارًا أخضر متقطعًا)، وEnter يشغّل المختار، والأسهم الأفقية على الرف تبدّل الوعاء."
        ],
        extract:"من أرقامك أنت: كل صف يختم زمن التجربة t من ساعة الإيقاف المرسومة وقراءتك T من الترمومتر المرسوم، والمنصة تحسب ln(T ناقص Ta) من قراءتك، ثم تلائم خطًا مستقيمًا بالمربعات الصغرى لنقاط اللوغاريتم مقابل الزمن: الميل يساوي تغيّر اللوغاريتم Δln على مدى قراءاتك مقسومًا على مداها الزمني Δt، وثابت التبريد الذي قسته هو k يساوي سالب الميل، ويُقارن بالقيمة المقبولة لوعائك (تُكشف في الاستخراج) وتحسب نسبة خطئك ودرجتك منه. والبوابات معلنة وصادقة: لا استخراج قبل ٦ صفوف وصف أول خلال ٤ درجات من البداية ومدى ٤٠ درجة ولا صف أقرب إلى الوسط من ١٢ درجة، لأن ميلًا من مدى قصير أو من ذيل المنحنى وحده يبقى رهينة تقريب الدرجة الواحدة في قراءات قليلة.",
        watch:"أخطاء شائعة: محاولة التسجيل والترمومتر في حامله خارج السائل، فهو يقرأ حرارة الهواء لا السائل ويُرفض الصف. وتسجيل الصف الأول متأخرًا بعد أن برد السائل كثيرًا، فيسقط شرط القرب من البداية ويحتاج تشغيل جديد. والاستمرار في التسجيل حتى يقترب السائل من حرارة الوسط بأقل من ١٢ درجة، فتدريج الدرجة الواحدة يصير جزءًا كبيرًا من الفرق المتبقي ويفسد اللوغاريتم. والظن أن تبديل الوعاء يمسح عملك: كل وعاء عينة مستقلة بصفوفها وساعتها المحفوظة. وقراءة الترمومتر من الشريط المكبر وحده من غير النظر إلى العمود: الشريط يدقّق قراءة العمود ولا يستبدله. ونسيان أن إيقاف الساعة يوقف التبريد معها، فالقراءة على مهل لا تكلفك شيئًا."
      },
      en:{
        aim:"To measure the cooling constant k of one of the three vessels in the sample popover (bare metal, insulated, double-walled) by Newton's law of cooling: a hot liquid of stated initial temperature T0 in surroundings of stated ambient temperature Ta, with the drawn thermometer immersed in it, recording its temperature with the drawn stopwatch time (experiment time at the x8 scale) at well separated moments. You plot ln(T minus Ta) against time, obtaining a straight line whose slope is minus k, extract k from the slope of your own line and compare it with the accepted value for your vessel, and completing one vessel is enough.",
        idea:"The idea is that the rate of heat loss is proportional to the temperature excess itself, so the excess decays exponentially: fast at first, then slower and slower as the liquid nears the ambient temperature, which it never quite reaches. The natural logarithm turns this exponential bend into a straight line whose constant slope is minus k, so measuring a hidden physical constant becomes measuring the slope of a line drawn by your own points. Insulation slows the cooling because its k is smaller: the bare vessel cools fastest and the double-walled one slowest, and you will see that with your own eye in the speed of the thermometer column itself from one vessel to another. The bench time is compressed by a stated scale: one real second equals 8 experiment seconds, and the drawn stopwatch displays the same experiment time that governs the cooling model, so your reading and your time come from one clock.",
        steps:[
          "Choose a vessel sample by tapping its cell on the sample shelf drawn below the scene (bare metal, insulated or double-walled): the chosen cell carries a teal frame, and every vessel keeps its rows and its clock exactly as you left them, so complete at least one vessel through to its extraction.",
          "Lower the thermometer into the liquid by tapping the thermometer itself (it starts in its stand beside the vessel, reading the ambient temperature): while it is out of the liquid its column shows the ambient temperature on its scale, recording is refused, and tapping it again lifts it back into its stand.",
          "Start the drawn stopwatch by tapping the Start button on the watch unit in the scene: experiment time starts passing and the cooling starts with it from the same clock, the Pause button holds both together if you want to read at leisure, and the Reset button returns this vessel's time to zero with its rows kept.",
          "Read the liquid temperature from the top of the red column on the drawn thermometer scale (its graduations are one degree), and check your reading on the magnified strip beside it: its window shows six degrees above and below the standing value with a red line exactly at it, so read the nearest whole graduation.",
          "Press Record row: the row is stamped with the standing watch time and your standing reading themselves, exactly as they are at the moment of the press (there are no typing boxes on this bench), and ln(T minus Ta) is computed from your own reading.",
          "Repeat at well separated moments until you have at least 6 rows spread over a wide temperature range: a first row early, within 4 degrees of T0, and continue until the temperature excess has fallen a long way, without any row coming closer than 12 degrees to the ambient temperature.",
          "Open your readings table with the table button inside the workspace to review the rows of your current vessel and delete any row, then go down to the graph and extraction below the workspace: your cooling curve first, then the logarithm graph with its best fit line, and read the slope step in your own numbers (the change of the logarithm across your span divided by that span), compare your extracted k with the accepted value for your vessel, then press the finish button. On the keyboard: focus the workspace, the vertical arrows move the selection between the vessel shelf, the stopwatch and the thermometer (the selected control carries a dashed teal frame), Enter activates the selected control, and the horizontal arrows on the shelf change the vessel."
        ],
        extract:"From your own numbers: every row stamps the experiment time t from the drawn stopwatch and your reading T from the drawn thermometer, the bench computes ln(T minus Ta) from your reading, then fits a straight line by least squares to your logarithm points against time: the slope equals the change of the logarithm, Δln, across your readings divided by their time span Δt, and the cooling constant you measured is k, equal to minus the slope, compared with the accepted value for your vessel (revealed in the extraction), with your percentage error and your score computed from it. The gates are stated and honest: no extraction before 6 rows, a first row within 4 degrees of the start, a range of 40 degrees, and no row closer than 12 degrees to ambient, because a slope from a short span or from the tail of the curve alone stays a hostage to the one degree rounding of a few readings.",
        watch:"Common mistakes: trying to record with the thermometer in its stand out of the liquid, for it reads the air temperature, not the liquid, and the row is refused. Recording the first row late, after the liquid has cooled a long way, so the near-the-start condition fails and a new run is needed. Going on recording until the liquid comes closer than 12 degrees to the ambient temperature, where the one degree graduation becomes a large part of the remaining excess and corrupts the logarithm. Thinking that changing the vessel wipes your work: every vessel is an independent sample with its rows and clock kept. Reading the thermometer from the magnified strip alone without looking at the column: the strip checks the column's reading, it does not replace it. And forgetting that pausing the watch pauses the cooling with it, so reading at leisure costs you nothing."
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
