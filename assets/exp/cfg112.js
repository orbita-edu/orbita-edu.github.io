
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
  ["ليه بنقيس عند قمة امتصاص الصبغة؟",["لأن اللون أجمل هناك","لأن ε أكبر ما يكون فالحساسية للتركيز أعلى ما تكون","لأن القانون لا يعمل إلا هناك"],1,"عند القمة معامل الامتصاص أعظم، فتغير التركيز الصغير يعطي تغير امتصاصية أكبر."],
  ["امتصاصية A = 1 تعني نفاذية؟", ["10%", "1%", "50%"], 0, "T = 10^-A = 10^-1 = 0.10 أي 10%."],
  ["عند مضاعفة التركيز وثبات طول المسار، الامتصاصية؟", ["تتضاعف", "تتربع", "تبقى ثابتة"], 0, "A = εlc تتناسب طرديًا مع التركيز."]],
 quizEn:[
  ["A dye of epsilon 12000 L/(mol cm) in a 1 cm cuvette at 25 µM. Absorbance?",["0.30","3.0","0.03"],0,"A = 12000×1×25×10 to the −6 = 0.30."],
  ["Absorbance 1.0 means transmittance?",["10 percent","50 percent","Zero"],0,"Transmittance ten to the −1 equals 0.10, that is 10 percent."],
  ["Why measure at the dye absorption peak?",["The colour is prettiest there","Epsilon is greatest there so sensitivity to concentration is highest","The law works only there"],1,"At the peak absorptivity is maximal, so a small concentration change gives a larger absorbance change."],
  ["Absorbance A = 1 means a transmittance of?", ["10%", "1%", "50%"], 0, "T = 10^-A = 10^-1 = 0.10, that is 10%."],
  ["Doubling concentration at fixed path length makes absorbance?", ["Double", "Quadruple", "Stay the same"], 0, "A = εlc is proportional to concentration."]],
 choice:{q:"محلول امتصاصيته 0.60 وعبوريته تقريبًا؟",opts:["25 بالمئة","40 بالمئة","60 بالمئة"],ans:0,
  ex:"العبورية 10 أس −0.60 تساوي نحو 0.25 أي 25 بالمئة."},
 choiceEn:{q:"A solution of absorbance 0.60 has transmittance about?",opts:["25 percent","40 percent","60 percent"],ans:0,
  ex:"Transmittance ten to the −0.60 is about 0.25, that is 25 percent."}
});
})();
