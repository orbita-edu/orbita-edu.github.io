
"use strict";
/* ============================================================
   EXPERIMENTS 111-120 (roadmap batch 2, built 2026-12-12):
   ten real benches on the same shared workspace room engine
   as 101-110 (ORB_WAVE_ENGINE via window.__ORB101.makeSpec):
   three samples with hidden true values, a stated setting
   stepped by hand, an instrument display that is the only
   reading source, typed readings recorded exactly as typed,
   named exclusion causes, graph + extraction, grading /100.
   111-112 Hecht optics, 113-115 Cengel thermodynamics,
   116-119 Serway mechanics and waves, 120 capstone product.
   Physics audit (careful learner, all settings, 200 seeds):
   worst extraction error per bench is recomputed in the
   build verification and stays inside the full-marks band.
   ============================================================ */
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
var WK=window.ORB_WAVE_KIT;
window.__ORB101_EXPS=window.__ORB101_EXPS||[];
var EXPS=window.__ORB101_EXPS;
function txt(x,y,s,fill,size,anchor){
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||"middle")+'" font-size="'+(size||12)+'" font-weight="700" fill="'+(fill||"#c9d4de")+'">'+s+'</text>';
}

/* ================= 111: Fibre optics — NA and attenuation ================= */
EXPS.push({
 n:111,lab:"بصريات",lvl:1,spec:"optics",bookTag:"Hecht · Fibres",
 titleAr:"بصريات الألياف: الفتحة العددية والتوهين",
 titleEn:"Fibre Optics: Attenuation at a Stated Numerical Aperture",
 goalAr:"تطلق ليزرًا قدرته المعلنة 10.00 mW داخل ليف بلاستيكي فتحته العددية المعلنة NA = 0.50، وتغيّر طول الليف على درجات متباعدة وتقرأ قدرة الخرج على مقياس القدرة وتكتبها بنفسك. ترسم ln P مقابل الطول L فيخرج خط مستقيم ميله −α·ln10/10، فتستخرج معامل التوهين α = −الميل×10/ln10 بالديسيبل لكل متر، وتقارنه بالمقبول لهذا الليف.",
 goalEn:"Launch a laser of stated power 10.00 mW into a plastic fibre of stated numerical aperture NA = 0.50, step the fibre length over well-spread values, read the output power on the power meter and type it yourself. Plot ln P against length L: the straight line has slope −alpha·ln10/10, so you extract the attenuation coefficient alpha = −slope×10/ln10 in decibels per metre and compare it with the accepted value for this fibre.",
 topicsAr:["الانعكاس الكلي داخل الليف والفتحة العددية","زاوية القبول ومخروط الإطلاق","التوهين بالديسيبل لكل متر","استخراج معامل التوهين من ميل خط"],
 formula:"NA = \\sqrt{n_1^2-n_2^2} \\qquad P(L)=P_0\\,10^{-\\alpha L/10}",
 settings:[2,4,6,8,10,12,14,16],setShort:"L",fmtX:function(x){return x.toFixed(0)+" m";},
 setTitleAr:"طول الليف",setTitleEn:"Fibre length",
 readTitle:"Output power",readUnit:"mW",readMin:0,readMax:12,res:0.01,scatter:0.0016,
 samples:[
  {key:"a",alpha:0.12,nameAr:"الليف أ",nameEn:"Fibre A"},
  {key:"b",alpha:0.18,nameAr:"الليف ب",nameEn:"Fibre B"},
  {key:"c",alpha:0.25,nameAr:"الليف ج",nameEn:"Fibre C"}],
 trueRead:function(sm,x){return 10*Math.pow(10,-sm.alpha*x/10);},
 pt:function(r){return{x:r.x,y:Math.log(Math.max(r.read,0.01))};},
 graph:{xAr:"طول الليف L (m)",xEn:"Fibre length L (m)",
   yAr:"ln P (P بالملي واط)",yEn:"ln P (P in mW)",
   xMin:0,xMax:18,yMin:1.2,yMax:2.5,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);}},
 graphIntroAr:" : لوغاريتم قدرة الخرج ضد طول الليف",graphIntroEn:" : logarithm of output power against fibre length",
 colsAr:["القياس","الطول L (m)","قدرة الخرج P (mW)","التوهين الكلي (dB)","الحالة",""],
 colsEn:["Run","Length L (m)","Output power P (mW)","Total loss (dB)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(2),(10*Math.log10(10/Math.max(r.read,0.01))).toFixed(2)];},
 tableAr:"، والطول من ضبطك وقدرة الخرج من كتابتك أنت، والرسم لوغاريتم القدرة ضد الطول وميله سالب معامل التوهين مضروبًا في ln10 على 10.",
 tableEn:", the length from your setting and the output power typed by you, the graph of log power against length whose slope is minus the attenuation coefficient times ln10 over 10.",
 gateHintAr:"وزّع الأطوال من 2 إلى 16 مترًا حتى يتراكم التوهين فوق ضوضاء القراءة.",
 gateHintEn:"Spread the lengths from 2 to 16 m so the attenuation accumulates above reading noise.",
 ariaAr:"مساحة عمل الألياف: ليزر يطلق مخروط قبول داخل ليف بلاستيكي ملفوف، ومقياس قدرة عند الخرج. شغّل الطاقة، واضبط طول الليف، واقرأ قدرة الخرج واكتبها بالكيباد.",
 ariaEn:"The fibre workspace: a laser launching an acceptance cone into a coiled plastic fibre, with a power meter at the output. Switch the power on, set the fibre length, read the output power and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط طول الليف، واقرأ قدرة الخرج على مقياس القدرة واكتبها بالكيباد عند ستة أطوال مختلفة على الأقل.",
 hintEn:"Switch the power on, set the fibre length, read the output power on the power meter and type it on the keypad at six different lengths at least.",
 keypadAr:"اقرأ قدرة الخرج على مقياس القدرة الرقمي لأقرب 0.01 mW واكتبها بنفسك؛ تتسجل كما كتبتها.",
 keypadEn:"Read the output power on the digital power meter to the nearest 0.01 mW and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   s+=H.box(p,36,120,150,110,"LASER","P0 = 10.00 mW");
   s+=H.led(111,175,st.on,"#ff5a4e");
   /* acceptance cone into fibre */
   var glow=st.on?0.85:0.12;
   s+='<path d="M186 175 L300 140 L300 210 Z" fill="#ff5a4e" opacity="'+(0.28*glow)+'"/>';
   s+='<path d="M186 175 L300 175" stroke="#ff7a6e" stroke-width="3" opacity="'+glow+'"/>';
   s+=txt(243,128,"NA = 0.50 · θa = 30°","#f0b93e",12);
   /* coiled fibre: loops grow with length setting */
   var loops=Math.max(1,Math.round(st.x/2)),coil="";
   for(var i=0;i<loops;i++){
     var cx=350+(i%4)*52,cy=150+Math.floor(i/4)*64;
     coil+='<circle cx="'+cx+'" cy="'+cy+'" r="24" fill="none" stroke="#5ef2c0" stroke-width="4" opacity="'+(st.on?0.95:0.45)+'"/>';
   }
   s+=coil;
   s+=txt(428,292,L(sm.nameAr,sm.nameEn)+" · L = "+st.x+" m","#c9d4de",13);
   s+=H.wire(300,175,326,150,"#5ef2c0")+H.wire(532,214,560,214,"#5ef2c0");
   s+=disp(p,330,318,250,104,"POWER METER · Pout",st.on?st.read.toFixed(2):"— —","mW · LC 0.01 mW");
   s+=H.box(p,36,318,250,64,L("مخروط القبول","ACCEPTANCE CONE"),L("داخله انعكاس كلي، خارجه يتسرب","inside: total reflection, outside: leaks"));
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"α",value:-fit.slope*10/Math.LN10,unit:"dB/m",accepted:sm.alpha};},
 xrows:function(fit,out,sm){return[
   ["ميل خط ln P ضد الطول L","The slope of ln P against length L","slope = "+fit.slope.toFixed(4)+" /m"],
   ["مقطع الخط، وهو لوغاريتم قدرة الإطلاق المعلنة","The intercept, the logarithm of the stated launch power","ln P0 = "+fit.inter.toFixed(3)],
   ["التعويض: معامل التوهين من الميل","Substituting: attenuation coefficient from the slope","α = −slope×10/ln10 = "+out.value.toFixed(3)+" dB/m"]];},
 explainAr:function(out,err,sm){return "أطلقت ليزرًا معلن القدرة 10.00 mW داخل "+sm.nameAr+" وقرأت قدرة الخرج وكتبتها بنفسك عند ستة أطوال مختلفة على الأقل. رسم ln P ضد الطول أعطى خطًا ميله سالب، فمعامل التوهين المستخرج "+out.value.toFixed(3)+" dB/m ضد المقبول "+out.accepted.toFixed(2)+" dB/m بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: التوهين أسي في الطول فالديسيبل يجمعه خطيًا، والفتحة العددية تحدد مخروط الزوايا الذي يبقى محبوسًا بالانعكاس الكلي.";},
 explainEn:function(out,err,sm){return "You launched a stated 10.00 mW laser into "+sm.nameEn.toLowerCase()+" and read and typed the output power yourself at six different lengths at least. Plotting ln P against length gave a line of negative slope, so the extracted attenuation coefficient is "+out.value.toFixed(3)+" dB/m against the accepted "+out.accepted.toFixed(2)+" dB/m, an error of "+err.toFixed(2)+" percent. The lesson: attenuation is exponential in length so decibels add it linearly, and the numerical aperture sets the cone of angles kept trapped by total internal reflection.";},
 reportCols:{x:["الطول L (m)","Length L (m)"],read:["قدرة الخرج P (mW)","Output power P (mW)"]},
 instr:{
  aimAr:"استخراج معامل توهين ليف بلاستيكي من ميل خط لوغاريتم قدرة الخرج ضد طول الليف، وفهم الفتحة العددية ومخروط القبول.",
  aimEn:"To extract a plastic fibre's attenuation coefficient from the slope of log output power against fibre length, understanding numerical aperture and the acceptance cone.",
  ideaAr:"الليف يحبس الضوء بالانعكاس الكلي الداخلي عند حد القلب والكسوة، والفتحة العددية NA = √(n1²−n2²) تحدد أكبر زاوية قبول يبقى داخلها الشعاع محبوسًا. أثناء السير يفقد الضوء قدرته أسيًا بالامتصاص والتشتت، فكل متر يخصم نسبة ثابتة، وهذا هو معنى التوهين بالديسيبل لكل متر.",
  ideaEn:"A fibre traps light by total internal reflection at the core-cladding boundary, and the numerical aperture NA = sqrt(n1²−n2²) sets the largest acceptance angle inside which a ray stays trapped. Travelling along, light loses power exponentially by absorption and scattering, each metre taking a fixed fraction, which is the meaning of attenuation in decibels per metre.",
  worksAr:"الليزر قدرته المعلنة 10.00 mW والفتحة العددية المعلنة 0.50 أي زاوية قبول 30 درجة في الهواء. عند كل طول تقرأ قدرة الخرج على مقياس القدرة لأقرب 0.01 mW وتكتبها، والمنصة ترسم لوغاريتم قراءتك ضد الطول.",
  worksEn:"The laser power is stated 10.00 mW and the numerical aperture stated 0.50, an acceptance angle of 30 degrees in air. At each length you read the output power on the power meter to the nearest 0.01 mW and type it; the bench plots the logarithm of your reading against length.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وطول الليف من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب القدرة كما قرأتها.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, fibre length from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the power as read.",
  stepsAr:["بدّل الليف من قائمة العينات في الدوك، وصفوف كل ليف محفوظة كما تركتها، وإكمال أي ليف واحد يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يطلق الليزر مخروطه داخل الليف ويعرض مقياس القدرة قراءته.",
   "اضبط طول الليف من الوسادات أو القائمة، ولاحظ لفات الليف تزيد مع الطول وقدرة الخرج تنقص.",
   "اقرأ قدرة الخرج واكتبها بالكيباد، وكرر عند ستة أطوال مختلفة على الأقل موزعة من 2 إلى 16 مترًا؛ فالطول المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: ln P ضد الطول وخط ميله يعطي معامل التوهين، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the fibre from the dock sample popover; every fibre keeps its own preserved rows, and completing any one fibre is enough.",
   "Switch the power on by tapping its switch in the scene until the laser launches its cone into the fibre and the power meter shows its reading.",
   "Set the fibre length from the pads or the menu, watching the fibre coils grow with length and the output power fall.",
   "Read the output power and type it on the keypad, repeating at six different lengths at least spread from 2 to 16 m; a repeated length is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: ln P against length with a line whose slope gives the attenuation coefficient, then press the finish button."],
  extractAr:"من أرقامك أنت: لوغاريتم قدرة الخرج ضد الطول خط مستقيم ميله −α·ln10/10 ومقطعه لوغاريتم قدرة الإطلاق المعلنة، فمعامل التوهين من الميل، ويقارن بالمقبول لهذا الليف ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: log output power against length is a straight line of slope −alpha ln10/10 and intercept the log of the stated launch power, so the attenuation coefficient comes from the slope, compared with the accepted value for this fibre with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: رسم القدرة نفسها ضد الطول وتوقع خط مستقيم، والتوهين أسي فلا يستقيم إلا اللوغاريتم. والخلط بين التوهين الكلي بالديسيبل ومعامله لكل متر. وإطلاق الضوء خارج مخروط القبول فيتسرب من أول الليف ولا يصل. ونسيان أن NA بلا وحدة وأن زاوية القبول في الهواء جيبها يساوي NA.",
  watchEn:"Common mistakes: plotting power itself against length expecting a straight line; attenuation is exponential so only the logarithm straightens. Confusing total loss in decibels with its coefficient per metre. Launching outside the acceptance cone so light leaks at the fibre entrance and never arrives. Forgetting NA is dimensionless and the acceptance angle in air has sine equal to NA."},
 prep:{
  methodAr:["شغّل الطاقة واضبط طول الليف.","اقرأ قدرة الخرج على مقياس القدرة واكتبها بالكيباد.","كرر عند ستة أطوال متباعدة وارسم ln P ضد الطول واستخرج التوهين من الميل."],
  methodEn:["Switch the power on and set the fibre length.","Read the output power on the power meter and type it on the keypad.","Repeat at six spread lengths, plot ln P against length and extract attenuation from the slope."],
  objAr:["فهم الانعكاس الكلي والفتحة العددية ومخروط القبول.","قياس توهين أسي وتحويله خطًا باللوغاريتم.","استخراج معامل توهين بالديسيبل لكل متر من ميل."],
  objEn:["Understand total internal reflection, numerical aperture and the acceptance cone.","Measure exponential attenuation and straighten it with a logarithm.","Extract an attenuation coefficient in dB per metre from a slope."],
  princAr:"قدرة الخرج تساوي قدرة الإطلاق مضروبة في عشرة أس سالب التوهين الكلي على عشرة، فلوغاريتم القدرة خط مستقيم في الطول ميله يعطي معامل التوهين.",
  princEn:"Output power equals launch power times ten to the minus total loss over ten, so log power is a straight line in length whose slope gives the attenuation coefficient.",
  predQAr:"ليف توهينه 0.20 dB/m وقدرة الإطلاق 10 mW. قدرة الخرج بعد 10 أمتار؟",
  predQEn:"A fibre of attenuation 0.20 dB/m with 10 mW launched. Output power after 10 m?",
  predOptsAr:["نحو 6.3 mW","8.0 mW بالطرح الخطي","2.0 mW"],
  predOptsEn:["About 6.3 mW","8.0 mW by linear subtraction","2.0 mW"],
  predVerdAr:["توقعك: 6.3 mW، وهو الصواب: التوهين الكلي 2 dB فالنسبة 10 أس −0.2 تساوي 0.63.",
   "توقعك: الطرح الخطي. التوهين نسبي أسي لا طرح ثابت، فكل متر يخصم نسبة من الباقي لا مقدارًا ثابتًا.",
   "توقعك: 2.0 mW. هذا لو كان التوهين 7 dB، أما 2 dB فتبقي نحو ثلثي القدرة."],
  predVerdEn:["Your prediction: 6.3 mW, and that is right: total loss 2 dB, ratio ten to the −0.2 equals 0.63.",
   "Your prediction: linear subtraction. Attenuation is a proportional exponential, not a fixed subtraction; each metre takes a fraction of what remains.",
   "Your prediction: 2.0 mW. That would need 7 dB of loss; 2 dB keeps about two thirds of the power."],
  guideAr:"هدفك معامل توهين الليف من ميل رسم ln P ضد الطول، والفتحة العددية المعلنة تحدد مخروط القبول في المشهد.",
  guideEn:"Your goal is the fibre attenuation coefficient from the slope of ln P against length, the stated numerical aperture setting the acceptance cone in the scene.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض لمعامل التوهين من الميل.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for the attenuation coefficient from the slope."},
 theory:{
  sAr:"الليف الضوئي أنبوب زجاجي أو بلاستيكي رفيع قلبه أعلى معامل انكسار من كسوته، فالشعاع الداخل بزاوية صغيرة بما يكفي ينعكس كليًا عند حد القلب والكسوة مرة بعد مرة ويبقى محبوسًا حتى الطرف الآخر. الفتحة العددية تلخص هندسة هذا الحبس في رقم واحد، والتوهين يلخص ثمن الرحلة: كل متر يفقد نسبة ثابتة من القدرة بالامتصاص والتشتت. في هذه التجربة تقيس قدرة خرج ليف بلاستيكي عند أطوال متباعدة وتستخرج معامل توهينه من ميل خط اللوغاريتم.",
  sEn:"An optical fibre is a thin glass or plastic thread whose core has a higher refractive index than its cladding, so a ray entering at a small enough angle reflects totally at the core-cladding boundary again and again and stays trapped to the far end. The numerical aperture summarises this trapping geometry in one number, and attenuation summarises the journey's price: each metre loses a fixed fraction of power by absorption and scattering. In this experiment you measure a plastic fibre's output power at spread lengths and extract its attenuation coefficient from the slope of the logarithm line.",
  fx:"NA = \\sqrt{n_1^2-n_2^2} = \\sin\\theta_a \\qquad P(L) = P_0\\,10^{-\\alpha L/10}",
  fpAr:"الفتحة العددية جذر فرق مربعي معاملي انكسار القلب والكسوة وتساوي جيب زاوية القبول، وقدرة الخرج قدرة الإطلاق في عشرة أس سالب معامل التوهين في الطول على عشرة",
  fpEn:"Numerical aperture is the square root of core index squared minus cladding index squared, equal to the sine of the acceptance angle, and output power is launch power times ten to the minus attenuation coefficient times length over ten",
  dAr:"قدرة الإطلاق معلنة 10.00 mW والفتحة العددية معلنة 0.50 فزاوية القبول في الهواء 30 درجة. قدرة الخرج تُقرأ لأقرب 0.01 mW. معامل التوهين α بالديسيبل لكل متر مخفي حتى الاستخراج، وألياف العينات الثلاثة تختلف فيه، وإكمال أي ليف واحد يحقق الهدف. الليف البلاستيكي توهينه أكبر بمراتب من ليف الاتصالات الزجاجي، لذلك تُقاس أمتاره في المعمل بينما تُقاس كيلومترات الزجاجي في الشبكات.",
  dEn:"Launch power is stated 10.00 mW and numerical aperture stated 0.50, so the acceptance angle in air is 30 degrees. Output power is read to the nearest 0.01 mW. The attenuation coefficient alpha in dB per metre is hidden until extraction, the three sample fibres differing in it, and completing any one fibre meets the goal. Plastic fibre attenuation is orders larger than telecom glass fibre, so its metres are measured in the lab while glass kilometres are measured in networks.",
  derAr:"اشتقاق الفتحة العددية: شعاع يدخل وجه الليف بزاوية θa من المحور ينكسر بسنيل إلى زاوية داخل القلب، وشرط بقائه محبوسًا أن يصطدم بحد الكسوة بزاوية أكبر من الحرجة. عند الحد الفاصل بين الحبس والتسرب يخرج الشرطان معًا NA = √(n1²−n2²). واشتقاق خط التوهين: كل شريحة طول رقيقة تفقد نسبة ثابتة من القدرة المارة، فالمعادلة التفاضلية حلها أسي، وأخذ اللوغاريتم يحوله خطًا مستقيمًا ميله يتناسب مع α.",
  derEn:"Deriving numerical aperture: a ray entering the fibre face at angle theta_a to the axis refracts by Snell to an angle inside the core, and staying trapped requires striking the cladding boundary beyond the critical angle. At the borderline between trapping and leaking the two conditions together give NA = sqrt(n1²−n2²). Deriving the attenuation line: each thin slice of length loses a fixed fraction of the passing power, so the differential equation solves to an exponential, and taking the logarithm turns it into a straight line whose slope is proportional to alpha.",
  expAr:"مثال محلول خطوة بخطوة: ليف توهينه 0.18 dB/m وإطلاقه 10 mW. عند 5 أمتار التوهين الكلي 0.9 dB فالخرج 10×10 أس −0.09 يساوي نحو 8.13 mW. وعند 15 مترًا التوهين 2.7 dB فالخرج نحو 5.37 mW. لوغاريتم القدرتين 2.095 و1.681، والميل بينهما (1.681−2.095)/10 يساوي −0.0414 لكل متر، وضربه في −10/ln10 يعطي 0.18 dB/m وهو المعامل نفسه.",
  expEn:"Worked example, step by step: a fibre of attenuation 0.18 dB/m launched at 10 mW. At 5 m total loss is 0.9 dB, so output is 10×10 to the −0.09, about 8.13 mW. At 15 m loss is 2.7 dB and output about 5.37 mW. The logarithms are 2.095 and 1.681, the slope between them (1.681−2.095)/10 = −0.0414 per metre, and multiplying by −10/ln10 gives 0.18 dB/m, the coefficient itself.",
  aAr:"افتراضات النموذج وحدوده: الإطلاق داخل مخروط القبول كله، فلا فقد اقتران عند المدخل يخلط بالميل. والليف مستقيم الانحناءات لطيفة، فالانحناء الحاد يسرّب الضوء ويضيف توهينًا ليس من المادة. والتوهين ثابت على طول الليف وعند طول موجي الليزر، وهو في الحقيقة يتغير مع الطول الموجي تغيرًا حادًا، ولهذا تعمل الاتصالات في نوافذ أطوال موجية مختارة.",
  aEn:"Assumptions and limits: the launch lies wholly inside the acceptance cone, so no coupling loss at the entrance mixes into the slope. Bends are gentle; a sharp bend leaks light and adds loss not from the material. Attenuation is constant along the fibre and at the laser wavelength, while in truth it varies sharply with wavelength, which is why communications work in chosen wavelength windows.",
  mAr:"أخطاء شائعة: توقع خط مستقيم للقدرة نفسها ضد الطول. والخلط بين الديسيبل الكلي ومعامله لكل متر. والظن أن NA زاوية بوحدة الدرجة. ونسيان أن نصف القدرة يقابل نحو 3 dB لا 5 dB، فالديسيبل لوغاريتمي النسبة لا كسر خطي منها.",
  mEn:"Common mistakes: expecting a straight line for power itself against length. Confusing total decibels with the coefficient per metre. Thinking NA is an angle in degrees. Forgetting half power is about 3 dB, not 5 dB, for the decibel is a logarithmic ratio, not a linear fraction of it."},
 quiz:[
  ["ليف فتحته العددية 0.50 في الهواء. زاوية قبوله؟",["30 درجة","60 درجة","0.50 درجة"],0,"جيب زاوية القبول يساوي NA = 0.50 فالزاوية 30 درجة."],
  ["قدرة خرج ليف نقصت إلى النصف. التوهين الكلي؟",["نحو 3 dB","5 dB","10 dB"],0,"10×log10(2) يساوي نحو 3.01 dB."],
  ["ليه بنرسم ln P ضد الطول بدل P نفسها؟",["لأن اللوغاريتم يجمّل الرسم","لأن التوهين أسي فاللوغاريتم يحوله خطًا مستقيمًا ميله يعطي المعامل","لأن مقياس القدرة لوغاريتمي"],1,"الفقد النسبي الثابت لكل متر يعطي أسيًا، واللوغاريتم يستقيم به خطًا."],
  ["فتحة عددية NA = 0.50 في الهواء. زاوية القبول؟", ["30°", "60°", "15°"], 0, "sin θa = NA = 0.50 فالزاوية 30°."],
  ["توهين 0.20 dB/m وطول 10 m. فقد القدرة؟", ["2.0 dB", "0.20 dB", "20 dB"], 0, "الفقد = αL = 0.20×10 = 2.0 dB."]],
 quizEn:[
  ["A fibre of numerical aperture 0.50 in air. Its acceptance angle?",["30 degrees","60 degrees","0.50 degrees"],0,"Sine of the acceptance angle equals NA = 0.50, so the angle is 30 degrees."],
  ["A fibre output power fell to half. The total loss?",["About 3 dB","5 dB","10 dB"],0,"10×log10(2) is about 3.01 dB."],
  ["Why plot ln P against length instead of P itself?",["The logarithm beautifies the graph","Attenuation is exponential so the logarithm straightens it into a line whose slope gives the coefficient","The power meter is logarithmic"],1,"Constant fractional loss per metre gives an exponential, and the logarithm straightens it."],
  ["Numerical aperture NA = 0.50 in air. Acceptance angle?", ["30°", "60°", "15°"], 0, "sin θa = NA = 0.50, so θa = 30°."],
  ["Attenuation 0.20 dB/m over 10 m gives a power loss of?", ["2.0 dB", "0.20 dB", "20 dB"], 0, "Loss = αL = 0.20×10 = 2.0 dB."]],
 choice:{q:"ليف توهينه 0.25 dB/m وإطلاقه 10 mW. خرجه بعد 8 أمتار تقريبًا؟",opts:["6.3 mW","8.0 mW","5.0 mW"],ans:0,
  ex:"التوهين الكلي 2 dB فالخرج 10×10 أس −0.2 يساوي نحو 6.3 mW."},
 choiceEn:{q:"A fibre of attenuation 0.25 dB/m launched at 10 mW. Its output after 8 m is about?",opts:["6.3 mW","8.0 mW","5.0 mW"],ans:0,
  ex:"Total loss 2 dB, so output 10×10 to the −0.2 is about 6.3 mW."}
});
})();
