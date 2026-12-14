"use strict";
/* Experiment 13 descriptor, split from s175.js for per-experiment lazy loading. */
Object.assign(LAB_DEFS,{13:{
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
          "اقلب جسر عكس التيار بلمسه وسجّل صفًا عكسيًا واحدًا على الأقل، فعكس التيار يتحقق من التماثل: الزاوية نفسها على الجانب المقابل.",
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
          "Flip the reversing bridge by tapping it and record at least one reversed row, for reversing the current checks the symmetry: the same angle on the opposite side.",
          "Repeat at different currents to at least six counted currents spanning 2.0 A; repeating the same current and direction is excluded with its cause named.",
          "Open the graph and extraction panel: tan θ against I with a line through the origin whose slope gives Bh in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: tan θ against I with a line through the origin whose slope gives Bh in substitution steps, then press the finish button.",
        watch:"Common mistakes: recording with the supply off, repeating the same current and direction, and crowding the currents into a narrow span; each is refused or excluded with a named cause. The angle itself is not proportional to the current; its tangent is."
      }
    }
  }});
