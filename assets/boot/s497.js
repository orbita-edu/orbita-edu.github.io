
"use strict";
/* =====================================================================
   Experiment 96: CIRCULAR APERTURE DIFFRACTION, THE AIRY
   PATTERN AND THE DIAMETER OF THE APERTURE, fifth bench
   of the optics expansion 92-100, born to the current
   standard: the immersive room over a realistic bench
   (green laser and supply, spatial filter, circular
   aperture plate in its mount, interchangeable lens with
   its lens rack, screen carriage dragged by hand along
   the engraved rail to the focal plane), the screen face
   with the Airy pattern and its rings and the two
   measuring markers the student sets by hand on the
   first dark ring, the magnified ruler read by eye to
   0.02 mm, the glass side menu for the sample, the laser
   power switch and the fitted lens, no in-scene panels,
   and the table and graph as glass drawers. The bench
   code lives in labs/exp96.v1.js and is fetched on demand
   by the loader above; this descriptor and the theory
   entry below stay in the index like every other bench.
   Physics: diffraction. A circular aperture does not
   image a point of light as a point: it spreads it into
   the Airy pattern, a bright central disc ringed by
   dark and bright circles, and the first dark ring in
   the focal plane of a lens of focal length f has
   diameter D = 2.44 lambda f / d, where d is the
   aperture diameter. The learner fits the rack lenses
   one by one, stands the two markers on the two sides
   of the first dark ring, and records its diameter at
   each focal length; the extraction plots D against f,
   a straight line through the origin whose slope is
   2.44 lambda / d, and the slope gives the aperture
   diameter. At d = 0.50 mm the ring diameters are 0.78,
   0.97, 1.17, 1.36, 1.56 and 1.75 mm at f = 300 to 675 mm.
   Three aperture samples with hidden diameter near
   0.35, 0.50 and 0.65 mm, each keeping its own preserved
   rows, fitted lens and marker positions; completing
   any one aperture satisfies the goal.
   Gates, each named on the row or the refusal: no
   pattern with the laser off (recording refused), a
   marker not on the first dark ring, a marker on the
   first bright ring, crossed markers, and a focal
   length already counted. Direct manipulation only: no
   sliders and no typed readings anywhere. The generator
   and the instrument granularity are constrained at
   build time so that a perfect learner always extracts
   within the standing 3.5 percent rule (see LAB_AIRY in
   the module: diameter within 0.50 percent, and within
   2.62 percent with every marker displaced 0.01 mm).
   ===================================================================== */
Object.assign(LAB_DEFS,{
  96:{
    n:96,kind:"bench",
    formula:"D = \\dfrac{2.44\\lambda f}{d} \\qquad slope = \\dfrac{2.44\\lambda}{d} \\qquad d = \\dfrac{2.44\\lambda}{slope}",
    init(session){
      session.bench={
        ix:1,power:false,tblOpen:false,
        samples:[0,1,2].map(function(i){return {ix0:i,f:300,mkL:-0.80,mkR:0.80,selMk:"R",runs:[]};})
      };
    },
    instructions:{
      ar:{
        aim:"قِس قطر أول حلقة مظلمة في نمط آيري عند أبعاد بؤرية مختلفة. من الميل ضد البعد البؤري تستخرج قطر الفتحة الدائرية.",
        idea:"الفكرة أن الفتحة الدائرية لا تصنع من نقطة الضوء نقطة، بل تنشرها قرصًا مضيئًا تحيط به حلقات مظلمة ومضيئة هو نمط آيري، لأن موجات هيجنز الخارجة من كل نقطة في الفتحة تتداخل في المستوى البؤري للعدسة. أول حلقة مظلمة حول القرص المركزي قطرها D يساوي 2.44λf على قطر الفتحة d، فكلما صغرت الفتحة كبر القرص، وكلما كبر البعد البؤري كبر النمط كله بنفس النسبة. فإذا قست قطر الحلقة عند أبعاد بؤرية معلومة ورسمته ضدها، خرج خط مستقيم مار بالأصل ميله 2.44λ على d، ومن الميل وحده يخرج قطر فتحة بنصف مليمتر لا تستطيع قياسه بمسطرة.",
        works:"الليزر الأخضر المعلن 532 nm يرسل شعاعه عبر المرشح المكاني فينقّي جبهة الموجة، ثم يمر بلوح الفتحة الدائرية في حامله فيحيد، وتجمع العدسة المركّبة الضوء المحيد في مستواها البؤري حيث تقف الشاشة، فيظهر نمط آيري على وجهها: قرص مركزي مضيء تحيط به أول حلقة مظلمة سوداء ثم حلقة مضيئة أضعف. رف العدسات فيه ست عدسات أبعادها البؤرية معلنة من 300 إلى 675 mm، وكلما ركّبت عدسة أطول بعدًا وقفت الشاشة أبعد على السكة وكبر قطر الحلقة المظلمة بنفس النسبة. قطر الفتحة نفسه مخفي ولا يُنقش على اللوح.",
        moves:"كل شيء بيدك: طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو مفتاح وحدة التغذية في المشهد، والعدسة تُركّب بلمسها على رف العدسات أو من القائمة الجانبية أو بسحب عربة الشاشة على السكة المحفورة إلى محطة بعدها البؤري، وعلامتا القياس تسحبهما بيدك على وجه الشاشة إلى جانبي أول حلقة مظلمة، والفتحات تُبدّل من قائمة العينات في الدوك فقط. لا منزلقات ولا كتابة أرقام في أي مكان.",
        steps:[
          "اختر فتحة من قائمة العينات في الدوك: فتحة أ أو ب أو ج، والطول الموجي المعلن لليزر 532 nm للجميع. لكل فتحة قياساتها وعدستها المركّبة ومواضع علامتيها محفوظة كما تركتها، وقطرها مخفي حتى الاستخراج، وإكمال أي فتحة واحدة يكفي.",
          "شغّل طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح وحدة التغذية في المشهد حتى يظهر نمط آيري بحلقاته على وجه الشاشة، فمن غير طاقة لا نمط ولا تسجيل.",
          "ركّب عدسة f تساوي 300 mm بلمسها على رف العدسات، أو اسحب عربة الشاشة على السكة إلى محطتها، فتقف الشاشة في مستواها البؤري. اسحب علامتي القياس بيدك حتى تقف كل واحدة على قلب أول حلقة مظلمة، الحلقة السوداء المحيطة بالقرص المركزي مباشرة، من جانبها، واقرأ المسطرة المكبرة لأقرب 0.02 mm وسجّل قطر الحلقة.",
          "ركّب العدسات الأطول واحدة واحدة: 375 ثم 450 ثم 525 ثم 600 ثم 675 mm، وعند كل بعد بؤري أعد وضع العلامتين على جانبي أول حلقة مظلمة التي كبرت مع البعد، وسجّل قطرها. قياس علامة على الحلقة المضيئة أو خارج الحلقة المظلمة أو تكرار بعد محسوب يُستبعد وسببه مكتوب بجانبه باسمه.",
          "أكمل ستة أبعاد بؤرية محسوبة منها الأطول f تساوي 675 mm، فمدى الأبعاد الواسع هو ما يجعل ميل الخط جديرًا بالثقة، وقياس الأبعاد الستة كلها هو المطلوب.",
          "افتح الجدول بضغطة من شريط الأدوات لمراجعة كل قياس ببعده البؤري وموضعي علامتيه وقطر حلقته وحالته، واضغطة ثانية تقفله. ولو سجلت قياسًا لا تريده احذفه بزر الحذف بجانبه في الجدول.",
          "افتح لوحة الرسم والاستخراج: نقاط قطر الحلقة D ضد البعد البؤري f مرسومة تلقائيًا من قياساتك، وخط أفضل مطابقة مار بالأصل ميله 2.44λ على قطر الفتحة، والاستخراج يعوّض بالمعلن خطوة خطوة حتى قطر الفتحة بالمليمتر ونسبة خطئه، ثم اضغط زر الإنهاء."
        ],
        extract:"من أرقامك أنت: تجمع المنصة أبعادك البؤرية المحسوبة للفتحة قيد القياس وترسم نقاط قطر أول حلقة مظلمة D ضد البعد البؤري f، وقطر كل حلقة هو المسافة بين علامتيك كما سجلتهما. الخط يمر بالأصل لأن القطر يتناسب طرديًا مع f، وميله هو 2.44λ على قطر الفتحة، فتعوّض المنصة بالطول الموجي المعلن 532 nm بالمليمتر ويخرج قطر الفتحة بالمليمتر، ويُقارن بقيمته الحقيقية بنسبة الخطأ. لا يدخل الاستخراج إلا قياس وقفت علامتاه على قلب أول حلقة مظلمة عند بعد بؤري لم يُحسب من قبل.",
        watch:"أخطاء شائعة: قياس نصف قطر الحلقة مكان قطرها، فيخرج قطر الفتحة ضعف قيمته. واستعمال عامل الشق الواحد 2.00 مكان عامل الفتحة الدائرية 2.44، فيخرج القطر أصغر من الحقيقي بنحو 18 بالمئة. ووضع العلامة على أول حلقة مضيئة مكان المظلمة الأولى، فيكبر القطر المقاس. والظن أن فتحة أكبر تصنع قرصًا أكبر، والحقيقة عكسها: الفتحة الأصغر تحيد الضوء أكثر فيكبر قرص آيري. وتكرار بعد بؤري محسوب مكان قياس أبعاد جديدة متباعدة."
      },
      en:{
        aim:"Measure the diameter of the first dark Airy ring at several lens focal lengths. From the slope against focal length you extract the diameter of the circular aperture.",
        idea:"The idea is that a circular aperture does not make a point of light into a point: it spreads it into a bright disc ringed by dark and bright circles, the Airy pattern, because the Huygens wavelets leaving every point of the aperture interfere in the focal plane of the lens. The first dark ring around the central disc has diameter D equal to 2.44 lambda f over the aperture diameter d, so the smaller the aperture the larger the disc, and the longer the focal length the larger the whole pattern in the same ratio. Measure the ring diameter at known focal lengths and plot it against them, and a straight line through the origin comes out whose slope is 2.44 lambda over d, and from the slope alone comes the diameter of an aperture of half a millimetre that no ruler could measure.",
        works:"The green laser of stated 532 nm sends its beam through the spatial filter, which cleans the wavefront, then through the circular aperture plate in its mount, where it diffracts, and the fitted lens gathers the diffracted light in its focal plane, where the screen stands, so the Airy pattern appears on its face: a bright central disc surrounded by the first black dark ring, then a weaker bright ring. The lens rack holds six lenses of stated focal lengths from 300 to 675 mm, and whenever you fit a longer lens the screen stands farther along the rail and the dark ring diameter grows in the same ratio. The aperture diameter itself is hidden and is never engraved on the plate.",
        moves:"Everything is by hand: the laser power at the bench switches in the side menu or the supply rocker in the scene, the lens fitted by tapping it on the lens rack or from the side menu or by dragging the screen carriage along the engraved rail to the station of its focal length, the two measuring markers dragged by hand on the screen face to the two sides of the first dark ring, and the apertures switched from the dock sample popover only. No sliders and no typed numbers anywhere.",
        steps:[
          "Choose an aperture from the dock sample popover: aperture A, B or C, with the stated laser wavelength 532 nm for all. Every aperture keeps its own preserved rows, fitted lens and marker positions exactly as you left them, its diameter hidden until the extraction, and completing any one aperture is enough.",
          "Switch the laser power on at the bench switches in the side menu or at the supply rocker in the scene until the Airy pattern with its rings stands on the screen face, for with no power there is no pattern and no recording.",
          "Fit the f equals 300 mm lens by tapping it on the lens rack, or drag the screen carriage along the rail to its station, so the screen stands in its focal plane. Drag the two measuring markers by hand until each stands on the heart of the first dark ring, the black ring directly surrounding the central disc, on its own side, read the magnified ruler to the nearest 0.02 mm, and record the ring diameter.",
          "Fit the longer lenses one by one: 375, then 450, 525, 600 and 675 mm, and at each focal length stand the markers again on the two sides of the first dark ring, which has grown with the focal length, and record its diameter. A row with a marker on the bright ring or off the dark ring, or a repeated focal length, is excluded with its cause written beside it by name.",
          "Complete six counted focal lengths including the longest, f equals 675 mm, for the wide span of focal lengths is what makes the slope of the line trustworthy, and measuring all six is what is required.",
          "Open the table with one tap from the tools rail to review every row with its focal length, its two marker positions, its ring diameter and its status, a second tap closing it. And if you recorded a row you do not want, delete it with the delete button beside it in the table.",
          "Open the graph and extraction panel: the points of the ring diameter D against the focal length f are drawn automatically from your rows, the best fit line through the origin has slope 2.44 lambda over the aperture diameter, and the extraction substitutes the stated values step by step to the aperture diameter in millimetres and its percentage error, then press the finish button."
        ],
        extract:"From your own numbers: the bench gathers your counted focal lengths for the aperture in use and plots the points of the first dark ring diameter D against the focal length f, each ring diameter being the distance between your two markers as you recorded them. The line passes through the origin because the diameter is directly proportional to f, and its slope is 2.44 lambda over the aperture diameter, so the bench substitutes the stated wavelength 532 nm in millimetres and the aperture diameter comes out in millimetres, compared with its true value by the percentage error. Only a row whose markers stood on the heart of the first dark ring at a focal length not counted before enters the extraction.",
        watch:"Common mistakes: measuring the ring radius in place of its diameter, bringing the aperture diameter out at twice its value. Using the single-slit factor 2.00 in place of the circular aperture factor 2.44, bringing the diameter out about 18 percent too small. Standing a marker on the first bright ring in place of the first dark ring, making the measured diameter too large. Thinking a larger aperture makes a larger disc, when the truth is the reverse: the smaller aperture diffracts the light more, so the Airy disc grows. And repeating a counted focal length in place of measuring new, widely spread focal lengths."
      }
    }
  }
});
Object.assign(EN_T,{"96":"Circular Aperture Diffraction: the Airy Pattern and the Aperture Diameter"});
Object.assign(EN_G,{"96":"Measure the diameter of the first dark Airy ring at several focal lengths: fit the stated rack lenses from 300 to 675 mm one by one or drag the screen carriage along the engraved rail to each focal station, drag the two measuring markers by hand to the two sides of the first dark ring on the screen face, and read the magnified ruler to 0.02 mm. Plot the ring diameter D against the focal length f, a line through the origin whose slope is 2.44 lambda over the aperture diameter, and extract the circular aperture diameter in millimetres from the slope. A stated green laser of 532 nm, a spatial filter and a circular aperture plate in its mount, the diameter of each of three apertures hidden, and completing any one aperture is enough."});
