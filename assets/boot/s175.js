
"use strict";
/* ============================================================
   HEAT BATCH 2 (2026-12-11): Experiments 71, 72, 73, 74, 75
   and 91 converted to the optics standard, the final heat
   batch. The benches live in labs/exp71.v1.js, exp72, exp73,
   exp74, exp75 and exp91 (assets/labs copies served as
   fallback), drawn with ORB_HEAT_KIT in the immersive
   workspace room; the Exp 10 descriptor is preserved below
   and its bench module lost the in-scene charge/readout
   plate in this batch (apparatus only in the scene, values
   on instruments, dock, menu and drawers). Aim audit:
   Exp 71 six counted settings over 180 deg C at three
   detector distances; Exp 72 self-calibrated water
   equivalent and at least four cumulative portions, L from
   the slope; Exp 73 two voltage stages, J from each slope
   and the mean; Exp 74 measured dimensions, steady state
   and at least twelve cooling rows crossing it; Exp 75
   full heating and cooling curves, melting point from the
   two plateaus, fierce flame refused by name; Exp 91
   three candles, at least four distances, stated x10 time
   scale, radiant power from the inverse-square slope.
   True constants stay honest: sigma 5.67e-8, L 334 kJ/kg,
   J 4.186 J/cal, K ebonite 0.170 W/(m K), Tm paraffin
   56.0 deg C, candle powers 9/12/15 W hidden per sample.
   ============================================================ */
Object.assign(LAB_DEFS,{
  10:{
    n:10,kind:"bench",
    formula:"P\\,V = k",
    model:{T:298,R:8.314},
    init(session){session.bench={charge:0};session.rows=[];},
    instructions:{
      ar:{
        aim:"التحقق من قانون بويل لكمية غاز محبوسة عند حرارة ثابتة T = 298 K، واستخراج ثابت بويل k = PV وعدد المولات n من رسم P مقابل 1/V.",
        idea:"عند ثبات الحرارة يتناسب ضغط الغاز المحبوس عكسيًا مع حجمه، فحاصل PV ثابت. رسم P مقابل 1/V يحوّل العلاقة العكسية إلى خط مستقيم ميله k نفسه، ومن k = nRT يأتي عدد المولات. ثلاث شحنات غاز مختلفة الكمية عينات للمنصة، وإتمام شحنة واحدة يحقق الهدف.",
        steps:[
          "بدّل شحنات الغاز من قائمة العينات في الدوك؛ صفوف كل شحنة محفوظة في جدولها.",
          "أغلق صنبور المحقنة بلمس عجلته أو من القائمة الجانبية حتى ينحبس الغاز؛ والصنبور مفتوح يقرأ المقياس الضغط الجوي 101 kPa والتسجيل مرفوض.",
          "حرّك المكبس بسحب مقبضه أو بوسادتي النقص والزيادة أو من محطات الحجم في القائمة، بين 40 و120 ml بخطوات 5 ml.",
          "اقرأ الضغط على مقياس بوردون عند مستوى العين، أصغر قسم فيه 1 kPa ومداه الكامل 150 kPa.",
          "سجّل الصف عند كل حجم؛ تكرار الحجم نفسه مستبعد لأنه لا يضيف نقطة للرسم.",
          "اجمع ستة أحجام مختلفة على الأقل، أحدها 60 ml أو أقل وأحدها 100 ml أو أكثر، ثم افتح درج الرسم والاستخراج."
        ],
        extract:"من صفوفك: يرسم P مقابل 1/V وخط أفضل مطابقة ميله k بوحدة kPa·mL، ثم n = k/(RT) عند T = 298 K بخطوات تعويض معروضة، وتقارن النتيجة بثابت الشحنة الحقيقي.",
        watch:"أخطاء شائعة: التسجيل والصنبور مفتوح، وحصر الأحجام في مدى ضيق، وقراءة المقياس من زاوية مائلة. حرّك المكبس ببطء حتى تبقى الحرارة ثابتة فعلًا."
      },
      en:{
        aim:"To verify Boyle's law for a trapped amount of gas at constant temperature T = 298 K, and to extract the Boyle constant k = PV and the amount n from a graph of P against 1/V.",
        idea:"At constant temperature the pressure of a trapped gas is inversely proportional to its volume, so the product PV is constant. Plotting P against 1/V turns the inverse relation into a straight line whose slope is k itself, and from k = nRT comes the amount of gas. Three gas charges of different amounts are the bench samples, and completing one charge satisfies the goal.",
        steps:[
          "Switch gas charges from the dock sample popover; each charge keeps its own table of rows.",
          "Close the syringe tap by tapping its wheel or from the side menu so the gas is trapped; with the tap open the gauge reads atmospheric pressure, 101 kPa, and recording is refused.",
          "Move the piston by dragging its handle, by the minus and plus pads, or from the volume stations in the menu, between 40 and 120 mL in 5 mL steps.",
          "Read the pressure on the Bourdon gauge at eye level; its smallest division is 1 kPa and its full scale 150 kPa.",
          "Record the row at each volume; repeating the same volume is excluded because it adds no point to the graph.",
          "Collect at least six different volumes, one at 60 mL or less and one at 100 mL or more, then open the graph and extraction drawer."
        ],
        extract:"From your rows: P is plotted against 1/V and the best-fit line has slope k in kPa·mL, then n = k/(RT) at T = 298 K with the substitution shown step by step, and the result is compared with the charge's true constant.",
        watch:"Common mistakes: recording with the tap open, crowding the volumes into a narrow range, and reading the gauge at an angle. Move the piston slowly so the temperature genuinely stays constant."
      }
    }
  },
  71:{
    n:71,kind:"bench",
    formula:"P = \\sigma A\\,(T^4 - T_0^4),\\quad V = R\\,P_{det}",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس ثابت ستيفان وبولتزمان σ من إشعاع قرص مسوّد ساخن يواجه عمودًا حراريًا على ثلاث مسافات، بعد طرح قراءة أساس المحيط.",
        idea:"كل جسم يشعّ طاقة حرارية ويستقبل إشعاع محيطه في الوقت نفسه. للسطح الأسود القدرة المنبعثة من وحدة المساحة σT⁴ والمستقبلة من محيط حرارته T0 هي σT0⁴، فالصافي σ(T⁴ − T0⁴). العمود الحراري يستقبل جزءًا هندسيًا معلومًا من قدرة القرص عبر فتحته وعلى مسافته، وخرجه بالمللي فولت يتناسب مع القدرة المستقبلة بمعايرة معلنة. طرح قراءة الأساس يزيل إشارة المحيط، ورسم الصافي ضد (T⁴ − T0⁴) يحوّل القانون إلى خط من الأصل ميله يحمل σ.",
        steps:[
          "بدّل مسافات الكاشف من قائمة العينات في الدوك: 15.0 و20.0 و25.0 cm، وصفوف كل مسافة وأساسها واستخراجها محفوظة كما تركتها، وإكمال أي مسافة واحدة يكفي.",
          "سجّل قراءة الأساس أولًا والسخّان مطفأ والقرص في حرارة الغرفة والغالق مفتوح، فالأساس ما يقرأه العمود من المحيط وحده.",
          "شغّل السخّان بمفتاحه واختر درجة التسخين بمقبضه أو وسادتيه أو من القائمة الجانبية، من الدرجة 1 إلى 8، وانتظر استقرار حرارة القرص على البيرومتر.",
          "افتح الغالق بسحبه بيدك واقرأ حرارة القرص على البيرومتر وخرج العمود على المللي فولتميتر، ثم سجّل الصف بقراءتي الأداتين الواقفتين.",
          "كرر عند درجات مختلفة حتى ست درجات محسوبة على الأقل بمدى 180 °C وأحدها عند 320 °C أو أكثر، وتكرار الدرجة نفسها مستبعد وسببه مسمّى.",
          "افتح لوحة الرسم والاستخراج: الإشارة الصافية مقابل (T⁴ − T0⁴)/10⁸ وخط من الأصل ميله يعطي σ بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: الإشارة الصافية مقابل (T⁴ − T0⁴)/10⁸ وخط من الأصل ميله يعطي σ بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: تسجيل الأساس والقرص ساخن، والتسجيل والغالق مغلق أو حرارة القرص تتحرك، وتكرار الدرجة نفسها، وكلها مرفوضة أو مستبعدة بسبب مسمّى. إدخال الحرارة المئوية في القوة الرابعة خطأ قاتل: القانون بالكلفن حصرًا."
      },
      en:{
        aim:"To measure the Stefan-Boltzmann constant σ from the radiation of a heated blackened disc facing a thermopile at three distances, after subtracting the surroundings baseline.",
        idea:"Every body radiates thermal energy and receives the radiation of its surroundings at the same time. For a black surface the emitted power per unit area is σT⁴ and the received power from surroundings at T0 is σT0⁴, so the net is σ(T⁴ − T0⁴). The thermopile receives a known geometrical share of the disc power through its aperture at its distance, and its millivolt output is proportional to the received power by a stated responsivity. Subtracting the baseline removes the surroundings signal, and plotting the net against (T⁴ − T0⁴) turns the law into a line through the origin whose slope carries σ.",
        steps:[
          "Switch detector distances from the dock sample popover: 15.0, 20.0 and 25.0 cm, with every distance keeping its own preserved rows, baseline and extraction exactly as you left them, and completing any one distance is enough.",
          "Record the baseline first with the heater off, the disc at room temperature and the shutter open, for the baseline is what the thermopile reads from the surroundings alone.",
          "Switch the heater on with its rocker and choose the heating setting with its knob, its pads or from the side menu, settings 1 to 8, and wait for the disc temperature to settle on the pyrometer.",
          "Open the shutter by dragging it by hand and read the disc temperature on the pyrometer and the thermopile output on the millivoltmeter, then record the row with the two standing instrument readings.",
          "Repeat at different settings to at least six counted settings spanning 180 °C with one at 320 °C or more; repeating the same setting is excluded with its cause named.",
          "Open the graph and extraction panel: the net signal against (T⁴ − T0⁴)/10⁸ with a line through the origin whose slope gives σ in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: the net signal against (T⁴ − T0⁴)/10⁸ with a line through the origin whose slope gives σ in substitution steps, then press the finish button.",
        watch:"Common mistakes: recording the baseline with the disc hot, recording with the shutter closed or the disc temperature moving, and repeating the same setting; each is refused or excluded with a named cause. Putting Celsius into the fourth power is fatal: the law is in kelvin only."
      }
    }
  },
  72:{
    n:72,kind:"bench",
    formula:"(m_w + W)\\,c\\,(T_1 - T_f) = m_i L + m_i\\,c\\,T_f",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس الحرارة الكامنة لانصهار الجليد L بمسعر تعاير مكافئه المائي بنفسك، من حصص جليد تراكمية وميل رسم حرارة الانصهار.",
        idea:"عندما يذوب الجليد في ماء دافئ داخل مسعر معزول، الحرارة التي يفقدها الماء والمسعر معًا تذهب إلى أمرين: إذابة الجليد عند 0 °C بمقدار miL، ثم رفع ماء الذوبان الناتج إلى حرارة الاتزان Tf بمقدار mi c Tf. المكافئ المائي W هو كتلة الماء التي تساوي سعتها الحرارية سعة المسعر، ويُقاس أولًا بخلط ماء بارد ودافئ معلومين. بتراكم الحصص ترسم حرارة الانصهار الصافية Qm ضد كتلة الجليد التراكمية mi فيخرج خط من الأصل ميله L نفسها.",
        steps:[
          "بدّل إعدادات المسعر من قائمة العينات في الدوك: ثلاثة مسعرات بمكافئات مائية مختلفة مخفية حتى تعايرها بنفسك، وصفوف كل إعداد واستخراجها محفوظة، وإكمال أي إعداد واحد يكفي.",
          "عاير المكافئ المائي بنفسك: سجّل 100 g ماء بارد في المسعر، ثم حرارة 100 g ماء دافئ في الكأس واسكبه بلمسه، وقلّب ثلاث مرات وانتظر الاستقرار وسجّل حرارة الخليط فيُحسب المكافئ من أرقامك.",
          "سجّل إعداد الماء الدافئ الجديد: كتلته على الميزان القرصي وحرارته على الترمومتر الزجاجي بشريطه المكبر.",
          "أسقط مكعبات الجليد الجاف واحدًا فواحدًا بلمس الصينية، وقلّب ثلاث مرات بعد كل مكعب وانتظر الاتزان، ثم اقرأ الميزان والترمومتر وسجّل الحصة.",
          "كرر حتى أربع حصص محسوبة على الأقل بانخفاض حراري كلي 15 °C على الأقل، فكل حصة نقطة تراكمية على الرسم.",
          "افتح لوحة الرسم والاستخراج: حرارة الانصهار التراكمية مقابل كتلة الجليد التراكمية وخط من الأصل ميله L بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: حرارة الانصهار التراكمية مقابل كتلة الجليد التراكمية وخط من الأصل ميله L بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: السكب قبل تسجيل حرارة الماء الدافئ، والتسجيل قبل التقليب الكافي أو قبل الاتزان، وإسقاط مكعب جديد فوق حصة لم تُسجَّل، وكلها مرفوضة بسبب مسمّى. نسيان حد رفع ماء الذوبان يضخّم L."
      },
      en:{
        aim:"To measure the latent heat of fusion of ice L with a calorimeter whose water equivalent you calibrate yourself, from cumulative ice portions and the slope of the melting heat graph.",
        idea:"When ice melts in warm water inside an insulated calorimeter, the heat lost by the water and calorimeter together goes to two things: melting the ice at 0 °C by miL, then warming the resulting melt water to the equilibrium temperature Tf by mi c Tf. The water equivalent W is the mass of water whose heat capacity equals that of the calorimeter, measured first by mixing known cold and warm water. As portions accumulate, the net melting heat Qm plotted against the cumulative ice mass mi gives a line through the origin whose slope is L itself.",
        steps:[
          "Switch calorimeter setups from the dock sample popover: three calorimeters of different water equivalents, hidden until you calibrate them yourself, with every setup keeping its own preserved rows and extraction, and completing any one setup is enough.",
          "Calibrate the water equivalent yourself: record 100 g of cold water in the calorimeter, then the temperature of 100 g of warm water in the beaker and pour it by tapping it, stir three times, wait for settling and record the mixture temperature, so the equivalent is computed from your numbers.",
          "Record the fresh warm-water setup: its mass on the dial balance and its temperature on the glass thermometer with its magnified strip.",
          "Drop the dry ice cubes one by one by tapping the tray, stir three times after each cube and wait for equilibrium, then read the balance and thermometer and record the portion.",
          "Repeat to at least four counted portions with a total temperature fall of at least 15 °C, for every portion is a cumulative point on the graph.",
          "Open the graph and extraction panel: the cumulative melting heat against the cumulative ice mass with a line through the origin whose slope is L in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: the cumulative melting heat against the cumulative ice mass with a line through the origin whose slope is L in substitution steps, then press the finish button.",
        watch:"Common mistakes: pouring before recording the warm water temperature, recording before enough stirring or before equilibrium, and dropping a new cube over an unrecorded portion; each is refused with a named cause. Dropping the melt-water warming term inflates L."
      }
    }
  },
  73:{
    n:73,kind:"bench",
    formula:"VI\\,t = J\\,(m + W)\\,\\Delta T",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس المكافئ الميكانيكي للحرارة J من تسخين كهربائي بملف غاطس عند جهدين مختلفين، من ميل رسم ارتفاع الحرارة ضد الزمن.",
        idea:"ملف تسخين غاطس في ماء مسعر يحوّل الطاقة الكهربائية VIt كلها إلى حرارة. هذه الحرارة ترفع حرارة الكتلة الفعالة، الماء والمسعر معًا m + W، بمقدار ΔT، والعلاقة VIt = J(m + W)ΔT حيث J المكافئ الميكانيكي للحرارة. عند قدرة ثابتة يرتفع ΔT خطيًا مع الزمن، فرسم الارتفاع ضد الزمن خط من الأصل ميله P/(J(m + W))، ومن الميل يأتي J. تكرار التشغيل عند جهد مختلف يغيّر القدرة والميل بالنسبة نفسها ويبقى J واحدًا.",
        steps:[
          "عاير المكافئ المائي بنفسك أولًا: سجّل 100 g ماء بارد، ثم حرارة 100 g ماء دافئ في الكأس واسكبه بلمسه، وقلّب ثلاث مرات وانتظر الاستقرار وسجّل حرارة الخليط.",
          "بدّل مرحلتي الجهد من قائمة العينات في الدوك: مرحلتان بجهدين مختلفين حتمًا، وصفوف كل مرحلة محفوظة كما تركتها، ولا بد من إكمال المرحلتين معًا.",
          "اختر جهد المرحلة بمقبض الجهد أو وسادتيه أو من القائمة الجانبية، 6 أو 9 أو 12 V، وسجّل إعداد المرحلة بكتلة الماء وحرارته الابتدائية.",
          "شغّل السخّان بمفتاح مصدر القدرة: زمن التجربة يمرّ بمقياس ×٢٠ المعلن ويتجمد عند كل علامة 60 s، فقلّب ثلاث مرات واقرأ الترمومتر وسجّل الصف ثم استأنف.",
          "أكمل صفوف المرحلة الأولى خمسة على الأقل بارتفاع 10 °C على الأقل، ثم المرحلة الثانية أربعة على الأقل عند جهد مختلف.",
          "افتح لوحة الرسم والاستخراج: ارتفاع الحرارة ضد الزمن لكل مرحلة وخط من الأصل ميله يعطي J، ومتوسط المرحلتين نتيجتك، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: ارتفاع الحرارة ضد الزمن لكل مرحلة وخط من الأصل ميله يعطي J، ومتوسط المرحلتين نتيجتك، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: التسجيل والتسخين يجري بعيدًا عن علامة 60 s، والاستئناف فوق علامة لم تُسجَّل، واختيار جهد المرحلة الأخرى نفسه، وكلها مرفوضة بسبب مسمّى. المكافئ المائي يدخل الكتلة الفعالة حتمًا."
      },
      en:{
        aim:"To measure the mechanical equivalent of heat J from electrical heating by an immersed coil at two different voltages, from the slope of the temperature rise against time.",
        idea:"An immersed heating coil in calorimeter water converts all the electrical energy VIt into heat. This heat raises the temperature of the effective mass, water and calorimeter together m + W, by ΔT, with VIt = J(m + W)ΔT where J is the mechanical equivalent of heat. At constant power ΔT rises linearly with time, so the rise against time is a line through the origin of slope P/(J(m + W)), and J follows from the slope. Repeating at a different voltage changes the power and slope in the same ratio while J stays one.",
        steps:[
          "Calibrate the water equivalent yourself first: record 100 g of cold water, then the temperature of 100 g of warm water in the beaker and pour it by tapping it, stir three times, wait for settling and record the mixture temperature.",
          "Switch the two voltage stages from the dock sample popover: two stages at necessarily different voltages, with every stage keeping its own preserved rows, and both stages must be completed.",
          "Choose the stage voltage with the voltage knob, its pads or from the side menu, 6, 9 or 12 V, and record the stage setup with the water mass and its initial temperature.",
          "Switch the heater on at the power supply rocker: experiment time runs at the stated x20 scale and freezes at each 60 s mark, so stir three times, read the thermometer, record the row, then resume.",
          "Complete at least five mark rows in stage 1 with a rise of at least 10 °C, then at least four in stage 2 at a different voltage.",
          "Open the graph and extraction panel: the temperature rise against time for each stage with a line through the origin whose slope gives J, the mean of the two stages being your result, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: the temperature rise against time for each stage with a line through the origin whose slope gives J, the mean of the two stages being your result, then press the finish button.",
        watch:"Common mistakes: recording while heating runs away from a 60 s mark, resuming over an unrecorded mark, and choosing the other stage voltage; each is refused with a named cause. The water equivalent certainly enters the effective mass."
      }
    }
  },
  74:{
    n:74,kind:"bench",
    formula:"K = \\frac{m c L}{A\\,(T_1 - T_2)}\\,\\left(\\frac{dT}{dt}\\right)_{T_2}",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس معامل التوصيل الحراري K للإبونيت بقرص لي: استقرار بخار عبر قرص رقيق ومنحنى تبريد النحاس وميله عند الاستقرار.",
        idea:"في قرص لي يجلس صندوق بخار على قرص إبونيت رقيق فوق قرص نحاس. في الاستقرار الحرارة التي تعبر الإبونيت بالتوصيل، K A (T1 − T2)/L، تساوي ما يفقده النحاس إلى الغرفة. معدل فقد النحاس عند حرارة الاستقرار نفسها يُقاس من منحنى تبريده وحده: m c في ميل المنحنى عند T2. مساواة المعدلين تعطي K من أبعاد مقيسة وميل مقيس وفرق حرارتي الاستقرار، من غير قياس تدفق الحرارة مباشرة أبدًا.",
        steps:[
          "بدّل إعدادات القرص من قائمة العينات في الدوك: ثلاثة إعدادات بأبعاد وحالات استقرار مختلفة، وصفوف كل إعداد واستخراجها محفوظة كما تركتها، وإكمال أي إعداد واحد يكفي.",
          "قِس الأبعاد أولًا: كتلة قرص النحاس على الميزان القرصي وقطر القرصين على الفرجار الفيرنيري وسجّلهما، ثم سُمك الإبونيت على الميكرومتر وحرارة الغرفة وسجّلهما.",
          "افتح صمّام البخار بلمس عجلته أو من القائمة الجانبية وانتظر استقرار حرارة النحاس، ثم اقرأ حرارتي البخار والنحاس وسجّل حرارتي الاستقرار.",
          "ارفع صندوق البخار وقرص الإبونيت بيدك بلمس الصندوق فيجلس على النحاس مباشرة ويسخّنه فوق الاستقرار بتسع درجات على الأقل.",
          "ارفع الصندوق من جديد لبدء التبريد: زمن التجربة يمرّ بمقياس ×١٠ المعلن ويتجمد عند كل علامة 30 s، فاقرأ ترمومتر النحاس وسجّل الصف حتى اثني عشر صفًا على الأقل يعبر الاستقرار.",
          "افتح لوحة الرسم والاستخراج: منحنى التبريد وتوفيق نيوتن وميله عند الاستقرار وخطوات التعويض حتى K، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: منحنى التبريد وتوفيق نيوتن وميله عند الاستقرار وخطوات التعويض حتى K، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: تسجيل الاستقرار والصمّام مغلق أو النحاس ما زال يصعد، ورفع الصندوق قبل تجاوز الاستقرار بالمقدار الكافي، والتسجيل بعيدًا عن علامات 30 s، وكلها مرفوضة بسبب مسمّى. الميل يُؤخذ عند حرارة الاستقرار تحديدًا لا متوسط المنحنى كله."
      },
      en:{
        aim:"To measure the thermal conductivity K of ebonite with Lee disc: a steam steady state across a thin disc and the brass cooling curve with its slope at the steady temperature.",
        idea:"In Lee disc a steam chest sits on a thin ebonite disc over a brass disc. In the steady state the heat crossing the ebonite by conduction, K A (T1 − T2)/L, equals what the brass loses to the room. The brass loss rate at the steady temperature itself is measured from its cooling curve alone: m c times the curve slope at T2. Equating the two rates gives K from measured dimensions, a measured slope and the steady temperature difference, without ever measuring the heat flow directly.",
        steps:[
          "Switch disc setups from the dock sample popover: three setups of different dimensions and steady states, with every setup keeping its own preserved rows and extraction exactly as you left them, and completing any one setup is enough.",
          "Measure the dimensions first: the brass disc mass on the dial balance and the disc diameter on the vernier caliper and record them, then the ebonite thickness on the micrometer and the room temperature and record them.",
          "Open the steam valve by tapping its wheel or from the side menu and wait for the brass temperature to settle, then read the steam and brass temperatures and record the two steady temperatures.",
          "Lift the steam chest and ebonite disc by hand by tapping the chest so it sits directly on the brass and heats it at least nine degrees above the steady temperature.",
          "Lift the chest again to start the cooling: experiment time runs at the stated x10 scale and freezes at each 30 s mark, so read the brass thermometer and record the row to at least twelve rows crossing the steady temperature.",
          "Open the graph and extraction panel: the cooling curve, the Newton fit, its slope at the steady temperature and the substitution steps to K, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: the cooling curve, the Newton fit, its slope at the steady temperature and the substitution steps to K, then press the finish button.",
        watch:"Common mistakes: recording the steady state with the valve closed or the brass still climbing, lifting the chest before exceeding the steady temperature by enough, and recording away from the 30 s marks; each is refused with a named cause. The slope is taken at the steady temperature specifically, not as a whole-curve average."
      }
    }
  },
  75:{
    n:75,kind:"bench",
    formula:"T_m = \\frac{T_{m,heat} + T_{m,cool}}{2}",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس نقطة انصهار شمع البرافين من هضبة منحنى التسخين وهضبة منحنى التبريد في حمّام مائي بلهب تختاره بيدك.",
        idea:"عندما يسخن الشمع في حمّام مائي تصعد حرارته حتى نقطة الانصهار، ثم تقف على هضبة ثابتة رغم استمرار التسخين لأن الطاقة كلها تذهب إلى كسر روابط الحالة الصلبة لا إلى رفع الحرارة. بعد اكتمال الذوبان تصعد الحرارة من جديد. وفي التبريد تقف الحرارة على هضبة التجمد عند النقطة نفسها وهي تطلق حرارة الانصهار. متوسط قراءات كل هضبة يوسّط خطأ تقريب الترمومتر، ومتوسط الهضبتين نقطة الانصهار. اللهب العنيف يتجاوز الهضبة وينشرها فلا تُقرأ.",
        steps:[
          "بدّل أنابيب الشمع من قائمة العينات في الدوك: ثلاثة أنابيب بكميات مختلفة، ومنحنيا كل أنبوب وصفوفه محفوظة كما تركتها، وإكمال أي أنبوب واحد يكفي.",
          "اختر لهب الموقد بمقبضه أو وسادتيه أو من القائمة الجانبية: لطيف أو متوسط لهضبة نظيفة، فاللهب العنيف يتجاوز الهضبة ويفسدها ويُرفض باسمه.",
          "اشعل الموقد بلمسه: زمن التجربة يمرّ بمقياس ×٨ المعلن ويتجمد عند كل علامة 30 s، فاقرأ ترمومتر الشمع وسجّل صف التسخين.",
          "أكمل منحنى التسخين حتى تتكون هضبة الانصهار ويتجاوزها المنحنى بوضوح، عشرة صفوف تسخين على الأقل.",
          "أخرج أنبوب الشمع من الحمّام بلمسه لبدء منحنى التبريد، وسجّل عند علامات 30 s حتى تتكون هضبة التجمد ويتجاوزها المنحنى نزولًا، ثمانية صفوف تبريد على الأقل.",
          "افتح لوحة الرسم والاستخراج: منحنى التسخين ومنحنى التبريد ومتوسطا هضبتيهما ونقطة الانصهار من متوسطهما، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: منحنى التسخين ومنحنى التبريد ومتوسطا هضبتيهما ونقطة الانصهار من متوسطهما، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: اللهب العنيف يتجاوز الهضبة وينشرها فيُرفض الاستخراج باسمه، وإخراج الأنبوب قبل تجاوز المنحنى الهضبة بوضوح، والتسجيل بعيدًا عن علامات 30 s. نقطة الانصهار متوسط الهضبتين لا قراءة مفردة."
      },
      en:{
        aim:"To measure the melting point of paraffin wax from the plateau of the heating curve and the plateau of the cooling curve in a water bath with a flame you choose by hand.",
        idea:"When wax heats in a water bath its temperature climbs to the melting point, then stands on a fixed plateau despite continued heating because all the energy goes into breaking the bonds of the solid state, not raising the temperature. After melting completes the temperature climbs again. In cooling the temperature stands on the freezing plateau at the same point as it releases the latent heat. The mean of each plateau readings averages out the thermometer rounding error, and the mean of the two plateaus is the melting point. The fierce flame overshoots the plateau and spreads it so it cannot be read.",
        steps:[
          "Switch wax tubes from the dock sample popover: three tubes of different amounts, with every tube keeping its own preserved curves and rows exactly as you left them, and completing any one tube is enough.",
          "Choose the burner flame with its knob, its pads or from the side menu: gentle or medium for a clean plateau, for the fierce flame overshoots the plateau, spoils it and is refused by name.",
          "Light the burner by tapping it: experiment time runs at the stated x8 scale and freezes at each 30 s mark, so read the wax thermometer and record the heating row.",
          "Complete the heating curve until the melting plateau forms and the curve clearly passes it, at least ten heating rows.",
          "Remove the wax tube from the bath by tapping it to start the cooling curve, and record at the 30 s marks until the freezing plateau forms and the curve passes it downward, at least eight cooling rows.",
          "Open the graph and extraction panel: the heating curve, the cooling curve, their two plateau means and the melting point from their mean, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: the heating curve, the cooling curve, their two plateau means and the melting point from their mean, then press the finish button.",
        watch:"Common mistakes: the fierce flame overshoots the plateau and spreads it so the extraction is refused by name, removing the tube before the curve clearly passes the plateau, and recording away from the 30 s marks. The melting point is the mean of the two plateaus, not a single reading."
      }
    }
  },
  91:{
    n:91,kind:"bench",
    formula:"I = \\dfrac{P_{rad}}{4\\pi d^{2}} \\qquad P_d = I A = mc\\,\\dfrac{\\Delta T}{\\Delta t} \\qquad P_{rad} = \\dfrac{4\\pi S}{A}",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس القدرة الإشعاعية الكلية لشمعة من تسخين قرص ماص مسوّد عند أربع مسافات على الأقل وميل رسم القدرة الممتصة ضد مقلوب مربع المسافة.",
        idea:"لهب الشمعة يشعّ في كل الاتجاهات تقريبًا، فتنتشر قدرته الكلية P على سطح كرة مساحتها 4πd² عند مسافة d، والشدة هناك P/(4πd²). قرص ماص مسوّد مساحة وجهه A يستقبل Pd = IA ويمتصها كلها تقريبًا فترتفع حرارته بمعدل Pd/(mc) بعد استقرار قصير. ميل منحنى حرارة القرص في كل جولة يعطي Pd عند مسافتها، ورسم Pd ضد 1/d² خط من الأصل ميله PA/(4π)، فتأتي القدرة الكلية من الميل ومساحة الوجه المعلنة.",
        steps:[
          "بدّل الشموع من قائمة العينات في الدوك: ثلاث شموع بقدرات إشعاعية مختلفة مخفية حتى الاستخراج، وجولات كل شمعة وصفوفها محفوظة كما تركتها، وإكمال أي شمعة واحدة يكفي.",
          "اسحب حامل قرص الامتصاص المسوّد بيدك على مسطرة المنصة إلى مسافة الجولة، من 4.0 إلى 10.0 cm بخطوات 0.5 cm، أو اخترها من القائمة الجانبية.",
          "اشعل الشمعة بلمسها وابدأ الجولة بساعة الإيقاف: زمن التجربة يمرّ بمقياس ×١٠ المعلن وحرارة القرص تبدأ من 24.0 °C.",
          "سجّل قراءات حرارة القرص على الشريط المكبر على فترات متباعدة، أربع قراءات على الأقل بمدى ستين ثانية تجربة على الأقل، والحامل ثابت طوال الجولة.",
          "أنهِ الجولة بزر إنهائها فيُحسب ميل منحنى حرارتها والقدرة الممتصة عند مسافتها، وكرر عند أربع مسافات مختلفة على الأقل.",
          "افتح لوحة الرسم والاستخراج: القدرة الممتصة مقابل مقلوب مربع المسافة وخط من الأصل ميله يعطي القدرة الإشعاعية بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: القدرة الممتصة مقابل مقلوب مربع المسافة وخط من الأصل ميله يعطي القدرة الإشعاعية بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: بدء جولة والشمعة مطفأة، وتحريك الحامل أثناء الجولة، وقراءات كلها في الثواني الأولى أو بمدى قصير، وكلها مرفوضة أو مستبعدة بسبب مسمّى. المسافة من اللهب إلى القرص على المسطرة لا من جسم الشمعة."
      },
      en:{
        aim:"To measure the total radiant power of a candle from the heating of a blackened absorber disc at at least four distances and the slope of absorbed power against inverse square distance.",
        idea:"The candle flame radiates in almost all directions, so its total power P spreads over a sphere surface of area 4πd² at distance d, and the intensity there is P/(4πd²). A blackened absorber disc of face area A receives Pd = IA and absorbs almost all of it, so its temperature rises at Pd/(mc) after a short settling. The slope of the disc temperature curve in each run gives Pd at its distance, and Pd plotted against 1/d² is a line through the origin of slope PA/(4π), so the total power follows from the slope and the stated face area.",
        steps:[
          "Switch candles from the dock sample popover: three candles of different radiant powers, hidden until the extraction, with every candle keeping its own preserved runs and rows exactly as you left them, and completing any one candle is enough.",
          "Drag the blackened absorber stand by hand along the bench ruler to the run distance, from 4.0 to 10.0 cm in 0.5 cm steps, or choose it from the side menu.",
          "Light the candle by tapping it and start the run with the stopwatch: experiment time runs at the stated x10 scale and the disc temperature starts from 24.0 °C.",
          "Record disc temperature readings on the magnified strip at spaced intervals, at least four readings spanning at least sixty experiment seconds, with the stand fixed throughout the run.",
          "Finish the run with its finish button so the slope of its temperature curve and the absorbed power at its distance are computed, and repeat at at least four different distances.",
          "Open the graph and extraction panel: the absorbed power against the inverse square of the distance with a line through the origin whose slope gives the radiant power in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: the absorbed power against the inverse square of the distance with a line through the origin whose slope gives the radiant power in substitution steps, then press the finish button.",
        watch:"Common mistakes: starting a run with the candle unlit, moving the stand during a run, and readings all in the first seconds or spanning too short a time; each is refused or excluded with a named cause. The distance is from the flame to the disc on the ruler, not from the candle body."
      }
    }
  }
});
/* LAB_BENCH_BUILDERS[71] is registered by labs/exp71.v1.js on load (Heat Batch 2). */
/* LAB_BENCH_BUILDERS[72] is registered by labs/exp72.v1.js on load (Heat Batch 2). */
/* LAB_BENCH_BUILDERS[73] is registered by labs/exp73.v1.js on load (Heat Batch 2). */
/* LAB_BENCH_BUILDERS[74] is registered by labs/exp74.v1.js on load (Heat Batch 2). */
/* LAB_BENCH_BUILDERS[75] is registered by labs/exp75.v1.js on load (Heat Batch 2). */
/* LAB_BENCH_BUILDERS[91] is registered by labs/exp91.v1.js on load (Heat Batch 2). */
/* ============================================================
   MAGNETISM BATCH 1 (2026-12-11): Experiments 13, 14, 15, 20
   and 28 converted to the optics standard. The benches live in
   labs/exp13.v1.js, exp14, exp15, exp20 and exp28 (assets/labs
   copies served as fallback), drawn with ORB_MAG_KIT in the
   immersive workspace room. Aim audit: Exp 13 six distinct
   currents over 2.0 A plus a reversed row at three compass
   distances, Bh from the tan(theta) slope; Exp 14 six distinct
   ampere-turn values over 300 with a high row on three cores,
   saturation rows excluded by name, effective permeability
   from the B slope; Exp 15 six distinct Nv values over 180
   with a high and a flipped-pole row on three magnets, flux
   constant K from the peak slope; Exp 20 six distinct voltages
   over 6 V with a high and a reversed row on three motors,
   km and V0 from slope and intercept; Exp 28 six distinct
   primary voltages over 7 V with a high row on three tap
   pairs, turns ratio from the Vs slope, DC refused and loaded
   rows excluded by name. True constants stay honest:
   mu0 = 4 pi x 10^-7, Bh drawn 24.0 to 30.0 uT, effective
   permeabilities 65/45/30, flux constants 0.42/0.55/0.68
   mV/(turn m/s), motor constants 620/760/900 rpm/V with
   thresholds 1.8/2.2/1.5 V, tap ratios 0.50/1.00/2.00.
   ============================================================ */
Object.assign(LAB_DEFS,{
  13:{
    n:13,kind:"bench",
    formula:"\\tan\\theta = \\frac{\\mu_0\\,I}{2\\pi r\\,B_h}",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس المركبة الأفقية لمجال الأرض Bh من انحراف بوصلة بجانب سلك مستقيم على ثلاثة أبعاد، بعد عكس التيار لصف واحد على الأقل.",
        idea:"مجال السلك المستقيم دوائر حوله شدتها μ₀I/(2πr). تقف البوصلة حيث يكون هذا المجال عموديًا على Bh، فظل انحراف الإبرة نسبة المجالين ويتناسب مع التيار عند بعد ثابت. رسم tan θ ضد I خط من الأصل ميله μ₀/(2πr·Bh)، فقياس الميل قياس لـ Bh نفسها، وهي مخفية حتى الاستخراج. ثلاثة أبعاد للبوصلة عينات للمنصة، وإتمام أي بعد واحد يحقق الهدف.",
        steps:[
          "بدّل أبعاد البوصلة من قائمة العينات في الدوك: 1.0 و1.5 و2.0 cm، وصفوف كل بعد محفوظة كما تركتها، وإكمال أي بعد واحد يكفي.",
          "شغّل المصدر بمفتاحه واسحب ممسحة الريوستات بيدك بين مواضعها الثمانية من 0.4 إلى 3.2 A، أو اختر التيار من القائمة الجانبية.",
          "اقرأ التيار على الأميتر وانحراف الإبرة على منقلة البوصلة لأقرب درجة، ثم سجّل الصف بقراءتي الأداتين الواقفتين.",
          "اقلب جسر عكس التيار بلمسه وسجّل صفًا عكسيًا واحدًا على الأقل، فعكس التيار يلغي أي خطأ صفري في استقامة الإبرة.",
          "كرر عند تيارات مختلفة حتى ستة تيارات محسوبة على الأقل بمدى 2.0 A، وتكرار التيار والاتجاه نفسهما مستبعد وسببه مسمّى.",
          "افتح لوحة الرسم والاستخراج: tan θ مقابل I وخط من الأصل ميله يعطي Bh بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: tan θ مقابل I وخط من الأصل ميله يعطي Bh بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: التسجيل والمصدر مطفأ، وتكرار التيار والاتجاه نفسهما، وحصر التيارات في مدى ضيق، وكلها مرفوضة أو مستبعدة بسبب مسمّى. الزاوية نفسها لا تتناسب مع التيار، ظلّها هو الذي يتناسب."
      },
      en:{
        aim:"To measure the horizontal component of the Earth's field Bh from the deflection of a compass beside a straight wire at three distances, reversing the current for at least one row.",
        idea:"The field of a straight wire circles it with strength μ₀I/(2πr). The compass stands where this field is perpendicular to Bh, so the tangent of the needle deflection is the ratio of the fields and is proportional to the current at a fixed distance. Plotting tan θ against I gives a line through the origin of slope μ₀/(2πr·Bh), so measuring the slope measures Bh itself, hidden until the extraction. Three compass distances are the bench samples, and completing any one satisfies the goal.",
        steps:[
          "Switch compass distances from the dock sample popover: 1.0, 1.5 and 2.0 cm, with every distance keeping its own preserved rows exactly as you left them, and completing any one distance is enough.",
          "Switch the supply on with its rocker and drag the rheostat wiper by hand between its eight detents from 0.4 to 3.2 A, or choose the current from the side menu.",
          "Read the current on the ammeter and the needle deflection on the compass protractor to the nearest degree, then record the row with the two standing instrument readings.",
          "Flip the reversing bridge by tapping it and record at least one reversed row, for reversing the current cancels any zero error in the needle's alignment.",
          "Repeat at different currents to at least six counted currents spanning 2.0 A; repeating the same current and direction is excluded with its cause named.",
          "Open the graph and extraction panel: tan θ against I with a line through the origin whose slope gives Bh in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: tan θ against I with a line through the origin whose slope gives Bh in substitution steps, then press the finish button.",
        watch:"Common mistakes: recording with the supply off, repeating the same current and direction, and crowding the currents into a narrow span; each is refused or excluded with a named cause. The angle itself is not proportional to the current; its tangent is."
      }
    }
  },
  14:{
    n:14,kind:"bench",
    formula:"B = \\mu_0\\,\\mu_{r,eff}\\,\\frac{N}{L}\\,I",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس النفاذية النسبية الفعالة لثلاثة قلوب مغناطيسية من مجال ملف لولبي عند وجه قطبه بمجس هول، دون حد التشبع المعلن.",
        idea:"داخل ملف لولبي طويل B ≈ μ₀nI، والقلب المغناطيسي يضخّم المجال بنفاذيته الفعالة: B = μ₀·μr,eff·(N/L)·I عند طول ملف معلن L = 0.20 m. رسم B ضد الأمبير-لفات NI خط من الأصل ميله يحمل μr,eff، وفوق حد التشبع المعلن NI = 520 ينكسر التناسب فتُستبعد صفوفه بالاسم. ثلاثة قلوب عينات للمنصة، وإتمام أي قلب واحد يحقق الهدف.",
        steps:[
          "بدّل القلوب من قائمة العينات في الدوك: حديدي وصلب وفيرايت، وصفوف كل قلب محفوظة كما تركتها، وإكمال أي قلب واحد يكفي.",
          "شغّل المصدر بمفتاحه، واختر لفات الملف بلمس مساميرها من 200 إلى 600، واضبط التيار بمقبضه من 0.2 إلى 1.2 A أو من القائمة الجانبية.",
          "اقرأ التيار على الأميتر والمجال عند وجه القطب على مجس هول بالملي تسلا، ثم سجّل الصف بقراءتي الأداتين الواقفتين.",
          "ابقَ عند حد التشبع المعلن NI = 520 أو أقل، فصفوف ما فوقه مستبعدة وسببها مسمّى لأن القلب لم يعد يجيب خطيًا.",
          "كرر عند تركيبات مختلفة حتى ست قيم NI محسوبة على الأقل بمدى 300 وبينها قيمة عند 420 أو أكثر، وتكرار القيمة نفسها مستبعد وسببه مسمّى.",
          "افتح لوحة الرسم والاستخراج: B مقابل NI وخط من الأصل ميله يعطي النفاذية الفعالة للقلب بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: B مقابل NI وخط من الأصل ميله يعطي النفاذية الفعالة للقلب بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: التسجيل والمصدر مطفأ، وتجاوز حد التشبع المعلن، وتكرار قيمة NI نفسها، وكلها مرفوضة أو مستبعدة بسبب مسمّى. النفاذية هنا فعالة لقلب مفتوح، لا قيمة المادة في كتلة مغلقة."
      },
      en:{
        aim:"To measure the effective relative permeability of three magnetic cores from the field of a solenoid at its pole face with a Hall probe, below the stated saturation limit.",
        idea:"Inside a long solenoid B ≈ μ₀nI, and a magnetic core amplifies the field by its effective permeability: B = μ₀·μr,eff·(N/L)·I at the stated coil length L = 0.20 m. Plotting B against the ampere-turns NI gives a line through the origin whose slope carries μr,eff, and beyond the stated saturation limit NI = 520 the proportionality breaks, so those rows are excluded by name. Three cores are the bench samples, and completing any one satisfies the goal.",
        steps:[
          "Switch cores from the dock sample popover: iron, steel and ferrite, with every core keeping its own preserved rows exactly as you left them, and completing any one core is enough.",
          "Switch the supply on with its rocker, choose the coil turns by tapping their posts from 200 to 600, and set the current with its knob from 0.2 to 1.2 A or from the side menu.",
          "Read the current on the ammeter and the field at the pole face on the Hall probe in millitesla, then record the row with the two standing instrument readings.",
          "Stay at or below the stated saturation limit NI = 520, for rows beyond it are excluded with their cause named because the core no longer answers linearly.",
          "Repeat at different combinations to at least six counted NI values spanning 300 with a value at 420 or more among them; repeating the same value is excluded with its cause named.",
          "Open the graph and extraction panel: B against NI with a line through the origin whose slope gives the effective permeability of the core in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: B against NI with a line through the origin whose slope gives the effective permeability of the core in substitution steps, then press the finish button.",
        watch:"Common mistakes: recording with the supply off, crossing the stated saturation limit, and repeating the same NI value; each is refused or excluded with a named cause. The permeability here is effective for an open core, not the bulk material value."
      }
    }
  },
  15:{
    n:15,kind:"bench",
    formula:"\\varepsilon_{peak} = K\\,N\\,v",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس ثابت فيض ثلاثة مغناطيسات مع ملف حث من قمة القوة الدافعة عند تمريرها بسرعات ولفات مختلفة وقطبين.",
        idea:"قانون فاراداي ε = −N·dΦ/dt: تمرير المغناطيس عبر الملف بسرعة v يجعل معدل تغيّر الفيض متناسبًا مع السرعة، فالقمة εpeak = K·N·v حيث K ثابت فيض زوج المغناطيس والملف. رسم |ε| ضد Nv خط من الأصل ميله K، وقلب القطب يعكس الإشارة بقانون لنز، والمغناطيس الساكن يعطي صفرًا مهما قوي. ثلاثة مغناطيسات عينات للمنصة، وإتمام أي واحد يحقق الهدف.",
        steps:[
          "بدّل المغناطيسات من قائمة العينات في الدوك: أ وب وج، وصفوف كل مغناطيس محفوظة كما تركتها، وإكمال أي مغناطيس واحد يكفي.",
          "وصّل قابس الملف بلمسه، واختر اللفات بلمس مساميرها من 100 إلى 500، واضبط سرعة التمرير بمقبضها من 0.2 إلى 1.0 m/s أو من القائمة الجانبية.",
          "اضغط وسادة التمرير لإطلاق العربة عبر الملف، وراقب قفزة إبرة الجلفانومتر وعلامة القمة الصفراء الواقفة عند القمة.",
          "سجّل القمة بإشارتها قبل تغيير أي إعداد، فتغيير الإعدادات يزيل القمة الواقفة لأنها كانت لتمرير آخر.",
          "اقلب قطب المغناطيس بلمسه وسجّل صفًا مقلوبًا واحدًا على الأقل تنعكس إشارته، وكرر حتى ست قيم Nv محسوبة بمدى 180 وبينها قيمة عند 350 أو أكثر.",
          "افتح لوحة الرسم والاستخراج: |ε| مقابل Nv وخط من الأصل ميله هو ثابت الفيض K بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: |ε| مقابل Nv وخط من الأصل ميله هو ثابت الفيض K بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: التمرير والقابس خارج، والتسجيل بلا تمرير فعلي أو بعد تغيير الإعدادات، وتكرار قيمة Nv والقطب نفسهما، وكلها مرفوضة أو مستبعدة بسبب مسمّى. القمة تتبع معدل تغيّر الفيض لا قيمته."
      },
      en:{
        aim:"To measure the flux constant of three magnets with an induction coil from the peak EMF when they are passed at different speeds and turns and both poles.",
        idea:"Faraday's law ε = −N·dΦ/dt: passing the magnet through the coil at speed v makes the rate of change of flux proportional to the speed, so the peak is εpeak = K·N·v with K the flux constant of the magnet-coil pair. Plotting |ε| against Nv gives a line through the origin of slope K, flipping the pole reverses the sign by Lenz's law, and a stationary magnet gives zero however strong it is. Three magnets are the bench samples, and completing any one satisfies the goal.",
        steps:[
          "Switch magnets from the dock sample popover: A, B and C, with every magnet keeping its own preserved rows exactly as you left them, and completing any one magnet is enough.",
          "Connect the coil plug by tapping it, choose the turns by tapping their posts from 100 to 500, and set the pass speed with its knob from 0.2 to 1.0 m/s or from the side menu.",
          "Press the launch pad to send the carriage through the coil, and watch the galvanometer needle jump and the yellow peak marker stand at the peak.",
          "Record the peak with its sign before changing any setting, for changing the settings clears the standing peak because it belonged to another pass.",
          "Flip the magnet pole by tapping it and record at least one flipped row whose sign reverses, and repeat to six counted Nv values spanning 180 with a value at 350 or more among them.",
          "Open the graph and extraction panel: |ε| against Nv with a line through the origin whose slope is the flux constant K in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: |ε| against Nv with a line through the origin whose slope is the flux constant K in substitution steps, then press the finish button.",
        watch:"Common mistakes: passing with the plug out, recording without an actual pass or after changing the settings, and repeating the same Nv value and pole; each is refused or excluded with a named cause. The peak follows the rate of change of flux, not its value."
      }
    }
  },
  20:{
    n:20,kind:"bench",
    formula:"n = k_m\\,(V - V_0)",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس ثابت ثلاثة محركات تيار مستمر وعتبة احتكاك كل منها من سرعته عند جهود متباعدة واتجاهين.",
        idea:"عزم المحرك من قوة المجال على ملفه، والمبدّل يقلب التيار كل نصف دورة ليبقى العزم في جهة الدوران. فوق عتبة احتكاك V0 تتناسب السرعة مع الجهد الفائض n = km(V − V0)، فرسم n ضد V خط ميله km وقاطعه على محور الجهد V0، وعكس التيار وحده يعكس الدوران وتبقى السرعة. ثلاثة محركات عينات للمنصة، وإتمام أي واحد يحقق الهدف.",
        steps:[
          "بدّل المحركات من قائمة العينات في الدوك: أ وب وج، وصفوف كل محرك محفوظة كما تركتها، وإكمال أي محرك واحد يكفي.",
          "شغّل المصدر بمفتاحه واضبط جهده بمقبضه من 2 إلى 12 V أو من القائمة الجانبية، حتى يدور المحرك فوق عتبة احتكاكه.",
          "اقرأ الجهد على الفولتميتر والسرعة على مقياس السرعة، ثم سجّل الصف بقراءتي الأداتين الواقفتين.",
          "اقلب جسر الاتجاه بلمسه وسجّل صفًا عكسيًا واحدًا على الأقل ينعكس دورانه وتبقى سرعته عند الجهد نفسه.",
          "كرر عند جهود مختلفة حتى ستة جهود محسوبة على الأقل بمدى 6 V وبينها جهد عند 10 V أو أكثر، وتكرار الجهد والاتجاه نفسهما مستبعد وسببه مسمّى.",
          "افتح لوحة الرسم والاستخراج: n مقابل V وخط ميله ثابت المحرك وقاطعه عتبة الاحتكاك بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: n مقابل V وخط ميله ثابت المحرك وقاطعه عتبة الاحتكاك بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: التسجيل والمصدر مطفأ أو المحرك متعثّر دون العتبة، وتكرار الجهد والاتجاه نفسهما، وحصر الجهود في مدى ضيق، وكلها مرفوضة أو مستبعدة بسبب مسمّى. الخط لا يمر بالأصل، قاطعه هو العتبة."
      },
      en:{
        aim:"To measure the constant of three DC motors and the friction threshold of each from its speed at well-spread voltages in both directions.",
        idea:"The motor torque comes from the field force on its coil, and the commutator flips the current every half turn to keep the torque in the direction of rotation. Above a friction threshold V0 the speed is proportional to the excess voltage, n = km(V − V0), so plotting n against V gives a line of slope km whose voltage intercept is V0, and reversing the current alone reverses the rotation while the speed stays. Three motors are the bench samples, and completing any one satisfies the goal.",
        steps:[
          "Switch motors from the dock sample popover: A, B and C, with every motor keeping its own preserved rows exactly as you left them, and completing any one motor is enough.",
          "Switch the supply on with its rocker and set its voltage with its knob from 2 to 12 V or from the side menu, until the motor turns above its friction threshold.",
          "Read the voltage on the voltmeter and the speed on the tachometer, then record the row with the two standing instrument readings.",
          "Flip the direction bridge by tapping it and record at least one reversed row whose rotation reverses while its speed stays at the same voltage.",
          "Repeat at different voltages to at least six counted voltages spanning 6 V with a voltage at 10 V or more among them; repeating the same voltage and direction is excluded with its cause named.",
          "Open the graph and extraction panel: n against V with a line whose slope is the motor constant and whose intercept is the friction threshold in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: n against V with a line whose slope is the motor constant and whose intercept is the friction threshold in substitution steps, then press the finish button.",
        watch:"Common mistakes: recording with the supply off or the motor stalled below the threshold, repeating the same voltage and direction, and crowding the voltages into a narrow span; each is refused or excluded with a named cause. The line does not pass through the origin; its intercept is the threshold."
      }
    }
  },
  28:{
    n:28,kind:"bench",
    formula:"\\frac{V_s}{V_p} = \\frac{N_s}{N_p}",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس نسبة لفات ثلاثة أزواج محول من جهدي الابتدائي والثانوي عند جهود متباعدة على دائرة مفتوحة، مع تجربة المستمر والحمل.",
        idea:"الفيض المتغير نفسه في القلب يقطع كل لفة في الملفين، فالجهد لكل لفة واحد وVs/Vp = Ns/Np. رسم Vs ضد Vp خط من الأصل ميله النسبة نفسها. على المستمر الفيض ثابت فلا حث، وتحت الحمل يهبط الثانوي دون النسبة، فتُقاس النسبة على دائرة مفتوحة. ثلاثة أزواج لفات عينات للمنصة، وإتمام أي واحد يحقق الهدف.",
        steps:[
          "بدّل أزواج اللفات من قائمة العينات في الدوك: خفض 300/150 وعزل 300/300 ورفع 300/600، وصفوف كل زوج محفوظة كما تركتها، وإكمال أي زوج واحد يكفي.",
          "شغّل المصدر المتردد بمفتاحه واضبط جهد الابتدائي بمقبضه من 2 إلى 12 V أو من القائمة الجانبية، والحمل مفصول.",
          "اقرأ جهد الابتدائي وجهد الثانوي على الفولتميترين الرقميين، ثم سجّل الصف بقراءتي الأداتين الواقفتين.",
          "جرّب المستمر بجسر الاختيار ومصباح الحمل بلمسه لترى انهيار الثانوي وهبوطه، فصفوف الحمل مستبعدة والتسجيل على المستمر مرفوض وسببهما مسمّى.",
          "كرر عند جهود مختلفة حتى ستة جهود ابتدائي محسوبة على الأقل بمدى 7 V وبينها جهد عند 11 V أو أكثر، وتكرار الجهد نفسه مستبعد وسببه مسمّى.",
          "افتح لوحة الرسم والاستخراج: Vs مقابل Vp وخط من الأصل ميله نسبة اللفات بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: Vs مقابل Vp وخط من الأصل ميله نسبة اللفات بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: التسجيل والمصدر مطفأ أو على المستمر، وتسجيل صفوف والحمل موصول، وتكرار الجهد نفسه، وكلها مرفوضة أو مستبعدة بسبب مسمّى. رفع الجهد يكون على حساب التيار المتاح."
      },
      en:{
        aim:"To measure the turns ratio of three transformer tap pairs from the primary and secondary voltages at well-spread voltages on open circuit, trying DC and the load.",
        idea:"The same changing flux in the core cuts every turn of both coils, so the voltage per turn is one and Vs/Vp = Ns/Np. Plotting Vs against Vp gives a line through the origin whose slope is the ratio itself. On DC the flux is steady so there is no induction, and under load the secondary sags below the ratio, so the ratio is measured on open circuit. Three tap pairs are the bench samples, and completing any one satisfies the goal.",
        steps:[
          "Switch tap pairs from the dock sample popover: step-down 300/150, isolating 300/300 and step-up 300/600, with every pair keeping its own preserved rows exactly as you left them, and completing any one pair is enough.",
          "Switch the AC source on with its rocker and set the primary voltage with its knob from 2 to 12 V or from the side menu, with the load disconnected.",
          "Read the primary and secondary voltages on the two digital voltmeters, then record the row with the two standing instrument readings.",
          "Try DC at the selector bridge and the load lamp by tapping it to see the secondary collapse and sag, for load rows are excluded and recording on DC is refused, both with their causes named.",
          "Repeat at different voltages to at least six counted primary voltages spanning 7 V with a voltage at 11 V or more among them; repeating the same voltage is excluded with its cause named.",
          "Open the graph and extraction panel: Vs against Vp with a line through the origin whose slope is the turns ratio in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: Vs against Vp with a line through the origin whose slope is the turns ratio in substitution steps, then press the finish button.",
        watch:"Common mistakes: recording with the source off or on DC, recording rows with the load connected, and repeating the same voltage; each is refused or excluded with a named cause. Raising the voltage is paid for in the available current."
      }
    }
  }
});
/* LAB_BENCH_BUILDERS[13] is registered by labs/exp13.v1.js on load (Magnetism Batch 1). */
/* LAB_BENCH_BUILDERS[14] is registered by labs/exp14.v1.js on load (Magnetism Batch 1). */
/* LAB_BENCH_BUILDERS[15] is registered by labs/exp15.v1.js on load (Magnetism Batch 1). */
/* LAB_BENCH_BUILDERS[20] is registered by labs/exp20.v1.js on load (Magnetism Batch 1). */
/* LAB_BENCH_BUILDERS[28] is registered by labs/exp28.v1.js on load (Magnetism Batch 1). */

/* ============================================================
   MAGNETISM BATCH 2 (2026-12-11): Experiments 49, 80, 81 and
   82 converted to the optics standard, completing the
   magnetism specialty. The benches live in labs/exp49.v1.js,
   exp80, exp81 and exp82 (assets/labs copies served as
   fallback), drawn with ORB_MAG_KIT extended with a dip
   circle, a suspended magnet, a hand stopwatch, a search
   coil, a long solenoid, a circular coil and an axis ruler,
   in the immersive workspace room. Aim audit: Exp 49 dip
   azimuths (six, meridian and far) plus oscillation counts
   (six, span 12, high 18) on three magnets, delta from the
   cot slope and Bh from the period slope, total field from
   both; Exp 80 six distinct currents over 2.0 A with a high
   row and both movements on three solenoids, tilted and slow
   rows excluded by name, mu0 n from the B slope; Exp 81
   eight positions spanning 55 cm with centre, both end faces
   and an outside row on three solenoids, tilted and
   unsettled rows excluded by name, mu0 n from the B/I slope
   and the end ratio from the rows; Exp 82 nine positions
   spanning 20 cm with centre, both sides and a far row on
   three coils, tilted and shifted rows excluded by name,
   radius from the linearised slope. True constants stay
   honest: mu0 = 4 pi x 10^-7, session Earth fields 40/42/44
   microtesla at dip 41 to 45 degrees (the Egyptian range,
   verified), magnet moments 0.60/0.90/1.35 A m^2 with
   inertia 7.5 x 10^-6 kg m^2, search coil 200 turns of
   2.5 cm2 in 120 ohm with calibration 8 x 10^-8 C/div,
   solenoid length 50 cm radius 4 cm with end ratio 0.505,
   coil radii 4/5/6 cm stated.
   ============================================================ */
Object.assign(LAB_DEFS,{
  49:{
    n:49,kind:"bench",
    formula:"\\cot\\delta' = \\cot\\delta\\,\\cos\\varphi, \\qquad B_h = \\frac{4\\pi^2 I}{m\\,T^2}, \\qquad B = \\frac{B_h}{\\cos\\delta}",
    model:{},
    init(session){
      session.bench={Bacc:[40,42,44][ri(0,2)],dip:[41,42,43,44,45][ri(0,4)]};
      session.rows=[];
    },
    instructions:{
      ar:{
        aim:"قياس مجال الأرض المغناطيسي كاملًا بميلان: زاوية ميله من ميل ظاهري عند سمتات متباعدة، ومركبته الأفقية من زمن ذبذبة مغناطيس معلّق عند أعداد متباعدة.",
        idea:"مجال الأرض ليس أفقيًا: إبرة حرة في مستوٍ رأسي تميل بزاوية الميل δ، صفرًا عند خط الاستواء المغناطيسي و90° عند القطبين، وفي مصر نحو 43°. إذا أدرت دائرة الميل بسمت φ عن خط الزوال صار الميل الظاهري δ′ يحقق tan δ′ = tan δ / cos φ، فرسم cot δ′ ضد cos φ خط من الأصل ميله cot δ. والمغناطيس المعلّق يتذبذب أفقيًا بزمن دوري T = 2π√(I/(m·Bh))، فرسم زمن التوقيت ضد عدد الذبذبات خط ميله T نفسه، ومنه Bh، ومن القياسين معًا المجال الكلي B = Bh/cos δ، وهو مخفي حتى الاستخراج. ثلاثة مغناطيسات عينات للمنصة، وإتمام الميل مع أي مغناطيس واحد يحقق الهدف.",
        works:"مجال الأرض ليس أفقيًا: إبرة حرة في مستوٍ رأسي تميل بزاوية الميل δ، صفرًا عند خط الاستواء المغناطيسي و90° عند القطبين، وفي مصر نحو 43°. إذا أدرت دائرة الميل بسمت φ عن خط الزوال صار الميل الظاهري δ′ يحقق tan δ′ = tan δ / cos φ، فرسم cot δ′ ضد cos φ خط من الأصل ميله cot δ. والمغناطيس المعلّق يتذبذب أفقيًا بزمن دوري T = 2π√(I/(m·Bh))، فرسم زمن التوقيت ضد عدد الذبذبات خط ميله T نفسه، ومنه Bh، ومن القياسين معًا المجال الكلي B = Bh/cos δ، وهو مخفي حتى الاستخراج.",
        moves:"كل شيء بيدك: أدر قاعدة دائرة الميل بسحبها بين سمتاتها، وبدّل مرحلة الميل والتوقيت بجسر المرحلة، واختر عدد الذبذبات المستهدف بمقبضه، والمس ساعة الإيقاف لبدئها وإيقافها لحظة عبور المغناطيس خط الزوال. القائمة الجانبية تحمل الاختيارات نفسها، وتبديل المغناطيس من قائمة العينات في الدوك وحدها.",
        steps:[
          "بدّل المغناطيسات من قائمة العينات في الدوك: أ وب وج، وأزمنة كل مغناطيس محفوظة كما تركتها وصفوف الميل مشتركة، وإكمال الميل مع أي مغناطيس واحد يكفي.",
          "مرحلة الميل: أدر قاعدة دائرة الميل بيدك بين سمتاتها من ‎-60°‎ إلى ‎60°‎ أو اختر السمت من القائمة الجانبية، واقرأ الميل الظاهري على التدريج المطبوع لأقرب نصف درجة ثم سجّل الصف.",
          "كرر عند ستة سمتات مختلفة على الأقل بينها خط الزوال صفر وسمت عند 45° أو أكثر، وتكرار السمت نفسه مستبعد وسببه مسمّى.",
          "مرحلة التوقيت: اختر عدد الذبذبات المستهدف، والمس ساعة الإيقاف لحظة عبور المغناطيس خط الزوال وعدّ ذبذبة كاملة كل عودة إلى العبور نفسه، وأوقفها عند إتمام العدد ثم سجّل الزمن.",
          "كرر عند ستة أعداد مختلفة على الأقل بمدى 12 وبينها عدد عند 18 أو أكثر، فالزمن الذي لا يناسب عدده مستبعد كعدّ ناقص أو زائد وسببه مسمّى.",
          "افتح لوحة الرسم والاستخراج: cot δ′ ضد cos φ وخط من الأصل ميله يعطي δ، والزمن ضد العدد وخط ميله T يعطي Bh ثم B، بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: cot δ′ ضد cos φ وخط من الأصل ميله يعطي δ، والزمن ضد العدد وخط ميله T يعطي Bh ثم B، بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: قراءة الميل عند سمت واحد والظن أنه الميل الحقيقي وهو ظاهري ما لم تكن على خط الزوال، وتوقيت ذبذبة واحدة بدل أعداد متباعدة فخطأ رد فعلك يقع كله على زمن واحد، والعدّ الناقص أو الزائد ذبذبة، وكلها مستبعدة أو مرفوضة بسبب مسمّى. الخلط بين الميل الرأسي والانحراف الأفقي خطأ آخر: هنا تقيس الميل."
      },
      en:{
        aim:"To measure the Earth's magnetic field in full with two slopes: its dip angle from the apparent dip at well-spread azimuths, and its horizontal component from the oscillation period of a suspended magnet at well-spread counts.",
        idea:"The Earth's field is not horizontal: a needle free in a vertical plane tilts by the dip angle δ, zero at the magnetic equator and 90° at the poles, and about 43° in Egypt. Turning the dip circle through an azimuth φ from the meridian makes the apparent dip δ′ obey tan δ′ = tan δ / cos φ, so plotting cot δ′ against cos φ gives a line through the origin of slope cot δ. The suspended magnet oscillates horizontally with period T = 2π√(I/(m·Bh)), so plotting the timing time against the oscillation count gives a line whose slope is T itself, and from it Bh, and from the two measurements together the total field B = Bh/cos δ, hidden until the extraction. Three magnets are the bench samples, and completing the dip with any one magnet satisfies the goal.",
        works:"The Earth's field is not horizontal: a needle free in a vertical plane tilts by the dip angle δ, zero at the magnetic equator and 90° at the poles, and about 43° in Egypt. Turning the dip circle through an azimuth φ from the meridian makes the apparent dip δ′ obey tan δ′ = tan δ / cos φ, so plotting cot δ′ against cos φ gives a line through the origin of slope cot δ. The suspended magnet oscillates horizontally with period T = 2π√(I/(m·Bh)), so plotting the timing time against the oscillation count gives a line whose slope is T itself, and from it Bh, and from the two measurements together the total field B = Bh/cos δ, hidden until the extraction.",
        moves:"Everything is by hand: rotate the dip-circle base by dragging it between its azimuths, switch the dip and timing stages at the stage bridge, choose the target oscillation count with its knob, and tap the stopwatch to start and stop it at the instant the magnet crosses the meridian. The side menu carries the same choices, and switching the magnet is from the dock sample popover alone.",
        steps:[
          "Switch magnets from the dock sample popover: A, B and C, with every magnet keeping its own preserved timings exactly as you left them and the dip rows shared, and completing the dip with any one magnet is enough.",
          "The dip stage: rotate the dip-circle base by hand between its azimuths from -60° to 60° or choose the azimuth from the side menu, read the apparent dip on the printed scale to the nearest half degree, then record the row.",
          "Repeat at at least six different azimuths including the meridian at zero and an azimuth at 45° or more; repeating the same azimuth is excluded with its cause named.",
          "The timing stage: choose a target oscillation count, tap the stopwatch at the instant the magnet crosses the meridian and count one full oscillation at each return to the same crossing, stop it at the completion of the count, then record the time.",
          "Repeat at at least six different counts spanning 12 with a count at 18 or more among them; a time that does not match its count is excluded as a miscount with its cause named.",
          "Open the graph and extraction panel: cot δ′ against cos φ with a line through the origin whose slope gives δ, and time against count with a line whose slope T gives Bh and then B, in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: cot δ′ against cos φ with a line through the origin whose slope gives δ, and time against count with a line whose slope T gives Bh and then B, in substitution steps, then press the finish button.",
        watch:"Common mistakes: reading the dip at one azimuth and taking it for the true dip when it is only apparent unless you stand on the meridian, timing one oscillation instead of well-spread counts so your reaction error falls entirely on one time, and counting one oscillation short or over; each is excluded or refused with a named cause. Confusing the vertical dip with the horizontal declination is another: here you measure the dip."
      }
    }
  },
  80:{
    n:80,kind:"bench",
    formula:"Q = \\frac{\\Delta\\lambda}{R} = k\\,\\theta, \\qquad \\Delta\\lambda = 2NAB\\ \\text{(flip)},\\ NAB\\ \\text{(withdrawal)}, \\qquad B = \\mu_0 n I",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس كثافة الفيض داخل ثلاثة ملفات لولبية طويلة بملف بحث معلوم اللفات والمساحة موصّل بجلفانومتر باليستي، بالقلب والسحب عند تيارات متباعدة.",
        idea:"ملف البحث داخل المجال يرتبط به فيض NAB. قلبه 180° يعكس الفيض فيتغير الارتباط بمقدار 2NAB، وسحبه خارجًا يلغيه فيتغير بمقدار NAB، والشحنة العابرة هي التغير على المقاومة الكلية، وقفزة الجلفانومتر تقرأ الشحنة بمعايرته المعلنة. من كل قفزة تحسب B، ورسم B ضد تيار الملف اللولبي خط من الأصل ميله μ₀n. الملف المائل يرتبط به فيض مضروب في جيب تمام ميله، والحركة البطيئة تسرّب الشحنة أثناءها، فصفوفهما مستبعدة بالاسم. ثلاثة ملفات لولبية عينات للمنصة، وإتمام أي واحد يحقق الهدف.",
        works:"ملف البحث داخل المجال يرتبط به فيض NAB. قلبه 180° يعكس الفيض فيتغير الارتباط بمقدار 2NAB، وسحبه خارجًا يلغيه فيتغير بمقدار NAB، والشحنة العابرة هي التغير على المقاومة الكلية، وقفزة الجلفانومتر تقرأ الشحنة بمعايرته المعلنة. من كل قفزة تحسب B، ورسم B ضد تيار الملف اللولبي خط من الأصل ميله μ₀n. الملف المائل يرتبط به فيض مضروب في جيب تمام ميله، والحركة البطيئة تسرّب الشحنة أثناءها، فصفوفهما مستبعدة بالاسم.",
        moves:"كل شيء بيدك: شغّل المصدر بمفتاحه، واضبط التيار بمقبضه، واختر القلب أو السحب بجسر الحركة، وأمل ملف البحث بمقبض ميله، واسحب ملف البحث نفسه في حركة واحدة سريعة حاسمة حتى نهاية القلب أو السحب. القائمة الجانبية تحمل الاختيارات نفسها، وتبديل الملف اللولبي من قائمة العينات في الدوك وحدها.",
        steps:[
          "بدّل الملفات اللولبية من قائمة العينات في الدوك: أ وب وج بكثافات لفات معلنة، وصفوف كل ملف محفوظة كما تركتها، وإكمال أي ملف واحد يكفي.",
          "شغّل المصدر بمفتاحه واضبط التيار بمقبضه من 0.5 إلى 3 A أو من القائمة الجانبية، واختر حركة القلب أو السحب بجسر الحركة، وتأكد أن ميل ملف البحث صفر.",
          "اسحب ملف البحث نفسه بيدك في حركة واحدة سريعة حاسمة حتى نهاية القلب أو السحب، وراقب قفزة الجلفانومتر الباليستي وعلامة القمة الواقفة عندها.",
          "اقرأ التيار على الأميتر والقفزة على تدريج الجلفانومتر لأقرب نصف تدريج، ثم سجّل الصف قبل تغيير أي إعداد، فتغيير الإعدادات يزيل القفزة الواقفة.",
          "كرر عند ستة تيارات مختلفة على الأقل بمدى 2.0 A وبينها تيار عند 2.5 A أو أكثر وقلب وسحب محسوبان، فالصف المائل أو البطيء أو المكرر مستبعد وسببه مسمّى.",
          "افتح لوحة الرسم والاستخراج: B ضد I وخط من الأصل ميله μ₀n بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: B ضد I وخط من الأصل ميله μ₀n بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: سحب الملف ببطء أو على دفعات فتتسرب الشحنة أثناء الحركة وتقصر القفزة، وإمالة ملف البحث عن محور المجال فيقل الفيض بجيب التمام، والتسجيل قبل تنفيذ الحركة أو والمصدر مطفأ، وكلها مرفوضة أو مستبعدة بسبب مسمّى. القلب ضعف السحب لأنه يعكس الفيض لا يلغيه فقط."
      },
      en:{
        aim:"To measure the flux density inside three long solenoids with a search coil of known turns and area wired to a ballistic galvanometer, by flipping and withdrawing at well-spread currents.",
        idea:"The search coil inside the field is linked by a flux NAB. Flipping it through 180° reverses the flux, so the linkage changes by 2NAB, and withdrawing it removes the flux, changing the linkage by NAB; the charge that passes is the change over the total resistance, and the galvanometer throw reads the charge through its stated calibration. From every throw you compute B, and plotting B against the solenoid current gives a line through the origin of slope mu0 n. A tilted coil links flux multiplied by the cosine of its tilt, and a slow movement leaks the charge during the motion, so their rows are excluded by name. Three solenoids are the bench samples, and completing any one satisfies the goal.",
        works:"The search coil inside the field is linked by a flux NAB. Flipping it through 180° reverses the flux, so the linkage changes by 2NAB, and withdrawing it removes the flux, changing the linkage by NAB; the charge that passes is the change over the total resistance, and the galvanometer throw reads the charge through its stated calibration. From every throw you compute B, and plotting B against the solenoid current gives a line through the origin of slope mu0 n. A tilted coil links flux multiplied by the cosine of its tilt, and a slow movement leaks the charge during the motion, so their rows are excluded by name.",
        moves:"Everything is by hand: switch the supply on with its rocker, set the current with its knob, choose flip or withdrawal at the movement bridge, tilt the search coil with its tilt knob, and drag the search coil itself in one quick decisive movement to the end of the flip or withdrawal. The side menu carries the same choices, and switching the solenoid is from the dock sample popover alone.",
        steps:[
          "Switch solenoids from the dock sample popover: A, B and C with stated turns densities, with every solenoid keeping its own preserved rows exactly as you left them, and completing any one solenoid is enough.",
          "Switch the supply on with its rocker and set the current with its knob from 0.5 to 3 A or from the side menu, choose the flip or withdrawal movement at the movement bridge, and make sure the search-coil tilt is zero.",
          "Drag the search coil itself by hand in one quick decisive movement to the end of the flip or the withdrawal, and watch the ballistic galvanometer throw and the peak marker standing at it.",
          "Read the current on the ammeter and the throw on the galvanometer scale to the nearest half division, then record the row before changing any setting, for changing the settings clears the standing throw.",
          "Repeat at at least six different currents spanning 2.0 A with a current at 2.5 A or more among them and a counted flip and withdrawal; a tilted, slow or repeated row is excluded with its cause named.",
          "Open the graph and extraction panel: B against I with a line through the origin whose slope is mu0 n in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: B against I with a line through the origin whose slope is mu0 n in substitution steps, then press the finish button.",
        watch:"Common mistakes: withdrawing the coil slowly or in hesitant stages so the charge leaks during the movement and the throw falls short, tilting the search coil off the field axis so the flux falls by the cosine, and recording before performing the movement or with the supply off; each is refused or excluded with a named cause. Flipping is twice withdrawing because it reverses the flux rather than merely removing it."
      }
    }
  },
  81:{
    n:81,kind:"bench",
    formula:"B(x) = \\mu_0 n I\\,f(x), \\qquad f(x) = \\frac{1}{2}\\left[\\frac{h-x}{\\sqrt{R^2+(h-x)^2}} + \\frac{h+x}{\\sqrt{R^2+(h+x)^2}}\\right]",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"رسم خريطة مجال ثلاثة ملفات لولبية على محورها بمجس هول من خارج الطرف إلى خارجه، واستخراج μ₀n من ميل الخط ونسبة وجه الطرف إلى المركز من صفوفك.",
        idea:"مجال الملف اللولبي المحدود على محوره B(x) = μ₀nI·f(x) حيث f(x) العامل المحوري بطول معلن 50 cm ونصف قطر 4 cm: شبه ثابت عند المركز، ونحو النصف عند وجهي الطرفين x = ±25 cm، وهابط خارج الملف. رسم B/I ضد f(x) خط من الأصل ميله μ₀n، ونسبة وجه الطرف إلى المركز من صفوفك تقارن بالنظرية 0.505. المجس المائل يقيس مركبة المجال على اتجاهه فقط، والقياس قبل استقرار التيار يقرأ تيارًا ما زال يصعد، فصفوفهما مستبعدة بالاسم. ثلاثة ملفات لولبية عينات للمنصة، وإتمام أي واحد يحقق الهدف.",
        works:"مجال الملف اللولبي المحدود على محوره B(x) = μ₀nI·f(x) حيث f(x) العامل المحوري بطول معلن 50 cm ونصف قطر 4 cm: شبه ثابت عند المركز، ونحو النصف عند وجهي الطرفين x = ±25 cm، وهابط خارج الملف. رسم B/I ضد f(x) خط من الأصل ميله μ₀n، ونسبة وجه الطرف إلى المركز من صفوفك تقارن بالنظرية 0.505. المجس المائل يقيس مركبة المجال على اتجاهه فقط، والقياس قبل استقرار التيار يقرأ تيارًا ما زال يصعد، فصفوفهما مستبعدة بالاسم.",
        moves:"كل شيء بيدك: شغّل المصدر بمفتاحه، واضبط التيار بمقبضه وانتظر انطفاء مصباح الاستقرار، وأمل مجس هول بمقبض ميله، واسحب عربة المجس على مسطرة المحور داخل الملف وخارجه. القائمة الجانبية تحمل الاختيارات نفسها، وتبديل الملف اللولبي من قائمة العينات في الدوك وحدها.",
        steps:[
          "بدّل الملفات اللولبية من قائمة العينات في الدوك: أ وب وج بكثافات لفات معلنة، وصفوف كل ملف محفوظة كما تركتها، وإكمال أي ملف واحد يكفي.",
          "شغّل المصدر بمفتاحه واضبط التيار بمقبضه من 1 إلى 3 A أو من القائمة الجانبية، وانتظر انطفاء مصباح الاستقرار بعد كل تغيير، وتأكد أن ميل مجس هول صفر.",
          "اسحب عربة مجس هول بيدك على مسطرة المحور داخل الملف وخارجه، واقرأ الموضع x من المركز والمجال على مقياس المجس، ثم سجّل الصف بقراءتي الأداتين الواقفتين.",
          "كرر عند ثمانية مواضع مختلفة على الأقل بمدى 55 cm، بينها المركز ووجهَا الطرفين عند ±25 cm وموضع خارج الملف، فالصف المائل أو غير المستقر أو المكرر مستبعد وسببه مسمّى.",
          "افتح لوحة الرسم والاستخراج: B/I ضد f(x) وخط من الأصل ميله μ₀n ونسبة وجه الطرف إلى المركز من صفوفك، بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: B/I ضد f(x) وخط من الأصل ميله μ₀n ونسبة وجه الطرف إلى المركز من صفوفك، بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: الظن أن مجال الملف اللولبي μ₀nI في كل موضع وهو قيمة المركز تقريبًا فقط، وإمالة المجس عن المحور، والقياس قبل استقرار التيار بعد تغييره، وحصر المواضع داخل الملف دون وجهي الطرفين وخارجه، وكلها مرفوضة أو مستبعدة بسبب مسمّى."
      },
      en:{
        aim:"To map the field of three solenoids along their axis with a Hall probe from outside one end to outside the other, extracting mu0 n from the slope and the end-face to centre ratio from your rows.",
        idea:"The field of a finite solenoid on its axis is B(x) = mu0 n I f(x) with f(x) the axial factor at the stated length 50 cm and radius 4 cm: nearly constant at the centre, about half at the end faces x = ±25 cm, and falling away outside the solenoid. Plotting B/I against f(x) gives a line through the origin of slope mu0 n, and the end-face to centre ratio from your rows is compared with the theoretical 0.505. A tilted probe measures only the field component along itself, and measuring before the current settles reads a current still ramping, so their rows are excluded by name. Three solenoids are the bench samples, and completing any one satisfies the goal.",
        works:"The field of a finite solenoid on its axis is B(x) = mu0 n I f(x) with f(x) the axial factor at the stated length 50 cm and radius 4 cm: nearly constant at the centre, about half at the end faces x = ±25 cm, and falling away outside the solenoid. Plotting B/I against f(x) gives a line through the origin of slope mu0 n, and the end-face to centre ratio from your rows is compared with the theoretical 0.505. A tilted probe measures only the field component along itself, and measuring before the current settles reads a current still ramping, so their rows are excluded by name.",
        moves:"Everything is by hand: switch the supply on with its rocker, set the current with its knob and wait for the settling lamp to go out, tilt the Hall probe with its tilt knob, and drag the probe carriage along the axis ruler inside and outside the solenoid. The side menu carries the same choices, and switching the solenoid is from the dock sample popover alone.",
        steps:[
          "Switch solenoids from the dock sample popover: A, B and C with stated turns densities, with every solenoid keeping its own preserved rows exactly as you left them, and completing any one solenoid is enough.",
          "Switch the supply on with its rocker and set the current with its knob from 1 to 3 A or from the side menu, wait for the settling lamp to go out after every change, and make sure the Hall-probe tilt is zero.",
          "Drag the Hall-probe carriage by hand along the axis ruler inside and outside the solenoid, read the position x from the centre and the field on the probe meter, then record the row with the two standing instrument readings.",
          "Repeat at at least eight different positions spanning 55 cm, among them the centre, both end faces at ±25 cm and a position outside the solenoid; a tilted, unsettled or repeated row is excluded with its cause named.",
          "Open the graph and extraction panel: B/I against f(x) with a line through the origin whose slope is mu0 n and the end-face to centre ratio from your rows, in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: B/I against f(x) with a line through the origin whose slope is mu0 n and the end-face to centre ratio from your rows, in substitution steps, then press the finish button.",
        watch:"Common mistakes: taking the solenoid field to be mu0 n I at every position when that is only about the centre value, tilting the probe off the axis, measuring before the current settles after a change, and crowding the positions inside the solenoid without the end faces and outside; each is refused or excluded with a named cause."
      }
    }
  },
  82:{
    n:82,kind:"bench",
    formula:"B(x) = \\frac{\\mu_0 N I}{2R}\\left(1 + \\frac{x^2}{R^2}\\right)^{-3/2}, \\qquad \\left(\\frac{b_0}{b}\\right)^{2/3} = 1 + \\frac{x^2}{R^2}",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"رسم خريطة مجال ثلاثة ملفات دائرية على محورها بمجس هول على جانبي المركز، واستخراج نصف قطر الملف من ميل القانون المُخطَّط.",
        idea:"مجال الملف الدائري على محوره B(x) = (μ₀NI/2R)(1 + x²/R²)^(-3/2): أعظم ما يكون عند المركز وهابط بتماثل على الجانبين، إلى النصف عند x = 0.766R. بتعريف b = B/I وقيمته عند المركز b₀ يصير (b₀/b)⅔ = 1 + x²/R² بالضبط، فرسم (b₀/b)⅔ ضد x² خط مستقيم قاطعه واحد وميله 1/R²، فيخرج نصف القطر من الميل. المجس المائل يقيس مركبة المجال على اتجاهه فقط، والمنزاح عن خط المحور يقيس مجالًا خارج المحور مختلفًا حقًا، فصفوفهما مستبعدة بالاسم. ثلاثة ملفات عينات للمنصة، وإتمام أي واحد يحقق الهدف.",
        works:"مجال الملف الدائري على محوره B(x) = (μ₀NI/2R)(1 + x²/R²)^(-3/2): أعظم ما يكون عند المركز وهابط بتماثل على الجانبين، إلى النصف عند x = 0.766R. بتعريف b = B/I وقيمته عند المركز b₀ يصير (b₀/b)⅔ = 1 + x²/R² بالضبط، فرسم (b₀/b)⅔ ضد x² خط مستقيم قاطعه واحد وميله 1/R²، فيخرج نصف القطر من الميل. المجس المائل يقيس مركبة المجال على اتجاهه فقط، والمنزاح عن خط المحور يقيس مجالًا خارج المحور مختلفًا حقًا، فصفوفهما مستبعدة بالاسم.",
        moves:"كل شيء بيدك: شغّل المصدر بمفتاحه، واضبط التيار بمقبضه، وأمل مجس هول بمقبض ميله، وأزحه عن خط المحور بجسر الإزاحة، واسحب عربة المجس على مسطرة المحور على جانبي مركز الملف. القائمة الجانبية تحمل الاختيارات نفسها، وتبديل الملف الدائري من قائمة العينات في الدوك وحدها.",
        steps:[
          "بدّل الملفات الدائرية من قائمة العينات في الدوك: أ وب وج بلفات وأنصاف أقطار معلنة، وصفوف كل ملف محفوظة كما تركتها، وإكمال أي ملف واحد يكفي.",
          "شغّل المصدر بمفتاحه واضبط التيار بمقبضه من 0.5 إلى 3 A أو من القائمة الجانبية، وتأكد أن ميل مجس هول صفر وأنه على خط المحور لا منزاح عنه.",
          "اسحب عربة مجس هول بيدك على مسطرة المحور على جانبي مركز الملف، واقرأ الموضع x من المركز والمجال على مقياس المجس، ثم سجّل الصف بقراءتي الأداتين الواقفتين، وابدأ بالمركز لقيمة b₀.",
          "كرر عند تسعة مواضع مختلفة على الأقل بمدى 20 cm، بينها المركز وثلاثة على كل جانب وموضع عند 11 cm أو أكثر، فالصف المائل أو المنزاح أو المكرر مستبعد وسببه مسمّى.",
          "افتح لوحة الرسم والاستخراج: (b₀/b)⅔ ضد x² وخط ميله 1/R² فيخرج نصف القطر بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: (b₀/b)⅔ ضد x² وخط ميله 1/R² فيخرج نصف القطر بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: الظن أن المجال يهبط إلى النصف عند x = R وهو عند 0.766R، وإمالة المجس عن المحور أو إزاحته عن خطه، ونسيان قياس المركز فلا قيمة b₀ للخط، وحصر المواضع على جانب واحد، وكلها مرفوضة أو مستبعدة بسبب مسمّى."
      },
      en:{
        aim:"To map the field of three circular coils along their axis with a Hall probe on both sides of the centre, extracting the coil radius from the slope of the linearised law.",
        idea:"The field of a circular coil on its axis is B(x) = (mu0 N I / 2R)(1 + x²/R²)^(-3/2): greatest at the centre and falling symmetrically on both sides, to one half at x = 0.766R. With b = B/I and b0 its centre value, (b0/b) to the two thirds equals 1 + x²/R² exactly, so plotting (b0/b) to the two thirds against x² gives a straight line of intercept one and slope 1/R², and the radius comes out of the slope. A tilted probe measures only the field component along itself, and a probe shifted off the axis line measures a genuinely different off-axis field, so their rows are excluded by name. Three coils are the bench samples, and completing any one satisfies the goal.",
        works:"The field of a circular coil on its axis is B(x) = (mu0 N I / 2R)(1 + x²/R²)^(-3/2): greatest at the centre and falling symmetrically on both sides, to one half at x = 0.766R. With b = B/I and b0 its centre value, (b0/b) to the two thirds equals 1 + x²/R² exactly, so plotting (b0/b) to the two thirds against x² gives a straight line of intercept one and slope 1/R², and the radius comes out of the slope. A tilted probe measures only the field component along itself, and a probe shifted off the axis line measures a genuinely different off-axis field, so their rows are excluded by name.",
        moves:"Everything is by hand: switch the supply on with its rocker, set the current with its knob, tilt the Hall probe with its tilt knob, shift it off the axis line at the shift bridge, and drag the probe carriage along the axis ruler on both sides of the coil centre. The side menu carries the same choices, and switching the circular coil is from the dock sample popover alone.",
        steps:[
          "Switch circular coils from the dock sample popover: A, B and C with stated turns and radii, with every coil keeping its own preserved rows exactly as you left them, and completing any one coil is enough.",
          "Switch the supply on with its rocker and set the current with its knob from 0.5 to 3 A or from the side menu, and make sure the Hall-probe tilt is zero and it stands on the axis line, not shifted off it.",
          "Drag the Hall-probe carriage by hand along the axis ruler on both sides of the coil centre, read the position x from the centre and the field on the probe meter, then record the row with the two standing instrument readings, starting at the centre for the b0 value.",
          "Repeat at at least nine different positions spanning 20 cm, among them the centre, three on each side and a position at 11 cm or more; a tilted, shifted or repeated row is excluded with its cause named.",
          "Open the graph and extraction panel: (b0/b) to the two thirds against x² with a line of slope 1/R², so the radius comes out in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: (b0/b) to the two thirds against x² with a line of slope 1/R², so the radius comes out in substitution steps, then press the finish button.",
        watch:"Common mistakes: taking the field to fall to one half at x = R when it does so at 0.766R, tilting the probe off the axis or shifting it off the axis line, forgetting to measure the centre so there is no b0 value for the line, and crowding the positions on one side; each is refused or excluded with a named cause."
      }
    }
  }
});
/* LAB_BENCH_BUILDERS[49] is registered by labs/exp49.v1.js on load (Magnetism Batch 2). */
/* LAB_BENCH_BUILDERS[80] is registered by labs/exp80.v1.js on load (Magnetism Batch 2). */
/* LAB_BENCH_BUILDERS[81] is registered by labs/exp81.v1.js on load (Magnetism Batch 2). */
/* LAB_BENCH_BUILDERS[82] is registered by labs/exp82.v1.js on load (Magnetism Batch 2). */

/* ================================================================
   FLUIDS ROUND F1 REBUILD (Experiments 7 and 8 only): the two
   benches rebuilt to the platform's realistic-bench paradigm (one
   unified workspace, direct manipulation only, readings stamped
   from the standing displayed values, table behind the table
   button inside the workspace, graph and extraction below it).

   REGISTRATION PROOF (checked against the built page before this
   rebuild): LAB_DEFS[7] and LAB_DEFS[8] both exist, are
   method-form entries (init(session){...}, not return-style
   inits) carrying full Arabic and English instructions, and
   LAB_BENCH_BUILDERS[7] and LAB_BENCH_BUILDERS[8] were already
   registered (to buildCapBench and buildViscBench), so neither
   experiment fell back to the legacy estimation game. The
   overrides below replace those two descriptors and builders
   only; no other experiment is touched (6 keeps
   buildDensityBench, 9 keeps buildPressBench).

   MODEL CHANGE (one, declared): the shipped physics, constants,
   gates, tolerances and scoring of both experiments are
   unchanged (LAB_CAP_LIQUIDS, LAB_CAP_RADII, capRiseMm,
   LAB_VISC, viscVel, viscEta and viscSlope are read, never
   edited). The single extension is on Experiment 7's sample
   axis: the shipped liquid set has only two members (water and
   ethanol), and the samples rule of this rebuild requires at
   least three samples on an axis the experiment itself offers,
   so a third standard liquid is added on that axis only:
   glycerol, rho = 1260 kg/m3, gamma = 0.063 N/m (standard
   textbook values at 20 C), whose rises at the five shipped
   radii are 34.0, 22.7, 17.0, 12.7 and 9.3 mm, clearly separated
   from water (49.5, 33.0, 24.7, 18.6, 13.5 mm) and ethanol
   (19.2, 12.8, 9.6, 7.2, 5.2 mm). Water and ethanol keep their
   shipped constants exactly, and the gates (clamp lowered, five
   distinct radii per liquid), the free least squares fit and
   the score (100 minus the percentage error) are untouched.
   What changed elsewhere is only the interaction: the typed
   reading boxes of both benches are gone; Experiment 7's rise
   is read on the drawn ruler and its magnified strip and the
   record pad stamps the standing reading at the ruler's 1 mm
   least count, and Experiment 8's diameter is read on the drawn
   micrometer in the workspace and its time on the drawn
   stopwatch the learner starts and stops with the watch pad
   while the ball falls on the same time base, the record pad
   stamping the standing micrometer diameter and the standing
   watch time truncated to centiseconds exactly as displayed.

   SAMPLES: Experiment 7's samples are its liquids, three after
   the declared extension, each with its own preserved rows,
   graph and extraction, and completing ONE liquid (five radii)
   satisfies the goal. Experiment 8 has NO measured sample, by
   nature, and none is invented: its unknown is the viscosity
   of the one castor oil charge in the cylinder, whose density
   is stated on the bench and whose viscosity is the hidden
   target, exactly as the unknown of Experiment 71 is the
   Stefan Boltzmann constant and of Experiment 73 the
   mechanical equivalent of heat. The learner's variation axis
   is the ball radius itself (four stated ball sizes), and
   completing the four balls satisfies the goal.

   GENERATOR-SPACE AUDIT (Node, run at build time over the
   shipped formulas under the realistic learner procedure of
   these benches): Experiment 7 is deterministic (3 liquids x
   the 5 fixed radii); with the record stamping the rise at the
   ruler's 1 mm least count, the extracted gamma error is 1.01
   percent for water, 0.19 percent for ethanol and 0.67 percent
   for glycerol; estimating to the nearest half millimetre the
   worst is 0.69 percent (ethanol), and a systematic one least
   count bias on every column changes nothing beyond the same
   figures, so the worst careful learner error is 1.01 percent.
   Experiment 8 is deterministic (the one oil x the 4 fixed
   balls, true falls 11.68, 8.11, 4.56 and 2.92 s): with exact
   micrometer diameters (every stated diameter sits exactly on
   a graduation) and perfect taps at the two marks, the watch
   truncated to centiseconds, the extracted eta is 0.6786 Pa s,
   an error of 0.21 percent; an adversarial residual timing
   error (stop minus start) of plus or minus 0.05 s on every
   ball, worst of all 16 sign combinations, gives 1.63 percent,
   and plus or minus 0.10 s gives 3.05 percent, inside the 3.5
   percent bound; a uniform residual shared by both taps
   largely cancels (plus 0.06 s gives 1.49 percent). No NaN
   anywhere in either space.
   ================================================================ */

/* ---------------- Experiment 7: capillary rise ---------------- */
/* CAP2_LIQUIDS is this bench's liquid table: water and ethanol
   are the shipped LAB_CAP_LIQUIDS entries themselves (read, not
   copied), and glycerol is the one declared extension above.
   CAP2.GEO is the single source of truth for every measurement
   geometry value of this bench: the scene drawing, the pointer
   hit tests, the ruler map and the magnified strip map all read
   it, and every physical value is read from CAP2_LIQUIDS,
   LAB_CAP_RADII and the shipped Jurin model, so a reading the
   learner takes by eye from the drawing is the value the record
   pad stamps (the standing displayed value: the meniscus level
   read at the ruler's 1 mm least count). Physics stays at full
   internal precision; only the display quantises, per the
   ruler's resolution. */
const CAP2_LIQUIDS={
  water:LAB_CAP_LIQUIDS.water,
  ethanol:LAB_CAP_LIQUIDS.ethanol,
  glycerol:{ar:"جلسرين",en:"Glycerol",rho:1260,gamma:0.063}
};
const CAP2_KEYS=["water","ethanol","glycerol"];
function cap2RiseMm(liqKey,rMm){
  const L=CAP2_LIQUIDS[liqKey];
  return 2*L.gamma/(L.rho*9.81*(rMm/1000))*1000;
}
function cap2DispH(liqKey,rMm){return Math.round(cap2RiseMm(liqKey,rMm));}
const CAP2={
  GEO:{W:800,H:540,
    Y0:340,PPM:4.2,
    TUBE_TOP:104,TUBE_BOT:424,TUBE_DY:-96,TUBE_CX:i=>118+i*76,
    BAR_Y:118,BAR_DY:-56,ROD_X:496,
    BENCH_Y:460,
    STRIP:{x:20,w:470,y:502,win:14},
    CONSOLE:{x:536,y:40,w:248,h:290},
    CELL:{x0:544,y:88,w:76,h:40,gap:6},
    RPAD:{x:544,y:196,w:232,h:54}
  },
  LIQ_FILL:{water:["rgb(150,195,225)","rgb(84,150,205)"],ethanol:["rgb(240,219,150)","rgb(216,175,84)"],glycerol:["rgb(176,219,176)","rgb(110,178,110)"]}
};
function cap2MenY(b,r){const G=CAP2.GEO;return G.Y0-cap2RiseMm(b.liq,r)*G.PPM;}
function cap2StripWin(b){
  const S=CAP2.GEO.STRIP,c=cap2DispH(b.liq,LAB_CAP_RADII[b.tube]);
  return Math.max(0,Math.min(60-S.win,c-S.win/2));
}
function cap2StripInner(session){
  const b=session.bench,G=CAP2.GEO,S=G.STRIP,w0=cap2StripWin(b);
  const X=v=>S.x+(v-w0)/S.win*S.w;
  const trueH=cap2RiseMm(b.liq,LAB_CAP_RADII[b.tube]);
  let s=`<text class="ins-num-sm" x="${S.x}" y="${S.y-24}">${T("شريط المسطرة المكبّر (mm) للأنبوب المختار: اقرأ أسفل المنحنى الهلالي عند الخط الأحمر لأقرب 1","The magnified ruler strip (mm) for the selected tube: read the bottom of the meniscus at the red line to the nearest 1")}</text>`;
  s+=`<line x1="${S.x}" y1="${S.y}" x2="${S.x+S.w}" y2="${S.y}" stroke="var(--ink)" stroke-width="1.6"/>`;
  for(let k=0;k<=S.win*2;k++){
    const v=w0+k*0.5,x=X(v),whole=Math.abs(v-Math.round(v))<1e-9;
    s+=`<line x1="${x.toFixed(1)}" y1="${S.y}" x2="${x.toFixed(1)}" y2="${S.y+(whole?13:7)}" stroke="var(--ink)" stroke-width="${whole?1.1:0.7}"/>`;
    if(whole&&Math.round(v)%2===0)s+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="${S.y+28}" text-anchor="middle" style="font-size:9.5px" dir="ltr">${Math.round(v)}</text>`;
  }
  session.rows.filter(r=>r.liq===b.liq).map(r=>r.h).forEach(hv=>{
    if(hv>=w0&&hv<=w0+S.win){
      const px=X(hv);
      s+=`<line x1="${px.toFixed(1)}" y1="${S.y-12}" x2="${px.toFixed(1)}" y2="${S.y+3}" stroke="var(--teal)" stroke-width="1.7" stroke-dasharray="3.5 2.5"/>`;
    }
  });
  if(b.clampDown){
    const mx=X(trueH);
    s+=`<line x1="${mx.toFixed(1)}" y1="${S.y-13}" x2="${mx.toFixed(1)}" y2="${S.y+15}" stroke="var(--red)" stroke-width="2.2"/><polygon points="${(mx-5).toFixed(1)},${S.y-13} ${(mx+5).toFixed(1)},${S.y-13} ${mx.toFixed(1)},${S.y-6}" fill="var(--red)"/>`;
  }else{
    s+=`<text class="ins-num-sm" x="${S.x+S.w/2}" y="${S.y-8}" text-anchor="middle">${T("المشبك مرفوع: لا صعود بعد","The clamp is raised: no rise yet")}</text>`;
  }
  return s;
}
function cap2SelRect(session){
  const b=session.bench;if(session.finished)return "";
  const G=CAP2.GEO,dash=`fill="none" stroke="var(--teal-d)" stroke-width="2.2" stroke-dasharray="7 5" rx="8"`;
  if(b.sel==="liq"){const i=CAP2_KEYS.indexOf(b.liq),C=G.CELL;return `<rect x="${C.x0+i*(C.w+C.gap)-3}" y="${C.y-3}" width="${C.w+6}" height="${C.h+6}" ${dash}/>`;}
  if(b.sel==="tube"){const cx=G.TUBE_CX(b.tube),dy=b.clampDown?0:G.TUBE_DY;return `<rect x="${cx-17}" y="${G.TUBE_TOP+dy-6}" width="34" height="${G.TUBE_BOT-G.TUBE_TOP+12}" ${dash}/>`;}
  if(b.sel==="clamp"){const ky=G.BAR_Y+(b.clampDown?0:G.BAR_DY);return `<rect x="${G.ROD_X-34}" y="${ky-32}" width="68" height="64" ${dash}/>`;}
  if(b.sel==="rec"){const P=G.RPAD;return `<rect x="${P.x-3}" y="${P.y-3}" width="${P.w+6}" height="${P.h+6}" ${dash}/>`;}
  return "";
}
function cap2SceneInner(session){
  const b=session.bench,G=CAP2.GEO;
  const down=!!b.clampDown,dy=down?0:G.TUBE_DY,hy=down?0:G.BAR_DY;
  const lf=CAP2.LIQ_FILL[b.liq];
  let inner=`<defs>
    <linearGradient id="cap2GlassG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".34"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".07"/><stop offset="1" stop-color="#ffffff" stop-opacity=".24"/></linearGradient>
    <linearGradient id="cap2LiqG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lf[0]}"/><stop offset="1" stop-color="${lf[1]}"/></linearGradient>
    <linearGradient id="cap2MetalG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa2a8"/><stop offset=".5" stop-color="#dde2e6"/><stop offset="1" stop-color="#79828a"/></linearGradient>
   </defs>`;
  inner+=`<text class="ins-num-sm" x="20" y="24">${T("التوتر السطحي بالصعود الشعري: خمسة أنابيب في حوض السائل، ومسطرة صفرها عند سطح السائل نفسه","Surface tension by capillary rise: five tubes in the liquid reservoir, and a ruler whose zero is at the liquid surface itself")}</text>`;
  /* bench slab */
  inner+=`<ellipse cx="240" cy="${G.BENCH_Y+4}" rx="215" ry="4.5" fill="#000" opacity=".10"/>`;
  inner+=`<rect class="pp-bench" x="8" y="${G.BENCH_Y}" width="500" height="8"/><rect class="pp-benchfront" x="8" y="${G.BENCH_Y+8}" width="500" height="10"/>`;
  /* ruler plate */
  let ticks="";
  for(let mm=0;mm<=60;mm++){
    const y=G.Y0-mm*G.PPM,len=mm%10===0?15:(mm%5===0?10:5.5);
    ticks+=`<line class="${mm%10===0?"ins-tick-l":"ins-tick"}" x1="52" y1="${y.toFixed(1)}" x2="${(52-len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
    if(mm%10===0)ticks+=`<text class="ins-num-sm" x="24" y="${(y+3).toFixed(1)}" text-anchor="middle">${mm}</text>`;
  }
  inner+=`<rect class="ins-plate" x="8" y="80" width="48" height="268" rx="3"/><rect class="pp-shade" x="10" y="82" width="7" height="264" rx="3"/>${ticks}<text class="ins-lc" x="30" y="70" text-anchor="middle">mm</text>`;
  /* reservoir */
  inner+=`<path d="M68 ${G.Y0} Q 240 ${(G.Y0+5).toFixed(1)} 412 ${G.Y0} L412 438 Q412 452 398 452 L82 452 Q68 452 68 438 Z" fill="url(#cap2LiqG)" opacity=".55"/>`;
  inner+=`<path class="ins-glass" d="M64 300 L64 440 Q64 456 80 456 L400 456 Q416 456 416 440 L416 300"/>`;
  inner+=`<path d="M64 300 Q240 307 416 300" fill="none" stroke="var(--muted)" stroke-width="2"/>`;
  inner+=`<path d="M68 ${G.Y0} Q 240 ${(G.Y0+5).toFixed(1)} 412 ${G.Y0} L412 438 Q412 452 398 452 L82 452 Q68 452 68 438 Z" fill="url(#cap2LiqG)" opacity=".30"/>`;
  inner+=`<path class="ins-meniscus" d="M68 ${G.Y0} Q 240 ${(G.Y0+5).toFixed(1)} 412 ${G.Y0}"/>`;
  inner+=`<line class="ins-datum" x1="56" y1="${G.Y0}" x2="416" y2="${G.Y0}" opacity=".5"/>`;
  inner+=`<circle cx="120" cy="${G.Y0+26}" r="2.1" fill="#ffffff" opacity=".5"/><circle cx="330" cy="${G.Y0+38}" r="1.6" fill="#ffffff" opacity=".45"/>`;
  inner+=`<rect class="pp-glass" x="74" y="346" width="8" height="86" rx="4"/>`;
  /* tubes, collars and radius chips */
  let tubes="",collars="",chips="";
  LAB_CAP_RADII.forEach((r,i)=>{
    const cx=G.TUBE_CX(i),sel=i===b.tube;
    const iw=2.2+r*2.6,ow=iw+2.4;
    const wall=sel?`stroke="var(--amber)" stroke-width="2.6"`:`stroke="var(--muted)" stroke-width="1.7"`;
    const menY=cap2MenY(b,r),edge=menY-2.2;
    tubes+=`${sel?`<rect x="${(cx-ow-3.5).toFixed(1)}" y="${(G.TUBE_TOP+dy-4).toFixed(1)}" width="${(2*ow+7).toFixed(1)}" height="${G.TUBE_BOT-G.TUBE_TOP+8}" rx="5" fill="var(--amber)" opacity=".08"/>`:""}
    <rect x="${(cx-ow).toFixed(1)}" y="${(G.TUBE_TOP+dy).toFixed(1)}" width="${(2*ow).toFixed(1)}" height="${G.TUBE_BOT-G.TUBE_TOP}" fill="url(#cap2GlassG)"/>
    ${down?`<rect x="${(cx-iw).toFixed(1)}" y="${edge.toFixed(1)}" width="${(2*iw).toFixed(1)}" height="${(G.TUBE_BOT-edge).toFixed(1)}" fill="url(#cap2LiqG)" opacity=".92"/>
    <path class="ins-meniscus" d="M ${(cx-iw).toFixed(1)} ${edge.toFixed(1)} Q ${cx} ${(menY+2.2).toFixed(1)} ${(cx+iw).toFixed(1)} ${edge.toFixed(1)}"/>`:""}
    <line x1="${(cx-ow).toFixed(1)}" y1="${(G.TUBE_TOP+dy).toFixed(1)}" x2="${(cx-ow).toFixed(1)}" y2="${(G.TUBE_BOT+dy).toFixed(1)}" ${wall}/>
    <line x1="${(cx+ow).toFixed(1)}" y1="${(G.TUBE_TOP+dy).toFixed(1)}" x2="${(cx+ow).toFixed(1)}" y2="${(G.TUBE_BOT+dy).toFixed(1)}" ${wall}/>
    <ellipse cx="${cx}" cy="${(G.TUBE_TOP+dy).toFixed(1)}" rx="${ow.toFixed(1)}" ry="2.6" fill="none" ${wall}/>
    ${down?"":`<ellipse cx="${cx}" cy="${(G.TUBE_BOT+dy).toFixed(1)}" rx="${ow.toFixed(1)}" ry="2.6" fill="none" ${wall}/>`}
    <rect x="${(cx-ow+1.3).toFixed(1)}" y="${(G.TUBE_TOP+dy+12).toFixed(1)}" width="1.8" height="270" rx=".9" fill="#ffffff" opacity=".20"/>`;
    collars+=`<rect x="${(cx-ow-1.6).toFixed(1)}" y="${(G.BAR_Y+hy-4).toFixed(1)}" width="${(2*ow+3.2).toFixed(1)}" height="9.2" rx="2" fill="none" stroke="var(--ink)" stroke-width="1" opacity=".5"/>`;
    chips+=`<rect x="${cx-19}" y="30" width="38" height="19" rx="9.5" fill="var(--surface)" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?2:1.2}"/>
    <text class="ins-num-sm" x="${cx}" y="43.5" text-anchor="middle" ${sel?`style="fill:var(--amber);font-weight:700"`:""}>${r.toFixed(2)}</text>`;
  });
  inner+=tubes;
  /* stand rod, clamp bar and screw knob */
  inner+=`<rect x="${G.ROD_X-3}" y="10" width="6" height="442" fill="url(#cap2MetalG)" stroke="var(--ink)" stroke-width=".8"/>`;
  inner+=`<rect x="466" y="446" width="60" height="7" rx="2" fill="url(#cap2MetalG)" stroke="var(--ink)" stroke-width="1"/>`;
  inner+=`<rect x="100" y="${(G.BAR_Y+hy-3).toFixed(1)}" width="${G.ROD_X-100}" height="6" rx="3" fill="url(#cap2MetalG)" stroke="var(--ink)" stroke-width="1"/>`;
  inner+=`<rect x="${G.ROD_X-9}" y="${(G.BAR_Y+hy-9).toFixed(1)}" width="18" height="18" rx="3" fill="url(#cap2MetalG)" stroke="var(--ink)" stroke-width="1"/>`;
  inner+=`<circle cx="${G.ROD_X}" cy="${(G.BAR_Y+hy).toFixed(1)}" r="15" fill="url(#cap2MetalG)" stroke="var(--ink)" stroke-width="1.1"/>
   <g transform="rotate(${down?90:0} ${G.ROD_X} ${(G.BAR_Y+hy).toFixed(1)})"><line x1="${G.ROD_X-10}" y1="${(G.BAR_Y+hy).toFixed(1)}" x2="${G.ROD_X+10}" y2="${(G.BAR_Y+hy).toFixed(1)}" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/></g>
   <circle cx="${G.ROD_X}" cy="${(G.BAR_Y+hy).toFixed(1)}" r="2" fill="var(--surface2)" stroke="var(--ink)" stroke-width=".8"/>`;
  inner+=collars+chips;
  inner+=`<text class="ins-num-sm" transform="rotate(-90 516 250)" x="516" y="250" text-anchor="middle" style="font-size:9px">${T("برغي المشبك: المسه للإنزال أو الرفع","clamp screw: tap to lower or raise")}</text>`;
  /* console: liquid cells and the record pad */
  const C=G.CONSOLE,CELL=G.CELL,RP=G.RPAD,L=CAP2_LIQUIDS[b.liq];
  inner+=`<rect x="${C.x}" y="${C.y}" width="${C.w}" height="${C.h}" rx="12" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.4"/>`;
  inner+=`<text class="ins-num-sm" x="${C.x+C.w/2}" y="${C.y+24}" text-anchor="middle">${T("وحدة القياس والتحكم","Measurement and control unit")}</text>`;
  inner+=`<text class="ins-lc" x="${C.x+C.w/2}" y="${CELL.y-8}" text-anchor="middle">${T("السائل: المس خليته","Liquid: tap its cell")}</text>`;
  CAP2_KEYS.forEach((k,i)=>{
    const cx0=CELL.x0+i*(CELL.w+CELL.gap),on=k===b.liq,f=CAP2.LIQ_FILL[k];
    inner+=`<g><rect x="${cx0}" y="${CELL.y}" width="${CELL.w}" height="${CELL.h}" rx="9" fill="${f[1]}" fill-opacity="${on?0.85:0.4}" stroke="${on?"var(--amber)":"var(--ink)"}" stroke-width="${on?2.4:1.2}"/>
     <rect x="${cx0+5}" y="${CELL.y+5}" width="${CELL.w-10}" height="12" rx="6" fill="${f[0]}" opacity=".8"/>
     <text x="${cx0+CELL.w/2}" y="${CELL.y+31}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">${LANG==="en"?CAP2_LIQUIDS[k].en:CAP2_LIQUIDS[k].ar}</text></g>`;
  });
  inner+=`<text class="ins-num-sm" x="${C.x+C.w/2}" y="${CELL.y+CELL.h+24}" text-anchor="middle">ρ = ${L.rho} kg/m³</text>`;
  inner+=`<text class="ins-num-sm" x="${C.x+C.w/2}" y="${CELL.y+CELL.h+44}" text-anchor="middle">${T("الأنبوب المختار ","Selected tube ")}r = ${LAB_CAP_RADII[b.tube].toFixed(2)} mm</text>`;
  inner+=`<g opacity="${down?1:0.5}"><rect x="${RP.x}" y="${RP.y}" width="${RP.w}" height="${RP.h}" rx="8" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/>
   <text x="${RP.x+RP.w/2}" y="${RP.y+22}" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">${T("تسجيل الصف","Record row")}</text>
   <text class="ins-lc" x="${RP.x+RP.w/2}" y="${RP.y+39}" text-anchor="middle">${T("يُختم ارتفاع الأنبوب المختار كما يقف على المسطرة","the selected tube's rise is stamped as it stands on the ruler")}</text></g>`;
  inner+=`<text class="ins-num-sm" x="${C.x+C.w/2}" y="${RP.y+RP.h+24}" text-anchor="middle">${T("المشبك: ","Clamp: ")}${down?T("منخفض، والأنابيب في السائل","lowered, the tubes are in the liquid"):T("مرفوع، والأنابيب خارج السائل","raised, the tubes are out of the liquid")}</text>`;
  inner+=`<text class="ins-num-sm" x="${C.x+C.w/2}" y="${RP.y+RP.h+44}" text-anchor="middle">${T("صفوف هذا السائل: ","Rows for this liquid: ")}${session.rows.filter(r=>r.liq===b.liq).length} / 5</text>`;
  inner+=`<g id="cap2StripG">${cap2StripInner(session)}</g>`;
  inner+=cap2SelRect(session);
  return inner;
}
/* ---------- F1 descriptor: Experiment 7, paradigm interaction ---------- */
Object.assign(LAB_DEFS,{
  7:{
    n:7,kind:"bench",
    formula:"h = \\frac{2\\gamma}{\\rho\\,g}\\cdot\\frac{1}{r}",
    init(session){
      session.bench={liq:"water",tube:2,gLiq:null,clampDown:false,sel:"liq",tblOpen:false};
    },
    instructions:{
      ar:{
        aim:"قياس التوتر السطحي γ لسائل بالصعود الشعري: خمسة أنابيب شعرية بأنصاف أقطار معلنة r تساوي 0.30 و0.45 و0.60 و0.80 و1.10 mm تقف في حوض السائل الذي تختاره من خلايا السوائل الثلاث على وحدة القياس (ماء وكثافته المعلنة ρ تساوي 1000 kg/m³، أو إيثانول ρ تساوي 789 kg/m³، أو جلسرين ρ تساوي 1260 kg/m³)، وتقرأ ارتفاع الصعود h في كل أنبوب بعينك على المسطرة المرسومة التي صفرها عند سطح السائل نفسه وعلى شريطها المكبّر أسفل المشهد، ثم ترسم h مقابل مقلوب نصف القطر 1/r فيخرج خط مستقيم ميله يساوي 2γ على (ρg)، فتستخرج γ من الميل في ρ في g على 2 وتقارنها بالقيمة المقبولة لسائلك التي تبقى مخفية حتى الاستخراج. أكمل سائلًا واحدًا بأنابيبه الخمسة لتسجيل نتيجتك، ولكل سائل صفوفه ورسمه واستخراجه المحفوظة على حدة.",
        idea:"الفكرة أن سطح السائل يتصرف كغشاء مشدود، والتوتر السطحي γ قوة على وحدة الطول تعمل على تقليص مساحة السطح ما أمكن. حين يغمس أنبوب شعري رفيع في سائل يبلل جدرانه يلتصق السائل بالجدار ويصعد داخل الأنبوب حتى يتعادل وزن عمود السائل المرتفع مع قوة التوتر السطحي على محيط الأنبوب، فيعطي قانون جورين ارتفاع الصعود h يساوي ضعف γ مقسومًا على ρ في g في r. ولأن h يتناسب عكسيًا مع r، فالأنبوب الأضيق يصعد فيه السائل أعلى، ورسم h مقابل 1/r يحوّل هذا التناسب العكسي إلى خط مستقيم واحد ميله يحمل γ نفسها، فيقسم ميل الخط خطأ قراءة واحدة على مدى الأنابيب الخمسة كلها.",
        steps:[
          "اختر السائل بلمس خليته على وحدة القياس المرسومة يمين المشهد (ماء أو إيثانول أو جلسرين): لاحظ كثافته المعلنة ρ تحت الخلايا، فهي الرقم الذي ستدخل به في الاستخراج، وتغيير السائل يبدّل ارتفاعات الأنابيب كلها دفعة واحدة بينما تبقى صفوف كل سائل محفوظة على حدة.",
          "أنزل المشبك بلمس برغي المشبك الدائري على عمود الحامل: المشبك يبدأ مرفوعًا وأطراف الأنابيب فوق سطح السائل فلا يوجد أي صعود والتسجيل مرفوض، ولمسك البرغي مرة أخرى يرفع المشبك ويوقف التسجيل حتى تنزله من جديد. راقب يد البرغي وهي تدور تسعين درجة مع كل حالة.",
          "اختر الأنبوب بلمس رسمه نفسه في المشهد، أو بلمس شريحة نصف قطره فوقه: الأنبوب المختار يُحاط بإطار كهرماني ويظهر نصف قطره المعلن r على وحدة القياس، وشريط المسطرة المكبّر أسفل المشهد يتمركز حول ارتفاعه هو.",
          "اقرأ ارتفاع الصعود h بعينك: على المسطرة الرأسية يسار الحوض صفرها عند مستوى سطح السائل في الحوض نفسه وتدريجها بالملليمتر، وسطح العمود داخل الأنبوب هلالي مقعر فالقراءة عند أسفل المنحنى الهلالي. وأكّد قراءتك على شريط المسطرة المكبّر أسفل المشهد حيث يقف الخط الأحمر عند أسفل هلال الأنبوب المختار، والقراءة الصادقة لأقرب ملليمتر واحد فهو أصغر تدريج المسطرة.",
          "سجّل الصف بلمس وسادة «تسجيل الصف» على وحدة القياس (أو زر التسجيل أسفل مساحة العمل): تختم المنصة نصف قطر الأنبوب وقراءة ارتفاعه الواقفة على تدريج المسطرة كما قرأتها عينك، بلا كتابة في أي خانة، وتبقى للصفوف المسجلة علامات خضراء متقطعة على الشريط المكبّر. تسجيل الأنبوب نفسه مرة أخرى يستبدل صفّه القديم.",
          "كرر مع الأنابيب الخمسة كلها حتى تكتمل صفوف سائلك الخمسة بأنصاف أقطار مختلفة، ثم افتح جدول القراءات من زره داخل مساحة العمل للمراجعة، وانزل إلى قسم الرسم والاستخراج أسفل مساحة العمل: اختر سائلك من شرائح السوائل هناك إن سجلت أكثر من سائل، واقرأ خطوات الاستخراج بأرقامك (مدى مقلوبات أنصاف الأقطار وتغيّر ارتفاع الخط والميل ثم γ من الميل في ρ في g على 2) وقارن توترك المستخرج بالقيمة المقبولة التي تُكشف هناك، ثم اضغط زر «إنهاء التجربة وحفظ النتيجة»."
        ],
        extract:"من أرقامك أنت: ترسم المنصة نقاط h مقابل 1/r لصفوف سائلك الخمسة وتلائمها بخط أفضل مطابقة بالمربعات الصغرى، والميل يساوي تغيّر ارتفاع الخط Δh عبر مدى مقلوبات أنصاف أقطارك Δ(1/r) مقسومًا عليه، ولأن الميل يساوي 2γ على (ρg) فالتوتر المستخرج هو γ يساوي الميل مضروبًا في ρ في g مقسومًا على 2، مع تحويل الميل من mm² إلى m² بضربه في 10 أس سالب 6، وكثافة سائلك المعلنة وg تساوي 9.81 مطبوعتان بأرقامهما في اللوحة. تُقارن γ المستخرجة بالقيمة المقبولة لسائلك وتُحسب نتيجتك 100 ناقص نسبة الخطأ. والبوابات معلنة وصادقة: لا تسجيل والمشبك مرفوع لأن أطراف الأنابيب فوق السطح فلا صعود أصلًا يمكن قراءته؛ ولا استخراج قبل خمسة صفوف بأنصاف أقطار مختلفة لسائل واحد لأن الميل يحتاج مدى مقلوبات الأنابيب الخمسة كلها؛ وصفّ سجّلته ثم بدّلت قراءته يُستبدل لا يتضاعف.",
        watch:"أخطاء شائعة: القراءة عند أعلى المنحنى الهلالي أو عند حافته بدل أسفله، فالقراءة الصادقة عند أسفل الهلال المقعر على مستوى عينك. وقراءة الارتفاع من سطح سائل آخر غير سطح الحوض الذي عنده صفر المسطرة. والتسجيل قبل إنزال المشبك أو بعد رفعه من جديد، فبلا غمر لا صعود. والخلط بين السوائل عند تبديل الخلية في منتصف العمل، فكل سائل له صفوفه المحفوظة ورسمه واستخراجه. والظن أن خط الرسم يجب أن يمر بنقطة الأصل حتمًا: خط أفضل المطابقة هنا حرّ لأن أخطاء القراءة الصغيرة عند الأنابيب الواسعة ذات الصعود القصير تزيحه قليلًا، والميل وحده هو ما يحمل γ. وحذف صفوف من الجدول حتى تسقط بوابة الخمسة صفوف بعد اكتمالها."
      },
      en:{
        aim:"To measure the surface tension gamma of a liquid by capillary rise: five capillary tubes of stated radii r equal to 0.30, 0.45, 0.60, 0.80 and 1.10 mm stand in a reservoir of the liquid you choose from the three liquid cells on the measurement unit (water, of stated density rho equal to 1000 kg/m3, or ethanol, rho equal to 789 kg/m3, or glycerol, rho equal to 1260 kg/m3), and you read the rise height h in every tube with your eye on the drawn ruler, whose zero is at the liquid surface itself, and on its magnified strip below the scene, then plot h against the reciprocal of the radius, 1/r, obtaining a straight line whose slope equals 2 gamma over (rho g), extract gamma as the slope times rho times g over 2, and compare it with the accepted value for your liquid, which stays hidden until the extraction. Complete one liquid with its five tubes to record your result, and every liquid keeps its own rows, graph and extraction separately.",
        idea:"The idea is that the surface of a liquid behaves like a stretched membrane, and surface tension gamma is a force per unit length that works to shrink the surface area as much as possible. When a thin capillary tube dips into a liquid that wets its walls, the liquid clings to the wall and climbs inside the tube until the weight of the risen column balances the surface tension force around the tube's rim, and Jurin's law gives the rise h as twice gamma divided by rho times g times r. Because h is inversely proportional to r, the narrower the tube the higher the liquid climbs, and plotting h against 1/r turns that inverse proportion into a single straight line whose slope carries gamma itself, so the slope of the line divides the error of one reading over the span of all five tubes.",
        steps:[
          "Choose the liquid by touching its cell on the drawn measurement unit at the right of the scene (water, ethanol or glycerol): note its stated density rho under the cells, for that is the number that will enter your extraction, and changing the liquid changes the heights in all the tubes at once, while the rows of every liquid are kept separately.",
          "Lower the clamp by touching the round clamp screw knob on the stand rod: the clamp starts raised, with the tube ends above the liquid surface, so there is no rise at all and recording is refused, and touching the knob again raises the clamp and pauses recording until you lower it again. Watch the handle of the screw turn by ninety degrees with each state.",
          "Choose a tube by touching its own drawing in the scene, or by touching its radius chip above it: the selected tube is framed in amber, its stated radius r appears on the measurement unit, and the magnified ruler strip below the scene centres on its height.",
          "Read the rise height h with your eye: on the vertical ruler at the left of the reservoir, its zero is at the level of the liquid surface in the reservoir itself and its graduations are in millimetres, and the surface of the column inside a tube is a concave meniscus, so the reading is at the bottom of the meniscus. Confirm your reading on the magnified ruler strip below the scene, where the red line stands at the bottom of the meniscus of the selected tube, and the honest reading is to the nearest one millimetre, the least count of the ruler.",
          "Record the row by touching the record row pad on the measurement unit (or the record button below the workspace): the bench stamps the radius of the tube and its standing rise reading on the ruler's graduations, exactly as your eye read it, with no typing in any box, and recorded rows leave dashed teal ticks on the magnified strip. Recording the same tube again replaces its old row.",
          "Repeat with all five tubes until the five rows of your liquid at different radii are complete, then open the readings table from its button inside the workspace to review, and go down to the graph and extraction section below the workspace: choose your liquid from the liquid chips there if you recorded more than one, read the extraction steps with your own numbers (the span of your reciprocal radii, the change of the line's rise, the slope, then gamma from the slope times rho times g over 2), compare your extracted tension with the accepted value revealed there, then press the finish the experiment and save my result button."
        ],
        extract:"From your own numbers: the bench plots your points of h against 1/r for the five rows of your liquid and fits them with a least squares best fit line, and the slope is the change of the line's rise, delta h, across the span of your reciprocal radii, delta (1/r), divided by that span, and because the slope equals 2 gamma over (rho g), the extracted tension is gamma equal to the slope times rho times g divided by 2, with the slope converted from mm2 to m2 by multiplying by ten to the minus six, and the stated density of your liquid and g equal to 9.81 printed with their numbers in the panel. Your extracted gamma is compared with the accepted value for your liquid, and your score is 100 minus the percentage error. The gates are stated and honest: no recording while the clamp is raised, because the tube ends sit above the surface and there is no rise at all to read; no extraction before five rows at different radii for one liquid, because the slope needs the span of all five reciprocal radii; and a row you recorded and then re-measured is replaced, not duplicated.",
        watch:"Common mistakes: reading at the top of the meniscus or at its edge instead of its bottom, for the honest reading is at the bottom of the concave meniscus at eye level. Reading the height from a liquid surface other than the reservoir surface at which the ruler's zero stands. Recording before lowering the clamp, or after raising it again, for without immersion there is no rise. Mixing liquids up when switching the cell in the middle of the work, for every liquid keeps its own preserved rows, graph and extraction. Thinking the graph line must pass exactly through the origin: the best fit line here is free, because small reading errors at the wide tubes with their short rises shift it slightly, and the slope alone is what carries gamma. And deleting rows from the table until the five row gate falls after it was complete."
      }
    }
  }
});

/* ---------- Exp 7 F1 bench builder ---------- */
function buildCap2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.clampDown===undefined)b.clampDown=false;
  if(b.sel===undefined)b.sel="liq";
  if(b.tblOpen===undefined)b.tblOpen=false;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="cap2State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="cap2Scene" dir="ltr" tabindex="0" style="margin-top:6px" aria-label="${T("مساحة عمل تجربة الصعود الشعري: المس خلية السائل على وحدة القياس لتبديل السائل، والمس برغي المشبك على الحامل لإنزال الأنابيب أو رفعها، والمس أي أنبوب لاختياره، والمس وسادة التسجيل لختم صفّه، والأسهم تنقّل الاختيار بين التحكمات واليمين واليسار يبدّلان السائل أو الأنبوب المختار","The capillary rise workspace: touch a liquid cell on the measurement unit to change the liquid, touch the clamp screw on the stand to lower or raise the tubes, touch any tube to select it, touch the record pad to stamp its row, and the arrow keys move the selection between the controls, with right and left changing the selected liquid or tube")}"><svg id="cap2Svg" viewBox="0 0 ${CAP2.GEO.W} ${CAP2.GEO.H}" style="touch-action:none" role="img" aria-label="${T("منصة صعود شعري واقعية: حوض سائل فيه خمسة أنابيب شعرية في مشبك على حامل ببرغي، ومسطرة ملليمترية صفرها عند سطح السائل وشريط مقياس مكبّر، ووحدة قياس مرسومة فيها خلايا السوائل الثلاث ووسادة تسجيل","A realistic capillary rise bench: a liquid reservoir with five capillary tubes in a clamp on a stand with a screw, a millimetre ruler with its zero at the liquid surface and a magnified scale strip, and a drawn measurement unit with the three liquid cells and a record pad")}"></svg></div>
   <div id="cap2Read" style="margin-top:6px"></div>
   <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
     <button type="button" class="btn ghost" id="cap2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="cap2RecBtn" style="flex:1;min-height:52px;min-width:150px">${T("تسجيل الصف","Record row")}</button>
   </div>
   <p class="small lab-hint" id="cap2Hint"></p>
   <div id="cap2TblPanel" style="display:none"></div>
   <div id="cap2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#cap2Hint");
  const svg=q("#cap2Svg");
  const paintScene=()=>{
    if(svg)svg.innerHTML=cap2SceneInner(session);
    const L=CAP2_LIQUIDS[b.liq];
    const doneN=new Set(session.rows.filter(r=>r.liq===b.liq).map(r=>r.r)).size;
    const st=q("#cap2State");
    if(st)st.textContent=session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("السائل: ","Liquid: ")+(LANG==="en"?L.en:L.ar)+T(" · كثافته المعلنة "," · its stated density ")+"ρ = "+L.rho+" kg/m³"+T(" · الأنبوب المختار نصف قطره "," · the selected tube has radius ")+"r = "+LAB_CAP_RADII[b.tube].toFixed(2)+" mm"+T(" · المشبك: "," · clamp: ")+(b.clampDown?T("منخفض، والأنابيب في السائل","lowered, the tubes are in the liquid"):T("مرفوع، والأنابيب خارج السائل","raised, the tubes are out of the liquid"))+T(" · سجلت "," · recorded ")+doneN+T(" من "," of ")+"5"+T(" أنابيب لهذا السائل"," tubes for this liquid");
    const rd=q("#cap2Read");
    if(rd){
      rd.innerHTML=session.finished?`<p class="small" style="text-align:center;margin:0">${T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")}</p>`
      :!b.clampDown?`<p class="small" style="text-align:center;margin:0">${T("المشبك مرفوع والأنابيب خارج السائل: المس برغي المشبك الدائري على عمود الحامل لإنزال الأنابيب في السائل، فمن دون الغمر لا يوجد صعود يمكن قراءته.","The clamp is raised and the tubes are out of the liquid: touch the round clamp screw knob on the stand rod to lower the tubes into the liquid, for without immersion there is no rise to read.")}</p>`
      :`<p class="small" style="text-align:center;margin:0">${T("اختر أنبوبًا بلمسه، واقرأ ارتفاع صعوده عند أسفل المنحنى الهلالي على المسطرة أو على شريطها المكبّر، ثم المس وسادة التسجيل فتُختم قراءتك الواقفة لأقرب ملليمتر.","Choose a tube by touching it, read its rise at the bottom of the meniscus on the ruler or on its magnified strip, then touch the record pad and your standing reading is stamped to the nearest millimetre.")}</p>`;
    }
    const tb=q("#cap2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
  };
  const paint=()=>{paintScene();paintCap2Data(session);};
  session._cap2Paint=paint;
  const setLiq=k=>{
    if(session.finished||b.liq===k)return;
    b.liq=k;
    hint.textContent=T("بدّلت السائل إلى ","You changed the liquid to ")+(LANG==="en"?CAP2_LIQUIDS[k].en:CAP2_LIQUIDS[k].ar)+T(": تغيّرت ارتفاعات الأنابيب كلها، وصفوف كل سائل محفوظة على حدة كما تركتها.",": the heights in all the tubes have changed, and the rows of every liquid are preserved separately, exactly as you left them.");
    paint();
  };
  const toggleClamp=()=>{
    if(session.finished)return;
    b.clampDown=!b.clampDown;
    hint.textContent=b.clampDown?T("أُنزل المشبك: دخلت أطراف الأنابيب في السائل وظهر الصعود الشعري في كل أنبوب، ويمكنك القراءة والتسجيل كالمعتاد.","The clamp is lowered: the tube ends are in the liquid and the capillary rise has appeared in every tube, and you can read and record as usual."):T("رُفع المشبك: خرجت أطراف الأنابيب من السائل واختفى الصعود، والتسجيل متوقف حتى تنزل المشبك من جديد.","The clamp is raised: the tube ends are out of the liquid and the rises have vanished, and recording is paused until you lower the clamp again.");
    paintScene();
  };
  const record=()=>{
    if(session.finished)return;
    if(!b.clampDown){hint.textContent=T("المشبك مرفوع والأنابيب خارج السائل: أنزلها أولًا بلمس برغي المشبك على الحامل، فما دامت الأطراف فوق السطح فلا يوجد صعود شعري يمكن قراءته ولا يمكن تسجيل أي صف.","The clamp is raised and the tubes are out of the liquid: lower them first by touching the clamp screw on the stand, because while the ends sit above the surface there is no capillary rise to read and no row can be recorded.");return;}
    const r=LAB_CAP_RADII[b.tube],h=cap2DispH(b.liq,r);
    const row={liq:b.liq,r:r,h:h,inv:1/r};
    const ix=session.rows.findIndex(rw=>rw.liq===row.liq&&rw.r===row.r);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    hint.textContent=T("سُجل الصف في الجدول: ","The row is recorded in the table: ")+(LANG==="en"?CAP2_LIQUIDS[b.liq].en:CAP2_LIQUIDS[b.liq].ar)+", r = "+r.toFixed(2)+" mm, h = "+h+" mm"+T(" كما وقف أسفل الهلال على المسطرة. اختر الأنبوب التالي واقرأ ارتفاعه.",", exactly as the bottom of the meniscus stood on the ruler. Choose the next tube and read its height.");
    paint();
  };
  session._cap2Record=record;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#cap2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#cap2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  q("#cap2RecBtn").onclick=()=>{b.sel="rec";record();};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through the
     letterbox aware transform. Every tap acts at pointerdown
     itself: a liquid cell switches the liquid, the clamp screw
     toggles the clamp, a tube selects itself, the record pad
     stamps the standing reading. Hit areas cover the whole
     drawing of each control. */
  const G=CAP2.GEO;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/G.W,r.height/G.H);
    const ox=(r.width-G.W*sc)/2,oy=(r.height-G.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,x0,y0,x1,y1)=>p.x>=x0&&p.x<=x1&&p.y>=y0&&p.y<=y1;
  if(svg){
    svg.addEventListener("pointerdown",e=>{
      if(session.finished)return;
      const p=svgPt(e);
      const RP=G.RPAD;
      if(inRect(p,RP.x,RP.y,RP.x+RP.w,RP.y+RP.h)){b.sel="rec";record();e.preventDefault();return;}
      const CELL=G.CELL;
      for(let i=0;i<CAP2_KEYS.length;i++){
        const cx0=CELL.x0+i*(CELL.w+CELL.gap);
        if(inRect(p,cx0,CELL.y,cx0+CELL.w,CELL.y+CELL.h)){b.sel="liq";setLiq(CAP2_KEYS[i]);e.preventDefault();return;}
      }
      const ky=G.BAR_Y+(b.clampDown?0:G.BAR_DY);
      if(inRect(p,G.ROD_X-34,ky-32,G.ROD_X+34,ky+32)){b.sel="clamp";toggleClamp();e.preventDefault();paintScene();return;}
      const dy=b.clampDown?0:G.TUBE_DY;
      for(let i=0;i<LAB_CAP_RADII.length;i++){
        const cx=G.TUBE_CX(i);
        if(inRect(p,cx-19,28,cx+19,52)){b.sel="tube";b.tube=i;e.preventDefault();paintScene();return;}
        if(inRect(p,cx-16,G.TUBE_TOP+dy-6,cx+16,G.TUBE_BOT+dy+6)){b.sel="tube";b.tube=i;e.preventDefault();paintScene();return;}
      }
    });
  }
  const sceneBox=q("#cap2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const order=["liq","tube","clamp","rec"];
    let ix=order.indexOf(b.sel);if(ix<0)ix=0;
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();b.sel=order[(ix+(e.key==="ArrowDown"?1:-1)+order.length)%order.length];paintScene();return;}
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      const d=e.key==="ArrowRight"?1:-1;
      if(b.sel==="liq"){const li=(CAP2_KEYS.indexOf(b.liq)+d+CAP2_KEYS.length)%CAP2_KEYS.length;setLiq(CAP2_KEYS[li]);}
      else if(b.sel==="tube"){b.tube=(b.tube+d+LAB_CAP_RADII.length)%LAB_CAP_RADII.length;paintScene();}
      else{b.sel=order[(ix+d+order.length)%order.length];paintScene();}
      return;
    }
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.sel==="clamp")toggleClamp();
      else if(b.sel==="rec")record();
      paintScene();
    }
  });
  paint();
}

/* ---------- Exp 7 F1 readings table, graph and extraction ---------- */
function paintCap2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#cap2TblPanel"),pG=stage.querySelector("#cap2Data");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  /* ----- readings table (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: أنصاف أقطار الأنابيب الخمسة ","The stated bench constants: the radii of the five tubes are ")}<b dir="ltr">0.30, 0.45, 0.60, 0.80, 1.10 mm</b>${T("، وكثافات السوائل المعلنة: الماء "," , and the stated liquid densities: water ")}<b dir="ltr">1000</b>${T(" والإيثانول "," , ethanol ")}<b dir="ltr">789</b>${T(" والجلسرين "," and glycerol ")}<b dir="ltr">1260 kg/m³</b>${T("، ومسطرة أصغر تدريج فيها "," , a ruler of least count ")}<b dir="ltr">1 mm</b>${T(" صفرها عند سطح السائل في الحوض، وg تساوي "," with its zero at the liquid surface in the reservoir, and g equal to ")}<b dir="ltr">9.81 m/s²</b>${T(". كل ارتفاع في الجدول مختوم من أسفل المنحنى الهلالي كما وقف على المسطرة، ولكل سائل صفوفه المحفوظة على حدة."," . Every height in the table is stamped from the bottom of the meniscus exactly as it stood on the ruler, and every liquid keeps its own preserved rows.")}</p>`;
  if(rows.length){
    th+=`<table class="tt"><thead><tr><th>${T("السائل","Liquid")}</th><th>${T("نصف القطر r (مم)","Radius r (mm)")}</th><th>${T("الارتفاع h (مم)","Height h (mm)")}</th><th dir="ltr">1/r (mm⁻¹)</th><th></th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${LANG==="en"?CAP2_LIQUIDS[r.liq].en:CAP2_LIQUIDS[r.liq].ar}</td><td dir="ltr">${(+r.r).toFixed(2)}</td><td dir="ltr">${(+r.h).toFixed(0)}</td><td dir="ltr">${(+r.inv).toFixed(3)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-dcap2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد: اختر سائلك، وأنزل المشبك بلمس برغيه، واختر أنبوبًا بلمسه واقرأ ارتفاعه على المسطرة وشريطها المكبّر، ثم سجّل صفّه من وسادة التسجيل، وكرر مع الأنابيب الخمسة.","No rows yet: choose your liquid, lower the clamp by touching its screw, choose a tube by touching it and read its height on the ruler and its magnified strip, then record its row from the record pad, and repeat with the five tubes.")}</p>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-dcap2]").forEach(bt=>bt.onclick=()=>{session.rows.splice(+bt.dataset.dcap2,1);if(session._cap2Paint)session._cap2Paint();else paintCap2Data(session);});
  /* ----- graph and extraction (below the workspace) ----- */
  let out=`<h3 style="margin:12px 0 4px">${T("التوتر السطحي هو ميل خط الارتفاع ضد مقلوب نصف القطر في الكثافة في g على 2","The surface tension is the slope of the line of height against reciprocal radius, times the density times g over 2")}</h3>`;
  const liqs=CAP2_KEYS.filter(lk=>rows.some(r=>r.liq===lk));
  if(!liqs.length){
    out+=`<p class="small" style="margin:6px 0 0">${T("سجّل صفوفك الأولى من مساحة العمل: اختر سائلًا وأنزل المشبك واقرأ ارتفاع كل أنبوب على المسطرة وسجّله، فلكل سائل رسمه واستخراجه الخاص بعد اكتمال أنابيبه الخمسة.","Record your first rows from the workspace: choose a liquid, lower the clamp, read the height of every tube on the ruler and record it, for every liquid has its own graph and extraction once its five tubes are complete.")}</p>`;
    pG.innerHTML=out;
    return;
  }
  if(!b.gLiq||liqs.indexOf(b.gLiq)<0){
    let best=liqs[0],bn=0;
    liqs.forEach(lk=>{const c=new Set(rows.filter(r=>r.liq===lk).map(r=>r.r)).size;if(c>bn){bn=c;best=lk;}});
    b.gLiq=best;
  }
  out+=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">${liqs.map(lk=>`<button type="button" class="btn sm ${lk===b.gLiq?"amber":"ghost"}" data-gliq2="${lk}">${LANG==="en"?CAP2_LIQUIDS[lk].en:CAP2_LIQUIDS[lk].ar} (${new Set(rows.filter(r=>r.liq===lk).map(r=>r.r)).size})</button>`).join("")}</div>`;
  const L=CAP2_LIQUIDS[b.gLiq];
  const rs=rows.filter(r=>r.liq===b.gLiq);
  const distinct=new Set(rs.map(r=>r.r)).size;
  if(distinct<5){
    out+=`<p class="small" style="margin:6px 0 0">${T("سجّل صفوفًا عند ","Record rows at ")}${AR(5)}${T(" أنصاف أقطار مختلفة لسائل واحد لفتح الرسم والاستخراج. سائلك المختار له الآن "," different radii for one liquid to unlock the graph and extraction. Your selected liquid currently has ")}${AR(distinct)}${T(" من "," of ")}${AR(5)}${T(".",".")}</p>`;
    pG.innerHTML=out;
    pG.querySelectorAll("button[data-gliq2]").forEach(x=>{x.onclick=()=>{b.gLiq=x.dataset.gliq2;paintCap2Data(session);};});
    return;
  }
  const frs=rs.map(r=>({x:r.inv,y:r.h}));
  const fit=labFit(frs,"x","y");
  if(!fit||!(fit.slope>0)){
    out+=`<p class="small" style="margin:6px 0 0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    pG.innerHTML=out;
    pG.querySelectorAll("button[data-gliq2]").forEach(x=>{x.onclick=()=>{b.gLiq=x.dataset.gliq2;paintCap2Data(session);};});
    return;
  }
  const slope=fit.slope,inter=fit.inter;
  const gamma=slope*1e-6*L.rho*9.81/2,acc=L.gamma;
  const xs=frs.map(p=>p.x),xLo=Math.min.apply(null,xs),xHi=Math.max.apply(null,xs);
  const dInv=xHi-xLo,dH=slope*dInv;
  const pctErr=Math.abs(gamma-acc)/acc*100;
  const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
  out+=`<p class="small" style="margin:6px 0 0">${T("رسمك من قراءاتك أنت: ارتفاع الصعود h مقابل مقلوب نصف القطر 1/r لصفوف ","Your graph, from your own readings: the rise height h against the reciprocal radius 1/r for your ")}${LANG==="en"?L.en:L.ar}${T("، مع خط أفضل مطابقة بالمربعات الصغرى."," rows, with a least squares best fit line.")}</p>`;
  out+=labPlot12(frs,{prefix:"cap2G",aria:T("رسم ارتفاع الصعود مقابل مقلوب نصف القطر مع خط أفضل مطابقة","Scatter graph of rise height against the reciprocal of the radius with the best fit line"),xTitle:"1/r (mm⁻¹)",yTitle:T("ارتفاع الصعود h (مم)","Rise height h (mm)"),fit:{slope:slope,inter:inter},zeroX:true,zeroY:true,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(0)});
  out+=`<p class="lab-eq" dir="ltr">h = ${slope.toFixed(2)} · (1/r) ${inter<0?"-":"+"} ${Math.abs(inter).toFixed(2)}</p>`;
  out+=`<div class="lab-extract">
   <div class="lab-xrow"><span>${T("تغيّر ارتفاع خطك على مدى مقلوبات أنصاف أقطارك Δh","Change of your line's rise across your reciprocal radii, Δh")}</span><b dir="ltr">${dH.toFixed(2)} mm</b></div>
   <div class="lab-xrow"><span>${T("مدى مقلوبات أنصاف أقطارك Δ(1/r)","Span of your reciprocal radii, Δ(1/r)")}</span><b dir="ltr">${dInv.toFixed(3)} mm⁻¹</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = Δh ÷ Δ(1/r)","Slope of the best fit line = Δh ÷ Δ(1/r)")}</span><b dir="ltr">${dH.toFixed(2)} ÷ ${dInv.toFixed(3)} = ${slope.toFixed(2)} mm²</b></div>
   <div class="lab-xrow"><span>${T("التوتر السطحي γ الذي استخرجته","Your extracted surface tension γ")}</span><b dir="ltr">${gamma.toFixed(4)} N/m</b></div>
   <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">γ = slope × ρ × g / 2 = ${slope.toFixed(2)}×10⁻⁶ m² × ${L.rho} kg/m³ × 9.81 m/s² / 2</p>
   <div class="lab-xrow"><span>${T("القيمة المقبولة","Accepted value")}</span><b dir="ltr">${acc.toFixed(4)} N/m</b></div>
   <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="cap2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  pG.querySelectorAll("button[data-gliq2]").forEach(x=>{x.onclick=()=>{b.gLiq=x.dataset.gliq2;paintCap2Data(session);};});
  const fb=pG.querySelector("#cap2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const ln=LANG==="en"?L.en:L.ar;
    try{window.LAB_REPORT={n:7,rows:rs.map(r=>[r.liq,+r.r,+r.h,+r.inv.toFixed(3)]),cols:{a:["السائل","Liquid"],b:["نصف القطر r (mm)","Radius r (mm)"],c:["الارتفاع h (mm)","Height h (mm)"],d:["مقلوب نصف القطر (mm⁻¹)","Reciprocal radius (mm⁻¹)"]},meta:{liq:b.gLiq,rho:L.rho,slope:+slope.toFixed(2)},graph:{pts:frs.map(p=>[+p.x.toFixed(3),p.y])},result:{sym:"γ",value:+gamma.toFixed(4),unit:"N/m",accepted:acc,errPct:pctErr}};}catch(e){}
    const explain=T(
      "قست التوتر السطحي بالصعود الشعري بنفسك: اخترت سائل "+ln+" من خلايا وحدة القياس، وأنزلت الأنابيب في السائل بلمس برغي المشبك، وقرأت ارتفاع الصعود في كل أنبوب عند أسفل المنحنى الهلالي على المسطرة المرسومة وشريطها المكبّر، فسُجلت قراءاتك كما وقفت. رسمت h مقابل مقلوب نصف القطر 1/r من صفوفك أنت، فجاء ميل خط أفضل مطابقة "+slope.toFixed(2)+" مم². ولأن الميل يساوي 2γ مقسومة على (ρg) وكثافة "+ln+" المعلنة تساوي "+L.rho+" كجم/م³، استخرجت التوتر السطحي مساويًا "+gamma.toFixed(4)+" نيوتن/م، مقابل القيمة المقبولة "+acc.toFixed(4)+" نيوتن/م، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. دقة قراءة أسفل المنحنى الهلالي لكل عمود، واستخدام الأنابيب الخمسة كلها بأنصاف أقطارها المختلفة، هما ما يجعلان الميل المستخرج دقيقًا.",
      "You measured surface tension by capillary rise yourself: you chose the liquid "+ln+" from the cells of the measurement unit, lowered the tubes into the liquid by touching the clamp screw, and read the rise height in every tube at the bottom of the meniscus on the drawn ruler and its magnified strip, and your readings were recorded exactly as they stood. You plotted h against the reciprocal of the radius, 1/r, from your own rows, and the slope of the best fit line came out as "+slope.toFixed(2)+" mm². Because the slope equals 2 gamma divided by (rho g), and the stated density of "+ln+" is "+L.rho+" kg/m3, you extracted the surface tension as "+gamma.toFixed(4)+" N/m, against the accepted value of "+acc.toFixed(4)+" N/m, a percentage error of "+pctErr.toFixed(1)+"%. Reading the bottom of the meniscus of every column precisely, and using all five tubes at their different radii, are what make the extracted slope accurate.");
    completeExp(session.exp,score,explain);
    if(session._cap2Paint)session._cap2Paint();
  };
}
LAB_BENCH_BUILDERS[7]=buildCap2Bench;
/* ---------------- Experiment 8: Stokes falling ball ---------------- */
/* VISC2.GEO is this bench's single source of truth for every
   measurement-geometry value: the scene drawing, the pointer
   hit tests, the mark map, the micrometer map and the watch all
   read it, and every physical value is read from the shipped
   LAB_VISC, viscVel, viscEta and viscSlope, so a reading the
   learner takes by eye from the drawing is the value the record
   pad stamps (the standing displayed values: the micrometer's
   standing diameter, exact on its 0.01 mm graduations, and the
   drawn stopwatch's standing time truncated to centiseconds
   exactly as displayed). One time base governs the fall and the
   watch: the loop advances both from the same clock anchors, so
   the falling ball and the instrument that times it can never
   disagree. Physics stays at full internal precision; only the
   displays quantise, per the instruments' resolutions. */
const VISC2={
  GEO:{W:800,H:540,
    CX:215,CYL_L:152,CYL_R:278,Y0:64,PPM:700,END_M:0.56,
    BENCH_Y:500,
    TRAY:{x0:308,y:10,w:62,h:44,gap:8},
    CONSOLE:{x:452,y:64,w:332,h:436},
    MICRO:{ax:486,axisY:152,px:11},
    WATCH:{x:476,y:228,w:284,h:52},
    WPAD:{x:476,y:296,w:284,h:40},
    DPAD:{x:476,y:348,w:284,h:40},
    RPAD:{x:476,y:400,w:284,h:40}
  }
};
function visc2Y(m){return VISC2.GEO.Y0+m*VISC2.GEO.PPM;}
function visc2ClockTxt(s){
  const cs=Math.max(0,Math.floor(s*100));
  const m=Math.floor(cs/6000),ss=Math.floor(cs/100)%60,c=cs%100;
  return String(m).padStart(2,"0")+":"+String(ss).padStart(2,"0")+"."+String(c).padStart(2,"0");
}
function visc2WatchSec(b){return b.watchAcc+(b.watchOn?(performance.now()-b.watchT0)/1000:0);}
/* The drawn micrometer, reading the selected ball where it sits
   between the anvil and the spindle: sleeve millimetre marks
   above the datum line and half millimetre marks below it,
   thimble with 50 divisions (least count 0.01 mm). The thimble
   edge uncovers exactly the sleeve reading of the diameter, and
   the thimble division on the datum line is its hundredths part,
   all computed from the one stated diameter. */
function visc2MicroSVG(d){
  const M=VISC2.GEO.MICRO,px=M.px,axY=M.axisY;
  const exposed=Math.floor(d*2)/2,cur=Math.round((d-exposed)*100);
  const tipX=M.ax+d*px,edgeX=tipX+40,zeroX=edgeX-exposed*px;
  let sl="",th="";
  for(let m=0;m<=6;m++){
    const x=zeroX+m*px;
    if(x<=edgeX+0.5)sl+=`<line class="ins-tick-l" x1="${x.toFixed(1)}" y1="${axY}" x2="${x.toFixed(1)}" y2="${axY-12}"/><text class="ins-num-sm" x="${x.toFixed(1)}" y="${axY-17}" text-anchor="middle">${m}</text>`;
    const xh=zeroX+(m+0.5)*px;
    if(m<6&&xh<=edgeX+0.5)sl+=`<line class="ins-tick" x1="${xh.toFixed(1)}" y1="${axY}" x2="${xh.toFixed(1)}" y2="${axY+10}"/>`;
  }
  for(let o=-6;o<=6;o++){
    const dv=((cur+o)%50+50)%50,y=axY+o*5.6,len=dv%5===0?20:12;
    th+=`<line class="ins-tick" x1="${(edgeX+3).toFixed(1)}" y1="${y.toFixed(1)}" x2="${(edgeX+3+len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
    if(dv%5===0)th+=`<text class="ins-num-sm" x="${(edgeX+27).toFixed(1)}" y="${(y+3.5).toFixed(1)}">${dv}</text>`;
  }
  const br=d*px/2;
  return `<text class="ins-num-sm" x="618" y="102" text-anchor="middle">${T("الميكرومتر","MICROMETER")}</text>
   <rect class="ins-metal" x="${M.ax-16}" y="${axY-24}" width="16" height="48"/>
   <circle cx="${(M.ax+tipX)/2}" cy="${axY}" r="${br.toFixed(1)}" fill="url(#visc2BallG)" stroke="#3c4349" stroke-width="1.1"/>
   <circle cx="${((M.ax+tipX)/2-br*0.34).toFixed(1)}" cy="${(axY-br*0.38).toFixed(1)}" r="${(br*0.30).toFixed(1)}" fill="#ffffff" opacity=".85"/>
   <rect class="ins-metal" x="${tipX.toFixed(1)}" y="${axY-6}" width="${(edgeX+4-tipX).toFixed(1)}" height="12"/>
   <rect class="ins-plate" x="${(zeroX-14).toFixed(1)}" y="${axY-13}" width="${(edgeX-zeroX+18).toFixed(1)}" height="26"/>
   <line class="ins-datum" x1="${(zeroX-8).toFixed(1)}" y1="${axY}" x2="${edgeX.toFixed(1)}" y2="${axY}"/>
   ${sl}
   <rect class="ins-thimble" x="${edgeX.toFixed(1)}" y="${axY-38}" width="118" height="76"/>
   <rect class="pp-shade" x="${edgeX.toFixed(1)}" y="${axY-38}" width="118" height="8"/>
   <line class="ins-datum" x1="${edgeX.toFixed(1)}" y1="${axY-38}" x2="${edgeX.toFixed(1)}" y2="${axY+38}"/>
   ${th}
   <rect class="ins-metal" x="${(edgeX+118).toFixed(1)}" y="${axY-12}" width="16" height="24" rx="3"/>
   <text class="ins-lc" x="618" y="204" text-anchor="middle">LC = 0.01 mm</text>`;
}
function visc2SelRect(session){
  const b=session.bench;if(session.finished)return "";
  const G=VISC2.GEO,dash=`fill="none" stroke="var(--teal-d)" stroke-width="2.2" stroke-dasharray="7 5" rx="8"`;
  if(b.sel==="ball"){const T2=G.TRAY;return `<rect x="${T2.x0+b.ball*(T2.w+T2.gap)-3}" y="${T2.y-3}" width="${T2.w+6}" height="${T2.h+6}" ${dash}/>`;}
  if(b.sel==="cap"){return b.capped?`<rect x="132" y="6" width="166" height="56" ${dash}/>`:`<rect x="4" y="444" width="124" height="48" ${dash}/>`;}
  if(b.sel==="watch"){const P=G.WPAD;return `<rect x="${P.x-3}" y="${P.y-3}" width="${P.w+6}" height="${P.h+6}" ${dash}/>`;}
  if(b.sel==="drop"){const P=G.DPAD;return `<rect x="${P.x-3}" y="${P.y-3}" width="${P.w+6}" height="${P.h+6}" ${dash}/>`;}
  if(b.sel==="rec"){const P=G.RPAD;return `<rect x="${P.x-3}" y="${P.y-3}" width="${P.w+6}" height="${P.h+6}" ${dash}/>`;}
  return "";
}
function visc2SceneInner(session){
  const b=session.bench,G=VISC2.GEO;
  const yTop=visc2Y(LAB_VISC.entryM),yBot=visc2Y(LAB_VISC.entryM+LAB_VISC.fallM),yEnd=visc2Y(0.58);
  const d=LAB_VISC.ballsD[b.ball],br=Math.max(4,d*1.7);
  const by=visc2Y(b.ballPos||0);
  const showBall=!b.capped||b.falling||(b.ballPos||0)>0;
  let inner=`<defs>
    <linearGradient id="visc2OilG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2d47e"/><stop offset=".45" stop-color="#e7b84e"/><stop offset="1" stop-color="#cf8f22"/></linearGradient>
    <radialGradient id="visc2BallG" cx=".35" cy=".3" r=".95"><stop offset="0" stop-color="#f7f9fa"/><stop offset=".35" stop-color="#c3cbd1"/><stop offset=".72" stop-color="#79838b"/><stop offset="1" stop-color="#454d53"/></radialGradient>
    <linearGradient id="visc2SteelG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9cfd4"/><stop offset="1" stop-color="#78828a"/></linearGradient>
   </defs>`;
  inner+=`<text class="ins-num-sm" x="20" y="24">${T("لزوجة زيت الخروع بطريقة ستوكس","Viscosity of castor oil by Stokes' method")}</text>`;
  /* ball tray: the four stated balls, tap one to select it */
  const TR=G.TRAY;
  LAB_VISC.ballsD.forEach((dd,i)=>{
    const cx0=TR.x0+i*(TR.w+TR.gap),on=i===b.ball,bcx=cx0+17,bcr=4+dd*1.1;
    inner+=`<g><rect x="${cx0}" y="${TR.y}" width="${TR.w}" height="${TR.h}" rx="10" fill="var(--surface)" stroke="${on?"var(--amber)":"var(--line)"}" stroke-width="${on?2.4:1.2}"/>
     <circle cx="${bcx}" cy="${TR.y+TR.h/2}" r="${bcr.toFixed(1)}" fill="url(#visc2BallG)" stroke="#3c4349" stroke-width="1"/>
     <circle cx="${(bcx-bcr*0.34).toFixed(1)}" cy="${(TR.y+TR.h/2-bcr*0.38).toFixed(1)}" r="${(bcr*0.30).toFixed(1)}" fill="#ffffff" opacity=".85"/>
     <text class="ins-num-sm" x="${cx0+42}" y="${TR.y+TR.h/2+3.5}" text-anchor="middle" ${on?`style="fill:var(--amber);font-weight:700"`:""}>${dd.toFixed(1)}</text></g>`;
  });
  inner+=`<text class="ins-lc" x="${TR.x0}" y="${TR.y+TR.h+13}">${T("صينية الكرات (القطر المعلن mm): المس كرة لاختيارها","Ball tray (stated diameter, mm): tap a ball to select it")}</text>`;
  /* bench and stand */
  inner+=`<ellipse cx="215" cy="${G.BENCH_Y+3}" rx="120" ry="4.5" fill="#000" opacity=".10"/>`;
  inner+=`<rect class="pp-bench" x="8" y="${G.BENCH_Y}" width="424" height="7"/><rect class="pp-benchfront" x="8" y="${G.BENCH_Y+7}" width="424" height="9"/>`;
  inner+=`<rect x="115" y="30" width="6" height="456" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1"/>`;
  inner+=`<rect x="115" y="47" width="42" height="7" rx="3" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1"/>`;
  inner+=`<circle cx="118" cy="50.5" r="3.6" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.1"/>`;
  inner+=`<rect x="143" y="486" width="144" height="10" rx="3" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1.1"/>`;
  /* oil and cylinder */
  inner+=`<path d="M${G.CYL_L} ${G.Y0} L${G.CYL_L} ${(yEnd-2).toFixed(0)} Q${G.CYL_L} ${(yEnd+8).toFixed(0)} 166 ${(yEnd+8).toFixed(0)} L264 ${(yEnd+8).toFixed(0)} Q${G.CYL_R} ${(yEnd+8).toFixed(0)} ${G.CYL_R} ${(yEnd-2).toFixed(0)} L${G.CYL_R} ${G.Y0} Z" fill="url(#visc2OilG)" opacity=".52"/>`;
  inner+=`<ellipse cx="${G.CX}" cy="${G.Y0}" rx="59" ry="4.5" fill="#f8e3a1" opacity=".75"/>`;
  inner+=`<path d="M156 ${G.Y0} Q${G.CX} ${(G.Y0+5).toFixed(0)} 274 ${G.Y0}" fill="none" stroke="#b97e14" stroke-width="1.2" opacity=".7"/>`;
  if(showBall)inner+=`<g id="visc2Ball" transform="translate(${G.CX} ${by.toFixed(1)})"><circle r="${br.toFixed(1)}" fill="url(#visc2BallG)" stroke="#3c4349" stroke-width="1.1"/><circle cx="${(-br*0.34).toFixed(1)}" cy="${(-br*0.38).toFixed(1)}" r="${(br*0.30).toFixed(1)}" fill="#ffffff" opacity=".85"/><circle cx="${(br*0.30).toFixed(1)}" cy="${(br*0.34).toFixed(1)}" r="${(br*0.16).toFixed(1)}" fill="#ffffff" opacity=".18"/></g>`;
  inner+=`<path d="M${G.CYL_L} ${G.Y0} L${G.CYL_L} ${(yEnd-2).toFixed(0)} Q${G.CYL_L} ${(yEnd+8).toFixed(0)} 166 ${(yEnd+8).toFixed(0)} L264 ${(yEnd+8).toFixed(0)} Q${G.CYL_R} ${(yEnd+8).toFixed(0)} ${G.CYL_R} ${(yEnd-2).toFixed(0)} L${G.CYL_R} ${G.Y0} Z" fill="url(#visc2OilG)" opacity=".16"/>`;
  inner+=`<rect x="140" y="${(yTop-3).toFixed(0)}" width="150" height="6" fill="var(--red)" opacity=".55"/>`;
  inner+=`<rect x="140" y="${(yBot-3).toFixed(0)}" width="150" height="6" fill="var(--red)" opacity=".55"/>`;
  inner+=`<path class="ins-glass" d="M${G.CYL_L-4} ${G.Y0-14} L${G.CYL_L-4} ${yEnd.toFixed(0)} Q${G.CYL_L-4} ${(yEnd+12).toFixed(0)} 166 ${(yEnd+12).toFixed(0)} L264 ${(yEnd+12).toFixed(0)} Q${G.CYL_R+4} ${(yEnd+12).toFixed(0)} ${G.CYL_R+4} ${yEnd.toFixed(0)} L${G.CYL_R+4} ${G.Y0-14}"/>`;
  inner+=`<ellipse cx="${G.CX}" cy="${G.Y0-14}" rx="66" ry="5.5" fill="var(--surface)" fill-opacity=".35" stroke="var(--muted)" stroke-width="1.6"/>`;
  inner+=`<rect class="pp-glass" x="158" y="70" width="7" height="${(yEnd-104).toFixed(0)}" rx="3.5"/>`;
  inner+=`<line class="ins-datum" x1="118" y1="${yTop.toFixed(0)}" x2="296" y2="${yTop.toFixed(0)}" style="stroke:var(--red);stroke-width:2"/>`;
  inner+=`<line class="ins-datum" x1="118" y1="${yBot.toFixed(0)}" x2="296" y2="${yBot.toFixed(0)}" style="stroke:var(--red);stroke-width:2"/>`;
  inner+=`<text class="ins-num-sm" x="302" y="${(yTop+3).toFixed(0)}">${T("العلامة العليا","Upper mark")}</text>`;
  inner+=`<text class="ins-num-sm" x="302" y="${(yBot+3).toFixed(0)}">${T("العلامة السفلى","Lower mark")}</text>`;
  inner+=`<line class="ins-datum" x1="136" y1="${yTop.toFixed(0)}" x2="136" y2="${yBot.toFixed(0)}" opacity=".6"/>`;
  inner+=`<line class="ins-datum" x1="131" y1="${yTop.toFixed(0)}" x2="141" y2="${yTop.toFixed(0)}" opacity=".6"/>`;
  inner+=`<line class="ins-datum" x1="131" y1="${yBot.toFixed(0)}" x2="141" y2="${yBot.toFixed(0)}" opacity=".6"/>`;
  inner+=`<text class="ins-num-sm" transform="rotate(-90 128 ${(((yTop+yBot)/2)).toFixed(0)})" x="128" y="${(((yTop+yBot)/2)).toFixed(0)}" text-anchor="middle">0.40 m</text>`;
  inner+=`<g><circle cx="330" cy="492" r="7" fill="url(#visc2BallG)" stroke="#3c4349" stroke-width="1"/><circle cx="327.6" cy="489.4" r="2.1" fill="#ffffff" opacity=".85"/><circle cx="352" cy="495" r="5" fill="url(#visc2BallG)" stroke="#3c4349" stroke-width="1"/><circle cx="350.3" cy="493.1" r="1.5" fill="#ffffff" opacity=".85"/></g>`;
  /* the cap: on the rim, or resting on the bench */
  if(b.capped){
    inner+=`<g><rect x="146" y="36" width="138" height="15" rx="3" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <ellipse cx="${G.CX}" cy="36" rx="69" ry="6" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <rect x="207" y="23" width="16" height="7" rx="2.5" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1"/>
    <circle cx="${G.CX}" cy="19" r="6.5" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <circle cx="212.8" cy="16.8" r="1.9" fill="#ffffff" opacity=".8"/>
    <line x1="152" y1="44" x2="278" y2="44" stroke="#ffffff" stroke-width="1.4" opacity=".35"/></g>`;
  }else{
    inner+=`<g><rect x="16" y="472" width="100" height="14" rx="3" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <ellipse cx="66" cy="472" rx="50" ry="6" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <rect x="58" y="459" width="16" height="7" rx="2.5" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1"/>
    <circle cx="66" cy="455" r="6" fill="url(#visc2SteelG)" stroke="var(--ink)" stroke-width="1.1"/>
    <circle cx="63.8" cy="452.8" r="1.8" fill="#ffffff" opacity=".8"/>
    <line x1="22" y1="479" x2="110" y2="479" stroke="#ffffff" stroke-width="1.4" opacity=".35"/></g>`;
  }
  /* console: micrometer, drawn stopwatch and the pads */
  const C=G.CONSOLE,W=G.WATCH,WP=G.WPAD,DP=G.DPAD,RP=G.RPAD;
  inner+=`<rect x="${C.x}" y="${C.y}" width="${C.w}" height="${C.h}" rx="12" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.4"/>`;
  inner+=`<text class="ins-num-sm" x="${C.x+C.w/2}" y="${C.y+24}" text-anchor="middle">${T("وحدة القياس والتحكم","Measurement and control unit")}</text>`;
  inner+=visc2MicroSVG(d);
  inner+=`<rect class="dig-body" x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="8"/>`;
  inner+=`<text class="dig-num" id="visc2WatchT" x="${W.x+W.w/2}" y="${W.y+35}" text-anchor="middle" style="font-size:25px">${visc2ClockTxt(visc2WatchSec(b))}</text>`;
  inner+=`<text class="ins-lc" x="${W.x+W.w/2}" y="${W.y-4}" text-anchor="middle">STOPWATCH</text>`;
  inner+=`<g><rect x="${WP.x}" y="${WP.y}" width="${WP.w}" height="${WP.h}" rx="8" fill="${b.watchOn?"var(--amber)":"var(--surface)"}" fill-opacity="${b.watchOn?0.3:1}" stroke="${b.watchOn?"var(--amber)":"var(--ink)"}" stroke-width="1.6"/>
   <text x="${WP.x+WP.w/2}" y="${WP.y+25}" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">${b.watchOn?T("إيقاف ساعة الإيقاف","Stop the stopwatch"):T("بدء ساعة الإيقاف","Start the stopwatch")}</text></g>`;
  inner+=`<g opacity="${!b.capped&&!b.falling?1:0.5}"><rect x="${DP.x}" y="${DP.y}" width="${DP.w}" height="${DP.h}" rx="8" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/>
   <text x="${DP.x+DP.w/2}" y="${DP.y+25}" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">${T("إسقاط الكرة","Drop the ball")}</text></g>`;
  inner+=`<g opacity="${b.dropped&&!b.watchOn?1:0.5}"><rect x="${RP.x}" y="${RP.y}" width="${RP.w}" height="${RP.h}" rx="8" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/>
   <text x="${RP.x+RP.w/2}" y="${RP.y+25}" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">${T("تسجيل الصف","Record row")}</text></g>`;
  inner+=`<text class="ins-num-sm" x="${C.x+C.w/2}" y="${RP.y+RP.h+26}" text-anchor="middle">${T("الغطاء: ","Cap: ")}${b.capped?T("على حافة الأسطوانة، المسه لرفعه","on the cylinder rim, tap it to lift it off"):T("على المنصة بجانب الأسطوانة","on the bench beside the cylinder")}</text>`;
  inner+=`<text class="ins-num-sm" x="${C.x+C.w/2}" y="${RP.y+RP.h+46}" text-anchor="middle">${T("الكرات المسجلة: ","Balls recorded: ")}${session.rows.length} / 4</text>`;
  inner+=visc2SelRect(session);
  return inner;
}
/* ---------- F1 descriptor: Experiment 8, paradigm interaction ---------- */
Object.assign(LAB_DEFS,{
  8:{
    n:8,kind:"bench",
    formula:"\\eta = \\frac{2\\,r^{2}\\,g\\,(\\rho_{s}-\\rho_{o})}{9\\,v}",
    init(session){
      session.bench={ball:1,falling:false,fallT0:0,ballPos:0,xBall:null,capped:true,watchOn:false,watchAcc:0,watchT0:0,dropped:false,sel:"ball",tblOpen:false,lastMs:0};
    },
    instructions:{
      ar:{
        aim:"قياس لزوجة زيت الخروع η بطريقة ستوكس بالكرة الساقطة: كرة صلب قطرها المعلن d تختارها من صينية الكرات الأربع أعلى المشهد (2.5 و3.0 و4.0 و5.0 mm) وتقرأ قطرها بنفسك على الميكرومتر المرسوم في وحدة القياس، ثم تسقطها في أسطوانة الزيت الطويلة وتوقّت بضغطاتك على وسادة ساعة الإيقاف المرسومة عبورَها بين العلامتين اللتين بينهما مسافة السقوط المعلنة L تساوي 0.40 m، فتحسب سرعتها الحدية v من L على زمنك، وتكرر مع الكرات الأربع، ثم ترسم v مقابل مربع نصف القطر r² فيخرج خط مستقيم يمر بنقطة الأصل ميله يساوي 2g في فرق كثافتي الصلب والزيت المعلنتين (ρs تساوي 7800 وρo تساوي 961 kg/m³) مقسومًا على 9η، فتستخرج η من الميل وتقارنها بالقيمة المقبولة لزيت الخروع التي تبقى مخفية حتى الاستخراج.",
        idea:"الفكرة أن كرة صغيرة تسقط في سائل لزج تؤثر فيها ثلاث قوى: وزنها إلى أسفل، ودفع السائل عليها إلى أعلى، ومقاومة لزجة إلى أعلى وصفها ستوكس بأنها 6π في η في r في v. في البداية تتسارع الكرة، لكن المقاومة تكبر مع السرعة حتى تتعادل القوى الثلاث تمامًا، ومن تلك اللحظة تسقط الكرة بسرعة ثابتة هي السرعة الحدية، ولهذا توجد منطقة دخول فوق العلامة العليا طولها 0.10 m تصل فيها الكرة إلى سرعتها الحدية قبل أن يبدأ التوقيت. ومن توازن القوى تأتي العلاقة: η تساوي ضعف r² في g في فرق الكثافتين مقسومًا على 9 في v، ولأن v نفسها تتناسب مع r² فالخط المستقيم المار بالأصل في رسم v ضد r² يجمع قياساتك الأربع في ميل واحد، وزمن رد فعلك عند العلامتين جزء حقيقي من كل قياس يقسمه الميل على الكرات الأربع.",
        steps:[
          "اختر الكرة بلمسها في صينية الكرات أعلى المشهد، ولاحظ قطرها المعلن، ثم قسه بنفسك على الميكرومتر المرسوم في وحدة القياس: الكرة المختارة تجلس بين السندان والمغزل، فاقرأ ملليمترات الكمّ فوق خط الأساس وعلامة النصف ملليمتر تحته إن ظهرت وتدريج الجلبة الذي يقابل خط الأساس، وأصغر تدريج الميكرومتر 0.01 mm، ونصف القطر r هو نصف القطر الذي قرأته.",
          "المس غطاء الأسطوانة على حافتها لرفعه ووضعه على المنصة بجانبها: المنصة تبدأ والغطاء في مكانه، وما دام في مكانه يُرفض إسقاط الكرة ولا يبدأ أي سقوط، ولمس الغطاء حيث يستقر على المنصة يعيده إلى الحافة ويوقف الإسقاط من جديد، أما كرة تسقط بالفعل فتكمل سقوطها.",
          "المس وسادة «إسقاط الكرة» على وحدة القياس: تُفلت الكرة من سطح الزيت وتهبط بسرعتها الحدية على قاعدة زمن واحدة مع ساعة الإيقاف، وتصفّر الساعة مع كل إسقاط جديد. راقب الكرة وهي تعبر منطقة الدخول فوق العلامة العليا فلا توقّت فيها.",
          "المس وسادة ساعة الإيقاف لحظة عبور مركز الكرة العلامة العليا لبدء التوقيت، والمسها مرة أخرى لحظة عبور مركزها العلامة السفلى لإيقافه: الزمن الواقف على شاشة الساعة هو زمنك أنت برد فعلك الحقيقي، وهو ما سيُختم في الصف مقصوصًا إلى أجزاء المئة من الثانية كما يعرض بالضبط.",
          "سجّل الصف بلمس وسادة «تسجيل الصف» (أو زر التسجيل أسفل مساحة العمل) بعد أن تصل الكرة إلى القاع وتقف الساعة: تختم المنصة قطر الميكرومتر الواقف وزمن الساعة الواقف كما هما، وتحسب نصف القطر ومربعه والسرعة الحدية من L المعلنة وزمنك ولزوجة الصف من علاقة ستوكس، بلا كتابة في أي خانة.",
          "كرر القياس مع الكرات الأربع كلها بأحجامها المختلفة حتى تكتمل صفوفك الأربعة، ثم افتح جدول القراءات من زره داخل مساحة العمل للمراجعة، وانزل إلى قسم الرسم والاستخراج أسفل مساحة العمل واقرأ خطوات الاستخراج بأرقامك (مدى مربعات أنصاف الأقطار وتغيّر سرعة الخط والميل ثم η من ضعف g في فرق الكثافتين على 9 في الميل) وقارن لزوجتك المستخرجة بالقيمة المقبولة التي تُكشف هناك، ثم اضغط زر «إنهاء التجربة وحفظ النتيجة»."
        ],
        extract:"من أرقامك أنت: لكل صف تحسب المنصة السرعة الحدية v من مسافة السقوط المعلنة L تساوي 0.40 m على زمن ساعتك الواقف، ونصف القطر من قطر الميكرومتر الواقف، ثم ترسم نقاط v مقابل r² لكراتك الأربع وتلائمها بخط أفضل مطابقة يمر بنقطة الأصل حتمًا لأن كرة نصف قطرها صفر سرعتها الحدية صفر، والميل يساوي تغيّر سرعة الخط Δv عبر مدى مربعات أنصاف أقطارك Δ(r²) مقسومًا عليه، ولأن الميل يساوي 2g في (ρs ناقص ρo) مقسومًا على 9η فاللزوجة المستخرجة هي η تساوي ضعف g في فرق الكثافتين المعلنين مقسومًا على 9 في الميل، بعد تحويل الميل إلى وحدات SI بضربه في 10 أس 6. تُقارن η المستخرجة بالقيمة المقبولة لزيت الخروع وتُحسب نتيجتك 100 ناقص نسبة الخطأ. والبوابات معلنة وصادقة: لا إسقاط والغطاء على الحافة لأن الكرة لا تصل إلى الزيت أصلًا؛ ولا تسجيل وكرة تهبط أو ساعة تعمل لأن الصف يحتاج سقوطًا مكتملًا وزمنًا واقفًا نهائيًا؛ ولا يقبل زمن واقف لا يتجاوز نصف ثانية لأنه لا يمكن أن يكون زمن عبور حقيقيًا بين العلامتين في هذا الزيت؛ ولا استخراج قبل أربعة صفوف بأحجام كرات مختلفة لأن الميل يحتاج مدى مربعات الأنصاف كلها.",
        watch:"أخطاء شائعة: بدء التوقيت لحظة الإسقاط بدل لحظة عبور العلامة العليا، فمنطقة الدخول فوقها ليست من مسافة السقوط المعلنة. وإيقاف الساعة عند وصول الكرة إلى القاع بدل عبور العلامة السفلى. والضغط على وسادة الساعة متأخرًا عند علامة وأبكر عند الأخرى بلا اتساق، فالرد المتسق عند العلامتين يلغي أثره بنفسه تقريبًا بينما الرد المتذبذب يدخل كاملًا في الزمن. وقراءة قطر الكرة من شريحة الصينية بدل الميكرومتر، فالقطر الذي يدخل الصف هو قطر الميكرومتر الواقف. وتبديل الكرة في منتصف توقيت لم يُسجل، فالتبديل يصفّر الساعة والسقوط المعلّق. والظن أن خط الرسم قد يقطع محور السرعة عند قيمة موجبة، والحقيقة أنه يمر بالأصل حتمًا لأن السرعة الحدية تصفر مع نصف القطر، وأي إزاحة في خطك دليل خطأ ثابت في توقيتك أو قراءتك."
      },
      en:{
        aim:"To measure the viscosity eta of castor oil by Stokes' falling ball method: a steel ball of stated diameter d, chosen from the tray of four balls at the top of the scene (2.5, 3.0, 4.0 and 5.0 mm), whose diameter you read yourself on the drawn micrometer in the measurement unit, is dropped into the tall cylinder of oil and timed, by your own taps on the pad of the drawn stopwatch, as it crosses between the two marks with the stated fall distance L equal to 0.40 m between them, giving its terminal velocity v from L over your time; you repeat with all four balls, then plot v against the square of the radius, r squared, obtaining a straight line through the origin whose slope equals 2 g times the difference of the stated steel and oil densities (rho s equal to 7800 and rho o equal to 961 kg/m3) divided by 9 eta, extract eta from the slope, and compare it with the accepted value for castor oil, which stays hidden until the extraction.",
        idea:"The idea is that a small ball falling through a viscous liquid is acted on by three forces: its weight downward, the buoyancy of the liquid upward, and a viscous drag upward that Stokes described as 6 pi times eta times r times v. At first the ball accelerates, but the drag grows with the speed until the three forces balance exactly, and from that moment the ball falls at a constant speed, its terminal velocity, which is why there is an entry zone of 0.10 m above the upper mark where the ball reaches its terminal velocity before the timing begins. From the force balance comes the relation: eta equals twice r squared times g times the density difference, divided by 9 times v, and because v itself is proportional to r squared, the straight line through the origin in the plot of v against r squared gathers your four measurements into one slope, and your reaction time at the two marks is a genuine part of every measurement that the slope divides over the four balls.",
        steps:[
          "Choose a ball by touching it in the ball tray at the top of the scene, note its stated diameter, then measure it yourself on the drawn micrometer in the measurement unit: the selected ball sits between the anvil and the spindle, so read the sleeve millimetres above the datum line, the half millimetre mark below it if one shows, and the thimble division that meets the datum line; the least count of the micrometer is 0.01 mm, and the radius r is half the diameter you read.",
          "Touch the cap on the rim of the cylinder to lift it off and set it down on the bench beside the cylinder: the bench starts with the cap on, and while it is on, dropping the ball is refused and no fall can start, and touching the cap where it rests on the bench puts it back on the rim and pauses dropping again, while a ball that is already falling finishes its fall.",
          "Touch the drop the ball pad on the measurement unit: the ball is released from the oil surface and sinks at its terminal velocity on one time base with the stopwatch, and the watch is zeroed with every new drop. Watch the ball cross the entry zone above the upper mark, and do not time there.",
          "Touch the stopwatch pad at the instant the centre of the ball crosses the upper mark to start the timing, and touch it again at the instant its centre crosses the lower mark to stop it: the time standing on the display of the watch is your own time, with your real reaction time, and it is what will be stamped into the row, truncated to centiseconds exactly as displayed.",
          "Record the row by touching the record row pad (or the record button below the workspace) after the ball has reached the bottom and the watch stands stopped: the bench stamps the standing micrometer diameter and the standing watch time exactly as they are, and computes the radius and its square, the terminal velocity from the stated L and your time, and the viscosity of the row from the Stokes relation, with no typing in any box.",
          "Repeat the measurement with all four balls of different sizes until your four rows are complete, then open the readings table from its button inside the workspace to review, and go down to the graph and extraction section below the workspace and read the extraction steps with your own numbers (the span of your squared radii, the change of the line's velocity, the slope, then eta from twice g times the density difference over 9 times the slope), compare your extracted viscosity with the accepted value revealed there, then press the finish the experiment and save my result button."
        ],
        extract:"From your own numbers: for every row the bench computes the terminal velocity v from the stated fall distance L equal to 0.40 m over your standing watch time, and the radius from the standing micrometer diameter, then plots your points of v against r squared for your four balls and fits them with a best fit line through the origin, necessarily, because a ball of zero radius has zero terminal velocity, and the slope is the change of the line's velocity, delta v, across the span of your squared radii, delta (r squared), divided by that span, and because the slope equals 2 g times (rho s minus rho o) divided by 9 eta, the extracted viscosity is eta equal to twice g times the difference of the two stated densities, divided by 9 times the slope, after converting the slope to SI units by multiplying by ten to the sixth. Your extracted eta is compared with the accepted value for castor oil, and your score is 100 minus the percentage error. The gates are stated and honest: no dropping while the cap is on the rim, because the ball cannot reach the oil at all; no recording while a ball is falling or the watch is running, because a row needs a completed fall and a final standing time; no standing time of half a second or less is accepted, because it cannot be a real crossing time between the marks in this oil; and no extraction before four rows at different ball sizes, because the slope needs the span of all the squared radii.",
        watch:"Common mistakes: starting the timing at the moment of the drop instead of the moment of crossing the upper mark, for the entry zone above it is not part of the stated fall distance. Stopping the watch when the ball reaches the bottom instead of when it crosses the lower mark. Pressing the watch pad late at one mark and early at the other without consistency, for a consistent reaction at the two marks cancels itself almost completely, while a wavering reaction enters the time in full. Reading the diameter of the ball from the tray chip instead of the micrometer, for the diameter that enters the row is the standing micrometer diameter. Switching the ball in the middle of a timing you have not recorded, for switching zeroes the watch and the pending fall. And thinking the graph line may cut the velocity axis at a positive value, when in truth it must pass through the origin, because the terminal velocity vanishes with the radius, and any offset in your line is evidence of a fixed error in your timing or your reading."
      }
    }
  }
});

/* ---------- Exp 8 F1 bench builder ---------- */
function buildVisc2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.capped===undefined)b.capped=true;
  if(b.watchOn===undefined){b.watchOn=false;b.watchAcc=0;b.watchT0=0;}
  if(b.dropped===undefined)b.dropped=false;
  if(b.sel===undefined)b.sel="ball";
  if(b.tblOpen===undefined)b.tblOpen=false;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="visc2State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="visc2Scene" dir="ltr" tabindex="0" style="margin-top:6px" aria-label="${T("مساحة عمل تجربة اللزوجة: المس كرة في الصينية لاختيارها وقطرها على الميكرومتر المرسوم، والمس غطاء الأسطوانة لرفعه أو إعادته، والمس وسادات وحدة القياس لإسقاط الكرة وتشغيل ساعة الإيقاف وإيقافها وتسجيل الصف، والأسهم تنقّل الاختيار بين التحكمات","The viscosity workspace: touch a ball in the tray to select it, with its diameter on the drawn micrometer, touch the cylinder cap to lift it off or put it back, touch the pads of the measurement unit to drop the ball, start and stop the stopwatch and record the row, and the arrow keys move the selection between the controls")}"><svg id="visc2Svg" viewBox="0 0 ${VISC2.GEO.W} ${VISC2.GEO.H}" style="touch-action:none" role="img" aria-label="${T("منصة لزوجة واقعية: أسطوانة زيت خروع طويلة بعلامتين وغطاء، وصينية أربع كرات صلب، ووحدة قياس مرسومة فيها ميكرومتر وساعة إيقاف ووسادات إسقاط وتسجيل","A realistic viscosity bench: a tall castor oil cylinder with two marks and a cap, a tray of four steel balls, and a drawn measurement unit with a micrometer, a stopwatch and drop and record pads")}"></svg></div>
   <div id="visc2Read" style="margin-top:6px"></div>
   <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
     <button type="button" class="btn ghost" id="visc2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="visc2RecBtn" style="flex:1;min-height:52px;min-width:150px">${T("تسجيل الصف","Record row")}</button>
   </div>
   <p class="small lab-hint" id="visc2Hint"></p>
   <div id="visc2TblPanel" style="display:none"></div>
   <div id="visc2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#visc2Hint");
  const svg=q("#visc2Svg");
  const paintScene=()=>{
    if(svg)svg.innerHTML=visc2SceneInner(session);
    const st=q("#visc2State");
    if(st)st.textContent=session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("زيت الخروع: كثافته المعلنة ","Castor oil: its stated density ")+"ρo = "+LAB_VISC.rhoOil+" kg/m³"+T(" · كثافة الصلب المعلنة "," · stated steel density ")+"ρs = "+LAB_VISC.rhoSteel+" kg/m³"+T(" · مسافة السقوط بين العلامتين "," · fall distance between the marks ")+"L = "+LAB_VISC.fallM.toFixed(2)+" m"+T(" · الكرة المختارة قطرها على الميكرومتر "," · the selected ball's diameter on the micrometer ")+"d = "+LAB_VISC.ballsD[b.ball].toFixed(1)+" mm"+T(" · الكرات المسجلة: "," · balls recorded: ")+session.rows.length+" / 4";
    const rd=q("#visc2Read");
    if(rd){
      rd.innerHTML=session.finished?`<p class="small" style="text-align:center;margin:0">${T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")}</p>`
      :b.capped?`<p class="small" style="text-align:center;margin:0">${T("الغطاء على حافة الأسطوانة: المسه لرفعه ووضعه على المنصة بجانبها، فما دام في مكانه لا يمكن إسقاط الكرة.","The cap is on the rim of the cylinder: touch it to lift it off and set it on the bench beside the cylinder, for while it is on, the ball cannot be dropped.")}</p>`
      :b.falling?`<p class="small" style="text-align:center;margin:0">${T("الكرة تهبط بسرعتها الحدية: شغّل ساعة الإيقاف بوسادتها لحظة عبور مركز الكرة العلامة العليا، وأوقفها لحظة عبورها العلامة السفلى.","The ball is sinking at its terminal velocity: start the stopwatch with its pad at the instant the centre of the ball crosses the upper mark, and stop it at the instant it crosses the lower mark.")}</p>`
      :b.dropped?`<p class="small" style="text-align:center;margin:0">${T("وصلت الكرة إلى القاع وساعتك واقفة على زمنك: سجّل الصف من وسادة التسجيل فيُختم قطر الميكرومتر وزمن الساعة كما يقفان، أو أسقط الكرة من جديد لإعادة التوقيت.","The ball has reached the bottom and your watch stands at your time: record the row from the record pad and the micrometer diameter and the watch time are stamped as they stand, or drop the ball again to time it afresh.")}</p>`
      :`<p class="small" style="text-align:center;margin:0">${T("اختر كرة من الصينية واقرأ قطرها على الميكرومتر، ثم أسقطها من وسادة الإسقاط ووقّت عبورها بين العلامتين بساعة الإيقاف وبضغطاتك.","Choose a ball from the tray and read its diameter on the micrometer, then drop it from the drop pad and time its crossing between the marks with the stopwatch, with your own taps.")}</p>`;
    }
    const tb=q("#visc2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
  };
  const paint=()=>{paintScene();paintVisc2Data(session);};
  session._visc2Paint=paint;
  const resetWatch=()=>{b.watchOn=false;b.watchAcc=0;b.watchT0=0;};
  const selectBall=i=>{
    if(session.finished||b.falling||i===b.ball)return;
    b.ball=i;b.ballPos=0;b.dropped=false;resetWatch();
    hint.textContent=T("اخترت الكرة ذات القطر ","You chose the ball of diameter ")+LAB_VISC.ballsD[i].toFixed(1)+" mm"+T(": قطرها يقف الآن على الميكرومتر في وحدة القياس، اقرأه بعينك ثم أسقطها ووقّتها.",": its diameter now stands on the micrometer in the measurement unit, read it with your eye, then drop it and time it.");
    paint();
  };
  const toggleCap=()=>{
    if(session.finished)return;
    b.capped=!b.capped;
    hint.textContent=b.capped?T("أُعيد الغطاء إلى حافة الأسطوانة: إسقاط الكرة متوقف حتى ترفعه من جديد بلمسه.","The cap is back on the cylinder rim: dropping the ball is paused until you lift it off again by tapping it."):T("رُفع الغطاء عن الأسطوانة ووُضع على المنصة بجانبها: يمكنك الآن إسقاط الكرة والتوقيت والتسجيل كالمعتاد.","The cap is lifted off the cylinder and set on the bench beside it: you can now drop the ball, time it and record as usual.");
    paintScene();
  };
  const drop=()=>{
    if(session.finished)return;
    if(b.capped){hint.textContent=T("الأسطوانة مغطاة: ارفع الغطاء أولًا بلمسه على حافة الأسطوانة وضعه على المنصة، فما دام الغطاء في مكانه لا يمكن إسقاط الكرة ولا يبدأ أي سقوط أو توقيت.","The cylinder is capped: lift the cap off first by tapping it on the cylinder rim and set it on the bench, because while the cap is on, the ball cannot be dropped and no fall or timing can start.");return;}
    if(b.falling){hint.textContent=T("الكرة تهبط بالفعل: انتظر حتى تصل إلى القاع قبل إسقاطها من جديد، حتى لا يضيع توقيتك الحالي.","The ball is already falling: wait until it reaches the bottom before dropping it again, so your current timing is not lost.");return;}
    b.ballPos=0;b.falling=true;b.fallT0=performance.now();b.dropped=false;
    resetWatch();
    paintScene();
    hint.textContent=T("سقطت الكرة: راقب العلامة العليا وشغّل الساعة عند عبور مركز الكرة لها.","The ball is dropped: watch the upper mark and start the watch as the centre of the ball crosses it.");
  };
  const toggleWatch=()=>{
    if(session.finished)return;
    if(b.watchOn){b.watchAcc+=(performance.now()-b.watchT0)/1000;b.watchOn=false;}
    else{b.watchT0=performance.now();b.watchOn=true;}
    paintScene();
  };
  const record=()=>{
    if(session.finished)return;
    if(b.falling){hint.textContent=T("الكرة ما تزال تهبط: انتظر حتى تصل إلى القاع ويكتمل السقوط، ثم أوقف الساعة وسجّل الصف.","The ball is still falling: wait until it reaches the bottom and the fall is complete, then stop the watch and record the row.");return;}
    if(!b.dropped){hint.textContent=T("أسقط الكرة أولًا من وسادة الإسقاط ووقّت سقوطها بين العلامتين، فالصف يُختم من سقوط مكتمل وزمن ساعة واقف.","Drop the ball first from the drop pad and time its fall between the marks, for a row is stamped from a completed fall and a standing watch time.");return;}
    if(b.watchOn){hint.textContent=T("ساعة الإيقاف ما تزال تعمل: أوقفها بلمس وسادتها عند عبور الكرة العلامة السفلى (أو الآن إن فاتك العبور) حتى يقف زمنها، ثم سجّل الصف.","The stopwatch is still running: stop it by touching its pad at the crossing of the lower mark (or now, if you missed the crossing) so its time stands still, then record the row.");return;}
    const tRec=Math.floor(visc2WatchSec(b)*100)/100;
    if(!(tRec>0.5)){hint.textContent=T("الزمن الواقف على الساعة "+visc2ClockTxt(visc2WatchSec(b))+" لا يمكن أن يكون زمن عبور حقيقيًا بين العلامتين في هذا الزيت: شغّل الساعة عند عبور العلامة العليا وأوقفها عند عبور السفلى، فكل سقوط هنا يستغرق ثواني حقيقية عدة.","The time standing on the watch, "+visc2ClockTxt(visc2WatchSec(b))+", cannot be a real crossing time between the marks in this oil: start the watch at the crossing of the upper mark and stop it at the crossing of the lower one, for every fall here takes several real seconds.");return;}
    const d=LAB_VISC.ballsD[b.ball],rMm=d/2,v=LAB_VISC.fallM/tRec,eta=viscEta(rMm,v);
    const row={ball:b.ball,d:d,r:rMm,L:LAB_VISC.fallM,t:tRec,v:v,eta:eta};
    const ix=session.rows.findIndex(rw=>rw.ball===row.ball);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    hint.textContent=T("سُجل الصف في الجدول: ","The row is recorded in the table: ")+"d = "+d.toFixed(1)+" mm, t = "+tRec.toFixed(2)+" s, v = "+v.toFixed(3)+" m/s"+T(" كما وقفت أدواتك. اختر كرة أخرى بحجم مختلف وكرر القياس.",", exactly as your instruments stood. Choose another ball of a different size and repeat the measurement.");
    paint();
  };
  session._visc2Record=record;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#visc2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#visc2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  q("#visc2RecBtn").onclick=()=>{b.sel="rec";record();};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through the
     letterbox aware transform. Every tap acts at pointerdown
     itself: a tray ball selects itself, the cap toggles, the
     watch pad starts and stops the watch, the drop pad releases
     the ball and the record pad stamps the standing values. Hit
     areas cover the whole drawing of each control. */
  const G=VISC2.GEO;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/G.W,r.height/G.H);
    const ox=(r.width-G.W*sc)/2,oy=(r.height-G.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,R)=>p.x>=R.x&&p.x<=R.x+R.w&&p.y>=R.y&&p.y<=R.y+R.h;
  if(svg){
    svg.addEventListener("pointerdown",e=>{
      if(session.finished)return;
      const p=svgPt(e);
      if(inRect(p,G.RPAD)){b.sel="rec";record();e.preventDefault();return;}
      if(inRect(p,G.DPAD)){b.sel="drop";drop();e.preventDefault();return;}
      if(inRect(p,G.WPAD)){b.sel="watch";toggleWatch();e.preventDefault();return;}
      if(b.capped){if(p.x>=132&&p.x<=298&&p.y>=6&&p.y<=62){b.sel="cap";toggleCap();e.preventDefault();return;}}
      else if(p.x>=4&&p.x<=128&&p.y>=444&&p.y<=492){b.sel="cap";toggleCap();e.preventDefault();return;}
      const TR=G.TRAY;
      for(let i=0;i<LAB_VISC.ballsD.length;i++){
        const cx0=TR.x0+i*(TR.w+TR.gap);
        if(p.x>=cx0&&p.x<=cx0+TR.w&&p.y>=TR.y&&p.y<=TR.y+TR.h){b.sel="ball";selectBall(i);e.preventDefault();paintScene();return;}
      }
    });
  }
  const sceneBox=q("#visc2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const order=["ball","cap","watch","drop","rec"];
    let ix=order.indexOf(b.sel);if(ix<0)ix=0;
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();b.sel=order[(ix+(e.key==="ArrowDown"?1:-1)+order.length)%order.length];paintScene();return;}
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      const d=e.key==="ArrowRight"?1:-1;
      if(b.sel==="ball")selectBall((b.ball+d+LAB_VISC.ballsD.length)%LAB_VISC.ballsD.length);
      else{b.sel=order[(ix+d+order.length)%order.length];paintScene();}
      return;
    }
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.sel==="cap")toggleCap();
      else if(b.sel==="watch")toggleWatch();
      else if(b.sel==="drop")drop();
      else if(b.sel==="rec")record();
      paintScene();
    }
  });
  paint();
  /* One time base: the loop advances the fall from its drop
     anchor and the drawn stopwatch from its own start anchor on
     the same performance clock, and both render from that
     standing state, so the ball and the watch can never
     disagree. */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(!document.getElementById("visc2Scene"))return;
    if(b.falling){
      const v=viscVel(LAB_VISC.ballsD[b.ball]/2);
      b.ballPos=v*(performance.now()-b.fallT0)/1000;
      if(b.ballPos>=G.END_M){
        b.ballPos=G.END_M;b.falling=false;b.dropped=true;
        hint.textContent=T("وصلت الكرة إلى قاع الأسطوانة: أوقف ساعة الإيقاف إن كانت تعمل، ثم سجّل الصف من وسادة التسجيل فيُختم زمنك الواقف وقطر الميكرومتر.","The ball has reached the bottom of the cylinder: stop the stopwatch if it is running, then record the row from the record pad and your standing time and the micrometer diameter are stamped.");
        paint();
        window.__raf=requestAnimationFrame(loop);
        return;
      }
      const ball=svg?svg.querySelector("#visc2Ball"):null;
      if(ball)ball.setAttribute("transform","translate("+G.CX+" "+visc2Y(b.ballPos).toFixed(1)+")");
    }
    if(b.watchOn&&svg){
      const wt=svg.querySelector("#visc2WatchT");
      if(wt){const s=visc2ClockTxt(visc2WatchSec(b));if(wt.textContent!==s)wt.textContent=s;}
    }
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}

/* ---------- Exp 8 F1 readings table, graph and extraction ---------- */
function paintVisc2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#visc2TblPanel"),pG=stage.querySelector("#visc2Data");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  /* ----- readings table (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: كثافة زيت الخروع ","The stated bench constants: the density of the castor oil is ")}<b dir="ltr">ρo = ${LAB_VISC.rhoOil} kg/m³</b>${T(" وكثافة الصلب "," and the density of the steel is ")}<b dir="ltr">ρs = ${LAB_VISC.rhoSteel} kg/m³</b>${T("، ومسافة السقوط بين العلامتين "," , the fall distance between the marks is ")}<b dir="ltr">L = ${LAB_VISC.fallM.toFixed(2)} m</b>${T(" ومنطقة الدخول فوق العلامة العليا "," and the entry zone above the upper mark is ")}<b dir="ltr">${LAB_VISC.entryM.toFixed(2)} m</b>${T("، وميكرومتر أصغر تدريج فيه "," , a micrometer of least count ")}<b dir="ltr">0.01 mm</b>${T(" وساعة إيقاف تُختم أزمنتها مقصوصة إلى أجزاء المئة من الثانية كما تعرض، وg تساوي "," and a stopwatch whose times are stamped truncated to centiseconds exactly as displayed, and g equal to ")}<b dir="ltr">9.81 m/s²</b>${T(". كل قطر في الجدول هو قطر الميكرومتر الواقف وكل زمن هو زمن ساعتك الواقف بضغطاتك أنت."," . Every diameter in the table is the standing micrometer diameter and every time is your standing watch time, from your own taps.")}</p>`;
  if(rows.length){
    const body=rows.slice().sort((a,c)=>a.ball-c.ball).map(r=>{const i=rows.indexOf(r);return `<tr><td dir="ltr">${(+r.d).toFixed(1)}</td><td dir="ltr">${(+r.r).toFixed(2)}</td><td dir="ltr">${(r.r*r.r).toFixed(3)}</td><td dir="ltr">${(+r.L).toFixed(2)}</td><td dir="ltr">${(+r.t).toFixed(2)}</td><td dir="ltr">${(+r.v).toFixed(3)}</td><td dir="ltr">${(+r.eta).toFixed(3)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-dvisc2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("");
    th+=`<table class="tt"><thead><tr><th>${T("القطر d (مم)","Diameter d (mm)")}</th><th>${T("نصف القطر r (مم)","Radius r (mm)")}</th><th dir="ltr">r² (mm²)</th><th>${T("المسافة L (م)","Distance L (m)")}</th><th>${T("الزمن t (ث)","Time t (s)")}</th><th>${T("السرعة v (م/ث)","Velocity v (m/s)")}</th><th>${T("لزوجة الصف η (Pa·s)","Row viscosity η (Pa·s)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد: اختر كرة من الصينية، وارفع الغطاء بلمسه، واقرأ قطر الكرة على الميكرومتر، وأسقطها ووقّت عبورها بين العلامتين بساعة الإيقاف وبضغطاتك، ثم سجّل صفّها، وكرر مع الكرات الأربع.","No rows yet: choose a ball from the tray, lift the cap off by touching it, read the ball's diameter on the micrometer, drop it and time its crossing between the marks with the stopwatch and your own taps, then record its row, and repeat with the four balls.")}</p>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-dvisc2]").forEach(bt=>bt.onclick=()=>{session.rows.splice(+bt.dataset.dvisc2,1);if(session._visc2Paint)session._visc2Paint();else paintVisc2Data(session);});
  /* ----- graph and extraction (below the workspace) ----- */
  let out=`<h3 style="margin:12px 0 4px">${T("اللزوجة هي ضعف g في فرق الكثافتين على 9 في ميل خط السرعة ضد مربع نصف القطر","The viscosity is twice g times the density difference over 9 times the slope of the line of velocity against squared radius")}</h3>`;
  const distinct=new Set(rows.map(r=>r.ball)).size;
  if(rows.length<4||distinct<4){
    out+=`<p class="small" style="margin:6px 0 0">${T("سجّل ","Record ")}${AR(4)}${T(" صفوف على الأقل بأحجام كرات مختلفة لفتح الرسم والاستخراج: سرعتك الحدية مقابل مربع نصف القطر، ولزوجتك من ميل خطها. عندك الآن "," rows at least, at different ball sizes, to unlock the graph and extraction: your terminal velocity against the squared radius, and your viscosity from the slope of its line. You currently have ")}${AR(rows.length)}${T(" صفوف عند "," rows at ")}${AR(distinct)}${T(" من "," of ")}${AR(4)}${T(" أحجام مختلفة."," different sizes.")}</p>`;
    pG.innerHTML=out;
    return;
  }
  const rs=rows.slice().sort((a,c)=>(a.r*a.r)-(c.r*c.r));
  const slope=viscSlope(rs);
  if(!(slope>0)){
    out+=`<p class="small" style="margin:6px 0 0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    pG.innerHTML=out;
    return;
  }
  const slopeSI=slope*1e6;
  const eta=2*9.81*(LAB_VISC.rhoSteel-LAB_VISC.rhoOil)/(9*slopeSI),acc=LAB_VISC.eta;
  const pctErr=Math.abs(eta-acc)/acc*100;
  const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
  const xLo=rs[0].r*rs[0].r,xHi=rs[rs.length-1].r*rs[rs.length-1].r;
  const dR2=xHi-xLo,dV=slope*dR2;
  out+=`<p class="small" style="margin:6px 0 0">${T("رسمك من قراءاتك أنت: سرعتك الحدية v مقابل مربع نصف القطر r² لكراتك الأربع، مع خط أفضل مطابقة يمر بنقطة الأصل، لأن كرة نصف قطرها صفر سرعتها الحدية صفر.","Your graph, from your own readings: your terminal velocity v against the squared radius r² for your four balls, with a best fit line through the origin, because a ball of zero radius has zero terminal velocity.")}</p>`;
  out+=labPlot12(rs.map(r=>({x:r.r*r.r,y:r.v})),{prefix:"visc2G",aria:T("رسم السرعة الحدية مقابل مربع نصف القطر مع خط أفضل مطابقة يمر بنقطة الأصل","Scatter graph of terminal velocity against squared radius with a best fit line through the origin"),xTitle:"r² (mm²)",yTitle:T("السرعة الحدية v (م/ث)","Terminal velocity v (m/s)"),fit:{slope:slope,inter:0},zeroX:true,zeroY:true,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(2)});
  out+=`<p class="lab-eq" dir="ltr">v = ${slope.toFixed(5)} · r²</p>`;
  out+=`<div class="lab-extract">
   <div class="lab-xrow"><span>${T("تغيّر سرعة خطك على مدى مربعات أنصاف أقطارك Δv","Change of your line's velocity across your squared radii, Δv")}</span><b dir="ltr">${dV.toFixed(3)} m/s</b></div>
   <div class="lab-xrow"><span>${T("مدى مربعات أنصاف أقطارك Δ(r²)","Span of your squared radii, Δ(r²)")}</span><b dir="ltr">${dR2.toFixed(3)} mm²</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = Δv ÷ Δ(r²)","Slope of the best fit line = Δv ÷ Δ(r²)")}</span><b dir="ltr">${dV.toFixed(3)} ÷ ${dR2.toFixed(3)} = ${slope.toFixed(5)} (m/s)/mm²</b></div>
   <div class="lab-xrow"><span>${T("اللزوجة η التي استخرجتها من ميل خطك","Your viscosity η, extracted from your line's slope")}</span><b dir="ltr">${eta.toFixed(3)} Pa·s</b></div>
   <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">η = 2 g (ρs − ρo) / (9 × slope) = 2 × 9.81 × (${LAB_VISC.rhoSteel} − ${LAB_VISC.rhoOil}) / (9 × ${slopeSI.toFixed(0)})</p>
   <div class="lab-xrow"><span>${T("القيمة المقبولة لزيت الخروع","Accepted value for castor oil")}</span><b dir="ltr">${acc.toFixed(2)} Pa·s</b></div>
   <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="visc2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#visc2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    b.falling=false;b.watchOn=false;
    try{window.LAB_REPORT={n:8,rows:rs.map(r=>[+r.d,+r.r,+r.t.toFixed(2),+r.v.toFixed(4),+r.eta.toFixed(3)]),cols:{a:["القطر d (mm)","Diameter d (mm)"],b:["نصف القطر r (mm)","Radius r (mm)"],c:["الزمن t (s)","Time t (s)"],d:["السرعة v (m/s)","Velocity v (m/s)"],e:["لزوجة الصف η (Pa·s)","Row viscosity η (Pa·s)"]},meta:{slope:+slope.toFixed(5),slopeSI:+slopeSI.toFixed(0)},graph:{pts:rs.map(r=>[+(r.r*r.r).toFixed(3),+r.v.toFixed(4)])},result:{sym:"η",value:+eta.toFixed(3),unit:"Pa·s",accepted:acc,errPct:pctErr}};}catch(e){}
    const explain=T(
      "قست لزوجة زيت الخروع بطريقة ستوكس بنفسك: قرأت قطر كل كرة على الميكرومتر المرسوم، ورفعت غطاء الأسطوانة بلمسه، وأسقطت كل كرة من وسادة الإسقاط ووقّتّ سقوطها على مسافة 0.40 م بين العلامتين بساعة الإيقاف المرسومة وبضغطاتك، فسُجلت أزمنتها كما وقفت على شاشة الساعة، وحسبت سرعتها الحدية من قراءاتك، ثم رسمت السرعة الحدية مقابل مربع نصف القطر من صفوفك أنت فجاء ميل خط أفضل مطابقة المار بنقطة الأصل مساويًا "+slope.toFixed(5)+" (م/ث)/مم². ولأن الميل يساوي 2g في فرق الكثافتين مقسومًا على 9η، وكثافة الصلب المعلنة "+LAB_VISC.rhoSteel+" كجم/م³ وكثافة الزيت المعلنة "+LAB_VISC.rhoOil+" كجم/م³، استخرجت اللزوجة مساوية "+eta.toFixed(3)+" Pa·s، مقابل القيمة المقبولة "+acc.toFixed(2)+" Pa·s، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. أكبر مصادر الخطأ هنا هما زمن رد فعلك عند العلامتين، ودقة قراءة القطر لأن السرعة تعتمد على مربع نصف القطر، ولهذا تحسّن الكرات الأبطأ سقوطًا الميل لأن توقيتها أصدق.",
      "You measured the viscosity of castor oil by Stokes' method yourself: you read the diameter of every ball on the drawn micrometer, lifted the cylinder cap off by touching it, dropped every ball from the drop pad and timed its fall over the 0.40 m between the marks with the drawn stopwatch and your own taps, and its times were recorded exactly as they stood on the display of the watch, and you computed its terminal velocity from your readings, then plotted the terminal velocity against the squared radius from your own rows, and the slope of the best fit line through the origin came out as "+slope.toFixed(5)+" (m/s)/mm². Because the slope equals 2 g times the density difference divided by 9 eta, and the stated steel density is "+LAB_VISC.rhoSteel+" kg/m3 and the stated oil density is "+LAB_VISC.rhoOil+" kg/m3, you extracted the viscosity as "+eta.toFixed(3)+" Pa·s, against the accepted value of "+acc.toFixed(2)+" Pa·s, a percentage error of "+pctErr.toFixed(1)+"%. The largest error sources here are your reaction time at the two marks and the precision of the diameter reading, because the velocity depends on the square of the radius, which is why the slower falling balls improve the slope: their timing is more honest.");
    completeExp(session.exp,score,explain);
    if(session._visc2Paint)session._visc2Paint();
  };
}
LAB_BENCH_BUILDERS[8]=buildVisc2Bench;

/* ================================================================
   FLUIDS ROUND F2 REBUILD (Experiments 9 and 24 only): the two
   benches rebuilt to the platform's realistic-bench paradigm (one
   unified workspace, direct manipulation only, readings stamped
   from the standing displayed values, table behind the table
   button inside the workspace, graph and extraction below it).

   REGISTRATION PROOF (checked against the built page before this
   rebuild): LAB_DEFS[9] and LAB_DEFS[24] both exist, are
   method-form entries (init(session){...}, not return-style
   inits) carrying full Arabic and English instructions, and
   LAB_BENCH_BUILDERS[9] and LAB_BENCH_BUILDERS[24] were already
   registered (to buildPressBench and buildArchBench), so neither
   experiment fell back to the legacy estimation game. The
   overrides below replace those two descriptors and builders
   only; no other experiment is touched (8 keeps buildVisc2Bench,
   10 keeps buildBoyleBench, 23 keeps buildFricBench, 25 keeps
   buildResBench).

   MODEL CHANGE (one, declared): the shipped physics, constants,
   gates, tolerances and scoring of both experiments are
   unchanged (LAB_PRESS, pressDhMm, LAB_ARCH, archTrueW,
   archVolOK, archObjVol, archForceAt and the ARC hoist geometry
   are read, never edited). The single extension is on
   Experiment 9's sample axis: the shipped liquid set has only
   two members (water and glycerine), and the samples rule of
   this rebuild requires at least three samples on an axis the
   experiment itself offers, so a third standard liquid is added
   on that axis only: kerosene, rho = 820 kg/m3 (a standard
   textbook value), whose manometer differences run 6 mm at
   0.10 m to 36 mm at 0.60 m, clearly separated from water
   (7 to 44 mm) and glycerine (9 to 56 mm). Water and glycerine
   keep their shipped LAB_PRESS constants exactly, and the gates
   (valve open, five distinct depths per liquid), the free least
   squares fit, the row pressure P = rho_mano g dh and the score
   (100 minus the percentage error) are untouched. What changed
   elsewhere is only the interaction: Experiment 9's HTML depth
   slider and typed dh box are gone (the probe is dragged by
   hand in the tank and refined with drawn step pads, and the
   record button stamps the standing manometer difference at
   its 1 mm least count), and Experiment 24's four typed boxes
   are gone (the two weights and the displaced volume are
   stamped by capture buttons from the standing force meter and
   the standing cylinder levels, at the instruments' own
   granularity), and Experiment 24 gains the paradigm's graph
   below the workspace (measured buoyant force against the
   predicted force, through-origin line, slope shown); its
   comparison table, mean error and score are unchanged.

   SAMPLES: Experiment 9's samples are its tank liquids, three
   after the declared extension (water 1000, glycerine 1260,
   kerosene 820 kg/m3, all stated), each with its own preserved
   rows, graph and extraction, and completing ONE liquid (five
   depths) satisfies the goal. Experiment 24's samples are its
   four bodies (brass, aluminium, steel, lead), each with a
   session volume drawn by the shipped archObjVol from the
   archVolOK-admitted set and its own preserved rows in both
   liquids; completing three different bodies satisfies the
   goal. Neither experiment is a no-sample experiment.

   GENERATOR-SPACE AUDIT (Node, run at build time over the
   shipped formulas under the realistic learner procedure of
   these benches: the record stamps the standing displayed
   value at the instrument's granularity, so a careful learner
   is the perfect reader of the audits below): Experiment 9,
   all 1,486 subsets of 5 or more of the 11 grid depths per
   liquid, dh at the manometer's 1 mm granularity, free least
   squares fit of P against h: worst extracted density error
   water 2.97 percent, glycerine 2.86 percent, kerosene 0.49
   percent, every dh inside the manometer's 0 to 80 mm span, no
   NaN anywhere. (The natural alternative third liquids were
   audited and rejected on the numbers: brine at 1200 gives
   3.84 percent and ethanol at 789 gives 6.92 percent, both
   outside the 3.5 percent calibration rule.) Experiment 24,
   the full admitted space (the archVolOK volume sets: brass,
   aluminium and steel 42, 50, 52, 60, 84 mL, lead 52 and
   84 mL; all 250 volume assignments x every recordable row
   subset with at least 3 distinct bodies, 47,250 sessions):
   worst per-row error 2.91 percent, worst session mean error
   2.91 percent, every weight inside the meter's 0 to 10 N span,
   every apparent weight positive, no NaN anywhere.
   ================================================================ */

/* ---------------- Experiment 9: pressure in liquids ---------------- */
/* PRS2_LIQUIDS is this bench's liquid table: water and glycerine
   are the shipped LAB_PRESS.liquids entries themselves (read,
   not copied), and kerosene is the one declared extension above.
   PRS2.GEO is the single source of truth for every measurement
   geometry value of this bench: the tank surface datum and its
   pixel-per-metre scale, the probe drag band and grip, the
   valve hit rectangle and the control deck drawn at the foot of
   the scene (four depth step pads and the standing depth
   window) are defined here once; the scene drawing, the
   vertical drag conversion, every hit test and the recorded
   depth all read these numbers and nothing else. Every physical
   value is read from PRS2_LIQUIDS and LAB_PRESS (g and the
   manometer density), and the standing manometer difference is
   pressDhMm's own formula on the selected liquid, rendered by
   the kit manometer at its 1 mm least count: the difference
   the learner reads by eye off the two arm levels is the value
   the record button stamps. Depths stand on the shipped slider
   grid, 0.10 to 0.60 m in 0.05 m steps. */
const PRS2_LIQUIDS={
  water:LAB_PRESS.liquids.water,
  glycerine:LAB_PRESS.liquids.glycerine,
  kerosene:{ar:"كيروسين",en:"Kerosene",rho:820}
};
const PRS2_KEYS=["water","glycerine","kerosene"];
function prs2DhMm(k,h){return Math.round(PRS2_LIQUIDS[k].rho*h/LAB_PRESS.manoRho*1000);}
const PRS2={
  GEO:{W:360,H:384,YS:64,PPM:356,
    band:{x:148,y:50,w:128,h:238},
    grip:{x:152,w:30,dy:-9,h:18},
    valve:{x:244,y:0,w:56,h:42},
    deck:{x:4,y:308,w:352,h:56},
    padM2:{x:12,y:330,w:36,h:24},padM:{x:52,y:330,w:36,h:24},padP:{x:92,y:330,w:36,h:24},padP2:{x:132,y:330,w:36,h:24},
    win:{x:180,y:330,w:168,h:24}},
  FILL:{water:["prsWatG","rgb(150,195,225)","rgb(84,150,205)"],glycerine:["prsGlyG","rgb(243,203,110)","rgb(217,164,65)"],kerosene:["prsKerG","rgb(178,219,199)","rgb(96,172,148)"]}
};
function prs2YtoDepth(y){const G=PRS2.GEO;return Math.max(0.10,Math.min(0.60,Math.round((y-G.YS)/G.PPM*20)/20));}
function prs2DepthToY(h){const G=PRS2.GEO;return G.YS+h*G.PPM;}
function prs2DeckSVG(b){
  const G=PRS2.GEO;
  const pad=(g,label,sel)=>`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="5" fill="#0b1a21" stroke="${sel?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${sel?2.2:1.2}"/><text x="${(g.x+g.w/2).toFixed(1)}" y="${(g.y+16).toFixed(1)}" text-anchor="middle" style="fill:${sel?"#fbbf24":"#57e389"};font-size:10.5px;font-weight:700">${label}</text>`;
  const lbl=(x,txt)=>`<text x="${x}" y="326" text-anchor="middle" style="fill:#9aa5b3;font-size:8px;font-weight:700">${txt}</text>`;
  return `<rect x="${G.deck.x}" y="${G.deck.y}" width="${G.deck.w}" height="${G.deck.h}" rx="7" fill="#232932" stroke="#12161c" stroke-width="0.8"/>
   ${lbl(90,T("خطوات العمق (m)","DEPTH STEPS (m)"))}${lbl(264,T("العمق الواقف h","STANDING DEPTH h"))}
   ${pad(G.padM2,"−0.10",b.sel==="padM2")}${pad(G.padM,"−0.05",b.sel==="padM")}${pad(G.padP,"+0.05",b.sel==="padP")}${pad(G.padP2,"+0.10",b.sel==="padP2")}
   <rect x="${G.win.x}" y="${G.win.y}" width="${G.win.w}" height="${G.win.h}" rx="5" fill="#0b1a21" stroke="${b.sel==="probe"?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${b.sel==="probe"?2.2:1.2}"/>
   <text x="${G.win.x+G.win.w/2}" y="${G.win.y+16}" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:12px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">h = ${b.depth.toFixed(2)} m</text>`;
}
function press2SceneInner(session){
  const b=session.bench,G=PRS2.GEO,YS=G.YS;
  const yOf=h=>YS+h*G.PPM;
  let scale="";
  for(let i=0;i<=12;i++){
    const v=i*0.05,y=yOf(v),len=i%2===0?13:8;
    scale+=`<line class="${i%2===0?"ins-tick-l":"ins-tick"}" x1="56" y1="${y.toFixed(1)}" x2="${(56-len).toFixed(1)}" y2="${y.toFixed(1)}"/>`;
    if(i%2===0)scale+=`<text class="ins-num-sm" x="34" y="${(y+3).toFixed(1)}" text-anchor="middle">${v.toFixed(1)}</text>`;
  }
  const py=yOf(b.depth);
  const F=PRS2.FILL[b.liq];
  return `<defs>
    <linearGradient id="prsWatG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgb(150,195,225)"/><stop offset="1" stop-color="rgb(84,150,205)"/></linearGradient>
    <linearGradient id="prsGlyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgb(243,203,110)"/><stop offset="1" stop-color="rgb(217,164,65)"/></linearGradient>
    <linearGradient id="prsKerG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgb(178,219,199)"/><stop offset="1" stop-color="rgb(96,172,148)"/></linearGradient>
    <linearGradient id="prsGlassG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".30"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".06"/><stop offset="1" stop-color="#ffffff" stop-opacity=".22"/></linearGradient>
    <linearGradient id="prsMetalG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa2a8"/><stop offset=".5" stop-color="#dde2e6"/><stop offset="1" stop-color="#79828a"/></linearGradient>
   </defs>
   <ellipse cx="186" cy="289" rx="126" ry="4" fill="#000" opacity=".10"/>
   <rect class="pp-bench" x="8" y="286" width="344" height="7"/>
   <rect class="pp-benchfront" x="8" y="293" width="344" height="7"/>
   <rect class="ins-plate" x="14" y="50" width="48" height="234" rx="3"/>
   <rect class="pp-shade" x="16.5" y="53" width="6" height="228" rx="3"/>
   <rect class="pp-shade-d" x="53.5" y="53" width="6" height="228" rx="3"/>
   <line class="ins-datum" x1="56" y1="${YS}" x2="56" y2="${yOf(0.6).toFixed(1)}" opacity=".4"/>
   ${scale}
   <text class="ins-num-sm" x="34" y="${YS-8}" text-anchor="middle">m</text>
   ${b.sel==="probe"?`<rect x="${G.band.x}" y="${G.band.y}" width="${G.band.w}" height="${G.band.h}" fill="#fbbf24" opacity="0.07"/>`:""}
   <path d="M74 ${YS} Q185 ${(YS+4).toFixed(1)} 296 ${YS} L296 270 Q296 282 284 282 L86 282 Q74 282 74 270 Z" fill="url(#${F[0]})" opacity=".55"/>
   <path class="ins-glass" d="M70 40 L70 272 Q70 286 84 286 L286 286 Q300 286 300 272 L300 40"/>
   <path d="M70 40 L70 272 Q70 286 84 286 L286 286 Q300 286 300 272 L300 40" fill="url(#prsGlassG)" stroke="none"/>
   <path d="M74 ${YS} Q185 ${(YS+4).toFixed(1)} 296 ${YS} L296 270 Q296 282 284 282 L86 282 Q74 282 74 270 Z" fill="url(#${F[0]})" opacity=".30"/>
   <path class="ins-meniscus" d="M74 ${YS} Q185 ${(YS+4).toFixed(1)} 296 ${YS}"/>
   <circle cx="112" cy="${YS+72}" r="2" fill="#ffffff" opacity=".5"/>
   <circle cx="252" cy="${YS+118}" r="1.5" fill="#ffffff" opacity=".45"/>
   <circle cx="164" cy="${YS+158}" r="1.2" fill="#ffffff" opacity=".4"/>
   <line class="ins-datum" x1="70" y1="${YS}" x2="300" y2="${YS}" opacity=".5"/>
   <path d="M70 40 Q185 33 300 40" fill="none" stroke="var(--muted)" stroke-width="2"/>
   <rect class="pp-glass" x="79" y="54" width="8" height="196" rx="4"/>
   <rect class="pp-glass" x="284" y="62" width="4" height="150" rx="2"/>
   <line class="lab-setmark" x1="56" y1="${py.toFixed(1)}" x2="182" y2="${py.toFixed(1)}"/>
   <rect x="${G.grip.x}" y="${(py+G.grip.dy).toFixed(1)}" width="${G.grip.w}" height="${G.grip.h}" rx="4" fill="var(--amber)" stroke="var(--ink)" stroke-width="0.8" opacity="${b.sel==="probe"?1:0.75}"/>
   <rect x="197.6" y="30" width="4.8" height="${(py-39).toFixed(1)}" fill="url(#prsMetalG)"/>
   <path d="M209 28 L336 28" fill="none" stroke="var(--muted)" stroke-width="3"/>
   <rect x="269.2" y="17" width="5.6" height="5" fill="url(#prsMetalG)" stroke="var(--ink)" stroke-width=".8"/>
   <rect x="258.5" y="20.5" width="27" height="15" rx="3.5" fill="url(#prsMetalG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="261.5" y="23" width="4" height="10" rx="2" fill="#ffffff" opacity=".25"/>
   <g>
    <g transform="rotate(${b.valveOpen?90:0} 272 11)">
     <circle cx="272" cy="11" r="9.5" fill="var(--surface)" stroke="${b.valveOpen?"var(--teal)":"var(--red)"}" stroke-width="2.6"/>
     <line x1="272" y1="11" x2="272" y2="2.8" stroke="${b.valveOpen?"var(--teal)":"var(--red)"}" stroke-width="2.2" stroke-linecap="round"/>
     <line x1="272" y1="11" x2="279.1" y2="15.1" stroke="${b.valveOpen?"var(--teal)":"var(--red)"}" stroke-width="2.2" stroke-linecap="round"/>
     <line x1="272" y1="11" x2="264.9" y2="15.1" stroke="${b.valveOpen?"var(--teal)":"var(--red)"}" stroke-width="2.2" stroke-linecap="round"/>
     <circle cx="272" cy="3.9" r="1.9" fill="${b.valveOpen?"var(--teal)":"var(--red)"}"/>
    </g>
    <circle cx="272" cy="11" r="2.7" fill="url(#prsMetalG)" stroke="var(--ink)" stroke-width=".9"/>
    ${b.sel==="valve"?`<circle cx="272" cy="11" r="15" fill="none" stroke="var(--amber)" stroke-width="2.2" stroke-dasharray="5 4"/>`:""}
   </g>
   <rect x="191" y="23.5" width="18" height="9" rx="2" fill="url(#prsMetalG)" stroke="var(--ink)" stroke-width="1"/>
   <rect x="184" y="${(py-9).toFixed(1)}" width="32" height="18" rx="8" fill="url(#prsMetalG)" stroke="var(--ink)" stroke-width="1.4"/>
   <rect x="188.5" y="${(py-6).toFixed(1)}" width="5" height="12" rx="2.5" fill="#ffffff" opacity=".25"/>
   <circle cx="200" cy="${py.toFixed(1)}" r="3.6" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num-sm" x="354" y="52" text-anchor="end">${T("إلى المانومتر","To the manometer")}</text>
   ${prs2DeckSVG(b)}`;
}
/* ---------- F2 descriptor: Experiment 9, paradigm interaction ---------- */
Object.assign(LAB_DEFS,{
  9:{
    n:9,kind:"bench",
    formula:"P = \\rho\\,g\\,h",
    init(session){
      session.bench={liq:"water",depth:0.30,gLiq:null,valveOpen:false,sel:"probe",tblOpen:false};
    },
    instructions:{
      ar:{
        aim:"استخراج كثافة سائل الخزان من قياسات ضغطه عند أعماق مختلفة: اختر سائل الخزان من الشرائح أعلى مساحة العمل (الماء وكثافته المعلنة ρ تساوي 1000 kg/m³، أو الجليسرين ρ تساوي 1260 kg/m³، أو الكيروسين ρ تساوي 820 kg/m³)، واخفض مجس الضغط بيدك داخل الخزان إلى أعماق تختارها على شبكة 0.05 m بين 0.10 و0.60 m، واقرأ بعينك فرق الارتفاع Δh على تدريج المانومتر الأنبوبي الذي سائله الزئبق وكثافته المعلنة 13600 kg/m³، فكل صف تسجله يحمل عمقك المضبوط وقراءة المانومتر الواقفة والضغط المحسوب منها P يساوي ρ المانومتر في g في Δh. ثم ترسم المنصة P مقابل h من صفوفك فيخرج خط مستقيم ميله يساوي ρ في g، فتستخرج كثافة سائلك من الميل مقسومًا على g وتقارنها بالكثافة المعلنة. أكمل خمسة أعماق مختلفة لسائل واحد لتسجيل نتيجتك، ولكل سائل صفوفه ورسمه واستخراجه المحفوظة على حدة.",
        idea:"ضغط السائل عند نقطة داخله لا يأتي من وزن عمود الهواء فوقه، بل من وزن السائل نفسه فوق تلك النقطة: كلما نزلت أعمق زاد ارتفاع عمود السائل فوقك، فيزداد الضغط بالعلاقة P يساوي ρ في g في h، حيث ρ كثافة السائل وh العمق تحت السطح الحر، فيتناسب الضغط طرديًا مع العمق. لكن كيف نقيس ضغطًا داخل سائل؟ المانومتر الأنبوبي على شكل U يحوّل الضغط إلى فرق ارتفاع تراه عينك: يوصل أحد ذراعيه بمجس الضغط الغائص في السائل ويترك الذراع الآخر مفتوحًا للهواء، فيدفع ضغط السائل عمود الزئبق الكثيف إلى أسفل في ذراع المجس وإلى أعلى في الذراع المفتوح، ويستقر فرق الارتفاع Δh بحيث يساوي الضغط المقاس ρ المانومتر في g في Δh. وبما أن سائل المانومتر أكثف من سائل الخزان بكثير، تكون فروق الارتفاع صغيرة وتحتاج قراءة دقيقة على مستوى العين، ولهذا يقسم خط أفضل مطابقة عبر أعماق كثيرة خطأ القراءة الواحدة على المدى كله.",
        steps:[
          "اختر سائل الخزان من الشرائح أعلى مساحة العمل، ولاحظ كثافته المعلنة في سطر الحالة، وكثافة سائل المانومتر المعلنة 13600 kg/m³، وتبديل السائل يبدل استجابة المانومتر عند العمق نفسه بينما تبقى صفوف كل سائل محفوظة على حدة.",
          "افتح الصمام قبل أي قياس: الصمام هو العجلة اليدوية المرسومة على الخرطوم أعلى الخزان، يبدأ مغلقًا وما دام مغلقًا يبقى عمودا المانومتر متساويين ويُرفض تسجيل أي صف، فالمس العجلة نفسها في المشهد لفتحها (تدور ربع لفة ويخضر لونها)، ولمسها مرة أخرى يغلق الصمام فيعود العمودان إلى التساوي.",
          "اضبط عمق المجس بيدك: اسحب المجس نفسه أو مقبضه الكهرماني على خط الضبط داخل الخزان إلى أعلى أو أسفل، فيتحرك المجس على شبكة 0.05 m نفسها ويظهر العمق الواقف في كل لحظة في نافذة اللوحة أسفل المشهد، وهو الرقم الذي يدخل الصف عند التسجيل. ودقق الموضع بوسادات خطوات العمق المرسومة في اللوحة نفسها: وسادة ±0.05 m للخطوة الدقيقة ووسادة ±0.10 m للاقتراب السريع، وكل لمسة وسادة تعمل عند الضغط عليها مباشرة. وقارن موضع المجس بتدريج العمق المرسوم بجانب الخزان وصفره عند سطح السائل.",
          "اقرأ المانومتر بعينك: بين ذراعيه تدريج ملليمتري أصغر قسم فيه 1 mm وقيمه تكبر إلى أعلى. اقرأ مستوى سطح الزئبق في كل ذراع على حدة مقابل التدريج، وفرق الارتفاع Δh يساوي قراءة الذراع المفتوح (الأعلى) ناقص قراءة ذراع المجس (الأدنى). المستويان يستقران دائمًا على قسمين صحيحين من التدريج، فقراءة صادقة على مستوى العين تعطي الفرق الصحيح بالملليمتر.",
          "اضغط زر «تسجيل الصف» أسفل مساحة العمل: يختم الصف سائلك وعمقك الواقف وفرق الارتفاع كما يقف على تدريج المانومتر في هذه اللحظة والضغط المحسوب منه، بلا كتابة في أي خانة. تسجيل العمق نفسه مرة أخرى يستبدل صفّه القديم.",
          "كرر القياس عند أعماق مختلفة حتى تحصل على ٥ صفوف على الأقل بأعماق مختلفة لسائل واحد، ووزّع الأعماق على المدى كله من الضحل 0.10 m إلى العميق 0.60 m، فالأعماق المتقاربة وحدها تجعل الميل رهن خطأ ملليمتر واحد.",
          "جرّب السائلين الآخرين إن شئت وسجل صفوفهما أيضًا، ثم افتح جدول القراءات من زره داخل مساحة العمل للمراجعة، وانزل إلى قسم «الرسم والاستخراج» أسفل مساحة العمل: اختر سائلك من شرائحه هناك إن سجلت أكثر من سائل، واقرأ خطوة الميل بأرقامك، وقارن كثافتك المستخرجة بالكثافة المعلنة ونسبة خطئك، ثم اضغط زر إنهاء التجربة."
        ],
        extract:"من أرقامك أنت: ترسم المنصة نقاط الضغط P مقابل العمق h لصفوف سائلك وتلائمها بخط أفضل مطابقة بالمربعات الصغرى، والميل يساوي تغيّر الضغط على خطك ΔP عبر مدى أعماق صفوفك مقسومًا على ذلك المدى، ولأن الميل يساوي ρ في g فكثافة السائل المستخرجة هي ρ تساوي الميل مقسومًا على g، وg تساوي 9.81 m/s² مطبوعة برقمها في اللوحة. تُقارن كثافتك بالكثافة المعلنة لسائلك وتُحسب نتيجتك 100 ناقص نسبة الخطأ. والبوابات معلنة وصادقة: لا تسجيل والصمام مغلق لأن المانومتر لا يستقبل ضغط المجس أصلًا والعمودان متساويان؛ ولا استخراج قبل خمسة صفوف بأعماق مختلفة لسائل واحد لأن الميل يحتاج مدى العمق كله؛ وصفّ سجلته ثم أعدت قياسه يُستبدل لا يتضاعف.",
        watch:"أخطاء شائعة: قراءة ذراع واحدة من المانومتر بدل طرح المستويين، فالضغط يسكن في الفرق بينهما لا في مستوى واحد. والقراءة من زاوية مائلة، فالمنيّة والتدريج يُقرآن على مستوى العين وإلا دخل خطأ المنظر. والتسجيل قبل فتح الصمام أو بعد إغلاقه من جديد، فبلا صمام مفتوح لا يصل ضغط المجس إلى المانومتر. وحشد الأعماق في مدى ضيق قريب، فخطأ ملليمتر واحد على تدريج المانومتر يهيمن على ميل خط قصير المدى. والخلط بين السوائل عند تبديل الشريحة في منتصف العمل، فلكل سائل صفوفه المحفوظة ورسمه واستخراجه. وحذف صفوف من الجدول حتى تسقط بوابة الخمسة أعماق بعد اكتمالها."
      },
      en:{
        aim:"To extract the density of the tank liquid from pressure measurements at different depths: choose the tank liquid from the chips above the workspace (water, of stated density rho equal to 1000 kg/m3, glycerine, rho equal to 1260 kg/m3, or kerosene, rho equal to 820 kg/m3), lower the pressure probe by hand inside the tank to depths you choose on the 0.05 m grid between 0.10 and 0.60 m, and read the height difference dh with your eye on the scale of the U-tube manometer, whose liquid is mercury of stated density 13600 kg/m3; every row you record carries your set depth, the standing manometer reading, and the pressure computed from it, P equals rho of the manometer liquid times g times dh. The bench then plots P against h from your rows, giving a straight line whose slope equals rho times g, and you extract the density of your liquid as the slope divided by g and compare it with the stated density. Complete five different depths for one liquid to record your result, and every liquid keeps its own rows, graph and extraction separately.",
        idea:"The pressure at a point inside a liquid does not come from the air above it; it comes from the weight of the liquid itself above that point. The deeper you go, the taller the column of liquid above you, and the pressure grows according to P equals rho times g times h, where rho is the density of the liquid and h is the depth below the free surface, so pressure is directly proportional to depth. But how do you measure a pressure inside a liquid? The U-tube manometer turns pressure into a height difference your eye can read: one arm connects to the pressure probe immersed in the liquid and the other arm is left open to the air, so the liquid pressure pushes the dense mercury column down in the probe arm and up in the open arm, and the height difference dh settles so that the measured pressure equals rho of the manometer liquid times g times dh. Because the manometer liquid is far denser than the tank liquid, the height differences are small and need a careful reading at eye level, which is why a best fit line across many depths divides the error of a single reading over the whole span.",
        steps:[
          "Choose the tank liquid from the chips above the workspace, and note its stated density in the state line, and the stated density of the manometer liquid, 13600 kg/m3. Changing the liquid changes the manometer response at the same depth, while the rows of every liquid are kept separately.",
          "Open the valve before any measurement: the valve is the handwheel drawn on the hose at the top of the tank. It starts closed, and while it is closed the manometer columns stay level and recording any row is refused, so tap the wheel itself in the scene to open it (it turns a quarter turn and goes green); tapping it again closes the valve and the columns return to level.",
          "Set the probe depth by hand: drag the probe itself, or its amber grip on the set mark line, up or down inside the tank, and the probe moves on the same 0.05 m grid, with the standing depth shown at every moment in the window of the deck at the foot of the scene, which is the number a row records. Refine the position with the depth step pads drawn in the same deck: a ±0.05 m pad for the fine step and a ±0.10 m pad for a quick approach, and every pad tap acts at pointerdown itself. Check the probe position against the depth scale drawn beside the tank, whose zero is at the liquid surface.",
          "Read the manometer with your eye: between its two arms stands a millimetre scale whose smallest division is 1 mm and whose values grow upward. Read the mercury surface level in each arm separately against the scale, and the height difference dh is the reading of the open arm (the higher one) minus the reading of the probe arm (the lower one). The two levels always settle exactly on whole divisions of the scale, so an honest reading at eye level gives the true difference in millimetres.",
          "Press the «Record row» button below the workspace: the row stamps your liquid, your standing depth, the height difference exactly as it stands on the manometer scale at that moment, and the pressure computed from it, with no typing in any box. Recording the same depth again replaces its old row.",
          "Repeat the measurement at different depths until you have at least 5 rows at different depths for one liquid, and spread the depths over the whole range, from the shallow 0.10 m to the deep 0.60 m, because bunched depths leave the slope at the mercy of a single millimetre.",
          "Try the other two liquids if you wish and record their rows too, then open the readings table from its button inside the workspace to review, and go down to the graph and extraction section below the workspace: choose your liquid from its chips there if you recorded more than one, read the slope step with your own numbers, compare your extracted density with the stated density and your percentage error, then press the finish button."
        ],
        extract:"From your own numbers: the bench plots your points of pressure P against depth h for your liquid and fits them with a least squares best fit line, and the slope is the change of pressure along your line, delta P, across the depth span of your rows, divided by that span, and because the slope equals rho times g, the extracted density of the liquid is rho equal to the slope divided by g, with g equal to 9.81 m/s2 printed with its number in the panel. Your density is compared with the stated density of your liquid, and your score is 100 minus the percentage error. The gates are stated and honest: no recording while the valve is closed, because the manometer receives no probe pressure at all and the columns are level; no extraction before five rows at different depths for one liquid, because the slope needs the whole depth span; and a row you recorded and then re-measured is replaced, not duplicated.",
        watch:"Common mistakes: reading only one arm of the manometer instead of subtracting the two levels, for the pressure lives in the difference between them, not in a single level. Reading at a slant, for the meniscus and the scale are read at eye level, otherwise parallax error enters. Recording before opening the valve, or after closing it again, for without an open valve no probe pressure reaches the manometer. Bunching the depths in a narrow, shallow range, for a single millimetre of error on the manometer scale dominates the slope of a short-span line. Mixing liquids up when switching the chip in the middle of the work, for every liquid keeps its own preserved rows, graph and extraction. And deleting rows from the table until the five depth gate falls after it was complete."
      }
    }
  }
});

/* ---------- Exp 9 F2 bench builder ---------- */
function buildPress2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (an HTML slider for the depth and a typed dh
     box) into the unified direct-manipulation shape: the saved
     liquid, depth, graph liquid and valve state carry over
     untouched, the rows live in session.rows and are preserved
     as they are, and only the new interaction fields are added.
     The depth is snapped onto the shipped 0.05 m grid it
     already stands on. */
  if(b.valveOpen===undefined)b.valveOpen=false;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="probe";
  if(PRS2_KEYS.indexOf(b.liq)<0)b.liq="water";
  b.depth=Math.max(0.10,Math.min(0.60,Math.round((+b.depth||0.30)*20)/20));
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 6px">${T("سائل الخزان:","Tank liquid:")}</p>
   <div class="lab-matrow" id="prs2Liqs"></div>
   <p class="small" id="prs2State" style="margin:0 0 8px"></p>
   <div class="lab-duo">
     <div class="lab-scene" id="prs2Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل تجربة ضغط السوائل: اسحب المجس بيدك داخل الخزان لتغيير عمقه، والمس عجلة الصمام على الخرطوم لفتحها أو إغلاقها، والمس وسادات خطوات العمق في لوحة المشهد للضبط الدقيق، والأسهم تنقّل الاختيار بين التحكمات واليمين واليسار يغيّران العمق","The pressure in liquids workspace: drag the probe by hand inside the tank to change its depth, tap the valve wheel on the hose to open or close it, tap the depth step pads in the scene deck for fine setting, and the arrow keys move the selection between the controls, with right and left changing the depth")}"><svg id="prs2Svg" viewBox="0 0 ${PRS2.GEO.W} ${PRS2.GEO.H}" style="touch-action:none" role="img" aria-label="${T("خزان سائل فيه مجس ضغط يُسحب بيدك على عمق يقاس بتدريج بجانب الخزان، وصمام بعجلة يدوية على خرطومه، ولوحة خطوات عمق ونافذة عمق واقف أسفل المشهد","A tank of liquid with a pressure probe you drag by hand to a depth read on a scale beside the tank, a handwheel valve on its hose, and a deck of depth step pads and a standing depth window at the foot of the scene")}"></svg></div>
     <div class="lab-scene" id="prs2Mano" dir="ltr"></div>
   </div>
   <p class="small" id="prs2Note" style="margin-top:8px"></p>
   <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
     <button type="button" class="btn ghost" id="prs2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="prs2RecBtn" style="flex:1;min-height:52px;min-width:150px">${T("تسجيل الصف","Record row")}</button>
     <span class="lab-chip" id="prs2Stat"></span>
   </div>
   <p class="small lab-hint" id="prs2Hint"></p>
   <div id="prs2TblPanel" style="display:none"></div>
   <div id="prs2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#prs2Hint");
  const svg=q("#prs2Svg");
  const paintChips=()=>{
    const w=q("#prs2Liqs");if(!w)return;
    w.innerHTML=PRS2_KEYS.map(k=>`<button type="button" class="lab-chip${k===b.liq?" on":""}${session.rows.some(r=>r.liq===k)?" done":""}" data-liq="${k}">${LANG==="en"?PRS2_LIQUIDS[k].en:PRS2_LIQUIDS[k].ar}</button>`).join("");
    w.querySelectorAll("button[data-liq]").forEach(x=>{x.onclick=()=>{if(session.finished)return;b.liq=x.dataset.liq;paintAll();};});
  };
  const paintScene=()=>{
    if(svg)svg.innerHTML=press2SceneInner(session);
    const mn=q("#prs2Mano");if(mn)mn.innerHTML=LAB_INSTRUMENTS.manometer(b.valveOpen?prs2DhMm(b.liq,b.depth):0);
    const L=PRS2_LIQUIDS[b.liq];
    const st=q("#prs2State");
    if(st)st.innerHTML=T("سائل الخزان: ","Tank liquid: ")+"<b>"+(LANG==="en"?L.en:L.ar)+"</b>"+T(" · كثافته المعلنة "," · its stated density ")+"<b dir=\"ltr\">ρ = "+L.rho+" kg/m³</b>"+T(" · سائل المانومتر: زئبق، كثافته المعلنة "," · manometer liquid: mercury, stated density ")+"<b dir=\"ltr\">ρ = "+LAB_PRESS.manoRho+" kg/m³</b>"+T(" · الصمام: "," · valve: ")+"<b>"+(b.valveOpen?T("مفتوح","Open"):T("مغلق","Closed"))+"</b>";
    const nt=q("#prs2Note");
    if(nt)nt.textContent=b.valveOpen
      ?T("الصمام مفتوح والمانومتر يستجيب لعمق المجس: اقرأ مستوى الزئبق في كل ذراع على التدريج الملليمتري واطرح الأدنى من الأعلى لتحصل على Δh بنفسك، ثم سجّل الصف فيُختم الفرق كما يقف.","The valve is open and the manometer responds to the probe depth: read the mercury level in each arm on the millimetre scale and subtract the lower from the higher to get Δh yourself, then record the row and the difference is stamped exactly as it stands.")
      :T("الصمام مغلق وعمودا المانومتر متساويان: المس عجلة الصمام على الخرطوم أعلى الخزان لفتحه قبل أي قياس، فالتسجيل مرفوض والصمام مغلق.","The valve is closed and the manometer columns are level: tap the valve wheel on the hose at the top of the tank to open it before any measurement, for recording is refused while the valve is closed.");
    const tb=q("#prs2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
    const sc=q("#prs2Stat");
    if(sc)sc.textContent=T("صفوف هذا السائل: ","Rows for this liquid: ")+new Set(session.rows.filter(r=>r.liq===b.liq).map(r=>r.h)).size+T(" من 5 أعماق"," of 5 depths");
  };
  const paintAll=()=>{paintChips();paintScene();paintPress2Data(session);};
  session._prs2Paint=paintAll;
  const toggleValve=()=>{
    if(session.finished)return;
    b.sel="valve";
    b.valveOpen=!b.valveOpen;
    paintScene();
    hint.textContent=b.valveOpen?T("فُتح الصمام: يستجيب المانومتر الآن لعمق المجس، ويمكنك تسجيل الصفوف كالمعتاد.","Valve opened: the manometer now responds to the probe depth, and you can record rows as usual."):T("أُغلق الصمام: عاد عمودا المانومتر متساويين، والتسجيل متوقف حتى تفتح الصمام.","Valve closed: the manometer columns are level again, and recording is paused until you open the valve.");
  };
  const setDepth=(v,light)=>{
    v=Math.max(0.10,Math.min(0.60,Math.round(v*20)/20));
    if(v===b.depth){if(!light)paintScene();return;}
    b.depth=v;
    if(light)paintScene();else paintAll();
  };
  const stepDepth=(d,sel)=>{
    if(session.finished)return;
    b.sel=sel;setDepth(b.depth+d,true);
    hint.textContent=T("خطوة عمق: العمق الواقف في نافذة اللوحة الآن ","Depth step: the standing depth in the deck window is now ")+b.depth.toFixed(2)+T(" m. تابع بسحب المجس بيدك أو بوسادات الخطوة حتى العمق الذي تختاره."," m. Continue by dragging the probe by hand or with the step pads to the depth you choose.");
  };
  const record=()=>{
    if(session.finished)return;
    if(!b.valveOpen){hint.textContent=T("الصمام مغلق: افتح الصمام بلمس عجلته على الخرطوم أولًا، لأن المانومتر لا يستقبل ضغط المجس والصمام مغلق، فلا يمكن تسجيل أي صف.","The valve is closed: open the valve by tapping its wheel on the hose first, because the manometer receives no probe pressure while the valve is closed, so no row can be recorded.");return;}
    const dh=prs2DhMm(b.liq,b.depth);
    const row={liq:b.liq,h:b.depth,dh:dh,P:LAB_PRESS.manoRho*LAB_PRESS.g*dh/1000};
    const ix=session.rows.findIndex(rw=>rw.liq===row.liq&&rw.h===row.h);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    hint.textContent=T("سُجل الصف في الجدول: العمق ","Row recorded in the table: depth ")+b.depth.toFixed(2)+T(" m وفرق الارتفاع "," m and height difference Δh ")+dh+T(" mm كما وقف على تدريج المانومتر. غيّر العمق بسحب المجس وكرر القياس."," mm, exactly as it stood on the manometer scale. Change the depth by dragging the probe and repeat the measurement.");
    paintAll();
  };
  session._prs2Record=record;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#prs2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#prs2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  q("#prs2RecBtn").onclick=()=>{b.sel="probe";record();};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     the letterbox aware transform, so the repaints (which
     replace only the inner content) never drop a drag or its
     pointer capture. Taps act at pointerdown themselves: the
     valve wheel toggles at pointerdown and each step pad tap
     steps the standing depth by exactly its step at
     pointerdown. The probe itself is dragged by hand
     vertically inside the tank; drags carry their pointer id,
     end at pointerup or pointercancel, and are never cancelled
     by a pointermove that reports no button held. Every
     conversion reads the one PRS2.GEO definition the scene
     itself is drawn from. */
  const G=PRS2.GEO;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/G.W,r.height/G.H);
    const ox=(r.width-G.W*sc)/2,oy=(r.height-G.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,R)=>p.x>=R.x&&p.x<=R.x+R.w&&p.y>=R.y&&p.y<=R.y+R.h;
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  if(svg){
    svg.addEventListener("pointerdown",e=>{
      if(session.finished)return;
      if(drag){
        let cap=false;
        try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
        if(cap)return;
        drag=null;
      }
      const p=svgPt(e);
      if(inRect(p,G.valve)){toggleValve();e.preventDefault();return;}
      if(inRect(p,G.padM2)){stepDepth(-0.10,"padM2");e.preventDefault();return;}
      if(inRect(p,G.padM)){stepDepth(-0.05,"padM");e.preventDefault();return;}
      if(inRect(p,G.padP)){stepDepth(0.05,"padP");e.preventDefault();return;}
      if(inRect(p,G.padP2)){stepDepth(0.10,"padP2");e.preventDefault();return;}
      const py=prs2DepthToY(b.depth);
      const onGrip=p.x>=G.grip.x&&p.x<=G.grip.x+G.grip.w&&p.y>=py+G.grip.dy&&p.y<=py+G.grip.dy+G.grip.h;
      if(inRect(p,G.band)||onGrip){
        /* The probe keeps its grab offset (Round 5 drag audit):
           the band covers the whole tube, and the absolute mapping
           used to snap the depth at the press itself. */
        drag={pid:e.pointerId,off:p.y-py};
        b.sel="probe";
        try{svg.setPointerCapture(e.pointerId);}catch(err){}
        e.preventDefault();paintSoon();
        return;
      }
    });
    svg.addEventListener("pointermove",e=>{
      if(!drag)return;
      if(drag.pid!=null&&e.pointerId!==drag.pid)return;
      /* The drag ends at pointerup or pointercancel, never at
         a move: a held move is not trusted to carry the
         buttons bitfield, because some input pipelines
         deliver held moves with buttons unset. A stale drag
         is cleared at the next pointerdown instead. */
      const p=svgPt(e);
      applyDrag(p);
    });
    /* The drag math, factored out so the release point can be run
       through it at pointerup (Round 5 drag audit). */
    const applyDrag=p=>{setDepth(prs2YtoDepth(p.y-drag.off),true);};
    const endDrag=e=>{
      if(drag&&e.pointerId===drag.pid){
        if(e.type==="pointerup"){const p=svgPt(e);if(p)applyDrag(p);}
        drag=null;paintScene();
      }
    };
    svg.addEventListener("pointerup",endDrag);
    svg.addEventListener("pointercancel",endDrag);
  }
  const sceneBox=q("#prs2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const order=["probe","valve","padM","padP"];
    let ix=order.indexOf(b.sel);if(ix<0)ix=0;
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();b.sel=order[(ix+(e.key==="ArrowDown"?1:-1)+order.length)%order.length];paintScene();return;}
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      const d=e.key==="ArrowRight"?1:-1;
      if(b.sel==="padM"||b.sel==="padP"||b.sel==="probe")setDepth(b.depth+d*0.05,true);
      else{b.sel=order[(ix+d+order.length)%order.length];paintScene();}
      return;
    }
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.sel==="valve")toggleValve();
      else if(b.sel==="padM")stepDepth(-0.05,"padM");
      else if(b.sel==="padP")stepDepth(0.05,"padP");
      paintScene();
    }
  });
  paintAll();
}

/* ---------- Exp 9 F2 readings table, graph and extraction ---------- */
function paintPress2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#prs2TblPanel"),pG=stage.querySelector("#prs2Data");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  const tb=stage.querySelector("#prs2TblBtn");
  if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+rows.length+")";
  /* ----- readings table (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: كثافات سوائل الخزان: الماء ","The stated bench constants: the tank liquid densities: water ")}<b dir="ltr">1000</b>${T(" والجليسرين "," , glycerine ")}<b dir="ltr">1260</b>${T(" والكيروسين "," and kerosene ")}<b dir="ltr">820 kg/m³</b>${T("، وسائل المانومتر زئبق كثافته "," , the manometer liquid is mercury of density ")}<b dir="ltr">13600 kg/m³</b>${T(" وتدريجه أصغر قسم فيه "," and its scale has a least count of ")}<b dir="ltr">1 mm</b>${T("، وg تساوي "," , and g equals ")}<b dir="ltr">9.81 m/s²</b>${T(". ضغط كل صف محسوب من فرق الارتفاع كما وقف على تدريج المانومتر: P تساوي كثافة سائل المانومتر في g في Δh، ولكل سائل صفوفه المحفوظة على حدة."," . The pressure of every row is computed from the height difference exactly as it stood on the manometer scale: P equals the manometer liquid density times g times Δh, and every liquid keeps its own preserved rows.")}</p>`;
  if(rows.length){
    th+=`<table class="tt"><thead><tr><th>${T("السائل","Liquid")}</th><th>${T("العمق h (م)","Depth h (m)")}</th><th>${T("فرق الارتفاع Δh (مم)","Height difference Δh (mm)")}</th><th>${T("الضغط P (Pa)","Pressure P (Pa)")}</th><th></th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${LANG==="en"?PRS2_LIQUIDS[r.liq].en:PRS2_LIQUIDS[r.liq].ar}</td><td dir="ltr">${(+r.h).toFixed(2)}</td><td dir="ltr">${(+r.dh).toFixed(0)}</td><td dir="ltr">${(+r.P).toFixed(0)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-dprs2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد: افتح الصمام بلمس عجلته، واسحب المجس بيدك إلى عمق تختاره، واقرأ فرق الارتفاع على المانومتر، ثم سجّل الصف، وكرر عند خمسة أعماق مختلفة لسائل واحد.","No rows yet: open the valve by tapping its wheel, drag the probe by hand to a depth you choose, read the height difference on the manometer, then record the row, and repeat at five different depths for one liquid.")}</p>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-dprs2]").forEach(bt=>bt.onclick=()=>{session.rows.splice(+bt.dataset.dprs2,1);if(session._prs2Paint)session._prs2Paint();else paintPress2Data(session);});
  /* ----- graph and extraction (below the workspace) ----- */
  let out=`<h3 style="margin:12px 0 4px">${T("كثافة السائل هي ميل خط الضغط ضد العمق على g","The density of the liquid is the slope of the line of pressure against depth, over g")}</h3>`;
  const liqs=PRS2_KEYS.filter(lk=>rows.some(r=>r.liq===lk));
  if(!liqs.length){
    out+=`<p class="small" style="margin:6px 0 0">${T("سجّل صفوفك الأولى من مساحة العمل: افتح الصمام واسحب المجس إلى أعماق مختلفة وسجّل صفوفها، فلكل سائل رسمه واستخراجه الخاص بعد اكتمال أعماقه الخمسة.","Record your first rows from the workspace: open the valve, drag the probe to different depths and record their rows, for every liquid has its own graph and extraction once its five depths are complete.")}</p>`;
    pG.innerHTML=out;
    return;
  }
  if(!b.gLiq||liqs.indexOf(b.gLiq)<0){
    let best=liqs[0],bn=0;
    liqs.forEach(lk=>{const c=new Set(rows.filter(r=>r.liq===lk).map(r=>r.h)).size;if(c>bn){bn=c;best=lk;}});
    b.gLiq=best;
  }
  out+=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">${liqs.map(lk=>`<button type="button" class="btn sm ${lk===b.gLiq?"amber":"ghost"}" data-gliq2="${lk}">${LANG==="en"?PRS2_LIQUIDS[lk].en:PRS2_LIQUIDS[lk].ar} (${new Set(rows.filter(r=>r.liq===lk).map(r=>r.h)).size})</button>`).join("")}</div>`;
  const L=PRS2_LIQUIDS[b.gLiq];
  const rs=rows.filter(r=>r.liq===b.gLiq);
  const distinct=new Set(rs.map(r=>r.h)).size;
  if(distinct<5){
    out+=`<p class="small" style="margin:6px 0 0">${T("سجّل صفوفًا عند ","Record rows at ")}${AR(5)}${T(" أعماق مختلفة لسائل واحد لفتح الرسم والاستخراج. سائلك المختار له الآن "," different depths for one liquid to unlock the graph and extraction. Your selected liquid currently has ")}${AR(distinct)}${T(" من "," of ")}${AR(5)}${T(".",".")}</p>`;
    pG.innerHTML=out;
    pG.querySelectorAll("button[data-gliq2]").forEach(x=>{x.onclick=()=>{b.gLiq=x.dataset.gliq2;paintPress2Data(session);};});
    return;
  }
  const fit=labFit(rs,"h","P");
  if(!fit||!(fit.slope>0)){
    out+=`<p class="small" style="margin:6px 0 0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
    pG.innerHTML=out;
    pG.querySelectorAll("button[data-gliq2]").forEach(x=>{x.onclick=()=>{b.gLiq=x.dataset.gliq2;paintPress2Data(session);};});
    return;
  }
  const slope=fit.slope,inter=fit.inter;
  const rho=slope/LAB_PRESS.g,acc=L.rho;
  const hs=rs.map(r=>r.h),hLo=Math.min.apply(null,hs),hHi=Math.max.apply(null,hs);
  const dDepth=hHi-hLo,dP=slope*dDepth;
  const pctErr=Math.abs(rho-acc)/acc*100;
  const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
  out+=`<p class="small" style="margin:6px 0 0">${T("رسمك من قراءاتك أنت: الضغط P مقابل العمق h لصفوف ","Your graph, from your own readings: the pressure P against the depth h for your ")}${LANG==="en"?L.en:L.ar}${T("، مع خط أفضل مطابقة بالمربعات الصغرى."," rows, with a least squares best fit line.")}</p>`;
  out+=labPlot12(rs.map(r=>({x:r.h,y:r.P})),{prefix:"prs2G",aria:T("رسم الضغط مقابل العمق مع خط أفضل مطابقة","Scatter graph of pressure against depth with the best fit line"),xTitle:T("العمق h (م)","Depth h (m)"),yTitle:T("الضغط P (Pa)","Pressure P (Pa)"),fit:{slope:slope,inter:inter},zeroX:true,zeroY:true,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(0)});
  out+=`<p class="lab-eq" dir="ltr">P = ${slope.toFixed(0)} · h ${inter<0?"-":"+"} ${Math.abs(inter).toFixed(0)}</p>`;
  out+=`<div class="lab-extract">
   <div class="lab-xrow"><span>${T("تغيّر الضغط على خطك عبر مدى أعماقك ΔP","Change of pressure along your line across your depths, ΔP")}</span><b dir="ltr">${dP.toFixed(0)} Pa</b></div>
   <div class="lab-xrow"><span>${T("مدى العمق لصفوفك","Depth span of your rows")}</span><b dir="ltr">${dDepth.toFixed(2)} m</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة = ΔP ÷ مدى العمق","Slope of the best fit line = ΔP ÷ depth span")}</span><b dir="ltr">${dP.toFixed(0)} ÷ ${dDepth.toFixed(2)} = ${slope.toFixed(0)} Pa/m</b></div>
   <div class="lab-xrow"><span>${T("كثافة السائل التي استخرجتها","Your extracted liquid density")}</span><b dir="ltr">${rho.toFixed(0)} kg/m³</b></div>
   <p class="small" dir="ltr" style="text-align:center;margin:4px 0 0">ρ = slope / g = ${slope.toFixed(0)} Pa/m / ${LAB_PRESS.g} m/s² = ${rho.toFixed(0)} kg/m³</p>
   <div class="lab-xrow"><span>${T("الكثافة المعلنة","Stated density")}</span><b dir="ltr">${acc} kg/m³</b></div>
   <div class="lab-xrow"><span>${T("نسبة خطأ نتيجتك","Percentage error of your result")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="prs2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  pG.querySelectorAll("button[data-gliq2]").forEach(x=>{x.onclick=()=>{b.gLiq=x.dataset.gliq2;paintPress2Data(session);};});
  const fb=pG.querySelector("#prs2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const ln=LANG==="en"?L.en:L.ar;
    try{window.LAB_REPORT={n:9,rows:rs.map(r=>[r.liq,+r.h,+r.dh,+r.P.toFixed(0)]),cols:{a:["السائل","Liquid"],b:["العمق h (m)","Depth h (m)"],c:["فرق الارتفاع Δh (mm)","Height difference Δh (mm)"],d:["الضغط P (Pa)","Pressure P (Pa)"]},meta:{liq:b.gLiq,rhoAcc:acc,slope:+slope.toFixed(0)},graph:{pts:rs.map(r=>[+r.h,+r.P.toFixed(0)])},result:{sym:"ρ",value:+rho.toFixed(0),unit:"kg/m³",accepted:acc,errPct:pctErr}};}catch(e){}
    const explain=T(
      "رسمت الضغط P مقابل العمق h من قراءاتك أنت على المانومتر، فجاء ميل خط أفضل مطابقة "+slope.toFixed(0)+" Pa/م. ولأن الميل يساوي ρ في g، استخرجت كثافة "+ln+" مساوية "+rho.toFixed(0)+" كجم/م³، مقابل الكثافة المعلنة "+acc+" كجم/م³، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. المانومتر حوّل كل ضغط إلى فرق ارتفاع قرأته بعينك على تدريج الملليمتر، ودقة طرحك لمستويي الذراعين وتوزيع أعماقك على مدى واسع هما ما جعلا الميل المستخرج دقيقًا.",
      "You plotted the pressure P against the depth h from your own manometer readings, and the slope of the best fit line came out as "+slope.toFixed(0)+" Pa/m. Because the slope equals rho times g, you extracted the density of "+ln+" as "+rho.toFixed(0)+" kg/m3, against the stated density of "+acc+" kg/m3, a percentage error of "+pctErr.toFixed(1)+"%. The manometer turned every pressure into a height difference that you read by eye on the millimetre scale, and the care of your subtraction of the two arm levels, together with spreading your depths over a wide range, is what made the extracted slope accurate.");
    completeExp(session.exp,score,explain);
    if(session._prs2Paint)session._prs2Paint();
  };
}
/* ---------------- Experiment 24: Archimedes' principle ---------------- */
/* ARC2.GEO is the single source of truth for every measurement
   geometry value this bench adds: the hoist crank hit rectangle
   (covering the whole crank drawing, hub, handle and knob at
   every rotation) and the control deck drawn at the foot of the
   scene (the hoist pad and the to-the-bottom pad) are defined
   here once; the scene drawing and every hit test read these
   numbers and nothing else. The apparatus itself, the hoist
   travel, the force model and the cylinder levels all read the
   shipped sources (archSceneSVG, arcTopY, archForceAt,
   LAB_ARCH, archTrueW and the session volumes and starting
   levels drawn by archObjVol and the LAB_DEFS 24 init), so the
   drawn body, the standing meter and the stamped captures can
   never disagree. Captures stamp the standing displayed value
   at the instrument's own granularity: the weights at the
   force meter's 0.1 N (the rounding the instrument itself
   applies) and the volume as the difference of the two
   standing cylinder levels, which stand on the cylinders'
   2 mL grid by construction. */
const ARC2={
  GEO:{W:360,H:384,
    crank:{x:166,y:0,w:68,h:60},
    deck:{x:4,y:308,w:352,h:56},
    padHoist:{x:12,y:330,w:196,h:24},
    padBottom:{x:216,y:330,w:132,h:24}}
};
function arc2DeckSVG(session){
  const b=session.bench,G=ARC2.GEO;
  const hoistLbl=b.travelling?T("الجسم يسافر على الرافعة…","The body is travelling…")
    :b.hoist==="immersed"?T("رفع الجسم من السائل","Lift the body out")
    :b.hoist==="bottom"?T("رفع الجسم عن قاع الحوض","Lift the body off the bottom")
    :T("إنزال الجسم في السائل","Lower the body in");
  const botOn=!b.travelling&&b.hoist==="immersed";
  const pad=(g,label,sel,on)=>`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="5" fill="#0b1a21" stroke="${sel?"var(--amber)":"rgba(125,211,252,.4)"}" stroke-width="${sel?2.2:1.2}" opacity="${on?1:0.45}"/><text x="${(g.x+g.w/2).toFixed(1)}" y="${(g.y+16).toFixed(1)}" text-anchor="middle" style="fill:${sel?"#fbbf24":"#57e389"};font-size:11px;font-weight:700" opacity="${on?1:0.5}">${label}</text>`;
  return `<rect x="${G.deck.x}" y="${G.deck.y}" width="${G.deck.w}" height="${G.deck.h}" rx="7" fill="#232932" stroke="#12161c" stroke-width="0.8"/>
   <text x="110" y="326" text-anchor="middle" style="fill:#9aa5b3;font-size:8px;font-weight:700">${T("وسادة الرافعة","HOIST PAD")}</text>
   <text x="282" y="326" text-anchor="middle" style="fill:#9aa5b3;font-size:8px;font-weight:700">${T("وسادة القاع","BOTTOM PAD")}</text>
   ${pad(G.padHoist,hoistLbl,b.sel==="hoist",!b.travelling)}
   ${pad(G.padBottom,T("إنزال الجسم إلى قاع الحوض","Lower to the bottom"),b.sel==="bottom",botOn)}
   ${b.sel==="crank"?`<circle cx="200" cy="36" r="17" fill="none" stroke="var(--amber)" stroke-width="2.2" stroke-dasharray="5 4"/>`:""}`;
}
function arch2SceneInner(session){
  const inner0=archSceneSVG(session.bench).replace(/^<svg[^>]*>/,"").replace(/<\/svg>\s*$/,"").replace(/<rect id="arcCrankHit"[^>]*>/,"");
  return inner0+arc2DeckSVG(session);
}

/* ---------- F2 descriptor: Experiment 24, paradigm interaction ---------- */
Object.assign(LAB_DEFS,{
  24:{
    n:24,kind:"bench",
    formula:"F_b = \\rho\\,g\\,V",
    init(session){
      const vols={},v1s={};
      Object.keys(LAB_ARCH.objects).forEach(k=>{
        vols[k]=archObjVol(k);
        /* The starting level is paired with the object's
           volume so the displaced level v1 + V never runs past
           the cylinder's 100 mL end: v1 stays in the shipped
           28 to 38 mL band whenever the volume leaves room. */
        const hi=Math.min(19,Math.floor((100-vols[k])/2));
        v1s[k]=2*ri(Math.min(14,hi),hi);
      });
      session.bench={liq:"water",obj:"brass",hoist:"air",pos:0,travelling:false,posFrom:0,posTo:0,hoistT0:0,dest:"air",waArmed:false,vols:vols,v1s:v1s,capW:null,capWa:null,capV:null,sel:"crank",tblOpen:false};
    },
    instructions:{
      ar:{
        aim:"التحقق من قاعدة أرخميدس بقياس قوة الطفو على أجسام معدنية أربعة (نحاس أصفر وألومنيوم وصلب ورصاص، لكل جسم حجم جلسة خاص يظهر لك بالإزاحة): تزن الجسم في الهواء ثم وهو مغمور بالكامل على مقياس القوة الزنبركي الذي أصغر تدريج فيه 0.1 N، وتقيس حجمه بالإزاحة في الأسطوانتين المدرجتين اللتين أصغر تدريج فيهما 2 mL، فتختم المنصة قراءاتك الواقفة بأزرار الختم، ويحمل كل صف قوة الطفو من فرق وزنيك وقوة الطفو المتوقعة ρ في g في V من كثافة سائل الحوض المعلنة (الماء 1000 kg/m³ أو المحلول الملحي 1200 kg/m³) وحجمك المقيس، ثم تقارن المقيس بالمتوقع لكل جسم وتحسب متوسط نسبة الخطأ. أكمل ثلاثة أجسام مختلفة على الأقل لتسجيل نتيجتك، وصفوف كل جسم وسائل محفوظة في الجدول.",
        idea:"حين يغمر جسم في سائل، يدفعه السائل إلى أعلى بقوة تسمى قوة الطفو. مصدرها فرق الضغط: ضغط السائل عند أسفل الجسم أكبر منه عند أعلاه لأن العمق أكبر، فيكون دفع السائل إلى أعلى أكبر من دفعه إلى أسفل، والفرق بينهما هو قوة الطفو. وقاعدة أرخميدس تقول إن قوة الطفو تساوي وزن السائل الذي أزاحه الجسم: F تساوي ρ في g في V، حيث ρ كثافة السائل وV حجم الجسم المغمور، وهو هنا حجم الجسم كله لأننا نغمره بالكامل. ولهذا ينقص الوزن الظاهري للجسم وهو مغمور بمقدار قوة الطفو بالضبط: الوزن الظاهري يساوي الوزن في الهواء ناقص قوة الطفو. فإذا قست الفرق بين الوزنين بنفسك على المقياس، وقست الحجم بعينك على الأسطوانة، واتفق الفرق مع ρ في g في V المحسوبة، فقد تحققت من القاعدة بيدك لا بكتاب.",
        steps:[
          "اختر سائل الحوض من الشرائح أعلى مساحة العمل ولاحظ كثافته المعلنة في سطر الحالة، ثم اختر الجسم من شرائح الأجسام: تبديل السائل أو الجسم يمسح أي أختام لم تسجلها بعد، لأن كل ختم ينتمي إلى الجسم والسائل اللذين قيس عليهما.",
          "اختم الوزن في الهواء: الجسم يتدلى الآن من الرافعة في الهواء، فاقرأ وزنه على مقياس القوة الزنبركي عند مستوى العين (أصغر تدريج 0.1 N) ثم اضغط زر «ختم الوزن في الهواء» فيُحفظ الوزن كما يقف على المقياس بالضبط.",
          "أنزل الجسم في السائل: المس ذراع تدوير الرافعة في المشهد، أو وسادة الرافعة في لوحة المشهد أسفله. يسافر الجسم على الرافعة نحو ثانية ونصف حتى يستقر مغمورًا بالكامل ومعلّقًا بعيدًا عن قاع الحوض، وأثناء السفر يكون غمره جزئيًا فقراءة المقياس ليست وزنًا صالحًا ولا ختم يقبل حتى يستقر.",
          "اختم الوزن الظاهري: اقرأ الوزن الجديد على المقياس نفسه والجسم مستقر مغمورًا بالكامل، ثم اضغط زر «ختم الوزن الظاهري». وإن أنزلت الجسم أكثر بوسادة القاع حتى ارتاح على قاع الحوض ارتخى الحبل وقرأ المقياس صفرًا لأن القاع يحمل الجسم، فهذه ليست قراءة وزن ظاهري والتسجيل مرفوض والجسم على القاع: ارفعه حتى يتدلى مغمورًا بالكامل من جديد.",
          "اختم الحجم من الأسطوانتين: الأسطوانة الأولى تعرض مستوى الماء قبل غمر الجسم والثانية بعده، فاقرأ المستوى عند قاع السطح الهلالي في كلتيهما (أصغر تدريج 2 mL) ثم اضغط زر «ختم الحجم من الأسطوانتين» فيُحفظ الفرق بين المستويين الواقفين حجمًا للجسم.",
          "اضغط زر «تسجيل الصف»: يحسب الصف قوة الطفو من فرق وزنيك المختومين، وقوة الطفو المتوقعة ρ في g في V من كثافة السائل المعلنة وحجمك المختوم، ويحفظ حالة الغمر التي قيس فيها الوزن الظاهري، ثم تُمسح الأختام استعدادًا للقياس التالي.",
          "ارفع الجسم من السائل وكرر القياس لأجسام أخرى حتى تسجل ٣ أجسام مختلفة على الأقل، وجرّب السائل الثاني إن شئت، ثم افتح جدول القراءات من زره داخل مساحة العمل للمراجعة.",
          "انزل إلى قسم الاستخراج أسفل مساحة العمل: يرسم لك قوة الطفو المقيسة مقابل المتوقعة لنقاط صفوفك مع خط يمر بالأصل ميله المثالي 1، ويقارن لكل جسم قوة الطفو التي قستها بالقوة المتوقعة مع نسبة خطأ كل قياس ومتوسط الخطأ، ثم اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ],
        extract:"من أرقامك أنت: قوة الطفو المقيسة في كل صف هي فرق وزنيك المختومين كما وقفا على مقياس القوة، وقوة الطفو المتوقعة هي ρ في g في V من كثافة سائل الحوض المعلنة وحجم الإزاحة الذي ختمته من الأسطوانتين، وg تساوي 9.81 m/s² مطبوعة برقمها في سطر الحالة. نسبة خطأ كل قياس هي الفرق بين المقيس والمتوقع على المتوقع، ونتيجتك هي 100 ناقص متوسط نسب الخطأ. ورسم قوة الطفو المقيسة مقابل المتوقعة يجمع قياساتك كلها في صورة واحدة: لو صدقت القاعدة تمامًا لوقعت النقاط كلها على خط الميل 1 المار بالأصل، وانحراف خط نقاطك عنه يلخص دقة قياسك. والبوابات معلنة وصادقة: لا ختم ولا تسجيل أثناء سفر الرافعة لأن الغمر جزئي؛ ولا ختم للوزن الظاهري قبل أن يستقر الجسم مغمورًا بالكامل في هذا القياس؛ ولا تسجيل والجسم على قاع الحوض لأن القاع يحمله فلا تقيس قوة الطفو شيئًا منه؛ ولا استخراج قبل ثلاثة أجسام مختلفة.",
        watch:"أخطاء شائعة: قراءة المقياس أثناء سفر الرافعة، فالغمر الجزئي يعطي وزنًا بين الوزنين ليس وزنًا ظاهريًا. ووزن الجسم وهو مرتاح على قاع الحوض، فالمقياس يقرأ صفرًا بالحبل المرتخي ولا علاقة لذلك بالطفو. ونسيان أن تبديل الجسم أو السائل يمسح الأختام غير المسجلة، فاختم وسجّل كل قياس على الجسم والسائل اللذين اخترتهما قبل التبديل. وقراءة مستوى الأسطوانة عند أعلى السطح الهلالي بدل قاعه، أو من زاوية مائلة تدخل خطأ المنظر. وتوقّع أن يكون الوزن الظاهري أكبر من الوزن في الهواء، فالطفو ينقص الوزن دائمًا بمقدار وزن السائل المزاح. وحذف صفوف من الجدول حتى تسقط بوابة الأجسام الثلاثة بعد اكتمالها."
      },
      en:{
        aim:"To verify Archimedes' principle by measuring the buoyant force on four metal bodies (brass, aluminium, steel and lead, each with its own session volume that the displacement shows you): you weigh the body in air and then fully immersed on the spring force meter, whose smallest division is 0.1 N, and you measure its volume by displacement in the two graduated cylinders, whose smallest division is 2 mL; the bench stamps your standing readings with the capture buttons, and every row carries the buoyant force from the difference of your two weights and the predicted buoyant force rho times g times V from the stated density of the tank liquid (water 1000 kg/m3 or the salt solution 1200 kg/m3) and your measured volume, then compares measured with predicted for each body and works out the mean percentage error. Complete at least three different bodies to record your result, and the rows of every body and liquid are kept in the table.",
        idea:"When a body is immersed in a liquid, the liquid pushes it upward with a force called the buoyant force. Its origin is the pressure difference: the liquid pressure at the bottom of the body is greater than at its top because the depth is greater, so the upward push of the liquid exceeds its downward push, and the difference between them is the buoyant force. Archimedes' principle states that the buoyant force equals the weight of the liquid displaced by the body: F equals rho times g times V, where rho is the density of the liquid and V is the volume of the immersed body, which here is the whole volume of the body because we immerse it completely. That is why the apparent weight of the body while immersed drops by exactly the buoyant force: the apparent weight equals the weight in air minus the buoyant force. So if you measure the difference between the two weights yourself on the meter, measure the volume with your eye on the cylinder, and the difference agrees with the computed rho times g times V, you have verified the principle with your own hands, not from a book.",
        steps:[
          "Choose the tank liquid from the chips above the workspace and note its stated density in the state line, then choose the body from the body chips: changing the liquid or the body clears any captures you have not recorded yet, because every capture belongs to the body and liquid it was measured on.",
          "Capture the weight in air: the body now hangs from the hoist in air, so read its weight on the spring force meter at eye level (smallest division 0.1 N), then press the «Capture the weight in air» button and the weight is kept exactly as it stands on the meter.",
          "Lower the body into the liquid: tap the hoist crank in the scene, or the hoist pad in the scene deck below it. The body travels on the hoist for about a second and a half until it settles fully immersed, hanging clear of the bottom of the tank, and while it travels its immersion is only partial, so the meter reading is not a valid weighing and no capture is accepted until it settles.",
          "Capture the apparent weight: read the new weight on the same meter with the body settled fully immersed, then press the «Capture the apparent weight» button. If you lower the body further with the bottom pad until it rests on the bottom of the tank, the cord goes slack and the meter reads zero, because the bottom carries the body, so that is not an apparent weight reading and recording is refused while the body is on the bottom: lift it until it hangs fully immersed again.",
          "Capture the volume from the two cylinders: the first cylinder shows the water level before the body is immersed and the second after it, so read the level at the bottom of the meniscus in both (smallest division 2 mL), then press the «Capture the volume from the cylinders» button and the difference of the two standing levels is kept as the volume of the body.",
          "Press the «Record row» button: the row computes the buoyant force from the difference of your two captured weights, and the predicted buoyant force rho times g times V from the stated liquid density and your captured volume, and stores the immersion state in which the apparent weight was measured; the captures are then cleared, ready for the next measurement.",
          "Lift the body out of the liquid and repeat the measurement for other bodies until you have recorded at least 3 different bodies; try the second liquid if you wish, then open the readings table from its button inside the workspace to review.",
          "Go down to the extraction section below the workspace: it plots your measured buoyant force against the predicted force for your rows, with a line through the origin whose ideal slope is 1, and compares, for each body, the buoyant force you measured with the predicted force, with the percentage error of each measurement and the mean error; then press the finish button to save your result."
        ],
        extract:"From your own numbers: the measured buoyant force in every row is the difference of your two captured weights, exactly as they stood on the force meter, and the predicted buoyant force is rho times g times V from the stated density of the tank liquid and the displaced volume you captured from the cylinders, with g equal to 9.81 m/s2 printed with its number in the state line. The percentage error of each measurement is the difference between measured and predicted over the predicted, and your score is 100 minus the mean of the percentage errors. The graph of measured buoyant force against predicted gathers all your measurements into one picture: if the principle held exactly, every point would stand on the line of slope 1 through the origin, and the deviation of your points' line from it summarises the accuracy of your measuring. The gates are stated and honest: no capture and no recording while the hoist travels, because the immersion is partial; no apparent weight capture before the body has settled fully immersed in this measurement; no recording while the body rests on the bottom of the tank, because the bottom carries it, so the buoyant force carries none of it; and no extraction before three different bodies.",
        watch:"Common mistakes: reading the meter while the hoist travels, for partial immersion gives a weight between the two weights that is not an apparent weight. Weighing the body while it rests on the bottom of the tank, for the meter reads zero on the slack cord, which has nothing to do with buoyancy. Forgetting that changing the body or the liquid clears unrecorded captures, so capture and record each measurement on the body and liquid you chose before switching. Reading the cylinder level at the top of the meniscus instead of its bottom, or at a slant that lets parallax in. Expecting the apparent weight to be larger than the weight in air, for buoyancy always reduces the weight by exactly the weight of the displaced liquid. And deleting rows from the table until the three body gate falls after it was complete."
      }
    }
  }
});

/* ---------- Exp 24 F2 bench builder ---------- */
function buildArch2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (hoist buttons and four typed reading boxes)
     into the unified direct-manipulation shape: the hoist
     state, the session volumes and starting levels and the
     recorded rows carry over untouched, and only the new
     interaction fields (the three captures, the selection and
     the table flag) are added. */
  if(b.pos===undefined){b.pos=b.immersed?1:0;b.hoist=b.immersed?"immersed":"air";b.travelling=false;b.posFrom=b.pos;b.posTo=b.pos;b.dest=b.hoist;b.waArmed=!!b.immersed;}
  if(b.capW===undefined)b.capW=null;
  if(b.capWa===undefined)b.capWa=null;
  if(b.capV===undefined)b.capV=null;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="crank";
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 6px">${T("سائل الحوض:","Tank liquid:")}</p>
   <div class="lab-matrow" id="arc2Liqs"></div>
   <p class="small" style="margin:0 0 6px">${T("الجسم:","Body:")}</p>
   <div class="lab-matrow" id="arc2Objs"></div>
   <p class="small" id="arc2State" style="margin:0 0 8px"></p>
   <div class="lab-duo">
     <div class="lab-scene" id="arc2Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل تجربة أرخميدس: المس ذراع تدوير الرافعة في المشهد أو وسادة الرافعة في لوحته لإنزال الجسم أو رفعه، والمس وسادة القاع لإنزاله حتى قاع الحوض، والأسهم تنقّل الاختيار بين التحكمات وEnter يشغّل المختار","The Archimedes workspace: tap the hoist crank in the scene or the hoist pad in its deck to lower or lift the body, tap the bottom pad to lower it to the bottom of the tank, and the arrow keys move the selection between the controls, with Enter working the selected one")}"><svg id="arc2Svg" viewBox="0 0 ${ARC2.GEO.W} ${ARC2.GEO.H}" style="touch-action:none" role="img" aria-label="${T("جسم معدني يتدلى من رافعة على حامل فوق حوض سائل ويمكن إنزاله فيه حتى يرتاح على قاعه، ولوحة رافعة أسفل المشهد فيها وسادة رافعة ووسادة قاع","A metal body hanging from a hoist on a stand above a tank of liquid, which can be lowered into it until it rests on its bottom, and a hoist deck at the foot of the scene with a hoist pad and a bottom pad")}"></svg></div>
     <div>
       <div class="lab-scene" id="arc2Meter" dir="ltr"></div>
       <p class="small" id="arc2Mode" style="margin-top:8px"></p>
     </div>
   </div>
   <p class="small" id="arc2HoistNote" style="margin-top:8px"></p>
   <div class="lab-scene" id="arc2Cyl" dir="ltr" style="margin-top:10px"></div>
   <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
     <button type="button" class="btn" id="arc2CapW" style="flex:1;min-height:52px;min-width:150px"></button>
     <button type="button" class="btn" id="arc2CapWa" style="flex:1;min-height:52px;min-width:150px"></button>
     <button type="button" class="btn" id="arc2CapV" style="flex:1;min-height:52px;min-width:150px"></button>
   </div>
   <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
     <button type="button" class="btn ghost" id="arc2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="arc2RecBtn" style="flex:1;min-height:52px;min-width:150px">${T("تسجيل الصف","Record row")}</button>
     <span class="lab-chip" id="arc2Stat"></span>
   </div>
   <p class="small lab-hint" id="arc2Hint"></p>
   <div id="arc2TblPanel" style="display:none"></div>
   <div id="arc2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#arc2Hint");
  const svg=q("#arc2Svg");
  const clearCaps=()=>{b.capW=null;b.capWa=null;b.capV=null;};
  const paintChips=()=>{
    const w=q("#arc2Liqs");if(!w)return;
    w.innerHTML=Object.keys(LAB_ARCH.liquids).map(k=>`<button type="button" class="lab-chip${k===b.liq?" on":""}" data-liq="${k}">${LANG==="en"?LAB_ARCH.liquids[k].en:LAB_ARCH.liquids[k].ar}</button>`).join("");
    w.querySelectorAll("button[data-liq]").forEach(x=>{x.onclick=()=>{if(b.travelling||x.dataset.liq===b.liq||session.finished)return;b.liq=x.dataset.liq;b.waArmed=false;clearCaps();paintAll();};});
    const o=q("#arc2Objs");if(!o)return;
    o.innerHTML=Object.keys(LAB_ARCH.objects).map(k=>`<button type="button" class="lab-chip${k===b.obj?" on":""}${session.rows.some(r=>r.obj===k)?" done":""}" data-obj="${k}">${LANG==="en"?LAB_ARCH.objects[k].en:LAB_ARCH.objects[k].ar}</button>`).join("");
    o.querySelectorAll("button[data-obj]").forEach(x=>{x.onclick=()=>{if(session.finished)return;b.obj=x.dataset.obj;b.travelling=false;b.hoist="air";b.pos=0;b.dest="air";b.waArmed=false;clearCaps();paintAll();};});
  };
  /* The hoist travels between its detents over about a second
     and a half, exactly as shipped. Starting a travel never
     clears captures (the weight in air is captured before the
     lowering, and must survive it), but changing the body or
     the liquid does, because every capture belongs to the body
     and liquid it was measured on. */
  const startTravel=dest=>{
    if(b.travelling||session.finished)return;
    b.dest=dest;b.posFrom=b.pos;b.posTo=dest==="immersed"?1:(dest==="bottom"?ARC_POS_BOT:0);
    b.travelling=true;b.hoistT0=performance.now();
    paintScene();
    hint.textContent=T("الرافعة تتحرك: انتظر حتى يستقر الجسم قبل قراءة المقياس أو الختم أو التسجيل.","The hoist is moving: wait until the body settles before reading the meter, capturing, or recording.");
  };
  const hoistToggle=()=>{
    if(b.travelling||session.finished)return;
    if(b.hoist==="air")startTravel("immersed");
    else if(b.hoist==="immersed")startTravel("air");
    else if(b.hoist==="bottom")startTravel("immersed");
  };
  const paintScene=()=>{
    if(svg)svg.innerHTML=arch2SceneInner(session);
    const mt=q("#arc2Meter"),cy=q("#arc2Cyl"),st=q("#arc2State"),md=q("#arc2Mode"),nt=q("#arc2HoistNote");
    if(mt)mt.innerHTML=LAB_INSTRUMENTS.forceMeter(archForceAt(b));
    if(cy)cy.innerHTML=LAB_INSTRUMENTS.cylinders(b.v1s[b.obj],b.v1s[b.obj]+b.vols[b.obj]);
    const L=LAB_ARCH.liquids[b.liq];
    if(st)st.innerHTML=T("سائل الحوض: ","Tank liquid: ")+"<b>"+(LANG==="en"?L.en:L.ar)+"</b>"+T(" · كثافته المعلنة "," · its stated density ")+"<b dir=\"ltr\">ρ = "+L.rho+" kg/m³</b>"+T(" · عجلة الجاذبية المعلنة "," · stated gravitational acceleration ")+"<b dir=\"ltr\">g = "+LAB_ARCH.g+" m/s²</b>";
    if(md)md.textContent=b.travelling
      ?(b.dest==="air"
        ?T("الجسم يسافر إلى أعلى على الرافعة: قراءة المقياس أثناء السفر ليست وزنًا صالحًا، فانتظر حتى يستقر في الهواء.","The body is travelling up on the hoist: the meter reading during travel is not a valid weighing, so wait until it settles in air.")
        :T("الجسم يسافر إلى أسفل على الرافعة: غمره جزئي أثناء السفر وقراءة المقياس ليست وزنًا صالحًا، فانتظر حتى يستقر.","The body is travelling down on the hoist: its immersion is only partial during travel and the meter reading is not a valid weighing, so wait until it settles."))
      :b.hoist==="immersed"
      ?T("الجسم مغمور بالكامل الآن ومعلّق بعيدًا عن قاع الحوض: اقرأ وزنه الظاهري على مقياس القوة واختمه.","The body is now fully immersed, hanging clear of the bottom of the tank: read its apparent weight on the force meter and capture it.")
      :b.hoist==="bottom"
      ?T("الجسم مرتاح على قاع الحوض والحبل مرتخٍ: المقياس يقرأ صفرًا لأن القاع يحمل الجسم، فهذه ليست قراءة وزن ظاهري. ارفع الجسم حتى يتدلى مغمورًا بالكامل بعيدًا عن القاع.","The body is resting on the bottom of the tank and the cord is slack: the meter reads zero because the bottom carries the body, so this is not an apparent weight reading. Lift the body until it hangs fully immersed, clear of the bottom.")
      :T("الجسم في الهواء الآن: اقرأ وزنه على مقياس القوة واختمه، ثم أنزله بالرافعة في السائل.","The body is in air now: read its weight on the force meter and capture it, then lower it into the liquid with the hoist.");
    if(nt)nt.textContent=b.travelling
      ?T("الرافعة في منتصف السفر: لا ختم ولا تسجيل حتى يستقر الجسم عند أحد مواضعه.","The hoist is mid-travel: no capture and no recording until the body settles at one of its positions.")
      :b.hoist==="bottom"
      ?T("الجسم على قاع الحوض: التسجيل مرفوض في هذه الحالة، لأن القاع يحمل الجسم فلا تقيس قوة الطفو شيئًا منه.","The body is on the bottom of the tank: recording is refused in this state, because the bottom carries the body, so the buoyant force carries none of it.")
      :T("كل صف مسجل يحمل حالة الغمر التي قيس فيها وزنه الظاهري: مغمور بالكامل ومعلّق بعيدًا عن قاع الحوض.","Every recorded row carries the immersion state its apparent weight was measured in: fully immersed and hanging clear of the bottom of the tank.");
    const cw=q("#arc2CapW"),ca=q("#arc2CapWa"),cv=q("#arc2CapV");
    if(cw)cw.textContent=b.capW==null?T("ختم الوزن في الهواء من المقياس","Capture the weight in air from the meter"):T("الوزن في الهواء مختوم: ","Weight in air captured: ")+b.capW.toFixed(1)+" N ✓";
    if(ca)ca.textContent=b.capWa==null?T("ختم الوزن الظاهري مغمورًا","Capture the apparent weight immersed"):T("الوزن الظاهري مختوم: ","Apparent weight captured: ")+b.capWa.toFixed(1)+" N ✓";
    if(cv)cv.textContent=b.capV==null?T("ختم الحجم من الأسطوانتين","Capture the volume from the cylinders"):T("الحجم مختوم: ","Volume captured: ")+b.v1s[b.obj]+" ← "+(b.v1s[b.obj]+b.capV)+" = "+b.capV+" mL ✓";
    const tb=q("#arc2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+session.rows.length+")";
    const sc2=q("#arc2Stat");
    if(sc2)sc2.textContent=T("أجسام مسجلة: ","Recorded bodies: ")+new Set(session.rows.map(r=>r.obj)).size+T(" من 3 على الأقل"," of at least 3");
  };
  const paintAll=()=>{paintChips();paintScene();paintArch2Data(session);};
  session._arc2Paint=paintAll;
  const capWeight=()=>{
    if(session.finished)return;
    if(b.travelling){hint.textContent=T("الجسم ما زال يسافر على الرافعة: انتظر حتى يستقر تمامًا قبل الختم، فقراءة المقياس أثناء السفر ليست قراءة صالحة.","The body is still travelling on the hoist: wait until it settles completely before capturing, because the meter reading during travel is not a valid reading.");return;}
    if(b.hoist!=="air"){hint.textContent=T("الوزن في الهواء يُختم والجسم مستقر في الهواء: ارفع الجسم بالرافعة حتى يستقر خارج السائل ثم اختم وزنه.","The weight in air is captured with the body settled in air: raise the body with the hoist until it settles out of the liquid, then capture its weight.");return;}
    b.capW=Math.round(archForceAt(b)*10)/10;
    hint.textContent=T("خُتم الوزن في الهواء ","The weight in air is captured: ")+b.capW.toFixed(1)+T(" N كما وقف على مقياس القوة. أنزل الجسم بالرافعة الآن واختم وزنه الظاهري وهو مغمور."," N, exactly as it stood on the force meter. Lower the body with the hoist now and capture its apparent weight while immersed.");
    paintScene();
  };
  const capApparent=()=>{
    if(session.finished)return;
    if(b.travelling){hint.textContent=T("الجسم ما زال يسافر على الرافعة: انتظر حتى يستقر مغمورًا بالكامل قبل ختم الوزن الظاهري.","The body is still travelling on the hoist: wait until it settles fully immersed before capturing the apparent weight.");return;}
    if(b.hoist==="bottom"){hint.textContent=T("الجسم مرتاح على قاع الحوض والقاع يحمله والمقياس يقرأ صفرًا: ارفعه بالرافعة حتى يتدلى مغمورًا بالكامل بعيدًا عن القاع، ثم اختم وزنه الظاهري.","The body is resting on the bottom of the tank, the bottom carries it and the meter reads zero: raise it with the hoist until it hangs fully immersed, clear of the bottom, then capture its apparent weight.");return;}
    if(!b.waArmed||b.hoist!=="immersed"){hint.textContent=T("أنزل الجسم بالرافعة حتى ينغمر بالكامل ويستقر معلّقًا بعيدًا عن القاع واقرأ وزنه الظاهري أولًا، فلا ختم قبل أن يُقاس الوزن الظاهري في حالة الغمر الكامل.","Lower the body with the hoist until it is fully immersed and settled, hanging clear of the bottom, and read its apparent weight first: no capture before the apparent weight has been measured in the fully immersed state.");return;}
    b.capWa=Math.round(archForceAt(b)*10)/10;
    hint.textContent=T("خُتم الوزن الظاهري ","The apparent weight is captured: ")+b.capWa.toFixed(1)+T(" N كما وقف على مقياس القوة والجسم مغمور بالكامل. اختم الحجم من الأسطوانتين إن لم تختمه، ثم سجّل الصف."," N, exactly as it stood on the force meter with the body fully immersed. Capture the volume from the cylinders if you have not, then record the row.");
    paintScene();
  };
  const capVolume=()=>{
    if(session.finished)return;
    b.capV=b.vols[b.obj];
    hint.textContent=T("خُتم الحجم من الأسطوانتين: المستوى قبل الغمر ","The volume is captured from the cylinders: the level before immersion is ")+b.v1s[b.obj]+T(" mL وبعده "," mL and after it ")+(b.v1s[b.obj]+b.capV)+T(" mL، فحجم الجسم "," mL, so the volume of the body is ")+b.capV+T(" mL كما وقف المستويان على تدريج الأسطوانتين."," mL, exactly as the two levels stood on the cylinder scales.");
    paintScene();
  };
  const record=()=>{
    if(session.finished)return;
    /* Hoist gates first, as shipped: a row is a pair of
       weighings, and a weighing only exists at a settled
       detent. While the body travels its immersion is partial;
       while it rests on the tank floor the floor carries it;
       and the apparent weight must have been captured in the
       fully immersed state during this measurement. */
    if(b.travelling){hint.textContent=T("الجسم ما زال يسافر على الرافعة: انتظر حتى يستقر تمامًا قبل التسجيل، فقراءة المقياس أثناء السفر ليست قراءة صالحة.","The body is still travelling on the hoist: wait until it settles completely before recording, because the meter reading during travel is not a valid reading.");return;}
    if(b.hoist==="bottom"){hint.textContent=T("الجسم مرتاح على قاع الحوض والقاع يحمله: ارفعه بالرافعة حتى يتدلى مغمورًا بالكامل بعيدًا عن القاع، ثم اختم وزنه الظاهري وسجل الصف.","The body is resting on the bottom of the tank and the bottom carries it: raise it with the hoist until it hangs fully immersed, clear of the bottom, then capture its apparent weight and record the row.");return;}
    if(b.capW==null){hint.textContent=T("اختم الوزن في الهواء أولًا: اقرأه على مقياس القوة والجسم مستقر في الهواء واضغط زر ختمه.","Capture the weight in air first: read it on the force meter with the body settled in air and press its capture button.");return;}
    if(b.capWa==null){hint.textContent=T("اختم الوزن الظاهري أولًا: أنزل الجسم بالرافعة حتى يستقر مغمورًا بالكامل معلّقًا بعيدًا عن القاع، واقرأ وزنه على المقياس واضغط زر ختمه.","Capture the apparent weight first: lower the body with the hoist until it settles fully immersed, hanging clear of the bottom, read its weight on the meter and press its capture button.");return;}
    if(b.capV==null){hint.textContent=T("اختم الحجم من الأسطوانتين أولًا: اقرأ مستويي الماء قبل الغمر وبعده عند قاع السطح الهلالي واضغط زر ختم الحجم.","Capture the volume from the cylinders first: read the two water levels, before and after immersion, at the bottom of the meniscus and press the volume capture button.");return;}
    const W=b.capW,Wa=b.capWa,vol=b.capV;
    const rhoL=LAB_ARCH.liquids[b.liq].rho;
    const row={obj:b.obj,liq:b.liq,st:"imm",W:W,Wa:Wa,Fb:Math.round((W-Wa)*100)/100,V:vol,Fpred:Math.round(rhoL*LAB_ARCH.g*vol*1e-6*1000)/1000};
    const ix=session.rows.findIndex(rw=>rw.obj===row.obj&&rw.liq===row.liq);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    clearCaps();
    b.waArmed=false;
    hint.textContent=T("سُجل الصف في الجدول: قوة الطفو من قراءتيك ","Row recorded in the table: the buoyant force from your readings is ")+row.Fb.toFixed(2)+T(" N والمتوقعة "," N and the predicted is ")+row.Fpred.toFixed(3)+T(" N. اختر جسمًا آخر وكرر القياس."," N. Choose another body and repeat the measurement.");
    paintAll();
  };
  session._arc2Record=record;
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#arc2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#arc2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  q("#arc2CapW").onclick=capWeight;
  q("#arc2CapWa").onclick=capApparent;
  q("#arc2CapV").onclick=capVolume;
  q("#arc2RecBtn").onclick=record;
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     the letterbox aware transform, so the repaints (which
     replace only the inner content, including the hoist
     travel frames) never drop a tap. Every tap acts at
     pointerdown itself: the crank and the hoist pad work the
     hoist, the bottom pad lowers the body to the tank floor.
     Hit areas cover the whole drawing of each control. Every
     conversion reads the one ARC2.GEO definition the deck
     itself is drawn from, and the apparatus geometry stays the
     shipped ARC source the old scene drew from. */
  const G=ARC2.GEO;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/G.W,r.height/G.H);
    const ox=(r.width-G.W*sc)/2,oy=(r.height-G.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const inRect=(p,R)=>p.x>=R.x&&p.x<=R.x+R.w&&p.y>=R.y&&p.y<=R.y+R.h;
  if(svg){
    svg.addEventListener("pointerdown",e=>{
      if(session.finished)return;
      const p=svgPt(e);
      if(inRect(p,G.crank)){b.sel="crank";hoistToggle();e.preventDefault();paintScene();return;}
      if(inRect(p,G.padHoist)){b.sel="hoist";hoistToggle();e.preventDefault();paintScene();return;}
      if(inRect(p,G.padBottom)){b.sel="bottom";if(!b.travelling&&b.hoist==="immersed")startTravel("bottom");else if(!b.travelling)hint.textContent=T("وسادة القاع تعمل والجسم مغمور معلّق فقط: أنزل الجسم في السائل أولًا بالرافعة، ثم المس الوسادة لإنزاله حتى يرتاح على القاع.","The bottom pad works only while the body hangs immersed: lower the body into the liquid with the hoist first, then tap the pad to lower it until it rests on the bottom.");e.preventDefault();paintScene();return;}
    });
  }
  const sceneBox=q("#arc2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const order=["crank","hoist","bottom"];
    let ix=order.indexOf(b.sel);if(ix<0)ix=0;
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();b.sel=order[(ix+(e.key==="ArrowDown"?1:-1)+order.length)%order.length];paintScene();return;}
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();b.sel=order[(ix+(e.key==="ArrowRight"?1:-1)+order.length)%order.length];paintScene();return;}
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.sel==="bottom"){if(!b.travelling&&b.hoist==="immersed")startTravel("bottom");}
      else hoistToggle();
      paintScene();
    }
  });
  paintAll();
  /* One animation loop on the app-wide window.__raf slot: while
     the hoist travels it drives the body position, the crank
     and the meter from the single force model archForceAt;
     on settling at the immersed detent the apparent weight
     becomes measurable for this measurement (waArmed). */
  const loop=()=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench"){session._arc2Loop=false;return;}
    if(b.travelling){
      const p=Math.min(1,(performance.now()-b.hoistT0)/1500);
      const e2=p*p*(3-2*p);
      b.pos=b.posFrom+(b.posTo-b.posFrom)*e2;
      if(p>=1){
        b.pos=b.posTo;b.travelling=false;b.hoist=b.dest;
        if(b.dest==="immersed")b.waArmed=true;
        paintScene();
        hint.textContent=b.hoist==="immersed"
          ?T("استقر الجسم مغمورًا بالكامل ومعلّقًا بعيدًا عن القاع: اقرأ وزنه الظاهري الآن واختمه.","The body has settled fully immersed, hanging clear of the bottom: read its apparent weight now and capture it.")
          :b.hoist==="bottom"
          ?T("الجسم الآن مرتاح على قاع الحوض والحبل مرتخٍ: ارفعه بالرافعة قبل أي قياس.","The body is now resting on the bottom of the tank with the cord slack: lift it with the hoist before any measurement.")
          :T("استقر الجسم في الهواء: اقرأ وزنه واختمه، أو أنزله من جديد.","The body has settled in air: read its weight and capture it, or lower it again.");
      }else{
        if(svg)svg.innerHTML=arch2SceneInner(session);
        const mt=q("#arc2Meter");
        if(mt)mt.innerHTML=LAB_INSTRUMENTS.forceMeter(archForceAt(b));
      }
    }
    window.__raf=requestAnimationFrame(loop);
  };
  if(!session._arc2Loop){session._arc2Loop=true;window.__raf=requestAnimationFrame(loop);}
}
/* ---------- Exp 24 F2 readings table, graph and extraction ---------- */
function paintArch2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#arc2TblPanel"),pG=stage.querySelector("#arc2Data");
  if(!pT||!pG)return;
  const b=session.bench,rows=session.rows;
  const tb=stage.querySelector("#arc2TblBtn");
  if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+rows.length+")";
  /* ----- readings table (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: كثافتا سائل الحوض: الماء ","The stated bench constants: the tank liquid densities: water ")}<b dir="ltr">1000</b>${T(" والمحلول الملحي "," and the salt solution ")}<b dir="ltr">1200 kg/m³</b>${T("، ومقياس قوة أصغر تدريج فيه "," , a force meter of least count ")}<b dir="ltr">0.1 N</b>${T(" وأسطوانتان مدرجتان أصغر تدريج فيهما "," and graduated cylinders of least count ")}<b dir="ltr">2 mL</b>${T("، وg تساوي "," , and g equals ")}<b dir="ltr">9.81 m/s²</b>${T(". قوة الطفو في كل صف هي فرق وزنيك المختومين، وقوة الطفو المتوقعة محسوبة من كثافة السائل المعلنة وحجم الإزاحة الذي ختمته أنت."," . The buoyant force in each row is the difference of your two captured weights, and the predicted buoyant force is computed from the stated liquid density and the displaced volume you captured.")}</p>`;
  if(rows.length){
    th+=`<table class="tt"><thead><tr><th>${T("الجسم","Body")}</th><th>${T("السائل","Liquid")}</th><th>${T("الوزن في الهواء (N)","Weight in air (N)")}</th><th>${T("الوزن الظاهري (N)","Apparent weight (N)")}</th><th>${T("قوة الطفو من قراءاتك (N)","Buoyant force from your readings (N)")}</th><th>${T("الحجم المزاح (مل)","Displaced volume (mL)")}</th><th>${T("قوة الطفو المتوقعة ρgV (N)","Predicted buoyant force ρgV (N)")}</th><th></th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${LANG==="en"?LAB_ARCH.objects[r.obj].en:LAB_ARCH.objects[r.obj].ar}${r.st==="imm"?`<div class="small" style="opacity:.75">${T("الوزن الظاهري قيس مغمورًا بالكامل، معلّقًا بعيدًا عن القاع","Apparent weight measured fully immersed, hanging clear of the bottom")}</div>`:""}</td><td>${LANG==="en"?LAB_ARCH.liquids[r.liq].en:LAB_ARCH.liquids[r.liq].ar}</td><td dir="ltr">${(+r.W).toFixed(1)}</td><td dir="ltr">${(+r.Wa).toFixed(1)}</td><td dir="ltr">${(+r.Fb).toFixed(2)}</td><td dir="ltr">${(+r.V).toFixed(0)}</td><td dir="ltr">${(+r.Fpred).toFixed(3)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-darc2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد: اختم وزن الجسم في الهواء، وأنزله بالرافعة واختم وزنه الظاهري مغمورًا، واختم حجمه من الأسطوانتين، ثم سجّل الصف، وكرر لثلاثة أجسام مختلفة على الأقل.","No rows yet: capture the weight of the body in air, lower it with the hoist and capture its apparent weight immersed, capture its volume from the cylinders, then record the row, and repeat for at least three different bodies.")}</p>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-darc2]").forEach(bt=>bt.onclick=()=>{session.rows.splice(+bt.dataset.darc2,1);if(session._arc2Paint)session._arc2Paint();else paintArch2Data(session);});
  /* ----- graph and extraction (below the workspace) ----- */
  let out=`<h3 style="margin:12px 0 4px">${T("قوة الطفو المقيسة تقع على خط الميل 1 ضد المتوقعة إن صدقت قاعدة أرخميدس","The measured buoyant force stands on the line of slope 1 against the predicted, if Archimedes' principle holds")}</h3>`;
  const distinct=new Set(rows.map(r=>r.obj)).size;
  if(rows.length){
    let sxy=0,sxx=0;rows.forEach(r=>{sxy+=r.Fpred*r.Fb;sxx+=r.Fpred*r.Fpred;});
    const gslope=sxx>0?sxy/sxx:0;
    out+=`<p class="small" style="margin:6px 0 0">${T("رسمك من قراءاتك أنت: قوة الطفو التي قستها بفرق وزنيك مقابل قوة الطفو المتوقعة من حجمك المقيس، مع خط أفضل مطابقة يمر بالأصل.","Your graph, from your own readings: the buoyant force you measured from the difference of your two weights, against the buoyant force predicted from your measured volume, with a best fit line through the origin.")}</p>`;
    out+=labPlot12(rows.map(r=>({x:r.Fpred,y:r.Fb})),{prefix:"arc2G",aria:T("رسم قوة الطفو المقيسة مقابل المتوقعة مع خط يمر بالأصل","Graph of the measured buoyant force against the predicted, with a line through the origin"),xTitle:T("قوة الطفو المتوقعة ρgV (N)","Predicted buoyant force ρgV (N)"),yTitle:T("قوة الطفو المقيسة (N)","Measured buoyant force (N)"),fit:{slope:gslope,inter:0},zeroX:true,zeroY:true,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(2)});
    out+=`<p class="lab-eq" dir="ltr">F_measured = ${gslope.toFixed(3)} · F_predicted</p>`;
  }
  if(distinct<3){
    out+=`<p class="small" style="margin:6px 0 0">${T("سجّل قياسات لـ ","Record measurements for ")}${AR(3)}${T(" أجسام مختلفة على الأقل لفتح الاستخراج. عندك الآن "," different bodies at least to unlock the extraction. You currently have ")}${AR(distinct)}${T(" من "," of ")}${AR(3)}${T(".",".")}</p>`;
    pG.innerHTML=out;
    return;
  }
  let sumErr=0;
  const cmpRows=rows.map(r=>{
    const err=Math.abs(r.Fb-r.Fpred)/r.Fpred*100;sumErr+=err;
    return `<tr><td>${LANG==="en"?LAB_ARCH.objects[r.obj].en:LAB_ARCH.objects[r.obj].ar}</td><td>${LANG==="en"?LAB_ARCH.liquids[r.liq].en:LAB_ARCH.liquids[r.liq].ar}</td><td dir="ltr">${(+r.Fb).toFixed(2)}</td><td dir="ltr">${(+r.Fpred).toFixed(3)}</td><td dir="ltr">${err.toFixed(1)}%</td></tr>`;
  }).join("");
  const meanErr=sumErr/rows.length;
  const score=Math.max(0,Math.min(100,Math.round(100-meanErr)));
  out+=`<table class="tt"><thead><tr><th>${T("الجسم","Body")}</th><th>${T("السائل","Liquid")}</th><th>${T("قوة الطفو المقيسة (N)","Measured buoyant force (N)")}</th><th>${T("قوة الطفو المتوقعة (N)","Predicted buoyant force (N)")}</th><th>${T("نسبة الخطأ","Error")}</th></tr></thead><tbody>${cmpRows}</tbody></table>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("متوسط نسبة الخطأ في قياساتك","Mean percentage error of your measurements")}</span><b dir="ltr">${meanErr.toFixed(1)}%</b></div>
     <p class="small" style="margin:4px 0 0">${T("قوة الطفو المقيسة هي فرق وزني الجسم في الهواء ومغمورًا كما ختمتهما أنت من مقياس القوة، والمتوقعة هي ρ في g في V من كثافة السائل المعلنة وحجم الإزاحة الذي ختمته من الأسطوانتين.","The measured buoyant force is the difference of the body's weights in air and immersed, as you captured them from the force meter, and the predicted one is rho times g times V from the stated liquid density and the displaced volume you captured from the cylinders.")}</p>
   </div>
   <button class="btn primary block" id="arc2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pG.innerHTML=out;
  const fb=pG.querySelector("#arc2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "قست قوة الطفو على "+AR(rows.length)+" قياسات لأجسام مختلفة بفرق قراءتيك على مقياس القوة بين الهواء والغمر الكامل، وقارنت كل قياس بقوة الطفو المتوقعة ρ في g في V من كثافة السائل المعلنة وحجم الإزاحة الذي قسته بالأسطوانة المدرجة، فجاء متوسط نسبة الخطأ "+meanErr.toFixed(1)+"٪. اتفاق الفرق بين وزنين قرأتهما بنفسك مع وزن السائل المزاح المحسوب من حجم قسته بعينك هو التحقق التجريبي نفسه من قاعدة أرخميدس، ومصدر الخطأ الأكبر هو تدريج مقياس القوة 0.1 نيوتن حين تكون قوة الطفو نفسها صغيرة.",
      "You measured the buoyant force in "+rows.length+" measurements of different bodies as the difference of your force meter readings between air and full immersion, and compared each measurement with the predicted buoyant force rho times g times V from the stated liquid density and the displaced volume you measured with the graduated cylinder; the mean percentage error came out as "+meanErr.toFixed(1)+"%. The agreement between a difference of two weights you read yourself and the weight of displaced liquid computed from a volume you read by eye is itself the experimental verification of Archimedes' principle, and the largest error source is the 0.1 N division of the force meter when the buoyant force itself is small.");
    completeExp(session.exp,score,explain);
    if(session._arc2Paint)session._arc2Paint();
  };
}

/* Register the F2 builders with the existing bench engine. */
LAB_BENCH_BUILDERS[9]=buildPress2Bench;
LAB_BENCH_BUILDERS[24]=buildArch2Bench;

