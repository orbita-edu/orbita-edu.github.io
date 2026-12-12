
"use strict";
/* ============================================================
   BATCH 23: Experiment 62, THE GLASS PRISM: REFRACTION AND
   MINIMUM DEVIATION (المنشور الزجاجي: الانكسار والانحراف),
   the second SCU addition above the original sixty. A
   spectrometer bench in the family of experiment 46 but a
   distinct apparatus task: a glass prism on the rotating
   spectrometer table, a collimated source with a shutter the
   learner clicks in the scene, and a telescope the learner
   swings by hand on a vernier circle of 0.1 degree least
   count. First the learner measures the apex angle A by
   reading the telescope positions of the beams reflected
   from the two apex faces (A is half the difference). Then
   the learner hunts the minimum deviation by hand: rotating
   the prism table on its fine vernier in 0.1 degree steps,
   following the deviated ray with the telescope, noting
   survey points (incidence, deviation), and recording Dm
   only where the deviation is a true local minimum of the
   table grid and the ray sits on the crosshair, exactly the
   recordable-null discipline of experiment 61. The hunt is
   repeated from three different table starting orientations;
   each row gives n from n = sin((A + Dm)/2) / sin(A/2) with
   the learner's own measured A, and the extraction takes
   the mean of the three n values against the true index of
   the session glass, revealed only at extraction. Every
   deviation at every table and telescope position is
   computed live from Snell's law at both faces, never from
   a canned value.
   CALIBRATION (enumerated over the full generatable space:
   4 glasses x 3 apex angles x all 221 table vernier
   positions, perfect readings at the 0.1 degree granularity
   of both verniers): the ray emerges at every table
   position of every session (no total internal reflection
   anywhere on the grid), the discrete local minimum exists
   and is unique at every session, and the worst extracted
   index error of a perfect learner is 0.04 percent, far
   inside the 3.5 percent rule.
   ============================================================ */

/* ---------- Theory, extras and test content for experiment 62 ---------- */
Object.assign(TOPICS_EN,{
"المنشور الزجاجي وزاوية الرأس":"The glass prism and the apex angle",
"قانون سنل عند وجهي المنشور":"Snell's law at the two faces of the prism",
"زاوية الانحراف ومنحنى الانحراف":"The angle of deviation and the deviation curve",
"أصغر انحراف والمسار المتماثل":"Minimum deviation and the symmetric path",
"قياس زاوية الرأس بانعكاس الوجهين":"Measuring the apex angle by reflection from the two faces",
"اشتقاق n = sin((A + Dm)/2) / sin(A/2)":"Derivation of n = sin((A + Dm)/2) / sin(A/2)",
"الانعكاس الكلي الداخلي وحدود الخروج":"Total internal reflection and the limits of emergence",
"التشتت وأنواع الزجاج البصري":"Dispersion and the optical glass types"});

THEORY[62]={s:"المنشور الزجاجي جسم شفاف قاعدته مثلثة، والزاوية بين وجهيه اللذين يعبرهما الضوء هي زاوية الرأس A. حين يعبره شعاع أحادي اللون ينكسر عند وجهيه فينحرف عن اتجاهه الأصلي بزاوية انحراف δ تتوقف على زاوية السقوط وعلى معامل انكسار الزجاج. وبتدوير المنشور يمر الانحراف بحد أدنى وحيد Dm عند مسار متماثل، ومن A وDm وحدهما يخرج n بصيغة مغلقة، ولهذا بقي المنشور والمطياف أداة قياس معامل الانكسار الأولى في المعامل.",
fx:"\\delta = i_1 + i_2 - A \\qquad n = \\frac{\\sin\\left(\\dfrac{A + D_m}{2}\\right)}{\\sin\\left(\\dfrac{A}{2}\\right)}",
fp:"عند أصغر انحراف: n = جا((A + Dm)/2) ÷ جا(A/2) ، والانحراف عمومًا δ = i1 + i2 − A حيث i1 وi2 زاويتا السقوط والخروج",
d:"A زاوية رأس المنشور بالدرجات، وتُقاس هنا من انعكاس الشعاع على وجهي الرأس. Dm زاوية أصغر انحراف بالدرجات، وتُقرأ من موضع التلسكوب عند قاع منحنى الانحراف مطروحًا منه موضع الشعاع المباشر. n معامل انكسار الزجاج لطول الموجة المستخدم، بلا وحدة. افتراضات الطريقة: ضوء أحادي اللون (لأن n يتغير مع الطول الموجي وهو التشتت)، ومنشور متجانس، وشعاع يخرج فعلًا من الوجه الثاني: فإذا زادت زاوية السقوط الداخلية على الزاوية الحرجة انعكس الشعاع كليًا بالداخل ولم يخرج. حدود الطريقة: دقتها محكومة بدقة قراءة الورنية (0.1 درجة هنا) وبحدة اصطياد القاع، وقاع المنحنى مسطّح بطبعه فيسامح في موضع الطاولة قليلًا ويعاقب في قراءة التلسكوب إن لم يجلس الشعاع على الشعيرة تمامًا.",
der:"اشتقاق العلاقة: عند الوجه الأول يربط قانون سنل زاوية السقوط i1 بزاوية الانكسار r1: ‏sin i1 = n sin r1، وعند الوجه الثاني: ‏sin i2 = n sin r2. وهندسة المثلث داخل المنشور تعطي r1 + r2 = A. والانحراف الكلي مجموع انحرافي الوجهين: δ = (i1 − r1) + (i2 − r2) = i1 + i2 − A. فإذا حرّكنا زاوية السقوط مرّ δ بحد أدنى وحيد. وعند هذا الحد يكون المسار متماثلًا: i1 = i2 وr1 = r2 = A/2، لأن أي مسار لا متماثل له مسار معكوس الاتجاه بانحراف مساوٍ، والحد الأدنى الوحيد لا يقبل شريكًا. وبالتعويض في سنل: n = sin i1 / sin r1 = sin((A + Dm)/2) / sin(A/2)، لأن i1 عند التماثل يساوي (A + Dm)/2 من δ = 2i1 − A.",
exp:"في هذه التجربة تقيس A أولًا من قراءتي انعكاس الوجهين، ثم تصطاد القاع بيدك من ثلاث بدايات مختلفة لطاولة المنشور. توقّع أن تتفق قيم Dm الثلاث تقريبًا لأن القاع خاصية للزجاج والرأس لا لبداية الصيد، وأن يقع معامل انكسارك بين 1.51 و1.68 بحسب زجاج الجلسة، وأن ترسم نقاط مسحك منحنى على شكل حرف U قاعه عند زاوية السقوط المتماثلة."};

THEORY_EN[62]={s:"A glass prism is a transparent body of triangular cross-section, and the angle between the two faces the light crosses is the apex angle A. A monochromatic ray crossing it refracts at its two faces and deviates from its original direction by an angle of deviation δ that depends on the angle of incidence and on the refractive index of the glass. As the prism is turned, the deviation passes through a single minimum Dm on a symmetric path, and from A and Dm alone n comes out in a closed formula, which is why the prism and spectrometer remained the first instrument for measuring refractive index in the laboratory.",
fx:"\\delta = i_1 + i_2 - A \\qquad n = \\frac{\\sin\\left(\\dfrac{A + D_m}{2}\\right)}{\\sin\\left(\\dfrac{A}{2}\\right)}",
fp:"At minimum deviation: n = sin((A + Dm)/2) / sin(A/2), and the deviation in general is δ = i1 + i2 − A, where i1 and i2 are the angles of incidence and emergence",
d:"A is the apex angle of the prism in degrees, measured here from the reflection of the beam on the two apex faces. Dm is the angle of minimum deviation in degrees, read from the telescope position at the bottom of the deviation curve minus the position of the direct ray. n is the refractive index of the glass at the wavelength used, dimensionless. Assumptions of the method: monochromatic light (because n varies with wavelength, which is dispersion), a homogeneous prism, and a ray that actually emerges from the second face: if the internal incidence angle exceeds the critical angle the ray is totally internally reflected and does not emerge. Limits of the method: its accuracy is governed by the vernier reading accuracy (0.1 degree here) and by the sharpness of the minimum hunt; the bottom of the curve is naturally flat, so it forgives the table position a little and punishes a telescope reading taken with the ray not exactly on the crosshair.",
der:"Derivation of the relation: at the first face Snell's law links the incidence angle i1 with the refraction angle r1: sin i1 = n sin r1, and at the second face: sin i2 = n sin r2. The geometry of the triangle inside the prism gives r1 + r2 = A. The total deviation is the sum of the deviations at the two faces: δ = (i1 − r1) + (i2 − r2) = i1 + i2 − A. As the incidence angle is varied, δ passes through a single minimum. At that minimum the path is symmetric: i1 = i2 and r1 = r2 = A/2, because any asymmetric path has a reversed partner of equal deviation, and the single minimum admits no partner. Substituting in Snell's law: n = sin i1 / sin r1 = sin((A + Dm)/2) / sin(A/2), since at symmetry i1 equals (A + Dm)/2 from δ = 2i1 − A.",
exp:"In this experiment you measure A first from your two face-reflection readings, then hunt the bottom by hand from three different starting orientations of the prism table. Expect your three Dm values to agree closely, because the bottom is a property of the glass and the apex, not of where the hunt started; expect your refractive index to fall between 1.51 and 1.68 according to the session glass; and expect your survey points to draw a U-shaped curve whose bottom sits at the symmetric incidence angle."};

TH_PLUS[62]={x:"مثال محلول: قِيست قراءتا التلسكوب لانعكاسي وجهي الرأس فكانتا −60.0° و+60.0°، إذن A = (60.0 − (−60.0))/2 = 60.0°. ثم صيد أصغر انحراف فكان Dm = 38.1°. إذن n = sin((60 + 38.1)/2) / sin(60/2) = sin(49.05°) / sin(30°) = 0.7554 / 0.5 = 1.511، وهو زجاج التاج. ولاحظ أن خطأ قدره 0.1 درجة في Dm ينقل n بنحو 0.001 فقط، فالطريقة رحيمة ما دامت القراءات على الشعيرة.",
a:"قياس معامل الانكسار بالمنشور والمطياف هو طريقة المعامل المرجعية للزجاج البصري: تصنيف أنواع الزجاج (تاج وصوّاني ودرجاتهما) قبل قطع العدسات والمنشورات، ومعايرة مقاييس الانكسار في الصناعة، وتحليل الطيف في المطياف المنشوري. ستقابلها في مقرر البصريات بكلية العلوم ضمن أعمال المطياف.",
m:"الخلط الشائع: الظن أن الانحراف يُقاس من اتجاه الوجه أو من العمودي عليه. الحقيقة أن δ هي الزاوية بين اتجاه الشعاع الخارج واتجاه الشعاع الداخل الأصلي نفسه، ولهذا يُقرأ Dm فرقًا بين موضعي التلسكوب: موضع الشعاع المنحرف وموضع الشعاع المباشر. وخطأ ثان: الظن أن أصغر انحراف يحدث عند أصغر زاوية سقوط، بينما منحنى الانحراف يهبط ثم يصعد، وقاعه عند المسار المتماثل في المنتصف لا عند الطرف."};

TH_PLUS_EN[62]={x:"Worked example: the telescope readings for the reflections of the two apex faces were measured as −60.0° and +60.0°, so A = (60.0 − (−60.0))/2 = 60.0°. The minimum deviation was then hunted and found to be Dm = 38.1°. Hence n = sin((60 + 38.1)/2) / sin(60/2) = sin(49.05°) / sin(30°) = 0.7554 / 0.5 = 1.511, which is crown glass. Note that an error of 0.1 degree in Dm moves n by only about 0.001, so the method is forgiving as long as the readings are taken on the crosshair.",
a:"Measuring refractive index with the prism and spectrometer is the reference laboratory method for optical glass: classifying glass types (crown, flint and their grades) before lenses and prisms are cut, calibrating refractometers in industry, and analysing spectra in the prism spectrometer. You will meet it in the optics course at the Faculty of Science within the spectrometer practical work.",
m:"The common confusion: thinking that the deviation is measured from the direction of a face or from its normal. In fact δ is the angle between the direction of the emergent ray and the original direction of the incident ray itself, which is why Dm is read as a difference of two telescope positions: the position of the deviated ray and the position of the direct ray. A second mistake: thinking that minimum deviation occurs at the smallest angle of incidence, while the deviation curve falls then rises, and its bottom is at the symmetric path in the middle, not at the end."};

FIG[62]={x:"زاوية السقوط i (درجة)",y:"زاوية الانحراف δ (درجة)",fn:t=>{const i=40+40*t,A=60*Math.PI/180,r1=Math.asin(Math.sin(i*Math.PI/180)/1.51),r2=A-r1,d=i+Math.asin(1.51*Math.sin(r2))*180/Math.PI-60;return (d-35)/35;},cap:"منحنى الانحراف لزجاج التاج (n = 1.51) ومنشور رأسه 60 درجة: الانحراف يهبط مع زاوية السقوط حتى قاعه عند المسار المتماثل (نحو 49 درجة) ثم يصعد، وقيمة القاع هي Dm التي تدخل في قانون معامل الانكسار.",capEn:"The deviation curve for crown glass (n = 1.51) and a prism of apex 60 degrees: the deviation falls with the angle of incidence to its bottom at the symmetric path (near 49 degrees) and then rises, and the value at the bottom is the Dm that enters the refractive index law."};

QUIZ[62]=[["زاوية رأس المنشور من قراءتي انعكاس الوجهين تساوي؟",["مجموع القراءتين","نصف الفرق بين القراءتين","الفرق بين القراءتين كاملًا"],1,"كل وجه يعكس الشعاع منحرفًا بزاوية الرأس عن الاتجاه المقابل، فيكون الفرق بين موضعي التلسكوب ضعف زاوية الرأس، ومنه A نصف الفرق."],
["ليه بيتصاد أصغر انحراف بالذات لقياس معامل الانكسار؟",["لأنه أكبر زاوية في المنحنى","لأن المسار عنده متماثل فيخرج n بصيغة مغلقة من A وDm فقط","لأنه يحدث عند زاوية سقوط صفر"],1,"عند القاع i1 = i2 وr1 = r2 = A/2، فيعطي قانون سنل مباشرة n = sin((A + Dm)/2) / sin(A/2) من قياسين فقط."],
["منشور رأسه 60° وأصغر انحرافه 48.2°. معامل انكسار زجاجه؟",["1.42","1.62","1.85"],1,"n = sin((60 + 48.2)/2) / sin(30°) = sin(54.1°) / 0.5 = 0.8107 / 0.5 = 1.62، وهو الزجاج الصوّاني."],
["أدرت طاولة المنشور فازدادت زاوية السقوط الداخلية على الوجه الثاني عن الزاوية الحرجة. اللي بيحصل؟",["يخرج الشعاع أضعف","ينعكس الشعاع كليًا داخل المنشور ولا يخرج","يتضاعف الانحراف"],1,"فوق الزاوية الحرجة لا يوجد شعاع منكسر خارج: الانعكاس الكلي الداخلي يبقي الشعاع داخل الزجاج، فتختفي الصورة من التلسكوب."]];

QUIZ_EN[62]=[["The apex angle of the prism from the two face-reflection readings equals?",["The sum of the two readings","Half the difference of the two readings","The full difference of the two readings"],1,"Each face reflects the beam deflected by the apex angle from the opposite direction, so the difference of the two telescope positions is twice the apex angle, and A is half the difference."],
["Why is the minimum deviation hunted in particular to measure the refractive index?",["Because it is the largest angle on the curve","Because the path there is symmetric, so n comes out in a closed formula from A and Dm alone","Because it occurs at zero incidence"],1,"At the bottom i1 = i2 and r1 = r2 = A/2, so Snell's law gives directly n = sin((A + Dm)/2) / sin(A/2) from just two measurements."],
["A prism of apex 60° has a minimum deviation of 48.2°. The refractive index of its glass?",["1.42","1.62","1.85"],1,"n = sin((60 + 48.2)/2) / sin(30°) = sin(54.1°) / 0.5 = 0.8107 / 0.5 = 1.62, which is flint glass."],
["You turn the prism table and the internal incidence angle on the second face rises above the critical angle. What happens?",["The ray emerges weaker","The ray is totally internally reflected and does not emerge","The deviation doubles"],1,"Above the critical angle there is no refracted ray outside: total internal reflection keeps the ray inside the glass, and the image vanishes from the telescope."]];

NUMGEN[62]=[
()=>{const c=[[60,38.1],[59,37.1],[61,39.1],[60,48.2],[59,52.6],[61,56.0]][ri(0,5)];const n=Math.sin((c[0]+c[1])/2*Math.PI/180)/Math.sin(c[0]/2*Math.PI/180);return _q(T(`منشور زجاجي زاوية رأسه A = ${_n(c[0],0)}° وأصغر انحرافه Dm = ${_n(c[1],1)}°. معامل انكسار زجاجه؟`,`A glass prism has apex angle A = ${_n(c[0],0)}° and minimum deviation Dm = ${_n(c[1],1)}°. The refractive index of its glass?`),_n(n,2),[_n(n+0.11,2),_n(n-0.13,2),_n(1.00,2)],T("n = sin((A + Dm)/2) / sin(A/2).","n = sin((A + Dm)/2) / sin(A/2)."));},
()=>{const c=[[-60,60],[-59,59],[-61,61],[-58,62],[62,-58]][ri(0,4)];const A=Math.abs(c[1]-c[0])/2;return _q(T(`قراءتا التلسكوب لانعكاسي وجهي رأس منشور: ${_n(c[0],0)}° و${_n(c[1],0)}°. زاوية الرأس A؟`,`The telescope readings for the reflections of the two faces of a prism apex: ${_n(c[0],0)}° and ${_n(c[1],0)}°. The apex angle A?`),_n(A,0)+"°",[_n(A*2,0)+"°",_n(A-10,0)+"°",_n(A+15,0)+"°"],T("زاوية الرأس نصف الفرق بين قراءتي الانعكاس.","The apex angle is half the difference of the two reflection readings."));},
()=>{const c=[[1.51,60],[1.62,60],[1.51,59],[1.68,61],[1.56,60]][ri(0,4)];const Dm=2*Math.asin(c[0]*Math.sin(c[1]/2*Math.PI/180))*180/Math.PI-c[1];return _q(T(`منشور من زجاج معامل انكساره ${_n(c[0],2)} وزاوية رأسه ${_n(c[1],0)}°. زاوية أصغر انحرافه؟`,`A prism of glass of refractive index ${_n(c[0],2)} and apex angle ${_n(c[1],0)}°. Its angle of minimum deviation?`),_n(Dm,1)+"°",[_n(Dm+6,1)+"°",_n(Dm-7,1)+"°",_n(Dm*1.4,1)+"°"],T("من n = sin((A + Dm)/2) / sin(A/2) يخرج (A + Dm)/2 = asin(n sin(A/2)).","From n = sin((A + Dm)/2) / sin(A/2), (A + Dm)/2 = asin(n sin(A/2))."));}];
