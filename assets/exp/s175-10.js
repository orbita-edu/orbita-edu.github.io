"use strict";
/* Experiment 10 descriptor, split from s175.js for per-experiment lazy loading. */
Object.assign(LAB_DEFS,{10:{
    n:10,kind:"bench",
    formula:"P\\,V = k",
    model:{T:298,R:8.314},
    init(session){session.bench={charge:0};session.rows=[];},
    instructions:{
      ar:{
        aim:"التحقق من قانون بويل لكمية غاز محبوسة عند حرارة ثابتة T = 298 K، واستخراج ثابت بويل k = PV وعدد المولات n من رسم P مقابل 1000/V.",
        idea:"عند ثبات الحرارة يتناسب ضغط الغاز المحبوس عكسيًا مع حجمه، فحاصل PV ثابت. رسم P مقابل 1000/V يحوّل العلاقة العكسية إلى خط مستقيم ميله k مقسومًا على 1000، ومن k = nRT يأتي عدد المولات. ثلاث شحنات غاز مختلفة الكمية عينات للمنصة، وإتمام شحنة واحدة يحقق الهدف.",
        steps:[
          "بدّل شحنات الغاز من قائمة العينات في الدوك؛ صفوف كل شحنة محفوظة في جدولها.",
          "أغلق صنبور المحقنة بلمس عجلته أو من القائمة الجانبية حتى ينحبس الغاز؛ والصنبور مفتوح يقرأ المقياس الضغط الجوي 101 kPa والتسجيل مرفوض.",
          "حرّك المكبس بسحب مقبضه أو بوسادتي النقص والزيادة أو من محطات الحجم في القائمة، بين 40 و120 ml بخطوات 5 ml.",
          "اقرأ الضغط على مقياس بوردون عند مستوى العين، أصغر قسم فيه 1 kPa ومداه الكامل 150 kPa.",
          "سجّل الصف عند كل حجم؛ تكرار الحجم نفسه مستبعد لأنه لا يضيف نقطة للرسم.",
          "اجمع ستة أحجام مختلفة على الأقل، أحدها 60 ml أو أقل وأحدها 100 ml أو أكثر، ثم افتح درج الرسم والاستخراج."
        ],
        extract:"من صفوفك: يرسم P مقابل 1000/V وخط أفضل مطابقة ميله بوحدة kPa·L، وثابت بويل k هو الميل في 1000 بوحدة kPa·mL، ثم n = k/(RT) عند T = 298 K بخطوات تعويض معروضة، وتقارن النتيجة بثابت الشحنة الحقيقي.",
        watch:"أخطاء شائعة: التسجيل والصنبور مفتوح، وحصر الأحجام في مدى ضيق، وقراءة المقياس من زاوية مائلة. حرّك المكبس ببطء حتى تبقى الحرارة ثابتة فعلًا."
      },
      en:{
        aim:"To verify Boyle's law for a trapped amount of gas at constant temperature T = 298 K, and to extract the Boyle constant k = PV and the amount n from a graph of P against 1000/V.",
        idea:"At constant temperature the pressure of a trapped gas is inversely proportional to its volume, so the product PV is constant. Plotting P against 1000/V turns the inverse relation into a straight line whose slope is k divided by 1000, and from k = nRT comes the amount of gas. Three gas charges of different amounts are the bench samples, and completing one charge satisfies the goal.",
        steps:[
          "Switch gas charges from the dock sample popover; each charge keeps its own table of rows.",
          "Close the syringe tap by tapping its wheel or from the side menu so the gas is trapped; with the tap open the gauge reads atmospheric pressure, 101 kPa, and recording is refused.",
          "Move the piston by dragging its handle, by the minus and plus pads, or from the volume stations in the menu, between 40 and 120 mL in 5 mL steps.",
          "Read the pressure on the Bourdon gauge at eye level; its smallest division is 1 kPa and its full scale 150 kPa.",
          "Record the row at each volume; repeating the same volume is excluded because it adds no point to the graph.",
          "Collect at least six different volumes, one at 60 mL or less and one at 100 mL or more, then open the graph and extraction drawer."
        ],
        extract:"From your rows: P is plotted against 1000/V and the best-fit line has a slope in kPa·L, and the Boyle constant k is that slope times 1000, in kPa·mL, then n = k/(RT) at T = 298 K with the substitution shown step by step, and the result is compared with the charge's true constant.",
        watch:"Common mistakes: recording with the tap open, crowding the volumes into a narrow range, and reading the gauge at an angle. Move the piston slowly so the temperature genuinely stays constant."
      }
    }
  }});
