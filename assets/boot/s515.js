
"use strict";
/* =====================================================================
   Experiment 100: THE SPECTROGRAPH, CALIBRATION WITH
   KNOWN MERCURY LINES AND IDENTIFICATION OF AN UNKNOWN
   LAMP, ninth and final bench of the optics expansion
   92-100, born to the current standard: the immersive
   room over a realistic bench (discharge lamp in its
   housing cabled to its supply, collimator tube with
   the slit screw turned by hand, grating in its mount
   on the spectrometer table, telescope arm swung by
   hand, eyepiece inset with crosshair where each line
   is centred), the magnified vernier strip read by eye
   to 0.05 degree, the glass side menu for the sample,
   the lamp power, the lamp choice and the telescope
   zero calibration, no in-scene panels, and the table
   and graph as glass drawers. The bench code lives in
   labs/exp100.v1.js and is fetched on demand by the
   loader above; this descriptor and the theory entry
   below stay in the index like every other bench.
   Physics: dispersion and spectroscopy. The grating
   separates wavelengths by d sin(theta) = m lambda, in
   first order m = 1. The learner calibrates with the
   five stated mercury lines (404.7, 435.8, 491.6,
   546.1, 579.1 nm; first-order angles near 14.05,
   15.16, 17.14, 19.13, 20.33 degrees at the nominal
   spacing, recomputed), graphs sin(theta) against
   lambda, and the slope of the calibration line through
   the origin is 1/d. Each unknown wavelength is then
   d sin(theta) from the student's own calibration, and
   the fingerprint of lines identifies the element.
   Three mystery lamps (hydrogen, helium and sodium line
   sets, hidden), each keeping its own preserved rows
   and positions; completing any one lamp satisfies the
   goal.
   Gates, each named on the row or the refusal: no lines
   with the lamp off (recording refused), telescope zero
   not set on the direct beam, a slit wider than
   0.12 mm blurring the lines, an unknown line before
   the calibration is complete, an angle outside the
   12 to 26 degree first-order window, no line centred
   on the crosshair, a line already counted, and fewer
   than four counted calibration lines or three counted
   unknown lines. Direct manipulation only: no sliders
   and no typed readings anywhere. The generator and the
   instrument granularity are constrained at build time
   so that a perfect learner always extracts within the
   standing 3.5 percent rule (see LAB_SPEC100 in the
   module: worst unknown wavelength within 0.39 percent
   over a 200-seed scatter audit).
   ===================================================================== */
Object.assign(LAB_DEFS,{
  100:{
    n:100,kind:"bench",
    formula:"d\\,\\sin\\theta = m\\lambda \\qquad m = 1 \\qquad \\sin\\theta = \\dfrac{\\lambda}{d} \\qquad \\lambda = d\\,\\sin\\theta",
    init(session){
      session.bench={
        ix:0,power:false,tblOpen:false,
        samples:[0,1,2].map(function(i){return {ix0:i,th:8,slit:0.06,zeroed:false,lamp:"hg",sel:"tele",runs:[]};})
      };
    },
    instructions:{
      ar:{
        aim:"عاير المطياف بخطوط الزئبق المعروفة، ثم قِس خطوط المصباح المجهول. من منحنى المعايرة تستخرج كل طول موجي مجهول وتعرّف العنصر.",
        idea:"الفكرة أن محزوز الحيود يفرّق الأطوال الموجية بزوايا مختلفة: كل خط طيفي يخرج في اتجاه يفرضه شرط التداخل البنّاء بين خطوط المحزوز المتجاورة، d sin θ يساوي m λ، وفي الرتبة الأولى تساوي m واحدًا، فكلما كبر الطول الموجي كبرت زاوية حيوده. والمطياف الحقيقي لا يعرف الأطوال الموجية من الرقم الاسمي المنقوش على المحزوز، بل يُعاير أولًا بخطوط معلومة: تقيس زوايا خطوط الزئبق المعلنة وترسم sin θ ضد λ فيخرج خط مستقيم مار بالأصل ميله مقلوب تباعد المحزوز الفعلي. بعدها كل زاوية مجهولة تُقرأ من منحنى معايرتك أنت طولًا موجيًا، وبصمة الخطوط المستخرجة، مواضعها النسبية، تعرّف العنصر الذي أصدرها كما تعرّف البصمة صاحبها.",
        works:"مصباح التفريغ في مسكنه موصول بوحدة تغذيته، وأنبوب الموازاة بشقه القابل للتضييق يصنع حزمة متوازية تسقط على محزوز 600 خط/مم المعلن على لوحته، مثبتًا على طاولة مطياف بدائرة مقسمة فيرنيهها يُقرأ مكبرًا لأقرب 0.05°. ذراع التلسكوب تدور حول المحزوز بيدك، وفي العدسة العينية صليب توسّط عليه كل خط طيفي قبل التسجيل. كلما ضيّقت الشق حدّت الخطوط، وكلما وسّعته عريضت وضببت. عنصر كل مصباح مجهول وخطوطه الحقيقية مخفية ولا تُنقش عليه.",
        moves:"كل شيء بيدك: طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو مفتاح وحدة التغذية في المشهد، وذراع التلسكوب تسحبها بيدك أو تسحب شريط الفيرنيه المكبر لتغيير زاوية الحيود، وبرغي الشق تديره بيدك لتضييق الشق، ومعايرة صفر التلسكوب والتبديل بين مصباح الزئبق والمصباح المجهول من القائمة الجانبية، والمصابيح المجهولة تُبدّل من قائمة العينات في الدوك فقط. لا منزلقات ولا كتابة أرقام في أي مكان.",
        steps:[
          "اختر مصباحًا مجهولًا من قائمة العينات في الدوك: مجهول أ أو ب أو ج، والمحزوز المعلن 600 خط/مم للجميع. لكل مصباح قياساته وزاويته وشقه ومعايرة صفره ومصباحه المركّب محفوظة كما تركتها، وعنصره الحقيقي مخفي حتى الاستخراج، وإكمال أي مصباح واحد يكفي.",
          "شغّل طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد حتى تظهر خطوط الطيف في العدسة العينية، فمن غير طاقة لا خطوط والتسجيل مرفوض ويُسمّى سببه.",
          "عاير صفر التلسكوب: اسحب ذراع التلسكوب أو شريط الفيرنيه حتى تقف الزاوية عند صفر على الحزمة المباشرة غير المنحرفة، ثم ثبّت الصفر من القائمة الجانبية. من غير معايرة لا زاوية تُحسَب.",
          "أدر برغي الشق بيدك حتى يضيق الشق إلى 0.12 mm أو أقل، فتحدّ الخطوط في العدسة العينية ويمكن توسيطها على الصليب بدقة. الشق الواسع يضبّب الخطوط وقياسه مستبعد.",
          "عاير بمصباح الزئبق: اسحب ذراع التلسكوب حتى يقف الخط البنفسجي المعلن 404.7 nm على صليب العدسة العينية، واقرأ الفيرنيه المكبر لأقرب 0.05° وسجّل. ثم كرر عند الأزرق 435.8 والسماوي 491.6 والأخضر 546.1 والأصفر 579.1 nm، حتى أربعة خطوط معايرة محسوبة على الأقل والخمسة أقوى.",
          "بدّل إلى المصباح المجهول من القائمة الجانبية، ووسّط كل خط من خطوطه على الصليب وسجّل زاويته، حتى ثلاثة خطوط مجهولة محسوبة على الأقل. قياس قبل معايرة الصفر أو بشق واسع أو لمجهول قبل إكمال المعايرة أو خارج نافذة الرتبة الأولى 12° إلى 26° أو بلا خط على الصليب أو مكرر الخط يُستبعد وسببه مكتوب بجانبه باسمه.",
          "افتح الجدول بضغطة من شريط الأدوات لمراجعة كل قياس بمصباحه وخطه وزاويته وجيبها وحالته، واضغطة ثانية تقفله. ولو سجلت قياسًا لا تريده احذفه بزر الحذف بجانبه في الجدول.",
          "افتح لوحة الرسم والاستخراج: منحنى المعايرة sin θ ضد λ من نقاط الزئبق مرسوم تلقائيًا من قياساتك والخطوط المجهولة مسقطة عليه، والاستخراج يعوّض خطوة خطوة حتى تباعد المحزوز وكل طول موجي مجهول وتعريف العنصر ونسبة الخطأ، ثم اضغط زر الإنهاء."
        ],
        extract:"من أرقامك أنت: تجمع المنصة خطوط معايرتك المحسوبة من الزئبق وترسم sin θ ضد λ المعلنة كما سجلتهما. خط المعايرة مار بالأصل لأن طولًا موجيًا صفريًا يعني زاوية صفرية، وميله مقلوب تباعد المحزوز الفعلي، فيخرج التباعد من معايرتك أنت لا من اللوحة الاسمية. ثم كل خط مجهول محسوب يُعوّض في λ تساوي d في sin θ بتباعدك المستخرج، فيخرج طوله الموجي، وتطابق مجموعة الأطوال المستخرجة مع جدول مرجعي صغير يعرّف العنصر. لا يدخل الاستخراج إلا قياس بعد معايرة الصفر وبشق ضيق وداخل نافذة الرتبة الأولى وبخط موسّط على الصليب لم يُحسب من قبل، وأربعة خطوط معايرة محسوبة وثلاثة خطوط مجهولة محسوبة على الأقل.",
        watch:"أخطاء شائعة: الخلط بين الرتبتين، فخط الرتبة الثانية عند زاوية أكبر بكثير وافتراضه في الرتبة الأولى يضاعف الطول الموجي أو ينصّفه. والاكتفاء بالتباعد الاسمي من اللوحة مكان المعايرة بخطوط معلومة، فالتباعد الفعلي ينحرف قليلًا عن الاسمي والمعايرة هي ما يصححه. وقياس خط مجهول قبل إكمال المعايرة فلا منحنى يُقرأ منه. وتوسيع الشق طلبًا لسطوع أكبر فتضبّب الخطوط ويضيع موضعها. وتسجيل زاوية بلا خط موسّط على الصليب، فالرقم عندها ليس زاوية خط أصلًا."
      },
      en:{
        aim:"Calibrate the spectrograph with known mercury lines, then measure the unknown lamp lines. From your calibration graph you extract each unknown wavelength and identify the element.",
        idea:"The idea is that a diffraction grating separates wavelengths at different angles: every spectral line leaves in the direction imposed by constructive interference between neighbouring grating lines, d sin theta equals m lambda, and in first order m equals one, so the longer the wavelength the larger its diffraction angle. A real spectrograph does not know wavelengths from the nominal number engraved on the grating; it is calibrated first with known lines: you measure the angles of the stated mercury lines and plot sin theta against lambda, obtaining a straight line through the origin whose slope is the reciprocal of the actual grating spacing. After that every unknown angle is read off your own calibration curve as a wavelength, and the fingerprint of the extracted lines, their relative positions, identifies the element that emitted them as a fingerprint identifies its owner.",
        works:"The discharge lamp in its housing is cabled to its supply, and the collimator tube with its adjustable slit makes a parallel beam falling on the grating stated 600 lines/mm on its plate, mounted on a spectrometer table whose divided-circle vernier is read magnified to the nearest 0.05 degree. The telescope arm swings about the grating by hand, and in the eyepiece a crosshair centres each spectral line before recording. Narrow the slit and the lines sharpen; widen it and they broaden and blur. The element of each mystery lamp and its true lines are hidden and never engraved on it.",
        moves:"Everything is by hand: the lamp power at the bench switches in the side menu or the supply rocker in the scene, the telescope arm dragged by hand or the magnified vernier strip dragged to change the diffraction angle, the slit screw turned by hand to narrow the slit, the telescope zero calibrated and the mercury and mystery lamps switched from the side menu, and the mystery lamps switched from the dock sample popover only. No sliders and no typed numbers anywhere.",
        steps:[
          "Choose a mystery lamp from the dock sample popover: mystery A, B or C, with the stated grating 600 lines/mm for all. Every lamp keeps its own preserved rows, angle, slit, zero calibration and fitted lamp exactly as you left them, its true element hidden until the extraction, and completing any one lamp is enough.",
          "Switch the lamp power on at the bench switches in the side menu or at the supply rocker in the scene until the spectral lines stand in the eyepiece, for with no power there are no lines and recording is refused with its cause named.",
          "Set the telescope zero: drag the telescope arm or the vernier strip until the angle stands at zero on the direct, undeviated beam, then set the zero from the side menu. Without calibration no angle counts.",
          "Turn the slit screw by hand until the slit narrows to 0.12 mm or less, so the lines sharpen in the eyepiece and can be centred on the crosshair precisely. A wide slit blurs the lines and its row is excluded.",
          "Calibrate with the mercury lamp: drag the telescope arm until the violet line, stated 404.7 nm, stands on the eyepiece crosshair, read the magnified vernier to the nearest 0.05 degree, and record. Then repeat at the blue 435.8, cyan 491.6, green 546.1 and yellow 579.1 nm lines, to at least four counted calibration lines, all five being stronger.",
          "Switch to the mystery lamp in the side menu, centre each of its lines on the crosshair, and record its angle, to at least three counted unknown lines. A row before the zero calibration, with a wide slit, for an unknown before the calibration is complete, outside the first-order window of 12 to 26 degrees, with no line on the crosshair, or repeating a line is excluded with its cause written beside it by name.",
          "Open the table with one tap from the tools rail to review every row with its lamp, its line, its angle and sine and its status, a second tap closing it. And if you recorded a row you do not want, delete it with the delete button beside it in the table.",
          "Open the graph and extraction panel: the calibration curve sin theta against lambda from the mercury points is drawn automatically from your rows with the unknown lines projected onto it, and the extraction substitutes step by step to the grating spacing, each unknown wavelength, the element identification and the percentage error, then press the finish button."
        ],
        extract:"From your own numbers: the bench gathers your counted mercury calibration lines and plots sin theta against the stated lambda as you recorded them. The calibration line passes through the origin, because zero wavelength means zero angle, and its slope is the reciprocal of the actual grating spacing, so the spacing comes from your calibration, not from the nominal plate. Then each counted unknown line is substituted into lambda equals d times sin theta with your extracted spacing, giving its wavelength, and matching the set of extracted wavelengths against a small reference table identifies the element. Only a row after the zero calibration, with a narrow slit, inside the first-order window, with a line centred on the crosshair and not counted before enters the extraction, with at least four counted calibration lines and three counted unknown lines.",
        watch:"Common mistakes: confusing the orders, for a second-order line stands at a far larger angle and assuming it first order doubles or halves the wavelength. Settling for the nominal spacing from the plate in place of calibrating with known lines, for the actual spacing departs slightly from nominal and the calibration is what corrects it. Measuring an unknown line before completing the calibration, leaving no curve to read from. Widening the slit for more brightness, so the lines blur and their positions are lost. And recording an angle with no line centred on the crosshair, for the number is then not the angle of a line at all."
      }
    }
  }
});
Object.assign(EN_T,{"100":"The Spectrograph: Calibration and Unknown Lines"});
Object.assign(EN_G,{"100":"Calibrate the spectrograph with known mercury lines, then measure the unknown lamp lines: set the telescope zero on the direct beam, narrow the slit until the lines sharpen, centre each of the five stated mercury lines on the eyepiece crosshair and record its diffraction angle, and plot sin theta against lambda so the slope gives the grating spacing. Then switch to the mystery lamp, measure at least three of its lines, read their wavelengths off your calibration curve, and identify the element. A grating stated 600 lines/mm and three mystery lamps with hidden element, and completing any one lamp is enough."});
