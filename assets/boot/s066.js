
"use strict";
/* The Exp 61 bench builder and paint path (buildWsBench,
   paintWsData) moved to labs/exp61.v1.js with the rest of the
   bridge engine; the descriptor below stays in the monolith,
   as Experiment 50's descriptor does. */

/* ---------- Batch 22 descriptor ---------- */
Object.assign(LAB_DEFS,{
  /* Experiment 61: WHEATSTONE BRIDGE. Ratio arms R1 and R2
     set in ohms from 200, 500 and 1000; the standard arm is
     a four-dial decade box with a 1 ohm finest step; the
     detector branch carries a tap key that must be closed
     to take a reading, and a shunt range switch (x1, x10).
     The unknown is drawn per session from a calibrated set
     of seven values; the extraction is the through-origin
     slope of R3 against R1/R2 over at least three distinct
     ratios. */
  61:{
    n:61,kind:"bench",
    formula:"R_x = \\frac{R_2 \\cdot R_3}{R_1}",
    init(session){
      session.bench={samples:null,sampleIx:0,rowsSet:null,Rx:0,power:false,key:false,range:1,R1:500,R2:500,d:[0,0,0,0],tab:"t",needle:0};
    },
    instructions:{
      ar:{
        aim:"قياس مقاومة مجهولة بدقة بطريقة الصفر: موازنة قنطرة ويتستون بيدك عند ثلاث نسب مختلفة على الأقل، واستخراج المقاومة من ميل خط موازنتك. على الصينية ثلاث عينات مجهولة مختلفة القيم، وإكمال أي واحدة منها يحقق هدف التجربة.",
        idea:"أربع مقاومات على شكل معيّن: ذراعا نسبة تضبطهما أنت، ومقاومة معيارية من صندوق عشري، والمجهولة. البطارية على قطر والجلفانومتر ذو الصفر المركزي على القطر الآخر. ما دامت نسبتا الجانبين مختلفتين يسري تيارٌ في الجلفانومتر وانحرفت إبرته يمينًا أو يسارًا بحسب جهة الاختلال وحجمه، فالانحراف نفسه دليلك أثناء الصيد. وحين تتساوى النسبتان يتساوى جهدا طرفي الجلفانومتر فينعدم تياره وتستقر الإبرة عند أصغر انحراف لها: هذا هو الاتزان، وعنده Rx = R2 × R3 / R1. ولأن R3 اللازمة للاتزان تتناسب مع النسبة R1/R2، فموازنة المجهولة نفسها عند نسب مختلفة ثم رسم R3 مقابل النسبة يعطي خطًا مستقيمًا يمر بالأصل، ميله Rx.",
        steps:[
          "شغّل طاقة المنصة من مفتاح التشغيل على واجهة المصدر في المشهد، ولاحظ بيانات المشهد: مصدر 6 V، وبكرتا ذراعَي نسبة بثلاث قيم جاهزة (200 و500 و1000 Ω)، وصندوق مقاومات عشري بأربع عجلات دوّارة (×1000 و×100 و×10 و×1) أصغر خطوة فيه 1 Ω، وثلاث عينات مقاومة مجهولة على الصينية في أعلى المشهد.",
          "اضغط العينة الأولى على الصينية لتركيبها في ذراع المجهولة إن لم تكن مركبة، ثم أدر بكرتي ذراعَي النسبة R1 وR2 بسحبهما دائريًا (والضغطة الواحدة على البكرة تنقلها للقيمة التالية)، وابدأ بـ 1:1 مثلًا (R1 = R2 = 500 Ω).",
          "اضغط مفتاح التلامس على لوحة القنطرة لتغلقه: الإبرة لا تتحرك إلا والمفتاح مغلق والطاقة تعمل، فهو مفتاح القراءة نفسه. راقب جهة انحراف الإبرة وحجمه، وأدر مفتاح مدى الجلفانومتر على جسمه (×1 و×10) بالضغط أو السحب إن خرجت الإبرة عن التدريج أو بالكاد تحركت.",
          "وازِن بيدك: اسحب عجلات الصندوق دائريًا من الأكبر (×1000) إلى الأصغر (×1) مقتربًا من الصفر خطوة خطوة (والضغطة الواحدة على العجلة ترفع رقم نافذتها واحدًا). وعند عجلة الآحاد جرّب خطوة واحدة في كل اتجاه: الاتزان هو الموضع الذي يكبر عنده الانحراف في الاتجاهين معًا، أي أصغر قراءة ممكنة للإبرة عند هذه النسبة.",
          "عند الاتزان اقرأ أرقام نوافذ العجلات الأربع بمنازلها (هي R3) واضغط زر «تسجيل الاتزان»: يحفظ الصف قيم R1 وR2 وR3 كما ضبطتها بالبكرات والعجلات.",
          "أدر بكرتي النسبة إلى نسبة مختلفة (مثل 1:2 ثم 2:1) وأعد الموازنة بالعجلات حتى الاتزان وسجّل، حتى تجمع ثلاثة صفوف على الأقل عند ثلاث نسب مختلفة للعينة نفسها.",
          "افتح تبويب «الرسم والاستخراج»: اقرأ ميل خطك المحسوب من أرقامك خطوة بخطوة، وقارنه بقيمة العينة الحقيقية التي تُكشف عند الاستخراج ونسبة خطئك، ثم اضغط زر إنهاء التجربة. إكمال عينة واحدة من الثلاث يكفي لتحقيق الهدف، وصفوف كل عينة ورسمها واستخراجها محفوظة عند التبديل بينها من الصينية."
        ],
        extract:"من صفوفك تحسب المنصة لكل صف النسبة R1/R2، وترسم R3 مقابل النسبة فتظهر نقاطك على خط يمر بالأصل. ويُحسب الميل أمامك بخطوته الصريحة: الميل يساوي مجموع (النسبة × R3) مقسومًا على مجموع (النسبة × النسبة)، من صفوفك أنت، وهذا الميل هو مقاومتك المستخرجة Rx. ثم تُكشف قيمة المجهولة الحقيقية في هذه الجلسة وتُعرض نسبة خطئك أمامها. ويعرض الجدول لكل صف أيضًا قيمة R2×R3/R1 المحسوبة منه وحده، فترى اتساق صفوفك قبل الميل وبعده.",
        watch:"أخطاء شائعة: التسجيل والمفتاح مفتوح أو الطاقة مطفأة، فالإبرة على الصفر حينها تعني فرعًا مقطوعًا لا اتزانًا، والمنصة ترفض التسجيل في الحالتين. والاكتفاء بأول موضع تبدو فيه الإبرة قريبة من الصفر من غير تجربة الخطوة المجاورة في الاتجاهين: الاتزان عند أصغر انحراف، لا عند أول انحراف صغير. وتكرار الموازنة عند النسبة نفسها ثلاث مرات: الاستخراج يشترط ثلاث نسب مختلفة، لأن صفوف النسبة الواحدة لا تصنع خطًا. وقراءة الصندوق من عجلة واحدة وإهمال منازل باقي العجلات: القراءة هي مجموع العجلات الأربع بمنازلها."
      },
      en:{
        aim:"To measure an unknown resistance accurately by the null method: balancing a Wheatstone bridge by hand at at least three different ratios, and extracting the resistance from the slope of your balance line. Three unknown samples of different values stand on the tray, and completing any one of them satisfies the goal.",
        idea:"Four resistors in a diamond: two ratio arms that you set, a standard resistance from a decade box, and the unknown. The battery sits on one diagonal and the centre-zero galvanometer on the other. As long as the ratios of the two sides differ, a current flows in the galvanometer and its needle deflects right or left according to the direction and size of the imbalance, so the deflection itself is your guide while hunting. When the two ratios become equal, the potentials at the galvanometer ends become equal, its current vanishes, and the needle rests at its smallest deflection: this is balance, and there Rx = R2 × R3 / R1. Because the R3 needed for balance is proportional to the ratio R1/R2, balancing the same unknown at different ratios and plotting R3 against the ratio gives a straight line through the origin whose slope is Rx.",
        steps:[
          "Switch the bench power on from the power rocker on the supply's front panel in the scene, and note the scene data: a 6 V supply, two ratio-arm knobs with three ready values (200, 500 and 1000 Ω), a decade resistance box with four rotary dials (×1000, ×100, ×10, ×1) whose smallest step is 1 Ω, and three unknown resistor samples on the tray at the top of the scene.",
          "Tap the first sample on the tray to fit it in the unknown arm if it is not already fitted, then turn the ratio-arm knobs R1 and R2 by dragging them in a circle (a single tap on a knob moves it to the next value), starting with 1:1 for example (R1 = R2 = 500 Ω).",
          "Press the tap key on the bridge board to close it: the needle only moves while the key is closed and the power is on, for it is the reading key itself. Watch the direction and size of the needle deflection, and turn the galvanometer range switch on its body (×1 and ×10) by tapping or dragging if the needle leaves the scale or barely moves.",
          "Balance by hand: drag the box dials in a circle from the largest (×1000) down to the smallest (×1), approaching zero step by step (a single tap on a dial raises its window digit by one). At the units dial, try one step in each direction: balance is the position where the deflection grows in both directions, that is, the smallest possible needle reading at this ratio.",
          "At balance, read the four dial window digits with their decades (they are R3) and press the «Record the balance (R1, R2 and R3 from the knobs and dials)» button: the row stores R1, R2 and R3 as you set them with the knobs and dials.",
          "Turn the ratio knobs to a different ratio (such as 1:2, then 2:1) and balance again with the dials to the null and record, until you have at least three rows at three different ratios for the same sample.",
          "Open the graph and extraction tab: read the slope of your line computed from your numbers step by step, compare it with the true value of the sample, revealed at extraction, and your percentage error, then press the finish button. Completing any one of the three samples is enough to satisfy the goal, and each sample's rows, graph and extraction are preserved when you switch between them from the tray."
        ],
        extract:"From your rows the bench computes the ratio R1/R2 for each row and plots R3 against the ratio, so your points appear on a line through the origin. The slope is computed in front of you with its explicit step: the slope equals the sum of (ratio × R3) divided by the sum of (ratio × ratio), from your own rows, and this slope is your extracted resistance Rx. The true value of the unknown in this session is then revealed and your percentage error against it is shown. For each row the table also shows the value R2×R3/R1 computed from that row alone, so you see the consistency of your rows before the slope and after it.",
        watch:"Common mistakes: recording with the tap key open or the power off, for a needle at zero then means a cut branch, not a balance, and the bench refuses recording in both cases. Settling for the first position where the needle looks near zero without trying the neighbouring step in both directions: balance is at the smallest deflection, not at the first small one. Repeating the balance at the same ratio three times: the extraction requires three different ratios, because rows at one ratio cannot make a line. And reading the box from one dial while ignoring the decades of the rest: the reading is the sum of the four dials with their decades."
      }
    }
  }
});

/* Exp 61 bench registration lives in labs/exp61.v1.js (Lab System V2 module split). */
