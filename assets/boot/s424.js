
"use strict";
/* =====================================================================
   Experiment 92: MICHELSON INTERFEROMETER, first bench of the
   optics expansion 92-100, born to the current standard: the
   immersive room over a realistic optical table (laser with
   power supply, beam splitter cube, fixed mirror with tilt
   screws, moving mirror on a micrometer stage, compensator
   plate, screen, and a circular fringe field view with a fixed
   crosshair), the glass side menu for the sample and bench
   switches, no in-scene panels, and the table and graph as
   glass drawers. The bench code lives in labs/exp92.v1.js and
   is fetched on demand by the loader above; this descriptor
   and the theory entry below stay in the index like every
   other bench.
   Physics: division of amplitude. The cube sends half the
   beam to each mirror; moving the moving mirror by d changes
   the round-trip path difference by 2d, so N fringes pass at
   the crosshair when 2d = N lambda. The learner centres the
   pattern with the tilt screws, drags the micrometer thimble
   (or the moving mirror) by hand, tallies the fringes
   crossing the crosshair, reads the travel by eye on the
   magnified micrometer strip, and records rows of count N
   against travel d; the extraction plots d against N from
   the counted rows, fits the line through the origin, and
   the wavelength is twice the slope, against the stated
   plate value. Three laser samples (green plate 532 nm,
   helium-neon plate 632.8 nm, red diode plate 650 nm), each
   keeping its own preserved rows, mirror position, tally and
   centring; the true wavelength of each is hidden within
   0.3 percent of its plate and is never engraved on the
   laser, and completing any one laser satisfies the goal.
   Gates, each named on the row or the refusal: no fringes
   with the power off (recording refused), pattern off the
   crosshair, direction reversed while counting, tally not
   advanced, below the stated minimum, and a count that does
   not match the fringes that passed. Direct manipulation
   only: no sliders and no typed readings anywhere. The
   generator and the instrument granularity are constrained
   at build time so that a perfect learner always extracts
   within the standing 3.5 percent rule, audited exhaustively
   over the whole design space (see LAB_MIC in the module:
   worst plate error 0.41 percent).
   ===================================================================== */
Object.assign(LAB_DEFS,{
  92:{
    n:92,kind:"bench",
    formula:"2d = N\\lambda \\qquad \\lambda = 2 \\cdot slope \\qquad slope = \\dfrac{\\sum N d}{\\sum N^{2}}",
    init(session){
      const offs=[[30,-22],[-34,18],[24,30]];
      const plates=[532,632.8,650];
      session.bench={
        ix:1,power:false,tblOpen:false,sel:"mic",
        samples:plates.map(function(p,i){return {ix0:i,plate:p,d:0,tally:0,tx:offs[i][0],ty:offs[i][1],peak:0,runs:[]};})
      };
    },
    instructions:{
      ar:{
        aim:"حرّك مرآة مقياس ميكلسون بالميكرومتر وعدّ الهدب المارة. من ميل الإزاحة ضد عدد الهدب تستخرج الطول الموجي لليزر وتقارنه بقيمة اللوحة.",
        idea:"الفكرة أن مكعب مقسّم الحزمة يقسّم شعاع الليزر بالسعة إلى شعاعين متساويين تقريبًا: أحدهما ينعكس عن المرآة الثابتة والآخر عن المرآة المتحركة، ثم يجتمعان على الشاشة فيتداخلان في هدب دائرية. إزاحة المرآة المتحركة بمقدار d تُطيل مسار ذراعها ذهابًا وعودة بمقدار 2d، فكلما تغيّر فرق المسار بطول موجي كامل مرّت هدبة كاملة عند الصليب الثابت. ولهذا يكون عدد الهدب المارة N مرتبطًا بالإزاحة بالعلاقة 2d تساوي N في λ، ورسم d ضد N يعطي خطًا مستقيمًا يمر بالأصل ميله نصف الطول الموجي، وضعف الميل هو الطول الموجي نفسه. هذه تجربة تقسيم سعة، بخلاف تقسيم جبهة الموجة في الشق المزدوج.",
        steps:[
          "اختر ليزرًا من قائمة العينات في الدوك: أخضر قيمة لوحته 532 nm، أو هيليوم نيون 632.8 nm، أو أحمر 650 nm. لكل ليزر قياساته وموضع مرآته وعدّاده وتوسيطه المحفوظة وحدها، والطول الموجي الحقيقي مخفي ولا يُنقش على الليزر، وقيمة اللوحة للمقارنة في النهاية فقط، وإكمال أي ليزر واحد يكفي هدف التجربة.",
          "شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد حتى تظهر الهدب الدائرية في منظر الهدب، فبلا طاقة لا هدب على الشاشة والتسجيل مرفوض ويُسمّى سببه.",
          "وسّط النمط أولًا: اسحب مسماري إمالة المرآة الثابتة بيدك، واحدًا في كل مرة، حتى يستقر قلب الهدب الدائرية على الصليب الثابت في منظر الهدب، فالعدّ والنمط خارج الصليب غير صادق وأي قياس تسجّله يُستبعد ويُسمّى سبب التوسيط.",
          "ابدأ من إزاحة صفر وعدّاد صفر، ثم اسحب ببطء حول جلبة الميكرومتر بيدك أو اسحب المرآة المتحركة نفسها في اتجاه واحد فقط: دورة جلبة كاملة تقدّم المرآة 10 µm في عشرين تدريجة، والهدب تتنفس عبر الصليب كلما تحركت المرآة، ولا تعكس اتجاه المرآة أثناء العدّ أبدًا.",
          "عدّ كل هدبة تعبر الصليب بعدّاد الهدب أولًا بأول، بزر +1 أو +10، واقرأ إزاحة المرآة بعينك على شريط الميكرومتر المكبّر أسفل المشهد لأقرب 0.5 µm: تدريجات الغلاف كل 10 µm وأرقامه كل 10، وتدريجات الجلبة كل 0.5 µm، والعلامة الخضراء المزرقة هي موضع قراءتك.",
          "سجّل بزر التسجيل عند أعداد مختارة متباعدة: يدخل القياس بعدّك الواقف وإزاحة مرآتك الواقفة نفسيهما. وقياس والنمط خارج الصليب، أو بعد عكس الاتجاه، أو بعدّاد لم يتقدّم، أو دون الحد الأدنى المعلن، أو بعدّ لا يطابق الهدب المارة، يُستبعد ويُسمّى سببه بجانبه في الجدول.",
          "كرر حتى خمسة قياسات محسوبة على الأقل بمدى إزاحة 40 µm على الأقل وبليزر واحد ثابت، وافتح الجدول بضغطة من شريط الأدوات لمراجعة كل قياس وحالته، واضغطة ثانية تقفله.",
          "افتح لوحة الرسم والاستخراج: النقاط من قياساتك المحسوبة مرسومة تلقائيًا، وخط القانون يمر بالأصل، وخطوات الاستخراج بأرقامك: مجموع حواصل ضرب N في d، ومجموع مربعات N، والميل، وطولك الموجي ضعفًا للميل مقابل قيمة اللوحة ونسبة خطئك، ثم اضغط زر الإنهاء هناك والليزر الذي تريد اعتماد نتيجته مركّب."
        ],
        extract:"من أرقامك أنت: تجمع المنصة قياساتك المحسوبة لليزر قيد القياس وترسم نقاط إزاحة المرآة d ضد عدد الهدب N، والخط الذي يفرضه القانون يمر بالأصل لأن إزاحة صفر تعني صفر هدب مرّت. ميل هذا الخط هو مجموع حواصل ضرب N في d مقسومًا على مجموع مربعات N، وهو نصف الطول الموجي لأن كل هدبة تمر تقابل إزاحة نصف طول موجي، فطولك الموجي ضعف الميل، وتقارنه المنصة بقيمة لوحة الليزر وتخرج نسبة خطئك ودرجتك.",
        watch:"أخطاء شائعة: نسيان عامل الذهاب والعودة، فتخرج بنصف الطول الموجي لأن العلاقة 2d تساوي N في λ لا d تساوي N في λ. وعدّ الانتقال من مضيئة إلى مظلمة هدبة كاملة، وهو نصف هدبة فقط، فالهدبة الكاملة من مضيئة إلى المضيئة التالية. وقراءة غلاف الميكرومتر خطأ بتدريجة واحدة، فتقفز الإزاحة 10 µm دفعة واحدة. وعكس اتجاه المرآة في منتصف العدّ لتصحيح تجاوز، فالهدب المتراجعة لا تُعدّ إلى الأمام والقياس يُستبعد. والعدّ قبل توسيط النمط على الصليب، فالهدب عند موضع العدّ غير موسّطة والعدّ غير صادق."
      },
      en:{
        aim:"Move the Michelson mirror with the micrometer and count the fringes that pass. From the slope of displacement against fringe count you extract the laser wavelength and compare it with the plate value.",
        idea:"The idea is that the beam splitter cube divides the laser beam by amplitude into two nearly equal beams: one reflects from the fixed mirror and the other from the moving mirror, and they recombine on the screen and interfere in circular fringes. Moving the mirror by d lengthens the round trip of its arm by 2d, so whenever the path difference changes by one whole wavelength, one whole fringe passes at the fixed crosshair. The count N of fringes passed is therefore tied to the travel by 2d equals N times lambda, and plotting d against N gives a straight line through the origin whose slope is half the wavelength, twice the slope being the wavelength itself. This is a division of amplitude experiment, unlike the division of wavefront in the double slit.",
        steps:[
          "Choose a laser from the dock sample popover: green of plate 532 nm, helium-neon of plate 632.8 nm, or red of plate 650 nm. Every laser keeps its own preserved rows, mirror position, tally and centring, the true wavelength is hidden and never engraved on the laser, the plate value is for the final comparison only, and completing any one laser is enough for the goal of the experiment.",
          "Switch the laser power on at the bench switches in the side menu or at the power supply rocker in the scene until the circular fringes stand in the fringe field view, for with no power there are no fringes on the screen and recording is refused with its cause named.",
          "Centre the pattern first: drag the two tilt screws of the fixed mirror by hand, one at a time, until the heart of the circular fringes rests on the fixed crosshair in the fringe field view, for counting with the pattern off the crosshair is not honest and any row you record is excluded with the centring cause named.",
          "Start from zero travel and a zero tally, then drag slowly around the micrometer thimble by hand, or drag the moving mirror itself, in one direction only: one full thimble turn advances the mirror 10 µm in twenty divisions, the fringes breathe across the crosshair as the mirror moves, and never reverse the mirror direction while counting.",
          "Tally every fringe crossing the crosshair as it passes, with the +1 or +10 tally buttons, and read the mirror travel with your eye on the magnified micrometer strip below the scene to the nearest 0.5 µm: the sleeve ticks stand every 10 µm with numbers every 10, the thimble divisions every 0.5 µm, and the teal mark is your reading position.",
          "Record with the record button at well separated counts you choose: the row enters with your standing tally and standing mirror travel themselves. A row recorded with the pattern off the crosshair, after reversing direction, with a tally not advanced, below the stated minimum, or with a count that does not match the fringes that passed, is excluded with its cause named beside it in the table.",
          "Repeat until at least five counted rows spanning at least 40 µm with one fixed laser, and open the table with one tap from the tools rail to review every row and its status, a second tap closing it.",
          "Open the graph and extraction panel: the points from your counted rows are drawn automatically, the line of the law passes through the origin, and the extraction steps carry your numbers: the sum of the products of N and d, the sum of the squares of N, the slope, and your wavelength as twice the slope against the plate value and your percentage error, then press the finish button there with the laser whose result you want adopted fitted."
        ],
        extract:"From your own numbers: the bench gathers your counted rows for the laser in use and plots the points of the mirror travel d against the fringe count N, and the line the law imposes passes through the origin because zero travel means zero fringes passed. The slope of this line is the sum of the products of N and d divided by the sum of the squares of N, and it is half the wavelength because every fringe that passes answers to half a wavelength of travel, so your wavelength is twice the slope, and the bench compares it with the plate value of the laser and brings out your percentage error and your score.",
        watch:"Common mistakes: forgetting the round trip factor, so you come out with half the wavelength because the relation is 2d equals N times lambda, not d equals N times lambda. Counting a bright to dark change as a whole fringe, when it is only half a fringe, the whole fringe running from one bright to the next bright. Misreading the micrometer sleeve by one division, so the travel jumps by 10 µm at a stroke. Reversing the mirror in the middle of a count to correct an overshoot, for retraced fringes cannot be counted forward and the row is excluded. And counting before the pattern is centred on the crosshair, for the fringes at the counting mark are then not centred and the count is not honest."
      }
    }
  }
});
Object.assign(EN_T,{"92":"Michelson Interferometer: Wavelength by Fringe Counting"});
Object.assign(EN_G,{"92":"Move the Michelson mirror with the micrometer and count the fringes that pass at the crosshair. From the slope of the mirror travel against the fringe count you extract the laser wavelength, twice the slope, and compare it with the plate value, completing any one of the three lasers: green of plate 532 nm, helium-neon of plate 632.8 nm, or red of plate 650 nm."});
