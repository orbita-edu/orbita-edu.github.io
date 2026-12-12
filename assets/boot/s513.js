
"use strict";
/* =====================================================================
   Experiment 99: BREWSTER ANGLE, THE REFRACTIVE INDEX OF
   GLASS BY POLARISATION ON REFLECTION, eighth bench of
   the optics expansion 92-100, born to the current
   standard: the immersive room over a realistic bench
   (red laser and supply, polariser disc rotated by hand
   to 45 degrees, glass block on its graduated rotation
   stage with vernier turned by hand, analyser disc on
   the reflected arm rotated by hand to cross the s part,
   photodetector with analog panel meter read by eye),
   the magnified vernier strip read by eye to 0.1 degree,
   the glass side menu for the sample, the laser power
   switch and the stage zero calibration, no in-scene
   panels, and the table and graph as glass drawers. The
   bench code lives in labs/exp99.v1.js and is fetched on
   demand by the loader above; this descriptor and the
   theory entry below stay in the index like every other
   bench.
   Physics: polarisation by reflection, of the division
   of amplitude family. The polariser at 45 degrees to
   the plane of incidence gives the incident beam equal
   s and p parts; the analyser crossed to the s part
   passes the p part alone, so the meter reads the
   Fresnel p reflectance Rp(theta), which vanishes
   exactly at the Brewster angle theta_B = atan(n). The
   learner records the meter reading at many incidence
   angles either side of the minimum, plots intensity
   against angle, and the extraction fits the exact
   Fresnel curve I = K * Rp(theta; n) + c to the counted
   rows, locates the minimum theta_B from the curve, and
   returns n = tan(theta_B). A parabola or the midpoint
   of equal readings would be biased by about half a
   degree by the asymmetry of Rp, recomputed at design
   time, so the exact curve is the extraction.
   Three glass blocks with hidden index near 1.46, 1.52
   and 1.62, Brewster angles 55.63, 56.63 and 58.38
   degrees, each keeping its own preserved rows and
   positions; completing any one block satisfies the
   goal.
   Gates, each named on the row or the refusal: no
   reflected beam with the laser off (recording refused),
   stage zero not calibrated at normal incidence, a
   polariser off 45 degrees, an analyser not crossed to
   the s part, an angle outside the 40 to 72 degree
   window, an angle already counted, and fewer than nine
   counted angles spanning 18 degrees with three on each
   side of the minimum. Direct manipulation only: no
   sliders and no typed readings anywhere. The generator
   and the instrument granularity are constrained at
   build time so that a perfect learner always extracts
   within the standing 3.5 percent rule (see LAB_BREW in
   the module: index within 0.41 percent over a 200-seed
   scatter audit).
   ===================================================================== */
Object.assign(LAB_DEFS,{
  99:{
    n:99,kind:"bench",
    formula:"\\tan\\theta_B = n \\qquad I = K\\,R_p(\\theta) \\qquad R_p(\\theta_B) = 0 \\qquad \\theta_B + \\theta_t = 90^\\circ",
    init(session){
      session.bench={
        ix:1,power:false,tblOpen:false,
        samples:[0,1,2].map(function(i){return {ix0:i,th:48,pol:45,ana:0,zeroed:false,sel:"stage",runs:[]};})
      };
    },
    instructions:{
      ar:{
        aim:"أدر الكتلة الزجاجية واعثر على الزاوية التي يصبح عندها الضوء المنعكس مستقطبًا تمامًا. من ظل هذه الزاوية تستخرج معامل انكسار الزجاج.",
        idea:"الفكرة أن انعكاس الضوء عن سطح زجاجي لا يعامل مركبتي الاستقطاب بالتساوي: مركبة s، واهتزازها عمودي على مستوى السقوط، تنعكس دائمًا، أما مركبة p، واهتزازها في مستوى السقوط، فتنقص انعكاسيتها مع زاوية السقوط حتى تتلاشى تمامًا عند زاوية واحدة هي زاوية بروستر، ثم تعود فتكبر. فإذا جعلت المستقطب عند 45° حملت الحزمة الساقطة مركبتين متساويتين، وإذا أدرت المحلّل حتى قطع مركبة s لم يمرر إلا مركبة p، فيقرأ العداد انعكاسية p وحدها وتهبط قراءته إلى الصفر عند زاوية بروستر. وعند تلك الزاوية يكون الشعاعان المنعكس والمنكسر متعامدين، فيخرج من قانون سنل أن ظل زاوية بروستر يساوي معامل انكسار الزجاج نفسه. فقياس الزاوية التي يتلاشى عندها الانعكاس، محصورة بقراءات كثيرة على جانبيها، يكشف ثابت المادة.",
        works:"الليزر الأحمر المعلن على لوحته 650 nm يمر بقرص المستقطب ثم يسقط على وجه الكتلة الزجاجية المثبتة على طاولة دوران مدرجة بفيرنيه يُقرأ مكبرًا لأقرب 0.1°، والزاوية مقاسة من العمودي على الوجه لا من السطح. الذراع المنعكسة تحمل قرص المحلّل والكاشف الضوئي وعداد الشدة التناظري الذي يُقرأ بعينك بالأقسام لأقرب نصف قسم. كلما أدرت الطاولة بيدك تبعت الذراع الحزمة المنعكسة، وكلما اقتربت من زاوية بروستر خفتت الحزمة المنعكسة وهبطت إبرة العداد معًا. معامل انكسار كل كتلة الحقيقي مخفي ولا يُنقش عليها.",
        moves:"كل شيء بيدك: طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو مفتاح وحدة التغذية في المشهد، وطاولة الدوران تسحبها بيدك أو تسحب شريط الفيرنيه المكبر لتغيير زاوية السقوط، وقرصا المستقطب والمحلّل تديرهما بيدك حول مركزيهما، ومعايرة صفر المنصة من القائمة الجانبية بعد إيقاف الزاوية عند صفر، والكتل تُبدّل من قائمة العينات في الدوك فقط. لا منزلقات ولا كتابة أرقام في أي مكان.",
        steps:[
          "اختر كتلة زجاجية من قائمة العينات في الدوك: كتلة أ أو ب أو ج، والليزر المعلن 650 nm للجميع. لكل كتلة قياساتها وزاويتها ومستقطبها ومحلّلها ومعايرة صفرها محفوظة كما تركتها، ومعامل انكسارها الحقيقي مخفي حتى الاستخراج، وإكمال أي كتلة واحدة يكفي.",
          "شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد حتى تظهر الحزمة المنعكسة على ذراع الكاشف، فمن غير طاقة لا حزمة والتسجيل مرفوض ويُسمّى سببه.",
          "عاير صفر المنصة: اسحب طاولة الدوران أو شريط الفيرنيه حتى تقف زاوية السقوط عند صفر، أي سقوط عمودي تنعكس فيه الحزمة على نفسها، ثم ثبّت الصفر من القائمة الجانبية. من غير معايرة لا زاوية تُحسَب.",
          "اسحب قرص المستقطب بيدك حتى يقف عند 45° فتحمل الحزمة الساقطة مركبتي s وp متساويتين، واسحب قرص المحلّل بيدك حتى يقف عند 90° قاطعًا مركبة s فلا يمرر إلا مركبة p، وهي التي تتلاشى عند زاوية بروستر.",
          "اسحب الطاولة إلى زاوية سقوط 44° واقرأ الفيرنيه المكبر لأقرب 0.1° والعداد التناظري لأقرب نصف قسم وسجّل. ثم كرر عند زوايا أكبر واحدة واحدة: 46 ثم 48 حتى 70°، ولاحظ القراءة تهبط نحو حد أدنى عميق ثم تصعد بعده.",
          "أكمل تسع زوايا محسوبة على الأقل بمدى 18° على الأقل وثلاث على كل جانب من الحد الأدنى، فحصر الحد الأدنى بقراءات على جانبيه هو ما يجعل موضعه جديرًا بالثقة، وقياس الزوايا الأربع عشرة المقترحة كلها أقوى. قياس قبل معايرة الصفر أو بمستقطب ليس عند 45° أو بمحلّل لا يقطع مركبة s أو خارج نافذة 40° إلى 72° أو مكرر الزاوية يُستبعد وسببه مكتوب بجانبه باسمه.",
          "افتح الجدول بضغطة من شريط الأدوات لمراجعة كل قياس بزاويته وقراءة عداده وحالته، واضغطة ثانية تقفله. ولو سجلت قياسًا لا تريده احذفه بزر الحذف بجانبه في الجدول.",
          "افتح لوحة الرسم والاستخراج: نقاط الشدة I ضد زاوية السقوط θ مرسومة تلقائيًا من قياساتك ومنحنى فرينل الموافق لها وحدّه الأدنى معلّم بزاوية بروستر، والاستخراج يعوّض خطوة خطوة حتى معامل الانكسار بظل تلك الزاوية ونسبة خطئه، ثم اضغط زر الإنهاء."
        ],
        extract:"من أرقامك أنت: تجمع المنصة زواياك المحسوبة للكتلة قيد القياس وترسم نقاط قراءة العداد I ضد زاوية السقوط θ كما سجلتهما. منحنى فرينل الدقيق I يساوي كسب العداد في انعكاسية p زائد إزاحة صفر صغيرة يُوفَّق لنقاطك كلها، لأن منحنى الانعكاسية غير متماثل حول حدّه الأدنى فالقطع المكافئ أو منتصف القراءات المتساوية ينحاز نحو نصف درجة. حد المنحنى الموافق الأدنى هو زاوية بروستر θB محصورة بين قراءاتك على الجانبين، ومعامل الانكسار هو ظلها لأن السقوط من الهواء، ويُقارن بالحقيقي بنسبة الخطأ. لا يدخل الاستخراج إلا قياس بعد معايرة الصفر وبمستقطب عند 45° ومحلّل قاطع مركبة s عند 90° وداخل نافذة 40° إلى 72° وبزاوية لم تُحسب من قبل، وتسع زوايا محسوبة بمدى 18° على الأقل وثلاث على كل جانب من الحد الأدنى.",
        watch:"أخطاء شائعة: استعمال الظل التمامي مكان الظل فيخرج مقلوب معامل الانكسار نحو 0.66. وقراءة الزاوية من سطح الكتلة مكان العمودي عليها، فتخرج الزاوية المتممة نحو 33° وظلها مقلوب النتيجة أيضًا. والخلط بين زاوية بروستر والزاوية الحرجة، فالحرجة للسقوط من داخل الزجاج على الهواء نحو 42° ولا علاقة لها بتلاشي مركبة p. وتوقع حد أدنى في مركبة s، والحقيقة أن انعكاسيتها لا تتلاشى أبدًا فالمحلّل يجب أن يقطعها لا أن يمررها. والاكتفاء بقراءة واحدة عند أخفت نقطة مكان حصر الحد الأدنى بقراءات كثيرة على جانبيه، فالقاع عريض والقراءة الواحدة لا تحدد موضعه."
      },
      en:{
        aim:"Rotate the glass block and find the angle where the reflected light is fully polarised. From the tangent of that angle you extract the refractive index of the glass.",
        idea:"The idea is that reflection from a glass surface does not treat the two polarisation parts alike: the s part, vibrating perpendicular to the plane of incidence, always reflects, while the p part, vibrating in the plane of incidence, reflects less and less as the incidence angle grows until it vanishes entirely at one angle, the Brewster angle, then returns and grows. Stand the polariser at 45 degrees and the incident beam carries two equal parts; rotate the analyser until it crosses the s part and it passes the p part alone, so the meter reads the p reflectance alone and its reading falls to zero at the Brewster angle. At that angle the reflected and refracted rays stand perpendicular, and Snell's law then gives that the tangent of the Brewster angle equals the refractive index of the glass itself. Measuring the angle at which the reflection vanishes, bracketed by many readings on either side, reveals the constant of the material.",
        works:"The red laser, stated 650 nm on its plate, passes the polariser disc and falls on the face of the glass block clamped on a graduated rotation stage whose vernier is read magnified to the nearest 0.1 degree, the angle measured from the normal to the face, not from the surface. The reflected arm carries the analyser disc, the photodetector and the analog intensity meter you read by eye in divisions to the nearest half division. As you turn the stage by hand the arm follows the reflected beam, and as you approach the Brewster angle the reflected beam fades and the meter needle falls with it. The true refractive index of each block is hidden and never engraved on it.",
        moves:"Everything is by hand: the laser power at the bench switches in the side menu or the supply rocker in the scene, the rotation stage dragged by hand or the magnified vernier strip dragged to change the incidence angle, the polariser and analyser discs rotated by hand about their centres, the stage zero calibrated from the side menu after standing the angle at zero, and the blocks switched from the dock sample popover only. No sliders and no typed numbers anywhere.",
        steps:[
          "Choose a glass block from the dock sample popover: block A, B or C, with the stated laser 650 nm for all. Every block keeps its own preserved rows, angle, polariser, analyser and zero calibration exactly as you left them, its true refractive index hidden until the extraction, and completing any one block is enough.",
          "Switch the laser power on at the bench switches in the side menu or at the supply rocker in the scene until the reflected beam stands on the detector arm, for with no power there is no beam and recording is refused with its cause named.",
          "Calibrate the stage zero: drag the rotation stage or the vernier strip until the incidence angle stands at zero, normal incidence where the beam reflects back on itself, then set the zero from the side menu. Without calibration no angle counts.",
          "Drag the polariser disc by hand until it stands at 45 degrees, so the incident beam carries equal s and p parts, and drag the analyser disc by hand until it stands at 90 degrees, crossing the s part and passing the p part alone, the one that vanishes at the Brewster angle.",
          "Drag the stage to an incidence angle of 44 degrees, read the magnified vernier to the nearest 0.1 degree and the analog meter to the nearest half division, and record. Then repeat at larger angles one by one: 46, then 48, up to 70 degrees, watching the reading fall toward a deep minimum and rise beyond it.",
          "Complete at least nine counted angles spanning at least 18 degrees with three on each side of the minimum, for bracketing the minimum with readings on both sides is what makes its position trustworthy, and measuring all fourteen suggested angles is stronger. A row before the zero calibration, with the polariser not at 45 degrees, with the analyser not crossing the s part, outside the 40 to 72 degree window, or repeating an angle is excluded with its cause written beside it by name.",
          "Open the table with one tap from the tools rail to review every row with its angle, its meter reading and its status, a second tap closing it. And if you recorded a row you do not want, delete it with the delete button beside it in the table.",
          "Open the graph and extraction panel: the points of the intensity I against the incidence angle theta are drawn automatically from your rows with the fitted Fresnel curve and its minimum marked at the Brewster angle, and the extraction substitutes step by step to the refractive index as the tangent of that angle and its percentage error, then press the finish button."
        ],
        extract:"From your own numbers: the bench gathers your counted angles for the block in use and plots the points of the meter reading I against the incidence angle theta as you recorded them. The exact Fresnel curve, I equals the meter gain times the p reflectance plus a small zero offset, is fitted to all your points, because the reflectance curve is asymmetric about its minimum, so a parabola or the midpoint of equal readings is biased by about half a degree. The minimum of the fitted curve is the Brewster angle theta_B, bracketed by your readings on both sides, and the refractive index is its tangent, the incidence being from air, compared with the true value by the percentage error. Only a row after the zero calibration, with the polariser at 45 degrees, the analyser crossing the s part at 90, inside the 40 to 72 degree window and at an angle not counted before enters the extraction, with nine counted angles spanning at least 18 degrees and three on each side of the minimum.",
        watch:"Common mistakes: using the cotangent in place of the tangent, giving the reciprocal of the refractive index, about 0.66. Reading the angle from the surface of the block in place of the normal, giving the complementary angle of about 33 degrees whose tangent is again the reciprocal. Confusing the Brewster angle with the critical angle, for the critical angle belongs to incidence from inside the glass onto air, about 42 degrees, and has nothing to do with the vanishing of the p part. Expecting a minimum in the s part, when in truth its reflectance never vanishes, so the analyser must cross it, not pass it. And settling for a single reading at the faintest point in place of bracketing the minimum with many readings on either side, for the bottom is broad and one reading cannot fix its position."
      }
    }
  }
});
Object.assign(EN_T,{"99":"Brewster Angle: the Refractive Index by Polarisation"});
Object.assign(EN_G,{"99":"Rotate the glass block on its vernier rotation stage and find the angle where the reflected light is fully polarised: calibrate the stage zero at normal incidence, stand the polariser at 45 degrees and the analyser crossing the s part at 90, and record the analog intensity meter reading at at least nine incidence angles either side of the minimum spanning at least 18 degrees. Plot the intensity I against the incidence angle theta, locate the Brewster angle theta_B from the minimum of the fitted Fresnel curve, and extract the refractive index of the glass from n equals tan(theta_B). A red laser stated 650 nm and three glass blocks with hidden refractive index, and completing any one block is enough."});
