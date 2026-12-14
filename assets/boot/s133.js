
"use strict";
/* ---------- Batch 47 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 86: REFRACTIVE INDEX OF A LIQUID by the real and
     apparent depth method with a travelling microscope, rebuilt
     to the flagship paradigm of experiments 83 to 85: one
     unified workspace (the realistic bench scene and a slim
     toolbar whose record button follows the phase of the
     fitted sample), the readings table as an overlay panel
     behind the table button, and the graph and extraction below
     the workspace, updating automatically. The shipped method,
     generator values, gates, tolerances and scoring are kept
     exactly: a mark at the bottom of a transparent tank appears
     raised when viewed through a layer of liquid, because the
     rays from it refract away from the normal at the surface,
     so the eye traces them back to a shallower apparent
     position. The learner first focuses the travelling
     microscope on the bottom mark with the tank empty and
     records the bottom reading B; then, for each run, he pours
     the liquid himself to a depth of his choice, focuses on the
     liquid surface where a floating speck marks it and records
     S, then focuses down onto the raised image of the mark and
     records I. The real depth is d = S - B, the apparent depth
     is d prime = S - I, and each run gives n = d / d prime. The
     extraction plots d against d prime from the learner's own
     runs: the points follow the straight line through the
     origin whose slope is n itself, and the fitted slope is
     compared with the accepted value of the liquid. The samples
     rule of the flagship paradigm applies to the liquids: the
     tray holds the three liquids of the shipped generator
     (water 1.333, ethanol 1.361, glycerol 1.473, in an order
     that changes every session, the bottle of each labelled
     with its name and its accepted value hidden), each keeping
     its own preserved phase one, table, graph and extraction,
     and completing any one liquid satisfies the goal. Direct
     manipulation only: the microscope carriage is dragged by
     hand on its vertical scale in 0.01 cm steps and the liquid
     surface is dragged by hand inside the tank in 0.1 cm steps;
     there are no sliders and no typed readings anywhere, and
     every record captures the standing carriage position
     itself, the very position the magnified scale and vernier
     strip in the scene draws, so the reading the learner takes
     by eye and the reading the bench records are one and the
     same number. The gates are stated on the bench exactly as
     shipped: recording B is refused while the mark is out of
     focus beyond the 0.01 cm tolerance; a run whose image
     reading equals the bottom reading within the 0.01 cm
     reading granularity is excluded as recording the bottom
     mark itself rather than its raised image; a run poured
     shallower than 2.5 cm is excluded because the reading error
     dominates at small depths; and a run with a focus reading
     taken while the view was out of focus beyond the tolerance
     is excluded with the blur named. Distinct from experiments
     83 to 85 (lens and mirror benches read on a horizontal
     ruler): here the measured quantity is a refractive index,
     the instrument is a vertical travelling microscope read by
     scale and vernier, and the two depths come from three focus
     readings of one microscope. */
  86:{
    n:86,kind:"bench",
    formula:"n = \\dfrac{d}{d'} \\qquad d = S - B \\qquad d' = S - I \\qquad d = n\\,d'",
    init(session){
      const perm=()=>{const a=[0,1,2];for(let i=a.length-1;i>0;i--){const j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;};
      const B={
        ix:0,tblOpen:false,sel:"m",
        samples:perm().map(li=>({liq:li,bRec:null,depth:0,m:6.00,sRec:null,runs:[]}))
      };
      session.bench=B;
    },
    instructions:{
      ar:{
        aim:"تقيس معامل انكسار سائل بطريقة العمق الحقيقي والعمق الظاهري بمجهر متحرك: تسجّل قراءة القاع B والخزان فارغ، ثم عند أعماق صب تختارها تسجّل قراءة السطح S وقراءة صورة العلامة المرتفعة I، فالعمق الحقيقي d فرق S وB والظاهري d′ فرق S وI، وميل خط d ضد d′ هو معامل انكسارك المستخرج، تقارنه بالقيمة المقبولة للسائل.",
        idea:"الفكرة أن الشعاع الخارج من علامة القاع إلى عينك يعبر سطح السائل من وسط أكثف بصريًا إلى الهواء، فينكسر مبتعدًا عن العمودي على السطح، فتتتبع عينك الشعاع الواصل إليها بخط مستقيم إلى الوراء فترى العلامة في موضع أقرب إلى السطح من موضعها الحقيقي: هذا هو الارتفاع الظاهري. وبهندسة المثلثات عند زوايا النظر القريبة من العمودي يخرج أن العمق الحقيقي مقسومًا على العمق الظاهري يساوي تمامًا معامل انكسار السائل بالنسبة إلى الهواء، فقياس عمقين بمجهر متحرك واحد يكفي لقياس n. والمجهر المتحرك أداة قياس دقيقة: عربته تنزلق على مقياس رأسي مدرج بالمليمتر وتحمل ورنية أقل قراءة لها 0.01 cm، فكل قراءة تركيز تقرؤها بعينك من تقاطع صفر الورنية مع المقياس الرئيسي وقسم الورنية المنطبق، والمقياس والورنية المكبران في أسفل المشهد مرسومان عند موضع وقوف العربة نفسه، فالقراءة التي تراها بعينك هي نفسها التي يثبتها زر التسجيل. ولأن العمقين فرقان بين قراءات، فإن أي إزاحة ثابتة في صفر المقياس تلغي نفسها، وما يبقى مؤثرًا هو دقة تركيزك وحدها.",
        steps:[
          "انظر إلى صينية السوائل أعلى يسار مساحة العمل: عليها ثلاث عينات موسومة بأسمائها وحالة كل منها، والقيم المقبولة لمعاملات انكسارها مخفية عنك حتى الاستخراج. اضغط أي عينة لتصير هي قيد القياس، فلكل عينة مرحلتها الأولى وجدولها واستخراجها المحفوظة كما تركتها، وإكمال أي عينة واحدة يكفي هدف التجربة. ابدأ بالعينة المركّبة الآن.",
          "في المرحلة الأولى الخزان فارغ. اسحب عربة المجهر بيدك: امسك مقبض العربة أو جسمها داخل المشهد وحركها إلى أعلى وأسفل على عمودها الرأسي، فتنزلق بخطوات 0.01 cm على مقياسها من 4.50 إلى 15.00 cm، وراقب منظر المجهر الدائري أعلى يمين المشهد وشريط «حدة التركيز» حتى تحتد علامة القاع تمامًا وتبلغ الحدة أقصاها. ويمكنك أيضًا الضغط على العربة لتحديدها ثم تحريكها بأسهم لوحة المفاتيح 0.01 cm في كل ضغطة.",
          "اقرأ موضع العربة بعينك من المقياس الرئيسي والورنية المكبرين في أسفل المشهد: قيمة المقياس الرئيسي قبل صفر الورنية (الخط الأخضر)، ثم قسم الورنية المنطبق على خط من خطوط المقياس الرئيسي وهو المميز بالأخضر، فرقمه مضروبًا في 0.01 cm هو كسر القراءة. ثم اضغط زر «تسجيل قراءة القاع B» في شريط الأدوات: يُثبَّت B بموضع وقوف العربة نفسه، ولا يُقبل التسجيل والعلامة خارج البؤرة بما يتجاوز 0.01 cm، لأن تثبيت B من منظر ضبابي يبني كل الأعماق التالية على رقم خاطئ.",
          "اسكب السائل بنفسك: اسحب سطح السائل داخل الخزان بيدك إلى أعلى حتى يبلغ مستوى تختاره، فيرتفع المستوى على تدريج جانب الخزان المدرج بعُشر سنتيمتر حتى 9.0 cm وترتفع معه صورة العلامة، واقرأ العمق على التدريج بنفسك. اختر أعماقًا لا تقل عن 2.5 cm لأن ما دونها مستبعد، ووزّع قياساتك على أعماق مختلفة متباعدة. ويمكنك تحديد السطح بالضغط عليه ثم تحريكه بالأسهم عُشر سنتيمتر في كل ضغطة.",
          "ركّز المجهر على سطح السائل: اسحب العربة ببطء حتى تحتد الحبة العائمة على السطح في منظر المجهر وتبلغ الحدة أقصاها، ثم اضغط زر «تسجيل قراءة السطح S»: تُثبَّت S بموضع وقوف العربة نفسه. فإن سجّلت والمنظر خارج البؤرة بما يتجاوز 0.01 cm عُلّمت القراءة بعدم الحدة وسيُستبعد القياس كله بهذا السبب، لكنك تستطيع الضغط على زر «إعادة تركيز قراءة السطح S» الظاهر عندئذ، وإعادة التركيز حتى أقصى حدة، وتسجيل S من جديد قبل إتمام القياس.",
          "ركّز المجهر نزولًا على صورة العلامة المرتفعة: اسحب العربة ببطء إلى أسفل من قراءة السطح حتى تحتد صورة العلامة في منظر المجهر. احذر أن تنزل حتى قراءة القاع B نفسها: هناك ترى علامة القاع ذاتها ضبابية لا صورتها، وتسجيل I مساوية لـB يُستبعد لأنه تسجيل للعلامة نفسها لا لصورتها المرتفعة، فالصورة فوق B دائمًا لأن الانكسار يقربها من السطح.",
          "اضغط زر «تسجيل قراءة الصورة I وإتمام القياس»: يُسجَّل القياس بعمقه الحقيقي والظاهري محسوبين من قراءاتك الثلاث، محسوبًا إن كانت قراءتاه داخل البؤرة وعمقه لا يقل عن 2.5 cm وقراءة صورته غير مساوية لقراءة القاع، أو مستبعدًا مع سبب استبعاده المعلن في سطر التوجيه وفي الجدول. وإن غيّرت عمق الصب بعد تسجيل S مُسحت قراءة السطح تلقائيًا، لأن قراءتي القياس الواحد يجب أن تكونا لطبقة السائل نفسها.",
          "اضغط زر «جدول القراءات» في شريط الأدوات، وعدد قياسات العينة مكتوب على الزر، فتنفتح لوحة الجدول: راجع صفوفك وقراءات S وI والعمقين الحقيقي والظاهري وقيمة n لكل قياس وحالة كل قياس، واحذف أي صف من زره إن احتجت. اجمع للعينة 5 قياسات محسوبة على الأقل عند خمسة أعماق صب مختلفة، فهذا هو شرط استخراجها المعلن، وبحد أقصى 16 قياسًا في جدول العينة.",
          "انظر أسفل مساحة العمل: رسم العمق الحقيقي ضد العمق الظاهري لعينتك وخط القانون المار بالأصل وخطوات الاستخراج تُحدَّث تلقائيًا مع كل قياس، فاقرأ الميل وهو معامل انكسارك المستخرج وقارنه بالقيمة المقبولة للسائل التي تُكشف في الاستخراج. وحين تكتمل أي عينة يظهر زر «إنهاء التجربة وحفظ النتيجة»: ركّب العينة المكتملة التي تريد اعتماد نتيجتها ثم اضغطه."
        ],
        extract:"من أرقامك أنت ولكل عينة على حدة: تحسب المنصة لكل قياس محسوب العمق الحقيقي d بطرح قراءة القاع B التي سجلتها من قراءة السطح S، والعمق الظاهري d′ بطرح قراءة الصورة I من قراءة السطح نفسها، وتتوسط القياسات المتكررة عند عمق الصب الواحد، ثم ترسم نقاط d ضد d′. والخط الذي يفرضه القانون يمر بالأصل حتمًا لأن عمقًا صفريًا يعني عمقًا ظاهريًا صفريًا، وميله هو n نفسه، فالاستخراج يلائم هذا الخط بنقاطك: الميل يساوي مجموع حواصل ضرب d في d′ مقسومًا على مجموع مربعات d′ عبر نقاطك، وهو معامل الانكسار المستخرج، ويُقارن بالقيمة المقبولة لسائل العينة. والبوابات معلنة وصادقة: تسجيل قراءة القاع B مرفوض والعلامة خارج البؤرة بما يتجاوز تسامح التركيز 0.01 cm، لأن كل الأعماق التالية تُبنى عليها؛ وقياس قراءة صورته I مساوية لقراءة القاع B في حدود دقة القراءة 0.01 cm لا يُحسب، لأن من سجّله ركّز على علامة القاع نفسها لا على صورتها المرتفعة، فعمقه الظاهري المسجل يساوي الحقيقي ويعطي n تساوي واحدًا كاذبة؛ وقياس صُبّ أقل من 2.5 cm لا يُحسب، لأن خطأ قراءة وتركيز مقداره أجزاء من المليمتر يصير كسرًا كبيرًا من عمق ظاهري صغير فيفسد الميل؛ وقياس أُخذت إحدى قراءتي تركيزه والمنظر خارج البؤرة بما يتجاوز 0.01 cm لا يُحسب، لأن القراءة عندئذ ليست موضع سطح ولا صورة بل موضعًا عشوائيًا داخل بقعة ضبابية؛ ولا استخراج قبل 5 قياسات محسوبة عند خمسة أعماق صب مختلفة؛ ولكل عينة حد أقصى 16 قياسًا مسجلًا في جدولها.",
        watch:"أخطاء شائعة: تسجيل قراءة الصورة من علامة القاع نفسها بالنزول بالمجهر حتى قراءة B، فالصورة المرتفعة فوق B دائمًا لأن الانكسار يقربها من السطح. وقراءة الورنية خطأ: نسيان إضافة قسم الورنية المنطبق، أو قراءة قيمة المقياس الرئيسي بعد صفر الورنية لا قبله، فينزاح الرقم كله. وقياس العمق الحقيقي من تدريج الخزان بدل فرق قراءتي المجهر، فالقانون يعمل بقراءات المجهر الثلاث وحدها وتدريج الخزان لاختيار العمق فقط. والصب إلى أعماق صغيرة متقاربة ثم الاستغراب من تشتت النقاط، فالخطأ النسبي ينكمش كلما كبر العمق وتباعدت الأعماق. وتسجيل قراءة سطح أو صورة لمجرد أن شيئًا يُرى في المنظر وهو ضبابي، فالبقعة الضبابية ليست تركيزًا. وتغيير عمق الصب بعد تسجيل قراءة السطح ثم إتمام القياس بقراءة صورة لعمق آخر، فالقراءتان يجب أن تكونا لطبقة السائل نفسها، وتغيير العمق يمسح قراءة السطح المسجلة ويطلب إعادة تركيزها. والخلط بين العينات: لكل عينة قراءة قاعها وقياساتها وحدها، فتأكد أن العينة قيد القياس هي التي تقيسها قبل التسجيل. وحذف قياسات من الجدول حتى تسقط بوابة الاستخراج بعد اكتمالها."
      },
      en:{
        aim:"You measure the refractive index of a liquid by the real and apparent depth method with a travelling microscope: record the bottom reading B with the tank empty, then at depths of your choice record the surface reading S and the image reading I of the raised mark. The real depth d is S minus B and the apparent depth d prime is S minus I, and the slope of your line of d against d prime is your extracted refractive index, compared with the accepted value of the liquid.",
        idea:"The idea is that a ray leaving the bottom mark for your eye crosses the surface of the liquid from an optically denser medium into air, so it refracts away from the normal to the surface; your eye traces the arriving ray straight back and sees the mark at a position closer to the surface than its real position: this is the apparent raising. By the geometry of triangles at viewing angles close to the normal, the real depth divided by the apparent depth comes out exactly equal to the refractive index of the liquid relative to air, so measuring two depths with one travelling microscope is enough to measure n. The travelling microscope is a precise measuring instrument: its carriage slides on a vertical scale graduated in millimetres and carries a vernier whose least count is 0.01 cm, so every focus reading you read with your eye from where the zero of the vernier falls on the main scale and which vernier division coincides, and the magnified scale and vernier at the bottom of the scene are drawn at the standing position of the carriage itself, so the reading you see with your eye is the very reading the record button fixes. And because the two depths are differences between readings, any fixed offset in the zero of the scale cancels itself, and what remains effective is the accuracy of your focusing alone.",
        steps:[
          "Look at the liquids tray at the top left of the workspace: it holds three samples labelled with their names and the state of each, and the accepted values of their refractive indices are hidden from you until the extraction. Tap any sample to make it the one in use, for every sample keeps its own phase one, table and extraction exactly as you left them, and completing any one sample is enough for the goal of the experiment. Start with the sample fitted now.",
          "In phase one the tank is empty. Drag the carriage of the microscope by your hand: take hold of the knob of the carriage or its body in the scene and move it up and down on its vertical column, and it slides in 0.01 cm steps on its scale from 4.50 to 15.00 cm, and watch the circular microscope view at the top right of the scene and the focus sharpness bar until the bottom mark is fully sharp and the sharpness is at its highest. You can also tap the carriage to select it, then move it with the keyboard arrow keys, 0.01 cm per press.",
          "Read the position of the carriage with your eye from the magnified main scale and vernier at the bottom of the scene: the value of the main scale just before the zero of the vernier (the green line), then the vernier division that coincides with a line of the main scale, which is the one marked in green, and its number times 0.01 cm is the fraction of the reading. Then press the \"Record the bottom reading B\" button in the toolbar: B is fixed by the standing position of the carriage itself, and the recording is not accepted while the mark is out of focus by more than 0.01 cm, because fixing B from a blurred view builds every following depth on a wrong number.",
          "Pour the liquid yourself: drag the surface of the liquid inside the tank by your hand upward until it reaches a level of your choice, and the level rises on the graduated side of the tank, graduated in tenths of a centimetre up to 9.0 cm, and the image of the mark rises with it, and read the depth on the scale yourself. Choose depths of not less than 2.5 cm, because anything shallower is excluded, and spread your runs over different, well separated depths. You can also select the surface by tapping it, then move it with the arrow keys, a tenth of a centimetre per press.",
          "Focus the microscope on the surface of the liquid: drag the carriage slowly until the floating speck on the surface is sharp in the microscope view and the sharpness is at its highest, then press the \"Record the surface reading S\" button: S is fixed by the standing position of the carriage itself. If you recorded while the view was out of focus by more than 0.01 cm, the reading is marked unsharp and the whole run will be excluded for that cause, but you can press the refocus the surface reading S button that appears then, refocus to the highest sharpness, and record S afresh before completing the run.",
          "Focus the microscope down onto the raised image of the mark: drag the carriage slowly downward from the surface reading until the image of the mark is sharp in the microscope view. Beware of descending all the way to the bottom reading B itself: there you see the bottom mark itself, blurred, not its image, and recording I equal to B is excluded because it records the mark itself, not its raised image, for the image is always above B because refraction brings it closer to the surface.",
          "Press the record the image reading I and complete the run button: the run is recorded with its real and apparent depths computed from your three readings, counted if its two readings were in focus, its depth is not less than 2.5 cm, and its image reading is not equal to the bottom reading, or excluded with its stated cause of exclusion in the guidance line and in the table. And if you change the poured depth after recording S, the surface reading is wiped automatically, because the two readings of one run must belong to the same layer of liquid.",
          "Press the readings table button in the toolbar, with the number of runs of the sample written on the button, and the table panel opens: review your rows, the readings S and I, the real and apparent depths, the value of n of every run and the state of every run, and delete any row from its button if you need to. Gather for the sample at least 5 counted runs at six different poured depths spanning at least 3 cm, for this is its stated extraction gate, and at most 16 runs in the table of the sample.",
          "Look below the workspace: the graph of the real depth against the apparent depth for your sample, the line of the law through the origin and the extraction steps update automatically with every run, so read the slope, which is your extracted refractive index, and compare it with the accepted value of the liquid, revealed in the extraction. When any sample is complete, the finish the experiment and save my result button appears: fit the completed sample whose result you want to adopt, then press it."
        ],
        extract:"From your own numbers, and for each sample separately: for every counted run the bench computes the real depth d by subtracting the bottom reading B that you recorded from the surface reading S, and the apparent depth d prime by subtracting the image reading I from the same surface reading, averages repeated runs at one poured depth, then plots your points of d against d prime. The line the law imposes must pass through the origin, because zero depth means zero apparent depth, and its slope is n itself, so the extraction fits this line to your points: the slope equals the sum of the products of d times d prime divided by the sum of the squares of d prime across your points, and it is the extracted refractive index, compared with the accepted value of the liquid of the sample. The gates are stated and honest: recording the bottom reading B is refused while the mark is out of focus beyond the focus tolerance of 0.01 cm, because every following depth is built on it; a run whose image reading I equals the bottom reading B within the 0.01 cm reading granularity does not count, because whoever recorded it focused on the bottom mark itself, not on its raised image, so its recorded apparent depth equals the real depth and gives a false n of one; a run poured shallower than 2.5 cm does not count, because a reading and focusing error of fractions of a millimetre becomes a large fraction of a small apparent depth and corrupts the slope; a run in which one of its two focus readings was taken while the view was out of focus by more than 0.01 cm does not count, because the reading then is not the position of a surface or an image but a random position inside a blurred patch; and there is no extraction before 5 counted runs at six different poured depths spanning at least 3 cm; and each sample holds at most 16 recorded runs in its table.",
        watch:"Common mistakes: recording the image reading from the bottom mark itself by descending with the microscope to the reading B, for the raised image is always above B, because refraction brings it closer to the surface. Misreading the vernier: forgetting to add the coinciding vernier division, or reading the value of the main scale after the zero of the vernier instead of before it, so the whole number shifts. Measuring the real depth from the scale of the tank instead of from the difference of the microscope readings, for the law works with the three microscope readings alone and the tank scale is only for choosing the depth. Pouring to small, closely spaced depths and then wondering at the scatter of the points, for the relative error shrinks as the depth grows and the depths separate. Recording a surface or image reading just because something is visible in the view while it is blurred, for the blurred patch is not a focus. Changing the poured depth after recording the surface reading and then completing the run with an image reading for another depth, for the two readings must belong to the same layer of liquid, and changing the depth wipes the recorded surface reading and asks for its refocusing. Mixing up the samples: every sample has its own bottom reading and its own runs alone, so make sure the sample in use is the one you are measuring before you record. And deleting runs from the table until the extraction gate falls after it was complete."
      }
    }
  }
});

/* The batch 47 builder is registered after its definition below. */
Object.assign(EN_T,{"86":"Refractive Index of a Liquid"});
Object.assign(EN_G,{"86":"You measure the refractive index of a liquid by the real and apparent depth method with a travelling microscope: record the bottom reading B with the tank empty, then at depths of your choice record the surface reading S and the image reading I of the raised mark. The real depth d is S minus B and the apparent depth d prime is S minus I, and the slope of your line of d against d prime is your extracted refractive index, compared with the accepted value of the liquid."});
