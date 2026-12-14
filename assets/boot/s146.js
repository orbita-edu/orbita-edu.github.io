
"use strict";
/* ---------- Batch 51 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 90: MELDE'S EXPERIMENT, standing waves on a
     string, measuring the string's linear density. A string
     runs horizontally from an electric vibrator driven at the
     mains frequency f = 50 Hz, stated on the vibrator, over a
     pulley that slides along the bench to a hanging mass M
     chosen from a labelled mass set, whose weight sets the
     tension T = M g. At the resonant tensions the string
     settles into n equal standing-wave loops over its
     vibrating length L, read by eye on the bench ruler; each
     loop is half a wavelength, so lambda = 2L / n, the wave
     speed is v = f lambda, and v squared equals T over mu,
     where mu is the string's linear density (accepted 0.60
     g/m, hidden from the learner). The learner hangs a mass of
     his choice, switches the vibrator on, slides the pulley to
     set L, and fine-tunes the tension with the fine adjust
     until the pattern locks into large, steady, sharply
     defined loops; off resonance the pattern is small and
     messy and is drawn honestly from the physics. He counts
     the loops n by eye, reads L on the ruler by eye, and
     records the run, for at least five runs at five different
     tensions. The extraction plots v squared against T: the
     points follow a straight line through the origin whose
     slope is 1 over mu, the density is extracted as mu = 1 /
     slope and compared with the accepted value of the string fitted, hidden until the extraction, and a
     cross-check slope from the extreme points is shown. The
     gates are stated on the bench: a run recorded while the
     pattern is off resonance beyond the stated steadiness
     tolerance is excluded and named an unstable pattern; a run
     whose recorded loop count differs from the pattern's
     actual loop count is excluded and named a miscount; and
     with the vibrator off there is no pattern and recording is
     impossible. The generator and the instrument granularity
     are constrained at build time so that the readings of a
     perfect learner always extract within the standing 3.5
     percent rule, audited exhaustively over the whole
     generation space (see LAB_MEL). Distinct from experiments
     83 to 89 (lens benches, the travelling microscope, the
     polarimeter, the laser diffraction bench and the microwave
     bench): here the measured quantity is the linear density
     of a string, the instrument is a vibrator, string and
     pulley bench, and the resonance is hunted by a fine tension
     adjust while the loops are counted by eye. */
  90:{
    n:90,kind:"bench",
    formula:"v^{2} = \\dfrac{T}{\\mu} \\qquad \\lambda = \\dfrac{2L}{n} \\qquad \\mu = \\dfrac{1}{slope} \\qquad slope = \\dfrac{\\sum T\\, v^{2}}{\\sum T^{2}}",
    init(session){
      const B={
        power:false,mass:100,L:120,trim:0,runs:[],tab:"t"
      };
      session.bench=B;
    },
    instructions:{
      ar:{
        aim:"قياس الكثافة الطولية لوتر من موجاته الموقوفة بطريقة ميلدي: وتر أفقي يبدأ من هزاز كهربائي يعمل بتردد التيار المتردد f يساوي 50 Hz مكتوبًا على بطاقة الهزاز، ويمر فوق بكرة منزلقة على المنصة إلى كتلة معلقة M تختارها من طقم الكتل المعلّمة، فوزنها يضبط الشد T يساوي M في g. عند الشدود الرنانة يستقر الوتر في n من الحلقات المتساوية على طوله المهتز L الذي تقرؤه على مسطرة المنصة، وكل حلقة نصف طول موجي فتكون λ تساوي 2L على n، وسرعة الموجة v تساوي f في λ، ويربط القانون مربع السرعة بالشد والكثافة الطولية: v تربيع تساوي T على μ، وكثافة الوتر المقبولة، إحدى 0.40 و0.60 و0.90 g/m بحسب الوتر المركّب، تبقى مخفية عنك حتى الاستخراج. تطارد الرنين بضبط الشد الدقيق حتى يقفل النمط في حلقات كبيرة ثابتة حادة، وتعدّ الحلقات بعينك وتقرأ الطول بعينك وتسجل، لخمس قراءات على الأقل عند ستة شدود مختلفة، ثم ترسم v تربيع ضد T فيخرج خط مستقيم يمر بالأصل ميله مقلوب الكثافة، فتستخرج μ من مقلوب الميل وتقارنها بالمقبول للوتر المركّب.",
        idea:"الفكرة أن الهزاز يفرض تردده على طرف الوتر، فتسري موجة مستعرضة على الوتر بسرعة يحكمها الشد والكثافة وحدها: v تساوي الجذر التربيعي لنسبة T إلى μ، فكلما اشتد الوتر أسرعت الموجة، وكلما ثقل الوتر لكل متر أبطأت. تنعكس الموجة عند البكرة وعند طرف الهزاز، فتتراكب الموجة الذاهبة والمنعكسة في موجة موقوفة: نقاط لا تتحرك أبدًا هي العقد، ونقاط تهتز بأقصى سعة هي البطون، وبين كل عقدتين متتاليتين حلقة طولها نصف الطول الموجي بالضبط. لكن الحلقات الكبيرة الثابتة لا تظهر إلا حين يسع الطول المهتز عددًا صحيحًا من أنصاف الأطوال الموجية، أي حين يكون 2Lf في جذر (μ على T) عددًا صحيحًا؛ لهذا لا يقفل النمط إلا عند شدود متقطعة بعينها: شدّ يجعل هذا العدد كسريًا يرسم اهتزازًا صغيرًا مضطربًا مهما انتظرت. وقياس عدة شدود رنانة ورسم مربع السرعة ضد الشد يحوّل الكثافة الخفية إلى ميل خط واحد يقسم خطأ عدّ حلقة أو قراءة نصف سنتيمتر على مدى الشدود كلها.",
        steps:[
          "علّق كتلة من طقم الكتل بأزرار الكتل المعلّمة بقيمها (25 و50 و75 و100 و150 و200 g): اقرأ قيمة الكتلة من بطاقتها على الزر وعلى الكتلة المعلقة في المشهد، فالشد الذي ستحسب به هو وزنها T يساوي M في g، ولا تظهر أي كتلة رقميًا في أي مكان آخر.",
          "شغّل الهزاز من زر «الطاقة» حتى يصير «الطاقة: تعمل»، فبلا طاقة الوتر ساكن مستقيم ولا نمط أصلًا والتسجيل مستحيل، وهي حالة تحكم كأزرار الطاقة في المنصات الأخرى.",
          "اضبط طول الوتر المهتز L بسحب البكرة في المشهد بيدك يمينًا ويسارًا، أو بمنزلق «موضع البكرة على المنصة» وزرّي «خطوة −» و«خطوة +» المجاورين له: الطول يُقرأ من مسطرة المنصة تحت الوتر ومن شريطها المكبر أسفل المشهد، ولا يظهر رقميًا في أي مكان.",
          "طارد الرنين بمنزلق «ضبط الشد الدقيق» وزرّي «−» و«+» المجاورين له، ببطء ذهابًا وإيابًا، وراقب النمط على الوتر في المشهد: بعيدًا عن الرنين الاهتزاز صغير مضطرب، وبالاقتراب تتكوّن حلقات صغيرة تنساق، وعند القفل تقف حلقات كبيرة ثابتة حادة المعالم بعقد ساكنة بينها. إن لم يقفل النمط بمدى الضبط الدقيق كله، قرّب أكثر بسحب البكرة خطوة أو بتبديل الكتلة ثم أعد الضبط الدقيق.",
          "عند القفل عدّ الحلقات n بعينك على الوتر: كل حلقة بين عقدتين متتاليتين، واقرأ الطول L بعينك من شريط المسطرة المكبر عند العلامة الخضراء لأقرب نصف سنتيمتر، واكتب العدد في خانة «عدد الحلقات n التي عددتها بعينك» والطول في خانة «قراءتك لطول الوتر المهتز L من المسطرة (cm)».",
          "اضغط زر «تسجيل هذه القراءة»: تُحسب القراءة إن كان النمط مقفلًا في حدود تسامح الثبات المعلن وعدد حلقاتك مطابقًا لعدد حلقات النمط الفعلي، أو تُستبعد بسبب معلن إن سجّلت والنمط خارج الرنين فيُسمّى نمطًا غير ثابت، أو اختلف عددك عن عدد النمط الفعلي فيُسمّى خطأ في العدّ.",
          "كرر عند خمس كتل مختلفة على الأقل فتختلف الشدود وتختلف أعداد الحلقات، ثم افتح تبويب «الرسم والاستخراج» واقرأ خطوات الاستخراج بأرقامك: سرعة كل قراءة من f في 2L على n، ونقاط v تربيع ضد T، ومجموعا حواصل الضرب والمربعات، والميل، والكثافة المستخرجة من مقلوبه، وفحص الميل المستقل من نقطتي الشد الأقصيين، ومقارنة كثافتك بالقيمة المقبولة التي تُكشف هناك، ثم اضغط زر «إنهاء التجربة وحفظ النتيجة»."
        ],
        extract:"من أرقامك أنت: لكل قراءة محسوبة تحسب المنصة الشد T من كتلتها التي اخترتها (T يساوي M في g)، والسرعة v من تردد الهزاز المعلن وطولك وعدد حلقاتك (v تساوي f في 2L على n)، ثم ترسم نقاط v تربيع ضد T. والخط الذي يفرضه القانون يمر بالأصل حتمًا لأن السرعة تصفر مع الشد، وميله هو مقلوب الكثافة الطولية 1 على μ، فالاستخراج يلائم هذا الخط بنقاطك: الميل يساوي مجموع حواصل ضرب T في v تربيع مقسومًا على مجموع مربعات T عبر نقاطك، والكثافة المستخرجة هي مقلوب هذا الميل بوحدة g/m، وتُقارن بالقيمة المقبولة للوتر المركّب. وكفحص مستقل يعرض الاستخراج أيضًا الميل من نقطتي الشد الأصغر والأكبر وحدهما وكثافته. والبوابات معلنة وصادقة: قراءة سُجّلت والنمط خارج الرنين لا تُحسب، لأن حلقاتها غير ثابتة فلا عدد حلقات صادقًا لها ولا طول موجي معرّفًا، وتسمّيها البوابة نمطًا غير ثابت؛ وقراءة عدد حلقاتها المدوّن يختلف عن عدد حلقات النمط الفعلي لا تُحسب، لأن λ تُبنى على العدد نفسه فيدخل خطأ العدّ السرعة كلها، وتسمّيها البوابة خطأ في العدّ؛ ولا استخراج قبل 5 قراءات محسوبة عند 5 شدود مختلفة.",
        watch:"أخطاء شائعة: التسجيل والنمط صغير مضطرب لم يقفل بعد، فالحلقات المنساقة لا عدد ثابتًا لها وتُستبعد القراءة نمطًا غير ثابت. وعدّ البطون بدل الحلقات أو عدّ عقدة طرفية حلقة، فالحلقة هي ما بين عقدتين متتاليتين وعددها هو ما يدخل λ. والتسجيل من غير إعادة ضبط الشد الدقيق بعد تبديل الكتلة أو تحريك البكرة، فكل شد وطول له قفله الخاص. والظن أن الكتلة الأكبر تعطي حلقات أكثر، والحقيقة عكسها: الشد الأكبر يرفع السرعة فيطيل الطول الموجي فيقل عدد الحلقات على الطول نفسه. وقراءة الطول من صفر غير طرف الهزاز: الطول المهتز يبدأ من طرف الهزاز وينتهي عند نقطة تماس البكرة كما ترسمها العلامة الخضراء. والظن أن خط الرسم قد يقطع محور السرعة عند قيمة موجبة، والحقيقة أنه يمر بالأصل حتمًا لأن v تربيع تصفر مع الشد، وأي إزاحة في خطك دليل خطأ ثابت في قراءاتك. وحذف قراءات من الجدول حتى تسقط بوابة الاستخراج بعد اكتمالها."
      },
      en:{
        aim:"To measure the linear density of a string from its standing waves by Melde's method: a horizontal string starts at an electric vibrator working at the mains frequency f equal to 50 Hz, stated on the label of the vibrator, and passes over a pulley sliding along the bench to a hanging mass M that you choose from a labelled mass set, whose weight sets the tension T equal to M times g. At the resonant tensions the string settles into n equal loops over its vibrating length L, which you read on the bench ruler, and each loop is half a wavelength, so lambda equals 2L over n, the wave speed v equals f times lambda, and the law links the square of the speed to the tension and the linear density: v squared equals T over mu, with the accepted density of the string fitted, one of 0.40, 0.60 and 0.90 g/m, hidden from you until the extraction. You hunt the resonance with the fine tension adjust until the pattern locks into large, steady, sharply defined loops, count the loops with your eye, read the length with your eye and record, for at least six runs at six different tensions, then plot v squared against T, obtaining a straight line through the origin whose slope is the reciprocal of the density, extract mu as 1 over the slope, and compare it with the accepted value of the string fitted.",
        idea:"The idea is that the vibrator imposes its frequency on the end of the string, and a transverse wave travels along the string at a speed governed by the tension and the density alone: v equals the square root of T over mu, so the tighter the string the faster the wave, and the heavier the string per metre the slower it is. The wave reflects at the pulley and at the end of the vibrator, and the going and reflected waves superpose into a standing wave: points that never move, the nodes, and points that swing with the greatest amplitude, the antinodes, with a loop between each two consecutive nodes whose length is exactly half a wavelength. But the large, steady loops appear only when the vibrating length holds a whole number of half wavelengths, that is when 2 L f times the square root of mu over T is a whole number; that is why the pattern locks only at discrete tensions of their own: a tension that makes this number fractional draws a small, messy vibration however long you wait. Measuring several resonant tensions and plotting the square of the speed against the tension turns the hidden density into the slope of a single line, dividing the error of one loop count or one half centimetre reading over the span of all the tensions.",
        steps:[
          "Hang a mass from the mass set with the mass buttons labelled with their values (25, 50, 75, 100, 150 and 200 g): read the value of the mass from its label on the button and on the hanging mass in the scene, for the tension you will compute with is its weight, T equal to M times g, and no mass is shown digitally anywhere else.",
          "Switch the vibrator on at the power button until it reads power: ON, for with no power the string rests straight, there is no pattern at all, and recording is impossible, a control state like the power gates of the other benches.",
          "Set the vibrating length L by dragging the pulley in the scene by hand, left and right, or with the pulley position on the bench slider and the step minus and step plus buttons beside it: the length is read from the bench ruler under the string and from its magnified strip below the scene, and it is shown digitally nowhere.",
          "Hunt the resonance with the fine tension adjust slider and the minus and plus buttons beside it, slowly back and forth, watching the pattern on the string in the scene: far from resonance the vibration is small and messy, on approach small loops form and drift, and at the lock large, steady, sharply defined loops stand with still nodes between them. If the pattern does not lock over the whole range of the fine adjust, come closer by moving the pulley a step or by changing the mass, then trim again.",
          "At the lock, count the loops n with your eye on the string: each loop lies between two consecutive nodes, and read the length L with your eye from the magnified ruler strip at the teal mark to the nearest half centimetre, and type the count in the number of loops n you counted with your eye box and the length in the your reading of the vibrating length L from the ruler (cm) box.",
          "Press the record this run button: the run is counted if the pattern is locked within the stated steadiness tolerance and your loop count matches the actual loop count of the pattern, or excluded with a stated cause if you recorded with the pattern off resonance, which is named an unstable pattern, or your count differed from the actual count of the pattern, which is named a miscount.",
          "Repeat at at least five different masses, so the tensions differ and the loop counts differ, then open the graph and extraction tab and read the extraction steps with your numbers: the speed of each run from f times 2L over n, the points of v squared against T, the two sums of products and squares, the slope, the extracted density from its reciprocal, the independent cross-check slope from the two extreme tension points, and the comparison of your density with the accepted value, revealed there, then press the finish the experiment and save my result button."
        ],
        extract:"From your own numbers: for each counted run the bench computes the tension T from the mass you chose (T equals M times g) and the speed v from the stated frequency of the vibrator, your length and your loop count (v equals f times 2L over n), then plots your points of v squared against T. The line the law imposes must pass through the origin, because the speed vanishes with the tension, and its slope is the reciprocal of the linear density, 1 over mu, so the extraction fits this line to your points: the slope equals the sum of the products of T times v squared divided by the sum of the squares of T across your points, and the extracted density is the reciprocal of this slope in g/m, compared with the accepted value of the string fitted. As an independent cross-check the extraction also shows the slope from the lowest and highest tension points alone, and its density. The gates are stated and honest: a run recorded with the pattern off resonance does not count, because its loops are not steady, so it has no honest loop count and no defined wavelength, and the gate names it an unstable pattern; a run whose recorded loop count differs from the actual loop count of the pattern does not count, because lambda is built on the count itself, so the counting error enters the whole speed, and the gate names it a miscount; and there is no extraction before 5 counted runs at 5 different tensions.",
        watch:"Common mistakes: recording while the pattern is small and messy and has not locked yet, for drifting loops have no fixed count and the run is excluded as an unstable pattern. Counting antinodes instead of loops, or counting an end node as a loop, for a loop is what lies between two consecutive nodes and its count is what enters lambda. Recording without trimming the fine tension adjust again after changing the mass or moving the pulley, for every tension and length has its own lock. Thinking the larger mass gives more loops, when the truth is the opposite: the larger tension raises the speed, lengthens the wavelength and reduces the number of loops on the same length. Reading the length from a zero other than the tip of the vibrator: the vibrating length starts at the tip of the vibrator and ends at the tangent point of the pulley, as the teal mark draws it. Thinking the graph line may cut the speed axis at a positive value, when in truth it must pass through the origin, because v squared vanishes with the tension, and any offset in your line is evidence of a fixed error in your readings. And deleting runs from the table until the extraction gate falls after it was complete."
      }
    }
  }
});

/* The batch 51 builder is registered after its definition below. */
Object.assign(EN_T,{"90":"Melde's Experiment: Standing Waves on a String"});
Object.assign(EN_G,{"90":"You measure the linear density of a string from its standing waves by Melde's method: a string runs from an electric vibrator labelled 50 Hz over a pulley sliding along the bench to a hanging mass you choose from a labelled set, whose weight sets the tension, and at the resonant tensions the string locks into equal loops that you count by eye over a vibrating length you read by eye on the bench ruler, building your own table of at least six runs at six different tensions, plotting v squared against T, and extracting the density as the reciprocal of the slope of the line through the origin, compared with the accepted value of the string fitted, hidden until the extraction. A run recorded while the pattern stands off resonance is excluded as an unstable pattern, a run whose loop count differs from the pattern's actual count is excluded as a miscount, and with the vibrator off there is no pattern and recording is impossible."});
