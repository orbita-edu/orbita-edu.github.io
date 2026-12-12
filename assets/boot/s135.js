
"use strict";
/* ---------- Batch 48 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 87: THE POLARIMETER, the optical activity of a
     sugar solution, rebuilt to the flagship paradigm in
     Optics Round O7. A sugar solution is optically active:
     its chiral molecules rotate the plane of polarized light
     by an angle alpha equal to the specific rotation times
     the tube length times the concentration. The learner
     first fills the tube with distilled water, hunts the
     darkest field by rotating the analyser by hand (the
     field brightness follows the Malus law live), and
     records the zero angle, which the record button fixes
     from the standing analyser position itself, the very
     position the magnified circular scale and its vernier
     draw (least count 0.1 degree, and the angle is shown
     digitally nowhere); then for each sugar concentration
     chosen from the prepared flasks (0.05 to 0.30 g/mL) the
     tube is filled by tapping the flask in the scene, the
     new darkest field is hunted, and the analyser position
     is recorded, so each run gives alpha as the recorded
     position minus the recorded water zero. The extraction
     plots alpha against c from the learner's own runs: the
     points follow the straight line through the origin
     whose slope is the specific rotation times l, and the
     specific rotation is the slope divided by l, compared
     with the accepted value of sucrose, +66.5 degrees per
     (dm x g/mL), hidden until the extraction. The gates are
     stated on the bench: recording the zero is refused
     while the field stands off its darkest point beyond
     the 0.3 degree tolerance; a run recorded before the
     distilled water zero was taken is excluded, because an
     unmeasured zero offsets every rotation; a run recorded
     with an air bubble in the light path is excluded,
     because the field then never reaches a true dark
     minimum, and the bubble can be cleared by tapping its
     pad in the scene before recording; and a run recorded
     while the field stood off its darkest point beyond the
     0.3 degree tolerance is excluded with the brightness
     mismatch named. The samples rule: the tray holds three
     prepared sugar solutions, each with its own water zero
     drawn from the generator's own range, its own preserved
     table, graph and extraction, and completing any one
     solution satisfies the goal. The generator and the
     instrument granularity are constrained at build time so
     that the readings of a perfect learner always extract
     within the standing 3.5 percent rule, audited
     exhaustively over the whole generation space (see
     LAB_POL). Distinct from experiments 83 to 86 (lens
     benches, combined lenses and the travelling
     microscope): here the measured quantity is a specific
     rotation, the instrument is a polarimeter whose
     analyser the learner rotates by hand against a live
     Malus brightness, and the angle is read from a circular
     scale and vernier. */
  87:{
    n:87,kind:"bench",
    formula:"\\alpha = [\\alpha]\\, l\\, c \\qquad [\\alpha] = \\dfrac{slope}{l} \\qquad slope = \\dfrac{\\sum \\alpha\\, c}{\\sum c^{2}}",
    init(session){
      session.bench={ix:0,tblOpen:false,sel:"ana",
        sols:[0,1,2].map(()=>({zeroTrue:polGenZero(),zeroRec:null,tubeC:0,a:65.0,bubble:false,fillN:0,runs:[]}))};
    },
    instructions:{
      ar:{
        aim:"تقيس الدوران النوعي [α] لمحلول سكر بالبولاريمتر: جزيئات السكر كيرالية فتدوّر مستوى الضوء المستقطب، فمن زاوية صفر بالماء المقطر وقراءات محلّل عند خمسة تركيزات مختلفة على الأقل تستخرج [α] من ميل خط الدوران α ضد التركيز c مقسومًا على طول الأنبوبة 2 dm، وتقارنه بالمقبول للسكروز، فهو بصمة المادة واختبار هويتها ونقائها. على الصينية ثلاثة محاليل سكر، وإكمال أي واحد يكفي هدف التجربة.",
        idea:"الفكرة أن الضوء المستقطب خطيًا يهتز في مستوى واحد، وبعض المواد التي جزيئاتها كيرالية، أي لا تنطبق على صورتها في المرآة كاليد اليمنى واليسرى، تدوّر هذا المستوى أثناء مرور الضوء فيها بمقدار يتناسب مع طول المسار وعدد الجزيئات في وحدة الحجم: هذه هي النشاطية الضوئية، وقانونها α تساوي [α] في l في c، والدوران النوعي [α] ثابت مميز للمادة عند حرارة وطول موجي محددين. والبولاريمتر يجد المستوى المدوَّر بلا أي إلكترونيات: مصدر ضوء ومستقطِب يصنع الاستقطاب، وأنبوبة عينة طولها 2 dm، ومحلّل تدوّره بيدك حتى يعبر المستوى المدوَّر فيظلم مجال الرؤية إلى أدناه، لأن شدة الضوء النافذ عبر المحلّل تتبع قانون مالوس فتصفر عند التعامد. فزاوية أظلم نقطة بالماء المقطر هي صفر الجهاز العملي، وزاوية أظلم نقطة بمحلول السكر مزاحة عنها بمقدار الدوران نفسه، والفرق بين قراءتيك هو α.",
        steps:[
          "انظر إلى صينية المحاليل أعلى يسار مساحة العمل: عليها ثلاثة محاليل سكر موسومة أ وب وج وحالة كل منها وصفر كل منها، والقيمة المقبولة للدوران النوعي مخفية عنك حتى الاستخراج. اضغط أي محلول ليصير هو قيد القياس، فلكل محلول صفره وقياساته واستخراجه المحفوظة كما تركتها، وإكمال أي محلول واحد يكفي هدف التجربة. ابدأ بالمحلول المركّب الآن، وفي مرحلته الأولى الأنبوبة فيها ماء مقطر.",
          "دوّر المحلّل بيدك: اسحب قرصه داخل المشهد حول مركزه ببطء ذهابًا وإيابًا، وراقب دائرة «مجال الرؤية» في المشهد ومؤشر «سطوع مجال الرؤية» حتى يبلغ المجال أظلم نقطة له ويستقر المؤشر عند أدناه. وللاقتراب الأخير اضغط سهمَي حافة القرص خطوة 0.1 درجة في كل ضغطة: الأيمن يزيد الزاوية والأيسر ينقصها، أو اضغط القرص لتحديده ثم اضبطه بأسهم لوحة المفاتيح 0.1 درجة في كل ضغطة.",
          "اقرأ زاوية المحلّل بعينك من المقياس الدائري والورنية المكبرين في أسفل المشهد: اقرأ أولًا قيمة المقياس الرئيسي قبل صفر الورنية (الخط الأخضر)، ثم ابحث عن قسم الورنية المنطبق على خط من خطوط المقياس الرئيسي وأضف رقمه مضروبًا في 0.1 درجة، فالزاوية لا تظهر رقميًا في أي مكان. ثم اضغط زر «تسجيل زاوية الصفر بالماء المقطر» في شريط الأدوات: يُثبَّت الصفر بموضع وقوف المحلّل نفسه كما يرسمه المقياس والورنية، ولا يُقبل التسجيل والمجال بعيد عن أظلم نقطة بما يتجاوز 0.3 درجة.",
          "اختر قارورة سكر من صف القوارير أعلى يمين مساحة العمل: اضغط قارورة من «سكر 0.05 g/mL» حتى «سكر 0.30 g/mL» فيمتلئ أنبوبة العينة بالتركيز الذي اخترته ويظهر اسم ما فيها تحت الأنبوبة في المشهد. انتبه: قد تنحبس فقاعة هواء في مسار الضوء عند الملء فتراها مرسومة داخل الأنبوبة، والمجال معها لا يبلغ ظلمة حقيقية أبدًا.",
          "إن وجدت فقاعة هواء اضغط وسادة «إزالة فقاعة الهواء من الأنبوبة» الظاهرة في المشهد قبل أي تسجيل، فأي قراءة تُسجَّل والفقاعة حاضرة تُستبعد من الاستخراج ويُسمّى وجودها سببًا.",
          "طارد أظلم نقطة الجديدة عند هذا التركيز: دوّر المحلّل بسحب قرصه بيدك ببطء ذهابًا وإيابًا وأنت تراقب مجال الرؤية ومؤشر السطوع حتى يستقر المجال عند أظلم نقطة له، فالمستوى المدوَّر أزاح أظلم نقطة عن زاوية الصفر بمقدار دوران هذا التركيز. وللاقتراب الأخير اضغط سهمَي حافة القرص خطوة 0.1 درجة في كل ضغطة (الأيمن يزيد الزاوية والأيسر ينقصها)، أو اضغط القرص لتحديده ثم اضبطه بأسهم لوحة المفاتيح 0.1 درجة في كل ضغطة حتى يستقر المؤشر عند أدناه تمامًا.",
          "اقرأ زاوية المحلّل على المقياس الدائري والورنية بعينك لتتأكد من موضعه، ثم اضغط زر «تسجيل قراءة المحلّل لهذا التركيز»: يُسجَّل القياس بموضع وقوف المحلّل نفسه، محسوبًا إن كانت زاوية الصفر مأخوذة قبله ولا فقاعة في الأنبوبة والمجال عند أظلم نقطة في حدود 0.3 درجة، أو مستبعدًا مع سبب استبعاده المعلن، فاختر تركيزًا جديدًا وكرر الملء والمطاردة والتسجيل.",
          "اضغط زر «جدول القراءات» في شريط الأدوات، وعدد قياسات المحلول مكتوب على الزر، فراجع صفوفك وتركيزاتها وقراءات المحلّل والدوران α وحالة كل قياس، واحذف أي صف من زره إن احتجت. اجمع 5 قياسات محسوبة على الأقل عند خمسة تركيزات مختلفة، فهذا هو شرط استخراج هذا المحلول المعلن، وبحد أقصى 16 قياسًا في جدوله.",
          "انظر أسفل مساحة العمل: رسم الدوران α ضد التركيز c وخط القانون المار بالأصل وخطوات الاستخراج تُحدَّث تلقائيًا مع كل قياس، فاقرأ الميل وقسّمه على طول الأنبوبة l فيخرج دورانك النوعي المستخرج وقارنه بالقيمة المقبولة للسكروز التي تُكشف في الاستخراج. وحين يكتمل أي محلول يظهر زر «إنهاء التجربة وحفظ النتيجة»: ركّب المحلول المكتمل الذي تريد اعتماد نتيجته ثم اضغطه."
        ],
        extract:"من أرقامك أنت ولكل محلول على حدة: تحسب المنصة لكل قياس محسوب الدوران α بطرح زاوية الصفر بالماء المقطر التي سجلتها من قراءة المحلّل التي سجلتها لهذا التركيز، وتتوسط القياسات المتكررة عند التركيز الواحد، ثم ترسم نقاط α ضد c. والخط الذي يفرضه القانون يمر بالأصل حتمًا لأن تركيزًا صفريًا يعني دورانًا صفريًا، وميله هو [α] في l، فالاستخراج يلائم هذا الخط بنقاطك: الميل يساوي مجموع حواصل ضرب α في c مقسومًا على مجموع مربعات c عبر نقاطك، والدوران النوعي المستخرج هو هذا الميل مقسومًا على طول الأنبوبة l ويساوي 2 dm هنا، ويُقارن بالقيمة المقبولة للسكروز +66.5 درجة لكل (dm × g/mL) عند 20 درجة مئوية لخط الصوديوم D. والبوابات معلنة وصادقة: تسجيل زاوية الصفر مرفوض والمجال بعيد عن أظلم نقطة بما يتجاوز 0.3 درجة؛ وقياس سُجّل قبل أخذ زاوية الصفر بالماء المقطر لا يُحسب، لأن صفرًا غير مقاس يزيح كل دوران بمقدار إزاحته المجهولة؛ وقياس سُجّل وفي الأنبوبة فقاعة هواء في مسار الضوء لا يُحسب، لأن المجال معها لا يبلغ ظلمة حقيقية أبدًا فالزاوية المسجلة ليست موضع عبور المستوى المدوَّر؛ وقياس سُجّل والمجال بعيد عن أظلم نقطة بما يتجاوز التسامح المعلن 0.3 درجة لا يُحسب، لأن زاويته عندئذ لا تطابق موضع أظلم نقطة ويُسمّى عدم تطابق السطوع سببًا؛ ولا استخراج قبل 5 قياسات محسوبة عند خمسة تركيزات مختلفة.",
        watch:"أخطاء شائعة: البدء بقياسات السكر قبل أخذ زاوية الصفر بالماء المقطر، فكل دوران بعدها مزاح بصفر مجهول وقياسات ما قبل الصفر مستبعدة ولو بدت أرقامها جميلة. وتسجيل قراءة والفقاعة في الأنبوبة لأن المجال بدا شبه مظلم، فالفقاعة تمنع الظلمة الحقيقية وتجعل أظلم نقطة وهمية. وإيقاف المحلّل عند أول ظلمة عابرة أثناء التدوير السريع بدل المطاردة البطيئة ذهابًا وإيابًا حول أظلم نقطة حتى تستقر. وقراءة الورنية خطأ: نسيان إضافة قسم الورنية المنطبق، أو قراءة قيمة المقياس الرئيسي بعد صفر الورنية لا قبله، فينزاح الرقم كله. وقياس كل التركيزات عند أظلم نقطة واحدة ظنًا أن الدوران لا يتغير، فالدوران يكبر مع التركيز وأظلم نقطة تنزاح معه. والظن أن خط الرسم يجب أن يقطع المحور الرأسي عند قيمة موجبة، والحقيقة أن الخط يمر بالأصل حتمًا لأن الدوران يصفر مع التركيز. والخلط بين المحاليل: لكل محلول صفره وقياساته وحدها، فتأكد أن المحلول قيد القياس هو الذي تقيسه قبل التسجيل. وحذف قياسات من الجدول حتى تسقط بوابة الاستخراج بعد اكتمالها."
      },
      en:{
        aim:"Measure the specific rotation [alpha] of a sugar solution with a polarimeter: the sugar molecules are chiral and rotate the plane of polarized light, so from a distilled water zero angle and analyser readings at five different concentrations at least you extract [alpha] from the slope of the line of rotation alpha against concentration c divided by the tube length of 2 dm, and compare it with the accepted value of sucrose, for it is the fingerprint of the substance and the test of its identity and purity. Three sugar solutions stand on the tray, and completing any one satisfies the goal of the experiment.",
        idea:"The idea is that linearly polarized light vibrates in one plane, and some materials whose molecules are chiral, that is, not superposable on their mirror image, like a right hand and a left hand, rotate this plane as the light passes through them by an amount proportional to the length of the path and to the number of molecules per unit volume: this is optical activity, and its law is alpha equals [alpha] times l times c, the specific rotation [alpha] being a constant characteristic of the material at a stated temperature and wavelength. The polarimeter finds the rotated plane with no electronics at all: a light source and a polarizer make the polarization, a sample tube of length 2 dm, and an analyser that you rotate by your hand until it crosses the rotated plane and the field of view darkens to its minimum, because the intensity transmitted through the analyser follows the Malus law and vanishes at the crossing. So the angle of the darkest point with distilled water is the working zero of the instrument, the angle of the darkest point with a sugar solution is shifted from it by the rotation itself, and the difference between your two readings is alpha.",
        steps:[
          "Look at the solutions tray at the top left of the workspace: it holds three sugar solutions labelled A, B and C with the state of each and the zero of each, and the accepted value of the specific rotation is hidden from you until the extraction. Tap any solution to make it the one in use, for every solution keeps its own zero, runs and extraction exactly as you left them, and completing any one solution is enough for the goal of the experiment. Start with the solution fitted now, and in its phase one the tube holds distilled water.",
          "Rotate the analyser by your hand: drag its disc in the scene around its centre slowly back and forth, and watch the field of view circle in the scene and the brightness of the field of view indicator until the field reaches its darkest point and the indicator settles at its lowest. For the final approach, tap the step arrows on the rim of the disc, 0.1 degree per tap: the right arrow increases the angle and the left arrow decreases it. You can also tap the disc to select it, then adjust it with the keyboard arrow keys, 0.1 degree per press.",
          "Read the angle of the analyser with your eye from the magnified circular scale and vernier at the bottom of the scene: first read the value of the main scale just before the zero of the vernier (the teal line), then find the vernier division that coincides with a line of the main scale and add its number times 0.1 degree, for the angle is shown digitally nowhere. Then press the record the water zero angle button in the toolbar: the zero is fixed by the standing position of the analyser itself, as the scale and vernier draw it, and the recording is not accepted while the field stands off its darkest point by more than 0.3 degree.",
          "Choose a sugar flask from the row of flasks at the top right of the workspace: tap a flask from sugar 0.05 g/mL to sugar 0.30 g/mL, and the sample tube fills with the concentration you chose, whose name appears under the tube in the scene. Take care: an air bubble may be trapped in the path of the light on filling, drawn inside the tube, and with it the field never reaches a true dark minimum.",
          "If you find an air bubble, tap the clear the air bubble from the tube pad that appears in the scene before any recording, for any reading recorded with the bubble present is excluded from the extraction with its presence named as the cause.",
          "Hunt the new darkest point at this concentration: rotate the analyser by dragging its disc by hand slowly back and forth while watching the field of view and the brightness indicator until the field settles at its darkest point, for the rotated plane has shifted the darkest point away from the zero angle by the rotation of this concentration. For the final approach, tap the step arrows on the rim of the disc, 0.1 degree per tap (the right arrow increases the angle and the left arrow decreases it), or tap the disc to select it and nudge it with the keyboard arrow keys, 0.1 degree per press, until the indicator settles at its very lowest.",
          "Read the angle of the analyser on the circular scale and vernier with your eye to confirm its position, then press the record the analyser reading for this concentration button: the run is recorded at the standing position of the analyser itself, counted if the zero angle was taken before it, there is no bubble in the tube, and the field is at its darkest point within 0.3 degree, or excluded with its stated cause of exclusion, so choose a new concentration and repeat the filling, the hunting and the recording.",
          "Press the readings table button in the toolbar, with the number of runs of the solution written on the button, and review your rows, their concentrations, analyser readings, the rotation alpha and the state of every run, deleting any row from its button if you need to. Gather at least 5 counted runs at five different concentrations, for this is the stated extraction gate of this solution, and at most 16 runs in its table.",
          "Look below the workspace: the graph of the rotation alpha against the concentration c, the line of the law through the origin and the extraction steps update automatically with every run, so read the slope, divide it by the tube length l to obtain your extracted specific rotation, and compare it with the accepted value of sucrose, revealed in the extraction. When any solution is complete, the finish the experiment and save my result button appears: fit the completed solution whose result you want to adopt, then press it."
        ],
        extract:"From your own numbers, and for each solution separately: for every counted run the bench computes the rotation alpha by subtracting the distilled water zero angle that you recorded from the analyser reading that you recorded for this concentration, averages repeated runs at one concentration, then plots your points of alpha against c. The line the law imposes must pass through the origin, because zero concentration means zero rotation, and its slope is [alpha] times l, so the extraction fits this line to your points: the slope equals the sum of the products of alpha times c divided by the sum of the squares of c across your points, and the extracted specific rotation is this slope divided by the tube length l, which is 2 dm here, compared with the accepted value of sucrose, +66.5 degrees per (dm x g/mL) at 20 degrees Celsius for the sodium D line. The gates are stated and honest: recording the zero angle is refused while the field stands off its darkest point beyond 0.3 degree; a run recorded before the distilled water zero angle was taken does not count, because an unmeasured zero offsets every rotation by its unknown offset; a run recorded with an air bubble in the tube in the path of the light does not count, because with it the field never reaches a true dark minimum, so the recorded angle is not the crossing position of the rotated plane; a run recorded while the field stood off its darkest point beyond the stated tolerance of 0.3 degree does not count, because its angle then does not match the position of the darkest point, with the brightness mismatch named as the cause; and there is no extraction before 5 counted runs at five different concentrations.",
        watch:"Common mistakes: starting the sugar runs before taking the distilled water zero angle, for every rotation after that is shifted by an unknown zero and the runs before the zero are excluded however fine their numbers look. Recording a reading with the bubble in the tube because the field looked almost dark, for the bubble prevents the true darkness and makes the darkest point a false one. Stopping the analyser at the first passing darkness during a fast rotation instead of hunting slowly back and forth around the darkest point until it settles. Misreading the vernier: forgetting to add the coinciding vernier division, or reading the value of the main scale after the zero of the vernier instead of before it, so the whole number shifts. Measuring every concentration at one and the same darkest point, thinking the rotation does not change, for the rotation grows with the concentration and the darkest point shifts with it. Thinking the graph line should cut the vertical axis at a positive value, when in truth the line must pass through the origin, because the rotation vanishes with the concentration. Mixing up the solutions: every solution has its own zero and its own runs alone, so make sure the solution in use is the one you are measuring before you record. And deleting runs from the table until the extraction gate falls after it was complete."
      }
    }
  }
});

/* The batch 48 builder is registered after its definition below. */
Object.assign(EN_T,{"87":"The Polarimeter: Optical Activity of Sugar"});
Object.assign(EN_G,{"87":"Measure the specific rotation [alpha] of a sugar solution with a polarimeter: the sugar molecules are chiral and rotate the plane of polarized light, so from a distilled water zero angle and analyser readings at five different concentrations at least you extract [alpha] from the slope of the line of rotation alpha against concentration c divided by the tube length of 2 dm, and compare it with the accepted value of sucrose, for it is the fingerprint of the substance and the test of its identity and purity. Three sugar solutions stand on the tray, and completing any one satisfies the goal of the experiment."});
