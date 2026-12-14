"use strict";
/* Experiment 73 descriptor, split from s175.js for per-experiment lazy loading. */
Object.assign(LAB_DEFS,{73:{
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
          "أكمل صفوف المرحلة الأولى ستة على الأقل بارتفاع 10 °C على الأقل، ثم المرحلة الثانية ستة على الأقل بارتفاع 10 °C على الأقل عند جهد مختلف.",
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
          "Complete at least six mark rows in stage 1 with a rise of at least 10 °C, then at least six in stage 2 with a rise of at least 10 °C at a different voltage.",
          "Open the graph and extraction panel: the temperature rise against time for each stage with a line through the origin whose slope gives J, the mean of the two stages being your result, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: the temperature rise against time for each stage with a line through the origin whose slope gives J, the mean of the two stages being your result, then press the finish button.",
        watch:"Common mistakes: recording while heating runs away from a 60 s mark, resuming over an unrecorded mark, and choosing the other stage voltage; each is refused with a named cause. The water equivalent certainly enters the effective mass."
      }
    }
  }});
