"use strict";
/* Experiment 15 descriptor, split from s175.js for per-experiment lazy loading. */
Object.assign(LAB_DEFS,{15:{
    n:15,kind:"bench",
    formula:"\\varepsilon_{peak} = K\\,N\\,v",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس ثابت فيض ثلاثة مغناطيسات مع ملف حث من قمة القوة الدافعة عند تمريرها بسرعات ولفات مختلفة وقطبين.",
        idea:"قانون فاراداي ε = −N·dΦ/dt: تمرير المغناطيس عبر الملف بسرعة v يجعل معدل تغيّر الفيض متناسبًا مع السرعة، فالقمة εpeak = K·N·v حيث K ثابت فيض زوج المغناطيس والملف. رسم |ε| ضد Nv خط من الأصل ميله K، وقلب القطب يعكس الإشارة بقانون لنز، والمغناطيس الساكن يعطي صفرًا مهما قوي. ثلاثة مغناطيسات عينات للمنصة، وإتمام أي واحد يحقق الهدف.",
        steps:[
          "بدّل المغناطيسات من قائمة العينات في الدوك: أ وب وج، وصفوف كل مغناطيس محفوظة كما تركتها، وإكمال أي مغناطيس واحد يكفي.",
          "وصّل قابس الملف بلمسه، واختر اللفات بلمس مساميرها من 100 إلى 500، واضبط سرعة التمرير بمقبضها من 0.2 إلى 1.0 m/s أو من القائمة الجانبية.",
          "اضغط وسادة التمرير لإطلاق العربة عبر الملف، وراقب قفزة إبرة الجلفانومتر وعلامة القمة الصفراء الواقفة عند القمة.",
          "سجّل القمة بإشارتها قبل تغيير أي إعداد، فتغيير الإعدادات يزيل القمة الواقفة لأنها كانت لتمرير آخر.",
          "اقلب قطب المغناطيس بلمسه وسجّل صفًا مقلوبًا واحدًا على الأقل تنعكس إشارته، وكرر حتى ست قيم Nv محسوبة بمدى 180 وبينها قيمة عند 350 أو أكثر.",
          "افتح لوحة الرسم والاستخراج: |ε| مقابل Nv وخط من الأصل ميله هو ثابت الفيض K بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: |ε| مقابل Nv وخط من الأصل ميله هو ثابت الفيض K بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: التمرير والقابس خارج، والتسجيل بلا تمرير فعلي أو بعد تغيير الإعدادات، وتكرار قيمة Nv والقطب نفسهما، وكلها مرفوضة أو مستبعدة بسبب مسمّى. القمة تتبع معدل تغيّر الفيض لا قيمته."
      },
      en:{
        aim:"To measure the flux constant of three magnets with an induction coil from the peak EMF when they are passed at different speeds and turns and both poles.",
        idea:"Faraday's law ε = −N·dΦ/dt: passing the magnet through the coil at speed v makes the rate of change of flux proportional to the speed, so the peak is εpeak = K·N·v with K the flux constant of the magnet-coil pair. Plotting |ε| against Nv gives a line through the origin of slope K, flipping the pole reverses the sign by Lenz's law, and a stationary magnet gives zero however strong it is. Three magnets are the bench samples, and completing any one satisfies the goal.",
        steps:[
          "Switch magnets from the dock sample popover: A, B and C, with every magnet keeping its own preserved rows exactly as you left them, and completing any one magnet is enough.",
          "Connect the coil plug by tapping it, choose the turns by tapping their posts from 100 to 500, and set the pass speed with its knob from 0.2 to 1.0 m/s or from the side menu.",
          "Press the launch pad to send the carriage through the coil, and watch the galvanometer needle jump and the yellow peak marker stand at the peak.",
          "Record the peak with its sign before changing any setting, for changing the settings clears the standing peak because it belonged to another pass.",
          "Flip the magnet pole by tapping it and record at least one flipped row whose sign reverses, and repeat to six counted Nv values spanning 180 with a value at 350 or more among them.",
          "Open the graph and extraction panel: |ε| against Nv with a line through the origin whose slope is the flux constant K in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: |ε| against Nv with a line through the origin whose slope is the flux constant K in substitution steps, then press the finish button.",
        watch:"Common mistakes: passing with the plug out, recording without an actual pass or after changing the settings, and repeating the same Nv value and pole; each is refused or excluded with a named cause. The peak follows the rate of change of flux, not its value."
      }
    }
  }});
