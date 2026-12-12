"use strict";
/* Experiment 75 descriptor, split from s175.js for per-experiment lazy loading. */
Object.assign(LAB_DEFS,{75:{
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
  }});
