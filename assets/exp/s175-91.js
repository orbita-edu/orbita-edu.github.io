"use strict";
/* Experiment 91 descriptor, split from s175.js for per-experiment lazy loading. */
Object.assign(LAB_DEFS,{91:{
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
  }});
