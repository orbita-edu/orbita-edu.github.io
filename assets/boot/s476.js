
"use strict";
/* =====================================================================
   Experiment 94: MICHELSON INTERFEROMETER, REFRACTIVE INDEX
   OF A GLASS PLATE, second bench of the optics expansion
   92-100, born to the current standard: the immersive room
   over the Exp 92 Michelson table (laser with power supply,
   beam splitter cube, fixed mirror with tilt screws,
   compensator plate, screen, and a circular fringe field
   view with a fixed crosshair), the glass plate standing
   in the right arm on its vernier rotation stage, the
   glass side menu for the sample and bench switches, no
   in-scene panels, and the table and graph as glass
   drawers. The bench code lives in labs/exp94.v1.js and
   is fetched on demand by the loader above; this descriptor
   and the theory entry below stay in the index like every
   other bench.
   Physics: division of amplitude. The cube sends half the
   beam to each mirror; the plate in one arm is crossed
   twice, and turning it by theta from normal incidence
   lengthens the round-trip optical path through it by
   2t[sqrt(n^2 - sin^2 theta) - cos theta - (n - 1)], so
   the fringes shift at the crosshair. In the working
   range to 12 degrees the shift follows N = (t/lambda)
   (1 - 1/n) theta squared, theta in radians. The learner
   centres the pattern with the tilt screws, does the zero
   check at normal incidence, drags the rotation stage by
   hand, tallies the fringes shifting at the crosshair,
   reads the plate angle by eye on the magnified vernier
   strip, and records rows of shift N against angle theta;
   the extraction plots N against theta squared from the
   counted rows, fits the line through the origin, and the
   refractive index is 1/(1 - slope lambda/t) against the
   hidden true value. Three plate samples, each paired
   with its laser (green 532 nm, helium-neon 632.8 nm, red
   650 nm, the laser wearing its sample colour), plate
   thickness stated 1.00 mm, each keeping its own preserved
   rows, plate angle, tally, centring and zero check; the
   true refractive index of each glass is hidden and
   completing any one plate satisfies the goal.
   Gates, each named on the row or the refusal: no fringes
   with the power off (recording refused), pattern off the
   crosshair, zero check not done, angle beyond the 12
   degree working-form limit, direction reversed while
   counting, angle below the stated minimum, tally or
   angle not advanced, and a count that does not match the
   fringes that shifted. Direct manipulation only: no
   sliders and no typed readings anywhere. The generator
   and the instrument granularity are constrained at build
   time so that a perfect learner always extracts within
   the standing 3.5 percent rule, audited exhaustively
   over the whole design space (see LAB_GLS in the module:
   worst error 1.8 percent).
   ===================================================================== */
Object.assign(LAB_DEFS,{
  94:{
    n:94,kind:"bench",
    formula:"N = \\dfrac{t}{\\lambda}\\left(1 - \\dfrac{1}{n}\\right)\\theta^{2} \\qquad slope = \\dfrac{\\sum \\theta^{2} N}{\\sum \\theta^{4}} \\qquad n = \\dfrac{1}{1 - slope\\,\\lambda/t}",
    init(session){
      const offs=[[30,-22],[-34,18],[24,30]];
      const plates=[532,632.8,650];
      const th0s=[2.0,3.0,2.5];
      session.bench={
        ix:1,power:false,tblOpen:false,sel:"stage",
        samples:plates.map(function(p,i){return {ix0:i,plate:p,th:th0s[i],tally:0,tx:offs[i][0],ty:offs[i][1],peak:th0s[i],zeroSet:false,runs:[]};})
      };
    },
    instructions:{
      ar:{
        aim:"أدر اللوح الزجاجي في أحد ذراعي مقياس ميكلسون وعدّ إزاحة الهدب عند كل زاوية. من الميل ضد مربع الزاوية تستخرج معامل انكسار الزجاج.",
        idea:"الفكرة أن مكعب مقسّم الحزمة يقسّم شعاع الليزر بالسعة إلى شعاعين: أحدهما ينعكس عن المرآة الثابتة والآخر يقطع اللوح الزجاجي في ذراعه ذهابًا وعودة ثم ينعكس عن مرآة الذراع، ويجتمع الشعاعان على الشاشة فيتداخلان في هدب دائرية. واللوح وهو عمودي على الشعاع يضيف إلى مسار ذراعه مقدارًا ثابتًا، فإذا أدرته بزاوية θ عن التعامد طال المسار البصري داخله وانزاحت الهدب عند الصليب الثابت. وفي مدى العمل حتى 12° تتبع الإزاحة صيغة العمل N تساوي (t على λ) في (1 ناقص 1 على n) في θ² بزاوية θ بالراديان، حيث t سمك اللوح المعلن وλ الطول الموجي المعلن وn معامل الانكسار المخفي. ورسم N ضد θ² يعطي خطًا مستقيمًا يمر بالأصل ميله (t على λ) في (1 ناقص 1 على n)، فمن الميل وحده يخرج معامل الانكسار. هذه تجربة تقسيم سعة، بخلاف تقسيم جبهة الموجة في الشق المزدوج.",
        works:"مكعب مقسّم الحزمة يقسّم شعاع الليزر بالسعة إلى شعاعين يجتمعان على الشاشة في هدب دائرية، واللوح الزجاجي في أحد الذراعين يُقطع ذهابًا وعودة. تدوير اللوح عن التعامد يطيل مساره البصري فتنزاح الهدب عند الصليب، والإزاحة تتناسب مع مربع الزاوية في مدى العمل حتى 12°، وميل خط الإزاحة ضد مربع الزاوية يحمل معامل انكسار الزجاج في صورة (1 ناقص 1 على n).",
        moves:"كل شيء بيدك: طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو مفتاح وحدة التغذية في المشهد، ومسامير إمالة المرآة الثابتة تُسحب لتوسيط النمط على الصليب، وطاولة الدوران تُسحب حولها لتدوير اللوح ببطء في اتجاه واحد، والهدب المنزاحة تُعدّ بعدّاد الهدب، وزاوية اللوح تُقرأ بعينك على شريط الورنية المكبّر، وتبديل الألواح من قائمة العينات في الدوك فقط. لا منزلقات ولا إدخال مكتوب لأي كمية فيزيائية.",
        steps:[
          "اختر لوحًا زجاجيًا من قائمة العينات في الدوك: لوح أ مع ليزر أخضر 532 nm، أو لوح ب مع هيليوم نيون 632.8 nm، أو لوح ج مع ليزر أحمر 650 nm، وسمك كل لوح معلن 1.00 mm. لكل لوح قياساته وزاوية لوحه وعدّاده وتوسيطه وفحص صفره المحفوظة وحدها، ومعامل انكسار الزجاج مخفي حتى الاستخراج، وإكمال أي لوح واحد يكفي هدف التجربة.",
          "شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد حتى تظهر الهدب الدائرية في منظر الهدب، فبلا طاقة لا هدب على الشاشة والتسجيل مرفوض ويُسمّى سببه.",
          "وسّط النمط أولًا: اسحب مسماري إمالة المرآة الثابتة بيدك، واحدًا في كل مرة، حتى يستقر قلب الهدب الدائرية على الصليب الثابت في منظر الهدب، فالعدّ والنمط خارج الصليب غير صادق وأي قياس تسجّله يُستبعد ويُسمّى سبب التوسيط.",
          "اعمل فحص الصفر: اسحب حول طاولة الدوران بيدك حتى تقرأ الورنية المكبّرة 0.0° واللوح عمودي على الشعاع، ثم صفّر العدّاد هناك، فإزاحة الهدب في القانون تُعدّ من وضع التعامد، وقياس قبل فحص الصفر يُستبعد ويُسمّى سببه.",
          "أدر اللوح ببطء بسحب طاولة الدوران بيدك في اتجاه واحد فقط: الهدب تنزاح عبر الصليب كلما مال اللوح، ونحو أربع وعشرين هدبة تنزاح حتى 12°. لا تعكس اتجاه طاولة الدوران أثناء العدّ أبدًا، ولا تتجاوز 12° فهي حد صيغة العمل.",
          "عدّ كل هدبة تعبر الصليب بعدّاد الهدب أولًا بأول، بزر +1 أو +5، واقرأ زاوية اللوح بعينك على شريط الورنية المكبّر أسفل المشهد لأقرب 0.1°: تدريجات الدرجات مرقّمة، وصف الأعشار تحتها، والعلامة الخضراء المزرقة هي موضع قراءتك.",
          "سجّل بزر التسجيل عند زوايا مختارة متباعدة بين 6° و12°: يدخل القياس بعدّك الواقف وزاوية لوحك الواقفة نفسيهما. وقياس والنمط خارج الصليب، أو قبل فحص الصفر، أو بعد 12°، أو بعد عكس الاتجاه، أو دون 4°، أو بعدّاد لم يتقدّم، أو بعدّ لا يطابق الهدب المنزاحة، يُستبعد ويُسمّى سببه بجانبه في الجدول.",
          "كرر حتى ستة قياسات محسوبة على الأقل عند زوايا مختلفة متباعدة درجة على الأقل بمدى زاوية 5° على الأقل وأكبر زاوية 11° على الأقل وبلوح واحد ثابت، وافتح الجدول بضغطة من شريط الأدوات لمراجعة كل قياس وحالته، واضغطة ثانية تقفله.",
          "افتح لوحة الرسم والاستخراج: النقاط من قياساتك المحسوبة مرسومة تلقائيًا، وخط صيغة العمل يمر بالأصل، وخطوات الاستخراج بأرقامك: مجموع حواصل ضرب θ² في N، ومجموع θ⁴، والميل، والتعويض بالمعلن t وλ حتى (1 ناقص 1 على n)، ثم معامل انكسارك مقابل القيمة الحقيقية ونسبة خطئك، واضغط زر الإنهاء هناك واللوح الذي تريد اعتماد نتيجته مركّب."
        ],
        extract:"من أرقامك أنت: تجمع المنصة قياساتك المحسوبة للوح قيد القياس وترسم نقاط إزاحة الهدب N ضد مربع زاوية اللوح θ² بالراديان، والخط الذي تفرضه صيغة العمل يمر بالأصل لأن إزاحة صفر عند التعامد. ميل هذا الخط هو مجموع حواصل ضرب θ² في N مقسومًا على مجموع θ⁴، وهو (t على λ) في (1 ناقص 1 على n)، فتعوّض المنصة بسمك اللوح المعلن والطول الموجي المعلن بوحدة واحدة فيخرج (1 ناقص 1 على n)، ومنه معامل انكسارك 1 على (1 ناقص ذلك)، وتقارنه بالقيمة الحقيقية للزجاج وتخرج نسبة خطئك ودرجتك.",
        watch:"أخطاء شائعة: استعمال الزاوية بالدرجات في صيغة العمل بدل الراديان، فينهار الميل بمعامل مربع التحويل كله. ونسيان أن اللوح يُقطع ذهابًا وعودة، فتخرج بمعامل انكسار بعيد لأن الإزاحة لقطعين لا لقطع واحد. والبدء في العدّ قبل فحص الصفر واللوح مائل، فتختلط إزاحة البداية بإزاحة الزاوية والقياس يُستبعد. وتجاوز 12° حيث تنحني العلاقة الحقيقية عن خط مربع الزاوية. وعكس اتجاه طاولة الدوران في منتصف العدّ لتصحيح تجاوز، فالهدب المتراجعة لا تُعدّ إلى الأمام. والعدّ قبل توسيط النمط على الصليب، فالهدب عند موضع العدّ غير موسّطة والعدّ غير صادق."
      },
      en:{
        aim:"Rotate the glass plate in one arm of the Michelson interferometer and count the fringe shift at each angle. From the slope against angle squared you extract the refractive index of the glass.",
        idea:"The idea is that the beam splitter cube divides the laser beam by amplitude into two beams: one reflects from the fixed mirror and the other crosses the glass plate in its arm out and back and reflects from the arm mirror, and the two beams recombine on the screen and interfere in circular fringes. With the plate normal to the beam it adds a fixed amount to the path of its arm, and when you turn it by an angle theta from normal incidence the optical path inside it lengthens and the fringes shift at the fixed crosshair. In the working range to 12 degrees the shift follows the working form N equals (t over lambda) times (1 minus 1 over n) times theta squared, with theta in radians, t the stated plate thickness, lambda the stated wavelength and n the hidden refractive index. Plotting N against theta squared gives a straight line through the origin whose slope is (t over lambda) times (1 minus 1 over n), so from the slope alone the refractive index comes out. This is a division of amplitude experiment, unlike the division of wavefront in the double slit.",
        works:"The beam splitter cube divides the laser beam by amplitude into two beams that recombine on the screen in circular fringes, and the glass plate in one arm is crossed out and back. Turning the plate from normal incidence lengthens its optical path so the fringes shift at the crosshair, the shift is proportional to the square of the angle in the working range to 12 degrees, and the slope of the shift against the square of the angle carries the refractive index of the glass as (1 minus 1 over n).",
        moves:"Everything is by hand: the laser power at the bench switches in the side menu or the power supply rocker in the scene, the tilt screws of the fixed mirror dragged to centre the pattern on the crosshair, the rotation stage dragged around to turn the plate slowly in one direction, the shifting fringes tallied with the fringe tally, the plate angle read with your eye on the magnified vernier strip, and plates switched from the dock sample popover only. No sliders and no typed input for any physical quantity.",
        steps:[
          "Choose a glass plate from the dock sample popover: plate A with a green laser of 532 nm, plate B with helium-neon of 632.8 nm, or plate C with a red laser of 650 nm, every plate of stated thickness 1.00 mm. Every plate keeps its own preserved rows, plate angle, tally, centring and zero check, the refractive index of the glass is hidden until the extraction, and completing any one plate is enough for the goal of the experiment.",
          "Switch the laser power on at the bench switches in the side menu or at the power supply rocker in the scene until the circular fringes stand in the fringe field view, for with no power there are no fringes on the screen and recording is refused with its cause named.",
          "Centre the pattern first: drag the two tilt screws of the fixed mirror by hand, one at a time, until the heart of the circular fringes rests on the fixed crosshair in the fringe field view, for counting with the pattern off the crosshair is not honest and any row you record is excluded with the centring cause named.",
          "Do the zero check: drag around the rotation stage by hand until the magnified vernier reads 0.0 degrees with the plate normal to the beam, then reset the tally there, for the fringe shift in the law is counted from the normal position, and a row recorded before the zero check is excluded with its cause named.",
          "Turn the plate slowly by dragging the rotation stage by hand in one direction only: the fringes shift across the crosshair as the plate tilts, and some twenty-four fringes shift by 12 degrees. Never reverse the rotation stage direction while counting, and do not pass 12 degrees, the limit of the working form.",
          "Tally every fringe crossing the crosshair as it passes, with the +1 or +5 tally buttons, and read the plate angle with your eye on the magnified vernier strip below the scene to the nearest 0.1 degree: the degree ticks are numbered, the row of tenths stands beneath them, and the teal mark is your reading position.",
          "Record with the record button at well separated angles you choose between 6 and 12 degrees: the row enters with your standing tally and standing plate angle themselves. A row recorded with the pattern off the crosshair, before the zero check, beyond 12 degrees, after reversing direction, below 6 degrees, with a tally not advanced, or with a count that does not match the fringes that shifted, is excluded with its cause named beside it in the table.",
          "Repeat until at least six counted rows at distinct angles at least 1 degree apart, spanning at least 5 degrees and reaching at least 11 degrees with one fixed plate, and open the table with one tap from the tools rail to review every row and its status, a second tap closing it.",
          "Open the graph and extraction panel: the points from your counted rows are drawn automatically, the line of the working form passes through the origin, and the extraction steps carry your numbers: the sum of the products of theta squared and N, the sum of theta to the fourth, the slope, the substitution of the stated t and lambda up to (1 minus 1 over n), then your refractive index against the true value and your percentage error, and press the finish button there with the plate whose result you want adopted fitted."
        ],
        extract:"From your own numbers: the bench gathers your counted rows for the plate in use and plots the points of the fringe shift N against the square of the plate angle, theta squared in radians, and the line the working form imposes passes through the origin because the shift vanishes at normal incidence. The slope of this line is the sum of the products of theta squared and N divided by the sum of theta to the fourth, and it is (t over lambda) times (1 minus 1 over n), so the bench substitutes the stated plate thickness and stated wavelength in one unit and brings out (1 minus 1 over n), and from it your refractive index, 1 over (1 minus that), and compares it with the true value of the glass and brings out your percentage error and your score.",
        watch:"Common mistakes: using the angle in degrees in the working form instead of radians, collapsing the slope by the whole square of the conversion factor. Forgetting that the plate is crossed out and back, coming out with a refractive index far off because the shift belongs to two crossings, not one. Starting to count before the zero check with the plate already tilted, mixing the starting shift with the shift of the angle, so the row is excluded. Passing 12 degrees, where the true relation bends away from the theta squared line. Reversing the rotation stage in the middle of a count to correct an overshoot, for retraced fringes cannot be counted forward. And counting before the pattern is centred on the crosshair, for the fringes at the counting mark are then not centred and the count is not honest."
      }
    }
  }
});
Object.assign(EN_T,{"94":"Michelson Interferometer: Refractive Index of a Glass Plate by Fringe Shift"});
Object.assign(EN_G,{"94":"Rotate the glass plate in one arm of the Michelson interferometer and count the fringe shift at the crosshair at each angle. From the slope of the shift against the square of the angle you extract the refractive index of the glass, completing any one of the three plates: plate A with a green laser of 532 nm, plate B with helium-neon of 632.8 nm, or plate C with a red laser of 650 nm, every plate of stated thickness 1.00 mm."});
