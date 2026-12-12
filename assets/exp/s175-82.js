"use strict";
/* Experiment 82 descriptor, split from s175.js for per-experiment lazy loading. */
Object.assign(LAB_DEFS,{82:{
    n:82,kind:"bench",
    formula:"B(x) = \\frac{\\mu_0 N I}{2R}\\left(1 + \\frac{x^2}{R^2}\\right)^{-3/2}, \\qquad \\left(\\frac{b_0}{b}\\right)^{2/3} = 1 + \\frac{x^2}{R^2}",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"رسم خريطة مجال ثلاثة ملفات دائرية على محورها بمجس هول على جانبي المركز، واستخراج نصف قطر الملف من ميل القانون المُخطَّط.",
        idea:"مجال الملف الدائري على محوره B(x) = (μ₀NI/2R)(1 + x²/R²)^(-3/2): أعظم ما يكون عند المركز وهابط بتماثل على الجانبين، إلى النصف عند x = 0.766R. بتعريف b = B/I وقيمته عند المركز b₀ يصير (b₀/b)⅔ = 1 + x²/R² بالضبط، فرسم (b₀/b)⅔ ضد x² خط مستقيم قاطعه واحد وميله 1/R²، فيخرج نصف القطر من الميل. المجس المائل يقيس مركبة المجال على اتجاهه فقط، والمنزاح عن خط المحور يقيس مجالًا خارج المحور مختلفًا حقًا، فصفوفهما مستبعدة بالاسم. ثلاثة ملفات عينات للمنصة، وإتمام أي واحد يحقق الهدف.",
        works:"مجال الملف الدائري على محوره B(x) = (μ₀NI/2R)(1 + x²/R²)^(-3/2): أعظم ما يكون عند المركز وهابط بتماثل على الجانبين، إلى النصف عند x = 0.766R. بتعريف b = B/I وقيمته عند المركز b₀ يصير (b₀/b)⅔ = 1 + x²/R² بالضبط، فرسم (b₀/b)⅔ ضد x² خط مستقيم قاطعه واحد وميله 1/R²، فيخرج نصف القطر من الميل. المجس المائل يقيس مركبة المجال على اتجاهه فقط، والمنزاح عن خط المحور يقيس مجالًا خارج المحور مختلفًا حقًا، فصفوفهما مستبعدة بالاسم.",
        moves:"كل شيء بيدك: شغّل المصدر بمفتاحه، واضبط التيار بمقبضه، وأمل مجس هول بمقبض ميله، وأزحه عن خط المحور بجسر الإزاحة، واسحب عربة المجس على مسطرة المحور على جانبي مركز الملف. القائمة الجانبية تحمل الاختيارات نفسها، وتبديل الملف الدائري من قائمة العينات في الدوك وحدها.",
        steps:[
          "بدّل الملفات الدائرية من قائمة العينات في الدوك: أ وب وج بلفات وأنصاف أقطار معلنة، وصفوف كل ملف محفوظة كما تركتها، وإكمال أي ملف واحد يكفي.",
          "شغّل المصدر بمفتاحه واضبط التيار بمقبضه من 0.5 إلى 3 A أو من القائمة الجانبية، وتأكد أن ميل مجس هول صفر وأنه على خط المحور لا منزاح عنه.",
          "اسحب عربة مجس هول بيدك على مسطرة المحور على جانبي مركز الملف، واقرأ الموضع x من المركز والمجال على مقياس المجس، ثم سجّل الصف بقراءتي الأداتين الواقفتين، وابدأ بالمركز لقيمة b₀.",
          "كرر عند تسعة مواضع مختلفة على الأقل بمدى 20 cm، بينها المركز وثلاثة على كل جانب وموضع عند 11 cm أو أكثر، فالصف المائل أو المنزاح أو المكرر مستبعد وسببه مسمّى.",
          "افتح لوحة الرسم والاستخراج: (b₀/b)⅔ ضد x² وخط ميله 1/R² فيخرج نصف القطر بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: (b₀/b)⅔ ضد x² وخط ميله 1/R² فيخرج نصف القطر بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: الظن أن المجال يهبط إلى النصف عند x = R وهو عند 0.766R، وإمالة المجس عن المحور أو إزاحته عن خطه، ونسيان قياس المركز فلا قيمة b₀ للخط، وحصر المواضع على جانب واحد، وكلها مرفوضة أو مستبعدة بسبب مسمّى."
      },
      en:{
        aim:"To map the field of three circular coils along their axis with a Hall probe on both sides of the centre, extracting the coil radius from the slope of the linearised law.",
        idea:"The field of a circular coil on its axis is B(x) = (mu0 N I / 2R)(1 + x²/R²)^(-3/2): greatest at the centre and falling symmetrically on both sides, to one half at x = 0.766R. With b = B/I and b0 its centre value, (b0/b) to the two thirds equals 1 + x²/R² exactly, so plotting (b0/b) to the two thirds against x² gives a straight line of intercept one and slope 1/R², and the radius comes out of the slope. A tilted probe measures only the field component along itself, and a probe shifted off the axis line measures a genuinely different off-axis field, so their rows are excluded by name. Three coils are the bench samples, and completing any one satisfies the goal.",
        works:"The field of a circular coil on its axis is B(x) = (mu0 N I / 2R)(1 + x²/R²)^(-3/2): greatest at the centre and falling symmetrically on both sides, to one half at x = 0.766R. With b = B/I and b0 its centre value, (b0/b) to the two thirds equals 1 + x²/R² exactly, so plotting (b0/b) to the two thirds against x² gives a straight line of intercept one and slope 1/R², and the radius comes out of the slope. A tilted probe measures only the field component along itself, and a probe shifted off the axis line measures a genuinely different off-axis field, so their rows are excluded by name.",
        moves:"Everything is by hand: switch the supply on with its rocker, set the current with its knob, tilt the Hall probe with its tilt knob, shift it off the axis line at the shift bridge, and drag the probe carriage along the axis ruler on both sides of the coil centre. The side menu carries the same choices, and switching the circular coil is from the dock sample popover alone.",
        steps:[
          "Switch circular coils from the dock sample popover: A, B and C with stated turns and radii, with every coil keeping its own preserved rows exactly as you left them, and completing any one coil is enough.",
          "Switch the supply on with its rocker and set the current with its knob from 0.5 to 3 A or from the side menu, and make sure the Hall-probe tilt is zero and it stands on the axis line, not shifted off it.",
          "Drag the Hall-probe carriage by hand along the axis ruler on both sides of the coil centre, read the position x from the centre and the field on the probe meter, then record the row with the two standing instrument readings, starting at the centre for the b0 value.",
          "Repeat at at least nine different positions spanning 20 cm, among them the centre, three on each side and a position at 11 cm or more; a tilted, shifted or repeated row is excluded with its cause named.",
          "Open the graph and extraction panel: (b0/b) to the two thirds against x² with a line of slope 1/R², so the radius comes out in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: (b0/b) to the two thirds against x² with a line of slope 1/R², so the radius comes out in substitution steps, then press the finish button.",
        watch:"Common mistakes: taking the field to fall to one half at x = R when it does so at 0.766R, tilting the probe off the axis or shifting it off the axis line, forgetting to measure the centre so there is no b0 value for the line, and crowding the positions on one side; each is refused or excluded with a named cause."
      }
    }
  }});
