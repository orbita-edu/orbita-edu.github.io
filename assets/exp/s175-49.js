"use strict";
/* Experiment 49 descriptor, split from s175.js for per-experiment lazy loading. */
Object.assign(LAB_DEFS,{49:{
    n:49,kind:"bench",
    formula:"\\cot\\delta' = \\cot\\delta\\,\\cos\\varphi, \\qquad B_h = \\frac{4\\pi^2 I}{m\\,T^2}, \\qquad B = \\frac{B_h}{\\cos\\delta}",
    model:{},
    init(session){
      session.bench={Bacc:[40,42,44][ri(0,2)],dip:[41,42,43,44,45][ri(0,4)]};
      session.rows=[];
    },
    instructions:{
      ar:{
        aim:"قياس مجال الأرض المغناطيسي كاملًا بميلان: زاوية ميله من ميل ظاهري عند سمتات متباعدة، ومركبته الأفقية من زمن ذبذبة مغناطيس معلّق عند أعداد متباعدة.",
        idea:"مجال الأرض ليس أفقيًا: إبرة حرة في مستوٍ رأسي تميل بزاوية الميل δ، صفرًا عند خط الاستواء المغناطيسي و90° عند القطبين، وفي مصر نحو 43°. إذا أدرت دائرة الميل بسمت φ عن خط الزوال صار الميل الظاهري δ′ يحقق tan δ′ = tan δ / cos φ، فرسم cot δ′ ضد cos φ خط من الأصل ميله cot δ. والمغناطيس المعلّق يتذبذب أفقيًا بزمن دوري T = 2π√(I/(m·Bh))، فرسم زمن التوقيت ضد عدد الذبذبات خط ميله T نفسه، ومنه Bh، ومن القياسين معًا المجال الكلي B = Bh/cos δ، وهو مخفي حتى الاستخراج. ثلاثة مغناطيسات عينات للمنصة، وإتمام الميل مع أي مغناطيس واحد يحقق الهدف.",
        works:"مجال الأرض ليس أفقيًا: إبرة حرة في مستوٍ رأسي تميل بزاوية الميل δ، صفرًا عند خط الاستواء المغناطيسي و90° عند القطبين، وفي مصر نحو 43°. إذا أدرت دائرة الميل بسمت φ عن خط الزوال صار الميل الظاهري δ′ يحقق tan δ′ = tan δ / cos φ، فرسم cot δ′ ضد cos φ خط من الأصل ميله cot δ. والمغناطيس المعلّق يتذبذب أفقيًا بزمن دوري T = 2π√(I/(m·Bh))، فرسم زمن التوقيت ضد عدد الذبذبات خط ميله T نفسه، ومنه Bh، ومن القياسين معًا المجال الكلي B = Bh/cos δ، وهو مخفي حتى الاستخراج.",
        moves:"كل شيء بيدك: أدر قاعدة دائرة الميل بسحبها بين سمتاتها، وبدّل مرحلة الميل والتوقيت بجسر المرحلة، واختر عدد الذبذبات المستهدف بمقبضه، والمس ساعة الإيقاف لبدئها وإيقافها لحظة عبور المغناطيس خط الزوال. القائمة الجانبية تحمل الاختيارات نفسها، وتبديل المغناطيس من قائمة العينات في الدوك وحدها.",
        steps:[
          "بدّل المغناطيسات من قائمة العينات في الدوك: أ وب وج، وأزمنة كل مغناطيس محفوظة كما تركتها وصفوف الميل مشتركة، وإكمال الميل مع أي مغناطيس واحد يكفي.",
          "مرحلة الميل: أدر قاعدة دائرة الميل بيدك بين سمتاتها من ‎-60°‎ إلى ‎60°‎ أو اختر السمت من القائمة الجانبية، واقرأ الميل الظاهري على التدريج المطبوع لأقرب نصف درجة ثم سجّل الصف.",
          "كرر عند ستة سمتات مختلفة على الأقل بينها خط الزوال صفر وسمت عند 45° أو أكثر، وتكرار السمت نفسه مستبعد وسببه مسمّى.",
          "مرحلة التوقيت: اختر عدد الذبذبات المستهدف، والمس ساعة الإيقاف لحظة عبور المغناطيس خط الزوال وعدّ ذبذبة كاملة كل عودة إلى العبور نفسه، وأوقفها عند إتمام العدد ثم سجّل الزمن.",
          "كرر عند ستة أعداد مختلفة على الأقل بمدى 12 وبينها عدد عند 18 أو أكثر، فالزمن الذي لا يناسب عدده مستبعد كعدّ ناقص أو زائد وسببه مسمّى.",
          "افتح لوحة الرسم والاستخراج: cot δ′ ضد cos φ وخط من الأصل ميله يعطي δ، والزمن ضد العدد وخط ميله T يعطي Bh ثم B، بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: cot δ′ ضد cos φ وخط من الأصل ميله يعطي δ، والزمن ضد العدد وخط ميله T يعطي Bh ثم B، بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: قراءة الميل عند سمت واحد والظن أنه الميل الحقيقي وهو ظاهري ما لم تكن على خط الزوال، وتوقيت ذبذبة واحدة بدل أعداد متباعدة فخطأ رد فعلك يقع كله على زمن واحد، والعدّ الناقص أو الزائد ذبذبة، وكلها مستبعدة أو مرفوضة بسبب مسمّى. الخلط بين الميل الرأسي والانحراف الأفقي خطأ آخر: هنا تقيس الميل."
      },
      en:{
        aim:"To measure the Earth's magnetic field in full with two slopes: its dip angle from the apparent dip at well-spread azimuths, and its horizontal component from the oscillation period of a suspended magnet at well-spread counts.",
        idea:"The Earth's field is not horizontal: a needle free in a vertical plane tilts by the dip angle δ, zero at the magnetic equator and 90° at the poles, and about 43° in Egypt. Turning the dip circle through an azimuth φ from the meridian makes the apparent dip δ′ obey tan δ′ = tan δ / cos φ, so plotting cot δ′ against cos φ gives a line through the origin of slope cot δ. The suspended magnet oscillates horizontally with period T = 2π√(I/(m·Bh)), so plotting the timing time against the oscillation count gives a line whose slope is T itself, and from it Bh, and from the two measurements together the total field B = Bh/cos δ, hidden until the extraction. Three magnets are the bench samples, and completing the dip with any one magnet satisfies the goal.",
        works:"The Earth's field is not horizontal: a needle free in a vertical plane tilts by the dip angle δ, zero at the magnetic equator and 90° at the poles, and about 43° in Egypt. Turning the dip circle through an azimuth φ from the meridian makes the apparent dip δ′ obey tan δ′ = tan δ / cos φ, so plotting cot δ′ against cos φ gives a line through the origin of slope cot δ. The suspended magnet oscillates horizontally with period T = 2π√(I/(m·Bh)), so plotting the timing time against the oscillation count gives a line whose slope is T itself, and from it Bh, and from the two measurements together the total field B = Bh/cos δ, hidden until the extraction.",
        moves:"Everything is by hand: rotate the dip-circle base by dragging it between its azimuths, switch the dip and timing stages at the stage bridge, choose the target oscillation count with its knob, and tap the stopwatch to start and stop it at the instant the magnet crosses the meridian. The side menu carries the same choices, and switching the magnet is from the dock sample popover alone.",
        steps:[
          "Switch magnets from the dock sample popover: A, B and C, with every magnet keeping its own preserved timings exactly as you left them and the dip rows shared, and completing the dip with any one magnet is enough.",
          "The dip stage: rotate the dip-circle base by hand between its azimuths from -60° to 60° or choose the azimuth from the side menu, read the apparent dip on the printed scale to the nearest half degree, then record the row.",
          "Repeat at at least six different azimuths including the meridian at zero and an azimuth at 45° or more; repeating the same azimuth is excluded with its cause named.",
          "The timing stage: choose a target oscillation count, tap the stopwatch at the instant the magnet crosses the meridian and count one full oscillation at each return to the same crossing, stop it at the completion of the count, then record the time.",
          "Repeat at at least six different counts spanning 12 with a count at 18 or more among them; a time that does not match its count is excluded as a miscount with its cause named.",
          "Open the graph and extraction panel: cot δ′ against cos φ with a line through the origin whose slope gives δ, and time against count with a line whose slope T gives Bh and then B, in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: cot δ′ against cos φ with a line through the origin whose slope gives δ, and time against count with a line whose slope T gives Bh and then B, in substitution steps, then press the finish button.",
        watch:"Common mistakes: reading the dip at one azimuth and taking it for the true dip when it is only apparent unless you stand on the meridian, timing one oscillation instead of well-spread counts so your reaction error falls entirely on one time, and counting one oscillation short or over; each is excluded or refused with a named cause. Confusing the vertical dip with the horizontal declination is another: here you measure the dip."
      }
    }
  }});
