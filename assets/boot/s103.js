
"use strict";
/* ---------- Batch 40 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 79: RESISTANCE MEASUREMENT WITH THE AVOMETER.
     A real analog avometer in its ohmmeter section: a series
     ohmmeter whose printed ohm scale is nonlinear and reversed
     (zero on the right, infinity on the left, divisions crowded
     at the high end), multiplier ranges of times 1, times 10,
     times 100 and times 1000, and a zero adjustment knob. The
     learner picks an unknown resistor from a set, picks the
     range himself, shorts the leads and turns the zero knob by
     hand until the needle stands on zero ohm, then connects
     the unknown, reads the needle on the ohm scale by hand,
     and computes the resistance by multiplying his scale
     reading by the range multiplier, comparing it with the
     true value and repeating with several unknowns. The
     extraction is the mean of his measurements and their
     accuracy against the true values, with the steps shown.
     The interactive touches are real and the honesty gates are
     stated in both languages: skipping the zero adjustment
     leaves a systematic shift in every measurement, so the
     gate refuses the run and names the cause and the remedy;
     a range that puts the reading in the compressed end of
     the scale gives poor resolution, so the gate warns to
     change the range; and touching both terminals while
     measuring large resistances puts the body resistance in
     parallel and deflects the reading. The generator is
     constrained at build time so that the readings of a
     perfect learner (correct zero adjustment, suitable range,
     reading at the true resolution of the scale) always stay
     within the standing 3.5 percent rule, audited adversarially
     over the whole generation space at the true scale
     resolution of every range. Distinct from experiment 61
     (the Wheatstone bridge, a null balance method) and from
     experiment 77 (solution conductivity through a cell): here
     the instrument is the analog avometer itself, its own
     internal battery and resistance set the scale, and the
     measured quantity is the resistance of solid components. */
  79:{
    n:79,kind:"bench",
    formula:"R_x = S \\times M \\qquad f = \\dfrac{R_i}{R_i + R_x} \\qquad R_i = 20 \\times M \\ \\Omega",
    init(session){
      const B={
        phase:"zero",k:avGenK(),zeroOk:false,range:10,unk:0,touch:false,connected:false,
        unks:avGenUnk(),body:avGenBody(),runs:[],tab:"t"
      };
      session.bench=B;
    },
    instructions:{
      ar:{
        aim:"قياس مقاومات مجهولة بأفوميتر تناظريقياس مقاومات مجهولة بالأفوميتر التناظري في قسم الأومميتر من قراءاتك أنت: تضبط الصفر والطرفان مقصّران حتى يقف المؤشر على صفر أوم، ثم تختار لكل مجهولة مدى المضاعفة الذي يضع المؤشر قرب منتصف المقياس وتسجّل قراءة التدريج في مضاعف المدى لأربع مجهولات مختلفة على الأقل. الاستخراج هو متوسط نسبة خطأ قياساتك ودقتها المتوسطة ضد القيم الحقيقية، وهو الحكم على إتقانك قراءة مقياس أوم معكوس غير خطي وضبطه الصفري واختيار مداه.",
        idea:"الفكرة أن قسم الأومميتر في الأفوميتر دائرة تسلسلية بسيطة: بطارية داخلية ومقاومة داخلية وملف المؤشر والمقاومة المجهولة كلها على التوالي، فيمر تيار يساوي جهد البطارية على مجموع المقاومة الداخلية والمجهولة. حين تكون المجهولة صفرًا (الطرفان مقصّران) يمر أكبر تيار فينحرف المؤشر انحرافًا كاملًا إلى أقصى اليمين، ولهذا يقع الصفر أوم يمينًا، وحين تكبر المجهولة يقل التيار فيرجع المؤشر يسارًا حتى اللانهاية عند الطرف المفتوح، ولهذا المقياس معكوس الاتجاه. ولأن كسر الانحراف يساوي المقاومة الداخلية على مجموعها مع المجهولة، علاقة كسرية غير خطية، تتسع التدريجات قرب الصفر وتتزاحم تزاحمًا شديدًا عند الطرف الأيسر العالي، فتسوء دقة القراءة هناك. وقيمة منتصف المقياس المطبوعة 20 Ω ليست صدفة: عند انحراف نصف كامل تكون المجهولة مساوية للمقاومة الداخلية نفسها، فمنتصف المقياس هو المقاومة الداخلية على المدى المختار، والمديات تغيّر المقاومة الداخلية نفسها (20 أو 200 أو 2000 أو 20000 Ω) فتنتقل نافذة القياس الدقيق معها. وبطارية الجهاز تضعف مع العمر فلا يبلغ المؤشر الصفر عند تقصير الطرفين، ومقبض الضبط الصفري يعوّض ذلك بتغيير المقاومة الداخلية حتى يقف المؤشر على الصفر، وتخطي هذا الضبط يترك إزاحة منهجية في كل قياس بعده.",
        steps:[
          "في خطوة الضبط الصفري يكون طرفا القياس مقصّرين بسلك كما ترى في مقبس القياس بالمشهد، والمؤشر واقف بعيدًا عن الصفر لأن بطارية الجهاز ضعفت مع العمر: اسحب مقبض الضبط الصفري (0Ω ADJ) أسفل القرص دائريًا حتى يقف المؤشر على علامة 0 Ω، ويُقبل وقوفه على بُعد شعرة منها في أي اتجاه فلا حاجة لمطاردة التطابق التام، ولمس نصف المقبض الأيمن أو الأيسر يحرّكه خطوة دقيقة واحدة في كل مرة للضبط النهائي، ثم اضغط زر «تأكيد الضبط الصفري: المؤشر على صفر أوم» لتثبيت الضبط والانتقال إلى القياس.",
          "إن ضغطت زر «تخطي الضبط الصفري والانتقال إلى القياس» فلن يُحسب لك أي قياس تسجّله قبل أن تضبط الصفر، لأن الإزاحة المنهجية تفسد كل القراءات معًا، وزر «قصّر الطرفين وإعادة الضبط الصفري» يعيدك إلى خطوة الضبط متى احتجت إليها.",
          "ركّب المقاومة المجهولة بالضغط عليها في صينية المجهولات بالمشهد (من 1 إلى 5)، واختر مدى المضاعفة بإدارة مفتاح المدى الدوّار أسفل القرص — اسحبه دائريًا أو المس تسمية المدى مباشرة «×1» أو «×10» أو «×100» أو «×1000» أو المس المفتاح نفسه للانتقال للمدى التالي: المدى المناسب هو الذي يجعل المؤشر يقف قرب منتصف المقياس لا مزاحمًا عند طرفيه، فغيّر المدى بنفسك حتى تصل إليه.",
          "المس المقاومة المركبة في مقبس القياس بالمشهد: تنغلق الدائرة التسلسلية وينحرف المؤشر إلى موضعه على تدريج الأوم الأحمر العلوي، ولمسها مرة أخرى يفصلها.",
          "اقرأ القيمة التي يقف عندها المؤشر على التدريج المطبوع، ثم اضغط زر «تسجيل القراءة وحساب المقاومة»: يلتقط الزر قيمة المؤشر كما هي معروضة بالضبط، وتحسب المنصة المقاومة بضربها في مضاعف المدى الذي اخترته، ويُسجَّل القياس محسوبًا أو مستبعدًا مع سبب استبعاده.",
          "اترك لوحة «لمس الطرفين بالأصابع» في المشهد مطفأة أثناء أي قياس رسمي: تشغيلها يضع مقاومة جسمك على التوازي مع المجهولة فتقف أصابع مرسومة على طرفي المقاومة وينحرف المؤشر، ومع المقاومات الكبيرة يصير الانحراف ضخمًا فيُستبعد القياس بسببه.",
          "كرر اختيار المجهولة والمدى والتوصيل والتسجيل حتى تحصل على 4 قياسات محسوبة على الأقل لأربع مجهولات مختلفة، وبدّل بين المجهولات والمديات حتى يقع كل قياس قرب منتصف المقياس.",
          "افتح تبويب «الرسم والاستخراج» واقرأ خطوات الاستخراج بأرقامك: لكل مجهولة قراءتك في مضاعف مداها تساوي مقاومتك المقاسة، ثم مقارنتها بقيمتها الحقيقية ونسبة خطئها، ثم متوسط نسب الخطأ وهو نتيجتك، ثم اضغط زر «إنهاء التجربة وحفظ النتيجة»."
        ],
        extract:"من أرقامك أنت: لكل قياس محسوب تضرب المنصة قراءة التدريج التي التقطها زر التسجيل من موضع المؤشر المعروض في مضاعف المدى الذي اخترته فتخرج مقاومتك المقاسة، وتجمع قياسات المجهولة الواحدة المحسوبة في متوسط إن قستها أكثر من مرة، ثم تقارن كل متوسط بالقيمة الحقيقية لتلك المجهولة (تُكشف القيم الحقيقية هنا في خطوات الاستخراج فقط) وتحسب نسبة خطئك فيها، ونتيجتك النهائية هي متوسط نسب الخطأ على مجهولاتك المحسوبة ودقتك المتوسطة المقابلة لها. والبوابات معلنة وصادقة: لا يُحسب قياس سُجّل والضبط الصفري غير مؤكد لأن خطأ المقبض يزيح كل القراءات إزاحة منهجية واحدة، ولا يُحسب قياس وقف مؤشره خارج نافذة الانحراف الصادقة (تحت ربع الانحراف الكامل أو فوق أربعة أخماسه) لأن التدريج هناك مضغوط أو ملتصق بالصفر فدقته فقيرة والمطلوب تغيير المدى حتى يقف المؤشر قرب المنتصف، ولا يُحسب قياس لامست فيه الطرفين معًا بمقاومة كبيرة لأن مقاومة جسمك دخلت على التوازي فأهبطت القراءة، ولا استخراج قبل 4 قياسات محسوبة لأربع مجهولات مختلفة.",
        watch:"أخطاء شائعة: تخطي الضبط الصفري طلبًا للسرعة، فيزيح خطأ المقبض كل قياساتك إزاحة منهجية واحدة وتُستبعد كلها حتى ترجع وتضبط الصفر. واختيار مدى يجعل المؤشر يقف في الطرف الأيسر المضغوط حيث تتزاحم التدريجات حتى تكاد تنطبق، فتصير القراءة تخمينًا والمطلوب رفع المضاعف، أو مدى يجعل المؤشر ملتصقًا بالصفر يمينًا والمطلوب خفض المضاعف. ولمس الطرفين بالأصابع أثناء قياس المقاومات الكبيرة، فمقاومة الجسم (بعشرات إلى مئات الكيلو أوم) تدخل على التوازي مع مجهولة بعشرات الكيلو أوم فتهبط القراءة هبوطًا كبيرًا. وقراءة التدريج الأسود السفلي الخاص بالجهد والتيار بدل تدريج الأوم الأحمر العلوي. ونسيان ضرب القراءة في مضاعف المدى عند حساب المقاومة بنفسك للمقارنة. والظن أن مقياس الأوم خطي كغيره فتقدير أن منتصفه عند نصف أكبر قيمة، والحقيقة أن تدريجه كسري غير خطي ومنتصفه المطبوع 20 Ω هو المقاومة الداخلية نفسها. وحذف قياسات من الجدول حتى تسقط بوابات الاستخراج بعد اكتمالها."
      },
      en:{
        aim:"To measure unknown resistances with an analog avometerTo measure unknown resistances with the analog avometer in its ohmmeter section from your own readings: you adjust the zero with the leads shorted until the needle stands on zero ohm, then for each unknown you choose the multiplier range that puts the needle near the centre of the scale and record the scale reading times the range multiplier for at least four different unknowns. The extraction is the mean percentage error of your measurements and their mean accuracy against the true values, the verdict on your command of reading a reversed nonlinear ohm scale, its zero adjustment and its range choice.",
        idea:"The idea is that the ohmmeter section of the avometer is a simple series circuit: an internal battery, an internal resistance, the coil of the needle and the unknown resistance, all in series, so a current passes equal to the battery voltage over the sum of the internal and unknown resistances. When the unknown is zero (the leads shorted) the largest current passes and the needle deflects fully to the far right, which is why zero ohm sits on the right, and as the unknown grows the current falls and the needle moves back leftward to infinity at the open end, which is why the scale is reversed. And because the deflection fraction equals the internal resistance over its sum with the unknown, a fractional nonlinear relation, the divisions spread out near zero and crowd severely at the high left end, so the reading accuracy is poor there. The printed centre-scale value of 20 ohm is no accident: at half full deflection the unknown equals the internal resistance itself, so the centre of the scale is the internal resistance on the chosen range, and the ranges change the internal resistance itself (20, 200, 2000 or 20000 ohm), so the window of accurate measurement moves with it. The battery of the instrument weakens with age, so the needle no longer reaches zero when the leads are shorted, and the zero adjustment knob compensates by changing the internal resistance until the needle stands on zero, and skipping this adjustment leaves a systematic shift in every measurement after it.",
        steps:[
          "In the zero adjustment step the two test leads are shorted by a wire as you see in the test socket in the scene, and the needle stands away from zero because the battery of the instrument has weakened with age: drag the zero adjustment knob (0 ohm ADJ) below the dial in a circle until the needle stands on the 0 ohm mark, and a hair's breadth either side of it is accepted, so there is no need to chase an exact coincidence: tapping the right or left half of the knob steps it by one fine step at a time for the final setting. Then press the «Confirm zero adjustment: the needle is on zero ohm» button to fix the adjustment and move on to measuring.",
          "If you press the «Skip the zero adjustment and go to measuring» button, no run you record before adjusting the zero will count for you, because the systematic shift spoils all the readings together, and the «Short the leads and repeat the zero adjustment» button returns you to the adjustment step whenever you need it.",
          "Fit the unknown resistor by tapping it in the unknowns tray in the scene (1 to 5), and choose the multiplier range by turning the rotary range switch below the dial — drag it in a circle, or tap a range label directly (times 1, times 10, times 100 or times 1000), or tap the switch itself to step to the next range: the suitable range is the one that makes the needle stand near the centre of the scale, not crowded at either of its ends, so change the range yourself until you reach it.",
          "Tap the fitted resistor in the test socket in the scene: the series circuit closes and the needle deflects to its position on the upper red ohm scale, and tapping it again releases it.",
          "Read the value at which the needle stands on the printed scale, then press the «Record the reading and compute the resistance» button: the button captures the needle value exactly as displayed, the bench computes the resistance by multiplying it by the multiplier of the range you chose, and the run is recorded counted or excluded with the cause of its exclusion.",
          "Leave the «TOUCH BOTH ENDS» finger pad in the scene switched off during any formal measurement: switching it on puts your body resistance in parallel with the unknown, drawn fingers grip both ends of the resistor and the needle deflects, and with large resistances the deflection becomes huge and the run is excluded because of it.",
          "Repeat choosing the unknown, the range, connecting and recording until you have at least 4 counted runs for four different unknowns, and alternate between the unknowns and the ranges until every run falls near the centre of the scale.",
          "Open the graph and extraction tab and read the extraction steps with your numbers: for every unknown, your reading times its range multiplier equals your measured resistance, then its comparison with its true value and its percentage error, then the mean of the percentage errors, which is your result, then press the «Finish the experiment and save my result» button."
        ],
        extract:"From your own numbers: for every counted run the bench multiplies the scale reading the record button captured from the displayed needle position by the multiplier of the range you chose, giving your measured resistance, gathers the counted runs of one unknown into a mean if you measured it more than once, then compares every mean with the true value of that unknown (the true values are revealed here in the extraction steps only) and computes your percentage error in it, and your final result is the mean of the percentage errors over your counted unknowns and the corresponding mean accuracy. The gates are stated and honest: a run recorded with the zero adjustment unconfirmed does not count, because the knob error shifts all the readings by one systematic shift; a run whose needle stood outside the honest deflection window (below a quarter of full deflection or above four fifths of it) does not count, because the scale there is compressed or pressed against zero and its resolution is poor, and what is required is to change the range until the needle stands near the centre; a run in which you touched both terminals together on a large resistance does not count, because your body resistance entered in parallel and pulled the reading down; and there is no extraction before 4 counted runs for four different unknowns.",
        watch:"Common mistakes: skipping the zero adjustment for speed, so the knob error shifts all your measurements by one systematic shift and they are all excluded until you go back and adjust the zero. Choosing a range that makes the needle stand in the compressed left end, where the divisions crowd until they nearly coincide, so the reading becomes a guess and what is required is to raise the multiplier, or a range that presses the needle against zero on the right, where what is required is to lower the multiplier. Touching both terminals with the fingers while measuring large resistances, for the body resistance (tens to hundreds of kilo-ohms) enters in parallel with an unknown of tens of kilo-ohms and pulls the reading down greatly. Reading the lower black scale of voltage and current instead of the upper red ohm scale. Forgetting to multiply the reading by the range multiplier when computing the resistance yourself for comparison. Thinking the ohm scale is linear like the others and estimating its centre at half its largest value, when in truth its grading is fractional and nonlinear and its printed centre of 20 ohm is the internal resistance itself. And deleting runs from the table until the extraction gates fall after they were complete."
      }
    }
  }
});

/* Exp 79 bench registration lives in labs/exp79.v1.js (Lab System V2 module split). */
Object.assign(EN_T,{"79":"Resistance Measurement with the Multimeter (Avometer)"});
Object.assign(EN_G,{"79":"To measure unknown resistances with the analog avometer in its ohmmeter section from your own readings: you adjust the zero with the leads shorted until the needle stands on zero ohm, then for each unknown you choose the multiplier range that puts the needle near the centre of the scale and record the scale reading times the range multiplier for at least four different unknowns. The extraction is the mean percentage error of your measurements and their mean accuracy against the true values, the verdict on your command of reading a reversed nonlinear ohm scale, its zero adjustment and its range choice."});
