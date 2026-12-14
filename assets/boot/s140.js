
"use strict";
/* ---------- Batch 50 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 89: MICROWAVE INTERFERENCE, the wavelength of a
     microwave transmitter measured with a double-slit
     arrangement. The transmitter (frequency 10.5 GHz stated on
     its label; the accepted wavelength lambda = c / f = 2.857
     cm stays hidden from the learner) radiates through a metal
     barrier with two narrow slits separated by the stated d of the barrier fitted (6.0, 8.0 or 10.0 cm). Beyond the barrier the two waves interfere, and a
     receiver probe connected to an analog meter slides along
     a straight track parallel to the barrier at the stated
     distance D = 60 cm. Maxima stand where the path difference
     is a whole number of wavelengths, spaced Delta_y = lambda
     D / d. The learner switches the transmitter on, slides the
     receiver by hand, hunts each maximum by the peak of the
     meter needle, and reads the position y by eye on the track
     ruler, for at least six maxima with the central one among
     them. The extraction plots y against the order m assigned
     outward from the central maximum: the slope of the line
     through the origin is the fringe spacing Delta_y, the
     wavelength is the slope times d over D, compared with the
     accepted 2.857 cm, and a cross-check shows the mean spacing
     from the first and last recorded maxima. The gates are
     stated on the bench: a position recorded where the needle
     sits at a minimum is excluded and named a minimum mistaken
     for a maximum; a position off its true peak by more than
     the stated 0.3 cm tolerance is excluded with its offset
     named; and with the transmitter off there is no signal and
     recording is impossible. The generator and the instrument
     granularity are constrained at build time so that the
     readings of a perfect learner always extract within the
     standing 3.5 percent rule, audited exhaustively over the
     whole generation space (see LAB_MWI). Distinct from
     experiments 83 to 88 (lens benches, the travelling
     microscope, the polarimeter and the laser diffraction
     bench): here the measured quantity is a microwave
     wavelength, the instrument is a microwave bench whose
     receiver the learner slides along a track, and the maxima
     are hunted by an analog meter needle on the true two-slit
     interference intensity. */
  89:{
    n:89,kind:"bench",
    formula:"\\Delta y = \\dfrac{\\lambda D}{d} \\qquad \\lambda = \\dfrac{slope \\cdot d}{D} \\qquad slope = \\dfrac{\\sum m\\, y}{\\sum m^{2}}",
    init(session){
      const B={
        power:false,pos:0,runs:[],tab:"t"
      };
      session.bench=B;
    },
    instructions:{
      ar:{
        aim:"قياس الطول الموجي لموجات دقيقة من تباعد نهاياتها العظمى في تداخل شقين: مرسل مكتوب على بطاقته تردده 10.5 GHz (وطوله الموجي المقبول 2.857 cm يبقى مخفيًا عنك حتى الاستخراج) يشع عبر حاجز معدني فيه شقان ضيقان فاصلُهما المعلن d بحسب الحاجز المركّب، 6.0 أو 8.0 أو 10.0 cm، فتتداخل الموجتان خلف الحاجز، ومستقبِل موصّل بمقياس إشارة تناظري ينزلق على مسار مستقيم موازٍ للحاجز على بعد معلن D يساوي 60 cm. تقف النهايات العظمى حيث فرق المسار عدد صحيح من الأطوال الموجية، وتباعدها المنتظم Δy يساوي λD/d. تزحلق المستقبِل بيدك، وتصطاد كل نهاية عظمى ببلوغ إبرة المقياس قمتها، وتقرأ موضعها y بعينك على مسطرة المسار، لست نهايات عظمى على الأقل بينها المركزية، ثم ترسم y ضد رتبتها m من المركز فيخرج خط مستقيم يمر بالأصل ميله Δy نفسه، فتستخرج الطول الموجي من الميل في d على D وتقارنه بالمقبول 2.857 cm.",
        idea:"الفكرة أن الشقين مصدران متماسكان لموجة واحدة: الموجة الصادرة من المرسل تصل الشقين بطور واحد، فتنطلق من كل شق موجة ثانوية، وتسير الموجتان خلف الحاجز إلى نقطة المستقبِل على المسار بمسارين مختلفَي الطول. فإن كان فرق المسار عددًا صحيحًا من الأطوال الموجية وصلت الموجتان متفقتَي الطور فتعزز إحداهما الأخرى ووقفت نهاية عظمى ترتفع عندها إبرة المقياس إلى قمتها، وإن كان الفرق نصف طول موجي فرديًا وصلتا متعاكستَي الطور فألغت إحداهما الأخرى ووقفت نهاية صغرى تهبط عندها الإبرة إلى الصفر. وبمسار على بعد D من حاجز فاصل شقيه d، وتقريب الزوايا الصغيرة الذي يفرضه كبر D على d، يصير فرق المسار عند موضع y على المسار هو d في y على D، فتقف النهايات العظمى عند مواضع منتظمة التباعد Δy يساوي λD/d: التباعد نفسه يحمل الطول الموجي، وقياسه بميل خط من عدة نهايات يقسم خطأ قراءة الملليمتر الواحد على مدى النمط كله.",
        steps:[
          "شغّل المرسل من زر «الطاقة» حتى يصير «الطاقة: تعمل»، فبلا طاقة لا إشارة عند المستقبِل أصلًا وإبرة المقياس على الصفر والتسجيل مستحيل، وهي حالة تحكم كأزرار الطاقة في المنصات الأخرى.",
          "ازحلق المستقبِل على المسار في المشهد بيدك أعلى وأسفل، أو استخدم منزلق «موضع المستقبِل على المسار» وزري «خطوة −» و«خطوة +» المجاورين له، وراقب إبرة مقياس الإشارة أسفل المشهد: الإبرة تتبع شدة التداخل الحقيقية عند موضع المستقبِل الآن، تصعد كلما اقتربت من نهاية عظمى وتهبط إلى الصفر عند النهايات الصغرى.",
          "اصطاد نهاية عظمى: حرّك المستقبِل ببطء حتى تبلغ الإبرة قمتها ثم تبدأ الهبوط من الجهتين، فموضع القمة هو موضع النهاية العظمى، واثبت عنده في حدود التسامح المعلن 0.3 cm من القمة الحقيقية.",
          "اقرأ الموضع y بعينك من مسطرة المسار المكبرة أسفل المنظر العلوي عند العلامة الخضراء: المسطرة بالسنتيمتر وقراءتها لأقرب ملليمتر (0.1 cm)، واكتبه في خانة «قراءتك لموضع المستقبِل y من مسطرة المسار (cm)». لا يظهر y رقميًا في أي مكان آخر.",
          "اضغط زر «تسجيل هذا الموضع»: يُسجَّل الموضع محسوبًا إن كانت الإبرة عند نهاية عظمى في حدود التسامح، أو مستبعدًا بسبب معلن إن سجّلت والإبرة عند نهاية صغرى قريبة من الصفر فتُسمّى نهاية صغرى اختلطت بنهاية عظمى، أو وقف المستقبِل بعيدًا عن قمته الحقيقية بأكثر من التسامح فيُسمّى انحرافه بالسنتيمتر.",
          "ابدأ بالنهاية العظمى المركزية عند y يساوي صفرًا تقريبًا على المحور، ثم اصطاد نهايتين عظميين على الأقل في كل جهة، حتى تجمع خمس نهايات عظمى محسوبة مميزة على الأقل بينها المركزية: هذا هو شرط الاستخراج المعلن.",
          "افتح تبويب «الرسم والاستخراج» واقرأ خطوات الاستخراج بأرقامك: نقاط الموضع y ضد الرتبة m، ومجموعا حواصل الضرب والمربعات، وميل الخط المار بالأصل وهو تباعد الهدب Δy، والفحص المستقل من أول وآخر نهاية عظمى، والطول الموجي المستخرج من الميل في d على D، ومقارنته بالقيمة المقبولة التي تُكشف هناك، ثم اضغط زر «إنهاء التجربة وحفظ النتيجة»."
        ],
        extract:"من أرقامك أنت: تجمع المنصة نهاياتك العظمى المحسوبة، وتتوسط التسجيلات المتكررة للنهاية الواحدة، وتُسند إلى كل نهاية رتبتها m بعدّها من النهاية المركزية إلى الخارج (المركزية صفر، والتي تليها في كل جهة واحد، ثم اثنان، وهكذا)، ثم ترسم نقاط y ضد m. والخط الذي يفرضه القانون يمر بالأصل حتمًا لأن النهاية المركزية عند الموضع صفر، وميله هو تباعد الهدب Δy نفسه، فالاستخراج يلائم هذا الخط بنقاطك: الميل يساوي مجموع حواصل ضرب m في y مقسومًا على مجموع مربعات m عبر نقاطك، والطول الموجي المستخرج هو هذا الميل مضروبًا في فاصل الشقين d مقسومًا على بعد المسار D، ويُقارن بالقيمة المقبولة 2.857 cm الخارجة من تردد المرسل المعلن 10.5 GHz. وكفحص مستقل يعرض الاستخراج أيضًا متوسط التباعد من أول وآخر نهاية عظمى سجّلتَهما: فرق موضعيهما على فرق رتبتيهما. والبوابات معلنة وصادقة: موضع سُجّل والإبرة عند نهاية صغرى لا يُحسب، لأن شدته صفر فهو نقطة إلغاء تام لا تعزيز، وتسمّيه البوابة نهاية صغرى اختلطت بنهاية عظمى؛ وموضع يبعد عن قمته الحقيقية بأكثر من التسامح المعلن 0.3 cm لا يُحسب، لأن موضعه عندئذ ليس موضع نهاية عظمى بل نقطة على منحدر النمط، ويُسمّى انحرافه؛ ولا استخراج قبل 5 نهايات عظمى محسوبة مميزة بينها المركزية.",
        watch:"أخطاء شائعة: التسجيل عند نهاية صغرى لأن الإبرة سكنت عند الصفر فظننت السكون قمة، والحقيقة أن القمة ارتفاع لا سكون، والنهاية الصغرى نقطة إلغاء شدتها صفر. والتوقف على منحدر النمط قبل بلوغ القمة الحقيقية، فيدخل الموضع منحرفًا عن موضع النهاية بأكثر من التسامح ويُستبعد بانحراف مسمّى. والاكتفاء بالنهاية المركزية ونهاية واحدة في كل جهة، فالميل يحتاج خمس نهايات مميزة على الأقل ليثبت. ونسيان النهاية المركزية نفسها، فبلا رتبة صفر لا تُسند الرتب ولا استخراج. وقراءة مسطرة المسار من صفر خاطئ: المواضع موقعة بالإشارة، ما فوق المحور المركزي موجب وما تحته سالب، وقراءة القيمة المطلقة لنهاية سالبة تقلب نقطتها في الرسم. والظن أن التباعد بين النهايات يتغير على طول المسار، والحقيقة أنه ثابت Δy في هذا النموذج لأن فرق المسار خطي في الموضع. وحذف مواضع من الجدول حتى تسقط بوابة الاستخراج بعد اكتمالها."
      },
      en:{
        aim:"To measure the wavelength of microwaves from the spacing of their maxima in two-slit interference: a transmitter whose label states its frequency, 10.5 GHz (its accepted wavelength 2.857 cm stays hidden from you until the extraction), radiates through a metal barrier with two narrow slits of stated separation d according to the barrier fitted, 6.0, 8.0 or 10.0 cm, and the two waves interfere beyond the barrier, while a receiver connected to an analog signal meter slides along a straight track parallel to the barrier at the stated distance D equal to 60 cm. The maxima stand where the path difference is a whole number of wavelengths, and their regular spacing Delta y equals lambda D over d. You slide the receiver by hand, hunt each maximum by the peak of the meter needle, and read its position y with your eye on the track ruler, for at least six maxima with the central one among them, then plot y against its order m from the centre, obtaining a straight line through the origin whose slope is Delta y itself, extract the wavelength as the slope times d over D, and compare it with the accepted 2.857 cm.",
        idea:"The idea is that the two slits are two coherent sources of one wave: the wave from the transmitter reaches the two slits in one phase, a secondary wave sets out from each slit, and the two waves travel beyond the barrier to the point of the receiver on the track along two paths of different lengths. If the path difference is a whole number of wavelengths, the two waves arrive in phase and reinforce each other, and a maximum stands there, at which the needle of the meter rises to its peak; if the difference is an odd number of half wavelengths, they arrive in opposite phases and cancel each other, and a minimum stands there, at which the needle falls to zero. With the track at a distance D from a barrier whose slit separation is d, and the small-angle approximation that the largeness of D over d imposes, the path difference at a position y on the track becomes d times y over D, so the maxima stand at regularly spaced positions with spacing Delta y equal to lambda D over d: the spacing itself carries the wavelength, and measuring it from the slope of a line through several maxima divides the error of a single millimetre reading over the span of the whole pattern.",
        steps:[
          "Switch the transmitter on at the power button until it reads power: ON, for with no power there is no signal at the receiver at all, the needle of the meter rests at zero, and recording is impossible, a control state like the power gates of the other benches.",
          "Slide the receiver along the track in the scene by hand, up and down, or use the receiver position on the track slider and the step minus and step plus buttons beside it, and watch the needle of the signal meter below the scene: the needle follows the true interference intensity at the present position of the receiver, rising as you approach a maximum and falling to zero at the minima.",
          "Hunt a maximum: move the receiver slowly until the needle reaches its peak and begins to fall on both sides, for the position of the peak is the position of the maximum, and settle there within the stated tolerance of 0.3 cm of the true peak.",
          "Read the position y with your eye from the magnified track ruler below the top view at the teal mark: the ruler is in centimetres and is read to the nearest millimetre (0.1 cm), and type it in the your reading of the receiver position y from the track ruler (cm) box. y is shown digitally nowhere else.",
          "Press the record this position button: the position is recorded as counted if the needle stands at a maximum within the tolerance, or excluded with a stated cause if you recorded with the needle at a minimum near zero, which is named a minimum mistaken for a maximum, or the receiver stood away from its true peak by more than the tolerance, in which case its offset is named in centimetres.",
          "Begin with the central maximum at y near zero on the axis, then hunt at least two maxima on each side, until you have gathered at least five counted distinct maxima with the central one among them: this is the stated extraction gate.",
          "Open the graph and extraction tab and read the extraction steps with your numbers: the points of the position y against the order m, the two sums of products and squares, the slope of the line through the origin, which is the fringe spacing Delta y, the independent cross-check from the first and last maxima, the extracted wavelength from the slope times d over D, and its comparison with the accepted value, revealed there, then press the finish the experiment and save my result button."
        ],
        extract:"From your own numbers: the bench gathers your counted maxima, averages repeated recordings of one maximum, assigns to each maximum its order m by counting outward from the central maximum (the central one is zero, the next on each side is one, then two, and so on), then plots your points of y against m. The line the law imposes must pass through the origin, because the central maximum stands at position zero, and its slope is the fringe spacing Delta y itself, so the extraction fits this line to your points: the slope equals the sum of the products of m times y divided by the sum of the squares of m across your points, and the extracted wavelength is this slope multiplied by the slit separation d and divided by the track distance D, compared with the accepted value of 2.857 cm that follows from the stated transmitter frequency of 10.5 GHz. As an independent cross-check the extraction also shows the mean spacing from the first and last maxima you recorded: the difference of their positions over the difference of their orders. The gates are stated and honest: a position recorded with the needle at a minimum does not count, because its intensity is zero, so it is a point of complete cancellation, not of reinforcement, and the gate names it a minimum mistaken for a maximum; a position away from its true peak by more than the stated tolerance of 0.3 cm does not count, because its position is then not the position of a maximum but a point on the slope of the pattern, and its offset is named; and there is no extraction before 5 counted distinct maxima with the central one among them.",
        watch:"Common mistakes: recording at a minimum because the needle rested at zero and you mistook the rest for a peak, when in truth a peak is a rise, not a rest, and a minimum is a point of cancellation whose intensity is zero. Stopping on the slope of the pattern before reaching the true peak, so the position enters off the position of the maximum by more than the tolerance and is excluded with a named offset. Settling for the central maximum and one maximum on each side, for the slope needs at least five distinct maxima to be pinned down. Forgetting the central maximum itself, for without order zero no orders are assigned and there is no extraction. Reading the track ruler from a wrong zero: the positions are signed, above the central axis positive and below it negative, and reading the absolute value of a negative maximum flips its point in the graph. Thinking the spacing between the maxima changes along the track, when in truth it is the constant Delta y in this model, because the path difference is linear in the position. And deleting positions from the table until the extraction gate falls after it was complete."
      }
    }
  }
});

/* The batch 50 builder is registered after its definition below. */
Object.assign(EN_T,{"89":"Microwave Interference"});
Object.assign(EN_G,{"89":"You measure the wavelength of microwaves from the spacing of their maxima in two-slit interference: a transmitter labelled 10.5 GHz radiates through a metal barrier with two slits whose separation is stated on the barrier, 6.0, 8.0 or 10.0 cm according to the barrier fitted, you switch it on and slide a receiver connected to an analog meter along a track 60 cm beyond the barrier, hunting each maximum by the peak of the needle and reading its position y by eye on the track ruler, building your own table of at least six maxima with the central one among them, plotting y against the order m, and extracting the wavelength as the slope of the line through the origin times d over D, compared with the accepted 2.857 cm. A position recorded with the needle at a minimum is excluded as a minimum mistaken for a maximum, a position off its true peak beyond the stated tolerance is excluded with its offset named, and with the transmitter off there is no signal and recording is impossible."});
