"use strict";
/* Experiment 14 descriptor, split from s175.js for per-experiment lazy loading. */
Object.assign(LAB_DEFS,{14:{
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
          "اقرأ التيار على الأميتر والمجال عند وجه القطب على مجس هول بالملي تسلا، ثم سجّل الصف واكتب قراءتيك بنفسك على لوحة المفاتيح.",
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
          "Read the current on the ammeter and the field at the pole face on the Hall probe in millitesla, then record the row and type both readings yourself on the keypad.",
          "Stay at or below the stated saturation limit NI = 520, for rows beyond it are excluded with their cause named because the core no longer answers linearly.",
          "Repeat at different combinations to at least six counted NI values spanning 300 with a value at 420 or more among them; repeating the same value is excluded with its cause named.",
          "Open the graph and extraction panel: B against NI with a line through the origin whose slope gives the effective permeability of the core in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: B against NI with a line through the origin whose slope gives the effective permeability of the core in substitution steps, then press the finish button.",
        watch:"Common mistakes: recording with the supply off, crossing the stated saturation limit, and repeating the same NI value; each is refused or excluded with a named cause. The permeability here is effective for an open core, not the bulk material value."
      }
    }
  }});
