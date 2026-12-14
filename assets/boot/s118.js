
"use strict";
/* ---------- Batch 43 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 82: THE MAGNETIC FIELD ALONG THE AXIS OF A
     CIRCULAR COIL. A circular coil of a stated number of turns
     is fed by a current the learner sets himself and reads on
     the ammeter by hand. A Hall probe slides on a graduated
     ruler along the axis of the coil, moved by the learner's
     own hand from the centre outward in both directions, and
     at every position he reads the flux density on the meter
     of the probe by hand, building his own table of position
     and field, plotting the field against the position from
     his own readings so that he sees the symmetric bell curve
     around the centre. He extracts the centre value and
     compares it with the theoretical centre value of the coil,
     and he extracts the radius of the coil from the two half
     value positions on the two sides (at about 0.766 of the
     radius) and compares it with the radius measured by the
     ruler from the diameter of the coil in the scene, with
     the extraction steps shown. The interactive touch is real
     and the honesty gates are stated in both languages:
     tilting the probe off the axis measures only the
     component of the field along the probe, so the gate
     excludes the run and names the cause; and shifting the
     probe radially off the axis line reads a genuinely
     different value from the axial value at the same
     position, so the gate excludes the run and warns the
     learner back to the axis line. The generator is
     constrained at build time so that the readings of a
     perfect learner at the true resolution of the ruler, the
     probe meter and the ammeter always extract within the
     standing 3.5 percent rule (centre value and extracted
     radius alike), audited adversarially over the whole
     generation space. Distinct from experiment 81 (the field
     of a finite solenoid mapped from the centre to its end)
     and from experiment 13 (the field around a wire): here
     the source is a single circular coil, the map is
     symmetric in both directions from the centre, and the
     extracted results are the centre value and the radius of
     the coil itself, recovered from the half value positions.
     REBUILT to the Exp 11 pattern (2026-12-05): the bench is
     drawn as real apparatus on the dark lab table in one
     persistent 720x540 SVG scene — a sample tray of three
     coils (the three generatable radii 4, 5 and 6 cm, each
     paired with a generatable turns count, in shuffled slots,
     each keeping its own runs, table, graph and extraction,
     and completing any one of them satisfies the goal), the
     standing coil with its diameter ruler beside it, a DC
     supply whose current knob walks the same six half-ampere
     detents (a tap on either half steps one detent at
     pointerdown, a circular drag walks them), a digital
     ammeter in series, a digital Hall probe meter, and a
     state panel carrying the probe position, tilt and radial
     shift. The probe is dragged by hand in two dimensions:
     horizontally along the ruler for its position and
     vertically for its radial shift off the axis line (one
     centimetre steps to 2 cm, returning to the axis line
     zeroes it), and its brass tilt knob on the carriage stem
     steps the tilt 0/30/45 degrees. The Record button
     captures the two displayed values exactly (the current
     on the ammeter display and the flux density on the probe
     meter display): nothing is typed and there is no HTML
     slider. Both meters keep ONE range on purpose, in the
     Exp 12 sense: their detent-exact and 0.001 mT readings
     are part of this bench's audited calibration (the
     generation audit in LAB_CAX assumes exactly those
     readings), so the single range is intended, not missing.
     The physics, the generator sets, the gates and the
     acceptance values are the shipped ones, unchanged. */
  82:{
    n:82,kind:"bench",
    formula:"B(x) = \\dfrac{\\mu_0 N I R^2}{2\\left(R^2+x^2\\right)^{3/2}} \\qquad B(0) = \\dfrac{\\mu_0 N I}{2R} \\qquad B\\left(x_{1/2}\\right) = \\tfrac{1}{2}\\,B(0) \\;\\;\\Longrightarrow\\;\\; x_{1/2} = R\\,\\sqrt{2^{2/3}-1} \\approx 0.766\\,R",
    init(session){
      const B={
        samples:caxGenSamples(),sampleIx:0,
        Iset:1.5,x:0,tilt:0,off:0,offS:0,
        tab:"t"
      };
      const s=B.samples[0];
      B.N=s.N;B.Rcm=s.Rcm;B.R=s.R;B.runs=s.runs;
      session.bench=B;
    },
    instructions:{
      ar:{
        aim:"قياس كثافة الفيض على محور ملف دائري معلوم عدد اللفات: تضبط تيار الملف بنفسك وتقرؤه على الأميتر بيدك، وتحرّك مسبار هول بيدك على مسطرة مدرجة على محور الملف من المركز إلى الخارج في الاتجاهين، فتقرأ كثافة الفيض على عداد المسبار بيدك عند كل موضع، وتبني جدول الموضع والمجال من قراءاتك أنت، وترسم المجال ضد الموضع فترى منحنى الجرس المتماثل حول المركز، وتستخرج قيمة المركز وتقارنها بالقيمة النظرية عند المركز، وتستخرج نصف قطر الملف من موضعي نصف القيمة على الجانبين وتقارنه بنصف القطر المقاس بالمسطرة من قطر الملف في المشهد.",
        idea:"الفكرة أن مجال حلقة تيار واحدة على محورها يجمعه قانون بيو وسافار من مساهمات عناصر الحلقة كلها: المركبات العمودية على المحور تتلاشى زوجًا زوجًا بالتماثل، وتبقى المركبات المحورية وحدها فتتجه كلها باتجاه واحد، فيخرج مجال الحلقة متناسبًا مع مساحتها وهابطًا بمكعب البعد الكلي من مركزها. والملف الدائري N لفة ملفوفة في مستوى واحد تقريبًا، فتتضاعف مساهمة الحلقة الواحدة بعدد اللفات، ويخرج مجال الملف على محوره بالصيغة المعلنة: أكبر ما يكون عند المركز حيث يساوي النفاذية في عدد اللفات في التيار على ضعف نصف القطر، ثم يهبط كلما ابتعدت عن المركز في الاتجاهين هبوطًا متماثلًا تمامًا لأن الصيغة لا تعتمد إلا على مربع الموضع، فيرسم منحنى جرس قمته عند المركز. وعند بعد معين تهبط القيمة إلى نصف قيمة المركز بالضبط، واشتقاق هذا الموضع من الصيغة يعطيه عند 0.766 من نصف القطر، فإذا قست موضعي النصف على يمين المركز ويساره استخرجت نصف قطر الملف نفسه من منحنى مجاله، وقارنته بنصف القطر الذي تقرؤه على مسطرة القطر في المشهد. ومسبار هول يقيس كثافة الفيض مباشرة عند نقطته، لكنه لا يقرأ إلا مركبة المجال العمودية على وجهه، ولهذا يجب أن يستلقي على المحور تمامًا وغير مزاح عنه.",
        steps:[
          "اختر ملف العينة من صينية العينات أعلى يمين المشهد: على الصينية ثلاثة ملفات دائرية عينات تختلف في عدد لفاتها وفي نصف قطرها، ونصف قطر كل ملف مكتوب عليه ومقاس بمسطرة القطر بجانب الملف المركّب في المشهد، أما عدد لفاته فيُعلن أعلى المشهد. اضغط أي ملف على الصينية لتركيبه مكان المركّب، ولكل ملف قياساته وجدوله ورسمه واستخراجه المحفوظة كما هي عند التبديل بينها، وإكمال ملف واحد يكفي لتحقيق هدف التجربة.",
          "اضبط تيار الملف ببكرة تيار مصدر القدرة أسفل يسار المشهد: اضغط نصف البكرة الأيمن لرفع التيار درجة أو نصفها الأيسر لخفضه درجة عند الضغطة نفسها، أو اسحب البكرة بحركة دائرية لتمشي بها على الدرجات. الدرجات نصف أمبير من 0.5 إلى 3.0 A، والأميتر الرقمي على التوالي يعرض التيار المضبوط على شاشته كما هو.",
          "تأكد أن ميل المسبار صفر وأن إزاحته الشعاعية صفر: مقبض الميل النحاسي أسفل المسبار على ساق عربته، وكل ضغطة عليه تقدّم الميل درجة (0° ثم 30° ثم 45° ثم يعود إلى 0°). المسبار يجب أن يستلقي على خط المحور نفسه، فالميل يجعله يقيس مركبة المجال على محوره فقط فتستبعد البوابة القياس بسببه، والإزاحة الشعاعية تجعله يقرأ قيمة خارج المحور مختلفة عن قيمة المحور عند الموضع نفسه فتستبعد البوابة القياس وتنبهك إلى العودة لخط المحور، وحالة المسبار معروضة دائمًا في لوحة حالته.",
          "حرّك المسبار بيدك: امسك المسبار نفسه داخل المشهد واسحبه يمينًا ويسارًا على طول المسطرة حتى يقف عند الموضع الذي تريد قياسه، واسحبه رأسيًا إن أردت إزاحته عن خط المحور (درجات سنتيمتر واحد حتى 2 cm) وأعده إلى خط المحور نفسه لتعود الإزاحة صفرًا. المسطرة مدرجة بالسنتيمتر من المركز 0 إلى 18 cm في كل اتجاه، وابدأ من المركز نفسه ثم تحرك سنتيمترًا سنتيمترًا في الاتجاهين.",
          "اقرأ كثافة الفيض على شاشة عداد المسبار الرقمي في المشهد كما يعرضها (دقته 0.001 mT)، ثم اضغط زر «تسجيل القياس»: يلتقط الزر التيار كما تعرضه شاشة الأميتر وكثافة الفيض كما يعرضها عداد المسبار في اللحظة نفسها، فلا تكتب أي رقم بيدك.",
          "اجمع 9 قياسات محسوبة على الأقل عند تسعة مواضع مختلفة، ولا بد أن تشمل المركز عند 0 cm وثلاثة مواضع على كل جانب على الأقل، وواصل الحركة إلى الخارج على الجانبين حتى تهبط القراءة تحت نصف قيمة المركز على كل جانب، ولا تترك قفزة أكبر من سنتيمترين بين قياسين متتاليين حول موضع هبوط القراءة تحت النصف.",
          "افتح تبويب «الرسم والاستخراج» واقرأ خطوات الاستخراج بأرقامك: لكل قياس كثافة الفيض لكل أمبير من قراءتيه الملتقطتين، ثم قيمة المركز ومقارنتها بالقيمة النظرية، ثم موضعا نصف القيمة على الجانبين واستخراج نصف القطر منهما ومقارنته بنصف القطر المقاس بالمسطرة، ثم اضغط زر «إنهاء التجربة وحفظ النتيجة»."
        ],
        extract:"من أرقامك أنت: لكل قياس محسوب تقسم المنصة كثافة الفيض التي التقطها زر التسجيل من عداد المسبار على التيار الذي التقطه من شاشة الأميتر فتخرج كثافة الفيض لكل أمبير عند ذلك الموضع، فتتحرر الخريطة من التيار الذي اخترته، وتتوسط القياسات المتكررة عند الموضع الواحد. وقيمة المركز هي متوسط قياساتك المحسوبة عند الموضع صفر لكل أمبير، وتُقارن بالقيمة النظرية عند المركز وهي النفاذية في عدد لفات ملفك المعلن على ضعف نصف القطر، لكل أمبير. ومستوى النصف هو نصف قيمة مركزك المستخرجة، وموضع نصف القيمة على كل جانب يقع بين آخر قراءة فوق النصف وأول قراءة تحته، وتقرؤه المنصة من قراءتيك المحاصرتين باستيفاء العلاقة الدقيقة التي تفرضها صيغة المحور نفسها بين (قيمة المركز على القراءة) مرفوعة لأس ثلثين وبين مربع الموضع، فهذه العلاقة خطية تمامًا على المحور. ونصف القطر المستخرج هو متوسط بعدي موضعي النصف على الجانبين مقسومًا على العامل 0.766 المستخرج اشتقاقًا من الصيغة، ويُقارن بنصف القطر المقاس بالمسطرة من قطر الملف في المشهد. ونسبة الخطأ الأسوأ بين خطأ المركز وخطأ نصف القطر هي أساس تقييمك. والبوابات معلنة وصادقة: لا يُحسب قياس كان المسبار فيه مائلًا عن المحور لأن المسبار يقيس مركبة المجال على محوره فقط فتنقص القراءة بجيب تمام زاوية الميل (13.4 بالمئة عند 30 درجة و29.3 بالمئة عند 45 درجة)، والمطلوب إعادة الميل إلى صفر بمقبض الميل؛ ولا يُحسب قياس كان المسبار فيه مزاحًا عن خط المحور شعاعيًا لأن المجال خارج المحور عند نفس الموضع قيمة مختلفة حقًا عن قيمة المحور (أعلى منها في مستوى الملف وأدنى منها بعيدًا عنه)، فإدخاله يكذب منحنى المحور، والمطلوب إعادة المسبار بسحبه رأسيًا إلى خط المحور نفسه حتى تصفر إزاحته؛ ولا استخراج قبل 9 قياسات محسوبة عند تسعة مواضع مختلفة تشمل المركز وثلاثة مواضع على كل جانب وهبوطًا تحت النصف على الجانبين بقفزات لا تتجاوز سنتيمترين حول موضع النصف.",
        watch:"أخطاء شائعة: إمالة المسبار عن المحور ولو قليلًا، فالمسبار لا يقرأ إلا مركبة المجال على محوره فتهبط كل قراءة مائلة بجيب تمام الزاوية هبوطًا منهجيًا. وإزاحة المسبار عن خط المحور شعاعيًا أثناء سحبه رأسيًا سهوًا، فالقراءة عندئذ قيمة خارج المحور لا قيمة المحور، وهي عند مستوى الملف أعلى من قيمة المحور وبعيدًا عنه أدنى منها، فتتشوه قمة الجرس وجانباه، والمطلوب إعادته إلى خط المحور قبل التسجيل. والقفز بخطوات واسعة حول موضع النصف، فالاستخراج يحتاج قراءتين محاصرتين للنصف لا يفصل بينهما أكثر من سنتيمترين على كل جانب. والتوقف قبل أن تهبط القراءة تحت نصف قيمة المركز على أحد الجانبين، فلا يكتمل استخراج نصف القطر ولا يثبت التماثل. والظن أن موضع نصف القيمة عند بعد يساوي نصف القطر كاملًا، والحقيقة أنه عند 0.766 من نصف القطر باشتقاق الصيغة. والظن أن المجال يهبط خطيًا مع البعد، والحقيقة أنه يهبط بمكعب البعد الكلي في المقام فالمنحنى جرس لا مثلث. وقراءة العداد أثناء تحريك المسبار بدل التوقف عند الموضع وقراءته وهو ساكن. وحذف قياسات من الجدول حتى تسقط بوابات الاستخراج بعد اكتمالها."
      },
      en:{
        aim:"To measure the flux density along the axis of a circular coil of a known number of turns: you set the current of the coil yourself and read it on the ammeter by hand, you move a Hall probe by your hand along a graduated ruler on the axis of the coil from the centre outward in both directions, and you read the flux density on the meter of the probe by hand at every position, building your own table of position and field, plotting the field against the position so that you see the symmetric bell curve around the centre, extracting the centre value and comparing it with the theoretical centre value, and extracting the radius of the coil from the two half value positions on the two sides and comparing it with the radius measured by the ruler from the diameter of the coil in the scene.",
        idea:"The idea is that the field of a single current loop on its axis is assembled by the law of Biot and Savart from the contributions of all the elements of the loop: the components perpendicular to the axis cancel in pairs by symmetry, and only the axial components remain, all pointing in one direction, so the field of the loop comes out proportional to its area and falling with the cube of the total distance from its centre. A circular coil of N turns wound in nearly one plane multiplies the contribution of the single loop by the number of turns, and the field of the coil on its axis comes out in the stated formula: greatest at the centre, where it equals the permeability times the number of turns times the current over twice the radius, then falling as you move away from the centre in either direction in a perfectly symmetric fall, because the formula depends only on the square of the position, drawing a bell curve whose peak is at the centre. At one definite distance the value falls to exactly one half of the centre value, and deriving this position from the formula puts it at 0.766 of the radius, so if you measure the two half value positions to the right and to the left of the centre you extract the radius of the coil itself from the curve of its field, and compare it with the radius you read on the diameter ruler in the scene. A Hall probe measures the flux density directly at its point, but it reads only the component of the field normal to its face, which is why it must lie exactly on the axis and not shifted off it.",
        steps:[
          "Choose the sample coil from the sample tray at the top right of the scene: the tray holds three sample circular coils differing in their number of turns and in their radius; the radius of each coil is written on it and is measured by the diameter ruler beside the fitted coil in the scene, while its number of turns is stated at the top of the scene. Tap any coil on the tray to fit it in place of the fitted one; every coil keeps its own runs, table, graph and extraction exactly as they are when you switch between them, and completing one coil is enough to achieve the aim of the experiment.",
          "Set the current of the coil with the current knob of the power supply at the bottom left of the scene: press the right half of the knob to raise the current one detent or its left half to lower it one detent, at the press itself, or drag the knob in a circular motion to walk it over the detents. The detents are half amperes from 0.5 to 3.0 A, and the digital ammeter in series displays the set current on its screen exactly as it is.",
          "Make sure the tilt of the probe is zero and its radial shift is zero: the brass tilt knob sits under the probe on the stem of its carriage, and every tap on it advances the tilt one step (0 degrees, then 30, then 45, then back to 0). The probe must lie on the axis line itself, for tilting makes it measure only the component of the field along its axis, so the gate excludes the run because of it, and shifting it radially makes it read an off axis value different from the axial value at the same position, so the gate excludes the run and warns you back to the axis line, and the state of the probe is always shown in its state panel.",
          "Move the probe by your hand: take hold of the probe itself in the scene and drag it right and left along the ruler until it stands at the position you want to measure, and drag it vertically if you want to shift it off the axis line (in steps of one centimetre up to 2 cm), returning it to the axis line itself to bring the shift back to zero. The ruler is graduated in centimetres from the centre at 0 to 18 cm in each direction, and start at the centre itself, then move centimetre by centimetre in both directions.",
          "Read the flux density on the digital display of the probe meter in the scene exactly as it displays it (its resolution is 0.001 mT), then press the «Record the run» button: the button captures the current exactly as the display of the ammeter shows it and the flux density exactly as the probe meter displays it at the same instant, so you type no number by hand.",
          "Gather at least 9 counted runs at nine different positions, which must include the centre at 0 cm and at least three positions on each side, and keep moving outward on both sides until the reading falls below half of the centre value on each side, and do not leave a jump wider than two centimetres between two consecutive runs around the position where the reading falls below the half.",
          "Open the graph and extraction tab and read the extraction steps with your numbers: for every run the flux density per ampere from its two captured readings, then the centre value and its comparison with the theoretical value, then the two half value positions on the two sides and the extraction of the radius from them and its comparison with the radius measured by the ruler, then press the finish the experiment and save my result button."
        ],
        extract:"From your own numbers: for every counted run the bench divides the flux density that the record button captured from the meter of the probe by the current that it captured from the display of the ammeter, giving the flux density per ampere at that position, so the map is freed from the current you chose, and repeated runs at one position are averaged. The centre value is the mean of your counted runs at position zero, per ampere, and it is compared with the theoretical centre value, which is the permeability times the stated number of turns of your coil over twice the radius, per ampere. The half level is one half of your extracted centre value, and the half value position on each side lies between the last reading above the half and the first reading below it, and the bench reads it off your two bracketing readings by interpolating the exact relation that the axial formula itself imposes between (the centre value over the reading) raised to the power two thirds and the square of the position, for this relation is exactly linear on the axis. The extracted radius is the mean of the distances of the two half value positions on the two sides, divided by the factor 0.766 derived from the formula, and it is compared with the radius measured by the ruler from the diameter of the coil in the scene. The worse of the centre error and the radius error is the basis of your assessment. The gates are stated and honest: a run in which the probe was tilted off the axis does not count, because the probe measures only the component of the field along its axis, so the reading falls by the cosine of the tilt angle (13.4 percent at 30 degrees and 29.3 percent at 45 degrees), and what is required is to return the tilt to zero with the tilt knob; a run in which the probe was shifted radially off the axis line does not count, because the off axis field at the same position is genuinely a different value from the axial value (higher than it in the plane of the coil and lower than it far from it), so including it would falsify the axial curve, and what is required is to drag the probe vertically back to the axis line itself until its shift is zero; and there is no extraction before 9 counted runs at nine different positions including the centre, at least three positions on each side, and a fall below the half on both sides with jumps of no more than two centimetres around the half value position.",
        watch:"Common mistakes: tilting the probe off the axis even slightly, for the probe reads only the component of the field along its axis, so every tilted reading drops by the cosine of the angle in a systematic drop. Shifting the probe radially off the axis line while dragging it vertically by accident, for the reading is then an off axis value and not the axial value, higher than the axial value in the plane of the coil and lower than it far from it, so the peak of the bell and its two sides are distorted, and what is required is to return it to the axis line before recording. Jumping in wide steps around the half value position, for the extraction needs two readings bracketing the half with no more than two centimetres between them on each side. Stopping before the reading falls below half of the centre value on one of the sides, so the extraction of the radius never completes and the symmetry is never established. Thinking the half value position is at a distance equal to the full radius, when in truth it is at 0.766 of the radius by derivation from the formula. Thinking the field falls linearly with distance, when in truth it falls with the cube of the total distance in the denominator, so the curve is a bell and not a triangle. Reading the meter while the probe is moving instead of stopping at the position and reading it at rest. And deleting runs from the table until the extraction gates fall after they were complete."
      }
    }
  }
});

/* The batch 43 builder is registered after its definition below. */
Object.assign(EN_T,{"82":"The Magnetic Field along the Axis of a Circular Coil"});
Object.assign(EN_G,{"82":"You measure the magnetic flux density along the axis of a circular coil of a known number of turns: you set its current yourself and read it on the ammeter by hand, you slide a Hall probe by your hand along a graduated ruler on the axis from the centre outward in both directions and read the flux density on the meter of the probe by hand at every position, you build your own table of position and field and plot the field against the position from your readings, seeing the symmetric bell curve around the centre, and you extract the centre value and compare it with the theoretical centre value of the coil, and extract the radius of the coil from the slope of (centre value over field) to the two thirds against position squared, comparing it with the radius measured by the ruler from the diameter of the coil. Tilting the probe off the axis measures only the component of the field along the probe, so the gate excludes the run and names the cause, and shifting the probe radially off the axis line reads a different value from the axial value at the same position, so the gate warns you back to the axis line."});
