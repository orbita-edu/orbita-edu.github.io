"use strict";
/* Experiment 71 descriptor, split from s175.js for per-experiment lazy loading. */
Object.assign(LAB_DEFS,{71:{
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
  }});
