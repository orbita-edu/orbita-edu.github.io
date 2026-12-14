"use strict";
/* Experiment 74 descriptor, split from s175.js for per-experiment lazy loading. */
Object.assign(LAB_DEFS,{74:{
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
          "ارفع صندوق البخار وقرص الإبونيت بيدك بلمس الصندوق فيجلس على النحاس مباشرة ويسخّنه حتى تستقر حرارته ثماني عشرة درجة فوق الاستقرار.",
          "ارفع الصندوق من جديد لبدء التبريد: زمن التجربة يمرّ بمقياس ×١٠ المعلن ويتجمد عند كل علامة 30 s، فاقرأ ترمومتر النحاس وسجّل الصف حتى اثني عشر صفًا على الأقل يعبر الاستقرار.",
          "افتح لوحة الرسم والاستخراج: منحنى التبريد وتوفيق نيوتن وميله عند الاستقرار وخطوات التعويض حتى K، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: منحنى التبريد وتوفيق نيوتن وميله عند الاستقرار وخطوات التعويض حتى K، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: تسجيل الاستقرار والصمّام مغلق أو النحاس ما زال يصعد، ورفع الصندوق قبل استقرار النحاس ثماني عشرة درجة فوق الاستقرار، والتسجيل بعيدًا عن علامات 30 s، وكلها مرفوضة بسبب مسمّى. الميل يُؤخذ عند حرارة الاستقرار تحديدًا لا متوسط المنحنى كله."
      },
      en:{
        aim:"To measure the thermal conductivity K of ebonite with Lee disc: a steam steady state across a thin disc and the brass cooling curve with its slope at the steady temperature.",
        idea:"In Lee disc a steam chest sits on a thin ebonite disc over a brass disc. In the steady state the heat crossing the ebonite by conduction, K A (T1 − T2)/L, equals what the brass loses to the room. The brass loss rate at the steady temperature itself is measured from its cooling curve alone: m c times the curve slope at T2. Equating the two rates gives K from measured dimensions, a measured slope and the steady temperature difference, without ever measuring the heat flow directly.",
        steps:[
          "Switch disc setups from the dock sample popover: three setups of different dimensions and steady states, with every setup keeping its own preserved rows and extraction exactly as you left them, and completing any one setup is enough.",
          "Measure the dimensions first: the brass disc mass on the dial balance and the disc diameter on the vernier caliper and record them, then the ebonite thickness on the micrometer and the room temperature and record them.",
          "Open the steam valve by tapping its wheel or from the side menu and wait for the brass temperature to settle, then read the steam and brass temperatures and record the two steady temperatures.",
          "Lift the steam chest and ebonite disc by hand by tapping the chest so it sits directly on the brass and heats it until its temperature settles eighteen degrees above the steady temperature.",
          "Lift the chest again to start the cooling: experiment time runs at the stated x10 scale and freezes at each 30 s mark, so read the brass thermometer and record the row to at least twelve rows crossing the steady temperature.",
          "Open the graph and extraction panel: the cooling curve, the Newton fit, its slope at the steady temperature and the substitution steps to K, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: the cooling curve, the Newton fit, its slope at the steady temperature and the substitution steps to K, then press the finish button.",
        watch:"Common mistakes: recording the steady state with the valve closed or the brass still climbing, lifting the chest before the brass settles eighteen degrees above the steady temperature, and recording away from the 30 s marks; each is refused with a named cause. The slope is taken at the steady temperature specifically, not as a whole-curve average."
      }
    }
  }});
