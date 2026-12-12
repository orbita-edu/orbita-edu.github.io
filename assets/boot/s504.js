
"use strict";
/* =====================================================================
   Experiment 97: FRESNEL BIPRISM, THE WAVELENGTH OF
   SODIUM LIGHT BY DIVISION OF WAVEFRONT, sixth bench
   of the optics expansion 92-100, born to the current
   standard: the immersive room over a realistic bench
   (sodium discharge lamp and supply, slit, Fresnel
   biprism in its mount, convex displacement lens on its
   carriage dragged by hand between its two sharp
   positions, screen carriage dragged by hand along the
   engraved rail between the distance stations), the
   screen face with the interference fringes and the two
   measuring markers the student sets by hand across ten
   bright fringes, the magnified ruler read by eye, the
   glass side menu for the sample, the lamp power switch,
   the lens insertion and the screen station, no in-scene
   panels, and the table and graph as glass drawers. The
   bench code lives in labs/exp97.v1.js and is fetched on
   demand by the loader above; this descriptor and the
   theory entry below stay in the index like every other
   bench.
   Physics: division of wavefront. The biprism refracts
   the two halves of the wavefront from the slit into two
   overlapping beams, as if from two coherent virtual
   sources separated by d. The fringe width on a screen
   at distance L from the slit is beta = lambda L / d.
   The learner measures the width of ten bright fringes
   at several distances; the extraction plots beta
   against L, a straight line through the origin whose
   slope is lambda / d. The separation d itself is
   measured by the displacement lens method: with the
   screen fixed at L = 1000 mm a convex lens of stated
   f = 240 mm images the virtual sources sharply at two
   lens positions, giving image separations d1 and d2
   with d = sqrt(d1 d2), and the slope times d gives the
   wavelength in nanometres. At d = 0.50 mm the fringe
   widths are 0.707, 0.825, 0.942, 1.060, 1.178 and
   1.296 mm at L = 600 to 1100 mm.
   Three biprism samples with hidden virtual source
   separation near 0.40, 0.50 and 0.60 mm, each keeping
   its own preserved rows and positions; completing any
   one biprism satisfies the goal.
   Gates, each named on the row or the refusal: no
   fringes with the lamp off (recording refused), a
   marker not on the heart of a bright fringe, a span of
   nine or eleven fringes named as a miscount, crossed
   markers, a distance already counted, the lens stage
   refusing a screen not at L = 1000 mm, a blurred lens
   row away from the sharp positions, a marker off a
   slit image heart, and a sharp lens position already
   counted. Direct manipulation only: no sliders and no
   typed readings anywhere. The generator and the
   instrument granularity are constrained at build time
   so that a perfect learner always extracts within the
   standing 3.5 percent rule (see LAB_BIPR in the
   module: wavelength within 1.7 percent, and within
   1.3 percent with every marker displaced half a
   division).
   ===================================================================== */
Object.assign(LAB_DEFS,{
  97:{
    n:97,kind:"bench",
    formula:"\\beta = \\dfrac{\\lambda L}{d} \\qquad slope = \\dfrac{\\lambda}{d} \\qquad d = \\sqrt{d_1 d_2} \\qquad \\lambda = slope \\times d",
    init(session){
      session.bench={
        ix:1,power:false,tblOpen:false,
        samples:[0,1,2].map(function(i){return {ix0:i,L:600,mkL:-3.50,mkR:3.50,lmkL:-0.30,lmkR:0.30,selMk:"R",lensIn:false,lensX:300,runs:[],lensRuns:[]};})
      };
    },
    instructions:{
      ar:{
        aim:"قِس عرض هدب المنشور الثنائي عند مسافات مختلفة للشاشة واعثر على تباعد المصدرين الافتراضيين بعدسة. من الميل تستخرج الطول الموجي للضوء.",
        idea:"الفكرة أن منشور فرينل الثنائي يقسم جبهة الموجة الخارجة من الشق نصفين: كل نصف ينكسر في نصف المنشور فيبدو كأنه صادر من مصدر افتراضي، فيتكون مصدران افتراضيان متماسكان تباعدهما d، وحيث تتراكب الحزمتان على الشاشة تتداخل الموجتان فتصنعان هدبًا مضيئة ومظلمة عرض الواحدة β يساوي λL على d، حيث L مسافة الشاشة من الشق. فإذا قست عرض الهدبة عند مسافات معلومة ورسمته ضدها خرج خط مستقيم مار بالأصل ميله λ على d. ويبقى تباعد المصدرين نفسه: لا يُقاس بمسطرة لأنه افتراضي، بل بعدسة محدبة تُدخل بين المنشور والشاشة فتصوّر المصدرين الافتراضيين صورتين حقيقيتين على الشاشة عند موضعين حادين للعدسة، وتباعدا الصورتين d1 وd2 وسطهما الهندسي هو d نفسه.",
        works:"مصباح الصوديوم المعلن على لوحته 589 nm يضيء الشق، ويمر الضوء بمنشور فرينل الثنائي في حامله فينقسم نصفين متراكبين على الشاشة فتظهر هدب التداخل على وجهها. عربة الشاشة تنزلق على السكة المحفورة بين محطات المسافة من 600 إلى 1100 mm، وكلما بعدت الشاشة كبر عرض الهدبة بنفس النسبة. وعدسة الإزاحة المحدبة بعدها البؤري المعلن 240 mm تدخل على عربتها بين المنشور والشاشة في مرحلة العدسة والشاشة ثابتة عند L تساوي 1000 mm، فتصوّر المصدرين الافتراضيين صورتين للشق على وجه الشاشة تحتدان عند موضعين فقط للعدسة على السكة. تباعد المصدرين d نفسه مخفي ولا يُنقش على المنشور.",
        moves:"كل شيء بيدك: طاقة المصباح من مفاتيح المنصة في القائمة الجانبية أو مفتاح المصباح في المشهد، وعربة الشاشة تسحبها بيدك على السكة المحفورة بين محطات المسافة أو تختار المحطة من القائمة الجانبية، وعلامتا القياس تسحبهما بيدك على وجه الشاشة عبر عشر هدب مضيئة، وعدسة الإزاحة تُدخل وتُخرج من القائمة الجانبية وعربتها تسحبها بيدك على السكة بين موضعيها الحادين، والمناشير تُبدّل من قائمة العينات في الدوك فقط. لا منزلقات ولا كتابة أرقام في أي مكان.",
        steps:[
          "اختر منشورًا من قائمة العينات في الدوك: منشور أ أو ب أو ج، والطول الموجي المعلن على لوحة المصباح 589 nm للجميع. لكل منشور قياساته ومواضع شاشته وعدسته وعلاماته محفوظة كما تركتها، وتباعد مصدريه مخفي حتى الاستخراج، وإكمال أي منشور واحد يكفي.",
          "شغّل طاقة مصباح الصوديوم من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح في المشهد حتى تظهر هدب التداخل على وجه الشاشة، فمن غير طاقة لا هدب ولا تسجيل.",
          "اسحب عربة الشاشة على السكة إلى محطة L تساوي 600 mm أو اخترها من القائمة الجانبية. اسحب علامتي القياس بيدك حتى تقف كل واحدة على قلب هدبة مضيئة وبينهما عشر هدب بالضبط، وعدّ الهدب بينهما عدًّا صريحًا، واقرأ المسطرة المكبرة لأقرب 0.05 mm وسجّل عرض العشر هدب، فعرض الهدبة الواحدة هو العرض على عشرة.",
          "اسحب الشاشة إلى المسافات الأكبر واحدة واحدة: 700 ثم 800 ثم 900 ثم 1000 ثم 1100 mm، وعند كل مسافة أعد وضع العلامتين عبر عشر هدب مضيئة كبر عرضها مع المسافة وسجّل. قياس علامة خارج قلب هدبة مضيئة أو عدّ تسع هدب أو إحدى عشرة أو تكرار مسافة محسوبة يُستبعد وسببه مكتوب بجانبه باسمه.",
          "أكمل أربع مسافات محسوبة على الأقل منها الأطول L تساوي 1100 mm، فمدى المسافات الواسع هو ما يجعل ميل الخط جديرًا بالثقة، وقياس المسافات الست كلها أقوى.",
          "مرحلة العدسة: ضع الشاشة عند L تساوي 1000 mm وأدخل عدسة الإزاحة من القائمة الجانبية، واسحب عربة العدسة بيدك ببطء على السكة حتى تحتد صورتا الشق على وجه الشاشة أقصى حدة، وضع العلامتين على قلبي الصورتين واقرأ المسطرة المكبرة لأقرب 0.01 mm وسجّل تباعدهما d1، ثم حرّك العدسة إلى موضعها الحاد الثاني حيث يصغر التباعد بوضوح وقِس d2 وسجّل. قياس والعدسة بعيدة عن موضع حاد يُستبعد لضبابية الصورتين وسببه مكتوب بجانبه.",
          "افتح الجدول بضغطة من شريط الأدوات لمراجعة كل قياس بمسافته وموضعي علامتيه وعرض عشر هدبه وعرض هدبته وحالته، وقياسات العدسة بمواضعها وتباعداتها، واضغطة ثانية تقفله. ولو سجلت قياسًا لا تريده احذفه بزر الحذف بجانبه في الجدول.",
          "افتح لوحة الرسم والاستخراج: نقاط عرض الهدبة β ضد المسافة L مرسومة تلقائيًا من قياساتك، وخط أفضل مطابقة مار بالأصل ميله λ على d، والاستخراج يحسب d بالوسط الهندسي لجذر d1 في d2 ثم يعوّض خطوة خطوة حتى الطول الموجي بالنانومتر ونسبة خطئه عن المعلن، ثم اضغط زر الإنهاء."
        ],
        extract:"من أرقامك أنت: تجمع المنصة مسافاتك المحسوبة للمنشور قيد القياس وترسم نقاط عرض الهدبة β ضد المسافة L، وعرض كل هدبة هو المسافة بين علامتيك على عشر هدب كما سجلتهما. الخط يمر بالأصل لأن عرض الهدبة يتناسب طرديًا مع L، وميله هو λ على d. وتباعد المصدرين d من مرحلة العدسة: الجذر التربيعي لحاصل ضرب تباعدي صورتي الشق d1 في d2 عند موضعي العدسة الحادين، وهو الوسط الهندسي لا الحسابي، لأن تكبيري الموضعين مقلوب كل منهما للآخر فيختصر حاصل ضربهما إلى مربع d. فالطول الموجي هو الميل في d ويخرج بالمليمتر ثم يحوَّل إلى نانومتر ويُقارن بالمعلن 589 nm بنسبة الخطأ. لا يدخل الاستخراج إلا قياس وقفت علامتاه على هدبتين مضيئتين بينهما عشر هدب عند مسافة لم تُحسب من قبل، وتباعدا صورتين حادتين عند موضعي العدسة.",
        watch:"أخطاء شائعة: استعمال زاوية رأس المنشور مكان تباعد المصدرين الافتراضيين، فالقانون يحتاج d لا زاوية المنشور. وقياس هدبة واحدة مكان عشر هدب، فيكبر خطأ القراءة عشرة أضعاف نسبيًا. وحساب d وسطًا حسابيًا (d1 زائد d2) على اثنين مكان الوسط الهندسي جذر حاصل الضرب، فيخرج d أكبر من الحقيقي. وعدّ تسع هدب أو إحدى عشرة بين العلامتين. وتسجيل تباعد الصورتين والعدسة بعيدة عن موضعها الحاد فالصورتان ضبابيتان. والظن أن الهدب تكبر كلما قربت الشاشة، والحقيقة عكسها: عرض الهدبة يتناسب طرديًا مع المسافة."
      },
      en:{
        aim:"Measure the biprism fringe width at several screen distances and find the virtual source separation with a lens. From the slope you extract the wavelength of the light.",
        idea:"The idea is that the Fresnel biprism divides the wavefront leaving the slit in two: each half refracts in one half of the biprism and appears to come from a virtual source, making two coherent virtual sources separated by d, and where the two beams overlap on the screen the waves interfere and make bright and dark fringes whose width beta equals lambda L over d, where L is the screen distance from the slit. Measure the fringe width at known distances and plot it against them, and a straight line through the origin comes out whose slope is lambda over d. There remains the source separation itself: no ruler can measure it, for it is virtual, but a convex lens inserted between the biprism and the screen images the two virtual sources as two real images on the screen at two sharp lens positions, and the two image separations d1 and d2 have geometric mean d itself.",
        works:"The sodium lamp, stated 589 nm on its plate, lights the slit, and the light passes through the Fresnel biprism in its mount and divides into two overlapping halves on the screen, so the interference fringes appear on its face. The screen carriage slides along the engraved rail between the distance stations from 600 to 1100 mm, and the farther the screen the larger the fringe width in the same ratio. The convex displacement lens of stated focal length 240 mm is inserted on its carriage between the biprism and the screen in the lens stage, with the screen fixed at L equals 1000 mm, and images the two virtual sources as two slit images on the screen face that sharpen at only two lens positions on the rail. The source separation d itself is hidden and is never engraved on the biprism.",
        moves:"Everything is by hand: the lamp power at the bench switches in the side menu or the lamp switch in the scene, the screen carriage dragged by hand along the engraved rail between the distance stations or the station chosen in the side menu, the two measuring markers dragged by hand on the screen face across ten bright fringes, the displacement lens inserted and removed from the side menu and its carriage dragged by hand along the rail between its two sharp positions, and the biprisms switched from the dock sample popover only. No sliders and no typed numbers anywhere.",
        steps:[
          "Choose a biprism from the dock sample popover: biprism A, B or C, with the stated wavelength 589 nm on the lamp plate for all. Every biprism keeps its own preserved rows and screen, lens and marker positions exactly as you left them, its source separation hidden until the extraction, and completing any one biprism is enough.",
          "Switch the sodium lamp power on at the bench switches in the side menu or at the lamp switch in the scene until the interference fringes stand on the screen face, for with no power there are no fringes and no recording.",
          "Drag the screen carriage along the rail to the L equals 600 mm station or choose it in the side menu. Drag the two measuring markers by hand until each stands on the heart of a bright fringe with exactly ten fringes between them, counting the fringes between them explicitly, read the magnified ruler to the nearest 0.05 mm, and record the width of ten fringes, the fringe width being the width over ten.",
          "Drag the screen to the longer distances one by one: 700, then 800, 900, 1000 and 1100 mm, and at each distance stand the markers again across ten bright fringes, whose width has grown with the distance, and record. A row with a marker off the heart of a bright fringe, a count of nine or eleven fringes, or a repeated distance is excluded with its cause written beside it by name.",
          "Complete at least four counted distances including the longest, L equals 1100 mm, for the wide span of distances is what makes the slope of the line trustworthy, and measuring all six is stronger.",
          "The lens stage: stand the screen at L equals 1000 mm and insert the displacement lens from the side menu, drag the lens carriage by hand slowly along the rail until the two slit images on the screen face are at their sharpest, stand the markers on the hearts of the two images, read the magnified ruler to the nearest 0.01 mm, and record their separation d1, then move the lens to its second sharp position, where the separation is clearly smaller, and measure d2 and record. A row recorded with the lens away from a sharp position is excluded for blurred images, with its cause written beside it.",
          "Open the table with one tap from the tools rail to review every row with its distance, its two marker positions, its width of ten fringes, its fringe width and its status, and the lens rows with their positions and separations, a second tap closing it. And if you recorded a row you do not want, delete it with the delete button beside it in the table.",
          "Open the graph and extraction panel: the points of the fringe width beta against the distance L are drawn automatically from your rows, the best fit line through the origin has slope lambda over d, and the extraction computes d by the geometric mean, the square root of d1 times d2, then substitutes step by step to the wavelength in nanometres and its percentage error against the stated value, then press the finish button."
        ],
        extract:"From your own numbers: the bench gathers your counted distances for the biprism in use and plots the points of the fringe width beta against the distance L, each fringe width being the distance between your two markers across ten fringes as you recorded them. The line passes through the origin because the fringe width is directly proportional to L, and its slope is lambda over d. And the source separation d comes from the lens stage: the square root of the product of the two slit image separations d1 times d2 at the two sharp lens positions, the geometric mean and not the arithmetic, because the magnifications of the two positions are reciprocals of each other, so their product reduces to the square of d. The wavelength is then the slope times d, coming out in millimetres and converted to nanometres, compared with the stated 589 nm by the percentage error. Only a row whose markers stood on two bright fringes with ten fringes between them at a distance not counted before, and two sharp image separations at the two lens positions, enter the extraction.",
        watch:"Common mistakes: using the apex angle of the biprism in place of the virtual source separation, for the law needs d, not the prism angle. Measuring one fringe in place of ten fringes, making the reading error ten times larger in proportion. Computing d as the arithmetic mean (d1 plus d2) over two in place of the geometric mean, the square root of the product, bringing d out too large. Counting nine or eleven fringes between the markers. Recording the image separation with the lens away from its sharp position, so the images are blurred. And thinking the fringes grow as the screen comes closer, when the truth is the reverse: the fringe width is directly proportional to the distance."
      }
    }
  }
});
Object.assign(EN_T,{"97":"Fresnel Biprism: the Wavelength by Division of Wavefront"});
Object.assign(EN_G,{"97":"Measure the biprism fringe width at several screen distances and find the virtual source separation with a lens: drag the screen carriage along the engraved rail between the stations from 600 to 1100 mm, drag the two measuring markers by hand across ten bright fringes on the screen face, and read the magnified ruler to 0.05 mm. Then stand the screen at 1000 mm, insert the displacement lens of stated f = 240 mm, drag its carriage by hand to its two sharp positions, and measure the two slit image separations d1 and d2. Plot the fringe width beta against the distance L, a line through the origin whose slope is lambda over d, take d as the square root of d1 times d2, and extract the sodium wavelength in nanometres from the slope. A sodium lamp stated 589 nm, a slit and a Fresnel biprism in its mount, the virtual source separation of each of three biprisms hidden, and completing any one biprism is enough."});
