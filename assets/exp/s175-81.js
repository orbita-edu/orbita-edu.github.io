"use strict";
/* Experiment 81 descriptor, split from s175.js for per-experiment lazy loading. */
Object.assign(LAB_DEFS,{81:{
    n:81,kind:"bench",
    formula:"B(x) = \\mu_0 n I\\,f(x), \\qquad f(x) = \\frac{1}{2}\\left[\\frac{h-x}{\\sqrt{R^2+(h-x)^2}} + \\frac{h+x}{\\sqrt{R^2+(h+x)^2}}\\right]",
    model:{},
    init(session){session.bench={};session.rows=[];},
    instructions:{
      ar:{
        aim:"رسم خريطة مجال ثلاثة ملفات لولبية على محورها بمجس هول من خارج الطرف إلى خارجه، واستخراج μ₀n من ميل الخط ونسبة وجه الطرف إلى المركز من صفوفك.",
        idea:"مجال الملف اللولبي المحدود على محوره B(x) = μ₀nI·f(x) حيث f(x) العامل المحوري بطول معلن 50 cm ونصف قطر 4 cm: شبه ثابت عند المركز، ونحو النصف عند وجهي الطرفين x = ±25 cm، وهابط خارج الملف. رسم B/I ضد f(x) خط من الأصل ميله μ₀n، ونسبة وجه الطرف إلى المركز من صفوفك تقارن بالنظرية 0.505. المجس المائل يقيس مركبة المجال على اتجاهه فقط، والقياس قبل استقرار التيار يقرأ تيارًا ما زال يصعد، فصفوفهما مستبعدة بالاسم. ثلاثة ملفات لولبية عينات للمنصة، وإتمام أي واحد يحقق الهدف.",
        works:"مجال الملف اللولبي المحدود على محوره B(x) = μ₀nI·f(x) حيث f(x) العامل المحوري بطول معلن 50 cm ونصف قطر 4 cm: شبه ثابت عند المركز، ونحو النصف عند وجهي الطرفين x = ±25 cm، وهابط خارج الملف. رسم B/I ضد f(x) خط من الأصل ميله μ₀n، ونسبة وجه الطرف إلى المركز من صفوفك تقارن بالنظرية 0.505. المجس المائل يقيس مركبة المجال على اتجاهه فقط، والقياس قبل استقرار التيار يقرأ تيارًا ما زال يصعد، فصفوفهما مستبعدة بالاسم.",
        moves:"كل شيء بيدك: شغّل المصدر بمفتاحه، واضبط التيار بمقبضه وانتظر انطفاء مصباح الاستقرار، وأمل مجس هول بمقبض ميله، واسحب عربة المجس على مسطرة المحور داخل الملف وخارجه. القائمة الجانبية تحمل الاختيارات نفسها، وتبديل الملف اللولبي من قائمة العينات في الدوك وحدها.",
        steps:[
          "بدّل الملفات اللولبية من قائمة العينات في الدوك: أ وب وج بكثافات لفات معلنة، وصفوف كل ملف محفوظة كما تركتها، وإكمال أي ملف واحد يكفي.",
          "شغّل المصدر بمفتاحه واضبط التيار بمقبضه من 1 إلى 3 A أو من القائمة الجانبية، وانتظر انطفاء مصباح الاستقرار بعد كل تغيير، وتأكد أن ميل مجس هول صفر.",
          "اسحب عربة مجس هول بيدك على مسطرة المحور داخل الملف وخارجه، واقرأ الموضع x من المركز والمجال على مقياس المجس، ثم سجّل الصف بقراءتي الأداتين الواقفتين.",
          "كرر عند ثمانية مواضع مختلفة على الأقل بمدى 55 cm، بينها المركز ووجهَا الطرفين عند ±25 cm وموضع خارج الملف، فالصف المائل أو غير المستقر أو المكرر مستبعد وسببه مسمّى.",
          "افتح لوحة الرسم والاستخراج: B/I ضد f(x) وخط من الأصل ميله μ₀n ونسبة وجه الطرف إلى المركز من صفوفك، بخطوات التعويض، ثم اضغط زر الإنهاء."
        ],
        extract:"افتح لوحة الرسم والاستخراج: B/I ضد f(x) وخط من الأصل ميله μ₀n ونسبة وجه الطرف إلى المركز من صفوفك، بخطوات التعويض، ثم اضغط زر الإنهاء.",
        watch:"أخطاء شائعة: الظن أن مجال الملف اللولبي μ₀nI في كل موضع وهو قيمة المركز تقريبًا فقط، وإمالة المجس عن المحور، والقياس قبل استقرار التيار بعد تغييره، وحصر المواضع داخل الملف دون وجهي الطرفين وخارجه، وكلها مرفوضة أو مستبعدة بسبب مسمّى."
      },
      en:{
        aim:"To map the field of three solenoids along their axis with a Hall probe from outside one end to outside the other, extracting mu0 n from the slope and the end-face to centre ratio from your rows.",
        idea:"The field of a finite solenoid on its axis is B(x) = mu0 n I f(x) with f(x) the axial factor at the stated length 50 cm and radius 4 cm: nearly constant at the centre, about half at the end faces x = ±25 cm, and falling away outside the solenoid. Plotting B/I against f(x) gives a line through the origin of slope mu0 n, and the end-face to centre ratio from your rows is compared with the theoretical 0.505. A tilted probe measures only the field component along itself, and measuring before the current settles reads a current still ramping, so their rows are excluded by name. Three solenoids are the bench samples, and completing any one satisfies the goal.",
        works:"The field of a finite solenoid on its axis is B(x) = mu0 n I f(x) with f(x) the axial factor at the stated length 50 cm and radius 4 cm: nearly constant at the centre, about half at the end faces x = ±25 cm, and falling away outside the solenoid. Plotting B/I against f(x) gives a line through the origin of slope mu0 n, and the end-face to centre ratio from your rows is compared with the theoretical 0.505. A tilted probe measures only the field component along itself, and measuring before the current settles reads a current still ramping, so their rows are excluded by name.",
        moves:"Everything is by hand: switch the supply on with its rocker, set the current with its knob and wait for the settling lamp to go out, tilt the Hall probe with its tilt knob, and drag the probe carriage along the axis ruler inside and outside the solenoid. The side menu carries the same choices, and switching the solenoid is from the dock sample popover alone.",
        steps:[
          "Switch solenoids from the dock sample popover: A, B and C with stated turns densities, with every solenoid keeping its own preserved rows exactly as you left them, and completing any one solenoid is enough.",
          "Switch the supply on with its rocker and set the current with its knob from 1 to 3 A or from the side menu, wait for the settling lamp to go out after every change, and make sure the Hall-probe tilt is zero.",
          "Drag the Hall-probe carriage by hand along the axis ruler inside and outside the solenoid, read the position x from the centre and the field on the probe meter, then record the row with the two standing instrument readings.",
          "Repeat at at least eight different positions spanning 55 cm, among them the centre, both end faces at ±25 cm and a position outside the solenoid; a tilted, unsettled or repeated row is excluded with its cause named.",
          "Open the graph and extraction panel: B/I against f(x) with a line through the origin whose slope is mu0 n and the end-face to centre ratio from your rows, in substitution steps, then press the finish button."
        ],
        extract:"Open the graph and extraction panel: B/I against f(x) with a line through the origin whose slope is mu0 n and the end-face to centre ratio from your rows, in substitution steps, then press the finish button.",
        watch:"Common mistakes: taking the solenoid field to be mu0 n I at every position when that is only about the centre value, tilting the probe off the axis, measuring before the current settles after a change, and crowding the positions inside the solenoid without the end faces and outside; each is refused or excluded with a named cause."
      }
    }
  }});
