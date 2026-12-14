"use strict";
/* Experiment 80 descriptor, split from s175.js for per-experiment lazy loading. */
Object.assign(LAB_DEFS,{80:{
    n:80,kind:"bench",
    formula:"Q = \\frac{\\Delta\\lambda}{R} = k\\,\\theta, \\qquad \\Delta\\lambda = 2NAB\\ \\text{(flip)},\\ NAB\\ \\text{(withdrawal)}, \\qquad B = \\mu_0 n I",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس كثافة الفيض داخل ثلاثة ملفات لولبية طويلة بملف بحث معلوم اللفات والمساحة موصّل بجلفانومتر باليستي، بالقلب والسحب عند تيارات متباعدة.",
        idea:"ملف البحث داخل المجال يرتبط به فيض NAB. قلبه 180° يعكس الفيض فيتغير الارتباط بمقدار 2NAB، وسحبه خارجًا يلغيه فيتغير بمقدار NAB، والشحنة العابرة هي التغير على المقاومة الكلية، وقفزة الجلفانومتر تقرأ الشحنة بمعايرته المعلنة. من كل قفزة تحسب B، ورسم B ضد تيار الملف اللولبي خط من الأصل ميله μ₀n. الملف المائل يرتبط به فيض مضروب في جيب تمام ميله، والحركة البطيئة تسرّب الشحنة أثناءها، فصفوفهما مستبعدة بالاسم. ثلاثة ملفات لولبية عينات للمنصة، وإتمام أي واحد يحقق الهدف.",
        works:"ملف البحث داخل المجال يرتبط به فيض NAB. قلبه 180° يعكس الفيض فيتغير الارتباط بمقدار 2NAB، وسحبه خارجًا يلغيه فيتغير بمقدار NAB، والشحنة العابرة هي التغير على المقاومة الكلية، وقفزة الجلفانومتر تقرأ الشحنة بمعايرته المعلنة. من كل قفزة تحسب B، ورسم B ضد تيار الملف اللولبي خط من الأصل ميله μ₀n. الملف المائل يرتبط به فيض مضروب في جيب تمام ميله، والحركة البطيئة تسرّب الشحنة أثناءها، فصفوفهما مستبعدة بالاسم.",
        moves:"كل شيء بيدك: شغّل المصدر بمفتاحه، واضبط التيار بمقبضه، واختر القلب أو السحب بجسر الحركة، وأمل ملف البحث بمقبض ميله، واسحب ملف البحث نفسه في حركة واحدة سريعة حاسمة حتى نهاية القلب أو السحب. القائمة الجانبية تحمل الاختيارات نفسها، وتبديل الملف اللولبي من قائمة العينات في الدوك وحدها.",
        steps:[
          "بدّل الملفات اللولبية من قائمة العينات في الدوك: أ وب وج بكثافات لفات معلنة، وصفوف كل ملف محفوظة كما تركتها، وإكمال أي ملف واحد يكفي.",
          "شغّل المصدر بمفتاحه واضبط التيار بمقبضه من 0.5 إلى 3 A أو من القائمة الجانبية، واختر حركة القلب أو السحب بجسر الحركة، وتأكد أن ميل ملف البحث صفر.",
          "اسحب ملف البحث نفسه بيدك في حركة واحدة سريعة حاسمة حتى نهاية القلب أو السحب، وراقب قفزة الجلفانومتر الباليستي وعلامة القمة الواقفة عندها.",
          "اقرأ التيار على الأميتر والقفزة على تدريج الجلفانومتر لأقرب ربع تدريج، ثم سجّل الصف قبل تغيير أي إعداد، فتغيير الإعدادات يزيل القفزة الواقفة.",
          "كرر عند ستة تيارات مختلفة على الأقل بمدى 2.0 A وبينها تيار عند 2.5 A أو أكثر وقلب وسحب محسوبان، فالصف المائل أو البطيء أو المكرر مستبعد وسببه مسمّى.",
          "افتح لوحة الرسم والاستخراج: B ضد I وخط من الأصل ميله μ₀n بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: B ضد I وخط من الأصل ميله μ₀n بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: سحب الملف ببطء أو على دفعات فتتسرب الشحنة أثناء الحركة وتقصر القفزة، وإمالة ملف البحث عن محور المجال فيقل الفيض بجيب التمام، والتسجيل قبل تنفيذ الحركة أو والمصدر مطفأ، وكلها مرفوضة أو مستبعدة بسبب مسمّى. القلب ضعف السحب لأنه يعكس الفيض لا يلغيه فقط."
      },
      en:{
        aim:"To measure the flux density inside three long solenoids with a search coil of known turns and area wired to a ballistic galvanometer, by flipping and withdrawing at well-spread currents.",
        idea:"The search coil inside the field is linked by a flux NAB. Flipping it through 180° reverses the flux, so the linkage changes by 2NAB, and withdrawing it removes the flux, changing the linkage by NAB; the charge that passes is the change over the total resistance, and the galvanometer throw reads the charge through its stated calibration. From every throw you compute B, and plotting B against the solenoid current gives a line through the origin of slope mu0 n. A tilted coil links flux multiplied by the cosine of its tilt, and a slow movement leaks the charge during the motion, so their rows are excluded by name. Three solenoids are the bench samples, and completing any one satisfies the goal.",
        works:"The search coil inside the field is linked by a flux NAB. Flipping it through 180° reverses the flux, so the linkage changes by 2NAB, and withdrawing it removes the flux, changing the linkage by NAB; the charge that passes is the change over the total resistance, and the galvanometer throw reads the charge through its stated calibration. From every throw you compute B, and plotting B against the solenoid current gives a line through the origin of slope mu0 n. A tilted coil links flux multiplied by the cosine of its tilt, and a slow movement leaks the charge during the motion, so their rows are excluded by name.",
        moves:"Everything is by hand: switch the supply on with its rocker, set the current with its knob, choose flip or withdrawal at the movement bridge, tilt the search coil with its tilt knob, and drag the search coil itself in one quick decisive movement to the end of the flip or withdrawal. The side menu carries the same choices, and switching the solenoid is from the dock sample popover alone.",
        steps:[
          "Switch solenoids from the dock sample popover: A, B and C with stated turns densities, with every solenoid keeping its own preserved rows exactly as you left them, and completing any one solenoid is enough.",
          "Switch the supply on with its rocker and set the current with its knob from 0.5 to 3 A or from the side menu, choose the flip or withdrawal movement at the movement bridge, and make sure the search-coil tilt is zero.",
          "Drag the search coil itself by hand in one quick decisive movement to the end of the flip or the withdrawal, and watch the ballistic galvanometer throw and the peak marker standing at it.",
          "Read the current on the ammeter and the throw on the galvanometer scale to the nearest quarter division, then record the row before changing any setting, for changing the settings clears the standing throw.",
          "Repeat at at least six different currents spanning 2.0 A with a current at 2.5 A or more among them and a counted flip and withdrawal; a tilted, slow or repeated row is excluded with its cause named.",
          "Open the graph and extraction panel: B against I with a line through the origin whose slope is mu0 n in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: B against I with a line through the origin whose slope is mu0 n in substitution steps, then press the finish button.",
        watch:"Common mistakes: withdrawing the coil slowly or in hesitant stages so the charge leaks during the movement and the throw falls short, tilting the search coil off the field axis so the flux falls by the cosine, and recording before performing the movement or with the supply off; each is refused or excluded with a named cause. Flipping is twice withdrawing because it reverses the flux rather than merely removing it."
      }
    }
  }});
