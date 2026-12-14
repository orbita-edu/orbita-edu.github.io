
"use strict";
/* ---------- Batch 41 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 80: THE SEARCH COIL: MEASURING MAGNETIC FLUX
     DENSITY. A small search coil of known turns and area sits on
     the axis of a long solenoid and is connected to a ballistic
     galvanometer. The learner sets the solenoid current himself
     and reads it on the ammeter by hand, then flips the search
     coil through 180 degrees or withdraws it suddenly from the
     field with a real drag of his own hand, reads the throw of
     the ballistic galvanometer by hand, and computes the flux
     density from the calibration constant (the charge that
     passes is the change of flux linkage over the total
     resistance). He repeats at several currents, plots his
     measured flux density against the solenoid current from his
     own table, extracts the slope of the line, and compares it
     with the theoretical solenoid value mu0 times n, with the
     extraction steps shown. The interactive touch is real and
     the honesty gates are stated in both languages: a very slow
     withdrawal lets the induced current leak away during the
     motion, so the measured throw falls short of its true value
     and the gate excludes the run and names the cause and the
     remedy (one quick decisive movement); and tilting the
     search coil off the axis of the field scales the effective
     flux by the cosine of the angle, so the gate warns and
     excludes the tilted run. The generator is constrained at
     build time so that the readings of a perfect learner at the
     true resolution of the ammeter and the galvanometer always
     extract within the standing 3.5 percent rule, audited
     adversarially over the whole generation space. Distinct
     from experiment 13 (the field around a wire by compass
     deflection) and from experiment 15 (electromagnetic
     induction by galvanometer kicks): here the ballistic
     galvanometer is calibrated in charge, and the measured
     quantity is the flux density itself inside a solenoid,
     extracted as the slope of a line.
     REBUILT to the Exp 11 pattern (2026-12-05): the bench is
     drawn as real apparatus on the dark lab table in one
     persistent 720x540 SVG scene — a DC supply whose current
     knob walks the same five half-ampere detents (a tap on
     either half steps one detent at pointerdown, a circular
     drag walks them), a digital ammeter in series displaying
     the set current, the solenoid with the search coil on its
     sliding rod, a brass tilt knob under the coil stepping
     0/30/45 degrees, a movement lever plate, and the analog
     ballistic galvanometer. The Record button captures the
     two displayed values exactly (the ammeter display and
     the throw at which the needle stands, at its half
     division resolution): nothing is typed and there is no
     HTML slider. The ammeter keeps ONE range on purpose, in
     the Exp 12 sense: its detent-exact reading is part of
     this bench's audited calibration (the generation audit
     in LAB_SCO assumes the ammeter is read exactly on its
     detent), so a range switch would change the calibration,
     not the presentation. Generator, gates, leak model and
     accepted values are unchanged from the shipped bench. */
  80:{
    n:80,kind:"bench",
    formula:"B = \\mu_0 n I \\qquad Q = \\dfrac{\\Delta\\lambda}{R} = k\\,\\theta \\qquad \\Delta\\lambda = 2 N A B \\ \\text{(flip)}, \\quad N A B \\ \\text{(withdrawal)}",
    init(session){
      const B={
        n:scoGenN(),Iset:1.5,mode:"flip",tilt:0,dragP:0,galv:0,thrown:null,
        runs:[],tab:"t"
      };
      session.bench=B;
    },
    instructions:{
      ar:{
        aim:"قياس كثافة الفيض المغناطيسي داخل ملف لولبي طويل بملف بحث صغير معلوم عدد اللفات والمساحة موصّل بجلفانومتر باليستي: تضبط تيار الملف اللولبي بنفسك وتقرؤه على الأميتر بيدك، ثم تقلب ملف البحث 180 درجة أو تسحبه فجأة إلى خارج المجال بحركة يدك أنت، وتقرأ انحراف الجلفانومتر الباليستي بيدك، وتحسب الشحنة المارة من ثابت المعايرة المعلن ومنها التغير في الفيض المرتبط فكثافة الفيض عند ذلك التيار، وتكرر عند عدة تيارات، وترسم كثافة الفيض ضد التيار من قراءاتك أنت وتستخرج ميل الخط وتقارنه بالقيمة النظرية μ₀n للملف اللولبي.",
        idea:"الفكرة أن ملف البحث وهو داخل المجال يرتبط به فيض مغناطيسي مقداره N في A في B حيث N عدد لفاته وA مساحة اللفة الواحدة وB كثافة الفيض على محوره. فإذا قُلب الملف 180 درجة انعكس الفيض فتغير الفيض المرتبط بمقدار 2NAB، وإذا سُحب فجأة إلى خارج المجال سقط الفيض إلى الصفر فتغير بمقدار NAB. وهذا التغير المفاجئ في الفيض يدفع في الدائرة شحنة كهربائية كلية Q تساوي التغير في الفيض المرتبط على المقاومة الكلية للدائرة R، مهما كان شكل التيار المستحث لحظة بلحظة، لأن تكامل القوة الدافعة المستحثة على الزمن هو التغير في الفيض نفسه. والجلفانومتر الباليستي مصمم لهذا القياس بالذات: فترة ذبذبته طويلة فلا يلحق مؤشره أن يتحرك أثناء مرور النبضة القصيرة، بل يأخذ دفعة زاوية تتناسب قفزته القصوى مع الشحنة الكلية المارة، فيقرأ الشحنة لا التيار، وثابت معايرته المعلن k يعطي الشحنة مقابل كل تدريج انحراف. وبمعرفة Q تحسب التغير في الفيض المرتبط QR، ومنه B بقسمته على 2NA عند القلب أو على NA عند السحب. ولأن مجال الملف اللولبي الطويل المنتظم على محوره يساوي μ₀nI حيث n عدد اللفات لكل متر، فإن رسم B المقاسة ضد I يعطي خطًا مستقيمًا مارًا بالأصل ميله μ₀n نفسه، فتتحقق من قانون الملف اللولبي كله من ميل خطك أنت.",
        steps:[
          "اضبط تيار الملف اللولبي ببكرة التيار على واجهة مصدر القدرة داخل المشهد: المس نصفها الأيمن أو الأيسر لخطوة واحدة، أو اسحبها دائريًا لتمشي بين درجاتها الخمس، فهي تقف على درجات نصف أمبير من 1.0 إلى 3.0 A، ويعرض الأميتر الرقمي على التوالي التيار نفسه على شاشته فهو التيار الفعلي لقياسك. والأميتر الرقمي على التوالي أحادي المدى فلا يحتاج إلى ضبط مدى قبل القياس.",
          "اختر حركة القياس من لوحة ذراع الحركة داخل المشهد بالضغط عليها لتبديل الذراع بين «قلب الملف 180°» و«سحب الملف إلى الخارج»: القلب يعكس الفيض فيتغير الفيض المرتبط بمقدار 2NAB فيعطي قفزة أكبر، والسحب يصفّر الفيض فيتغير بمقدار NAB.",
          "تأكد أن مقبض الميل النحاسي أسفل ملف البحث على «الميل 0°» بالضغط عليه للتنقل بين درجاته: محور ملف البحث يجب أن يقع على محور المجال تمامًا، فأي ميل يقلل الفيض الفعال بجيب تمام الزاوية ويُستبعد القياس بسببه.",
          "نفّذ الحركة بيدك: امسك ملف البحث نفسه داخل المشهد واسحبه في حركة واحدة سريعة حاسمة، إلى اليمين حتى ينقلب 180° إن كانت حركتك قلبًا أو إلى اليسار حتى يخرج من الملف اللولبي تمامًا إن كانت سحبًا، وأكملها قبل أن تترك يدك. الحركة البطيئة المترددة تُسرّب الشحنة المستحثة أثناءها فيصغر انحراف الجلفانومتر عن قيمته الحقيقية ويُستبعد القياس، وحد الحركة الحاسمة المعلن 0.8 ثانية.",
          "اقرأ قفزة مؤشر الجلفانومتر الباليستي على تدريجه (من صفر إلى 50 تدريجًا، يُقرأ إلى ربع تدريج) كما وقفت بيدك، واقرأ التيار على شاشة الأميتر الرقمي.",
          "اضغط زر «تسجيل القياس وحساب كثافة الفيض»: يلتقط الزر القيمتين كما هما معروضتان، قفزة الجلفانومتر كما تقف إبرته والتيار كما تعرضه شاشة الأميتر، وتحسب المنصة شحنتك من ثابت المعايرة في قفزتك، ومنها كثافة الفيض عند تيارك، ويُسجَّل القياس محسوبًا أو مستبعدًا مع سبب استبعاده.",
          "كرر الضبط والحركة والتسجيل حتى تحصل على 4 قياسات محسوبة على الأقل عند أربعة تيارات مختلفة، وبدّل بين القلب والسحب كما تشاء فلكل حركة معاملها المعلن في الحساب.",
          "افتح تبويب «الرسم والاستخراج» واقرأ خطوات الاستخراج بأرقامك: لكل قياس شحنتك من قفزتك، ثم تغير الفيض المرتبط، ثم كثافة الفيض، ثم ميل خط B ضد I من أقل المربعات ومقارنته بالقيمة النظرية μ₀n التي تُكشف هناك، ثم اضغط زر «إنهاء التجربة وحفظ النتيجة»."
        ],
        extract:"من أرقامك أنت: لكل قياس محسوب تضرب المنصة قفزة الجلفانومتر التي قرأتها والتقطها الزر كما وقفت إبرته في ثابت المعايرة المعلن فتخرج الشحنة المارة، وتضرب الشحنة في المقاومة الكلية فتخرج التغير في الفيض المرتبط، وتقسمه على 2NA إن كانت حركتك قلبًا أو على NA إن كانت سحبًا فتخرج كثافة الفيض المقاسة عند تيارك الذي قرأته على شاشة الأميتر. ثم تجمع قياساتك المحسوبة في خط أقل مربعات مار بالأصل على رسم B ضد I، وميل هذا الخط هو نتيجتك، ويُقارن بالقيمة النظرية μ₀n حيث n عدد لفات ملفك اللولبي لكل متر ويُكشف في خطوات الاستخراج فقط، ونسبة الخطأ بين ميلك وبينه هي أساس تقييمك. والبوابات معلنة وصادقة: لا يُحسب قياس كانت حركته أبطأ من حد الحركة الحاسمة المعلن 0.8 ثانية لأن التيار المستحث يتسرب أثناء الحركة البطيئة فتقل القفزة المقاسة عن قيمتها الحقيقية بمقدار لا يمكن تصحيحه، والمطلوب حركة واحدة سريعة حاسمة؛ ولا يُحسب قياس كان ملف البحث فيه مائلًا عن محور المجال لأن الفيض الفعال ينقص بجيب تمام زاوية الميل (13.4 بالمئة عند 30 درجة و29.3 بالمئة عند 45 درجة)، والمطلوب إعادة الميل إلى صفر ومحاذاة المحورين؛ ولا استخراج قبل 4 قياسات محسوبة عند أربعة تيارات مختلفة.",
        watch:"أخطاء شائعة: سحب الملف ببطء أو على دفعات مترددة، فيتسرب التيار المستحث أثناء الحركة ويقرأ الجلفانومتر قفزة أصغر من الحقيقية فيُستبعد القياس، والمطلوب حركة واحدة سريعة حاسمة بيدك من أول السحب إلى آخره. وإمالة ملف البحث عن محور المجال ولو قليلًا، فالفيض الذي يخترق الملف هو مركبة المجال على محوره فقط فينقص بجيب تمام الزاوية ويهبط كل قياس مائل هبوطًا منهجيًا. وقراءة قفزة الجلفانومتر بعد أن يبدأ المؤشر في الرجوع بدل قفزته القصوى الأولى، فالباليستي يُقرأ عند أقصى انحراف بلغه لا عند موضعه بعد الاستقرار. ونسيان معامل القلب: تغير الفيض عند القلب ضعف تغيره عند السحب، فمن يحسب قياس قلب بمعامل السحب يضاعف كثافة الفيض خطأً. والظن أن شاشة المصدر هي قراءة القياس: التيار الذي يُسجَّل هو ما يعرضه الأميتر على التوالي لحظة الحركة، وهو هنا مساوٍ للتيار المضبوط بالبكرة لأن الدائرة سليمة، لكن عينك عند التسجيل يجب أن تكون على الأميتر لا على المصدر. والظن أن قفزة الجلفانومتر تقيس التيار المستحث، والحقيقة أنها تقيس الشحنة الكلية المارة لأن النبضة أقصر بكثير من فترة ذبذبة المؤشر. وحذف قياسات من الجدول حتى تسقط بوابات الاستخراج بعد اكتمالها."
      },
      en:{
        aim:"To measure the magnetic flux density inside a long solenoid with a small search coil of known turns and area connected to a ballistic galvanometer: you set the current of the solenoid yourself and read it on the ammeter by hand, then you flip the search coil through 180 degrees or withdraw it suddenly out of the field with a movement of your own hand, you read the throw of the ballistic galvanometer by hand, you compute the charge that passed from the stated calibration constant and from it the change of flux linkage and so the flux density at that current, you repeat at several currents, you plot the flux density against the current from your own readings, extract the slope of the line, and compare it with the theoretical solenoid value mu0 times n.",
        idea:"The idea is that the search coil, while inside the field, is linked by a magnetic flux of amount N times A times B, where N is its number of turns, A the area of one turn, and B the flux density on its axis. If the coil is flipped through 180 degrees the flux reverses, so the flux linkage changes by 2NAB, and if it is withdrawn suddenly out of the field the flux falls to zero, so the linkage changes by NAB. This sudden change of flux drives through the circuit a total electric charge Q equal to the change of flux linkage over the total resistance of the circuit R, whatever the shape of the induced current moment by moment, because the time integral of the induced EMF is the change of flux itself. The ballistic galvanometer is designed for exactly this measurement: its period of oscillation is long, so its needle cannot move appreciably while the short pulse passes, but receives an angular impulse whose maximum throw is proportional to the total charge that passed, so it reads charge, not current, and its stated calibration constant k gives the charge for every division of throw. Knowing Q you compute the change of flux linkage QR, and from it B by dividing by 2NA for a flip or by NA for a withdrawal. And because the uniform field of a long solenoid on its axis equals mu0 n I, where n is the number of turns per metre, plotting the measured B against I gives a straight line through the origin whose slope is mu0 n itself, so you verify the whole solenoid law from the slope of your own line.",
        steps:[
          "Set the current of the solenoid with the current knob on the front of the power supply inside the scene: tap its right or left half for one step, or drag it in a circle to walk its five detents, for it stands on half ampere detents from 1.0 to 3.0 A, and the digital ammeter in series shows the same current on its display, which is the actual current of your run. The digital ammeter in series is single-range, so it needs no range setting.",
          "Choose the measurement movement from the movement lever plate inside the scene by tapping it to switch the lever between flip the coil 180 degrees and withdraw the coil out of the field: flipping reverses the flux, so the flux linkage changes by 2NAB and gives a larger throw, and withdrawing zeroes the flux, so the linkage changes by NAB.",
          "Make sure the brass tilt knob under the search coil is on tilt 0 degrees, tapping it to step through its detents: the axis of the search coil must lie exactly on the axis of the field, for any tilt reduces the effective flux by the cosine of the angle and the run is excluded because of it.",
          "Perform the movement by your hand: take hold of the search coil itself in the scene and drag it in one quick decisive movement, to the right until it flips through 180 degrees if your movement is a flip or to the left until it leaves the solenoid completely if it is a withdrawal, and complete it before you release your hand. A slow hesitant movement leaks the induced charge during it, so the throw of the galvanometer falls short of its true value and the run is excluded, and the stated decisive movement limit is 0.8 seconds.",
          "Read the throw of the needle of the ballistic galvanometer on its scale (from zero to 50 divisions, read to a quarter division) exactly where it stood, by hand, and read the current on the display of the digital ammeter.",
          "Press the record the run and compute the flux density button: the button captures the two values exactly as displayed, the throw of the galvanometer as its needle stands and the current as the ammeter display shows it, and the bench computes your charge from the calibration constant times your throw, and from it the flux density at your current, and the run is recorded counted or excluded with the cause of its exclusion.",
          "Repeat setting, moving and recording until you have at least 4 counted runs at four different currents, and alternate between flipping and withdrawing as you wish, for each movement has its stated factor in the computation.",
          "Open the graph and extraction tab and read the extraction steps with your numbers: for every run your charge from your throw, then the change of flux linkage, then the flux density, then the slope of the line of B against I by least squares and its comparison with the theoretical mu0 n, which is revealed there, then press the finish the experiment and save my result button."
        ],
        extract:"From your own numbers: for every counted run the bench multiplies the throw of the galvanometer that you read, captured by the button exactly as its needle stood, by the stated calibration constant, giving the charge that passed, multiplies the charge by the total resistance, giving the change of flux linkage, and divides it by 2NA if your movement was a flip or by NA if it was a withdrawal, giving the measured flux density at your current, which you read on the ammeter display. It then gathers your counted runs into a least squares line through the origin on the plot of B against I, and the slope of this line is your result, compared with the theoretical mu0 n, where n is the number of turns of your solenoid per metre and is revealed in the extraction steps only, and the percentage error between your slope and it is the basis of your assessment. The gates are stated and honest: a run whose movement was slower than the stated decisive movement limit of 0.8 seconds does not count, because the induced current leaks away during a slow movement and the measured throw falls short of its true value by an amount that cannot be corrected, and what is required is one quick decisive movement; a run in which the search coil was tilted off the axis of the field does not count, because the effective flux falls by the cosine of the tilt angle (13.4 percent at 30 degrees and 29.3 percent at 45 degrees), and what is required is to return the tilt to zero and align the two axes; and there is no extraction before 4 counted runs at four different currents.",
        watch:"Common mistakes: withdrawing the coil slowly or in hesitant stages, so the induced current leaks during the movement and the galvanometer reads a throw smaller than the true one and the run is excluded, and what is required is one quick decisive movement of your hand from the start of the drag to its end. Tilting the search coil off the axis of the field even slightly, for the flux that threads the coil is only the component of the field along its axis, so it falls by the cosine of the angle and every tilted run drops by a systematic drop. Reading the throw of the galvanometer after the needle has begun to return instead of at its first maximum throw, for a ballistic instrument is read at the greatest deflection it reached, not at its position after settling. Forgetting the flip factor: the change of flux on flipping is twice its change on withdrawing, so whoever computes a flip run with the withdrawal factor doubles the flux density in error. Thinking the supply display is the measurement reading: the current that is recorded is what the series ammeter shows at the instant of the movement, equal here to the current set with the knob because the circuit is sound, but at recording your eye belongs on the ammeter, not on the supply. Thinking the throw of the galvanometer measures the induced current, when in truth it measures the total charge that passed, because the pulse is far shorter than the period of oscillation of the needle. And deleting runs from the table until the extraction gates fall after they were complete."
      }
    }
  }
});

/* The batch 41 builder is registered after its definition below. */
Object.assign(EN_T,{"80":"The Search Coil: Measuring Magnetic Flux Density"});
Object.assign(EN_G,{"80":"You measure the magnetic flux density inside a long solenoid with a small search coil of known turns and area connected to a ballistic galvanometer: you set the current of the solenoid yourself and read it on the ammeter by hand, then you flip the search coil through 180 degrees or withdraw it suddenly out of the field with a movement of your own hand, and read the throw of the ballistic galvanometer by hand, and compute the charge that passed from the stated calibration constant and from it the change of flux linkage and so the flux density at that current, repeating at several currents, plotting the measured flux density against the solenoid current from your own table, and extracting the slope of the line and comparing it with the theoretical solenoid value B equals mu0 times n times I. A very slow withdrawal lets the induced current leak away during the movement, so the measured throw falls short of its true value and the gate excludes the run and names the cause and the remedy, and tilting the search coil off the axis of the field reduces the effective flux by the cosine of the angle, so the gate warns."});
