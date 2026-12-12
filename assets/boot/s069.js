
"use strict";
/* ============================================================
   BATCH 24: Experiment 63, THE SONOMETER: STANDING WAVES IN
   A STRETCHED WIRE (السونوميتر: الموجات الواقفة في وتر
   مشدود), the third SCU addition above the original sixty.
   A sonometer bench: a steel wire stretched over a hollow
   sounding board between a fixed bridge and a movable
   bridge, passing over a pulley to a hanging mass whose
   stamped value the learner reads and can change, a set of
   six tuning forks, and a paper rider resting on the wire.
   The fork must be STRUCK (a button, or the fork itself in
   the scene): it sounds with a real decaying envelope (and a
   real tone through WebAudio where available), and
   resonance can only be hunted and recorded while it
   sounds. Sliding the movable bridge changes the vibrating
   length L, read on the bench ruler at 1 mm granularity;
   the wire amplitude at every bridge position follows the
   exact resonance response of the wire's natural frequency
   f0(L) = (1/2L) sqrt(T/mu) against the fork frequency, so
   the maximum is genuinely huntable, and recording is
   accepted only at a true local maximum of the response on
   the 1 mm grid, the recordable-null discipline of
   experiments 61 and 62. Stage 1: at one fixed load the
   learner finds the resonant length for at least four
   forks, plots f against 1/L, and extracts the slope
   (1/2) sqrt(T/mu), hence mu from the known tension. Stage
   2: at a second load the learner re-hunts one recorded
   fork and the new length is checked against the tension
   law prediction L2 = L1 sqrt(T2/T1). The session wire is
   drawn from three calibrated steel wires (diameters 0.22,
   0.24, 0.26 mm, mu from the steel density), hidden until
   extraction.
   CALIBRATION (enumerated over the full generatable space:
   3 wires x 4 loads x 6 forks x all 801 bridge positions,
   perfect readings at the 1 mm ruler granularity, every
   subset of four or more forks, and every stage-2 fork and
   load pair): worst stage-1 mu error 0.29 percent, worst
   stage-2 check error 0.27 percent, worst per-row error
   0.40 percent, all far inside the 3.5 percent rule.
   ============================================================ */

/* ---------- Theory, extras and test content for experiment 63 ---------- */
Object.assign(TOPICS_EN,{
"الموجات الواقفة في وتر مشدود":"Standing waves in a stretched string",
"سرعة الموجة في الوتر v = √(T/μ)":"Wave speed on a string v = √(T/μ)",
"النغمة الأساسية والتوافقيات":"The fundamental tone and the harmonics",
"السونوميتر وأجزاؤه":"The sonometer and its parts",
"الرنين وقفز الراكب الورقي":"Resonance and the jumping paper rider",
"اشتقاق f = (1/2L)√(T/μ)":"Derivation of f = (1/2L)√(T/μ)",
"الرسم: f مقابل 1/L والميل":"The graph: f against 1/L and the slope",
"قانون الشدّ: f يتناسب مع جذر T":"The tension law: f is proportional to √T"});

THEORY[63]={s:"السونوميتر منصة لدراسة اهتزاز وتر مشدود: سلك ممدود فوق صندوق خشبي أجوف (صندوق الرنين) بين جسر ثابت وجسر متحرك، يمر طرفه فوق بكرة إلى كتلة معلقة شدُّها هو وزن الكتلة. حين يُجبر الوتر على الاهتزاز بتردد قريب من أحد تردداته الطبيعية يقف عليه موجة واقفة: عقدتان عند الجسرين وبطن في المنتصف للنغمة الأساسية. والشوكة الرنانة المضروبة فوق الوتر هي المُجبر: ما دام ترددها بعيدًا عن التردد الطبيعي للوتر بطوله الحالي بقي الاهتزاز ضعيفًا، فإذا حرّكت الجسر حتى ساوى الطولُ المهتز الترددَ الطبيعي للشوكة حدث الرنين وقفزت السعة إلى أقصاها وقذفت الراكب الورقي عن الوتر. وبهذا الصيد اليدوي يتحول السونوميتر إلى أداة قياس دقيقة: من أطوال الرنين لشوك معلومة التردد يُستخرج قانون الوتر نفسه وكثافته الخطية.",
fx:"f = \\frac{1}{2L}\\sqrt{\\frac{T}{\\mu}} \\qquad v = \\sqrt{\\frac{T}{\\mu}} \\qquad T = Mg",
fp:"التردد الأساسي f يساوي سرعة الموجة في الوتر مقسومة على ضعف الطول المهتز، وسرعة الموجة هي الجذر التربيعي لنسبة الشدّ إلى الكثافة الخطية",
d:"f تردد النغمة الأساسية بالهرتز. L الطول المهتز بين الجسرين بالمتر، ويُقرأ هنا على مسطرة المنصة بدقة 1 مم. T شدّ الوتر بالنيوتن ويساوي وزن الكتلة المعلقة M × 9.81. μ الكثافة الخطية للوتر بالكيلوغرام لكل متر، وهي كتلة وحدة الطول منه، وللسلك المنتظم تساوي كثافة مادته في مساحة مقطعه. v سرعة الموجة المستعرضة في الوتر بالمتر لكل ثانية. افتراضات الطريقة: وتر منتظم الكثافة، وشدّ منتظم على طوله (بكرة عديمة الاحتكاك)، وجسران حادّان يحددان الطول تحديدًا نظيفًا، واهتزاز بالنغمة الأساسية وحدها. حدود الطريقة: دقتها محكومة بدقة قراءة الطول (1 مم هنا) وبحدة قمة الرنين، وبجساءة الوتر الحقيقي التي تزيح التوافقيات العليا قليلًا عن مضاعفات الأساسي، وباحتكاك البكرة إن وُجد فيجعل الشدّ الفعلي أقل قليلًا من وزن الكتلة.",
der:"اشتقاق القانون: سرعة الموجة المستعرضة في وتر مشدود تأتي من موازنة القوى على عنصر صغير منه: مركبة الشدّ العرضية عند طرفي العنصر المنحني تعيده نحو الاستقامة بقوة تتناسب مع الشدّ وانحناء العنصر، وكتلة العنصر هي μ في طوله، فيخرج من قانون نيوتن الثاني أن الاضطراب ينتقل بسرعة v = √(T/μ)، لا تعتمد على التردد ولا على السعة. والموجة الواقفة بين جسرين ثابتين تشترط عقدة عند كل جسر، فيناسب الطول المهتز أعدادًا صحيحة من أنصاف الطول الموجي: L = nλ/2. وللنغمة الأساسية n = 1 فيكون λ = 2L، وبما أن f = v/λ ينتج مباشرة f = v/(2L) = (1/2L)√(T/μ). ولاحظ بنية القانون: التردد يتناسب عكسيًا مع الطول وطرديًا مع جذر الشدّ وعكسيًا مع جذر الكثافة الخطية، وكل تناسب من هذه الثلاثة تجربة مستقلة في المعامل الكلاسيكية.",
exp:"في هذه التجربة تصطاد بيدك طول الرنين لست تركيبات على الأقل (256 إلى 512 Hz) عند كتلة ثابتة، فتقع أطوالك بين نحو 21 و79 cm بحسب الشوكة والكتلة والسلك. توقّع أن يكون حاصل ضرب f × L ثابتًا تقريبًا في صفوفك كلها لأنه نصف سرعة الموجة، وأن يمر خط رسمك f مقابل 1/L بالأصل، وأن تخرج كثافة وترك الخطية بين 0.29 و0.42 g/m بحسب سلك الجلسة."};

THEORY_EN[63]={s:"The sonometer is a bench for studying the vibration of a stretched wire: a wire stretched over a hollow wooden box (the sounding board) between a fixed bridge and a movable bridge, its end passing over a pulley to a hanging mass whose tension is the weight of the mass. When the wire is forced to vibrate near one of its natural frequencies, a standing wave sets up on it: a node at each bridge and an antinode in the middle for the fundamental tone. The struck tuning fork held over the wire is the driver: while its frequency stays away from the natural frequency of the wire at its current length, the vibration stays weak; slide the bridge until the vibrating length makes the wire's natural frequency equal to the fork's, and resonance occurs, the amplitude leaps to its maximum, and the paper rider is thrown off the wire. With this hand hunt the sonometer becomes a precise measuring instrument: from the resonant lengths of forks of known frequency, the law of the wire itself and its linear density are extracted.",
fx:"f = \\frac{1}{2L}\\sqrt{\\frac{T}{\\mu}} \\qquad v = \\sqrt{\\frac{T}{\\mu}} \\qquad T = Mg",
d:"f is the frequency of the fundamental tone in hertz. L is the vibrating length between the bridges in metres, read here on the bench ruler to 1 mm. T is the tension of the wire in newtons, equal to the weight of the hanging mass M × 9.81. μ is the linear density of the wire in kilograms per metre, the mass of unit length of it; for a uniform wire it equals the density of its material times its cross-sectional area. v is the speed of the transverse wave on the wire in metres per second. Assumptions of the method: a wire of uniform density, a tension uniform along it (a frictionless pulley), sharp bridges that define the length cleanly, and vibration in the fundamental mode alone. Limits of the method: its accuracy is governed by the accuracy of the length reading (1 mm here) and by the sharpness of the resonance peak, by the stiffness of a real wire, which shifts the higher harmonics slightly away from multiples of the fundamental, and by pulley friction if present, which makes the actual tension slightly less than the weight of the mass.",
der:"Derivation of the law: the speed of a transverse wave on a stretched string comes from balancing forces on a small element of it: the transverse component of the tension at the two ends of the curved element pulls it back toward straightness with a force proportional to the tension and to the element's curvature, and the mass of the element is μ times its length, so Newton's second law gives a disturbance that travels at v = √(T/μ), independent of frequency and amplitude. A standing wave between two fixed bridges requires a node at each bridge, so the vibrating length fits whole numbers of half wavelengths: L = nλ/2. For the fundamental, n = 1, so λ = 2L, and since f = v/λ it follows directly that f = v/(2L) = (1/2L)√(T/μ). Note the structure of the law: the frequency is inversely proportional to the length, proportional to the square root of the tension, and inversely proportional to the square root of the linear density, and each of these three proportionalities is a separate experiment in the classical laboratory.",
exp:"In this experiment you hunt by hand the resonant length of at least four forks (256 to 512 Hz) at one fixed mass, and your lengths fall between about 21 and 79 cm according to the fork, the mass and the wire. Expect the product f × L to be nearly constant across all your rows, because it is half the wave speed; expect your plot of f against 1/L to pass through the origin; and expect your extracted linear density to come out between 0.29 and 0.42 g/m according to the session wire."};

TH_PLUS[63]={x:"مثال محلول: سلك فولاذي قطره 0.24 mm فكثافته الخطية μ = 0.355 g/m، وكتلة معلقة 3 kg فالشدّ T = 3 × 9.81 = 29.43 N. سرعة الموجة v = √(T/μ) = √(29.43 / 0.000355) = 287.9 m/s. فإذا ضربت شوكة 288 Hz كان طول رنينها L = v/(2f) = 287.9 / 576 = 0.4998 m، أي نحو 50.0 cm على المسطرة. ولاحظ أن مضاعفة الكتلة لا تضاعف السرعة بل ترفعها بمعامل الجذر التربيعي لاثنين فقط.",
a:"السونوميتر أداة مقررات الموجات والصوت في كليات العلوم: به تُقاس الكثافة الخطية للأسلاك، ويُتحقق من قوانين الوتر المشدود الثلاثة (الطول والشدّ والكثافة)، ويُعايَر مولد ترددات مجهول بمقارنة أطوال رنينه بأطوال شوك معلومة. والفيزياء نفسها تحكم الآلات الوترية كلها: بها يُختار شدّ أوتار العود والجيتار وسماكتها وأطوالها عند التصميم.",
m:"الخلط الشائع: الظن أن سعة الاهتزاز الكبيرة تعني ترددًا أعلى. الحقيقة أن التردد يحدده طول الوتر وشدّه وكثافته فقط، والسعة عند الرنين تقيس قرب التطابق بين تردد الشوكة والتردد الطبيعي لا قيمة التردد نفسه. وخطأ ثان: الظن أن مضاعفة الكتلة المعلقة تضاعف التردد، بينما التردد يتناسب مع الجذر التربيعي للشدّ فمضاعفة الكتلة ترفعه بمعامل 1.41 فقط. وخطأ ثالث: قراءة الطول من طرف المنصة بدل المسافة بين الجسرين، فالطول المهتز هو ما بين الجسر الثابت والجسر المتحرك وحده."};

TH_PLUS_EN[63]={x:"Worked example: a steel wire of diameter 0.24 mm has linear density μ = 0.355 g/m, and a hanging mass of 3 kg gives a tension T = 3 × 9.81 = 29.43 N. The wave speed is v = √(T/μ) = √(29.43 / 0.000355) = 287.9 m/s. If a 288 Hz fork is struck, its resonant length is L = v/(2f) = 287.9 / 576 = 0.4998 m, that is, about 50.0 cm on the ruler. Note that doubling the mass does not double the speed; it raises it by a factor of the square root of two only.",
a:"The sonometer is the instrument of the waves and sound courses at faculties of science: with it the linear density of wires is measured, the three laws of the stretched string (length, tension and density) are verified, and an unknown frequency source is calibrated by comparing its resonant lengths with those of known forks. The same physics governs every stringed instrument: it is how the tension, thickness and lengths of the strings of the oud and the guitar are chosen at design time.",
m:"The common confusion: thinking that a large vibration amplitude means a higher frequency. In fact the frequency is set by the length, tension and density of the wire alone, and the amplitude at resonance measures how close the match is between the fork frequency and the natural frequency, not the value of the frequency itself. A second mistake: thinking that doubling the hanging mass doubles the frequency, while the frequency is proportional to the square root of the tension, so doubling the mass raises it by a factor of 1.41 only. A third mistake: reading the length from the end of the bench instead of the distance between the two bridges, for the vibrating length is what lies between the fixed bridge and the movable bridge alone."};

FIG[63]={x:"1/L (m⁻¹)",y:"f (Hz)",fn:t=>t,cap:"خط الرنين: تردد النغمة الأساسية يتناسب طرديًا مع مقلوب الطول المهتز، والخط يمر بالأصل وميله نصف سرعة الموجة في الوتر (1/2)√(T/μ).",capEn:"The resonance line: the fundamental frequency is directly proportional to the reciprocal of the vibrating length; the line passes through the origin and its slope is half the wave speed on the wire, (1/2) sqrt(T/mu)."};

QUIZ[63]=[["إمتى يقف على الوتر موجة واقفة بنغمته الأساسية (بطن واحد في المنتصف)؟",["حين يساوي الطول المهتز نصف الطول الموجي","حين يساوي الطول المهتز الطول الموجي كاملًا","حين يساوي الطول المهتز ربع الطول الموجي"],0,"الجسران عقدتان ثابتتان، وأقصر موجة واقفة بين عقدتين طولها ضعف المسافة بينهما: L = λ/2، ومنها f = v/(2L)."],
["ضاعفت الكتلة المعلقة في سونوميتر مع تثبيت الوتر وطوله. تردد النغمة الأساسية بيتغير إزاي؟",["بيتضاعف","بيزيد بمعامل الجذر التربيعي لاثنين (نحو 1.41)","بيقل للنصف"],1,"من f = (1/2L)√(T/μ): التردد يتناسب مع جذر الشدّ، ومضاعفة الشدّ ترفع التردد بمعامل √2 فقط."],
["وتر سرعة الموجة فيه 320 m/s وطوله المهتز 0.40 m. تردد نغمته الأساسية؟",["200 Hz","400 Hz","800 Hz"],1,"f = v/(2L) = 320 / (2 × 0.40) = 320 / 0.8 = 400 Hz."],
["ليه بيقفز الراكب الورقي عن الوتر عند الرنين بالذات؟",["لأن الوتر يسخن عند الرنين","لأن سعة اهتزاز الوتر عند بطنه تبلغ أقصاها عند الرنين فيقذف الاهتزاز الراكب الخفيف","لأن الشوكة تدفع هواء أقوى عند الرنين"],1,"عند تطابق تردد الشوكة مع التردد الطبيعي للوتر بطوله الحالي تتراكم الطاقة في الاهتزاز حتى أقصى سعة، وبطن الموجة الواقفة في المنتصف يقذف الراكب الورقي الموضوع عليه."]];

QUIZ_EN[63]=[["When does a standing wave in its fundamental tone (one antinode in the middle) stand on the wire?",["When the vibrating length equals half the wavelength","When the vibrating length equals the full wavelength","When the vibrating length equals a quarter of the wavelength"],0,"The two bridges are fixed nodes, and the shortest standing wave between two nodes has a wavelength twice the distance between them: L = λ/2, hence f = v/(2L)."],
["You double the hanging mass on a sonometer, keeping the wire and its length fixed. How does the fundamental frequency change?",["It doubles","It rises by a factor of the square root of two (about 1.41)","It falls to a half"],1,"From f = (1/2L)√(T/μ): the frequency is proportional to the square root of the tension, and doubling the tension raises the frequency by a factor of √2 only."],
["A wire has wave speed 320 m/s and a vibrating length of 0.40 m. Its fundamental frequency?",["200 Hz","400 Hz","800 Hz"],1,"f = v/(2L) = 320 / (2 × 0.40) = 320 / 0.8 = 400 Hz."],
["Why does the paper rider jump off the wire at resonance in particular?",["Because the wire heats up at resonance","Because the amplitude of the wire at its antinode reaches its maximum at resonance, so the vibration throws the light rider off","Because the fork pushes stronger air at resonance"],1,"When the fork frequency matches the natural frequency of the wire at its current length, energy accumulates in the vibration up to its maximum amplitude, and the antinode of the standing wave in the middle throws off the paper rider resting on it."]];

NUMGEN[63]=[
()=>{const c=[[288,3,1],[256,4,2],[384,2,0],[440,5,1],[320,3,2]][ri(0,4)];const mu=LAB_SONO.WIRES[c[2]].mu,Tn=c[1]*9.81,L=Math.sqrt(Tn/mu)/(2*c[0])*100;return _q(T(`شوكة ${_n(c[0],0)} Hz ترنّ مع سلك سونوميتر كثافته الخطية ${_n(mu*1000,3)} g/m تحت كتلة معلقة ${_n(c[1],0)} kg. طول الرنين؟`,`A ${_n(c[0],0)} Hz fork resonates with a sonometer wire of linear density ${_n(mu*1000,3)} g/m under a hanging mass of ${_n(c[1],0)} kg. The resonant length?`),_n(L,1)+" cm",[_n(L*1.41,1)+" cm",_n(L/2,1)+" cm",_n(L+10,1)+" cm"],T("L = √(T/μ) / (2f) و T = الكتلة × 9.81.","L = sqrt(T/mu) / (2f) with T = mass x 9.81."));},
()=>{const c=[[288,50.0,3],[320,45.3,3],[256,56.6,3],[384,37.8,3],[440,33.0,3]][ri(0,4)];const Tn=c[2]*9.81,mu=Tn/Math.pow(2*(c[1]/100)*c[0],2);return _q(T(`في سونوميتر، شوكة ${_n(c[0],0)} Hz رنّت عند طول ${_n(c[1],1)} cm وكتلة معلقة ${_n(c[2],0)} kg. الكثافة الخطية للوتر؟`,`On a sonometer, a ${_n(c[0],0)} Hz fork resonated at a length of ${_n(c[1],1)} cm with a hanging mass of ${_n(c[2],0)} kg. The linear density of the wire?`),_n(mu*1000,3)+" g/m",[_n(mu*2000,3)+" g/m",_n(mu*500,3)+" g/m",_n(mu*1000+0.1,3)+" g/m"],T("من f = (1/2L)√(T/μ) يخرج μ = T / (2Lf)².","From f = (1/2L)sqrt(T/mu), mu = T / (2Lf)^2."));},
()=>{const c=[[40.0,2,4],[60.0,3,5],[35.0,5,2],[50.0,4,3],[45.0,2,3]][ri(0,4)];const L2=c[0]*Math.sqrt(c[2]/c[1]);return _q(T(`شوكة رنّت عند طول ${_n(c[0],1)} cm تحت كتلة ${_n(c[1],0)} kg. عند كتلة ${_n(c[2],0)} kg لنفس الشوكة والوتر، طول الرنين الجديد؟`,`A fork resonated at a length of ${_n(c[0],1)} cm under a mass of ${_n(c[1],0)} kg. At a mass of ${_n(c[2],0)} kg for the same fork and wire, the new resonant length?`),_n(L2,1)+" cm",[_n(c[0]*c[2]/c[1],1)+" cm",_n(c[0],1)+" cm",_n(L2*1.3,1)+" cm"],T("لثبات التردد: L يتناسب مع جذر الشدّ، فالطول الجديد = القديم × √(الكتلة الجديدة/القديمة).","At fixed frequency L is proportional to the square root of the tension, so the new length = the old x sqrt(new mass/old mass)."));}];
