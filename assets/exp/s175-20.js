"use strict";
/* Experiment 20 descriptor, split from s175.js for per-experiment lazy loading. */
Object.assign(LAB_DEFS,{20:{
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
  }});
