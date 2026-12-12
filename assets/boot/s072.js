
"use strict";
/* ============================================================
   BATCH 25: Experiment 64, KUNDT'S TUBE: THE SPEED OF SOUND
   IN AIR AND IN A METAL ROD (أنبوبة كوندت: سرعة الصوت في
   الهواء وقضيب معدني), the fourth SCU addition above the
   original sixty. A Kundt's tube bench: a horizontal glass
   tube with a loudspeaker at one end driven by a signal
   generator whose frequency the learner sets on its dial
   and reads by hand, a movable reflector piston at the
   other end sliding on the bench ruler at 1 mm granularity,
   and lycopodium dust sprinkled by a tap action. When the
   air column resonates, the dust gathers in sharp heaps at
   the displacement nodes, spaced exactly lambda/2 apart;
   the learner places two ruler cursors on two heaps several
   intervals apart, reads their span in millimetres, and the
   bench divides by the counted intervals. Stage 1: at at
   least three generator frequencies the learner extracts
   the speed of sound in air from the through-origin slope
   of lambda against 1/f, compared with the accepted value
   at the bench temperature, read by hand from the bench
   thermometer (v = 331.3 + 0.606 T). Stage 2: a metal rod
   clamped at its centre is stroked longitudinally and rings
   at its own resonance, driving the air column; the same
   heap measurement gives lambda in air at the rod frequency,
   and from the rod length (its half wavelength) the speed
   of sound in the metal is extracted. Every heap position,
   spacing and resonance in the scene is computed live from
   v = f lambda at the session's true air speed, never
   canned. Recording is refused unless the generator is on
   (stage 1), the dust is sprinkled, the rod is sounding
   (stage 2), the piston sits at a true local maximum of the
   resonance response on the 1 mm grid, both cursors sit on
   heaps, and the span is at least 250 mm.
   CALIBRATION (enumerated over the full generatable space:
   7 bench temperatures x all 301 generator frequencies x
   all 701 piston positions x every heap pair a perfect
   learner could span, and 7 temperatures x 4 rod metals for
   stage 2, perfect readings at the 1 mm ruler granularity):
   worst stage-1 row lambda error 0.36 percent; the stage-1
   slope is a weighted mean of the row ratios with positive
   weights, so its error is bounded by the worst row error
   (worst over 3000 sampled perfect triples: 0.24 percent);
   worst stage-2 metal speed error 0.73 percent (copper at
   18 C), all far inside the 3.5 percent rule. Every
   temperature and frequency and every rod metal admits at
   least one recordable configuration.
   ============================================================ */

/* ---------- Theory, extras and test content for experiment 64 ---------- */
Object.assign(TOPICS_EN,{
"أنبوبة كوندت والموجات الواقفة في الهواء":"Kundt's tube and standing waves in air",
"العقد والبطون وأكوام الغبار":"Nodes, antinodes and the dust heaps",
"سرعة الصوت واعتمادها على الحرارة":"The speed of sound and its dependence on temperature",
"الرنين في عمود هوائي مغلق الطرفين":"Resonance in an air column closed at both ends",
"قياس الطول الموجي من تباعد الأكوام":"Measuring the wavelength from the heap spacing",
"الرسم: λ مقابل 1/f والميل يساوي v":"The graph: lambda against 1/f and the slope equals v",
"رنين القضيب المعدني الطولي":"Longitudinal resonance of the metal rod",
"سرعة الصوت في المعادن من طريقة كوندت":"The speed of sound in metals by Kundt's method"});

THEORY[64]={s:"أنبوبة كوندت أنبوبة زجاجية أفقية فيها غبار خفيف (مسحوق الليكوبوديوم)، يقود أحد طرفيها مكبر صوت يغذيه مولّد إشارات، ويغلق طرفها الآخر مكبس عاكس متحرك. حين يقود المكبر عمود الهواء بتردد معين تنعكس الموجة عن المكبس وتتراكب الموجتان المتعاكستان فتقف موجة واقفة داخل الأنبوبة: عقد إزاحة لا يتحرك عندها الهواء، وبطون تهتز بأقصى سعة بينها. والغبار شاهد العقد: تهزّه البطون ويستقر حيث يسكن الهواء، فيتجمع في أكوام حادة عند العقد متباعدة بنصف الطول الموجي بالضبط. وبهذا تتحول الأنبوبة إلى مسطرة للأطوال الموجية: من تباعد الأكوام يخرج الطول الموجي، ومن تردد المولّد تخرج سرعة الصوت. وفي صورتها الثانية يقود قضيب معدني مثبت من منتصفه ومهتز طوليًا عمودَ الهواء بتردده هو، فتقيس الأكوام طول موجة الهواء عند هذا التردد، ومن طول القضيب الذي هو نصف طول موجته الطولية تخرج سرعة الصوت في المعدن.",
fx:"v = f\\lambda \\qquad \\lambda = \\frac{2S}{N} \\qquad v(T) = 331.3 + 0.606\\,T \\qquad v_m = 2 L_r f_r",
fp:"سرعة الصوت تساوي التردد مضروبًا في الطول الموجي، وتباعد أكوام الغبار المتجاورة يساوي نصف الطول الموجي، وسرعة الصوت في القضيب تساوي ضعف طوله مضروبًا في تردد رنينه الطولي",
d:"f تردد مولّد الإشارات بالهرتز ويُقرأ من قرص المولّد. λ الطول الموجي في الهواء بالمتر. S مدى القياس على المسطرة بالملليمتر، وهو المسافة بين كومتين مقاستين، وN عدد فترات نصف الطول الموجي بينهما، فتكون λ/2 = S/N. T حرارة الهواء بالدرجات المئوية وتُقرأ على ترمومتر المنصة، وسرعة الصوت في الهواء الجاف تتبع تقريبًا v = 331.3 + 0.606 T بالمتر لكل ثانية. Lr طول القضيب المعدني بالمتر، وfr تردد رنينه الطولي الأساسي، وvm سرعة الصوت الطولية في المعدن. افتراضات الطريقة: هواء ساكن منتظم الحرارة داخل الأنبوبة، ومكبس عاكس صلب يجعل طرف الأنبوبة عقدة إزاحة، وغبار خفيف لا يثقل الهواء ولا يغيّر سرعته. حدود الطريقة: دقتها محكومة بدقة قراءة المسطرة (1 مم هنا) وبحدة رنين عمود الهواء، وبأن تباعد الأكوام يُقاس أوضح ما يكون حين يكون طول الأنبوبة عند رنين فعلي، وبخطأ عدّ الفترات إن قِيس مدى قصير بدل مدى واسع.",
der:"اشتقاق العلاقات: موجة جيبية تسير في الأنبوبة وتنعكس عن المكبس الصلب فتعود معكوسة الطور في الإزاحة عند الطرف المغلق، وتراكب الموجتين المتساويتين في التردد والسعة والمتعاكستين في الاتجاه يعطي موجة واقفة إزاحتها تتناسب مع sin(kx)cos(ωt): عقد ثابتة حيث sin(kx) = 0، أي عند x = mλ/2، فتتباعد العقد المتجاورة بمقدار λ/2 بالضبط، وهذا هو تباعد أكوام الغبار. ويبلغ اهتزاز العمود أقصاه حين يناسب طول الأنبوبة عددًا صحيحًا من أنصاف الطول الموجي L = nλ/2، وهو شرط الرنين الذي تصطاده بالمكبس. وسرعة الصوت في الغاز v = √(γRT/M) تتناسب مع جذر الحرارة المطلقة، وتقريبها الخطي حول حرارة الغرفة هو v ≈ 331.3 + 0.606 T. أما القضيب المثبت من منتصفه فعقدته في المنتصف وبطناه عند طرفيه، فطوله نصف طول موجته الطولية: Lr = λm/2، ومن تردده المقاس من موجة الهواء، لأن القضيب يقود الهواء بتردده نفسه، تكون vm = fr λm = 2 Lr fr.",
exp:"في هذه التجربة تقيس تباعد الأكوام عند ثلاثة ترددات مختلفة على الأقل بين 500 و2000 Hz، فتقع أنصاف أطوالك الموجية بين نحو 8.6 و35 cm بحسب التردد. توقّع أن يكون حاصل f × λ ثابتًا تقريبًا في صفوفك لأنه سرعة الصوت نفسها، وأن يمر خط رسمك λ مقابل 1/f بالأصل، وأن تخرج سرعتك المستخرجة بين نحو 342 و350 m/s بحسب حرارة منضتك. وفي المرحلة الثانية تتوقع سرعة معدن بين 3500 و5100 m/s بحسب قضيب الجلسة."};

THEORY_EN[64]={s:"Kundt's tube is a horizontal glass tube holding a fine dust (lycopodium powder), driven at one end by a loudspeaker fed from a signal generator and closed at the other end by a movable reflector piston. When the speaker drives the air column at a given frequency, the wave reflects from the piston and the two counter-propagating waves superpose into a standing wave inside the tube: displacement nodes where the air does not move, and antinodes vibrating with maximum amplitude between them. The dust is the witness of the nodes: the antinodes shake it away and it settles where the air is still, gathering into sharp heaps at the nodes, spaced exactly half a wavelength apart. The tube thus becomes a ruler for wavelengths: from the heap spacing comes the wavelength, and from the generator frequency the speed of sound. In its second form, a metal rod clamped at its centre and vibrating longitudinally drives the air column at its own frequency, so the heaps measure the wavelength in air at that frequency, and from the length of the rod, which is half its longitudinal wavelength, the speed of sound in the metal comes out.",
fx:"v = f\\lambda \\qquad \\lambda = \\frac{2S}{N} \\qquad v(T) = 331.3 + 0.606\\,T \\qquad v_m = 2 L_r f_r",
d:"f is the frequency of the signal generator in hertz, read from the generator dial. λ is the wavelength in air in metres. S is the measured span on the ruler in millimetres, the distance between two measured heaps, and N is the number of half-wavelength intervals between them, so λ/2 = S/N. T is the temperature of the air in degrees Celsius, read on the bench thermometer, and the speed of sound in dry air follows approximately v = 331.3 + 0.606 T in metres per second. Lr is the length of the metal rod in metres, fr is its fundamental longitudinal resonance frequency, and vm is the longitudinal speed of sound in the metal. Assumptions of the method: still air of uniform temperature inside the tube, a rigid reflector piston making the end of the tube a displacement node, and a dust light enough not to load the air or change its speed. Limits of the method: its accuracy is governed by the ruler reading accuracy (1 mm here) and by the sharpness of the air column resonance, by the heap spacing being clearest when the tube length is at a true resonance, and by the interval-counting error if a short span is measured instead of a wide one.",
der:"Derivation of the relations: a sinusoidal wave travels down the tube and reflects from the rigid piston back with its displacement reversed in phase at the closed end; the superposition of the two waves of equal frequency and amplitude travelling in opposite directions gives a standing wave whose displacement is proportional to sin(kx)cos(ωt): fixed nodes where sin(kx) = 0, that is at x = mλ/2, so neighbouring nodes are spaced exactly λ/2 apart, and that is the spacing of the dust heaps. The vibration of the column is greatest when the length of the tube fits a whole number of half wavelengths, L = nλ/2, which is the resonance condition you hunt with the piston. The speed of sound in a gas, v = sqrt(γRT/M), is proportional to the square root of the absolute temperature, and its linear approximation around room temperature is v ≈ 331.3 + 0.606 T. As for the rod clamped at its centre, its node is at the centre and its antinodes at its two ends, so its length is half its longitudinal wavelength: Lr = λm/2, and from its frequency measured from the air wave, since the rod drives the air at its own frequency, vm = fr λm = 2 Lr fr.",
exp:"In this experiment you measure the heap spacing at at least three different frequencies between 500 and 2000 Hz, so your half wavelengths fall between about 8.6 and 35 cm according to the frequency. Expect the product f × λ to be nearly constant across your rows, because it is the speed of sound itself; expect your plot of λ against 1/f to pass through the origin; and expect your extracted speed to come out between about 342 and 350 m/s according to your bench temperature. In stage 2, expect a metal speed between 3500 and 5100 m/s according to the rod of the session."};

TH_PLUS[64]={x:"مثال محلول: عند حرارة منصة 24 °C تكون سرعة الصوت v = 331.3 + 0.606 × 24 = 345.8 m/s. ضبطت المولّد على 1000 Hz فكان نصف الطول الموجي λ/2 = 345.8 / 2000 = 0.1729 m. قست مدى خمس فترات بين كومتين فوجدته 865 mm على المسطرة، فخرج λ/2 = 865/5 = 173 mm، وλ = 0.346 m، وسرعتك من هذا الصف v = 1000 × 0.346 = 346 m/s. ولاحظ أن قياس مدى خمس فترات وقسمته قلّل أثر خطأ الملليمتر الواحد في القراءة إلى خمسه تقريبًا مقارنة بقياس فترة واحدة.",
a:"طريقة كوندت (1866) من أقدم طرق قياس سرعة الصوت في الغازات والجوامد وأوضحها تعليميًا: بها قِيست سرعات الصوت في غازات مختلفة بملء الأنبوبة بها بدل الهواء، وفي قضبان المعادن والأخشاب من رنينها الطولي، وهي أصل فكرة قياس سرعة الصوت في المواد من أطوال موجات واقفة تُقاس بمسطرة. ستقابلها في مقرر الموجات والصوت بكلية العلوم.",
m:"الخلط الشائع: الظن أن الأكوام تتجمع عند البطون لأن الاهتزاز عندها أقوى. الحقيقة عكس ذلك: الغبار يُقذف من مناطق الاهتزاز العنيف ويستقر حيث يسكن الهواء، أي عند عقد الإزاحة، ولهذا تباعد الأكوام نصف طول موجي لا طول كامل. وخطأ ثان: قياس المسافة بين كومتين متجاورتين فقط وقبول خطأ الملليمتر كاملًا في فترة واحدة، بينما قياس مدى عدة فترات وقسمته على عددها يوزّع خطأ القراءة على الفترات كلها. وخطأ ثالث: نسيان أن سرعة الصوت تتغير مع الحرارة، فمقارنة سرعتك بقيمة كتابية عند حرارة أخرى تصنع خطأ وهميًا."};

TH_PLUS_EN[64]={x:"Worked example: at a bench temperature of 24 °C the speed of sound is v = 331.3 + 0.606 × 24 = 345.8 m/s. You set the generator to 1000 Hz, so the half wavelength is λ/2 = 345.8 / 2000 = 0.1729 m. You measure the span of five intervals between two heaps and find 865 mm on the ruler, so λ/2 = 865/5 = 173 mm, λ = 0.346 m, and your speed from this row is v = 1000 × 0.346 = 346 m/s. Note that measuring a span of five intervals and dividing reduced the effect of the one millimetre reading error to about a fifth of what measuring a single interval would give.",
a:"Kundt's method (1866) is one of the oldest and clearest teaching methods for measuring the speed of sound in gases and solids: with it the speeds of sound in different gases were measured by filling the tube with them instead of air, and in metal and wooden rods from their longitudinal resonance, and it is the origin of the idea of measuring the speed of sound in materials from standing wavelengths measured with a ruler. You will meet it in the waves and sound course at the Faculty of Science.",
m:"The common confusion: thinking that the heaps gather at the antinodes because the vibration there is strongest. The truth is the opposite: the dust is thrown out of the regions of violent vibration and settles where the air is still, at the displacement nodes, which is why the heap spacing is half a wavelength, not a whole one. A second mistake: measuring the distance between two neighbouring heaps only and accepting the full millimetre error in a single interval, while measuring the span of several intervals and dividing by their count spreads the reading error over all of them. A third mistake: forgetting that the speed of sound changes with temperature, so comparing your speed with a book value at a different temperature manufactures a fictitious error."};

FIG[64]={x:"1/f (s)",y:"λ (m)",fn:t=>t,cap:"خط كوندت: الطول الموجي يتناسب طرديًا مع مقلوب التردد، والخط يمر بالأصل وميله سرعة الصوت في الهواء v نفسها.",capEn:"The Kundt line: the wavelength is directly proportional to the reciprocal of the frequency; the line passes through the origin and its slope is the speed of sound in air, v itself."};

QUIZ[64]=[["ليه بتتجمع أكوام الغبار في أنبوبة كوندت عند العقد بالذات؟",["لأن الهواء عند العقد أسخن من غيره","لأن الغبار يُقذف من مناطق الاهتزاز العنيف ويستقر حيث تسكن الإزاحة عند العقد","لأن العقد تجذب الغبار مغناطيسيًا"],1,"عند بطن الإزاحة يهتز الهواء بعنف فيقذف الغبار، وعند العقدة تسكن الإزاحة فيستقر الغبار ويتراكم: الأكوام خريطة للعقد، وتباعدها نصف الطول الموجي."],
["تباعد أكوام كوندت المتجاورة 12.5 cm عند تردد 1380 Hz. سرعة الصوت كام؟",["172.5 m/s","345 m/s","690 m/s"],1,"التباعد نصف الطول الموجي: λ = 25 cm = 0.25 m، وv = fλ = 1380 × 0.25 = 345 m/s."],
["ارتفعت حرارة الهواء في الأنبوبة من 20 إلى 30 °C. سرعة الصوت بتتغير إزاي تقريبًا؟",["بتزيد بنحو 6 m/s","بتقل بنحو 6 m/s","بتفضل ثابتة مهما تغيرت الحرارة"],0,"من v ≈ 331.3 + 0.606 T: كل درجة مئوية تضيف نحو 0.6 m/s، فعشر درجات تضيف نحو 6 m/s."],
["قضيب معدني طوله 1.00 m مثبت من منتصفه يقود أنبوبة كوندت فكان تباعد الأكوام 6.9 cm وسرعة الصوت في الهواء 345 m/s. سرعة الصوت في المعدن كام؟",["2500 m/s","5000 m/s","10000 m/s"],1,"تردد القضيب من موجة الهواء: الطول الموجي في الهواء λ = 2 × 6.9 = 13.8 cm، فالتردد f = 345 / 0.138 = 2500 Hz، وطول القضيب نصف طول موجته الطولية: vm = 2 × 1.00 × 2500 = 5000 m/s."]];

QUIZ_EN[64]=[["Why do the dust heaps in a Kundt's tube gather at the nodes in particular?",["Because the air at the nodes is hotter than elsewhere","Because the dust is thrown out of the regions of violent vibration and settles where the displacement is still, at the nodes","Because the nodes attract the dust magnetically"],1,"At a displacement antinode the air vibrates violently and throws the dust away; at a node the displacement is still, so the dust settles and accumulates: the heaps are a map of the nodes, and their spacing is half a wavelength."],
["Neighbouring Kundt heaps are spaced 12.5 cm at a frequency of 1380 Hz. The speed of sound?",["172.5 m/s","345 m/s","690 m/s"],1,"The spacing is half a wavelength: λ = 25 cm = 0.25 m, and v = fλ = 1380 × 0.25 = 345 m/s."],
["The temperature of the air in the tube rises from 20 to 30 °C. How does the speed of sound change, approximately?",["It rises by about 6 m/s","It falls by about 6 m/s","It stays constant whatever the temperature"],0,"From v ≈ 331.3 + 0.606 T: each degree Celsius adds about 0.6 m/s, so ten degrees add about 6 m/s."],
["A metal rod of length 1.00 m clamped at its centre drives a Kundt's tube, and the heap spacing is 6.9 cm with the speed of sound in air 345 m/s. The speed of sound in the metal?",["2500 m/s","5000 m/s","10000 m/s"],1,"The rod frequency from the air wave: the wavelength in air is λ = 2 × 6.9 = 13.8 cm, so f = 345 / 0.138 = 2500 Hz, and the rod length is half its longitudinal wavelength: vm = 2 × 1.00 × 2500 = 5000 m/s."]];

NUMGEN[64]=[
()=>{const c=[[1000,17.2],[800,21.5],[500,34.4],[1250,13.8],[2000,8.6]][ri(0,4)];const v=2*c[0]*c[1]/100;return _q(T(`في أنبوبة كوندت عند تردد ${_n(c[0],0)} Hz كان تباعد الأكوام المتجاورة ${_n(c[1],1)} cm. سرعة الصوت في الهواء؟`,`In a Kundt's tube at a frequency of ${_n(c[0],0)} Hz the neighbouring heaps were spaced ${_n(c[1],1)} cm apart. The speed of sound in air?`),_n(v,0)+" m/s",[_n(v/2,0)+" m/s",_n(v*2,0)+" m/s",_n(v-100,0)+" m/s"],T("التباعد يساوي λ/2، فالطول الموجي ضعف التباعد، وv = fλ.","The spacing equals λ/2, so the wavelength is twice the spacing, and v = fλ."));},
()=>{const c=[[865,5,1000],[688,4,1000],[1032,6,1000],[690,5,1250],[552,4,1250]][ri(0,4)];const lam=2*(c[0]/c[1])/1000,v=c[2]*lam;return _q(T(`قست مدى ${_n(c[0],0)} mm يغطي ${_n(c[1],0)} فترات بين أكوام كوندت عند تردد ${_n(c[2],0)} Hz. سرعة الصوت؟`,`You measure a span of ${_n(c[0],0)} mm covering ${_n(c[1],0)} intervals between Kundt heaps at a frequency of ${_n(c[2],0)} Hz. The speed of sound?`),_n(v,0)+" m/s",[_n(v/2,0)+" m/s",_n(c[2]*(c[0]/c[1])/1000,0)+" m/s",_n(v+60,0)+" m/s"],T("λ/2 = المدى ÷ عدد الفترات، وλ ضعفها، وv = fλ.","λ/2 = span divided by the number of intervals, λ is twice that, and v = fλ."));},
()=>{const c=[[0,24],[1,20],[2,28],[3,22],[0,18]][ri(0,4)];const m=LAB_KUNDT.METALS[c[0]],va=kuVair(c[1]),fr=m.v*1000/(2*m.Lrod),lamA=va/fr*100;return _q(T(`قضيب ${m.ar} طوله ${_n(m.Lrod/1000,2)} m يقود أنبوبة كوندت عند حرارة ${_n(c[1],0)} °C فكان الطول الموجي في الهواء ${_n(lamA,1)} cm. سرعة الصوت في ${m.ar}؟`,`A ${m.en} rod of length ${_n(m.Lrod/1000,2)} m drives a Kundt's tube at ${_n(c[1],0)} °C, and the wavelength in air is ${_n(lamA,1)} cm. The speed of sound in ${m.en}?`),_n(m.v,0)+" m/s",[_n(m.v/2,0)+" m/s",_n(m.v*1.5,0)+" m/s",_n(va,0)+" m/s"],T("تردد القضيب f = سرعة الهواء ÷ طول موجة الهواء، وسرعة المعدن = 2 × طول القضيب × التردد.","The rod frequency f = the air speed divided by the air wavelength, and the metal speed = 2 x rod length x frequency."));}];

