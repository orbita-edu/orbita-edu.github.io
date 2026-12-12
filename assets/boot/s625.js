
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
 titleEn:"Fibre Optics: Numerical Aperture and Attenuation",
 goalAr:"تطلق ليزرًا قدرته المعلنة 10.00 mW داخل ليف بلاستيكي فتحته العددية المعلنة NA = 0.50، وتغيّر طول الليف على درجات متباعدة وتقرأ قدرة الخرج على مقياس القدرة وتكتبها بنفسك. ترسم ln P مقابل الطول L فيخرج خط مستقيم ميله −α·ln10/10، فتستخرج معامل التوهين α = −الميل×10/ln10 بالديسيبل لكل متر، وتقارنه بالمقبول لهذا الليف.",
 goalEn:"Launch a laser of stated power 10.00 mW into a plastic fibre of stated numerical aperture NA = 0.50, step the fibre length over well-spread values, read the output power on the power meter and type it yourself. Plot ln P against length L: the straight line has slope −alpha·ln10/10, so you extract the attenuation coefficient alpha = −slope×10/ln10 in decibels per metre and compare it with the accepted value for this fibre.",
 topicsAr:["الانعكاس الكلي داخل الليف والفتحة العددية","زاوية القبول ومخروط الإطلاق","التوهين بالديسيبل لكل متر","استخراج معامل التوهين من ميل خط"],
 formula:"NA = \\sqrt{n_1^2-n_2^2} \\qquad P(L)=P_0\\,10^{-\\alpha L/10}",
 settings:[2,4,6,8,10,12,14,16],setShort:"L",fmtX:function(x){return x.toFixed(0)+" m";},
 setTitleAr:"طول الليف",setTitleEn:"Fibre length",
 readTitle:"Output power",readUnit:"mW",readMin:0,readMax:12,res:0.01,scatter:0.0025,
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
  ["ليه بنرسم ln P ضد الطول بدل P نفسها؟",["لأن اللوغاريتم يجمّل الرسم","لأن التوهين أسي فاللوغاريتم يحوله خطًا مستقيمًا ميله يعطي المعامل","لأن مقياس القدرة لوغاريتمي"],1,"الفقد النسبي الثابت لكل متر يعطي أسيًا، واللوغاريتم يستقيم به خطًا."]],
 quizEn:[
  ["A fibre of numerical aperture 0.50 in air. Its acceptance angle?",["30 degrees","60 degrees","0.50 degrees"],0,"Sine of the acceptance angle equals NA = 0.50, so the angle is 30 degrees."],
  ["A fibre output power fell to half. The total loss?",["About 3 dB","5 dB","10 dB"],0,"10×log10(2) is about 3.01 dB."],
  ["Why plot ln P against length instead of P itself?",["The logarithm beautifies the graph","Attenuation is exponential so the logarithm straightens it into a line whose slope gives the coefficient","The power meter is logarithmic"],1,"Constant fractional loss per metre gives an exponential, and the logarithm straightens it."]],
 choice:{q:"ليف توهينه 0.25 dB/m وإطلاقه 10 mW. خرجه بعد 8 أمتار تقريبًا؟",opts:["6.3 mW","8.0 mW","5.0 mW"],ans:0,
  ex:"التوهين الكلي 2 dB فالخرج 10×10 أس −0.2 يساوي نحو 6.3 mW."},
 choiceEn:{q:"A fibre of attenuation 0.25 dB/m launched at 10 mW. Its output after 8 m is about?",opts:["6.3 mW","8.0 mW","5.0 mW"],ans:0,
  ex:"Total loss 2 dB, so output 10×10 to the −0.2 is about 6.3 mW."}
});

/* ================= 112: Absorption spectroscopy — Beer-Lambert ================= */
EXPS.push({
 n:112,lab:"بصريات",lvl:1,spec:"optics",bookTag:"Hecht · Spectroscopy",
 titleAr:"مطيافية الامتصاص وقانون بير-لامبرت",
 titleEn:"Absorption Spectroscopy and the Beer–Lambert Law",
 goalAr:"تمرّر شعاعًا أحادي اللون عبر كوفيت طول مساره المعلن 1.00 cm فيه محلول صبغة، وتغيّر تركيز المحلول على درجات متباعدة وتقرأ الامتصاصية على المطياف وتكتبها بنفسك. ترسم الامتصاصية مقابل التركيز فيخرج ميل الخط بمعامل الامتصاص المولاري للصبغة، وتقارنه بالمقبول لها.",
 goalEn:"Pass a monochromatic beam through a cuvette of stated path length 1.00 cm holding a dye solution, step the concentration over well-spread values, read the absorbance on the spectrophotometer and type it yourself. Plot absorbance against concentration so the slope gives the dye molar absorptivity, compared with the accepted value for it.",
 topicsAr:["الامتصاصية والعبورية وعلاقتهما اللوغاريتمية","قانون بير-لامبرت وطول المسار","معامل الامتصاص المولاري بصمة الصبغة","استخراج المعامل من ميل خط"],
 formula:"A = \\varepsilon\\,l\\,c \\qquad A = -\\log_{10} T",
 settings:[10,20,30,40,50,60,70,80],setShort:"c",fmtX:function(x){return x+" µM";},
 setTitleAr:"تركيز المحلول",setTitleEn:"Solution concentration",
 readTitle:"Absorbance",readUnit:"AU",readMin:0,readMax:2,res:0.005,scatterAbs:0.002,
 samples:[
  {key:"a",eps:8500,nameAr:"الصبغة أ",nameEn:"Dye A"},
  {key:"b",eps:12000,nameAr:"الصبغة ب",nameEn:"Dye B"},
  {key:"c",eps:16000,nameAr:"الصبغة ج",nameEn:"Dye C"}],
 trueRead:function(sm,x){return sm.eps*1.0*x*1e-6;},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"التركيز c (µmol/L)",xEn:"Concentration c (µmol/L)",
   yAr:"الامتصاصية A",yEn:"Absorbance A",
   xMin:0,xMax:90,yMin:0,yMax:1.5,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);}},
 graphIntroAr:" : الامتصاصية ضد التركيز",graphIntroEn:" : absorbance against concentration",
 colsAr:["القياس","التركيز c (µM)","الامتصاصية A","العبورية T (%)","الحالة",""],
 colsEn:["Run","Concentration c (µM)","Absorbance A","Transmittance T (%)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(3),(100*Math.pow(10,-r.read)).toFixed(1)];},
 tableAr:"، والتركيز من ضبطك والامتصاصية من كتابتك أنت، والرسم الامتصاصية ضد التركيز وميله معامل الامتصاص المولاري في طول المسار المعلن.",
 tableEn:", the concentration from your setting and the absorbance typed by you, the graph of absorbance against concentration whose slope is the molar absorptivity times the stated path length.",
 gateHintAr:"وزّع التراكيز من 10 إلى 80 ميكرومولار حتى يثبت الميل عبر المدى كله.",
 gateHintEn:"Spread the concentrations from 10 to 80 micromolar so the slope is pinned across the whole range.",
 ariaAr:"مساحة عمل المطيافية: مصدر أحادي اللون وشعاع يمر بكوفيت محلول ملون إلى كاشف، وشاشة امتصاصية. شغّل الطاقة، واضبط التركيز، واقرأ الامتصاصية واكتبها بالكيباد.",
 ariaEn:"The spectroscopy workspace: a monochromatic source and beam passing through a coloured solution cuvette to a detector, with an absorbance display. Switch the power on, set the concentration, read the absorbance and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط تركيز المحلول، واقرأ الامتصاصية على شاشة المطياف واكتبها بالكيباد عند ستة تراكيز مختلفة على الأقل.",
 hintEn:"Switch the power on, set the solution concentration, read the absorbance on the spectrophotometer display and type it on the keypad at six different concentrations at least.",
 keypadAr:"اقرأ الامتصاصية على شاشة المطياف لأقرب 0.005 واكتبها بنفسك؛ تتسجل كما كتبتها.",
 keypadEn:"Read the absorbance on the spectrophotometer display to the nearest 0.005 and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   var A=st.on?st.read:0,frac=Math.min(1,A/1.3);
   s+=H.box(p,36,120,150,110,"SOURCE","monochromatic");
   s+=H.led(111,165,st.on,"#7ec8ff");
   s+='<path d="M186 175 L300 175" stroke="#7ec8ff" stroke-width="5" opacity="'+(st.on?0.95:0.15)+'"/>';
   /* cuvette with coloured solution, darker with concentration */
   s+='<g><rect x="300" y="110" width="86" height="150" rx="6" fill="rgba(160,200,230,0.14)" stroke="#9fb0bd" stroke-width="2"/>'
     +'<rect x="306" y="'+(150-frac*24)+'" width="74" height="'+(104+frac*24)+'" fill="rgba(190,60,140,'+(0.18+0.72*frac)+')"/>'
     +'<path d="M300 175 L386 175" stroke="#7ec8ff" stroke-width="5" opacity="'+(st.on?0.9:0.12)+'"/></g>';
   s+=txt(343,288,"cuvette · l = 1.00 cm","#c9d4de",12);
   s+=txt(343,96,L(sm.nameAr,sm.nameEn)+" · c = "+st.x+" µM","#f0b93e",13);
   var outOp=st.on?Math.max(0.06,Math.pow(10,-A)):0.1;
   s+='<path d="M386 175 L470 175" stroke="#7ec8ff" stroke-width="5" opacity="'+outOp+'"/>';
   s+=H.box(p,470,120,110,110,"DETECTOR",st.on?("T = "+(100*Math.pow(10,-A)).toFixed(0)+" %"):"dark");
   s+=disp(p,300,318,280,104,"ABSORBANCE · A",st.on?st.read.toFixed(3):"— —","AU · LC 0.005");
   s+=H.box(p,36,318,230,64,L("اللون يعمق مع التركيز","COLOUR DEEPENS WITH c"),L("العبورية تنقص أسيًا","transmittance falls exponentially"));
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"ε",value:fit.slope*1e6,unit:"L/(mol·cm)",accepted:sm.eps};},
 xrows:function(fit,out,sm){return[
   ["ميل خط الامتصاصية ضد التركيز بالميكرومولار","The slope of absorbance against concentration in micromolar","slope = "+fit.slope.toFixed(5)+" /µM"],
   ["مقطع الخط، ويقترب من الصفر عند تركيز صفر","The intercept, approaching zero at zero concentration","intercept = "+fit.inter.toFixed(3)],
   ["التعويض: معامل الامتصاص المولاري من الميل وطول المسار","Substituting: molar absorptivity from slope and path length","ε = slope×10⁶/l = "+Math.round(out.value)+" L/(mol·cm)"]];},
 explainAr:function(out,err,sm){return "مرّرت شعاعًا أحادي اللون عبر كوفيت مساره المعلن 1.00 cm فيه "+sm.nameAr+" وقرأت الامتصاصية وكتبتها بنفسك عند ستة تراكيز مختلفة على الأقل. رسم الامتصاصية ضد التركيز أعطى خطًا من الأصل ميله يعطي معامل الامتصاص المولاري "+Math.round(out.value)+" L/(mol·cm) ضد المقبول "+out.accepted+" بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الامتصاصية خطية في التركيز والمسار معًا، فتصبح قياسًا كميًا للتركيز المجهول بعد المعايرة.";},
 explainEn:function(out,err,sm){return "You passed a monochromatic beam through a cuvette of stated 1.00 cm path holding "+sm.nameEn.toLowerCase()+" and read and typed the absorbance yourself at six different concentrations at least. Plotting absorbance against concentration gave a line through the origin whose slope gives the molar absorptivity "+Math.round(out.value)+" L/(mol cm) against the accepted "+out.accepted+", an error of "+err.toFixed(2)+" percent. The lesson: absorbance is linear in concentration and path together, becoming a quantitative measure of unknown concentration after calibration.";},
 reportCols:{x:["التركيز c (µM)","Concentration c (µM)"],read:["الامتصاصية A","Absorbance A"]},
 instr:{
  aimAr:"استخراج معامل الامتصاص المولاري لصبغة من ميل خط الامتصاصية ضد التركيز بقانون بير-لامبرت.",
  aimEn:"To extract a dye molar absorptivity from the slope of absorbance against concentration by the Beer–Lambert law.",
  ideaAr:"كل جزيء صبغة في طريق الشعاع فرصة امتصاص، فالعبورية تنقص أسيًا مع التركيز وطول المسار، ولوغاريتمها السالب وهو الامتصاصية يتناسب خطيًا معهما معًا: A = εlc. معامل الامتصاص المولاري ε بصمة الصبغة عند هذا الطول الموجي.",
  ideaEn:"Every dye molecule in the beam path is an absorption chance, so transmittance falls exponentially with concentration and path length, and its negative logarithm, the absorbance, is linear in both together: A = epsilon l c. The molar absorptivity epsilon is the dye fingerprint at this wavelength.",
  worksAr:"طول مسار الكوفيت معلن 1.00 cm والشعاع أحادي اللون عند قمة امتصاص الصبغة. عند كل تركيز تقرأ الامتصاصية لأقرب 0.005 وتكتبها، وترى لون المحلول يعمق والعبورية تنقص في المشهد.",
  worksEn:"The cuvette path length is stated 1.00 cm and the beam monochromatic at the dye absorption peak. At each concentration you read the absorbance to the nearest 0.005 and type it, watching the solution colour deepen and transmittance fall in the scene.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، والتركيز من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب الامتصاصية كما قرأتها.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, concentration from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the absorbance as read.",
  stepsAr:["بدّل الصبغة من قائمة العينات في الدوك، وصفوف كل صبغة محفوظة كما تركتها، وإكمال أي صبغة واحدة يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يمر الشعاع بالكوفيت وتعرض الشاشة الامتصاصية.",
   "اضبط تركيز المحلول من الوسادات أو القائمة، ولاحظ عمق اللون ونقص العبورية عند الكاشف.",
   "اقرأ الامتصاصية واكتبها بالكيباد، وكرر عند ستة تراكيز مختلفة على الأقل موزعة من 10 إلى 80 ميكرومولار؛ فالتركيز المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: الامتصاصية ضد التركيز وخط ميله يعطي معامل الامتصاص المولاري، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the dye from the dock sample popover; every dye keeps its own preserved rows, and completing any one dye is enough.",
   "Switch the power on by tapping its switch in the scene until the beam passes through the cuvette and the display shows absorbance.",
   "Set the solution concentration from the pads or the menu, watching the colour deepen and transmittance fall at the detector.",
   "Read the absorbance and type it on the keypad, repeating at six different concentrations at least spread from 10 to 80 micromolar; a repeated concentration is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: absorbance against concentration with a line whose slope gives the molar absorptivity, then press the finish button."],
  extractAr:"من أرقامك أنت: خط الامتصاصية ضد التركيز ميله εl، وبطول المسار المعلن 1.00 cm يخرج معامل الامتصاص المولاري، ويقارن بالمقبول لهذه الصبغة ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the absorbance against concentration line has slope epsilon l, and with the stated 1.00 cm path the molar absorptivity comes out, compared with the accepted value for this dye with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: الخلط بين الامتصاصية والعبورية، فالأولى لوغاريتم سالب للثانية. ونسيان تحويل الميكرومولار إلى مولار عند حساب ε فيخرج بمرتبة عشرية خاطئة. والقياس عند امتصاصية عالية جدًا حيث يضيع الضوء في الضوضاء. وترك بصمات على جدار الكوفيت تضيف امتصاصًا زائفًا يظهر مقطعًا غير صفري.",
  watchEn:"Common mistakes: confusing absorbance with transmittance; the first is the negative logarithm of the second. Forgetting to convert micromolar to molar when computing epsilon, erring by orders of magnitude. Measuring at very high absorbance where light is lost in noise. Leaving fingerprints on the cuvette wall adding false absorbance that shows as a non-zero intercept."},
 prep:{
  methodAr:["شغّل الطاقة واضبط تركيز المحلول.","اقرأ الامتصاصية على الشاشة واكتبها بالكيباد.","كرر عند ستة تراكيز متباعدة وارسم الامتصاصية ضد التركيز واستخرج ε من الميل."],
  methodEn:["Switch the power on and set the solution concentration.","Read the absorbance on the display and type it on the keypad.","Repeat at six spread concentrations, plot absorbance against concentration and extract epsilon from the slope."],
  objAr:["فهم قانون بير-لامبرت وخطية الامتصاصية.","التمييز بين الامتصاصية والعبورية لوغاريتميًا.","استخراج معامل امتصاص مولاري من ميل خط."],
  objEn:["Understand the Beer–Lambert law and absorbance linearity.","Distinguish absorbance from transmittance logarithmically.","Extract a molar absorptivity from a line slope."],
  princAr:"الامتصاصية تساوي معامل الامتصاص المولاري في طول المسار في التركيز، فهي خط مستقيم في التركيز ميله εl عند مسار ثابت.",
  princEn:"Absorbance equals molar absorptivity times path length times concentration, a straight line in concentration of slope epsilon l at fixed path.",
  predQAr:"محلول امتصاصيته 0.30 عند تركيز معين. لو ضاعفت التركيز، الامتصاصية والعبورية؟",
  predQEn:"A solution has absorbance 0.30 at some concentration. Doubling the concentration gives absorbance and transmittance?",
  predOptsAr:["A = 0.60 والعبورية نحو 25 بالمئة","A = 0.60 والعبورية 40 بالمئة بالطرح","A تبقى 0.30"],
  predOptsEn:["A = 0.60 and transmittance about 25 percent","A = 0.60 and transmittance 40 percent by subtraction","A stays 0.30"],
  predVerdAr:["توقعك: A = 0.60 والعبورية 25 بالمئة، وهو الصواب: الامتصاصية تتضاعف خطيًا والعبورية تتربّع لأنها لوغاريتمية.",
   "توقعك: عبورية بالطرح. العبورية عند A = 0.30 نحو 50 بالمئة، ومضاعفة التركيز تربّعها إلى 25 بالمئة لا تطرح منها.",
   "توقعك: ثبات الامتصاصية. جزيئات أكثر في الطريق تعني امتصاصًا أكبر، فالامتصاصية تتناسب مع التركيز."],
  predVerdEn:["Your prediction: A = 0.60 and transmittance 25 percent, and that is right: absorbance doubles linearly and transmittance squares because it is logarithmic.",
   "Your prediction: transmittance by subtraction. At A = 0.30 transmittance is about 50 percent, and doubling concentration squares it to 25 percent, not subtracts.",
   "Your prediction: absorbance stays. More molecules in the path mean more absorption; absorbance is proportional to concentration."],
  guideAr:"هدفك معامل الامتصاص المولاري للصبغة من ميل رسم الامتصاصية ضد التركيز عند مسار معلن 1.00 cm.",
  guideEn:"Your goal is the dye molar absorptivity from the slope of absorbance against concentration at the stated 1.00 cm path.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض لمعامل الامتصاص من الميل.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for molar absorptivity from the slope."},
 theory:{
  sAr:"حين يمر ضوء أحادي اللون بمحلول ملون، كل جزيء صبغة يقابله الشعاع قد يمتص فوتونًا ويرتفع إلكترونه إلى مستوى أعلى، فيخرج الشعاع أضعف مما دخل. العبورية هي نسبة الخارج إلى الداخل، والامتصاصية لوغاريتمها السالب، وقانون بير-لامبرت يقول إن الامتصاصية تتناسب مع تركيز المحلول وطول المسار معًا. بهذا يصبح الضوء ميزانًا كيميائيًا: تقيس الامتصاصية فتعرف التركيز، وهو أساس التحليل الكمي في مختبرات الكيمياء والطب والبيئة.",
  sEn:"When monochromatic light passes through a coloured solution, every dye molecule the beam meets may absorb a photon and lift an electron to a higher level, so the beam leaves weaker than it entered. Transmittance is the ratio of leaving to entering, absorbance its negative logarithm, and the Beer–Lambert law says absorbance is proportional to concentration and path length together. Light thus becomes a chemical balance: measure absorbance and you know concentration, the basis of quantitative analysis in chemistry, medical and environmental laboratories.",
  fx:"A = -\\log_{10} T = \\varepsilon\\,l\\,c",
  fpAr:"الامتصاصية سالب اللوغاريتم العشري للعبورية وتساوي معامل الامتصاص المولاري في طول المسار في التركيز",
  fpEn:"Absorbance is minus the base-ten logarithm of transmittance and equals molar absorptivity times path length times concentration",
  dAr:"طول المسار معلن 1.00 cm والتركيز بالميكرومولار على درجات المنصة ويُحوّل إلى مولار عند حساب ε بوحدة L/(mol·cm). الامتصاصية بلا وحدة وتُقرأ لأقرب 0.005. معامل الامتصاص المولاري مخفي حتى الاستخراج ويختلف بين الصبغات الثلاث، وإكمال أي صبغة واحدة يحقق الهدف. القياس عند قمة امتصاص الصبغة حيث ε أكبر ما يكون والحساسية أعلى ما تكون.",
  dEn:"Path length is stated 1.00 cm and concentration in micromolar on the bench steps, converted to molar when computing epsilon in L/(mol cm). Absorbance is dimensionless and read to the nearest 0.005. Molar absorptivity is hidden until extraction and differs among the three dyes, and completing any one dye meets the goal. Measurement is at the dye absorption peak where epsilon and sensitivity are greatest.",
  derAr:"اشتقاق القانون: شريحة رقيقة من المحلول سمكها dx فيها جزيئات بعدد يتناسب مع التركيز، فتفقد الشريحة نسبة من الشدة تتناسب مع التركيز والسمك معًا. تكامل هذه المعادلة التفاضلية على طول المسار يعطي عبورية أسية، وأخذ سالب اللوغاريتم العشري يحولها إلى خطية في التركيز والمسار. ثابت التناسب ε يجمع قوة امتصاص الجزيء الواحد عند هذا الطول الموجي، ولذلك هو بصمة المادة لا خاصية الجهاز.",
  derEn:"Deriving the law: a thin slice of solution of thickness dx holds molecules in number proportional to concentration, so the slice loses a fraction of intensity proportional to concentration and thickness together. Integrating this differential equation over the path gives exponential transmittance, and taking minus the base-ten logarithm makes it linear in concentration and path. The proportionality constant epsilon gathers one molecule's absorption strength at this wavelength, so it is the substance fingerprint, not an instrument property.",
  expAr:"مثال محلول خطوة بخطوة: صبغة معاملها 12000 L/(mol·cm) في كوفيت 1.00 cm وتركيزها 50 ميكرومولار أي 50×10 أس −6 مولار. الامتصاصية = 12000×1×50×10 أس −6 = 0.60، والعبورية 10 أس −0.60 تساوي نحو 25 بالمئة. عند 25 ميكرومولار الامتصاصية 0.30 والعبورية نحو 50 بالمئة: نصف التركيز نصف الامتصاصية، لكن العبورية تتربّع ولا تتضاعف.",
  expEn:"Worked example, step by step: a dye of absorptivity 12000 L/(mol cm) in a 1.00 cm cuvette at 50 micromolar, that is 50×10 to the −6 molar. Absorbance = 12000×1×50×10 to the −6 = 0.60, and transmittance ten to the −0.60 is about 25 percent. At 25 micromolar absorbance is 0.30 and transmittance about 50 percent: half the concentration halves absorbance, but transmittance squares rather than doubles.",
  aAr:"افتراضات القانون وحدوده: شعاع أحادي اللون فعلًا، فالضوء العريض الطيف ينحني به الخط لأن كل طول موجي له ε مختلف. ومحلول مخفف لا تتفاعل جزيئاته ولا تتجمع، فعند التراكيز العالية تنحرف الخطية. ولا تشتت ولا فلورة تعيد إصدار الضوء نحو الكاشف. داخل هذه الحدود القانون دقيق حتى يصلح أساسًا لأجهزة تحليل تجارية.",
  aEn:"Assumptions and limits: a truly monochromatic beam, for broad-spectrum light bends the line because each wavelength has a different epsilon. A dilute solution whose molecules neither react nor aggregate; at high concentrations linearity deviates. No scattering or fluorescence re-emitting light toward the detector. Inside these limits the law is precise enough to found commercial analysers.",
  mAr:"أخطاء شائعة: معاملة العبورية كأنها خطية في التركيز. ونسيان تحويل الميكرومولار. والقياس بعيدًا عن قمة الامتصاص فتضعف الحساسية. واعتبار مقطع غير صفري من بصمة كوفيت جزءًا من القانون، وهو خطأ تحضير يعالج بالتنظيف والمعايرة بالمحلول الفارغ.",
  mEn:"Common mistakes: treating transmittance as linear in concentration. Forgetting the micromolar conversion. Measuring away from the absorption peak, weakening sensitivity. Taking a non-zero intercept from a cuvette fingerprint as part of the law; it is a preparation error cured by cleaning and blank calibration."},
 quiz:[
  ["صبغة ε لها 12000 L/(mol·cm) في كوفيت 1 cm وتركيز 25 µM. الامتصاصية؟",["0.30","3.0","0.03"],0,"A = 12000×1×25×10 أس −6 = 0.30."],
  ["امتصاصية محلول 1.0 تعني عبورية؟",["10 بالمئة","50 بالمئة","صفرًا"],0,"العبورية 10 أس −1 تساوي 0.10 أي 10 بالمئة."],
  ["ليه بنقيس عند قمة امتصاص الصبغة؟",["لأن اللون أجمل هناك","لأن ε أكبر ما يكون فالحساسية للتركيز أعلى ما تكون","لأن القانون لا يعمل إلا هناك"],1,"عند القمة معامل الامتصاص أعظم، فتغير التركيز الصغير يعطي تغير امتصاصية أكبر."]],
 quizEn:[
  ["A dye of epsilon 12000 L/(mol cm) in a 1 cm cuvette at 25 µM. Absorbance?",["0.30","3.0","0.03"],0,"A = 12000×1×25×10 to the −6 = 0.30."],
  ["Absorbance 1.0 means transmittance?",["10 percent","50 percent","Zero"],0,"Transmittance ten to the −1 equals 0.10, that is 10 percent."],
  ["Why measure at the dye absorption peak?",["The colour is prettiest there","Epsilon is greatest there so sensitivity to concentration is highest","The law works only there"],1,"At the peak absorptivity is maximal, so a small concentration change gives a larger absorbance change."]],
 choice:{q:"محلول امتصاصيته 0.60 وعبوريته تقريبًا؟",opts:["25 بالمئة","40 بالمئة","60 بالمئة"],ans:0,
  ex:"العبورية 10 أس −0.60 تساوي نحو 0.25 أي 25 بالمئة."},
 choiceEn:{q:"A solution of absorbance 0.60 has transmittance about?",opts:["25 percent","40 percent","60 percent"],ans:0,
  ex:"Transmittance ten to the −0.60 is about 0.25, that is 25 percent."}
});

/* ================= 113: Rankine cycle — steam power plant ================= */
EXPS.push({
 n:113,lab:"حرارة وخواص المادة",lvl:2,spec:"heat",bookTag:"Cengel · Rankine",
 titleAr:"دورة رانكين ومحطة قوى بخارية",
 titleEn:"Rankine Cycle and Steam Power Plant",
 goalAr:"تشغّل محطة بخارية مصغرة: تغيّر معدل الحرارة الداخلة إلى الغلاية على درجات متباعدة وتقرأ قدرة الخرج الكهربائية على العداد وتكتبها بنفسك. ترسم قدرة الخرج مقابل الحرارة الداخلة فيخرج ميل الخط بكفاءة المحطة الحرارية، وتقارنها بالمقبولة لهذه المحطة وبحد كارنو بين حرارتي الغلاية والمكثف المعلنتين.",
 goalEn:"Run a miniature steam plant: step the heat input rate to the boiler over well-spread values, read the electric output power on the meter and type it yourself. Plot output power against heat input so the slope gives the plant thermal efficiency, compared with the accepted value for this plant and with the Carnot limit between the stated boiler and condenser temperatures.",
 topicsAr:["مكونات دورة رانكين الأربعة","الكفاءة الحرارية وميل خط القدرة","حد كارنو بين مصدرين حراريين","خسائر المحطة ومقطع الخط"],
 formula:"\\eta_{th} = \\dfrac{W_{net}}{Q_{in}} \\qquad \\eta_{Carnot} = 1-\\dfrac{T_L}{T_H}",
 settings:[20,30,40,50,60,70,80,90],setShort:"Qin",fmtX:function(x){return x+" kW";},
 setTitleAr:"معدل الحرارة الداخلة للغلاية",setTitleEn:"Boiler heat input rate",
 readTitle:"Electric output power",readUnit:"kW",readMin:0,readMax:50,res:0.1,scatter:0.004,
 samples:[
  {key:"a",eta:0.32,nameAr:"المحطة أ",nameEn:"Plant A"},
  {key:"b",eta:0.38,nameAr:"المحطة ب",nameEn:"Plant B"},
  {key:"c",eta:0.44,nameAr:"المحطة ج",nameEn:"Plant C"}],
 trueRead:function(sm,x){return sm.eta*x-1.5;},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"الحرارة الداخلة Qin (kW)",xEn:"Heat input Qin (kW)",
   yAr:"قدرة الخرج W (kW)",yEn:"Output power W (kW)",
   xMin:0,xMax:100,yMin:0,yMax:42,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : قدرة الخرج ضد الحرارة الداخلة",graphIntroEn:" : output power against heat input",
 colsAr:["القياس","الحرارة الداخلة (kW)","قدرة الخرج (kW)","الحرارة المرفوضة (kW)","الحالة",""],
 colsEn:["Run","Heat input (kW)","Output power (kW)","Rejected heat (kW)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(1),(r.x-r.read).toFixed(1)];},
 tableAr:"، والحرارة الداخلة من ضبطك وقدرة الخرج من كتابتك أنت، والرسم قدرة الخرج ضد الحرارة الداخلة وميله الكفاءة الحرارية ومقطعه خسائر ثابتة.",
 tableEn:", the heat input from your setting and the output power typed by you, the graph of output against heat input whose slope is the thermal efficiency and intercept fixed losses.",
 gateHintAr:"وزّع الحرارة الداخلة من 20 إلى 90 كيلوواط حتى ينفصل الميل عن مقطع الخسائر.",
 gateHintEn:"Spread the heat input from 20 to 90 kW so the slope separates from the loss intercept.",
 ariaAr:"مساحة عمل محطة رانكين: غلاية وتوربينة ومكثف ومضخة في دورة مغلقة وعداد قدرة خرج. شغّل الطاقة، واضبط الحرارة الداخلة، واقرأ قدرة الخرج واكتبها بالكيباد.",
 ariaEn:"The Rankine plant workspace: boiler, turbine, condenser and pump in a closed cycle with an output power meter. Switch the power on, set the heat input, read the output power and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط معدل الحرارة الداخلة للغلاية، واقرأ قدرة الخرج واكتبها بالكيباد عند ستة معدلات مختلفة على الأقل.",
 hintEn:"Switch the power on, set the boiler heat input rate, read the output power and type it on the keypad at six different rates at least.",
 keypadAr:"اقرأ قدرة الخرج الكهربائية على العداد الرقمي لأقرب 0.1 kW واكتبها بنفسك؛ تتسجل كما كتبتها.",
 keypadEn:"Read the electric output power on the digital meter to the nearest 0.1 kW and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   var flow=st.on?0.95:0.3;
   s+=H.box(p,60,110,150,100,"BOILER","TH = 540 °C");
   s+=H.led(135,160,st.on,"#ff9a3e");
   s+=H.box(p,330,110,150,100,"TURBINE","steam expands");
   s+='<circle cx="405" cy="160" r="26" fill="none" stroke="#5ef2c0" stroke-width="4" opacity="'+flow+'"/>'
     +'<path d="M405 134 L405 186 M379 160 L431 160" stroke="#5ef2c0" stroke-width="4" opacity="'+flow+'"/>';
   s+=H.box(p,330,270,150,90,"CONDENSER","TL = 35 °C");
   s+=H.box(p,60,270,150,90,"PUMP","liquid back");
   s+='<path d="M210 140 L330 140" stroke="#ff7a6e" stroke-width="5" opacity="'+flow+'"/>'
     +'<path d="M405 210 L405 270" stroke="#f0b93e" stroke-width="5" opacity="'+flow+'"/>'
     +'<path d="M330 315 L210 315" stroke="#7ec8ff" stroke-width="5" opacity="'+flow+'"/>'
     +'<path d="M135 270 L135 210" stroke="#7ec8ff" stroke-width="5" opacity="'+flow+'"/>';
   s+=txt(270,128,"Qin = "+st.x+" kW","#f0b93e",13);
   s+=txt(270,300,L("حرارة مرفوضة للمكثف","heat rejected to condenser"),"#7ec8ff",11);
   s+=disp(p,510,250,180,104,"OUTPUT · W",st.on?st.read.toFixed(1):"— —","kW · LC 0.1 kW");
   s+=txt(600,140,L(sm.nameAr,sm.nameEn),"#c9d4de",13);
   s+=txt(600,166,"ηCarnot = 62 %","#9fb0bd",12);
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"η",value:fit.slope,unit:"",accepted:sm.eta};},
 xrows:function(fit,out,sm){return[
   ["ميل خط قدرة الخرج ضد الحرارة الداخلة، وهو الكفاءة الحرارية","The slope of output power against heat input, the thermal efficiency","slope = "+fit.slope.toFixed(4)],
   ["مقطع الخط، وهو خسائر ثابتة لا تتغير مع الحمل","The intercept, fixed losses independent of load","intercept = "+fit.inter.toFixed(2)+" kW"],
   ["التعويض: الكفاءة المستخرجة ونسبتها من حد كارنو 62 بالمئة","Substituting: extracted efficiency and its fraction of the 62 percent Carnot limit","η = "+(out.value*100).toFixed(1)+" % = "+(out.value/0.62*100).toFixed(0)+" % of Carnot"]];},
 explainAr:function(out,err,sm){return "شغّلت "+sm.nameAr+" عند ستة معدلات حرارة داخلة مختلفة على الأقل وقرأت قدرة الخرج وكتبتها بنفسك. رسم الخرج ضد الداخل أعطى خطًا ميله الكفاءة الحرارية "+(out.value*100).toFixed(1)+" بالمئة ضد المقبولة "+(out.accepted*100).toFixed(0)+" بالمئة بنسبة خطأ "+err.toFixed(2)+" بالمئة، وهي دون حد كارنو 62 بالمئة بين 540 و35 درجة كما يفرض القانون الثاني. الدرس: أغلب حرارة الوقود تخرج مرفوضة في المكثف، والكفاءة ميل خط لا نسبة نقطة واحدة تخلط الخسائر الثابتة.";},
 explainEn:function(out,err,sm){return "You ran "+sm.nameEn.toLowerCase()+" at six different heat input rates at least, reading and typing the output power yourself. Plotting output against input gave a line whose slope is the thermal efficiency "+(out.value*100).toFixed(1)+" percent against the accepted "+(out.accepted*100).toFixed(0)+" percent, an error of "+err.toFixed(2)+" percent, below the 62 percent Carnot limit between 540 and 35 degrees as the second law imposes. The lesson: most fuel heat leaves rejected in the condenser, and efficiency is a line slope, not a single-point ratio mixing fixed losses.";},
 reportCols:{x:["الحرارة الداخلة (kW)","Heat input (kW)"],read:["قدرة الخرج (kW)","Output power (kW)"]},
 instr:{
  aimAr:"استخراج كفاءة محطة بخارية حرارية من ميل خط قدرة الخرج ضد الحرارة الداخلة، ومقارنتها بحد كارنو.",
  aimEn:"To extract a steam plant thermal efficiency from the slope of output power against heat input, comparing it with the Carnot limit.",
  ideaAr:"دورة رانكين تدير الماء في أربع خطوات: غلاية تبخّره بحرارة الوقود، وتوربينة يتمدد فيها البخار فيدير مولدًا، ومكثف يرفض بقية الحرارة إلى ماء تبريد، ومضخة تعيد السائل إلى الغلاية. الكفاءة هي نسبة الشغل الصافي إلى الحرارة الداخلة، والقانون الثاني يضع سقفها عند كفاءة كارنو بين حرارتي المصدر والمصرف بالكلفن.",
  ideaEn:"The Rankine cycle drives water in four steps: a boiler vaporises it with fuel heat, a turbine expands the steam turning a generator, a condenser rejects the remaining heat to cooling water, and a pump returns the liquid to the boiler. Efficiency is net work over heat input, and the second law caps it at the Carnot efficiency between source and sink temperatures in kelvin.",
  worksAr:"حرارة الغلاية المعلنة 540 درجة وحرارة المكثف المعلنة 35 درجة، فحد كارنو 1 − 308/813 يساوي نحو 62 بالمئة. عند كل معدل حرارة داخلة تقرأ قدرة الخرج لأقرب 0.1 kW وتكتبها، والمقطع السالب في الخط خسائر ثابتة كالمضخة والاحتكاك.",
  worksEn:"Boiler temperature is stated 540 degrees and condenser 35 degrees, so the Carnot limit 1 − 308/813 is about 62 percent. At each heat input rate you read the output power to the nearest 0.1 kW and type it; the negative intercept is fixed losses such as pump and friction.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، والحرارة الداخلة من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب قدرة الخرج كما قرأتها.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, heat input from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the output power as read.",
  stepsAr:["بدّل المحطة من قائمة العينات في الدوك، وصفوف كل محطة محفوظة كما تركتها، وإكمال أي محطة واحدة يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى تدور التوربينة ويعرض عداد الخرج قدرته.",
   "اضبط معدل الحرارة الداخلة للغلاية من الوسادات أو القائمة، ولاحظ الحرارة المرفوضة في المكثف أكبر من الخرج نفسه.",
   "اقرأ قدرة الخرج واكتبها بالكيباد، وكرر عند ستة معدلات مختلفة على الأقل موزعة من 20 إلى 90 كيلوواط؛ فالمعدل المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: قدرة الخرج ضد الحرارة الداخلة وخط ميله الكفاءة، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the plant from the dock sample popover; every plant keeps its own preserved rows, and completing any one plant is enough.",
   "Switch the power on by tapping its switch in the scene until the turbine turns and the output meter shows its power.",
   "Set the boiler heat input rate from the pads or the menu, noticing the heat rejected in the condenser exceeds the output itself.",
   "Read the output power and type it on the keypad, repeating at six different rates at least spread from 20 to 90 kW; a repeated rate is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: output power against heat input with a line whose slope is the efficiency, then press the finish button."],
  extractAr:"من أرقامك أنت: خط قدرة الخرج ضد الحرارة الداخلة ميله الكفاءة الحرارية ومقطعه خسائر ثابتة، وتقارن الكفاءة بالمقبولة لهذه المحطة وبحد كارنو 62 بالمئة ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the output against heat input line has slope the thermal efficiency and intercept fixed losses; efficiency is compared with the accepted value for this plant and the 62 percent Carnot limit, with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: حساب الكفاءة من نقطة واحدة فتختلط الخسائر الثابتة بالميل. واستعمال الدرجات المئوية في حد كارنو بدل الكلفن فيخرج حد مستحيل. والظن أن الحرارة المرفوضة عيب تصميم يمكن إلغاؤه، والقانون الثاني يفرض رفضها في أي محرك حراري. ونسيان شغل المضخة من الشغل الصافي.",
  watchEn:"Common mistakes: computing efficiency from one point, mixing fixed losses with slope. Using Celsius in the Carnot limit instead of kelvin, giving an impossible limit. Thinking rejected heat is a design flaw that can be abolished; the second law imposes it on every heat engine. Forgetting pump work in the net work."},
 prep:{
  methodAr:["شغّل الطاقة واضبط الحرارة الداخلة للغلاية.","اقرأ قدرة الخرج على العداد واكتبها بالكيباد.","كرر عند ستة معدلات متباعدة وارسم الخرج ضد الداخل واستخرج الكفاءة من الميل."],
  methodEn:["Switch the power on and set the boiler heat input.","Read the output power on the meter and type it on the keypad.","Repeat at six spread rates, plot output against input and extract efficiency from the slope."],
  objAr:["تتبع دورة رانكين في مكوناتها الأربعة.","استخراج كفاءة حرارية من ميل خط لا من نقطة.","مقارنة كفاءة حقيقية بحد كارنو بالكلفن."],
  objEn:["Trace the Rankine cycle through its four components.","Extract thermal efficiency from a line slope, not a point.","Compare a real efficiency with the Carnot limit in kelvin."],
  princAr:"قدرة الخرج تساوي الكفاءة في الحرارة الداخلة ناقص خسائر ثابتة، فرسم الخرج ضد الداخل خط ميله الكفاءة ومقطعه الخسائر، والكفاءة دون حد كارنو دائمًا.",
  princEn:"Output power equals efficiency times heat input minus fixed losses, so output against input is a line of slope efficiency and intercept losses, efficiency always below the Carnot limit.",
  predQAr:"محطة غلايتها 540 درجة ومكثفها 35 درجة. أقصى كفاءة نظرية؟",
  predQEn:"A plant with boiler 540 degrees and condenser 35 degrees. Maximum theoretical efficiency?",
  predOptsAr:["نحو 62 بالمئة بالكلفن","نحو 94 بالمئة بالمئوية","100 بالمئة بتصميم جيد"],
  predOptsEn:["About 62 percent in kelvin","About 94 percent in Celsius","100 percent with good design"],
  predVerdAr:["توقعك: 62 بالمئة، وهو الصواب: 1 − 308/813 بالكلفن، والقانون الثاني يفرض رفض بقية الحرارة.",
   "توقعك: بالمئوية. حد كارنو بالحرارة المطلقة فقط، والمئوية تعطي حدًا وهميًا فوق الممكن.",
   "توقعك: كفاءة كاملة. تحويل كل الحرارة إلى شغل في دورة مستحيل بالقانون الثاني مهما جاد التصميم."],
  predVerdEn:["Your prediction: 62 percent, and that is right: 1 − 308/813 in kelvin, the second law imposing rejection of the remaining heat.",
   "Your prediction: in Celsius. The Carnot limit uses absolute temperature only; Celsius gives a fictitious limit above the possible.",
   "Your prediction: full efficiency. Converting all heat to work in a cycle is impossible by the second law however good the design."],
  guideAr:"هدفك كفاءة المحطة الحرارية من ميل رسم قدرة الخرج ضد الحرارة الداخلة، وحد كارنو 62 بالمئة سقفها النظري.",
  guideEn:"Your goal is the plant thermal efficiency from the slope of output power against heat input, the 62 percent Carnot limit its theoretical ceiling.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض للكفاءة ونسبتها من حد كارنو.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for efficiency and its fraction of the Carnot limit."},
 theory:{
  sAr:"محطة القوى البخارية لا تحرق الوقود لتدير التوربينة مباشرة، بل لتغلي الماء: بخار عالي الضغط يتمدد في التوربينة فيدير المولد، ثم يتكثف رافضًا أغلب حرارة الوقود إلى ماء التبريد، وتعيده المضخة سائلًا إلى الغلاية. هذه دورة رانكين، وهي قلب محطات الفحم والغاز النووية والشمسية الحرارية في العالم. كفاءتها محكومة بالقانون الثاني: بين غلاية عند 540 درجة ومكثف عند 35 درجة لا تتجاوز الكفاءة 62 بالمئة نظريًا، والحقيقي منها أقل بخسائر التوربينة والاحتكاك والحرارة الضائعة.",
  sEn:"A steam power plant does not burn fuel to turn the turbine directly, but to boil water: high-pressure steam expands in the turbine turning the generator, then condenses rejecting most of the fuel heat to cooling water, and the pump returns it as liquid to the boiler. This is the Rankine cycle, the heart of the world's coal, gas, nuclear and solar-thermal plants. Its efficiency is governed by the second law: between a boiler at 540 degrees and a condenser at 35 degrees efficiency cannot exceed 62 percent in theory, and the real value is less by turbine, friction and stray heat losses.",
  fx:"\\eta_{th} = \\dfrac{W_{net}}{Q_{in}} = 1-\\dfrac{Q_{out}}{Q_{in}} \\qquad \\eta_{Carnot} = 1-\\dfrac{T_L}{T_H}",
  fpAr:"الكفاءة الحرارية الشغل الصافي على الحرارة الداخلة وتساوي واحدًا ناقص الحرارة المرفوضة على الداخلة، وحد كارنو واحد ناقص حرارة المصرف المطلقة على حرارة المصدر المطلقة",
  fpEn:"Thermal efficiency is net work over heat input, equal to one minus rejected over input heat, and the Carnot limit is one minus sink absolute temperature over source absolute temperature",
  dAr:"حرارة الغلاية معلنة 540 درجة أي 813 كلفن وحرارة المكثف معلنة 35 درجة أي 308 كلفن، فحد كارنو نحو 62 بالمئة. قدرة الخرج تُقرأ لأقرب 0.1 kW. كفاءة المحطة مخفية حتى الاستخراج وتختلف بين المحطات الثلاث، وإكمال أي محطة واحدة يحقق الهدف. المقطع السالب في خط الخرج خسائر ثابتة مقدارها 1.5 kW لا تتغير مع الحمل، ولهذا كفاءة النقطة الواحدة عند حمل صغير تبدو أسوأ من حقيقة المحطة.",
  dEn:"Boiler temperature is stated 540 degrees, 813 kelvin, and condenser 35 degrees, 308 kelvin, so the Carnot limit is about 62 percent. Output power is read to the nearest 0.1 kW. Plant efficiency is hidden until extraction and differs among the three plants, and completing any one plant meets the goal. The negative intercept in the output line is fixed losses of 1.5 kW independent of load, which is why single-point efficiency at small load looks worse than the plant truth.",
  derAr:"اشتقاق حد كارنو: في أي دورة تعود المادة العاملة إلى حالتها، فالطاقة الداخلة حرارة تخرج شغلًا وحرارة مرفوضة معًا. الإنتروبيا الداخلة مع حرارة المصدر يجب أن تخرج على الأقل مع حرارة المصرف، ومن هذا القيد وحده يخرج أن نسبة المرفوض إلى الداخل لا تقل عن نسبة حرارتي المصرف والمصدر المطلقتين. كل لاعكوسية حقيقية كاحتكاك التوربينة وانتقال الحرارة عبر فرق منتهٍ ترفع المرفوض فوق هذا الحد الأدنى.",
  derEn:"Deriving the Carnot limit: in any cycle the working substance returns to its state, so energy entering as heat leaves as work and rejected heat together. Entropy entering with source heat must leave at least with sink heat, and from this constraint alone the ratio of rejected to input heat cannot fall below the ratio of sink to source absolute temperatures. Every real irreversibility, turbine friction and heat transfer across a finite difference, raises rejection above this minimum.",
  expAr:"مثال محلول خطوة بخطوة: محطة كفاءتها 38 بالمئة وخسائرها الثابتة 1.5 kW. عند حرارة داخلة 50 kW الخرج 0.38×50 − 1.5 = 17.5 kW، والحرارة المرفوضة 32.5 kW. وعند 90 kW الخرج 32.7 kW. الميل بين النقطتين (32.7−17.5)/40 = 0.38 وهو الكفاءة نفسها، بينما نسبة النقطة الأولى وحدها 17.5/50 = 35 بالمئة تظلم المحطة بخلط الخسائر الثابتة في الحساب.",
  expEn:"Worked example, step by step: a plant of efficiency 38 percent and fixed losses 1.5 kW. At 50 kW heat input output is 0.38×50 − 1.5 = 17.5 kW, rejected heat 32.5 kW. At 90 kW output is 32.7 kW. The slope between the points (32.7−17.5)/40 = 0.38 is the efficiency itself, while the first point ratio alone, 17.5/50 = 35 percent, wrongs the plant by mixing fixed losses into the account.",
  aAr:"افتراضات النموذج وحدوده: كفاءة ثابتة مع الحمل وخسائر ثابتة، وفي الحقيقة تتغير الكفاءة عند الأحمال الجزئية وتتغير حرارة المكثف مع حرارة ماء التبريد صيفًا وشتاءً. والدورة هنا بسيطة بلا إعادة تسخين ولا استنزاف بخار لتسخين ماء التغذية، وهما ما يرفع كفاءة المحطات الحديثة فوق الأربعين بالمئة. النموذج صادق في رسالته: الميل كفاءة، وكارنو سقف، والمرفوض أكبر من الخرج.",
  aEn:"Assumptions and limits: efficiency constant with load and fixed losses, while in truth efficiency changes at part load and condenser temperature changes with cooling water summer and winter. The cycle here is simple, without reheat or steam extraction for feedwater heating, which raise modern plant efficiency above forty percent. The model is honest in its message: slope is efficiency, Carnot is ceiling, and rejected exceeds output.",
  mAr:"أخطاء شائعة: حد كارنو بالمئوية. وكفاءة من نقطة واحدة عند حمل صغير. والظن أن المكثف هدر يمكن حذفه، وبدونه لا تعود الدورة إلى بدايتها ولا يستمر الشغل. ونسيان أن رفع حرارة الغلاية وخفض حرارة المكثف هما طريقا رفع الحد النظري نفسه، ولهما حدود مواد وتآكل.",
  mEn:"Common mistakes: Carnot limit in Celsius. Efficiency from one point at small load. Thinking the condenser is waste that can be deleted; without it the cycle never returns to its start and work cannot continue. Forgetting that raising boiler temperature and lowering condenser temperature are the two ways to raise the theoretical limit itself, both bounded by materials and corrosion."},
 quiz:[
  ["محطة كفاءتها 38 بالمئة وحرارتها الداخلة 100 kW بلا خسائر ثابتة. قدرة خرجها والحرارة المرفوضة؟",["38 kW خرجًا و62 kW مرفوضة","62 kW خرجًا و38 kW مرفوضة","100 kW خرجًا"],0,"الخرج 0.38×100 = 38 kW والباقي 62 kW يرفض في المكثف."],
  ["حد كارنو بين 813 و308 كلفن؟",["نحو 62 بالمئة","نحو 38 بالمئة","نحو 94 بالمئة"],0,"1 − 308/813 يساوي نحو 0.62."],
  ["ليه كفاءة المحطة من ميل الخط لا من نسبة نقطة واحدة؟",["لأن الميل أجمل رسمًا","لأن الخسائر الثابتة تخلط في نسبة النقطة الواحدة والميل يفصلها مقطعًا","لأن النقطة الواحدة ممنوعة"],1,"الخرج يساوي الكفاءة في الداخل ناقص خسائر ثابتة، فالميل وحده هو الكفاءة."]],
 quizEn:[
  ["A plant of 38 percent efficiency and 100 kW heat input with no fixed losses. Output and rejected heat?",["38 kW output and 62 kW rejected","62 kW output and 38 kW rejected","100 kW output"],0,"Output 0.38×100 = 38 kW and the remaining 62 kW is rejected in the condenser."],
  ["Carnot limit between 813 and 308 kelvin?",["About 62 percent","About 38 percent","About 94 percent"],0,"1 − 308/813 is about 0.62."],
  ["Why plant efficiency from the line slope, not one point ratio?",["Slope draws prettier","Fixed losses mix into a single point ratio and the slope separates them as intercept","One point is forbidden"],1,"Output equals efficiency times input minus fixed losses, so slope alone is efficiency."]],
 choice:{q:"محطة كفاءتها 44 بالمئة. حرارة داخلة 50 kW تعطي خرجًا تقريبيًا بلا خسائر ثابتة؟",opts:["22 kW","44 kW","28 kW"],ans:0,
  ex:"الخرج 0.44×50 = 22 kW والباقي حرارة مرفوضة."},
 choiceEn:{q:"A plant of 44 percent efficiency. Heat input 50 kW gives output about, with no fixed losses?",opts:["22 kW","44 kW","28 kW"],ans:0,
  ex:"Output 0.44×50 = 22 kW and the rest is rejected heat."}
});

/* ================= 114: Vapour-compression refrigeration ================= */
EXPS.push({
 n:114,lab:"حرارة وخواص المادة",lvl:1,spec:"heat",bookTag:"Cengel · Refrigeration",
 titleAr:"دورة تبريد بضغط البخار عمليًا",
 titleEn:"Vapour-Compression Refrigeration in Practice",
 goalAr:"تشغّل وحدة تبريد: تغيّر حمل التبريد المطلوب سحبه من الحيز البارد على درجات متباعدة وتقرأ قدرة الضاغط الكهربائية على العداد وتكتبها بنفسك. ترسم قدرة الضاغط مقابل حمل التبريد فيخرج مقلوب ميل الخط بمعامل أداء الوحدة COP، وتقارنه بالمقبول لها وبحد كارنو للثلاجة بين حرارتي الحيز والوسط المعلنتين.",
 goalEn:"Run a refrigeration unit: step the cooling load to be removed from the cold space over well-spread values, read the compressor electric power on the meter and type it yourself. Plot compressor power against cooling load so the reciprocal of the slope gives the unit coefficient of performance COP, compared with the accepted value and the Carnot refrigerator limit between the stated cold-space and surroundings temperatures.",
 topicsAr:["مكونات دورة ضغط البخار الأربعة","معامل الأداء COP ولماذا يتجاوز واحدًا","حد كارنو للثلاجة","الخنق في صمام التمدد"],
 formula:"COP = \\dfrac{Q_L}{W} \\qquad COP_{Carnot} = \\dfrac{T_L}{T_H-T_L}",
 settings:[1,2,3,4,5,6,7],setShort:"QL",fmtX:function(x){return x.toFixed(1)+" kW";},
 setTitleAr:"حمل التبريد المسحوب",setTitleEn:"Cooling load removed",
 readTitle:"Compressor power",readUnit:"kW",readMin:0,readMax:4,res:0.01,scatter:0.004,
 samples:[
  {key:"a",cop:2.6,nameAr:"الوحدة أ",nameEn:"Unit A"},
  {key:"b",cop:3.2,nameAr:"الوحدة ب",nameEn:"Unit B"},
  {key:"c",cop:3.8,nameAr:"الوحدة ج",nameEn:"Unit C"}],
 trueRead:function(sm,x){return x/sm.cop+0.05;},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"حمل التبريد QL (kW)",xEn:"Cooling load QL (kW)",
   yAr:"قدرة الضاغط W (kW)",yEn:"Compressor power W (kW)",
   xMin:0,xMax:8,yMin:0,yMax:3,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);}},
 graphIntroAr:" : قدرة الضاغط ضد حمل التبريد",graphIntroEn:" : compressor power against cooling load",
 colsAr:["القياس","حمل التبريد (kW)","قدرة الضاغط (kW)","الحرارة المطرودة (kW)","الحالة",""],
 colsEn:["Run","Cooling load (kW)","Compressor power (kW)","Heat rejected (kW)","Status",""],
 rowCells:function(r,i){return[i+1,r.x.toFixed(1),r.read.toFixed(2),(r.x+r.read).toFixed(2)];},
 tableAr:"، وحمل التبريد من ضبطك وقدرة الضاغط من كتابتك أنت، والرسم قدرة الضاغط ضد حمل التبريد ومقلوب ميله معامل الأداء.",
 tableEn:", the cooling load from your setting and the compressor power typed by you, the graph of compressor power against cooling load whose reciprocal slope is the coefficient of performance.",
 gateHintAr:"وزّع أحمال التبريد من 1 إلى 7 كيلوواط حتى يثبت ميل خط الضاغط.",
 gateHintEn:"Spread the cooling loads from 1 to 7 kW so the compressor line slope is pinned.",
 ariaAr:"مساحة عمل التبريد: ضاغط ومكثف وصمام تمدد ومبخر حول حيز بارد وعداد قدرة ضاغط. شغّل الطاقة، واضبط حمل التبريد، واقرأ قدرة الضاغط واكتبها بالكيباد.",
 ariaEn:"The refrigeration workspace: compressor, condenser, expansion valve and evaporator around a cold space with a compressor power meter. Switch the power on, set the cooling load, read the compressor power and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط حمل التبريد، واقرأ قدرة الضاغط واكتبها بالكيباد عند ستة أحمال مختلفة على الأقل.",
 hintEn:"Switch the power on, set the cooling load, read the compressor power and type it on the keypad at six different loads at least.",
 keypadAr:"اقرأ قدرة الضاغط الكهربائية على العداد الرقمي لأقرب 0.01 kW واكتبها بنفسك؛ تتسجل كما كتبتها.",
 keypadEn:"Read the compressor electric power on the digital meter to the nearest 0.01 kW and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   var flow=st.on?0.95:0.3;
   s+=H.box(p,60,110,160,100,"EVAPORATOR","cold space 4 °C");
   s+='<path d="M90 185 q15 -18 30 0 q15 18 30 0 q15 -18 30 0" fill="none" stroke="#7ec8ff" stroke-width="4" opacity="'+flow+'"/>';
   s+=H.box(p,330,110,160,100,"COMPRESSOR","work in");
   s+='<circle cx="410" cy="160" r="25" fill="none" stroke="#f0b93e" stroke-width="4" opacity="'+flow+'"/>'
     +'<path d="M410 135 L410 185 M385 160 L435 160" stroke="#f0b93e" stroke-width="4" opacity="'+flow+'"/>';
   s+=H.box(p,330,270,160,90,"CONDENSER","room 32 °C");
   s+=H.box(p,60,270,160,90,"EXPANSION VALVE","throttling");
   s+='<path d="M220 140 L330 140" stroke="#7ec8ff" stroke-width="5" opacity="'+flow+'"/>'
     +'<path d="M410 210 L410 270" stroke="#ff7a6e" stroke-width="5" opacity="'+flow+'"/>'
     +'<path d="M330 315 L220 315" stroke="#f0b93e" stroke-width="5" opacity="'+flow+'"/>'
     +'<path d="M140 270 L140 210" stroke="#7ec8ff" stroke-width="5" opacity="'+flow+'"/>';
   s+=txt(275,128,"QL = "+st.x.toFixed(1)+" kW","#7ec8ff",13);
   s+=txt(275,300,L("حرارة مطرودة للغرفة","heat rejected to room"),"#ff9a8a",11);
   s+=disp(p,520,250,170,104,"COMPRESSOR · W",st.on?st.read.toFixed(2):"— —","kW · LC 0.01 kW");
   s+=txt(605,140,L(sm.nameAr,sm.nameEn),"#c9d4de",13);
   s+=txt(605,166,"COP Carnot = 9.9","#9fb0bd",12);
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"COP",value:1/fit.slope,unit:"",accepted:sm.cop};},
 xrows:function(fit,out,sm){return[
   ["ميل خط قدرة الضاغط ضد حمل التبريد","The slope of compressor power against cooling load","slope = "+fit.slope.toFixed(4)],
   ["مقطع الخط، وهو استهلاك ثابت للمراوح والتحكم","The intercept, fixed fan and control consumption","intercept = "+fit.inter.toFixed(3)+" kW"],
   ["التعويض: معامل الأداء مقلوب الميل ونسبته من حد كارنو 9.9","Substituting: COP is the reciprocal slope and its fraction of the 9.9 Carnot limit","COP = "+out.value.toFixed(2)+" = "+(out.value/9.9*100).toFixed(0)+" % of Carnot"]];},
 explainAr:function(out,err,sm){return "شغّلت "+sm.nameAr+" عند ستة أحمال تبريد مختلفة على الأقل وقرأت قدرة الضاغط وكتبتها بنفسك. رسم قدرة الضاغط ضد حمل التبريد أعطى خطًا مقلوب ميله معامل الأداء "+out.value.toFixed(2)+" ضد المقبول "+out.accepted.toFixed(1)+" بنسبة خطأ "+err.toFixed(2)+" بالمئة، وهو دون حد كارنو 9.9 بين 4 و32 درجة. الدرس: معامل الأداء يتجاوز واحدًا لأن الوحدة تنقل حرارة لا تصنع برودة، والحرارة المطرودة للغرفة هي المسحوبة زائد شغل الضاغط.";},
 explainEn:function(out,err,sm){return "You ran "+sm.nameEn.toLowerCase()+" at six different cooling loads at least, reading and typing the compressor power yourself. Plotting compressor power against cooling load gave a line whose reciprocal slope is the COP "+out.value.toFixed(2)+" against the accepted "+out.accepted.toFixed(1)+", an error of "+err.toFixed(2)+" percent, below the 9.9 Carnot limit between 4 and 32 degrees. The lesson: COP exceeds one because the unit moves heat rather than manufacturing cold, and heat rejected to the room is the removed heat plus compressor work.";},
 reportCols:{x:["حمل التبريد (kW)","Cooling load (kW)"],read:["قدرة الضاغط (kW)","Compressor power (kW)"]},
 instr:{
  aimAr:"استخراج معامل أداء وحدة تبريد بضغط البخار من مقلوب ميل خط قدرة الضاغط ضد حمل التبريد.",
  aimEn:"To extract a vapour-compression unit COP from the reciprocal slope of compressor power against cooling load.",
  ideaAr:"الثلاجة مضخة حرارة: وسيط التبريد يتبخر في المبخر ساحبًا حرارة الحيز البارد، والضاغط يرفع ضغطه وحرارته بشغل كهربائي، والمكثف يطرد الحرارة إلى الغرفة، وصمام التمدد يخنقه فيبرد فجأة ويعود للمبخر. معامل الأداء نسبة الحرارة المسحوبة إلى الشغل، ويتجاوز واحدًا لأنه نقل لا تحويل.",
  ideaEn:"A refrigerator is a heat pump: refrigerant evaporates in the evaporator taking heat from the cold space, the compressor raises its pressure and temperature with electric work, the condenser rejects heat to the room, and the expansion valve throttles it so it suddenly cools and returns to the evaporator. COP is heat removed over work, exceeding one because it is transport, not conversion.",
  worksAr:"حرارة الحيز البارد المعلنة 4 درجات وحرارة الغرفة المعلنة 32 درجة، فحد كارنو للثلاجة 277/(305−277) يساوي نحو 9.9. عند كل حمل تبريد تقرأ قدرة الضاغط لأقرب 0.01 kW وتكتبها، والمقطع الصغير استهلاك مراوح وتحكم ثابت.",
  worksEn:"Cold-space temperature is stated 4 degrees and room 32 degrees, so the Carnot refrigerator limit 277/(305−277) is about 9.9. At each cooling load you read the compressor power to the nearest 0.01 kW and type it; the small intercept is fixed fan and control consumption.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وحمل التبريد من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب قدرة الضاغط كما قرأتها.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, cooling load from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the compressor power as read.",
  stepsAr:["بدّل الوحدة من قائمة العينات في الدوك، وصفوف كل وحدة محفوظة كما تركتها، وإكمال أي وحدة واحدة يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يعمل الضاغط ويعرض عداد قدرته قراءته.",
   "اضبط حمل التبريد من الوسادات أو القائمة، ولاحظ الحرارة المطرودة للغرفة أكبر من المسحوبة بشغل الضاغط.",
   "اقرأ قدرة الضاغط واكتبها بالكيباد، وكرر عند ستة أحمال مختلفة على الأقل موزعة من 1 إلى 7 كيلوواط؛ فالحمل المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: قدرة الضاغط ضد حمل التبريد وخط مقلوب ميله معامل الأداء، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the unit from the dock sample popover; every unit keeps its own preserved rows, and completing any one unit is enough.",
   "Switch the power on by tapping its switch in the scene until the compressor runs and its power meter shows its reading.",
   "Set the cooling load from the pads or the menu, noticing heat rejected to the room exceeds the removed heat by the compressor work.",
   "Read the compressor power and type it on the keypad, repeating at six different loads at least spread from 1 to 7 kW; a repeated load is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: compressor power against cooling load with a line whose reciprocal slope is the COP, then press the finish button."],
  extractAr:"من أرقامك أنت: خط قدرة الضاغط ضد حمل التبريد ميله مقلوب معامل الأداء ومقطعه استهلاك ثابت، ويقارن المعامل بالمقبول لهذه الوحدة وبحد كارنو 9.9 ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the compressor power against cooling load line has slope the reciprocal COP and intercept fixed consumption; COP is compared with the accepted value for this unit and the 9.9 Carnot limit, with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: اعتبار معامل أداء أكبر من واحد كفاءة فوق مئة بالمئة مخالفة لحفظ الطاقة، وهو نسبة نقل لا تحويل. وحساب حد كارنو بالمئوية. ونسيان أن الحرارة المطرودة تساوي المسحوبة زائد الشغل، فالثلاجة تسخّن الغرفة أكثر مما تبرّد الحيز. وفتح باب الثلاجة لتبريد المطبخ وهو يسخّنه صافيًا.",
  watchEn:"Common mistakes: taking COP above one as efficiency over a hundred percent violating energy conservation; it is a transport ratio, not conversion. Computing the Carnot limit in Celsius. Forgetting rejected heat equals removed heat plus work, so the fridge heats the room more than it cools the space. Opening the fridge door to cool the kitchen, which net heats it."},
 prep:{
  methodAr:["شغّل الطاقة واضبط حمل التبريد.","اقرأ قدرة الضاغط على العداد واكتبها بالكيباد.","كرر عند ستة أحمال متباعدة وارسم قدرة الضاغط ضد الحمل واستخرج COP من مقلوب الميل."],
  methodEn:["Switch the power on and set the cooling load.","Read the compressor power on the meter and type it on the keypad.","Repeat at six spread loads, plot compressor power against load and extract COP from the reciprocal slope."],
  objAr:["تتبع دورة ضغط البخار في مكوناتها الأربعة.","فهم معامل الأداء ولماذا يتجاوز واحدًا.","مقارنة COP حقيقي بحد كارنو للثلاجة."],
  objEn:["Trace the vapour-compression cycle through its four components.","Understand COP and why it exceeds one.","Compare a real COP with the Carnot refrigerator limit."],
  princAr:"قدرة الضاغط تساوي حمل التبريد على معامل الأداء زائد استهلاك ثابت، فرسمها ضد الحمل خط ميله مقلوب المعامل، والمعامل دون حد كارنو دائمًا.",
  princEn:"Compressor power equals cooling load over COP plus fixed consumption, so plotting it against load is a line of reciprocal-COP slope, COP always below the Carnot limit.",
  predQAr:"وحدة تبريد معامل أدائها 3 تسحب 6 kW من الحيز البارد. قدرة ضاغطها والحرارة المطرودة؟",
  predQEn:"A unit of COP 3 removes 6 kW from the cold space. Compressor power and rejected heat?",
  predOptsAr:["2 kW شغلًا و8 kW مطرودة","2 kW شغلًا و4 kW مطرودة","18 kW شغلًا"],
  predOptsEn:["2 kW work and 8 kW rejected","2 kW work and 4 kW rejected","18 kW work"],
  predVerdAr:["توقعك: 2 و8، وهو الصواب: الشغل الحمل على المعامل، والمطرودة المسحوبة زائد الشغل.",
   "توقعك: مطرودة أقل من المسحوبة. حفظ الطاقة يفرض المطرودة تساوي المسحوبة زائد الشغل، فهي أكبر دائمًا.",
   "توقعك: شغل 18. المعامل نسبة مسحوب إلى شغل، فالشغل قسمة لا ضرب."],
  predVerdEn:["Your prediction: 2 and 8, and that is right: work is load over COP, rejected is removed plus work.",
   "Your prediction: rejected less than removed. Energy conservation imposes rejected equals removed plus work, always greater.",
   "Your prediction: 18 kW work. COP is removed over work, so work is division, not multiplication."],
  guideAr:"هدفك معامل أداء وحدة التبريد من مقلوب ميل رسم قدرة الضاغط ضد حمل التبريد، وحد كارنو 9.9 سقفه النظري.",
  guideEn:"Your goal is the refrigeration unit COP from the reciprocal slope of compressor power against cooling load, the 9.9 Carnot limit its theoretical ceiling.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض لمعامل الأداء ونسبته من حد كارنو.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for COP and its fraction of the Carnot limit."},
 theory:{
  sAr:"الثلاجة لا تصنع البرودة، بل تنقل الحرارة من مكان بارد إلى مكان أسخن ضد اتجاهها الطبيعي، وثمن النقل شغل الضاغط. وسيط التبريد يتبخر عند ضغط منخفض في المبخر ساحبًا حرارة الحيز، ثم يضغطه الضاغط فيسخن، فيطرد حرارته في المكثف إلى الغرفة ويتكثف، ثم يخنقه صمام التمدد فينخفض ضغطه وحرارته فجأة ويعود للمبخر. معامل الأداء يقيس جودة هذا النقل: كم كيلوواط حرارة تُسحب مقابل كل كيلوواط شغل، وهو أكبر من واحد في كل ثلاجة سليمة دون أي مخالفة لحفظ الطاقة.",
  sEn:"A refrigerator does not manufacture cold; it moves heat from a cold place to a hotter one against its natural direction, the price of transport being compressor work. Refrigerant evaporates at low pressure in the evaporator taking heat from the space, the compressor squeezes it hot, it rejects heat in the condenser to the room and condenses, then the expansion valve throttles it so pressure and temperature suddenly drop and it returns to the evaporator. COP measures this transport quality: how many kilowatts of heat are removed per kilowatt of work, above one in every sound refrigerator with no violation of energy conservation.",
  fx:"COP = \\dfrac{Q_L}{W} \\qquad Q_H = Q_L + W \\qquad COP_{Carnot} = \\dfrac{T_L}{T_H-T_L}",
  fpAr:"معامل الأداء الحرارة المسحوبة على الشغل، والحرارة المطرودة المسحوبة زائد الشغل، وحد كارنو حرارة الحيز المطلقة على فرق حرارتي الغرفة والحيز",
  fpEn:"COP is heat removed over work, rejected heat is removed plus work, and the Carnot limit is cold-space absolute temperature over the room-to-space temperature difference",
  dAr:"حرارة الحيز البارد معلنة 4 درجات أي 277 كلفن وحرارة الغرفة معلنة 32 درجة أي 305 كلفن، فحد كارنو نحو 9.9. قدرة الضاغط تُقرأ لأقرب 0.01 kW. معامل أداء الوحدة مخفي حتى الاستخراج ويختلف بين الوحدات الثلاث، وإكمال أي وحدة واحدة يحقق الهدف. المقطع الصغير في الخط استهلاك مراوح وتحكم ثابت لا يتناسب مع الحمل.",
  dEn:"Cold-space temperature is stated 4 degrees, 277 kelvin, and room 32 degrees, 305 kelvin, so the Carnot limit is about 9.9. Compressor power is read to the nearest 0.01 kW. Unit COP is hidden until extraction and differs among the three units, and completing any one unit meets the goal. The small intercept is fixed fan and control consumption not proportional to load.",
  derAr:"اشتقاق حد كارنو للثلاجة: الإنتروبيا المسحوبة من الحيز البارد مع حرارته يجب أن تُطرد على الأقل إلى الغرفة مع الحرارة المطرودة، ومن هذا القيد مع حفظ الطاقة يخرج أن الشغل الأدنى لنقل حرارة معينة يتناسب مع فرق الحرارتين على حرارة الحيز المطلقة. كلما صغُر الفرق بين الحيز والغرفة ارتفع الحد، ولهذا تكييف غرفة قريبة من حرارة الخارج أرخص من تجميد عميق في صيف حار.",
  derEn:"Deriving the Carnot refrigerator limit: entropy removed from the cold space with its heat must be rejected at least to the room with the rejected heat, and from this constraint with energy conservation the minimum work to move a given heat is proportional to the temperature difference over the cold-space absolute temperature. The smaller the space-to-room difference, the higher the limit, which is why air-conditioning a room near outdoor temperature is cheaper than deep freezing in a hot summer.",
  expAr:"مثال محلول خطوة بخطوة: وحدة معاملها 3.2 واستهلاكها الثابت 0.05 kW. عند حمل تبريد 4 kW قدرة الضاغط 4/3.2 + 0.05 = 1.30 kW، والحرارة المطرودة للغرفة 5.30 kW. وعند حمل 7 kW القدرة 2.24 kW. الميل بين النقطتين (2.24−1.30)/3 = 0.3125 ومقلوبه 3.2 وهو المعامل نفسه، بينما نسبة نقطة واحدة 4/1.30 = 3.08 تقلل منه بخلط الاستهلاك الثابت.",
  expEn:"Worked example, step by step: a unit of COP 3.2 and fixed consumption 0.05 kW. At 4 kW cooling load compressor power is 4/3.2 + 0.05 = 1.30 kW, and heat rejected to the room is 5.30 kW. At 7 kW load power is 2.24 kW. The slope between the points (2.24−1.30)/3 = 0.3125, whose reciprocal is 3.2, the COP itself, while one point ratio 4/1.30 = 3.08 understates it by mixing fixed consumption.",
  aAr:"افتراضات النموذج وحدوده: معامل أداء ثابت مع الحمل وحرارتا حيز وغرفة ثابتتان، وفي الحقيقة يتغير المعامل مع حرارة الخارج وحمل الباب المفتوح واتساخ المكثف. وصمام التمدد خنق لاعكوسي يضيع جزءًا من إمكان الشغل، واستبداله بتوربينة صغيرة ممكن نظريًا وغير اقتصادي عمليًا في الأحجام الصغيرة. النموذج صادق في رسالته: النقل لا الصنع، والمطرودة أكبر من المسحوبة.",
  aEn:"Assumptions and limits: COP constant with load and space and room temperatures fixed, while in truth COP changes with outdoor temperature, door-opening load and condenser fouling. The expansion valve is irreversible throttling wasting part of the work potential; replacing it with a small turbine is possible in theory and uneconomic in small sizes. The model is honest in its message: transport, not manufacture, and rejected exceeds removed.",
  mAr:"أخطاء شائعة: معامل أداء فوق واحد يعني كفاءة مستحيلة. وحد كارنو بالمئوية. والظن أن الثلاجة المفتوحة تبرّد المطبخ، وهي تسخّنه صافيًا بقدرة ضاغطها كلها. ونسيان أن اتساخ مكثف الثلاجة يرفع حرارة الطرد فينقص المعامل وترتفع الفاتورة.",
  mEn:"Common mistakes: COP above one means impossible efficiency. Carnot limit in Celsius. Thinking an open fridge cools the kitchen; it net heats it by its whole compressor power. Forgetting that a fouled fridge condenser raises rejection temperature, lowering COP and raising the bill."},
 quiz:[
  ["وحدة معامل أدائها 3.2 تسحب 6.4 kW. قدرة ضاغطها بلا استهلاك ثابت؟",["2.0 kW","20.5 kW","3.2 kW"],0,"الشغل = الحمل على المعامل = 6.4/3.2 = 2.0 kW."],
  ["حد كارنو لثلاجة حيزها 277 كلفن وغرفتها 305 كلفن؟",["نحو 9.9","نحو 0.1","نحو 28"],0,"277/(305−277) = 277/28 يساوي نحو 9.9."],
  ["ليه معامل الأداء أكبر من واحد لا يخالف حفظ الطاقة؟",["لأنه يقيس نقل حرارة لا تحويلها، والمطرودة تساوي المسحوبة زائد الشغل","لأن الطاقة تُخلق في الضاغط","لأنه خطأ قياس"],0,"الحرارة المنقولة موجودة أصلًا في الحيز، والشغل ثمن نقلها فقط."]],
 quizEn:[
  ["A unit of COP 3.2 removes 6.4 kW. Compressor power with no fixed consumption?",["2.0 kW","20.5 kW","3.2 kW"],0,"Work = load over COP = 6.4/3.2 = 2.0 kW."],
  ["Carnot limit for a fridge of space 277 kelvin and room 305 kelvin?",["About 9.9","About 0.1","About 28"],0,"277/(305−277) = 277/28 is about 9.9."],
  ["Why does COP above one not violate energy conservation?",["It measures heat transport, not conversion, and rejected equals removed plus work","Energy is created in the compressor","It is a measurement error"],0,"The transported heat already exists in the space; work is only the transport price."]],
 choice:{q:"ثلاجة معامل أدائها 2.6 تسحب 5.2 kW من الحيز. الحرارة المطرودة للغرفة؟",opts:["7.2 kW","5.2 kW","2.0 kW"],ans:0,
  ex:"الشغل 5.2/2.6 = 2.0 kW والمطرودة 5.2 + 2.0 = 7.2 kW."},
 choiceEn:{q:"A fridge of COP 2.6 removes 5.2 kW from the space. Heat rejected to the room?",opts:["7.2 kW","5.2 kW","2.0 kW"],ans:0,
  ex:"Work 5.2/2.6 = 2.0 kW and rejected 5.2 + 2.0 = 7.2 kW."}
});

/* ================= 115: Radiation heat transfer — Wien's law ================= */
EXPS.push({
 n:115,lab:"حرارة وخواص المادة",lvl:1,spec:"heat",bookTag:"Cengel · Radiation",
 titleAr:"انتقال حرارة بالإشعاع: قانون فين",
 titleEn:"Radiation Heat Transfer: Wien's Law",
 goalAr:"تسخّن تجويف جسم أسود إلى درجات متباعدة وتقرأ الطول الموجي لقمة طيف إشعاعه على المطياف وتكتبه بنفسك. ترسم الطول الموجي للقمة مقابل مقلوب الحرارة المطلقة فيخرج ميل الخط بثابت فين، وتقارنه بالقيمة المقبولة 2898 µm·K، وتلاحظ لون التوهج ينتقل من الأحمر إلى الأبيض مع الحرارة.",
 goalEn:"Heat a blackbody cavity to well-spread temperatures, read the peak wavelength of its radiation spectrum on the spectrometer and type it yourself. Plot peak wavelength against reciprocal absolute temperature so the slope gives Wien's constant, compared with the accepted 2898 µm K, watching the glow colour move from red to white with temperature.",
 topicsAr:["طيف الجسم الأسود وقمته","قانون فين للإزاحة","لون التوهج ودرجة الحرارة","استخراج ثابت فين من ميل خط"],
 formula:"\\lambda_{max}\\,T = b \\qquad b = 2898\\ \\mu m\\cdot K",
 settings:[800,1000,1200,1400,1600,1800,2000],setShort:"T",fmtX:function(x){return x+" K";},
 setTitleAr:"حرارة التجويف المطلقة",setTitleEn:"Cavity absolute temperature",
 readTitle:"Peak wavelength",readUnit:"nm",readMin:500,readMax:5000,res:5,scatter:0.003,
 samples:[
  {key:"a",b:2898,nameAr:"التجويف أ",nameEn:"Cavity A"},
  {key:"b",b:2898,nameAr:"التجويف ب",nameEn:"Cavity B"},
  {key:"c",b:2898,nameAr:"التجويف ج",nameEn:"Cavity C"}],
 trueRead:function(sm,x){return sm.b*1000/x;},
 pt:function(r){return{x:1000/r.x,y:r.read};},
 graph:{xAr:"مقلوب الحرارة 1000/T (1/K)",xEn:"Reciprocal temperature 1000/T (1/K)",
   yAr:"طول موجي القمة λmax (nm)",yEn:"Peak wavelength λmax (nm)",
   xMin:0,xMax:1.4,yMin:0,yMax:4000,
   xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : طول موجي القمة ضد مقلوب الحرارة",graphIntroEn:" : peak wavelength against reciprocal temperature",
 colsAr:["القياس","الحرارة T (K)","طول موجي القمة (nm)","حاصل λmax×T (µm·K)","الحالة",""],
 colsEn:["Run","Temperature T (K)","Peak wavelength (nm)","Product λmax×T (µm·K)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(0),(r.read*r.x/1000).toFixed(0)];},
 tableAr:"، والحرارة من ضبطك وطول موجي القمة من كتابتك أنت، والرسم طول موجي القمة ضد مقلوب الحرارة وميله ثابت فين.",
 tableEn:", the temperature from your setting and the peak wavelength typed by you, the graph of peak wavelength against reciprocal temperature whose slope is Wien's constant.",
 gateHintAr:"وزّع الحرارات من 800 إلى 2000 كلفن حتى تتحرك القمة عبر الطيف بوضوح.",
 gateHintEn:"Spread the temperatures from 800 to 2000 kelvin so the peak moves clearly across the spectrum.",
 ariaAr:"مساحة عمل الإشعاع: تجويف جسم أسود متوهج ومطياف يرسم منحنى الطيف وقمته وشاشة طول موجي القمة. شغّل الطاقة، واضبط الحرارة، واقرأ طول موجي القمة واكتبه بالكيباد.",
 ariaEn:"The radiation workspace: a glowing blackbody cavity and a spectrometer drawing the spectrum curve and its peak, with a peak wavelength display. Switch the power on, set the temperature, read the peak wavelength and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط حرارة التجويف، واقرأ طول موجي قمة الطيف واكتبه بالكيباد عند ست حرارات مختلفة على الأقل، ولاحظ لون التوهج.",
 hintEn:"Switch the power on, set the cavity temperature, read the spectrum peak wavelength and type it on the keypad at six different temperatures at least, watching the glow colour.",
 keypadAr:"اقرأ طول موجي قمة الطيف على شاشة المطياف لأقرب 5 nm واكتبه بنفسك؛ يتسجل كما كتبته.",
 keypadEn:"Read the spectrum peak wavelength on the spectrometer display to the nearest 5 nm and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   var frac=(st.x-800)/1200;
   var glowCol=frac<0.25?"#c0392b":frac<0.5?"#e67e22":frac<0.75?"#f5c542":"#fff3d6";
   s+=H.box(p,50,110,170,150,"BLACKBODY","T = "+st.x+" K");
   s+='<circle cx="135" cy="185" r="42" fill="'+(st.on?glowCol:"#39414a")+'" opacity="'+(st.on?0.95:0.5)+'"/>'
     +'<circle cx="135" cy="185" r="58" fill="'+glowCol+'" opacity="'+(st.on?0.22:0)+'"/>';
   s+=txt(135,292,L(sm.nameAr,sm.nameEn),"#c9d4de",12);
   /* spectrum curve, peak shifts left with T */
   var gx=300,gy=110,gw=280,gh=150,peakT=1-frac*0.62;
   var d="";
   for(var k=0;k<=60;k++){var t=k/60;
     var yv=Math.exp(-Math.pow((t-peakT)/0.16,2))*(0.35+0.65*frac);
     d+=(k?"L":"M")+(gx+t*gw).toFixed(1)+" "+(gy+gh-yv*gh*0.92).toFixed(1)+" ";}
   s+='<g><rect x="'+gx+'" y="'+gy+'" width="'+gw+'" height="'+gh+'" rx="8" fill="#050d0f" stroke="#173a3a"/>'
     +(st.on?'<path d="'+d+'" fill="none" stroke="#f0b93e" stroke-width="3"/>'
       +'<line x1="'+(gx+peakT*gw)+'" y1="'+gy+'" x2="'+(gx+peakT*gw)+'" y2="'+(gy+gh)+'" stroke="#5ef2c0" stroke-width="2" stroke-dasharray="5 4"/>':"")
     +'</g>';
   s+=txt(gx+gw/2,gy-12,"SPECTRUM · λ →","#c9d4de",12);
   s+=txt(gx+gw/2,gy+gh+22,st.on?("λmax = "+st.read.toFixed(0)+" nm"):L("المطياف صامت","spectrometer silent"),"#5ef2c0",13);
   s+=disp(p,300,318,280,104,"PEAK · λmax",st.on?st.read.toFixed(0):"— —","nm · LC 5 nm");
   s+=H.box(p,50,318,220,64,L("أحمر ثم برتقالي ثم أبيض","RED, ORANGE, THEN WHITE"),L("القمة تزحف نحو الأزرق","peak slides toward blue"));
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"b",value:fit.slope,unit:"µm·K",accepted:sm.b};},
 xrows:function(fit,out,sm){return[
   ["ميل خط طول موجي القمة ضد مقلوب الحرارة","The slope of peak wavelength against reciprocal temperature","slope = "+fit.slope.toFixed(0)+" µm·K"],
   ["مقطع الخط، ويقترب من الصفر عند حرارة لا نهائية","The intercept, approaching zero at infinite temperature","intercept = "+fit.inter.toFixed(0)+" nm"],
   ["التعويض: ثابت فين من الميل مباشرة","Substituting: Wien's constant is the slope itself","b = "+out.value.toFixed(0)+" µm·K"]];},
 explainAr:function(out,err,sm){return "سخّنت "+sm.nameAr+" عند ست حرارات مختلفة على الأقل وقرأت طول موجي قمة طيفه وكتبته بنفسك. رسم طول موجي القمة ضد مقلوب الحرارة أعطى خطًا ميله ثابت فين "+out.value.toFixed(0)+" µm·K ضد المقبول 2898 بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: قمة الإشعاع تزحف نحو الأطوال القصيرة كلما سخن الجسم، فمن لون التوهج وحده تُقرأ حرارة النجوم والأفران.";},
 explainEn:function(out,err,sm){return "You heated "+sm.nameEn.toLowerCase()+" at six different temperatures at least, reading and typing its spectrum peak wavelength yourself. Plotting peak wavelength against reciprocal temperature gave a line whose slope is Wien's constant "+out.value.toFixed(0)+" µm K against the accepted 2898, an error of "+err.toFixed(2)+" percent. The lesson: the radiation peak slides to shorter wavelengths as a body heats, so from glow colour alone the temperature of stars and furnaces is read.";},
 reportCols:{x:["الحرارة T (K)","Temperature T (K)"],read:["طول موجي القمة (nm)","Peak wavelength (nm)"]},
 instr:{
  aimAr:"استخراج ثابت فين من ميل خط طول موجي قمة الإشعاع ضد مقلوب الحرارة المطلقة.",
  aimEn:"To extract Wien's constant from the slope of peak wavelength against reciprocal absolute temperature.",
  ideaAr:"كل جسم ساخن يشع طيفًا متصلًا له قمة عند طول موجي يحدده قانون فين: حاصل ضرب طول موجي القمة في الحرارة المطلقة ثابت عالمي. عند 800 كلفن القمة في تحت الحمراء والتوهج أحمر خافت، وعند 2000 كلفن تزحف القمة نحو المرئي فيبيضّ التوهج.",
  ideaEn:"Every hot body radiates a continuous spectrum with a peak at a wavelength set by Wien's law: peak wavelength times absolute temperature is a universal constant. At 800 kelvin the peak is infrared and the glow dull red; at 2000 kelvin the peak slides toward the visible and the glow whitens.",
  worksAr:"التجويف جسم أسود مثالي فطيفه طيف بلانك النقي، والمطياف يعرض طول موجي القمة لأقرب 5 nm. عند كل حرارة تقرأ القمة وتكتبها، وترى منحنى الطيف وقمته تزحف في المشهد مع لون التوهج.",
  worksEn:"The cavity is an ideal blackbody so its spectrum is the pure Planck spectrum, and the spectrometer shows the peak wavelength to the nearest 5 nm. At each temperature you read the peak and type it, watching the spectrum curve and its peak slide in the scene with the glow colour.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، والحرارة من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب طول موجي القمة كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, temperature from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the peak wavelength as read.",
  stepsAr:["بدّل التجويف من قائمة العينات في الدوك، وصفوف كل تجويف محفوظة كما تركتها، وإكمال أي تجويف واحد يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يتوهج التجويف ويرسم المطياف منحنى الطيف.",
   "اضبط حرارة التجويف من الوسادات أو القائمة، ولاحظ لون التوهج وقمة المنحنى تزحف نحو الأزرق.",
   "اقرأ طول موجي القمة واكتبه بالكيباد، وكرر عند ست حرارات مختلفة على الأقل موزعة من 800 إلى 2000 كلفن؛ فالحرارة المكررة مستبعدة وسببها مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: طول موجي القمة ضد مقلوب الحرارة وخط ميله ثابت فين، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the cavity from the dock sample popover; every cavity keeps its own preserved rows, and completing any one cavity is enough.",
   "Switch the power on by tapping its switch in the scene until the cavity glows and the spectrometer draws the spectrum curve.",
   "Set the cavity temperature from the pads or the menu, watching the glow colour and curve peak slide toward blue.",
   "Read the peak wavelength and type it on the keypad, repeating at six different temperatures at least spread from 800 to 2000 kelvin; a repeated temperature is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: peak wavelength against reciprocal temperature with a line whose slope is Wien's constant, then press the finish button."],
  extractAr:"من أرقامك أنت: خط طول موجي القمة ضد مقلوب الحرارة ميله ثابت فين ومقطعه يقترب من الصفر، ويقارن الثابت بالمقبول 2898 µm·K ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the peak wavelength against reciprocal temperature line has slope Wien's constant and intercept approaching zero; the constant is compared with the accepted 2898 µm K, with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: استعمال الحرارة المئوية بدل المطلقة في قانون فين. والظن أن القمة عند لون التوهج المرئي دائمًا، وهي عند حرارة الغرفة في تحت الحمراء البعيدة نحو 10 ميكرومتر. والخلط بين قانون فين لموضع القمة وقانون ستيفان لمساحة الطيف كلها وقدرتها الكلية.",
  watchEn:"Common mistakes: using Celsius instead of absolute temperature in Wien's law. Thinking the peak is always at the visible glow colour; at room temperature it is in the far infrared near 10 micrometres. Confusing Wien's law for peak position with Stefan's law for the whole spectrum area and total power."},
 prep:{
  methodAr:["شغّل الطاقة واضبط حرارة التجويف.","اقرأ طول موجي قمة الطيف واكتبه بالكيباد، ولاحظ لون التوهج.","كرر عند ست حرارات متباعدة وارسم القمة ضد مقلوب الحرارة واستخرج ثابت فين من الميل."],
  methodEn:["Switch the power on and set the cavity temperature.","Read the spectrum peak wavelength and type it on the keypad, watching the glow colour.","Repeat at six spread temperatures, plot peak against reciprocal temperature and extract Wien's constant from the slope."],
  objAr:["فهم طيف الجسم الأسود وقمته المتحركة.","ربط لون التوهج بدرجة الحرارة المطلقة.","استخراج ثابت فين من ميل خط."],
  objEn:["Understand the blackbody spectrum and its moving peak.","Link glow colour to absolute temperature.","Extract Wien's constant from a line slope."],
  princAr:"حاصل ضرب طول موجي القمة في الحرارة المطلقة ثابت عالمي، فرسم القمة ضد مقلوب الحرارة خط من الأصل ميله ثابت فين.",
  princEn:"Peak wavelength times absolute temperature is a universal constant, so peak against reciprocal temperature is a line through the origin of slope Wien's constant.",
  predQAr:"جسم أسود حرارته 2900 كلفن. طول موجي قمة طيفه؟",
  predQEn:"A blackbody at 2900 kelvin. Its spectrum peak wavelength?",
  predOptsAr:["نحو 1000 nm في تحت الحمراء القريبة","نحو 500 nm أخضر","نحو 2900 nm"],
  predOptsEn:["About 1000 nm in the near infrared","About 500 nm green","About 2900 nm"],
  predVerdAr:["توقعك: 1000 nm، وهو الصواب: 2898/2900 يساوي نحو 1.0 ميكرومتر.",
   "توقعك: 500 nm. هذا يحتاج حرارة نحو 5800 كلفن كسطح الشمس، لا 2900.",
   "توقعك: 2900 nm. قانون فين قسمة لا مساواة عددية: القمة الثابت على الحرارة."],
  predVerdEn:["Your prediction: 1000 nm, and that is right: 2898/2900 is about 1.0 micrometre.",
   "Your prediction: 500 nm. That needs about 5800 kelvin like the Sun surface, not 2900.",
   "Your prediction: 2900 nm. Wien's law is a division, not a numerical equality: peak is constant over temperature."],
  guideAr:"هدفك ثابت فين من ميل رسم طول موجي القمة ضد مقلوب الحرارة المطلقة، ولون التوهج شاهد زحف القمة.",
  guideEn:"Your goal is Wien's constant from the slope of peak wavelength against reciprocal absolute temperature, the glow colour witnessing the peak slide.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض لثابت فين من الميل.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for Wien's constant from the slope."},
 theory:{
  sAr:"كل ما حولك يشع: جسمك عند 310 كلفن قمته نحو 9.3 ميكرومتر في تحت الحمراء، ولهذا تراك كاميرات الحرارة في الظلام. وسطح الشمس عند 5800 كلفن قمته نحو 500 نانومتر في قلب المرئي، ولهذا تطورت عيوننا حساسة هناك. قانون فين للإزاحة يربط موضع قمة طيف الجسم الأسود بحرارته المطلقة بثابت عالمي واحد، وهو أداة الفلكيين لقياس حرارة النجوم من ألوانها وأداة المهندسين لقياس حرارة الأفران دون لمسها.",
  sEn:"Everything around you radiates: your body at 310 kelvin peaks near 9.3 micrometres in the infrared, which is why thermal cameras see you in the dark. The Sun surface at 5800 kelvin peaks near 500 nanometres in the heart of the visible, which is why our eyes evolved sensitive there. Wien's displacement law links a blackbody spectrum peak position to its absolute temperature by one universal constant, the astronomers' tool for star temperatures from their colours and the engineers' tool for furnace temperatures without touching them.",
  fx:"\\lambda_{max}\\,T = b = 2898\\ \\mu m\\cdot K \\qquad E_b = \\sigma T^4",
  fpAr:"طول موجي القمة في الحرارة المطلقة يساوي ثابت فين 2898 ميكرومتر كلفن، والقدرة الكلية المشعة تتناسب مع الحرارة المطلقة أس أربعة بقانون ستيفان",
  fpEn:"Peak wavelength times absolute temperature equals Wien's constant 2898 micrometre kelvin, and total radiated power is proportional to absolute temperature to the fourth by Stefan's law",
  dAr:"الحرارة بالكلفن على درجات المنصة من 800 إلى 2000، وطول موجي القمة يُقرأ لأقرب 5 nm. التجاويف الثلاثة أجسام سوداء مثالية فثابتها واحد مقبول 2898 µm·K، والاختلاف بينها في الانبعاثية وشدة الطيف لا في موضع قمته، وإكمال أي تجويف واحد يحقق الهدف. هذه نقطة فيزيائية مقصودة: موضع القمة خاصية حرارة وحدها لا مادة.",
  dEn:"Temperature in kelvin on the bench steps from 800 to 2000, and peak wavelength read to the nearest 5 nm. The three cavities are ideal blackbodies so their constant is one accepted 2898 µm K, differing in emissivity and spectrum intensity, not peak position, and completing any one cavity meets the goal. This is an intended physical point: peak position is a property of temperature alone, not material.",
  derAr:"اشتقاق القانون: طيف بلانك يعطي الشدة عند كل طول موجي بدلالة الحرارة، واشتقاقه بالنسبة للطول الموجي ومساواة المشتقة بالصفر يعطيان معادلة لا حل مغلق لها، حلها العددي أن حاصل ضرب القمة في الحرارة ثابت. فين وصل إلى القانون قبل بلانك بحجج ديناميكا حرارية عامة، فالقانون أعمق من نموذج مادة بعينها: أي إشعاع حراري متوازن يزحف قمته بهذه النسبة.",
  derEn:"Deriving the law: the Planck spectrum gives intensity at each wavelength in terms of temperature, and differentiating with respect to wavelength and setting the derivative to zero gives an equation with no closed solution, whose numerical solution is that peak times temperature is constant. Wien reached the law before Planck by general thermodynamic arguments, so it is deeper than any one material model: any equilibrium thermal radiation slides its peak by this ratio.",
  expAr:"مثال محلول خطوة بخطوة: تجويف عند 1000 كلفن قمته 2898/1000 = 2.898 ميكرومتر أي 2898 نانومتر في تحت الحمراء وتوهجه أحمر. وعند 2000 كلفن القمة 1449 نانومتر وتوهجه أبيض مصفر لأن ذيل الطيف المرئي امتلأ. الميل بين نقطتي الرسم: القمة ضد مقلوب الحرارة، (2898−1449)/(1.0−0.5) بوحدات الرسم يساوي 2898 وهو الثابت نفسه.",
  expEn:"Worked example, step by step: a cavity at 1000 kelvin peaks at 2898/1000 = 2.898 micrometres, that is 2898 nanometres in the infrared, glowing red. At 2000 kelvin the peak is 1449 nanometres and the glow yellow-white because the visible tail has filled. The slope between the graph points, peak against reciprocal temperature, (2898−1449)/(1.0−0.5) in graph units equals 2898, the constant itself.",
  aAr:"افتراضات القانون وحدوده: جسم أسود أو قريب منه بانبعاثية لا تتغير حديًا مع الطول الموجي، فالأسطح الانتقائية كالدهانات الملونة تشوه الطيف وتزحف قمته الظاهرة. والحرارة منتظمة على السطح المشع. والقانون لموضع القمة فقط، أما القدرة الكلية فقانون ستيفان أس أربعة، والخلط بينهما خطأ شائع في مسائل الإشعاع.",
  aEn:"Assumptions and limits: a blackbody or near it with emissivity not changing sharply with wavelength; selective surfaces such as coloured paints distort the spectrum and shift its apparent peak. Temperature uniform over the radiating surface. The law is for peak position only; total power is Stefan's fourth-power law, and confusing them is a common radiation-problem error.",
  mAr:"أخطاء شائعة: الحرارة بالمئوية في القانون. والظن أن الجسم البارد لا يشع، وهو يشع في تحت الحمراء دائمًا. واعتبار لون التوهج طول موجي القمة نفسه، واللون ذيل الطيف المرئي بينما القمة قد تكون في تحت الحمراء. ونسيان أن ثابت فين بوحدة طول في حرارة لا طول وحده.",
  mEn:"Common mistakes: Celsius temperature in the law. Thinking a cold body does not radiate; it always radiates in the infrared. Taking glow colour as the peak wavelength itself; colour is the visible tail while the peak may be infrared. Forgetting Wien's constant has units of length times temperature, not length alone."},
 quiz:[
  ["جسم أسود حرارته 1450 كلفن. طول موجي قمته؟",["نحو 2000 nm","نحو 1000 nm","نحو 500 nm"],0,"2898/1450 يساوي نحو 2.0 ميكرومتر أي 2000 نانومتر."],
  ["نجم قمته عند 500 nm. حرارة سطحه تقريبًا؟",["5800 كلفن","2900 كلفن","1450 كلفن"],0,"الحرارة = 2898/0.5 تساوي نحو 5800 كلفن كالشمس."],
  ["ليه قمة إشعاع جسم الإنسان في تحت الحمراء؟",["لأن حرارته 310 كلفن فقمته نحو 9.3 ميكرومتر","لأن الجلد يمتص المرئي","لأنه لا يشع أصلًا"],0,"قانون فين: 2898/310 يساوي نحو 9.3 ميكرومتر في تحت الحمراء."]],
 quizEn:[
  ["A blackbody at 1450 kelvin. Its peak wavelength?",["About 2000 nm","About 1000 nm","About 500 nm"],0,"2898/1450 is about 2.0 micrometres, that is 2000 nanometres."],
  ["A star peaks at 500 nm. Its surface temperature about?",["5800 kelvin","2900 kelvin","1450 kelvin"],0,"Temperature = 2898/0.5 is about 5800 kelvin like the Sun."],
  ["Why is human body radiation peak in the infrared?",["Its temperature is 310 kelvin so its peak is about 9.3 micrometres","Skin absorbs visible","It does not radiate at all"],0,"Wien's law: 2898/310 is about 9.3 micrometres in the infrared."]],
 choice:{q:"فرن قمته عند 966 nm. حرارته المطلقة تقريبًا؟",opts:["3000 كلفن","1500 كلفن","6000 كلفن"],ans:0,
  ex:"الحرارة = 2898/0.966 تساوي نحو 3000 كلفن."},
 choiceEn:{q:"A furnace peaks at 966 nm. Its absolute temperature about?",opts:["3000 kelvin","1500 kelvin","6000 kelvin"],ans:0,
  ex:"Temperature = 2898/0.966 is about 3000 kelvin."}
});

/* ================= 116: Projectile motion with air drag ================= */
/* Quadratic drag a = -k|v|v integrated numerically (RK4, dt=2ms);
   extraction grid-searches k against the learner's own ranges. */
var rangeDragCache={};
function rangeDrag(v0,k){
  var ckey=v0+"|"+k.toFixed(5);
  if(rangeDragCache[ckey]!=null)return rangeDragCache[ckey];
  var th=Math.PI/4,x=0,y=0,vx=v0*Math.cos(th),vy=v0*Math.sin(th),dt=0.002,g=9.81;
  function acc(vx,vy){var v=Math.hypot(vx,vy);return[-k*v*vx,-g-k*v*vy];}
  for(var i=0;i<20000;i++){
    var a1=acc(vx,vy);
    var a2=acc(vx+a1[0]*dt/2,vy+a1[1]*dt/2);
    var a3=acc(vx+a2[0]*dt/2,vy+a2[1]*dt/2);
    var a4=acc(vx+a3[0]*dt,vy+a3[1]*dt);
    var nvx=vx+dt*(a1[0]+2*a2[0]+2*a3[0]+a4[0])/6;
    var nvy=vy+dt*(a1[1]+2*a2[1]+2*a3[1]+a4[1])/6;
    var nx=x+dt*(vx+nvx)/2,ny=y+dt*(vy+nvy)/2;
    if(ny<0&&vy<0){var f=y/(y-ny);var rr=x+f*(nx-x);rangeDragCache[ckey]=rr;return rr;}
    x=nx;y=ny;vx=nvx;vy=nvy;
  }
  rangeDragCache[ckey]=x;return x;
}
EXPS.push({
 n:116,figFn:function(t){return Math.pow(t,0.72);},figCapAr:"منحنى المدى ضد مربع سرعة الإطلاق ينحني تحت خط الفراغ المستقيم، والانحناء يزداد عند السرعات العالية لأن مقاومة الهواء تربيعية.",figCapEn:"Range against launch speed squared bends below the straight vacuum line, and the bending grows at high speeds because air drag is quadratic.",lab:"ميكانيكا",lvl:1,spec:"mech",bookTag:"Serway · Projectile",
 titleAr:"حركة مقذوفات بمقاومة هواء",
 titleEn:"Projectile Motion with Air Drag",
 goalAr:"تطلق كرة بمدفع زنبركي بزاوية معلنة 45 درجة وسرعات إطلاق متباعدة، وتقرأ مدى سقوطها على شريط القياس وتكتبه بنفسك. تقارن مداك بالمدى الفراغي v0²/g فتراه أقصر منه دائمًا، وتستخرج معامل مقاومة الهواء التربيعية k بملاءمة نموذج السحب لمداك المقاس، وتقارنه بالمقبول لهذه الكرة.",
 goalEn:"Launch a ball from a spring cannon at a stated 45 degree angle and well-spread launch speeds, read its landing range on the measuring tape and type it yourself. Compare your range with the vacuum range v0 squared over g, always shorter, and extract the quadratic air-drag coefficient k by fitting the drag model to your measured ranges, compared with the accepted value for this ball.",
 topicsAr:["المدى الفراغي وزاوية 45 درجة","مقاومة الهواء التربيعية ومعاملها","لماذا يقصر المدى مع السرعة نسبيًا","استخراج معامل السحب بملاءمة نموذج"],
 formula:"R_{vac} = \\dfrac{v_0^2}{g} \\qquad \\vec a_{drag} = -k|\\vec v|\\,\\vec v",
 settings:[8,11,14,17,20,23,26,29],setShort:"v0",fmtX:function(x){return x+" m/s";},
 setTitleAr:"سرعة الإطلاق",setTitleEn:"Launch speed",
 readTitle:"Range",readUnit:"m",readMin:0,readMax:100,res:0.1,scatter:0.004,
 samples:[
  {key:"a",k:0.004,nameAr:"الكرة أ",nameEn:"Ball A"},
  {key:"b",k:0.008,nameAr:"الكرة ب",nameEn:"Ball B"},
  {key:"c",k:0.014,nameAr:"الكرة ج",nameEn:"Ball C"}],
 trueRead:function(sm,x){return rangeDrag(x,sm.k);},
 pt:function(r){return{x:r.x*r.x,y:r.read};},
 graph:{xAr:"مربع سرعة الإطلاق v0² ((m/s)²)",xEn:"Launch speed squared v0² ((m/s)²)",
   yAr:"المدى R (m)",yEn:"Range R (m)",
   xMin:0,xMax:900,yMin:0,yMax:90,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : المدى ضد مربع سرعة الإطلاق، منحنيًا تحت خط الفراغ",graphIntroEn:" : range against launch speed squared, curving below the vacuum line",
 colsAr:["القياس","سرعة الإطلاق (m/s)","المدى المقاس (m)","المدى الفراغي (m)","الحالة",""],
 colsEn:["Run","Launch speed (m/s)","Measured range (m)","Vacuum range (m)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(1),(r.x*r.x/9.81).toFixed(1)];},
 tableAr:"، وسرعة الإطلاق من ضبطك والمدى من كتابتك أنت، والرسم المدى ضد مربع السرعة منحنيًا تحت خط الفراغ، والاستخراج بملاءمة نموذج السحب التربيعي لنقاطك.",
 tableEn:", the launch speed from your setting and the range typed by you, the graph of range against speed squared curving below the vacuum line, extraction by fitting the quadratic drag model to your points.",
 gateHintAr:"وزّع سرعات الإطلاق من 8 إلى 29 مترًا في الثانية حتى يظهر انحناء السحب بوضوح عند السرعات العالية.",
 gateHintEn:"Spread the launch speeds from 8 to 29 metres per second so drag curvature shows clearly at high speeds.",
 ariaAr:"مساحة عمل المقذوفات: مدفع زنبركي بزاوية 45 درجة ومسار كرة منحني بمقاومة الهواء وشريط قياس مدى. شغّل الطاقة، واضبط سرعة الإطلاق، واقرأ المدى واكتبه بالكيباد.",
 ariaEn:"The projectile workspace: a spring cannon at 45 degrees, a ball trajectory curved by air drag and a range measuring tape. Switch the power on, set the launch speed, read the range and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط سرعة الإطلاق، واقرأ مدى سقوط الكرة على شريط القياس واكتبه بالكيباد عند ست سرعات مختلفة على الأقل.",
 hintEn:"Switch the power on, set the launch speed, read the ball landing range on the measuring tape and type it on the keypad at six different speeds at least.",
 keypadAr:"اقرأ مدى السقوط على شريط القياس لأقرب 0.1 m واكتبه بنفسك؛ يتسجل كما كتبته.",
 keypadEn:"Read the landing range on the measuring tape to the nearest 0.1 m and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   var R=st.on?st.read:rangeDrag(st.x,sm.k);
   var Rv=st.x*st.x/9.81;
   var ox=110,oy=360,scale=Math.min(7.2,520/Math.max(Rv,10));
   /* vacuum parabola dashed */
   var d1="",d2="";
   for(var i=0;i<=40;i++){var t=i/40;
     var xv=ox+Rv*t*scale,yv=oy-4*(Rv/4)*t*(1-t)*scale*0.62;
     d1+=(i?"L":"M")+xv.toFixed(1)+" "+yv.toFixed(1)+" ";
     var xd=ox+R*Math.pow(t,0.92)*scale,yd=oy-4*(R/4)*Math.pow(t,0.85)*(1-t)*scale*0.62;
     d2+=(i?"L":"M")+xd.toFixed(1)+" "+yd.toFixed(1)+" ";}
   s+='<path d="'+d1+'" fill="none" stroke="#7d99a3" stroke-width="2" stroke-dasharray="6 5" opacity="0.7"/>';
   if(st.on)s+='<path d="'+d2+'" fill="none" stroke="#5ef2c0" stroke-width="3.5"/>';
   s+=txt(ox+Rv*scale*0.72,oy-Rv*scale*0.34,L("فراغ","vacuum"),"#7d99a3",11);
   s+=txt(ox+R*scale*0.55,oy-R*scale*0.30,L("بهواء","with air"),"#5ef2c0",11);
   /* cannon at 45 degrees */
   s+='<g transform="rotate(-45 '+ox+' '+oy+')"><rect x="'+(ox-14)+'" y="'+(oy-16)+'" width="86" height="32" rx="8" fill="url(#'+p+'-anod)" stroke="#0b0e11"/></g>'
     +'<circle cx="'+ox+'" cy="'+oy+'" r="17" fill="#39414a" stroke="#0b0e11" stroke-width="2"/>'
     +'<rect x="'+(ox-44)+'" y="'+oy+'" width="88" height="14" rx="5" fill="url(#'+p+'-wood)" stroke="#0b0e11"/>';
   s+=txt(ox,oy+38,"45° · v0 = "+st.x+" m/s","#f0b93e",13);
   /* landing marker + tape */
   s+='<line x1="'+ox+'" y1="'+(oy+58)+'" x2="660" y2="'+(oy+58)+'" stroke="#9fb0bd" stroke-width="3"/>';
   for(var m=0;m<=8;m++)s+='<line x1="'+(ox+m*68)+'" y1="'+(oy+50)+'" x2="'+(ox+m*68)+'" y2="'+(oy+66)+'" stroke="#9fb0bd" stroke-width="2"/>';
   if(st.on)s+='<circle cx="'+(ox+R*scale)+'" cy="'+oy+'" r="10" fill="#f0b93e" stroke="#0b0e11" stroke-width="2"/>'
     +'<line x1="'+(ox+R*scale)+'" y1="'+oy+'" x2="'+(ox+R*scale)+'" y2="'+(oy+58)+'" stroke="#f0b93e" stroke-width="2" stroke-dasharray="4 3"/>';
   s+=disp(p,356,64,220,100,"RANGE · R",st.on?st.read.toFixed(1):"— —","m · LC 0.1 m");
   s+=txt(180,80,L(sm.nameAr,sm.nameEn),"#c9d4de",13);
   s+=txt(180,104,L("المدى الفراغي ","vacuum range ")+Rv.toFixed(1)+" m","#9fb0bd",12);
   s+=psuBox(p,st.on);
   return s;
 },
 extractCustom:function(rows,sm,counted,excluded,pts,gates){
   var NEED=6;
   if(counted.length<NEED||gates.distinct<NEED)
     return{ok:false,pts:pts,excluded:excluded,gates:gates};
   var best=null;
   for(var k=0.0005;k<=0.030;k+=0.00025){
     var sse=0;
     counted.forEach(function(r){var d=rangeDrag(r.x,k)-r.read;sse+=d*d;});
     if(!best||sse<best.sse)best={k:k,sse:sse};
   }
   var fit=O.fitLine(pts);
   var err=Math.abs(best.k-sm.k)/sm.k*100;
   var xrows=[
     ["ملاءمة نموذج السحب التربيعي لمداك المقاس عند كل السرعات","Fitting the quadratic drag model to your measured ranges at all speeds","k grid search, SSE = "+best.sse.toFixed(3)+" m²"],
     ["المدى الفراغي عند أعلى سرعة مقابل مداك المقاس عندها","Vacuum range at the highest speed against your measured range there",
      "Rvac = "+(29*29/9.81).toFixed(1)+" m"],
     ["التعويض: معامل السحب المستخرج من الملاءمة","Substituting: drag coefficient extracted from the fit","k = "+best.k.toFixed(4)+" /m"],
     ["القيمة المقبولة ونسبة خطأ مستخرجك","The accepted value and your percentage error","k true = "+sm.k.toFixed(3)+" /m (error "+err.toFixed(2)+"%)"]];
   return{ok:true,pts:pts,excluded:excluded,gates:gates,fit:fit,
     result:{sym:"k",value:best.k,unit:"/m",accepted:sm.k,errPct:err},
     xrows:xrows,
     explainAr:"أطلقت "+sm.nameAr+" بزاوية 45 درجة عند ست سرعات مختلفة على الأقل وقرأت مدى السقوط وكتبته بنفسك، فجاء مداك أقصر من الفراغي دائمًا وبفارق يكبر مع السرعة. ملاءمة نموذج السحب التربيعي لنقاطك أعطت معامل مقاومة k = "+best.k.toFixed(4)+" لكل متر ضد المقبول "+sm.k.toFixed(3)+" بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: مقاومة الهواء تربيعية في السرعة، فمضاعفة سرعة الإطلاق لا تضاعف المدى أربع مرات كما في الفراغ.",
     explainEn:"You launched "+sm.nameEn.toLowerCase()+" at 45 degrees at six different speeds at least, reading and typing the landing range yourself, your range always shorter than vacuum by a gap growing with speed. Fitting the quadratic drag model to your points gave drag coefficient k = "+best.k.toFixed(4)+" per metre against the accepted "+sm.k.toFixed(3)+", an error of "+err.toFixed(2)+" percent. The lesson: air drag is quadratic in speed, so doubling launch speed does not quadruple range as in vacuum."};
 },
 reportCols:{x:["سرعة الإطلاق (m/s)","Launch speed (m/s)"],read:["المدى المقاس (m)","Measured range (m)"]},
 instr:{
  aimAr:"استخراج معامل مقاومة الهواء التربيعية لكرة من ملاءمة نموذج السحب لمداها المقاس عند سرعات إطلاق متباعدة.",
  aimEn:"To extract a ball quadratic air-drag coefficient by fitting the drag model to its measured range at well-spread launch speeds.",
  ideaAr:"في الفراغ المدى عند 45 درجة يساوي مربع سرعة الإطلاق على g، والمسار قطع مكافئ متماثل. الهواء يضيف قوة سحب تعاكس السرعة وتتناسب مع مربعها، فتقصر المدى وتشوه التماثل: النزول أشد انحدارًا من الصعود. معامل السحب k يلخص كتلة الكرة وحجمها وشكلها في رقم واحد بوحدة مقلوب الطول.",
  ideaEn:"In vacuum the range at 45 degrees equals launch speed squared over g, and the trajectory is a symmetric parabola. Air adds a drag force opposing velocity and proportional to its square, shortening the range and breaking symmetry: descent is steeper than ascent. The drag coefficient k summarises the ball mass, size and shape in one number of reciprocal length units.",
  worksAr:"زاوية الإطلاق معلنة 45 درجة ثابتة، وسرعة الإطلاق على درجات المنصة، والمدى يُقرأ على شريط قياس لأقرب 0.1 m. المسار المتقطع في المشهد هو الفراغي والمتصل هو بهواء، والفارق بينهما يكبر مع السرعة.",
  worksEn:"Launch angle is stated fixed 45 degrees, launch speed on the bench steps, and range read on a measuring tape to the nearest 0.1 m. The dashed trajectory in the scene is vacuum and the solid is with air, the gap between them growing with speed.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وسرعة الإطلاق من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب المدى كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, launch speed from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the range as read.",
  stepsAr:["بدّل الكرة من قائمة العينات في الدوك، وصفوف كل كرة محفوظة كما تركتها، وإكمال أي كرة واحدة يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يظهر مسار الكرة وعلامة سقوطها على شريط القياس.",
   "اضبط سرعة الإطلاق من الوسادات أو القائمة، وقارن مسار الهواء المتصل بمسار الفراغ المتقطع.",
   "اقرأ المدى واكتبه بالكيباد، وكرر عند ست سرعات مختلفة على الأقل موزعة من 8 إلى 29 مترًا في الثانية؛ فالسرعة المكررة مستبعدة وسببها مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: المدى ضد مربع السرعة منحنيًا تحت خط الفراغ، وملاءمة النموذج تعطي معامل السحب، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the ball from the dock sample popover; every ball keeps its own preserved rows, and completing any one ball is enough.",
   "Switch the power on by tapping its switch in the scene until the ball trajectory and landing marker show on the measuring tape.",
   "Set the launch speed from the pads or the menu, comparing the solid air trajectory with the dashed vacuum one.",
   "Read the range and type it on the keypad, repeating at six different speeds at least spread from 8 to 29 metres per second; a repeated speed is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: range against speed squared curving below the vacuum line, model fitting giving the drag coefficient, then press the finish button."],
  extractAr:"من أرقامك أنت: المنصة تدمج معادلات الحركة بسحب تربيعي عدديًا عند قيم k متدرجة وتختار ما يطابق مداك المقاس بأقل مربعات فروق، ويقارن المعامل بالمقبول لهذه الكرة ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the bench integrates the equations of motion with quadratic drag numerically at stepped k values and chooses what matches your measured ranges with least squared differences; the coefficient is compared with the accepted value for this ball, with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: استعمال قانون المدى الفراغي في الهواء ثم لوم القياس. والظن أن السحب خطي في السرعة دائمًا، وهو تربيعي عند سرعات الكرة المعتادة وخطي فقط للجسيمات الدقيقة البطيئة. ونسيان أن زاوية أقصى مدى في الهواء أقل من 45 درجة لأن البقاء الطويل في الهواء يكلف سحبًا. والخلط بين معامل السحب k هنا ومعامل السحب اللابعدي في هندسة الطيران.",
  watchEn:"Common mistakes: using the vacuum range law in air then blaming the measurement. Thinking drag is always linear in speed; it is quadratic at ordinary ball speeds and linear only for tiny slow particles. Forgetting the maximum-range angle in air is below 45 degrees because long airtime costs drag. Confusing the drag coefficient k here with the dimensionless drag coefficient of aeronautical engineering."},
 prep:{
  methodAr:["شغّل الطاقة واضبط سرعة الإطلاق بزاوية 45 درجة.","اقرأ مدى السقوط على شريط القياس واكتبه بالكيباد.","كرر عند ست سرعات متباعدة ولاءم نموذج السحب التربيعي لاستخراج k."],
  methodEn:["Switch the power on and set the launch speed at 45 degrees.","Read the landing range on the measuring tape and type it on the keypad.","Repeat at six spread speeds and fit the quadratic drag model to extract k."],
  objAr:["مقارنة المدى الحقيقي بالمدى الفراغي.","فهم السحب التربيعي وتشويهه تماثل المسار.","استخراج معامل سحب بملاءمة نموذج عددي."],
  objEn:["Compare real range with vacuum range.","Understand quadratic drag and its breaking of trajectory symmetry.","Extract a drag coefficient by fitting a numerical model."],
  princAr:"تسارع السحب يساوي سالب k في مقدار السرعة في متجه السرعة، فالمدى أقصر من الفراغي دائمًا وبفارق يكبر مع سرعة الإطلاق.",
  princEn:"Drag acceleration equals minus k times speed magnitude times the velocity vector, so range is always shorter than vacuum by a gap growing with launch speed.",
  predQAr:"كرة أُطلقت بسرعة مضاعفة في الهواء. مداها مقارنة بالمدى الأصلي؟",
  predQEn:"A ball launched at double speed in air. Its range compared with the original?",
  predOptsAr:["أقل من أربعة أمثال بسبب السحب التربيعي","أربعة أمثال بالضبط كما في الفراغ","ضعفان بالضبط"],
  predOptsEn:["Less than four times because of quadratic drag","Exactly four times as in vacuum","Exactly twice"],
  predVerdAr:["توقعك: أقل من أربعة أمثال، وهو الصواب: السحب يكبر مع مربع السرعة فيأكل جزءًا أكبر من المدى الفراغي عند السرعة العالية.",
   "توقعك: أربعة أمثال. هذا قانون الفراغ، والهواء يخصم نسبة أكبر كلما زادت السرعة.",
   "توقعك: ضعفان. حتى مع السحب المدى يكبر بأكثر من الضعف، لكنه لا يبلغ أربعة الأمثال الفراغية."],
  predVerdEn:["Your prediction: less than four times, and that is right: drag grows with speed squared, eating a larger share of vacuum range at high speed.",
   "Your prediction: four times. That is the vacuum law; air deducts a larger fraction as speed rises.",
   "Your prediction: twice. Even with drag range grows by more than double, but never reaches the vacuum fourfold."],
  guideAr:"هدفك معامل مقاومة الهواء k من ملاءمة نموذج السحب التربيعي لمداك المقاس عند سرعات متباعدة.",
  guideEn:"Your goal is the air-drag coefficient k from fitting the quadratic drag model to your measured ranges at spread speeds.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك منحنية تحت خط الفراغ وخطوات ملاءمة النموذج لمعامل السحب.",
  guideExEn:"Open the graph and extraction panel to see your points curving below the vacuum line and the model-fitting steps for the drag coefficient."},
 theory:{
  sAr:"كتب الفيزياء تبدأ بالمقذوف في الفراغ لأنه يحل بورقة وقلم: مدى يساوي مربع السرعة على g عند 45 درجة ومسار متماثل. لكن كل كرة حقيقية تطير في هواء يقاومها بقوة تتناسب مع مربع سرعتها، فتقصر مداها وتجعل نزولها أشد من صعودها. الفرق بين النموذجين ليس تصحيحًا صغيرًا عند السرعات العالية: كرة تنس سريعة تخسر جزءًا كبيرًا من مداها الفراغي. في هذه التجربة تقيس المدى عند سرعات متباعدة وتستخرج معامل السحب بملاءمة النموذج العددي لقياساتك، وهي طريقة الفيزياء الحديثة حين لا يوجد حل مغلق.",
  sEn:"Physics books start with the vacuum projectile because it solves with paper and pencil: range equals speed squared over g at 45 degrees and a symmetric trajectory. But every real ball flies in air resisting it with a force proportional to speed squared, shortening its range and making descent steeper than ascent. The difference between the models is no small correction at high speeds: a fast tennis ball loses a large share of its vacuum range. In this experiment you measure range at spread speeds and extract the drag coefficient by fitting the numerical model to your measurements, the modern physics method when no closed solution exists.",
  fx:"m\\dfrac{d\\vec v}{dt} = m\\vec g - k m |\\vec v|\\,\\vec v \\qquad R_{vac} = \\dfrac{v_0^2}{g}",
  fpAr:"الكتلة في التسارع تساوي الوزن ناقص قوة سحب تربيعية معاملها k في الكتلة في مقدار السرعة في متجه السرعة، والمدى الفراغي مربع سرعة الإطلاق على تسارع الجاذبية",
  fpEn:"Mass times acceleration equals weight minus a quadratic drag force of coefficient k times mass times speed magnitude times velocity vector, and vacuum range is launch speed squared over gravitational acceleration",
  dAr:"زاوية الإطلاق معلنة 45 درجة وسرعة الإطلاق على درجات المنصة والمدى يُقرأ لأقرب 0.1 m. معامل السحب k بوحدة مقلوب المتر مخفي حتى الاستخراج ويختلف بين الكرات الثلاث بحسب كتلتها وحجمها، وإكمال أي كرة واحدة يحقق الهدف. سرعة حدية الكرة عند سقوطها الرأسي هي جذر g على k، فكلما كبر k صغرت السرعة الحدية وقصر المدى.",
  dEn:"Launch angle is stated 45 degrees, launch speed on the bench steps and range read to the nearest 0.1 m. Drag coefficient k in reciprocal metres is hidden until extraction and differs among the three balls by mass and size, and completing any one ball meets the goal. The ball terminal speed in vertical fall is the square root of g over k, so larger k means smaller terminal speed and shorter range.",
  derAr:"اشتقاق النموذج: قوة السحب عند سرعات الكرة تتناسب مع كثافة الهواء ومساحة مقطع الكرة ومربع السرعة، وقسمتها على الكتلة تعطي تسارعًا معامله k يجمع هذه كلها. المعادلتان الأفقي والرأسي مقترنتان بمقدار السرعة المشترك فلا حل مغلق بسيط، والتكامل العددي خطوة خطوة هو الحل العملي. ملاءمة k لقياسات مدى عند سرعات متباعدة تفصله عن أخطاء قياس المدى لأن أثره يكبر مع السرعة بنمط مميز لا يشبه خطأ ثابتًا.",
  derEn:"Deriving the model: drag force at ball speeds is proportional to air density, ball cross-section and speed squared, and dividing by mass gives an acceleration whose coefficient k gathers all of these. The horizontal and vertical equations are coupled by the shared speed magnitude so no simple closed solution exists, and step-by-step numerical integration is the practical solution. Fitting k to range measurements at spread speeds separates it from range measurement errors because its effect grows with speed in a distinctive pattern unlike a constant error.",
  expAr:"مثال محلول خطوة بخطوة: كرة معاملها 0.008 لكل متر أُطلقت بسرعة 20 مترًا في الثانية بزاوية 45 درجة. المدى الفراغي 400/9.81 يساوي 40.8 مترًا، أما بالتكامل العددي مع السحب فالمدى نحو 32.8 مترًا، أي خسارة نحو خمس المدى. وعند 10 أمتار في الثانية المدى الفراغي 10.2 مترًا والمقاس نحو 9.6 مترًا، خسارة أصغر نسبيًا لأن السحب التربيعي يضعف سريعًا عند السرعات الصغيرة.",
  expEn:"Worked example, step by step: a ball of coefficient 0.008 per metre launched at 20 metres per second at 45 degrees. Vacuum range 400/9.81 is 40.8 metres, while numerical integration with drag gives range about 32.8 metres, a loss of about a fifth. At 10 metres per second vacuum range is 10.2 metres and measured about 9.6 metres, a smaller relative loss because quadratic drag weakens fast at small speeds.",
  aAr:"افتراضات النموذج وحدوده: هواء ساكن بلا رياح، وكرة لا تدور فلا قوة ماغنوس ترفعها أو تخفضها، ومعامل سحب ثابت مع السرعة وهو يتغير قليلًا عند أزمة السحب للكرات الملساء. والإطلاق والسقوط على الارتفاع نفسه. داخل هذه الحدود النموذج التربيعي يصف كرات الرياضة وصفًا ممتازًا، وهو ما تستعمله محاكيات المقذوفات الحقيقية.",
  aEn:"Assumptions and limits: still air with no wind, a non-spinning ball so no Magnus force lifts or drops it, and drag coefficient constant with speed, though it changes somewhat at the drag crisis for smooth balls. Launch and landing at the same height. Inside these limits the quadratic model describes sports balls excellently, which is what real projectile simulators use.",
  mAr:"أخطاء شائعة: مدى فراغي في هواء. وسحب خطي عند سرعات الكرة. وزاوية أقصى مدى 45 درجة في الهواء، وهي أقل لأن زمن الطيران الطويل يكلف سحبًا. والظن أن الكرة الأثقل تسقط أسرع بالجاذبية، وفرقها الحقيقي أن k أصغر فتقاوم السحب بزخمها.",
  mEn:"Common mistakes: vacuum range in air. Linear drag at ball speeds. Maximum-range angle 45 degrees in air; it is less because long flight time costs drag. Thinking a heavier ball falls faster by gravity; its real difference is smaller k, resisting drag with its momentum."},
 quiz:[
  ["كرة أُطلقت بسرعة 20 m/s بزاوية 45 درجة في الفراغ. مداها؟",["نحو 40.8 m","نحو 20.4 m","نحو 81.6 m"],0,"المدى الفراغي مربع السرعة على g يساوي 400/9.81 نحو 40.8 مترًا."],
  ["ليه نزول الكرة في الهواء أشد انحدارًا من صعودها؟",["لأن السحب أكل سرعتها الأفقية طوال الطيران فتقدمها يبطأ وهي تهبط","لأن الجاذبية تكبر عند النزول","لأن الهواء يدفعها لأسفل"],0,"السحب ينقص المركبة الأفقية باستمرار، فعند النزول تتقدم ببطء وتهبط بسرعة فيشتد الميل."],
  ["كرة معامل سحبها 0.008 لكل متر. سرعتها الحدية في سقوط رأسي تقريبًا؟",["35 m/s","12 m/s","1225 m/s"],0,"السرعة الحدية جذر g على k يساوي جذر 9.81/0.008 نحو 35 مترًا في الثانية."]],
 quizEn:[
  ["A ball launched at 20 m/s at 45 degrees in vacuum. Its range?",["About 40.8 m","About 20.4 m","About 81.6 m"],0,"Vacuum range is speed squared over g, 400/9.81 about 40.8 metres."],
  ["Why is a ball descent in air steeper than its ascent?",["Drag ate its horizontal speed throughout flight so it advances slowly while falling","Gravity grows on descent","Air pushes it downward"],0,"Drag continually reduces the horizontal component, so on descent it advances slowly and falls fast, steepening the slope."],
  ["A ball of drag coefficient 0.008 per metre. Its terminal speed in vertical fall about?",["35 m/s","12 m/s","1225 m/s"],0,"Terminal speed is square root of g over k, sqrt(9.81/0.008) about 35 metres per second."]],
 choice:{q:"مدى كرة في الهواء عند سرعة إطلاق عالية مقارنة بمداها الفراغي؟",opts:["أقصر دائمًا وبفارق يكبر مع السرعة","أطول لأن الهواء يحملها","مساوٍ له"],ans:0,
  ex:"السحب التربيعي يعاكس الحركة دائمًا فيقصر المدى، وأثره النسبي يكبر مع سرعة الإطلاق."},
 choiceEn:{q:"A ball range in air at high launch speed compared with its vacuum range?",opts:["Always shorter, by a gap growing with speed","Longer because air carries it","Equal to it"],ans:0,
  ex:"Quadratic drag always opposes motion, shortening range, its relative effect growing with launch speed."}
});

/* ================= 117: Collisions and centre of mass ================= */
EXPS.push({
 n:117,lab:"ميكانيكا",lvl:1,spec:"mech",bookTag:"Serway · Momentum",
 titleAr:"تصادمات ومركز كتلة",
 titleEn:"Collisions and Centre of Mass",
 goalAr:"على مسار هوائي شبه عديم الاحتكاك تصدم عربة مخفية الكتلة سرعتها المعلنة 1.20 m/s بعربة ساكنة كتلتها تضبطها على درجات متباعدة، فتلتصقان وتتحركان معًا بسرعة مركز الكتلة. تقرأ السرعة المشتركة على بوابة ضوئية وتكتبها بنفسك، وترسم مقلوب السرعة مقابل كتلة العربة الساكنة فيخرج ميل الخط بكتلة العربة المتحركة، وتقارنها بالمقبولة.",
 goalEn:"On a near-frictionless air track, a cart of hidden mass at stated speed 1.20 m/s collides with a stationary cart whose mass you set over well-spread values; they stick and move together at the centre-of-mass speed. Read the common speed on a photogate and type it yourself, plot reciprocal speed against stationary cart mass so the slope gives the moving cart mass, compared with the accepted value.",
 topicsAr:["حفظ الزخم في التصادم","سرعة مركز الكتلة لا تتغير بالتصادم","التصادم غير المرن وفقد الطاقة الحركية","استخراج كتلة مخفية من ميل خط"],
 formula:"m_1 u = (m_1+m_2) v \\qquad v_{cm} = \\dfrac{m_1 u}{m_1+m_2}",
 settings:[200,300,400,500,600,700,800,900],setShort:"m2",fmtX:function(x){return x+" g";},
 setTitleAr:"كتلة العربة الساكنة",setTitleEn:"Stationary cart mass",
 readTitle:"Common speed",readUnit:"m/s",readMin:0,readMax:2,res:0.001,scatter:0.002,
 samples:[
  {key:"a",m1:0.40,nameAr:"العربة أ",nameEn:"Cart A"},
  {key:"b",m1:0.55,nameAr:"العربة ب",nameEn:"Cart B"},
  {key:"c",m1:0.70,nameAr:"العربة ج",nameEn:"Cart C"}],
 trueRead:function(sm,x){return sm.m1*1.20/(sm.m1+x/1000);},
 pt:function(r){return{x:r.x/1000,y:1/r.read};},
 graph:{xAr:"كتلة العربة الساكنة m2 (kg)",xEn:"Stationary cart mass m2 (kg)",
   yAr:"مقلوب السرعة المشتركة 1/v (s/m)",yEn:"Reciprocal common speed 1/v (s/m)",
   xMin:0,xMax:1.0,yMin:0,yMax:3,
   xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);}},
 graphIntroAr:" : مقلوب السرعة المشتركة ضد كتلة العربة الساكنة",graphIntroEn:" : reciprocal common speed against stationary cart mass",
 colsAr:["القياس","كتلة الساكنة m2 (g)","السرعة المشتركة v (m/s)","زخم بعد التصادم (kg·m/s)","الحالة",""],
 colsEn:["Run","Stationary mass m2 (g)","Common speed v (m/s)","Momentum after (kg m/s)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(3),((r.x/1000)*r.read).toFixed(3)];},
 tableAr:"، وكتلة العربة الساكنة من ضبطك والسرعة المشتركة من كتابتك أنت، والرسم مقلوب السرعة ضد كتلة الساكنة وميله مقلوب زخم العربة المتحركة الابتدائي.",
 tableEn:", the stationary cart mass from your setting and the common speed typed by you, the graph of reciprocal speed against stationary mass whose slope is the reciprocal of the moving cart initial momentum.",
 gateHintAr:"وزّع كتل العربة الساكنة من 200 إلى 900 غرام حتى يثبت ميل خط المقلوب.",
 gateHintEn:"Spread the stationary cart masses from 200 to 900 grams so the reciprocal line slope is pinned.",
 ariaAr:"مساحة عمل التصادمات: مسار هوائي وعربة متحركة تصدم عربة ساكنة فتلتصقان، وبوابة ضوئية تقيس السرعة المشتركة. شغّل الطاقة، واضبط كتلة الساكنة، واقرأ السرعة المشتركة واكتبها بالكيباد.",
 ariaEn:"The collisions workspace: an air track, a moving cart colliding with a stationary cart and sticking, and a photogate measuring the common speed. Switch the power on, set the stationary mass, read the common speed and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط كتلة العربة الساكنة، واقرأ السرعة المشتركة بعد الالتصاق على البوابة الضوئية واكتبها بالكيباد عند ست كتل مختلفة على الأقل.",
 hintEn:"Switch the power on, set the stationary cart mass, read the common speed after sticking on the photogate and type it on the keypad at six different masses at least.",
 keypadAr:"اقرأ السرعة المشتركة على شاشة البوابة الضوئية لأقرب 0.001 m/s واكتبها بنفسك؛ تتسجل كما كتبتها.",
 keypadEn:"Read the common speed on the photogate display to the nearest 0.001 m/s and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   var v=st.on?st.read:sm.m1*1.20/(sm.m1+st.x/1000);
   s+=WK.track({p:p,x:60,y:330,w:600});
   /* moving cart + stationary cart stuck, sizes by mass */
   var w1=90+sm.m1*60,w2=70+st.x/1000*90;
   var cx=300;
   s+='<g><rect x="'+(cx-w1)+'" y="'+(330-64)+'" width="'+w1+'" height="56" rx="8" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.6"/>'
     +'<rect x="'+cx+'" y="'+(330-64)+'" width="'+w2+'" height="56" rx="8" fill="url(#'+p+'-wood)" stroke="#0b0e11" stroke-width="1.6"/>'
     +'<rect x="'+(cx-7)+'" y="'+(330-52)+'" width="14" height="32" fill="#f0b93e"/></g>';
   s+=txt(cx-w1/2,300,L(sm.nameAr,sm.nameEn)+" · m1 = ?","#e8eef4",12);
   s+=txt(cx+w2/2,300,"m2 = "+st.x+" g","#2b1d0e",12);
   /* velocity arrows before/after */
   s+='<path d="M90 220 L210 220" stroke="#7ec8ff" stroke-width="4"/><path d="M210 220 l-14 -7 l0 14 Z" fill="#7ec8ff"/>';
   s+=txt(150,204,"u = 1.20 m/s","#7ec8ff",13);
   var alen=40+v*90;
   s+='<path d="M'+cx+' 220 L'+(cx+alen)+' 220" stroke="#5ef2c0" stroke-width="4"/><path d="M'+(cx+alen)+' 220 l-14 -7 l0 14 Z" fill="#5ef2c0"/>';
   s+=txt(cx+alen/2,204,st.on?("v = "+v.toFixed(3)+" m/s"):L("سرعة مشتركة","common speed"),"#5ef2c0",13);
   s+=txt(360,392,L("مركز الكتلة يتحرك بالسرعة نفسها قبل التصادم وبعده","centre of mass moves at the same speed before and after"),"#9fb0bd",12);
   s+=disp(p,330,64,250,100,"PHOTOGATE · v",st.on?st.read.toFixed(3):"— —","m/s · LC 0.001 m/s");
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"m1",value:1/(fit.slope*1.20),unit:"kg",accepted:sm.m1};},
 xrows:function(fit,out,sm){return[
   ["ميل خط مقلوب السرعة ضد كتلة العربة الساكنة","The slope of reciprocal speed against stationary cart mass","slope = "+fit.slope.toFixed(3)+" s/(m·kg)"],
   ["مقطع الخط، وهو مقلوب سرعة الإطلاق المعلنة","The intercept, the reciprocal of the stated launch speed","intercept = "+fit.inter.toFixed(3)+" s/m = 1/1.20"],
   ["التعويض: كتلة العربة المتحركة من الميل","Substituting: moving cart mass from the slope","m1 = 1/(slope×1.20) = "+out.value.toFixed(3)+" kg"]];},
 explainAr:function(out,err,sm){return "صدمت "+sm.nameAr+" بسرعة معلنة 1.20 m/s بعربات ساكنة عند ست كتل مختلفة على الأقل وقرأت السرعة المشتركة بعد الالتصاق وكتبتها بنفسك. رسم مقلوب السرعة ضد كتلة الساكنة أعطى خطًا ميله مقلوب الزخم الابتدائي، فالكتلة المستخرجة "+out.value.toFixed(3)+" kg ضد المقبولة "+out.accepted.toFixed(2)+" kg بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الزخم محفوظ وسرعة مركز الكتلة لا يغيرها التصادم، أما الطاقة الحركية فتضيع منها حصة في الالتصاق.";},
 explainEn:function(out,err,sm){return "You collided "+sm.nameEn.toLowerCase()+" at the stated 1.20 m/s with stationary carts at six different masses at least, reading and typing the common speed after sticking yourself. Plotting reciprocal speed against stationary mass gave a line whose slope is the reciprocal initial momentum, so the extracted mass is "+out.value.toFixed(3)+" kg against the accepted "+out.accepted.toFixed(2)+" kg, an error of "+err.toFixed(2)+" percent. The lesson: momentum is conserved and centre-of-mass speed is unchanged by the collision, while a share of kinetic energy is lost in the sticking.";},
 reportCols:{x:["كتلة الساكنة m2 (g)","Stationary mass m2 (g)"],read:["السرعة المشتركة v (m/s)","Common speed v (m/s)"]},
 instr:{
  aimAr:"استخراج كتلة عربة مخفية من ميل خط مقلوب السرعة المشتركة ضد كتلة العربة الساكنة في تصادم ملتصق.",
  aimEn:"To extract a hidden cart mass from the slope of reciprocal common speed against stationary cart mass in a sticking collision.",
  ideaAr:"في التصادم القصير على مسار شبه عديم الاحتكاك لا دفع خارجي يذكر، فالزخم الكلي محفوظ وسرعة مركز الكتلة ثابتة قبل التصادم وبعده. حين تلتصق العربتان تتحركان بسرعة مركز الكتلة نفسها، وهي زخم المتحركة الابتدائي مقسومًا على مجموع الكتلتين.",
  ideaEn:"In a short collision on a near-frictionless track there is negligible external impulse, so total momentum is conserved and centre-of-mass speed is constant before and after. When the carts stick they move at the centre-of-mass speed itself, the moving cart initial momentum divided by the total mass.",
  worksAr:"سرعة إطلاق العربة المتحركة معلنة 1.20 m/s وكتلتها مخفية، وكتلة الساكنة على درجات المنصة، والسرعة المشتركة تُقرأ على بوابة ضوئية لأقرب 0.001 m/s. مقلوب السرعة خط مستقيم في كتلة الساكنة ميله مقلوب الزخم الابتدائي ومقطعه مقلوب سرعة الإطلاق.",
  worksEn:"The moving cart launch speed is stated 1.20 m/s and its mass hidden, the stationary mass on the bench steps, and the common speed read on a photogate to the nearest 0.001 m/s. Reciprocal speed is a straight line in stationary mass of slope reciprocal initial momentum and intercept reciprocal launch speed.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وكتلة العربة الساكنة من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب السرعة المشتركة كما قرأتها.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, stationary cart mass from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the common speed as read.",
  stepsAr:["بدّل العربة المتحركة من قائمة العينات في الدوك، وصفوف كل عربة محفوظة كما تركتها، وإكمال أي عربة واحدة يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى تظهر العربتان ملتصقتين وسهم السرعة المشتركة.",
   "اضبط كتلة العربة الساكنة من الوسادات أو القائمة، ولاحظ السرعة المشتركة تنقص كلما ثقلت الساكنة.",
   "اقرأ السرعة المشتركة واكتبها بالكيباد، وكرر عند ست كتل مختلفة على الأقل موزعة من 200 إلى 900 غرام؛ فالكتلة المكررة مستبعدة وسببها مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببها مسمّى.",
   "افتح لوحة الرسم والاستخراج: مقلوب السرعة ضد كتلة الساكنة وخط ميله يعطي الكتلة المخفية، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the moving cart from the dock sample popover; every cart keeps its own preserved rows, and completing any one cart is enough.",
   "Switch the power on by tapping its switch in the scene until the carts show stuck with the common speed arrow.",
   "Set the stationary cart mass from the pads or the menu, watching the common speed fall as the stationary cart grows heavier.",
   "Read the common speed and type it on the keypad, repeating at six different masses at least spread from 200 to 900 grams; a repeated mass is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: reciprocal speed against stationary mass with a line whose slope gives the hidden mass, then press the finish button."],
  extractAr:"من أرقامك أنت: خط مقلوب السرعة ضد كتلة الساكنة ميله 1/(m1×1.20) ومقطعه 1/1.20 شاهد على سرعة الإطلاق المعلنة، فالكتلة المخفية من الميل، وتقارن بالمقبولة ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the reciprocal speed against stationary mass line has slope 1/(m1×1.20) and intercept 1/1.20 witnessing the stated launch speed, so the hidden mass comes from the slope, compared with the accepted value with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: حفظ الطاقة الحركية في تصادم ملتصق، وهي تنقص دائمًا وحصتها الضائعة أكبر كلما ثقلت الساكنة. والظن أن سرعة مركز الكتلة تتغير بالتصادم، وهي ثابتة ما دام لا دفع خارجي. ونسيان تحويل الغرام إلى كيلوغرام في الميل. واعتبار التصادم المرن والملتصق قانونين مختلفين للزخم، والزخم محفوظ في كليهما والفرق في الطاقة فقط.",
  watchEn:"Common mistakes: conserving kinetic energy in a sticking collision; it always falls, the lost share growing as the stationary cart heavies. Thinking centre-of-mass speed changes in the collision; it is constant while no external impulse acts. Forgetting to convert grams to kilograms in the slope. Taking elastic and sticking collisions as different momentum laws; momentum is conserved in both, the difference is energy only."},
 prep:{
  methodAr:["شغّل الطاقة واضبط كتلة العربة الساكنة.","اقرأ السرعة المشتركة بعد الالتصاق واكتبها بالكيباد.","كرر عند ست كتل متباعدة وارسم مقلوب السرعة ضد الكتلة واستخرج الكتلة المخفية من الميل."],
  methodEn:["Switch the power on and set the stationary cart mass.","Read the common speed after sticking and type it on the keypad.","Repeat at six spread masses, plot reciprocal speed against mass and extract the hidden mass from the slope."],
  objAr:["تطبيق حفظ الزخم في تصادم ملتصق.","فهم سرعة مركز الكتلة وثباتها عبر التصادم.","استخراج كتلة مخفية من ميل خط مقلوب."],
  objEn:["Apply momentum conservation in a sticking collision.","Understand centre-of-mass speed and its constancy across the collision.","Extract a hidden mass from a reciprocal line slope."],
  princAr:"السرعة المشتركة تساوي زخم العربة المتحركة الابتدائي على مجموع الكتلتين، فمقلوبها خط مستقيم في كتلة العربة الساكنة.",
  princEn:"Common speed equals the moving cart initial momentum over the total mass, so its reciprocal is a straight line in stationary cart mass.",
  predQAr:"عربة كتلتها 0.5 kg بسرعة 1.2 m/s تلتصق بساكنة كتلتها 0.5 kg. السرعة المشتركة؟",
  predQEn:"A 0.5 kg cart at 1.2 m/s sticks to a stationary 0.5 kg cart. Common speed?",
  predOptsAr:["0.6 m/s","1.2 m/s","0.3 m/s"],
  predOptsEn:["0.6 m/s","1.2 m/s","0.3 m/s"],
  predVerdAr:["توقعك: 0.6 m/s، وهو الصواب: الزخم 0.6 يقسم على كتلة كلية 1.0 فيعطي نصف السرعة.",
   "توقعك: السرعة نفسها. الكتلة الكلية تضاعفت والزخم ثابت فالسرعة تنتصف.",
   "توقعك: 0.3 m/s. هذا ربع السرعة، أما تساوي الكتلتين فيعطي النصف بالضبط."],
  predVerdEn:["Your prediction: 0.6 m/s, and that is right: momentum 0.6 over total mass 1.0 gives half the speed.",
   "Your prediction: same speed. Total mass doubled at constant momentum, so speed halves.",
   "Your prediction: 0.3 m/s. That is a quarter; equal masses give exactly half."],
  guideAr:"هدفك كتلة العربة المتحركة المخفية من ميل رسم مقلوب السرعة المشتركة ضد كتلة العربة الساكنة.",
  guideEn:"Your goal is the hidden moving cart mass from the slope of reciprocal common speed against stationary cart mass.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض للكتلة المخفية من الميل.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for the hidden mass from the slope."},
 theory:{
  sAr:"مركز كتلة أي نظام يتحرك كأن كتلة النظام كلها مركزة فيه وقوى الخارج وحدها تؤثر فيه، وقوى الداخل بين أجزائه تلغي بعضها بعضًا. لذلك في تصادم عربتين على مسار هوائي لا يغير التصادم سرعة مركز الكتلة مهما كان عنيفًا أو ملتصقًا أو مرنًا، وهذا هو وجه حفظ الزخم الآخر. الطاقة الحركية قصة أخرى: في الالتصاق تضيع حصة منها حرارة وصوتًا وتشوهًا، وحصتها الضائعة هي بالضبط ما كان فوق طاقة حركة مركز الكتلة نفسه.",
  sEn:"The centre of mass of any system moves as if all its mass were concentrated there and only external forces acted on it, internal forces between its parts cancelling each other. So in a collision of two carts on an air track the collision does not change centre-of-mass speed however violent, sticking or elastic it is, which is the other face of momentum conservation. Kinetic energy is another story: in sticking a share is lost as heat, sound and deformation, exactly the share that was above the kinetic energy of the centre of mass itself.",
  fx:"\\vec p = m_1\\vec u = (m_1+m_2)\\vec v_{cm} \\qquad \\dfrac{1}{v} = \\dfrac{1}{u} + \\dfrac{m_2}{m_1 u}",
  fpAr:"الزخم الكلي كتلة المتحركة في سرعتها الابتدائية ويساوي مجموع الكتلتين في سرعة مركز الكتلة، ومقلوب السرعة المشتركة مقلوب سرعة الإطلاق زائد كتلة الساكنة على زخم المتحركة الابتدائي",
  fpEn:"Total momentum is moving mass times its initial speed, equal to total mass times centre-of-mass speed, and reciprocal common speed is reciprocal launch speed plus stationary mass over moving cart initial momentum",
  dAr:"سرعة الإطلاق معلنة 1.20 m/s وكتلة العربة المتحركة مخفية حتى الاستخراج، وكتلة الساكنة على درجات المنصة بالغرام وتُحوّل إلى كيلوغرام في الرسم. السرعة المشتركة تُقرأ لأقرب 0.001 m/s. العربات الثلاث تختلف في الكتلة المخفية، وإكمال أي عربة واحدة يحقق الهدف. مقطع خط المقلوب شاهد مستقل على سرعة الإطلاق المعلنة.",
  dEn:"Launch speed is stated 1.20 m/s and moving cart mass hidden until extraction, stationary mass on the bench steps in grams converted to kilograms in the graph. Common speed is read to the nearest 0.001 m/s. The three carts differ in hidden mass, and completing any one cart meets the goal. The reciprocal line intercept independently witnesses the stated launch speed.",
  derAr:"اشتقاق خط المقلوب: من حفظ الزخم v = m1u/(m1+m2)، وقلب الطرفين يعطي 1/v = (m1+m2)/(m1u) = 1/u + m2/(m1u)، خط مستقيم في m2 ميله مقلوب الزخم الابتدائي ومقطعه مقلوب سرعة الإطلاق. وفقد الطاقة الحركية في الالتصاق نسبته m2/(m1+m2) من الابتدائية، فكلما ثقلت الساكنة ضاع أكثر وبقيت طاقة مركز الكتلة وحدها.",
  derEn:"Deriving the reciprocal line: from momentum conservation v = m1u/(m1+m2), inverting gives 1/v = (m1+m2)/(m1u) = 1/u + m2/(m1u), a straight line in m2 of slope reciprocal initial momentum and intercept reciprocal launch speed. Kinetic energy lost in sticking is the fraction m2/(m1+m2) of the initial, so the heavier the stationary cart the more is lost, leaving only centre-of-mass kinetic energy.",
  expAr:"مثال محلول خطوة بخطوة: عربة كتلتها 0.55 kg بسرعة 1.20 m/s زخمها 0.66 kg·m/s. تصدم ساكنة 0.45 kg فالسرعة المشتركة 0.66/1.00 = 0.66 m/s، ومقلوبها 1.515 s/m. وتصدم ساكنة 0.85 kg فالسرعة 0.66/1.40 = 0.471 m/s ومقلوبها 2.121. الميل بين النقطتين (2.121−1.515)/0.40 = 1.515، ومقلوبه على 1.20 يعطي 0.55 kg وهي الكتلة المخفية نفسها.",
  expEn:"Worked example, step by step: a cart of mass 0.55 kg at 1.20 m/s has momentum 0.66 kg m/s. Hitting a stationary 0.45 kg cart, common speed is 0.66/1.00 = 0.66 m/s, reciprocal 1.515 s/m. Hitting 0.85 kg, speed is 0.66/1.40 = 0.471 m/s, reciprocal 2.121. Slope between the points (2.121−1.515)/0.40 = 1.515, and its reciprocal over 1.20 gives 0.55 kg, the hidden mass itself.",
  aAr:"افتراضات النموذج وحدوده: مسار عديم الاحتكاك عمليًا وزمن تصادم قصير فلا دفع خارجي أثناءه، والالتصاق تام بلا ارتداد، والحركة على خط واحد بلا دوران. احتكاك صغير يبطئ العربتين بعد التصادم فيجعل السرعة المقاسة بعيدًا عن نقطة التصادم أقل، ولهذا تُقاس السرعة المشتركة قريبًا منها. داخل هذه الحدود حفظ الزخم من أدق قوانين الفيزياء اختبارًا.",
  aEn:"Assumptions and limits: a practically frictionless track and short collision time so no external impulse during it, complete sticking with no rebound, and motion on one line without rotation. Small friction slows the carts after collision, making speed measured far from the collision point lower, so common speed is measured near it. Inside these limits momentum conservation is among the most precisely tested laws of physics.",
  mAr:"أخطاء شائعة: حفظ الطاقة الحركية في الالتصاق. وسرعة مركز كتلة تتغير بالتصادم. وكتلة ساكنة أثقل تعني سرعة مشتركة أكبر، والعكس صحيح. ونسيان أن الزخم متجه، فتصادم عربتين متقابلتين زخمهما يطرح لا يجمع.",
  mEn:"Common mistakes: conserving kinetic energy in sticking. Centre-of-mass speed changing in the collision. A heavier stationary cart meaning larger common speed; the reverse is true. Forgetting momentum is a vector, so head-on carts momenta subtract, not add."},
 quiz:[
  ["عربة 0.4 kg بسرعة 1.2 m/s تلتصق بساكنة 0.8 kg. السرعة المشتركة؟",["0.4 m/s","0.8 m/s","0.6 m/s"],0,"الزخم 0.48 على كتلة كلية 1.2 يساوي 0.4 متر في الثانية."],
  ["في تصادم ملتصق، المحفوظ دائمًا والضائع جزئيًا؟",["الزخم محفوظ والطاقة الحركية تنقص","الطاقة الحركية محفوظة والزخم ينقص","كلاهما محفوظ"],0,"لا دفع خارجي فيحفظ الزخم، والالتصاق يبدد حصة من الطاقة الحركية."],
  ["سرعة مركز كتلة نظام عربتين قبل تصادمهما 0.5 m/s. بعد تصادم ملتصق عنيف؟",["0.5 m/s نفسها","صفر","أقل بحسب العنف"],0,"قوى التصادم داخلية فلا تغير سرعة مركز الكتلة ما دام لا دفع خارجي."]],
 quizEn:[
  ["A 0.4 kg cart at 1.2 m/s sticks to a stationary 0.8 kg cart. Common speed?",["0.4 m/s","0.8 m/s","0.6 m/s"],0,"Momentum 0.48 over total mass 1.2 equals 0.4 metres per second."],
  ["In a sticking collision, always conserved and partly lost?",["Momentum conserved, kinetic energy falls","Kinetic energy conserved, momentum falls","Both conserved"],0,"No external impulse so momentum is conserved; sticking dissipates a share of kinetic energy."],
  ["Centre-of-mass speed of two carts before collision is 0.5 m/s. After a violent sticking collision?",["The same 0.5 m/s","Zero","Less according to violence"],0,"Collision forces are internal and do not change centre-of-mass speed while no external impulse acts."]],
 choice:{q:"عربة 0.7 kg بسرعة 1.2 m/s تلتصق بساكنة 0.5 kg. السرعة المشتركة تقريبًا؟",opts:["0.7 m/s","1.2 m/s","0.5 m/s"],ans:0,
  ex:"الزخم 0.84 على كتلة كلية 1.2 يساوي 0.7 متر في الثانية."},
 choiceEn:{q:"A 0.7 kg cart at 1.2 m/s sticks to a stationary 0.5 kg cart. Common speed about?",opts:["0.7 m/s","1.2 m/s","0.5 m/s"],ans:0,
  ex:"Momentum 0.84 over total mass 1.2 equals 0.7 metres per second."}
});

/* ================= 118: Mechanical resonance and forced vibration ================= */
/* Amplitude A(f) = A0 / sqrt((1-(f/f0)^2)^2 + (f/(Q f0))^2);
   extraction grid-searches f0 and Q against learner amplitudes. */
function ampRes(f,f0,Q){
  var r=f/f0;
  return 2.0/Math.sqrt(Math.pow(1-r*r,2)+Math.pow(r/Q,2));
}
EXPS.push({
 n:118,figFn:function(t){return 0.08+0.92*Math.exp(-Math.pow((t-0.5)/0.09,2));},figCapAr:"منحنى سعة الاهتزاز ضد تردد القيادة: قمة حادة عند التردد الطبيعي f0، وحدتها معامل الجودة Q.",figCapEn:"Vibration amplitude against driving frequency: a sharp peak at the natural frequency f0, its sharpness the quality factor Q.",lab:"ميكانيكا",lvl:1,spec:"mech",bookTag:"Serway · Oscillations",
 titleAr:"رنين ميكانيكي واهتزاز قسري",
 titleEn:"Mechanical Resonance and Forced Vibration",
 goalAr:"تهزّ نظام كتلة وزنبرك بمحرك تردده تضبطه على درجات متباعدة، وتقرأ سعة اهتزاز الكتلة على مسطرة السعة وتكتبها بنفسك. ترسم السعة مقابل تردد القيادة فترى قمة الرنين، وتستخرج تردد الرنين الطبيعي f0 ومعامل الجودة Q بملاءمة منحنى الرنين لسعاتك المقاسة، وتقارن f0 بالمقبول لهذا النظام.",
 goalEn:"Shake a mass-spring system with a motor whose frequency you set over well-spread values, read the mass vibration amplitude on the amplitude ruler and type it yourself. Plot amplitude against driving frequency to see the resonance peak, and extract the natural resonant frequency f0 and quality factor Q by fitting the resonance curve to your measured amplitudes, comparing f0 with the accepted value for this system.",
 topicsAr:["الاهتزاز القسري وتردد القيادة","قمة الرنين والتردد الطبيعي","معامل الجودة Q وحدة القمة","استخراج f0 بملاءمة منحنى الرنين"],
 formula:"A(f) = \\dfrac{A_0}{\\sqrt{(1-(f/f_0)^2)^2+(f/(Qf_0))^2}}",
 settings:[4,6,8,10,12,14,16,18,21,24],setShort:"f",fmtX:function(x){return x+" Hz";},
 setTitleAr:"تردد محرك القيادة",setTitleEn:"Driving motor frequency",
 readTitle:"Amplitude",readUnit:"mm",readMin:0,readMax:40,res:0.5,scatter:0.010,need:7,
 samples:[
  {key:"a",f0:8,Q:6,nameAr:"النظام أ",nameEn:"System A"},
  {key:"b",f0:12,Q:9,nameAr:"النظام ب",nameEn:"System B"},
  {key:"c",f0:16,Q:12,nameAr:"النظام ج",nameEn:"System C"}],
 trueRead:function(sm,x){return ampRes(x,sm.f0,sm.Q);},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"تردد القيادة f (Hz)",xEn:"Driving frequency f (Hz)",
   yAr:"سعة الاهتزاز A (mm)",yEn:"Vibration amplitude A (mm)",
   xMin:0,xMax:26,yMin:0,yMax:28,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : سعة الاهتزاز ضد تردد القيادة وقمة الرنين",graphIntroEn:" : vibration amplitude against driving frequency and the resonance peak",
 colsAr:["القياس","تردد القيادة f (Hz)","السعة A (mm)","نسبة f إلى f0 التقريبية","الحالة",""],
 colsEn:["Run","Driving frequency f (Hz)","Amplitude A (mm)","Approx f over f0 ratio","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(1),(r.x/12).toFixed(2)];},
 tableAr:"، وتردد القيادة من ضبطك والسعة من كتابتك أنت، والرسم السعة ضد التردد وقمته عند الرنين، والاستخراج بملاءمة منحنى الرنين لنقاطك.",
 tableEn:", the driving frequency from your setting and the amplitude typed by you, the graph of amplitude against frequency peaking at resonance, extraction by fitting the resonance curve to your points.",
 gateHintAr:"وزّع الترددات من 4 إلى 24 هرتز على جانبي القمة حتى يحصرها المنحنى من الجهتين.",
 gateHintEn:"Spread the frequencies from 4 to 24 Hz on both sides of the peak so the curve brackets it from both sides.",
 ariaAr:"مساحة عمل الرنين: كتلة على زنبرك يهزها محرك متغير التردد ومسطرة سعة. شغّل الطاقة، واضبط تردد القيادة، واقرأ سعة الاهتزاز واكتبها بالكيباد.",
 ariaEn:"The resonance workspace: a mass on a spring shaken by a variable-frequency motor with an amplitude ruler. Switch the power on, set the driving frequency, read the vibration amplitude and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط تردد محرك القيادة، واقرأ سعة اهتزاز الكتلة واكتبها بالكيباد عند سبعة ترددات مختلفة على الأقل على جانبي القمة.",
 hintEn:"Switch the power on, set the driving motor frequency, read the mass vibration amplitude and type it on the keypad at seven different frequencies at least on both sides of the peak.",
 keypadAr:"اقرأ سعة الاهتزاز على مسطرة السعة لأقرب 0.5 mm واكتبها بنفسك؛ تتسجل كما كتبتها.",
 keypadEn:"Read the vibration amplitude on the amplitude ruler to the nearest 0.5 mm and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   var A=st.on?st.read:ampRes(st.x,sm.f0,sm.Q);
   var ampPx=Math.min(86,A*3.2);
   var phase=st.on?Math.sin(Date.now()/90):0;
   var my=250+phase*ampPx*0.55;
   /* support + spring zigzag to mass */
   s+='<rect x="240" y="70" width="220" height="16" rx="5" fill="url(#'+p+'-wood)" stroke="#0b0e11"/>';
   var zig="M350 86 ";
   var coils=7,top=86,bot=my-34;
   for(var i=1;i<=coils;i++){
     var yy=top+(bot-top)*i/coils;
     zig+="L"+(350+(i%2?34:-34))+" "+yy.toFixed(1)+" ";
   }
   zig+="L350 "+bot.toFixed(1);
   s+='<path d="'+zig+'" fill="none" stroke="#9fb0bd" stroke-width="4"/>';
   s+='<g><rect x="290" y="'+(my-34)+'" width="120" height="68" rx="10" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.6"/>'
     +'<text x="350" y="'+(my+6)+'" text-anchor="middle" font-size="14" font-weight="800" fill="#e8eef4">'+L(sm.nameAr,sm.nameEn)+'</text></g>';
   /* amplitude ruler */
   s+=WK.rulerV({p:p,x:470,y:120,pxCm:3.2,cmMax:28});
   s+='<line x1="410" y1="'+my+'" x2="470" y2="'+my+'" stroke="#f0b93e" stroke-width="2" stroke-dasharray="5 4"/>';
   /* motor */
   s+=H.box(p,60,300,170,90,"DRIVE MOTOR","f = "+st.x+" Hz");
   s+='<circle cx="145" cy="345" r="24" fill="none" stroke="#5ef2c0" stroke-width="4" opacity="'+(st.on?0.95:0.35)+'"/>'
     +'<path d="M145 321 L145 369 M121 345 L169 345" stroke="#5ef2c0" stroke-width="4" opacity="'+(st.on?0.95:0.35)+'"/>';
   s+=H.wire(230,345,300,345);
   s+=txt(350,428,st.on?("A = "+A.toFixed(1)+" mm"):L("المحرك صامت","motor silent"),"#5ef2c0",15);
   s+=psuBox(p,st.on);
   return s;
 },
 tick:function(b,sm,api){return !!b.on;},
 extractCustom:function(rows,sm,counted,excluded,pts,gates){
   var NEED=7;
   if(counted.length<NEED||gates.distinct<NEED)
     return{ok:false,pts:pts,excluded:excluded,gates:gates};
   var best=null;
   for(var f0=5;f0<=22;f0+=0.1){
     for(var Q=3;Q<=20;Q+=0.5){
       var sse=0;
       counted.forEach(function(r){var d=ampRes(r.x,f0,Q)-r.read;sse+=d*d;});
       if(!best||sse<best.sse)best={f0:f0,Q:Q,sse:sse};
     }
   }
   var err=Math.abs(best.f0-sm.f0)/sm.f0*100;
   var xrows=[
     ["ملاءمة منحنى الرنين لسعاتك المقاسة عند كل الترددات","Fitting the resonance curve to your measured amplitudes at all frequencies","f0/Q grid search, SSE = "+best.sse.toFixed(2)+" mm²"],
     ["معامل الجودة من حدة القمة في الملاءمة","Quality factor from the peak sharpness in the fit","Q = "+best.Q.toFixed(1)],
     ["التعويض: تردد الرنين الطبيعي المستخرج","Substituting: extracted natural resonant frequency","f0 = "+best.f0.toFixed(1)+" Hz"],
     ["القيمة المقبولة ونسبة خطأ مستخرجك","The accepted value and your percentage error","f0 true = "+sm.f0+" Hz (error "+err.toFixed(2)+"%)"]];
   return{ok:true,pts:pts,excluded:excluded,gates:gates,fit:null,
     result:{sym:"f0",value:best.f0,unit:"Hz",accepted:sm.f0,errPct:err},
     xrows:xrows,
     explainAr:"هززت "+sm.nameAr+" عند سبعة ترددات قيادة مختلفة على الأقل وقرأت سعة الاهتزاز وكتبتها بنفسك، فصعدت السعة إلى قمة حادة ثم هبطت. ملاءمة منحنى الرنين لنقاطك أعطت ترددًا طبيعيًا f0 = "+best.f0.toFixed(1)+" Hz ضد المقبول "+sm.f0+" Hz بنسبة خطأ "+err.toFixed(2)+" بالمئة، ومعامل جودة Q = "+best.Q.toFixed(1)+". الدرس: عند الرنين تتراكم دفعات المحرك الصغيرة دورة بعد دورة حتى تحدّها الخسائر، وحدة القمة تقيس قلة الخسائر.",
     explainEn:"You shook "+sm.nameEn.toLowerCase()+" at seven different driving frequencies at least, reading and typing the vibration amplitude yourself, the amplitude climbing to a sharp peak then falling. Fitting the resonance curve to your points gave natural frequency f0 = "+best.f0.toFixed(1)+" Hz against the accepted "+sm.f0+" Hz, an error of "+err.toFixed(2)+" percent, and quality factor Q = "+best.Q.toFixed(1)+". The lesson: at resonance the motor small pushes accumulate cycle after cycle until losses limit them, and peak sharpness measures how small the losses are."};
 },
 reportCols:{x:["تردد القيادة f (Hz)","Driving frequency f (Hz)"],read:["السعة A (mm)","Amplitude A (mm)"]},
 instr:{
  aimAr:"استخراج التردد الطبيعي ومعامل الجودة لنظام مهتز قسريًا من ملاءمة منحنى الرنين لسعاته المقاسة.",
  aimEn:"To extract the natural frequency and quality factor of a forced oscillator by fitting the resonance curve to its measured amplitudes.",
  ideaAr:"لكل نظام مهتز تردد طبيعي يفضّله، فإذا دفعه محرك بهذا التردد تراكمت الدفعات مع الحركة دورة بعد دورة وكبرت السعة حتى توازنها الخسائر، وهذا هو الرنين. بعيدًا عن الرنين الدفعات تقاوم الحركة جزءًا من الدورة فتبقى السعة صغيرة. معامل الجودة Q يقيس حدة القمة: خسائر أقل قمة أعلى وأضيق.",
  ideaEn:"Every oscillator has a natural frequency it prefers; if a motor pushes at that frequency the pushes accumulate with the motion cycle after cycle and amplitude grows until losses balance it, which is resonance. Away from resonance pushes oppose the motion for part of the cycle and amplitude stays small. Quality factor Q measures peak sharpness: smaller losses, higher and narrower peak.",
  worksAr:"سعة دفع المحرك ثابتة معلنة ضمنيًا في سعة الأساس 2 mm، وتردد القيادة على درجات المنصة، وسعة الكتلة تُقرأ على مسطرة لأقرب 0.5 mm. القمة عند التردد الطبيعي المخفي، وعرضها يعطي معامل الجودة.",
  worksEn:"Motor push amplitude is fixed, implicit in the 2 mm base amplitude, driving frequency on the bench steps, and mass amplitude read on a ruler to the nearest 0.5 mm. The peak stands at the hidden natural frequency, its width giving the quality factor.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وتردد القيادة من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب السعة كما قرأتها.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, driving frequency from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the amplitude as read.",
  stepsAr:["بدّل النظام من قائمة العينات في الدوك، وصفوف كل نظام محفوظة كما تركتها، وإكمال أي نظام واحد يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يهتز النظام ويتحرك مؤشر السعة على المسطرة.",
   "اضبط تردد القيادة من الوسادات أو القائمة، ولاحظ السعة تصعد بشدة قرب الرنين ثم تهبط بعده.",
   "اقرأ السعة واكتبها بالكيباد، وكرر عند سبعة ترددات مختلفة على الأقل موزعة من 4 إلى 24 هرتز على جانبي القمة؛ فالتردد المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: السعة ضد التردد وقمة الرنين، وملاءمة المنحنى تعطي التردد الطبيعي ومعامل الجودة، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the system from the dock sample popover; every system keeps its own preserved rows, and completing any one system is enough.",
   "Switch the power on by tapping its switch in the scene until the system vibrates and the amplitude marker moves on the ruler.",
   "Set the driving frequency from the pads or the menu, watching amplitude climb sharply near resonance then fall beyond it.",
   "Read the amplitude and type it on the keypad, repeating at seven different frequencies at least spread from 4 to 24 Hz on both sides of the peak; a repeated frequency is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: amplitude against frequency and the resonance peak, curve fitting giving natural frequency and quality factor, then press the finish button."],
  extractAr:"من أرقامك أنت: المنصة تلائم منحنى رنين المهتز القسري لسعاتك عند قيم متدرجة للتردد الطبيعي ومعامل الجودة وتختار أقل مربعات فروق، ويقارن التردد بالمقبول لهذا النظام ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the bench fits the forced-oscillator resonance curve to your amplitudes at stepped natural frequency and quality factor values, choosing least squared differences; frequency is compared with the accepted value for this system, with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: قياس ترددات على جانب واحد من القمة فلا ينحصر موضعها. والظن أن سعة الرنين لا نهائية، والخسائر تحدّها دائمًا ومعامل الجودة يقيس حدّها. والخلط بين تردد القيادة والتردد الطبيعي، فالأول اختيارك والثاني خاصية النظام. ونسيان أن الرنين نفسه يهدم الجسور ويضبط أجهزة الاستقبال، فهو خطر وأداة معًا.",
  watchEn:"Common mistakes: measuring frequencies on one side of the peak so its position is not bracketed. Thinking resonance amplitude is infinite; losses always limit it and Q measures that limit. Confusing driving frequency with natural frequency; the first is your choice, the second a system property. Forgetting resonance itself collapses bridges and tunes receivers, danger and tool together."},
 prep:{
  methodAr:["شغّل الطاقة واضبط تردد محرك القيادة.","اقرأ سعة اهتزاز الكتلة واكتبها بالكيباد.","كرر عند سبعة ترددات على جانبي القمة ولاءم منحنى الرنين لاستخراج f0 وQ."],
  methodEn:["Switch the power on and set the driving motor frequency.","Read the mass vibration amplitude and type it on the keypad.","Repeat at seven frequencies on both sides of the peak and fit the resonance curve to extract f0 and Q."],
  objAr:["رصد قمة الرنين في اهتزاز قسري.","فهم معامل الجودة وعلاقته بحدة القمة والخسائر.","استخراج تردد طبيعي بملاءمة منحنى."],
  objEn:["Observe the resonance peak in forced vibration.","Understand quality factor and its relation to peak sharpness and losses.","Extract a natural frequency by curve fitting."],
  princAr:"سعة المهتز القسري تقسم على جذر مجموع مربعي حد البعد عن الرنين وحد الخسائر، فتقوم قمة عند التردد الطبيعي حدتها معامل الجودة.",
  princEn:"Forced oscillator amplitude divides by the square root of the sum of squares of the off-resonance term and the loss term, peaking at the natural frequency with sharpness the quality factor.",
  predQAr:"نظام تردده الطبيعي 12 Hz ومعامل جودته 9. سعته عند قيادة 12 Hz مقارنة بسعته بعيدًا عن الرنين؟",
  predQEn:"A system of natural frequency 12 Hz and Q of 9. Its amplitude driven at 12 Hz compared with far from resonance?",
  predOptsAr:["أكبر بنحو تسع مرات","مساوية لها","أصغر لأن المحرك يقاوم"],
  predOptsEn:["About nine times larger","Equal to it","Smaller because the motor opposes"],
  predVerdAr:["توقعك: تسع مرات، وهو الصواب: عند الرنين السعة تساوي سعة الأساس في معامل الجودة تقريبًا.",
   "توقعك: مساوية. تراكم الدفعات عند الرنين يكبّر السعة بمعامل الجودة، وهذا قلب الظاهرة.",
   "توقعك: أصغر. عند الرنين الدفعات مع الحركة لا ضدها، فالسعة أعظم ما تكون."],
  predVerdEn:["Your prediction: nine times, and that is right: at resonance amplitude is about base amplitude times Q.",
   "Your prediction: equal. Push accumulation at resonance magnifies amplitude by Q, the heart of the phenomenon.",
   "Your prediction: smaller. At resonance pushes are with the motion, not against it, so amplitude is greatest."],
  guideAr:"هدفك التردد الطبيعي f0 من ملاءمة منحنى الرنين لسعاتك المقاسة، ومعامل الجودة من حدة القمة.",
  guideEn:"Your goal is the natural frequency f0 from fitting the resonance curve to your measured amplitudes, and Q from peak sharpness.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك وقمة الرنين وخطوات ملاءمة المنحنى للتردد الطبيعي ومعامل الجودة.",
  guideExEn:"Open the graph and extraction panel to see your points, the resonance peak and the curve-fitting steps for natural frequency and quality factor."},
 theory:{
  sAr:"ادفع أرجوحة بدفعات صغيرة في لحظة صعودها نفسها كل دورة فتكبر سعتها بلا جهد يذكر، وادفعها بتردد آخر فتتصارع دفعاتك مع حركتها وتبقى صغيرة. هذا هو الرنين، أخطر ظواهر الاهتزاز وأفيدها: اهتزاز جسر تاكوما المدمر حين غذّت الريح حركته الالتوائية بتغذية راجعة هوائية مرنة، وضبط كل جهاز استقبال راديو حين يطابق تردد المحطة. معامل الجودة يقيس كم دورة يحتفظ النظام بطاقته قبل أن تبددها الخسائر، فكلما قلّت الخسائر علت القمة وضاقت.",
  sEn:"Push a swing with small pushes at the same moment of its rise each cycle and its amplitude grows with hardly any effort; push at another frequency and your pushes fight its motion and it stays small. This is resonance, the most dangerous and most useful vibration phenomenon: it drove the destructive torsional oscillation of the Tacoma Narrows Bridge through aeroelastic feedback from the wind, and it tunes every radio receiver when it matches the station frequency. Quality factor measures how many cycles a system keeps its energy before losses dissipate it; the smaller the losses, the higher and narrower the peak.",
  fx:"A(f) = \\dfrac{A_0}{\\sqrt{(1-(f/f_0)^2)^2+(f/(Qf_0))^2}} \\qquad f_0 = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{k}{m}}",
  fpAr:"السعة سعة الأساس مقسومة على جذر مجموع مربعي حد البعد عن الرنين وحد الخسائر، والتردد الطبيعي مقلوب اثنين باي في جذر ثابت الزنبرك على الكتلة",
  fpEn:"Amplitude is base amplitude divided by the square root of the sum of squares of the off-resonance and loss terms, and natural frequency is one over two pi times the square root of spring constant over mass",
  dAr:"تردد القيادة على درجات المنصة والسعة تُقرأ لأقرب 0.5 mm وسعة الأساس 2 mm. التردد الطبيعي ومعامل الجودة مخفيان حتى الاستخراج ويختلفان بين الأنظمة الثلاثة، وإكمال أي نظام واحد يحقق الهدف. عند الرنين تمامًا السعة تساوي سعة الأساس في معامل الجودة تقريبًا، فالقمة نفسها تقرأ الخسائر.",
  dEn:"Driving frequency on the bench steps, amplitude read to the nearest 0.5 mm and base amplitude 2 mm. Natural frequency and quality factor are hidden until extraction and differ among the three systems, and completing any one system meets the goal. Exactly at resonance amplitude is about base amplitude times Q, so the peak itself reads the losses.",
  derAr:"اشتقاق منحنى الرنين: معادلة المهتز القسري كتلة في تسارع زائد تخميد في سرعة زائد زنبرك في إزاحة يساوي قوة قيادة جيبية. حلها المستقر جيبي بتردد القيادة نفسه وسعة وطور يحددهما التردد، وعند مطابقة تردد القيادة للطبيعي يلغي حدا الكتلة والزنبرك بعضهما فيبقى التخميد وحده يحد السعة، ومن هنا قمة مقدارها معامل الجودة. الطور أيضًا يقفز عبر الرنين من الاتفاق إلى التعاكس مارًا بربع دورة تأخر عند القمة.",
  derEn:"Deriving the resonance curve: the forced oscillator equation is mass times acceleration plus damping times velocity plus spring times displacement equals a sinusoidal driving force. Its steady solution is sinusoidal at the driving frequency itself with amplitude and phase set by frequency, and when driving matches natural frequency the mass and spring terms cancel, leaving damping alone to limit amplitude, hence a peak of size Q. Phase also jumps across resonance from in-step to opposite, passing a quarter cycle lag at the peak.",
  expAr:"مثال محلول خطوة بخطوة: نظام تردده الطبيعي 12 Hz ومعامل جودته 9 وسعة أساسه 2 mm. عند قيادة 12 Hz السعة نحو 18 mm. وعند 6 Hz نسبة التردد نصف، فالمقام جذر((1−0.25)² + (0.5/9)²) يساوي نحو 0.752، والسعة نحو 2.7 mm فقط. وعند 24 Hz النسبة اثنان والمقام نحو 3.01 والسعة نحو 0.66 mm: القمة حادة والبعيد عنها صغير.",
  expEn:"Worked example, step by step: a system of natural frequency 12 Hz, Q of 9 and base amplitude 2 mm. Driven at 12 Hz amplitude is about 18 mm. At 6 Hz the frequency ratio is a half, the denominator sqrt((1−0.25)² + (0.5/9)²) is about 0.752, and amplitude only about 2.7 mm. At 24 Hz ratio two, denominator about 3.01 and amplitude about 0.66 mm: the peak is sharp and far from it small.",
  aAr:"افتراضات النموذج وحدوده: تخميد خطي صغير وزنبرك خطي وسعة دفع ثابتة مع التردد، فعند سعات كبيرة يلين الزنبرك أو يقسو فينحني منحنى الرنين وينزاح تردده. والمحرك هنا يفرض قوة لا إزاحة، وأنظمة حقيقية بينهما. داخل هذه الحدود منحنى الرنين من أنجح نماذج الفيزياء تطبيقًا من الجسور إلى الدوائر الرنانة.",
  aEn:"Assumptions and limits: small linear damping, linear spring and push amplitude constant with frequency; at large amplitudes the spring softens or stiffens, bending the resonance curve and shifting its frequency. The motor here imposes force, not displacement, and real systems lie between. Inside these limits the resonance curve is among physics most successful applied models, from bridges to resonant circuits.",
  mAr:"أخطاء شائعة: سعة رنين لا نهائية. وتردد قيادة هو التردد الطبيعي دائمًا. وقمة أعرض تعني جودة أعلى، والعكس صحيح. ونسيان أن الرنين يضخّم الحركة لا الطاقة من عدم، فالمحرك يدفع الشغل كله والسعة الكبيرة تراكم دفعات صغيرة.",
  mEn:"Common mistakes: infinite resonance amplitude. Driving frequency always being the natural frequency. A wider peak meaning higher quality; the reverse is true. Forgetting resonance magnifies motion, not energy from nothing; the motor does all the work and large amplitude is accumulated small pushes."},
 quiz:[
  ["نظام f0 له 16 Hz وQ له 12 وسعة أساسه 2 mm. سعته عند الرنين تقريبًا؟",["24 mm","2 mm","16 mm"],0,"عند الرنين السعة سعة الأساس في Q تساوي 2×12 = 24 مليمترًا."],
  ["قمة رنين أضيق وأعلى تعني؟",["خسائر أقل ومعامل جودة أكبر","خسائر أكبر","ترددًا طبيعيًا أكبر حتمًا"],0,"حدة القمة مقياس قلة الخسائر، وهي معامل الجودة نفسه."],
  ["ليه سعة المهتز بعيدًا عن الرنين صغيرة رغم قوة الدفع نفسها؟",["لأن الدفعات تقاوم الحركة جزءًا من كل دورة فلا تتراكم","لأن المحرك يضعف","لأن الكتلة تثقل"],0,"بعيدًا عن الرنين الطور غير مواتٍ فتتصارع الدفعات مع الحركة ولا يتراكم أثرها."]],
 quizEn:[
  ["A system of f0 16 Hz, Q 12 and base amplitude 2 mm. Its amplitude at resonance about?",["24 mm","2 mm","16 mm"],0,"At resonance amplitude is base times Q, 2×12 = 24 millimetres."],
  ["A narrower, higher resonance peak means?",["Smaller losses and larger Q","Larger losses","Necessarily larger natural frequency"],0,"Peak sharpness measures smallness of losses, which is Q itself."],
  ["Why is oscillator amplitude far from resonance small despite the same push force?",["Pushes oppose the motion for part of each cycle so they do not accumulate","The motor weakens","The mass grows heavier"],0,"Far from resonance phase is unfavourable, pushes fight the motion and their effect does not accumulate."]],
 choice:{q:"مهتز قسري عند تردد قيادة يساوي تردده الطبيعي. سعته؟",opts:["أعظم ما تكون وتحدّها الخسائر","صفر","مساوية لسعة الدفع دائمًا"],ans:0,
  ex:"عند الرنين تتراكم الدفعات مع الحركة فتعظم السعة حتى توازنها الخسائر بمعامل الجودة."},
 choiceEn:{q:"A forced oscillator driven at its natural frequency. Its amplitude?",opts:["Greatest, limited by losses","Zero","Always equal to push amplitude"],ans:0,
  ex:"At resonance pushes accumulate with the motion so amplitude grows until losses balance it, by the quality factor."}
});

/* ================= 119: Standing waves in open and closed pipes ================= */
EXPS.push({
 n:119,lab:"الموجات والصوت",lvl:1,spec:"waves",bookTag:"Serway · Sound",
 titleAr:"موجات واقفة في أنابيب مفتوحة ومغلقة",
 titleEn:"Standing Waves in Open and Closed Pipes",
 goalAr:"تغيّر طول عمود هواء في أنبوبة مغلقة الطرف على درجات متباعدة، وتقرأ تردد الرنين الأساسي على مولد الصوت ومقياس التردد وتكتبه بنفسك. ترسم مقلوب التردد مقابل طول العمود فيخرج ميل الخط بسرعة الصوت في هواء الغرفة، ومقطعه بتصحيح الطرف، وتقارن السرعة بالمقبولة لحرارة غرفتك.",
 goalEn:"Change the air column length in a closed-end pipe over well-spread values, read the fundamental resonance frequency on the sound generator frequency meter and type it yourself. Plot reciprocal frequency against column length so the slope gives the speed of sound in room air and the intercept the end correction, comparing the speed with the accepted value for your room temperature.",
 topicsAr:["عقدة وبطن في عمود الهواء","رنين الأنبوبة المغلقة والمفتوحة","تصحيح الطرف وسرعة الصوت","استخراج سرعة الصوت من ميل خط"],
 formula:"f_1 = \\dfrac{v}{4(L+e)} \\qquad \\dfrac{1}{f_1} = \\dfrac{4}{v}(L+e)",
 settings:[20,30,40,50,60,70,80],setShort:"L",fmtX:function(x){return x+" cm";},
 setTitleAr:"طول عمود الهواء",setTitleEn:"Air column length",
 readTitle:"Resonance frequency",readUnit:"Hz",readMin:50,readMax:600,res:1,scatter:0.003,
 samples:[
  {key:"a",v:343,e:1.2,nameAr:"الغرفة أ · 20 °C",nameEn:"Room A · 20 °C"},
  {key:"b",v:346,e:1.8,nameAr:"الغرفة ب · 25 °C",nameEn:"Room B · 25 °C"},
  {key:"c",v:349,e:2.4,nameAr:"الغرفة ج · 30 °C",nameEn:"Room C · 30 °C"}],
 trueRead:function(sm,x){return sm.v/(4*(x+sm.e)/100);},
 pt:function(r){return{x:r.x/100,y:1000/r.read};},
 graph:{xAr:"طول العمود L (m)",xEn:"Column length L (m)",
   yAr:"مقلوب التردد 1000/f (ms)",yEn:"Reciprocal frequency 1000/f (ms)",
   xMin:0,xMax:0.9,yMin:0,yMax:10,
   xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : مقلوب تردد الرنين ضد طول عمود الهواء",graphIntroEn:" : reciprocal resonance frequency against air column length",
 colsAr:["القياس","طول العمود L (cm)","تردد الرنين f (Hz)","الطول الموجي λ (m)","الحالة",""],
 colsEn:["Run","Column length L (cm)","Resonance frequency f (Hz)","Wavelength λ (m)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(0),(4*(r.x)/100).toFixed(2)];},
 tableAr:"، وطول العمود من ضبطك وتردد الرنين من كتابتك أنت، والرسم مقلوب التردد ضد الطول وميله أربعة على سرعة الصوت ومقطعه تصحيح الطرف.",
 tableEn:", the column length from your setting and the resonance frequency typed by you, the graph of reciprocal frequency against length whose slope is four over sound speed and intercept the end correction.",
 gateHintAr:"وزّع أطوال العمود من 20 إلى 80 سنتيمترًا حتى ينفصل ميل السرعة عن مقطع تصحيح الطرف.",
 gateHintEn:"Spread the column lengths from 20 to 80 centimetres so the speed slope separates from the end-correction intercept.",
 ariaAr:"مساحة عمل الأنابيب: أنبوبة مغلقة الطرف بمكبس وسماعة عند فمها ومقياس تردد رنين. شغّل الطاقة، واضبط طول العمود، واقرأ تردد الرنين واكتبه بالكيباد.",
 ariaEn:"The pipes workspace: a closed-end pipe with piston, a speaker at its mouth and a resonance frequency meter. Switch the power on, set the column length, read the resonance frequency and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط طول عمود الهواء بالمكبس، واقرأ تردد الرنين الأساسي واكتبه بالكيباد عند ستة أطوال مختلفة على الأقل.",
 hintEn:"Switch the power on, set the air column length with the piston, read the fundamental resonance frequency and type it on the keypad at six different lengths at least.",
 keypadAr:"اقرأ تردد الرنين الأساسي على مقياس التردد لأقرب 1 Hz واكتبه بنفسك؛ يتسجل كما كتبته.",
 keypadEn:"Read the fundamental resonance frequency on the frequency meter to the nearest 1 Hz and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   var x0=150,px=6.2,Lpx=st.x*px;
   /* speaker at mouth */
   s+=WK.speaker({p:p,x:52,y:190,w:84,h:110,on:st.on});
   /* pipe: open mouth left, piston at L */
   s+='<g><rect x="'+x0+'" y="196" width="520" height="98" rx="8" fill="rgba(126,200,255,0.10)" stroke="#9fb0bd" stroke-width="2.4"/>'
     +'<rect x="'+(x0+Lpx)+'" y="190" width="26" height="110" rx="5" fill="url(#'+p+'-wood)" stroke="#0b0e11" stroke-width="1.6"/>'
     +'<rect x="'+(x0+Lpx+26)+'" y="190" width="'+Math.max(0,520-Lpx-26)+'" height="110" fill="rgba(20,26,32,0.55)"/></g>';
   /* standing wave: antinode at mouth, node at piston */
   if(st.on){
     var d="",d2="";
     for(var i=0;i<=50;i++){var t=i/50;
       var yy=245-Math.cos(t*Math.PI/2)*40;
       d+=(i?"L":"M")+(x0+t*Lpx).toFixed(1)+" "+yy.toFixed(1)+" ";
       var y2=245+Math.cos(t*Math.PI/2)*40;
       d2+=(i?"L":"M")+(x0+t*Lpx).toFixed(1)+" "+y2.toFixed(1)+" ";}
     s+='<path d="'+d+'" fill="none" stroke="#5ef2c0" stroke-width="3"/>'
       +'<path d="'+d2+'" fill="none" stroke="#5ef2c0" stroke-width="3" opacity="0.55"/>';
   }
   s+=txt(x0+10,182,L("بطن عند الفم","antinode at mouth"),"#5ef2c0",11,"start");
   s+=txt(x0+Lpx+13,182,L("عقدة عند المكبس","node at piston"),"#f0b93e",11);
   s+=WK.rulerH({p:p,x:x0,y:322,px:px,from:0,to:84,step:4,numEvery:20,unit:"cm"});
   s+=disp(p,330,64,250,100,"RESONANCE · f1",st.on?st.read.toFixed(0):"— —","Hz · LC 1 Hz");
   s+=txt(180,84,L(sm.nameAr,sm.nameEn),"#c9d4de",13);
   s+=txt(180,108,"L = "+st.x+" cm","#f0b93e",13);
   s+=txt(410,392,L("الأساسي: ربع طول موجي في العمود","fundamental: quarter wavelength in the column"),"#9fb0bd",12);
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"v",value:4000/fit.slope,unit:"m/s",accepted:sm.v};},
 xrows:function(fit,out,sm){return[
   ["ميل خط مقلوب التردد ضد طول العمود","The slope of reciprocal frequency against column length","slope = "+fit.slope.toFixed(2)+" ms/m"],
   ["مقطع الخط، ومنه تصحيح الطرف e","The intercept, giving the end correction e","e = "+(fit.inter/fit.slope*100).toFixed(1)+" cm"],
   ["التعويض: سرعة الصوت من الميل","Substituting: speed of sound from the slope","v = 4000/slope = "+out.value.toFixed(0)+" m/s"]];},
 explainAr:function(out,err,sm){return "غيّرت طول عمود الهواء في الأنبوبة المغلقة عند ستة أطوال مختلفة على الأقل وقرأت تردد الرنين الأساسي وكتبته بنفسك. رسم مقلوب التردد ضد الطول أعطى خطًا ميله أربعة على سرعة الصوت، فالسرعة المستخرجة "+out.value.toFixed(0)+" m/s ضد المقبولة "+out.accepted+" m/s لحرارة غرفتك بنسبة خطأ "+err.toFixed(2)+" بالمئة، ومقطع الخط أعطى تصحيح الطرف. الدرس: الأنبوبة المغلقة ترن عند ربع طول موجي وتوافقيات فردية فقط، وبطن الموجة يقف خارج الفم قليلًا لا عنده بالضبط.";},
 explainEn:function(out,err,sm){return "You changed the air column length in the closed pipe at six different lengths at least, reading and typing the fundamental resonance frequency yourself. Plotting reciprocal frequency against length gave a line of slope four over sound speed, so the extracted speed is "+out.value.toFixed(0)+" m/s against the accepted "+out.accepted+" m/s for your room temperature, an error of "+err.toFixed(2)+" percent, the intercept giving the end correction. The lesson: a closed pipe resonates at a quarter wavelength and odd harmonics only, and the wave antinode stands slightly outside the mouth, not exactly at it.";},
 reportCols:{x:["طول العمود L (cm)","Column length L (cm)"],read:["تردد الرنين f (Hz)","Resonance frequency f (Hz)"]},
 instr:{
  aimAr:"استخراج سرعة الصوت في هواء الغرفة وتصحيح طرف أنبوبة مغلقة من ميل ومقطع خط مقلوب تردد الرنين ضد طول العمود.",
  aimEn:"To extract the speed of sound in room air and a closed pipe end correction from the slope and intercept of reciprocal resonance frequency against column length.",
  ideaAr:"عمود الهواء في أنبوبة مغلقة الطرف يقف فيه بطن إزاحة عند الفم المفتوح وعقدة عند الطرف المغلق، فأقصر موجة واقفة تناسبه ربع طول موجي، وتوافقياته فردية فقط: الأساسي وثلاثة أمثاله وخمسة. البطن الحقيقي يقف خارج الفم بمسافة تصحيح طرف صغيرة تتناسب مع قطر الأنبوبة.",
  ideaEn:"The air column in a closed-end pipe stands with a displacement antinode at the open mouth and a node at the closed end, so the shortest standing wave fitting it is a quarter wavelength, and its harmonics are odd only: fundamental, three times, five times. The true antinode stands outside the mouth by a small end correction proportional to pipe diameter.",
  worksAr:"المكبس يضبط طول العمود على درجات المنصة، والسماعة عند الفم تقود العمود عند رنينه الأساسي، وتردد الرنين يُقرأ لأقرب 1 Hz. حرارة الغرفة معلنة في اسم العينة وسرعة الصوت المقبولة عندها، وتصحيح الطرف مخفي يخرج من مقطع الخط.",
  worksEn:"The piston sets the column length on the bench steps, the speaker at the mouth drives the column at its fundamental resonance, and resonance frequency is read to the nearest 1 Hz. Room temperature is stated in the sample name with the accepted sound speed there, and the hidden end correction comes out of the line intercept.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وطول العمود من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب تردد الرنين كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, column length from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the resonance frequency as read.",
  stepsAr:["بدّل الغرفة من قائمة العينات في الدوك، وصفوف كل غرفة محفوظة كما تركتها، وإكمال أي غرفة واحدة يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى ترن الأنبوبة وتظهر الموجة الواقفة ببطنها وعقدتها.",
   "اضبط طول عمود الهواء بالمكبس من الوسادات أو القائمة، ولاحظ تردد الرنين ينقص كلما طال العمود.",
   "اقرأ تردد الرنين واكتبه بالكيباد، وكرر عند ستة أطوال مختلفة على الأقل موزعة من 20 إلى 80 سنتيمترًا؛ فالطول المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: مقلوب التردد ضد الطول وخط ميله يعطي سرعة الصوت ومقطعه تصحيح الطرف، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the room from the dock sample popover; every room keeps its own preserved rows, and completing any one room is enough.",
   "Switch the power on by tapping its switch in the scene until the pipe resonates and the standing wave shows its antinode and node.",
   "Set the air column length with the piston from the pads or the menu, watching resonance frequency fall as the column lengthens.",
   "Read the resonance frequency and type it on the keypad, repeating at six different lengths at least spread from 20 to 80 centimetres; a repeated length is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: reciprocal frequency against length with a line whose slope gives sound speed and intercept the end correction, then press the finish button."],
  extractAr:"من أرقامك أنت: خط مقلوب التردد ضد طول العمود ميله 4/v ومقطعه 4e/v، فسرعة الصوت من الميل وتصحيح الطرف من نسبة المقطع إلى الميل، وتقارن السرعة بالمقبولة لحرارة غرفتك ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the reciprocal frequency against column length line has slope 4/v and intercept 4e/v, so sound speed comes from the slope and end correction from intercept over slope; speed is compared with the accepted value for your room temperature, with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: استعمال نصف طول موجي للأنبوبة المغلقة وهو للمفتوحة الطرفين. وإهمال تصحيح الطرف فتخرج السرعة أقل من الحقيقة خاصة عند الأعمدة القصيرة. والظن أن التوافقية الثانية موجودة في المغلقة، وهي غائبة لأن شرط العقدة والبطن لا يسمح إلا بالفردية. ونسيان أن سرعة الصوت تتغير مع حرارة الهواء لا مع ضغطه عمليًا.",
  watchEn:"Common mistakes: using half a wavelength for the closed pipe, which belongs to the open-open pipe. Neglecting end correction so speed comes out below truth, especially at short columns. Thinking the second harmonic exists in the closed pipe; it is absent because node-antinode conditions allow odd only. Forgetting sound speed changes with air temperature, practically not with its pressure."},
 prep:{
  methodAr:["شغّل الطاقة واضبط طول عمود الهواء بالمكبس.","اقرأ تردد الرنين الأساسي واكتبه بالكيباد.","كرر عند ستة أطوال متباعدة وارسم مقلوب التردد ضد الطول واستخرج سرعة الصوت من الميل."],
  methodEn:["Switch the power on and set the air column length with the piston.","Read the fundamental resonance frequency and type it on the keypad.","Repeat at six spread lengths, plot reciprocal frequency against length and extract sound speed from the slope."],
  objAr:["تمييز رنين الأنبوبة المغلقة عن المفتوحة.","فهم تصحيح الطرف وبطن خارج الفم.","استخراج سرعة صوت من ميل خط مقلوب."],
  objEn:["Distinguish closed-pipe resonance from open-pipe.","Understand end correction and the antinode outside the mouth.","Extract sound speed from a reciprocal line slope."],
  princAr:"تردد رنين الأنبوبة المغلقة الأساسي يساوي سرعة الصوت على أربعة أمثال طول العمود زائد تصحيح الطرف، فمقلوبه خط مستقيم في الطول.",
  princEn:"Closed-pipe fundamental resonance frequency equals sound speed over four times column length plus end correction, so its reciprocal is a straight line in length.",
  predQAr:"أنبوبة مغلقة طول عمودها 0.25 m وسرعة الصوت 344 m/s بلا تصحيح طرف. ترددها الأساسي؟",
  predQEn:"A closed pipe of column length 0.25 m and sound speed 344 m/s with no end correction. Its fundamental frequency?",
  predOptsAr:["344 Hz","688 Hz","172 Hz"],
  predOptsEn:["344 Hz","688 Hz","172 Hz"],
  predVerdAr:["توقعك: 344 Hz، وهو الصواب: السرعة على أربعة أمثال الطول تساوي 344/1.0.",
   "توقعك: 688 Hz. هذا قانون الأنبوبة المفتوحة نصف الطول الموجي، والمغلقة ربع طول موجي.",
   "توقعك: 172 Hz. هذا نصف الصواب، كأن العمود طول موجي كامل وهو ربع فقط."],
  predVerdEn:["Your prediction: 344 Hz, and that is right: speed over four times length is 344/1.0.",
   "Your prediction: 688 Hz. That is the open-pipe half-wavelength law; the closed pipe is quarter wavelength.",
   "Your prediction: 172 Hz. That is half the truth, as if the column were a whole wavelength while it is a quarter only."],
  guideAr:"هدفك سرعة الصوت في هواء الغرفة من ميل رسم مقلوب تردد الرنين ضد طول العمود، وتصحيح الطرف من المقطع.",
  guideEn:"Your goal is the speed of sound in room air from the slope of reciprocal resonance frequency against column length, and end correction from the intercept.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض لسرعة الصوت وتصحيح الطرف.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for sound speed and end correction."},
 theory:{
  sAr:"كل آلة نفخ أنبوبة هواء ترن: الكلارينيت أنبوبة مغلقة الطرف عمليًا فتوافقياتها فردية وصوتها أجوف دافئ، والفلوت أنبوبة مفتوحة فتوافقياتها كلها وصوتها أصفى. الفرق كله في شرطي الطرفين: عقدة إزاحة عند المغلق وبطن عند المفتوح. وسرعة الصوت في الهواء ليست ثابتًا كونيًا بل خاصية حرارة الغرفة، تزيد نحو 0.6 متر في الثانية لكل درجة مئوية، ولهذا تعاير آلات النفخ في قاعة دافئة غير ما في باردة.",
  sEn:"Every wind instrument is a resonating air pipe: the clarinet is practically a closed-end pipe so its harmonics are odd and its sound hollow and warm, the flute an open pipe so all its harmonics exist and its sound is purer. The whole difference is the two end conditions: displacement node at the closed end, antinode at the open. And sound speed in air is no universal constant but a room-temperature property, rising about 0.6 metres per second per degree Celsius, which is why wind instruments tune differently in a warm hall than a cold one.",
  fx:"f_1 = \\dfrac{v}{4(L+e)} \\qquad f_n = (2n-1)f_1 \\qquad v \\approx 331 + 0.6\\,T_C",
  fpAr:"التردد الأساسي سرعة الصوت على أربعة أمثال طول العمود زائد تصحيح الطرف، والتوافقيات فردية المضاعفات، وسرعة الصوت تقريبًا 331 زائد 0.6 في الحرارة المئوية",
  fpEn:"Fundamental frequency is sound speed over four times column length plus end correction, harmonics are odd multiples, and sound speed is about 331 plus 0.6 times Celsius temperature",
  dAr:"طول العمود على درجات المنصة بالسنتيمتر وتردد الرنين يُقرأ لأقرب 1 Hz. حرارة الغرفة معلنة في اسم العينة وسرعة الصوت المقبولة عندها، وتصحيح الطرف مخفي يخرج من مقطع الخط ويكبر مع قطر الأنبوبة. الغرف الثلاث تختلف في الحرارة وقطر الأنبوبة معًا، وإكمال أي غرفة واحدة يحقق الهدف.",
  dEn:"Column length on the bench steps in centimetres and resonance frequency read to the nearest 1 Hz. Room temperature is stated in the sample name with the accepted sound speed there, and the hidden end correction comes out of the line intercept, growing with pipe diameter. The three rooms differ in temperature and pipe diameter together, and completing any one room meets the goal.",
  derAr:"اشتقاق شرط الرنين: موجة واقفة في عمود مغلق يجب أن تنعدم إزاحتها عند المكبس وتبلغ أعظمها عند الفم، وأقصر موجة تحقق ذلك ربعها داخل العمود، والتالية ثلاثة أرباع ثم خمسة، فالتوافقيات فردية فقط. تصحيح الطرف لأن الهواء خارج الفم يتحرك مع العمود كتلة إضافية صغيرة، فالطول الفعال أطول من المقاس بنحو 0.6 من نصف قطر الأنبوبة، وخط المقلوب يفصل هذا الثابت مقطعًا عن ميل السرعة.",
  derEn:"Deriving the resonance condition: a standing wave in a closed column must have zero displacement at the piston and maximum at the mouth, and the shortest wave doing that has a quarter inside the column, the next three quarters then five, so harmonics are odd only. End correction arises because air outside the mouth moves with the column as a small extra mass, so effective length exceeds measured by about 0.6 of the pipe radius, and the reciprocal line separates this constant as intercept from the speed slope.",
  expAr:"مثال محلول خطوة بخطوة: غرفة حرارتها 25 درجة سرعة الصوت فيها 346 m/s وأنبوبة تصحيح طرفها 1.8 cm. عند عمود 50 cm الطول الفعال 51.8 cm والتردد الأساسي 346/(4×0.518) يساوي نحو 167 Hz. وعند عمود 25 cm الفعال 26.8 cm والتردد نحو 323 Hz. مقلوبا الترددين 5.99 و3.10 ميلي ثانية، والميل بينهما على فرق طول 0.25 m يساوي نحو 11.56 ms/m، وأربعة آلاف على الميل تعطي 346 m/s وهي السرعة نفسها.",
  expEn:"Worked example, step by step: a room at 25 degrees with sound speed 346 m/s and pipe end correction 1.8 cm. At a 50 cm column effective length is 51.8 cm and fundamental frequency 346/(4×0.518) is about 167 Hz. At a 25 cm column effective length is 26.8 cm and frequency about 323 Hz. Reciprocals are 5.99 and 3.10 milliseconds, slope between them over a length difference of 0.25 m is about 11.56 ms/m, and four thousand over the slope gives 346 m/s, the speed itself.",
  aAr:"افتراضات النموذج وحدوده: أنبوبة ضيقة بجانب الطول الموجي فالموجة مستوية، وحرارة منتظمة على طول العمود، وسماعة لا تسد الفم فتغير شرط البطن. عند أطوال قصيرة جدًا يصبح تصحيح الطرف جزءًا كبيرًا من الطول الفعال وتضعف دقة النموذج. داخل هذه الحدود قانون الأنبوبة المغلقة يصف آلات النفخ وأعمدة الرنين المعملية وصفًا ممتازًا.",
  aEn:"Assumptions and limits: a pipe narrow beside the wavelength so the wave is plane, temperature uniform along the column, and a speaker not blocking the mouth and changing the antinode condition. At very short lengths end correction becomes a large share of effective length and model precision weakens. Inside these limits the closed-pipe law describes wind instruments and laboratory resonance columns excellently.",
  mAr:"أخطاء شائعة: نصف طول موجي للمغلقة. وتوافقية ثانية في كلارينيت. وإهمال تصحيح الطرف عند الأعمدة القصيرة. والظن أن سرعة الصوت تتغير مع ضغط الهواء أو تردد الصوت، وهي عمليًا خاصية حرارة وتركيب غاز فقط.",
  mEn:"Common mistakes: half a wavelength for the closed pipe. A second harmonic in a clarinet. Neglecting end correction at short columns. Thinking sound speed changes with air pressure or sound frequency; practically it is a property of temperature and gas composition only."},
 quiz:[
  ["أنبوبة مغلقة عمودها 0.50 m وسرعة الصوت 344 m/s بلا تصحيح. ترددها الأساسي؟",["172 Hz","344 Hz","86 Hz"],0,"السرعة على أربعة أمثال الطول تساوي 344/2.0 = 172 هرتز."],
  ["توافقيات الأنبوبة المغلقة؟",["فردية فقط: الأساسي وثلاثة وخمسة أمثاله","كل المضاعفات","زوجية فقط"],0,"شرطا العقدة والبطن لا يسمحان إلا بأرباع فردية من الطول الموجي."],
  ["ليه سرعة الصوت في غرفة 30 درجة أكبر منها في غرفة 20 درجة؟",["لأن جزيئات الهواء الأسخن أسرع فتنقل الاضطراب أسرع","لأن ضغط الغرفة أكبر","لأن الأنبوبة تتمدد"],0,"سرعة الصوت تتناسب مع جذر الحرارة المطلقة، فالهواء الأسخن ينقل الصوت أسرع."]],
 quizEn:[
  ["A closed pipe of column 0.50 m and sound speed 344 m/s with no correction. Its fundamental?",["172 Hz","344 Hz","86 Hz"],0,"Speed over four times length is 344/2.0 = 172 hertz."],
  ["Harmonics of the closed pipe?",["Odd only: fundamental, three and five times","All multiples","Even only"],0,"Node and antinode conditions allow only odd quarters of a wavelength."],
  ["Why is sound speed in a 30 degree room greater than in a 20 degree room?",["Hotter air molecules are faster and carry the disturbance faster","Room pressure is greater","The pipe expands"],0,"Sound speed is proportional to the square root of absolute temperature, so hotter air carries sound faster."]],
 choice:{q:"أنبوبة مغلقة ترددها الأساسي 215 Hz وسرعة الصوت 344 m/s. طول عمودها الفعال؟",opts:["0.40 m","0.80 m","0.20 m"],ans:0,
  ex:"الطول الفعال السرعة على أربعة أمثال التردد تساوي 344/860 = 0.40 متر."},
 choiceEn:{q:"A closed pipe of fundamental 215 Hz and sound speed 344 m/s. Its effective column length?",opts:["0.40 m","0.80 m","0.20 m"],ans:0,
  ex:"Effective length is speed over four times frequency, 344/860 = 0.40 metres."}
});

/* ================= 120: Capstone — from book to product ================= */
EXPS.push({
 n:120,lab:"أساسيات إضافية",lvl:2,spec:"measure",bookTag:"Capstone · Product",
 titleAr:"مشروع ختامي: من الكتاب إلى منتج",
 titleEn:"Capstone: From Book to Product",
 goalAr:"تبني منتجك الأول وتعيّره كمهندس: حساس ضوء نموذجي أولي تضبط إضاءته المعلنة على درجات متباعدة وتقرأ جهد خرجه وتكتبه بنفسك. ترسم جهد الخرج مقابل الإضاءة فيخرج ميل الخط بحساسية المنتج ومقطعه بجهد الظلام، وتقارن الحساسية بمواصفة التصميم المقبولة، فتقرر هل منتجك جاهز للإطلاق.",
 goalEn:"Build your first product and calibrate it as an engineer: a prototype light sensor whose stated illuminance you set over well-spread values, reading its output voltage and typing it yourself. Plot output voltage against illuminance so the slope gives product sensitivity and the intercept dark voltage, comparing sensitivity with the accepted design specification to decide whether your product is ready to launch.",
 topicsAr:["من قانون فيزيائي إلى مواصفة منتج","حساسية الحساس وجهد الظلام","المعايرة وميزانية عدم اليقين","قرار الإطلاق بمعيار مقاس"],
 formula:"V_{out} = S\\,E + V_{dark} \\qquad S = \\dfrac{\\Delta V}{\\Delta E}",
 settings:[0,100,200,300,400,500,600,700,800],setShort:"E",fmtX:function(x){return x+" lux";},
 setTitleAr:"الإضاءة المعلنة على الحساس",setTitleEn:"Stated illuminance on the sensor",
 readTitle:"Output voltage",readUnit:"mV",readMin:0,readMax:2000,res:1,scatterAbs:3,
 samples:[
  {key:"a",S:1.20,dark:15,nameAr:"النموذج الأولي أ",nameEn:"Prototype A"},
  {key:"b",S:1.50,dark:22,nameAr:"النموذج الأولي ب",nameEn:"Prototype B"},
  {key:"c",S:0.95,dark:10,nameAr:"النموذج الأولي ج",nameEn:"Prototype C"}],
 trueRead:function(sm,x){return sm.S*x+sm.dark;},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"الإضاءة E (lux)",xEn:"Illuminance E (lux)",
   yAr:"جهد الخرج Vout (mV)",yEn:"Output voltage Vout (mV)",
   xMin:0,xMax:900,yMin:0,yMax:1400,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : جهد خرج المنتج ضد الإضاءة المعلنة",graphIntroEn:" : product output voltage against stated illuminance",
 colsAr:["القياس","الإضاءة E (lux)","جهد الخرج (mV)","الحساسية النقطية (mV/lux)","الحالة",""],
 colsEn:["Run","Illuminance E (lux)","Output voltage (mV)","Point sensitivity (mV/lux)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(0),r.x?(r.read/r.x).toFixed(2):"—"];},
 tableAr:"، والإضاءة معلنة على مصدرها وجهد الخرج من كتابتك أنت، والرسم جهد الخرج ضد الإضاءة وميله حساسية المنتج ومقطعه جهد الظلام.",
 tableEn:", the illuminance stated on its source and the output voltage typed by you, the graph of output voltage against illuminance whose slope is product sensitivity and intercept dark voltage.",
 gateHintAr:"وزّع الإضاءات من الظلام إلى 800 لوكس حتى ينفصل ميل الحساسية عن مقطع جهد الظلام.",
 gateHintEn:"Spread the illuminances from darkness to 800 lux so the sensitivity slope separates from the dark-voltage intercept.",
 ariaAr:"مساحة عمل المشروع الختامي: مصدر إضاءة معلنة ونموذج حساس ضوء أولي وعداد جهد خرج وبطاقة مواصفة. شغّل الطاقة، واضبط الإضاءة، واقرأ جهد الخرج واكتبه بالكيباد.",
 ariaEn:"The capstone workspace: a stated illuminance source, a prototype light sensor, an output voltage meter and a specification card. Switch the power on, set the illuminance, read the output voltage and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط الإضاءة المعلنة، واقرأ جهد خرج نموذجك الأولي واكتبه بالكيباد عند ست إضاءات مختلفة على الأقل بينها الظلام.",
 hintEn:"Switch the power on, set the stated illuminance, read your prototype output voltage and type it on the keypad at six different illuminances at least including darkness.",
 keypadAr:"اقرأ جهد الخرج على العداد الرقمي لأقرب 1 mV واكتبه بنفسك؛ يتسجل كما كتبته.",
 keypadEn:"Read the output voltage on the digital meter to the nearest 1 mV and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   var frac=st.x/800;
   s+=H.box(p,36,110,160,120,"LIGHT SOURCE","E = "+st.x+" lux stated");
   s+=H.led(116,170,st.on&&st.x>0,"#ffcf5e");
   if(st.on&&st.x>0)
     s+='<path d="M196 150 L330 185 L330 235 L196 195 Z" fill="#ffcf5e" opacity="'+(0.10+0.30*frac)+'"/>';
   /* prototype product box with sensor window */
   s+='<g><rect x="330" y="140" width="190" height="150" rx="14" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.6"/>'
     +'<circle cx="425" cy="195" r="34" fill="'+(st.on?"#ffe9a8":"#39414a")+'" opacity="'+(st.on?0.35+0.65*frac:0.6)+'" stroke="#0b0e11" stroke-width="2"/>'
     +'<text x="425" y="262" text-anchor="middle" font-size="13" font-weight="800" fill="#e8eef4">ORBITA SENSE</text>'
     +'<text x="425" y="282" text-anchor="middle" font-size="11" fill="#9fb0bd">'+L(sm.nameAr,sm.nameEn)+'</text></g>';
   s+=H.wire(520,215,560,215);
   s+=disp(p,330,318,250,104,"OUTPUT · Vout",st.on?st.read.toFixed(0):"— —","mV · LC 1 mV");
   s+=H.box(p,36,318,250,64,L("بطاقة المواصفة","SPECIFICATION CARD"),L("حساسية معلنة في الاستخراج","sensitivity stated at extraction"));
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"S",value:fit.slope,unit:"mV/lux",accepted:sm.S};},
 xrows:function(fit,out,sm){return[
   ["ميل خط جهد الخرج ضد الإضاءة، وهو حساسية المنتج","The slope of output voltage against illuminance, the product sensitivity","slope = "+fit.slope.toFixed(3)+" mV/lux"],
   ["مقطع الخط، وهو جهد الظلام عند إضاءة صفر","The intercept, the dark voltage at zero illuminance","Vdark = "+fit.inter.toFixed(0)+" mV"],
   ["التعويض: الحساسية المستخرجة وقرار الإطلاق","Substituting: extracted sensitivity and the launch decision",
    "S = "+out.value.toFixed(3)+" mV/lux · "+(Math.abs(out.value-out.accepted)/out.accepted<=0.015?"READY TO LAUNCH":"RECALIBRATE")]];},
 explainAr:function(out,err,sm){return "عيّرت "+sm.nameAr+" مقابل إضاءات معلنة عند ست درجات مختلفة على الأقل بينها الظلام، وقرأت جهد الخرج وكتبته بنفسك. رسم الجهد ضد الإضاءة أعطى خطًا ميله حساسية المنتج "+out.value.toFixed(3)+" mV/lux ضد مواصفة التصميم "+out.accepted.toFixed(2)+" بنسبة خطأ "+err.toFixed(2)+" بالمئة، ومقطعه جهد الظلام. الدرس الختامي: المنتج قانون فيزيائي مضافًا إليه معايرة ومواصفة وقرار إطلاق بمعيار مقاس، وهو ما بنيته عبر مئة وعشرين تجربة من الكتاب إلى السوق.";},
 explainEn:function(out,err,sm){return "You calibrated "+sm.nameEn.toLowerCase()+" against stated illuminances at six different values at least including darkness, reading and typing the output voltage yourself. Plotting voltage against illuminance gave a line whose slope is product sensitivity "+out.value.toFixed(3)+" mV/lux against the design specification "+out.accepted.toFixed(2)+", an error of "+err.toFixed(2)+" percent, its intercept the dark voltage. The capstone lesson: a product is a physical law plus calibration, a specification and a launch decision by measured criterion, which is what you built across one hundred and twenty experiments from book to market.";},
 reportCols:{x:["الإضاءة E (lux)","Illuminance E (lux)"],read:["جهد الخرج (mV)","Output voltage (mV)"]},
 instr:{
  aimAr:"معايرة نموذج حساس ضوء أولي واستخراج حساسيته وجهد ظلامه من خط جهد الخرج ضد الإضاءة، والحكم على جاهزيته للإطلاق.",
  aimEn:"To calibrate a prototype light sensor, extracting its sensitivity and dark voltage from the output voltage against illuminance line, and judge its launch readiness.",
  ideaAr:"المنتج الحقيقي ليس قانونًا في كتاب بل قانونًا مضافًا إليه حساسية مقاسة وجهد ظلام معروف ومواصفة مكتوبة وحد قبول. حساس الضوء يحوّل الإضاءة إلى جهد خطيًا في مدى عمله، والمعايرة مقابل مصدر معلن تفصل الحساسية ميلًا عن جهد الظلام مقطعًا، كما تعلمت في أكاديمية أدوات القياس في أول الطريق.",
  ideaEn:"A real product is not a law in a book but a law plus measured sensitivity, known dark voltage, a written specification and an acceptance limit. The light sensor converts illuminance to voltage linearly in its working range, and calibration against a stated source separates sensitivity as slope from dark voltage as intercept, as you learned in the measuring instruments academy at the road start.",
  worksAr:"الإضاءة معلنة على مصدرها من الظلام إلى 800 لوكس، وجهد الخرج يُقرأ لأقرب 1 mV. مواصفة التصميم للحساسية مخفية حتى الاستخراج كقيمة مقبولة، وقرار الإطلاق جاهز إذا وقعت حساسيتك المستخرجة ضمن حد الدرجة الكاملة من المواصفة.",
  worksEn:"Illuminance is stated on its source from darkness to 800 lux, and output voltage read to the nearest 1 mV. The design specification sensitivity is hidden until extraction as the accepted value, and the launch decision is ready if your extracted sensitivity falls within the full-marks band of the specification.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، والإضاءة من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب جهد الخرج كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, illuminance from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the output voltage as read.",
  stepsAr:["بدّل النموذج الأولي من قائمة العينات في الدوك، وصفوف كل نموذج محفوظة كما تركتها، وإكمال أي نموذج واحد يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يعرض عداد الخرج جهد نموذجك الأولي.",
   "اضبط الإضاءة المعلنة من الوسادات أو القائمة بدءًا من الظلام، ولاحظ نافذة الحساس تسطع مع الإضاءة.",
   "اقرأ جهد الخرج واكتبه بالكيباد، وكرر عند ست إضاءات مختلفة على الأقل موزعة من الظلام إلى 800 لوكس؛ فالإضاءة المكررة مستبعدة وسببها مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببها مسمّى.",
   "افتح لوحة الرسم والاستخراج: جهد الخرج ضد الإضاءة وخط ميله الحساسية ومقطعه جهد الظلام وقرار الإطلاق، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the prototype from the dock sample popover; every prototype keeps its own preserved rows, and completing any one prototype is enough.",
   "Switch the power on by tapping its switch in the scene until the output meter shows your prototype voltage.",
   "Set the stated illuminance from the pads or the menu starting from darkness, watching the sensor window brighten with illuminance.",
   "Read the output voltage and type it on the keypad, repeating at six different illuminances at least spread from darkness to 800 lux; a repeated illuminance is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: output voltage against illuminance with a line whose slope is sensitivity, intercept dark voltage and the launch decision, then press the finish button."],
  extractAr:"من أرقامك أنت: خط جهد الخرج ضد الإضاءة ميله حساسية المنتج ومقطعه جهد الظلام، وتقارن الحساسية بمواصفة التصميم ونسبة الخطأ والتصحيح من 100 وقرار الإطلاق بمعيار الدرجة الكاملة.",
  extractEn:"From your own numbers: the output voltage against illuminance line has slope product sensitivity and intercept dark voltage; sensitivity is compared with the design specification, with percentage error, grading out of 100 and the launch decision by the full-marks criterion.",
  watchAr:"أخطاء شائعة: إطلاق منتج بلا معايرة مقابل مرجع معلن. والحكم على الحساسية من نقطة واحدة تخلط جهد الظلام بالميل. ونسيان قياس الظلام نفسه فلا يعرف المقطع. وكتابة مواصفة بلا حد قبول مقاس، فقرار الإطلاق يصبح رأيًا لا قياسًا. وتجاوز مدى الخطية فيتشبع الحساس وينحني الخط.",
  watchEn:"Common mistakes: launching a product with no calibration against a stated reference. Judging sensitivity from one point mixing dark voltage with slope. Forgetting to measure darkness itself so the intercept is unknown. Writing a specification with no measured acceptance limit, making the launch decision an opinion not a measurement. Exceeding the linear range so the sensor saturates and the line bends."},
 prep:{
  methodAr:["شغّل الطاقة واضبط الإضاءة المعلنة بدءًا من الظلام.","اقرأ جهد خرج النموذج الأولي واكتبه بالكيباد.","كرر عند ست إضاءات متباعدة وارسم الجهد ضد الإضاءة واستخرج الحساسية من الميل وقرر الإطلاق."],
  methodEn:["Switch the power on and set the stated illuminance starting from darkness.","Read the prototype output voltage and type it on the keypad.","Repeat at six spread illuminances, plot voltage against illuminance, extract sensitivity from the slope and decide launch."],
  objAr:["تحويل قانون فيزيائي إلى مواصفة منتج قابلة للقياس.","فصل حساسية الحساس عن جهد ظلامه بالمعايرة.","اتخاذ قرار إطلاق بمعيار مقاس لا بانطباع."],
  objEn:["Turn a physical law into a measurable product specification.","Separate sensor sensitivity from its dark voltage by calibration.","Make a launch decision by measured criterion, not impression."],
  princAr:"جهد خرج حساس الضوء يساوي حساسيته في الإضاءة زائد جهد ظلامه، فرسمه ضد الإضاءة المعلنة خط ميله الحساسية ومقطعه جهد الظلام.",
  princEn:"Light sensor output voltage equals its sensitivity times illuminance plus its dark voltage, so plotting it against stated illuminance is a line of slope sensitivity and intercept dark voltage.",
  predQAr:"حساس حساسيته 1.5 mV/lux وجهد ظلامه 20 mV. خرجه عند إضاءة 400 لوكس؟",
  predQEn:"A sensor of sensitivity 1.5 mV/lux and dark voltage 20 mV. Its output at 400 lux?",
  predOptsAr:["620 mV","600 mV بإهمال الظلام","420 mV"],
  predOptsEn:["620 mV","600 mV neglecting darkness","420 mV"],
  predVerdAr:["توقعك: 620 mV، وهو الصواب: 1.5×400 + 20 يساوي 620 مليفولت.",
   "توقعك: إهمال الظلام. جهد الظلام جزء من كل قراءة، وإهماله يفسد قياسات الإضاءة الخافتة خاصة.",
   "توقعك: 420 mV. هذا جمع الإضاءة والجهد بلا ضرب في الحساسية، والوحدات تفضح الخطأ."],
  predVerdEn:["Your prediction: 620 mV, and that is right: 1.5×400 + 20 equals 620 millivolts.",
   "Your prediction: neglecting darkness. Dark voltage is part of every reading, and neglecting it corrupts dim-light measurements especially.",
   "Your prediction: 420 mV. That adds illuminance and voltage without multiplying by sensitivity, and the units expose the error."],
  guideAr:"هدفك حساسية منتجك من ميل رسم جهد الخرج ضد الإضاءة المعلنة، وجهد الظلام من المقطع، وقرار الإطلاق بمواصفة التصميم.",
  guideEn:"Your goal is your product sensitivity from the slope of output voltage against stated illuminance, dark voltage from the intercept, and the launch decision by design specification.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض للحساسية وجهد الظلام وقرار الإطلاق.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for sensitivity, dark voltage and the launch decision."},
 theory:{
  sAr:"بين قانون في كتاب ومنتج في سوق مسافة اسمها الهندسة: مواصفة مكتوبة بأرقام، ونموذج أولي يقاس مقابل مرجع معلن، وميزانية عدم يقين تقول كم تثق برقمك، وحد قبول يقرر الإطلاق أو إعادة التصميم. حساس الضوء في هذه التجربة يلخص الرحلة كلها: فيزياؤه من تجارب الضوء والاستشعار، ومعايرته من أكاديمية القياس أول الطريق، وقراره من عادة المنصة كلها أن النتيجة ميل خط من قراءاتك أنت لا رقم جاهز. مئة وعشرون تجربة صنعت هذا الحكم، والمنتج الآن منتجك.",
  sEn:"Between a law in a book and a product in a market lies a distance called engineering: a specification written in numbers, a prototype measured against a stated reference, an uncertainty budget saying how much you trust your number, and an acceptance limit deciding launch or redesign. The light sensor in this experiment summarises the whole journey: its physics from the light and sensing experiments, its calibration from the measurement academy at the road start, and its decision from the platform whole habit that the result is a line slope from your own readings, not a ready number. One hundred and twenty experiments built this judgement, and the product is now yours.",
  fx:"V_{out} = S\\,E + V_{dark} \\qquad S = \\dfrac{\\Delta V_{out}}{\\Delta E}",
  fpAr:"جهد الخرج حساسية المنتج في الإضاءة زائد جهد الظلام، والحساسية تغير جهد الخرج على تغير الإضاءة",
  fpEn:"Output voltage is product sensitivity times illuminance plus dark voltage, and sensitivity is change in output voltage over change in illuminance",
  dAr:"الإضاءة معلنة على مصدرها باللوكس من الظلام إلى 800، وجهد الخرج يُقرأ لأقرب 1 mV. حساسية مواصفة التصميم وجهد الظلام مخفيان حتى الاستخراج ويختلفان بين النماذج الثلاثة، وإكمال أي نموذج واحد يحقق الهدف. قرار الإطلاق جاهز إذا وقعت الحساسية المستخرجة ضمن حد الدرجة الكاملة 1.5 بالمئة من المواصفة، وهو معيار معلن قبل القياس لا بعده.",
  dEn:"Illuminance is stated on its source in lux from darkness to 800, and output voltage read to the nearest 1 mV. Design specification sensitivity and dark voltage are hidden until extraction and differ among the three prototypes, and completing any one prototype meets the goal. The launch decision is ready if extracted sensitivity falls within the 1.5 percent full-marks band of the specification, a criterion stated before measurement, not after it.",
  derAr:"اشتقاق فصل الحساسية عن الظلام: خرج الحساس مجموع إشارة ضوئية تتناسب مع الإضاءة وتيار ظلام حراري ثابت لا يعرف الضوء. عند إضاءة صفر يبقى جهد الظلام وحده، وعند إضاءات متباعدة ميل الخط هو الحساسية وحدها، فالمعايرة بخط كامل تفصل ما تخلطه نقطة واحدة. ميزانية عدم اليقين تجمع أصغر تدريج العداد وتشتت القراءات وعدم يقين مصدر الإضاءة المعلن، وميل خط نقاط متباعدة أصغر عدم يقين من أي نسبة نقطية.",
  derEn:"Deriving the separation of sensitivity from darkness: sensor output is a light signal proportional to illuminance plus a constant thermal dark current that knows no light. At zero illuminance dark voltage alone remains, and at spread illuminances the line slope is sensitivity alone, so full-line calibration separates what one point mixes. The uncertainty budget gathers meter least count, reading scatter and stated illuminance source uncertainty, and a spread-points line slope carries smaller uncertainty than any point ratio.",
  expAr:"مثال محلول خطوة بخطوة: نموذج حساسيته 1.50 mV/lux وجهد ظلامه 22 mV. عند الظلام خرجه 22 mV، وعند 800 لوكس خرجه 1.50×800 + 22 = 1222 mV. الميل بين النقطتين (1222−22)/800 = 1.50 وهو الحساسية نفسها، والمقطع 22 mV جهد الظلام. لو حكمت من نقطة 100 لوكس وحدها لوجدت الخرج 172 mV ونسبة نقطية 1.72 تبالغ في الحساسية بخلط الظلام فيها.",
  expEn:"Worked example, step by step: a prototype of sensitivity 1.50 mV/lux and dark voltage 22 mV. In darkness its output is 22 mV, and at 800 lux output is 1.50×800 + 22 = 1222 mV. Slope between the points (1222−22)/800 = 1.50, the sensitivity itself, and intercept 22 mV the dark voltage. Judging from the 100 lux point alone you would find output 172 mV and a point ratio 1.72 overstating sensitivity by mixing darkness into it.",
  aAr:"افتراضات النموذج وحدوده: خطية الحساس في مدى المعايرة، فخارجه يتشبع الخرج وينحني الخط. وجهد ظلام ثابت مع الحرارة، وهو في الحقيقة يتضاعف تقريبًا كل عشر درجات، فمواصفة منتج حقيقي تذكر حرارة الاختبار. ومصدر إضاءة معلن بدقة أعلى من المنتج المُعايَر. داخل هذه الحدود قرار الإطلاق بمعيار مقاس هو ما يميز منتجًا من نموذج عرض.",
  aEn:"Assumptions and limits: sensor linearity in the calibration range; outside it output saturates and the line bends. Dark voltage constant with temperature, while in truth it roughly doubles every ten degrees, so a real product specification states test temperature. An illuminance source stated more accurately than the product being calibrated. Inside these limits a launch decision by measured criterion is what distinguishes a product from a display model.",
  mAr:"أخطاء شائعة: إطلاق بلا معايرة مرجعية. وحساسية من نقطة واحدة. ومواصفة بلا حد قبول. ونسيان جهد الظلام عند الإضاءة الخافتة حيث يهيمن. واعتبار نجاح نموذج واحد نجاح خط إنتاج، والمنتج الحقيقي يحتاج تكرارية عبر وحدات كثيرة لا بطلًا واحدًا.",
  mEn:"Common mistakes: launching with no reference calibration. Sensitivity from one point. A specification with no acceptance limit. Forgetting dark voltage at dim illuminance where it dominates. Taking one prototype success as production-line success; a real product needs repeatability across many units, not one hero."},
 quiz:[
  ["حساس حساسيته 1.2 mV/lux وجهد ظلامه 15 mV. خرجه عند 500 لوكس؟",["615 mV","600 mV","515 mV"],0,"الخرج 1.2×500 + 15 = 615 مليفولت."],
  ["ليه قرار الإطلاق بحد قبول معلن قبل القياس؟",["لأن المعيار بعد رؤية النتيجة يتحرك ليناسبها فيفسد الحكم","لأن المواصفة سرية","لأن القياس يخاف المعايير"],0,"حد القبول المسبق يجعل القرار قياسًا، أما تحريكه بعد النتيجة فيجعله تبريرًا."],
  ["جهد ظلام حساس كبير نسبيًا. أين يفسد قياسه أكثر؟",["عند الإضاءة الخافتة حيث يقارن بالإشارة","عند الإضاءة الساطعة","لا يفسد أبدًا"],0,"عند الخفوت إشارة الضوء صغيرة وجهد الظلام الثابت يهيمن على القراءة."]],
 quizEn:[
  ["A sensor of sensitivity 1.2 mV/lux and dark voltage 15 mV. Its output at 500 lux?",["615 mV","600 mV","515 mV"],0,"Output 1.2×500 + 15 = 615 millivolts."],
  ["Why a launch decision by an acceptance limit stated before measurement?",["A criterion after seeing the result moves to suit it and corrupts the judgement","The specification is secret","Measurement fears criteria"],0,"A prior acceptance limit makes the decision a measurement; moving it after the result makes it a justification."],
  ["A sensor dark voltage is relatively large. Where does it corrupt measurement most?",["At dim illuminance where it rivals the signal","At bright illuminance","It never corrupts"],0,"In dim light the light signal is small and constant dark voltage dominates the reading."]],
 choice:{q:"نموذج حساسيته 0.95 mV/lux وجهد ظلامه 10 mV. خرجه عند 800 لوكس؟",opts:["770 mV","760 mV","810 mV"],ans:0,
  ex:"الخرج 0.95×800 + 10 = 770 مليفولت."},
 choiceEn:{q:"A prototype of sensitivity 0.95 mV/lux and dark voltage 10 mV. Its output at 800 lux?",opts:["770 mV","760 mV","810 mV"],ans:0,
  ex:"Output 0.95×800 + 10 = 770 millivolts."}
});
})();
