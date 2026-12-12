
"use strict";
/* ================= PER-EXPERIMENT MISSION + HOW-TO =================
   Every lab opens with ONE task line written for this experiment alone (what to
   estimate, and on which object in the scene) and ONE how-to line describing the
   actual interaction in this scene — never a generic copied instruction. */
const MISSION={
1:["اقرأ سبع أدوات قياس حقيقية وسجّل قراءاتك بنفسك: مسطرة وفرجار وميكرومتر وميزان قرصي وترمومتر وأسطوانة مدرجة وساعة إيقاف.","Read seven real measuring instruments and record your readings yourself: a ruler, a vernier caliper, a micrometer, a dial balance, a thermometer, a graduated cylinder and a stopwatch."],
2:["قدّر موضعين على القضيب المعدني نفسه: جبهة الحرارة هتوصل لفين بعد التسخين، وحرارة نقطة المنتصف هتبقى كام في المية من حرارة النار.","Estimate two things on the metal rod itself: how far the heat front will travel, and the midpoint's temperature as a percentage of the flame's heat."],
3:["احكم أي مادة هتطلع أسخن بعد ما تاخد نفس كمية الحرارة بالظبط: الحديد ولا المية.","Judge which material ends up hotter after receiving exactly the same amount of heat: the iron or the water."],
4:["قارن قضيبين بيتسخنوا من نفس النار: قدّر جبهة حرارة النحاس هتوصل لفين وحرارة منتصفه، وقارنها بالحديد اللي تحتها.","Compare two rods heated by the same flame: estimate how far copper's heat front reaches and its midpoint temperature, against the iron below it."],
5:["قدّر القضيب المعدني هيطول كام مليمتر وهو بيتسخن على النار — علامتك على طرف القضيب نفسه.","Estimate by how many millimetres the heated metal rod will expand — your mark goes on the rod's own end."],
6:["قدّر نسبة غمر المكعب في المية: اسحب خط سطح الماء على جسم المكعب نفسه لحد العمق اللي تتوقعه.","Estimate the cube's submerged fraction: drag the waterline on the cube's own body to the depth you expect."],
7:["قدّر أكبر عدد قطرات مية يقدر يقعد على العملة المعدنية قبل ما يفيض من على سطحها.","Estimate the largest number of water drops that can sit on the coin before it overflows."],
8:["قدّر الكرة الصغيرة هتوصل لفين في عمق السائل اللزج بعد الزمن المحدد.","Estimate how far down the viscous liquid the small sphere will have sunk after the given time."],
9:["قدّر نفاث المية اللي خارج من ثقب الخزان هيوصل لأي مسافة على الأرض.","Estimate how far the water jet from the tank's hole will land on the ground."],
10:["احكم على ضغط الغاز المحبوس بعد ما نضغطه لنص حجمه بالظبط وحرارته ثابتة.","Judge the trapped gas's new pressure after it is compressed to exactly half its volume at constant temperature."],
11:["قدّر التيار اللي هيمشي في الدايرة قبل ما الأميتر المتغطي يكشف قراءته.","Estimate the current that will flow in the circuit before the covered ammeter reveals its reading."],
12:["قدّر التيار الكلي مع مصباحين على التوازي — المقاومة المكافئة هنا نص مقاومة الفرع الواحد.","Estimate the total current with two lamps in parallel — the equivalent resistance here is half of one branch's."],
13:["احكم على انحراف إبرة البوصلة اللي جنب سلك بيعدي فيه تيار: اتجاهه ومقداره.","Judge the deflection of the compass needle beside a current-carrying wire: its direction and size."],
14:["احكم على قوة المغناطيس الكهربائي بعد زيادة لفاته: هيشيل مشابك أكتر ولا أقل ولا زي ما هو.","Judge the electromagnet's strength after its turns are increased: will it lift more clips, fewer, or the same."],
15:["احكم إمتى الجلفانومتر هيتحرك أصلًا واتجاه انحرافه وانت بتحرك المغناطيس جوه الملف وبراه.","Judge when the galvanometer will move at all, and its deflection direction, as you move the magnet in and out of the coil."],
16:["قدّر جهد المكثف هيوصل لكام في المية من جهد البطارية بعد زمن الشحن المحدد.","Estimate what percentage of the battery voltage the capacitor will reach after the given charging time."],
17:["احكم على التيار في الفرع التاني من دايرة متقسمة لفرعين من قانوني كيرشوف.","Judge the current in the second branch of a split circuit, from Kirchhoff's laws."],
18:["قدّر موضع نقطة انعدام المجال الكهربائي على الخط الواصل بين الشحنتين — علامتك بين الشحنتين نفسهما.","Estimate the zero-field point's position on the line joining the two charges — your mark goes between the charges themselves."],
19:["قارن استهلاك جهازين واحكم أنهي هيكلّف أكتر في فاتورة الكهربا.","Compare two appliances' consumption and judge which one costs more on the electricity bill."],
20:["احكم على اتجاه دوران ملف المحرك لما نعكس التيار أو المجال.","Judge the motor coil's rotation direction when the current or the field is reversed."],
21:["قدّر الزمن الدوري للبندول من طول خيطه اللي شايفه قدامك — علامتك الشبحية على خيط البندول نفسه.","Estimate the pendulum's period from the string length you see — your ghost mark sits on the pendulum's own string."],
22:["قدّر زمن سقوط الكرة من سطح العمارة لحد الأرض — الكرة الشبحية على مسار السقوط نفسه.","Estimate the ball's fall time from the roof to the ground — the ghost ball rides the fall path itself."],
23:["احكم أنهي سطح هيوقّف الصندوق المنزلق أسرع: الخشن ولا الناعم ولا اللي عليه عجلات.","Judge which surface stops the sliding box fastest: rough, smooth, or wheeled."],
24:["قدّر نسبة غمر قطعة الخشب وهي طافية على المية: اسحب خط سطح الماء على جسم الخشب نفسه لحد العمق اللي تتوقعه.","Estimate the floating wood piece's submerged fraction: drag the waterline on the wood's own body to the depth you expect."],
25:["عدّ قمم الموجة بعينك على الوتر المهتز وقدّر تردد النغمة.","Count the wave's peaks by eye on the vibrating string and estimate the note's frequency."],
26:["قارن ممانعة الملف والمكثف عند ترددين واحكم على سلوك دايرة التيار المتردد.","Compare the coil's and capacitor's reactance at two frequencies and judge the AC circuit's behaviour."],
27:["قدّر تردد الرنين اللي عنده تيار دايرة RLC هيبقى أقصى ما يمكن.","Estimate the resonance frequency at which the RLC circuit's current peaks."],
28:["احكم على جهد خرج المحوّل من نسبة لفاته، وسلوكه لو اتوصل ببطارية ثابتة.","Judge the transformer's output voltage from its turns ratio, and its behaviour if connected to a steady battery."],
29:["احكم على سلوك الدايود في الانحياز الأمامي والعكسي: هيعدّي تيار ولا هيحجبه.","Judge the diode's behaviour under forward and reverse bias: will it pass current or block it."],
30:["ابنِ دايرة رقمية من بوابات منطقية بنفسك، وبعدين توقّع خرجها Y على مداخل مخفية في تحدي من ٣ جولات.","Build a digital circuit from logic gates yourself, then predict its output Y on hidden inputs in a 3-round challenge."],
31:["من لون غشاء الصابون اللي شايفه، قدّر الطول الموجي للون التداخل الأبرز — علامتك على شريط الألوان نفسه.","From the soap film's colour you see, estimate the wavelength of the most prominent interference colour — your mark goes on the colour strip itself."],
32:["من ترتيب ألوان بقعة الزيت، قدّر موضع لون الرتبة التانية على البقعة.","From the colour order on the oil patch, estimate the position of the second-order colour across the patch."],
33:["احكم الأول: هيحصل انبعاث إلكترونات أصلًا؟ وبعدين قدّر أقصى طاقة حركة لها من تردد الضوء ودالة شغل المعدن.","Judge first: will electrons be emitted at all? Then estimate their maximum kinetic energy from the light's frequency and the metal's work function."],
34:["قدّر نصف قطر مسار شعاع الإلكترونات وهو بينحني في المجال المغناطيسي — دايرة تقديرك الشبحية على المسار نفسه.","Estimate the radius of the electron beam's path as it bends in the magnetic field — your ghost circle lies on the path itself."],
35:["احكم على مواضع هبوط التيار في منحنى فرانك–هيرتز: أول هبوط واللي بعده عند أي جهد.","Judge where the current drops in the Franck–Hertz curve: the first drop and the next one, at what voltages."],
36:["قدّر زاوية انحراف جسيمات ألفا على رقاقة الذهب — شعاع تقديرك طالع من الرقاقة نفسها.","Estimate the alpha particles' deflection angle at the gold foil — your predicted ray leaves the foil itself."],
37:["احكم على لون ومنطقة خط الطيف الناتج من نزول الإلكترون بين مستويين في الهيدروجين.","Judge the colour and region of the spectral line from an electron falling between two hydrogen levels."],
38:["احكم على تيار المجمّع وحالة الترانزستور (قطع/تشبع/تضخيم) من تيار القاعدة.","Judge the collector current and the transistor's state (cut-off/saturation/amplification) from the base current."],
39:["قدّر مقاومة المستشعر الضوئي LDR تحت إضاءة متوسطة من سلم قراءات مشابهة.","Estimate the LDR's resistance under medium lighting from a ladder of similar readings."],
40:["احكم على شدة الضوء النافذة من مرشح استقطاب عند زوايا مختلفة بقانون مالوس.","Judge the transmitted light intensity through a polarizing filter at different angles, by Malus's law."],
41:["قدّر عدد عدّات جايجر في ١٠ ثوانٍ لعينة مشعة، في وضعها الأصلي وبعد تغيير المسافة أو الحاجز.","Guess the Geiger count in 10 seconds for a radioactive sample, in its original setup and after changing distance or shielding."],
42:["قدّر النسبة المتبقية من عينة مشعة بعد عدد معلوم من أعمار النصف — علامتك على ذرات العينة نفسها.","Estimate the remaining percentage of a radioactive sample after a known number of half-lives — your mark is on the sample's own atoms."],
43:["قارن استقرار نواتين واحكم أنهي طاقة ربطها لكل نيوكليون أعلى فأثبت.","Compare two nuclei's stability and judge which has the higher binding energy per nucleon and is more stable."],
44:["احكم أنهي إشعاع (ألفا/بيتا/جاما) هيعدي من كل حاجز وأنهي هيقف.","Judge which radiation (alpha/beta/gamma) passes each barrier and which is stopped."],
45:["قدّر موضع الهدبة المضيئة التانية في نمط تداخل الشق المزدوج على الشاشة نفسها.","Estimate the second bright fringe's position in the double-slit interference pattern, on the screen itself."],
46:["من زاوية حيود لون في المحزز، قدّر طوله الموجي — علامتك على شريط الطيف.","From a colour's diffraction angle in the grating, estimate its wavelength — your mark goes on the spectrum strip."],
47:["قارن انتشار شعاع الليزر بشعاع مصباح عادي واحكم على فرق التماسك والاتجاهية.","Compare a laser beam's spread with an ordinary lamp's and judge the coherence and directionality difference."],
48:["احكم على مصير شعاع داخل ليف ضوئي عند زوايا سقوط مختلفة: انعكاس كلي ولا هروب.","Judge a ray's fate inside an optical fibre at different incidence angles: total internal reflection or escape."],
49:["قدّر زاوية ميل الإبرة المغناطيسية الحرة في مكان ما على الأرض — علامتك بين القطبين على المشهد.","Estimate the dip angle of a free magnetic needle at a place on Earth — your mark sits between the poles in the scene."],
50:["قدّر انحراف مؤشر الجلفانومتر الحساس لتيار صغير جدًا من قوة الإشارة اللي شايفها.","Estimate the sensitive galvanometer's needle deflection for a very small current, from the signal strength you see."],
51:["من نمط حيود الأشعة السينية، قدّر زاوية براج لأول قمة حيود — علامتك على منحنى الشدة نفسه.","From the X-ray diffraction pattern, estimate the Bragg angle of the first peak — your mark goes on the intensity curve itself."],
52:["قدّر عمر قطعة خشب أثرية من نسبة الكربون-14 المتبقية فيها اللي شايفها في الشريط.","Estimate an ancient wood artefact's age from the carbon-14 fraction you see remaining in the bar."],
53:["اتفرج على الفوتونات وهي بتتراكم نقطة نقطة، وقدّر موضع أول قمة جانبية جنب القمة المركزية في النمط النهائي.","Watch the photons accumulate point by point, and estimate the position of the first side peak beside the central peak in the final pattern."],
54:["قدّر نصف قطر أول حلقة حيود إلكترونات من بلورة — علامتك على حلقات المشهد نفسه.","Estimate the first electron-diffraction ring's radius from a crystal — your mark goes on the scene's own rings."],
55:["قدّر انزياح الطول الموجي لفوتون أشعة سينية بعد اصطدامه بإلكترون (كومبتون) — شعاع تقديرك من نقطة التصادم.","Estimate the wavelength shift of an X-ray photon after colliding with an electron (Compton) — your predicted ray starts at the collision point."],
56:["احكم على سلوك المجال داخل موصل فائق تحت حرارته الحرجة ومصير التيار فوقها.","Judge the field's behaviour inside a superconductor below its critical temperature, and the current's fate above it."],
57:["قدّر ارتفاع ذرة واحدة على سطح من قراءة تيار النفق — أصغر وحدة على المحور هي ميدانك.","Estimate a single atom's height on a surface from the tunnelling current reading — the axis's smallest unit is your field."],
58:["قارن سلوك جسيمات الذهب النانوية بالذهب العادي واحكم على لون المحلول ونشاطه الكيميائي.","Compare gold nanoparticles' behaviour with bulk gold and judge the solution's colour and chemical activity."],
59:["قدّر نصف قطر مسار بروتون سريع في مغناطيس مسرّع حلقي — دايرة تقديرك الشبحية على حلقة المسرّع.","Estimate a fast proton's path radius in a ring accelerator's magnet — your ghost circle lies on the accelerator ring."],
60:["احكم على نتيجة قياس الفوتون التوأم البعيد لما تقيس فوتونك هنا، وهل ده ينقل رسالة أسرع من الضوء.","Judge the distant twin photon's measurement result when you measure yours here — and whether that sends a message faster than light."]};
const HOWTO={
marker:["اسحب على المشهد نفسه: أول لمسة بتحط علامتك من الصفر، والسحب يمين وشمال بيحرّكها بدقة على الظاهرة نفسها (السلايدر اللي تحت بديل مكافئ). لما تثبّت، أكّد وشغّل المحاكاة وقارن علامتك بالحقيقة.","Drag on the scene itself: the first touch places your mark from zero, and dragging moves it precisely over the phenomenon itself (the slider below is an equivalent alternative). When settled, confirm, run the simulation, and compare your mark with the truth."],
choice:["٣ جولات متدرجة في نفس القانون: اقرأ الموقف، اختر إجابة واحدة من التلاتة، وبعدين أكّد — الصح والغلط بيبانوا فورًا مع السبب قبل الجولة الجاية.","3 graded rounds on the same law: read the situation, pick one of the three answers, then confirm — right and wrong show at once with the reason, before the next round."],
units:["٥ جولات تقدير، كل جولة بكمية ومشهد مختلف: شريط التقدير بيبدأ فاضي تمامًا، وأول لمسة على المشهد أو الشريط بتحط علامتك من الصفر — والسحب بيحرّكها على قد مسافة سحبك بس لحد ما تطابق إحساسك، وبعد التأكيد أداة القياس الحقيقية بتظهر وتقيس قدامك.","5 estimation rounds, each with its own quantity and scene: the estimation strip starts completely empty, and the first touch on the scene or the strip places your mark from zero — dragging then moves it by exactly your drag distance until it matches your judgment; after you confirm, the real measuring instrument appears and measures in front of you."],
heat:["توقعان على القضيب نفسه: اسحب على القضيب (أو السلايدر الأول) لتحديد جبهة الحرارة، والسلايدر التاني لحرارة المنتصف — وبعدين أكّد وشغّل التسخين وشوف التوزيع الحقيقي.","Two predictions on the rod itself: drag on the rod (or the first slider) to place the heat front, and the second slider for the midpoint temperature — then confirm, start heating, and watch the true distribution."],
circuit:["جولتان بقيم مختلفة: اسحب على الدايرة نفسها (أو السلايدر) لضبط تقديرك للتيار بالأمبير، وبعدين أكّد ووصّل الدايرة — سطوع المصباح وقراءة الأميتر هيحكموا على تقديرك.","Two rounds with different values: drag on the circuit itself (or the slider) to set your current prediction in amperes, then confirm and connect — the lamp's brightness and the ammeter's reading will judge your prediction."],
digital:["العب بحرية الأول: بدّل المداخل A وB وC واختار نوع كل بوابة ومداخلها وجدول الحقيقة بيتبني لحظيًا. وبعدين ابدأ تحدي التوقع: مداخل عشوائية والخرج مخفي، وتوقّعك Y قبل الكشف — ٣ جولات.","Play freely first: toggle inputs A, B and C, choose each gate's type and inputs, and the truth table builds live. Then start the prediction challenge: random inputs with the output hidden — predict Y before the reveal, 3 rounds."],
geiger:["قياسان لنفس العينة: اسحب على مشهد العدّاد (أو السلايدر) لضبط تقديرك لعدد العدّات في ١٠ ثوانٍ، وبعدين أكّد وابدأ العدّ — القياس التاني بيغيّر المسافة أو الحاجز.","Two measurements of the same sample: drag on the counter scene (or the slider) to set your predicted count for 10 seconds, then confirm and start counting — the second measurement changes the distance or the shielding."],
photo:["اسحب على مشهد السطح (أو السلايدر) لضبط تقديرك لأقصى طاقة حركة — والصفر بالظبط معناه «مفيش انبعاث». بعد الكشف هتفتح لك منطقة لعب حرة بالتردد والشدة.","Drag on the surface scene (or the slider) to set your maximum-kinetic-energy prediction — exactly zero means 'no emission'. After the reveal, a free-play zone with frequency and intensity opens for you."],
fringe:["اسحب على شريط الشاشة نفسه: علامتك هي موضع القمة اللي تتوقعها على النمط، والسحب من الصفر وبيتحرك بدقة معاك (السلايدر بديل مكافئ). أكّد وشغّل وشوف النمط الحقيقي بيترسم.","Drag on the screen strip itself: your mark is the peak position you expect on the pattern, starting from zero and moving precisely with you (the slider is an equivalent alternative). Confirm, run, and watch the true pattern draw itself."],
decay:["اسحب على مشهد الذرات نفسه: علامتك على المحور هي تقديرك (العمر أو النسبة المتبقية)، والسحب من الصفر وبدقة (السلايدر بديل مكافئ). أكّد وابدأ الاضمحلال، وبعده سؤال متابعة عليه ٣٠٪ من نتيجتك.","Drag on the atoms scene itself: your mark on the axis is your prediction (the age or the remaining percentage), starting from zero, precisely (the slider is an equivalent alternative). Confirm and start the decay — a follow-up question worth 30% of your score comes after."]};
function fillMission(exp){
  const box=document.getElementById("labMission");if(!box||!exp)return;
  if(typeof LAB_DEFS!=="undefined"&&LAB_DEFS[exp.n]){box.style.display="none";return;}
  const m=MISSION[exp.n],h=HOWTO[exp.type]||HOWTO.marker;
  document.getElementById("msnChipT").textContent=T("مهمتك","Your mission");
  document.getElementById("msnChipH").textContent=T("إزاي تنفّذ","How it works");
  document.getElementById("msnTask").textContent=m?(LANG==="en"?m[1]:m[0]):(LANG==="en"?(EN_G[exp.n]||exp.goal):exp.goal);
  document.getElementById("msnHow").textContent=LANG==="en"?h[1]:h[0];
  box.style.display="block";
}
const _slMission=startLab;
startLab=function(exp){_slMission(exp);try{fillMission(exp);}catch(e){}};
const _sqMission=startQuiz;
startQuiz=function(exp){_sqMission(exp);const b=document.getElementById("labMission");if(b)b.style.display="none";};
