"use strict";
/* Book-internal lesson benches (2026-12-15, Mohamed). One animated
   simulation per lesson title in the five book courses, book by
   book: Serway 41, Floyd 33, Arduino 19, Hecht 33, Cengel 33 (159).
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
   Book-by-book recheck (2026-12-15): Serway first (40 benches),
   then Floyd, Arduino, Hecht and Cengel in that order, each with
   Serway Arena artistry round done after Cengel: all 40 benches
   re-audited kind by kind (per-bench chapter identity, mechanism
   set-up fault with its real symptom on the reading and on the
   apparatus, ordered Orbi measurement instruction, per-bench
   wrong precautions, fixed natural constants no longer drifting
   with the sample, a live free-body / field / energy / wave /
   state signature per chapter mechanism, and a mechanics-lab
   apparatus art pass: air tracks, force tables, copper coils,
   glass tanks, field lines, strobe ghosts and energy bars at
   computed rates), each perfect-learner path simulated before
   any claim. Hecht round done to the Arena standard after
   Arduino: all 33
   benches re-audited kind by kind (per-kind optical set-up fault
   with its real symptom on the reading, live ray/wavefront
   signature per chapter mechanism, chapter identity and the
   bench's own aim on the entry card, ordered Orbi measurement
   instruction per kind, per-kind wrong precautions, laser output
   never negative below threshold, Poynting derived value fixed),
   each perfect-learner path simulated before any claim.
   perfect-learner simulations through this engine before any
   claim. Cengel round done to the Arena standard after Hecht:
   all 33 benches re-audited kind by kind (per-kind thermal set-up
   fault with its real symptom on the reading and on the apparatus,
   chapter identity and the bench's own aim on the entry card,
   ordered Orbi measurement instruction per kind, per-kind wrong
   precautions, fixed physical constants no longer drifting with
   the sample, finer instruments where the slope needs them, a
   live state-diagram signature per chapter mechanism, and a
   thermal-plant apparatus art pass: steel, glass cutaways, copper
   pipework, insulation, frost, flame and flow at computed rates),
   each perfect-learner path simulated before any claim.
   Arduino Arena tranche (2026-12-15): editable locked sketch with
   upload, compile errors naming the line, mandatory code-to-wiring
   mismatch caused/observed/fixed before measuring, pin states with
   HIGH/LOW and PWM duty bar, serial monitor read by eye, bounded
   free-world pin-map wiring with visible refusals, deterministic
   pin/PWM scatter class; rotary instrument knob replaces the
   setting slider and the portrait rotate prompt moved in flow.
   Hecht Arena tranche (2026-12-15): Malus prototype at the
   standard numbers (I0 2.40 mW session sample, 0.02 mW leakage,
   detector-cover room-light fault), instrument scatter classes
   per bench (deterministic angle/count scales, noisy
   photodetectors with stated sigma, analogue rulers), fixed
   physical constants, angle values marked on the live ray
   signature, a legible scale strip co-visible with record on
   phones, no set-value buttons and no Orbi skip in Hecht, and a
   bounded rail-slot free world with visible refusals.
   Cengel Arena tranche (2026-12-15): instrument scatter classes
   per bench (deterministic state/table quantities, noisy thermal
   sensors with stated sigma, analogue pressure and dial gauges),
   latent heat, environment temperature and the free-plant cold
   reservoir fixed against sample drift, manometer density derived
   in kPa units, aims within 22 words, live state diagram with the
   recorded process path, numeric state values and the energy or
   mass balance from the same numbers the student reads, a legible
   scale strip co-visible with record on phones, no set-value
   buttons and no Orbi skip in Cengel, and a bounded thermal-plant
   free world (hot reservoir, piston/turbine/nozzle expansion,
   condenser) with visible refusals.
   Floyd round done to the Arena standard, then Arduino:
   all 19 benches re-audited kind by kind (fixed physical constants
   no longer drift with the sample, integer instruments read in
   whole counts/bytes, per-kind pinMode/wiring setup faults with
   their real symptoms, executing sketch + pin-state signature per
   kind, LED bench-supply sweep through 220 ohm, I2C 297 bus bits
   for a 32-byte write at 100-400 kHz), each perfect-learner path
   simulated before any claim. Floyd: all 33 benches
   simulated (every sample, every legal 6/7-setting path), zener
   and regulator benches given a finer instrument so a perfect
   learner reaches 100, op-amp/filter/Wien/555/SCR benches given
   their own apparatus scenes, units 6-7 enriched to the same
   aim/apparatus/procedure/precautions/conclusion depth as units
   0-5 with a derived constant and second value on every bench,
   live schematic signature with nodes, branch current and a
   per-kind scope trace, and chapter identity on the entry card.
   Serway Arena tranche (2026-12-15): instrument scatter classes
   per bench (deterministic vernier/vector/spectral scales, noisy
   balances, force sensors, meters and counters with stated sigma,
   analogue rulers, timers and dials), a legible scale strip
   co-visible with record and inside the keypad on phones, the
   free-body / field / energy / wave signature open in portrait
   with a numeric mechanism balance from the same numbers the
   student reads, aims within 22 words, no Orbi skip in Serway,
   unit 10 (AC, relativity, nucleus) no longer mislabelled as
   the free world, and a bounded open-mechanics free world
   (drive, load, sensor slots) with visible refusals closing
   the book after unit 10. Free-world benches now close all
   five books.
   Every tuned bench carries its own
   aim, apparatus, procedure, precautions and conclusion, and the
   result derives the physical constant itself (g, m, R, h, ...)
   with slope uncertainty. Shared engine upgrades for all books:
   the instrument is a graduated scale the student reads (least
   count shown, no ready digital number to copy), the apparatus
   setting is dragged by hand on the scene, and the graph plots
   y against the transformed variable so the fit is the straight
   line the student extracts from, axes titled with units. */
(function(){
var BOOKS={"scr-serway":[{"u":0,"l":0,"tAr":"الوحدات والأبعاد والتحليل البُعدي","tEn":"Units, dimensions and dimensional analysis","scene":"mech","xEn":"Length","xAr":"الطول","xu":"m","set":[0.2,0.4,0.6,0.8,1.0,1.2,1.4],"yEn":"Mass of uniform rod","yAr":"كتلة قضيب منتظم","yu":"kg","model":"lin","a":0.85,"formula":"m = λL","lawEn":"A uniform rod gains mass in proportion to length; the slope is its linear density.","lawAr":"القضيب المنتظم تزيد كتلته بتناسب مع طوله، والميل هو كثافته الخطية.","extEn":"Linear density λ","extAr":"الكثافة الخطية λ"},{"u":0,"l":1,"tAr":"أصغر تدريج وعدم اليقين في القياس","tEn":"Least count and measurement uncertainty","scene":"mech","xEn":"True length","xAr":"الطول الحقيقي","xu":"mm","set":[10,20,30,40,50,60,70],"yEn":"Measured length","yAr":"الطول المقاس","yu":"mm","model":"lin","a":0.98,"formula":"L_meas = k L_true","lawEn":"A scale with gain error reads a fixed fraction of the true length; slope exposes the calibration factor.","lawAr":"المسطرة ذات خطأ الكسب تقرأ نسبة ثابتة من الطول الحقيقي، والميل يكشف عامل المعايرة.","extEn":"Calibration factor k","extAr":"عامل المعايرة k"},{"u":0,"l":2,"tAr":"جمع المتجهات والمركبات","tEn":"Vector addition and components","scene":"mech","xEn":"Component Fx","xAr":"المركبة Fx","xu":"N","set":[2,4,6,8,10,12,14],"yEn":"Resultant squared R²","yAr":"مربع المحصلة R²","yu":"N²","model":"sq","a":1,"formula":"R² = Fx² + Fy²","lawEn":"Perpendicular components combine by Pythagoras, not by direct addition.","lawAr":"المركبات المتعامدة تجمع بفيثاغورس لا بالجمع المباشر.","extEn":"Slope (Pythagoras check)","extAr":"الميل (فحص فيثاغورس)","vb":1},{"u":0,"l":3,"tAr":"الضرب القياسي والاتجاهي","tEn":"Dot and cross products","scene":"mech","xEn":"Angle between vectors","xAr":"الزاوية بين المتجهين","xu":"°","set":[0,20,40,60,80,100,120],"yEn":"Dot product A·B","yAr":"الضرب القياسي A·B","yu":"N·m","model":"cos","a":24,"formula":"A·B = |A||B|cosθ","lawEn":"The dot product falls as cosθ and vanishes at 90 degrees.","lawAr":"الضرب القياسي يسقط مع cosθ وينعدم عند 90 درجة.","extEn":"Product |A||B|","extAr":"حاصل |A||B|"},{"u":1,"l":0,"tAr":"الموضع والإزاحة والسرعة المتوسطة واللحظية","tEn":"Position, displacement, average and instantaneous velocity","scene":"mech","xEn":"Time","xAr":"الزمن","xu":"s","set":[0.5,1,1.5,2,2.5,3,3.5],"yEn":"Position","yAr":"الموضع","yu":"m","model":"lin","a":3.2,"formula":"x = x0 + vt","lawEn":"Uniform velocity makes position grow linearly; slope is velocity.","lawAr":"السرعة المنتظمة تجعل الموضع ينمو خطيًا، والميل هو السرعة.","extEn":"Velocity v","extAr":"السرعة v"},{"u":1,"l":1,"tAr":"التسارع الثابت ومعادلات الحركة","tEn":"Constant acceleration and equations of motion","scene":"mech","xEn":"Time","xAr":"الزمن","xu":"s","set":[0.4,0.8,1.2,1.6,2.0,2.4,2.8],"yEn":"Displacement from rest","yAr":"الإزاحة من السكون","yu":"m","model":"sq","a":1.35,"formula":"x = ½at²","lawEn":"From rest under constant acceleration displacement grows with t squared; slope of x vs t² is a/2.","lawAr":"من السكون وبتسارع ثابت تنمو الإزاحة مع مربع الزمن، وميل x ضد t² هو a/2.","extEn":"Half acceleration a/2","extAr":"نصف التسارع a/2"},{"u":1,"l":2,"tAr":"السقوط الحر وقياس g","tEn":"Free fall and measuring g","scene":"mech","xEn":"Drop height","xAr":"ارتفاع السقوط","xu":"m","set":[0.2,0.4,0.6,0.8,1.0,1.2,1.4],"yEn":"Fall time squared","yAr":"مربع زمن السقوط","yu":"s²","model":"lin","a":0.204,"formula":"t² = (2/g)h","lawEn":"Free-fall time squared is proportional to height; slope gives 2/g.","lawAr":"مربع زمن السقوط الحر يتناسب مع الارتفاع، والميل يعطي 2/g.","extEn":"2/g","extAr":"2/g"},{"u":1,"l":3,"tAr":"حركة المقذوفات","tEn":"Projectile motion","scene":"mech","xEn":"Launch speed","xAr":"سرعة الإطلاق","xu":"m/s","set":[6,8,10,12,14,16,18],"yEn":"Range at 45°","yAr":"المدى عند 45°","yu":"m","model":"sq","a":0.102,"formula":"R = v²/g (45°)","lawEn":"At fixed angle range grows with speed squared.","lawAr":"عند زاوية ثابتة ينمو المدى مع مربع السرعة.","extEn":"1/g","extAr":"1/g"},{"u":2,"l":0,"tAr":"القانونان الأول والثاني ومخطط الجسم الحر","tEn":"First and second laws, free-body diagrams","scene":"mech","xEn":"Net force","xAr":"القوة المحصلة","xu":"N","set":[1,2,3,4,5,6,7],"yEn":"Acceleration","yAr":"التسارع","yu":"m/s²","model":"lin","a":0.42,"formula":"a = F/m","lawEn":"Acceleration is proportional to net force; slope is reciprocal mass.","lawAr":"التسارع يتناسب مع القوة المحصلة، والميل مقلوب الكتلة.","extEn":"1/m","extAr":"1/m"},{"u":2,"l":1,"tAr":"القانون الثالث وأزواج الفعل ورد الفعل","tEn":"Third law and action-reaction pairs","scene":"mech","xEn":"Push on A","xAr":"الدفع على أ","xu":"N","set":[2,4,6,8,10,12,14],"yEn":"Reaction on B","yAr":"رد الفعل على ب","yu":"N","model":"lin","a":1,"formula":"F_AB = −F_BA","lawEn":"Action and reaction are equal in magnitude and opposite in direction.","lawAr":"الفعل ورد الفعل متساويان مقدارًا ومتعاكسان اتجاهًا.","extEn":"Force ratio","extAr":"نسبة القوتين","fix":1},{"u":2,"l":2,"tAr":"الاحتكاك الساكن والحركي","tEn":"Static and kinetic friction","scene":"mech","xEn":"Normal force","xAr":"القوة العمودية","xu":"N","set":[5,10,15,20,25,30,35],"yEn":"Kinetic friction","yAr":"الاحتكاك الحركي","yu":"N","model":"lin","a":0.32,"formula":"fk = μk N","lawEn":"Kinetic friction is proportional to normal force; slope is μk.","lawAr":"الاحتكاك الحركي يتناسب مع القوة العمودية، والميل μk.","extEn":"Kinetic friction coefficient μk","extAr":"معامل الاحتكاك الحركي μk"},{"u":2,"l":3,"tAr":"قوة الطفو وقاعدة أرخميدس","tEn":"Buoyancy and Archimedes' principle","scene":"mech","xEn":"Immersed volume","xAr":"الحجم المغمور","xu":"cm³","set":[50,100,150,200,250,300,350],"yEn":"Buoyant force","yAr":"قوة الطفو","yu":"N","model":"lin","a":0.0098,"formula":"Fb = ρgV","lawEn":"Buoyancy equals weight of displaced liquid and grows with immersed volume.","lawAr":"الطفو يساوي وزن السائل المزاح وينمو مع الحجم المغمور.","extEn":"ρg","extAr":"ρg"},{"u":3,"l":0,"tAr":"الشغل والطاقة الحركية ونظرية الشغل-الطاقة","tEn":"Work, kinetic energy, work-energy theorem","scene":"mech","xEn":"Displacement","xAr":"الإزاحة","xu":"m","set":[0.2,0.4,0.6,0.8,1.0,1.2,1.4],"yEn":"Work by constant force","yAr":"شغل قوة ثابتة","yu":"J","model":"lin","a":7.5,"formula":"W = Fd","lawEn":"Work of a constant parallel force grows linearly with displacement.","lawAr":"شغل قوة ثابتة موازية ينمو خطيًا مع الإزاحة.","extEn":"Force F","extAr":"القوة F"},{"u":3,"l":1,"tAr":"طاقة الوضع وحفظ الطاقة الميكانيكية","tEn":"Potential energy and conservation of mechanical energy","scene":"mech","xEn":"Height","xAr":"الارتفاع","xu":"m","set":[0.2,0.4,0.6,0.8,1.0,1.2,1.4],"yEn":"Gravitational potential energy","yAr":"طاقة وضع الجاذبية","yu":"J","model":"lin","a":4.9,"formula":"U = mgh","lawEn":"Potential energy grows linearly with height; slope is weight mg.","lawAr":"طاقة الوضع تنمو خطيًا مع الارتفاع، والميل الوزن mg.","extEn":"Weight mg","extAr":"الوزن mg"},{"u":3,"l":2,"tAr":"القدرة","tEn":"Power","scene":"mech","xEn":"Time","xAr":"الزمن","xu":"s","set":[1,2,3,4,5,6,7],"yEn":"Energy delivered","yAr":"الطاقة المسلمة","yu":"J","model":"lin","a":18,"formula":"E = Pt","lawEn":"Constant power delivers energy linearly in time; slope is power.","lawAr":"القدرة الثابتة تسلم طاقة خطيًا مع الزمن، والميل القدرة.","extEn":"Power P","extAr":"القدرة P"},{"u":3,"l":3,"tAr":"الزخم والدفع والتصادمات","tEn":"Momentum, impulse and collisions","scene":"mech","xEn":"Impulse","xAr":"الدفع","xu":"N·s","set":[0.5,1,1.5,2,2.5,3,3.5],"yEn":"Momentum change","yAr":"تغير الزخم","yu":"kg·m/s","model":"lin","a":1,"formula":"J = Δp","lawEn":"Impulse equals momentum change, slope one.","lawAr":"الدفع يساوي تغير الزخم، والميل واحد.","extEn":"Impulse ratio","extAr":"نسبة الدفع","fix":1},{"u":4,"l":0,"tAr":"السرعة والتسارع الزاويان","tEn":"Angular velocity and acceleration","scene":"mech","xEn":"Time","xAr":"الزمن","xu":"s","set":[0.5,1,1.5,2,2.5,3,3.5],"yEn":"Angle turned","yAr":"الزاوية المدارة","yu":"rad","model":"lin","a":2.4,"formula":"θ = ωt","lawEn":"Constant angular velocity makes angle grow linearly.","lawAr":"السرعة الزاوية الثابتة تجعل الزاوية تنمو خطيًا.","extEn":"Angular velocity ω","extAr":"السرعة الزاوية ω"},{"u":4,"l":1,"tAr":"عزم القصور الذاتي وطاقته الحركية الدورانية","tEn":"Moment of inertia and rotational kinetic energy","scene":"mech","xEn":"Angular speed","xAr":"السرعة الزاوية","xu":"rad/s","set":[2,4,6,8,10,12,14],"yEn":"Rotational kinetic energy","yAr":"طاقة الحركة الدورانية","yu":"J","model":"sq","a":0.018,"formula":"K = ½Iω²","lawEn":"Rotational energy grows with ω squared; slope is I/2.","lawAr":"طاقة الدوران تنمو مع مربع ω، والميل I/2.","extEn":"Half moment of inertia I/2","extAr":"نصف عزم القصور I/2"},{"u":4,"l":2,"tAr":"العزم والقانون الثاني للدوران","tEn":"Torque and the second law for rotation","scene":"mech","xEn":"Torque","xAr":"العزم","xu":"N·m","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Angular acceleration","yAr":"التسارع الزاوي","yu":"rad/s²","model":"lin","a":2.8,"formula":"α = τ/I","lawEn":"Angular acceleration is proportional to torque; slope is 1/I.","lawAr":"التسارع الزاوي يتناسب مع العزم، والميل 1/I.","extEn":"1/I","extAr":"1/I"},{"u":4,"l":3,"tAr":"الزخم الزاوي وحفظه","tEn":"Angular momentum and its conservation","scene":"mech","xEn":"Moment of inertia","xAr":"عزم القصور","xu":"kg·m²","set":[0.02,0.04,0.06,0.08,0.1,0.12,0.14],"yEn":"Angular speed at fixed L","yAr":"السرعة الزاوية عند L ثابت","yu":"rad/s","model":"inv","a":0.36,"formula":"ω = L/I","lawEn":"With angular momentum fixed, ω falls as 1/I when mass moves outward.","lawAr":"عند ثبات الزخم الزاوي تسقط ω كمقلوب I عند ابتعاد الكتلة.","extEn":"Angular momentum L","extAr":"الزخم الزاوي L"},{"u":5,"l":0,"tAr":"الحركة التوافقية والبندول البسيط","tEn":"Harmonic motion and the simple pendulum","scene":"mech","xEn":"Length","xAr":"الطول","xu":"m","set":[0.2,0.4,0.6,0.8,1.0,1.2,1.4],"yEn":"Period squared","yAr":"مربع الزمن الدوري","yu":"s²","model":"lin","a":4.02,"formula":"T² = (4π²/g)L","lawEn":"Pendulum period squared is proportional to length.","lawAr":"مربع زمن البندول يتناسب مع الطول.","extEn":"4π²/g","extAr":"4π²/g"},{"u":5,"l":1,"tAr":"الموجات الميكانيكية وسرعتها","tEn":"Mechanical waves and their speed","scene":"wave","xEn":"Tension","xAr":"الشد","xu":"N","set":[5,10,15,20,25,30,35],"yEn":"Wave speed squared","yAr":"مربع سرعة الموجة","yu":"m²/s²","model":"lin","a":12.5,"formula":"v² = T/μ","lawEn":"String wave speed squared is proportional to tension.","lawAr":"مربع سرعة موجة الوتر يتناسب مع الشد.","extEn":"1/μ","extAr":"1/μ"},{"u":5,"l":2,"tAr":"الموجات الواقفة والرنين","tEn":"Standing waves and resonance","scene":"wave","xEn":"Harmonic number","xAr":"رقم التوافقية","xu":"n","set":[1,2,3,4,5,6,7],"yEn":"Resonant frequency","yAr":"تردد الرنين","yu":"Hz","model":"lin","a":85,"formula":"fn = n f1","lawEn":"Standing-wave harmonics are integer multiples of the fundamental.","lawAr":"توافقيات الموجة الواقفة مضاعفات صحيحة للأساسي.","extEn":"Fundamental f1","extAr":"التردد الأساسي f1"},{"u":5,"l":3,"tAr":"الصوت وسرعته في الهواء والمعادن","tEn":"Sound and its speed in air and metals","scene":"wave","xEn":"Frequency","xAr":"التردد","xu":"Hz","set":[256,320,384,448,512,576,640],"yEn":"Wavelength","yAr":"الطول الموجي","yu":"m","model":"inv","a":343,"formula":"λ = v/f","lawEn":"At fixed sound speed wavelength is reciprocal in frequency; slope is v.","lawAr":"عند ثبات سرعة الصوت الطول الموجي مقلوب التردد، والميل v.","extEn":"Sound speed v","extAr":"سرعة الصوت v"},{"u":6,"l":0,"tAr":"التيار والمقاومة وقانون أوم","tEn":"Current, resistance and Ohm's law","scene":"circuit","xEn":"Voltage","xAr":"الجهد","xu":"V","set":[1,2,3,4,5,6,7],"yEn":"Current","yAr":"التيار","yu":"A","model":"lin","a":0.045,"formula":"I = V/R","lawEn":"Ohmic current is proportional to voltage; slope is conductance.","lawAr":"التيار الأومي يتناسب مع الجهد، والميل الموصلية.","extEn":"Conductance 1/R","extAr":"الموصلية 1/R"},{"u":6,"l":1,"tAr":"التوالي والتوازي وقانونا كيرشوف","tEn":"Series, parallel and Kirchhoff's laws","scene":"circuit","xEn":"Supply voltage","xAr":"جهد المصدر","xu":"V","set":[3,6,9,12,15,18,21],"yEn":"Main current","yAr":"التيار الرئيسي","yu":"A","model":"lin","a":0.08,"formula":"I = V/Req","lawEn":"A fixed network draws current proportional to supply voltage.","lawAr":"الشبكة الثابتة تسحب تيارًا يتناسب مع جهد المصدر.","extEn":"1/Req","extAr":"1/Req"},{"u":6,"l":2,"tAr":"المجال المغناطيسي حول سلك وملف","tEn":"Magnetic field around wire and coil","scene":"circuit","xEn":"Coil current","xAr":"تيار الملف","xu":"A","set":[0.2,0.4,0.6,0.8,1.0,1.2,1.4],"yEn":"Magnetic field","yAr":"المجال المغناطيسي","yu":"mT","model":"lin","a":1.6,"formula":"B = kI","lawEn":"Field of a coil is proportional to its current at fixed geometry.","lawAr":"مجال الملف يتناسب مع تياره عند ثبات الهندسة.","extEn":"Coil constant k","extAr":"ثابت الملف k"},{"u":6,"l":3,"tAr":"الحث الكهرومغناطيسي وقانون فاراداي","tEn":"Electromagnetic induction and Faraday's law","scene":"circuit","xEn":"Flux change rate","xAr":"معدل تغير الفيض","xu":"mWb/s","set":[1,2,3,4,5,6,7],"yEn":"Induced EMF","yAr":"القوة الدافعة المستحثة","yu":"V","model":"lin","a":0.12,"formula":"ε = N dΦ/dt","lawEn":"Induced EMF is proportional to flux change rate; slope counts turns.","lawAr":"القوة المستحثة تتناسب مع معدل تغير الفيض، والميل يعد اللفات.","extEn":"Turns factor N","extAr":"عامل اللفات N"},{"u":7,"l":0,"tAr":"التداخل والحيود","tEn":"Interference and diffraction","scene":"optics","xEn":"Slit separation","xAr":"بعد الشقين","xu":"mm","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Fringe spacing","yAr":"تباعد الهدب","yu":"mm","model":"inv","a":0.55,"formula":"Δy = λL/d","lawEn":"Fringe spacing is reciprocal in slit separation.","lawAr":"تباعد الهدب مقلوب بعد الشقين.","extEn":"λL","extAr":"λL"},{"u":7,"l":1,"tAr":"التأثير الكهروضوئي والفوتون","tEn":"Photoelectric effect and the photon","scene":"modern","xEn":"Frequency","xAr":"التردد","xu":"10¹⁴ Hz","set":[5,6,7,8,9,10,11],"yEn":"Stopping potential","yAr":"جهد الإيقاف","yu":"V","model":"lin","a":0.41,"formula":"eV0 = hf − φ","lawEn":"Stopping potential rises linearly with frequency; slope is h/e.","lawAr":"جهد الإيقاف يرتفع خطيًا مع التردد، والميل h/e.","extEn":"h/e","extAr":"h/e"},{"u":7,"l":2,"tAr":"نموذج بور والأطياف الخطية","tEn":"Bohr model and line spectra","scene":"modern","xEn":"Upper level term 1/n²","xAr":"حد المستوى العلوي 1/n²","xu":"1/n²","set":[0.0156,0.0204,0.0278,0.04,0.0625,0.111,0.25],"yEn":"Photon energy","yAr":"طاقة الفوتون","yu":"eV","model":"lin","a":-13.6,"formula":"E = R(1 − 1/n²)","lawEn":"A photon emitted down to n=1 carries R(1−1/n²); plotting E against 1/n² gives slope −R and intercept R.","lawAr":"الفوتون المنبعث إلى n=1 يحمل R(1−1/n²)، ورسم E ضد 1/n² يعطي ميلًا −R وتقاطعًا R.","extEn":"Slope = -R (Rydberg energy)","extAr":"الميل = -R (طاقة ريدبرغ)","fix":1,"dec":3,"noise":0.0001},{"u":7,"l":3,"tAr":"تجربة رذرفورد ونواة الذرة","tEn":"Rutherford scattering and the nucleus","scene":"modern","xEn":"sin(θ/2)","xAr":"جيب نصف الزاوية","xu":"","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Count rate","yAr":"معدل العد","yu":"counts/min","model":"inv4","a":0.8,"formula":"N ∝ 1/sin⁴(θ/2)","lawEn":"Rutherford scattering falls as the fourth power of sin(θ/2).","lawAr":"تشتت رذرفورد يسقط بالقوة الرابعة لجيب نصف الزاوية.","extEn":"Scattering constant","extAr":"ثابت التشتت"},{"u":8,"l":0,"tAr":"ضغط السائل والعمق ومبدأ باسكال","tEn":"Fluid pressure, depth and Pascal's principle","scene":"mech","xEn":"Depth","xAr":"العمق","xu":"m","set":[0.2,0.4,0.6,0.8,1.0,1.2,1.4],"yEn":"Gauge pressure","yAr":"الضغط القياسي","yu":"kPa","model":"lin","a":9.8,"formula":"P = ρgh","lawEn":"Fluid pressure grows linearly with depth; the slope is ρg.","lawAr":"ضغط السائل يزيد خطيًا مع العمق، والميل هو ρg.","extEn":"ρg","extAr":"ρg"},{"u":8,"l":1,"tAr":"الاستمرارية ومعادلة برنولي","tEn":"Continuity and Bernoulli's equation","scene":"mech","xEn":"Flow speed","xAr":"سرعة الجريان","xu":"m/s","set":[0.5,1,1.5,2,2.5,3,3.5],"yEn":"Venturi pressure drop","yAr":"فرق الضغط في الفنتوري","yu":"kPa","model":"sq","a":0.5,"formula":"ΔP = ½ρv²","lawEn":"Where speed rises pressure falls; the pressure drop grows with speed squared.","lawAr":"حيث تزيد السرعة ينقص الضغط، وفرق الضغط يتناسب مع مربع السرعة.","extEn":"½ρ","extAr":"½ρ"},{"u":8,"l":2,"tAr":"الحرارة والسعة الحرارية والمسعر","tEn":"Heat, specific heat and calorimetry","scene":"thermo","xEn":"Temperature rise","xAr":"ارتفاع درجة الحرارة","xu":"°C","set":[5,10,15,20,25,30,35],"yEn":"Heat absorbed","yAr":"الحرارة الممتصة","yu":"kJ","model":"lin","a":2.1,"formula":"Q = mcΔT","lawEn":"Heat needed is proportional to temperature rise; the slope is mc.","lawAr":"الحرارة اللازمة تتناسب مع ارتفاع الحرارة، والميل هو mc.","extEn":"mc","extAr":"mc"},{"u":8,"l":3,"tAr":"الغاز المثالي والقانون الأول والمحركات","tEn":"Ideal gas, first law and heat engines","scene":"thermo","xEn":"Absolute temperature","xAr":"درجة الحرارة المطلقة","xu":"K","set":[250,275,300,325,350,375,400],"yEn":"Gas pressure","yAr":"ضغط الغاز","yu":"kPa","model":"lin","a":0.332,"formula":"P = (nR/V)T","lawEn":"At fixed volume ideal-gas pressure is proportional to absolute temperature.","lawAr":"عند حجم ثابت يتناسب ضغط الغاز المثالي مع حرارته المطلقة.","extEn":"nR/V","extAr":"nR/V","dec":2,"noise":0.00015},{"u":9,"l":0,"tAr":"دوائر التيار المتردد والرنين","tEn":"AC circuits and resonance","scene":"circuit","xEn":"Frequency","xAr":"التردد","xu":"Hz","set":[200,300,400,500,600,700,800],"yEn":"Inductive reactance","yAr":"المفاعلة الحثية","yu":"Ω","model":"lin","a":0.063,"formula":"XL = 2πfL","lawEn":"Inductive reactance grows linearly with frequency; the slope is 2πL.","lawAr":"المفاعلة الحثية تزيد خطيًا مع التردد، والميل هو 2πL.","extEn":"2πL","extAr":"2πL"},{"u":9,"l":1,"tAr":"الموجات الكهرومغناطيسية وسرعة الضوء","tEn":"Electromagnetic waves and the speed of light","scene":"wave","xEn":"Frequency","xAr":"التردد","xu":"MHz","set":[50,75,100,125,150,175,200],"yEn":"Wavelength","yAr":"الطول الموجي","yu":"m","model":"inv","a":300,"formula":"λ = c/f","lawEn":"Wavelength is inversely proportional to frequency; their product is the speed of light.","lawAr":"الطول الموجي يتناسب عكسيًا مع التردد، وحاصل ضربهما هو سرعة الضوء.","extEn":"c","extAr":"c"},{"u":9,"l":2,"tAr":"النسبية الخاصة وتمدد الزمن والميونات","tEn":"Special relativity, time dilation and muons","scene":"modern","xEn":"Time","xAr":"الزمن","xu":"µs","set":[0.5,1,1.5,2,2.5,3,3.5],"yEn":"Mean surviving muons","yAr":"متوسط عدد الميونات الباقية","yu":"count","model":"expdecay","a":1000,"formula":"N = N₀e^(−t/τ)","lawEn":"Muons decay exponentially, yet their reaching the ground proves their time is dilated near light speed.","lawAr":"الميونات تتحلل أسيًا، لكن وصولها إلى الأرض يثبت تمدد زمنها بسرعتها القريبة من الضوء.","extEn":"N₀","extAr":"N₀"},{"u":9,"l":3,"tAr":"الاضمحلال النووي ونصف العمر","tEn":"Nuclear decay and half-life","scene":"modern","xEn":"Time","xAr":"الزمن","xu":"day","set":[0.5,1,1.5,2,2.5,3,3.5],"yEn":"Activity","yAr":"النشاط الإشعاعي","yu":"Bq","model":"expdecay","a":800,"formula":"A = A₀e^(−λt)","lawEn":"Any isotope's activity falls exponentially; half-life is constant, unchanged by heat or pressure.","lawAr":"نشاط أي نظير يتناقص أسيًا، ونصف العمر ثابت لا تغيّره حرارة ولا ضغط.","extEn":"A₀","extAr":"A₀"},{"u":10,"l":0,"tAr":"العالم الحر: منضدة ميكانيكا مفتوحة","tEn":"Free world: open mechanics bench","scene":"mech","xEn":"Drive force","xAr":"قوة الدفع","xu":"N","set":[1,2,3,4,5,6,7],"yEn":"Acceleration","yAr":"العجلة","yu":"m/s²","model":"lin","a":0.42,"formula":"a = F/m","lawEn":"Newton second law on your own build: acceleration against drive force gives the total moving mass from the inverse slope.","lawAr":"قانون نيوتن الثاني على بنائك انت: العجلة ضد قوة الدفع تعطي الكتلة المتحركة الكلية من مقلوب الميل.","extEn":"1/m","extAr":"1/m"}],"scr-hecht":[{"u":0,"l":0,"tAr":"قانونا الانعكاس والانكسار وقانون سنيل","tEn":"Reflection, refraction and Snell's law","scene":"optics","xEn":"sin(incidence)","xAr":"جيب زاوية السقوط","xu":"","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"sin(refraction)","yAr":"جيب زاوية الانكسار","yu":"","model":"lin","a":0.667,"formula":"sinθr = (n1/n2) sinθi","lawEn":"Snell law: sin(refraction) is proportional to sin(incidence); the slope is n1/n2.","lawAr":"قانون سنل: جيب زاوية الانكسار يتناسب مع جيب زاوية السقوط، والميل هو n1/n2.","extEn":"Slope n1/n2","extAr":"الميل n1/n2"},{"u":0,"l":1,"tAr":"الزاوية الحرجة والانعكاس الكلي الداخلي","tEn":"Critical angle and total internal reflection","scene":"optics","xEn":"Refractive index","xAr":"معامل الانكسار","xu":"","set":[1.3,1.4,1.5,1.6,1.7,1.8,1.9],"yEn":"sin(critical angle)","yAr":"جيب الزاوية الحرجة","yu":"","model":"inv","a":1.1,"formula":"sinθc = n2/n1","lawEn":"At the critical angle the refracted ray grazes the boundary and sinθc = n2/n1.","lawAr":"عند الزاوية الحرجة يرعى الشعاع المنكسر سطح الفصل، وجيبها يساوي n2/n1.","extEn":"Surrounding index n2","extAr":"معامل الوسط المحيط n2"},{"u":0,"l":2,"tAr":"المنشور والانحراف الأصغر والتشتت","tEn":"Prism, minimum deviation and dispersion","scene":"optics","xEn":"Wavelength","xAr":"الطول الموجي","xu":"nm","set":[400,450,500,550,600,650,700],"yEn":"Deviation","yAr":"الانحراف","yu":"°","model":"inv2","a":480000,"formula":"δ(λ) = δ∞ + B′/λ²","lawEn":"Cauchy dispersion: minimum deviation grows at shorter wavelengths and is linear against reciprocal wavelength squared.","lawAr":"تشتت كوشي: الانحراف الأصغر يزيد عند الأطوال الموجية الأقصر، ويستقيم ضد مقلوب مربع الطول الموجي.","extEn":"Dispersion coefficient B′","extAr":"معامل التشتت B′","b":35,"dec":2},{"u":0,"l":3,"tAr":"الألياف الضوئية والفتحة العددية","tEn":"Optical fibres and numerical aperture","scene":"optics","xEn":"Screen distance","xAr":"بعد الشاشة","xu":"cm","set":[2,4,6,8,10,12,14],"yEn":"Spot radius","yAr":"نصف قطر البقعة","yu":"cm","model":"lin","a":0.22,"formula":"r = L tanθmax , NA = sinθmax","lawEn":"The fibre output cone widens linearly with screen distance; its slope gives the largest exit angle and hence numerical aperture.","lawAr":"مخروط خروج الليف يتسع خطيًا مع بعد الشاشة، وميله يعطي أكبر زاوية خروج ومنها الفتحة العددية.","extEn":"tan(maximum exit angle)","extAr":"ظل زاوية الخروج القصوى"},{"u":1,"l":0,"tAr":"معادلة العدسة الرقيقة والتكبير","tEn":"Thin-lens equation and magnification","scene":"optics","xEn":"Object distance","xAr":"بعد الجسم","xu":"cm","set":[15,20,25,30,40,50,60],"yEn":"Reciprocal image distance 1/di","yAr":"مقلوب بعد الصورة 1/di","yu":"1/cm","model":"inv","a":-1,"formula":"1/di = 1/f − 1/do","lawEn":"Reciprocal image distance against reciprocal object distance is a line of slope minus one whose intercept is reciprocal focal length.","lawAr":"رسم مقلوب بعد الصورة ضد مقلوب بعد الجسم مستقيم ميله سالب واحد ومقطعه مقلوب البعد البؤري.","extEn":"Slope −1 check","extAr":"الميل −1 للتحقق","b":0.1,"vb":1},{"u":1,"l":1,"tAr":"رسم الأشعة الثلاثة الرئيسية","tEn":"The three principal rays","scene":"optics","xEn":"Object height","xAr":"ارتفاع الجسم","xu":"cm","set":[1,2,3,4,5,6,7],"yEn":"Image height","yAr":"ارتفاع الصورة","yu":"cm","model":"lin","a":0.6,"formula":"m = hi/ho = −di/do","lawEn":"At fixed object and image distances, image-height magnitude is proportional to object height; signed magnification is negative for an inverted image.","lawAr":"عند ثبات بعدي الجسم والصورة يتناسب مقدار ارتفاع الصورة مع ارتفاع الجسم، والإشارة السالبة للتكبير تعني صورة مقلوبة.","extEn":"Magnification magnitude |m|","extAr":"مقدار التكبير |m|"},{"u":1,"l":2,"tAr":"العدسات المركبة والتلاصق","tEn":"Compound and contact lenses","scene":"optics","xEn":"Second lens power","xAr":"قدرة العدسة الثانية","xu":"D","set":[-2,-1,0,1,2,3,4],"yEn":"Combined power","yAr":"القدرة المركبة","yu":"D","model":"lin","a":1,"formula":"P = P1+P2","lawEn":"Contact lens powers add algebraically.","lawAr":"قدرات العدسات المتلاصقة تجمع جبريًا.","extEn":"Slope 1 check","extAr":"الميل 1 للتحقق","b":5,"vb":1},{"u":1,"l":3,"tAr":"العيوب البصرية: الزيغ الكروي واللوني","tEn":"Aberrations: spherical and chromatic","scene":"optics","xEn":"Aperture diameter","xAr":"قطر الفتحة","xu":"mm","set":[5,10,15,20,25,30,35],"yEn":"Blur diameter","yAr":"قطر التمويه","yu":"mm","model":"cube","a":2e-05,"formula":"blur ∝ aperture³","lawEn":"At the paraxial focus, spherical-aberration blur grows about as aperture diameter cubed, while chromatic aberration separates colour foci.","lawAr":"عند مستوى البؤرة المحورية ينمو تمويه الزيغ الكروي تقريبًا مع مكعب قطر الفتحة، بينما الزيغ اللوني يفصل بؤر الألوان.","extEn":"Spherical-aberration coefficient","extAr":"معامل الزيغ الكروي"},{"u":2,"l":0,"tAr":"التماسك وفرق المسار وفرق الطور","tEn":"Coherence, path and phase difference","scene":"optics","xEn":"Path difference","xAr":"فرق المسار","xu":"λ","set":[0,0.25,0.5,0.75,1,1.25,1.5],"yEn":"Intensity","yAr":"الشدة","yu":"a.u.","model":"cos2pi","a":1,"formula":"I = I0 cos²(πΔ/λ)","lawEn":"Intensity oscillates with path difference in wavelengths.","lawAr":"الشدة تتذبذب مع فرق المسار بالأطوال الموجية.","extEn":"Peak intensity I0","extAr":"الشدة القصوى I0"},{"u":2,"l":1,"tAr":"الأغشية الرقيقة وألوان التداخل","tEn":"Thin films and interference colours","scene":"optics","xEn":"Bright-fringe order m","xAr":"رتبة الهدبة المضيئة m","xu":"","set":[1,2,3,4,5,6,7],"yEn":"Film thickness","yAr":"سماكة الغشاء","yu":"nm","model":"lin","a":199.3,"formula":"2nt = mλ  (λ = 550 nm)","lawEn":"At fixed wavelength, successive bright-fringe thicknesses step by λ/(2n).","lawAr":"عند طول موجي ثابت، سماكات الهدب المضيئة المتتالية تتدرج بخطوات ثابتة مقدارها λ/(2n).","extEn":"λ/(2n)","extAr":"λ/(2n)"},{"u":2,"l":2,"tAr":"مقياس تداخل ميكلسون وعدّ الهدب","tEn":"Michelson interferometer and fringe counting","scene":"optics","xEn":"Mirror displacement","xAr":"إزاحة المرآة","xu":"µm","set":[2,4,6,8,10,12,14],"yEn":"Fringes counted","yAr":"الهدب المعدودة","yu":"","model":"lin","a":3.16,"formula":"N = 2d/λ","lawEn":"Each fringe is half a wavelength of mirror travel.","lawAr":"كل هدبة نصف طول موجي من حركة المرآة.","extEn":"2/λ","extAr":"2/λ"},{"u":2,"l":3,"tAr":"حلقات نيوتن وفابري-بيرو","tEn":"Newton's rings and Fabry-Perot","scene":"optics","xEn":"Ring order","xAr":"رتبة الحلقة","xu":"","set":[1,2,3,4,5,6,7],"yEn":"Ring radius squared","yAr":"مربع نصف قطر الحلقة","yu":"mm²","model":"lin","a":1.8,"formula":"rm² = mλR","lawEn":"Newton ring radius squared grows linearly with order.","lawAr":"مربع نصف قطر حلقة نيوتن ينمو خطيًا مع الرتبة.","extEn":"λR","extAr":"λR"},{"u":3,"l":0,"tAr":"حيود الشق المفرد والحد الأدنى الأول","tEn":"Single-slit diffraction and first minimum","scene":"optics","xEn":"Slit width","xAr":"عرض الشق","xu":"mm","set":[0.05,0.1,0.15,0.2,0.25,0.3,0.35],"yEn":"Central maximum width","yAr":"عرض القمة المركزية","yu":"mm","model":"inv","a":0.11,"formula":"Δy = 2λL/a","lawEn":"Central-maximum width is inverse in slit width at fixed screen distance 10.0 cm.","lawAr":"عرض القمة المركزية يتناسب عكسيًا مع عرض الشق عند بعد شاشة ثابت 10.0 cm.","extEn":"2λL","extAr":"2λL"},{"u":3,"l":1,"tAr":"الشق المزدوج: هدب يونج","tEn":"Double slit: Young's fringes","scene":"optics","xEn":"Slit separation","xAr":"بعد الشقين","xu":"mm","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Fringe spacing","yAr":"تباعد الهدب","yu":"mm","model":"inv","a":0.55,"formula":"Δy = λL/d","lawEn":"Young fringe spacing is inverse in slit separation at fixed screen distance 1.00 m.","lawAr":"تباعد هدب يونج يتناسب عكسيًا مع بعد الشقين عند بعد شاشة ثابت 1.00 m.","extEn":"λL","extAr":"λL"},{"u":3,"l":2,"tAr":"محزوز الحيود وقدرة التحليل","tEn":"Diffraction grating and resolving power","scene":"optics","xEn":"Order m","xAr":"الرتبة m","xu":"","set":[1,2,3,4,5,6,7],"yEn":"sin(diffraction angle)","yAr":"جيب زاوية الحيود","yu":"","model":"lin","a":0.11,"formula":"d sinθ = mλ","lawEn":"Grating orders step equally in sin(diffraction angle); resolving power is R = mN.","lawAr":"رتب المحزوز تتدرج بالتساوي في جيب زاوية الحيود، وقدرة التحليل R = mN.","extEn":"λ/d","extAr":"λ/d"},{"u":3,"l":3,"tAr":"حيود الفتحة الدائرية ونمط آيري","tEn":"Circular aperture and the Airy pattern","scene":"optics","xEn":"Aperture diameter","xAr":"قطر الفتحة","xu":"mm","set":[1,2,3,4,5,6,7],"yEn":"Airy disk radius","yAr":"نصف قطر قرص آيري","yu":"µm","model":"inv","a":18,"formula":"r = 1.22λf/D","lawEn":"Airy-disk radius is inverse in aperture diameter at fixed focal length 25 mm.","lawAr":"نصف قطر قرص آيري يتناسب عكسيًا مع قطر الفتحة عند بعد بؤري ثابت 25 mm.","extEn":"1.22λf","extAr":"1.22λf"},{"u":4,"l":0,"tAr":"الاستقطاب الخطي وقانون مالوس","tEn":"Linear polarization and Malus's law","scene":"optics","xEn":"Analyzer angle","xAr":"زاوية المحلل","xu":"°","set":[0,15,30,45,60,75,90],"yEn":"Transmitted intensity","yAr":"الشدة النافذة","yu":"mW","model":"cos2","a":2.4,"formula":"I = I0 cos²θ + Ileak","lawEn":"Malus law: transmitted power follows cos squared, plus a small polarizer leakage floor.","lawAr":"قانون مالوس: القدرة النافذة تتبع مربع جيب التمام، مع قاع تسرب صغير من المستقطب.","extEn":"I0 (mW)","extAr":"I0 (mW)","b":0.02,"dec":3},{"u":4,"l":1,"tAr":"زاوية بروستر والانعكاس المستقطب","tEn":"Brewster's angle and polarized reflection","scene":"optics","xEn":"Incident-medium index n1","xAr":"معامل وسط السقوط n1","xu":"","set":[1,1.05,1.1,1.15,1.2,1.25,1.3],"yEn":"tan(Brewster angle)","yAr":"ظل زاوية بروستر","yu":"","model":"inv","a":1.5,"formula":"tanθB = n2/n1","lawEn":"tan(Brewster angle) equals glass index over incident-medium index; reflected and refracted rays are then perpendicular.","lawAr":"ظل زاوية بروستر يساوي نسبة معامل الزجاج إلى معامل وسط السقوط، وعندها يتعامد المنعكس والمنكسر.","extEn":"Glass index n2","extAr":"معامل انكسار الزجاج n2"},{"u":4,"l":2,"tAr":"الانكسار المزدوج والصفائح الموجية","tEn":"Birefringence and wave plates","scene":"optics","xEn":"Plate thickness","xAr":"سماكة الصفيحة","xu":"µm","set":[10,20,30,40,50,60,70],"yEn":"Retardance","yAr":"التأخير","yu":"λ","model":"lin","a":0.018,"formula":"Γ = Δn·t/λ","lawEn":"Wave-plate retardance is proportional to thickness at 550 nm; its slope is Δn/λ.","lawAr":"تأخير الصفيحة الموجية يتناسب مع سماكتها عند 550 nm، وميله Δn/λ.","extEn":"Δn/λ","extAr":"Δn/λ"},{"u":4,"l":3,"tAr":"النشاط الضوئي والبولاريمتر","tEn":"Optical activity and the polarimeter","scene":"optics","xEn":"Solution length","xAr":"طول المحلول","xu":"cm","set":[2,4,6,8,10,12,14],"yEn":"Rotation angle","yAr":"زاوية الدوران","yu":"°","model":"lin","a":1.9,"formula":"α = [α]lc","lawEn":"Rotation angle is proportional to solution length at fixed concentration 0.300 g/mL.","lawAr":"زاوية الدوران تتناسب مع طول المحلول عند تركيز ثابت 0.300 g/mL.","extEn":"[α]c","extAr":"[α]c"},{"u":5,"l":0,"tAr":"الانبعاث المحفز وخصائص الليزر","tEn":"Stimulated emission and laser properties","scene":"optics","xEn":"Pump power","xAr":"قدرة الضخ","xu":"mW","set":[10,20,30,40,50,60,70],"yEn":"Laser output","yAr":"خرج الليزر","yu":"mW","model":"lin","a":0.35,"formula":"Pout = η(Ppump−Pth)","lawEn":"Above threshold laser output grows linearly with pump.","lawAr":"فوق العتبة ينمو خرج الليزر خطيًا مع الضخ.","extEn":"Slope efficiency η","extAr":"كفاءة الميل η","b":-3},{"u":5,"l":1,"tAr":"طول التماسك وزمنه","tEn":"Coherence length and time","scene":"optics","xEn":"Path difference","xAr":"فرق المسار","xu":"cm","set":[0,1,2,3,4,5,6],"yEn":"Fringe visibility","yAr":"وضوح الهدب","yu":"","model":"lin","a":-0.455,"formula":"ln V = ln V0 − Δ/Lc","lawEn":"Fringe visibility decays exponentially with path difference; log visibility is linear with slope minus reciprocal coherence length.","lawAr":"وضوح الهدب يسقط أسيًا مع فرق المسار، ورسم لوغاريتم الوضوح مستقيم ميله سالب مقلوب طول التماسك.","extEn":"ln V slope","extAr":"ميل ln V","b":-0.083,"yTransform":"ln"},{"u":5,"l":2,"tAr":"المطياف ومعايرته بخطوط معروفة","tEn":"Spectrometer calibration with known lines","scene":"optics","xEn":"Known wavelength","xAr":"الطول الموجي المعلوم","xu":"nm","set":[404,435,491,546,577,623,656],"yEn":"Spectrometer angle","yAr":"زاوية المطياف","yu":"°","model":"lin","a":0.045,"formula":"θ = aλ + b","lawEn":"Calibration angle is locally linear in wavelength.","lawAr":"زاوية المعايرة خطية محليًا مع الطول الموجي.","extEn":"Dispersion a","extAr":"التشتت a","b":-4},{"u":5,"l":3,"tAr":"تعريف مصباح مجهول من طيفه","tEn":"Identifying an unknown lamp from its spectrum","scene":"optics","xEn":"Telescope angle","xAr":"زاوية التلسكوب","xu":"°","set":[14,16,18,20,22,24,26],"yEn":"Calibrated wavelength","yAr":"الطول الموجي المعاير","yu":"nm","model":"lin","a":22.222,"formula":"λ = (θ − b)/a","lawEn":"Spectrometer calibration converts telescope angle to wavelength; matching the line pattern to references identifies the unknown lamp.","lawAr":"معايرة المطياف تحول زاوية التلسكوب إلى طول موجي، ومطابقة نمط الخطوط مع المرجع تعرّف المصباح المجهول.","extEn":"Inverse dispersion","extAr":"مقلوب التشتت","b":88.889},{"u":6,"l":0,"tAr":"الموجة الكهرومغناطيسية ومتجه بوينتنج","tEn":"Electromagnetic wave and the Poynting vector","scene":"optics","xEn":"Electric field amplitude","xAr":"سعة المجال الكهربي","xu":"V/m","set":[10,20,30,40,50,60,70],"yEn":"Irradiance","yAr":"شدة الإشعاع","yu":"W/m²","model":"sq","a":0.00133,"formula":"I = ½ε₀cE₀²","lawEn":"Wave irradiance is proportional to the square of its electric field amplitude.","lawAr":"شدة الموجة تتناسب مع مربع سعة مجالها الكهربي.","extEn":"½ε₀c","extAr":"½ε₀c"},{"u":6,"l":1,"tAr":"ضغط الإشعاع وزخم الفوتون","tEn":"Radiation pressure and photon momentum","scene":"optics","xEn":"Irradiance","xAr":"شدة الإشعاع","xu":"W/m²","set":[100,200,300,400,500,600,700],"yEn":"Radiation pressure","yAr":"ضغط الإشعاع","yu":"µPa","model":"lin","a":0.00333,"formula":"P = I/c","lawEn":"Light pushes what it strikes; its pressure equals irradiance over light speed.","lawAr":"الضوء يدفع ما يسقط عليه، وضغطه يساوي شدته مقسومة على سرعة الضوء.","extEn":"1/c","extAr":"1/c"},{"u":6,"l":2,"tAr":"الفوتونات والتدفق الفوتوني","tEn":"Photons and photon flux","scene":"optics","xEn":"Beam power","xAr":"قدرة الشعاع","xu":"mW","set":[1,2,3,4,5,6,7],"yEn":"Photon rate","yAr":"معدل الفوتونات","yu":"×10¹⁵/s","model":"lin","a":2.77,"formula":"Ṅ = Pλ/(hc)","lawEn":"At fixed wavelength the photons per second are proportional to beam power.","lawAr":"عند طول موجي ثابت يتناسب عدد الفوتونات في الثانية مع قدرة الشعاع.","extEn":"λ/(hc)","extAr":"λ/(hc)"},{"u":6,"l":3,"tAr":"قانون بير-لامبرت والامتصاص","tEn":"Beer-Lambert law and absorption","scene":"optics","xEn":"Absorber thickness","xAr":"سمك الوسط الماص","xu":"mm","set":[1,2,3,4,5,6,7],"yEn":"Transmittance","yAr":"النفاذية","yu":"%","model":"lin","a":-0.455,"formula":"ln T = ln T₀ − αt","lawEn":"Transmittance falls exponentially with thickness; its logarithm is a straight line of slope −α.","lawAr":"النفاذية تسقط أسيًا مع السمك، ولوغاريتمها خط مستقيم ميله −α.","extEn":"−α","extAr":"−α","b":4.605,"yTransform":"ln"},{"u":7,"l":0,"tAr":"الترشيح المكاني وبصريات فورييه","tEn":"Spatial filtering and Fourier optics","scene":"optics","xEn":"Filter aperture diameter","xAr":"قطر فتحة الترشيح","xu":"mm","set":[1,2,3,4,5,6,7],"yEn":"Spatial cutoff frequency","yAr":"تردد القطع المكاني","yu":"cycles/mm","model":"lin","a":2.5,"formula":"fc ∝ D/(λf)","lawEn":"A larger aperture in the Fourier plane passes higher spatial frequencies and finer detail.","lawAr":"فتحة أكبر في مستوى فورييه تمرّر ترددات مكانية أعلى وتفاصيل أدق.","extEn":"1/(λf) scale","extAr":"1/(λf) scale"},{"u":7,"l":1,"tAr":"الهولوغرام وشبكة التداخل","tEn":"Hologram and interference grating","scene":"optics","xEn":"Sine of half beam angle","xAr":"جيب نصف زاوية الشعاعين","xu":"","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Fringe spatial frequency","yAr":"التردد المكاني للهدب","yu":"lines/mm","model":"lin","a":3165,"formula":"ν = 2sin(θ/2)/λ","lawEn":"Two-beam interference fringes form a sinusoidal grating whose frequency grows with crossing angle.","lawAr":"هدب تداخل شعاعين شبكة جيبية ترددها يزيد مع زاوية تقاطعهما.","extEn":"2/λ","extAr":"2/λ"},{"u":7,"l":2,"tAr":"البصريات اللاخطية وتوليد التوافقية الثانية","tEn":"Nonlinear optics and second-harmonic generation","scene":"optics","xEn":"Fundamental power","xAr":"قدرة الموجة الأساسية","xu":"mW","set":[10,20,30,40,50,60,70],"yEn":"Second-harmonic power","yAr":"قدرة التوافقية الثانية","yu":"µW","model":"sq","a":0.02,"formula":"P₂ω ∝ Pω²","lawEn":"Second-harmonic power is proportional to the square of fundamental power.","lawAr":"قدرة التوافقية الثانية تتناسب مع مربع قدرة الموجة الأساسية.","extEn":"conversion coeff.","extAr":"conversion coeff."},{"u":7,"l":3,"tAr":"التماسك المكاني وحجم المصدر","tEn":"Spatial coherence and source size","scene":"optics","xEn":"Source width","xAr":"عرض المصدر","xu":"mm","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Coherence width","yAr":"عرض التماسك","yu":"mm","model":"inv","a":0.11,"formula":"wc = λL/s","lawEn":"The wider the source, the narrower the spatial coherence width at the screen.","lawAr":"كلما اتسع المصدر ضاق عرض التماسك المكاني عند الشاشة.","extEn":"λL","extAr":"λL"},{"u":9,"l":0,"tAr":"العالم الحر: منضدة بصريات مفتوحة","tEn":"Free world: open optics bench","scene":"optics","xEn":"Wavelength","xAr":"الطول الموجي","xu":"nm","set":[400,450,500,550,600,650,700],"yEn":"sin(first-order angle)","yAr":"جيب زاوية الرتبة الأولى","yu":"","model":"lin","a":0.000833333,"formula":"d sinθ = λ  (first order)","lawAr":"على المنضدة المفتوحة تجمع عناصر البصريات بنفسك، والقياس الأخير يربط جيب زاوية الرتبة الأولى بالطول الموجي لاستخراج ثابت المحزوز.","lawEn":"On the open bench you combine the optics elements yourself; the final measurement links sin(first-order angle) to wavelength to extract grating spacing.","extAr":"1/d","extEn":"1/d"}],"scr-cengel":[{"u":0,"l":0,"tAr":"النظام المغلق والمفتوح والحجم الضابط","tEn":"Closed/open systems and control volume","scene":"thermo","xEn":"Mass in tank","xAr":"الكتلة في الخزان","xu":"kg","set":[1,2,3,4,5,6,7],"yEn":"Weight","yAr":"الوزن","yu":"N","model":"lin","a":9.81,"formula":"W = mg","lawEn":"Weight is proportional to mass; slope is g.","lawAr":"الوزن يتناسب مع الكتلة والميل g.","extEn":"g","extAr":"g"},{"u":0,"l":1,"tAr":"الضغط وقياسه","tEn":"Pressure and its measurement","scene":"thermo","xEn":"Depth","xAr":"العمق","xu":"m","set":[1,2,3,4,5,6,7],"yEn":"Gauge pressure","yAr":"الضغط القياسي","yu":"kPa","model":"lin","a":9.79,"formula":"P = ρgh","lawEn":"Hydrostatic pressure grows linearly with depth.","lawAr":"الضغط الهيدروستاتيكي ينمو خطيًا مع العمق.","extEn":"ρg","extAr":"ρg"},{"u":0,"l":2,"tAr":"الكثافة والحجم النوعي","tEn":"Density and specific volume","scene":"thermo","xEn":"Volume","xAr":"الحجم","xu":"L","set":[1,2,3,4,5,6,7],"yEn":"Mass of liquid","yAr":"كتلة السائل","yu":"kg","model":"lin","a":0.92,"formula":"m = ρV","lawEn":"Mass is density times volume.","lawAr":"الكتلة الكثافة في الحجم.","extEn":"Density ρ","extAr":"الكثافة ρ"},{"u":0,"l":3,"tAr":"قانون بويل وعلاقات الغاز المثالي","tEn":"Boyle's law and ideal-gas relations","scene":"thermo","xEn":"Volume","xAr":"الحجم","xu":"L","set":[1,1.5,2,2.5,3,3.5,4],"yEn":"Pressure","yAr":"الضغط","yu":"kPa","model":"inv","a":240,"formula":"PV = const","lawEn":"Isothermal ideal gas: pressure reciprocal in volume.","lawAr":"غاز مثالي متساوي الحرارة: الضغط مقلوب الحجم.","extEn":"nRT","extAr":"nRT"},{"u":1,"l":0,"tAr":"أشكال الطاقة والطاقة الداخلية","tEn":"Forms of energy and internal energy","scene":"thermo","xEn":"Temperature rise","xAr":"ارتفاع الحرارة","xu":"K","set":[5,10,15,20,25,30,35],"yEn":"Internal energy rise","yAr":"ارتفاع الطاقة الداخلية","yu":"kJ","model":"lin","a":0.72,"formula":"ΔU = mcΔT","lawEn":"Internal energy rise is proportional to temperature rise.","lawAr":"ارتفاع الطاقة الداخلية يتناسب مع ارتفاع الحرارة.","extEn":"mc","extAr":"mc"},{"u":1,"l":1,"tAr":"التوصيل وقانون فورييه","tEn":"Conduction and Fourier's law","scene":"thermo","xEn":"Temperature difference","xAr":"فرق الحرارة","xu":"K","set":[5,10,15,20,25,30,35],"yEn":"Heat rate","yAr":"معدل الحرارة","yu":"W","model":"lin","a":1.8,"formula":"Q̇ = kAΔT/L","lawEn":"Conduction rate is proportional to temperature difference.","lawAr":"معدل التوصيل يتناسب مع فرق الحرارة.","extEn":"kA/L","extAr":"kA/L"},{"u":1,"l":2,"tAr":"الحمل الحراري","tEn":"Convection","scene":"thermo","xEn":"Surface-air ΔT","xAr":"فرق حرارة السطح والهواء","xu":"K","set":[5,10,15,20,25,30,35],"yEn":"Convective heat rate","yAr":"معدل الحمل","yu":"W","model":"lin","a":2.6,"formula":"Q̇ = hAΔT","lawEn":"Convection rate is proportional to surface ΔT.","lawAr":"معدل الحمل يتناسب مع فرق حرارة السطح.","extEn":"hA","extAr":"hA"},{"u":1,"l":3,"tAr":"الإشعاع وقانون ستيفان-بولتزمان","tEn":"Radiation and Stefan-Boltzmann law","scene":"thermo","xEn":"Absolute temperature","xAr":"الحرارة المطلقة","xu":"K","set":[400,500,600,700,800,900,1000],"yEn":"Radiated power","yAr":"القدرة المشعة","yu":"W","model":"t4","a":2.1e-10,"formula":"P = εσAT⁴","lawEn":"Radiation grows with T to the fourth power.","lawAr":"الإشعاع ينمو مع القوة الرابعة للحرارة.","extEn":"εσA","extAr":"εσA"},{"u":2,"l":0,"tAr":"الشغل الحدي وشغل العمود","tEn":"Boundary and shaft work","scene":"thermo","xEn":"Volume change","xAr":"تغير الحجم","xu":"L","set":[0.5,1,1.5,2,2.5,3,3.5],"yEn":"Boundary work","yAr":"شغل الحد","yu":"kJ","model":"lin","a":0.12,"formula":"W = PΔV","lawEn":"At constant pressure boundary work is PΔV.","lawAr":"عند ضغط ثابت شغل الحد PΔV.","extEn":"Pressure P (kJ/L)","extAr":"الضغط P (kJ/L)"},{"u":2,"l":1,"tAr":"الحرارة النوعية والإنثالبي","tEn":"Specific heat and enthalpy","scene":"thermo","xEn":"Temperature rise","xAr":"ارتفاع الحرارة","xu":"K","set":[5,10,15,20,25,30,35],"yEn":"Enthalpy rise","yAr":"ارتفاع الإنثالبي","yu":"kJ","model":"lin","a":1.05,"formula":"ΔH = mcpΔT","lawEn":"Enthalpy rise is proportional to temperature rise.","lawAr":"ارتفاع الإنثالبي يتناسب مع ارتفاع الحرارة.","extEn":"mcp","extAr":"mcp"},{"u":2,"l":2,"tAr":"الحرارة الكامنة وتغير الطور","tEn":"Latent heat and phase change","scene":"thermo","xEn":"Mass melted","xAr":"الكتلة المنصهرة","xu":"kg","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Heat absorbed","yAr":"الحرارة الممتصة","yu":"kJ","model":"lin","a":334,"formula":"Q = mL","lawEn":"Melting heat is proportional to mass at fixed temperature.","lawAr":"حرارة الانصهار تتناسب مع الكتلة عند حرارة ثابتة.","extEn":"Latent heat L","extAr":"الحرارة الكامنة L"},{"u":2,"l":3,"tAr":"المكافئ الميكانيكي للحرارة وقانون جول","tEn":"Mechanical equivalent of heat and Joule's law","scene":"thermo","xEn":"Mechanical work in","xAr":"الشغل الميكانيكي الداخل","xu":"kJ","set":[1,2,3,4,5,6,7],"yEn":"Temperature rise","yAr":"ارتفاع الحرارة","yu":"K","model":"lin","a":0.24,"formula":"W = mcΔT","lawEn":"Joule paddle work becomes internal energy.","lawAr":"شغل مجداف جول يصبح طاقة داخلية.","extEn":"1/(mc)","extAr":"1/(mc)"},{"u":3,"l":0,"tAr":"العملية متساوية الحرارة","tEn":"Isothermal process","scene":"thermo","xEn":"Volume ratio ln","xAr":"لوغاريتم نسبة الحجم","xu":"","set":[0.2,0.4,0.6,0.8,1.0,1.2,1.4],"yEn":"Isothermal work","yAr":"الشغل متساوي الحرارة","yu":"kJ","model":"lin","a":2.5,"formula":"W = nRT ln(V2/V1)","lawEn":"Isothermal work is linear in ln volume ratio.","lawAr":"الشغل متساوي الحرارة خطي في لوغاريتم نسبة الحجم.","extEn":"nRT","extAr":"nRT"},{"u":3,"l":1,"tAr":"العملية الأديباتية وعلاقة PV^γ","tEn":"Adiabatic process and PV^γ","scene":"thermo","xEn":"Expansion ratio V2/V1","xAr":"نسبة التمدد V2/V1","xu":"","set":[1.2,1.4,1.6,1.8,2.0,2.2,2.4],"yEn":"Temperature ratio","yAr":"نسبة الحرارة","yu":"T2/T1","model":"pow04","a":1,"formula":"T2/T1=(V1/V2)^(γ−1)","lawEn":"In reversible adiabatic expansion temperature falls with expansion ratio to the power γ−1, because work comes from internal energy.","lawAr":"في التمدد الأديباتي العكسي تنخفض الحرارة مع نسبة التمدد وفق القوة γ−1، لأن الشغل يخرج من الطاقة الداخلية.","extEn":"Adiabatic factor","extAr":"عامل الأديباتي"},{"u":3,"l":2,"tAr":"مخطط الضغط-الحجم والشغل كمساحة","tEn":"P-V diagram and work as area","scene":"thermo","xEn":"Pressure","xAr":"الضغط","xu":"kPa","set":[100,150,200,250,300,350,400],"yEn":"Work per cycle area","yAr":"شغل الدورة","yu":"kJ","model":"lin","a":0.004,"formula":"W = ∮P dV","lawEn":"P-V loop area, hence work, scales with pressure level.","lawAr":"مساحة حلقة P-V والشغل يتدرجان مع مستوى الضغط.","extEn":"Volume span","extAr":"مدى الحجم"},{"u":3,"l":3,"tAr":"التمدد الحراري للمواد","tEn":"Thermal expansion of materials","scene":"thermo","xEn":"Temperature rise","xAr":"ارتفاع الحرارة","xu":"K","set":[10,20,30,40,50,60,70],"yEn":"Length increase","yAr":"زيادة الطول","yu":"mm","model":"lin","a":0.024,"formula":"ΔL = αLΔT","lawEn":"Thermal expansion is proportional to temperature rise.","lawAr":"التمدد الحراري يتناسب مع ارتفاع الحرارة.","extEn":"αL","extAr":"αL"},{"u":4,"l":0,"tAr":"الخزان الحراري والمحرك الحراري","tEn":"Thermal reservoir and heat engine","scene":"thermo","xEn":"Heat input","xAr":"الحرارة الداخلة","xu":"kJ","set":[10,20,30,40,50,60,70],"yEn":"Work output","yAr":"الشغل الخارج","yu":"kJ","model":"lin","a":0.34,"formula":"W = ηQin","lawEn":"Engine work is efficiency times heat input.","lawAr":"شغل المحرك الكفاءة في الحرارة الداخلة.","extEn":"Efficiency η","extAr":"الكفاءة η"},{"u":4,"l":1,"tAr":"دورة كارنو والكفاءة القصوى","tEn":"Carnot cycle and maximum efficiency","scene":"thermo","xEn":"Cold temperature","xAr":"حرارة البارد","xu":"K","set":[250,275,300,325,350,375,400],"yEn":"Carnot efficiency","yAr":"كفاءة كارنو","yu":"","model":"carnot600","a":1,"formula":"η = 1−Tc/Th","lawEn":"Carnot efficiency falls linearly as cold side warms.","lawAr":"كفاءة كارنو تسقط خطيًا مع دفء الجانب البارد.","extEn":"Carnot slope −1/Th","extAr":"ميل كارنو −1/Th"},{"u":4,"l":2,"tAr":"الإنتروبيا واتجاه العمليات","tEn":"Entropy and process direction","scene":"thermo","xEn":"Heat transferred","xAr":"الحرارة المنقولة","xu":"kJ","set":[1,2,3,4,5,6,7],"yEn":"Entropy change","yAr":"تغير الإنتروبيا","yu":"kJ/K","model":"lin","a":0.0033,"formula":"ΔS = Qrev/T","lawEn":"Reversible entropy change is heat over temperature.","lawAr":"تغير الإنتروبيا العكسي الحرارة على الحرارة.","extEn":"1/T","extAr":"1/T"},{"u":4,"l":3,"tAr":"دورات رانكين وأوتو وديزل","tEn":"Rankine, Otto and Diesel cycles","scene":"thermo","xEn":"Heat input","xAr":"الحرارة الداخلة","xu":"MW","set":[50,100,150,200,250,300,350],"yEn":"Net power","yAr":"القدرة الصافية","yu":"MW","model":"lin","a":0.38,"formula":"Ẇ = ηQ̇in","lawEn":"Cycle power scales with heat input at fixed efficiency.","lawAr":"قدرة الدورة تتدرج مع الحرارة الداخلة عند كفاءة ثابتة.","extEn":"Cycle efficiency","extAr":"كفاءة الدورة"},{"u":5,"l":0,"tAr":"دورة التبريد بضغط البخار","tEn":"Vapour-compression refrigeration cycle","scene":"thermo","xEn":"Work input","xAr":"الشغل الداخل","xu":"kW","set":[0.5,1,1.5,2,2.5,3,3.5],"yEn":"Cooling rate","yAr":"معدل التبريد","yu":"kW","model":"lin","a":2.8,"formula":"Q̇L = COP·Ẇ","lawEn":"Cooling rate is COP times work input.","lawAr":"معدل التبريد COP في الشغل الداخل.","extEn":"COP","extAr":"COP"},{"u":5,"l":1,"tAr":"معامل الأداء COP","tEn":"Coefficient of performance","scene":"thermo","xEn":"Cold temperature","xAr":"حرارة البارد","xu":"K","set":[240,250,260,270,280,285,290],"yEn":"Carnot COP","yAr":"COP كارنو","yu":"","model":"cop300","a":1,"formula":"COP = Tc/(Th−Tc)","lawEn":"With the hot side fixed at 300 K, refrigerator COP = Tc/(300−Tc) rises as the cold side approaches the hot side.","lawAr":"والجانب الساخن ثابت عند 300 K، فيرتفع COP = Tc/(300−Tc) كلما اقترب البارد من الساخن.","extEn":"Carnot COP relation factor","extAr":"عامل علاقة COP كارنو"},{"u":5,"l":2,"tAr":"المضخة الحرارية","tEn":"Heat pump","scene":"thermo","xEn":"Work input","xAr":"الشغل الداخل","xu":"kW","set":[0.5,1,1.5,2,2.5,3,3.5],"yEn":"Heat delivered","yAr":"الحرارة المسلمة","yu":"kW","model":"lin","a":3.6,"formula":"Q̇H = COPHP·Ẇ","lawEn":"Heat pump delivers COP times work.","lawAr":"المضخة الحرارية تسلم COP في الشغل.","extEn":"Heat-pump COP","extAr":"COP المضخة الحرارية"},{"u":5,"l":3,"tAr":"العزل الحراري وترشيد الطاقة","tEn":"Insulation and energy saving","scene":"thermo","xEn":"Insulation thickness","xAr":"سماكة العزل","xu":"cm","set":[1,2,3,4,5,6,7],"yEn":"Heat loss","yAr":"الفقد الحراري","yu":"W","model":"inv","a":90,"formula":"Q̇ ∝ 1/thickness","lawEn":"Thicker insulation cuts loss reciprocally.","lawAr":"العزل الأسمك يقطع الفقد بالمقلوب.","extEn":"Loss constant","extAr":"ثابت الفقد"},{"u":6,"l":0,"tAr":"ضغط التشبع ودرجة حرارة التشبع","tEn":"Saturation pressure and temperature","scene":"thermo","xEn":"Saturation temperature","xAr":"درجة حرارة التشبع","xu":"°C","set":[20,30,40,50,60,70,80],"yEn":"Water saturation pressure","yAr":"ضغط تشبع الماء","yu":"kPa","model":"lin","a":0.05,"formula":"ln Psat = aT + b","lawEn":"Water saturation pressure climbs exponentially with temperature; its logarithm is nearly straight.","lawAr":"ضغط تشبع الماء يصعد أسيًا مع الحرارة، ولوغاريتمه خط شبه مستقيم.","extEn":"dlnP/dT","extAr":"dlnP/dT","b":-0.14,"yTransform":"ln"},{"u":6,"l":1,"tAr":"الجودة والخليط المشبع","tEn":"Quality and saturated mixture","scene":"thermo","xEn":"Mixture quality","xAr":"جودة الخليط","xu":"%","set":[10,20,30,40,50,60,70],"yEn":"Mixture specific volume","yAr":"الحجم النوعي للخليط","yu":"m³/kg","model":"lin","a":0.01672,"formula":"v = vf + x·vfg","lawEn":"Saturated mixture specific volume grows linearly with quality; the slope is vfg/100.","lawAr":"الحجم النوعي للخليط المشبع يزيد خطيًا مع الجودة، والميل هو vfg/100.","extEn":"vfg/100","extAr":"vfg/100","b":0.001},{"u":6,"l":2,"tAr":"موازنة الكتلة في الحجم الضابط","tEn":"Mass balance in a control volume","scene":"thermo","xEn":"Inlet mass flow","xAr":"معدل الدخول","xu":"kg/s","set":[1,2,3,4,5,6,7],"yEn":"Outlet mass flow","yAr":"معدل الخروج","yu":"kg/s","model":"lin","a":1,"formula":"ṁout = ṁin (steady)","lawEn":"In steady flow what enters the control volume leaves it; the ratio is one.","lawAr":"في الجريان المستقر ما يدخل الحجم الضابط يخرج منه، فالنسبة واحد.","extEn":"flow ratio","extAr":"flow ratio"},{"u":6,"l":3,"tAr":"الفوهات والناشرات وطاقة الجريان","tEn":"Nozzles, diffusers and flow energy","scene":"thermo","xEn":"Enthalpy drop","xAr":"هبوط الإنثالبي","xu":"kJ/kg","set":[10,20,30,40,50,60,70],"yEn":"Nozzle exit velocity","yAr":"سرعة خروج الفوهة","yu":"m/s","model":"sqrt","a":44.7,"formula":"V = √(2Δh)","lawEn":"Nozzle exit velocity is proportional to the square root of enthalpy drop.","lawAr":"سرعة خروج الفوهة تتناسب مع الجذر التربيعي لهبوط الإنثالبي.","extEn":"√(2·1000)","extAr":"√(2·1000)"},{"u":7,"l":0,"tAr":"الإكسرجي وتدميرها","tEn":"Exergy and exergy destruction","scene":"thermo","xEn":"Entropy generation","xAr":"توليد الإنتروبيا","xu":"kJ/K","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Exergy destroyed","yAr":"الإكسرجي المدمرة","yu":"kJ","model":"lin","a":298,"formula":"Xdest = T₀Sgen","lawEn":"Destroyed exergy equals environment temperature times generated entropy.","lawAr":"الإكسرجي المدمرة تساوي حرارة البيئة في الإنتروبيا المتولدة.","extEn":"T₀","extAr":"T₀"},{"u":7,"l":1,"tAr":"الرطوبة النسبية والسيكرومترية","tEn":"Relative humidity and psychrometrics","scene":"thermo","xEn":"Relative humidity","xAr":"الرطوبة النسبية","xu":"%","set":[10,20,30,40,50,60,70],"yEn":"Humidity ratio","yAr":"نسبة الرطوبة","yu":"g/kg","model":"lin","a":0.2,"formula":"w = φ·wsat","lawEn":"At fixed temperature humidity ratio is proportional to relative humidity.","lawAr":"عند حرارة ثابتة تتناسب نسبة الرطوبة مع الرطوبة النسبية.","extEn":"wsat/100","extAr":"wsat/100"},{"u":7,"l":2,"tAr":"الاحتراق ونسبة الهواء إلى الوقود","tEn":"Combustion and air-fuel ratio","scene":"thermo","xEn":"Fuel mass","xAr":"كتلة الوقود","xu":"kg","set":[1,2,3,4,5,6,7],"yEn":"Stoichiometric air mass","yAr":"كتلة الهواء الستوكيومتري","yu":"kg","model":"lin","a":14.7,"formula":"mair = AFR·mfc","lawEn":"Air needed for complete combustion is proportional to fuel mass at a fixed ratio per fuel.","lawAr":"الهواء اللازم للاحتراق الكامل يتناسب مع كتلة الوقود بنسبة ثابتة لكل وقود.","extEn":"AFR","extAr":"AFR"},{"u":7,"l":3,"tAr":"الجريان القابل للانضغاط وعدد ماخ","tEn":"Compressible flow and Mach number","scene":"thermo","xEn":"Flow speed","xAr":"سرعة الجريان","xu":"m/s","set":[50,100,150,200,250,300,350],"yEn":"Mach number","yAr":"عدد ماخ","yu":"Ma","model":"lin","a":0.00292,"formula":"Ma = V/c","lawEn":"Mach number is flow speed over the speed of sound in the same medium.","lawAr":"عدد ماخ نسبة سرعة الجريان إلى سرعة الصوت في الوسط نفسه.","extEn":"1/c","extAr":"1/c"},{"u":9,"l":0,"tAr":"العالم الحر: محطة حرارية مفتوحة","tEn":"Free world: open thermal plant","scene":"thermo","xEn":"Hot reservoir temperature Th","xAr":"حرارة الخزان الساخن Th","xu":"K","set":[450,500,550,600,650,700,750],"yEn":"Carnot efficiency η","yAr":"كفاءة كارنو η","yu":"","model":"inv","a":-300,"b":1,"formula":"η = 1 − Tc/Th","lawAr":"في المحطة الحرة توصل الخزان الساخن والمكبس والتوربين والخزان البارد بنفسك، والقياس الأخير يربط الكفاءة بمقلوب حرارة الخزان الساخن لاستخراج حرارة الخزان البارد.","lawEn":"In the free plant you connect the hot reservoir, piston, turbine and cold reservoir yourself; the final measurement links efficiency to reciprocal hot-reservoir temperature to extract the cold-reservoir temperature.","extAr":"ميل الكفاءة −Tc","extEn":"Efficiency slope −Tc"}],"scr-floyd":[{"u":0,"l":0,"tAr":"الجهد والتيار والمقاومة","tEn":"Voltage, current and resistance","scene":"circuit","xEn":"Voltage","xAr":"الجهد","xu":"V","set":[1,2,3,4,5,6,7],"yEn":"Current","yAr":"التيار","yu":"A","model":"lin","a":0.02,"formula":"I=V/R","lawEn":"Current through a resistor is proportional to the voltage across it; the slope of I against V is the conductance 1/R.","lawAr":"التيار في المقاومة يتناسب مع الجهد عليها، وميل رسم I ضد V هو الموصلية 1/R.","extEn":"1/R","extAr":"1/R"},{"u":0,"l":1,"tAr":"قانون أوم والقدرة","tEn":"Ohm's law and power","scene":"circuit","xEn":"Voltage","xAr":"الجهد","xu":"V","set":[2,4,6,8,10,12,14],"yEn":"Power","yAr":"القدرة","yu":"W","model":"sq","a":0.02,"formula":"P=V²/R","lawEn":"Resistor power grows with voltage squared, so doubling the voltage quadruples the heating; slope of P against V² is 1/R.","lawAr":"قدرة المقاومة تنمو مع مربع الجهد، فمضاعفة الجهد تربع الحرارة، وميل P ضد V² هو 1/R.","extEn":"1/R","extAr":"1/R"},{"u":0,"l":2,"tAr":"التوالي والتوازي","tEn":"Series and parallel","scene":"circuit","xEn":"Supply voltage","xAr":"جهد المصدر","xu":"V","set":[3,6,9,12,15,18,21],"yEn":"Total current","yAr":"التيار الكلي","yu":"A","model":"lin","a":0.03,"formula":"I=V/Req","lawEn":"Series resistors share one current, parallel branches share one voltage; the whole network draws I = V/Req from the supply.","lawAr":"التوالي تيار واحد والتوازي جهد واحد، والشبكة كلها تسحب من المصدر I = V/Req.","extEn":"1/Req","extAr":"1/Req"},{"u":0,"l":3,"tAr":"قانونا كيرشوف","tEn":"Kirchhoff's laws","scene":"circuit","xEn":"Source E1","xAr":"المصدر E1","xu":"V","set":[4,6,8,10,12,14,16],"yEn":"Main current","yAr":"التيار الرئيسي","yu":"A","model":"lin","a":0.05,"formula":"ΣV=0, ΣI=0","lawEn":"Kirchhoff: currents at any node sum to zero and voltages around any loop sum to zero; the network still draws a current linear in the source.","lawAr":"كيرشوف: مجموع التيارات عند أي عقدة صفر ومجموع الجهود حول أي حلقة صفر، وتيار الشبكة خطي في جهد المصدر.","extEn":"Network conductance","extAr":"موصلية الشبكة"},{"u":1,"l":0,"tAr":"مقسم الجهد ومقسم التيار","tEn":"Voltage and current dividers","scene":"circuit","xEn":"Input voltage","xAr":"جهد الدخل","xu":"V","set":[2,4,6,8,10,12,14],"yEn":"Divider output","yAr":"خرج المقسم","yu":"V","model":"lin","a":0.333333,"formula":"Vout=Vin·R2/(R1+R2)","lawEn":"A divider output is a fixed fraction of its input, set only by the resistance ratio, until a load parallels the lower resistor.","lawAr":"خرج المقسم نسبة ثابتة من دخله تحددها نسبة المقاومتين فقط، حتى يوازي حمل المقاومة السفلية فيغيرها.","extEn":"Divider ratio R2/(R1+R2)","extAr":"نسبة المقسم R2/(R1+R2)"},{"u":1,"l":1,"tAr":"المقاومة المتغيرة والحساسات","tEn":"Potentiometers and sensors","scene":"circuit","xEn":"Light level","xAr":"مستوى الضوء","xu":"lux","set":[100,200,300,400,500,600,700],"yEn":"Sensor voltage","yAr":"جهد الحساس","yu":"V","model":"log","a":1.4,"formula":"V ∝ log(lux)","lawEn":"An LDR divider answers light roughly logarithmically: equal decades of lux give equal voltage steps.","lawAr":"مقسم LDR يستجيب للضوء لوغاريتميًا تقريبًا: عقود متساوية من اللوكس تعطي خطوات جهد متساوية.","extEn":"Sensitivity (V per decade)","extAr":"الحساسية (V لكل عقد ضوئي)","noise":0.003},{"u":1,"l":2,"tAr":"قنطرة ويتستون","tEn":"Wheatstone bridge","scene":"circuit","xEn":"Unknown resistance","xAr":"المقاومة المجهولة","xu":"Ω","set":[100,200,300,400,500,600,700],"yEn":"Galvanometer deflection","yAr":"انحراف الجلفانومتر","yu":"mV","model":"lin","a":0.012,"formula":"Vg ∝ (Rx − Rbal)","lawEn":"The bridge detector reads zero only at balance, Rx = R2·R3/R1; either side of balance the deflection changes sign.","lawAr":"كاشف القنطرة يقرأ صفرًا عند الاتزان فقط حيث Rx = R2·R3/R1، وعلى جانبي الاتزان تنعكس إشارة الانحراف.","extEn":"Bridge sensitivity (mV/Ω)","extAr":"حساسية القنطرة (mV/Ω)","b":-4.8},{"u":1,"l":3,"tAr":"تحميل الفولتميتر وأثره","tEn":"Voltmeter loading","scene":"circuit","xEn":"Source resistance","xAr":"مقاومة المصدر","xu":"kΩ","set":[1,2,3,4,5,6,7],"yEn":"Measured voltage","yAr":"الجهد المقاس","yu":"V","model":"load","a":10,"formula":"Vm = Vs·Rm/(Rm+Rs)","lawEn":"A voltmeter is itself a load: with meter resistance Rm = 10 kΩ the reading sags as source resistance Rs grows.","lawAr":"الفولتميتر نفسه حمل: بمقاومة عداد Rm = 10 kΩ تهبط القراءة كلما كبرت مقاومة المصدر Rs.","extEn":"Source voltage Vs","extAr":"جهد المصدر Vs"},{"u":2,"l":0,"tAr":"شحن وتفريغ المكثف وثابت الزمن","tEn":"RC charging and time constant","scene":"circuit","xEn":"Time","xAr":"الزمن","xu":"s","set":[0.2,0.4,0.6,0.8,1.0,1.4,1.8],"yEn":"Capacitor voltage","yAr":"جهد المكثف","yu":"V","model":"expris","a":5,"formula":"Vc = Vs(1−e^(−t/τ)), τ = RC","lawEn":"Capacitor voltage rises exponentially toward the supply, reaching 63% at one time constant τ = RC and practically full after five.","lawAr":"جهد المكثف يرتفع أسيًا نحو جهد المصدر، فيصل 63% عند ثابت زمن واحد τ = RC ويكاد يكتمل بعد خمسة.","extEn":"Supply voltage Vs","extAr":"جهد المصدر Vs"},{"u":2,"l":1,"tAr":"الملف والحث الذاتي","tEn":"Inductors and self-inductance","scene":"circuit","xEn":"Frequency","xAr":"التردد","xu":"Hz","set":[100,200,300,400,500,600,700],"yEn":"Inductive reactance","yAr":"المفاعلة الحثية","yu":"Ω","model":"lin","a":0.063,"formula":"XL=2πfL","lawEn":"Inductive reactance XL = 2πfL grows in proportion to frequency, the opposite behaviour of a capacitor.","lawAr":"المفاعلة الحثية XL = 2πfL تنمو بتناسب مع التردد، عكس سلوك المكثف تمامًا.","extEn":"2πL","extAr":"2πL"},{"u":2,"l":2,"tAr":"خاصية الدايود وجهد الركبة","tEn":"Diode characteristic and knee voltage","scene":"circuit","xEn":"Diode voltage","xAr":"جهد الدايود","xu":"V","set":[0.3,0.4,0.5,0.6,0.65,0.7,0.75],"yEn":"Diode current","yAr":"تيار الدايود","yu":"mA","model":"diode","a":1,"formula":"I=Is(e^(V/nVt)−1)","lawEn":"Diode current grows exponentially past the knee near 0.65 to 0.7 V; there is no sudden switch-on voltage.","lawAr":"تيار الدايود ينمو أسيًا بعد الركبة قرب 0.65 إلى 0.7 V، فلا توجد لحظة فتح فجائية.","extEn":"Current at 0.65 V","extAr":"التيار عند 0.65 V"},{"u":2,"l":3,"tAr":"التقويم والتنعيم","tEn":"Rectification and smoothing","scene":"circuit","xEn":"Load current","xAr":"تيار الحمل","xu":"mA","set":[10,20,30,40,50,60,70],"yEn":"Ripple voltage","yAr":"جهد التموج","yu":"V","model":"lin","a":0.008,"formula":"Vr ≈ I/(2fC)","lawEn":"Full-wave ripple grows with load current and falls with capacitance: Vr ≈ I/(2fC) at mains frequency f.","lawAr":"تموج التقويم الكامل ينمو مع تيار الحمل ويقل مع السعة: Vr ≈ I/(2fC) عند تردد الشبكة f.","extEn":"1/(2fC)","extAr":"1/(2fC)"},{"u":3,"l":0,"tAr":"الترانزستور كمفتاح","tEn":"Transistor as a switch","scene":"circuit","xEn":"Base current","xAr":"تيار القاعدة","xu":"mA","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Collector current","yAr":"تيار المجمع","yu":"mA","model":"lin","a":85,"formula":"Ic=βIb","lawEn":"In the active region collector current is β times base current, until the load saturates the switch.","lawAr":"في المنطقة النشطة تيار المجمع β مرة تيار القاعدة، حتى يشبع الحمل المفتاح.","extEn":"β","extAr":"β"},{"u":3,"l":1,"tAr":"الترانزستور كمضخم","tEn":"Transistor as an amplifier","scene":"circuit","xEn":"Input amplitude","xAr":"سعة الدخل","xu":"mV","set":[10,20,30,40,50,60,70],"yEn":"Output amplitude","yAr":"سعة الخرج","yu":"V","model":"lin","a":0.045,"formula":"Av=Vout/Vin","lawEn":"Amplifier output is gain times input, Av = Vout/Vin, until the output clips against the supply rails.","lawAr":"خرج المضخم هو الكسب في الدخل Av = Vout/Vin، حتى يقص الخرج عند حدود جهد التغذية.","extEn":"Slope (V/mV)","extAr":"ميل الخرج (V/mV)"},{"u":3,"l":2,"tAr":"الزينر ومنظمات الجهد","tEn":"Zener and voltage regulators","scene":"circuit","xEn":"Input voltage","xAr":"جهد الدخل","xu":"V","set":[8,10,12,14,16,18,20],"yEn":"Zener output","yAr":"خرج الزينر","yu":"V","model":"lin","a":0.02,"formula":"Vout≈Vz","lawEn":"A zener in controlled reverse breakdown holds its output near Vz = 5.1 V; only a small regulation slope remains as input moves.","lawAr":"الزينر في الانهيار العكسي المنظم يثبت خرجه قرب Vz = 5.1 V، ولا يبقى إلا ميل تنظيم صغير مع تغير الدخل.","extEn":"Regulation slope","extAr":"ميل التنظيم","dec":3,"noise":0.0012},{"u":3,"l":3,"tAr":"نقطة التشغيل والتشبع والقطع","tEn":"Operating point, saturation and cutoff","scene":"circuit","xEn":"Base bias","xAr":"انحياز القاعدة","xu":"µA","set":[10,20,30,40,50,60,70],"yEn":"Collector voltage","yAr":"جهد المجمع","yu":"V","model":"lin","a":-0.09,"formula":"Vc=Vcc−IcRc","lawEn":"Raising base bias pulls collector voltage down the load line Vc = Vcc − IcRc, from cutoff toward saturation.","lawAr":"رفع انحياز القاعدة يسحب جهد المجمع على خط الحمل Vc = Vcc − IcRc من القطع نحو التشبع.","extEn":"Slope −βRc (V/µA)","extAr":"الميل −βRc (V/µA)"},{"u":4,"l":0,"tAr":"الفيوز وحماية الدوائر من القصر","tEn":"Fuses and short-circuit protection","scene":"circuit","xEn":"Fault current","xAr":"تيار العطل","xu":"A","set":[1,2,3,4,5,6,7],"yEn":"Fuse heating power","yAr":"قدرة تسخين الفيوز","yu":"W","model":"sq","a":0.08,"formula":"P=I²R","lawEn":"Fuse heating follows I²R, so a short circuit melts the deliberate weakest link before the wiring burns.","lawAr":"تسخين الفيوز يتبع I²R، فينصهر أضعف حلقة مقصودة عند القصر قبل أن تحترق الأسلاك.","extEn":"Fuse resistance","extAr":"مقاومة الفيوز"},{"u":4,"l":1,"tAr":"PWM والتحكم في المحركات","tEn":"PWM and motor control","scene":"circuit","xEn":"PWM duty","xAr":"دورة PWM","xu":"%","set":[10,20,30,40,50,60,70],"yEn":"Motor speed","yAr":"سرعة المحرك","yu":"rpm","model":"lin","a":38,"formula":"Vavg=D·Vs","lawEn":"PWM switches fast so the motor sees the average voltage Vavg = D·Vs, and speed follows the duty cycle.","lawAr":"PWM يبدل بسرعة فيرى المحرك متوسط الجهد Vavg = D·Vs، وتتبع السرعة دورة التشغيل.","extEn":"Speed per percent","extAr":"السرعة لكل بالمائة"},{"u":4,"l":2,"tAr":"المحولات والتيار المتردد","tEn":"Transformers and AC","scene":"circuit","xEn":"Primary voltage","xAr":"جهد الابتدائي","xu":"V","set":[10,20,30,40,50,60,70],"yEn":"Secondary voltage","yAr":"جهد الثانوي","yu":"V","model":"lin","a":0.5,"formula":"Vs/Vp=Ns/Np","lawEn":"Transformer voltage ratio equals turns ratio, and it works only on changing flux, never steady DC.","lawAr":"نسبة جهد المحول تساوي نسبة اللفات، ويعمل بتدفق متغير فقط لا بتيار مستمر ثابت.","extEn":"Turns ratio Ns/Np","extAr":"نسبة اللفات Ns/Np"},{"u":4,"l":3,"tAr":"قياس القدرة والكفاءة","tEn":"Power and efficiency measurement","scene":"circuit","xEn":"Input power","xAr":"قدرة الدخل","xu":"W","set":[10,20,30,40,50,60,70],"yEn":"Output power","yAr":"قدرة الخرج","yu":"W","model":"lin","a":0.86,"formula":"η=Pout/Pin","lawEn":"Output power is efficiency times input power; every missing watt is heat somewhere in the converter.","lawAr":"قدرة الخرج هي الكفاءة في قدرة الدخل، وكل واط ناقص حرارة في مكان ما من المحول.","extEn":"Efficiency η","extAr":"الكفاءة η"},{"u":5,"l":0,"tAr":"المنطق الثنائي وبوابات AND وOR وNOT","tEn":"Binary logic and AND/OR/NOT gates","scene":"circuit","xEn":"Input A","xAr":"الدخل أ","xu":"V","set":[0,1,2,3,4,5,6],"yEn":"AND output","yAr":"خرج AND","yu":"V","model":"step45","a":5,"formula":"Y=A·B (B=1)","lawEn":"An AND output goes high only when every input is high; with B held high, A must cross the logic threshold near 2.5 V.","lawAr":"خرج AND يرتفع فقط عندما تكون كل الدخول عالية، ومع تثبيت B عاليًا يجب أن يعبر A عتبة المنطق قرب 2.5 V.","extEn":"Logic high level","extAr":"مستوى المنطق العالي"},{"u":5,"l":1,"tAr":"جداول الحقيقة","tEn":"Truth tables","scene":"circuit","xEn":"Test vector code","xAr":"كود متجه الاختبار","xu":"","set":[0,1,2,3,4,5,6],"yEn":"XOR output","yAr":"خرج XOR","yu":"V","model":"xor","a":5,"formula":"Y=A⊕B","lawEn":"XOR is high exactly when its inputs differ; the truth table lists every combination, here cycled as test vectors 0 to 6.","lawAr":"XOR عالٍ عندما يختلف الدخلان بالضبط، وجدول الحقيقة يعدد كل التركيبات، وهنا تدور كمتجهات اختبار من 0 إلى 6.","extEn":"Logic high level","extAr":"مستوى المنطق العالي"},{"u":5,"l":2,"tAr":"من المفاتيح إلى الترانزستورات","tEn":"From switches to transistors","scene":"circuit","xEn":"Gate voltage","xAr":"جهد البوابة","xu":"V","set":[0,1,2,3,4,5,6],"yEn":"Drain current","yAr":"تيار المصرف","yu":"mA","model":"mosfet","a":1,"formula":"Id∝(Vgs−Vth)²","lawEn":"Above threshold Vth = 2 V, MOSFET drain current grows with the square of gate overdrive, Id = k(Vgs−Vth)².","lawAr":"فوق العتبة Vth = 2 V ينمو تيار مصرف الموسفت مع مربع فرط جهد البوابة Id = k(Vgs−Vth)².","extEn":"k (mA/V²)","extAr":"k (mA/V²)"},{"u":5,"l":3,"tAr":"المختبر الرقمي المتكامل","tEn":"The integrated digital lab","scene":"circuit","xEn":"Input code","xAr":"كود الدخل","xu":"","set":[0,1,2,3,4,5,6],"yEn":"DAC output","yAr":"خرج DAC","yu":"V","model":"lin","a":0.31,"formula":"Vout = code·Vref/16","lawEn":"A 4-bit DAC steps its output linearly with code; the step size is Vref/16 and full scale is 15 steps.","lawAr":"محول DAC بأربعة بتات يدرج خرجه خطيًا مع الكود، وحجم الخطوة Vref/16 والمدى الكامل 15 خطوة.","extEn":"Step size","extAr":"حجم الخطوة"},{"u":6,"l":0,"tAr":"كسب مضخم الترانزستور ومقاومة المجمع","tEn":"BJT amplifier gain and collector resistance","scene":"circuit","xEn":"Collector resistance","xAr":"مقاومة المجمع","xu":"kΩ","set":[1,2,3,4,5,6,7],"yEn":"Voltage gain","yAr":"كسب الجهد","yu":"Av","model":"lin","a":18,"formula":"Av = gm·Rc","lawEn":"Common-emitter gain is proportional to collector resistance; the slope is gm.","lawAr":"كسب مضخم الباعث المشترك يتناسب مع مقاومة المجمع، والميل هو gm.","extEn":"gm","extAr":"gm"},{"u":6,"l":1,"tAr":"خاصية نقل الترانزستور الحقلي FET","tEn":"FET transfer characteristic","scene":"circuit","xEn":"Gate-source voltage","xAr":"جهد البوابة-المصدر","xu":"V","set":[2,2.5,3,3.5,4,4.5,5],"yEn":"Drain current","yAr":"تيار المصرف","yu":"mA","model":"mosfet","a":2,"formula":"Id = k(Vgs−Vth)²","lawEn":"MOSFET saturation current is proportional to the square of gate overdrive above threshold.","lawAr":"تيار MOSFET في التشبع يتناسب مع مربع فرق جهد البوابة عن العتبة.","extEn":"k","extAr":"k"},{"u":6,"l":2,"tAr":"مضخم العمليات العاكس","tEn":"Inverting operational amplifier","scene":"circuit","xEn":"Input voltage","xAr":"جهد الدخل","xu":"V","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Op-amp output voltage","yAr":"جهد الخرج","yu":"V","model":"lin","a":-4.7,"formula":"Vout = −(Rf/Rin)Vin","lawEn":"Inverting amplifier output is proportional and opposite to input, set by feedback over input resistance.","lawAr":"خرج المضخم العاكس يتناسب عكسيًا مع الدخل بنسبة مقاومتي التغذية الراجعة والدخل.","extEn":"−Rf/Rin","extAr":"−Rf/Rin"},{"u":6,"l":3,"tAr":"المرشح النشط وتردد القطع","tEn":"Active filter and cutoff frequency","scene":"circuit","xEn":"Resistance","xAr":"المقاومة","xu":"kΩ","set":[1,2,3,4,5,6,7],"yEn":"Cutoff frequency","yAr":"تردد القطع","yu":"Hz","model":"inv","a":1590,"formula":"fc = 1/(2πRC)","lawEn":"RC filter cutoff frequency is inversely proportional to resistance at fixed capacitance.","lawAr":"تردد قطع مرشح RC يتناسب عكسيًا مع المقاومة عند مكثف ثابت.","extEn":"1/(2πC)","extAr":"1/(2πC)"},{"u":7,"l":0,"tAr":"مذبذب RC وجسر فين","tEn":"RC oscillator and Wien bridge","scene":"circuit","xEn":"Capacitance","xAr":"السعة","xu":"µF","set":[0.01,0.02,0.03,0.04,0.05,0.06,0.07],"yEn":"Oscillation frequency","yAr":"تردد الاهتزاز","yu":"Hz","model":"inv","a":15.9,"formula":"f = 1/(2πRC)","lawEn":"Wien-bridge oscillator frequency is inversely proportional to its capacitance at fixed resistance.","lawAr":"تردد مذبذب جسر فين يتناسب عكسيًا مع سعة مكثفيه عند مقاومة ثابتة.","extEn":"1/(2πR)","extAr":"1/(2πR)"},{"u":7,"l":1,"tAr":"مؤقت 555 والوضع المستقر","tEn":"555 timer in astable mode","scene":"circuit","xEn":"Capacitance","xAr":"السعة","xu":"µF","set":[1,2,3,4,5,6,7],"yEn":"Period","yAr":"زمن الدورة","yu":"ms","model":"lin","a":6.93,"formula":"T = 0.693(Ra+2Rb)C","lawEn":"555 timer period is proportional to its timing capacitance.","lawAr":"زمن دورة مؤقت 555 يتناسب مع سعة مكثف التوقيت.","extEn":"0.693(Ra+2Rb)","extAr":"0.693(Ra+2Rb)"},{"u":7,"l":2,"tAr":"الثايرستور SCR والتحكم في الطور","tEn":"SCR thyristor and phase control","scene":"circuit","xEn":"Firing angle","xAr":"زاوية الإشعال","xu":"°","set":[0,30,60,90,120,150,180],"yEn":"Average load voltage","yAr":"متوسط جهد الحمل","yu":"V","model":"cos","a":27,"formula":"Vavg = (Vm/2π)(1+cosα)","lawEn":"Average load voltage follows the cosine of thyristor firing angle.","lawAr":"متوسط جهد الحمل يتبع جيب تمام زاوية إشعال الثايرستور.","extEn":"Vm/2π","extAr":"Vm/2π","b":27},{"u":7,"l":3,"tAr":"منظم الجهد تحت الحمل","tEn":"Voltage regulator under load","scene":"circuit","xEn":"Load current","xAr":"تيار الحمل","xu":"A","set":[0.1,0.2,0.3,0.4,0.5,0.6,0.7],"yEn":"Output voltage","yAr":"جهد الخرج","yu":"V","model":"lin","a":-0.4,"formula":"Vout = V₀ − Rout·I","lawEn":"Regulator output falls linearly with load current; the slope is output resistance.","lawAr":"جهد خرج المنظم يهبط خطيًا مع تيار الحمل بميل هو مقاومة الخرج.","extEn":"−Rout","extAr":"−Rout","b":12,"dec":3,"noise":0.0015},{"u":9,"l":0,"tAr":"العالم الحر: منضدة إلكترونيات مفتوحة","tEn":"Free world: open electronics bench","scene":"circuit","xEn":"Supply voltage","xAr":"جهد المصدر","xu":"V","set":[3,4,5,6,7,8,9],"yEn":"Load current","yAr":"تيار الحمل","yu":"mA","model":"lin","a":8,"formula":"I = Vs/Rtotal","lawAr":"في المنضدة الحرة توصل المصدر والفيوز والمفتاح والترانزستور والحمل بنفسك على منضدة الدوائر الحقيقية، وقياسك الأخير هنا يربط تيار الحمل بجهد المصدر لاستخراج المقاومة الكلية للدائرة التي وصلتها.","lawEn":"On the free bench you wire supply, fuse, switch, transistor and load yourself on the real circuit bench; your final measurement here links load current to supply voltage to extract the total resistance of the circuit you wired.","extAr":"الموصلية (mA/V)","extEn":"Conductance (mA/V)"}],"scr-arduino":[{"u":0,"l":0,"tAr":"اللوحة والأطراف الرقمية والتناظرية","tEn":"Board, digital and analog pins","scene":"arduino","xEn":"Analog pin voltage","xAr":"جهد الطرف التناظري","xu":"V","set":[0,1,2,3,4,4.5,5],"yEn":"ADC reading","yAr":"قراءة ADC","yu":"counts","model":"lin","a":204.6,"fix":1,"dec":0,"formula":"counts=V·1023/5","lawEn":"ADC counts are proportional to pin voltage.","lawAr":"عدات ADC تتناسب مع جهد الطرف.","extEn":"Counts per volt","extAr":"العدات لكل فولت"},{"u":0,"l":1,"tAr":"setup وloop وبنية الاسكتش","tEn":"setup, loop and sketch structure","scene":"arduino","xEn":"Loop delay","xAr":"تأخير الحلقة","xu":"ms","set":[100,200,300,400,500,600,700],"yEn":"Blink period","yAr":"زمن الوميض","yu":"ms","model":"lin","a":2,"fix":1,"dec":0,"formula":"T=2·delay","lawEn":"Blink period is twice the delay.","lawAr":"زمن الوميض ضعف التأخير.","extEn":"Period factor","extAr":"عامل الزمن"},{"u":0,"l":2,"tAr":"الإخراج الرقمي ووميض الليد","tEn":"Digital output and blinking","scene":"arduino","xEn":"Bench supply voltage","xAr":"جهد مصدر البنش","xu":"V","set":[3,3.5,4,4.5,5,5.5,6],"yEn":"LED current","yAr":"تيار الليد","yu":"mA","model":"lin","a":4.545454545,"vb":1,"dec":2,"formula":"I = (V − Vf)/R","lawEn":"Above Vf, LED current rises linearly with bench supply voltage through the 220 ohm resistor.","lawAr":"فوق جهد الليد الأمامي يرتفع تياره خطيًا مع جهد مصدر البنش عبر مقاومة 220 أوم.","extEn":"1/R (mA per volt)","extAr":"مقلوب المقاومة (mA/V)"},{"u":1,"l":0,"tAr":"الأزرار والمقاومات الساحبة","tEn":"Buttons and pull resistors","scene":"arduino","xEn":"Pull-up resistance","xAr":"مقاومة السحب","xu":"kΩ","set":[1,2,5,10,20,50,100],"yEn":"Button current (pressed)","yAr":"تيار الزر (مضغوط)","yu":"mA","model":"inv","a":5,"fix":1,"dec":3,"formula":"I = V / Rpull","lawEn":"Pull resistor sets button current reciprocally.","lawAr":"مقاومة السحب تحدد تيار الزر بالمقلوب.","extEn":"Supply voltage","extAr":"جهد المصدر"},{"u":1,"l":1,"tAr":"PWM والتحكم في السطوع والسرعة","tEn":"PWM, brightness and speed control","scene":"arduino","xEn":"analogWrite value","xAr":"قيمة analogWrite","xu":"","set":[0,51,102,153,204,230,255],"yEn":"Average voltage","yAr":"الجهد المتوسط","yu":"V","model":"lin","a":0.019607843,"fix":1,"dec":3,"formula":"Vavg=5·value/255","lawEn":"PWM average voltage is proportional to analogWrite.","lawAr":"متوسط جهد PWM يتناسب مع analogWrite.","extEn":"Volts per count","extAr":"الفولت لكل عدة"},{"u":1,"l":2,"tAr":"القراءة التناظرية والمقاومة المتغيرة","tEn":"Analog reading and potentiometers","scene":"arduino","xEn":"Potentiometer angle","xAr":"زاوية المقاومة المتغيرة","xu":"°","set":[0,30,60,90,120,150,180],"yEn":"ADC reading","yAr":"قراءة ADC","yu":"counts","model":"lin","a":5.683333333,"fix":1,"dec":0,"formula":"counts=angle·1023/180","lawEn":"Potentiometer ADC reading is linear in angle.","lawAr":"قراءة ADC المقاومة خطية في الزاوية.","extEn":"Counts per degree","extAr":"العدات لكل درجة"},{"u":2,"l":0,"tAr":"حساس الضوء LDR","tEn":"LDR light sensor","scene":"arduino","xEn":"Light level","xAr":"مستوى الضوء","xu":"lux","set":[10,30,100,300,1000,3000,10000],"yEn":"LDR ADC reading","yAr":"قراءة ADC حساس الضوء","yu":"counts","model":"log","a":180,"dec":0,"formula":"counts∝log(lux)","lawEn":"LDR divider reading rises logarithmically with light.","lawAr":"قراءة مقسم LDR ترتفع لوغاريتميًا مع الضوء.","extEn":"Sensor coefficient","extAr":"معامل الحساس"},{"u":2,"l":1,"tAr":"حساس المسافة بالموجات فوق الصوتية","tEn":"Ultrasonic distance sensor","scene":"arduino","xEn":"Obstacle distance","xAr":"بعد العائق","xu":"cm","set":[10,20,30,40,50,60,70],"yEn":"Echo time","yAr":"زمن الصدى","yu":"µs","model":"lin","a":58,"dec":0,"formula":"t=2d/vsound","lawEn":"Echo time is proportional to distance.","lawAr":"زمن الصدى يتناسب مع البعد.","extEn":"2/vsound","extAr":"ضعف مقلوب سرعة الصوت"},{"u":2,"l":2,"tAr":"الشاشة التسلسلية وتصحيح الأخطاء","tEn":"Serial monitor and debugging","scene":"arduino","xEn":"Printed digits","xAr":"عدد الخانات المطبوعة","xu":"digits","set":[0,1,2,3,4,5,6],"yEn":"Serial bytes per line","yAr":"بايتات السطر التسلسلي","yu":"bytes","model":"lin","a":1,"fix":1,"dec":0,"formula":"bytes = digits + 2","lawEn":"Each printed line carries its digits plus carriage return and line feed: two extra bytes on every line.","lawAr":"كل سطر مطبوع يحمل خاناته زائد حرفي نهاية السطر: بايتان إضافيان في كل سطر.","extEn":"Bytes per digit","extAr":"بايت لكل خانة"},{"u":3,"l":0,"tAr":"محرك السيرفو وزاويته","tEn":"Servo motors and angle","scene":"arduino","xEn":"Servo pulse width","xAr":"عرض نبضة السيرفو","xu":"µs","set":[1000,1200,1400,1500,1600,1800,2000],"yEn":"Servo angle","yAr":"زاوية السيرفو","yu":"°","model":"lin","a":0.18,"fix":1,"dec":1,"formula":"angle=(pulse−1000)·0.18","lawEn":"Servo angle is linear in pulse width.","lawAr":"زاوية السيرفو خطية في عرض النبضة.","extEn":"Degrees per µs","extAr":"الدرجات لكل ميكروثانية"},{"u":3,"l":1,"tAr":"محركات DC والتحكم التفاضلي","tEn":"DC motors and differential drive","scene":"arduino","xEn":"PWM duty difference","xAr":"فرق دورة PWM","xu":"%","set":[-60,-40,-20,0,20,40,60],"yEn":"Turning rate","yAr":"معدل الدوران","yu":"°/s","model":"lin","a":1.4,"dec":1,"formula":"ω∝(VR−VL)","lawEn":"Differential drive turning is proportional to wheel speed difference.","lawAr":"دوران القيادة التفاضلية يتناسب مع فرق سرعتي العجلتين.","extEn":"Turn coefficient","extAr":"معامل الدوران"},{"u":3,"l":2,"tAr":"تتبع الخط بحساسين","tEn":"Line following with two sensors","scene":"arduino","xEn":"Sensor offset from line","xAr":"إزاحة الحساس عن الخط","xu":"cm","set":[-3,-2,-1,0,1,2,3],"yEn":"Correction PWM","yAr":"PWM التصحيح","yu":"counts","model":"lin","a":28,"dec":0,"formula":"correction=Kp·error","lawEn":"Line follower correction is proportional to offset error.","lawAr":"تصحيح متتبع الخط يتناسب مع خطأ الإزاحة.","extEn":"Kp","extAr":"معامل التصحيح Kp"},{"u":4,"l":0,"tAr":"الاتصال التسلسلي وسرعة البود","tEn":"Serial communication and baud rate","scene":"arduino","xEn":"Bytes sent","xAr":"عدد البايتات المرسلة","xu":"byte","set":[10,20,30,40,50,60,70],"yEn":"Transmission time","yAr":"زمن الإرسال","yu":"ms","model":"lin","a":1.041666667,"fix":1,"dec":2,"formula":"t = 10·N/baud","lawEn":"Serial message time is proportional to byte count; each byte is ten bits with start and stop bits.","lawAr":"زمن إرسال رسالة تسلسلية يتناسب مع عدد بايتاتها، وكل بايت عشرة بتات ببتَي البدء والوقف.","extEn":"10/baud","extAr":"10/baud"},{"u":4,"l":1,"tAr":"بروتوكول I2C والحساسات الرقمية","tEn":"I2C protocol and digital sensors","scene":"arduino","xEn":"I2C clock frequency","xAr":"تردد ساعة I2C","xu":"kHz","set":[100,150,200,250,300,350,400],"yEn":"32-byte write time","yAr":"زمن كتابة 32 بايت","yu":"ms","model":"inv","a":297,"fix":1,"dec":3,"formula":"t = 297/fclk","lawEn":"A 32-byte I2C write carries 297 bus bits: address byte plus 32 data bytes, each with its acknowledge bit.","lawAr":"كتابة 32 بايت على I2C تحمل 297 بت على الناقل: بايت العنوان زائد 32 بايت بيانات، وكل بايت معه بت إقرار.","extEn":"Total bus bits","extAr":"إجمالي بتات الناقل"},{"u":4,"l":2,"tAr":"ذاكرة EEPROM وحفظ البيانات","tEn":"EEPROM memory and data storage","scene":"arduino","xEn":"Writes per day","xAr":"عدد الكتابات يوميًا","xu":"/day","set":[10,20,30,40,50,60,70],"yEn":"Expected lifetime","yAr":"العمر المتوقع","yu":"year","model":"inv","a":273.9726027,"fix":1,"dec":2,"formula":"life = 100000/(365·w)","lawEn":"EEPROM cell lifetime is inversely proportional to daily write count.","lawAr":"عمر خلية EEPROM يتناسب عكسيًا مع عدد كتاباتها اليومية.","extEn":"cycles/365","extAr":"cycles/365"},{"u":5,"l":0,"tAr":"استهلاك الطاقة وعمر البطارية","tEn":"Power consumption and battery life","scene":"arduino","xEn":"Current draw","xAr":"تيار الاستهلاك","xu":"mA","set":[10,20,30,40,50,60,70],"yEn":"Battery life","yAr":"عمر البطارية","yu":"h","model":"inv","a":2000,"dec":1,"formula":"t = C/I","lawEn":"Battery life is inversely proportional to current draw at fixed capacity.","lawAr":"عمر البطارية يتناسب عكسيًا مع تيار الاستهلاك عند سعة ثابتة.","extEn":"capacity","extAr":"capacity"},{"u":5,"l":1,"tAr":"المقاطعات وارتداد المفاتيح","tEn":"Interrupts and switch bounce","scene":"arduino","xEn":"Press rate","xAr":"معدل الضغط","xu":"Hz","set":[1,2,3,4,5,6,7],"yEn":"Interrupt counts","yAr":"عدّات المقاطعة","yu":"/s","model":"lin","a":6.5,"dec":1,"formula":"counts = k·presses","lawEn":"Each switch press generates several interrupts from mechanical contact bounce.","lawAr":"كل ضغطة مفتاح تولّد عدة مقاطعات بسبب الارتداد الميكانيكي للملامسات.","extEn":"counts/press","extAr":"counts/press"},{"u":5,"l":2,"tAr":"الإشارة اللاسلكية RSSI والمسافة","tEn":"Wireless RSSI and distance","scene":"arduino","xEn":"Distance","xAr":"المسافة","xu":"m","set":[1,2,3,4,5,6,7],"yEn":"Received signal strength","yAr":"قوة الإشارة المستقبلة","yu":"dBm","model":"log","a":-20,"dec":1,"noise":0.12,"formula":"RSSI = −40 −20log₁₀d","lawEn":"Wireless signal strength falls logarithmically with distance in free space.","lawAr":"قوة الإشارة اللاسلكية تهبط لوغاريتميًا مع المسافة في الفضاء الحر.","extEn":"−10n","extAr":"−10n","b":-40},{"u":9,"l":0,"tAr":"العالم الحر: منضدة أردوينو مفتوحة موصولة","tEn":"Free world: open wired Arduino bench","scene":"arduino","xEn":"analogWrite value to motor","xAr":"قيمة analogWrite للمحرك","xu":"","set":[0,51,102,153,204,230,255],"yEn":"Wheel speed","yAr":"سرعة العجلة","yu":"rpm","model":"lin","a":0.47,"dec":1,"formula":"rpm = k · PWM","lawAr":"في المنضدة الحرة توصل اللوحة والحساسات والليد والسيرفو والمحرك بنفسك وتكتب الكود، وقياسك الأخير هنا يربط سرعة عجلة الروبوت بقيمة PWM لاستخراج ثابت المحرك وسرعته القصوى.","lawEn":"On the free bench you wire the board, sensors, LED, servo and motor yourself and write the code; your final measurement here links robot wheel speed to the PWM value to extract the motor constant and its full speed.","extAr":"ثابت المحرك (rpm لكل عدة)","extEn":"Motor constant (rpm per count)"}]};
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){
 return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function f(model,x){
 switch(model){
  case "inv":return 1/x;case "inv2":return 1/(x*x);case "inv4":return Math.pow(x,-4);
  case "sq":return x*x;case "cube":return x*x*x;case "sqrt":return Math.sqrt(Math.max(0,x));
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
 if(typeof d.b==="number")return d.b;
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
 if(d.yEn.indexOf("LED current")>=0&&d.scene==="arduino")return -1000*2/220;
 if(d.yEn.indexOf("Reciprocal image")>=0)return 0.1;
 return 0;
}
function variantFactor(variant){return [1,0.92,1.08][variant||0];}
function acceptedSlope(d,variant){return (d.vb||d.fix)?d.a:d.a*variantFactor(variant);}
function trueY(d,x,variant){
 var fac=variantFactor(variant);
 var a=(d.vb||d.fix)?d.a:d.a*fac;
 var inter=interceptOf(d)*(d.vb?fac:1);
 var raw=a*f(d.model,x)+inter;
 return d.yTransform==="ln"?Math.exp(raw):raw;
}
function yFit(d,r){return d.yTransform==="ln"?Math.log(r.y):r.y;}
function scatter(key,amp){
 var h=0;for(var i=0;i<key.length;i++)h=(h*31+key.charCodeAt(i))>>>0;
 /* avalanche mix: consecutive read seeds must land far apart,
    or repeated readings at one setting stamp the same last
    digit, which the Arena standard bans for noisy detectors */
 h=Math.imul(h^(h>>>16),2246822519)>>>0;
 h=Math.imul(h^(h>>>13),3266489917)>>>0;
 h=(h^(h>>>16))>>>0;
 return ((h%1000)/1000-0.5)*2*amp;
}
function decimals(v){var a=Math.abs(v);return a>=100?1:a>=10?2:a>=1?3:4;}
function fmt(v){
 v=+v;if(!isFinite(v))return String(v);
 var a=Math.abs(v);
 if(a<1e-12)return "0";
 if(a>=10000||(a>0&&a<0.01))return v.toExponential(3).replace("e+","e");
 return v.toFixed(decimals(v));
}
function unitParen(u){return u?" ("+u+")":"";}
function regression(d,rows){
 if(d.model==="step45"||d.model==="xor"){
  /* logic benches extract the high level itself, not a line slope */
  var hi=Math.max.apply(null,rows.map(function(r){return r.y;}));
  return {slope:hi,inter:0,r2:fitR2(d,rows,hi,0)};
 }
 var n=rows.length,sx=0,sy=0,sxx=0,sxy=0;
 rows.forEach(function(r){var u=f(d.model,r.x),yv=yFit(d,r);sx+=u;sy+=yv;sxx+=u*u;sxy+=u*yv;});
 var den=n*sxx-sx*sx;if(!den)return null;
 var slope=(n*sxy-sx*sy)/den,inter=(sy-slope*sx)/n;
 var ssr=0,sxxc=0,umean=sx/n;
 rows.forEach(function(r){var u=f(d.model,r.x);
  var e=yFit(d,r)-(slope*u+inter);ssr+=e*e;sxxc+=(u-umean)*(u-umean);});
 var se=(n>2&&sxxc>0)?Math.sqrt(ssr/(n-2)/sxxc):0;
 return {slope:slope,inter:inter,r2:fitR2(d,rows,slope,inter),se:se};
}
function fitR2(d,rows,slope,inter){
 var mean=rows.reduce(function(s,r){return s+yFit(d,r);},0)/rows.length;
 var ss=0,sr=0;
 rows.forEach(function(r){var yv=yFit(d,r);ss+=(yv-mean)*(yv-mean);
  var e=yv-(slope*f(d.model,r.x)+inter);sr+=e*e;});
 return ss>0?clamp(1-sr/ss,0,1):1;
}
/* ===== one simulation kind per lesson, book by book ===== */
var KINDS={
"scr-serway":["rod","caliper","vectors","dot","track","accel","freefall","projectile","force","action","friction","buoyancy","work","ramp","power","collision","rotation","flywheel","torque","angular","pendulum","string","standing","sound","ohm","kirchhoff","coil","induction","doubleslit","photoelectric","bohr","rutherford","pressure","venturi","heater","gaslaw","coil","emwave","muon","decay","freemech"],
"scr-hecht":["snell","tir","prism","fiber","lens","rays","compound","aberration","coherence","thinfilm","michelson","rings","singleslit","doubleslit","grating","airy","malus","brewster","birefringence","polarimeter","laser","coherdecay","spectrometer","spectrum","poynting","radpressure","photonflux","absorption","fourier","hologram","nonlinear","spatialcoh","freeoptics"],
"scr-cengel":["tank","manometer","density","boyle","heater","conduction","convection","radiation","piston","enthalpy","phase","joule","isothermal","adiabatic","pv","expansion","engine","carnot","entropy","cycles","fridge","cop","heatpump","insulation","saturation","quality","massbalance","nozzle","exergy","humidity","combustion","mach","freethermo"],
"scr-floyd":["ohm","powerres","seriespar","kirchhoff","divider","luxsensor","bridge","loading","rc","inductor","diode","rectifier","transswitch","amplifier","zener","loadline","fuse","pwm","transformer","efficiency","logic","truth","mosfet","dac","amplifier","mosfet","opamp","filter","wien","timer555","scr","zener","freecircuit"],
"scr-arduino":["board","blink","led","button","pwmled","pot","ldr","ultrasonic","serial","servo","robot","linefollow","baud","i2c","eeprom","battery","interrupt","rssi","freearduino"],
};
var KINDMAP={};
Object.keys(BOOKS).forEach(function(scr){
 KINDMAP[scr]={};
 (BOOKS[scr]||[]).forEach(function(d,i){KINDMAP[scr][d.u+"-"+d.l]=(KINDS[scr]||[])[i];});
});
/* Cengel constants that are physics, not sample properties, stay
   fixed across samples A/B/C: g, the adiabatic factor, Carnot and
   COP relations, saturation and quality at one atmosphere, steady
   mass balance, the nozzle constant, saturation humidity at
   25 C and the stoichiometric air-fuel ratio. Sample benches
   (density, conductivity, COP of a real machine, ...) still vary. */
(function(){
 var fixed={tank:1,adiabatic:1,carnot:1,cop:1,saturation:1,quality:1,
  massbalance:1,nozzle:1,humidity:1,combustion:1,phase:1,exergy:1,
  freethermo:1};
 var finer={adiabatic:4,carnot:4,cop:4,freethermo:4,quality:4,entropy:5};
 (BOOKS["scr-cengel"]||[]).forEach(function(d,i){
  var k=(KINDS["scr-cengel"]||[])[i];
  if(fixed[k])d.fix=1;
  if(finer[k])d.dec=finer[k];
  if(k==="quality"){d.a=0.01693;d.b=0.00104;}
  if(k==="nozzle")d.a=44.721;
 });
})();
/* Serway constants that are nature, not sample properties, stay
   fixed across samples A/B/C: g in free fall, projectile and
   pendulum, the speed of sound in the lab air, h/e, c, and the
   density of the water in the pressure and Venturi benches.
   Sample benches (rod density, friction, resistance, inductance,
   liquid density in buoyancy, ...) still vary. The photoelectric
   slope is h/e with frequency in 10^14 Hz: 0.4136 V per unit. */
(function(){
 var fixed={"1-2":1,"1-3":1,"5-0":1,"5-3":1,"7-1":1,"8-0":1,
  "8-1":1,"9-1":1};
 (BOOKS["scr-serway"]||[]).forEach(function(d){
  var k=d.u+"-"+d.l;
  if(fixed[k])d.fix=1;
  if(k==="7-1")d.a=0.4136;
  var decs={"5-2":0,"7-3":0,"9-1":2,"9-2":0,"9-3":0};
  if(typeof decs[k]==="number")d.dec=decs[k];
 });
})();
/* Hecht constants that are physics, not sample properties, stay
   fixed across samples A/B/C: the Poynting coefficient, 1/c in
   radiation pressure, photon flux at the stated wavelength and
   the hologram 2/lambda. Instrument decimals match the real
   scale: fringe and order counts are whole, angle stages read
   to a hundredth of a degree, the polarimeter to a tenth. */
(function(){
 var fixed={poynting:1,radpressure:1,photonflux:1,hologram:1};
 var decs={michelson:0,thinfilm:0,spectrometer:2,spectrum:0,
  polarimeter:1,compound:1,malus:3,prism:2};
 (BOOKS["scr-hecht"]||[]).forEach(function(d,i){
  var k=(KINDS["scr-hecht"]||[])[i];
  if(fixed[k])d.fix=1;
  if(typeof decs[k]==="number")d.dec=decs[k];
  if(k==="poynting")d.a=0.001327;
  if(k==="radpressure")d.a=0.003336;
  if(k==="photonflux")d.a=2.768;
  if(k==="hologram")d.a=3164.6;
 });
})();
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
var SERWAY_EXTRA={"0-0":["إثبات أن كتلة القضيب المنتظم تتناسب مع طوله واستخراج كثافته الخطية λ من ميل الرسم، والتحقق من تجانس الأبعاد في العلاقة m = λL.","Measure a uniform rod mass against its length and extract linear density λ from the slope.","قضيب منتظم قابل للقص أو قضبان بأطوال مختلفة، مسطرة مترية، ميزان ذو كفتين أو ميزان رقمي.","Uniform rod or rods of different lengths, metre ruler, balance.","قِس طول كل قضيب بالمسطرة ثم كتلته بالميزان، وكرر عند ستة أطوال متباعدة، ثم ارسم m ضد L واستخرج الميل.","Measure each rod's length with the ruler and its mass on the balance at six well-spread lengths, plot m against L and take the slope.","تأكد أن القضيب منتظم السمك، وصفّر الميزان قبل كل قياس، واقرأ المسطرة بعين عمودية عليها.","Check the rod is uniform, zero the balance before each weighing, and read the ruler with your eye perpendicular to it.","الكثافة الخطية للقضيب λ = {v} kg/m، والعلاقة خطية كما يتنبأ التحليل البُعدي؛ والقيمة الثانية، كتلة قضيب 2 m، هي {v2} kg.","The rod's linear density is λ = {v} kg/m, and the relation is linear as dimensional analysis predicts; the second value, mass of a 2 m rod, is {v2} kg.","none","الكثافة الخطية λ","Linear density λ","kg/m","x2","كتلة قضيب 2 m","Mass of a 2 m rod","kg"],"0-1":["معايرة مسطرة بها خطأ كسب: مقارنة قراءتها بالطول الحقيقي واستخراج عامل المعايرة k، وتقدير عدم اليقين من أصغر تدريج.","Calibrate a ruler with gain error and extract calibration factor k from measured against true length.","قدمة ذات ورنية كمرجع، مسطرة مدرجة، قضبان قياس بأطوال معلومة.","Vernier caliper as reference, graduated ruler, gauge rods of known length.","ضع كل قضيب معلوم الطول على المسطرة واقرأ الطول المقاس، عند ستة أطوال، ثم ارسم المقاس ضد الحقيقي؛ الميل هو k.","Place each known-length rod on the ruler and read the measured length at six lengths; plot measured against true, the slope is k.","حاذِ صفر المسطرة مع طرف القضيب، ولاحظ أن خطأ الكسب نسبة ثابتة لا مقدار ثابت.","Align the ruler zero with the rod end; a gain error is a fixed fraction, not a fixed offset.","عامل معايرة المسطرة k = {v}، أي أنها تقرأ نسبة ثابتة من الطول الحقيقي ويجب تصحيح قراءاتها به؛ والقيمة الثانية، القراءة عند 100 mm، هي {v2} mm.","The ruler calibration factor is k = {v}: it reads a fixed fraction of the true length and its readings must be corrected by it; the second value, reading at 100 mm, is {v2} mm.","none","معامل المعايرة k","Calibration factor k","","x100","القراءة عند 100 mm","Reading at 100 mm","mm"],"0-2":["التحقق عمليًا من جمع متجهين متعامدين بفيثاغورس: رسم R² ضد Fx² فيعطي خطًا ميله واحد ومقطعه Fy².","Verify Pythagoras for perpendicular vectors: plot R² against Fx² to get a line of slope one and intercept Fy².","منضدة قوى أو بكرات وأثقال، ميزان زنبركي، منقلة، خيوط.","Force table or pulleys with weights, spring balance, protractor, strings.","ثبّت Fy وغيّر Fx عند ست قيم، وقِس المحصلة R في كل مرة، ثم ارسم R² ضد Fx².","Fix Fy, vary Fx over six values, measure the resultant R each time, then plot R² against Fx².","تأكد أن المركبتين متعامدتان فعلًا، وأن البكرات حرة الحركة بلا احتكاك مؤثر.","Make sure the components are truly perpendicular and the pulleys run freely.","الميل قريب من الواحد كما تتنبأ فيثاغورس، ومن مقطع الرسم Fy = {v} N؛ والقيمة الثانية، مربع المركبة Fy²، هي {v2} N².","The slope is near one as Pythagoras predicts, and from the intercept Fy = {v} N; the second value, squared component fy², is {v2} N².","sqrtInter","المركبة الثابتة Fy","Fixed component Fy","N","fySq","مربع المركبة Fy²","Squared component Fy²","N²"],"0-3":["قياس الضرب القياسي لمتجهين بدلالة الزاوية بينهما واستخراج حاصل مقداريهما |A||B| من ميل رسم A·B ضد cosθ.","Measure the dot product of two vectors against the angle between them and extract |A||B| from the slope of A·B against cosθ.","منضدة قوى، ميزانا زنبرك، منقلة كبيرة.","Force table, two spring balances, large protractor.","ثبّت مقداري المتجهين وغيّر الزاوية بينهما عند ست قيم، وسجّل الضرب القياسي، ثم ارسمه ضد cosθ.","Fix both magnitudes, vary the angle over six values, record the dot product, then plot it against cosθ.","اقرأ الزاوية من اتجاه المتجهين لا من امتدادهما، ولاحظ انعدام الضرب عند 90 درجة.","Read the angle between the vector directions, and note the product vanishing at 90 degrees.","حاصل مقداري المتجهين |A||B| = {v} N·m، والضرب القياسي يتبع cosθ تمامًا؛ والقيمة الثانية، الضرب القياسي عند 60°، هي {v2} N·m.","The product of magnitudes is |A||B| = {v} N·m, and the dot product follows cosθ exactly; the second value, dot product at 60°, is {v2} N·m.","none","حاصل |A||B|","Product |A||B|","N·m","halfSlope","الضرب القياسي عند 60°","Dot product at 60°","N·m"],"1-0":["دراسة حركة منتظمة على مسار هوائي: قياس الموضع بدلالة الزمن واستخراج السرعة من ميل رسم x ضد t.","Study uniform motion on an air track: measure position against time and extract the velocity from the slope of x against t.","مسار هوائي وعربة، بوابات ضوئية ومؤقّت، مسطرة على المسار.","Air track and glider, photogates and timer, ruler along the track.","ادفع العربة دفعة خفيفة وسجّل موضعها عند ستة أزمنة، ثم ارسم x ضد t؛ الميل هو السرعة والمقطع هو الموضع الابتدائي.","Give the glider a gentle push, record its position at six times, then plot x against t; slope is velocity, intercept the starting position.","سوِّ المسار أفقيًا حتى لا تتسارع العربة، ولا تدفعها أثناء القياس.","Level the track so the glider does not accelerate, and do not push it during measurement.","سرعة العربة v = {v} m/s ثابتة، فالحركة منتظمة والإزاحة تتناسب مع الزمن؛ والقيمة الثانية، الموضع عند 10 s، هي {v2} m.","The glider velocity is v = {v} m/s, constant: the motion is uniform and displacement is proportional to time; the second value, position at 10 s, is {v2} m.","none","السرعة v","Velocity v","m/s","x10","الموضع عند 10 s","Position at 10 s","m"],"1-1":["قياس عجلة عربة تنطلق من السكون: رسم الإزاحة ضد مربع الزمن فيعطي خطًا مستقيمًا ميله نصف العجلة.","Measure the acceleration of a cart starting from rest: displacement against time squared gives a straight line of slope a/2.","مسار مائل أو عربة بخيط وثقل، بوابات ضوئية، مسطرة.","Inclined track or cart with string and weight, photogates, ruler.","أطلق العربة من السكون وسجّل إزاحتها عند ستة أزمنة، ثم ارسم x ضد t² واستخرج العجلة من ضعف الميل.","Release the cart from rest, record displacement at six times, plot x against t² and double the slope for the acceleration.","تأكد أن الانطلاق من السكون فعلًا، وأن قوة الشد ثابتة طوال الحركة.","Ensure the start is truly from rest and the pulling force stays constant.","عجلة العربة a = {v} m/s²، والإزاحة تتناسب مع مربع الزمن كما تقول معادلات الحركة؛ والقيمة الثانية، نصف العجلة a/2، هي {v2} m/s².","The cart acceleration is a = {v} m/s², and displacement grows with time squared as the equations of motion state; the second value, half acceleration a/2, is {v2} m/s².","dbl","العجلة a","Acceleration a","m/s²","slope","نصف العجلة a/2","Half acceleration a/2","m/s²"],"1-2":["قياس عجلة الجاذبية g بسقوط حر: رسم مربع زمن السقوط ضد الارتفاع فيعطي خطًا ميله 2/g.","Measure g by free fall: fall time squared against height gives a line of slope 2/g.","كرة معدنية، مصيدة سقوط وبوابة ضوئية أو ساعة إيقاف، مسطرة مترية، حامل.","Metal ball, drop trap with photogate or stopwatch, metre ruler, stand.","أسقط الكرة من ستة ارتفاعات متباعدة وسجّل زمن السقوط في كل مرة، ثم ارسم t² ضد h واستخرج g.","Drop the ball from six well-spread heights, record the fall time each time, plot t² against h and extract g.","أطلق الكرة دون دفع، وقِس الارتفاع من أسفل الكرة إلى سطح المصيدة.","Release without pushing, and measure height from the ball's underside to the trap surface.","عجلة الجاذبية المستخرجة g = {v} m/s²، قارنها بالقيمة القياسية 9.81 m/s² واحسب خطأك؛ والقيمة الثانية، الميل 2/g، هي {v2} s²/m.","The extracted g = {v} m/s²; compare with the standard 9.81 m/s² and state your error; the second value, slope 2/g, is {v2} s²/m.","inv2","عجلة الجاذبية g","Gravitational acceleration g","m/s²","slope","الميل 2/g","Slope 2/g","s²/m"],"1-3":["دراسة حركة المقذوف عند زاوية إطلاق 45 درجة: قياس المدى بدلالة سرعة الإطلاق واستخراج g من ميل رسم R ضد v².","Study projectile motion at 45 degrees: measure range against launch speed and extract g from the slope of R against v².","قاذف زنبركي بزاوية قابلة للضبط، بوابتا قياس سرعة، شريط قياس، ورق كربون على الأرض.","Spring launcher with adjustable angle, two speed photogates, measuring tape, carbon paper on the floor.","اضبط الزاوية على 45 درجة وأطلق الكرة عند ست سرعات، وسجّل المدى في كل مرة، ثم ارسم R ضد v².","Set the angle to 45 degrees, launch at six speeds, record the range each time, then plot R against v².","ثبّت ارتفاع فوهة القاذف وقِس المدى من أسفلها، وكرر كل إطلاق للتأكد من موضع السقوط.","Keep the muzzle height fixed, measure range from below it, and repeat each launch to confirm the landing spot.","من ميل الرسم g = {v} m/s²، والمدى يتناسب مع مربع سرعة الإطلاق عند زاوية ثابتة؛ والقيمة الثانية، الميل 1/g، هي {v2} s²/m.","From the slope, g = {v} m/s², and range is proportional to launch speed squared at fixed angle; the second value, slope 1/g, is {v2} s²/m.","inv","عجلة الجاذبية g","Gravitational acceleration g","m/s²","slope","الميل 1/g","Slope 1/g","s²/m"],"2-0":["التحقق من قانون نيوتن الثاني: قياس عجلة عربة بدلالة القوة المحصلة واستخراج كتلتها من مقلوب ميل رسم a ضد F.","Verify Newton second law: measure acceleration against net force and extract mass from the inverse slope.","مسار هوائي وعربة، خيط وبكرة وأثقال معلقة، بوابات ضوئية، ميزان.","Air track and glider, string, pulley and hanging weights, photogates, balance.","غيّر الثقل المعلق عند ست قيم للقوة وسجّل العجلة في كل مرة مع ثبات كتلة العربة، ثم ارسم a ضد F.","Vary the hanging weight over six forces, record acceleration each time with the glider mass fixed, then plot a against F.","عوّض الاحتكاك بإمالة خفيفة للمسار، وانقل الأثقال بين العربة والحامل حتى تبقى الكتلة الكلية ثابتة.","Compensate friction with a slight track tilt, and transfer weights between glider and hanger so total mass stays constant.","كتلة العربة من مقلوب الميل m = {v} kg، والعجلة تتناسب طرديًا مع القوة المحصلة؛ والقيمة الثانية، الميل 1/m، هي {v2} 1/kg.","The glider mass from the inverse slope is m = {v} kg, and acceleration is proportional to net force; the second value, slope 1/m, is {v2} 1/kg.","inv","كتلة العربة m","Glider mass m","kg","slope","الميل 1/m","Slope 1/m","1/kg"],"2-1":["التحقق من قانون نيوتن الثالث: قياس قوة الفعل ورد الفعل بين جسمين وإثبات تساويهما مقدارًا وتضادهما اتجاهًا.","Verify Newton's third law: measure action and reaction between two bodies and show they are equal and opposite.","عربتان على مسار، ميزانا زنبرك أو حسّاسا قوة، مصدّ زنبركي.","Two carts on a track, two spring balances or force sensors, spring bumper.","ادفع العربة الأولى بقوى مختلفة عند ست قيم وسجّل قراءة كل حسّاس، ثم ارسم رد الفعل ضد الفعل.","Push the first cart with six different forces, record both sensor readings, then plot reaction against action.","صفّر الحسّاسين قبل الدفع، وادفع ببطء حتى تكون القراءة مستقرة.","Zero both sensors before pushing, and push slowly for a steady reading.","نسبة رد الفعل إلى الفعل = {v}، أي قوتان متساويتان ومتضادتان كما يقول القانون الثالث؛ والقيمة الثانية، رد الفعل عند دفع 10 N، هي {v2} N.","The reaction-to-action ratio is {v}: equal and opposite forces, as the third law states; the second value, reaction at 10 n push, is {v2} N.","none","نسبة رد الفعل إلى الفعل","Reaction-to-action ratio","","x10","رد الفعل عند دفع 10 N","Reaction at 10 N push","N"],"2-2":["قياس معامل الاحتكاك الحركي بين سطحين: رسم قوة الاحتكاك ضد القوة العمودية فيعطي خطًا ميله μk.","Measure the kinetic friction coefficient between two surfaces: friction force against normal force gives a line of slope μk.","قالب خشبي، ميزان زنبركي، أثقال إضافية، سطح أفقي.","Wooden block, spring balance, extra weights, horizontal surface.","اسحب القالب بسرعة ثابتة وسجّل قوة الشد عند ست قيم للحمل، ثم ارسم fk ضد N.","Pull the block at constant speed, record the pull at six loads, then plot fk against N.","اسحب أفقيًا وبسرعة ثابتة حتى تساوي قوة الشد الاحتكاك، ولا تخلط بين الاحتكاك الساكن والحركي.","Pull horizontally at constant speed so pull equals friction, and do not confuse static with kinetic friction.","معامل الاحتكاك الحركي μk = {v}، وقوة الاحتكاك تتناسب مع القوة العمودية لا مع مساحة التلامس؛ والقيمة الثانية، الاحتكاك عند قوة عمودية 10 N، هي {v2} N.","The kinetic friction coefficient is μk = {v}, and friction is proportional to the normal force, not the contact area; the second value, friction at 10 n normal force, is {v2} N.","none","معامل الاحتكاك الحركي μk","Kinetic friction coefficient μk","","x10","الاحتكاك عند قوة عمودية 10 N","Friction at 10 N normal force","N"],"2-3":["التحقق من قاعدة أرشميدس: قياس قوة الطفو بدلالة الحجم المغمور واستخراج كثافة السائل من الميل.","Verify Archimedes' principle: measure buoyant force against immersed volume and extract the liquid density from the slope.","مخبار مدرج به ماء، جسم قابل للغمر بأحجام مختلفة، ميزان زنبركي، خيط.","Graduated cylinder with water, immersible body, spring balance, string.","اغمر الجسم عند ستة أحجام مغمورة وسجّل نقص الوزن الظاهري وهو قوة الطفو، ثم ارسم Fb ضد V.","Immerse the body to six immersed volumes, record the apparent weight loss as the buoyant force, then plot Fb against V.","لا تدع الجسم يلامس قاع المخبار أو جداره، وانتظر سكون سطح الماء قبل القراءة.","Keep the body off the cylinder bottom and walls, and wait for the water surface to settle before reading.","كثافة السائل من الميل ρ = {v} kg/m³، وقوة الطفو تساوي وزن السائل المزاح؛ والقيمة الثانية، الميل ρg، هي {v2} N/m³.","The liquid density from the slope is ρ = {v} kg/m³, and buoyancy equals the weight of displaced liquid; the second value, slope ρg, is {v2} N/m³.","rho","كثافة السائل ρ","Liquid density ρ","kg/m³","slope","الميل ρg","Slope ρg","N/m³"],"3-0":["قياس الشغل المبذول بقوة ثابتة بدلالة الإزاحة واستخراج القوة من ميل رسم W ضد d، وربطه بنظرية الشغل والطاقة.","Measure work done by a constant force against displacement and extract the force from the slope of W against d.","عربة على مسار، ميزان زنبركي أو حسّاس قوة، مسطرة، بوابات سرعة.","Cart on a track, spring balance or force sensor, ruler, speed gates.","اسحب العربة بقوة ثابتة وسجّل الشغل عند ست إزاحات، ثم ارسم W ضد d؛ الميل هو القوة.","Pull the cart with a constant force, record work at six displacements, then plot W against d; the slope is the force.","حافظ على اتجاه القوة موازيًا للإزاحة، فالشغل هو مركبة القوة في اتجاه الحركة فقط.","Keep the force parallel to the displacement: only that component does work.","القوة الثابتة F = {v} N، والشغل يتراكم خطيًا مع الإزاحة ويظهر كزيادة في طاقة الحركة؛ والقيمة الثانية، الشغل عند إزاحة 2 m، هي {v2} J.","The constant force is F = {v} N, and work accumulates linearly with displacement as kinetic energy gain; the second value, work at 2 m displacement, is {v2} J.","none","القوة F","Force F","N","x2","الشغل عند إزاحة 2 m","Work at 2 m displacement","J"],"3-1":["دراسة طاقة الوضع الجاذبية: قياسها بدلالة الارتفاع واستخراج وزن الجسم من ميل رسم U ضد h.","Study gravitational potential energy: measure it against height and extract the weight from the slope of U against h.","كتلة معلومة، حامل ومسطرة رأسية، ميزان، وسادة سقوط أو حسّاس طاقة.","Known mass, stand with vertical ruler, balance, drop pad or energy sensor.","ارفع الكتلة إلى ستة ارتفاعات وسجّل طاقة وضعها في كل مرة، ثم ارسم U ضد h.","Raise the mass to six heights, record its potential energy each time, then plot U against h.","اختر مستوى إسناد واحدًا لقياس الارتفاعات كلها، وقِس من مركز الكتلة.","Use one reference level for all heights, measured to the centre of the mass.","وزن الجسم mg = {v} N ومنه كتلته m = {v2} kg، وطاقة الوضع تتناسب مع الارتفاع.","The weight is mg = {v} N, giving mass m = {v2} kg, and potential energy is proportional to height.","slope","وزن الجسم mg","Weight mg","N","divg","كتلة الجسم m","Mass m","kg"],"3-2":["قياس قدرة محرك صغير: تسجيل الطاقة المسلمة بدلالة الزمن واستخراج القدرة من ميل رسم E ضد t.","Measure a small motor's power: record delivered energy against time and extract power from the slope of E against t.","محرك صغير يرفع ثقلًا أو يسخّن ماء، عدّاد طاقة أو فولتميتر وأميتر، ساعة إيقاف.","Small motor lifting a weight or heating water, energy meter or voltmeter and ammeter, stopwatch.","شغّل المحرك وسجّل الطاقة المسلمة عند ستة أزمنة، ثم ارسم E ضد t؛ الميل هو القدرة.","Run the motor, record delivered energy at six times, then plot E against t; the slope is the power.","انتظر استقرار سرعة المحرك قبل بدء التوقيت، فقدرة البدء عابرة.","Wait for the motor speed to settle before timing; starting power is transient.","قدرة المحرك P = {v} W، والطاقة المسلمة تتراكم بمعدل ثابت؛ والقيمة الثانية، الطاقة عند 10 s، هي {v2} J.","The motor power is P = {v} W, with energy delivered at a constant rate; the second value, energy at 10 s, is {v2} J.","none","القدرة P","Power P","W","x10","الطاقة عند 10 s","Energy at 10 s","J"],"3-3":["التحقق من نظرية الدفع وكمية الحركة: قياس تغير كمية حركة عربة بدلالة الدفع المؤثر عليها.","Verify the impulse-momentum theorem: measure a cart's momentum change against the impulse applied to it.","مسار وعربة، حسّاس قوة، بوابات سرعة، مصدّ زنبركي.","Track and cart, force sensor, speed gates, spring bumper.","اصدم العربة بدفعات مختلفة عند ست قيم وسجّل تغير كمية حركتها، ثم ارسم Δp ضد J.","Strike the cart with six different impulses, record its momentum change, then plot Δp against J.","قِس السرعة قبل الصدمة وبعدها مباشرة حتى لا يتدخل الاحتكاك.","Measure speed just before and just after impact so friction does not interfere.","نسبة Δp إلى J = {v}، أي الدفع يساوي تغير كمية الحركة تمامًا؛ والقيمة الثانية، تغير الزخم عند دفع 2 N·s، هي {v2} kg·m/s.","The ratio Δp/J = {v}: impulse equals the momentum change exactly; the second value, momentum change at 2 n·s impulse, is {v2} kg·m/s.","none","النسبة Δp/J","Ratio Δp/J","","x2","تغير الزخم عند دفع 2 N·s","Momentum change at 2 N·s impulse","kg·m/s"],"4-0":["دراسة الحركة الدورانية المنتظمة: قياس الزاوية المقطوعة بدلالة الزمن واستخراج السرعة الزاوية من الميل.","Study uniform rotation: measure angle turned against time and extract angular velocity from the slope.","قرص دوّار أو منضدة دوارة، علامة على الحافة، مؤقّت وبوابة ضوئية، منقلة دائرية.","Rotating disk or turntable, rim marker, timer and photogate, circular protractor.","دوّر القرص بسرعة ثابتة وسجّل الزاوية المقطوعة عند ستة أزمنة، ثم ارسم θ ضد t.","Spin the disk at constant speed, record angle turned at six times, then plot θ against t.","انتظر ثبات السرعة قبل القياس، وعدّ اللفات الكاملة مضافًا إليها الكسر الأخير.","Wait for steady speed before measuring, counting whole turns plus the final fraction.","السرعة الزاوية ω = {v} rad/s ثابتة، فالزاوية المقطوعة تتناسب مع الزمن؛ والقيمة الثانية، الزاوية عند 10 s، هي {v2} rad.","The angular velocity is ω = {v} rad/s, constant, so angle turned is proportional to time; the second value, angle at 10 s, is {v2} rad.","none","السرعة الزاوية ω","Angular velocity ω","rad/s","x10","الزاوية عند 10 s","Angle at 10 s","rad"],"4-1":["قياس عزم قصور قرص دوّار من طاقة حركته الدورانية: رسم K ضد ω² فيعطي خطًا ميله نصف عزم القصور.","Measure a disk's moment of inertia from its rotational kinetic energy: K against ω² gives a line of slope I/2.","قرص دوّار على محور، حسّاس سرعة زاوية، مصدر طاقة أو ثقل ساقط لقياس الطاقة.","Disk on an axle, angular speed sensor, falling weight to meter the energy input.","دوّر القرص عند ست سرعات زاوية وسجّل طاقة حركته الدورانية في كل مرة، ثم ارسم K ضد ω².","Spin the disk at six angular speeds, record its rotational kinetic energy each time, then plot K against ω².","قلّل احتكاك المحور بالتزييت، وقِس السرعة فور انتهاء إمداد الطاقة.","Minimise axle friction and measure speed immediately after the energy input ends.","عزم قصور القرص I = {v} kg·m²، وطاقة الحركة الدورانية تتناسب مع مربع السرعة الزاوية؛ والقيمة الثانية، نصف عزم القصور I/2، هي {v2} kg·m².","The disk moment of inertia is I = {v} kg·m², and rotational energy grows with angular speed squared; the second value, half moment of inertia i/2, is {v2} kg·m².","dbl","عزم القصور I","Moment of inertia I","kg·m²","slope","نصف عزم القصور I/2","Half moment of inertia I/2","kg·m²"],"4-2":["التحقق من قانون نيوتن الثاني للدوران: قياس العجلة الزاوية بدلالة العزم واستخراج عزم القصور من مقلوب الميل.","Verify Newton's second law for rotation: angular acceleration against torque, with moment of inertia from the inverse slope.","قرص دوّار، خيط ملفوف على محور وأثقال معلقة، بوابة ضوئية، مسطرة لقياس نصف قطر المحور.","Rotating disk, string wound on the axle with hanging weights, photogate, ruler for axle radius.","غيّر الثقل المعلق عند ست قيم للعزم وسجّل العجلة الزاوية، ثم ارسم α ضد τ.","Vary the hanging weight over six torques, record angular acceleration, then plot α against τ.","اجعل الخيط مماسيًا للمحور حتى يكون العزم F في r كاملًا، وابدأ من السكون كل مرة.","Keep the string tangent to the axle so torque is fully F times r, and start from rest each time.","عزم قصور القرص I = {v} kg·m²، والعجلة الزاوية تتناسب مع العزم المحصل؛ والقيمة الثانية، الميل 1/I، هي {v2} 1/(kg·m²).","The disk moment of inertia is I = {v} kg·m², and angular acceleration is proportional to net torque; the second value, slope 1/i, is {v2} 1/(kg·m²).","inv","عزم القصور I","Moment of inertia I","kg·m²","slope","الميل 1/I","Slope 1/I","1/(kg·m²)"],"4-3":["إثبات حفظ كمية الحركة الزاوية: تغيير عزم القصور أثناء الدوران وقياس السرعة الزاوية، فيبقى حاصل ضربهما ثابتًا.","Show conservation of angular momentum: change the moment of inertia while spinning and measure angular speed; their product stays constant.","منضدة دوارة، كتلتان منزلقتان على قضيب، حسّاس سرعة زاوية.","Turntable, two sliding masses on a rod, angular speed sensor.","حرّك الكتلتين إلى ستة أوضاع تعطي قيمًا مختلفة لعزم القصور وسجّل السرعة الزاوية، ثم ارسم ω ضد 1/I.","Move the masses to six positions giving different moments of inertia, record angular speed, then plot ω against 1/I.","حرّك الكتلتين بتماثل حول المحور حتى لا يهتز القرص، وقِس بسرعة قبل أن يبطئه الاحتكاك.","Move both masses symmetrically so the disk does not wobble, and measure quickly before friction slows it.","كمية الحركة الزاوية المحفوظة L = {v} kg·m²/s، فكلما قلّ عزم القصور زادت السرعة الزاوية؛ والقيمة الثانية، السرعة الزاوية عند I=0.1، هي {v2} rad/s.","The conserved angular momentum is L = {v} kg·m²/s: smaller inertia, faster spin; the second value, angular speed at i=0.1, is {v2} rad/s.","none","الزخم الزاوي L","Angular momentum L","kg·m²/s","x10","السرعة الزاوية عند I=0.1","Angular speed at I=0.1","rad/s"],"5-0":["قياس g بالبندول البسيط: رسم مربع الزمن الدوري ضد طول الخيط فيعطي خطًا ميله 4π²/g.","Measure g with a simple pendulum: period squared against string length gives a line of slope 4π²/g.","كرة معدنية صغيرة، خيط رفيع، حامل، مسطرة، ساعة إيقاف أو بوابة ضوئية، منقلة.","Small metal bob, fine string, stand, ruler, stopwatch or photogate, protractor.","غيّر طول الخيط عند ست قيم، وقِس زمن عشرين ذبذبة في كل مرة لتحصل على الزمن الدوري، ثم ارسم T² ضد L.","Vary the string length over six values, time twenty swings each time for the period, then plot T² against L.","أبقِ سعة الذبذبة صغيرة أقل من عشر درجات، وقِس الطول حتى مركز الكرة.","Keep the swing amplitude under ten degrees, and measure length to the bob's centre.","من ميل الرسم g = {v} m/s²، والزمن الدوري يعتمد على الطول وحده لا على كتلة الكرة؛ والقيمة الثانية، الميل 4π²/g، هي {v2} s²/m.","From the slope, g = {v} m/s², and the period depends on length alone, not the bob mass; the second value, slope 4π²/g, is {v2} s²/m.","gpend","عجلة الجاذبية g","Gravitational acceleration g","m/s²","slope","الميل 4π²/g","Slope 4π²/g","s²/m"],"5-1":["دراسة سرعة الموجة على وتر مشدود: قياس مربع السرعة بدلالة قوة الشد واستخراج الكثافة الخطية للوتر.","Study wave speed on a stretched string: speed squared against tension gives the string's linear density.","وتر أو سلك رفيع، بكرة وأثقال للشد، هزّاز أو نبضات يدوية، مسطرة وساعة إيقاف.","String or thin wire, pulley and weights for tension, vibrator or hand pulses, ruler and stopwatch.","غيّر قوة الشد عند ست قيم وقِس سرعة النبضة على الوتر في كل مرة، ثم ارسم v² ضد T.","Vary the tension over six values, measure pulse speed on the string each time, then plot v² against T.","قِس طول الوتر المشدود فقط بين نقطتي التثبيت، وشدّ بلا التواء.","Measure only the stretched length between the fixed points, with no twisting.","الكثافة الخطية للوتر μ = {v} kg/m، وسرعة الموجة تزيد مع جذر قوة الشد؛ والقيمة الثانية، الميل 1/μ، هي {v2} m/kg.","The string linear density is μ = {v} kg/m, and wave speed grows with the square root of tension; the second value, slope 1/μ, is {v2} m/kg.","inv","الكثافة الخطية μ","Linear density μ","kg/m","slope","الميل 1/μ","Slope 1/μ","m/kg"],"5-2":["دراسة الموجات الموقوفة على وتر: قياس تردد الرنين بدلالة رقم التوافقية واستخراج التردد الأساسي.","Study standing waves on a string: resonant frequency against harmonic number gives the fundamental frequency.","وتر مشدود بين مثبتين، هزّاز بتردد متغير أو مولد إشارة ومكبر، مسطرة.","String fixed at both ends, variable-frequency vibrator or signal generator, ruler.","ارفع التردد ببطء حتى تظهر كل توافقية من الأولى إلى السابعة وسجّل ترددها، ثم ارسم fn ضد n.","Raise the frequency slowly until each harmonic from first to seventh appears, record its frequency, then plot fn against n.","تأكد من عدّ البطون لا العقد، وانتظر استقرار النمط قبل تسجيل التردد.","Count antinodes, not nodes, and wait for the pattern to stabilise before recording.","التردد الأساسي للوتر f1 = {v} Hz، وترددات التوافقيات مضاعفات صحيحة له؛ والقيمة الثانية، التوافقية الخامسة f5، هي {v2} Hz.","The string fundamental is f1 = {v} Hz, and harmonics are its integer multiples; the second value, fifth harmonic f5, is {v2} Hz.","none","التردد الأساسي f1","Fundamental frequency f1","Hz","x5","التوافقية الخامسة f5","Fifth harmonic f5","Hz"],"5-3":["قياس سرعة الصوت في الهواء بأنبوب الرنين: قياس الطول الموجي بدلالة مقلوب التردد فيعطي الميل سرعة الصوت.","Measure the speed of sound in air with a resonance tube: wavelength against inverse frequency gives the sound speed as slope.","أنبوب رنين بمكبس أو ماء، شوكات رنانة أو مولد تردد وسماعة، مسطرة.","Resonance tube with piston or water, tuning forks or frequency generator with speaker, ruler.","عند ستة ترددات حرّك المكبس حتى يشتد الصوت وسجّل الطول الموجي، ثم ارسم λ ضد 1/f.","At six frequencies move the piston until the sound peaks, record the wavelength, then plot λ against 1/f.","اقترب من موضع الرنين من الجهتين وخذ المتوسط، فذروة الشدة عريضة قليلًا.","Approach resonance from both sides and average; the loudness peak is slightly broad.","سرعة الصوت في هواء المعمل v = {v} m/s، قارنها بالقيمة القياسية عند درجة حرارة الغرفة؛ والقيمة الثانية، الطول الموجي عند 512 Hz، هي {v2} m.","The speed of sound in the lab air is v = {v} m/s; compare with the standard value at room temperature; the second value, wavelength at 512 hz, is {v2} m.","none","سرعة الصوت v","Sound speed v","m/s","lam512","الطول الموجي عند 512 Hz","Wavelength at 512 Hz","m"],"6-0":["التحقق من قانون أوم: قياس التيار بدلالة الجهد على مقاومة واستخراج قيمتها من مقلوب ميل رسم I ضد V.","Verify Ohm's law: current against voltage across a resistor, with its value from the inverse slope of I against V.","مصدر جهد متغير، مقاومة، أميتر وفولتميتر أو ملتيميتر، أسلاك توصيل.","Variable power supply, resistor, ammeter and voltmeter or multimeter, leads.","غيّر الجهد عند ست قيم وسجّل التيار في كل مرة، ثم ارسم I ضد V.","Vary the voltage over six values, record the current each time, then plot I against V.","لا ترفع الجهد حتى تسخن المقاومة فتتغير قيمتها، وافصل الدائرة بين القراءات.","Do not raise the voltage until the resistor heats and drifts; switch off between readings.","قيمة المقاومة R = {v} Ω، والتيار يتناسب طرديًا مع الجهد كما يقول قانون أوم؛ والقيمة الثانية، الموصلية 1/R، هي {v2} S.","The resistance is R = {v} Ω, and current is proportional to voltage as Ohm's law states; the second value, conductance 1/r, is {v2} S.","inv","المقاومة R","Resistance R","Ω","slope","الموصلية 1/R","Conductance 1/R","S"],"6-1":["دراسة توصيل المقاومات وقوانين كيرشوف: قياس التيار الرئيسي بدلالة جهد المصدر واستخراج المقاومة المكافئة للشبكة.","Study resistor networks and Kirchhoff's laws: main current against supply voltage gives the network equivalent resistance.","لوحة دوائر بمقاومات على التوالي والتوازي، مصدر جهد، أميتر وفولتميتر.","Circuit board with series-parallel resistors, power supply, ammeter and voltmeter.","غيّر جهد المصدر عند ست قيم وسجّل التيار الرئيسي، ثم ارسم I ضد V واستخرج المقاومة المكافئة.","Vary the supply voltage over six values, record the main current, plot I against V and extract the equivalent resistance.","تحقق أن مجموع التيارات عند أي عقدة صفر، وأن مجموع الجهود حول أي حلقة صفر.","Check that currents at any junction sum to zero, and voltages around any loop sum to zero.","المقاومة المكافئة للشبكة Req = {v} Ω، والشبكة كلها تتصرف كمقاومة واحدة أمام المصدر؛ والقيمة الثانية، الموصلية المكافئة 1/Req، هي {v2} S.","The network equivalent resistance is Req = {v} Ω: the whole network acts as one resistor to the supply; the second value, equivalent conductance 1/req, is {v2} S.","inv","المقاومة المكافئة Req","Equivalent resistance Req","Ω","slope","الموصلية المكافئة 1/Req","Equivalent conductance 1/Req","S"],"6-2":["قياس المجال المغناطيسي لملف بدلالة التيار المار فيه واستخراج ثابت الملف من ميل رسم B ضد I.","Measure a coil's magnetic field against its current and extract the coil constant from the slope of B against I.","ملف لولبي أو دائري، مصدر تيار، أميتر، حسّاس هول أو بوصلة صغيرة، مسطرة.","Solenoid or circular coil, current supply, ammeter, Hall sensor or small compass, ruler.","ثبّت حسّاس هول في مركز الملف وغيّر التيار عند ست قيم وسجّل المجال، ثم ارسم B ضد I.","Fix the Hall sensor at the coil centre, vary the current over six values, record the field, then plot B against I.","صفّر قراءة الحسّاس بعيدًا عن الملف لطرح مجال الأرض، ولا تحركه أثناء القياس.","Zero the sensor away from the coil to subtract Earth's field, and do not move it during measurement.","ثابت الملف k = {v} mT/A، والمجال يتناسب طرديًا مع التيار وينعكس بانعكاسه؛ والقيمة الثانية، المجال عند 2 A، هي {v2} mT.","The coil constant is k = {v} mT/A, and the field is proportional to current and reverses with it; the second value, field at 2 a, is {v2} mT.","none","ثابت الملف k","Coil constant k","mT/A","x2","المجال عند 2 A","Field at 2 A","mT"],"6-3":["التحقق من قانون فاراداي للحث: قياس القوة الدافعة المستحثة بدلالة معدل تغير الفيض واستخراج عدد لفات الملف.","Verify Faraday's law: induced EMF against rate of flux change gives the coil's number of turns.","ملفان متحدا المحور، مولد إشارة أو مغناطيس متحرك، فولتميتر حساس أو أوسيلوسكوب.","Two coaxial coils, signal generator or moving magnet, sensitive voltmeter or oscilloscope.","غيّر معدل تغير الفيض عند ست قيم وسجّل القوة الدافعة المستحثة، ثم ارسم ε ضد dΦ/dt.","Vary the flux change rate over six values, record the induced EMF, then plot ε against dΦ/dt.","تذكر أن الفيض الثابت لا يولّد شيئًا مهما كان كبيرًا؛ المعدل وحده هو المؤثر.","Remember a steady flux induces nothing however large; only its rate of change matters.","عدد لفات الملف N = {v} لفة، والقوة الدافعة المستحثة تتناسب مع معدل تغير الفيض؛ والقيمة الثانية، القوة الدافعة عند 10 mWb/s، هي {v2} V.","The coil has N = {v} turns, and induced EMF is proportional to the rate of flux change; the second value, emf at 10 mwb/s, is {v2} V.","turns","عدد اللفات N","Number of turns N","","x10","القوة الدافعة عند 10 mWb/s","EMF at 10 mWb/s","V"],"7-0":["دراسة تداخل الشق المزدوج: قياس البعد بين الهدب بدلالة مقلوب البعد بين الشقين واستخراج الطول الموجي للضوء.","Study double-slit interference: fringe spacing against inverse slit separation gives the light wavelength.","مصدر ضوء أحادي اللون أو ليزر، شريحة شق مزدوج قابلة للتبديل، شاشة، مسطرة، شريط قياس للمسافة.","Monochromatic source or laser, interchangeable double-slit slide, screen, ruler, tape for distance.","بدّل البعد بين الشقين عند ست قيم وقِس البعد بين هدبتين متتاليتين على الشاشة، ثم ارسم Δy ضد 1/d.","Change the slit separation over six values, measure fringe spacing on the screen, then plot Δy against 1/d.","قِس عرض عشر هدب واقسم على عشرة لتقليل خطأ القراءة، وثبّت بعد الشاشة عند متر واحد.","Measure ten fringes and divide by ten to cut reading error, keeping the screen one metre away.","الطول الموجي للضوء λ = {v} nm، وكلما تقارب الشقان اتسعت الهدب؛ والقيمة الثانية، الميل λL، هي {v2} mm².","The light wavelength is λ = {v} nm, and closer slits give wider fringes; the second value, slope λl, is {v2} mm².","lam","الطول الموجي λ","Wavelength λ","nm","slope","الميل λL","Slope λL","mm²"],"7-1":["دراسة التأثير الكهروضوئي: قياس جهد الإيقاف بدلالة تردد الضوء واستخراج ثابت بلانك من ميل الرسم.","Study the photoelectric effect: stopping potential against light frequency gives Planck's constant from the slope.","خلية كهروضوئية، مصادر ضوء بترددات معلومة أو مرشحات، فولتميتر حساس، مصدر جهد معاكس.","Photocell, light sources of known frequency or filters, sensitive voltmeter, retarding supply.","عند ستة ترددات ارفع الجهد المعاكس حتى ينعدم التيار وسجّل جهد الإيقاف، ثم ارسم V0 ضد f.","At six frequencies raise the retarding voltage until current stops, record the stopping potential, then plot V0 against f.","اعمل في إضاءة خافتة حتى لا يتسرب ضوء غريب إلى الخلية، وانتظر استقرار التيار.","Work in dim light so stray light does not reach the cell, and wait for the current to settle.","ثابت بلانك من الميل h = {v} ×10⁻³⁴ J·s، ومقطع الرسم يعطي دالة شغل المعدن؛ والقيمة الثانية، الميل h/e، هي {v2} V·s.","Planck's constant from the slope is h = {v} ×10⁻³⁴ J·s, and the intercept gives the metal work function; the second value, slope h/e, is {v2} V·s.","planck","ثابت بلانك h","Planck constant h","×10⁻³⁴ J·s","slope","الميل h/e","Slope h/e","V·s"],"7-2":["دراسة طيف الهيدروجين ونموذج بور: رسم طاقة الفوتون ضد 1/n² فيعطي خطًا ميله سالب طاقة ريدبرج.","Study the hydrogen spectrum and Bohr model: photon energy against 1/n² gives a line whose slope is minus the Rydberg energy.","أنبوب هيدروجين ومصدر جهد عالٍ، مطياف أو محزز حيود، مسطرة زوايا.","Hydrogen tube with high-voltage supply, spectrometer or diffraction grating, angle scale.","قِس طاقة فوتونات الانتقالات إلى المستوى الأول من ستة مستويات علوية، ثم ارسم E ضد 1/n².","Measure photon energies for transitions to the first level from six upper levels, then plot E against 1/n².","ميّز خطوط الهيدروجين عن خطوط الشوائب بلونها ومواضعها المعروفة.","Distinguish hydrogen lines from impurity lines by their known colours and positions.","طاقة ريدبرج R = {v} eV، وطاقات المستويات تتبع قانون 1/n² كما تنبأ بور؛ والقيمة الثانية، طاقة الفوتون عند n=∞، هي {v2} eV.","The Rydberg energy is R = {v} eV, and level energies follow the 1/n² law Bohr predicted; the second value, photon energy at n=∞, is {v2} eV.","neg","طاقة ريدبرج R","Rydberg energy R","eV","interVal","طاقة الفوتون عند n=∞","Photon energy at n=∞","eV"],"7-3":["محاكاة تجربة رذرفورد: عدّ جسيمات ألفا المتشتتة بدلالة زاوية التشتت والتحقق من قانون 1/sin⁴(θ/2).","Simulate Rutherford scattering: count scattered alpha particles against scattering angle and verify the 1/sin⁴(θ/2) law.","مصدر ألفا محاكى، رقاقة ذهب رقيقة، كاشف قابل للدوران حول الرقاقة، عدّاد.","Simulated alpha source, thin gold foil, detector rotatable around the foil, counter.","حرّك الكاشف إلى ست زوايا وسجّل معدل العد عند كل زاوية، ثم ارسم المعدل ضد 1/sin⁴(θ/2).","Move the detector to six angles, record the count rate at each, then plot rate against 1/sin⁴(θ/2).","لاحظ أن معظم الجسيمات تمر بلا انحراف، والقليل النادر يرتد، وهذه هي المفاجأة التاريخية.","Note most particles pass undeflected while a rare few rebound: the historic surprise.","ثابت التشتت = {v}، وتوزيع العد يتبع قانون رذرفورد الذي كشف نواة صغيرة كثيفة؛ والقيمة الثانية، العدّ عند sin(θ/2)=0.5، هي {v2} counts/min.","The scattering constant is {v}, and counts follow Rutherford's law that revealed the small dense nucleus; the second value, count rate at sin(θ/2)=0.5, is {v2} counts/min.","none","ثابت التشتت","Scattering constant","","x16","العدّ عند sin(θ/2)=0.5","Count rate at sin(θ/2)=0.5","counts/min"],"8-0":["قياس ضغط الماء عند أعماق مختلفة واستخراج ρg من الميل، والتحقق أن الضغط لا يعتمد على شكل الوعاء.","Measure water pressure at several depths and extract ρg from the slope, checking that pressure ignores vessel shape.","خزان ماء شفاف، حساس ضغط أو مانومتر، مسطرة مترية.","Transparent water tank, pressure sensor or manometer, metre ruler.","أنزل الحساس إلى كل عمق، انتظر استقرار القراءة، وسجّل الضغط القياسي عند ستة أعماق على الأقل.","Lower the sensor to each depth, let the reading settle, and record gauge pressure at six depths at least.","أخرج فقاعات الهواء من خرطوم الحساس، وقِس العمق من سطح الماء لا من قاع الخزان.","Purge air bubbles from the sensor hose and measure depth from the surface, not the tank bottom.","الميل المستخرج ρg = {v} Pa/m، ومنه كثافة الماء قريبة من 1000 kg/m³، والضغط عند نفس العمق واحد في كل الاتجاهات كما يقول باسكال؛ والقيمة الثانية، الميل ρg، هي {v2} kPa/m.","The extracted slope ρg = {v} Pa/m gives water density near 1000 kg/m³, and pressure at one depth is equal in all directions, as Pascal states; the second value, slope ρg, is {v2} kPa/m.","x1000","ρg","ρg","Pa/m","slope","الميل ρg","Slope ρg","kPa/m"],"8-1":["قياس فرق الضغط في أنبوب فنتوري عند سرعات مختلفة واستخراج كثافة السائل من ميل ΔP ضد v².","Measure the venturi pressure drop at several speeds and extract the fluid density from the slope of ΔP against v².","أنبوب فنتوري، مانومتر تفاضلي، مضخة ومقياس سرعة جريان.","Venturi tube, differential manometer, pump and flow-speed meter.","غيّر سرعة الجريان درجة درجة، وسجّل فرق الضغط عند ست سرعات متباعدة.","Step the flow speed and record the pressure drop at six well-spread speeds.","ثبّت ارتفاع الأنبوب أفقيًا حتى لا يدخل حد ρgh في فرق الضغط المقاس.","Keep the tube horizontal so the ρgh term does not enter the measured pressure drop.","من الميل كثافة السائل {v} g/cm³، أي ماء تقريبًا، وبرنولي يفسر رفع جناح الطائرة وشفط البخاخات؛ والقيمة الثانية، نصف الكثافة ½ρ، هي {v2} kPa·s²/m².","The slope gives fluid density {v} g/cm³, essentially water; Bernoulli explains wing lift and spray suction; the second value, half density ½ρ, is {v2} kPa·s²/m².","dbl","كثافة السائل ρ","Fluid density ρ","g/cm³","slope","نصف الكثافة ½ρ","Half density ½ρ","kPa·s²/m²"],"8-2":["تسخين 0.5 kg من الماء في مسعر واستخراج حرارتها النوعية من ميل Q ضد ΔT.","Heat 0.5 kg of water in a calorimeter and extract its specific heat from the slope of Q against ΔT.","مسعر معزول، سخان كهربي، ترمومتر، ميزان.","Insulated calorimeter, electric heater, thermometer, balance.","سخّن على درجات، وسجّل الحرارة المدخلة وارتفاع الحرارة عند ست نقاط.","Heat in steps and record input heat and temperature rise at six points.","قلّب الماء قبل كل قراءة واعزل المسعر، فالفقد الحراري يرفع الميل الظاهري.","Stir before each reading and insulate the calorimeter; heat loss inflates the apparent slope.","الحرارة النوعية المستخرجة {v} kJ/kg·°C لكتلة 0.5 kg، وهي قيمة الماء الشهيرة التي تجعل البحار منظّمًا لحرارة الأرض؛ والقيمة الثانية، السعة الحرارية mc، هي {v2} kJ/°C.","The extracted specific heat is {v} kJ/kg·°C for 0.5 kg, water's famous value that makes oceans Earth's climate regulator; the second value, heat capacity mc, is {v2} kJ/°C.","dbl","الحرارة النوعية c","Specific heat c","kJ/kg·°C","slope","السعة الحرارية mc","Heat capacity mc","kJ/°C"],"8-3":["قياس ضغط غاز محبوس عند درجات حرارة مختلفة واستخراج nR/V من الميل، تمهيدًا لحساب شغل المحرك الحراري.","Measure trapped-gas pressure at several temperatures and extract nR/V from the slope, groundwork for heat-engine work.","وعاء غاز ثابت الحجم، حمّام مائي، حساس ضغط وترمومتر.","Fixed-volume gas vessel, water bath, pressure sensor and thermometer.","غيّر حرارة الحمّام درجة درجة وانتظر الاتزان الحراري قبل تسجيل الضغط.","Step the bath temperature and wait for thermal equilibrium before recording pressure.","استخدم كلفن دائمًا، فالتناسب مع الصفر المطلق لا مع الصفر المئوي.","Always use kelvin: proportionality is to absolute zero, not to Celsius zero.","الميل nR/V = {v} Pa/K، وامتداد الخط يقطع الصفر عند الصفر المطلق، وهو أساس مقياس كلفن وكفاءة كارنو؛ والقيمة الثانية، الميل nR/V، هي {v2} kPa/K.","The slope nR/V = {v} Pa/K and the line extrapolates to absolute zero, the basis of the kelvin scale and Carnot efficiency; the second value, slope nr/v, is {v2} kPa/K.","x1000","nR/V","nR/V","Pa/K","slope","الميل nR/V","Slope nR/V","kPa/K"],"9-0":["قياس مفاعلة ملف عند ترددات مختلفة واستخراج حثه L من الميل، وتحديد تردد الرنين مع مكثف معلوم.","Measure a coil's reactance at several frequencies, extract its inductance L from the slope, and locate resonance with a known capacitor.","مولد إشارات، ملف، أميتر وفولتميتر متردد، مكثف معلوم.","Signal generator, coil, AC ammeter and voltmeter, known capacitor.","غيّر التردد درجة درجة، واحسب XL من نسبة الجهد إلى التيار عند ستة ترددات.","Step the frequency and compute XL from voltage over current at six frequencies.","مقاومة سلك الملف تضيف مركبة حقيقية، فقِسها بالتيار المستمر واطرح أثرها.","Coil wire resistance adds a real part; measure it with DC and correct for it.","حث الملف المستخرج {v} mH، وعند الرنين XL=XC فيبلغ التيار أقصاه، وهو مبدأ ضبط محطات الراديو؛ والقيمة الثانية، الميل 2πL، هي {v2} Ω/Hz.","The extracted inductance is {v} mH; at resonance XL=XC and current peaks, the principle of radio tuning; the second value, slope 2πl, is {v2} Ω/Hz.","div2pi_mH","الحث L","Inductance L","mH","slope","الميل 2πL","Slope 2πL","Ω/Hz"],"9-1":["قياس الطول الموجي لموجات راديو عند ترددات مختلفة واستخراج سرعة الضوء من ميل λ ضد 1/f.","Measure radio wavelength at several frequencies and extract the speed of light from the slope of λ against 1/f.","مولد موجات راديو، هوائي، مسطرة طويلة أو خط ليتشر.","Radio generator, antenna, long ruler or Lecher line.","غيّر التردد، وقِس المسافة بين عقدتين متتاليتين لمضاعفتها طولًا موجيًا كاملًا.","Step the frequency and measure node spacing, doubling it for a full wavelength.","أبعد الأجسام المعدنية عن الهوائي حتى لا تشوّه نمط الموجة الواقفة.","Keep metal objects away from the antenna so they do not distort the standing-wave pattern.","سرعة الضوء المستخرجة {v} km/s تقريبًا، وهي نفسها لكل الموجات الكهرومغناطيسية من الراديو إلى جاما؛ والقيمة الثانية، سرعة الضوء c، هي {v2} Mm/s.","The extracted light speed is about {v} km/s, the same for every electromagnetic wave from radio to gamma; the second value, speed of light c, is {v2} Mm/s.","x1000","سرعة الضوء c","Speed of light c","km/s","slope","سرعة الضوء c","Speed of light c","Mm/s"],"9-2":["عدّ الميونات الباقية مع الزمن واستخراج العدد الابتدائي، ومقارنة عمرها الساكن بزمن رحلتها من الغلاف الجوي.","Count surviving muons against time, extract the initial number, and compare their rest lifetime with the trip from the atmosphere.","كاشف ميونات، عداد نبضات، ساعة دقيقة.","Muon detector, pulse counter, precision timer.","سجّل عدد الميونات عند سبع لحظات متباعدة بعد لحظة الإنتاج.","Record the muon count at seven well-spread instants after production.","اطرح عدّ الخلفية الكونية قبل الرسم حتى لا ينحرف ذيل المنحنى.","Subtract cosmic background counts before plotting so the curve tail is not skewed.","العدد الابتدائي {v} ميون، وعمره الساكن 2.2 µs لا يكفي لعبور الغلاف الجوي إلا بتمدد الزمن النسبي؛ والقيمة الثانية، زمن نصف العمر، هي {v2} µs.","The initial count is {v} muons; their 2.2 µs rest life cannot cross the atmosphere without relativistic time dilation; the second value, half-life, is {v2} µs.","none","العدد الابتدائي N₀","Initial number N₀","","constHalf","زمن نصف العمر","Half-life","µs"],"9-3":["قياس نشاط عينة مشعة مع الزمن واستخراج نشاطها الابتدائي ونصف عمرها من المنحنى الأسي.","Measure a radioactive sample's activity against time and extract its initial activity and half-life from the exponential curve.","عداد جايجر، عينة مشعة آمنة، ساعة إيقاف.","Geiger counter, safe radioactive source, stopwatch.","قِس النشاط عند سبع لحظات، واطرح نشاط الخلفية من كل قراءة.","Measure activity at seven instants and subtract background from every reading.","ثبّت مسافة العينة عن العداد، فالنشاط المقاس يسقط مع مربع المسافة.","Fix the source-to-counter distance; measured activity falls with distance squared.","النشاط الابتدائي {v} Bq، ونصف العمر نحو 1.5 يوم، وهو أساس التأريخ بالكربون والطب النووي؛ والقيمة الثانية، زمن نصف العمر، هي {v2} day.","Initial activity is {v} Bq with half-life near 1.5 days, the basis of carbon dating and nuclear medicine; the second value, half-life, is {v2} day.","none","النشاط الابتدائي A₀","Initial activity A₀","","constHalf","زمن نصف العمر","Half-life","day"],"10-0":["ابنِ منضدة ميكانيكا بنفسك وقِس العجلة ضد قوة الدفع واستخرج الكتلة المتحركة الكلية.","Build your own mechanics bench, measure acceleration against drive force, and extract total moving mass.","خانات دفع وحمل وحساس، مسار هواء أو عجلة طيارة، بوابة ضوئية أو مشفر، ومقياس عجلة مدرج.","Drive, load and sensor slots, air track or flywheel, photogate or encoder, graduated acceleration scale.","ركّب دفعًا وحملًا وحساسًا داخل النطاق المعلن وافحص البناء، ثم غيّر قوة الدفع بالسحب واقرأ العجلة وسجلها بنفسك عند ست درجات على الأقل.","Build drive, load and sensor inside the published domain and check it, then drag drive force, read acceleration and record it yourself at six or more settings.","العجلة الطيارة لازمها مشفر، والعربة والكتلة لازمهم بوابة ضوئية أو حساس قوة. البناء بره النطاق بيترفض ومش بيتلعب بيه.","A flywheel needs an encoder; glider and block need a photogate or force sensor. Out-of-domain builds are refused, never faked.","الكتلة المتحركة الكلية {v} kg، والعجلة عند 7 N هي {v2} m/s²؛ نفس الميل مهما كان الدفع، لأن قانون نيوتن الثاني بيحكم كل بناء سليم.","Total moving mass is {v} kg and acceleration at 7 N is {v2} m/s²; the same slope whatever the drive, because Newton second law governs every valid build.","inv","الكتلة المتحركة الكلية m","Total moving mass m","kg","x7","العجلة عند 7 N","Acceleration at 7 N","m/s²"]};
var HECHT_EXTRA={"0-0":["قِس جيب زاوية الانكسار مقابل جيب زاوية السقوط واستخرج معامل انكسار الزجاج.","Measure sin(refraction) against sin(incidence) and extract the glass refractive index.","مصدر ضوء أحادي اللون، كتلة زجاج نصف دائرية، قرص زوايا مدرج، شاشة وكاشف.","Monochromatic source, semicircular glass block, graduated angle disk, screen and detector.","اضبط جيب زاوية السقوط على الدرجات المتباعدة، واقرأ جيب زاوية الانكسار من مؤشر الجهاز واكتبه بنفسك. كرر عند ست درجات على الأقل، وارسم العلاقة واستخرج الميل.","Set sin(incidence) at the well-spread settings, read sin(refraction) from the instrument needle and type it yourself. Repeat at six or more settings, plot the relation and extract the slope.","خلي الشعاع يمر بمركز الوجه المستوي حتى لا ينكسر عند السطح المنحني، وقِس الزوايا من العمودي لا من السطح، وتجنب زوايا السقوط القريبة من التسعين.","Keep the ray through the centre of the flat face so it does not bend at the curved surface, measure angles from the normal, and avoid grazing incidence.","معامل انكسار العينة n = {v}، وسرعة الضوء فيها تقريبًا {v2} km/s، وهي أقل من سرعته في الفراغ لأن الوسط أبطأ ضوئيًا.","The sample index is n = {v}, and light travels in it at about {v2} km/s, slower than in vacuum.","inv","معامل الانكسار n","Refractive index n","","cslope","سرعة الضوء في الوسط","Speed of light in the medium","km/s"],"0-1":["قياس معامل انكسار الوسط المحيط المجهول من علاقة جيب الزاوية الحرجة بمقلوب معامل انكسار العينة، والتحقق من شرط الانعكاس الكلي.","Measure the unknown surrounding index from sin(critical angle) against the reciprocal sample index, and verify the total-reflection condition.","كتلة نصف دائرية، خلايا سوائل أو عينات بمعاملات معلومة، مصدر ضوء وقرص زوايا.","Semicircular block, liquid cells or samples of known index, light source and angle disk.","لكل معامل انكسار معلوم للعينة، زوّد زاوية السقوط من الداخل حتى يرعى الشعاع المنكسر سطح الفصل، واقرأ جيب الزاوية الحرجة واكتبه بنفسك.","For each known sample index, increase the internal incidence angle until the refracted ray grazes the boundary, then read sin(critical angle) and type it yourself.","الانعكاس الكلي يشترط الانتقال من معامل أكبر إلى أصغر. حدد لحظة الرعي بدقة، ولا تعتبر اختفاء الشعاع وحده دليلًا كافيًا.","Total reflection requires going from higher to lower index. Identify the grazing moment carefully; disappearance alone is not enough.","معامل الوسط المحيط n2 = {v}. ولو كانت العينة بمعامل 1.50 فزاويتها الحرجة مع هذا الوسط {v2}°.","The surrounding index is n2 = {v}. For a sample of index 1.50, its critical angle against this medium is {v2}°.","slope","معامل الوسط المحيط n2","Surrounding index n2","","crit15","الزاوية الحرجة عند n1 = 1.50","Critical angle at n1 = 1.50","°"],"0-2":["قياس تشتت زجاج المنشور بصيغة كوشي من تغير زاوية الانحراف الأصغر مع مقلوب مربع الطول الموجي، واستخراج معامل كوشي B.","Measure prism-glass dispersion in Cauchy form from minimum deviation against reciprocal wavelength squared, extracting the Cauchy coefficient B.","مطياف منشور، مصدر أبيض ومرشحات ألوان معلومة، تلسكوب وورنية زوايا.","Prism spectrometer, white source with known colour filters, telescope and angle vernier.","لكل طول موجي، دوّر طاولة المنشور حتى يقف الانحراف عن النقصان ويبدأ يزيد، وسجل زاوية الانحراف الأصغر من المقياس. كرر عند ستة أطوال موجية على الأقل.","For each wavelength, turn the prism table until deviation stops falling and starts rising, then record the minimum deviation. Repeat at six or more wavelengths.","ثبت زاوية رأس المنشور وطريقة القياس لكل الألوان، واصطد قاع منحنى الانحراف من الاتجاهين حتى لا تخدعك خطوة الورنية.","Keep the prism apex and method fixed for every colour, and hunt the deviation minimum from both directions so the vernier step does not mislead you.","معامل كوشي للزجاج B = {v} µm²، والانحراف الأصغر المتوقع عند 550 nm هو {v2}°. الأزرق ينحرف أكثر من الأحمر لأن معامل الانكسار أكبر عند الأطوال الأقصر.","The glass Cauchy coefficient is B = {v} µm², and the expected minimum deviation at 550 nm is {v2}°. Blue deviates more than red because the index is larger at shorter wavelengths.","cauchy","معامل كوشي B","Cauchy coefficient B","µm²","dev550","الانحراف عند 550 nm","Deviation at 550 nm","°"],"0-3":["قِس نصف قطر بقعة الليف مقابل مسافة الشاشة واستخرج الفتحة العددية.","Measure fibre spot radius against screen distance and extract the numerical aperture.","ليف بصري متعدد الأنماط، مصدر ضوء، شاشة ومسطرة على سكة بصرية.","Multimode optical fibre, light source, screen and ruler on an optical rail.","حرّك الشاشة إلى أبعاد متباعدة عن طرف الليف، واقرأ نصف قطر بقعة الخرج من المقياس واكتبه بنفسك. ميل الرسم هو ظل أكبر زاوية خروج.","Move the screen to well-spread distances from the fibre end and read the output spot radius yourself. The graph slope is the tangent of the largest exit angle.","وسّط البقعة على محور الليف، وقلل إضاءة الغرفة حتى ترى حافة البقعة، ولا تقس القطر بدل نصف القطر.","Centre the spot on the fibre axis, dim the room so the spot edge is visible, and do not record diameter instead of radius.","الفتحة العددية NA = {v}، وأكبر زاوية قبول أو خروج في الهواء تقريبًا {v2}°. كلما زادت الفتحة اتسع مخروط القبول.","The numerical aperture is NA = {v}, and the largest acceptance or exit angle in air is about {v2}°. A larger aperture means a wider acceptance cone.","na","الفتحة العددية NA","Numerical aperture NA","","acceptDeg","زاوية القبول القصوى","Maximum acceptance angle","°"],"1-0":["قِس مقلوب مسافة الصورة مقابل مقلوب مسافة الجسم واستخرج البعد البؤري.","Measure reciprocal image distance against reciprocal object distance and extract focal length.","عدسة محدبة، جسم مضيء، شاشة وسكة بصرية مدرجة.","Convex lens, illuminated object, screen and graduated optical rail.","ضع الجسم على أبعاد متباعدة أكبر من البعد البؤري، وحرّك الشاشة حتى تظهر صورة حادة، واقرأ مقلوب بعد الصورة من مقياس الجهاز واكتبه بنفسك.","Place the object at well-spread distances beyond the focal length, move the screen to a sharp image, and read reciprocal image distance from the instrument scale yourself.","اشتغل بأشعة قريبة من المحور، وحدد حدة الصورة من الاتجاهين، وانتبه أن الصورة الحقيقية مقلوبة وأن التكبير سالب.","Work paraxially, judge sharp focus from both directions, and remember that the real image is inverted so magnification is negative.","البعد البؤري f = {v} cm. وميل رسمك {v2}، قريب من سالب واحد كما تفرض معادلة العدسة الرقيقة.","The focal length is f = {v} cm. Your slope is {v2}, close to minus one as the thin-lens equation requires.","focalInter","البعد البؤري f","Focal length f","cm","slope","ميل الرسم للتحقق","Graph slope check",""],"1-1":["التحقق من رسم الأشعة الثلاثة الرئيسية وقياس التكبير عند بعدي جسم وصورة ثابتين من تناسب ارتفاع الصورة مع ارتفاع الجسم.","Verify the three principal rays and measure magnification at fixed object and image distances from image height against object height.","عدسة محدبة، جسم سهمي قابل لتغيير الارتفاع، شاشة وسكة بصرية.","Convex lens, adjustable arrow object, screen and optical rail.","ثبت بعدي الجسم والصورة، وغيّر ارتفاع الجسم على درجات متباعدة، واقرأ مقدار ارتفاع الصورة من المقياس واكتبه بنفسك. تتبع الشعاع الموازي وشعاع المركز وشعاع البؤرة حتى يلتقوا عند رأس الصورة.","Fix object and image distances, vary object height, and read image-height magnitude yourself. Follow the parallel ray, centre ray and focal ray to the image tip.","قِس الارتفاع من المحور البصري، ولا تنس أن الصورة مقلوبة، فالتكبير الموقع سالب حتى لو سجلت مقدار الارتفاع موجبًا.","Measure height from the optical axis. The image is inverted, so signed magnification is negative even when you record height magnitude as positive.","التكبير الموقع m = {v}، ومقداره {v2}. الإشارة السالبة تعني صورة مقلوبة، والمقدار الأصغر من واحد يعني صورة مصغرة.","Signed magnification is m = {v}, with magnitude {v2}. The negative sign means an inverted image, and magnitude below one means it is reduced.","neg","التكبير الموقع m","Signed magnification m","","slope","مقدار التكبير |m|","Magnification magnitude |m|",""],"1-2":["قياس قدرة عدسة أولى مجهولة من مقطع رسم القدرة المركبة ضد قدرة عدسة ثانية معلومة عند التلاصق، ثم حساب بعدها البؤري.","Measure an unknown first-lens power from the intercept of combined power against known second-lens power in contact, then find its focal length.","عدستان رقيقتان في حامل تلاصق، جهاز قياس قدرة عدسات أو سكة بصرية.","Two thin lenses in a contact holder, lensmeter or optical rail.","ركّب عدسات ثانية معلومة القدرة، موجبة وسالبة، ملاصقة للعدسة المجهولة، واقرأ القدرة المركبة كل مرة واكتبها بنفسك.","Place known second lenses, positive and negative, in contact with the unknown lens, and read the combined power each time yourself.","التلاصق شرط أساسي لجمع القدرات مباشرة. حافظ على إشارة قدرة العدسة المفرقة سالبة، ولا تخلط بين القدرة بالديوبتر والبعد البؤري بالسنتيمتر.","Contact is essential for powers to add directly. Keep diverging-lens power negative, and do not confuse dioptres with focal length in centimetres.","قدرة العدسة الأولى P1 = {v} D، وبعدها البؤري f1 = {v2} cm. الميل القريب من واحد يؤكد جمع القدرات جبريًا.","The first-lens power is P1 = {v} D, and its focal length is f1 = {v2} cm. A slope near one confirms algebraic addition of powers.","inter","قدرة العدسة الأولى P1","First-lens power P1","D","focalP1","البعد البؤري للعدسة الأولى","First-lens focal length","cm"],"1-3":["قياس نمو تمويه الزيغ الكروي مع مكعب قطر الفتحة عند مستوى البؤرة المحورية، وتمييزه عن الزيغ اللوني الذي يفصل بؤر الألوان.","Measure spherical-aberration blur growth with aperture diameter cubed at the paraxial focus, distinguishing it from chromatic aberration.","مصدر أحادي اللون، عدسة كروية، قزحية قابلة للضبط، شاشة وكاشف.","Monochromatic source, spherical lens, adjustable iris, screen and detector.","ثبت الشاشة عند البؤرة المحورية، وغيّر قطر الفتحة على درجات متباعدة، واقرأ قطر بقعة التمويه واكتبه بنفسك. الضوء أحادي اللون يعزل الزيغ الكروي عن اللوني.","Fix the screen at the paraxial focus, vary aperture diameter, and read blur diameter yourself. Monochromatic light isolates spherical aberration from chromatic aberration.","لا تغيّر موضع الشاشة أثناء القياس. تضييق الفتحة يقلل الزيغ الكروي بشدة، لكنه لا يلغي فرق بؤر الألوان؛ ذاك يحتاج عدسة لالونية.","Do not move the screen during the run. Stopping down strongly reduces spherical blur, but it does not remove colour focal separation; that needs an achromat.","معامل الزيغ الكروي = {v} mm^-2، وقطر التمويه المتوقع عند فتحة 20 mm هو {v2} mm. النمو المكعب يفسر لماذا تنهار الحدة بسرعة عند فتح القزحية.","The spherical-aberration coefficient is {v} mm^-2, and expected blur at 20 mm aperture is {v2} mm. Cubic growth explains why sharpness collapses as the iris opens.","slope","معامل الزيغ الكروي","Spherical-aberration coefficient","mm^-2","blur20","التمويه عند فتحة 20 mm","Blur at 20 mm aperture","mm"],"2-0":["قياس الشدة القصوى لتداخل شعاعين متماسكين من تذبذب الشدة مع فرق المسار، وربط القمم والقيعان بفرق الطور.","Measure peak two-beam interference intensity from intensity oscillation with path difference, linking maxima and minima to phase difference.","مقياس تداخل بشعاعين، مرحلة إزاحة دقيقة، كاشف شدة.","Two-beam interferometer, precision displacement stage, intensity detector.","غيّر فرق المسار بوحدات الطول الموجي على درجات متباعدة، واقرأ الشدة من الكاشف واكتبها بنفسك. القمم عند أعداد صحيحة والقيعان عند أنصاف صحيحة.","Vary path difference in wavelengths and read intensity yourself. Maxima occur at integers and minima at half-integers.","ساوِ شدتي الشعاعين قدر الإمكان حتى تقترب القيعان من الصفر، وثبت الاستقطاب واتجاه الكاشف أثناء القياس.","Equalize beam intensities so minima approach zero, and keep polarization and detector alignment fixed.","الشدة القصوى I0 = {v} a.u.، وعند فرق مسار ربع طول موجي تصبح الشدة {v2} a.u. لأن فرق الطور عندها نصف باي.","Peak intensity is I0 = {v} a.u.; at a quarter-wavelength path difference it is {v2} a.u. because the phase difference is pi over two.","slope","الشدة القصوى I0","Peak intensity I0","a.u.","halfSlope","الشدة عند فرق مسار λ/4","Intensity at λ/4 path difference","a.u."],"2-1":["قياس معامل انكسار غشاء رقيق من سماكات الهدب المضيئة المتتالية عند طول موجي ثابت 550 nm.","Measure a thin-film index from successive bright-fringe thicknesses at fixed wavelength 550 nm.","غشاء رقيق على قاعدة أعلى معاملًا، مصدر أخضر 550 nm، مقياس سماكة أو إسفين مدرج.","Thin film on a higher-index substrate, green 550 nm source, thickness gauge or graduated wedge.","عند كل رتبة هدبة مضيئة في الانعكاس، اقرأ سماكة الغشاء واكتبها بنفسك. القاعدة الأعلى معاملًا تجعل شرط اللمعان هنا 2nt = mλ.","At each bright reflected order, read the film thickness yourself. The higher-index substrate makes the bright condition here 2nt = mλ.","لا تخلط بين شرط اللمعان وشرط الإظلام، فانعكاس واحد من سطح أعلى معاملًا يضيف نصف طول موجي. ثبت زاوية السقوط قريبة من العمودي.","Do not mix bright and dark conditions: one reflection from a higher-index surface adds half a wavelength. Keep incidence near normal.","معامل انكسار الغشاء n = {v}، وسماكة أول رتبة مضيئة تقريبًا {v2} nm عند 550 nm.","The film index is n = {v}, and the first bright-order thickness is about {v2} nm at 550 nm.","filmn","معامل انكسار الغشاء n","Film refractive index n","","slope","زيادة السماكة لكل رتبة","Thickness increase per order","nm"],"2-2":["قياس الطول الموجي لمصدر مجهول بعدّ هدب ميكلسون أثناء إزاحة مرآة معلومة.","Measure an unknown wavelength by counting Michelson fringes during a known mirror displacement.","مقياس تداخل ميكلسون، مرآة متحركة بميكرومتر، شاشة أو كاشف هدب.","Michelson interferometer, micrometer moving mirror, fringe screen or detector.","حرّك المرآة في اتجاه واحد على إزاحات متباعدة، وعدّ الهدب العابرة واكتب العدد بنفسك. كل هدبة تعني تغير فرق مسار بمقدار طول موجي واحد.","Move the mirror one way through well-spread displacements and count passing fringes yourself. Each fringe means one wavelength of path-difference change.","تجنب الخلوص الميكانيكي بعكس الاتجاه، فحركة المرآة ذهابًا وعودة تضاعف أثرها في فرق المسار.","Avoid backlash by reversing direction; mirror motion is doubled in path difference by the round trip.","الطول الموجي λ = {v} nm، أي {v2} µm. هذا لون المصدر الذي عدّدت هدبه بنفسك.","The wavelength is λ = {v} nm, or {v2} µm: the colour whose fringes you counted.","michelsonLam","الطول الموجي λ","Wavelength λ","nm","lamUm2","الطول الموجي","Wavelength","µm"],"2-3":["قياس نصف قطر انحناء عدسة محدبة مستوية من حلقات نيوتن المظلمة عند 633 nm، وتمييزها عن حلقات فابري-بيرو الأشد حدة.","Measure a plano-convex lens radius of curvature from dark Newton rings at 633 nm, distinguishing them from sharper Fabry-Perot rings.","عدسة محدبة مستوية على لوح زجاجي، مصدر 633 nm، مجهر قياس.","Plano-convex lens on a flat glass plate, 633 nm source, measuring microscope.","قِس أقطار الحلقات المظلمة لرتب متباعدة، واقرأ مربع نصف قطر كل حلقة من مقياس الجهاز واكتبه بنفسك. الرسم ضد الرتبة مستقيم.","Measure dark-ring diameters at well-spread orders and read radius squared yourself. The plot against order is straight.","نظّف سطحي التلامس، وقِس القطر كاملًا ثم خذ نصفه، ولا تخلط حلقات نيوتن العريضة بحلقات فابري-بيرو متعددة الشعاع الحادة.","Clean the contact surfaces, measure full diameter then halve it, and do not confuse broad Newton rings with sharp multiple-beam Fabry-Perot rings.","نصف قطر الانحناء R = {v} m، أي {v2} mm. كبره يفسر بطء اتساع الحلقات مع الرتبة.","The radius of curvature is R = {v} m, or {v2} mm. Its size explains why rings widen slowly with order.","ringsR","نصف قطر الانحناء R","Radius of curvature R","m","ringsRmm","نصف قطر الانحناء","Radius of curvature","mm"],"3-0":["قياس الطول الموجي من عرض القمة المركزية لحيود شق مفرد عند بعد شاشة ثابت 10.0 cm.","Measure wavelength from single-slit central-maximum width at fixed screen distance 10.0 cm.","شق مفرد قابل للضبط، مصدر مجهول اللون، شاشة على بعد 10.0 cm ومسطرة.","Adjustable single slit, unknown-colour source, screen at 10.0 cm and ruler.","غيّر عرض الشق على درجات متباعدة، واقرأ عرض القمة المركزية بين أول حدين أدنيين واكتبه بنفسك.","Vary slit width and read central-maximum width between the first minima yourself.","عرض القمة المركزية ضعف المسافة من المركز إلى أول حد أدنى. ثبت بعد الشاشة، فهو داخل ثابت الاستخراج.","Central width is twice the centre-to-first-minimum distance. Keep screen distance fixed; it enters the extraction constant.","الطول الموجي λ = {v} nm، أي {v2} µm. تضييق الشق وسّع النمط كما يفرض الحيود.","The wavelength is λ = {v} nm, or {v2} µm. Narrowing the slit widened the pattern as diffraction requires.","singleLam","الطول الموجي λ","Wavelength λ","nm","singleLamUm","الطول الموجي","Wavelength","µm"],"3-1":["قياس الطول الموجي من تباعد هدب يونج عند بعد شاشة ثابت 1.00 m وتغيير بعد الشقين.","Measure wavelength from Young fringe spacing at fixed screen distance 1.00 m while varying slit separation.","شق مزدوج قابل للضبط، مصدر متماسك، شاشة على بعد 1.00 m.","Adjustable double slit, coherent source, screen at 1.00 m.","غيّر بعد الشقين على درجات متباعدة، واقرأ تباعد الهدب المضيئة المتجاورة واكتبه بنفسك. الأفضل قياس عدة هدب ثم القسمة على عددها.","Vary slit separation and read adjacent bright-fringe spacing yourself. Measuring several fringes and dividing is better.","حافظ على تماسك الإضاءة وثبات بعد الشاشة، وميّز هدب التداخل الرفيعة عن غلاف حيود الشق المفرد الأعرض.","Keep illumination coherent and screen distance fixed, and distinguish fine interference fringes from the wider single-slit envelope.","الطول الموجي λ = {v} nm، أي {v2} µm. تقريب الشقين وسّع الهدب، وإبعادهما ضيّقها.","The wavelength is λ = {v} nm, or {v2} µm. Bringing slits closer widened fringes; separating them narrowed fringes.","doubleLam","الطول الموجي λ","Wavelength λ","nm","doubleLamUm","الطول الموجي","Wavelength","µm"],"3-2":["قياس ثابت محزوز حيود من رتب الحيود عند 550 nm، وربطه بقدرة التحليل R = mN.","Measure a diffraction-grating spacing from diffraction orders at 550 nm, linking it to resolving power R = mN.","محزوز حيود، مصدر 550 nm، مطياف أو شاشة زوايا مدرجة.","Diffraction grating, 550 nm source, spectrometer or graduated angle screen.","عند كل رتبة حيود، اقرأ جيب زاوية الحيود واكتبه بنفسك. ميل الرسم ضد الرتبة هو λ/d.","At each diffraction order, read sin(diffraction angle) yourself. The slope against order is λ/d.","اضبط السقوط عموديًا على المحزوز، وميّز إشارة الرتب يمينًا ويسارًا، ولا تستخدم رتبة لا يسمح بها شرط d sinθ أصغر من d.","Set normal incidence, keep order signs straight, and never use an order forbidden by d sinθ being below d.","ثابت المحزوز d = {v} µm، أي نحو {v2} خط لكل mm. وقدرة التحليل عند رتبة m وعدد خطوط مضيئة N هي R = mN.","Grating spacing is d = {v} µm, about {v2} lines per mm. Resolving power at order m with N illuminated lines is R = mN.","gratingDum","ثابت المحزوز d","Grating spacing d","µm","gratingLines","عدد الخطوط","Line density","lines/mm"],"3-3":["قياس الطول الموجي من نصف قطر قرص آيري لفتحة دائرية عند بعد بؤري ثابت 25 mm.","Measure wavelength from Airy-disk radius of a circular aperture at fixed focal length 25 mm.","فتحة دائرية قابلة للضبط، عدسة بعدها البؤري 25 mm، كاشف في المستوى البؤري.","Adjustable circular aperture, 25 mm focal-length lens, detector in the focal plane.","غيّر قطر الفتحة على درجات متباعدة، واقرأ نصف قطر قرص آيري حتى أول حلقة مظلمة واكتبه بنفسك.","Vary aperture diameter and read Airy-disk radius to the first dark ring yourself.","ركّز الكاشف في المستوى البؤري تمامًا، فالخروج عنه يخلط التمويه الهندسي بحيود آيري الحقيقي.","Place the detector exactly in the focal plane; defocus mixes geometrical blur with true Airy diffraction.","الطول الموجي λ = {v} nm، أي {v2} µm. تكبير الفتحة صغّر قرص آيري ورفع حد التحليل.","The wavelength is λ = {v} nm, or {v2} µm. A larger aperture shrank the Airy disk and raised resolution.","airyLam","الطول الموجي λ","Wavelength λ","nm","airyLamUm","الطول الموجي","Wavelength","µm"],"4-0":["قِس القدرة النافذة مقابل زاوية المحلل واستخرج I0 بقانون مالوس.","Measure transmitted power against analyzer angle and extract I0 using Malus's law.","ليزر 650 nm، مستقطب ثابت P1، محلل دوّار P2 مدرج بالدرجات، غطاء كاشف، ومقياس قدرة بالملي واط.","650 nm laser, fixed polarizer P1, graduated rotating analyzer P2, detector cover, and a milliwatt power meter.","ثبت المستقطب الأول، ودوّر المحلل على زوايا متباعدة، واقرأ الشدة النافذة واكتبها بنفسك. الرسم ضد مربع جيب تمام الزاوية مستقيم.","Fix the first polarizer, rotate the analyzer, and read transmitted intensity yourself. Plotting against cos squared gives a straight line.","عرّف الصفر عند توازي محوري الاستقطاب، واحجب ضوء الغرفة، فأي خلفية ترفع قاع المنحنى عند التعامد.","Define zero at parallel axes and block room light; background raises the crossed-polarizer floor.","الشدة القصوى I0 = {v} mW، وعند زاوية 60° تصبح القدرة {v2} mW لأن مربع جيب تمامها ربع، زائد تسرب صغير.","Peak power is I0 = {v} mW; at 60 degrees it is {v2} mW because cos squared is one quarter, plus small leakage.","slope","الشدة القصوى I0","Peak intensity I0","mW","malus60","الشدة عند 60°","Intensity at 60°","mW"],"4-1":["قياس معامل انكسار زجاج مجهول من زاوية بروستر عند تغيير معامل انكسار وسط السقوط.","Measure an unknown glass index from Brewster angle while varying the incident-medium index.","سطح زجاجي مصقول، خلايا أوساط سقوط معلومة المعامل، محلل وكاشف للشعاع المنعكس.","Polished glass surface, incident-medium cells of known index, analyzer and reflected-beam detector.","لكل وسط سقوط معلوم، غيّر زاوية السقوط حتى ينطفئ مركب الاستقطاب الموازي في الانعكاس، واقرأ ظل زاوية بروستر واكتبه بنفسك.","For each known incident medium, vary incidence until the parallel polarization component vanishes in reflection, then read tan(Brewster angle) yourself.","نظّف السطح جيدًا، فالغبار والخدوش تشتت الضوء وتفسد الانطفاء. عند بروستر يتعامد المنعكس والمنكسر.","Clean the surface; dust and scratches scatter light and spoil extinction. At Brewster angle reflected and refracted rays are perpendicular.","معامل انكسار الزجاج n2 = {v}، وزاوية بروستر له من الهواء تقريبًا {v2}°.","The glass index is n2 = {v}, and its Brewster angle from air is about {v2}°.","slope","معامل انكسار الزجاج n2","Glass index n2","","brewsterAir","زاوية بروستر من الهواء","Brewster angle from air","°"],"4-2":["قياس الانكسار المزدوج لصفيحة موجية من التأخير بالأطوال الموجية عند 550 nm وتغيير سماكتها.","Measure wave-plate birefringence from retardance in waves at 550 nm while varying thickness.","مستقطبان، صفيحة بلورية بمحورين سريع وبطيء، مصدر 550 nm وكاشف.","Two polarizers, crystal plate with fast and slow axes, 550 nm source and detector.","ضع محوري الصفيحة عند 45° من الاستقطاب الداخل، وغيّر سماكة الصفيحة، واقرأ التأخير بالأطوال الموجية واكتبه بنفسك.","Set plate axes at 45 degrees to incoming polarization, vary thickness, and read retardance in waves yourself.","التأخير الكلي قد يتجاوز موجة واحدة، فانتبه لالتباس الرتبة. ثبات الطول الموجي شرط لأن التأخير يتناسب عكسيًا معه.","Total retardance may exceed one wave, so watch order ambiguity. Fixed wavelength matters because retardance is inverse in wavelength.","الانكسار المزدوج Δn = {v}، وتأخير صفيحة سماكتها 50 µm عند هذا الطول الموجي {v2} موجة.","Birefringence is Δn = {v}, and a 50 µm plate at this wavelength gives {v2} waves of retardance.","biref","الانكسار المزدوج Δn","Birefringence Δn","","retard50","التأخير عند سماكة 50 µm","Retardance at 50 µm","waves"],"4-3":["قياس الدوران النوعي لمحلول سكر تركيزه 0.300 g/mL من زاوية دوران مستوى الاستقطاب مع طول أنبوب المحلول.","Measure specific rotation of a 0.300 g/mL sugar solution from polarization rotation against solution-tube length.","بولاريمتر بمستقطب ومحلل، أنابيب محلول سكر بأطوال مختلفة، مصدر أحادي اللون.","Polarimeter with polarizer and analyzer, sugar-solution tubes of different lengths, monochromatic source.","لكل طول محلول، دوّر المحلل حتى يعود الانطفاء، واقرأ زاوية الدوران واكتبها بنفسك. التركيز ثابت عند 0.300 g/mL.","For each solution length, rotate the analyzer back to extinction and read rotation angle yourself. Concentration is fixed at 0.300 g/mL.","صفّر الجهاز بأنبوب المذيب وحده، وثبت الحرارة والتركيز، فالدوران النوعي يعتمد عليهما وعلى الطول الموجي.","Zero with solvent alone and keep temperature and concentration fixed; specific rotation depends on them and on wavelength.","الدوران النوعي [α] = {v} °·mL/(g·dm)، وزاوية الدوران المتوقعة عند طول 10 cm هي {v2}°.","Specific rotation is [α] = {v} °·mL/(g·dm), and expected rotation at 10 cm is {v2}°.","specificRot","الدوران النوعي [α]","Specific rotation [α]","°·mL/(g·dm)","rot10","الدوران عند 10 cm","Rotation at 10 cm","°"],"5-0":["قياس كفاءة ميل ليزر وعتبة ضخه من خرجه فوق العتبة، وربطهما بالانبعاث المحفز داخل التجويف.","Measure laser slope efficiency and pump threshold from output above threshold, linking them to stimulated emission in the cavity.","ليزر آمن للمعمل، مصدر ضخ قابل للضبط، مقياس قدرة ضوئية.","Lab-safe laser, adjustable pump source, optical power meter.","زوّد قدرة الضخ على درجات متباعدة فوق العتبة، واقرأ قدرة خرج الليزر واكتبها بنفسك. امتداد الخط حتى صفر الخرج يعطي العتبة.","Increase pump power above threshold and read laser output yourself. Extending the line to zero output gives threshold.","لا تنظر داخل الشعاع ولا توجهه لعين، وثبت حرارة الليزر ومحاذاة التجويف حتى لا تتغير الكفاءة أثناء القياس.","Never look into the beam or point it at an eye. Keep laser temperature and cavity alignment fixed so efficiency does not drift.","كفاءة الميل η = {v}%، وقدرة ضخ العتبة تقريبًا {v2} mW. تحت العتبة يغلب الانبعاث التلقائي، وفوقها يكسب الانبعاث المحفز.","Slope efficiency is η = {v}%, and pump threshold is about {v2} mW. Below threshold spontaneous emission dominates; above it stimulated emission wins.","effPct","كفاءة الميل η","Slope efficiency η","%","threshold","قدرة ضخ العتبة","Pump threshold","mW"],"5-1":["قياس طول تماسك مصدر من سقوط وضوح الهدب مع فرق المسار، باستخدام رسم لوغاريتم الوضوح، ثم حساب زمن التماسك.","Measure source coherence length from fringe-visibility decay with path difference using a log-visibility graph, then find coherence time.","مقياس تداخل ميكلسون، مرحلة فرق مسار بالسنتيمتر، كاشف وضوح هدب.","Michelson interferometer, centimetre path-difference stage, fringe-visibility detector.","غيّر فرق المسار على درجات متباعدة، واقرأ وضوح الهدب V واكتبه بنفسك. الرسم يحول قراءتك إلى ln V حتى يستقيم الخط.","Vary path difference and read fringe visibility V yourself. The graph converts your reading to ln V so the line is straight.","الوضوح لا يكون صفرًا أو سالبًا في هذا الرسم اللوغاريتمي. ساوِ شدتي الذراعين حتى يعكس السقوط تماسك المصدر لا اختلال الشدة.","Visibility cannot be zero or negative for this log graph. Equalize arm intensities so decay reflects source coherence, not imbalance.","طول التماسك Lc = {v} cm، وزمن التماسك τ = {v2} ps. عند فرق مسار يساوي Lc يهبط الوضوح إلى نحو 37% من قمته.","Coherence length is Lc = {v} cm, and coherence time is τ = {v2} ps. At path difference Lc, visibility falls to about 37% of its peak.","cohLen","طول التماسك Lc","Coherence length Lc","cm","cohTime","زمن التماسك τ","Coherence time τ","ps"],"5-2":["معايرة مطياف بخطوط معلومة الأطوال الموجية وقياس تشتته الزاوي المحلي.","Calibrate a spectrometer with known spectral lines and measure its local angular dispersion.","مصباح خطوط معلومة، مطياف بمحزوز أو منشور، تلسكوب وورنية زوايا.","Known-line lamp, grating or prism spectrometer, telescope and angle vernier.","وجّه التلسكوب إلى كل خط معلوم الطول الموجي، واقرأ زاوية المطياف واكتبها بنفسك. خط المعايرة المحلي يربط الزاوية بالطول الموجي.","Aim the telescope at each known line and read spectrometer angle yourself. The local calibration line links angle to wavelength.","اشتغل في رتبة حيود واحدة، وعرّف صفر الزاوية بنفس الطريقة لكل خط، ولا تمد خط المعايرة بعيدًا عن مدى الخطوط المعلومة.","Stay in one diffraction order, define angle zero consistently, and do not extrapolate calibration far beyond known lines.","تشتت المطياف a = {v} °/nm، وزاوية 20° تقابل طولًا موجيًا تقريبيًا {v2} nm على هذه المعايرة.","Spectrometer dispersion is a = {v} °/nm, and a 20° angle corresponds to about {v2} nm on this calibration.","slope","تشتت المطياف a","Spectrometer dispersion a","°/nm","specLam20","الطول الموجي عند زاوية 20°","Wavelength at 20°","nm"],"5-3":["تعريف مصباح مجهول بمسح زوايا المطياف المعاير وقراءة الأطوال الموجية المقابلة ومقارنتها بالخطوط المرجعية.","Identify an unknown lamp by scanning calibrated spectrometer angles, reading corresponding wavelengths, and comparing with reference lines.","مصباح مجهول، مطياف معاير من التجربة السابقة، جدول خطوط مرجعية.","Unknown lamp, spectrometer calibrated in the previous bench, reference-line table.","امسح زوايا التلسكوب على درجات متباعدة، وعند الخطوط المضيئة اقرأ الطول الموجي المعاير واكتبه بنفسك، ثم قارن النمط بالمرجع.","Scan telescope angles; at bright lines read calibrated wavelength yourself, then compare the pattern with references.","لا تعرّف المصباح من خط واحد وحده، فالنمط الكامل أصدق. استخدم نفس رتبة الحيود وصفر الزاوية في المعايرة والقياس.","Do not identify a lamp from one line alone; the full pattern is surer. Use the same order and angle zero as calibration.","مقلوب التشتت = {v} nm/°، وعند زاوية 20° يعطي خط المعايرة λ = {v2} nm. مطابقة عدة خطوط مع المرجع هي تعريف المصباح.","Inverse dispersion is {v} nm/°, and at 20° the calibration gives λ = {v2} nm. Matching several lines to the reference identifies the lamp.","slope","مقلوب التشتت","Inverse dispersion","nm/°","unknownLam20","الطول الموجي عند زاوية 20°","Wavelength at 20°","nm"],"6-0":["قِس إشعاعية حزمة عند سعات مجال كهربي مختلفة واستخرج نصف ε₀c من ميل الإشعاعية ضد مربع سعة المجال، ولاحظ أن متجه بوينتنج يحمل الطاقة باتجاه الانتشار.","Measure irradiance against electric-field amplitude squared and extract half of ε₀c from the slope.","ليزر، مقياس قدرة، مرشحات كثافة متدرجة، مسطرة بصرية، حاجز أمان.","Laser, power meter, graduated density filters, optical rail, safety screen.","غيّر سعة المجال ست مرات متباعدة بالمرشحات، وقِس الإشعاعية عند كل سعة، وارسمها ضد مربع السعة؛ الميل هو نصف ε₀c.","Change field amplitude at six spread values with filters, measure irradiance at each, and plot against amplitude squared; the slope is half of ε₀c.","لا تنظر في الحزمة مباشرة أبدا، وصفّر مقياس القدرة قبل القياس، وثبّت مساحة البقعة لأن الإشعاعية قدرة على مساحة.","Never look into the beam, zero the power meter first, and fix the spot area because irradiance is power per area.","قيمة ε₀c المستخرجة {v} بوحدات SI، والإشعاعية عند سعة 100 V/m تصل {v2} W/m²؛ متجه بوينتنج S=E×H يحمل طاقة الموجة باتجاه انتشارها.","The extracted ε₀c is {v} in SI units, and irradiance at 100 V/m amplitude reaches {v2} W/m²; the Poynting vector S=E×H carries wave energy along propagation.","dbl","ε₀c","ε₀c","F·m/s","x10000","الإشعاعية عند 100 V/m","Irradiance at 100 V/m","W/m²"],"6-1":["قِس ضغط حزمة على سطح ماص عند إشعاعيات مختلفة واستخرج سرعة الضوء من مقلوب ميل الضغط ضد الإشعاعية.","Measure beam pressure on an absorbing surface at several irradiances and extract light speed from the inverse slope of pressure against irradiance.","حزمة قوية، سطح ماص معلّق حساس، مقياس قدرة، حجرة مفرّغة من الهواء قدر الإمكان.","Strong beam, sensitive suspended absorbing surface, power meter, chamber evacuated as far as possible.","غيّر الإشعاعية ست مرات متباعدة، وقِس ضغط الإشعاع عند كل قيمة، وارسم الضغط ضد الإشعاعية؛ مقلوب الميل هو سرعة الضوء.","Change irradiance at six spread values, measure radiation pressure at each, and plot pressure against irradiance; the inverse slope is light speed.","فرّغ الهواء حول السطح لأن التيارات الحرارية أكبر من ضغط الإشعاع نفسه، وانتظر استقرار التعليق قبل كل قراءة.","Evacuate air around the surface because thermal currents exceed radiation pressure itself, and wait for the suspension to settle before each reading.","سرعة الضوء المستخرجة {v}×10⁶ m/s، والضغط عند 1000 W/m² هو {v2} µPa؛ ضغط الإشعاع يدفع ذيول المذنبات ويقود الأشرعة الشمسية.","The extracted light speed is {v}×10⁶ m/s, and pressure at 1000 W/m² is {v2} µPa; radiation pressure pushes comet tails and drives solar sails.","inv","سرعة الضوء c","Speed of light c","×10⁶ m/s","x1000","الضغط عند 1000 W/m²","Pressure at 1000 W/m²","µPa"],"6-2":["قِس معدل الفوتونات مقابل قدرة الشعاع واستخرج طاقة الفوتون.","Measure photon rate against beam power and extract the photon energy.","ليزر أخضر 550 nm، مقياس قدرة، عدّاد فوتونات أو كاشف معاير، مرشحات.","550 nm green laser, power meter, photon counter or calibrated detector, filters.","غيّر قدرة الحزمة ست مرات متباعدة، وسجّل معدل الفوتونات، وارسمه ضد القدرة؛ الميل مقلوب طاقة الفوتون.","Change beam power at six spread values, record photon rate, and plot against power; the slope is the inverse photon energy.","احجب ضوء الغرفة عن الكاشف، وتحقق من خطية العدّاد، فالتشبع عند القدرات العالية يخفي فوتونات حقيقية.","Shield the detector from room light and check counter linearity, since saturation at high power hides real photons.","طاقة الفوتون الأخضر {v} eV، وعند قدرة 10 mW يبلغ المعدل {v2}×10¹⁵ فوتون في الثانية.","The green photon energy is {v} eV, and at 10 mW the rate reaches {v2}×10¹⁵ photons per second.","photonEv","طاقة الفوتون","Photon energy","eV","x10","المعدل عند 10 mW","Rate at 10 mW","×10¹⁵/s"],"6-3":["قِس النفاذية مقابل سماكة الماص واستخرج معامل الامتصاص.","Measure transmittance against absorber thickness and extract the absorption coefficient.","مصدر أحادي اللون، شرائح ماصة متدرجة السماكة، كاشف ضوئي، حوامل.","Monochromatic source, absorbing slabs of graduated thickness, photodetector, mounts.","ركّب ست سماكات متباعدة، وقِس النفاذية عند كل سماكة، وارسم لوغاريتمها ضد السماكة؛ الميل سالب معامل الامتصاص.","Mount six spread thicknesses, measure transmittance at each, and plot its logarithm against thickness; the slope is minus the absorption coefficient.","نظّف وجوه الشرائح من البصمات، وثبّت الطول الموجي، فمعامل الامتصاص يتغير بسرعة قرب حافة الامتصاص.","Clean slab faces of fingerprints and fix the wavelength, since the absorption coefficient changes fast near an absorption edge.","طول التوهين المستخرج {v} mm حيث تهبط الشدة إلى 1/e، ومعامل الامتصاص α = {v2} لكل mm؛ وهو أساس قياس التركيز بالمطياف الضوئي.","The extracted attenuation length is {v} mm, where intensity falls to 1/e, and absorption coefficient α = {v2} per mm; it underlies spectrophotometric concentration measurement.","cohLen","طول التوهين 1/α","Attenuation length 1/α","mm","neg","معامل الامتصاص α","Absorption coefficient α","/mm"],"7-0":["قِس تردد القطع المكاني مقابل فتحة المرشح واستخرج ثابت المنظومة.","Measure spatial cutoff frequency against filter aperture and extract the system constant.","ليزر، عدستا تحويل فورييه، فتحة مرشح متغيرة في المستوى البؤري، شاشة وكاميرا.","Laser, two Fourier-transform lenses, variable filter aperture in the focal plane, screen and camera.","اضبط ستة أقطار فتحة متباعدة، وقِس أعلى تردد مكاني يمر عند كل قطر، وارسمه ضد القطر؛ الميل هو ثابت النظام.","Set six spread aperture diameters, measure the highest spatial frequency passed at each, and plot against diameter; the slope is the system constant.","ضع الفتحة في المستوى البؤري تماما، ومركزها على المحور، فإزاحة صغيرة تحجب ترددات من جهة واحدة.","Place the aperture exactly in the focal plane and centre it on axis, since a small shift blocks frequencies from one side only.","ثابت النظام {v} دورة لكل mm لكل mm فتحة، وتردد القطع عند فتحة 10 mm هو {v2} دورة/mm؛ الترشيح المكاني ينقّي حزم الليزر والصور الطبية.","The system constant is {v} cycles/mm per mm of aperture, and cutoff at a 10 mm aperture is {v2} cycles/mm; spatial filtering cleans laser beams and medical images.","slope","ثابت النظام","System constant","cycles/mm²","x10","القطع عند 10 mm","Cutoff at 10 mm","cycles/mm"],"7-1":["غيّر زاوية تقاطع حزمتي ليزر وقِس التردد المكاني لهدب التداخل واستخرج الطول الموجي من ميل التردد ضد جيب نصف الزاوية.","Measure fringe spatial frequency against sine of half the beam angle and extract the wavelength.","ليزر، مقسّم حزمة ومرايا، لوح هولوغرافي أو شاشة، مجهر قياس الهدب.","Laser, beam splitter and mirrors, holographic plate or screen, fringe-measuring microscope.","اضبط ست زوايا تقاطع متباعدة، وقِس التردد المكاني للهدب عند كل زاوية، وارسمه ضد جيب نصف الزاوية؛ الميل يساوي اثنين على الطول الموجي.","Set six spread crossing angles, measure fringe spatial frequency at each, and plot against sine of half-angle; the slope equals two over wavelength.","ثبّت المنضدة ضد الاهتزاز أثناء التسجيل، فحركة بجزء من الطول الموجي تمحو الهدب كلها.","Isolate the bench from vibration during recording, since motion by a fraction of a wavelength erases all fringes.","نصف الطول الموجي المستخرج {v} µm، أي ليزر أحمر طوله {v2} nm؛ الهولوغرام يسجل هذه الهدب ويعيد بناء الموجة كلها.","The extracted half-wavelength is {v} µm, a red laser of {v2} nm; a hologram records these fringes and rebuilds the whole wave.","inv1000","نصف الطول الموجي λ/2","Half wavelength λ/2","µm","holoLam","الطول الموجي λ","Wavelength λ","nm"],"7-2":["قِس قدرة التوافقية الثانية مقابل قدرة الأساسي واستخرج معامل التحويل.","Measure second-harmonic power against fundamental power and extract the conversion coefficient.","ليزر تحت أحمر 1064 nm، بلورة لاخطية بمطابقة طور، مرشح يفصل الأخضر 532 nm، مقياس قدرة.","1064 nm infrared laser, phase-matched nonlinear crystal, filter separating 532 nm green, power meter.","غيّر القدرة الأساسية ست مرات متباعدة، وقِس قدرة التوافقية الثانية، وارسمها ضد مربع القدرة الأساسية؛ الميل هو معامل التحويل.","Change fundamental power at six spread values, measure second-harmonic power, and plot against fundamental power squared; the slope is the conversion coefficient.","اضبط زاوية البلورة لمطابقة الطور قبل القياس، واحجب الأساسي عن الكاشف تماما وإلا غرق الأخضر الضعيف فيه.","Tune the crystal angle for phase matching before measuring, and block the fundamental from the detector completely or the weak green drowns in it.","معامل التحويل {v} µW لكل mW²، وعند قدرة أساسية 50 mW تخرج توافقية ثانية {v2} µW؛ هكذا يتحول تحت الأحمر إلى أخضر في مؤشرات الليزر.","The conversion coefficient is {v} µW per mW², and at 50 mW fundamental the second harmonic is {v2} µW; this is how infrared becomes green in laser pointers.","slope","معامل التحويل","Conversion coefficient","µW/mW²","x2500","التوافقية عند 50 mW","Second harmonic at 50 mW","µW"],"7-3":["قِس عرض التماسك مقابل عرض المصدر واستخرج حاصل λL.","Measure coherence width against source width and extract the product λL.","مصدر ممتد بفتحة متغيرة، شقان على مسافة ثابتة، شاشة، مسطرة بصرية.","Extended source with variable slit, two slits at fixed separation, screen, optical rail.","اضبط ستة عروض مصدر متباعدة، وقِس عرض التماسك عند كل عرض، وارسمه ضد مقلوب العرض؛ الميل هو λL.","Set six spread source widths, measure coherence width at each, and plot against inverse width; the slope is λL.","ثبّت مسافة الشقين وبعد الشاشة، واحكم على اختفاء الهدب بمعيار واحد ثابت طوال القياس.","Fix slit separation and screen distance, and judge fringe disappearance by one consistent criterion throughout.","حاصل λL المستخرج {v} mm²، وعرض التماسك عند مصدر عرضه 0.2 mm هو {v2} mm؛ ميكلسون قاس بهذه الطريقة أقطار النجوم من اختفاء الهدب.","The extracted λL is {v} mm², and coherence width for a 0.2 mm source is {v2} mm; Michelson used fringe disappearance this way to measure star diameters.","slope","حاصل λL","Product λL","mm²","div02","عرض التماسك عند 0.2 mm","Coherence width at 0.2 mm","mm"],"9-0":["ابنِ على السكة المفتوحة، ثم قِس زاوية الرتبة الأولى مقابل الطول الموجي واستخرج ثابت المحزوز.","Build on the open rail, then measure first-order angle against wavelength and extract grating spacing.","منضدة بصريات مفتوحة، مصدر ومرشحات ألوان، مستقطب، عدسة مجمعة، محزوز حيود، شاشة وكاشف زوايا.","Open optics bench, source and colour filters, polarizer, collimating lens, diffraction grating, screen and angle detector.","جرّب أولًا تبديل المستقطب والعدسة والمحزوز ولاحظ أثر كل عنصر، ثم ثبت المحزوز وغيّر الطول الموجي على درجات متباعدة واقرأ جيب زاوية الرتبة الأولى واكتبه بنفسك.","First swap polarizer, lens and grating to see each element act, then fix the grating, vary wavelength, and read sin(first-order angle) yourself.","حافظ على السقوط العمودي على المحزوز أثناء القياس الأخير، ولا تنظر مباشرة في شعاع الليزر، وميّز الرتبة الأولى عن الرتبة الصفرية اللامعة.","Keep normal incidence on the grating for the final measurement, never look directly into a laser beam, and distinguish first order from the bright zero order.","ثابت المحزوز d = {v} nm، أي نحو {v2} خط لكل mm. بكده تكون جمعت الانكسار والاستقطاب والحيود على منضدة واحدة وقست نتيجتك بنفسك.","Grating spacing is d = {v} nm, about {v2} lines per mm. You have combined refraction, polarization and diffraction on one bench and measured the result yourself.","freeDnm","ثابت المحزوز d","Grating spacing d","nm","freeLines","عدد الخطوط","Line density","lines/mm"]};
var CENGEL_EXTRA={"0-0":["وزن كتل متزايدة داخل خزان مغلق واستخراج g من ميل الوزن ضد الكتلة، مع تحديد ما يعبر حدود النظام المغلق.","Weigh increasing masses in a sealed tank and extract g from weight against mass, naming what crosses the closed-system boundary.","خزان مغلق بغطاء محكم وصمامين، كتل معايرة، ميزان زنبركي أو خلية حمل مدرجة، حامل.","Sealed tank with two valves, calibrated masses, graduated spring balance or load cell, stand.","أغلق الصمامين حتى يكون النظام مغلقًا، ثم غيّر الكتلة داخل الخزان على ست درجات متباعدة واقرأ الوزن من مؤشر الميزان واكتبه بنفسك.","Close both valves so the system is closed, vary the mass inside over six well-spread settings, and read the weight from the balance needle yourself.","صفّر الميزان والخزان فارغ، ولا تفتح صمامًا أثناء القياس حتى لا تعبر كتلة الحدود وتتحول التجربة لحجم ضابط.","Zero the balance with the empty tank and keep valves shut while measuring, so no mass crosses the boundary and turns it into a control volume.","تسارع الجاذبية المستخرج g = {v} m/s²، ووزن كتلة 70 kg على نفس الميزان {v2} N. الحدود هنا لا تعبرها كتلة، فالنظام مغلق.","Extracted gravity is g = {v} m/s², and a 70 kg mass would weigh {v2} N on the same balance. No mass crosses this boundary, so the system is closed.","slope","تسارع الجاذبية g","Gravity g","m/s²","x70","وزن 70 kg","Weight of 70 kg","N"],"0-1":["قياس الضغط الهيدروستاتيكي بمانومتر واستخراج ρg من ميل الضغط القياسي ضد العمق، ثم كثافة السائل نفسه.","Measure hydrostatic pressure with a manometer and extract ρg from gauge pressure against depth, then the liquid density itself.","عمود سائل شفاف بمقياس عمق، مانومتر أو حساس ضغط مدرج، سائل مجهول الكثافة، مسطرة.","Transparent liquid column with depth scale, graduated manometer or pressure sensor, unknown liquid, ruler.","حرّك نقطة القياس إلى ستة أعماق متباعدة، وانتظر سكون سطح السائل، ثم اقرأ الضغط القياسي من مؤشر المانومتر واكتبه بنفسك.","Move the tapping to six well-spread depths, wait for the surface to settle, and read gauge pressure from the manometer needle yourself.","الضغط المقاس هنا قياسي فوق الجوي، وقوانين الغاز تستخدم المطلق. أخرج فقاعات الهواء من خط المانومتر قبل القياس.","This is gauge pressure above atmospheric; gas laws need absolute pressure. Purge air bubbles from the manometer line first.","كثافة السائل ρ = {v} kg/m³، والضغط القياسي عند عمق 10 m بنفس السائل {v2} kPa. الضغط ينمو خطيًا مع العمق كما يقول ρgh.","Liquid density is ρ = {v} kg/m³, and gauge pressure at 10 m in the same liquid is {v2} kPa. Pressure grows linearly with depth as ρgh predicts.","rhoKpa","كثافة السائل ρ","Liquid density ρ","kg/m³","x10","الضغط عند 10 m","Pressure at 10 m","kPa"],"0-2":["تعيين كثافة سائل مجهول وحجمه النوعي من ميل الكتلة ضد الحجم، كما تستخدم جداول الخواص الحجم النوعي v = 1/ρ.","Find an unknown liquid density and specific volume from mass against volume, as property tables use v = 1/ρ.","مخبار مدرج أو خزان معاير، ميزان، سائل مجهول، قمع.","Graduated cylinder or calibrated tank, balance, unknown liquid, funnel.","املأ المخبار إلى ستة أحجام متباعدة، واقرأ كتلة السائل وحده بعد طرح كتلة المخبار، واكتب قراءة الميزان بنفسك.","Fill to six well-spread volumes and read the liquid mass alone after subtracting the vessel, typing the balance reading yourself.","اقرأ الحجم عند أسفل الهلال بعين في مستواه، وامسح ما ينسكب على الجدار الخارجي قبل الوزن.","Read volume at the bottom of the meniscus at eye level and wipe spills from the outside before weighing.","كثافة السائل ρ = {v} kg/m³، وحجمه النوعي v = {v2} L/kg. الحجم النوعي هو مقلوب الكثافة ويظهر في جداول البخار أكثر منها.","Density is ρ = {v} kg/m³ and specific volume v = {v2} L/kg. Specific volume is the reciprocal of density and dominates steam tables.","x1000","الكثافة ρ","Density ρ","kg/m³","inv","الحجم النوعي v","Specific volume v","L/kg"],"0-3":["التحقق من قانون بويل لغاز محبوس عند حرارة ثابتة واستخراج nRT من ميل الضغط ضد مقلوب الحجم.","Verify Boyle law for trapped gas at constant temperature and extract nRT from pressure against reciprocal volume.","أسطوانة بمكبس محكم ومقياس حجم، مقياس ضغط مدرج، حمام مائي ثابت الحرارة، ترمومتر.","Sealed piston cylinder with volume scale, graduated pressure gauge, constant-temperature water bath, thermometer.","حرّك المكبس بإيدك إلى ستة أحجام متباعدة ببطء، وانتظر عودة الحرارة لثباتها، ثم اقرأ الضغط واكتبه بنفسك.","Move the piston by hand slowly to six well-spread volumes, wait for temperature to settle, then read and type the pressure yourself.","الضغط في القانون مطلق لا قياسي، والحركة السريعة تسخن الغاز فتكسر شرط ثبات الحرارة.","Pressure in the law is absolute, not gauge, and fast motion heats the gas and breaks the isothermal condition.","حاصل nRT للغاز المحبوس = {v} J، وعدد مولاته عند 300 K تقريبًا {v2} mol. حاصل PV ثابت لأن الحرارة والكتلة ثابتتان.","For the trapped gas nRT = {v} J, about {v2} mol at 300 K. PV stays constant because temperature and mass are fixed.","slope","nRT","nRT","J","mol300","عدد المولات عند 300 K","Moles at 300 K","mol"],"1-0":["قياس السعة الحرارية mc لعينة من ميل ارتفاع الطاقة الداخلية ضد ارتفاع الحرارة، ثم حرارتها النوعية إذا عرفت كتلتها.","Measure a sample heat capacity mc from internal-energy rise against temperature rise, then its specific heat from its mass.","مسعر معزول، سخان كهربائي بعداد طاقة مدرج، ترمومتر، عينة كتلتها 2 kg، مقلب.","Insulated calorimeter, electric heater with graduated energy meter, thermometer, 2 kg sample, stirrer.","سخّن العينة على ست درجات حرارة متباعدة، واقرأ الطاقة الداخلية المضافة من عداد السخان واكتبها بنفسك بعد الاتزان.","Heat the sample through six well-spread temperature rises and read the added internal energy from the heater meter yourself after equilibrium.","الطاقة الداخلية خاصية حالة: النتيجة تعتمد على الحرارة الابتدائية والنهائية لا على طريق التسخين، والعزل يمنع تسربها.","Internal energy is a state property: it depends on initial and final temperature, not the heating path, and insulation prevents leakage.","السعة الحرارية mc = {v} kJ/K، وبكتلة 2 kg تكون الحرارة النوعية c = {v2} kJ/kg·K.","Heat capacity mc = {v} kJ/K, and for a 2 kg sample the specific heat is c = {v2} kJ/kg·K.","slope","السعة الحرارية mc","Heat capacity mc","kJ/K","halfSlope","الحرارة النوعية c","Specific heat c","kJ/kg·K"],"1-1":["قياس موصلية قضيب من قانون فورييه: ميل معدل الحرارة ضد فرق الحرارة يعطي kA/L، ومن هندسة القضيب تستخرج k.","Measure rod conductivity with Fourier law: heat rate against temperature difference gives kA/L, and rod geometry gives k.","قضيب مساحته 0.04 m² وطوله 0.02 m بين لوحين، سخان وعداد قدرة مدرج، ترمومتران، عزل جانبي.","Rod of area 0.04 m² and length 0.02 m between plates, heater with graduated power meter, two thermometers, side insulation.","ثبّت فرق الحرارة على ست درجات متباعدة، وانتظر الاستقرار، ثم اقرأ معدل الحرارة المار واكتبه بنفسك.","Set six well-spread temperature differences, wait for steady state, then read and type the heat rate yourself.","اعزل جوانب القضيب حتى يمر الحرارة في اتجاه واحد، ولا تقرأ قبل استقرار درجتي الطرفين.","Insulate the rod sides so heat flows one-dimensionally, and do not read before both end temperatures are steady.","معامل التوصيل kA/L = {v} W/K، وبمساحة 0.04 m² وطول 0.02 m تكون موصلية المادة k = {v2} W/m·K.","Conductance kA/L = {v} W/K, and with area 0.04 m² and length 0.02 m the material conductivity is k = {v2} W/m·K.","slope","kA/L","kA/L","W/K","halfSlope","الموصلية k","Conductivity k","W/m·K"],"1-2":["قياس معامل الحمل h لسطح مساحته معلومة من ميل معدل الحرارة ضد فرق حرارة السطح والهواء.","Measure convection coefficient h for a known-area surface from heat rate against surface-to-air temperature difference.","لوح مسخن مساحته 0.10 m²، مروحة بسرعة ثابتة، ترمومتر سطح وترمومتر هواء، عداد قدرة مدرج.","Heated plate of area 0.10 m², fixed-speed fan, surface and air thermometers, graduated power meter.","ثبّت سرعة الهواء، وغيّر فرق حرارة السطح على ست درجات، واقرأ معدل الحمل بعد الاستقرار واكتبه بنفسك.","Fix air speed, set six surface temperature differences, and read the steady convective rate yourself.","معامل h ليس خاصية مادة: يتغير مع سرعة المائع وطبيعته، فثبّت سرعة المروحة طوال القياس.","h is not a material property: it changes with fluid speed and nature, so keep fan speed fixed throughout.","معامل الحمل في المساحة hA = {v} W/K، وبمساحة 0.10 m² يكون h = {v2} W/m²·K عند سرعة الهواء هذه.","hA = {v} W/K, and with area 0.10 m², h = {v2} W/m²·K at this air speed.","slope","hA","hA","W/K","rot10","معامل الحمل h","Convection coefficient h","W/m²·K"],"1-3":["التحقق من قانون ستيفان-بولتزمان واستخراج εσA من ميل القدرة المشعة ضد T⁴، ثم انبعاثية السطح.","Verify Stefan-Boltzmann law and extract εσA from radiated power against T⁴, then surface emissivity.","سطح مشع مساحته 0.01 m² في حجرة مفرغة، بيرومتر أو ترمومتر إشعاعي، مقياس قدرة مدرج، مصدر تسخين.","Radiating surface of area 0.01 m² in an evacuated chamber, pyrometer, graduated power meter, heater.","ارفع حرارة السطح المطلقة على ست درجات متباعدة، واقرأ القدرة المشعة من المقياس واكتبها بنفسك.","Raise absolute surface temperature over six well-spread settings and read radiated power from the meter yourself.","الحرارة في القانون مطلقة بالكلفن لا بالمئوي، والإشعاع لا يحتاج وسطًا ماديًا لينتقل.","Temperature in the law is absolute kelvin, not Celsius, and radiation needs no material medium.","حاصل εσA = {v} W/K⁴، وبمساحة 0.01 m² تكون الانبعاثية ε = {v2}. القدرة تنفجر مع القوة الرابعة للحرارة المطلقة.","εσA = {v} W/K⁴, and with area 0.01 m² emissivity ε = {v2}. Power explodes with the fourth power of absolute temperature.","slope","εσA","εσA","W/K⁴","epsRad","الانبعاثية ε","Emissivity ε",""],"2-0":["قياس شغل الحد عند ضغط ثابت واستخراج الضغط من ميل الشغل ضد تغير الحجم، مع تمييزه عن شغل العمود.","Measure boundary work at constant pressure and extract pressure from work against volume change, distinguishing it from shaft work.","أسطوانة بمكبس حر وأثقال ثابتة، مقياس حجم، مقياس ضغط، عداد شغل مدرج.","Cylinder with free piston and fixed weights, volume scale, pressure gauge, graduated work meter.","غيّر حجم الغاز على ست درجات متباعدة عند نفس الحمل، واقرأ شغل الحد من العداد واكتبه بنفسك.","Change gas volume over six well-spread settings under the same load and read boundary work from the meter yourself.","شغل الحد مساحة تحت منحنى P-V ويعبر الحدود، فهو ليس خاصية حالة. ثبّت الحمل حتى يبقى الضغط ثابتًا.","Boundary work is area under the P-V curve and crosses the boundary; it is not a state property. Keep the load fixed so pressure stays constant.","ضغط العملية P = {v} kPa، وشغل تغير حجم 2 L عند نفس الضغط {v2} kJ.","Process pressure P = {v} kPa, and work for a 2 L volume change at that pressure is {v2} kJ.","x1000","الضغط P","Pressure P","kPa","dbl","الشغل عند ΔV = 2 L","Work at ΔV = 2 L","kJ"],"2-1":["قياس mcp لتيار أو عينة كتلتها 1 kg من ميل ارتفاع الإنثالبي ضد ارتفاع الحرارة، واستخراج cp.","Measure mcp for a 1 kg sample or stream from enthalpy rise against temperature rise and extract cp.","مسخن تدفق أو مسعر ضغط ثابت، عداد طاقة مدرج، ترمومتران، عينة 1 kg.","Flow heater or constant-pressure calorimeter, graduated energy meter, two thermometers, 1 kg sample.","ارفع الحرارة على ست درجات متباعدة عند ضغط ثابت، واقرأ ارتفاع الإنثالبي واكتبه بنفسك بعد الاستقرار.","Raise temperature over six well-spread settings at constant pressure and read enthalpy rise yourself after settling.","الإنثالبي يجمع الطاقة الداخلية وشغل التدفق، لذلك يحكم التوربينات والمسخنات ذات التدفق المستقر.","Enthalpy combines internal energy and flow work, so it governs turbines and steady-flow heaters.","حاصل mcp = {v} kJ/K، وبكتلة 1 kg تحمل cp القيمة العددية نفسها بوحدة kJ/kg·K، وارتفاع الإنثالبي عند ΔT = 50 K هو {v2} kJ.","mcp = {v} kJ/K; for 1 kg, cp has the same numerical value in kJ/kg·K, and enthalpy rise at ΔT = 50 K is {v2} kJ.","slope","mcp","mcp","kJ/K","retard50","ΔH عند 50 K","ΔH at 50 K","kJ"],"2-2":["قياس الحرارة الكامنة لانصهار مادة مجهولة من ميل الحرارة الممتصة ضد الكتلة المنصهرة عند حرارة ثابتة.","Measure latent heat of fusion of an unknown material from absorbed heat against melted mass at fixed temperature.","مسعر معزول، سخان بعداد طاقة مدرج، ترمومتر، ميزان، عينات من المادة عند نقطة الانصهار.","Insulated calorimeter, heater with graduated energy meter, thermometer, balance, samples at melting point.","اصهر ست كتل متباعدة، واقرأ الحرارة الممتصة من عداد الطاقة واكتبها بنفسك، وراقب ثبات الترمومتر.","Melt six well-spread masses, read absorbed heat from the energy meter yourself, and watch the thermometer stay fixed.","أثناء تغير الطور تذهب الحرارة لفك الروابط لا لرفع الحرارة، فلا تتوقع صعود الترمومتر حتى يكتمل الانصهار.","During phase change heat breaks bonds instead of raising temperature, so the thermometer should not rise until melting completes.","الحرارة الكامنة للمادة L = {v} kJ/kg، وحرارة صهر 0.5 kg منها {v2} kJ.","Latent heat is L = {v} kJ/kg, and melting 0.5 kg needs {v2} kJ.","slope","الحرارة الكامنة L","Latent heat L","kJ/kg","halfSlope","حرارة صهر 0.5 kg","Heat to melt 0.5 kg","kJ"],"2-3":["إعادة تجربة جول: تحويل شغل ميكانيكي معلوم إلى طاقة داخلية واستخراج السعة الحرارية mc من ميل ارتفاع الحرارة ضد الشغل.","Repeat Joule experiment: convert known mechanical work into internal energy and extract heat capacity mc from temperature rise against work.","وعاء معزول بمجداف، كتلة ساقطة وبكرة لقياس الشغل، ترمومتر حساس، عداد شغل مدرج.","Insulated vessel with paddle, falling mass and pulley to meter work, sensitive thermometer, graduated work meter.","أنزل الكتلة على ست درجات شغل متباعدة، واقرأ ارتفاع حرارة الماء من الترمومتر واكتبه بنفسك.","Lower the mass through six well-spread work settings and read the water temperature rise yourself.","اعزل الوعاء جيدًا، فأي حرارة تتسرب للوسط تنقص ارتفاع الحرارة وتفسد مكافئ جول.","Insulate the vessel well; heat leaking to the surroundings reduces the rise and spoils Joule equivalence.","السعة الحرارية mc = {v} kJ/K، وشغل 5 kJ يرفع الحرارة {v2} K. الشغل والحرارة صورتان لطاقة واحدة.","Heat capacity mc = {v} kJ/K, and 5 kJ of work raises temperature by {v2} K. Work and heat are two forms of one energy.","inv","السعة الحرارية mc","Heat capacity mc","kJ/K","x5","ΔT عند شغل 5 kJ","ΔT for 5 kJ work","K"],"3-0":["قياس شغل تمدد متساوي الحرارة واستخراج nRT من ميل الشغل ضد لوغاريتم نسبة الحجم.","Measure isothermal expansion work and extract nRT from work against logarithm of volume ratio.","أسطوانة بمكبس في حمام مائي ثابت الحرارة، مقياس حجم وضغط، عداد شغل مدرج.","Piston cylinder in a constant-temperature bath, volume and pressure scales, graduated work meter.","مدّد الغاز ببطء إلى ست نسب حجم متباعدة، واقرأ الشغل من العداد واكتبه بنفسك.","Expand the gas slowly to six well-spread volume ratios and read the work from the meter yourself.","للغاز المثالي متساوي الحرارة الطاقة الداخلية ثابتة، فكل الشغل الخارج يأتي من حرارة داخلة من الحمام.","For an isothermal ideal gas internal energy is constant, so all work out comes from heat in from the bath.","حاصل nRT = {v} kJ، وعدد المولات عند 300 K تقريبًا {v2} mol.","nRT = {v} kJ, about {v2} mol at 300 K.","slope","nRT","nRT","kJ","molIso","المولات عند 300 K","Moles at 300 K","mol"],"3-1":["دراسة تمدد أديباتي عكسي: التحقق أن نسبة الحرارة تتبع نسبة التمدد بالقوة γ−1، وأن الغاز يبرد رغم عدم خروج حرارة.","Study reversible adiabatic expansion: verify temperature ratio follows expansion ratio to γ−1 and the gas cools with no heat leaving.","أسطوانة معزولة حراريًا بمكبس، مقياس حجم، ترمومتر غاز سريع، مقياس ضغط.","Thermally insulated piston cylinder, volume scale, fast gas thermometer, pressure gauge.","مدّد الغاز المعزول إلى ست نسب حجم متباعدة، واقرأ نسبة الحرارة T2/T1 من مؤشر الجهاز واكتبها بنفسك.","Expand the insulated gas to six well-spread volume ratios and read temperature ratio T2/T1 from the instrument yourself.","أديباتي يعني لا حرارة تعبر الحدود، لا ثبات الحرارة. العزل الجيد شرط التجربة كلها.","Adiabatic means no heat crosses the boundary, not constant temperature. Good insulation is the whole experiment.","عامل العلاقة الأديباتية = {v}، وعند نسبة تمدد 2 تصبح نسبة الحرارة {v2}. الغاز برد لأن الشغل خرج من طاقته الداخلية.","Adiabatic relation factor is {v}; at expansion ratio 2 the temperature ratio is {v2}. The gas cooled because work came from its internal energy.","slope","عامل الأديباتي","Adiabatic factor","","adiab2","T2/T1 عند نسبة 2","T2/T1 at ratio 2",""],"3-2":["قياس شغل دورة كمساحة حلقة P-V واستخراج مدى الحجم الفعال من ميل الشغل ضد مستوى الضغط.","Measure cycle work as P-V loop area and extract effective volume span from work against pressure level.","محرك أو ضاغط صغير براسم P-V، مقياس ضغط، عداد شغل دورة مدرج، حساس موضع مكبس.","Small engine or compressor with P-V plotter, pressure gauge, graduated cycle-work meter, piston position sensor.","غيّر مستوى ضغط الدورة على ست درجات متباعدة مع تثبيت مدى الحجم، واقرأ شغل الدورة واكتبه بنفسك.","Vary cycle pressure level over six well-spread settings at fixed volume span and read cycle work yourself.","مساحة الحلقة المغلقة هي الشغل الصافي، واتجاه الدورة يقرر محركًا أم ثلاجة. لا تقرأ قبل استقرار الدورة.","Closed-loop area is net work, and loop direction decides engine or refrigerator. Do not read before the cycle is steady.","مدى الحجم الفعال = {v} L، وشغل الدورة عند ضغط 250 kPa بنفس المدى {v2} kJ.","Effective volume span is {v} L, and cycle work at 250 kPa with the same span is {v2} kJ.","x1000","مدى الحجم","Volume span","L","x250","الشغل عند 250 kPa","Work at 250 kPa","kJ"],"3-3":["قياس معامل التمدد الحراري لقضيب طوله 1 m من ميل زيادة الطول ضد ارتفاع الحرارة.","Measure thermal expansion coefficient of a 1 m rod from length increase against temperature rise.","قضيب طوله 1 m مثبت من طرف، مقياس إزاحة مدرج أو ميكرومتر، سخان وترمومتر.","1 m rod fixed at one end, graduated displacement gauge or micrometer, heater and thermometer.","سخّن القضيب على ست درجات حرارة متباعدة، واقرأ زيادة الطول من مؤشر مقياس الإزاحة واكتبها بنفسك.","Heat the rod through six well-spread temperature rises and read length increase from the displacement gauge yourself.","التمدد كسري: كل جزء يتمدد بالنسبة نفسها، لذلك تكبر الفجوات مع الأجسام ولا تصغر.","Expansion is fractional: every part grows by the same fraction, so gaps grow with the body.","حاصل αL = {v} mm/K، وبطول 1 m يكون معامل التمدد α = {v2} /K.","αL = {v} mm/K, and for a 1 m rod the expansion coefficient α = {v2} /K.","slope","αL","αL","mm/K","div1000","معامل التمدد α","Expansion coefficient α","/K"],"4-0":["قياس كفاءة محرك حراري حقيقي من ميل الشغل الخارج ضد الحرارة الداخلة، مع حساب الحرارة المرفوضة للخزان البارد.","Measure a real heat-engine efficiency from work out against heat in, accounting for heat rejected to the cold reservoir.","محرك حراري صغير بين خزانين، عداد حرارة داخلة مدرج، دينامومتر لقياس الشغل، ترمومتران.","Small heat engine between two reservoirs, graduated heat-input meter, dynamometer for work, two thermometers.","غيّر الحرارة الداخلة على ست درجات متباعدة، واقرأ الشغل الخارج بعد استقرار المحرك واكتبه بنفسك.","Vary heat input over six well-spread settings and read steady work output yourself.","لا محرك يحوّل كل الحرارة لشغل: الباقي يرفض للخزان البارد، وهذا فرض القانون الثاني لا عيب تصنيع فقط.","No engine converts all heat to work: the rest is rejected to the cold reservoir, imposed by the second law.","كفاءة المحرك η = {v}، أي {v2}% من الحرارة الداخلة تتحول لشغل والباقي يرفض للبارد.","Engine efficiency η = {v}, so {v2}% of heat input becomes work and the rest is rejected cold.","slope","الكفاءة η","Efficiency η","","effPct","الكفاءة بالنسبة المئوية","Efficiency percent","%"],"4-1":["استخراج حرارة الخزان الساخن Th من ميل كفاءة كارنو ضد حرارة الخزان البارد، والتحقق من سقف الكفاءة.","Extract hot-reservoir temperature Th from Carnot efficiency against cold-reservoir temperature and verify the efficiency ceiling.","محرك كارنو مثالي أو محاكاة خزانين، مقياس كفاءة مدرج، ترمومتر خزان بارد، خزان ساخن ثابت.","Ideal Carnot engine or two-reservoir simulator, graduated efficiency meter, cold-reservoir thermometer, fixed hot reservoir.","غيّر حرارة الخزان البارد على ست درجات متباعدة مع تثبيت الساخن، واقرأ الكفاءة القصوى واكتبها بنفسك.","Vary cold-reservoir temperature over six well-spread settings with the hot side fixed and read maximum efficiency yourself.","حرارتا الخزانين بالمطلق دائمًا، وكفاءة كارنو حد أعلى لا يبلغه محرك حقيقي.","Reservoir temperatures are always absolute, and Carnot efficiency is a ceiling no real engine reaches.","حرارة الخزان الساخن Th = {v} K، وكفاءة كارنو عندما Tc = 300 K هي {v2}. كلما دفئ البارد سقط السقف.","Hot-reservoir temperature Th = {v} K, and Carnot efficiency at Tc = 300 K is {v2}. As the cold side warms, the ceiling falls.","negInv","حرارة الخزان الساخن Th","Hot reservoir Th","K","carnot300","η عند Tc = 300 K","η at Tc = 300 K",""],"4-2":["قياس تغير الإنتروبيا في انتقال حرارة عكسي واستخراج حرارة العملية T من ميل ΔS ضد الحرارة المنقولة.","Measure entropy change in reversible heat transfer and extract process temperature T from ΔS against heat transferred.","خزان حراري كبير ثابت الحرارة، عداد حرارة مدرج، مقياس إنتروبيا محاكى، ترمومتر.","Large constant-temperature reservoir, graduated heat meter, simulated entropy meter, thermometer.","انقل الحرارة على ست درجات متباعدة ببطء وعكسيًا، واقرأ تغير الإنتروبيا واكتبه بنفسك.","Transfer heat slowly and reversibly over six well-spread settings and read entropy change yourself.","الإنتروبيا تقيس انتشار الطاقة واتجاه العمليات: إنتروبيا الكون الكلية لا تنقص أبدًا.","Entropy measures energy dispersal and process direction: total entropy of the universe never decreases.","حرارة العملية T = {v} K، وتغير الإنتروبيا عند نقل 3 kJ هو {v2} kJ/K.","Process temperature T = {v} K, and entropy change for 3 kJ transferred is {v2} kJ/K.","inv","حرارة العملية T","Process temperature T","K","x3","ΔS عند 3 kJ","ΔS for 3 kJ","kJ/K"],"4-3":["مقارنة دورات القدرة عمليًا: استخراج كفاءة دورة من ميل القدرة الصافية ضد الحرارة الداخلة عند ثبات ظروف التشغيل.","Compare power cycles in practice: extract cycle efficiency from net power against heat input at fixed operating conditions.","محطة دورة قدرة مصغرة أو محاكاة رانكين وأوتو وديزل، عداد حرارة داخلة، مقياس قدرة صافية مدرج.","Miniature power-cycle plant or Rankine/Otto/Diesel simulator, heat-input meter, graduated net-power meter.","غيّر الحرارة الداخلة على ست درجات متباعدة مع تثبيت ضغوط الدورة وحراراتها، واقرأ القدرة الصافية واكتبها بنفسك.","Vary heat input over six well-spread settings at fixed cycle pressures and temperatures and read net power yourself.","رانكين للبخار وأوتو للبنزين وديزل للضغط العالي، وكلها كارنو مشوهة بقيود عملية لا تتجاوز سقفه.","Rankine is steam, Otto is petrol, Diesel is high compression; all are Carnot distorted by practical limits, never above its ceiling.","كفاءة الدورة η = {v}، أي {v2}%، والقدرة الصافية عند حرارة داخلة 200 MW تتناسب بنفس الميل.","Cycle efficiency η = {v}, or {v2}%, and net power scales with the same slope at any heat input.","slope","كفاءة الدورة η","Cycle efficiency η","","effPct","الكفاءة بالنسبة المئوية","Efficiency percent","%"],"5-0":["قياس معامل أداء ثلاجة ضغط بخار من ميل معدل التبريد ضد الشغل الداخل، مع تتبع مكونات الدورة الأربعة.","Measure vapour-compression refrigerator COP from cooling rate against work input while tracing the four cycle components.","ثلاجة ضغط بخار بمبخر وضاغط ومكثف وصمام تمدد، عداد قدرة مدرج، مقياس معدل تبريد، ترمومترات.","Vapour-compression refrigerator with evaporator, compressor, condenser and expansion valve, graduated power meter, cooling-rate meter, thermometers.","غيّر قدرة الضاغط على ست درجات متباعدة، وانتظر الاستقرار، ثم اقرأ معدل التبريد واكتبه بنفسك.","Vary compressor power over six well-spread settings, wait for steady state, then read cooling rate yourself.","الثلاجة تنقل حرارة موجودة من البارد للساخن بشغل داخل، ولا تخلق البرودة من العدم.","A refrigerator moves existing heat from cold to hot with work input; it does not create cold from nothing.","معامل أداء الثلاجة COP = {v}، ومعدل التبريد عند شغل 2 kW هو {v2} kW.","Refrigerator COP = {v}, and cooling rate at 2 kW work input is {v2} kW.","slope","COP الثلاجة","Refrigerator COP","","dbl","التبريد عند 2 kW","Cooling at 2 kW","kW"],"5-1":["التحقق من COP كارنو للثلاجة عندما الجانب الساخن ثابت عند 300 K، وحسابه عند حرارة باردة معلومة.","Verify Carnot refrigerator COP with the hot side fixed at 300 K and evaluate it at a known cold temperature.","ثلاجة كارنو مثالية أو محاكاة خزانين، مقياس COP مدرج، ترمومتر بارد، خزان ساخن ثابت 300 K.","Ideal Carnot refrigerator or two-reservoir simulator, graduated COP meter, cold thermometer, fixed 300 K hot reservoir.","غيّر حرارة الجانب البارد على ست درجات متباعدة، واقرأ COP من مؤشر الجهاز واكتبه بنفسك.","Vary cold-side temperature over six well-spread settings and read COP from the instrument needle yourself.","COP أكبر من واحد لا يخرق القانون الأول: هو نسبة حرارة منقولة إلى شغل، لا كفاءة تحويل.","COP above one breaks no law: it is heat moved divided by work, not a conversion efficiency.","عامل علاقة COP = {v}، وعند Tc = 270 K يكون COP كارنو = {v2}. كلما اقترب البارد من الساخن قل الشغل اللازم للنقل.","COP relation factor is {v}; at Tc = 270 K Carnot COP = {v2}. The closer cold is to hot, the less work moving heat needs.","slope","عامل علاقة COP","COP relation factor","","x9","COP عند 270 K","COP at 270 K",""],"5-2":["قياس COP مضخة حرارية من ميل الحرارة المسلمة ضد الشغل الداخل، وربطه بـ COP الثلاجة نفسها.","Measure heat-pump COP from heat delivered against work input and relate it to the same machine as a refrigerator.","مضخة حرارية بمبخر خارجي ومكثف داخلي وضاغط، عداد قدرة مدرج، مقياس حرارة مسلمة، ترمومترات.","Heat pump with outdoor evaporator, indoor condenser and compressor, graduated power meter, delivered-heat meter, thermometers.","غيّر قدرة الضاغط على ست درجات متباعدة، واقرأ الحرارة المسلمة للبيت بعد الاستقرار واكتبها بنفسك.","Vary compressor power over six well-spread settings and read heat delivered to the house yourself after settling.","المضخة الحرارية ثلاجة معكوسة الهدف: تسلم للبيت الحرارة المنقولة زائد الشغل نفسه.","A heat pump is a refrigerator with reversed purpose: it delivers moved heat plus the work itself.","COP المضخة الحرارية = {v}، وCOP نفس الآلة كثلاجة = {v2}، والفرق واحد دائمًا لأن الشغل نفسه يتحول لحرارة مسلمة.","Heat-pump COP = {v}; the same machine as a refrigerator has COP = {v2}. The difference is always one because the work itself becomes delivered heat.","slope","COP المضخة الحرارية","Heat-pump COP","","minus1","COP كثلاجة","COP as refrigerator",""],"5-3":["قياس أثر سماكة العزل على الفقد الحراري واستخراج ثابت الفقد من ميل الفقد ضد مقلوب السماكة.","Measure insulation thickness effect on heat loss and extract the loss constant from loss against reciprocal thickness.","غرفة أو خزان ساخن بجدار قابل لتبديل العزل، ألواح عزل بسماكات مختلفة، مقياس فقد حراري مدرج، ترمومتران.","Hot room or tank with interchangeable insulation wall, insulation boards of varied thickness, graduated heat-loss meter, two thermometers.","ركّب ست سماكات عزل متباعدة واحدة بعد أخرى، واقرأ الفقد الحراري المستقر واكتبه بنفسك.","Fit six well-spread insulation thicknesses one at a time and read steady heat loss yourself.","العزل يبطئ التسرب ولا يمنعه، وأكبر مكسب يأتي من أول سماكة ثم يتناقص العائد مع كل إضافة.","Insulation slows leakage, never stops it; the biggest gain comes from the first thickness, then returns diminish.","ثابت الفقد = {v} W·cm، والفقد عند سماكة 4 cm هو {v2} W. مضاعفة السماكة تنصف الفقد تقريبًا.","Loss constant is {v} W·cm, and loss at 4 cm thickness is {v2} W. Doubling thickness roughly halves loss.","slope","ثابت الفقد","Loss constant","W·cm","div4","الفقد عند 4 cm","Loss at 4 cm","W"],"6-0":["قِس ضغط تشبع الماء عند درجات حرارة مختلفة واستخرج ميل كلاوزيوس كلابيرون من رسم لوغاريتم الضغط ضد الحرارة.","Measure water saturation pressure at several temperatures and extract the Clausius-Clapeyron slope from log pressure against temperature.","وعاء ضغط مغلق فيه ماء وبخاره، مقياس ضغط، ترمومتر، حمام تسخين.","Sealed pressure vessel with water and its vapour, pressure gauge, thermometer, heating bath.","سخّن لست درجات متباعدة وانتظر الاتزان، وسجّل ضغط التشبع عند كل درجة، وارسم لوغاريتم الضغط ضد الحرارة؛ الميل هو معامل كلاوزيوس كلابيرون.","Heat to six spread temperatures and wait for equilibrium, record saturation pressure at each, and plot log pressure against temperature; the slope is the Clausius-Clapeyron coefficient.","فرّغ الهواء من الوعاء قبل التسخين، فالهواء المحبوس يضيف ضغطه إلى ضغط البخار ويفسد المنحنى.","Purge air from the vessel before heating, since trapped air adds its pressure to the vapour pressure and spoils the curve.","درجة الحرارة المميزة المستخرجة {v} °C، وضغط التشبع عند 60 °C هو {v2} kPa؛ منحنى التشبع أساس جداول البخار والغلايات والمكثفات.","The extracted characteristic temperature is {v} °C, and saturation pressure at 60 °C is {v2} kPa; the saturation curve underlies steam tables, boilers and condensers.","inv","درجة الحرارة المميزة","Characteristic temperature","°C","satP60","ضغط التشبع عند 60 °C","Saturation pressure at 60 °C","kPa"],"6-1":["قِس الحجم النوعي لخليط ماء وبخار عند جودات مختلفة واستخرج vfg عند الضغط الجوي من ميل الحجم النوعي ضد الجودة.","Measure mixture specific volume at several qualities and extract vfg at atmospheric pressure from the slope against quality.","وعاء مشبع شفاف، مقياس مستوى، ميزان، مقياس ضغط، مصدر حرارة.","Transparent saturated vessel, level gauge, balance, pressure gauge, heat source.","حضّر ست جودات متباعدة، وقِس الحجم النوعي للخليط عند كل جودة، وارسمه ضد الجودة؛ الميل يعطي vfg والتقاطع حجم السائل المشبع.","Prepare six spread qualities, measure mixture specific volume at each, and plot against quality; the slope gives vfg and the intercept saturated-liquid volume.","انتظر اتزان الحرارة والضغط قبل كل قراءة، فالجودة تتغير ما دام التسخين مستمرا.","Wait for temperature and pressure equilibrium before each reading, since quality keeps changing while heating continues.","قيمة vfg المستخرجة {v} m³/kg، وحجم السائل المشبع vf هو {v2} m³/kg؛ البخار يشغل نحو 1600 مرة حجم السائل عند الضغط الجوي.","The extracted vfg is {v} m³/kg, and saturated-liquid volume vf is {v2} m³/kg; steam occupies about 1600 times the liquid volume at atmospheric pressure.","x100","vfg","vfg","m³/kg","interVal","حجم السائل المشبع vf","Saturated-liquid volume vf","m³/kg"],"6-2":["قِس معدلي دخول وخروج خزان تدفق مستقر وتحقق من اتزان الكتلة واستخرج نسبة التدفق من ميل الخارج ضد الداخل.","Measure inlet and outlet rates of a steady-flow tank and extract the flow ratio from outlet against inlet.","خزان تدفق، مقياسا تدفق على الدخول والخروج، صمامات ضبط، مؤشر مستوى.","Flow tank, flow meters on inlet and outlet, control valves, level indicator.","اضبط ستة معدلات دخول متباعدة، وانتظر ثبات المستوى، وسجّل معدل الخروج، وارسمه ضد الداخل؛ الميل هو نسبة التدفق.","Set six spread inlet rates, wait for the level to steady, record outlet rate, and plot against inlet; the slope is the flow ratio.","لا تسجّل قبل ثبات المستوى، فأي تغيّر فيه يعني تراكما داخل الحجم الضابط لا خطأ في القياس.","Do not record before the level steadies, since any change in it means accumulation inside the control volume, not measurement error.","نسبة التدفق المستخرجة {v}، والخروج عند دخول 5 kg/s هو {v2} kg/s؛ أي انحراف عن الواحد يكشف تراكما أو تسربا داخل الحجم الضابط.","The extracted flow ratio is {v}, and outlet at 5 kg/s inlet is {v2} kg/s; any deviation from one reveals accumulation or leakage inside the control volume.","slope","نسبة التدفق","Flow ratio","","x5","الخروج عند دخول 5 kg/s","Outlet at 5 kg/s inlet","kg/s"],"6-3":["قِس سرعة خروج البخار من فوهة عند هبوطات إنثالبي مختلفة وتحقق من قانون الجذر التربيعي واستخرج ثابت السرعة من الميل.","Measure nozzle exit velocity at several enthalpy drops and extract the velocity constant from the square-root slope.","فوهة متقاربة، مصدر بخار مضغوط، مقياسا ضغط وحرارة، أنبوب بيتو لقياس السرعة.","Converging nozzle, pressurised steam source, pressure and temperature gauges, pitot tube for velocity.","اضبط ستة هبوطات إنثالبي متباعدة، وقِس سرعة الخروج عند كل هبوط، وارسمها ضد الجذر التربيعي للهبوط؛ الميل هو ثابت السرعة.","Set six spread enthalpy drops, measure exit velocity at each, and plot against square root of drop; the slope is the velocity constant.","اعزل الفوهة حراريا لأن العملية أدياباتية في النموذج، وقِس السرعة في قلب النفثة لا عند حافتها.","Insulate the nozzle because the model process is adiabatic, and measure velocity in the jet core, not at its edge.","ثابت السرعة المستخرج {v} مطابقا لجذر 2000، وسرعة الخروج عند هبوط 50 kJ/kg هي {v2} m/s؛ الفوهة تحوّل الإنثالبي إلى طاقة حركة في التوربينات والصواريخ.","The extracted velocity constant is {v}, matching the square root of 2000, and exit velocity at 50 kJ/kg drop is {v2} m/s; a nozzle converts enthalpy to kinetic energy in turbines and rockets.","slope","ثابت السرعة","Velocity constant","m/s/√(kJ/kg)","nozzle50","السرعة عند هبوط 50 kJ/kg","Velocity at 50 kJ/kg drop","m/s"],"7-0":["قِس الإكسرجي المدمرة في عملية لاعكوسة عند توليدات إنتروبي مختلفة واستخرج حرارة البيئة من ميل التدمير ضد توليد الإنتروبي.","Measure destroyed exergy at several entropy generations and extract environment temperature from the destruction slope.","محطة حرارية صغيرة، مقاييس حرارة وضغط وتدفق، جدول حساب الإنتروبي.","Small thermal plant, temperature, pressure and flow gauges, entropy calculation table.","شغّل ست حالات لاعكوسية متباعدة، واحسب توليد الإنتروبي والإكسرجي المدمرة لكل حالة، وارسم التدمير ضد التوليد؛ الميل هو حرارة البيئة.","Run six spread irreversible states, compute entropy generation and destroyed exergy for each, and plot destruction against generation; the slope is environment temperature.","ثبّت حالة البيئة المرجعية طوال القياس، فتغيّرها يحرّك كل قيم الإكسرجي معا.","Fix the reference environment state throughout, since changing it shifts every exergy value together.","حرارة البيئة المستخرجة {v} K، والإكسرجي المدمرة عند توليد 0.1 kJ/K هي {v2} kJ؛ الإكسرجي تقيس جودة الطاقة لا كميتها فقط.","Environment temperature extracted is {v} K, and destroyed exergy at 0.1 kJ/K generation is {v2} kJ; exergy measures energy quality, not just quantity.","slope","حرارة البيئة T₀","Environment temperature T₀","K","div10","التدمير عند توليد 0.1 kJ/K","Destruction at 0.1 kJ/K generation","kJ"],"7-1":["قِس نسبة رطوبة هواء عند 25 °C ورطوبات نسبية مختلفة واستخرج نسبة رطوبة التشبع من ميل نسبة الرطوبة ضد الرطوبة النسبية.","Measure humidity ratio at 25 °C and several relative humidities, extracting the saturation humidity ratio from the slope.","حجرة هواء مضبوطة الحرارة، مرطّب، مقياس رطوبة نسبية، ترمومتران جاف ومبلل.","Temperature-controlled air chamber, humidifier, relative-humidity sensor, dry and wet bulb thermometers.","اضبط ست رطوبات نسبية متباعدة عند حرارة ثابتة، وسجّل نسبة الرطوبة عند كل قيمة، وارسمها ضد الرطوبة النسبية؛ الميل يعطي نسبة التشبع.","Set six spread relative humidities at fixed temperature, record humidity ratio at each, and plot against relative humidity; the slope gives the saturation ratio.","ثبّت الحرارة بدقة لأن نسبة التشبع تتغير معها بسرعة، وانتظر اتزان الحجرة قبل كل قراءة.","Hold temperature precisely because saturation ratio changes fast with it, and wait for chamber equilibrium before each reading.","نسبة رطوبة التشبع المستخرجة {v} g/kg، ونسبة الرطوبة عند رطوبة نسبية 50% هي {v2} g/kg؛ وهي أساس تصميم التكييف وتجفيف المحاصيل وتخزين الطعام.","The extracted saturation humidity ratio is {v} g/kg, and humidity ratio at 50% relative humidity is {v2} g/kg; it is the basis of air-conditioning, crop drying and food storage design.","x100","نسبة رطوبة التشبع","Saturation humidity ratio","g/kg","x50mV","نسبة الرطوبة عند 50%","Humidity ratio at 50%","g/kg"],"7-2":["قِس هواء الاحتراق الكامل لكتل بنزين مختلفة واستخرج نسبة الهواء إلى الوقود الستوكيومترية من ميل كتلة الهواء ضد كتلة الوقود.","Measure complete-combustion air for several gasoline masses and extract the stoichiometric air-fuel ratio from the slope of air mass against fuel mass.","موقد اختبار، مقياسا تدفق هواء ووقود، محلل غازات عادم، ميزان وقود.","Test burner, air and fuel flow meters, exhaust-gas analyser, fuel balance.","احرق ست كتل وقود متباعدة، واضبط الهواء حتى يختفي أول أكسيد الكربون، وسجّل كتلة الهواء، وارسمها ضد كتلة الوقود؛ الميل هو النسبة الستوكيومترية.","Burn six spread fuel masses, adjust air until carbon monoxide vanishes, record air mass, and plot against fuel mass; the slope is the stoichiometric ratio.","لا تقترب من الخليط الغني طويلا، فأول أكسيد الكربون سام، واعمل بتهوية كاملة ومراقبة مستمرة للعادم.","Do not stay near a rich mixture, since carbon monoxide is poisonous; work with full ventilation and continuous exhaust monitoring.","نسبة الهواء إلى الوقود المستخرجة {v}، وهواء احتراق عشرة كيلوجرامات وقود {v2} kg؛ وهو الرقم الذي تحافظ عليه وحدات تحكم محركات البنزين.","The extracted air-fuel ratio is {v}, and combustion air for ten kilograms of fuel is {v2} kg; it is the number gasoline engine controllers hold.","slope","نسبة الهواء إلى الوقود","Air-fuel ratio","","x10","هواء احتراق 10 kg وقود","Air for 10 kg fuel","kg"],"7-3":["قِس عدد ماخ لتيار هواء عند سرعات مختلفة واستخرج سرعة الصوت من مقلوب ميل عدد ماخ ضد سرعة الجريان.","Measure Mach number at several stream speeds and extract the speed of sound from the inverse slope.","نفق هواء أو فوهة، أنبوب بيتو، مقياس ضغط، ترمومتر لتصحيح سرعة الصوت.","Wind tunnel or nozzle, pitot tube, pressure gauge, thermometer to correct sound speed.","اضبط ست سرعات جريان متباعدة، وقِس عدد ماخ عند كل سرعة، وارسمه ضد السرعة؛ مقلوب الميل هو سرعة الصوت.","Set six spread flow speeds, measure Mach number at each, and plot against speed; the inverse slope is the speed of sound.","صحّح سرعة الصوت بحرارة الهواء الفعلية، فهي تتغير مع الجذر التربيعي للحرارة المطلقة.","Correct sound speed with actual air temperature, since it varies with the square root of absolute temperature.","سرعة الصوت المستخرجة {v} m/s، وعدد ماخ عند 343 m/s هو {v2}؛ عند ماخ واحد يختنق الجريان في الفوهات ولا يزيد تدفق الكتلة مهما انخفض ضغط الخروج.","The extracted sound speed is {v} m/s, and Mach number at 343 m/s is {v2}; at Mach one flow chokes in nozzles and mass flow stops rising however low exit pressure falls.","inv","سرعة الصوت c","Speed of sound c","m/s","x343","ماخ عند 343 m/s","Mach at 343 m/s",""],"9-0":["العالم الحر: ابنِ محطة حرارية داخل النطاق المعلن واستخرج حرارة الخزان البارد من كفاءة كارنو.","Free world: build a thermal plant inside the published domain and extract cold-reservoir temperature from Carnot efficiency.","محطة حرارية مفتوحة: خزان ساخن، أسطوانة ومكبس، توربين ومولد، خزان بارد، صمامات ومواسير ومقاييس حرارة وكفاءة مدرجة.","Open thermal plant: hot reservoir, piston cylinder, turbine and generator, cold reservoir, valves, pipes, graduated temperature and efficiency instruments.","جرّب أولًا فتح الصمامات ولاحظ اتجاه الحرارة والشغل في التوصيلات، ثم ثبّت الخزان البارد وغيّر حرارة الخزان الساخن على ست درجات متباعدة واقرأ الكفاءة واكتبها بنفسك.","First open the valves and watch heat and work flow through the connections, then fix the cold reservoir, vary hot-reservoir temperature over six well-spread settings, and read efficiency yourself.","حرارتا الخزانين بالمطلق، ولا توصيلة مهما أتقنتها تتجاوز كفاءة كارنو بين الخزانين.","Reservoir temperatures are absolute, and no connection scheme, however clever, beats Carnot efficiency between the reservoirs.","حرارة الخزان البارد Tc = {v} K، وكفاءة المحطة عند Th = 600 K هي {v2}. بكده تكون جمعت القانونين وكارنو والتبريد في محطة واحدة وقست نتيجتك بنفسك.","Cold-reservoir temperature Tc = {v} K, and plant efficiency at Th = 600 K is {v2}. You have combined both laws, Carnot and refrigeration in one plant and measured the result yourself.","neg","حرارة الخزان البارد Tc","Cold reservoir Tc","K","eta600","الكفاءة عند 600 K","Efficiency at 600 K",""]};
var FLOYD_EXTRA={"0-0":["التحقق من قانون أوم على مقاومة مجهولة: قياس التيار بدلالة الجهد واستخراج المقاومة من مقلوب ميل رسم I ضد V.","Verify Ohm's law on an unknown resistor: current against voltage, with resistance from the inverse slope of I against V.","مصدر جهد متغير، مقاومة مجهولة، أميتر على التوالي وفولتميتر على التوازي، أسلاك توصيل.","Variable supply, unknown resistor, ammeter in series and voltmeter in parallel, leads.","غيّر الجهد عند ست قيم متباعدة وسجّل التيار في كل مرة، ثم ارسم I ضد V؛ مقلوب الميل هو المقاومة.","Vary the voltage over six well-spread values, record current each time, then plot I against V; inverse slope is the resistance.","الأميتر دائمًا على التوالي والفولتميتر على التوازي، ولا ترفع الجهد حتى تسخن المقاومة فتنحرف قيمتها.","Ammeter always in series, voltmeter in parallel, and do not heat the resistor until its value drifts.","قيمة المقاومة R = {v} Ω وموصليتها {v2} mS، والتيار يتناسب طرديًا مع الجهد كما يقول أوم.","The resistance is R = {v} Ω with conductance {v2} mS, and current is proportional to voltage as Ohm states.","inv","المقاومة R","Resistance R","Ω","x1000","الموصلية","Conductance","mS"],"0-1":["دراسة قدرة مقاومة وحرارتها: قياس القدرة المبددة بدلالة الجهد واستخراج المقاومة من ميل رسم P ضد V².","Study resistor power and heating: dissipated power against voltage, with resistance from the slope of P against V².","مصدر جهد متغير، مقاومة قدرة، فولتميتر وأميتر أو واطميتر، مقياس حرارة سطحي.","Variable supply, power resistor, voltmeter and ammeter or wattmeter, surface thermometer.","غيّر الجهد عند ست قيم وسجّل القدرة P = VI في كل مرة، ثم ارسم P ضد V² واستخرج المقاومة من مقلوب الميل.","Vary voltage over six values, record P = VI each time, plot P against V² and take resistance from the inverse slope.","راقب حرارة المقاومة ولا تتجاوز قدرتها المقننة، فمضاعفة الجهد تربع الحرارة لا تضاعفها.","Watch resistor temperature and never exceed its power rating: doubling voltage quadruples heating.","المقاومة R = {v} Ω، وعند 10 V تبدد {v2} W حرارة، فاختر قدرتها المقننة فوق ذلك بهامش أمان.","Resistance is R = {v} Ω, dissipating {v2} W at 10 V, so choose a power rating safely above that.","inv","المقاومة R","Resistance R","Ω","x100","القدرة عند 10 V","Power at 10 V","W"],"0-2":["دراسة التوالي والتوازي عمليًا: قياس التيار الكلي لشبكة مقاومات بدلالة جهد المصدر واستخراج مقاومتها المكافئة.","Study series and parallel in practice: total current of a resistor network against supply voltage gives its equivalent resistance.","لوحة مقاومات على التوالي والتوازي، مصدر جهد متغير، أميتر رئيسي وفولتميتر.","Resistor board in series-parallel, variable supply, main ammeter and voltmeter.","غيّر جهد المصدر عند ست قيم وسجّل التيار الكلي الخارج منه، ثم ارسم I ضد V واستخرج المقاومة المكافئة.","Vary supply voltage over six values, record the total current leaving it, plot I against V and extract equivalent resistance.","تأكد أن الأميتر في الخط الرئيسي لا في فرع واحد، فتيار الفرع وحده لا يمثل الشبكة.","Make sure the ammeter sits in the main line, not one branch: a branch current does not represent the network.","المقاومة المكافئة Req = {v} Ω، والشبكة كلها تتصرف أمام المصدر كمقاومة واحدة بهذه القيمة، وموصلية الشبكة {v2} mS.","Equivalent resistance is Req = {v} Ω: the whole network faces the supply as one resistor of that value, and network conductance is {v2} mS.","inv","المقاومة المكافئة Req","Equivalent resistance Req","Ω","x1000","موصلية الشبكة","Network conductance","mS"],"0-3":["التحقق من قانوني كيرشوف في شبكة ذات حلقتين: قياس التيار الرئيسي بدلالة جهد المصدر الأول واستخراج مقاومة الشبكة المكافئة.","Verify Kirchhoff's laws in a two-loop network: main current against the first source gives the network equivalent resistance.","شبكة مقاومتين ومصدرين، أميترات في الفروع، فولتميتر متنقل بين الحلقات.","Two-source resistor network, branch ammeters, voltmeter moved around the loops.","غيّر المصدر E1 عند ست قيم وسجّل التيار الرئيسي، وتحقق في كل مرة أن تيارات العقدة وجهود الحلقة تجمع إلى صفر، ثم ارسم I ضد E1.","Vary source E1 over six values, record main current, check node currents and loop voltages sum to zero each time, then plot I against E1.","انتبه لإشارة الجهد حسب اتجاه عبورك العنصر في الحلقة، فالإشارة نصف القانون.","Mind voltage sign by your traversal direction around the loop: the sign is half the law.","المقاومة المكافئة للشبكة Req = {v} Ω، وكيرشوف حفظ شحنة عند العقدة وحفظ طاقة حول الحلقة، وموصلية الشبكة {v2} mS.","The network equivalent resistance is Req = {v} Ω, with Kirchhoff as charge conservation at nodes and energy around loops, and network conductance is {v2} mS.","inv","المقاومة المكافئة Req","Equivalent resistance Req","Ω","x1000","موصلية الشبكة","Network conductance","mS"],"1-0":["دراسة مقسم الجهد: قياس جهد الخرج بدلالة جهد الدخل واستخراج نسبة المقسم وقيمة المقاومة السفلية مع R1 = 2 kΩ معلومة.","Study the voltage divider: output against input gives the divider ratio and the lower resistor with R1 = 2 kΩ known.","مصدر جهد متغير، مقاومتان R1 معلومة وR2 مجهولة، فولتميتر عالي المقاومة على الخرج.","Variable supply, known R1 and unknown R2, high-resistance voltmeter on the output.","غيّر جهد الدخل عند ست قيم وسجّل جهد الخرج، ثم ارسم Vout ضد Vin؛ الميل هو نسبة المقسم ومنها R2.","Vary input over six values, record output, plot Vout against Vin; slope is the ratio and R2 follows from it.","لا تحمّل الخرج بحمل يسحب تيارًا كبيرًا، فالحمل يوازي R2 ويغير النسبة التي تقيسها.","Do not load the output heavily: a load parallels R2 and changes the very ratio you measure.","نسبة المقسم = {v} وقيمة R2 = {v2} kΩ مع R1 = 2 kΩ، والخرج نسبة ثابتة من الدخل.","Divider ratio is {v} and R2 = {v2} kΩ with R1 = 2 kΩ, output a fixed fraction of input.","none","نسبة المقسم","Divider ratio","","dividerR2","المقاومة السفلية R2","Lower resistor R2","kΩ"],"1-1":["معايرة حساس ضوء LDR في مقسم جهد: قياس جهد الحساس بدلالة مستوى الإضاءة واستخراج حساسيته لكل عقد ضوئي.","Calibrate an LDR light sensor in a divider: sensor voltage against light level gives its sensitivity per decade of lux.","حساس LDR ومقاومة ثابتة على التوالي، مصدر 5 V، مصباح قابل للتعتيم ولوكس ميتر، فولتميتر.","LDR with fixed series resistor, 5 V supply, dimmable lamp with lux meter, voltmeter.","غيّر الإضاءة عند ست قيم متباعدة وسجّل جهد الحساس، ثم ارسم V ضد log(lux)؛ الميل هو الحساسية لكل عقد.","Vary light over six well-spread levels, record sensor voltage, plot V against log(lux); slope is sensitivity per decade.","ثبّت مسافة المصباح واتجاه الحساس، وانتظر استقرار قراءة اللوكس قبل التسجيل.","Fix lamp distance and sensor direction, and wait for the lux reading to settle before recording.","حساسية الحساس = {v} V لكل عقد ضوئي، وعند 1000 lux يقرأ نحو {v2} V، فالاستجابة لوغاريتمية لا خطية.","Sensor sensitivity is {v} V per decade, reading about {v2} V at 1000 lux: the response is logarithmic, not linear.","none","الحساسية","Sensitivity","V/decade","lux1000","الجهد عند 1000 lux","Voltage at 1000 lux","V"],"1-2":["قياس مقاومة مجهولة بقنطرة ويتستون: تتبع انحراف الجلفانومتر بدلالة المقاومة المضبوطة واستخراج قيمة الاتزان من صفر الرسم.","Measure an unknown resistance with a Wheatstone bridge: galvanometer deflection against the set resistance gives the balance value from the graph zero.","قنطرة ويتستون بأذرع معلومة، جلفانومتر صفري، مقاومة متغيرة مدرجة، مصدر جهد صغير.","Wheatstone bridge with known arms, centre-zero galvanometer, graduated variable resistor, small supply.","غيّر المقاومة المضبوطة عند ست قيم حول الاتزان وسجّل انحراف الجلفانومتر بإشارته، ثم ارسم الانحراف ضد المقاومة؛ تقاطع الخط مع الصفر هو قيمة الاتزان.","Vary the set resistance over six values around balance, record signed deflection, plot deflection against resistance; the zero crossing is the balance value.","اقترب من الاتزان تدريجيًا ولا ترفع جهد القنطرة فتتلف الجلفانومتر، والصفر أسهل كشفًا من أي قيمة كبيرة.","Approach balance gradually and keep bridge voltage low to protect the galvanometer: zero is easier to detect than any large value.","مقاومة الاتزان Rx = {v} Ω وحساسية القنطرة {v2} mV/Ω، وعندها Rx = R2·R3/R1 بلا تيار في الكاشف.","Balance resistance is Rx = {v} Ω with bridge sensitivity {v2} mV/Ω, where Rx = R2·R3/R1 and the detector carries no current.","threshold","مقاومة الاتزان Rx","Balance resistance Rx","Ω","none","حساسية القنطرة","Bridge sensitivity","mV/Ω"],"1-3":["دراسة تحميل الفولتميتر: قياس الجهد المقاس بدلالة مقاومة المصدر واستخراج جهد المصدر الحقيقي من ميل الرسم المحوّل.","Study voltmeter loading: measured voltage against source resistance, with true source voltage from the transformed graph slope.","مصدر جهد بمقاومة داخلية قابلة للضبط، فولتميتر مقاومته Rm = 10 kΩ، مقاومات مصدر مدرجة.","Source with adjustable internal resistance, voltmeter of Rm = 10 kΩ, graduated source resistors.","غيّر مقاومة المصدر Rs عند ست قيم وسجّل قراءة الفولتميتر، ثم ارسم Vm ضد Rm/(Rm+Rs)؛ الميل هو جهد المصدر الحقيقي.","Vary source resistance Rs over six values, record the meter reading, plot Vm against Rm/(Rm+Rs); slope is the true source voltage.","القياس نفسه يغير الدائرة: كلما اقتربت Rs من Rm كذبت القراءة أكثر، فاختر عدادًا مقاومته أكبر بكثير من المصدر.","Measurement changes the circuit: as Rs approaches Rm the reading lies more, so choose a meter far stiffer than the source.","جهد المصدر الحقيقي Vs = {v} V، وعند Rs = 5 kΩ يقرأ العداد نحو {v2} V فقط بسبب التحميل.","True source voltage is Vs = {v} V, while at Rs = 5 kΩ the meter reads only about {v2} V because of loading.","none","جهد المصدر Vs","Source voltage Vs","V","twoThirds","القراءة عند Rs = 5 kΩ","Reading at Rs = 5 kΩ","V"],"2-0":["دراسة شحن مكثف عبر مقاومة: قياس جهد المكثف بدلالة الزمن واستخراج جهد المصدر، مع ملاحظة ثابت الزمن τ = RC عند 63% من النهاية.","Study capacitor charging through a resistor: capacitor voltage against time gives the supply, with time constant τ = RC at 63% of final.","مصدر 5 V، مقاومة ومكثف على التوالي مع مفتاح، فولتميتر أو أوسيلوسكوب على المكثف، ساعة إيقاف.","5 V supply, series resistor and capacitor with switch, voltmeter or oscilloscope across the capacitor, stopwatch.","فرّغ المكثف تمامًا ثم أغلق المفتاح وسجّل جهده عند ستة أزمنة متباعدة، ثم ارسم Vc ضد 1−e^(−t/τ)؛ الميل هو جهد المصدر.","Discharge the capacitor fully, close the switch, record voltage at six well-spread times, plot Vc against 1−e^(−t/τ); slope is the supply.","ابدأ من مكثف مفرغ فعلًا في كل محاولة، وتذكر أن الشحن أسي لا خطي: سريع أولًا ثم بطيء.","Start from a truly discharged capacitor each run, and remember charging is exponential, fast first then slow.","جهد المصدر Vs = {v} V، وعند t = τ = 0.55 s يصل المكثف 63% منه أي نحو {v2} V، وبعد خمسة ثوابت زمن يعد مشحونًا عمليًا.","Supply voltage is Vs = {v} V; at t = τ = 0.55 s the capacitor reaches 63% of it, about {v2} V, and after five time constants it counts as charged.","none","جهد المصدر Vs","Supply voltage Vs","V","x063","جهد المكثف عند t = τ","Capacitor voltage at t = τ","V"],"2-1":["قياس حث ملف مجهول: قياس مفاعلته الحثية بدلالة التردد واستخراج الحث L من ميل رسم XL ضد f.","Measure an unknown inductance: inductive reactance against frequency gives L from the slope of XL against f.","مولد إشارة متغير التردد، ملف مجهول، أميتر وفولتميتر مترددان أو أوسيلوسكوب.","Variable-frequency signal generator, unknown inductor, AC ammeter and voltmeter or oscilloscope.","ثبّت سعة الجهد وغيّر التردد عند ست قيم، واحسب XL = V/I في كل مرة، ثم ارسم XL ضد f؛ الميل هو 2πL.","Hold voltage amplitude fixed, vary frequency over six values, compute XL = V/I each time, plot XL against f; slope is 2πL.","لا ترفع التيار حتى يسخن سلك الملف، وانتبه أن مقاومة السلك تضيف جزءًا حقيقيًا صغيرًا للممانعة.","Do not heat the coil wire with excess current, and note winding resistance adds a small real part to impedance.","حث الملف L = {v} mH، ومفاعلته تنمو بتناسب مع التردد عكس المكثف تمامًا.","Inductance is L = {v} mH, with reactance about {v2} Ω at 500 Hz, growing in proportion to frequency, opposite a capacitor.","div2pi_mH","الحث L","Inductance L","mH","x500","المفاعلة عند 500 Hz","Reactance at 500 Hz","Ω"],"2-2":["رسم خاصية دايود سيليكون: قياس تياره بدلالة جهده الأمامي واستخراج تياره عند جهد الركبة 0.65 V.","Plot a silicon diode characteristic: current against forward voltage gives its current at the 0.65 V knee.","مصدر جهد صغير متغير، دايود سيليكون، مقاومة تحديد تيار، أميتر مللي أمبير وفولتميتر على الدايود.","Small variable supply, silicon diode, current-limiting resistor, milliammeter and voltmeter across the diode.","ارفع جهد الدايود ببطء عند ست قيم حول الركبة وسجّل التيار، ثم ارسم I ضد e^((V−0.65)/0.05)؛ الميل هو التيار عند 0.65 V.","Raise diode voltage slowly over six values around the knee, record current, plot I against e^((V−0.65)/0.05); slope is current at 0.65 V.","مقاومة تحديد التيار إلزامية، فبعد الركبة يقفز التيار أسيًا وقد يحترق الدايود بزيادة جهد صغيرة.","A current-limiting resistor is mandatory: past the knee current leaps exponentially and a small voltage rise can burn the diode.","تيار الدايود عند 0.65 V هو {v} mA، والخاصية أسية ناعمة لا مفتاح يفتح فجأة عند 0.7 V.","Diode current at 0.65 V is {v} mA, rising to about {v2} mA at 0.70 V: a smooth exponential, not a switch snapping on at 0.7 V.","none","التيار عند 0.65 V","Current at 0.65 V","mA","diode07","التيار عند 0.70 V","Current at 0.70 V","mA"],"2-3":["دراسة تقويم موجة كاملة وتنعيمها بمكثف: قياس جهد التموج بدلالة تيار الحمل واستخراج سعة مكثف التنعيم.","Study full-wave rectification with capacitor smoothing: ripple voltage against load current gives the smoothing capacitance.","محول ومقوم موجة كاملة 50 Hz، مكثف تنعيم، حمل متغير، أوسيلوسكوب لقياس التموج من قمة لقمة.","Transformer with 50 Hz full-wave rectifier, smoothing capacitor, variable load, oscilloscope for peak-to-peak ripple.","غيّر تيار الحمل عند ست قيم وسجّل جهد التموج على الأوسيلوسكوب، ثم ارسم Vr ضد I؛ من الميل 1/(2fC) تستخرج السعة.","Vary load current over six values, record ripple on the oscilloscope, plot Vr against I; capacitance follows from slope 1/(2fC).","قِس التموج من قمة لقمة لا قيمته الفعالة، وانتبه لقطبية مكثف التنعيم الإلكتروليتي.","Measure ripple peak-to-peak, not RMS, and mind the electrolytic smoothing capacitor polarity.","سعة مكثف التنعيم C = {v} µF، والتموج ينمو مع تيار الحمل ويقل كلما كبرت السعة.","Smoothing capacitance is C = {v} µF, with ripple about {v2} V at 50 mA load, growing with load current and falling as capacitance rises.","rippleC","سعة التنعيم C","Smoothing capacitance C","µF","x50mV","التموج عند 50 mA","Ripple at 50 mA","V"],"3-0":["دراسة الترانزستور كمفتاح في المنطقة النشطة: قياس تيار المجمع بدلالة تيار القاعدة واستخراج كسب التيار β.","Study the transistor switch in its active region: collector current against base current gives current gain β.","ترانزستور NPN، مقاومة قاعدة متغيرة ومقاومة مجمع مع ليد، مصدر جهد، أميتران للقاعدة والمجمع.","NPN transistor, variable base resistor, collector resistor with LED, supply, base and collector ammeters.","غيّر تيار القاعدة عند ست قيم صغيرة وسجّل تيار المجمع، ثم ارسم Ic ضد Ib؛ الميل هو β.","Vary base current over six small values, record collector current, plot Ic against Ib; slope is β.","ابقَ قبل التشبع أثناء القياس، فعند التشبع يحد الحمل التيار ولا تعود العلاقة Ic = βIb صالحة.","Stay below saturation while measuring: once saturated the load limits current and Ic = βIb no longer holds.","كسب التيار β = {v}، فتيار قاعدة 0.5 mA يقود تيار مجمع نحو {v2} mA يضيء الليد بقوة.","Current gain is β = {v}, so 0.5 mA of base current drives about {v2} mA of collector current to light the LED brightly.","none","كسب التيار β","Current gain β","","halfSlope","تيار المجمع عند Ib = 0.5 mA","Collector current at Ib = 0.5 mA","mA"],"3-1":["قياس كسب جهد مضخم ترانزستور أحادي المرحلة: قياس سعة الخرج بدلالة سعة الدخل واستخراج الكسب Av.","Measure voltage gain of a single-stage transistor amplifier: output amplitude against input amplitude gives Av.","مضخم ترانزستور بمقاومة مجمع Rc = 1 kΩ، مولد إشارة، أوسيلوسكوب بقناتين للدخل والخرج.","Transistor amplifier with Rc = 1 kΩ, signal generator, dual-channel oscilloscope for input and output.","غيّر سعة الدخل عند ست قيم صغيرة وسجّل سعة الخرج قبل القص، ثم ارسم Vout ضد Vin؛ الميل بالفولت لكل مللي فولت ومنه الكسب.","Vary input amplitude over six small values, record output before clipping, plot Vout against Vin; slope in V per mV gives the gain.","راقب موجة الخرج على الأوسيلوسكوب وتوقف قبل قص القمم، فالقص يكذب الكسب المقاس.","Watch the output waveform and stop before peaks clip: clipping falsifies the measured gain.","كسب الجهد Av = {v}، فدخل 50 mV يخرج نحو {v2} V ما دامت الموجة بعيدة عن حدود التغذية.","Voltage gain is Av = {v}, so 50 mV in gives about {v2} V out while the waveform stays clear of the supply rails.","x1000","كسب الجهد Av","Voltage gain Av","","x50mV","الخرج عند دخل 50 mV","Output at 50 mV input","V"],"3-2":["دراسة منظم جهد بالزينر: قياس جهد الخرج بدلالة جهد الدخل واستخراج جهد الزينر Vz وميل التنظيم.","Study a zener voltage regulator: output against input gives zener voltage Vz and the regulation slope.","مصدر دخل متغير، مقاومة سلسلة لتحديد التيار، دايود زينر 5.1 V، حمل وفولتميتر على الخرج.","Variable input supply, series current-limiting resistor, 5.1 V zener diode, load and output voltmeter.","ارفع جهد الدخل عند ست قيم فوق جهد الزينر وسجّل الخرج، ثم ارسم Vout ضد Vin؛ المقطع هو Vz والميل ميل التنظيم.","Raise input over six values above the zener voltage, record output, plot Vout against Vin; intercept is Vz and slope is regulation.","لا توصل الزينر بالمصدر مباشرة أبدًا، فمقاومة السلسلة هي التي تحد تياره وتحميه في الانهيار العكسي.","Never connect the zener straight to a supply: the series resistor limits its current and protects it in reverse breakdown.","جهد الزينر Vz = {v} V وميل التنظيم {v2}% فقط، فالخرج شبه ثابت رغم تغير الدخل من 8 إلى 20 V.","Zener voltage is Vz = {v} V with only {v2}% regulation slope, so output stays near constant as input moves from 8 to 20 V.","inter","جهد الزينر Vz","Zener voltage Vz","V","effPct","ميل التنظيم","Regulation slope","%"],"3-3":["تتبع نقطة تشغيل ترانزستور على خط الحمل: قياس جهد المجمع بدلالة انحياز القاعدة واستخراج β مع Rc = 1 kΩ وجهد التغذية.","Track a transistor operating point on its load line: collector voltage against base bias gives β with Rc = 1 kΩ, plus the supply voltage.","ترانزستور NPN بمقاومة مجمع Rc = 1 kΩ، انحياز قاعدة متغير بالميكروأمبير، فولتميتر على المجمع.","NPN transistor with Rc = 1 kΩ, variable microamp base bias, voltmeter on the collector.","غيّر انحياز القاعدة عند ست قيم وسجّل جهد المجمع، ثم ارسم Vc ضد Ib؛ المقطع هو Vcc والميل سالب βRc.","Vary base bias over six values, record collector voltage, plot Vc against Ib; intercept is Vcc and slope is −βRc.","نقطة تشغيل قريبة من التشبع أو القطع تقص الإشارة من جهة واحدة، فاخترها قرب منتصف خط الحمل للتضخيم.","A Q-point near saturation or cutoff clips the signal on one side, so choose it near the load-line middle for amplification.","كسب التيار β = {v} وجهد التغذية Vcc = {v2} V، ورفع الانحياز يسحب نقطة التشغيل من القطع نحو التشبع.","Current gain is β = {v} with supply Vcc = {v2} V, and raising bias pulls the operating point from cutoff toward saturation.","negx1000","كسب التيار β","Current gain β","","inter","جهد التغذية Vcc","Supply voltage Vcc","V"],"4-0":["دراسة حماية الفيوز: قياس قدرة تسخين سلك الفيوز بدلالة تيار العطل واستخراج مقاومة سلكه.","Study fuse protection: fuse-wire heating power against fault current gives the wire resistance.","مصدر تيار قابل للضبط، سلك فيوز في حامل، فولتميتر على الفيوز وأميتر، مصباح حمل.","Adjustable current source, fuse wire in holder, voltmeter across the fuse with ammeter, lamp load.","ارفع التيار عند ست قيم دون حد الانصهار وسجّل قدرة التسخين P = VI، ثم ارسم P ضد I²؛ الميل هو مقاومة السلك.","Raise current over six values below melting, record heating power P = VI, plot P against I²; slope is wire resistance.","لا تستبدل فيوزًا محترقًا بآخر أكبر دون علاج سبب القصر، فالفيوز أضعف حلقة مقصودة لحماية الأسلاك.","Never replace a blown fuse with a larger one without fixing the short: the fuse is the deliberate weakest link protecting wiring.","مقاومة سلك الفيوز Rf = {v} Ω، وعند تيار عطل 5 A يبدد {v2} W فينصهر قبل أن تحترق الأسلاك.","Fuse-wire resistance is Rf = {v} Ω, dissipating {v2} W at 5 A fault current so it melts before the wiring burns.","none","مقاومة الفيوز Rf","Fuse resistance Rf","Ω","x25","قدرة التسخين عند 5 A","Heating power at 5 A","W"],"4-1":["التحكم في سرعة محرك بـ PWM: قياس سرعة المحرك بدلالة دورة التشغيل واستخراج سرعته عند الدورة الكاملة.","Control motor speed with PWM: motor speed against duty cycle gives full-duty speed.","مصدر 12 V، مفتاح MOSFET يقوده مولد PWM، محرك DC مع دايود حماية، تاكوميتر أو حساس سرعة.","12 V supply, MOSFET switch driven by a PWM generator, DC motor with protection diode, tachometer or speed sensor.","غيّر دورة التشغيل عند ست قيم وسجّل سرعة المحرك بعد استقرارها، ثم ارسم السرعة ضد الدورة؛ الميل هو السرعة لكل بالمائة.","Vary duty cycle over six values, record settled motor speed, plot speed against duty; slope is speed per percent.","دايود الحماية الموازي للمحرك إلزامي، فجهد الحث العكسي عند القطع يتلف المفتاح بدونه.","The protection diode across the motor is mandatory: inductive kickback at switch-off destroys the switch without it.","سرعة المحرك عند دورة كاملة {v} rpm، وعند دورة 50% نحو {v2} rpm، والسرعة تتبع متوسط الجهد Vavg = D·Vs بكفاءة لأن المفتاح إما مفتوح تمامًا أو مغلق تمامًا.","Full-duty motor speed is {v} rpm, and about {v2} rpm at 50% duty; speed follows average voltage Vavg = D·Vs efficiently because the switch is fully on or fully off.","x100","السرعة عند دورة 100%","Speed at 100% duty","rpm","x50mV","السرعة عند دورة 50%","Speed at 50% duty","rpm"],"4-2":["دراسة محول خافض: قياس جهد الثانوي بدلالة جهد الابتدائي واستخراج نسبة اللفات وعدد لفات الثانوي مع Np = 200 لفة.","Study a step-down transformer: secondary voltage against primary gives turns ratio and secondary turns with Np = 200 turns.","مصدر متردد متغير، محول بابتدائي معلوم اللفات، فولتميتران مترددان على الابتدائي والثانوي.","Variable AC supply, transformer with known primary turns, AC voltmeters on primary and secondary.","غيّر جهد الابتدائي عند ست قيم وسجّل جهد الثانوي بلا حمل، ثم ارسم Vs ضد Vp؛ الميل هو نسبة اللفات.","Vary primary voltage over six values, record unloaded secondary voltage, plot Vs against Vp; slope is the turns ratio.","المحول لا يعمل بتيار مستمر ثابت لأنه يحتاج تدفقًا متغيرًا، ولا تتجاوز جهد الابتدائي المقنن فيتشبع القلب.","A transformer cannot work on steady DC because it needs changing flux, and exceeding rated primary voltage saturates the core.","نسبة اللفات Ns/Np = {v} وعدد لفات الثانوي Ns = {v2} لفة، فالمحول خافض للنصف.","Turns ratio Ns/Np = {v} with secondary turns Ns = {v2}, a half step-down transformer.","none","نسبة اللفات Ns/Np","Turns ratio Ns/Np","","x200","لفات الثانوي Ns","Secondary turns Ns","turns"],"4-3":["قياس كفاءة محول قدرة: قياس قدرة الخرج بدلالة قدرة الدخل واستخراج الكفاءة والقدرة المفقودة حرارة.","Measure power-converter efficiency: output power against input power gives efficiency and heat loss.","محول قدرة DC-DC، واطميتران أو فولتميتر وأميتر على الدخل والخرج، حمل متغير.","DC-DC power converter, wattmeters or voltmeter-ammeter pairs on input and output, variable load.","غيّر قدرة الدخل عند ست قيم وسجّل قدرة الخرج بعد استقرار الحرارة، ثم ارسم Pout ضد Pin؛ الميل هو الكفاءة.","Vary input power over six values, record output after thermal settling, plot Pout against Pin; slope is efficiency.","احسب كل قدرات الدخل المساعدة، فكفاءة فوق 100% تعني دائمًا قدرة منسية لا معجزة.","Count every auxiliary input power: efficiency above 100% always means a forgotten input, never a miracle.","كفاءة المحول η = {v}%، وعند دخل 50 W يفقد {v2} W حرارة يجب تتبعها وتبريدها.","Converter efficiency is η = {v}%, losing {v2} W as heat at 50 W input that must be traced and cooled.","effPct","الكفاءة η","Efficiency η","%","loss50","الفقد عند دخل 50 W","Loss at 50 W input","W"],"5-0":["دراسة بوابة AND بجهود حقيقية: تثبيت الدخل B عاليًا وقياس خرج البوابة بدلالة جهد الدخل A واستخراج مستوى المنطق العالي.","Study an AND gate with real voltages: hold input B high, measure output against input A voltage, and extract the logic high level.","بوابة AND بتغذية 5 V، مصدر متغير للدخل A ومفتاح للدخل B، فولتميتر أو ليد على الخرج.","AND gate on 5 V supply, variable source for input A and switch for input B, voltmeter or LED on output.","ثبّت B عاليًا وارفع جهد A عند ست قيم عبر العتبة وسجّل الخرج، ثم ارسم Vout ضد VA ولاحظ قفزة الخرج قرب 2.5 V.","Hold B high, raise A voltage over six values across threshold, record output, plot Vout against VA and note the output jump near 2.5 V.","لا تترك أي دخل بوابة عائمًا دون مستوى محدد، فالعائم يقرأ ضوضاء ويتصرف بعشوائية.","Never leave a gate input floating with no defined level: a floating input reads noise and behaves randomly.","مستوى المنطق العالي {v} V، وعتبة التبديل قرب {v2} V، والخرج لا يرتفع إلا بعد عبور A للعتبة مع B عاليًا: ده عقد بوابة AND.","Logic high level is {v} V with switching threshold near {v2} V, and output rises only after A crosses threshold with B high: that is the AND contract.","none","مستوى المنطق العالي","Logic high level","V","halfSlope","عتبة التبديل التقريبية","Approximate switching threshold","V"],"5-1":["التحقق من جدول حقيقة بوابة XOR: تطبيق متجهات اختبار متتالية وقياس الخرج واستخراج مستوى المنطق العالي.","Verify an XOR gate truth table: apply successive test vectors, measure output, and extract the logic high level.","بوابة XOR بتغذية 5 V، مفتاحا دخل A وB، ليد وفولتميتر على الخرج.","XOR gate on 5 V supply, input switches A and B, LED and voltmeter on output.","طبّق متجهات الاختبار من 0 إلى 6 بالترتيب، حيث يمثل كل كود تركيبة A وB دوريًا، وسجّل الخرج في كل مرة وقارنه بجدول الحقيقة.","Apply test vectors 0 to 6 in order, each code cycling an A-B combination, record output each time and compare with the truth table.","اختبر كل التركيبات لا حالة واحدة، فالحكم على بوابة من حالة واحدة تخمين لا قياس.","Test every combination, not one case: judging a gate from a single case is guessing, not measuring.","مستوى المنطق العالي {v} V، والخرج عند تساوي الدخلين {v2} V، فلا يرتفع إلا حين يختلف الدخلان كما يقول جدول حقيقة XOR.","Logic high level is {v} V, output with equal inputs is {v2} V, and it rises only when inputs differ, as the XOR truth table states.","none","مستوى المنطق العالي","Logic high level","V","zero","الخرج عند تساوي الدخلين","Output with equal inputs","V"],"5-2":["دراسة خاصية موسفت: قياس تيار المصرف بدلالة جهد البوابة واستخراج عامل الناقلية k فوق عتبة Vth = 2 V.","Study MOSFET characteristic: drain current against gate voltage gives transconductance factor k above threshold Vth = 2 V.","موسفت قناة N، مصدر بوابة متغير ومصدر مصرف ثابت، أميتر مصرف وفولتميتر بوابة، مقاومة تحديد.","N-channel MOSFET, variable gate supply and fixed drain supply, drain ammeter and gate voltmeter, limiting resistor.","ارفع جهد البوابة عند ست قيم فوق العتبة وسجّل تيار المصرف، ثم ارسم Id ضد (Vgs−Vth)²؛ الميل هو k.","Raise gate voltage over six values above threshold, record drain current, plot Id against (Vgs−Vth)²; slope is k.","البوابة معزولة فلا تسحب تيارًا يذكر، لكنها حساسة للكهرباء الساكنة فالمس الأرضي قبل الإمساك بالموسفت.","The gate is insulated and draws almost no current, but it is static-sensitive: touch ground before handling the MOSFET.","عامل الناقلية k = {v} mA/V²، وعند Vgs = 6 V يمر تيار مصرف نحو {v2} mA، فالموسفت مفتاح يتحكم فيه الجهد لا التيار.","Transconductance factor is k = {v} mA/V², with drain current about {v2} mA at Vgs = 6 V: a voltage-controlled switch, not current-controlled.","none","عامل الناقلية k","Transconductance factor k","mA/V²","x16","تيار المصرف عند Vgs = 6 V","Drain current at Vgs = 6 V","mA"],"5-3":["معايرة محول رقمي تناظري DAC بأربعة بتات: قياس جهد الخرج بدلالة كود الدخل واستخراج حجم الخطوة وجهد المرجع.","Calibrate a 4-bit DAC: output voltage against input code gives step size and reference voltage.","محول DAC بأربعة بتات ومفاتيح كود، جهد مرجع، فولتميتر دقيق على الخرج.","4-bit DAC with code switches, reference voltage, accurate voltmeter on output.","غيّر كود الدخل عند ست قيم متباعدة وسجّل جهد الخرج، ثم ارسم Vout ضد الكود؛ الميل هو حجم الخطوة ومنه Vref.","Vary input code over six well-spread values, record output voltage, plot Vout against code; slope is step size and Vref follows.","توقع خرجًا مدرجًا لا ناعمًا تمامًا، فدقة المحول بعدد بتاته وجهد مرجعه.","Expect stepped output, never perfectly smooth: resolution is set by bits and reference voltage.","حجم الخطوة = {v} V وجهد المرجع Vref = {v2} V، والمدى الكامل عند الكود 15 هو 15 خطوة.","Step size is {v} V with reference Vref = {v2} V, and full scale at code 15 is 15 steps.","none","حجم الخطوة","Step size","V","x16","جهد المرجع Vref","Reference voltage Vref","V"],"6-0":["تغيير مقاومة مجمع مضخم باعث مشترك وقياس كسب الجهد عند كل قيمة، واستخراج الناقلية gm من ميل رسم الكسب ضد مقاومة المجمع.","Vary the collector resistance of a common-emitter amplifier, measure voltage gain at each value, and extract transconductance gm from the slope of gain against collector resistance.","ترانزستور NPN بنقطة انحياز ثابتة، مقاومات مجمع قابلة للتبديل من 1 إلى 7 kΩ، مولد إشارة، أوسيلوسكوب بقناتين لقياس الدخل والخرج.","NPN transistor at a fixed bias point, switchable collector resistors from 1 to 7 kΩ, signal generator, and a dual-channel oscilloscope for input and output.","ثبّت انحياز القاعدة وتيار المجمع، غيّر Rc عند ست قيم متباعدة، قِس Av = Vout/Vin بإشارة صغيرة قبل أي تشويه، وارسم Av ضد Rc: الميل هو gm بالملي سيمنز حين تكون Rc بالكيلو أوم.","Hold base bias and collector current fixed, step Rc over six spread values, measure Av = Vout/Vin with a small signal before any distortion, and plot Av against Rc: the slope is gm in millisiemens when Rc is in kilohms.","الناقلية gm تعتمد على تيار المجمع نفسه، فأي انجراف في الانحياز يغيّر الميل. ابقَ بعيدًا عن التشبع والقطع حتى لا ينقص الكسب المقاس عن الحقيقي.","Transconductance gm depends on collector current itself, so bias drift changes the slope. Stay clear of saturation and cutoff so measured gain is not clipped below the true value.","الناقلية gm = {v} mS، وعند Rc = 5 kΩ يبلغ الكسب نحو {v2}. من gm وحدها يصمم المهندس كسب أي مرحلة باعث مشترك باختيار مقاومة المجمع.","Transconductance is gm = {v} mS, giving a gain near {v2} at Rc = 5 kΩ. From gm alone an engineer designs any common-emitter stage gain by choosing the collector resistor.","none","الناقلية gm","Transconductance gm","mS","x5","الكسب عند Rc = 5 kΩ","Gain at Rc = 5 kΩ",""],"6-1":["قياس تيار مصرف MOSFET عند جهود بوابة مختلفة فوق العتبة، واستخراج ثابت k من ميل رسم Id ضد مربع جهد التجاوز، مع الناقلية عند نقطة تشغيل معلومة.","Measure MOSFET drain current at several gate voltages above threshold, extract constant k from the slope of Id against squared overdrive, with transconductance at a known operating point.","ترانزستور MOSFET قناة N، مصدر جهد بوابة متغير، مصدر جهد مصرف ثابت، أميتر ملي أمبير في المصرف وفولتميتر على البوابة.","N-channel MOSFET, variable gate supply, fixed drain supply, milliamp meter in the drain and voltmeter on the gate.","ارفع Vgs من العتبة 2 V عند ست قيم متباعدة، سجّل Id، وارسم Id ضد (Vgs − Vth)²: خط مستقيم ميله k، ومنه الناقلية عند أي نقطة gm = 2k(Vgs − Vth).","Raise Vgs from the 2 V threshold over six spread values, record Id, and plot Id against (Vgs − Vth)²: a straight line of slope k, from which gm = 2k(Vgs − Vth) at any point.","أبقِ Vds عاليًا بما يكفي لبقاء الترانزستور في التشبع طوال القياس، والمس الأرضي قبل مناولة البوابة لأنها حساسة للكهرباء الساكنة ومعزولة لا تسحب تيارًا يذكر.","Keep Vds high enough that the transistor stays in saturation throughout, and touch ground before handling the gate: it is static-sensitive and insulated, drawing almost no current.","ثابت النقل k = {v} mA/V²، والناقلية عند Vgs = 3 V هي {v2} mS. المنحنى التربيعي ده هو قلب تصميم الدوائر المتكاملة الحديثة كلها.","Transfer constant k = {v} mA/V², with transconductance {v2} mS at Vgs = 3 V. This square-law curve is the heart of all modern integrated-circuit design.","none","ثابت النقل k","Transfer constant k","mA/V²","dbl","الناقلية عند Vgs = 3 V","Transconductance at Vgs = 3 V","mS"],"6-2":["قياس خرج مضخم عمليات عاكس عند جهود دخل مختلفة، واستخراج مقدار الكسب Rf/Rin من الميل السالب، ومنه مقاومة التغذية الراجعة مع Rin معلومة.","Measure an inverting op-amp output at several input voltages, extract gain magnitude Rf/Rin from the negative slope, and from it the feedback resistance with Rin known.","مضخم عمليات بتغذية مزدوجة ±12 V، مقاومة دخل Rin = 10 kΩ، مقاومة تغذية راجعة مجهولة، مصدر دخل متغير وأوسيلوسكوب على الخرج.","Op-amp on dual ±12 V supplies, input resistor Rin = 10 kΩ, unknown feedback resistor, variable input source and oscilloscope on the output.","غيّر Vin عند ست قيم صغيرة متباعدة، سجّل Vout ولاحظ إشارته السالبة وانعكاس طوره، وارسم Vout ضد Vin: الميل هو −Rf/Rin والأرضي الافتراضي عند عقدة الدخل يثبت العلاقة.","Step Vin over six small spread values, record Vout noting its negative sign and phase inversion, and plot Vout against Vin: the slope is −Rf/Rin, held by the virtual earth at the input node.","لا تدفع الخرج إلى قضبان التغذية: التشبع يقص المنحنى ويخفي الكسب الحقيقي. ولاحظ أن كسب الحلقة المغلقة تحدده المقاومات لا المضخم نفسه.","Do not drive the output past the supply rails: saturation clips the curve and hides true gain. Note that closed-loop gain is set by the resistors, not the op-amp itself.","مقدار الكسب Rf/Rin = {v}، فتكون مقاومة التغذية الراجعة Rf = {v2} kΩ مع Rin = 10 kΩ. التغذية الراجعة السالبة تجعل الكسب دقيقًا ومستقرًا بالمقاومات وحدها.","Gain magnitude Rf/Rin = {v}, so feedback resistance Rf = {v2} kΩ with Rin = 10 kΩ. Negative feedback makes gain accurate and stable from resistors alone.","neg","مقدار الكسب Rf/Rin","Gain magnitude Rf/Rin","","negx10","مقاومة التغذية الراجعة Rf","Feedback resistance Rf","kΩ"],"6-3":["تغيير مقاومة مرشح تمرير منخفض نشط وقياس تردد القطع عند كل قيمة، واستخراج سعة المكثف من ميل رسم fc ضد مقلوب المقاومة.","Vary the resistance of an active low-pass filter, measure cutoff frequency at each value, and extract the capacitance from the slope of fc against reciprocal resistance.","مضخم عمليات بمرشح RC، مقاومات قابلة للتبديل من 1 إلى 7 kΩ، مكثف مجهول قرب 0.1 µF، مولد إشارة وأوسيلوسكوب بقناتين.","Op-amp RC filter, switchable resistors from 1 to 7 kΩ, unknown capacitor near 0.1 µF, signal generator and dual-channel oscilloscope.","عند كل مقاومة امسح التردد حتى يهبط الخرج إلى 0.707 من كسبه عند التردد المنخفض: ده تردد القطع fc. سجّله عند ست مقاومات وارسم fc ضد 1/R، فالميل هو 1/(2πC).","At each resistance sweep frequency until output falls to 0.707 of its low-frequency gain: that is cutoff fc. Record it at six resistances and plot fc against 1/R; the slope is 1/(2πC).","قارن دائمًا بكسب التردد المنخفض لا بجهد الدخل مباشرة، وثبّت سعة الدخل أثناء المسح حتى لا يختلط هبوط المرشح بتغير المصدر.","Always compare with the low-frequency gain, not directly with input voltage, and hold input amplitude fixed during the sweep so filter roll-off is not confused with source drift.","سعة المكثف C = {v} µF، وتردد القطع عند R = 1 kΩ هو {v2} kHz. المرشحات النشطة بالعلاقة دي تفصل الإشارة عن الضوضاء في الصوت والاتصالات.","Capacitance is C = {v} µF, with cutoff {v2} kHz at R = 1 kΩ. Active filters on this relation separate signal from noise in audio and communications.","rc159","سعة المكثف C","Capacitance C","µF","div1000","تردد القطع عند 1 kΩ","Cutoff at 1 kΩ","kHz"],"7-0":["تغيير سعة شبكة مذبذب جسر فين وقياس تردد الاهتزاز عند كل قيمة، واستخراج مقاومة الشبكة من ميل رسم التردد ضد مقلوب السعة.","Vary the capacitance of a Wien-bridge oscillator network, measure oscillation frequency at each value, and extract network resistance from the slope of frequency against reciprocal capacitance.","مضخم عمليات بشبكة RC مزدوجة، مكثفات قابلة للتبديل، كسب مضبوط قرب 3، أوسيلوسكوب وعداد تردد أو قياس زمن الدورة.","Op-amp with twin RC network, switchable capacitors, gain set near 3, oscilloscope and frequency counter or period measurement.","غيّر C عند ست قيم متباعدة، قِس زمن الدورة على الأوسيلوسكوب واحسب f = 1/T، وارسم f ضد 1/C: الميل هو 1/(2πR) ومقاومة الشبكة تخرج منه.","Step C over six spread values, measure period on the oscilloscope and compute f = 1/T, then plot f against 1/C: the slope is 1/(2πR) and network resistance follows.","اضبط كسب المضخم قرب 3 بالظبط: أقل من كده الاهتزاز ما يبدأش، وأكتر منه الموجة تتشوه. وطابق قيمتي R وقيمتي C في الشبكة حتى تصدق العلاقة.","Set amplifier gain near exactly 3: below it oscillation never starts, above it the wave distorts. Match both R values and both C values in the network so the relation holds.","مقاومة الشبكة R = {v} kΩ، والتردد عند C = 0.01 µF هو {v2} Hz. المذبذب بيولّد إشارة جيبية نظيفة من التغذية الراجعة الموجبة وحدها.","Network resistance is R = {v} kΩ, with frequency {v2} Hz at C = 0.01 µF. The oscillator creates a clean sine wave from positive feedback alone.","rc159","مقاومة الشبكة R","Network resistance R","kΩ","x100","التردد عند C = 0.01 µF","Frequency at C = 0.01 µF","Hz"],"7-1":["تغيير سعة مكثف توقيت مؤقت 555 في الوضع المستقر وقياس زمن الدورة عند كل قيمة، واستخراج مجموع مقاومتي التوقيت من ميل الرسم.","Vary the timing capacitance of a 555 timer in astable mode, measure period at each value, and extract the timing-resistance sum from the graph slope.","شريحة 555 بمقاومتي توقيت Ra وRb، مكثفات قابلة للتبديل من 1 إلى 7 µF، تغذية مستقرة وأوسيلوسكوب على الطرف 3.","555 chip with timing resistors Ra and Rb, switchable capacitors from 1 to 7 µF, stable supply and oscilloscope on pin 3.","غيّر C عند ست قيم متباعدة، قِس زمن الدورة الكامل على الأوسيلوسكوب لا زمن النبضة العالية وحدها، وارسم T ضد C: الميل هو 0.693(Ra + 2Rb).","Step C over six spread values, measure the full period on the oscilloscope rather than the high time alone, and plot T against C: the slope is 0.693(Ra + 2Rb).","استخدم مكثفات فيلم دقيقة لأن الإلكتروليتية تنجرف مع الحرارة والعمر، ووصّل مكثف فصل على طرف التحكم 5 حتى لا يهتز العتبة بضوضاء التغذية.","Use accurate film capacitors because electrolytics drift with temperature and age, and decouple control pin 5 so supply noise does not shake the threshold.","مجموع مقاومتي التوقيت Ra + 2Rb = {v} kΩ، وزمن الدورة عند C = 5 µF هو {v2} ms. شريحة 555 من سنة 1972 لسه قلب مؤقتات ومولدات نبض لا تحصى.","Timing sum Ra + 2Rb = {v} kΩ, with period {v2} ms at C = 5 µF. Since 1972 the 555 remains the heart of countless timers and pulse generators.","t555","مجموع التوقيت Ra + 2Rb","Timing sum Ra + 2Rb","kΩ","x5","زمن الدورة عند C = 5 µF","Period at C = 5 µF","ms"],"7-2":["تغيير زاوية إشعال ثايرستور SCR في مقوم متحكم فيه وقياس متوسط جهد الحمل عند كل زاوية، واستخراج جهد قمة الشبكة من ميل رسم المتوسط ضد جيب تمام الزاوية.","Vary the firing angle of an SCR in a controlled rectifier, measure average load voltage at each angle, and extract mains peak voltage from the slope of average against cosine of angle.","ثايرستور SCR بدائرة إشعال معزولة، حمل مقاومي أو مصباح، فولتميتر متوسط وأوسيلوسكوب لرؤية الموجة المقطوعة وزاوية الإشعال.","SCR thyristor with isolated gate firing circuit, resistive load or lamp, averaging voltmeter and oscilloscope to see the chopped wave and firing angle.","غيّر زاوية الإشعال α عند ست قيم متباعدة، سجّل متوسط جهد الحمل، وارسمه ضد cos α: خط مستقيم ميله Vm/2π ومقطعه القيمة نفسها، ومن الميل يخرج جهد القمة.","Step firing angle α over six spread values, record average load voltage, and plot it against cos α: a straight line of slope Vm/2π with the same intercept, from which peak voltage follows.","اعزل دائرة الإشعال عن الشبكة بمحول نبضة دائمًا، وتذكّر أن SCR بعد إشعاله لا ينطفئ من البوابة بل حين يصفر تياره، فاحسب حرارة المشتت عند الأحمال الكبيرة.","Always isolate the firing circuit from mains with a pulse transformer, and remember a fired SCR does not turn off from the gate but when its current zeros, so heatsink it at large loads.","جهد قمة الشبكة Vm = {v} V، أي قيمة فعالة نحو {v2} V. التحكم في الطور بالعلاقة دي بيدير محركات وسخانات بقدرات كيلوواطات بكفاءة.","Mains peak voltage is Vm = {v} V, an RMS value near {v2} V. Phase control on this relation runs kilowatt motors and heaters efficiently.","scrVm","جهد القمة Vm","Peak voltage Vm","V","scrVrms","القيمة الفعالة Vrms","RMS voltage Vrms","V"],"7-3":["تحميل منظم جهد خطي بتيارات متزايدة وقياس هبوط جهد الخرج عند كل حمل، واستخراج مقاومة الخرج الفعالة من ميل رسم الخرج ضد تيار الحمل.","Load a linear voltage regulator with rising currents, measure output droop at each load, and extract effective output resistance from the slope of output against load current.","منظم جهد خطي، حمل متغير أو حمل إلكتروني، فولتميتر دقيق عند أطراف الحمل نفسه وأميتر في خط الحمل.","Linear voltage regulator, variable or electronic load, accurate voltmeter at the load terminals themselves and ammeter in the load line.","ارفع تيار الحمل عند ست قيم متباعدة، سجّل جهد الخرج بعد استقراره حراريًا، وارسم Vout ضد I: الميل السالب هو مقاومة الخرج والمقطع هو جهد اللاحمل.","Raise load current over six spread values, record output voltage after thermal settling, and plot Vout against I: the negative slope is output resistance and the intercept is no-load voltage.","قِس الجهد عند أطراف الحمل لا عند المنظم، لأن مقاومة الأسلاك جزء من الهبوط اللي بتشوفه الدائرة فعلًا. وراقب حد التيار وجهد التسرب حتى لا تخرج من منطقة التنظيم.","Measure voltage at the load terminals, not the regulator, because wire resistance is part of the droop the circuit actually sees. Watch current limit and dropout so you stay in regulation.","مقاومة الخرج Rout = {v} Ω، وجهد الخرج عند حمل 0.5 A هو {v2} V. كلما صغرت Rout كان المنظم أقرب لمصدر جهد مثالي لا يهتز مع الحمل.","Output resistance is Rout = {v} Ω, with output {v2} V at 0.5 A load. The smaller Rout is, the closer the regulator to an ideal voltage source unmoved by load.","neg","مقاومة الخرج Rout","Output resistance Rout","Ω","regV05","جهد الخرج عند 0.5 A","Output voltage at 0.5 A","V"],"9-0":["العالم الحر الختامي: منضدة إلكترونيات مفتوحة توصل فيها المصدر والفيوز والمفتاح والترانزستور والحمل والأوسيلوسكوب على منضدة الدوائر الحقيقية في نهاية الكتاب، وقياسك الأخير هنا يستخرج المقاومة الكلية للدائرة التي وصلتها.","Final free world: an open electronics bench where you wire supply, fuse, switch, transistor, load and oscilloscope on the real circuit bench at the end of the book; your final measurement here extracts the total resistance of the circuit you wired.","منضدة دوائر حقيقية بمكتبة مكونات وأسلاك وأميتر وفولتميتر وأوسيلوسكوب بقناتين، فيوز ومفتاح وترانزستور وحمل ومقياس مدرج لتيار الحمل.","Real circuit bench with component library, wiring, meters and dual-channel oscilloscope, fuse, switch, transistor, load and a graduated load-current instrument.","جرّب أولًا على منضدة الدوائر الحقيقية توصيل دائرتك وفحص أخطائها لحظيًا، ثم هنا غيّر جهد المصدر عند ست درجات متباعدة واقرأ تيار الحمل على المقياس المدرج واكتبه بنفسك.","First wire your circuit on the real circuit bench and read its errors live, then here vary supply voltage over six well-spread settings and read load current on the graduated scale yourself.","افحص القصر والليد غير المحمي والفيوز قبل التشغيل، ولا تتجاوز تيار الحمل المقنن مهما بدت التوصيلة ذكية.","Check shorts, unprotected LEDs and the fuse before power, and never exceed rated load current however clever the wiring looks.","المقاومة الكلية لدائرتك Rtotal = {v} Ω، وعند جهد مصدر 9 V تسحب نحو {v2} mA. بكده تكون جمعت أوم وكيرشوف والحماية والترانزستور على منضدة واحدة وقست نتيجتك بنفسك.","Your circuit total resistance is Rtotal = {v} Ω, drawing about {v2} mA at 9 V supply. You have combined Ohm, Kirchhoff, protection and transistor on one bench and measured the result yourself.","inv1000","المقاومة الكلية Rtotal","Total resistance Rtotal","Ω","x9","تيار الحمل عند 9 V","Load current at 9 V","mA"]};
var ARDUINO_EXTRA={"0-0":["قياس عدات المحول التناظري الرقمي ADC بدلالة جهد الطرف A0 واستخراج العدات لكل فولت وجهد المرجع، والتحقق أن 1023 عدة تقابل 5 V.","Measure ADC counts against pin A0 voltage and extract counts per volt and the reference voltage, checking that 1023 counts match 5 V.","لوحة Uno، مصدر جهد متغير 0 إلى 5 V أو مقسم بمقاومة متغيرة، سلك إلى A0 وأرضي مشترك، شاشة تسلسلية.","Uno board, variable 0 to 5 V source or potentiometer divider, lead to A0 with common ground, serial monitor.","اضبط جهد الطرف عند ست قيم متباعدة بين 0 و5 V واقرأ عدات ADC من مقياس الجهاز وسجلها، ثم ارسم العدات ضد الجهد: الميل هو العدات لكل فولت، وجهد المرجع يساوي 1023 مقسومًا على الميل.","Set the pin voltage at six well-spread values between 0 and 5 V, read the ADC counts on the instrument scale and record them, then plot counts against voltage: the slope is counts per volt and the reference is 1023 divided by the slope.","لا تتجاوز جهد الطرف 5 V أبدًا ولا تنزل به تحت الأرضي، والأرضي المشترك شرط لقراءة صادقة.","Never drive the pin above 5 V or below ground, and a common ground is required for an honest reading.","العدات لكل فولت = {v} عدة/V وجهد المرجع = {v2} V، فالمحول يقسم المدى إلى 1024 مستوى.","Counts per volt = {v} counts/V and reference voltage = {v2} V, so the converter splits the range into 1024 levels.","none","العدات لكل فولت","Counts per volt","counts/V","vref1023","جهد المرجع Vref","Reference voltage Vref","V"],"0-1":["إثبات أن زمن وميض الليد يساوي ضعف قيمة delay في الاسكتش، واستخراج نسبة الزمن وتردد الوميض عند تأخير 500 ms.","Show that the LED blink period equals twice the sketch delay value, extracting the period ratio and the blink frequency at 500 ms delay.","لوحة Uno، ليد على الطرف 13 مع مقاومة حماية، اسكتش Blink، مقياس زمن الوميض على الجهاز.","Uno board, LED on pin 13 with a protection resistor, Blink sketch, blink-period scale on the apparatus.","غيّر قيمة delay عند ست قيم متباعدة وسجل زمن الوميض الكامل في كل مرة، ثم ارسم الزمن ضد التأخير: الميل يقترب من 2 لأن الحلقة تنفذ التأخير مرتين، مرة للإضاءة ومرة للإطفاء.","Change delay over six well-spread values and record the full blink period each time, then plot period against delay: the slope approaches 2 because the loop runs the delay twice, once on and once off.","setup تعمل مرة واحدة للتهيئة وloop تتكرر للأبد، فلا تضع pinMode داخل الحلقة بلا سبب.","setup runs once for initialization and loop repeats forever, so do not put pinMode inside the loop without a reason.","نسبة الزمن إلى ضعف التأخير = {v} وتردد الوميض عند 500 ms = {v2} Hz، فزمن الحلقة ضعف التأخير كما كتب الكود.","Period over twice the delay = {v} and blink frequency at 500 ms = {v2} Hz, so the loop period is twice the delay as the code says.","halfSlope","نسبة T إلى 2·delay","Ratio T to 2·delay","","blinkHz","تردد الوميض عند 500 ms","Blink frequency at 500 ms","Hz"],"0-2":["قياس تيار الليد بدلالة جهد المصدر واستخراج مقاومة الحماية من مقلوب الميل وجهد الليد الأمامي من مقطع الرسم.","Measure LED current against supply voltage and extract the protection resistance from the inverse slope and the LED forward voltage from the intercept.","لوحة Uno، ليد أحمر ومقاومة حماية على التوالي، مصدر جهد متغير، أميتر على التوالي.","Uno board, red LED and protection resistor in series, variable supply, ammeter in series.","ارفع جهد المصدر عند ست قيم فوق جهد الليد وسجل التيار، ثم ارسم التيار ضد الجهد: مقلوب الميل هو المقاومة، ونقطة قطع محور الجهد هي جهد الليد الأمامي Vf.","Raise the supply over six values above the LED voltage and record current, then plot current against voltage: inverse slope is the resistance and the voltage-axis intercept is the forward voltage Vf.","لا توصل الليد بلا مقاومة حماية أبدًا، وراقب قطبيته: الأنود الأطول نحو الموجب.","Never connect an LED without a protection resistor, and mind its polarity: the longer anode leg goes to positive.","مقاومة الحماية R = {v} Ω وجهد الليد الأمامي Vf = {v2} V، والتيار يبدأ بعد عبور Vf ثم يصعد خطيًا.","Protection resistance R = {v} Ω and forward voltage Vf = {v2} V; current starts after Vf and then rises linearly.","inv1000","مقاومة الحماية R","Protection resistance R","Ω","threshold","جهد الليد الأمامي Vf","Forward voltage Vf","V"],"1-0":["دراسة مقاومة السحب لأعلى: قياس تيار الزر المضغوط بدلالة مقاومة السحب واستخراج جهد المصدر من ميل رسم التيار ضد مقلوب المقاومة.","Study the pull-up resistor: button current when pressed against pull-up resistance, extracting the supply voltage from current against reciprocal resistance.","لوحة Uno، زر ضغط على الطرف 2، مقاومات سحب بقيم مختلفة إلى 5 V، أميتر.","Uno board, pushbutton on pin 2, pull-up resistors of several values to 5 V, ammeter.","بدّل مقاومة السحب عند ست قيم متباعدة واضغط الزر وسجل التيار، ثم ارسم التيار ضد مقلوب المقاومة: الميل هو جهد المصدر نفسه.","Swap the pull-up over six well-spread values, press the button and record current, then plot current against reciprocal resistance: the slope is the supply voltage itself.","الطرف العائم بلا مقاومة سحب يقرأ ضوضاء، ومقاومة صغيرة جدًا تهدر تيارًا بلا فائدة.","A floating pin with no pull resistor reads noise, and a very small pull-up wastes current for nothing.","جهد المصدر = {v} V والتيار عند مقاومة 10 kΩ = {v2} mA، فالمقاومة الأكبر توفر الطاقة وتبقي العقدة معرفة.","Supply voltage = {v} V and current at 10 kΩ = {v2} mA, so a larger pull-up saves power while keeping the node defined.","none","جهد المصدر","Supply voltage","V","div10","التيار عند 10 kΩ","Current at 10 kΩ","mA"],"1-1":["قياس متوسط جهد PWM بدلالة قيمة analogWrite واستخراج الجهد الكامل ونسبة الدورة لكل عدة، والتحقق أن 255 تعني 5 V.","Measure PWM average voltage against the analogWrite value and extract the full voltage and duty percent per count, checking that 255 means 5 V.","لوحة Uno، ليد أو محرك على طرف PWM مثل 9، فولتميتر يقيس المتوسط، اسكتش analogWrite.","Uno board, LED or motor on a PWM pin such as 9, voltmeter reading the average, analogWrite sketch.","غيّر قيمة analogWrite عند ست قيم متباعدة وسجل متوسط الجهد، ثم ارسم المتوسط ضد القيمة: الميل مضروبًا في 255 هو الجهد الكامل.","Change analogWrite over six well-spread values and record average voltage, then plot average against value: slope times 255 is the full voltage.","PWM ليست جهدًا تناظريًا حقيقيًا بل نبضات سريعة، وبعض الأحمال تحتاج ترشيحًا أو ترددًا مناسبًا.","PWM is not a true analog voltage but fast pulses, and some loads need filtering or a suitable frequency.","الجهد الكامل عند 255 = {v} V ونسبة الدورة لكل عدة = {v2} %، فالسطوع والسرعة يتبعان الدورة خطيًا.","Full voltage at 255 = {v} V and duty per count = {v2} %, so brightness and speed follow duty linearly.","x255","الجهد الكامل عند 255","Full voltage at 255","V","x20","نسبة الدورة لكل عدة","Duty per count","%"],"1-2":["معايرة المقاومة المتغيرة: قياس عدات ADC بدلالة زاوية المقبض واستخراج العدات لكل درجة والمدى الكامل.","Calibrate the potentiometer: ADC counts against knob angle, extracting counts per degree and the full scale.","لوحة Uno، مقاومة متغيرة طرفاها 5 V والأرضي ووسطها إلى A0، منقلة زاوية، شاشة تسلسلية.","Uno board, potentiometer ends to 5 V and ground with wiper to A0, angle scale, serial monitor.","أدر المقبض عند ست زوايا متباعدة وسجل عدات ADC، ثم ارسم العدات ضد الزاوية: الميل هو العدات لكل درجة، والميل في 180 هو المدى الكامل.","Turn the knob to six well-spread angles and record ADC counts, then plot counts against angle: slope is counts per degree and slope times 180 is full scale.","وسط المقاومة هو الخرج، وتبديل الطرفين يعكس اتجاه القراءة دون أن يتلف شيئًا.","The wiper is the output, and swapping the ends reverses the reading direction without damage.","المدى الكامل = {v} عدة وجهد كل درجة = {v2} V، فالمقاومة المتغيرة مقسم جهد خطي يقرأه المحول.","Full scale = {v} counts and volts per degree = {v2} V, so the potentiometer is a linear divider read by the converter.","x180","المدى الكامل","Full scale","counts","vPerDeg","جهد كل درجة","Volts per degree","V/°"],"2-0":["دراسة حساس الضوء LDR في مقسم جهد: قياس عدات ADC بدلالة شدة الإضاءة واستخراج قراءة الحساس عند 1000 lux ومعامله لكل عقد ضوئي.","Study the LDR in a voltage divider: ADC counts against light level, extracting the reading at 1000 lux and the per-decade coefficient.","لوحة Uno، حساس LDR مع مقاومة ثابتة في مقسم إلى A1، مصدر ضوء متغير، مقياس lux.","Uno board, LDR with a fixed resistor in a divider to A1, variable light source, lux scale.","غيّر شدة الضوء عند ست قيم متباعدة لوغاريتميًا وسجل العدات، ثم ارسم العدات ضد لوغاريتم lux: الخط المستقيم يعطي قراءة 1000 lux من مقطعه وميله.","Change light over six logarithmically spread values and record counts, then plot counts against log(lux): the straight line gives the 1000 lux reading from intercept and slope.","احجب الضوء الجانبي عن الحساس، وانتظر استقرار القراءة لأن LDR بطيء الاستجابة نسبيًا.","Shield the sensor from stray light and wait for the reading to settle, since an LDR responds slowly.","قراءة الحساس عند 1000 lux = {v} عدة ومعامله = {v2} عدة لكل عقد، فاستجابته لوغاريتمية لا خطية.","Sensor reading at 1000 lux = {v} counts and coefficient = {v2} counts per decade, so its response is logarithmic, not linear.","lux1000","القراءة عند 1000 lux","Reading at 1000 lux","counts","none","العدات لكل عقد ضوئي","Counts per decade","counts"],"2-1":["قياس زمن صدى الحساس فوق الصوتي بدلالة بعد العائق واستخراج سرعة الصوت من ميل الرسم، والتحقق من قاعدة 58 µs لكل سنتيمتر.","Measure ultrasonic echo time against obstacle distance and extract the speed of sound from the slope, checking the 58 µs per centimetre rule.","لوحة Uno، حساس HC-SR04 على طرفي Trig وEcho، عائق مستوٍ متحرك، مسطرة.","Uno board, HC-SR04 sensor on Trig and Echo pins, movable flat obstacle, ruler.","حرّك العائق عند ستة أبعاد متباعدة وسجل زمن الصدى، ثم ارسم الزمن ضد البعد: سرعة الصوت تساوي 20000 مقسومة على الميل بالمتر لكل ثانية لأن النبضة تذهب وتعود.","Move the obstacle to six well-spread distances and record echo time, then plot time against distance: sound speed is 20000 divided by the slope in m/s because the pulse goes and returns.","وجّه الحساس عموديًا على عائق مستوٍ، والأسطح المائلة أو الناعمة تشتت الصدى وتخدع القياس.","Aim the sensor squarely at a flat obstacle; angled or soft surfaces scatter the echo and fool the measurement.","سرعة الصوت = {v} m/s والبعد لكل ميكروثانية صدى = {v2} cm، فالمسافة تحسب من الزمن لا تقاس مباشرة.","Speed of sound = {v} m/s and distance per echo microsecond = {v2} cm, so distance is computed from time, not measured directly.","vsound","سرعة الصوت","Speed of sound","m/s","inv","البعد لكل µs صدى","Distance per echo µs","cm/µs"],"2-2":["فحص كلفة الطباعة التسلسلية: قياس بايتات كل سطر بدلالة عدد الخانات المطبوعة واستخراج بايتي نهاية السطر المخفيين.","Audit serial printing cost: bytes per line against printed digits, extracting the two hidden line-ending bytes.","لوحة Uno، شاشة تسلسلية على 9600 baud، اسكتش Serial.println، عداد بايتات.","Uno board, serial monitor at 9600 baud, Serial.println sketch, byte counter.","اطبع أعدادًا بعدد خانات مختلف عند ست قيم وسجل بايتات السطر، ثم ارسم البايتات ضد الخانات: المقطع هو بايتا CR وLF في نهاية كل سطر.","Print numbers with six different digit counts and record bytes per line, then plot bytes against digits: the intercept is the CR and LF bytes ending every line.","الطباعة الكثيفة تبطئ الحلقة وتخنق التوقيت، فاطبع للتصحيح ثم خفف قبل التشغيل النهائي.","Heavy printing slows the loop and chokes timing, so print for debugging then trim before final runs.","بايتات نهاية السطر = {v} بايت وكلفة كل خانة = {v2} بايت، فكل سطر يحمل عبئًا ثابتًا فوق بياناته.","Line-ending bytes = {v} bytes and cost per digit = {v2} byte, so every line carries a fixed overhead above its data.","inter","بايتات نهاية السطر","Line-ending bytes","bytes","none","بايت لكل خانة","Bytes per digit","byte"],"3-0":["معايرة محرك السيرفو: قياس زاويته بدلالة عرض نبضة التحكم واستخراج عرض نبضة المنتصف 90 درجة والميكروثانية لكل درجة.","Calibrate the servo: angle against control pulse width, extracting the 90 degree centre pulse and microseconds per degree.","لوحة Uno، سيرفو على الطرف 9 بتغذية مناسبة، ذراع ومنقلة زاوية، مكتبة Servo.","Uno board, servo on pin 9 with suitable power, arm and angle scale, Servo library.","غيّر عرض النبضة عند ست قيم بين 1000 و2000 µs وسجل الزاوية، ثم ارسم الزاوية ضد العرض: نبضة المنتصف هي التي تعطي 90 درجة من معادلة الخط.","Change pulse width over six values between 1000 and 2000 µs and record angle, then plot angle against width: the centre pulse is the one giving 90 degrees from the line equation.","لا تغذِّ سيرفو كبيرًا من طرف 5 V اللوحة وحده، والأرضي المشترك شرط لثبات الإشارة.","Do not power a large servo from the board 5 V pin alone, and common ground is required for a stable signal.","نبضة المنتصف 90° = {v} µs وكلفة الدرجة = {v2} µs، فالزاوية خطية في عرض النبضة بين الطرفين.","Centre pulse for 90° = {v} µs and cost per degree = {v2} µs, so angle is linear in pulse width between the ends.","servo90","نبضة المنتصف 90°","Centre pulse 90°","µs","inv","الميكروثانية لكل درجة","Microseconds per degree","µs/°"],"3-1":["دراسة القيادة التفاضلية: قياس معدل دوران الروبوت بدلالة فرق دورة PWM بين المحركين واستخراج معامل الدوران.","Study differential drive: robot turning rate against PWM duty difference between the motors, extracting the turn coefficient.","روبوت بعجلتين ومحركي DC وسائق محركات، لوحة Uno، أرضية مستوية وعلامات زاوية.","Two-wheel robot with DC motors and a motor driver, Uno board, flat floor and angle marks.","اضبط فرق الدورة عند ست قيم موجبة وسالبة وسجل معدل الدوران، ثم ارسم المعدل ضد الفرق: الميل هو معامل الدوران، والصفر يعني سيرًا مستقيمًا.","Set duty difference at six positive and negative values and record turning rate, then plot rate against difference: slope is the turn coefficient and zero means straight driving.","اختلاف احتكاك العجلتين يزحزح الصفر الحقيقي، فعاير الروبوت على الأرضية نفسها التي سيعمل عليها.","Unequal wheel friction shifts the true zero, so calibrate the robot on the same floor it will run on.","معدل الدوران عند فرق 50% = {v} °/s وعند الفرق الكامل = {v2} °/s، فالروبوت يدور نحو العجلة الأبطأ بمقدار الفرق.","Turning rate at 50% difference = {v} °/s and at full difference = {v2} °/s, so the robot turns toward the slower wheel by the difference.","x50mV","الدوران عند فرق 50%","Turning at 50% difference","°/s","x100","الدوران عند الفرق الكامل","Turning at full difference","°/s"],"3-2":["معايرة متتبع الخط: قياس PWM التصحيح بدلالة إزاحة الحساس عن الخط واستخراج معامل التصحيح Kp وإزاحة التشبع.","Calibrate the line follower: correction PWM against sensor offset from the line, extracting gain Kp and the saturation offset.","روبوت متتبع خط بحساسين تحت الهيكل، خط أسود على أرضية فاتحة، لوحة Uno.","Line-follower robot with two sensors under the chassis, black line on a light floor, Uno board.","أزح الروبوت عن الخط عند ست قيم يمينًا ويسارًا وسجل PWM التصحيح، ثم ارسم التصحيح ضد الإزاحة: الميل هو Kp، والتشبع عند 255 يقسم على الميل ليعطي أكبر إزاحة قابلة للتصحيح.","Offset the robot at six values right and left and record correction PWM, then plot correction against offset: slope is Kp, and 255 divided by slope gives the largest correctable offset.","ارتفاع الحساسين عن الأرضية يغير القراءة جذريًا، فثبته قبل المعايرة ولا تغيره بعدها.","Sensor height above the floor changes readings drastically, so fix it before calibrating and do not change it after.","إزاحة التشبع = {v} cm والتصحيح عند إزاحة 2 cm = {v2} عدة، فالتصحيح يتناسب مع الخطأ حتى حد التشبع.","Saturation offset = {v} cm and correction at 2 cm offset = {v2} counts, so correction follows error up to saturation.","sat255","إزاحة التشبع","Saturation offset","cm","dbl","التصحيح عند 2 cm","Correction at 2 cm","counts"],"4-0":["ابعت رسايل بأطوال مختلفة عند 9600 baud وقِس زمن الإرسال واستخرج سرعة البود الحقيقية من الميل، مع تذكّر أن كل بايت يسافر في عشرة بتات مع بت البداية والنهاية.","Send messages of several lengths at 9600 baud, measure transmission time, and extract the true baud rate from the slope, remembering each byte travels as ten bits with start and stop bits.","لوحة Arduino، كابل USB، مؤقّت دقيق في الاسكتش، شاشة Serial Monitor.","Arduino board, USB cable, precise sketch timer, Serial Monitor.","ابعت ست رسايل بأطوال متباعدة، وسجّل زمن الإرسال لكل طول، وارسم الزمن ضد عدد البايتات؛ الميل هو زمن البايت الواحد ومنه البود.","Send six well-spread message lengths, record each transmission time, plot time against byte count; the slope is the time per byte and gives the baud rate.","اقفل أي طباعة جانبية أثناء القياس، وابدأ المؤقّت قبل الإرسال وأوقفه بعد فراغ المخزن المؤقت، وكرر عند طول واحد للتحقق من الثبات.","Disable side printing while timing, start the timer before sending and stop it after the buffer empties, and repeat one length to check stability.","سرعة البود المستخرجة {v} baud، وزمن رسالة من مئة بايت {v2} ms؛ رفع البود إلى 115200 يختصر الزمن اثنتي عشرة مرة.","The extracted baud rate is {v} baud, and a 100-byte message takes {v2} ms; raising baud to 115200 cuts the time twelvefold.","baudRate","سرعة البود","Baud rate","baud","x100","زمن 100 بايت","Time for 100 bytes","ms"],"4-1":["انقل كتلة 32 بايت إلى حساس I2C عند ترددات ساعة مختلفة واستخرج عدد بتات الناقل الكلي من ميل زمن النقل ضد مقلوب التردد.","Write a 32-byte block to an I2C sensor at several clock frequencies and extract the total bus bits, address byte included, from the slope of transfer time against inverse frequency.","لوحة Arduino، حساس I2C، مقاومات رفع على SDA وSCL، مؤقّت الاسكتش.","Arduino board, I2C sensor, pull-up resistors on SDA and SCL, sketch timer.","غيّر تردد الساعة ست مرات متباعدة، وقِس زمن نقل الكتلة نفسها، وارسم الزمن ضد مقلوب التردد؛ الميل هو عدد البتات الكلي.","Change the clock frequency at six spread values, time the same block transfer, and plot time against inverse frequency; the slope is the total bit count.","ثبّت طول الكتلة والعنوان، وتأكد من مقاومات الرفع، فالسعة الزائدة تشوّه الحواف عند الترددات العالية وتفسد التوقيت.","Keep block length and address fixed and check the pull-ups, since excess capacitance rounds the edges at high frequency and corrupts timing.","عدد بتات الناقل {v} بت: 32 بايت مع بت إقرار لكل بايت، وزمن النقل عند 400 kHz هو {v2} ms، وهو ثمن بروتوكول بسلكين.","The bus carries {v} bits: one address byte plus 32 data bytes, each with an acknowledge bit, and the write at 400 kHz takes {v2} ms, the price of a two-wire protocol.","none","بتات الناقل الكلية","Total bus bits","bit","i2c400","الزمن عند 400 kHz","Time at 400 kHz","ms"],"4-2":["احسب عمر خلية EEPROM عند معدلات كتابة يومية مختلفة واستخرج حد دورات الكتابة المصنّف من ميل العمر ضد مقلوب المعدل.","Compute EEPROM cell lifetime at several daily write rates and extract the rated write-cycle limit from the slope of lifetime against inverse rate.","لوحة Arduino، مكتبة EEPROM، جدول حساب العمر، خلية اختبار واحدة.","Arduino board, EEPROM library, lifetime calculation table, one test cell.","اختر ستة معدلات كتابة يومية متباعدة، واحسب العمر المتوقع لكل معدل، وارسم العمر ضد مقلوب المعدل؛ الميل يعطي حد الدورات.","Choose six spread daily write rates, compute expected lifetime for each, and plot lifetime against inverse rate; the slope gives the cycle limit.","لا تكتب في الحلقة الرئيسية بلا شرط، ووزّع الكتابة على خلايا كثيرة، فالكتابة كل ثانية تقتل الخلية في يوم واحد.","Never write unconditionally in the main loop, and spread writes over many cells, since writing every second kills a cell in a day.","حد دورات الكتابة {v} دورة، والعمر عند عشر كتابات يوميا {v2} سنة؛ التخزين الذكي يكتب عند التغيّر فقط.","The write-cycle limit is {v} cycles, and lifetime at ten writes a day is {v2} years; smart storage writes only on change.","eepromCycles","حد دورات الكتابة","Write-cycle limit","cycle","div10","العمر عند 10 كتابات/يوم","Lifetime at 10 writes/day","year"],"5-0":["قِس عمر بطارية مشروع Arduino عند تيارات سحب مختلفة واستخرج سعتها الحقيقية من ميل العمر ضد مقلوب التيار.","Measure an Arduino project battery life at several current draws and extract its real capacity from the slope of life against inverse current.","لوحة Arduino، بطارية المشروع، أميتر، أحمال قابلة للتبديل، مؤقّت.","Arduino board, project battery, ammeter, switchable loads, timer.","اضبط ستة تيارات سحب متباعدة، وسجّل عمر البطارية لكل تيار، وارسم العمر ضد مقلوب التيار؛ الميل هو السعة.","Set six spread current draws, record battery life for each, and plot life against inverse current; the slope is the capacity.","قِس التيار شاملا المنظّم والمؤشرات، وابدأ من شحنة كاملة في كل مرة، فالسعة الاسمية تنقص مع الحرارة والعمر.","Measure current including regulator and indicators, and start from a full charge each time, since nominal capacity falls with heat and age.","سعة البطارية المستخرجة {v} Ah، وعمرها عند سحب 50 mA هو {v2} ساعة؛ النوم العميق يهبط بالتيار إلى ميكروأمبير ويمد العمر لسنوات.","The extracted battery capacity is {v} Ah, and life at 50 mA draw is {v2} hours; deep sleep drops current to microamps and stretches life to years.","div1000","سعة البطارية","Battery capacity","Ah","div50","العمر عند 50 mA","Life at 50 mA","h"],"5-1":["عدّ مقاطعات مفتاح عند معدلات ضغط مختلفة واستخرج متوسط عدّات الارتداد لكل ضغطة من ميل العدّ ضد معدل الضغط.","Count switch interrupts at several press rates and extract the average bounce counts per press from the slope of count rate against press rate.","لوحة Arduino، زر ضغط، مقاومة رفع داخلية، عدّاد مقاطعات في الاسكتش.","Arduino board, push button, internal pull-up, interrupt counter in the sketch.","اضغط بمعدلات منتظمة ست مرات متباعدة، وسجّل عدّات المقاطعة في الثانية، وارسمها ضد معدل الضغط؛ الميل هو عدّات الضغطة الواحدة.","Press at six regular spread rates, record interrupt counts per second, and plot against press rate; the slope is counts per press.","لا تعالج الارتداد داخل المقاطعة نفسها، وسجّل الزمن فقط ثم عالج في الحلقة، وإلا فاتتك ضغطات حقيقية.","Do not debounce inside the interrupt itself; record the time and handle it in the loop, or real presses will be missed.","عدّات الارتداد لكل ضغطة {v}، وعند خمس ضغطات في الثانية تصل العدّات إلى {v2} في الثانية؛ العلاج تأخير إزالة ارتداد أو مكثف صغير.","Bounce counts per press are {v}, and at five presses per second counts reach {v2} per second; cure it with debounce delay or a small capacitor.","slope","عدّات الارتداد لكل ضغطة","Bounce counts per press","","x5","العدّات عند 5 ضغطات/ث","Counts at 5 presses/s","/s"],"5-2":["قِس قوة إشارة وحدة لاسلكية RSSI عند مسافات مختلفة واستخرج أس فقد المسار من ميل الإشارة ضد لوغاريتم المسافة.","Measure a wireless module RSSI at several distances and extract the path-loss exponent from the slope of signal strength against log distance.","لوحة Arduino، وحدة لاسلكية، شريط قياس، مكان مفتوح بلا عوائق معدنية.","Arduino board, wireless module, tape measure, open space without metal obstacles.","ضع الوحدة عند ست مسافات متباعدة، وسجّل RSSI عند كل مسافة، وارسمها ضد لوغاريتم المسافة؛ الميل يساوي سالب عشرة أمثال الأس.","Place the module at six spread distances, record RSSI at each, and plot against log distance; the slope equals minus ten times the exponent.","ثبّت اتجاه الهوائي والارتفاع، وابتعد عن الجدران المعدنية، وخذ متوسط قراءات كثيرة لأن الإشارة تتذبذب.","Fix antenna orientation and height, stay away from metal walls, and average many readings because the signal fluctuates.","أس فقد المسار n = {v}، والإشارة المتوقعة عند عشرة أمتار {v2} dBm؛ الأس يساوي اثنين في الفراغ الحر ويرتفع داخل المباني عبر الجدران.","The path-loss exponent is n = {v}, and expected signal at ten metres is {v2} dBm; the exponent is two in free space and higher indoors through walls.","pathN","أس فقد المسار n","Path-loss exponent n","","interPlusSlope","الإشارة عند 10 m","Signal at 10 m","dBm"],"9-0":["القياس الختامي للعالم الحر: بعد توصيل اللوحة والحساسات والمحرك وكتابة الكود، قِس سرعة عجلة الروبوت بدلالة قيمة PWM واستخرج ثابت المحرك وسرعته القصوى.","Free-world final measurement: after wiring board, sensors and motor and writing the code, measure robot wheel speed against PWM value and extract the motor constant and full speed.","منضدة العالم الحر كاملة: لوحة Uno ولوحة توصيل وحساس مسافة وليد وسيرفو ومحرك DC بعجلة وعداد سرعة.","The complete free bench: Uno board, breadboard, distance sensor, LED, servo, DC motor with wheel and speed scale.","وصّل كل مكون على طرفه وافحص التوصيل قبل التشغيل، ثم غيّر قيمة analogWrite عند ست قيم متباعدة وسجل سرعة العجلة، وارسم السرعة ضد القيمة: الميل هو ثابت المحرك والميل في 255 هو السرعة القصوى.","Wire every component to its pin and check wiring before power, then change analogWrite over six well-spread values and record wheel speed, plotting speed against value: slope is the motor constant and slope times 255 is full speed.","افحص كل وصلة قبل الطاقة: قصر واحد قد يحرق اللوحة، ولا تشغل المحرك من طرف إشارة أبدًا بل من سائق محركات.","Check every connection before power: one short can burn the board, and never drive a motor from a signal pin, use a motor driver.","ثابت المحرك = {v} rpm لكل عدة والسرعة القصوى = {v2} rpm، فمنظومتك الموصولة بيدك تستجيب خطيًا لأمر الكود.","Motor constant = {v} rpm per count and full speed = {v2} rpm, so the system you wired by hand answers the code linearly.","none","ثابت المحرك","Motor constant","rpm/count","x255","السرعة القصوى","Full speed","rpm"]};
function extraOf(scr,d){
 var src=scr==="scr-serway"?SERWAY_EXTRA:scr==="scr-hecht"?HECHT_EXTRA:scr==="scr-cengel"?CENGEL_EXTRA:scr==="scr-floyd"?FLOYD_EXTRA:scr==="scr-arduino"?ARDUINO_EXTRA:null;
 if(!src)return null;
 var e=src[d.u+"-"+d.l];if(!e)return null;
 return {aim:[e[0],e[1]],app:[e[2],e[3]],proc:[e[4],e[5]],prec:[e[6],e[7]],
  conc:[e[8],e[9]],dtype:e[10],dlabel:[e[11],e[12]],dunit:e[13],
  dtype2:e[14]||null,dlabel2:[e[15]||"",e[16]||""],dunit2:e[17]||""};
}
function derivedByType(type,fit){
 if(!type||!fit)return null;
 var s=fit.slope,inter=fit.inter;
 switch(type){
  case "inv":return s?1/s:null;
  case "inv2":return s?2/s:null;
  case "dbl":return 2*s;
  case "divg":return s/9.81;
  case "gpend":return s?4*Math.PI*Math.PI/s:null;
  case "neg":return -s;
  case "x1000":return s*1000;
  case "x10000":return s*10000;
  case "turns":return Math.round(s*1000);
  case "lam":return s*1000;
  case "rho":return s*1000000/9.81;
  case "rhoKpa":return s*1000/9.81;
  case "planck":return s*16.02;
  case "sqrtInter":return inter>0?Math.sqrt(inter):null;
  case "cslope":return 299792.458*s;
  case "crit15":return Math.asin(clamp(s/1.5,-1,1))*180/Math.PI;
  case "cauchy":return s/67300000;
  case "dev550":return s/(550*550)+inter;
  case "na":return s/Math.sqrt(1+s*s);
  case "acceptDeg":return Math.atan(s)*180/Math.PI;
  case "focalInter":return inter?1/inter:null;
  case "inter":return inter;
  case "focalP1":return inter?100/inter:null;
  case "blur20":return s*8000;
  case "halfSlope":return s/2;
  case "filmn":return s?275/s:null;
  case "michelsonLam":return s?2000/s:null;
  case "lamUm2":return s?2/s:null;
  case "ringsR":return s*1.5798;
  case "ringsRmm":return s*1579.8;
  case "singleLam":return s*5000;
  case "singleLamUm":return s*5;
  case "doubleLam":return s*1000;
  case "doubleLamUm":return s;
  case "gratingDum":return s?0.55/s:null;
  case "gratingLines":return s/0.55*1000;
  case "airyLam":return s*1000/(1.22*25);
  case "airyLamUm":return s/(1.22*25);
  case "malus60":return s*0.25+inter;
  case "brewsterAir":return Math.atan(s)*180/Math.PI;
  case "biref":return s*0.55;
  case "retard50":return s*50;
  case "specificRot":return s*10/0.3;
  case "rot10":return s*10;
  case "effPct":return s*100;
  case "threshold":return s?-inter/s:null;
  case "cohLen":return s?-1/s:null;
  case "cohTime":return s?(-1/s)*33.356:null;
  case "specLam20":return s?(20-inter)/s:null;
  case "unknownLam20":return 20*s+inter;
  case "freeDnm":return s?1/s:null;
  case "freeLines":return s*1000000;
  case "x70":return s*70;
  case "x10":return s*10;
  case "x5":return s*5;
  case "x7":return s*7;
  case "x3":return s*3;
  case "x9":return s*9;
  case "x250":return s*250;
  case "mol300":return s/(8.314*300);
  case "molIso":return s*1000/(8.314*300);
  case "epsRad":return s/(5.67e-8*0.01);
  case "adiab2":return s*Math.pow(2,-0.4);
  case "div1000":return s/1000;
  case "div4":return s/4;
  case "negInv":return s?-1/s:null;
  case "carnot300":return 1+300*s;
  case "minus1":return s-1;
  case "eta600":return 1+s/600;
  case "x15":return s*15;
  case "x16":return s*16;
  case "x25":return s*25;
  case "x40":return s*40;
  case "x50mV":return s*50;
  case "x100":return s*100;
  case "x200":return s*200;
  case "negx1000":return -s*1000;
  case "inv1000":return s?1000/s:null;
  case "rippleC":return s?10/s:null;
  case "div2pi_mH":return s/(2*Math.PI)*1000;
  case "dividerR2":return s<1?s/(1-s)*2:null;
  case "lux1000":return inter+3*s;
  case "loss50":return 50*(1-s);
  case "twoThirds":return s*2/3;
  case "vref1023":return s?1023/s:null;
  case "blinkHz":return s?2/s:null;
  case "div10":return s/10;
  case "x20":return s*20;
  case "x180":return s*180;
  case "x255":return s*255;
  case "vPerDeg":return s*5/1023;
  case "vsound":return s?20000/s:null;
  case "servo90":return s?(90-inter)/s:null;
  case "sat255":return s?255/s:null;
  case "rc159":return s?159.155/s:null;
  case "t555":return s/0.693;
  case "scrVm":return s*2*Math.PI;
  case "scrVrms":return s*2*Math.PI/Math.sqrt(2);
  case "negx10":return -10*s;
  case "regV05":return inter+0.5*s;
  case "x063":return s*0.63;
  case "x500":return s*500;
  case "diode07":return s*Math.E;
  case "zero":return 0;
  case "baudRate":return s?10000/s:null;
  case "i2c400":return s/400;
  case "eepromCycles":return s*365;
  case "div50":return s/50;
  case "pathN":return -s/10;
  case "interPlusSlope":return inter+s;
  case "photonEv":return s?6.242/s:null;
  case "holoLam":return s?2000000/s:null;
  case "x2500":return s*2500;
  case "div02":return s/0.2;
  case "satP60":return Math.exp(inter+60*s);
  case "interVal":return inter;
  case "nozzle50":return s*Math.sqrt(50);
  case "x343":return s*343;
  case "x2":return s*2;
  case "fySq":return s*s;
  case "lam512":return s/512;
  case "expInter":return Math.exp(inter);
  case "halfLife":return s?-Math.LN2/s:null;
  case "constHalf":return 2.2*Math.LN2;
  default:return s;
 }
}
function derivedValue(ex,fit){return ex?derivedByType(ex.dtype,fit):null;}
function derivedValue2(ex,fit){return ex&&ex.dtype2?derivedByType(ex.dtype2,fit):null;}
function leastCount(y){return Math.pow(10,-decimals(y));}
function decimalsOf(d,y){return (d&&typeof d.dec==="number")?d.dec:decimals(y);}
function leastOf(d,y){return Math.pow(10,-decimalsOf(d,y));}
function scaleReadout(x,y,label,value,unit,seedKey,decOverride,wOverride){
 /* graduated instrument scale: the student reads the needle
    against tick labels, exactly like a real bench instrument.
    No ready digital number is printed to copy. */
 var dec=(typeof decOverride==="number")?decOverride:decimals(value),least=Math.pow(10,-dec);
 var centre=Math.round(value/least)*least;
 var h=0,sk=String(seedKey||"");for(var i=0;i<sk.length;i++)h=(h*31+sk.charCodeAt(i))>>>0;
 var off=((h%9)-4)*least;
 var start=centre-12*least+off,span=24*least,w=wOverride||330;
 var fs=w>400?{lab:24,tick:23,least:20}:{lab:16,tick:13,least:13};
 var s='<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="112" rx="14" fill="rgba(13,32,36,.92)" stroke="rgba(47,212,167,.65)"/>'
  +txt(x+16,y+26,label,fs.lab,C.mut,"start",600)
  +txt(x+w-14,y+26,unit,fs.lab,C.acc,"end",700);
 for(var t=0;t<=24;t++){
  var v=start+t*least,tx=x+16+(w-32)*t/24,major=(t%6===0);
  s+='<line x1="'+tx+'" y1="'+(y+40)+'" x2="'+tx+'" y2="'+(y+(major?66:56))+'" stroke="'+(major?C.ink:C.mut)+'" stroke-width="'+(major?2.4:1.4)+'"/>';
  if(major)s+=txt(tx,y+86,v.toFixed(dec),fs.tick,C.mut,t===0?"start":t===24?"end":"middle",600);
 }
 var nx=x+16+(w-32)*((value-start)/span);
 s+='<path d="M'+nx+' '+(y+32)+' l-7 -10 h14 z" fill="'+C.amber+'"/>'
  +'<line x1="'+nx+'" y1="'+(y+32)+'" x2="'+nx+'" y2="'+(y+68)+'" stroke="'+C.amber+'" stroke-width="3"/>'
  +txt(x+16,y+104,L("أصغر تدريج ","least count ")+least.toFixed(dec)+(unit?" "+unit:""),fs.least,C.mut,"start",600)+'</g>';
 return s;
}
function txt(x,y,s,size,fill,anchor,weight){
 return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||"middle")+'" direction="ltr" fill="'+(fill||C.ink)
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
  +'" font-size="25" font-weight="800" font-family="ui-monospace,Menlo,monospace" direction="ltr">'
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
 }else if(kind==="pressure"){
  var sy=300+140*p;
  s+='<path d="M280 180 h400 l-28 290 h-344 z" fill="rgba(109,179,242,.14)" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<path d="M292 292 q60 -16 120 0 q60 16 120 0 q60 -16 120 0 l-14 164 h-332 z" fill="rgba(109,179,242,.38)"/>'
   +'<line x1="480" y1="180" x2="480" y2="'+sy+'" stroke="'+C.metal+'" stroke-width="5"/>'
   +'<circle cx="480" cy="'+sy+'" r="24" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
   +txt(480,sy+7,"P",19,C.acc)
   +arrow(610,292,610,sy,C.amber,4)+txt(642,(292+sy)/2,"h",20,C.amber)
   +txt(480,150,"P = ρgh",22,C.gold)
   +particles(320,330,320,110,ph,0.4,14,"rgba(190,230,255,.9)");
 }else if(kind==="venturi"){
  var flow=0.4+1.6*p;
  s+='<path d="M150 250 h220 l70 45 h80 l70 -45 h220 v140 h-220 l-70 -45 h-80 l-70 45 h-220 z" fill="rgba(109,179,242,.16)" stroke="'+C.blue+'" stroke-width="4"/>'
   +arrow(190,320,330,320,C.acc,6)+arrow(450,320,510,320,C.amber,6)+arrow(630,320,770,320,C.acc,6)
   +'<line x1="300" y1="250" x2="300" y2="'+(250-60-40*q)+'" stroke="'+C.metal+'" stroke-width="7"/>'
   +'<line x1="480" y1="295" x2="480" y2="'+(250-60)+'" stroke="'+C.metal+'" stroke-width="7"/>'
   +particles(180,290,600,60,ph,flow,18,"rgba(190,230,255,.9)")
   +txt(480,150,"ΔP = ½ρv²",22,C.gold)
   +txt(480,440,L("أنبوب فنتوري","venturi tube"),17,C.mut);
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
 if(kind==="emwave"){
  var cycles=2+3*p;
  for(i=0;i<=110;i++){var u2=i/110;
   pts.push((170+620*u2)+","+(320-72*Math.sin(u2*Math.PI*2*cycles-ph*6)));}
  s+='<line x1="150" y1="190" x2="150" y2="450" stroke="'+C.metal+'" stroke-width="8"/>'
   +'<line x1="810" y1="190" x2="810" y2="450" stroke="'+C.metal+'" stroke-width="8"/>'
   +'<circle cx="150" cy="190" r="13" fill="'+C.amber+'"/><circle cx="810" cy="190" r="13" fill="'+C.amber+'"/>'
   +'<polyline points="'+pts.join(" ")+'" fill="none" stroke="'+C.gold+'" stroke-width="6" stroke-linejoin="round"/>'
   +'<line x1="170" y1="320" x2="790" y2="320" stroke="'+C.line+'" stroke-dasharray="7 8"/>'
   +txt(480,150,"λ = c / f",22,C.gold)
   +txt(480,500,L("هوائي إرسال واستقبال","transmitting and receiving antennas"),17,C.mut);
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
 }else if(kind==="muon"){
  s+='<rect x="560" y="210" width="250" height="230" rx="18" fill="rgba(109,179,242,.13)" stroke="'+C.blue+'" stroke-width="4"/>'
   +txt(685,190,L("كاشف ميونات","muon detector"),18,C.mut);
  var nmu=Math.max(1,Math.round(2+10*q));
  for(i=0;i<nmu;i++){
   var mx2=180+((ph*140+i*97)%340),my2=190+((i*53)%220);
   s+='<line x1="'+mx2+'" y1="'+my2+'" x2="'+(mx2+130)+'" y2="'+(my2+46)+'" stroke="'+C.acc+'" stroke-width="4" opacity=".85"/>'
    +'<circle cx="'+(mx2+130)+'" cy="'+(my2+46)+'" r="8" fill="'+C.gold+'"/>';
  }
  s+=txt(300,150,"μ",30,C.amber)
   +txt(480,500,"N = N₀e^(−t/τ)",21,C.gold);
 }else if(kind==="decay"){
  s+='<rect x="210" y="290" width="110" height="110" rx="14" fill="'+C.surf+'" stroke="'+C.amber+'" stroke-width="4"/>'
   +txt(265,352,"☢",34,C.amber)
   +txt(265,440,L("عينة مشعة","radioactive sample"),17,C.mut)
   +'<rect x="610" y="280" width="190" height="64" rx="32" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
   +txt(705,320,"Geiger",19,C.acc)
   +txt(705,440,L("عداد جايجر","Geiger counter"),17,C.mut);
  for(i=0;i<5;i++){
   var rr=40+i*38+((ph*70)%38);
   s+='<path d="M320 '+(345-rr*0.62)+' A'+rr+' '+rr+' 0 0 1 320 '+(345+rr*0.62)+'" fill="none" stroke="'+C.gold+'" stroke-width="4" opacity="'+(1-i*0.17)+'"/>';
  }
  s+=txt(480,150,"A = A₀e^(−λt)",22,C.gold);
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
 /* Hecht artistry (Arena round): a dark optics lab, not a diagram
    on a void. Layered beam glow, glass with a highlight, mounts
    with shadows, an optical rail with holes and a scale. Motion
    still carries the physics: photons travel, wavefronts breathe,
    fringe contrast and beam width follow the measured value. */
 var s='<defs>'
  +'<linearGradient id="bbOptBg" x1="0" y1="0" x2="0" y2="1">'
  +'<stop offset="0" stop-color="#0d2430"/><stop offset=".62" stop-color="#0a1a22"/>'
  +'<stop offset="1" stop-color="#071318"/></linearGradient>'
  +'<radialGradient id="bbOptGlow" cx=".5" cy=".46" r=".55">'
  +'<stop offset="0" stop-color="#2fd4a7" stop-opacity=".20"/>'
  +'<stop offset=".55" stop-color="#2fd4a7" stop-opacity=".06"/>'
  +'<stop offset="1" stop-color="#2fd4a7" stop-opacity="0"/></radialGradient>'
  +'<linearGradient id="bbGlass" x1="0" y1="0" x2="1" y2="0">'
  +'<stop offset="0" stop-color="#bfe6ff" stop-opacity=".16"/>'
  +'<stop offset=".38" stop-color="#dff4ff" stop-opacity=".5"/>'
  +'<stop offset=".62" stop-color="#8fd3ff" stop-opacity=".28"/>'
  +'<stop offset="1" stop-color="#bfe6ff" stop-opacity=".14"/></linearGradient>'
  +'<linearGradient id="bbBench" x1="0" y1="0" x2="0" y2="1">'
  +'<stop offset="0" stop-color="#1d3a42"/><stop offset=".14" stop-color="#16303a"/>'
  +'<stop offset="1" stop-color="#0a1c22"/></linearGradient>'
  +'<radialGradient id="bbLamp" cx=".42" cy=".42" r=".65">'
  +'<stop offset="0" stop-color="#fff8e1"/><stop offset=".45" stop-color="#ffd166"/>'
  +'<stop offset="1" stop-color="#e8a33d" stop-opacity=".15"/></radialGradient>'
  +'</defs>'
  +'<rect x="0" y="118" width="960" height="482" fill="url(#bbOptBg)"/>'
  +'<rect x="0" y="118" width="960" height="482" fill="url(#bbOptGlow)"/>';
 for(var gi2=0;gi2<12;gi2++)
  s+='<line x1="'+(60+gi2*76)+'" y1="132" x2="'+(60+gi2*76)+'" y2="452" stroke="#ffffff" stroke-opacity=".035" stroke-width="1"/>';
 s+='<polygon points="36,452 924,452 960,600 0,600" fill="url(#bbBench)"/>'
  +'<line x1="36" y1="452" x2="924" y2="452" stroke="#3d6b74" stroke-width="3"/>'
  +'<line x1="0" y1="600" x2="960" y2="600" stroke="#050e12" stroke-width="6"/>';
 var i;
 function beam(x1,y1,x2,y2,col,w){
  return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col
   +'" stroke-width="'+((w||4)+11)+'" stroke-linecap="round" opacity=".13"/>'
   +'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col
   +'" stroke-width="'+((w||4)+4)+'" stroke-linecap="round" opacity=".28"/>'
   +arrow(x1,y1,x2,y2,col,w)
   +'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="#ffffff"'
   +' stroke-width="1.4" stroke-linecap="round" opacity=".55"/>';
 }
 function shadow(x,y,rx){
  return '<ellipse cx="'+x+'" cy="'+(y||466)+'" rx="'+(rx||52)+'" ry="9" fill="#000000" opacity=".38"/>';
 }
 function mount(x,topY){
  return shadow(x,466,44)
   +'<line x1="'+x+'" y1="'+topY+'" x2="'+x+'" y2="452" stroke="'+C.metal+'" stroke-width="7"/>'
   +'<rect x="'+(x-34)+'" y="448" width="68" height="13" rx="5" fill="#24444e" stroke="#3d6b74" stroke-width="2"/>';
 }
 var xv=(typeof d._x==="number")?d._x:(d.set?d.set[0]:0);
 var yv=(typeof d._y==="number")?d._y:q;
 var rail='<rect x="96" y="440" width="768" height="17" rx="7" fill="#1b343d" stroke="#3d6b74" stroke-width="2.4"/>';
 for(var ri2=0;ri2<25;ri2++)
  rail+='<circle cx="'+(118+ri2*30)+'" cy="448" r="3.4" fill="#0a1a20" stroke="#3d6b74" stroke-width="1.2"/>';
 for(var rt=0;rt<=10;rt++)
  rail+=txt(118+rt*72,482,String(rt*10),12,C.mut);
 function waveColor(lam){
  var stops=[[400,"#8b5cf6"],[450,"#3b82f6"],[500,"#10d9a0"],[550,"#7dff6b"],[600,"#ffe66d"],[650,"#ff9f43"],[700,"#ff5964"]];
  lam=clamp(lam||550,400,700);
  for(var j=1;j<stops.length;j++)if(lam<=stops[j][0])return stops[j][1];
  return "#ff5964";
 }
 function pol(x,y,r,deg,label){
  var a=deg*Math.PI/180,out=shadow(x,466,r*0.8)
   +'<circle cx="'+x+'" cy="'+y+'" r="'+(r+7)+'" fill="none" stroke="#33565e" stroke-width="5"/>';
  for(var tk=0;tk<24;tk++){
   var ta=tk*Math.PI/12;
   out+='<line x1="'+(x+(r+2)*Math.cos(ta))+'" y1="'+(y+(r+2)*Math.sin(ta))
    +'" x2="'+(x+(r+(tk%6===0?13:8))*Math.cos(ta))+'" y2="'+(y+(r+(tk%6===0?13:8))*Math.sin(ta))
    +'" stroke="#8cd2c6" stroke-width="'+(tk%6===0?3:1.8)+'"/>';
  }
  out+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#bbGlass)" stroke="'+C.acc+'" stroke-width="4"/>'
   +'<circle cx="'+(x+(r+16)*Math.cos(a))+'" cy="'+(y+(r+16)*Math.sin(a))+'" r="11" fill="#e8a33d" stroke="#fff3d6" stroke-width="2.6"/>';
  for(var j=-2;j<=2;j++)
   out+='<line x1="'+(x-(r-12)*Math.cos(a)-j*(r/3.4)*Math.sin(a))+'" y1="'+(y-(r-12)*Math.sin(a)+j*(r/3.4)*Math.cos(a))
    +'" x2="'+(x+(r-12)*Math.cos(a)-j*(r/3.4)*Math.sin(a))+'" y2="'+(y+(r-12)*Math.sin(a)+j*(r/3.4)*Math.cos(a))
    +'" stroke="'+C.mut+'" stroke-width="3"/>';
  out+='<line x1="'+x+'" y1="'+(y+r)+'" x2="'+x+'" y2="452" stroke="'+C.metal+'" stroke-width="5"/>'
   +txt(x,y+r+34,label,15,C.mut);
  return out;
 }
 function lensShape(x,y,ry,concave){
  if(concave)return '<path d="M'+(x-22)+' '+(y-ry)+' Q'+(x+18)+' '+y+' '+(x-22)+' '+(y+ry)+' L'+(x+22)+' '+(y+ry)+' Q'+(x-18)+' '+y+' '+(x+22)+' '+(y-ry)+' Z" fill="rgba(120,200,255,.28)" stroke="'+C.blue+'" stroke-width="4"/>';
  return shadow(x,466,40)
   +'<ellipse cx="'+x+'" cy="'+y+'" rx="25" ry="'+ry+'" fill="url(#bbGlass)" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<path d="M'+(x-11)+' '+(y-ry*0.72)+' Q'+(x-17)+' '+y+' '+(x-11)+' '+(y+ry*0.72)
   +'" fill="none" stroke="#ffffff" stroke-width="4" opacity=".5" stroke-linecap="round"/>';
 }
 function source(x,y,col,label){
  col=col||C.gold;
  return shadow(x,466,54)
   +'<rect x="'+(x-42)+'" y="'+(y-46)+'" width="84" height="92" rx="16" fill="#17313b" stroke="#3d6b74" stroke-width="3"/>'
   +'<rect x="'+(x-42)+'" y="'+(y-46)+'" width="84" height="20" rx="10" fill="#ffffff" opacity=".07"/>'
   +'<circle cx="'+x+'" cy="'+y+'" r="'+(40+5*Math.sin(ph*4))+'" fill="'+col+'" opacity=".16"/>'
   +'<circle cx="'+x+'" cy="'+y+'" r="27" fill="url(#bbLamp)" stroke="'+col+'" stroke-width="3.4"/>'
   +'<circle cx="'+(x-8)+'" cy="'+(y-9)+'" r="8" fill="#ffffff" opacity=".75"/>'
   +'<line x1="'+x+'" y1="'+(y+46)+'" x2="'+x+'" y2="452" stroke="'+C.metal+'" stroke-width="7"/>'
   +'<rect x="'+(x-36)+'" y="448" width="72" height="13" rx="5" fill="#24444e" stroke="#3d6b74" stroke-width="2"/>'
   +txt(x,y+72,label||L("مصدر","source"),15,C.mut);
 }
 if(kind==="snell"){
  var thi=Math.asin(clamp(xv,0,1)),thr=Math.asin(clamp(yv,0,1)),cx=480,cy=320;
  s+='<rect x="180" y="320" width="600" height="150" fill="rgba(109,179,242,.28)"/>'
   +'<line x1="180" y1="320" x2="780" y2="320" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<line x1="480" y1="145" x2="480" y2="470" stroke="'+C.mut+'" stroke-dasharray="7 8" stroke-width="3"/>'
   +txt(250,285,"n1",19,C.mut)+txt(710,430,"n2",19,C.blue);
  s+=beam(cx-245*Math.sin(thi),cy-245*Math.cos(thi),cx,cy,C.gold,6)
   +beam(cx,cy,cx+225*Math.sin(thi),cy-225*Math.cos(thi),C.mut,4)
   +beam(cx,cy,cx+235*Math.sin(thr),cy+235*Math.cos(thr),C.acc,6)
   +photonDots(cx-245*Math.sin(thi),cy-245*Math.cos(thi),cx,cy,ph,4)
   +txt(cx-72,cy-92,"θi",20,C.gold)+txt(cx+58,cy+104,"θr",20,C.acc)
   +txt(660,190,L("منعكس","reflected"),16,C.mut)
   +txt(480,150,"sinθr = (n1/n2) sinθi",20,C.gold);
  return s;
 }
 if(kind==="tir"){
  var thc=Math.asin(clamp(yv,0,1)),cx2=480,cy2=320;
  s+='<rect x="180" y="320" width="600" height="150" fill="rgba(109,179,242,.34)"/>'
   +'<line x1="180" y1="320" x2="780" y2="320" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<line x1="480" y1="150" x2="480" y2="470" stroke="'+C.mut+'" stroke-dasharray="7 8" stroke-width="3"/>'
   +txt(255,430,"n1",19,C.blue)+txt(705,285,"n2",19,C.mut);
  s+=beam(cx2-235*Math.sin(thc),cy2+235*Math.cos(thc),cx2,cy2,C.gold,6)
   +beam(cx2,cy2,cx2+235*Math.sin(thc),cy2+235*Math.cos(thc),C.acc,6)
   +beam(cx2,cy2,790,cy2,C.blue,5)
   +txt(cx2-66,cy2+104,"θc",20,C.gold)
   +txt(650,292,L("شعاع راعٍ للسطح","grazing ray"),16,C.blue)
   +txt(480,160,L("عند الحرجة: انعكاس كلي بعدها","at critical: total reflection beyond"),19,C.acc);
  return s;
 }
 if(kind==="prism"){
  var col=waveColor(xv),exitA=(clamp(yv,32,40)-30)*Math.PI/180;
  var spotY=318+300*Math.tan(exitA);
  s+='<path d="M430 150 L580 430 L280 430 Z" fill="rgba(143,211,255,.24)" stroke="'+C.blue+'" stroke-width="4"/>'
   +beam(125,300,355,300,C.ink,6)
   +'<line x1="355" y1="300" x2="505" y2="318" stroke="'+col+'" stroke-width="6"/>'
   +beam(505,318,800,spotY,col,6)
   +'<line x1="355" y1="300" x2="800" y2="300" stroke="'+C.mut+'" stroke-dasharray="7 8" stroke-width="3"/>'
   +'<rect x="800" y="190" width="24" height="270" fill="#e8f4ee"/>'
   +'<circle cx="812" cy="'+spotY+'" r="17" fill="'+col+'"/>'
   +photonDots(125,300,355,300,ph,4)
   +txt(430,478,L("منشور: انحراف أصغر وتشتت","prism: minimum deviation and dispersion"),17,C.mut)
   +txt(650,272,"δ",22,C.gold)+txt(812,175,L("شاشة","screen"),15,C.mut);
  [400,500,600,700].forEach(function(lam,j){
   if(Math.abs(lam-xv)<20)return;
   var yy=318+300*Math.tan((8-j*1.6)*Math.PI/180);
   s+='<line x1="505" y1="318" x2="800" y2="'+yy+'" stroke="'+waveColor(lam)+'" stroke-width="3" opacity=".35"/>';
  });
  return s;
 }
 if(kind==="fiber"){
  var screenX=430+28*xv,spotR=12+34*Math.max(0,yv);
  s+=rail
   +'<rect x="120" y="286" width="245" height="68" rx="16" fill="rgba(109,179,242,.30)" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<rect x="120" y="306" width="245" height="28" fill="rgba(255,209,102,.35)"/>'
   +'<path d="M135 320 L205 306 L275 334 L345 312 L365 320" fill="none" stroke="'+C.gold+'" stroke-width="6"/>'
   +'<path d="M365 320 L'+screenX+' '+(320-spotR)+' L'+screenX+' '+(320+spotR)+' Z" fill="rgba(255,209,102,.20)" stroke="'+C.gold+'" stroke-width="3"/>'
   +'<line x1="'+screenX+'" y1="175" x2="'+screenX+'" y2="465" stroke="#e8f4ee" stroke-width="10"/>'
   +'<ellipse cx="'+screenX+'" cy="320" rx="13" ry="'+spotR+'" fill="'+C.gold+'" opacity=".9"/>'
   +arrow(365,430,screenX,430,C.acc,4)+txt((365+screenX)/2,462,"L",19,C.acc)
   +arrow(screenX+28,320,screenX+28,320-spotR,C.amber,4)+txt(screenX+52,320-spotR/2,"r",19,C.amber)
   +txt(240,255,L("ليف بصري","optical fibre"),17,C.blue)
   +txt(480,160,"r = L tanθmax",21,C.gold);
  return s;
 }
 if(kind==="lens"||kind==="rays"){
  var axis=330,lensX=kind==="lens"?560:520;
  var objX,objH,imgX,imgH,fPx;
  if(kind==="lens"){
   var di=yv>0?1/yv:30;
   objX=lensX-6.5*xv;objH=92;imgX=lensX+9*di;imgH=-objH*di/Math.max(1,xv);fPx=66;
  }else{
   objX=300;objH=28+13*xv;imgX=652;imgH=-Math.max(0,yv)*13;fPx=82;
  }
  imgX=clamp(imgX,620,845);imgH=clamp(imgH,-150,-18);
  s+=rail+'<line x1="110" y1="'+axis+'" x2="860" y2="'+axis+'" stroke="'+C.line+'" stroke-dasharray="7 8" stroke-width="3"/>'
   +lensShape(lensX,axis,118,false)
   +arrow(objX,axis,objX,axis-objH,C.acc,6)+txt(objX,axis+42,L("جسم","object"),15,C.acc)
   +arrow(imgX,axis,imgX,axis-imgH,C.amber,6)+txt(imgX,axis+42,L("صورة مقلوبة","inverted image"),15,C.amber);
  [-1,1].forEach(function(sgn){
   s+='<circle cx="'+(lensX+sgn*fPx)+'" cy="'+axis+'" r="7" fill="'+C.gold+'"/>'
    +txt(lensX+sgn*fPx,axis+34,"F",16,C.gold);
  });
  s+='<path d="M'+objX+' '+(axis-objH)+' L'+lensX+' '+(axis-objH)+' L'+imgX+' '+(axis-imgH)+'" fill="none" stroke="'+C.gold+'" stroke-width="3.5"/>'
   +'<path d="M'+objX+' '+(axis-objH)+' L'+lensX+' '+axis+' L'+imgX+' '+(axis-imgH)+'" fill="none" stroke="'+C.blue+'" stroke-width="3.5"/>'
   +'<path d="M'+objX+' '+(axis-objH)+' L'+(lensX-fPx)+' '+axis+' L'+lensX+' '+(axis-imgH)+' L'+imgX+' '+(axis-imgH)+'" fill="none" stroke="'+C.acc+'" stroke-width="3" stroke-dasharray="8 7"/>'
   +txt(480,155,kind==="lens"?"1/f = 1/do + 1/di":L("الأشعة الثلاثة الرئيسية","three principal rays"),20,C.gold);
  return s;
 }
 if(kind==="compound"){
  var focusX=yv>0?clamp(650+520/Math.max(1,yv),700,850):820;
  s+=rail+source(150,320,C.gold)
   +beam(190,255,455,255,C.gold,4)+beam(190,385,455,385,C.gold,4)
   +lensShape(470,320,112,false)+lensShape(535,320,96,xv<0)
   +txt(470,205,"P1",18,C.blue)+txt(535,205,"P2",18,C.blue);
  if(yv>0){
   s+=beam(560,255,focusX,320,C.acc,4)+beam(560,385,focusX,320,C.acc,4)
    +'<circle cx="'+focusX+'" cy="320" r="12" fill="'+C.gold+'"/>'+txt(focusX,285,"F",18,C.gold);
  }else{
   s+=beam(560,255,820,205,C.acc,4)+beam(560,385,820,435,C.acc,4)
    +'<line x1="560" y1="255" x2="700" y2="320" stroke="'+C.mut+'" stroke-dasharray="6 7"/>'
    +'<line x1="560" y1="385" x2="700" y2="320" stroke="'+C.mut+'" stroke-dasharray="6 7"/>';
  }
  s+=txt(500,160,"P = P1 + P2",22,C.gold)
   +txt(500,478,L("عدستان متلاصقتان","lenses in contact"),16,C.mut);
  return s;
 }
 if(kind==="aberration"){
  var irisH=28+3.2*xv,blurR=10+58*Math.max(0,yv);
  s+=rail+source(150,320,"#7dff6b",L("ضوء أحادي","monochromatic"))
   +'<rect x="360" y="190" width="22" height="'+(130-irisH)+'" fill="'+C.metal+'"/>'
   +'<rect x="360" y="'+(320+irisH)+'" width="22" height="'+(130-irisH)+'" fill="'+C.metal+'"/>'
   +arrow(371,320-irisH,371,320+irisH,C.amber,3)+txt(371,478,"D",17,C.amber)
   +lensShape(480,320,122,false)
   +beam(190,320-irisH,480,320-irisH,C.gold,3.5)
   +beam(190,320+irisH,480,320+irisH,C.gold,3.5)
   +beam(190,320,480,320,C.acc,3.5)
   +'<path d="M480 '+(320-irisH)+' L650 320 L760 '+(320+blurR)+'" fill="none" stroke="'+C.red+'" stroke-width="3.5"/>'
   +'<path d="M480 '+(320+irisH)+' L650 320 L760 '+(320-blurR)+'" fill="none" stroke="'+C.blue+'" stroke-width="3.5"/>'
   +'<line x1="760" y1="190" x2="760" y2="455" stroke="#e8f4ee" stroke-width="9"/>'
   +'<circle cx="760" cy="320" r="'+blurR+'" fill="'+C.amber+'" opacity=".48"/>'
   +txt(650,285,L("بؤرة هامشية","marginal focus"),15,C.red)
   +txt(760,175,L("بقعة تمويه","blur spot"),16,C.amber)
   +txt(480,150,L("زيغ كروي: الهامشي يركز أقصر","spherical aberration: marginal rays focus shorter"),18,C.gold);
  return s;
 }
 if(kind==="coherence"||kind==="coherdecay"){
  var vis=kind==="coherence"?clamp(yv,0,1):clamp(yv,0,1);
  var arm=kind==="coherence"?xv*70:xv*28;
  s+=rail+source(150,320,C.gold)
   +beam(190,320,420,320,C.gold,5)
   +'<rect x="420" y="255" width="18" height="130" fill="rgba(143,211,255,.55)" stroke="'+C.blue+'" transform="rotate(35 429 320)"/>'
   +beam(429,320,429,185,C.blue,5)+'<rect x="379" y="158" width="100" height="18" fill="'+C.metal+'"/>'
   +beam(438,320,610+arm,320,C.acc,5)+'<rect x="'+(615+arm)+'" y="255" width="18" height="130" fill="'+C.metal+'"/>'
   +beam(429,345,429,430,C.gold,4);
  for(i=0;i<9;i++){
   var yy=414+(i-4)*7;
   s+='<rect x="350" y="'+yy+'" width="160" height="5" fill="'+C.gold+'" opacity="'+(0.12+0.88*vis*(i%2?0.25:1))+'"/>';
  }
  s+=txt(429,382,L("هدب على الكاشف","fringes on detector"),15,C.mut)
   +txt(650,170,kind==="coherence"?"I = I0 cos²(πΔ/λ)":"V = exp(−Δ/Lc)",20,C.gold)
   +txt(610+arm,235,L("مرآة متحركة","moving mirror"),15,C.acc);
  return s;
 }
 if(kind==="thinfilm"){
  var filmH=16+15*xv;
  s+='<rect x="250" y="350" width="470" height="105" fill="rgba(109,179,242,.30)" stroke="'+C.blue+'" stroke-width="3"/>'
   +'<rect x="250" y="'+(350-filmH)+'" width="470" height="'+filmH+'" fill="rgba(125,255,107,.42)" stroke="#7dff6b" stroke-width="3"/>'
   +beam(300,185,455,350-filmH,"#7dff6b",6)
   +beam(455,350-filmH,620,185,"#7dff6b",6)
   +beam(300,225,505,350,"#7dff6b",4)
   +beam(505,350,670,225,"#7dff6b",4)
   +'<circle cx="640" cy="205" r="'+(24+7*Math.sin(ph*4))+'" fill="#7dff6b" opacity=".55"/>'
   +txt(485,478,L("قاعدة أعلى معاملًا","higher-index substrate"),16,C.blue)
   +txt(485,320-filmH,"t",20,"#7dff6b")
   +txt(480,150,"2nt = mλ   (λ = 550 nm)",21,C.gold);
  return s;
 }
 if(kind==="michelson"){
  var mx=620+20*xv;
  s+=rail+source(150,320,C.gold)
   +beam(190,320,420,320,C.gold,5)
   +'<rect x="420" y="255" width="18" height="130" fill="rgba(143,211,255,.55)" stroke="'+C.blue+'" transform="rotate(35 429 320)"/>'
   +txt(429,235,L("مقسم شعاع","beam splitter"),15,C.blue)
   +beam(429,320,429,185,C.blue,5)+'<rect x="379" y="158" width="100" height="18" fill="'+C.metal+'"/>'
   +txt(429,145,L("مرآة ثابتة","fixed mirror"),15,C.mut)
   +beam(438,320,mx,320,C.acc,5)+'<rect x="'+(mx+5)+'" y="255" width="18" height="130" fill="'+C.metal+'"/>'
   +arrow(mx-70,425,mx+23,425,C.amber,4)+txt(mx-20,462,"d",18,C.amber)
   +beam(429,345,429,425,C.gold,4);
  for(i=0;i<7;i++)s+='<circle cx="429" cy="430" r="'+(8+i*7)+'" fill="none" stroke="'+C.gold+'" stroke-width="3.5" opacity="'+(0.95-i*0.11)+'"/>';
  s+=txt(650,170,"N = 2d/λ",21,C.gold);
  return s;
 }
 if(kind==="rings"){
  var outer=clamp(Math.sqrt(Math.max(0,yv))*55,45,198);
  s+='<path d="M250 250 Q480 150 710 250 L710 285 L250 285 Z" fill="rgba(143,211,255,.28)" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<rect x="230" y="300" width="500" height="24" fill="'+C.metal+'"/>'
   +'<path d="M250 285 L710 285 L710 300 L250 300 Z" fill="rgba(255,209,102,.35)"/>'
   +txt(480,205,L("عدسة محدبة مستوية","plano-convex lens"),16,C.blue)
   +txt(480,352,L("إسفين هواء","air wedge"),15,C.amber);
  for(i=0;i<7;i++){
   var rr=outer*Math.sqrt((i+1)/7);
   s+='<circle cx="480" cy="438" r="'+rr*0.42+'" fill="none" stroke="'+(i%2?C.gold:C.blue)+'" stroke-width="5" opacity="'+(1-i*0.09)+'"/>';
  }
  s+=txt(480,150,"rm² = mλR",21,C.gold);
  return s;
 }
 if(kind==="singleslit"||kind==="doubleslit"||kind==="grating"){
  var gap,spacing;
  s+=rail+source(165,320,C.gold)+beam(205,320,415,320,C.gold,5)
   +'<rect x="430" y="180" width="24" height="280" fill="'+C.metal+'"/>';
  if(kind==="singleslit"){
   gap=10+72*xv;
   s+='<rect x="428" y="'+(320-gap/2)+'" width="28" height="'+gap+'" fill="#08161a"/>'
    +txt(442,150,"a",20,C.acc);
   var central=clamp(34+62*yv,55,205);
   s+='<path d="M454 320 L770 '+(320-central/2)+' M454 320 L770 '+(320+central/2)+'" stroke="'+C.gold+'" stroke-width="3" opacity=".65"/>'
    +'<rect x="770" y="180" width="24" height="280" fill="#e8f4ee"/>'
    +'<rect x="794" y="'+(320-central/2)+'" width="58" height="'+central+'" fill="'+C.gold+'" opacity=".82"/>'
    +txt(823,165,L("قمة مركزية","central maximum"),15,C.gold);
  }else if(kind==="doubleslit"){
   gap=24+92*xv;spacing=clamp(15+16*yv,24,104);
   [320-gap/2,320+gap/2].forEach(function(yy){
    s+='<rect x="428" y="'+(yy-10)+'" width="28" height="20" fill="#08161a"/>'
     +'<path d="M454 '+yy+' L770 230 M454 '+yy+' L770 320 M454 '+yy+' L770 410" stroke="'+C.gold+'" stroke-width="2.5" opacity=".45"/>';
   });
   s+=arrow(442,320-gap/2,442,320+gap/2,C.acc,3)+txt(410,320,"d",19,C.acc)
    +fringeScreen(770,185,270,spacing,C.gold,9)
    +txt(600,155,"Δy = λL/d",20,C.gold);
  }else{
   for(i=0;i<13;i++)s+='<line x1="'+(434+i*2)+'" y1="190" x2="'+(434+i*2)+'" y2="450" stroke="#08161a" stroke-width="1.6"/>';
   var ang=Math.asin(clamp(yv,0,1))*0.55,spot=320-330*Math.tan(ang);
   [-2,-1,0,1,2].forEach(function(m){
    var yy=320-m*(spot-320)/Math.max(1,xv);
    if(yy<185||yy>455)return;
    s+='<line x1="454" y1="320" x2="790" y2="'+yy+'" stroke="'+C.gold+'" stroke-width="'+(m===Math.round(xv)?6:3)+'" opacity="'+(m===Math.round(xv)?1:.38)+'"/>';
   });
   s+='<rect x="790" y="180" width="24" height="280" fill="#e8f4ee"/>'
    +'<circle cx="802" cy="'+spot+'" r="16" fill="'+C.gold+'"/>'
    +txt(442,150,L("محزوز","grating"),16,C.acc)
    +txt(620,155,"d sinθ = mλ",20,C.gold);
  }
  return s;
 }
 if(kind==="airy"){
  var apR=24+10*xv,ringR=clamp(14+4.6*yv,24,100);
  s+=rail+source(160,320,C.gold)+beam(200,320,420,320,C.gold,5)
   +'<circle cx="455" cy="320" r="'+apR+'" fill="rgba(8,22,26,.85)" stroke="'+C.metal+'" stroke-width="10"/>'
   +txt(455,455,"D",18,C.acc)
   +lensShape(590,320,105,false)
   +beam(620,320,735,320,C.gold,4);
  for(i=4;i>=0;i--)s+='<circle cx="765" cy="320" r="'+(ringR*(0.35+i*0.34))+'" fill="none" stroke="'+C.gold+'" stroke-width="6" opacity="'+(0.95-i*0.16)+'"/>';
  s+=txt(765,175,L("نمط آيري","Airy pattern"),16,C.gold)
   +txt(480,150,"r = 1.22λf/D",20,C.gold);
  return s;
 }
 if(kind==="malus"){
  s+=rail+source(150,320,C.gold)+beam(190,320,330,320,C.gold,6)
   +pol(405,320,82,0,L("مستقطب","polarizer"))
   +beam(492,320,560,320,C.gold,6)
   +pol(635,320,82,xv,L("محلل θ","analyzer θ"))
   +beam(722,320,820,320,C.gold,2+9*clamp(yv/2.6,0,1))
   +'<circle cx="842" cy="320" r="'+(12+30*clamp(yv/2.6,0,1))+'" fill="'+C.gold+'" opacity="'+(0.25+0.7*clamp(yv/2.6,0,1)).toFixed(2)+'"/>'
   +txt(520,165,"I = I0 cos²θ",21,C.gold);
  return s;
 }
 if(kind==="brewster"){
  var thB=Math.atan(Math.max(0,yv)),cx3=480,cy3=320;
  s+='<rect x="180" y="320" width="600" height="150" fill="rgba(109,179,242,.30)"/>'
   +'<line x1="180" y1="320" x2="780" y2="320" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<line x1="480" y1="145" x2="480" y2="470" stroke="'+C.mut+'" stroke-dasharray="7 8" stroke-width="3"/>'
   +txt(255,285,"n1",19,C.mut)+txt(745,455,"n2",19,C.blue);
  s+=beam(cx3-245*Math.sin(thB),cy3-245*Math.cos(thB),cx3,cy3,C.gold,6)
   +beam(cx3,cy3,cx3+245*Math.sin(thB),cy3-245*Math.cos(thB),C.blue,6)
   +beam(cx3,cy3,cx3+235*Math.cos(thB),cy3+235*Math.sin(thB),C.acc,6);
  for(i=0;i<5;i++){
   var u=0.25+i*0.16;
   s+='<circle cx="'+(cx3+245*Math.sin(thB)*u)+'" cy="'+(cy3-245*Math.cos(thB)*u)+'" r="6" fill="#fff"/>';
  }
  s+=txt(cx3-70,cy3-95,"θB",20,C.gold)
   +txt(690,162,L("منعكس مستقطب","polarized reflection"),16,C.blue)
   +txt(615,405,L("منكسر متعامد","perpendicular refracted"),16,C.acc)
   +txt(480,150,"tanθB = n2/n1",20,C.gold);
  return s;
 }
 if(kind==="birefringence"){
  var plateW=52+1.25*xv,frac=yv-Math.floor(yv);
  s+=rail+source(145,320,C.gold)+beam(185,320,300,320,C.gold,5)
   +pol(365,320,76,0,L("مستقطب","polarizer"))
   +'<rect x="470" y="215" width="'+plateW+'" height="210" rx="12" fill="rgba(179,136,255,.28)" stroke="#b388ff" stroke-width="4"/>'
   +'<line x1="482" y1="405" x2="'+(458+plateW)+'" y2="235" stroke="#b388ff" stroke-width="4"/>'
   +'<line x1="482" y1="235" x2="'+(458+plateW)+'" y2="405" stroke="'+C.mut+'" stroke-width="3" stroke-dasharray="7 7"/>'
   +txt(470+plateW/2,478,L("صفيحة موجية","wave plate"),15,"#b388ff")
   +txt(470+plateW/2,190,L("سريع / بطيء","fast / slow"),15,"#b388ff")
   +beam(478+plateW,320,610,320,C.gold,5)
   +pol(680,320,76,90,L("محلل","analyzer"))
   +'<ellipse cx="835" cy="320" rx="'+(16+24*Math.abs(Math.sin(Math.PI*frac)))+'" ry="'+(34-18*Math.abs(Math.sin(Math.PI*frac)))+'" fill="none" stroke="'+C.gold+'" stroke-width="5"/>'
   +txt(520,150,"Γ = Δn·t/λ",21,C.gold);
  return s;
 }
 if(kind==="polarimeter"){
  var tubeW=170+19*xv;
  s+=rail+source(140,320,C.gold)+beam(180,320,275,320,C.gold,5)
   +pol(335,320,72,0,L("مستقطب","polarizer"))
   +'<rect x="430" y="282" width="'+tubeW+'" height="76" rx="34" fill="rgba(125,255,107,.24)" stroke="#7dff6b" stroke-width="4"/>'
   +txt(430+tubeW/2,478,L("محلول سكر","sugar solution"),15,"#7dff6b")
   +beam(438+tubeW,320,655,320,C.gold,5)
   +pol(725,320,72,yv,L("محلل","analyzer"))
   +'<circle cx="845" cy="320" r="24" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
   +txt(845,382,L("انطفاء","extinction"),14,C.mut)
   +txt(520,165,"α = [α]lc",21,C.gold);
  return s;
 }
 if(kind==="laser"){
  var out=clamp(yv/21,0,1);
  s+=rail
   +'<rect x="150" y="250" width="95" height="140" rx="14" fill="rgba(232,163,61,.28)" stroke="'+C.amber+'" stroke-width="4"/>'
   +txt(197,235,L("ضخ","pump"),16,C.amber)
   +beam(250,320,315,320,C.amber,6)
   +'<rect x="330" y="228" width="360" height="184" rx="18" fill="rgba(255,89,100,.14)" stroke="'+C.red+'" stroke-width="3"/>'
   +'<rect x="312" y="205" width="22" height="230" fill="'+C.metal+'"/>'
   +'<rect x="690" y="205" width="15" height="230" fill="'+C.metal+'" opacity=".78"/>'
   +particles(355,255,310,130,ph,0.5+out,28,"#ff8fa3");
  for(i=0;i<4;i++)s+='<line x1="340" y1="'+(272+i*32)+'" x2="688" y2="'+(272+i*32)+'" stroke="'+C.red+'" stroke-width="3" opacity="'+(0.25+0.7*out)+'"/>';
  if(yv>0.05)s+=beam(712,320,885,320,C.red,4+9*out);
  else s+=txt(795,320,L("لا خرج عند العتبة","no output at threshold"),16,C.mut);
  s+=txt(510,180,L("تجويف ليزر: انبعاث محفز","laser cavity: stimulated emission"),18,C.mut)
   +txt(510,478,"Pout = η(Ppump − Pth)",18,C.gold);
  return s;
 }
 if(kind==="spectrometer"||kind==="spectrum"){
  var lam=kind==="spectrometer"?xv:yv,col2=waveColor(lam);
  var telAng=kind==="spectrometer"?yv:xv;
  var tx=650+150*Math.cos((telAng-20)*Math.PI/180),ty=320-150*Math.sin((telAng-20)*Math.PI/180);
  s+=rail
   +source(165,320,kind==="spectrometer"?col2:C.ink,kind==="spectrometer"?L("خط معلوم","known line"):L("مصباح مجهول","unknown lamp"))
   +beam(205,320,405,320,col2,6)
   +'<path d="M430 205 L520 435 L340 435 Z" fill="rgba(143,211,255,.25)" stroke="'+C.blue+'" stroke-width="4"/>';
  [404,491,546,577,656].forEach(function(l2){
   var yy=320-(l2-530)*0.42;
   s+='<line x1="478" y1="320" x2="720" y2="'+yy+'" stroke="'+waveColor(l2)+'" stroke-width="'+(Math.abs(l2-lam)<25?6:3)+'" opacity="'+(Math.abs(l2-lam)<25?1:.4)+'"/>'
    +'<rect x="720" y="'+(yy-12)+'" width="78" height="24" rx="7" fill="'+waveColor(l2)+'"/>';
  });
  s+='<line x1="478" y1="320" x2="'+tx+'" y2="'+ty+'" stroke="#fff" stroke-width="5"/>'
   +'<circle cx="'+tx+'" cy="'+ty+'" r="24" fill="'+C.surf+'" stroke="#fff" stroke-width="4"/>'
   +txt(tx,ty-42,L("تلسكوب","telescope"),15,C.ink)
   +txt(480,150,kind==="spectrometer"?"θ = aλ + b":"λ = (θ − b)/a",21,C.gold);
  return s;
 }
 if(kind==="freeoptics"){
  var col3=waveColor(xv),ang2=Math.asin(clamp(yv,0,1))*0.72,spot2=320-300*Math.tan(ang2);
  var fb=d._free||{s1:"lens",s2:"grating",s3:"screen"};
  function slotEl(el,x){
   if(el==="polarizer")return pol(x,320,62,35,L("مستقطب","polarizer"));
   if(el==="lens")return lensShape(x,320,92,false)+txt(x,455,L("عدسة","lens"),15,C.blue);
   if(el==="grating"){
    var g='<rect x="'+(x-12)+'" y="195" width="24" height="255" fill="'+C.metal+'"/>';
    for(var gi3=0;gi3<13;gi3++)g+='<line x1="'+(x-8+gi3*1.6)+'" y1="205" x2="'+(x-8+gi3*1.6)+'" y2="440" stroke="#08161a" stroke-width="1.4"/>';
    return g+txt(x,175,L("محزوز","grating"),16,C.acc);
   }
   if(el==="mirror")return '<rect x="'+(x-8)+'" y="210" width="16" height="220" fill="#cfd8dc" stroke="'+C.metal+'" stroke-width="3" transform="rotate(18 '+x+' 320)"/>'
    +txt(x,175,L("مرآة","mirror"),16,C.red);
   if(el==="detector")return '<rect x="'+(x-34)+'" y="255" width="68" height="130" rx="14" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
    +txt(x,455,L("كاشف","detector"),15,C.acc);
   if(el==="screen")return '<rect x="'+(x-12)+'" y="180" width="24" height="280" fill="#e8f4ee"/>'
    +txt(x,165,L("شاشة","screen"),15,C.mut);
   return txt(x,455,L("خانة فاضية","empty slot"),14,C.mut);
  }
  var blocked=fb.s1==="mirror"||fb.s2==="mirror"||fb.s1==="detector"||fb.s2==="detector";
  s+=rail+source(135,320,col3,L("مصدر ومرشح","source + filter"))
   +beam(172,320,262,320,col3,6)
   +slotEl(fb.s1,320)
   +(blocked?"":beam(368,320,462,320,col3,5))
   +slotEl(fb.s2,510);
  if(!blocked&&fb.s2==="grating"&&(fb.s3==="screen"||fb.s3==="detector")){
   s+='<line x1="522" y1="320" x2="800" y2="320" stroke="'+col3+'" stroke-width="3" opacity=".38"/>'
    +beam(522,320,800,spot2,col3,6)
    +slotEl(fb.s3,812)
    +'<circle cx="812" cy="'+spot2+'" r="16" fill="'+col3+'"/>'
    +txt(700,300,L("رتبة أولى","first order"),15,col3);
  }else if(!blocked){
   s+=beam(558,320,800,320,col3,5)+slotEl(fb.s3,812);
  }else{
   s+=slotEl(fb.s3,812)
    +txt(560,180,L("الشعاع محجوب أو منعكس","beam blocked or reflected"),18,C.red);
  }
  s+=txt(480,145,L("منضدة مفتوحة: بدّل العناصر وقِس","open bench: swap elements and measure"),19,C.gold);
  return s;
 }
 if(kind==="poynting"||kind==="radpressure"||kind==="photonflux"||kind==="absorption"||kind==="fourier"||kind==="hologram"||kind==="nonlinear"||kind==="spatialcoh"){
  s+=rail;
  if(kind==="poynting"){
   var amp=30+85*q;
   s+=source(140,320,C.gold,L("حزمة","beam"));
   var ePath="M190 320 ",bPath="M190 320 ";
   for(i=0;i<=60;i++){var u=i/60,xx=190+u*560;
    ePath+="L"+xx+" "+(320-amp*Math.sin(u*18.8+ph*5))+" ";
    bPath+="L"+xx+" "+(320-amp*0.55*Math.cos(u*18.8+ph*5))+" ";}
   s+='<path d="'+ePath+'" fill="none" stroke="'+C.red+'" stroke-width="5"/>'
    +'<path d="'+bPath+'" fill="none" stroke="'+C.blue+'" stroke-width="4" opacity=".85"/>'
    +beam(760,320,875,320,C.acc,8)
    +txt(300,190,"E",22,C.red)+txt(300,455,"B",22,C.blue)
    +txt(480,150,"S = E × H · I = ½ε₀cE₀²",21,C.gold)
    +txt(820,300,"S",20,C.acc);
  }else if(kind==="radpressure"){
   var bend=10+70*q;
   s+=source(140,320,C.red,L("حزمة قوية","strong beam"))
    +beam(185,320,430,320,C.red,6+8*q)
    +photonDots(200,320,420,320,ph,6,C.red)
    +'<line x1="470" y1="180" x2="470" y2="320" stroke="'+C.metal+'" stroke-width="5"/>'
    +'<g transform="rotate('+bend*0.22+' 470 320)"><rect x="440" y="310" width="60" height="150" rx="10" fill="#3a2a22" stroke="'+C.amber+'" stroke-width="4"/></g>'
    +txt(470,492,L("سطح ماص معلّق ينحرف بالضغط","suspended absorber deflects"),16,C.amber)
    +arrow(520,360,520+bend,360,C.gold,7)
    +txt(480,150,"P = I / c",22,C.gold);
  }else if(kind==="photonflux"){
   s+=source(140,320,"#7dff6b","550 nm")
    +beam(185,320,700,320,"#7dff6b",4+7*q)
    +photonDots(200,320,690,320,ph,4+Math.round(9*q),"#7dff6b")
    +'<rect x="710" y="255" width="120" height="130" rx="14" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
    +txt(770,318,L("عدّاد","counter"),17,C.acc)+txt(770,348,"hν",19,C.gold)
    +txt(480,150,L("كل فوتون يحمل","each photon carries")+" E = hc/λ",20,C.gold)
    +txt(480,492,L("قدرة أعلى تعني فوتونات أكثر لا فوتونا أقوى","more power means more photons, not stronger ones"),16,C.mut);
  }else if(kind==="absorption"){
   var thick=60+230*p,trans=0.08+0.85*q;
   s+=source(140,320,C.gold)+beam(185,320,330,320,C.gold,7)
    +'<rect x="330" y="205" width="'+thick+'" height="230" fill="rgba(255,140,60,'+(0.25+0.5*p)+')" stroke="'+C.amber+'" stroke-width="4"/>'
    +txt(330+thick/2,492,L("شريحة ماصة","absorbing slab"),16,C.amber)
    +beam(330+thick,320,720,320,C.gold,2+6*trans)
    +photonDots(345+thick,320,710,320,ph,Math.max(1,Math.round(7*trans)),C.gold)
    +'<rect x="730" y="255" width="105" height="130" rx="14" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
    +txt(782,325,L("كاشف","detector"),17,C.acc)
    +txt(480,150,"T = e^(−αx) · Beer-Lambert",21,C.gold);
  }else if(kind==="fourier"){
   var ap=26+95*p;
   s+=source(130,320,C.gold)+beam(175,320,300,320,C.gold,5)
    +lensShape(330,320,105,false)+txt(330,462,"L1",15,C.blue)
    +'<rect x="478" y="195" width="16" height="'+(125-ap)+'" fill="'+C.metal+'"/>'
    +'<rect x="478" y="'+(320+ap)+'" width="16" height="'+(125-ap)+'" fill="'+C.metal+'"/>'
    +txt(486,180,L("فتحة المرشح","filter aperture"),16,C.amber)
    +beam(500,320,600,320,C.acc,5)
    +lensShape(630,320,105,false)+txt(630,462,"L2",15,C.blue)
    +beam(660,320,790,320,C.acc,5)
    +'<rect x="800" y="215" width="26" height="210" fill="#e8f4ee"/>';
   for(i=0;i<7;i++)
    s+='<line x1="806" y1="'+(232+i*28)+'" x2="820" y2="'+(232+i*28)+'" stroke="#223" stroke-width="'+(2+5*q)+'"/>';
   s+=txt(480,140,L("معالج 4f: الفتحة الأوسع تمرر تفاصيل أدق","4f processor: wider aperture passes finer detail"),19,C.gold);
  }else if(kind==="hologram"){
   var half=0.18+0.5*p;
   s+=source(130,320,C.red,"laser")
    +'<rect x="300" y="250" width="18" height="140" transform="rotate(45 309 320)" fill="'+C.blue+'" opacity=".8"/>'
    +txt(309,440,L("مقسّم","splitter"),15,C.blue)
    +beam(325,300,640,320-190*half,C.red,5)
    +beam(325,345,640,320+190*half,C.amber,5)
    +'<rect x="650" y="200" width="26" height="240" fill="rgba(140,210,198,.25)" stroke="'+C.acc+'" stroke-width="4"/>'
    +txt(663,180,L("لوح هولوغرافي","holographic plate"),16,C.acc);
   var fr=4+Math.round(16*p);
   for(i=0;i<fr;i++)
    s+='<line x1="654" y1="'+(210+i*(220/Math.max(1,fr-1)))+'" x2="672" y2="'+(210+i*(220/Math.max(1,fr-1)))+'" stroke="'+C.gold+'" stroke-width="2.4"/>';
   s+=txt(480,140,L("حزمتان متقاطعتان تسجلان هدب التداخل","two crossing beams record the fringes"),19,C.gold)
    +txt(480,492,L("زاوية أكبر تعني هدبا أدق","larger angle means finer fringes"),16,C.mut);
  }else if(kind==="nonlinear"){
   s+=source(130,320,C.red,"1064 nm")
    +beam(175,320,380,320,C.red,5+7*p)
    +'<path d="M400 235 L500 320 L400 405 L330 320 Z" fill="rgba(140,210,198,.22)" stroke="'+C.acc+'" stroke-width="4"/>'
    +txt(415,462,L("بلورة لاخطية","nonlinear crystal"),16,C.acc)
    +beam(505,320,760,320,"#7dff6b",2+9*q)
    +photonDots(520,320,750,320,ph,Math.max(1,Math.round(8*q)),"#7dff6b")
    +txt(640,285,"532 nm",19,"#7dff6b")
    +txt(480,150,"P₂ ∝ P₁² · SHG",22,C.gold)
    +txt(480,492,L("فوتونان تحت أحمر يندمجان في فوتون أخضر","two infrared photons merge into one green"),16,C.mut);
  }else{
   var srcW=30+150*p,vis=0.12+0.85*q;
   s+='<rect x="120" y="'+(320-srcW/2)+'" width="34" height="'+srcW+'" rx="10" fill="'+C.gold+'"/>'
    +txt(137,492,L("مصدر ممتد","extended source"),15,C.mut)
    +beam(160,300,400,300,C.gold,4)+beam(160,340,400,340,C.gold,4)
    +'<rect x="410" y="215" width="20" height="210" fill="'+C.metal+'"/>'
    +'<rect x="414" y="288" width="12" height="24" fill="#08161a"/><rect x="414" y="330" width="12" height="24" fill="#08161a"/>'
    +txt(420,195,L("شقان","two slits"),16,C.ink)
    +beam(435,300,740,270,C.acc,4)+beam(435,340,740,370,C.acc,4)
    +'<rect x="750" y="205" width="26" height="230" fill="#e8f4ee"/>';
   for(i=0;i<9;i++)
    s+='<rect x="754" y="'+(222+i*24)+'" width="18" height="11" fill="#223" opacity="'+vis+'"/>';
   s+=txt(480,140,L("مصدر أعرض يمحو الهدب","wider source washes out the fringes"),19,C.gold);
  }
  return s;
 }
 /* generic optics fallback: safe lens bench */
 s+=rail+source(170,320,C.gold)+beam(205,320,430,320,C.gold,5)
  +lensShape(480,320,112,false)
  +beam(510,320,760,320,C.acc,5)
  +'<rect x="765" y="205" width="24" height="230" fill="#e8f4ee"/>'
  +txt(480,165,L("منضدة بصريات","optics bench"),19,C.mut);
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
function sceneThermoLegacy(kind,d,p,q,ph){
 var s=benchFloor(470),i;
 if(kind==="freethermo"){
  var spin=ph*(2+7*q),i2;
  s+='<rect x="120" y="205" width="170" height="190" rx="18" fill="rgba(255,110,40,.32)" stroke="'+C.red+'" stroke-width="4"/>'
   +particles(145,235,120,130,ph,0.5+q,20,C.gold)
   +txt(205,180,L("خزان ساخن Th","hot reservoir Th"),17,C.red)
   +'<rect x="360" y="190" width="190" height="220" rx="16" fill="rgba(109,179,242,.14)" stroke="'+C.blue+'" stroke-width="4"/>'
   +particles(385,255,140,125,ph,0.35+q,24,"rgba(190,230,255,.92)")
   +'<rect x="352" y="'+(300-70*p)+'" width="206" height="28" rx="8" fill="'+C.metal+'"/>'
   +'<line x1="455" y1="'+(300-70*p)+'" x2="455" y2="168" stroke="'+C.metal+'" stroke-width="9"/>'
   +txt(455,430,L("أسطوانة ومكبس","piston cylinder"),16,C.mut)
   +'<path d="M290 260 H360 M550 250 H650 M650 250 V360 H455 M360 360 H290" fill="none" stroke="'+C.amber+'" stroke-width="7" stroke-linejoin="round"/>'
   +arrow(305,260,350,260,C.red,5)+arrow(565,250,640,250,C.amber,5)+arrow(640,360,470,360,C.blue,5)
   +'<circle cx="720" cy="300" r="72" fill="none" stroke="'+C.metal+'" stroke-width="11"/>';
  for(i2=0;i2<6;i2++){var aa=spin+i2*Math.PI/3;
   s+='<path d="M720 300 Q'+(720+42*Math.cos(aa+0.55))+' '+(300+42*Math.sin(aa+0.55))+' '+(720+64*Math.cos(aa))+' '+(300+64*Math.sin(aa))+'" fill="none" stroke="'+C.acc+'" stroke-width="8" stroke-linecap="round"/>';}
  s+=txt(720,405,L("توربين ومولد","turbine + generator"),16,C.acc)
   +'<rect x="330" y="455" width="300" height="58" rx="16" fill="rgba(109,179,242,.24)" stroke="'+C.blue+'" stroke-width="4"/>'
   +particles(355,468,250,32,ph,0.18,16,"rgba(190,230,255,.95)")
   +'<rect x="382" y="468" width="196" height="36" rx="12" fill="rgba(8,22,26,.88)"/>'
   +txt(480,492,L("خزان بارد Tc","cold reservoir Tc"),17,C.blue)
   +arrow(455,410,455,452,C.blue,5)+arrow(720,372,720,470,C.acc,5)
   +txt(480,128,"η = 1 − Tc/Th",23,C.gold)
   +txt(205,430,L("صمامات وتوصيلات مفتوحة","open valves and pipes"),15,C.amber);
  return s;
 }
 if(kind==="saturation"||kind==="quality"||kind==="massbalance"||kind==="nozzle"||kind==="exergy"||kind==="humidity"||kind==="combustion"||kind==="mach"){
  if(kind==="saturation"){
   s+='<rect x="300" y="190" width="320" height="260" rx="22" fill="rgba(109,179,242,.14)" stroke="'+C.blue+'" stroke-width="4"/>'
    +'<rect x="312" y="350" width="296" height="88" fill="rgba(109,179,242,.5)"/>'
    +particles(330,215,260,120,ph,0.25+0.7*q,24,"rgba(190,230,255,.95)")
    +txt(460,330,L("بخار مشبع","saturated vapour"),17,C.blue)
    +txt(460,405,L("ماء سائل","liquid water"),17,C.ink)
    +heatArrows(360,520,4,ph,C.red)
    +thermometer(700,215,0.2+0.7*p)
    +gauge(180,300,56,q,"P")
    +txt(480,142,L("ماء وبخاره في اتزان: لكل حرارة ضغط تشبع واحد","water and vapour in equilibrium: one saturation pressure per temperature"),19,C.gold);
  }else if(kind==="quality"){
   var vapH=40+170*p;
   s+='<rect x="300" y="180" width="340" height="275" rx="22" fill="rgba(109,179,242,.12)" stroke="'+C.blue+'" stroke-width="4"/>'
    +'<rect x="312" y="'+(455-vapH)+'" width="316" height="'+vapH+'" fill="rgba(190,230,255,.35)"/>'
    +'<rect x="312" y="400" width="316" height="43" fill="rgba(109,179,242,.65)"/>'
    +particles(330,200,300,Math.max(30,vapH-30),ph,0.3+0.6*p,26,"rgba(230,245,255,.95)")
    +txt(470,240,L("بخار","vapour"),18,C.ink)
    +txt(470,428,L("سائل","liquid"),17,C.ink)
    +txt(470,492,"x = "+Math.round(d._x||0)+"% · "+L("جودة أعلى حجم نوعي أكبر","higher quality, larger specific volume"),17,C.amber)
    +thermometer(720,215,0.55)
    +txt(480,142,"v = vf + x·vfg",22,C.gold);
  }else if(kind==="massbalance"){
   var lvl2=300+40*Math.sin(ph*1.6);
   s+='<rect x="340" y="195" width="300" height="260" rx="20" fill="rgba(47,212,167,.10)" stroke="'+C.acc+'" stroke-width="4"/>'
    +'<rect x="352" y="'+lvl2+'" width="276" height="'+(443-lvl2)+'" fill="rgba(47,212,167,.45)"/>'
    +'<path d="M340 195 h300 M340 455 h300" stroke="'+C.acc+'" stroke-width="3" stroke-dasharray="10 8"/>'
    +arrow(150,265,335,265,C.gold,8)+txt(215,240,L("دخول","inlet"),17,C.gold)
    +arrow(645,390,835,390,C.blue,8)+txt(760,365,L("خروج","outlet"),17,C.blue)
    +txt(490,492,L("مستوى ثابت يعني دخولا يساوي خروجا","steady level means inlet equals outlet"),17,C.acc)
    +txt(480,142,"dm/dt = ṁin − ṁout = 0",21,C.gold);
  }else if(kind==="nozzle"){
   s+='<path d="M180 235 L520 300 L520 345 L180 410 Z" fill="rgba(255,140,60,.22)" stroke="'+C.amber+'" stroke-width="4"/>'
    +txt(330,492,L("فوهة متقاربة معزولة","insulated converging nozzle"),16,C.amber)
    +arrow(215,322,430,322,C.red,6)
    +txt(300,300,L("بخار بطيء عالي الإنثالبي","slow high-enthalpy steam"),16,C.red);
   for(i=0;i<5;i++){
    var yy=300+i*11,sp=120+260*q;
    s+=arrow(535,yy,535+sp,yy,C.acc,4+3*q);
   }
   s+=txt(690,285,L("نفثة سريعة","fast jet"),17,C.acc)
    +txt(480,150,"V = √(2Δh)",23,C.gold)
    +txt(480,205,L("الإنثالبي يتحول إلى طاقة حركة","enthalpy becomes kinetic energy"),17,C.mut);
  }else if(kind==="exergy"){
   s+='<rect x="140" y="205" width="230" height="230" rx="18" fill="rgba(255,110,40,.34)" stroke="'+C.red+'" stroke-width="4"/>'
    +particles(170,235,170,170,ph,0.8,26,C.gold)
    +txt(255,178,L("طاقة منظمة قابلة للشغل","ordered, work-capable energy"),16,C.red)
    +arrow(385,290,565,290,C.amber,6+6*p)
    +txt(475,265,L("لاعكوسية","irreversibility"),16,C.amber)
    +'<rect x="580" y="205" width="230" height="230" rx="18" fill="rgba(109,179,242,.20)" stroke="'+C.blue+'" stroke-width="4"/>'
    +particles(610,235,170,170,ph,0.3,26,"rgba(190,230,255,.92)")
    +txt(695,178,L("طاقة مبعثرة","dispersed energy"),16,C.blue)
    +txt(480,478,"Xdestroyed = T₀·Sgen",21,C.gold);
  }else if(kind==="humidity"){
   s+='<rect x="280" y="200" width="400" height="255" rx="20" fill="rgba(109,179,242,.13)" stroke="'+C.blue+'" stroke-width="4"/>'
    +particles(310,230,340,190,ph,0.25+0.7*p,34,"rgba(190,230,255,.95)");
   for(i=0;i<Math.round(3+9*p);i++){
    var dx=330+(i*67)%330,dy=250+(i*53)%160;
    s+='<path d="M'+dx+' '+dy+' q10 18 0 30 q-10 -12 0 -30" fill="'+C.blue+'" opacity=".85"/>';
   }
   s+=txt(480,492,L("هواء 25 °C يحمل بخارا أكثر كلما ارتفعت رطوبته النسبية","25 °C air carries more vapour as relative humidity rises"),16,C.blue)
    +thermometer(760,215,0.45)
    +txt(480,150,"w = φ · wsat",22,C.gold);
  }else if(kind==="combustion"){
   var flame=40+95*q;
   s+=arrow(140,265,360,300,C.blue,8)+txt(235,240,L("هواء","air"),18,C.blue)
    +arrow(140,395,360,350,C.amber,7)+txt(235,428,L("وقود","fuel"),18,C.amber)
    +'<rect x="370" y="250" width="150" height="150" rx="18" fill="rgba(255,110,40,.25)" stroke="'+C.red+'" stroke-width="4"/>'
    +'<path d="M445 '+(400-flame)+' Q'+(445+flame*0.55)+' 360 445 405 Q'+(445-flame*0.55)+' 360 445 '+(400-flame)+'" fill="'+C.red+'" opacity=".9"/>'
    +'<path d="M445 '+(400-flame*0.62)+' Q'+(445+flame*0.3)+' 375 445 402 Q'+(445-flame*0.3)+' 375 445 '+(400-flame*0.62)+'" fill="'+C.gold+'"/>'
    +arrow(530,325,800,325,C.mut,7)
    +particles(560,290,220,70,ph,0.4,18,"rgba(200,215,210,.8)")
    +txt(690,275,L("عادم: CO₂ + H₂O","exhaust: CO₂ + H₂O"),17,C.mut)
    +txt(480,160,"AFR = mair / mfuel ≈ 14.7",21,C.gold);
  }else{
   var cone=30+120*p;
   s+='<path d="M150 300 L810 300" stroke="'+C.metal+'" stroke-width="6"/>'
    +'<path d="M300 300 L'+(300+cone*2.6)+' '+(300-cone)+' M300 300 L'+(300+cone*2.6)+' '+(300+cone)+'" stroke="'+C.blue+'" stroke-width="4" fill="none" opacity=".8"/>'
    +'<path d="M250 268 L360 300 L250 332 L285 300 Z" fill="'+C.amber+'" stroke="'+C.gold+'" stroke-width="3"/>'
    +txt(300,240,L("جسم في تيار هواء","body in an air stream"),16,C.amber);
   for(i=0;i<6;i++){
    var ly=205+i*38;
    s+=arrow(430,ly,430+180+260*p,ly,C.acc,4);
   }
   s+=txt(700,492,L("مخروط ماخ يضيق كلما زادت السرعة","Mach cone narrows as speed rises"),16,C.blue)
    +txt(480,150,"Ma = V / c",23,C.gold);
  }
  return s;
 }
 if(kind==="entropy"){
  s+='<rect x="150" y="190" width="220" height="230" rx="18" fill="rgba(255,110,40,.34)" stroke="'+C.red+'" stroke-width="4"/>'
   +particles(180,220,160,170,ph,0.75,26,C.gold)
   +'<rect x="590" y="190" width="220" height="230" rx="18" fill="rgba(109,179,242,.20)" stroke="'+C.blue+'" stroke-width="4"/>'
   +particles(620,220,160,170,ph,0.28,26,"rgba(190,230,255,.92)")
   +arrow(385,270,575,270,C.red,7)+arrow(385,340,575,340,C.amber,5)
   +txt(260,160,L("ساخن: طاقة مركزة","hot: concentrated energy"),17,C.red)
   +txt(700,160,L("بارد: طاقة منتشرة","cold: dispersed energy"),17,C.blue)
   +txt(480,235,"Qrev",19,C.gold)+txt(480,455,"ΔS = Qrev / T",23,C.gold);
  return s;
 }
 if(kind==="carnot"||kind==="engine"){
  var spin2=ph*(2+6*q),j;
  s+='<rect x="130" y="180" width="210" height="92" rx="16" fill="rgba(255,110,40,.36)" stroke="'+C.red+'" stroke-width="4"/>'
   +txt(235,232,L("خزان ساخن Th","hot reservoir Th"),18,C.red)
   +'<rect x="130" y="390" width="210" height="92" rx="16" fill="rgba(109,179,242,.24)" stroke="'+C.blue+'" stroke-width="4"/>'
   +txt(235,442,L("خزان بارد Tc","cold reservoir Tc"),18,C.blue)
   +arrow(350,226,500,286,C.red,6)+txt(420,235,"Qin",17,C.red)
   +arrow(500,360,350,426,C.blue,6)+txt(420,425,"Qout",17,C.blue)
   +'<circle cx="610" cy="320" r="96" fill="rgba(47,212,167,.10)" stroke="'+C.acc+'" stroke-width="5"/>';
  for(j=0;j<6;j++){var ab=spin2+j*Math.PI/3;
   s+='<line x1="610" y1="320" x2="'+(610+82*Math.cos(ab))+'" y2="'+(320+82*Math.sin(ab))+'" stroke="'+C.acc+'" stroke-width="8" stroke-linecap="round"/>';}
  s+=arrow(720,320,835,320,C.gold,7)+txt(790,292,"Wout",19,C.gold)
   +txt(610,150,kind==="carnot"?"ηCarnot = 1 − Tc/Th":L("محرك حراري","heat engine"),21,C.gold);
  return s;
 }
 if(kind==="cycles"){
  var names=["Rankine","Otto","Diesel"],cols=[C.blue,C.amber,C.red];
  for(var ci=0;ci<3;ci++){
   var cx0=245+ci*235,cy0=320,rr=82-10*ci;
   s+='<circle cx="'+cx0+'" cy="'+cy0+'" r="'+rr+'" fill="rgba(232,163,61,.10)" stroke="'+cols[ci]+'" stroke-width="5"/>'
    +arrow(cx0-rr+18,cy0-rr-22,cx0+34,cy0-rr-22,C.red,4)
    +arrow(cx0+34,cy0+rr+24,cx0-rr+18,cy0+rr+24,C.blue,4)
    +txt(cx0,cy0+7,names[ci],19,cols[ci]);
   var ang=ph*1.4+ci*2.1;
   s+='<circle cx="'+(cx0+rr*Math.cos(ang))+'" cy="'+(cy0+rr*Math.sin(ang))+'" r="13" fill="'+C.acc+'" stroke="#fff" stroke-width="2"/>';
  }
  s+=txt(480,145,L("ثلاث دورات، سقف كارنو واحد","three cycles, one Carnot ceiling"),20,C.gold);
  return s;
 }
 if(kind==="pv"){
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
   +arrow(420,500,420,478,C.blue,5)
   +txt(420,235,L("مكثف","condenser"),15,C.amber)
   +txt(420,455,L("مبخر","evaporator"),15,C.blue)
   +txt(790,430,L("ضاغط","compressor"),15,C.acc)
   +'<path d="M540 215 H790 V272 M790 388 V455 H540 M300 455 H215 V215 H300" fill="none" stroke="'+C.mut+'" stroke-width="5" stroke-linejoin="round"/>'
   +'<path d="M215 320 l28 -18 v36 z M243 320 l-28 -18 v36 z" fill="'+C.amber+'"/>'
   +txt(190,300,L("صمام تمدد","expansion valve"),14,C.amber);
  if(kind==="heatpump")s+=txt(420,112,L("حرارة للبيت أكبر من الشغل","house heat exceeds work in"),17,C.gold);
  if(kind==="cop")s+=gauge(190,330,58,q,"COP");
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
    +txt(800,260,"ΔL",19,C.acc)
    +'<circle cx="815" cy="405" r="38" fill="rgba(13,32,36,.92)" stroke="'+C.acc+'" stroke-width="3"/>'
    +'<line x1="815" y1="405" x2="'+(815+28*Math.cos(-2.2+2.6*p))+'" y2="'+(405+28*Math.sin(-2.2+2.6*p))+'" stroke="'+C.amber+'" stroke-width="4"/>'
    +txt(480,180,L("قضيب يتمدد ومقياس إزاحة","expanding rod + displacement gauge"),18,C.gold);
  else s+=txt(480,180,L("لوحان وقضيب بينهما","two plates, rod between"),18,C.gold);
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
   +txt(400,150,"P = ρgh",22,C.gold)
   +txt(675,170,L("عمود سائل","liquid column"),16,C.blue)
   +'<line x1="745" y1="220" x2="745" y2="'+(220+170*p)+'" stroke="'+C.amber+'" stroke-width="4"/>'
   +txt(760,320,"h",19,C.amber)
   +txt(400,480,L("مانومتر","manometer"),16,C.mut);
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
 }else if(kind!=="gaslaw"){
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
 if(kind==="gaslaw"){
  s+='<rect x="322" y="154" width="316" height="30" rx="8" fill="'+C.metal+'"/>'
   +heatArrows(390,512,2+Math.round(3*p),ph)
   +txt(480,452,L("وعاء ثابت الحجم في حمّام مائي","fixed-volume vessel in a water bath"),17,C.blue);
 }
 if(kind==="tank"){
  s+='<path d="M330 180 h300 M330 470 h300" stroke="'+C.acc+'" stroke-width="3" stroke-dasharray="10 8"/>'
   +'<path d="M330 250 H238 M330 390 H238" stroke="'+C.mut+'" stroke-width="8"/>'
   +'<circle cx="218" cy="250" r="20" fill="none" stroke="'+C.amber+'" stroke-width="5"/><path d="M218 232 v36 M200 250 h36" stroke="'+C.amber+'" stroke-width="4"/>'
   +'<circle cx="218" cy="390" r="20" fill="none" stroke="'+C.amber+'" stroke-width="5"/><path d="M218 372 v36 M200 390 h36" stroke="'+C.amber+'" stroke-width="4"/>'
   +txt(480,452,L("حدود مغلقة: لا كتلة تعبر","closed boundary: no mass crosses"),17,C.acc);
 }
 if(kind==="density"){
  s+='<path d="M330 470 h300" stroke="'+C.metal+'" stroke-width="10"/>'
   +'<path d="M405 470 l75 -42 l75 42" fill="none" stroke="'+C.metal+'" stroke-width="7"/>'
   +txt(480,452,L("مخبار على ميزان","graduated vessel on a balance"),17,C.mut);
  for(i=0;i<6;i++)s+='<line x1="618" y1="'+(225+i*38)+'" x2="642" y2="'+(225+i*38)+'" stroke="'+C.ink+'" stroke-width="3"/>';
 }
 if(kind==="boyle"||kind==="isothermal"){
  s+='<path d="M300 470 v-300 h360 v300" fill="none" stroke="'+C.blue+'" stroke-width="5" opacity=".65"/>'
   +particles(315,205,330,245,ph,0.16,18,"rgba(109,179,242,.55)")
   +txt(480,452,L("حمام مائي ثابت الحرارة","constant-temperature bath"),17,C.blue);
 }
 if(kind==="adiabatic"){
  s+='<rect x="312" y="162" width="336" height="326" rx="24" fill="none" stroke="'+C.amber+'" stroke-width="12" stroke-dasharray="18 10" opacity=".8"/>'
   +txt(480,452,L("عزل حراري: Q = 0","insulation: Q = 0"),18,C.amber);
 }
 if(kind==="piston"){
  s+='<rect x="425" y="72" width="110" height="42" rx="8" fill="'+C.metal+'"/>'
   +txt(480,100,L("حمل ثابت","fixed load"),15,"#10282d");
 }
 if(kind==="enthalpy"){
  s+='<path d="M150 300 H330 M630 300 H815" stroke="'+C.amber+'" stroke-width="12"/>'
   +arrow(205,300,300,300,C.amber,6)+arrow(675,300,785,300,C.red,6)
   +txt(220,268,L("دخول","in"),16,C.amber)+txt(745,268,L("خروج","out"),16,C.red)
   +txt(480,452,L("تدفق مستقر عند ضغط ثابت","steady flow at constant pressure"),17,C.mut);
 }
 if(kind==="joule"){
  s+='<line x1="480" y1="120" x2="650" y2="120" stroke="'+C.metal+'" stroke-width="7"/>'
   +'<circle cx="650" cy="120" r="28" fill="none" stroke="'+C.metal+'" stroke-width="7"/>'
   +'<line x1="678" y1="120" x2="678" y2="'+(205+90*p)+'" stroke="'+C.metal+'" stroke-width="5"/>'
   +'<rect x="638" y="'+(205+90*p)+'" width="80" height="54" rx="8" fill="'+C.amber+'"/>'
   +txt(678,452,L("كتلة ساقطة تدير المجداف","falling mass drives paddle"),16,C.amber);
 }
 s+=thermometer(700,215,0.25+0.65*q)
  +txt(480,142,kind==="gaslaw"?"P = (nR/V)T":kind==="boyle"?"PV = const":kind==="density"?"m = ρV":kind==="tank"?"W = mg":
    kind==="isothermal"?"W = nRT ln(V₂/V₁)":kind==="adiabatic"?"PV^γ = const":"ΔU = mcΔT",21,C.gold);
 return s;
}
/* ===== Cengel apparatus art (Arena round, 2026-12-15) =====
   One thermal-plant visual language for all 33 benches: brushed
   steel, glass cutaways, copper pipework, brass valves, insulation
   jackets, frost, flame and steam. Colour is state: hot metal
   glows, cold surfaces frost, flow dashes move at the computed
   rate, and the set-up fault is visible on the apparatus itself
   until the student fixes it. The legacy thermo scene stays for
   the Serway benches that share it. */
function cgDefs(){
 return '<defs>'
  +'<linearGradient id="cgWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16333a"/><stop offset=".62" stop-color="#0d2229"/><stop offset="1" stop-color="#08161a"/></linearGradient>'
  +'<linearGradient id="cgSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5d7d88"/><stop offset=".22" stop-color="#c7dde2"/><stop offset=".48" stop-color="#7d99a3"/><stop offset=".76" stop-color="#d9ecec"/><stop offset="1" stop-color="#4d6a73"/></linearGradient>'
  +'<linearGradient id="cgSteelV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9ecec"/><stop offset=".35" stop-color="#7d99a3"/><stop offset=".72" stop-color="#425d66"/><stop offset="1" stop-color="#2b424a"/></linearGradient>'
  +'<linearGradient id="cgCopper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0"/><stop offset=".38" stop-color="#c97b3d"/><stop offset=".72" stop-color="#8a4b22"/><stop offset="1" stop-color="#e8a33d"/></linearGradient>'
  +'<linearGradient id="cgGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="rgba(190,230,255,.34)"/><stop offset=".28" stop-color="rgba(190,230,255,.08)"/><stop offset=".72" stop-color="rgba(109,179,242,.16)"/><stop offset="1" stop-color="rgba(190,230,255,.30)"/></linearGradient>'
  +'<linearGradient id="cgWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(140,210,255,.82)"/><stop offset="1" stop-color="rgba(28,105,170,.88)"/></linearGradient>'
  +'<linearGradient id="cgHot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a1f16"/><stop offset=".45" stop-color="#e85d2a"/><stop offset=".78" stop-color="#ffb347"/><stop offset="1" stop-color="#ffe9a8"/></linearGradient>'
  +'<linearGradient id="cgCold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#173f63"/><stop offset=".5" stop-color="#3f8fd2"/><stop offset="1" stop-color="#c9ecff"/></linearGradient>'
  +'<radialGradient id="cgGlowHot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="rgba(255,150,60,.55)"/><stop offset="1" stop-color="rgba(255,150,60,0)"/></radialGradient>'
  +'<radialGradient id="cgGlowCold" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="rgba(109,200,255,.42)"/><stop offset="1" stop-color="rgba(109,200,255,0)"/></radialGradient>'
  +'<pattern id="cgInsul" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="18" height="18" fill="#8a6a35"/><rect width="9" height="18" fill="#c9a45c"/></pattern>'
  +'<pattern id="cgGrid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="rgba(140,210,198,.07)" stroke-width="1"/></pattern>'
  +'</defs>';
}
function cgBack(hotX,coldX){
 var s=cgDefs()+'<rect x="0" y="0" width="960" height="600" fill="url(#cgWall)"/>'
  +'<rect x="0" y="0" width="960" height="600" fill="url(#cgGrid)"/>';
 if(hotX!=null)s+='<ellipse cx="'+hotX+'" cy="330" rx="300" ry="230" fill="url(#cgGlowHot)"/>';
 if(coldX!=null)s+='<ellipse cx="'+coldX+'" cy="330" rx="280" ry="220" fill="url(#cgGlowCold)"/>';
 s+='<path d="M0 505 L960 505 L960 600 L0 600 Z" fill="#0a1c21"/>'
  +'<path d="M70 505 H890" stroke="rgba(140,210,198,.35)" stroke-width="3"/>'
  +'<path d="M120 600 L330 505 M840 600 L630 505 M480 600 V505" stroke="rgba(140,210,198,.10)" stroke-width="2"/>'
  +'<rect x="58" y="492" width="844" height="22" rx="9" fill="url(#cgSteelV)" stroke="rgba(201,236,236,.35)"/>'
  +'<rect x="58" y="492" width="844" height="6" rx="3" fill="rgba(255,255,255,.28)"/>';
 return s;
}
function cgShadow(cx,cy,rx){
 return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="16" fill="rgba(0,0,0,.42)"/>';
}
function cgPlate(x,y,label,col){
 var w=Math.max(92,label.length*9+28);
 return '<g><rect x="'+(x-w/2)+'" y="'+(y-17)+'" width="'+w+'" height="34" rx="10" fill="rgba(8,22,26,.86)" stroke="'+(col||C.line)+'"/>'
  +txt(x,y+6,label,15,col||C.ink)+'</g>';
}
function cgPipe(pts,col,w,ph,speed){
 var d=pts.map(function(p,i){return (i?"L":"M")+p[0]+" "+p[1];}).join(" ");
 var s='<path d="'+d+'" fill="none" stroke="#20363d" stroke-width="'+((w||12)+7)+'" stroke-linejoin="round" stroke-linecap="round"/>'
  +'<path d="'+d+'" fill="none" stroke="'+(col||"url(#cgCopper)")+'" stroke-width="'+(w||12)+'" stroke-linejoin="round" stroke-linecap="round"/>'
  +'<path d="'+d+'" fill="none" stroke="rgba(255,255,255,.38)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" transform="translate(0 -3)"/>';
 if(speed)s+='<path d="'+d+'" fill="none" stroke="#fff3cf" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 26" stroke-dashoffset="'+(-(ph*70*speed)%28)+'" opacity=".9"/>';
 return s;
}
function cgValve(x,y,open,label){
 var s='<g><circle cx="'+x+'" cy="'+y+'" r="25" fill="url(#cgSteel)" stroke="#20363d" stroke-width="3"/>'
  +'<circle cx="'+x+'" cy="'+y+'" r="10" fill="#8a4b22" stroke="#ffd9a0" stroke-width="2"/>';
 for(var i=0;i<4;i++){var a=(open?0.5:0)+i*Math.PI/2;
  s+='<line x1="'+x+'" y1="'+y+'" x2="'+(x+21*Math.cos(a))+'" y2="'+(y+21*Math.sin(a))+'" stroke="'+(open?C.acc:C.amber)+'" stroke-width="6" stroke-linecap="round"/>';}
 if(label)s+=txt(x,y+48,label,14,open?C.acc:C.amber);
 return s+'</g>';
}
function cgGauge(cx,cy,r,frac,label){
 var s='<g><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="url(#cgSteel)" stroke="#20363d" stroke-width="4"/>'
  +'<circle cx="'+cx+'" cy="'+cy+'" r="'+(r-9)+'" fill="#eef7f2" stroke="#9db8b2" stroke-width="2"/>';
 for(var i=0;i<=10;i++){var a=Math.PI*(0.82+1.36*i/10),maj=i%5===0;
  s+='<line x1="'+(cx+(r-(maj?24:18))*Math.cos(a))+'" y1="'+(cy+(r-(maj?24:18))*Math.sin(a))+'" x2="'+(cx+(r-12)*Math.cos(a))+'" y2="'+(cy+(r-12)*Math.sin(a))+'" stroke="#33565e" stroke-width="'+(maj?3:2)+'"/>';}
 var na=Math.PI*(0.82+1.36*clamp(frac,0,1));
 s+='<path d="M'+cx+' '+cy+' L'+(cx+(r-24)*Math.cos(na))+' '+(cy+(r-24)*Math.sin(na))+'" stroke="#c0392b" stroke-width="5" stroke-linecap="round"/>'
  +'<circle cx="'+cx+'" cy="'+cy+'" r="8" fill="#20363d"/><circle cx="'+cx+'" cy="'+cy+'" r="3.5" fill="#ffd166"/>'
  +'<path d="M'+(cx-r+14)+' '+(cy-r+20)+' A'+(r-16)+' '+(r-16)+' 0 0 1 '+(cx+r-30)+' '+(cy-r+12)+'" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="6" stroke-linecap="round"/>'
  +txt(cx,cy+r+25,label,15,C.mut)+'</g>';
 return s;
}
function cgTherm(x,y,h,frac,label,col){
 var f=clamp(frac,0,1),top=y+h*(1-f);
 var s='<g><rect x="'+x+'" y="'+y+'" width="24" height="'+h+'" rx="12" fill="rgba(238,247,242,.92)" stroke="#9db8b2" stroke-width="2.5"/>';
 for(var i=0;i<=5;i++){var ty=y+h*i/5;
  s+='<line x1="'+(x+24)+'" y1="'+ty+'" x2="'+(x+(i%5===0?42:34))+'" y2="'+ty+'" stroke="'+C.mut+'" stroke-width="2.5"/>';}
 s+='<rect x="'+(x+7)+'" y="'+top+'" width="10" height="'+(y+h-top+14)+'" rx="5" fill="'+(col||C.red)+'"/>'
  +'<circle cx="'+(x+12)+'" cy="'+(y+h+22)+'" r="24" fill="'+(col||C.red)+'" stroke="rgba(255,255,255,.55)" stroke-width="3"/>'
  +'<circle cx="'+(x+4)+'" cy="'+(y+h+14)+'" r="7" fill="rgba(255,255,255,.55)"/>'
  +(label?txt(x+12,y-16,label,15,C.mut):"")+'</g>';
 return s;
}
function cgMolecules(x,y,w,h,ph,speed,n,col,r){
 var out="";
 for(var i=0;i<(n||22);i++){
  var seed=((i*137.508)%100)/100,seed2=((i*89.31)%100)/100;
  var px=x+(((seed+ph*0.035*(0.35+speed)*(i%2?1:-0.72))%1)+1)%1*w;
  var py=y+(((seed2+ph*0.027*(0.35+speed)*(i%3?1:-1))%1)+1)%1*h;
  out+='<circle cx="'+px+'" cy="'+py+'" r="'+((r||4)+(i%3))+'" fill="'+(col||"rgba(220,245,255,.92)")+'" opacity=".88"/>'
   +'<circle cx="'+(px-1.5)+'" cy="'+(py-1.5)+'" r="1.4" fill="rgba(255,255,255,.8)"/>';
 }
 return out;
}
function cgBubbles(x,y,w,h,ph,n,speed){
 var out="";
 for(var i=0;i<(n||16);i++){
  var bx=x+((i*67)%Math.max(1,w)),u=((ph*(0.12+0.2*speed)+i/(n||16))%1+1)%1;
  var by=y+h-u*h,br=3+(i%4)*1.6+u*3;
  out+='<circle cx="'+(bx+Math.sin(ph*2+i)*4)+'" cy="'+by+'" r="'+br+'" fill="rgba(220,245,255,.28)" stroke="rgba(255,255,255,.75)" stroke-width="1.6"/>';
 }
 return out;
}
function cgSteam(x,y,ph,n,scale,col){
 var out="";
 for(var i=0;i<(n||4);i++){
  var u=((ph*0.22+i/(n||4))%1+1)%1,yy=y-u*105*(scale||1),xx=x+(i-(n-1)/2)*34+Math.sin(ph*1.7+i*2)*10;
  out+='<path d="M'+xx+' '+yy+' q'+(18*(scale||1))+' '+(-24*(scale||1))+' 0 '+(-48*(scale||1))+'" fill="none" stroke="'+(col||"rgba(220,245,255,.72)")+'" stroke-width="'+(7+9*u)+'" stroke-linecap="round" opacity="'+(0.65*(1-u))+'"/>';
 }
 return out;
}
function cgHeat(x,y,ph,n,col,scale){
 var out="";
 for(var i=0;i<(n||4);i++){
  var u=((ph*0.34+i/(n||4))%1+1)%1,yy=y-u*92*(scale||1),xx=x+i*48;
  out+='<path d="M'+xx+' '+yy+' q14 '+(-20*(scale||1))+' 0 '+(-42*(scale||1))+'" fill="none" stroke="'+(col||C.amber)+'" stroke-width="6" stroke-linecap="round" opacity="'+(0.25+0.7*(1-u))+'"/>';
 }
 return out;
}
function cgFlame(cx,baseY,size,ph){
 var flick=1+0.08*Math.sin(ph*11)+0.05*Math.sin(ph*17+1);
 var h=size*flick,w=size*0.62;
 return '<g><ellipse cx="'+cx+'" cy="'+baseY+'" rx="'+(w*1.25)+'" ry="18" fill="url(#cgGlowHot)"/>'
  +'<path d="M'+cx+' '+(baseY-h)+' Q'+(cx+w)+' '+(baseY-h*0.38)+' '+(cx+w*0.55)+' '+baseY+' Q'+cx+' '+(baseY+12)+' '+(cx-w*0.55)+' '+baseY+' Q'+(cx-w)+' '+(baseY-h*0.38)+' '+cx+' '+(baseY-h)+'Z" fill="#e85d2a" opacity=".94"/>'
  +'<path d="M'+cx+' '+(baseY-h*0.72)+' Q'+(cx+w*0.62)+' '+(baseY-h*0.3)+' '+(cx+w*0.34)+' '+baseY+' Q'+cx+' '+(baseY+8)+' '+(cx-w*0.34)+' '+baseY+' Q'+(cx-w*0.62)+' '+(baseY-h*0.3)+' '+cx+' '+(baseY-h*0.72)+'Z" fill="#ffb347"/>'
  +'<path d="M'+cx+' '+(baseY-h*0.42)+' Q'+(cx+w*0.3)+' '+(baseY-h*0.16)+' '+(cx+w*0.16)+' '+baseY+' Q'+cx+' '+(baseY+5)+' '+(cx-w*0.16)+' '+baseY+' Q'+(cx-w*0.3)+' '+(baseY-h*0.16)+' '+cx+' '+(baseY-h*0.42)+'Z" fill="#fff0b3"/></g>';
}
function cgFan(cx,cy,r,ph,speed,col,label){
 var s='<g><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="rgba(8,22,26,.72)" stroke="url(#cgSteel)" stroke-width="8"/>';
 for(var i=0;i<5;i++){var a=ph*(1.5+7*speed)+i*Math.PI*2/5;
  s+='<path d="M'+cx+' '+cy+' Q'+(cx+r*0.62*Math.cos(a+0.75))+' '+(cy+r*0.62*Math.sin(a+0.75))+' '+(cx+r*0.82*Math.cos(a))+' '+(cy+r*0.82*Math.sin(a))+' Q'+(cx+r*0.42*Math.cos(a-0.35))+' '+(cy+r*0.42*Math.sin(a-0.35))+' '+cx+' '+cy+'Z" fill="'+(col||C.blue)+'" opacity=".88"/>';}
 s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(r*0.2)+'" fill="url(#cgSteel)" stroke="#20363d" stroke-width="3"/>'
  +(label?txt(cx,cy+r+28,label,15,C.mut):"")+'</g>';
 return s;
}
function cgTurbine(cx,cy,r,ph,speed,label){
 var s='<g><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="rgba(8,22,26,.78)" stroke="url(#cgSteel)" stroke-width="10"/>'
  +'<circle cx="'+cx+'" cy="'+cy+'" r="'+(r-18)+'" fill="none" stroke="rgba(140,210,198,.28)" stroke-width="3"/>';
 for(var i=0;i<9;i++){var a=ph*(2+8*speed)+i*Math.PI*2/9;
  s+='<path d="M'+cx+' '+cy+' L'+(cx+(r-24)*Math.cos(a))+' '+(cy+(r-24)*Math.sin(a))+' Q'+(cx+(r-48)*Math.cos(a+0.5))+' '+(cy+(r-48)*Math.sin(a+0.5))+' '+cx+' '+cy+'Z" fill="'+C.acc+'" opacity=".9"/>';}
 s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(r*0.24)+'" fill="url(#cgSteel)" stroke="#20363d" stroke-width="4"/>'
  +txt(cx,cy+7,"G",22,"#10282d")
  +(label?txt(cx,cy+r+30,label,15,C.acc):"")+'</g>';
 return s;
}
function cgCoil(x,y,w,h,turns,col,glow){
 var pts=[],n=turns||6;
 for(var i=0;i<=n*2;i++)pts.push((x+w*i/(n*2))+","+(y+(i%2?h:0)));
 return '<polyline points="'+pts.join(" ")+'" fill="none" stroke="'+(col||C.red)+'" stroke-width="'+(glow?10:7)+'" stroke-linejoin="round" stroke-linecap="round" opacity="'+(glow?0.95:0.8)+'"/>'
  +(glow?'<polyline points="'+pts.join(" ")+'" fill="none" stroke="#ffd166" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>':"");
}
function cgBoundary(x,y,w,h,label,ready,ph){
 return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="24" fill="none" stroke="'+(ready?C.acc:C.amber)+'" stroke-width="3.5" stroke-dasharray="14 10" stroke-dashoffset="'+(-(ph*18)%24)+'"/>'
  +cgPlate(x+w/2,y-4,label,ready?C.acc:C.amber);
}
function cgVessel(x,y,w,h,level,liqCol,label,ph,speed){
 var ly=y+h*(1-clamp(level,0,1));
 var s=cgShadow(x+w/2,y+h+22,w*0.58)
  +'<path d="M'+x+' '+(y+28)+' Q'+x+' '+y+' '+(x+34)+' '+y+' H'+(x+w-34)+' Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+28)+' V'+(y+h-24)+' Q'+(x+w)+' '+(y+h)+' '+(x+w-34)+' '+(y+h)+' H'+(x+34)+' Q'+x+' '+(y+h)+' '+x+' '+(y+h-24)+'Z" fill="url(#cgGlass)" stroke="url(#cgSteel)" stroke-width="7"/>'
  +'<path d="M'+(x+10)+' '+ly+' Q'+(x+w*0.28)+' '+(ly-9)+' '+(x+w*0.5)+' '+ly+' T'+(x+w-10)+' '+ly+' V'+(y+h-12)+' H'+(x+10)+'Z" fill="'+(liqCol||"url(#cgWater)")+'"/>'
  +cgBubbles(x+28,ly+8,w-56,Math.max(24,y+h-ly-24),ph,12,speed||0.4)
  +'<path d="M'+(x+24)+' '+(y+34)+' V'+(y+h-42)+'" stroke="rgba(255,255,255,.55)" stroke-width="9" stroke-linecap="round"/>'
  +'<rect x="'+(x+18)+'" y="'+(y-18)+'" width="'+(w-36)+'" height="24" rx="10" fill="url(#cgSteel)" stroke="#20363d" stroke-width="3"/>';
 for(var i=0;i<5;i++){var by=y+42+i*(h-84)/4;
  s+='<circle cx="'+(x+18)+'" cy="'+by+'" r="5" fill="#20363d"/><circle cx="'+(x+w-18)+'" cy="'+by+'" r="5" fill="#20363d"/>';}
 if(label)s+=cgPlate(x+w/2,y+h+38,label,C.ink);
 return s;
}
function cgPistonV(x,y,w,h,pos,gasCol,label,ph,speed){
 var py=y+34+(h-92)*clamp(pos,0,1);
 var s=cgShadow(x+w/2,y+h+20,w*0.62)
  +'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="18" fill="url(#cgGlass)" stroke="url(#cgSteel)" stroke-width="8"/>'
  +'<rect x="'+(x+10)+'" y="'+(py+28)+'" width="'+(w-20)+'" height="'+(y+h-py-38)+'" fill="'+(gasCol||"rgba(109,179,242,.24)")+'"/>'
  +cgMolecules(x+26,py+42,w-52,Math.max(28,y+h-py-66),ph,speed||0.5,24,"rgba(220,245,255,.92)",4)
  +'<rect x="'+(x-8)+'" y="'+py+'" width="'+(w+16)+'" height="34" rx="9" fill="url(#cgSteel)" stroke="#20363d" stroke-width="3"/>'
  +'<rect x="'+(x+w/2-11)+'" y="'+(y-58)+'" width="22" height="'+(py-y+62)+'" fill="url(#cgSteel)" stroke="#20363d" stroke-width="2.5"/>'
  +'<path d="M'+(x+24)+' '+(y+28)+' V'+(y+h-34)+'" stroke="rgba(255,255,255,.5)" stroke-width="8" stroke-linecap="round"/>'
  +'<rect x="'+(x-14)+'" y="'+(y+h-8)+'" width="'+(w+28)+'" height="22" rx="8" fill="url(#cgSteelV)" stroke="#20363d" stroke-width="3"/>';
 if(label)s+=cgPlate(x+w/2,y+h+42,label,C.ink);
 return s;
}
function cgReservoir(x,y,w,h,hot,label,frac,ph){
 var col=hot?"url(#cgHot)":"url(#cgCold)",glow=hot?"url(#cgGlowHot)":"url(#cgGlowCold)";
 var s='<ellipse cx="'+(x+w/2)+'" cy="'+(y+h/2)+'" rx="'+(w*0.78)+'" ry="'+(h*0.78)+'" fill="'+glow+'"/>'
  +cgShadow(x+w/2,y+h+18,w*0.58)
  +'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="22" fill="'+col+'" stroke="'+(hot?C.red:C.blue)+'" stroke-width="5"/>'
  +'<rect x="'+(x+14)+'" y="'+(y+14)+'" width="'+(w-28)+'" height="'+(h-28)+'" rx="16" fill="rgba(8,22,26,.28)" stroke="rgba(255,255,255,.35)" stroke-width="2"/>'
  +cgMolecules(x+24,y+28,w-48,h-56,ph,hot?0.9:0.25,20,hot?"#fff0b3":"rgba(220,245,255,.92)",4)
  +'<path d="M'+(x+24)+' '+(y+30)+' V'+(y+h-36)+'" stroke="rgba(255,255,255,.5)" stroke-width="8" stroke-linecap="round"/>'
  +cgPlate(x+w/2,y+h+34,label,hot?C.red:C.blue);
 return s;
}
function cgFrost(x,y,w,h,n){
 var out="";
 for(var i=0;i<(n||14);i++){
  var fx=x+((i*73)%Math.max(1,w)),fy=y+((i*47)%Math.max(1,h)),r=7+(i%3)*4;
  out+='<path d="M'+(fx-r)+' '+fy+' H'+(fx+r)+' M'+fx+' '+(fy-r)+' V'+(fy+r)+' M'+(fx-r*0.7)+' '+(fy-r*0.7)+' L'+(fx+r*0.7)+' '+(fy+r*0.7)+' M'+(fx+r*0.7)+' '+(fy-r*0.7)+' L'+(fx-r*0.7)+' '+(fy+r*0.7)+'" stroke="rgba(220,245,255,.82)" stroke-width="2.4" stroke-linecap="round"/>';
 }
 return out;
}
function cgHandle(x,y,label){
 return '<g><circle cx="'+x+'" cy="'+y+'" r="27" fill="url(#cgCopper)" stroke="#fff2df" stroke-width="4"/>'
  +'<path d="M'+(x-15)+' '+(y-8)+' H'+(x+15)+' M'+(x-17)+' '+y+' H'+(x+17)+' M'+(x-15)+' '+(y+8)+' H'+(x+15)+'" stroke="#5b3218" stroke-width="4" stroke-linecap="round"/>'
  +(label?txt(x,y+52,label,14,C.amber):"")+'</g>';
}
function sceneThermoCengel(kind,d,p,q,ph,ready){
 var x=d._x,y=d._y,fault=!ready,s="",i;
 if(kind==="tank"){
  s=cgBack(null,null)+cgBoundary(292,166,376,330,L("حدود النظام","system boundary"),ready,ph)
   +cgPipe([[292,252],[218,252]],"url(#cgCopper)",13,ph,fault?0.8:0)
   +cgPipe([[292,404],[218,404]],"url(#cgCopper)",13,ph,0)
   +cgValve(202,252,fault,L(fault?"صمام مفتوح":"مقفول",fault?"open":"closed"))
   +cgValve(202,404,false,L("مقفول","closed"))
   +cgVessel(356,196,248,252,0.28+0.5*p,"rgba(47,212,167,.42)",L("خزان مغلق على خلية حمل","sealed tank on load cell"),ph,0.35);
  for(i=0;i<Math.round(1+6*p);i++){
   var mx=398+(i%3)*58,my=392-Math.floor(i/3)*48;
   s+='<path d="M'+mx+' '+my+' h48 l-7 -34 h-34Z" fill="url(#cgSteel)" stroke="#20363d" stroke-width="3"/>'+txt(mx+24,my-8,"m",16,"#10282d");
  }
  s+='<rect x="330" y="452" width="300" height="30" rx="10" fill="url(#cgSteelV)" stroke="#20363d" stroke-width="3"/>'
   +arrow(480,486,480,540,C.amber,7)+cgPlate(480,552,"W = mg",C.gold)
   +(fault?cgSteam(150,252,ph,4,0.75,"rgba(167,194,187,.75)"):txt(724,252,L("لا كتلة تعبر","no mass crosses"),17,C.acc))
   +txt(724,404,L("طاقة قد تعبر","energy may cross"),17,C.amber);
  return s;
 }
 if(kind==="manometer"){
  var dh=36+150*p,leftY=330+dh/2,rightY=330-dh/2;
  s=cgBack(null,300)
   +'<path d="M150 178 H430 V470 H150Z" fill="url(#cgGlass)" stroke="url(#cgSteel)" stroke-width="7"/>'
   +'<path d="M162 226 Q230 214 290 226 T418 226 V458 H162Z" fill="url(#cgWater)"/>'
   +cgBubbles(190,250,200,180,ph,14,0.3)
   +'<line x1="290" y1="178" x2="290" y2="'+(226+190*p)+'" stroke="url(#cgCopper)" stroke-width="9"/>'
   +'<circle cx="290" cy="'+(226+190*p)+'" r="17" fill="url(#cgCopper)" stroke="#fff2df" stroke-width="3"/>'
   +arrow(205,250,205,226+190*p,C.gold,5)+txt(205,205,"h",20,C.gold)
   +cgPlate(290,500,L("عمق القياس","measurement depth"),C.blue)
   +cgPipe([[430,300],[548,300],[548,420]],"url(#cgCopper)",12,ph,fault?0.25:0.55);
  if(fault)s+='<circle cx="492" cy="300" r="17" fill="rgba(255,255,255,.82)" stroke="#fff" stroke-width="3"/>'+txt(492,272,L("فقاعة هوا","air bubble"),15,C.amber);
  s+='<path d="M548 238 V420 A72 72 0 0 0 692 420 V238" fill="none" stroke="url(#cgGlass)" stroke-width="30"/>'
   +'<path d="M548 '+leftY+' V420 A72 72 0 0 0 692 420 V'+rightY+'" fill="none" stroke="#e85d2a" stroke-width="19" stroke-linecap="round"/>'
   +'<path d="M548 238 V420 A72 72 0 0 0 692 420 V238" fill="none" stroke="url(#cgSteel)" stroke-width="4"/>';
  for(i=0;i<7;i++){var ty=250+i*34;
   s+='<line x1="512" y1="'+ty+'" x2="540" y2="'+ty+'" stroke="'+C.mut+'" stroke-width="3"/><line x1="700" y1="'+ty+'" x2="728" y2="'+ty+'" stroke="'+C.mut+'" stroke-width="3"/>';}
  s+=arrow(742,rightY,742,leftY,C.amber,5)+txt(766,(leftY+rightY)/2+6,"Δh",18,C.amber)
   +cgPlate(620,500,L("مانومتر","manometer"),C.amber)
   +txt(620,190,"P = ρgh",23,C.gold);
  return s;
 }
 if(kind==="density"){
  var level=0.18+0.68*p;
  s=cgBack(null,470)+cgShadow(480,492,250)
   +'<path d="M386 190 H574 L548 452 H412Z" fill="url(#cgGlass)" stroke="url(#cgSteel)" stroke-width="7"/>'
   +'<path d="M404 '+(452-238*level)+' Q480 '+(438-238*level)+' 556 '+(452-238*level)+' L548 440 H412Z" fill="rgba(232,163,61,.72)"/>'
   +cgBubbles(430,452-220*level,100,190*level,ph,10,0.25);
  for(i=0;i<8;i++){var gy=224+i*30,gx=548-i*2.2;
   s+='<line x1="'+(gx-34)+'" y1="'+gy+'" x2="'+gx+'" y2="'+gy+'" stroke="'+C.ink+'" stroke-width="3"/>'+txt(gx+28,gy+5,String(i+1),14,C.mut);}
  s+='<path d="M330 452 H630 L660 492 H300Z" fill="url(#cgSteelV)" stroke="#20363d" stroke-width="4"/>'
   +'<rect x="402" y="500" width="156" height="42" rx="12" fill="#08161a" stroke="'+C.line+'"/>'
   +txt(480,528,L("ميزان مصفّر","tared balance"),16,fault?C.amber:C.acc)
   +cgPlate(480,164,"m = ρV · v = 1/ρ",C.gold)
   +(fault?'<circle cx="366" cy="330" r="9" fill="#e8a33d"/><circle cx="596" cy="386" r="8" fill="#e8a33d"/>'+txt(480,574,L("قطرات خارجية وكتلة مخبار غير مصفرة","outside droplets, vessel not tared"),16,C.amber)
          :txt(480,574,L("المينيسكس عند العلامة","meniscus on the mark"),16,C.acc));
  return s;
 }
 if(kind==="boyle"||kind==="isothermal"||kind==="adiabatic"){
  var bath=kind!=="adiabatic",pos=kind==="boyle"?1-p:p;
  s=cgBack(kind==="adiabatic"?null:480,kind==="adiabatic"?480:300);
  if(bath){
   s+='<path d="M292 226 H668 V478 H292Z" fill="rgba(109,179,242,.20)" stroke="'+C.blue+'" stroke-width="6"/>'
    +'<path d="M304 286 Q390 272 480 286 T656 286 V466 H304Z" fill="rgba(63,143,210,.42)"/>'
    +cgBubbles(330,320,300,120,ph,18,0.35)
    +cgPlate(480,506,L("حمام مائي ثابت الحرارة","constant-temperature bath"),C.blue);
   if(fault&&kind==="boyle")s+=cgSteam(650,300,ph,3,0.7,"rgba(167,194,187,.7)")+txt(650,238,L("تسريب","leak"),16,C.amber);
   if(fault&&kind==="isothermal")s+='<path d="M292 226 L668 478 M668 226 L292 478" stroke="'+C.amber+'" stroke-width="5" stroke-dasharray="12 10" opacity=".65"/>';
  }else{
   s+='<rect x="318" y="178" width="324" height="318" rx="30" fill="url(#cgInsul)" stroke="#c9a45c" stroke-width="6" opacity="'+(fault?0.38:0.92)+'"/>'
    +'<rect x="348" y="208" width="264" height="258" rx="24" fill="#0d2229"/>'
    +cgPlate(480,526,fault?L("جاكيت مفتوح: حرارة داخلة","jacket open: heat leaks in"):L("عزل كامل: Q = 0","full insulation: Q = 0"),fault?C.amber:C.amber);
   if(fault)s+=cgHeat(650,430,ph,3,C.red,0.8);
  }
  s+=cgPistonV(398,218,164,248,pos,kind==="adiabatic"?"rgba(109,200,255,"+(0.16+0.3*p)+")":"rgba(47,212,167,.24)",null,ph,0.35+0.8*q)
   +cgGauge(742,300,62,q,"P")
   +cgTherm(190,238,190,kind==="adiabatic"?0.78-0.42*p:0.58,"T",kind==="adiabatic"?C.blue:C.red)
   +cgPlate(480,164,kind==="boyle"?"PV = const":kind==="isothermal"?"W = nRT ln(V₂/V₁)":"PV^γ = const",C.gold)
   +(kind==="isothermal"?arrow(330,390,398,390,C.red,6)+txt(330,366,"Qin",17,C.red)+arrow(562,330,650,330,C.acc,6)+txt(650,306,"Wout",17,C.acc):"")
   +(kind==="adiabatic"?txt(742,430,L("الغاز يبرد","gas cools"),17,C.blue):"");
  return s;
 }
 if(kind==="heater"||kind==="phase"){
  var melt=kind==="phase"?p:0;
  s=cgBack(480,null)+cgShadow(480,492,270)
   +'<path d="M300 252 H660 L630 468 H330Z" fill="url(#cgInsul)" stroke="#c9a45c" stroke-width="6"/>'
   +'<path d="M326 278 H634 L612 444 H348Z" fill="url(#cgGlass)" stroke="url(#cgSteel)" stroke-width="6"/>'
   +'<path d="M340 342 Q480 326 620 342 L612 444 H348Z" fill="'+(kind==="phase"?"url(#cgWater)":"rgba(255,140,60,"+(0.3+0.45*p)+")")+'"/>'
   +cgBubbles(380,360,200,64,ph,16,0.3+0.7*q);
  if(kind==="phase"){
   for(i=0;i<7;i++){
    var ix=382+(i%4)*58,iy=330+Math.floor(i/4)*48,sz=38*(1-melt*0.72)-(i%3)*3;
    if(sz>8)s+='<rect x="'+ix+'" y="'+iy+'" width="'+sz+'" height="'+sz+'" rx="8" fill="rgba(220,245,255,.82)" stroke="#fff" stroke-width="2.5" transform="rotate('+(i*13-20)+' '+(ix+sz/2)+' '+(iy+sz/2)+')"/>';
   }
   s+=cgPlate(480,196,"Q = mL · T = const",C.gold);
  }else{
   s+=cgCoil(382,392,196,34,6,C.red,true)+cgHeat(404,360,ph,4,C.red,0.75)
    +cgPlate(480,196,"ΔU = mcΔT",C.gold);
  }
  s+='<rect x="292" y="226" width="376" height="34" rx="14" fill="url(#cgSteel)" stroke="#20363d" stroke-width="4" transform="rotate('+(fault?-7:0)+' 292 243)"/>'
   +'<line x1="480" y1="226" x2="480" y2="398" stroke="url(#cgSteel)" stroke-width="10"/>'
   +'<path d="M480 398 L410 428 M480 398 L550 428" stroke="url(#cgSteel)" stroke-width="12" stroke-linecap="round"/>'
   +cgTherm(712,248,180,kind==="phase"?0.5:0.25+0.65*p,"T")
   +cgPlate(480,512,kind==="phase"?L("مسعر انصهار معزول","insulated melting calorimeter"):L("مسعر بسخان ومقلّب","calorimeter, heater and stirrer"),C.amber)
   +(fault?cgHeat(620,250,ph,3,C.red,0.85)+txt(650,196,L("حرارة هاربة","heat escaping"),16,C.amber):"");
  return s;
 }
 if(kind==="conduction"||kind==="expansion"){
  s=cgBack(250,760);
  if(kind==="conduction"){
   s+='<rect x="150" y="238" width="92" height="220" rx="16" fill="url(#cgHot)" stroke="'+C.red+'" stroke-width="5"/>'
    +cgCoil(168,292,56,112,5,"#fff0b3",true)
    +'<rect x="242" y="286" width="476" height="112" rx="16" fill="url(#cgHot)" stroke="url(#cgSteel)" stroke-width="6"/>';
   for(i=0;i<8;i++){
    var bx=242+i*59.5;
    s+='<rect x="'+bx+'" y="286" width="59.5" height="112" fill="rgba('+(230-i*22)+','+(90+i*12)+','+(40+i*24)+','+(0.18+0.5*p)+')"/>';
   }
   s+='<rect x="718" y="238" width="92" height="220" rx="16" fill="url(#cgCold)" stroke="'+C.blue+'" stroke-width="5"/>'
    +cgFrost(730,258,68,170,10)
    +'<rect x="242" y="252" width="476" height="28" fill="url(#cgInsul)" opacity="'+(fault?0.25:0.9)+'"/>'
    +'<rect x="242" y="404" width="476" height="28" fill="url(#cgInsul)" opacity="'+(fault?0.25:0.9)+'"/>'
    +arrow(300,342,660,342,C.gold,7)+txt(480,322,"Q̇",24,C.gold)
    +cgTherm(190,150,86,0.35+0.6*p,"Th")
    +cgTherm(742,150,86,0.2+0.3*p,"Tc",C.blue)
    +cgPlate(480,512,"Q̇ = kAΔT/L",C.gold)
    +(fault?cgHeat(430,250,ph,4,C.red,0.8)+txt(480,190,L("فقد جانبي وفجوة تلامس","side loss and contact gap"),16,C.amber):"");
  }else{
   var grow=18+92*p;
   s+='<rect x="150" y="282" width="70" height="150" rx="14" fill="url(#cgSteelV)" stroke="#20363d" stroke-width="4"/>'
    +txt(185,468,L("طرف ثابت","fixed end"),15,fault?C.amber:C.mut)
    +'<rect x="220" y="322" width="'+(430+grow)+'" height="58" rx="18" fill="url(#cgHot)" stroke="url(#cgSteel)" stroke-width="5"/>'
    +cgCoil(250,292,360,28,9,C.red,true)
    +'<rect x="'+(650+grow)+'" y="300" width="34" height="104" rx="10" fill="url(#cgSteel)" stroke="#20363d" stroke-width="3"/>'
    +cgGauge(812,352,58,p,"ΔL")
    +arrow(650,438,650+grow,438,C.acc,6)+txt(650+grow/2,470,"ΔL",18,C.acc)
    +cgPlate(480,196,"ΔL = αLΔT",C.gold)
    +cgTherm(480,222,72,0.25+0.68*p,"ΔT");
   for(i=0;i<9;i++){
    var lx=292+i*(38+7*p);
    s+='<circle cx="'+lx+'" cy="410" r="7" fill="'+C.gold+'"/><line x1="'+lx+'" y1="410" x2="'+(lx+38+7*p)+'" y2="410" stroke="rgba(255,209,102,.55)" stroke-width="3"/>';
   }
   if(fault)s+='<path d="M150 282 L220 432 M220 282 L150 432" stroke="'+C.amber+'" stroke-width="5" stroke-dasharray="10 8"/>';
  }
  return s;
 }
 if(kind==="convection"){
  s=cgBack(610,220)+cgFan(190,342,82,ph,fault?1:0.45,C.blue,L("هوا بسرعة ثابتة","fixed air speed"));
  for(i=0;i<5;i++){
   var yy=262+i*42;
   s+='<path d="M282 '+yy+' C390 '+(yy-24)+' 470 '+(yy+18)+' 560 '+(yy-8)+'" fill="none" stroke="'+C.blue+'" stroke-width="5" stroke-linecap="round" stroke-dasharray="3 24" stroke-dashoffset="'+(-(ph*90)%27)+'"/>';
  }
  s+='<rect x="574" y="218" width="190" height="258" rx="20" fill="url(#cgHot)" stroke="'+C.red+'" stroke-width="5"/>';
  for(i=0;i<7;i++)s+='<rect x="'+(592+i*24)+'" y="238" width="13" height="218" rx="6" fill="rgba(255,240,179,.72)"/>';
  s+=cgHeat(610,226,ph,4,C.red,0.9)
   +cgTherm(812,252,170,0.3+0.62*p,"Ts")
   +cgPlate(480,164,"Q̇ = hA(Ts − T∞)",C.gold)
   +cgPlate(669,512,L("سطح مزعنف ساخن","hot finned surface"),C.red)
   +(fault?arrow(420,180,620,250,C.amber,7)+txt(470,176,L("تيار جانبي","cross draught"),16,C.amber):"");
  return s;
 }
 if(kind==="radiation"){
  var temp=x,glow=0.25+0.75*p;
  s=cgBack(330,null)
   +'<path d="M150 222 H500 L470 478 H180Z" fill="url(#cgInsul)" stroke="#c9a45c" stroke-width="6"/>'
   +'<path d="M196 268 H454 L438 432 H212Z" fill="#2b120c" stroke="url(#cgSteel)" stroke-width="6"/>'
   +'<circle cx="325" cy="350" r="'+(62+34*p)+'" fill="url(#cgHot)" opacity="'+glow+'"/>'
   +'<circle cx="325" cy="350" r="'+(34+20*p)+'" fill="#fff0b3" opacity="'+(0.35+0.65*p)+'"/>'
   +cgMolecules(252,282,146,136,ph,0.4+1.1*p,24,"#ffd166",4)
   +txt(325,512,L("فرن جسم أسود","blackbody furnace"),16,C.amber);
  for(i=0;i<6;i++){
   var ry=272+i*32,wave="M500 "+ry+" ";
   for(var j=0;j<8;j++)wave+="q18 "+(j%2?18:-18)+" 36 0 ";
   s+='<path d="'+wave+'" fill="none" stroke="'+(i%2?C.amber:C.red)+'" stroke-width="'+(3+4*q)+'" stroke-linecap="round" opacity="'+(0.35+0.6*q)+'" stroke-dasharray="10 8" stroke-dashoffset="'+(-(ph*80)%18)+'"/>';
  }
  s+='<rect x="790" y="252" width="92" height="196" rx="18" fill="url(#cgSteelV)" stroke="#20363d" stroke-width="4"/>'
   +'<circle cx="836" cy="350" r="42" fill="#08161a" stroke="'+C.acc+'" stroke-width="5"/>'
   +'<circle cx="836" cy="350" r="'+(12+18*q)+'" fill="'+C.gold+'" opacity=".9"/>'
   +cgPlate(836,512,L("راديومتر","radiometer"),C.acc)
   +cgPlate(480,164,"P = εσAT⁴ · T = "+temp+" K",C.gold)
   +'<rect x="548" y="214" width="18" height="272" rx="8" fill="url(#cgSteel)" opacity="'+(fault?0.25:0.9)+'"/>'
   +txt(557,196,L("درع","shield"),14,fault?C.amber:C.mut);
  return s;
 }
 if(kind==="piston"){
  var px=330+300*p;
  s=cgBack(null,480)+cgShadow(480,492,330)
   +'<rect x="210" y="262" width="540" height="190" rx="24" fill="url(#cgGlass)" stroke="url(#cgSteel)" stroke-width="8"/>'
   +'<rect x="222" y="274" width="'+(px-222)+'" height="166" fill="rgba(47,212,167,.24)"/>'
   +cgMolecules(246,296,Math.max(40,px-270),118,ph,0.45,26,"rgba(220,245,255,.92)",4)
   +'<rect x="'+px+'" y="248" width="42" height="218" rx="12" fill="url(#cgSteel)" stroke="#20363d" stroke-width="4"/>'
   +'<rect x="'+(px+42)+'" y="340" width="'+(750-px)+'" height="26" fill="url(#cgSteel)" stroke="#20363d" stroke-width="3"/>'
   +'<rect x="690" y="238" width="130" height="72" rx="14" fill="url(#cgSteelV)" stroke="#20363d" stroke-width="4"/>'
   +txt(755,282,L("حمل ثابت","fixed load"),17,"#e9f3f0")
   +arrow(300,486,px,486,C.acc,6)+txt((300+px)/2,520,"ΔV",19,C.acc)
   +cgPlate(480,196,"W = PΔV",C.gold)
   +cgGauge(170,352,54,q,"P")
   +(fault?cgSteam(px+20,262,ph,3,0.65,"rgba(167,194,187,.72)")+txt(px+20,224,L("تسريب ختم","seal leak"),15,C.amber):"");
  return s;
 }
 if(kind==="enthalpy"){
  s=cgBack(480,null)
   +cgPipe([[130,356],[830,356]],"url(#cgCopper)",34,ph,0.7)
   +'<rect x="330" y="252" width="300" height="208" rx="26" fill="url(#cgInsul)" stroke="#c9a45c" stroke-width="6"/>'
   +'<rect x="356" y="278" width="248" height="156" rx="20" fill="rgba(8,22,26,.72)" stroke="url(#cgSteel)" stroke-width="5"/>'
   +cgCoil(382,318,196,74,7,C.red,true)
   +cgHeat(420,292,ph,3,C.red,0.65)
   +cgTherm(196,238,150,0.3,"T1",C.blue)
   +cgTherm(742,238,150,0.3+0.62*p,"T2",C.red)
   +arrow(150,292,290,292,C.blue,6)+txt(220,268,L("دخول","inlet"),16,C.blue)
   +arrow(670,292,810,292,C.red,6)+txt(740,268,L("خروج","outlet"),16,C.red)
   +cgPlate(480,196,"ΔH = mcpΔT",C.gold)
   +cgPlate(480,512,L("سخان تدفق مستقر","steady-flow heater"),C.amber)
   +(fault?txt(480,548,L("التدفق لسه بيتراكم","flow still accumulating"),16,C.amber):"");
  return s;
 }
 if(kind==="joule"){
  var massY=238+150*p;
  s=cgBack(560,null)
   +cgVessel(430,286,260,190,0.72,"rgba(255,140,60,"+(0.34+0.42*q)+")",L("وعاء معزول ومجداف","insulated vessel and paddle"),ph,0.5)
   +'<line x1="560" y1="286" x2="560" y2="410" stroke="url(#cgSteel)" stroke-width="10"/>';
  for(i=0;i<4;i++){var a=ph*3+i*Math.PI/2;
   s+='<rect x="'+(560+58*Math.cos(a)-30)+'" y="'+(410+24*Math.sin(a)-10)+'" width="60" height="20" rx="7" fill="url(#cgCopper)" stroke="#5b3218" stroke-width="2.5"/>';}
  s+='<line x1="560" y1="286" x2="560" y2="196" stroke="url(#cgSteel)" stroke-width="9"/>'
   +'<line x1="560" y1="196" x2="742" y2="196" stroke="url(#cgSteel)" stroke-width="8"/>'
   +'<circle cx="742" cy="196" r="34" fill="url(#cgSteel)" stroke="#20363d" stroke-width="4"/>'
   +'<line x1="742" y1="196" x2="'+(742+28*Math.cos(ph*3))+'" y2="'+(196+28*Math.sin(ph*3))+'" stroke="'+C.amber+'" stroke-width="6"/>'
   +'<line x1="776" y1="196" x2="776" y2="'+massY+'" stroke="#e9f3f0" stroke-width="5"/>'
   +'<path d="M730 '+massY+' h92 l-12 66 h-68Z" fill="url(#cgSteelV)" stroke="#20363d" stroke-width="4"/>'
   +txt(776,massY+42,"m",22,"#e9f3f0")
   +arrow(830,massY+10,830,massY+76,C.amber,6)
   +cgTherm(250,286,150,0.25+0.6*q,"ΔT")
   +cgPlate(480,164,"W = mcΔT",C.gold)
   +(fault?cgHeat(650,300,ph,3,C.red,0.75)+txt(690,262,L("فقد واحتكاك","loss and friction"),15,C.amber):"");
  return s;
 }
 if(kind==="pv"){
  var u=(ph*0.16)%1,pts=[[300,250],[660,250],[660,430],[300,430]],seg=Math.floor(u*4),fu=u*4-seg;
  var sx=pts[seg][0]+(pts[(seg+1)%4][0]-pts[seg][0])*fu;
  var sy=pts[seg][1]+(pts[(seg+1)%4][1]-pts[seg][1])*fu;
  s=cgBack(480,null)
   +'<rect x="250" y="196" width="460" height="292" rx="24" fill="rgba(8,22,26,.72)" stroke="'+C.line+'" stroke-width="3"/>'
   +'<line x1="286" y1="452" x2="700" y2="452" stroke="'+C.mut+'" stroke-width="4"/>'
   +'<line x1="300" y1="452" x2="300" y2="218" stroke="'+C.mut+'" stroke-width="4"/>'
   +txt(712,460,"V",20,C.mut)+txt(278,214,"P",20,C.mut)
   +'<rect x="300" y="250" width="360" height="180" fill="rgba(232,163,61,"+(0.14+0.34*q)+")"/>'
   +'<path d="M300 250 H660 V430 H300Z" fill="none" stroke="'+C.amber+'" stroke-width="7" stroke-linejoin="round" stroke-dasharray="16 10" stroke-dashoffset="'+(-(ph*55)%26)+'"/>'
   +txt(480,350,"W = ∮P dV",27,C.gold)
   +'<circle cx="'+sx+'" cy="'+sy+'" r="17" fill="'+C.acc+'" stroke="#fff" stroke-width="4"/>'
   +txt(300,232,"1",17,C.ink)+txt(660,232,"2",17,C.ink)+txt(660,460,"3",17,C.ink)+txt(300,460,"4",17,C.ink)
   +cgPistonV(752,252,104,196,0.25+0.5*Math.sin(ph*1.4)*0.5+0.25*p,"rgba(232,163,61,.28)",L("مكبس الدورة","cycle piston"),ph,0.6)
   +arrow(360,222,560,222,C.red,6)+txt(460,206,"Qin",17,C.red)
   +arrow(560,478,360,478,C.blue,6)+txt(460,512,"Qout",17,C.blue)
   +(fault?'<path d="M660 250 L610 300 L660 430" fill="none" stroke="'+C.amber+'" stroke-width="6" stroke-dasharray="10 8"/>'+txt(650,196,L("حلقة بتسرب","loop leaking"),15,C.amber):"");
  return s;
 }
 if(kind==="engine"||kind==="carnot"){
  var eta=kind==="carnot"?q:0.34*(0.92+0.16*q);
  s=cgBack(220,760)
   +cgReservoir(110,218,210,150,true,L("خزان ساخن Th","hot reservoir Th"),p,ph)
   +cgReservoir(110,392,210,104,false,L("خزان بارد Tc","cold reservoir Tc"),1-p,ph)
   +arrow(330,286,438,318,C.red,8+8*q)+txt(384,282,"Qin",18,C.red)
   +arrow(438,382,330,430,C.blue,7+5*(1-eta))+txt(384,442,"Qout",18,C.blue)
   +'<circle cx="560" cy="350" r="112" fill="rgba(8,22,26,.78)" stroke="url(#cgSteel)" stroke-width="10"/>';
  for(i=0;i<8;i++){var aa=ph*(2+6*q)+i*Math.PI/4;
   s+='<path d="M560 350 L'+(560+88*Math.cos(aa))+' '+(350+88*Math.sin(aa))+'" stroke="'+C.acc+'" stroke-width="13" stroke-linecap="round"/>';}
  s+='<circle cx="560" cy="350" r="34" fill="url(#cgSteel)" stroke="#20363d" stroke-width="4"/>'
   +txt(560,358,kind==="carnot"?"C":"η",24,"#10282d")
   +arrow(682,350,830,350,C.gold,8+10*eta)+txt(756,322,"Wout",19,C.gold)
   +cgPlate(480,176,kind==="carnot"?"ηCarnot = 1 − Tc/Th":"W = ηQin",C.gold)
   +cgPlate(560,512,kind==="carnot"?L("محرك عكوس مثالي","ideal reversible engine"):L("محرك حراري حقيقي","real heat engine"),C.acc);
  if(kind==="carnot"){
   s+='<rect x="712" y="196" width="150" height="104" rx="16" fill="rgba(8,22,26,.78)" stroke="'+C.line+'"/>'
    +'<rect x="742" y="222" width="88" height="52" fill="rgba(47,212,167,.28)" stroke="'+C.acc+'" stroke-width="4"/>'
    +txt(787,216,"T-s",16,C.mut)+txt(787,296,"Δs",15,C.acc);
  }
  if(fault)s+='<path d="M492 276 l28 22 l-34 12 l30 24" fill="none" stroke="'+C.amber+'" stroke-width="6" stroke-linejoin="round"/>'
   +txt(560,238,L("لاعكوسية واحتكاك","irreversibility and friction"),15,C.amber);
  return s;
 }
 if(kind==="entropy"){
  s=cgBack(270,700)
   +cgReservoir(130,232,250,220,true,L("ساخن: طاقة مركزة","hot: concentrated"),0.8,ph)
   +cgReservoir(580,232,250,220,false,L("بارد: طاقة منتشرة","cold: dispersed"),0.3,ph)
   +arrow(392,306,568,306,C.red,7+7*p)+txt(480,282,"Qrev",19,C.red)
   +arrow(392,386,568,386,C.amber,5+4*p)
   +cgPlate(480,182,"ΔS = Qrev/T",C.gold)
   +cgTherm(480,410,72,0.55,"T",C.amber)
   +(fault?txt(480,548,L("الحساس بعيد عن حد النظام","sensor away from boundary"),16,C.amber)
          :txt(480,548,L("الحساس على حد النظام","sensor on the boundary"),16,C.acc));
  return s;
 }
 if(kind==="cycles"){
  s=cgBack(480,null);
  /* Rankine loop */
  s+='<rect x="96" y="226" width="240" height="226" rx="22" fill="rgba(8,22,26,.66)" stroke="'+C.blue+'" stroke-width="4"/>'
   +txt(216,204,"Rankine",20,C.blue)
   +cgPipe([[150,392],[150,292],[282,292],[282,392],[150,392]],"url(#cgCopper)",10,ph,0.7)
   +cgFlame(150,306,54,ph)+cgTurbine(282,292,42,ph,q,null)
   +cgFan(282,392,38,ph,0.5,C.blue,null)
   +'<rect x="118" y="372" width="64" height="42" rx="10" fill="url(#cgSteelV)" stroke="#20363d" stroke-width="3"/>'+txt(150,400,"P",18,"#e9f3f0");
  /* Otto piston */
  var oy=314+34*Math.sin(ph*3.2);
  s+='<rect x="372" y="226" width="216" height="226" rx="22" fill="rgba(8,22,26,.66)" stroke="'+C.amber+'" stroke-width="4"/>'
   +txt(480,204,"Otto",20,C.amber)
   +'<rect x="420" y="258" width="120" height="150" rx="16" fill="url(#cgGlass)" stroke="url(#cgSteel)" stroke-width="6"/>'
   +'<rect x="428" y="266" width="104" height="'+(oy-266)+'" fill="rgba(255,140,60,"+(0.28+0.45*q)+")"/>'
   +'<rect x="414" y="'+oy+'" width="132" height="30" rx="9" fill="url(#cgSteel)" stroke="#20363d" stroke-width="3"/>'
   +'<line x1="480" y1="'+(oy+30)+'" x2="'+(480+42*Math.cos(ph*3.2))+'" y2="438" stroke="url(#cgSteel)" stroke-width="10"/>'
   +'<circle cx="480" cy="438" r="24" fill="none" stroke="'+C.amber+'" stroke-width="7"/>'
   +'<path d="M480 258 l-14 28 h22 l-18 30" fill="none" stroke="#fff0b3" stroke-width="6" stroke-linejoin="round"/>';
  /* Diesel piston */
  var dy=314+34*Math.sin(ph*3.2+2.1);
  s+='<rect x="624" y="226" width="240" height="226" rx="22" fill="rgba(8,22,26,.66)" stroke="'+C.red+'" stroke-width="4"/>'
   +txt(744,204,"Diesel",20,C.red)
   +'<rect x="684" y="258" width="120" height="150" rx="16" fill="url(#cgGlass)" stroke="url(#cgSteel)" stroke-width="6"/>'
   +'<rect x="692" y="266" width="104" height="'+(dy-266)+'" fill="rgba(255,90,60,"+(0.3+0.5*q)+")"/>'
   +'<rect x="678" y="'+dy+'" width="132" height="30" rx="9" fill="url(#cgSteel)" stroke="#20363d" stroke-width="3"/>'
   +'<line x1="744" y1="'+(dy+30)+'" x2="'+(744+42*Math.cos(ph*3.2+2.1))+'" y2="438" stroke="url(#cgSteel)" stroke-width="10"/>'
   +'<circle cx="744" cy="438" r="24" fill="none" stroke="'+C.red+'" stroke-width="7"/>'
   +'<path d="M744 258 v34 M744 292 l-28 34 M744 292 v42 M744 292 l28 34" stroke="#ffd166" stroke-width="6" stroke-linecap="round"/>';
  s+=cgPlate(480,512,"Ẇ = ηQ̇in",C.gold)
   +(fault?txt(480,552,L("الدورات لسه في الإقلاع","cycles still starting up"),16,C.amber)
          :txt(480,552,L("ثلاث دورات، سقف كارنو واحد","three cycles, one Carnot ceiling"),16,C.acc));
  return s;
 }
 if(kind==="fridge"||kind==="cop"||kind==="heatpump"){
  var hotLabel=kind==="heatpump"?L("بيت دافئ","warm house"):L("مكثف يطرد حرارة","condenser rejects heat");
  var coldLabel=kind==="heatpump"?L("هوا خارجي بارد","cold outdoor air"):L("مبخر يمتص حرارة","evaporator absorbs heat");
  s=cgBack(720,240)
   +'<rect x="120" y="238" width="230" height="218" rx="24" fill="rgba(109,200,255,.16)" stroke="'+C.blue+'" stroke-width="6"/>'
   +cgFrost(142,262,186,166,kind==="heatpump"&&fault?24:12)
   +cgCoil(154,404,162,28,6,C.blue,false)
   +cgPlate(235,492,coldLabel,C.blue)
   +'<rect x="610" y="238" width="230" height="218" rx="24" fill="rgba(255,140,60,.16)" stroke="'+C.red+'" stroke-width="6"/>'
   +cgCoil(644,282,162,112,6,C.red,true)
   +cgFan(725,350,58,ph,fault&&kind==="fridge"?0.15:0.65,C.amber,null)
   +cgPlate(725,492,hotLabel,C.red)
   +cgPipe([[350,300],[470,300],[470,392]],"url(#cgCopper)",13,ph,0.65)
   +cgPipe([[610,300],[540,300],[540,392]],"url(#cgCopper)",13,ph,0.65)
   +cgPipe([[350,420],[610,420]],"url(#cgCopper)",13,ph,0.5)
   +'<circle cx="505" cy="420" r="58" fill="rgba(8,22,26,.82)" stroke="url(#cgSteel)" stroke-width="9"/>';
  for(i=0;i<6;i++){var ca=ph*(2+6*q)+i*Math.PI/3;
   s+='<path d="M505 420 Q'+(505+38*Math.cos(ca+0.7))+' '+(420+38*Math.sin(ca+0.7))+' '+(505+48*Math.cos(ca))+' '+(420+48*Math.sin(ca))+'" fill="none" stroke="'+C.acc+'" stroke-width="9" stroke-linecap="round"/>';}
  s+='<circle cx="505" cy="420" r="17" fill="url(#cgSteel)" stroke="#20363d" stroke-width="3"/>'
   +txt(505,512,L("ضاغط","compressor"),16,C.acc)
   +'<path d="M470 300 l34 -22 v44Z M538 300 l-34 -22 v44Z" fill="'+C.amber+'" stroke="#5b3218" stroke-width="3"/>'
   +txt(505,252,L("صمام تمدد","expansion valve"),15,C.amber)
   +arrow(235,238,235,196,C.blue,6)+txt(235,182,"Q̇L",19,C.blue)
   +arrow(505,362,505,320,C.gold,6)+txt(538,338,"Ẇ",19,C.gold)
   +arrow(725,196,725,238,C.red,6)+txt(725,182,"Q̇H",19,C.red)
   +cgPlate(480,164,kind==="cop"?"COP = Tc/(Th−Tc)":kind==="heatpump"?"Q̇H = COP·Ẇ":"Q̇L = COP·Ẇ",C.gold);
  if(kind==="cop")s+=cgGauge(480,286,44,q,"COP");
  if(fault)s+=txt(480,552,kind==="fridge"?L("ملفات مكثف متسخة","dirty condenser coils")
    :kind==="heatpump"?L("صقيع خانق الملف الخارجي","frost choking outdoor coil")
    :L("لاعكوسية تحت سقف كارنو","irreversibility below Carnot"),16,C.amber);
  return s;
 }
 if(kind==="insulation"){
  var th=34+150*p;
  s=cgBack(250,780)
   +'<rect x="130" y="206" width="250" height="270" fill="url(#cgHot)" stroke="'+C.red+'" stroke-width="5"/>'
   +cgMolecules(160,240,190,200,ph,0.85,24,"#fff0b3",4)
   +txt(255,190,L("داخل دافئ","warm inside"),17,C.red)
   +'<rect x="380" y="206" width="'+th+'" height="270" fill="url(#cgInsul)" stroke="#c9a45c" stroke-width="5"/>'
   +txt(380+th/2,190,L("عزل","insulation"),16,C.amber)
   +'<rect x="'+(380+th)+'" y="206" width="'+(450-th)+'" height="270" fill="url(#cgCold)" stroke="'+C.blue+'" stroke-width="5"/>'
   +cgFrost(410+th,232,Math.max(40,390-th),210,14)
   +txt(610+th/2,190,L("خارج بارد","cold outside"),17,C.blue);
  for(i=0;i<4;i++){
   var hy=262+i*58;
   s+=arrow(300,hy,760,hy,C.red,3+7*(1-p));
  }
  s+='<path d="M255 476 V430 H705 V476" fill="none" stroke="url(#cgSteel)" stroke-width="8"/>'
   +cgPlate(480,526,"Q̇ ∝ 1/thickness",C.gold)
   +(fault?'<rect x="452" y="206" width="26" height="270" fill="url(#cgSteelV)" stroke="'+C.amber+'" stroke-width="4"/>'
     +txt(465,552,L("جسر حراري","thermal bridge"),16,C.amber):"");
  return s;
 }
 if(kind==="saturation"||kind==="quality"){
  var vap=kind==="quality"?0.16+0.68*p:0.34+0.34*p;
  s=cgBack(480,300)
   +cgVessel(318,210,324,262,1-vap,"url(#cgWater)",null,ph,0.35+0.65*q)
   +cgMolecules(348,238,264,Math.max(36,230*vap),ph,0.35+0.75*q,30,"rgba(220,245,255,.94)",4)
   +cgSteam(480,226,ph,4,0.75)
   +txt(480,286,kind==="quality"?L("بخار مشبع","saturated vapour"):L("بخار في اتزان","vapour in equilibrium"),18,C.blue)
   +txt(480,430,L("ماء سائل","liquid water"),17,C.ink)
   +cgHeat(390,512,ph,4,C.red,0.8)
   +cgGauge(190,330,60,q,"Psat")
   +cgTherm(746,238,180,0.2+0.68*p,"Tsat")
   +cgPlate(480,176,kind==="quality"?"v = vf + x·vfg":"ln Psat = aT + b",C.gold);
  if(kind==="quality"){
   s+='<rect x="330" y="500" width="300" height="24" rx="12" fill="rgba(8,22,26,.8)" stroke="'+C.line+'"/>'
    +'<rect x="334" y="504" width="'+(292*p)+'" height="16" rx="8" fill="'+C.blue+'"/>'
    +txt(480,552,"x = "+Math.round(x)+"%",18,C.blue);
  }
  if(fault)s+='<ellipse cx="590" cy="252" rx="48" ry="28" fill="rgba(255,255,255,.55)" stroke="#fff" stroke-width="3"/>'
   +txt(590,222,kind==="quality"?L("ضغط مش جوي","pressure not atmospheric"):L("هوا محبوس","trapped air"),15,C.amber);
  return s;
 }
 if(kind==="massbalance"){
  var lvl=fault?0.42+0.22*Math.sin(ph*1.5):0.55;
  s=cgBack(null,480)+cgBoundary(330,190,300,286,L("حجم ضابط","control volume"),ready,ph)
   +cgVessel(382,226,196,222,lvl,"rgba(47,212,167,.52)",null,ph,0.45)
   +cgPipe([[150,282],[382,282]],"url(#cgCopper)",16,ph,0.35+0.8*p)
   +cgPipe([[578,398],[812,398]],"url(#cgCopper)",16,ph,0.35+0.8*q)
   +arrow(190,240,330,240,C.gold,7)+txt(260,216,L("دخول ṁin","inlet ṁin"),17,C.gold)
   +arrow(630,356,790,356,C.blue,7)+txt(710,332,L("خروج ṁout","outlet ṁout"),17,C.blue)
   +cgGauge(190,392,48,p,"ṁin")
   +cgGauge(772,282,48,q,"ṁout")
   +cgPlate(480,164,"dm/dt = ṁin − ṁout = 0",C.gold)
   +txt(480,526,fault?L("المستوى بيتحرك: تراكم جوه","level moving: accumulation inside")
                     :L("مستوى ثابت: دخول يساوي خروج","steady level: inlet equals outlet"),17,fault?C.amber:C.acc);
  return s;
 }
 if(kind==="nozzle"){
  s=cgBack(300,null)
   +'<path d="M150 238 L540 312 L540 368 L150 442Z" fill="url(#cgInsul)" stroke="#c9a45c" stroke-width="6" opacity="'+(fault?0.45:0.95)+'"/>'
   +'<path d="M178 268 L512 322 L512 358 L178 412Z" fill="rgba(255,140,60,.30)" stroke="url(#cgSteel)" stroke-width="5"/>'
   +cgMolecules(210,292,270,96,ph,0.35,24,"#ffd166",4)
   +arrow(220,340,430,340,C.red,7)
   +txt(320,300,L("بخار بطيء عالي الإنثالبي","slow high-enthalpy steam"),16,C.red)
   +cgPlate(330,500,L("فوهة متقاربة معزولة","insulated converging nozzle"),C.amber);
  for(i=0;i<7;i++){
   var jy=316+i*8,len=120+250*q;
   s+='<path d="M548 '+jy+' H'+(548+len)+'" stroke="'+C.acc+'" stroke-width="'+(3+4*q)+'" stroke-linecap="round" stroke-dasharray="4 24" stroke-dashoffset="'+(-(ph*(90+180*q))%28)+'"/>';
  }
  s+='<path d="M548 306 L850 286 M548 374 L850 394" stroke="rgba(47,212,167,.35)" stroke-width="4"/>'
   +txt(700,272,L("نفثة سريعة","fast jet"),17,C.acc)
   +'<line x1="690" y1="'+(fault?286:340)+'" x2="790" y2="'+(fault?286:340)+'" stroke="url(#cgSteel)" stroke-width="8"/>'
   +'<path d="M690 '+(fault?286:340)+' l-28 -12 v24Z" fill="url(#cgSteel)"/>'
   +txt(740,(fault?252:306),L("بيتو","pitot"),15,fault?C.amber:C.mut)
   +cgPlate(480,176,"V = √(2Δh)",C.gold)
   +cgGauge(190,190,46,p,"Δh");
  return s;
 }
 if(kind==="exergy"){
  s=cgBack(270,700)
   +'<rect x="130" y="232" width="250" height="220" rx="24" fill="url(#cgHot)" stroke="'+C.red+'" stroke-width="5"/>'
   +cgMolecules(164,266,182,150,ph,0.9,28,"#fff0b3",4)
   +cgPlate(255,492,L("طاقة منظمة قابلة للشغل","ordered, work-capable"),C.red)
   +arrow(392,306,568,306,C.amber,7+8*p)+txt(480,280,L("لاعكوسية","irreversibility"),17,C.amber)
   +'<path d="M430 356 l34 28 l-44 14 l38 30" fill="none" stroke="'+C.amber+'" stroke-width="7" stroke-linejoin="round"/>'
   +'<rect x="580" y="232" width="250" height="220" rx="24" fill="url(#cgCold)" stroke="'+C.blue+'" stroke-width="5"/>'
   +cgMolecules(614,266,182,150,ph,0.28,28,"rgba(220,245,255,.92)",4)
   +cgPlate(705,492,L("طاقة مبعثرة في البيئة","dispersed to environment"),C.blue)
   +arrow(480,452,480,512,C.gold,6)
   +cgPlate(480,176,"Xdestroyed = T₀·Sgen",C.gold)
   +cgTherm(480,410,62,0.42,"T₀",C.blue);
  return s;
 }
 if(kind==="humidity"){
  s=cgBack(null,480)
   +'<rect x="250" y="206" width="460" height="270" rx="26" fill="url(#cgGlass)" stroke="url(#cgSteel)" stroke-width="7"/>'
   +cgMolecules(282,238,396,206,ph,0.25+0.65*p,38,"rgba(190,230,255,.92)",4)
   +cgSteam(360,452,ph,5,0.9,"rgba(190,230,255,.62)");
  for(i=0;i<Math.round(3+13*p);i++){
   var dx=300+(i*67)%360,dy=252+(i*53)%170;
   s+='<path d="M'+dx+' '+dy+' q13 22 0 36 q-13 -14 0 -36Z" fill="'+C.blue+'" opacity=".86"/>';
  }
  s+='<rect x="318" y="430" width="120" height="46" rx="14" fill="url(#cgSteelV)" stroke="#20363d" stroke-width="3"/>'
   +txt(378,459,L("مرطّب","humidifier"),16,"#e9f3f0")
   +cgTherm(756,238,170,0.45,"dry",C.red)
   +cgTherm(812,238,170,fault?0.45:0.32+0.1*p,"wet",C.blue)
   +cgPlate(480,176,"w = φ · wsat · 25 °C",C.gold)
   +cgPlate(480,526,L("حجرة هواء مضبوطة الحرارة","temperature-controlled air chamber"),C.blue)
   +(fault?txt(784,470,L("فتيل ناشف","dry wick"),15,C.amber):"");
  return s;
 }
 if(kind==="combustion"){
  var flame=74+92*q;
  s=cgBack(480,null)
   +cgPipe([[130,282],[372,326]],"url(#cgCold)",18,ph,0.7)
   +cgPipe([[130,420],[372,376]],"url(#cgCopper)",14,ph,0.55)
   +cgGauge(190,226,46,q,L("هوا","air"))
   +cgGauge(190,478,42,p,L("وقود","fuel"))
   +'<rect x="372" y="246" width="216" height="210" rx="26" fill="rgba(255,110,40,.20)" stroke="'+C.red+'" stroke-width="6"/>'
   +cgFlame(480,432,flame,ph)
   +cgPipe([[588,350],[822,350]],"url(#cgSteel)",20,ph,0.65)
   +cgSteam(790,330,ph,4,0.8,fault?"rgba(90,90,90,.78)":"rgba(200,215,210,.72)")
   +txt(705,292,L("عادم CO₂ + H₂O","exhaust CO₂ + H₂O"),17,C.mut)
   +cgPlate(480,190,"AFR = mair/mfuel ≈ 14.7",C.gold)
   +cgPlate(480,512,L("حارق احتراق كامل","complete-combustion burner"),C.red)
   +(fault?txt(480,552,L("دخان وCO: احتراق ناقص أو هوا زائد","smoke and CO: incomplete or excess air"),16,C.amber):"");
  return s;
 }
 if(kind==="mach"){
  var ma=y,cone=ma>1?Math.asin(1/ma):0;
  s=cgBack(null,480)
   +'<rect x="110" y="206" width="740" height="270" rx="26" fill="url(#cgGlass)" stroke="url(#cgSteel)" stroke-width="7"/>';
  for(i=0;i<7;i++){
   var ly=242+i*34;
   s+='<path d="M140 '+ly+' C330 '+(ly-18)+' 560 '+(ly+18)+' 820 '+ly+'" fill="none" stroke="'+C.blue+'" stroke-width="4" stroke-dasharray="4 26" stroke-dashoffset="'+(-(ph*(60+160*p))%30)+'" opacity=".82"/>';
  }
  s+='<path d="M250 306 L430 342 L250 378 L316 342Z" fill="url(#cgCopper)" stroke="#ffd9a0" stroke-width="4"/>'
   +txt(300,282,L("جسم في نفق رياح","body in wind tunnel"),16,C.amber)
   +cgFan(790,342,62,ph,0.35+0.85*p,C.blue,null);
  if(ma>1){
   var cl=360,cy2=342,coy=Math.min(cl*Math.sin(cone),126),cox=coy/Math.tan(cone);
   s+='<path d="M430 '+cy2+' L'+(430+cox)+' '+(cy2-coy)+' M430 '+cy2+' L'+(430+cox)+' '+(cy2+coy)+'" stroke="'+C.gold+'" stroke-width="6" stroke-linecap="round"/>'
    +txt(650,246,L("مخروط ماخ يضيق مع السرعة","Mach cone narrows with speed"),16,C.gold);
  }else{
   s+=txt(620,246,L("تحت صوتي: مفيش مخروط ماخ","subsonic: no Mach cone"),16,C.blue);
  }
  s+=cgPlate(480,176,"Ma = V/c · Ma = "+fmt(ma),C.gold)
   +cgTherm(190,392,66,0.5,"Tair",C.blue)
   +(fault?txt(480,526,L("حرارة الهوا غير مقاسة","air temperature not measured"),16,C.amber)
          :txt(480,526,L("سرعة الصوت من حرارة الهوا","sound speed from air temperature"),16,C.acc));
  return s;
 }
 if(kind==="freethermo"){
  var fb=d._free||{s1:"hot",s2:"turbine",s3:"condenser"};
  var dev=fb.s2==="piston"
   ?cgPistonV(430,238,132,218,0.3+0.42*Math.sin(ph*1.7)*0.5+0.2*p,"rgba(255,140,60,.30)",L("مكبس","piston"),ph,0.65)
   :fb.s2==="nozzle"
   ?'<path d="M430 262 L560 312 L560 348 L430 398Z" fill="url(#cgSteel)" stroke="#20363d" stroke-width="4"/>'
    +'<path d="M560 318 L760 288 L760 372 L560 342Z" fill="rgba(109,179,242,.35)"/>'
    +cgPlate(640,262,L("فوهة ونفثة","nozzle and jet"),C.blue)
   :fb.s2==="throttle"?cgValve(560,330,true,L("صمام خنق","throttling valve"))
   :fb.s2==="compressor"
   ?'<rect x="470" y="262" width="170" height="136" rx="18" fill="url(#cgSteel)" stroke="#20363d" stroke-width="4"/>'
    +cgPlate(555,330,L("ضاغط","compressor"),C.amber)
   :fb.s2==="empty"
   ?'<rect x="470" y="262" width="170" height="136" rx="18" fill="none" stroke="'+C.amber+'" stroke-width="4" stroke-dasharray="12 9"/>'
    +cgPlate(555,330,L("خانة ٢ فاضية","slot 2 empty"),C.amber)
   :cgTurbine(560,330,96,ph,q,L("توربين ومولد","turbine and generator"));
  s=cgBack(220,760)
   +(fb.s1==="condenser"
     ?cgReservoir(96,220,190,150,false,L("مكثف","condenser"),p,ph)
     :fb.s1==="empty"
     ?'<rect x="96" y="220" width="190" height="150" rx="16" fill="none" stroke="'+C.amber+'" stroke-width="4" stroke-dasharray="12 9"/>'
      +cgPlate(191,300,L("خانة ١ فاضية","slot 1 empty"),C.amber)
     :fb.s1==="vent"
     ?cgReservoir(96,220,190,150,true,L("تنفيس مفتوح","open vent"),p,ph)+cgSteam(191,200,ph,4,0.9,"rgba(255,209,102,.8)")
     :cgReservoir(96,220,190,150,true,L("خزان ساخن Th","hot reservoir Th"),p,ph))
   +(fb.s3==="hot"
     ?cgReservoir(96,398,190,92,true,L("خزان ساخن","hot reservoir"),1-p,ph)
     :fb.s3==="empty"
     ?'<rect x="96" y="398" width="190" height="92" rx="16" fill="none" stroke="'+C.amber+'" stroke-width="4" stroke-dasharray="12 9"/>'
      +cgPlate(191,448,L("خانة ٣ فاضية","slot 3 empty"),C.amber)
     :fb.s3==="vent"
     ?cgReservoir(96,398,190,92,false,L("تنفيس مفتوح","open vent"),1-p,ph)+cgSteam(191,384,ph,3,0.8,"rgba(167,194,187,.8)")
     :cgReservoir(96,398,190,92,false,L("مكثف Tc","condenser Tc"),1-p,ph))
   +dev
   +cgPipe([[286,286],[356,286]],"url(#cgCopper)",14,ph,fault?0:0.75)
   +cgPipe([[488,286],[560,286]],"url(#cgCopper)",14,ph,fault?0:0.75)
   +cgPipe([[650,426],[650,470],[286,470]],"url(#cgCold)",13,ph,fault?0:0.55)
   +cgPipe([[286,430],[356,430]],"url(#cgCold)",12,ph,fault?0:0.5)
   +cgValve(322,286,!fault,null)
   +cgValve(524,286,!fault,null)
   +cgValve(650,470,!fault,null)
   +arrow(756,330,856,330,C.gold,8+7*q)+txt(806,302,"Wout",18,C.gold)
   +cgPlate(480,176,"η = 1 − Tc/Th",C.gold)
   +cgPlate(480,540,L("محطة حرارية مفتوحة موصولة","open connected thermal plant"),C.acc)
   +(fault?cgSteam(524,286,ph,3,0.65,"rgba(167,194,187,.72)")+txt(524,238,L("صمام مقفول أو تسريب","closed valve or leak"),15,C.amber):"");
  return s;
 }
 return cgBack(480,300)+cgVessel(350,220,260,240,0.55,"url(#cgWater)",L("جهاز حراري","thermal apparatus"),ph,0.5);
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
 if(scopeFn)s+=scope(312,86,278,102,scopeFn,C.acc,L("الأوسيلوسكوب","oscilloscope"));
 return s;
}
function resistorSymbol(x,y,label,hot){
 return '<path d="M'+x+' '+y+' l22 -34 l34 68 l34 -68 l34 68 l22 -34" fill="none" stroke="'+(hot?C.red:C.gold)+'" stroke-width="6" stroke-linejoin="round"/>'
  +txt(x+73,y-52,label||"R",17,hot?C.red:C.gold);
}
function sceneCircuit(kind,d,p,q,ph){
 var s="",i;
 if(kind==="freecircuit"){
  var path=[[150,400],[150,230],[810,230],[810,400],[150,400]];
  s=benchFloor(470)
   +'<rect x="105" y="150" width="750" height="300" rx="22" fill="rgba(18,38,42,.55)" stroke="'+C.line+'" stroke-width="3"/>'
   +txt(480,188,L("منضدة إلكترونيات مفتوحة: وصّل وافحص وقِس","open electronics bench: wire, check, measure"),19,C.gold)
   +'<path d="M150 400 V230 H810 V400 H150" fill="none" stroke="'+C.gold+'" stroke-width="5" stroke-linejoin="round"/>'
   +charges(path,ph,11,C.gold)
   +'<rect x="92" y="272" width="116" height="96" rx="14" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="3"/>'
   +txt(150,318,"Vs",24,C.acc)+txt(150,346,"DC",14,C.mut)
   +resistorSymbol(300,230,"fuse",q>0.8)
   +'<path d="M520 230 l54 -34" stroke="'+C.ink+'" stroke-width="6" stroke-linecap="round"/>'
   +'<circle cx="520" cy="230" r="8" fill="'+C.ink+'"/><circle cx="585" cy="230" r="8" fill="'+C.ink+'"/>'
   +txt(552,262,L("مفتاح","switch"),15,C.mut)
   +'<circle cx="680" cy="320" r="52" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
   +'<path d="M648 320 H680 M680 320 L712 282 M680 320 L712 358" stroke="'+C.gold+'" stroke-width="6" fill="none"/>'
   +txt(680,398,"Q",17,C.acc)
   +'<circle cx="810" cy="315" r="'+(20+26*q)+'" fill="'+C.gold+'" opacity="'+(0.45+0.55*q)+'"/>'
   +txt(810,392,L("حمل","load"),15,C.gold)
   +scope(300,300,250,105,function(u){return 0.18+0.64*q*(0.5+0.5*Math.sin(u*12.56+ph*4));},C.acc,L("الأوسيلوسكوب","oscilloscope"))
  return s;
 }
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
  var hi=q>0.45,code=Math.round(d._x||0);
  var aOn=kind==="truth"?(code%2===1):kind==="dac"?((code&4)!==0):((d._x||0)>2.5);
  var bOn=kind==="truth"?(Math.floor(code/2)%2===1):kind==="dac"?((code&2)!==0):true;
  var cOn=(code&1)!==0;
  s=benchFloor(470)
   +'<rect x="390" y="225" width="190" height="170" rx="18" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
   +txt(485,320,kind==="dac"?"DAC":kind==="truth"?"XOR":"AND",30,C.acc)
   +'<line x1="250" y1="262" x2="390" y2="262" stroke="'+C.gold+'" stroke-width="5"/>'
   +'<line x1="250" y1="325" x2="390" y2="325" stroke="'+C.gold+'" stroke-width="5"/>'
   +(kind==="dac"?'<line x1="250" y1="388" x2="390" y2="388" stroke="'+C.gold+'" stroke-width="5"/>':"")
   +'<circle cx="225" cy="262" r="24" fill="'+(aOn?C.acc:C.mut)+'"/>'+txt(225,269,kind==="dac"?"b2":"A",18,"#08161a")
   +'<circle cx="225" cy="325" r="24" fill="'+(bOn?C.acc:C.mut)+'"/>'+txt(225,332,kind==="dac"?"b1":"B",18,"#08161a")
   +(kind==="dac"?'<circle cx="225" cy="388" r="24" fill="'+(cOn?C.acc:C.mut)+'"/>'+txt(225,395,"b0",18,"#08161a"):"")
   +txt(225,448,kind==="truth"?("A="+(aOn?1:0)+"  B="+(bOn?1:0)):kind==="dac"?("code = "+code):"B = 1",17,C.mut)
   +arrow(580,312,720,312,hi?C.acc:C.mut,6)
   +'<circle cx="765" cy="312" r="'+(kind==="dac"?34:hi?40:24)+'" fill="'+(hi?C.gold:C.mut)+'"/>'
   +txt(765,320,kind==="dac"?"V":hi?"1":"0",24,"#08161a");
  if(kind==="dac")s+=scope(330,90,320,110,function(u){return clamp(Math.floor(u*7)/6*q+0.08,0,1);},C.acc,"Vout");
  if(kind==="truth")s+=txt(485,170,"Y = A ⊕ B",22,C.gold);
  if(kind==="logic")s+=txt(485,170,"Y = A · B",22,C.gold);
  return s;
 }
 if(kind==="efficiency"){
  s=benchFloor(470)
   +'<rect x="360" y="215" width="240" height="180" rx="20" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
   +txt(480,290,"DC-DC",26,C.acc)+txt(480,332,"η = Pout/Pin",19,C.gold)
   +arrow(170,280,350,280,C.gold,7)+txt(255,248,"Pin",19,C.gold)
   +arrow(610,280,790,280,C.acc,7)+txt(700,248,"Pout",19,C.acc)
   +arrow(480,405,480,462,C.red,6)+heatArrows(430,455,3,ph)
   +txt(480,160,L("كل واط ناقص حرارة","every missing watt is heat"),18,C.red)
   +gauge(215,385,46,p,"Pin")+gauge(745,385,46,q,"Pout");
  return s;
 }
 if(kind==="pwm"){
  s=benchFloor(470)
   +scope(150,150,330,170,function(u){
      var cyc=(u*4+ph*0.35)%1;return cyc<(0.12+0.76*p)?0.85:0.15;
    },C.acc,"PWM")
   +'<circle cx="700" cy="320" r="105" fill="none" stroke="'+C.metal+'" stroke-width="15"/>';
  for(i=0;i<5;i++){var a=ph*(0.6+4*q)+i*1.257;
   s+='<line x1="700" y1="320" x2="'+(700+96*Math.cos(a))+'" y2="'+(320+96*Math.sin(a))+'" stroke="'+C.acc+'" stroke-width="9"/>';}
  s+='<circle cx="700" cy="320" r="24" fill="'+C.surf+'" stroke="'+C.ink+'" stroke-width="3"/>'
   +txt(700,478,L("محرك","motor"),17,C.mut);
  return s;
 }
 if(kind==="opamp"){
  s=benchFloor(520)
   +'<circle cx="150" cy="275" r="36" fill="'+C.surf+'" stroke="'+C.amber+'" stroke-width="4"/>'
   +txt(150,288,"~",34,C.amber)
   +arrow(190,275,262,275,C.blue,5)+txt(225,248,"Vin",17,C.blue)
   +resistorSymbol(268,275,"Rin = 10k")
   +'<circle cx="430" cy="275" r="9" fill="'+C.ink+'"/>'
   +txt(352,330,L("أرضي افتراضي","virtual earth"),15,C.mut)
   +'<path d="M430 275 V190 H640 V325" fill="none" stroke="'+C.gold+'" stroke-width="4"/>'
   +resistorSymbol(462,190,"Rf")
   +'<path d="M430 230 L430 420 L645 325 Z" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4" stroke-linejoin="round"/>'
   +txt(452,282,"−",26,C.red)+txt(452,382,"+",26,C.acc)
   +'<path d="M430 375 H360 M360 375 v28 M336 403 h48 M346 415 h28" stroke="'+C.mut+'" stroke-width="4" fill="none"/>'
   +txt(688,215,"+12 V",15,C.mut)+txt(520,452,"−12 V",15,C.mut)
   +arrow(645,325,745,325,C.acc,6)+txt(695,298,"Vout",17,C.acc)
   +scope(80,380,250,120,function(u){return 0.5+0.32*Math.sin(u*18.8+ph*4);},C.blue,"Vin")
   +scope(640,380,270,120,function(u){return 0.5+(0.08+0.36*q)*Math.sin(u*18.8+ph*4+Math.PI);},C.acc,L("الخرج معكوس الطور","output inverted"));
  return s;
 }
 if(kind==="filter"){
  s=benchFloor(520)
   +scope(80,210,240,130,function(u){return 0.5+0.36*Math.sin(u*25+ph*5);},C.blue,"Vin")
   +arrow(330,275,392,275,C.blue,5)
   +resistorSymbol(398,275,"R")
   +'<circle cx="560" cy="275" r="9" fill="'+C.ink+'"/>'
   +'<path d="M560 275 V345 M512 345 h96 M512 362 h96 M560 362 v26 M532 388 h56 M544 400 h32" stroke="'+C.blue+'" stroke-width="5" fill="none"/>'
   +txt(492,360,"C",20,C.blue)
   +'<path d="M560 275 H600 V345 H640" fill="none" stroke="'+C.gold+'" stroke-width="4"/>'
   +'<path d="M640 235 L640 415 L800 325 Z" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4" stroke-linejoin="round"/>'
   +txt(662,292,"−",24,C.red)+txt(662,362,"+",24,C.acc)
   +'<path d="M800 325 H845 V275 H640" fill="none" stroke="'+C.gold+'" stroke-width="4"/>'
   +txt(720,215,L("مضخم عمليات: عازل","op-amp buffer"),16,C.mut)
   +scope(620,420,300,105,function(u){return 0.5+(0.04+0.4*q)*Math.sin(u*25+ph*5);},C.acc,"Vout")
   +txt(360,478,L("عند fc يهبط الخرج إلى 0.707 من كسب التردد المنخفض","at fc output falls to 0.707 of low-frequency gain"),17,C.gold);
  return s;
 }
 if(kind==="wien"){
  var cyc=2+5*q;
  s=benchFloor(520)
   +'<rect x="120" y="200" width="300" height="118" rx="16" fill="rgba(18,38,42,.55)" stroke="'+C.line+'" stroke-width="3"/>'
   +txt(270,230,L("ذراع التوالي R وC","series arm R and C"),16,C.gold)
   +resistorSymbol(150,282,"")
   +'<path d="M330 245 v74 M362 245 v74 M296 282 H330 M362 282 H400" stroke="'+C.blue+'" stroke-width="6" fill="none"/>'
   +'<rect x="120" y="345" width="300" height="118" rx="16" fill="rgba(18,38,42,.55)" stroke="'+C.line+'" stroke-width="3"/>'
   +txt(270,375,L("ذراع التوازي R وC","parallel arm R and C"),16,C.gold)
   +resistorSymbol(150,427,"")
   +'<path d="M330 390 v74 M362 390 v74 M296 427 H330 M362 427 H400" stroke="'+C.blue+'" stroke-width="6" fill="none"/>'
   +'<path d="M545 235 L545 425 L745 330 Z" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4" stroke-linejoin="round"/>'
   +txt(568,292,"−",26,C.red)+txt(568,382,"+",26,C.acc)
   +'<path d="M420 275 H490 V375 H545 M420 420 H490 V375" fill="none" stroke="'+C.gold+'" stroke-width="4"/>'
   +'<path d="M745 330 H820 V215 H420" fill="none" stroke="'+C.gold+'" stroke-width="4"/>'
   +txt(645,205,L("كسب المضخم قرب 3","amplifier gain near 3"),16,C.mut)
   +scope(600,395,320,118,function(u){return 0.5+0.36*Math.sin(u*cyc*6.283+ph*4);},C.acc,L("موجة جيبية مولدة","generated sine wave"));
  return s;
 }
 if(kind==="timer555"){
  s=benchFloor(520)
   +'<rect x="390" y="205" width="230" height="235" rx="18" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
   +txt(505,330,"555",44,C.acc)
   +txt(505,368,L("الوضع المستقر","astable"),16,C.mut)
   +txt(412,238,"8 VCC",15,C.gold,"start")+txt(412,282,"7 DIS",15,C.mut,"start")
   +txt(412,326,"6 THR",15,C.mut,"start")+txt(412,414,"1 GND",15,C.mut,"start")
   +txt(598,282,"3 OUT",15,C.acc,"end")+txt(598,326,"2 TRG",15,C.mut,"end")
   +resistorSymbol(120,292,"")+txt(92,298,"Ra",16,C.gold)
   +resistorSymbol(120,368,"")+txt(92,374,"Rb",16,C.gold)
   +'<path d="M266 292 H390 M266 368 H390" stroke="'+C.gold+'" stroke-width="4"/>'
   +'<path d="M190 452 h110 M190 470 h110 M245 470 v24 M218 494 h54 M230 505 h30" stroke="'+C.blue+'" stroke-width="5" fill="none"/>'
   +txt(245,440,"C",20,C.blue)
   +arrow(620,275,700,275,C.acc,6)+txt(660,248,"OUT",16,C.acc)
   +scope(640,320,300,140,function(u){var c=(u*(5-3.2*p)+ph*0.3)%1;return c<0.62?0.86:0.14;},C.acc,L("نبضات الخرج: الدورة تكبر مع C","output pulses: period grows with C"))
   +scope(80,132,260,100,function(u){var c=(u*(5-3.2*p)+ph*0.3)%1;return c<0.62?0.2+0.62*(1-Math.exp(-c*4)):0.82*Math.exp(-(c-0.62)*6);},C.amber,"Vc");
  return s;
 }
 if(kind==="scr"){
  var fire=p*Math.PI;
  s=benchFloor(520)
   +'<circle cx="150" cy="300" r="42" fill="'+C.surf+'" stroke="'+C.amber+'" stroke-width="4"/>'
   +txt(150,314,"~",38,C.amber)
   +txt(150,375,L("شبكة AC","AC mains"),15,C.mut)
   +'<path d="M192 300 H360" stroke="'+C.gold+'" stroke-width="5"/>'
   +'<path d="M360 252 L360 348 L455 300 Z" fill="'+C.acc+'"/>'
   +'<line x1="455" y1="248" x2="455" y2="352" stroke="'+C.ink+'" stroke-width="7"/>'
   +'<path d="M455 300 H560" stroke="'+C.gold+'" stroke-width="5"/>'
   +'<path d="M392 330 L392 405 H470" stroke="'+C.red+'" stroke-width="5" fill="none"/>'
   +txt(478,412,L("نبضة البوابة","gate pulse"),15,C.red,"start")
   +txt(408,225,"SCR",19,C.acc)
   +'<circle cx="650" cy="300" r="'+(30+34*q)+'" fill="'+C.gold+'" opacity="'+(0.3+0.7*q)+'"/>'
   +'<path d="M560 300 H612 M688 300 H760 V455 H150 V342" fill="none" stroke="'+C.gold+'" stroke-width="5"/>'
   +txt(600,392,L("حمل: سطوعه مع متوسط الجهد","load: brightness follows average voltage"),15,C.gold)
   +scope(90,122,330,110,function(u){return 0.5+0.4*Math.sin(u*12.56+ph*4);},C.blue,L("جهد الشبكة","mains voltage"))
   +scope(520,140,380,120,function(u){var a=(u*4+ph*0.25)%1*Math.PI;return a>fire?0.12+0.76*Math.sin(a):0.12;},C.acc,L("جهد الحمل المقطوع بزاوية الإشعال α","load voltage chopped at firing angle α"));
  return s;
 }
 var comp="",scopeFn=null;
 if(kind==="ohm"||kind==="powerres"||kind==="fuse"){
  comp=resistorSymbol(410,220,kind==="fuse"?"fuse":"R",kind!=="ohm"&&q>0.55);
  if(kind!=="ohm")comp+=particles(430,150,120,55,ph,q,14,C.red);
 }else if(kind==="seriespar"){
  comp='<path d="M330 220 V150 H640 V220 M330 220 V300 H640 V220" fill="none" stroke="'+C.gold+'" stroke-width="4"/>'
   +resistorSymbol(415,150,"R1")+resistorSymbol(415,300,"R2")
   +'<circle cx="330" cy="220" r="9" fill="'+C.ink+'"/><circle cx="640" cy="220" r="9" fill="'+C.ink+'"/>'
   +arrow(360,185,430,185,C.acc,4)+arrow(360,335,430,335,C.blue,4)
   +txt(480,392,L("فرعان على التوازي: جهد واحد وتياران يتقسمان","parallel branches: one voltage, split currents"),16,C.mut);
 }else if(kind==="kirchhoff"){
  comp=resistorSymbol(330,220,"R1")+resistorSymbol(530,220,"R2")
   +'<circle cx="475" cy="220" r="10" fill="'+C.ink+'"/>'
   +'<path d="M475 220 V340 H650" fill="none" stroke="'+C.blue+'" stroke-width="4"/>'
   +resistorSymbol(520,340,"R3")
   +arrow(300,185,390,185,C.acc,4)+txt(345,168,"I1",16,C.acc)
   +arrow(560,185,650,185,C.blue,4)+txt(605,168,"I2",16,C.blue)
   +arrow(475,255,475,320,C.amber,4)+txt(505,292,"I3",16,C.amber)
   +txt(480,140,"ΣI = 0 · ΣV = 0",20,C.gold);
 }else if(kind==="divider"){
  comp=resistorSymbol(350,220,"R1 = 2k")+resistorSymbol(545,220,"R2")
   +'<circle cx="498" cy="220" r="9" fill="'+C.ink+'"/>'
   +'<path d="M498 220 V330 H650" fill="none" stroke="'+C.blue+'" stroke-width="4"/>'
   +txt(665,338,"Vout",16,C.blue);
 }else if(kind==="luxsensor"){
  comp='<circle cx="480" cy="140" r="'+(26+32*p)+'" fill="'+C.gold+'"/>'
   +[0,1,2,3,4,5,6,7].map(function(k){var a=k*Math.PI/4;
     return '<line x1="'+(480+(38+32*p)*Math.cos(a))+'" y1="'+(140+(38+32*p)*Math.sin(a))
      +'" x2="'+(480+(52+32*p)*Math.cos(a))+'" y2="'+(140+(52+32*p)*Math.sin(a))
      +'" stroke="'+C.gold+'" stroke-width="4" stroke-linecap="round"/>';}).join("")
   +resistorSymbol(330,250,"LDR")+resistorSymbol(530,250,"R")
   +'<circle cx="480" cy="250" r="9" fill="'+C.ink+'"/>'
   +'<path d="M480 250 V345 H640" fill="none" stroke="'+C.blue+'" stroke-width="4"/>'
   +txt(655,353,"Vsensor",16,C.blue)+txt(480,84,"lux",16,C.gold);
 }else if(kind==="bridge"){
  var na=(q-0.5)*1.9;
  comp='<path d="M480 150 L650 300 L480 450 L310 300 Z" fill="none" stroke="'+C.gold+'" stroke-width="5"/>'
   +txt(395,205,"R1",16,C.gold)+txt(565,205,"R2",16,C.gold)
   +txt(395,410,"R3",16,C.gold)+txt(565,410,"Rx",16,C.amber)
   +'<circle cx="480" cy="300" r="46" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="3"/>'
   +'<line x1="480" y1="300" x2="'+(480+36*Math.sin(na))+'" y2="'+(300-36*Math.cos(na))+'" stroke="'+C.amber+'" stroke-width="5" stroke-linecap="round"/>'
   +'<circle cx="480" cy="300" r="6" fill="'+C.ink+'"/>'
   +txt(480,368,"G",16,C.acc)
   +txt(480,128,Math.abs(q-0.5)<0.04?L("اتزان: الانحراف صفر","balanced: zero deflection"):L("ابحث عن صفر الجلفانومتر","seek galvanometer zero"),17,C.acc);
 }else if(kind==="loading"){
  comp=resistorSymbol(320,220,"Rs")
   +'<circle cx="560" cy="220" r="9" fill="'+C.ink+'"/>'
   +'<path d="M560 220 V300 H585 M730 400 V345 H640" fill="none" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<circle cx="640" cy="320" r="56" fill="'+C.surf+'" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<line x1="640" y1="320" x2="'+(640+40*Math.sin((q-0.5)*2.2))+'" y2="'+(320-40*Math.cos((q-0.5)*2.2))+'" stroke="'+C.amber+'" stroke-width="5" stroke-linecap="round"/>'
   +txt(640,398,"V · Rm = 10 kΩ",16,C.blue)
   +txt(480,150,L("العداد نفسه حمل يوازي ما يقيسه","the meter itself loads what it measures"),17,C.mut);
 }else if(kind==="rc"){
  comp=resistorSymbol(300,220,"R")
   +'<path d="M560 175 v90 M620 175 v90" stroke="'+C.blue+'" stroke-width="9"/>'
   +'<path d="M446 220 H560 M620 220 H730" stroke="'+C.gold+'" stroke-width="5"/>'
   +txt(590,155,"C",20,C.blue)
   +txt(480,392,"τ = RC · Vc(τ) = 63% Vs",17,C.gold);
  scopeFn=function(u){return clamp(1-Math.exp(-u*3.2),0,1)*0.9;};
 }else if(kind==="inductor"){
  comp='<path d="M390 220 a30 30 0 0 1 60 0 a30 30 0 0 1 60 0 a30 30 0 0 1 60 0" fill="none" stroke="'+C.gold+'" stroke-width="7"/>'
   +txt(480,165,"L",20,C.gold)
   +txt(480,392,"XL = 2πfL",19,C.gold)
   +particles(420,270,120,60,ph,0.3+q,10,C.blue);
  scopeFn=function(u){return 0.5+0.36*Math.sin(u*12.56+ph*4);};
 }else if(kind==="diode"){
  comp=resistorSymbol(290,220,"Rlim")
   +'<path d="M520 178 L520 262 L605 220 Z" fill="'+C.acc+'"/>'
   +'<line x1="605" y1="173" x2="605" y2="267" stroke="'+C.ink+'" stroke-width="7"/>'
   +txt(560,150,L("دايود سيليكون","silicon diode"),17,C.mut)
   +txt(480,392,L("الركبة قرب 0.65 إلى 0.7 V والتيار أسي بعدها","knee near 0.65 to 0.7 V, exponential beyond"),16,C.gold);
  scopeFn=function(u){return clamp(Math.pow(u,3)*1.1,0,1);};
 }else if(kind==="zener"){
  comp=resistorSymbol(290,220,"Rs")
   +'<circle cx="520" cy="220" r="9" fill="'+C.ink+'"/>'
   +'<path d="M520 220 V300" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<path d="M478 300 L562 300 L520 352 Z" fill="'+C.blue+'"/>'
   +'<path d="M478 352 h84 M478 352 l-16 14 M562 352 l16 -14" stroke="'+C.ink+'" stroke-width="6" fill="none"/>'
   +'<path d="M520 366 V400 H730" stroke="'+C.blue+'" stroke-width="4" fill="none"/>'
   +txt(620,300,"Vout ≈ Vz",17,C.blue)+txt(430,392,"Zener 5.1 V",16,C.mut);
  scopeFn=function(u){return 0.62+0.02*Math.sin(u*12.56+ph*3);};
 }else if(kind==="mosfet"){
  comp='<path d="M430 160 V380" stroke="'+C.gold+'" stroke-width="7"/>'
   +'<path d="M455 185 V355" stroke="'+C.acc+'" stroke-width="7"/>'
   +'<path d="M455 205 H560 V220 M455 335 H560 V400 M380 270 H430" stroke="'+C.gold+'" stroke-width="5" fill="none"/>'
   +txt(395,252,"G",18,C.gold)+txt(585,215,"D",18,C.acc)+txt(585,392,"S",18,C.acc)
   +'<circle cx="665" cy="300" r="'+(18+30*q)+'" fill="'+C.gold+'" opacity="'+(0.4+0.6*q)+'"/>'
   +txt(480,140,"MOSFET · Vth = 2 V",18,C.mut);
  scopeFn=function(u){return clamp(Math.pow(Math.max(0,u-0.3)/0.7,2),0,1);};
 }else if(kind==="rectifier"){
  comp='<circle cx="320" cy="220" r="34" fill="'+C.surf+'" stroke="'+C.amber+'" stroke-width="4"/>'
   +txt(320,230,"~",30,C.amber)
   +'<path d="M430 185 L430 255 L500 220 Z M520 185 L520 255 L590 220 Z" fill="'+C.acc+'"/>'
   +'<path d="M500 178 v84 M590 178 v84" stroke="'+C.ink+'" stroke-width="6"/>'
   +'<path d="M640 300 v70 M690 300 v70" stroke="'+C.blue+'" stroke-width="8"/>'
   +'<path d="M590 220 H665 V300 M730 400 V370 H665" stroke="'+C.blue+'" stroke-width="4" fill="none"/>'
   +txt(510,150,L("مقوم موجة كاملة","full-wave rectifier"),16,C.mut)
   +txt(665,405,"C",17,C.blue);
  scopeFn=function(u){return clamp(0.78-(0.04+0.3*q)*(0.5+0.5*Math.sin(u*37+ph*5)),0,1);};
 }else if(kind==="amplifier"){
  comp='<circle cx="480" cy="300" r="74" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
   +'<path d="M432 300 H480 M480 300 L524 248 M480 300 L524 352" stroke="'+C.gold+'" stroke-width="6" fill="none"/>'
   +txt(408,308,"B",17,C.gold)+txt(542,244,"C",17,C.gold)+txt(542,368,"E",17,C.gold)
   +resistorSymbol(500,150,"Rc = 1k")
   +'<path d="M524 248 V150 M432 300 H330" stroke="'+C.gold+'" stroke-width="4" fill="none"/>'
   +arrow(255,300,325,300,C.blue,5)+txt(290,272,"Vin",16,C.blue)
   +arrow(560,300,680,300,C.acc,5)+txt(625,272,"Vout",16,C.acc);
  scopeFn=function(u){return 0.5+(0.08+0.38*q)*Math.sin(u*18.8+ph*4);};
 }else if(kind==="transswitch"){
  comp=resistorSymbol(270,300,"Rb")
   +'<circle cx="520" cy="300" r="78" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
   +'<path d="M442 300 H520 M520 300 L565 245 M520 300 L565 358" stroke="'+C.gold+'" stroke-width="6" fill="none"/>'
   +txt(428,292,"B",17,C.gold)+txt(585,242,"C",17,C.gold)+txt(585,368,"E",17,C.gold)
   +arrow(390,272,455,272,C.amber,4)+txt(422,255,"Ib",15,C.amber)
   +'<circle cx="685" cy="300" r="'+(18+32*q)+'" fill="'+C.gold+'" opacity="'+(0.35+0.65*q)+'"/>'
   +txt(685,372,"LED",15,C.gold)
   +txt(480,150,"Ic = β·Ib",20,C.gold);
 }else if(kind==="loadline"){
  var qx=600+120*p,qy=380-170*p;
  comp='<circle cx="380" cy="300" r="74" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
   +'<path d="M332 300 H380 M380 300 L424 248 M380 300 L424 352" stroke="'+C.gold+'" stroke-width="6" fill="none"/>'
   +txt(310,308,"B",17,C.gold)+txt(442,244,"C",17,C.gold)+txt(442,368,"E",17,C.gold)
   +resistorSymbol(400,150,"Rc = 1k")
   +'<path d="M560 400 H770 M560 400 V180" stroke="'+C.mut+'" stroke-width="3" fill="none"/>'
   +'<line x1="575" y1="205" x2="755" y2="385" stroke="'+C.amber+'" stroke-width="4"/>'
   +'<circle cx="'+qx+'" cy="'+qy+'" r="13" fill="'+C.red+'" stroke="#fff" stroke-width="2.5"/>'
   +txt(qx+34,qy-14,"Q",18,C.red)
   +txt(665,438,"Ic",15,C.mut)+txt(540,175,"Vc",15,C.mut)
   +txt(480,120,L("خط الحمل: من القطع إلى التشبع","load line: cutoff to saturation"),17,C.gold);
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
function ardWire(x1,y1,x2,y2,col){
 return '<path d="M'+x1+' '+y1+' C '+((x1+x2)/2)+' '+y1+', '+((x1+x2)/2)+' '+y2+', '+x2+' '+y2
  +'" fill="none" stroke="'+col+'" stroke-width="4" stroke-linecap="round"/>';
}
function ardCode(x,y,lines){
 var s='<g><rect x="'+x+'" y="'+y+'" width="300" height="'+(34+lines.length*27)
  +'" rx="14" fill="rgba(8,22,26,.92)" stroke="'+C.line+'" stroke-width="2"/>'
  +txt(x+16,y+24,"sketch.ino",14,C.mut,"start",700);
 lines.forEach(function(ln,i){
  s+='<text x="'+(x+16)+'" y="'+(y+56+i*27)+'" fill="'+C.acc
   +'" font-size="16" font-family="ui-monospace,Menlo,monospace" direction="ltr">'
   +esc(ln)+'</text>';});
 return s+'</g>';
}
function ardWave(x,y,w,h,duty,ph,label){
 var s='<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="rgba(8,22,26,.85)" stroke="'+C.line+'"/>'
  +txt(x+12,y+22,label,14,C.mut,"start",700);
 var top=y+36,bot=y+h-18,per=w/4,shift=(ph*60)%per,d="";
 for(var i=-1;i<5;i++){
  var x0=x+i*per+shift;
  d+="M"+x0+" "+bot+" L"+x0+" "+top+" L"+(x0+per*duty)+" "+top
    +" L"+(x0+per*duty)+" "+bot+" L"+(x0+per)+" "+bot+" ";
 }
 s+='<clipPath id="ardw'+x+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12"/></clipPath>'
  +'<path d="'+d+'" fill="none" stroke="'+C.gold+'" stroke-width="3.5" clip-path="url(#ardw'+x+')"/></g>';
 return s;
}
function sceneArduino(kind,d,p,q,ph){
 var s=benchFloor(520),i;
 if(kind==="freearduino"){
  /* the whole wired bench: board, breadboard, sensor, LED, servo,
     motor wheel spinning with the PWM the student sets */
  s+=arduinoBoard(90,300,330,200,ph)
   +'<rect x="470" y="330" width="300" height="150" rx="14" fill="#e8f4ee" stroke="'+C.metal+'" stroke-width="3"/>';
  for(i=0;i<10;i++)for(var j=0;j<4;j++)
   s+='<circle cx="'+(495+i*28)+'" cy="'+(355+j*32)+'" r="4" fill="#9db8ad"/>';
  s+=ardWire(300,330,540,355,C.red)+ardWire(340,330,600,355,C.gold)
   +ardWire(380,330,660,355,C.blue)+ardWire(150,330,500,451,"#3d4650")
   +'<circle cx="540" cy="302" r="'+(15+21*q)+'" fill="'+C.red+'" opacity="'+(0.3+0.7*q)+'"/>'
   +'<circle cx="540" cy="302" r="14" fill="none" stroke="'+C.red+'" stroke-width="3.5"/>'
   +txt(540,352,"LED",15,C.red)
   +'<rect x="648" y="356" width="96" height="62" rx="10" fill="#274b52" stroke="'+C.acc+'" stroke-width="3"/>'
   +arrow(696,356,696+78*Math.sin((-70+140*q)*Math.PI/180),356-78*Math.cos((-70+140*q)*Math.PI/180),C.amber,9)
   +txt(696,442,"servo · D10",15,C.mut)
   +'<rect x="800" y="280" width="86" height="58" rx="10" fill="'+C.surf+'" stroke="'+C.blue+'" stroke-width="3"/>'
   +'<circle cx="824" cy="309" r="16" fill="none" stroke="'+C.blue+'" stroke-width="5"/>'
   +'<circle cx="862" cy="309" r="16" fill="none" stroke="'+C.blue+'" stroke-width="5"/>';
  for(i=0;i<3;i++){var r=26+i*30+((ph*90)%30);
   s+='<path d="M892 '+(309-r*0.5)+' A'+r+' '+r+' 0 0 1 892 '+(309+r*0.5)+'" fill="none" stroke="'+C.acc+'" stroke-width="3.5" opacity="'+(0.9-i*0.25)+'"/>';}
  var wa=ph*(1+9*q);
  s+='<g transform="translate(250 205)"><circle r="72" fill="#18262b" stroke="'+C.metal+'" stroke-width="7"/>';
  for(i=0;i<6;i++){var a2=wa+i*Math.PI/3;
   s+='<line x1="0" y1="0" x2="'+(62*Math.cos(a2))+'" y2="'+(62*Math.sin(a2))+'" stroke="'+C.acc+'" stroke-width="6" stroke-linecap="round"/>';}
  s+='<circle r="15" fill="'+C.gold+'"/></g>'
   +txt(250,308,L("عجلة الروبوت","robot wheel"),16,C.mut)
   +ardCode(470,150,["analogWrite(9, "+Math.round(d._x||0)+"); // motor driver",
     "digitalWrite(13, HIGH); // LED","arm.write(angle); // servo D10"])
   +txt(255,478,"Uno · A0 · D9 driver · D10 servo · D13 LED",16,C.mut);
  return s;
 }
 if(kind==="robot"||kind==="linefollow"){
  var off=kind==="linefollow"?(p-0.5)*260:Math.sin(ph*0.9)*90;
  var turn=(kind==="robot"?(p-0.5)*1.2:-(p-0.5)*0.9);
  var cx=480+off,cy=330;
  s+='<path d="M120 500 C340 350 620 520 850 300" fill="none" stroke="#e8f4ee" stroke-width="30"/>'
   +'<path d="M120 500 C340 350 620 520 850 300" fill="none" stroke="#223" stroke-width="7" stroke-dasharray="16 14"/>'
   +'<g transform="translate('+cx+' '+cy+') rotate('+(turn*40)+')">'
   +'<rect x="-110" y="-76" width="220" height="152" rx="24" fill="#073b3f" stroke="'+C.acc+'" stroke-width="4"/>';
  [[-82,-86],[82,-86],[-82,86],[82,86]].forEach(function(wp,wi){
   var spd=kind==="robot"?(wi%2?0.4+p:1.4-p):1;
   var a3=ph*4*spd;
   s+='<g transform="translate('+wp[0]+' '+wp[1]+')"><circle r="36" fill="#18262b" stroke="'+C.metal+'" stroke-width="6"/>'
    +'<line x1="'+(-30*Math.cos(a3))+'" y1="'+(-30*Math.sin(a3))+'" x2="'+(30*Math.cos(a3))+'" y2="'+(30*Math.sin(a3))+'" stroke="'+C.acc+'" stroke-width="5" stroke-linecap="round"/>'
    +'<line x1="'+(-30*Math.cos(a3+1.57))+'" y1="'+(-30*Math.sin(a3+1.57))+'" x2="'+(30*Math.cos(a3+1.57))+'" y2="'+(30*Math.sin(a3+1.57))+'" stroke="'+C.acc+'" stroke-width="5" stroke-linecap="round"/></g>';});
  s+='<circle cx="-40" cy="60" r="13" fill="'+(kind==="linefollow"&&p<0.45?C.gold:C.red)+'"/><circle cx="40" cy="60" r="13" fill="'+(kind==="linefollow"&&p>0.55?C.gold:C.red)+'"/>'
   +'<rect x="-52" y="-34" width="104" height="58" rx="8" fill="#12262a" stroke="'+C.mut+'"/>'
   +txt(0,2,"ATmega328P",14,"#dff")
   +txt(0,-52,"Arduino",17,C.ink)+'</g>';
  if(kind==="robot"){
   var diff=d._x||0,vl=Math.round(128-diff*1.275),vr=Math.round(128+diff*1.275);
   s+=arrow(cx-150,cy+130,cx-150,cy+130-(40+90*(1-p)),C.blue,7)
     +arrow(cx+150,cy+130,cx+150,cy+130-(40+90*p),C.gold,7)
     +txt(cx-150,cy+158,"D5 driver · "+vl,16,C.blue)+txt(cx+150,cy+158,"D6 driver · "+vr,16,C.gold);
  }else{
   s+=arrow(cx,cy-150,cx-(p-0.5)*220,cy-150,C.amber,8)
     +txt(cx,cy-172,L("تصحيح Kp·error","correction Kp·error"),16,C.amber)
     +txt(480,492,L("حساسان تحت الهيكل يقرآن الخط","two sensors under the chassis read the line"),16,C.mut);
  }
  return s;
 }
 if(kind==="ultrasonic"){
  var dist=170+430*p,obsX=600+dist*0.42;
  s+=arduinoBoard(90,290,300,190,ph)
   +ardWire(360,330,470,320,C.gold)+ardWire(360,380,470,360,C.blue)
   +'<rect x="470" y="280" width="126" height="92" rx="14" fill="'+C.surf+'" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<circle cx="506" cy="326" r="25" fill="none" stroke="'+C.blue+'" stroke-width="6"/>'
   +'<circle cx="560" cy="326" r="25" fill="none" stroke="'+C.blue+'" stroke-width="6"/>'
   +txt(533,398,"HC-SR04 · Trig D7 · Echo D8",15,C.blue)
   +'<rect x="'+obsX+'" y="215" width="36" height="265" rx="6" fill="'+C.metal+'"/>'
   +txt(obsX+18,200,L("العائق","obstacle"),16,C.ink);
  for(i=0;i<4;i++){var r2=42+i*56+((ph*120)%56);
   if(596+r2<obsX+30)
    s+='<path d="M596 '+(326-r2*0.52)+' A'+r2+' '+r2+' 0 0 1 596 '+(326+r2*0.52)+'" fill="none" stroke="'+C.acc+'" stroke-width="4" opacity="'+(1-i*0.18)+'"/>';}
  s+='<line x1="596" y1="500" x2="'+obsX+'" y2="500" stroke="'+C.amber+'" stroke-width="3"/>'
   +'<line x1="596" y1="490" x2="596" y2="510" stroke="'+C.amber+'" stroke-width="3"/>'
   +'<line x1="'+obsX+'" y1="490" x2="'+obsX+'" y2="510" stroke="'+C.amber+'" stroke-width="3"/>'
   +txt((596+obsX)/2,486,"d = "+Math.round(d._x||0)+" cm",17,C.amber)
   +ardCode(90,150,["digitalWrite(7, HIGH); // Trig","t = pulseIn(8, HIGH); // Echo","d = t / 58;"]);
  return s;
 }
 if(kind==="serial"){
  s+=arduinoBoard(90,300,320,190,ph)
   +ardWire(410,360,500,360,C.acc)
   +'<rect x="500" y="160" width="390" height="330" rx="16" fill="#08161a" stroke="'+C.line+'" stroke-width="3"/>'
   +txt(695,196,"Serial Monitor · 9600 baud",17,C.mut);
  var digs=Math.round(d._x||0);
  for(i=0;i<6;i++){
   var val=String(Math.round(123456*Math.pow(10,digs-6))+i*7).slice(-Math.max(1,digs));
   s+='<text x="532" y="'+(242+i*40)+'" fill="'+C.acc+'" font-size="20" font-family="ui-monospace,Menlo,monospace" direction="ltr">value = '
    +(digs?val:"")+'<tspan fill="'+C.amber+'">\\r\\n</tspan></text>';
  }
  s+='<rect x="532" y="468" width="14" height="22" fill="'+(Math.sin(ph*5)>0?C.acc:"transparent")+'"/>'
   +txt(700,520,L("بايتان مخفيان في نهاية كل سطر","two hidden bytes end every line"),16,C.amber);
  return s;
 }
 if(kind==="servo"){
  var ang=(-90+180*q)*Math.PI/180;
  s+=arduinoBoard(90,300,320,185,ph)
   +ardWire(410,340,560,340,C.gold)
   +'<rect x="560" y="310" width="160" height="112" rx="16" fill="#274b52" stroke="'+C.acc+'" stroke-width="4"/>'
   +'<circle cx="640" cy="310" r="32" fill="'+C.surf+'" stroke="'+C.ink+'" stroke-width="3"/>'
   +'<path d="M500 310 A140 140 0 0 1 780 310" fill="none" stroke="'+C.line+'" stroke-width="3" stroke-dasharray="6 7"/>'
   +arrow(640,310,640+195*Math.sin(ang),310-195*Math.cos(ang),C.amber,11)
   +'<circle cx="'+(640+195*Math.sin(ang))+'" cy="'+(310-195*Math.cos(ang))+'" r="18" fill="'+C.gold+'"/>'
   +txt(640,458,"servo · "+Math.round(180*q)+"°",17,C.mut)
   +ardWave(560,150,330,92,0.06+0.2*p,ph,L("نبضة D9: ","D9 pulse: ")+Math.round(d._x||1500)+" µs / 20 ms")
   +ardCode(90,150,["#include <Servo.h>","arm.attach(9);","arm.write(angle);"]);
  return s;
 }
 if(kind==="baud"||kind==="i2c"||kind==="eeprom"||kind==="battery"||kind==="interrupt"||kind==="rssi"){
  s+=arduinoBoard(90,300,320,195,ph);
  if(kind==="baud"){
   var bytes=Math.max(1,Math.round(d._x||10)),bits="";
   for(i=0;i<28;i++)bits+=((i*7+bytes)%3===0?"0":"1");
   s+=ardWire(410,360,520,360,C.acc)
    +'<rect x="520" y="205" width="390" height="250" rx="16" fill="#08161a" stroke="'+C.line+'" stroke-width="3"/>'
    +txt(715,242,L("خط TX عند 9600 baud","TX line at 9600 baud"),17,C.mut)
    +ardWave(545,262,340,92,0.62,ph,L("بت بداية + 8 بيانات + بت نهاية","start + 8 data + stop"))
    +'<text x="545" y="402" fill="'+C.acc+'" font-size="19" font-family="ui-monospace,Menlo,monospace" direction="ltr">'+bits+'</text>'
    +txt(715,438,bytes+L(" بايت = "," bytes = ")+(bytes*10)+L(" بت على الخط"," bits on the wire"),17,C.amber)
    +ardCode(90,150,["Serial.begin(9600);","t0 = micros();","Serial.write(buf, n);"]);
  }else if(kind==="i2c"){
   s+=ardWire(410,335,560,320,C.gold)+ardWire(410,390,560,380,C.blue)
    +'<rect x="560" y="270" width="190" height="150" rx="16" fill="'+C.surf+'" stroke="'+C.blue+'" stroke-width="4"/>'
    +txt(655,335,L("حساس I2C","I2C sensor"),19,C.blue)+txt(655,368,"0x68",17,C.mut)
    +resistorSymbol(440,252,"4.7k")+resistorSymbol(610,252,"4.7k")
    +txt(560,218,"SDA · SCL "+L("مرفوعان إلى","pulled up to")+" 5V",17,C.ink)
    +ardWave(560,150,330,80,0.5,ph,"SCL "+Math.round(d._x||100)+" kHz")
    +ardCode(90,150,["Wire.begin();","Wire.requestFrom(0x68, 32);","while (Wire.available()) read();"]);
  }else if(kind==="eeprom"){
   s+='<rect x="520" y="205" width="390" height="255" rx="16" fill="#08161a" stroke="'+C.line+'" stroke-width="3"/>'
    +txt(715,242,"EEPROM · 1024 "+L("خلية","cells"),17,C.mut);
   for(i=0;i<48;i++){
    var worn=i<Math.round(48*(1-q)),cx3=552+(i%12)*30,cy3=272+Math.floor(i/12)*42;
    s+='<rect x="'+cx3+'" y="'+cy3+'" width="22" height="30" rx="4" fill="'+(worn?C.red:"rgba(47,212,167,.35)")+'" opacity="'+(worn?0.55+0.45*q:0.8)+'"/>';
   }
   s+=txt(715,462,L("الخلايا الحمراء تقترب من حد الدورات","red cells near the cycle limit"),16,C.amber)
    +ardCode(90,150,["#include <EEPROM.h>","EEPROM.update(addr, val);","addr = (addr + 1) % 1024;"]);
  }else if(kind==="battery"){
   var lvl=0.15+0.8*q;
   s+=ardWire(410,370,520,370,C.red)
    +'<rect x="520" y="270" width="330" height="150" rx="20" fill="none" stroke="'+C.acc+'" stroke-width="5"/>'
    +'<rect x="850" y="315" width="26" height="60" rx="8" fill="'+C.acc+'"/>'
    +'<rect x="532" y="282" width="'+(306*lvl)+'" height="126" rx="14" fill="'+(lvl>0.4?C.acc:C.red)+'" opacity=".8"/>'
    +txt(685,352,L("عمر نسبي","relative life"),24,lvl>0.45?"#08161a":C.ink)
    +txt(685,462,L("السحب الأعلى يفرّغ أسرع","higher draw drains faster"),17,C.mut)
    +heatArrows(560,250,3,ph,C.amber)
    +ardCode(90,150,["// measure current draw","sleep_enable();","power_down(SLEEP_8S);"]);
  }else if(kind==="interrupt"){
   var bounce="M505 400 ";
   for(i=0;i<=40;i++){
    var u=i/40,yy=(u<0.18||u>0.82)?400:(Math.sin(u*70+ph*6)>0?300:392);
    bounce+="L"+(505+u*195)+" "+yy+" ";
   }
   s+=ardWire(410,360,760,320,C.gold)
    +'<rect x="710" y="255" width="120" height="120" rx="18" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
    +'<circle cx="770" cy="315" r="'+(30+8*Math.sin(ph*7))+'" fill="'+C.red+'"/>'
    +txt(770,415,"D2 · INT0",17,C.red)
    +'<path d="'+bounce+'" fill="none" stroke="'+C.amber+'" stroke-width="4"/>'
    +txt(715,462,L("ارتداد المفتاح: ضغطة واحدة عدّات كثيرة","switch bounce: one press, many counts"),16,C.amber)
    +ardCode(90,150,["attachInterrupt(0, onPress, FALLING);","volatile long last = 0;","if (millis()-last > 50) count++;"]);
  }else{
   var dist2=100+260*p;
   s+=ardWire(410,350,500,330,C.blue)
    +'<rect x="470" y="285" width="70" height="95" rx="12" fill="'+C.surf+'" stroke="'+C.blue+'" stroke-width="4"/>'
    +txt(505,405,"RF",17,C.blue);
   for(i=0;i<4;i++){var r3=45+i*62+((ph*90)%62);
    s+='<path d="M545 '+(332-r3*0.55)+' A'+r3+' '+r3+' 0 0 1 545 '+(332+r3*0.55)+'" fill="none" stroke="'+C.acc+'" stroke-width="4" opacity="'+(0.95-i*0.2)+'"/>';}
   s+='<rect x="'+(470+dist2)+'" y="270" width="86" height="125" rx="14" fill="#274b52" stroke="'+C.acc+'" stroke-width="4"/>'
    +txt(513+dist2,340,L("مستقبل","receiver"),16,C.acc)
    +'<line x1="540" y1="470" x2="'+(513+dist2)+'" y2="470" stroke="'+C.amber+'" stroke-width="3"/>'
    +txt((540+513+dist2)/2,456,"d = "+(d._x||1)+" m",17,C.amber)
    +ardCode(90,150,["int rssi = radio.getRSSI();","Serial.print(rssi);","Serial.println(\" dBm\");"]);
  }
  return s;
 }
 /* board family with its own wiring and code per kind */
 s+=arduinoBoard(150,300,430,215,ph);
 if(kind==="blink"||kind==="led"||kind==="pwmled"){
  var on=kind==="blink"?(Math.sin(ph*(2+4*p))>0?1:0.06):0.12+0.88*q;
  s+=ardWire(520,340,700,320,C.red)+ardWire(520,470,700,360,"#3d4650")
   +'<circle cx="730" cy="322" r="'+(28+44*on)+'" fill="'+C.red+'" opacity="'+(0.3+0.7*on)+'"/>'
   +'<circle cx="730" cy="322" r="24" fill="none" stroke="'+C.red+'" stroke-width="4"/>'
   +txt(730,408,kind==="led"?"LED · bench supply":kind==="pwmled"?"LED · D9 PWM":"LED · D13",17,C.red)
   +resistorSymbol(610,452,"220Ω");
  if(kind==="blink")
   s+=ardWave(600,150,330,92,0.5,ph,L("موجة الوميض: T = 2·delay","blink wave: T = 2·delay"))
    +ardCode(120,150,["pinMode(13, OUTPUT);","digitalWrite(13, HIGH);","delay("+Math.round(d._x||0)+");"]);
  else if(kind==="pwmled")
   s+=ardWave(600,150,330,92,Math.max(0.03,p),ph,L("موجة PWM: الدورة هي السطوع","PWM wave: duty is brightness"))
    +ardCode(120,150,["pinMode(9, OUTPUT);","analogWrite(9, "+Math.round(d._x||0)+");"]);
  else
   s+=ardCode(120,150,["// bench supply sweep","I = (V - Vf) / 220;"])
    +txt(765,210,"Vf ≈ 2 V · R = 220 Ω",18,C.amber);
 }else if(kind==="button"){
  var pressed=Math.sin(ph*2.2)>0.2;
  s+=ardWire(520,340,760,300,C.gold)
   +'<rect x="710" y="255" width="120" height="120" rx="18" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
   +'<circle cx="770" cy="315" r="'+(pressed?30:40)+'" fill="'+(pressed?C.acc:C.red)+'"/>'
   +txt(770,415,pressed?"D2 = LOW":"D2 = HIGH",18,pressed?C.acc:C.red)
   +resistorSymbol(600,452,"Rpull")
   +txt(600,205,"5V ── Rpull ── D2 ── button ── GND",19,C.ink)
   +ardCode(120,150,["pinMode(2, INPUT); // external pull-up","int b = digitalRead(2); // LOW pressed"]);
 }else if(kind==="pot"||kind==="ldr"){
  if(kind==="pot"){
   var a4=(-2.35+4.7*p);
   s+=ardWire(520,350,720,330,C.gold)
    +'<circle cx="790" cy="330" r="76" fill="'+C.surf+'" stroke="'+C.acc+'" stroke-width="4"/>'
    +arrow(790,330,790+60*Math.cos(a4),330+60*Math.sin(a4),C.gold,9)
    +txt(790,442,"potentiometer · A0",16,C.mut)
    +ardCode(120,150,["int raw = analogRead(A0);","angle = map(raw,0,1023,0,180);"]);
  }else{
   s+='<circle cx="790" cy="225" r="'+(30+44*p)+'" fill="'+C.gold+'"/>';
   for(i=0;i<8;i++){var a5=i*Math.PI/4+ph*0.4;
    s+='<line x1="'+(790+(44+44*p)*Math.cos(a5))+'" y1="'+(225+(44+44*p)*Math.sin(a5))
     +'" x2="'+(790+(62+44*p)*Math.cos(a5))+'" y2="'+(225+(62+44*p)*Math.sin(a5))
     +'" stroke="'+C.gold+'" stroke-width="5" stroke-linecap="round"/>';}
   s+=ardWire(520,350,700,420,C.gold)
    +resistorSymbol(700,452,"LDR")
    +txt(790,442,"LDR divider · A1",16,C.mut)
    +ardCode(120,150,["int light = analogRead(A1);","if (light < 400) lampOn();"]);
  }
  /* ADC bar: counts fill with the reading */
  s+='<rect x="600" y="478" width="330" height="20" rx="10" fill="rgba(8,22,26,.85)" stroke="'+C.line+'"/>'
   +'<rect x="602" y="480" width="'+(326*q)+'" height="16" rx="8" fill="'+C.acc+'"/>'
   +txt(765,470,"ADC 0 ─────── 1023",15,C.mut);
 }else{
  /* board lesson: ADC staircase, pin map */
  s+='<g>';
  for(i=0;i<10;i++){
   var bh=26+i*24,lit=q*10>i;
   s+='<rect x="'+(625+i*30)+'" y="'+(470-bh)+'" width="24" height="'+bh+'" rx="4" fill="'
    +(lit?C.acc:"rgba(140,210,198,.18)")+'"/>';
  }
  s+='</g>'+txt(775,498,"ADC: 0 ─────── 1023 counts",16,C.mut)
   +txt(365,282,"D13 · D9 PWM · A0 A1 A2",18,C.mut)
   +ardWire(520,380,625,430,C.gold)
   +ardCode(120,150,["pinMode(13, OUTPUT);","int v = analogRead(A0);","Serial.println(v);"]);
 }
 return s;
}
/* ===== Serway apparatus art (Arena round, 2026-12-15) =====
   A mechanics and electromagnetism lab, not flat icons on a void:
   brushed steel, wood grain, glass tanks, copper coils, water,
   field lines, strobe ghosts, free-body vectors and energy bars.
   Motion carries the physics: strobe spacing grows under
   acceleration, the pendulum period comes from its length, charge
   flow follows current, molecules follow temperature, and the
   set-up fault is visible on the apparatus before it is fixed. */
function swDefs(){
 return '<defs>'
  +'<linearGradient id="swBg" x1="0" y1="0" x2="0" y2="1">'
  +'<stop offset="0" stop-color="#0d2733"/><stop offset=".6" stop-color="#0a1c26"/>'
  +'<stop offset="1" stop-color="#07141c"/></linearGradient>'
  +'<radialGradient id="swGlow" cx=".5" cy=".44" r=".58">'
  +'<stop offset="0" stop-color="#2fd4a7" stop-opacity=".17"/>'
  +'<stop offset=".55" stop-color="#2fd4a7" stop-opacity=".05"/>'
  +'<stop offset="1" stop-color="#2fd4a7" stop-opacity="0"/></radialGradient>'
  +'<linearGradient id="swSteel" x1="0" y1="0" x2="0" y2="1">'
  +'<stop offset="0" stop-color="#c7d8de"/><stop offset=".35" stop-color="#7d99a3"/>'
  +'<stop offset=".72" stop-color="#49636e"/><stop offset="1" stop-color="#2c454f"/></linearGradient>'
  +'<linearGradient id="swSteelV" x1="0" y1="0" x2="1" y2="0">'
  +'<stop offset="0" stop-color="#49636e"/><stop offset=".38" stop-color="#c7d8de"/>'
  +'<stop offset=".65" stop-color="#7d99a3"/><stop offset="1" stop-color="#2c454f"/></linearGradient>'
  +'<linearGradient id="swWood" x1="0" y1="0" x2="0" y2="1">'
  +'<stop offset="0" stop-color="#c98a4b"/><stop offset=".5" stop-color="#9a6130"/>'
  +'<stop offset="1" stop-color="#6e421e"/></linearGradient>'
  +'<linearGradient id="swCopper" x1="0" y1="0" x2="0" y2="1">'
  +'<stop offset="0" stop-color="#ffd9a0"/><stop offset=".45" stop-color="#e8a33d"/>'
  +'<stop offset="1" stop-color="#9a5a1e"/></linearGradient>'
  +'<linearGradient id="swGlass" x1="0" y1="0" x2="1" y2="0">'
  +'<stop offset="0" stop-color="#bfe6ff" stop-opacity=".14"/>'
  +'<stop offset=".35" stop-color="#dff4ff" stop-opacity=".42"/>'
  +'<stop offset=".62" stop-color="#8fd3ff" stop-opacity=".22"/>'
  +'<stop offset="1" stop-color="#bfe6ff" stop-opacity=".12"/></linearGradient>'
  +'<linearGradient id="swWater" x1="0" y1="0" x2="0" y2="1">'
  +'<stop offset="0" stop-color="#4db8e8" stop-opacity=".72"/>'
  +'<stop offset="1" stop-color="#14507e" stop-opacity=".88"/></linearGradient>'
  +'<linearGradient id="swBench" x1="0" y1="0" x2="0" y2="1">'
  +'<stop offset="0" stop-color="#21444e"/><stop offset=".16" stop-color="#17323c"/>'
  +'<stop offset="1" stop-color="#0a1c22"/></linearGradient>'
  +'<radialGradient id="swBall" cx=".36" cy=".3" r=".75">'
  +'<stop offset="0" stop-color="#ffe1ae"/><stop offset=".45" stop-color="#e8a33d"/>'
  +'<stop offset="1" stop-color="#8a4b22"/></radialGradient>'
  +'<radialGradient id="swRedBall" cx=".36" cy=".3" r=".75">'
  +'<stop offset="0" stop-color="#ffc4b8"/><stop offset=".45" stop-color="#ff7a6b"/>'
  +'<stop offset="1" stop-color="#8f2f26"/></radialGradient>'
  +'<linearGradient id="swHot" x1="0" y1="0" x2="0" y2="1">'
  +'<stop offset="0" stop-color="#ffb36b"/><stop offset="1" stop-color="#c1442e"/></linearGradient>'
  +'</defs>';
}
function swBack(){
 var s='<rect x="0" y="118" width="960" height="482" fill="url(#swBg)"/>'
  +'<rect x="0" y="118" width="960" height="482" fill="url(#swGlow)"/>';
 for(var i=0;i<12;i++)
  s+='<line x1="'+(60+i*76)+'" y1="132" x2="'+(60+i*76)+'" y2="500" stroke="#ffffff" stroke-opacity=".033"/>';
 for(var j=0;j<5;j++)
  s+='<line x1="36" y1="'+(190+j*76)+'" x2="924" y2="'+(190+j*76)+'" stroke="#ffffff" stroke-opacity=".028"/>';
 s+='<polygon points="36,500 924,500 960,600 0,600" fill="url(#swBench)"/>'
  +'<line x1="36" y1="500" x2="924" y2="500" stroke="#3d6b74" stroke-width="3"/>'
  +'<line x1="0" y1="600" x2="960" y2="600" stroke="#050e12" stroke-width="6"/>';
 return s;
}
function swShadow(x,y,rx){
 return '<ellipse cx="'+x+'" cy="'+(y||506)+'" rx="'+(rx||70)+'" ry="10" fill="#000000" opacity=".4"/>';
}
function swPlate(x,y,text,col){
 var w=Math.max(92,String(text).length*10.5+34);
 return '<g><rect x="'+(x-w/2)+'" y="'+(y-19)+'" width="'+w+'" height="38" rx="19" fill="rgba(8,22,26,.88)" stroke="'+(col||C.acc)+'" stroke-width="1.8"/>'
  +txt(x,y+7,text,19,col||C.acc,"middle",800)+'</g>';
}
function swTag(x,y,text,col){
 var w=Math.max(76,String(text).length*8.6+26);
 return '<g><rect x="'+(x-w/2)+'" y="'+(y-15)+'" width="'+w+'" height="30" rx="15" fill="rgba(8,22,26,.82)" stroke="rgba(140,210,198,.4)"/>'
  +txt(x,y+6,text,15,col||C.mut,"middle",700)+'</g>';
}
function swVec(x1,y1,x2,y2,col,w,label,lx,ly){
 var s='<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" stroke-width="'+((w||5)+8)+'" stroke-linecap="round" opacity=".16"/>'
  +arrow(x1,y1,x2,y2,col,w||5);
 if(label)s+=txt(lx!=null?lx:x2+18,ly!=null?ly:y2-10,label,19,col,"middle",800);
 return s;
}
function swRuler(x,y,w,label){
 var s='<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="30" rx="6" fill="url(#swSteel)" stroke="#20363d" stroke-width="2"/>';
 for(var i=0;i<=20;i++){
  var tx=x+12+(w-24)*i/20;
  s+='<line x1="'+tx+'" y1="'+y+'" x2="'+tx+'" y2="'+(y+(i%5===0?18:10))+'" stroke="#22363d" stroke-width="2"/>';
  if(i%5===0)s+=txt(tx,y+27,String(i*5),11,"#22363d","middle",700);
 }
 if(label)s+=txt(x+w/2,y-10,label,15,C.mut,"middle",700);
 return s+'</g>';
}
function swTrack(x,y,w,tilt){
 var s='<g transform="rotate('+(tilt||0)+' '+(x+w/2)+' '+y+')">'
  +swShadow(x+w/2,y+34,w/2)
  +'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="24" rx="9" fill="url(#swSteel)" stroke="#20363d" stroke-width="2.5"/>'
  +'<rect x="'+x+'" y="'+(y+24)+'" width="'+w+'" height="10" rx="5" fill="#17323c"/>';
 for(var i=0;i<18;i++)
  s+='<circle cx="'+(x+24+i*(w-48)/17)+'" cy="'+(y+12)+'" r="3.2" fill="#10262c" stroke="#49636e"/>';
 s+='<rect x="'+(x+18)+'" y="'+(y+34)+'" width="18" height="30" fill="#2c454f"/>'
  +'<rect x="'+(x+w-36)+'" y="'+(y+34)+'" width="18" height="30" fill="#2c454f"/></g>';
 return s;
}
function swGlider(x,y,label,col){
 return '<g>'+swShadow(x+58,y+76,66)
  +'<rect x="'+x+'" y="'+y+'" width="116" height="58" rx="14" fill="'+(col||"#147a5e")+'" stroke="#7dffc4" stroke-width="2.5"/>'
  +'<rect x="'+(x+10)+'" y="'+(y+9)+'" width="96" height="16" rx="8" fill="#ffffff" opacity=".18"/>'
  +'<rect x="'+(x+48)+'" y="'+(y-34)+'" width="20" height="34" rx="5" fill="url(#swSteel)" stroke="#20363d" stroke-width="2"/>'
  +txt(x+58,y+39,label||"m",20,"#ffffff","middle",800)+'</g>';
}
function swBlock(x,y,w,h,label,fill){
 return '<g>'+swShadow(x+w/2,y+h+8,w/2)
  +'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="'+(fill||"url(#swWood)")+'" stroke="#e8a33d" stroke-width="2.5"/>'
  +'<rect x="'+(x+9)+'" y="'+(y+8)+'" width="'+(w-18)+'" height="13" rx="7" fill="#ffffff" opacity=".16"/>'
  +(label?txt(x+w/2,y+h/2+7,label,19,"#fff7e8","middle",800):"")+'</g>';
}
function swMass(x,y,w,label){
 return '<g><path d="M'+(x+8)+' '+(y+44)+' L'+(x+18)+' '+y+' H'+(x+w-18)+' L'+(x+w-8)+' '+(y+44)+' Z" fill="url(#swSteel)" stroke="#20363d" stroke-width="2.5"/>'
  +'<circle cx="'+(x+w/2)+'" cy="'+(y-8)+'" r="10" fill="none" stroke="#c7d8de" stroke-width="5"/>'
  +txt(x+w/2,y+31,label||"m",17,"#10262c","middle",800)+'</g>';
}
function swPulley(x,y,r){
 var s='<g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#17323c" stroke="url(#swSteel)" stroke-width="7"/>'
  +'<circle cx="'+x+'" cy="'+y+'" r="'+(r*0.55)+'" fill="none" stroke="#49636e" stroke-width="3" stroke-dasharray="5 6"/>'
  +'<circle cx="'+x+'" cy="'+y+'" r="7" fill="#c7d8de"/>';
 for(var i=0;i<4;i++){
  var a=i*Math.PI/2+0.5;
  s+='<line x1="'+x+'" y1="'+y+'" x2="'+(x+(r-8)*Math.cos(a))+'" y2="'+(y+(r-8)*Math.sin(a))+'" stroke="#7d99a3" stroke-width="4"/>';
 }
 return s+'</g>';
}
function swGauge2(cx,cy,r,frac,label,col){
 var a=Math.PI*(0.82+1.36*clamp(frac,0,1)),s='<g>'+swShadow(cx,cy+r+24,r)
  +'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#f2f6f3" stroke="url(#swSteel)" stroke-width="7"/>';
 for(var i=0;i<=10;i++){
  var ta=Math.PI*(0.82+1.36*i/10),maj=i%5===0;
  s+='<line x1="'+(cx+(r-(maj?17:11))*Math.cos(ta))+'" y1="'+(cy+(r-(maj?17:11))*Math.sin(ta))
   +'" x2="'+(cx+(r-5)*Math.cos(ta))+'" y2="'+(cy+(r-5)*Math.sin(ta))+'" stroke="#33565e" stroke-width="'+(maj?3:2)+'"/>';
 }
 s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+(r-20)*Math.cos(a))+'" y2="'+(cy+(r-20)*Math.sin(a))
  +'" stroke="'+(col||C.red)+'" stroke-width="5" stroke-linecap="round"/>'
  +'<circle cx="'+cx+'" cy="'+cy+'" r="8" fill="#17323c"/>'
  +txt(cx,cy+r+30,label||"",16,C.mut,"middle",700)+'</g>';
 return s;
}
function swTank(x,y,w,h,level){
 var wy=y+h*(1-level);
 return '<g>'+swShadow(x+w/2,y+h+10,w/2)
  +'<path d="M'+x+' '+y+' L'+(x+16)+' '+(y+h)+' H'+(x+w-16)+' L'+(x+w)+' '+y+'" fill="url(#swGlass)" stroke="#8fd3ff" stroke-width="3.5"/>'
  +'<path d="M'+(x+7)+' '+wy+' Q'+(x+w*0.3)+' '+(wy-9)+' '+(x+w*0.52)+' '+wy+' T'+(x+w-7)+' '+wy
  +' L'+(x+w-16)+' '+(y+h)+' H'+(x+16)+' Z" fill="url(#swWater)"/>'
  +'<line x1="'+(x+18)+'" y1="'+(y+16)+'" x2="'+(x+30)+'" y2="'+(y+h-18)+'" stroke="#ffffff" stroke-width="7" opacity=".2" stroke-linecap="round"/></g>';
}
function swBubbles(x,y,w,h,ph,n,speed){
 var s="";
 for(var i=0;i<(n||12);i++){
  var u=((i*0.618+ph*(speed||0.08)*(0.7+(i%3)*0.25))%1+1)%1;
  var bx=x+((i*0.618034)%1)*w,by=y+h-u*h;
  s+='<circle cx="'+bx+'" cy="'+by+'" r="'+(2.5+(i%3)*1.4)+'" fill="#dff4ff" opacity="'+(0.25+0.55*u)+'"/>';
 }
 return s;
}
function swMolecules(x,y,w,h,ph,speed,n,col){
 var s="";
 for(var i=0;i<(n||22);i++){
  var seed=(i*0.618034)%1,seed2=(i*0.754877)%1;
  var px=x+(((seed+ph*0.035*(0.35+speed)*(i%2?1:-0.72))%1)+1)%1*w;
  var py=y+(((seed2+ph*0.027*(0.35+speed)*(i%3?1:-1))%1)+1)%1*h;
  s+='<circle cx="'+px+'" cy="'+py+'" r="'+(3+(i%3))+'" fill="'+(col||"#dff4ff")+'" opacity=".88"/>';
 }
 return s;
}
function swCoil(x,y,w,h,turns,col){
 var s="";
 for(var i=0;i<turns;i++){
  var cx=x+w*(i+0.5)/turns;
  s+='<ellipse cx="'+cx+'" cy="'+y+'" rx="'+(w/turns*0.62)+'" ry="'+h+'" fill="none" stroke="'+(col||"url(#swCopper)")+'" stroke-width="7"/>'
   +'<ellipse cx="'+cx+'" cy="'+y+'" rx="'+(w/turns*0.62)+'" ry="'+h+'" fill="none" stroke="#fff2df" stroke-width="1.6" opacity=".55"/>';
 }
 return s;
}
function swField(cx,cy,w,h,n,col){
 var s="";
 for(var i=1;i<=n;i++){
  var rx=w*i/n,ry=h*Math.pow(i/n,0.72);
  s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="none" stroke="'+(col||C.blue)+'" stroke-width="2.4" opacity="'+(0.72-0.42*i/n)+'"/>';
 }
 s+=arrow(cx-w*0.72,cy-h*0.72,cx-w*0.52,cy-h*0.78,col||C.blue,3.5)
  +arrow(cx+w*0.52,cy+h*0.78,cx+w*0.72,cy+h*0.72,col||C.blue,3.5);
 return s;
}
function swBars(x,y,items){
 var s="";
 items.forEach(function(b,i){
  var bx=x+i*58,frac=clamp(b[1],0,1);
  s+='<rect x="'+bx+'" y="'+(y-104)+'" width="38" height="104" rx="9" fill="rgba(8,22,26,.72)" stroke="rgba(140,210,198,.4)"/>'
   +'<rect x="'+(bx+4)+'" y="'+(y-4-96*frac)+'" width="30" height="'+(96*frac)+'" rx="6" fill="'+b[2]+'" opacity=".92"/>'
   +txt(bx+19,y+24,b[0],15,C.ink,"middle",800);
 });
 return s;
}
function swWave(x,y,w,amp,cycles,ph,col,width){
 var pts="";
 for(var i=0;i<=90;i++){
  var u=i/90;
  pts+=(i?"L":"M")+(x+u*w)+" "+(y-amp*Math.sin(u*cycles*6.283+ph))+" ";
 }
 return '<path d="'+pts+'" fill="none" stroke="'+(col||C.acc)+'" stroke-width="'+((width||4)+7)+'" opacity=".14" stroke-linecap="round"/>'
  +'<path d="'+pts+'" fill="none" stroke="'+(col||C.acc)+'" stroke-width="'+(width||4)+'" stroke-linecap="round"/>';
}
function swFault(ready){
 if(ready)return "";
 return '<rect x="52" y="178" width="856" height="326" rx="24" fill="none" stroke="'+C.amber+'" stroke-width="3" stroke-dasharray="12 10" opacity=".85"/>'
  +swTag(480,532,L("خلل تجهيز باين على الجهاز","set-up fault visible on apparatus"),C.amber);
}
function sceneSerway(d,p,q,ph,ready){
 var key=d.u+"-"+d.l,x=(typeof d._x==="number")?d._x:d.set[0],y=(typeof d._y==="number")?d._y:q;
 var fault=!ready,i,s=swDefs()+swBack();
 var accents=["#6db3f2","#2fd4a7","#e8a33d","#7dff6b","#b388ff","#4dd0e1","#ffb36b","#ff8a7a","#6db3f2","#ffd166"];
 var acc=accents[d.u]||C.acc;
 if(key==="0-0"){
  var len=210+430*p;
  s+=swShadow(360,448,300)
   +'<rect x="110" y="356" width="'+len+'" height="42" rx="12" fill="url(#swWood)" stroke="#e8a33d" stroke-width="3"/>';
  for(i=0;i<5;i++)s+='<path d="M118 '+(366+i*7)+' Q'+(110+len/2)+' '+(362+i*8)+' '+(102+len)+' '+(367+i*7)+'" fill="none" stroke="#5e3517" stroke-width="2" opacity=".55"/>';
  s+=swVec(110,322,110+len,322,C.acc,4,"L",110+len/2,306)
   +swRuler(110,414,Math.max(240,len),L("مسطرة مترية","metre ruler"))
   +'<path d="M742 500 L792 408 L842 500 Z" fill="#17323c" stroke="#3d6b74" stroke-width="3"/>'
   +'<line x1="682" y1="408" x2="902" y2="408" stroke="url(#swSteel)" stroke-width="9" stroke-linecap="round"/>'
   +'<path d="M682 408 q34 42 68 0 M834 408 q34 42 68 0" fill="none" stroke="#c7d8de" stroke-width="5"/>'
   +swGauge2(792,292,62,q,L("الميزان","balance"),C.acc)
   +(fault?'<path d="M640 250 q34 18 68 0 M640 282 q34 18 68 0" fill="none" stroke="'+C.amber+'" stroke-width="4" stroke-linecap="round"/>'+swTag(674,222,L("تيار هوا","draught"),C.amber):"");
 }else if(key==="0-1"){
  var jaw=330+360*p;
  s+=swShadow(480,478,360)
   +'<rect x="120" y="300" width="720" height="52" rx="12" fill="url(#swSteel)" stroke="#20363d" stroke-width="3"/>';
  for(i=0;i<=28;i++)s+='<line x1="'+(148+i*24)+'" y1="300" x2="'+(148+i*24)+'" y2="'+(300+(i%5===0?30:17))+'" stroke="#22363d" stroke-width="2.6"/>';
  s+='<path d="M190 352 h42 v118 h-42 z" fill="url(#swSteelV)" stroke="#20363d" stroke-width="3"/>'
   +'<g transform="rotate('+(fault?7:0)+' '+(232+(jaw-232)/2)+' 414)"><rect x="232" y="392" width="'+Math.max(60,jaw-232)+'" height="44" rx="9" fill="url(#swWood)" stroke="#e8a33d" stroke-width="3"/></g>'
   +'<rect x="'+jaw+'" y="282" width="112" height="92" rx="14" fill="#17323c" stroke="'+C.acc+'" stroke-width="3.5"/>'
   +'<rect x="'+jaw+'" y="374" width="42" height="96" fill="url(#swSteelV)" stroke="#20363d" stroke-width="3"/>'
   +'<circle cx="'+(jaw+76)+'" cy="406" r="22" fill="none" stroke="url(#swCopper)" stroke-width="7"/>';
  for(i=0;i<=10;i++)s+='<line x1="'+(jaw+12+i*9)+'" y1="352" x2="'+(jaw+12+i*9)+'" y2="'+(352-(i%5===0?24:14))+'" stroke="'+C.gold+'" stroke-width="2.4"/>';
  s+=swTag(480,238,L("القدمة ذات الورنية","vernier caliper"),C.ink)
   +'<circle cx="792" cy="448" r="44" fill="rgba(8,22,26,.9)" stroke="'+C.gold+'" stroke-width="3"/>'
   +'<line x1="758" y1="448" x2="826" y2="448" stroke="'+C.gold+'" stroke-width="4"/>'
   +txt(792,506,L("خط التطابق","coincidence"),14,C.gold);
 }else if(key==="0-2"){
  var fx=110+330*p,fy=230,ox=250,oy=452;
  s+='<circle cx="480" cy="356" r="168" fill="#12262a" stroke="url(#swSteel)" stroke-width="8"/>'
   +'<circle cx="480" cy="356" r="132" fill="none" stroke="rgba(140,210,198,.35)" stroke-width="2" stroke-dasharray="5 8"/>';
  for(i=0;i<12;i++){var a=i*Math.PI/6;s+='<line x1="'+(480+146*Math.cos(a))+'" y1="'+(356+146*Math.sin(a))+'" x2="'+(480+164*Math.cos(a))+'" y2="'+(356+164*Math.sin(a))+'" stroke="#7d99a3" stroke-width="3"/>';}
  s+=swPulley(760,452,30)+swPulley(ox+fx,190,30)
   +'<line x1="'+(ox+fx)+'" y1="'+oy+'" x2="760" y2="452" stroke="#c7d8de" stroke-width="3"/>'
   +'<line x1="'+(ox+fx)+'" y1="'+(oy-fy)+'" x2="'+(ox+fx)+'" y2="190" stroke="#c7d8de" stroke-width="3"/>'
   +swVec(ox,oy,ox+fx,oy,C.acc,7,"Fx",ox+fx/2,oy+34)
   +swVec(ox+fx,oy,ox+fx,oy-fy,C.blue,6,"Fy",ox+fx+38,oy-fy/2)
   +swVec(ox,oy,ox+fx,oy-fy,C.amber,6,"R",ox+fx/2-34,oy-fy/2-18)
   +'<path d="M'+(ox+fx-34)+' '+oy+' v-34 h34" fill="none" stroke="'+(fault?C.amber:C.ink)+'" stroke-width="3.5"/>'
   +'<circle cx="'+ox+'" cy="'+oy+'" r="13" fill="url(#swSteel)" stroke="#20363d" stroke-width="3"/>'
   +swMass(724,486,72,"Fx")+swTag(480,196,L("طاولة قوى","force table"),C.ink);
 }else if(key==="0-3"){
  var ang=x*Math.PI/180,ox2=250,oy2=452,bx=ox2+390*Math.cos(ang),by=oy2-390*Math.sin(ang);
  s+='<circle cx="480" cy="356" r="170" fill="#12262a" stroke="url(#swSteel)" stroke-width="7"/>'
   +'<polygon points="'+ox2+','+oy2+' '+(ox2+420)+','+oy2+' '+(bx+170)+','+(by)+' '+bx+','+by+'" fill="rgba(232,163,61,.16)" stroke="rgba(232,163,61,.55)" stroke-width="2.5"/>'
   +swVec(ox2,oy2,ox2+420,oy2,C.acc,7,"A",ox2+448,oy2+6)
   +swVec(ox2,oy2,bx,by,C.blue,7,"B",bx+28,by-12)
   +'<path d="M'+(ox2+132)+' '+oy2+' A132 132 0 0 '+(ang>0?0:1)+' '+(ox2+132*Math.cos(ang))+' '+(oy2-132*Math.sin(ang))+'" fill="none" stroke="'+C.amber+'" stroke-width="4.5"/>'
   +txt(ox2+166,oy2-48,"θ",24,C.amber,"middle",800)
   +'<line x1="'+bx+'" y1="'+by+'" x2="'+bx+'" y2="'+oy2+'" stroke="'+C.mut+'" stroke-width="3" stroke-dasharray="7 8"/>'
   +swVec(ox2,oy2+38,bx,oy2+38,C.gold,5,L("مركبة موازية","parallel"),(ox2+bx)/2,oy2+70)
   +txt(690,252,"|A×B| = area",19,C.amber,"middle",800)
   +(fault?arrow(ox2,oy2,ox2+390*Math.cos(ang-0.16),oy2-390*Math.sin(ang-0.16),C.amber,4,"8 8"):"");
 }else if(key==="1-0"||key==="1-1"||key==="2-0"){
  var gx=key==="1-1"?150+560*q:key==="1-0"?150+560*p:230+180*p;
  s+=swTrack(90,438,760,fault?-1.6:0);
  if(key!=="2-0"){
   for(i=0;i<6;i++){
    var gu=i/5,gx2=key==="1-1"?150+560*gu*gu:150+560*gu;
    s+='<rect x="'+gx2+'" y="392" width="104" height="48" rx="13" fill="rgba(47,212,167,'+(0.08+0.1*gu)+')" stroke="rgba(125,255,196,.45)" stroke-width="2"/>';
   }
  }
  [250,480,710].forEach(function(px){
   s+='<line x1="'+px+'" y1="438" x2="'+px+'" y2="330" stroke="url(#swSteelV)" stroke-width="8"/>'
    +'<rect x="'+(px-24)+'" y="306" width="48" height="30" rx="9" fill="#17323c" stroke="'+C.acc+'" stroke-width="2.5"/>'
    +'<circle cx="'+px+'" cy="321" r="7" fill="'+C.red+'"/>';
  });
  s+=swGlider(gx,380,key==="2-0"?"m":"m",key==="2-0"?"#147a5e":"#176b8a");
  if(key==="1-0"){
   s+=swVec(gx+126,404,gx+246,404,C.acc,6,"v = const",gx+190,382)
    +swRuler(120,492,700,L("موضع x","position x"));
  }else if(key==="1-1"){
   s+='<line x1="'+(gx+116)+'" y1="404" x2="842" y2="404" stroke="#c7d8de" stroke-width="3.5"/>'
    +swPulley(842,404,30)+'<line x1="842" y1="434" x2="842" y2="478" stroke="#c7d8de" stroke-width="3.5"/>'
    +swMass(806,486,72,"M")+swVec(gx+126,356,gx+126+70+120*p,356,C.amber,6,"a",gx+190+60*p,338);
   for(i=0;i<9;i++){var du=i/8;s+='<circle cx="'+(150+620*du*du)+'" cy="352" r="5" fill="'+C.gold+'"/>';}
   s+=swTag(480,318,L("شريط توقيت: النقاط تتباعد","ticker tape: dots spread"),C.gold);
  }else{
   var fl=90+260*p;
   s+='<line x1="'+(gx+116)+'" y1="404" x2="842" y2="404" stroke="#c7d8de" stroke-width="3.5"/>'
    +swPulley(842,404,30)+'<line x1="842" y1="434" x2="842" y2="478" stroke="#c7d8de" stroke-width="3.5"/>'
    +swMass(806,486,72,"M")
    +swVec(gx+58,380,gx+58,292,C.blue,5,"N",gx+34,300)
    +swVec(gx+58,438,gx+58,486,C.red,5,"mg",gx+92,482)
    +swVec(gx+126,404,gx+126+fl,404,C.amber,7,"F",gx+150+fl/2,382)
    +swVec(gx+126,356,gx+126+50+170*q,356,C.acc,5,"a",gx+170+85*q,338);
  }
 }else if(key==="1-2"){
  var h=120+250*p,fall=((ph*0.42)%1+1)%1,by2=196+h*fall*fall;
  s+='<rect x="300" y="176" width="30" height="330" fill="url(#swSteelV)" stroke="#20363d" stroke-width="3"/>';
  for(i=0;i<=10;i++)s+='<line x1="330" y1="'+(196+i*30)+'" x2="'+(330+(i%5===0?42:24))+'" y2="'+(196+i*30)+'" stroke="#c7d8de" stroke-width="3"/>';
  s+='<line x1="330" y1="196" x2="590" y2="196" stroke="url(#swSteel)" stroke-width="10"/>'
   +'<rect x="442" y="178" width="56" height="34" rx="9" fill="#17323c" stroke="'+C.blue+'" stroke-width="3"/>'
   +txt(470,162,L("مغناطيس تحرير","release magnet"),15,C.blue);
  for(i=1;i<=4;i++){var gu2=i/5;s+='<circle cx="470" cy="'+(196+h*gu2*gu2)+'" r="24" fill="none" stroke="rgba(255,122,107,.5)" stroke-width="3" stroke-dasharray="5 7"/>';}
  s+='<circle cx="470" cy="'+by2+'" r="27" fill="url(#swRedBall)" stroke="#fff" stroke-width="2.5"/>'
   +'<line x1="360" y1="'+(196+h)+'" x2="590" y2="'+(196+h)+'" stroke="'+C.acc+'" stroke-width="3.5" stroke-dasharray="9 8"/>'
   +'<rect x="410" y="'+(196+h+8)+'" width="120" height="26" rx="9" fill="#17323c" stroke="'+C.acc+'" stroke-width="2.5"/>'
   +swVec(640,196,640,196+h,C.amber,5,"h",676,196+h/2)
   +swGauge2(790,330,68,fall,L("ساعة الإيقاف","stopwatch"),C.acc)
   +(fault?swTag(470,532,L("الساعة بدأت قبل التحرير","timer started before release"),C.amber):"");
 }else if(key==="1-3"){
  var range=190+520*Math.pow(x/18,2),apex=range*0.27,u=((ph*0.34)%1+1)%1;
  var px3=170+range*u,py3=452-4*apex*u*(1-u);
  s+='<line x1="90" y1="452" x2="900" y2="452" stroke="#3d6b74" stroke-width="5"/>';
  for(i=0;i<16;i++)s+='<line x1="'+(110+i*50)+'" y1="452" x2="'+(92+i*50)+'" y2="472" stroke="#33565e" stroke-width="3"/>';
  var pts="";
  for(i=0;i<=50;i++){var uu=i/50;pts+=(i?"L":"M")+(170+range*uu)+" "+(452-4*apex*uu*(1-uu))+" ";}
  s+='<path d="'+pts+'" fill="none" stroke="'+C.blue+'" stroke-width="4" stroke-dasharray="9 9"/>'
   +'<g transform="rotate(-45 170 452)"><rect x="112" y="424" width="118" height="42" rx="15" fill="url(#swSteel)" stroke="#20363d" stroke-width="3"/>'
   +'<rect x="214" y="432" width="34" height="26" rx="8" fill="#17323c"/></g>'
   +'<circle cx="170" cy="452" r="17" fill="url(#swSteel)" stroke="#20363d" stroke-width="3"/>'
   +txt(226,414,"45°",20,C.amber,"middle",800)
   +swVec(196,426,196+72,426-72,C.amber,6,"v",292,344)
   +swVec(196,426,268,426,C.acc,4,"vx",232,450)
   +swVec(268,426,268,354,C.blue,4,"vy",292,392)
   +'<circle cx="'+px3+'" cy="'+py3+'" r="20" fill="url(#swRedBall)" stroke="#fff" stroke-width="2.5"/>'
   +'<rect x="'+(170+range-42)+'" y="438" width="84" height="18" rx="8" fill="#17323c" stroke="'+C.acc+'" stroke-width="2.5"/>'
   +swVec(170,492,170+range,492,C.acc,4,"R",170+range/2,484)
   +(fault?'<path d="M170 452 L'+(170+range*0.82)+' '+(452-apex*0.72)+' L'+(170+range*0.82)+' 452" fill="none" stroke="'+C.amber+'" stroke-width="3" stroke-dasharray="8 8"/>':"");
 }else if(key==="2-1"){
  var push=70+190*p,sep=fault?34:0;
  s+=swTrack(80,438,800,0)
   +swGlider(252,380,"A","#147a5e")+swGlider(592,380,"B","#176b8a")
   +'<rect x="368" y="386" width="56" height="46" rx="10" fill="#17323c" stroke="'+C.acc+'" stroke-width="3"/>'
   +'<rect x="536" y="'+(386+sep)+'" width="56" height="46" rx="10" fill="#17323c" stroke="'+C.blue+'" stroke-width="3"/>'
   +'<line x1="424" y1="409" x2="536" y2="'+(409+sep)+'" stroke="'+(fault?C.amber:C.ink)+'" stroke-width="4" stroke-dasharray="'+(fault?"9 8":"2 7")+'"/>'
   +swVec(380,330,380+push*0.72,330,C.acc,7,"F_AB",350+push/2,310)
   +swVec(580,330,580-push*0.72,330,C.blue,7,"F_BA",610-push/2,310)
   +swPlate(480,238,"F_AB = −F_BA",C.amber)
   +swTag(480,486,L("حساسان متلامسان على محور واحد","two sensors in contact on one axis"),C.mut);
 }else if(key==="2-2"){
  var masses=1+Math.round(p*4);
  s+='<rect x="90" y="452" width="780" height="26" rx="8" fill="'+(fault?"#5e4630":"url(#swSteel)")+'" stroke="#20363d" stroke-width="3"/>';
  for(i=0;i<42;i++)s+='<circle cx="'+(112+i*18)+'" cy="'+(458+(i%3)*6)+'" r="2.6" fill="'+(fault?C.amber:"#33565e")+'" opacity=".8"/>';
  s+=swBlock(300,356,190,96,"m","url(#swWood)");
  for(i=0;i<masses;i++)s+=swMass(348,330-i*26,94,"");
  s+='<line x1="490" y1="404" x2="700" y2="404" stroke="#c7d8de" stroke-width="4"/>'
   +swPulley(716,404,30)+'<line x1="716" y1="434" x2="716" y2="472" stroke="#c7d8de" stroke-width="4"/>'
   +swMass(680,480,72,"")
   +swVec(326,356,326,280,C.blue,6,"N",298,310)
   +swVec(395,452,395,496,C.red,5,"mg",432,492)
   +swVec(490,404,640,404,C.acc,6,L("سحب","pull"),566,382)
   +swVec(300,424,300-(70+170*q),424,C.red,7,"fk",300-(70+170*q)/2,402)
   +(fault?swTag(480,238,L("سطح مترّب","dusty surface"),C.amber):swTag(480,238,L("سرعة ثابتة: السحب يساوي الاحتكاك","constant speed: pull equals friction"),C.mut));
 }else if(key==="2-3"){
  var imm=70+190*p;
  s+=swTank(250,218,380,282,0.68)
   +'<g transform="rotate('+(fault?5:0)+' 440 360)"><rect x="350" y="'+(470-imm-92)+'" width="180" height="150" rx="16" fill="url(#swWood)" stroke="#e8a33d" stroke-width="3.5"/>'
   +'<rect x="366" y="'+(486-imm-92)+'" width="148" height="18" rx="9" fill="#ffffff" opacity=".16"/></g>'
   +'<line x1="440" y1="'+(470-imm-92)+'" x2="440" y2="252" stroke="#c7d8de" stroke-width="4"/>'
   +swGauge2(440,210,40,1-q,"",C.acc)
   +swVec(570,452,570,452-(70+150*q),C.acc,7,"Fb",606,420-70*q)
   +swVec(310,300,310,430,C.red,6,"mg",276,372)
   +swBubbles(286,300,300,180,ph,14,0.07)
   +'<path d="M630 300 q54 22 54 78" fill="none" stroke="'+C.blue+'" stroke-width="6"/>'
   +'<path d="M646 404 h76 l-10 74 h-56 z" fill="url(#swGlass)" stroke="#8fd3ff" stroke-width="3"/>'
   +'<rect x="656" y="'+(452-70*q)+'" width="56" height="'+(20+70*q)+'" fill="url(#swWater)"/>'
   +swTag(684,506,L("ماء مزاح","displaced water"),C.blue);
 }
 else if(key==="3-0"){
  var disp=180+470*p;
  s+=swTrack(80,438,800,0)+swGlider(150,380,"m","#147a5e")
   +'<line x1="266" y1="404" x2="'+(266+disp*0.55)+'" y2="'+(fault?330:404)+'" stroke="#c7d8de" stroke-width="4"/>'
   +swVec(266,356,266+(90+190*p),fault?300:356,C.amber,7,"F",360+90*p,fault?292:334)
   +swVec(150,492,150+disp,492,C.acc,5,"d",150+disp/2,484)
   +'<rect x="612" y="238" width="190" height="118" rx="14" fill="rgba(8,22,26,.82)" stroke="rgba(140,210,198,.45)"/>'
   +'<rect x="638" y="'+(330-58*q)+'" width="'+(40+104*p)+'" height="'+(58*q)+'" fill="rgba(232,163,61,.55)" stroke="'+C.amber+'" stroke-width="2.5"/>'
   +txt(707,226,"W = F·d",19,C.amber,"middle",800)
   +swBars(824,452,[["KE",q,C.acc]]);
 }else if(key==="3-1"){
  var topY=452-90-230*p,ballU=((ph*0.28)%1+1)%1;
  var bx4=210+520*ballU*ballU,by4=452-(bx4-170)*(452-topY)/560;
  s+='<polygon points="170,452 730,452 730,'+topY+'" fill="rgba(23,50,60,.88)" stroke="url(#swSteel)" stroke-width="4"/>'
   +'<line x1="170" y1="452" x2="730" y2="'+topY+'" stroke="'+C.acc+'" stroke-width="7" stroke-linecap="round"/>'
   +'<line x1="790" y1="452" x2="790" y2="'+topY+'" stroke="'+C.amber+'" stroke-width="4" stroke-dasharray="8 8"/>'
   +swVec(790,452,790,topY,C.amber,4,"h",824,(452+topY)/2)
   +'<circle cx="'+bx4+'" cy="'+(by4-28)+'" r="29" fill="url(#swBall)" stroke="#fff2df" stroke-width="2.5"/>'
   +'<path d="M'+(bx4-20)+' '+(by4-48)+' Q'+bx4+' '+(by4-28)+' '+(bx4+20)+' '+(by4-48)+'" fill="none" stroke="#8a4b22" stroke-width="4"/>'
   +swBars(118,452,[["U",1-ballU*ballU,C.amber],["KE",ballU*ballU,C.acc]])
   +(fault?'<path d="M'+(bx4-34)+' '+(by4+4)+' q18 -18 36 0 q18 18 36 0" fill="none" stroke="'+C.red+'" stroke-width="4"/>'+swTag(bx4,by4+42,L("حرارة احتكاك","friction heat"),C.red):"");
 }else if(key==="3-2"){
  var lift=((ph*0.22)%1+1)%1;
  s+='<rect x="150" y="300" width="210" height="150" rx="22" fill="#17323c" stroke="url(#swSteel)" stroke-width="4"/>'
   +'<circle cx="255" cy="375" r="62" fill="#0e2024" stroke="'+C.acc+'" stroke-width="5"/>'
   +'<g transform="rotate('+((ph*180)%360)+' 255 375)"><line x1="255" y1="375" x2="255" y2="322" stroke="'+C.acc+'" stroke-width="7" stroke-linecap="round"/><line x1="255" y1="375" x2="301" y2="401" stroke="'+C.acc+'" stroke-width="7" stroke-linecap="round"/><line x1="255" y1="375" x2="209" y2="401" stroke="'+C.acc+'" stroke-width="7" stroke-linecap="round"/></g>'
   +txt(255,486,L("محرك","motor"),17,C.mut,"middle",700)
   +'<path d="M360 330 L620 300 M360 420 L620 430" stroke="'+(fault?C.amber:"#c7d8de")+'" stroke-width="6" stroke-dasharray="'+(fault?"12 10":"0")+'"/>'
   +swPulley(650,365,58)
   +'<line x1="650" y1="365" x2="650" y2="'+(452-120*lift)+'" stroke="#c7d8de" stroke-width="4"/>'
   +swMass(606,452-120*lift,88,"load")
   +swVec(410,250,560,250,C.gold,7,"P",485,230)
   +swBars(790,452,[["E",q,C.gold]])
   +(fault?swTag(490,486,L("سير بينزلق","belt slipping"),C.amber):"");
 }else if(key==="3-3"){
  var cu=((ph*0.36)%1+1)%1,approach=cu<0.5?cu*2:1,rebound=cu<0.5?0:(cu-0.5)*2;
  var ax=150+250*approach-120*rebound,bx5=690-80*approach+180*rebound;
  s+=swTrack(70,438,820,0)
   +swGlider(ax,380,"A","#147a5e")+swGlider(bx5,380,"B","#176b8a")
   +swVec(ax+126,340,ax+126+70+130*p,340,C.acc,6,"p",ax+190+60*p,320)
   +swVec(bx5,340,bx5-50-90*q,340,C.blue,5,"Δp",bx5-70-40*q,320)
   +'<rect x="620" y="206" width="230" height="112" rx="14" fill="rgba(8,22,26,.84)" stroke="rgba(140,210,198,.45)"/>'
   +'<path d="M646 300 Q735 '+(300-150*q)+' 824 300 L824 300 L646 300 Z" fill="rgba(232,163,61,.5)" stroke="'+C.amber+'" stroke-width="3"/>'
   +txt(735,196,"J = ∫F dt",19,C.amber,"middle",800)
   +(cu>0.46&&cu<0.56?'<circle cx="520" cy="409" r="'+(24+70*Math.abs(cu-0.51)*10)+'" fill="none" stroke="'+C.gold+'" stroke-width="5" opacity=".8"/>':"")
   +(fault?swTag(480,238,L("مصدات مش محاذية","bumpers misaligned"),C.amber):"");
 }else if(key==="4-0"){
  var rot=ph*(0.7+1.7*q);
  s+=swShadow(480,500,250)
   +'<ellipse cx="480" cy="402" rx="270" ry="92" fill="#17323c" stroke="url(#swSteel)" stroke-width="8"/>'
   +'<ellipse cx="480" cy="388" rx="270" ry="92" fill="#12262a" stroke="rgba(140,210,198,.5)" stroke-width="3"/>';
  for(i=0;i<12;i++){var a2=rot+i*Math.PI/6;s+='<circle cx="'+(480+228*Math.cos(a2))+'" cy="'+(388+76*Math.sin(a2))+'" r="7" fill="'+(i===0?C.amber:"#49636e")+'"/>';}
  s+='<line x1="480" y1="388" x2="'+(480+228*Math.cos(rot))+'" y2="'+(388+76*Math.sin(rot))+'" stroke="'+C.amber+'" stroke-width="6" stroke-linecap="round"/>'
   +'<circle cx="480" cy="388" r="24" fill="url(#swSteel)" stroke="#20363d" stroke-width="3"/>'
   +'<path d="M640 250 A190 190 0 0 1 700 410" fill="none" stroke="'+C.acc+'" stroke-width="6" stroke-linecap="round"/>'
   +arrow(700,410,682,448,C.acc,6)+txt(724,330,"ω",26,C.acc,"middle",800)
   +'<rect x="716" y="220" width="44" height="92" rx="10" fill="#17323c" stroke="'+C.blue+'" stroke-width="3"/>'
   +'<circle cx="738" cy="248" r="9" fill="'+C.red+'"/>'+swTag(738,340,L("مشفر","encoder"),C.blue)
   +swTag(480,238,L("طاولة دوارة وقوس زاوية","turntable and angle arc"),C.mut);
 }else if(key==="4-1"||key==="4-2"||key==="4-3"){
  var cx6=470,cy6=356,r6=key==="4-3"?118:142,spin=ph*(key==="4-3"?(0.5+2.4*q):(0.8+2.6*p));
  s+=swShadow(cx6,512,210)
   +'<path d="M'+cx6+' '+cy6+' L'+(cx6-120)+' 500 H'+(cx6+120)+' Z" fill="#17323c" stroke="#3d6b74" stroke-width="3"/>'
   +'<circle cx="'+cx6+'" cy="'+cy6+'" r="'+r6+'" fill="none" stroke="url(#swSteel)" stroke-width="'+(key==="4-1"?30:18)+'"/>'
   +'<circle cx="'+cx6+'" cy="'+cy6+'" r="'+(r6-24)+'" fill="rgba(18,38,42,.55)" stroke="rgba(140,210,198,.35)" stroke-width="2"/>';
  for(i=0;i<6;i++){
   var a3=spin+i*Math.PI/3;
   s+='<line x1="'+cx6+'" y1="'+cy6+'" x2="'+(cx6+(r6-16)*Math.cos(a3))+'" y2="'+(cy6+(r6-16)*Math.sin(a3))+'" stroke="'+C.acc+'" stroke-width="7" stroke-linecap="round"/>'
    +'<circle cx="'+(cx6+(r6-16)*Math.cos(a3))+'" cy="'+(cy6+(r6-16)*Math.sin(a3))+'" r="'+(key==="4-1"?17:13)+'" fill="'+(i%2?C.blue:C.amber)+'" stroke="#fff" stroke-width="2"/>';
  }
  s+='<circle cx="'+cx6+'" cy="'+cy6+'" r="24" fill="url(#swSteel)" stroke="#20363d" stroke-width="3"/>'
   +'<path d="M'+(cx6+r6+34)+' '+(cy6-92)+' A'+(r6+42)+' '+(r6+42)+' 0 0 1 '+(cx6+r6+34)+' '+(cy6+92)+'" fill="none" stroke="'+C.amber+'" stroke-width="6" stroke-linecap="round"/>'
   +arrow(cx6+r6+34,cy6+92,cx6+r6+12,cy6+126,C.amber,6);
  if(key==="4-1"){
   s+=txt(cx6+r6+72,cy6,"ω",26,C.amber,"middle",800)
    +swBars(790,452,[["K",q,C.amber]])
    +(fault?'<path d="M'+(cx6-34)+' 500 q18 -20 36 0 q18 20 36 0" fill="none" stroke="'+C.red+'" stroke-width="4"/>'+swTag(cx6,532,L("احتكاك محامل","bearing friction"),C.red):"");
  }else if(key==="4-2"){
   s+='<line x1="'+(cx6+r6)+'" y1="'+cy6+'" x2="'+(cx6+r6)+'" y2="452" stroke="#c7d8de" stroke-width="4"/>'
    +swMass(cx6+r6-36,460,72,"M")
    +swVec(cx6,cy6,cx6+r6,cy6,C.blue,5,"r",cx6+r6/2,cy6-18)
    +swVec(cx6+r6,cy6-70,cx6+r6,cy6+50,C.amber,7,"F",cx6+r6+34,cy6-44)
    +txt(cx6+r6+76,cy6+92,"τ",26,C.amber,"middle",800)
    +(fault?arrow(cx6+r6,cy6-70,cx6+r6+64,cy6+34,C.red,5,"8 8"):"");
  }else{
   var mr=54+78*p;
   s+='<line x1="'+(cx6-mr)+'" y1="'+cy6+'" x2="'+(cx6+mr)+'" y2="'+cy6+'" stroke="#c7d8de" stroke-width="6"/>'
    +'<circle cx="'+(cx6-mr)+'" cy="'+cy6+'" r="25" fill="url(#swSteel)" stroke="#20363d" stroke-width="3"/>'
    +'<circle cx="'+(cx6+(fault?mr*0.55:mr))+'" cy="'+cy6+'" r="25" fill="url(#swSteel)" stroke="#20363d" stroke-width="3"/>'
    +swVec(cx6,cy6,cx6,cy6-178,C.violet||"#b388ff",7,"L",cx6+34,cy6-158)
    +txt(cx6+r6+72,cy6,"ω",26,C.amber,"middle",800)
    +swTag(480,532,L("كتل تنزلق: I يكبر وω تصغر","masses slide out: I rises, ω falls"),C.mut);
  }
 }else if(key==="5-0"){
  var len2=118+192*p,period=6.283*Math.sqrt((0.2+1.2*p)/9.81);
  var amp=fault?0.44:0.17,theta=amp*Math.sin(ph*6.283/period);
  var bobx=480+len2*Math.sin(theta),boby=196+len2*Math.cos(theta);
  s+='<rect x="250" y="178" width="460" height="24" rx="10" fill="url(#swSteel)" stroke="#20363d" stroke-width="3"/>'
   +'<line x1="286" y1="202" x2="250" y2="500" stroke="#49636e" stroke-width="10"/>'
   +'<line x1="674" y1="202" x2="710" y2="500" stroke="#49636e" stroke-width="10"/>'
   +'<path d="M'+(480-len2*Math.sin(amp))+' '+(196+len2*Math.cos(amp))+' A'+len2+' '+len2+' 0 0 0 '+(480+len2*Math.sin(amp))+' '+(196+len2*Math.cos(amp))+'" fill="none" stroke="rgba(232,163,61,.55)" stroke-width="3" stroke-dasharray="7 8"/>'
   +'<line x1="480" y1="196" x2="'+bobx+'" y2="'+boby+'" stroke="#e9f3f0" stroke-width="4"/>'
   +'<circle cx="'+bobx+'" cy="'+boby+'" r="34" fill="url(#swBall)" stroke="#fff2df" stroke-width="3"/>'
   +'<circle cx="'+bobx+'" cy="'+boby+'" r="5" fill="#8a4b22"/>'
   +swVec(560,196,560,196+len2,C.acc,4,"L",592,196+len2/2)
   +swGauge2(790,330,64,((ph/period)%1),L("الزمن الدوري","period"),C.acc)
   +swTag(480,532,L("الطول لحد مركز الكرة","length to bob centre"),C.mut);
 }else if(key==="5-1"||key==="5-2"){
  var isStand=key==="5-2",nHarm=isStand?Math.round(x):1;
  s+='<rect x="150" y="250" width="42" height="250" rx="12" fill="url(#swSteelV)" stroke="#20363d" stroke-width="3"/>'
   +'<rect x="768" y="250" width="42" height="250" rx="12" fill="url(#swSteelV)" stroke="#20363d" stroke-width="3"/>'
   +'<line x1="192" y1="375" x2="768" y2="375" stroke="rgba(167,194,187,.45)" stroke-width="3" stroke-dasharray="8 9"/>';
  if(isStand){
   var pts2="",env="";
   for(i=0;i<=100;i++){
    var u2=i/100,yy=375-118*Math.sin(nHarm*Math.PI*u2)*Math.cos(ph*5);
    pts2+=(i?"L":"M")+(192+576*u2)+" "+yy+" ";
    env+=(i?"L":"M")+(192+576*u2)+" "+(375-118*Math.abs(Math.sin(nHarm*Math.PI*u2)))+" ";
   }
   s+='<path d="'+env+'" fill="none" stroke="rgba(232,163,61,.5)" stroke-width="3" stroke-dasharray="7 8"/>'
    +'<path d="'+pts2+'" fill="none" stroke="'+C.acc+'" stroke-width="6" stroke-linecap="round"/>';
   for(i=0;i<=nHarm;i++)s+='<circle cx="'+(192+576*i/nHarm)+'" cy="375" r="9" fill="'+C.amber+'" stroke="#fff" stroke-width="2"/>';
   s+='<rect x="92" y="330" width="58" height="90" rx="14" fill="#17323c" stroke="'+C.blue+'" stroke-width="3"/>'
    +txt(121,382,"f",24,C.blue,"middle",800)
    +swTag(480,238,"n = "+nHarm+" · fn = n f1",C.amber)
    +(fault?'<rect x="760" y="238" width="58" height="18" rx="8" fill="'+C.amber+'" transform="rotate(9 789 247)"/>':"");
  }else{
   var pulseU=((ph*(0.22+0.5*q))%1+1)%1;
   s+=swWave(192,375,576,54+44*q,1.35,-ph*(2+5*q),C.acc,5)
    +'<circle cx="'+(192+576*pulseU)+'" cy="'+(375-70*Math.sin(pulseU*6.283))+'" r="13" fill="'+C.gold+'" stroke="#fff" stroke-width="2.5"/>'
    +'<line x1="810" y1="375" x2="852" y2="375" stroke="#c7d8de" stroke-width="4"/>'
    +swPulley(862,375,30)+'<line x1="862" y1="405" x2="862" y2="452" stroke="#c7d8de" stroke-width="4"/>'
    +swMass(826,460,72,"M")
    +swVec(250,300,250+90+190*p,300,C.amber,6,"T",330+90*p,280)
    +swTag(480,238,L("نبضة مسافرة على وتر مشدود","travelling pulse on a taut string"),C.mut);
  }
 }else if(key==="5-3"){
  var colH=56+148*q,waterY=470-colH;
  s+='<path d="M390 210 h180 v260 h-180 z" fill="url(#swGlass)" stroke="#8fd3ff" stroke-width="4"/>'
   +'<rect x="398" y="'+waterY+'" width="164" height="'+(470-waterY)+'" fill="url(#swWater)"/>'
   +swBubbles(420,waterY+12,120,Math.max(20,450-waterY),ph,10,0.06)
   +swWave(420,(210+waterY)/2,120,Math.min(42,Math.max(14,(waterY-210)/3)),1.2,ph*7,C.blue,4)
   +'<line x1="610" y1="210" x2="610" y2="'+waterY+'" stroke="'+C.amber+'" stroke-width="4" stroke-dasharray="8 8"/>'
   +swVec(646,210,646,waterY,C.amber,4,"λ/4",690,(210+waterY)/2)
   +'<g transform="translate(250 250)"><path d="M0 0 v110 M44 0 v110 M0 110 q22 34 44 0 M22 132 v74" fill="none" stroke="url(#swSteel)" stroke-width="11" stroke-linecap="round"/></g>'
   +'<path d="M318 250 q34 60 0 120 M348 232 q48 78 0 156" fill="none" stroke="'+C.gold+'" stroke-width="4" opacity=".8"/>'
   +swTag(480,532,L("عمود هوا رنان فوق المية","resonant air column over water"),C.blue)
   +(fault?swTag(480,196,L("تصحيح الطرف مهمل","end correction ignored"),C.amber):"");
 }
 else if(key==="6-0"||key==="6-1"){
  s+='<rect x="110" y="300" width="150" height="130" rx="20" fill="#17323c" stroke="'+C.acc+'" stroke-width="4"/>'
   +txt(185,352,"V",30,C.acc,"middle",800)+txt(185,390,"DC",17,C.mut,"middle",700)
   +'<circle cx="185" cy="414" r="8" fill="'+C.red+'"/><circle cx="225" cy="414" r="8" fill="#33565e"/>';
  if(key==="6-0"){
   s+='<path d="M260 330 H360 l18 -34 l36 68 l36 -68 l36 68 l18 -34 H700 V430 H260" fill="none" stroke="url(#swCopper)" stroke-width="7" stroke-linejoin="round"/>'
    +'<rect x="392" y="282" width="112" height="52" rx="24" fill="rgba(255,122,107,'+(0.08+0.34*q)+')" stroke="'+C.red+'" stroke-width="3"/>'
    +txt(448,316,"R",24,"#fff","middle",800)
    +charges([[260,330],[700,330],[700,430],[260,430]],ph*(0.5+1.6*q),9,C.gold)
    +swGauge2(790,360,62,q,"A",C.acc)
    +(fault?'<path d="M700 330 l22 -18 M700 330 l28 8 M700 330 l12 26" stroke="'+C.amber+'" stroke-width="4" stroke-linecap="round"/>'+swTag(724,282,L("تلامس سايب","loose contact"),C.amber):"");
  }else{
   s+='<path d="M260 322 H350 l16 -30 l32 60 l32 -60 l16 30 H560 l16 -30 l32 60 l32 -60 l16 30 H730 V438 H260" fill="none" stroke="url(#swCopper)" stroke-width="6" stroke-linejoin="round"/>'
    +'<path d="M500 322 V410 H650" fill="none" stroke="'+C.blue+'" stroke-width="6"/>'
    +'<path d="M540 410 l16 -28 l32 56 l32 -56 l16 28" fill="none" stroke="'+C.blue+'" stroke-width="6" stroke-linejoin="round"/>'
    +txt(398,278,"R1",18,C.amber,"middle",800)+txt(608,278,"R2",18,C.amber,"middle",800)+txt(588,462,"R3",18,C.blue,"middle",800)
    +'<circle cx="500" cy="322" r="11" fill="#fff" stroke="'+C.amber+'" stroke-width="4"/>'
    +swVec(330,292,430,292,C.acc,5,"I1",380,272)
    +swVec(500,340,500,392,C.blue,5,"I3",532,372)
    +swVec(650,468,500,468,C.gold,5,"I",575,492)
    +swPlate(500,224,"ΣI = 0 · ΣV = 0",C.amber)
    +swGauge2(810,360,58,q,"A main",C.acc)
    +(fault?'<circle cx="500" cy="366" r="34" fill="none" stroke="'+C.amber+'" stroke-width="4" stroke-dasharray="8 7"/>'+swTag(500,238,L("الأميتر في فرع","ammeter in a branch"),C.amber):"");
  }
 }else if(key==="6-2"||key==="6-3"){
  var isInd=key==="6-3",magX=250+90*Math.sin(ph*2.2);
  s+=swField(520,356,330,150,4,C.blue)
   +'<rect x="330" y="338" width="380" height="36" rx="16" fill="url(#swSteel)" stroke="#20363d" stroke-width="3"/>'
   +swCoil(350,356,340,104,9)
   +swVec(390,356,650,356,C.blue,6,"B",520,322);
  if(!isInd){
   s+='<line x1="520" y1="356" x2="520" y2="238" stroke="#c7d8de" stroke-width="5"/>'
    +'<rect x="486" y="206" width="68" height="38" rx="11" fill="#17323c" stroke="'+C.acc+'" stroke-width="3"/>'
    +txt(520,231,"Hall",17,C.acc,"middle",800)
    +charges([[350,252],[690,252],[690,460],[350,460]],ph*(0.4+1.4*p),8,C.gold);
   for(i=0;i<5;i++){
    var nx=250+i*130,na=0.12*Math.sin(ph*3+i);
    s+='<g transform="rotate('+(na*57)+' '+nx+' 486)"><path d="M'+(nx-28)+' 486 L'+(nx+28)+' 486 L'+(nx+12)+' 474 L'+(nx+12)+' 498 Z" fill="'+C.red+'"/></g>';
   }
   if(fault)s+='<line x1="520" y1="356" x2="610" y2="238" stroke="'+C.amber+'" stroke-width="4" stroke-dasharray="8 8"/>';
  }else{
   s+='<g transform="translate('+(fault?magX+36:magX)+' '+(fault?318:356)+') rotate('+(fault?18:0)+')">'
    +'<rect x="-96" y="-42" width="96" height="84" rx="12" fill="#c1442e" stroke="#ffb3a7" stroke-width="3"/>'
    +'<rect x="0" y="-42" width="96" height="84" rx="12" fill="#2f6fb2" stroke="#bfe6ff" stroke-width="3"/>'
    +txt(-48,10,"N",28,"#fff","middle",800)+txt(48,10,"S",28,"#fff","middle",800)+'</g>'
    +swVec(magX-130,286,magX-40,286,C.amber,5,"",0,0)
    +swGauge2(810,356,64,0.5+0.42*Math.cos(ph*2.2)*q,"EMF",C.amber)
    +swWave(650,478,220,26,1.4,ph*2.2,C.amber,4);
  }
 }else if(key==="7-0"){
  var gap=44+92*p,fringe=18+54*q;
  s+='<rect x="104" y="286" width="118" height="150" rx="20" fill="#17323c" stroke="url(#swSteel)" stroke-width="4"/>'
   +'<circle cx="163" cy="356" r="34" fill="url(#swBall)" stroke="#fff2df" stroke-width="3"/>'
   +'<line x1="222" y1="356" x2="392" y2="356" stroke="#ff5964" stroke-width="13" opacity=".22" stroke-linecap="round"/>'
   +arrow(222,356,392,356,"#ff5964",5)
   +'<rect x="392" y="226" width="34" height="260" fill="url(#swSteelV)" stroke="#20363d" stroke-width="3"/>'
   +'<rect x="398" y="'+(356-gap/2-13)+'" width="22" height="26" fill="#07141c"/>'
   +'<rect x="398" y="'+(356+gap/2-13)+'" width="22" height="26" fill="#07141c"/>';
  [356-gap/2,356+gap/2].forEach(function(sy){
   for(i=0;i<4;i++)s+='<path d="M426 '+sy+' A'+(42+i*42)+' '+(42+i*42)+' 0 0 1 426 '+(sy+2)+'" fill="none" stroke="rgba(255,89,100,.45)" stroke-width="3"/>';
   s+='<path d="M426 '+sy+' L812 '+(356-fringe*2)+' M426 '+sy+' L812 356 M426 '+sy+' L812 '+(356+fringe*2)+'" stroke="rgba(255,89,100,.5)" stroke-width="2.6"/>';
  });
  s+='<g transform="rotate('+(fault?7:0)+' 826 356)"><rect x="812" y="220" width="28" height="272" rx="8" fill="#e8f4ee" stroke="#7d99a3" stroke-width="3"/>';
  for(i=-3;i<=3;i++){
   var fy=356+i*fringe,op=Math.pow(Math.cos(i*0.72),2);
   s+='<rect x="818" y="'+(fy-8)+'" width="16" height="16" rx="4" fill="#17323c" opacity="'+(0.18+0.82*op)+'"/>';
  }
  s+='</g>'+swVec(392,514,426,514,C.amber,4,"d",409,506)
   +swTag(620,238,L("هدب مضيئة ومظلمة","bright and dark fringes"),C.red);
 }else if(key==="7-1"){
  var hue=["#ff5964","#ffb36b","#ffe66d","#7dff6b","#4dd0e1","#6db3f2","#b388ff"][Math.min(6,Math.floor(p*7))];
  s+='<path d="M300 230 h360 v250 h-360 z" fill="url(#swGlass)" stroke="#8fd3ff" stroke-width="4"/>'
   +'<rect x="348" y="268" width="42" height="174" rx="12" fill="url(#swCopper)" stroke="#9a5a1e" stroke-width="3"/>'
   +'<rect x="570" y="268" width="42" height="174" rx="12" fill="url(#swSteelV)" stroke="#20363d" stroke-width="3"/>'
   +txt(369,506,L("كاثود","cathode"),16,C.amber)+txt(591,506,L("أنود","anode"),16,C.mut);
  for(i=0;i<4;i++)s+=swWave(120,292+i*44,210,17,2.2,ph*8+i,hue,4);
  for(i=0;i<12;i++){
   var eu=((i*0.173+ph*(0.16+0.34*q))%1+1)%1;
   s+='<circle cx="'+(402+158*eu)+'" cy="'+(292+((i*47)%128))+'" r="7" fill="'+C.blue+'" stroke="#dff4ff" stroke-width="2"/>';
  }
  s+='<rect x="690" y="300" width="112" height="82" rx="16" fill="#17323c" stroke="'+C.acc+'" stroke-width="3"/>'
   +txt(746,336,"V0",24,C.acc,"middle",800)+txt(746,366,L("جهد إيقاف","stopping"),14,C.mut)
   +'<path d="M612 356 H690 M390 480 V530 H746 V382" fill="none" stroke="#c7d8de" stroke-width="3.5"/>'
   +(fault?'<circle cx="210" cy="224" r="30" fill="url(#swBall)" opacity=".9"/>'+swTag(210,278,L("نور غريب","stray light"),C.amber):"");
 }else if(key==="7-2"){
  var nLev=Math.max(2,Math.min(8,Math.round(1/Math.sqrt(Math.max(0.0156,x)))));
  s+='<circle cx="360" cy="356" r="34" fill="url(#swBall)" stroke="#fff2df" stroke-width="3"/>'
   +txt(360,366,"+",28,"#8a4b22","middle",800);
  for(i=1;i<=5;i++){
   var rr=58+i*34;
   s+='<ellipse cx="360" cy="356" rx="'+rr+'" ry="'+(rr*0.58)+'" fill="none" stroke="'+(i===Math.min(5,nLev-1)?C.amber:"rgba(109,179,242,.55)")+'" stroke-width="'+(i===Math.min(5,nLev-1)?4:2.6)+'"/>';
  }
  var ea=ph*1.8,er=58+Math.min(5,nLev-1)*34;
  s+='<circle cx="'+(360+er*Math.cos(ea))+'" cy="'+(356+er*0.58*Math.sin(ea))+'" r="13" fill="'+C.blue+'" stroke="#dff4ff" stroke-width="2.5"/>'
   +swWave(560,300,230,25,2.4,-ph*7,C.gold,5)
   +txt(675,266,"hν",24,C.gold,"middle",800)
   +'<rect x="650" y="348" width="220" height="150" rx="14" fill="rgba(8,22,26,.82)" stroke="rgba(140,210,198,.45)"/>';
  for(i=1;i<=5;i++){
   var ly=474-108/(i*i);
   s+='<line x1="682" y1="'+ly+'" x2="838" y2="'+ly+'" stroke="'+(i===1||i===nLev?C.amber:C.mut)+'" stroke-width="'+(i===1||i===nLev?4:2.6)+'"/>'
    +txt(856,ly+5,"n="+i,14,C.mut,"start",700);
  }
  s+=arrow(760,474-108/(nLev*nLev),760,466,C.gold,4)
   +swTag(360,532,"n = "+nLev+" → 1",C.amber);
 }else if(key==="7-3"){
  var theta=2*Math.asin(clamp(x,0,1)),detA=-theta;
  s+='<rect x="92" y="300" width="130" height="112" rx="18" fill="#17323c" stroke="url(#swSteel)" stroke-width="4"/>'
   +txt(157,348,"α",34,C.gold,"middle",800)+txt(157,386,L("مصدر","source"),15,C.mut)
   +'<rect x="470" y="220" width="26" height="272" fill="url(#swCopper)" stroke="#ffd9a0" stroke-width="3"/>'
   +txt(483,206,"Au",20,C.gold,"middle",800);
  for(i=0;i<7;i++){
   var sy2=252+i*36,bend=(i-3)*13*(0.4+p);
   s+='<path d="M222 '+sy2+' H470 Q650 '+(sy2+bend)+' 820 '+(sy2+bend*2.2)+'" fill="none" stroke="'+(i===3?C.red:C.acc)+'" stroke-width="'+(i===3?4.5:3)+'" opacity=".82"/>'
    +'<circle cx="'+(250+((ph*90+i*67)%190))+'" cy="'+sy2+'" r="6" fill="'+C.gold+'"/>';
  }
  for(i=0;i<5;i++)for(var j2=0;j2<5;j2++)
   s+='<circle cx="'+(483+(j2%2?7:-7))+'" cy="'+(252+i*52)+'" r="9" fill="#ffd166" stroke="#9a5a1e" stroke-width="2"/>';
  var dx=483+238*Math.cos(detA),dy=386+238*Math.sin(detA);
  s+='<path d="M483 386 A238 238 0 0 1 '+dx+' '+dy+'" fill="none" stroke="rgba(140,210,198,.4)" stroke-width="3" stroke-dasharray="7 8"/>'
   +'<rect x="'+(dx-34)+'" y="'+(dy-26)+'" width="68" height="52" rx="13" fill="#17323c" stroke="'+C.blue+'" stroke-width="3"/>'
   +txt(dx,dy+7,L("كاشف","detector"),15,C.blue,"middle",700)
   +txt(600,250,"θ = "+Math.round(theta*180/Math.PI)+"°",20,C.amber,"middle",800)
   +(fault?swTag(700,500,L("عد خلفية","background counts"),C.amber):"");
 }else if(key==="8-0"){
  var depth=46+172*p,sensY=252+depth;
  s+=swTank(250,226,390,274,0.82)
   +'<line x1="445" y1="252" x2="445" y2="'+sensY+'" stroke="#c7d8de" stroke-width="4"/>'
   +'<circle cx="445" cy="'+sensY+'" r="25" fill="#17323c" stroke="'+C.acc+'" stroke-width="3.5"/>'
   +txt(445,sensY+7,"P",20,C.acc,"middle",800)
   +swVec(445,sensY,445,sensY-58,C.blue,4,"",0,0)
   +swVec(445,sensY,445,sensY+58,C.blue,4,"",0,0)
   +swVec(445,sensY,503,sensY,C.blue,4,"",0,0)
   +swVec(445,sensY,387,sensY,C.blue,4,"",0,0)
   +swVec(690,252,690,sensY,C.amber,5,"h",724,(252+sensY)/2)
   +'<path d="M470 '+sensY+' q120 -30 190 34" fill="none" stroke="#c7d8de" stroke-width="4"/>'
   +swGauge2(790,360,62,q,L("ضغط المقياس","gauge pressure"),C.blue)
   +swBubbles(300,300,280,170,ph,12,0.05)
   +(fault?'<circle cx="560" cy="'+(sensY-34)+'" r="17" fill="rgba(223,244,255,.35)" stroke="'+C.amber+'" stroke-width="3"/>'+swTag(560,sensY-72,L("فقاعة هوا","air bubble"),C.amber):"");
 }else if(key==="8-1"){
  s+='<path d="M110 300 H390 L470 338 H560 L640 300 H850 V430 H640 L560 392 H470 L390 430 H110 Z" fill="url(#swGlass)" stroke="#8fd3ff" stroke-width="4"/>';
  for(i=0;i<5;i++){
   var ly2=322+i*22;
   s+='<path d="M126 '+ly2+' H386 L466 '+(352+i*7)+' H564 L644 '+ly2+' H834" fill="none" stroke="rgba(109,179,242,.65)" stroke-width="3"/>';
  }
  for(i=0;i<16;i++){
   var fu=((i*0.137+ph*(0.08+0.16*p))%1+1)%1;
   var fx2=126+708*fu,fy2=365+((i%5)-2)*(fu>0.42&&fu<0.62?9:22);
   s+='<circle cx="'+fx2+'" cy="'+fy2+'" r="5.5" fill="#dff4ff" opacity=".9"/>';
  }
  s+=swVec(170,365,310,365,C.acc,6,"v",240,342)
   +swVec(470,365,560,365,C.amber,7,"v↑",515,342)
   +'<rect x="286" y="216" width="28" height="92" rx="9" fill="url(#swGlass)" stroke="#8fd3ff" stroke-width="3"/>'
   +'<rect x="501" y="216" width="28" height="122" rx="9" fill="url(#swGlass)" stroke="#8fd3ff" stroke-width="3"/>'
   +'<rect x="291" y="'+(292-58*(1-q))+'" width="18" height="'+(58*(1-q)+12)+'" fill="url(#swWater)"/>'
   +'<rect x="506" y="'+(322-84*q)+'" width="18" height="'+(84*q+12)+'" fill="url(#swWater)"/>'
   +txt(300,204,"P1",18,C.blue,"middle",800)+txt(515,204,"P2",18,C.amber,"middle",800)
   +swTag(480,492,L("عنق ضيق: سرعة أكبر وضغط أصغر","throat: faster flow, lower pressure"),C.blue)
   +(fault?'<circle cx="515" cy="292" r="16" fill="rgba(223,244,255,.35)" stroke="'+C.amber+'" stroke-width="3"/>':"");
 }else if(key==="8-2"){
  s+='<path d="M300 260 h360 l-28 240 h-304 z" fill="url(#swGlass)" stroke="#8fd3ff" stroke-width="4"/>'
   +'<path d="M318 360 h324 l-18 140 h-288 z" fill="rgba(232,163,61,'+(0.3+0.42*q)+')"/>'
   +'<rect x="282" y="236" width="396" height="34" rx="16" fill="url(#swSteel)" stroke="#20363d" stroke-width="3" transform="rotate('+(fault?-13:0)+' 300 253)"/>'
   +swCoil(390,430,180,34,6,"#ff7a6b")
   +'<line x1="480" y1="270" x2="480" y2="420" stroke="#c7d8de" stroke-width="6"/>'
   +'<path d="M430 420 q50 34 100 0" fill="none" stroke="#c7d8de" stroke-width="7"/>'
   +swMolecules(350,372,260,104,ph,0.4+1.5*q,24,"#fff2df")
   +'<rect x="742" y="252" width="28" height="220" rx="14" fill="url(#swGlass)" stroke="#8fd3ff" stroke-width="3"/>'
   +'<rect x="750" y="'+(452-150*q)+'" width="12" height="'+(150*q+20)+'" fill="'+C.red+'"/>'
   +'<circle cx="756" cy="486" r="24" fill="'+C.red+'" stroke="#ffb3a7" stroke-width="3"/>'
   +txt(756,226,"T",20,C.red,"middle",800)
   +(fault?'<path d="M420 226 q18 -34 0 -62 M500 226 q18 -34 0 -62 M580 226 q18 -34 0 -62" fill="none" stroke="'+C.amber+'" stroke-width="4"/>'+swTag(500,150,L("حرارة هاربة","heat leaking"),C.amber):swTag(480,532,L("مسعر معزول وغطا مقفول","insulated calorimeter, lid closed"),C.mut));
 }else if(key==="8-3"){
  s+='<rect x="270" y="250" width="420" height="250" rx="22" fill="rgba(77,184,232,.16)" stroke="#4db8e8" stroke-width="4"/>'
   +'<rect x="310" y="286" width="340" height="190" rx="18" fill="url(#swGlass)" stroke="#8fd3ff" stroke-width="4"/>'
   +'<rect x="296" y="262" width="368" height="34" rx="14" fill="url(#swSteel)" stroke="#20363d" stroke-width="3"/>'
   +swMolecules(336,312,288,138,ph,0.35+1.7*p,30,"#dff4ff")
   +swBubbles(300,300,360,170,ph,14,0.05+0.08*p)
   +swGauge2(790,330,62,q,"P",C.blue)
   +'<rect x="150" y="286" width="28" height="190" rx="14" fill="url(#swGlass)" stroke="#8fd3ff" stroke-width="3"/>'
   +'<rect x="158" y="'+(446-130*p)+'" width="12" height="'+(130*p+30)+'" fill="'+C.red+'"/>'
   +'<circle cx="164" cy="492" r="23" fill="'+C.red+'" stroke="#ffb3a7" stroke-width="3"/>'
   +txt(164,262,"T",20,C.red,"middle",800)
   +swTag(480,532,L("حجم ثابت في حمام مائي","fixed volume in a water bath"),C.blue)
   +(fault?'<path d="M650 300 q42 -18 70 8" fill="none" stroke="'+C.amber+'" stroke-width="4" stroke-dasharray="7 7"/>'+swTag(720,282,L("تسريب","leak"),C.amber):"");
 }
 else if(key==="9-0"){
  s+='<rect x="96" y="292" width="170" height="140" rx="20" fill="#17323c" stroke="'+C.blue+'" stroke-width="4"/>'
   +swWave(122,356,118,34,1.6,-ph*6,C.blue,4)
   +txt(181,466,L("مولد إشارة","signal generator"),16,C.mut)
   +'<path d="M266 330 H360 M620 330 H740 V430 H266" fill="none" stroke="url(#swCopper)" stroke-width="6"/>'
   +swCoil(380,330,220,62,7)
   +'<rect x="372" y="292" width="236" height="76" rx="18" fill="none" stroke="rgba(140,210,198,.4)" stroke-width="2.5"/>'
   +txt(490,272,"L",24,C.amber,"middle",800)
   +charges([[266,330],[740,330],[740,430],[266,430]],ph*(0.5+1.5*p),8,C.gold)
   +'<rect x="620" y="206" width="250" height="104" rx="14" fill="#08161a" stroke="rgba(140,210,198,.5)" stroke-width="2.5"/>'
   +swWave(638,252,214,30,1.7,-ph*6,C.blue,3.5)
   +swWave(638,266,214,30,1.7,-ph*6-1.57,C.amber,3.5)
   +txt(745,196,"V · I · φ=90°",18,C.ink,"middle",800)
   +swBars(790,452,[["XL",q,C.amber]])
   +(fault?'<path d="M300 330 q44 -58 92 -34" fill="none" stroke="'+C.amber+'" stroke-width="4" stroke-dasharray="8 7"/>'+swTag(346,252,L("محاثة أسلاك","lead inductance"),C.amber):"");
 }else if(key==="9-1"){
  var cycles=1.2+3.4*p;
  s+='<line x1="120" y1="356" x2="860" y2="356" stroke="rgba(167,194,187,.5)" stroke-width="3" stroke-dasharray="8 9"/>'
   +swWave(150,356,680,104,cycles,-ph*7,C.red,5)
   +'<path d="'+(function(){var bp="";for(var bi=0;bi<=70;bi++){var bu=bi/70;bp+=(bi?"L":"M")+(150+680*bu)+" "+(356+26*Math.sin(bu*cycles*6.283-ph*7+1.57))+" ";}return bp;})()+'" fill="none" stroke="'+C.blue+'" stroke-width="4"/>'
   +'<line x1="120" y1="250" x2="120" y2="462" stroke="url(#swSteelV)" stroke-width="10"/>'
   +'<circle cx="120" cy="356" r="13" fill="'+C.gold+'"/>'
   +'<line x1="860" y1="250" x2="860" y2="462" stroke="url(#swSteelV)" stroke-width="10"/>'
   +'<circle cx="860" cy="356" r="13" fill="'+C.gold+'"/>'
   +txt(120,226,L("مرسل","transmitter"),16,C.mut)+txt(860,226,L("مستقبل","receiver"),16,C.mut)
   +swVec(700,238,820,238,C.acc,6,"c",760,216)
   +txt(250,238,"E",24,C.red,"middle",800)+txt(250,486,"B",24,C.blue,"middle",800)
   +swVec(300,500,300+680/cycles,500,C.amber,4,"λ",300+340/cycles,492)
   +(fault?'<rect x="610" y="226" width="24" height="260" fill="url(#swSteelV)" stroke="'+C.amber+'" stroke-width="3"/>'+swTag(622,512,L("معدن قريب","nearby metal"),C.amber):"");
 }else if(key==="9-2"){
  s+='<rect x="80" y="196" width="800" height="70" fill="rgba(109,179,242,.16)"/>'
   +'<rect x="80" y="266" width="800" height="86" fill="rgba(109,179,242,.09)"/>'
   +'<rect x="80" y="352" width="800" height="96" fill="rgba(47,212,167,.06)"/>'
   +txt(150,232,L("غلاف جوي علوي","upper atmosphere"),16,C.blue)
   +txt(150,312,L("هواء","air"),16,C.mut)
   +'<rect x="620" y="382" width="220" height="112" rx="18" fill="#17323c" stroke="'+C.acc+'" stroke-width="4"/>'
   +txt(730,428,"μ",34,C.acc,"middle",800)+txt(730,464,L("كاشف ميونات","muon detector"),16,C.mut);
  for(i=0;i<9;i++){
   var sx=150+i*72,survive=(i/9)<q;
   s+='<line x1="'+sx+'" y1="210" x2="'+(sx+150)+'" y2="'+(survive?430:330)+'" stroke="'+(survive?C.acc:C.mut)+'" stroke-width="'+(survive?5:3)+'" opacity="'+(survive?0.95:0.55)+'"/>'
    +'<circle cx="'+(sx+((ph*70+i*37)%130))+'" cy="'+(210+((ph*70+i*37)%130)*(survive?1.47:0.8))+'" r="7" fill="'+C.gold+'"/>';
   if(!survive)s+='<path d="M'+(sx+150)+' 330 l34 42 M'+(sx+150)+' 330 l-8 52" stroke="'+C.red+'" stroke-width="3.5"/>';
  }
  s+='<circle cx="220" cy="452" r="42" fill="#f2f6f3" stroke="url(#swSteel)" stroke-width="6"/>'
   +'<line x1="220" y1="452" x2="'+(220+30*Math.cos(ph*2))+'" y2="'+(452+30*Math.sin(ph*2))+'" stroke="'+C.red+'" stroke-width="5" stroke-linecap="round"/>'
   +txt(220,522,L("زمن المعمل","lab time"),15,C.mut)
   +'<circle cx="350" cy="452" r="42" fill="#f2f6f3" stroke="url(#swSteel)" stroke-width="6"/>'
   +'<line x1="350" y1="452" x2="'+(350+30*Math.cos(ph*0.45))+'" y2="'+(452+30*Math.sin(ph*0.45))+'" stroke="'+C.blue+'" stroke-width="5" stroke-linecap="round"/>'
   +txt(350,522,L("الزمن الذاتي","proper time"),15,C.blue)
   +(fault?swTag(730,238,L("مسارات خلفية","background tracks"),C.amber):"");
 }else if(key==="9-3"){
  s+='<path d="M250 250 h300 v244 h-300 z" fill="#26343c" stroke="url(#swSteel)" stroke-width="6"/>'
   +'<rect x="372" y="330" width="56" height="84" rx="10" fill="#07141c" stroke="'+C.gold+'" stroke-width="3"/>'
   +'<circle cx="400" cy="372" r="25" fill="rgba(255,209,102,.2)" stroke="'+C.gold+'" stroke-width="3"/>'
   +txt(400,384,"☢",30,C.gold,"middle",800);
  for(i=0;i<36;i++){
   var nx2=374+(i%6)*10,ny2=344+Math.floor(i/6)*10;
   var alive=((i*37)%36)/36<q;
   s+='<circle cx="'+nx2+'" cy="'+ny2+'" r="4.4" fill="'+(alive?"#ffd166":"#33565e")+'" stroke="'+(alive?"#fff2df":"#49636e")+'" stroke-width="2" opacity="'+(alive?0.95:0.55)+'"/>';
  }
  s+='<path d="M550 372 H680" stroke="'+C.gold+'" stroke-width="5" stroke-dasharray="4 12" stroke-linecap="round"/>'
   +'<rect x="680" y="300" width="170" height="144" rx="22" fill="#17323c" stroke="'+C.acc+'" stroke-width="4"/>'
   +'<circle cx="765" cy="356" r="38" fill="#0e2024" stroke="'+C.acc+'" stroke-width="4"/>'
   +'<circle cx="765" cy="356" r="'+(10+18*Math.abs(Math.sin(ph*5)))+'" fill="none" stroke="'+C.acc+'" stroke-width="3" opacity=".75"/>'
   +txt(765,424,"Geiger",18,C.acc,"middle",800)
   +'<rect x="620" y="196" width="230" height="82" rx="14" fill="rgba(8,22,26,.84)" stroke="rgba(140,210,198,.45)"/>'
   +'<path d="M642 258 Q720 '+(258-58*q)+' 828 '+(258-58*q*0.35)+'" fill="none" stroke="'+C.gold+'" stroke-width="4"/>'
   +txt(735,220,"A = A0 e^(−λt)",17,C.gold,"middle",800)
   +swTag(400,532,L("درع رصاص وعينة مشعة","lead shield, radioactive sample"),C.mut)
   +(fault?swTag(765,500,L("خلفية مش مطروحة","background not subtracted"),C.amber):"");
 }else if(key==="10-0"){
  var fb=d._free||{s1:"mass",s2:"glider",s3:"photogate"};
  s+=swTrack(80,438,800,fault?-1.2:0);
  if(fb.s2==="flywheel"){
   var spin2=ph*(0.6+2.6*q);
   s+='<circle cx="430" cy="350" r="104" fill="none" stroke="url(#swSteel)" stroke-width="22"/>'
    +'<circle cx="430" cy="350" r="80" fill="rgba(18,38,42,.55)" stroke="rgba(140,210,198,.35)" stroke-width="2"/>';
   for(i=0;i<6;i++){var fa=spin2+i*Math.PI/3;
    s+='<line x1="430" y1="350" x2="'+(430+92*Math.cos(fa))+'" y2="'+(350+92*Math.sin(fa))+'" stroke="'+C.acc+'" stroke-width="7" stroke-linecap="round"/>'
     +'<circle cx="'+(430+92*Math.cos(fa))+'" cy="'+(350+92*Math.sin(fa))+'" r="13" fill="'+(i%2?C.blue:C.amber)+'" stroke="#fff" stroke-width="2"/>';}
   s+='<circle cx="430" cy="350" r="22" fill="url(#swSteel)" stroke="#20363d" stroke-width="3"/>'
    +swTag(430,500,L("عجلة طيارة","flywheel"),C.mut);
  }else if(fb.s2==="block"){
   s+=swBlock(320,340,210,98,"m","url(#swWood)")
    +swTag(425,500,L("كتلة احتكاك","friction block"),C.mut);
  }else{
   s+=swGlider(320,380,"m","#147a5e")
    +swTag(425,500,L("عربة مسار هواء","air-track glider"),C.mut);
  }
  if(fb.s1==="spring"){
   var coilPts="M560 404 ";
   for(i=0;i<10;i++)coilPts+="L"+(580+i*22)+" "+(404+(i%2?-26:26))+" ";
   s+='<path d="'+coilPts+'L800 404" fill="none" stroke="url(#swCopper)" stroke-width="7" stroke-linecap="round"/>'
    +'<rect x="800" y="360" width="26" height="92" rx="8" fill="url(#swSteelV)"/>'
    +swTag(690,300,L("زنبرك دفع","drive spring"),C.amber);
  }else if(fb.s1==="motor"){
   s+='<rect x="650" y="320" width="170" height="128" rx="22" fill="#17323c" stroke="url(#swSteel)" stroke-width="4"/>'
    +'<circle cx="735" cy="384" r="48" fill="#0e2024" stroke="'+C.acc+'" stroke-width="5"/>'
    +'<g transform="rotate('+((ph*200)%360)+' 735 384)"><line x1="735" y1="384" x2="735" y2="344" stroke="'+C.acc+'" stroke-width="7" stroke-linecap="round"/><line x1="735" y1="384" x2="770" y2="404" stroke="'+C.acc+'" stroke-width="7" stroke-linecap="round"/></g>'
    +swTag(735,500,L("محرك دفع","drive motor"),C.mut);
  }else if(fb.s1==="mass"){
   s+='<line x1="560" y1="404" x2="812" y2="404" stroke="#c7d8de" stroke-width="4"/>'
    +swPulley(812,404,30)+'<line x1="812" y1="434" x2="812" y2="472" stroke="#c7d8de" stroke-width="4"/>'
    +swMass(776,480,72,"M")+swTag(690,300,L("كتلة معلقة","hanging mass"),C.amber);
  }
  if(fb.s3==="encoder"){
   s+='<rect x="150" y="250" width="52" height="104" rx="12" fill="#17323c" stroke="'+C.blue+'" stroke-width="3"/>'
    +'<circle cx="176" cy="284" r="10" fill="'+C.red+'"/>'
    +swTag(176,392,L("مشفر","encoder"),C.blue);
  }else if(fb.s3==="force"){
   s+='<rect x="130" y="360" width="92" height="56" rx="12" fill="#17323c" stroke="'+C.blue+'" stroke-width="3"/>'
    +swTag(176,452,L("حساس قوة","force sensor"),C.blue);
  }else if(fb.s3==="photogate"){
   [250,620].forEach(function(px){
    s+='<line x1="'+px+'" y1="438" x2="'+px+'" y2="330" stroke="url(#swSteelV)" stroke-width="8"/>'
     +'<rect x="'+(px-24)+'" y="306" width="48" height="30" rx="9" fill="#17323c" stroke="'+C.acc+'" stroke-width="2.5"/>'
     +'<circle cx="'+px+'" cy="321" r="7" fill="'+C.red+'"/>';});
   s+=swTag(435,286,L("بوابات ضوئية","photogates"),C.mut);
  }
  s+=swVec(430,300,430+70+180*p,300,C.amber,7,"F",470+90*p,280)
   +swVec(430,258,430+50+150*q,258,C.acc,5,"a",460+75*q,240)
   +(fault?swTag(480,206,L("بناء غير متوافق أو احتكاك مش معوّض","incompatible build or uncompensated friction"),C.amber):"");
 }else{
  s+=swTrack(90,438,760,0)+swGlider(360,380,"m");
 }
 s+=swPlate(480,158,d.formula,acc)+swFault(ready);
 return s;
}

function sceneSVG(scr,d,x,y,ph,opts){
 var set=d.set;
 var p=set.length>1?clamp((x-set[0])/((set[set.length-1]-set[0])||1),0,1):0.5;
 var ys=set.map(function(v){return trueY(d,v,0);});
 var y0=Math.min.apply(null,ys),y1=Math.max.apply(null,ys);
 var q=y1>y0?clamp((y-y0)/(y1-y0),0,1):0.5;
 d._x=x;d._y=y;
 var kind=kindOf(scr,d),body="";
 if(scr==="scr-serway")body=sceneSerway(d,p,q,ph,!opts||opts.ready!==false);
 else if(d.scene==="circuit")body=sceneCircuit(kind,d,p,q,ph);
 else if(d.scene==="optics"||d.scene==="modern"&&kind==="doubleslit")body=sceneOptics(kind,d,p,q,ph);
 else if(d.scene==="modern")body=sceneModern(kind,d,p,q,ph);
 else if(d.scene==="thermo")body=scr==="scr-cengel"
   ?sceneThermoCengel(kind,d,p,q,ph,!opts||opts.ready!==false)
   :sceneThermoLegacy(kind,d,p,q,ph);
 else if(d.scene==="arduino")body=sceneArduino(kind,d,p,q,ph);
 else if(d.scene==="wave")body=sceneWave(kind,d,p,q,ph);
 else body=sceneMech(kind,d,p,q,ph);
 var chrome=readout(24,20,EN()?d.xEn:d.xAr,x,d.xu,C.line)
  +scaleReadout(606,16,EN()?d.yEn:d.yAr,y,d.yu,scr+"-"+d.u+"-"+d.l+"-"+x,d.dec);
 return '<svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'
  +esc(EN()?d.tEn:d.tAr)+'">'
  +(scr==="scr-cengel"||scr==="scr-serway"?body+chrome:chrome+body)+'</svg>';
}
function graphSVG(d,rows,fit){
 var W=720,H=380,pad=72;
 var raw=(d.model==="lin"||d.model==="step45"||d.model==="xor");
 function U(x){return raw?x:f(d.model,x);}
 var us=d.set.map(U);
 var u0=Math.min.apply(null,us),u1=Math.max.apply(null,us);
 if(u1===u0)u1=u0+1;
 var ys=rows.map(function(r){return yFit(d,r);});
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
 if(fit&&rows.length){
  var ru=rows.map(function(r){return U(r.x);});
  var fu0=Math.min.apply(null,ru),fu1=Math.max.apply(null,ru);
  s+='<line x1="'+X(fu0)+'" y1="'+Y(fit.slope*fu0+fit.inter)+'" x2="'+X(fu1)+'" y2="'+Y(fit.slope*fu1+fit.inter)+'" stroke="#2fd4a7" stroke-width="3.5"/>';
 }
 rows.forEach(function(r){
  s+='<circle cx="'+X(U(r.x))+'" cy="'+Y(yFit(d,r))+'" r="7" fill="#e8a33d" stroke="#fff" stroke-width="2"/>';
 });
 var xlab=transformLabel(d);
 s+='<text x="'+(W/2)+'" y="'+(H-8)+'" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">'
  +esc(xlab)+'</text>'
  +'<text x="18" y="'+(H/2)+'" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" transform="rotate(-90 18 '+(H/2)+')">'
  +esc(d.yTransform==="ln"?"ln "+(EN()?d.yEn:d.yAr):(EN()?d.yEn:d.yAr)+unitParen(d.yu))+'</text></svg>';
 return s;
}
function transformLabel(d){
 var x=EN()?d.xEn:d.xAr,u=d.xu?" ("+d.xu+")":"";
 switch(d.model){
  case "sq":return x+"²"+(d.xu?" ("+d.xu.split("/").map(function(part){return part+"²";}).join("/")+")":"");
  case "inv":return "1 / "+x+(d.xu?" (1/"+d.xu+")":"");
  case "inv2":return "1 / "+x+"²"+(d.xu?" (1/"+d.xu+"²)":"");
   case "cube":return x+"³"+(d.xu?" ("+d.xu+"³)":"");
  case "inv4":return "1 / sin⁴(θ/2)";
  case "cos":return "cosθ";
  case "cos2":return "cos²θ";
  case "cos2pi":return "cos²(πΔ/λ)";
  case "cos2deg":return "cos²θ";
  case "sin":return "sinθ";
  case "log":return "log("+x+")";
  case "t4":return x+"⁴"+(d.xu?" ("+d.xu+"⁴)":"");
  case "pow04":return "("+x+")^-0.4";
  case "carnot600":return "−"+x+" / 600"+(d.xu?" ("+d.xu+")":"");
  case "cop300":return x+" / (300 − "+x+")"+(d.xu?" ("+d.xu+")":"");
  case "sqrt":return "√"+x;
  case "expdecay":return "e^(−t/τ)";
  case "expris":return "1−e^(−t/τ)";
  case "diode":return "e^((V−0.65)/0.05)";
  case "load":return "Rm/(Rm+Rs) (Rm = 10 kΩ)";
  case "mosfet":return "(Vgs−Vth)² (V²)";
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
var bbOrient={locked:false,fs:false};
function bbRestoreOrientation(){
 try{if(bbOrient.locked&&screen.orientation&&screen.orientation.unlock)screen.orientation.unlock();}catch(e){}
 bbOrient.locked=false;
 try{if(bbOrient.fs&&document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen();}catch(e){}
 bbOrient.fs=false;
}
function close(){
 if(rafId){cancelAnimationFrame(rafId);rafId=null;}
 bbRestoreOrientation();
 if(overlay){overlay.remove();overlay=null;document.body.style.overflow="";}
 try{if(window.__ORB_BOOK_GATE_REFRESH)window.__ORB_BOOK_GATE_REFRESH();}catch(e){}
 try{if(window.__ORB_BOOK_GATE)window.__ORB_BOOK_GATE.decorate();}catch(e){}
}
/* ===== Arena standard template (2026-12-15, Mohamed approved) =====
   One shared bench template for all five books, book by book:
   entry card with book identity, aim, live miniature, facts and
   collapsed apparatus/steps/precautions; prediction checkpoint;
   fixed six-stage flow with physical gates (setup, measure, table,
   graph, extract, finish); hand drag on a detent rail, no preset
   value buttons and no sliders for physical quantities; typed
   readings graded against the displayed snapshot; scatter by
   instrument class (deterministic scales stay still, noisy
   detectors vary on repeat); two causable setup errors with
   visible symptoms and recovery; mechanism representation per
   book live in the scene; ordered sensed Orbi steps with a hint
   ladder; exam lock with no Orbi and no theory; composite grade
   15/20/15/20/20/10 with the largest lost-mark cause named.
   Workspace organisation mirrors the core experiments: HUD with
   the six-step flow, apparatus dominating, glass control bar,
   dock with record attached on top, drawers, glass menu. */
var BB_META={
 "scr-serway":{book:"Physics for Scientists and Engineers",author:"Serway & Jewett",cls:"bk-serway",tAr:"أساسيات الفيزياء",tEn:"Physics Fundamentals"},
 "scr-hecht":{book:"Optics",author:"Eugene Hecht",cls:"bk-measure",tAr:"البصريات",tEn:"Optics"},
 "scr-cengel":{book:"Thermodynamics: An Engineering Approach",author:"Yunus A. Cengel · Michael A. Boles",cls:"bk-rashid",tAr:"الديناميكا الحرارية",tEn:"Thermodynamics"},
 "scr-floyd":{book:"Electronic Devices",author:"Thomas L. Floyd",cls:"bk-floyd",tAr:"الدوائر والإلكترونيات",tEn:"Circuits and Electronics"},
 "scr-arduino":{book:"Programming Arduino",author:"Simon Monk",cls:"bk-arduino",tAr:"أردوينو والروبوتات",tEn:"Arduino and Robotics"}
};
var HECHT_CLASS={snell:"D",tir:"D",prism:"D",fiber:"A",lens:"D",
 rays:"A",compound:"D",aberration:"A",coherence:"N",thinfilm:"D",
 michelson:"D",rings:"A",singleslit:"A",doubleslit:"A",grating:"D",
 airy:"A",malus:"N",brewster:"D",birefringence:"A",polarimeter:"D",
 laser:"N",coherdecay:"N",spectrometer:"D",spectrum:"D",poynting:"N",
 radpressure:"A",photonflux:"N",absorption:"N",fourier:"D",
 hologram:"D",nonlinear:"N",spatialcoh:"A",freeoptics:"D"};
/* Cengel instrument classes (Arena tranche): D is a deterministic
   state or table quantity (Carnot and COP ceilings, adiabatic
   ratio, saturation table, quality) identical at a fixed setting;
   A is an analogue gauge, column or dial whose needle scatters
   about a division; N is a noisy thermal sensor (load cell,
   thermocouple, heat-flux, flow meter) with sigma 0.6 percent of
   reading plus 0.6 least count, so repeats change the last digit. */
var CENGEL_CLASS={tank:"N",manometer:"A",density:"A",boyle:"A",
 heater:"N",conduction:"N",convection:"N",radiation:"N",piston:"A",
 enthalpy:"N",phase:"N",joule:"N",isothermal:"N",adiabatic:"D",
 pv:"A",expansion:"A",engine:"N",carnot:"D",entropy:"N",cycles:"N",
 fridge:"N",cop:"D",heatpump:"N",insulation:"N",saturation:"D",
 quality:"D",massbalance:"N",nozzle:"A",exergy:"N",humidity:"N",
 combustion:"N",mach:"A",freethermo:"D"};
/* Serway instrument classes (Arena tranche): D is a deterministic
   scale or geometry quantity (vernier coincidence, force-table
   components, protractor dot product, Bohr levels, f-lambda for
   light) identical at a fixed setting; A is an analogue ruler,
   timer, dial or gauge whose needle scatters about a division;
   N is a noisy balance, force sensor, meter, photodetector or
   counter (Poisson sigma sqrt(N) on counts) whose last digit
   changes on repeats. */
var SERWAY_CLASS={rod:"N",caliper:"D",vectors:"D",dot:"D",track:"A",
 accel:"A",freefall:"A",projectile:"A",force:"A",action:"N",
 friction:"N",buoyancy:"N",work:"A",ramp:"A",power:"N",collision:"N",
 rotation:"A",flywheel:"A",torque:"A",angular:"A",pendulum:"A",
 string:"A",standing:"A",sound:"A",ohm:"N",kirchhoff:"N",coil:"N",
 induction:"N",doubleslit:"N",photoelectric:"N",bohr:"D",
 rutherford:"N",pressure:"A",venturi:"A",heater:"N",gaslaw:"N",
 emwave:"D",muon:"N",decay:"N",freemech:"N"};
function bbClass(scr,d){
 var kind=kindOf(scr,d);
 if(scr==="scr-serway")return SERWAY_CLASS[kind]||"A";
 if(scr==="scr-hecht")return HECHT_CLASS[kind]||"N";
 if(scr==="scr-cengel")return CENGEL_CLASS[kind]||"N";
 if(["caliper","vectors","dot","logic","truth","board","blink","serial","eeprom","pwmled","pot","servo","robot","linefollow","baud","i2c","battery"].indexOf(kind)>=0)return "D";
 if(d.scene==="optics"||d.scene==="thermo"||d.scene==="circuit")return "N";
 if(d.scene==="arduino")return "N";
 return "A";
}

/* Arduino mechanism card per bench: the real pin, the real set-up
   action, what its absence does to the reading, the executing
   sketch, and the two wrong precautions that must not be ticked.
   This is what makes an Arduino bench an Arduino bench: code and
   wiring state, not a renamed generic scene. */
var ARD_META={
 board:{pin:"A0",setupAr:"وصّل GND مشترك وخلي A0 مدخل تناظري",setupEn:"Common GND, A0 as analog input",doneAr:"A0 وGND جاهزين",doneEn:"A0 + GND ready",
  faultAr:"من غير GND مشترك قراءة A0 عائمة وبتقفز",faultEn:"Without common GND the A0 reading floats and jumps",
  measAr:"غيّر جهد A0 بالسحب، واقرأ عدات ADC الصحيحة من المقياس وسجلها.",measEn:"Drag the A0 voltage, read the whole ADC counts on the scale, and record them.",
  code:["void setup() {","  Serial.begin(9600);","}","void loop() {","  int v = analogRead(A0);","  Serial.println(v);","  delay(200);","}"],setupLine:1,
  bad:[["اضبط A0 على OUTPUT قبل القراءة","Set A0 to OUTPUT before reading"],["ادخل 12 V مباشرة على A0","Feed 12 V straight into A0"]]},
 blink:{pin:"D13",setupAr:"اضبط pinMode(13, OUTPUT) في setup",setupEn:"pinMode(13, OUTPUT) in setup",doneAr:"D13 OUTPUT",doneEn:"D13 OUTPUT",
  faultAr:"من غير OUTPUT الليد ما بيومضش",faultEn:"Without OUTPUT the LED never blinks",
  measAr:"غيّر delay بالسحب، وقِس زمن الومضة الكاملة وسجله.",measEn:"Drag the delay value, measure the full blink period, and record it.",
  code:["void setup() {","  pinMode(13, OUTPUT);","}","void loop() {","  digitalWrite(13, HIGH);","  delay({x});","  digitalWrite(13, LOW);","  delay({x});","}"],setupLine:1,
  bad:[["حط pinMode جوه loop كل دورة","Put pinMode inside loop every cycle"],["حط delay في setup بس","Put the delay only in setup"]]},
 led:{pin:"bench supply",setupAr:"راجع قطبية الليد ومقاومة 220 أوم وحد التيار",setupEn:"Check LED polarity, 220 ohm resistor, current limit",doneAr:"القطبية والمقاومة صح",doneEn:"Polarity + resistor correct",
  faultAr:"قطبية معكوسة أو مقاومة غايبة: مفيش تيار آمن",faultEn:"Reversed polarity or no resistor: no safe current",
  measAr:"ارفع جهد مصدر البنش بالسحب فوق Vf، واقرأ تيار الليد وسجله.",measEn:"Drag the bench supply above Vf, read the LED current, and record it.",
  code:["// bench supply sweep, LED + 220 ohm","float i = (v - 2.0) / 220.0;","// ammeter in series reads i"],setupLine:0,
  bad:[["وصّل الليد من غير مقاومة تحديد تيار","Wire the LED with no current-limiting resistor"],["اعكس القطبية عشان تقيس Vf","Reverse polarity to measure Vf"]]},
 button:{pin:"D2",setupAr:"وصّل Rpull إلى 5V والزر إلى GND وD2 INPUT",setupEn:"Rpull to 5 V, button to GND, D2 INPUT",doneAr:"السحب والزر موصولين",doneEn:"Pull-up + button wired",
  faultAr:"من غير مقاومة سحب الطرف عائم والتيار صفر",faultEn:"Without the pull-up the pin floats and current is zero",
  measAr:"بدّل Rpull بالسحب، اضغط الزر في المشهد، واقرأ تياره وسجله.",measEn:"Drag Rpull, press the button in the scene, read its current, and record it.",
  code:["void setup() {","  pinMode(2, INPUT); // external pull-up","}","void loop() {","  int b = digitalRead(2); // LOW pressed","  delay(20);","}"],setupLine:1,
  bad:[["سيب D2 عائم من غير مقاومة سحب","Leave D2 floating with no pull resistor"],["اقصر 5V مع GND بالزر","Short 5 V to GND through the button"]]},
 pwmled:{pin:"D9",setupAr:"اضبط pinMode(9, OUTPUT) لطرف PWM",setupEn:"pinMode(9, OUTPUT) on the PWM pin",doneAr:"D9 PWM جاهز",doneEn:"D9 PWM ready",
  faultAr:"من غير OUTPUT مفيش موجة PWM على D9",faultEn:"Without OUTPUT there is no PWM wave on D9",
  measAr:"غيّر analogWrite بالسحب، واقرأ الجهد المتوسط وسجله.",measEn:"Drag analogWrite, read the average voltage, and record it.",
  code:["void setup() {","  pinMode(9, OUTPUT);","}","void loop() {","  analogWrite(9, {x});","  delay(100);","}"],setupLine:1,
  bad:[["توقع جهد DC ناعم على الأوسيلوسكوب","Expect smooth DC on the oscilloscope"],["اكتب analogWrite(9, 1000)","Write analogWrite(9, 1000)"]]},
 pot:{pin:"A0",setupAr:"وصّل طرفي المقاومة 5V وGND والمتحرك إلى A0",setupEn:"Pot ends to 5 V/GND, wiper to A0",doneAr:"المتحرك على A0",doneEn:"Wiper on A0",
  faultAr:"المتحرك مش على A0: القراءة عائمة",faultEn:"Wiper not on A0: the reading floats",
  measAr:"دوّر المقاومة بالسحب لزاوية، واقرأ عدات ADC وسجلها.",measEn:"Drag the knob to an angle, read the ADC counts, and record them.",
  code:["void setup() {","  Serial.begin(9600);","}","void loop() {","  int raw = analogRead(A0);","  int angle = map(raw, 0, 1023, 0, 180);","  Serial.println(angle);","}"],setupLine:1,
  bad:[["اقصر المتحرك مع 5V","Short the wiper to 5 V"],["وصّل المتحرك بطرف رقمي واقرأ analogRead","Wire the wiper to a digital pin and analogRead it"]]},
 ldr:{pin:"A1",setupAr:"وصّل مقسم LDR ونقطة وسطه إلى A1",setupEn:"LDR divider midpoint to A1",doneAr:"المقسم على A1",doneEn:"Divider on A1",
  faultAr:"نقطة المقسم مش على A1: القراءة عائمة",faultEn:"Divider midpoint not on A1: the reading floats",
  measAr:"غيّر شدة الضوء بالسحب، استنى استقرار LDR، واقرأ العدات وسجلها.",measEn:"Drag the light level, let the LDR settle, read the counts, and record them.",
  code:["void setup() {","  Serial.begin(9600);","}","void loop() {","  int light = analogRead(A1);","  Serial.println(light);","  delay(200);","}"],setupLine:1,
  bad:[["غطي الحساس في كل القراءات","Cover the sensor for every reading"],["توقع قراءة خطية مع lux","Expect a reading linear in lux"]]},
 ultrasonic:{pin:"Trig D7 · Echo D8",setupAr:"Trig على D7 OUTPUT وEcho على D8 INPUT",setupEn:"Trig D7 OUTPUT, Echo D8 INPUT",doneAr:"Trig وEcho صح",doneEn:"Trig/Echo correct",
  faultAr:"Trig وEcho متبدلين: مفيش صدى راجع",faultEn:"Trig/Echo swapped: no echo comes back",
  measAr:"حرّك العائق بالسحب، واقرأ زمن Echo بالميكروثانية وسجله.",measEn:"Drag the obstacle, read the echo time in microseconds, and record it.",
  code:["void setup() {","  pinMode(7, OUTPUT); // Trig","  pinMode(8, INPUT);  // Echo","}","void loop() {","  digitalWrite(7, HIGH);","  long t = pulseIn(8, HIGH);","  long d = t / 58;","}"],setupLine:1,
  bad:[["وجّه الحساس لسطح ناعم مائل","Aim at a soft angled surface"],["انسى قسمة زمن الذهاب والعودة على 2","Forget to halve the round-trip time"]]},
 serial:{pin:"TX",setupAr:"Serial.begin(9600) والشاشة على نفس السرعة",setupEn:"Serial.begin(9600), monitor at same baud",doneAr:"Serial جاهز 9600",doneEn:"Serial ready 9600",
  faultAr:"من غير Serial.begin مفيش بايتات على الخط",faultEn:"Without Serial.begin no bytes reach the wire",
  measAr:"غيّر عدد خانات الطباعة بالسحب، وعد بايتات السطر كاملة وسجلها.",measEn:"Drag the digit count, count the whole line bytes, and record them.",
  code:["void setup() {","  Serial.begin(9600);","}","void loop() {","  Serial.println(value); // + CR + LF","  delay(500);","}"],setupLine:1,
  bad:[["اطبع في حلقة ضيقة من غير تأخير","Print in a tight loop with no delay"],["استخدم println لبيانات ثنائية خام","Use println for raw binary data"]]},
 servo:{pin:"D9",setupAr:"arm.attach(9) وتغذية خارجية وGND مشترك",setupEn:"arm.attach(9), external supply, common GND",doneAr:"السيرفو مربوط ومغذى",doneEn:"Servo attached + powered",
  faultAr:"من غير attach أو تغذية السيرفو ما بيتحركش",faultEn:"Without attach or power the servo does not move",
  measAr:"غيّر عرض النبضة بالسحب، واقرأ زاوية الذراع وسجلها.",measEn:"Drag the pulse width, read the arm angle, and record it.",
  code:["#include <Servo.h>","Servo arm;","void setup() {","  arm.attach(9);","}","void loop() {","  arm.writeMicroseconds({x});","  delay(300);","}"],setupLine:3,
  bad:[["غذّي سيرفو كبير من طرف إشارة","Power a large servo from a signal pin"],["عامل متوسط جهد PWM كأنه زاوية","Treat PWM average voltage as the angle"]]},
 robot:{pin:"D5 · D6 driver",setupAr:"وصّل D5 وD6 لمداخل سائق المحركات وOUTPUT",setupEn:"D5/D6 to motor-driver inputs, OUTPUT",doneAr:"السائق موصول",doneEn:"Driver wired",
  faultAr:"محرك على طرف إشارة مباشرة: مفيش دوران آمن",faultEn:"Motor straight on a signal pin: no safe drive",
  measAr:"غيّر فرق PWM بالسحب، واقرأ معدل دوران الروبوت وسجله.",measEn:"Drag the PWM difference, read the turning rate, and record it.",
  code:["void setup() {","  pinMode(5, OUTPUT); // left driver","  pinMode(6, OUTPUT); // right driver","}","void loop() {","  analogWrite(5, left);","  analogWrite(6, right);","}"],setupLine:1,
  bad:[["شغّل المحركات من أطراف الإشارة مباشرة","Drive motors straight from signal pins"],["PWM متساوي لانعطاف حاد","Equal PWM for a sharp turn"]]},
 linefollow:{pin:"D5 · D6 driver",setupAr:"ثبّت ارتفاع الحساسين ووصّل سائق المحركات",setupEn:"Fix sensor height, wire the motor driver",doneAr:"الحساسات والسائق جاهزين",doneEn:"Sensors + driver ready",
  faultAr:"ارتفاع حساس متغير أو سائق غايب: تصحيح صفر",faultEn:"Moving sensor height or no driver: zero correction",
  measAr:"زحزح الروبوت عن الخط بالسحب، واقرأ PWM التصحيح وسجله.",measEn:"Drag the robot off the line, read the correction PWM, and record it.",
  code:["void setup() {","  pinMode(5, OUTPUT);","  pinMode(6, OUTPUT);","}","void loop() {","  int err = left - right;","  int corr = Kp * err;","}"],setupLine:1,
  bad:[["غيّر ارتفاع الحساس في نص المعايرة","Change sensor height mid-calibration"],["حساس واحد لخطأ بإشارة","One sensor for a signed error"]]},
 baud:{pin:"TX",setupAr:"Serial.begin(9600) ووقف أي طباعة جانبية",setupEn:"Serial.begin(9600), stop side printing",doneAr:"الخط نظيف 9600",doneEn:"Clean 9600 line",
  faultAr:"من غير Serial.begin مفيش إرسال يتقاس",faultEn:"Without Serial.begin there is no transmission to time",
  measAr:"غيّر عدد البايتات بالسحب، واقرأ زمن الإرسال وسجله.",measEn:"Drag the byte count, read the transmission time, and record it.",
  code:["void setup() {","  Serial.begin(9600);","}","void loop() {","  long t0 = micros();","  Serial.write(buf, {x});","  long dt = micros() - t0;","}"],setupLine:1,
  bad:[["اعتبر 9600 baud يعني 9600 بايت/ثانية","Treat 9600 baud as 9600 bytes/s"],["زوّد طباعة جانبية وانت بتوقّت","Add side printing while timing"]]},
 i2c:{pin:"SDA · SCL",setupAr:"مقاومات سحب 4.7k على SDA وSCL إلى 5V",setupEn:"4.7k pull-ups on SDA/SCL to 5 V",doneAr:"السحب موجود",doneEn:"Pull-ups present",
  faultAr:"من غير سحب الناقل عالق ومفيش نقل",faultEn:"Without pull-ups the bus sticks and nothing transfers",
  measAr:"غيّر تردد SCL بالسحب، واقرأ زمن كتابة 32 بايت وسجله.",measEn:"Drag the SCL frequency, read the 32-byte write time, and record it.",
  code:["#include <Wire.h>","void setup() {","  Wire.begin();","  Wire.setClock({x}000L);","}","void loop() {","  Wire.beginTransmission(0x68);","  Wire.write(buf, 32);","  Wire.endTransmission();","}"],setupLine:3,
  bad:[["احذف مقاومات سحب SDA وSCL","Omit the SDA/SCL pull-up resistors"],["انسى بايت العنوان وبتات الإقرار","Forget the address byte and ACK bits"]]},
 eeprom:{pin:"EEPROM",setupAr:"وزّع الكتابة على خلايا واكتب عند التغير بس",setupEn:"Spread writes over cells, write only on change",doneAr:"توزيع الكتابة جاهز",doneEn:"Wear spreading ready",
  faultAr:"نفس الخلية كل مرة: العمر بينهار بسرعة",faultEn:"Same cell every time: lifetime collapses",
  measAr:"غيّر كتابات اليوم بالسحب، واقرأ العمر المتوقع للخلية وسجله.",measEn:"Drag writes per day, read the expected cell lifetime, and record it.",
  code:["#include <EEPROM.h>","void loop() {","  if (value != last) {","    EEPROM.update(addr, value);","    addr = (addr + 1) % 1024;","  }","}"],setupLine:4,
  bad:[["اكتب في EEPROM كل دورة loop","Write EEPROM every loop cycle"],["خزّن كل البيانات في خلية واحدة","Store everything in one cell"]]},
 battery:{pin:"5V rail",setupAr:"احسب تيار المنظم والمؤشرات وابدأ مشحون كامل",setupEn:"Count regulator/indicator current, start full",doneAr:"التيار الكلي محسوب",doneEn:"Total current counted",
  faultAr:"تجاهل تيار المنظم بيبالغ في عمر البطارية",faultEn:"Ignoring regulator current flatters battery life",
  measAr:"غيّر تيار الحمل بالسحب، واقرأ عمر البطارية وسجله.",measEn:"Drag the load current, read the battery life, and record it.",
  code:["void setup() {","  // measure total current draw","}","void loop() {","  sleep_enable();","  power_down(SLEEP_8S);","}"],setupLine:5,
  bad:[["تجاهل تيار المنظم والمؤشرات","Ignore regulator and indicator current"],["ابدأ ببطارية نص مشحونة","Start from a half-charged battery"]]},
 interrupt:{pin:"D2 · INT0",setupAr:"D2 INPUT_PULLUP وattachInterrupt على FALLING",setupEn:"D2 INPUT_PULLUP, attachInterrupt FALLING",doneAr:"المقاطعة مربوطة",doneEn:"Interrupt attached",
  faultAr:"من غير منع ارتداد العدات بتتضخم",faultEn:"Without debounce handling the counts inflate",
  measAr:"غيّر معدل الضغط بالسحب، واقرأ عدات المقاطعة في الثانية وسجلها.",measEn:"Drag the press rate, read interrupt counts per second, and record them.",
  code:["volatile long count = 0;","void onPress() { count++; }","void setup() {","  pinMode(2, INPUT_PULLUP);","  attachInterrupt(0, onPress, FALLING);","}","void loop() {","  // debounce here, not in the ISR","}"],setupLine:3,
  bad:[["استخدم delay وSerial جوه المقاطعة","Use delay and Serial inside the ISR"],["استطلع الزر ببطء عشان تعد الارتداد","Poll slowly to count bounce"]]},
 rssi:{pin:"RF module",setupAr:"ثبّت اتجاه الهوائي وارتفاعه بعيد عن المعدن",setupEn:"Fix antenna orientation/height, away from metal",doneAr:"الهوائي ثابت",doneEn:"Antenna fixed",
  faultAr:"هوائي متحرك أو معدن قريب بيضعف الإشارة",faultEn:"Moving antenna or nearby metal weakens the signal",
  measAr:"غيّر المسافة بالسحب، ومتوسط قراءات RSSI واقرأها وسجلها.",measEn:"Drag the distance, average the RSSI readings, and record the value.",
  code:["void setup() {","  Serial.begin(9600);","}","void loop() {","  int rssi = radio.getRSSI();","  Serial.println(rssi);","  delay(200);","}"],setupLine:1,
  bad:[["غيّر اتجاه الهوائي عند كل مسافة","Change antenna orientation at each distance"],["توقع RSSI خطي مع المسافة","Expect RSSI linear in distance"]]},
 freearduino:{pin:"D9 driver · D10 servo · D13 LED",setupAr:"افحص كل وصلة والسائق وGND قبل الطاقة",setupEn:"Check every wire, driver and GND before power",doneAr:"المنضدة جاهزة للطاقة",doneEn:"Bench ready for power",
  faultAr:"توصيل غلط أو محرك على طرف إشارة: مفيش دوران",faultEn:"Wrong wiring or motor on a signal pin: no drive",
  measAr:"غيّر analogWrite للمحرك بالسحب، واقرأ سرعة العجلة وسجلها.",measEn:"Drag analogWrite to the motor, read wheel speed, and record it.",
  code:["void setup() {","  pinMode(9, OUTPUT);  // motor driver","  pinMode(13, OUTPUT); // LED","  arm.attach(10);      // servo","}","void loop() {","  analogWrite(9, {x});","  digitalWrite(13, HIGH);","}"],setupLine:1,
  bad:[["شغّل المحرك من طرف إشارة مباشرة","Drive the motor straight from a signal pin"],["وصّل الطاقة قبل فحص التوصيلات","Apply power before checking wiring"]]}
};
function ardMeta(d){return ARD_META[kindOf("scr-arduino",d)]||ARD_META.board;}

/* Hecht mechanism card per bench (Arena round, 2026-12-15): the real
   optical set-up action for this chapter, what its absence does to
   the reading (simulated in displayed()), the ordered measurement
   instruction Orbi speaks, two wrong precautions that must not be
   ticked, and the Hecht chapter the bench is born from. This is
   what makes a Hecht bench a Hecht bench: a live ray through real
   elements, not a renamed generic scene. */
var HECHT_META={
 snell:{chap:"Hecht, Optics, Ch. 4",fx:"s82",
  setup:["مرّر الشعاع بمركز الوجه المستوي وقِس الزوايا من العمودي","Pass the ray through the centre of the flat face and measure angles from the normal"],
  done:["الشعاع على المركز والزوايا من العمودي","Ray centred, angles from the normal"],
  fault:["شعاع بره المركز بينكسر مرتين فجيب زاوية الانكسار بيطلع أصغر من الحقيقي","An off-centre ray bends twice, so sin(refraction) reads too small"],
  meas:["زوّد جيب زاوية السقوط بالسحب، واقرأ جيب زاوية الانكسار من المؤشر وسجله بنفسك.","Drag sin(incidence) up, read sin(refraction) from the needle, and record it yourself."],
  bad:[["قِس الزاوية من سطح الفصل مش من العمودي","Measure the angle from the surface, not the normal"],["زوّد زاوية السقوط لحد ٩٠ درجة عشان الدقة","Push incidence to 90 degrees for accuracy"]]},
 tir:{chap:"Hecht, Optics, Ch. 4",fx:"s90",
  setup:["ابدأ من الوسط الأكبر معاملًا وراقب الشعاع المنكسر وهو بيرعى السطح","Start in the denser medium and watch the refracted ray graze the surface"],
  done:["السقوط من الداخل والرعي واضح","Internal incidence, grazing ray visible"],
  fault:["من غير لحظة الرعي بتسجل زاوية قبل الحرجة فجيبها أصغر من الحقيقي","Without the grazing moment you record before critical, so its sine reads too small"],
  meas:["لكل معامل عينة معلوم، زوّد السقوط الداخلي لحد الرعي واقرأ جيب الزاوية الحرجة وسجله.","For each known sample index, raise internal incidence to grazing, read sin(critical angle), and record it."],
  bad:[["اعمل الانعكاس الكلي من وسط أصغر لأكبر","Get total reflection going from lower to higher index"],["اختفاء الشعاع وحده دليل كافي على الحرجة","The ray disappearing alone proves the critical angle"]]},
 prism:{chap:"Hecht, Optics, Ch. 5",fx:"abs1.2",
  setup:["دوّر المنشور لحد ما الانحراف يقف ويرجع، دي نقطة الانحراف الأصغر","Turn the prism until deviation stops and reverses: that is minimum deviation"],
  done:["المنشور عند الانحراف الأصغر","Prism at minimum deviation"],
  fault:["بره الانحراف الأصغر الزاوية المقاسة أكبر من الأصغر الحقيقية","Off minimum deviation the measured angle is larger than the true minimum"],
  meas:["بدّل مرشح اللون بالسحب، واقرأ زاوية الانحراف الأصغر لكل طول موجي وسجلها.","Drag through the colour filters, read minimum deviation at each wavelength, and record it."],
  bad:[["قِس الانحراف عند أي وضع للمنشور","Measure deviation at any prism position"],["الأحمر ينحرف أكثر من الأزرق دايمًا","Red always deviates more than blue"]]},
 fiber:{chap:"Hecht, Optics, Ch. 4",fx:"s85",
  setup:["حاذِ وجه خروج الليف عموديًا على الشاشة وقِس المسافة من وجه الخروج","Face the fibre exit squarely at the screen and measure distance from the exit face"],
  done:["وجه الليف محاذى والمسافة من الخروج","Fibre face aligned, distance from exit"],
  fault:["شاشة مائلة بتقطع المخروط بيضاويًا فنصف قطر البقعة بيطلع أصغر","A tilted screen cuts the cone elliptically, so the spot radius reads too small"],
  meas:["حرّك الشاشة بالسحب لمسافات متباعدة، واقرأ نصف قطر البقعة المضيئة وسجله.","Drag the screen to spread distances, read the bright spot radius, and record it."],
  bad:[["قِس المسافة من مصدر الضوء مش من وجه الليف","Measure distance from the source, not the fibre face"],["اثنِ الليف جامد عشان البقعة تكبر","Bend the fibre hard to enlarge the spot"]]},
 lens:{chap:"Hecht, Optics, Ch. 6",fx:"s88",
  setup:["حاذِ مراكز الجسم والعدسة والشاشة على محور بصري واحد","Align object, lens and screen centres on one optical axis"],
  done:["المحور البصري مستقيم","Optical axis straight"],
  fault:["شاشة بره مستوى الصورة بتدي مقلوب مسافة صورة أصغر من الحقيقي","A screen off the image plane gives a reciprocal image distance that reads too small"],
  meas:["حرّك الجسم بالسحب، حرّك الشاشة لحد ما الصورة تحتد، واقرأ مقلوب مسافة الصورة وسجله.","Drag the object, move the screen until the image sharpens, read reciprocal image distance, and record it."],
  bad:[["قِس مسافة الصورة من الشاشة لطرف الترابيزة","Measure image distance from screen to table edge"],["الصورة الحقيقية دايمًا معتدلة","A real image is always upright"]]},
 rays:{chap:"Hecht, Optics, Ch. 6",fx:"s88",
  setup:["ثبّت مسافتي الجسم والصورة وخلّي الأسهم على المحور","Fix object and image distances and keep the arrows on the axis"],
  done:["المسافات ثابتة والأسهم على المحور","Distances fixed, arrows on axis"],
  fault:["سهم بره المحور صورته مشوّهة فارتفاعها بيطلع أصغر","An off-axis arrow images with distortion, so its height reads too small"],
  meas:["غيّر ارتفاع الجسم بالسحب، واقرأ ارتفاع الصورة المقلوبة من المقياس وسجله.","Drag the object height, read the inverted image height from the scale, and record it."],
  bad:[["ارسم شعاعًا واحدًا بس لتحديد الصورة","Draw only one ray to locate the image"],["التكبير السالب يعني صورة معتدلة","Negative magnification means an upright image"]]},
 compound:{chap:"Hecht, Optics, Ch. 6",fx:"s92",
  setup:["الزق العدستين بلا فجوة هواء بينهما على نفس المحور","Put the lenses in contact with no air gap, on the same axis"],
  done:["العدستان متلاصقتان","Lenses in contact"],
  fault:["فجوة هواء بين العدستين بتقلل القدرة المجمعة عن مجموع القدرتين","An air gap between the lenses makes combined power less than the sum"],
  meas:["بدّل قدرة العدسة التانية بالسحب، واقرأ القدرة المجمعة من موضع البؤرة وسجلها.","Drag the second lens power, read combined power from the focal position, and record it."],
  bad:[["اجمع البعدين البؤريين بدل القدرتين","Add the focal lengths instead of the powers"],["عدسة مفرّقة قدرتها موجبة","A diverging lens has positive power"]]},
 aberration:{chap:"Hecht, Optics, Ch. 6",fx:"s150",
  setup:["وسّط القزحية على محور العدسة وثبّت الشاشة عند بؤرة الأشعة المحورية","Centre the iris on the lens axis and fix the screen at the paraxial focus"],
  done:["القزحية موسّطة والشاشة عند البؤرة","Iris centred, screen at focus"],
  fault:["قزحية بره المركز بتزوّد التمويه فوق الزيغ الكروي نفسه","An off-centre iris adds blur beyond spherical aberration itself"],
  meas:["افتح القزحية بالسحب لقطر أكبر، واقرأ قطر بقعة التمويه على الشاشة وسجله.","Drag the iris to a wider aperture, read the blur spot diameter on the screen, and record it."],
  bad:[["افتح القزحية على الآخر عشان الحدة تزيد","Open the iris fully to sharpen the image"],["الزيغ الكروي بيختفي بضوء أبيض","Spherical aberration vanishes in white light"]]},
 coherence:{chap:"Hecht, Optics, Ch. 7",fx:"off6",
  setup:["عادل ذراعي التداخل وابدأ من فرق مسار صفر عند ألمع هدبة","Equalise the two arms and start at zero path difference on the brightest fringe"],
  done:["الذراعان متعادلان والبداية من الصفر","Arms equalised, starting at zero"],
  fault:["نور أوضة داخل على الكاشف بيرفع قاع الشدة فالهدب ما بتنطفيش","Room light on the detector lifts the intensity floor, so fringes never extinguish"],
  meas:["حرّك المرآة بالسحب لفرق مسار جديد، واقرأ شدة الهدبة من الكاشف وسجلها.","Drag the mirror to a new path difference, read fringe intensity from the detector, and record it."],
  bad:[["زوّد فرق المسار على الآخر عشان الهدب أوضح","Maximise path difference for clearer fringes"],["الشدة بتتلاشى عند فرق مسار طول موجي كامل","Intensity vanishes at one full wavelength of path difference"]]},
 thinfilm:{chap:"Hecht, Optics, Ch. 9",fx:"s108",
  setup:["ثبّت زاوية السقوط والطول الموجي عند 550 nm طول القياس","Fix incidence angle and wavelength at 550 nm for the whole run"],
  done:["الزاوية والطول الموجي ثابتان","Angle and wavelength fixed"],
  fault:["سقوط مائل بيطوّل المسار جوه الغشاء فالسماكة المستنتجة بتطلع أكبر","Oblique incidence lengthens the path in the film, so inferred thickness reads too large"],
  meas:["عدّ رتبة الهدبة المضيئة بالسحب، واقرأ سماكة الغشاء المقابلة وسجلها.","Drag through bright-fringe orders, read the matching film thickness, and record it."],
  bad:[["غيّر الطول الموجي بين الرتب","Change wavelength between orders"],["أول هدبة مضيئة سماكتها صفر","The first bright fringe has zero thickness"]]},
 michelson:{chap:"Hecht, Optics, Ch. 9",fx:"s90",
  setup:["حاذِ المرآتين لحد ما البقعتان المنعكستان تتراكبا تمامًا","Align both mirrors until the two reflected spots overlap exactly"],
  done:["البقعتان متراكبتان","Spots overlapped"],
  fault:["محاذاة ناقصة بتضيّع هدبًا من العد فالعدد بيطلع أصغر من الحقيقي","Poor alignment loses fringes from the count, so it reads too small"],
  meas:["حرّك المرآة المتحركة بالسحب، وعدّ الهدب العابرة واقرأ عددها وسجله.","Drag the moving mirror, count the passing fringes, read the count, and record it."],
  bad:[["حرّك المرآتين معًا بنفس المقدار","Move both mirrors together by the same amount"],["هدبة واحدة تعني إزاحة طول موجي كامل","One fringe means a full wavelength of displacement"]]},
 rings:{chap:"Hecht, Optics, Ch. 9",fx:"s110",
  setup:["نظّف سطحي العدسة واللوح ووسّط نقطة التلامس في مجال الرؤية","Clean lens and plate surfaces and centre the contact point in view"],
  done:["السطحان نضيفان والتلامس موسّط","Surfaces clean, contact centred"],
  fault:["تراب عند التلامس بيرفع العدسة فمربع نصف قطر الحلقة بيطلع أكبر","Dust at the contact lifts the lens, so ring radius squared reads too large"],
  meas:["انتقل لرتبة حلقة أعلى بالسحب، واقرأ مربع نصف قطرها وسجله.","Drag to a higher ring order, read its radius squared, and record it."],
  bad:[["اضغط العدسة جامد عشان الحلقات تثبت","Press the lens hard to fix the rings"],["مركز النمط مضيء في الضوء المنعكس","The pattern centre is bright in reflected light"]]},
 singleslit:{chap:"Hecht, Optics, Ch. 10",fx:"s85",
  setup:["اجعل السقوط عموديًا على الشق والشاشة موازية له تمامًا","Make incidence normal to the slit and the screen parallel to it"],
  done:["سقوط عمودي وشاشة موازية","Normal incidence, parallel screen"],
  fault:["شاشة مائلة بتضغط النمط فعرض القمة المركزية بيطلع أصغر","A tilted screen compresses the pattern, so central maximum width reads too small"],
  meas:["ضيّق الشق أو وسّعه بالسحب، واقرأ عرض القمة المركزية على الشاشة وسجله.","Drag the slit narrower or wider, read central maximum width on the screen, and record it."],
  bad:[["شق أوسع يعني قمة مركزية أوسع","A wider slit means a wider central maximum"],["أول حد أدنى عند قلب القمة المركزية","The first minimum sits at the centre of the central maximum"]]},
 doubleslit:{chap:"Hecht, Optics, Ch. 10",fx:"s85",
  setup:["اجعل السقوط عموديًا والشقين مضاءين بالتساوي من نفس الموجة","Make incidence normal and illuminate both slits equally from one wavefront"],
  done:["سقوط عمودي وإضاءة متساوية","Normal incidence, equal illumination"],
  fault:["شق ألمع من التاني بيضعف تباين الهدب فالمسافة بينها بتتقاس أصغر","One slit brighter than the other weakens fringe contrast, so spacing reads too small"],
  meas:["قرّب الشقين أو بعّدهما بالسحب، واقرأ المسافة بين هدبتين متتاليتين وسجلها.","Drag the slits closer or farther, read the spacing between consecutive fringes, and record it."],
  bad:[["شقان أبعد يعني هدب أوسع","Farther slits mean wider fringes"],["غطِّ شقًا واحدًا عشان الهدب أوضح","Cover one slit for clearer fringes"]]},
 grating:{chap:"Hecht, Optics, Ch. 10",fx:"s90",
  setup:["اجعل السقوط عموديًا على المحزوز وصفّر التلسكوب على الرتبة صفر","Make incidence normal to the grating and zero the telescope on zero order"],
  done:["سقوط عمودي والصفر على الرتبة صفر","Normal incidence, zero on zero order"],
  fault:["سقوط مائل بيزيح الرتب فجيب زاوية الحيود بيطلع أصغر من الحقيقي","Oblique incidence shifts the orders, so sin(diffraction angle) reads too small"],
  meas:["انتقل لرتبة حيود أعلى بالسحب، واقرأ جيب زاوية الحيود وسجله بنفسك.","Drag to a higher diffraction order, read sin(diffraction angle), and record it yourself."],
  bad:[["قِس الزاوية من سطح المحزوز","Measure the angle from the grating surface"],["رتبة أعلى تعني زاوية أصغر","Higher order means a smaller angle"]]},
 airy:{chap:"Hecht, Optics, Ch. 10",fx:"s88",
  setup:["وسّط الفتحة الدائرية على المحور وثبّت بعد الشاشة البؤري","Centre the circular aperture on the axis and fix the focal screen distance"],
  done:["الفتحة موسّطة والبعد ثابت","Aperture centred, distance fixed"],
  fault:["فتحة بره المحور بتشوّه قرص آيري فنصف قطره بيطلع أصغر","An off-axis aperture distorts the Airy disk, so its radius reads too small"],
  meas:["غيّر قطر الفتحة بالسحب، واقرأ نصف قطر قرص آيري على الشاشة وسجله.","Drag the aperture diameter, read the Airy disk radius on the screen, and record it."],
  bad:[["فتحة أكبر يعني قرص آيري أكبر","A larger aperture means a larger Airy disk"],["حد التحليل بيتحسن بتقصير البعد البؤري بس","Resolution improves only by shortening focal length"]]},
 malus:{chap:"Hecht, Optics, Ch. 8",fx:"abs0.15",
  setup:["صفّر المحلل عند أقصى نفاذ وغطِّ الكاشف من نور الأوضة","Zero the analyzer at maximum transmission and cover the detector from room light"],
  done:["المحلل مصفّر والكاشف متغطي","Analyzer zeroed, detector covered"],
  fault:["غطاء الكاشف مفتوح: نور الأوضة بيضيف خط أساس 0.15 mW، فالانطفاء ما بيوصلش لقاع التسرب","Detector cover off: room light adds a 0.15 mW baseline, so extinction never reaches the leakage floor"],
  meas:["دوّر حلقة المحلل بالسحب لزاوية جديدة، استنى استقرار مقياس القدرة، واقرأ الشدة وسجلها.","Drag the analyzer ring to a new angle, let the power meter settle, read intensity, and record it."],
  bad:[["دوّر المستقطب الأول بدل المحلل طول القياس","Rotate the first polarizer instead of the analyzer throughout"],["الشدة بتنعدم عند زاوية ٤٥ درجة","Intensity vanishes at 45 degrees"]]},
 brewster:{chap:"Hecht, Optics, Ch. 8",fx:"s112",
  setup:["نظّف السطح العازل وحدّد مستوى السقوط قبل ما تدوّر","Clean the dielectric surface and define the plane of incidence before rotating"],
  done:["السطح نضيف ومستوى السقوط محدد","Surface clean, incidence plane defined"],
  fault:["سطح مترّب بيشتت المنعكس فمماس زاوية بروستر بيطلع أكبر","A dusty surface scatters the reflection, so tan(Brewster angle) reads too large"],
  meas:["بدّل معامل وسط السقوط بالسحب، دوّر لحد انطفاء المنعكس، واقرأ مماس زاوية بروستر وسجله.","Drag the incident-medium index, rotate to reflected extinction, read tan(Brewster angle), and record it."],
  bad:[["زاوية بروستر هي زاوية الانعكاس الكلي","Brewster angle is the total-reflection angle"],["المنعكس عند بروستر مستقطب في مستوى السقوط","Reflected light at Brewster is polarized in the incidence plane"]]},
 birefringence:{chap:"Hecht, Optics, Ch. 8",fx:"s80",
  setup:["اضبط محوري الصفيحة عند 45° بين المستقطب والمحلل المتعامدين","Set the plate axes at 45 degrees between crossed polarizer and analyzer"],
  done:["محورا الصفيحة عند 45°","Plate axes at 45 degrees"],
  fault:["محور موازٍ للمستقطب بيخلي التأخير ما يبانش فالقراءة بتطلع أصغر","An axis parallel to the polarizer hides the retardance, so it reads too small"],
  meas:["بدّل سماكة الصفيحة بالسحب، واقرأ التأخير الطوري بوحدة الموجة وسجله.","Drag the plate thickness, read phase retardance in waves, and record it."],
  bad:[["صفيحة ربع موجة تأخيرها نصف موجة","A quarter-wave plate retards by half a wave"],["دوّر المحلل بدل تبديل السماكة","Rotate the analyzer instead of changing thickness"]]},
 polarimeter:{chap:"Hecht, Optics, Ch. 8",fx:"abs3",
  setup:["صفّر الجهاز بأنبوب المذيب وحده قبل أنبوب المحلول","Zero the instrument with the solvent-only tube before the solution tube"],
  done:["الصفر مضبوط بالمذيب وحده","Zero set with solvent alone"],
  fault:["من غير تصفير المذيب زاوية الدوران فيها إزاحة ثابتة من الأنبوب نفسه","Without solvent zeroing the rotation carries a fixed offset from the tube itself"],
  meas:["بدّل طول أنبوب المحلول بالسحب، دوّر المحلل لعودة الانطفاء، واقرأ زاوية الدوران وسجلها.","Drag the solution tube length, rotate the analyzer back to extinction, read rotation angle, and record it."],
  bad:[["غيّر التركيز والحرارة بين القراءات","Change concentration and temperature between readings"],["الدوران بيقل مع طول الأنبوب","Rotation decreases with tube length"]]},
 laser:{chap:"Hecht, Optics, Ch. 13",fx:"s60",
  setup:["حاذِ مرآتي التجويف وثبّت حرارة الليزر قبل رفع الضخ","Align the cavity mirrors and stabilise laser temperature before raising pump"],
  done:["التجويف محاذى والحرارة ثابتة","Cavity aligned, temperature stable"],
  fault:["تجويف مش محاذى بيهدر الكسب فالخرج بيطلع أقل بكتير من الحقيقي","A misaligned cavity wastes gain, so output reads far below the true value"],
  meas:["زوّد قدرة الضخ بالسحب فوق العتبة، واقرأ قدرة خرج الليزر من مقياس القدرة وسجلها.","Drag pump power above threshold, read laser output from the power meter, and record it."],
  bad:[["بص جوه الشعاع عشان تتأكد إنه شغال","Look into the beam to check it is on"],["الخرج بيزيد خطيًا من صفر ضخ","Output grows linearly from zero pump"]]},
 coherdecay:{chap:"Hecht, Optics, Ch. 12",fx:"off6",
  setup:["عادل ذراعي ميكلسون وابدأ من وضوح هدب أقصى عند فرق صفر","Equalise the Michelson arms and start at maximum fringe visibility at zero difference"],
  done:["الذراعان متعادلان والوضوح أقصى","Arms equalised, visibility maximum"],
  fault:["نور خلفية على الكاشف بيرفع الوضوح الظاهري فالهبوط بيبان أبطأ","Background light on the detector lifts apparent visibility, so the decay looks slower"],
  meas:["زوّد فرق المسار بالسحب، واقرأ وضوح الهدب من الكاشف وسجله بنفسك.","Drag path difference up, read fringe visibility from the detector, and record it yourself."],
  bad:[["وضوح الهدب بيزيد مع فرق المسار","Fringe visibility grows with path difference"],["طول التماسك هو الطول الموجي نفسه","Coherence length is the wavelength itself"]]},
 spectrometer:{chap:"Hecht, Optics, Ch. 10",fx:"abs0.8",
  setup:["عاير صفر التلسكوب على صورة الشق المباشرة قبل أي خط معلوم","Zero the telescope on the direct slit image before any known line"],
  done:["الصفر معاير على الشق المباشر","Zero calibrated on direct slit"],
  fault:["صفر مش معاير بيزيح كل زاوية خط بمقدار ثابت","An uncalibrated zero shifts every line angle by a fixed amount"],
  meas:["انتقل لخط معلوم جديد بالسحب، واقرأ زاوية التلسكوب على القرص المدرج وسجلها.","Drag to a new known line, read the telescope angle on the graduated circle, and record it."],
  bad:[["حرّك المنشور بين خطوط المعايرة","Move the prism between calibration lines"],["زاوية الخط بتقل مع الطول الموجي في المنشور","Line angle decreases with wavelength in a prism"]]},
 spectrum:{chap:"Hecht, Optics, Ch. 10",fx:"abs0.8",
  setup:["ثبّت معايرة المطياف ولا تحرك المنشور ولا التلسكوب من وضع المعايرة","Keep the spectrometer calibration fixed; do not move prism or telescope from calibration"],
  done:["المعايرة ثابتة والمنشور ما اتحركش","Calibration fixed, prism unmoved"],
  fault:["منشور اتحرك بعد المعايرة بيزيح الطول الموجي المستنتج بمقدار ثابت","A prism moved after calibration shifts inferred wavelength by a fixed amount"],
  meas:["انتقل لزاوية تلسكوب جديدة بالسحب، واقرأ الطول الموجي المعاير لخط المصباح وسجله.","Drag to a new telescope angle, read the calibrated wavelength of the lamp line, and record it."],
  bad:[["عرّف المصباح من خط واحد بس","Identify the lamp from a single line"],["غيّر معايرة المطياف على المصباح المجهول","Recalibrate the spectrometer on the unknown lamp"]]},
 poynting:{chap:"Hecht, Optics, Ch. 3",fx:"s80",
  setup:["وجّه حساس القدرة عموديًا على اتجاه انتشار الحزمة","Face the power sensor squarely into the beam propagation direction"],
  done:["الحساس عمودي على الحزمة","Sensor square to the beam"],
  fault:["حساس مائل بيستقبل مركبة بس فالإشعاعية بتطلع أصغر من الحقيقية","A tilted sensor catches only a component, so irradiance reads too small"],
  meas:["زوّد سعة المجال الكهربي بالسحب، واقرأ الإشعاعية من حساس القدرة وسجلها.","Drag electric field amplitude up, read irradiance from the power sensor, and record it."],
  bad:[["الإشعاعية بتتناسب مع سعة المجال نفسه","Irradiance is proportional to field amplitude itself"],["متجه بوينتنج عمودي على اتجاه الانتشار","The Poynting vector is perpendicular to propagation"]]},
 radpressure:{chap:"Hecht, Optics, Ch. 3",fx:"s70",
  setup:["فرّغ حجرة السطح الماص وامنع التيارات الهوائية حواليه","Evacuate the absorber chamber and shield it from air currents"],
  done:["الحجرة مفرّغة والتيارات ممنوعة","Chamber evacuated, draughts shielded"],
  fault:["هواء حوالين السطح بيقاوم انحرافه فضغط الإشعاع بيطلع أصغر","Air around the surface resists its deflection, so radiation pressure reads too small"],
  meas:["زوّد إشعاعية الحزمة بالسحب، واقرأ ضغط الإشعاع من انحراف السطح وسجله.","Drag beam irradiance up, read radiation pressure from surface deflection, and record it."],
  bad:[["سطح عاكس تمامًا ضغطه نصف الماص","A perfect reflector feels half the absorber pressure"],["ضغط الإشعاع بيتناسب مع مربع الإشعاعية","Radiation pressure goes as irradiance squared"]]},
 photonflux:{chap:"Hecht, Optics, Ch. 3",fx:"off6",
  setup:["غطِّ عدّاد الفوتونات من نور الأوضة وثبّت الطول الموجي عند 550 nm","Cover the photon counter from room light and fix wavelength at 550 nm"],
  done:["العدّاد متغطي والطول الموجي ثابت","Counter covered, wavelength fixed"],
  fault:["نور أوضة داخل العدّاد بيزوّد عدات خلفية على معدل الفوتونات","Room light in the counter adds background counts to the photon rate"],
  meas:["زوّد قدرة الحزمة بالسحب، واقرأ معدل الفوتونات من العدّاد وسجله بنفسك.","Drag beam power up, read photon rate from the counter, and record it yourself."],
  bad:[["قدرة أعلى يعني فوتونًا أقوى طاقة","More power means each photon is more energetic"],["غيّر الطول الموجي مع كل قدرة","Change wavelength with every power"]]},
 absorption:{chap:"Hecht, Optics, Ch. 4",fx:"off6",
  setup:["قِس النفاذية المرجعية من غير شريحة ماصة واعتبرها 100%","Measure reference transmittance with no slab and call it 100 percent"],
  done:["المرجع 100% مضبوط","100 percent reference set"],
  fault:["من غير مرجع نور الخلفية بيرفع النفاذية الظاهرية خصوصًا عند السماكات الكبيرة","Without a reference, background light lifts apparent transmittance, most at large thickness"],
  meas:["زوّد سماكة الشريحة الماصة بالسحب، واقرأ النفاذية من الكاشف وسجلها.","Drag absorber thickness up, read transmittance from the detector, and record it."],
  bad:[["النفاذية بتقل خطيًا مع السماكة","Transmittance falls linearly with thickness"],["شريحة أسمك يعني امتصاص أقل","A thicker slab means less absorption"]]},
 fourier:{chap:"Hecht, Optics, Ch. 11",fx:"s85",
  setup:["ضع فتحة المرشح في المستوى البؤري المشترك بين العدستين 4f","Place the filter aperture in the common focal plane of the 4f lenses"],
  done:["الفتحة في مستوى فورييه","Aperture in the Fourier plane"],
  fault:["فتحة بره مستوى فورييه بتقطع ترددات غلط فتردد القطع بيطلع أصغر","An aperture off the Fourier plane cuts the wrong frequencies, so cutoff reads too small"],
  meas:["وسّع فتحة المرشح بالسحب، واقرأ أعلى تردد مكاني بيعدي وسجله.","Drag the filter aperture wider, read the highest spatial frequency passed, and record it."],
  bad:[["فتحة أضيق تمرر تفاصيل أدق","A narrower aperture passes finer detail"],["حط المرشح على الشاشة نفسها","Put the filter on the screen itself"]]},
 hologram:{chap:"Hecht, Optics, Ch. 13",fx:"s85",
  setup:["ثبّت اللوح الهولوغرافي واعزل المنضدة عن الاهتزاز طول التسجيل","Fix the holographic plate and isolate the bench from vibration during recording"],
  done:["اللوح ثابت والاهتزاز معزول","Plate fixed, vibration isolated"],
  fault:["اهتزاز أثناء التسجيل بيمسح الهدب الدقيقة فترددها بيطلع أصغر","Vibration during recording washes out fine fringes, so their frequency reads too small"],
  meas:["زوّد جيب نصف زاوية الحزمتين بالسحب، واقرأ التردد المكاني للهدب وسجله.","Drag sine of half the beam angle up, read fringe spatial frequency, and record it."],
  bad:[["زاوية أكبر بين الحزمتين يعني هدبًا أوسع","A larger beam angle means wider fringes"],["سجّل الهولوغرام بنور أبيض عادي","Record the hologram in ordinary white light"]]},
 nonlinear:{chap:"Hecht, Optics, Ch. 13",fx:"s40",
  setup:["اضبط زاوية البلورة على مطابقة الطور لحد ألمع خرج أخضر","Tune the crystal angle to phase matching for the brightest green output"],
  done:["مطابقة الطور مضبوطة","Phase matching tuned"],
  fault:["بره مطابقة الطور التوافقية التانية بتنهار لأقل من نصف قيمتها","Off phase matching the second harmonic collapses below half its value"],
  meas:["زوّد قدرة الأساسي تحت الأحمر بالسحب، واقرأ قدرة التوافقية التانية الخضراء وسجلها.","Drag fundamental infrared power up, read green second-harmonic power, and record it."],
  bad:[["التوافقية التانية بتتناسب مع القدرة نفسها","Second harmonic is proportional to power itself"],["أي زاوية بلورة بتدي نفس الخرج","Any crystal angle gives the same output"]]},
 spatialcoh:{chap:"Hecht, Optics, Ch. 12",fx:"s88",
  setup:["ثبّت مسافة المصدر الممتد عن الشقين وفاصل الشقين طول القياس","Fix extended-source distance to the slits and slit separation for the run"],
  done:["المسافة والفاصل ثابتان","Distance and separation fixed"],
  fault:["مصدر مش موسّط على الشقين بيضعف الهدب فعرض التماسك بيطلع أصغر","A source off-centre on the slits weakens fringes, so coherence width reads too small"],
  meas:["وسّع المصدر الممتد بالسحب، واقرأ عرض التماسك من وضوح الهدب وسجله.","Drag the extended source wider, read coherence width from fringe visibility, and record it."],
  bad:[["مصدر أعرض يعني تماسكًا مكانيًا أعلى","A wider source means higher spatial coherence"],["قرّب الشقين عشان تقيس عرض التماسك","Move slits closer to measure coherence width"]]},
 freeoptics:{chap:"Hecht, Optics · free world",fx:"off6",
  setup:["ركّب المستقطب والعدسة والمحزوز على محور واحد وافحص كل عنصر وحده الأول","Mount polarizer, lens and grating on one axis and test each element alone first"],
  done:["العناصر على محور وكل عنصر مفحوص","Elements on axis, each one tested"],
  fault:["كاشف مكشوف لنور الأوضة بيرفع قاع الإشارة فبقعة الرتبة الأولى بتتلخبط مع الخلفية","An uncovered detector lifts the signal floor, so the first-order spot mixes with background"],
  meas:["بدّل العناصر وافحصها، وبعدين ثبّت المحزوز وغيّر الطول الموجي بالسحب واقرأ جيب زاوية الرتبة الأولى وسجله.","Swap and test the elements, then fix the grating, drag wavelength, read sin(first-order angle), and record it."],
  bad:[["انظر مباشرة في شعاع الليزر للتأكد من المحاذاة","Look straight into the laser beam to check alignment"],["قِس الرتبة الصفرية بدل الأولى","Measure zero order instead of first order"]]}
};
function hechtMeta(d){return HECHT_META[kindOf("scr-hecht",d)]||HECHT_META.freeoptics;}

/* Cengel mechanism card per bench (Arena round, 2026-12-15): the
   chapter the bench is born from, the real thermal set-up action,
   what its absence does to the reading (simulated in displayed()),
   the ordered measurement instruction Orbi speaks, and two wrong
   precautions that must not be ticked. A Cengel bench is a state,
   a boundary and an energy or mass balance made visible, never a
   renamed vessel with a formula pasted over it. */
var CENGEL_META={
 tank:{chap:"Cengel & Boles, Ch. 1",fx:"s88",
  setup:["اقفل صمامي الخزان وارسم حدود النظام حوالين الكتلة اللي جواه","Close both tank valves and draw the system boundary around the mass inside"],
  done:["الصمامات مقفولة والحدود مرسومة","Valves closed, boundary drawn"],
  fault:["صمام مفتوح بيخلي كتلة تعبر الحدود، فالوزن المقاس أصغر من وزن النظام المغلق","An open valve lets mass cross the boundary, so measured weight is below the closed-system weight"],
  meas:["زوّد كتلة الخزان بالسحب، استنى الميزان يثبت، واقرأ الوزن وسجله بنفسك.","Drag the tank mass up, let the balance settle, read the weight, and record it yourself."],
  bad:[["افتح صمام أثناء الوزن عشان الضغط يتعادل","Open a valve while weighing so pressure equalises"],["عامل حدود النظام كأنها جدار الخزان المادي بس","Treat the system boundary as only the tank wall"]]},
 manometer:{chap:"Cengel & Boles, Ch. 1",fx:"s92",
  setup:["اطرد فقاعة الهوا من خط المانومتر ووصّل الطرف المرجعي بالجو","Purge the air bubble from the manometer line and vent the reference side to atmosphere"],
  done:["الخط مليان والمرجع على الجو","Line filled, reference vented"],
  fault:["فقاعة هوا في الخط بتنضغط، ففرق الارتفاع والضغط المقاس أصغر من الحقيقي","An air bubble in the line compresses, so height difference and measured pressure read too small"],
  meas:["نزّل مجس العمق بالسحب، اقرأ فرق عمودي المانومتر والضغط المقياسي، وسجله.","Drag the depth probe down, read the manometer difference and gauge pressure, and record it."],
  bad:[["اقرأ الضغط المطلق من المانومتر من غير ما تزود الضغط الجوي","Read absolute pressure from the manometer without adding atmospheric pressure"],["سيب فقاعة هوا في خط التوصيل","Leave an air bubble in the connecting line"]]},
 density:{chap:"Cengel & Boles, Ch. 3",fx:"abs0.08",
  setup:["صفّر الميزان والمخبار الفاضي عليه، ونشّف جداره من بره","Tare the balance with the empty graduated vessel on it and dry its outside wall"],
  done:["المخبار مصفّر وجاف","Vessel tared and dry"],
  fault:["من غير تصفير كتلة المخبار والقطرات الخارجية بتتزود على كتلة السائل","Without taring, vessel mass and outside droplets add to the liquid mass"],
  meas:["زوّد حجم السائل بالسحب لحد العلامة، اقرأ كتلته من الميزان، وسجلها.","Drag the liquid volume up to the mark, read its mass on the balance, and record it."],
  bad:[["اقرأ الحجم من أعلى حافة المينيسكس","Read volume from the top edge of the meniscus"],["عامل الحجم النوعي كأنه الكثافة نفسها","Treat specific volume as the density itself"]]},
 boyle:{chap:"Cengel & Boles, Ch. 3",fx:"s90",
  setup:["اغمر الأسطوانة في الحمام المائي واستنى حرارة الغاز تثبت","Immerse the cylinder in the water bath and wait for gas temperature to settle"],
  done:["الغاز في الحمام وحرارته ثابتة","Gas in the bath, temperature steady"],
  fault:["من غير حمام ثابت أو مع تسريب، حاصل الضغط في الحجم بيقل عن قيمة بويل","Without a steady bath, or with a leak, pressure times volume falls below the Boyle value"],
  meas:["حرّك المكبس بالسحب لحجوم متباعدة، استنى الاتزان، واقرأ الضغط وسجله.","Drag the piston to spread volumes, wait for equilibrium, read the pressure, and record it."],
  bad:[["اضغط بسرعة وسجل قبل ما الغاز يبرد","Compress fast and record before the gas cools"],["استخدم الضغط المقياسي في قانون بويل","Use gauge pressure in Boyle's law"]]},
 heater:{chap:"Cengel & Boles, Ch. 2",fx:"s86",
  setup:["اقفل غطا المسعر المعزول ووصّل السخان والمقلّب قبل التسخين","Close the insulated calorimeter lid and connect heater and stirrer before heating"],
  done:["الغطا مقفول والسخان جاهز","Lid closed, heater ready"],
  fault:["غطا مفتوح بيهرب حرارة للجو، فزيادة الطاقة الداخلية المقاسة أصغر من الداخلة","An open lid leaks heat to the room, so measured internal-energy rise is below the input"],
  meas:["ارفع حرارة العينة بالسحب، قلّب واستنى التجانس، واقرأ زيادة الطاقة الداخلية وسجلها.","Drag the sample temperature rise up, stir to uniformity, read the internal-energy rise, and record it."],
  bad:[["سخّن من غير تقليب واقرأ حرارة نقطة واحدة","Heat without stirring and read one point's temperature"],["عامل الحرارة والشغل كخواص حالة","Treat heat and work as state properties"]]},
 conduction:{chap:"Cengel & Boles, Ch. 2",fx:"s84",
  setup:["حط معجون التلامس وعازل الحماية حوالين العينة قبل التسخين","Apply contact paste and the guard insulation around the sample before heating"],
  done:["التلامس والعازل جاهزين","Contact and guard ready"],
  fault:["فجوة هوا عند السطح أو فقد جانبي بيقلل معدل الحرارة اللي بيعدي العينة","An air gap at the face or side loss cuts the heat rate through the sample"],
  meas:["زوّد فرق الحرارة بالسحب، استنى الحالة المستقرة، واقرأ معدل الحرارة وسجله.","Drag the temperature difference up, wait for steady state, read the heat rate, and record it."],
  bad:[["زوّد سمك العازل عشان التوصيل يزيد","Thicken the insulation so conduction increases"],["سجل قبل ما توزيع الحرارة يستقر","Record before the temperature profile steadies"]]},
 convection:{chap:"Cengel & Boles, Ch. 2",fx:"s118",
  setup:["ثبّت سرعة الهوا وابعِد أي تيار جانبي عن السطح الساخن","Fix the air speed and keep stray draughts off the hot surface"],
  done:["سرعة الهوا ثابتة","Air speed fixed"],
  fault:["تيار جانبي غير محسوب بيرفع معامل الحمل الظاهري فوق قيمة التجربة","An uncounted cross-draught raises the apparent convection coefficient above the bench value"],
  meas:["زوّد فرق حرارة السطح والهوا بالسحب، واقرأ معدل الحمل وسجله بعد الاستقرار.","Drag the surface-to-air difference up, then read and record the convective rate once steady."],
  bad:[["عامل h كخاصية ثابتة للمادة","Treat h as a fixed material property"],["غيّر سرعة المروحة بين القراءات","Change fan speed between readings"]]},
 radiation:{chap:"Cengel & Boles, Ch. 2",fx:"s112",
  setup:["ركّب الدرع واطرح إشعاع الخلفية قبل ما تفتح فتحة الفرن","Fit the shield and subtract background radiation before opening the furnace aperture"],
  done:["الدرع راكب والخلفية مطروحة","Shield fitted, background subtracted"],
  fault:["خلفية غير مطروحة بتزود القدرة اللي الكاشف شايفها فوق إشعاع السطح","Unsubtracted background adds to the power the detector sees above the surface emission"],
  meas:["ارفع الحرارة المطلقة بالسحب، واقرأ قدرة الإشعاع من الراديومتر وسجلها.","Drag the absolute temperature up, read radiated power on the radiometer, and record it."],
  bad:[["استخدم الحرارة بالسيلزيوس في قانون T أس أربعة","Use Celsius temperature in the T-to-the-fourth law"],["افتح الدرع على إضاءة الأوضة أثناء القياس","Open the shield to room lighting while measuring"]]},
 piston:{chap:"Cengel & Boles, Ch. 4",fx:"s90",
  setup:["راجع ختم المكبس وثبّت الحمل عشان الضغط يفضل ثابت","Check the piston seal and fix the load so pressure stays constant"],
  done:["الختم سليم والحمل ثابت","Seal sound, load fixed"],
  fault:["تسريب من الختم بيضيع جزء من شغل الحدود قبل ما يتحسب","Seal leakage loses part of the boundary work before it is counted"],
  meas:["حرّك المكبس بالسحب لتغيرات حجم متباعدة، واقرأ شغل الحدود وسجله.","Drag the piston through spread volume changes, read the boundary work, and record it."],
  bad:[["احسب شغل العمود مكان شغل الحدود","Count shaft work instead of boundary work"],["غيّر الحمل أثناء التمدد الواحد","Change the load during one expansion"]]},
 enthalpy:{chap:"Cengel & Boles, Ch. 5",fx:"s92",
  setup:["ثبّت معدل التدفق والضغط لحد ما الدخول والخروج يستقروا","Fix mass flow and pressure until inlet and outlet both steady"],
  done:["التدفق مستقر والضغط ثابت","Flow steady, pressure constant"],
  fault:["تدفق لسه بيتراكم جوه السخان بيخلي زيادة الإنثالبي المقاسة أصغر","Flow still accumulating in the heater makes measured enthalpy rise too small"],
  meas:["زوّد ارتفاع حرارة التيار بالسحب، واقرأ زيادة الإنثالبي بعد الاستقرار وسجلها.","Drag the stream temperature rise up, read the enthalpy rise once steady, and record it."],
  bad:[["سجل أثناء ما معدل التدفق بيتغير","Record while the mass flow is changing"],["عامل الإنثالبي كأنها حرارة مخزونة جوه التيار","Treat enthalpy as heat stored inside the stream"]]},
 phase:{chap:"Cengel & Boles, Ch. 3",fx:"s94",
  setup:["قلّب خليط التلج والمية وخلي الترمومتر في قلب الخليط","Stir the ice-water mixture and keep the thermometer in its core"],
  done:["الخليط متجانس والترمومتر في القلب","Mixture uniform, thermometer in core"],
  fault:["ترمومتر عند الجدار أو تبريد فائق بيخلي الحرارة المحسوبة للانصهار أصغر","A wall thermometer or supercooling makes the counted melting heat too small"],
  meas:["زوّد الكتلة المنصهرة بالسحب عند حرارة ثابتة، واقرأ الحرارة الممتصة وسجلها.","Drag the melted mass up at fixed temperature, read absorbed heat, and record it."],
  bad:[["استنى حرارة الخليط ترتفع قبل ما تسجل الانصهار","Wait for mixture temperature to rise before recording melting"],["عامل الحرارة الكامنة كحرارة نوعية","Treat latent heat as a specific heat"]]},
 joule:{chap:"Cengel & Boles, Ch. 2",fx:"s88",
  setup:["اعزل وعاء المجداف وزيّت البكرة قبل ما تنزّل الكتلة","Insulate the paddle vessel and oil the pulley before dropping the mass"],
  done:["الوعاء معزول والبكرة حرة","Vessel insulated, pulley free"],
  fault:["احتكاك البكرة وفقد الوعاء بياكلوا جزء من الشغل قبل ما يسخن المية","Pulley friction and vessel loss eat part of the work before it warms the water"],
  meas:["زوّد شغل الكتلة الساقطة بالسحب، واقرأ ارتفاع حرارة المية وسجله.","Drag the falling-mass work up, read the water temperature rise, and record it."],
  bad:[["نزّل الكتلة بسرعة وخبطها في الأرض","Drop the mass fast and let it slam the floor"],["تجاهل طاقة حركة الكتلة عند الوصول","Ignore the mass kinetic energy on arrival"]]},
 isothermal:{chap:"Cengel & Boles, Ch. 4",fx:"s92",
  setup:["اغمر الأسطوانة في حمام ثابت ومدّد ببطء شديد","Immerse the cylinder in a constant bath and expand very slowly"],
  done:["الحمام ثابت والتمدد بطيء","Bath constant, expansion slow"],
  fault:["من غير حمام الغاز بيبرد أثناء التمدد، والشغل المحسوب من الضغط بيطلع أعلى من الأيزوثيرمال","Without the bath the gas cools as it expands, and expansion work reads below isothermal"],
  meas:["زوّد لوغاريتم نسبة الحجم بالسحب، واقرأ شغل التمدد الأيزوثيرمال وسجله.","Drag the log volume ratio up, read the isothermal expansion work, and record it."],
  bad:[["مدّد بسرعة وسمي العملية أيزوثيرمال","Expand fast and call the process isothermal"],["استخدم نسبة الحجم نفسها مكان لوغاريتمها","Use the volume ratio itself instead of its logarithm"]]},
 adiabatic:{chap:"Cengel & Boles, Ch. 4",fx:"s104",
  setup:["اقفل جاكيت العزل حوالين الأسطوانة قبل التمدد","Close the insulation jacket around the cylinder before expanding"],
  done:["الجاكيت مقفول وQ صفر","Jacket closed, Q is zero"],
  fault:["حرارة داخلة من جاكيت مفتوح بترفع نسبة الحرارة فوق الأدياباتية العكوسة","Heat leaking through an open jacket raises the temperature ratio above reversible adiabatic"],
  meas:["زوّد نسبة التمدد بالسحب، واقرأ نسبة الحرارة النهائية للأولى وسجلها.","Drag the expansion ratio up, read the final-to-initial temperature ratio, and record it."],
  bad:[["افتح العزل عشان الغاز ما يبردش","Open the insulation so the gas does not cool"],["عامل الأدياباتي كأنه أيزوثيرمال","Treat adiabatic as isothermal"]]},
 pv:{chap:"Cengel & Boles, Ch. 4",fx:"s90",
  setup:["صفّر حساس الضغط وراجع تسريب حلقة P-V قبل الدورة","Zero the pressure transducer and check the P-V loop for leaks before the cycle"],
  done:["الحساس مصفّر والحلقة محكمة","Transducer zeroed, loop sealed"],
  fault:["تسريب أثناء الدورة بيصغّر مساحة الحلقة وشغل الدورة المقاس","Leakage during the cycle shrinks loop area and measured cycle work"],
  meas:["ارفع مستوى ضغط الدورة بالسحب، واقرأ مساحة الحلقة كشغل لكل دورة وسجلها.","Drag the cycle pressure level up, read loop area as work per cycle, and record it."],
  bad:[["احسب الشغل من أعلى ضغط بس","Compute work from peak pressure alone"],["امشِ في الحلقة عكس اتجاه الدورة","Traverse the loop against the cycle direction"]]},
 expansion:{chap:"Cengel & Boles, Ch. 3",fx:"s82",
  setup:["ثبّت طرف القضيب وصفّر مقياس الإزاحة وهو بارد","Clamp the rod end and zero the displacement gauge while cold"],
  done:["الطرف ثابت والمقياس مصفّر","End clamped, gauge zeroed"],
  fault:["طرف سايب بيتحرك مع التمدد، فالإزاحة المقاسة أصغر من ΔL الحقيقية","A loose end moves with the expansion, so measured displacement is below true ΔL"],
  meas:["ارفع حرارة القضيب بالسحب، واقرأ زيادة طوله من مقياس الإزاحة وسجلها.","Drag the rod temperature rise up, read length increase on the gauge, and record it."],
  bad:[["قِس التمدد من الطرفين واجمعهم مرتين","Measure expansion at both ends and add it twice"],["سخّن طرف واحد واعتبر القضيب كله سخن","Heat one end and call the whole rod hot"]]},
 engine:{chap:"Cengel & Boles, Ch. 6",fx:"s90",
  setup:["ثبّت حرارة الخزان البارد وشغّل المحرك لحد الاستقرار","Fix cold-reservoir temperature and run the engine to steady state"],
  done:["البارد ثابت والمحرك مستقر","Cold side fixed, engine steady"],
  fault:["خزان بارد بيسخن أثناء التشغيل بيقلل الشغل الخارج لنفس الحرارة الداخلة","A cold reservoir warming during the run cuts work out for the same heat in"],
  meas:["زوّد الحرارة الداخلة بالسحب، واقرأ الشغل الخارج بعد الاستقرار وسجله.","Drag heat input up, read work output once steady, and record it."],
  bad:[["اعتبر الحرارة المرفوضة ضايعة من حساب الطاقة","Drop rejected heat from the energy balance"],["قارن الكفاءة من غير ما تثبت الخزانين","Compare efficiency without fixing both reservoirs"]]},
 carnot:{chap:"Cengel & Boles, Ch. 6",fx:"s92",
  setup:["ثبّت الخزان الساخن عند 600 K وقلّل احتكاك المكبس","Fix the hot reservoir at 600 K and minimise piston friction"],
  done:["الساخن 600 K والاحتكاك أقل ما يمكن","Hot side 600 K, friction minimised"],
  fault:["لاعكوسية واحتكاك بيخلوا الكفاءة المقاسة تحت سقف كارنو","Irreversibility and friction hold measured efficiency below the Carnot ceiling"],
  meas:["غيّر حرارة الخزان البارد بالسحب، واقرأ كفاءة كارنو وسجلها.","Drag cold-reservoir temperature, read Carnot efficiency, and record it."],
  bad:[["استخدم السيلزيوس في كفاءة كارنو","Use Celsius in Carnot efficiency"],["توقع محرك حقيقي يعدي سقف كارنو","Expect a real engine to beat the Carnot ceiling"]]},
 entropy:{chap:"Cengel & Boles, Ch. 7",fx:"s90",
  setup:["حط حساس الحرارة على حد النظام نفسه قبل نقل الحرارة","Put the temperature sensor on the system boundary itself before heat transfer"],
  done:["الحساس على الحد","Sensor on the boundary"],
  fault:["حساس بعيد عن الحد بيقرأ حرارة أعلى، فتغير الإنتروبيا المحسوب أصغر","A sensor away from the boundary reads hotter, so computed entropy change is too small"],
  meas:["زوّد الحرارة المنقولة عكوسيًا بالسحب، واقرأ تغير الإنتروبيا وسجله.","Drag reversibly transferred heat up, read entropy change, and record it."],
  bad:[["احسب ΔS من حرارة لاعكوسية على حرارة الجو","Compute ΔS from irreversible heat over room temperature"],["عامل الإنتروبيا كطاقة مخزونة","Treat entropy as stored energy"]]},
 cycles:{chap:"Cengel & Boles, Ch. 9-10",fx:"s91",
  setup:["شغّل الدورة لحد ما ضغوطها وحراراتها تستقر قبل القياس","Run the cycle until its pressures and temperatures steady before measuring"],
  done:["الدورة في حالة مستقرة","Cycle at steady state"],
  fault:["قياس أثناء الإقلاع بيخلي القدرة الصافية أصغر من قيمة التشغيل المستقر","Measuring during start-up makes net power below the steady operating value"],
  meas:["زوّد معدل الحرارة الداخلة بالسحب، واقرأ القدرة الصافية بعد الاستقرار وسجلها.","Drag heat-input rate up, read net power once steady, and record it."],
  bad:[["قارن رانكين وأوتو من غير نفس الحرارة الداخلة","Compare Rankine and Otto at different heat inputs"],["تجاهل شغل المضخة أو الضاغط في الصافي","Ignore pump or compressor work in the net"]]},
 fridge:{chap:"Cengel & Boles, Ch. 11",fx:"s86",
  setup:["نضّف ملفات المكثف وشغّل مروحته قبل تشغيل الضاغط","Clean the condenser coils and run its fan before starting the compressor"],
  done:["المكثف نضيف والمروحة شغالة","Condenser clean, fan running"],
  fault:["مكثف متسخ بيرفع ضغط الطرد، فمعدل التبريد لنفس الشغل بيقل","A dirty condenser raises discharge pressure, so cooling rate for the same work falls"],
  meas:["زوّد شغل الضاغط بالسحب، واقرأ معدل التبريد من المبخر وسجله.","Drag compressor work up, read cooling rate at the evaporator, and record it."],
  bad:[["افتح باب التلاجة عشان التبريد يزيد","Open the fridge door so cooling increases"],["عامل COP كأنه كفاءة أقل من واحد دايمًا","Treat COP as an efficiency always below one"]]},
 cop:{chap:"Cengel & Boles, Ch. 11",fx:"s90",
  setup:["ثبّت الجانب الساخن عند 300 K وقلّل اللاعكوسية في الدورة","Fix the hot side at 300 K and minimise cycle irreversibility"],
  done:["الساخن 300 K والدورة قريبة للعكوسية","Hot side 300 K, cycle near reversible"],
  fault:["لاعكوسية حقيقية بتخلي COP المقاس تحت قيمة كارنو لنفس الحرارتين","Real irreversibility holds measured COP below the Carnot value for the same temperatures"],
  meas:["غيّر حرارة الجانب البارد بالسحب، واقرأ COP كارنو وسجله.","Drag cold-side temperature, read Carnot COP, and record it."],
  bad:[["استخدم فرق الحرارة بالسيلزيوس مكان الحرارة المطلقة في البسط","Use Celsius difference instead of absolute temperature in the numerator"],["توقع COP يكبر لما البارد يبعد عن الساخن","Expect COP to grow as the cold side moves away from the hot"]]},
 heatpump:{chap:"Cengel & Boles, Ch. 11",fx:"s88",
  setup:["دوّب صقيع الملف الخارجي قبل ما تقيس الحرارة المسلمة","Defrost the outdoor coil before measuring delivered heat"],
  done:["الملف الخارجي من غير صقيع","Outdoor coil frost-free"],
  fault:["صقيع على الملف الخارجي بيخنق سحب الحرارة من الجو، فالمسلّم للبيت بيقل","Frost on the outdoor coil chokes heat uptake from air, so house delivery falls"],
  meas:["زوّد شغل الضاغط بالسحب، واقرأ الحرارة المسلمة للبيت وسجلها.","Drag compressor work up, read heat delivered to the house, and record it."],
  bad:[["اعتبر الحرارة المسلمة مساوية للشغل الداخل بس","Call delivered heat equal to work input alone"],["شغّل سخان مساعد وانساه في الحساب","Run an auxiliary heater and forget it in the balance"]]},
 insulation:{chap:"Cengel & Boles, Ch. 2",fx:"s122",
  setup:["اقفل حواف العزل وامنع الجسور الحرارية حوالين العينة","Seal insulation edges and block thermal bridges around the sample"],
  done:["الحواف مقفولة ومفيش جسور","Edges sealed, no bridges"],
  fault:["جسر حراري عند الحافة بيعدي حرارة زيادة فوق فقد العزل نفسه","An edge thermal bridge passes extra heat above the insulation loss itself"],
  meas:["زوّد سماكة العزل بالسحب، واقرأ فقد الحرارة بعد الاستقرار وسجله.","Drag insulation thickness up, read heat loss once steady, and record it."],
  bad:[["زوّد السماكة واعتبر الفقد بيقل خطيًا","Thicken insulation and call the loss linear"],["سيب فراغ هوا مفتوح عند الحواف","Leave an open air gap at the edges"]]},
 saturation:{chap:"Cengel & Boles, Ch. 3",fx:"s112",
  setup:["اطرد الهوا من غلاية التشبع وخلي المية وبخارها بس جواها","Purge air from the saturation boiler so only water and its vapour remain"],
  done:["الهوا مطرود والاتزان نقي","Air purged, equilibrium pure"],
  fault:["هوا محبوس بيزود ضغطه الجزئي فوق ضغط تشبع المية المقاس","Trapped air adds its partial pressure above measured water saturation pressure"],
  meas:["ارفع حرارة التشبع بالسحب، استنى الاتزان، واقرأ ضغط التشبع وسجله.","Drag saturation temperature up, wait for equilibrium, read saturation pressure, and record it."],
  bad:[["اقرأ الضغط قبل ما المية وبخارها يتزنوا","Read pressure before water and vapour equilibrate"],["عامل ضغط التشبع كأنه بيزيد خطيًا مع الحرارة","Treat saturation pressure as linear in temperature"]]},
 quality:{chap:"Cengel & Boles, Ch. 3",fx:"s90",
  setup:["ثبّت ضغط الخليط عند ضغط جوي واحد قبل تغيير الجودة","Fix mixture pressure at one atmosphere before changing quality"],
  done:["الضغط جوي واحد ثابت","Pressure fixed at one atmosphere"],
  fault:["ضغط أعلى من الجوي بيصغّر حجم البخار النوعي، فحجم الخليط المقاس أصغر","Pressure above atmospheric shrinks vapour specific volume, so mixture volume reads too small"],
  meas:["زوّد جودة الخليط بالسحب، واقرأ حجمه النوعي وسجله.","Drag mixture quality up, read mixture specific volume, and record it."],
  bad:[["عامل الجودة كنسبة حجم مش نسبة كتلة","Treat quality as a volume fraction, not mass"],["اقرأ الجودة بره قبة التشبع","Read quality outside the saturation dome"]]},
 massbalance:{chap:"Cengel & Boles, Ch. 5",fx:"s90",
  setup:["استنى مستوى الخزان يثبت قبل ما تقرأ الدخول والخروج","Wait for tank level to steady before reading inlet and outlet"],
  done:["المستوى ثابت والجريان مستقر","Level steady, flow steady"],
  fault:["مستوى لسه بيتغير يعني تراكم جوه الحجم الضابط، فالخروج المقاس أصغر من الدخول","A still-moving level means accumulation in the control volume, so outlet reads below inlet"],
  meas:["زوّد معدل الدخول بالسحب، استنى ثبات المستوى، واقرأ معدل الخروج وسجله.","Drag inlet rate up, wait for a steady level, read outlet rate, and record it."],
  bad:[["سجل والمستوى لسه بيطلع","Record while the level is still rising"],["تجاهل كتلة متراكمة جوه الحجم الضابط","Ignore mass accumulating inside the control volume"]]},
 nozzle:{chap:"Cengel & Boles, Ch. 5",fx:"s93",
  setup:["اعزل الفوهة وحط أنبوب بيتو في قلب النفثة بالظبط","Insulate the nozzle and place the pitot tube exactly in the jet core"],
  done:["الفوهة معزولة وبيتو في القلب","Nozzle insulated, pitot in core"],
  fault:["بيتو بره القلب أو فقد حراري بيخلي سرعة الخروج المقاسة أصغر","An off-core pitot or heat loss makes measured exit velocity too small"],
  meas:["زوّد هبوط الإنثالبي بالسحب، واقرأ سرعة الخروج من بيتو وسجلها.","Drag enthalpy drop up, read exit velocity from the pitot, and record it."],
  bad:[["قِس السرعة عند حافة النفثة","Measure velocity at the jet edge"],["تجاهل طاقة حركة الدخول دايمًا من غير ما تتحقق منها","Always ignore inlet kinetic energy without checking it"]]},
 exergy:{chap:"Cengel & Boles, Ch. 8",fx:"s90",
  setup:["ثبّت حالة البيئة المرجعية وحرارتها قبل حساب الإكسرجي","Fix the reference environment state and its temperature before exergy accounting"],
  done:["حالة البيئة ثابتة","Environment state fixed"],
  fault:["بيئة مرجعية بتتحرك أثناء القياس بتخلي الإكسرجي المدمرة المحسوبة أصغر","A drifting reference environment makes computed destroyed exergy too small"],
  meas:["زوّد توليد الإنتروبيا بالسحب، واقرأ الإكسرجي المدمرة وسجلها.","Drag entropy generation up, read destroyed exergy, and record it."],
  bad:[["عامل الإكسرجي ككمية طاقة بس من غير جودة","Treat exergy as energy quantity with no quality"],["غيّر حرارة البيئة بين القراءات","Change environment temperature between readings"]]},
 humidity:{chap:"Cengel & Boles, Ch. 14",fx:"s90",
  setup:["ثبّت حجرة الهوا عند 25 درجة وبلّل فتيل الترمومتر المبلل","Hold the air chamber at 25 °C and wet the wet-bulb wick"],
  done:["الحجرة 25 درجة والفتيل مبلل","Chamber 25 °C, wick wet"],
  fault:["حرارة حجرة أقل أو فتيل ناشف بيخلي نسبة الرطوبة المقاسة أصغر","A cooler chamber or dry wick makes measured humidity ratio too small"],
  meas:["زوّد الرطوبة النسبية بالسحب، واقرأ نسبة الرطوبة وسجلها.","Drag relative humidity up, read humidity ratio, and record it."],
  bad:[["عامل الرطوبة النسبية كنسبة رطوبة نفسها","Treat relative humidity as humidity ratio itself"],["اقرأ الترمومتر المبلل والفتيل ناشف","Read the wet bulb with a dry wick"]]},
 combustion:{chap:"Cengel & Boles, Ch. 15",fx:"s115",
  setup:["عاير عداد الهوا والوقود وخلي الاحتراق كامل من غير دخان","Calibrate air and fuel meters and keep combustion complete with no smoke"],
  done:["العدادات معايرة والاحتراق كامل","Meters calibrated, combustion complete"],
  fault:["هوا زائد غير محسوب أو احتراق ناقص بيرفع هوا القياس فوق الستوكيومتري","Uncounted excess air or incomplete combustion raises measured air above stoichiometric"],
  meas:["زوّد كتلة الوقود بالسحب، واقرأ كتلة الهوا الستوكيومترية وسجلها.","Drag fuel mass up, read stoichiometric air mass, and record it."],
  bad:[["زوّد هوا زائد وسميه ستوكيومتري","Add excess air and call it stoichiometric"],["تجاهل أول أكسيد الكربون في العادم","Ignore carbon monoxide in the exhaust"]]},
 mach:{chap:"Cengel & Boles, Ch. 17",fx:"s94",
  setup:["قِس حرارة الهوا في نفق الرياح قبل ما تحسب سرعة الصوت","Measure wind-tunnel air temperature before computing speed of sound"],
  done:["حرارة الهوا مقاسة","Air temperature measured"],
  fault:["سرعة صوت مفترضة غلط بتخلي عدد ماخ المقاس أصغر من الحقيقي","A wrong assumed speed of sound makes measured Mach number too small"],
  meas:["زوّد سرعة التيار بالسحب، واقرأ عدد ماخ وسجله.","Drag stream speed up, read Mach number, and record it."],
  bad:[["ارسم مخروط ماخ عند سرعة تحت صوتية","Draw a Mach cone at subsonic speed"],["عامل سرعة الصوت كثابت في كل الحرارات","Treat speed of sound as constant at all temperatures"]]},
 freethermo:{chap:"Cengel & Boles, Ch. 6 and 10",fx:"s88",
  setup:["افحص كل صمام ووصلة بين الخزان والمكبس والتوربين والمكثف قبل الطاقة","Check every valve and connection between reservoir, piston, turbine and condenser before power"],
  done:["المحطة موصولة وجاهزة للطاقة","Plant connected, ready for power"],
  fault:["صمام مقفول أو وصلة بتسرب بيخلي كفاءة المحطة المقاسة تحت سقف كارنو","A closed valve or leaking connection holds measured plant efficiency below the Carnot ceiling"],
  meas:["ارفع حرارة الخزان الساخن بالسحب، واقرأ كفاءة المحطة وسجلها.","Drag hot-reservoir temperature up, read plant efficiency, and record it."],
  bad:[["شغّل الطاقة قبل فحص الصمامات","Apply power before checking valves"],["وصل الساخن بالبارد مباشرة وسميه دورة","Connect hot straight to cold and call it a cycle"]]}
};
function cengelMeta(d){return CENGEL_META[kindOf("scr-cengel",d)]||CENGEL_META.freethermo;}


/* Serway mechanism card per bench (Arena round, 2026-12-15): the
   real set-up action for this chapter, what its absence does to
   the reading (simulated in displayed()) and to the apparatus,
   the ordered measurement instruction Orbi speaks, two wrong
   precautions that must not be ticked, the signature mechanism
   title, and the Serway chapter the bench is born from. Keyed by
   unit-lesson because the coil kind serves two chapters (magnetic
   field in Ch. 28 and AC reactance in Ch. 31). This is what makes
   a Serway bench a Serway bench: a free-body, field, energy or
   wave mechanism the student can change, not a renamed cart. */
var SERWAY_META={
 "0-0":{chap:"Serway & Jewett, Ch. 1",fx:"s106",
  setup:["وسّط القضيب على كفة الميزان وبعيد عن تيار الهوا","Centre the rod on the balance pan, away from draughts"],
  done:["القضيب موسّط والميزان هادي","Rod centred, balance settled"],
  fault:["قضيب بره مركز الكفة أو تيار هوا بيخلي الكتلة المقاسة أكبر من الحقيقية","An off-centre rod or a draught makes the measured mass larger than the true mass"],
  meas:["اسحب طول القضيب لدرجة متباعدة، واستنى الميزان يهدى، واقرأ الكتلة من المؤشر وسجلها بنفسك.","Drag the rod length to a spread setting, let the balance settle, read the mass from the needle, and record it yourself."],
  sig:["كتلة ضد طول وبُعد متجانس","Mass against length"],
  bad:[["اقرأ المسطرة من زاوية مائلة عشان تشوف الطرفين","Read the ruler at a slant to see both ends"],["اوزن القضيب وهو بيتحرك عشان توفر وقت","Weigh the rod while it is still swinging to save time"]]},
 "0-1":{chap:"Serway & Jewett, Ch. 1",fx:"s104",
  setup:["اقفل فكي القدمة على الجسم مربعًا من غير ميل ولا ضغط زيادة","Seat the caliper jaws squarely on the object, no tilt and no extra squeeze"],
  done:["الفكان مربعين على الجسم","Jaws square on the object"],
  fault:["جسم مائل بين الفكين بيقيس قطر مائل، فالطول المقاس أكبر من الحقيقي","A tilted object between the jaws measures a diagonal, so the length reads too large"],
  meas:["اسحب طول الجسم لدرجة جديدة، واقرأ الورنية عند خط التطابق، وسجل الطول المقاس بنفسك.","Drag the object length to a new setting, read the vernier at the coincidence line, and record the measured length yourself."],
  sig:["ورنية وأصغر تدريج","Vernier scale and least count"],
  bad:[["اضغط الفكين جامد عشان القراءة تثبت","Squeeze the jaws hard so the reading holds"],["اقرأ من التدريج الرئيسي بس وسيب الورنية","Read the main scale only and skip the vernier"]]},
 "0-2":{chap:"Serway & Jewett, Ch. 3",fx:"s108",
  setup:["اضبط بكرتي طاولة القوى على زاوية قائمة بين Fx وFy","Set the force-table pulleys at a right angle between Fx and Fy"],
  done:["المركبتان متعامدتين على الطاولة","Components perpendicular on the table"],
  fault:["بكرة بره التعامد بتضيف حد ضرب اتجاهي، فمربع المحصلة بيطلع أكبر من Fx² + Fy²","A pulley off perpendicular adds a cross term, so resultant squared reads above Fx² + Fy²"],
  meas:["زوّد مركبة Fx بالسحب وثبّت Fy، واقرأ مربع المحصلة من المؤشر وسجله بنفسك.","Drag component Fx up with Fy fixed, read resultant squared from the needle, and record it yourself."],
  sig:["مركبات ومحصلة فيثاغورس","Components and resultant"],
  bad:[["اجمع مقداري المركبتين جمعًا عدديًا للمحصلة","Add the component magnitudes as scalars for the resultant"],["حرّك Fy مع Fx في كل قراءة","Change Fy together with Fx at every reading"]]},
 "0-3":{chap:"Serway & Jewett, Ch. 3",fx:"abs1.2",
  setup:["صفّر المنقلة على اتجاه المتجه A قبل ما تلف B","Zero the protractor on vector A before turning B"],
  done:["صفر المنقلة على A","Protractor zero on A"],
  fault:["صفر منقلة مزاح بيخلي الزاوية الفعلية أصغر من المقروءة، فالضرب القياسي بيطلع أكبر","A shifted protractor zero makes the true angle smaller than the read angle, so the dot product reads too large"],
  meas:["اسحب زاوية B لدرجة متباعدة، وشوف مركبتها الموازية ومساحة متوازي الأضلاع، واقرأ A·B وسجله.","Drag the angle of B to a spread setting, watch its parallel component and the parallelogram area, read A·B, and record it."],
  sig:["مركبة موازية ومساحة ضرب اتجاهي","Projection and cross area"],
  bad:[["استخدم الزاوية بالمكملات من غير ما تنتبه","Use the supplementary angle without noticing"],["توقع الضرب القياسي أكبر ما يمكن عند التعامد","Expect the dot product to peak at perpendicular"]]},
 "1-0":{chap:"Serway & Jewett, Ch. 2",fx:"s94",
  setup:["حاذِ البوابات الضوئية على علم العربة وصفّر المسطرة عند البداية","Align the photogates on the glider flag and zero the ruler at the start"],
  done:["البوابات محاذية والصفر عند البداية","Gates aligned, zero at the start"],
  fault:["بوابة بتشتغل متأخر بتسجل الموضع أصغر من الحقيقي عند نفس الزمن","A late-triggering gate records a position smaller than the true one at the same time"],
  meas:["اسحب الزمن لدرجة متباعدة، وشوف العربة ومواضع الستروب المتساوية، واقرأ الموضع وسجله بنفسك.","Drag the time to a spread setting, watch the glider and its equally spaced strobe positions, read the position, and record it yourself."],
  sig:["موضع ضد زمن وميل السرعة","Position against time"],
  bad:[["ادفع العربة بإيدك أثناء القياس عشان تسرع","Push the glider by hand during the run to speed it up"],["قِس الموضع من طرف العربة مرة ومن مركزها مرة","Measure position from the glider end once and its centre once"]]},
 "1-1":{chap:"Serway & Jewett, Ch. 2",fx:"s90",
  setup:["سوِّ مسار الهواء وعوّض الاحتكاك قبل ما تعلق كتلة الشد","Level the air track and compensate friction before hanging the driving mass"],
  done:["المسار مستوٍ والاحتكاك معوّض","Track level, friction compensated"],
  fault:["مسار مائل أو احتكاك بياكل جزء من العجلة، فالإزاحة عند نفس الزمن أصغر من الحقيقية","A tilted track or friction eats part of the acceleration, so displacement at the same time reads too small"],
  meas:["اسحب الزمن لدرجة متباعدة، ولاحظ تباعد نقاط شريط التوقيت وهو بيكبر، واقرأ الإزاحة وسجلها.","Drag the time to a spread setting, watch the ticker-tape dots spread wider, read the displacement, and record it."],
  sig:["نقاط توقيت تتباعد تربيعيًا","Ticker dots spread out"],
  bad:[["ابدأ العربة وهي بتتحرك أصلًا","Start the glider already moving"],["غيّر كتلة الشد بين القراءات","Change the driving mass between readings"]]},
 "1-2":{chap:"Serway & Jewett, Ch. 2",fx:"s108",
  setup:["زامن المغناطيس الكهربائي مع ساعة الإيقاف وحرّر من غير دفع","Synchronise the electromagnet release with the timer and release without pushing"],
  done:["التحرير متزامن ومن غير دفع","Release synchronised, no push"],
  fault:["ساعة بتبدأ قبل التحرير بتزود زمن السقوط، فمربع الزمن بيطلع أكبر من الحقيقي","A timer starting before release inflates the fall time, so time squared reads too large"],
  meas:["اسحب ارتفاع السقوط لدرجة متباعدة، وحرّر الكرة من السكون، واقرأ مربع زمن السقوط وسجله بنفسك.","Drag the drop height to a spread setting, release the ball from rest, read fall time squared, and record it yourself."],
  sig:["سقوط حر ومواضع شبح متسارعة","Free fall, ghost positions"],
  bad:[["ادفع الكرة لتحت عشان تقلل خطأ الزمن","Push the ball down to reduce timing error"],["قِس الارتفاع من أعلى الكرة لحد الأرضية بره المصيدة","Measure height from the top of the ball to the floor outside the trap"]]},
 "1-3":{chap:"Serway & Jewett, Ch. 4",fx:"s92",
  setup:["اضبط القاذف على ٤٥ درجة وسوِّ مستوى السقوط مع فوهته","Set the launcher at 45 degrees and level the landing plane with its muzzle"],
  done:["الزاوية ٤٥ والسقوط في نفس المستوى","Angle 45 degrees, landing at muzzle level"],
  fault:["زاوية بره ٤٥ أو سقوط في مستوى مختلف بيقصّر المدى عن قيمة v²/g","An angle off 45 degrees or a landing at a different level shortens the range below v²/g"],
  meas:["اسحب سرعة الإطلاق لدرجة متباعدة، وتتبع المسار ومركبتي السرعة، واقرأ المدى وسجله بنفسك.","Drag the launch speed to a spread setting, follow the trajectory and velocity components, read the range, and record it yourself."],
  sig:["مسار قطع مكافئ ومركبتا سرعة","Parabola and components"],
  bad:[["غيّر زاوية الإطلاق مع السرعة في كل مرة","Change launch angle together with speed each time"],["قِس المدى من قاعدة القاذف مش من تحت فوهته","Measure range from the launcher base, not below its muzzle"]]},
 "2-0":{chap:"Serway & Jewett, Ch. 5",fx:"s90",
  setup:["سوِّ مسار الهواء وخلي خيط الشد موازيًا للمسار تمامًا","Level the air track and keep the pulling string parallel to it"],
  done:["المسار مستوٍ والشد موازٍ","Track level, pull parallel"],
  fault:["ميل المسار أو احتكاكه بيخصم من القوة المحصلة، فالعجلة المقاسة أصغر من F/m","Track tilt or friction subtracts from the net force, so measured acceleration falls below F/m"],
  meas:["اسحب القوة المحصلة لدرجة متباعدة، وشوف مخطط الجسم الحر، واقرأ العجلة من المؤشر وسجلها.","Drag the net force to a spread setting, check the free-body diagram, read the acceleration from the needle, and record it."],
  sig:["مخطط جسم حر وقانون نيوتن الثاني","Free-body diagram"],
  bad:[["زوّد كتلة العربة مع القوة في نفس الجولة","Increase glider mass together with force in one run"],["اعتبر قوة الشد هي وزن الكتلة المعلقة دايمًا","Take tension as always equal to the hanging weight"]]},
 "2-1":{chap:"Serway & Jewett, Ch. 5",fx:"s92",
  setup:["حاذِ محوري حساسي القوة على خط واحد قبل التلامس","Align both force-sensor axes on one line before contact"],
  done:["الحساسان على محور واحد","Sensors on one axis"],
  fault:["محاور مش على خط واحد بتقيس مركبة بس، فمقدار رد الفعل بيطلع أصغر من الدفع","Misaligned axes read only a component, so the reaction magnitude falls below the push"],
  meas:["اسحب دفع A لدرجة متباعدة، وشوف سهمي الفعل ورد الفعل متساويين ومتعاكسين، واقرأ رد فعل B وسجله.","Drag the push on A to a spread setting, watch action and reaction arrows stay equal and opposite, read the reaction on B, and record it."],
  sig:["زوج فعل ورد فعل على جسمين","Action-reaction pair"],
  bad:[["ارسم الفعل ورد الفعل على نفس الجسم واجمعهم","Draw action and reaction on the same body and add them"],["توقع رد الفعل أصغر لأن B أتقل","Expect a smaller reaction because B is heavier"]]},
 "2-2":{chap:"Serway & Jewett, Ch. 5",fx:"s114",
  setup:["نضّف سطح الاحتكاك واسحب أفقيًا بسرعة ثابتة","Clean the friction surface and pull horizontally at constant speed"],
  done:["السطح نضيف والسحب أفقي ثابت","Surface clean, pull horizontal and steady"],
  fault:["سطح مترّب أو خشن زيادة بيرفع معامل الاحتكاك الظاهري فوق قيمة التجربة","A dusty or roughened surface raises the apparent friction coefficient above the bench value"],
  meas:["اسحب القوة العمودية بزيادة الكتل فوق الجسم، واسحب بسرعة ثابتة، واقرأ الاحتكاك الحركي وسجله.","Drag the normal force up by adding masses on the block, pull at constant speed, read kinetic friction, and record it."],
  sig:["احتكاك حركي ضد قوة عمودية","Friction against normal"],
  bad:[["اسحب بزاوية لفوق عشان تقلل الاحتكاك","Pull at an upward angle to reduce friction"],["اقرأ ذروة بدء الحركة وسميها احتكاكًا حركيًا","Read the breakaway peak and call it kinetic friction"]]},
 "2-3":{chap:"Serway & Jewett, Ch. 14",fx:"s110",
  setup:["علّق الجسم حرًا بعيد عن جدران المخبار وقاعه واستنى سطح المية يهدى","Hang the body free of the cylinder walls and bottom and let the water surface settle"],
  done:["الجسم حر والسطح هادي","Body free, surface settled"],
  fault:["احتكاك الجسم بجدار المخبار بيسنده، فالطفو المستنتج بيطلع أكبر من وزن المية المزاحة","Wall friction supports the body, so inferred buoyancy reads above the displaced water weight"],
  meas:["اسحب الحجم المغمور لدرجة متباعدة، وشوف مستوى المية والمية المزاحة، واقرأ قوة الطفو وسجلها.","Drag the immersed volume to a spread setting, watch the water level and displaced water, read the buoyant force, and record it."],
  sig:["طفو يساوي وزن السائل المزاح","Buoyancy, displaced weight"],
  bad:[["سيب الجسم يلمس القاع عشان يثبت","Let the body rest on the bottom to steady it"],["اقرأ الحجم من أعلى الهلال المائي","Read volume from the top of the meniscus"]]},
 "3-0":{chap:"Serway & Jewett, Ch. 7",fx:"s92",
  setup:["خلي قوة السحب موازية للإزاحة على طول المسار","Keep the pulling force parallel to the displacement along the track"],
  done:["القوة موازية للإزاحة","Force parallel to displacement"],
  fault:["قوة مائلة شغلها بمركبتها الموازية بس، فالشغل المقاس أصغر من Fd","An angled force works only through its parallel component, so measured work falls below Fd"],
  meas:["اسحب الإزاحة لدرجة متباعدة والقوة ثابتة، وشوف مساحة مستطيل القوة في الإزاحة، واقرأ الشغل وسجله.","Drag the displacement to a spread setting at fixed force, watch the force-displacement rectangle area, read the work, and record it."],
  sig:["شغل كمساحة وطاقة حركة بتزيد","Work as an area"],
  bad:[["احسب الشغل من القوة الكلية مهما كانت زاويتها","Compute work from the total force whatever its angle"],["غيّر القوة والإزاحة معًا في كل قراءة","Change force and displacement together at every reading"]]},
 "3-1":{chap:"Serway & Jewett, Ch. 8",fx:"s90",
  setup:["نعّم مسار المنحدر وقِس الارتفاع لحد مركز الكرة","Smooth the ramp track and measure height to the ball centre"],
  done:["المسار ناعم والارتفاع للمركز","Track smooth, height to centre"],
  fault:["احتكاك المنحدر بيحول جزء من طاقة الوضع لحرارة، فالطاقة المسترجعة عند القاع أصغر من mgh","Ramp friction turns part of the potential energy into heat, so energy recovered at the bottom falls below mgh"],
  meas:["اسحب ارتفاع البداية لدرجة متباعدة، وشوف شريطي طاقة الوضع والحركة بيتبدلوا، واقرأ طاقة الوضع وسجلها.","Drag the starting height to a spread setting, watch potential and kinetic bars trade places, read the potential energy, and record it."],
  sig:["طاقة وضع تتحول لطاقة حركة","Potential to kinetic"],
  bad:[["قِس الارتفاع لحد أعلى الكرة","Measure height to the top of the ball"],["توقع طاقة الحركة عند القاع أكبر من طاقة الوضع فوق","Expect kinetic energy at the bottom to exceed potential energy at the top"]]},
 "3-2":{chap:"Serway & Jewett, Ch. 7",fx:"s88",
  setup:["شد سير المحرك على البكرة عشان مفيش انزلاق","Tension the motor belt on its pulley so nothing slips"],
  done:["السير مشدود ومن غير انزلاق","Belt tensioned, no slip"],
  fault:["سير بينزلق بيضيع جزء من طاقة المحرك، فالطاقة المسلمة للحمل أصغر من الداخلة","A slipping belt wastes part of the motor energy, so energy delivered to the load falls below the input"],
  meas:["اسحب زمن التشغيل لدرجة متباعدة، وشوف المحرك بيرفع الحمل وتدفق الطاقة، واقرأ الطاقة المسلمة وسجلها.","Drag the running time to a spread setting, watch the motor lift the load and the energy flow, read the delivered energy, and record it."],
  sig:["قدرة ثابتة وتدفق طاقة للحمل","Constant power, energy flow"],
  bad:[["زوّد سرعة المحرك أثناء نفس الجولة","Raise motor speed during the same run"],["اعتبر الطاقة المسلمة أكبر من طاقة المحرك الداخلة","Take delivered energy as larger than the motor input"]]},
 "3-3":{chap:"Serway & Jewett, Ch. 9",fx:"s92",
  setup:["سوِّ المسار وحاذِ مصدات العربتين على محور الحركة","Level the track and align both cart bumpers on the motion axis"],
  done:["المسار مستوٍ والمصدات محاذية","Track level, bumpers aligned"],
  fault:["احتكاك المسار أثناء التلامس بيدي دفعة خارجية، فتغير كمية الحركة المقاس أصغر من الدفعة","Track friction during contact adds an external impulse, so measured momentum change falls below the impulse"],
  meas:["اسحب الدفعة لدرجة متباعدة، وشوف منحنى القوة في الزمن ومساحته، واقرأ تغير كمية الحركة وسجله.","Drag the impulse to a spread setting, watch the force-time curve and its area, read the momentum change, and record it."],
  sig:["دفعة كمساحة وتغير كمية حركة","Impulse as area, momentum change"],
  bad:[["اعتبر كمية حركة عربة واحدة هي المحفوظة دايمًا","Take one cart momentum as the conserved quantity"],["زوّد كتلة العربة بين القراءات","Change cart mass between readings"]]},
 "4-0":{chap:"Serway & Jewett, Ch. 10",fx:"s94",
  setup:["ثبّت قرص المشفر على محور الطاولة من غير انزلاق","Fix the encoder disk on the turntable axis with no slip"],
  done:["المشفر ثابت على المحور","Encoder fixed on the axis"],
  fault:["مشفر بينزلق بيفقد جزء من اللفات، فالزاوية المقاسة أصغر من الحقيقية","A slipping encoder loses part of the turns, so the measured angle reads too small"],
  meas:["اسحب الزمن لدرجة متباعدة، وتتبع علامة الطاولة وقوس الزاوية، واقرأ الزاوية المقطوعة وسجلها.","Drag the time to a spread setting, follow the turntable marker and angle arc, read the angle turned, and record it."],
  sig:["زاوية ضد زمن وسرعة زاوية","Angle against time"],
  bad:[["قِس الزاوية بالدرجات وحطها راديان في الرسم","Measure angle in degrees and plot it as radians"],["غيّر سرعة الطاولة أثناء الجولة","Change turntable speed during the run"]]},
 "4-1":{chap:"Serway & Jewett, Ch. 10",fx:"s90",
  setup:["زيّت محامل الحدافة ووازن كتل الحافة قبل الدوران","Oil the flywheel bearings and balance the rim masses before spinning"],
  done:["المحامل مزيتة والحافة متوازنة","Bearings oiled, rim balanced"],
  fault:["احتكاك المحامل بيبدد جزء من طاقة الدوران، فطاقة الحركة المقاسة أصغر من ½Iω²","Bearing friction dissipates part of the rotational energy, so measured kinetic energy falls below ½Iω²"],
  meas:["اسحب السرعة الزاوية لدرجة متباعدة، وشوف ضبابية الحافة وشريط طاقة الدوران، واقرأ الطاقة وسجلها.","Drag the angular speed to a spread setting, watch the rim blur and rotational energy bar, read the energy, and record it."],
  sig:["طاقة دوران تربيعية في السرعة","Rotational energy vs speed"],
  bad:[["زوّد كتل الحافة مع السرعة في نفس الجولة","Add rim masses together with speed in one run"],["توقع الطاقة تتناسب خطيًا مع السرعة الزاوية","Expect energy proportional to angular speed"]]},
 "4-2":{chap:"Serway & Jewett, Ch. 10",fx:"s90",
  setup:["لف الخيط مماسيًا على حافة القرص وخلي الشد عموديًا على نصف القطر","Wrap the string tangentially on the disk rim with tension perpendicular to the radius"],
  done:["الشد مماسي على الحافة","Pull tangential at the rim"],
  fault:["شد مائل عزمه بمركبته المماسية بس، فالعجلة الزاوية أصغر من τ/I","An angled pull torques only through its tangential component, so angular acceleration falls below τ/I"],
  meas:["اسحب العزم لدرجة متباعدة، وشوف سهمي نصف القطر والقوة المماسية، واقرأ العجلة الزاوية وسجلها.","Drag the torque to a spread setting, check the radius and tangential force arrows, read angular acceleration, and record it."],
  sig:["عزم مماسي وقانون الدوران الثاني","Tangential torque"],
  bad:[["اسحب من مركز القرص عشان تزود العزم","Pull from the disk centre to increase torque"],["غيّر نصف قطر الحافة بين القراءات","Change the rim radius between readings"]]},
 "4-3":{chap:"Serway & Jewett, Ch. 11",fx:"s92",
  setup:["وزّع الكتلتين بتماثل على المنصة وقلل احتكاك المحمل","Place both masses symmetrically on the platform and minimise bearing friction"],
  done:["الكتل متماثلة والمحمل حر","Masses symmetric, bearing free"],
  fault:["احتكاك المحمل بياكل من كمية الحركة الزاوية، فالسرعة الزاوية أصغر من L/I","Bearing friction drains angular momentum, so angular speed falls below L/I"],
  meas:["اسحب عزم القصور بتحريك الكتل لبره أو لجوه، وشوف سرعة المنصة بتتغير، واقرأ السرعة الزاوية وسجلها.","Drag the moment of inertia by sliding the masses out or in, watch the platform speed change, read angular speed, and record it."],
  sig:["كمية حركة زاوية محفوظة","Angular momentum conserved"],
  bad:[["ادفع المنصة بإيدك وانت بتحرك الكتل","Push the platform by hand while sliding the masses"],["توقع السرعة الزاوية تزيد لما الكتل تبعد","Expect angular speed to rise as masses move out"]]},
 "5-0":{chap:"Serway & Jewett, Ch. 15",fx:"s106",
  setup:["ابدأ بسعة صغيرة أقل من عشر درجات وقِس الطول لحد مركز الكرة","Start with amplitude under ten degrees and measure length to the bob centre"],
  done:["السعة صغيرة والطول للمركز","Small amplitude, length to centre"],
  fault:["سعة كبيرة بتطوّل الزمن الدوري عن صيغة الزاوية الصغيرة، فمربع الزمن بيطلع أكبر","Large amplitude lengthens the period beyond the small-angle formula, so period squared reads too large"],
  meas:["اسحب طول البندول لدرجة متباعدة، وسيبه يتأرجح بسعة صغيرة، واقرأ مربع الزمن الدوري وسجله.","Drag the pendulum length to a spread setting, let it swing at small amplitude, read period squared, and record it."],
  sig:["زمن دوري يعتمد على الطول وحده","Period from length alone"],
  bad:[["زوّد كتلة الكرة عشان تسرع البندول","Add bob mass to speed the pendulum up"],["ابدأ من زاوية كبيرة عشان الإشارة أوضح","Start from a large angle for a clearer signal"]]},
 "5-1":{chap:"Serway & Jewett, Ch. 16",fx:"s90",
  setup:["قلل احتكاك البكرة عشان شد الوتر يساوي وزن الكتلة المعلقة","Minimise pulley friction so string tension equals the hanging weight"],
  done:["البكرة حرة والشد معلوم","Pulley free, tension known"],
  fault:["احتكاك البكرة بيقلل الشد الفعلي عن الوزن المعلّق، فمربع سرعة الموجة أصغر من T/μ","Pulley friction lowers true tension below the hanging weight, so wave speed squared falls below T/μ"],
  meas:["اسحب شد الوتر لدرجة متباعدة، وتتبع نبضة الموجة وهي ماشية، واقرأ مربع سرعة الموجة وسجله.","Drag the string tension to a spread setting, follow the travelling pulse, read wave speed squared, and record it."],
  sig:["نبضة مسافرة وسرعة من الشد","Travelling pulse"],
  bad:[["غيّر طول الوتر مع الشد في نفس الجولة","Change string length together with tension in one run"],["قِس سرعة اهتزاز نقطة على الوتر وسميها سرعة الموجة","Measure a point vibration speed and call it wave speed"]]},
 "5-2":{chap:"Serway & Jewett, Ch. 16",fx:"s94",
  setup:["ثبّت عقدتي الوتر على الجسرين وخلي الطول الفعال ثابتًا","Fix both string nodes on the bridges and keep the effective length constant"],
  done:["العقد ثابتة على الجسرين","Nodes fixed on the bridges"],
  fault:["جسر سايب بيطوّل الطول الفعال للوتر، فتردد الرنين المقاس أصغر من n f1","A loose bridge lengthens the effective string, so resonant frequency reads below n f1"],
  meas:["اسحب رقم التوافقية لدرجة جديدة، وعد العقد وبطون الموجة الواقفة، واقرأ تردد الرنين وسجله.","Drag the harmonic number to a new setting, count nodes and antinodes of the standing wave, read the resonant frequency, and record it."],
  sig:["عقد وبطون وتوافقيات صحيحة","Nodes and harmonics"],
  bad:[["حرّك الجسرين بين التوافقيات","Move the bridges between harmonics"],["توقع ترددات الرنين بنسب غير صحيحة","Expect resonant frequencies in non-integer ratios"]]},
 "5-3":{chap:"Serway & Jewett, Ch. 17",fx:"s94",
  setup:["طبّق تصحيح الطرف المفتوح أو قِس بين رنينين متتاليين","Apply the open-end correction or measure between successive resonances"],
  done:["تصحيح الطرف مطبق","End correction applied"],
  fault:["إهمال تصحيح الطرف بيخلي الطول الموجي المستنتج أصغر من الحقيقي","Ignoring the end correction makes the inferred wavelength smaller than the true one"],
  meas:["اسحب تردد الشوكة أو السماعة لدرجة متباعدة، وحرّك مستوى المية لحد الرنين، واقرأ الطول الموجي وسجله.","Drag the fork or speaker frequency to a spread setting, move the water level to resonance, read the wavelength, and record it."],
  sig:["عمود هوا رنان وطول موجي","Resonant air column"],
  bad:[["اقرأ الرنين من أول همسة خفيفة","Take resonance at the first faint whisper"],["غيّر حرارة الهوا بين القراءات واعتبر السرعة ثابتة","Change air temperature between readings and treat speed as fixed"]]},
 "6-0":{chap:"Serway & Jewett, Ch. 25",fx:"s92",
  setup:["اربط أطراف التوصيل كويس وحط الأميتر على التوالي والفولتميتر على التوازي","Tighten the leads, ammeter in series and voltmeter in parallel"],
  done:["الأطراف مربوطة والعدادات في مكانها","Leads tight, meters correctly placed"],
  fault:["مقاومة تلامس في الأسلاك بتاكل جزء من الجهد، فالتيار المقاس أصغر من V/R","Contact resistance in the leads eats part of the voltage, so measured current falls below V/R"],
  meas:["اسحب جهد المصدر لدرجة متباعدة، وشوف تدفق الشحنات وتوهج المقاومة، واقرأ التيار وسجله بنفسك.","Drag the supply voltage to a spread setting, watch charge flow and resistor glow, read the current, and record it yourself."],
  sig:["تيار ضد جهد وميل الموصلية","Current against voltage"],
  bad:[["حط الأميتر على التوازي مع المقاومة","Put the ammeter in parallel with the resistor"],["ارفع الجهد لحد ما المقاومة تسخن وتتغير قيمتها","Raise voltage until the resistor heats and drifts"]]},
 "6-1":{chap:"Serway & Jewett, Ch. 26",fx:"s68",
  setup:["حط الأميتر في الخط الرئيسي الخارج من المصدر مش في فرع","Put the ammeter in the main line leaving the source, not in a branch"],
  done:["الأميتر في الخط الرئيسي","Ammeter in the main line"],
  fault:["أميتر في فرع واحد بيقيس تيار الفرع بس، فالتيار الرئيسي المقاس أصغر بكتير من الحقيقي","An ammeter in one branch reads branch current only, so main current reads far below the true value"],
  meas:["اسحب جهد المصدر لدرجة متباعدة، وتتبع تيارات الفروع عند العقدة، واقرأ التيار الرئيسي وسجله.","Drag the supply voltage to a spread setting, follow branch currents at the junction, read the main current, and record it."],
  sig:["عقدة كيرشوف وحلقتان","Kirchhoff junction and two loops"],
  bad:[["اجمع جهود الحلقة بإشارات عشوائية","Add loop voltages with random signs"],["اقرأ تيار فرع وسميه تيار الشبكة الكلي","Read a branch current and call it the network total"]]},
 "6-2":{chap:"Serway & Jewett, Ch. 28",fx:"s90",
  setup:["وسّط مجس هول على محور الملف ووجّهه مع المجال","Centre the Hall probe on the solenoid axis and align it with the field"],
  done:["المجس على المحور وموجّه صح","Probe on axis, correctly aligned"],
  fault:["مجس بره المحور أو مائل بيقيس مركبة بس، فالمجال المقاس أصغر من الحقيقي","An off-axis or tilted probe reads only a component, so the field reads too small"],
  meas:["اسحب تيار الملف لدرجة متباعدة، وشوف خطوط المجال والبوصلات بتتحاذى، واقرأ المجال المغناطيسي وسجله.","Drag the coil current to a spread setting, watch field lines and compass needles align, read the magnetic field, and record it."],
  sig:["خطوط مجال ملف لولبي","Solenoid field lines"],
  bad:[["قِس المجال جنب الملف من بره وسميه مجال المركز","Measure beside the coil and call it the centre field"],["اعكس المجس واعتبر الإشارة السالبة خطأ جهاز","Reverse the probe and treat the negative sign as a fault"]]},
 "6-3":{chap:"Serway & Jewett, Ch. 29",fx:"s88",
  setup:["حرّك المغناطيس على محور الملف عشان الفيض يعدي كل اللفات","Move the magnet along the coil axis so flux threads every turn"],
  done:["المغناطيس على محور الملف","Magnet on the coil axis"],
  fault:["مغناطيس بره المحور بيسرب فيض بره اللفات، فالقوة الدافعة المستحثة أصغر من N dΦ/dt","An off-axis magnet leaks flux outside the turns, so induced EMF falls below N dΦ/dt"],
  meas:["اسحب معدل تغير الفيض لدرجة متباعدة، وشوف المغناطيس بيتحرك وإبرة الجلفانومتر بتنحرف، واقرأ القوة الدافعة وسجلها.","Drag the flux change rate to a spread setting, watch the magnet move and the galvanometer deflect, read the EMF, and record it."],
  sig:["فيض متغير وقانون فاراداي","Changing flux and Faraday's law"],
  bad:[["سيب المغناطيس ثابت جوه الملف وتوقع قوة دافعة","Leave the magnet still inside the coil and expect an EMF"],["انسَ إشارة لينز واتجاه التيار المستحث","Ignore Lenz sign and induced current direction"]]},
 "7-0":{chap:"Serway & Jewett, Ch. 35",fx:"s92",
  setup:["خلي الشاشة موازية لحاجز الشقين والشقين رأسيين","Keep the screen parallel to the double-slit barrier with slits vertical"],
  done:["الشاشة موازية والشقان رأسيان","Screen parallel, slits vertical"],
  fault:["شاشة مائلة بتضغط نمط الهدب، فالمسافة بين الهدب بتتقاس أصغر من λL/d","A tilted screen compresses the fringe pattern, so fringe spacing reads below λL/d"],
  meas:["اسحب الفصل بين الشقين لدرجة متباعدة، وشوف جبهات الموجة والهدب على الشاشة، واقرأ مسافة الهدب وسجلها.","Drag the slit separation to a spread setting, watch wavefronts and screen fringes, read the fringe spacing, and record it."],
  sig:["فرق مسار وهدب تداخل","Path difference, fringes"],
  bad:[["زوّد بعد الشاشة مع فصل الشقين في نفس الجولة","Increase screen distance together with slit separation"],["قِس من هدبة مظلمة لهدبة مضيئة وسميها مسافة هدب","Measure dark to bright fringe and call it fringe spacing"]]},
 "7-1":{chap:"Serway & Jewett, Ch. 38",fx:"abs0.12",
  setup:["اشتغل في ضلمة وخلي نور غريب بعيد عن الخلية الكهروضوئية","Work in dim light and keep stray light off the photoelectric cell"],
  done:["الخلية في ضلمة مضبوطة","Cell in controlled darkness"],
  fault:["نور غريب أو جهد تلامس بيضيف إزاحة ثابتة لجهد الإيقاف المقاس","Stray light or contact potential adds a fixed offset to the measured stopping potential"],
  meas:["اسحب تردد الضوء لدرجة متباعدة، وشوف الفوتونات والإلكترونات المنبعثة، واقرأ جهد الإيقاف وسجله بنفسك.","Drag the light frequency to a spread setting, watch photons and emitted electrons, read the stopping potential, and record it yourself."],
  sig:["فوتونات وإلكترونات ودالة شغل","Photons and electrons"],
  bad:[["زوّد شدة الضوء وتوقع جهد إيقاف أكبر","Raise light intensity and expect a larger stopping potential"],["توقع انبعاث تحت تردد العتبة لو الشدة عالية","Expect emission below threshold frequency at high intensity"]]},
 "7-2":{chap:"Serway & Jewett, Ch. 40",fx:"abs0.35",
  setup:["عاير صفر المطياف على خط معروف قبل قياس خطوط الهيدروجين","Calibrate the spectrometer zero on a known line before hydrogen lines"],
  done:["صفر المطياف معاير","Spectrometer zero calibrated"],
  fault:["صفر مطياف مزاح بيضيف إزاحة ثابتة لطاقة الفوتون المستنتجة","A shifted spectrometer zero adds a fixed offset to the inferred photon energy"],
  meas:["اسحب حد المستوى العلوي لدرجة جديدة، وشوف انتقال الإلكترون والفوتون المنبعث، واقرأ طاقة الفوتون وسجلها.","Drag the upper-level term to a new setting, watch the electron transition and emitted photon, read the photon energy, and record it."],
  sig:["مستويات طاقة وانتقالات بور","Bohr energy levels"],
  bad:[["اعتبر مدارات بور مسارات كلاسيكية حرفية للإلكترون","Take Bohr orbits as literal classical electron paths"],["زوّد رقم المستوى وتوقع طاقة فوتون أصغر للانتقال للأرضي","Raise the level number and expect a smaller photon energy to ground"]]},
 "7-3":{chap:"Serway & Jewett, Ch. 42",fx:"abs12",
  setup:["اطرح عد الخلفية ووسّط الكاشف على زاوية التشتت المطلوبة","Subtract background counts and centre the detector on the scattering angle"],
  done:["الخلفية مطروحة والكاشف موسّط","Background subtracted, detector centred"],
  fault:["عد خلفية مش مطروح بيزود معدل العد، وبيبان أكتر عند الزوايا الكبيرة","Unsubtracted background counts raise the count rate, most visibly at large angles"],
  meas:["اسحب جيب نصف زاوية التشتت لدرجة متباعدة، وتتبع مسارات ألفا عند رقاقة الذهب، واقرأ معدل العد وسجله.","Drag sin of half the scattering angle to a spread setting, follow alpha tracks at the gold foil, read the count rate, and record it."],
  sig:["تشتت رذرفورد ونواة صغيرة كثيفة","Rutherford scattering"],
  bad:[["زوّد سمك الرقاقة واعتبر التشتت من نواة واحدة","Thicken the foil and treat scattering as single-nucleus"],["توقع معظم جسيمات ألفا ترتد للخلف","Expect most alpha particles to bounce back"]]},
 "8-0":{chap:"Serway & Jewett, Ch. 14",fx:"s90",
  setup:["اطرد فقاعات الهوا من خرطوم الحساس وصفّره عند سطح المية","Purge air bubbles from the sensor hose and zero it at the water surface"],
  done:["الخرطوم نضيف والصفر عند السطح","Hose purged, zero at the surface"],
  fault:["فقاعة هوا في الخرطوم بتنضغط، فالضغط المقاس أصغر من ρgh الحقيقي","An air bubble in the hose compresses, so measured pressure falls below true ρgh"],
  meas:["اسحب عمق الحساس لدرجة متباعدة، وشوف أسهم الضغط متساوية في كل الاتجاهات، واقرأ ضغط المقياس وسجله.","Drag the sensor depth to a spread setting, watch pressure arrows equal in all directions, read gauge pressure, and record it."],
  sig:["ضغط هيدروستاتيكي وباسكال","Hydrostatic pressure and Pascal"],
  bad:[["قِس العمق من قاع الخزان","Measure depth from the tank bottom"],["اعتبر الضغط عند نفس العمق أكبر لتحت منه للجنب","Take pressure at one depth as larger downward than sideways"]]},
 "8-1":{chap:"Serway & Jewett, Ch. 14",fx:"s90",
  setup:["اطرد الهوا من خطوط المانومتر وخلي أنبوب فنتوري أفقيًا","Purge air from the manometer lines and keep the Venturi tube horizontal"],
  done:["الخطوط نضيفة والأنبوب أفقي","Lines purged, tube horizontal"],
  fault:["هوا محبوس في خط المانومتر بينضغط، ففرق الضغط المقاس أصغر من ½ρv²","Trapped air in a manometer line compresses, so measured pressure drop falls below ½ρv²"],
  meas:["اسحب سرعة التدفق لدرجة متباعدة، وشوف خطوط الانسياب بتسرع في العنق وأعمدة المانومتر، واقرأ فرق الضغط وسجله.","Drag the flow speed to a spread setting, watch streamlines speed through the throat and manometer columns, read the pressure drop, and record it."],
  sig:["استمرارية وبرنولي في العنق","Bernoulli at the throat"],
  bad:[["ارفع طرف الأنبوب وانسَ حد ρgh","Raise one tube end and forget the ρgh term"],["توقع الضغط يزيد في العنق الضيق","Expect pressure to rise in the narrow throat"]]},
 "8-2":{chap:"Serway & Jewett, Ch. 19",fx:"s112",
  setup:["اقفل غطا المسعر العازل وقلّب المية عشان حرارتها تتوزع","Close the insulated calorimeter lid and stir so temperature is uniform"],
  done:["الغطا مقفول والتقليب شغال","Lid closed, stirring on"],
  fault:["غطا مفتوح بيهرب حرارة للجو، فالطاقة اللازمة لنفس ارتفاع الحرارة أكبر من mcΔT","An open lid leaks heat to the room, so energy needed for the same temperature rise exceeds mcΔT"],
  meas:["اسحب ارتفاع الحرارة لدرجة متباعدة، وشوف ملف السخان وجزيئات المية بتسرع، واقرأ الحرارة الممتصة وسجلها.","Drag the temperature rise to a spread setting, watch the heater coil and water molecules speed up, read heat absorbed, and record it."],
  sig:["حرارة نوعية وطاقة داخلية","Specific heat and internal energy"],
  bad:[["اقرأ الترمومتر وهو لامس ملف السخان","Read the thermometer touching the heater coil"],["سيب الغطا مفتوح عشان البخار يطلع براحته","Leave the lid open so steam escapes freely"]]},
 "8-3":{chap:"Serway & Jewett, Ch. 19",fx:"s92",
  setup:["ثبّت حجم الوعاء واختبر التسريب واستنى التوازن الحراري مع الحمام","Fix the vessel volume, leak-test it, and wait for thermal equilibrium with the bath"],
  done:["الحجم ثابت ومفيش تسريب","Volume fixed, no leak"],
  fault:["تسريب أو حجم ميت في الوصلات بيقلل الضغط المقاس عن (nR/V)T","A leak or dead volume in the fittings lowers measured pressure below (nR/V)T"],
  meas:["اسحب الحرارة المطلقة لدرجة متباعدة، وشوف جزيئات الغاز بتسرع في الوعاء الثابت، واقرأ الضغط وسجله بنفسك.","Drag the absolute temperature to a spread setting, watch gas molecules speed up in the fixed vessel, read the pressure, and record it yourself."],
  sig:["ضغط ضد حرارة مطلقة وحجم ثابت","Pressure against temperature"],
  bad:[["استخدم الحرارة بالسيلزيوس في قانون الغاز","Use Celsius temperature in the gas law"],["سيب المكبس يتحرك واعتبر الحجم ثابتًا","Let the piston move and call the volume fixed"]]},
 "9-0":{chap:"Serway & Jewett, Ch. 31",fx:"s108",
  setup:["قصّر أسلاك التوصيل ولفها مع بعض وخلي تيار الملف صغير بعيد عن تشبع القلب","Shorten and twist the leads and keep coil current small, away from core saturation"],
  done:["الأسلاك قصيرة والتيار صغير","Leads short, current small"],
  fault:["محاثة أسلاك التوصيل بتتضاف على الملف، فالمفاعلة الحثية المقاسة أكبر من 2πfL","Lead inductance adds to the coil, so measured inductive reactance exceeds 2πfL"],
  meas:["اسحب تردد مولد الإشارة لدرجة متباعدة، وشوف موجتي الجهد والتيار على الراسم وفرق الطور، واقرأ المفاعلة وسجلها.","Drag the signal-generator frequency to a spread setting, watch voltage and current waves and their phase lag on the scope, read reactance, and record it."],
  sig:["مفاعلة حثية وفرق طور","Inductive reactance and phase lag"],
  bad:[["اعتبر التيار والجهد في نفس الطور في ملف مثالي","Take current and voltage in phase in an ideal inductor"],["زوّد التيار لحد تشبع القلب الحديدي","Raise current until the iron core saturates"]]},
 "9-1":{chap:"Serway & Jewett, Ch. 32",fx:"s94",
  setup:["ابعد المعدن عن الهوائيين وخليهم على نفس الاستقطاب","Keep metal away from both antennas and align their polarisation"],
  done:["الهوائيان بعيد عن المعدن ومتوازيان","Antennas clear of metal, aligned"],
  fault:["معدن قريب بيشوه نمط الموجة الواقفة، فالطول الموجي المقاس أصغر من c/f","Nearby metal distorts the standing-wave pattern, so measured wavelength falls below c/f"],
  meas:["اسحب تردد المرسل لدرجة متباعدة، وشوف مجالي E وB المتعامدين والطول الموجي، واقرأ الطول الموجي وسجله.","Drag the transmitter frequency to a spread setting, watch perpendicular E and B fields and the wavelength, read wavelength, and record it."],
  sig:["مجالا E وB متعامدان بسرعة c","Perpendicular E and B fields at c"],
  bad:[["لف هوائي الاستقبال عموديًا وتوقع نفس الإشارة","Turn the receiving antenna perpendicular and expect the same signal"],["اعتبر سرعة الموجة بتتغير مع ترددها في الفراغ","Take wave speed as changing with frequency in vacuum"]]},
 "9-2":{chap:"Serway & Jewett, Ch. 37",fx:"abs18",
  setup:["اطرح مسارات الخلفية من الكاشف قبل عد الميونات الباقية","Subtract background tracks from the detector before counting surviving muons"],
  done:["خلفية الكاشف مطروحة","Detector background subtracted"],
  fault:["مسارات خلفية مش مطروحة بتزود عدد الميونات الباقية الظاهري بعدد ثابت","Unsubtracted background tracks inflate the apparent surviving muon count by a fixed number"],
  meas:["اسحب الزمن لدرجة متباعدة، وتتبع مسارات الميونات من الغلاف الجوي للكاشف، واقرأ متوسط الباقين وسجله.","Drag the time to a spread setting, follow muon tracks from atmosphere to detector, read mean survivors, and record it."],
  sig:["تمدد زمن وبقاء الميونات","Time dilation and muon survival"],
  bad:[["استخدم زمن المعمل كأنه الزمن الذاتي للميون","Use lab time as the muon proper time"],["توقع كل الميونات تعيش لحد الأرض من غير اضمحلال","Expect every muon to reach ground without decay"]]},
 "9-3":{chap:"Serway & Jewett, Ch. 42",fx:"abs15",
  setup:["اطرح نشاط الخلفية وحط العينة في درع الرصاص بفتحة ثابتة","Subtract background activity and place the sample in the lead shield with a fixed aperture"],
  done:["الخلفية مطروحة والدرع ثابت","Background subtracted, shield fixed"],
  fault:["نشاط خلفية مش مطروح بيزود النشاط المقاس بقيمة ثابتة خصوصًا بعد أيام","Unsubtracted background activity adds a fixed value to measured activity, most after days"],
  meas:["اسحب الزمن لدرجة متباعدة، وشوف أنوية العينة بتضمحل وعدّاد جايجر بيعد، واقرأ النشاط وسجله بنفسك.","Drag the time to a spread setting, watch sample nuclei decay and the Geiger counter count, read activity, and record it yourself."],
  sig:["اضمحلال أسي وعمر نصف","Exponential decay and half-life"],
  bad:[["قرّب العينة من العدّاد بين القراءات عشان الإشارة تقوى","Move the sample closer to the counter between readings"],["توقع النشاط ينقص خطيًا مع الزمن","Expect activity to fall linearly with time"]]},
 "10-0":{chap:"Serway & Jewett, Ch. 5 · free world",fx:"s90",
  setup:["ركّب دفعًا وحملًا وحساسًا متوافقين داخل النطاق المعلن وافحص البناء","Build a compatible drive, load and sensor inside the published domain and check the build"],
  done:["البناء سليم والمنضدة شغالة","Valid build, bench running"],
  fault:["بناء غير متوافق أو احتكاك مش معوّض بياكل جزء من العجلة، فالعجلة عند نفس القوة أصغر من الحقيقية","An incompatible build or uncompensated friction eats part of the acceleration, so it reads too small at the same force"],
  meas:["غيّر قوة الدفع بالسحب لدرجة متباعدة، وشوف مخطط الجسم الحر، واقرأ العجلة من المؤشر وسجلها بنفسك.","Drag drive force to a spread setting, check the free-body diagram, read acceleration from the needle, and record it yourself."],
  sig:["منضدة مفتوحة ومخطط جسم حر","Open bench, free-body diagram"],
  bad:[["شغّل العجلة الطيارة ببوابة ضوئية على المسار","Run the flywheel with a track photogate"],["غيّر الحمل بين القراءات وانت بتستخرج الكتلة","Change the load between readings while extracting mass"]]},
};
function serwayMeta(d){return SERWAY_META[d.u+"-"+d.l]||SERWAY_META["0-0"];}

/* Floyd mechanism card per bench (2026-12-15 Arena pass): the real
   circuit set-up action, what its absence does to the reading, the
   ordered measurement instruction, the chapter traceability and the
   two wrong precautions. This is what makes a Floyd bench a Floyd
   bench: a live schematic with node values and a scope trace that
   answer the component, not a renamed generic scene. */
var FLOYD_META={
"0-0":["Floyd, Electronic Devices, Ch. 1: Ohm's law","وصّل الأميتر على التوالي والفولتميتر على التوازي","Ammeter in series, voltmeter in parallel","العدادات موصولة صح","Meters wired right","أميتر على التوازي بيقصر المصدر والقراءة بتنعكس","An ammeter in parallel shorts the source and the reading reverses","غيّر جهد المصدر بالسحب، اقرأ التيار من المقياس وسجله.","Drag the supply voltage, read the current on the scale, and record it.","قِس التيار والفولتميتر على التوالي","Measure current with the voltmeter in series","زود الجهد فوق قدرة المقاومة","Raise the voltage beyond the resistor rating"],
"0-1":["Floyd, Electronic Devices, Ch. 1: power","راجع قدرة المقاومة وحد التيار قبل الطاقة","Check resistor power rating and current limit","القدرة والحد جاهزين","Rating and limit ready","من غير حد تيار المقاومة بتسخن والقراءة بتكذب","Without a current limit the resistor heats and the reading lies","غيّر الجهد بالسحب، اقرأ القدرة من المقياس وسجلها.","Drag the voltage, read the power on the scale, and record it.","احسب القدرة من الجهد بس من غير تيار","Compute power from voltage alone, no current","سيب المقاومة تسخن لحد ما لونها يتغير","Let the resistor heat until its colour changes"],
"0-2":["Floyd, Electronic Devices, Ch. 1: series-parallel","حدد فروع التوالي والتوازي قبل توصيل المصدر","Mark the series and parallel branches before power","الفروع محددة","Branches marked","فرع مقصور بيخلي التيار الكلي ينعكس على العداد","A shorted branch reverses the total current on the meter","غيّر جهد المصدر بالسحب، اقرأ التيار الكلي وسجله.","Drag the supply voltage, read the total current, and record it.","اجمع مقاومات التوازي جمع عادي","Add parallel resistances as a plain sum","قِس تيار فرع من غير ما تفصل الباقي","Measure one branch without isolating the rest"],
"0-3":["Floyd, Electronic Devices, Ch. 1: Kirchhoff","علّم اتجاهات التيار وعقد الشبكة قبل القياس","Mark current directions and network nodes first","العقد والاتجاهات جاهزة","Nodes and directions ready","اتجاه تيار معكوس بيقلب إشارة القراءة","A reversed current direction flips the reading sign","غيّر جهد المصدر الأول بالسحب، اقرأ التيار الرئيسي وسجله.","Drag source E1, read the main current, and record it.","طبق قانون الجهد على عقدة واحدة","Apply the voltage law around a single node","تجاهل المصدر التاني في الشبكة","Ignore the second source in the network"],
"1-0":["Floyd, Electronic Devices, Ch. 1: voltage divider","وصّل الحمل على R2 وقِس عند عقدة الخرج","Connect the load across R2, measure at the output node","الحمل على عقدة الخرج","Load on the output node","قياس من عقدة غلط بيعكس نسبة المقسم","Measuring at the wrong node inverts the divider ratio","غيّر جهد الدخل بالسحب، اقرأ جهد الخرج عند العقدة وسجله.","Drag the input voltage, read the output node voltage, and record it.","خد الخرج من على R1 وسميه خرج المقسم","Take the output across R1 and call it the divider output","وصّل حمل تقيل وتجاهل تحميله للمقسم","Attach a heavy load and ignore its loading"],
"1-1":["Floyd, Electronic Devices, Ch. 1: sensors","ثبّت مسافة الحساس عن مصدر الضوء","Fix the sensor distance from the light source","المسافة ثابتة","Distance fixed","مسافة متغيرة بتخلط أثر الضوء بأثر البعد","A moving distance mixes light level with distance effect","غيّر مستوى الضوء بالسحب، اقرأ جهد الحساس وسجله.","Drag the light level, read the sensor voltage, and record it.","قرّب الحساس كل ما تزود الضوء","Move the sensor closer as you raise the light","غطي الحساس وانت بتقيس حساسيته","Cover the sensor while measuring its sensitivity"],
"1-2":["Floyd, Electronic Devices, Ch. 1: Wheatstone bridge","صفّر الجلفانومتر ووصّله بين عقدتي الجسر","Zero the galvanometer across the bridge nodes","الجلفانومتر بين العقدتين","Galvanometer across the nodes","جلفانومتر معكوس بيقلب اتجاه الانحراف","A reversed galvanometer flips the deflection direction","غيّر المقاومة المجهولة بالسحب، اقرأ انحراف الجلفانومتر وسجله.","Drag the unknown resistance, read the galvanometer deflection, and record it.","وازن الجسر بتيار مصدر أعلى بس","Balance the bridge only by raising source current","اقرأ التوازن من غير ما تصفر الجلفانومتر","Read balance without zeroing the galvanometer"],
"1-3":["Floyd, Electronic Devices, Ch. 1: meter loading","اعرف مقاومة دخل الفولتميتر قبل القياس","Know the voltmeter input resistance first","مقاومة الدخل معروفة","Input resistance known","فولتميتر بيحمل المصدر وبيقلل الجهد المقاس","The voltmeter loads the source and lowers the measured voltage","غيّر مقاومة المصدر بالسحب، اقرأ الجهد المقاس وسجله.","Drag the source resistance, read the measured voltage, and record it.","اعتبر الفولتميتر مثالي في أي دائرة","Treat the voltmeter as ideal in every circuit","قِس بمقياس مقاومته أصغر من المصدر","Measure with a meter lower in resistance than the source"],
"2-0":["Floyd, Electronic Devices, Ch. 2: RC time constant","فرّغ المكثف تمامًا قبل بدء الشحن","Fully discharge the capacitor before charging","المكثف مفرغ","Capacitor discharged","شحنة باقية بتزيح منحنى الشحن كله","Residual charge shifts the whole charging curve","غيّر زمن الشحن بالسحب، اقرأ جهد المكثف وسجله.","Drag the charging time, read the capacitor voltage, and record it.","ابدأ الشحن والمكثف فيه شحنة قديمة","Start charging with old charge still on the capacitor","قِس الثابت الزمني من جهد المصدر بس","Get the time constant from supply voltage alone"],
"2-1":["Floyd, Electronic Devices, Ch. 2: inductive reactance","راجع مقاومة الملف الأومية قبل القياس","Check the coil winding resistance first","مقاومة الملف معروفة","Winding resistance known","مقاومة اللف بتتخلط مع المفاعلة الحثية","Winding resistance mixes into the inductive reactance","غيّر التردد بالسحب، اقرأ المفاعلة الحثية وسجلها.","Drag the frequency, read the inductive reactance, and record it.","قِس الحث بتيار مستمر ثابت","Measure inductance with steady direct current","تجاهل مقاومة اللف عند الترددات الواطية","Ignore winding resistance at low frequency"],
"2-2":["Floyd, Electronic Devices, Ch. 2: diode characteristic","حد التيار بمقاومة على التوالي مع الدايود","Limit current with a series resistor","مقاومة التحديد موصولة","Limiting resistor wired","من غير تحديد التيار الدايود بيتحرق بعد الركبة","Without current limiting the diode burns past the knee","غيّر جهد الدايود بالسحب، اقرأ تياره وسجله.","Drag the diode voltage, read its current, and record it.","ارفع الجهد بعد الركبة من غير حد تيار","Raise voltage past the knee with no current limit","اعكس الدايود وقِس تيار أمامي","Reverse the diode and measure forward current"],
"2-3":["Floyd, Electronic Devices, Ch. 2: rectification","راجع قطبية مكثف التنعيم قبل الطاقة","Check smoothing capacitor polarity before power","قطبية المكثف صح","Capacitor polarity right","مكثف معكوس بيسخن والتموج بيزيد","A reversed capacitor heats and ripple grows","غيّر تيار الحمل بالسحب، اقرأ جهد التموج وسجله.","Drag the load current, read the ripple voltage, and record it.","كبر المكثف من غير ما تراجع جهد تحمله","Enlarge the capacitor without checking its voltage rating","قِس التموج على وضع DC في العداد","Measure ripple on the meter DC range"],
"3-0":["Floyd, Electronic Devices, Ch. 4: transistor switch","وصّل مقاومة قاعدة وحدد تيارها","Wire a base resistor and limit base current","مقاومة القاعدة موصولة","Base resistor wired","من غير مقاومة قاعدة الترانزستور بيتحرق","Without a base resistor the transistor burns","غيّر تيار القاعدة بالسحب، اقرأ تيار المجمع وسجله.","Drag the base current, read the collector current, and record it.","وصّل القاعدة بالمصدر مباشرة","Wire the base straight to the supply","قِس بيتا في منطقة التشبع","Measure beta deep in saturation"],
"3-1":["Floyd, Electronic Devices, Ch. 5: BJT amplifier","اضبط نقطة التشغيل في المنطقة النشطة","Bias the operating point in the active region","نقطة التشغيل نشطة","Bias point active","انحياز غلط بيقص الموجة والكسب بيكذب","Wrong bias clips the wave and the gain lies","غيّر سعة الدخل بالسحب، اقرأ سعة الخرج وسجلها.","Drag the input amplitude, read the output amplitude, and record it.","زود الدخل لحد ما الخرج يتقص","Raise the input until the output clips","قِس الكسب والترانزستور في القطع","Measure gain with the transistor in cutoff"],
"3-2":["Floyd, Electronic Devices, Ch. 3: zener regulator","وصّل مقاومة سلسلة قبل الزينر","Wire a series resistor before the zener","مقاومة السلسلة موصولة","Series resistor wired","من غير مقاومة سلسلة تيار الزينر بيعدي حده","Without a series resistor zener current exceeds its limit","غيّر جهد الدخل بالسحب، اقرأ جهد خرج الزينر وسجله.","Drag the input voltage, read the zener output voltage, and record it.","وصّل الزينر بالمصدر من غير مقاومة","Wire the zener to the supply with no resistor","قِس التنظيم تحت جهد الركبة","Measure regulation below the knee voltage"],
"3-3":["Floyd, Electronic Devices, Ch. 4: load line","ارسم خط الحمل وحدد نقطتي التشبع والقطع","Draw the load line, mark saturation and cutoff","خط الحمل مرسوم","Load line drawn","نقطة تشغيل بره المنطقة النشطة بتقص الإشارة","A bias point outside the active region clips the signal","غيّر انحياز القاعدة بالسحب، اقرأ جهد المجمع وسجله.","Drag the base bias, read the collector voltage, and record it.","حرك نقطة التشغيل للتشبع وقِس كسب","Move the bias into saturation and measure gain","تجاهل مقاومة المجمع في خط الحمل","Ignore collector resistance in the load line"],
"4-0":["Rashid, Power Electronics: protection","راجع تيار الفيوز المقنن قبل الاختبار","Check the fuse rated current before testing","تيار الفيوز معروف","Fuse rating known","فيوز أكبر من اللازم ما بيحميش الدائرة","An oversized fuse does not protect the circuit","غيّر تيار العطل بالسحب، اقرأ قدرة تسخين الفيوز وسجلها.","Drag the fault current, read the fuse heating power, and record it.","بدل الفيوز بسلك نحاس","Replace the fuse with a copper wire","اختبر القصر من غير حد تيار","Test the short with no current limit"],
"4-1":["Rashid, Power Electronics: PWM control","وصّل المحرك بسائق مش بطرف إشارة","Drive the motor through a driver, not a signal pin","السائق موصول","Driver wired","محرك على طرف إشارة بيحرق الطرف","A motor on a signal pin burns the pin","غيّر نسبة PWM بالسحب، اقرأ سرعة المحرك وسجلها.","Drag the PWM duty, read the motor speed, and record it.","شغل المحرك من طرف تحكم مباشرة","Run the motor straight from a control pin","قِس السرعة والجهد المتوسط صفر","Measure speed at zero average voltage"],
"4-2":["Floyd, Electronic Devices, Ch. 2: transformers","راجع عزل الملفات وعدد اللفات قبل الطاقة","Check winding isolation and turns before power","العزل واللفات جاهزين","Isolation and turns ready","قصر بين اللفات بيسخن المحول وبيغير النسبة","Shorted turns heat the transformer and change the ratio","غيّر جهد الابتدائي بالسحب، اقرأ جهد الثانوي وسجله.","Drag the primary voltage, read the secondary voltage, and record it.","غذّي المحول بتيار مستمر ثابت","Feed the transformer steady direct current","اقصر الثانوي وقِس نسبة اللفات","Short the secondary and measure turns ratio"],
"4-3":["Rashid, Power Electronics: efficiency","قِس قدرة الدخل والخرج في نفس اللحظة","Measure input and output power at the same time","القياس متزامن","Simultaneous measurement","قياس غير متزامن بيخلط تغير الحمل بالكفاءة","Non-simultaneous readings mix load change with efficiency","غيّر قدرة الدخل بالسحب، اقرأ قدرة الخرج وسجلها.","Drag the input power, read the output power, and record it.","احسب الكفاءة من قدرة الخرج بس","Compute efficiency from output power alone","قِس الدخل والخرج عند أحمال مختلفة","Measure input and output at different loads"],
"5-0":["Floyd, Digital Fundamentals: logic gates","ثبّت الطرف التاني للبوابة على مستوى عالي","Hold the other gate input at a high level","الطرف التاني عالي","Other input high","طرف عائم بيخلي خرج البوابة غير معرف","A floating input leaves the gate output undefined","غيّر جهد الدخل الأول بالسحب، اقرأ خرج البوابة وسجله.","Drag input A voltage, read the gate output, and record it.","سيب طرف بوابة عائم وقِس الخرج","Leave a gate input floating and measure the output","غذّي البوابة فوق جهدها المقنن","Power the gate above its rated voltage"],
"5-1":["Floyd, Digital Fundamentals: truth tables","علّم ترتيب متجه الاختبار قبل القياس","Mark the test vector order before measuring","ترتيب المتجه جاهز","Vector order ready","ترتيب غلط بيبدل صفوف جدول الحقيقة","Wrong order swaps truth table rows","غيّر كود متجه الاختبار بالسحب، اقرأ خرج XOR وسجله.","Drag the test vector code, read the XOR output, and record it.","اقرأ جدول الحقيقة من غير ترتيب مداخل","Read the truth table with no input order","سيب مدخل عائم في أي صف","Leave an input floating in any row"],
"5-2":["Floyd, Electronic Devices, Ch. 7: MOSFET switching","راجع جهد عتبة البوابة وحد جهدها","Check gate threshold and gate voltage limit","عتبة البوابة معروفة","Gate threshold known","جهد بوابة زايد بيخرق عزل البوابة","Excess gate voltage punctures the gate oxide","غيّر جهد البوابة بالسحب، اقرأ تيار المصرف وسجله.","Drag the gate voltage, read the drain current, and record it.","ارفع جهد البوابة فوق حدها المقنن","Raise gate voltage above its rated limit","قِس التيار والبوابة عائمة","Measure current with the gate floating"],
"5-3":["Floyd, Digital Fundamentals: DAC","راجع جهد مرجع المحول قبل القياس","Check the converter reference voltage first","جهد المرجع معروف","Reference voltage known","مرجع غلط بيزيح كل خطوة خرج","A wrong reference shifts every output step","غيّر كود الدخل بالسحب، اقرأ جهد خرج المحول وسجله.","Drag the input code, read the DAC output voltage, and record it.","غيّر المرجع وانت بتقيس الخطوة","Change the reference while measuring the step","اقرأ الخرج قبل ما يستقر المحول","Read the output before the converter settles"],
"6-0":["Floyd, Electronic Devices, Ch. 5: collector resistance","ثبّت انحياز القاعدة وانت بتغير مقاومة المجمع","Hold base bias fixed while changing collector resistance","الانحياز ثابت","Bias fixed","انحياز متغير بيخلط أثر المقاومة بأثر نقطة التشغيل","Moving bias mixes resistance effect with operating point","غيّر مقاومة المجمع بالسحب، اقرأ كسب الجهد وسجله.","Drag the collector resistance, read the voltage gain, and record it.","غيّر الانحياز والمقاومة مع بعض","Change bias and resistance together","كبر المقاومة لحد التشبع وقِس كسب","Raise resistance into saturation and measure gain"],
"6-1":["Floyd, Electronic Devices, Ch. 7: FET transfer","ثبّت جهد المصرف وانت بتغير جهد البوابة","Hold drain voltage fixed while sweeping gate voltage","جهد المصرف ثابت","Drain voltage fixed","جهد مصرف متغير بيبوظ منحنى النقل","Moving drain voltage corrupts the transfer curve","غيّر جهد البوابة والمصدر بالسحب، اقرأ تيار المصرف وسجله.","Drag gate-source voltage, read the drain current, and record it.","غيّر جهدي البوابة والمصرف مع بعض","Change gate and drain voltages together","قِس تحت العتبة وسميه تيار نقل","Measure below threshold and call it transfer current"],
"6-2":["Floyd, Electronic Devices, Ch. 12: op-amp","راجع التغذية الموجبة والسالبة قبل القياس","Check both supply rails before measuring","التغذيتين جاهزين","Both rails ready","تغذية ناقصة بتقص خرج المكبر عند حدها","A missing rail clips the amplifier output at its limit","غيّر جهد الدخل بالسحب، اقرأ جهد الخرج وسجله.","Drag the input voltage, read the output voltage, and record it.","زود الدخل لحد ما الخرج يتشبع","Raise the input until the output saturates","وصّل التغذية العكسية للطرف غير العاكس","Wire feedback to the non-inverting input"],
"6-3":["Floyd, Electronic Devices, Ch. 15: active filters","ثبّت سعة المكثف وانت بتغير المقاومة","Hold capacitance fixed while changing resistance","السعة ثابتة","Capacitance fixed","سعة متغيرة بتخلط أثرها بأثر المقاومة على القطع","Moving capacitance mixes its effect with resistance on cutoff","غيّر المقاومة بالسحب، اقرأ تردد القطع وسجله.","Drag the resistance, read the cutoff frequency, and record it.","غيّر المقاومة والسعة مع بعض","Change resistance and capacitance together","قِس القطع عند سعة خرج قصوى","Measure cutoff at maximum output amplitude"],
"7-0":["Floyd, Electronic Devices, Ch. 16: Wien oscillator","راجع توازن شبكة وين قبل بدء التذبذب","Check Wien network balance before oscillation","شبكة وين متوازنة","Wien network balanced","شبكة غير متوازنة بتوقف التذبذب أو تشوهه","An unbalanced network stops or distorts oscillation","غيّر سعة الشبكة بالسحب، اقرأ تردد التذبذب وسجله.","Drag the network capacitance, read the oscillation frequency, and record it.","غيّر مقاومة وسعة الشبكة مع بعض","Change network resistance and capacitance together","قِس التردد والموجة مشوهة بالتشبع","Measure frequency with the wave clipped by saturation"],
"7-1":["Floyd, Electronic Devices, Ch. 16: 555 timer","راجع توصيل طرفي العتبة والتفريغ","Check threshold and discharge pin wiring","أطراف 555 موصولة","555 pins wired","توصيل غلط بيوقف التذبذب أو يغير الزمن","Wrong wiring stops oscillation or changes the period","غيّر سعة التوقيت بالسحب، اقرأ زمن الدورة وسجله.","Drag the timing capacitance, read the period, and record it.","سيب طرف التحكم عائم من غير مكثف","Leave the control pin floating with no capacitor","غيّر المقاومات والسعة مع بعض","Change resistors and capacitance together"],
"7-2":["Rashid, Power Electronics: SCR phase control","راجع نبضة بوابة الثايرستور وحد تيارها","Check SCR gate pulse and its current limit","نبضة البوابة جاهزة","Gate pulse ready","نبضة ضعيفة بتخلي الثايرستور ما يقدحش","A weak pulse fails to fire the SCR","غيّر زاوية القدح بالسحب، اقرأ متوسط جهد الحمل وسجله.","Drag the firing angle, read the average load voltage, and record it.","اقدح البوابة بتيار فوق حدها","Fire the gate above its current limit","قِس المتوسط بمقياس قيمة قصوى","Measure the average with a peak-reading meter"],
"7-3":["Floyd, Electronic Devices, Ch. 3: regulator under load","راجع حد تيار الحمل قبل القياس","Check the load current limit before measuring","حد الحمل معروف","Load limit known","حمل فوق الحد بيوقع جهد الخرج","Overload pulls the output voltage down","غيّر تيار الحمل بالسحب، اقرأ جهد الخرج وسجله.","Drag the load current, read the output voltage, and record it.","زود الحمل فوق حد المنظم","Raise the load beyond the regulator limit","قِس التنظيم من غير حمل خالص","Measure regulation with no load at all"],
"9-0":["Floyd, Electronic Devices: free world","افحص كل وصلة وقطبية قبل الطاقة","Check every wire and polarity before power","الوصلات مفحوصة","Wiring checked","وصلة غلط بتقصر المصدر وبتعكس القراءة","Wrong wiring shorts the supply and reverses the reading","غيّر جهد المصدر بالسحب، اقرأ تيار الحمل وسجله.","Drag the supply voltage, read the load current, and record it.","شغل الطاقة قبل فحص الوصلات","Apply power before checking wiring","قصر المصدر عشان تختبر الحماية","Short the supply to test protection"]};
function floydMeta(d){
 var m=FLOYD_META[d.u+"-"+d.l]||FLOYD_META["0-0"];
 return {chap:m[0],setup:[m[1],m[2]],done:[m[3],m[4]],fault:[m[5],m[6]],
  meas:[m[7],m[8]],bad:[[m[9],m[10]],[m[11],m[12]]]};
}

function bbZero(scr,d){
 if(scr==="scr-arduino")return {ar:"راجع GND المشترك والتوصيل قبل الطاقة",en:"Check common GND and wiring before power",
  doneAr:"GND والتوصيل جاهزين",doneEn:"GND + wiring ready",
  actAr:"فحص GND والتوصيل",actEn:"Check GND + wiring"};
 return {ar:"صفّر العداد قبل أول قراءة",en:"Zero the instrument before the first reading",
  doneAr:"العداد مصفر",doneEn:"Instrument zeroed",actAr:"صفّر العداد",actEn:"Zero the instrument"};
}
function bbSecond(scr,d){
 if(scr==="scr-serway"){var sm=serwayMeta(d);return {ar:sm.setup[0],en:sm.setup[1],doneAr:sm.done[0],doneEn:sm.done[1]};}
 if(scr==="scr-hecht"){var hm=hechtMeta(d);return {ar:hm.setup[0],en:hm.setup[1],doneAr:hm.done[0],doneEn:hm.done[1]};}
 if(scr==="scr-cengel"){var cm=cengelMeta(d);return {ar:cm.setup[0],en:cm.setup[1],doneAr:cm.done[0],doneEn:cm.done[1]};}
 if(scr==="scr-floyd"){var fm=floydMeta(d);return {ar:fm.setup[0],en:fm.setup[1],doneAr:fm.done[0],doneEn:fm.done[1]};}
 if(scr==="scr-arduino"){var m=ardMeta(d);return {ar:m.setupAr,en:m.setupEn,doneAr:m.doneAr,doneEn:m.doneEn};}
 return {ar:"حاذِ الجهاز على علامات المركز",en:"Align the apparatus on the centre marks",doneAr:"الجهاز محاذى",doneEn:"Apparatus aligned"};
}
function bbPrec(scr,d){
 var second=bbSecond(scr,d),zero=bbZero(scr,d);
 return [
  {id:"zero",ar:zero.ar,en:zero.en},
  {id:"second",ar:second.ar,en:second.en},
  {id:"least",ar:scr==="scr-arduino"?"اقرأ المقياس واستنى استقرار الإشارة، وسجل القيمة اللي شايفها بنفسك":"اقرأ المؤشر على المقياس وانتبه لأصغر تدريج، واستنى استقراره",
   en:scr==="scr-arduino"?"Read the scale, wait for the signal to settle, and type the value you see yourself":"Read the needle on the scale, mind the least count, and wait for it to settle"}
 ];
}
function bbDistract(scr,d){
 if(scr==="scr-arduino")return ardMeta(d).bad.map(function(b,i){
  return {id:"ardbad"+i,ar:b[0],en:b[1]};});
 if(scr==="scr-serway")return serwayMeta(d).bad.map(function(b,i){
   return {id:"serwaybad"+i,ar:b[0],en:b[1]};});
 if(scr==="scr-hecht")return hechtMeta(d).bad.map(function(b,i){
  return {id:"hechtbad"+i,ar:b[0],en:b[1]};});
 if(scr==="scr-cengel")return cengelMeta(d).bad.map(function(b,i){
  return {id:"cengelbad"+i,ar:b[0],en:b[1]};});
 if(scr==="scr-floyd")return floydMeta(d).bad.map(function(b,i){
  return {id:"floydbad"+i,ar:b[0],en:b[1]};});
 return [
  {id:"gloves",ar:"البس جوانتي قطني طول القياس",en:"Wear cotton gloves throughout"},
  {id:"level",ar:"سوِّ الترابيزة بميزان مياه قبل كل قراءة",en:"Level the table with a spirit level before every reading"}];
}
var BB_CHAPTER={
 "scr-serway":{0:"Serway & Jewett, Ch. 1-3",1:"Serway & Jewett, Ch. 2-4",2:"Serway & Jewett, Ch. 5-6",
  3:"Serway & Jewett, Ch. 7-9",4:"Serway & Jewett, Ch. 10-11",5:"Serway & Jewett, Ch. 15-17",
  6:"Serway & Jewett, Ch. 23-32",7:"Serway & Jewett, Ch. 35-42",8:"Serway & Jewett, Ch. 14, 19-22",
  9:"Serway & Jewett, Ch. 33, 34, 39, 44"},
 "scr-hecht":{0:"Hecht, Optics, Ch. 3-5",1:"Hecht, Optics, Ch. 5-6",2:"Hecht, Optics, Ch. 9",
  3:"Hecht, Optics, Ch. 10",4:"Hecht, Optics, Ch. 8",5:"Hecht, Optics, Ch. 12-13",
  6:"Hecht, Optics, Ch. 2-3, 13",7:"Hecht, Optics, Ch. 11-13",9:"Hecht, Optics · free world"},
 "scr-cengel":{0:"Cengel & Boles, Ch. 1-3",1:"Cengel & Boles, Ch. 2, 16",2:"Cengel & Boles, Ch. 4-5",
  3:"Cengel & Boles, Ch. 3, 7",4:"Cengel & Boles, Ch. 6-9",5:"Cengel & Boles, Ch. 11",
  6:"Cengel & Boles, Ch. 3, 5",7:"Cengel & Boles, Ch. 8, 14, 15, 17",9:"Cengel & Boles · free world"},
 "scr-floyd":{
  0:"Grob's Basic Electronics · Floyd Ch. 1",
  1:"Floyd, Electronic Devices, Ch. 1",
  2:"Floyd, Electronic Devices, Ch. 2",
  3:"Floyd, Electronic Devices, Ch. 4-7",
  4:"Rashid, Power Electronics · Floyd",
  5:"Floyd, Digital Fundamentals",
  6:"Floyd, Electronic Devices, Ch. 7-12",
  7:"Floyd, Electronic Devices, Ch. 13-16",
  9:"Floyd, Electronic Devices · free world"},
 "scr-arduino":{0:"Arduino Starter Kit · Monk, Programming Arduino",1:"Arduino Starter Kit · input and control",
  2:"Monk, Programming Arduino · sensors",3:"Arduino Robotics · motors",
  4:"Monk, Programming Arduino, Ch. 8-11",5:"Monk, Programming Arduino, Ch. 12-15",
  9:"Programming Arduino · free world"}};
function bbAim(d){
 return L("قِس "+(d.yAr)+" مقابل "+(d.xAr)+" واستخرج "+(d.extAr)+" من ميل رسمك.",
          "Measure "+d.yEn+" against "+d.xEn+" and extract "+d.extEn+" from your graph slope.");
}
/* Cengel signature: the state diagram the chapter actually uses,
   live with the drag. Cover the title and the mechanism still
   names the book: boundary, dome, T-s rectangle, psychrometric
   curve, Mach cone, or an energy balance that must close. */
function cengelSignature(d,p,q,ph,rows){
 var kind=kindOf("scr-cengel",d);
 var titles={
  tank:["حدود نظام وتدفقات","System boundary and fluxes"],
  manometer:["ضغط هيدروستاتيكي مع العمق","Hydrostatic pressure with depth"],
  density:["كتلة ضد حجم","Mass against volume"],
  boyle:["أيزوثيرمات P-v","P-v isotherms"],
  heater:["طاقة داخلية وحرارة","Internal energy and temperature"],
  conduction:["توزيع حرارة في جدار","Temperature profile in a wall"],
  convection:["طبقة حدية حرارية","Thermal boundary layer"],
  radiation:["طيف إشعاع وقانون T⁴","Radiation spectrum and T⁴"],
  piston:["شغل حدود كمساحة","Boundary work as area"],
  enthalpy:["موازنة طاقة تدفق","Flow energy balance"],
  phase:["منحنى تسخين وهضبة انصهار","Heating curve, melting plateau"],
  joule:["شغل يتحول لطاقة داخلية","Work becomes internal energy"],
  isothermal:["تمدد أيزوثيرمال P-v","Isothermal P-v expansion"],
  adiabatic:["أدياباتي أشد انحدارًا","Steeper adiabatic path"],
  pv:["حلقة P-v ومساحتها","P-v loop and its area"],
  expansion:["شبكة بلورية تتمدد","Expanding lattice"],
  engine:["موازنة محرك حراري","Heat-engine balance"],
  carnot:["مستطيل كارنو T-s","Carnot T-s rectangle"],
  entropy:["إنتروبيا واتجاه العملية","Entropy and process direction"],
  cycles:["ثلاث دورات قدرة","Three power cycles"],
  fridge:["دورة تبريد معكوسة","Reversed refrigeration cycle"],
  cop:["COP ضد حرارة البارد","COP against cold temperature"],
  heatpump:["QL + W = QH","QL + W = QH"],
  insulation:["فقد ضد سماكة العزل","Loss against insulation thickness"],
  saturation:["قبة تشبع الماء","Water saturation dome"],
  quality:["خط ربط الجودة في القبة","Quality tie line in the dome"],
  massbalance:["موازنة كتلة حجم ضابط","Control-volume mass balance"],
  nozzle:["إنثالبي يتحول لسرعة","Enthalpy becomes velocity"],
  exergy:["إكسرجي مفيدة ومدمرة","Useful and destroyed exergy"],
  humidity:["مخطط سيكرومتري","Psychrometric chart"],
  combustion:["موازنة كتل احتراق","Combustion mass balance"],
  mach:["مخروط ماخ","Mach cone"],
  freethermo:["محطة ودورة حالة","Plant and state cycle"]
 };
 var t=titles[kind]||["حالة حرارية حية","Live thermal state"];
 var s='<text x="10" y="18" class="bb-sig-t">'+L(t[0],t[1])+'</text>';
 function axes(xl,yl){
  return '<line x1="38" y1="108" x2="236" y2="108" stroke="#8cd2c6" stroke-width="2"/>'
   +'<line x1="38" y1="108" x2="38" y2="30" stroke="#8cd2c6" stroke-width="2"/>'
   +'<text x="236" y="124" class="bb-sig-l" text-anchor="end">'+xl+'</text>'
   +'<text x="24" y="36" class="bb-sig-l">'+yl+'</text>';
 }
 function curve(fn,col,w,dash){
  var out="";
  for(var i=0;i<=48;i++){var u=i/48;out+=(i?"L":"M")+(42+u*188)+" "+(104-clamp(fn(u),0,1)*68)+" ";}
  return '<path d="'+out+'" fill="none" stroke="'+col+'" stroke-width="'+(w||3)+'" stroke-linejoin="round"'
   +(dash?' stroke-dasharray="'+dash+'"':"")+'/>';
 }
 function state(u,v,col){
  return '<circle cx="'+(42+clamp(u,0,1)*188)+'" cy="'+(104-clamp(v,0,1)*68)+'" r="7" fill="'+(col||"#e8a33d")+'" stroke="#fff" stroke-width="2"/>';
 }
 function bars(items){
  var out="";
  items.forEach(function(b,i){
   var bx=48+i*62,bh=12+58*clamp(b[1],0,1);
   out+='<rect x="'+bx+'" y="'+(106-bh)+'" width="38" height="'+bh+'" rx="6" fill="'+b[2]+'" opacity=".9"/>'
    +'<text x="'+(bx+19)+'" y="124" class="bb-sig-l" text-anchor="middle">'+b[0]+'</text>';
  });
  return out;
 }
 function loopPath(x,y,w,h,col,rev){
  var u=(ph*0.18)%1,per=2*(w+h),dist=u*per,px,py;
  if(rev)dist=per-dist;
  if(dist<w){px=x+dist;py=y;}
  else if(dist<w+h){px=x+w;py=y+dist-w;}
  else if(dist<2*w+h){px=x+w-(dist-w-h);py=y+h;}
  else{px=x;py=y+h-(dist-2*w-h);}
  return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="'+col+'" fill-opacity=".16" stroke="'+col+'" stroke-width="3.5"/>'
   +'<circle cx="'+px+'" cy="'+py+'" r="7" fill="#e9f3f0" stroke="'+col+'" stroke-width="3"/>';
 }
 function dome(){
  return '<path d="M48 106 C76 42 112 30 138 30 C172 30 206 58 228 106" fill="rgba(109,179,242,.16)" stroke="#6db3f2" stroke-width="3.5"/>'
   +'<text x="138" y="24" class="bb-sig-l" text-anchor="middle">critical</text>';
 }
 if(kind==="tank"){
  s+='<rect x="62" y="36" width="126" height="70" rx="14" fill="rgba(47,212,167,.14)" stroke="#2fd4a7" stroke-width="3" stroke-dasharray="9 7" stroke-dashoffset="'+(-(ph*16)%16)+'"/>'
   +'<rect x="92" y="54" width="66" height="38" rx="10" fill="rgba(47,212,167,.30)" stroke="#2fd4a7" stroke-width="2.5"/>'
   +arrow(30,62,62,62,"#ff7a6b",3)+'<text x="28" y="54" class="bb-sig-l">Q</text>'
   +arrow(188,62,224,62,"#ffd166",3)+'<text x="226" y="54" class="bb-sig-l">W</text>'
   +'<line x1="30" y1="96" x2="52" y2="96" stroke="#a7c2bb" stroke-width="3"/><path d="M44 88 L56 96 L44 104" fill="none" stroke="#ff7a6b" stroke-width="3"/>'
   +'<text x="125" y="124" class="bb-sig-l" text-anchor="middle">m = const</text>';
 }else if(kind==="manometer"||kind==="density"){
  s+=axes(kind==="manometer"?"h":"V",kind==="manometer"?"P":"m")
   +curve(function(u){return 0.08+0.84*u;},"#e8a33d",3.5)
   +state(p,q)+'<text x="150" y="44" class="bb-sig-l">'+(kind==="manometer"?"slope = ρg":"slope = ρ")+'</text>';
 }else if(kind==="boyle"||kind==="isothermal"||kind==="adiabatic"){
  s+=axes("v","P");
  [0.42,0.62,0.84].forEach(function(k,i){
   s+=curve(function(u){return clamp(k/(0.22+u),0,1);},i===1?"#e8a33d":"rgba(140,210,198,.45)",i===1?3.5:2.2);
  });
  if(kind==="adiabatic")s+=curve(function(u){return clamp(0.72/Math.pow(0.22+u,1.4),0,1);},"#6db3f2",3.5,"7 5");
  s+=state(p,q)+'<text x="150" y="40" class="bb-sig-l">'+(kind==="adiabatic"?"adiabatic":"isotherm")+'</text>';
 }else if(kind==="heater"||kind==="enthalpy"||kind==="joule"){
  s+=bars(kind==="joule"
    ?[["W",0.25+0.7*p,"#ffd166"],["ΔU",0.2+0.68*q,"#ff7a6b"],["loss",0.18,"#a7c2bb"]]
    :[["Qin",0.3+0.62*p,"#ff7a6b"],[kind==="enthalpy"?"ΔH":"ΔU",0.24+0.66*q,"#e8a33d"],["out",0.22,"#6db3f2"]]);
 }else if(kind==="conduction"||kind==="insulation"){
  s+='<rect x="48" y="38" width="34" height="68" fill="#e85d2a"/>'
   +'<rect x="82" y="38" width="'+(kind==="insulation"?34+72*p:96)+'" height="68" fill="url(#cgInsul)" opacity=".9"/>'
   +'<rect x="'+(kind==="insulation"?116+72*p:178)+'" y="38" width="'+(kind==="insulation"?114-72*p:52)+'" height="68" fill="#3f8fd2"/>'
   +curve(function(u){return 0.88-0.72*u;},"#ffd166",3.5)
   +'<text x="58" y="124" class="bb-sig-l">Th</text><text x="214" y="124" class="bb-sig-l">Tc</text>';
 }else if(kind==="convection"){
  s+='<rect x="196" y="34" width="34" height="74" fill="#e85d2a"/>';
  for(var i=0;i<5;i++){
   var yy=48+i*14;
   s+='<path d="M42 '+yy+' C100 '+(yy-10)+' 150 '+(yy+8)+' 196 '+yy+'" fill="none" stroke="#6db3f2" stroke-width="3" stroke-dasharray="3 14" stroke-dashoffset="'+(-(ph*70)%17)+'"/>';
  }
  s+=curve(function(u){return 0.18+0.72*Math.pow(u,3);},"#ffd166",3)
   +'<text x="52" y="124" class="bb-sig-l">T∞</text><text x="204" y="124" class="bb-sig-l">Ts</text>';
 }else if(kind==="radiation"){
  s+=axes("λ","Eλ")
   +curve(function(u){var peak=0.72-0.42*p;return (0.25+0.7*q)*Math.exp(-Math.pow(u-peak,2)/0.035);},"#ff7a6b",3.5)
   +curve(function(u){return 0.18*Math.exp(-Math.pow(u-0.72,2)/0.05);},"rgba(140,210,198,.5)",2.2,"6 5")
   +'<text x="142" y="40" class="bb-sig-l">T⁴</text>';
 }else if(kind==="piston"||kind==="pv"){
  s+=axes("V","P")+loopPath(72,42,132,58,"#e8a33d",false)
   +'<text x="138" y="76" class="bb-sig-l" text-anchor="middle">area = W</text>';
 }else if(kind==="phase"){
  s+=axes("Q","T")
   +'<path d="M44 96 L104 70 H176 L226 42" fill="none" stroke="#6db3f2" stroke-width="4" stroke-linejoin="round"/>'
   +state(0.32+0.36*p,0.5,"#6db3f2")
   +'<text x="140" y="60" class="bb-sig-l" text-anchor="middle">melt</text>';
 }else if(kind==="expansion"){
  for(var r=0;r<3;r++)for(var c=0;c<6;c++){
   var lx=58+c*(24+10*p),ly=52+r*26;
   s+='<circle cx="'+lx+'" cy="'+ly+'" r="7" fill="#ffd166"/>'
    +(c<5?'<line x1="'+lx+'" y1="'+ly+'" x2="'+(lx+24+10*p)+'" y2="'+ly+'" stroke="rgba(255,209,102,.55)" stroke-width="3"/>':"");
  }
  s+='<text x="138" y="124" class="bb-sig-l" text-anchor="middle">spacing grows with ΔT</text>';
 }else if(kind==="engine"||kind==="exergy"){
  var useful=kind==="engine"?0.34:0.42;
  s+=bars([["Qin",0.35+0.6*p,"#ff7a6b"],["W",0.18+0.62*q*useful/0.34,"#2fd4a7"],
           [kind==="exergy"?"Xdest":"Qout",0.55,"#6db3f2"]]);
 }else if(kind==="carnot"||kind==="entropy"||kind==="freethermo"){
  s+=axes("s","T")+loopPath(76,42,124,58,kind==="entropy"?"#ff7a6b":"#2fd4a7",false)
   +'<text x="138" y="76" class="bb-sig-l" text-anchor="middle">'+(kind==="entropy"?"ΔS":"area = W")+'</text>';
 }else if(kind==="cycles"){
  s+='<path d="M34 96 C48 44 74 38 92 96Z" fill="rgba(109,179,242,.18)" stroke="#6db3f2" stroke-width="3"/>'
   +loopPath(108,48,48,52,"#e8a33d",false)
   +'<path d="M178 100 L196 44 H224 L232 100Z" fill="rgba(255,122,107,.16)" stroke="#ff7a6b" stroke-width="3"/>'
   +'<text x="62" y="120" class="bb-sig-l" text-anchor="middle">Rankine</text>'
   +'<text x="132" y="120" class="bb-sig-l" text-anchor="middle">Otto</text>'
   +'<text x="205" y="120" class="bb-sig-l" text-anchor="middle">Diesel</text>';
 }else if(kind==="fridge"||kind==="heatpump"){
  s+=axes("s","T")+loopPath(76,42,124,58,"#6db3f2",true)
   +arrow(52,96,76,96,"#6db3f2",3)+'<text x="34" y="90" class="bb-sig-l">QL</text>'
   +arrow(200,48,228,48,"#ff7a6b",3)+'<text x="214" y="40" class="bb-sig-l">QH</text>';
 }else if(kind==="cop"){
  s+=axes("Tc","COP")
   +curve(function(u){return clamp(0.08+0.9*Math.pow(u,2.2),0,1);},"#2fd4a7",3.5)
   +state(p,q)+'<text x="150" y="40" class="bb-sig-l">Th = 300 K</text>';
 }else if(kind==="saturation"){
  s+=axes("v","T")+dome()+state(0.25+0.5*p,0.25+0.62*q,"#ff7a6b")
   +'<text x="62" y="124" class="bb-sig-l">liquid</text><text x="190" y="124" class="bb-sig-l">vapour</text>';
 }else if(kind==="quality"){
  s+=axes("v","T")+dome()
   +'<line x1="62" y1="82" x2="216" y2="82" stroke="#ffd166" stroke-width="3.5"/>'
   +state(0.08+0.78*p,0.32,"#ffd166")
   +'<text x="52" y="74" class="bb-sig-l">vf</text><text x="208" y="74" class="bb-sig-l">vg</text>'
   +'<text x="138" y="124" class="bb-sig-l" text-anchor="middle">x = '+Math.round(d._x||0)+'%</text>';
 }else if(kind==="massbalance"){
  s+='<rect x="82" y="38" width="92" height="68" rx="14" fill="rgba(47,212,167,.14)" stroke="#2fd4a7" stroke-width="3" stroke-dasharray="9 7"/>'
   +'<rect x="94" y="'+(92-34*q)+'" width="68" height="'+(14+34*q)+'" fill="rgba(47,212,167,.45)"/>'
   +arrow(28,58,82,58,"#ffd166",4)+'<text x="24" y="50" class="bb-sig-l">in</text>'
   +arrow(174,88,228,88,"#6db3f2",4)+'<text x="204" y="80" class="bb-sig-l">out</text>'
   +'<text x="128" y="124" class="bb-sig-l" text-anchor="middle">dm/dt = 0</text>';
 }else if(kind==="nozzle"){
  s+=axes("x","h / V")
   +curve(function(u){return 0.86-0.62*u;},"#ff7a6b",3.5)
   +curve(function(u){return 0.16+0.72*Math.sqrt(u);},"#2fd4a7",3.5)
   +'<text x="58" y="42" class="bb-sig-l">h</text><text x="202" y="42" class="bb-sig-l">V</text>';
 }else if(kind==="humidity"){
  s+=axes("T","w");
  [0.35,0.55,0.78,1].forEach(function(k,i){
   s+=curve(function(u){return clamp(k*Math.pow(u,2.4),0,1);},i===3?"#6db3f2":"rgba(140,210,198,.45)",i===3?3.5:2.2);
  });
  s+=state(0.52,0.12+0.62*p,"#ffd166")
   +'<text x="166" y="40" class="bb-sig-l">φ = 100%</text>';
 }else if(kind==="combustion"){
  s+=bars([["fuel",0.2+0.55*p,"#e8a33d"],["air",0.25+0.68*q,"#6db3f2"],["exhaust",0.62,"#a7c2bb"]]);
 }else if(kind==="mach"){
  var ma=d._y||0;
  if(ma>1){
   var cone=Math.asin(1/ma),cl=150;
   s+='<path d="M52 72 L'+(52+cl*Math.cos(cone))+' '+(72-cl*Math.sin(cone))+' M52 72 L'+(52+cl*Math.cos(cone))+' '+(72+cl*Math.sin(cone))+'" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>'
    +'<path d="M24 44 H210 M24 100 H210" stroke="rgba(109,179,242,.5)" stroke-width="2.5" stroke-dasharray="3 12" stroke-dashoffset="'+(-(ph*70)%15)+'"/>'
    +'<circle cx="52" cy="72" r="8" fill="#e8a33d" stroke="#fff" stroke-width="2"/>'
    +'<text x="150" y="36" class="bb-sig-l" text-anchor="middle">Ma &gt; 1</text>'
    +'<text x="150" y="124" class="bb-sig-l" text-anchor="middle">sin μ = 1/Ma</text>';
  }else{
   s+=axes("V","Ma")+curve(function(u){return 0.08+0.84*u;},"#6db3f2",3.5)
    +state(p,q)+'<text x="142" y="40" class="bb-sig-l">Ma &lt; 1</text>'
    +'<path d="M58 58 C104 44 150 44 196 58 M58 86 C104 100 150 100 196 86" fill="none" stroke="rgba(109,179,242,.55)" stroke-width="2.5" stroke-dasharray="3 12" stroke-dashoffset="'+(-(ph*60)%15)+'"/>'
    +'<text x="150" y="124" class="bb-sig-l" text-anchor="middle">Ma = V/c</text>';
  }
 }else{
  s+=axes("v","P")+curve(function(u){return 0.2+0.65*u;},"#e8a33d",3.5)+state(p,q);
 }
 /* Arena signature proof: the recorded rows draw the process path
    on the state diagram as the student changes state, the current
    state point is ringed, and one balance line carries the numeric
    state values and the energy or mass balance computed from the
    same x and y the student is reading. A renamed slider toy has
    none of these three. */
 var graphKinds={manometer:1,density:1,boyle:1,isothermal:1,
  adiabatic:1,piston:1,pv:1,phase:1,carnot:1,entropy:1,cop:1,
  saturation:1,quality:1,nozzle:1,humidity:1,mach:1,fridge:1,
  heatpump:1,freethermo:1};
 if(graphKinds[kind]){
  var set=d.set,ys=set.map(function(v){return trueY(d,v,0);});
  var y0=Math.min.apply(null,ys),y1=Math.max.apply(null,ys);
  function PX(rx){return 42+clamp((rx-set[0])/((set[set.length-1]-set[0])||1),0,1)*188;}
  function PY(ry){return 104-clamp((ry-y0)/((y1-y0)||1),0,1)*68;}
  if(rows&&rows.length){
   var trail=rows.slice().sort(function(a,b){return a.x-b.x;});
   s+='<path d="'+trail.map(function(r,i){return (i?"L":"M")+PX(r.x).toFixed(1)+" "+PY(r.y).toFixed(1);}).join(" ")
    +'" fill="none" stroke="#ffd166" stroke-width="3" stroke-linejoin="round" stroke-dasharray="1 0" opacity=".95"/>';
   trail.forEach(function(r){
    s+='<circle cx="'+PX(r.x).toFixed(1)+'" cy="'+PY(r.y).toFixed(1)+'" r="4" fill="#ffd166" stroke="#12262a" stroke-width="1.6"/>';
   });
  }
  s+='<circle cx="'+(42+clamp(p,0,1)*188)+'" cy="'+(104-clamp(q,0,1)*68)
   +'" r="11" fill="none" stroke="#ffd166" stroke-width="2.6"/>';
 }
 var bx=d._x||0,by=d._y||0;
 function n(v){var a=Math.abs(v);return a>=100?v.toFixed(0):a>=10?v.toFixed(1):a>=1?v.toFixed(2):v.toFixed(3);}
 var bal="";
 switch(kind){
  case "tank":bal="m "+n(bx)+" kg · W "+n(by)+" N · W/m "+n(bx?by/bx:0);break;
  case "manometer":bal="h "+n(bx)+" m · P "+n(by)+" kPa · ρg "+n(bx?by/bx:0);break;
  case "density":bal="V "+n(bx)+" L · m "+n(by)+" kg · ρ "+n(bx?by/bx:0)+" kg/L";break;
  case "boyle":bal="V "+n(bx)+" L · P "+n(by)+" kPa · PV "+n(bx*by);break;
  case "heater":bal="ΔT "+n(bx)+" K · ΔU "+n(by)+" kJ · Q = ΔU";break;
  case "conduction":bal="ΔT "+n(bx)+" K · Q̇ "+n(by)+" W · kA/L "+n(bx?by/bx:0);break;
  case "convection":bal="ΔT "+n(bx)+" K · Q̇ "+n(by)+" W · hA "+n(bx?by/bx:0);break;
  case "radiation":bal="T "+n(bx)+" K · P "+n(by)+" W · P = εσAT⁴";break;
  case "piston":bal="ΔV "+n(bx)+" L · W "+n(by)+" kJ · P "+n(bx?by/bx*1000:0)+" kPa";break;
  case "enthalpy":bal="ΔT "+n(bx)+" K · ΔH "+n(by)+" kJ · mcp "+n(bx?by/bx:0);break;
  case "phase":bal="m "+n(bx)+" kg · Q "+n(by)+" kJ · L "+n(bx?by/bx:0)+" kJ/kg";break;
  case "joule":bal="W "+n(bx)+" kJ · ΔT "+n(by)+" K · ΔU = W";break;
  case "isothermal":bal="ln(V2/V1) "+n(bx)+" · W "+n(by)+" kJ · Q = W, ΔU = 0";break;
  case "adiabatic":bal="V2/V1 "+n(bx)+" · T2/T1 "+n(by)+" · Q = 0";break;
  case "pv":bal="P "+n(bx)+" kPa · W "+n(by)+" kJ · ΔV "+n(bx?by/bx*1000:0)+" L";break;
  case "expansion":bal="ΔT "+n(bx)+" K · ΔL "+n(by)+" mm · αL "+n(bx?by/bx:0);break;
  case "engine":bal="Qin "+n(bx)+" · W "+n(by)+" · Qout "+n(bx-by)+" kJ";break;
  case "carnot":bal="Tc "+n(bx)+" K · η "+n(by)+" · Th 600 K";break;
  case "entropy":bal="Q "+n(bx)+" kJ · ΔS "+n(by)+" kJ/K · T "+n(by?bx/by:0)+" K";break;
  case "cycles":bal="Qin "+n(bx)+" · W "+n(by)+" · Qout "+n(bx-by)+" MW";break;
  case "fridge":bal="W "+n(bx)+" · QL "+n(by)+" · QH "+n(bx+by)+" kW";break;
  case "cop":bal="Tc "+n(bx)+" K · COP "+n(by)+" · Th 300 K";break;
  case "heatpump":bal="W "+n(bx)+" · QH "+n(by)+" · QL "+n(by-bx)+" kW";break;
  case "insulation":bal="t "+n(bx)+" cm · Q̇ "+n(by)+" W · Q̇·t "+n(bx*by);break;
  case "saturation":bal="T "+n(bx)+" °C · Psat "+n(by)+" kPa";break;
  case "quality":bal="x "+n(bx)+"% · v "+n(by)+" m³/kg · vf 0.00104";break;
  case "massbalance":bal="in "+n(bx)+" · out "+n(by)+" kg/s · dm/dt "+n(by-bx);break;
  case "nozzle":bal="Δh "+n(bx)+" kJ/kg · V "+n(by)+" m/s · V²/2000 "+n(by*by/2000);break;
  case "exergy":bal="Sgen "+n(bx)+" · Xdest "+n(by)+" kJ · T0 "+n(bx?by/bx:0)+" K";break;
  case "humidity":bal="φ "+n(bx)+"% · w "+n(by)+" g/kg · wsat "+n(bx?by/(bx/100):0);break;
  case "combustion":bal="fuel "+n(bx)+" kg · air "+n(by)+" kg · AFR "+n(bx?by/bx:0);break;
  case "mach":bal="V "+n(bx)+" m/s · Ma "+n(by)+" · c "+n(by?bx/by:0)+" m/s";break;
  case "freethermo":bal="Th "+n(bx)+" K · η "+n(by)+" · Tc 300 K · Qout/Qin "+n(1-by);break;
  default:bal=n(bx)+" "+(d.xu||"")+" · "+n(by)+" "+(d.yu||"");
 }
 s+='<text x="125" y="145" class="bb-sig-b" text-anchor="middle" dir="ltr">'+esc(bal)+'</text>';
 return s;
}
/* Serway mechanism balance: the chapter quantity recomputed
   from the same x the student set and the same y the needle
   shows, so a signature drawing alone cannot fake the
   mechanism. Cover the title and the numbers still close. */
function serwayBalance(d,x,y){
 var k=d.u+"-"+d.l,n=function(v){return fmt(v);};
 switch(k){
  case "0-0":return "m/L "+n(y/x)+" kg/m · L "+n(x)+" m";
  case "0-1":return "measured/true "+n(y/x)+" · least count 0.001 mm";
  case "0-2":return "Fx²+Fy² "+n(x*x+36)+" · R² "+n(y)+" N²";
  case "0-3":return Math.abs(Math.cos(x*Math.PI/180))>0.05
    ?"|A||B| "+n(y/Math.cos(x*Math.PI/180))+" · cosθ "+n(Math.cos(x*Math.PI/180))
    :"A·B "+n(y)+" · θ "+n(x)+"° near 90";
  case "1-0":return "v = x/t "+n(y/x)+" m/s";
  case "1-1":return "a = 2x/t² "+n(2*y/(x*x))+" m/s²";
  case "1-2":return "g = 2h/t² "+n(2*x/y)+" m/s²";
  case "1-3":return "g = v²/R "+n(x*x/y)+" m/s²";
  case "2-0":case "10-0":return "m = F/a "+n(x/y)+" kg · a "+n(y)+" m/s²";
  case "2-1":return "reaction/action "+n(y/x)+" · F "+n(x)+" N";
  case "2-2":return "μk = fk/N "+n(y/x);
  case "2-3":return "ρ "+n(y/(x*1e-6*9.81))+" kg/m³ · V "+n(x)+" cm³";
  case "3-0":return "F = W/d "+n(y/x)+" N";
  case "3-1":return "mg "+n(y/x)+" N · m "+n(y/x/9.81)+" kg";
  case "3-2":return "P = E/t "+n(y/x)+" W";
  case "3-3":return "Δp/J "+n(y/x);
  case "4-0":return "ω = θ/t "+n(y/x)+" rad/s";
  case "4-1":return "I = 2K/ω² "+n(2*y/(x*x))+" kg·m²";
  case "4-2":return "I = τ/α "+n(x/y)+" kg·m²";
  case "4-3":return "L = Iω "+n(x*y)+" kg·m²/s";
  case "5-0":return "g = 4π²L/T² "+n(4*Math.PI*Math.PI*x/y)+" m/s²";
  case "5-1":return "μ = T/v² "+n(x/y)+" kg/m";
  case "5-2":return "f1 = fn/n "+n(y/x)+" Hz";
  case "5-3":return "v = fλ "+n(x*y)+" m/s";
  case "6-0":return "R = V/I "+n(x/y)+" Ω";
  case "6-1":return "Req "+n(x/y)+" Ω · ΣI = 0";
  case "6-2":return "k = B/I "+n(y/x)+" mT/A";
  case "6-3":return "N "+n(1000*y/x)+" turns · ε "+n(y)+" V";
  case "7-0":return "Δy·d "+n(x*y)+" mm² · Δy "+n(y)+" mm";
  case "7-1":return "(V0+1.4)/f "+n((y+1.4)/x)+" V per 10¹⁴ Hz";
  case "7-2":return "E + 13.6/n² "+n(y+13.6*x)+" eV";
  case "7-3":return "N sin⁴(θ/2) "+n(y*Math.pow(x,4))+" counts/min";
  case "8-0":return "ρg "+n(y/x)+" kPa/m · ρ "+n(1000*y/(x*9.81))+" kg/m³";
  case "8-1":return "ρ = 2000ΔP/v² "+n(2000*y/(x*x))+" kg/m³";
  case "8-2":return "mc "+n(y/x)+" kJ/K · c "+n(y/x/0.5)+" kJ/kg·K";
  case "8-3":return "nR/V "+n(y/x)+" kPa/K";
  case "9-0":return "L "+n(1000*y/(2*Math.PI*x))+" mH · XL "+n(y)+" Ω";
  case "9-1":return "fλ "+n(x*y)+" ×10⁶ m/s · λ "+n(y)+" m";
  case "9-2":return "N0 "+n(y*Math.exp(x/2.2))+" · t "+n(x)+" µs";
  case "9-3":return "A0 "+n(y*Math.exp(x/2.2))+" Bq · t "+n(x)+" day";
  default:return d.formula;
 }
}
function bbSignature(scr,d,x,y,ph,rows){
 var set=d.set;
 var p=set.length>1?clamp((x-set[0])/((set[set.length-1]-set[0])||1),0,1):0.5;
 var ys=set.map(function(v){return trueY(d,v,0);});
 var y0=Math.min.apply(null,ys),y1=Math.max.apply(null,ys);
 var q=y1>y0?clamp((y-y0)/(y1-y0),0,1):0.5;
 d._x=x;d._y=y;
 var s="";
  if(scr==="scr-serway"){
   /* Serway signature: the chapter mechanism itself, live with the
      drag. Cover the title and the free-body diagram, field lines,
      energy bars, wave nodes, state line or decay curve still name
      the chapter. No generic in/out arrows, no invented bars. */
   var sk=d.u+"-"+d.l,sm2=serwayMeta(d);
   s+='<text x="10" y="18" class="bb-sig-t">'+esc(EN()?sm2.sig[1]:sm2.sig[0])+'</text>';
   function sigBars(items){
    var out="";
    items.forEach(function(b,i){
     var bx=38+i*56,frac=clamp(b[1],0,1);
     out+='<rect x="'+bx+'" y="34" width="36" height="70" rx="8" fill="rgba(18,38,42,.8)" stroke="rgba(140,210,198,.4)"/>'
      +'<rect x="'+(bx+4)+'" y="'+(100-62*frac)+'" width="28" height="'+(62*frac)+'" rx="5" fill="'+b[2]+'"/>'
      +'<text x="'+(bx+18)+'" y="120" class="bb-sig-l" text-anchor="middle">'+b[0]+'</text>';
    });
    return out;
   }
   function sigGraph(curve,col,xlab,ylab){
    var pts="";
    for(var gi=0;gi<=40;gi++){
     var u=gi/40,v=clamp(curve(u),0,1);
     pts+=(gi?"L":"M")+(44+176*u)+" "+(104-68*v)+" ";
    }
    return '<line x1="44" y1="104" x2="226" y2="104" stroke="rgba(167,194,187,.6)" stroke-width="2"/>'
     +'<line x1="44" y1="104" x2="44" y2="30" stroke="rgba(167,194,187,.6)" stroke-width="2"/>'
     +'<path d="'+pts+'" fill="none" stroke="'+col+'" stroke-width="3.4" stroke-linecap="round"/>'
     +'<circle cx="'+(44+176*p)+'" cy="'+(104-68*clamp(curve(p),0,1))+'" r="6" fill="#ffd166" stroke="#fff" stroke-width="2"/>'
     +'<text x="226" y="120" class="bb-sig-l" text-anchor="end">'+xlab+'</text>'
     +'<text x="38" y="34" class="bb-sig-l" text-anchor="end">'+ylab+'</text>';
   }
   if(sk==="0-0"){
    s+=sigGraph(function(u){return u;},"#6db3f2","L","m");
   }else if(sk==="0-1"){
    s+='<rect x="24" y="52" width="202" height="30" rx="8" fill="#7d99a3"/>';
    for(var vi=0;vi<=20;vi++)s+='<line x1="'+(36+vi*9)+'" y1="52" x2="'+(36+vi*9)+'" y2="'+(52+(vi%5===0?20:12))+'" stroke="#22363d" stroke-width="2"/>';
    var vjaw=70+130*p;
    s+='<rect x="'+vjaw+'" y="40" width="58" height="54" rx="9" fill="rgba(18,38,42,.9)" stroke="#2fd4a7" stroke-width="2.6"/>';
    for(var vj=0;vj<=10;vj++)s+='<line x1="'+(vjaw+6+vj*4.6)+'" y1="94" x2="'+(vjaw+6+vj*4.6)+'" y2="'+(94-(vj%5===0?20:12))+'" stroke="#ffd166" stroke-width="2"/>';
    s+='<text x="125" y="122" class="bb-sig-l" text-anchor="middle">'+L("أصغر تدريج الورنية","vernier least count")+'</text>';
   }else if(sk==="0-2"){
    var fx2=36+118*p;
    s+=arrow(42,104,42+fx2,104,"#2fd4a7",5)+arrow(42+fx2,104,42+fx2,40,"#6db3f2",5)
     +arrow(42,104,42+fx2,40,"#e8a33d",5,"7 6")
     +'<text x="'+(42+fx2/2)+'" y="122" class="bb-sig-l" text-anchor="middle">Fx</text>'
     +'<text x="'+(58+fx2)+'" y="76" class="bb-sig-l">Fy</text>'
     +'<text x="'+(30+fx2/2)+'" y="64" class="bb-sig-l">R</text>';
   }else if(sk==="0-3"){
    var ang2=x*Math.PI/180,bx2=42+92*Math.cos(ang2),by2=104-92*Math.sin(ang2);
    s+='<polygon points="42,104 192,104 '+(bx2+150)+','+by2+' '+bx2+','+by2+'" fill="rgba(232,163,61,.16)" stroke="rgba(232,163,61,.55)"/>'
     +arrow(42,104,192,104,"#2fd4a7",5)+arrow(42,104,bx2,by2,"#6db3f2",5)
     +'<line x1="'+bx2+'" y1="'+by2+'" x2="'+bx2+'" y2="104" stroke="#a7c2bb" stroke-dasharray="5 6" stroke-width="2.4"/>'
     +'<text x="196" y="108" class="bb-sig-l">A</text><text x="'+(bx2+8)+'" y="'+(by2-6)+'" class="bb-sig-l">B</text>'
     +'<text x="150" y="44" class="bb-sig-l">|A×B|</text>';
   }else if(sk==="1-0"){
    s+=sigGraph(function(u){return u;},"#2fd4a7","t","x");
   }else if(sk==="1-1"){
    s+=sigGraph(function(u){return u*u;},"#e8a33d","t","x");
    for(var di=0;di<6;di++){var du=di/5;s+='<circle cx="'+(44+176*du*du)+'" cy="118" r="3.6" fill="#ffd166"/>';}
   }else if(sk==="1-2"){
    s+=sigGraph(function(u){return u;},"#ff7a6b","h","t²");
   }else if(sk==="1-3"){
    s+='<path d="M34 104 Q125 '+(104-118*(0.35+0.65*p))+' 216 104" fill="none" stroke="#6db3f2" stroke-width="3.4" stroke-dasharray="7 7"/>'
     +arrow(34,104,34+52*(0.4+p),104-52*(0.4+p),"#e8a33d",5)
     +arrow(34,104,34+52*(0.4+p),104,"#2fd4a7",3.6)
     +arrow(34+52*(0.4+p),104,34+52*(0.4+p),104-52*(0.4+p),"#6db3f2",3.6)
     ;
   }else if(sk==="2-0"){
    s+='<rect x="88" y="58" width="74" height="42" rx="11" fill="#147a5e" stroke="#7dffc4" stroke-width="2.4"/>'
     +'<text x="125" y="86" class="bb-sig-l" text-anchor="middle">m</text>'
     +arrow(162,79,162+34+52*p,79,"#e8a33d",6)+arrow(88,79,88-30-34*q,79,"#ff7a6b",4)
     +arrow(125,58,125,30,"#6db3f2",5)+arrow(125,100,125,122,"#ff7a6b",5)
     +'<text x="'+(172+52*p)+'" y="72" class="bb-sig-l">F</text><text x="104" y="38" class="bb-sig-l">N</text>'
     +'<text x="132" y="122" class="bb-sig-l">mg</text>';
   }else if(sk==="2-1"){
    var push2=34+62*p;
    s+='<rect x="24" y="58" width="58" height="42" rx="10" fill="#147a5e"/><rect x="168" y="58" width="58" height="42" rx="10" fill="#176b8a"/>'
     +'<text x="53" y="86" class="bb-sig-l" text-anchor="middle">A</text><text x="197" y="86" class="bb-sig-l" text-anchor="middle">B</text>'
     +arrow(125,44,125-push2,44,"#2fd4a7",6)+arrow(125,54,125+push2,54,"#6db3f2",6)
     ;
   }else if(sk==="2-2"){
    s+=sigGraph(function(u){return u;},"#ff7a6b","N","fk");
   }else if(sk==="2-3"){
    s+='<path d="M54 34 h142 l-12 70 h-118 z" fill="rgba(77,184,232,.28)" stroke="#8fd3ff" stroke-width="2.6"/>'
     +'<rect x="88" y="'+(40+18*p)+'" width="74" height="46" rx="10" fill="#9a6130" stroke="#e8a33d" stroke-width="2.6"/>'
     +arrow(176,104,176,104-34-42*q,"#2fd4a7",6)+arrow(72,44,72,96,"#ff7a6b",5)
     +'<text x="184" y="70" class="bb-sig-l">Fb</text><text x="48" y="76" class="bb-sig-l">mg</text>';
   }else if(sk==="3-0"){
    s+='<rect x="52" y="'+(104-62*q)+'" width="'+(42+118*p)+'" height="'+(62*q)+'" fill="rgba(232,163,61,.5)" stroke="#e8a33d" stroke-width="2.6"/>'
     +'<line x1="44" y1="104" x2="226" y2="104" stroke="rgba(167,194,187,.6)" stroke-width="2"/>'
     +'<line x1="44" y1="104" x2="44" y2="30" stroke="rgba(167,194,187,.6)" stroke-width="2"/>'
     +'<text x="226" y="120" class="bb-sig-l" text-anchor="end">d</text><text x="38" y="38" class="bb-sig-l" text-anchor="end">F</text>'
     +'<text x="125" y="94" class="bb-sig-l" text-anchor="middle">W</text>';
   }else if(sk==="3-1"){
    var bu=((ph*0.28)%1+1)%1;
    s+=sigBars([["U",1-bu*bu,"#e8a33d"],["KE",bu*bu,"#2fd4a7"],["E",1,"#6db3f2"]]);
   }else if(sk==="3-2"){
    s+=sigGraph(function(u){return u;},"#ffd166","t","E");
   }else if(sk==="3-3"){
    s+='<path d="M44 104 Q125 '+(104-104*q)+' 206 104 L206 104 L44 104 Z" fill="rgba(232,163,61,.45)" stroke="#e8a33d" stroke-width="2.8"/>'
     +arrow(44,44,44+52+92*p,44,"#2fd4a7",6)
     +'<text x="96" y="122" class="bb-sig-l" text-anchor="middle">J = Δp</text>';
   }else if(sk==="4-0"){
    var ra=ph*(0.7+1.7*q);
    s+='<ellipse cx="125" cy="72" rx="82" ry="34" fill="rgba(18,38,42,.8)" stroke="#7d99a3" stroke-width="4"/>'
     +'<line x1="125" y1="72" x2="'+(125+72*Math.cos(ra))+'" y2="'+(72+29*Math.sin(ra))+'" stroke="#e8a33d" stroke-width="5" stroke-linecap="round"/>'
     +'<circle cx="125" cy="72" r="9" fill="#c7d8de"/>'
     ;
   }else if(sk==="4-1"){
    s+=sigGraph(function(u){return u*u;},"#b388ff","ω","K");
   }else if(sk==="4-2"){
    s+='<circle cx="105" cy="72" r="42" fill="none" stroke="#7d99a3" stroke-width="9"/>'
     +arrow(105,72,147,72,"#6db3f2",4)+arrow(147,42,147,96,"#e8a33d",6)
     +'<path d="M164 42 A52 52 0 0 1 164 102" fill="none" stroke="#e8a33d" stroke-width="4"/>'
     +'<text x="122" y="64" class="bb-sig-l">r</text><text x="156" y="52" class="bb-sig-l">F</text>'
     +'<text x="176" y="86" class="bb-sig-l">τ</text>';
   }else if(sk==="4-3"){
    s+=sigGraph(function(u){return 0.25/(0.25+u);},"#b388ff","I","ω");
   }else if(sk==="5-0"){
    s+=sigGraph(function(u){return u;},"#4dd0e1","L","T²");
   }else if(sk==="5-1"){
    s+='<line x1="24" y1="72" x2="226" y2="72" stroke="rgba(167,194,187,.45)" stroke-dasharray="6 7"/>'
     +'<path d="'+(function(){var pts="";for(var wi=0;wi<=60;wi++){var u=wi/60;pts+=(wi?"L":"M")+(24+202*u)+" "+(72-34*Math.sin(u*8.5-ph*(2+5*q)))+" ";}return pts;})()+'" fill="none" stroke="#4dd0e1" stroke-width="4"/>'
     +arrow(44,40,44+52+92*p,40,"#e8a33d",5);
   }else if(sk==="5-2"){
    var nh=Math.round(x),pts3="";
    for(var si=0;si<=80;si++){var su=si/80;pts3+=(si?"L":"M")+(24+202*su)+" "+(72-38*Math.sin(nh*Math.PI*su)*Math.cos(ph*5))+" ";}
    s+='<line x1="24" y1="72" x2="226" y2="72" stroke="rgba(167,194,187,.45)" stroke-dasharray="6 7"/>'
     +'<path d="'+pts3+'" fill="none" stroke="#4dd0e1" stroke-width="4"/>';
    for(var ni=0;ni<=nh;ni++)s+='<circle cx="'+(24+202*ni/nh)+'" cy="72" r="5" fill="#ffd166"/>';
    s+='<text x="92" y="122" class="bb-sig-l" text-anchor="middle">n = '+nh+'</text>';
   }else if(sk==="5-3"){
    var ch=34+62*q;
    s+='<path d="M84 30 h82 v74 h-82 z" fill="rgba(143,211,255,.14)" stroke="#8fd3ff" stroke-width="2.8"/>'
     +'<rect x="88" y="'+(104-ch)+'" width="74" height="'+ch+'" fill="rgba(77,184,232,.65)"/>'
     +'<path d="M92 '+(62-ch/4)+' Q125 '+(30-ch/4)+' 158 '+(62-ch/4)+'" fill="none" stroke="#6db3f2" stroke-width="3.4"/>'
     +arrow(186,30,186,104-ch,"#e8a33d",4)+'<text x="194" y="70" class="bb-sig-l">λ/4</text>';
   }else if(sk==="6-0"){
    s+=sigGraph(function(u){return u;},"#ffb36b","V","I");
   }else if(sk==="6-1"){
    s+='<circle cx="125" cy="68" r="10" fill="#fff" stroke="#e8a33d" stroke-width="3.4"/>'
     +arrow(34,68,112,68,"#2fd4a7",6)+arrow(138,68,216,68,"#e8a33d",5)
     +arrow(125,78,125,112,"#6db3f2",5)
     +'<text x="58" y="54" class="bb-sig-l">I</text><text x="176" y="54" class="bb-sig-l">I2</text>'
     +'<text x="134" y="104" class="bb-sig-l">I3</text><text x="125" y="126" class="bb-sig-l" text-anchor="middle">ΣI = 0</text>';
   }else if(sk==="6-2"||sk==="6-3"){
    s+='<ellipse cx="125" cy="70" rx="96" ry="40" fill="none" stroke="rgba(109,179,242,.55)" stroke-width="2.6"/>'
     +'<ellipse cx="125" cy="70" rx="72" ry="30" fill="none" stroke="rgba(109,179,242,.75)" stroke-width="2.6"/>'
     +'<rect x="58" y="62" width="134" height="16" rx="8" fill="#7d99a3"/>';
    for(var ci=0;ci<7;ci++)s+='<ellipse cx="'+(72+ci*17)+'" cy="70" rx="10" ry="30" fill="none" stroke="#e8a33d" stroke-width="4"/>';
    if(sk==="6-2")s+=arrow(66,70,184,70,"#6db3f2",5)+'<text x="125" y="122" class="bb-sig-l" text-anchor="middle">B = kI</text>';
    else s+='<rect x="18" y="48" width="26" height="44" fill="#c1442e"/><rect x="44" y="48" width="26" height="44" fill="#2f6fb2"/>'
     +'<text x="125" y="122" class="bb-sig-l" text-anchor="middle">ε = −N dΦ/dt</text>';
   }else if(sk==="7-0"){
    var gap2=22+42*p,fr2=10+24*q;
    s+='<rect x="62" y="30" width="14" height="78" fill="#7d99a3"/>'
     +'<rect x="65" y="'+(69-gap2/2-6)+'" width="8" height="12" fill="#07141c"/>'
     +'<rect x="65" y="'+(69+gap2/2-6)+'" width="8" height="12" fill="#07141c"/>'
     +'<path d="M76 '+(69-gap2/2)+' L196 '+(69-fr2*2)+' M76 '+(69-gap2/2)+' L196 69 M76 '+(69+gap2/2)+' L196 '+(69+fr2*2)+' M76 '+(69+gap2/2)+' L196 69" stroke="rgba(255,89,100,.65)" stroke-width="2.4"/>'
     +'<rect x="196" y="28" width="12" height="82" fill="#e8f4ee"/>';
    for(var fi=-2;fi<=2;fi++)s+='<rect x="199" y="'+(64+fi*fr2)+'" width="6" height="10" fill="#17323c" opacity="'+(0.25+0.75*Math.pow(Math.cos(fi*0.8),2))+'"/>';
    s+='<text x="125" y="126" class="bb-sig-l" text-anchor="middle">Δy = λL/d</text>';
   }else if(sk==="7-1"){
    s+=sigGraph(function(u){return clamp((u-0.18)/0.82,0,1);},"#ffd166","f","V0");
   }else if(sk==="7-2"){
    for(var li2=1;li2<=5;li2++){
     var ly2=104-68/(li2*li2);
     s+='<line x1="52" y1="'+ly2+'" x2="190" y2="'+ly2+'" stroke="'+(li2===1?"#e8a33d":"#a7c2bb")+'" stroke-width="'+(li2===1?4:2.6)+'"/>'
      +'<text x="196" y="'+(ly2+4)+'" class="bb-sig-l">n='+li2+'</text>';
    }
    s+=arrow(122,44,122,96,"#ffd166",4)+'<text x="132" y="66" class="bb-sig-l">hν</text>';
   }else if(sk==="7-3"){
    var th2=2*Math.asin(clamp(x,0,1));
    s+='<rect x="104" y="28" width="12" height="82" fill="#e8a33d"/>'
     +arrow(24,69,104,69,"#ffd166",5)
     +arrow(116,69,116+86*Math.cos(th2),69-86*Math.sin(th2),"#ff7a6b",5)
     +arrow(116,69,202,69,"#2fd4a7",3.6)
     +'<text x="150" y="46" class="bb-sig-l">θ</text><text x="44" y="58" class="bb-sig-l">α</text>'
     +'<text x="125" y="126" class="bb-sig-l" text-anchor="middle">N ∝ 1/sin⁴(θ/2)</text>';
   }else if(sk==="8-0"){
    s+='<path d="M54 30 h142 l-10 74 h-122 z" fill="rgba(77,184,232,.3)" stroke="#8fd3ff" stroke-width="2.6"/>'
     +'<circle cx="125" cy="'+(48+44*p)+'" r="9" fill="#17323c" stroke="#2fd4a7" stroke-width="3"/>'
     +arrow(125,48+44*p,125,24+44*p,"#6db3f2",4)+arrow(125,48+44*p,125,72+44*p,"#6db3f2",4)
     +arrow(125,48+44*p,161,48+44*p,"#6db3f2",4)+arrow(125,48+44*p,89,48+44*p,"#6db3f2",4)
     +arrow(216,34,216,48+44*p,"#e8a33d",4)+'<text x="222" y="70" class="bb-sig-l">h</text>';
   }else if(sk==="8-1"){
    s+='<path d="M24 44 H96 L122 60 H150 L176 44 H226 V96 H176 L150 80 H122 L96 96 H24 Z" fill="rgba(143,211,255,.16)" stroke="#8fd3ff" stroke-width="2.8"/>'
     +arrow(38,70,88,70,"#2fd4a7",5)+arrow(118,70,154,70,"#e8a33d",6)+arrow(182,70,218,70,"#2fd4a7",5)
     +'<text x="125" y="122" class="bb-sig-l" text-anchor="middle">P + ½ρv² = const</text>';
   }else if(sk==="8-2"){
    s+='<path d="M62 38 h126 l-12 66 h-102 z" fill="rgba(232,163,61,'+(0.22+0.45*q)+')" stroke="#8fd3ff" stroke-width="2.8"/>';
    for(var mi=0;mi<16;mi++){
     var mx=76+((mi*37+ph*(12+34*q))%98),my=54+((mi*23+ph*(8+22*q))%42);
     s+='<circle cx="'+mx+'" cy="'+my+'" r="3.6" fill="#fff2df"/>';
    }
    s+='<rect x="204" y="34" width="12" height="66" rx="6" fill="rgba(143,211,255,.2)" stroke="#8fd3ff"/>'
     +'<rect x="207" y="'+(94-48*q)+'" width="6" height="'+(48*q+6)+'" fill="#ff7a6b"/>'
     +'<text x="125" y="124" class="bb-sig-l" text-anchor="middle">Q = mcΔT</text>';
   }else if(sk==="8-3"){
    s+=sigGraph(function(u){return u;},"#6db3f2","T","P");
   }else if(sk==="9-0"){
    var pts4="",pts5="";
    for(var ai=0;ai<=60;ai++){
     var au=ai/60;
     pts4+=(ai?"L":"M")+(34+182*au)+" "+(70-34*Math.sin(au*12.56-ph*6))+" ";
     pts5+=(ai?"L":"M")+(34+182*au)+" "+(70-34*Math.sin(au*12.56-ph*6-1.57))+" ";
    }
    s+='<line x1="34" y1="70" x2="216" y2="70" stroke="rgba(167,194,187,.4)"/>'
     +'<path d="'+pts4+'" fill="none" stroke="#6db3f2" stroke-width="3.4"/>'
     +'<path d="'+pts5+'" fill="none" stroke="#e8a33d" stroke-width="3.4"/>'
     +'<text x="125" y="122" class="bb-sig-l" text-anchor="middle">V leads I by 90°</text>';
   }else if(sk==="9-1"){
    var cyc=1.2+3.2*p,ep="",bp="";
    for(var ei=0;ei<=70;ei++){
     var eu2=ei/70,ph2=eu2*cyc*6.283-ph*7;
     ep+=(ei?"L":"M")+(28+194*eu2)+" "+(70-36*Math.sin(ph2))+" ";
     bp+=(ei?"L":"M")+(28+194*eu2)+" "+(70+13*Math.sin(ph2+1.57))+" ";
    }
    s+='<line x1="28" y1="70" x2="222" y2="70" stroke="rgba(167,194,187,.45)" stroke-dasharray="6 7"/>'
     +'<path d="'+ep+'" fill="none" stroke="#ff5964" stroke-width="3.6"/>'
     +'<path d="'+bp+'" fill="none" stroke="#6db3f2" stroke-width="3.2"/>'
     +'<text x="42" y="38" class="bb-sig-l">E</text><text x="42" y="104" class="bb-sig-l">B</text>'
     +arrow(178,34,218,34,"#2fd4a7",4)+'<text x="198" y="26" class="bb-sig-l" text-anchor="middle">c</text>';
   }else if(sk==="9-2"){
    s+=sigGraph(function(u){return Math.exp(-u*1.55);},"#2fd4a7","t","N");
    }else if(sk==="9-3"){
     s+=sigGraph(function(u){return Math.exp(-u*1.55);},"#ffd166","t","A");
    }else if(sk==="10-0"){
     s+='<rect x="88" y="58" width="74" height="42" rx="11" fill="#147a5e" stroke="#7dffc4" stroke-width="2.4"/>'
      +'<text x="125" y="86" class="bb-sig-l" text-anchor="middle">m</text>'
      +arrow(162,79,162+34+52*p,79,"#e8a33d",6)+arrow(88,79,88-30-34*q,79,"#ff7a6b",4)
      +arrow(125,58,125,30,"#6db3f2",5)+arrow(125,100,125,122,"#ff7a6b",5)
      +'<text x="'+(172+52*p)+'" y="72" class="bb-sig-l">F</text><text x="104" y="38" class="bb-sig-l">N</text>'
      +'<text x="132" y="122" class="bb-sig-l">mg</text>';
    }else{
    s+=sigBars([["in",p,"#2fd4a7"],["out",q,"#e8a33d"]]);
   }
    s+='<text x="10" y="128" class="bb-sig-l"><tspan dir="ltr">'+fmt(x)+' '+esc(d.xu)+'</tspan></text>'
     +'<text x="240" y="128" class="bb-sig-l" text-anchor="end">'+esc(d.formula)+'</text>'
    +'<text x="125" y="147" class="bb-sig-l" text-anchor="middle">'+esc(serwayBalance(d,x,y))+'</text>';
 }else if(scr==="scr-hecht"){
  /* Hecht signature: a live ray/wavefront through the actual
     element of this chapter, bending, splitting, polarizing or
     interfering as the student drags. Cover the title and the
     mechanism still names the book and the chapter. */
  var hk=kindOf(scr,d);
  function beam2(x1,y1,x2,y2,col,w){
   return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col
    +'" stroke-width="'+(w+7)+'" stroke-linecap="round" opacity=".16"/>'
    +arrow(x1,y1,x2,y2,col,w);
  }
  function wavefronts(x0,spacing,amp,col){
   var out="";
   for(var wi=0;wi<5;wi++){
    var wx=x0+wi*spacing+((ph*26)%spacing);
    if(wx>238)continue;
    out+='<path d="M'+wx+' '+(70-amp)+' Q'+(wx+9)+' 70 '+wx+' '+(70+amp)
     +'" stroke="'+col+'" stroke-width="2.2" fill="none" opacity="'+(0.3+0.55*q)+'"/>';
   }
   return out;
  }
  var sigTitle={
   snell:["انكسار عند سطح فصل","Refraction at an interface"],
   tir:["انعكاس كلي داخلي","Total internal reflection"],
   prism:["منشور وتشتت لوني","Prism and dispersion"],
   fiber:["ليف بصري ومخروط خروج","Fibre and exit cone"],
   lens:["عدسة رقيقة وصورة حقيقية","Thin lens, real image"],
   rays:["الأشعة الرئيسية الثلاثة","Three principal rays"],
   compound:["عدستان متلاصقتان","Lenses in contact"],
   aberration:["زيغ كروي عند الهامش","Spherical aberration"],
   coherence:["تداخل وفرق طور","Interference and phase"],
   thinfilm:["تداخل غشاء رقيق","Thin-film interference"],
   michelson:["مقياس ميكلسون","Michelson interferometer"],
   rings:["حلقات نيوتن","Newton's rings"],
   singleslit:["حيود شق مفرد","Single-slit diffraction"],
   doubleslit:["هدب يونج","Young's fringes"],
   grating:["محزوز حيود ورتب","Grating and orders"],
   airy:["قرص آيري","Airy disk"],
   malus:["استقطاب وقانون مالوس","Polarization, Malus's law"],
   brewster:["زاوية بروستر","Brewster's angle"],
   birefringence:["انكسار مزدوج وصفيحة موجية","Birefringence, wave plate"],
   polarimeter:["دوران مستوى الاستقطاب","Optical rotation"],
   laser:["تجويف ليزر وانبعاث محفز","Laser cavity, stimulated emission"],
   coherdecay:["طول التماسك ووضوح الهدب","Coherence length, visibility"],
   spectrometer:["مطياف ومعايرة خطوط","Spectrometer calibration"],
   spectrum:["طيف مصباح مجهول","Unknown lamp spectrum"],
   poynting:["موجة كهرومغناطيسية وبوينتنج","EM wave and Poynting vector"],
   radpressure:["ضغط إشعاع على سطح","Radiation pressure"],
   photonflux:["فوتونات تحمل الطاقة","Photons carry the energy"],
   absorption:["امتصاص بير-لامبرت","Beer-Lambert absorption"],
   fourier:["ترشيح مكاني 4f","4f spatial filtering"],
   hologram:["هدب هولوغرافية","Holographic fringes"],
   nonlinear:["توافقية ثانية SHG","Second-harmonic generation"],
   spatialcoh:["تماسك مكاني وحجم المصدر","Spatial coherence, source size"],
   freeoptics:["منضدة بصريات مفتوحة","Open optics bench"]
  }[hk]||["موجة وشعاع حي","Live wavefront and ray"];
  s+='<text x="10" y="18" class="bb-sig-t">'+L(sigTitle[0],sigTitle[1])+'</text>';
  if(["snell","tir","brewster"].indexOf(hk)>=0){
   var thi2=(18+52*p)*Math.PI/180,thr2=(10+34*q)*Math.PI/180,cx4=125,cy4=72;
   s+='<rect x="18" y="'+cy4+'" width="214" height="42" fill="rgba(109,179,242,.30)"/>'
    +'<line x1="18" y1="'+cy4+'" x2="232" y2="'+cy4+'" stroke="#6db3f2" stroke-width="2.6"/>'
    +'<line x1="'+cx4+'" y1="26" x2="'+cx4+'" y2="116" stroke="#8cd2c6" stroke-dasharray="5 6" stroke-width="2"/>'
    +'<text x="34" y="44" class="bb-sig-l">'+(hk==="tir"?"n2":"n1")+'</text>'
    +'<text x="205" y="106" class="bb-sig-l">'+(hk==="tir"?"n1":"n2")+'</text>';
   if(hk==="tir"){
    s+=beam2(cx4-88*Math.sin(thi2),cy4+40,cx4,cy4,"#e8a33d",3.4)
     +beam2(cx4,cy4,cx4+88*Math.sin(thi2),cy4+40,"#2fd4a7",3.4)
     +beam2(cx4,cy4,232,cy4,"#6db3f2",3)
      +'<text x="'+(cx4-34)+'" y="106" class="bb-sig-l">θc</text>'
      +'<text x="125" y="128" class="bb-sig-l" text-anchor="middle">θc = '+(Math.asin(clamp(y,-1,1))*180/Math.PI).toFixed(1)+'°</text>';
   }else{
    s+=beam2(cx4-92*Math.sin(thi2),cy4-44,cx4,cy4,"#e8a33d",3.4)
     +arrow(cx4,cy4,cx4+80*Math.sin(thi2),cy4-40,"#a7c2bb",2.4)
     +beam2(cx4,cy4,cx4+86*Math.sin(thr2),cy4+40,"#2fd4a7",3.4)
     +'<text x="'+(cx4-40)+'" y="46" class="bb-sig-l">'+(hk==="brewster"?"θB":"θi")+'</text>'
     +'<text x="'+(cx4+30)+'" y="106" class="bb-sig-l">'+(hk==="brewster"?"⊥":"θr")+'</text>';
     s+='<text x="125" y="128" class="bb-sig-l" text-anchor="middle">'
      +(hk==="brewster"?"θB = "+(Math.atan(y)*180/Math.PI).toFixed(1)+"°"
        :"θi = "+(Math.asin(clamp(x,-1,1))*180/Math.PI).toFixed(1)+"° · θr = "+(Math.asin(clamp(y,-1,1))*180/Math.PI).toFixed(1)+"°")
      +'</text>';
     if(hk==="brewster")for(var bi=0;bi<4;bi++){
     var bu=0.25+bi*0.2;
     s+='<circle cx="'+(cx4+80*Math.sin(thi2)*bu)+'" cy="'+(cy4-40*bu)+'" r="3.4" fill="#fff"/>';
    }
   }
  }else if(["prism","spectrometer","spectrum"].indexOf(hk)>=0){
   var cols2=["#8b5cf6","#3b82f6","#10d9a0","#ffe66d","#ff5964"];
   s+='<path d="M96 30 L140 108 L52 108 Z" fill="rgba(143,211,255,.28)" stroke="#6db3f2" stroke-width="2.6"/>'
    +beam2(14,74,72,74,"#e9f3f0",3.4)
    +'<line x1="72" y1="74" x2="112" y2="80" stroke="#e9f3f0" stroke-width="3"/>';
   cols2.forEach(function(c2,ci){
    var yy=44+ci*15+(hk==="prism"?(1-p)*10-5:0);
    s+=beam2(112,80,226,yy,c2,ci===Math.round(p*4)?4:2.2);
   });
    s+='<text x="96" y="126" class="bb-sig-l" text-anchor="middle">δ(λ) = '+fmt(y)+'°</text>';
  }else if(["lens","rays","compound","aberration","airy","fourier"].indexOf(hk)>=0){
   var focX=178+34*q,blur=hk==="aberration"||hk==="airy"?4+20*q:3;
   s+='<line x1="14" y1="72" x2="238" y2="72" stroke="#8cd2c6" stroke-dasharray="5 6" stroke-width="2"/>'
    +arrow(42,72,42,34,"#2fd4a7",3.4)
    +'<ellipse cx="118" cy="72" rx="11" ry="40" fill="rgba(120,200,255,.34)" stroke="#6db3f2" stroke-width="2.6"/>'
    +(hk==="compound"?'<ellipse cx="142" cy="72" rx="9" ry="34" fill="rgba(120,200,255,.26)" stroke="#6db3f2" stroke-width="2.4"/>':"")
    +(hk==="fourier"?'<rect x="150" y="'+(72-8-26*p)+'" width="7" height="'+(16+52*p)+'" fill="#e8a33d"/>':"")
    +beam2(42,34,118,34,"#e8a33d",2.6)+beam2(118,34,focX,72+blur*0.4,"#e8a33d",2.6)
    +beam2(42,34,118,72,"#6db3f2",2.6)+beam2(118,72,focX,72+blur*0.4,"#6db3f2",2.6)
    +arrow(focX,72,focX,72+30*(0.4+0.6*q),"#e8a33d",3.4)
    +'<circle cx="'+focX+'" cy="72" r="'+blur+'" fill="#e8a33d" opacity=".5"/>'
    +'<text x="118" y="126" class="bb-sig-l" text-anchor="middle">'+(hk==="airy"?"1.22λf/D":"F")+'</text>';
  }else if(hk==="fiber"){
   var spotR2=8+30*q;
   s+='<rect x="16" y="52" width="96" height="40" rx="9" fill="rgba(109,179,242,.32)" stroke="#6db3f2" stroke-width="2.6"/>'
    +'<path d="M24 72 L48 60 L72 84 L96 62 L112 72" fill="none" stroke="#e8a33d" stroke-width="3.4"/>'
    +'<path d="M112 72 L214 '+(72-spotR2)+' L214 '+(72+spotR2)+' Z" fill="rgba(255,209,102,.22)" stroke="#e8a33d" stroke-width="2.2"/>'
    +'<line x1="214" y1="28" x2="214" y2="116" stroke="#e8f4ee" stroke-width="6"/>'
    +'<ellipse cx="214" cy="72" rx="7" ry="'+spotR2+'" fill="#e8a33d" opacity=".9"/>'
    +'<text x="64" y="44" class="bb-sig-l" text-anchor="middle">NA</text>';
  }else if(["coherence","michelson","coherdecay","thinfilm","rings","hologram","spatialcoh"].indexOf(hk)>=0){
   var vis2=hk==="coherdecay"||hk==="spatialcoh"?clamp(q,0.06,1):0.35+0.6*q;
   if(hk==="rings"){
    for(var ri=5;ri>=0;ri--)s+='<circle cx="125" cy="72" r="'+(9+ri*(7+9*p))
     +'" fill="none" stroke="'+(ri%2?"#e8a33d":"#6db3f2")+'" stroke-width="3.4" opacity="'+(0.95-ri*0.12)+'"/>';
    s+='<text x="125" y="128" class="bb-sig-l" text-anchor="middle">rm² = mλR</text>';
   }else if(hk==="thinfilm"){
    var filmH2=10+34*p;
    s+='<rect x="34" y="88" width="182" height="26" fill="rgba(109,179,242,.34)"/>'
     +'<rect x="34" y="'+(88-filmH2)+'" width="182" height="'+filmH2+'" fill="rgba(125,255,107,.44)" stroke="#7dff6b" stroke-width="2.4"/>'
     +beam2(52,30,104,88-filmH2,"#7dff6b",3.2)+beam2(104,88-filmH2,158,30,"#7dff6b",3.2)
     +beam2(66,44,118,88,"#7dff6b",2.2)+beam2(118,88,172,44,"#7dff6b",2.2)
     +'<text x="125" y="128" class="bb-sig-l" text-anchor="middle">2nt = mλ</text>';
   }else{
    s+=beam2(16,72,86,72,"#e8a33d",3.2)
     +'<rect x="86" y="42" width="9" height="60" fill="rgba(143,211,255,.6)" stroke="#6db3f2" transform="rotate(35 90 72)"/>'
     +beam2(90,72,90,32,"#6db3f2",3)+'<rect x="66" y="24" width="48" height="9" fill="#a7c2bb"/>'
     +beam2(96,72,150+52*p,72,"#2fd4a7",3)+'<rect x="'+(154+52*p)+'" y="42" width="9" height="60" fill="#a7c2bb"/>'
     +beam2(90,78,90,104,"#e8a33d",3);
    for(var fi2=0;fi2<7;fi2++)
     s+='<rect x="52" y="'+(104+fi2*3.4)+'" width="76" height="2.4" fill="#e8a33d" opacity="'
      +(0.1+0.9*vis2*(fi2%2?0.2:1)).toFixed(2)+'"/>';
    s+='<text x="196" y="128" class="bb-sig-l" text-anchor="middle">V</text>';
   }
  }else if(["singleslit","doubleslit","grating","freeoptics"].indexOf(hk)>=0){
   var ord=hk==="grating"||hk==="freeoptics";
   s+=beam2(14,72,84,72,"#e8a33d",3.4)
    +'<rect x="88" y="28" width="12" height="88" fill="#33565e"/>';
   if(hk==="singleslit"){
    var gap2=8+44*p;
    s+='<rect x="86" y="'+(72-gap2/2)+'" width="16" height="'+gap2+'" fill="#08161a"/>'
     +'<path d="M100 72 L214 '+(72-16-34*(1-p))+' M100 72 L214 '+(72+16+34*(1-p))
     +'" stroke="#e8a33d" stroke-width="2.4" opacity=".7"/>';
   }else if(hk==="doubleslit"){
    var gap3=16+40*p;
    [72-gap3/2,72+gap3/2].forEach(function(yy2){
     s+='<rect x="86" y="'+(yy2-5)+'" width="16" height="10" fill="#08161a"/>'
      +'<path d="M100 '+yy2+' L214 40 M100 '+yy2+' L214 72 M100 '+yy2+' L214 104" stroke="#e8a33d" stroke-width="1.8" opacity=".5"/>';
    });
   }else{
    for(var gi=0;gi<9;gi++)s+='<line x1="'+(90+gi*1.4)+'" y1="34" x2="'+(90+gi*1.4)
     +'" y2="110" stroke="#08161a" stroke-width="1.4"/>';
    [-2,-1,0,1,2].forEach(function(m2){
     var yy3=72-m2*(10+30*q);
     if(yy3<28||yy3>116)return;
     s+=beam2(102,72,214,yy3,"#e8a33d",m2===0?2.2:3);
    });
   }
   s+='<rect x="214" y="28" width="10" height="88" fill="#e8f4ee"/>';
   for(var si=0;si<7;si++){
    var so=0.15+0.85*Math.pow(Math.cos((si-3)*(0.5+0.9*q)),2);
    s+='<rect x="216" y="'+(36+si*11)+'" width="6" height="6" fill="#223" opacity="'+so.toFixed(2)+'"/>';
   }
    s+='<text x="94" y="128" class="bb-sig-l" text-anchor="middle">'+(ord?"d sinθ = mλ · θ = "+(Math.asin(clamp(y,-1,1))*180/Math.PI).toFixed(1)+"°":"λL/d")+'</text>';
  }else if(["malus","birefringence","polarimeter"].indexOf(hk)>=0){
   var ang2=hk==="malus"?x:(20+70*q);
   function polDisc(cx5,deg,lab){
    var a5=deg*Math.PI/180,out='<circle cx="'+cx5+'" cy="72" r="30" fill="rgba(18,38,42,.8)" stroke="#2fd4a7" stroke-width="3"/>';
    for(var j5=-2;j5<=2;j5++)
     out+='<line x1="'+(cx5-22*Math.cos(a5)-j5*9*Math.sin(a5))+'" y1="'+(72-22*Math.sin(a5)+j5*9*Math.cos(a5))
      +'" x2="'+(cx5+22*Math.cos(a5)-j5*9*Math.sin(a5))+'" y2="'+(72+22*Math.sin(a5)+j5*9*Math.cos(a5))
      +'" stroke="#a7c2bb" stroke-width="2.2"/>';
    return out+'<text x="'+cx5+'" y="118" class="bb-sig-l" text-anchor="middle">'+lab+'</text>';
   }
   s+=beam2(12,72,44,72,"#e8a33d",3.4)+polDisc(76,0,"P1")
    +beam2(108,72,140,72,"#e8a33d",3.4)
    +(hk==="birefringence"?'<rect x="112" y="44" width="24" height="56" rx="5" fill="rgba(179,136,255,.32)" stroke="#b388ff" stroke-width="2.4"/>':"")
    +(hk==="polarimeter"?'<rect x="110" y="58" width="30" height="28" rx="12" fill="rgba(125,255,107,.3)" stroke="#7dff6b" stroke-width="2.4"/>':"")
     +polDisc(172,ang2,"θ")
     +(hk==="malus"?'<path d="M172 42 A30 30 0 0 '+((ang2%180)>90?1:0)+' '+(172+30*Math.sin(ang2*Math.PI/180))+' '+(72-30*Math.cos(ang2*Math.PI/180))+'" fill="none" stroke="#ffd166" stroke-width="2.4"/>'
       +'<text x="218" y="34" class="bb-sig-l" text-anchor="middle">θ = '+fmt(x)+'°</text>':"")
     +'<line x1="204" y1="72" x2="236" y2="72" stroke="#e8a33d" stroke-width="'+(2+7*clamp(q,0,1))+'" stroke-linecap="round" opacity="'+(0.10+0.90*clamp(q,0,1)).toFixed(2)+'"/>'
    +'<text x="125" y="30" class="bb-sig-l" text-anchor="middle">'
    +(hk==="malus"?"I = I0 cos²θ":hk==="birefringence"?"Γ = Δn·t/λ":"α = [α]lc")+'</text>';
  }else if(hk==="laser"||hk==="nonlinear"){
   var outW=2+8*clamp(q,0,1);
   if(hk==="laser"){
    s+='<rect x="34" y="36" width="128" height="72" rx="10" fill="rgba(255,89,100,.16)" stroke="#ff5964" stroke-width="2.6"/>'
     +'<rect x="26" y="28" width="9" height="88" fill="#a7c2bb"/><rect x="162" y="28" width="7" height="88" fill="#a7c2bb" opacity=".8"/>';
    for(var li2=0;li2<4;li2++)
     s+='<line x1="40" y1="'+(52+li2*14)+'" x2="158" y2="'+(52+li2*14)
      +'" stroke="#ff5964" stroke-width="2.4" opacity="'+(0.25+0.7*q)+'"/>';
    s+=(q>0.03?beam2(172,72,238,72,"#ff5964",outW)
      :'<text x="205" y="76" class="bb-sig-l" text-anchor="middle">'+L("تحت العتبة","below threshold")+'</text>');
   }else{
    s+=beam2(12,72,92,72,"#ff5964",3+6*p)
     +'<path d="M104 38 L142 72 L104 106 L72 72 Z" fill="rgba(140,210,198,.26)" stroke="#2fd4a7" stroke-width="2.6"/>'
     +beam2(146,72,238,72,"#7dff6b",outW)
     +'<text x="52" y="44" class="bb-sig-l">1064</text><text x="196" y="44" class="bb-sig-l">532 nm</text>';
   }
  }else{
   /* poynting, radpressure, photonflux, absorption */
   var amp2=12+30*q,eP="M16 72 ",bP="M16 72 ";
   for(var wi2=0;wi2<=48;wi2++){
    var uu=wi2/48,xx2=16+uu*196;
    eP+="L"+xx2+" "+(72-amp2*Math.sin(uu*18.8+ph*5))+" ";
    bP+="L"+xx2+" "+(72-amp2*0.55*Math.cos(uu*18.8+ph*5))+" ";
   }
   if(hk==="absorption"){
    var thick2=26+86*p;
    s+=beam2(12,72,64,72,"#e8a33d",6)
     +'<rect x="64" y="34" width="'+thick2+'" height="76" fill="rgba(255,140,60,'+(0.3+0.45*p)+')" stroke="#e8a33d" stroke-width="2.6"/>'
     +beam2(64+thick2,72,232,72,"#e8a33d",2+6*q)
     +'<text x="'+(64+thick2/2)+'" y="128" class="bb-sig-l" text-anchor="middle">T = e^(−αx)</text>';
   }else if(hk==="radpressure"){
    s+=beam2(12,72,150,72,"#ff5964",4+7*q)
     +'<line x1="168" y1="30" x2="168" y2="72" stroke="#a7c2bb" stroke-width="3"/>'
     +'<g transform="rotate('+(4+20*q)+' 168 72)"><rect x="150" y="66" width="36" height="52" rx="6" fill="#3a2a22" stroke="#e8a33d" stroke-width="2.6"/></g>'
     +arrow(196,96,196+34*q,96,"#e8a33d",4)
     +'<text x="60" y="36" class="bb-sig-l">P = I/c</text>';
   }else{
    s+='<path d="'+eP+'" fill="none" stroke="#ff5964" stroke-width="3.4"/>'
     +'<path d="'+bP+'" fill="none" stroke="#6db3f2" stroke-width="2.8" opacity=".85"/>'
     +arrow(216,72,240,72,"#2fd4a7",5)
     +'<text x="34" y="36" class="bb-sig-l">E</text><text x="34" y="112" class="bb-sig-l">B</text>'
     +'<text x="150" y="30" class="bb-sig-l">'+(hk==="photonflux"?"E = hc/λ":"S = E × H")+'</text>';
   }
  }
  s+='<text x="10" y="128" class="bb-sig-l"><tspan dir="ltr">'
   +fmt(x)+' '+esc(d.xu)+'</tspan></text>';
 }else if(scr==="scr-cengel"){
  s+=cengelSignature(d,p,q,ph,rows);
 }else if(scr==="scr-floyd"){
  var kind=kindOf(scr,d);
  var compLab={ohm:"R",powerres:"R",seriespar:"R1 R2",kirchhoff:"R1 R2 R3",divider:"R1 R2",
   luxsensor:"LDR",bridge:"Rx",loading:"Rs",rc:"R C",inductor:"L",diode:"D",rectifier:"D C",
   transswitch:"Q",amplifier:"Q",zener:"Z",loadline:"Q",fuse:"fuse",pwm:"motor",
   transformer:"Np Ns",efficiency:"DC-DC",logic:"AND",truth:"XOR",mosfet:"MOSFET",dac:"DAC",
   opamp:"op-amp",filter:"R C",wien:"Wien",timer555:"555",scr:"SCR",freecircuit:"bench"}[kind]||"R";
  function traceY(u){
   switch(kind){
    case "pwm":case "timer555":return ((u*3+ph*0.3)%1)<(0.15+0.7*p)?0.86:0.14;
    case "logic":case "truth":return q>0.45?0.86:0.14;
    case "dac":return 0.1+0.8*Math.floor(u*7)/6*q;
    case "rectifier":return 0.8-(0.05+0.3*q)*(0.5+0.5*Math.sin(u*37+ph*5));
    case "rc":return 0.12+0.76*(1-Math.exp(-u*3.2));
    case "scr":{var a=(u*3+ph*0.25)%1*Math.PI;return a>p*Math.PI?0.12+0.76*Math.sin(a):0.12;}
    case "diode":case "mosfet":return 0.1+0.8*Math.pow(u,3)*q+0.05;
    case "zener":return 0.55+0.12*q+0.012*Math.sin(u*25+ph*3);
    case "opamp":return 0.5+(0.08+0.36*q)*Math.sin(u*18.8+ph*4+Math.PI);
    case "wien":return 0.5+0.36*Math.sin(u*(2+5*q)*6.283+ph*4);
    case "bridge":return 0.5+(q-0.5)*0.8*(u-0.5)*2;
    case "loadline":return 0.85-0.7*p*u;
    default:return 0.5+(0.1+0.34*q)*Math.sin(u*18.8+ph*4);
   }
  }
  /* node values on the schematic itself: A is the setting the
     student dragged, B is the live instrument reading, and the
     branch arrow carries the branch current where the measured
     quantity is a current. A polarity fault flips B negative on
     the schematic, so the signature cannot fake the mechanism. */
  var nodeA=fmt(x)+(d.xu?" "+d.xu:""),nodeB=fmt(y)+(d.yu?" "+d.yu:"");
  var branch=(d.yu==="A"||d.yu==="mA")?("I = "+nodeB):("B = "+nodeB);
  s+='<text x="10" y="18" class="bb-sig-t">'+L("مخطط حي وراسم","Live schematic and scope")+'</text>'
   +'<text x="70" y="30" class="bb-sig-l" text-anchor="middle"><tspan dir="ltr">A = '+esc(nodeA)+'</tspan></text>'
   +'<path d="M28 96 V44 H112 V96 H28" fill="none" stroke="#e8a33d" stroke-width="2.6"/>'
   +'<circle cx="28" cy="70" r="11" fill="#12262a" stroke="#2fd4a7" stroke-width="2.4"/>'
   +'<text x="28" y="75" class="bb-sig-l" text-anchor="middle">V</text>'
   +'<path d="M52 44 l6 -8 l9 16 l9 -16 l6 8" fill="none" stroke="#e8a33d" stroke-width="2.6"/>'
   +'<rect x="88" y="58" width="24" height="24" rx="5" fill="#12262a" stroke="#2fd4a7" stroke-width="2.2"/>'
   +'<circle cx="46" cy="44" r="3.6" fill="#e9f3f0"/><circle cx="100" cy="44" r="3.6" fill="#e9f3f0"/>'

   +arrow(56,58,86,58,"#2fd4a7",2+4*q)
   +arrow(86,88,56,88,"#6db3f2",2+4*q)
   +'<text x="70" y="80" class="bb-sig-l" text-anchor="middle"><tspan dir="ltr">'+esc(branch)+'</tspan></text>'
   +'<text x="70" y="112" class="bb-sig-l" text-anchor="middle">'+esc(compLab)+'</text>'
   +'<rect x="128" y="30" width="112" height="72" rx="9" fill="#08161a" stroke="rgba(140,210,198,.4)"/>'
   +'<line x1="128" y1="66" x2="240" y2="66" stroke="rgba(140,210,198,.18)"/>'
   +'<line x1="184" y1="30" x2="184" y2="102" stroke="rgba(140,210,198,.18)"/>';
  var tp="";
  for(var i2=0;i2<=60;i2++){
   var tx=132+i2*1.73,ty=98-clamp(traceY(i2/60),0,1)*62;
   tp+=(i2?"L":"M")+tx.toFixed(1)+" "+ty.toFixed(1)+" ";
  }
  s+='<path d="'+tp+'" fill="none" stroke="#2fd4a7" stroke-width="2.6"/>'
   +'<text x="184" y="116" class="bb-sig-l" text-anchor="middle"><tspan dir="ltr">'
   +fmt(x)+' '+esc(d.xu)+'</tspan></text>';
 }else if(scr==="scr-arduino"){
  var akind=kindOf(scr,d),am=ardMeta(d);
  var codeLine=(am.code[am.code.length-2]||am.code[0]).replace(/\{x\}/g,Math.round(x));
  if(akind==="blink")codeLine=((ph*1000)%(2*x))<x?"digitalWrite(13, HIGH);":"digitalWrite(13, LOW);";
  if(akind==="button")codeLine="b = digitalRead(2); // "+(Math.sin(ph*2.2)>0.2?"LOW pressed":"HIGH released");
  if(akind==="i2c")codeLine="Wire.setClock("+Math.round(x)+"000L);";
  if(akind==="servo")codeLine="arm.writeMicroseconds("+Math.round(x)+");";
  if(akind==="pwmled"||akind==="freearduino")codeLine="analogWrite(9, "+Math.round(x)+");";
  s+='<text x="10" y="18" class="bb-sig-t">'+L("اسكتش منفذ وحالة أطراف","Executing sketch and pin states")+'</text>'
   +'<rect x="10" y="26" width="230" height="30" rx="8" fill="rgba(47,212,167,.16)" stroke="rgba(140,210,198,.45)"/>'
   +'<text x="18" y="46" class="bb-sig-l" font-family="ui-monospace,Menlo,monospace">▶ '+esc(codeLine)+'</text>';
  var stateTxt="",wave="bar",dutyFrac=q;
  switch(akind){
   case "board":stateTxt="A0 · "+fmt(x)+" V · ADC bar";break;
   case "blink":stateTxt="D13 "+(((ph*1000)%(2*x))<x?"HIGH":"LOW")+" · T = "+(2*x)+" ms";wave="square";dutyFrac=0.5;break;
   case "led":stateTxt="bench "+fmt(x)+" V · LED + 220 Ω";break;
   case "button":stateTxt="D2 "+(Math.sin(ph*2.2)>0.2?"LOW pressed":"HIGH released")+" · Rpull "+fmt(x)+" kΩ";wave="square";dutyFrac=Math.sin(ph*2.2)>0.2?0.18:0.82;break;
   case "pwmled":stateTxt="D9 PWM duty = "+Math.round(x)+" / 255";wave="square";dutyFrac=x/255;break;
   case "pot":stateTxt="A0 · knob "+Math.round(x)+"° · ADC bar";break;
   case "ldr":stateTxt="A1 · "+Math.round(x)+" lux · ADC bar";break;
   case "ultrasonic":stateTxt="Trig D7 pulse · Echo D8 width";wave="pulse";dutyFrac=0.12+0.72*q;break;
   case "serial":stateTxt="TX · "+Math.round(x)+" digits + CR + LF";wave="bits";break;
   case "servo":stateTxt="D9 pulse "+Math.round(x)+" µs / 20 ms";wave="pulse";dutyFrac=0.05+0.2*p;break;
   case "robot":stateTxt="D5 "+Math.round(128-x*1.275)+" · D6 "+Math.round(128+x*1.275)+" driver";wave="dual";break;
   case "linefollow":stateTxt="left/right sensors · correction sign "+(x>0?"+":x<0?"−":"0");wave="dual";break;
   case "baud":stateTxt="TX 9600 baud · "+Math.round(x)+" bytes × 10 bits";wave="bits";break;
   case "i2c":stateTxt="SDA · SCL "+Math.round(x)+" kHz · 297 bits";wave="bits";break;
   case "eeprom":stateTxt="EEPROM cell wear · "+Math.round(x)+" writes/day";break;
   case "battery":stateTxt="load "+Math.round(x)+" mA · relative life";break;
   case "interrupt":stateTxt="D2 INT0 falling edges · bounce";wave="bounce";break;
   case "rssi":stateTxt="RF · d = "+fmt(x)+" m · RSSI bar";break;
   case "freearduino":stateTxt="D9 duty "+Math.round(x)+" · D10 servo · D13 LED";wave="square";dutyFrac=x/255;break;
   default:stateTxt=am.pin;
  }
  var on=q>0.08;
  s+='<circle cx="30" cy="76" r="10" fill="'+(on?"#2fd4a7":"#33565e")+'" stroke="#e9f3f0" stroke-width="2"/>'
   +'<text x="46" y="81" class="bb-sig-l">'+esc(stateTxt)+'</text>';
  if(wave==="bar"){
   s+='<rect x="14" y="98" width="220" height="16" rx="8" fill="#12262a" stroke="rgba(140,210,198,.45)"/>'
    +'<rect x="16" y="100" width="'+(216*clamp(q,0,1))+'" height="12" rx="6" fill="#2fd4a7"/>'
    +'<text x="14" y="130" class="bb-sig-l">'+esc(am.pin)+'</text>';
  }else if(wave==="dual"){
   var lv=akind==="robot"?clamp((128-x*1.275)/255,0,1):clamp(0.5-q/2,0,1);
   var rv=akind==="robot"?clamp((128+x*1.275)/255,0,1):clamp(0.5+q/2,0,1);
   s+='<rect x="14" y="96" width="104" height="14" rx="7" fill="#12262a"/><rect x="16" y="98" width="'+(100*lv)+'" height="10" rx="5" fill="#6db3f2"/>'
    +'<rect x="132" y="96" width="104" height="14" rx="7" fill="#12262a"/><rect x="134" y="98" width="'+(100*rv)+'" height="10" rx="5" fill="#e8a33d"/>'
    +'<text x="14" y="128" class="bb-sig-l">left</text><text x="236" y="128" class="bb-sig-l" text-anchor="end">right</text>';
  }else{
   var wp="M14 116 ";
   for(var wi=0;wi<=60;wi++){
    var wu=wi/60,wy;
    if(wave==="bounce")wy=(wu<0.18||wu>0.82)?116:(Math.sin(wu*70+ph*6)>0?98:114);
    else if(wave==="bits")wy=((Math.floor(wu*24+ph*3)%3)===0)?116:98;
    else if(wave==="pulse")wy=((wu+ph*0.22)%1)<dutyFrac?98:116;
    else wy=((wu*4+ph*0.35)%1)<clamp(dutyFrac,0.03,0.97)?98:116;
    wp+="L"+(14+wu*220)+" "+wy+" ";
   }
   s+='<path d="'+wp+'" fill="none" stroke="#e8a33d" stroke-width="2.6"/>'
    +'<text x="14" y="130" class="bb-sig-l">'+esc(am.pin)+'</text>';
  }
 }
 return '<svg viewBox="0 0 250 '+(scr==="scr-cengel"||scr==="scr-serway"?152:132)+'" direction="ltr" role="img" aria-label="'+esc(L("تمثيل آلية الكتاب","Book mechanism representation"))+'">'+s+'</svg>';
}
function open(scr,unit,lesson){
 mergeCustomIntoBooks();
 if(window.__ORB_BOOK_GATE&&!window.__ORB_BOOK_GATE.isUnlocked(scr)){
  window.__ORB_BOOK_GATE.openGate(scr,"");return;
 }
 var list=(BOOKS[scr]||[]).slice().sort(function(a,b){return a.u-b.u||a.l-b.l;});
 var d=list.find(function(x){return x.u===unit&&x.l===lesson;});
 if(!d)return;
 close();
 var key=scr+":"+unit+":"+lesson;
 window.__orbCurLesson=key;
 var meta=BB_META[scr]||{book:"Orbita",author:"",cls:"",tAr:"",tEn:""};
 var isFreeBench=scr==="scr-serway"?unit>=10:unit>=9;
 var unitTitle=isFreeBench?L("العالم الحر في نهاية الكتاب","Free world at the end of the book")
  :L("الوحدة ","Unit ")+(unit+1)+L(" · درس "," · Lesson ")+(lesson+1);
 var state=(window.__ORB_BOOK_BENCH_STATE=window.__ORB_BOOK_BENCH_STATE||{});
 var saved=state[key]||null;
 var variant=saved?[0,1,2].indexOf(+saved.v)>=0?+saved.v:0:0;
 var rows=saved&&Array.isArray(saved.rows)
  ?saved.rows.filter(function(r){return Array.isArray(r)&&d.set.indexOf(+r[0])>=0&&isFinite(+r[1]);})
    .map(function(r){return {x:+r[0],y:+r[1],disp:+r[1],str:String(r[1]),resumed:true};})
    .sort(function(a,b){return a.x-b.x;})
  :[];
 var best=saved&&typeof saved.best==="number"?saved.best:null;
 var cur=rows.length?rows[rows.length-1].x:d.set[0];
 var fit=(saved&&saved.done&&rows.length>=6)?regression(d,rows):null;
 var resumedDone=!!fit;
 /* session state */
 var mode="entry",exam=false;
 var drawer=fit?"result":null,menuOpen=false,infoOpen=false,sampleOpen=false,orbiOpen=false,codeOpen=false;
 var kpOpen=false,kpVal="",kpSnap=null,kpOverride=false,toastMsg="",toastKind="";
 var rotateDismissed=false,rotateMsg="",magOn=false,zoom=1,sigOpen=window.innerWidth>=window.innerHeight;
 var zeroDone=rows.length>0,secondDone=rows.length>0,precDone=rows.length>0;
 var setupDone=rows.length>0;
 var buildPlaced=[],buildMsg="",buildDone=rows.length>0;
 var prediction=null,predCorrect=false;
 var deletedRows=[],graphOpened=false,tableOpened=false;
 var derivedVals={},derivedOk={},derivedApplied=false;
 var axisX=null,axisY=null,axisFirstOk=null,titlesOk=false,slopeEst=null,slopeEstOk=false,fitShown=!!fit;
 var slopeTyped=null,finalTyped=null,unitTyped=null;
 var precTick={},conclChoice=null,conclPct=null,transferChoice=null,finished=false;
 var hintLevel=0,orbiSkipped=false,readSeed=0,dispCache=null,lastStepKey="";
 /* Arduino signature state: editable sketch lines, upload/compile
    result, and the mandatory code-to-wiring mismatch the student
    must cause, observe on the reading, and fix before measuring.
    A resumed bench with recorded rows already passed it. */
 var ardEdit={},ardMsg="",ardMsgKind="",ardMismatchSeen=rows.length>0,
  ardMismatchFixed=rows.length>0,ardFreeMsg="",ardFreeKind="";
 var ardFree={led:"D13",servo:"D10",motor:"D9",buzzer:"off"};
  var hechtFree={s1:"lens",s2:"grating",s3:"screen"},hechtFreeMsg="",hechtFreeKind="",hechtFreeValid=false;
 var cengelFree={s1:"hot",s2:"turbine",s3:"condenser"},cengelFreeMsg="",cengelFreeKind="",cengelFreeValid=false;
 var serwayFree={s1:"mass",s2:"glider",s3:"photogate"},serwayFreeMsg="",serwayFreeKind="",serwayFreeValid=false;
 var reduced=false;
 try{reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
 function persist(){
  var prev=state[key]||{};
  state[key]={v:variant,rows:rows.map(function(r){return [r.x,r.y];}),
   best:best,done:!!(prev.done||finished||resumedDone),t:Date.now(),
   att:prev.att||0,last:(prev.last!=null?prev.last:null)};
  if(window.__ORB_SAVE_BOOK_PROGRESS)window.__ORB_SAVE_BOOK_PROGRESS();
 }
 function least(){return leastOf(d,trueY(d,cur,variant));}
 function displayed(){
  var ck=cur+"|"+variant+"|"+readSeed+"|"+(zeroDone?1:0)+"|"+(secondDone?1:0);
  if(dispCache&&dispCache.k===ck)return dispCache.v;
  var y=trueY(d,cur,variant),cls=bbClass(scr,d),lc=leastOf(d,y),v=y;
  if(cls==="D"){v=Math.round(y/lc)*lc;}
  else if(typeof d.noise==="number"){v=y+scatter(key+"-"+variant+"-"+cur+"-"+readSeed,d.noise);}
  else if(cls==="A"){v=y+scatter(key+"-"+variant+"-"+cur+"-"+readSeed,lc*(scr==="scr-cengel"||scr==="scr-serway"?0.9:0.45));}
  else if(scr==="scr-hecht"){
   /* Class N photodetector: sigma 0.8 percent of reading plus
      0.01 mW on the Malus power meter, 0.6 least count on other
      detectors. scatter() is uniform, so its half-width is
      sigma times sqrt(3). Class D never reaches here. */
   var sigN=kindOf(scr,d)==="malus"
    ?Math.sqrt(Math.pow(0.008*y,2)+0.0001)
    :Math.sqrt(Math.pow(0.008*y,2)+Math.pow(0.6*lc,2));
   v=y+scatter(key+"-"+variant+"-"+cur+"-"+readSeed,sigN*1.732);
  }
  else if(scr==="scr-cengel"){
   /* Class N thermal sensor: sigma 0.6 percent of reading plus
      0.6 least count; scatter() is uniform, half-width sigma
      times sqrt(3). Class D never reaches here. */
   var sigC=Math.sqrt(Math.pow(0.006*y,2)+Math.pow(0.6*lc,2));
   v=y+scatter(key+"-"+variant+"-"+cur+"-"+readSeed,sigC*1.732);
  }
  else if(scr==="scr-serway"){
   /* Class N balance, force sensor, meter or counter: sigma
      0.6 percent of reading plus 0.6 least count, Poisson
      sigma sqrt(N)/6 on muon, decay and Rutherford mean counts
      (the display averages repeated counting runs);
      scatter() is uniform, half-width sigma times sqrt(3). */
   var sk2=kindOf(scr,d);
   var sigS=(sk2==="muon"||sk2==="decay"||sk2==="rutherford")
    ?Math.sqrt(Math.max(1,Math.abs(y)))/6
    :Math.sqrt(Math.pow(0.006*y,2)+Math.pow(0.6*lc,2));
   v=y+scatter(key+"-"+variant+"-"+cur+"-"+readSeed,sigS*1.732);
  }
  else{v=y+scatter(key+"-"+variant+"-"+cur+"-"+readSeed,Math.max(Math.abs(y)*0.002,lc*0.6));}
  if(scr==="scr-arduino"){
   var ak0=kindOf(scr,d);
   if(["board","pot","ldr"].indexOf(ak0)>=0)v=clamp(v,0,1023);
   else if(ak0==="pwmled")v=clamp(v,0,5);
   else if(ak0==="servo")v=clamp(v,0,180);
   else if(ak0==="linefollow")v=clamp(v,-255,255);
  }
  if(!zeroDone)v+=2*lc;
  if(!secondDone){
   if(scr==="scr-floyd")v=-v;
   else if(scr==="scr-arduino"){
    var ak=kindOf(scr,d);
    if(["board","pot","ldr"].indexOf(ak)>=0){
     var ys=d.set.map(function(xx){return trueY(d,xx,variant);});
     var ymax=Math.max.apply(null,ys);
     v=ymax*(0.31+0.07*((readSeed*37)%5));
    }
    else if(ak==="eeprom")v*=0.18;
    else if(ak==="battery")v*=1.35;
    else if(ak==="interrupt")v*=2.4;
    else if(ak==="rssi")v-=12;
    else v=0;
   }
   else if(scr==="scr-serway"||scr==="scr-hecht"||scr==="scr-cengel"){
    var fx=scr==="scr-serway"?serwayMeta(d).fx:scr==="scr-hecht"?hechtMeta(d).fx:cengelMeta(d).fx;
    if(fx==="off6")v+=6*lc;
    else if(fx.indexOf("abs")===0)v+=parseFloat(fx.slice(3));
    else if(fx.charAt(0)==="s")v*=parseFloat(fx.slice(1))/100;
    else v+=1.5*lc;
   }
   else v+=1.5*lc;
  }
  dispCache={k:ck,v:v};
  return v;
 }
 function reading(){return displayed();}
 function distinctCount(){
  var seen={};rows.forEach(function(r){seen[r.x]=1;});
  return Object.keys(seen).length;
 }
 function derivedOf(r){return f(d.model,r.x);}
 function derivedLabel(){return transformLabel(d);}
 function gradeInfo(){
  if(!fit)return null;
  var accepted=acceptedSlope(d,variant);
  var errPct=Math.abs(fit.slope-accepted)/Math.abs(accepted)*100;
  var ex=extraOf(scr,d);
  var dv=derivedValue(ex,fit);
  /* setup 15 */
  var setupPts=(precDone?8:0)+(zeroDone?4:0)+((secondDone&&(scr!=="scr-arduino"||ardMismatchFixed))?3:0);
  if(resumedDone&&!finished)setupPts=15;
  /* measurement 20: reading 12, spread 4, prediction/repeats 4 */
  var readShares=rows.map(function(r){
   var lc=leastOf(d,r.disp!=null?r.disp:r.y);
   var diff=Math.abs(r.y-(r.disp!=null?r.disp:r.y));
   return diff<=lc?1:diff<=2*lc?0.5:0;
  });
  var readPts=readShares.length?12*readShares.reduce(function(a,b){return a+b;},0)/readShares.length:0;
  var xs=rows.map(function(r){return r.x;});
  var range=d.set[d.set.length-1]-d.set[0];
  var cover=range? (Math.max.apply(null,xs)-Math.min.apply(null,xs))/Math.abs(range):0;
  var spreadPts=4*Math.min(1,cover/0.7)*Math.min(1,distinctCount()/6);
  var predPts=predCorrect?4:(prediction?1.5:0);
  if(resumedDone&&!finished){readPts=12;spreadPts=4;predPts=4;}
  var measPts=readPts+spreadPts+predPts;
  /* fabrication flag: typed tracks smooth theory while display scattered */
  var fab=0;
  rows.forEach(function(r){
   var lc=leastOf(d,r.y);
   if(Math.abs(r.y-trueY(d,r.x,variant))<=0.25*lc&&Math.abs((r.disp!=null?r.disp:r.y)-trueY(d,r.x,variant))>lc)fab++;
  });
  var fabFlag=fab>=5;
  if(fabFlag)measPts=Math.min(measPts,10);
  /* table 15 */
  var handRows=rows.slice(0,3);
  var handOk=handRows.filter(function(r){return derivedOk[r.x];}).length;
  var tablePts=(tableOpened||resumedDone?4:0)+(handRows.length?7*handOk/handRows.length:0);
  var sigOk=rows.filter(function(r){
   if(r.resumed)return true;
   var dec=(String(r.str||r.y).split(".")[1]||"").length;
   return Math.abs(dec-decimalsOf(d,r.y))<=1;
  }).length;
  tablePts+=rows.length?4*sigOk/rows.length:0;
  if(resumedDone&&!finished)tablePts=15;
  /* graph 20 */
  var graphPts=0;
  if(axisFirstOk===true)graphPts+=5;else if(axisX&&axisY)graphPts+=2;
  if(titlesOk)graphPts+=4;
  if(graphOpened)graphPts+=4;
  if(fitShown&&distinctCount()>=5)graphPts+=4;
  if(fitShown)graphPts+=3;
  if(resumedDone&&!finished)graphPts=20;
  /* extraction 20: slope read 7, conversion+unit 5, agreement 8 */
  var slopePts=0;
  if(slopeEstOk)slopePts+=3.5;
  if(slopeTyped!=null&&fit.slope&&Math.abs(slopeTyped-fit.slope)/Math.abs(fit.slope)<=0.03)slopePts+=3.5;
  else if(slopeTyped!=null&&fit.slope&&Math.abs(slopeTyped-fit.slope)/Math.abs(fit.slope)<=0.08)slopePts+=1.75;
  var convPts=0;
  if(finalTyped!=null&&dv!=null&&isFinite(dv)&&dv!==0&&Math.abs(finalTyped-dv)/Math.abs(dv)<=0.05)convPts+=3;
  if(unitTyped!=null&&ex&&unitTyped===ex.dunit)convPts+=2;
  else if(unitTyped!=null&&!ex)convPts+=2;
  var agreePts=errPct<=2?8:errPct>=15?0:8*(15-errPct)/13;
  var extractPts=slopePts+convPts+agreePts;
  if(resumedDone&&!finished)extractPts=7+5+agreePts;
  /* conclusion + precautions 10 */
  var concPts=0;
  if(conclChoice==="law")concPts+=2.5;
  if(conclPct!=null&&Math.abs(conclPct-errPct)<=Math.max(1,errPct*0.5))concPts+=1.5;
  if(transferChoice==="ok")concPts+=1;
  var precList=bbPrec(scr,d),distr=bbDistract(scr,d);
  var precPts=5;
  precList.forEach(function(p){if(!precTick[p.id])precPts-=1.5;});
  distr.forEach(function(p){if(precTick[p.id])precPts-=2;});
  precPts=Math.max(0,precPts);
  var concTotal=concPts+precPts;
  if(resumedDone&&!finished)concTotal=10;
  var parts=[
   {ar:"الإعداد",en:"Set up",pts:setupPts,max:15,
    whyAr:scr==="scr-serway"?"أكبر خسارة في الإعداد: "+serwayMeta(d).fault[0]+". صفّر العداد ونفّذ خطوة تجهيز آلية التجربة قبل أول قراءة."
      :scr==="scr-arduino"?"أكبر خسارة في الإعداد: "+ardMeta(d).faultAr+". راجع GND والتوصيل وخطوة تجهيز التجربة قبل أول قراءة."
      :scr==="scr-hecht"?"أكبر خسارة في الإعداد: "+hechtMeta(d).fault[0]+". صفّر العداد ونفّذ خطوة تجهيز البصريات قبل أول قراءة."
      :scr==="scr-cengel"?"أكبر خسارة في الإعداد: "+cengelMeta(d).fault[0]+". صفّر العداد ونفّذ خطوة تجهيز المحطة الحرارية قبل أول قراءة."
      :scr==="scr-floyd"?"أكبر خسارة في الإعداد: "+floydMeta(d).fault[0]+". صفّر العداد ونفّذ خطوة تجهيز الدائرة قبل أول قراءة."
      :"أكبر خسارة في الإعداد: صفّر العداد ونفّذ احتياطات ما قبل القياس قبل أول قراءة.",
    whyEn:scr==="scr-serway"?"Most marks were lost in set up: "+serwayMeta(d).fault[1]+". Zero the instrument and do this bench mechanism set-up step before the first reading."
      :scr==="scr-arduino"?"Most marks were lost in set up: "+ardMeta(d).faultEn+". Check GND, wiring and this bench's set-up step before the first reading."
      :scr==="scr-hecht"?"Most marks were lost in set up: "+hechtMeta(d).fault[1]+". Zero the instrument and do the optics set-up step before the first reading."
      :scr==="scr-cengel"?"Most marks were lost in set up: "+cengelMeta(d).fault[1]+". Zero the instrument and do the thermal-plant set-up step before the first reading."
      :scr==="scr-floyd"?"Most marks were lost in set up: "+floydMeta(d).fault[1]+". Zero the instrument and do this circuit set-up step before the first reading."
      :"Most marks were lost in set up: zero the instrument and do the pre-measurement precautions first."},
   {ar:"تقنية القياس",en:"Measurement technique",pts:measPts,max:20,
    whyAr:fabFlag?"قراءاتك المكتوبة لاحقت المنحنى النظري الأملس بينما العداد كان بيتناثر، فاتسقفت درجات التقنية. اكتب اللي العداد يعرضه فعلًا."
      :"أكبر خسارة في تقنية القياس: اكتب القراءة كما يعرضها العداد بالظبط، ووزّع درجاتك على مدى واسع.",
    whyEn:fabFlag?"Your typed values tracked the smooth theory curve while the display scattered, so technique marks were capped. Type what the instrument actually shows."
      :"Most marks were lost in measurement technique: type the reading exactly as displayed and spread your settings widely."},
   {ar:"الجدول",en:"Table",pts:tablePts,max:15,
    whyAr:"أكبر خسارة في الجدول: احسب العمود المشتق بإيدك لأول ٣ صفوف وراجع الأرقام المعنوية.",
    whyEn:"Most marks were lost in the table: compute the derived column by hand for the first 3 rows and mind significant figures."},
   {ar:"الرسم",en:"Graph",pts:graphPts,max:20,
    whyAr:"أكبر خسارة في الرسم: عيّن المحاور بنفسك، عنونها بالوحدات، وقدّر الميل قبل ما تشوف الملاءمة.",
    whyEn:"Most marks were lost in the graph: assign the axes yourself, title them with units, and estimate the slope before seeing the fit."},
   {ar:"الاستخراج",en:"Extraction",pts:extractPts,max:20,
    whyAr:"أكبر خسارة في الاستخراج: اقرأ الميل من رسمك، حوّله للثابت بالعلاقة الصح، واكتب الوحدة.",
    whyEn:"Most marks were lost in extraction: read the slope from your own graph, convert it with the right relation, and write the unit."},
   {ar:"الاستنتاج والاحتياطات",en:"Conclusion and precautions",pts:concTotal,max:10,
    whyAr:"أكبر خسارة في الاستنتاج والاحتياطات: قارن بنسبة خطأ صادقة وعلّم على الاحتياطات اللي عملتها فعلًا بس.",
    whyEn:"Most marks were lost in conclusion and precautions: compare with an honest percentage and tick only the precautions you actually took."}
  ];
  var grade=Math.max(0,Math.min(100,Math.round(parts.reduce(function(a,p){return a+p.pts;},0))));
  var worst=parts.slice().sort(function(a,b){return (a.pts/a.max)-(b.pts/b.max);})[0];
  return {accepted:accepted,errPct:errPct,grade:grade,parts:parts,worst:worst,fabFlag:fabFlag,dv:dv};
 }
 function stageIndex(){
  if(finished||fit)return 5;
  if(distinctCount()>=6)return 4;
  if(drawer==="graph")return 3;
  if(drawer==="table")return 2;
  if(setupDone)return 1;
  return 0;
 }
 overlay=document.createElement("div");
 overlay.id="bookBenchOverlay";
 overlay.className="ww-shell bb-shell"+(scr==="scr-cengel"?" bb-book-cengel":scr==="scr-serway"?" bb-book-serway":scr==="scr-floyd"?" bb-book-floyd":scr==="scr-arduino"?" bb-book-arduino":scr==="scr-hecht"?" bb-book-hecht":"");
 overlay.setAttribute("role","dialog");overlay.setAttribute("aria-modal","true");
 overlay.setAttribute("aria-label",EN()?d.tEn:d.tAr);
 overlay.style.zIndex="2950";
 document.body.appendChild(overlay);document.body.style.overflow="hidden";
 var myOverlay=overlay;
 var phase=0,lastT=0,lastPaint=0;
 function animate(t){
  if(overlay!==myOverlay)return;
  if(!lastT)lastT=t;
  var dt=Math.min(0.05,(t-lastT)/1000);lastT=t;
  if(!reduced&&!document.hidden)phase+=dt;
  if((scr==="scr-cengel"||scr==="scr-serway")&&window.innerWidth<900&&t-lastPaint<33){
   rafId=requestAnimationFrame(animate);return;
  }
  lastPaint=t;
  /* Repaint only the 2D svg, never host.innerHTML: the 3D apparatus
     layer (s654) mounts its canvas wrap and 2D/3D toggle as children
     of these hosts, and wiping innerHTML every frame made the 3D
     apparatus flicker away within a frame, leaving the letterboxed
     2D scene (and, for Floyd/Arduino, hiding the only scale) most
     of the time. Tour 2026-12-16: 3D present in 1-3 of 10 samples. */
  function paintScene(el,svg){
   if(!el)return;
   var curSvg=el.querySelector(":scope > svg");
   if(curSvg)curSvg.outerHTML=svg;
   else el.insertAdjacentHTML("afterbegin",svg);
  }
  paintScene(overlay.querySelector("#bbScene"),
   sceneSVG(scr,d,cur,displayed(),phase,{ready:secondDone}));
  paintScene(overlay.querySelector("#bbEntryScene"),
   sceneSVG(scr,d,cur,trueY(d,cur,variant),phase,{ready:true}));
  var sig=overlay.querySelector("#bbSig");
  if(sig&&sigOpen)sig.innerHTML=bbSignature(scr,d,cur,displayed(),phase,rows);
  if(codeOpen&&scr==="scr-arduino"){
   var cm=ardMeta(d),cls=overlay.querySelectorAll(".bb-code-line");
   var ls=Math.min(cls.length-1,cm.setupLine+2);
   var act=!secondDone?cm.setupLine:ls+(Math.floor(phase*2)%Math.max(1,cls.length-ls));
   cls.forEach(function(el,i){el.classList.toggle("bb-code-on",i===act);});
  }
  var rot=overlay.querySelector(".ww-rotate");
  if(rot){
   var portrait=window.matchMedia&&window.matchMedia("(max-width:767px) and (orientation:portrait)").matches;
   rot.classList.toggle("open",!!(portrait&&!rotateDismissed&&mode==="bench"&&setupDone&&!drawer&&!menuOpen&&!infoOpen&&!kpOpen&&!sampleOpen&&!orbiOpen&&!codeOpen));
  }
  rafId=requestAnimationFrame(animate);
 }
 function toolBtn(id,icon,label,badge){
  return '<button type="button" class="ww-tool'+(drawer===id||(id==="theory"&&infoOpen)||(id==="sample"&&sampleOpen)||(id==="orbi"&&orbiOpen)||(id==="code"&&codeOpen)?" on":"")+(id==="orbi"?" ww-orbi":"")
   +'" data-bb-tool="'+id+'">'+icon+'<span class="ww-lab">'+label+'</span>'
   +(badge?'<span class="ww-badge">'+badge+'</span>':"")+'</button>';
 }
 function predOptions(){
  var yA=trueY(d,d.set[0],variant),yB=trueY(d,d.set[Math.floor(d.set.length/2)],variant),yC=trueY(d,d.set[d.set.length-1],variant);
  var dir=yC>yA?1:yC<yA?-1:0;
  var curve=Math.abs(yC-yB)-Math.abs(yB-yA);
  var correct=dir===0?"flat":dir<0?"down":curve>Math.abs(yC-yA)*0.12?"fast":curve<-Math.abs(yC-yA)*0.12?"slow":"prop";
  var opts=[
   {id:"prop",ar:"تزيد بنفس نسبة زيادة المتغير",en:"Increases in the same proportion"},
   {id:"fast",ar:"تزيد أسرع من التناسب المباشر",en:"Increases faster than direct proportion"},
   {id:"slow",ar:"تزيد لكن بمعدل يتباطأ ويقترب من حد",en:"Increases ever more slowly toward a limit"},
   {id:"down",ar:"تقل كلما زاد المتغير",en:"Decreases as the variable increases"}
  ];
  if(correct==="flat")opts[3]={id:"flat",ar:"تفضل ثابتة تقريبًا",en:"Stays roughly constant"};
  return {opts:opts,correct:correct};
 }
 function entryHTML(){
  var ex=extraOf(scr,d),li=EN()?1:0;
  var minutes=8+d.set.length, diff=unit<3?1:unit<6?2:3;
  var pred=predOptions();
  var free=isFreeBench;
  return '<div class="bb-entry-wrap"><article class="bb-entry">'
   +'<div class="bb-entry-band '+meta.cls+'"><span class="bb-entry-k" dir="ltr">Orbita Book Course</span>'
   +'<strong dir="ltr">'+esc(meta.book)+'</strong><small dir="ltr">'+esc(meta.author)+'</small>'
   +'<span class="bb-entry-unit">'+esc(unitTitle)+' · '+esc(EN()?d.tEn:d.tAr)+'</span>'
   +((scr==="scr-serway"?serwayMeta(d).chap:scr==="scr-hecht"?hechtMeta(d).chap:scr==="scr-cengel"?cengelMeta(d).chap:scr==="scr-floyd"?floydMeta(d).chap:(BB_CHAPTER[scr]&&BB_CHAPTER[scr][unit]))
     ?'<small dir="ltr" class="bb-entry-chap">'+esc(scr==="scr-serway"?serwayMeta(d).chap:scr==="scr-hecht"?hechtMeta(d).chap:scr==="scr-cengel"?cengelMeta(d).chap:scr==="scr-floyd"?floydMeta(d).chap:BB_CHAPTER[scr][unit])+'</small>':"")
   +'</div>'
   +'<div class="bb-entry-body">'
   +'<p class="bb-entry-aim"><b>'+L("الهدف: ","Aim: ")+'</b>'+esc((scr==="scr-serway"||scr==="scr-arduino"||scr==="scr-hecht"||scr==="scr-cengel"||scr==="scr-floyd")&&ex?ex.aim[li]:bbAim(d))+'</p>'
   +'<div class="bb-entry-mini" id="bbEntryScene" aria-hidden="true"></div>'
   +'<div class="bb-facts">'
   +'<span><b dir="ltr">'+minutes+'</b> '+L("دقيقة تقريبًا","min approx")+'</span>'
   +'<span>'+L("الصعوبة ","Difficulty ")+'<b dir="ltr">'+diff+' / 3</b></span>'
   +'<span><b dir="ltr">'+d.set.length+'</b> '+L("قراءات","readings")+'</span>'
   +'<span>'+(best!==null?L("أفضل درجة ","Best grade ")+'<b dir="ltr">'+best+' / 100</b>':L("لسه ما اتحاولتش","Not attempted"))+'</span>'
   +'</div>'
   +(free?'<div class="bb-challenges"><b>'+L("تحديات العالم الحر","Free-world challenges")+'</b><ol>'
     +(scr==="scr-arduino"
       ?'<li>'+L("وصّل LED بمقاومة على D13 والسيرفو على D10 والمحرك بسائق على D9.","Wire the LED with its resistor on D13, servo on D10, motor through the driver on D9.")+'</li>'
        +'<li>'+L("افحص كل وصلة وGND قبل الطاقة، وبعدين شغّل الكود.","Check every wire and GND before power, then run the sketch.")+'</li>'
        +'<li>'+L("استخرج ثابت المحرك وسرعته القصوى بدرجة ٧٥ أو أعلى.","Extract the motor constant and full speed with a grade of 75 or more.")+'</li>'
       :scr==="scr-hecht"
       ?'<li>'+L("بدّل المستقطب والعدسة والمحزوز على المنضدة وشوف كل عنصر بيشتغل إزاي لوحده.","Swap polarizer, lens and grating on the bench and see what each element does alone.")+'</li>'
        +'<li>'+L("ثبّت المحزوز، سجّل عند طرفي مدى الطول الموجي، وميّز الرتبة الأولى عن الصفرية.","Fix the grating, record at both wavelength ends, and tell first order from zero order.")+'</li>'
        +'<li>'+L("استخرج ثابت المحزوز وعدد خطوطه بدرجة ٧٥ أو أعلى.","Extract grating spacing and line density with a grade of 75 or more.")+'</li>'
       :scr==="scr-cengel"
       ?'<li>'+L("افحص كل صمام ووصلة بين الخزان الساخن والمكبس والتوربين والمكثف قبل الطاقة.","Check every valve and connection between hot reservoir, piston, turbine and condenser before power.")+'</li>'
        +'<li>'+L("سجّل عند طرفي مدى حرارة الخزان الساخن، وميّز كفاءة المحطة عن سقف كارنو.","Record at both hot-reservoir ends, and tell plant efficiency from the Carnot ceiling.")+'</li>'
        +'<li>'+L("استخرج حرارة الخزان البارد وكفاءة 600 K بدرجة ٧٥ أو أعلى.","Extract cold-reservoir temperature and efficiency at 600 K with a grade of 75 or more.")+'</li>'
       :scr==="scr-floyd"
       ?'<li>'+L("بدّل الحمل والمقاومة والزينر على البنش وشوف كل عنصر بيشتغل إزاي لوحده.","Swap load, resistor and zener on the bench and see what each element does alone.")+'</li>'
        +'<li>'+L("افحص كل وصلة وقطبية قبل الطاقة، وسجّل عند طرفي مدى جهد المصدر.","Check every wire and polarity before power, and record at both supply ends.")+'</li>'
        +'<li>'+L("استخرج المقاومة الكلية بدرجة ٧٥ أو أعلى.","Extract the total resistance with a grade of 75 or more.")+'</li>'
       :scr==="scr-serway"
       ?'<li>'+L("بدّل الدفع بين كتلة معلقة وزنبرك ومحرك، والحمل بين عربة وكتلة وعجلة طيارة، وشوف كل بناء سليم بيشتغل إزاي.","Swap drive between hanging mass, spring and motor, and load between glider, block and flywheel; see how each valid build runs.")+'</li>'
        +'<li>'+L("سجّل عند طرفي مدى قوة الدفع، وميّز العجلة الطيارة بمشفرها عن العربة ببواباتها.","Record at both drive-force ends, and tell the flywheel with its encoder from the glider with its photogates.")+'</li>'
        +'<li>'+L("استخرج الكتلة المتحركة الكلية بدرجة ٧٥ أو أعلى.","Extract total moving mass with a grade of 75 or more.")+'</li>'
       :'<li>'+L("سجّل عند طرفي المدى الاتنين.","Record at both ends of the range.")+'</li>'
        +'<li>'+L("استخرج الثابت بدرجة ٧٥ أو أعلى.","Extract the constant with a grade of 75 or more.")+'</li>'
        +'<li>'+L("غيّر العينة وكرر الاستخراج.","Change the sample and extract again.")+'</li>')
     +'</ol></div>':"")
   +'<details class="bb-fold"><summary>'+L("الأدوات","Apparatus")+'</summary><p>'
   +esc(ex?ex.app[li]:L("الجهاز على البنش ومقياسه المدرج قدامك.","The apparatus and its graduated scale are on the bench."))+'</p></details>'
   +'<details class="bb-fold"><summary>'+L("الخطوات","Steps")+'</summary><p>'
   +esc(ex?ex.proc[li]:L("جهّز، قِس عند درجات متباعدة، جدول، رسم، استخراج، إنهاء.","Set up, measure at spread settings, table, graph, extract, finish."))+'</p></details>'
   +'<details class="bb-fold"><summary>'+L("احتياطات","Precautions")+'</summary><p>'
   +esc(ex?ex.prec[li]:"")+'</p><ul>'
   +bbPrec(scr,d).map(function(p){return '<li>'+esc(EN()?p.en:p.ar)+'</li>';}).join("")+'</ul></details>'
    +(scr==="scr-cengel"?'<details class="bb-fold"><summary>'+L("آلية الكتاب والمقياس","Book mechanism and instrument")+'</summary><p dir="ltr">'
      +esc(cengelMeta(d).chap)+' · '+esc(d.formula)+'</p><p>'+esc(EN()?cengelMeta(d).setup[1]:cengelMeta(d).setup[0])+'. '
      +esc(EN()?cengelMeta(d).fault[1]:cengelMeta(d).fault[0])+'.</p><p>'
      +(bbClass(scr,d)==="D"
        ?L("كمية حالة أو جدول حتمية: نفس الدرجة تعطي نفس القيمة كل مرة، من غير اهتزاز مضاف.","Deterministic state or table quantity: the same setting gives the same value every time, with no added jitter.")
        :bbClass(scr,d)==="N"
        ?L("حساس حراري صاخب: انحراف معياري 0.6٪ من القراءة زائد 0.6 أصغر تدريج، فآخر رقم يتغير عند التكرار.","Noisy thermal sensor: sigma 0.6 percent of reading plus 0.6 least count, so the last digit changes on repeats.")
        :L("عداد تناظري: المؤشر بيتناثر حوالين تدريج، واقرأه بعين عمودية على المقياس.","Analogue gauge: the needle scatters about a division; read it with your eye square to the scale."))
      +'</p></details>':"")
    +(scr==="scr-hecht"?'<details class="bb-fold"><summary>'+L("آلية الكتاب والمقياس","Book mechanism and instrument")+'</summary><p dir="ltr">'
      +esc(hechtMeta(d).chap)+' · '+esc(d.formula)+'</p><p>'+esc(EN()?hechtMeta(d).setup[1]:hechtMeta(d).setup[0])+'. '
      +esc(EN()?hechtMeta(d).fault[1]:hechtMeta(d).fault[0])+'.</p><p>'
      +(bbClass(scr,d)==="D"
        ?L("مقياس موضع حتمي: نفس الدرجة تعطي نفس القراءة كل مرة، من غير اهتزاز مضاف.","Deterministic position scale: the same setting gives the same reading every time, with no added jitter.")
        :bbClass(scr,d)==="N"
        ?(kindOf(scr,d)==="malus"
          ?L("كاشف ضوئي صاخب: انحراف معياري 0.8٪ من القراءة زائد 0.01 mW، فآخر رقم يتغير عند التكرار.","Noisy photodetector: sigma 0.8 percent of reading plus 0.01 mW, so the last digit changes on repeats.")
          :L("كاشف صاخب: انحراف معياري نحو 0.8٪ من القراءة، فآخر رقم يتغير عند التكرار.","Noisy detector: sigma about 0.8 percent of reading, so the last digit changes on repeats."))
        :L("مقياس تناظري: قراءة المؤشر تحمل تناثرًا صغيرًا حول القيمة الحقيقية.","Analogue scale: the needle reading carries small scatter around the true value."))
      +'</p></details>':"")
    +(scr==="scr-serway"?'<details class="bb-fold"><summary>'+L("آلية الكتاب والمقياس","Book mechanism and instrument")+'</summary><p dir="ltr">'
     +esc(serwayMeta(d).chap)+' · '+esc(d.formula)+'</p><p>'+esc(EN()?serwayMeta(d).setup[1]:serwayMeta(d).setup[0])+'. '
     +esc(EN()?serwayMeta(d).fault[1]:serwayMeta(d).fault[0])+'.</p><p>'
     +(bbClass(scr,d)==="D"
       ?L("مقياس موضع أو هندسة حتمي: نفس الدرجة تعطي نفس القراءة كل مرة، من غير اهتزاز مضاف.","Deterministic position or geometry scale: the same setting gives the same reading every time, with no added jitter.")
       :bbClass(scr,d)==="N"
       ?L("حساس أو عداد صاخب: انحراف معياري 0.6٪ من القراءة زائد 0.6 أصغر تدريج، وفي العدادات جذر العدد على ٦ لمتوسط العد، فآخر رقم يتغير عند التكرار.","Noisy sensor or counter: sigma 0.6 percent of reading plus 0.6 least count, square root of count over 6 on mean counters, so the last digit changes on repeats.")
       :L("مقياس تناظري: المؤشر بيتناثر حوالين تدريج، واقرأه بعين عمودية على المقياس.","Analogue scale: the needle scatters about a division; read it with your eye square to the scale."))
     +'</p></details>':"")
   +'<div class="bb-predict"><b>'+L("توقّع قبل ما تقيس","Predict before you measure")+'</b>'
   +'<p>'+L("لو زوّدت ","If you increase ")+esc(EN()?d.xEn:d.xAr)+L("، تتوقع "," what do you expect ")+esc(EN()?d.yEn:d.yAr)+L(" تعمل إيه؟"," to do?")+'</p>'
   +'<div class="bb-pred-opts">'
   +pred.opts.map(function(o){
     return '<button type="button" data-bb-pred="'+o.id+'" class="'+(prediction===o.id?"on":"")+'">'+esc(EN()?o.en:o.ar)+'</button>';
    }).join("")+'</div>'
   +(prediction?'<p class="bb-pred-feed" role="status">'+(predCorrect
      ?L("توقعك مطابق لشكل القانون. ادخل وقِس بنفسك لتثبته بالأرقام.","Your prediction matches the law's shape. Go in and prove it with numbers.")
      :L("توقعك اتسجل وهيظهر تاني في النتيجة. القياس هو اللي هيحسم.","Your prediction is locked and will reappear on the result screen. Measurement decides."))
     +'</p>':"")
   +'</div>'
   +'<div class="bb-entry-btns">'
   +'<button type="button" class="btn primary" data-bb-start '+(prediction?"":"disabled")+'>'+L("ابدأ التجربة","Start experiment")+'</button>'
   +'<button type="button" class="btn" data-bb-exam '+(prediction?"":"disabled")+'>'+L("وضع الامتحان: من غير أوربي ولا شرح","Exam mode: no Orbi, no theory")+'</button>'
   +'</div></div></article></div>';
 }

 /* Component assembly (2026-12-16, Mohamed): every book experiment
    now starts by building the apparatus from components, in
    functional order, before any measuring. Wrong components and
    wrong order are refused visibly, never faked. A resumed bench
    with recorded rows already built its apparatus. */
 function buildKit(){
  var kits={
   "scr-serway":{req:[[L("منضدة ومسار","Bench and track")],[L("حمل متحرك","Moving load")],
     [L("مصدر دفع","Drive source")],[L("حساس قياس","Measuring sensor")]],
    bad:[L("مرآة بصرية","Optical mirror"),L("مكثف كهربائي","Electric capacitor")]},
   "scr-floyd":{req:[[L("مصدر تغذية","Power supply")],[L("مكوّن الدائرة","Circuit component")],
     [L("أميتر على التوالي","Ammeter in series")],[L("فولتميتر على التوازي","Voltmeter in parallel")]],
    bad:[L("عدسة مجمعة","Converging lens"),L("خزان ساخن","Hot reservoir")]},
   "scr-arduino":{req:[[L("لوحة أردوينو","Arduino board")],[L("مكوّن على طرفه","Component on its pin")],
     [L("أرضي مشترك GND","Common ground GND")],[L("كود مرفوع","Uploaded sketch")]],
    bad:[L("محزوز حيود","Diffraction grating"),L("بكرة مسار","Track pulley")]},
   "scr-hecht":{req:[[L("مصدر ضوء","Light source")],[L("عنصر بصري","Optical element")],
     [L("شاشة أو كاشف","Screen or detector")],[L("مقياس زاوية أو مسطرة","Angle scale or ruler")]],
    bad:[L("محرك دفع","Drive motor"),L("مضخة حرارية","Heat pump")]},
   "scr-cengel":{req:[[L("خزان ساخن","Hot reservoir")],[L("جهاز تمدد","Expansion device")],
     [L("مكثف وخزان بارد","Condenser and cold reservoir")],[L("ترمومتر ومقياس ضغط","Thermometer and pressure gauge")]],
    bad:[L("مستقطب ضوئي","Optical polarizer"),L("ليد بمقاومة","LED with resistor")]}
  };
  return kits[scr]||{req:[[L("قاعدة الجهاز","Apparatus base")],[L("مصدر الطاقة","Energy source")],
    [L("أداة القياس","Measuring instrument")],[L("مسجل القراءات","Reading recorder")]],
   bad:[L("مكوّن غريب","Foreign component")]};
 }
 function buildHTML(){
  if(buildDone)return '<p class="small bb-build-done">✓ '
   +L("الجهاز اتركّب من مكوناته بالترتيب الصحيح.","Apparatus assembled from its components in the right order.")+'</p>';
  if(!document.getElementById("bbBuildStyle")){
   var st=document.createElement("style");st.id="bbBuildStyle";
   st.textContent=".bb-build{margin:10px 0}.bb-build-slots{display:flex;gap:7px;flex-wrap:wrap;margin:8px 0}"
    +".bb-build-slot{flex:1 1 120px;min-height:54px;border:1.5px dashed rgba(140,210,198,.6);border-radius:13px;"
    +"display:flex;align-items:center;justify-content:center;text-align:center;padding:8px;font-weight:700}"
    +".bb-build-slot.filled{border-style:solid;background:rgba(47,212,167,.16)}"
    +".bb-build-tray{display:flex;gap:7px;flex-wrap:wrap}"
    +".bb-build-tray button{min-height:52px;padding:8px 14px;border-radius:13px;border:1px solid rgba(140,210,198,.6);"
    +"background:rgba(18,38,42,.85);color:#e9f3f0;font:inherit;font-weight:700;cursor:pointer}"
    +".bb-build-tray button:disabled{opacity:.38}"
    +".bb-build-msg{line-height:1.8;margin:8px 0 0}";
   document.head.appendChild(st);
  }
  var kit=buildKit();
  var tray=kit.req.map(function(r,i){return {id:"r"+i,label:r[0]};})
    .concat(kit.bad.map(function(b,i){return {id:"x"+i,label:b};}));
  /* deterministic shuffle so the tray is not already in order */
  tray.sort(function(a,b){return (a.label.length*7+a.id.charCodeAt(1))-(b.label.length*7+b.id.charCodeAt(1));});
  return '<div class="bb-build"><b>'
   +L("ركّب الجهاز من المكونات بالترتيب الوظيفي","Assemble the apparatus from components in functional order")+'</b>'
   +'<div class="bb-build-slots">'+kit.req.map(function(r,i){
      var filled=i<buildPlaced.length;
      return '<span class="bb-build-slot'+(filled?" filled":"")+'">'
       +(filled?"✓ "+esc(r[0]):(i+1)+". "+esc(r[0]))+'</span>';}).join("")+'</div>'
   +'<div class="bb-build-tray">'+tray.map(function(t){
      var used=buildPlaced.indexOf(t.id)>=0;
      return '<button type="button" data-bb-build="'+t.id+'"'+(used?" disabled":"")+'>'+esc(t.label)+'</button>';}).join("")
   +'<button type="button" data-bb-build-clear>'+L("فكّ البناء","Dismantle")+'</button></div>'
   +(buildMsg?'<p class="small bb-build-msg" role="status">'+esc(buildMsg)+'</p>':"")
   +'</div>';
 }
 function setupHTML(){
  if(mode!=="bench"||setupDone)return "";
  var second=bbSecond(scr,d),zero=bbZero(scr,d);
  function act(id,done,label){
   return '<button type="button" class="bb-setup-act'+(done?" done":"")+'" data-bb-setup="'+id+'" aria-pressed="'+!!done+'">'
    +'<span class="bb-setup-tick">'+(done?"✓":"○")+'</span><span>'+label+'</span></button>';
  }
  return '<section class="bb-setup" aria-label="'+esc(L("مرحلة الإعداد","Set-up stage"))+'">'
   +'<b>'+L("١ · جهّز البنش قبل القياس","1 · Set up the bench before measuring")+'</b>'
   +buildHTML()
   +'<div class="bb-setup-acts">'
   +act("zero",zeroDone,esc(EN()?zero.actEn:zero.actAr))
   +act("second",secondDone,esc(EN()?second.en:second.ar))
   +act("prec",precDone,L("أكّد الاحتياطات","Confirm the precautions"))
   +'</div>'
   +'<p class="small">'+(!zeroDone
      ?(scr==="scr-arduino"?L("راجع GND المشترك وكل وصلة قبل الطاقة: التوصيل الغلط بيبان على القراءة فورًا.","Check common GND and every wire before power: wrong wiring shows on the reading at once.")
        :L("بص على العداد: قراءته مش صفر وانت لسه ما قستش. ده خطأ صفر لازم يتصفر.","Look at the instrument: it reads non-zero before you measure. That is a zero error to clear."))
      :!secondDone?(scr==="scr-arduino"?esc(EN()?ardMeta(d).faultEn:ardMeta(d).faultAr)+"."
        :scr==="scr-serway"?esc(EN()?serwayMeta(d).fault[1]:serwayMeta(d).fault[0]):scr==="scr-hecht"?esc(EN()?hechtMeta(d).fault[1]:hechtMeta(d).fault[0])+"."
        :scr==="scr-cengel"?esc(EN()?cengelMeta(d).fault[1]:cengelMeta(d).fault[0])+"."
        :scr==="scr-floyd"?esc(EN()?floydMeta(d).fault[1]:floydMeta(d).fault[0])+"."
        :L("لسه خطوة تجهيز ناقصة، وأثرها باين على قراءة العداد.","One set-up step is missing, and its effect shows on the instrument reading."))
      :L("كله جاهز. ابدأ القياس.","All ready. Start measuring."))
   +'</p>'
   +(scr==="scr-arduino"&&!ardMismatchFixed
     ?'<p class="small bb-ard-gate">'+L("قبل القياس: افتح درج الكود، غيّر رقم الطرف في سطر التجهيز وارفعه، شوف العرض على القراءة، وبعدين صلّحه وارفعه تاني.","Before measuring: open the Code drawer, change the pin number in the set-up line and upload it, watch the symptom on the reading, then fix it and upload again.")+'</p>':"")
   +(scr==="scr-hecht"&&unit>=9&&!hechtFreeValid?'<p class="small bb-ard-gate">'
     +L("قبل القياس: افتح خانات السكة، ركّب العناصر داخل النطاق المعلن، وافحص البناء. البناء بره النطاق بيترفض ومش بيتلعب بيه.",
        "Before measuring: open Rail slots, build inside the published domain, and check the build. Out-of-domain builds are refused, never faked.")+'</p>':"")
   +(scr==="scr-serway"&&isFreeBench&&!serwayFreeValid?'<p class="small bb-ard-gate">'
     +L("قبل القياس: افتح خانات المنضدة، ابنِ دفعًا وحملًا وحساسًا متوافقين داخل النطاق المعلن، وافحص البناء. البناء بره النطاق بيترفض ومش بيتلعب بيه.",
        "Before measuring: open Bench slots, build a compatible drive, load and sensor inside the published domain, and check the build. Out-of-domain builds are refused, never faked.")+'</p>':"")
   +(scr==="scr-cengel"&&unit>=9&&!cengelFreeValid?'<p class="small bb-ard-gate">'
     +L("قبل القياس: افتح خانات المحطة، ابنِ داخل النطاق المعلن، وافحص البناء. البناء بره النطاق بيترفض ومش بيتلعب بيه.",
        "Before measuring: open Plant slots, build inside the published domain, and check the build. Out-of-domain builds are refused, never faked.")+'</p>':"")
   +'<button type="button" class="btn primary" data-bb-setup-done '+((buildDone&&zeroDone&&secondDone&&precDone&&(scr!=="scr-arduino"||ardMismatchFixed)&&(scr!=="scr-hecht"||unit<9||hechtFreeValid)&&(scr!=="scr-cengel"||unit<9||cengelFreeValid)&&(scr!=="scr-serway"||!isFreeBench||serwayFreeValid))?"":"disabled")+'>'
   +L("ابدأ القياس","Start measuring")+'</button></section>';
 }
 function orbiStep(){
  var nd=distinctCount();
  if(!setupDone){
   if(!buildDone)return {n:1,key:"build",
    t:L("ركّب الجهاز من صينية المكونات بالترتيب الوظيفي: اضغط كل مكوّن في دوره.","Assemble the apparatus from the component tray in functional order: tap each component in its turn."),
    why:L("القياس على جهاز مش متركّب صح بيدي قراءة شكلها حلو ومعناها غلط.","Measuring on a wrongly assembled apparatus gives a reading that looks fine and means nothing."),gate:true};
   if(!zeroDone)return {n:1,key:"zero",
    t:scr==="scr-arduino"?L("راجع GND المشترك وكل وصلة قبل الطاقة.","Check common GND and every wire before power.")
      :L("صفّر العداد من زر التجهيز.","Zero the instrument from the set-up switch."),
    why:scr==="scr-arduino"?L("من غير أرضي مشترك الإشارة عائمة والقراءة كاذبة.","Without common ground the signal floats and the reading lies.")
      :L("خطأ الصفر بيزيح كل قراءة بنفس المقدار.","A zero offset shifts every reading by the same amount."),gate:true};
   if(!secondDone)return {n:2,key:"second",t:esc(EN()?bbSecond(scr,d).en:bbSecond(scr,d).ar)+".",
    why:scr==="scr-arduino"?esc(EN()?ardMeta(d).faultEn:ardMeta(d).faultAr)+"."
      :scr==="scr-serway"?esc(EN()?serwayMeta(d).fault[1]:serwayMeta(d).fault[0]):scr==="scr-hecht"?esc(EN()?hechtMeta(d).fault[1]:hechtMeta(d).fault[0])+"."
      :scr==="scr-cengel"?esc(EN()?cengelMeta(d).fault[1]:cengelMeta(d).fault[0])+"."
      :scr==="scr-floyd"?esc(EN()?floydMeta(d).fault[1]:floydMeta(d).fault[0])+"."
      :L("الخطوة دي بتمنع خطأ منهجي باين على العداد.","This step prevents a systematic error visible on the instrument."),gate:true};
   return {n:3,key:"prec",t:L("أكّد الاحتياطات قبل أول قراءة.","Confirm the precautions before the first reading."),
    why:L("الاحتياطات بعد القياس ما بتصلحش قراءات اتاخدت خلاص.","Precautions after measuring cannot fix readings already taken."),gate:true};
  }
  if(nd===0)return {n:4,key:"first",
   t:scr==="scr-arduino"?esc(EN()?ardMeta(d).measEn:ardMeta(d).measAr)
     :scr==="scr-serway"?esc(EN()?serwayMeta(d).meas[1]:serwayMeta(d).meas[0]):scr==="scr-hecht"?esc(EN()?hechtMeta(d).meas[1]:hechtMeta(d).meas[0])
     :scr==="scr-cengel"?esc(EN()?cengelMeta(d).meas[1]:cengelMeta(d).meas[0])
     :scr==="scr-floyd"?esc(EN()?floydMeta(d).meas[1]:floydMeta(d).meas[0])
     :L("اسحب الجهاز بإيدك لدرجة، اقرأ المقياس، وسجّل قراءتك.","Drag the apparatus to a setting, read the scale, and record your reading."),
   why:L("القراءة بتتكتب من عينك على المقياس، مش بتتنسخ.","The reading is typed from your eye on the scale, never copied."),gate:false};
  if(nd<6){
   var missing=d.set.filter(function(v){return !rows.some(function(r){return r.x===v;});});
   return {n:5,key:"bins",t:L("خد قراءة عند درجة لسه فاضية، زي ","Take a reading in an uncovered region, such as ")+missing[0]+" "+esc(d.xu)+".",
    why:L("تغطية مدى واسع بتخلي ميل الرسم صادق.","Covering a wide range makes the graph slope honest."),gate:false};
  }
  if(!derivedApplied&&Object.keys(derivedOk).length<3)return {n:6,key:"table",t:L("افتح الجدول واحسب العمود المشتق بإيدك لأول ٣ صفوف.","Open the table and compute the derived column by hand for the first 3 rows."),
   why:L("الحساب اليدوي بيكشف أخطاء الوحدات بدري.","Hand computation catches unit errors early."),gate:false};
  if(!axisX||!axisY)return {n:7,key:"axes",t:L("افتح الرسم وعيّن المحورين بلمس عناوين الأعمدة.","Open the graph and assign the axes by tapping the column headers."),
   why:L("اختيار المحاور جزء من المهارة اللي الدرجة بتقيسها.","Choosing axes is part of the skill the grade measures."),gate:false};
  if(slopeEst==null)return {n:8,key:"slope",t:L("قدّر الميل من نقطتين على رسمك واكتبه قبل الملاءمة.","Estimate the slope from two points on your graph and type it before the fit."),
   why:L("تقديرك الأول بيخلي رقم الملاءمة له معنى عندك.","Your first estimate makes the fit number meaningful to you."),gate:false};
  if(!fit)return {n:9,key:"extract",t:L("استخرج الميل والثابت واكتبهم بوحداتهم.","Extract the slope and constant and type them with their units."),
   why:L("الاستخراج من رسمك انت، مش من قيمة جاهزة.","Extraction comes from your own graph, not a ready value."),gate:false};
  return {n:10,key:"finish",t:L("كمّل الاستنتاج والاحتياطات وسؤال النقل.","Complete the conclusion, precautions and transfer question."),
   why:L("الاستنتاج لازم يجاوب هدف التجربة.","The conclusion must answer the experiment's aim."),gate:false};
 }
 function orbiBarHTML(){
  if(mode!=="bench"||exam||orbiSkipped)return "";
  var st=orbiStep();
  if(st.key!==lastStepKey){lastStepKey=st.key;hintLevel=0;}
  var hint="";
  if(hintLevel===1)hint=L("ركّز على الخطوة دي بس، والباقي بعدها.","Focus on this step only; the rest follows.");
  else if(hintLevel===2)hint=L("العنصر المطلوب مظلّل بنبض على الشاشة.","The part you need is pulsing on screen.");
  else if(hintLevel>=3)hint=L("اعمل الحركة بإيدك على الجهاز نفسه، وبعدين راجع العداد قبل التسجيل.","Make the move by hand on the apparatus itself, then re-check the instrument before recording.");
  return '<div class="bb-orbi-bar" role="status">'
   +'<img src="assets/orbi-fab.webp" alt="" width="34" height="34">'
   +'<div class="bb-orbi-txt"><b>'+L("أوربي · خطوة ","Orbi · step ")+st.n+' / 10</b><span>'+st.t+'</span>'
   +(hint?'<span class="bb-orbi-hint">'+hint+'</span>':"")+'</div>'
   +'<div class="bb-orbi-btns">'
   +'<button type="button" data-bb-why>'+L("ليه؟","Why?")+'</button>'
   +'<button type="button" data-bb-hint>'+L("تلميح","Hint")+'</button>'
    +(!st.gate&&scr!=="scr-hecht"&&scr!=="scr-cengel"&&scr!=="scr-serway"?'<button type="button" data-bb-did>'+L("عملتها","I did this")+'</button>':"")
   +'</div></div>';
 }
 function resultCardHTML(gi){
  var ex=extraOf(scr,d),li=EN()?1:0;
  var dv=derivedValue(ex,fit),dv2=derivedValue2(ex,fit);
  var unc=(fit.se&&fit.slope)?Math.abs(fit.se/fit.slope)*100:null;
  var s='<div class="ww-card bb-result-card">'
   +'<b>'+esc(EN()?d.extEn:d.extAr)+'</b> = <span dir="ltr">'+fmt(fit.slope)
   +(fit.se?' ± '+fmt(fit.se):"")+'</span>'
   +(unc!==null?' <span class="small">('+L("عدم يقين الميل ","slope uncertainty ")+'<span dir="ltr">'+unc.toFixed(2)+'%</span>)</span>':"")
   +'<br>'+L("مقطع الرسم: ","Graph intercept: ")+'<span dir="ltr">'+fmt(fit.inter)+'</span> '+esc(d.yTransform==="ln"?L("(بدون وحدة)","(dimensionless)"):d.yu)
   +'<br>'+L("القيمة المقبولة لهذه العينة: ","Accepted value for this sample: ")+'<span dir="ltr">'+fmt(gi.accepted)+'</span><br>'
   +L("الخطأ: ","Error: ")+'<span dir="ltr">'+gi.errPct.toFixed(2)+'%</span> · R² = <span dir="ltr">'+fit.r2.toFixed(3)+'</span>'
   +(best!==null?'<br>'+L("أفضل درجة محفوظة: ","Best saved grade: ")+'<b dir="ltr">'+best+' / 100</b>':"")
   +(prediction?'<br>'+L("توقعك قبل القياس: ","Your prediction before measuring: ")
     +(predCorrect?L("كان مطابق لشكل القانون.","matched the law's shape."):L("القياس صحّحه، وده جزء من التعلم.","measurement corrected it, and that is part of learning.")):"")
   +'<div class="bb-parts">'
   +gi.parts.map(function(p){
      var pct=Math.max(0,Math.min(100,p.pts/p.max*100));
      return '<div class="bb-part"><div class="bb-part-head"><span>'+L(p.ar,p.en)+'</span><b dir="ltr">'
       +p.pts.toFixed(1)+' / '+p.max+'</b></div>'
       +'<div class="bb-part-bar"><i style="width:'+pct+'%"></i></div></div>';
     }).join("")
   +'</div>'
   +'<p class="bb-worst">'+esc(EN()?gi.worst.whyEn:gi.worst.whyAr)+'</p>'
   +'<div class="bb-result-graph">'+graphSVG(d,rows,fit)+'</div>'
   +'</div>';
  if(ex&&dv!==null&&isFinite(dv)){
   var conc=ex.conc[li].replace("{v}",fmt(dv)).replace("{v2}",fmt(dv2!==null&&isFinite(dv2)?dv2:fit.slope/9.81));
   s+='<div class="ww-card bb-conc-card">'
    +'<h3>'+L("الاستنتاج","Conclusion")+'</h3>'
    +(ex.dlabel[li]?'<p><b>'+esc(ex.dlabel[li])+'</b> = <span dir="ltr" class="bb-dv">'+fmt(dv)+(ex.dunit?' '+esc(ex.dunit):"")+'</span></p>':"")
    +(ex.dlabel2[li]&&dv2!==null&&isFinite(dv2)?'<p><b>'+esc(ex.dlabel2[li])+'</b> = <span dir="ltr" class="bb-dv">'+fmt(dv2)+(ex.dunit2?' '+esc(ex.dunit2):"")+'</span></p>':"")
    +'<p>'+esc(conc)+'</p></div>';
  }
  s+='<p class="small bb-law-note">'+esc(EN()?d.lawEn:d.lawAr)+' '
   +L("النتيجة جت من قراءاتك انت ومن رسمك.","The result came from your own readings and your graph.")+'</p>';
  return s;
 }
 function finishHTML(gi){
  var ex=extraOf(scr,d);
  var precAll=bbPrec(scr,d).concat(bbDistract(scr,d));
  var tx=(d.set[0]+d.set[d.set.length-1])/2;
  var ty=fit?fit.slope*f(d.model,tx)+fit.inter:0;
  if(d.yTransform==="ln")ty=Math.exp(ty);
  var tDelta=Math.max(Math.abs(ty)*0.6,least()*6);
  var opts=[
   {id:"ok",v:ty},{id:"hi",v:ty+tDelta},{id:"lo",v:ty-tDelta}
  ];
  return '<section class="bb-finish"><h3>'+L("٦ · الإنهاء: استنتاج واحتياطات ونقل","6 · Finish: conclusion, precautions, transfer")+'</h3>'
   +'<p><b>'+L("جملة الآلية: ","Mechanism clause: ")+'</b>'+L("اختر الجملة اللي بتوصف آلية الفصل فعلًا.","Choose the sentence that truly describes the chapter mechanism.")+'</p>'
   +'<div class="bb-choice-col">'
   +'<button type="button" data-bb-concl="law" class="'+(conclChoice==="law"?"on":"")+'">'+esc(EN()?d.lawEn:d.lawAr)+'</button>'
   +'<button type="button" data-bb-concl="generic" class="'+(conclChoice==="generic"?"on":"")+'">'
   +L("العلاقة دي ثابتة في كل الأجهزة وكل الظروف من غير استثناء.","This relation is fixed in every apparatus and every condition without exception.")+'</button>'
   +'<button type="button" data-bb-concl="reverse" class="'+(conclChoice==="reverse"?"on":"")+'">'
   +L("النتيجة بتتحدد من لون الجهاز وحجمه الخارجي.","The result is determined by the apparatus colour and outer size.")+'</button>'
   +'</div>'
   +'<label class="bb-field">'+L("نسبة خطأ نتيجتك عن المقبولة (٪) كما تحسبها انت","Your percentage error against the accepted value, as you compute it")
   +'<span class="bb-field-row"><input type="number" inputmode="decimal" step="any" data-bb-concl-pct value="'+(conclPct!=null?conclPct:"")+'" dir="ltr">'
   +'<button type="button" class="btn sm" data-bb-concl-pct-btn>'+L("ثبّت","Set")+'</button></span></label>'
   +'<p><b>'+L("سؤال نقل: ","Transfer: ")+'</b>'
   +L("لو ضبطت ","If you set ")+esc(EN()?d.xEn:d.xAr)+' = <span dir="ltr">'+fmt(tx)+' '+esc(d.xu)+'</span>'
   +L("، تتوقع "," you expect ")+esc(EN()?d.yEn:d.yAr)+L(" قريبة من إيه؟"," near what?")+'</p>'
   +'<div class="bb-choice-row">'
   +opts.map(function(o){
      return '<button type="button" data-bb-transfer="'+o.id+'" class="'+(transferChoice===o.id?"on":"")+'"><span dir="ltr">'+fmt(o.v)+' '+esc(d.yu)+'</span></button>';
     }).join("")+'</div>'
   +'<p><b>'+L("الاحتياطات اللي عملتها فعلًا:","Precautions you actually took:")+'</b></p>'
   +'<div class="bb-choice-col">'
   +precAll.map(function(p){
      return '<button type="button" data-bb-prec="'+p.id+'" aria-pressed="'+!!precTick[p.id]+'" class="'+(precTick[p.id]?"on":"")+'">'
       +(precTick[p.id]?"✓ ":"○ ")+esc(EN()?p.en:p.ar)+'</button>';
     }).join("")+'</div>'
   +'<button type="button" class="btn primary bb-finish-btn" data-bb-finish>'
   +(finished?L("الدرجة اتحفظت، حدّثها لو غيّرت إجابة","Grade saved; update it if you changed an answer")
              :L("احسب الدرجة واحفظها","Compute and save the grade"))+'</button>'
   +'</section>';
 }
 function drawerHTML(){
  if(!drawer)return "";
  var nd=distinctCount(),gi=gradeInfo();
  var title=drawer==="table"?L("جدول القراءات","Readings table")
   :drawer==="graph"?L("الرسم البياني","Graph"):L("النتيجة والدرجة","Result and grade");
  var body="";
  if(drawer==="table"){
   tableOpened=true;
   body=rows.length
    ?'<div class="bb-table-wrap"><table><thead><tr><th>#</th><th>'+esc((EN()?d.xEn:d.xAr)+unitParen(d.xu))+'</th><th>'
     +esc((EN()?d.yEn:d.yAr)+unitParen(d.yu))+'</th><th>'+esc(derivedLabel())+'</th><th></th></tr></thead><tbody>'
     +rows.map(function(r,i){
       var dv=derivedOf(r);
       var cell;
       if(derivedOk[r.x]||derivedApplied)cell='<span dir="ltr">'+fmt(dv)+'</span> ✓';
       else if(i<3)cell='<span class="bb-derived-row"><input type="number" inputmode="decimal" step="any" dir="ltr" data-bb-derived="'+r.x+'" value="'+(derivedVals[r.x]!=null?derivedVals[r.x]:"")+'" aria-label="'+esc(derivedLabel())+'">'
        +'<button type="button" class="btn sm" data-bb-derived-btn="'+r.x+'">'+L("راجع","Check")+'</button></span>';
       else cell='<span class="small">'+L("بعد ٣ صفوف صح","After 3 correct rows")+'</span>';
       return '<tr><td>'+(i+1)+'</td><td dir="ltr">'+r.x+'</td><td dir="ltr">'+esc(String(r.y))
        +'</td><td>'+cell+'</td><td>'
        +(graphOpened?'<span class="small">'+L("مقفول بعد الرسم","Locked after graphing")+'</span>'
          :'<button type="button" data-bb-del="'+i+'" class="btn sm bb-del">'+L("حذف","Delete")+'</button>')
        +'</td></tr>';}).join("")+'</tbody></table></div>'
     +(deletedRows.length?'<p class="small">'+L("صفوف محذوفة: ","Deleted rows: ")
       +deletedRows.map(function(r){return '<s dir="ltr">'+r.x+' → '+r.y+'</s>';}).join(" · ")+'</p>':"")
     +(Object.keys(derivedOk).length>=3&&!derivedApplied
       ?'<button type="button" class="btn primary bb-wide" data-bb-derived-all>'+L("طبّق الحساب على باقي الصفوف","Apply the computation to the remaining rows")+'</button>':"")
    :'<p class="small">'+L("لسه مفيش قراءات. جهّز البنش، اسحب الجهاز بإيدك، اقرأ المقياس، وسجّل قراءتك من زر التسجيل.",
        "No readings yet. Set up the bench, drag the apparatus by hand, read the scale, and record with the record button.")+'</p>';
   body+='<p class="small">'+L("درجات مختلفة مسجلة: ","Distinct settings recorded: ")+nd+' / '+d.set.length+L(" (الحد الأدنى للاستخراج 6)"," (six minimum to extract)")+'</p>';
  }else if(drawer==="graph"){
   graphOpened=true;
   var cols=[
    {id:"trans",label:derivedLabel()},
    {id:"read",label:(EN()?d.yEn:d.yAr)+unitParen(d.yu)}
   ];
   if(d.model!=="lin"&&d.model!=="step45"&&d.model!=="xor")
    cols.push({id:"set",label:(EN()?d.xEn:d.xAr)+unitParen(d.xu)});
   body='<div class="bb-axes"><b>'+L("عيّن المحاور بلمس الأعمدة: الأول الأفقي وبعده الرأسي","Assign axes by tapping columns: horizontal first, then vertical")+'</b>'
    +'<div class="bb-choice-row">'
    +cols.map(function(c){
      var tag=axisX===c.id?"X":axisY===c.id?"Y":"";
      return '<button type="button" data-bb-axis="'+c.id+'" class="'+(tag?"on":"")+'">'+esc(c.label)+(tag?' <b dir="ltr">('+tag+')</b>':"")+'</button>';
     }).join("")+'</div>'
    +(axisX&&axisY&&!(axisX==="trans"&&axisY==="read")
      ?'<p class="bb-warn" role="status">'+L("بص على شكل النقط: المحورين دول مش بيستقيموا. صحّح التعيين وكمل.","Look at the points: these axes do not straighten. Correct the assignment and continue.")+'</p>':"")
    +'<label class="bb-field">'+L("وحدة المحور الرأسي","Vertical axis unit")
    +'<span class="bb-field-row"><select data-bb-title-unit>'
    +[d.yu,d.xu,""].map(function(u){
       return '<option value="'+esc(u)+'"'+(titlesOk&&u===d.yu?" selected":"")+'>'+esc(u||L("من غير وحدة","No unit"))+'</option>';
      }).join("")+'</select>'
    +'<button type="button" class="btn sm" data-bb-titles>'+L("ثبّت العناوين","Set titles")+'</button></span></label>'
    +'<label class="bb-field">'+L("تقديرك للميل من نقطتين على رسمك، قبل الملاءمة","Your slope estimate from two points, before the fit")
    +'<span class="bb-field-row"><input type="number" inputmode="decimal" step="any" dir="ltr" data-bb-slope-est value="'+(slopeEst!=null?slopeEst:"")+'">'
    +'<button type="button" class="btn sm" data-bb-slope-est-btn>'+L("ثبّت التقدير","Set estimate")+'</button></span></label>'
    +(slopeEst!=null?'<p class="small" role="status">'+(slopeEstOk
       ?L("تقديرك قريب من ملاءمة رسمك.","Your estimate is close to your graph's fit.")
       :L("تقديرك بعيد عن ملاءمة رسمك، والفرق هيتسمى في النتيجة.","Your estimate is far from your graph's fit; the difference is named on the result screen."))+'</p>':"")
    +'</div>';
   body+=rows.length?graphSVG(d,rows,fitShown?fit:null)
    :'<p class="small">'+L("الرسم يظهر مع أول قراءة مسجلة، وخط الملاءمة يظهر بعد خمس درجات مختلفة وتقدير الميل.",
        "The graph appears with your first reading; the fit line appears after five distinct settings and your slope estimate.")+'</p>';
   if(fit&&fitShown)body+='<p class="bb-fit-line">'+L("ميل خط الملاءمة: ","Fit slope: ")
    +'<b dir="ltr">'+fmt(fit.slope)+'</b> · R² = <b dir="ltr">'+fit.r2.toFixed(3)+'</b></p>';
  }else{
   if(fit&&gi){
    var verdict=gi.grade>=90?L("أداء خرافي، قياسك مضبوط.","Outstanding, your measurement is precise.")
     :gi.grade>=75?L("شغل محترم، قراءاتك قريبة من الحقيقة.","Solid work, your readings are close to the truth.")
     :gi.grade>=60?L("قريب، بس راجع أكبر خسارة تحت وكرر.","Close, but review the largest loss below and repeat.")
     :L("راجع كتابة القراءات ووحداتها، وبعدين أعد القياس.","Check how you typed the readings and their units, then measure again.");
    body='<div class="bb-grade-head">'
     +'<div class="bb-grade-num" dir="ltr">'+gi.grade+'<span> / 100</span></div>'
     +'<p>'+verdict+'</p></div>'
     +resultCardHTML(gi)
     +finishHTML(gi)
     +'<div class="bb-result-btns">'
     +(exam?'<button type="button" class="btn" data-bb-tab="table">'+L("راجع إجاباتك","Review answers")+'</button>'
           :'<button type="button" class="btn" data-bb-repeat>'+L("كرر التجربة","Repeat bench")+'</button>')
     +'<button type="button" class="btn" data-bb-back-book>'+L("ارجع للكتاب","Back to book")+'</button>'
     +'</div>';
   }else{
    var missing=[];
    if(!setupDone)missing.push(L("الإعداد","set up"));
    if(nd<6)missing.push(L("ست قراءات مختلفة","six distinct readings"));
    if(!axisX||!axisY)missing.push(L("تعيين المحاور","axis assignment"));
    if(slopeEst==null)missing.push(L("تقدير الميل","slope estimate"));
    body='<p class="bb-extract-note">'+L("الاستخراج يفتح لما تكمل: ","Extraction opens when you complete: ")
     +missing.join(L("، ", ", "))+'.</p>'
     +'<p class="small">'+L("الهدف: استخرج ","Goal: extract ")
     +'<b>'+esc(EN()?d.extEn:d.extAr)+'</b>'+L(" من رسمك."," from your graph.")+'</p>'
     +'<label class="bb-field">'+L("الميل كما تقرأه من رسمك","Slope as you read it from your graph")
     +'<input type="number" inputmode="decimal" step="any" dir="ltr" data-bb-slope-typed value="'+(slopeTyped!=null?slopeTyped:"")+'"></label>'
     +'<label class="bb-field">'+esc(EN()?d.extEn:d.extAr)
     +'<span class="bb-field-row"><input type="number" inputmode="decimal" step="any" dir="ltr" data-bb-final-typed value="'+(finalTyped!=null?finalTyped:"")+'">'
     +'<select data-bb-unit-typed>'
     +(function(){
        var ex=extraOf(scr,d),units=[ex?ex.dunit:"",d.yu,d.xu].filter(function(u,i,a){return a.indexOf(u)===i;});
        return units.map(function(u){
         return '<option value="'+esc(u)+'"'+(unitTyped===u?" selected":"")+'>'+esc(u||L("من غير وحدة","No unit"))+'</option>';
        }).join("");
       })()+'</select></span></label>';
   }
   body+='<button type="button" id="bbExtract" class="btn primary bb-wide" '+(nd>=6&&setupDone?"":"disabled")+'>'
    +L("استخرج من الرسم","Extract from the graph")+'</button>'
    +'<div class="bb-result-host"></div>';
  }
  return '<div class="ww-scrim open" data-bb-scrim></div>'
   +'<aside class="ww-drawer open" aria-label="'+esc(title)+'">'
   +'<div class="ww-drawer-head"><b>'+title+'</b>'
   +'<button type="button" class="ww-drawer-close" data-bb-drawer-close aria-label="'+esc(L("إغلاق","Close"))+'">×</button></div>'
   +'<div class="ww-drawer-body">'
   +'<div class="bb-drawer-tabs">'
   +["table","graph","result"].map(function(id){
      return '<button type="button" class="btn sm'+(drawer===id?" on":"")+'" data-bb-tab="'+id+'">'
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
   +'<p class="ww-menu-sub bb-menu-book" dir="ltr">'+esc(meta.book)+' · '+esc(meta.author)+'</p>'
   +(exam?"":item("orbi",L("أوربي: تعليمات مرتبة خطوة خطوة","Orbi: ordered step-by-step instructions")))
   +(exam?"":item("theory",L("شرح الدرس والقانون","Lesson and law")))
   +(scr==="scr-arduino"?item("code",L("كود الاسكتش وحالة الأطراف","Sketch code and pin states")):"")
   +item("table",L("جدول القراءات","Readings table"),nd+" / "+d.set.length)
   +item("graph",L("الرسم البياني","Graph"))
   +item("result",L("الاستخراج والنتيجة","Extraction and result"),best!==null?best+" / 100":"")
   +item("rotate",L("تدوير الشاشة أفقيًا","Rotate screen to landscape"))
   +'<div class="ww-menu-ctx"><h4>'+L("العينة","Sample")+'</h4>'
   +[0,1,2].map(function(v){
      return '<button type="button" class="ww-menu-opt'+(v===variant?" on":"")+'" data-bb-var="'+v+'">'
       +'<span class="ww-menu-dot"></span>'+L("عينة ","Sample ")+String.fromCharCode(65+v)+'</button>';
     }).join("")
    +((scr==="scr-hecht"||scr==="scr-cengel"||scr==="scr-serway")
      ?'<h4>'+esc((EN()?d.xEn:d.xAr)+unitParen(d.xu))+'</h4><p class="ww-menu-sub">'
       +L("غيّر الدرجة بسحب مقبض الجهاز أو الجهاز نفسه، مفيش أزرار تعيين قيمة.","Change the setting by dragging the instrument knob or the apparatus itself; there are no set-value buttons.")
       +'</p>'
      :'<h4>'+esc((EN()?d.xEn:d.xAr)+unitParen(d.xu))+'</h4>'
   +d.set.map(function(v){
      var done=rows.some(function(r){return r.x===v;});
      return '<button type="button" class="ww-menu-opt'+(v===cur?" on":"")+'" data-bb-set="'+v+'">'
       +'<span class="ww-menu-dot"></span><span dir="ltr">'+v+'</span>'
       +(done?'<span class="ww-menu-sub">✓</span>':"")+'</button>';
     }).join(""))
   +'</div>'
   +item("back",L("رجوع لقائمة الدروس","Back to the lesson list"))
   +'</nav>';
 }
 function infoHTML(){
  if(!infoOpen||exam)return "";
  var ex=extraOf(scr,d),li=EN()?1:0;
  return '<div class="ww-info open"><div class="ww-info-scrim" data-bb-info-close></div>'
   +'<aside class="ww-info-sheet"><div class="ww-info-head"><b>'+L("شرح الدرس والقانون","Lesson and law")+'</b>'
   +'<button type="button" class="ww-drawer-close" data-bb-info-close aria-label="'+esc(L("إغلاق","Close"))+'">×</button></div>'
   +'<div class="ww-info-body">'
   +'<div class="ww-card"><h3>'+esc(EN()?d.tEn:d.tAr)+'</h3>'
   +'<p class="small" dir="ltr">'+esc(meta.book)+' · '+esc(meta.author)+'</p>'
   +(ex?'<p><b>'+L("الهدف: ","Aim: ")+'</b>'+esc(ex.aim[li])+'</p>'
        +'<p><b>'+L("الأدوات: ","Apparatus: ")+'</b>'+esc(ex.app[li])+'</p>'
     :'<p>'+L("الهدف: استخرج ","Goal: extract ")+'<b>'+esc(EN()?d.extEn:d.extAr)+'</b>'
      +L(" من قراءاتك عند ست درجات مختلفة على الأقل."," from your readings at six or more distinct settings.")+'</p>')
   +'</div>'
   +'<div class="ww-card"><h3>'+L("القانون","The law")+'</h3>'
   +'<p>'+esc(EN()?d.lawEn:d.lawAr)+'</p>'
   +'<p dir="ltr" class="bb-formula">'+esc(d.formula)+'</p></div>'
   +'<div class="ww-card"><h3>'+L("الخطوات","Steps")+'</h3>'
   +(ex?'<p>'+esc(ex.proc[li])+'</p>':"")
   +'<ol class="bb-steps">'
   +'<li>'+L("جهّز البنش: صفّر العداد، نفّذ خطوة التجهيز الخاصة بالكتاب، وأكّد الاحتياطات.","Set up: zero the instrument, do the book set-up step, and confirm precautions.")+'</li>'
   +'<li>'+L("اسحب الجهاز بإيدك على سكة الدرجات، واقرأ مؤشر المقياس المدرج واكتب القراءة بنفسك.","Drag the apparatus by hand along the setting rail, read the graduated scale, and type the reading yourself.")+'</li>'
   +'<li>'+L("سجّل عند درجات متباعدة، واحسب العمود المشتق في الجدول بإيدك.","Record at spread settings and compute the derived table column by hand.")+'</li>'
   +'<li>'+L("عيّن محاور الرسم وعنونها، قدّر الميل، وبعدين استخرج الثابت بوحدته.","Assign and title the graph axes, estimate the slope, then extract the constant with its unit.")+'</li>'
   +'</ol></div>'
   +(ex?'<div class="ww-card"><h3>'+L("احتياطات","Precautions")+'</h3><p>'+esc(ex.prec[li])+'</p></div>':"")
   +'</div></aside></div>';
 }
 function ardEditable(m){
  /* Locked sketch structure: only the set-up line and any line the
     bench setting writes into ({x}) are editable, never more than
     twelve lines, so the student changes one real line himself. */
  var ix={};
  ix[m.setupLine]=1;
  m.code.forEach(function(l,i){if(l.indexOf("{x}")>=0)ix[i]=1;});
  return ix;
 }
 function ardPinHTML(kind,m){
  var on=secondDone,hi=Math.floor(phase)%2===0;
  function chip(label,state,cls){
   return '<span class="bb-pin '+cls+'" dir="ltr"><b>'+esc(label)+'</b> '+esc(state)+'</span>';
  }
  function bar(label,pct,val){
   pct=clamp(pct,0,100);
   return '<div class="bb-pwm"><span dir="ltr">'+esc(label)+'</span>'
    +'<span class="bb-pwm-track"><span class="bb-pwm-fill" style="width:'+pct.toFixed(0)+'%"></span></span>'
    +'<b dir="ltr">'+esc(val)+'</b></div>';
  }
  var h='<div class="bb-pins" aria-label="'+esc(L("حالة الأطراف","Pin states"))+'">';
  if(!on)h+=chip(m.pin,"FAULT","bad");
  else if(kind==="blink")h+=chip("D13",hi?"HIGH":"LOW",hi?"high":"low");
  else if(kind==="button")h+=chip("D2","LOW · pressed","low")+chip("5V","HIGH","high");
  else if(kind==="interrupt")h+=chip("D2 · INT0",hi?"HIGH":"FALLING","high");
  else if(kind==="pwmled"||kind==="freearduino")
   h+=bar(kind==="freearduino"?"D9 PWM duty":"D9 PWM duty",cur/255*100,Math.round(cur/255*100)+"% · "+cur+"/255");
  else if(kind==="robot")
   h+=bar("D5 left PWM",clamp(50-cur/2,0,100),Math.round(clamp(50-cur/2,0,100))+"%")
     +bar("D6 right PWM",clamp(50+cur/2,0,100),Math.round(clamp(50+cur/2,0,100))+"%");
  else if(kind==="linefollow")
   h+=bar("Correction PWM",Math.abs(displayed())/255*100,Math.round(displayed())+" counts");
  else if(kind==="servo")
   h+=bar("D9 pulse",(cur-1000)/10,cur+" µs · "+fmt(displayed())+"°");
  else if(kind==="board"||kind==="pot"||kind==="ldr")
   h+=bar(m.pin+" ADC",displayed()/1023*100,Math.round(displayed())+" / 1023");
  else if(kind==="ultrasonic")h+=chip("Trig D7",hi?"HIGH":"LOW",hi?"high":"low")+chip("Echo D8",hi?"LOW":"HIGH",hi?"low":"high");
  else if(kind==="serial"||kind==="baud")h+=chip("TX",hi?"HIGH":"LOW",hi?"high":"low")+chip("9600 baud","8N1","high");
  else if(kind==="i2c")h+=chip("SDA",hi?"HIGH":"LOW",hi?"high":"low")+chip("SCL",cur+" kHz","high");
  else h+=chip(m.pin,on?"READY":"FAULT",on?"high":"bad");
  return h+'</div>';
 }

 /* Free-world component tray (2026-12-16): slots show the mounted
    component, the tray mounts by tap. No dropdown building. */
 function freeTray(attr,opts,names,slotNames,state){
  var h='<div class="bb-build-slots">'+Object.keys(opts).map(function(k){
    return '<span class="bb-build-slot filled">'+esc(slotNames[k])+': '
     +esc(names[state[k]]||state[k])+'</span>';}).join("")+'</div>';
  Object.keys(opts).forEach(function(k){
   h+='<div class="bb-build"><b>'+esc(slotNames[k])+'</b><div class="bb-build-tray">'
    +opts[k].map(function(v){
       return '<button type="button" data-'+attr+'="'+k+'" data-val="'+v+'"'
        +(state[k]===v?' aria-pressed="true" style="border-color:#ffd166"':' aria-pressed="false"')
        +'>'+esc(names[v]||v)+'</button>';}).join("")
    +'</div></div>';
  });
  return h;
 }
 function ardFreeHTML(){
  var opts={
   led:["D13","D12","D9","A0"],servo:["D10","D11","D9","D13"],
   motor:["D9","D5","D13","D10"],buzzer:["off","D8","D7","D9","D10"]};
  var names={led:L("LED بمقاومة 220 أوم","LED + 220 ohm"),servo:L("سيرفو","Servo"),
   motor:L("محرك عبر سائق","Motor via driver"),buzzer:L("بازر (اختياري)","Buzzer (optional)")};
  var h='<div class="bb-ard-free"><h4>'+L("العالم الحر: وصّل على خريطة الأطراف","Free world: wire to the pin map")+'</h4>'
   +'<p class="small" dir="ltr">LED D12/D13 · Servo D10/D11 · Motor driver D5/D9 · Buzzer D7/D8/off</p>';
  h+=freeTray("bb-ard-free",opts,{},names,ardFree);
  h+='<button type="button" class="btn primary bb-wide" data-bb-ard-free-check>'
   +L("افحص التوصيل وشغّل الطاقة","Check wiring and apply power")+'</button>';
  if(ardFreeMsg)h+='<p class="bb-ard-msg '+ardFreeKind+'" role="status">'+esc(ardFreeMsg)+'</p>';
  return h+'</div>';
 }
 function hechtFreeHTML(){
  var opts={
   s1:["empty","polarizer","lens","grating","mirror","detector"],
   s2:["grating","empty","polarizer","lens","mirror","detector"],
   s3:["screen","detector","empty","grating","mirror"]};
  var names={empty:L("خانة فاضية","Empty slot"),polarizer:L("مستقطب","Polarizer"),
   lens:L("عدسة مجمعة","Collimating lens"),grating:L("محزوز حيود","Diffraction grating"),
   mirror:L("مرآة","Mirror"),detector:L("كاشف","Detector"),screen:L("شاشة","Screen")};
  var slotNames={s1:L("خانة ١ قبل المحزوز","Slot 1, before grating"),
   s2:L("خانة ٢ موضع المحزوز","Slot 2, grating position"),
   s3:L("خانة ٣ موضع الشاشة","Slot 3, screen position")};
  var h='<div class="bb-ard-free"><h4>'+L("العالم الحر: ابنِ على سكة البصريات","Free world: build on the optics rail")+'</h4>'
   +'<p class="small">'+L("النطاق المعلن: خانة ١ فاضية أو مستقطب أو عدسة، خانة ٢ محزوز، خانة ٣ شاشة أو كاشف. أي بناء تاني بيترفض بصوت واضح.",
     "Published domain: slot 1 empty, polarizer or lens; slot 2 grating; slot 3 screen or detector. Anything else is refused visibly.")+'</p>';
  h+=freeTray("bb-hecht-free",opts,names,slotNames,hechtFree);
  h+='<button type="button" class="btn primary bb-wide" data-bb-hecht-free-check>'
   +L("افحص البناء وشغّل الشعاع","Check the build and fire the beam")+'</button>';
  if(hechtFreeMsg)h+='<p class="bb-ard-msg '+hechtFreeKind+'" role="status">'+esc(hechtFreeMsg)+'</p>';
  return h+'</div>';
 }
 function cengelFreeHTML(){
  var opts={
   s1:["hot","condenser","empty","vent"],
   s2:["turbine","piston","nozzle","throttle","compressor","empty"],
   s3:["condenser","hot","empty","vent"]};
  var names={hot:L("خزان ساخن","Hot reservoir"),condenser:L("مكثف وخزان بارد","Condenser and cold reservoir"),
   empty:L("خانة فاضية","Empty slot"),vent:L("فتحة تنفيس مفتوحة","Open vent"),
   turbine:L("توربين","Turbine"),piston:L("مكبس وأسطوانة","Piston and cylinder"),
   nozzle:L("فوهة","Nozzle"),throttle:L("صمام خنق","Throttling valve"),
   compressor:L("ضاغط","Compressor")};
  var slotNames={s1:L("خانة ١ إضافة الحرارة","Slot 1, heat addition"),
   s2:L("خانة ٢ جهاز التمدد","Slot 2, expansion device"),
   s3:L("خانة ٣ رفض الحرارة","Slot 3, heat rejection")};
  var h='<div class="bb-ard-free"><h4>'+L("العالم الحر: ابنِ المحطة الحرارية","Free world: build the thermal plant")+'</h4>'
   +'<p class="small">'+L("النطاق المعلن: خانة ١ خزان ساخن، خانة ٢ توربين أو مكبس أو فوهة، خانة ٣ مكثف وخزان بارد عند 300 K. أي بناء تاني بيترفض بصوت واضح.",
     "Published domain: slot 1 hot reservoir; slot 2 turbine, piston or nozzle; slot 3 condenser and cold reservoir at 300 K. Anything else is refused visibly.")+'</p>';
  h+=freeTray("bb-cengel-free",opts,names,slotNames,cengelFree);
  h+='<button type="button" class="btn primary bb-wide" data-bb-cengel-free-check>'
   +L("افحص البناء وشغّل المحطة","Check the build and run the plant")+'</button>';
  if(cengelFreeMsg)h+='<p class="bb-ard-msg '+cengelFreeKind+'" role="status">'+esc(cengelFreeMsg)+'</p>';
  return h+'</div>';
 }
 function serwayFreeHTML(){
  var opts={
   s1:["mass","spring","motor","empty","sensor"],
   s2:["glider","block","flywheel","empty","mass"],
   s3:["photogate","force","encoder","empty","motor"]};
  var names={mass:L("كتلة معلقة","Hanging mass"),spring:L("زنبرك دفع","Drive spring"),
   motor:L("محرك دفع","Drive motor"),empty:L("خانة فاضية","Empty slot"),
   sensor:L("حساس قوة","Force sensor"),glider:L("عربة مسار هواء","Air-track glider"),
   block:L("كتلة احتكاك","Friction block"),flywheel:L("عجلة طيارة","Flywheel"),
   photogate:L("بوابات ضوئية","Photogates"),force:L("حساس قوة","Force sensor"),
   encoder:L("مشفر دوران","Rotary encoder")};
  var slotNames={s1:L("خانة ١ الدفع","Slot 1, drive"),
   s2:L("خانة ٢ الحمل المتحرك","Slot 2, moving load"),
   s3:L("خانة ٣ الحساس","Slot 3, sensor")};
  var h='<div class="bb-ard-free"><h4>'+L("العالم الحر: ابنِ منضدة الميكانيكا","Free world: build the mechanics bench")+'</h4>'
   +'<p class="small">'+L("النطاق المعلن: خانة ١ كتلة معلقة أو زنبرك أو محرك، خانة ٢ عربة أو كتلة احتكاك أو عجلة طيارة، خانة ٣ بوابات ضوئية أو حساس قوة للعربة والكتلة ومشفر للعجلة الطيارة. أي بناء تاني بيترفض بصوت واضح.",
     "Published domain: slot 1 hanging mass, spring or motor; slot 2 glider, friction block or flywheel; slot 3 photogates or force sensor for glider and block, encoder for the flywheel. Anything else is refused visibly.")+'</p>';
  h+=freeTray("bb-serway-free",opts,names,slotNames,serwayFree);
  h+='<button type="button" class="btn primary bb-wide" data-bb-serway-free-check>'
   +L("افحص البناء وشغّل المنضدة","Check the build and run the bench")+'</button>';
  if(serwayFreeMsg)h+='<p class="bb-ard-msg '+serwayFreeKind+'" role="status">'+esc(serwayFreeMsg)+'</p>';
  return h+'</div>';
 }
 function codeHTML(){
  if(!codeOpen)return "";
  if(scr==="scr-serway"&&isFreeBench){
   return '<div class="ww-info open"><div class="ww-info-scrim" data-bb-code-close></div>'
    +'<aside class="ww-info-sheet"><div class="ww-info-head"><b>'+L("خانات منضدة الميكانيكا","Mechanics bench slots")+'</b>'
    +'<button type="button" class="ww-drawer-close" data-bb-code-close aria-label="'+esc(L("إغلاق","Close"))+'">×</button></div>'
    +'<div class="ww-info-body"><div class="ww-card">'+serwayFreeHTML()+'</div></div></aside></div>';
  }
  if(scr==="scr-cengel"&&unit>=9){
   return '<div class="ww-info open"><div class="ww-info-scrim" data-bb-code-close></div>'
    +'<aside class="ww-info-sheet"><div class="ww-info-head"><b>'+L("خانات المحطة الحرارية","Thermal plant slots")+'</b>'
    +'<button type="button" class="ww-drawer-close" data-bb-code-close aria-label="'+esc(L("إغلاق","Close"))+'">×</button></div>'
    +'<div class="ww-info-body"><div class="ww-card">'+cengelFreeHTML()+'</div></div></aside></div>';
  }
  if(scr==="scr-hecht"&&unit>=9){
   return '<div class="ww-info open"><div class="ww-info-scrim" data-bb-code-close></div>'
    +'<aside class="ww-info-sheet"><div class="ww-info-head"><b>'+L("خانات سكة البصريات","Optics rail slots")+'</b>'
    +'<button type="button" class="ww-drawer-close" data-bb-code-close aria-label="'+esc(L("إغلاق","Close"))+'">×</button></div>'
    +'<div class="ww-info-body"><div class="ww-card">'+hechtFreeHTML()+'</div></div></aside></div>';
  }
  if(scr!=="scr-arduino")return "";
  var m=ardMeta(d),kind=kindOf(scr,d),ed=ardEditable(m);
  var orig=m.code.map(function(l){return l.replace(/\{x\}/g,Math.round(cur));});
  var loopStart=Math.min(orig.length-1,m.setupLine+2);
  var active=!secondDone?m.setupLine:loopStart+(Math.floor(phase*2)%Math.max(1,orig.length-loopStart));
  var serialKind=["board","pot","ldr","serial","baud","rssi","interrupt"].indexOf(kind)>=0;
  var serVal=fmt(displayed())+" "+d.yu;
  return '<div class="ww-info open"><div class="ww-info-scrim" data-bb-code-close></div>'
   +'<aside class="ww-info-sheet"><div class="ww-info-head"><b>'+L("كود الاسكتش وحالة الأطراف","Sketch code and pin states")+'</b>'
   +'<button type="button" class="ww-drawer-close" data-bb-code-close aria-label="'+esc(L("إغلاق","Close"))+'">×</button></div>'
   +'<div class="ww-info-body"><div class="ww-card">'
   +'<p><b dir="ltr">'+esc(m.pin)+'</b> · '+esc(EN()?d.tEn:d.tAr)+'</p>'
   +ardPinHTML(kind,m)
   +'<div class="bb-code" dir="ltr">'+orig.map(function(l,i){
      var val=ardEdit[i]!=null?ardEdit[i]:l;
      if(ed[i])return '<label class="bb-code-line editable'+(i===active?" bb-code-on":"")+'">'
       +'<span class="bb-code-no">'+(i+1)+'</span>'
       +'<input data-bb-ard-line="'+i+'" value="'+esc(val)+'" spellcheck="false" autocomplete="off" aria-label="'
       +esc(L("سطر قابل للتحرير","Editable line"))+' '+(i+1)+'">'
       +'<span class="bb-code-tag">'+esc(L("قابل للتحرير","editable"))+'</span></label>';
      return '<span class="bb-code-line'+(i===active?" bb-code-on":"")+'">'
       +'<span class="bb-code-no">'+(i+1)+'</span><span class="bb-code-txt">'+esc(l)+'</span></span>';
     }).join("")+'</div>'
   +'<p class="small">'+L("بنية الاسكتش مقفولة والسطور القابلة للتحرير معلّمة. غيّر رقم الطرف في سطر التجهيز، ارفع الكود، شوف العرض على القراءة وحالة الطرف، وبعدين صلّحه وارفعه تاني. ده شرط قبل القياس.",
      "The sketch structure is locked and editable lines are marked. Change the pin number in the set-up line, upload, watch the symptom on the reading and pin state, then fix it and upload again. This is required before measuring.")+'</p>'
   +(ardMsg?'<p class="bb-ard-msg '+ardMsgKind+'" role="status">'+esc(ardMsg)+'</p>':"")
   +'<div class="bb-ard-btns">'
   +'<button type="button" class="btn primary" data-bb-ard-upload>'+L("ارفع الكود (Upload)","Upload sketch")+'</button>'
   +'<button type="button" class="btn" data-bb-ard-reset>'+L("رجّع السطور الأصلية","Restore original lines")+'</button></div>'
   +(serialKind
     ?'<h4>'+L("شاشة السيريال: اقرأها بعينك واكتب القراءة بنفسك","Serial monitor: read it by eye and type the reading yourself")+'</h4>'
      +'<div class="bb-serial" dir="ltr">'
      +(secondDone
        ?'<span>'+esc(serVal)+'</span><span>'+esc(serVal)+'</span><span>'+esc(serVal)+'</span>'
        :'<span class="bad">-- no valid frame: check wiring / pin in code --</span>')
      +'</div>':"")
   +(kind==="freearduino"?ardFreeHTML():"")
   +'<p>'+(secondDone
      ?L("التجهيز صح: الكود بيتنفذ على التوصيلة اللي قدامك، والسطر المضيء هو اللي شغال دلوقتي.","Set-up is correct: the sketch runs against the wiring in front of you, and the lit line is executing now.")
      :esc(EN()?m.faultEn:m.faultAr)+L(". صلّح خطوة التجهيز وشوف القراءة تتغير.",". Fix the set-up step and watch the reading change."))
   +'</p>'
   +'</div></div></aside></div>';
 }
 function orbiHTML(){
  if(!orbiOpen||exam)return "";
  var ex=extraOf(scr,d),li=EN()?1:0;
  var st=orbiStep();
  function step(n,title,body,done){
   return '<li class="bb-orbi-step'+(done?" done":"")+'"><span class="bb-orbi-n">'+(done?"✓":n)+'</span>'
    +'<span><b>'+title+'</b><br><span>'+body+'</span></span></li>';
  }
  var nd=distinctCount();
  return '<div class="ww-orbi-panel open" role="dialog" aria-label="'+esc(L("أوربي: تعليمات التجربة","Orbi: experiment instructions"))+'">'
   +'<div class="bb-orbi-head">'
   +'<img src="assets/orbi-fab.webp" alt="" width="44" height="44">'
   +'<div><b>'+L("أوربي معاك في التجربة","Orbi is with you in this experiment")+'</b>'
   +'<p>'+esc(EN()?d.tEn:d.tAr)+'</p></div>'
   +'<button type="button" class="ww-drawer-close" data-bb-orbi-close aria-label="'+esc(L("إغلاق","Close"))+'">×</button></div>'
   +'<div class="bb-orbi-body">'
   +'<p class="bb-orbi-now"><b>'+L("إنت واقف فين دلوقتي: ","Where you are now: ")+'</b>'+st.t+'</p>'
   +'<ol class="bb-orbi-list">'
   +step(1,esc(EN()?bbZero(scr,d).actEn:bbZero(scr,d).actAr),
     scr==="scr-arduino"?L("قبل الطاقة، وبعدها خطوة تجهيز التجربة.","Before power, then this bench's set-up step.")
       :L("من زر التجهيز، قبل أي قراءة.","From the set-up switch, before any reading."),zeroDone)
   +step(2,esc(EN()?bbSecond(scr,d).en:bbSecond(scr,d).ar),
     scr==="scr-arduino"?esc(EN()?ardMeta(d).faultEn:ardMeta(d).faultAr)+"."
       :scr==="scr-serway"?esc(EN()?serwayMeta(d).fault[1]:serwayMeta(d).fault[0]):scr==="scr-hecht"?esc(EN()?hechtMeta(d).fault[1]:hechtMeta(d).fault[0])+"."
       :scr==="scr-cengel"?esc(EN()?cengelMeta(d).fault[1]:cengelMeta(d).fault[0])+"."
       :L("خطوة تجهيز الكتاب، وأثر غيابها باين على العداد.","The book set-up step; its absence shows on the instrument."),secondDone)
   +step(3,L("أكّد الاحتياطات","Confirm precautions"),esc(ex?ex.prec[li]:L("قبل القياس، مش بعده.","Before measuring, not after.")),precDone)
   +step(4,L("أول قياس بإيدك","First measurement by hand"),
     scr==="scr-arduino"?esc(EN()?ardMeta(d).measEn:ardMeta(d).measAr)
       :scr==="scr-serway"?esc(EN()?serwayMeta(d).meas[1]:serwayMeta(d).meas[0]):scr==="scr-hecht"?esc(EN()?hechtMeta(d).meas[1]:hechtMeta(d).meas[0])
       :scr==="scr-cengel"?esc(EN()?cengelMeta(d).meas[1]:cengelMeta(d).meas[0])
       :L("اسحب الجهاز على السكة، اقرأ المقياس، واكتب قراءتك. مفيش رقم جاهز يتنسخ.","Drag the apparatus along the rail, read the scale, and type your reading. No ready number to copy."),nd>0)
   +step(5,L("كمّل درجات متباعدة","Complete spread settings"),L("ست درجات مختلفة على الأقل، وكلها لدرجات تغطية كاملة.","At least six distinct settings, all of them for full coverage marks."),nd>=6)
   +step(6,L("الجدول والعمود المشتق","Table and derived column"),L("احسب أول ٣ صفوف بإيدك، وبعدها طبّق على الباقي.","Compute the first 3 rows by hand, then apply to the rest."),derivedApplied||Object.keys(derivedOk).length>=3)
   +step(7,L("الرسم والمحاور","Graph and axes"),L("عيّن المحورين وعنونهم بالوحدات.","Assign both axes and title them with units."),!!(axisX&&axisY&&titlesOk))
   +step(8,L("تقدير الميل","Slope estimate"),L("من نقطتين على رسمك، قبل ما تشوف الملاءمة.","From two points on your graph, before seeing the fit."),slopeEst!=null)
   +step(9,L("الاستخراج","Extraction"),L("الميل والثابت بوحداتهم، من رسمك انت.","Slope and constant with units, from your own graph."),!!fit)
   +step(10,L("الإنهاء","Finish"),L("استنتاج واحتياطات وسؤال نقل، وبعدها الدرجة.","Conclusion, precautions and transfer, then the grade."),finished)
   +'</ol>'
   +'<p><b>'+L("القانون: ","The law: ")+'</b>'+esc(EN()?d.lawEn:d.lawAr)
   +' <span dir="ltr" class="bb-formula-inline">'+esc(d.formula)+'</span></p>'
   +'</div>'
   +'<button type="button" class="btn primary bb-wide" data-bb-orbi-ask>'
   +L("اسأل أوربي عن التجربة دي","Ask Orbi about this experiment")+'</button></div>';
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
   +'<p class="small">'+L("تغيير العينة بيبدأ جدول جديد بقيمة مخفية مختلفة.",
      "Changing the sample starts a new table with a different hidden value.")+'</p></div>';
 }
 function keypadHTML(){
  if(!kpOpen)return "";
  var keys=["7","8","9","4","5","6","1","2","3",".","0","⌫"];
  var lc=leastOf(d,kpSnap!=null?kpSnap:displayed());
  return '<div class="ww-keypad open"><div class="ww-kp-card" role="dialog" aria-modal="true">'
   +'<h3>'+L("اكتب قراءة العداد بنفسك","Type the instrument reading yourself")+'</h3>'
   +'<p class="ww-kp-hint">'+esc(EN()?d.yEn:d.yAr)+' · '+esc(EN()?d.xEn:d.xAr)
   +' = <span dir="ltr">'+cur+' '+esc(d.xu)+'</span><br>'
   +L("اقرأ موضع المؤشر على المقياس المدرج، أصغر تدريج ","Read the needle position on the graduated scale; least count ")
   +'<span dir="ltr">'+lc.toFixed(decimalsOf(d,kpSnap!=null?kpSnap:displayed()))+' '+esc(d.yu)+'</span></p>'
   +'<div class="bb-scale-strip bb-kp-scale" dir="ltr"><svg viewBox="0 0 720 112" role="img">'
     +scaleReadout(15,0,EN()?d.yEn:d.yAr,kpSnap!=null?kpSnap:displayed(),d.yu,"kp",d.dec,690)+'</svg></div>'
   +'<div class="ww-kp-disp"><span dir="ltr">'+(kpVal||"-")+'</span><span class="ww-kp-unit">'+esc(d.yu)+'</span></div>'
   +'<div class="ww-kp-grid">'
   +keys.map(function(k){return '<button type="button" data-bb-key="'+k+'">'+k+'</button>';}).join("")
   +'<button type="button" class="ww-kp-sign" data-bb-key="-">− / +</button></div>'
   +'<div class="ww-kp-actions"><button type="button" class="ww-kp-cancel" data-bb-kp-cancel>'
   +L("إلغاء","Cancel")+'</button>'
   +'<button type="button" class="ww-kp-enter" data-bb-kp-enter>'+L("سجّل القراءة","Record reading")+'</button></div>'
   +'</div></div>';
 }
 function rotateHTML(){
  return '<div class="ww-rotate bb-rotate" role="dialog" aria-label="'+esc(L("ورشة أفقية","Landscape workspace"))+'">'
   +'<h3>'+L("الورشة أوسع أفقيًا","Wider in landscape")+'</h3>'
   +'<p>'+esc(rotateMsg||L("الجهاز والمقياس وأدوات التحكم يظهرون معًا. تقدر تكمل عموديًا برضه.","Apparatus, scale and controls fit together. You can also continue in portrait."))+'</p>'
   +'<div class="ww-rotate-btns"><button type="button" class="ww-rotate-go" data-bb-rotate>'+L("دوّر الشاشة","Rotate")+'</button>'
   +'<button type="button" class="ww-rotate-stay" data-bb-rotate-stay>'+L("كمّل عموديًا","Continue portrait")+'</button></div></div>';
 }
 function rotateLandscape(){
  var done=function(ok){
   if(ok){rotateDismissed=true;rotateMsg="";render();}
   else{
    rotateMsg=L("المتصفح منع القفل التلقائي. أدر هاتفك أفقيًا بنفسك، أو كمّل عموديًا والورشة شغالة.",
      "The browser blocked auto-rotation. Turn your phone sideways yourself, or continue in portrait; the workspace still works.");
    render();
   }
  };
  var lock=function(){
   try{
    var pr=screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape");
    if(pr&&pr.then)pr.then(function(){bbOrient.locked=true;done(true);},function(){done(false);});
    else done(false);
   }catch(e){done(false);}
  };
  try{
   if(overlay.requestFullscreen&&!document.fullscreenElement){
    var fp=overlay.requestFullscreen();bbOrient.fs=true;
    if(fp&&fp.then)fp.then(lock,function(){done(false);});else lock();
   }else lock();
  }catch(e){done(false);}
 }
 function ctlHTML(){
  var ix=d.set.indexOf(cur);
  var pct=d.set.length>1?ix/(d.set.length-1):0.5;
  var ang=-135+pct*270;
  /* Hand manipulation of the instrument control itself: a rotary
     bench knob the student turns by dragging, with detent ticks for
     the legal settings. No slider sets a physical quantity. */
  return '<div class="ww-ctlbar bb-ctlbar">'
   +'<div class="bb-ctl-head"><b>'+esc((EN()?d.xEn:d.xAr)+unitParen(d.xu))+'</b>'
   +'<span dir="ltr" class="bb-ctl-val">'+cur+'</span>'
   +'<span class="bb-ctl-drag-hint">'+L("دوّر مقبض الجهاز بإيدك أو اسحب الجهاز نفسه","Turn the instrument knob by hand, or drag the apparatus itself")+'</span></div>'
   +'<div class="bb-knob-row">'
   +'<div class="bb-rail bb-knob" data-bb-rail role="slider" tabindex="0" aria-label="'+esc((EN()?d.xEn:d.xAr))+'" aria-valuemin="'+d.set[0]+'" aria-valuemax="'+d.set[d.set.length-1]+'" aria-valuenow="'+cur+'">'
   +d.set.map(function(v,i){
      var done=rows.some(function(r){return r.x===v;});
      var a=(-135+(d.set.length>1?i/(d.set.length-1):0.5)*270)*Math.PI/180;
      var tx=50+44*Math.sin(a),ty=50-44*Math.cos(a);
      return '<span class="bb-knob-detent'+(done?" done":"")+(v===cur?" now":"")+'" style="left:'+tx.toFixed(1)+'%;top:'+ty.toFixed(1)+'%"></span>';
     }).join("")
   +'<span class="bb-knob-dial" style="transform:rotate('+ang.toFixed(0)+'deg)"><span class="bb-knob-pointer"></span></span>'
   +'</div>'
   +'<div class="bb-knob-side"><span dir="ltr" class="bb-knob-min">'+d.set[0]+'</span>'
   +'<span class="bb-knob-turn">'+L("لفّ المقبض","Turn knob")+'</span>'
   +'<span dir="ltr" class="bb-knob-max">'+d.set[d.set.length-1]+'</span></div>'
   +'</div>'
   +'<div class="bb-ctl-tools">'
   +'<button type="button" data-bb-setup="zero" aria-pressed="'+zeroDone+'" class="'+(zeroDone?"on":"")+'">'+esc(EN()?bbZero(scr,d).doneEn:bbZero(scr,d).doneAr)+(zeroDone?" ✓":"")+'</button>'
   +'<button type="button" data-bb-setup="second" aria-pressed="'+secondDone+'" class="'+(secondDone?"on":"")+'">'
   +esc(EN()?bbSecond(scr,d).doneEn:bbSecond(scr,d).doneAr)+(secondDone?" ✓":"")+'</button>'
   +'<button type="button" data-bb-mag aria-pressed="'+magOn+'" class="'+(magOn?"on":"")+'">'+L("عدسة المقياس","Scale lens")+'</button>'
   +'<span class="bb-zoom"><button type="button" data-bb-zoom="in" aria-label="'+L("تكبير الجهاز","Zoom in")+'">+</button>'
   +'<button type="button" data-bb-zoom="out" aria-label="'+L("تصغير","Zoom out")+'">−</button>'
   +'<button type="button" data-bb-zoom="reset" aria-label="'+L("إعادة الحجم","Reset zoom")+'">⟲</button></span>'
   +'</div></div>';
 }
 function render(){
  if(overlay!==myOverlay)return;
  var nd=distinctCount(),step=stageIndex();
  var hud='<header class="ww-hud">'
   +'<button type="button" class="ww-exit" id="bbClose">'+ICON.exit+'<span>'+L("خروج","Exit")+'</span></button>'
   +'<div class="ww-title">'+esc(EN()?d.tEn:d.tAr)
   +'<small class="bb-hud-book" dir="ltr">'+esc(meta.book)+'</small></div>'
   +(mode==="bench"?'<button type="button" class="ww-step" data-bb-info>'+FLOW[step][EN()?1:0]+'</button>'
   +'<div class="ww-flow" aria-label="'+esc(L("مراحل التجربة","Experiment stages"))+'">'
   +FLOW.map(function(fl,i){
      return '<div class="ww-flow-step'+(i<step?" done":i===step?" now":"")+'" title="'+esc(fl[EN()?1:0])+'">'
       +'<span class="ww-flow-dot"></span><span class="ww-flow-lab">'+esc(fl[EN()?1:0])+'</span></div>';
     }).join("")+'</div>'
   +'<span class="ww-prog" data-bb-prog role="button" tabindex="0" dir="ltr">'+nd+' / '+d.set.length
   +(best!==null?' · '+best+' / 100':"")+'</span>'
   +(exam?'<span class="bb-exam-chip">'+L("امتحان","Exam")+'</span>':"")
   +'<button type="button" class="ww-burger'+(menuOpen?" on":"")+'" data-bb-burger aria-label="'
   +esc(L("قائمة التجربة","Experiment menu"))+'">'+ICON.burger+'</button>':"")
   +'</header>';
  if(mode==="entry"){
   overlay.innerHTML=hud+'<main class="ww-main bb-entry-main">'+entryHTML()+'</main>'
    +'<div class="ww-toast'+(toastMsg?" show "+toastKind:"")+'" role="status">'+esc(toastMsg)+'</div>';
   var mini=overlay.querySelector("#bbEntryScene");
   if(mini)mini.innerHTML=sceneSVG(scr,d,cur,trueY(d,cur,variant),phase,{ready:true});
   wire();return;
  }
  if(scr==="scr-hecht"&&unit>=9)d._free=hechtFree;
  if(scr==="scr-cengel"&&unit>=9)d._free=cengelFree;
  if(scr==="scr-serway"&&isFreeBench)d._free=serwayFree;
  overlay.innerHTML=hud
   +'<main class="ww-main"><section class="ww-centre">'
   +rotateHTML()
   +'<div class="ww-scene'+(magOn?" bb-mag-on":"")+'" id="bbScene" style="touch-action:none;cursor:ew-resize" title="'
   +esc(L("اسحب الجهاز يمين وشمال لتغيير الدرجة","Drag the apparatus left or right to change the setting"))+'"></div>'
   /* Scale strip for EVERY book, Floyd and Arduino included: when
      the 3D apparatus covers the scene, this strip is the student's
      instrument; without it their reading vanished under the 3D
      layer and recording was impossible (tour 2026-12-16). */
   +'<div class="bb-scale-strip" dir="ltr"><svg viewBox="0 0 720 112" role="img" aria-label="'
     +esc(L("مقياس العداد","Instrument scale"))+'">'
     +scaleReadout(15,0,EN()?d.yEn:d.yAr,displayed(),d.yu,scr+"-"+d.u+"-"+d.l+"-"+cur,d.dec,690)
     +'</svg></div>'
   +'<div class="bb-sig-wrap'+(sigOpen?" open":"")+'">'
   +'<button type="button" class="bb-sig-toggle" data-bb-sig aria-expanded="'+sigOpen+'">'
   +L("آلية الكتاب","Book mechanism")+(sigOpen?" ▾":" ▸")+'</button>'
   +(sigOpen?'<div class="bb-sig" id="bbSig"></div>':"")
   +'</div>'
   +setupHTML()
   +ctlHTML()
   +'</section></main>'
   +orbiBarHTML()
   +'<nav class="ww-dockbar"><div class="ww-recrow">'
   +'<button type="button" class="btn amber" data-bb-record '+(setupDone?"":"disabled")+'>'
   +(setupDone?L("سجّل قراءة العداد","Record the reading"):L("جهّز البنش الأول","Set up the bench first"))+'</button>'
   +(nd>=6&&!fit?'<button type="button" class="btn primary" data-bb-extract-now>'
      +L("استخرج النتيجة","Extract the result")+'</button>':"")
   +'</div><div class="ww-tools">'
   +toolBtn("sample",ICON.sample,L("العينة","Sample"),String.fromCharCode(65+variant))
   +toolBtn("table",ICON.table,L("الجدول","Table"),nd?String(nd):"")
   +toolBtn("graph",ICON.graph,L("الرسم","Graph"),"")
   +toolBtn("result",ICON.result,L("النتيجة","Result"),best!==null?String(best):"")
   +(scr==="scr-arduino"?toolBtn("code",ICON.theory,L("الكود","Code"),"")
     :scr==="scr-hecht"&&unit>=9?toolBtn("code",ICON.theory,L("خانات السكة","Rail slots"),"")
     :scr==="scr-cengel"&&unit>=9?toolBtn("code",ICON.theory,L("خانات المحطة","Plant slots"),"")
     :scr==="scr-serway"&&isFreeBench?toolBtn("code",ICON.theory,L("خانات المنضدة","Bench slots"),""):"")
   +(exam?"":toolBtn("theory",ICON.theory,L("الشرح","Theory"),""))
   +(exam?"":toolBtn("orbi",'<img class="ww-orbi-img" src="assets/orbi-fab.webp" alt="">',L("أوربي","Orbi"),""))
   +'</div></nav>'
   +drawerHTML()+menuHTML()+infoHTML()+codeHTML()+sampleHTML()+orbiHTML()+keypadHTML()
   +'<div class="ww-toast'+(toastMsg?" show "+toastKind:"")+'" role="status">'+esc(toastMsg)+'</div>';
  var host=overlay.querySelector("#bbScene");
  if(host){
   host.innerHTML=sceneSVG(scr,d,cur,displayed(),phase,{ready:secondDone});
   var svg=host.querySelector("svg");
   if(svg&&zoom!==1)svg.style.transform="scale("+zoom+")";
  }
  var sig=overlay.querySelector("#bbSig");
  if(sig&&sigOpen)sig.innerHTML=bbSignature(scr,d,cur,displayed(),phase,rows);
  var dock=overlay.querySelector(".ww-dockbar");
  if(dock)overlay.style.setProperty("--ww-dock-h",dock.offsetHeight+"px");
  if(hintLevel>=2){
   var st=orbiStep();
   var target=st.key==="zero"||st.key==="second"||st.key==="prec"
     ?overlay.querySelector(".bb-setup")
     :st.key==="first"||st.key==="bins"?overlay.querySelector(".bb-rail")
     :overlay.querySelector(".ww-dockbar");
   if(target)target.classList.add("bb-hint-pulse");
  }
  wire();
 }
 function toast(msg,kind){
  toastMsg=msg;toastKind=kind||"";
  render();
  setTimeout(function(){if(overlay&&toastMsg===msg){toastMsg="";render();}},4200);
 }
 function setSetting(v){
  if(+v===cur){menuOpen=false;return;}
  cur=+v;menuOpen=false;readSeed++;dispCache=null;render();
 }
 function recordValue(v,str){
  rows=rows.filter(function(r){return r.x!==cur;});
  rows.push({x:cur,y:v,disp:kpSnap,str:str});
  rows.sort(function(a,b){return a.x-b.x;});
  fit=null;finished=false;resumedDone=false;readSeed++;dispCache=null;persist();
  var nd=distinctCount();
  if(nd>=d.set.length){drawer="result";toast(L("سجلت الدرجات كلها. راجع الجدول والرسم وبعدين استخرج.","Every setting recorded. Check table and graph, then extract."),"good");}
  else if(nd>=6){toast(L("كملت ست درجات والاستخراج قرب يفتح. كمّل الجدول والرسم.","Six settings complete. Finish the table and graph stages."),"good");}
  else toast(L("سجلت قراءتك عند الدرجة ","Recorded your reading at setting ")+cur
    +L(". فاضل ",". Remaining ")+(6-nd)+L(" درجات للحد الأدنى."," settings to the minimum."),"good");
 }
 function doExtract(){
  if(distinctCount()<6||!setupDone)return;
  var st=overlay.querySelector("[data-bb-slope-typed]");
  if(st&&st.value!=="")slopeTyped=parseFloat(st.value);
  var ft=overlay.querySelector("[data-bb-final-typed]");
  if(ft&&ft.value!=="")finalTyped=parseFloat(ft.value);
  var ut=overlay.querySelector("[data-bb-unit-typed]");
  if(ut)unitTyped=ut.value;
  fit=regression(d,rows);fitShown=true;drawer="result";
  render();
 }
 function doFinish(){
  if(!fit)return;
  finished=true;
  var gi=gradeInfo();
  if(gi&&(best===null||gi.grade>best))best=gi.grade;
  persist();
  var e=state[key];
  if(e){e.att=(e.att||0)+1;e.last=gi?gi.grade:e.last;e.done=true;
   if(window.__ORB_SAVE_BOOK_PROGRESS)window.__ORB_SAVE_BOOK_PROGRESS();}
  toast(L("درجتك اتحسبت واتحفظت مع حسابك.","Your grade was computed and saved with your account."),"good");
 }
 function wire(){
  var closeBtn=overlay.querySelector("#bbClose");
  if(closeBtn)closeBtn.onclick=close;
  overlay.querySelectorAll("[data-bb-pred]").forEach(function(b){
   b.onclick=function(){
    prediction=b.dataset.bbPred;
    predCorrect=prediction===predOptions().correct;
    render();
   };});
  var startBtn=overlay.querySelector("[data-bb-start]");
  if(startBtn)startBtn.onclick=function(){exam=false;mode="bench";render();};
  var examBtn=overlay.querySelector("[data-bb-exam]");
  if(examBtn)examBtn.onclick=function(){
   exam=true;mode="bench";orbiOpen=false;infoOpen=false;
   toast(L("وضع الامتحان: أوربي والشرح مقفولين، ومحاولة واحدة بتتدرج.","Exam mode: Orbi and theory are locked, one graded attempt."),"warn");
  };
  overlay.querySelectorAll("[data-bb-rotate]").forEach(function(b){b.onclick=rotateLandscape;});
  overlay.querySelectorAll("[data-bb-rotate-stay]").forEach(function(b){
   b.onclick=function(){rotateDismissed=true;rotateMsg="";render();};});
  var burger=overlay.querySelector("[data-bb-burger]");
  if(burger)burger.onclick=function(){menuOpen=!menuOpen;drawer=null;sampleOpen=false;render();};
  overlay.querySelectorAll("[data-bb-info]").forEach(function(b){
   b.onclick=function(){if(exam)return;infoOpen=true;menuOpen=false;render();};});
  overlay.querySelectorAll("[data-bb-info-close]").forEach(function(b){
   b.onclick=function(){infoOpen=false;render();};});
  overlay.querySelectorAll("[data-bb-code-close]").forEach(function(b){
   b.onclick=function(){codeOpen=false;render();};});
  overlay.querySelectorAll("[data-bb-ard-line]").forEach(function(inp){
   inp.oninput=function(){ardEdit[inp.dataset.bbArdLine]=inp.value;};});
  var ardReset=overlay.querySelector("[data-bb-ard-reset]");
  if(ardReset)ardReset.onclick=function(){ardEdit={};ardMsg="";render();};
  var ardUp=overlay.querySelector("[data-bb-ard-upload]");
  if(ardUp)ardUp.onclick=function(){
   var m=ardMeta(d),ed=ardEditable(m);
   var orig=m.code.map(function(l){return l.replace(/\{x\}/g,Math.round(cur));});
   var badLine=-1,badWhy="",mismatch=false;
   Object.keys(ed).forEach(function(k){
    var i=+k,inp=overlay.querySelector('[data-bb-ard-line="'+i+'"]');
    var val=inp?inp.value:(ardEdit[i]!=null?ardEdit[i]:orig[i]);
    ardEdit[i]=val;
    var t=val.trim();
    var codePart=t.split("//")[0].trim();
    var opens=(codePart.match(/\(/g)||[]).length,closes=(codePart.match(/\)/g)||[]).length;
    var origComment=orig[i].trim().indexOf("//")===0;
    if(badLine<0&&!origComment&&(!codePart||opens!==closes)){badLine=i;badWhy=L("قوس مش مقفول أو سطر فاضي","unbalanced brackets or empty line");}
    else if(badLine<0&&!origComment&&!/[;{}]$/.test(codePart)){badLine=i;badWhy=L("ناقص فاصلة منقوطة في آخر السطر","missing semicolon at end of line");}
    if(t.replace(/\s+/g," ")!==orig[i].trim().replace(/\s+/g," "))mismatch=true;
   });
   if(badLine>=0){
    ardMsgKind="err";
    ardMsg=L("خطأ ترجمة في السطر ","Compile error on line ")+(badLine+1)+": "+badWhy
     +L(". الكود ما اترفعش، صلّح السطر ده وارفعه تاني.",". Nothing was uploaded; fix that line and upload again.");
    render();return;
   }
   if(mismatch){
    ardMismatchSeen=true;ardMismatchFixed=false;secondDone=false;dispCache=null;
    ardMsgKind="err";
    ardMsg=L("اترفع، بس الكود مش مطابق للتوصيل: ","Uploaded, but code does not match the wiring: ")
     +(EN()?m.faultEn:m.faultAr)
     +L(". بص على حالة الطرف والقراءة، وبعدين صلّح السطر وارفعه تاني.",". Look at the pin state and the reading, then fix the line and upload again.");
   }else if(ardMismatchSeen){
    ardMismatchFixed=true;secondDone=true;dispCache=null;ardMsgKind="ok";
    ardMsg=L("اترفع صح: الكود مطابق للتوصيل والقراءة رجعت سليمة. تقدر تبدأ القياس.","Uploaded clean: code matches the wiring and the reading is healthy again. You can start measuring.");
   }else{
    ardMsgKind="ok";
    ardMsg=L("اترفع صح، بس لسه ما عملتش عدم التطابق المطلوب: غيّر رقم الطرف في سطر التجهيز وارفعه وشوف العرض.","Uploaded clean, but the required mismatch is still to do: change the pin number in the set-up line, upload, and watch the symptom.");
   }
   render();
  };
  overlay.querySelectorAll("[data-bb-ard-free]").forEach(function(sel){
   sel.onclick=function(){ardFree[sel.dataset.bbArdFree]=sel.dataset.val;render();};});
  var ardFreeBtn=overlay.querySelector("[data-bb-ard-free-check]");
  if(ardFreeBtn)ardFreeBtn.onclick=function(){
   var allow={led:["D12","D13"],servo:["D10","D11"],motor:["D5","D9"],buzzer:["off","D7","D8"]};
   var names={led:"LED",servo:"Servo",motor:L("المحرك","Motor"),buzzer:L("البازر","Buzzer")};
   var used={},refuse="";
   Object.keys(allow).forEach(function(k){
    var v=ardFree[k];
    if(allow[k].indexOf(v)<0&&!refuse)
     refuse=names[k]+" "+L("على ","on ")+v+L(" مرفوض: بره خريطة الأطراف المعلنة، والطاقة ما اتوصلتش."," is refused: outside the stated pin map, and power was not applied.");
    if(v!=="off"){
     if(used[v]&&!refuse)refuse=L("تعارض أطراف على ","Pin conflict on ")+v+L(": عنصرين على نفس الطرف، والطاقة ما اتوصلتش.",": two components share one pin, and power was not applied.");
     used[v]=k;
    }
   });
   if(refuse){ardFreeKind="err";ardFreeMsg=refuse;secondDone=false;}
   else{
    ardFreeKind="ok";secondDone=true;
    ardFreeMsg=L("توصيل سليم على خريطة الأطراف والطاقة وصلت. غيّر عنصرًا واحدًا كل مرة وقارن.","Wiring is valid on the pin map and power is applied. Change one component at a time and compare.");
   }
   dispCache=null;render();
  };
  overlay.querySelectorAll("[data-bb-hecht-free]").forEach(function(sel){
   sel.onclick=function(){hechtFree[sel.dataset.bbHechtFree]=sel.dataset.val;hechtFreeValid=false;render();};});
  var hechtFreeBtn=overlay.querySelector("[data-bb-hecht-free-check]");
  if(hechtFreeBtn)hechtFreeBtn.onclick=function(){
   var f=hechtFree,refuse="";
   if(f.s1==="mirror"||f.s2==="mirror"||f.s3==="mirror")
    refuse=L("المرآة على السكة مرفوضة: الشعاع بينعكس بره مسار النفاذ ومفيش رتبة أولى على الشاشة. شيل المرآة وحاول تاني.",
      "Mirror on the rail is refused: the beam reflects out of the transmission path and no first order reaches the screen. Remove the mirror and try again.");
   else if(f.s1==="detector"||f.s2==="detector")
    refuse=L("الكاشف قبل المحزوز مرفوض: بيحجب الشعاع قبل الحيود. الكاشف مكانه خانة ٣ بس.",
      "Detector before the grating is refused: it blocks the beam before diffraction. The detector belongs in slot 3 only.");
   else if(f.s1==="grating"&&f.s2==="grating")
    refuse=L("محزوزين مرفوضين: حيود مزدوج بره النطاق المعلن للمنضدة دي. سيب محزوز واحد في خانة ٢.",
      "Two gratings are refused: double diffraction is outside this bench published domain. Keep one grating in slot 2.");
   else if(f.s1==="grating")
    refuse=L("المحزوز في خانة ١ مرفوض: الحيود قبل التجميع بره النطاق المعلن. المحزوز مكانه خانة ٢.",
      "Grating in slot 1 is refused: diffraction before collimation is outside the published domain. The grating belongs in slot 2.");
   else if(f.s2!=="grating")
    refuse=L("مفيش محزوز في خانة ٢: هتشوف الرتبة الصفرية بس، ومفيش زاوية رتبة أولى تتقاس. ركّب المحزوز في خانة ٢.",
      "No grating in slot 2: you would see zero order only, with no first-order angle to measure. Mount the grating in slot 2.");
   else if(f.s3!=="screen"&&f.s3!=="detector")
    refuse=L("خانة ٣ لازم شاشة أو كاشف يلقط الرتبة الأولى. البناء ده مرفوض.",
      "Slot 3 must be a screen or detector to catch first order. This build is refused.");
   if(refuse){hechtFreeKind="err";hechtFreeMsg=refuse;hechtFreeValid=false;secondDone=false;}
   else{
    hechtFreeKind="ok";hechtFreeValid=true;secondDone=true;
    var sinT=cur/1200,ang=Math.asin(clamp(sinT,-1,1))*180/Math.PI;
    hechtFreeMsg=L("بناء سليم داخل النطاق والشعاع شغال. عند طول موجي ","Valid build inside the domain and the beam is on. At wavelength ")
     +cur+" nm: sinθ = "+sinT.toFixed(3)+", θ = "+ang.toFixed(1)+"°"
     +L(". المستقطب أو العدسة في خانة ١ بيغيروا الشدة أو التجميع، مش زاوية الرتبة الأولى.",
        ". A polarizer or lens in slot 1 changes intensity or collimation, not the first-order angle.");
   }
   dispCache=null;render();
  };
  overlay.querySelectorAll("[data-bb-cengel-free]").forEach(function(sel){
   sel.onclick=function(){cengelFree[sel.dataset.bbCengelFree]=sel.dataset.val;cengelFreeValid=false;render();};});
  var cengelFreeBtn=overlay.querySelector("[data-bb-cengel-free-check]");
  if(cengelFreeBtn)cengelFreeBtn.onclick=function(){
   var f=cengelFree,refuse="";
   if(f.s1==="vent"||f.s3==="vent")
    refuse=L("فتحة تنفيس مفتوحة مرفوضة: كتلة بتعبر الحدود والمحطة مش دورة مقفولة. اقفل التنفيس وحاول تاني.",
      "An open vent is refused: mass crosses the boundary and the plant is not a closed cycle. Close the vent and try again.");
   else if(f.s1==="condenser")
    refuse=L("المكثف في خانة إضافة الحرارة مرفوض: مفيش حرارة داخلة من خزان بارد. الخزان الساخن مكانه خانة ١.",
      "A condenser in the heat-addition slot is refused: no heat enters from a cold reservoir. The hot reservoir belongs in slot 1.");
   else if(f.s1==="empty")
    refuse=L("خانة ١ فاضية: مفيش مصدر حرارة، فمفيش شغل. ركّب الخزان الساخن في خانة ١.",
      "Slot 1 is empty: with no heat source there is no work. Mount the hot reservoir in slot 1.");
   else if(f.s3==="hot")
    refuse=L("خزان ساخن في خانة رفض الحرارة مرفوض: الحرارة هتمشي عكس الدورة ومفيش رفض للبارد. المكثف مكانه خانة ٣.",
      "A hot reservoir in the heat-rejection slot is refused: heat would run against the cycle with no rejection to the cold side. The condenser belongs in slot 3.");
   else if(f.s3==="empty")
    refuse=L("خانة ٣ فاضية: الدورة ما بتقفلش من غير رفض حرارة للبارد. ركّب المكثف في خانة ٣.",
      "Slot 3 is empty: the cycle cannot close without rejecting heat to the cold side. Mount the condenser in slot 3.");
   else if(f.s2==="throttle")
    refuse=L("صمام الخنق في خانة التمدد مرفوض: بيوقع الضغط من غير شغل خارج، فقياس الكفاءة ملوش معنى. اختر توربين أو مكبس أو فوهة.",
      "A throttling valve in the expansion slot is refused: it drops pressure with no work out, so an efficiency measurement is meaningless. Choose turbine, piston or nozzle.");
   else if(f.s2==="compressor")
    refuse=L("الضاغط جهاز شغل داخل، مش جهاز تمدد: مكانه مش خانة ٢ في محطة قدرة. اختر توربين أو مكبس أو فوهة.",
      "A compressor is a work-input device, not an expansion device: it does not belong in slot 2 of a power plant. Choose turbine, piston or nozzle.");
   else if(f.s2==="empty")
    refuse=L("خانة ٢ فاضية: مفيش جهاز تمدد ومفيش شغل خارج. ركّب توربين أو مكبس أو فوهة في خانة ٢.",
      "Slot 2 is empty: no expansion device and no work out. Mount a turbine, piston or nozzle in slot 2.");
   if(refuse){cengelFreeKind="err";cengelFreeMsg=refuse;cengelFreeValid=false;secondDone=false;}
   else{
    cengelFreeKind="ok";cengelFreeValid=true;secondDone=true;
    var eta=1-300/cur;
    cengelFreeMsg=L("بناء سليم داخل النطاق والمحطة شغالة. عند حرارة خزان ساخن ","Valid build inside the domain and the plant is running. At hot-reservoir temperature ")
     +cur+" K: η = 1 − 300/"+cur+" = "+eta.toFixed(3)+", Qout/Qin = "+(300/cur).toFixed(3)
     +L(". التوربين والمكبس والفوهة بيوصلوا لنفس سقف كارنو، والفرق في صورة الشغل الخارج.",
        ". Turbine, piston and nozzle share the same Carnot ceiling; they differ in the form of work out.");
   }
   dispCache=null;render();
  };
  overlay.querySelectorAll("[data-bb-serway-free]").forEach(function(sel){
   sel.onclick=function(){serwayFree[sel.dataset.bbSerwayFree]=sel.dataset.val;serwayFreeValid=false;render();};});
  var serwayFreeBtn=overlay.querySelector("[data-bb-serway-free-check]");
  if(serwayFreeBtn)serwayFreeBtn.onclick=function(){
   var f=serwayFree,refuse="";
   if(f.s1==="empty"||f.s2==="empty"||f.s3==="empty")
    refuse=L("خانة فاضية مرفوضة: المنضدة محتاجة دفع وحمل وحساس عشان العجلة تتقاس. املأ الخانات التلاتة وحاول تاني.",
     "An empty slot is refused: the bench needs a drive, a load and a sensor before acceleration can be measured. Fill all three slots and try again.");
   else if(f.s1==="sensor")
    refuse=L("حساس في خانة الدفع مرفوض: الحساس بيقيس ومش بيدفع. الدفع كتلة معلقة أو زنبرك أو محرك في خانة ١.",
     "A sensor in the drive slot is refused: a sensor measures, it does not drive. Drive is a hanging mass, spring or motor in slot 1.");
   else if(f.s2==="mass")
    refuse=L("كتلة معلقة في خانة الحمل مرفوضة: هي الدفع نفسه، مش الحمل المتحرك على المنضدة. الحمل عربة أو كتلة احتكاك أو عجلة طيارة في خانة ٢.",
     "A hanging mass in the load slot is refused: it is the drive itself, not the moving load on the bench. Load is a glider, friction block or flywheel in slot 2.");
   else if(f.s3==="motor")
    refuse=L("محرك في خانة الحساس مرفوض: المحرك بيدفع ومش بيقيس. الحساس بوابات ضوئية أو حساس قوة أو مشفر في خانة ٣.",
     "A motor in the sensor slot is refused: a motor drives, it does not measure. Sensor is photogates, a force sensor or an encoder in slot 3.");
   else if(f.s2==="flywheel"&&f.s3!=="encoder")
    refuse=L("عجلة طيارة من غير مشفر مرفوضة: البوابات وحساس القوة ما بيقيسوش دورانها. ركّب المشفر في خانة ٣.",
     "A flywheel without an encoder is refused: photogates and a force sensor cannot measure its rotation. Mount the encoder in slot 3.");
   else if(f.s2!=="flywheel"&&f.s3==="encoder")
    refuse=L("مشفر على عربة أو كتلة مرفوض: مفيش محور دوران يقراه. العربة والكتلة لازمهم بوابات ضوئية أو حساس قوة في خانة ٣.",
     "An encoder on a glider or block is refused: there is no rotating shaft for it to read. Glider and block need photogates or a force sensor in slot 3.");
   if(refuse){serwayFreeKind="err";serwayFreeMsg=refuse;serwayFreeValid=false;secondDone=false;}
   else{
    serwayFreeKind="ok";serwayFreeValid=true;secondDone=true;
    var acc=acceptedSlope(d,variant)*cur,mass=1/acceptedSlope(d,variant);
    serwayFreeMsg=L("بناء سليم داخل النطاق والمنضدة شغالة. عند قوة دفع ","Valid build inside the domain and the bench is running. At drive force ")
     +cur+" N: a = F/m = "+cur+"/"+mass.toFixed(2)+" = "+acc.toFixed(3)+" m/s²"
     +L(". الكتلة المعلقة والزنبرك والمحرك بيوصلوا لنفس ميل نيوتن الثاني، والفرق في صورة الدفع.",
        ". Hanging mass, spring and motor share the same Newton second-law slope; they differ in the form of drive.");
   }
   dispCache=null;render();
  };
  var prog=overlay.querySelector("[data-bb-prog]");
  if(prog)prog.onclick=function(){drawer="table";render();};
  overlay.querySelectorAll("[data-bb-set]").forEach(function(b){
   b.onclick=function(){setSetting(b.dataset.bbSet);};});
  overlay.querySelectorAll("[data-bb-setup]").forEach(function(b){
   b.onclick=function(){
    var id=b.dataset.bbSetup;
    if(id==="zero")zeroDone=!zeroDone;
    else if(id==="second")secondDone=!secondDone;
    else if(id==="prec")precDone=!precDone;
    dispCache=null;render();
   };});

  overlay.querySelectorAll("[data-bb-build]").forEach(function(b){
   b.onclick=function(){
    var kit=buildKit(),id=b.dataset.bbBuild;
    var want="r"+buildPlaced.length;
    if(id===want){
     buildPlaced.push(id);
     if(buildPlaced.length>=kit.req.length){
      buildDone=true;
      buildMsg=L("الجهاز اكتمل. كمّل التجهيز وبعدين قِس.","Apparatus complete. Finish set-up, then measure.");
     }else{
      buildMsg=L("اتركّب صح. اللي بعده: ","Mounted correctly. Next: ")+kit.req[buildPlaced.length][0]+".";
     }
    }else if(id.charAt(0)==="x"){
     buildMsg=L("المكوّن ده مش من جهاز التجربة دي، واترفض ومتركّبش. بص على خانات البناء واختار مكوّنها.","That component is not part of this experiment apparatus; it was refused and not mounted. Look at the build slots and pick theirs.");
    }else{
     buildMsg=L("الترتيب الوظيفي غلط: قبل المكوّن ده لازم ","Wrong functional order: before that component you need ")
      +kit.req[buildPlaced.length][0]+L(" الأول، والبناء ما اتغيّرش."," first, and the build is unchanged.");
    }
    render();
   };});
  var buildClear=overlay.querySelector("[data-bb-build-clear]");
  if(buildClear)buildClear.onclick=function(){
   buildPlaced=[];buildDone=false;
   buildMsg=L("اتفكّ البناء. ركّب من الأول بالترتيب الوظيفي.","Build dismantled. Assemble again in functional order.");
   render();};
  var setupDoneBtn=overlay.querySelector("[data-bb-setup-done]");
  if(setupDoneBtn)setupDoneBtn.onclick=function(){
   if(buildDone&&zeroDone&&secondDone&&precDone&&(scr!=="scr-arduino"||ardMismatchFixed)&&(scr!=="scr-hecht"||unit<9||hechtFreeValid)&&(scr!=="scr-cengel"||unit<9||cengelFreeValid)&&(scr!=="scr-serway"||!isFreeBench||serwayFreeValid)){setupDone=true;render();}
  };
  var magBtn=overlay.querySelector("[data-bb-mag]");
  if(magBtn)magBtn.onclick=function(){magOn=!magOn;render();};
  overlay.querySelectorAll("[data-bb-zoom]").forEach(function(b){
   b.onclick=function(){
    if(b.dataset.bbZoom==="in")zoom=Math.min(2.4,zoom*1.25);
    else if(b.dataset.bbZoom==="out")zoom=Math.max(1,zoom/1.25);
    else zoom=1;
    render();
   };});
  var sigBtn=overlay.querySelector("[data-bb-sig]");
  if(sigBtn)sigBtn.onclick=function(){sigOpen=!sigOpen;render();};
  if(!overlay._bbDragWired){
   overlay._bbDragWired=true;
   var drag=null;
   overlay.addEventListener("pointerdown",function(e){
    var rail=e.target&&e.target.closest?e.target.closest("[data-bb-rail]"):null;
    var sc=e.target&&e.target.closest?e.target.closest("#bbScene"):null;
    if(rail){
     drag={rail:true,x:e.clientX,y:e.clientY,ix:d.set.indexOf(cur)};
     e.preventDefault();return;
    }
    if(!sc)return;
    drag={x:e.clientX,ix:d.set.indexOf(cur)};
   });
   overlay.addEventListener("pointermove",function(e){
    if(!drag)return;
    if(drag.rail){
     var step=Math.round(((e.clientX-drag.x)-(e.clientY-drag.y))/38);
     var ni=clamp(drag.ix+step,0,d.set.length-1);
     if(d.set[ni]!==cur)setSetting(d.set[ni]);
     return;
    }
    var step=Math.round((e.clientX-drag.x)/55);
    var ni2=Math.max(0,Math.min(d.set.length-1,drag.ix+step));
    if(d.set[ni2]!==cur)setSetting(d.set[ni2]);
   });
   overlay.addEventListener("pointerup",function(){drag=null;});
   overlay.addEventListener("pointercancel",function(){drag=null;});
   overlay.addEventListener("keydown",function(e){
    var rail=e.target&&e.target.closest?e.target.closest("[data-bb-rail]"):null;
    if(!rail)return;
    var i=d.set.indexOf(cur);
    if(e.key==="ArrowRight"&&i<d.set.length-1)setSetting(d.set[i+1]);
    if(e.key==="ArrowLeft"&&i>0)setSetting(d.set[i-1]);
   });
  }
  overlay.querySelectorAll("[data-bb-tool]").forEach(function(b){
   b.onclick=function(){
    var id=b.dataset.bbTool;menuOpen=false;
    if(id==="theory"){if(exam)return;infoOpen=!infoOpen;drawer=null;sampleOpen=false;orbiOpen=false;codeOpen=false;}
    else if(id==="code"){codeOpen=!codeOpen;drawer=null;infoOpen=false;sampleOpen=false;orbiOpen=false;}
    else if(id==="sample"){sampleOpen=!sampleOpen;drawer=null;infoOpen=false;orbiOpen=false;codeOpen=false;}
    else if(id==="orbi"){if(exam)return;orbiOpen=!orbiOpen;drawer=null;sampleOpen=false;infoOpen=false;codeOpen=false;}
    else{drawer=drawer===id?null:id;sampleOpen=false;infoOpen=false;orbiOpen=false;codeOpen=false;}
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
    if(id==="rotate"){rotateLandscape();return;}
    if(id==="theory")infoOpen=true;
    else if(id==="orbi")orbiOpen=true;
    else if(id==="code")codeOpen=true;
    else drawer=id;
    render();
   };});
  overlay.querySelectorAll("[data-bb-var]").forEach(function(b){
   b.onclick=function(){
    var v=+b.dataset.bbVar;
    if(v===variant){sampleOpen=false;menuOpen=false;render();return;}
    variant=v;rows=[];fit=null;finished=false;resumedDone=false;drawer=null;sampleOpen=false;menuOpen=false;
    derivedVals={};derivedOk={};derivedApplied=false;axisX=null;axisY=null;axisFirstOk=null;
    titlesOk=false;slopeEst=null;slopeTyped=null;finalTyped=null;dispCache=null;persist();
    toast(L("غيّرت العينة، فبدأ جدول جديد بقيمة مخفية مختلفة.","Sample changed, so a new table started with a different hidden value."));
   };});
  overlay.querySelectorAll("[data-bb-del]").forEach(function(b){
   b.onclick=function(){
    if(graphOpened){toast(L("الصفوف اتقفلت بعد بدء الرسم.","Rows locked once graphing began."),"warn");return;}
    var removed=rows.splice(+b.dataset.bbDel,1)[0];
    if(removed)deletedRows.push(removed);
    fit=null;finished=false;persist();render();
   };});
  overlay.querySelectorAll("[data-bb-derived-btn]").forEach(function(b){
   b.onclick=function(){
    var x=+b.dataset.bbDerivedBtn;
    var input=overlay.querySelector('[data-bb-derived="'+x+'"]');
    var r=rows.find(function(rr){return rr.x===x;});
    if(!input||!r)return;
    var v=parseFloat(input.value);derivedVals[x]=input.value;
    var dv=derivedOf(r);
    if(isFinite(v)&&dv!=null&&Math.abs(v-dv)<=Math.max(Math.abs(dv)*0.02,leastOf(d,dv))){
     derivedOk[x]=true;toast(L("حساب الصف صح.","Row computation correct."),"good");
    }else{
     delete derivedOk[x];
     toast(L("الحساب مش مطابق. راجع القانون والوحدة وحاول تاني.","That does not match. Check the law and unit and try again."),"warn");
    }
   };});
  var derivedAll=overlay.querySelector("[data-bb-derived-all]");
  if(derivedAll)derivedAll.onclick=function(){derivedApplied=true;render();};
  overlay.querySelectorAll("[data-bb-axis]").forEach(function(b){
   b.onclick=function(){
    var id=b.dataset.bbAxis;
    if(!axisX||(axisX&&axisY)){axisX=id;axisY=null;}
    else if(id!==axisX)axisY=id;
    if(axisX&&axisY&&axisFirstOk===null)axisFirstOk=(axisX==="trans"&&axisY==="read");
    render();
   };});
  var titlesBtn=overlay.querySelector("[data-bb-titles]");
  if(titlesBtn)titlesBtn.onclick=function(){
   var sel=overlay.querySelector("[data-bb-title-unit]");
   titlesOk=!!(sel&&sel.value===d.yu&&axisX&&axisY);
   toast(titlesOk?L("عناوين المحاور بوحداتها اتثبتت.","Axis titles with units are set.")
                 :L("العنوان لازم يحمل وحدة المحور الرأسي الصح.","The title must carry the correct vertical unit."),
         titlesOk?"good":"warn");
  };
  var slopeEstBtn=overlay.querySelector("[data-bb-slope-est-btn]");
  if(slopeEstBtn)slopeEstBtn.onclick=function(){
   var input=overlay.querySelector("[data-bb-slope-est]");
   var v=input?parseFloat(input.value):NaN;
   if(!isFinite(v)){toast(L("اكتب تقدير ميل رقمي من نقطتين.","Type a numeric slope estimate from two points."),"warn");return;}
   slopeEst=v;
   var tmp=regression(d,rows);
   slopeEstOk=!!(tmp&&tmp.slope&&Math.abs(v-tmp.slope)/Math.abs(tmp.slope)<=0.15);
   if(distinctCount()>=5)fitShown=true;
   render();
  };
  overlay.querySelectorAll("[data-bb-concl]").forEach(function(b){
   b.onclick=function(){conclChoice=b.dataset.bbConcl;render();};});
  var conclPctBtn=overlay.querySelector("[data-bb-concl-pct-btn]");
  if(conclPctBtn)conclPctBtn.onclick=function(){
   var input=overlay.querySelector("[data-bb-concl-pct]");
   var v=input?parseFloat(input.value):NaN;
   if(isFinite(v)){conclPct=v;render();}
  };
  overlay.querySelectorAll("[data-bb-transfer]").forEach(function(b){
   b.onclick=function(){transferChoice=b.dataset.bbTransfer;render();};});
  overlay.querySelectorAll("[data-bb-prec]").forEach(function(b){
   b.onclick=function(){
    var id=b.dataset.bbPrec;precTick[id]=!precTick[id];render();
   };});
  var finishBtn=overlay.querySelector("[data-bb-finish]");
  if(finishBtn)finishBtn.onclick=doFinish;
  var repeatBtn=overlay.querySelector("[data-bb-repeat]");
  if(repeatBtn)repeatBtn.onclick=function(){
   rows=[];fit=null;finished=false;drawer=null;deletedRows=[];graphOpened=false;tableOpened=false;
   derivedVals={};derivedOk={};derivedApplied=false;axisX=null;axisY=null;axisFirstOk=null;
   titlesOk=false;slopeEst=null;slopeEstOk=false;fitShown=false;slopeTyped=null;finalTyped=null;
   precTick={};conclChoice=null;conclPct=null;transferChoice=null;
   zeroDone=false;secondDone=false;precDone=false;setupDone=false;resumedDone=false;
   cur=d.set[0];dispCache=null;persist();render();
  };
  var backBook=overlay.querySelector("[data-bb-back-book]");
  if(backBook)backBook.onclick=close;
  overlay.querySelectorAll("[data-bb-orbi-close]").forEach(function(b){
   b.onclick=function(){orbiOpen=false;render();};});
  var whyBtn=overlay.querySelector("[data-bb-why]");
  if(whyBtn)whyBtn.onclick=function(){toast(orbiStep().why);};
  var hintBtn=overlay.querySelector("[data-bb-hint]");
  if(hintBtn)hintBtn.onclick=function(){hintLevel=Math.min(3,hintLevel+1);render();};
  var didBtn=overlay.querySelector("[data-bb-did]");
  if(didBtn)didBtn.onclick=function(){orbiSkipped=true;render();};
  overlay.querySelectorAll("[data-bb-orbi-ask]").forEach(function(b){
   b.onclick=function(){
    var q=L("اشرح لي تجربة: ","Explain this experiment: ")+(EN()?d.tEn:d.tAr)
     +L("، وهدفها وخطواتها وإزاي أستخرج النتيجة من الرسم.",
        ", its aim, steps, and how I extract the result from the graph.");
    var sent=false,tries=0;
    function trySend(){
     if(sent)return;
     var input=document.getElementById("orbiInput"),send=document.getElementById("orbiSend");
     if(window.__orbiOpenPanel&&input&&send){
      window.__orbiOpenPanel();input.value=q;sent=true;
      setTimeout(function(){send.click();},350);return;
     }
     if(++tries<25)setTimeout(trySend,200);
    }
    if(window.__orbiOpenPanel)trySend();
    else{
     var fab=document.getElementById("orbiFab");
     if(fab)fab.click();
     trySend();
    }
   };});
  var rec=overlay.querySelector("[data-bb-record]");
  if(rec)rec.onclick=function(){
   if(!setupDone)return;
   kpOpen=true;kpVal="";kpSnap=displayed();kpOverride=false;
   drawer=null;menuOpen=false;sampleOpen=false;render();
  };
  var exNow=overlay.querySelector("[data-bb-extract-now]");
  if(exNow)exNow.onclick=function(){drawer="result";render();};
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
   if(d.yTransform==="ln"&&v<=0){toast(L("وضوح الهدب لازم يكون أكبر من صفر عشان رسم اللوغاريتم يشتغل. راجع قراءة الكاشف.","Fringe visibility must be above zero for the log graph. Re-check the detector reading."),"warn");return;}
   var disp=kpSnap!=null?kpSnap:displayed();
   var impossible=(disp!==0&&Math.abs(v)>Math.abs(disp)*10)||(disp>0&&v<0)||(disp<0&&v>0);
   if(impossible&&!kpOverride){
    kpOverride=true;
    toast(L("الرقم ده مستحيل على العداد ده. أعد قراءة المقياس، ولو متأكد اضغط تسجيل مرة تانية.","That value is impossible on this instrument. Re-read the scale; if certain, press record again to override."),"warn");
    return;
   }
   kpOpen=false;recordValue(v,kpVal);
  };
 }
 overlay.addEventListener("keydown",function(e){
  if(e.key==="Escape"){
   if(kpOpen){kpOpen=false;render();}
   else if(drawer||menuOpen||infoOpen||sampleOpen||orbiOpen||codeOpen){drawer=null;menuOpen=false;infoOpen=false;sampleOpen=false;orbiOpen=false;codeOpen=false;render();}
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
  var isFreePrint=scr==="scr-serway"?d.u>=10:d.u>=9;
  if(d.u!==lastUnit){lastUnit=d.u;html+='<h2>'+(isFreePrint?L("العالم الحر في نهاية الكتاب","Free world at the end of the book"):L("الوحدة ","Unit ")+(d.u+1))+'</h2>';}
  var ex=extraOf(scr,d),li=EN()?1:0;
  html+='<section style="break-inside:avoid;border-top:1px solid #ccd;padding:12px 0">'
   +'<h3>'+(isFreePrint?"":(d.l+1)+". ")+esc(EN()?d.tEn:d.tAr)+'</h3>'
   +(ex?'<p style="line-height:1.95"><b>'+L("الهدف: ","Aim: ")+'</b>'+esc(ex.aim[li])+'</p>'
        +'<p style="line-height:1.95"><b>'+L("الأدوات: ","Apparatus: ")+'</b>'+esc(ex.app[li])+'</p>':"")
   +'<p style="line-height:1.95">'+esc(EN()?d.lawEn:d.lawAr)+'</p>'
   +'<p dir="ltr" style="font-family:monospace;text-align:center">'+esc(d.formula)+'</p>'
   +(ex?'<p style="line-height:1.95"><b>'+L("الخطوات: ","Procedure: ")+'</b>'+esc(ex.proc[li])+'</p>'
        +'<p style="line-height:1.95"><b>'+L("احتياطات: ","Precautions: ")+'</b>'+esc(ex.prec[li])+'</p>':"")
   +'<p class="small">'+L("تجربة داخل الكتاب: اضبط ","Book bench: set ")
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
 kindOf:kindOf,sceneSVG:sceneSVG,signature:bbSignature,classOf:bbClass,cengelMeta:cengelMeta,serwayMeta:serwayMeta,floydMeta:floydMeta,
 addExperiment:function(scr,def){
   if(!window.__ORB_BOOK_GATE)return Promise.reject(new Error("gate-missing"));
   return window.__ORB_BOOK_GATE.addExperiment(scr,def).then(function(res){
     mergeCustomIntoBooks();return res;
   });
 },
 count:Object.keys(BOOKS).reduce(function(a,k){return a+BOOKS[k].length;},0)};
})();
