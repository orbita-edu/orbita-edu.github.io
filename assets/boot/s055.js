
"use strict";
/* ============================================================
   PHASE 2, BATCH 9: Experiments 15, 16 and 50 as hands-on
   benches, plus ONE new instrument in the kit: the
   GALVANOMETER, a center-zero sensitive panel meter whose
   scale is in divisions (least count 1 division). Its data
   sheet joins INSTRUMENT_SHEETS, and the sheets of the
   reused instruments (voltmeter, ammeter, stopwatch) gain
   their new experiment links. Descriptors are merged into
   LAB_DEFS and builders into LAB_BENCH_BUILDERS below, so
   the existing routing picks them up with no other system
   change. True constants stay hidden until each bench's
   extraction panel, exactly as in the earlier benches.

   CALIBRATION (audited over the full generatable parameter
   space, perfect readings at the instruments' real
   granularity, worst case on every learner-visible
   comparison kept at or under 3.5 percent):
   Exp 15: the accepted constant K (divisions per turn at
   the reference speed) is drawn from 0.04 and 0.05 only,
   the turn counts are 100, 200 and 300, and the relative
   speeds are exactly 1, 2 and 3, so every peak deflection
   K x N x speed is a whole number of divisions (largest 45
   of the 50 division half scale). A perfect learner's three
   proportionality checks and the combined constant all come
   out exact: audited worst error 0.00 percent.
   Exp 16: the stated resistance is drawn from 10, 12 and
   15 kohm, the hidden time constant from 40, 48, 56 and 64
   experiment seconds (time scale 5, stated on the bench),
   the supply is a stated 12 V, and the voltmeter renders
   the true voltage at 0.1 V granularity. Over all 12
   generatable (R, tau) pairs and seven honest sampling
   strategies of 7 to 10 rows meeting the unlock conditions
   (first reading at or above 10 V, last at or below 3 V),
   the audited worst error of the extracted capacitance is
   1.09 percent.
   Exp 50: the hidden figure of merit is drawn from 1.25,
   2 and 2.5 microampere per division, and the stated source
   settings are 10 to 50 microampere in 10 microampere
   steps, so every stage 1 deflection is a whole number of
   divisions and the slope of I against divisions is exact:
   audited worst error 0.00 percent. In stage 2 the stated
   test current is 0.8 A and the stated test voltage is
   8 V, four fifths of the converted ranges, so with correct
   predictions both test deflections are exactly 40
   divisions and both reference meters render the test
   values exactly: audited worst difference 0.00 percent.
   ============================================================ */

/* ---------- New instrument: GALVANOMETER ----------
   A center-zero moving-coil panel meter: the scale runs
   from -50 to +50 divisions over a 270 degree arc, with
   minor ticks every 5 divisions and numbers every 25.
   Least count 1 division, stated on the instrument. The
   needle rests at the signed deflection d in divisions,
   already at 1 division granularity (fractional values
   appear only transiently during the Exp 15 kick
   animation). An optional peak marker (a small triangle
   at the rim) holds a past peak deflection readable after
   the needle has settled back to zero. Nothing else is
   highlighted: the learner reads the needle or the marker
   against the divisions by eye. */
Object.assign(LAB_INSTRUMENTS,{
  galvanometer(d,peak){
    const cx=180,cy=158,R=126;
    const clamp=v=>Math.max(-50,Math.min(50,v));
    const pt=(val,r)=>{const a=(-135+270*(clamp(val)+50)/100)*Math.PI/180;return [cx+r*Math.sin(a),cy-r*Math.cos(a)];};
    let ticks="";
    for(let v=-50;v<=50;v+=5){
      const maj=(v%25===0),mid=(v%10===0);
      const p1=pt(v,R-2),p2=pt(v,R-2-(maj?17:(mid?12:7)));
      ticks+=`<line class="${maj?"ins-tick-l":"ins-tick"}" x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}"/>`;
      if(maj){const pn=pt(v,R-42);ticks+=`<text class="ins-num" x="${pn[0].toFixed(1)}" y="${(pn[1]+4).toFixed(1)}" text-anchor="middle">${v}</text>`;}
    }
    let marker="";
    if(peak!=null&&isFinite(peak)){
      const pm=pt(peak,R+1),pl=pt(peak,R-24);
      const side=pt(peak,R+1);
      const a=(-135+270*(clamp(peak)+50)/100)*Math.PI/180;
      const txv=Math.cos(a),tyv=Math.sin(a);
      const bx=side[0],by=side[1];
      const pA=[bx-7*txv,by-7*tyv],pB=[bx+7*txv,by+7*tyv];
      marker=`<line x1="${pm[0].toFixed(1)}" y1="${pm[1].toFixed(1)}" x2="${pl[0].toFixed(1)}" y2="${pl[1].toFixed(1)}" stroke="var(--amber)" stroke-width="2" stroke-dasharray="3 3"/><polygon points="${pA[0].toFixed(1)},${pA[1].toFixed(1)} ${pB[0].toFixed(1)},${pB[1].toFixed(1)} ${pl[0].toFixed(1)},${pl[1].toFixed(1)}" style="fill:var(--amber)"/>`;
    }
    const nd=pt(d,R-28);
    const tailA=(-135+270*(clamp(d)+50)/100+180)*Math.PI/180;
    const tx=cx+20*Math.sin(tailA),ty=cy-20*Math.cos(tailA);
    return `<svg viewBox="0 0 360 322" role="img" aria-label="${T("جلفانومتر بصفر في المنتصف وتدريج أقسام وإبرة","A center-zero galvanometer with a division scale and a needle")}">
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
    ${marker}
    <text class="ins-unit" x="${cx}" y="${cy+54}" text-anchor="middle">div</text>
    <line x1="${tx.toFixed(1)}" y1="${ty.toFixed(1)}" x2="${cx}" y2="${cy}" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/>
    <line class="ins-needle" x1="${cx}" y1="${cy}" x2="${nd[0].toFixed(1)}" y2="${nd[1].toFixed(1)}"/>
    <circle class="ins-hub" cx="${cx}" cy="${cy}" r="7"/>
    <text class="ins-lc" x="180" y="314" text-anchor="middle">LC = 1 div</text>
  </svg>`;
  }
});

/* ---------- Exp 15 constants ----------
   Peak deflection in divisions: d = K x N x s, where N is
   the stated turn count, s the stated relative speed
   (slow 1, medium 2, fast 3) and K the bench's accepted
   constant in divisions per turn at the reference speed,
   hidden until the extraction. The sign follows the pole
   that enters the coil first. */
const LAB_IND={turns:[100,200,300],speeds:[1,2,3],Kset:[0.04,0.05]};

Object.assign(LAB_DEFS,{
  /* Experiment 15: ELECTROMAGNETIC INDUCTION. A coil is
     connected to the GALVANOMETER and a bar magnet passes
     through it. The learner chooses the entering pole, the
     speed of the pass (slow, medium, fast, as stated
     relative speeds 1, 2, 3) and the coil turns (stated
     counts), triggers the pass, and reads the peak
     deflection the needle kicks to, in divisions, from the
     peak marker the bench holds after the needle settles
     back. Rows store pole sign, turns, speed setting and
     peak divisions. The extraction checks the three
     proportionalities from the learner's own rows and the
     combined constant against the bench's accepted K. The
     coil reaches the galvanometer through a connector plug
     that starts out of its socket: no deflection and no
     recording until the learner taps it connected, and rows
     store the plug tag beside the pole, turns and speed. */
  15:{
    n:15,kind:"bench",
    formula:"\\varepsilon = -N\\,\\frac{\\Delta\\Phi}{\\Delta t}",
    init(session){
      session.bench={pole:"N",N:200,s:2,K:LAB_IND.Kset[ri(0,LAB_IND.Kset.length-1)],needle:0,peak:null,passing:false,passT0:0,magX:24,passKey:null,plugged:false};
    },
    instructions:{
      ar:{
        works:"حين يتغير التدفق المغناطيسي عبر ملف يتولد فيه تيار مستحث، وهذا هو الحث الكهرومغناطيسي. التدفق هو حاصل ضرب شدة المجال في مساحة الملف في عدد لفاته، فكلما زادت اللفات جمع الملف تدفقًا أكبر. وإذا مررت مغناطيسًا عبر الملف بسرعة أكبر تغير التدفق نفسه في زمن أقصر، فكانت القوة الدافعة المستحثة أكبر وكان التيار أكبر. أما إشارة التيار فتتحدد باتجاه تغير التدفق: إدخال القطب الشمالي يغيّر التدفق في اتجاه، وإدخال القطب الجنوبي يغيّره في الاتجاه المعاكس، فتنعكس إشارة التيار وينحرف مؤشر الجلفانومتر إلى الجهة الأخرى. الجلفانومتر هنا عدّاد بصفر في المنتصف: لا يقيس قيمة مطلقة بالميكروأمبير في هذه التجربة، بل يرسم التيار المستحث اللحظي كانحراف بالأقسام، وقمة الانحراف أثناء مرور المغناطيس هي قراءتك. ولأن الانحراف يتناسب مع عدد اللفات ومع سرعة المرور معًا، تستطيع من صفوفك أنت أن تتحقق من التناسبين وأن تستخرج ثابت المنصة: عدد الأقسام لكل لفة عند السرعة المرجعية، وهو ثابت يبقى مخفيًا عنك حتى لوحة الاستخراج.",
        moves:"على طاولة المعمل الغامقة منصة واحدة مرسومة بأجهزتها الحقيقية، وكل تحكم فيها بلمس الجهاز نفسه أو سحبه، فلا شرائح ولا خانات كتابة. المغناطيس القضيبي على عربة فوق سكة يعبر الملف من اليسار إلى اليمين، والقطب الذي يدخل أولًا تقلبه بلمس المغناطيس نفسه في المشهد: تتبادل نهايتاه مكانيهما ولونيهما، فالشمالي الداخل يعطي انحرافًا موجبًا إلى اليمين والجنوبي يعطي انحرافًا سالبًا إلى اليسار. وعلى لوحة تحكم القيادة أسفل يسار المشهد بكرتان دوّارتان: بكرة اللفات تختار بها عدد لفات الملف 100 أو 200 أو 300 لفة (المس اسم العدد المطلوب حول البكرة، أو المس البكرة نفسها للتقدم موضعًا، أو اسحبها بحركة دائرية)، وعدد لفات الملف المرسوم يتبع اختيارك، وبكرة السرعة تختار بها سرعة المرور: بطيئة بسرعة نسبية 1 أو متوسطة 2 أو سريعة 3. والجلفانومتر مرسوم في المشهد نفسه بتدريج العدة: صفر في المنتصف ومن −50 إلى +50 قسمًا، وأصغر تدريج فيه قسم واحد، ومداه واحد مقصود لأن دقته جزء من معايرة بوابات هذه التجربة. والملف لا يتصل بالجلفانومتر إلا بقابس توصيل على لوحة التحكم: يبدأ القابس خارج مقبسه مستقرًا على الطاولة فتكون الدائرة مفتوحة، ولا ينحرف المؤشر عندها مهما مررت المغناطيس، والتسجيل مرفوض في هذه الحالة. المس القابس أو مقبسه لتوصيله قبل أي مرور تريد تسجيله، والمسه مرة أخرى لفصله ورؤية الدائرة المفتوحة بنفسك. ثم اضغط زر «تمرير المغناطيس عبر الملف»: تعبر العربة بالمغناطيس عبر الملف، وتقفز إبرة الجلفانومتر إلى قمة ثم تتأرجح وتعود إلى الصفر، وتبقى علامة قمة صفراء مثبتة عند موضع القمة على التدريج فتقرؤها بهدوء. اضغط «تسجيل القراءة» فيلتقط الزر موضع العلامة بعينه، بإشارته وعدد أقسامه، في صف واحد. تغيير أي إعداد بعد المرور، ومنه فصل القابس أو توصيله، يمحو العلامة ويستلزم مرورًا جديدًا قبل التسجيل.",
        steps:[
          "المس قابس التوصيل أو مقبسه على لوحة التحكم لتوصيل الملف بالجلفانومتر: يبدأ القابس خارج مقبسه، ومن غير توصيله لا ينحرف المؤشر مهما مررت المغناطيس والتسجيل مرفوض، وكل صف في الجدول موسوم بحالة القابس التي سُجل فيها ولا يُقبل إلا صف موسوم موصول.",
          "المس المغناطيس في المشهد إن أردت قلب القطب الذي يدخل أولًا، واضبط بكرة اللفات وبكرة السرعة على لوحة التحكم على العدد والسرعة اللذين تريدهما.",
          "اضغط زر «تمرير المغناطيس عبر الملف» وراقب إبرة الجلفانومتر وهي تقفز ثم تعود إلى الصفر، وعلامة القمة الصفراء مثبتة عند القمة.",
          "اضغط «تسجيل القراءة»: يلتقط الزر موضع علامة القمة بعينه بإشارته، يمين الصفر موجبة ويساره سالبة.",
          "لأجل فحص تناسب اللفات: سجّل صفين بعددَي لفات مختلفين عند السرعة نفسها والقطب نفسه.",
          "لأجل فحص تناسب السرعة: سجّل ثلاثة صفوف بالسرعات الثلاث كلها عند عدد اللفات نفسه والقطب نفسه.",
          "لأجل فحص انعكاس الإشارة: سجّل صفين بالقطبين معًا عند عدد اللفات نفسه والسرعة نفسها، بلمس المغناطيس لقلبه بين المرورين.",
          "انزل إلى قسم الاستخراج: يعرض اتفاق الفحوص الثلاثة بالنسب المئوية من صفوفك أنت، وثابتك المستخرج من كل الصفوف مقابل الثابت المقبول للمنصة ونسبة خطئه، ثم اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ]},
      en:{
        works:"When the magnetic flux through a coil changes, an induced current flows in it: that is electromagnetic induction. The flux is the product of the field strength, the area of the coil and its number of turns, so more turns collect more flux. If you pass a magnet through the coil faster, the same flux changes in a shorter time, so the induced electromotive force is larger and the current is larger. The sign of the current is set by the direction of the flux change: pushing the north pole in changes the flux one way, pushing the south pole in changes it the opposite way, so the sign of the current reverses and the galvanometer needle kicks to the other side. The galvanometer here is a center-zero meter: in this experiment it does not measure an absolute value in microamperes, it draws the momentary induced current as a deflection in divisions, and the peak deflection during the pass is your reading. Because the deflection is proportional to the number of turns and to the speed of the pass together, your own rows let you verify both proportionalities and extract the constant of the bench: the divisions per turn at the reference speed, a constant that stays hidden from you until the extraction panel.",
        moves:"On the dark lab table stands one bench drawn as its real apparatus, and every control on it works by touching or dragging the device itself: there are no chips and no typing boxes. The bar magnet on its trolley crosses the coil from left to right over a rail, and the pole that enters first is flipped by tapping the magnet itself in the scene: its two ends exchange places and colours, so an entering north pole gives a positive deflection to the right and a south pole a negative deflection to the left. On the drive control panel at the bottom left of the scene are two rotary selector knobs: the turns knob chooses the number of turns of the coil, 100, 200 or 300 turns (tap the name of the count you want around the knob, or tap the knob itself to advance one detent, or drag it in a circle), and the winding count of the drawn coil follows your choice; the speed knob chooses the speed of the pass: slow at relative speed 1, medium at 2, or fast at 3. The galvanometer is drawn in the scene itself with the kit's scale: zero in the centre, from -50 to +50 divisions, its smallest division one whole division, and its single range is deliberate because its resolution is part of this experiment's audited gate calibration. The coil reaches the galvanometer only through a connector plug on the control panel: the plug starts out of its socket, resting on the table, so the circuit is open, the needle does not deflect however you pass the magnet, and recording is refused in that state. Tap the plug or its socket to connect it before any pass you want to record, and tap it again to disconnect it and see the open circuit yourself. Then press the «Pass the magnet through the coil» button: the trolley carries the magnet across the coil, the galvanometer needle kicks to a peak, swings and returns to zero, and an amber peak marker stays held at the position of the peak on the scale, so you read it in calm. Press «Record reading» and the button captures the position of the marker exactly as it is, with its sign and its number of divisions, in one row. Changing any setting after a pass, including disconnecting or connecting the plug, clears the marker and requires a fresh pass before recording.",
        steps:[
          "Tap the connector plug or its socket on the control panel to connect the coil to the galvanometer: the plug starts out of its socket, and without connecting it the needle never deflects however you pass the magnet and recording is refused. Every row in the table is tagged with the plug state it was recorded in, and only a row tagged Connected is accepted.",
          "Tap the magnet in the scene if you want to flip the pole that enters first, and set the turns knob and the speed knob on the control panel to the count and speed you want.",
          "Press the «Pass the magnet through the coil» button and watch the galvanometer needle kick and then return to zero, with the amber peak marker held at the peak.",
          "Press «Record reading»: the button captures the position of the peak marker exactly as it is, with its sign, right of zero positive and left of zero negative.",
          "For the turns proportionality check: record two rows with two different turn counts at the same speed and the same pole.",
          "For the speed proportionality check: record three rows with all three speeds at the same turn count and the same pole.",
          "For the sign reversal check: record two rows with both poles at the same turn count and the same speed, tapping the magnet to flip it between the two passes.",
          "Go down to the extraction section: it shows the percentage agreement of the three checks from your own rows, and your extracted constant from all the rows against the accepted constant of the bench and its percentage error. Then press the finish button to save your result."
        ]}
    }
  },

  /* Experiment 16: CAPACITOR CHARGE AND DISCHARGE. A
     capacitor charged from the stated fixed 12 V supply is
     discharged through the stated ceramic resistor (R drawn
     from 10, 12 and 15 kohm), and the learner follows the
     falling voltage on the digital voltmeter wired across
     it, recording rows that pair the scaled stopwatch's
     experiment time (time scale 5) with the displayed
     voltage. The session's time constant tau is drawn from
     40, 48, 56 and 64 experiment seconds and belongs to the
     first sample; the bench's tray builds samples 2 and 3
     from the other values of the same set, each sample
     keeping its own rows, graph and extraction. At least
     7 rows spanning 10 V down to 3 V unlock the graph of
     ln V against t, whose least squares slope is minus
     1/(RC): the extraction takes tau from the slope and
     the capacitance C = tau / R against the accepted value,
     and completing any one sample completes the experiment. */
  16:{
    n:16,kind:"bench",
    formula:"V = V_0\\,e^{-t/(RC)} \\qquad \\ln V = \\ln V_0 - \\frac{t}{RC}",
    model:{V0:12,timeScale:5},
    init(session){
      session.bench={R:[10000,12000,15000][ri(0,2)],tau:[40,48,56,64][ri(0,3)],dispV:12};
    },
    instructions:{
      ar:{
        aim:"تفرّغ مكثفًا مشحونًا إلى جهد المصدر المعلن 12 فولت عبر مقاومة التفريغ المعلنة، وتقرأ جهده على الفولتميتر الرقمي في لحظات تختارها بكثافة في بداية التفريغ، كل قراءة مقترنة بزمن التجربة على ساعة الإيقاف. ترسم اللوغاريتم الطبيعي للجهد ln V مقابل الزمن t وتستخرج الثابت الزمني τ من ميل الخط، ولأن المقاومة معلنة وثابتة فقسمة τ عليها تعطيك سعة المكثف C نفسها، فتقارنها بالسعة المقبولة التي تُكشف عند الاستخراج. على الصينية ثلاث عينات مكثف بسعات مخفية، وإكمال أي عينة واحدة يحقق هدف التجربة.",
        works:"المكثف جهاز يخزن شحنة كهربائية على لوحين متقابلين: تشحنه من مصدر حتى يصل جهده إلى جهد المصدر، ثم تفصله عن المصدر وتوصّله عبر مقاومة، فتندفع الشحنة المخزونة عبر المقاومة ويفرغ المكثف تدريجيًا. التفريغ ليس خطيًا: في البداية يكون الجهد مرتفعًا فيكون تيار التفريغ كبيرًا فيهبط الجهد بسرعة، وكلما هبط الجهد صغُر التيار فتباطأ الهبوط أكثر، فيتبع الجهد منحنى أسيًا يهبط بسرعة في أوله ثم يتباطأ باستمرار وهو يقترب من الصفر. والرقم الذي يحكم سرعة هذا المنحنى كله هو الثابت الزمني tau، وهو حاصل ضرب المقاومة في السعة RC، وهو الزمن الذي يهبط فيه الجهد إلى نحو 37 بالمئة من قيمته الابتدائية. والمقاومة في هذه التجربة معلنة وثابتة، فقياس الثابت الزمني هو في الحقيقة قياس للسعة نفسها. والخطوة الرياضية التي تجعل القياس ممكنًا هي اللوغاريتم: بأخذ اللوغاريتم الطبيعي للجهد يتحول المنحنى الأسي إلى خط مستقيم ميله يساوي سالب واحد على RC، فتقيس الميل من صفوفك أنت، وتستخرج منه الثابت الزمني، ثم تقسمه على المقاومة المعلنة فتحصل على سعة المكثف الذي كان مجهولًا.",
        moves:"على طاولة المعمل الغامقة منصة واحدة مرسومة بأجهزتها الحقيقية، وكل تحكم فيها بلمس الجهاز نفسه في المشهد، فلا خانات كتابة في هذه المنصة إطلاقًا. أسفل يسار المشهد مصدر تيار مستمر ثابت الخرج، شاشته الرقمية تعرض 12.0 فولت، وهو الذي يشحن المكثف إلى جهد المصدر المعلن. وعلى لوحة التركيب يمين المشهد ذراع تحويل حقيقية بموضعين مكتوب فوقهما CHARGE وDISCHARGE: شفرتها تدور بين عمودَي التلامس، وتقلبها بلمس لوحة الذراع في المشهد، فعلى وضع الشحن يتصل المكثف بالمصدر، وعلى وضع التفريغ يتصل عبر المقاومة. والمقاومة جسم خزفي عليه حلقات ملونة، وقيمتها المعلنة مكتوبة فوقها على اللوحة ومكررة أعلى المنصة بالكيلو أوم. وعينة المكثف المركبة علبة أسطوانية كبيرة بجانب المقاومة مرسوم عليها C = ؟، لأن سعتها هي المجهول الذي تقيسه وتبقى مخفية حتى الاستخراج. والفولتميتر الرقمي أسفل يمين المشهد موصول بسلكيه عبر المكثف مباشرة، وشاشته تعرض جهد المكثف لحظة بلحظة بدقة 0.1 فولت، وهي الدقة نفسها التي يلتقط بها زر التسجيل قراءاتك. وعلى الصينية أعلى يسار المشهد ثلاث عينات مكثف مرقمة، والمركبة منها موسومة بأنها مركّبة الآن، والمس أي عينة أخرى لتركيبها مكانها. وساعة إيقاف العدة أسفل المشهد تعرض زمن التجربة لا الزمن الحقيقي، بمقياس الزمن المعلن أعلى المنصة. وزر «تسجيل الصف» لا يطلب منك كتابة أي رقم: يلتقط في لحظة ضغطه زمن الساعة والجهد المعروض على الفولتميتر معًا. والمنصة تبدأ والذراع على وضع الشحن والمكثف مشحون بالكامل إلى جهد المصدر.",
        steps:[
          "لاحظ أجهزة المنصة قبل أن تبدأ: مصدر التيار المستمر الثابت أسفل يسار المشهد جهده المعلن 12 فولت وشاشته الرقمية تعرض 12.0 فولت، ولوحة التركيب على اليمين تحمل ذراع التحويل ومقاومة التفريغ الخزفية المعلنة قيمتها أعلى المنصة وعينة المكثف المركبة المرسوم عليها C = ؟، والفولتميتر الرقمي أسفل يمين المشهد موصول عبر المكثف ويعرض جهده بدقة 0.1 فولت، وساعة إيقاف العدة أسفل المشهد تعرض زمن التجربة بمقياس الزمن المعلن: كل ثانية حقيقية تساوي 5 ثوانٍ من زمن التجربة.",
          "المنصة تبدأ والذراع على وضع الشحن CHARGE والمكثف مشحون بالكامل إلى جهد المصدر: المس لوحة ذراع التحويل في المشهد لقلب الذراع إلى وضع التفريغ DISCHARGE، فينفصل المكثف عن المصدر ويتصل عبر مقاومة التفريغ.",
          "اضغط زر «بدء التفريغ»: يبدأ التفريغ وتعمل ساعة الإيقاف معًا، وراقب جهد المكثف وهو يهبط على شاشة الفولتميتر، سريعًا في البداية ثم أبطأ فأبطأ.",
          "في لحظة تختارها اضغط زر «تسجيل الصف»: يلتقط الزر زمن الساعة الحالي والجهد المعروض على الفولتميتر بعينه في صف واحد مع لوغاريتمه الطبيعي، فلا تكتب أي رقم بيدك، وكثّف قراءاتك في بداية التفريغ حيث يتغير الجهد بسرعة.",
          "واصل التسجيل وأنت تنزل بالجهد حتى تسجل 7 صفوف على الأقل، تبدأ من جهد 10 فولت فأعلى وتنزل حتى 3 فولت فأقل، فعندها يفتح قسم الرسم والاستخراج. ولاحظ أن التسجيل يُرفض إذا كان الجهد المعروض 0.6 فولت أو أقل، لأن خطوة عرض واحدة عند هذا الصغر تبتلع لوغاريتم الجهد.",
          "انتبه لبوابتي الذراع: التوقيت والتسجيل لا يعملان إلا والذراع على وضع التفريغ، فعلى وضع الشحن المكثف موصول بالمصدر ولا يوجد تفريغ يُقاس. وإذا قلبت الذراع إلى الشحن في منتصف تشغيل بدأت دورة شحن جديدة: تتصفر ساعة الإيقاف وتُمسح صفوف ذلك التشغيل، لأن المكثف المعاد شحنه يبدأ تفريغًا جديدًا، فأكمل تفريغك قبل أن تشحن من جديد.",
          "على الصينية أعلى يسار المشهد ثلاث عينات مكثف مرقمة بسعات مختلفة مخفية: المس أي عينة لتركيبها مكان المركبة، ولكل عينة صفوفها ورسمها واستخراجها المحفوظة كما هي عند التبديل، وإكمال عينة واحدة يكمل التجربة.",
          "انزل إلى قسم الرسم والاستخراج: ترسم المنصة من صفوفك اللوغاريتم الطبيعي للجهد ln V مقابل الزمن t مع خط أفضل مطابقة، وميل هذا الخط يساوي سالب واحد على RC، فمنه يأتي الثابت الزمني tau بسالب مقلوب الميل، ثم سعتك المستخرجة C بتقسيم الثابت الزمني على المقاومة المعلنة. قارنها بالسعة المقبولة للعينة ونسبة خطئك، ثم اضغط زر إنهاء التجربة لحفظ نتيجتك."
        ]},
      en:{
        aim:"Discharge a capacitor charged to the stated supply voltage of 12 V through the stated discharge resistor, and read its voltage on the digital voltmeter at moments you choose, densely at the start of the discharge, each reading paired with the experiment time on the stopwatch. Plot the natural logarithm of the voltage, ln V, against the time t and extract the time constant τ from the slope of the line; because the resistance is stated and fixed, dividing τ by it gives you the capacitance C itself, which you compare with the accepted capacitance revealed at extraction. Three capacitor samples of hidden capacitance stand on the tray, and completing any one sample satisfies the goal of the experiment.",
        works:"A capacitor stores electric charge on two facing plates: you charge it from a supply until its voltage reaches the supply voltage, then you disconnect it from the supply and connect it across a resistor, and the stored charge flows out through the resistor and the capacitor discharges gradually. The discharge is not linear: at the start the voltage is high, so the discharge current is large and the voltage falls quickly; as the voltage falls, the current shrinks and the fall slows further, so the voltage follows an exponential curve, dropping fast at first and then ever more slowly as it approaches zero. The number that governs the speed of the whole curve is the time constant tau, the product of the resistance and the capacitance, RC: it is the time in which the voltage falls to about 37 percent of its starting value. In this experiment the resistance is stated and fixed, so measuring the time constant is in fact a measurement of the capacitance itself. The mathematical step that makes the measurement possible is the logarithm: taking the natural logarithm of the voltage turns the exponential curve into a straight line whose slope equals minus one over RC, so you measure the slope from your own rows, extract the time constant from it, and divide it by the stated resistance to obtain the capacitance of the capacitor that was unknown.",
        moves:"On the dark lab table stands one bench drawn as its real apparatus, and every control on it works by touching the device itself in the scene: there are no typing boxes anywhere on this bench. At the bottom left of the scene is a DC supply with a fixed output: its digital display shows 12.0 V, and it is what charges the capacitor to the stated supply voltage. On the mounting board at the right of the scene sits a real two position changeover lever, with CHARGE and DISCHARGE written above its two contact posts: its blade swings between the posts, and you flip it by tapping the lever plate in the scene; on CHARGE the capacitor is connected to the supply, and on DISCHARGE it is connected across the resistor. The resistor is a ceramic body with coloured bands, its stated value written above it on the board and repeated above the bench in kohms. The fitted capacitor sample is a large cylindrical can beside the resistor, marked C = ?, because its capacitance is the unknown you are measuring, and it stays hidden until the extraction. The digital voltmeter at the bottom right of the scene is wired with its two leads directly across the capacitor, and its display shows the capacitor voltage moment by moment at 0.1 V resolution, the same resolution at which the record button captures your readings. On the tray at the top left of the scene sit three numbered capacitor samples, the fitted one marked as fitted now: tap any other sample to fit it in its place. The kit stopwatch below the scene displays experiment time, not real time, on the time scale stated above the bench. And the «Record row» button asks you to type no number at all: at the moment you press it, it captures the stopwatch time and the voltage shown on the voltmeter together. The bench starts with the lever on CHARGE and the capacitor fully charged to the supply voltage.",
        steps:[
          "Note the apparatus of the bench before you start: the fixed DC supply at the bottom left of the scene has a stated voltage of 12 V and its digital display shows 12.0 V; the mounting board on the right carries the changeover lever, the ceramic discharge resistor whose stated value is written above the bench, and the fitted capacitor sample marked C = ?; the digital voltmeter at the bottom right of the scene is connected across the capacitor and shows its voltage at 0.1 V resolution; and the kit stopwatch below the scene displays experiment time on the stated time scale: one real second equals 5 experiment seconds.",
          "The bench starts with the lever on CHARGE and the capacitor fully charged to the supply voltage: tap the changeover lever plate in the scene to flip the lever to DISCHARGE, and the capacitor is disconnected from the supply and connected across the discharge resistor.",
          "Press the «Start the discharge» button: the discharge and the stopwatch start together, and watch the capacitor voltage fall on the voltmeter's display, fast at first and then slower and slower.",
          "At a moment you choose, press the «Record row» button: it captures the current stopwatch time and the voltage shown on the voltmeter exactly as they are, in one row together with its natural logarithm, so you type no number by hand. Keep your readings dense at the start of the discharge, where the voltage changes fastest.",
          "Keep recording as the voltage falls until you have at least 7 rows, starting from a voltage of 10 V or more and going down to 3 V or less, and the graph and extraction section opens. Note that recording is refused when the displayed voltage is 0.6 V or less, because at that small size a single display step swallows the logarithm of the voltage.",
          "Mind the two gates of the lever: timing and recording work only with the lever on DISCHARGE, because on CHARGE the capacitor is connected to the supply and there is no discharge to measure. And if you flip the lever to CHARGE in the middle of a run, a new charge cycle begins: the stopwatch resets and that run's rows are cleared, because a recharged capacitor begins a fresh discharge, so finish your discharge before you charge again.",
          "On the tray at the top left of the scene sit three numbered capacitor samples with different hidden capacitances: tap any sample to fit it in place of the fitted one. Each sample keeps its own rows, graph and extraction exactly as they are when you switch, and completing any one sample completes the experiment.",
          "Go down to the graph and extraction section: from your rows the bench plots the natural logarithm of the voltage, ln V, against time t, with a best fit line. The slope of this line equals minus one over RC, so the time constant tau comes from it as minus the reciprocal of the slope, and then your extracted capacitance C comes from dividing the time constant by the stated resistance. Compare it with the accepted capacitance of the sample and your percentage error, then press the finish button to save your result."
        ]}
    }
  },

  /* Experiment 50: THE GALVANOMETER ITSELF. Stage 1:
     known currents from stated microampere source settings
     pass through the GALVANOMETER and the learner reads
     the deflections in divisions; the slope of their graph
     of I against divisions is their measured figure of
     merit (current per division). Stage 2: from their
     figure of merit the learner predicts the shunt that
     turns the galvanometer (stated coil resistance) into
     an ammeter of a stated range of 1 A, and the multiplier
     that turns it into a voltmeter of a stated range of
     10 V. The bench fits their predicted resistances and
     tests the converted meters at a stated test current of
     0.8 A and a stated test voltage of 8 V, read on the kit
     AMMETER and VOLTMETER, and the extraction compares the
     converted meters' readings with the reference meters. */
  50:{
    n:50,kind:"bench",
    formula:"I = k\\,d",
    init(session){
      const ks=[1.25,2,2.5],pool=ks.slice(),S=[];
      while(S.length<3&&pool.length)S.push(pool.splice(ri(0,pool.length-1),1)[0]);
      session.bench={kFig:S[0],samples:S,sampleIx:0,srcI:30,Rg:100,power:false,rev:false};
    },
    instructions:{
      ar:{
        aim:"قياس معامل جدارة جلفانومتر ذي ملف متحرك وصفر في المنتصف من قراءاتك أنت، ثم حساب الشنت والمضاعف اللذين يحوّلانه إلى أميتر مداه 1 أمبير وفولتميتر مداه 10 فولت، واختبار عدّاديك المحوّلين ضد أميتر وفولتميتر العدة المرجعيين.",
        idea:"الجلفانومتر ملف صغير يدور في مجال مغناطيسي حين يمر فيه تيار، فينحرف مؤشره بمقدار يتناسب مع التيار. وثابت التناسب هذا هو معامل الجدارة: التيار اللازم لانحراف قسم واحد، ويُقاس بالميكروأمبير لكل قسم. وهو لا يُعرف من شكل الجهاز، بل يُقاس: تمرّر تيارات معلومة وتقرأ انحرافاتها، فرسم التيار I مقابل الانحراف d خط مستقيم ميله هو معامل الجدارة نفسه. وبمعرفة معامل الجدارة والتيار اللازم للانحراف الكامل (50 قسمًا) تتحول الأداة الحساسة إلى عدّاد عملي: فإذا أردت قياس تيارات أكبر بكثير من تيار الانحراف الكامل وصّلت مقاومة صغيرة جدًا على التوازي مع الملف تسمى الشنت، فيمر فيها فائض التيار ولا يصل إلى الملف إلا الكسر المصمم له، وهذا هو الأميتر. وإذا أردت قياس جهود وصّلت مقاومة كبيرة على التوالي مع الملف تسمى المضاعف، فتأخذ هي معظم الجهد ولا يصل إلى الملف إلا تيار يتناسب مع الجهد الكلي، وهذا هو الفولتميتر. في هذه المنصة تقيس معامل الجدارة بنفسك في المرحلة الأولى، ثم تحسب قيمتي الشنت والمضاعف من قياسك أنت في المرحلة الثانية، وتختبر المنصة عدّاديك المحوّلين ضد الأميتر والفولتميتر المرجعيين.",
        steps:["المرحلة الأولى: على صينية العينات ثلاث عينات جلفانومتر مرقّمة بمعاملات جدارة مختلفة مخفية: المس أي عينة لتركيبها (لكل عينة جدولها ورسمها ومرحلتها الثانية المحفوظة عند التبديل، وإكمال عينة واحدة يحقق الهدف). شغّل الطاقة من مفتاح الطاقة على جهاز المصدر، ثم اختر إعداد المصدر الأول ببكرة الاختيار على المصدر نفسه (اسحبها بحركة دائرية أو المسها للتقدم موضعًا) واقرأ قيمته على شاشته، واقرأ انحراف الجلفانومتر على تدريجه، ثم اضغط «تسجيل القراءة» فيلتقط الانحراف المعروض بعينه.", "جرّب مفتاح العكس (الكوميوتيتور): المس لوحته فيدور جسَره إلى القطر الآخر فينعكس التيار في الملف وينحرف المؤشر إلى الجانب الآخر من الصفر بالمقدار نفسه. سجّل صفوفك بمقدار الانحراف (عدد الأقسام) في الوضعين، فكل صف يُوسم بوضع المفتاح الذي قِيس فيه: أمامي أو عكسي.", "كرر القياس عند إعدادات المصدر المختلفة حتى تسجل أربعة صفوف على الأقل بأربعة تيارات مختلفة.", "انزل إلى رسم المرحلة الأولى: التيار I مقابل الانحراف d، واقرأ الميل: هو معامل جدارتك المقاس بالميكروأمبير لكل قسم.", "المرحلة الثانية: لاحظ مقاومة الملف المعلنة 100 أوم، واحسب تيار الانحراف الكامل من معامل جدارتك: 50 قسمًا في معامل الجدارة.", "احسب الشنت اللازم لأميتر مداه 1 أمبير من العلاقة: الشنت يساوي تيار الانحراف الكامل في مقاومة الملف، مقسومًا على مدى الأميتر ناقص تيار الانحراف الكامل، ثم اضبط قيمتك المحسوبة على عجلات صندوق الشنت العشري في المشهد: المس العجلة لتدويرها خطوة أو اسحبها بحركة دائرية لضبط الرقم مباشرة.", "احسب المضاعف اللازم لفولتميتر مداه 10 فولت من العلاقة: المضاعف يساوي مدى الفولتميتر مقسومًا على تيار الانحراف الكامل، ناقص مقاومة الملف، ثم اضبط قيمتك المحسوبة على عجلات صندوق المضاعف العشري بالطريقة نفسها.", "اضغط زر «تركيب القيمتين على العدّادين»: يُركَّب الصندوقان على الجلفانومتر وتظهر انحرافات الاختبارين على عدّاديك المحوّلين وقراءتا عدّادي العدة على شاشتيهما. التقط قراءة اختبار التيار بزرّها وقراءة اختبار الجهد بزرّها: كل زر يلتقط الانحراف المعروض وقراءة عدّاد العدة المعروضة بعينهما.", "اضغط زر مقارنة العدّادين المحوّلين: تحسب المنصة قراءة عدّادك المحوّل من انحرافك ومداه المعلن، وتقارنها بقراءة العدّاد المرجعي ونسبة الفرق، وتعرض معامل الجدارة المقبول وقيمتي الشنت والمضاعف الصحيحتين، ثم اضغط زر إنهاء التجربة لحفظ نتيجتك."],
        extract:"ترسم المنصة قراءاتك أنت في المرحلة الأولى: التيار I مقابل الانحراف d، وتمرّ بها خط أفضل مطابقة وتُظهر معادلته بأرقامه، فميله هو معامل جدارتك المقاس بالميكروأمبير لكل قسم، ومنه تيار الانحراف الكامل = 50 قسمًا × معامل الجدارة. وفي المرحلة الثانية تحسب المنصة قراءة كل عدّاد محوّل من انحرافك المسجل ومداه المعلن بخطوة حساب ظاهرة الأرقام: قراءة الأميتر المحوّل = (الانحراف ÷ 50) × 1 أمبير، وقراءة الفولتميتر المحوّل = (الانحراف ÷ 50) × 10 فولت، وتقارن كلًّا منهما بقراءة عدّاد العدة التي سجلتها عند الاختبار نفسه مع نسبة الفرق، ثم تعرض معامل الجدارة المقبول وقيمتي الشنت والمضاعف الصحيحتين ونسبة خطأ معامل جدارتك.",
        watch:"أخطاء شائعة: قراءة الانحراف بكسور من القسم والتدريج أصغر قسم فيه قسم كامل: تُقرَّب كل قراءة عند تسجيلها إلى أقرب قسم (وفي الاختبارين إلى أصغر تدريج لعدّاد العدة)، فما يظهر في الجدول هو ما يُخزن وهو ما يُحسَب منه. وتغيير إعداد المصدر قبل استقرار الإبرة. وفي وضع العكس ينحرف المؤشر يسار الصفر: سجّل مقدار الانحراف بعدد الأقسام ودَع وسم الصف يبيّن الوضع. وانتبه لوحدات تيار الانحراف الكامل في حساب الشنت: الشنت الصحيح صغير جدًا (بضعة أجزاء من ألف الأوم) والمضاعف الصحيح كبير (عشرات آلاف الأوم)، فإذا جاءت قيمتاك متقاربتين فراجع التحويل بين الميكروأمبير والأمبير. وإذا كانت الطاقة مطفأة بقيت الإبرة عند الصفر وتوقف التسجيل حتى تشغّلها."
      },
      en:{
        aim:"To measure the figure of merit of a centre-zero moving-coil galvanometer from your own readings, then calculate the shunt and the multiplier that convert it into an ammeter of range 1 A and a voltmeter of range 10 V, and test your converted meters against the reference kit ammeter and voltmeter.",
        idea:"A galvanometer is a small coil that turns in a magnetic field when a current passes through it, so its needle deflects in proportion to the current. The constant of that proportionality is the figure of merit: the current needed for a deflection of one division, measured in microamperes per division. It cannot be known from the look of the instrument; it is measured: you pass known currents and read their deflections, and a graph of the current I against the deflection d is a straight line whose slope is the figure of merit itself. Knowing the figure of merit, and with it the current for full scale deflection (50 divisions), the sensitive instrument becomes a practical meter: to measure currents far larger than the full scale current, you connect a very small resistance in parallel with the coil, called the shunt, so the excess current passes through it and only the designed fraction reaches the coil, and that is an ammeter. To measure voltages, you connect a large resistance in series with the coil, called the multiplier, so it takes most of the voltage and only a current proportional to the total voltage reaches the coil, and that is a voltmeter. On this bench you measure the figure of merit yourself in stage 1, then calculate the shunt and the multiplier from your own measurement in stage 2, and the bench tests your converted meters against the reference ammeter and voltmeter.",
        steps:["Stage 1: on the samples tray there are three numbered galvanometer samples with different hidden figures of merit: tap one to fit it (each sample keeps its own table, graph and stage 2 when you switch, and completing one sample meets the goal). Switch the power on with the rocker on the source unit, then choose the first source setting with the source unit's own selector knob (drag it in a circle, or tap to advance one detent) and read its value on the unit's LCD, read the galvanometer deflection on its scale, then press «Record reading»: it captures the displayed deflection itself.", "Try the reversing switch (commutator): tap its panel and its bridge swings to the other diagonal, the current in the coil reverses, and the needle deflects to the other side of zero by the same amount. Record your rows by the magnitude of the deflection (the number of divisions) in both positions: every row is tagged with the switch position it was measured in, Forward or Reverse.", "Repeat the measurement at the different source settings until you have recorded at least four rows at four different currents.", "Go down to the stage 1 graph: current I against deflection d, and read the slope: it is your measured figure of merit in microamperes per division.", "Stage 2: note the stated coil resistance of 100 ohms, and work out the full scale current from your figure of merit: 50 divisions times the figure of merit.", "Work out the shunt needed for an ammeter of range 1 A from the relation: the shunt equals the full scale current times the coil resistance, divided by the ammeter range minus the full scale current, then set your calculated value on the dials of the shunt decade box in the scene: tap a dial to step it, or drag it in a circle to set the digit directly.", "Work out the multiplier needed for a voltmeter of range 10 V from the relation: the multiplier equals the voltmeter range divided by the full scale current, minus the coil resistance, then set your calculated value on the dials of the multiplier decade box the same way.", "Press the «Fit the shunt and multiplier and test the meters» button: the two boxes are fitted to the galvanometer and the two test deflections appear on your converted meters, with the kit meters' readings on their own displays. Capture the current test with its button and the voltage test with its button: each captures the displayed deflection and the displayed kit reading exactly.", "Press the «Compare the converted meters with the references» button: the bench works out the reading of your converted meter from your deflection and its stated range, compares it with the reference meter reading and the percentage difference, and shows the accepted figure of merit and the correct shunt and multiplier values. Then press the finish button to save your result."],
        extract:"In stage 1 the bench plots your own readings, current I against deflection d, passes the best fit line through them and shows its equation with its numbers: its slope is your measured figure of merit in microamperes per division, and from it the full scale current = 50 divisions × the figure of merit. In stage 2 the bench works out the reading of each converted meter from your recorded deflection and its stated range with the computation step shown with its numbers: the converted ammeter reading = (deflection ÷ 50) × 1 A, and the converted voltmeter reading = (deflection ÷ 50) × 10 V, compares each with the kit meter reading you recorded at the same test together with the percentage difference, and then shows the accepted figure of merit, the correct shunt and multiplier values, and the percentage error of your figure of merit.",
        watch:"Common mistakes: reading the deflection in fractions of a division when the smallest division of the scale is one whole division: every reading is rounded once, when it is recorded, to the nearest division (and in the two tests to the least count of the kit meter), so what appears in the table is what is stored and what is scored from. Changing the source setting before the needle settles. In the Reverse position the needle deflects to the left of zero: record the magnitude of the deflection in divisions and let the row tag show the position. Watch the units of the full scale current in the shunt calculation: the correct shunt is very small (a few thousandths of an ohm) and the correct multiplier is large (tens of thousands of ohms), so if your two values come out close together, recheck the conversion between microamperes and amperes. With the power off the needle stays at zero and recording is paused until you switch it on."
      }
    }
  }
});

/* ============================================================
   Exp 15: ELECTROMAGNETIC INDUCTION, REBUILT TO THE EXP 11
   STANDARD (the ohm2 flagship pattern, applied to this
   bench's own apparatus). One SVG scene on the same dark
   lab table: a bar magnet on its trolley over a rail,
   crossing a coil on its former; the GALVANOMETER drawn in
   the scene itself, keeping the kit instrument's shipped
   centre-zero reading geometry exactly (a 270 degree arc
   from -50 to +50 divisions, ticks every 5 divisions,
   numbers every 25, least count 1 division, the amber peak
   marker at the rim); and a drive control panel carrying
   two rotary selector knobs (turns and pass speed) and the
   coil's connector plug and socket.
   SINGLE SOURCE OF TRUTH: the peak of a connected pass is
   the shipped model, K x N x s signed by the entering pole,
   computed once at full precision; the needle animation is
   the shipped bump and wiggle, re-centred on the new scene's
   coil position, and the held marker sits exactly on that
   peak at the instrument's 1 division granularity. The
   Record button captures the held marker itself, so a
   perfect learner's rows are bit-identical to the shipped
   bench's (every generatable peak is a whole number of
   divisions: the shipped exhaustive audit stands).
   GENERATOR, GATES AND SCORING UNCHANGED: K is drawn from
   LAB_IND.Kset, the turns from LAB_IND.turns and the speeds
   from LAB_IND.speeds; recording still requires a completed
   pass at the current settings with the plug connected; the
   three checks and the extracted constant in paintIndData
   are the shipped ones, untouched.
   SAMPLES RULE: this bench has no measured sample by
   nature. What is measured is the bench constant K of the
   magnet and galvanometer pair itself, exactly as Exp 13
   measures the Earth's field and Exp 76 the electrochemical
   equivalent of copper; and its audited generator offers
   only the two values 0.04 and 0.05, so three distinct
   samples cannot be drawn from the same generator range
   without changing the generator, which this rebuild does
   not do. The coil turns (100, 200, 300) are stated learner
   settings, not hidden samples.
   METER RANGE: the galvanometer's single range is
   deliberate (the Exp 12 exception): its 1 division least
   count is part of this bench's audited gate calibration,
   and the largest generatable peak is 45 of its 50 division
   half scale, so no overload state exists.
   DIRECT MANIPULATION ONLY: handlers live on the persistent
   SVG root and hit-test through the letterbox-aware svgPt
   (meet scale plus centred offsets); taps apply at
   pointerdown itself, and drag state is cleaned on
   that pointer's pointerup and pointercancel (pointerId tracked).
   ============================================================ */
function paintIndData(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const wrap=stage.querySelector("#indData");if(!wrap)return;
  const b=session.bench,rows=session.rows;
  if(!rows.length){wrap.innerHTML="";return;}
  const poleName=p=>p==="N"?T("شمالي","North"):T("جنوبي","South");
  const speedName=s=>s===1?T("بطيئة (1)","Slow (1)"):(s===2?T("متوسطة (2)","Medium (2)"):T("سريعة (3)","Fast (3)"));
  const head=`<th>${T("القطب الداخل","Entering pole")}</th><th>${T("اللفات N","Turns N")}</th><th>${T("السرعة النسبية","Relative speed")}</th><th>${T("قمة الانحراف (قسم)","Peak deflection (div)")}</th><th>${T("القابس","Plug")}</th><th></th>`;
  const body=rows.map((r,i)=>`<tr><td>${poleName(r.pole)}</td><td dir="ltr">${r.N}</td><td>${speedName(r.s)}</td><td dir="ltr">${(+r.d).toFixed(0)}</td><td>${r.plug==="out"?T("خارج","Out"):T("موصول","Connected")}</td><td><button class="btn ghost sm" data-i="${i}" aria-label="${T("حذف الصف","Delete row")}">${T("حذف","Delete")}</button></td></tr>`).join("");
  let html=`<h3 style="margin-top:14px">${T("جدول القراءات","Readings table")}</h3>
   <table class="tt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
   <h3 style="margin-top:14px">${T("الفحوص والاستخراج","Checks and extraction")}</h3>`;
  /* The three checks, each located inside the learner's own rows. */
  let turnsPair=null,speedTriple=null,signPair=null;
  rows.forEach(r1=>{rows.forEach(r2=>{
    if(r1.pole===r2.pole&&r1.s===r2.s&&r2.N>r1.N){if(!turnsPair||(r2.N/r1.N)>(turnsPair[1].N/turnsPair[0].N))turnsPair=[r1,r2];}
    if(r1.N===r2.N&&r1.s===r2.s&&r1.pole!==r2.pole)signPair=[r1,r2];
  });});
  const byNS={};
  rows.forEach(r=>{const k=r.pole+"|"+r.N;(byNS[k]=byNS[k]||{})[r.s]=r;});
  Object.keys(byNS).forEach(k=>{const g=byNS[k];if(g[1]&&g[2]&&g[3])speedTriple=[g[1],g[2],g[3]];});
  const missing=[];
  if(!turnsPair)missing.push(T("صفان بعددَي لفات مختلفين عند السرعة والقطب نفسيهما","two rows with different turn counts at the same speed and pole"));
  if(!speedTriple)missing.push(T("ثلاثة صفوف بالسرعات الثلاث عند عدد اللفات والقطب نفسيهما","three rows at all three speeds at the same turn count and pole"));
  if(!signPair)missing.push(T("صفان بالقطبين معًا عند عدد اللفات والسرعة نفسيهما","two rows with both poles at the same turn count and speed"));
  if(missing.length){
    html+=`<p class="small" style="margin:0">${T("لفتح الاستخراج أكمل الفحوص الثلاثة من صفوفك. ينقصك: ","To unlock the extraction, complete the three checks from your rows. Still missing: ")}${missing.join(T("؛ ","; "))}.</p>`;
    wrap.innerHTML=html;
  }else{
    const tExp=turnsPair[1].N/turnsPair[0].N,tMeas=Math.abs(turnsPair[1].d)/Math.abs(turnsPair[0].d);
    const turnsErr=Math.abs(tMeas-tExp)/tExp*100;
    const s1=Math.abs(speedTriple[0].d);
    const spE1=Math.abs(Math.abs(speedTriple[1].d)/s1-2)/2*100,spE2=Math.abs(Math.abs(speedTriple[2].d)/s1-3)/3*100;
    const speedErr=(spE1+spE2)/2;
    const dPos=signPair[0].pole==="N"?Math.abs(signPair[0].d):Math.abs(signPair[1].d);
    const dNeg=signPair[0].pole==="S"?Math.abs(signPair[0].d):Math.abs(signPair[1].d);
    const signErr=Math.abs(dPos-dNeg)/((dPos+dNeg)/2)*100;
    const Kest=rows.reduce((a,r)=>a+Math.abs(r.d)/(r.N*r.s),0)/rows.length;
    const KErr=Math.abs(Kest-b.K)/b.K*100;
    const meanErr=(turnsErr+speedErr+signErr+KErr)/4;
    const score=Math.max(0,Math.min(100,Math.round(100-meanErr)));
    const agree=e=>Math.max(0,100-e).toFixed(1)+"%";
    html+=`
   <div class="lab-extract">
     <div class="lab-xrow"><span>${T("فحص تناسب اللفات: الانحراف عند ","Turns check: deflection at ")}<span dir="ltr">${turnsPair[1].N}</span>${T(" لفة مقابل "," turns against ")}<span dir="ltr">${turnsPair[0].N}</span>${T(" لفة عند السرعة نفسها"," turns at the same speed")}</span><b dir="ltr">${tMeas.toFixed(2)} / ${tExp.toFixed(2)}</b></div>
     <div class="lab-xrow"><span>${T("اتفاق فحص اللفات","Agreement of the turns check")}</span><b dir="ltr">${agree(turnsErr)}</b></div>
     <div class="lab-xrow"><span>${T("فحص تناسب السرعة: الانحرافات عند السرعات 1 و2 و3 عند اللفات نفسها","Speed check: deflections at speeds 1, 2 and 3 at the same turns")}</span><b dir="ltr">${Math.abs(speedTriple[0].d).toFixed(0)} : ${Math.abs(speedTriple[1].d).toFixed(0)} : ${Math.abs(speedTriple[2].d).toFixed(0)}</b></div>
     <div class="lab-xrow"><span>${T("اتفاق فحص السرعة","Agreement of the speed check")}</span><b dir="ltr">${agree(speedErr)}</b></div>
     <div class="lab-xrow"><span>${T("فحص انعكاس الإشارة: مقدار الانحراف بالقطبين عند الإعداد نفسه","Sign check: magnitude of the deflection with both poles at the same setting")}</span><b dir="ltr">+${dPos.toFixed(0)} / -${dNeg.toFixed(0)}</b></div>
     <div class="lab-xrow"><span>${T("اتفاق فحص الإشارة","Agreement of the sign check")}</span><b dir="ltr">${agree(signErr)}</b></div>
     <div class="lab-xrow"><span>${T("ثابتك من كل صفوفك: متوسط الانحراف مقسومًا على اللفات في السرعة","Your constant from all your rows: mean deflection over turns times speed")}</span><b dir="ltr">${Kest.toFixed(3)} div/turn</b></div>
     <div class="lab-xrow"><span>${T("الثابت المقبول للمنصة (أقسام لكل لفة عند السرعة المرجعية)","Accepted constant of the bench (divisions per turn at the reference speed)")}</span><b dir="ltr">${b.K.toFixed(3)} div/turn</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ ثابتك","Percentage error of your constant")}</span><b dir="ltr">${KErr.toFixed(1)}%</b></div>
   </div>
   <button class="btn primary block" id="indFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
    wrap.innerHTML=html;
    const fb=wrap.querySelector("#indFinish");
    if(fb)fb.onclick=()=>{
      if(session.finished)return;
      session.finished=true;fb.disabled=true;
      const explain=T(
        "مررت مغناطيسًا عبر ملف موصول بجلفانومتر وسجلت قمم الانحراف من علامة القمة المثبتة عند أعداد لفات وسرعات وأقطاب مختلفة. من صفوفك اتفق فحص تناسب اللفات بنسبة "+agree(turnsErr)+" وفحص تناسب السرعة بنسبة "+agree(speedErr)+" وفحص انعكاس الإشارة مع القطب بنسبة "+agree(signErr)+". وجاء ثابتك المستخرج من كل الصفوف "+Kest.toFixed(3)+" قسم لكل لفة عند السرعة المرجعية، مقابل الثابت المقبول للمنصة "+b.K.toFixed(3)+"، بنسبة خطأ "+KErr.toFixed(1)+"٪. الذي يهم في الحث ليس موضع المغناطيس بل سرعة تغير التدفق عبر الملف: لهذا تقفز الإبرة أثناء العبور فقط، وتعود إلى الصفر حين يثبت المغناطيس مهما كان قريبًا من الملف.",
        "You passed a magnet through a coil connected to a galvanometer and recorded the peak deflections from the held peak marker at different turn counts, speeds and poles. From your rows, the turns proportionality check agreed by "+agree(turnsErr)+", the speed proportionality check by "+agree(speedErr)+", and the sign reversal check with the pole by "+agree(signErr)+". Your constant extracted from all the rows came out as "+Kest.toFixed(3)+" divisions per turn at the reference speed, against the accepted constant of the bench of "+b.K.toFixed(3)+", a percentage error of "+KErr.toFixed(1)+"%. What matters in induction is not the position of the magnet but the rate of change of the flux through the coil: that is why the needle kicks only during the crossing, and returns to zero when the magnet rests, however close to the coil it is.");
      completeExp(session.exp,score,explain);
    };
  }
  wrap.querySelectorAll("button[data-i]").forEach(x=>{x.onclick=()=>{session.rows.splice(+x.dataset.i,1);paintIndData(session);};});
}

/* Exp 16 bench code (RC2, buildRcBench, paintRcData) lives in labs/exp16.v1.js (Lab System V2 module split). */

/* Exp 50 bench code (LAB_GALV, the galv and galv2 helpers, buildGalv2Bench,
   paintGalv2Data, paintGalv2Stage2) lives in labs/exp50.v1.js (Lab System V2
   module split). The bench header note that stood here moved with it. */
/* Register the batch 9 builders with the existing bench engine. */
/* LAB_BENCH_BUILDERS[15] is registered by labs/exp15.v1.js on load (Magnetism Batch 1). */
/* Exp 16 bench registration lives in labs/exp16.v1.js (Lab System V2 module split). */
/* Exp 50 bench registration lives in labs/exp50.v1.js (Lab System V2 module split). */
