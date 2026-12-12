"use strict";
/* Experiment 72 descriptor, split from s175.js for per-experiment lazy loading. */
Object.assign(LAB_DEFS,{72:{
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
  }});
