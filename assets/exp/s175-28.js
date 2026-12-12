"use strict";
/* Experiment 28 descriptor, split from s175.js for per-experiment lazy loading. */
Object.assign(LAB_DEFS,{28:{
    n:28,kind:"bench",
    formula:"\\frac{V_s}{V_p} = \\frac{N_s}{N_p}",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"قياس نسبة لفات ثلاثة أزواج محول من جهدي الابتدائي والثانوي عند جهود متباعدة على دائرة مفتوحة، مع تجربة المستمر والحمل.",
        idea:"الفيض المتغير نفسه في القلب يقطع كل لفة في الملفين، فالجهد لكل لفة واحد وVs/Vp = Ns/Np. رسم Vs ضد Vp خط من الأصل ميله النسبة نفسها. على المستمر الفيض ثابت فلا حث، وتحت الحمل يهبط الثانوي دون النسبة، فتُقاس النسبة على دائرة مفتوحة. ثلاثة أزواج لفات عينات للمنصة، وإتمام أي واحد يحقق الهدف.",
        steps:[
          "بدّل أزواج اللفات من قائمة العينات في الدوك: خفض 300/150 وعزل 300/300 ورفع 300/600، وصفوف كل زوج محفوظة كما تركتها، وإكمال أي زوج واحد يكفي.",
          "شغّل المصدر المتردد بمفتاحه واضبط جهد الابتدائي بمقبضه من 2 إلى 12 V أو من القائمة الجانبية، والحمل مفصول.",
          "اقرأ جهد الابتدائي وجهد الثانوي على الفولتميترين الرقميين، ثم سجّل الصف بقراءتي الأداتين الواقفتين.",
          "جرّب المستمر بجسر الاختيار ومصباح الحمل بلمسه لترى انهيار الثانوي وهبوطه، فصفوف الحمل مستبعدة والتسجيل على المستمر مرفوض وسببهما مسمّى.",
          "كرر عند جهود مختلفة حتى ستة جهود ابتدائي محسوبة على الأقل بمدى 7 V وبينها جهد عند 11 V أو أكثر، وتكرار الجهد نفسه مستبعد وسببه مسمّى.",
          "افتح لوحة الرسم والاستخراج: Vs مقابل Vp وخط من الأصل ميله نسبة اللفات بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: Vs مقابل Vp وخط من الأصل ميله نسبة اللفات بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: التسجيل والمصدر مطفأ أو على المستمر، وتسجيل صفوف والحمل موصول، وتكرار الجهد نفسه، وكلها مرفوضة أو مستبعدة بسبب مسمّى. رفع الجهد يكون على حساب التيار المتاح."
      },
      en:{
        aim:"To measure the turns ratio of three transformer tap pairs from the primary and secondary voltages at well-spread voltages on open circuit, trying DC and the load.",
        idea:"The same changing flux in the core cuts every turn of both coils, so the voltage per turn is one and Vs/Vp = Ns/Np. Plotting Vs against Vp gives a line through the origin whose slope is the ratio itself. On DC the flux is steady so there is no induction, and under load the secondary sags below the ratio, so the ratio is measured on open circuit. Three tap pairs are the bench samples, and completing any one satisfies the goal.",
        steps:[
          "Switch tap pairs from the dock sample popover: step-down 300/150, isolating 300/300 and step-up 300/600, with every pair keeping its own preserved rows exactly as you left them, and completing any one pair is enough.",
          "Switch the AC source on with its rocker and set the primary voltage with its knob from 2 to 12 V or from the side menu, with the load disconnected.",
          "Read the primary and secondary voltages on the two digital voltmeters, then record the row with the two standing instrument readings.",
          "Try DC at the selector bridge and the load lamp by tapping it to see the secondary collapse and sag, for load rows are excluded and recording on DC is refused, both with their causes named.",
          "Repeat at different voltages to at least six counted primary voltages spanning 7 V with a voltage at 11 V or more among them; repeating the same voltage is excluded with its cause named.",
          "Open the graph and extraction panel: Vs against Vp with a line through the origin whose slope is the turns ratio in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: Vs against Vp with a line through the origin whose slope is the turns ratio in substitution steps, then press the finish button.",
        watch:"Common mistakes: recording with the source off or on DC, recording rows with the load connected, and repeating the same voltage; each is refused or excluded with a named cause. Raising the voltage is paid for in the available current."
      }
    }
  }});
