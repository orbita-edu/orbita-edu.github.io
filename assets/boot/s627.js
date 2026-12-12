
"use strict";
/* Book worlds deepening (2026-12-12): experiments 101-120 are tied
   into their book units as openable chips with extra lessons, every
   world gains a deep-dive panel (worked lesson, misconception,
   linked bench), and the roadmap cards 101-120 become openable
   built experiments. Injection is idempotent and re-runs after
   language rebuilds recreate the world screens. */
(function(){
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function expTitle(n){
  try{var e=CATALOG.find(function(x){return x.n===n;});
    if(e)return EN()&&EN_T[n]?EN_T[n]:e.t;}catch(err){}
  return "";}
function chips(nums){
  return '<div class="expchips">'+nums.map(function(n){
    return '<button type="button" data-openexp101="'+n+'">'
      +L("تجربة ","Experiment ")+n+" · "+expTitle(n)+'</button>';
  }).join("")+'</div>';
}
function wire(root){
  root.querySelectorAll("[data-openexp101]").forEach(function(b){
    if(b.dataset.wired101)return;b.dataset.wired101="1";
    b.onclick=function(){if(typeof openExp==="function")openExp(+b.dataset.openexp101);};
  });
}
var UNIT_LINKS=[
 {scr:"scr-serway",match:["قوانين نيوتن والاحتكاك","Newton's laws and friction"],exps:[101],
  lessons:[["القوة المركزية: شد للداخل يتناسب مع مربع السرعة، وكتلة مخفية من ميل خط",
            "Centripetal force: an inward pull proportional to speed squared, hidden mass from a line slope"],
           ["انقطاع الذراع يطلق الجسم على المماس لا شعاعيًا: لا قوة طاردة في إطار المختبر",
            "A snapped arm releases the body along the tangent, not radially: no centrifugal force in the lab frame"]]},
 {scr:"scr-floyd",match:["المكثفات والملفات والدايودات","Capacitors, inductors and diodes"],exps:[102,103],
  lessons:[["المفاعلة الحثية والسعوية مع التردد، والممانعة بفيثاغورس لا بالجمع المباشر",
            "Inductive and capacitive reactance with frequency, impedance by Pythagoras not direct addition"],
           ["تردد القطع ونقطة 0.707 ونصف القدرة في مرشحات RC وRL وRLC",
            "Cutoff frequency, the 0.707 point and half power in RC, RL and RLC filters"]]},
 {scr:"scr-floyd",match:["الترانزستور والتنظيم","Transistors and regulation"],exps:[104,105],
  lessons:[["كسب الباعث المشترك وانعكاس الطور وحد التشبع والقصّ عند التغذية",
            "Common-emitter gain, phase inversion, and the saturation clipping limit at the supply"],
           ["الأرض الافتراضية: كسب مضخم العمليات نسبة مقاومتين، عاكسًا وغير عاكس",
            "Virtual earth: op-amp gain as a ratio of two resistors, inverting and non-inverting"]]},
 {scr:"scr-floyd",match:["الإلكترونيات الرقمية","Digital electronics"],exps:[106,107],
  lessons:[["جداول الحقيقة بصمات فريدة: AND وOR وXOR وNAND وNOR بأربع قراءات",
            "Truth tables as unique fingerprints: AND, OR, XOR, NAND and NOR in four readings"],
           ["القلاب ذاكرة بت واحد ومقسم تردد على اثنين، والسلسلة عداد ثنائي",
            "The flip-flop as one-bit memory and divide-by-two, the chain a binary counter"]]},
 {scr:"scr-arduino",match:["أساسيات أردوينو","Arduino basics"],exps:[106,107],
  lessons:[["من البوابة إلى القلاب: المنطق الذي تبني عليه لوحة أردوينو قراراتها",
            "From gate to flip-flop: the logic on which the Arduino board builds its decisions"]]},
 {scr:"scr-arduino",match:["الحساسات","Sensors"],exps:[109,110],
  lessons:[["الحساس فوق الصوتي يقيس زمن صدى لا مسافة، وسرعة الصوت تتغير مع الحرارة",
            "The ultrasonic sensor measures echo time, not distance, and sound speed changes with temperature"],
           ["كل حساس تناظري رقمان: حساسية وإزاحة، والمعايرة تفصل بينهما",
            "Every analogue sensor is two numbers: sensitivity and offset, and calibration separates them"]]},
 {scr:"scr-arduino",match:["المحركات والروبوتات","Motors and robotics"],exps:[108],
  lessons:[["المحرك الخطوي: موضع بعدّ النبضات بلا حساس، وزاوية خطوة بصمة المحرك",
            "The stepper motor: position by pulse counting without a sensor, step angle its fingerprint"],
           ["تفويت الخطوات تحت الحمل ثمن الحلقة المفتوحة في التحكم بالموضع",
            "Missed steps under load, the price of open-loop position control"]]},
 {scr:"scr-hecht",match:["الليزر والتماسك والمطيافية","Lasers, coherence and spectroscopy"],exps:[111,112],
  lessons:[["الليف البصري: فتحة عددية وزاوية قبول وتوهين بالديسيبل لكل متر",
            "The optical fibre: numerical aperture, acceptance angle and attenuation in decibels per metre"],
           ["مطيافية الامتصاص: قانون بير-لامبرت ومعامل الامتصاص المولاري بصمة الصبغة",
            "Absorption spectroscopy: the Beer-Lambert law and molar absorptivity as the dye fingerprint"]]},
 {scr:"scr-cengel",match:["القانون الثاني ودورات القدرة","Second law and power cycles"],exps:[113],
  lessons:[["دورة رانكين: غلاية وتوربينة ومكثف ومضخة، والكفاءة ميل خط القدرة",
            "The Rankine cycle: boiler, turbine, condenser and pump, efficiency as the power line slope"],
           ["حد كارنو بين 540 و35 درجة نحو 62 بالمائة، والمحطة الحقيقية تحته دائما",
            "The Carnot limit between 540 and 35 degrees is about 62 percent, and the real plant always sits below it"]]},
 {scr:"scr-cengel",match:["التبريد والمضخات الحرارية","Refrigeration and heat pumps"],exps:[114],
  lessons:[["دورة ضغط البخار: مبخر وضاغط ومكثف وصمام تمدد، ومعامل أداء يتجاوز واحدا",
            "Vapour compression: evaporator, compressor, condenser and expansion valve, with COP above one"],
           ["الثلاجة تنقل حرارة بشغل، وحد كارنو لمعامل أدائها بين 4 و32 درجة نحو 9.9",
            "The fridge moves heat with work; its Carnot COP limit between 4 and 32 degrees is about 9.9"]]},
 {scr:"scr-cengel",match:["الطاقة وانتقال الحرارة","Energy and heat transfer"],exps:[115],
  lessons:[["إشعاع الجسم الأسود وقانون فين: قمة الطيف تنزاح مع الحرارة نحو الأزرق",
            "Blackbody radiation and Wien law: the spectrum peak shifts blueward as temperature rises"],
           ["لون التوهج مقياس حرارة: من الأحمر الباهت إلى الأبيض مع صعود الحرارة",
            "Glow colour as a thermometer: from dull red to white as temperature climbs"]]},
 {scr:"scr-serway",match:["الحركة في بُعد وبُعدين","Motion in one and two dimensions"],exps:[116],
  lessons:[["المقذوف في الهواء: مقاومة تربيعية تقصّر المدى وتكسر قطع الفراغ المكافئ",
            "The projectile in air: quadratic drag shortens the range and breaks the vacuum parabola"],
           ["معامل السحب يستخرج بملاءمة نموذج عددي للمدى المقاس عند سرعات متباعدة",
            "The drag coefficient is extracted by fitting a numerical model to ranges at spread speeds"]]},
 {scr:"scr-serway",match:["الشغل والطاقة والزخم","Work, energy and momentum"],exps:[117],
  lessons:[["التصادم الملتصق: الزخم محفوظ والطاقة الحركية لا، وسرعة مركز الكتلة ثابتة",
            "The sticking collision: momentum conserved, kinetic energy not, centre-of-mass speed constant"],
           ["كتلة مخفية تستخرج من ميل خط مقلوب السرعة ضد كتلة الهدف",
            "A hidden mass extracted from the slope of inverse speed against target mass"]]},
 {scr:"scr-serway",match:["الاهتزازات والموجات والصوت","Oscillations, waves and sound"],exps:[118,119],
  lessons:[["الرنين الميكانيكي: قمة السعة عند التردد الطبيعي وحدتها معامل الجودة Q",
            "Mechanical resonance: the amplitude peak at the natural frequency, its sharpness the quality factor Q"],
           ["الأنبوبة المغلقة: عقدة عند المكبس وبطن عند الفوهة وتصحيح طرف يقاس بالمقطع",
            "The closed pipe: node at the piston, antinode at the mouth, end correction read from the intercept"]]},
 {scr:"scr-serway",match:["القياس والمتجهات","Measurement and vectors"],exps:[120],
  lessons:[["من الكتاب إلى المنتج: مواصفة مقاسة وقرار إطلاق بمعيار 1.5 بالمائة",
            "From book to product: a measured specification and a launch decision by a 1.5 percent criterion"]]},
 {scr:"scr-arduino",match:["الحساسات","Sensors"],exps:[120],
  lessons:[["حساس ضوء نموذجي: حساسية وجهد ظلام من خط معايرة واحد، كما في منتج حقيقي",
            "A prototype light sensor: sensitivity and dark voltage from one calibration line, as in a real product"]]},
 {scr:"scr-hecht",match:["الاستقطاب","Polarization"],exps:[121],
  lessons:[["قانون مالوس: الشدة تتبع مربع جيب تمام الزاوية، والانطفاء عند التعامد بصمة الاستقطاب الخطي",
            "Malus's law: intensity follows cosine squared, extinction at crossing the signature of linear polarization"]]},
 {scr:"scr-hecht",match:["طبيعة الضوء: الانعكاس والانكسار","Nature of light: reflection and refraction"],exps:[122],
  lessons:[["قانون التربيع العكسي: الاستضاءة تسقط بمقلوب مربع المسافة لأن الطاقة تنتشر على سطح كرة",
            "Inverse-square law: illuminance falls as reciprocal distance squared as energy spreads over a sphere"]]},
 {scr:"scr-floyd",match:["الترانزستور والتنظيم","Transistors and regulation"],exps:[123,128],
  lessons:[["منظم زينر يثبّت الجهد بالانهيار العكسي، ومحول Buck يخفضه بالتبديل وكفاءة فوق تسعين بالمئة",
            "The Zener regulator holds voltage by reverse breakdown; the buck converter lowers it by switching above ninety percent efficiency"]]},
 {scr:"scr-floyd",match:["الإلكترونيات الرقمية","Digital electronics"],exps:[124],
  lessons:[["مؤقت 555 مذبذبًا: المكثف يشحن بين ثلث التغذية وثلثيها والتردد مقلوب RC",
            "The 555 as oscillator: capacitor charging between supply thirds, frequency the reciprocal of RC"]]},
 {scr:"scr-serway",match:["الشغل والطاقة والزخم","Work, energy and momentum"],exps:[125],
  lessons:[["قاذف زنبركي: طاقة الوضع تصبح حركة، والسرعة خطية في الانضغاط لا في مربعه",
            "Spring launcher: potential energy becomes motion, speed linear in compression, not its square"]]},
 {scr:"scr-serway",match:["الاهتزازات والموجات والصوت","Oscillations, waves and sound"],exps:[126],
  lessons:[["الاهتزاز المخمّد: السعة تسقط أسيًا والتناقص اللوغاريتمي يقاس بميل خط",
            "Damped oscillation: amplitude decays exponentially and the logarithmic decrement is read from a slope"]]},
 {scr:"scr-cengel",match:["الطاقة وانتقال الحرارة","Energy and heat transfer"],exps:[127],
  lessons:[["جدار مركب: مقاومات حرارية على التوالي ومعامل انتقال كلي U يقاس بميل خط",
            "Composite wall: series thermal resistances and overall coefficient U measured from a slope"]]},
 {scr:"scr-arduino",match:["المحركات والروبوتات","Motors and robotics"],exps:[129,130],
  lessons:[["السيرفو موضعه بعرض النبضة، ومحرك التيار المستمر سرعته بمتوسط PWM بعد منطقة الموت",
            "Servo position by pulse width; DC motor speed by PWM average beyond the dead zone"]]}
];
var DEEP={
 "scr-serway":{lessons:[
   ["درس معمّق: سرعة ثابتة وتسارع حقيقي",
    "Deep lesson: constant speed, real acceleration",
    "الجسم الدائر بسرعة ثابتة المقدار يتسارع نحو المركز بمقدار v²/r، لأن اتجاه سرعته يدور. تجربة 101 تقيس هذا الشد بحساس قوة عند سرعات متباعدة: مضاعفة السرعة تربّع القوة، وميل خط القوة ضد مربع السرعة يعطي الكتلة المخفية. مثال: كتلة 0.30 kg على نصف قطر 0.60 m بسرعة 4.0 m/s تحتاج قوة 8.00 N كاملة نحو المركز.",
    "A body circling at constant speed magnitude accelerates toward the centre by v²/r, because its velocity direction turns. Experiment 101 measures this pull with a force sensor at spread speeds: doubling speed quadruples force, and the slope of force against speed squared gives the hidden mass. Example: a 0.30 kg mass at radius 0.60 m and speed 4.0 m/s needs a full 8.00 N toward the centre.",101],
   ["مفهوم خاطئ شائع: تكرار القياس يلغي كل خطأ",
    "Common misconception: repeating a measurement cancels every error",
    "التكرار يقلل الخطأ العشوائي فقط؛ الخطأ المنهجي كخطأ الكسب يبقى في كل قراءة بنفس النسبة مهما كررت. لذلك المعايرة ضد مرجع، لا التكرار، هي علاج الخطأ المنهجي.",
    "Repetition reduces random error only; systematic error such as gain error stays in every reading at the same ratio however often you repeat. Calibration against a reference, not repetition, is therefore the cure for systematic error.",1]]},
 "scr-floyd":{lessons:[
   ["درس معمّق: من المكون إلى النظام",
    "Deep lesson: from component to system",
    "وحدات فلويد تبني نظامًا: المفاعلة مع التردد في 102 تصنع المرشح في 103، وكسب الترانزستور في 104 يعمّمه مضخم العمليات في 105 إلى نسبة مقاومتين دقيقة، والبوابة في 106 تلد القلاب والعداد في 107. مثال: مرشح RC مقاومته 1 kΩ ومكثفه 0.22 µF قطعه عند 723 Hz، وهو الرقم الذي تستخرجه بنفسك من استجابته الترددية.",
    "Floyd's units build a system: reactance with frequency in 102 makes the filter in 103, transistor gain in 104 is generalised by the op-amp in 105 into a precise resistor ratio, and the gate in 106 births the flip-flop and counter in 107. Example: an RC filter of 1 kohm and 0.22 uF cuts off at 723 Hz, the number you extract yourself from its frequency response.",103],
   ["مفهوم خاطئ شائع: الكسب صفة الشريحة",
    "Common misconception: gain is a property of the chip",
    "كسب مضخم العمليات في التوصيلة العاكسة نسبة مقاومتين خارجيتين −Rf/R1، لا صفة للشريحة؛ غيّر المقاومتين يتغير الكسب بدقة ودون أن تلمس الشريحة. هذا هو معنى التغذية الراجعة السالبة والأرض الافتراضية في تجربة 105.",
    "Op-amp gain in the inverting connection is a ratio of two external resistors, −Rf/R1, not a property of the chip; change the resistors and gain changes precisely without touching the chip. That is the meaning of negative feedback and virtual earth in Experiment 105.",105]]},
 "scr-arduino":{lessons:[
   ["درس معمّق: الروبوت يقيس زمنًا ويحسب مسافة",
    "Deep lesson: the robot measures time and computes distance",
    "حساس HC-SR04 لا يقيس مسافة بل زمن صدى بالميكروثانية، والمسافة نصف سرعة الصوت في الزمن. سرعة الصوت تتغير مع الحرارة بنحو 0.6 m/s لكل درجة، فمعايرة تجربة 109 عند حرارة العمل هي الفرق بين روبوت يقف قبل العائق وروبوت يصطدم به.",
    "The HC-SR04 sensor measures not distance but echo time in microseconds; distance is half sound speed times time. Sound speed changes with temperature by about 0.6 m/s per degree, so Experiment 109's calibration at working temperature is the difference between a robot stopping before the obstacle and one crashing into it.",109],
   ["مفهوم خاطئ شائع: المحرك الخطوي يعرف موضعه دائمًا",
    "Common misconception: the stepper always knows its position",
    "المحرك الخطوي يعرف موضعه بعدّ النبضات فقط؛ خطوة تُفوّت تحت حمل ثقيل تضيع الحساب كله بلا علم المتحكم. تجربة 108 تستخرج زاوية الخطوة، ودرسها الأعمق حدود الحلقة المفتوحة في التحكم بالموضع.",
    "The stepper knows its position by pulse counting only; a step missed under heavy load loses the whole account unknown to the controller. Experiment 108 extracts the step angle, and its deeper lesson is the limit of open-loop position control.",108]]},
 "scr-hecht":{lessons:[
   ["درس معمّق: من المطياف إلى الامتصاص",
    "Deep lesson: from spectrograph to absorption",
    "بعد معايرة المطياف بخطوط الزئبق في تجربة 100، الخطوة التالية المبنية الآن هي مطيافية الامتصاص وقانون بير-لامبرت في تجربة 112، ومعها الليف البصري وفتحته العددية وتوهينه في تجربة 111: امتصاص المحلول يتناسب مع تركيزه، فيصبح الضوء أداة تحليل كيميائي كمي كما هو أداة تعريف عناصر.",
    "After calibrating the spectrograph with mercury lines in Experiment 100, the next built step is absorption spectroscopy and the Beer–Lambert law in Experiment 112, with the optical fibre, its numerical aperture and attenuation in Experiment 111: solution absorbance is proportional to concentration, making light a quantitative chemical analysis tool as it is an element identification tool.",112],
   ["مفهوم خاطئ شائع: زاوية بروستر خاصية للضوء وحده",
    "Common misconception: Brewster's angle is a property of light alone",
    "زاوية بروستر تربط معامل انكسار الوسطين بظلها، فهي قياس للمادة بزاوية ضوء. تجربة 99 تستخرج معامل انكسار الزجاج من انعدام انعكاس الاستقطاب الموازي، وهو مبدأ نظارات الشمس المستقطبة.",
    "Brewster's angle links the two media's refractive indices by its tangent, so it is a measurement of material by a light angle. Experiment 99 extracts glass refractive index from the vanishing parallel-polarisation reflection, the principle of polarised sunglasses.",99]]},
 "scr-cengel":{lessons:[
   ["درس معمّق: من الغاز المثالي إلى الدورات",
    "Deep lesson: from ideal gas to cycles",
    "وحدات جنغل تصعد من خصائص المادة والقانون الأول إلى دورات القدرة والتبريد، والتجارب المبنية الآن تكملها بدورة رانكين في 113 ودورة التبريد بضغط البخار في 114 وقانون فين للإشعاع في 115. الأساس الذي تقف عليه الدورات كلها هو حفظ الطاقة وحد كارنو الذي لا تتجاوزه آلة حرارية.",
    "Cengel's units climb from properties and the first law to power and refrigeration cycles, and the built experiments complete them with the Rankine cycle in 113, vapour-compression refrigeration in 114 and Wien's radiation law in 115. The foundation under all cycles is energy conservation and the Carnot limit no heat engine exceeds.",113],
   ["مفهوم خاطئ شائع: الثلاجة تصنع البرودة",
    "Common misconception: the fridge manufactures cold",
    "الثلاجة تنقل حرارة من حيز بارد إلى وسط أسخن بشغل خارجي، ولا تصنع برودة من عدم. معامل أدائها قد يتجاوز واحدًا لأنه نسبة حرارة منقولة إلى شغل، لا كفاءة تحويل طاقة، وهو درس وحدة التبريد في هذا العالم.",
    "The fridge moves heat from a cold space to a hotter surroundings with external work; it manufactures no cold from nothing. Its coefficient of performance can exceed one because it is a ratio of heat moved to work, not an energy conversion efficiency, the lesson of this world's refrigeration unit.",72]]}
};
function inject(){
  UNIT_LINKS.forEach(function(link,linkIdx){
    var scr=document.getElementById(link.scr);if(!scr)return;
    scr.querySelectorAll(".b-lab").forEach(function(card){
      if(card.dataset["deep101_"+linkIdx])return;
      var h=card.querySelector("h4,.unit-toggle");if(!h)return;
      var txt=h.textContent||"";
      if(link.match.indexOf(txt.trim())<0&&
         !link.match.some(function(m){return txt.indexOf(m)>=0;}))return;
      card.dataset["deep101_"+linkIdx]="1";
      var body=card.querySelector(".unit-body")||card;
      var bookExps=link.exps.filter(function(n){return n>=121;});
      var div=document.createElement("div");
      div.innerHTML='<p style="margin:12px 0 6px"><b>'
        +L("دروس معمّقة في هذه الوحدة","Deep lessons in this unit")
        +(bookExps.length?L(" وتجارب كتاب متقدمة"," and advanced book experiments"):"")
        +'</b></p><ul class="lessons">'
        +link.lessons.map(function(x){return "<li>"+L(x[0],x[1])+"</li>";}).join("")
        +'</ul>'+(bookExps.length?chips(bookExps):"");
      body.appendChild(div);wire(div);
    });
  });
  Object.keys(DEEP).forEach(function(id){
    var scr=document.getElementById(id);if(!scr)return;
    var wrap=scr.querySelector(".w2-wrap");if(!wrap)return;
    if(wrap.querySelector("[data-deep-panel101]"))return;
    var sec=document.createElement("div");
    sec.className="w2-sec";sec.setAttribute("data-deep-panel101","1");
    sec.innerHTML='<h3>'+L("تعمّق في هذا العالم","Deepen this world")+'</h3>'
      +DEEP[id].lessons.map(function(x){
        return '<div class="b-lab" style="margin-bottom:12px"><h4>'+L(x[0],x[1])
          +'</h4><p>'+L(x[2],x[3])+'</p>'+(x[4]>=121?chips([x[4]]):"")+'</div>';
      }).join("");
    /* deep panel goes before the free world: free world stays last */
    var freeSec=null;
    wrap.querySelectorAll(".w2-sec").forEach(function(x){
      if(!freeSec&&(x.textContent||"").indexOf(L("العالم الحر في نهاية الكتاب","The free world at the end of the book"))>=0)freeSec=x;
    });
    if(freeSec)wrap.insertBefore(sec,freeSec);else wrap.appendChild(sec);
    wire(sec);
  });
  /* roadmap: 101-120 built and openable */
  document.querySelectorAll(".w2-road > div").forEach(function(card){
    if(card.dataset.road101)return;
    var m=(card.textContent||"").match(/(?:^|\D)(10[1-9]|11[0-9]|120)(?!\d)/);
    if(!m)return;
    var n=+m[1];card.dataset.road101="1";
    var b=document.createElement("button");
    b.type="button";b.setAttribute("data-openexp101",n);
    b.style.cssText="display:block;margin-top:8px;background:var(--teal);color:#fff;border:none;border-radius:10px;padding:9px 15px;font:inherit;font-weight:800;cursor:pointer;min-height:44px";
    b.textContent=L("مبنية الآن — افتح التجربة ","Built now — open Experiment ")+n;
    card.appendChild(b);wire(card);
  });
  document.querySelectorAll(".w2-sec > p").forEach(function(p){
    if(p.dataset.roadTxt101)return;
    if((p.textContent||"").indexOf("المائة")>=0||(p.textContent||"").indexOf("current 100")>=0){
      p.dataset.roadTxt101="1";
      p.textContent=L("تجارب المنصة الأساسية 120 تجربة مستقلة عن تجارب دروس الكتب الداخلية. بطاقات 101 إلى 120 تحت تفتح تجارب أساسية، أما كل عنوان درس في الكتب فله تجربته الخاصة داخل كتابه.",
        "The 120 core platform experiments are separate from the book-internal lesson experiments. Cards 101 to 120 below open core experiments, while every book lesson title has its own experiment inside its book.");
    }
  });
}
inject();
setInterval(inject,1400);
})();
