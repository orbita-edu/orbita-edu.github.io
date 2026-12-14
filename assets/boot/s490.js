
"use strict";
/* =====================================================================
   Experiment 95: NEWTON'S RINGS, RADIUS OF CURVATURE OF A
   PLANO-CONVEX LENS, fourth bench of the optics expansion
   92-100, born to the current standard: the immersive room
   over a realistic bench (sodium discharge lamp and
   supply, condenser lens, glass beam-splitter plate at
   45 degrees in its mount, plano-convex lens resting
   convex side down on a flat glass plate in a brass cell,
   travelling microscope on a horizontal rail), the
   eyepiece ring field with the crosshair the student
   drives by hand across each dark ring diameter, the
   magnified scale and vernier read by eye to 0.01 mm, the
   glass side menu for the sample and lamp power switch,
   no in-scene panels, and the table and graph as glass
   drawers. The bench code lives in labs/exp95.v1.js and
   is fetched on demand by the loader above; this
   descriptor and the theory entry below stay in the index
   like every other bench.
   Physics: division of amplitude, thin film of varying
   thickness. The air film between the convex surface and
   the flat plate thickens with the square of the distance
   from the contact point, and the reflected dark rings
   stand where 2t = m lambda, so D squared = 4 m lambda R
   plus a contact constant. The learner drives the
   travelling microscope crosshair to the left and right
   sides of each dark ring, records the two vernier
   readings, and the diameter is their difference; the
   extraction plots D squared against ring order m with a
   free intercept absorbing the imperfect contact, and
   the slope 4 lambda R gives the radius of curvature.
   At R = 1 m the slope is 2.356 mm squared per order.
   Three lens samples with hidden radius near 0.80, 1.00
   and 1.20 m, each keeping its own preserved rows,
   carriage position and pending reading; completing any
   one lens satisfies the goal.
   Gates, each named on the row or the refusal: no rings
   with the lamp off (recording refused), crosshair not
   on a dark ring centre, crosshair on a bright ring,
   left and right readings swapped, a ring recorded out
   of the increasing order, the right reading on a
   different ring than the left, and rings inside m = 4
   or beyond m = 25. Direct manipulation only: no sliders
   and no typed readings anywhere. The generator and the
   instrument granularity are constrained at build time so
   that a perfect learner always extracts within the
   standing 3.5 percent rule (see LAB_NEWT in the module:
   radius within 0.34 percent, and within 1.01 percent
   with every setting displaced 0.02 mm).
   ===================================================================== */
Object.assign(LAB_DEFS,{
  95:{
    n:95,kind:"bench",
    formula:"2t = m\\lambda \\qquad D^{2} = 4m\\lambda R + c \\qquad slope = 4\\lambda R \\qquad R = \\dfrac{slope}{4\\lambda}",
    init(session){
      session.bench={
        ix:1,power:false,tblOpen:false,
        samples:[0,1,2].map(function(i){return {ix0:i,x:-2.40,pending:null,runs:[]};})
      };
    },
    instructions:{
      ar:{
        aim:"قِس أقطار حلقات نيوتن المظلمة بالمجهر المتحرك. من ميل مربع القطر ضد رتبة الحلقة تستخرج نصف قطر انحناء العدسة.",
        idea:"الفكرة أن طبقة هواء رقيقة محصورة بين سطح العدسة المحدب واللوح الزجاجي المستوي، سمكها صفر عند نقطة التلامس ويكبر كمربع البعد عنها. الضوء المنعكس من سطحي الطبقة يتداخل، فينطفئ حيث يحقق السمك 2t تساوي mλ، فتظهر حلقات مظلمة متحدة المركز. مربع قطر كل حلقة مظلمة يزيد بمقدار ثابت 4λR عند كل رتبة إلى الخارج، فميل خط D² ضد m يكشف نصف قطر انحناء يقارب المتر من أقطار بالمليمترات، ومقطع الخط الحر يمتص فجوة التلامس الصغيرة فلا يفسد الميل.",
        works:"مصباح الصوديوم المعلن 589 nm يرسل ضوءه عبر العدسة المكثفة إلى اللوح الزجاجي عند 45 درجة فينعكس إلى أسفل على العدسة المحدبة المستوية الراقدة على اللوح المستوي في خليتها النحاسية، وضوء الحلقات يصعد عبر اللوح إلى المجهر المتحرك فوقه. تسحب عربة المجهر بيدك حتى يقف الصليب على يسار الحلقة المظلمة وتسجل قراءة الورنية، ثم على يمين الحلقة نفسها وتسجل القراءة الثانية، فالقطر هو الفرق بين القراءتين، وترسم D² ضد رتبة الحلقة m فيخرج خط مستقيم ميله 4λR ومنه نصف قطر الانحناء.",
        moves:"كل شيء بيدك: طاقة مصباح الصوديوم من مفاتيح المنصة في القائمة الجانبية أو مفتاح المصباح في المشهد، وعربة المجهر المتحرك تُسحب عبر الحلقات في منظر العينية أو من سكتها فوق اللوح، والقراءتان اليسرى واليمنى تُقرآن بعينك على الورنية المكبرة لأقرب 0.01 mm، والعدسة تتبدل من قائمة العينات في الدوك وحده.",
        steps:[
          "اختر عدسة من قائمة العينات في الدوك: عدسة أ أو ب أو ج، والطول الموجي المعلن لمصباح الصوديوم 589 nm للجميع. لكل عدسة قياساتها وموضع عربتها وقراءتها المعلقة المحفوظة وحدها، ونصف قطر انحنائها مخفي حتى الاستخراج، وإكمال أي عدسة واحدة يكفي.",
          "شغّل طاقة مصباح الصوديوم من مفاتيح المنصة في القائمة الجانبية أو من مفتاح المصباح في المشهد حتى تظهر الحلقات المظلمة متحدة المركز في منظر العينية، فبلا طاقة لا حلقات والتسجيل مرفوض ويُسمّى سببه.",
          "عدّ الحلقات المظلمة من المركز إلى الخارج: أول حلقة مظلمة حول البقعة المركزية هي m تساوي 1، وابدأ القياس من m تساوي 5. اسحب عربة المجهر بيدك حتى يقف الصليب على قلب الحلقة من يسارها تمامًا، واقرأ الورنية المكبرة لأقرب 0.01 mm، وسجّل القراءة اليسرى.",
          "اسحب العربة عبر المركز حتى يقف الصليب على يمين الحلقة نفسها تمامًا، بعدّ الحلقات من المركز في الاتجاه الثاني للتأكد أنها الحلقة نفسها، واقرأ الورنية وسجّل القراءة اليمنى، فيحسب الجدول القطر فرقًا بين قراءتيك ومربعه.",
          "كرر كل ثالث حلقة إلى الخارج: m تساوي 8 ثم 11 ثم 14 ثم 17 ثم 20 ثم 23، حتى ست حلقات محسوبة على الأقل بمدى رتب أربع عشرة على الأقل. قياس صليبه لا يقف على حلقة مظلمة، أو على حلقة مضيئة، أو قراءتاه مقلوبتان أو على حلقتين مختلفتين، أو خارج ترتيب الرتب المتزايد، يُستبعد ويُسمّى سببه.",
          "افتح الجدول بضغطة من شريط الأدوات لمراجعة كل قياس بقراءتيه وقطره ومربعه وحالته، واضغطة ثانية تقفله. ولو سجلت قراءة يسرى ثم أردت التراجع عنها، إلغاؤها من القائمة الجانبية.",
          "افتح لوحة الرسم والاستخراج: نقاط D² ضد m من حلقاتك المحسوبة مرسومة تلقائيًا، وخط أفضل مطابقة بمقطع حر يمتص فجوة التلامس، وخطوات الاستخراج بأرقامك: المجاميع والميل والمقطع والتعويض بالمعلن λ حتى نصف قطر الانحناء R بالمتر، ثم قارن بالقيمة الحقيقية واضغط زر الإنهاء."
        ],
        extract:"من أرقامك أنت: تجمع المنصة حلقاتك المظلمة المحسوبة للعدسة قيد القياس وترسم نقاط D² ضد رتبة الحلقة m، وقطر كل حلقة فرق قراءتي الورنية اللتين سجلتهما بيدك على جانبيها. خط أفضل مطابقة بمقطع حر، لأن فجوة التلامس الصغيرة بين العدسة واللوح تضيف ثابتًا إلى D² يمتصه المقطع ولا يمس الميل، وميل الخط من مجاميع نقاطك وهو 4λR، فنصف قطر الانحناء R يساوي الميل على 4λ بالطول الموجي المعلن 589 nm.",
        watch:"أخطاء شائعة: قياس نصف القطر مكان القطر، فيخرج R ربع قيمته. وفرض الخط مارًا بالأصل رغم فجوة التلامس، فينحاز الميل. وعدّ الحلقات المضيئة بقانون المظلمة، أو الخطأ في العدّ من المركز فينزاح كل ترتيب. ووضع الصليب على حافة الحلقة المظلمة لا على قلبها الأظلم. وقراءة الورنية من المقياس الرئيسي وحده ونسيان خط التطابق الذي يعطي جزء المئة من المليمتر."
      },
      en:{
        aim:"Measure the diameters of Newton's dark rings with the travelling microscope. From the slope of diameter squared against ring order you extract the radius of curvature of the lens.",
        idea:"The idea is that a thin air film is trapped between the convex surface of the lens and the flat glass plate, its thickness zero at the contact point and growing as the square of the distance from it. The light reflected from the two surfaces of the film interferes and is extinguished where the thickness satisfies 2t equals m lambda, so concentric dark rings appear. The diameter squared of each dark ring grows by the fixed step 4 lambda R at every order outward, so the slope of the line of D squared against m reveals a radius of curvature near a metre from diameters of millimetres, and the free intercept of the line absorbs the small contact gap so it never spoils the slope.",
        works:"The sodium lamp of stated 589 nm sends its light through the condenser lens onto the glass plate at 45 degrees, which reflects it down onto the plano-convex lens resting on the flat plate in its brass cell, and the ring light rises back through the plate into the travelling microscope above it. You drag the microscope carriage by hand until the crosshair stands on the left side of a dark ring and record the vernier reading, then on the right side of the same ring and record the second reading, the diameter being the difference of the two readings, and you plot D squared against the ring order m, obtaining a straight line whose slope is 4 lambda R and from it the radius of curvature.",
        moves:"Everything is by hand: the sodium lamp power at the bench switches in the side menu or the lamp switch in the scene, the travelling microscope carriage dragged across the rings in the eyepiece field or from its rail above the plate, the left and right readings read by eye on the magnified vernier to the nearest 0.01 mm, and the lens switched from the dock sample popover only.",
        steps:[
          "Choose a lens from the dock sample popover: lens A, B or C, with the stated sodium wavelength 589 nm for all. Every lens keeps its own preserved rows, carriage position and pending reading, its radius of curvature is hidden until the extraction, and completing any one lens is enough.",
          "Switch the sodium lamp power on at the bench switches in the side menu or at the lamp switch in the scene until the concentric dark rings stand in the eyepiece field, for with no power there are no rings and recording is refused with its cause named.",
          "Count the dark rings from the centre outward: the first dark ring around the central spot is m equals 1, and begin measuring at m equals 5. Drag the microscope carriage by hand until the crosshair stands exactly on the heart of the ring on its left side, read the magnified vernier to the nearest 0.01 mm, and record the left reading.",
          "Drag the carriage across the centre until the crosshair stands exactly on the right side of the same ring, counting the rings from the centre in the second direction to be sure it is the same ring, read the vernier and record the right reading, and the table computes the diameter as the difference of your two readings and its square.",
          "Repeat every third ring outward: m equals 8, then 11, 14, 17, 20 and 23, to at least six counted rings spanning at least fourteen orders. A row whose crosshair does not stand on a dark ring, or stands on a bright ring, or whose readings are swapped or stand on two different rings, or which leaves the increasing order, is excluded with its cause named.",
          "Open the table with one tap from the tools rail to review every row with its two readings, its diameter, its square and its status, a second tap closing it. And if you recorded a left reading and want to take it back, cancelling it lives in the side menu.",
          "Open the graph and extraction panel: the points of D squared against m from your counted rings are drawn automatically, the best fit line carries a free intercept absorbing the contact gap, and the extraction steps carry your numbers: the sums, the slope, the intercept, and the substitution of the stated lambda up to the radius of curvature R in metres, then compare with the true value and press the finish button."
        ],
        extract:"From your own numbers: the bench gathers your counted dark rings for the lens in use and plots the points of D squared against the ring order m, each ring diameter being the difference of the two vernier readings you recorded by hand on its two sides. The best fit line carries a free intercept, because the small contact gap between the lens and the plate adds a constant to D squared that the intercept absorbs without touching the slope, and the slope of the line from the sums of your points is 4 lambda R, so the radius of curvature R equals the slope over 4 lambda at the stated wavelength 589 nm.",
        watch:"Common mistakes: measuring the radius in place of the diameter, bringing R out at a quarter of its value. Forcing the line through the origin despite the contact gap, biasing the slope. Counting the bright rings with the dark-ring law, or miscounting from the centre so every order shifts. Standing the crosshair on the edge of the dark ring instead of its darkest heart. And reading the vernier from the main scale alone, forgetting the coincidence line that gives the hundredth of a millimetre."
      }
    }
  }
});
Object.assign(EN_T,{"95":"Newton's Rings: Radius of Curvature of the Lens"});
Object.assign(EN_G,{"95":"Measure the diameters of Newton's dark rings with the travelling microscope crosshair driven by hand to the left and right sides of each ring, reading the vernier to 0.01 mm, and extract the radius of curvature of the lens from the slope of diameter squared against ring order, the free intercept absorbing the contact gap, completing any one of the three lenses at the stated sodium wavelength 589 nm."});
