
"use strict";
/* ============================================================
   NUCLEAR ROUND N1: descriptor replacement and builder
   registration for Experiments 36 and 41 (see the paradigm
   comment at the head of the Exp 36 block). The new init
   functions are method-form, exactly like the shipped ones,
   and deal the SAME generator values the shipped init dealt
   (one C from LAB_RU.Cset; one B from LAB_GM.Bset and one K
   from LAB_GM.Kset); the samples tray then carries those
   dealt values as sample 1 and the remaining distinct
   values of the same sets as samples 2 and 3.
   ============================================================ */
Object.assign(LAB_DEFS,{
  36:{
    n:36,kind:"bench",
    formula:"N(\\theta) \\propto \\frac{1}{\\sin^{4}(\\theta/2)}",
    init(session){
      const C1=LAB_RU.Cset[ri(0,LAB_RU.Cset.length-1)];
      const rest=LAB_RU.Cset.filter(v=>v!==C1);
      const samples=[{C:C1,rows:[]},{C:rest[0],rows:[]},{C:rest[1],rows:[]}];
      session.bench={samples:samples,ix:0,C:C1,power:false,ang:20,tblOpen:false,sel:"arm",kbd:"arm"};
      session.rows=samples[0].rows;
    },
    instructions:{
      ar:{
        aim:"قياس كيف ينهار معدّل تشتت جسيمات ألفا مع زاوية التشتت، والتحقق من قانون رذرفورد بأسّه الرابع.",
        idea:"الذرة فراغ أغلبها: جسيم ألفا الذي يعبر بعيدًا عن النواة الضئيلة لا يكاد يشعر بشيء فيمضي مستقيمًا، ولهذا تعبر معظم الجسيمات الرقاقة من غير انحراف يذكر. والذي يقترب من النواة يصده تنافر كولوم بقوة، وكلما كبرت زاوية التشتت المطلوبة وجب أن يكون الاقتراب أوثق وأنذر، فينهار المعدّل مع الزاوية انهيارًا حادًا يصفه نموذج رذرفورد: المعدّل يتناسب مع واحد على جيب نصف الزاوية مرفوعًا للأس الرابع. على الصينية ثلاث مجموعات مصدر ورقاقة، لكل منها ثابت مصدرها الخاص من مجموعة المولّد نفسها، ولكل مجموعة جدولها ورسومها واستخراجها المحفوظة؛ وإكمال مجموعة واحدة يحقق هدف التجربة.",
        steps:[
          "المس مجموعة المصدر والرقاقة الأولى على الصينية أعلى يسار مساحة العمل لتركيبها، ثم المس مفتاح الطاقة المرسوم على وحدة عدّاد ألفا أعلى اليمين لتشغيلها. لاحظ فترة العدّ المعلنة: 60 ثانية من زمن التجربة، وأن ساعة الإيقاف تعرض زمن التجربة بمقياس مضغوط معلن، عشر ثوانٍ تجريبية لكل ثانية حقيقية.",
          "اسحب ذراع الكاشف بيدك حول المنقلة حتى يقف رأس الكاشف على زاويتك الأولى الصغيرة، 15 درجة مثلًا، على التدريج المطبوع، واقرأ الزاوية الواقفة في نافذة الزاوية أسفل المشهد. للضبط الدقيق المس وسادتي الخطوة ±1° بجانب النافذة: كل ضغطة درجة واحدة وتعمل عند الضغط نفسه. وكل صف يُختم بالزاوية الواقفة نفسها على التدريج.",
          "شغّل ساعة الإيقاف بزرها واترك العدّاد يجمع طوال الفترة كاملة، ثم أوقفها عند 60.0 ثانية بالضبط قدر استطاعتك: العدّ الصادق هو عدّ الفترة الكاملة، وزمنك أنت هو ما يُسجَّل في الصف. والتسجيل لا يُقبل إلا لعدّ بلغ نهاية الفترة المعلنة: لو أوقفت الساعة مبكرًا أعد تشغيلها من حيث توقفت ليكمل العدّاد جمعه حتى 60.0 ثانية.",
          "اضغط زر «تسجيل هذا العدّ»: يحفظ الصف في جدول هذه المجموعة (افتحه بزر الجدول داخل مساحة العمل) الزاوية والزمن والعدد الصحيح الذي جمعه العدّاد والمعدّل المحسوب منهما، وهي القيم الواقفة نفسها على التدريج والساعة والشاشة.",
          "كرر عند ست زوايا على الأقل موزعة من الصغيرة إلى الكبيرة حتى 60 درجة، وبينها حتمًا الزاويتان المعلنتان 20 و40 درجة اللتان يقارن الاستخراج معدّليهما. وباللوحة المفاتيح: اضغط مساحة العمل للتركيز، والأسهم الأفقية تختار العنصر (المجموعات، مفتاح الطاقة، ذراع الكاشف، الوسادتان)، والرأسية تضبط الزاوية درجة درجة، والإدخال يشغّل العنصر المختار.",
          "انزل إلى الرسوم والاستخراج أسفل مساحة العمل: اقرأ ميل خط اللوغاريتمات مقابل ناقص 4 ونسبة معدّليك عند 20 و40 درجة مقابل نسبة النموذج، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"تحسب المنصة معدّل كل صف من عددك وزمنك أنت، وترسم المعدّل مقابل الزاوية، ثم ترسم لوغاريتم المعدّل مقابل لوغاريتم جيب نصف الزاوية وتُمرّر خط أفضل مطابقة: ميله يجب أن يساوي ناقص 4 في نموذج رذرفورد، وتُظهر المنصة نسبة الفرق بين ميلك وناقص 4. وتقارن أيضًا نسبة معدّليك عند 20 و40 درجة بنسبة النموذج عند الزاويتين نفسيهما مع نسبة الخطأ.",
        watch:"أخطاء شائعة: إيقاف العدّ قبل نهاية الفترة المعلنة، فالعدود القصيرة عند الزوايا الكبيرة أعداد صغيرة يتضخم فيها أثر أي تقريب، ولهذا ترفض المنصة أي عدّ لم يكمل الفترة المعلنة. وتغيير الزاوية في منتصف العدّ بسحب الذراع أو بالوسادتين: تغيير الزاوية يصفّر العدّاد والساعة، فأكمل عدّ كل زاوية حتى النهاية قبل أن تلمس الذراع. وتكديس زواياك كلها صغيرة: الميل اللوغاريتمي يحتاج زوايا كبيرة أيضًا، فوزّعها حتى 60 درجة. وخلط صفوف المجموعات: كل مجموعة لها جدولها المحفوظ، فأنهِ عدّك بالمجموعة المركبة قبل أن تبدّلها."
      },
      en:{
        aim:"To measure how the scattering rate of alpha particles collapses with scattering angle, and to test Rutherford's fourth-power law.",
        idea:"The atom is mostly empty space: an alpha particle passing far from the tiny nucleus feels almost nothing and goes straight on, which is why most particles cross the foil with barely any deflection. One that comes close is repelled hard by the Coulomb force, and the larger the scattering angle demanded, the closer and rarer the approach must be, so the rate collapses steeply with angle. The Rutherford model describes that collapse: the rate is proportional to one over sine of half the angle raised to the fourth power. On the tray stand three source and foil sets, each with its own source constant from the bench's own generator set, and each set keeps its own preserved table, graphs and extraction; completing one set satisfies the goal of the experiment.",
        steps:[
          "Tap the first source and foil set on the tray at the top left of the workspace to fit it, then tap the drawn power rocker on the alpha counter unit at the top right to switch it on. Note the stated counting interval: 60 seconds of experiment time, and that the stopwatch displays experiment time on a declared compressed scale, ten experiment seconds for each real second.",
          "Drag the detector arm by hand around the protractor until the detector head stands on your first small angle, 15 degrees for example, on the printed scale, and read the standing angle in the angle window at the foot of the scene. For fine adjustment tap the ±1° step pads beside the window: one tap is one degree, applied at the press itself. Every row is stamped with the standing angle itself on the scale.",
          "Start the stopwatch with its own button and let the counter accumulate for the whole interval, then stop it as exactly at 60.0 seconds as you can: an honest count is a full-interval count, and your own time is what the row records. And recording is accepted only for a count that reaches the end of the stated interval: if you stopped the watch early, restart it where it stopped and the counter keeps accumulating up to 60.0 seconds.",
          "Press Record this count: the row is stored in the table of this set (open it with the table button inside the workspace) with the angle, your counting time, the integer count the counter accumulated, and the rate computed from them, being the standing values themselves on the scale, the watch and the screen.",
          "Repeat at at least six angles spread from small to large up to 60 degrees, necessarily including the two stated angles of 20 and 40 degrees whose rates the extraction compares. By keyboard: tap the workspace to focus it, the horizontal arrows choose the control (the sets, the power rocker, the detector arm, the two pads), the vertical arrows step the angle degree by degree, and Enter operates the selected control.",
          "Go down to the graphs and extraction below the workspace: read the slope of your log-log line against minus 4 and your rate ratio at 20 and 40 degrees against the model ratio, then press the finish button."
        ],
        extract:"The bench computes each row's rate from your own count and time, plots rate against angle, then plots log rate against log sine of half the angle and fits a best fit line: its slope should equal minus 4 in the Rutherford model, and the bench shows the percentage difference between your slope and minus 4. It also compares your rate ratio at 20 and 40 degrees with the model ratio at the same two angles, with its percentage error.",
        watch:"Common mistakes: stopping the count before the stated interval ends, since the counts at large angles are small numbers in which any rounding looms large, which is why the bench refuses any count that has not completed the stated interval. Changing the angle in the middle of a count, by dragging the arm or by the pads: changing the angle resets the counter and the watch, so finish each angle's count to the end before you touch the arm. Crowding all your angles at the small end: the log-log slope needs large angles too, so spread them out to 60 degrees. And mixing the rows of the sets: each set has its own preserved table, so finish your count with the fitted set before you swap it."
      }
    }
  },
  41:{
    n:41,kind:"bench",
    formula:"R(d) = R_b + \\frac{K}{d^2}",
    init(session){
      const B1=LAB_GM.Bset[ri(0,LAB_GM.Bset.length-1)],K1=LAB_GM.Kset[ri(0,LAB_GM.Kset.length-1)];
      const restB=LAB_GM.Bset.filter(v=>v!==B1),restK=LAB_GM.Kset.filter(v=>v!==K1);
      const samples=[{B:B1,K:K1,bg:null,rows:[]},{B:restB[0],K:restK[0],bg:null,rows:[]},{B:restB[1],K:restK[1],bg:null,rows:[]}];
      session.bench={samples:samples,ix:0,B:B1,K:K1,bg:null,power:false,stage:1,d:20,tblOpen:false,kbd:"carriage",shutTo:0,shutFrom:0,shutT0:0,shutDur:LAB_GM.SHUT,shutMove:false};
      session.rows=samples[0].rows;
    },
    instructions:{
      ar:{
        aim:"قياس معدّل عدّ مصدر مشع عند مسافات مختلفة بعد طرح الخلفية، والتحقق من قانون التربيع العكسي للإشعاع.",
        idea:"المصدر النقطي يشعّ في كل الاتجاهات، فتنتشر طاقته على سطح كرة يكبر بمربع المسافة، ولهذا يهبط المعدّل الذي يبلغ العدّاد بمربع المسافة لا بمقدارها. لكن العدّاد لا يعدّ المصدر وحده أبدًا: إشعاع الخلفية من الصخور والكون يضيف عدّاته في كل قياس، فأي عدّ بلا طرح للخلفية يقيس المصدر والبيئة معًا. ولهذا الترتيب إلزامي لكل مصدر: الخلفية أولًا بالمصراع مغلقًا، ثم المصدر بالمصراع مفتوحًا، والطرح من كل صف. على الصينية ثلاثة مصادر كوبالت 60، لكل منها خلفيته وثابته الخاصان من مجموعتَي المولّد نفسهما، ولكل مصدر خلفيته المقاسة وجدوله ورسومه واستخراجه المحفوظة؛ وإكمال مصدر واحد يحقق هدف التجربة.",
        steps:[
          "المس المصدر الأول على الصينية أعلى يسار مساحة العمل لتركيبه، ثم المس مفتاح الطاقة المرسوم على وحدة العدّاد أعلى اليمين لتشغيلها، وابقَ في المرحلة الأولى: مصراع الرصاص منزلق مغلق على المصدر فوق عربته، فالعدّاد الآن يعدّ إشعاع الخلفية وحده. المصراع يعمل باللمس على غطائه الرصاصي المرسوم فوق المصدر في المشهد، وينزلق فعلًا حتى يستقر، وحركته تصفّر أي عدّ جارٍ.",
          "شغّل ساعة الإيقاف بزرها واترك العدّاد يجمع طوال فترة العدّ المعلنة كاملة، 60 ثانية من زمن التجربة، ثم أوقفها قرب 60.0 قدر استطاعتك: زمنك أنت هو ما يُسجَّل ويُحسب به المعدّل. والتسجيل لا يُقبل إلا لعدّ أكمل الفترة المعلنة كاملة: لو أوقفت الساعة مبكرًا أعد تشغيلها من حيث توقفت ليكمل العدّاد جمعه حتى 60.0 ثانية.",
          "اضغط زر تسجيل عدّ الخلفية: تحفظ المنصة لهذا المصدر العدد والزمن ومعدّل الخلفية المحسوب منهما مختومًا بالمصراع مغلقًا، وهو ما ستطرحه من كل صف لاحق لهذا المصدر.",
          "افتح المرحلة الثانية من شريحة المرحلة، ثم المس غطاء مصراع الرصاص حتى يرتفع عن المصدر تمامًا ويستقر مفتوحًا: ما دام المصراع مغلقًا أو يتحرك لا يُسجَّل أي صف في هذه المرحلة. اسحب عربة المصدر بيدك على امتداد القضيب حتى تقف على مسافتك الأولى واقرأها على تدريج السنتيمتر في المشهد وفي الشريط المكبر أسفله وفي نافذة المسافة، وللضبط الدقيق المس وسادتي خطوة السنتيمتر ±1 سم بجانب النافذة: كل ضغطة سنتيمتر واحد عند الضغط نفسه.",
          "عُدّ بالطريقة نفسها وبالفترة نفسها بالضبط، 60 ثانية من زمن التجربة، ثم سجّل العدّ: يحفظ الصف في جدول هذا المصدر (افتحه بزر الجدول داخل مساحة العمل) المسافة والعدد الكلي والمعدّل المصحح بخلفية هذا المصدر مختومًا بالمصراع مفتوحًا.",
          "كرر عند خمس مسافات مختلفة على الأقل منتشرة على القضيب، وبينها حتمًا المسافتان المعلنتان 15 و30 سم، ومسافة عند 35 سم أو أبعد. وباللوحة المفاتيح: اضغط مساحة العمل للتركيز، والأسهم الأفقية تختار العنصر (المصادر، مفتاح الطاقة، العربة، المصراع، الوسادتان)، والرأسية تحرك العربة سنتيمترًا سنتيمترًا، والإدخال يشغّل العنصر المختار.",
          "انزل إلى الرسم والاستخراج أسفل مساحة العمل: اقرأ ثابت مصدرك من الميل، ونسبة معدّليك عند 15 و30 سم مقابل تنبؤ التربيع العكسي 4، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"تحسب المنصة معدّل كل صف من عددك وزمنك أنت، وتطرح منه معدّل خلفية هذا المصدر المقاس، ثم ترسم المعدّل المصحح مقابل 1000 على مربع المسافة وتُمرّر خط أفضل مطابقة بالمربعات الصغرى: ميله مضروبًا في 1000 هو ثابت مصدرك K، وتقارنه المنصة بثابت هذا المصدر الحقيقي مع نسبة الفرق. وتقارن أيضًا نسبة معدّليك المصححين عند 15 و30 سم بالتنبؤ الدقيق لقانون التربيع العكسي: مضاعفة المسافة تجعل المعدّل الربع، فالنسبة 4 بالضبط، مع نسبة الفرق.",
        watch:"أخطاء شائعة: تخطي قياس خلفية المصدر المركب أو قياسها بعد المصدر، فكل عدّ يشمل الخلفية والطرح لا يصح إلا بخلفية مقاسة للمصدر نفسه في الجلسة نفسها، ولكل مصدر على الصينية خلفيته الخاصة المحفوظة معه. وتسجيل الخلفية والمصراع مفتوح أو صف مصدر والمصراع مغلق: المنصة ترفض الاثنين، فحالة المصراع جزء من القياس نفسه وتُختم على كل صف. وتغيير فترة العدّ بين الصفوف أو الاكتفاء بعدّ قصير: الفترة المختلفة تجعل الأعداد غير قابلة للمقارنة، والعدّ القصير عند المسافات البعيدة أعداده صغيرة والخلفية جزء كبير منها فتتشوه معدّلاته، ولهذا لا يُسجَّل إلا عدّ الفترة الكاملة. وتغيير المسافة بسحب العربة أو بالوسادتين أو تحريك المصراع في منتصف العدّ: كلها تصفّر العدّاد والساعة، فأكمل عدّ كل مسافة حتى النهاية والمصراع مستقر."
      },
      en:{
        aim:"To measure the count rate of a radioactive source at several distances after subtracting the background, and to test the inverse square law for radiation.",
        idea:"A point source radiates in every direction, so its energy spreads over the surface of a sphere that grows with the square of the distance, and the rate reaching the counter falls with the square of the distance, not with the distance itself. But the counter never counts the source alone: background radiation from rocks and the cosmos adds its counts to every measurement, so any count without a background subtraction measures the source and the environment together. That is why the order is compulsory for every source: background first with the shutter closed, then the source with the shutter open, and the subtraction applied to every row. On the tray stand three cobalt-60 sources, each with its own background and constant from the bench's own generator sets, and each source keeps its own measured background, table, graphs and extraction; completing one source satisfies the goal of the experiment.",
        steps:[
          "Tap the first source on the tray at the top left of the workspace to fit it, then tap the drawn power rocker on the counter unit at the top right to switch it on, and stay in stage one: the lead shutter is slid closed over the source on its carriage, so the counter now counts background radiation alone. The shutter is worked by tapping its drawn lead cover over the source in the scene, and it really slides until it settles; moving it resets any count in progress.",
          "Start the stopwatch with its own button and let the counter accumulate for the full stated counting interval, 60 seconds of experiment time, then stop it as close to 60.0 as you can: your own time is what is recorded and what the rate is computed from. Recording is accepted only for a count that completes the full stated interval: if you stop the watch early, restart it where it stopped and the counter will keep accumulating until 60.0 seconds.",
          "Press Record the background count: the bench stores for this source the count, the time, and the background rate computed from them, stamped with the shutter closed, which it will subtract from every later row of this source.",
          "Open stage two from the stage chip, then tap the lead shutter cover until it sits fully clear of the source and settles open: while the shutter is closed or still moving, no row of this stage is recorded. Drag the source carriage by hand along the rail until it stands on your first distance and read it on the centimetre scale in the scene, on the enlarged strip below it and in the distance window; for fine adjustment tap the ±1 cm step pads beside the window: one tap is one centimetre, at the press itself.",
          "Count in exactly the same way over exactly the same interval, 60 seconds of experiment time, then record the count: the row is stored in the table of this source (open it with the table button inside the workspace) with the distance, the total count, and the rate corrected by the background of this source, stamped with the shutter open.",
          "Repeat at at least five different distances spread along the rail, necessarily including the two stated distances of 15 and 30 cm, and one distance at 35 cm or further. By keyboard: tap the workspace to focus it, the horizontal arrows choose the control (the sources, the power rocker, the carriage, the shutter, the two pads), the vertical arrows move the carriage centimetre by centimetre, and Enter operates the selected control.",
          "Go down to the graph and extraction below the workspace: read your source constant from the slope, and your rate ratio at 15 and 30 cm against the inverse square prediction of 4, then press the finish button."
        ],
        extract:"The bench computes each row rate from your own count and time, subtracts the measured background rate of this source, then plots the corrected rate against 1000 over distance squared and fits a least squares line: its slope times 1000 is your source constant K, which the bench compares with the true constant of this source, with the percentage difference. It also compares your corrected rate ratio at 15 and 30 cm with the exact prediction of the inverse square law: doubling the distance quarters the rate, so the ratio is exactly 4, with the percentage difference.",
        watch:"Common mistakes: skipping the background measurement of the fitted source or measuring it after the source, since every count includes the background and the subtraction is only valid with a background measured for this very source in the same session, and every source on the tray has its own background preserved with it. Recording the background with the shutter open, or a source row with the shutter closed: the bench refuses both, because the shutter state is part of the measurement itself and is stamped on every row. Changing the counting interval between rows, or settling for a short count: different intervals make the counts not directly comparable, and a short count at the far distances holds few counts with the background a large share of them, so its rates distort, which is why only a full interval count is recorded. And changing the distance, by dragging the carriage or by the pads, or moving the shutter in the middle of a count: all of them reset the counter and the watch, so finish each distance count to the end with the shutter settled."
      }
    }
  }
});
LAB_BENCH_BUILDERS[36]=buildRu2Bench;
LAB_BENCH_BUILDERS[41]=buildGm2Bench;
