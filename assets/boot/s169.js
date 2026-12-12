
"use strict";
/* ============================================================
   NUCLEAR ROUND N2: descriptor replacement and builder
   registration for Experiments 42 and 43 (see the paradigm
   comment at the head of the Exp 42 block). The new init
   functions are method-form, exactly like the shipped ones,
   and deal the SAME generator values the shipped init dealt
   (one TH, A0 and bg drawn independently from the LAB_HL
   sets for Exp 42; one beOffer list for Exp 43); the trays
   then carry those dealt values as sample 1 (or list 1) and
   the remaining distinct values of the same generator as
   samples 2 and 3.
   ============================================================ */
Object.assign(LAB_DEFS,{
  42:{
    n:42,kind:"bench",
    formula:"N(t) = N_0\\,e^{-\\lambda t}, \\quad T_{1/2} = \\frac{\\ln 2}{\\lambda}",
    init(session){
      const TH1=LAB_HL.THset[ri(0,LAB_HL.THset.length-1)];
      const A01=LAB_HL.A0set[ri(0,LAB_HL.A0set.length-1)];
      const BG1=LAB_HL.BGset[ri(0,LAB_HL.BGset.length-1)];
      const mk=(TH,A0,bg)=>({TH:TH,A0:A0,bg:bg,lam:Math.LN2/TH,phase:"bg",bgMeas:null,nextWin:0,rows:[]});
      const rTH=LAB_HL.THset.filter(v=>v!==TH1),rA0=LAB_HL.A0set.filter(v=>v!==A01),rBG=LAB_HL.BGset.filter(v=>v!==BG1);
      const samples=[mk(TH1,A01,BG1),mk(rTH[0],rA0[0],rBG[0]),mk(rTH[1],rA0[1],rBG[1])];
      session.bench={samples:samples,ix:0,TH:TH1,A0:A01,bg:BG1,lam:Math.LN2/TH1,phase:"bg",bgRate:null,bgN:0,bgT:0,nextWin:0,power:false,tblOpen:false,kbd:"castle"};
      session.rows=samples[0].rows;
    },
    instructions:{
      ar:{
        aim:"قياس عمر النصف لنظير مشع قصير العمر من أعداد فترات متساوية على ساعة التجربة، عبر رسم لوغاريتم العدد مقابل الزمن.",
        idea:"عمر النصف هو الزمن الذي يتنصّف فيه نشاط العينة مهما كان النشاط الحالي: من 800 إلى 400 في عمر نصف، ثم إلى 200 في التالي، فالتنصيف يتكرر ولا يصل الباقي إلى الصفر أبدًا، وهذا هو معنى الاضمحلال الأسي. ولأن كل فترة زمنية ثابتة تضرب النشاط في العامل نفسه، فإن أخذ اللوغاريتم الطبيعي للعدد يحوّل هذا الضرب المتكرر إلى طرح ثابت، فيستقيم المنحنى الأسي على خط ميله يساوي سالب ثابت الاضمحلال. وكل فترة تحمل في عددها نصيب الخلفية أيضًا، ولهذا تُقاس الخلفية أولًا في خطوة تمهيدية والعينة محجوبة بقلعة الرصاص، وتطرحها المنصة من كل فترة بشفافية في حساب الصف. على الصينية ثلاث عينات، لكل منها عمر نصفها ونشاطها وخلفيتها الخاصة من مجموعات المولّد نفسها، ولكل عينة خلفيتها المقاسة وجدولها ورسمها واستخراجها المحفوظة؛ وإكمال عينة واحدة يحقق هدف التجربة.",
        steps:[
          "المس العينة الأولى على الصينية أعلى يسار مساحة العمل لتركيبها، ثم المس مفتاح الطاقة المرسوم على وحدة عدّاد جايجر أعلى اليمين لتشغيلها، وابقَ في الخطوة التمهيدية: العينة محجوبة بقلعة الرصاص على رافعتها، فالعدّاد يعدّ الخلفية وحدها. لاحظ فترة الخلفية المعلنة: 60 ثانية من زمن التجربة، وأن ساعة الإيقاف تعرض زمن التجربة بمقياس مضغوط معلن، ست ثوانٍ تجريبية لكل ثانية حقيقية.",
          "شغّل ساعة الإيقاف بزرها واترك العدّاد يجمع 60 ثانية من زمن التجربة كاملة، ثم أوقفها وسجّل عدّ الخلفية من زر التسجيل: تحفظ المنصة لهذه العينة العدد والزمن ومعدّل الخلفية في الفترة الواحدة لتطرحه من كل فترة لاحقة. والتسجيل لا يُقبل إلا لعدّ أكمل الفترة المعلنة كاملة: لو أوقفت الساعة مبكرًا أعد تشغيلها من حيث توقفت ليكمل العدّاد جمعه حتى 60.0 ثانية.",
          "المس قلعة الرصاص المرسومة فوق القارورة في المشهد (أو القارورة نفسها) فترتفع القلعة على رافعتها وتُكشف العينة ويبدأ تشغيلها من زمن صفر: القلعة لا ترتفع قبل قياس خلفية العينة المركبة، فالخلفية تُقاس أولًا دائمًا.",
          "شغّل ساعة الإيقاف فورًا واتركها تعمل طوال التشغيل كله، فهي ساعة اضمحلال هذه العينة، وشريط الفترات أسفل المشهد يريك الفترات العشرين وموضع زمنك الجاري عليها. وإطفاء الطاقة يجمد زمن التجربة فلا تضيع فترة من غير عدّ.",
          "حين تكتمل الفترة الأولى عند 15 ثانية اضغط زر تسجيل الفترة المكتملة: يحفظ الصف في جدول هذه العينة (افتحه بزر الجدول داخل مساحة العمل) زمن منتصف الفترة وعددها الخام كما وقف على شاشة العدّاد وعددها المصحح بخلفية هذه العينة ولوغاريتم العدد المصحح.",
          "كرر التسجيل مع اكتمال كل فترة تالية بالترتيب حتى تسجّل سبع فترات على الأقل من البداية، وتستطيع المتابعة حتى عشرين فترة ما دامت الأعداد واضحة. وباللوحة المفاتيح: اضغط مساحة العمل للتركيز، والأسهم الأفقية تختار العنصر (العينات، مفتاح الطاقة، قلعة الرصاص)، والإدخال يشغّل العنصر المختار.",
          "انزل إلى الرسم والاستخراج أسفل مساحة العمل: اقرأ ثابت الاضمحلال من مقدار الميل، وعمر نصفك من ln2 عليه، وقارنه بعمر النصف المقبول لهذه العينة، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"ترسم المنصة لوغاريتم العدد المصحح لكل فترة من فتراتك مقابل زمن منتصفها وتُمرّر خط أفضل مطابقة بالمربعات الصغرى. مقدار ميل الخط هو ثابت الاضمحلال λ الذي قسته، وعمر نصفك هو ln2 مقسومًا على λ، وتقارنه المنصة بعمر النصف المقبول لعينة هذه الجلسة وبثابت الاضمحلال المقبول، مع نسبة خطأ عمر النصف. الخلفية التي قستها في الخطوة التمهيدية لهذه العينة مطروحة سلفًا من كل عدد مصحح، ويعرض الجدول العدد الخام والمصحح معًا لترى الطرح بنفسك.",
        watch:"أخطاء شائعة: تخطي الخطوة التمهيدية أو نسيان أن الخلفية جزء من كل عدد خام، فالأعداد المتأخرة الصغيرة أكثرها حساسية لطرح خاطئ، ولكل عينة على الصينية خلفيتها الخاصة المقاسة لها وحدها. وكسر تساوي الفترات: الاستقامة اللوغاريتمية تبنى على فترات متساوية قدرها 15 ثانية من البداية، فلا تبدأ التسجيل من منتصف التشغيل. وإيقاف ساعة الإيقاف في منتصف التشغيل ثم استئنافها ونسيان أن زمن الاضمحلال هو زمن الساعة نفسه: ما تراه على الساعة هو عمر العينة في هذا التشغيل، فحافظ على تشغيلها. وتبديل العينة في منتصف عدّ فترة: التبديل يصفّر الساعة، فأكمل فترتك الجارية وسجّلها قبل أن تلمس عينة أخرى."
      },
      en:{
        aim:"To measure the half-life of a short-lived radioactive isotope from the counts of equal intervals on the experiment clock, by plotting the logarithm of the count against time.",
        idea:"The half-life is the time in which the activity of the sample halves, whatever the current activity is: from 800 to 400 in one half-life, then to 200 in the next, so the halving repeats and the remainder never reaches zero, and that is what exponential decay means. Because every fixed time interval multiplies the activity by the same factor, taking the natural logarithm of the count turns that repeated multiplication into a constant subtraction, and the exponential curve straightens onto a line whose slope equals minus the decay constant. Every interval also carries the background share in its count, which is why the background is measured first in a preliminary step with the sample shielded by the lead castle, and the bench subtracts it from every interval transparently in the row computation. On the tray stand three samples, each with its own half-life, activity and background from the bench's own generator sets, and each sample keeps its own measured background, table, graph and extraction; completing one sample satisfies the goal of the experiment.",
        steps:[
          "Tap the first sample on the tray at the top left of the workspace to fit it, then tap the drawn power rocker on the Geiger counter unit at the top right to switch it on, and stay in the preliminary step: the sample is shielded by the lead castle on its hoist, so the counter counts the background alone. Note the stated background interval: 60 seconds of experiment time, and that the stopwatch displays experiment time on a declared compressed scale, six experiment seconds for each real second.",
          "Start the stopwatch with its own button and let the counter accumulate for the full 60 seconds of experiment time, then stop it and record the background count with the record button: the bench stores for this sample the count, the time, and the background rate per interval, to subtract from every later interval. Recording is accepted only for a count that completes the full stated interval: if you stop the watch early, restart it where it stopped and the counter will keep accumulating until 60.0 seconds.",
          "Tap the drawn lead castle over the vial in the scene (or the vial itself) and the castle rises on its hoist, the sample is exposed, and its run starts from time zero: the castle does not rise before the background of the fitted sample is measured, because the background is always measured first.",
          "Start the stopwatch at once and leave it running for the whole run, because it is the decay clock of this sample, and the interval strip at the foot of the scene shows you the twenty intervals and the position of your running time on them. Switching the power off freezes experiment time so no interval passes uncounted.",
          "When the first interval completes at 15 seconds, press Record the next completed interval: the row is stored in the table of this sample (open it with the table button inside the workspace) with the interval midpoint time, its raw count as it stood on the counter screen, its count corrected by the background of this sample, and the logarithm of the corrected count.",
          "Repeat the recording as each following interval completes, in order, until you have recorded at least seven intervals from the start; you may continue up to twenty intervals while the counts stay clear. By keyboard: tap the workspace to focus it, the horizontal arrows choose the control (the samples, the power rocker, the lead castle), and Enter operates the selected control.",
          "Go down to the graph and extraction below the workspace: read the decay constant from the magnitude of the slope, and your half-life as ln 2 over it, and compare it with the accepted half-life of this sample, then press the finish button."
        ],
        extract:"The bench plots the logarithm of the corrected count of each of your intervals against its midpoint time and fits a least squares line. The magnitude of the slope is your measured decay constant λ, and your half-life is ln 2 divided by λ, which the bench compares with the accepted half-life of this session sample and with the accepted decay constant, with the percentage error of the half-life. The background you measured in the preliminary step of this sample is already subtracted from every corrected count, and the table shows the raw and corrected counts together so you can see the subtraction yourself.",
        watch:"Common mistakes: skipping the preliminary step or forgetting that the background is part of every raw count, since the small late counts are the most sensitive to a wrong subtraction, and every sample on the tray has its own background measured for it alone. Breaking the equality of the intervals: the logarithmic straight line is built on equal intervals of 15 seconds from the start, so do not begin recording in the middle of the run. And stopping the stopwatch in the middle of the run and forgetting that the decay time is the stopwatch time itself: what you see on the watch is the age of the sample in this run, so keep it running. And swapping the sample in the middle of an interval count: swapping resets the watch, so finish and record your running interval before you touch another sample."
      }
    }
  },
  43:{
    n:43,kind:"bench",
    formula:"B = [Z\\,m_H + (A - Z)\\,m_n - M] \\times 931.5",
    init(session){
      const o1=beOffer();
      const o2=be2OfferDistinct([o1]);
      const o3=be2OfferDistinct([o1,o2]);
      const samples=[o1,o2,o3].map(off=>({offer:off,sel:off[0].key,peakPick:null,rows:[]}));
      session.bench={samples:samples,ix:0,offer:o1,sel:o1[0].key,peakPick:null,power:false,tblOpen:false,kbd:"n0"};
      session.rows=samples[0].rows;
    },
    instructions:{
      ar:{
        aim:"بناء منحنى طاقة الربط لكل نيوكليون من كتل ذرية تقرؤها بنفسك على لوحة كتلة دقيقة، وتحديد أكثر النوويات استقرارًا.",
        idea:"حين تتجمع البروتونات والنيوترونات في نواة تكون كتلة النواة أقل من مجموع كتل مكوناتها منفصلة، والكتلة الناقصة لم تختف: تحوّلت إلى طاقة الربط التي تمسك النواة، بمكافئ أينشتاين بين الكتلة والطاقة، فكل وحدة كتل ذرية ناقصة تساوي 931.5 MeV من الطاقة. والمقارنة العادلة بين النوويات ليست بطاقة الربط الكلية، فهي تكبر مع حجم النواة وحده، بل بطاقة الربط لكل نيوكليون: نصيب النيوكليون الواحد، وهو ما يقرر استقرار النواة حقًا. والمنحنى يصعد من النوويات الخفيفة إلى قمة عند الحديد ثم يهبط ببطء نحو الثقيلة، ولهذا تكسب الخفيفة طاقة بالاندماج والثقيلة بالانشطار، وكلاهما يتحرك نحو القمة. على الصينية ثلاث قوائم نوويات من مولّد الجلسة نفسه، لكل قائمة جدولها ورسمها واستخراجها المحفوظة؛ وإكمال قائمة واحدة يحقق هدف التجربة.",
        steps:[
          "المس القائمة الأولى على الصينية أعلى يسار مساحة العمل لتركيبها، ثم المس مفتاح الطاقة المرسوم على وحدة لوحة الكتلة الدقيقة أعلى اليمين لتشغيلها فتضيء اللوحة. لاحظ الثوابت المعلنة على لوحتها في المشهد: كتلة ذرة الهيدروجين 1.007825 u وكتلة النيوترون 1.008665 u وتحويل 931.5 MeV لكل وحدة كتل، وهي الثوابت التي تحسب بها المنصة.",
          "المس قارورة نواة على رف العينات أسفل المشهد فتحمَّل نواتها في مصدر تأين المطياف، وتعرض اللوحة رمزها وعدد كتلتها A وعدد بروتوناتها Z وكتلتها الذرية حتى أربعة أرقام عشرية، وهي أصغر قراءة للوحة 0.0001 u. والضغط على القارورة المحمّلة داخل حجرة المصدر يحمّل النواة التالية من القائمة.",
          "اقرأ الكتلة على اللوحة كما هي واقفة بالضبط، ثم اضغط زر «تسجيل النواة المحمّلة»: يختم الصف في جدول هذه القائمة (افتحه بزر الجدول داخل مساحة العمل) الكتلة الواقفة نفسها، ويحسب المنصة منها عيب الكتلة وطاقة الربط وطاقة الربط لكل نيوكليون بثوابتها المعلنة.",
          "كرر التحميل والتسجيل مع نوويات أخرى من الرف حتى تسجّل ست نوويات على الأقل منتشرة من الخفيف إلى الثقيل، وبينها حتمًا الحديد 56 ونواة خفيفة (عدد كتلة 16 أو أقل) ونواة ثقيلة (عدد كتلة 120 أو أكثر). وباللوحة المفاتيح: اضغط مساحة العمل للتركيز، والأسهم الأفقية تختار العنصر (القوائم، مفتاح الطاقة، قارورات الرف)، والإدخال يشغّل العنصر المختار.",
          "انزل إلى الرسم والاستخراج أسفل مساحة العمل: انظر إلى منحنى قيمك أنت، طاقة الربط لكل نيوكليون مقابل عدد الكتلة، وقارن قيمة الحديد 56 عندك بالمقبولة.",
          "حدّد نواة القمة في منحنىك من الشرائح في لوحة الاستخراج: النواة صاحبة أعلى قيمة عندك، وتتحقق المنصة من وقوعها في منطقة القمة المقبولة، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"من الكتلة الواقفة على اللوحة لكل نواة تحسب المنصة عيب الكتلة: كتلة Z من ذرات الهيدروجين زائد كتلة باقي النيوترونات ناقص الكتلة الذرية التي قرأتها، ثم طاقة الربط بضرب العيب في 931.5، ثم طاقة الربط لكل نيوكليون بقسمة الطاقة على عدد الكتلة A، وكلها من أرقامك أنت. وترسم المنصة طاقة الربط لكل نيوكليون مقابل A من قيمك، وتقارن قيمة الحديد 56 عندك بالقيمة المقبولة 8.791 MeV مع نسبة الخطأ، وتتحقق من أن نواة القمة التي حددتها تقع في منطقة القمة المقبولة، عدد الكتلة من 50 إلى 65.",
        watch:"أخطاء شائعة: قراءة الكتلة بأرقام عشرية أقل مما تعرضه اللوحة، فالرقم الرابع العشري جزء من القياس وعيب الكتلة نفسه صغير من مرتبته، ولهذا يختم التسجيل الكتلة الواقفة كاملة كما هي. واستخدام كتلة البروتون بدل كتلة ذرة الهيدروجين المعلنة: اللوحة تعرض كتل ذرات محايدة كاملة بإلكتروناتها، والمقابل الصحيح لها هو ذرة الهيدروجين بإلكترونها. والحكم على الاستقرار من طاقة الربط الكلية: اليورانيوم طاقته الكلية أضخم من الحديد بكثير لكن نصيب نيوكليونه أقل، والمقارنة العادلة لكل نيوكليون فقط. وخلط صفوف القوائم: كل قائمة لها جدولها المحفوظ، فأنهِ قائمتك المركبة قبل أن تبدّلها."
      },
      en:{
        aim:"To build the binding energy per nucleon curve from atomic masses you read yourself on a precision mass panel, and to identify the most stable nucleus.",
        idea:"When protons and neutrons bind into a nucleus, the mass of the nucleus is less than the sum of the masses of its separate parts, and the missing mass has not vanished: it became the binding energy that holds the nucleus together, by Einstein equivalence between mass and energy, so each missing atomic mass unit equals 931.5 MeV of energy. The fair comparison between nuclei is not the total binding energy, which grows with the size of the nucleus alone, but the binding energy per nucleon: the share of one nucleon, which is what truly decides the stability of a nucleus. The curve climbs from the light nuclei to a peak at iron and then falls slowly toward the heavy ones, which is why light nuclei gain energy by fusion and heavy ones by fission, both moving toward the peak. On the tray stand three nucleus lists from the bench's own session generator, each list with its own preserved table, graph and extraction; completing one list satisfies the goal of the experiment.",
        steps:[
          "Tap the first list on the tray at the top left of the workspace to fit it, then tap the drawn power rocker on the precision mass panel unit at the top right to switch it on so the panel lights. Note the constants stated on their plate in the scene: the hydrogen atom mass 1.007825 u, the neutron mass 1.008665 u, and the conversion of 931.5 MeV per mass unit, which are the constants the bench computes with.",
          "Tap a nucleus vial on the sample rack at the foot of the scene and its nucleus is loaded into the ion source of the spectrometer, and the panel shows its symbol, its mass number A, its proton number Z, and its atomic mass to four decimal places, the panel least count being 0.0001 u. Pressing the loaded vial inside the source chamber loads the next nucleus of the list.",
          "Read the mass on the panel exactly as it stands, then press Record the loaded nucleus: the row is stamped in the table of this list (open it with the table button inside the workspace) with the standing mass itself, and the bench computes from it the mass defect, the binding energy, and the binding energy per nucleon with its stated constants.",
          "Repeat the loading and recording with other nuclei from the rack until you have recorded at least six nuclei spread from light to heavy, necessarily including iron-56, one light nucleus (mass number 16 or less), and one heavy nucleus (mass number 120 or more). By keyboard: tap the workspace to focus it, the horizontal arrows choose the control (the lists, the power rocker, the rack vials), and Enter operates the selected control.",
          "Go down to the graph and extraction below the workspace: look at the curve of your own values, binding energy per nucleon against mass number, and compare your iron-56 value with the accepted one.",
          "Identify the peak nucleus of your curve from the chips in the extraction panel: the nucleus holding your highest value, and the bench checks that it lies in the accepted peak region, then press the finish button."
        ],
        extract:"From the mass standing on the panel for each nucleus, the bench computes the mass defect: the mass of Z hydrogen atoms plus the mass of the remaining neutrons minus the atomic mass you read, then the binding energy by multiplying the defect by 931.5, then the binding energy per nucleon by dividing the energy by the mass number A, all from your own numbers. The bench plots binding energy per nucleon against A from your values, compares your iron-56 value with the accepted 8.791 MeV with its percentage error, and checks that the peak nucleus you identified lies in the accepted peak region, mass number 50 to 65.",
        watch:"Common mistakes: reading the mass with fewer decimal places than the panel shows, since the fourth decimal place is part of the measurement and the mass defect itself is of that order, which is why the record stamps the full standing mass exactly as it is. Using the proton mass instead of the stated hydrogen atom mass: the panel shows the masses of complete neutral atoms with their electrons, and their correct counterpart is the hydrogen atom with its electron. And judging stability from the total binding energy: uranium has a far larger total than iron, but its share per nucleon is smaller, and the fair comparison is per nucleon only. And mixing the rows of the lists: each list has its own preserved table, so finish your fitted list before you swap it."
      }
    }
  }
});
LAB_BENCH_BUILDERS[42]=buildHl2Bench;
LAB_BENCH_BUILDERS[43]=buildBe2Bench;
