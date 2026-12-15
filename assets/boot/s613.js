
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
 return '<div class="ms-card" style="margin-bottom:20px"><h3>'+
  L("العالم الحر: منضدة بصريات مفتوحة","Free world: open optics bench")+'</h3>'+
  '<p class="small" style="line-height:1.9">'+L("ادخل نفس ورشة التجارب العادية: بدّل عناصر البصريات، اضبط الطول الموجي بإيدك، اقرأ مقياس الجهاز واكتب قراءتك، وبعدين جدول ورسم واستخراج ودرجة. وتحت الورشة استكشاف سريع للعدسة والشق المزدوج ومالوس.","Enter the same workspace as the core experiments: swap optics elements, set wavelength by hand, read the instrument scale and type your reading, then table, graph, extraction and grade. Below the workspace is a quick lens, double-slit and Malus exploration.")+'</p>'+
  '<button type="button" class="btn primary" id="hcFreeBench" style="min-height:56px;width:100%;font-weight:800">'+L("افتح ورشة العالم الحر","Open the free-world workspace")+'</button>'+
  '<p class="small" id="hcFreeMsg" role="status" style="line-height:1.85"></p>'+
  '<h4>'+L("استكشاف سريع: العدسة والشق المزدوج ومالوس","Quick exploration: lens, double slit and Malus")+'</h4>'+
  '<canvas id="hcCanvas" width="920" height="360" style="width:100%;height:auto;background:#071114;border-radius:14px"></canvas>'+
  '<div class="ms-two" style="margin-top:12px">'+
  '<div><label>'+L("البعد البؤري (سم)","Focal length (cm)")+' <b id="hcFv">15</b></label><input type="range" id="hcF" min="8" max="30" step="1" value="15"></div>'+
  '<div><label>'+L("مسافة الجسم (سم)","Object distance (cm)")+' <b id="hcOv">40</b></label><input type="range" id="hcO" min="12" max="80" step="1" value="40"></div>'+
  '<div><label>'+L("الطول الموجي (نانومتر)","Wavelength (nm)")+' <b id="hcWv">550</b></label><input type="range" id="hcW" min="400" max="700" step="5" value="550"></div>'+
  '<div><label>'+L("زاوية المستقطب (درجة)","Polarizer angle (°)")+' <b id="hcPv">30</b></label><input type="range" id="hcP" min="0" max="90" step="1" value="30"></div>'+
  '<div><label>'+L("مسافة الشقين d (مم)","Slit separation d (mm)")+' <b id="hcDv">0.25</b></label><input type="range" id="hcD" min="0.10" max="0.60" step="0.01" value="0.25"></div>'+
  '<div><label>'+L("عرض الشق a (مم)","Slit width a (mm)")+' <b id="hcAv">0.05</b></label><input type="range" id="hcA" min="0.02" max="0.15" step="0.01" value="0.05"></div>'+
  '<div><label>'+L("مسافة الشاشة D (م)","Screen distance D (m)")+' <b id="hcLv">1.0</b></label><input type="range" id="hcL" min="0.4" max="2.0" step="0.1" value="1.0"></div></div>'+
  '<p class="small" id="hcOut" dir="ltr" style="text-align:left"></p></div>';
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
    var cv=scr.querySelector("#hcCanvas"),ctx=cv.getContext("2d");
    var sF=scr.querySelector("#hcF"),sO=scr.querySelector("#hcO"),
        sW=scr.querySelector("#hcW"),sP=scr.querySelector("#hcP"),
        sD=scr.querySelector("#hcD"),sA=scr.querySelector("#hcA"),sL=scr.querySelector("#hcL");
    function draw(){
      var f=+sF.value,so=+sO.value,lam=+sW.value,pol=+sP.value;
      var dmm=+sD.value,amm=+sA.value,Dm=+sL.value;
      scr.querySelector("#hcFv").textContent=f;scr.querySelector("#hcOv").textContent=so;
      scr.querySelector("#hcWv").textContent=lam;scr.querySelector("#hcPv").textContent=pol;
      scr.querySelector("#hcDv").textContent=dmm.toFixed(2);
      scr.querySelector("#hcAv").textContent=amm.toFixed(2);
      scr.querySelector("#hcLv").textContent=Dm.toFixed(1);
      var di=1/(1/f-1/so),m=-di/so;
      var malus=Math.pow(Math.cos(pol*Math.PI/180),2);
      var lamMm=lam*1e-6,fringe=lamMm*(Dm*1000)/dmm,env=lamMm*(Dm*1000)/amm;
      scr.querySelector("#hcOut").textContent=
        "di = "+(isFinite(di)?di.toFixed(1):"∞")+" cm · m = "+(isFinite(m)?m.toFixed(2):"—")+
        " · "+(!isFinite(di)?L("صورة عند اللانهاية","image at infinity"):di>0?L("صورة حقيقية مقلوبة","real inverted image"):L("صورة افتراضية معتدلة","virtual upright image"))+
        " · Malus I/I0 = "+malus.toFixed(3)+
        " · fringe width Δx = λD/d = "+fringe.toFixed(2)+" mm"+
        " · first diffraction minimum x = λD/a = "+env.toFixed(1)+" mm";
      ctx.direction="ltr";ctx.fillStyle="#071114";ctx.fillRect(0,0,920,360);
      /* lens diagram */
      var cx=460,cy=150,sc=4.2;
      ctx.strokeStyle="rgba(140,210,198,.35)";ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(40,cy);ctx.lineTo(880,cy);ctx.stroke();
      ctx.strokeStyle="#7dd3fc";ctx.lineWidth=3;
      ctx.beginPath();ctx.ellipse(cx,cy,10,86,0,0,7);ctx.stroke();
      var ox=cx-so*sc,oh=64;
      ctx.strokeStyle="#f5c542";ctx.lineWidth=4;
      ctx.beginPath();ctx.moveTo(ox,cy);ctx.lineTo(ox,cy-oh);ctx.stroke();
      ctx.fillStyle="#f5c542";ctx.beginPath();
      ctx.moveTo(ox,cy-oh-10);ctx.lineTo(ox-6,cy-oh+4);ctx.lineTo(ox+6,cy-oh+4);ctx.fill();
      [-1,1].forEach(function(sgn){
        ctx.fillStyle="#2fd4a7";ctx.beginPath();ctx.arc(cx+sgn*f*sc,cy,4,0,7);ctx.fill();});
      ctx.fillStyle="#f5c542";ctx.font="700 14px sans-serif";ctx.textAlign="center";
      ctx.fillText(L("جسم","object"),ox,cy+28);
      ctx.fillStyle="#2fd4a7";ctx.fillText("F",cx-f*sc,cy+28);ctx.fillText("F",cx+f*sc,cy+28);
      if(isFinite(di)&&Math.abs(di)<140){
        var ix=Math.max(55,Math.min(875,cx+di*sc)),tipY=cy-m*oh;
        ctx.strokeStyle="#f0ad4e";ctx.lineWidth=4;
        ctx.setLineDash(di<0?[7,6]:[]);
        ctx.beginPath();ctx.moveTo(ix,cy);ctx.lineTo(ix,tipY);ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle="#f0ad4e";ctx.font="700 14px sans-serif";
        ctx.fillText(di>0?L("صورة حقيقية","real image"):L("صورة افتراضية","virtual image"),ix,cy+50);
        ctx.strokeStyle="rgba(245,197,66,.80)";ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(ox,cy-oh);ctx.lineTo(cx,cy-oh);
        if(di>0)ctx.lineTo(ix,tipY);else ctx.lineTo(cx+180,cy-oh+(tipY-(cy-oh))*180/Math.max(1,cx-ix));
        ctx.stroke();
        ctx.beginPath();ctx.moveTo(ox,cy-oh);ctx.lineTo(cx,cy);
        if(di>0)ctx.lineTo(ix,tipY);else ctx.lineTo(cx+180,cy+(tipY-cy)*180/Math.max(1,cx-ix));
        ctx.stroke();
        ctx.beginPath();ctx.moveTo(ox,cy-oh);ctx.lineTo(cx-f*sc,cy);ctx.lineTo(cx,tipY);
        if(di>0)ctx.lineTo(ix,tipY);else ctx.lineTo(cx+180,tipY);
        ctx.stroke();
        if(di<0){
          ctx.strokeStyle="rgba(240,173,78,.75)";ctx.setLineDash([6,6]);
          ctx.beginPath();ctx.moveTo(cx,cy-oh);ctx.lineTo(ix,tipY);ctx.stroke();
          ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(ix,tipY);ctx.stroke();
          ctx.beginPath();ctx.moveTo(cx,tipY);ctx.lineTo(ix,tipY);ctx.stroke();
          ctx.setLineDash([]);
        }
      }else{
        ctx.fillStyle="#9fc4ba";ctx.font="700 14px sans-serif";ctx.textAlign="center";
        ctx.fillText(L("الصورة عند اللانهاية تقريبًا","image near infinity"),cx+190,cy-72);
      }
      /* analyzer visual for Malus value */
      var pa=pol*Math.PI/180,px0=812,py0=78;
      ctx.strokeStyle="#2fd4a7";ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(px0,py0,42,0,7);ctx.stroke();
      ctx.strokeStyle="rgba(167,194,187,.85)";ctx.lineWidth=2;
      for(var pj=-2;pj<=2;pj++){
        ctx.beginPath();
        ctx.moveTo(px0-34*Math.cos(pa)-pj*13*Math.sin(pa),py0-34*Math.sin(pa)+pj*13*Math.cos(pa));
        ctx.lineTo(px0+34*Math.cos(pa)-pj*13*Math.sin(pa),py0+34*Math.sin(pa)+pj*13*Math.cos(pa));
        ctx.stroke();
      }
      ctx.fillStyle="rgba(255,209,102,"+(0.15+0.85*malus)+")";
      ctx.beginPath();ctx.arc(px0,py0,10+16*malus,0,7);ctx.fill();
      ctx.fillStyle="#9fc4ba";ctx.font="700 13px sans-serif";ctx.textAlign="center";
      ctx.fillText(L("محلل مالوس","Malus analyzer"),px0,py0+62);
      ctx.fillStyle="#9fc4ba";ctx.font="700 15px sans-serif";ctx.textAlign="center";
      ctx.fillText(L("عدسة رقيقة","Thin lens")+"  f="+f+" cm",cx,232);
      /* screen pattern: I(x)=cos^2(pi d x/(lambda D)) * sinc^2(pi a x/(lambda D)), x in mm */
      var hue=270-(lam-400)/300*270;
      var halfMm=Math.max(6*fringe,1.6*env),pxMm=400/halfMm;
      function intenAt(xmm){
        var ph=Math.PI*dmm*xmm/(lamMm*Dm*1000),be=Math.PI*amm*xmm/(lamMm*Dm*1000);
        var sinc=be===0?1:Math.sin(be)/be;
        return Math.pow(Math.cos(ph),2)*sinc*sinc;
      }
      for(var x=60;x<860;x++){
        var xmm=(x-460)/pxMm,inten=intenAt(xmm);
        ctx.fillStyle="hsla("+hue+",95%,"+(6+64*inten)+"%,1)";
        ctx.fillRect(x,300,1,34);
      }
      ctx.strokeStyle="rgba(245,197,66,.9)";ctx.lineWidth=2;ctx.beginPath();
      for(var x2=60;x2<860;x2+=2){
        var y2=298-44*intenAt((x2-460)/pxMm);
        if(x2===60)ctx.moveTo(x2,y2);else ctx.lineTo(x2,y2);
      }
      ctx.stroke();
      ctx.fillStyle="#9fc4ba";ctx.font="700 13px sans-serif";
      ctx.fillText("-"+halfMm.toFixed(1)+" mm",92,352);
      ctx.fillText("0",460,352);
      ctx.fillText("+"+halfMm.toFixed(1)+" mm",828,352);
      ctx.fillText(L("نمط الشاشة","Screen pattern")+"  λ="+lam+" nm · d="+dmm.toFixed(2)+" mm · a="+amm.toFixed(2)+" mm · D="+Dm.toFixed(1)+" m",460,248);
    }
    [sF,sO,sW,sP,sD,sA,sL].forEach(function(s){s.addEventListener("input",draw);});
    draw();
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
 return '<div class="ms-card" style="margin-bottom:20px"><h3>'+
  L("العالم الحر: محطة حرارية مفتوحة","Free world: open thermal plant")+'</h3>'
  +'<p class="small" style="line-height:1.9">'+L("ادخل نفس ورشة التجارب العادية: وصّل الخزان الساخن والمكبس والتوربين والخزان البارد، اضبط حرارة الخزان الساخن بإيدك، اقرأ مقياس الكفاءة واكتب قراءتك، وبعدين جدول ورسم واستخراج ودرجة. وتحت الورشة استكشاف سريع للغاز المثالي وكارنو والترمومتر.","Enter the same workspace as the core experiments: connect the hot reservoir, piston, turbine and cold reservoir, set hot-reservoir temperature by hand, read the efficiency scale and type your reading, then table, graph, extraction and grade. Below is a quick ideal-gas, Carnot and thermometer exploration.")+'</p>'
  +'<button type="button" class="btn primary" id="cgFreeBench" style="min-height:56px;width:100%;font-weight:800">'+L("افتح ورشة العالم الحر","Open the free-world workspace")+'</button>'
  +'<p class="small" id="cgFreeMsg" role="status" style="line-height:1.85"></p>'
  +'<h4>'+L("استكشاف سريع: الغاز المثالي وكارنو","Quick exploration: ideal gas and Carnot")+'</h4>'+
  '<canvas id="cgCanvas" width="920" height="340" style="width:100%;height:auto;background:#071114;border-radius:14px"></canvas>'+
  '<div class="ms-two" style="margin-top:12px">'+
  '<div><label>'+L("حرارة الغاز (كلفن)","Gas temperature (K)")+' <b id="cgTv">300</b></label><input type="range" id="cgT" min="200" max="600" step="5" value="300"></div>'+
  '<div><label>'+L("حجم الغاز (لتر)","Gas volume (L)")+' <b id="cgVv">10</b></label><input type="range" id="cgV" min="2" max="24" step="0.5" value="10"></div>'+
  '<div><label>'+L("الخزان الساخن Th (كلفن)","Hot reservoir Th (K)")+' <b id="cgHv">600</b></label><input type="range" id="cgH" min="350" max="900" step="10" value="600"></div>'+
  '<div><label>'+L("الخزان البارد Tc (كلفن)","Cold reservoir Tc (K)")+' <b id="cgCv">300</b></label><input type="range" id="cgC" min="200" max="340" step="5" value="300"></div></div>'+
  '<p class="small" id="cgOut" dir="ltr" style="text-align:left"></p>'+
  '<h3 style="margin-top:18px">'+L("لعبة الترمومتر: الاتزان الحراري والقراءة الصحيحة","Thermometer game: thermal equilibrium and correct reading")+'</h3>'+
  '<p>'+L("اخلط كتلتين من الماء بدرجتي حرارة مختلفتين، واقرأ الترمومتر بنفسك (أقل تدريج 1°م) ثم اكتب قراءتك وافحصها. الحرارة المفقودة من الساخن تساوي المكتسبة للبارد: T=(m₁T₁+m₂T₂)/(m₁+m₂).",
          "Mix two masses of water at different temperatures, read the thermometer yourself (least count 1 °C), type your reading and check it. Heat lost by the hot equals heat gained by the cold: T=(m₁T₁+m₂T₂)/(m₁+m₂).")+'</p>'+
  '<canvas id="cgThermo" width="920" height="300" style="width:100%;height:auto;background:#071114;border-radius:14px"></canvas>'+
  '<div class="ms-two" style="margin-top:12px">'+
  '<div><label>'+L("كتلة الماء الأول (كجم)","First water mass (kg)")+' <b id="cgM1v">0.50</b></label><input type="range" id="cgM1" min="0.1" max="2" step="0.05" value="0.5"></div>'+
  '<div><label>'+L("حرارة الماء الأول (°م)","First water temperature (°C)")+' <b id="cgT1v">80</b></label><input type="range" id="cgT1" min="0" max="100" step="1" value="80"></div>'+
  '<div><label>'+L("كتلة الماء الثاني (كجم)","Second water mass (kg)")+' <b id="cgM2v">0.50</b></label><input type="range" id="cgM2" min="0.1" max="2" step="0.05" value="0.5"></div>'+
  '<div><label>'+L("حرارة الماء الثاني (°م)","Second water temperature (°C)")+' <b id="cgT2v">20</b></label><input type="range" id="cgT2" min="0" max="100" step="1" value="20"></div></div>'+
  '<div class="row" style="gap:10px;margin-top:10px;flex-wrap:wrap;align-items:center">'+
  '<input type="number" id="cgGuess" step="0.5" placeholder="°C" style="min-height:48px;min-width:130px;font-size:18px">'+
  '<button type="button" class="btn" id="cgCheck" style="min-height:48px">'+L("افحص قراءتي","Check my reading")+'</button>'+
  '<span class="small" id="cgVerdict"></span></div>'+
  '<p class="small" id="cgThermoOut" dir="ltr" style="text-align:left"></p></div>';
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
    var cv=scr.querySelector("#cgCanvas"),ctx=cv.getContext("2d");
    var sT=scr.querySelector("#cgT"),sV=scr.querySelector("#cgV"),
        sH=scr.querySelector("#cgH"),sC=scr.querySelector("#cgC");
    var parts=[];for(var i=0;i<46;i++)parts.push({x:Math.random(),y:Math.random(),a:Math.random()*6.28});
    function draw(){
      var T=+sT.value,V=+sV.value,Th=+sH.value,Tc=+sC.value;
      scr.querySelector("#cgTv").textContent=T;scr.querySelector("#cgVv").textContent=V;
      scr.querySelector("#cgHv").textContent=Th;scr.querySelector("#cgCv").textContent=Tc;
      var n=1,R=8.314,P=n*R*T/(V/1000)/1000; /* kPa */
      var eta=1-Tc/Th,cop=Tc/(Th-Tc);
      scr.querySelector("#cgOut").textContent=
        "P = "+P.toFixed(1)+" kPa (1 mol) · Carnot η = "+(eta*100).toFixed(1)+"% · Refrigerator COP = "+cop.toFixed(2);
      ctx.fillStyle="#071114";ctx.fillRect(0,0,920,340);
      /* piston cylinder */
      var x0=70,y0=60,w=360,h=210,pw=w*(V/24);
      ctx.strokeStyle="#7dd3fc";ctx.lineWidth=3;ctx.strokeRect(x0,y0,w,h);
      ctx.fillStyle="rgba(240,173,78,.16)";ctx.fillRect(x0,y0,pw,h);
      ctx.fillStyle="#f0ad4e";ctx.fillRect(x0+pw-8,y0,16,h);
      var sp=Math.sqrt(T/300)*1.6;
      ctx.fillStyle="#ffd75e";
      parts.forEach(function(p){
        p.x+=Math.cos(p.a)*sp/360;p.y+=Math.sin(p.a)*sp/210;
        if(p.x<0||p.x>1){p.a=Math.PI-p.a;p.x=Math.max(0,Math.min(1,p.x));}
        if(p.y<0||p.y>1){p.a=-p.a;p.y=Math.max(0,Math.min(1,p.y));}
        ctx.beginPath();ctx.arc(x0+p.x*pw,y0+p.y*h,3.4,0,7);ctx.fill();
      });
      ctx.fillStyle="#9fc4ba";ctx.font="700 15px sans-serif";ctx.textAlign="center";
      ctx.fillText("Ideal gas  T="+T+" K · V="+V+" L · P="+P.toFixed(0)+" kPa",250,306);
      /* Carnot bars */
      var bx=540,bw=300;
      ctx.fillStyle="#e0655a";ctx.fillRect(bx,70,bw,44);
      ctx.fillStyle="#071114";ctx.fillText("Th = "+Th+" K",bx+bw/2,98);
      ctx.fillStyle="#2fd4a7";ctx.fillRect(bx+bw*(1-eta)/2,150,bw*eta,44);
      ctx.fillStyle="#071114";ctx.fillText("Work η="+(eta*100).toFixed(0)+"%",bx+bw/2,178);
      ctx.fillStyle="#6db3f2";ctx.fillRect(bx+bw*(1-eta)/2,230,bw*(1-eta),44);
      ctx.fillStyle="#071114";ctx.fillText("Tc = "+Tc+" K",bx+bw/2,258);
      ctx.fillStyle="#9fc4ba";ctx.fillText("Carnot engine",bx+bw/2,306);
      if(scr.classList.contains("on"))requestAnimationFrame(draw);
      else setTimeout(function(){requestAnimationFrame(draw);},600);
    }
    [sT,sV,sH,sC].forEach(function(s){s.addEventListener("input",draw);});
    requestAnimationFrame(draw);
    /* thermometer game: equilibrium of two water masses, read to 1 °C */
    var tc=scr.querySelector("#cgThermo"),tx=tc.getContext("2d");
    var gM1=scr.querySelector("#cgM1"),gT1=scr.querySelector("#cgT1"),
        gM2=scr.querySelector("#cgM2"),gT2=scr.querySelector("#cgT2");
    function thermo(){
      var m1=+gM1.value,t1=+gT1.value,m2=+gM2.value,t2=+gT2.value;
      scr.querySelector("#cgM1v").textContent=m1.toFixed(2);
      scr.querySelector("#cgT1v").textContent=t1;
      scr.querySelector("#cgM2v").textContent=m2.toFixed(2);
      scr.querySelector("#cgT2v").textContent=t2;
      var Teq=(m1*t1+m2*t2)/(m1+m2);
      tx.fillStyle="#071114";tx.fillRect(0,0,920,300);
      var x=430,yTop=36,yBot=252,h=yBot-yTop;
      function yOf(t){return yBot-(t/100)*h;}
      tx.strokeStyle="#9fc4ba";tx.lineWidth=3;
      tx.beginPath();tx.moveTo(x-14,yTop);tx.lineTo(x-14,yBot);tx.lineTo(x+14,yBot);tx.lineTo(x+14,yTop);tx.stroke();
      tx.fillStyle="#e0655a";
      tx.fillRect(x-10,yOf(Teq),20,yBot-yOf(Teq));
      tx.beginPath();tx.arc(x,yBot+18,24,0,7);tx.fill();
      tx.font="700 14px sans-serif";tx.textAlign="left";
      for(var t=0;t<=100;t+=5){
        var y=yOf(t),len=(t%10===0)?26:14;
        tx.strokeStyle="#9fc4ba";tx.lineWidth=(t%10===0)?2:1;
        tx.beginPath();tx.moveTo(x+16,y);tx.lineTo(x+16+len,y);tx.stroke();
        if(t%10===0){tx.fillStyle="#cfe8df";tx.fillText(t+" °C",x+50,y+5);
          tx.fillText((t*9/5+32).toFixed(0)+" °F",x+128,y+5);
          tx.fillText((t+273.15).toFixed(0)+" K",x+206,y+5);}
      }
      tx.fillStyle="#cfe8df";tx.textAlign="center";
      tx.fillText("m1="+m1.toFixed(2)+" kg · "+t1+" °C",250,150);
      tx.fillText("m2="+m2.toFixed(2)+" kg · "+t2+" °C",798,150);
      tx.fillText("Read the column: least count 1 °C",460,292);
      scr.querySelector("#cgThermoOut").textContent=
        L("اقرأ مستوى العمود بنفسك واكتب قراءتك، وبعد الفحص تظهر قيمة الاتزان وطريقة حسابها.",
          "Read the column yourself and type your reading; after checking, the equilibrium value and its calculation appear.");
      return Teq;
    }
    [gM1,gT1,gM2,gT2].forEach(function(s){s.addEventListener("input",function(){
      thermo();scr.querySelector("#cgVerdict").textContent="";});});
    scr.querySelector("#cgCheck").onclick=function(){
      var Teq=thermo(),g=parseFloat(scr.querySelector("#cgGuess").value);
      var v=scr.querySelector("#cgVerdict");
      if(!isFinite(g)){v.textContent=L("اكتب قراءتك أولًا","Type your reading first");return;}
      var m1=+gM1.value,t1=+gT1.value,m2=+gM2.value,t2=+gT2.value;
      v.textContent=(Math.abs(g-Teq)<=1)
        ?L("قراءة صحيحة ضمن أقل تدريج: ","Correct within one least count: ")+Teq.toFixed(1)+" °C"
        :L("ليست بعد. القيمة الصحيحة ","Not yet. The correct value is ")+Teq.toFixed(1)+
          L(" °م، قارنها بمستوى العمود والتدريج الأقرب (1°م)."," °C; compare it with the column level and nearest 1 °C mark.");
      scr.querySelector("#cgThermoOut").textContent=
        "T_eq = ("+m1.toFixed(2)+"×"+t1+" + "+m2.toFixed(2)+"×"+t2+") / "+(m1+m2).toFixed(2)+
        " = "+Teq.toFixed(1)+" °C = "+(Teq*9/5+32).toFixed(1)+" °F = "+(Teq+273.15).toFixed(1)+" K";
    };
    thermo();
  }});
};
})();
