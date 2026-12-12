
"use strict";
/* ---------- Batch 42 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 81: MAPPING THE FIELD OF A SOLENOID ALONG ITS
     AXIS. A finite solenoid is fed by a current the learner
     sets himself and reads on the ammeter by hand. A Hall
     probe slides on a graduated ruler along the axis of the
     solenoid, moved by the learner's own hand from position
     to position, and at every position he reads the flux
     density on the meter of the probe by hand, building his
     own table of position and field, plotting the field
     against the position from his own readings so that he
     sees the central plateau and the fall to about one half
     exactly at the end face, as the finite solenoid formula
     predicts. He extracts the centre value and compares it
     with the full finite solenoid formula and with the long
     solenoid limit, and he computes the ratio of the end
     value to the centre value and compares it with the
     theoretical half, with the extraction steps shown. The
     interactive touch is real and the honesty gates are
     stated in both languages: tilting the probe off the axis
     measures only the component of the field along the probe,
     so the reading falls by the cosine of the angle and the
     gate excludes the run and names the cause and the remedy;
     and measuring before the current has settled after a
     change reads a transient value of a current still
     ramping, so the gate warns and excludes the run. The
     generator is constrained at build time so that the
     readings of a perfect learner at the true resolution of
     the ruler, the probe meter and the ammeter always extract
     within the standing 3.5 percent rule (centre value and
     end ratio alike), audited adversarially over the whole
     generation space. Distinct from experiment 80 (the search
     coil measuring the uniform field inside a long solenoid
     as the slope of B against I) and from experiment 13 (the
     field around a wire): here the solenoid is finite, the
     measured quantity is the field itself as a function of
     position along the axis, and the extracted results are
     the centre value and the end to centre ratio.
     REBUILT to the Exp 11 pattern (2026-12-05): the bench is
     drawn as real apparatus on the dark lab table in one
     persistent 720x540 SVG scene — a sample tray of three
     solenoids (the three generatable turns densities, in
     shuffled slots, each keeping its own runs, table, graph
     and extraction, and completing any one of them satisfies
     the goal), a DC supply whose current knob walks the same
     five half-ampere detents (a tap on either half steps one
     detent at pointerdown, a circular drag walks them) with
     the set current on its LCD, an analog needle ammeter in
     series whose needle shows the actual current still
     ramping toward its detent, a digital Hall probe meter,
     and a state panel carrying the settling lamp and the
     probe position. The probe is dragged by hand along the
     ruler and its brass tilt knob on the carriage steps the
     tilt 0/30/45 degrees. The Record button captures the two
     displayed values exactly (the set current on the supply
     display and the flux density on the probe meter display
     at the same instant): nothing is typed and there is no
     HTML slider. The ammeter keeps ONE range on purpose, in
     the Exp 12 sense: it is an analog 0 to 3 A meter whose
     detent-exact reading is part of this bench's audited
     calibration (the generation audit in LAB_SMA assumes the
     current is taken exactly on its detent and the probe
     meter exactly at its stated 0.01 mT resolution), so its
     single range is intended, not missing. The physics, the
     generator set, the gates and the acceptance values are
     the shipped ones, unchanged. */
  81:{
    n:81,kind:"bench",
    formula:"B(x) = \\dfrac{\\mu_0 n I}{2}\\left[\\dfrac{\\frac{L}{2}-x}{\\sqrt{R^2+\\left(\\frac{L}{2}-x\\right)^2}} + \\dfrac{\\frac{L}{2}+x}{\\sqrt{R^2+\\left(\\frac{L}{2}+x\\right)^2}}\\right] \\qquad B(0) = \\mu_0 n I\\,\\dfrac{L}{\\sqrt{L^2+4R^2}} \\qquad B\\left(\\tfrac{L}{2}\\right) \\approx \\tfrac{1}{2}\\,B(0)",
    init(session){
      const B={
        samples:smaGenSamples(),sampleIx:0,
        Iset:1.5,Iprev:1.5,changeT:0,x:0,tilt:0,
        tab:"t",_tm:null
      };
      B.n=B.samples[0].n;B.runs=B.samples[0].runs;
      session.bench=B;
    },
    instructions:{
      ar:{
        aim:"رسم خريطة المجال المغناطيسي على محور ملف لولبي محدود الطول: تضبط تيار الملف بنفسك وتقرؤه على الأميتر بيدك، وتحرّك مسبار هول بيدك على مسطرة مدرجة على محور الملف من موضع إلى موضع، وتقرأ كثافة الفيض على عداد المسبار بيدك عند كل موضع من المركز إلى خارج الطرف، فتبني جدول الموضع والمجال من قراءاتك أنت، وترسم المجال ضد الموضع فترى الهضبة المركزية والهبوط إلى حوالي النصف عند الطرف تمامًا كما تتنبأ صيغة الملف المحدود، وتستخرج قيمة المركز وتقارنها بالصيغة النظرية الكاملة للملف المحدود وبحد الملف الطويل، وتحسب النسبة بين قيمة الطرف وقيمة المركز وتقارنها بالنصف النظري.",
        idea:"الفكرة أن مجال الملف اللولبي المحدود على محوره ليس منتظمًا كمجال الملف الطويل: عند أي نقطة على المحور يساهم كل لفة في المجال بمقدار يعتمد على بعدها عن النقطة وعلى نصف قطرها، وبجمع مساهمات اللفات كلها من قانون بيو وسافار تخرج صيغة مغلقة فيها حدّان، حد لكل طرف من طرفي الملف، كل حد هو جيب تمام الزاوية التي ترى بها النقطة ذلك الطرف. وعند المركز يتساوى الحدّان فيخرج المجال أكبر ما يكون، ويمتد شبه ثابت في هضبة حول المركز لأن ما تخسره من طرف تكسب مثله تقريبًا من الطرف الآخر. وكلما ابتعدت عن المركز نحو الطرف ضعفت مساهمة الطرف القريب حتى تنعدم تمامًا عند وجه الطرف نفسه، فلا يبقى إلا حد الطرف البعيد، ولهذا يهبط المجال عند الطرف إلى حوالي نصف قيمته عند المركز، ثم ينهار بسرعة خارج الملف. ومسبار هول يقيس كثافة الفيض مباشرة: يمر تيار ثابت في شريحة نصف موصلة رقيقة داخل المجال فتنحرف حاملات الشحنة بقوة لورنتز حتى يتوازن انحرافها بجهد عرضي هو جهد هول، ويتناسب هذا الجهد مع مركبة المجال العمودية على وجه الشريحة، فيقرأ العداد كثافة الفيض عند نقطة المسبار بالضبط. وبرسم قراءاتك ضد الموضع ترى شكل المجال كله بعينيك، ومن قيمة المركز وقيمة الطرف تتحقق من الصيغة الكاملة ومن قاعدة النصف معًا.",
        steps:[
          "اختر ملف العينة من صينية العينات أعلى يمين المشهد: على الصينية ثلاثة ملفات لولبية عينات تختلف في عدد لفاتها لكل متر، وقيمة كل ملف سرية لا تُكشف إلا في خطوات استخراجه. اضغط أي ملف على الصينية لتركيبه في الدائرة مكان المركّب، ولكل ملف قياساته وجدوله ورسمه واستخراجه المحفوظة كما هي عند التبديل بينها، وإكمال ملف واحد يكفي لتحقيق هدف التجربة.",
          "اضبط تيار الملف ببكرة تيار مصدر القدرة أسفل يسار المشهد: اضغط نصف البكرة الأيمن لرفع التيار درجة أو نصفها الأيسر لخفضه درجة عند الضغطة نفسها، أو اسحب البكرة بحركة دائرية لتمشي بها على الدرجات. الدرجات نصف أمبير من 1.0 إلى 3.0 A وتعرضها شاشة المصدر، وبعد أي تغيير في التيار انتظر حتى يخضرّ مصباح «التيار ثابت» في لوحة حالة القياس ويقف مؤشر الأميتر على درجته، فالقياس قبل الثبات قراءة عابرة خاطئة تُستبعد، وزمن الثبات المعلن 2.5 ثانية.",
          "تأكد أن ميل المسبار صفر: مقبض الميل النحاسي أسفل المسبار على عربته فوق المسطرة، وكل ضغطة عليه تقدّم الميل درجة (0° ثم 30° ثم 45° ثم يعود إلى 0°). المسبار يجب أن يستلقي على المحور تمامًا، فأي ميل يجعله يقيس مركبة المجال على محوره فقط فتنقص القراءة بجيب تمام الزاوية ويُستبعد القياس بسببه.",
          "حرّك المسبار بيدك: امسك المسبار نفسه داخل المشهد واسحبه على طول المسطرة حتى يقف عند الموضع الذي تريد قياسه. المسطرة مدرجة بالسنتيمتر من المركز 0 إلى 35 cm، وموضع الطرف عند 25 cm لأن طول الملف 50 cm، وموضع المسبار الحالي معروض دائمًا في لوحة حالة القياس.",
          "اقرأ كثافة الفيض على شاشة عداد المسبار الرقمي في المشهد كما يعرضها (دقته 0.01 mT)، وتأكد أن مؤشر الأميتر واقف على درجة التيار المضبوط وأن مصباح الثبات أخضر، ثم اضغط زر «تسجيل القياس»: يلتقط الزر التيار المضبوط كما تعرضه شاشة المصدر وكثافة الفيض كما يعرضها عداد المسبار في اللحظة نفسها، فلا تكتب أي رقم بيدك.",
          "اجمع 6 قياسات محسوبة على الأقل عند ستة مواضع مختلفة، ولا بد أن تشمل المركز عند 0 cm والطرف عند 25 cm، ومرّ بمواضع داخل الملف وخارجه حتى ترسم الهضبة والهبوط والانهيار الخارجي.",
          "افتح تبويب «الرسم والاستخراج» واقرأ خطوات الاستخراج بأرقامك: لكل قياس كثافة الفيض لكل أمبير من قراءتيه الملتقطتين، ثم قيمة المركز ومقارنتها بالصيغة الكاملة للملف المحدود وبحد الملف الطويل، ثم نسبة قيمة الطرف إلى قيمة المركز ومقارنتها بالنسبة النظرية وبالنصف، ثم اضغط زر «إنهاء التجربة وحفظ النتيجة»."
        ],
        extract:"من أرقامك أنت: لكل قياس محسوب تقسم المنصة كثافة الفيض التي التقطها زر التسجيل من عداد المسبار على التيار المضبوط الذي التقطه من شاشة المصدر فتخرج كثافة الفيض لكل أمبير عند ذلك الموضع، فتتحرر الخريطة من التيار الذي اخترته. وقيمة المركز هي متوسط قياساتك المحسوبة عند الموضع صفر لكل أمبير، وتُقارن بالصيغة النظرية الكاملة للملف المحدود: النفاذية في عدد اللفات لكل متر في الطول على جذر الطول تربيع زائد أربعة في نصف القطر تربيع، حيث عدد اللفات لكل متر يُكشف في خطوات الاستخراج فقط، وتُقارن أيضًا بحد الملف الطويل وهو النفاذية في عدد اللفات لكل متر، فترى أن قيمة المركز الحقيقية أدنى من حد الملف الطويل بعامل الطول على ذلك الجذر لأن الملف محدود. ونسبة الطرف هي قيمة الطرف لكل أمبير على قيمة المركز لكل أمبير، وتُقارن بالنسبة النظرية من الصيغة الكاملة وبالنصف المثالي لقاعدة الطرف. ونسبة الخطأ الأسوأ بين خطأ المركز وخطأ النسبة هي أساس تقييمك. والبوابات معلنة وصادقة: لا يُحسب قياس كان المسبار فيه مائلًا عن المحور لأن المسبار يقيس مركبة المجال على محوره فقط فتنقص القراءة بجيب تمام زاوية الميل (13.4 بالمئة عند 30 درجة و29.3 بالمئة عند 45 درجة)، والمطلوب إعادة الميل إلى صفر بمقبض الميل؛ ولا يُحسب قياس سُجّل قبل ثبات التيار بعد تغييره لأن التيار كان ما زال يصعد نحو درجته فقراءة العداد قراءة عابرة أصغر من القيمة الثابتة بمقدار يعتمد على لحظة القياس ولا يمكن تصحيحه، والمطلوب الانتظار حتى يخضرّ مصباح الثبات ثم إعادة القياس؛ ولا استخراج قبل 6 قياسات محسوبة عند ستة مواضع مختلفة تشمل المركز والطرف.",
        watch:"أخطاء شائعة: القياس فور تغيير التيار قبل أن يثبت، فالتيار في ملف حقيقي لا يقفز لحظيًا بل يصعد تدريجيًا بمحاثة الملف، وقراءة العداد أثناء الصعود قراءة عابرة أصغر من الحقيقية تُستبعد، والمطلوب انتظار مصباح الثبات ووقوف مؤشر الأميتر على درجته بعد كل تغيير. وإمالة المسبار عن المحور ولو قليلًا، فالمسبار لا يقرأ إلا مركبة المجال على محوره فتهبط كل قراءة مائلة بجيب تمام الزاوية هبوطًا منهجيًا. والاكتفاء بمواضع داخل الملف فلا ترى الهبوط عند الطرف ولا الانهيار خارجه، فالخريطة الناقصة لا تثبت قاعدة النصف. والظن أن المجال عند الطرف يساوي نصف المركز بالضبط التام، والحقيقة أن النصف هو حد الملف الطويل، أما الصيغة الكاملة لملف محدود فتعطي نسبة أعلى قليلًا من النصف تحسبها المنصة من طول ملفك ونصف قطره. والظن أن قيمة المركز تساوي حد الملف الطويل μ₀nI، والحقيقة أنها أدنى منه بعامل تصحيح الطول المحدود. وقراءة العداد أثناء تحريك المسبار بدل التوقف عند الموضع وقراءته وهو ساكن. والضغط على زر التسجيل اعتمادًا على أن التيار لا بد ثابت من غير النظر إلى مصباح الثبات ومؤشر الأميتر معًا. وحذف قياسات من الجدول حتى تسقط بوابات الاستخراج بعد اكتمالها."
      },
      en:{
        aim:"To map the magnetic field along the axis of a finite solenoid: you set the current of the solenoid yourself and read it on the ammeter by hand, you move a Hall probe by your hand along a graduated ruler on the axis of the solenoid from position to position, and you read the flux density on the meter of the probe by hand at every position from the centre to beyond the end, building your own table of position and field, plotting the field against the position so that you see the central plateau and the fall to about one half exactly at the end, just as the formula of the finite solenoid predicts, extracting the centre value and comparing it with the full theoretical formula of the finite solenoid and with the long solenoid limit, and computing the ratio of the end value to the centre value and comparing it with the theoretical half.",
        idea:"The idea is that the field of a finite solenoid on its axis is not uniform like the field of a long one: at any point on the axis every turn contributes to the field by an amount that depends on its distance from the point and on its radius, and summing the contributions of all the turns from the law of Biot and Savart gives a closed formula with two terms, one term for each end of the solenoid, each term being the cosine of the angle under which the point sees that end. At the centre the two terms are equal, so the field is at its greatest, and it extends almost constant in a plateau around the centre, because what you lose from one end you gain almost equally from the other. As you move away from the centre toward the end, the contribution of the near end weakens until it vanishes completely at the face of the end itself, so only the term of the far end remains, which is why the field at the end falls to about one half of its value at the centre, and then collapses quickly outside the solenoid. A Hall probe measures the flux density directly: a constant current passes in a thin semiconductor slice inside the field, the charge carriers are deflected by the Lorentz force until their deflection is balanced by a transverse voltage, the Hall voltage, and this voltage is proportional to the component of the field normal to the face of the slice, so the meter reads the flux density at the exact point of the probe. By plotting your readings against the position you see the whole shape of the field with your own eyes, and from the centre value and the end value you verify the full formula and the half rule together.",
        steps:[
          "Choose the sample solenoid from the sample tray at the top right of the scene: the tray holds three sample solenoids differing in their turns per metre, and the value of each is secret, revealed only in its own extraction steps. Tap any solenoid on the tray to fit it in the circuit in place of the fitted one; every solenoid keeps its own runs, table, graph and extraction exactly as they are when you switch between them, and completing one solenoid is enough to achieve the aim of the experiment.",
          "Set the current of the solenoid with the current knob of the power supply at the bottom left of the scene: press the right half of the knob to raise the current one detent or its left half to lower it one detent, at the press itself, or drag the knob in a circular motion to walk it over the detents. The detents are half amperes from 1.0 to 3.0 A and the display of the supply shows them, and after any change of the current wait until the current settled lamp in the measurement state panel turns green and the needle of the ammeter stands on its detent, for measuring before settling is a false transient reading that is excluded, and the stated settling time is 2.5 seconds.",
          "Make sure the tilt of the probe is zero: the brass tilt knob sits under the probe on its carriage over the ruler, and every tap on it advances the tilt one step (0 degrees, then 30, then 45, then back to 0). The probe must lie exactly on the axis, for any tilt makes it measure only the component of the field along its axis, so the reading falls by the cosine of the angle and the run is excluded because of it.",
          "Move the probe by your hand: take hold of the probe itself in the scene and drag it along the ruler until it stands at the position you want to measure. The ruler is graduated in centimetres from the centre at 0 to 35 cm, and the position of the end is at 25 cm because the length of the solenoid is 50 cm, and the current position of the probe is always shown in the measurement state panel.",
          "Read the flux density on the digital display of the probe meter in the scene exactly as it displays it (its resolution is 0.01 mT), and make sure the needle of the ammeter stands on the detent of the set current and the settling lamp is green, then press the record the run button: the button captures the set current exactly as the display of the supply shows it and the flux density exactly as the probe meter displays it at the same instant, so you type no number by hand.",
          "Gather at least 6 counted runs at six different positions, which must include the centre at 0 cm and the end at 25 cm, and pass through positions inside the solenoid and outside it so that you map the plateau, the fall, and the collapse outside.",
          "Open the graph and extraction tab and read the extraction steps with your numbers: for every run the flux density per ampere from its two captured readings, then the centre value and its comparison with the full formula of the finite solenoid and with the long solenoid limit, then the ratio of the end value to the centre value and its comparison with the theoretical ratio and with the half, then press the finish the experiment and save my result button."
        ],
        extract:"From your own numbers: for every counted run the bench divides the flux density that the record button captured from the meter of the probe by the set current that it captured from the display of the supply, giving the flux density per ampere at that position, so the map is freed from the current you chose. The centre value is the mean of your counted runs at position zero, per ampere, and it is compared with the full theoretical formula of the finite solenoid: the permeability times the turns per metre times the length over the root of the length squared plus four times the radius squared, where the turns per metre are revealed in the extraction steps only, and it is also compared with the long solenoid limit, which is the permeability times the turns per metre, so you see that the true centre value lies below the long solenoid limit by the factor of the length over that root, because the solenoid is finite. The end ratio is the end value per ampere over the centre value per ampere, and it is compared with the theoretical ratio from the full formula and with the ideal half of the end rule. The worse of the centre error and the ratio error is the basis of your assessment. The gates are stated and honest: a run in which the probe was tilted off the axis does not count, because the probe measures only the component of the field along its axis, so the reading falls by the cosine of the tilt angle (13.4 percent at 30 degrees and 29.3 percent at 45 degrees), and what is required is to return the tilt to zero with the tilt knob; a run recorded before the current had settled after a change does not count, because the current was still ramping toward its detent, so the reading of the meter is a transient reading smaller than the settled value by an amount that depends on the moment of measurement and cannot be corrected, and what is required is to wait until the settling lamp turns green and then measure again; and there is no extraction before 6 counted runs at six different positions including the centre and the end.",
        watch:"Common mistakes: measuring immediately after changing the current, before it settles, for the current in a real coil does not jump instantly but ramps gradually with the inductance of the coil, and a meter reading during the ramp is a transient reading smaller than the true one and is excluded, and what is required is to wait for the settling lamp and for the needle of the ammeter to stand on its detent after every change. Tilting the probe off the axis even slightly, for the probe reads only the component of the field along its axis, so every tilted reading drops by the cosine of the angle in a systematic drop. Being content with positions inside the solenoid alone, so you never see the fall at the end nor the collapse outside it, for an incomplete map does not establish the half rule. Thinking the field at the end equals exactly one half of the centre, when in truth the half is the limit of the long solenoid, while the full formula for a finite solenoid gives a ratio slightly above the half, which the bench computes from the length and radius of your solenoid. Thinking the centre value equals the long solenoid limit mu0 n I, when in truth it lies below it by the finite length correction factor. Reading the meter while the probe is moving instead of stopping at the position and reading it at rest. Pressing the record button on the assumption that the current must be settled, without looking at the settling lamp and the needle of the ammeter together. And deleting runs from the table until the extraction gates fall after they were complete."
      }
    }
  }
});

/* The batch 42 builder is registered after its definition below. */
Object.assign(EN_T,{"81":"Mapping the Field of a Solenoid along its Axis"});
Object.assign(EN_G,{"81":"You map the magnetic field along the axis of a finite solenoid: you set its current yourself and read it on the ammeter by hand, you slide a Hall probe by your hand along a graduated ruler on the axis from position to position and read the flux density on the meter of the probe by hand at every position from the centre to beyond the end, you build your own table of position and field and plot the field against the position from your readings, seeing the central plateau and the fall to about one half exactly at the end as the finite solenoid formula predicts, and you extract the centre value and compare it with the full finite solenoid formula and with the long solenoid limit, and compute the ratio of the end value to the centre value against the theoretical half. Tilting the probe off the axis measures only the component of the field along the probe, so the reading falls and the gate excludes the run and names the cause, and measuring before the current settles after changing it gives a false transient reading, so the gate warns."});
