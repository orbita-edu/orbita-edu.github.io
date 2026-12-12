
"use strict";
/* ============================================================
   PHASE 2, BATCH 10: Experiments 26, 27 and 28 (the AC trio)
   as hands-on benches on the same lab engine, plus ONE new
   instrument in the kit: the OSCILLOSCOPE, a waveform screen
   with a 10 by 8 graticule whose amplitude and period are
   read in divisions at 0.2 division estimation granularity
   (its least count, stated on the instrument). Its data
   sheet joins INSTRUMENT_SHEETS, and the sheets of the
   reused instruments (voltmeter, ammeter) gain their new
   Experiment 28 links. Descriptors are merged into LAB_DEFS
   and builders into LAB_BENCH_BUILDERS below, so the
   existing routing picks them up with no other system
   change. True constants stay hidden until each bench's
   extraction panel, exactly as in the earlier benches.

   CALIBRATION (audited over the full generatable parameter
   space, perfect readings at the instruments' real
   granularity, worst case on every learner-visible
   comparison kept at or under 3.5 percent):
   Exp 26: the supply amplitude is a stated 6.0 V, shown on
   channel 1 at a stated 2 V per division, exactly 3.0
   divisions. The sense resistor is a stated 2 ohm. The
   perfection pass re-audited the shipped inductance set
   (50, 60, 70, 80 and 90 mH) at the real record path and
   found per row impedance errors up to 4.52 percent (the
   small sense voltage at the higher frequencies rounds
   badly at 0.2 division on the only volts per division
   setting that keeps it on screen), so the generator is
   now constrained at build time by an acceptance gate in
   the pattern of Experiments 23 and 24: candidate
   inductances from 40 to 100 mH in 1 mH steps are replayed
   through the bench's own perfect record path (finest
   channel 2 setting that keeps the sense trace on screen
   and at least 1.5 divisions, both amplitudes rounded to
   0.2 division at record time, exactly as the record
   handler now stores them), and only a candidate whose
   worst per row impedance error and whose extracted
   inductance error from the shipped free intercept least
   squares slope both stay at or under 3.0 percent can be
   dealt. 26 of the 61 candidates pass. Typed amplitudes
   are rounded to the 0.2 division least count at record
   time, so the number the learner reads, the number the
   table derives from and the number the fit uses are one
   and the same. The bench also carries a real trigger
   level knob: a level outside the displayed wave's peak
   leaves the trace rolling, and recording stays locked
   until the level is brought back inside the wave.
   Exp 27: R is a stated 30 ohm, the sense resistor a stated
   10 ohm, C a stated 1.0 microfarad, and the hidden L is
   drawn from 20, 25, 30, 35 and 40 mH, so the accepted
   resonance lies between 796 and 1125 Hz inside the stated
   400 to 1600 Hz generator range. The extraction takes the
   two half power frequencies from the learner's own rows by
   interpolation on 1/I squared and sets f0 to the square
   root of their product. PERFECTION PASS (2026-12-01): the
   bench scene was rebuilt to the high detail standard (the
   generator unit with its screen and knobs, the four series
   components drawn as real bodies with leads and colour
   bands, and the scope probes across the sense resistor);
   the oscilloscope itself is the shared kit instrument,
   untouched. Four audit findings were fixed. (1) The
   extraction could never open at all: recorded rows store
   their current as I0 while the half power helper and the
   graph read I, so the peak scan compared undefined values,
   the peak index never left zero, and every dataset stalled
   forever at the not-bracketed message; paintRlcData now
   hands the helper the rows in its own shape, and the end
   to end drive below proves completion fires. (2) The
   record handler stored the typed amplitude raw while the
   table displayed it rounded, the displayed-versus-used
   trap of Experiments 9, 10, 21 and 22: the typed amplitude
   is now rounded to the scope's 0.2 division least count at
   record time (the same acRoundDiv single source as
   Experiment 26), so the read, stored and scored numbers
   are one. (3) A bunched subset (rows clustered on the peak
   plus one far row on each side) broke the rule through
   the shipped interpolation: the far bracket pair made the
   extracted inductance err by 4.71 percent. The extraction
   now carries honest gates in the established pattern:
   each half power crossing must be bracketed by two
   neighbouring rows no more than 50 Hz apart, and the
   highest row must be pinned by rows within 50 Hz on both
   sides (a missed peak otherwise lets rounding noise
   manufacture a false crossing on the shallow flank), and
   the bench states bilingually what is missing and why.
   (4) A real fine tuning vernier knob beside the coarse
   slider adds minus 9 to plus 9 Hz in 1 Hz steps; the
   frequency the bench uses everywhere (scene readout,
   scope wave, recorded row) is the coarse plus fine sum
   from the single source rlcFreq. Re-audit over all five
   inductances, the full integer frequency space the
   vernier opens, and 60,200 recordable datasets (sampling
   strategies plus randomised subsets) that meet the
   gates: the worst extracted errors are 1.10 percent on
   f0 and 2.23 percent on the inductance, with no failing
   dataset. Individual flank rows can
   still carry the scope's own 0.2 division estimation
   error (worst 5.9 percent on a single row at the 0.2 to
   0.5 V/div ladder gap, an exact halfway estimation); no
   scored comparison rests on a single row, and the gated
   extraction above is the comparison the bench certifies.
   Datasets that do not reach the half power level on both
   sides, or bracket a crossing too widely, stay locked,
   with the bench stating what is missing.
   Exp 28: the primary voltage is set with the unlabelled
   slider of the earlier electrical benches (4 to 12 V in
   0.5 V steps), so a perfect learner's V1 reading is exact
   on the voltmeter's 0.1 V granularity, and the bench
   refuses rows whose true secondary voltage is off the
   15 V scale or below 2.4 V, where a reading cannot be
   honest. Over every slider setting and every recordable
   turns pair (N1 from 200, 300, 600; N2 from 100, 200, 300,
   600), the audited worst per row difference between
   V2/V1 and N2/N1 is 1.82 percent, and over every subset of
   four or more distinct ratios at a fixed V1 the audited
   worst error of the fitted slope against V1 is 0.75
   percent. In the load stage the bench fixes a stated
   operating point (turns 300 and 300, load 10 ohm, primary
   12 V, stated core loss 10 percent): the primary current
   renders at 1.34 A on the ammeter's 0.02 A granularity, so
   a perfect learner's efficiency differs from the model
   efficiency of 90 percent by 0.50 percent.
   ============================================================ */

/* ---------- New instrument: OSCILLOSCOPE ----------
   A waveform screen with a 10 by 8 graticule. The trace is
   a sine of the given amplitude in divisions (peak, from
   the centre line) and the given period in divisions,
   drawn at its true position: nothing is rounded, snapped
   or highlighted, and a trace larger than the screen is
   clipped by the screen edge exactly as on a real scope.
   Minor ticks every 0.2 division along the two centre
   lines mark the estimation step: the least count of the
   instrument is 0.2 division, stated under the screen.
   The volts per division and seconds per division settings
   are stated by the bench beside the screen, because they
   belong to the channel setup, not to the waveform. */
Object.assign(LAB_INSTRUMENTS,{
  oscilloscope(ampDiv,perDiv){
    const X0=40,Y0=26,DW=32,W=10*DW,H=8*DW,CY=Y0+H/2,CX=X0+W/2;
    let grid="";
    for(let i=0;i<=10;i++){const x=X0+i*DW;grid+=`<line x1="${x}" y1="${Y0}" x2="${x}" y2="${Y0+H}" stroke="rgba(125,211,252,${i===5?0.38:0.15})" stroke-width="1"/>`;}
    for(let j=0;j<=8;j++){const y=Y0+j*DW;grid+=`<line x1="${X0}" y1="${y}" x2="${X0+W}" y2="${y}" stroke="rgba(125,211,252,${j===4?0.38:0.15})" stroke-width="1"/>`;}
    let ticks="";
    for(let k=0;k<=50;k++){const x=X0+k*DW/5;ticks+=`<line x1="${x.toFixed(1)}" y1="${CY-4}" x2="${x.toFixed(1)}" y2="${CY+4}" stroke="rgba(125,211,252,.4)" stroke-width="1"/>`;}
    for(let k=0;k<=40;k++){const y=Y0+k*DW/5;ticks+=`<line x1="${CX-4}" y1="${y.toFixed(1)}" x2="${CX+4}" y2="${y.toFixed(1)}" stroke="rgba(125,211,252,.4)" stroke-width="1"/>`;}
    let dAttr="";
    for(let x=0;x<=W;x+=4){
      const y=CY-ampDiv*DW*Math.sin(2*Math.PI*x/(perDiv*DW));
      dAttr+=(x===0?"M":"L")+(X0+x).toFixed(1)+" "+y.toFixed(1)+" ";
    }
    return `<svg viewBox="0 0 400 336" role="img" aria-label="${T("راسم إشارات: شاشة بمقياس عشرة أقسام في ثمانية وموجة جيبية","Oscilloscope: a screen with a ten by eight graticule and a sine wave")}">
    <rect x="4" y="4" width="392" height="298" rx="14" class="osc-body"/>
    <rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="#0b1a21"/>
    ${grid}
    ${ticks}
    <defs><clipPath id="oscClip"><rect x="${X0}" y="${Y0}" width="${W}" height="${H}"/></clipPath></defs>
    <g clip-path="url(#oscClip)">
      <path d="${dAttr}" fill="none" stroke="#57e389" stroke-width="6" opacity="0.16" stroke-linejoin="round"/>
      <path d="${dAttr}" fill="none" stroke="#57e389" stroke-width="2.4" stroke-linejoin="round"/>
    </g>
    <rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.4"/>
    <text class="ins-lc" x="200" y="326" text-anchor="middle">LC = 0.2 div</text>
  </svg>`;
  }
});
/* Shared scope helpers for Exps 26 and 27: the timebase the
   bench states for a frequency (the waveform always shows
   two full periods across the ten horizontal divisions, so
   one period spans five divisions), and the record guard
   that keeps readings inside the audited regime: the bench
   will not record while the sense trace is clipped by the
   screen edge or smaller than 1.5 divisions on the chosen
   setting, because neither can be read honestly at 0.2
   division granularity. */
function oscTbText(f){
  const tb=200/f;
  return (tb>=1?tb.toFixed(2):tb.toFixed(3))+" ms/div";
}

/* Exp 26 bench constants and helpers (LAB_AC, acTrue, acPerfectRow,
   acAcceptable, acPickL, acTrigAmp, acTrigOK, acTrigOKBoth) live in
   labs/exp26.v1.js (Lab System V2 module split). The shared scope
   rounding below stays here: Experiment 27's bench reads it too. */
/* The record handler rounds every typed amplitude to the
   oscilloscope's least count of 0.2 division at record
   time; this is that single rounding, used by the record
   path and by the acceptance gate alike, so the displayed,
   stored and scored reading can never diverge. */
function acRoundDiv(x){return Math.round(x*5)/5;}

Object.assign(LAB_DEFS,{
  /* Experiment 26: ALTERNATING CURRENT AND IMPEDANCE. A
     function generator of stated frequency settings drives
     a pure inductor of hidden inductance in series with a
     stated 2 ohm sense resistor. The OSCILLOSCOPE shows the
     supply waveform on channel 1 and the sense resistor
     waveform on channel 2; the learner reads both
     amplitudes in divisions, converts them with the stated
     volts per division settings, and computes the current
     amplitude from the sense resistor. Five frequencies
     unlock the graph of Z against f; the slope of the least
     squares line is 2 pi L. */
  26:{
    n:26,kind:"bench",
    formula:"Z = \\frac{V_0}{I_0}",
    init(session){
      session.bench={L:acPickL(),f:100,chan:"ch2",vd2:0.1,trig:0,trigPhase:0};
    },
    instructions:{
      ar:{
        works:"الهدف أن تستخرج الحث الذاتي L لملف من قياساتك أنت على راسم الإشارات: تقيس المعاوقة عند الترددات الخمسة المعلنة وترسمها مقابل التردد، فيعطيك ميل الخط الحث الذاتي وتقارنه بالقيمة المقبولة عند الاستخراج. في دوائر التيار المتردد لا تقاوم الملفات التيار بمقاومة أومية عادية، بل بمفاعلة حثية XL تساوي 2π في f في L: كلما زاد التردد أو زاد الحث الذاتي صعُب على التيار أن يتغير، فكبرت المفاعلة. والمعاوقة Z هي المقاومة الكلية التي يراها المصدر، وهي هنا طول الوتر في مثلث المقاومة والمفاعلة: الجذر التربيعي لمجموع مربع مقاومة الاستشعار الصغيرة ومربع المفاعلة الحثية، ولأن مقاومة الاستشعار صغيرة جدًا بجانب المفاعلة في كل ترددات هذه المنصة، تنمو Z مع التردد نموًا خطيًا تقريبًا، ميله 2πL. فإذا قست Z عند عدة ترددات ورسمتها مقابل f، أعطاك ميل خط أفضل مطابقة الحث الذاتي L للملف، وهو ثابت يبقى مخفيًا عنك حتى لوحة الاستخراج. والتيار نفسه لا يُقاس مباشرة هنا: يُقاس الجهد عبر مقاومة استشعار صغيرة معلومة القيمة على القناة الثانية لراسم الإشارات، ويُحسب التيار من قانون أوم، وهذه هي طريقة القياس الحقيقية حين لا تريد قطع الدائرة لإدخال أميتر.",
        moves:"على الصينية أعلى يسار المشهد ثلاث عينات ملفات بقيم حث مختلفة: المس عينة لتركيبها على لوحة الدائرة مكان المركبة، ولكل عينة جدولها ورسمها واستخراجها المحفوظة عند التبديل، وإكمال عينة واحدة يحقق هدف التجربة. مولد الدوال يغذي الدائرة بسعة جهد معلنة 6.0 فولت، وتردداته المعلنة خمسة: 100 و200 و300 و400 و500 هرتز. اسحب بكرة التردد على واجهة المولد بحركة دائرية فتقف عند أقرب تردد معلن، أو المسها لتتقدم إلى التردد التالي، وشاشة المولد تعرض التردد المضبوط وسعة الخرج. راسم الإشارات أسفل يمين المشهد هو أداة القياس الوحيدة: له قناتان تختار بينهما بزري CH1 وCH2 على واجهته: القناة الأولى عبر المصدر بإعداد معلن ثابت 2 فولت لكل قسم، والقناة الثانية عبر مقاومة الاستشعار 2 أوم وإعدادها تضبطه بمفتاح دوّار على واجهة الراسم من خمس درجات معلنة، تسحبه دائريًا أو تلمسه للتقدم درجة. الشاشة مقسومة إلى 10 أقسام أفقية في 8 رأسية، وعلى الخطين المركزيين تدريجات صغرى كل 0.2 قسم: هذا هو أصغر تدريج للأداة. اختر للقناة الثانية أنعم إعداد يبقي الموجة كاملة داخل الشاشة: إذا خرجت الموجة عن الشاشة أو صغُرت عن قسم ونصف لن تقبل المنصة التسجيل، لأن قراءة كهذه لا تكون صادقة. قاعدة الزمن معلنة بجانب الشاشة وتتغير مع التردد بحيث ترى دورتين كاملتين دائمًا. وعلى واجهة الراسم مقبض مستوى زناد حقيقي: اسحبه بحركة دائرية فيتحرك خط الزناد المتقطع على الشاشة معه بخطوات 0.2 قسم، والمسه ليعيد المستوى إلى الصفر. ما دام مستوى الزناد داخل قمة الموجة يبقى الأثر ثابتًا ومقروءًا، فإذا أخرجت المستوى عن القمة تدحرج الأثر على الشاشة وامتنع التسجيل حتى تعيد المستوى داخل الموجتين، لأن سعة أثر متدحرج لا تُقرأ بصدق. زر «تسجيل القراءة» يلتقط سعتي الموجتين كما تُعرضان على الشاشة في لحظته مقدّرتين بأصغر تدريج الأداة 0.2 قسم، ويحسب منهما سعة الجهد V0 وسعة التيار I0 من مقاومة الاستشعار والمعاوقة Z، فالرقم المخزّن والذي تُحسب منه المعاوقة هو الرقم المعروض بعينه.",
        steps:[
          "لاحظ المعطيات المعلنة أعلى المنصة: سعة المصدر 6.0 فولت، ومقاومة الاستشعار 2 أوم، وأن الحث الذاتي للملف المركب (العينة 1 من ثلاث عينات على الصينية) مخفي حتى الاستخراج.",
          "اسحب بكرة التردد على واجهة مولد الدوال حتى يقف عند التردد الأول 100 هرتز: شاشة المولد تعرض التردد المضبوط.",
          "المس زر CH1 على واجهة راسم الإشارات ولاحظ سعة موجة المصدر على الشاشة: عند إعداد 2 فولت لكل قسم الثابت تقف قمتها عند 3.0 أقسام بالضبط.",
          "المس زر CH2، واسحب مفتاح الفولت لكل قسم الدوّار أو المسه حتى تختار أنعم إعداد يبقي موجة مقاومة الاستشعار كاملة داخل الشاشة وكبيرة، ولاحظ سعتها بالأقسام من خط المنتصف إلى القمة.",
          "دقق مقبض مستوى الزناد على واجهة الراسم: اسحبه دائريًا حتى يقع خط الزناد المتقطع داخل قمة الموجة المعروضة فيثبت الأثر وتظهر علامة الثبات. جرّب إخراج المستوى عن القمة لترى الأثر يتدحرج، ثم أعده إلى الداخل، فلا تسجيل يقبل والأثر متدحرج.",
          "اضغط «تسجيل القراءة»: يلتقط الزر سعتي الموجتين المعروضتين بأصغر تدريج الأداة ثم يحسب منهما سعة الجهد V0 وسعة التيار I0 من مقاومة الاستشعار والمعاوقة Z، ويظهر الصف في الجدول ونقطته على الرسم.",
          "كرر القياس عند الترددات الخمسة كلها، ترددًا بعد تردد، مع ضبط إعداد القناة الثانية عند كل تردد ومستوى الزناد داخل الموجتين.",
          "انزل إلى قسم «الرسم والاستخراج»: يُرسم لك تلقائيًا Z مقابل f مع خط أفضل مطابقة بالمربعات الصغرى يتحدث مع كل قراءة.",
          "اقرأ الميل: منه تستخرج المنصة حثك الذاتي L من العلاقة الميل يساوي 2πL، وقارنه بالقيمة المقبولة ونسبة خطئك، ثم اضغط زر إنهاء التجربة لحفظ نتيجتك. وإن أردت مزيدًا من التدريب، ركّب عينة ملف أخرى من الصينية وقسها بالطريقة نفسها."
        ]},
      en:{
        works:"The aim is to extract the inductance L of a coil from your own oscilloscope measurements: you measure the impedance at the five stated frequencies and plot it against frequency, and the slope of the line gives you the inductance, which you compare with the accepted value at extraction. In alternating current circuits an inductor does not oppose the current with an ordinary ohmic resistance but with an inductive reactance XL equal to 2 pi times f times L: the higher the frequency or the larger the inductance, the harder it is for the current to change, and the larger the reactance. The impedance Z is the total opposition the source sees, and here it is the hypotenuse of the resistance and reactance triangle: the square root of the sum of the square of the small sense resistance and the square of the inductive reactance. Because the sense resistance is very small beside the reactance at every frequency of this bench, Z grows with frequency almost linearly, with a slope of 2 pi L. If you measure Z at several frequencies and plot it against f, the slope of the best fit line gives you the inductance L of the coil, a constant that stays hidden from you until the extraction panel. The current itself is not measured directly here: the voltage across a small sense resistor of known value is measured on channel 2 of the oscilloscope, and the current is worked out from Ohm's law, which is the real measuring method when you do not want to break the circuit to insert an ammeter.",
        moves:"On the tray at the top left of the scene there are three coil samples of different inductance values: tap a sample to fit it on the circuit board in place of the fitted one; each sample keeps its own table, graph and extraction when you switch, and completing any one sample achieves the experiment's goal. The function generator feeds the circuit with a stated voltage amplitude of 6.0 V, and its stated frequency settings are five: 100, 200, 300, 400 and 500 Hz. Drag the frequency knob on the generator's front panel in a circle and it settles on the nearest stated frequency, or tap it to step to the next frequency; the generator's display shows the set frequency and the output amplitude. The oscilloscope at the bottom right of the scene is the only measuring instrument: it has two channels that you choose between with the CH1 and CH2 buttons on its front panel: channel 1 across the supply at a fixed stated setting of 2 volts per division, and channel 2 across the 2 ohm sense resistor, with a setting you adjust with a rotary switch on the scope's front panel of five stated steps, which you drag in a circle or tap to advance one step. The screen is divided into 10 horizontal divisions by 8 vertical ones, and along the two centre lines there are minor ticks every 0.2 division: that is the least count of the instrument. For channel 2 choose the finest setting that keeps the whole wave inside the screen: if the wave runs off the screen or shrinks below one and a half divisions the bench will not record the row, because such a reading cannot be honest. The timebase is stated beside the screen and changes with the frequency so that you always see two full periods. On the scope's front panel there is a real trigger level knob: drag it in a circle and the dashed trigger line on the screen moves with it in steps of 0.2 division, and tap it to return the level to zero. While the trigger level lies inside the peak of the wave the trace stays steady and readable; take the level outside the peak and the trace rolls across the screen and recording stays locked until you bring the level back inside both waves, because the amplitude of a rolling trace cannot be read honestly. The «Record reading» button captures the amplitudes of the two waves exactly as they are displayed on the screen at that instant, estimated at the instrument's least count of 0.2 division, and works out from them the voltage amplitude V0, the current amplitude I0 from the sense resistor, and the impedance Z, so the number that is stored and worked from is the very number displayed.",
        steps:[
          "Note the stated data above the bench: the supply amplitude of 6.0 V, the sense resistor of 2 ohms, and that the inductance of the fitted coil (sample 1 of three coil samples on the tray) is hidden until the extraction.",
          "Drag the frequency knob on the function generator's front panel until it settles on the first frequency, 100 Hz: the generator display shows the set frequency.",
          "Tap the CH1 button on the oscilloscope's front panel and note the amplitude of the supply wave on the screen: at the fixed setting of 2 volts per division its peak stands at exactly 3.0 divisions.",
          "Tap the CH2 button, and drag the rotary volts per division switch or tap it until you choose the finest setting that keeps the sense resistor wave complete inside the screen and large, and note its amplitude in divisions from the centre line to the peak.",
          "Check the trigger level knob on the scope's front panel: drag it in a circle until the dashed trigger line falls inside the peak of the displayed wave, so the trace holds steady and the triggered mark shows. Try taking the level outside the peak to watch the trace roll, then bring it back inside, because no recording is accepted while the trace is rolling.",
          "Press «Record reading»: the button captures the two displayed wave amplitudes at the instrument's least count and then works out from them the voltage amplitude V0, the current amplitude I0 from the sense resistor, and the impedance Z, and the row appears in the table and its point on the graph.",
          "Repeat the measurement at all five frequencies, one frequency at a time, adjusting the channel 2 setting at each frequency and keeping the trigger level inside both waves.",
          "Go down to the graph and extraction section: it automatically plots Z against f with a least squares best fit line that updates with every reading.",
          "Read the slope: from it the bench extracts your inductance L from the relation slope equals 2 pi L. Compare it with the accepted value and your percentage error, then press the finish button to save your result. If you want more practice, fit another coil sample from the tray and measure it in the same way."
        ]}
    }
  }
});

/* Exp 26 bench code (ac2 helpers, buildAcBench, paintAcData) lives in labs/exp26.v1.js (Lab System V2 module split). The bench header note that stood here moved with it. */
Object.assign(LAB_DEFS,{
  /* Experiment 27: RESONANCE IN A SERIES RLC CIRCUIT. The
     circuit states R = 30 ohm and C = 1.0 microfarad, with
     a stated 10 ohm sense resistor in series and a hidden
     L. The generator frequency is stated by its own readout
     (400 to 1600 Hz in 10 Hz steps). The learner reads the
     current amplitude from the OSCILLOSCOPE across the
     sense resistor, exactly as in Experiment 26, and hunts
     the resonance peak by bracketing. The extraction takes
     the two half power frequencies from the learner's rows
     by interpolation on 1/I squared, sets the learner's
     resonance frequency to the square root of their
     product, and compares both it and the inductance
     computed from it against the accepted values. The
     oscilloscope range is set by the bench itself: at the
     dealt frequency and at every frequency change it
     auto-ranges to the finest ladder setting that keeps
     the whole wave on screen (the learner may still pick
     another setting before recording), and the record path
     carries an admission gate in the pattern of the
     Experiment 26 gate, refusing any row whose 0.2 division
     rounding alone would move its stored current by more
     than 3 percent, because a sense voltage between about
     0.80 and 1.43 volts can be presented on this ladder
     only at 0.5 volts per division, under three divisions,
     where that rounding costs up to 5.88 percent. */
  27:{
    n:27,kind:"bench",
    formula:"f_0 = \\frac{1}{2\\pi\\sqrt{L\\,C}}",
    init(session){
      const Ls=[0.020,0.025,0.030,0.035,0.040],pool=Ls.slice(),S=[];
      while(S.length<3&&pool.length)S.push(pool.splice(ri(0,pool.length-1),1)[0]);
      session.bench={L:S[0],samples:S,sampleIx:0,f:1000,fine:0,vd:0.5};
    },
    instructions:{
      ar:{
        works:"الهدف أن تستخرج تردد الرنين f0 والحث الذاتي L لملف مركّب من قراءاتك أنت على راسم الإشارات عبر مقاومة الاستشعار المعلنة: تطارد القمة بالحصر، وتحدّد نقطتي نصف القدرة بالاستيفاء بين صفوفك، فيأتيك f0 من جذر حاصل ضرب تردديهما، ومنه ومن السعة المعلنة تحسب L وتقارنه بالمقبول عند الاستخراج. في دائرة RLC على التوالي تتنافس مفاعلتان متعاكستان: المفاعلة الحثية تكبر مع التردد، والمفاعلة السعوية تصغر مع التردد. وعند تردد واحد بعينه تتساوى المفاعلتان فتلغي إحداهما الأخرى تمامًا، ولا يبقى أمام المصدر إلا المقاومة وحدها، فيمر أكبر تيار ممكن: هذا هو الرنين، وتردده f0 يساوي واحدًا مقسومًا على 2π في الجذر التربيعي لحاصل ضرب L في C. بعيدًا عن الرنين تكبر إحدى المفاعلتين فتخنق التيار، ولهذا يرسم التيار مقابل التردد قمة حادة عند f0. والقمة نفسها تُقاس بصدق من نقطتي نصف القدرة: الترددين اللذين ينخفض عندهما التيار إلى قمته مقسومة على الجذر التربيعي لاثنين، لأن حاصل ضرب هذين الترددين يساوي مربع تردد الرنين تمامًا في هذه الدائرة. فإذا وجدت نقطتي نصف القدرة من صفوفك بالاستيفاء بين القراءات، حصلت على f0 من غير أن تحتاج إلى الوقوف على القمة نفسها بدقة، ومن f0 والسعة المعلنة C تحسب الحث الذاتي L الذي يبقى مخفيًا عنك حتى لوحة الاستخراج.",
        moves:"المعطيات المعلنة أعلى المنصة: مقاومة R تساوي 30 أوم، وسعة C تساوي 1.0 ميكروفاراد، ومقاومة استشعار 10 أوم على التوالي يقرأ راسم الإشارات جهدها، وسعة مصدر 6.0 فولت، وحث ذاتي مخفي. تردد المولد تقرؤه من شاشة جهاز المولد نفسه وتضبطه ببكرته الخشنة: اسحبها بحركة دائرية فتتحرك بخطوات 10 هرتز من 400 إلى 1600 هرتز (والمسها لمسة سريعة للتقدم خطوة واحدة)، وبجانبها بكرة ضبط دقيق حقيقية (فيرنيه) تضيف من ناقص 9 إلى زائد 9 هرتز بخطوات هرتز واحد: اسحبها بحركة دائرية أيضًا، ولمسها يعيدها إلى الصفر، والتردد الذي تعمل به المنصة في كل مكان (شاشة المولد وموجة الراسم والصف المسجل) هو مجموع الخشن والدقيق من مصدر واحد، فبه تضبط آخر كسر من الخطوة حين تقترب من القمة أو من نقطة نصف قدرة. راسم الإشارات موصول عبر مقاومة الاستشعار وحدها: في كل مرة تغيّر فيها التردد تدير المنصة مفتاح الفولت لكل قسم الدوّار على الراسم تلقائيًا إلى أنعم إعداد يبقي الموجة كاملة داخل الشاشة وكبيرة، ويمكنك تدوير المفتاح بنفسك قبل التسجيل إن أردت، فيبقى اختيارك حتى تغيّر التردد من جديد. واقرأ سعة الموجة بالأقسام على شبكة الشاشة لأقرب 0.2 قسم، فزر «تسجيل القراءة» يلتقط السعة المعروضة بعينها عند أصغر تدريج للأداة (0.2 قسم) وتحسب المنصة التيار منها مقسومة على مقاومة الاستشعار، فالرقم المخزّن والذي تُحسب منه النتائج هو الرقم المعروض على الشاشة بعينه، ولا كتابة يدوية في هذه المنصة. لن تقبل المنصة التسجيل إذا خرجت الموجة عن الشاشة أو صغُرت عن قسم ونصف عند الإعداد المختار، ولن تقبله أيضًا إذا وقعت سعة الموجة عند التردد والإعداد الحاليين حيث يجعل تقريب 0.2 قسم وحده خطأ التيار أكبر من 3 بالمئة، فعندها حرّك التردد هرتزات قليلة بمقبض الضبط الدقيق أو غيّر الإعداد وسجّل من جديد. اصطاد القمة بالحصر: ابدأ بخطوات واسعة حتى تجد أين يبلغ التيار أكبره، ثم ضيّق خطواتك حول القمة، وواصل التسجيل في الاتجاهين حتى ينخفض التيار دون قيمته العظمى مقسومة على الجذر التربيعي لاثنين في كل جانب، فهذا الانخفاض هو ما يفتح الاستخراج. وانتبه لقاعدتي الصدق في الاستخراج: نقطة نصف القدرة في كل جانب تُستوفى بين صفين متجاورين، فإذا تباعد هذان الصفان أكثر من 50 هرتز لم يعد موضع النقطة صادقًا، وأعلى صف عندك يجب أن يكون مثبّتًا بصفوف ضمن 50 هرتز من جانبيه، لأن مستوى القمة نفسه يُبنى عليه. فإذا نقص شرط منهما طلبت منك المنصة صفوفًا أقرب في الموضع الناقص قبل أن تفتح الاستخراج، وبكرة الضبط الدقيق صُنعت لهذا بالضبط. وعلى صينية العينات ثلاث ملفات مرقّمة بقيم حث مختلفة مخفية عنك: ركّب أي واحدة باللمس، ولكل عينة جدولها ورسمها واستخراجها المحفوظة عند التبديل، وإكمال عينة واحدة يحقق هدف التجربة.",
        steps:[
          "لاحظ المعطيات المعلنة أعلى المنصة: R تساوي 30 أوم، وC تساوي 1.0 ميكروفاراد، ومقاومة الاستشعار 10 أوم، وأن الحث الذاتي مخفي حتى الاستخراج.",
          "على صينية العينات ثلاث ملفات مرقّمة بقيم حث مختلفة: المس أي ملف لتركيبه (لكل عينة جدولها ورسمها واستخراجها المحفوظة عند التبديل، وإكمال عينة واحدة يحقق الهدف)، ثم اسحب بكرة التردد الخشنة على جهاز المولد بحركة دائرية إلى قيمة أولى واقرأ التردد من شاشة المولد نفسه.",
          "جرّب بكرة الضبط الدقيق بجانب البكرة الخشنة: اسحبها بحركة دائرية ولاحظ أن شاشة المولد تعرض دائمًا التردد الفعّال (مجموع الخشن والدقيق)، ثم المسها لمسة سريعة لإعادتها إلى الصفر قبل أن تبدأ المسح.",
          "لاحظ إعداد الفولت لكل قسم الذي اختاره مفتاح الراسم الدوّار تلقائيًا لهذا التردد (ويمكنك تدوير المفتاح بنفسك قبل التسجيل)، واقرأ سعة موجة مقاومة الاستشعار بالأقسام على شبكة الشاشة لأقرب 0.2 قسم، ثم اضغط «تسجيل القراءة»: يلتقط الزر السعة المعروضة فيظهر الصف بترددك وتيارك المحسوب منها. فإذا رفضت المنصة الصف لأن سعة الموجة عند هذا التردد بعينه لا تُقرأ بصدق، حرّك التردد هرتزات قليلة بمقبض الضبط الدقيق وسجّل من جديد.",
          "امسح الترددات بخطوات واسعة أولًا (كل 100 هرتز مثلًا) لترى أين يقفز التيار إلى قمته.",
          "حول القمة، ضيّق خطواتك إلى 10 أو 20 هرتز وسجّل صفوفًا متقاربة تبرز شكل القمة، واستخدم بكرة الضبط الدقيق للوقوف على ترددات بعينها بين خطوات البكرة الخشنة.",
          "واصل التسجيل بعيدًا عن القمة في الاتجاهين حتى ينخفض التيار في كل جانب دون القمة مقسومة على الجذر التربيعي لاثنين (نحو 71 بالمئة من القمة)، وبما لا يقل عن سبعة صفوف في المجموع، واحرص أن يكون الصفان المحيطان بموضع الانخفاض في كل جانب متقاربين بما لا يزيد عن 50 هرتز، وأن يكون أعلى صف مثبّتًا بصفوف ضمن 50 هرتز من جانبيه، فإذا طلبت المنصة صفوفًا أقرب سجّلها في الموضع الناقص مستخدمًا الضبط الدقيق عند الحاجة.",
          "انزل إلى قسم «الرسم والاستخراج»: يرسم لك I0 مقابل f ويعلّم قمتك ونقطتي نصف القدرة المستوفتين من صفوفك.",
          "اقرأ تردد رنينك المستخرج وقارنه بالتردد المقبول المحسوب من الحث المخفي والسعة المعلنة، واقرأ حثك المحسوب من ترددك وقارنه بالحث المقبول ونسبتي الخطأ، ثم اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ]},
      en:{
        works:"The aim is to extract the resonance frequency f0 and the inductance L of a fitted coil from your own oscilloscope readings across the stated sense resistor: you hunt the peak by bracketing, locate the two half power points by interpolating between your rows, obtain f0 as the square root of the product of their frequencies, and from it and the stated capacitance work out L, comparing it with the accepted value at extraction. In a series RLC circuit two reactances compete in opposite directions: the inductive reactance grows with frequency, and the capacitive reactance shrinks with frequency. At one particular frequency the two reactances become equal and cancel each other exactly, leaving only the resistance facing the supply, so the largest possible current flows: that is resonance, and its frequency f0 equals one divided by 2 pi times the square root of the product of L and C. Away from resonance one of the reactances grows and chokes the current, so a plot of current against frequency draws a sharp peak at f0. The peak itself is measured honestly from the two half power points: the two frequencies at which the current falls to its peak value divided by the square root of two, because the product of those two frequencies equals the square of the resonance frequency exactly in this circuit. If you find the two half power points from your rows by interpolating between readings, you obtain f0 without needing to stand exactly on the peak itself, and from f0 and the stated capacitance C you work out the inductance L, which stays hidden from you until the extraction panel.",
        moves:"The stated data above the bench: a resistance R of 30 ohms, a capacitance C of 1.0 microfarad, a sense resistor of 10 ohms in series whose voltage the oscilloscope reads, a supply amplitude of 6.0 V, and a hidden inductance. The generator frequency is read from the generator unit's own LCD and set with its coarse knob: drag it in a circle and it moves in steps of 10 Hz from 400 to 1600 Hz (a quick tap advances one step), and beside it a real fine tuning vernier knob adds from minus 9 to plus 9 Hz in steps of one hertz: drag it in a circle too, and a tap returns it to zero. The frequency the bench uses everywhere (the generator LCD, the scope wave and the recorded row) is the coarse plus fine sum from a single source, so with it you set the last fraction of a step when you close in on the peak or on a half power point. The oscilloscope is connected across the sense resistor alone: every time you change the frequency, the bench turns the oscilloscope's rotary volts per division switch automatically to the finest setting that keeps the wave complete inside the screen and large, and you may still turn the switch yourself before recording if you wish; your choice then holds until you next change the frequency. Read the wave amplitude in divisions on the screen graticule to the nearest 0.2 division: the Record button captures the displayed amplitude itself at the instrument's least count (0.2 division), and the bench works out the current from it divided by the sense resistance, so the number that is stored and worked from is the very number on the screen; there is no typing on this bench. The bench will not record while the wave runs off the screen or is smaller than one and a half divisions at the chosen setting, and it will also refuse a row when, at the current frequency and setting, the 0.2 division rounding alone would make the error in the current exceed 3 percent: nudge the frequency by a few hertz with the fine tuning knob or change the setting, then record again. Hunt the peak by bracketing: start with wide steps until you find where the current reaches its largest, then narrow your steps around the peak, and keep recording in both directions until the current falls below its maximum divided by the square root of two on each side, because that fall is what unlocks the extraction. And mind the two honesty rules of the extraction: the half power point on each side is interpolated between two neighbouring rows, so if those two rows are more than 50 Hz apart the position of the point is no longer honest, and your highest row must be pinned by rows within 50 Hz on both of its sides, because the peak level itself is built on it. If either condition is missing, the bench will ask you for closer rows at the missing place before it unlocks the extraction. The fine tuning knob exists for exactly that. On the samples tray there are three numbered coils of different hidden inductance: fit any one by tapping it; each sample keeps its own table, graph and extraction when you switch, and completing one sample satisfies the experiment's goal.",
        steps:[
          "Note the stated data above the bench: R equals 30 ohms, C equals 1.0 microfarad, the sense resistor is 10 ohms, and the inductance is hidden until the extraction.",
          "On the samples tray there are three numbered coils of different inductance: tap one to fit it (each sample keeps its own table, graph and extraction when you switch, and completing one sample meets the goal). Then drag the generator's coarse frequency knob in a circle to a first value and read the frequency from the generator's own LCD.",
          "Try the fine tuning vernier knob beside the coarse knob: drag it in a circle and notice that the generator LCD always shows the effective frequency (the coarse plus fine sum). Then tap it to return it to zero before you start scanning.",
          "Note the volts per division setting the scope's rotary switch has chosen automatically for this frequency (you may turn the switch yourself before recording), read the amplitude of the sense resistor wave in divisions on the screen graticule to the nearest 0.2 division, then press «Record reading»: the button captures the displayed amplitude and the row appears with your frequency and your current worked out from it. If the bench refuses the row because the amplitude at this exact frequency cannot be read honestly, nudge the frequency by a few hertz with the fine tuning and record again.",
          "Scan the frequencies with wide steps first (every 100 Hz, for example) to see where the current jumps to its peak.",
          "Around the peak, narrow your steps to 10 or 20 Hz and record close rows that bring out the shape of the peak, and use the fine tuning knob to stand on exact frequencies between the coarse knob steps.",
          "Keep recording further from the peak in both directions until the current on each side falls below the peak divided by the square root of two (about 71 percent of the peak), with at least seven rows in total, and make sure the two rows surrounding the fall on each side are no more than 50 Hz apart, and that your highest row is pinned by rows within 50 Hz on both of its sides. If the bench asks for closer rows, record them at the missing place, using the fine tuning when you need it.",
          "Go down to the graph and extraction section: it plots I0 against f and marks your peak and the two half power points interpolated from your rows.",
          "Read your extracted resonance frequency and compare it with the accepted frequency computed from the hidden inductance and the stated capacitance, and read your inductance computed from your frequency and compare it with the accepted inductance and the two percentage errors, then press the finish button to save your result."
        ]}
    }
  },
});

/* Exp 27 bench code (rlc and rlc2 helpers, buildRlc2Bench, paintRlc2Data) lives in labs/exp27.v1.js (Lab System V2 module split). The bench header note that stood here moved with it. */

Object.assign(LAB_DEFS,{
  /* Experiment 28: THE TRANSFORMER — FLAGSHIP REBUILD on the
     Exp 11 template. Stage A: the learner picks stated
     primary and secondary turn counts by tapping the selector
     studs on the two selector plates in the scene, sets the
     primary voltage with the supply's detent knob (17 detents,
     4 to 12 V in 0.5 V steps, the shipped control settings) and
     reads V1 and V2 on two digital LCD voltmeters wired across
     the two coils. The Record button captures the two displayed
     voltages; rows store N1, N2 and the displayed pair; the
     extraction compares each row's V2/V1 with N2/N1 and fits
     V2 against the turns ratio for the rows sharing one
     displayed V1, comparing the slope with that V1. Stage B: a
     stated load resistor on the secondary at a stated fixed
     operating point; four digital meters in the loaded scene
     (V1, I1, V2, I2) are captured by the Compute button, and
     the efficiency is compared with the bench model's 90
     percent (stated core loss 10 percent).
     SINGLE SOURCE OF TRUTH: tr2Calc computes V2 = Vset*N2/N1
     at full precision; rounding happens only at the two LCD
     displays, at the voltmeters' own 0.1 V resolution
     (elecRoundV). The stage B operating point is the shipped
     trLoadTrue model untouched.
     GENERATOR, GATES AND SCORING UNCHANGED (the perfection
     pass audit of the shipped bench, whose physics,
     resolutions and gates are unchanged): N1 in {200, 300,
     600}, N2 in {100, 200, 300, 600}, Vset 4 to 12 V in
     0.5 V steps; of the 204 (Vset, turns) combinations 142
     pass the record gates (true V2 between 2.4 V and the
     15 V end of the voltmeter span, the display showing OL
     above 15 V), every Vset keeps at least 4 distinct
     recordable ratios, the worst per row difference is
     1.82 percent and the worst fitted slope error over every
     recordable subset is 0.87 percent. At the stage B point
     the displayed readings are V1 = V2 = 12.0 V, I2 = 1.20 A
     and I1 = 1.34 A, giving an efficiency of 89.55 percent,
     a difference of 0.50 percent from the model 90 percent.
     RANGE NOTE (the Exp 12 exception): each meter keeps ONE
     deliberate range — the voltmeters' 0.1 V resolution and
     15 V span are themselves part of this bench's audited
     gate calibration (the 2.4 V floor and the 15 V ceiling),
     and the stage B ammeters' 0.02 A resolution is what makes
     the displayed I1 = 1.34 A and the 0.50 percent efficiency
     difference, so no range switch is fitted.
     SAMPLES NOTE: this experiment has NO hidden measured
     component — the turn counts are stated options the
     learner selects, both voltages are read off the meters,
     and the stage B operating point is fully stated — so the
     samples rule does not apply and no artificial samples
     were invented for it.
     TOUCH: a knife switch in the secondary loop of the loaded
     scene, drawn with a hinged blade and two clear states,
     starts CLOSED (bench state s2.swClosed): opening it
     breaks the load circuit, the secondary voltmeter still
     reads the open circuit voltage, both ammeters return to
     zero, and computing the efficiency is refused, exactly as
     shipped. All interaction is direct manipulation on the
     persistent SVG roots with the letterbox-aware coordinate
     conversion: tap steps apply at pointerdown itself, and
     drag state is tracked by pointerId and cleaned on
     that pointer's pointerup and pointercancel. */
  28:{
    n:28,kind:"bench",
    formula:"\\frac{V_2}{V_1} = \\frac{N_2}{N_1}",
    init(session){
      session.bench={N1:300,N2:300,Vset:8,s2:{eta:null,swClosed:true}};
    },
    instructions:{
      ar:{
        works:"المحول ملفان حول قلب حديدي واحد: التيار المتردد في الملف الابتدائي يصنع تدفقًا مغناطيسيًا متغيرًا في القلب، وهذا التدفق نفسه يقطع لفات الملف الثانوي كلها، فيتولد في كل لفة الجهد نفسه الذي يتولد في كل لفة من لفات الابتدائي. لهذا يتناسب جهد الثانوي مع جهد الابتدائي بنسبة عدد اللفات تمامًا: V2 على V1 تساوي N2 على N1، فإذا كانت لفات الثانوي ضعف لفات الابتدائي تضاعف الجهد، وإذا كانت نصفها انخفض الجهد إلى النصف. لكن الطاقة لا تخرج كاملة: جزء منها يضيع حرارة في القلب الحديدي نفسه بفعل التيارات الدوامية والهسترة المغناطيسية، فتكون القدرة الخارجة أقل من الداخلة دائمًا، وكفاءة المحول هي نسبة القدرة الخارجة إلى الداخلة. في مرحلة الحمل تقيس الكفاءة بنفسك من أربعة عدّادات: قدرة الخرج هي جهد الثانوي في تياره، وقدرة الدخل هي جهد الابتدائي في تياره، ونموذج هذه المنصة يفقد 10 بالمئة من قدرة الدخل في القلب كما هو معلن عليها، فالكفاءة الصادقة التي ستجدها قريبة من 90 بالمئة لا من 100 بالمئة.",
        moves:"على طاولة المعمل الغامقة مشهد واحد مرسوم بأجهزته الحقيقية، وكل تحكم فيه بلمس الجهاز نفسه أو سحبه، فلا منزلقات ولا خانات كتابة. في المرحلة الأولى اختر عدد لفات الابتدائي بلمس أحد مسامير لوحة اختيار الابتدائي أسفل المشهد (200 أو 300 أو 600 لفة)، وعدد لفات الثانوي بلمس أحد مسامير لوحته (100 أو 200 أو 300 أو 600 لفة): المسمار المختار يبرز مميزًا، وعدد حزم اللفات المرسومة على طرفي القلب يتبع اختيارك. واضبط جهد الابتدائي ببكرة المصدر المتردد: المس نصفها الأيمن لرفع الجهد خطوة 0.5 فولت أو نصفها الأيسر لخفضه، أو اسحبها بحركة دائرية فتتحرك على مواضع انطباقها من 4 إلى 12 فولت، وشاشة المصدر تعرض الجهد المضبوط. الجهدان الحقيقيان تقرؤهما على فولتميترين رقميين أعلى المشهد موصولين عبر الملفين: فولتميتر الابتدائي V1 وفولتميتر الثانوي V2، وكلاهما يعرض بدقة 0.1 فولت وبمدى واحد مقصود سقفه 15 فولت لأن دقته وسقفه جزء من معايرة بوابات هذه التجربة: إن تجاوز الجهد الثانوي الحقيقي 15 فولت أظهر فولتميتره OL. اضغط زر «تسجيل القراءة» فيلتقط الصف الجهدين المعروضين على الشاشتين بعينهما مع عددي اللفات، فالرقم المسجل والذي تُبنى عليه النسب والرسم هو الرقم المعروض نفسه. لن تقبل المنصة صفًا جهده الثانوي خارج المدى (OL) أو أصغر من 2.4 فولت، لأن قراءة كهذه لا تكون صادقة: غيّر الجهد أو نسبة اللفات حتى يقع الجهد الثانوي في مدى مريح. سجّل صفوفًا عند أربع نسب لفات مختلفة على الأقل وبجهد ابتدائي واحد ثابت لفتح رسم الاستخراج، فالميل يُقاس عند جهد ثابت. في المرحلة الثانية تثبّت المنصة نقطة تشغيل معلنة: لفات 300 و300، وحمل 10 أوم على الثانوي، وجهد ابتدائي 12 فولت، وخسارة قلب معلنة 10 بالمئة، وفي مشهدها المحمّل أربعة عدّادات رقمية: الجهدان على الفولتميترين والتياران على الأميترين، فاضغط زر حساب الكفاءة فيلتقط القراءات الأربع المعروضة بعينها ويحسب كفاءتك منها. وفي الخط السفلي لدائرة الثانوي في المشهد المحمّل مفتاح سكين حقيقي هو مفتاح الحمل: يبدأ مغلقًا فتكتمل دائرة الحمل، والمس شفرته فينفتح وتنقطع دائرة الحمل: يبقى جهد الثانوي مقروءًا على فولتميتره لأنه جهد الدائرة المفتوحة، لكن تيار الثانوي يصبح صفرًا ويعود أميتر الابتدائي إلى الصفر معه، وحساب الكفاءة مرفوض ما دام المفتاح مفتوحًا لأنه لا توجد قدرة خرج تُقاس، فأغلقه بلمس الشفرة من جديد قبل حساب الكفاءة.",
        steps:[
          "المرحلة الأولى: اختر عددي اللفات N1 وN2 بلمس مسامير لوحتي الاختيار أسفل المشهد، ولاحظ عدد حزم اللفات على القلب يتبع اختيارك.",
          "اضبط بكرة المصدر المتردد بلمسها أو سحبها دائريًا إلى جهد تختاره، واقرأ الجهدين على شاشتي الفولتميترين الرقميين أعلى المشهد.",
          "اضغط «تسجيل القراءة»: يلتقط الصف الجهدين المعروضين بعينهما، ويظهر بلفّاته وجهديك ونسبة V2/V1 وفرقها عن N2/N1.",
          "إذا رفضت المنصة الصف لأن الجهد الثانوي خارج المدى (OL على فولتميتره) أو صغير جدًا، غيّر موضع البكرة أو نسبة اللفات وحاول من جديد.",
          "كرر القياس حتى تجمع أربعة صفوف على الأقل بنسب لفات مختلفة كلها عند قراءة الجهد الابتدائي نفسها، فيفتح رسم V2 مقابل نسبة اللفات واستخراجه.",
          "اقرأ ميل الخط وقارنه بجهدك الابتدائي، واقرأ فروق الصفوف المئوية، فهي صدق نسبة اللفات من قراءاتك أنت.",
          "المرحلة الثانية: لاحظ نقطة التشغيل المعلنة (لفات 300 و300، حمل 10 أوم، جهد ابتدائي 12 فولت، خسارة قلب 10 بالمئة)، واقرأ الجهدين والتيارين على العدّادات الأربعة الرقمية في المشهد المحمّل. ولاحظ مفتاح الحمل في الخط السفلي لدائرة الثانوي: جرّب فتحه بلمس شفرته فترى جهد الثانوي باقيًا على فولتميتره وتيارَي الدائرة عند الصفر، ثم أغلقه بلمس الشفرة من جديد قبل حساب الكفاءة، فالحساب مرفوض والمفتاح مفتوح.",
          "اضغط زر حساب الكفاءة: يلتقط الزر القراءات الأربع المعروضة بعينها ويعرض كفاءتك المحسوبة منها مقابل كفاءة النموذج 90 بالمئة وفرقها، ثم اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ]},
      en:{
        works:"A transformer is two coils around one iron core: the alternating current in the primary coil makes a changing magnetic flux in the core, and that same flux cuts every turn of the secondary coil, so the same voltage is induced in each turn of the secondary as in each turn of the primary. The secondary voltage is therefore proportional to the primary voltage in the exact ratio of the turn counts: V2 over V1 equals N2 over N1. If the secondary has twice the turns of the primary the voltage doubles, and if it has half the turns the voltage halves. But the energy does not come out whole: part of it is lost as heat in the iron core itself through eddy currents and magnetic hysteresis, so the output power is always less than the input power, and the efficiency of the transformer is the ratio of the output power to the input power. In the load stage you measure the efficiency yourself from four meters: the output power is the secondary voltage times its current, and the input power is the primary voltage times its current. The model of this bench loses 10 percent of the input power in the core, as stated on it, so the honest efficiency you will find is close to 90 percent, not to 100 percent.",
        moves:"On the dark lab table stands one scene drawn as its real apparatus, and every control on it works by touching or dragging the device itself: there are no sliders and no typing boxes. In stage 1, choose the primary turn count by tapping one of the studs on the primary selector plate below the scene (200, 300 or 600 turns) and the secondary turn count on its plate (100, 200, 300 or 600 turns): the chosen stud stands out highlighted, and the number of winding bands drawn on the two limbs of the core follows your choice. Set the primary voltage with the AC supply's knob: tap its right half to raise the voltage by one 0.5 V step or its left half to lower it, or drag it in a circle and it moves over its detents from 4 to 12 V, while the supply's own display shows the set voltage. The two true voltages are read on two digital voltmeters at the top of the scene wired across the two coils: the primary voltmeter V1 and the secondary voltmeter V2, each displaying at 0.1 V resolution on one deliberate range whose ceiling is 15 V, because its resolution and ceiling are part of this experiment's audited gate calibration: if the true secondary voltage exceeds 15 V its voltmeter shows OL. Press the «Record reading» button and the row captures the two voltages exactly as displayed, together with the two turn counts, so the number stored, and the one the ratios and the graph are built from, is the displayed number itself. The bench will not accept a row whose secondary voltage is out of range (OL) or smaller than 2.4 V, because such a reading cannot be honest: change the voltage or the turns ratio until the secondary voltage falls in a comfortable range. Record rows at at least four different turn ratios, all at one fixed primary voltage, to unlock the extraction graph, because the slope is measured at a fixed voltage. In stage 2 the bench fixes a stated operating point: turns 300 and 300, a load of 10 ohms on the secondary, a primary voltage of 12 V, and a stated core loss of 10 percent, and its loaded scene carries four digital meters: the two voltages on the voltmeters and the two currents on the ammeters. Press the «Compute the efficiency from the displayed readings» button and it captures the four displayed readings exactly as they are and computes your efficiency from them. In the bottom line of the secondary loop in the loaded scene there is a real knife switch, the load switch: it starts closed, completing the load circuit, and tapping its blade opens it and breaks the load circuit: the secondary voltage still reads on its voltmeter, because it is the open circuit voltage, but the secondary current becomes zero and the primary ammeter returns to zero with it, and computing the efficiency is refused while the switch is open, because there is no output power to measure. Close it again by tapping the blade before computing the efficiency.",
        steps:[
          "Stage 1: choose the turn counts N1 and N2 by tapping the studs of the two selector plates below the scene, and note the number of winding bands on the core following your choice.",
          "Set the AC supply knob by tapping it or dragging it in a circle to a voltage you choose, and read the two voltages on the displays of the two digital voltmeters at the top of the scene.",
          "Press «Record reading»: the row captures the two displayed voltages exactly as they are, and appears with its turns, your two voltages, the ratio V2/V1 and its difference from N2/N1.",
          "If the bench refuses the row because the secondary voltage is out of range (OL on its voltmeter) or too small, change the knob position or the turns ratio and try again.",
          "Repeat the measurement until you have at least four rows with different turn ratios, all at the same primary voltage reading, and the graph of V2 against the turns ratio and its extraction will unlock.",
          "Read the slope of the line and compare it with your primary voltage, and read the percentage differences of the rows: they are the honesty of the turns ratio from your own readings.",
          "Stage 2: note the stated operating point (turns 300 and 300, a load of 10 ohms, a primary voltage of 12 V, a core loss of 10 percent), and read the two voltages and the two currents on the four digital meters in the loaded scene. Note the load switch in the bottom line of the secondary loop: try opening it by tapping its blade and see the secondary voltage stay on its voltmeter while both circuit currents sit at zero, then close it again by tapping the blade before computing, because computing is refused while the switch is open.",
          "Press the «Compute the efficiency from the displayed readings» button: it captures the four displayed readings exactly as they are and shows your efficiency computed from them against the model efficiency of 90 percent and their difference. Then press the finish button to save your result."
        ]}
    }
  }
});

/* ---------- Exp 28 constants ---------- */
const LAB_TR={N1s:[200,300,600],N2s:[100,200,300,600],load:{N1:300,N2:300,RL:10,V1:12,loss:10}};
function trLoadTrue(){
  const s=LAB_TR.load,V2=s.V1*s.N2/s.N1,I2=V2/s.RL,Pout=V2*I2,Pin=Pout/(1-s.loss/100),I1=Pin/s.V1;
  return {V1:s.V1,V2:V2,I1:I1,I2:I2,etaM:100-s.loss};
}
/* ---------- Exp 28 flagship helpers ----------
   One source of truth: tr2Calc works at full precision from
   the bench state; the two voltmeter LCDs round once, at the
   instruments' own 0.1 V resolution, and the Record button
   captures the displayed pair. The stage B model is the
   shipped trLoadTrue above, untouched. */
function tr2Calc(b){
  const V2t=b.Vset*b.N2/b.N1;
  return {V2t:V2t,dispV1:elecRoundV(b.Vset),dispV2:V2t>15?null:elecRoundV(V2t),ol:V2t>15};
}
function tr2Post(x,ty,cap){
  return `<rect x="${(x-4.5).toFixed(1)}" y="${ty-20}" width="9" height="20" fill="url(#tr2Steel)" stroke="#14171b" stroke-width=".8"/>
   <circle cx="${x}" cy="${ty-24}" r="8.5" fill="${cap}" stroke="#101216" stroke-width="1.4"/>
   <circle cx="${x}" cy="${ty-24}" r="3" fill="#0c0e10"/>`;
}
function tr2PostD(x,by,cap){
  /* a post hanging from a device's bottom edge (by): stem
     downward, cap centre at (x, by+24) */
  return `<rect x="${(x-4.5).toFixed(1)}" y="${by}" width="9" height="20" fill="url(#tr2Steel)" stroke="#14171b" stroke-width=".8"/>
   <circle cx="${x}" cy="${by+24}" r="8.5" fill="${cap}" stroke="#101216" stroke-width="1.4"/>
   <circle cx="${x}" cy="${by+24}" r="3" fill="#0c0e10"/>`;
}
function tr2Wire(d,color){
  return `<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><path d="${d}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function tr2LCD(x,y,w,val,unit,on){
  return `<rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="#101216"/>
   <rect x="${x+5}" y="${y+5}" width="${w-10}" height="36" rx="4" fill="${on?"#c9dcb2":"#67735d"}"/>
   <text x="${x+w-32}" y="${y+33}" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="27" font-weight="700" fill="${on?"#1d2812":"rgba(20,28,14,.55)"}">${val}</text>
   <text x="${x+w-24}" y="${y+33}" font-size="13" font-weight="700" fill="${on?"#1d2812":"rgba(20,28,14,.55)"}">${unit}</text>`;
}
function tr2Screw(x,y){
  return `<g><circle cx="${x}" cy="${y}" r="3.2" fill="#59616a" stroke="#14171b" stroke-width="1"/><line x1="${x-2}" y1="${y}" x2="${x+2}" y2="${y}" stroke="#14171b" stroke-width="1.1"/></g>`;
}
function tr2Coil(x,n,y0,h){
  /* winding bands on one core limb: the band count follows
     the stated turns, 3 + N/100, as the shipped scene drew */
  y0=(y0===undefined?70:y0);h=(h===undefined?100:h);
  const bands=Math.round(3+n/100);let s="";
  for(let i=0;i<bands;i++){
    const y=y0+i*(h/bands);
    s+=`<rect x="${x}" y="${y.toFixed(1)}" width="46" height="${(h/bands-2.5).toFixed(1)}" rx="4" fill="url(#tr2Copper)" stroke="#5e3c14" stroke-width=".9"/><line x1="${x+6}" y1="${(y+3).toFixed(1)}" x2="${x+40}" y2="${(y+3).toFixed(1)}" stroke="#ffffff" stroke-width="1.3" opacity=".28"/>`;
  }
  return s;
}
/* Stage A analysis shared by the table and the extraction:
   per row differences, and the best fixed V1 group (the
   group whose rows share one displayed V1 and hold the most
   distinct turns ratios), fitted when it has four or more
   distinct ratios. */
function trStageA(session){
  const rows=session.rows;
  if(!rows.length)return null;
  let sumDiff=0;
  rows.forEach(r=>{r.diff=Math.abs(r.V2/r.V1-r.ratio)/r.ratio*100;sumDiff+=r.diff;});
  const groups={};
  rows.forEach(r=>{const k=r.V1.toFixed(1);(groups[k]=groups[k]||[]).push(r);});
  let best=null;
  Object.keys(groups).forEach(k=>{
    const g=groups[k],dist=new Set(g.map(r=>r.ratio)).size;
    if(!best||dist>best.dist)best={V1:g[0].V1,rows:g,dist:dist};
  });
  let fit=null,slopeErr=null;
  if(best&&best.dist>=4){
    fit=labFit(best.rows,"ratio","V2");
    if(fit&&fit.slope>0)slopeErr=Math.abs(fit.slope-best.V1)/best.V1*100;
  }
  return {meanDiff:sumDiff/rows.length,best:best,fit:fit,slopeErr:slopeErr};
}
/* ---------- Exp 28 stage B: the loaded scene ----------
   One scene on the same dark table: a fixed AC source at the
   stated 12 V operating point, the transformer at the stated
   300/300 turns, the stated 10 ohm load, the knife switch in
   the secondary bottom return, and the four digital meters
   in a row beneath, wired in with traceable right-angle
   leads (voltmeters across their coils, ammeters in series
   in the two returns). The displays follow the shipped
   trLoadTrue model and the switch state: the secondary
   voltmeter reads the open circuit voltage in both states,
   and both ammeters rest at zero while the switch is open.
   The Compute button captures the four displayed values. */
function tr2S2SceneInner(b){
  const lt=trLoadTrue();
  const closed=b.s2.swClosed!==false;
  const dV1=elecRoundV(lt.V1),dV2=elecRoundV(lt.V2);
  const dI1=closed?elecRoundI(lt.I1):0,dI2=closed?elecRoundI(lt.I2):0;
  const swCol=closed?"#2ea88a":"#cf3a2c";
  const RED="#cf3a2c",BLK="#23262b";
  const meter=(x,label,val,unit,swap)=>{
    /* swap puts the + terminal on the right post, where the
       circuit's current or lead actually arrives */
    const px=swap?x+108:x+42,mx=swap?x+42:x+108;
    return `<g>
    <rect x="${x}" y="360" width="150" height="140" rx="12" fill="url(#tr2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="${x}" y="360" width="150" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    ${tr2Post(px,360,"#c23a2e")}
    ${tr2Post(mx,360,"#26292e")}
    <text x="${px-13}" y="358" text-anchor="middle" font-size="14" font-weight="700" fill="#ff8a7a">+</text>
    <text x="${mx+13}" y="358" text-anchor="middle" font-size="14" font-weight="700" fill="#d5dbe1">−</text>
    <text x="${x+75}" y="392" text-anchor="middle" font-size="11.5" font-weight="700" letter-spacing="1.6" fill="#b6c1ca">${label}</text>
    ${tr2LCD(x+13,400,124,val,""+unit,true)}
    ${tr2Screw(x+12,488)}${tr2Screw(x+138,488)}
   </g>`;
  };
  return `
   <rect x="0" y="0" width="720" height="560" fill="url(#tr2Bg)"/>
   <rect x="0" y="470" width="720" height="90" fill="#22262c"/>
   <rect x="0" y="470" width="720" height="8" fill="#39414b"/>
   <ellipse cx="83" cy="290" rx="80" ry="7" fill="#000" opacity=".3"/>
   <ellipse cx="336" cy="290" rx="130" ry="7" fill="#000" opacity=".3"/>
   <ellipse cx="592" cy="290" rx="82" ry="7" fill="#000" opacity=".3"/>
   ${tr2Wire("M 48 126 L 48 96 L 292 96",RED)}
   ${tr2Wire("M 380 96 L 592 96 L 592 126",RED)}
   ${tr2Wire("M 292 304 L 292 336 L 294 336",RED)}
   ${tr2Wire("M 228 336 L 160 336 L 160 352 L 114 352 L 114 304",BLK)}
   ${tr2Wire("M 48 126 L 48 108 L 8 108 L 8 300 L 58 300 L 58 336",BLK)}
   ${tr2Wire("M 292 304 L 232 304 L 232 318 L 124 318 L 124 336",RED)}
   ${tr2Wire("M 380 304 L 380 340 L 430 340",RED)}
   ${tr2Wire("M 514 340 L 568 340 L 568 336",RED)}
   ${tr2Wire("M 634 336 L 634 304 L 592 304",BLK)}
   ${tr2Wire("M 478 96 L 478 318 L 464 318 L 464 336",RED)}
   <circle cx="478" cy="96" r="4" fill="#cf3a2c" stroke="#0c0e10" stroke-width="1"/>
   ${tr2Wire("M 380 304 L 344 304 L 344 348 L 398 348 L 398 336",BLK)}
   <g>
    <rect x="16" y="150" width="130" height="130" rx="12" fill="url(#tr2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="16" y="150" width="130" height="14" rx="7" fill="#ffffff" opacity=".07"/>
    ${tr2Post(48,150,"#c23a2e")}
    ${tr2PostD(114,280,"#26292e")}
    <text x="35" y="138" text-anchor="middle" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="127" y="292" text-anchor="middle" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="81" y="182" text-anchor="middle" font-size="11.5" font-weight="700" letter-spacing="1.6" fill="#b6c1ca">AC SOURCE</text>
    ${tr2LCD(28,192,106,dV1.toFixed(1),"V",true)}
    <text x="81" y="254" text-anchor="middle" font-size="9" letter-spacing="1.2" fill="#7d8791">${T("ثابت عند نقطة التشغيل","FIXED AT THE OPERATING POINT")}</text>
    ${tr2Screw(28,268)}${tr2Screw(134,268)}
   </g>
   <g>
    <rect x="216" y="120" width="240" height="160" rx="10" fill="url(#tr2Body)" stroke="#14171b" stroke-width="1.4"/>
    <rect x="216" y="120" width="240" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="336" y="114" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">TRANSFORMER · N1 = N2 = 300</text>
    ${tr2Post(292,120,"#c23a2e")}
    ${tr2Post(380,120,"#c23a2e")}
    ${tr2PostD(292,280,"#26292e")}
    ${tr2PostD(380,280,"#26292e")}
    <rect x="282" y="136" width="108" height="13" fill="url(#tr2Core)" stroke="#14171b" stroke-width="1.1"/>
    <rect x="282" y="251" width="108" height="13" fill="url(#tr2Core)" stroke="#14171b" stroke-width="1.1"/>
    <rect x="292" y="136" width="15" height="128" fill="url(#tr2Core)" stroke="#14171b" stroke-width="1.1"/>
    <rect x="365" y="136" width="15" height="128" fill="url(#tr2Core)" stroke="#14171b" stroke-width="1.1"/>
    ${tr2Coil(276,300,152,96)}
    ${tr2Coil(349,300,152,96)}
   </g>
   <g>
    <rect x="520" y="150" width="144" height="130" rx="10" fill="url(#tr2Body)" stroke="#14171b" stroke-width="1.4"/>
    <rect x="520" y="150" width="144" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="592" y="144" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">${T("حمل الثانوي","SECONDARY LOAD")}</text>
    ${tr2Post(592,150,"#c23a2e")}
    ${tr2PostD(592,280,"#26292e")}
    <line x1="592" y1="174" x2="592" y2="186" stroke="#878f98" stroke-width="3"/>
    <rect x="578" y="186" width="28" height="52" rx="9" fill="#cbb27a" stroke="#14171b" stroke-width="1.3"/>
    <line x1="578" y1="198" x2="606" y2="198" stroke="#c0392b" stroke-width="4"/>
    <line x1="578" y1="208" x2="606" y2="208" stroke="#26221c" stroke-width="4"/>
    <line x1="578" y1="218" x2="606" y2="218" stroke="#c9a227" stroke-width="4"/>
    <line x1="592" y1="238" x2="592" y2="256" stroke="#878f98" stroke-width="3"/>
    <text x="592" y="272" text-anchor="middle" font-size="11" font-weight="700" fill="#dfe7ee">RL = ${LAB_TR.load.RL} Ω</text>
   </g>
   <g>
    <rect x="402" y="322" width="140" height="40" rx="7" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <circle cx="430" cy="340" r="8.5" fill="#353a41" stroke="#101216" stroke-width="1.4"/>
    <circle cx="430" cy="340" r="3" fill="#0c0e10"/>
    <circle cx="514" cy="340" r="8.5" fill="#353a41" stroke="#101216" stroke-width="1.4"/>
    <circle cx="514" cy="340" r="3" fill="#0c0e10"/>
    <g transform="rotate(${closed?0:-52} 430 340)">
     <rect x="430" y="336.5" width="84" height="7" rx="3.5" fill="url(#tr2Steel)" stroke="#14171b" stroke-width="1"/>
     <circle cx="508" cy="340" r="9.5" fill="${swCol}" stroke="#101216" stroke-width="1.3"/>
     <circle cx="508" cy="340" r="3" fill="#101216" opacity=".35"/>
    </g>
    <circle cx="430" cy="340" r="2.6" fill="#101216"/>
    <text x="472" y="380" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">${T("مفتاح الحمل","LOAD SWITCH")} · ${closed?"ON":"OFF"}</text>
    <rect x="396" y="316" width="152" height="52" fill="#ffffff" opacity="0" style="cursor:pointer"/>
   </g>
   ${meter(16,"VOLTMETER V1",dV1.toFixed(1),"V",true)}
   ${meter(186,"AMMETER I1",dI1.toFixed(2),"A",true)}
   ${meter(356,"VOLTMETER V2",dV2.toFixed(1),"V",true)}
   ${meter(526,"AMMETER I2",dI2.toFixed(2),"A",false)}`;
}
function paintTrData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#trData");if(!wrap)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){wrap.innerHTML="";return;}
  const head=`<th>N1</th><th>N2</th><th>${T("جهدك المعروض V1 (فولت)","Your displayed V1 (V)")}</th><th>${T("جهدك المعروض V2 (فولت)","Your displayed V2 (V)")}</th><th>N2/N1</th><th>V2/V1</th><th>${T("الفرق ٪","Difference %")}</th><th></th>`;
  const body=rows.map((r,i)=>{
    const d=Math.abs(r.V2/r.V1-r.ratio)/r.ratio*100;
    return `<tr><td dir="ltr">${r.N1}</td><td dir="ltr">${r.N2}</td><td dir="ltr">${(+r.V1).toFixed(1)}</td><td dir="ltr">${(+r.V2).toFixed(1)}</td><td dir="ltr">${r.ratio.toFixed(3)}</td><td dir="ltr">${(r.V2/r.V1).toFixed(3)}</td><td dir="ltr">${d.toFixed(1)}%</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`;
  }).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <h3 style="margin-top:14px">${T("الرسم والاستخراج: المرحلة الأولى","Graph and extraction: stage 1")}</h3>`;
  const A=trStageA(session);
  if(!A||!A.fit){
    const have=A&&A.best?A.best.dist:0;
    html+=`<p class="small" style="margin:0">${T("اجمع صفوفًا عند "+AR(4)+" نسب لفات مختلفة على الأقل، كلها عند قراءة الجهد الابتدائي نفسها، لفتح رسم المرحلة الأولى. أكبر مجموعة عندك الآن عند جهد واحد فيها "+AR(have)+" من "+AR(4)+" نسب مختلفة.","Collect rows at at least 4 different turn ratios, all at the same primary voltage reading, to unlock the stage 1 graph. Your largest single voltage group currently has "+have+" of 4 different ratios.")}</p>`;
    wrap.innerHTML=html;
  }else{
    const g=b8Graph(A.best.rows,"ratio","V2","tr",T("رسم جهد الثانوي مقابل نسبة اللفات عند جهد ابتدائي ثابت","Scatter graph of the secondary voltage against the turns ratio at a fixed primary voltage"),"N2/N1",T("جهد الثانوي V2 (فولت)","Secondary voltage V2 (V)"),2,0);
    const eq="V2 = "+A.fit.slope.toFixed(2)+" · (N2/N1) "+(A.fit.inter<0?"-":"+")+" "+Math.abs(A.fit.inter).toFixed(2);
    html+=`
   ${g?g.svg:""}
   <p class="lab-eq" dir="ltr">${eq}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("متوسط فروق صفوفك بين V2/V1 وN2/N1","Mean difference of your rows between V2/V1 and N2/N1")}</span><b dir="ltr">${A.meanDiff.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("الجهد الابتدائي الثابت لمجموعة الرسم","Fixed primary voltage of the fitted group")}</span><b dir="ltr">V1 = ${A.best.V1.toFixed(1)} V</b></div>
     <div class="lab-xrow"><span>${T("ميل خط V2 مقابل نسبة اللفات","Slope of the line of V2 against the turns ratio")}</span><b dir="ltr">${A.fit.slope.toFixed(2)} V</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ الميل مقابل جهدك الابتدائي","Percentage error of the slope against your primary voltage")}</span><b dir="ltr">${A.slopeErr.toFixed(1)}%</b></div>
   </div>
   <h3 style="margin-top:16px">${T("المرحلة الثانية: الحمل والكفاءة","Stage 2: the load and the efficiency")}</h3>
   <p class="small" style="margin:0 0 8px">${T("نقطة تشغيل معلنة ومثبتة: لفات ","A stated, fixed operating point: turns ")}<b dir="ltr">N1 = ${LAB_TR.load.N1} · N2 = ${LAB_TR.load.N2}</b>${T("، وحمل على الثانوي "," and a load on the secondary of ")}<b dir="ltr">RL = ${LAB_TR.load.RL} Ω</b>${T("، وجهد ابتدائي مضبوط على "," and a primary voltage set to ")}<b dir="ltr">${LAB_TR.load.V1} V</b>${T("، وخسارة قلب معلنة "," and a stated core loss of ")}<b dir="ltr">${LAB_TR.load.loss}%</b>${T(" من قدرة الدخل. اقرأ العدّادات الأربعة الرقمية في المشهد المحمّل واضغط زر حساب الكفاءة فيلتقط قراءاتها المعروضة."," of the input power. Read the four digital meters in the loaded scene and press the Compute button and it captures their displayed readings.")}</p>
   <p class="small" id="trSwState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="trScene2" dir="ltr"><svg id="tr2Svg2" viewBox="0 0 720 560" role="img" aria-label="${T("المشهد المحمّل: مصدر متردد ثابت عند 12 فولت، ومحول بلفات 300 و300، وحمل 10 أوم على الثانوي، ومفتاح سكين في الخط السفلي لدائرة الثانوي، وأربعة عدّادات رقمية: فولتميتران وأميتران","The loaded scene: a fixed 12 V AC source, a transformer with 300 and 300 turns, a 10 ohm load on the secondary, a knife switch in the bottom line of the secondary circuit, and four digital meters: two voltmeters and two ammeters")}"></svg></div>
   <button class="btn amber block" id="trEta" style="margin-top:12px;min-height:52px">${T("حساب الكفاءة من القراءات المعروضة","Compute the efficiency from the displayed readings")}</button>
   <p class="small lab-hint" id="trHint2"></p>
   <div id="trEtaOut"></div>`;
    wrap.innerHTML=html;
    const lt=trLoadTrue();
    const svg2=wrap.querySelector("#tr2Svg2");
    const hint2=wrap.querySelector("#trHint2"),out=wrap.querySelector("#trEtaOut");
    const paintS2=()=>{
      if(svg2)svg2.innerHTML=tr2S2SceneInner(b);
      const st=wrap.querySelector("#trSwState");
      if(st)st.innerHTML=b.s2.swClosed
        ?T("مفتاح الحمل: ","Load switch: ")+"<b>"+T("مغلق، ودائرة الحمل مكتملة","Closed, and the load circuit is complete")+"</b>"+T(" · الأميتران يقرآن تيارَي نقطة التشغيل، ويمكنك حساب الكفاءة من القراءات المعروضة. المس شفرة المفتاح في الخط السفلي لدائرة الثانوي بالمشهد لفتحه."," · both ammeters read the operating point currents, and you can compute the efficiency from the displayed readings. Tap the switch blade in the bottom line of the secondary loop in the scene to open it.")
        :T("مفتاح الحمل: ","Load switch: ")+"<b>"+T("مفتوح، ودائرة الحمل مقطوعة","Open, and the load circuit is broken")+"</b>"+T(" · جهد الثانوي ما زال على فولتميتره (جهد الدائرة المفتوحة) لكن التيارين عند الصفر، وحساب الكفاءة متوقف حتى تغلق المفتاح بلمس شفرته في المشهد."," · the secondary voltage is still on its voltmeter (the open circuit voltage) but both currents rest at zero, and computing the efficiency is paused until you close the switch by tapping its blade in the scene.");
    };
    if(svg2){
      svg2.addEventListener("pointerdown",e=>{
        const r=svg2.getBoundingClientRect();const s=Math.min(r.width/720,r.height/560),ox=(r.width-720*s)/2,oy=(r.height-560*s)/2;
        const px=(e.clientX-r.left-ox)/s,py=(e.clientY-r.top-oy)/s;
        if(px>=396&&px<=548&&py>=316&&py<=368){
          b.s2.swClosed=!b.s2.swClosed;
          paintS2();
          if(hint2)hint2.textContent=b.s2.swClosed
            ?T("أُغلق مفتاح الحمل: اكتملت دائرة الحمل من جديد، ويقرأ الأميتران تيارَي نقطة التشغيل، ويمكنك حساب الكفاءة من القراءات المعروضة.","The load switch is closed: the load circuit is complete again, both ammeters read the operating point currents, and you can compute the efficiency from the displayed readings.")
            :T("فُتح مفتاح الحمل: انقطعت دائرة الحمل، فبقي جهد الثانوي على فولتميتره (جهد الدائرة المفتوحة) وعاد الأميتران إلى الصفر، وحساب الكفاءة متوقف حتى تغلق المفتاح. صفوف المرحلة الأولى وكفاءتك المحسوبة محفوظة كما هي.","The load switch is open: the load circuit is broken, so the secondary voltage stays on its voltmeter (the open circuit voltage) and both ammeters have returned to zero, and computing the efficiency is paused until you close the switch. Your stage 1 rows and any computed efficiency are kept as they are.");
        }
      });
    }
    const paintEta=()=>{
      if(!out)return;
      if(b.s2.eta===null||b.s2.eta===undefined){out.innerHTML="";return;}
      const etaDiff=Math.abs(b.s2.eta-lt.etaM)/lt.etaM*100;
      out.innerHTML=`
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("قدرة الخرج من القراءات المعروضة: V2 في I2","Output power from the displayed readings: V2 times I2")}</span><b dir="ltr">${(b.s2.Pout).toFixed(2)} W</b></div>
     <div class="lab-xrow"><span>${T("قدرة الدخل من القراءات المعروضة: V1 في I1","Input power from the displayed readings: V1 times I1")}</span><b dir="ltr">${(b.s2.Pin).toFixed(2)} W</b></div>
     <div class="lab-xrow"><span>${T("كفاءتك المحسوبة من القراءات المعروضة","Your efficiency computed from the displayed readings")}</span><b dir="ltr">${b.s2.eta.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("كفاءة نموذج المنصة (100 بالمئة ناقص خسارة القلب المعلنة)","Efficiency of the bench model (100 percent minus the stated core loss)")}</span><b dir="ltr">${lt.etaM.toFixed(0)}%</b></div>
     <div class="lab-xrow"><span>${T("نسبة فرق كفاءتك عن النموذج","Percentage difference of your efficiency from the model")}</span><b dir="ltr">${etaDiff.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="trFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
      const fb=out.querySelector("#trFinish");
      if(fb)fb.onclick=()=>{
        if(session.finished)return;
        session.finished=true;fb.disabled=true;
        const score=Math.max(0,Math.min(100,Math.round(100-(A.meanDiff+A.slopeErr+etaDiff)/3)));
        const explain=T(
          "في المرحلة الأولى قرأت جهدي المحول على فولتميترَي العدة الرقميين عند نسب لفات مختلفة، فجاء متوسط فرق صفوفك بين V2/V1 وN2/N1 مقدار "+A.meanDiff.toFixed(1)+"٪، وعند جهدك الابتدائي الثابت "+A.best.V1.toFixed(1)+" فولت جاء ميل رسم V2 مقابل نسبة اللفات "+A.fit.slope.toFixed(2)+" فولت، بنسبة خطأ "+A.slopeErr.toFixed(1)+"٪ عن جهدك نفسه، وهو تأكيد أن نسبة اللفات وحدها هي ما يضبط نسبة الجهدين. وفي مرحلة الحمل التقط زر الحساب قراءات العدّادات الأربعة المعروضة عند نقطة التشغيل المعلنة فجاءت كفاءتك "+b.s2.eta.toFixed(1)+"٪ مقابل كفاءة النموذج "+lt.etaM.toFixed(0)+"٪، بفرق "+etaDiff.toFixed(1)+"٪. الكفاءة لم تبلغ 100 بالمئة لأن 10 بالمئة من قدرة الدخل تضيع حرارة في القلب الحديدي، كما هو معلن على المنصة، وهذا الفقد هو ثمن نقل الطاقة بمجال مغناطيسي متغير.",
          "In stage 1 you read the two transformer voltages on the digital voltmeters at different turn ratios, and the mean difference of your rows between V2/V1 and N2/N1 came out as "+A.meanDiff.toFixed(1)+"%, and at your fixed primary voltage of "+A.best.V1.toFixed(1)+" V the slope of the graph of V2 against the turns ratio came out as "+A.fit.slope.toFixed(2)+" V, a percentage error of "+A.slopeErr.toFixed(1)+"% against your own voltage, confirming that the turns ratio alone sets the ratio of the two voltages. In the load stage the Compute button captured the four displayed meter readings at the stated operating point and your efficiency came out as "+b.s2.eta.toFixed(1)+"% against the model efficiency of "+lt.etaM.toFixed(0)+"%, a difference of "+etaDiff.toFixed(1)+"%. The efficiency did not reach 100 percent because 10 percent of the input power is lost as heat in the iron core, as stated on the bench, and that loss is the price of transferring energy with a changing magnetic field.");
        completeExp(session.exp,score,explain);
      };
    };
    const eb=wrap.querySelector("#trEta");
    if(eb)eb.onclick=()=>{
      if(b.s2.swClosed===false){if(hint2)hint2.textContent=T("مفتاح الحمل مفتوح: دائرة الحمل مقطوعة وتيار الثانوي صفر، فلا توجد قدرة خرج تُقاس ولا يمكن حساب كفاءة من قراءات دائرة مفتوحة. أغلق مفتاح الحمل بلمس شفرته في المشهد المحمّل، ثم اضغط حساب الكفاءة من جديد.","The load switch is open: the load circuit is broken and the secondary current is zero, so there is no output power to measure and no efficiency can be computed from open circuit readings. Close the load switch by tapping its blade in the loaded scene, then press Compute the efficiency again.");return;}
      /* Displayed equals used: the Compute button captures
         the four values the meters display at this instant
         (voltages at 0.1 V, currents at the ammeters' 0.02 A
         resolution), and the stored powers and efficiency are
         derived from those displayed values alone. */
      const V1=elecRoundV(lt.V1),V2=elecRoundV(lt.V2),I1=elecRoundI(lt.I1),I2=elecRoundI(lt.I2);
      b.s2.Pout=V2*I2;b.s2.Pin=V1*I1;b.s2.eta=b.s2.Pout/b.s2.Pin*100;
      if(hint2)hint2.textContent=T("حُسبت الكفاءة من القراءات المعروضة: انظر النتيجة بالأسفل.","The efficiency was computed from the displayed readings: see the result below.");
      paintEta();
    };
    paintS2();
    paintEta();
  }
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintTrData(session);};});
}

/* ============================================================
   BATCH 11 (Exps 18, 20 and 29): three more benches on the
   same lab engine, reusing the kit instruments (voltmeter,
   ammeter, stopwatch, ruler). Exp 29 adds one stated scale
   to the kit ammeter: a milliampere range rendered by
   LAB_INSTRUMENTS.ammeterMA below. Descriptors are merged
   into LAB_DEFS and builders into LAB_BENCH_BUILDERS below,
   so the existing routing picks them up with no other system
   change. True constants stay hidden until each bench's
   extraction panel, exactly as in the earlier benches.

   CALIBRATION (audited over the full generatable parameter
   space, perfect readings at the instruments' real
   granularity, worst case on every learner-visible
   comparison kept at or under 3.5 percent):
   Exp 18: the sheet grid is x from -4 to 4 cm and y from
   -3 to 3 cm. For the parallel plates the session supply is
   drawn from 8, 10 and 12 V and the potential is exactly
   linear in x, so every pair of completed traces gives a
   perfect learner exactly the accepted central field:
   worst error 0.00 percent. For the two point electrodes
   the model is V = 5 + K ln(r- / r+) with K drawn from
   1.6, 1.8, 2.0 and 2.2; the bench only assigns target
   potentials that at least three grid points read exactly
   on the voltmeter's 0.1 V granularity and that cross the
   central axis exactly once, and over all four K values
   and every pair of assignable targets the audited worst
   error of E = dV/dx against the accepted central field
   50K V/m is 0.00 percent.
   Exp 20: the motor constant is fixed by the motor at
   km = 0.20 rev/s per volt and the starting threshold V0
   is drawn from 0.8, 1.0, 1.2, 1.5 and 2.0 V. The counting
   method is stated on the bench: the disc marker starts
   at the reference line when the stopwatch starts, the
   disc turns only while the watch runs — driven by the
   stopwatch's own elapsed experiment time, one time base
   for disc, counter and watch (corrected 2026-12-05; the
   shipped frame-delta integrator under-rotated the disc
   below 20 fps and live sessions extracted 0.126 and
   0.100 against 0.20) — and the learner reads the disc's
   revolutions on the digital counter, to 0.01 rev, over
   10 experiment seconds (the scaled stopwatch runs at
   factor 0.5, so 1 experiment second is 2 real seconds
   and the fastest disc speed is about 1.1 turns per real
   second). Rows are only accepted when the row's own
   counted speed is at least 1 rev per experiment second.
   Over every threshold, every subset of five or more
   recordable voltages, and every stop time in the gate,
   the audited worst error of the fitted slope against km
   is 0.75 percent (the earlier 1.01 percent figure assumed
   whole turns and stop times of 9.9 to 10.1 s only; whole
   turns at a 10.2 to 10.3 s stop reach 27.45 percent,
   which is why the counter reads to 0.01 rev).
   Exp 29: the protective resistor is a stated 47 ohm, the
   hidden knee is drawn from 0.65, 0.70 and 0.75 V and the
   hidden dynamic resistance from 15 and 20 ohm, so the
   current at the 3 V end of the stated supply readout
   never exceeds 37.9 mA, inside the stated 40 mA limit and
   inside the 50 mA span of the milliampere meter. The
   extraction fits the tangent to the steep section
   (current at least 5 mA) by least squares of the diode
   voltage on the current, with each point's diode voltage
   computed from the stated supply setting and the
   learner's own current, Vd = Vs - I R, because the
   voltmeter's 0.5 V divisions cannot locate the knee to
   the needed fineness; the plotted curve itself is the
   learner's typed voltmeter and milliampere readings,
   rounded at record time to the instruments' own
   granularity (0.1 V and 0.2 mA), so the stored and
   scored numbers are exactly the displayed ones. The
   extraction only unlocks with at least 9 forward points,
   at least 2 of them below the knee (current at most
   1 mA), at least 4 steep points and a steep current span
   of at least 25 mA. PERFECTION PASS RE-AUDIT (2026-12-01):
   the shipped 15 mA span gate FAILED the standing rule on
   adversarial minimal subsets (worst dynamic resistance
   error 4.12 percent at knee 0.75 V, rd 20 ohm, over the
   exhaustive minimal 4-steep-point subsets of all six
   pairs), so the span gate was raised to 25 mA, which
   every session can still reach (the smallest available
   steep span, at knee 0.75 V and rd 20 ohm, is 28.4 mA).
   Over all six (knee, rd) pairs, the exhaustive minimal
   subsets, the named honest strategies and tens of
   thousands of random sampling strategies per pair that
   meet the unlock conditions, the audited worst errors
   are now 2.07 percent on the knee voltage and 3.07
   percent on the dynamic resistance. On steep rows the
   0.2 mA rounding of the current costs at most 1.24
   percent; below the knee the true current (at most
   0.05 mA) sits under the milliampere meter's 0.2 mA
   granularity and reads 0.0 mA, which is why no visible
   comparison rests on those rows beyond their stated
   at most 1 mA classification. The bench also carries a
   polarity reversing switch: in reverse the diode blocks
   (a 0.02 mA leakage, displayed as 0.0 mA) and nearly the
   whole supply voltage appears across it; reverse rows
   are tagged and kept out of the forward extraction.
   Exp 29 CORRECTION (2026-12-01, the per-row Vd question
   settled): in the configuration above, the diode voltage
   was read on the kit voltmeter LAB_INSTRUMENTS.voltmeter,
   its single 0 to 15 V range: smallest division 0.5 V
   (the least count stated in that instrument's own
   definition), needle and record granularity 0.1 V. Over
   the full generatable space (all six knee and rd pairs,
   all 61 supply steps), the worst deviation of a stored
   row's Vd from the true diode voltage on steep rows was
   6.263 percent (knee 0.65 V, rd 15 ohm, Vs 1.05 V: true
   Vd 0.7468 V stored as 0.7 V), above the 3.5 percent
   ceiling; the span-25 gate had never touched Vd
   rounding, so that figure stood in the shipped span-25
   configuration too. No value printed to the learner was
   ever computed from a single row's Vd alone: the table
   cell and the plotted curve point only display the
   stored Vd, and the knee and dynamic resistance come
   from the least squares tangent over the steep points
   with each point's Vd computed as Vs - I R. The kit
   ranged voltmeter LAB_INSTRUMENTS.voltmeterR offers a
   finer range suited to a 0 to 2 V diode voltage (its
   CFG entry for 3 V full scale: minor division 0.1 V,
   stated LC 0.1 V), and this bench now uses it,
   bench-locally only: paintMeters renders
   voltmeterR(Vd, 3), typed readings are estimated to a
   fifth of the finer division and rounded at record to
   0.02 V, and the table prints Vd to two decimals; the
   shared instrument is untouched. Forward Vd never
   exceeds 1.43 V and reverse Vd never exceeds 3.00 V,
   so the 3 V range covers every recordable row without
   overload. Re-audited on the final file over the full
   space: the worst per-row Vd deviation on steep rows
   is now 1.222 percent (knee 0.65 V, rd 20 ohm, Vs
   1.05 V: true Vd 0.7694 V stored as 0.76 V), inside the
   ceiling. The extraction never used the stored Vd, so
   its worst errors are unchanged and were re-verified
   on the final file on the shipped audit basis
   (exhaustive minimal 4-steep-point subsets, span gate
   25 mA): worst knee error 2.067 percent and worst
   dynamic resistance error 3.068 percent; a wider
   exhaustive pass over 5 and 6 point steep subsets puts
   the knee worst at 2.194 percent (rd unchanged at
   3.068 percent), still inside the ceiling. End-to-end
   drive on the final file at the hardest pair (knee
   0.75 V, rd 20 ohm, the smallest available steep span,
   28.4 mA): knee error 0.415 percent, dynamic resistance
   error 0.750 percent, score 99; the same drive at the
   other five pairs scores 99 to 100.
   ============================================================ */

/* ---------- Exp 18 constants and helpers ---------- */
/* PERFECTION PASS RE-AUDIT (2026-12-01): the full generatable
   space was enumerated, 24 sessions (2 geometries x 4 K values
   x 3 supply voltages; K is inert for plates and Vs for points,
   so 7 physically distinct sessions, all enumerated anyway),
   with perfect readings at the real granularities: the
   voltmeter needle at its 0.1 V granularity and the map scale
   at its 0.5 cm least count, whose trace markers sit exactly
   on integer centimetre positions, so a perfect separation
   reading is exact. The bench is EXACT BY CONSTRUCTION. The
   record check compares the typed reading with the needle
   value itself, so a checked potential carries 0 percent
   error, and the unrounded true potential of any recordable
   point deviates from its trace target by at most 1.26
   percent (at most 0.05 V, the needle granularity). For the
   field extraction, over all 216 ordered pairs of completed
   traces a learner can select, E = dV/dx reproduces the
   accepted central field with 0.000 percent error in every
   session: the plates field is uniform so dV/dx is exact,
   and for point electrodes the surviving targets are the
   symmetric centre three, whose rounded values satisfy
   round1(V at plus or minus 1 cm) = 5 minus or plus K/2
   exactly for all four K values. Every session offers at
   least 3 completable targets (points: 3 targets of 3, 7 and
   3 points; plates: 4 targets of at least 7 points), so no
   gate or generator constraint is needed. */
const LAB_EQP={Kset:[1.6,1.8,2.0,2.2],Vsset:[8,10,12]};
/* Exp 18 model helpers (eqPotential, eqRound1, eqTargets, eqAcceptedE, eqTracedCount) live in labs/exp18.v1.js (Lab System V2 module split). LAB_EQP stays above: LAB_DEFS[18] init in this file reads it. */

Object.assign(LAB_DEFS,{
  /* Experiment 18: ELECTRIC FIELD LINES as an equipotential
     mapping bench. A conductive sheet carries a printed
     centimetre grid and two electrodes, either two point
     electrodes or two parallel plates, fed by a stated
     supply; three such field configurations sit on the
     bench's tray, drawn per attempt by the standing
     generator. The learner moves a probe from grid point to
     grid point, reads the potential on the digital
     VOLTMETER, and hunts the points whose potential equals
     each assigned target, building equipotential traces
     point by point. Between two neighbouring traces, on the
     central axis, they measure the separation with two
     cursors on the map's centimetre scale and the bench
     computes E = dV/dx from their own values, against the
     model's accepted central field. */
  18:{
    n:18,kind:"bench",
    formula:"E = \\frac{\\Delta V}{\\Delta x}",
    init(session){
      /* Three field configurations on the tray at the top of
         the scene, each drawn from the standing generator
         (geometry by coin flip, K from LAB_EQP.Kset, Vs from
         LAB_EQP.Vsset) and distinct from the others: the
         second always takes the opposite geometry, so every
         attempt offers both geometries. Each configuration
         keeps its own traces, extraction choice and result
         in bench.cfgs, and completing any one configuration
         achieves the experiment's goal. The top-level geom /
         K / Vs mirror the fitted configuration. */
      const draw=(geom)=>{
        return {geom:geom||(Math.random()<0.5?"points":"plates"),
          K:LAB_EQP.Kset[ri(0,LAB_EQP.Kset.length-1)],
          Vs:LAB_EQP.Vsset[ri(0,LAB_EQP.Vsset.length-1)],
          sel:{x:0,y:0},contact:false,target:null,traces:{},eA:null,eB:null,eRes:null,curA:-5,curB:5};
      };
      const c0=draw();
      const c1=draw(c0.geom==="points"?"plates":"points");
      let c2=draw();
      let guard=0;
      while(guard++<60&&(c2.geom===c0.geom&&c2.K===c0.K&&c2.Vs===c0.Vs||c2.geom===c1.geom&&c2.K===c1.K&&c2.Vs===c1.Vs))c2=draw();
      const cfgs=[c0,c1,c2];
      session.bench={cfgs:cfgs,cfgIx:0,geom:c0.geom,K:c0.K,Vs:c0.Vs,
        sel:c0.sel,contact:false,target:null,traces:c0.traces,eA:null,eB:null,eRes:null};
    },
    instructions:{
      ar:{
        works:"الجهد الكهربائي عند نقطة هو الطاقة الكامنة لوحدة الشحنة عندها، والمجال الكهربائي هو مدى سرعة تغيّر هذا الجهد من مكان إلى مكان: حيث تتقارب خطوط تساوي الجهد يكون المجال قويًا، وحيث تتباعد يكون ضعيفًا، وشدة المجال بين خطين متجاورين تساوي فرق الجهد بينهما مقسومًا على المسافة بينهما. وخط تساوي الجهد هو الخط الذي يبقى الجهد ثابتًا على كل نقطة فيه، ولهذا لا يبذل أي شغل في تحريك شحنة على امتداده. وخطوط تساوي الجهد لا تتقاطع مع خطوط المجال أبدًا بل تعامدها في كل نقطة، لأن المجال يشير دائمًا في اتجاه أسرع انخفاض للجهد، وأسرع انخفاض يكون عموديًا على خط ثبات الجهد. فإذا رسمت خطوط تساوي الجهد على ورقة موصلة بمجس وفولتميتر، حصلت على خريطة المجال كله من غير أن تقيس المجال نفسه مباشرة، وهذا ما تفعله في هذه المنصة.",
        moves:"الورقة الموصلة على لوحتها أعلى طاولة المعمل مطبوع عليها شبكة سنتيمترية: الأعمدة من سالب 4 إلى موجب 4 سم والصفوف من سالب 3 إلى موجب 3 سم، وفي وسطها صف المحور المركزي. وعلى الصينية أعلى المشهد ثلاث بطاقات إعدادات مجال مرقمة من 1 إلى 3 مرسومة من نفس مولّد المنصة: تحمل كل بطاقة أحد إعدادين، قطبين نقطيين عند طرفي المحور الأفقي أو لوحين متوازيين عند الجانبين يبعد كل منهما 5 سم عن المركز، فتجد على الصينية الإعدادين معًا وبطاقة ثالثة تكرر أحدهما بقيم مختلفة، وبجهد مصدر معلن لكل إعداد مكتوب على بطاقته وعلى شاشة مصدر التيار أسفل المشهد. المس بطاقة إعداد لتركيبه على اللوحة مكان المركب، ولكل إعداد آثاره واستخراجه المحفوظة عند التبديل، فالتبديل لا يمسح شيئًا، وإكمال أي إعداد واحد يحقق هدف التجربة. المجس يتحرك بضغطة على أي نقطة شبكة (عدا موضعي القطبين النقطيين نفسيهما) وهو مرفوع عن الورقة، ويبدأ مرفوعًا فتبقى شاشة الفولتميتر الرقمي عند الصفر: اضغط مقبض المجس نفسه في المشهد لينزل طرفه على الورقة عند النقطة المختارة فيلامسها، واضغطه مرة أخرى ليرتفع، فلا يتحرك المجس إلى نقطة جديدة إلا وهو مرفوع ولا تُسجَّل أي نقطة إلا وهو ملامس. والفولتميتر الرقمي على الطاولة أسفل يمين المشهد موصول بالمجس بسلكيه، ويعرض على شاشته جهد النقطة المختارة حين يكون المجس ملامسًا بدقة 0.1 فولت، وهي الدقة التي بُنيت عليها معايرة هذه المنصة فمداه واحد مقصود. اختر جهدًا مستهدفًا من الشرائح أسفل المشهد، ثم جسّ نقطة بعد نقطة واضغط «تسجيل النقطة» فيلتقط الزر الجهد المعروض على الشاشة في تلك اللحظة: لا تُسجَّل النقطة في أثر الجهد المستهدف إلا إذا كان المعروض مساويًا للهدف تمامًا، وإلا أخبرتك المنصة بجهد النقطة الحقيقي لتواصل الجسّ، فالصدق هنا أن تقرأ كل نقطة بنفسك على الشاشة لا أن تقدّر مواضع الخط. ويكتمل الأثر بثلاث نقاط على الأقل، وتحتاج إلى أثرين مكتملين على الأقل قبل خطوة المجال. وفي خطوة المجال تسحب مؤشرَي مقياس السنتيمتر بإصبعك أو بالماوس حتى يقف كل منهما عند موضع نقطة أثره على المحور المركزي، فتُقرأ المسافة بينهما من موضعيهما نفسهما.",
        steps:[
          "لاحظ الإعداد المركب الآن على صينية الإعدادات أعلى المشهد: هندسته وجهد مصدره المعلن على بطاقته، وركّب إعدادًا آخر بالضغط على بطاقته إن أردت، فلكل إعداد آثاره المحفوظة ولا يمسح التبديل شيئًا.",
          "اختر أول جهد مستهدف من شرائح الأهداف أسفل المشهد.",
          "اضغط نقطة على الشبكة لتحريك المجس إليها وهو مرفوع عن الورقة، ثم اضغط مقبض المجس نفسه في المشهد لينزل طرفه على الورقة ويلامسها، واقرأ جهد النقطة على شاشة الفولتميتر الرقمي لأقرب 0.1 فولت.",
          "اضغط «تسجيل النقطة»: يلتقط الزر الجهد المعروض على الشاشة، فإن طابق الهدف سُجّلت النقطة في الأثر وظهرت على الخريطة، وإلا أخبرتك المنصة بجهد النقطة الحقيقي لتواصل الجسّ.",
          "ارفع المجس بضغطة ثانية على مقبضه وحرّكه إلى النقطة التالية ثم اضغطه عليها، وواصل الجسّ نقطة بعد نقطة حتى تجمع ثلاث نقاط على الأقل لهذا الهدف، فيكتمل أثره.",
          "كرر العمل مع جهد مستهدف ثانٍ على الأقل حتى يكتمل أثران أو أكثر.",
          "في قسم استخراج المجال: اختر أثرين متجاورين مكتملين، ثم اسحب مؤشرَي مقياس السنتيمتر حتى يقف المؤشر الأخضر المزرقّ عند موضع نقطة الأثر الأول على المحور المركزي والمؤشر الكهرماني عند موضع نقطة الأثر الثاني، كما تعلّمهما العلامتان فوق المقياس، فتظهر المسافة بينهما Δx بالسنتيمتر.",
          "اضغط حساب شدة المجال: تحسب المنصة E من فرق الجهد بين هدفيك والمسافة التي وقف عندها المؤشران، وتقارنها بالمجال المركزي المقبول لإعدادك ونسبة خطئك، ثم اضغط زر إنهاء التجربة لحفظ نتيجتك. وإن أردت مزيدًا من التدريب، ركّب إعدادًا آخر من الصينية وكرر العمل عليه."
        ]},
      en:{
        works:"The electric potential at a point is the potential energy per unit charge there, and the electric field is how fast that potential changes from place to place: where the equipotential lines crowd together the field is strong, where they spread apart it is weak, and the field strength between two neighbouring lines equals the potential difference between them divided by the distance between them. An equipotential line is a line along which the potential stays constant at every point, which is why no work is done moving a charge along it. Equipotential lines never cross field lines; they meet them at right angles at every point, because the field always points in the direction of the steepest fall of potential, and the steepest fall is perpendicular to a line of constant potential. So if you trace the equipotentials on a conductive sheet with a probe and a voltmeter, you obtain a map of the whole field without ever measuring the field itself directly, and that is what you do on this bench.",
        moves:"The conductive sheet on its board at the top of the lab table carries a printed centimetre grid: columns from -4 to +4 cm and rows from -3 to +3 cm, with the central axis as its middle row. On the tray at the top of the scene sit three numbered field configuration cards, 1 to 3, drawn from the same bench generator: each card carries one of two configurations, two point electrodes at the ends of the horizontal axis or two parallel plates at the sides, each 5 cm from the centre, so the tray holds both configurations together with a third card repeating one of them with different values, with a stated supply voltage for each configuration written on its card and on the display of the DC supply below the scene. Tap a configuration's card to fit it on the board in place of the fitted one; each configuration keeps its own traces and extraction when you switch, so switching erases nothing, and completing any one configuration achieves the experiment's goal. The probe moves by tapping any grid point (except the positions of the two point electrodes themselves) while it is lifted off the sheet, and it starts lifted, so the digital voltmeter's display rests at zero: tap the handle of the probe itself in the scene to press its tip onto the sheet at the selected point so it makes contact, and tap it again to lift it, so the probe only moves to a new point while lifted and a point can only be recorded while it is in contact. The digital voltmeter on the table at the bottom right of the scene is wired to the probe by its two leads, and its display shows the potential of the selected point while the probe is in contact, at 0.1 V resolution, the resolution this bench's calibration is built on, so its single range is deliberate. Choose a target potential from the chips below the scene, then probe point after point and press «Record point», and the button captures the potential shown on the display at that instant: a point is only recorded in the trace of the target if the displayed value equals the target exactly; otherwise the bench tells you the true potential of the point so you can keep probing, so honesty here means reading every point yourself on the display rather than guessing where the line runs. A trace is complete with at least three points, and you need at least two completed traces before the field step. In the field step you drag the two cursors of the centimetre scale with your finger or the mouse until each stands at the position of its trace's central axis point, and the separation is read from the cursors' own positions.",
        steps:[
          "Note the configuration now fitted on the configurations tray at the top of the scene: its geometry and its stated supply voltage on its card, and fit another configuration by tapping its card if you wish; each configuration keeps its own saved traces and switching erases nothing.",
          "Choose the first target potential from the target chips below the scene.",
          "Tap a point on the grid to move the probe to it while it is lifted off the sheet, then tap the handle of the probe itself in the scene so its tip presses onto the sheet in contact, and read the point's potential on the digital voltmeter's display to the nearest 0.1 V.",
          "Press «Record point»: the button captures the potential shown on the display; if it matches the target, the point is recorded in the trace and appears on the map; otherwise the bench tells you the true potential of the point so you can keep probing.",
          "Lift the probe with a second tap on its handle, move it to the next point and press it down again, and keep probing point by point until you have collected at least three points for this target, completing its trace.",
          "Repeat the work with at least a second target potential until two or more traces are complete.",
          "In the field extraction section, choose two neighbouring completed traces, then drag the two cursors of the centimetre scale until the teal cursor stands at the position of the first trace's central axis point and the amber cursor at the second trace's, as the markers above the scale show them, and the separation Δx between them appears in centimetres.",
          "Press «Compute field strength»: the bench works out E from the potential difference between your two targets and the separation the cursors stand at, compares it with the accepted central field for your configuration and your percentage error, then press the finish button to save your result. If you want more practice, fit another configuration from the tray and repeat the work on it."
        ]}
    }
  }
});

/* Exp 18 bench code (eq2 helpers, buildEqBench, paintEqData) lives in labs/exp18.v1.js (Lab System V2 module split). */

/* Exp 26 bench registration lives in labs/exp26.v1.js (Lab System V2 module split). */
/* Exp 27 bench registration lives in labs/exp27.v1.js (Lab System V2 module split). */
/* LAB_BENCH_BUILDERS[28] is registered by labs/exp28.v1.js on load (Magnetism Batch 1). */

/* ---------- Exp 20 constants and helpers ---------- */
/* PERFECTION PASS RE-AUDIT (2026-12-01) — SUPERSEDED IN PART
   by the TIME-BASE FIX of 2026-12-05, recorded here so the
   history stays honest. The 2026-12-01 audit enumerated the
   generatable space (5 starting thresholds x the 25 supply
   settings, whole turns = floor of speed x time, stop times
   at the displayed tenth 9.9, 10.0 and 10.1 experiment
   seconds) and found a worst fitted slope error of 1.01
   percent against km = 0.20 — but it modelled the disc as
   turning at exactly motSpeed per experiment second of the
   WATCH. The shipped animation loop did not do that: it
   integrated the disc angle from requestAnimationFrame
   deltas capped at 0.05 s while the stopwatch read
   wall-clock time, so at any frame rate below 20 fps the
   disc silently under-rotated by 0.05/frame-gap. Two full
   live visitor sessions on the published bench extracted
   0.126 and 0.100 rev/s/V against the accepted 0.20 (errors
   36.9 and 49.9 percent, intercepts nearly intact — the
   signature of a proportional, speed-scaled deficit), and
   the shipped integrator reproduced in simulation at about
   12 and 10 fps gives slopes of 0.126 and 0.097 to 0.100:
   the two time bases were the root cause. THE FIX (in
   buildMotBench's loop): the disc angle is integrated over
   the stopwatch's OWN value, delta by delta, so disc,
   counter and watch share one time base at any frame rate,
   and the counted revolutions equal floor-to-hundredths of
   speed x watch time by construction. DECLARED MODEL
   CHANGE, with its justification: the digital revolution
   counter now reads revolutions to 0.01 rev instead of
   whole turns only. Whole-turn counting cannot meet the
   platform's 3.5 percent audit tolerance under the natural
   procedure at ANY stop time off 10.0 by more than about
   0.1 s: the floor loss is a sawtooth of the speed, nearly
   commensurate with the 0.5 V detent grid, and it wraps
   inside ordinary five-row subsets — over every threshold,
   every subset of five or more recordable voltages and
   dense stop times from 9.9 to 10.5 experiment seconds the
   whole-turn worst fitted slope error is 27.45 percent
   (and 11.65 percent for the exact first live session's
   own pattern, integer voltages 8 to 12 at a 10.3 s stop on
   the V0 = 0.8 sample). At 0.01 rev resolution the same
   full enumeration gives a worst slope error of 0.75
   percent and a worst starting-voltage estimate deviation
   of 0.03 V, inside every band the bench states. km, the
   V0 generating set, the detents, the fit and the score
   are untouched. The starting voltage is still compared
   qualitatively only, as stated on the bench, and the band
   text follows the actual deviation, so the statement is
   never false. The ammeter reading enters no visible
   comparison and no extraction. */
const LAB_MOT={km:0.20,V0set:[0.8,1.0,1.2,1.5,2.0],factor:0.5};
function motSpeed(b){return LAB_MOT.km*Math.max(0,b.Vset-b.V0);}
function motI(b){return b.Vset<=0?0:elecRoundI(0.08+0.07*motSpeed(b));}

Object.assign(LAB_DEFS,{
  /* Experiment 20: THE SIMPLE DC MOTOR — FLAGSHIP REBUILD
     on the Exp 11 template. A small motor on a variable
     supply with a digital VOLTMETER across it, a digital
     AMMETER in series, a reversing switch and a revolution
     counter on the motor plate. The learner sets the voltage
     on the detent supply knob (0 to 12 V in 0.5 V steps, the
     shipped bench's own control settings), runs the scaled
     stopwatch
     (factor 0.5, stated on the bench) and the counter reads
     the revolutions of the marked disc, to 0.01 rev, over
     10 experiment seconds; the Record button captures the
     two displayed meter values, the stopwatch time and the
     counter's revolutions. Five voltages unlock the graph of speed against
     V; the slope is the learner's motor constant and the
     voltage intercept estimates the starting threshold.
     SAMPLES (the standing samples rule): the measured
     unknown of this bench is the motor's starting voltage
     V0, drawn per session from the shipped set
     LAB_MOT.V0set, so the bench carries THREE motor samples
     on a tray, each with its own V0 drawn from that same set
     (all distinct, so at least 0.2 V apart), sample 1 being
     exactly the value the standing generator dealt at init.
     Each sample keeps its own rows, graph and extraction,
     and completing any one sample completes the experiment.
     The motor constant km = 0.20 rev/s per volt is the
     bench's fixed accepted constant, as shipped.
     PHYSICS, GATES AND SCORING UNCHANGED: speed =
     km * max(0, Vset - V0) at full precision, the ammeter
     display is motI at its 0.02 A resolution, the voltmeter
     display rounds at 0.1 V; rows are refused while the
     watch runs, with no count, with a counting time outside
     9 to 11 experiment seconds, or when the row's OWN
     counted speed (counter revolutions over watch time) is
     below 1 rev per experiment second — the gate judges the
     row itself, exactly as the instructions state (the
     shipped gate tested the model's true speed instead, and
     could accept a row printing below 1 rev/s); the fit,
     the score (100 minus the percentage error of the slope
     against km) and the qualitative intercept comparison
     are the shipped ones. TIME BASE AND COUNTER CORRECTED
     2026-12-05 (see the LAB_MOT note): the disc is driven
     by the stopwatch's own elapsed experiment time, so the
     counter's reading is the disc's true revolutions at any
     frame rate, and the counter reads to 0.01 rev; over
     every threshold, every subset of five or more
     recordable voltages and every stop time in the gate,
     the worst fitted slope error against km is 0.75
     percent. */
  20:{
    n:20,kind:"bench",
    formula:"n = k_m\\,(V - V_0)",
    init(session){
      const first=LAB_MOT.V0set[ri(0,LAB_MOT.V0set.length-1)];
      const v0s=[first];let guard=0;
      while(v0s.length<3&&guard++<200){
        const v=LAB_MOT.V0set[ri(0,LAB_MOT.V0set.length-1)];
        if(v0s.indexOf(v)<0)v0s.push(v);
      }
      session.bench={Vset:6,V0:first,samples:v0s,sampleIx:0,discAngle:0,turns:0,expPrev:0,wasRunning:false,dir:1};
    },
    instructions:{
      ar:{
        works:"في محرك التيار المستمر الصغير يحوّل التيار المار في ملف يدور داخل مجال مغناطيسي الطاقة الكهربائية إلى دوران، وكلما زاد الجهد المطبق زاد التيار وزادت سرعة الدوران. لكن العلاقة ليست من الصفر: يحتاج المحرك إلى جهد أدنى قبل أن يدور أصلًا، لأن قوة الاحتكاك في محامله تقاوم بدء الحركة، ولأن الملف الدائر يولّد أثناء دورانه قوة دافعة كهربائية عكسية تعاكس جهد المصدر وتكبر مع السرعة حتى تتوازن معه. ولهذا يرسم عدد اللفات في الثانية مقابل الجهد خطًا مستقيمًا لا يبدأ من الأصل بل يقطع محور الجهد عند جهد البدء هذا، وميل الخط هو ثابت المحرك: عدد اللفات في الثانية التي يكسبها المحرك مقابل كل فولت إضافي. فإذا قست السرعة عند جهود عدة ورسمتها، أعطاك الميل ثابت محركك، وأعطاك موضع قطع الخط لمحور الجهد تقديرك لجهد البدء، وكلا الثابتين مخفي عنك حتى لوحة الاستخراج.",
        moves:"على طاولة المعمل الغامقة مشهد واحد مرسوم بأجهزته الحقيقية، وكل تحكم فيه بلمس الجهاز نفسه أو سحبه، فلا منزلقات ولا خانات كتابة. أعلى يسار المشهد صينية عليها ثلاث عينات محركات مرقّمة، لكل عينة جهد بدئها V0 المخفي الخاص من نفس مجموعة توليد المنصة المعلنة: المس عينة لتركيبها على لوحة القياس مكان المركبة، ولكل عينة صفوفها ورسمها واستخراجها المحفوظة عند التبديل، وإكمال عينة واحدة يحقق هدف التجربة. جهد المصدر تضبطه ببكرة المصدر ذات مواضع الانطباق: خمسة وعشرون موضعًا من 0 إلى 12 فولت بخطوات 0.5 فولت، مس نصفها الأيمن لرفع موضع ونصفها الأيسر لخفض موضع، أو اسحبها بحركة دائرية للتنقل بين المواضع، والجهد الحقيقي تقرؤه على شاشة الفولتميتر الرقمي عبر المحرك (دقة العرض 0.1 فولت)، والتيار على شاشة الأميتر الرقمي على التوالي معه (دقة العرض 0.02 أمبير). والسرعة تُقاس بالعدّ: قرص دوّار على لوحة المحرك عليه علامة واضحة وخط مرجعي ثابت في أعلاه، وعدّاد لفات رقمي على اللوحة نفسها يعرض لفات القرص بدقة 0.01 لفة. ساعة الإيقاف أسفل المشهد ساعة بمقياس زمن معلن: زمن التجربة الذي تعرضه يجري بنصف سرعة الزمن الحقيقي، فالثانية التجريبية الواحدة ثانيتان حقيقيتان، وذلك ليبقى دوران القرص بطيئًا بما يكفي لمتابعته بصدق. حين تبدأ الساعة من الصفر يعود مؤشر القرص إلى خط المرجع ولا يدور القرص إلا والساعة تعمل، فيعرض العدّاد لفات القرص المتراكمة خلال 10 ثوانٍ تجريبية بدقة 0.01 لفة، فتدخل حصة اللفة الأخيرة الجارية عند لحظة الإيقاف في القراءة بدقة المئوية هذه. أوقف الساعة عند 10.0 ثوانٍ تجريبية، ثم اضغط «تسجيل القراءة» فيلتقط الصف الجهد المعروض والتيار المعروض وزمن ساعتك وقراءة اللفات على العدّاد بعينها، وتحسب المنصة سرعتك من عدد لفاتك مقسومًا على زمن ساعتك. ولن تُقبل صفوف بسرعة أقل من لفة واحدة في الثانية التجريبية، لأن عدّ لفات أقل من ذلك في عشر ثوانٍ لا يكون دقيقًا. وفي الدائرة مفتاح عكس اتجاه بوضعين معلّمين، أمامي وعكسي، على لوحته أعلى يمين المشهد: المس لوحة المفتاح فينعكس قطبا المصدر على المحرك، فيدور القرص في الاتجاه المعاكس وبمقدار السرعة نفسه عند الجهد نفسه، ويُوسم كل صف تسجله باتجاه الدوران الذي أُخذ فيه، بينما يعمل الاستخراج على مقادير السرعة في الاتجاهين معًا. وقلب المفتاح أثناء عدّ جارٍ يلغي ذلك العدّ ويصفّر الساعة، لأن العدّ المختلط بين اتجاهين لا معنى له.",
        steps:[
          "اختر عينتك من الصينية أعلى يسار المشهد بلمسها إن أردت غير المركبة، ولاحظ أن لكل عينة جهد بدء خاصًا بها مخفيًا حتى استخراجها.",
          "المس بكرة المصدر أو اسحبها بحركة دائرية لاختيار جهد من مواضعها بخطوات 0.5 فولت، واقرأ الجهد على شاشة الفولتميتر والتيار على شاشة الأميتر بعد استقرارهما.",
          "صفّر ساعة الإيقاف إن كانت تحمل قراءة سابقة، ثم ابدأها: يبدأ القرص الدوران من خط المرجع ويبدأ عدّاد اللفات العدّ.",
          "أوقف الساعة حين تعرض 10.0 ثوانٍ تجريبية، ولاحظ قراءة عدّاد اللفات في لوحة المحرك (لفات بدقة 0.01 لفة).",
          "اضغط «تسجيل القراءة»: يلتقط الصف الجهد المعروض والتيار المعروض وزمن الساعة وعدد اللفات بعينها، ويظهر بجهدك وتيارك ولفاتك وزمنك وسرعتك بلفة في الثانية.",
          "جرّب الاتجاه الآخر: المس لوحة مفتاح عكس الاتجاه أعلى يمين المشهد فينعكس اتجاه دوران القرص، ثم عدّ وسجّل صفًا عند جهد تختاره في الاتجاه العكسي، ولاحظ أن الصف موسوم بالعكسي في الجدول وأن مقدار السرعة عند الجهد نفسه لا يتغير.",
          "غيّر موضع البكرة إلى جهد جديد وكرر العدّ والتسجيل حتى تجمع خمسة صفوف على الأقل بجهود مختلفة لعينتك المركبة.",
          "انزل إلى قسم «الرسم والاستخراج»: يرسم لك السرعة مقابل الجهد مع خط أفضل مطابقة بالمربعات الصغرى ومعادلته.",
          "اقرأ الميل: هو ثابت محركك بلفة في الثانية لكل فولت، وقارنه بالثابت المقبول ونسبة خطئك، ولاحظ تقديرك لجهد البدء من موضع قطع الخط لمحور الجهد وقارنه نوعيًا بجهد بدء عينتك، ثم اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ]},
      en:{
        works:"In a small DC motor, the current through a coil turning inside a magnetic field converts electrical energy into rotation, and the higher the applied voltage, the larger the current and the faster the rotation. But the relation does not start from zero: the motor needs a minimum voltage before it turns at all, because the friction in its bearings resists the start of motion, and because the turning coil generates, as it turns, a back EMF that opposes the supply voltage and grows with speed until it balances it. That is why a plot of revolutions per second against voltage is a straight line that does not pass through the origin but meets the voltage axis at this starting voltage, and the slope of the line is the motor constant: the revolutions per second the motor gains for each additional volt. So if you measure the speed at several voltages and plot it, the slope gives you your motor constant, and the point where the line meets the voltage axis gives you your estimate of the starting voltage, and both constants stay hidden from you until the extraction panel.",
        moves:"On the dark lab table stands one scene drawn as its real apparatus, and every control on it works by touching or dragging the device itself: there are no sliders and no typing boxes. At the top left of the scene a tray holds three numbered motor samples, each with its own hidden starting voltage V0 from the bench's own stated generating set: tap a sample to fit it on the measuring plate in place of the fitted one; each sample keeps its own rows, graph and extraction when you switch, and completing any one sample achieves the experiment's goal. You set the supply voltage with the supply knob's detents: twenty-five positions from 0 to 12 V in 0.5 V steps; tap its right half to step up one detent and its left half to step down, or drag it in a circle to walk the detents, and the true voltage is read on the digital voltmeter's display across the motor (0.1 V display resolution), and the current on the digital ammeter's display in series with it (0.02 A display resolution). The speed is measured by counting: a rotating disc on the motor plate carries a clear marker and a fixed reference line at its top, and a digital revolution counter on the same plate reads the disc's revolutions to 0.01 rev. The stopwatch below the scene runs on a stated time scale: the experiment time it displays advances at half the rate of real time, so one experiment second is two real seconds, which keeps the turning of the disc slow enough to follow honestly. When the watch starts from zero, the marker of the disc returns to the reference line, and the disc turns only while the watch is running, so the counter shows the disc's accumulated revolutions during 10 full experiment seconds to a resolution of 0.01 rev, and the share of the final turn in progress at the moment you stop enters the reading at that hundredth resolution. Stop the watch at 10.0 experiment seconds, then press «Record reading» and the row captures the displayed voltage, the displayed current, your watch time and the counter's revolutions exactly as they are, and the bench works out your speed from your turns divided by your watch time. Rows at speeds below one revolution per experiment second are not accepted, because counting fewer turns than that in ten seconds cannot be accurate. The circuit also carries a direction reversing switch with two labelled positions, Forward and Reverse, on its plate at the top right of the scene: tap the switch plate and the polarity of the supply at the motor is swapped, so the disc turns the other way at the same speed magnitude for the same voltage, and every row you record is tagged with the direction of rotation it was taken in, while the extraction works on the speed magnitudes in both directions together. Flipping the switch during a count in progress voids that count and resets the watch, because a count mixed between two directions means nothing.",
        steps:[
          "Choose your sample from the tray at the top left of the scene by tapping it if you want a different one, and note that each sample has its own starting voltage, hidden until its extraction.",
          "Tap or circularly drag the supply knob to choose a voltage from its 0.5 V detents, and read the voltage on the voltmeter display and the current on the ammeter display after they settle.",
          "Reset the stopwatch if it carries an earlier reading, then start it: the disc begins turning from the reference line and the revolution counter begins counting.",
          "Stop the watch when it shows 10.0 experiment seconds, and note the revolution counter's reading on the motor plate (revolutions to 0.01 rev).",
          "Press «Record reading»: the row captures the displayed voltage, the displayed current, the watch time and the number of turns exactly as they are, and appears with your voltage, your current, your turns, your time and your speed in revolutions per second.",
          "Try the other direction: tap the reversing switch plate at the top right of the scene so the disc turns the other way, then count and record a row at a voltage you choose in the Reverse direction, and note that the row is tagged Reverse in the table and that the speed magnitude at the same voltage does not change.",
          "Move the knob to a new voltage and repeat the counting and recording until you have at least five rows at different voltages for your fitted sample.",
          "Go down to the graph and extraction section: it plots the speed against the voltage with a least squares best fit line and its equation.",
          "Read the slope: it is your motor constant in revolutions per second per volt. Compare it with the accepted constant and your percentage error, and note your estimate of the starting voltage from where the line meets the voltage axis and compare it qualitatively with the starting voltage of your sample, then press the finish button to save your result."
        ]}
    }
  },
  /* Experiment 29: THE DIODE AND SEMICONDUCTORS. A silicon
     diode in series with a stated 47 ohm protective
     resistor on a variable supply set by dragging the knob
     on its cabinet and stated by its readout window. The
     VOLTMETER sits across the diode on its 3 V range and
     the AMMETER, on the milliampere range this bench
     states, sits in series, and the learner records the
     characteristic point by point from the standing
     displayed values of the two meters, with fine supply
     steps below and through the knee and wider steps above
     it. The bench carries THREE diode samples drawn from
     the shipped generator sets, each with its own preserved
     table, graph and extraction. The extraction draws the
     tangent to the steep section of their own curve and
     reports its voltage intercept as their knee, and the
     slope of the steep section as their dynamic
     resistance. */
  29:{
    n:29,kind:"bench",
    formula:"V_d = V_k + I\\,r_d",
    init(session){
      const vkFirst=[0.65,0.70,0.75][ri(0,2)],rdFirst=[15,20][ri(0,1)];
      const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;};
      const vkRest=shuf([0.65,0.70,0.75].filter(v=>v!==vkFirst));
      const vkOrder=[vkFirst].concat(vkRest);
      session.bench={Vs:0,pol:1,ix:0,sel:"Vs",tblOpen:false,Vk:vkFirst,rd:rdFirst,
        samples:vkOrder.map((vk,i)=>({Vk:vk,rd:i===0?rdFirst:[15,20][ri(0,1)],rows:[]}))};
    },
    instructions:{
      ar:{
        works:"الثنائي شبه الموصل وصلة تسمح للتيار بالمرور في اتجاه واحد بسهولة وتمنعه تقريبًا في الاتجاه الآخر. وفي الاتجاه الأمامي لا يمر تيار يذكر ما دام جهد الثنائي دون جهد الركبة، نحو 0.7 فولت للسليكون، لأن حاجز الوصلة الداخلي لم يُهزم بعد. وحين يتجاوز الجهد الركبة ينهار الحاجز ويقفز التيار قفزات كبيرة مع زيادات صغيرة جدًا في الجهد، فترسم خاصية التيار مقابل الجهد ركبة حادة: فرعًا شبه أفقي قبلها وفرعًا شديد الانحدار بعدها. والفرع الحاد نفسه ليس عموديًا تمامًا: ميله يعطي المقاومة الديناميكية للثنائي، وهي المقاومة التي يبديها الثنائي للتغيرات الصغيرة حول نقطة عمله بعد فتحه. وجهد الركبة نفسه لا يُقرأ من نقطة واحدة بل بطريقة المماس: يُرسم مماس للفرع الحاد من منحنى قياساتك أنت ويُمدّ حتى يقطع محور الجهد، فنقطة القطع هي تقديرك لجهد الركبة، وهذان الثابتان، الركبة والمقاومة الديناميكية، مخفيان عنك حتى لوحة الاستخراج.",
        moves:"على طاولة المعمل مساحة عمل واحدة مرسومة بأجهزتها الحقيقية، وكل تحكم فيها بلمس الجهاز نفسه أو سحبه، فلا منزلقات ولا خانات كتابة. أعلى يسار المشهد صينية عليها ثلاث عينات ثنائيات مرقّمة، لكل عينة جهد ركبتها ومقاومتها الديناميكية المخفيان الخاصان من نفس مجموعتي توليد المنصة المعلنتين: المس عينة لتركيبها مكان المركبة، ولكل عينة صفوفها ورسمها واستخراجها المحفوظة عند التبديل، وإكمال عينة واحدة يحقق هدف التجربة. الدائرة: مصدر متغير، ومقاومة حماية معلنة 47 أوم على التوالي تحدّ التيار، وثنائي سليكون. جهد المصدر تضبطه من خزانة المصدر أسفل يمين المشهد: اسحب مقبضها بحركة دائرية فيتحرك على شبكة 0.05 فولت من 0 إلى 3 فولت، وتعلن نافذة قراءتها الجهد المضبوط، وبجانب المقبض وسادتا ضبط دقيق (− و+) تنقلان موضعًا واحدًا 0.05 فولت عند كل لمسة منهما، وتعمل أسهم لوحة المفاتيح أيضًا بعد الضغط على المشهد لضبط المقبض المحدد. الفولتميتر موصول على التوازي عبر الثنائي وحده فيقرأ جهده Vd، وهو هنا على مداه الأدق 3 فولت المناسب لجهود الثنائي (أصغر قسم 0.1 فولت، والتقدير لأقرب 0.02 فولت)، وعداد المللي أمبير على التوالي بمداه المعلن: تدريجه من 0 إلى 50 مللي أمبير وأصغر قسم فيه 1 مللي أمبير وتقدير كسر القسم يعطيك القراءة لأقرب 0.2 مللي أمبير. حد التيار المعلن لهذه الدائرة 40 مللي أمبير لا تتجاوزه أبدًا: مقاومة الحماية وجهد المصدر الأقصى يبقيان تيارك دونه في كل جلسة، لكن راقب الإبرة دائمًا ولا تثبّت المصدر عند أقصاه بلا حاجة. وحين تضغط زر «تسجيل الصف» يلتقط الصف جهد المصدر المضبوط والقيمتين الواقفتين المعروضتين على العدادين بعينهما، مقربتين إلى تقدير كل عداد، فالقيمة المسجلة هي دائمًا القيمة الواقفة المعروضة. خطوات الجهد يجب أن تكون دقيقة تحت الركبة وحولها لأن الخاصية تنعطف هناك في مدى ضيق، ثم أوسع فوقها حيث يستقيم الفرع الحاد. وملحوظة استخراج مهمة: قراءة الفولتميتر وحدها لا تكفي لتحديد موضع الركبة بدقة، لذلك يرسم الاستخراج المماس من نقاطك الحادة مستخدمًا لكل نقطة جهد الثنائي المحسوب من جهد المصدر المعلن وقراءتك أنت للتيار وقانون الدائرة Vd يساوي Vs ناقص I في R، بينما المنحنى المرسوم نفسه هو قراءتا العدادين الواقفتان كما سجلتهما. وفي الدائرة أيضًا مفتاح عكس قطبية بوضعين معلّمين، أمامي وعكسي، على لوحته في المشهد: المس لوحة المفتاح فينعكس قطبا المصدر على الثنائي وتنقلب حزمة الكاثود في المشهد، فيصبح الثنائي منحازًا عكسيًا: يقرأ عداد المللي أمبير صفرًا عمليًا مهما رفعت جهد المصدر، لأن الثنائي يحجب التيار، ويظهر جهد المصدر كله تقريبًا على الفولتميتر عبر الثنائي الحاجب. وكل صف تسجله يُوسم بالانحياز الذي أُخذ فيه، أمامي أو عكسي، ويعمل الاستخراج على صفوفك الأمامية وحدها لأن الركبة والمقاومة الديناميكية خاصيتان للاتجاه الأمامي، بينما تثبت صفوفك العكسية الحجب نفسه. وجدول قراءات العينة المركبة خلف زر الجدول بجانب زر التسجيل أسفل المشهد. وبلوحة المفاتيح: اضغط على المشهد لتركيزه، فتنقل الأسهم الأفقية التحديد بين العينات الثلاث ومقبض المصدر ومفتاح عكس القطبية (يظهر حول العنصر المحدد إطار متقطع)، وتضبط الأسهم الرأسية المقبض المحدد بخطوة أو تقلب المفتاح المحدد، ويركّب مفتاح الإدخال العينة المحددة أو يقلب المفتاح المحدد.",
        steps:[
          "اختر عينتك من الصينية أعلى يسار المشهد بلمسها إن أردت غير المركبة، ولاحظ المعطيات المعلنة أعلى يمين المشهد: مقاومة الحماية 47 أوم، وحد التيار 40 مللي أمبير، وأن جهد الركبة والمقاومة الديناميكية مخفيان حتى الاستخراج.",
          "ابدأ بالمصدر عند صفر وارفعه بخطوات دقيقة (0.05 فولت) في المنطقة تحت الركبة: اسحب مقبض المصدر في خزانته أسفل يمين المشهد بحركة دائرية أو المس وسادتي الضبط الدقيق − و+ بجانبه، واقرأ جهد الثنائي على الفولتميتر والتيار على عداد المللي أمبير بعد استقرار الإبرتين، ثم اضغط «تسجيل الصف».",
          "حين يبدأ التيار في الصعود حول الركبة أبقِ خطواتك دقيقة بوسادتي الضبط الدقيق وسجّل نقاطًا متقاربة تصف الانعطاف نفسه.",
          "فوق الركبة وسّع خطواتك بسحب المقبض (0.15 إلى 0.3 فولت) وواصل التسجيل حتى يمتد الفرع الحاد امتدادًا واضحًا، من غير تجاوز حد التيار المعلن أبدًا.",
          "اجمع تسع نقاط أمامية على الأقل في المجموع، منها نقطتان على الأقل تحت الركبة بتيار لا يتجاوز 1 مللي أمبير، وأربع نقاط على الأقل في الفرع الحاد بتيار 5 مللي أمبير فأكثر يمتد مداها 25 مللي أمبير على الأقل، فهذا ما يفتح الاستخراج.",
          "المس لوحة مفتاح عكس القطبية في المشهد إلى الوضع العكسي، وارفع جهد المصدر إلى قيمة واضحة وسجّل صفًا عكسيًا: لاحظ أن التيار يبقى صفرًا عمليًا وأن جهد المصدر كله تقريبًا يظهر عبر الثنائي، ثم أعد المفتاح إلى الوضع الأمامي. الصفوف العكسية موسومة في الجدول ولا تدخل في الاستخراج.",
          "انزل إلى قسم «الرسم والاستخراج»: يرسم لك التيار مقابل جهد الثنائي من قراءاتك، ويرسم مماس الفرع الحاد من نقاطك.",
          "اقرأ جهد ركبتك من موضع قطع المماس لمحور الجهد وقارنه بجهد ركبة عينتك ونسبة خطئك، واقرأ مقاومتك الديناميكية من ميل الفرع الحاد وقارنها بقيمة عينتك ونسبة خطئها.",
          "اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ]},
      en:{
        works:"A semiconductor diode is a junction that lets current pass easily in one direction and blocks it almost completely in the other. In the forward direction, hardly any current flows while the voltage across the diode is below the knee voltage, about 0.7 V for silicon, because the internal barrier of the junction has not yet been overcome. Once the voltage passes the knee, the barrier collapses and the current leaps upward with very small increases in voltage, so the characteristic of current against voltage draws a sharp knee: a nearly flat branch before it and a very steep branch after it. The steep branch itself is not perfectly vertical: its slope gives the dynamic resistance of the diode, the resistance the diode shows to small changes around its working point once it is conducting. And the knee voltage itself is not read from a single point but by the tangent method: a tangent is drawn to the steep branch of your own measured curve and extended until it meets the voltage axis, and the intercept is your estimate of the knee voltage. Both constants, the knee and the dynamic resistance, stay hidden from you until the extraction panel.",
        moves:"On the lab table stands one workspace drawn as its real apparatus, and every control on it works by touching or dragging the device itself: there are no sliders and no typing boxes. At the top left of the scene a tray holds three numbered diode samples, each with its own hidden knee voltage and dynamic resistance from the same stated generating sets of the bench: tap a sample to fit it in place of the fitted one; each sample keeps its own rows, graph and extraction when you switch, and completing any one sample achieves the goal of the experiment. The circuit: a variable supply, a stated protective resistor of 47 ohms in series limiting the current, and a silicon diode. You set the supply voltage at the supply cabinet at the bottom right of the scene: drag its knob in a circle and it moves on a 0.05 V grid from 0 to 3 V, its readout window states the set voltage, and beside the knob two fine step pads (− and +) move it by one 0.05 V detent at each tap, and the arrow keys also step the selected knob after you press on the scene. The voltmeter is connected in parallel across the diode alone and reads its voltage Vd, and it is on its finest 3 V range, the one suited to diode voltages (smallest division 0.1 V, estimated to the nearest 0.02 V), and the milliampere meter is in series on its stated range: its scale runs from 0 to 50 mA, its smallest division is 1 mA, and estimating the fraction of a division gives you the reading to the nearest 0.2 mA. The stated current limit of this circuit is 40 mA; never exceed it: the protective resistor and the maximum supply voltage keep your current below it in every session, but always watch the needle and do not leave the supply at its maximum without need. When you press the record button, the row captures the set supply voltage and the two standing displayed values of the meters themselves, each rounded to the estimation of its meter, so the recorded value is always the standing displayed value. Your voltage steps must be fine below and around the knee, because the characteristic turns there within a narrow range, and wider above it, where the steep branch straightens. One important extraction note: the voltmeter reading alone cannot locate the knee precisely, so the extraction draws the tangent from your steep points using, for each point, the diode voltage computed from the stated supply setting and your own current reading by the circuit law Vd equals Vs minus I times R, while the plotted curve itself is the two standing meter readings exactly as you recorded them. The circuit also carries a polarity reversing switch with two labelled positions, Forward and Reverse, on its plate in the scene: tap the switch plate and the polarity of the supply at the diode is swapped and its cathode band flips in the scene, so the diode becomes reverse biased: the milliampere meter reads practically zero however high you raise the supply, because the diode blocks the current, and nearly the whole supply voltage appears on the voltmeter across the blocking diode. Every row you record is tagged with the bias it was taken under, Forward or Reverse, and the extraction works on your forward rows alone, because the knee and the dynamic resistance are properties of the forward direction, while your reverse rows prove the blocking itself. The readings table of the fitted sample sits behind the table button beside the record button below the scene. By keyboard: press on the scene to focus it, and the horizontal arrows move the selection between the three samples, the supply knob and the reversing switch (the selected control carries a dashed frame), the vertical arrows step the selected knob by one detent or flip the selected switch, and Enter fits the selected sample or flips the selected switch.",
        steps:[
          "Choose your sample from the tray at the top left of the scene by tapping it if you want a different one, and note the stated data at the top right of the scene: the protective resistor of 47 ohms, the current limit of 40 mA, and that the knee voltage and the dynamic resistance are hidden until the extraction.",
          "Start with the supply at zero and raise it in fine steps (0.05 V) in the region below the knee: drag the supply knob in its cabinet at the bottom right of the scene in a circle, or tap the fine step pads − and + beside it, read the diode voltage on the voltmeter and the current on the milliampere meter after the needles settle, then press «Record row».",
          "When the current begins to rise around the knee, keep your steps fine with the fine step pads and record close points that describe the turn itself.",
          "Above the knee, widen your steps by dragging the knob (0.15 to 0.3 V) and keep recording until the steep branch extends clearly, never exceeding the stated current limit.",
          "Collect at least nine forward points in total, including at least two points below the knee with a current of at most 1 mA, and at least four points on the steep branch with a current of 5 mA or more spanning at least 25 mA, because that is what unlocks the extraction.",
          "Tap the plate of the polarity reversing switch in the scene to the Reverse position, raise the supply to a clear value and record a reverse row: note that the current stays practically zero and that nearly the whole supply voltage appears across the diode, then return the switch to the Forward position. Reverse rows are tagged in the table and do not enter the extraction.",
          "Go down to the graph and extraction section: it plots the current against the diode voltage from your readings, and draws the tangent to the steep branch from your points.",
          "Read your knee voltage from where the tangent meets the voltage axis and compare it with the knee voltage of your sample and your percentage error, and read your dynamic resistance from the slope of the steep branch and compare it with the value of your sample and its percentage error.",
          "Press the finish button to save your result."
        ]}
    }
  }
});

/* ---------- Exp 29: the ammeter on its milliampere range ----------
   The same moving coil panel meter as the kit ammeter, on the
   milliampere range this bench states: 0 to 50 mA over a 270
   degree arc, minor ticks every 1 mA (the least count, stated
   on the instrument), longer ticks every 5 mA, numbers every
   10 mA. i is the TRUE current in milliamperes, already at
   0.2 mA granularity: the needle rests at its exact position
   and the learner estimates the fraction of a division to
   0.2 mA by eye. Nothing is highlighted. */
Object.assign(LAB_INSTRUMENTS,{
  ammeterMA(i){
    i=Math.max(0,Math.min(50,Math.round(i*5)/5));
    const cx=180,cy=158,R=126;
    const pt=(val,r)=>{const a=(-135+270*val/50)*Math.PI/180;return [cx+r*Math.sin(a),cy-r*Math.cos(a)];};
    let ticks="";
    for(let k=0;k<=50;k++){
      const val=k,maj=val%10===0,mid=val%5===0;
      const p1=pt(val,R-2),p2=pt(val,R-2-(maj?17:(mid?12:7)));
      ticks+=`<line class="${maj?"ins-tick-l":"ins-tick"}" x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}"/>`;
    }
    let nums="";
    for(let val=0;val<=50;val+=10){const pn=pt(val,R-42);nums+=`<text class="ins-num" x="${pn[0].toFixed(1)}" y="${(pn[1]+4).toFixed(1)}" text-anchor="middle">${val}</text>`;}
    const nd=pt(i,R-28);
    const tailA=(-135+270*i/50+180)*Math.PI/180;
    const tx=cx+20*Math.sin(tailA),ty=cy-20*Math.cos(tailA);
    return `<svg viewBox="0 0 360 322" role="img" aria-label="${T("أميتر تناظري على مدى المللي أمبير بتدريج من صفر إلى خمسين مللي أمبير","An analog ammeter on its milliampere range, scaled from zero to fifty milliamperes")}">
    <rect class="pp-cab" x="30" y="14" width="300" height="288" rx="20"/>
    <rect class="pp-bench" x="10" y="302" width="340" height="7"/>
    <rect class="pp-benchfront" x="10" y="309" width="340" height="9"/>
    <rect class="ins-metal" x="168" y="${cy+R-4}" width="24" height="22" rx="3"/>
    <circle cx="${cx}" cy="${cy}" r="${R+7}" style="fill:none;stroke:var(--muted);stroke-width:3"/>
    <circle class="ins-face" cx="${cx}" cy="${cy}" r="${R}"/>
    <path class="pp-mirror" d="${ppArc(cx,cy,R-33,-120,120)}" stroke-width="7"/>
    <path class="pp-glass" d="${ppGlassArc(cx,cy)}"/>
    ${ppScrew(48,32)}${ppScrew(312,32)}${ppScrew(48,286)}${ppScrew(312,286)}
    <circle class="ins-metal" cx="70" cy="284" r="6"/>
    <circle class="ins-metal" cx="290" cy="284" r="6"/>
    ${ticks}
    ${nums}
    <text class="ins-unit" x="${cx}" y="${cy+54}" text-anchor="middle">mA</text>
    <line x1="${tx.toFixed(1)}" y1="${ty.toFixed(1)}" x2="${cx}" y2="${cy}" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/>
    <line class="ins-needle" x1="${cx}" y1="${cy}" x2="${nd[0].toFixed(1)}" y2="${nd[1].toFixed(1)}"/>
    <circle class="ins-hub" cx="${cx}" cy="${cy}" r="7"/>
    <text class="ins-lc" x="180" y="314" text-anchor="middle">LC = 1 mA</text>
  </svg>`;
  }
});

/* ============================================================
   Exp 20: DC MOTOR BENCH — FLAGSHIP REBUILD on the Exp 11
   template. One composed apparatus scene on the dark lab
   table: a tray of three motor samples at the top left, the
   motor plate at the top centre carrying the marked rotating
   disc, its commutator and the digital revolution counter,
   the reversing switch plate at the top right, and along the
   bottom a DC supply with a circular-drag voltage knob and
   LCD, a digital voltmeter across the motor and a digital
   ammeter in series in the return line. The scaled stopwatch
   (factor 0.5) is mounted under the scene, exactly as
   shipped. SINGLE SOURCE OF TRUTH: motSpeed and motI are the
   shipped model at full precision; rounding happens only at
   the two LCD displays (0.1 V and 0.02 A) and at the counter
   (0.01 rev). The disc turns only while the watch runs, at
   motSpeed revolutions per experiment second OF THE WATCH'S
   OWN VALUE — the loop integrates the angle over the watch
   value's deltas, never over frame deltas, so the motion
   the learner counts, the counter and the watch share one
   time base at any frame rate (2026-12-05 time-base fix;
   the shipped frame-delta integrator under-rotated the
   disc below 20 fps and halved the extracted constant in
   live sessions). A fresh count returns the marker to the
   reference line, and the counter shows the disc's own
   accumulated revolutions to 0.01 rev. The Record button
   captures the displayed voltage, the displayed current,
   the watch's own experiment time and the counter's
   revolutions: no typing anywhere, no HTML slider. Interaction is direct manipulation only, on the
   persistent SVG root with the letterbox-aware coordinate
   conversion; tap actions apply at pointerdown itself and
   drag state is tracked by pointerId and cleaned on that
   pointer's pointerup and pointercancel.
   ============================================================ */
function mot2Calc(b){
  return {dispV:elecRoundV(b.Vset),dispI:motI(b),speed:motSpeed(b)};
}
function mot2Post(x,ty,cap){
  return `<rect x="${(x-4.5).toFixed(1)}" y="${ty-20}" width="9" height="20" fill="url(#mot2Steel)" stroke="#14171b" stroke-width=".8"/>
   <circle cx="${x}" cy="${ty-24}" r="8.5" fill="${cap}" stroke="#101216" stroke-width="1.4"/>
   <circle cx="${x}" cy="${ty-24}" r="3" fill="#0c0e10"/>`;
}
function mot2Wire(d,color){
  return `<path d="${d}" fill="none" stroke="#0c0e10" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><path d="${d}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function mot2LCD(x,y,w,val,unit){
  return `<rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="#101216"/>
   <rect x="${x+5}" y="${y+5}" width="${w-10}" height="36" rx="4" fill="#c9dcb2"/>
   <text x="${x+w-32}" y="${y+33}" text-anchor="end" font-family="ui-monospace,'Courier New',monospace" font-size="27" font-weight="700" fill="#1d2812">${val}</text>
   <text x="${x+w-24}" y="${y+33}" font-size="13" font-weight="700" fill="#1d2812">${unit}</text>`;
}
function mot2Screw(x,y){
  return `<g><circle cx="${x}" cy="${y}" r="3.2" fill="#59616a" stroke="#14171b" stroke-width="1"/><line x1="${x-2}" y1="${y}" x2="${x+2}" y2="${y}" stroke="#14171b" stroke-width="1.1"/></g>`;
}
function mot2SceneInner(b){
  const c=mot2Calc(b);
  const fwd=(b.dir||1)>0;
  const frac=Math.max(0,Math.min(24,Math.round(b.Vset/0.5)))/24;
  const ka=(-135+270*frac)*Math.PI/180;
  const kx=(76+21*Math.sin(ka)).toFixed(1),ky=(398-21*Math.cos(ka)).toFixed(1);
  let knobTicks="";
  for(let k=0;k<=10;k++){
    const a=(-135+27*k)*Math.PI/180;
    knobTicks+=`<line x1="${(76+35*Math.sin(a)).toFixed(1)}" y1="${(398-35*Math.cos(a)).toFixed(1)}" x2="${(76+41*Math.sin(a)).toFixed(1)}" y2="${(398-41*Math.cos(a)).toFixed(1)}" stroke="#79838e" stroke-width="2"/>`;
  }
  let grips="";
  for(let k=0;k<12;k++){
    const a=k*Math.PI/6;
    grips+=`<line x1="${(76+24.5*Math.sin(a)).toFixed(1)}" y1="${(398-24.5*Math.cos(a)).toFixed(1)}" x2="${(76+29*Math.sin(a)).toFixed(1)}" y2="${(398-29*Math.cos(a)).toFixed(1)}" stroke="#14171b" stroke-width="2.2" opacity=".55"/>`;
  }
  const RED="#cf3a2c",BLK="#23262b";
  /* the samples tray: three small motor units, numbered; the
     fitted one is ghosted and marked, the others invite a
     tap that fits them */
  let trayRows="";
  for(let s=0;s<3;s++){
    const cy=76+s*28,fitted=s===(b.sampleIx||0);
    trayRows+=`
    <circle cx="62" cy="${cy}" r="9.5" fill="#39424c" stroke="#14171b" stroke-width="1"/>
    <text x="62" y="${cy+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#e8eef4">${s+1}</text>
    <g opacity="${fitted?0.38:1}">
      <rect x="84" y="${cy-9}" width="34" height="18" rx="4" fill="#48515b" stroke="#14171b" stroke-width=".9"/>
      <circle cx="101" cy="${cy}" r="6.5" fill="#dfe5ea" stroke="#14171b" stroke-width=".9"/>
      <line x1="101" y1="${cy}" x2="101" y2="${cy-5}" stroke="#c9a227" stroke-width="1.6"/>
      <circle cx="101" cy="${cy-5.5}" r="1.8" fill="#c9a227"/>
    </g>
    <text x="142" y="${cy+4}" font-size="${fitted?10.5:9.5}" font-weight="${fitted?700:400}" fill="${fitted?"#7ee2a0":"#8b96a1"}">${fitted?T("مركّبة الآن","FITTED"):T("اضغط للتركيب","TAP TO FIT")}</text>
    ${fitted?"":`<rect x="44" y="${cy-13}" width="176" height="26" fill="#ffffff" opacity="0" style="cursor:pointer"/>`}`;
  }
  const cpost=(x,y,on)=>`<circle cx="${x}" cy="${y}" r="6" fill="url(#mot2Brass)" stroke="#14171b" stroke-width="1.1"/><circle cx="${x}" cy="${y}" r="2.2" fill="${on?"#2ea88a":"#14171b"}"/>`;
  return `
   <defs>
    <linearGradient id="mot2Bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#191d22"/>
    </linearGradient>
    <linearGradient id="mot2Body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#48515b"/><stop offset=".55" stop-color="#333a42"/><stop offset="1" stop-color="#272c33"/>
    </linearGradient>
    <linearGradient id="mot2Steel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#878f98"/><stop offset=".5" stop-color="#e4e9ee"/><stop offset="1" stop-color="#767f89"/>
    </linearGradient>
    <linearGradient id="mot2Brass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8f7434"/><stop offset=".5" stop-color="#e6c96e"/><stop offset="1" stop-color="#8f7434"/>
    </linearGradient>
    <radialGradient id="mot2KnobG" cx=".38" cy=".34" r=".95">
      <stop offset="0" stop-color="#5d666f"/><stop offset="1" stop-color="#2b3037"/>
    </radialGradient>
   </defs>
   <rect x="0" y="0" width="720" height="540" fill="url(#mot2Bg)"/>
   <rect x="0" y="400" width="720" height="140" fill="#22262c"/>
   <rect x="0" y="400" width="720" height="10" fill="#39414b"/>
   <rect x="0" y="468" width="720" height="3" fill="#101216"/>
   <rect x="0" y="471" width="720" height="69" fill="#1a1d22"/>
   <ellipse cx="118" cy="456" rx="106" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="338" cy="456" rx="94" ry="8" fill="#000" opacity=".32"/>
   <ellipse cx="560" cy="456" rx="112" ry="8" fill="#000" opacity=".32"/>
   ${mot2Wire("M 178 228 L 178 218 L 232 218 L 232 12 L 295 12",RED)}
   ${mot2Wire("M 405 12 L 548 12",RED)}
   ${mot2Wire("M 648 12 L 700 12 L 700 262 L 492 262 L 492 268",BLK)}
   ${mot2Wire("M 628 268 L 628 282 L 44 282 L 44 228",BLK)}
   ${mot2Wire("M 466 12 L 466 246 L 258 246 L 258 268 L 296 268",BLK)}
   <circle cx="466" cy="12" r="4" fill="#23262b" stroke="#0c0e10" stroke-width="1"/>
   ${mot2Wire("M 295 12 L 240 12 L 240 274 L 380 274 L 380 268",RED)}
   <g>
    <rect x="40" y="30" width="184" height="118" rx="10" fill="#242a31" stroke="#14171b" stroke-width="1.3"/>
    <rect x="43" y="33" width="178" height="112" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".05"/>
    <text x="132" y="51" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">${T("عينات المحركات","MOTOR SAMPLES")}</text>
    ${trayRows}
   </g>
   <g>
    <rect x="250" y="36" width="200" height="164" rx="10" fill="url(#mot2Body)" stroke="#14171b" stroke-width="1.4"/>
    <rect x="250" y="36" width="200" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="350" y="30" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">DC MOTOR · ${T("العينة","SAMPLE")} ${(b.sampleIx||0)+1}</text>
    ${mot2Post(295,36,"#c23a2e")}
    ${mot2Post(405,36,"#26292e")}
    <text x="282" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#ff8a7a">${fwd?"+":"−"}</text>
    <text x="418" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#d5dbe1">${fwd?"−":"+"}</text>
    <line x1="350" y1="42" x2="350" y2="54" stroke="#cf3a2c" stroke-width="3.2"/>
    <polygon points="343,54 357,54 350,63" fill="#cf3a2c"/>
    <g ${fwd?"":'transform="translate(700 0) scale(-1 1)"'}>
      <path d="M 392.6 58.4 A 56 56 0 0 1 398.6 92.4" fill="none" stroke="#2ea88a" stroke-width="2.4"/>
      <polygon points="398.6,92.4 391.4,85.9 402.2,84.2" fill="#2ea88a"/>
    </g>
    <circle cx="350" cy="92" r="49" fill="#22262c" stroke="#79838e" stroke-width="1.6"/>
    <g id="mot2DiscG">
      <circle cx="350" cy="92" r="37" fill="none" stroke="#79838e" stroke-width="1.3" stroke-dasharray="3 5"/>
      <line x1="350" y1="92" x2="350" y2="53" stroke="#f5c542" stroke-width="3" stroke-linecap="round"/>
      <circle cx="350" cy="50" r="6.5" fill="#f5c542" stroke="#14171b" stroke-width="1.1"/>
    </g>
    <circle cx="350" cy="92" r="6" fill="#333a42" stroke="#14171b" stroke-width="1.1"/>
    <rect x="336" y="141" width="28" height="10" fill="url(#mot2Brass)" stroke="#14171b" stroke-width="1"/>
    <line x1="345" y1="141" x2="345" y2="151" stroke="#14171b" stroke-width="1.1"/>
    <line x1="355" y1="141" x2="355" y2="151" stroke="#14171b" stroke-width="1.1"/>
    <rect x="272" y="156" width="156" height="36" rx="6" fill="#101216"/>
    <rect x="277" y="161" width="146" height="26" rx="4" fill="#c9dcb2"/>
    <text x="350" y="171" text-anchor="middle" font-size="7.5" font-weight="700" letter-spacing="1.2" fill="rgba(20,28,14,.6)">REVOLUTIONS · 0.01 REV</text>
    <text id="mot2TurnsVal" x="350" y="186" text-anchor="middle" font-family="ui-monospace,'Courier New',monospace" font-size="15" font-weight="700" fill="#1d2812">${(b.turns||0).toFixed(2)}</text>
   </g>
   <g>
    <rect x="512" y="36" width="172" height="134" rx="10" fill="url(#mot2Body)" stroke="#14171b" stroke-width="1.4"/>
    <rect x="512" y="36" width="172" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    <text x="598" y="30" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="1.5" fill="#9fb0bd">${T("مفتاح عكس الاتجاه","REVERSING SWITCH")}</text>
    ${mot2Post(548,36,"#c23a2e")}
    ${mot2Post(648,36,"#26292e")}
    ${cpost(548,64,fwd)}${cpost(648,64,!fwd)}
    ${cpost(548,122,!fwd)}${cpost(648,122,fwd)}
    <g transform="rotate(${fwd?-26:26} 598 93)">
      <rect x="570" y="88" width="62" height="10" rx="5" fill="url(#mot2Brass)" stroke="#14171b" stroke-width="1.1"/>
      <circle cx="628" cy="93" r="5" fill="#878f98" stroke="#14171b" stroke-width="1"/>
    </g>
    <g transform="rotate(${fwd?154:-154} 598 93)">
      <rect x="570" y="88" width="62" height="10" rx="5" fill="url(#mot2Brass)" stroke="#14171b" stroke-width="1.1"/>
      <circle cx="628" cy="93" r="5" fill="#878f98" stroke="#14171b" stroke-width="1"/>
    </g>
    <circle cx="598" cy="93" r="7" fill="#333a42" stroke="#14171b" stroke-width="1.2"/>
    <text x="548" y="158" text-anchor="middle" font-size="10.5" font-weight="${fwd?800:400}" fill="${fwd?"#7ee2a0":"#8b96a1"}">${T("أمامي","Forward")}</text>
    <text x="648" y="158" text-anchor="middle" font-size="10.5" font-weight="${fwd?400:800}" fill="${fwd?"#8b96a1":"#7ee2a0"}">${T("عكسي","Reverse")}</text>
    <rect x="512" y="36" width="172" height="134" fill="#ffffff" opacity="0" style="cursor:pointer"/>
   </g>
   <g>
    <rect x="20" y="252" width="196" height="200" rx="14" fill="url(#mot2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="20" y="252" width="196" height="15" rx="7" fill="#ffffff" opacity=".07"/>
    ${mot2Post(44,252,"#26292e")}
    ${mot2Post(178,252,"#c23a2e")}
    <text x="44" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#d5dbe1">−</text>
    <text x="178" y="214" text-anchor="middle" font-size="16" font-weight="700" fill="#ff8a7a">+</text>
    <text x="118" y="282" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="2.5" fill="#b6c1ca">DC POWER SUPPLY</text>
    ${mot2LCD(38,292,120,c.dispV.toFixed(1),"V")}
    <text x="98" y="352" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">OUTPUT</text>
    ${knobTicks}
    <text x="38" y="440" text-anchor="middle" font-size="10" fill="#8b96a1">0</text>
    <text x="114" y="440" text-anchor="middle" font-size="10" fill="#8b96a1">12</text>
    <circle cx="76" cy="398" r="30" fill="url(#mot2KnobG)" stroke="#101216" stroke-width="1.5"/>
    ${grips}
    <line x1="76" y1="398" x2="${kx}" y2="${ky}" stroke="#f2f5f7" stroke-width="4" stroke-linecap="round"/>
    <circle cx="76" cy="398" r="6" fill="#1e2227" stroke="#79838e" stroke-width="1"/>
    <circle cx="76" cy="398" r="47" fill="#ffffff" opacity="0" style="cursor:grab"/>
    <text x="168" y="392" text-anchor="middle" font-size="9.5" fill="#79838e">0 – 12 V</text>
    <text x="168" y="408" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">VOLTAGE</text>
   </g>
   <g>
    <rect x="252" y="292" width="172" height="160" rx="12" fill="url(#mot2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="252" y="292" width="172" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    ${mot2Post(296,292,"#26292e")}
    ${mot2Post(380,292,"#c23a2e")}
    <text x="283" y="290" text-anchor="middle" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="393" y="290" text-anchor="middle" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="338" y="322" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">VOLTMETER</text>
    ${mot2LCD(268,330,140,c.dispV.toFixed(1),"V")}
    <text x="338" y="392" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">ACROSS THE MOTOR</text>
    <text x="338" y="414" text-anchor="middle" font-size="9.5" fill="#79838e">0.1 V RES</text>
    ${mot2Screw(264,440)}${mot2Screw(412,440)}
   </g>
   <g>
    <rect x="448" y="292" width="224" height="160" rx="12" fill="url(#mot2Body)" stroke="#101216" stroke-width="1.5"/>
    <rect x="448" y="292" width="224" height="13" rx="6" fill="#ffffff" opacity=".07"/>
    ${mot2Post(492,292,"#c23a2e")}
    ${mot2Post(628,292,"#26292e")}
    <text x="479" y="290" text-anchor="middle" font-size="15" font-weight="700" fill="#ff8a7a">+</text>
    <text x="641" y="290" text-anchor="middle" font-size="15" font-weight="700" fill="#d5dbe1">−</text>
    <text x="560" y="322" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="2" fill="#b6c1ca">AMMETER</text>
    ${mot2LCD(472,330,168,c.dispI.toFixed(2),"A")}
    <text x="560" y="392" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#7d8791">IN SERIES</text>
    <text x="560" y="414" text-anchor="middle" font-size="9.5" fill="#79838e">0.02 A RES</text>
    ${mot2Screw(460,440)}${mot2Screw(660,440)}
   </g>`;
}
function buildMotBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(b.dir===undefined)b.dir=1;
  if(b.turns===undefined)b.turns=0;
  if(!b.samples||b.samples.length!==3){
    const v0s=[b.V0];let guard=0;
    while(v0s.length<3&&guard++<200){
      const v=LAB_MOT.V0set[ri(0,LAB_MOT.V0set.length-1)];
      if(v0s.indexOf(v)<0)v0s.push(v);
    }
    b.samples=v0s;
  }
  if(b.sampleIx===undefined)b.sampleIx=0;
  if(!b.rowsSet)b.rowsSet=[session.rows||[],[],[]];
  session.rows=b.rowsSet[b.sampleIx];
  b.V0=b.samples[b.sampleIx];
  if(!session.sw)session.sw=LAB_INSTRUMENTS.stopwatchScaled(LAB_MOT.factor);
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" style="margin:0 0 6px">${T("طريقة العدّ المعلنة: قراءة لفات القرص على عدّاد اللفات الرقمي (دقة العرض 0.01 لفة) في ","The stated counting method: read the disc's revolutions on the digital revolution counter (0.01 rev display resolution) over ")}<b dir="ltr">10</b>${T(" ثوانٍ تجريبية بساعة الإيقاف. زمن التجربة يجري بنصف سرعة الزمن الحقيقي (ثانية تجريبية واحدة تساوي ثانيتين حقيقيتين)، والقرص لا يدور إلا والساعة تعمل، ويبدأ كل عدّ جديد والعلامة عند خط المرجع."," experiment seconds on the stopwatch. Experiment time runs at half the rate of real time (one experiment second equals two real seconds), the disc turns only while the watch is running, and every fresh count starts with the marker at the reference line.")}</p>
   <p class="small" id="motState" style="margin:0 0 10px"></p>
   <div class="lab-scene" id="motScene" dir="ltr"><svg id="mot2Svg" viewBox="0 0 720 540" role="img" aria-label="${T("منصة المحرك الكهربائي البسيط: صينية عليها ثلاث عينات محركات، ولوحة محرك بقرص دوّار معلّم وعدّاد لفات رقمي ومبدّل، ولوحة مفتاح عكس اتجاه، ومصدر تيار مستمر ببكرة جهد وشاشة رقمية، وفولتميتر رقمي عبر المحرك، وأميتر رقمي على التوالي","Simple electric motor bench: a tray of three motor samples, a motor plate with a marked rotating disc, a digital revolution counter and a commutator, a reversing switch plate, a DC supply with a voltage knob and a digital display, a digital voltmeter across the motor, and a digital ammeter in series")}"></svg></div>
   <div id="motSw" style="margin-top:8px"></div>
   <button class="btn amber block" id="motRecord" style="margin-top:12px;min-height:52px">${T("تسجيل القراءة","Record reading")}</button>
   <p class="small lab-hint" id="motHint"></p>
   <div id="motData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#motHint");
  const svg=q("#mot2Svg");
  const mount=q("#motSw");if(mount&&session.sw)mount.appendChild(session.sw.el);
  const paintScene=()=>{
    if(!svg)return;
    svg.innerHTML=mot2SceneInner(b);
    const g=svg.querySelector("#mot2DiscG");
    if(g)g.setAttribute("transform",`rotate(${(b.discAngle%360).toFixed(1)} 350 92)`);
    const st=q("#motState");
    if(st)st.innerHTML=(b.dir<0
      ?T("مفتاح عكس الاتجاه: ","Reversing switch: ")+"<b>"+T("عكسي","Reverse")+"</b>"+T(" · قطبا المصدر على المحرك معكوسان، والقرص يدور في الاتجاه المعاكس بمقدار السرعة نفسه، وعلامتا قطبية طرفي المحرك في المشهد معكوستان."," · the polarity of the supply at the motor is swapped, the disc turns the other way at the same speed magnitude, and the polarity marks at the motor terminals in the scene are swapped.")
      :T("مفتاح عكس الاتجاه: ","Reversing switch: ")+"<b>"+T("أمامي","Forward")+"</b>"+T(" · قطبا المصدر على المحرك باتجاههما الأصلي والقرص يدور باتجاهه الأصلي. المس لوحة المفتاح أعلى يمين المشهد لعكس اتجاه الدوران."," · the polarity of the supply at the motor is in its original direction and the disc turns in its original direction. Tap the switch plate at the top right of the scene to reverse the direction of rotation."))
      +T(" · العينة المركبة الآن: "," · Sample now fitted: ")+"<b>"+(b.sampleIx+1)+"</b>"+T(" من ٣ على الصينية."," of 3 on the tray.");
  };
  const paintAll=()=>{paintScene();paintMotData(session);};
  const mountSample=ix=>{
    if(ix===b.sampleIx)return;
    if(session.sw)session.sw.reset();
    b.discAngle=0;b.turns=0;b.expPrev=0;
    b.sampleIx=ix;b.V0=b.samples[ix];session.rows=b.rowsSet[ix];
    paintAll();
    hint.textContent=T("رُكّبت عينة المحرك "+AR(ix+1)+" على لوحة القياس مكان العينة السابقة: العدادان والعدّاد يقيسونها هي الآن، والجدول والرسم المعروضان هما بياناتها هي ("+AR(session.rows.length)+" صفوف محفوظة لها). صفوف العينات الأخرى محفوظة كما هي، ويمكنك الرجوع إليها بتركيبها من جديد من الصينية.","Motor sample "+(ix+1)+" is now fitted on the measuring plate in place of the previous sample: the two meters and the counter measure it now, and the table and graph shown are its own ("+session.rows.length+" rows saved for it). The other samples' rows are kept exactly as they are, and you can return to them by fitting them again from the tray.");
  };
  const flipDir=()=>{
    b.dir=b.dir<0?1:-1;
    let voided=false;
    if(session.sw&&(session.sw.isRunning()||session.sw.value()>0)){session.sw.reset();b.discAngle=0;b.turns=0;b.expPrev=0;voided=true;}
    paintScene();
    hint.textContent=(b.dir<0
      ?T("المفتاح في الوضع العكسي: انعكس قطبا المصدر على المحرك، فيدور القرص في الاتجاه المعاكس وبمقدار السرعة نفسه. سجّل صفوفك الآن وستُوسم بالعكسي.","The switch is in the Reverse position: the polarity of the supply at the motor is swapped, so the disc turns the other way at the same speed magnitude. Record your rows now and they will be tagged Reverse.")
      :T("المفتاح في الوضع الأمامي: قطبا المصدر على المحرك باتجاههما الأصلي، ويدور القرص باتجاهه الأصلي. سجّل صفوفك الآن وستُوسم بالأمامي.","The switch is in the Forward position: the polarity of the supply at the motor is in its original direction and the disc turns in its original direction. Record your rows now and they will be tagged Forward."))
      +(voided?T(" أُلغي العدّ الجاري وصُفّرت الساعة لأن الاتجاه تغيّر في منتصف العدّ."," The count in progress was voided and the watch reset, because the direction changed in the middle of the count."):"");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  /* Direct manipulation only: handlers live on the persistent
     SVG root and hit-test by coordinates converted through the
     letterbox-aware svgPt (meet scale plus centred offsets),
     so taps and drags land on the drawn elements at every
     workspace fit. Tap actions apply at pointerdown itself,
     so no repaint can swallow them; drag state is cleaned on
     that pointer's pointerup and pointercancel (pointerId tracked). */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();});};
  const svgPt=e=>{const r=svg.getBoundingClientRect();const s=Math.min(r.width/720,r.height/540),ox=(r.width-720*s)/2,oy=(r.height-540*s)/2;return{x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};};
  const knobAng=p=>Math.atan2(p.y-398,p.x-76)*180/Math.PI;
  const detOf=()=>Math.max(0,Math.min(24,Math.round(b.Vset/0.5)));
  const setDet=ix=>{ix=Math.max(0,Math.min(24,ix));const nv=ix*0.5;if(nv!==b.Vset){b.Vset=nv;paintSoon();}};
  svg.addEventListener("pointerdown",e=>{
    const p=svgPt(e);
    /* samples tray */
    if(p.x>=44&&p.x<=220&&p.y>=63&&p.y<=145){
      const ix=Math.floor((p.y-63)/28);
      if(ix>=0&&ix<3&&ix!==b.sampleIx){mountSample(ix);return;}
      return;
    }
    /* reversing switch plate */
    if(p.x>=512&&p.x<=684&&p.y>=36&&p.y<=170){flipDir();return;}
    /* supply knob: 25 detents, 0 to 12 V in 0.5 V steps, the
       shipped bench's own control settings. A tap on the right
       half steps up and on the left half steps down, applied at
       pointerdown itself; a circular drag walks the detents. */
    if(Math.hypot(p.x-76,p.y-398)<=47){
      drag={m:"k",pid:e.pointerId,last:knobAng(p),acc:0};
      setDet(detOf()+(p.x<76?-1:1));
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      return;
    }
  });
  /* The knob math, factored out so the
     release point can be run through it at pointerup (Round 5 drag
     audit). */
  const applyK=p=>{
    if(drag.m==="k"){
      const a=knobAng(p);let d=a-drag.last;
      if(d>180)d-=360;if(d<-180)d+=360;
      drag.last=a;drag.acc+=d;
      const stepA=270/24;
      while(drag.acc>=stepA){drag.acc-=stepA;setDet(detOf()+1);}
      while(drag.acc<=-stepA){drag.acc+=stepA;setDet(detOf()-1);}
    }
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    applyK(svgPt(e));
  });
  svg.addEventListener("pointerup",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    applyK(svgPt(e));
    drag=null;
  });
  svg.addEventListener("pointercancel",()=>{drag=null;});
  q("#motRecord").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!session.sw)return;
    if(session.sw.isRunning()){hint.textContent=T("أوقف ساعة الإيقاف أولًا عند 10.0 ثوانٍ تجريبية، ثم سجّل القراءة.","Stop the stopwatch first, at 10.0 experiment seconds, then record the reading.");return;}
    const t=session.sw.value();
    if(!(t>0)){hint.textContent=T("لا يوجد عدّ بعد: شغّل ساعة الإيقاف وعدّ اللفات في 10 ثوانٍ تجريبية أولًا.","No count yet: run the stopwatch and count the turns over 10 experiment seconds first.");return;}
    if(t<9||t>11){hint.textContent=T("زمن عدّك ","Your counting time was ")+t.toFixed(1)+T(" ثانية تجريبية: الطريقة المعلنة هي العدّ في 10 ثوانٍ تجريبية. صفّر الساعة وأعد العدّ وأوقفها عند 10.0."," experiment seconds: the stated method is counting over 10 experiment seconds. Reset the watch, count again, and stop it at 10.0.");return;}
    /* Catch the disc up to the watch's frozen value before
       reading the counter, with the loop's own delta rule:
       the recorded revolutions are then exact even if no
       animation frame has run since the watch stopped, so a
       slow or throttled frame rate cannot shave the last
       fraction of a turn off the count at record time. */
    {
      const expNow=session.sw.value();
      if(b.expPrev!==undefined&&expNow>b.expPrev){
        b.discAngle+=360*motSpeed(b)*(expNow-b.expPrev)*(b.dir<0?-1:1);
        b.turns=Math.floor(Math.abs(b.discAngle)/360*100)/100;
        b.expPrev=expNow;
      }
    }
    /* Record captures what the apparatus displays: the
       voltmeter value, the ammeter value, the stopwatch's own
       experiment time and the counter's revolutions. The
       below-1 rev/s refusal judges the ROW's own counted
       speed (turns over watch time), exactly as the bench's
       instructions state it — the shipped gate instead
       tested the model's true speed, so a row whose counted
       speed printed below 1 rev/s could still be accepted. */
    const c=mot2Calc(b);
    const turns=b.turns||0;
    const tt=+t.toFixed(1);
    const row={V:c.dispV,I:c.dispI,turns:turns,t:tt,speed:turns/tt,dir:b.dir<0?"R":"F"};
    if(row.speed<1){hint.textContent=T("سرعتك من عدّك نفسه ","Your own counted speed was ")+row.speed.toFixed(2)+T(" لفة في الثانية التجريبية، أي أقل من لفة واحدة في الثانية، فلا تُقبل قراءات بهذه البطء لأن العدّ فيها لا يكون دقيقًا: ارفع الجهد ببكرة المصدر حتى يدور القرص بوضوح ثم أعد العدّ."," rev per experiment second, below one revolution per second, and rows that slow are not accepted because counting them cannot be accurate: raise the voltage with the supply knob until the disc turns clearly, then count again.");return;}
    const ix=session.rows.findIndex(r=>r.V===row.V);
    if(ix>=0)session.rows.splice(ix,1,row);else session.rows.push(row);
    session.rows.sort((a,cc)=>a.V-cc.V);
    session.sw.reset();
    paintAll();
    hint.textContent=T("سُجلت القراءة في الجدول موسومة باتجاه الدوران الحالي، من الشاشتين والساعة والعدّاد بعينها. غيّر الجهد بالبكرة وكرر العدّ.","Reading recorded in the table, tagged with the current direction of rotation, from the two displays, the watch and the counter exactly as shown. Change the voltage with the knob and count again.");
  };
  paintAll();
  /* One animation loop on the app-wide window.__raf slot: it
     repaints the stopwatch and turns the disc. TIME-BASE FIX
     (2026-12-05): the disc's angle is integrated over the
     STOPWATCH'S OWN experiment-time value — each frame adds
     motSpeed times the exact change in sw.value() since the
     previous frame — so the disc, the counter and the watch
     share ONE time base (the watch's wall-clock elapsed
     time) at any frame rate. The shipped loop instead
     integrated capped frame deltas (dt = min(0.05, frame
     gap)) while the watch read wall-clock time: below
     20 fps every frame silently discarded the excess, the
     disc under-rotated by the factor 0.05/frame-gap, and
     the fitted slope fell by that same factor (live visitor
     sessions extracted 0.126 and 0.100 against km = 0.20 at
     effective frame rates near 12 and 10 fps, with the
     intercept nearly intact, exactly this signature). With
     the delta taken from the watch itself, the angle after
     any count is exactly 360 * speed * (watch value), the
     final frame after the learner stops the watch catches
     the angle up to the frozen value, and the counter reads
     the disc's revolutions to 0.01 rev (see LAB_MOT note). */
  const loop=now=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(session.sw)session.sw.update();
    const running=session.sw&&session.sw.isRunning();
    const expNow=session.sw?session.sw.value():0;
    const paintDisc=()=>{
      const g=stage.querySelector("#mot2DiscG");
      if(g)g.setAttribute("transform",`rotate(${(b.discAngle%360).toFixed(1)} 350 92)`);
      const tv=stage.querySelector("#mot2TurnsVal");
      const ts=(b.turns||0).toFixed(2);
      if(tv&&tv.textContent!==ts)tv.textContent=ts;
    };
    if(expNow===0){
      if(b.discAngle!==0||b.turns!==0){b.discAngle=0;b.turns=0;paintDisc();}
      b.expPrev=0;
    }else{
      if(!b.wasRunning&&running&&expNow<0.05){b.discAngle=0;b.turns=0;b.expPrev=0;}
      if(b.expPrev===undefined)b.expPrev=expNow;
      const dE=expNow-b.expPrev;
      if(dE>0){
        b.discAngle+=360*motSpeed(b)*dE*(b.dir<0?-1:1);
        b.turns=Math.floor(Math.abs(b.discAngle)/360*100)/100;
        b.expPrev=expNow;
        paintDisc();
      }else if(dE<0){b.expPrev=expNow;}
    }
    b.wasRunning=!!running;
    window.__raf=requestAnimationFrame(loop);
  };
  window.__raf=requestAnimationFrame(loop);
}
function paintMotData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#motData");if(!wrap)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){wrap.innerHTML=`<p class="small" style="margin:10px 0 0">${T("لا صفوف مسجلة بعد للعينة "+AR((b.sampleIx||0)+1)+": اضبط بكرة جهد المصدر، وشغّل ساعة الإيقاف وعدّ اللفات في 10 ثوانٍ تجريبية، ثم اضغط «تسجيل القراءة».","No rows recorded yet for sample "+((b.sampleIx||0)+1)+": set the supply voltage knob, run the stopwatch and count the turns over 10 experiment seconds, then press «Record reading».")}</p>`;return;}
  const head=`<th>${T("الجهد V (فولت)","Voltage V (V)")}</th><th>${T("التيار I (أمبير)","Current I (A)")}</th><th>${T("اللفات","Turns")}</th><th>${T("الزمن (ث تجريبية)","Time (exp s)")}</th><th>${T("السرعة (لفة/ث)","Speed (rev/s)")}</th><th>${T("اتجاه الدوران","Direction of rotation")}</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td dir="ltr">${(+r.V).toFixed(1)}</td><td dir="ltr">${(+r.I).toFixed(2)}</td><td dir="ltr">${(+r.turns).toFixed(2)}</td><td dir="ltr">${(+r.t).toFixed(1)}</td><td dir="ltr">${(+r.speed).toFixed(2)}</td><td>${r.dir==="R"?T("عكسي","Reverse"):T("أمامي","Forward")}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")} — ${T("العينة","Sample")} ${(b.sampleIx||0)+1}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <p class="small" style="margin:4px 0 0">${T("كل صف موسوم باتجاه الدوران الذي أُخذ فيه، والاستخراج يعمل على مقادير السرعة في الاتجاهين معًا، كما في الطريقة المعلنة.","Each row is tagged with the direction of rotation it was taken in, and the extraction works on the speed magnitudes in both directions together, exactly as in the stated method.")}</p>
   <h3 style="margin-top:14px">${T("الرسم والاستخراج","Graph and extraction")} — ${T("العينة","Sample")} ${(b.sampleIx||0)+1}</h3>`;
  const distinct=new Set(rows.map(r=>r.V)).size;
  if(distinct<5){
    html+=`<p class="small" style="margin:0">${T("سجّل صفوفًا عند خمسة جهود مختلفة على الأقل لفتح الرسم والاستخراج. عندك الآن "+AR(distinct)+" من "+AR(5)+".","Record rows at at least five different voltages to unlock the graph and extraction. You currently have "+distinct+" of 5.")}</p>`;
    wrap.innerHTML=html;
  }else{
    const g=b8Graph(rows,"V","speed","mot2",T("رسم السرعة مقابل الجهد مع خط أفضل مطابقة","Scatter graph of speed against voltage with the best fit line"),T("الجهد V (فولت)","Voltage V (V)"),T("السرعة n (لفة/ث)","Speed n (rev/s)"),0,1);
    if(!g||!(g.fit.slope>0)){
      html+=`<p class="small" style="margin:0">${T("القراءات الحالية لا تعطي خطًا صالحًا للاستخراج. راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد.","The current readings do not give a usable fit line. Review the table, delete any reading that looks wrong, and measure again.")}</p>`;
      wrap.innerHTML=html;
    }else{
      const slope=g.fit.slope,inter=g.fit.inter;
      const kmEst=slope,V0est=-inter/slope;
      const pctErr=Math.abs(kmEst-LAB_MOT.km)/LAB_MOT.km*100;
      const score=Math.max(0,Math.min(100,Math.round(100-pctErr)));
      const dV0=Math.abs(V0est-b.V0);
      const qual=dV0<=0.3?T("قريب جدًا من","very close to"):dV0<=0.7?T("قريب بدرجة معقولة من","reasonably close to"):T("يختلف بدرجة ملحوظة عن","noticeably different from");
      const eq="n = "+slope.toFixed(3)+" · V "+(inter<0?"-":"+")+" "+Math.abs(inter).toFixed(3);
      html+=`
   ${g.svg}
   <p class="lab-eq" dir="ltr">${eq}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة: ثابت محركك","Slope of the best fit line: your motor constant")}</span><b dir="ltr">${kmEst.toFixed(3)} rev/s/V</b></div>
     <div class="lab-xrow"><span>${T("ثابت المحرك المقبول","Accepted motor constant")}</span><b dir="ltr">${LAB_MOT.km.toFixed(2)} rev/s/V</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ ثابتك","Percentage error of your constant")}</span><b dir="ltr">${pctErr.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("تقديرك لجهد البدء من قطع الخط لمحور الجهد","Your starting voltage estimate from the line intercept")}</span><b dir="ltr">${V0est.toFixed(2)} V</b></div>
     <div class="lab-xrow"><span>${T("جهد بدء عينتك المركبة (للمقارنة النوعية)","Starting voltage of your fitted sample (qualitative comparison)")}</span><b dir="ltr">${b.V0.toFixed(1)} V</b></div>
   </div>
   <p class="small" style="margin:8px 0 0">${T("تقديرك لجهد البدء ","Your starting voltage estimate is ")}${qual}${T(" جهد بدء عينتك: تقدير القطع حساس دائمًا لأخطاء العدّ الصغيرة لأنه امتداد للخط خارج مدى قياساتك، ولهذا يُقارن نوعيًا لا بنسبة خطأ."," your sample's starting voltage: an intercept estimate is always sensitive to small counting errors because it extends the line beyond the range of your measurements, which is why it is compared qualitatively, not by a percentage error.")}</p>
   <button class="btn primary block" id="motFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
      wrap.innerHTML=html;
      const fb=wrap.querySelector("#motFinish");
      if(fb)fb.onclick=()=>{
        if(session.finished)return;
        session.finished=true;fb.disabled=true;
        const explain=T(
          "قست سرعة المحرك بالعدّ بنفسك: عند كل جهد قرأت الجهد والتيار على شاشتي العدادين الرقميين، وقرأت لفات القرص على عدّاد اللفات الرقمي (بدقة 0.01 لفة) في 10 ثوانٍ تجريبية بساعة الإيقاف، فجاءت سرعاتك من لفاتك وأزمنتك أنت. ورسمت السرعة مقابل الجهد فجاء ميل خط أفضل مطابقة "+slope.toFixed(3)+" لفة/ث لكل فولت، وهو ثابت محركك، مقابل الثابت المقبول "+LAB_MOT.km.toFixed(2)+" لفة/ث لكل فولت، أي بنسبة خطأ "+pctErr.toFixed(1)+"٪. ومن قطع الخط لمحور الجهد قدّرت جهد البدء بنحو "+V0est.toFixed(2)+" فولت، وهو "+(dV0<=0.3?"قريب جدًا من":dV0<=0.7?"قريب بدرجة معقولة من":"مختلف بدرجة ملحوظة عن")+" جهد بدء عينتك "+b.V0.toFixed(1)+" فولت: هذا الجهد هو ما يلزم للتغلب على الاحتكاك وبناء القوة الدافعة العكسية قبل أن يدور المحرك.",
          "You measured the speed of the motor by counting yourself: at each voltage you read the voltage and the current on the two digital meter displays, and read the disc's revolutions on the digital revolution counter (0.01 rev resolution) over 10 experiment seconds on the stopwatch, so your speeds came from your own turns and times. You plotted the speed against the voltage and the slope of the best fit line came out as "+slope.toFixed(3)+" rev/s per volt, which is your motor constant, against the accepted constant of "+LAB_MOT.km.toFixed(2)+" rev/s per volt, a percentage error of "+pctErr.toFixed(1)+"%. And from where the line meets the voltage axis you estimated the starting voltage at about "+V0est.toFixed(2)+" V, which is "+(dV0<=0.3?"very close to":dV0<=0.7?"reasonably close to":"noticeably different from")+" the starting voltage of your sample, "+b.V0.toFixed(1)+" V: this is the voltage needed to overcome friction and build up the back EMF before the motor can turn.");
        completeExp(session.exp,score,explain);
      };
    }
  }
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintMotData(session);};});
}

/* ---------- Exp 29 constants and helpers ---------- */
const LAB_DIO={R:47,Ilim:40};
function dioTrue(b){
  const Vs=b.Vs;
  /* Reverse bias (the polarity reversing switch in the scene,
     bench.pol): the diode blocks, only a 0.02 mA leakage
     flows, which the milliampere meter displays as 0.0 mA at
     its 0.2 mA granularity, and nearly the whole supply
     voltage appears across the blocking diode, which is what
     the voltmeter across it reads. */
  if(b.pol<0){const ImA=0.02;return {Vd:Vs-ImA*LAB_DIO.R/1000,ImA:ImA};}
  if(Vs<=b.Vk){const ImA=0.05*Vs/b.Vk;return {Vd:Vs-ImA*LAB_DIO.R/1000,ImA:ImA};}
  const IA=(Vs-b.Vk)/(LAB_DIO.R+b.rd);
  return {Vd:b.Vk+IA*b.rd,ImA:IA*1000};
}
function dioGraphSVG(rows,fitInfo){
  const W=360,H=300,ml=48,mr=12,mt=14,mb=42,pw=W-ml-mr,ph=H-mt-mb;
  let mx=0,my=0;rows.forEach(r=>{mx=Math.max(mx,r.Vd);my=Math.max(my,r.I);});
  const xMax=Math.max(0.5,Math.ceil(mx*1.25*10)/10),yMax=Math.max(10,Math.ceil(my*1.2/10)*10);
  const X=v=>ml+v/xMax*pw,Y=v=>mt+ph-v/yMax*ph;
  let grid="";
  for(let i=0;i<=4;i++){
    const xv=xMax*i/4,yv=yMax*i/4;
    grid+=`<line class="lab-grid" x1="${X(xv).toFixed(1)}" y1="${mt}" x2="${X(xv).toFixed(1)}" y2="${mt+ph}"/><line class="lab-grid" x1="${ml}" y1="${Y(yv).toFixed(1)}" x2="${ml+pw}" y2="${Y(yv).toFixed(1)}"/><text class="lab-tick" x="${X(xv).toFixed(1)}" y="${mt+ph+16}" text-anchor="middle">${xv.toFixed(1)}</text><text class="lab-tick" x="${ml-6}" y="${(Y(yv)+4).toFixed(1)}" text-anchor="end">${yv.toFixed(0)}</text>`;
  }
  const pts=rows.map(r=>`<circle class="lab-pt" cx="${X(r.Vd).toFixed(1)}" cy="${Y(r.I).toFixed(1)}" r="4.5"/>`).join("");
  let tan="";
  if(fitInfo){
    const x1=fitInfo.knee,y1=0,x2=fitInfo.knee+fitInfo.rd*yMax/1000,y2=yMax;
    tan=`<g clip-path="url(#dioClip)"><line x1="${X(x1).toFixed(1)}" y1="${Y(y1).toFixed(1)}" x2="${X(x2).toFixed(1)}" y2="${Y(y2).toFixed(1)}" stroke="var(--teal)" stroke-width="2.2"/></g><circle cx="${X(fitInfo.knee).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="5" fill="var(--teal)" stroke="var(--ink)" stroke-width="1"/>`;
  }
  return `<div class="lab-graph" dir="ltr"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${T("رسم خاصية الثنائي: التيار مقابل جهد الثنائي مع مماس الفرع الحاد","The diode characteristic: current against diode voltage with the tangent to the steep branch")}">
     <defs><clipPath id="dioClip"><rect x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></clipPath></defs>
     ${grid}
     ${tan}
     ${pts}
     <line class="lab-axis" x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt+ph}"/>
     <line class="lab-axis" x1="${ml}" y1="${mt+ph}" x2="${ml+pw}" y2="${mt+ph}"/>
     <text class="lab-axttl" x="${ml+pw/2}" y="${H-4}" text-anchor="middle">${T("جهد الثنائي Vd (فولت)","Diode voltage Vd (V)")}</text>
     <text class="lab-axttl" transform="translate(14 ${mt+ph/2}) rotate(-90)" text-anchor="middle">${T("التيار I (مللي أمبير)","Current I (mA)")}</text>
   </svg></div>`;
}
/* ============================================================
   Exp 29 REBUILT to the flagship realistic bench paradigm
   (Electronics Round E1, 2026-12-06): one unified workspace
   whose only contents are the apparatus scene and a slim
   toolbar (the readings table behind its button, with the
   row count on the button, and one record button). The
   graph and the extraction sit below the workspace and
   update on their own. The shipped method, generator, gates,
   tolerances and scoring are kept exactly: a silicon diode
   in series with the stated 47 ohm protective resistor on a
   variable supply of 0 to 3 V in 0.05 V steps, the voltmeter
   across the diode alone on the kit ranged voltmeter's 3 V
   range (smallest division 0.1 V, estimated to the nearest
   0.02 V), the milliampere meter in series (0 to 50 mA,
   smallest division 1 mA, estimated to the nearest 0.2 mA),
   the stated current limit of 40 mA, rows tagged with the
   bias of the polarity reversing switch, the extraction gate
   of nine forward points with at least two below the knee
   and at least four on the steep branch spanning 25 mA, the
   tangent fit on the steep points with each point's diode
   voltage computed from the stated supply setting and the
   learner's own current (Vd = Vs - I R), and the score of
   100 minus the mean of the knee and dynamic resistance
   percentage errors. Direct manipulation only: the supply
   setting is set by dragging its knob in a circle on the
   supply cabinet, with drawn fine step pads of one 0.05 V
   detent beside the knob and the arrow keys as a third way;
   the reversing switch flips by tapping its bridge; diode
   samples are fitted by tapping them on the tray; there are
   no sliders and no typed readings anywhere, and every
   record captures the standing displayed values of the two
   meters at their stated estimation granularity, so the
   recorded value is always the standing displayed value.
   SINGLE SOURCE OF TRUTH: LAB_DIO above holds the physics
   (the protective resistance and the current limit) and
   dioTrue is the one model the scene needles, the state
   line, the row stamps and the extraction all read; DIO_KNOB
   below holds the one knob geometry (its centre and the
   volts per degree of its sweep) that the knob drawing and
   the pointer conversion of the drag both read. Values are
   kept at full internal precision; rounding happens only at
   display, per each instrument's stated resolution.
   SAMPLES RULE: the measured unknowns of this bench are the
   diode's knee voltage and dynamic resistance, drawn from
   the shipped generator sets (Vk in 0.65, 0.70 and 0.75 V,
   rd in 15 and 20 ohm), so the tray holds THREE diode
   samples: sample 1 is exactly the pair the shipped
   generator dealt at init, and the other two carry the
   remaining two knee voltages of the set, so the three
   knees are clearly separated; each sample keeps its own
   preserved table, graph and extraction, and completing any
   one sample satisfies the goal. b.Vk and b.rd are always
   synced to the fitted sample, so the shipped dioTrue model
   is reused unchanged. Helper names carry the dio2 prefix.
   GENERATOR AUDIT (Node, 2026-12-06, the shipped model and
   extraction under simulated learner procedures at the real
   instrument granularity): over all six (Vk, rd) pairs, a
   full fine sweep of every 0.05 V step, a realistic mixed
   sweep and minimal gate sets give a worst knee error of
   0.371 percent and a worst dynamic resistance error of
   0.992 percent; 22,420 random gate-satisfying subsets give
   a worst knee error of 1.515 percent and a worst dynamic
   resistance error of 2.458 percent, all inside the 3.5
   percent bound. The maximum forward current of the
   generator space is (3 - 0.65) / (47 + 15) = 37.9 mA, below
   the stated 40 mA limit, so the limit gate can never fire
   on a true setting; it is kept as shipped.
   ============================================================ */
/* The ONE knob geometry of this bench: the centre of the
   supply knob in scene units and the volts per degree of its
   270 degree sweep (3 V over 270 degrees). The knob drawing
   in dio2SceneInner and the pointer conversion of the drag
   in buildDioBench both read these numbers, so the setting a
   learner drags to is exactly the setting the readout
   window, the meters and the row stamp use. */
const DIO_KNOB={x:628,y:478,vd:3/270};
function dio2Sample(b){return b.samples[b.ix||0];}
function dio2Displayed(b){
  const tr=dioTrue(b);
  return {Vd:Math.round(tr.Vd*50)/50,ImA:Math.round(tr.ImA*5)/5};
}
/* The extraction of one diode sample, pure: the shipped
   paintDioData mathematics (the forward rows alone, the gate
   of nine forward points with two below the knee and four on
   the steep branch spanning 25 mA, the least squares tangent
   on the steep points with each diode voltage computed from
   the stated supply setting and the row's own current, the
   knee as the intercept, the dynamic resistance as the slope
   in ohms, and the shipped score), computed per sample from
   its own rows. */
function dio2Extract(smp){
  const rows=smp.rows;
  const fwdRows=rows.filter(r=>(r.pol||"F")==="F");
  const below=fwdRows.filter(r=>r.I<=1).length;
  const steep=fwdRows.filter(r=>r.I>=5);
  const span=steep.length?Math.max.apply(null,steep.map(r=>r.I))-Math.min.apply(null,steep.map(r=>r.I)):0;
  const unlocked=fwdRows.length>=9&&below>=2&&steep.length>=4&&span>=25;
  let fit=null,knee=null,rdEst=null,kneeErr=null,rdErr=null,score=null;
  if(unlocked){
    const pts=steep.map(r=>({x:r.I,y:r.Vs-r.I*LAB_DIO.R/1000}));
    fit=labFit(pts,"x","y");
    if(fit&&fit.slope>0){
      knee=fit.inter;rdEst=fit.slope*1000;
      kneeErr=Math.abs(knee-smp.Vk)/smp.Vk*100;
      rdErr=Math.abs(rdEst-smp.rd)/smp.rd*100;
      score=Math.max(0,Math.min(100,Math.round(100-(kneeErr+rdErr)/2)));
    }else fit=null;
  }
  return {rows:rows,fwdRows:fwdRows,below:below,steep:steep,span:span,unlocked:unlocked,fit:fit,knee:knee,rdEst:rdEst,kneeErr:kneeErr,rdErr:rdErr,ok:unlocked&&!!fit,score:score};
}
/* The workspace scene of the rebuilt Exp 29 bench, drawn at
   the standing state: the samples tray and the stated data
   panel, the circuit loop with the DC source, the 47 ohm
   protective resistor with its colour bands, the silicon
   diode with its cathode band at the end the switch state
   dictates, the ammeter and voltmeter symbols in the loop,
   the polarity reversing switch plate with its rotating
   bridge, and along the bottom the two kit meters nested as
   real instruments (the ranged voltmeter on its 3 V range
   across the diode, the milliampere meter in series) and the
   supply cabinet with its readout window, its draggable knob
   and its fine step pads. */
function dio2SceneInner(b){
  const smp=dio2Sample(b),tr=dioTrue(b);
  const fwd=(b.pol||1)>0;
  const sampleNames=["A","B","C"];
  const knobAng=(-135+270*(b.Vs/3)).toFixed(1);
  const post=(x,y)=>`<rect x="${x-5}" y="${y}" width="10" height="12" fill="url(#dio2MetalG)" stroke="var(--ink)" stroke-width="1"/><circle cx="${x}" cy="${y-2}" r="5.5" fill="url(#dio2MetalG)" stroke="var(--ink)" stroke-width="1.2"/>`;
  const cpost=(x,y,on)=>`<circle cx="${x}" cy="${y}" r="6" fill="url(#dio2BrassG)" stroke="var(--ink)" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="2.2" style="fill:${on?"var(--teal)":"var(--ink)"}"/>`;
  /* ----- samples tray and stated data panel ----- */
  let tray=`<rect x="14" y="14" width="286" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="33">${T("عينات الثنائي (اضغط عينة لتركيبها)","Diode samples (tap one to fit it)")}</text>`;
  b.samples.forEach((ss,i)=>{
    const ex=dio2Extract(ss),y=40+i*26,sel=i===(b.ix||0);
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="var(--amber)" opacity="${sel?0.28:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="270" height="24" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?1.8:1}"/>`;
    if(b.kbd==="s"+i)tray+=`<rect x="20" y="${y-2}" width="274" height="28" rx="8" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    tray+=`<circle cx="38" cy="${y+12}" r="6" fill="${ex.ok?"#4ade80":"#64748b"}" stroke="var(--ink)" stroke-width="0.8"/>`;
    tray+=`<text class="ins-num" x="52" y="${y+16}">${T("ثنائي","Diode")} ${sampleNames[i]}</text>`;
    tray+=`<text class="ins-num-sm" x="284" y="${y+16}" text-anchor="end">${ss.rows.length} ${T("صفوف","rows")}${ex.ok?T(" · اكتملت"," · done"):""}</text>`;
  });
  let ip=`<rect x="314" y="14" width="392" height="102" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  ip+=`<text class="ins-num-sm" x="326" y="33">${T("المعطيات المعلنة على المنصة:","The stated data on the bench:")}</text>`;
  ip+=`<text class="ins-num" x="326" y="56" dir="ltr">R = ${LAB_DIO.R} Ω · I limit = ${LAB_DIO.Ilim} mA</text>`;
  ip+=`<text class="ins-num-sm" x="326" y="78">${T("الفولتميتر عبر الثنائي وحده: مدى 3 فولت، التقدير لأقرب 0.02 فولت","Voltmeter across the diode alone: 3 V range, estimated to 0.02 V")}</text>`;
  ip+=`<text class="ins-num-sm" x="326" y="98">${T("عداد المللي أمبير على التوالي: 0 إلى 50 مللي أمبير، التقدير لأقرب 0.2 مللي أمبير","Milliammeter in series: 0 to 50 mA, estimated to 0.2 mA")}</text>`;
  /* ----- the circuit loop ----- */
  let circ=`<path d="M64 196 V168 H648 V296 H112 V260" fill="none" stroke="var(--ink)" stroke-width="2.4"/>
   <rect class="pp-bench" x="4" y="332" width="712" height="7"/>
   <rect class="pp-benchfront" x="4" y="339" width="712" height="7"/>
   <rect class="pp-cab" x="36" y="196" width="104" height="64" rx="9"/>
   <rect x="36" y="196" width="104" height="64" rx="9" fill="url(#dio2SupG)"/>
   <text class="ins-num-sm" x="88" y="224" text-anchor="middle">DC SUPPLY</text>
   <text class="ins-num-sm" x="88" y="242" text-anchor="middle">${T("مصدر تيار مستمر","DC power supply")}</text>
   <circle cx="64" cy="192" r="5.5" fill="#c0392b" stroke="var(--ink)" stroke-width="1.2"/>
   <text class="ins-num" x="64" y="182" text-anchor="middle">+</text>
   <circle cx="112" cy="266" r="5.5" fill="url(#dio2MetalG)" stroke="var(--ink)" stroke-width="1.2"/>
   <text class="ins-num" x="112" y="286" text-anchor="middle">−</text>
   <rect x="246" y="159" width="56" height="18" rx="8" fill="url(#dio2ResG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="257" y="159" width="5" height="18" fill="#e8c832"/>
   <rect x="265" y="159" width="5" height="18" fill="#7a4fa3"/>
   <rect x="273" y="159" width="5" height="18" fill="#2b2b2b"/>
   <rect x="289" y="159" width="3.5" height="18" fill="#c9a227"/>
   <text class="ins-num-sm" x="274" y="150" text-anchor="middle">R = ${LAB_DIO.R} Ω</text>
   <rect x="364" y="158" width="78" height="20" rx="9" fill="url(#dio2BodyG)" stroke="var(--ink)" stroke-width="1.2"/>
   <rect x="368" y="161" width="70" height="5" rx="2.5" fill="#ffffff" opacity=".16"/>
   ${fwd?`<rect x="432" y="158" width="7" height="20" fill="url(#dio2BandG)" stroke="var(--ink)" stroke-width=".8"/>`:`<rect x="367" y="158" width="7" height="20" fill="url(#dio2BandG)" stroke="var(--ink)" stroke-width=".8"/>`}
   <text class="ins-num-sm" x="403" y="149" text-anchor="middle">Si</text>
   <text class="ins-num-sm" x="352" y="172" text-anchor="middle">${fwd?"A":"K"}</text>
   <text class="ins-num-sm" x="454" y="172" text-anchor="middle">${fwd?"K":"A"}</text>
   <text class="ins-num-sm" x="403" y="196" text-anchor="middle">${T("الثنائي السليكوني","Silicon diode")}</text>
   <line x1="380" y1="178" x2="394" y2="238" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="3 3"/>
   <line x1="426" y1="178" x2="412" y2="238" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="3 3"/>
   <circle class="ins-face" cx="403" cy="253" r="15"/>
   <text class="ins-num" x="403" y="257" text-anchor="middle" style="font-size:12px">V</text>
   <circle class="ins-face" cx="648" cy="232" r="16"/>
   <text class="ins-num" x="648" y="236" text-anchor="middle" style="font-size:13px">A</text>
   ${b.kbd==="pol"?`<rect x="466" y="200" width="158" height="96" rx="10" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-dasharray="5 4"/>`:""}
   <rect class="ins-plate" x="470" y="206" width="150" height="84" rx="10"/>
   <rect class="pp-shade" x="470" y="206" width="150" height="10" rx="5"/>
   <text class="ins-num-sm" x="545" y="224" text-anchor="middle">${T("مفتاح عكس القطبية","Reversing switch")}</text>
   ${cpost(517,240,fwd)}${cpost(573,240,!fwd)}
   ${cpost(517,262,!fwd)}${cpost(573,262,fwd)}
   <g transform="rotate(${fwd?-26:26} 545 251)">
     <rect x="524" y="246" width="56" height="10" rx="5" fill="url(#dio2BrassG)" stroke="var(--ink)" stroke-width="1.2"/>
     <circle cx="576" cy="251" r="5.5" class="ins-metal"/>
   </g>
   <g transform="rotate(${fwd?154:-154} 545 251)">
     <rect x="524" y="246" width="56" height="10" rx="5" fill="url(#dio2BrassG)" stroke="var(--ink)" stroke-width="1.2"/>
     <circle cx="576" cy="251" r="5.5" class="ins-metal"/>
   </g>
   <circle class="ins-hub" cx="545" cy="251" r="6"/>
   <text class="ins-num-sm" x="505" y="284" text-anchor="middle" style="font-weight:${fwd?700:400};fill:${fwd?"var(--teal)":"var(--muted)"}">${T("أمامي","Forward")}</text>
   <text class="ins-num-sm" x="588" y="284" text-anchor="middle" style="font-weight:${fwd?400:700};fill:${fwd?"var(--muted)":"var(--teal)"}">${T("عكسي","Reverse")}</text>`;
  /* ----- the instruments row ----- */
  let ticks="";
  for(let k=0;k<=10;k++){
    const a=(-135+27*k)*Math.PI/180,tx1=DIO_KNOB.x+36*Math.sin(a),ty1=DIO_KNOB.y-36*Math.cos(a),tx2=DIO_KNOB.x+41*Math.sin(a),ty2=DIO_KNOB.y-41*Math.cos(a);
    ticks+=`<line x1="${tx1.toFixed(1)}" y1="${ty1.toFixed(1)}" x2="${tx2.toFixed(1)}" y2="${ty2.toFixed(1)}" stroke="var(--muted)" stroke-width="1.4"/>`;
  }
  let inst=peNest(LAB_INSTRUMENTS.voltmeterR(tr.Vd,3),16,356,252,225);
  inst+=peNest(LAB_INSTRUMENTS.ammeterMA(tr.ImA),284,356,252,225);
  inst+=`<rect class="pp-cab" x="552" y="356" width="152" height="225" rx="12"/>
   <rect x="552" y="356" width="152" height="225" rx="12" fill="url(#dio2SupG)"/>
   <text class="ins-num-sm" x="628" y="382" text-anchor="middle">DC SUPPLY</text>
   <rect x="574" y="392" width="108" height="26" rx="3" fill="#0b1a21"/>
   <text class="ins-num-sm" x="628" y="409" text-anchor="middle" style="fill:#9fe8d8">${b.Vs.toFixed(2)} V</text>
   ${ticks}
   ${(b.kbd||"Vs")==="Vs"?`<circle cx="${DIO_KNOB.x}" cy="${DIO_KNOB.y}" r="46" fill="none" stroke="var(--teal)" stroke-width="1.6" stroke-dasharray="5 4"/>`:""}
   <circle cx="${DIO_KNOB.x}" cy="${DIO_KNOB.y}" r="30" class="ins-metal"/>
   <circle cx="${DIO_KNOB.x}" cy="${DIO_KNOB.y}" r="22" fill="var(--surface)" stroke="var(--muted)" stroke-width="1"/>
   <g transform="rotate(${knobAng} ${DIO_KNOB.x} ${DIO_KNOB.y})"><line x1="${DIO_KNOB.x}" y1="${DIO_KNOB.y-1}" x2="${DIO_KNOB.x}" y2="${DIO_KNOB.y-17}" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/></g>
   <circle cx="${DIO_KNOB.x}" cy="${DIO_KNOB.y}" r="3.5" class="ins-hub"/>
   <text class="ins-num-sm" x="628" y="530" text-anchor="middle">${T("مقبض المصدر (اسحبه دائريًا)","supply knob (drag it in a circle)")}</text>
   <rect x="574" y="538" width="46" height="32" rx="7" fill="var(--surface2)" stroke="var(--line)" stroke-width="1.2"/>
   <text class="ins-num" x="597" y="561" text-anchor="middle" style="font-size:17px">−</text>
   <rect x="636" y="538" width="46" height="32" rx="7" fill="var(--surface2)" stroke="var(--line)" stroke-width="1.2"/>
   <text class="ins-num" x="659" y="561" text-anchor="middle" style="font-size:17px">+</text>
   <text class="ins-num-sm" x="142" y="600" text-anchor="middle">${T("الفولتميتر عبر الثنائي (مدى 3 فولت)","voltmeter across the diode (3 V range)")}</text>
   <text class="ins-num-sm" x="410" y="600" text-anchor="middle">${T("عداد المللي أمبير على التوالي","milliammeter in series")}</text>
   <text class="ins-num-sm" x="628" y="600" text-anchor="middle">${T("وسادتا الضبط الدقيق: خطوة 0.05 فولت","fine pads: 0.05 V steps")}</text>
   <text class="ins-num-sm" x="360" y="628" text-anchor="middle">${fwd?T("المفتاح في الوضع الأمامي وحزمة الكاثود عند الطرف الأيمن للثنائي","The switch is Forward and the cathode band is at the right hand end of the diode"):T("المفتاح في الوضع العكسي وحزمة الكاثود عند الطرف الأيسر للثنائي، والثنائي يحجب التيار","The switch is Reverse, the cathode band is at the left hand end of the diode, and the diode blocks the current")}</text>`;
  return `<defs>
    <linearGradient id="dio2SupG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".20"/><stop offset=".5" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity=".10"/>
    </linearGradient>
    <linearGradient id="dio2MetalG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#9aa2a8"/><stop offset=".5" stop-color="#dde2e6"/><stop offset="1" stop-color="#79828a"/>
    </linearGradient>
    <linearGradient id="dio2BrassG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8f7434"/><stop offset=".5" stop-color="#e6c96e"/><stop offset="1" stop-color="#8f7434"/>
    </linearGradient>
    <linearGradient id="dio2ResG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e8cf9e"/><stop offset=".5" stop-color="#c9a86a"/><stop offset="1" stop-color="#a8843f"/>
    </linearGradient>
    <linearGradient id="dio2BodyG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a6068"/><stop offset=".45" stop-color="#23272c"/><stop offset="1" stop-color="#101215"/>
    </linearGradient>
    <linearGradient id="dio2BandG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8f979e"/><stop offset=".5" stop-color="#eef2f5"/><stop offset="1" stop-color="#8f979e"/>
    </linearGradient>
   </defs>`+tray+ip+circ+inst;
}
function buildDioBench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  /* Migrate a bench saved by the previous build of this
     experiment (one diode, typed readings, one shared row
     list) into the samples shape: the saved diode becomes
     sample 1 with the session rows as its rows, and the
     other two samples carry the remaining knee voltages of
     the generator set. */
  if(!Array.isArray(b.samples)){
    const vk1=b.Vk!=null?b.Vk:0.70,rd1=b.rd!=null?b.rd:20;
    const rest=[0.65,0.70,0.75].filter(v=>v!==vk1);
    b.samples=[{Vk:vk1,rd:rd1,rows:(session.rows||[]).slice()},
      {Vk:rest[0],rd:15,rows:[]},
      {Vk:rest[1],rd:20,rows:[]}];
    b.ix=0;b.tblOpen=false;b.sel="Vs";
    if(b.Vs===undefined)b.Vs=0;
    if(b.pol===undefined)b.pol=1;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="Vs";
  if(!b.kbd)b.kbd="Vs";
  const smp0=dio2Sample(b);
  b.Vk=smp0.Vk;b.rd=smp0.rd;
  session.rows=smp0.rows;
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="dioState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="dioScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل الثنائي: اضغط عينة ثنائي على الصينية لتركيبها، واسحب مقبض المصدر بحركة دائرية لضبط جهد المصدر بخطوات 0.05 فولت أو المس وسادتي الضبط الدقيق بجانبه، واضغط جسر مفتاح عكس القطبية لعكس انحياز الثنائي، واقرأ جهد الثنائي على الفولتميتر والتيار على عداد المللي أمبير، واستخدم الأسهم الأفقية لاختيار العنصر والرأسية لضبطه ومفتاح الإدخال لتشغيله","The diode workspace: tap a diode sample on the tray to fit it, drag the supply knob in a circle to set the supply voltage in 0.05 V steps or tap the fine step pads beside it, tap the bridge of the polarity reversing switch to reverse the bias of the diode, read the diode voltage on the voltmeter and the current on the milliammeter, and use the horizontal arrow keys to choose a control, the vertical arrows to adjust it, and Enter to operate it")}"><svg id="dio2Svg" viewBox="0 0 720 640" role="img" aria-label="${T("منصة ثنائي واقعية: صينية عليها ثلاث عينات ثنائيات، ودائرة فيها مصدر تيار مستمر ومقاومة حماية 47 أوم بحزم ألوانها وثنائي سليكون بحزمة كاثود فضية ومفتاح عكس قطبية بجسر دوّار، وفولتميتر على مدى 3 فولت عبر الثنائي وعداد مللي أمبير على التوالي، وخزانة مصدر بنافذة قراءة ومقبض يُسحب دائريًا ووسادتا ضبط دقيق","A realistic diode bench: a tray with three diode samples, a circuit with a DC supply, a 47 ohm protective resistor with its colour bands, a silicon diode with a silver cathode band and a polarity reversing switch with a rotating bridge, a voltmeter on its 3 V range across the diode and a milliammeter in series, and a supply cabinet with a readout window, a circularly dragged knob and fine step pads")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="dioTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="dioRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="dioHint"></p>
   <div id="dioTblPanel" style="display:none"></div>
   <div id="dioData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#dioHint");
  const svg=q("#dio2Svg");
  const sampleNames=["A","B","C"];
  const paintScene=()=>{if(svg)svg.innerHTML=dio2SceneInner(b);};
  const paintState=()=>{
    const smp=dio2Sample(b),ex=dio2Extract(smp);
    const done=b.samples.filter(ss=>dio2Extract(ss).ok).length;
    const tb=q("#dioTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+smp.rows.length+")";
    const rb=q("#dioRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل الصف عند هذا الإعداد (جهد المصدر المضبوط وجهد الثنائي والتيار الواقفان)","Record the row at this setting (the set supply voltage and the standing diode voltage and current)");
    const stx=q("#dioState");
    if(stx)stx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("العينة قيد القياس: ثنائي ","The sample in use: diode ")+sampleNames[b.ix||0]+T(" من 3 على الصينية، جهد ركبته ومقاومته الديناميكية مخفيان حتى استخراجه. جهد المصدر المضبوط "," of 3 on the tray, its knee voltage and dynamic resistance hidden until its extraction. The set supply voltage is ")+b.Vs.toFixed(2)+" V"+T(" على شبكة 0.05 فولت من مقبض المصدر، ومفتاح عكس القطبية في الوضع "," on the 0.05 V grid of the supply knob, and the polarity reversing switch is in the ")+(b.pol<0?T("العكسي","Reverse"):T("الأمامي","Forward"))+T("، فاقرأ جهد الثنائي على الفولتميتر (مدى 3 فولت) والتيار على عداد المللي أمبير وسجّل الصف. صفوف هذه العينة "," position, so read the diode voltage on the voltmeter (3 V range) and the current on the milliammeter and record the row. Rows of this sample ")+smp.rows.length+T(" منها أمامية "," of them, forward ")+ex.fwdRows.length+T(" (يلزم 9 أمامية على الأقل، منها 2 تحت الركبة و4 في الفرع الحاد بمدى 25 مللي أمبير على الأقل، للاستخراج)، والعينات المكتملة "," (at least 9 forward are required, 2 of them below the knee and 4 on the steep branch spanning at least 25 mA, for the extraction), completed samples ")+done+T(" من 3، والعينة المعتمدة عند الإنهاء هي قيد القياس الآن."," of 3, and the sample adopted at the finish is the one in use now.");
  };
  const paintAll=()=>{paintScene();paintState();paintDioData(session);};
  session._dio2Paint=paintAll;
  const fitSample=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;
    const sm=dio2Sample(b);
    b.Vk=sm.Vk;b.rd=sm.rd;
    session.rows=sm.rows;
    paintAll();
    hint.textContent=T("ركّبت ثنائي العينة ","You fitted diode sample ")+sampleNames[ix]+T(": صفوفه المسجلة "," : its recorded rows are ")+sm.rows.length+T(" محفوظة كما تركتها، وجهد ركبته ومقاومته الديناميكية خاصان به وحده ومخفيان حتى استخراجه. بيانات العينات الأخرى محفوظة كما هي ولا تتداخل أبدًا."," preserved exactly as you left them, and its knee voltage and dynamic resistance are its own alone, hidden until its extraction. The data of the other samples are preserved exactly as they are and never mix.");
  };
  const flipPol=()=>{
    b.pol=b.pol<0?1:-1;
    paintAll();
    hint.textContent=b.pol<0
      ?T("المفتاح في الوضع العكسي: انعكس قطبا المصدر على الثنائي وانقلبت حزمة الكاثود إلى طرفه الأيسر، فالثنائي منحاز عكسيًا ويحجب التيار: عداد المللي أمبير عند الصفر عمليًا والفولتميتر يقرأ جهد المصدر كله تقريبًا عبر الثنائي الحاجب. سجّل صفوفك الآن وستُوسم بالعكسي.","The switch is in the Reverse position: the polarity of the supply at the diode is swapped and the cathode band has flipped to its left hand end, so the diode is reverse biased and blocks the current: the milliammeter sits at practically zero and the voltmeter reads nearly the whole supply voltage across the blocking diode. Record your rows now and they will be tagged Reverse.")
      :T("المفتاح في الوضع الأمامي: قطبا المصدر على الثنائي باتجاههما الأصلي وحزمة الكاثود عند طرفه الأيمن، والثنائي منحاز أماميًا. سجّل صفوفك الآن وستُوسم بالأمامي.","The switch is in the Forward position: the polarity of the supply at the diode is in its original direction, the cathode band is at its right hand end, and the diode is forward biased. Record your rows now and they will be tagged Forward.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#dioTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#dioTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform, so the rAF throttled
     repaints (which replace only the inner content) never
     drop a drag or its pointer capture. Taps act at
     pointerdown themselves. Drag state carries its pointer
     id, ends at pointerup or pointercancel, is never
     cancelled by a pointermove that reports no button held,
     and a stale drag is dropped at the next pointerdown. */
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/720,r.height/640);
    const ox=(r.width-720*sc)/2,oy=(r.height-640*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  const KX=DIO_KNOB.x,KY=DIO_KNOB.y;
  const phiK=p=>Math.atan2(-(p.y-KY),p.x-KX)*180/Math.PI;
  const setVs=v=>{b.Vs=Math.max(0,Math.min(3,Math.round(v/0.05)*0.05));b.Vs=Math.round(b.Vs*100)/100;};
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    if(drag){
      let cap=false;
      try{cap=drag.pid!=null&&!!svg.hasPointerCapture(drag.pid);}catch(err){}
      if(cap)return;
      drag=null;
    }
    const p=svgPt(e);
    if(p.x>=14&&p.x<=300&&p.y>=40&&p.y<=116){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-40)/26)));
      if(row!==(b.ix||0))fitSample(row);
      return;
    }
    if(p.x>=466&&p.x<=624&&p.y>=200&&p.y<=296){flipPol();return;}
    if(p.x>=574&&p.x<=620&&p.y>=538&&p.y<=570){setVs(b.Vs-0.05);b.sel="Vs";paintAll();return;}
    if(p.x>=636&&p.x<=682&&p.y>=538&&p.y<=570){setVs(b.Vs+0.05);b.sel="Vs";paintAll();return;}
    if(Math.hypot(p.x-KX,p.y-KY)<=46){
      drag={pid:e.pointerId,startV:b.Vs,lastPhi:phiK(p),acc:0};
      b.sel="Vs";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();
      paintSoon();
      return;
    }
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag)return;
    if(drag.pid!=null&&e.pointerId!==drag.pid)return;
    /* The drag ends at pointerup or pointercancel, never at
       a move: a held move is not trusted to carry the
       buttons bitfield, because some input pipelines
       deliver held moves with buttons unset. A stale drag
       is cleared at the next pointerdown instead. */
    const p=svgPt(e);
    applyKnob(p);
  });
  /* The knob math, factored out so the release point can be run
     through it at pointerup (Round 5 drag audit). */
  const applyKnob=p=>{
    const phi=phiK(p);
    let d=phi-drag.lastPhi;
    if(d>180)d-=360;else if(d<-180)d+=360;
    drag.acc+=d;drag.lastPhi=phi;
    setVs(drag.startV-drag.acc*DIO_KNOB.vd);
    paintSoon();
  };
  const endDrag=e=>{
    if(!drag)return;
    if(e&&e.type==="pointerup"&&(drag.pid==null||e.pointerId===drag.pid)){const p=svgPt(e);if(p)applyKnob(p);}
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#dioScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    /* Keyboard operation, named in the instructions: the
       horizontal arrows move the selection between the tray
       samples, the supply knob and the reversing switch (the
       selected control carries the dashed teal frame), the
       vertical arrows step the selected knob by one detent
       or flip the selected switch, and Enter or Space fits
       the selected sample or flips the selected switch. */
    const order=["s0","s1","s2","Vs","pol"];
    let ix=order.indexOf(b.kbd||"Vs");if(ix<0)ix=3;
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      ix=(ix+(e.key==="ArrowRight"?1:-1)+order.length)%order.length;
      b.kbd=order[ix];b.sel=b.kbd;
      paintAll();
      return;
    }
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){
      e.preventDefault();
      const d=e.key==="ArrowUp"?1:-1;
      if(b.kbd==="Vs"){setVs(b.Vs+d*0.05);paintAll();}
      else if(b.kbd==="pol")flipPol();
      return;
    }
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.kbd==="pol")flipPol();
      else if(b.kbd&&b.kbd.charAt(0)==="s")fitSample(+b.kbd.charAt(1));
    }
  });
  q("#dioRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const smp=dio2Sample(b),tr=dioTrue(b);
    if(tr.ImA>LAB_DIO.Ilim){hint.textContent=T("التيار عند هذا الجهد يتجاوز حد التيار المعلن 40 مللي أمبير: اخفض جهد المصدر من مقبضه قبل التسجيل.","The current at this voltage exceeds the stated current limit of 40 mA: lower the supply voltage at its knob before recording.");return;}
    /* The record captures the standing displayed values
       themselves: the diode voltage the voltmeter needle
       stands at, rounded once to its stated 0.02 V
       estimation, and the current the milliammeter needle
       stands at, rounded once to its stated 0.2 mA
       estimation, so the stored, displayed and scored numbers
       are one and the same. The row is tagged with the bias
       of the reversing switch it was measured under. */
    const disp=dio2Displayed(b);
    const row={Vs:b.Vs,Vd:disp.Vd,I:disp.ImA,pol:b.pol<0?"R":"F"};
    const ix=smp.rows.findIndex(r=>r.Vs===row.Vs&&(r.pol||"F")===row.pol);
    if(ix>=0)smp.rows.splice(ix,1,row);else smp.rows.push(row);
    smp.rows.sort((a,c)=>a.Vs-c.Vs||((a.pol||"F")<(c.pol||"F")?-1:1));
    paintAll();
    /* The record click moved keyboard focus onto the record
       button, so arrow stepping of the selected control stopped
       until the scene was clicked again: hand focus back to the
       scene, whose keydown routes the arrows to the standing
       selection (Round 6 sweep fix K7). */
    const sb=q("#dioScene");if(sb)sb.focus();
    hint.textContent=T("سُجّل الصف في جدول هذه العينة موسومًا بانحيازه الحالي: جهد مصدر "+row.Vs.toFixed(2)+" فولت وجهد ثنائي "+row.Vd.toFixed(2)+" فولت وتيار "+row.I.toFixed(1)+" مللي أمبير، وهي القيم الواقفة المعروضة نفسها على العدادين. غيّر جهد المصدر بسحب مقبضه أو بوسادتيه وسجّل النقطة التالية.","The row is recorded in the table of this sample, tagged with its current bias: a supply voltage of "+row.Vs.toFixed(2)+" V, a diode voltage of "+row.Vd.toFixed(2)+" V and a current of "+row.I.toFixed(1)+" mA, being the standing values themselves displayed on the two meters. Change the supply voltage by dragging its knob or by its pads and record the next point.");
  };
  paintAll();
}
function paintDioData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#dioTblPanel"),pD=stage.querySelector("#dioData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=dio2Sample(b),ex=dio2Extract(smp),rows=smp.rows;
  const sampleNames=["A","B","C"];
  /* ----- readings table panel (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ثنائي العينة ","Table of diode sample ")}<b>Sample ${sampleNames[b.ix||0]}</b>${T(". كل صف يُختم بجهد المصدر المضبوط نفسه على شبكته من 0.05 فولت كما تعلنه نافذة قراءة المصدر، وبجهد الثنائي الواقف نفسه على الفولتميتر مقربًا إلى تقديره 0.02 فولت، وبالتيار الواقف نفسه على عداد المللي أمبير مقربًا إلى تقديره 0.2 مللي أمبير، وموسوم بالانحياز الذي أُخذ فيه، والرسم والاستخراج يعملان على صفوفه الأمامية وحدها كما في الطريقة المعلنة."," . Every row is stamped with the set supply voltage itself on its 0.05 V grid, as the readout window of the supply states it, with the standing diode voltage itself on the voltmeter rounded to its 0.02 V estimation, and with the standing current itself on the milliammeter rounded to its 0.2 mA estimation, tagged with the bias it was taken under, and the graph and extraction work on its forward rows alone, exactly as in the stated method.")}</p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا صفوف بعد لهذه العينة: اضبط جهد المصدر بسحب مقبضه، واقرأ العدادين، واضغط زر التسجيل.","No rows yet for this sample: set the supply voltage by dragging its knob, read the two meters, and press the record button.")}</p>`;
  }else{
    const body=rows.map((r,i)=>`<tr><td dir="ltr">${(+r.Vs).toFixed(2)}</td><td dir="ltr">${(+r.Vd).toFixed(2)}</td><td dir="ltr">${(+r.I).toFixed(1)}</td><td>${r.pol==="R"?T("عكسي","Reverse"):T("أمامي","Forward")}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-dio2del="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("");
    th+=`<table class="tt"><thead><tr><th>${T("جهد المصدر Vs (فولت)","Supply Vs (V)")}</th><th>${T("جهد الثنائي Vd (فولت)","Diode voltage Vd (V)")}</th><th>${T("التيار I (مللي أمبير)","Current I (mA)")}</th><th>${T("الانحياز","Bias")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  if(rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="dio2ClearSample" style="margin-top:8px;min-height:44px">${T("مسح صفوف هذه العينة والبدء من جديد","Clear the rows of this sample and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-dio2del]").forEach(x=>{x.onclick=()=>{smp.rows.splice(+x.dataset.dio2del,1);if(session._dio2Paint)session._dio2Paint();};});
  const clrS=pT.querySelector("#dio2ClearSample");
  if(clrS)clrS.onclick=()=>{smp.rows.length=0;if(session._dio2Paint)session._dio2Paint();};
  /* ----- graph and extraction below the workspace ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · Sample ${sampleNames[b.ix||0]}${T(" : التيار مقابل جهد الثنائي من قراءاتك، ومماس الفرع الحاد من نقاطك"," : current against diode voltage from your readings, with the tangent to the steep branch from your points")}</h3>`;
  out+=dioGraphSVG(ex.fwdRows,ex.ok?{knee:ex.knee,rd:ex.rdEst}:null);
  if(!ex.ok){
    const miss=[];
    if(ex.fwdRows.length<9)miss.push(T("نقاط أمامية في المجموع: "+ex.fwdRows.length+" من 9","forward points in total: "+ex.fwdRows.length+" of 9"));
    if(ex.below<2)miss.push(T("نقاط تحت الركبة (تيار حتى 1 مللي أمبير): "+ex.below+" من 2","points below the knee (current up to 1 mA): "+ex.below+" of 2"));
    if(ex.steep.length<4)miss.push(T("نقاط في الفرع الحاد (5 مللي أمبير فأكثر): "+ex.steep.length+" من 4","points on the steep branch (5 mA or more): "+ex.steep.length+" of 4"));
    if(ex.span<25)miss.push(T("مدى تيار الفرع الحاد: "+Math.round(ex.span)+" من 25 مللي أمبير: وسّع الفرع الحاد بجهود أعلى حتى يمتد مدى تياره، فالمماس المرسوم على مدى قصير لا يثبت موضع الركبة ولا الميل بدقة كافية","steep branch current span: "+Math.round(ex.span)+" of 25 mA: extend the steep branch with higher voltages until its current span widens, because a tangent drawn over a short span cannot fix the knee position or the slope accurately enough"));
    if(ex.unlocked&&!ex.fit)miss.push(T("مماس صالح من النقاط الحادة الحالية: راجع الجدول واحذف أي قراءة غير منطقية ثم قِس من جديد","a usable tangent from the current steep points: review the table, delete any reading that looks wrong, and measure again"));
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين تكتمل شروط منحنى هذه العينة. الناقص الآن: ","The extraction unlocks when the conditions of the curve of this sample are complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;return;
  }
  out+=`<p class="small" style="margin:8px 0 0">${T("المماس الأخضر مرسوم على الفرع الحاد من نقاطك: لكل نقطة حادة حُسب جهد الثنائي من جهد المصدر المعلن وقراءتك أنت للتيار (Vd يساوي Vs ناقص I في R)، وقطع المماس لمحور الجهد عند نقطة التيار صفر هو جهد ركبتك.","The teal tangent is drawn on the steep branch from your points: for each steep point the diode voltage was computed from the stated supply setting and your own current reading (Vd equals Vs minus I times R), and where the tangent meets the voltage axis, at zero current, is your knee voltage.")}</p>
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("جهد ركبتك بطريقة المماس","Your knee voltage by the tangent method")}</span><b dir="ltr">${ex.knee.toFixed(2)} V</b></div>
     <div class="lab-xrow"><span>${T("جهد الركبة المقبول لهذه العينة","Accepted knee voltage of this sample")}</span><b dir="ltr">${smp.Vk.toFixed(2)} V</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ جهد الركبة","Percentage error of the knee voltage")}</span><b dir="ltr">${ex.kneeErr.toFixed(1)}%</b></div>
     <div class="lab-xrow"><span>${T("مقاومتك الديناميكية من ميل الفرع الحاد","Your dynamic resistance from the slope of the steep branch")}</span><b dir="ltr">${ex.rdEst.toFixed(1)} Ω</b></div>
     <div class="lab-xrow"><span>${T("المقاومة الديناميكية لهذه العينة","Dynamic resistance of this sample")}</span><b dir="ltr">${smp.rd.toFixed(0)} Ω</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ المقاومة الديناميكية","Percentage error of the dynamic resistance")}</span><b dir="ltr">${ex.rdErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="dio2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((ss,i2)=>{
    const e2=dio2Extract(ss);
    return "Sample "+sampleNames[i2]+": "+(e2.ok?T("مكتملة، جهد ركبتها ","complete, its knee voltage is ")+e2.knee.toFixed(2)+T(" فولت بخطأ "," V with an error of ")+e2.kneeErr.toFixed(2)+"%":T("صفوف أمامية ","forward rows ")+e2.fwdRows.length+"/9");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#dio2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const revN=rows.length-ex.fwdRows.length;
    const explain=T(
      "رسمت خاصية ثنائي العينة "+sampleNames[b.ix||0]+" نقطة بعد نقطة من قراءاتك أنت: ضبطت جهد المصدر بسحب مقبضه بيدك على شبكته من 0.05 فولت، وقرأت جهد الثنائي على الفولتميتر والتيار على عداد المللي أمبير عند كل ضبط، بخطوات دقيقة تحت الركبة وحولها وأوسع فوقها. ورسم الاستخراج مماس الفرع الحاد من نقاطك فالتقى بمحور الجهد عند "+ex.knee.toFixed(2)+" فولت، وهو جهد ركبتك، مقابل جهد ركبة عينتك "+smp.Vk.toFixed(2)+" فولت، أي بنسبة خطأ "+ex.kneeErr.toFixed(1)+"٪. ومن ميل الفرع الحاد نفسه جاءت مقاومتك الديناميكية "+ex.rdEst.toFixed(1)+" أوم، مقابل قيمة عينتك "+smp.rd.toFixed(0)+" أوم، بنسبة خطأ "+ex.rdErr.toFixed(1)+"٪. الدرس العملي: تحت الركبة يكاد التيار ينعدم مهما رفعت الجهد، وفوقها تتحول زيادات جهد ضئيلة إلى قفزات تيار كبيرة، ولهذا لا يعمل الثنائي أبدًا من غير مقاومة حماية على التوالي تحدّ التيار."+(revN>0?" وصفوفك العكسية "+AR(revN)+" أثبتت الاتجاه الآخر من الخاصية: بالمفتاح في الوضع العكسي بقي التيار صفرًا عمليًا وظهر جهد المصدر كله تقريبًا عبر الثنائي، فالثنائي باب باتجاه واحد فعلًا.":""),
      "You drew the characteristic of diode sample "+sampleNames[b.ix||0]+" point by point from your own readings: you set the supply voltage by dragging its knob by hand on its 0.05 V grid, and read the diode voltage on the voltmeter and the current on the milliammeter at each setting, in fine steps below and around the knee and wider steps above it. The extraction drew the tangent to the steep branch from your points and it met the voltage axis at "+ex.knee.toFixed(2)+" V, which is your knee voltage, against the knee of your sample of "+smp.Vk.toFixed(2)+" V, a percentage error of "+ex.kneeErr.toFixed(1)+"%. And from the slope of that same steep branch came your dynamic resistance of "+ex.rdEst.toFixed(1)+" ohms, against the value of your sample of "+smp.rd.toFixed(0)+" ohms, a percentage error of "+ex.rdErr.toFixed(1)+"%. The practical lesson: below the knee the current is almost zero however much you raise the voltage, and above it, tiny increases in voltage turn into large leaps of current, which is why a diode is never operated without a protective resistor in series to limit the current."+(revN>0?" And your "+revN+" reverse rows proved the other direction of the characteristic: with the switch in the Reverse position the current stayed practically zero and nearly the whole supply voltage appeared across the diode, so the diode really is a one way door.":""));
    completeExp(session.exp,ex.score,explain);
    if(session._dio2Paint)session._dio2Paint();
  };
}
/* Register the batch 11 builders with the existing bench engine. */
/* Exp 18 bench registration lives in labs/exp18.v1.js (Lab System V2 module split). */
/* LAB_BENCH_BUILDERS[20] is registered by labs/exp20.v1.js on load (Magnetism Batch 1). */
LAB_BENCH_BUILDERS[29]=buildDioBench;
