
"use strict";
(function(){
var W2=window.__ORB_W2,L=W2.L;
/* ============ WORLD 4: Hecht — Optics ============ */
var HECHT=[
{t:L("طبيعة الضوء: الانعكاس والانكسار","Nature of light: reflection and refraction"),ch:"Hecht — Optics, Ch. 3–5",
 read:L("قانون سنيل هو مفتاح كل بصريات هندسية، والانعكاس الكلي الداخلي هو مبدأ الألياف الضوئية التي تحمل إنترنت العالم. ستقيس معامل الانكسار بالمنشور والسائل بنفسك.",
        "Snell's law unlocks all geometrical optics; total internal reflection is the principle of the optical fibres carrying the world's internet."),
 lessons:[L("قانونا الانعكاس والانكسار وقانون سنيل","Reflection, refraction and Snell's law"),
   L("الزاوية الحرجة والانعكاس الكلي الداخلي","Critical angle and total internal reflection"),
   L("المنشور والانحراف الأصغر والتشتت","Prism, minimum deviation and dispersion"),
   L("الألياف الضوئية والفتحة العددية","Optical fibres and numerical aperture")],
 exps:[62,86,48],
 quiz:[{q:L("زاوية حرجة لزجاج معامل انكساره 1.5 مع الهواء تقريبًا؟","Critical angle for glass n=1.5 against air is about?"),
   o:["41.8°","48.2°","30°","60°"],a:0,why:"sin θc=1/1.5 → θc≈41.8°."},
  {q:L("في الانعكاس الكلي الداخلي ينتقل الضوء من وسط؟","Total internal reflection occurs going from a medium of?"),
   o:[L("أقل كثافة ضوئية إلى أعلى","Lower to higher index"),L("أعلى كثافة ضوئية إلى أقل","Higher to lower index"),
      L("متساويين","Equal index"),L("الفراغ فقط","Vacuum only")],a:1,
   why:L("يشترط n1>n2 وزاوية سقوط أكبر من الحرجة.","It requires n1>n2 and incidence beyond the critical angle.")}]},
{t:L("العدسات والمرايا وتكوين الصور","Lenses, mirrors and image formation"),ch:"Hecht — Optics, Ch. 5–6",
 read:L("معادلة العدسة الرقيقة واحدة للعدسات والمرايا، ورسم الأشعة يجعل الصورة مرئية قبل حسابها. جرّب مختبر العدسة التفاعلي أسفل ثم طبّق في تجارب البعد البؤري.",
        "One thin-lens equation serves lenses and mirrors; ray tracing makes the image visible before you compute it."),
 lessons:[L("معادلة العدسة الرقيقة والتكبير","Thin-lens equation and magnification"),
   L("رسم الأشعة الثلاثة الرئيسية","The three principal rays"),
   L("العدسات المركبة والتلاصق","Compound and contact lenses"),
   L("العيوب البصرية: الزيغ الكروي واللوني","Aberrations: spherical and chromatic")],
 exps:[83,84,85],
 quiz:[{q:L("عدسة بعدها البؤري 10 سم وجسم على 30 سم، موضع الصورة؟","Lens f=10 cm, object at 30 cm: image position?"),
   o:["15 cm","20 cm","7.5 cm","30 cm"],a:0,why:"1/di=1/10−1/30=1/15 → di=15 cm."},
  {q:L("تكبير سالب يعني الصورة؟","Negative magnification means the image is?"),
   o:[L("معتدلة","Upright"),L("مقلوبة","Inverted"),L("خيالية دائمًا","Always virtual"),L("مكبرة دائمًا","Always enlarged")],a:1,
   why:L("إشارة التكبير تخبر عن الاتجاه: سالب يعني مقلوبة.","The sign of magnification gives orientation: negative means inverted.")}]},
{t:L("التداخل","Interference"),ch:"Hecht — Optics, Ch. 9",
 read:L("حين يلتقي شعاعان متماسكان يصنعان هدبًا مضيئة ومظلمة تخبرك بفروق مسار في حدود الطول الموجي. من الأغشية الرقيقة إلى ميكلسون وفابري-بيرو، التداخل هو أدق مسطرة في الفيزياء.",
        "Two coherent beams make bright and dark fringes reporting path differences within a wavelength — the finest ruler in physics."),
 lessons:[L("التماسك وفرق المسار وفرق الطور","Coherence, path and phase difference"),
   L("الأغشية الرقيقة وألوان التداخل","Thin films and interference colours"),
   L("مقياس تداخل ميكلسون وعدّ الهدب","Michelson interferometer and fringe counting"),
   L("حلقات نيوتن وفابري-بيرو","Newton's rings and Fabry–Pérot")],
 exps:[31,32,92,95,93,97,98],
 quiz:[{q:L("فرق مسار يساوي نصف طول موجي يعني تداخلًا؟","A path difference of half a wavelength gives?"),
   o:[L("بنّاءً","Constructive"),L("هدّامًا","Destructive"),L("لا تداخل","No interference"),L("استقطابًا","Polarization")],a:1,
   why:L("نصف موجة فرق طور π: قمة تقابل قاعًا.","Half a wave is a π phase shift: crest meets trough.")},
  {q:L("في ميكلسون، تحريك مرآة λ/2 يزيح النمط بمقدار؟","In Michelson, moving a mirror λ/2 shifts the pattern by?"),
   o:[L("هدبة واحدة","One fringe"),L("نصف هدبة","Half a fringe"),L("هدبتين","Two fringes"),L("لا شيء","Nothing")],a:0,
   why:L("الذهاب والعودة يجعلان فرق المسار λ كاملًا: هدبة واحدة.","Round trip makes the path change a full λ: one fringe.")}]},
{t:L("الحيود","Diffraction"),ch:"Hecht — Optics, Ch. 10",
 read:L("الحيود هو توقيع الطبيعة الموجية عند الحواف والفتحات: الشق المفرد يرسم غلافًا، والشق المزدوج يرسم هدبًا داخله، ومحزوز الحيود يفصل الألوان بدقة المطياف.",
        "Diffraction is the wave signature at edges and apertures; the grating separates colours with spectrometer precision."),
 lessons:[L("حيود الشق المفرد والحد الأدنى الأول","Single-slit diffraction and first minimum"),
   L("الشق المزدوج: هدب يونج","Double slit: Young's fringes"),
   L("محزوز الحيود وقدرة التحليل","Diffraction grating and resolving power"),
   L("حيود الفتحة الدائرية ونمط آيري","Circular aperture and the Airy pattern")],
 exps:[45,88,46,96],
 quiz:[{q:L("عرض هدبة يونج يزداد بزيادة؟","Young fringe width increases with?"),
   o:[L("مسافة الشقين d","Slit separation d"),L("الطول الموجي λ","Wavelength λ"),
      L("عرض الشق","Slit width"),L("شدة المصدر","Source intensity")],a:1,
   why:"Δx=λD/d: يتناسب مع λ وD وعكسيًا مع d."},
  {q:L("أول حد أدنى لحيود شق مفرد عرضه a عند؟","First single-slit minimum, width a, is at?"),
   o:["a sinθ=λ","a sinθ=λ/2","a sinθ=2λ","sinθ=a/λ"],a:0,
   why:L("شرط الحد الأدنى الأول: a sinθ=λ.","First minimum condition: a sinθ=λ.")}]},
{t:L("الاستقطاب","Polarization"),ch:"Hecht — Optics, Ch. 8",
 read:L("الاستقطاب يكشف أن الضوء موجة مستعرضة: قانون مالوس وزاوية بروستر والنشاط الضوئي للسكر كلها قياسات تستطيع تنفيذها على المنصة.",
        "Polarization reveals light as a transverse wave: Malus's law, Brewster's angle and sugar's optical activity are all measurable here."),
 lessons:[L("الاستقطاب الخطي وقانون مالوس","Linear polarization and Malus's law"),
   L("زاوية بروستر والانعكاس المستقطب","Brewster's angle and polarized reflection"),
   L("الانكسار المزدوج والصفائح الموجية","Birefringence and wave plates"),
   L("النشاط الضوئي والبولاريمتر","Optical activity and the polarimeter")],
 exps:[40,99,87],
 quiz:[{q:L("مستقطبان بينهما 60°، نسبة الشدة النافذة؟","Two polarizers at 60°: transmitted fraction?"),
   o:["50%","25%","75%","0%"],a:1,why:"I=I0 cos²60°=I0×0.25."},
  {q:L("عند زاوية بروستر يكون الشعاعان المنعكس والمنكسر؟","At Brewster's angle, reflected and refracted rays are?"),
   o:[L("متوازيين","Parallel"),L("متعامدين","Perpendicular"),L("متطابقين","Coincident"),L("متعاكسين","Opposite")],a:1,
   why:L("خاصية زاوية بروستر: تعامد المنعكس والمنكسر واستقطاب المنعكس كليًا.","At Brewster's angle they are perpendicular and the reflected ray is fully polarized.")}]},
{t:L("الليزر والتماسك والمطيافية","Lasers, coherence and spectroscopy"),ch:"Hecht — Optics, Ch. 12–13",
 read:L("الليزر ضوء متماسك بامتياز، والمطياف يقرأ بصمة كل عنصر من خطوطه الطيفية. هنا تلتقي البصريات بالفيزياء الذرية في تجربة المطياف ومعايرة خطوط الزئبق.",
        "Laser light is coherence par excellence; the spectrometer reads each element's fingerprint from its spectral lines."),
 lessons:[L("الانبعاث المحفز وخصائص الليزر","Stimulated emission and laser properties"),
   L("طول التماسك وزمنه","Coherence length and time"),
   L("المطياف ومعايرته بخطوط معروفة","Spectrometer calibration with known lines"),
   L("تعريف مصباح مجهول من طيفه","Identifying an unknown lamp from its spectrum")],
 exps:[47,100,37,94],
 quiz:[{q:L("أهم ما يميز ضوء الليزر عن المصباح؟","What most distinguishes laser light from a lamp?"),
   o:[L("الشدة فقط","Intensity only"),L("التماسك العالي","High coherence"),
      L("اللون الأبيض","White colour"),L("الحرارة","Heat")],a:1,
   why:L("التماسك المكاني والزماني هو جوهر الليزر.","Spatial and temporal coherence is the essence of the laser.")},
  {q:L("معايرة المطياف تتم بخطوط؟","Spectrometer calibration uses lines of?"),
   o:[L("مصباح مجهول","Unknown lamp"),L("عنصر معلوم كالزئبق","Known element such as mercury"),
      L("ضوء الشمس فقط","Sunlight only"),L("الليزر فقط","Laser only")],a:1,
   why:L("خطوط معلومة الأطوال الموجية ترسم منحنى المعايرة.","Known wavelengths draw the calibration curve.")}]}
,
{t:L("النظرية الكهرومغناطيسية والفوتونات","Electromagnetic theory and photons"),ch:"Hecht — Optics, Ch. 2–3, 13",
 read:L("أساس الكتاب النظري: موجة ماكسويل ومتجه بوينتنج، وضغط الإشعاع وزخم الفوتون، والتدفق الفوتوني، وامتصاص بير-لامبرت الذي يحكم كل قياس طيفي.",
        "The book's theoretical foundation: Maxwell's wave and the Poynting vector, radiation pressure and photon momentum, photon flux, and Beer-Lambert absorption behind every spectroscopic measurement."),
 lessons:[L("الموجة الكهرومغناطيسية ومتجه بوينتنج","Electromagnetic wave and the Poynting vector"),
   L("ضغط الإشعاع وزخم الفوتون","Radiation pressure and photon momentum"),
   L("الفوتونات والتدفق الفوتوني","Photons and photon flux"),
   L("قانون بير-لامبرت والامتصاص","Beer-Lambert law and absorption")],
 exps:[45,55],
 quiz:[{q:L("ضغط إشعاع شعاع شدته 300 W/m² على سطح ماص؟","Radiation pressure of 300 W/m² on an absorbing surface?"),
   o:[L("1 µPa","1 µPa"),L("300 Pa","300 Pa"),L("1 Pa","1 Pa"),L("صفر","Zero")],a:0,
   why:L("P=I/c=300/(3×10⁸)=1 µPa.","P=I/c=300/(3×10⁸)=1 µPa.")},
  {q:L("نفاذية شريحة 50%، نفاذية شريحتين متماثلتين؟","One slab transmits 50%; two identical slabs?"),
   o:[L("25%","25%"),L("50%","50%"),L("صفر","Zero"),L("75%","75%")],a:0,
   why:L("كل شريحة تمرر نصف ما يصلها: 0.5×0.5=0.25.","Each slab passes half of what reaches it: 0.5×0.5=0.25.")}]},
{t:L("بصريات فورييه والهولوغرافي والبصريات اللاخطية","Fourier optics, holography and nonlinear optics"),ch:"Hecht — Optics, Ch. 11–13",
 read:L("فصول الكتاب المتقدمة: العدسة كحاسبة فورييه والترشيح المكاني، والهولوغرام الذي يسجل الطور، وتوليد التوافقية الثانية، وتماسك المصادر الممتدة.",
        "The book's advanced chapters: the lens as a Fourier computer and spatial filtering, the hologram recording phase, second-harmonic generation, and extended-source coherence."),
 lessons:[L("الترشيح المكاني وبصريات فورييه","Spatial filtering and Fourier optics"),
   L("الهولوغرام وشبكة التداخل","Hologram and interference grating"),
   L("البصريات اللاخطية وتوليد التوافقية الثانية","Nonlinear optics and second-harmonic generation"),
   L("التماسك المكاني وحجم المصدر","Spatial coherence and source size")],
 exps:[51,57],
 quiz:[{q:L("حجب مركز مستوى فورييه في منظومة 4f يفعل ماذا بالصورة؟","Blocking the Fourier-plane centre in a 4f system does what?"),
   o:[L("يبرز الحواف ويخفي الخلفية البطيئة","Highlights edges, hides slow background"),L("يظلمها بالتساوي فقط","Only darkens it evenly"),L("يقلبها رأسيًا","Flips it vertically"),L("لا شيء","Nothing")],a:0,
   why:L("المركز يحمل الترددات المنخفضة، وحجبه مرشح تمرير عالٍ.","The centre carries low frequencies; blocking it is a high-pass filter.")},
  {q:L("مضاعفة قدرة الأساسية في توليد التوافقية الثانية تجعل قدرة التوافقية؟","Doubling fundamental power in SHG makes harmonic power?"),
   o:[L("أربع مرات","Four times"),L("ضعفين","Double"),L("ثابتة","Unchanged"),L("ثماني مرات","Eight times")],a:0,
   why:L("P₂ω تتناسب مع مربع القدرة الأساسية.","P₂ω is proportional to fundamental power squared.")}]}
];
function hechtSim(){
 return W2.vwGate("optics",L("سكة البصريات","Optics rail"),
  L("ركّب ليزر ومستقطب وعدسة ومحزوز وشاشة وكاشف على السكة بالترتيب اللي تختاره، شوف النمط محسوبًا من الحيود والاستقطاب، واعمل تجربة مالوس على بنائك لاستخراج شدة المصدر.",
    "Mount laser, polarizer, lens, grating, screen and detector on the rail in your order, see the pattern computed from diffraction and polarization, and run a Malus experiment on your build to extract source intensity."),
  "hcFreeBench","hcFreeMsg");
}
W2.buildHecht=function(){
 W2.bookWorld("scr-hecht",{
  title:L("العالم الرابع: البصريات","World 4: Optics"),
  sub:L("كتاب Hecht في البصريات كاملًا داخل كورس واحد: لكل عنوان درس تجربة قياس خاصة، وامتحان وحدة يفتح اللي بعدها، ودرجة كورس تتجمع من شغلك.",
        "The whole Hecht Optics book in one course: Snell and lenses to interference, diffraction, polarization, lasers, Fourier optics and nonlinear optics."),
  cls:"bk-measure",kicker:"Orbita Book World 4",book:"Optics",
  bookSub:L("البصريات الهندسية والموجية والليزر","Geometrical and wave optics, and lasers"),
  author:"Eugene Hecht",
  about:L("هخت هو مرجع البصريات الأشهر عالميًا، والمنصة غنية بتجارب البصريات المتقدمة: ميكلسون وفابري-بيرو وحلقات نيوتن والمطياف. هنا تجدها مرتبة كفصول كتاب لا كقائمة.",
          "Hecht is the world's best-known optics reference, and the platform is rich in advanced optics experiments, here ordered as book chapters."),
  note:L("الكتاب كاملًا في ٨ وحدات · ٣٢ عنوان درس · ٣٣ تجربة داخل الكتاب منها ورشة العالم الحر · امتحان لكل وحدة.",
         "The whole book in 8 units · 32 lesson titles · 33 book-internal experiments including the free-world workspace · exam per unit."),
  prefix:"hc",units:HECHT,simHTML:hechtSim(),
  onBuild:function(scr){
    var freeBtn=scr.querySelector("#hcFreeBench"),freeMsg=scr.querySelector("#hcFreeMsg");
    if(freeBtn)freeBtn.onclick=function(){
      if(window.__ORB_BOOK_GATE&&!window.__ORB_BOOK_GATE.isUnlocked("scr-hecht")){
        window.__ORB_BOOK_GATE.openGate("scr-hecht","");return;
      }
      freeBtn.disabled=true;
      if(freeMsg)freeMsg.textContent=L("جارٍ فتح ورشة العالم الحر…","Opening the free-world workspace…");
      window.__ORB_LOAD_BOOK_BENCH().then(function(ok){
        freeBtn.disabled=false;
        if(ok&&window.__ORB_BOOK_BENCH){
          if(freeMsg)freeMsg.textContent="";
          window.__ORB_BOOK_BENCH.open("scr-hecht",9,0);
        }else if(freeMsg){
          freeMsg.textContent=L("تعذّر تحميل الورشة دلوقتي. راجع الاتصال وحاول تاني، وباقي الكتاب شغال زي ما هو.","The workspace could not load just now. Check the connection and retry; the rest of the book still works.");
        }
      }).catch(function(){
        freeBtn.disabled=false;
        if(freeMsg)freeMsg.textContent=L("تعذّر تحميل الورشة دلوقتي. راجع الاتصال وحاول تاني.","The workspace could not load just now. Check the connection and retry.");
      });
    };
  }});
};
/* ============ WORLD 5: Cengel — Thermodynamics ============ */
var CENGEL=[
{t:L("مفاهيم أساسية وخصائص المواد","Basic concepts and properties"),ch:"Cengel & Boles — Ch. 1–3",
 read:L("النظام والوسط المحيط وحدود النظام هي لغة الديناميكا الحرارية، والضغط ودرجة الحرارة والحجم النوعي خصائص تحدد الحالة. الكثافة وضغط السوائل وقانون بويل تطبيقاتك الأولى.",
        "System, surroundings and boundary are the language of thermodynamics; pressure, temperature and specific volume fix the state."),
 lessons:[L("النظام المغلق والمفتوح والحجم الضابط","Closed/open systems and control volume"),
   L("الضغط وقياسه","Pressure and its measurement"),
   L("الكثافة والحجم النوعي","Density and specific volume"),
   L("قانون بويل وعلاقات الغاز المثالي","Boyle's law and ideal-gas relations")],
 exps:[6,9,10],
 quiz:[{q:L("ضغط عمق 10 م في ماء عذب تقريبًا فوق الضغط الجوي؟","Gauge pressure 10 m deep in fresh water is about?"),
   o:["1 kPa","98 kPa","10 kPa","980 kPa"],a:1,why:"P=ρgh=1000×9.8×10≈98 kPa."},
  {q:L("عند ثبات الحرارة، مضاعفة حجم غاز مثالي تجعل ضغطه؟","At constant T, doubling ideal-gas volume makes pressure?"),
   o:[L("يتضاعف","Double"),L("ينخفض للنصف","Half"),L("يثبت","Unchanged"),L("يزيد أربعة أضعاف","Quadruple")],a:1,
   why:L("قانون بويل: PV ثابت عند ثبات الحرارة.","Boyle: PV constant at constant T.")}]},
{t:L("الطاقة وانتقال الحرارة","Energy and heat transfer"),ch:"Cengel & Boles — Ch. 2, 16",
 read:L("الحرارة تنتقل بالتوصيل والحمل والإشعاع، وقانون فورييه وقانون ستيفان-بولتزمان يصفان اثنتين منها كميًا. ستقيس التوصيل الحراري والإشعاع بأدوات حقيقية.",
        "Heat moves by conduction, convection and radiation; Fourier's and Stefan–Boltzmann's laws quantify two of them."),
 lessons:[L("أشكال الطاقة والطاقة الداخلية","Forms of energy and internal energy"),
   L("التوصيل وقانون فورييه","Conduction and Fourier's law"),
   L("الحمل الحراري","Convection"),
   L("الإشعاع وقانون ستيفان-بولتزمان","Radiation and Stefan–Boltzmann law")],
 exps:[2,4,74,71],
 quiz:[{q:L("معدل إشعاع جسم أسود يتناسب مع؟","Blackbody radiation rate is proportional to?"),
   o:["T","T²","T⁴","√T"],a:2,why:L("قانون ستيفان-بولتزمان: εσAT⁴.","Stefan–Boltzmann: εσAT⁴.")},
  {q:L("مضاعفة سمك جدار تخفض التوصيل الحراري عبره إلى؟","Doubling wall thickness reduces conduction through it to?"),
   o:[L("النصف","Half"),L("الربع","Quarter"),L("لا يتغير","Unchanged"),L("الضعف","Double")],a:0,
   why:L("Q=kAΔT/L: عكسي مع السمك.","Q=kAΔT/L: inverse in thickness.")}]},
{t:L("القانون الأول: الشغل والحرارة والطاقة الداخلية","First law: work, heat, internal energy"),ch:"Cengel & Boles — Ch. 4–5",
 read:L("القانون الأول محاسبة طاقة صارمة: ما يدخل ناقص ما يخرج يساوي التغير في المخزون. الحرارة النوعية والحرارة الكامنة والمكافئ الميكانيكي للحرارة قياساتك في هذه الوحدة.",
        "The first law is strict energy accounting: in minus out equals the change in storage."),
 lessons:[L("الشغل الحدي وشغل العمود","Boundary and shaft work"),
   L("الحرارة النوعية والإنثالبي","Specific heat and enthalpy"),
   L("الحرارة الكامنة وتغير الطور","Latent heat and phase change"),
   L("المكافئ الميكانيكي للحرارة وقانون جول","Mechanical equivalent of heat and Joule's law")],
 exps:[3,72,75,73,5],
 quiz:[{q:L("حرارة تسخين 1 كجم ماء بمقدار 10 درجات؟ (c=4186)","Heat to warm 1 kg water by 10 K? (c=4186)"),
   o:["4.19 kJ","41.9 kJ","419 kJ","0.42 kJ"],a:1,why:"Q=mcΔT=1×4186×10≈41.9 kJ."},
  {q:L("أثناء انصهار الجليد عند ضغط ثابت، درجة الحرارة؟","During ice melting at constant pressure, temperature?"),
   o:[L("ترتفع باستمرار","Rises steadily"),L("تثبت حتى يكتمل الانصهار","Stays until melting completes"),
      L("تنخفض","Falls"),L("تتذبذب","Oscillates")],a:1,
   why:L("الحرارة تذهب لكسر الروابط لا لرفع الحرارة: حرارة كامنة.","Heat breaks bonds instead of raising T: latent heat.")}]},
{t:L("العمليات الحرارية للغازات","Gas processes"),ch:"Cengel & Boles — Ch. 3, 7",
 read:L("العمليات متساوية الحرارة والضغط والحجم والأديباتية هي لبنات كل دورة حرارية، ومخطط P-V يجعل الشغل مساحة تحت المنحنى تراها بعينك في المختبر التفاعلي.",
        "Isothermal, isobaric, isochoric and adiabatic processes are the bricks of every cycle; on a P–V diagram work is the area under the curve."),
 lessons:[L("العملية متساوية الحرارة","Isothermal process"),
   L("العملية الأديباتية وعلاقة PV^γ","Adiabatic process and PV^γ"),
   L("مخطط الضغط-الحجم والشغل كمساحة","P–V diagram and work as area"),
   L("التمدد الحراري للمواد","Thermal expansion of materials")],
 exps:[10,5,9],
 quiz:[{q:L("في عملية أديباتية، الحرارة المتبادلة؟","In an adiabatic process, heat transfer is?"),
   o:[L("أقصى ما يمكن","Maximum"),L("صفر","Zero"),L("تساوي الشغل دائمًا","Always equals work"),L("سالبة دائمًا","Always negative")],a:1,
   why:L("أديباتي يعني معزولًا حراريًا: Q=0.","Adiabatic means insulated: Q=0.")},
  {q:L("شغل عملية على مخطط P-V يساوي؟","Work on a P–V diagram equals?"),
   o:[L("ميل المنحنى","Slope of curve"),L("المساحة تحت المنحنى","Area under the curve"),
      L("طول المنحنى","Curve length"),L("حاصل ضرب الطرفين","Product of endpoints")],a:1,
   why:"W=∫P dV: مساحة تحت منحنى العملية."}]},
{t:L("القانون الثاني ودورات القدرة","Second law and power cycles"),ch:"Cengel & Boles — Ch. 6–9",
 read:L("القانون الثاني يضع سقفًا لكفاءة أي محرك: كفاءة كارنو بين خزانين لا يستطيع أحد تجاوزها. الإنتروبيا هي مقياس هذا السقف، ودورات رانكين وأوتو وديزل تطبيقاته الهندسية.",
        "The second law caps every engine: no one beats Carnot efficiency between two reservoirs."),
 lessons:[L("الخزان الحراري والمحرك الحراري","Thermal reservoir and heat engine"),
   L("دورة كارنو والكفاءة القصوى","Carnot cycle and maximum efficiency"),
   L("الإنتروبيا واتجاه العمليات","Entropy and process direction"),
   L("دورات رانكين وأوتو وديزل","Rankine, Otto and Diesel cycles")],
 exps:[71,2,73],
 quiz:[{q:L("كفاءة كارنو بين 600K و300K؟","Carnot efficiency between 600 K and 300 K?"),
   o:["50%","100%","25%","75%"],a:0,why:"η=1−Tc/Th=1−300/600=50%."},
  {q:L("محرك كفاءته 100% مستحيل بسبب؟","A 100%-efficient engine is impossible because of?"),
   o:[L("القانون الأول","First law"),L("القانون الثاني","Second law"),
      L("الاحتكاك فقط","Friction only"),L("قانون بويل","Boyle's law")],a:1,
   why:L("القانون الثاني يفرض رفض جزء من الحرارة للخزان البارد.","The second law forces rejecting some heat to the cold reservoir.")}]},
{t:L("التبريد والمضخات الحرارية","Refrigeration and heat pumps"),ch:"Cengel & Boles — Ch. 11",
 read:L("الثلاجة محرك حراري يعمل بالعكس: تنقل الحرارة من البارد إلى الساخن بشغل خارجي، ومعامل أدائها قد يتجاوز الواحد دون خرق أي قانون.",
        "A refrigerator is a heat engine in reverse, moving heat from cold to hot with work input; its COP can exceed one legally."),
 lessons:[L("دورة التبريد بضغط البخار","Vapour-compression refrigeration cycle"),
   L("معامل الأداء COP","Coefficient of performance"),
   L("المضخة الحرارية","Heat pump"),
   L("العزل الحراري وترشيد الطاقة","Insulation and energy saving")],
 exps:[2,4,74],
 quiz:[{q:L("معامل أداء ثلاجة كارنو بين 270K و300K؟","Carnot refrigerator COP between 270 K and 300 K?"),
   o:["9","0.1","1","30"],a:0,why:"COP=Tc/(Th−Tc)=270/30=9."},
  {q:L("COP أكبر من واحد يعني؟","COP above one means?"),
   o:[L("خرق القانون الأول","First law broken"),L("نقل حرارة أكبر من الشغل المبذول","More heat moved than work spent"),
      L("كفاءة فوق 100%","Efficiency over 100%"),L("مستحيل","Impossible")],a:1,
   why:L("الثلاجة تنقل حرارة موجودة أصلًا، لا تصنعها من الشغل وحده.","It moves existing heat; it does not create it from work alone.")}]}
,
{t:L("خصائص المواد النقية والحجم الضابط","Pure substances and control-volume analysis"),ch:"Cengel & Boles — Ch. 3, 5",
 read:L("قلب الكتاب التطبيقي: منحنى التشبع وجداول البخار، وجودة الخليط المشبع، وموازنة الكتلة في الحجم الضابط، وفوهات تحوّل الإنثالبي إلى سرعة.",
        "The book's applied core: saturation curve and steam tables, saturated-mixture quality, control-volume mass balance, and nozzles converting enthalpy to velocity."),
 lessons:[L("ضغط التشبع ودرجة حرارة التشبع","Saturation pressure and temperature"),
   L("الجودة والخليط المشبع","Quality and saturated mixture"),
   L("موازنة الكتلة في الحجم الضابط","Mass balance in a control volume"),
   L("الفوهات والناشرات وطاقة الجريان","Nozzles, diffusers and flow energy")],
 exps:[70,71],
 quiz:[{q:L("ماء يغلي عند ضغط 50 kPa، درجة غليانه؟","Water boiling at 50 kPa boils at about?"),
   o:[L("أقل من 100 °C","Below 100 °C"),L("100 °C تمامًا","Exactly 100 °C"),L("أعلى من 100 °C","Above 100 °C"),L("0 °C","0 °C")],a:0,
   why:L("خفض الضغط يخفض درجة حرارة التشبع.","Lowering pressure lowers saturation temperature.")},
  {q:L("جودة خليط مشبع 0.3 تعني؟","Saturated mixture quality 0.3 means?"),
   o:[L("30% من الكتلة بخار","30% of mass is vapour"),L("30% من الحجم بخار","30% of volume is vapour"),L("الحرارة 30 °C","Temperature 30 °C"),L("الضغط 30 kPa","Pressure 30 kPa")],a:0,
   why:L("الجودة كسر كتلة بخارية فقط.","Quality is vapour mass fraction only.")}]},
{t:L("الإكسرجي والمخاليط والاحتراق والجريان القابل للانضغاط","Exergy, mixtures, combustion and compressible flow"),ch:"Cengel & Boles — Ch. 8, 14, 15, 17",
 read:L("فصول الكتاب الختامية: الإكسرجي كمقياس جودة الطاقة، وسيكرومترية الهواء الرطب، وستوكيومترية الاحتراق، وعدد ماخ واختناق الجريان.",
        "The book's closing chapters: exergy as energy quality, moist-air psychrometrics, combustion stoichiometry, and Mach number with flow choking."),
 lessons:[L("الإكسرجي وتدميرها","Exergy and exergy destruction"),
   L("الرطوبة النسبية والسيكرومترية","Relative humidity and psychrometrics"),
   L("الاحتراق ونسبة الهواء إلى الوقود","Combustion and air-fuel ratio"),
   L("الجريان القابل للانضغاط وعدد ماخ","Compressible flow and Mach number")],
 exps:[72,73],
 quiz:[{q:L("الإكسرجي المدمرة في عملية عكوسة تمامًا؟","Exergy destroyed in a fully reversible process?"),
   o:[L("صفر","Zero"),L("تساوي الشغل","Equals the work"),L("تساوي الحرارة","Equals the heat"),L("لا نهائية","Infinite")],a:0,
   why:L("لا توليد إنتروبيا في العكوس، فلا تدمير إكسرجي.","No entropy generation when reversible, so no exergy destruction.")},
  {q:L("نسبة الهواء إلى الوقود الستوكيومترية للبنزين تقريبًا؟","Stoichiometric air-fuel ratio for gasoline is about?"),
   o:[L("14.7","14.7"),L("1.47","1.47"),L("147","147"),L("0.147","0.147")],a:0,
   why:L("كل كيلوغرام بنزين يحتاج نحو 14.7 kg هواء للاحتراق الكامل.","Each kilogram of gasoline needs about 14.7 kg air for complete combustion.")}]}
];
function cengelSim(){
 return W2.vwGate("thermo",L("المحطة الحرارية","Thermal plant"),
  L("ركّب خزانًا ساخنًا وتوربين أو مكبس أو فوهة ومكثفًا ومضخة في دورة مقفولة، واجه سقف كارنو، واعمل تجربة كفاءة على بنائك لاستخراج حرارة الخزان البارد.",
    "Mount a hot reservoir, turbine, piston or nozzle, condenser and pump in a closed cycle, face the Carnot ceiling, and run an efficiency experiment on your build to extract the cold temperature."),
  "cgFreeBench","cgFreeMsg");
}
W2.buildCengel=function(){
 W2.bookWorld("scr-cengel",{
  title:L("العالم الخامس: الديناميكا الحرارية","World 5: Thermodynamics"),
  sub:L("كتاب Cengel & Boles كاملًا داخل كورس واحد: لكل عنوان درس تجربة قياس خاصة، وامتحان وحدة يفتح اللي بعدها، ودرجة كورس تتجمع من شغلك.",
        "The whole Cengel & Boles book in one course: properties and the first law to Carnot, refrigeration, exergy, combustion and compressible flow."),
  cls:"bk-rashid",kicker:"Orbita Book World 5",book:"Thermodynamics: An Engineering Approach",
  bookSub:L("الديناميكا الحرارية بمنهج هندسي تطبيقي","Thermodynamics with an engineering approach"),
  author:"Yunus A. Cengel · Michael A. Boles",
  about:L("جنغل هو الكتاب الذي يتعلم منه مهندسو العالم الديناميكا الحرارية بأمثلة من الحياة. هنا تتحول أمثلته إلى قياسات تجريها بنفسك: حرارة نوعية، كامنة، إشعاع، وتوصيل.",
          "Cengel is how the world's engineers learn thermodynamics, through life examples — here turned into measurements you run yourself."),
  note:L("الكتاب كاملًا في ٨ وحدات · ٣٢ عنوان درس · ٣٣ تجربة داخل الكتاب منها ورشة العالم الحر · امتحان لكل وحدة.",
         "The whole book in 8 units · 32 lesson titles · 33 book-internal experiments including the free-world workspace · exam per unit."),
  prefix:"cg",units:CENGEL,simHTML:cengelSim(),
  onBuild:function(scr){
    var freeBtn=scr.querySelector("#cgFreeBench"),freeMsg=scr.querySelector("#cgFreeMsg");
    if(freeBtn)freeBtn.onclick=function(){
      if(window.__ORB_BOOK_GATE&&!window.__ORB_BOOK_GATE.isUnlocked("scr-cengel")){
        window.__ORB_BOOK_GATE.openGate("scr-cengel","");return;
      }
      freeBtn.disabled=true;
      if(freeMsg)freeMsg.textContent=L("جارٍ فتح ورشة العالم الحر…","Opening the free-world workspace…");
      window.__ORB_LOAD_BOOK_BENCH().then(function(ok){
        freeBtn.disabled=false;
        if(ok&&window.__ORB_BOOK_BENCH){
          if(freeMsg)freeMsg.textContent="";
          window.__orbCurLesson="scr-cengel:6:0";
          window.__ORB_BOOK_BENCH.open("scr-cengel",9,0);
        }else if(freeMsg){
          freeMsg.textContent=L("تعذّر تحميل الورشة دلوقتي. راجع الاتصال وحاول تاني، وباقي الكتاب شغال زي ما هو.","The workspace could not load just now. Check the connection and retry; the rest of the book still works.");
        }
      }).catch(function(){
        freeBtn.disabled=false;
        if(freeMsg)freeMsg.textContent=L("تعذّر تحميل الورشة دلوقتي. راجع الاتصال وحاول تاني.","The workspace could not load just now. Check the connection and retry.");
      });
    };
  }});
};
})();
