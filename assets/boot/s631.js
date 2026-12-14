"use strict";
/* Book-internal lesson benches (2026-12-15, Mohamed). One animated
   simulation per lesson title in the five book courses, book by
   book: Serway 32, Floyd 24, Arduino 12, Hecht 24, Cengel 24.
   They live only inside their book course and are never registered
   with the core experiments. Every bench opens the SAME workspace
   as the core experiments (ww-shell: HUD with the six-step flow,
   apparatus dominating, glass control bar with hand-set settings,
   dock with record/sample/table/graph/result/theory, glass menu,
   table/graph/result drawers, theory sheet, typed-reading keypad),
   with a professional animated apparatus that responds to the
   setting and the live instrument reading. Six distinct settings,
   typed readings, table, graph with fit, extraction of the hidden
   coefficient, grade /100, best grade and progress saved with the
   account. Locked books (500 gems, see s611) never open a bench.
   The owner can add experiments; they merge in from
   __ORB_BOOK_CUSTOM with the same workspace and grading.
   Loaded lazily on first lesson-bench or book-PDF click.
   Book-by-book professional pass (2026-12-15, Mohamed): Book 1
   Serway complete first. Every Serway bench now carries its own
   aim, apparatus, procedure, precautions and conclusion, and the
   result derives the physical constant itself (g, m, R, h, ...)
   with slope uncertainty. Shared engine upgrades for all books:
   the instrument is a graduated scale the student reads (least
   count shown, no ready digital number to copy), the apparatus
   setting is dragged by hand on the scene, and the graph plots
   y against the transformed variable so the fit is the straight
   line the student extracts from, axes titled with units. */
(function(){
var BOOKS={"scr-serway":[{"u":0,"l":0,"tAr":"الوحدات والأبعاد والتحليل البُعدي","tEn":"Units, dimensions and dimensional analysis","scene":"mech","xEn":"Length","xAr":"الطول","xu":"m","set":[0.2,0.4,0.6,0.8,1.0,1.2,1.4],"yEn":"Mass of uniform rod","yAr":"كتلة قضيب منتظم","yu":"kg","model":"lin","a":0.85,"formula":"m = λL","lawEn":"A uniform rod gains mass in proportion to length; the slope is its linear density.","lawAr":"القضيب المنتظم تزيد كتلته بتناسب مع طوله، والميل هو كثافته الخطية.","extEn":"Linear density λ","extAr":"الكثافة الخطية λ"},{"u":0,"l":1,"tAr":"أصغر تدريج وعدم اليقين في القياس","tEn":"Least count and measurement uncertainty","scene":"mech","xEn":"True length","xAr":"الطول الحقيقي","xu":"mm","set":[10,20,30,40,50,60,70],"yEn":"Measured length","yAr":"الطول المقاس","yu":"mm","model":"lin","a":0.98,"formula":"L_meas = k L_true","lawEn":"A scale with gain error reads a fixed fraction of the true length; slope exposes the calibration factor.","lawAr":"المسطرة ذات خطأ الكسب تقرأ نسبة ثابتة من الطول الحقيقي، والميل يكشف عامل المعايرة.","extEn":"Calibration factor k","extAr":"عامل المعايرة k"},{"u":0,"l":2,"tAr":"جمع المتجهات والمركبات","tEn":"Vector addition and components","scene":"mech","xEn":"Component Fx","xAr":"المركبة Fx","xu":"N","set":[2,4,6,8,10,12,14],"yEn":"Resultant squared R²","yAr":"مربع المحصلة R²","yu":"N²","model":"sq","a":1,"formula":"R² = Fx² + Fy²","lawEn":"Perpendicular components combine by Pythagoras, not by direct addition.","lawAr":"المركبات المتعامدة تجمع بفيثاغورس لا بالجمع المباشر.","extEn":"Slope (Pythagoras check)","extAr":"الميل (فحص فيثاغورس)"},{"u":0,"l":3,"tAr":"الضرب القياسي والاتجاهي","tEn":"Dot and cross products","scene":"mech","xEn":"Angle between vectors","xAr":"الزاوية بين المتجهين","xu":"°","set":[0,20,40,60,80,100,120],"yEn":"Dot product A·B","yAr":"الضرب القياسي A·B","yu":"N·m","model":"cos","a":24,"formula":"A·B = |A||B|cosθ","lawEn":"The dot product falls as cosθ and vanishes at 90 degrees.","lawAr":"الضرب القياسي يسقط مع cosθ وينعدم عند 90 درجة.","extEn":"Product |A||B|","extAr":"حاصل |A||B|"},{"u":1,"l":0,"tAr":"الموضع والإزاحة والسرعة المتوسطة واللحظية","tEn":"Position, displacement, average and instantaneous velocity","scene":"mech","xEn":"Time","xAr":"الزمن","xu":"s","set":[0.5,1,1.5,2,2.5,3,3.5],"yEn":"Position","yAr":"الموضع","yu":"m","model":"lin","a":3.2,"formula":"x = x0 + vt","lawEn":"Uniform velocity makes position grow linearly; slope is velocity.","lawAr":"السرعة المنتظمة تجعل الموضع ينمو خطيًا، والميل هو السرعة.","extEn":"Velocity v","extAr":"السرعة v"},{"u":1,"l":1,"tAr":"التسارع الثابت ومعادلات الحركة","tEn":"Constant acceleration and equations of motion","scene":"mech","xEn":"Time","xAr":"الزمن","xu":"s","set":[0.4,0.8,1.2,1.6,2.0,2.4,2.8],"yEn":"Displacement from rest","yAr":"الإزاحة من السكون","yu":"m","model":"sq","a":1.35,"formula":"x = ½at²","lawEn":"From rest under constant acceleration displacement grows with t squared; slope of x vs t² is a/2.","lawAr":"من السكون وبتسارع ثابت تنمو الإزاحة مع مربع الزمن، وميل x ضد t² هو a/2.","extEn":"Half acceleration a/2","extAr":"نصف التسارع a/2"},{"u":1,"l":2,"tAr":"السقوط الحر وقياس g","tEn":"Free fall and measuring g","scene":"mech","xEn":"Drop height","xAr":"ارتفاع السقوط","xu":"m","set":[0.2,0.4,0.6,0.8,1.0,1.2,1.4],"yEn":"Fall time squared","yAr":"مربع زمن السقوط","yu":"s²","model":"lin","a":0.204,"formula":"t² = (2/g)h","lawEn":"Free-fall time squared is proportional to height; slope gives 2/g.","lawAr":"مربع زمن السقوط الحر يتناسب مع الارتفاع، والميل يعطي 2/g.","extEn":"2/g","extAr":"2/g"},{"u":1,"l":3,"tAr":"حركة المقذوفات","tEn":"Projectile motion","scene":"mech","xEn":"Launch speed","xAr":"سرعة الإطلاق","xu":"m/s","set":[6,8,10,12,14,16,18],"yEn":"Range at 45°","yAr":"المدى عند 45°","yu":"m","model":"sq","a":0.102,"formula":"R = v²/g (45°)","lawEn":"At fixed angle range grows with speed squared.","lawAr":"عند زاوية ثابتة ينمو المدى مع مربع السرعة.","extEn":"1/g","extAr":"1/g"},{"u":2,"l":0,"tAr":"القانونان الأول والثاني ومخطط الجسم الحر","tEn":"First and second laws, free-body diagrams","scene":"mech","xEn":"Net force","xAr":"القوة المحصلة","xu":"N","set":[1,2,3,4,5,6,7],"yEn":"Acceleration","yAr":"التسارع","yu":"m/s²","model":"lin","a":0.42,"formula":"a = F/m","lawEn":"Acceleration is proportional to net force; slope is reciprocal mass.","lawAr":"التسارع يتناسب مع القوة المحصلة، والميل مقلوب الكتلة.","extEn":"1/m","extAr":"1/m"},{"u":2,"l":1,"tAr":"القانون الثالث وأزواج الفعل ورد الفعل","tEn":"Third law and action–reaction pairs","scene":"mech","xEn":"Push on A","xAr":"الدفع على أ","xu":"N","set":[2,4,6,8,10,12,14],"yEn":"Reaction on B","yAr":"رد الفعل على ب","yu":"N","model":"lin","a":1,"formula":"F_AB = −F_BA","lawEn":"Action and reaction are equal in magnitude and opposite in direction.","lawAr":"الفعل ورد الفعل متساويان مقدارًا ومتعاكسان اتجاهًا.","extEn":"Force ratio","extAr":"نسبة القوتين"},{"u":2,"l":2,"tAr":"الاحتكاك الساكن والحركي","tEn":"Static and kinetic friction","scene":"mech","xEn":"Normal force","xAr":"القوة العمودية","xu":"N","set":[5,10,15,20,25,30,35],"yEn":"Kinetic friction","yAr":"الاحتكاك الحركي","yu":"N","model":"lin","a":0.32,"formula":"fk = μk N","lawEn":"Kinetic friction is proportional to normal force; slope is μk.","lawAr":"الاحتكاك الحركي يتناسب مع القوة العمودية، والميل μk.","extEn":"Kinetic friction coefficient μk","extAr":"معامل الاحتكاك الحركي μk"},{"u":2,"l":3,"tAr":"قوة الطفو وقاعدة أرخميدس","tEn":"Buoyancy and Archimedes' principle","scene":"mech","xEn":"Immersed volume","xAr":"الحجم المغمور","xu":"cm³","set":[50,100,150,200,250,300,350],"yEn":"Buoyant force","yAr":"قوة الطفو","yu":"N","model":"lin","a":0.0098,"formula":"Fb = ρgV","lawEn":"Buoyancy equals weight of displaced liquid and grows with immersed volume.","lawAr":"الطفو يساوي وزن السائل المزاح وينمو مع الحجم المغمور.","extEn":"ρg","extAr":"ρg"},{"u":3,"l":0,"tAr":"الشغل والطاقة الحركية ونظرية الشغل-الطاقة","tEn":"Work, kinetic energy, work–energy theorem","scene":"mech","xEn":"Displacement","xAr":"الإزاحة","xu":"m","set":[0.2,0.4,0.6,0.8,1.0,1.2,1.4],"yEn":"Work by constant force","yAr":"شغل قوة ثابتة","yu":"J","model":"lin","a":7.5,"formula":"W = Fd","lawEn":"Work of a constant parallel force grows linearly with displacement.","lawAr":"شغل قوة ثابتة موازية ينمو خطيًا مع الإزاحة.","extEn":"Force F","extAr":"القوة F"},{"u":3,"l":1,"tAr":"طاقة الوضع وحفظ الطاقة الميكانيكية","tEn":"Potential energy and conservation of mechanical energy","scene":"mech","xEn":"Height","xAr":"الارتفاع","xu":"m","set":[0.2,0.4,0.6,0.8,1.0,1.2,1.4],"yEn":"Gravitational potential energy","yAr":"طاقة وضع الجاذبية","yu":"J","model":"lin","a":4.9,"formula":"U = mgh","lawEn":"Potential energy grows linearly with height; slope is weight mg.","lawAr":"طاقة الوضع تنمو خطيًا مع الارتفاع، والميل الوزن mg.","extEn":"Weight mg","extAr":"الوزن mg"},{"u":3,"l":2,"tAr":"القدرة","tEn":"Power","scene":"mech","xEn":"Time","xAr":"الزمن","xu":"s","set":[1,2,3,4,5,6,7],"yEn":"Energy delivered","yAr":"الطاقة المسلمة","yu":"J","model":"lin","a":18,"formula":"E = Pt","lawEn":"Constant power delivers energy linearly in time; slope is power.","lawAr":"القدرة الثابتة تسلم طاقة خطيًا مع الزمن، والميل القدرة.","extEn":"Power P","extAr":"القدرة P"},{"u":3,"l":3,"tAr":"الزخم والدفع والتصادمات","tEn":"Momentum, impulse and collisions","scene":"mech","xEn":"Impulse","xAr":"الدفع","xu":"N·s","set":[0.5,1,1.5,2,2.5,3,3.5],"yEn":"Momentum change","yAr":"تغير الزخم","yu":"kg·m/s","model":"lin","a":1,"formula":"J = Δp","lawEn":"Impulse equals momentum change, slope one.","lawAr":"الدفع يساوي تغير الزخم، والميل واحد.","extEn":"Impulse ratio","extAr":"نسبة الدفع"},{"u":4,"l":0,"tAr":"السرعة والتسارع الزاويان","tEn":"Angular velocity and acceleration","scene":"mech","xEn":"Time","xAr":"الزمن","xu":"s","set":[0.5,1,1.5,2,2.5,3,3.5],"yEn":"Angle turned","yAr":"الزاوية المدارة","yu":"rad","model":"lin","a":2.4,"formula":"θ = ωt","lawEn":"Constant angular velocity makes angle grow linearly.","lawAr":"السرعة الزاوية الثابتة تجعل الزاوية تنمو خطيًا.","extEn":"Angular velocity ω","extAr":"السرعة الزاوية ω"},{"u":4,"l":1,"tAr":"عزم القصور الذاتي وطاقته الحركية الدورانية","tEn":"Moment of inertia and rotational kinetic energy","scene":"mech","xEn":"Angular speed","xAr":"السرعة الزاوية","xu":"rad/s","set":[2,4,6,8,10,12,14],"yEn":"Rotational kinetic energy","yAr":"طاقة الحركة الدورانية","yu":"J","model":"sq","a":0.018,"formula":"K = ½Iω²","lawEn":"Rotational energy grows with ω squared; slope is I/2.","lawAr":"طاقة الدوران تنمو مع مربع ω، والميل I/2.","extEn":"Half moment of inertia I/2","extAr":"نصف عزم القصور I/2"},{"u":4,"l":2,"tAr":"العزم والقانون الثاني للدوران","tEn":"Torque and the second law for rotation","scene":"mech","xEn":"Torque","xAr":"العزم","xu":"N·m","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Angular acceleration","yAr":"التسارع الزاوي","yu":"rad/s²","model":"lin","a":2.8,"formula":"α = τ/I","lawEn":"Angular acceleration is proportional to torque; slope is 1/I.","lawAr":"التسارع الزاوي يتناسب مع العزم، والميل 1/I.","extEn":"1/I","extAr":"1/I"},{"u":4,"l":3,"tAr":"الزخم الزاوي وحفظه","tEn":"Angular momentum and its conservation","scene":"mech","xEn":"Moment of inertia","xAr":"عزم القصور","xu":"kg·m²","set":[0.02,0.04,0.06,0.08,0.1,0.12,0.14],"yEn":"Angular speed at fixed L","yAr":"السرعة الزاوية عند L ثابت","yu":"rad/s","model":"inv","a":0.36,"formula":"ω = L/I","lawEn":"With angular momentum fixed, ω falls as 1/I when mass moves outward.","lawAr":"عند ثبات الزخم الزاوي تسقط ω كمقلوب I عند ابتعاد الكتلة.","extEn":"Angular momentum L","extAr":"الزخم الزاوي L"},{"u":5,"l":0,"tAr":"الحركة التوافقية والبندول البسيط","tEn":"Harmonic motion and the simple pendulum","scene":"mech","xEn":"Length","xAr":"الطول","xu":"m","set":[0.2,0.4,0.6,0.8,1.0,1.2,1.4],"yEn":"Period squared","yAr":"مربع الزمن الدوري","yu":"s²","model":"lin","a":4.02,"formula":"T² = (4π²/g)L","lawEn":"Pendulum period squared is proportional to length.","lawAr":"مربع زمن البندول يتناسب مع الطول.","extEn":"4π²/g","extAr":"4π²/g"},{"u":5,"l":1,"tAr":"الموجات الميكانيكية وسرعتها","tEn":"Mechanical waves and their speed","scene":"wave","xEn":"Tension","xAr":"الشد","xu":"N","set":[5,10,15,20,25,30,35],"yEn":"Wave speed squared","yAr":"مربع سرعة الموجة","yu":"m²/s²","model":"lin","a":12.5,"formula":"v² = T/μ","lawEn":"String wave speed squared is proportional to tension.","lawAr":"مربع سرعة موجة الوتر يتناسب مع الشد.","extEn":"1/μ","extAr":"1/μ"},{"u":5,"l":2,"tAr":"الموجات الواقفة والرنين","tEn":"Standing waves and resonance","scene":"wave","xEn":"Harmonic number","xAr":"رقم التوافقية","xu":"n","set":[1,2,3,4,5,6,7],"yEn":"Resonant frequency","yAr":"تردد الرنين","yu":"Hz","model":"lin","a":85,"formula":"fn = n f1","lawEn":"Standing-wave harmonics are integer multiples of the fundamental.","lawAr":"توافقيات الموجة الواقفة مضاعفات صحيحة للأساسي.","extEn":"Fundamental f1","extAr":"التردد الأساسي f1"},{"u":5,"l":3,"tAr":"الصوت وسرعته في الهواء والمعادن","tEn":"Sound and its speed in air and metals","scene":"wave","xEn":"Frequency","xAr":"التردد","xu":"Hz","set":[256,320,384,448,512,576,640],"yEn":"Wavelength","yAr":"الطول الموجي","yu":"m","model":"inv","a":343,"formula":"λ = v/f","lawEn":"At fixed sound speed wavelength is reciprocal in frequency; slope is v.","lawAr":"عند ثبات سرعة الصوت الطول الموجي مقلوب التردد، والميل v.","extEn":"Sound speed v","extAr":"سرعة الصوت v"},{"u":6,"l":0,"tAr":"التيار والمقاومة وقانون أوم","tEn":"Current, resistance and Ohm's law","scene":"circuit","xEn":"Voltage","xAr":"الجهد","xu":"V","set":[1,2,3,4,5,6,7],"yEn":"Current","yAr":"التيار","yu":"A","model":"lin","a":0.045,"formula":"I = V/R","lawEn":"Ohmic current is proportional to voltage; slope is conductance.","lawAr":"التيار الأومي يتناسب مع الجهد، والميل الموصلية.","extEn":"Conductance 1/R","extAr":"الموصلية 1/R"},{"u":6,"l":1,"tAr":"التوالي والتوازي وقانونا كيرشوف","tEn":"Series, parallel and Kirchhoff's laws","scene":"circuit","xEn":"Supply voltage","xAr":"جهد المصدر","xu":"V","set":[3,6,9,12,15,18,21],"yEn":"Main current","yAr":"التيار الرئيسي","yu":"A","model":"lin","a":0.08,"formula":"I = V/Req","lawEn":"A fixed network draws current proportional to supply voltage.","lawAr":"الشبكة الثابتة تسحب تيارًا يتناسب مع جهد المصدر.","extEn":"1/Req","extAr":"1/Req"},{"u":6,"l":2,"tAr":"المجال المغناطيسي حول سلك وملف","tEn":"Magnetic field around wire and coil","scene":"circuit","xEn":"Coil current","xAr":"تيار الملف","xu":"A","set":[0.2,0.4,0.6,0.8,1.0,1.2,1.4],"yEn":"Magnetic field","yAr":"المجال المغناطيسي","yu":"mT","model":"lin","a":1.6,"formula":"B = kI","lawEn":"Field of a coil is proportional to its current at fixed geometry.","lawAr":"مجال الملف يتناسب مع تياره عند ثبات الهندسة.","extEn":"Coil constant k","extAr":"ثابت الملف k"},{"u":6,"l":3,"tAr":"الحث الكهرومغناطيسي وقانون فاراداي","tEn":"Electromagnetic induction and Faraday's law","scene":"circuit","xEn":"Flux change rate","xAr":"معدل تغير الفيض","xu":"mWb/s","set":[1,2,3,4,5,6,7],"yEn":"Induced EMF","yAr":"القوة الدافعة المستحثة","yu":"V","model":"lin","a":0.12,"formula":"ε = N dΦ/dt","lawEn":"Induced EMF is proportional to flux change rate; slope counts turns.","lawAr":"القوة المستحثة تتناسب مع معدل تغير الفيض، والميل يعد اللفات.","extEn":"Turns factor N","extAr":"عامل اللفات N"},{"u":7,"l":0,"tAr":"التداخل والحيود","tEn":"Interference and diffraction","scene":"optics","xEn":"Slit separation","xAr":"بعد الشقين","xu":"mm","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Fringe spacing","yAr":"تباعد الهدب","yu":"mm","model":"inv","a":0.55,"formula":"Δy = λL/d","lawEn":"Fringe spacing is reciprocal in slit separation.","lawAr":"تباعد الهدب مقلوب بعد الشقين.","extEn":"λL","extAr":"λL"},{"u":7,"l":1,"tAr":"التأثير الكهروضوئي والفوتون","tEn":"Photoelectric effect and the photon","scene":"modern","xEn":"Frequency","xAr":"التردد","xu":"10¹⁴ Hz","set":[5,6,7,8,9,10,11],"yEn":"Stopping potential","yAr":"جهد الإيقاف","yu":"V","model":"lin","a":0.41,"formula":"eV0 = hf − φ","lawEn":"Stopping potential rises linearly with frequency; slope is h/e.","lawAr":"جهد الإيقاف يرتفع خطيًا مع التردد، والميل h/e.","extEn":"h/e","extAr":"h/e"},{"u":7,"l":2,"tAr":"نموذج بور والأطياف الخطية","tEn":"Bohr model and line spectra","scene":"modern","xEn":"Upper level term 1/n²","xAr":"حد المستوى العلوي 1/n²","xu":"1/n²","set":[0.0156,0.0204,0.0278,0.04,0.0625,0.111,0.25],"yEn":"Photon energy","yAr":"طاقة الفوتون","yu":"eV","model":"lin","a":-13.6,"formula":"E = R(1 − 1/n²)","lawEn":"A photon emitted down to n=1 carries R(1−1/n²); plotting E against 1/n² gives slope −R and intercept R.","lawAr":"الفوتون المنبعث إلى n=1 يحمل R(1−1/n²)، ورسم E ضد 1/n² يعطي ميلًا −R وتقاطعًا R.","extEn":"Slope = -R (Rydberg energy)","extAr":"الميل = -R (طاقة ريدبرغ)"},{"u":7,"l":3,"tAr":"تجربة رذرفورد ونواة الذرة","tEn":"Rutherford scattering and the nucleus","scene":"modern","xEn":"sin(θ/2)","xAr":"جيب نصف الزاوية","xu":"","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Count rate","yAr":"معدل العد","yu":"counts/min","model":"inv4","a":0.8,"formula":"N ∝ 1/sin⁴(θ/2)","lawEn":"Rutherford scattering falls as the fourth power of sin(θ/2).","lawAr":"تشتت رذرفورد يسقط بالقوة الرابعة لجيب نصف الزاوية.","extEn":"Scattering constant","extAr":"ثابت التشتت"}],"scr-hecht":[{"u":0,"l":0,"tAr":"قانونا الانعكاس والانكسار وقانون سنيل","tEn":"Reflection, refraction and Snell's law","scene":"optics","xEn":"sin(incidence)","xAr":"جيب زاوية السقوط","xu":"","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"sin(refraction)","yAr":"جيب زاوية الانكسار","yu":"","model":"lin","a":0.667,"formula":"sinθ1 = n sinθ2","lawEn":"Snell law: sines are proportional, slope is index ratio.","lawAr":"قانون سنيل: الجيوب متناسبة والميل نسبة المعاملين.","extEn":"1/n","extAr":"1/n"},{"u":0,"l":1,"tAr":"الزاوية الحرجة والانعكاس الكلي الداخلي","tEn":"Critical angle and total internal reflection","scene":"optics","xEn":"Refractive index","xAr":"معامل الانكسار","xu":"","set":[1.3,1.4,1.5,1.6,1.7,1.8,1.9],"yEn":"sin(critical angle)","yAr":"جيب الزاوية الحرجة","yu":"","model":"inv","a":1,"formula":"sinθc = 1/n","lawEn":"Critical angle sine is reciprocal index.","lawAr":"جيب الزاوية الحرجة مقلوب المعامل.","extEn":"Index product","extAr":"حاصل المعامل"},{"u":0,"l":2,"tAr":"المنشور والانحراف الأصغر والتشتت","tEn":"Prism, minimum deviation and dispersion","scene":"optics","xEn":"Wavelength","xAr":"الطول الموجي","xu":"nm","set":[400,450,500,550,600,650,700],"yEn":"Deviation","yAr":"الانحراف","yu":"°","model":"inv","a":6000,"formula":"δ ≈ A(n(λ)−1)","lawEn":"Shorter wavelengths deviate more in a prism: dispersion.","lawAr":"الأطوال الأقصر تنحرف أكثر في المنشور: التشتت.","extEn":"Dispersion constant","extAr":"ثابت التشتت"},{"u":0,"l":3,"tAr":"الألياف الضوئية والفتحة العددية","tEn":"Optical fibres and numerical aperture","scene":"optics","xEn":"Launch angle sine","xAr":"جيب زاوية الإطلاق","xu":"","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Guided power fraction","yAr":"نسبة القدرة الموجهة","yu":"","model":"cos2deg","a":1,"formula":"NA = √(n1²−n2²)","lawEn":"Only rays inside the acceptance cone stay guided.","lawAr":"الأشعة داخل مخروط القبول فقط تبقى موجهة.","extEn":"Acceptance factor","extAr":"عامل القبول"},{"u":1,"l":0,"tAr":"معادلة العدسة الرقيقة والتكبير","tEn":"Thin-lens equation and magnification","scene":"optics","xEn":"Object distance","xAr":"بعد الجسم","xu":"cm","set":[15,20,25,30,40,50,60],"yEn":"Reciprocal image distance 1/di","yAr":"مقلوب بعد الصورة 1/di","yu":"1/cm","model":"inv","a":-1,"formula":"1/f = 1/do + 1/di","lawEn":"Thin-lens image distance follows the reciprocal relation.","lawAr":"بعد صورة العدسة الرقيقة يتبع علاقة المقلوبات.","extEn":"Slope −1 (lens law)","extAr":"الميل −1 (قانون العدسة)"},{"u":1,"l":1,"tAr":"رسم الأشعة الثلاثة الرئيسية","tEn":"The three principal rays","scene":"optics","xEn":"Object height","xAr":"ارتفاع الجسم","xu":"cm","set":[1,2,3,4,5,6,7],"yEn":"Image height","yAr":"ارتفاع الصورة","yu":"cm","model":"lin","a":0.6,"formula":"m = hi/ho = −di/do","lawEn":"At fixed distances image height is proportional to object height.","lawAr":"عند ثبات البعدين ارتفاع الصورة يتناسب مع ارتفاع الجسم.","extEn":"Magnification m","extAr":"التكبير m"},{"u":1,"l":2,"tAr":"العدسات المركبة والتلاصق","tEn":"Compound and contact lenses","scene":"optics","xEn":"Second lens power","xAr":"قدرة العدسة الثانية","xu":"D","set":[-2,-1,0,1,2,3,4],"yEn":"Combined power","yAr":"القدرة المركبة","yu":"D","model":"lin","a":1,"formula":"P = P1+P2","lawEn":"Contact lens powers add algebraically.","lawAr":"قدرات العدسات المتلاصقة تجمع جبريًا.","extEn":"First lens power offset","extAr":"إزاحة قدرة العدسة الأولى"},{"u":1,"l":3,"tAr":"العيوب البصرية: الزيغ الكروي واللوني","tEn":"Aberrations: spherical and chromatic","scene":"optics","xEn":"Aperture diameter","xAr":"قطر الفتحة","xu":"mm","set":[5,10,15,20,25,30,35],"yEn":"Blur diameter","yAr":"قطر التمويه","yu":"mm","model":"sq","a":0.004,"formula":"blur ∝ aperture²","lawEn":"Spherical aberration blur grows faster than aperture.","lawAr":"تمويه الزيغ الكروي ينمو أسرع من الفتحة.","extEn":"Aberration coefficient","extAr":"معامل الزيغ"},{"u":2,"l":0,"tAr":"التماسك وفرق المسار وفرق الطور","tEn":"Coherence, path and phase difference","scene":"optics","xEn":"Path difference","xAr":"فرق المسار","xu":"λ","set":[0,0.25,0.5,0.75,1,1.25,1.5],"yEn":"Intensity","yAr":"الشدة","yu":"a.u.","model":"cos2pi","a":1,"formula":"I = I0 cos²(πΔ/λ)","lawEn":"Intensity oscillates with path difference in wavelengths.","lawAr":"الشدة تتذبذب مع فرق المسار بالأطوال الموجية.","extEn":"Peak intensity I0","extAr":"الشدة القصوى I0"},{"u":2,"l":1,"tAr":"الأغشية الرقيقة وألوان التداخل","tEn":"Thin films and interference colours","scene":"optics","xEn":"Film thickness","xAr":"سماكة الغشاء","xu":"nm","set":[100,150,200,250,300,350,400],"yEn":"Reflected peak wavelength","yAr":"طول موجي قمة الانعكاس","yu":"nm","model":"lin","a":1.35,"formula":"2nt = mλ","lawEn":"Thin-film colour shifts linearly with thickness at fixed order.","lawAr":"لون الغشاء الرقيق ينزاح خطيًا مع السماكة عند رتبة ثابتة.","extEn":"2n/m","extAr":"2n/m"},{"u":2,"l":2,"tAr":"مقياس تداخل ميكلسون وعدّ الهدب","tEn":"Michelson interferometer and fringe counting","scene":"optics","xEn":"Mirror displacement","xAr":"إزاحة المرآة","xu":"µm","set":[1,2,3,4,5,6,7],"yEn":"Fringes counted","yAr":"الهدب المعدودة","yu":"","model":"lin","a":3.16,"formula":"N = 2d/λ","lawEn":"Each fringe is half a wavelength of mirror travel.","lawAr":"كل هدبة نصف طول موجي من حركة المرآة.","extEn":"2/λ","extAr":"2/λ"},{"u":2,"l":3,"tAr":"حلقات نيوتن وفابري-بيرو","tEn":"Newton's rings and Fabry–Pérot","scene":"optics","xEn":"Ring order","xAr":"رتبة الحلقة","xu":"m","set":[1,2,3,4,5,6,7],"yEn":"Ring radius squared","yAr":"مربع نصف قطر الحلقة","yu":"mm²","model":"lin","a":1.8,"formula":"rm² = mλR","lawEn":"Newton ring radius squared grows linearly with order.","lawAr":"مربع نصف قطر حلقة نيوتن ينمو خطيًا مع الرتبة.","extEn":"λR","extAr":"λR"},{"u":3,"l":0,"tAr":"حيود الشق المفرد والحد الأدنى الأول","tEn":"Single-slit diffraction and first minimum","scene":"optics","xEn":"Slit width","xAr":"عرض الشق","xu":"mm","set":[0.05,0.1,0.15,0.2,0.25,0.3,0.35],"yEn":"Central maximum width","yAr":"عرض القمة المركزية","yu":"mm","model":"inv","a":0.11,"formula":"Δy = 2λL/a","lawEn":"Narrower slit, wider diffraction pattern.","lawAr":"شق أضيق يعني نمط حيود أعرض.","extEn":"2λL","extAr":"2λL"},{"u":3,"l":1,"tAr":"الشق المزدوج: هدب يونج","tEn":"Double slit: Young's fringes","scene":"optics","xEn":"Slit separation","xAr":"بعد الشقين","xu":"mm","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Fringe spacing","yAr":"تباعد الهدب","yu":"mm","model":"inv","a":0.55,"formula":"Δy = λL/d","lawEn":"Young fringe spacing is reciprocal in separation.","lawAr":"تباعد هدب يونج مقلوب البعد.","extEn":"λL","extAr":"λL"},{"u":3,"l":2,"tAr":"محزوز الحيود وقدرة التحليل","tEn":"Diffraction grating and resolving power","scene":"optics","xEn":"Order m","xAr":"الرتبة m","xu":"","set":[1,2,3,4,5,6,7],"yEn":"sin(diffraction angle)","yAr":"جيب زاوية الحيود","yu":"","model":"lin","a":0.11,"formula":"d sinθ = mλ","lawEn":"Grating orders step equally in sinθ.","lawAr":"رتب المحزوز تتدرج بالتساوي في sinθ.","extEn":"λ/d","extAr":"λ/d"},{"u":3,"l":3,"tAr":"حيود الفتحة الدائرية ونمط آيري","tEn":"Circular aperture and the Airy pattern","scene":"optics","xEn":"Aperture diameter","xAr":"قطر الفتحة","xu":"mm","set":[1,2,3,4,5,6,7],"yEn":"Airy disk radius","yAr":"نصف قطر قرص آيري","yu":"µm","model":"inv","a":18,"formula":"r = 1.22λf/D","lawEn":"Larger aperture shrinks the Airy disk.","lawAr":"الفتحة الأكبر تصغر قرص آيري.","extEn":"1.22λf","extAr":"1.22λf"},{"u":4,"l":0,"tAr":"الاستقطاب الخطي وقانون مالوس","tEn":"Linear polarization and Malus's law","scene":"optics","xEn":"Analyzer angle","xAr":"زاوية المحلل","xu":"°","set":[0,15,30,45,60,75,90],"yEn":"Transmitted intensity","yAr":"الشدة النافذة","yu":"a.u.","model":"cos2","a":1,"formula":"I = I0 cos²θ","lawEn":"Malus law: intensity follows cos squared.","lawAr":"قانون مالوس: الشدة تتبع مربع جيب التمام.","extEn":"I0","extAr":"I0"},{"u":4,"l":1,"tAr":"زاوية بروستر والانعكاس المستقطب","tEn":"Brewster's angle and polarized reflection","scene":"optics","xEn":"Refractive index","xAr":"معامل الانكسار","xu":"","set":[1.3,1.4,1.5,1.6,1.7,1.8,1.9],"yEn":"tan(Brewster angle)","yAr":"ظل زاوية بروستر","yu":"","model":"lin","a":1,"formula":"tanθB = n2/n1","lawEn":"Brewster tangent equals index ratio.","lawAr":"ظل بروستر يساوي نسبة المعاملين.","extEn":"Index ratio","extAr":"نسبة المعاملين"},{"u":4,"l":2,"tAr":"الانكسار المزدوج والصفائح الموجية","tEn":"Birefringence and wave plates","scene":"optics","xEn":"Plate thickness","xAr":"سماكة الصفيحة","xu":"µm","set":[10,20,30,40,50,60,70],"yEn":"Retardance","yAr":"التأخير","yu":"waves","model":"lin","a":0.018,"formula":"Γ = Δn·t/λ","lawEn":"Wave-plate retardance grows linearly with thickness.","lawAr":"تأخير الصفيحة الموجية ينمو خطيًا مع السماكة.","extEn":"Δn/λ","extAr":"Δn/λ"},{"u":4,"l":3,"tAr":"النشاط الضوئي والبولاريمتر","tEn":"Optical activity and the polarimeter","scene":"optics","xEn":"Solution length","xAr":"طول المحلول","xu":"cm","set":[2,4,6,8,10,12,14],"yEn":"Rotation angle","yAr":"زاوية الدوران","yu":"°","model":"lin","a":1.9,"formula":"α = [α]lc","lawEn":"Optical rotation is proportional to path length.","lawAr":"الدوران الضوئي يتناسب مع طول المسار.","extEn":"[α]c","extAr":"[α]c"},{"u":5,"l":0,"tAr":"الانبعاث المحفز وخصائص الليزر","tEn":"Stimulated emission and laser properties","scene":"optics","xEn":"Pump power","xAr":"قدرة الضخ","xu":"mW","set":[10,20,30,40,50,60,70],"yEn":"Laser output","yAr":"خرج الليزر","yu":"mW","model":"lin","a":0.35,"formula":"Pout = η(Ppump−Pth)","lawEn":"Above threshold laser output grows linearly with pump.","lawAr":"فوق العتبة ينمو خرج الليزر خطيًا مع الضخ.","extEn":"Slope efficiency η","extAr":"كفاءة الميل η"},{"u":5,"l":1,"tAr":"طول التماسك وزمنه","tEn":"Coherence length and time","scene":"optics","xEn":"Path difference","xAr":"فرق المسار","xu":"cm","set":[0,1,2,3,4,5,6],"yEn":"Fringe visibility","yAr":"وضوح الهدب","yu":"","model":"expdecay","a":1,"formula":"V = exp(−Δ/Lc)","lawEn":"Visibility decays exponentially with path difference.","lawAr":"الوضوح يسقط أسيًا مع فرق المسار.","extEn":"Peak visibility","extAr":"الوضوح الأقصى"},{"u":5,"l":2,"tAr":"المطياف ومعايرته بخطوط معروفة","tEn":"Spectrometer calibration with known lines","scene":"optics","xEn":"Known wavelength","xAr":"الطول الموجي المعلوم","xu":"nm","set":[404,435,491,546,577,623,656],"yEn":"Spectrometer angle","yAr":"زاوية المطياف","yu":"°","model":"lin","a":0.045,"formula":"θ = aλ + b","lawEn":"Calibration angle is locally linear in wavelength.","lawAr":"زاوية المعايرة خطية محليًا مع الطول الموجي.","extEn":"Dispersion a","extAr":"التشتت a"},{"u":5,"l":3,"tAr":"تعريف مصباح مجهول من طيفه","tEn":"Identifying an unknown lamp from its spectrum","scene":"optics","xEn":"Line wavelength","xAr":"طول موجي الخط","xu":"nm","set":[404,435,491,546,577,623,656],"yEn":"Measured angle","yAr":"الزاوية المقاسة","yu":"°","model":"lin","a":0.045,"formula":"θ = aλ + b","lawEn":"Unknown lines are identified by the calibration line.","lawAr":"الخطوط المجهولة تعرف بخط المعايرة.","extEn":"Dispersion a","extAr":"التشتت a"}],"scr-cengel":[{"u":0,"l":0,"tAr":"النظام المغلق والمفتوح والحجم الضابط","tEn":"Closed/open systems and control volume","scene":"thermo","xEn":"Mass in tank","xAr":"الكتلة في الخزان","xu":"kg","set":[1,2,3,4,5,6,7],"yEn":"Weight","yAr":"الوزن","yu":"N","model":"lin","a":9.81,"formula":"W = mg","lawEn":"Weight is proportional to mass; slope is g.","lawAr":"الوزن يتناسب مع الكتلة والميل g.","extEn":"g","extAr":"g"},{"u":0,"l":1,"tAr":"الضغط وقياسه","tEn":"Pressure and its measurement","scene":"thermo","xEn":"Depth","xAr":"العمق","xu":"m","set":[1,2,3,4,5,6,7],"yEn":"Gauge pressure","yAr":"الضغط القياسي","yu":"kPa","model":"lin","a":9.79,"formula":"P = ρgh","lawEn":"Hydrostatic pressure grows linearly with depth.","lawAr":"الضغط الهيدروستاتيكي ينمو خطيًا مع العمق.","extEn":"ρg","extAr":"ρg"},{"u":0,"l":2,"tAr":"الكثافة والحجم النوعي","tEn":"Density and specific volume","scene":"thermo","xEn":"Volume","xAr":"الحجم","xu":"L","set":[1,2,3,4,5,6,7],"yEn":"Mass of liquid","yAr":"كتلة السائل","yu":"kg","model":"lin","a":0.92,"formula":"m = ρV","lawEn":"Mass is density times volume.","lawAr":"الكتلة الكثافة في الحجم.","extEn":"Density ρ","extAr":"الكثافة ρ"},{"u":0,"l":3,"tAr":"قانون بويل وعلاقات الغاز المثالي","tEn":"Boyle's law and ideal-gas relations","scene":"thermo","xEn":"Volume","xAr":"الحجم","xu":"L","set":[1,1.5,2,2.5,3,3.5,4],"yEn":"Pressure","yAr":"الضغط","yu":"kPa","model":"inv","a":240,"formula":"PV = const","lawEn":"Isothermal ideal gas: pressure reciprocal in volume.","lawAr":"غاز مثالي متساوي الحرارة: الضغط مقلوب الحجم.","extEn":"nRT","extAr":"nRT"},{"u":1,"l":0,"tAr":"أشكال الطاقة والطاقة الداخلية","tEn":"Forms of energy and internal energy","scene":"thermo","xEn":"Temperature rise","xAr":"ارتفاع الحرارة","xu":"K","set":[5,10,15,20,25,30,35],"yEn":"Internal energy rise","yAr":"ارتفاع الطاقة الداخلية","yu":"kJ","model":"lin","a":0.72,"formula":"ΔU = mcΔT","lawEn":"Internal energy rise is proportional to temperature rise.","lawAr":"ارتفاع الطاقة الداخلية يتناسب مع ارتفاع الحرارة.","extEn":"mc","extAr":"mc"},{"u":1,"l":1,"tAr":"التوصيل وقانون فورييه","tEn":"Conduction and Fourier's law","scene":"thermo","xEn":"Temperature difference","xAr":"فرق الحرارة","xu":"K","set":[5,10,15,20,25,30,35],"yEn":"Heat rate","yAr":"معدل الحرارة","yu":"W","model":"lin","a":1.8,"formula":"Q̇ = kAΔT/L","lawEn":"Conduction rate is proportional to temperature difference.","lawAr":"معدل التوصيل يتناسب مع فرق الحرارة.","extEn":"kA/L","extAr":"kA/L"},{"u":1,"l":2,"tAr":"الحمل الحراري","tEn":"Convection","scene":"thermo","xEn":"Surface-air ΔT","xAr":"فرق حرارة السطح والهواء","xu":"K","set":[5,10,15,20,25,30,35],"yEn":"Convective heat rate","yAr":"معدل الحمل","yu":"W","model":"lin","a":2.6,"formula":"Q̇ = hAΔT","lawEn":"Convection rate is proportional to surface ΔT.","lawAr":"معدل الحمل يتناسب مع فرق حرارة السطح.","extEn":"hA","extAr":"hA"},{"u":1,"l":3,"tAr":"الإشعاع وقانون ستيفان-بولتزمان","tEn":"Radiation and Stefan–Boltzmann law","scene":"thermo","xEn":"Absolute temperature","xAr":"الحرارة المطلقة","xu":"K","set":[400,500,600,700,800,900,1000],"yEn":"Radiated power","yAr":"القدرة المشعة","yu":"W","model":"t4","a":2.1e-10,"formula":"P = εσAT⁴","lawEn":"Radiation grows with T to the fourth power.","lawAr":"الإشعاع ينمو مع القوة الرابعة للحرارة.","extEn":"εσA","extAr":"εσA"},{"u":2,"l":0,"tAr":"الشغل الحدي وشغل العمود","tEn":"Boundary and shaft work","scene":"thermo","xEn":"Volume change","xAr":"تغير الحجم","xu":"L","set":[0.5,1,1.5,2,2.5,3,3.5],"yEn":"Boundary work","yAr":"شغل الحد","yu":"kJ","model":"lin","a":0.12,"formula":"W = PΔV","lawEn":"At constant pressure boundary work is PΔV.","lawAr":"عند ضغط ثابت شغل الحد PΔV.","extEn":"Pressure P/1000 (kPa→kJ/L)","extAr":"الضغط P/1000 (kPa→kJ/L)"},{"u":2,"l":1,"tAr":"الحرارة النوعية والإنثالبي","tEn":"Specific heat and enthalpy","scene":"thermo","xEn":"Temperature rise","xAr":"ارتفاع الحرارة","xu":"K","set":[5,10,15,20,25,30,35],"yEn":"Enthalpy rise","yAr":"ارتفاع الإنثالبي","yu":"kJ","model":"lin","a":1.05,"formula":"ΔH = mcpΔT","lawEn":"Enthalpy rise is proportional to temperature rise.","lawAr":"ارتفاع الإنثالبي يتناسب مع ارتفاع الحرارة.","extEn":"mcp","extAr":"mcp"},{"u":2,"l":2,"tAr":"الحرارة الكامنة وتغير الطور","tEn":"Latent heat and phase change","scene":"thermo","xEn":"Mass melted","xAr":"الكتلة المنصهرة","xu":"kg","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Heat absorbed","yAr":"الحرارة الممتصة","yu":"kJ","model":"lin","a":334,"formula":"Q = mL","lawEn":"Melting heat is proportional to mass at fixed temperature.","lawAr":"حرارة الانصهار تتناسب مع الكتلة عند حرارة ثابتة.","extEn":"Latent heat L","extAr":"الحرارة الكامنة L"},{"u":2,"l":3,"tAr":"المكافئ الميكانيكي للحرارة وقانون جول","tEn":"Mechanical equivalent of heat and Joule's law","scene":"thermo","xEn":"Mechanical work in","xAr":"الشغل الميكانيكي الداخل","xu":"kJ","set":[1,2,3,4,5,6,7],"yEn":"Temperature rise","yAr":"ارتفاع الحرارة","yu":"K","model":"lin","a":0.24,"formula":"W = mcΔT","lawEn":"Joule paddle work becomes internal energy.","lawAr":"شغل مجداف جول يصبح طاقة داخلية.","extEn":"1/(mc)","extAr":"1/(mc)"},{"u":3,"l":0,"tAr":"العملية متساوية الحرارة","tEn":"Isothermal process","scene":"thermo","xEn":"Volume ratio ln","xAr":"لوغاريتم نسبة الحجم","xu":"","set":[0.2,0.4,0.6,0.8,1.0,1.2,1.4],"yEn":"Isothermal work","yAr":"الشغل متساوي الحرارة","yu":"kJ","model":"lin","a":2.5,"formula":"W = nRT ln(V2/V1)","lawEn":"Isothermal work is linear in ln volume ratio.","lawAr":"الشغل متساوي الحرارة خطي في لوغاريتم نسبة الحجم.","extEn":"nRT","extAr":"nRT"},{"u":3,"l":1,"tAr":"العملية الأديباتية وعلاقة PV^γ","tEn":"Adiabatic process and PV^γ","scene":"thermo","xEn":"Volume ratio","xAr":"نسبة الحجم","xu":"","set":[1.2,1.4,1.6,1.8,2.0,2.2,2.4],"yEn":"Temperature ratio","yAr":"نسبة الحرارة","yu":"T2/T1","model":"pow04","a":1,"formula":"T2/T1=(V1/V2)^(γ−1)","lawEn":"Adiabatic temperature follows volume ratio power γ−1.","lawAr":"حرارة الأديباتي تتبع قوة نسبة الحجم γ−1.","extEn":"Adiabatic factor","extAr":"عامل الأديباتي"},{"u":3,"l":2,"tAr":"مخطط الضغط-الحجم والشغل كمساحة","tEn":"P–V diagram and work as area","scene":"thermo","xEn":"Pressure","xAr":"الضغط","xu":"kPa","set":[100,150,200,250,300,350,400],"yEn":"Work per cycle area","yAr":"شغل الدورة","yu":"kJ","model":"lin","a":0.004,"formula":"W = ∮P dV","lawEn":"P–V loop area, hence work, scales with pressure level.","lawAr":"مساحة حلقة P–V والشغل يتدرجان مع مستوى الضغط.","extEn":"Volume span","extAr":"مدى الحجم"},{"u":3,"l":3,"tAr":"التمدد الحراري للمواد","tEn":"Thermal expansion of materials","scene":"thermo","xEn":"Temperature rise","xAr":"ارتفاع الحرارة","xu":"K","set":[10,20,30,40,50,60,70],"yEn":"Length increase","yAr":"زيادة الطول","yu":"mm","model":"lin","a":0.024,"formula":"ΔL = αLΔT","lawEn":"Thermal expansion is proportional to temperature rise.","lawAr":"التمدد الحراري يتناسب مع ارتفاع الحرارة.","extEn":"αL","extAr":"αL"},{"u":4,"l":0,"tAr":"الخزان الحراري والمحرك الحراري","tEn":"Thermal reservoir and heat engine","scene":"thermo","xEn":"Heat input","xAr":"الحرارة الداخلة","xu":"kJ","set":[10,20,30,40,50,60,70],"yEn":"Work output","yAr":"الشغل الخارج","yu":"kJ","model":"lin","a":0.34,"formula":"W = ηQin","lawEn":"Engine work is efficiency times heat input.","lawAr":"شغل المحرك الكفاءة في الحرارة الداخلة.","extEn":"Efficiency η","extAr":"الكفاءة η"},{"u":4,"l":1,"tAr":"دورة كارنو والكفاءة القصوى","tEn":"Carnot cycle and maximum efficiency","scene":"thermo","xEn":"Cold temperature","xAr":"حرارة البارد","xu":"K","set":[250,275,300,325,350,375,400],"yEn":"Carnot efficiency","yAr":"كفاءة كارنو","yu":"","model":"carnot600","a":1,"formula":"η = 1−Tc/Th","lawEn":"Carnot efficiency falls linearly as cold side warms.","lawAr":"كفاءة كارنو تسقط خطيًا مع دفء الجانب البارد.","extEn":"1/Th factor","extAr":"عامل 1/Th"},{"u":4,"l":2,"tAr":"الإنتروبيا واتجاه العمليات","tEn":"Entropy and process direction","scene":"thermo","xEn":"Heat transferred","xAr":"الحرارة المنقولة","xu":"kJ","set":[1,2,3,4,5,6,7],"yEn":"Entropy change","yAr":"تغير الإنتروبيا","yu":"kJ/K","model":"lin","a":0.0033,"formula":"ΔS = Qrev/T","lawEn":"Reversible entropy change is heat over temperature.","lawAr":"تغير الإنتروبيا العكسي الحرارة على الحرارة.","extEn":"1/T","extAr":"1/T"},{"u":4,"l":3,"tAr":"دورات رانكين وأوتو وديزل","tEn":"Rankine, Otto and Diesel cycles","scene":"thermo","xEn":"Heat input","xAr":"الحرارة الداخلة","xu":"MW","set":[50,100,150,200,250,300,350],"yEn":"Net power","yAr":"القدرة الصافية","yu":"MW","model":"lin","a":0.38,"formula":"Ẇ = ηQ̇in","lawEn":"Cycle power scales with heat input at fixed efficiency.","lawAr":"قدرة الدورة تتدرج مع الحرارة الداخلة عند كفاءة ثابتة.","extEn":"Cycle efficiency","extAr":"كفاءة الدورة"},{"u":5,"l":0,"tAr":"دورة التبريد بضغط البخار","tEn":"Vapour-compression refrigeration cycle","scene":"thermo","xEn":"Work input","xAr":"الشغل الداخل","xu":"kW","set":[0.5,1,1.5,2,2.5,3,3.5],"yEn":"Cooling rate","yAr":"معدل التبريد","yu":"kW","model":"lin","a":2.8,"formula":"Q̇L = COP·Ẇ","lawEn":"Cooling rate is COP times work input.","lawAr":"معدل التبريد COP في الشغل الداخل.","extEn":"COP","extAr":"COP"},{"u":5,"l":1,"tAr":"معامل الأداء COP","tEn":"Coefficient of performance","scene":"thermo","xEn":"Cold temperature","xAr":"حرارة البارد","xu":"K","set":[240,250,260,270,280,285,290],"yEn":"Carnot COP","yAr":"COP كارنو","yu":"","model":"cop300","a":1,"formula":"COP = Tc/(Th−Tc)","lawEn":"With the hot side fixed at 300 K, refrigerator COP = Tc/(300−Tc) rises as the cold side approaches the hot side.","lawAr":"والجانب الساخن ثابت عند 300 K، فيرتفع COP = Tc/(300−Tc) كلما اقترب البارد من الساخن.","extEn":"Carnot factor","extAr":"عامل كارنو"},{"u":5,"l":2,"tAr":"المضخة الحرارية","tEn":"Heat pump","scene":"thermo","xEn":"Work input","xAr":"الشغل الداخل","xu":"kW","set":[0.5,1,1.5,2,2.5,3,3.5],"yEn":"Heat delivered","yAr":"الحرارة المسلمة","yu":"kW","model":"lin","a":3.6,"formula":"Q̇H = COPHP·Ẇ","lawEn":"Heat pump delivers COP times work.","lawAr":"المضخة الحرارية تسلم COP في الشغل.","extEn":"Heat-pump COP","extAr":"COP المضخة الحرارية"},{"u":5,"l":3,"tAr":"العزل الحراري وترشيد الطاقة","tEn":"Insulation and energy saving","scene":"thermo","xEn":"Insulation thickness","xAr":"سماكة العزل","xu":"cm","set":[1,2,3,4,5,6,7],"yEn":"Heat loss","yAr":"الفقد الحراري","yu":"W","model":"inv","a":90,"formula":"Q̇ ∝ 1/thickness","lawEn":"Thicker insulation cuts loss reciprocally.","lawAr":"العزل الأسمك يقطع الفقد بالمقلوب.","extEn":"Loss constant","extAr":"ثابت الفقد"}],"scr-floyd":[{"u":0,"l":0,"tAr":"الجهد والتيار والمقاومة","tEn":"Voltage, current and resistance","scene":"circuit","xEn":"Voltage","xAr":"الجهد","xu":"V","set":[1,2,3,4,5,6,7],"yEn":"Current","yAr":"التيار","yu":"A","model":"lin","a":0.02,"formula":"I=V/R","lawEn":"Current proportional to voltage.","lawAr":"التيار يتناسب مع الجهد.","extEn":"1/R","extAr":"1/R"},{"u":0,"l":1,"tAr":"قانون أوم والقدرة","tEn":"Ohm's law and power","scene":"circuit","xEn":"Voltage","xAr":"الجهد","xu":"V","set":[2,4,6,8,10,12,14],"yEn":"Power","yAr":"القدرة","yu":"W","model":"sq","a":0.02,"formula":"P=V²/R","lawEn":"Resistor power grows with voltage squared.","lawAr":"قدرة المقاومة تنمو مع مربع الجهد.","extEn":"1/R","extAr":"1/R"},{"u":0,"l":2,"tAr":"التوالي والتوازي","tEn":"Series and parallel","scene":"circuit","xEn":"Supply voltage","xAr":"جهد المصدر","xu":"V","set":[3,6,9,12,15,18,21],"yEn":"Branch current","yAr":"تيار الفرع","yu":"A","model":"lin","a":0.03,"formula":"I=V/Req","lawEn":"Parallel network current scales with supply.","lawAr":"تيار شبكة التوازي يتدرج مع المصدر.","extEn":"1/Req","extAr":"1/Req"},{"u":0,"l":3,"tAr":"قانونا كيرشوف","tEn":"Kirchhoff's laws","scene":"circuit","xEn":"Source E1","xAr":"المصدر E1","xu":"V","set":[4,6,8,10,12,14,16],"yEn":"Main current","yAr":"التيار الرئيسي","yu":"A","model":"lin","a":0.05,"formula":"ΣV=0, ΣI=0","lawEn":"Kirchhoff network current is linear in source voltage.","lawAr":"تيار شبكة كيرشوف خطي في جهد المصدر.","extEn":"Network conductance","extAr":"موصلية الشبكة"},{"u":1,"l":0,"tAr":"مقسم الجهد ومقسم التيار","tEn":"Voltage and current dividers","scene":"circuit","xEn":"Input voltage","xAr":"جهد الدخل","xu":"V","set":[2,4,6,8,10,12,14],"yEn":"Divider output","yAr":"خرج المقسم","yu":"V","model":"lin","a":0.33,"formula":"Vout=Vin·R2/(R1+R2)","lawEn":"Divider output is a fixed fraction of input.","lawAr":"خرج المقسم نسبة ثابتة من الدخل.","extEn":"Divider ratio","extAr":"نسبة المقسم"},{"u":1,"l":1,"tAr":"المقاومة المتغيرة والحساسات","tEn":"Potentiometers and sensors","scene":"circuit","xEn":"Light level","xAr":"مستوى الضوء","xu":"lux","set":[100,200,300,400,500,600,700],"yEn":"Sensor voltage","yAr":"جهد الحساس","yu":"V","model":"log","a":1.4,"formula":"V ∝ log(lux)","lawEn":"LDR divider voltage rises roughly logarithmically.","lawAr":"جهد مقسم LDR يرتفع لوغاريتميًا تقريبًا.","extEn":"Sensor coefficient","extAr":"معامل الحساس"},{"u":1,"l":2,"tAr":"قنطرة ويتستون","tEn":"Wheatstone bridge","scene":"circuit","xEn":"Unknown resistance","xAr":"المقاومة المجهولة","xu":"Ω","set":[100,200,300,400,500,600,700],"yEn":"Bridge imbalance","yAr":"عدم اتزان القنطرة","yu":"mV","model":"lin","a":0.012,"formula":"Rx=R2·R3/R1","lawEn":"Bridge imbalance grows with unknown resistance near balance.","lawAr":"عدم اتزان القنطرة ينمو مع المجهولة قرب الاتزان.","extEn":"Bridge sensitivity","extAr":"حساسية القنطرة"},{"u":1,"l":3,"tAr":"تحميل الفولتميتر وأثره","tEn":"Voltmeter loading","scene":"circuit","xEn":"Source resistance","xAr":"مقاومة المصدر","xu":"kΩ","set":[1,2,3,4,5,6,7],"yEn":"Measured voltage","yAr":"الجهد المقاس","yu":"V","model":"load","a":10,"formula":"Vm=V·Rm/(Rm+Rs)","lawEn":"Voltmeter loading drops reading as source resistance rises.","lawAr":"تحميل الفولتميتر يسقط القراءة مع مقاومة المصدر.","extEn":"Source voltage (10 kΩ meter)","extAr":"جهد المصدر (عداد 10 kΩ)"},{"u":2,"l":0,"tAr":"شحن وتفريغ المكثف وثابت الزمن","tEn":"RC charging and time constant","scene":"circuit","xEn":"Time","xAr":"الزمن","xu":"s","set":[0.2,0.4,0.6,0.8,1.0,1.4,1.8],"yEn":"Capacitor voltage","yAr":"جهد المكثف","yu":"V","model":"expris","a":5,"formula":"Vc=Vs(1−e^(−t/RC))","lawEn":"RC charging rises exponentially to supply.","lawAr":"شحن RC يرتفع أسيًا نحو المصدر.","extEn":"Supply voltage Vs","extAr":"جهد المصدر Vs"},{"u":2,"l":1,"tAr":"الملف والحث الذاتي","tEn":"Inductors and self-inductance","scene":"circuit","xEn":"Frequency","xAr":"التردد","xu":"Hz","set":[100,200,300,400,500,600,700],"yEn":"Inductive reactance","yAr":"المفاعلة الحثية","yu":"Ω","model":"lin","a":0.063,"formula":"XL=2πfL","lawEn":"Inductive reactance is proportional to frequency.","lawAr":"المفاعلة الحثية تتناسب مع التردد.","extEn":"2πL","extAr":"2πL"},{"u":2,"l":2,"tAr":"خاصية الدايود وجهد الركبة","tEn":"Diode characteristic and knee voltage","scene":"circuit","xEn":"Diode voltage","xAr":"جهد الدايود","xu":"V","set":[0.3,0.4,0.5,0.6,0.65,0.7,0.75],"yEn":"Diode current","yAr":"تيار الدايود","yu":"mA","model":"diode","a":1,"formula":"I=Is(e^(V/nVt)−1)","lawEn":"Diode current explodes exponentially past the knee.","lawAr":"تيار الدايود ينفجر أسيًا بعد الركبة.","extEn":"Diode scale","extAr":"مقياس الدايود"},{"u":2,"l":3,"tAr":"التقويم والتنعيم","tEn":"Rectification and smoothing","scene":"circuit","xEn":"Load current","xAr":"تيار الحمل","xu":"mA","set":[10,20,30,40,50,60,70],"yEn":"Ripple voltage","yAr":"جهد التموج","yu":"V","model":"lin","a":0.008,"formula":"Vr≈I/(fC)","lawEn":"Ripple grows with load current.","lawAr":"التموج ينمو مع تيار الحمل.","extEn":"1/(fC)","extAr":"1/(fC)"},{"u":3,"l":0,"tAr":"الترانزستور كمفتاح","tEn":"Transistor as a switch","scene":"circuit","xEn":"Base current","xAr":"تيار القاعدة","xu":"mA","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Collector current","yAr":"تيار المجمع","yu":"mA","model":"lin","a":85,"formula":"Ic=βIb","lawEn":"In active mode collector current is β times base current.","lawAr":"في النشط تيار المجمع β في تيار القاعدة.","extEn":"β","extAr":"β"},{"u":3,"l":1,"tAr":"الترانزستور كمضخم","tEn":"Transistor as an amplifier","scene":"circuit","xEn":"Input amplitude","xAr":"سعة الدخل","xu":"mV","set":[10,20,30,40,50,60,70],"yEn":"Output amplitude","yAr":"سعة الخرج","yu":"V","model":"lin","a":0.045,"formula":"Av=Vout/Vin","lawEn":"Amplifier output is gain times input until clipping.","lawAr":"خرج المضخم الكسب في الدخل حتى القص.","extEn":"Voltage gain","extAr":"كسب الجهد"},{"u":3,"l":2,"tAr":"الزينر ومنظمات الجهد","tEn":"Zener and voltage regulators","scene":"circuit","xEn":"Input voltage","xAr":"جهد الدخل","xu":"V","set":[8,10,12,14,16,18,20],"yEn":"Zener output","yAr":"خرج الزينر","yu":"V","model":"lin","a":0.02,"formula":"Vout≈Vz","lawEn":"Zener regulator output barely moves with input.","lawAr":"خرج منظم الزينر بالكاد يتحرك مع الدخل.","extEn":"Regulation slope","extAr":"ميل التنظيم"},{"u":3,"l":3,"tAr":"نقطة التشغيل والتشبع والقطع","tEn":"Operating point, saturation and cutoff","scene":"circuit","xEn":"Base bias","xAr":"انحياز القاعدة","xu":"µA","set":[10,20,30,40,50,60,70],"yEn":"Collector voltage","yAr":"جهد المجمع","yu":"V","model":"lin","a":-0.09,"formula":"Vc=Vcc−IcRc","lawEn":"Raising bias pulls collector voltage down toward saturation.","lawAr":"رفع الانحياز يسحب جهد المجمع نحو التشبع.","extEn":"−βRc factor","extAr":"عامل −βRc"},{"u":4,"l":0,"tAr":"الفيوز وحماية الدوائر من القصر","tEn":"Fuses and short-circuit protection","scene":"circuit","xEn":"Fault current","xAr":"تيار العطل","xu":"A","set":[1,2,3,4,5,6,7],"yEn":"Fuse heating power","yAr":"قدرة تسخين الفيوز","yu":"W","model":"sq","a":0.08,"formula":"P=I²R","lawEn":"Fuse heating grows with current squared.","lawAr":"تسخين الفيوز ينمو مع مربع التيار.","extEn":"Fuse resistance","extAr":"مقاومة الفيوز"},{"u":4,"l":1,"tAr":"PWM والتحكم في المحركات","tEn":"PWM and motor control","scene":"circuit","xEn":"PWM duty","xAr":"دورة PWM","xu":"%","set":[10,20,30,40,50,60,70],"yEn":"Motor speed","yAr":"سرعة المحرك","yu":"rpm","model":"lin","a":38,"formula":"Vavg=D·Vs","lawEn":"Average motor voltage and speed follow duty cycle.","lawAr":"متوسط جهد المحرك وسرعته يتبعان الدورة.","extEn":"Speed per percent","extAr":"السرعة لكل بالمائة"},{"u":4,"l":2,"tAr":"المحولات والتيار المتردد","tEn":"Transformers and AC","scene":"circuit","xEn":"Primary voltage","xAr":"جهد الابتدائي","xu":"V","set":[10,20,30,40,50,60,70],"yEn":"Secondary voltage","yAr":"جهد الثانوي","yu":"V","model":"lin","a":0.5,"formula":"Vs/Vp=Ns/Np","lawEn":"Transformer voltage ratio equals turns ratio.","lawAr":"نسبة جهد المحول تساوي نسبة اللفات.","extEn":"Turns ratio","extAr":"نسبة اللفات"},{"u":4,"l":3,"tAr":"قياس القدرة والكفاءة","tEn":"Power and efficiency measurement","scene":"circuit","xEn":"Input power","xAr":"قدرة الدخل","xu":"W","set":[10,20,30,40,50,60,70],"yEn":"Output power","yAr":"قدرة الخرج","yu":"W","model":"lin","a":0.86,"formula":"η=Pout/Pin","lawEn":"Output is efficiency times input.","lawAr":"الخرج الكفاءة في الدخل.","extEn":"Efficiency η","extAr":"الكفاءة η"},{"u":5,"l":0,"tAr":"المنطق الثنائي وبوابات AND وOR وNOT","tEn":"Binary logic and AND/OR/NOT gates","scene":"circuit","xEn":"Input A","xAr":"الدخل أ","xu":"V","set":[0,1,2,3,4,5,6],"yEn":"AND output","yAr":"خرج AND","yu":"V","model":"step45","a":5,"formula":"Y=A·B (B=1)","lawEn":"AND output switches high only past logic threshold with B high.","lawAr":"خرج AND يرتفع فقط بعد عتبة المنطق مع B عاليًا.","extEn":"Logic high level","extAr":"مستوى المنطق العالي"},{"u":5,"l":1,"tAr":"جداول الحقيقة","tEn":"Truth tables","scene":"circuit","xEn":"Input combination index","xAr":"رقم تركيبة الدخل","xu":"","set":[0,1,2,3,4,5,6],"yEn":"XOR output","yAr":"خرج XOR","yu":"V","model":"xor","a":5,"formula":"Y=A⊕B","lawEn":"XOR is high exactly when inputs differ.","lawAr":"XOR عالٍ عندما يختلف الدخلان بالضبط.","extEn":"Logic high level","extAr":"مستوى المنطق العالي"},{"u":5,"l":2,"tAr":"من المفاتيح إلى الترانزستورات","tEn":"From switches to transistors","scene":"circuit","xEn":"Gate voltage","xAr":"جهد البوابة","xu":"V","set":[0,1,2,3,4,5,6],"yEn":"Drain current","yAr":"تيار المصرف","yu":"mA","model":"mosfet","a":1,"formula":"Id∝(Vgs−Vth)²","lawEn":"MOSFET current grows quadratically above threshold.","lawAr":"تيار MOSFET ينمو تربيعيًا فوق العتبة.","extEn":"Transconductance factor","extAr":"عامل الناقلية"},{"u":5,"l":3,"tAr":"المختبر الرقمي المتكامل","tEn":"The integrated digital lab","scene":"circuit","xEn":"Input code","xAr":"كود الدخل","xu":"","set":[0,1,2,3,4,5,6],"yEn":"DAC output","yAr":"خرج DAC","yu":"V","model":"lin","a":0.31,"formula":"Vout=code·Vref/16","lawEn":"Digital lab DAC output steps linearly with code.","lawAr":"خرج DAC المختبر الرقمي يتدرج خطيًا مع الكود.","extEn":"Step size","extAr":"حجم الخطوة"}],"scr-arduino":[{"u":0,"l":0,"tAr":"اللوحة والأطراف الرقمية والتناظرية","tEn":"Board, digital and analog pins","scene":"arduino","xEn":"Analog pin voltage","xAr":"جهد الطرف التناظري","xu":"V","set":[0,1,2,3,4,4.5,5],"yEn":"ADC reading","yAr":"قراءة ADC","yu":"counts","model":"lin","a":204.6,"formula":"counts=V·1023/5","lawEn":"ADC counts are proportional to pin voltage.","lawAr":"عدات ADC تتناسب مع جهد الطرف.","extEn":"Counts per volt","extAr":"العدات لكل فولت"},{"u":0,"l":1,"tAr":"setup وloop وبنية الاسكتش","tEn":"setup, loop and sketch structure","scene":"arduino","xEn":"Loop delay","xAr":"تأخير الحلقة","xu":"ms","set":[100,200,300,400,500,600,700],"yEn":"Blink period","yAr":"زمن الوميض","yu":"ms","model":"lin","a":2,"formula":"T=2·delay","lawEn":"Blink period is twice the delay.","lawAr":"زمن الوميض ضعف التأخير.","extEn":"Period factor","extAr":"عامل الزمن"},{"u":0,"l":2,"tAr":"الإخراج الرقمي ووميض الليد","tEn":"Digital output and blinking","scene":"arduino","xEn":"Supply voltage (pin HIGH)","xAr":"جهد المصدر (الطرف عالٍ)","xu":"V","set":[3,3.5,4,4.5,5,5.5,6],"yEn":"LED current","yAr":"تيار الليد","yu":"mA","model":"lin","a":8,"formula":"I = (V − Vf)/R","lawEn":"Digital high drives a fixed LED current through resistor.","lawAr":"العالي الرقمي يقود تيار ليد ثابتًا عبر مقاومة.","extEn":"1/R (mA per volt)","extAr":"تيار الليد"},{"u":1,"l":0,"tAr":"الأزرار والمقاومات الساحبة","tEn":"Buttons and pull resistors","scene":"arduino","xEn":"Pull-up resistance","xAr":"مقاومة السحب","xu":"kΩ","set":[1,2,5,10,20,50,100],"yEn":"Button current (pressed)","yAr":"تيار الزر (مضغوط)","yu":"mA","model":"inv","a":0.2,"formula":"I=V/Rpull","lawEn":"Pull resistor sets button current reciprocally.","lawAr":"مقاومة السحب تحدد تيار الزر بالمقلوب.","extEn":"Supply factor","extAr":"عامل المصدر"},{"u":1,"l":1,"tAr":"PWM والتحكم في السطوع والسرعة","tEn":"PWM, brightness and speed control","scene":"arduino","xEn":"analogWrite value","xAr":"قيمة analogWrite","xu":"","set":[0,51,102,153,204,230,255],"yEn":"Average voltage","yAr":"الجهد المتوسط","yu":"V","model":"lin","a":0.0196,"formula":"Vavg=5·value/255","lawEn":"PWM average voltage is proportional to analogWrite.","lawAr":"متوسط جهد PWM يتناسب مع analogWrite.","extEn":"Volts per count","extAr":"الفولت لكل عدة"},{"u":1,"l":2,"tAr":"القراءة التناظرية والمقاومة المتغيرة","tEn":"Analog reading and potentiometers","scene":"arduino","xEn":"Potentiometer angle","xAr":"زاوية المقاومة المتغيرة","xu":"°","set":[0,30,60,90,120,150,180],"yEn":"ADC reading","yAr":"قراءة ADC","yu":"counts","model":"lin","a":5.68,"formula":"counts=angle·1023/180","lawEn":"Potentiometer ADC reading is linear in angle.","lawAr":"قراءة ADC المقاومة خطية في الزاوية.","extEn":"Counts per degree","extAr":"العدات لكل درجة"},{"u":2,"l":0,"tAr":"حساس الضوء LDR","tEn":"LDR light sensor","scene":"arduino","xEn":"Light level","xAr":"مستوى الضوء","xu":"lux","set":[10,30,100,300,1000,3000,10000],"yEn":"LDR ADC reading","yAr":"قراءة ADC حساس الضوء","yu":"counts","model":"log","a":180,"formula":"counts∝log(lux)","lawEn":"LDR divider reading rises logarithmically with light.","lawAr":"قراءة مقسم LDR ترتفع لوغاريتميًا مع الضوء.","extEn":"Sensor coefficient","extAr":"معامل الحساس"},{"u":2,"l":1,"tAr":"حساس المسافة بالموجات فوق الصوتية","tEn":"Ultrasonic distance sensor","scene":"arduino","xEn":"Obstacle distance","xAr":"بعد العائق","xu":"cm","set":[10,20,30,40,50,60,70],"yEn":"Echo time","yAr":"زمن الصدى","yu":"µs","model":"lin","a":58,"formula":"t=2d/vsound","lawEn":"Echo time is proportional to distance.","lawAr":"زمن الصدى يتناسب مع البعد.","extEn":"2/vsound","extAr":"2/vsound"},{"u":2,"l":2,"tAr":"الشاشة التسلسلية وتصحيح الأخطاء","tEn":"Serial monitor and debugging","scene":"arduino","xEn":"Printed digits","xAr":"عدد الخانات المطبوعة","xu":"digits","set":[0,1,2,3,4,5,6],"yEn":"Serial bytes per line","yAr":"بايتات السطر التسلسلي","yu":"bytes","model":"lin","a":1,"formula":"bytes = digits + 2","lawEn":"Each printed line carries its digits plus carriage return and line feed: two extra bytes on every line.","lawAr":"كل سطر مطبوع يحمل خاناته زائد حرفي نهاية السطر: بايتان إضافيان في كل سطر.","extEn":"Bytes per digit","extAr":"بايت لكل خانة"},{"u":3,"l":0,"tAr":"محرك السيرفو وزاويته","tEn":"Servo motors and angle","scene":"arduino","xEn":"Servo pulse width","xAr":"عرض نبضة السيرفو","xu":"µs","set":[1000,1200,1400,1500,1600,1800,2000],"yEn":"Servo angle","yAr":"زاوية السيرفو","yu":"°","model":"lin","a":0.18,"formula":"angle=(pulse−1000)·0.18","lawEn":"Servo angle is linear in pulse width.","lawAr":"زاوية السيرفو خطية في عرض النبضة.","extEn":"Degrees per µs","extAr":"الدرجات لكل ميكروثانية"},{"u":3,"l":1,"tAr":"محركات DC والتحكم التفاضلي","tEn":"DC motors and differential drive","scene":"arduino","xEn":"PWM duty difference","xAr":"فرق دورة PWM","xu":"%","set":[-60,-40,-20,0,20,40,60],"yEn":"Turning rate","yAr":"معدل الدوران","yu":"°/s","model":"lin","a":1.4,"formula":"ω∝(VR−VL)","lawEn":"Differential drive turning is proportional to wheel speed difference.","lawAr":"دوران القيادة التفاضلية يتناسب مع فرق سرعتي العجلتين.","extEn":"Turn coefficient","extAr":"معامل الدوران"},{"u":3,"l":2,"tAr":"تتبع الخط بحساسين","tEn":"Line following with two sensors","scene":"arduino","xEn":"Sensor offset from line","xAr":"إزاحة الحساس عن الخط","xu":"cm","set":[-3,-2,-1,0,1,2,3],"yEn":"Correction PWM","yAr":"PWM التصحيح","yu":"counts","model":"lin","a":28,"formula":"correction=Kp·error","lawEn":"Line follower correction is proportional to offset error.","lawAr":"تصحيح متتبع الخط يتناسب مع خطأ الإزاحة.","extEn":"Kp","extAr":"Kp"}]};
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){
 return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function f(model,x){
 switch(model){
  case "inv":return 1/x;case "inv2":return 1/(x*x);case "inv4":return Math.pow(x,-4);
  case "sq":return x*x;case "sqrt":return Math.sqrt(Math.max(0,x));
  case "expdecay":return Math.exp(-x/2.2);case "expris":return 1-Math.exp(-x/0.55);
  case "cos":return Math.cos(x*Math.PI/180);case "cos2":return Math.pow(Math.cos(x*Math.PI/180),2);
  case "cos2deg":return Math.pow(Math.cos(Math.asin(Math.min(1,x))),2);
  case "cos2pi":return Math.pow(Math.cos(Math.PI*x),2);
  case "sin":return Math.sin(x*Math.PI/180);case "log":return Math.log10(Math.max(1,x));
  case "t4":return Math.pow(x,4);case "pow04":return Math.pow(x,-0.4);
  case "carnot600":return -x/600;case "cop300":return x/(300-x);
  case "load":return 10/(10+x);case "diode":return Math.exp((x-0.65)/0.05);
  case "step45":return x>2.5?1:0;case "xor":return [0,1,1,0,0,1,1][x]||0;
  case "mosfet":return Math.pow(Math.max(0,x-2),2);case "sqrt":return Math.sqrt(Math.max(0,x));
  default:return x;
 }
}
function interceptOf(d){
 if(d.model==="carnot600")return 1;
 if(d.yEn.indexOf("Photon energy")>=0)return 13.6;
 if(d.yEn.indexOf("Deviation")>=0)return 25;
 if(d.yEn.indexOf("Laser output")>=0)return -3.5;
 if(d.yEn.indexOf("Serial bytes")>=0)return 2;
 if(d.extEn.indexOf("offset")>=0)return 5;
 if(d.yEn.indexOf("Zener")>=0)return 5.1;
 if(d.yEn.indexOf("Collector voltage")>=0)return 12;
 if(d.yEn.indexOf("Servo angle")>=0)return -180;
 if(d.yEn.indexOf("Stopping")>=0)return -1.4;
 if(d.yEn.indexOf("Spectrometer")>=0||d.yEn.indexOf("Measured angle")>=0)return -4;
 if(d.yEn.indexOf("Resultant squared")>=0)return 36;
 if(d.yEn.indexOf("LED current")>=0&&d.scene==="arduino")return -16;
 if(d.yEn.indexOf("Reciprocal image")>=0)return 0.1;
 return 0;
}
function trueY(d,x,variant){
 var a=d.a*[1,0.92,1.08][variant||0];
 return a*f(d.model,x)+interceptOf(d);
}
function scatter(key,amp){
 var h=0;for(var i=0;i<key.length;i++)h=(h*31+key.charCodeAt(i))>>>0;
 return ((h%1000)/1000-0.5)*2*amp;
}
function decimals(v){var a=Math.abs(v);return a>=100?1:a>=10?2:a>=1?3:4;}
function fmt(v){return (+v).toFixed(decimals(v));}
function regression(d,rows){
 if(d.model==="step45"||d.model==="xor"){
  /* logic benches extract the high level itself, not a line slope */
  var hi=Math.max.apply(null,rows.map(function(r){return r.y;}));
  return {slope:hi,inter:0,r2:fitR2(d,rows,hi,0)};
 }
 var n=rows.length,sx=0,sy=0,sxx=0,sxy=0;
 rows.forEach(function(r){var u=f(d.model,r.x);sx+=u;sy+=r.y;sxx+=u*u;sxy+=u*r.y;});
 var den=n*sxx-sx*sx;if(!den)return null;
 var slope=(n*sxy-sx*sy)/den,inter=(sy-slope*sx)/n;
 var ssr=0,sxxc=0,umean=sx/n;
 rows.forEach(function(r){var u=f(d.model,r.x);
  var e=r.y-(slope*u+inter);ssr+=e*e;sxxc+=(u-umean)*(u-umean);});
 var se=(n>2&&sxxc>0)?Math.sqrt(ssr/(n-2)/sxxc):0;
 return {slope:slope,inter:inter,r2:fitR2(d,rows,slope,inter),se:se};
}
function fitR2(d,rows,slope,inter){
 var mean=rows.reduce(function(s,r){return s+r.y;},0)/rows.length;
 var ss=0,sr=0;
 rows.forEach(function(r){ss+=(r.y-mean)*(r.y-mean);
  var e=r.y-(slope*f(d.model,r.x)+inter);sr+=e*e;});
 return ss>0?clamp(1-sr/ss,0,1):1;
}
/* ===== one simulation kind per lesson, book by book ===== */
var KINDS={
"scr-serway":["rod","caliper","vectors","dot","track","accel","freefall","projectile",
 "force","action","friction","buoyancy","work","ramp","power","collision",
 "rotation","flywheel","torque","angular","pendulum","string","standing","sound",
 "ohm","kirchhoff","coil","induction","doubleslit","photoelectric","bohr","rutherford"],
"scr-hecht":["snell","tir","prism","fiber","lens","rays","compound","aberration",
 "coherence","thinfilm","michelson","rings","singleslit","doubleslit","grating","airy",
 "malus","brewster","birefringence","polarimeter","laser","coherdecay","spectrometer","spectrum"],
"scr-cengel":["tank","manometer","density","boyle","heater","conduction","convection","radiation",
 "piston","enthalpy","phase","joule","isothermal","adiabatic","pv","expansion",
 "engine","carnot","entropy","cycles","fridge","cop","heatpump","insulation"],
"scr-floyd":["ohm","powerres","seriespar","kirchhoff","divider","luxsensor","bridge","loading",
 "rc","inductor","diode","rectifier","transswitch","amplifier","zener","loadline",
 "fuse","pwm","transformer","efficiency","logic","truth","mosfet","dac"],
"scr-arduino":["board","blink","led","button","pwmled","pot","ldr","ultrasonic",
 "serial","servo","robot","linefollow"]
};
var KINDMAP={};
Object.keys(BOOKS).forEach(function(scr){
 KINDMAP[scr]={};
 (BOOKS[scr]||[]).forEach(function(d,i){KINDMAP[scr][d.u+"-"+d.l]=(KINDS[scr]||[])[i];});
});
function kindOf(scr,d){
 if(d.kind&&d.kind!=="custom")return d.kind;
 var mapped=KINDMAP[scr]&&KINDMAP[scr][d.u+"-"+d.l];
 if(mapped)return mapped;
 return {mech:"track",wave:"string",circuit:"ohm",optics:"lens",thermo:"heater",
  arduino:"board",modern:"photoelectric"}[d.scene]||"track";
}
function mergeCustomIntoBooks(){
 var custom=window.__ORB_BOOK_CUSTOM||{};
 Object.keys(BOOKS).forEach(function(scr){
  (custom[scr]||[]).forEach(function(d){
   var ix=BOOKS[scr].findIndex(function(x){return x.u===d.u&&x.l===d.l;});
   if(ix>=0)BOOKS[scr][ix]=d;else BOOKS[scr].push(d);
  });
  BOOKS[scr].sort(function(a,b){return a.u-b.u||a.l-b.l;});
 });
}
/* ===== animated apparatus scene, same palette as the core benches ===== */
var C={ink:"#e9f3f0",mut:"#a7c2bb",acc:"#2fd4a7",teal:"#17a37b",amber:"#e8a33d",
 blue:"#6db3f2",red:"#ff7a6b",surf:"#12262a",surf2:"#0e2024",line:"rgba(140,210,198,.35)",
 metal:"#7d99a3",bench:"#274b52",gold:"#ffd166"};
var SERWAY_EXTRA={"0-0": ["إثبات أن كتلة القضيب المنتظم تتناسب مع طوله واستخراج كثافته الخطية λ من ميل الرسم، والتحقق من تجانس الأبعاد في العلاقة m = λL.", "Show that a uniform rod's mass is proportional to its length and extract its linear density λ from the graph slope, checking dimensional homogeneity in m = λL.", "قضيب منتظم قابل للقص أو قضبان بأطوال مختلفة، مسطرة مترية، ميزان ذو كفتين أو ميزان رقمي.", "Uniform rod or rods of different lengths, metre ruler, balance.", "قِس طول كل قضيب بالمسطرة ثم كتلته بالميزان، وكرر عند ستة أطوال متباعدة، ثم ارسم m ضد L واستخرج الميل.", "Measure each rod's length with the ruler and its mass on the balance at six well-spread lengths, plot m against L and take the slope.", "تأكد أن القضيب منتظم السمك، وصفّر الميزان قبل كل قياس، واقرأ المسطرة بعين عمودية عليها.", "Check the rod is uniform, zero the balance before each weighing, and read the ruler with your eye perpendicular to it.", "الكثافة الخطية للقضيب λ = {v} kg/m، والعلاقة خطية كما يتنبأ التحليل البُعدي.", "The rod's linear density is λ = {v} kg/m, and the relation is linear as dimensional analysis predicts.", "none", "", "", "kg/m"], "0-1": ["معايرة مسطرة بها خطأ كسب: مقارنة قراءتها بالطول الحقيقي واستخراج عامل المعايرة k، وتقدير عدم اليقين من أصغر تدريج.", "Calibrate a ruler with a gain error: compare its reading with the true length, extract the calibration factor k, and estimate uncertainty from the least count.", "قدمة ذات ورنية كمرجع، مسطرة مدرجة، قضبان قياس بأطوال معلومة.", "Vernier caliper as reference, graduated ruler, gauge rods of known length.", "ضع كل قضيب معلوم الطول على المسطرة واقرأ الطول المقاس، عند ستة أطوال، ثم ارسم المقاس ضد الحقيقي؛ الميل هو k.", "Place each known-length rod on the ruler and read the measured length at six lengths; plot measured against true, the slope is k.", "حاذِ صفر المسطرة مع طرف القضيب، ولاحظ أن خطأ الكسب نسبة ثابتة لا مقدار ثابت.", "Align the ruler zero with the rod end; a gain error is a fixed fraction, not a fixed offset.", "عامل معايرة المسطرة k = {v}، أي أنها تقرأ نسبة ثابتة من الطول الحقيقي ويجب تصحيح قراءاتها به.", "The ruler calibration factor is k = {v}: it reads a fixed fraction of the true length and its readings must be corrected by it.", "none", "", "", ""], "0-2": ["التحقق عمليًا من جمع متجهين متعامدين بفيثاغورس: رسم R² ضد Fx² فيعطي خطًا ميله واحد ومقطعه Fy².", "Verify Pythagoras for perpendicular vectors: plot R² against Fx² to get a line of slope one and intercept Fy².", "منضدة قوى أو بكرات وأثقال، ميزان زنبركي، منقلة، خيوط.", "Force table or pulleys with weights, spring balance, protractor, strings.", "ثبّت Fy وغيّر Fx عند ست قيم، وقِس المحصلة R في كل مرة، ثم ارسم R² ضد Fx².", "Fix Fy, vary Fx over six values, measure the resultant R each time, then plot R² against Fx².", "تأكد أن المركبتين متعامدتان فعلًا، وأن البكرات حرة الحركة بلا احتكاك مؤثر.", "Make sure the components are truly perpendicular and the pulleys run freely.", "الميل قريب من الواحد كما تتنبأ فيثاغورس، ومن مقطع الرسم Fy = {v} N.", "The slope is near one as Pythagoras predicts, and from the intercept Fy = {v} N.", "sqrtInter", "المركبة الثابتة Fy", "Fixed component Fy", "N"], "0-3": ["قياس الضرب القياسي لمتجهين بدلالة الزاوية بينهما واستخراج حاصل مقداريهما |A||B| من ميل رسم A·B ضد cosθ.", "Measure the dot product of two vectors against the angle between them and extract |A||B| from the slope of A·B against cosθ.", "منضدة قوى، ميزانا زنبرك، منقلة كبيرة.", "Force table, two spring balances, large protractor.", "ثبّت مقداري المتجهين وغيّر الزاوية بينهما عند ست قيم، وسجّل الضرب القياسي، ثم ارسمه ضد cosθ.", "Fix both magnitudes, vary the angle over six values, record the dot product, then plot it against cosθ.", "اقرأ الزاوية من اتجاه المتجهين لا من امتدادهما، ولاحظ انعدام الضرب عند 90 درجة.", "Read the angle between the vector directions, and note the product vanishing at 90 degrees.", "حاصل مقداري المتجهين |A||B| = {v} N·m، والضرب القياسي يتبع cosθ تمامًا.", "The product of magnitudes is |A||B| = {v} N·m, and the dot product follows cosθ exactly.", "none", "", "", "N·m"], "1-0": ["دراسة حركة منتظمة على مسار هوائي: قياس الموضع بدلالة الزمن واستخراج السرعة من ميل رسم x ضد t.", "Study uniform motion on an air track: measure position against time and extract the velocity from the slope of x against t.", "مسار هوائي وعربة، بوابات ضوئية ومؤقّت، مسطرة على المسار.", "Air track and glider, photogates and timer, ruler along the track.", "ادفع العربة دفعة خفيفة وسجّل موضعها عند ستة أزمنة، ثم ارسم x ضد t؛ الميل هو السرعة والمقطع هو الموضع الابتدائي.", "Give the glider a gentle push, record its position at six times, then plot x against t; slope is velocity, intercept the starting position.", "سوِّ المسار أفقيًا حتى لا تتسارع العربة، ولا تدفعها أثناء القياس.", "Level the track so the glider does not accelerate, and do not push it during measurement.", "سرعة العربة v = {v} m/s ثابتة، فالحركة منتظمة والإزاحة تتناسب مع الزمن.", "The glider velocity is v = {v} m/s, constant: the motion is uniform and displacement is proportional to time.", "none", "", "", "m/s"], "1-1": ["قياس عجلة عربة تنطلق من السكون: رسم الإزاحة ضد مربع الزمن فيعطي خطًا مستقيمًا ميله نصف العجلة.", "Measure the acceleration of a cart starting from rest: displacement against time squared gives a straight line of slope a/2.", "مسار مائل أو عربة بخيط وثقل، بوابات ضوئية، مسطرة.", "Inclined track or cart with string and weight, photogates, ruler.", "أطلق العربة من السكون وسجّل إزاحتها عند ستة أزمنة، ثم ارسم x ضد t² واستخرج العجلة من ضعف الميل.", "Release the cart from rest, record displacement at six times, plot x against t² and double the slope for the acceleration.", "تأكد أن الانطلاق من السكون فعلًا، وأن قوة الشد ثابتة طوال الحركة.", "Ensure the start is truly from rest and the pulling force stays constant.", "عجلة العربة a = {v} m/s²، والإزاحة تتناسب مع مربع الزمن كما تقول معادلات الحركة.", "The cart acceleration is a = {v} m/s², and displacement grows with time squared as the equations of motion state.", "dbl", "العجلة a", "Acceleration a", "m/s²"], "1-2": ["قياس عجلة الجاذبية g بسقوط حر: رسم مربع زمن السقوط ضد الارتفاع فيعطي خطًا ميله 2/g.", "Measure g by free fall: fall time squared against height gives a line of slope 2/g.", "كرة معدنية، مصيدة سقوط وبوابة ضوئية أو ساعة إيقاف، مسطرة مترية، حامل.", "Metal ball, drop trap with photogate or stopwatch, metre ruler, stand.", "أسقط الكرة من ستة ارتفاعات متباعدة وسجّل زمن السقوط في كل مرة، ثم ارسم t² ضد h واستخرج g.", "Drop the ball from six well-spread heights, record the fall time each time, plot t² against h and extract g.", "أطلق الكرة دون دفع، وقِس الارتفاع من أسفل الكرة إلى سطح المصيدة.", "Release without pushing, and measure height from the ball's underside to the trap surface.", "عجلة الجاذبية المستخرجة g = {v} m/s²، قارنها بالقيمة القياسية 9.81 m/s² واحسب خطأك.", "The extracted g = {v} m/s²; compare with the standard 9.81 m/s² and state your error.", "inv2", "عجلة الجاذبية g", "Gravitational acceleration g", "m/s²"], "1-3": ["دراسة حركة المقذوف عند زاوية إطلاق 45 درجة: قياس المدى بدلالة سرعة الإطلاق واستخراج g من ميل رسم R ضد v².", "Study projectile motion at 45 degrees: measure range against launch speed and extract g from the slope of R against v².", "قاذف زنبركي بزاوية قابلة للضبط، بوابتا قياس سرعة، شريط قياس، ورق كربون على الأرض.", "Spring launcher with adjustable angle, two speed photogates, measuring tape, carbon paper on the floor.", "اضبط الزاوية على 45 درجة وأطلق الكرة عند ست سرعات، وسجّل المدى في كل مرة، ثم ارسم R ضد v².", "Set the angle to 45 degrees, launch at six speeds, record the range each time, then plot R against v².", "ثبّت ارتفاع فوهة القاذف وقِس المدى من أسفلها، وكرر كل إطلاق للتأكد من موضع السقوط.", "Keep the muzzle height fixed, measure range from below it, and repeat each launch to confirm the landing spot.", "من ميل الرسم g = {v} m/s²، والمدى يتناسب مع مربع سرعة الإطلاق عند زاوية ثابتة.", "From the slope, g = {v} m/s², and range is proportional to launch speed squared at fixed angle.", "inv", "عجلة الجاذبية g", "Gravitational acceleration g", "m/s²"], "2-0": ["التحقق من قانون نيوتن الثاني: قياس عجلة عربة بدلالة القوة المحصلة واستخراج كتلتها من مقلوب ميل رسم a ضد F.", "Verify Newton's second law: measure a cart's acceleration against net force and get its mass from the inverse slope of a against F.", "مسار هوائي وعربة، خيط وبكرة وأثقال معلقة، بوابات ضوئية، ميزان.", "Air track and glider, string, pulley and hanging weights, photogates, balance.", "غيّر الثقل المعلق عند ست قيم للقوة وسجّل العجلة في كل مرة مع ثبات كتلة العربة، ثم ارسم a ضد F.", "Vary the hanging weight over six forces, record acceleration each time with the glider mass fixed, then plot a against F.", "عوّض الاحتكاك بإمالة خفيفة للمسار، وانقل الأثقال بين العربة والحامل حتى تبقى الكتلة الكلية ثابتة.", "Compensate friction with a slight track tilt, and transfer weights between glider and hanger so total mass stays constant.", "كتلة العربة من مقلوب الميل m = {v} kg، والعجلة تتناسب طرديًا مع القوة المحصلة.", "The glider mass from the inverse slope is m = {v} kg, and acceleration is proportional to net force.", "inv", "كتلة العربة m", "Glider mass m", "kg"], "2-1": ["التحقق من قانون نيوتن الثالث: قياس قوة الفعل ورد الفعل بين جسمين وإثبات تساويهما مقدارًا وتضادهما اتجاهًا.", "Verify Newton's third law: measure action and reaction between two bodies and show they are equal and opposite.", "عربتان على مسار، ميزانا زنبرك أو حسّاسا قوة، مصدّ زنبركي.", "Two carts on a track, two spring balances or force sensors, spring bumper.", "ادفع العربة الأولى بقوى مختلفة عند ست قيم وسجّل قراءة كل حسّاس، ثم ارسم رد الفعل ضد الفعل.", "Push the first cart with six different forces, record both sensor readings, then plot reaction against action.", "صفّر الحسّاسين قبل الدفع، وادفع ببطء حتى تكون القراءة مستقرة.", "Zero both sensors before pushing, and push slowly for a steady reading.", "نسبة رد الفعل إلى الفعل = {v}، أي قوتان متساويتان ومتضادتان كما يقول القانون الثالث.", "The reaction-to-action ratio is {v}: equal and opposite forces, as the third law states.", "none", "", "", ""], "2-2": ["قياس معامل الاحتكاك الحركي بين سطحين: رسم قوة الاحتكاك ضد القوة العمودية فيعطي خطًا ميله μk.", "Measure the kinetic friction coefficient between two surfaces: friction force against normal force gives a line of slope μk.", "قالب خشبي، ميزان زنبركي، أثقال إضافية، سطح أفقي.", "Wooden block, spring balance, extra weights, horizontal surface.", "اسحب القالب بسرعة ثابتة وسجّل قوة الشد عند ست قيم للحمل، ثم ارسم fk ضد N.", "Pull the block at constant speed, record the pull at six loads, then plot fk against N.", "اسحب أفقيًا وبسرعة ثابتة حتى تساوي قوة الشد الاحتكاك، ولا تخلط بين الاحتكاك الساكن والحركي.", "Pull horizontally at constant speed so pull equals friction, and do not confuse static with kinetic friction.", "معامل الاحتكاك الحركي μk = {v}، وقوة الاحتكاك تتناسب مع القوة العمودية لا مع مساحة التلامس.", "The kinetic friction coefficient is μk = {v}, and friction is proportional to the normal force, not the contact area.", "none", "", "", ""], "2-3": ["التحقق من قاعدة أرشميدس: قياس قوة الطفو بدلالة الحجم المغمور واستخراج كثافة السائل من الميل.", "Verify Archimedes' principle: measure buoyant force against immersed volume and extract the liquid density from the slope.", "مخبار مدرج به ماء، جسم قابل للغمر بأحجام مختلفة، ميزان زنبركي، خيط.", "Graduated cylinder with water, immersible body, spring balance, string.", "اغمر الجسم عند ستة أحجام مغمورة وسجّل نقص الوزن الظاهري وهو قوة الطفو، ثم ارسم Fb ضد V.", "Immerse the body to six immersed volumes, record the apparent weight loss as the buoyant force, then plot Fb against V.", "لا تدع الجسم يلامس قاع المخبار أو جداره، وانتظر سكون سطح الماء قبل القراءة.", "Keep the body off the cylinder bottom and walls, and wait for the water surface to settle before reading.", "كثافة السائل من الميل ρ = {v} kg/m³، وقوة الطفو تساوي وزن السائل المزاح.", "The liquid density from the slope is ρ = {v} kg/m³, and buoyancy equals the weight of displaced liquid.", "rho", "كثافة السائل ρ", "Liquid density ρ", "kg/m³"], "3-0": ["قياس الشغل المبذول بقوة ثابتة بدلالة الإزاحة واستخراج القوة من ميل رسم W ضد d، وربطه بنظرية الشغل والطاقة.", "Measure work done by a constant force against displacement and extract the force from the slope of W against d.", "عربة على مسار، ميزان زنبركي أو حسّاس قوة، مسطرة، بوابات سرعة.", "Cart on a track, spring balance or force sensor, ruler, speed gates.", "اسحب العربة بقوة ثابتة وسجّل الشغل عند ست إزاحات، ثم ارسم W ضد d؛ الميل هو القوة.", "Pull the cart with a constant force, record work at six displacements, then plot W against d; the slope is the force.", "حافظ على اتجاه القوة موازيًا للإزاحة، فالشغل هو مركبة القوة في اتجاه الحركة فقط.", "Keep the force parallel to the displacement: only that component does work.", "القوة الثابتة F = {v} N، والشغل يتراكم خطيًا مع الإزاحة ويظهر كزيادة في طاقة الحركة.", "The constant force is F = {v} N, and work accumulates linearly with displacement as kinetic energy gain.", "none", "", "", "N"], "3-1": ["دراسة طاقة الوضع الجاذبية: قياسها بدلالة الارتفاع واستخراج وزن الجسم من ميل رسم U ضد h.", "Study gravitational potential energy: measure it against height and extract the weight from the slope of U against h.", "كتلة معلومة، حامل ومسطرة رأسية، ميزان، وسادة سقوط أو حسّاس طاقة.", "Known mass, stand with vertical ruler, balance, drop pad or energy sensor.", "ارفع الكتلة إلى ستة ارتفاعات وسجّل طاقة وضعها في كل مرة، ثم ارسم U ضد h.", "Raise the mass to six heights, record its potential energy each time, then plot U against h.", "اختر مستوى إسناد واحدًا لقياس الارتفاعات كلها، وقِس من مركز الكتلة.", "Use one reference level for all heights, measured to the centre of the mass.", "وزن الجسم mg = {v} N ومنه كتلته m = {v2} kg، وطاقة الوضع تتناسب مع الارتفاع.", "The weight is mg = {v} N, giving mass m = {v2} kg, and potential energy is proportional to height.", "divg", "كتلة الجسم m", "Mass m", "kg"], "3-2": ["قياس قدرة محرك صغير: تسجيل الطاقة المسلمة بدلالة الزمن واستخراج القدرة من ميل رسم E ضد t.", "Measure a small motor's power: record delivered energy against time and extract power from the slope of E against t.", "محرك صغير يرفع ثقلًا أو يسخّن ماء، عدّاد طاقة أو فولتميتر وأميتر، ساعة إيقاف.", "Small motor lifting a weight or heating water, energy meter or voltmeter and ammeter, stopwatch.", "شغّل المحرك وسجّل الطاقة المسلمة عند ستة أزمنة، ثم ارسم E ضد t؛ الميل هو القدرة.", "Run the motor, record delivered energy at six times, then plot E against t; the slope is the power.", "انتظر استقرار سرعة المحرك قبل بدء التوقيت، فقدرة البدء عابرة.", "Wait for the motor speed to settle before timing; starting power is transient.", "قدرة المحرك P = {v} W، والطاقة المسلمة تتراكم بمعدل ثابت.", "The motor power is P = {v} W, with energy delivered at a constant rate.", "none", "", "", "W"], "3-3": ["التحقق من نظرية الدفع وكمية الحركة: قياس تغير كمية حركة عربة بدلالة الدفع المؤثر عليها.", "Verify the impulse-momentum theorem: measure a cart's momentum change against the impulse applied to it.", "مسار وعربة، حسّاس قوة، بوابات سرعة، مصدّ زنبركي.", "Track and cart, force sensor, speed gates, spring bumper.", "اصدم العربة بدفعات مختلفة عند ست قيم وسجّل تغير كمية حركتها، ثم ارسم Δp ضد J.", "Strike the cart with six different impulses, record its momentum change, then plot Δp against J.", "قِس السرعة قبل الصدمة وبعدها مباشرة حتى لا يتدخل الاحتكاك.", "Measure speed just before and just after impact so friction does not interfere.", "نسبة Δp إلى J = {v}، أي الدفع يساوي تغير كمية الحركة تمامًا.", "The ratio Δp/J = {v}: impulse equals the momentum change exactly.", "none", "", "", ""], "4-0": ["دراسة الحركة الدورانية المنتظمة: قياس الزاوية المقطوعة بدلالة الزمن واستخراج السرعة الزاوية من الميل.", "Study uniform rotation: measure angle turned against time and extract angular velocity from the slope.", "قرص دوّار أو منضدة دوارة، علامة على الحافة، مؤقّت وبوابة ضوئية، منقلة دائرية.", "Rotating disk or turntable, rim marker, timer and photogate, circular protractor.", "دوّر القرص بسرعة ثابتة وسجّل الزاوية المقطوعة عند ستة أزمنة، ثم ارسم θ ضد t.", "Spin the disk at constant speed, record angle turned at six times, then plot θ against t.", "انتظر ثبات السرعة قبل القياس، وعدّ اللفات الكاملة مضافًا إليها الكسر الأخير.", "Wait for steady speed before measuring, counting whole turns plus the final fraction.", "السرعة الزاوية ω = {v} rad/s ثابتة، فالزاوية المقطوعة تتناسب مع الزمن.", "The angular velocity is ω = {v} rad/s, constant, so angle turned is proportional to time.", "none", "", "", "rad/s"], "4-1": ["قياس عزم قصور قرص دوّار من طاقة حركته الدورانية: رسم K ضد ω² فيعطي خطًا ميله نصف عزم القصور.", "Measure a disk's moment of inertia from its rotational kinetic energy: K against ω² gives a line of slope I/2.", "قرص دوّار على محور، حسّاس سرعة زاوية، مصدر طاقة أو ثقل ساقط لقياس الطاقة.", "Disk on an axle, angular speed sensor, falling weight to meter the energy input.", "دوّر القرص عند ست سرعات زاوية وسجّل طاقة حركته الدورانية في كل مرة، ثم ارسم K ضد ω².", "Spin the disk at six angular speeds, record its rotational kinetic energy each time, then plot K against ω².", "قلّل احتكاك المحور بالتزييت، وقِس السرعة فور انتهاء إمداد الطاقة.", "Minimise axle friction and measure speed immediately after the energy input ends.", "عزم قصور القرص I = {v} kg·m²، وطاقة الحركة الدورانية تتناسب مع مربع السرعة الزاوية.", "The disk moment of inertia is I = {v} kg·m², and rotational energy grows with angular speed squared.", "dbl", "عزم القصور I", "Moment of inertia I", "kg·m²"], "4-2": ["التحقق من قانون نيوتن الثاني للدوران: قياس العجلة الزاوية بدلالة العزم واستخراج عزم القصور من مقلوب الميل.", "Verify Newton's second law for rotation: angular acceleration against torque, with moment of inertia from the inverse slope.", "قرص دوّار، خيط ملفوف على محور وأثقال معلقة، بوابة ضوئية، مسطرة لقياس نصف قطر المحور.", "Rotating disk, string wound on the axle with hanging weights, photogate, ruler for axle radius.", "غيّر الثقل المعلق عند ست قيم للعزم وسجّل العجلة الزاوية، ثم ارسم α ضد τ.", "Vary the hanging weight over six torques, record angular acceleration, then plot α against τ.", "اجعل الخيط مماسيًا للمحور حتى يكون العزم F في r كاملًا، وابدأ من السكون كل مرة.", "Keep the string tangent to the axle so torque is fully F times r, and start from rest each time.", "عزم قصور القرص I = {v} kg·m²، والعجلة الزاوية تتناسب مع العزم المحصل.", "The disk moment of inertia is I = {v} kg·m², and angular acceleration is proportional to net torque.", "inv", "عزم القصور I", "Moment of inertia I", "kg·m²"], "4-3": ["إثبات حفظ كمية الحركة الزاوية: تغيير عزم القصور أثناء الدوران وقياس السرعة الزاوية، فيبقى حاصل ضربهما ثابتًا.", "Show conservation of angular momentum: change the moment of inertia while spinning and measure angular speed; their product stays constant.", "منضدة دوارة، كتلتان منزلقتان على قضيب، حسّاس سرعة زاوية.", "Turntable, two sliding masses on a rod, angular speed sensor.", "حرّك الكتلتين إلى ستة أوضاع تعطي قيمًا مختلفة لعزم القصور وسجّل السرعة الزاوية، ثم ارسم ω ضد 1/I.", "Move the masses to six positions giving different moments of inertia, record angular speed, then plot ω against 1/I.", "حرّك الكتلتين بتماثل حول المحور حتى لا يهتز القرص، وقِس بسرعة قبل أن يبطئه الاحتكاك.", "Move both masses symmetrically so the disk does not wobble, and measure quickly before friction slows it.", "كمية الحركة الزاوية المحفوظة L = {v} kg·m²/s، فكلما قلّ عزم القصور زادت السرعة الزاوية.", "The conserved angular momentum is L = {v} kg·m²/s: smaller inertia, faster spin.", "none", "", "", "kg·m²/s"], "5-0": ["قياس g بالبندول البسيط: رسم مربع الزمن الدوري ضد طول الخيط فيعطي خطًا ميله 4π²/g.", "Measure g with a simple pendulum: period squared against string length gives a line of slope 4π²/g.", "كرة معدنية صغيرة، خيط رفيع، حامل، مسطرة، ساعة إيقاف أو بوابة ضوئية، منقلة.", "Small metal bob, fine string, stand, ruler, stopwatch or photogate, protractor.", "غيّر طول الخيط عند ست قيم، وقِس زمن عشرين ذبذبة في كل مرة لتحصل على الزمن الدوري، ثم ارسم T² ضد L.", "Vary the string length over six values, time twenty swings each time for the period, then plot T² against L.", "أبقِ سعة الذبذبة صغيرة أقل من عشر درجات، وقِس الطول حتى مركز الكرة.", "Keep the swing amplitude under ten degrees, and measure length to the bob's centre.", "من ميل الرسم g = {v} m/s²، والزمن الدوري يعتمد على الطول وحده لا على كتلة الكرة.", "From the slope, g = {v} m/s², and the period depends on length alone, not the bob mass.", "gpend", "عجلة الجاذبية g", "Gravitational acceleration g", "m/s²"], "5-1": ["دراسة سرعة الموجة على وتر مشدود: قياس مربع السرعة بدلالة قوة الشد واستخراج الكثافة الخطية للوتر.", "Study wave speed on a stretched string: speed squared against tension gives the string's linear density.", "وتر أو سلك رفيع، بكرة وأثقال للشد، هزّاز أو نبضات يدوية، مسطرة وساعة إيقاف.", "String or thin wire, pulley and weights for tension, vibrator or hand pulses, ruler and stopwatch.", "غيّر قوة الشد عند ست قيم وقِس سرعة النبضة على الوتر في كل مرة، ثم ارسم v² ضد T.", "Vary the tension over six values, measure pulse speed on the string each time, then plot v² against T.", "قِس طول الوتر المشدود فقط بين نقطتي التثبيت، وشدّ بلا التواء.", "Measure only the stretched length between the fixed points, with no twisting.", "الكثافة الخطية للوتر μ = {v} kg/m، وسرعة الموجة تزيد مع جذر قوة الشد.", "The string linear density is μ = {v} kg/m, and wave speed grows with the square root of tension.", "inv", "الكثافة الخطية μ", "Linear density μ", "kg/m"], "5-2": ["دراسة الموجات الموقوفة على وتر: قياس تردد الرنين بدلالة رقم التوافقية واستخراج التردد الأساسي.", "Study standing waves on a string: resonant frequency against harmonic number gives the fundamental frequency.", "وتر مشدود بين مثبتين، هزّاز بتردد متغير أو مولد إشارة ومكبر، مسطرة.", "String fixed at both ends, variable-frequency vibrator or signal generator, ruler.", "ارفع التردد ببطء حتى تظهر كل توافقية من الأولى إلى السابعة وسجّل ترددها، ثم ارسم fn ضد n.", "Raise the frequency slowly until each harmonic from first to seventh appears, record its frequency, then plot fn against n.", "تأكد من عدّ البطون لا العقد، وانتظر استقرار النمط قبل تسجيل التردد.", "Count antinodes, not nodes, and wait for the pattern to stabilise before recording.", "التردد الأساسي للوتر f1 = {v} Hz، وترددات التوافقيات مضاعفات صحيحة له.", "The string fundamental is f1 = {v} Hz, and harmonics are its integer multiples.", "none", "", "", "Hz"], "5-3": ["قياس سرعة الصوت في الهواء بأنبوب الرنين: قياس الطول الموجي بدلالة مقلوب التردد فيعطي الميل سرعة الصوت.", "Measure the speed of sound in air with a resonance tube: wavelength against inverse frequency gives the sound speed as slope.", "أنبوب رنين بمكبس أو ماء، شوكات رنانة أو مولد تردد وسماعة، مسطرة.", "Resonance tube with piston or water, tuning forks or frequency generator with speaker, ruler.", "عند ستة ترددات حرّك المكبس حتى يشتد الصوت وسجّل الطول الموجي، ثم ارسم λ ضد 1/f.", "At six frequencies move the piston until the sound peaks, record the wavelength, then plot λ against 1/f.", "اقترب من موضع الرنين من الجهتين وخذ المتوسط، فذروة الشدة عريضة قليلًا.", "Approach resonance from both sides and average; the loudness peak is slightly broad.", "سرعة الصوت في هواء المعمل v = {v} m/s، قارنها بالقيمة القياسية عند درجة حرارة الغرفة.", "The speed of sound in the lab air is v = {v} m/s; compare with the standard value at room temperature.", "none", "", "", "m/s"], "6-0": ["التحقق من قانون أوم: قياس التيار بدلالة الجهد على مقاومة واستخراج قيمتها من مقلوب ميل رسم I ضد V.", "Verify Ohm's law: current against voltage across a resistor, with its value from the inverse slope of I against V.", "مصدر جهد متغير، مقاومة، أميتر وفولتميتر أو ملتيميتر، أسلاك توصيل.", "Variable power supply, resistor, ammeter and voltmeter or multimeter, leads.", "غيّر الجهد عند ست قيم وسجّل التيار في كل مرة، ثم ارسم I ضد V.", "Vary the voltage over six values, record the current each time, then plot I against V.", "لا ترفع الجهد حتى تسخن المقاومة فتتغير قيمتها، وافصل الدائرة بين القراءات.", "Do not raise the voltage until the resistor heats and drifts; switch off between readings.", "قيمة المقاومة R = {v} Ω، والتيار يتناسب طرديًا مع الجهد كما يقول قانون أوم.", "The resistance is R = {v} Ω, and current is proportional to voltage as Ohm's law states.", "inv", "المقاومة R", "Resistance R", "Ω"], "6-1": ["دراسة توصيل المقاومات وقوانين كيرشوف: قياس التيار الرئيسي بدلالة جهد المصدر واستخراج المقاومة المكافئة للشبكة.", "Study resistor networks and Kirchhoff's laws: main current against supply voltage gives the network equivalent resistance.", "لوحة دوائر بمقاومات على التوالي والتوازي، مصدر جهد، أميتر وفولتميتر.", "Circuit board with series-parallel resistors, power supply, ammeter and voltmeter.", "غيّر جهد المصدر عند ست قيم وسجّل التيار الرئيسي، ثم ارسم I ضد V واستخرج المقاومة المكافئة.", "Vary the supply voltage over six values, record the main current, plot I against V and extract the equivalent resistance.", "تحقق أن مجموع التيارات عند أي عقدة صفر، وأن مجموع الجهود حول أي حلقة صفر.", "Check that currents at any junction sum to zero, and voltages around any loop sum to zero.", "المقاومة المكافئة للشبكة Req = {v} Ω، والشبكة كلها تتصرف كمقاومة واحدة أمام المصدر.", "The network equivalent resistance is Req = {v} Ω: the whole network acts as one resistor to the supply.", "inv", "المقاومة المكافئة Req", "Equivalent resistance Req", "Ω"], "6-2": ["قياس المجال المغناطيسي لملف بدلالة التيار المار فيه واستخراج ثابت الملف من ميل رسم B ضد I.", "Measure a coil's magnetic field against its current and extract the coil constant from the slope of B against I.", "ملف لولبي أو دائري، مصدر تيار، أميتر، حسّاس هول أو بوصلة صغيرة، مسطرة.", "Solenoid or circular coil, current supply, ammeter, Hall sensor or small compass, ruler.", "ثبّت حسّاس هول في مركز الملف وغيّر التيار عند ست قيم وسجّل المجال، ثم ارسم B ضد I.", "Fix the Hall sensor at the coil centre, vary the current over six values, record the field, then plot B against I.", "صفّر قراءة الحسّاس بعيدًا عن الملف لطرح مجال الأرض، ولا تحركه أثناء القياس.", "Zero the sensor away from the coil to subtract Earth's field, and do not move it during measurement.", "ثابت الملف k = {v} mT/A، والمجال يتناسب طرديًا مع التيار وينعكس بانعكاسه.", "The coil constant is k = {v} mT/A, and the field is proportional to current and reverses with it.", "none", "", "", "mT/A"], "6-3": ["التحقق من قانون فاراداي للحث: قياس القوة الدافعة المستحثة بدلالة معدل تغير الفيض واستخراج عدد لفات الملف.", "Verify Faraday's law: induced EMF against rate of flux change gives the coil's number of turns.", "ملفان متحدا المحور، مولد إشارة أو مغناطيس متحرك، فولتميتر حساس أو أوسيلوسكوب.", "Two coaxial coils, signal generator or moving magnet, sensitive voltmeter or oscilloscope.", "غيّر معدل تغير الفيض عند ست قيم وسجّل القوة الدافعة المستحثة، ثم ارسم ε ضد dΦ/dt.", "Vary the flux change rate over six values, record the induced EMF, then plot ε against dΦ/dt.", "تذكر أن الفيض الثابت لا يولّد شيئًا مهما كان كبيرًا؛ المعدل وحده هو المؤثر.", "Remember a steady flux induces nothing however large; only its rate of change matters.", "عدد لفات الملف N = {v} لفة، والقوة الدافعة المستحثة تتناسب مع معدل تغير الفيض.", "The coil has N = {v} turns, and induced EMF is proportional to the rate of flux change.", "x1000", "عدد اللفات N", "Number of turns N", ""], "7-0": ["دراسة تداخل الشق المزدوج: قياس البعد بين الهدب بدلالة مقلوب البعد بين الشقين واستخراج الطول الموجي للضوء.", "Study double-slit interference: fringe spacing against inverse slit separation gives the light wavelength.", "مصدر ضوء أحادي اللون أو ليزر، شريحة شق مزدوج قابلة للتبديل، شاشة، مسطرة، شريط قياس للمسافة.", "Monochromatic source or laser, interchangeable double-slit slide, screen, ruler, tape for distance.", "بدّل البعد بين الشقين عند ست قيم وقِس البعد بين هدبتين متتاليتين على الشاشة، ثم ارسم Δy ضد 1/d.", "Change the slit separation over six values, measure fringe spacing on the screen, then plot Δy against 1/d.", "قِس عرض عشر هدب واقسم على عشرة لتقليل خطأ القراءة، وثبّت بعد الشاشة عند متر واحد.", "Measure ten fringes and divide by ten to cut reading error, keeping the screen one metre away.", "الطول الموجي للضوء λ = {v} nm، وكلما تقارب الشقان اتسعت الهدب.", "The light wavelength is λ = {v} nm, and closer slits give wider fringes.", "lam", "الطول الموجي λ", "Wavelength λ", "nm"], "7-1": ["دراسة التأثير الكهروضوئي: قياس جهد الإيقاف بدلالة تردد الضوء واستخراج ثابت بلانك من ميل الرسم.", "Study the photoelectric effect: stopping potential against light frequency gives Planck's constant from the slope.", "خلية كهروضوئية، مصادر ضوء بترددات معلومة أو مرشحات، فولتميتر حساس، مصدر جهد معاكس.", "Photocell, light sources of known frequency or filters, sensitive voltmeter, retarding supply.", "عند ستة ترددات ارفع الجهد المعاكس حتى ينعدم التيار وسجّل جهد الإيقاف، ثم ارسم V0 ضد f.", "At six frequencies raise the retarding voltage until current stops, record the stopping potential, then plot V0 against f.", "اعمل في إضاءة خافتة حتى لا يتسرب ضوء غريب إلى الخلية، وانتظر استقرار التيار.", "Work in dim light so stray light does not reach the cell, and wait for the current to settle.", "ثابت بلانك من الميل h = {v} ×10⁻³⁴ J·s، ومقطع الرسم يعطي دالة شغل المعدن.", "Planck's constant from the slope is h = {v} ×10⁻³⁴ J·s, and the intercept gives the metal work function.", "planck", "ثابت بلانك h", "Planck constant h", "×10⁻³⁴ J·s"], "7-2": ["دراسة طيف الهيدروجين ونموذج بور: رسم طاقة الفوتون ضد 1/n² فيعطي خطًا ميله سالب طاقة ريدبرج.", "Study the hydrogen spectrum and Bohr model: photon energy against 1/n² gives a line whose slope is minus the Rydberg energy.", "أنبوب هيدروجين ومصدر جهد عالٍ، مطياف أو محزز حيود، مسطرة زوايا.", "Hydrogen tube with high-voltage supply, spectrometer or diffraction grating, angle scale.", "قِس طاقة فوتونات الانتقالات إلى المستوى الأول من ستة مستويات علوية، ثم ارسم E ضد 1/n².", "Measure photon energies for transitions to the first level from six upper levels, then plot E against 1/n².", "ميّز خطوط الهيدروجين عن خطوط الشوائب بلونها ومواضعها المعروفة.", "Distinguish hydrogen lines from impurity lines by their known colours and positions.", "طاقة ريدبرج R = {v} eV، وطاقات المستويات تتبع قانون 1/n² كما تنبأ بور.", "The Rydberg energy is R = {v} eV, and level energies follow the 1/n² law Bohr predicted.", "neg", "طاقة ريدبرج R", "Rydberg energy R", "eV"], "7-3": ["محاكاة تجربة رذرفورد: عدّ جسيمات ألفا المتشتتة بدلالة زاوية التشتت والتحقق من قانون 1/sin⁴(θ/2).", "Simulate Rutherford scattering: count scattered alpha particles against scattering angle and verify the 1/sin⁴(θ/2) law.", "مصدر ألفا محاكى، رقاقة ذهب رقيقة، كاشف قابل للدوران حول الرقاقة، عدّاد.", "Simulated alpha source, thin gold foil, detector rotatable around the foil, counter.", "حرّك الكاشف إلى ست زوايا وسجّل معدل العد عند كل زاوية، ثم ارسم المعدل ضد 1/sin⁴(θ/2).", "Move the detector to six angles, record the count rate at each, then plot rate against 1/sin⁴(θ/2).", "لاحظ أن معظم الجسيمات تمر بلا انحراف، والقليل النادر يرتد، وهذه هي المفاجأة التاريخية.", "Note most particles pass undeflected while a rare few rebound: the historic surprise.", "ثابت التشتت = {v}، وتوزيع العد يتبع قانون رذرفورد الذي كشف نواة صغيرة كثيفة.", "The scattering constant is {v}, and counts follow Rutherford's law that revealed the small dense nucleus.", "none", "", "", ""]};
function extraOf(scr,d){
 if(scr!=="scr-serway")return null;
 var e=SERWAY_EXTRA[d.u+"-"+d.l];if(!e)return null;
 return {aim:[e[0],e[1]],app:[e[2],e[3]],proc:[e[4],e[5]],prec:[e[6],e[7]],
  conc:[e[8],e[9]],dtype:e[10],dlabel:[e[11],e[12]],dunit:e[13]};
}
function derivedValue(ex,fit){
 if(!ex||!fit)return null;
 var s=fit.slope;
 switch(ex.dtype){
  case "inv":return s?1/s:null;
  case "inv2":return s?2/s:null;
  case "dbl":return 2*s;
  case "divg":return s/9.81;
  case "gpend":return s?4*Math.PI*Math.PI/s:null;
  case "neg":return -s;
  case "x1000":return s*1000;
  case "lam":return s*1000;
  case "rho":return s*1000000/9.81;
  case "planck":return s*16.02;
  case "sqrtInter":return fit.inter>0?Math.sqrt(fit.inter):null;
  default:return s;
 }
}
function leastCount(y){return Math.pow(10,-decimals(y));}
function scaleReadout(x,y,label,value,unit,seedKey){
 /* graduated instrument scale: the student reads the needle
    against tick labels, exactly like a real bench instrument.
    No ready digital number is printed to copy. */
 var least=leastCount(value),dec=decimals(value);
 var centre=Math.round(value/least)*least;
 var h=0,sk=String(seedKey||"");for(var i=0;i<sk.length;i++)h=(h*31+sk.charCodeAt(i))>>>0;
 var off=((h%9)-4)*least;
 var start=centre-12*least+off,span=24*least,w=300;
 var s='<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="102" rx="14" fill="rgba(13,32,36,.92)" stroke="rgba(47,212,167,.65)"/>'
  +txt(x+16,y+24,label,14,C.mut,"start",600)
  +txt(x+w-14,y+24,unit,14,C.acc,"end",700);
 for(var t=0;t<=24;t++){
  var v=start+t*least,tx=x+16+(w-32)*t/24,major=(t%6===0);
  s+='<line x1="'+tx+'" y1="'+(y+40)+'" x2="'+tx+'" y2="'+(y+(major?60:52))+'" stroke="'+(major?C.ink:C.mut)+'" stroke-width="'+(major?2.4:1.4)+'"/>';
  if(major)s+=txt(tx,y+78,v.toFixed(dec),11,C.mut,t===0?"start":t===24?"end":"middle",600);
 }
 var nx=x+16+(w-32)*((value-start)/span);
 s+='<path d="M'+nx+' '+(y+32)+' l-7 -10 h14 z" fill="'+C.amber+'"/>'
  +'<line x1="'+nx+'" y1="'+(y+32)+'" x2="'+nx+'" y2="'+(y+62)+'" stroke="'+C.amber+'" stroke-width="3"/>'
  +txt(x+16,y+95,L("أصغر تدريج ","least count ")+least.toFixed(dec)+(unit?" "+unit:""),11,C.mut,"start",600)+'</g>';
 return s;
}
function txt(x,y,s,size,fill,anchor,weight){
 return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||"middle")+'" fill="'+(fill||C.ink)
  +'" font-size="'+(size||17)+'" font-weight="'+(weight||600)+'">'+esc(s)+'</text>';
}
function arrow(x1,y1,x2,y2,col,w,dash){
 var ang=Math.atan2(y2-y1,x2-x1),s=13;
 return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="'+col+'" stroke-width="'+(w||4)
  +'" stroke-linecap="round" fill="none"'+(dash?' stroke-dasharray="'+dash+'"':"")+'/>'
  +'<path d="M'+x2+' '+y2+' L'+(x2-s*Math.cos(ang-0.45))+' '+(y2-s*Math.sin(ang-0.45))
  +' M'+x2+' '+y2+' L'+(x2-s*Math.cos(ang+0.45))+' '+(y2-s*Math.sin(ang+0.45))
  +'" stroke="'+col+'" stroke-width="'+(w||4)+'" stroke-linecap="round" fill="none"/>';
}
function readout(x,y,label,value,unit,col){
 return '<g><rect x="'+x+'" y="'+y+'" width="300" height="64" rx="14" fill="rgba(13,32,36,.88)" stroke="'+(col||C.line)+'"/>'
  +txt(x+16,y+26,label,14,C.mut,"start",600)
  +'<text x="'+(x+284)+'" y="'+(y+50)+'" text-anchor="end" fill="'+(col||"#7dffc4")
  +'" font-size="25" font-weight="800" font-family="ui-monospace,Menlo,monospace" dir="ltr">'
  +esc(value)+(unit?' <tspan font-size="15" fill="'+C.mut+'">'+esc(unit)+'</tspan>':"")+'</text></g>';
}
function benchFloor(y){
 return '<rect x="70" y="'+y+'" width="820" height="26" rx="8" fill="'+C.bench+'" stroke="'+C.line+'"/>'
  +[0,1,2,3,4,5,6,7,8].map(function(i){
    return '<line x1="'+(120+i*90)+'" y1="'+(y+26)+'" x2="'+(120+i*90)+'" y2="'+(y+38)+'" stroke="'+C.metal+'" stroke-width="3"/>';
  }).join("");
}
function cart(x,y,w,col,label){
 return '<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="54" rx="10" fill="'+col+'" stroke="'+C.acc+'" stroke-width="2.5"/>'
  +txt(x+w/2,y+34,label||"",16,"#fff")
  +'<circle cx="'+(x+26)+'" cy="'+(y+62)+'" r="15" fill="#18262b" stroke="'+C.metal+'" stroke-width="3"/>'
  +'<circle cx="'+(x+w-26)+'" cy="'+(y+62)+'" r="15" fill="#18262b" stroke="'+C.metal+'" stroke-width="3"/></g>';
}
function spring(x1,y,x2,amp){
 var n=9,pts=[],dx=(x2-x1)/n;
 for(var i=0;i<=n;i++)pts.push((x1+dx*i)+","+(y+(i%2?-(amp||13):(amp||13))*(i===0||i===n?0:1)));
 return '<polyline points="'+pts.join(" ")+'" fill="none" stroke="'+C.gold+'" stroke-width="4" stroke-linejoin="round"/>';
}
function gauge(cx,cy,r,frac,label){
 var a=Math.PI*(0.85+1.3*clamp(frac,0,1));
 var ticks="";
 for(var i=0;i<=6;i++){var ta=Math.PI*(0.85+1.3*i/6);
  ticks+='<line x1="'+(cx+(r-12)*Math.cos(ta))+'" y1="'+(cy+(r-12)*Math.sin(ta))
   +'" x2="'+(cx+(r-3)*Math.cos(ta))+'" y2="'+(cy+(r-3)*Math.sin(ta))+'" stroke="'+C.mut+'" stroke-width="2.5"/>';}
 return '<g><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="3"/>'
  +ticks+'<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+(r-20)*Math.cos(a))+'" y2="'+(cy+(r-20)*Math.sin(a))
  +'" stroke="'+C.amber+'" stroke-width="5" stroke-linecap="round"/>'
  +'<circle cx="'+cx+'" cy="'+cy+'" r="7" fill="'+C.ink+'"/>'+txt(cx,cy+r+26,label,15,C.mut)+'</g>';
}
function scope(x,y,w,h,fn,col,label){
 var pts=[];for(var i=0;i<=90;i++){var u=i/90;pts.push((x+14+u*(w-28))+","+(y+h-16-clamp(fn(u),0,1)*(h-44)));}
 return '<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="16" fill="#08161a" stroke="'+C.line+'" stroke-width="2"/>'
  +[0.25,0.5,0.75].map(function(g){
    return '<line x1="'+(x+14)+'" y1="'+(y+h*g)+'" x2="'+(x+w-14)+'" y2="'+(y+h*g)+'" stroke="rgba(140,210,198,.16)"/>'
     +'<line x1="'+(x+w*g)+'" y1="'+(y+12)+'" x2="'+(x+w*g)+'" y2="'+(y+h-12)+'" stroke="rgba(140,210,198,.16)"/>';
  }).join("")
  +'<polyline points="'+pts.join(" ")+'" fill="none" stroke="'+(col||C.acc)+'" stroke-width="4" stroke-linejoin="round"/>'
  +txt(x+w/2,y+26,label||"",14,C.mut)+'</g>';
}
function charges(path,phase,n,col){
 var out="";
 for(var i=0;i<(n||7);i++){
  var u=((phase*0.14+i/(n||7))%1+1)%1;
  var seg=Math.min(path.length-2,Math.floor(u*(path.length-1)));
  var fu=u*(path.length-1)-seg;
  var x=path[seg][0]+(path[seg+1][0]-path[seg][0])*fu;
  var y=path[seg][1]+(path[seg+1][1]-path[seg][1])*fu;
  out+='<circle cx="'+x+'" cy="'+y+'" r="6" fill="'+(col||C.gold)+'"/>';
 }
 return out;
}
function particles(x,y,w,h,phase,speed,n,col){
 var out="";
 for(var i=0;i<(n||22);i++){
  var seed=(i*137.5)%1,seed2=(i*89.3)%1;
  var px=x+((seed+phase*0.03*(0.4+speed)*(i%2?1:-0.7))%1+1)%1*w;
  var py=y+((seed2+phase*0.021*(0.4+speed)*(i%3?1:-1))%1+1)%1*h;
  out+='<circle cx="'+px+'" cy="'+py+'" r="'+(3+(i%3))+'" fill="'+(col||C.amber)+'" opacity=".85"/>';
 }
 return out;
}
function sceneMech(kind,d,p,q,ph){
 var s=benchFloor(470);
 if(kind==="rod"){
  var len=180+430*p;
  s+='<rect x="150" y="300" width="'+len+'" height="34" rx="8" fill="#8a5a33" stroke="'+C.gold+'" stroke-width="2.5"/>'
   +[0,1,2,3,4,5].map(function(i){return '<line x1="'+(150+len*i/5)+'" y1="300" x2="'+(150+len*i/5)+'" y2="286" stroke="'+C.mut+'" stroke-width="2.5"/>';}).join("")
   +arrow(150,262,150+len,262,C.acc,3.5)+txt(150+len/2,244,"L",19,C.acc)
   +'<path d="M640 470 L700 372 L760 470 Z" fill="'+C.surf+'" stroke="'+C.line+'"/>'
   +'<line x1="600" y1="372" x2="800" y2="372" stroke="'+C.metal+'" stroke-width="6" stroke-linecap="round"/>'
   +'<path d="M600 372 q30 34 60 0 M740 372 q30 34 60 0" fill="none" stroke="'+C.metal+'" stroke-width="4"/>'
   +gauge(700,250,58,q,L("الميزان","balance"));
 }else if(kind==="caliper"){
  var jaw=300+360*p;
  s+='<rect x="150" y="300" width="660" height="42" rx="8" fill="'+C.metal+'" stroke="'+C.ink+'"/>'
   +Array.from({length:23},function(_,i){return '<line x1="'+(175+i*28)+'" y1="300" x2="'+(175+i*28)+'" y2="'+(i%5?318:330)+'" stroke="#223" stroke-width="2.5"/>';}).join("")
   +'<rect x="205" y="342" width="34" height="92" fill="'+C.metal+'"/>'
   +'<rect x="'+jaw+'" y="282" width="86" height="78" rx="10" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="3"/>'
   +'<rect x="'+jaw+'" y="360" width="34" height="74" fill="'+C.metal+'"/>'
   +'<circle cx="'+(jaw+58)+'" cy="384" r="17" fill="none" stroke="'+C.gold+'" stroke-width="5"/>'
   +'<rect x="239" y="386" width="'+(jaw-239)+'" height="30" rx="6" fill="#8a5a33" stroke="'+C.gold+'"/>'
   +txt(480,240,L("القدمة ذات الورنية","vernier caliper"),19,C.mut);
 }else if(kind==="vectors"||kind==="dot"){
  var ox=300,oy=440,fx=90+300*p,fy=210;
  s+='<line x1="150" y1="'+oy+'" x2="830" y2="'+oy+'" stroke="'+C.line+'" stroke-width="3"/>'
   +'<line x1="'+ox+'" y1="130" x2="'+ox+'" y2="470" stroke="'+C.line+'" stroke-width="3"/>';
  if(kind==="vectors"){
   s+=arrow(ox,oy,ox+fx,oy,C.acc,6)+txt(ox+fx/2,oy+36,"Fx",19,C.acc)
    +arrow(ox+fx,oy,ox+fx,oy-fy,C.blue,5)+txt(ox+fx+34,oy-fy/2,"Fy",19,C.blue)
    +arrow(ox,oy,ox+fx,oy-fy,C.amber,6,"10 8")+txt(ox+fx/2-30,oy-fy/2-16,"R",21,C.amber);
  }else{
   var ang=(d._x||0)*Math.PI/180,bx=ox+330*Math.cos(ang),by=oy-330*Math.sin(ang);
   s+=arrow(ox,oy,ox+360,oy,C.acc,6)+txt(ox+380,oy+6,"A",21,C.acc)
    +arrow(ox,oy,bx,by,C.blue,6)+txt(bx+24,by-8,"B",21,C.blue)
    +'<path d="M'+(ox+120)+' '+oy+' A120 120 0 0 '+(ang>0?0:1)+' '+(ox+120*Math.cos(ang))+' '+(oy-120*Math.sin(ang))+'" fill="none" stroke="'+C.amber+'" stroke-width="4"/>'
    +txt(ox+150,oy-42,"θ",21,C.amber)
    +'<line x1="'+bx+'" y1="'+by+'" x2="'+bx+'" y2="'+oy+'" stroke="'+C.mut+'" stroke-dasharray="6 7" stroke-width="3"/>'
    +arrow(ox,oy+34,bx,oy+34,C.gold,4)+txt((ox+bx)/2,oy+66,L("المركبة الموازية","parallel component"),16,C.gold);
  }
 }else if(kind==="freefall"){
  var h=90+250*p,fall=((ph*0.55)%1),by=150+h*fall*fall;
  s+='<rect x="300" y="120" width="22" height="350" fill="'+C.metal+'"/>'
   +[0,1,2,3,4,5,6].map(function(i){return '<line x1="322" y1="'+(150+i*48)+'" x2="352" y2="'+(150+i*48)+'" stroke="'+C.mut+'" stroke-width="3"/>';}).join("")
   +'<line x1="322" y1="150" x2="560" y2="150" stroke="'+C.metal+'" stroke-width="8"/>'
   +'<line x1="322" y1="'+(150+h)+'" x2="560" y2="'+(150+h)+'" stroke="'+C.acc+'" stroke-width="3" stroke-dasharray="8 8"/>'
   +arrow(610,150,610,150+h,C.amber,4)+txt(642,150+h/2,"h",20,C.amber)
   +'<circle cx="470" cy="'+by+'" r="27" fill="'+C.red+'" stroke="#fff" stroke-width="2.5"/>'
   +'<circle cx="470" cy="'+(150+h)+'" r="27" fill="none" stroke="'+C.mut+'" stroke-dasharray="5 6"/>'
   +gauge(770,270,64,fall,L("ساعة الإيقاف","stopwatch"));
 }else if(kind==="projectile"){
  var range=260+480*p,u=(ph*0.4)%1,apex=70+230*p;
  var bx=190+range*u,by=452-4*apex*u*(1-u);
  var pts=[];for(var i=0;i<=40;i++){var t=i/40;pts.push((190+range*t)+","+(452-4*apex*t*(1-t)));}
  s+='<polyline points="'+pts.join(" ")+'" fill="none" stroke="'+C.blue+'" stroke-width="3.5" stroke-dasharray="9 9"/>'
   +'<path d="M130 470 L215 400 L245 425 L175 470 Z" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="3"/>'
   +arrow(190,452,285,357,C.amber,6)+txt(300,348,"45°",19,C.amber)
   +'<circle cx="'+bx+'" cy="'+by+'" r="19" fill="'+C.red+'" stroke="#fff" stroke-width="2.5"/>'
   +arrow(190,500,190+range,500,C.acc,3.5)+txt(190+range/2,532,"R",19,C.acc)
   +'<line x1="'+(190+range)+'" y1="420" x2="'+(190+range)+'" y2="470" stroke="'+C.acc+'" stroke-width="4"/>';
 }else if(kind==="buoyancy"){
  var sub=40+150*p,bob=Math.sin(ph*2.2)*5;
  s+='<path d="M280 180 h400 l-28 290 h-344 z" fill="rgba(109,179,242,.14)" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<path d="M292 292 q60 -16 120 0 q60 16 120 0 q60 -16 120 0 l-14 164 h-332 z" fill="rgba(109,179,242,.38)"/>'
   +'<rect x="400" y="'+(292-sub+bob)+'" width="160" height="'+(sub+70)+'" rx="12" fill="#8a5a33" stroke="'+C.gold+'" stroke-width="3"/>'
   +arrow(610,410,610,410-90-110*q,C.acc,6)+txt(648,350,"Fb",20,C.acc)
   +arrow(350,300,350,430,C.amber,5)+txt(318,372,"mg",18,C.amber)
   +particles(320,330,320,110,ph,0.4,14,"rgba(190,230,255,.9)");
 }else if(kind==="ramp"){
  var hx=250+430*p,hy=452-250*p;
  s+='<path d="M180 470 L760 190 L760 470 Z" fill="rgba(23,163,123,.16)" stroke="'+C.acc+'" stroke-width="4"/>'
   +[0.25,0.5,0.75,1].map(function(g){return '<line x1="'+(180+580*g)+'" y1="470" x2="'+(180+580*g)+'" y2="'+(470-280*g)+'" stroke="'+C.line+'" stroke-dasharray="5 7"/>';}).join("")
   +'<circle cx="'+hx+'" cy="'+(hy-30+Math.sin(ph*2)*3)+'" r="31" fill="'+C.amber+'" stroke="#fff" stroke-width="2.5"/>'
   +arrow(820,470,820,470-240*p,C.blue,5)+txt(852,350,"h",20,C.blue)
   +'<rect x="120" y="'+(470-180*q)+'" width="34" height="'+(180*q)+'" fill="'+C.acc+'"/>'
   +txt(137,500,"U",17,C.acc);
 }else if(kind==="pendulum"){
  var len=150+230*p,ang=Math.sin(ph*2*Math.PI/Math.sqrt(0.35+1.1*p))*0.5;
  var bx=480+len*Math.sin(ang),by=130+len*Math.cos(ang);
  s+='<line x1="300" y1="130" x2="660" y2="130" stroke="'+C.metal+'" stroke-width="9" stroke-linecap="round"/>'
   +'<path d="M'+(480-len*Math.sin(0.5))+' '+(130+len*Math.cos(0.5))+' A'+len+' '+len+' 0 0 1 '+(480+len*Math.sin(0.5))+' '+(130+len*Math.cos(0.5))+'" fill="none" stroke="'+C.line+'" stroke-dasharray="6 8"/>'
   +'<line x1="480" y1="130" x2="'+bx+'" y2="'+by+'" stroke="'+C.ink+'" stroke-width="4"/>'
   +'<circle cx="'+bx+'" cy="'+by+'" r="34" fill="'+C.amber+'" stroke="#fff" stroke-width="2.5"/>'
   +txt(480,104,"L",20,C.acc)+gauge(790,300,58,(Math.sin(ph*2*Math.PI/Math.sqrt(0.35+1.1*p))*0.5+0.5),L("الزمن الدوري","period"));
 }else if(["rotation","flywheel","torque","angular"].indexOf(kind)>=0){
  var cx=470,cy=310,r=kind==="angular"?95+70*p:150,rot=ph*(0.6+2.2*q);
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="168" fill="rgba(18,38,42,.55)" stroke="'+C.line+'" stroke-width="3"/>'
   +'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+C.metal+'" stroke-width="16"/>';
  for(var i=0;i<6;i++){var a=rot+i*Math.PI/3;
   s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+r*Math.cos(a))+'" y2="'+(cy+r*Math.sin(a))+'" stroke="'+C.acc+'" stroke-width="7"/>'
    +'<circle cx="'+(cx+r*Math.cos(a))+'" cy="'+(cy+r*Math.sin(a))+'" r="17" fill="'+(i%2?C.amber:C.blue)+'"/>';}
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="24" fill="'+C.surf+'" stroke="'+C.ink+'" stroke-width="3"/>'
   +'<path d="M'+(cx+190)+' '+(cy-90)+' A205 205 0 0 1 '+(cx+205)+' '+(cy+40)+'" fill="none" stroke="'+C.gold+'" stroke-width="5"/>'
   +arrow(cx+205,cy+40,cx+178,cy+78,C.gold,5)
   +txt(cx,cy+212,kind==="torque"?"τ":kind==="angular"?"L = Iω":"ω",21,C.gold);
 }else if(kind==="collision"||kind==="action"){
  var u=(Math.sin(ph*1.7)*0.5+0.5),gap=60+260*u;
  s+=cart(480-gap-190,390,190,"#176b4d","A")+cart(480+gap,390,190,"#274b52","B")
   +arrow(480-gap+10,360,480-gap+10+60+90*p,360,C.acc,6)
   +arrow(480+gap-10,360,480+gap-10-60-90*p,360,C.amber,6)
   +spring(480-gap,425,480+gap,12)
   +txt(480,300,kind==="action"?"F_AB = −F_BA":"J = Δp",22,C.gold);
 }else{
  /* track family: velocity, acceleration, force, friction, work, power */
  var speed=0.25+0.75*q,run=((ph*speed*0.16)%1),cx=170+560*run;
  if(kind==="accel")cx=170+560*run*run;
  s+='<line x1="130" y1="470" x2="840" y2="470" stroke="'+C.metal+'" stroke-width="5"/>'
   +[0,1,2,3,4,5,6].map(function(i){return '<g><line x1="'+(170+i*105)+'" y1="392" x2="'+(170+i*105)+'" y2="470" stroke="'+C.line+'" stroke-width="3"/><circle cx="'+(170+i*105)+'" cy="386" r="8" fill="'+(run*6>=i?C.acc:C.mut)+'"/></g>';}).join("")
   +cart(cx-85,392,170,kind==="friction"?"#6b4a17":"#176b4d",kind==="power"?"P":kind==="work"?"F":"m");
  if(kind==="force"||kind==="work"||kind==="track"||kind==="accel")
   s+=arrow(cx+95,420,cx+175+90*p,420,C.amber,6)+txt(cx+150+90*p,398,kind==="accel"?"a":"F",20,C.amber);
  if(kind==="friction")
   s+=arrow(cx-95,420,cx-205-70*p,420,C.red,6)+txt(cx-190-70*p,398,"fk",19,C.red)
    +arrow(cx,360,cx,300,C.blue,5)+txt(cx+28,330,"N",19,C.blue)
    +particles(cx-90,462,180,8,ph,1.4,10,C.amber);
  if(kind==="power")
   s+='<circle cx="790" cy="300" r="62" fill="none" stroke="'+C.metal+'" stroke-width="13"/>'
    +[0,1,2,3].map(function(i){var a=ph*(1+3*q)+i*Math.PI/2;
      return '<line x1="790" y1="300" x2="'+(790+58*Math.cos(a))+'" y2="'+(300+58*Math.sin(a))+'" stroke="'+C.acc+'" stroke-width="8"/>';}).join("")
    +particles(180,250,420,90,ph,q,16,C.gold);
 }
 return s;
}
function sceneWave(kind,d,p,q,ph){
 var s=benchFloor(470),pts=[],i,x,y;
 if(kind==="sound"){
  s+='<rect x="170" y="250" width="560" height="150" rx="18" fill="rgba(109,179,242,.13)" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<path d="M170 325 l-52 -62 v124 z" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="3"/>'
   +'<circle cx="118" cy="325" r="'+(24+8*Math.sin(ph*9))+'" fill="'+C.amber+'"/>';
  for(i=0;i<5;i++){var r=45+i*72+((ph*90)%72);
   s+='<path d="M150 '+(325-r*0.55)+' A'+r+' '+r+' 0 0 1 150 '+(325+r*0.55)+'" fill="none" stroke="'+C.acc+'" stroke-width="4" opacity="'+(1-i*0.16)+'"/>';}
  s+=txt(480,220,"λ = v / f",22,C.gold);
  return s;
 }
 var harm=kind==="standing"?Math.max(1,Math.round(d._x||1)):2;
 var amp=kind==="standing"?88:62;
 for(i=0;i<=110;i++){var u=i/110;
  y=320-amp*Math.sin(u*Math.PI*harm)*Math.sin(ph*3.2+(kind==="string"?u*7:0));
  if(kind==="string")y=320-amp*Math.sin(u*Math.PI*2-ph*5);
  pts.push((150+660*u)+","+y);
 }
 s+='<rect x="118" y="190" width="34" height="280" fill="'+C.metal+'"/>'
  +'<rect x="808" y="190" width="34" height="280" fill="'+C.metal+'"/>'
  +'<polyline points="'+pts.join(" ")+'" fill="none" stroke="'+C.acc+'" stroke-width="6" stroke-linejoin="round"/>'
  +'<line x1="150" y1="320" x2="810" y2="320" stroke="'+C.line+'" stroke-dasharray="7 8"/>';
 if(kind==="standing"){
  for(i=0;i<=harm;i++)s+='<circle cx="'+(150+660*i/harm)+'" cy="320" r="9" fill="'+C.amber+'"/>';
  s+=txt(480,170,"n = "+harm+"   fₙ = n f₁",22,C.gold);
 }else{
  s+='<circle cx="842" cy="420" r="34" fill="'+C.surf+'" stroke="'+C.gold+'" stroke-width="4"/>'
   +arrow(842,420,842+26*Math.cos(ph*2),420+26*Math.sin(ph*2),C.gold,4)
   +txt(480,170,"v² = T / μ",22,C.gold);
 }
 return s;
}
function sceneModern(kind,d,p,q,ph){
 var s=benchFloor(470),i;
 if(kind==="bohr"){
  var cx=430,cy=310;
  [70,120,175].forEach(function(r,ix){
   s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+r+'" ry="'+(r*0.62)+'" fill="none" stroke="'+C.line+'" stroke-width="3"/>';
   var a=ph*(1.6-ix*0.35)+ix*2;
   s+='<circle cx="'+(cx+r*Math.cos(a))+'" cy="'+(cy+r*0.62*Math.sin(a))+'" r="13" fill="'+C.blue+'"/>';
  });
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="30" fill="'+C.amber+'"/>'+txt(cx,cy+7,"+",22,"#241703")
   +'<path d="M620 210 q24 -28 48 0 q24 28 48 0 q24 -28 48 0" fill="none" stroke="'+C.gold+'" stroke-width="5"/>'
   +arrow(764,210,820,210,C.gold,5)+txt(720,168,"hν",21,C.gold);
 }else if(kind==="rutherford"){
  s+='<rect x="470" y="170" width="18" height="300" fill="'+C.gold+'"/>'
   +txt(479,150,"Au",18,C.gold)
   +'<path d="M650 170 A300 300 0 0 1 650 470" fill="none" stroke="'+C.line+'" stroke-width="3"/>';
  for(i=0;i<7;i++){
   var yy=205+i*38,back=i===3;
   var bend=(i-3)*26*(0.4+p);
   s+='<path d="M150 '+yy+' L470 '+yy+' L'+(back?250:790)+' '+(yy+bend)+'" fill="none" stroke="'+(back?C.red:C.acc)+'" stroke-width="3.5" opacity=".9"/>'
    +'<circle cx="'+(150+((ph*180+i*90)%320))+'" cy="'+yy+'" r="8" fill="'+C.amber+'"/>';
  }
  s+=txt(300,150,"α",24,C.amber);
 }else{
  /* photoelectric */
  s+='<rect x="560" y="190" width="34" height="260" fill="'+C.metal+'" stroke="'+C.ink+'"/>'
   +'<rect x="760" y="190" width="20" height="260" fill="'+C.metal+'"/>'
   +txt(577,168,L("المهبط","cathode"),16,C.mut)+txt(770,168,L("المصعد","anode"),16,C.mut);
  for(i=0;i<6;i++){
   var yy=225+i*38,u=((ph*0.5+i/6)%1);
   s+='<path d="M180 '+yy+' q22 -24 44 0 q22 24 44 0 q22 -24 44 0" fill="none" stroke="'+C.gold+'" stroke-width="4" opacity=".85"/>'
    +'<circle cx="'+(560+190*u)+'" cy="'+(yy-18*u)+'" r="9" fill="'+C.blue+'"/>';
  }
  s+=gauge(300,430,52,q,"V₀");
 }
 return s;
}
function fringeScreen(x,y,h,spacing,col,n){
 var s='<rect x="'+x+'" y="'+y+'" width="26" height="'+h+'" fill="#e8f4ee"/>';
 for(var i=0;i<(n||9);i++){
  var cy=y+h/2+(i-((n||9)-1)/2)*spacing;
  if(cy<y+8||cy>y+h-8)continue;
  s+='<rect x="'+(x+28)+'" y="'+(cy-5)+'" width="'+(46-4*Math.abs(i-4))+'" height="10" rx="5" fill="'+(col||C.gold)+'" opacity="'+(1-Math.abs(i-4)*0.14)+'"/>';
 }
 return s;
}
function photonDots(x1,y1,x2,y2,ph,n){
 var s="";
 for(var i=0;i<(n||5);i++){var u=((ph*0.35+i/(n||5))%1+1)%1;
  s+='<circle cx="'+(x1+(x2-x1)*u)+'" cy="'+(y1+(y2-y1)*u)+'" r="6" fill="'+C.gold+'"/>';}
 return s;
}
function sceneOptics(kind,d,p,q,ph){
 var s=benchFloor(470),i;
 var rail='<line x1="110" y1="452" x2="850" y2="452" stroke="'+C.metal+'" stroke-width="7"/>'
  +[180,340,500,660,800].map(function(x){return '<line x1="'+x+'" y1="452" x2="'+x+'" y2="420" stroke="'+C.metal+'" stroke-width="5"/>';}).join("");
 if(kind==="snell"||kind==="tir"||kind==="brewster"){
  var ang=0.25+0.85*p;
  s+='<rect x="180" y="320" width="600" height="150" fill="rgba(109,179,242,.28)"/>'
   +'<line x1="180" y1="320" x2="780" y2="320" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<line x1="480" y1="150" x2="480" y2="470" stroke="'+C.mut+'" stroke-dasharray="7 8" stroke-width="3"/>';
  var ix=480-230*Math.sin(ang),iy=320-230*Math.cos(ang);
  s+=arrow(ix,iy,480,320,C.gold,6)+txt(ix-24,iy-12,L("ساقط","incident"),16,C.gold);
  if(kind==="tir"&&p>0.45){
   s+=arrow(480,320,480+230*Math.sin(ang),320-230*Math.cos(ang),C.acc,6)
    +txt(650,190,L("انعكاس كلي","total reflection"),18,C.acc);
  }else{
   var ra=Math.asin(clamp(Math.sin(ang)/1.5,0,1));
   if(kind==="brewster")ra=ang;
   s+=arrow(480,320,480+210*Math.sin(ra),320+210*Math.cos(ra),C.acc,6)
    +txt(610,430,L("منكسر","refracted"),16,C.acc);
   if(kind==="brewster")s+=arrow(480,320,480+230*Math.sin(ang),320-230*Math.cos(ang),C.blue,5)
    +txt(680,200,L("منعكس مستقطب","polarized reflection"),16,C.blue);
  }
  return s;
 }
 if(kind==="prism"){
  var cols=["#ff5964","#ffb26b","#ffe66d","#7dffc4","#6db3f2","#b388ff"];
  s+='<path d="M430 150 L580 430 L280 430 Z" fill="rgba(143,211,255,.25)" stroke="'+C.blue+'" stroke-width="4"/>'
   +arrow(130,300,385,300,C.ink,6);
  cols.forEach(function(c,ix){
   s+='<path d="M475 300 L820 '+(215+ix*34+(1-p)*30)+'" stroke="'+c+'" stroke-width="6" fill="none"/>';
  });
  s+=photonDots(130,300,385,300,ph,4)+txt(430,478,L("منشور وتشتت","prism and dispersion"),17,C.mut);
  return s;
 }
 if(kind==="fiber"){
  s+='<path d="M120 260 C360 190 600 390 840 300" fill="none" stroke="rgba(143,211,255,.35)" stroke-width="74"/>'
   +'<path d="M120 260 C360 190 600 390 840 300" fill="none" stroke="'+C.blue+'" stroke-width="3"/>'
   +'<path d="M120 260 L300 222 L470 322 L650 268 L840 300" fill="none" stroke="'+C.gold+'" stroke-width="6"/>'
   +photonDots(120,260,840,300,ph,7)
   +txt(480,150,L("ليف بصري: انعكاس كلي متكرر","optical fibre: repeated total reflection"),18,C.mut);
  return s;
 }
 if(kind==="thinfilm"||kind==="rings"){
  if(kind==="rings"){
   for(i=0;i<7;i++)s+='<circle cx="480" cy="320" r="'+(24+i*(20+26*q))+'" fill="none" stroke="'+(i%2?C.gold:C.blue)+'" stroke-width="7" opacity="'+(1-i*0.1)+'"/>';
   s+='<ellipse cx="480" cy="320" rx="250" ry="72" fill="none" stroke="'+C.metal+'" stroke-width="4"/>'
    +txt(480,150,"rₘ² = mλR",22,C.gold);
  }else{
   var cols2=["#ff5964","#ffb26b","#ffe66d","#7dffc4","#6db3f2"];
   s+='<ellipse cx="480" cy="350" rx="300" ry="96" fill="rgba(109,179,242,.2)" stroke="'+C.blue+'" stroke-width="3"/>';
   cols2.forEach(function(c,ix){
    s+='<ellipse cx="480" cy="350" rx="'+(70+ix*52)+'" ry="'+(20+ix*16)+'" fill="none" stroke="'+c+'" stroke-width="9" opacity=".85"/>';
   });
   s+=arrow(250,180,410,300,C.gold,5)+arrow(410,300,560,180,C.acc,5)
    +txt(480,150,"2nt = mλ",22,C.gold);
  }
  return s;
 }
 if(kind==="malus"||kind==="birefringence"||kind==="polarimeter"){
  s+=rail+'<circle cx="170" cy="320" r="34" fill="'+C.gold+'"/>'
   +arrow(205,320,390,320,C.gold,6);
  [430,610].forEach(function(x,ix){
   var a=(ix? (d._x||0)*Math.PI/180 : Math.PI/5)+ (kind==="polarimeter"&&ix?0.5*q:0);
   s+='<circle cx="'+x+'" cy="320" r="86" fill="rgba(18,38,42,.7)" stroke="'+C.acc+'" stroke-width="4"/>';
   for(var j=-2;j<=2;j++)
    s+='<line x1="'+(x-72*Math.cos(a)-j*22*Math.sin(a))+'" y1="'+(320-72*Math.sin(a)+j*22*Math.cos(a))
     +'" x2="'+(x+72*Math.cos(a)-j*22*Math.sin(a))+'" y2="'+(320+72*Math.sin(a)+j*22*Math.cos(a))
     +'" stroke="'+C.mut+'" stroke-width="3"/>';
  });
  s+=arrow(700,320,830,320,C.gold,4+7*q)
   +'<circle cx="845" cy="320" r="'+(14+30*q)+'" fill="'+C.gold+'" opacity=".9"/>'
   +txt(520,180,kind==="malus"?"I = I₀cos²θ":kind==="polarimeter"?"α = [α]lc":"Γ = Δn·t/λ",21,C.gold);
  return s;
 }
 if(kind==="laser"||kind==="coherdecay"){
  s+='<rect x="230" y="230" width="500" height="150" rx="18" fill="rgba(255,89,100,.13)" stroke="'+C.red+'" stroke-width="3"/>'
   +'<rect x="205" y="205" width="24" height="200" fill="'+C.metal+'"/>'
   +'<rect x="730" y="205" width="16" height="200" fill="'+C.metal+'" opacity=".75"/>'
   +particles(270,260,420,90,ph,0.5+q,26,"#ff8fa3");
  for(i=0;i<4;i++)s+='<line x1="250" y1="'+(265+i*28)+'" x2="725" y2="'+(265+i*28)+'" stroke="'+C.red+'" stroke-width="3" opacity="'+(0.35+0.6*q)+'"/>';
  if(q>0.08)s+=arrow(748,305,890,305,C.red,5+8*q);
  s+=txt(480,180,kind==="laser"?L("تجويف ليزر","laser cavity"):L("طول الترابط","coherence length"),19,C.mut)
   +gauge(480,430,46,q,L("الخرج","output"));
  return s;
 }
 if(kind==="spectrometer"||kind==="spectrum"){
  var cols3=["#8b5cf6","#3b82f6","#10d9a0","#ffe66d","#ffb26b","#ff5964"];
  s+='<circle cx="300" cy="330" r="58" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
   +'<path d="M300 330 L300 215 L345 215 L345 330 Z" fill="rgba(143,211,255,.3)" stroke="'+C.blue+'"/>'
   +arrow(150,330,270,330,C.ink,6);
  cols3.forEach(function(c,ix){
   var yy=180+ix*48;
   s+='<path d="M345 300 L700 '+yy+'" stroke="'+c+'" stroke-width="6"/>'
    +'<rect x="700" y="'+(yy-13)+'" width="90" height="26" rx="8" fill="'+c+'"/>';
  });
  var mark=180+240*p;
  s+='<line x1="690" y1="'+mark+'" x2="810" y2="'+mark+'" stroke="#fff" stroke-width="4"/>'
   +txt(480,130,"θ = aλ + b",22,C.gold);
  return s;
 }
 if(kind==="michelson"||kind==="coherence"){
  s+='<circle cx="200" cy="320" r="30" fill="'+C.gold+'"/>'
   +arrow(232,320,430,320,C.gold,6)
   +'<rect x="430" y="255" width="18" height="130" fill="rgba(143,211,255,.5)" stroke="'+C.blue+'" transform="rotate(35 439 320)"/>'
   +arrow(439,320,439,175,C.blue,5)+'<rect x="390" y="140" width="100" height="18" fill="'+C.metal+'"/>'
   +arrow(448,320,660+70*p,320,C.acc,5)
   +'<rect x="'+(665+70*p)+'" y="255" width="18" height="130" fill="'+C.metal+'"/>'
   +arrow(439,345,439,455,C.gold,4);
  for(i=0;i<6;i++)s+='<circle cx="439" cy="'+(500)+'" r="'+(12+i*13)+'" fill="none" stroke="'+C.gold+'" stroke-width="4" opacity="'+(0.9-i*0.12)+'"/>';
  s+=txt(650,170,kind==="michelson"?"N = 2d/λ":"I = I₀cos²(πΔ/λ)",20,C.gold);
  return s;
 }
 /* bench-rail family: lens, rays, compound, aberration, slits, grating, airy */
 s+=rail+'<circle cx="170" cy="320" r="30" fill="'+C.gold+'"/>'
  +arrow(202,320,400,320,C.gold,5)+photonDots(205,320,400,320,ph,4);
 if(kind==="singleslit"||kind==="doubleslit"||kind==="grating"){
  s+='<rect x="430" y="185" width="22" height="270" fill="'+C.metal+'"/>';
  var gaps=kind==="singleslit"?[320]:kind==="doubleslit"?[292,348]:[245,282,320,358,395];
  gaps.forEach(function(y){s+='<rect x="428" y="'+(y-13)+'" width="26" height="26" fill="#08161a"/>'
   +'<path d="M452 '+y+' L760 '+(y-90)+' M452 '+y+' L760 '+y+' M452 '+y+' L760 '+(y+90)+'" stroke="'+C.gold+'" stroke-width="2.5" opacity=".55"/>';});
  s+=fringeScreen(765,190,270,kind==="grating"?22:14+34*q,C.gold,9);
 }else if(kind==="airy"){
  s+='<circle cx="450" cy="320" r="'+(34+58*p)+'" fill="none" stroke="'+C.metal+'" stroke-width="10"/>';
  for(i=0;i<5;i++)s+='<circle cx="760" cy="320" r="'+(16+i*(13+22*(1-q)))+'" fill="none" stroke="'+C.gold+'" stroke-width="6" opacity="'+(1-i*0.16)+'"/>';
  s+=arrow(485,320,700,320,C.gold,5);
 }else{
  var lensX=470;
  s+='<ellipse cx="'+lensX+'" cy="320" rx="26" ry="112" fill="rgba(120,200,255,.32)" stroke="'+C.blue+'" stroke-width="4"/>';
  if(kind==="compound")s+='<ellipse cx="'+(lensX+58)+'" cy="320" rx="20" ry="92" fill="rgba(120,200,255,.25)" stroke="'+C.blue+'" stroke-width="3.5"/>';
  var objH=40+80*p;
  s+=arrow(300,420,300,420-objH,C.acc,6)+txt(300,452,L("جسم","object"),15,C.acc)
   +'<path d="M300 '+(420-objH)+' L'+lensX+' '+(420-objH)+' L760 '+(300+objH*0.55)+'" fill="none" stroke="'+C.gold+'" stroke-width="3.5"/>'
   +'<path d="M300 '+(420-objH)+' L760 '+(300+objH*0.55)+'" fill="none" stroke="'+C.blue+'" stroke-width="3.5"/>'
   +'<path d="M300 '+(420-objH)+' L'+lensX+' 320 L760 '+(300+objH*0.55)+'" fill="none" stroke="'+C.acc+'" stroke-width="3" stroke-dasharray="7 7"/>'
   +arrow(760,420,760,300+objH*0.55,C.amber,6)+txt(760,452,L("صورة","image"),15,C.amber);
  if(kind==="aberration")
   s+='<circle cx="760" cy="'+(300+objH*0.55)+'" r="'+(12+38*q)+'" fill="'+C.amber+'" opacity=".45"/>'
    +txt(620,180,L("بقعة ضبابية","blur spot"),17,C.amber);
 }
 return s;
}
function thermoVessel(x,y,w,h,level,col){
 return '<path d="M'+x+' '+y+' h'+w+' l'+(-14)+' '+h+' h'+(-(w-28))+' z" fill="rgba(255,140,60,.10)" stroke="'+C.amber+'" stroke-width="4"/>'
  +'<rect x="'+(x+12)+'" y="'+(y+h*(1-level))+'" width="'+(w-24)+'" height="'+(h*level-8)+'" fill="'+(col||"rgba(255,110,40,.5)")+'"/>';
}
function thermometer(x,y,frac){
 return '<rect x="'+x+'" y="'+y+'" width="18" height="190" rx="9" fill="#e8f4ee"/>'
  +'<rect x="'+(x+5)+'" y="'+(y+190-150*clamp(frac,0,1))+'" width="8" height="'+(150*clamp(frac,0,1)+18)+'" fill="'+C.red+'"/>'
  +'<circle cx="'+(x+9)+'" cy="'+(y+208)+'" r="24" fill="'+C.red+'"/>';
}
function heatArrows(x,y,n,ph,col){
 var s="";
 for(var i=0;i<(n||3);i++){
  var yy=y-((ph*46+i*34)%100);
  s+='<path d="M'+(x+i*64)+' '+yy+' q14 -20 0 -40" fill="none" stroke="'+(col||C.amber)+'" stroke-width="5" stroke-linecap="round" opacity="'+(0.35+0.65*(1-(y-yy)/100))+'"/>';
 }
 return s;
}
function sceneThermo(kind,d,p,q,ph){
 var s=benchFloor(470),i;
 if(kind==="pv"||kind==="carnot"||kind==="engine"||kind==="cycles"||kind==="entropy"){
  var cx=480,cy=320,rx=210,ry=125,u=(ph*0.22)%1;
  s+='<line x1="190" y1="455" x2="790" y2="455" stroke="'+C.mut+'" stroke-width="3"/>'
   +'<line x1="210" y1="455" x2="210" y2="150" stroke="'+C.mut+'" stroke-width="3"/>'
   +txt(800,462,"V",19,C.mut)+txt(185,142,"P",19,C.mut)
   +'<rect x="'+(cx-rx)+'" y="'+(cy-ry)+'" width="'+(2*rx)+'" height="'+(2*ry)+'" rx="46" fill="rgba(232,163,61,.16)" stroke="'+C.amber+'" stroke-width="5"/>'
   +txt(cx,cy+8,"W = ∮P dV",24,C.gold);
  var px,py,per=2*(2*rx+2*ry),dist=u*per;
  if(dist<2*rx){px=cx-rx+dist;py=cy-ry;}
  else if(dist<2*rx+2*ry){px=cx+rx;py=cy-ry+(dist-2*rx);}
  else if(dist<4*rx+2*ry){px=cx+rx-(dist-2*rx-2*ry);py=cy+ry;}
  else{px=cx-rx;py=cy+ry-(dist-4*rx-2*ry);}
  s+='<circle cx="'+px+'" cy="'+py+'" r="16" fill="'+C.acc+'" stroke="#fff" stroke-width="2.5"/>'
   +arrow(cx-rx+30,cy-ry-34,cx+40,cy-ry-34,C.red,5)+txt(cx-60,cy-ry-48,"Qin",17,C.red)
   +arrow(cx+40,cy+ry+36,cx-rx+30,cy+ry+36,C.blue,5)+txt(cx-60,cy+ry+62,"Qout",17,C.blue);
  if(kind==="cycles")s+=txt(480,128,"Rankine · Otto · Diesel",18,C.mut);
  if(kind==="entropy")s+=txt(480,128,"ΔS = Qrev / T",21,C.gold);
  return s;
 }
 if(kind==="fridge"||kind==="cop"||kind==="heatpump"){
  s+='<rect x="300" y="170" width="240" height="300" rx="18" fill="rgba(109,179,242,.16)" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<line x1="300" y1="255" x2="540" y2="255" stroke="'+C.blue+'" stroke-width="3"/>'
   +particles(330,285,180,150,ph,0.25,18,"rgba(190,230,255,.95)")
   +thermometer(585,220,0.25+0.5*(1-q));
  for(i=0;i<4;i++)s+=arrow(620,420-i*8,760,420-i*8,C.amber,3);
  s+='<circle cx="790" cy="330" r="58" fill="none" stroke="'+C.metal+'" stroke-width="10"/>';
  for(i=0;i<4;i++){var a=ph*3+i*Math.PI/2;
   s+='<line x1="790" y1="330" x2="'+(790+52*Math.cos(a))+'" y2="'+(330+52*Math.sin(a))+'" stroke="'+C.acc+'" stroke-width="7"/>';}
  s+=txt(420,140,kind==="heatpump"?"Q̇H = COP·Ẇ":"Q̇L = COP·Ẇ",21,C.gold)
   +arrow(420,500,420,478,C.blue,5);
  return s;
 }
 if(kind==="conduction"||kind==="expansion"){
  var glow=0.25+0.75*p;
  s+='<rect x="190" y="300" width="560" height="52" rx="12" fill="rgba(255,110,40,'+(0.25+0.55*glow)+')" stroke="'+C.amber+'" stroke-width="3"/>'
   +particles(220,312,500,28,ph,0.4+q,24,C.gold)
   +thermometer(230,120,0.35+0.6*p)+thermometer(680,120,0.2+0.35*p)
   +arrow(250,395,700,395,C.red,5)+txt(480,432,"Q̇",21,C.red);
  if(kind==="expansion")
   s+='<rect x="750" y="288" width="'+(18+70*p)+'" height="76" fill="'+C.metal+'"/>'
    +txt(800,260,"ΔL",19,C.acc);
  return s;
 }
 if(kind==="convection"){
  s+='<rect x="330" y="250" width="300" height="220" rx="16" fill="rgba(255,140,60,.35)" stroke="'+C.amber+'" stroke-width="4"/>'
   +particles(355,275,250,165,ph,0.5+q,26,C.gold)
   +'<circle cx="190" cy="330" r="72" fill="none" stroke="'+C.metal+'" stroke-width="9"/>';
  for(i=0;i<4;i++){var a2=ph*(2+5*p)+i*Math.PI/2;
   s+='<path d="M190 330 Q'+(190+58*Math.cos(a2+0.6))+' '+(330+58*Math.sin(a2+0.6))+' '+(190+64*Math.cos(a2))+' '+(330+64*Math.sin(a2))+'" fill="'+C.blue+'" opacity=".8"/>';}
  for(i=0;i<4;i++)s+=arrow(270,270+i*44,330,270+i*44,C.blue,4);
  s+=heatArrows(390,235,4,ph);
  return s;
 }
 if(kind==="radiation"){
  var r=70+55*p;
  s+='<circle cx="380" cy="320" r="'+r+'" fill="rgba(255,110,40,'+(0.35+0.6*p)+')" stroke="'+C.amber+'" stroke-width="4"/>'
   +particles(380-r*0.6,320-r*0.6,r*1.2,r*1.2,ph,0.5+q,20,C.gold);
  for(i=0;i<8;i++){var a3=i*Math.PI/4+ph*0.25;
   s+=arrow(380+(r+18)*Math.cos(a3),320+(r+18)*Math.sin(a3),
     380+(r+78+40*q)*Math.cos(a3),320+(r+78+40*q)*Math.sin(a3),C.amber,4);}
  s+=txt(720,320,"P = εσAT⁴",22,C.gold);
  return s;
 }
 if(kind==="insulation"){
  var th=26+120*p;
  s+='<rect x="250" y="180" width="190" height="290" fill="rgba(255,110,40,.5)"/>'
   +'<rect x="440" y="180" width="'+th+'" height="290" fill="rgba(167,194,187,.35)" stroke="'+C.mut+'" stroke-width="3"/>'
   +'<rect x="'+(440+th)+'" y="180" width="190" height="290" fill="rgba(109,179,242,.25)"/>'
   +particles(275,215,140,220,ph,0.8,20,C.gold)
   +particles(470+th,215,140,220,ph,0.25,12,"rgba(190,230,255,.9)");
  for(i=0;i<4;i++)s+=arrow(350,240+i*58,640+th*0.4,240+i*58,C.red,3+4*(1-p));
  s+=txt(345,150,L("ساخن","hot"),17,C.amber)+txt(535+th,150,L("بارد","cold"),17,C.blue);
  return s;
 }
 if(kind==="manometer"){
  var dh=30+150*p;
  s+='<path d="M330 180 v240 a70 70 0 0 0 140 0 v-240" fill="none" stroke="'+C.blue+'" stroke-width="20"/>'
   +'<path d="M330 '+(300-dh/2)+' v'+(120+dh/2)+' a70 70 0 0 0 140 0 v-'+(120-dh/2)+'" fill="none" stroke="'+C.red+'" stroke-width="13"/>'
   +'<rect x="560" y="190" width="230" height="230" rx="16" fill="rgba(109,179,242,.2)" stroke="'+C.blue+'" stroke-width="4"/>'
   +particles(590,225,170,160,ph,0.4+q,20,"rgba(190,230,255,.9)")
   +arrow(470,300,560,300,C.mut,4)
   +txt(400,150,"P = ρgh",22,C.gold);
  return s;
 }
 if(kind==="phase"){
  s+=thermoVessel(330,210,300,260,0.35+0.45*p)
   +particles(365,300,230,130,ph,0.3+q,22,"rgba(190,230,255,.95)");
  for(i=0;i<5;i++)s+='<rect x="'+(380+i*42)+'" y="'+(390-30*Math.sin(ph*2+i))+'" width="34" height="34" rx="7" fill="rgba(190,230,255,.75)" stroke="#fff"/>';
  s+=heatArrows(390,195,4,ph)+thermometer(700,210,0.55)+txt(480,150,"Q = mL",22,C.gold);
  return s;
 }
 /* vessel family: tank, density, boyle, heater, piston, enthalpy, joule, isothermal, adiabatic */
 var pistonY=kind==="boyle"||kind==="piston"||kind==="isothermal"||kind==="adiabatic"
   ?330-150*p:250;
 s+='<rect x="330" y="180" width="300" height="290" rx="16" fill="rgba(109,179,242,.13)" stroke="'+C.blue+'" stroke-width="4"/>'
  +particles(360,pistonY+28,240,Math.max(40,440-pistonY),ph,0.35+q,26,
    kind==="heater"||kind==="enthalpy"||kind==="joule"?C.gold:"rgba(190,230,255,.92)");
 if(kind==="boyle"||kind==="piston"||kind==="isothermal"||kind==="adiabatic"){
  s+='<rect x="322" y="'+(pistonY-26)+'" width="316" height="30" rx="8" fill="'+C.metal+'"/>'
   +'<line x1="480" y1="'+(pistonY-26)+'" x2="480" y2="120" stroke="'+C.metal+'" stroke-width="9"/>'
   +arrow(560,120,560,pistonY-40,C.amber,5)+txt(592,170,"P",19,C.amber);
 }else{
  s+='<rect x="345" y="'+(440-190*(0.3+0.6*p))+'" width="270" height="'+(190*(0.3+0.6*p))+'" fill="rgba(255,110,40,.4)"/>';
 }
 if(kind==="joule"){
  var rot=ph*3;
  s+='<line x1="480" y1="180" x2="480" y2="360" stroke="'+C.metal+'" stroke-width="8"/>';
  for(i=0;i<4;i++){var a4=rot+i*Math.PI/2;
   s+='<rect x="'+(480+62*Math.cos(a4)-24)+'" y="'+(360+30*Math.sin(a4)-9)+'" width="48" height="18" rx="6" fill="'+C.amber+'"/>';}
 }
 if(kind==="heater"||kind==="enthalpy")
  s+='<path d="M390 440 q24 -34 48 0 q24 34 48 0 q24 -34 48 0" fill="none" stroke="'+C.red+'" stroke-width="7"/>'
   +heatArrows(400,300,3,ph);
 s+=thermometer(700,215,0.25+0.65*q)
  +txt(480,142,kind==="boyle"?"PV = const":kind==="density"?"m = ρV":kind==="tank"?"W = mg":
    kind==="isothermal"?"W = nRT ln(V₂/V₁)":kind==="adiabatic"?"PV^γ = const":"ΔU = mcΔT",21,C.gold);
 return s;
}
function circuitFrame(comp,ph,q,scopeFn){
 var path=[[230,400],[230,220],[730,220],[730,400],[230,400]];
 var s=benchFloor(470)
  +'<path d="M230 400 V220 H730 V400 H230" fill="none" stroke="'+C.gold+'" stroke-width="5" stroke-linejoin="round"/>'
  +charges(path,ph,9,C.gold)
  +'<rect x="168" y="268" width="124" height="104" rx="14" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="3"/>'
  +txt(230,318,"V",26,C.acc)+txt(230,348,"DC",14,C.mut)
  +comp
  +gauge(830,300,54,q,"A");
 if(scopeFn)s+=scope(330,92,300,118,scopeFn,C.acc,L("الأوسيلوسكوب","oscilloscope"));
 return s;
}
function resistorSymbol(x,y,label,hot){
 return '<path d="M'+x+' '+y+' l22 -34 l34 68 l34 -68 l34 68 l22 -34" fill="none" stroke="'+(hot?C.red:C.gold)+'" stroke-width="6" stroke-linejoin="round"/>'
  +txt(x+73,y-52,label||"R",17,hot?C.red:C.gold);
}
function sceneCircuit(kind,d,p,q,ph){
 var s="",i;
 if(kind==="coil"||kind==="induction"){
  s=benchFloor(470);
  for(i=0;i<7;i++)s+='<ellipse cx="'+(350+i*42)+'" cy="320" rx="24" ry="105" fill="none" stroke="'+C.gold+'" stroke-width="7"/>';
  s+='<line x1="300" y1="320" x2="760" y2="320" stroke="'+C.metal+'" stroke-width="8"/>';
  for(i=0;i<4;i++){
   var r=52+i*36+10*Math.sin(ph*3);
   s+='<ellipse cx="530" cy="320" rx="'+(190+i*38)+'" ry="'+r+'" fill="none" stroke="'+C.blue+'" stroke-width="3" opacity="'+(0.85-i*0.17)+'"/>';
  }
  if(kind==="induction"){
   var mx=180+90*Math.sin(ph*2.2);
   s+='<rect x="'+mx+'" y="278" width="118" height="84" rx="10" fill="'+C.red+'"/>'
    +'<rect x="'+(mx+59)+'" y="278" width="59" height="84" fill="'+C.blue+'"/>'
    +txt(mx+29,330,"N",22,"#fff")+txt(mx+88,330,"S",22,"#fff")
    +arrow(mx+130,240,mx+210,240,C.amber,5);
  }else{
   s+=gauge(820,300,54,q,"B");
  }
  return s;
 }
 if(kind==="transformer"){
  s=benchFloor(470)+'<rect x="430" y="190" width="110" height="260" fill="none" stroke="'+C.metal+'" stroke-width="16"/>';
  for(i=0;i<6;i++){
   s+='<ellipse cx="430" cy="'+(225+i*40)+'" rx="34" ry="20" fill="none" stroke="'+C.gold+'" stroke-width="6"/>'
    +'<ellipse cx="540" cy="'+(225+i*40)+'" rx="34" ry="20" fill="none" stroke="'+C.blue+'" stroke-width="6"/>';
  }
  s+=scope(120,240,240,130,function(u){return 0.5+0.38*Math.sin(u*12.56+ph*4);},C.gold,"Vp")
   +scope(620,240,240,130,function(u){return 0.5+(0.12+0.3*q)*Math.sin(u*12.56+ph*4);},C.blue,"Vs");
  return s;
 }
 if(kind==="logic"||kind==="truth"||kind==="dac"){
  var hi=q>0.45;
  s=benchFloor(470)
   +'<rect x="390" y="225" width="190" height="170" rx="18" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
   +txt(485,320,kind==="dac"?"DAC":kind==="truth"?"XOR":"AND",30,C.acc)
   +'<line x1="250" y1="275" x2="390" y2="275" stroke="'+C.gold+'" stroke-width="5"/>'
   +'<line x1="250" y1="350" x2="390" y2="350" stroke="'+C.gold+'" stroke-width="5"/>'
   +'<circle cx="225" cy="275" r="24" fill="'+((d._x||0)>2.5?C.acc:C.mut)+'"/>'+txt(225,282,"A",18,"#08161a")
   +'<circle cx="225" cy="350" r="24" fill="'+C.acc+'"/>'+txt(225,357,"B",18,"#08161a")
   +arrow(580,312,720,312,hi?C.acc:C.mut,6)
   +'<circle cx="765" cy="312" r="'+(hi?40:24)+'" fill="'+(hi?C.gold:C.mut)+'"/>'
   +txt(765,320,hi?"1":"0",24,"#08161a");
  if(kind==="dac")s+=scope(330,90,320,110,function(u){return clamp(Math.floor(u*7)/6*q+0.08,0,1);},C.acc,"Vout");
  return s;
 }
 if(kind==="pwm"||kind==="efficiency"){
  s=benchFloor(470)
   +scope(150,150,330,170,function(u){
      var cyc=(u*4+ph*0.35)%1;return cyc<(0.12+0.76*p)?0.85:0.15;
    },C.acc,"PWM")
   +'<circle cx="700" cy="320" r="105" fill="none" stroke="'+C.metal+'" stroke-width="15"/>';
  for(i=0;i<5;i++){var a=ph*(0.6+4*q)+i*1.257;
   s+='<line x1="700" y1="320" x2="'+(700+96*Math.cos(a))+'" y2="'+(320+96*Math.sin(a))+'" stroke="'+C.acc+'" stroke-width="9"/>';}
  s+='<circle cx="700" cy="320" r="24" fill="'+C.surf+'" stroke="'+C.ink+'" stroke-width="3"/>'
   +txt(700,478,kind==="efficiency"?"η = Pout/Pin":L("محرك","motor"),17,C.mut);
  return s;
 }
 var comp="",scopeFn=null;
 if(kind==="ohm"||kind==="powerres"||kind==="fuse"){
  comp=resistorSymbol(410,220,kind==="fuse"?"fuse":"R",kind!=="ohm"&&q>0.55);
  if(kind!=="ohm")comp+=particles(430,150,120,55,ph,q,14,C.red);
 }else if(kind==="seriespar"||kind==="kirchhoff"||kind==="divider"){
  comp=resistorSymbol(350,220,"R1")+resistorSymbol(540,220,"R2")
   +'<circle cx="480" cy="220" r="9" fill="'+C.ink+'"/>'
   +'<path d="M480 220 V330 H650" fill="none" stroke="'+C.blue+'" stroke-width="4"/>'
   +txt(665,338,"Vout",16,C.blue);
 }else if(kind==="luxsensor"){
  comp='<circle cx="480" cy="150" r="'+(30+34*p)+'" fill="'+C.gold+'"/>'
   +resistorSymbol(410,250,"LDR")
   +txt(480,92,"lux",16,C.gold);
 }else if(kind==="bridge"){
  comp='<path d="M480 150 L650 300 L480 450 L310 300 Z" fill="none" stroke="'+C.gold+'" stroke-width="5"/>'
   +'<circle cx="480" cy="300" r="42" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="3"/>'
   +txt(480,310,"G",22,C.acc)+txt(480,128,"Rx",18,C.gold);
 }else if(kind==="loading"){
  comp=resistorSymbol(350,220,"Rs")
   +'<circle cx="620" cy="300" r="58" fill="'+C.surf+'" stroke="'+C.blue+'" stroke-width="4"/>'
   +txt(620,310,"V",26,C.blue)
   +'<path d="M480 220 V300 H562 M730 400 V300 H678" fill="none" stroke="'+C.blue+'" stroke-width="4"/>';
 }else if(kind==="rc"){
  comp='<path d="M450 180 v90 M510 180 v90" stroke="'+C.blue+'" stroke-width="9"/>'
   +txt(480,155,"C",20,C.blue);
  scopeFn=function(u){return clamp(1-Math.exp(-u*3.2),0,1)*0.9;};
 }else if(kind==="inductor"){
  comp='<path d="M390 220 a30 30 0 0 1 60 0 a30 30 0 0 1 60 0 a30 30 0 0 1 60 0" fill="none" stroke="'+C.gold+'" stroke-width="7"/>'
   +txt(480,165,"L",20,C.gold);
  scopeFn=function(u){return 0.5+0.36*Math.sin(u*12.56+ph*4);};
 }else if(kind==="diode"||kind==="zener"||kind==="mosfet"){
  comp='<path d="M430 180 L430 260 L520 220 Z" fill="'+C.acc+'"/>'
   +'<line x1="520" y1="175" x2="520" y2="265" stroke="'+C.ink+'" stroke-width="7"/>';
  if(kind==="zener")comp+='<path d="M520 175 l-24 -16 M520 265 l24 16" stroke="'+C.ink+'" stroke-width="6"/>';
  comp+=txt(480,150,kind==="mosfet"?"MOSFET":kind==="zener"?"Zener":"diode",17,C.mut);
  scopeFn=function(u){return clamp(Math.pow(u,3)*1.1,0,1);};
 }else if(kind==="rectifier"||kind==="amplifier"){
  comp='<path d="M430 180 L430 260 L520 220 Z" fill="'+C.acc+'"/>'
   +'<line x1="520" y1="175" x2="520" y2="265" stroke="'+C.ink+'" stroke-width="7"/>';
  scopeFn=kind==="rectifier"
   ?function(u){return 0.72+0.1*Math.sin(u*37+ph*5);}
   :function(u){return 0.5+(0.1+0.36*q)*Math.sin(u*18.8+ph*4);};
 }else if(kind==="transswitch"||kind==="loadline"){
  comp='<circle cx="480" cy="300" r="78" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
   +'<line x1="430" y1="300" x2="480" y2="300" stroke="'+C.gold+'" stroke-width="6"/>'
   +'<line x1="480" y1="300" x2="525" y2="245" stroke="'+C.gold+'" stroke-width="6"/>'
   +'<line x1="480" y1="300" x2="525" y2="358" stroke="'+C.gold+'" stroke-width="6"/>'
   +txt(405,308,"B",17,C.gold)+txt(545,242,"C",17,C.gold)+txt(545,368,"E",17,C.gold)
   +'<circle cx="650" cy="300" r="'+(18+30*q)+'" fill="'+C.gold+'"/>';
 }else{
  comp=resistorSymbol(410,220,"R");
 }
 return circuitFrame(comp,ph,q,scopeFn);
}
function arduinoBoard(x,y,w,h,ph){
 var s='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="20" fill="#073b3f" stroke="'+C.acc+'" stroke-width="4"/>'
  +'<rect x="'+(x+w*0.36)+'" y="'+(y+h*0.34)+'" width="'+(w*0.3)+'" height="'+(h*0.34)+'" rx="9" fill="#12262a" stroke="'+C.mut+'"/>'
  +txt(x+w*0.51,y+h*0.55,"ATmega328P",15,"#dff");
 for(var i=0;i<10;i++)
  s+='<circle cx="'+(x+34+i*(w-68)/9)+'" cy="'+(y+26)+'" r="8" fill="'+C.gold+'"/>'
   +'<circle cx="'+(x+34+i*(w-68)/9)+'" cy="'+(y+h-26)+'" r="8" fill="'+C.mut+'"/>';
 s+='<rect x="'+(x+18)+'" y="'+(y+h*0.36)+'" width="58" height="48" rx="7" fill="'+C.metal+'"/>'
  +txt(x+47,y+h*0.36+30,"USB",13,"#223");
 return s;
}
function sceneArduino(kind,d,p,q,ph){
 var s=benchFloor(470),i;
 if(kind==="robot"||kind==="linefollow"){
  var turn=(kind==="robot"?(p-0.5)*1.2:Math.sin(ph*1.4)*0.35);
  var cx=480+Math.sin(ph*0.9)*90,cy=330;
  s+='<path d="M140 470 C340 330 620 500 830 300" fill="none" stroke="#e8f4ee" stroke-width="26"/>'
   +'<path d="M140 470 C340 330 620 500 830 300" fill="none" stroke="#223" stroke-width="5" stroke-dasharray="14 14"/>'
   +'<g transform="translate('+cx+' '+cy+') rotate('+(turn*40)+')">'
   +'<rect x="-105" y="-72" width="210" height="144" rx="22" fill="#073b3f" stroke="'+C.acc+'" stroke-width="4"/>'
   +'<circle cx="-78" cy="-82" r="34" fill="#18262b" stroke="'+C.metal+'" stroke-width="6"/>'
   +'<circle cx="78" cy="-82" r="34" fill="#18262b" stroke="'+C.metal+'" stroke-width="6"/>'
   +'<circle cx="-78" cy="82" r="34" fill="#18262b" stroke="'+C.metal+'" stroke-width="6"/>'
   +'<circle cx="78" cy="82" r="34" fill="#18262b" stroke="'+C.metal+'" stroke-width="6"/>'
   +'<circle cx="-38" cy="58" r="13" fill="'+C.red+'"/><circle cx="38" cy="58" r="13" fill="'+C.red+'"/>'
   +txt(0,8,"Arduino",18,C.ink)+'</g>';
  return s;
 }
 if(kind==="ultrasonic"){
  var dist=170+430*p;
  s+=arduinoBoard(120,250,300,190,ph)
   +'<rect x="450" y="275" width="120" height="86" rx="14" fill="'+C.surf+'" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<circle cx="485" cy="318" r="24" fill="none" stroke="'+C.blue+'" stroke-width="6"/>'
   +'<circle cx="535" cy="318" r="24" fill="none" stroke="'+C.blue+'" stroke-width="6"/>'
   +'<rect x="'+(570+dist*0.45)+'" y="215" width="34" height="255" fill="'+C.metal+'"/>';
  for(i=0;i<4;i++){var r=40+i*54+((ph*110)%54);
   s+='<path d="M575 '+(318-r*0.5)+' A'+r+' '+r+' 0 0 1 575 '+(318+r*0.5)+'" fill="none" stroke="'+C.acc+'" stroke-width="4" opacity="'+(1-i*0.18)+'"/>';}
  return s;
 }
 if(kind==="serial"){
  s+=arduinoBoard(110,260,320,190,ph)
   +'<rect x="500" y="165" width="360" height="300" rx="16" fill="#08161a" stroke="'+C.line+'" stroke-width="3"/>'
   +txt(680,202,"Serial Monitor",17,C.mut);
  for(i=0;i<6;i++){
   var val=Math.round((d._x||0)*(0.7+i*0.12));
   s+='<text x="535" y="'+(245+i*36)+'" fill="'+C.acc+'" font-size="19" font-family="ui-monospace,Menlo,monospace">value = '+val+'</text>';
  }
  s+='<rect x="535" y="452" width="14" height="22" fill="'+(Math.sin(ph*5)>0?C.acc:"transparent")+'"/>';
  return s;
 }
 if(kind==="servo"){
  var ang=(-90+180*q)*Math.PI/180;
  s+=arduinoBoard(110,280,320,180,ph)
   +'<rect x="560" y="300" width="150" height="105" rx="16" fill="#274b52" stroke="'+C.acc+'" stroke-width="4"/>'
   +'<circle cx="635" cy="300" r="30" fill="'+C.surf+'" stroke="'+C.ink+'" stroke-width="3"/>'
   +arrow(635,300,635+190*Math.sin(ang),300-190*Math.cos(ang),C.amber,11)
   +'<circle cx="'+(635+190*Math.sin(ang))+'" cy="'+(300-190*Math.cos(ang))+'" r="17" fill="'+C.gold+'"/>'
   +txt(635,452,"servo",17,C.mut);
  return s;
 }
 /* board family */
 s+=arduinoBoard(210,215,540,270,ph);
 if(kind==="blink"||kind==="led"||kind==="pwmled"){
  var on=kind==="blink"?(Math.sin(ph*(1.5+3*p))>0?1:0.08):0.15+0.85*q;
  s+='<circle cx="790" cy="300" r="'+(26+38*on)+'" fill="'+C.red+'" opacity="'+(0.35+0.65*on)+'"/>'
   +'<path d="M750 300 H790" stroke="'+C.gold+'" stroke-width="5"/>'
   +resistorSymbol(560,405,"220Ω")
   +txt(790,392,"LED",17,C.red);
 }else if(kind==="button"){
  var pressed=Math.sin(ph*2.4)>0.25;
  s+='<rect x="735" y="270" width="110" height="110" rx="16" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
   +'<circle cx="790" cy="325" r="'+(pressed?30:38)+'" fill="'+(pressed?C.acc:C.red)+'"/>'
   +txt(790,425,pressed?"LOW":"HIGH",18,pressed?C.acc:C.red)
   +resistorSymbol(520,405,"Rpull");
 }else if(kind==="pot"||kind==="ldr"){
  if(kind==="pot"){
   var a=(-2.35+4.7*p);
   s+='<circle cx="790" cy="320" r="72" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
    +arrow(790,320,790+58*Math.cos(a),320+58*Math.sin(a),C.gold,8)
    +txt(790,430,"potentiometer",16,C.mut);
  }else{
   s+='<circle cx="790" cy="240" r="'+(28+42*p)+'" fill="'+C.gold+'"/>'
    +resistorSymbol(700,390,"LDR");
  }
 }else{
  s+=scope(610,150,260,130,function(u){return clamp(u*q+0.08,0,1);},C.acc,"ADC")
   +txt(480,170,"A0 · D13 · PWM",18,C.mut);
 }
 return s;
}
function sceneSVG(scr,d,x,y,ph){
 var set=d.set;
 var p=set.length>1?clamp((x-set[0])/((set[set.length-1]-set[0])||1),0,1):0.5;
 var ys=set.map(function(v){return trueY(d,v,0);});
 var y0=Math.min.apply(null,ys),y1=Math.max.apply(null,ys);
 var q=y1>y0?clamp((y-y0)/(y1-y0),0,1):0.5;
 d._x=x;
 var kind=kindOf(scr,d),body="";
 if(d.scene==="circuit")body=sceneCircuit(kind,d,p,q,ph);
 else if(d.scene==="optics"||d.scene==="modern"&&kind==="doubleslit")body=sceneOptics(kind,d,p,q,ph);
 else if(d.scene==="modern")body=sceneModern(kind,d,p,q,ph);
 else if(d.scene==="thermo")body=sceneThermo(kind,d,p,q,ph);
 else if(d.scene==="arduino")body=sceneArduino(kind,d,p,q,ph);
 else if(d.scene==="wave")body=sceneWave(kind,d,p,q,ph);
 else body=sceneMech(kind,d,p,q,ph);
 return '<svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'
  +esc(EN()?d.tEn:d.tAr)+'">'
  +readout(24,20,EN()?d.xEn:d.xAr,x,d.xu,C.line)
  +scaleReadout(636,20,EN()?d.yEn:d.yAr,y,d.yu,scr+"-"+d.u+"-"+d.l+"-"+x)
  +body+'</svg>';
}
function graphSVG(d,rows,fit){
 var W=720,H=380,pad=72;
 var raw=(d.model==="lin"||d.model==="step45"||d.model==="xor");
 function U(x){return raw?x:f(d.model,x);}
 var us=d.set.map(U);
 var u0=Math.min.apply(null,us),u1=Math.max.apply(null,us);
 if(u1===u0)u1=u0+1;
 var ys=rows.map(function(r){return r.y;});
 var allY=ys.slice();
 if(fit)allY=allY.concat([fit.slope*u0+fit.inter,fit.slope*u1+fit.inter]);
 var y0=Math.min.apply(null,allY),y1=Math.max.apply(null,allY);
 if(y1===y0)y1=y0+1;var ym=(y1-y0)*0.14;y0-=ym;y1+=ym;
 function X(u){return pad+(u-u0)/((u1-u0)||1)*(W-pad-28);}
 function Y(y){return H-58-(y-y0)/(y1-y0)*(H-104);}
 var s='<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;height:auto;background:rgba(8,22,26,.55);border:1px solid var(--line);border-radius:14px" role="img" aria-label="'+esc(L("الرسم البياني","Graph"))+'">';
 for(var i=0;i<=4;i++){
  var gy=46+(H-104)*i/4,gx=pad+(W-pad-28)*i/4;
  s+='<line x1="'+pad+'" y1="'+gy+'" x2="'+(W-28)+'" y2="'+gy+'" stroke="rgba(140,210,198,.16)"/>'
   +'<line x1="'+gx+'" y1="46" x2="'+gx+'" y2="'+(H-58)+'" stroke="rgba(140,210,198,.16)"/>'
   +'<text x="'+(pad-8)+'" y="'+(gy+4)+'" text-anchor="end" font-size="12" fill="currentColor">'+fmt(y1-(y1-y0)*i/4)+'</text>'
   +'<text x="'+gx+'" y="'+(H-38)+'" text-anchor="middle" font-size="12" fill="currentColor">'+fmt(u0+(u1-u0)*i/4)+'</text>';
 }
 s+='<line x1="'+pad+'" y1="'+(H-58)+'" x2="'+(W-28)+'" y2="'+(H-58)+'" stroke="currentColor" opacity=".55"/>'
  +'<line x1="'+pad+'" y1="46" x2="'+pad+'" y2="'+(H-58)+'" stroke="currentColor" opacity=".55"/>';
 if(fit){
  s+='<line x1="'+X(u0)+'" y1="'+Y(fit.slope*u0+fit.inter)+'" x2="'+X(u1)+'" y2="'+Y(fit.slope*u1+fit.inter)+'" stroke="#2fd4a7" stroke-width="3.5"/>';
 }
 rows.forEach(function(r){
  s+='<circle cx="'+X(U(r.x))+'" cy="'+Y(r.y)+'" r="7" fill="#e8a33d" stroke="#fff" stroke-width="2"/>';
 });
 var xlab=transformLabel(d);
 s+='<text x="'+(W/2)+'" y="'+(H-8)+'" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">'
  +esc(xlab)+'</text>'
  +'<text x="18" y="'+(H/2)+'" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" transform="rotate(-90 18 '+(H/2)+')">'
  +esc(EN()?d.yEn:d.yAr)+' ('+esc(d.yu)+')</text></svg>';
 return s;
}
function transformLabel(d){
 var x=EN()?d.xEn:d.xAr,u=d.xu?" ("+d.xu+")":"";
 switch(d.model){
  case "sq":return x+"²"+(d.xu?" ("+d.xu.split("/").map(function(part){return part+"²";}).join("/")+")":"");
  case "inv":return "1 / "+x+(d.xu?" (1/"+d.xu+")":"");
  case "inv2":return "1 / "+x+"²";
  case "inv4":return "1 / sin⁴(θ/2)";
  case "cos":return "cosθ";
  case "cos2":return "cos²θ";
  case "cos2pi":return "cos²(πΔ/λ)";
  case "cos2deg":return "cos²θ";
  case "sin":return "sinθ";
  case "log":return "log("+x+")";
  case "t4":return x+"⁴";
  case "sqrt":return "√"+x;
  case "expdecay":case "expris":return x+u;
  default:return x+u;
 }
}
/* ===== the workspace: identical shell to the core experiments ===== */
var overlay=null,rafId=null;
var FLOW=[["إعداد","Set up"],["قياس وتسجيل","Measure"],["جدول","Table"],
 ["رسم","Graph"],["استخراج","Extract"],["إنهاء","Finish"]];
var ICON={
 exit:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>',
 burger:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
 sample:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
 table:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/></svg>',
 graph:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 3v17h17"/><path d="M7 15l4-5 3 3 5-7"/></svg>',
 theory:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
 result:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5.5"/></svg>'
};
function close(){
 if(rafId){cancelAnimationFrame(rafId);rafId=null;}
 if(overlay){overlay.remove();overlay=null;document.body.style.overflow="";}
 try{if(window.__ORB_BOOK_GATE_REFRESH)window.__ORB_BOOK_GATE_REFRESH();}catch(e){}
 try{if(window.__ORB_BOOK_GATE)window.__ORB_BOOK_GATE.decorate();}catch(e){}
}
function open(scr,unit,lesson){
 mergeCustomIntoBooks();
 if(window.__ORB_BOOK_GATE&&!window.__ORB_BOOK_GATE.isUnlocked(scr)){
  window.__ORB_BOOK_GATE.openGate(scr,"");return;
 }
 var list=BOOKS[scr]||[];
 var d=list.find(function(x){return x.u===unit&&x.l===lesson;});
 if(!d)return;
 close();
 var key=scr+":"+unit+":"+lesson;
 window.__orbCurLesson=key;
 var state=(window.__ORB_BOOK_BENCH_STATE=window.__ORB_BOOK_BENCH_STATE||{});
 var saved=state[key]||null;
 var variant=saved?[0,1,2].indexOf(+saved.v)>=0?+saved.v:0:0;
 var rows=saved&&Array.isArray(saved.rows)
  ?saved.rows.filter(function(r){return Array.isArray(r)&&d.set.indexOf(+r[0])>=0&&isFinite(+r[1]);})
    .map(function(r){return {x:+r[0],y:+r[1]};}).sort(function(a,b){return a.x-b.x;})
  :[];
 var best=saved&&typeof saved.best==="number"?saved.best:null;
 var cur=rows.length?rows[rows.length-1].x:d.set[0];
 var fit=(saved&&saved.done&&rows.length>=6)?regression(d,rows):null;
 var drawer=fit?"result":null,menuOpen=false,infoOpen=false,sampleOpen=false;
 var kpOpen=false,kpVal="",toastMsg="",toastKind="";
 var reduced=false;
 try{reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
 function persist(){
  var prev=state[key]||{};
  state[key]={v:variant,rows:rows.map(function(r){return [r.x,r.y];}),
   best:best,done:!!(prev.done||fit),t:Date.now()};
  if(window.__ORB_SAVE_BOOK_PROGRESS)window.__ORB_SAVE_BOOK_PROGRESS();
 }
 function reading(){
  var y=trueY(d,cur,variant);
  var amp=Math.max(Math.abs(y)*0.0005,Math.pow(10,-decimals(y))*0.5);
  return y+scatter(scr+unit+"-"+lesson+"-"+variant+"-"+cur,amp);
 }
 function distinctCount(){
  var seen={};rows.forEach(function(r){seen[r.x]=1;});
  return Object.keys(seen).length;
 }
 function gradeInfo(){
  if(!fit)return null;
  var accepted=d.a*[1,0.92,1.08][variant];
  var errPct=Math.abs(fit.slope-accepted)/Math.abs(accepted)*100;
  var grade=Math.max(0,Math.round(100-errPct*4));
  return {accepted:accepted,errPct:errPct,grade:grade};
 }
 function stepIndex(){
  if(fit)return 5;
  if(distinctCount()>=6)return 4;
  if(drawer==="graph")return 3;
  if(drawer==="table")return 2;
  if(rows.length)return 1;
  return 0;
 }
 overlay=document.createElement("div");
 overlay.id="bookBenchOverlay";
 overlay.className="ww-shell";
 overlay.setAttribute("role","dialog");overlay.setAttribute("aria-modal","true");
 overlay.setAttribute("aria-label",EN()?d.tEn:d.tAr);
 overlay.style.zIndex="2950";
 document.body.appendChild(overlay);document.body.style.overflow="hidden";
 var phase=0,lastT=0;
 function animate(t){
  if(!overlay)return;
  if(!lastT)lastT=t;
  var dt=Math.min(0.05,(t-lastT)/1000);lastT=t;
  if(!reduced&&!document.hidden)phase+=dt;
  var host=overlay.querySelector("#bbScene");
  if(host)host.innerHTML=sceneSVG(scr,d,cur,reading(),phase);
  rafId=requestAnimationFrame(animate);
 }
 function toolBtn(id,icon,label,badge){
  return '<button type="button" class="ww-tool'+(drawer===id||(id==="theory"&&infoOpen)||(id==="sample"&&sampleOpen)?" on":"")
   +'" data-bb-tool="'+id+'">'+icon+'<span class="ww-lab">'+label+'</span>'
   +(badge?'<span class="ww-badge">'+badge+'</span>':"")+'</button>';
 }
 function resultCardHTML(gi){
  var ex=extraOf(scr,d),li=EN()?1:0;
  var dv=derivedValue(ex,fit);
  var unc=(fit.se&&fit.slope)?Math.abs(fit.se/fit.slope)*100:null;
  var s='<div class="ww-card" style="background:rgba(18,38,42,.7);border:1px solid var(--line);border-radius:16px;padding:14px 16px;line-height:1.95">'
   +'<b>'+esc(EN()?d.extEn:d.extAr)+'</b> = <span dir="ltr">'+fmt(fit.slope)
   +(fit.se?' ± '+fmt(fit.se):"")+'</span>'
   +(unc!==null?' <span class="small">('+L("عدم يقين الميل ","slope uncertainty ")+'<span dir="ltr">'+unc.toFixed(2)+'%</span>)</span>':"")
   +'<br>'+L("مقطع الرسم: ","Graph intercept: ")+'<span dir="ltr">'+fmt(fit.inter)+'</span> '+esc(d.yu)
   +'<br>'+L("القيمة المقبولة لهذه العينة: ","Accepted value for this sample: ")+'<span dir="ltr">'+fmt(gi.accepted)+'</span><br>'
   +L("الخطأ: ","Error: ")+'<span dir="ltr">'+gi.errPct.toFixed(2)+'%</span> · R² = <span dir="ltr">'+fit.r2.toFixed(3)+'</span>'
   +(best!==null?'<br>'+L("أفضل درجة محفوظة: ","Best saved grade: ")+'<b dir="ltr">'+best+' / 100</b>':"")
   +'</div>';
  if(ex&&dv!==null&&isFinite(dv)){
   var conc=ex.conc[li].replace("{v}",fmt(dv)).replace("{v2}",fmt(fit.slope/9.81));
   s+='<div class="ww-card" style="border:1px solid rgba(47,212,167,.45);border-radius:16px;padding:14px 16px;line-height:1.95;margin-top:10px">'
    +'<h3 style="margin:0 0 6px">'+L("الاستنتاج","Conclusion")+'</h3>'
    +(ex.dlabel[li]?'<p style="margin:0 0 6px"><b>'+esc(ex.dlabel[li])+'</b> = <span dir="ltr" style="font-weight:800">'+fmt(dv)+(ex.dunit?' '+esc(ex.dunit):"")+'</span></p>':"")
    +'<p style="margin:0">'+esc(conc)+'</p></div>';
  }
  s+='<p class="small" style="line-height:1.9">'+esc(EN()?d.lawEn:d.lawAr)+' '
   +L("النتيجة جت من قراءاتك انت ومن ميل رسمك.","The result came from your own readings and the slope of your graph.")+'</p>';
  return s;
 }
 function drawerHTML(){
  if(!drawer)return "";
  var nd=distinctCount(),gi=gradeInfo();
  var title=drawer==="table"?L("جدول القراءات","Readings table")
   :drawer==="graph"?L("الرسم البياني","Graph"):L("النتيجة والدرجة","Result and grade");
  var body="";
  if(drawer==="table"){
   body=rows.length
    ?'<table><thead><tr><th>#</th><th>'+esc(EN()?d.xEn:d.xAr)+' ('+esc(d.xu)+')</th><th>'
     +esc(EN()?d.yEn:d.yAr)+' ('+esc(d.yu)+')</th><th></th></tr></thead><tbody>'
     +rows.map(function(r,i){return '<tr><td>'+(i+1)+'</td><td dir="ltr">'+r.x+'</td><td dir="ltr">'+fmt(r.y)
       +'</td><td><button type="button" data-bb-del="'+i+'" class="btn sm" style="min-height:44px">'
       +L("حذف","Delete")+'</button></td></tr>';}).join("")+'</tbody></table>'
    :'<p class="small">'+L("لسه مفيش قراءات. اضبط الدرجة بإيدك من أزرار التحكم، اقرأ العداد على الجهاز، وسجّل قراءتك من زر التسجيل.",
        "No readings yet. Set the setting by hand, read the instrument on the apparatus, and record it with the record button.")+'</p>';
   body+='<p class="small">'+L("درجات مختلفة مسجلة: ","Distinct settings recorded: ")+nd+' / 6</p>';
  }else if(drawer==="graph"){
   body=rows.length?graphSVG(d,rows,fit)
    :'<p class="small">'+L("الرسم يظهر مع أول قراءة مسجلة، وخط الملاءمة يظهر بعد الاستخراج.",
        "The graph appears with your first reading; the fit line appears after extraction.")+'</p>';
   if(fit)body+='<p style="line-height:1.9">'+L("ميل خط الملاءمة: ","Fit slope: ")
    +'<b dir="ltr">'+fmt(fit.slope)+'</b> · R² = <b dir="ltr">'+fit.r2.toFixed(3)+'</b></p>';
  }else{
   if(fit&&gi){
    var verdict=gi.grade>=90?L("أداء خرافي، قياسك مضبوط.","Outstanding, your measurement is precise.")
     :gi.grade>=75?L("شغل محترم، قراءاتك قريبة من الحقيقة.","Solid work, your readings are close to the truth.")
     :gi.grade>=50?L("قريب، بس راجع القراءة المشكوك فيها وأعدها.","Close, but re-check the doubtful reading and redo it.")
     :L("راجع كتابة القراءات ووحداتها، وبعدين أعد القياس.","Check how you typed the readings and their units, then measure again.");
    body='<div style="text-align:center;padding:6px 0 2px">'
     +'<div style="font-size:3rem;font-weight:800;line-height:1.1;color:var(--teal-d)" dir="ltr">'+gi.grade+'<span style="font-size:1.2rem;color:var(--muted)"> / 100</span></div>'
     +'<p style="font-weight:800;line-height:1.8;margin:6px 0">'+verdict+'</p></div>'
     +resultCardHTML(gi);
   }else{
    body='<p style="line-height:1.9">'+L("الاستخراج يفتح بعد ست درجات مختلفة. المسجلة الآن: ",
      "Extraction opens after six distinct settings. Recorded now: ")+nd+' / 6</p>'
     +'<p class="small" style="line-height:1.9">'+L("الهدف: استخرج ","Goal: extract ")
     +'<b>'+esc(EN()?d.extEn:d.extAr)+'</b>'+L(" من ميل الرسم."," from the graph slope.")+'</p>';
   }
   body+='<button type="button" id="bbExtract" class="btn primary" style="min-height:54px;width:100%" '+(nd>=6?"":"disabled")+'>'
    +L("استخرج من الرسم","Extract from the graph")+'</button>'
    +'<div class="bb-result-host"></div>';
  }
  return '<div class="ww-scrim open" data-bb-scrim></div>'
   +'<aside class="ww-drawer open" aria-label="'+esc(title)+'">'
   +'<div class="ww-drawer-head"><b>'+title+'</b>'
   +'<button type="button" class="ww-drawer-close" data-bb-drawer-close aria-label="'+esc(L("إغلاق","Close"))+'">×</button></div>'
   +'<div class="ww-drawer-body">'
   +'<div style="display:flex;gap:8px;margin-bottom:12px">'
   +["table","graph","result"].map(function(id){
      return '<button type="button" class="btn sm" data-bb-tab="'+id+'" style="flex:1;min-height:48px;'
       +(drawer===id?'background:var(--teal);color:#fff;border-color:var(--teal);font-weight:800':'')+'">'
       +(id==="table"?L("الجدول","Table"):id==="graph"?L("الرسم","Graph"):L("النتيجة","Result"))+'</button>';
    }).join("")+'</div>'+body+'</div></aside>';
 }
 function menuHTML(){
  if(!menuOpen)return "";
  var nd=distinctCount();
  function item(id,label,sub){
   return '<button type="button" class="ww-menu-item" data-bb-menu="'+id+'">'+label
    +(sub?'<span class="ww-menu-sub">'+sub+'</span>':"")+'</button>';
  }
  return '<nav class="ww-menu open" aria-label="'+esc(L("قائمة التجربة","Experiment menu"))+'">'
   +'<h3>'+esc(EN()?d.tEn:d.tAr)+'</h3>'
   +item("theory",L("شرح الدرس والقانون","Lesson and law"))
   +item("table",L("جدول القراءات","Readings table"),nd+" / 6")
   +item("graph",L("الرسم البياني","Graph"))
   +item("result",L("الاستخراج والنتيجة","Extraction and result"),best!==null?best+" / 100":"")
   +'<div class="ww-menu-ctx"><h4>'+L("العينة","Sample")+'</h4>'
   +[0,1,2].map(function(v){
      return '<button type="button" class="ww-menu-opt'+(v===variant?" on":"")+'" data-bb-var="'+v+'">'
       +'<span class="ww-menu-dot"></span>'+L("عينة ","Sample ")+String.fromCharCode(65+v)+'</button>';
    }).join("")
   +'<h4>'+esc(EN()?d.xEn:d.xAr)+' ('+esc(d.xu)+')</h4>'
   +d.set.map(function(v){
      var done=rows.some(function(r){return r.x===v;});
      return '<button type="button" class="ww-menu-opt'+(v===cur?" on":"")+'" data-bb-set="'+v+'">'
       +'<span class="ww-menu-dot"></span><span dir="ltr">'+v+'</span>'
       +(done?'<span class="ww-menu-sub">✓</span>':"")+'</button>';
    }).join("")
   +'</div>'
   +item("back",L("رجوع لقائمة الدروس","Back to the lesson list"))
   +'</nav>';
 }
 function infoHTML(){
  if(!infoOpen)return "";
  var ex=extraOf(scr,d),li=EN()?1:0;
  return '<div class="ww-info open"><div class="ww-info-scrim" data-bb-info-close></div>'
   +'<aside class="ww-info-sheet"><div class="ww-info-head"><b>'+L("شرح الدرس والقانون","Lesson and law")+'</b>'
   +'<button type="button" class="ww-drawer-close" data-bb-info-close aria-label="'+esc(L("إغلاق","Close"))+'">×</button></div>'
   +'<div class="ww-info-body">'
   +'<div class="ww-card"><h3>'+esc(EN()?d.tEn:d.tAr)+'</h3>'
   +(ex?'<p><b>'+L("الهدف: ","Aim: ")+'</b>'+esc(ex.aim[li])+'</p>'
        +'<p><b>'+L("الأدوات: ","Apparatus: ")+'</b>'+esc(ex.app[li])+'</p>'
     :'<p>'+L("الهدف: استخرج ","Goal: extract ")+'<b>'+esc(EN()?d.extEn:d.extAr)+'</b>'
      +L(" من قراءاتك عند ست درجات مختلفة على الأقل."," from your readings at six or more distinct settings.")+'</p>')
   +'</div>'
   +'<div class="ww-card"><h3>'+L("القانون","The law")+'</h3>'
   +'<p>'+esc(EN()?d.lawEn:d.lawAr)+'</p>'
   +'<p dir="ltr" style="font-family:ui-monospace,Menlo,monospace;font-size:1.1rem;text-align:center;margin-top:10px">'+esc(d.formula)+'</p></div>'
   +'<div class="ww-card"><h3>'+L("الخطوات","Steps")+'</h3>'
   +(ex?'<p style="line-height:1.95">'+esc(ex.proc[li])+'</p>':"")
   +'<ol style="margin:0;padding-inline-start:22px;line-height:2">'
   +'<li>'+L("اسحب الجهاز بإيدك يمين وشمال أو استخدم أزرار التحكم لضبط الدرجة.","Drag the apparatus left or right by hand, or use the controls, to set the setting.")+'</li>'
   +'<li>'+L("اقرأ مؤشر المقياس المدرج على الجهاز واكتب القراءة بنفسك، وانتبه لأصغر تدريج.","Read the needle on the graduated scale and type the reading yourself, minding the least count.")+'</li>'
   +'<li>'+L("كرر عند ست درجات متباعدة وسجّلها في الجدول.","Repeat at six well-spread settings and record them in the table.")+'</li>'
   +'<li>'+L("افتح الرسم، فالمحور الأفقي محوّل حتى يستقيم الخط، واستخرج النتيجة ودرجتك.","Open the graph: the horizontal axis is transformed so the line is straight. Extract your result and grade.")+'</li>'
   +'</ol></div>'
   +(ex?'<div class="ww-card"><h3>'+L("احتياطات","Precautions")+'</h3><p style="line-height:1.95">'+esc(ex.prec[li])+'</p></div>':"")
   +'</div></aside></div>';
 }
 function sampleHTML(){
  if(!sampleOpen)return "";
  return '<div class="ww-sample-pop open"><h3>'+L("اختر العينة","Choose the sample")+'</h3>'
   +'<div class="ww-sample-grid">'
   +[0,1,2].map(function(v){
      return '<button type="button" data-bb-var="'+v+'" class="'+(v===variant?"on":"")+'">'
       +'<span class="grow">'+L("عينة ","Sample ")+String.fromCharCode(65+v)+'</span>'
       +(v===variant?'<span>✓</span>':"")+'</button>';
    }).join("")+'</div>'
   +'<p class="small" style="line-height:1.85">'+L("تغيير العينة بيبدأ جدول جديد بقيمة مخفية مختلفة.",
      "Changing the sample starts a new table with a different hidden value.")+'</p></div>';
 }
 function keypadHTML(){
  if(!kpOpen)return "";
  var keys=["7","8","9","4","5","6","1","2","3",".","0","⌫"];
  return '<div class="ww-keypad open"><div class="ww-kp-card" role="dialog" aria-modal="true">'
   +'<h3>'+L("اكتب قراءة العداد بنفسك","Type the instrument reading yourself")+'</h3>'
   +'<p class="ww-kp-hint">'+esc(EN()?d.yEn:d.yAr)+' · '+esc(EN()?d.xEn:d.xAr)
   +' = <span dir="ltr">'+cur+' '+esc(d.xu)+'</span><br>'
   +L("اقرأ موضع المؤشر على المقياس المدرج، أصغر تدريج ","Read the needle position on the graduated scale; least count ")
   +'<span dir="ltr">'+leastCount(reading()).toFixed(decimals(reading()))+' '+esc(d.yu)+'</span></p>'
   +'<div class="ww-kp-disp"><span dir="ltr">'+(kpVal||"—")+'</span><span class="ww-kp-unit">'+esc(d.yu)+'</span></div>'
   +'<div class="ww-kp-grid">'
   +keys.map(function(k){return '<button type="button" data-bb-key="'+k+'">'+k+'</button>';}).join("")
   +'<button type="button" class="ww-kp-sign" data-bb-key="-">− / +</button></div>'
   +'<div class="ww-kp-actions"><button type="button" class="ww-kp-cancel" data-bb-kp-cancel>'
   +L("إلغاء","Cancel")+'</button>'
   +'<button type="button" class="ww-kp-enter" data-bb-kp-enter>'+L("سجّل القراءة","Record reading")+'</button></div>'
   +'</div></div>';
 }
 function render(){
  var nd=distinctCount(),step=stepIndex(),ix=d.set.indexOf(cur);
  overlay.innerHTML=
   '<header class="ww-hud">'
   +'<button type="button" class="ww-exit" id="bbClose">'+ICON.exit+'<span>'+L("خروج","Exit")+'</span></button>'
   +'<div class="ww-title">'+esc(EN()?d.tEn:d.tAr)+'</div>'
   +'<button type="button" class="ww-step" data-bb-info>'+FLOW[step][EN()?1:0]+'</button>'
   +'<div class="ww-flow" aria-label="'+esc(L("مراحل التجربة","Experiment stages"))+'">'
   +FLOW.map(function(fl,i){
      return '<div class="ww-flow-step'+(i<step?" done":i===step?" now":"")+'" title="'+esc(fl[EN()?1:0])+'">'
       +'<span class="ww-flow-dot"></span><span class="ww-flow-lab">'+esc(fl[EN()?1:0])+'</span></div>';
    }).join("")+'</div>'
   +'<span class="ww-prog" data-bb-prog role="button" tabindex="0">'+nd+' / 6'
   +(best!==null?' · '+best+' / 100':"")+'</span>'
   +'<button type="button" class="ww-burger'+(menuOpen?" on":"")+'" data-bb-burger aria-label="'
   +esc(L("قائمة التجربة","Experiment menu"))+'">'+ICON.burger+'</button>'
   +'</header>'
   +'<main class="ww-main"><section class="ww-centre">'
   +'<div class="ww-scene" id="bbScene" style="touch-action:pan-y;cursor:ew-resize" title="'
   +esc(L("اسحب الجهاز يمين وشمال لتغيير الدرجة","Drag the apparatus left or right to change the setting"))+'"></div>'
   +'<div class="ww-ctlbar">'
   +'<div style="width:100%;display:flex;justify-content:space-between;gap:10px;align-items:baseline">'
   +'<b>'+esc(EN()?d.xEn:d.xAr)+' ('+esc(d.xu)+')</b>'
   +'<span dir="ltr" style="font-size:1.3rem;font-weight:800;color:var(--teal-d)">'+cur+'</span></div>'
   +'<div style="display:flex;gap:8px;width:100%">'
   +'<button type="button" class="btn" data-bb-prev '+(ix<=0?"disabled":"")+' style="flex:1;min-height:50px">'
   +L("الدرجة اللي قبلها","Previous setting")+'</button>'
   +'<button type="button" class="btn" data-bb-next '+(ix>=d.set.length-1?"disabled":"")+' style="flex:1;min-height:50px">'
   +L("الدرجة اللي بعدها","Next setting")+'</button></div>'
   +'<div style="display:flex;flex-wrap:wrap;gap:7px;width:100%">'
   +d.set.map(function(v){
      var done=rows.some(function(r){return r.x===v;});
      return '<button type="button" class="btn sm" data-bb-set="'+v+'" style="flex:1 1 62px;min-height:46px;'
       +(v===cur?'outline:3px solid var(--ww-acc);font-weight:800':'')+'"><span dir="ltr">'+v+'</span>'
       +(done?' ✓':"")+'</button>';
    }).join("")+'</div>'
   +'</div></section></main>'
   +'<nav class="ww-dockbar"><div class="ww-recrow">'
   +'<button type="button" class="btn amber" data-bb-record>'+L("سجّل قراءة العداد","Record the reading")+'</button>'
   +(nd>=6&&!fit?'<button type="button" class="btn primary" data-bb-extract-now>'
      +L("استخرج النتيجة","Extract the result")+'</button>':"")
   +'</div><div class="ww-tools">'
   +toolBtn("sample",ICON.sample,L("العينة","Sample"),String.fromCharCode(65+variant))
   +toolBtn("table",ICON.table,L("الجدول","Table"),nd?String(nd):"")
   +toolBtn("graph",ICON.graph,L("الرسم","Graph"),"")
   +toolBtn("result",ICON.result,L("النتيجة","Result"),best!==null?String(best):"")
   +toolBtn("theory",ICON.theory,L("الشرح","Theory"),"")
   +'</div></nav>'
   +drawerHTML()+menuHTML()+infoHTML()+sampleHTML()+keypadHTML()
   +'<div class="ww-toast'+(toastMsg?" show "+toastKind:"")+'" role="status">'+esc(toastMsg)+'</div>';
  var host=overlay.querySelector("#bbScene");
  if(host)host.innerHTML=sceneSVG(scr,d,cur,reading(),phase);
  var dock=overlay.querySelector(".ww-dockbar");
  if(dock)overlay.style.setProperty("--ww-dock-h",dock.offsetHeight+"px");
  wire();
 }
 function toast(msg,kind){
  toastMsg=msg;toastKind=kind||"";
  render();
  setTimeout(function(){if(overlay&&toastMsg===msg){toastMsg="";render();}},4200);
 }
 function setSetting(v){
  cur=+v;menuOpen=false;render();
 }
 function recordValue(v){
  rows=rows.filter(function(r){return r.x!==cur;});
  rows.push({x:cur,y:v});rows.sort(function(a,b){return a.x-b.x;});
  fit=null;persist();
  var nd=distinctCount();
  if(nd>=6){drawer="result";toast(L("كملت ست درجات. استخرج نتيجتك من الرسم.","Six settings complete. Extract your result from the graph."),"good");}
  else toast(L("سجلت قراءتك عند الدرجة ","Recorded your reading at setting ")+cur
    +L(". فاضل ",". Remaining ")+(6-nd)+L(" درجات."," settings."),"good");
 }
 function doExtract(){
  if(distinctCount()<6)return;
  fit=regression(d,rows);drawer="result";
  var gi=gradeInfo();
  if(gi&&(best===null||gi.grade>best))best=gi.grade;
  persist();render();
 }
 function wire(){
  overlay.querySelector("#bbClose").onclick=close;
  var burger=overlay.querySelector("[data-bb-burger]");
  if(burger)burger.onclick=function(){menuOpen=!menuOpen;drawer=null;sampleOpen=false;render();};
  overlay.querySelectorAll("[data-bb-info]").forEach(function(b){
   b.onclick=function(){infoOpen=true;menuOpen=false;render();};});
  overlay.querySelectorAll("[data-bb-info-close]").forEach(function(b){
   b.onclick=function(){infoOpen=false;render();};});
  var prog=overlay.querySelector("[data-bb-prog]");
  if(prog)prog.onclick=function(){drawer="table";render();};
  overlay.querySelectorAll("[data-bb-set]").forEach(function(b){
   b.onclick=function(){setSetting(b.dataset.bbSet);};});
  if(!overlay._bbDragWired){
   overlay._bbDragWired=true;
   var drag=null;
   overlay.addEventListener("pointerdown",function(e){
    var sc=e.target&&e.target.closest?e.target.closest("#bbScene"):null;
    if(!sc)return;
    drag={x:e.clientX,ix:d.set.indexOf(cur)};
   });
   overlay.addEventListener("pointermove",function(e){
    if(!drag)return;
    var step=Math.round((e.clientX-drag.x)/55);
    var ni=Math.max(0,Math.min(d.set.length-1,drag.ix+step));
    if(d.set[ni]!==cur)setSetting(d.set[ni]);
   });
   overlay.addEventListener("pointerup",function(){drag=null;});
   overlay.addEventListener("pointercancel",function(){drag=null;});
  }
  var prev=overlay.querySelector("[data-bb-prev]"),next=overlay.querySelector("[data-bb-next]");
  if(prev)prev.onclick=function(){var i=d.set.indexOf(cur);if(i>0)setSetting(d.set[i-1]);};
  if(next)next.onclick=function(){var i=d.set.indexOf(cur);if(i<d.set.length-1)setSetting(d.set[i+1]);};
  overlay.querySelectorAll("[data-bb-tool]").forEach(function(b){
   b.onclick=function(){
    var id=b.dataset.bbTool;menuOpen=false;
    if(id==="theory"){infoOpen=!infoOpen;drawer=null;sampleOpen=false;}
    else if(id==="sample"){sampleOpen=!sampleOpen;drawer=null;infoOpen=false;}
    else{drawer=drawer===id?null:id;sampleOpen=false;infoOpen=false;}
    render();
   };});
  overlay.querySelectorAll("[data-bb-tab]").forEach(function(b){
   b.onclick=function(){drawer=b.dataset.bbTab;render();};});
  overlay.querySelectorAll("[data-bb-drawer-close],[data-bb-scrim]").forEach(function(b){
   b.onclick=function(){drawer=null;render();};});
  overlay.querySelectorAll("[data-bb-menu]").forEach(function(b){
   b.onclick=function(){
    var id=b.dataset.bbMenu;menuOpen=false;
    if(id==="back"){close();return;}
    if(id==="theory")infoOpen=true;else drawer=id;
    render();
   };});
  overlay.querySelectorAll("[data-bb-var]").forEach(function(b){
   b.onclick=function(){
    var v=+b.dataset.bbVar;
    if(v===variant){sampleOpen=false;menuOpen=false;render();return;}
    variant=v;rows=[];fit=null;drawer=null;sampleOpen=false;menuOpen=false;persist();
    toast(L("غيّرت العينة، فبدأ جدول جديد بقيمة مخفية مختلفة.","Sample changed, so a new table started with a different hidden value."));
   };});
  overlay.querySelectorAll("[data-bb-del]").forEach(function(b){
   b.onclick=function(){rows.splice(+b.dataset.bbDel,1);fit=null;persist();render();};});
  var rec=overlay.querySelector("[data-bb-record]");
  if(rec)rec.onclick=function(){kpOpen=true;kpVal="";drawer=null;menuOpen=false;sampleOpen=false;render();};
  var exNow=overlay.querySelector("[data-bb-extract-now]");
  if(exNow)exNow.onclick=doExtract;
  var ex=overlay.querySelector("#bbExtract");
  if(ex)ex.onclick=doExtract;
  overlay.querySelectorAll("[data-bb-key]").forEach(function(b){
   b.onclick=function(){
    var k=b.dataset.bbKey;
    if(k==="⌫")kpVal=kpVal.slice(0,-1);
    else if(k==="-")kpVal=kpVal.charAt(0)==="-"?kpVal.slice(1):"-"+kpVal;
    else if(k==="."&&kpVal.indexOf(".")>=0)return;
    else if(kpVal.replace(/[-.]/g,"").length<9)kpVal+=k;
    render();
   };});
  var cancel=overlay.querySelector("[data-bb-kp-cancel]");
  if(cancel)cancel.onclick=function(){kpOpen=false;render();};
  var enter=overlay.querySelector("[data-bb-kp-enter]");
  if(enter)enter.onclick=function(){
   var v=parseFloat(kpVal);
   if(!isFinite(v)){toast(L("اكتب رقمًا صحيحًا من قراءة العداد.","Type a valid number from the instrument reading."),"warn");return;}
   kpOpen=false;recordValue(v);
  };
 }
 overlay.addEventListener("keydown",function(e){
  if(e.key==="Escape"){
   if(kpOpen){kpOpen=false;render();}
   else if(drawer||menuOpen||infoOpen||sampleOpen){drawer=null;menuOpen=false;infoOpen=false;sampleOpen=false;render();}
   else close();
  }
 });
 render();
 rafId=requestAnimationFrame(animate);
}
function printBook(scr,unit,title,unitTitle){
 mergeCustomIntoBooks();
 if(window.__ORB_BOOK_GATE&&!window.__ORB_BOOK_GATE.isUnlocked(scr)){
  window.__ORB_BOOK_GATE.openGate(scr,"");return;
 }
 var list=(BOOKS[scr]||[]).filter(function(d){return unit==null||d.u===unit;});
 close();
 overlay=document.createElement("div");overlay.id="bookBenchOverlay";
 overlay.style.cssText="position:fixed;inset:0;z-index:2950;overflow:auto;background:#fff;color:#14202b;padding:18px";
 var html='<div style="max-width:820px;margin:0 auto">'
  +'<div data-noprint style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">'
  +'<button type="button" id="bbClose" class="btn sm" style="min-height:48px">'+L("رجوع","Back")+'</button>'
  +'<button type="button" id="bbPdf" class="btn primary" style="min-height:48px">'
  +L("نزّل PDF نظريات الدروس (بدون أسئلة الامتحان)","Download lesson-theories PDF (no exam questions)")+'</button></div>'
  +'<div id="bbPrintSheet"><h1 style="line-height:1.5">'+esc(title||"Orbita")+'</h1>'
  +(unitTitle?'<h2>'+esc(unitTitle)+'</h2>':"")
  +'<p>'+L("نظريات دروس الكتاب وشروحها ومعادلاتها فقط. أسئلة الامتحان غير موجودة في هذا الملف.",
            "Book lesson theories, explanations and formulas only. Exam questions are not in this file.")+'</p>';
 var lastUnit=-1;
 list.forEach(function(d){
  if(d.u!==lastUnit){lastUnit=d.u;html+='<h2>'+L("الوحدة ","Unit ")+(d.u+1)+'</h2>';}
  html+='<section style="break-inside:avoid;border-top:1px solid #ccd;padding:12px 0">'
   +'<h3>'+(d.l+1)+'. '+esc(EN()?d.tEn:d.tAr)+'</h3><p style="line-height:1.95">'
   +esc(EN()?d.lawEn:d.lawAr)+'</p><p dir="ltr" style="font-family:monospace;text-align:center">'
   +esc(d.formula)+'</p><p class="small">'
   +L("تجربة الدرس داخل الكتاب: اضبط ","Book lesson bench: set ")
   +esc(EN()?d.xEn:d.xAr)+L(" وقِس "," and measure ")+esc(EN()?d.yEn:d.yAr)
   +L(" عند ست درجات على الأقل واستخرج "," at six or more settings and extract ")
   +esc(EN()?d.extEn:d.extAr)+'.</p></section>';
 });
 html+='</div></div>';
 overlay.innerHTML=html;document.body.appendChild(overlay);document.body.style.overflow="hidden";
 overlay.querySelector("#bbClose").onclick=close;
 overlay.querySelector("#bbPdf").onclick=function(){
  var btn=this;btn.disabled=true;btn.textContent=L("جارٍ تجهيز PDF…","Preparing PDF…");
  function go(){
   if(!window.html2pdf){btn.disabled=false;btn.textContent=L("تعذّر تحميل مولد PDF، حاول مرة أخرى","PDF generator failed to load, retry");return;}
   window.html2pdf().set({margin:12,filename:"orbita-book-lessons.pdf",
    image:{type:"jpeg",quality:0.92},html2canvas:{scale:2,useCORS:true},
    jsPDF:{unit:"mm",format:"a4",orientation:"portrait"}})
    .from(overlay.querySelector("#bbPrintSheet")).save()
    .then(function(){btn.disabled=false;btn.textContent=L("نزّل PDF نظريات الدروس (بدون أسئلة الامتحان)","Download lesson-theories PDF (no exam questions)");});
  }
  if(window.html2pdf)go();
  else{var sc=document.createElement("script");
   sc.src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
   sc.onload=go;sc.onerror=go;document.head.appendChild(sc);}
 };
}
mergeCustomIntoBooks();
window.__ORB_BOOK_BENCH={open:open,printBook:printBook,books:BOOKS,kinds:KINDS,
 kindOf:kindOf,sceneSVG:sceneSVG,
 addExperiment:function(scr,def){
   if(!window.__ORB_BOOK_GATE)return Promise.reject(new Error("gate-missing"));
   return window.__ORB_BOOK_GATE.addExperiment(scr,def).then(function(res){
     mergeCustomIntoBooks();return res;
   });
 },
 count:Object.keys(BOOKS).reduce(function(a,k){return a+BOOKS[k].length;},0)};
})();
