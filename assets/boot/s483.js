
"use strict";
/* =====================================================================
   Experiment 93: FABRY-PEROT INTERFEROMETER, ETALON SPACING,
   FREE SPECTRAL RANGE AND FINESSE, third bench of the optics
   expansion 92-100, born to the current standard: the
   immersive room over a realistic bench (helium-neon
   discharge lamp and supply, collimator, etalon plates in a
   real mount with spacer screws and a piezo scan knob,
   focusing lens of stated f = 200 mm, screen and
   photodetector), the concentric ring field on its
   millimetre scale with measuring markers dragged by hand,
   the detector trace with peak and half-height markers in
   the scan stage, the glass side menu for the sample, lamp
   power and stage switches, no in-scene panels, and the
   table and graph as glass drawers. The bench code lives in
   labs/exp93.v1.js and is fetched on demand by the loader
   above; this descriptor and the theory entry below stay in
   the index like every other bench.
   Physics: division of amplitude, multiple beam. The two
   coated plates reflect the beam back and forth, and the
   transmitted maxima stand where 2d cos(theta) = m lambda.
   The learner drags the two markers across each ring
   diameter on the millimetre scale, in order from the
   centre outward, and records D against ring index p; the
   extraction plots (1 - cos theta) against p in the exact
   form, theta from tan(theta) = D/(2f), never the
   small-angle D-squared form, which was recomputed to bias
   d by 1.9 to 2.9 percent at these spacings. The slope is
   lambda/(2d), so the spacing is lambda/(2 slope) and the
   free spectral range lambda squared over 2d. In the scan
   stage the piezo knob sweeps the spacing, the detector
   trace peaks walk, and the finesse is the peak spacing
   over the half-height width from the student's own
   markers. Three etalon samples with hidden spacing and
   finesse, each keeping its own preserved rows, stage,
   markers and scan position; completing any one etalon
   satisfies the goal.
   Gates, each named on the row or the refusal: no rings
   with the lamp off (recording refused), markers not on a
   ring maximum, a ring recorded out of the counting order,
   peak markers not on adjacent peak centres, and
   half-height markers not at the half height of one peak.
   Direct manipulation only: no sliders and no typed
   readings anywhere. The generator and the instrument
   granularity are constrained at build time so that a
   perfect learner always extracts within the standing 3.5
   percent rule (see LAB_FPR in the module: spacing within
   0.05 percent, finesse within 2.1 percent).
   ===================================================================== */
Object.assign(LAB_DEFS,{
  93:{
    n:93,kind:"bench",
    formula:"2d\\cos\\theta = m\\lambda \\qquad 1-\\cos\\theta = \\dfrac{p\\lambda}{2d} \\qquad d = \\dfrac{\\lambda}{2\\,slope} \\qquad \\Delta\\lambda = \\dfrac{\\lambda^{2}}{2d} \\qquad \\mathcal{F} = \\dfrac{S}{W}",
    init(session){
      const phases=[14,22,9];
      session.bench={
        ix:1,power:false,tblOpen:false,sel:"mL",
        samples:phases.map(function(ph,i){return {ix0:i,stage:"rings",mL:-24,mR:24,phase:ph,pk:[30,72],hf:[44,47],runs:[]};})
      };
    },
    instructions:{
      ar:{
        aim:"قِس أقطار حلقات فابري–بيرو واستخرج تباعد الإيتالون والمدى الطيفي الحر. ثم امسح التباعد واقرأ عرض القمة لتحصل على الدقة الطيفية.",
        idea:"الفكرة أن لوحين مطليين متقابلين يعكسان الشعاع بينهما مرات كثيرة، فلا ينفذ الضوء بقوة إلا عند زوايا تحقق 2d cos θ تساوي mλ، فتظهر على الشاشة حلقات متحدة المركز حادة. قطر كل حلقة على عدسة تركيز معلومة البعد البؤري يعطي زاويتها بالضبط، و(1 ناقص cos θ) يزيد بمقدار ثابت λ على 2d عند كل حلقة إلى الخارج، فميل خطه ضد رتبة الحلقة يكشف تباعدًا بعشر المليمتر لا تراه العين. وحين يمسح البيزو التباعد تنفذ القمم على أثر الكاشف، ونسبة مسافة القمتين إلى عرض القمة عند نصف ارتفاعها هي الدقة الطيفية، مقياس حدة الإيتالون.",
        works:"مصباح التفريغ يرسل ضوء هيليوم–نيون المعلن 632.8 nm عبر المسدّد حزمة متوازية إلى الإيتالون، وعدسة التركيز المعلنة f تساوي 200 mm تجمع كل اتجاه خروج في حلقة على الشاشة. تسحب العلامتين عبر قطر كل حلقة على مقياس المليمتر بالترتيب من المركز، وترسم (1 ناقص cos θ) ضد رتبة الحلقة p بالصيغة الدقيقة، فالميل λ على 2d ومنه التباعد والمدى الطيفي الحر. ثم في مرحلة المسح تسحب مقبض البيزو فتمشي قمم النفاذ على أثر الكاشف، وتضع علامات القمم ونصف الارتفاع، فالدقة الطيفية مسافة القمتين على عرض نصف الارتفاع.",
        moves:"كل شيء بيدك: طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو مفتاح المصباح في المشهد، ومرحلة القياس من القائمة الجانبية أيضًا، وعلامتا قياس الحلقات تُسحبان عبر القطر على مقياس المليمتر، ومقبض مسح البيزو على حامل الإيتالون يُسحب فيمشي الأثر، وعلامات القمم الخضراء ونصف الارتفاع الصفراء تُسحب على أثر الكاشف، والإيتالون يتبدل من قائمة العينات في الدوك وحده.",
        steps:[
          "اختر إيتالونًا من قائمة العينات في الدوك: إيتالون أ أو ب أو ج، والطول الموجي المعلن 632.8 nm والبعد البؤري المعلن 200 mm للجميع. لكل إيتالون قياساته ومرحلته وعلاماته وموضع مسحه المحفوظة وحده، وتباعده ودقته الطيفية مخفيان حتى الاستخراج، وإكمال أي إيتالون واحد يكفي.",
          "شغّل طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح في المشهد حتى تظهر الحلقات متحدة المركز في منظر الحلقات، فبلا طاقة لا حلقات على الشاشة والتسجيل مرفوض ويُسمّى سببه.",
          "عدّ الحلقات من المركز إلى الخارج: أول حلقة حول البقعة المركزية هي p تساوي 1. اسحب العلامتين بيدك حتى تقفا على جانبيها تمامًا، واقرأ القطر على مقياس المليمتر أسفل المنظر، وسجّل بزر التسجيل.",
          "كرر للحلقات بالترتيب واحدة بعد الأخرى إلى الخارج حتى خمس حلقات محسوبة على الأقل، ويمكنك الاستمرار إلى الحلقة الثامنة. قياس علامتاه لا تقفان على حلقة، أو حلقة خارج ترتيب العدّ، يُستبعد ويُسمّى سببه.",
          "افتح الجدول بضغطة من شريط الأدوات لمراجعة كل قياس وحالته، واضغطة ثانية تقفله. الجدول يحسب لك زاوية كل حلقة و(1 ناقص cos θ) بالصيغة الدقيقة من قطرك أنت.",
          "بدّل إلى مرحلة مسح البيزو من القائمة الجانبية: اسحب مقبض البيزو على حامل الإيتالون بيدك فتمشي قمم النفاذ على أثر الكاشف الضوئي، ثم اتركه حتى تستقر القمم.",
          "ضع العلامتين الخضراوين على مركزي قمتين متجاورتين في الأثر، والعلامتين الصفراوين على جانبي قمة واحدة عند خط نصف الارتفاع المتقطع تمامًا، وسجّل قياس المسح. علامات ليست على مواضعها تُستبعد ويُسمّى سببها.",
          "افتح لوحة الرسم والاستخراج: نقاط (1 ناقص cos θ) ضد p من حلقاتك المحسوبة مرسومة تلقائيًا، وخط الصيغة الدقيقة يمر بالأصل، وخطوات الاستخراج بأرقامك: المجموعان والميل والتعويض بالمعلن λ حتى التباعد d والمدى الطيفي الحر، والدقة الطيفية من قياس مسحك، ثم قارن بالقيم الحقيقية واضغط زر الإنهاء."
        ],
        extract:"من أرقامك أنت: تجمع المنصة حلقاتك المحسوبة للإيتالون قيد القياس وترسم نقاط (1 ناقص cos θ) ضد رتبة الحلقة p، وزاوية كل حلقة من tan θ تساوي D على 2f بقطرك المقاس، بالصيغة الدقيقة بلا تقريب زاوية صغيرة. الخط يمر بالأصل لأن الحلقة صفر هي البقعة المركزية، وميله مجموع حواصل ضرب p في (1 ناقص cos θ) على مجموع مربعات p، وهو λ على 2d، فالتباعد λ على ضعف الميل، والمدى الطيفي الحر λ تربيع على 2d، والدقة الطيفية مسافة القمتين على عرض نصف الارتفاع من قياس مسحك.",
        watch:"أخطاء شائعة: استعمال صيغة مربع القطر بتقريب الزاوية الصغيرة بدل الصيغة الدقيقة، وهي تنحاز بالتباعد هنا بنسبة تقارب 2 إلى 3 بالمئة لأن الحلقات الخارجية ليست صغيرة الزاوية. وعدّ البقعة المركزية حلقة أولى، فينزاح كل ترتيب بواحد وينكسر الخط. وقياس نصف القطر مكان القطر. والخلط بين الدقة الطيفية وقدرة التحليل: الدقة الطيفية نسبة مسافة القمتين إلى عرضهما، أما قدرة التحليل فهي رتبة التداخل مضروبة فيها. ووضع علامتي نصف الارتفاع عند قاع القمة أو قمتها بدل خط نصف الارتفاع."
      },
      en:{
        aim:"Measure the diameters of the Fabry-Perot rings and extract the etalon spacing and free spectral range. Then scan the spacing and read the peak width to get the finesse.",
        idea:"The idea is that two facing coated plates reflect the beam between them many times, so light is transmitted strongly only at angles satisfying 2d cos(theta) equals m lambda, and sharp concentric rings stand on the screen. The diameter of each ring, through a focusing lens of stated focal length, gives its angle exactly, and (1 minus cos theta) grows by the fixed step lambda over 2d at every ring outward, so the slope of its line against the ring index reveals a spacing of a tenth of a millimetre that the eye cannot see. And when the piezo scans the spacing, transmission peaks walk across the detector trace, and the ratio of the peak spacing to the peak width at half height is the finesse, the measure of the sharpness of the etalon.",
        works:"The discharge lamp sends helium-neon light of stated 632.8 nm through the collimator as a parallel beam onto the etalon, and the focusing lens of stated f equals 200 mm gathers each outgoing direction into a ring on the screen. You drag the two markers across each ring diameter on the millimetre scale in order from the centre, and plot (1 minus cos theta) against the ring index p in the exact form, so the slope is lambda over 2d and from it come the spacing and the free spectral range. Then in the scan stage you drag the piezo knob so the transmission peaks walk on the detector trace, and stand the peak and half-height markers, so the finesse is the peak spacing over the half-height width.",
        moves:"Everything is by hand: the lamp power at the bench switches in the side menu or the lamp switch in the scene, the measurement stage from the side menu too, the two ring markers dragged across the diameter on the millimetre scale, the piezo scan knob on the etalon mount dragged so the trace walks, the teal peak markers and amber half-height markers dragged on the detector trace, and the etalon switched from the dock sample popover only.",
        steps:[
          "Choose an etalon from the dock sample popover: etalon A, B or C, with the stated wavelength 632.8 nm and stated focal length 200 mm for all. Every etalon keeps its own preserved rows, stage, markers and scan position, its spacing and finesse are hidden until the extraction, and completing any one etalon is enough.",
          "Switch the lamp power on at the bench switches in the side menu or at the lamp switch in the scene until the concentric rings stand in the ring field view, for with no power there are no rings on the screen and recording is refused with its cause named.",
          "Count the rings from the centre outward: the first ring around the central spot is p equals 1. Drag the two markers by hand until they stand exactly on its two sides, read the diameter on the millimetre scale below the field, and record with the record button.",
          "Repeat for the rings in order, one after the next outward, to at least five counted rings, and you may continue to the eighth ring. A row whose markers do not stand on a ring, or a ring out of the counting order, is excluded with its cause named.",
          "Open the table with one tap from the tools rail to review every row and its status, a second tap closing it. The table computes for you the angle of each ring and (1 minus cos theta) in the exact form from your own diameter.",
          "Switch to the piezo scan stage from the side menu: drag the piezo knob on the etalon mount by hand so the transmission peaks walk on the photodetector trace, then leave it until the peaks stand still.",
          "Stand the teal markers on the centres of two adjacent peaks in the trace, and the amber markers on the two flanks of one peak exactly at the dashed half-height line, and record the scan measurement. Markers not on their positions are excluded with their cause named.",
          "Open the graph and extraction panel: the points of (1 minus cos theta) against p from your counted rings are drawn automatically, the line of the exact form passes through the origin, and the extraction steps carry your numbers: the two sums, the slope, the substitution of the stated lambda up to the spacing d and the free spectral range, and the finesse from your scan measurement, then compare with the true values and press the finish button."
        ],
        extract:"From your own numbers: the bench gathers your counted rings for the etalon in use and plots the points of (1 minus cos theta) against the ring index p, each ring angle from tan(theta) equals D over 2f with your measured diameter, in the exact form with no small-angle approximation. The line passes through the origin because ring zero is the central spot, and its slope is the sum of the products of p and (1 minus cos theta) divided by the sum of the squares of p, which is lambda over 2d, so the spacing is lambda over twice the slope, the free spectral range is lambda squared over 2d, and the finesse is the peak spacing over the half-height width from your scan measurement.",
        watch:"Common mistakes: using the diameter-squared form of the small-angle approximation instead of the exact form, which biases the spacing here by about 2 to 3 percent because the outer rings are not at small angles. Counting the central spot as the first ring, shifting every index by one and breaking the line. Measuring the radius in place of the diameter. Confusing the finesse with the resolving power: the finesse is the ratio of the peak spacing to their width, while the resolving power is the interference order multiplied by it. And standing the half-height markers at the foot or the top of the peak instead of at the half-height line."
      }
    }
  }
});
Object.assign(EN_T,{"93":"Fabry-Perot Interferometer: Etalon Spacing, Free Spectral Range and Finesse"});
Object.assign(EN_G,{"93":"Measure the diameters of the Fabry-Perot rings with markers dragged by hand across each ring on the millimetre scale, in order from the centre outward, and extract the etalon spacing and free spectral range from the slope of (1 minus cos theta) against the ring index in the exact form. Then scan the spacing with the piezo knob and read the peak width on the detector trace to get the finesse, completing any one of the three etalons, with the stated wavelength 632.8 nm and stated focal length 200 mm."});
