
"use strict";
/* ============================================================
   BATCH 13 (Exps 31, 32 and 45): three optics benches on the
   same lab engine. Exp 31 hunts the angle of a thin film
   interference minimum on a ROTATING STAGE SCALE (a bench
   readout drawn in the scene, not a new registry instrument)
   and reads the reflected intensity on an INTENSITY PANEL in
   the light meter family, in arbitrary units (a readout
   style of the panel, like the ohmmeter of batch 12, not a
   separate registry instrument). Exp 32 reads wedge film
   fringe positions on a TRAVELLING SCALE drawn in the scene
   (millimetre scale, 0.1 mm estimation) and the wedge end
   thickness on the kit MICROMETER. Exp 45 measures a double
   slit span on the kit RULER scale rendered at the screen
   (millimetre graduations, positions estimated to 0.5 mm).
   Descriptors are merged into LAB_DEFS and builders into
   LAB_BENCH_BUILDERS below, so the existing routing picks
   them up with no other system change. True constants stay
   hidden until each bench's extraction panel. The ruler and
   micrometer data sheets gain the new experiment links.

   CALIBRATION (audited over the full generatable parameter
   space, perfect readings at the instruments' real
   granularity, worst case on every learner-visible
   comparison kept at or under 3.5 percent):
   Exp 31: the film materials (n = 1.33, 1.38, 1.40, 1.46),
   the stated sources (532, 546, 589, 633 nm), the minimum
   orders m = 2 and 3, and the extremum angle drawn from 28
   to 52 degrees in quarter degree steps (thickness computed
   from it) were audited over a finer 0.05 degree grid: a
   perfect learner recording every whole degree across the
   dip, or only the seven nearest degrees, with intensities
   rounded to the panel's 0.5 unit step, identifies the
   extremum as the mean of the angles sharing the lowest
   reading; the worst thickness error over all 32 material,
   source and order combinations and every extremum angle is
   0.30 percent. The scan range 10 to 65 degrees holds
   exactly one minimum of the stated order in every session.
   Perfection pass re-audit (2026-12-01): the extraction was
   re-enumerated over EVERY recordable subset (the result
   depends only on the lowest recorded panel value and the
   recorded angles attaining it, plus filler feasibility).
   With the shipped bracket gate alone, a flank-only set that
   never samples near the dip could unlock at 16.21 percent
   thickness error, so the gate now also requires the nearest
   recorded angle on each side of the lowest reading to lie
   within 3 degrees of it, the sampling density the
   instructions teach (fill in one degree at a time around
   the lowest readings). The exact worst case over all 3104
   sessions and every gate passing subset is then 2.50
   percent; honest strategies (full scan, the seven nearest
   degrees, any contiguous run of seven or more) stay at
   0.27 percent. Typed intensities are rounded to the panel's
   0.5 unit least count at record time, so the displayed,
   stored and scored intensity is one and the same number.
   The bench also carries a working shutter on the source
   aperture: closed, the beams leave the scene, the panel
   reads zero and recording is refused.
   Exp 32: the generator draws (liquid, base length, end
   thickness) only from combinations whose fringe spacing
   beta = lambda L / (2 n t) is at least 0.55 mm (two of the
   eighteen combinations fail that floor and are excluded:
   glycerol at L = 80 mm and 0.03 mm, beta = 0.499 mm, and
   sugar solution at L = 80 mm and 0.03 mm, beta = 0.524 mm;
   sixteen combinations are kept). The end thickness is
   generated on the micrometer's own 0.01 mm grid, so a
   perfect micrometer reading is exact; fringe positions are
   read at 0.1 mm granularity and the spacing comes from a
   least squares line. Perfection pass re-audit (2026-12-01):
   the space was re-enumerated exhaustively over all sixteen
   kept combinations, every starting fringe in the 30 mm
   window and every run length from 6 to the 14 row cap, with
   positions rounded to the scale's 0.1 mm at record time;
   the worst wedge angle error is 2.61 percent (sugar
   solution, L = 90 mm, 0.03 mm, six fringes starting at the
   thirteenth fringe), and the thickness at the stated
   distance and the two angle difference carry the same
   relative error, so every learner visible comparison stays
   inside the 3.5 percent rule. There is no colour chart and
   no order identification on this bench: despite the
   experiment title, the learner never matches a colour to a
   wavelength (the dominant wavelength 550 nm is stated) and
   never names an order; the fringes are counted in sequence
   from the record order itself and the thickness at the
   stated distance is computed continuously from the fringe
   angle, so neither the colour step corner nor the order
   slip corner exists here. Recorded positions are stored at
   exactly the 0.1 mm the readout window displays, and the
   typed micrometer reading is rounded to the micrometer's
   0.01 mm least count before any use, so the displayed,
   stored and scored numbers are one and the same. The bench
   also carries a working shutter on the white light lamp:
   closed, the fringes and colour bands leave the scene and
   recording a fringe is refused.
   Exp 45: the generator keeps only (wavelength, slit
   separation, screen distance) combinations whose fringe
   spacing lies between 2.0 and 4.2 mm, and states the span
   order N as the smallest of 6, 7, 8 whose full span 2N
   spacings is at least 32 mm (22 combinations kept). Two
   positions read at 0.5 mm granularity give a span error of
   at most 0.5 mm: over all kept combinations and every
   pattern centre offset, the worst wavelength error is 1.45
   percent.
   ============================================================ */

/* ---------- Intensity panel (light meter family) ----------
   The same digital panel family as the light meter, reading
   reflected intensity in arbitrary units, 0 to 100 in steps
   of 0.5. A readout style of the panel, not a separate
   registry instrument. */
Object.assign(LAB_INSTRUMENTS,{
  intensityMeter(I){
    I=Math.max(0,Math.min(100,Math.round(I*2)/2));
    const txt=(I%1)?I.toFixed(1):(""+I);
    return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة شدة رقمية تعرض شدة الضوء المنعكس بوحدات اختيارية","A digital intensity panel displaying the reflected intensity in arbitrary units")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">INTENSITY</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="180" y="95" text-anchor="middle">${txt}</text>
    <text class="dig-unit" x="292" y="95" text-anchor="middle">a.u.</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142">0 - 100 a.u.</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 0.5 a.u.</text>
  </svg>`;
  }
});

/* ---------- Exp 31 bench code (moved to labs/exp31.v1.js) ----------
   The thin film bench engine (LAB_FILM, filmCosT, filmTrueI,
   filmPanelI, film2Smp, film2PanelI, filmExtract, film2ArmPos,
   film2KnobPos, film2SceneInner, buildFilmBench, paintFilmData)
   lives in labs/exp31.v1.js (Lab System V2) and is loaded on
   demand by the Lab System V2 loader for experiment 31 in this
   file, exactly as Experiment 83's bench lives in
   labs/exp83.v1.js, Experiment 62's in labs/exp62.v1.js,
   Experiment 40's in labs/exp40.v1.js, Experiment 86's in
   labs/exp86.v1.js, Experiment 84's in labs/exp84.v1.js and
   Experiment 85's in labs/exp85.v1.js. What stays in this
   monolith for Experiment 31, and why: the LAB_DEFS[31]
   descriptor with its init and instructions (platform registry
   data; its init runs only through startBenchLab, which the
   loader wraps, so LAB_FILM and filmCosT exist by then), the
   theory, quiz and numeric content for 31, the intensity panel
   registry entry (LAB_INSTRUMENTS.intensityMeter, platform
   registry data defined beside the bench, not bench code),
   and the fs31 workspace shell, accordion prep contract and
   prediction, free play, sound and Orbi guidance blocks, which
   read the bench's functions at run time behind their existing
   typeof guards, exactly as the fs83, fs62, fs40, fs86, fs84
   and fs85 shells read their modules' functions. One shared
   primitive also stays in this monolith, directly below:
   filmScrew, the screw glyph, is called directly by other
   experiments' benches (Experiment 32's wedge scene,
   Experiment 45's slit scene and their flagship rebuilds, and
   later benches), so it remains a monolith global and the
   Exp 31 module's scene reads it at run time, exactly as the
   inline code did. No other film helper is called directly by
   any other experiment's bench. */
function filmScrew(x,y){return `<g><circle cx="${x}" cy="${y}" r="2.6" class="b13-screw"/><line x1="${(x-1.8).toFixed(1)}" y1="${y}" x2="${(x+1.8).toFixed(1)}" y2="${y}" class="b13-screwslot"/></g>`;}

/* ---------- Exp 32 bench code (moved to labs/exp32.v1.js) ----------
   The wedge bench engine (LAB_WEDGE, wedgeCombos, wedgeSceneSVG,
   wedgeSideSVG, buildWedgeBench, paintWedgeData, wedge2Smp,
   wedgeExtract, WEDGE2, wedge2HairX, wedge2PosFromX, wedge2MicroX,
   wedge2MicroFromX, WEDGE2KNOB, WEDGE2LIQCOL, wedge2SceneInner,
   buildWedge2Bench, paintWedge2Data) lives in labs/exp32.v1.js
   (Lab System V2) and is loaded on demand by the Lab System V2
   loader for experiment 32 in this file, exactly as Experiment
   31's bench lives in labs/exp31.v1.js, Experiment 83's in
   labs/exp83.v1.js, Experiment 62's in labs/exp62.v1.js,
   Experiment 40's in labs/exp40.v1.js, Experiment 86's in
   labs/exp86.v1.js, Experiment 84's in labs/exp84.v1.js and
   Experiment 85's in labs/exp85.v1.js. What stays in this
   monolith for Experiment 32, and why: the LAB_DEFS[32]
   descriptor with its init and instructions (platform registry
   data; its init runs only through startBenchLab, which the
   loader wraps, so LAB_WEDGE and wedgeCombos exist by then), the
   theory, quiz and numeric content for 32, the micrometer
   registry entry (LAB_INSTRUMENTS.micrometer, platform registry
   data the bench reads at run time, not bench code), and the
   fs32 workspace shell, accordion prep contract and prediction,
   free play, sound and Orbi guidance blocks, which read the
   bench's functions at run time behind their existing typeof
   guards, exactly as the fs83, fs62, fs40, fs86, fs84, fs85 and
   fs31 shells read their modules' functions. One shared
   primitive also stays in this monolith, directly above:
   filmScrew, the screw glyph, is called directly by other
   experiments' benches (Experiment 31's film scenes, Experiment
   45's slit scenes and their flagship rebuilds, and later
   benches), so it remains a monolith global and the Exp 32
   module's wedge scenes read it at run time, exactly as the
   inline code did. No wedge helper is called directly by any
   other experiment's bench. */

/* ---------- Exp 45 bench code (moved to labs/exp45.v1.js) ----------
   The double slit bench engine (LAB_SLIT, slitDy, slitN,
   slitCombos, slitStops, slitSceneSVG, buildSlitBench,
   paintSlitData, slit2Smp, slitExtract, SLIT2, slit2ScrX,
   slit2MarkerFromX, slit2Tx, slit2BracketHW, slit2SetD,
   slit2SceneInner, buildSlit2Bench, paintSlit2Data) lives in
   labs/exp45.v1.js (Lab System V2) and is loaded on demand by
   the Lab System V2 loader for experiment 45 in this file,
   exactly as Experiment 32's bench lives in labs/exp32.v1.js,
   Experiment 31's in labs/exp31.v1.js, Experiment 83's in
   labs/exp83.v1.js, Experiment 62's in labs/exp62.v1.js,
   Experiment 40's in labs/exp40.v1.js, Experiment 86's in
   labs/exp86.v1.js, Experiment 84's in labs/exp84.v1.js and
   Experiment 85's in labs/exp85.v1.js. What stays in this
   monolith for Experiment 45, and why: the LAB_DEFS[45]
   descriptor with its init and instructions (platform registry
   data; its init runs only through startBenchLab, which the
   loader wraps, so LAB_SLIT and slitCombos exist by then), the
   theory, quiz and numeric content for 45, and the fs45
   workspace shell, accordion prep contract and prediction,
   free play, sound and Orbi guidance blocks, which read the
   bench's functions at run time behind their existing typeof
   guards, exactly as the fs83, fs62, fs40, fs86, fs84, fs85,
   fs31 and fs32 shells read their modules' functions. One
   shared primitive also stays in this monolith, directly
   above: filmScrew, the screw glyph, is called directly by
   other experiments' benches (Experiment 31's film scenes,
   Experiment 32's wedge scenes and their flagship rebuilds, and
   later benches), so it remains a monolith global and the
   Exp 45 module's slit scenes read it at run time, exactly as
   the inline code did. No slit helper is called directly by
   any other experiment's bench. */

Object.assign(LAB_DEFS,{
  /* Experiment 31: THIN FILMS, rebuilt to the flagship
     paradigm of experiments 83 to 86: one unified workspace
     (the realistic rotating stage scene and a slim toolbar
     whose record button captures the standing angle and the
     panel intensity themselves), the readings table as an
     overlay panel behind the table button, and the graph and
     extraction below the workspace, updating automatically.
     The shipped method, generator values, gates, tolerances
     and scoring are kept exactly: a thin film of a stated
     material and refractive index stands on a rotating stage
     under a stated monochromatic source. The learner turns
     the stage, reads the angle of incidence on the printed
     protractor scale (1 degree granularity) and the reflected
     intensity on the intensity panel (0.5 unit granularity),
     and brackets the stated-order minimum with at least seven
     recorded angles. The bench plots intensity against angle,
     marks the extremum angle from their own rows (the mean of
     the angles sharing the lowest reading), and extracts the
     film thickness from the minimum condition
     2 n t cos(theta_t) = m lambda, the phase rule (one
     reversal, at the denser top surface) stated on the bench.
     The extraction gate also requires the nearest recorded
     angle on each side of the lowest reading to lie within
     3 degrees of it, so a set that never samples near the dip
     cannot unlock. The samples rule of the flagship paradigm
     applies to the films: the dock sample menu holds three of the four
     films of the shipped generator (soap 1.33, magnesium
     fluoride 1.38, silicone oil 1.40, olive oil 1.46), each
     with its own source and order drawn from the generator
     ranges and its own preserved table, graph and extraction,
     and completing any one film satisfies the goal. Direct
     manipulation only: the stage is dragged by hand in
     1 degree steps and the shutter is tapped in the scene;
     there are no sliders and no typed readings anywhere, and
     every record captures the standing stage angle and the
     panel value at that same standing position, the very
     values the printed scale, the magnified strip and the
     panel in the scene draw. A working shutter on the source
     aperture gates the illumination: closed, the beams leave
     the scene, the panel reads zero and recording is refused.
     Generation audit over the full generatable space, run at
     build time against the shipped extractor: the space
     crosses every film, every source, every order and every
     thStar on its 0.25 degree grid (3104 cases), with the
     learner recording the panel reading at every whole degree
     across a bracket around the dip, exactly as the
     instructions direct; the bracket gates pass in every case
     and the worst extracted thickness error is 0.27 percent,
     inside the standing 3.5 percent rule. */
  31:{
    n:31,kind:"bench",
    formula:"2\\,n\\,t\\,\\cos\\theta_t = m\\,\\lambda",
    init(session){
      const perm=()=>{const a=[0,1,2,3];for(let i=a.length-1;i>0;i--){const j=ri(0,i),t2=a[i];a[i]=a[j];a[j]=t2;}return a;};
      const mk=fi=>{
        const f=LAB_FILM.films[fi],src=LAB_FILM.sources[ri(0,LAB_FILM.sources.length-1)],m=LAB_FILM.orders[ri(0,LAB_FILM.orders.length-1)];
        const thStar=28+0.25*ri(0,96);
        return {film:f,src:src,m:m,thStar:thStar,t:m*src.lam/(2*f.n*filmCosT(thStar,f.n)),ang:25,rows:[]};
      };
      const order=perm();
      session.bench={ix:0,tblOpen:false,shut:false,sel:"stage",samples:[mk(order[0]),mk(order[1]),mk(order[2])]};
    },
    instructions:{
      ar:{
        aim:"قياس سماكة غشاء رقيق شفاف من زاوية الحد الأدنى في تداخل الانعكاس. تدير المنصة بيدك وتقرأ زاوية السقوط والشدة المنعكسة، وتحاصر الحد الأدنى بسبع زوايا مسجلة على الأقل من الجانبين، فتستخرج السماكة من زاويتك بشرط الحد الأدنى وقانون سنل وتقارنها بالمقبولة. ثلاث عينات في قائمة العينات، وإكمال أي واحدة يحقق الهدف.",
        idea:"ينعكس الشعاع عن سطحي الغشاء: عن السطح العلوي، حيث يمر الضوء من الهواء إلى الغشاء الأكثف بصريًا، فينقلب طور الموجة بنصف طول موجي؛ وعن السطح السفلي، حيث يعود الضوء إلى الهواء، فلا انقلاب. فرق المسار بين الشعاعين هو ضعف السماكة البصرية مخفضًا بجيب تمام زاوية الانكسار داخله، وباحتساب انقلاب الطور الوحيد يتحقق الهدم الكامل عند 2nt cos θt تساوي mλ فتهبط الشدة إلى حد أدنى. وبإدارتك المنصة تتغير زاوية الانكسار بقانون سنل، فيمر الشرط بالرتبة المعلنة عند زاوية سقوط واحدة خاصة، ومنها تتبع السماكة.",
        steps:[
          "اختر عينتك من قائمة العينات في الدوك وابدأ بالمركبة الآن: لاحظ مادتها ومعامل انكسارها المعلن والطول الموجي المعلن ورتبة الحد الأدنى المعلنة. لكل عينة جدولها ورسمها واستخراجها المحفوظة وحدها، وإكمال أي واحدة يكفي هدف التجربة.",
          "جرّب مصراع المصدر مرة قبل القياس: اضغط مفتاحه الأحمر على جسم المصدر في المشهد فتنقطع الإضاءة وتقرأ اللوحة صفرًا، واضغطه من جديد فتعود الإضاءة والقياس. لا تسجيل يُقبل والمصراع مغلق.",
          "أدر المنصة بيدك: اسحب قرصها أو أحد ذراعيها دائريًا فتدور درجة درجة بين 10 و65 درجة، واقرأ زاوية السقوط على التدريج المطبوع حولها وتحقق منها على التدريج المكبر أسفل المشهد عند موضع الوقوف نفسه. ويمكنك تحديد المنصة بالضغط عليها ثم تدويرها بأسهم لوحة المفاتيح.",
          "ابدأ بعيدًا عن القاع حول 25 درجة واضغط زر تسجيل الصف: يثبّت زاوية الوقوف وقراءة اللوحة نفسيهما في جدول العينة. ثم تقدم بخطوات نحو 4 درجات مسجلًا في كل مرة حتى تهبط الشدة ثم تصعد من جديد: صار القاع محاصَرًا.",
          "املأ الدرجات داخل الحصار حول أدنى القراءات حتى تحمل سبع زوايا مسجلة على الأقل، بزاويتين على الأقل في كل جانب من أدنى قراءة، وأقرب زاوية في كل جانب على بعد 3 درجات أو أقل منها.",
          "افتح جدول القراءات من شريط الأدوات وراجع صفوفك: احذف أي صف يكسر نمط الهبوط ثم الصعود وقِسه من جديد، وانظر إلى الرسم أسفل مساحة العمل فتهبط نقاطه نحو الحد الأدنى وتصعد بعيدًا عنه في الجانبين.",
          "اقرأ الاستخراج أسفل مساحة العمل: زاوية الحد الأدنى من صفوفك (متوسط الزوايا المشتركة في أدنى قراءة)، وزاوية الانكسار من قانون سنل، والسماكة من شرط الحد الأدنى، مقابل السماكة المقبولة ونسبة خطئك.",
          "حين تكتمل أي عينة يظهر زر إنهاء التجربة وحفظ النتيجة في استخراجها: ركّب العينة المكتملة التي تريد اعتماد نتيجتها ثم اضغطه."
        ],
        extract:"من أرقامك أنت، ولكل عينة على حدة: تأخذ المنصة أدنى قراءة شدة في صفوفك وتتوسط الزوايا المشتركة فيها فتكون زاوية الحد الأدنى من بياناتك، ثم تحسب زاوية الانكسار داخل الغشاء بقانون سنل، ثم السماكة من شرط الحد الأدنى للرتبة المعلنة: الرتبة في الطول الموجي مقسومة على ضعف معامل الانكسار في جيب تمام زاوية الانكسار، وتقارنها بالسماكة المقبولة مع نسبة خطئك. والبوابات معلنة وصادقة: لا تسجيل والمصراع مغلق لأن اللوحة عندئذ تقرأ صفرًا من العتمة لا من التداخل؛ ولا استخراج قبل سبع زوايا تحاصر الحد الأدنى بزاويتين على الأقل في كل جانب وفجوات لا تتجاوز 3 درجات حول أدنى قراءة، لأن قاعًا لم يُحاصَر من الجانبين قد يكون أي نقطة على منحدر المنحنى لا قاعه.",
        watch:"أخطاء شائعة: التسجيل والمصراع مغلق، فاللوحة تقرأ صفرًا من غياب الضوء والمنصة ترفض التسجيل. والتقدم بخطوات واسعة وحدها من غير ملء الدرجات حول القاع، فتبقى فجوة أكبر من 3 درجات بجانب أدنى قراءة ويظل الاستخراج مغلقًا. والوقوف عند أول قراءة منخفضة وتسميتها القاع من غير قراءات أعلى منها في الجانبين، فالقاع موضع محاصَر لا أول انخفاض. وقراءة الزاوية من التدريج المكبر وحده: مؤشرة الذراع على التدريج المطبوع والتدريج المكبر يرسمان موضع الوقوف نفسه واتفاقهما هو فحصك. والخلط بين العينات: لكل عينة مصدرها ورتبتها وصفوفها وحدها، فتأكد أن العينة قيد القياس هي التي تقيسها قبل التسجيل."
      },
      en:{
        aim:"To measure the thickness of a thin transparent film from the angle of the minimum in reflection interference. You turn the stage by hand, read the angle of incidence and the reflected intensity, and bracket the minimum with at least seven recorded angles from both sides. The thickness is then extracted from your own angle through the minimum condition and Snell's law, and compared with the accepted value. Three samples stand in the sample menu, and completing any one of them meets the goal.",
        idea:"The beam reflects from the two surfaces of the film: from the top surface, where light passes from air into the optically denser film, the phase of the wave is reversed by half a wavelength; and from the bottom surface, where the light returns to air, there is no reversal. The path difference between the two beams is twice the optical thickness of the film, reduced by the cosine of the refraction angle inside it, and counting the single phase reversal, complete destruction occurs where 2nt cos θt equals mλ and the reflected intensity falls to a minimum. As you turn the stage, the refraction angle changes by Snell's law, so the condition meets the stated order at one special angle of incidence, and the thickness follows from that angle.",
        steps:[
          "Choose your sample from the dock sample menu and start with the one fitted now: note its material, its stated refractive index, the stated wavelength and the stated order of the minimum. Every sample keeps its own table, graph and extraction, and completing any one is enough for the goal.",
          "Try the source shutter once before measuring: tap its red switch on the body of the source in the scene and the illumination is cut and the panel reads zero; tap it again and the illumination and the measurement return. No recording is accepted while the shutter is closed.",
          "Turn the stage by your hand: drag its disc or one of its arms in a circle and it turns degree by degree between 10 and 65 degrees; read the angle of incidence on the printed scale around it and confirm it on the magnified scale at the bottom of the scene, at the standing position itself. You can also select the stage with a tap and turn it with the keyboard arrow keys.",
          "Start well to one side of the dip, around 25 degrees, and press the record row button: it fixes the standing angle and the panel reading themselves in the table of the sample. Then step in strides of about 4 degrees, recording as you go, until the intensity has fallen and risen again: the dip is bracketed.",
          "Fill in the degrees inside the bracket around the lowest readings until you hold at least seven recorded angles, with at least two on each side of the lowest reading and the nearest angle on each side within 3 degrees of it.",
          "Open the readings table from the toolbar and review your rows: delete any row that breaks the pattern of falling then climbing and remeasure it, and look at the graph below the workspace, whose points should fall toward the minimum and climb away on both sides.",
          "Read the extraction below the workspace: the extremum angle from your own rows (the mean of the angles sharing the lowest reading), the refraction angle from Snell's law, and the thickness from the minimum condition, against the accepted thickness and your percentage error.",
          "When any sample is complete, the finish the experiment and save my result button appears in its extraction: fit the completed sample whose result you want to adopt, then press it."
        ],
        extract:"From your own numbers, and for each sample separately: the bench takes the lowest intensity reading in your rows and averages the angles that share it, giving the extremum angle from your data; it then computes the refraction angle inside the film by Snell's law, and the thickness from the minimum condition of the stated order: the order times the wavelength divided by twice the refractive index times the cosine of the refraction angle, compared with the accepted thickness with your percentage error. The gates are stated and honest: no recording while the shutter is closed, because the panel then reads zero from darkness, not from interference; and no extraction before seven angles bracketing the minimum, with at least two on each side and gaps of no more than 3 degrees around the lowest reading, because a dip that was never bracketed could be any point on the slope of the curve, not its bottom.",
        watch:"Common mistakes: recording with the shutter closed, for the panel reads zero from the absence of light and the bench refuses the recording. Stepping in wide strides only, without filling in the degrees around the dip, so a gap wider than 3 degrees remains beside the lowest reading and the extraction stays locked. Stopping at the first low reading and calling it the bottom without higher readings on both sides of it, for the bottom is a bracketed position, not the first fall. Reading the angle from the magnified scale alone: the pointer on the printed scale and the magnified scale draw the same standing position, and their agreement is your check. And mixing up the samples: every sample has its own source, order and rows alone, so make sure the sample in use is the one you are measuring before you record."
      }
    }
  },
  /* Experiment 32: FILM THICKNESS FROM INTERFERENCE
     COLOURS, rebuilt to the flagship paradigm of experiments
     83 to 86 and 31 and 62: one unified workspace (the
     realistic wedge bench scene and a slim toolbar whose
     record button captures the standing crosshair position
     itself), the readings table as an overlay panel behind
     the table button, and the graph and extraction below the
     workspace, updating automatically. The shipped method,
     generator values, gates, tolerances and scoring are kept
     exactly: a wedge film of a stated liquid between two
     glass plates under white light of stated dominant
     wavelength 550 nm. The learner drags the crosshair of a
     travelling scale by hand in 0.1 mm steps, aligns it on
     successive dark fringes and reads their positions on the
     printed millimetre scale, the magnified strip and the
     readout window, all drawn at the standing position; at
     least six fringes in order are recorded, and the bench
     takes the fringe spacing from the least squares line
     through their positions. The wedge end thickness is read
     by eye on the micrometer drawn in the scene, closed on
     the spacer, and the learner sets that reading by
     dragging a marker on the magnified micrometer strip and
     tapping the micrometer to fix it, giving a second wedge
     angle; the extraction compares the fringe based angle
     with the micrometer based angle and gives the film
     thickness at a stated distance from the edge from the
     fringe order there, with the shipped score (the mean of
     the angle difference and the thickness error). The
     samples rule of the flagship paradigm applies to the
     wedges: the dock sample menu holds three wedge samples drawn from
     the shipped generator (the three liquids, base lengths
     80, 90 and 100 mm, end thicknesses 0.02 and 0.03 mm,
     fringe spacing at least 0.55 mm), each with its own
     preserved table, graph and extraction, and completing
     any one sample satisfies the goal. Direct manipulation
     only: the crosshair and the reading marker are dragged
     by hand and the shutter and the micrometer are tapped in
     the scene; there are no sliders and no typed readings
     anywhere. Generation audit over the full generatable
     space, run at build time against the shipped extractor:
     all 16 generator combos crossed with every starting
     fringe and every record count from 6 to 14, the learner
     recording the standing position rounded to the scale's
     0.1 mm step and fixing the exact micrometer reading; the
     worst extracted angle and thickness error is 2.61
     percent, inside the standing 3.5 percent rule. */
  32:{
    n:32,kind:"bench",
    formula:"\\beta = \\lambda / (2\\,n\\,\\alpha)",
    init(session){
      const cs=wedgeCombos();
      const shuffled=cs.map((c,i)=>i);
      for(let i=shuffled.length-1;i>0;i--){const j=ri(0,i),t2=shuffled[i];shuffled[i]=shuffled[j];shuffled[j]=t2;}
      const picked=[],usedLiq=new Set();
      shuffled.forEach(ci=>{if(picked.length<3&&!usedLiq.has(cs[ci].liq)){picked.push(cs[ci]);usedLiq.add(cs[ci].liq);}});
      shuffled.forEach(ci=>{if(picked.length<3&&picked.indexOf(cs[ci])<0)picked.push(cs[ci]);});
      const mk=c=>({liq:LAB_WEDGE.liquids[c.liq],L:c.L,tEnd:c.tEnd,beta:c.beta,alpha:c.tEnd/c.L,xs:[15,20,25][ri(0,2)],pos:2,rows:[],microPos:0,micro:null});
      session.bench={ix:0,tblOpen:false,shut:false,sel:"hair",samples:picked.map(mk)};
    },
    instructions:{
      ar:{
        aim:"قياس سماكة غشاء سائل إسفيني من تباعد أهدابه الداكنة التي تقيسها بنفسك على مسطرة متنقلة، مع قياس مستقل لزاوية الإسفين نفسها على الميكرومتر. تحاذي الشعيرة على عشرة أهداب متتالية على الأقل وتسجل مواضعها، وتثبّت قراءتك لسماكة فاصل الطرف، فيستخرج تباعدك وزاويتك بطريقتين وسماكة الغشاء عند المسافة المعلنة مقابل المقبولة. ثلاث عينات في قائمة العينات، وإكمال أي واحدة يحقق الهدف.",
        idea:"يلتقي لوحان زجاجيان على طول حافة واحدة ويفصل بينهما عند الطرف البعيد فاصل رقيق، فالسائل المحصور بينهما غشاء إسفيني سماكته تنمو بانتظام من الصفر عند الحافة. ينعكس الضوء عن وجهي الغشاء فيتداخل الشعاعان، وبانقلاب طور واحد عند الوجه الأعلى يتحقق الهدم حيث تساوي ضعف السماكة البصرية عددًا كاملًا من الأطوال الموجية، فتقف الأهداب الداكنة على تباعدات متساوية يقيس كل منها زاوية الإسفين من العلاقة بين التباعد والطول الموجي ومعامل الانكسار. وقياس ثانٍ مستقل للزاوية نفسها يأتي من الطرف: سماكة الفاصل على الميكرومتر مقسومة على طول القاعدة المعلن، فإذا اتفقت الزاويتان كان قياسك صادقًا، والسماكة عند أي مسافة من الحافة هي زاوية الإسفين في تلك المسافة.",
        steps:[
          "اختر عينتك من قائمة العينات في الدوك وابدأ بالمركبة الآن: لاحظ سائلها ومعامل انكساره المعلن وطول قاعدتها المعلن والمسافة التي تُطلب سماكتها عندها. لكل عينة جدولها ورسمها واستخراجها المحفوظة وحدها، وإكمال أي واحدة يكفي هدف التجربة.",
          "جرّب مصراع مصباح الضوء الأبيض مرة قبل القياس: اضغط مقبضه الأحمر على جسم المصباح في المشهد فتنقطع الإضاءة وتختفي الأهداب، واضغطه من جديد فتعود. لا تسجيل يُقبل والمصراع مغلق.",
          "اسحب شعيرة المسطرة المتنقلة بيدك أفقيًا فتتحرك بخطوات 0.1 mm على امتداد 30 mm، واقرأ موضعها على تدريج المليمترات تحت الغشاء وتحقق منه على التدريج المكبر أسفل المشهد وعلى نافذة القراءة أعلى يمين المشهد عند موضع الوقوف نفسه. ويمكنك تحديد الشعيرة بالضغط عليها ثم تحريكها بأسهم لوحة المفاتيح.",
          "حاذِ مركز خط الشعيرة تمامًا على مركز أول هدب داكن ستستخدمه واضغط زر تسجيل الصف فيثبّت موضع الوقوف نفسه في الجدول بوصفه الهدب التالي في التسلسل. ثم انتقل إلى الهدب التالي بالترتيب من غير تخطٍّ وحاذِ وسجّل حتى تحمل عشرة أهداب متتالية على الأقل. لا يُقبل موضع لا يتجاوز آخر موضع مسجل.",
          "اقرأ الميكرومتر المرسوم في المشهد وهو مغلق على فاصل طرف الإسفين: مليمترات الأسطوانة وعلامة نصف المليمتر إن ظهرت وقسم الطارة المحاذي لخط الأسطوانة مضروبًا في 0.01 mm، فالمجموع هو سماكة الطرف.",
          "اسحب علامة قراءة الميكرومتر على شريطها المكبر إلى قراءتك نفسها بخطوات 0.01 mm، ثم اضغط جسم الميكرومتر في المشهد لتثبيتها: تظهر قراءتك المثبتة في لوحة العينة، وهي القياس الثاني لزاوية الإسفين.",
          "افتح جدول القراءات من شريط الأدوات وراجع مواضعك: احذف أي صف يكسر انتظام التباعد وقِسه من جديد، وانظر إلى الرسم أسفل مساحة العمل فتستقيم مواضع الأهداب مقابل أرقامها على خط واحد.",
          "اقرأ الاستخراج أسفل مساحة العمل: تباعدك من ميل خط أفضل مطابقة عبر مواضعك، وزاويتك من الأهداب، وزاوية ثانية من قراءتك المثبتة ونسبة الفرق بينهما، وسماكتك عند المسافة المعلنة مقابل المقبولة ونسبة خطئك. وحين تكتمل أي عينة يظهر زر إنهاء التجربة وحفظ النتيجة في استخراجها: ركّب العينة المكتملة التي تريد اعتماد نتيجتها ثم اضغطه."
        ],
        extract:"من أرقامك أنت، ولكل عينة على حدة: تمرر المنصة خط أفضل مطابقة عبر مواضع أهدابك مقابل أرقامها في التسلسل، فميله هو تباعدك، ومنه زاوية الإسفين بالعلاقة المعلنة مع الطول الموجي الغالب 550 nm ومعامل انكسار السائل المعلن. وبقسمة قراءتك المثبتة على الميكرومتر على طول القاعدة المعلن تأتي زاوية ثانية مستقلة للإسفين نفسه، وتعرض المنصة نسبة الفرق بين الزاويتين فحصًا لصدق قياسك. ثم سماكة الغشاء عند المسافة المعلنة هي زاويتك من الأهداب في تلك المسافة، مقابل السماكة المقبولة ونسبة خطئك، والدرجة تجمع نسبة فرق الزاويتين ونسبة خطأ السماكة معًا. والبوابات معلنة وصادقة: لا تسجيل والمصراع مغلق لأنه لا أهداب من غير ضوء؛ ولا موضع يُسجل إلا متجاوزًا آخر موضع مسجل لأن الأهداب تُقاس بالترتيب؛ ولا استخراج قبل عشرة أهداب مسجلة وقراءة ميكرومتر مثبتة.",
        watch:"أخطاء شائعة: التسجيل والمصراع مغلق، فلا أهداب تُرى أصلًا والمنصة ترفض التسجيل. ومحاذاة الشعيرة على حافة الهدب الداكن لا على مركزه فتنزاح المواضع وتنحرف الزاوية: مركز الخط على مركز الهدب دائمًا. وتخطي هدب في التسلسل أو تسجيل موضع قبل سابقه، فالترتيب جزء من القياس والمنصة ترفض الرجوع. وقراءة الميكرومتر من قسم الطارة وحده ونسيان ما تعرضه الأسطوانة، أو ضغط الميكرومتر قبل سحب العلامة إلى القراءة، فالمثبتة هي موضع العلامة لحظة الضغط. وقراءة موضع الشعيرة من نافذة القراءة وحدها: التدريج المكبر ونافذة القراءة يرسمان موضع الوقوف نفسه واتفاقهما هو فحصك. والخلط بين العينات: لكل عينة سائلها وقاعدتها وصفوفها وقراءتها وحدها."
      },
      en:{
        aim:"To measure the thickness of a liquid wedge film from the spacing of its dark fringes, measured by you on a travelling scale, with a second independent measurement of the same wedge angle on a micrometer. You align the crosshair on at least ten successive dark fringes and record their positions, and fix your reading of the end spacer thickness. The bench extracts your spacing, your angle by two routes, and the film thickness at the stated distance. Three samples stand in the sample menu, and completing any one meets the goal.",
        idea:"Two glass plates meet along one edge and are held apart at the far end by a thin spacer, so the liquid trapped between them is a wedge whose thickness grows uniformly from zero at the edge. Light reflecting from the two faces of the film interferes, and with one phase reversal at the upper face, destruction occurs where twice the optical thickness equals a whole number of wavelengths, so the dark fringes stand at equal spacings, each measuring the wedge angle through the stated relation between the spacing, the wavelength and the refractive index. A second, independent measurement of the same angle comes from the end of the wedge: the spacer thickness on the micrometer divided by the stated base length, so if the two angles agree your measurement is honest, and the thickness at any distance from the edge is the wedge angle times that distance.",
        steps:[
          "Choose your sample from the dock sample menu and start with the one fitted now: note its liquid, its stated refractive index, its stated base length and the distance at which its thickness is asked. Every sample keeps its own table, graph and extraction, and completing any one is enough for the goal.",
          "Try the shutter of the white light lamp once before measuring: tap its red knob on the body of the lamp in the scene and the illumination is cut and the fringes leave the scene; tap it again and both return. No recording is accepted while the shutter is closed.",
          "Drag the crosshair of the travelling scale by your hand sideways and it moves in steps of 0.1 mm across 30 mm; read its position on the millimetre scale under the film and confirm it on the magnified scale at the bottom of the scene and on the readout window at the top right, all at the standing position itself. You can also select the crosshair with a tap and move it with the keyboard arrow keys.",
          "Align the centre of the crosshair line exactly on the centre of the first dark fringe you will use and press the record row button: it fixes the standing position itself in the table as the next fringe in sequence. Then move to the next dark fringe in order, without skipping, align and record, until you hold at least ten successive fringes. A position that does not pass the last recorded position is not accepted.",
          "Read the micrometer drawn in the scene, closed on the spacer at the end of the wedge: the sleeve millimetres, the half millimetre mark if exposed, and the thimble division aligning with the datum line times 0.01 mm; the total is the end thickness.",
          "Drag the micrometer reading marker on its magnified strip to your own reading, in steps of 0.01 mm, then tap the body of the micrometer in the scene to fix it: your fixed reading appears in the sample panel, and it is the second measurement of the wedge angle.",
          "Open the readings table from the toolbar and review your positions: delete any row that breaks the regularity of the spacing and remeasure it, and look at the graph below the workspace, where the fringe positions against their numbers should straighten onto one line.",
          "Read the extraction below the workspace: your spacing from the slope of the best fit line through your positions, your angle from the fringes, a second angle from your fixed reading with the percentage difference between them, and your thickness at the stated distance against the accepted thickness and your percentage error. When any sample is complete, the finish the experiment and save my result button appears in its extraction: fit the completed sample whose result you want to adopt, then press it."
        ],
        extract:"From your own numbers, and for each sample separately: the bench passes the best fit line through your recorded fringe positions against their sequence numbers, and its slope is your fringe spacing, from which the wedge angle follows by the stated relation with the dominant wavelength of 550 nm and the stated refractive index of the liquid. Dividing your fixed micrometer reading by the stated base length gives a second, independent angle for the same wedge, and the bench shows the percentage difference between the two angles as a check on your measurement. The thickness at the stated distance is then your fringe based angle times that distance, against the accepted thickness with your percentage error, and the score combines the percentage difference of the two angles and the percentage error of the thickness. The gates are stated and honest: no recording while the shutter is closed, because there are no fringes without light; no position unless it passes the last recorded position, because the fringes are measured in order; and no extraction before ten recorded fringes and a fixed micrometer reading.",
        watch:"Common mistakes: recording with the shutter closed, for no fringes can be seen at all and the bench refuses the recording. Aligning the crosshair on the edge of a dark fringe instead of its centre, so the positions shift and the angle skews: the centre of the line on the centre of the fringe, always. Skipping a fringe in the sequence or recording a position before its predecessor, for the order is part of the measurement and the bench refuses going backwards. Reading the micrometer from the thimble division alone and forgetting what the sleeve shows, or tapping the micrometer before dragging the marker to the reading, for the fixed reading is the standing position of the marker at the moment of the tap. Reading the crosshair position from the readout window alone: the magnified scale and the readout window draw the same standing position, and their agreement is your check. And mixing up the samples: every sample has its own liquid, base, rows and reading alone."
      }
    }
  },
  /* Experiment 45: DOUBLE SLIT DIFFRACTION AND
     INTERFERENCE, rebuilt to the flagship paradigm of
     experiments 83 to 86 and 31 and 62: one unified
     workspace (the realistic optical bench scene and a slim
     toolbar whose record button captures the standing marker
     position itself), the readings table as an overlay panel
     behind the table button, and the graph and extraction
     below the workspace, updating automatically. The shipped
     method, generator values, gates, tolerances and scoring
     are kept exactly: a laser of hidden wavelength, a double
     slit of stated separation on an optical rail, and a
     screen at a stated distance. The learner drags a marker
     by hand along the front view of the screen and aligns it
     on the bright fringes of stated order plus and minus N
     on the ruler printed at the screen (positions read to
     0.5 mm) and records the two positions; the bench plots
     the two positions against order, takes the fringe
     spacing from the slope of the line through them (the
     span across 2N fringes divided by 2N), and the
     wavelength from lambda = spacing x d / D. The screen
     itself is dragged along the rail to the other audited
     distances of the sample, the pattern rescaling live from
     the same dy and the recorded positions clearing with the
     move. The samples rule of the flagship paradigm applies
     to the slit samples: the tray holds three double slit
     samples drawn from the shipped generator (the 22 combos
     of the fringe spacing band 2.0 to 4.2 mm), each with its
     own preserved positions, graph and extraction, and
     completing any one sample satisfies the goal. Direct
     manipulation only: the marker and the screen are dragged
     by hand and the target brackets and samples are tapped
     in the scene; there are no sliders and no typed readings
     anywhere. See the perfection pass audit note at LAB_SLIT
     above: worst perfect-learner error over all 22
     generatable combos is 1.44 percent. */
  45:{
    n:45,kind:"bench",
    formula:"x = W/5,\\ x = \\lambda D/d,\\ \\lambda = \\mathrm{slope}\\cdot d",
    init(session){
      const defs=(typeof LAB_SLIT!=="undefined"&&LAB_SLIT.SAMPLES)?LAB_SLIT.SAMPLES
        :[{lam:405,d:0.20},{lam:532,d:0.25},{lam:650,d:0.30}];
      const mk=(def,ix)=>(typeof slitSampleState==="function")?slitSampleState(ix)
        :{lam:def.lam,d:def.d,D:0.60,mkL:-3.0,mkR:3.0,selMk:"L",rows:[]};
      session.bench={ix:1,tblOpen:false,sel:"marker",samples:defs.map(mk)};
    },
    instructions:{
      ar:{
        aim:"قياس الطول الموجي لليزر مخفي الطول الموجي بطريقة معمل الجامعة في تجربة يونج: عند أبعاد شاشة من 60 إلى 120 cm في خطوات 10 cm تقيس بعلامتين عرض خمس هدب مضيئة، ومن ميل رسم عرض الهدبة ضد بعد الشاشة تستخرج الطول الموجي.",
        idea:"يمر شعاع الليزر عبر شقين ضيقين فاصلهما المعلن d، فيتراكب الشعاعان على الشاشة: حيث فرق المسار عدد صحيح من الأطوال الموجية هدبة مضيئة، وحيث نصف عدد صحيح ظلام. عرض الهدبة الواحدة x يساوي λD على d، فيتسع كلما ابتعدت الشاشة. قياس هدبة واحدة خطؤه كبير، فنقيس عرض خمس هدب معًا W ثم نقسم على خمسة.",
        steps:[
          "اختر عينة شق مزدوج من قائمة العينات في الدوك: ثلاث عينات بفصل معلن d يساوي 0.20 أو 0.25 أو 0.30 mm، ولكل عينة ليزرها المخفي الطول الموجي ولونه يطابق طوله الموجي وجدولها محفوظ وحده. إكمال أي عينة واحدة يكفي.",
          "ابدأ ببعد الشاشة D يساوي 60 cm: اسحب الشاشة بيدك على السكة أو اختر البعد من مفاتيح المنصة في القائمة الجانبية، والبعد يقرأ على تدريج السكة السنتيمتري من لوحة الشق.",
          "على منظر الشاشة الأمامي حاذِ علامتي القياس بيدك على مركزي الهدبين المضيئين داخل القوسين m = −2 و m = +3، فالمسافة بينهما عرض خمس هدب مضيئة W، واقرأ موضعيهما على مسطرة الشاشة المكبرة لأقرب 0.1 mm.",
          "سجّل بزر التسجيل: يدخل القياس بعرضك الواقف نفسه وعرض الهدبة x يساوي W على 5. علامة خارج مركز هدبها بأكثر من 0.35 mm أو علامتان متقاطعتان يستبعد قياسهما ويُسمّى سببه.",
          "زد بعد الشاشة 10 cm في كل مرة، 70 ثم 80 حتى 120 cm، وحاذِ العلامتين من جديد عند كل بعد لأن الهدب تتسع مع البعد، وسجّل عند كل بعد.",
          "افتح لوحة الجدول بضغطة واحدة لفحص قياساتك: بعد الشاشة D وعرض الخمس هدب W وعرض الهدبة x وحالة كل قياس.",
          "حين تكتمل ستة قياسات محسوبة على الأقل بمدى بعد 50 cm على الأقل يرسم x ضد D تلقائيًا، وخط القانون يمر بالأصل وميله λ على d.",
          "افتح الاستخراج: طولك الموجي هو الميل في فصل الشقين، بالنانومتر، مقابل المقبول ونسبة خطئك، ثم أنهِ التجربة من زر الإنهاء هناك."
        ],
        extract:"ترسم المنصة عرض الهدبة x ضد بعد الشاشة D من قياساتك المحسوبة وتمرر خط القانون بالأصل، وتظهر خطوات الميل بأرقامها: مجموع حواصل ضرب D في x على مجموع مربعات D، والميل يساوي λ على d، فالطول الموجي هو الميل مضروبًا في فصل الشقين، ويقارن بالمقبول مع نسبة الخطأ.",
        watch:"أخطاء شائعة: محاذاة العلامة على حافة الهدب لا مركزها، ونسيان أن العرض المقاس خمسة عروض هدب لا عرض واحد، وقياس كل الأبعاد عند بعد واحد فلا مدى للرسم، والخلط بين فصل الشقين d وبعد الشاشة D في القانون."
      },
      en:{
        aim:"To measure the wavelength of a laser of hidden wavelength by the university laboratory method in Young's experiment: at screen distances from 60 to 120 cm in 10 cm steps you measure with two markers the width of five bright fringes, and from the slope of fringe width against screen distance you extract the wavelength.",
        idea:"The laser beam passes through two narrow slits of stated separation d, and the two beams overlap on the screen: where the path difference is a whole number of wavelengths there is a bright fringe, and where it is a half number, darkness. The width x of one fringe equals lambda D over d, so it widens as the screen moves away. Measuring one fringe carries a large error, so we measure the width W of five fringes together and divide by five.",
        steps:[
          "Choose a double slit sample from the dock sample popover: three samples of stated separation d = 0.20, 0.25 or 0.30 mm, each with its own laser of hidden wavelength whose colour matches its wavelength and its own preserved table. Completing any one sample is enough.",
          "Start with the screen distance D = 60 cm: drag the screen by hand along the rail or choose the distance at the bench switches in the side menu, the distance being read on the centimetre rail scale from the slit plate.",
          "On the front view of the screen, align the two measuring markers by hand on the centres of the bright fringes inside the brackets m = −2 and m = +3, so the distance between them is the width W of five bright fringes, and read their positions on the magnified screen ruler to the nearest 0.1 mm.",
          "Record with the record button: the row enters with your standing width itself and the fringe width x is W over 5. A marker off the centre of its fringe by more than 0.35 mm, or crossed markers, exclude the row with its cause named.",
          "Increase the screen distance by 10 cm each time, 70 then 80 up to 120 cm, align the markers afresh at each distance because the fringes widen with distance, and record at each distance.",
          "Open the table panel with one tap to check your rows: the screen distance D, the width W of five fringes, the fringe width x and the status of every row.",
          "When at least six counted rows spanning at least 50 cm are complete, x against D is drawn automatically, and the line of the law passes through the origin with slope lambda over d.",
          "Open the extraction: your wavelength is the slope times the slit separation, in nanometres, against the accepted value and your percentage error, then finish the experiment from the finish button there."
        ],
        extract:"The bench plots the fringe width x against the screen distance D from your counted rows and passes the line of the law through the origin, showing the slope steps with their numbers: the sum of the products D times x over the sum of the squares of D, the slope equals lambda over d, so the wavelength is the slope multiplied by the slit separation, compared with the accepted value and the percentage error.",
        watch:"Common mistakes: aligning a marker on the edge of a fringe instead of its centre, forgetting that the measured width is five fringe widths and not one, measuring every row at one distance so the graph has no span, and confusing the slit separation d with the screen distance D in the law."
      }
    }
  }
});

/* ============================================================
   OPTICS ROUND O4 FLAGSHIP REBUILDS: Experiments 32 and 45
   rebuilt to the flagship paradigm of experiments 83 to 86
   and 31 and 62. One unified workspace per experiment (the
   realistic apparatus scene and a slim toolbar whose record
   button captures the standing reading itself), the readings
   table as an overlay panel behind the table button, and the
   graph and extraction below the workspace, updating
   automatically. The shipped methods, generator values,
   gates, tolerances and scoring of both experiments are kept
   exactly (see the descriptor comments at LAB_DEFS 32 and
   45). Direct manipulation only: the travelling crosshair
   and the micrometer reading marker of Exp 32 and the marker
   and the sliding screen of Exp 45 are dragged by hand, the
   shutter, the micrometer, the target brackets and the
   samples are tapped in the scene; there are no sliders and
   no typed readings anywhere, and every displayed quantity
   comes from the same formulas the extraction uses.
   ============================================================ */

/* The Exp 32 flagship builder and paint path (buildWedge2Bench,
   paintWedge2Data) moved to labs/exp32.v1.js with the rest of the
   wedge engine; the descriptor above stays in the monolith, as
   Experiment 31's, 83's, 62's and 40's descriptors do. */

/* The Exp 45 flagship builder and paint path (buildSlit2Bench,
   paintSlit2Data) moved to labs/exp45.v1.js with the rest of the
   slit engine; the descriptor above stays in the monolith, as
   Experiment 32's, 31's, 83's, 62's and 40's descriptors do. */

/* ============================================================
   PHASE 2, BATCH 14: Experiments 46, 47 and 48 (optics:
   spectrometer, laser, fibres) as hands-on benches on the
   same lab engine, reusing the kit instruments (the kit
   MICROMETER for the Michelson mirror of Exp 47, screen
   rulers in the manner of Exp 45, and a power readout in
   the light meter panel family for Exp 48, a readout style
   of the panel, not a separate registry instrument).
   Exp 46 reads diffraction angles on a spectrometer degree
   scale through a vernier style readout window at 0.1
   degree granularity. Exp 47 measures a laser spot diameter
   on a screen ruler at two stated rail distances, then a
   Michelson mirror travel on the kit micrometer. Exp 48
   measures a fibre output cone on a screen ruler and the
   output power at stated cut fibre lengths. Descriptors
   are merged into LAB_DEFS and builders into
   LAB_BENCH_BUILDERS below, so the existing routing picks
   them up with no other system change. True constants stay
   hidden until each bench's extraction panel. The ruler,
   micrometer and light meter data sheets gain the new
   experiment links.

   CALIBRATION (audited over the full generatable parameter
   space, perfect readings at the instruments' real
   granularity, worst case on every learner-visible
   comparison kept at or under 3.5 percent):
   Exp 46: grating densities 300, 400, 500 and 600 lines per
   mm, the mercury reference line 546.1 nm read in orders 1
   and 2, and two unknown lines drawn from 404.7, 435.8 and
   579.1 nm, angles rounded to the readout window's 0.1
   degree: the worst calibrated spacing error is 0.22
   percent and the worst unknown wavelength error is 0.60
   percent (300 lines per mm, the 404.7 nm line).
   Exp 47: divergence 10 to 20 mrad in 0.5 mrad steps, exit
   spot diameters 3, 4 and 5 mm, screens at 0.75 and 3.75 m,
   spot edges read to 0.5 mm: the worst divergence error is
   1.59 percent (10.5 mrad, 3 mm exit diameter). The
   coherence mirror travel is generated on the 0.1 mm grid
   and the fringe visibility reaches exactly zero first at
   that travel, so a perfect learner stepping the
   micrometer in 0.05 mm steps finds the washout at the
   true travel exactly.
   Exp 48: numerical apertures 0.20 to 0.40 in 0.02 steps
   at a stated screen distance of 80 mm, cone edges read to
   0.5 mm: the worst NA error is 1.06 percent (NA 0.24).
   Attenuation 0.15 to 0.35 dB per metre in 0.01 steps,
   launched powers 8, 10 and 12 mW, cut lengths 5, 10, 20,
   30 and 40 m, powers read to 0.01 mW and fitted in
   log10: the worst attenuation error is 0.26 percent with
   all five lengths and 0.39 percent for any four of five.
   ============================================================ */

/* ---------- Power meter (light meter panel family) ----------
   The same digital panel family as the light meter, reading
   optical power in milliwatts, 0 to 20 mW in steps of
   0.01 mW. A readout style of the panel, not a separate
   registry instrument. */
Object.assign(LAB_INSTRUMENTS,{
  powerMeter(P){
    P=Math.max(0,Math.min(20,Math.round(P*100)/100));
    return `<svg viewBox="0 0 360 196" role="img" aria-label="${T("لوحة قدرة رقمية تعرض القدرة الضوئية بالملي واط","A digital power panel displaying the optical power in milliwatts")}">
    <rect class="dig-body" x="14" y="10" width="332" height="150" rx="14"/>
    <text class="ins-num-sm" x="180" y="37" text-anchor="middle">OPTICAL POWER</text>
    <rect class="dig-screen" x="52" y="48" width="256" height="66" rx="6"/>
    <text class="dig-num" x="180" y="95" text-anchor="middle">${P.toFixed(2)}</text>
    <text class="dig-unit" x="292" y="95" text-anchor="middle">mW</text>
    <circle cx="68" cy="138" r="5" class="ins-hub"/>
    <text class="ins-num-sm" x="84" y="142">0 - 20 mW</text>
    <text class="ins-lc" x="180" y="186" text-anchor="middle">LC = 0.01 mW</text>
  </svg>`;
  }
});

function b14Screw(x,y){return `<g><circle cx="${x}" cy="${y}" r="2.6" class="b13-screw"/><line x1="${(x-1.8).toFixed(1)}" y1="${y}" x2="${(x+1.8).toFixed(1)}" y2="${y}" class="b13-screwslot"/></g>`;}

/* ---------- Exp 46 bench code (moved to labs/exp46.v1.js) ----------
   The grating spectrometer bench engine (LAB_SPEC, specAng,
   specLines, specTargetOrder, specTargetKey, specGlowF,
   specSceneSVG, spec2Smp, spec2Ang, specTargetName,
   specLineName, spec2Extract, spec2SceneInner, buildSpecBench,
   paintSpec2Data) lives in labs/exp46.v1.js (Lab System V2) and
   is loaded on demand by the Lab System V2 loader for
   experiment 46 in this file, exactly as Experiment 88's bench
   lives in labs/exp88.v1.js, Experiment 45's in
   labs/exp45.v1.js, Experiment 32's in labs/exp32.v1.js,
   Experiment 31's in labs/exp31.v1.js, Experiment 83's in
   labs/exp83.v1.js, Experiment 62's in labs/exp62.v1.js,
   Experiment 40's in labs/exp40.v1.js, Experiment 86's in
   labs/exp86.v1.js, Experiment 84's in labs/exp84.v1.js and
   Experiment 85's in labs/exp85.v1.js. What stays in this
   monolith for Experiment 46, and why: the LAB_DEFS[46]
   descriptor in the Batch 14 descriptor block below, with its
   init and instructions (platform registry data; its init
   runs only through startBenchLab, which the loader wraps,
   so LAB_SPEC exists by then), the theory, quiz and numeric
   content for 46, and the fs46 workspace shell, accordion
   prep contract and prediction, free play, sound and Orbi
   guidance blocks, which read the bench's functions at run
   time behind their existing typeof guards, exactly as the
   fs83, fs62, fs40, fs86, fs84, fs85, fs31, fs32, fs45 and
   fs88 shells read their modules' functions. Two shared
   pieces also stay in this monolith: b14Screw, the batch 14
   screw glyph defined directly above, is called directly by
   other experiments' benches (Experiment 47's laser scenes,
   Experiment 48's fibre scenes, Experiment 37's hydrogen
   spectrometer scenes and later benches), so it remains a
   monolith global and the Exp 46 module's scenes read it at
   run time; and the power meter panel (LAB_INSTRUMENTS
   .powerMeter, platform registry data read by Experiment
   48's bench) stays beside the batch 14 benches, as does
   filmScrew, the shared screw glyph other benches call (the
   Exp 46 bench does not call it). No spec helper is called
   directly by any other experiment's bench: Experiment 62's
   module carries its own prism spectrometer core and
   Experiment 87's bench its own polarimeter core. */

/* ---------- Exp 47 bench code (moved to labs/exp47.v1.js) ----------
   The laser divergence and coherence bench engine (lzGenUnit,
   lzUnit, lzMxMax, laserD, michV, lz2Extract, lz2SceneInner,
   buildLaserBench, paintLaserData) lives in labs/exp47.v1.js
   (Lab System V2) and is loaded on demand by the Lab System V2
   loader for experiment 47 in this file, exactly as Experiment
   46's bench lives in labs/exp46.v1.js, Experiment 88's in
   labs/exp88.v1.js, Experiment 45's in labs/exp45.v1.js,
   Experiment 32's in labs/exp32.v1.js, Experiment 31's in
   labs/exp31.v1.js, Experiment 83's in labs/exp83.v1.js,
   Experiment 62's in labs/exp62.v1.js, Experiment 40's in
   labs/exp40.v1.js, Experiment 86's in labs/exp86.v1.js,
   Experiment 84's in labs/exp84.v1.js and Experiment 85's in
   labs/exp85.v1.js. What stays in this monolith for Experiment
   47, and why: the LAB_DEFS[47] descriptor in the Batch 14
   descriptor block below, with its init and instructions
   (platform registry data; its init is self-contained,
   carrying its own inline unit generator on the same shipped
   grids, and runs only through startBenchLab, which the
   loader wraps, so the module's functions exist by the time
   the bench is built), the theory, quiz and numeric content
   for 47, and the fs47 workspace shell, accordion prep
   contract and prediction, free play, sound and Orbi guidance
   blocks, which read the bench's functions at run time behind
   their existing typeof guards, exactly as the fs83, fs62,
   fs40, fs86, fs84, fs85, fs31, fs32, fs45, fs88 and fs46
   shells read their modules' functions. One shared piece also
   stays in this monolith: b14Screw, the batch 14 screw glyph
   defined directly above the Exp 46 stub, is called directly
   by other experiments' benches (Experiment 48's fibre
   scenes, Experiment 37's hydrogen spectrometer scenes and
   later benches) as well as by Experiment 47's own laser
   scenes, so it remains a monolith global and the Exp 47
   module's scenes read it at run time; filmScrew, the shared
   screw glyph other benches call, also stays in this monolith
   (the Exp 47 bench does not call it). No lz helper is called
   directly by any other experiment's bench: the only readers
   outside the module are Experiment 47's own fs47 shell and
   its Orbi guidance blocks, at run time behind their typeof
   guards, so nothing else had to stay behind for other
   benches. */
/* ---------- Exp 48 bench code (moved to labs/exp48.v1.js) ----------
   The optical fibre bench engine (LAB_FIBRE, fibreTint,
   fibreCart, fibreR, fibreP, fib2Extract, fib2SceneInner,
   buildFibreBench, paintFibreData) lives in
   labs/exp48.v1.js (Lab System V2) and is loaded on demand
   by the Lab System V2 loader for experiment 48 in this
   file, exactly as Experiment 87's bench lives in
   labs/exp87.v1.js, Experiment 47's in labs/exp47.v1.js,
   Experiment 46's in labs/exp46.v1.js, Experiment 88's in
   labs/exp88.v1.js, Experiment 45's in labs/exp45.v1.js,
   Experiment 32's in labs/exp32.v1.js, Experiment 31's in
   labs/exp31.v1.js, Experiment 83's in labs/exp83.v1.js,
   Experiment 62's in labs/exp62.v1.js, Experiment 40's in
   labs/exp40.v1.js, Experiment 86's in labs/exp86.v1.js,
   Experiment 84's in labs/exp84.v1.js and Experiment 85's in
   labs/exp85.v1.js. With this split the optics specialty is
   complete: all fourteen optics benches are on-demand
   modules. What stays in this monolith for Experiment 48,
   and why: the LAB_DEFS[48] descriptor in the Batch 14
   descriptor block below, with its init and instructions
   (platform registry data; its init is self-contained,
   carrying its own inline cartridge generator on the same
   shipped grids, and runs only through startBenchLab, which
   the loader wraps, so LAB_FIBRE exists by then), the
   theory, quiz and numeric content for 48, and the fs48
   workspace shell, accordion prep contract and prediction,
   free play, sound and Orbi guidance blocks, which read the
   bench's functions at run time behind their existing typeof
   guards, exactly as the fs83, fs62, fs40, fs86, fs84,
   fs85, fs31, fs32, fs45, fs88, fs46, fs47 and fs87 shells
   read their modules' functions. Shared pieces also stay in
   this monolith: b14Screw, the batch 14 screw glyph defined
   directly above the Exp 46 stub, is called directly by
   other experiments' benches (Experiment 47's laser scenes,
   Experiment 37's hydrogen spectrometer scenes and later
   benches) as well as by Experiment 48's own fibre scenes,
   so it remains a monolith global and the Exp 48 module's
   scenes read it at run time; filmScrew, the shared screw
   glyph other benches call, also stays in this monolith
   (the Exp 48 bench does not call it); and LAB_INSTRUMENTS,
   the platform instrument registry (its powerMeter panel
   among it), stays beside the batch 14 benches as registry
   data. No fibre helper is called directly by any other
   experiment's bench: the only readers outside the module
   are Experiment 48's own fs48 shell and its Orbi guidance
   blocks in this file, at run time behind their typeof
   guards, so nothing else had to stay behind for other
   benches. */

Object.assign(LAB_DEFS,{
  /* Experiment 46: DIFFRACTION GRATING SPECTROMETER, rebuilt
     to the flagship paradigm of experiments 62 and 45: one
     unified workspace (the realistic spectrometer scene and a
     slim toolbar whose record button records the standing
     telescope angle), the readings table as an overlay panel
     behind the table button, and the graph and extraction
     below the workspace, updating automatically. The shipped
     method, generator values, gates, tolerances and scoring
     are kept exactly: a mercury discharge lamp lights the
     grating, the stated green reference line of 546.1 nm is
     read on the spectrometer circle and vernier at 0.1 degree
     granularity in first and second order, each order giving
     the grating spacing from the learner's own angle, and two
     unknown lines are then measured in first order and their
     wavelengths follow from the calibrated spacing; the lamp
     warm-up gate (no recording while the discharge flickers)
     and the power gate are the shipped ones. The samples rule
     of the flagship paradigm applies to the gratings: the
     turret's four cartridges (300, 400, 500 and 600 lines per
     mm) are four samples, each keeping its own preserved
     recorded angles, graph and extraction, its spacing hidden
     until its extraction, and completing any one cartridge
     satisfies the goal; fitting a cartridge, from the tray or
     by tapping the turret dial, no longer clears the recorded
     angles, because each cartridge's angles are its own.
     Direct manipulation only: the telescope is dragged by
     hand around the pivot, the power switch, the cartridges,
     the targets and the turret are tapped in the scene; there
     are no sliders and no typed readings anywhere, and every
     record captures the standing telescope angle itself, the
     very angle the magnified circle and vernier strip in the
     scene draws. Full audit in the comment above LAB_SPEC:
     worst perfect-learner error over the 12 generatable
     sessions is 0.601 percent. */
  46:{
    n:46,kind:"bench",
    formula:"d\\,\\sin\\theta = m\\,\\lambda",
    init(session){
      const i1=ri(0,2);let i2=ri(0,2);while(i2===i1)i2=ri(0,2);
      const gi=ri(0,LAB_SPEC.Ns.length-1),N=LAB_SPEC.Ns[gi];
      session.bench={gi:gi,N:N,d:1e6/N,lamRef:LAB_SPEC.lamRef,A:LAB_SPEC.pool[Math.min(i1,i2)],B:LAB_SPEC.pool[Math.max(i1,i2)],power:false,warm:false,warmT0:0,warmF:0,ang:10,target:"R1",rec:{},tab:"t"};
    },
    instructions: {
      ar: {
        works: "مصباح زئبقي يضيء محزز حيود، فينقسم ضوؤه إلى خطوط طيفية عند زوايا تحقق d sin θ = mλ. الخط الأخضر المرجعي معلوم الطول الموجي، فمن زاويتيه في الرتبتين يأتي ميل رسم جا θ ضد m ومنه تباعد المحزز، وبه تُقرأ أطوال الخطين المجهولين من ميليهما.",
        moves: "اسحب التلسكوب بيدك حول الدائرة المدرجة حتى يجلس خط الهدف على شعيرة التصويب، واضغط مفتاح مصدر الجهد العالي على غلاف المصباح للتشغيل، واختر الهدف والخرطوشة من القائمة الجانبية والدوك، والأسهم تحرك التلسكوب بأعشار الدرجة.",
        aim: "تعاير تباعد محزز حيود مخفي التباعد من ميل رسم جا θ ضد الرتبة m لزاويتي الخط الأخضر المرجعي المعلن طوله الموجي 546.1 nm في الرتبة الأولى والثانية، ثم تقيس الطول الموجي لخطين مجهولين، كل منهما في الرتبتين، من ميليهما والعلاقة المعايَرة، لأن الطيف الخطي بصمة العنصر التي تُقرأ منها هويته. أربع خراطيش محززات في قائمة العينات، وإكمال أي واحدة يحقق الهدف.",
        idea: "المحزز سطح مخطط بآلاف الخطوط المتساوية التباعد. يمر ضوء مصباح التفريغ في المجمّع شعاعًا متوازيًا فيضرب المحزز، فيخرج كل طول موجي بزاويته الخاصة المعطاة بمعادلة المحزز: التباعد في جيب الزاوية يساوي رتبة الحيود في الطول الموجي، والزاوية مقاسة من الشعاع المباشر. رتّب المعادلة على صورة جا θ تساوي m في (λ على d): فعند طول موجي واحد يتناسب جا θ مع الرتبة، ورسمه ضد m خط مستقيم يمر بالأصل ميله λ على d. ولأن التباعد مخفي فلا يقيس المطياف شيئًا قبل معايرته: يُرصد خط معلوم الطول الموجي في الرتبتين، فيعطي ميل خط المعايرة التباعد، ثم يعطي ميل كل خط مجهول في الرتبتين طوله الموجي من العلاقة المعايَرة نفسها.",
        steps: [
          "اختر خرطوشة من قائمة العينات في الدوك: أربع خراطيش G1 إلى G4، تباعد كل منها مخفي حتى استخراجها، ولكل منها زواياها ورسمها واستخراجها المحفوظة وحدها.",
          "شغّل مصدر الجهد العالي بضغط مفتاحه على غلاف مصباح الزئبق في المشهد، وانتظر انتهاء الإحماء حتى تستقر الخطوط: لا تسجيل والمصدر مطفأ أو الخطوط تومض.",
          "اختر هدف «المرجعي، الرتبة 1» من القائمة الجانبية، واسحب التلسكوب بيدك حول محور الدائرة المدرجة حتى يجلس الخط الأخضر تمامًا على شعيرة التصويب في منظر التلسكوب.",
          "اقرأ الزاوية على الدائرة والورنية المكبرين أسفل المشهد لأقرب 0.1°، واضغط زر التسجيل. الزاوية المسجلة والتلسكوب خارج مركز الخط بأكثر من 0.1° تُستبعد وتُسمّى، فأعد المحاذاة وسجّل من جديد.",
          "كرر مع «المرجعي، الرتبة 2» عند الخط نفسه: هاتان قراءتا المعايرة، ورسم جا θ ضد m لهما يترسم تلقائيًا وميله هو λ المرجعي على d.",
          "سجّل الخط المجهول A في الرتبة الأولى ثم الثانية، والخط المجهول B في الرتبة الأولى ثم الثانية، بالمحاذاة نفسها على الشعيرة.",
          "افتح جدول القراءات بضغطة على زر الجدول وافحص زواياك الست وحالة كل منها، واضغط ثانية ليقفل. الرسم يترسم تلقائيًا مع كل زاوية محسوبة.",
          "حين تكتمل ست زوايا محسوبة يفتح الاستخراج: تباعدك المعايَر من ميل المعايرة، ثم طولا موجتي المجهولين من ميليهما في تباعدك المعايَر، واضغط زر الإنهاء لحفظ النتيجة."
        ],
        extract: "ترسم المنصة جا θ لقراءتي المعايرة المحسوبتين ضد الرتبة m مع خط القانون المار بالأصل. ميل هذا الخط هو λ المرجعي على d، فتباعدك المعايَر هو 546.1 مقسومًا على الميل. ولكل خط مجهول ميله من قراءتيه في الرتبتين، وهو طوله الموجي على d، فضرب الميل في تباعدك المعايَر يعطي طوله الموجي. تقارن المنصة الكل بالمقبول مع نسب الأخطاء، ودرجتك من أكبرها.",
        watch: "أخطاء شائعة: التسجيل أثناء إحماء المصباح والخطوط تومض، فمركز الخط الوامض ليس موضعًا ثابتًا: انتظر الاستقرار. التسجيل والخط بعيد عن الشعيرة، فالزاوية لا تقع على الخط وتُستبعد من الميل: حاذِ الخط على الشعيرة بالضبط. الخلط بين الرتبتين: خط الرتبة الثانية أبعد دائمًا عن الشعاع المباشر من خط الرتبة الأولى للطول الموجي نفسه. والخلط بين الخراطيش: لكل خرطوشة تباعدها وزواياها، والتبديل يحفظ كل خرطوشة كما تركتها."
      },
      en: {
        works: "A mercury lamp lights a diffraction grating, and its light splits into spectral lines at angles obeying d sin theta = m lambda. The green reference line has a stated wavelength, so from its angles in the two orders comes the slope of sin theta against m and from it the grating spacing, by which the wavelengths of the two unknown lines are read from their own slopes.",
        moves: "Drag the telescope by hand around the graduated circle until the target line sits on the crosshair, tap the high-voltage supply switch on the lamp housing for power, choose the target and cartridge in the side menu and dock, and use the arrow keys to move the telescope in tenths of a degree.",
        aim: "Calibrate the hidden spacing of a diffraction grating from the slope of the graph of sin theta against order m for the two angles of the stated green reference line, of wavelength 546.1 nm, in first and second order, then measure the wavelengths of two unknown lines, each in both orders, from their slopes and the calibrated relation, because the line spectrum is the fingerprint of an element. Four grating cartridges are in the sample popover, and completing any one satisfies the goal.",
        idea: "A diffraction grating is a surface ruled with thousands of equally spaced lines. Light from the discharge lamp passes through the collimator as a parallel beam and strikes the grating, and each wavelength leaves at its own angle given by the grating equation: the spacing times the sine of the angle equals the diffraction order times the wavelength, the angle measured from the direct beam. Rearrange it as sin theta equals m times (lambda over d): at one wavelength the sine is proportional to the order, and its graph against m is a straight line through the origin of slope lambda over d. Because the spacing is hidden, the spectrometer measures nothing before it is calibrated: a line of known wavelength is observed in both orders, the slope of the calibration line gives the spacing, and the slope of each unknown line in both orders then gives its wavelength from the same calibrated relation.",
        steps: [
          "Choose a cartridge from the dock sample popover: four cartridges, G1 to G4, the spacing of each hidden until its extraction, and each keeping its own preserved angles, graph and extraction.",
          "Switch the high-voltage supply on by tapping its switch on the mercury lamp housing in the scene, and wait out the warm-up until the lines settle: no recording while the supply is off or the lines flicker.",
          "Choose the Reference, order 1 target in the side menu, and drag the telescope by hand around the pivot of the graduated circle until the green line sits exactly on the crosshair in the telescope view.",
          "Read the angle on the magnified circle and vernier at the bottom of the scene to the nearest 0.1 degrees, and press the record button. An angle recorded with the telescope more than 0.1 degrees off the centre of the line is excluded and named, so realign and record again.",
          "Repeat with Reference, order 2 at the same line: these are the two calibration readings, and the graph of sin theta against m for them draws itself automatically, its slope being lambdaRef over d.",
          "Record unknown line A in first order then second, and unknown line B in first order then second, with the same alignment on the crosshair.",
          "Open the readings table with one tap on the table button and check your six angles and the status of each; tap again to close it. The graph draws itself with every counted angle.",
          "When six counted angles are complete the extraction opens: your calibrated spacing from the calibration slope, then the two unknown wavelengths from their slopes times your calibrated spacing. Press the finish button to save the result."
        ],
        extract: "The bench plots sin theta for your two counted calibration readings against the order m, with the line of the law through the origin. The slope of this line is lambdaRef over d, so your calibrated spacing is 546.1 divided by the slope. Each unknown line has its own slope from its two readings in the two orders, which is its wavelength over d, so multiplying the slope by your calibrated spacing gives its wavelength. Everything is compared with the accepted values with percentage errors, and your score comes from the largest of them.",
        watch: "Common mistakes: recording during the lamp warm-up while the lines flicker, since the centre of a flickering line is not a fixed position: wait for it to settle. Recording with the line away from the crosshair, so the angle does not fall on the line and is excluded from the slope: align the line exactly on the crosshair. Confusing the two orders: the second-order line always stands farther from the direct beam than the first-order line of the same wavelength. And confusing the cartridges: each cartridge has its own spacing and angles, and switching keeps each exactly as you left it."
      }
    }
  },
  /* Experiment 47: LASER AND OPTICAL COHERENCE, rebuilt to
     the flagship paradigm of experiments 46 and 45: one
     unified workspace (the realistic bench scene and a slim
     toolbar whose record button records the standing value
     of the selected target), the readings table as an
     overlay panel behind the table button, and the graph
     and extraction below the workspace, updating
     automatically. The shipped method, generator values,
     gates, tolerances and scoring are kept exactly: stage 1
     measures the spot diameter with the screen ruler at the
     two stated rail distances and takes the divergence from
     the growth of the diameter; stage 2 is the Michelson
     readout, the mirror starting at the stated position of
     best fringe visibility, the learner recording a position
     where the fringes are clearly visible and the first
     position where they wash out, and the coherence length
     is twice the mirror travel between best visibility and
     washout. The samples rule of the flagship paradigm
     applies to the laser units: the tray's three units are
     three samples, each drawn from the same generator grids
     (divergence 10.5 to 20.0 mrad in 0.5 steps, starting
     diameter 3, 4 or 5 mm, best visibility position 3.0 to
     4.4 mm and coherence travel 3.0 to 5.5 mm, both in 0.1
     steps), each keeping its own preserved readings, graph
     and extraction, and completing any one unit satisfies
     the goal. Direct manipulation only: the screen is
     dragged on its rail between the two stated distances,
     the measuring marker is dragged on the front view of
     the screen, the mirror carriage is dragged in the
     Michelson scene and the magnified micrometer strip is
     dragged under it, the power is the laser body itself,
     and the units and the targets are tapped in the scene;
     there are no sliders and no typed readings anywhere,
     and every record captures the standing value itself at
     the instrument's own granularity (spot edges to 0.5 mm
     on the screen ruler, mirror positions to the
     micrometer's 0.05 mm step). Perfection audit of the
     shipped model, rechecked for this rebuild over the full
     generatable space at the bench's own granularity: worst
     perfect learner divergence error 2.381 percent, worst
     coherence length error 0 percent, because the washout
     point x0 + T always falls exactly on the 0.05 mm step
     grid. */
  47:{
    n:47,kind:"bench",
    formula:"D = D_0 + \\theta L \\qquad V = 100\\left(1-\\frac{\\Delta x}{L_c/2}\\right)",
    init(session){
      const mk=()=>{const th=10.5+0.5*ri(0,19),D0=[3,4,5][ri(0,2)],x0=(30+ri(0,14))/10,T=(30+ri(0,25))/10;return {th:th,D0:D0,x0:x0,T:T,Lc:2*T,L:0.50,mkL:-6.0,mkR:6.0,selMk:"L",rows:[],vrows:[],mx:x0};};
      session.bench={units:[mk(),mk(),mk()],ix:0,power:false,tblOpen:false,target:"E"};
    },
    instructions: {
      ar: {
        works: "شعاع الليزر يتسع كلما سافر، فقطر بقعته يكبر خطيًا مع مسافة الشاشة وميل الخط هو زاوية الانحراف. وفي مقياس مايكلسون تهبط رؤية الأهداب خطيًا مع انتقال المرآة حتى تنغسل، وتقاطع خط الهبوط مع محور الانتقال هو انتقال الانغسال وضعفه طول التماسك.",
        moves: "اسحب الشاشة على السكة بين محطات المسافة، واسحب علامتي القياس بيدك على حافتي البقعة في منظر الشاشة الأمامي، واسحب عربة مرآة مايكلسون أو شريط الميكرومتر لتغيير الانتقال، واضغط جسم الليزر للتشغيل، واختر المرحلة والمسافة والعلامة من القائمة الجانبية والوحدة من الدوك.",
        aim: "تقيس انحراف شعاع ليزر من ميل رسم قطر بقعته ضد مسافة الشاشة، مقاسًا بعلامتين بيدك عند سبع محطات مسافة على السكة، لأنه الوجه العملي لتماسكه المكاني، وتقيس طول تماسكه الزمني من هبوط رؤية أهداب مايكلسون مع انتقال المرآة: ترسم الرؤية ضد الانتقال فيعطي تقاطع خطها انتقال الانغسال، وطول التماسك ضعفه لذهاب الضوء إلى المرآة وعودته. ثلاث وحدات ليزر في قائمة العينات، وإكمال أي واحدة يحقق الهدف.",
        idea: "شعاع الليزر شبه متوازٍ لكنه ليس متوازيًا تمامًا: بقعته تنمو بثبات مع المسافة، وقطرها عند أي مسافة هو قطرها الابتدائي عند الفتحة زائد الانحراف في المسافة، فرسم القطر ضد المسافة خط مستقيم ميله هو الانحراف وتقاطعه هو القطر الابتدائي. أما التماسك الزمني فيظهر في التداخل: في مقياس مايكلسون ينقسم الشعاع إلى ذراعين ويعاد جمعهما، ورؤية الأهداب على هذه المنصة تهبط خطيًا مع انتقال المرآة من موضع أفضل رؤية حتى تبلغ الصفر عند انتقال الانغسال، وهو نصف طول التماسك لأن الضوء يذهب إلى المرآة ويعود منها فيتغير فرق المسار بضعف حركة المرآة. فرسم الرؤية ضد الانتقال خط هابط، وتقاطعه مع محور الانتقال هو انتقال الانغسال.",
        steps: [
          "اختر وحدة ليزر من قائمة العينات في الدوك: ثلاث وحدات A وB وC، انحراف كل منها وطول تماسكها مخفيان حتى استخراجها، ولكل منها جدولاها ورسماها المحفوظة وحدها.",
          "شغّل الليزر بضغط جسمه في المشهد: لا بقعة ولا أهداب ولا تسجيل وهو مطفأ.",
          "المرحلة 1: اسحب الشاشة على السكة إلى محطة المسافة الأولى 0.50 m، واسحب علامتي القياس بيدك في منظر الشاشة الأمامي على حافتي البقعة حيث يخبو التوهج، واقرأ موضعيهما لأقرب 0.1 mm وسجّل القطر. القياس وعلامة خارج حافة البقعة يُستبعد ويُسمّى.",
          "انقل الشاشة إلى المحطات التالية 1.00 و1.50 و2.00 و2.50 و3.00 و3.50 m وسجّل القطر عند كل منها بالمحاذاة نفسها: ستة أقطار محسوبة على الأقل بمدى مسافة مترين على الأقل، ورسم القطر ضد المسافة يترسم تلقائيًا.",
          "المرحلة 2: اختر مرحلة رؤية الأهداب من القائمة الجانبية. المرآة تبدأ عند أفضل رؤية وقراءتها معلنة في شريط الميكرومتر: سجّل الرؤية عند انتقال صفر، ثم اسحب عربة المرآة أو الشريط إلى الخارج وسجّل الرؤية عند انتقالات متزايدة وهي تهبط، بخطوات ميكرومتر 0.05 mm ورؤية مقروءة لأقرب واحد بالمئة.",
          "كرر حتى ست رؤى محسوبة على الأقل بمدى انتقال 2.5 mm على الأقل وتهبط الرؤية إلى الربع أو أقل. رؤية الصفر عند الانغسال التام تُسجّل وتُستبعد لأنها لا تحمل معلومة عن الميل.",
          "افتح جدول القراءات بضغطة وافحص جدوليك وحالة كل صف، واضغط ثانية ليقفل. الرسمان يترسمان تلقائيًا مع كل صف محسوب.",
          "حين يكتمل الجدولان يفتح الاستخراج: انحرافك من ميل خط القطر، وطول تماسكك ضعف تقاطع خط الرؤية، واضغط زر الإنهاء لحفظ النتيجة."
        ],
        extract: "ترسم المنصة قطرك المحسوب ضد المسافة مع خط أفضل مطابقة: ميله هو انحرافك بالملي راديان وتقاطعه قطر البقعة الابتدائي. وترسم رؤيتك المحسوبة ضد انتقال المرآة مع خط أفضل مطابقة هابط: تقاطعه مع محور الانتقال هو انتقال الانغسال، وطول تماسكك ضعفه. تقارن المنصة القيمتين بالمقبولتين مع نسبتي الخطأ، ودرجتك من أكبرهما.",
        watch: "أخطاء شائعة: التسجيل والليزر مطفأ، فلا بقعة ولا أهداب تُقاس أصلًا. وضع علامة داخل التوهج الساطع أو خارجه بعيدًا عن الحافة حيث يخبو، فالقطر لا يمثل البقعة ويُستبعد. الاكتفاء بمسافتين أو انتقالين: الميل من نقاط كثيرة أصدق من أي نقطتين، والاستخراج لا يفتح قبل ستة أقطار وست رؤى محسوبة. وتسجيل رؤى كلها قرب أفضل رؤية دون هبوط إلى الربع: خط الرؤية يحتاج مدى انتقال حقيقيًا ليُعرف تقاطعه."
      },
      en: {
        works: "The laser beam widens as it travels, so its spot diameter grows linearly with screen distance and the slope of the line is the divergence angle. In the Michelson interferometer the fringe visibility falls linearly with mirror travel until it washes out, and the intercept of the falloff line on the travel axis is the washout travel, twice which is the coherence length.",
        moves: "Drag the screen along the rail between the distance stations, drag the two measuring markers by hand onto the two edges of the spot in the front view of the screen, drag the Michelson mirror carriage or the micrometer strip to change the travel, tap the laser body for power, and choose the stage, distance and marker in the side menu and the unit in the dock.",
        aim: "Measure the divergence of a laser beam from the slope of the graph of its spot diameter against screen distance, measured with two hand markers at seven distance stations on the rail, because it is the practical face of its spatial coherence, and measure its temporal coherence length from the falloff of the Michelson fringe visibility with mirror travel: plot visibility against travel and the intercept of its line gives the washout travel, twice which is the coherence length, for the round trip of the light to the mirror and back. Three laser units are in the sample popover, and completing any one satisfies the goal.",
        idea: "A laser beam is nearly parallel but not perfectly parallel: its spot grows steadily with distance, and its diameter at any distance is its starting diameter at the aperture plus the divergence times the distance, so the graph of diameter against distance is a straight line whose slope is the divergence and whose intercept is the starting diameter. Temporal coherence shows itself in interference: in a Michelson interferometer the beam is split into two arms and recombined, and on this bench the fringe visibility falls linearly with the travel of the mirror from the best-visibility position, reaching zero at the washout travel, which is half the coherence length because the light travels to the mirror and back, so the path difference changes by twice the mirror movement. The graph of visibility against travel is therefore a falling line, and where it meets the travel axis is the washout travel.",
        steps: [
          "Choose a laser unit from the dock sample popover: three units, A, B and C, the divergence and coherence length of each hidden until its extraction, and each keeping its own preserved tables and graphs.",
          "Switch the laser on by tapping its body in the scene: no spot, no fringes and no recording while it is off.",
          "Stage 1: drag the screen along the rail to the first distance station, 0.50 m, drag the two measuring markers by hand in the front view of the screen onto the two edges of the spot, where the glow fades out, read their positions to the nearest 0.1 mm and record the diameter. A row with a marker off the edge of the spot is excluded and named.",
          "Move the screen to the next stations, 1.00, 1.50, 2.00, 2.50, 3.00 and 3.50 m, and record the diameter at each with the same alignment: at least six counted diameters spanning at least two metres, and the graph of diameter against distance draws itself automatically.",
          "Stage 2: choose the fringe visibility stage in the side menu. The mirror starts at best visibility, its reading stated in the micrometer strip: record the visibility at zero travel, then drag the mirror carriage or the strip outward and record the visibility at increasing travels as it falls, in micrometer steps of 0.05 mm with the visibility read to the nearest percent.",
          "Repeat until at least six counted visibilities span at least 2.5 mm of travel and the visibility falls to a quarter or less. A zero visibility at complete washout is recorded and excluded, because it carries no information about the slope.",
          "Open the readings table with one tap and check your two tables and the status of each row; tap again to close it. Both graphs draw themselves with every counted row.",
          "When both tables are complete the extraction opens: your divergence from the slope of the diameter line, and your coherence length as twice the intercept of the visibility line. Press the finish button to save the result."
        ],
        extract: "The bench plots your counted diameter against distance with its best fit line: its slope is your divergence in milliradians and its intercept the starting diameter of the spot. It plots your counted visibility against mirror travel with its falling best fit line: where that line meets the travel axis is the washout travel, and your coherence length is twice it. Both values are compared with the accepted ones with percentage errors, and your score comes from the largest of them.",
        watch: "Common mistakes: recording with the laser off, when there is no spot and no fringes to measure at all. Placing a marker inside the bright glow or far outside the edge where it fades, so the diameter does not represent the spot and is excluded. Settling for two distances or two travels: a slope from many points is more honest than any two points, and the extraction does not open before six counted diameters and six counted visibilities. And recording visibilities all near best visibility without falling to a quarter: the visibility line needs a real span of travel before its intercept can be known."
      }
    }
  },
  /* Experiment 48: OPTICAL FIBRES, rebuilt to the flagship
     paradigm of experiments 46 and 45: one unified workspace
     (the realistic bench scene and a slim toolbar whose
     record button records the standing value of the selected
     target), the readings table as an overlay panel behind
     the table button, and the graph and extraction below
     the workspace, updating automatically. The shipped
     method, generator values, gates, tolerances and scoring
     are kept exactly: stage 1 measures the output cone of a
     stated laser fed fibre, the spot diameter on a screen
     ruler at the stated distance giving the acceptance
     angle whose sine is the numerical aperture; stage 2
     reads the output power on the power panel at stated cut
     lengths of the same fibre, and the graph of log power
     against length is fitted by least squares, the
     attenuation coefficient in dB per metre coming from its
     slope. The samples rule of the flagship paradigm
     applies to the cartridges, and it forced one model
     change from the shipped bench: the tray's three
     cartridges (A, B and C) are three samples, each drawn
     from the same audited grids (NA in {0.20, 0.22, ...,
     0.40}, alpha in {0.15, ..., 0.35} dB/m, launched power
     in {8, 10, 12} mW), each keeping its own preserved
     recorded edges, powers, graph and extraction, and
     completing any one cartridge satisfies the goal; fitting
     a cartridge, from the tray or by tapping the spool, no
     longer clears the recorded edges and powers, because
     each cartridge's readings are its own. Direct
     manipulation only: the measuring marker is dragged on
     the front view of the screen, the cut lengths are
     tapped on their pads in the scene, the power is the
     laser body itself, and the cartridges and the targets
     are tapped in the scene; there are no sliders and no
     typed readings anywhere, and every record captures the
     standing value itself at the instrument's own
     granularity (cone edges to 0.5 mm on the screen ruler,
     powers exactly as displayed at 0.01 mW). Perfection
     audit of the shipped model, rechecked for this rebuild
     over the full generatable space: worst NA error 1.06
     percent, worst acceptance angle error 1.08 percent,
     worst attenuation error 0.39 percent over every
     recordable subset of four or five of the five cut
     lengths. */
  48:{
    n:48,kind:"bench",
    formula:"D = 2L\\tan\\theta_a,\\ \\mathrm{NA} = \\sin\\theta_a \\qquad \\log_{10} P = \\log_{10} P_0 - \\frac{\\alpha\\,L}{10}",
    init(session){
      const mk=()=>({NA:(20+2*ri(0,10))/100,alpha:(15+ri(0,20))/100,naRows:[],rows:[],L:25,mkL:-6.0,mkR:6.0,selMk:"L",lenSel:5});
      const carts=[mk(),mk(),mk()];
      session.bench={carts:carts,fib:0,NA:carts[0].NA,alpha:carts[0].alpha,P0:[8,10,12][ri(0,2)],power:false,tblOpen:false,target:"E"};
    },
    instructions: {
      ar: {
        works: "الضوء يخرج من طرف الليف في مخروط قبول زاويته θa، فقطر قرصه على الشاشة يتناسب مع مسافة الشاشة وميل خط القطر ضعف ظل الزاوية، وجيبها هو الفتحة العددية. وعلى امتداد الليف تتناقص القدرة أسيًا، فيستقيم لوغاريتمها ضد الطول المقطوع وميله يعطي التوهين.",
        moves: "اسحب الشاشة بين محطات المسافة، واسحب علامتي القياس بيدك على حافتي قرص المخروط في منظر الشاشة الأمامي، واضغط جسم الليزر للتشغيل ولوحة القدرة لهدف القدرة، واختر المرحلة والمسافة والعلامة والطول المقطوع من القائمة الجانبية والخرطوشة من الدوك.",
        aim: "تقيس الفتحة العددية NA لليف ضوئي من ميل رسم قطر مخروط خروجه ضد مسافة الشاشة، مقاسًا بعلامتين بيدك عند ست محطات مسافة، وزاوية القبول التي جيبها الفتحة، وتقيس معامل توهينه بالديسيبل في المتر من ميل رسم لوغاريتم قدرة الخروج ضد أطوال مقطوعة من الليف نفسه. ثلاث خراطيش ألياف في قائمة العينات، وإكمال أي واحدة يحقق الهدف.",
        idea: "قلب الليف أكثف بصريًا من غلافه، فأي شعاع داخل القلب يضرب حد القلب والغلاف بزاوية أكبر من الزاوية الحرجة ينعكس كليًا ويبقى محبوسًا. أكبر زاوية قبول من المحور ما زال الضوء يدخل بها الليف ويُحبس هي زاوية القبول، وجيبها هو الفتحة العددية. مخروط الخروج من طرف الليف نصف زاويته هي زاوية القبول نفسها، فقطر القرص على شاشة عند مسافة L هو 2L في ظل زاوية القبول: يتناسب القطر مع المسافة، ورسمه ضدها خط يمر بالأصل ميله ضعف ظل زاوية القبول. أما التوهين فلوغاريتمي: كل متر يأخذ الكسر نفسه من القدرة، فرسم لوغاريتم القدرة ضد الطول خط مستقيم ميله يعطي معامل التوهين.",
        steps: [
          "اختر خرطوشة من قائمة العينات في الدوك: ثلاث خراطيش A وB وC، فتحة كل منها وتوهينها مخفيان حتى استخراجها، ولكل منها جدولاها ورسماها المحفوظة وحدها.",
          "شغّل الليزر بضغط جسمه في المشهد: لا مخروط ولا بقعة ولوحة القدرة مظلمة وهو مطفأ، ولا تسجيل.",
          "المرحلة 1: اسحب الشاشة إلى محطة المسافة الأولى 25 mm، واسحب علامتي القياس بيدك في منظر الشاشة الأمامي على الحافة الخارجية لقرص مخروط الخروج حيث تنتهي حلقته، واقرأ موضعيهما لأقرب 0.1 mm وسجّل القطر. القياس وعلامة خارج حافة القرص يُستبعد ويُسمّى.",
          "انقل الشاشة إلى المحطات التالية 40 و55 و70 و85 و100 mm وسجّل القطر عند كل منها بالمحاذاة نفسها: ستة أقطار محسوبة على الأقل بمدى مسافة 60 mm على الأقل، ورسم القطر ضد المسافة يترسم تلقائيًا.",
          "المرحلة 2: اختر مرحلة قدرة الخروج وطولًا مقطوعًا من القائمة الجانبية، واقرأ قدرة الخروج على لوحة القدرة لأقرب 0.01 mW وسجّلها، وكرر عند بقية الأطوال: الأطوال الخمسة كلها 5 و10 و20 و30 و40 m بمدى طول 30 m على الأقل، ورسم لوغاريتم القدرة يترسم تلقائيًا.",
          "افتح جدول القراءات بضغطة وافحص جدوليك وحالة كل صف، واضغط ثانية ليقفل.",
          "حين يكتمل الجدولان يفتح الاستخراج: فتحتك العددية من ميل خط القطر، وتوهينك من ميل خط اللوغاريتم، واضغط زر الإنهاء لحفظ النتيجة."
        ],
        extract: "ترسم المنصة قطرك المحسوب ضد مسافة الشاشة مع خط القانون المار بالأصل: ميله ضعف ظل زاوية القبول، فزاوية قبولك هي ظلها العكسي لنصف الميل وفتحتك العددية جيبها. وترسم لوغاريتم قدراتك ضد الطول مع خط أفضل مطابقة: معامل توهينك عشرة أمثال القيمة المطلقة لميله بالديسيبل في المتر. تقارن المنصة القيمتين بالمقبولتين مع نسبتي الخطأ، ودرجتك من أكبرهما.",
        watch: "أخطاء شائعة: التسجيل والليزر مطفأ، فلا بقعة تُقاس ولا قدرة تُقرأ. وضع علامة على حافة القلب الساطع بدل الحافة الخارجية لقرص المخروط حيث تنتهي حلقته، فالقطر أصغر من الحقيقي ويُستبعد إن خرج عن الحافة. الاكتفاء بمسافة واحدة: ميل نمو المخروط من مسافات كثيرة أصدق من أي قطر وحيد. وتسجيل أطوال قصيرة فقط وترك الطول 40 m: هو ذراع الخط الأقوى في تثبيت ميل التوهين، فسجّل الأطوال الخمسة كلما أمكن."
      },
      en: {
        works: "Light leaves the fibre end in an acceptance cone of half angle theta_a, so the diameter of its disc on the screen is proportional to the screen distance and the slope of the diameter line is twice the tangent of the angle, whose sine is the numerical aperture. Along the fibre the power falls exponentially, so its logarithm against cut length straightens into a line whose slope gives the attenuation.",
        moves: "Drag the screen between the distance stations, drag the two measuring markers by hand onto the two edges of the cone disc in the front view of the screen, tap the laser body for power and the power panel for the power target, and choose the stage, distance, marker and cut length in the side menu and the cartridge in the dock.",
        aim: "Measure the numerical aperture NA of an optical fibre from the slope of the graph of its output cone diameter against screen distance, measured with two hand markers at six distance stations, and the acceptance angle whose sine is the aperture, and measure its attenuation coefficient in decibels per metre from the slope of the graph of the logarithm of the output power against cut lengths of the same fibre. Three fibre cartridges are in the sample popover, and completing any one satisfies the goal.",
        idea: "The core of the fibre is optically denser than its cladding, so any ray inside the core that strikes the core and cladding boundary above the critical angle is totally internally reflected and stays trapped. The largest acceptance angle from the axis at which light still enters the fibre and is trapped is the acceptance angle, and its sine is the numerical aperture. The output cone from the fibre end has that same acceptance angle as its half angle, so the diameter of the disc on a screen at distance L is 2L times the tangent of the acceptance angle: the diameter is proportional to the distance, and its graph against distance is a line through the origin of slope twice the tangent of the acceptance angle. Attenuation is logarithmic: each metre takes the same fraction of the power, so the graph of the logarithm of the power against length is a straight line whose slope gives the attenuation coefficient.",
        steps: [
          "Choose a cartridge from the dock sample popover: three cartridges, A, B and C, the aperture and attenuation of each hidden until its extraction, and each keeping its own preserved tables and graphs.",
          "Switch the laser on by tapping its body in the scene: no cone, no spot and the power panel dark while it is off, and no recording.",
          "Stage 1: drag the screen to the first distance station, 25 mm, drag the two measuring markers by hand in the front view of the screen onto the outer edge of the output cone disc, where its rim ring ends, read their positions to the nearest 0.1 mm and record the diameter. A row with a marker off the edge of the disc is excluded and named.",
          "Move the screen to the next stations, 40, 55, 70, 85 and 100 mm, and record the diameter at each with the same alignment: at least six counted diameters spanning at least 60 mm, and the graph of diameter against distance draws itself automatically.",
          "Stage 2: choose the output power stage and a cut length in the side menu, read the output power on the power panel to the nearest 0.01 mW and record it, and repeat at the remaining lengths: all five lengths 5, 10, 20, 30 and 40 m spanning at least 30 m, and the log power graph draws itself automatically.",
          "Open the readings table with one tap and check your two tables and the status of each row; tap again to close it.",
          "When both tables are complete the extraction opens: your numerical aperture from the slope of the diameter line, and your attenuation from the slope of the log line. Press the finish button to save the result."
        ],
        extract: "The bench plots your counted diameter against screen distance with the line of the law through the origin: its slope is twice the tangent of the acceptance angle, so your acceptance angle is the inverse tangent of half the slope and your numerical aperture is its sine. It plots the logarithm of your powers against length with its best fit line: your attenuation coefficient is ten times the magnitude of its slope, in decibels per metre. Both values are compared with the accepted ones with percentage errors, and your score comes from the largest of them.",
        watch: "Common mistakes: recording with the laser off, when there is no spot to measure and no power to read. Placing a marker on the edge of the bright core instead of the outer edge of the cone disc, where its rim ring ends, so the diameter is smaller than the true one and is excluded if it leaves the edge. Settling for one distance: the slope of the cone growth from many distances is more honest than any single diameter. And recording only short lengths and leaving out the 40 m length: it is the strongest arm of the line in fixing the attenuation slope, so record all five lengths whenever you can."
      }
    }
  },
  /* Experiment 34: CHARGE TO MASS RATIO e/m, rebuilt to
     the flagship paradigm in Modern Physics Round M1. An
     electron beam tube in a Helmholtz field of the stated
     constant 0.80 mT per ampere. The tray holds three coil
     current samples from the bench's own generator range
     (1.20, 1.50 and 1.80 A, in an order that changes every
     session), each keeping its own preserved rows, graph
     and extraction at its own fixed field, and completing
     any one sample satisfies the goal. The learner sets the
     accelerating voltage by dragging the supply knob on its
     shipped 10 V grid and reads it on the ranged voltmeter,
     switches the gun heater by tapping the gun, and drags
     the measuring marker by hand along the tube ruler to
     the far edge of the beam circle; the record button
     captures the standing voltage and diameter themselves.
     Four or more rows spanning at least 120 V at the sample
     current unlock the extraction: e/m per row and its
     mean, plus the graph of r squared against V at the
     fixed field, whose slope checks the same constant.
     Method, gates, tolerances and scoring are the shipped
     ones, with the shipped sweep gate read per sample as
     stated in the bench comment. */
  34:{
    n:34,kind:"bench",
    formula:"\\frac{e}{m} = \\frac{2V}{B^2\\,r^2}",
    init(session){
      const perm=()=>{const a=[0,1,2];for(let i=a.length-1;i>0;i--){const j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;};
      const samples=perm().map(k=>({I:[1.20,1.50,1.80][k],rows:[]}));
      session.bench={ix:0,power:false,heater:true,Vset:150,range:300,Iset:samples[0].I,marker:40,tblOpen:false,sel:"V",samples:samples};
      session.rows=samples[0].rows;
    },
    instructions:{
      ar:{
        aim:"قياس نسبة شحنة الإلكترون إلى كتلته e/m من قياساتك أنت: تركّب عينة تيار ملفات فيولّد ملفا هلمهولتز مجالًا معلومًا من الثابت المعلن 0.80 mT/A، وتضبط جهد التسريع بيدك وتقيس قطر دائرة الشعاع بعلامة القياس على مسطرة الأنبوبة عند أربعة جهود على الأقل تمتد 120 V. ثم تحسب e/m من كل صف وتأخذ متوسطها، وترسم مربع نصف القطر مقابل الجهد فيعطي ميل الخط قيمة ثانية مستقلة، وهما القيمتان اللتان تحكم بهما على قياسك.",
        works:"القوة المغناطيسية على إلكترون متحرك عمودية على سرعته دائمًا، فهي تثني مساره في دائرة من غير أن تسرّعه أو تبطّئه: جهد التسريع يعطي الإلكترون سرعته لأن e في V تساوي نصف m في مربع السرعة، ونصف قطر الدائرة يطيع r تساوي mv على eB، وبالتربيع وإعادة الترتيب تصير e/m تساوي 2V على B تربيع في r تربيع، فجهد واحد ومجال واحد ونصف قطر واحد تكفي لكشف النسبة. على صينية هذه المنصة ثلاث عينات تيار ملفات من مدى المنصة نفسه (1.20 و1.50 و1.80 أمبير)، لكل عينة جدولها ورسمها واستخراجها المحفوظة وحدها ومجالها ثابت في صفوفها كلها من ثابت هلمهولتز المعلن 0.80 مللي تسلا لكل أمبير، وإكمال أي عينة واحدة يكفي هدف التجربة، وقيمة e/m المقبولة مخفية عنك حتى الاستخراج.",
        moves:"كل شيء على هذه المنصة يتحرك بيدك داخل المشهد: اضغط عينة تيار ملفات على الصينية أعلى يسار مساحة العمل لتركيب تيارها في الملفات، فتعرض لوحة مصدر الملفات الرقمية أسفل المشهد التيار والمجال المحسوب منه بالثابت المعلن. واضغط مفتاح الطاقة المتأرجح على مصدر التسريع لتبديل طاقة المنصة، واضغط جسم المسدس الإلكتروني لتبديل سخّانه: الشعاع لا يوجد إلا والطاقة تعمل والسخّان يعمل معًا، لأن الكاثود البارد لا يبعث إلكترونات. واسحب مقبض مصدر التسريع بحركة دائرية لضبط جهد التسريع، فيتحرك بخطوات 10 فولت بين 100 و300 فولت فيجلس كل جهد مضبوط على تدريجة صحيحة في أي مدى فولتميتر، واقرأ الجهد الحقيقي على إبرة الفولتميتر، واضغط جسم الفولتميتر لتبديل مداه بين 150 و300 فولت. وقطر دائرة الشعاع تقيسه بعلامة القياس الكهرمانية: اسحبها بيدك على مسطرة الأنبوبة حتى يجلس خطها على الحافة البعيدة للدائرة، الحافة المقابلة لنقطة الدخول التي عندها صفر المسطرة، فموضع العلامة الواقف هو قطرك بالمليمتر على شبكة 0.5 مم. ويمكنك أيضًا ضغط المقبض أو العلامة لتحديد أيهما ثم ضبطه بأسهم لوحة المفاتيح خطوة في كل ضغطة. وزر التسجيل يلتقط الجهد المضبوط والقطر الواقف نفسيهما لحظة الضغط، فما رسمته الإبرة والعلامة هو ما يُحفظ ويُحسب.",
        steps:[
          "انظر إلى صينية عينات تيار الملفات أعلى يسار مساحة العمل وإلى ثابت هلمهولتز المعلن أعلى يمينها: المجال 0.80 مللي تسلا لكل أمبير من تيار الملفات. اضغط أي عينة لتصير هي قيد القياس، فلكل عينة صفوفها ورسمها واستخراجها المحفوظة كما تركتها ومجالها ثابت في صفوفها كلها، وإكمال أي عينة واحدة يكفي هدف التجربة. ابدأ بالعينة المركبة الآن، وقيمة e/m المقبولة مخفية حتى الاستخراج.",
          "شغّل طاقة المنصة من مفتاح مصدر التسريع المتأرجح في المشهد، وتأكد أن سخّان المسدس يعمل، واضغط جسم المسدس الإلكتروني لتبديله إن كان مطفأ: من غير سخّان لا شعاع في الأنبوبة ولا قطر يُقاس ولا تسجيل.",
          "اضبط أول جهد تسريع بسحب مقبض مصدر التسريع بحركة دائرية، واقرأ الجهد على الفولتميتر، واختر بضغط جسم الفولتميتر المدى الذي يبقي الإبرة داخل التدريج: الإبرة المثبتة عند نهاية التدريج ليست قراءة، والمنصة ترفض التسجيل وقتها.",
          "راقب دائرة الشعاع المتوهجة في الأنبوبة، واسحب علامة القياس بيدك على مسطرة الأنبوبة حتى يجلس خطها على الحافة البعيدة للدائرة بالضبط، الحافة المقابلة لنقطة الدخول، واقرأ القطر بالمليمتر من صفر المسطرة عند نقطة الدخول لا من مركز الدائرة.",
          "اضغط زر التسجيل: يُختم الصف بالجهد المضبوط نفسه على شبكته من 10 فولت وتيار العينة ومجالها من الثابت المعلن والقطر الواقف نفسه لعلامة القياس ونصف قطره، في جدول هذه العينة.",
          "غيّر جهد التسريع بسحب المقبض وكرر القياس والتسجيل حتى تجمع أربعة إعدادات على الأقل لهذه العينة يمتد جهدها 120 فولت على الأقل، موزعة على المدى من 100 إلى 300 فولت. واضغط زر جدول القراءات في شريط الأدوات، وعدد صفوف العينة مكتوب على الزر، فراجع صفوفك واحذف أي صف من زره إن احتجت.",
          "انظر أسفل مساحة العمل: رسم مربع نصف القطر مقابل جهد التسريع عند مجال العينة الثابت وخطوات الاستخراج تُحدَّث تلقائيًا مع كل تسجيل، فاقرأ e/m من متوسط صفوفك كلها ومن ميل خط المسح وحده، وقارنهما بالقيمة المقبولة التي تُكشف في الاستخراج.",
          "حين تكتمل أي عينة اضغط زر «إنهاء التجربة وحفظ النتيجة» أسفل مساحة العمل، بعد تركيب العينة المكتملة التي تريد اعتماد نتيجتها."
        ]
      },
      en:{
        aim:"To measure the charge to mass ratio of the electron, e/m, from your own measurements: you fit a coil current sample so the Helmholtz coils make a stated field from the bench constant of 0.80 mT/A, set the accelerating voltage by hand and measure the diameter of the beam circle with the measuring marker on the tube ruler at at least four voltages spanning 120 V. You then compute e/m from every row and average it, and plot radius squared against voltage so the slope of the line gives a second, independent value, the two values your measurement is judged by.",
        works:"The magnetic force on a moving electron is always perpendicular to its velocity, so it bends its path into a circle without speeding it up or slowing it down: the accelerating voltage gives the electron its speed because e times V equals one half m times the speed squared, and the radius of the circle obeys r equals mv over eB, and squaring and rearranging gives e/m equals 2V over B squared r squared, so one voltage, one field and one radius are enough to reveal the ratio. The tray of this bench holds three coil current samples from the bench's own range (1.20, 1.50 and 1.80 amperes), every sample keeping its own preserved table, graph and extraction, with its field fixed across all its rows from the stated Helmholtz constant of 0.80 millitesla per ampere, and completing any one sample satisfies the goal of the experiment, with the accepted value of e/m hidden from you until the extraction.",
        moves:"Everything on this bench moves by your hand inside the scene: tap a coil current sample on the tray at the top left of the workspace to fit its current in the coils, and the digital coil source panel below the scene shows the current and the field computed from it by the stated constant. Tap the power rocker on the accelerating supply to switch the bench power, and tap the body of the electron gun to switch its heater: the beam exists only while the power and the heater are both on, because a cold cathode emits no electrons. Drag the knob of the accelerating supply in a circle to set the accelerating voltage, and it moves in steps of 10 volts between 100 and 300 volts, so every set voltage sits on an exact tick of either voltmeter range, and read the true voltage on the needle of the voltmeter, tapping the voltmeter body to switch its range between 150 and 300 volts. The diameter of the beam circle is measured with the amber measuring marker: drag it by hand along the tube ruler until its line sits on the far edge of the circle, the edge opposite the entry point where the zero of the ruler is, so the standing position of the marker is your diameter in millimetres on a 0.5 mm grid. You can also tap the knob or the marker to select either one and then step it with the keyboard arrow keys, one step per press. The record button captures the set voltage and the standing diameter themselves at the moment of the press, so what the needle and the marker drew is what is stored and scored.",
        steps:[
          "Look at the coil current samples tray at the top left of the workspace and at the stated Helmholtz constant at its top right: the field is 0.80 millitesla for every ampere of coil current. Tap any sample to make it the one in use, for every sample keeps its own rows, graph and extraction exactly as you left them, with its field fixed across all its rows, and completing any one sample is enough for the goal of the experiment. Start with the sample fitted now, and the accepted value of e/m is hidden until the extraction.",
          "Switch the bench power on at the rocker of the accelerating supply in the scene, and make sure the gun heater is on, tapping the body of the electron gun to switch it if it is off: without the heater there is no beam in the tube, no diameter to measure and no recording.",
          "Set a first accelerating voltage by dragging the knob of the accelerating supply in a circle, read the voltage on the voltmeter, and choose by tapping the voltmeter body the range that keeps the needle on scale: a needle pinned at full scale is not a reading, and the bench refuses recording then.",
          "Watch the glowing beam circle in the tube, and drag the measuring marker by hand along the tube ruler until its line sits exactly on the far edge of the circle, the edge opposite the entry point, and read the diameter in millimetres from the zero of the ruler at the entry point, not from the centre of the circle.",
          "Press the record button: the row is stamped with the set voltage itself on its 10 volt grid, the sample current and its field from the stated constant, and the standing diameter of the measuring marker itself and its radius, in the table of this sample.",
          "Change the accelerating voltage by dragging the knob and repeat the measurement and the recording until you have gathered at least four settings for this sample whose voltages span at least 120 volts, spread over the range from 100 to 300 volts. Press the readings table button in the toolbar, with the number of rows of the sample written on the button, and review your rows, deleting any row from its button if you need to.",
          "Look below the workspace: the graph of radius squared against accelerating voltage at the fixed field of the sample and the extraction steps update automatically with every recording, so read your e/m from the mean of all your rows and from the slope of the sweep line alone, and compare them with the accepted value revealed in the extraction.",
          "When any sample is complete, press the finish the experiment and save my result button below the workspace, after fitting the completed sample whose result you want to adopt."
        ]
      }
    }
  },
  /* Experiment 40: ELECTROMAGNETIC WAVES AND
     POLARIZATION, rebuilt to the flagship paradigm in
     Optics Round O7. Stage 1: a fixed polarizer and an
     analyzer the learner rotates by dragging its disc by
     hand around its centre, the transmitted intensity read
     on the light meter drawn in the scene; the learner
     records at least seven angles from 0 to 90 degrees
     including 0 and 90 themselves, the bench plots intensity
     against cos squared of the angle below the workspace,
     and the extraction compares the fitted slope (their I0)
     with the intensity they read at zero degrees, reporting
     their 90 degree reading as the crossed check. Stage 2,
     a scaled model of microwave polarization: the learner
     rotates the wire grid by hand to the three stated
     orientations and judges the transmitted intensity on
     the receiver as passes, partly passes or blocked. The
     samples rule: the dock sample menu holds the three lamp
     configurations of the generator's own range (I0 of 800,
     1000 and 1200 lux, in an order that changes every
     session), each keeping its own preserved table, graph
     and extraction, and completing any one configuration
     satisfies the goal. Method, gates, tolerances and
     scoring are the shipped ones. */
  40:{
    n:40,kind:"bench",
    formula:"I = I_0\\,\\cos^2\\theta",
    init(session){
      const perm=()=>{const a=[0,1,2];for(let i=a.length-1;i>0;i--){const j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;};
      session.bench={ix:0,power:false,th:0,gang:0,task:"malus",verdictSel:null,tblOpen:false,sel:"ana",
        cfgs:perm().map(k=>({I0:LAB_PZ.I0set[k],rows:[],verdicts:{}}))};
    },
    instructions:{
      ar:{
        aim:"تتحقق من قانون مالوس بنفسك: تدوّر المحلّل بيدك وتقرأ شدة الضوء النافذة على مقياس الإضاءة عند زوايا من 0 إلى 90 درجة، وترسم الشدة مقابل مربع جيب تمام الزاوية، فميل خطك هو الشدة الابتدائية I0 المستخرجة، تقارنه بقراءتك عند صفر درجة. ثم تحكم على اتجاهات شبكة أسلاك الميكروويف الثلاثة من المستقبِل.",
        idea:"المستقطِب لا يمرّر إلا مركّبة المجال الكهربائي الواقعة على محور نفاذه. وحين يدور المحلّل بزاوية θ تهبط السعة النافذة مثل جيب تمام θ، والشدة، التي تتبع مربع السعة، تهبط مثل مربع جيب التمام: هذا هو قانون مالوس. وشبكة الأسلاك تصنع الشيء نفسه للميكروويف: تحجب مركّبة المجال الموازية لأسلاكها وتمرّر المركّبة العابرة لها.",
        steps:[
          "انظر إلى قائمة العينات في الدوك: عليها ثلاثة إعدادات مصباح موسومة أ وب وج وحالة كل منها، وشدة صفر درجة لكل إعداد غير معلنة وستقيسها أنت بنفسك. اختر أي إعداد ليصير هو قيد القياس، فلكل إعداد زواياه وأحكامه واستخراجه المحفوظة كما تركتها، وإكمال أي إعداد واحد يكفي هدف التجربة. ابدأ بالإعداد المركّب الآن.",
          "اختر مهمة «المرحلة 1: زاوية المحلّل» من القائمة الجانبية حتى يصير زر التسجيل يسجّل الزوايا، ثم شغّل المصباح بضغط جسمه في المشهد: لاحظ أن المستقطِب ثابت والمحلّل وحده يدور.",
          "دوّر المحلّل بيدك: اسحب قرصه داخل المشهد حول مركزه حتى يقف مؤشره على الزاوية التي تريدها على حلقة الدرجات المطبوعة حوله (خطوة التدريج 5 درجات وتُقدَّر الزاوية لأقرب درجة)، وراقب قراءة مقياس الإضاءة الرقمي في المشهد وهي تتبع موضع القرص نفسه بقانون مالوس. ويمكنك أيضًا الضغط على القرص لتحديده ثم ضبطه بأسهم لوحة المفاتيح درجة في كل ضغطة.",
          "اضغط زر «تسجيل هذه الزاوية وقراءتها» في شريط الأدوات: يُختم الصف بالزاوية التي وقف عندها القرص فعلًا وقراءة مقياس الإضاءة عندها في جدول هذا الإعداد، ولا تسجيل والمصباح مطفأ.",
          "كرر التدوير والتسجيل حتى تجمع سبع زوايا على الأقل لهذا الإعداد، وبينها الزاويتان 0 و90 نفسيهما، موزّعًا زواياك على المدى كله من 0 إلى 90 درجة، فصف 90 درجة هو فحص التعامد الذي يجب أن تقترب قراءته من الصفر.",
          "اضغط زر «جدول القراءات» في شريط الأدوات، وعدد صفوف الإعداد مكتوب على الزر، فراجع زواياك وشداتها وأحكامك، واحذف أي صف من زره إن احتجت، وانظر أسفل مساحة العمل: رسم شدتك مقابل مربع جيب تمام الزاوية وخط أفضل مطابقة وخطوات الاستخراج تُحدَّث تلقائيًا مع كل تسجيل.",
          "للمرحلة الثانية اختر مهمة «المرحلة 2: حكم الشبكة» من القائمة الجانبية: المرسِل يشعّ موجات مستقطبة رأسيًا (مجالها الكهربائي رأسي). دوّر شبكة الأسلاك بسحبها بيدك حتى تقف عند أحد اتجاهاتها المعلنة الثلاثة بالضبط: أسلاك رأسية 0 درجة، أسلاك عند 45 درجة، أسلاك أفقية 90 درجة، ومواضعها موسومة حول الشبكة في المشهد.",
          "عند كل اتجاه اقرأ لوحة المستقبِل الرقمية في المشهد، واختر حكمك من القائمة الجانبية: يمر، يمر جزئيًا، أو محجوب، ثم اضغط زر «تسجيل الحكم على اتجاه الشبكة الواقف». أكمل الأحكام الثلاثة، ثم حين يكتمل إعداد واحد اضغط زر «إنهاء التجربة وحفظ النتيجة» أسفل مساحة العمل بعد تركيب الإعداد المكتمل الذي تريد اعتماد نتيجته."
        ],
        extract:"ميل خط شدتك مقابل مربع جيب تمام الزاوية هو I0 الذي استخرجته، وتقارنه المنصة بالشدة التي قرأتها أنت بنفسك عند صفر درجة مع نسبة الفرق بينهما. وتُعرض قراءتك عند 90 درجة بوصفها فحص التعامد: عند تعامد المحورين يجب أن تكون صفرًا أو تكاد. وتصحّح المرحلة الثانية كل حكم من أحكامك الثلاثة مقابل سلوك الشبكة على المستقبِل، والدرجة هي 75 بالمئة من اتفاق الميل مع قراءتك عند الصفر و25 بالمئة من صحة الأحكام. والبوابات معلنة: لا استخراج قبل سبع زوايا مسجلة بينها صفا 0 و90 أنفسهما وثلاثة أحكام كاملة لهذا الإعداد.",
        watch:"أخطاء شائعة: تخطّي صف 90 درجة، وهو فحص التعامد الذي يثبت أن المحورين متعامدان حقًا. وتكديس زواياك كلها قرب الصفر حيث لا يكاد مربع جيب التمام يتغير: وزّعها حتى 90. والحكم على الشبكة من شكلها لا من المستقبِل: عند 45 درجة تمرّر الشبكة نصف القدرة، فالحكم «يمر جزئيًا» لا «محجوب». وتسجيل حكم والشبكة واقفة بين الاتجاهات المعلنة، فالأحكام تُسجَّل عند 0 و45 و90 بالضبط. والخلط بين الإعدادات: لكل إعداد زواياه وأحكامه وحدها، فتأكد أن الإعداد قيد القياس هو الذي تقيسه قبل التسجيل."
      },
      en:{
        aim:"You verify Malus's law yourself: you turn the analyser by hand and read the transmitted intensity on the light meter at angles from 0 to 90 degrees, plot intensity against cos squared of the angle, and the slope of your line is the extracted initial intensity I0, compared with your own reading at zero degrees. Then you judge the three orientations of the microwave wire grid on the receiver.",
        idea:"A polarizer passes only the component of the electric field that lies along its transmission axis. When the analyzer turns by theta, the transmitted amplitude falls as cos theta, and the intensity, which follows the square of the amplitude, falls as cos squared theta: that is Malus's law. A wire grid does the same job for microwaves: it blocks the field component parallel to its wires and passes the component across them.",
        steps:[
          "Look at the dock sample menu: it holds three lamp configurations labelled A, B and C with the state of each, and the zero degree intensity of each configuration is unstated and you will measure it yourself. Choose any configuration to make it the one in use, for every configuration keeps its own angles, verdicts and extraction exactly as you left them, and completing any one configuration is enough for the goal of the experiment. Start with the configuration fitted now.",
          "Choose the task Stage 1: analyzer angle in the side menu so the record button records angles, then switch the lamp on by tapping its body in the scene: note that the polarizer is fixed and only the analyzer turns.",
          "Rotate the analyzer by your hand: drag its disc in the scene around its centre until its pointer stands at the angle you want on the printed degree ring around it (the scale steps are 5 degrees and the angle is estimated to the nearest degree), and watch the digital light meter reading in the scene follow the position of the disc itself by Malus's law. You can also tap the disc to select it, then adjust it with the keyboard arrow keys, one degree per press.",
          "Press the record this angle and its reading button in the toolbar: the row is stamped with the angle the disc actually stood at and the light meter reading there, in the table of this configuration, and there is no recording while the lamp is off.",
          "Repeat the rotation and the recording until you have gathered at least seven angles for this configuration, including 0 degrees and 90 degrees themselves, spreading your angles over the whole range from 0 to 90 degrees, for the 90 degree row is the crossed check whose reading should come out close to zero.",
          "Press the readings table button in the toolbar, with the number of rows of the configuration written on the button, and review your angles, their intensities and your verdicts, deleting any row from its button if you need to, and look below the workspace: the graph of your intensity against cos squared of the angle, its best fit line and the extraction steps update automatically with every recording.",
          "For stage 2 choose the task Stage 2: grid verdict in the side menu: the transmitter radiates vertically polarized waves (their electric field is vertical). Rotate the wire grid by dragging it by hand until it stands at exactly one of its three stated orientations: wires vertical at 0 degrees, wires at 45 degrees, wires horizontal at 90 degrees, whose positions are marked around the grid in the scene.",
          "At each orientation read the digital receiver panel in the scene, choose your verdict in the side menu: passes, partly passes, or blocked, then press the record the verdict for the standing grid orientation button. Complete all three verdicts, then when one configuration is complete press the finish the experiment and save my result button below the workspace, after fitting the completed configuration whose result you want to adopt."
        ],
        extract:"The slope of your line of intensity against cos squared theta is your extracted I0, and the bench compares it with the intensity you yourself recorded at zero degrees, showing the percentage difference between them. Your reading at 90 degrees is reported as the crossed check: with the two axes crossed it should be zero, or nearly so. Stage 2 marks each of your three verdicts against the behaviour of the grid on the receiver, and the score is 75 percent of the agreement of the slope with your zero reading and 25 percent of the correctness of the verdicts. The gates are stated: no extraction before seven recorded angles including the 0 and 90 degree rows themselves and three complete verdicts for this configuration.",
        watch:"Common mistakes: skipping the 90 degree row, which is the crossed check that proves the axes are truly crossed. Crowding all your angles near zero, where cos squared barely changes: spread them out to 90. Judging the grid by its look instead of the receiver: at 45 degrees the grid passes half the power, which is a partly passes verdict, not blocked. Recording a verdict while the grid stands between the stated orientations, for verdicts are recorded at exactly 0, 45 and 90 degrees. And mixing up the configurations: every configuration has its own angles and verdicts alone, so make sure the configuration in use is the one you are measuring before you record."
      }
    }
  }
});

/* Register the batch 15 builders with the existing bench engine.
   Experiment 33 registers itself from labs/exp33.v1.js,
   Experiment 34 from labs/exp34.v1.js and Experiment 40 from
   labs/exp40.v1.js (Lab System V2). */
