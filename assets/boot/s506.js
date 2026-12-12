
"use strict";
/* =====================================================================
   Experiment 98: LLOYD'S MIRROR, THE WAVELENGTH OF GREEN
   LASER LIGHT BY DIVISION OF WAVEFRONT, seventh bench of
   the optics expansion 92-100, born to the current
   standard: the immersive room over a realistic bench
   (green laser and supply, slit source on its height post
   just above the front-surface mirror lying flat on the
   optical table, height gauge whose jaw the student drags
   by hand to the source line, screen carriage dragged by
   hand along the engraved rail between the distance
   stations), the screen face with the horizontal
   interference fringes dark at the mirror contact line
   and the two measuring markers the student sets by hand
   across twenty bright fringes, the magnified ruler read
   by eye, the glass side menu for the sample, the laser
   power switch, the height gauge, the screen station and
   the contact verdict, no in-scene panels, and the table
   and graph as glass drawers. The bench code lives in
   labs/exp98.v1.js and is fetched on demand by the loader
   above; this descriptor and the theory entry below stay
   in the index like every other bench.
   Physics: division of wavefront. The direct beam from
   the slit source and the beam reflected at grazing
   incidence from the front surface overlap on the screen
   as if from two coherent sources 2h apart, the real
   source h above the mirror and its virtual image h
   below it. The fringe width on a screen at distance L
   from the source is beta = lambda L / (2h). The learner
   measures the width of twenty bright fringes at several
   distances; the extraction plots beta against L, a
   straight line through the origin whose slope is
   lambda / (2h). The height h itself is read three times
   on the height gauge vernier and averaged, the mandatory
   triple-read gate of the design spec, and the slope
   times 2h gives the wavelength in nanometres. At
   h = 0.50 mm the fringe widths are 0.319, 0.372, 0.426,
   0.479, 0.532 and 0.585 mm at L = 600 to 1100 mm. The
   zero-order fringe at the mirror contact line is dark,
   the phase change of pi on reflection, recorded as a
   guided verdict.
   Three source-height cards with hidden true height near
   the nominal 0.40, 0.50 and 0.70 mm, each keeping its
   own preserved rows and positions; completing any one
   card satisfies the goal.
   Gates, each named on the row or the refusal: no fringes
   with the laser off (recording refused), a marker not on
   the heart of a bright fringe, a span of nineteen or
   twenty-one fringes named as a miscount, crossed
   markers, a distance already counted, a gauge jaw on
   the mirror surface (h = 0, the source touching the
   mirror), a jaw off the source line, fewer than three
   counted height readings, and the contact verdict not
   recorded dark. Direct manipulation only: no sliders
   and no typed readings anywhere. The generator and the
   instrument granularity are constrained at build time so
   that a perfect learner always extracts within the
   standing 3.5 percent rule (see LAB_LLOY in the module:
   wavelength within 1.9 percent over a 200-seed scatter
   audit).
   ===================================================================== */
Object.assign(LAB_DEFS,{
  98:{
    n:98,kind:"bench",
    formula:"\\beta = \\dfrac{\\lambda L}{2h} \\qquad slope = \\dfrac{\\lambda}{2h} \\qquad h = \\dfrac{h_1+h_2+h_3}{3} \\qquad \\lambda = slope \\times 2h",
    init(session){
      session.bench={
        ix:1,power:false,tblOpen:false,
        samples:[0,1,2].map(function(i){return {ix0:i,L:600,mkB:1.00,mkT:8.00,jaw:0.30,selMk:"T",gaugeIn:false,verdict:null,runs:[],hRuns:[]};})
      };
    },
    instructions:{
      ar:{
        aim:"قِس عرض هدب مرآة لويد عند مسافات مختلفة للشاشة. من الميل، مع ارتفاع المصدر، تستخرج الطول الموجي وتتحقق من الهدبة المظلمة عند التلامس.",
        idea:"الفكرة أن مرآة لويد تصنع من مصدر واحد مصدرين متماسكين بتقسيم جبهة الموجة: شق مضيء يقف على ارتفاع صغير h فوق سطح أمامي مستوٍ لمرآة، فالحزمة المباشرة منه والحزمة المنعكسة عن المرآة بزاوية رعي تتراكبان على الشاشة كأنهما صادرتان من مصدرين، حقيقي فوق المرآة وافتراضي صورتها تحتها، تباعدهما 2h. وحيث تتراكب الحزمتان تتداخل الموجتان فتصنعان هدبًا أفقية مضيئة ومظلمة عرض الواحدة β يساوي λL على 2h، حيث L مسافة الشاشة من المصدر. فإذا قست عرض الهدبة عند مسافات معلومة ورسمته ضدها خرج خط مستقيم مار بالأصل ميله λ على 2h. ويبقى ارتفاع المصدر نفسه: يُقرأ بمقياس ارتفاع فيرنيه ثلاث مرات ويؤخذ متوسطها، لأن قراءة واحدة عند ارتفاع بجزء من المليمتر تخاطر بنحو 2.5 بالمئة من h وحده. وعند خط تلامس المرآة الهدبة الصفرية مظلمة لا مضيئة، لأن الانعكاس عن السطح الأمامي يقلب طور الموجة نصف دورة.",
        works:"الليزر الأخضر المعلن على لوحته 532 nm يضيء شق المصدر الواقف على عمود ارتفاعه فوق الطرف القريب من مرآة لويد، وهي مرآة سطحها العاكس أمامي مستوٍ على الطاولة البصرية فلا انكسار في زجاج قبل الانعكاس. الحزمة المباشرة والحزمة المنعكسة بزاوية رعي تتراكبان على الشاشة فتظهر الهدب الأفقية على وجهها مظلمة عند خط التلامس أسفله. عربة الشاشة تنزلق على السكة المحفورة بين محطات المسافة من 600 إلى 1100 mm، وكلما بعدت الشاشة كبر عرض الهدبة بنفس النسبة. ومقياس الارتفاع بجانب المصدر فكه ينزلق على عموده المدرج وفيرنيه يُقرأ مكبرًا لأقرب 0.01 mm. ارتفاع كل بطاقة الحقيقي مخفي قرب قيمتها الاسمية ولا يُنقش على البطاقة.",
        moves:"كل شيء بيدك: طاقة الليزر من مفاتيح المنصة في القائمة الجانبية أو مفتاح الليزر في المشهد، وعربة الشاشة تسحبها بيدك على السكة المحفورة بين محطات المسافة أو تختار المحطة من القائمة الجانبية، وعلامتا القياس تسحبهما بيدك على وجه الشاشة عبر عشرين هدبة مضيئة، ومقياس الارتفاع يُرفع ويُعاد من القائمة الجانبية وفكه وطوقه تسحبهما بيدك إلى خط المصدر، وحكمك على هدبة التلامس تسجله من القائمة الجانبية، والبطاقات تُبدّل من قائمة العينات في الدوك فقط. لا منزلقات ولا كتابة أرقام في أي مكان.",
        steps:[
          "اختر بطاقة ارتفاع من قائمة العينات في الدوك: بطاقة أ أو ب أو ج، ارتفاعها الاسمي 0.40 أو 0.50 أو 0.70 mm والطول الموجي المعلن على لوحة الليزر 532 nm للجميع. لكل بطاقة قياساتها ومواضع شاشتها وفكها وعلاماتها وحكمها محفوظة كما تركتها، وارتفاعها الحقيقي مخفي حتى الاستخراج، وإكمال أي بطاقة واحدة يكفي.",
          "شغّل طاقة الليزر الأخضر من مفاتيح المنصة في القائمة الجانبية أو من مفتاح الليزر في المشهد حتى تظهر الهدب الأفقية على وجه الشاشة، فمن غير طاقة لا هدب ولا تسجيل. وانظر أسفل وجه الشاشة عند خط تلامس المرآة: الهدبة الصفرية هناك مظلمة، وسجّل حكمك عليها من القائمة الجانبية.",
          "اسحب عربة الشاشة على السكة إلى محطة L تساوي 600 mm أو اخترها من القائمة الجانبية. اسحب علامتي القياس بيدك حتى تقف كل واحدة على قلب هدبة مضيئة وبينهما عشرون هدبة بالضبط، وعدّ الهدب بينهما عدًّا صريحًا، واقرأ المسطرة المكبرة لأقرب 0.05 mm وسجّل عرض العشرين هدبة، فعرض الهدبة الواحدة هو العرض على عشرين.",
          "اسحب الشاشة إلى المسافات الأكبر واحدة واحدة: 700 ثم 800 ثم 900 ثم 1000 ثم 1100 mm، وعند كل مسافة أعد وضع العلامتين عبر عشرين هدبة مضيئة كبر عرضها مع المسافة وسجّل. قياس علامة خارج قلب هدبة مضيئة أو عدّ تسع عشرة هدبة أو إحدى وعشرين أو تكرار مسافة محسوبة يُستبعد وسببه مكتوب بجانبه باسمه.",
          "أكمل أربع مسافات محسوبة على الأقل منها الأطول L تساوي 1100 mm، فمدى المسافات الواسع هو ما يجعل ميل الخط جديرًا بالثقة، وقياس المسافات الست كلها أقوى.",
          "مرحلة الارتفاع: ارفع مقياس الارتفاع من القائمة الجانبية، واسحب فكه بيدك حتى يقف على خط المصدر فوق سطح المرآة الأمامي، واقرأ الفيرنيه المكبر لأقرب 0.01 mm وسجّل، ثم أعد إجلاس الفك بعيدًا عن الخط ورجّعه إليه وسجّل من جديد، حتى ثلاث قراءات محسوبة على الأقل ومتوسطها هو h. قراءة والفك على سطح المرآة كأن المصدر يلامسها أو خارج خط المصدر تُستبعد وسببها مكتوب بجانبها، والاستخراج لا يفتح قبل ثلاث قراءات محسوبة.",
          "افتح الجدول بضغطة من شريط الأدوات لمراجعة كل قياس بمسافته وموضعي علامتيه وعرض عشرين هدبته وعرض هدبته وحالته، وقراءات الارتفاع ومتوسطها، واضغطة ثانية تقفله. ولو سجلت قياسًا لا تريده احذفه بزر الحذف بجانبه في الجدول.",
          "افتح لوحة الرسم والاستخراج: نقاط عرض الهدبة β ضد المسافة L مرسومة تلقائيًا من قياساتك، وخط أفضل مطابقة مار بالأصل ميله λ على 2h، والاستخراج يحسب h بمتوسط قراءاتك الثلاث ثم يعوّض خطوة خطوة حتى الطول الموجي بالنانومتر ونسبة خطئه عن المعلن، ثم اضغط زر الإنهاء."
        ],
        extract:"من أرقامك أنت: تجمع المنصة مسافاتك المحسوبة للبطاقة قيد القياس وترسم نقاط عرض الهدبة β ضد المسافة L، وعرض كل هدبة هو المسافة بين علامتيك على عشرين هدبة كما سجلتهما. الخط يمر بالأصل لأن عرض الهدبة يتناسب طرديًا مع L، وميله هو λ على 2h لأن المصدران الحقيقي والافتراضي على بعد 2h لا h. وارتفاع المصدر h هو متوسط قراءاتك الثلاث المحسوبة على فيرنيه مقياس الارتفاع، لا قراءة واحدة، لأن قراءة واحدة عند ارتفاع صغير تخاطر بنحو 2.5 بالمئة من h وحده والمتوسط يخفف خطأ الإجلاس والقراءة. فالطول الموجي هو الميل في 2h ويخرج بالمليمتر ثم يحوَّل إلى نانومتر ويُقارن بالمعلن 532 nm بنسبة الخطأ. لا يدخل الاستخراج إلا قياس وقفت علامتاه على هدبتين مضيئتين بينهما عشرون هدبة عند مسافة لم تُحسب من قبل، وثلاث قراءات ارتفاع وقف الفك فيها على خط المصدر، وحكم التلامس مظلمة مسجلًا.",
        watch:"أخطاء شائعة: استعمال h مكان 2h في القانون، فالمصدران الحقيقي والافتراضي على بعد ضعف الارتفاع، ونسيان عامل الاثنين ينصّف الطول الموجي. وتوقع هدبة صفرية مضيئة عند التلامس كما في شقي يونج، والحقيقة أنها مظلمة لانقلاب الطور عند الانعكاس. وقياس هدبة واحدة مكان عشرين هدبة، فيكبر خطأ القراءة عشرين ضعفًا نسبيًا. والاكتفاء بقراءة ارتفاع واحدة مكان ثلاث ومتوسطها. وعدّ تسع عشرة هدبة أو إحدى وعشرين بين العلامتين. وقياس الهدب خارج منطقة تراكب الحزمتين حيث لا تداخل. والظن أن الهدب تكبر كلما قربت الشاشة، والحقيقة عكسها: عرض الهدبة يتناسب طرديًا مع المسافة."
      },
      en:{
        aim:"Measure the Lloyd's mirror fringe width at several screen distances. From the slope, with the source height, you extract the wavelength and check the dark fringe at contact.",
        idea:"The idea is that Lloyd's mirror makes two coherent sources from one source by division of wavefront: an illuminated slit stands at a small height h above the flat front surface of a mirror, so the direct beam from it and the beam reflected from the mirror at grazing incidence overlap on the screen as if from two sources, a real one above the mirror and its virtual image below it, standing 2h apart. Where the two beams overlap the waves interfere and make horizontal bright and dark fringes whose width beta equals lambda L over 2h, where L is the screen distance from the source. Measure the fringe width at known distances and plot it against them, and a straight line through the origin comes out whose slope is lambda over 2h. There remains the source height itself: it is read three times on the vernier of a height gauge and averaged, because a single reading at a height of a fraction of a millimetre risks about 2.5 percent from h alone. And at the mirror contact line the zero-order fringe is dark, not bright, because reflection from the front surface flips the phase of the wave by half a cycle.",
        works:"The green laser, stated 532 nm on its plate, lights the slit source standing on its height post above the near edge of Lloyd's mirror, a mirror whose reflecting face is a flat front surface on the optical table, so no refraction in glass comes before the reflection. The direct beam and the beam reflected at grazing incidence overlap on the screen, so the horizontal fringes appear on its face, dark at the contact line at its foot. The screen carriage slides along the engraved rail between the distance stations from 600 to 1100 mm, and the farther the screen the larger the fringe width in the same ratio. And the height gauge beside the source has a jaw sliding on its graduated post, its vernier read magnified to the nearest 0.01 mm. The true height of each card is hidden near its nominal value and is never engraved on the card.",
        moves:"Everything is by hand: the laser power at the bench switches in the side menu or the laser switch in the scene, the screen carriage dragged by hand along the engraved rail between the distance stations or the station chosen in the side menu, the two measuring markers dragged by hand on the screen face across twenty bright fringes, the height gauge raised and put away from the side menu and its jaw and collar dragged by hand to the source line, your verdict on the contact fringe recorded from the side menu, and the cards switched from the dock sample popover only. No sliders and no typed numbers anywhere.",
        steps:[
          "Choose a height card from the dock sample popover: card A, B or C, of nominal height 0.40, 0.50 or 0.70 mm, with the stated wavelength 532 nm on the laser plate for all. Every card keeps its own preserved rows and screen, jaw and marker positions and verdict exactly as you left them, its true height hidden until the extraction, and completing any one card is enough.",
          "Switch the green laser power on at the bench switches in the side menu or at the laser switch in the scene until the horizontal fringes stand on the screen face, for with no power there are no fringes and no recording. And look at the foot of the screen face at the mirror contact line: the zero-order fringe there is dark, and record your verdict on it from the side menu.",
          "Drag the screen carriage along the rail to the L equals 600 mm station or choose it in the side menu. Drag the two measuring markers by hand until each stands on the heart of a bright fringe with exactly twenty fringes between them, counting the fringes between them explicitly, read the magnified ruler to the nearest 0.05 mm, and record the width of twenty fringes, the fringe width being the width over twenty.",
          "Drag the screen to the longer distances one by one: 700, then 800, 900, 1000 and 1100 mm, and at each distance stand the markers again across twenty bright fringes, whose width has grown with the distance, and record. A row with a marker off the heart of a bright fringe, a count of nineteen or twenty-one fringes, or a repeated distance is excluded with its cause written beside it by name.",
          "Complete at least four counted distances including the longest, L equals 1100 mm, for the wide span of distances is what makes the slope of the line trustworthy, and measuring all six is stronger.",
          "The height stage: raise the height gauge from the side menu, drag its jaw by hand until it stands on the source line above the front surface of the mirror, read the magnified vernier to the nearest 0.01 mm and record, then re-seat the jaw away from the line and bring it back and record again, to at least three counted readings whose mean is h. A reading with the jaw on the mirror surface, as if the source touched it, or off the source line is excluded with its cause written beside it, and the extraction does not open before three counted readings.",
          "Open the table with one tap from the tools rail to review every row with its distance, its two marker positions, its width of twenty fringes, its fringe width and its status, and the height readings and their mean, a second tap closing it. And if you recorded a row you do not want, delete it with the delete button beside it in the table.",
          "Open the graph and extraction panel: the points of the fringe width beta against the distance L are drawn automatically from your rows, the best fit line through the origin has slope lambda over 2h, and the extraction computes h as the mean of your three readings, then substitutes step by step to the wavelength in nanometres and its percentage error against the stated value, then press the finish button."
        ],
        extract:"From your own numbers: the bench gathers your counted distances for the card in use and plots the points of the fringe width beta against the distance L, each fringe width being the distance between your two markers across twenty fringes as you recorded them. The line passes through the origin because the fringe width is directly proportional to L, and its slope is lambda over 2h, because the real and virtual sources stand 2h apart, not h. And the source height h is the mean of your three counted readings on the height gauge vernier, not a single reading, because a single reading at so small a height risks about 2.5 percent from h alone and the mean softens the seating and reading error. The wavelength is then the slope times 2h, coming out in millimetres and converted to nanometres, compared with the stated 532 nm by the percentage error. Only a row whose markers stood on two bright fringes with twenty fringes between them at a distance not counted before, three height readings with the jaw on the source line, and the dark contact verdict recorded enter the extraction.",
        watch:"Common mistakes: using h in place of 2h in the law, for the real and virtual sources stand twice the height apart, and forgetting the factor of two halves the wavelength. Expecting a bright zero-order fringe at contact as in Young's slits, when in truth it is dark for the phase flip on reflection. Measuring one fringe in place of twenty fringes, making the reading error twenty times larger in proportion. Settling for a single height reading in place of three and their mean. Counting nineteen or twenty-one fringes between the markers. Measuring the fringes outside the overlap region of the two beams, where there is no interference. And thinking the fringes grow as the screen comes closer, when the truth is that the fringe width is directly proportional to the distance."
      }
    }
  }
});
Object.assign(EN_T,{"98":"Lloyd's Mirror: the Wavelength by Division of Wavefront"});
Object.assign(EN_G,{"98":"Measure the Lloyd's mirror fringe width at several screen distances: drag the screen carriage along the engraved rail between the stations from 600 to 1100 mm, drag the two measuring markers by hand across twenty horizontal bright fringes on the screen face, read the magnified ruler to 0.05 mm, and notice the dark fringe at the mirror contact line and record your verdict on it. Then raise the height gauge, drag its jaw by hand to the source line above the front surface of the mirror, and read the source height h three times on the vernier to 0.01 mm and average them, for a single reading at so small a height risks about 2.5 percent. Plot the fringe width beta against the distance L, a line through the origin whose slope is lambda over 2h, and extract the green laser wavelength in nanometres from the slope times twice the mean height. A green laser stated 532 nm and a slit source above a flat front-surface mirror on an optical table, the height of each of three cards hidden near its nominal value, and completing any one card is enough."});
