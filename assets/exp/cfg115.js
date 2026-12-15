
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

/* ================= 111: Fibre optics - NA and attenuation ================= */
EXPS.push({
 n:115,lab:"حرارة وخواص المادة",lvl:1,spec:"heat",bookTag:"Cengel · Radiation",
 titleAr:"انتقال حرارة بالإشعاع: قانون فين",
 titleEn:"Radiation Heat Transfer: Wien's Law",
 goalAr:"تسخّن تجويف جسم أسود إلى درجات متباعدة وتقرأ الطول الموجي لقمة طيف إشعاعه على المطياف وتكتبه بنفسك. ترسم الطول الموجي للقمة مقابل مقلوب الحرارة المطلقة فيخرج ميل الخط بثابت فين، وتقارنه بالقيمة المقبولة بعد الاستخراج، وتلاحظ التوهج من الأحمر إلى البرتقالي فالأصفر المبيض.",
 goalEn:"Heat a blackbody cavity to well-spread temperatures, read the peak wavelength of its radiation spectrum on the spectrometer and type it yourself. Plot peak wavelength against reciprocal absolute temperature so the slope gives Wien's constant, compared with the accepted value after extraction, watching the glow move from red through orange to yellow-white.",
 topicsAr:["طيف الجسم الأسود وقمته","قانون فين للإزاحة","لون التوهج ودرجة الحرارة","استخراج ثابت فين من ميل خط"],
 formula:"\\lambda_{max}\\,T = b",
 settings:[800,1000,1200,1400,1600,1800,2000],setShort:"T",fmtX:function(x){return x+" K";},
 setTitleAr:"حرارة التجويف المطلقة",setTitleEn:"Cavity absolute temperature",
 readTitle:"Peak wavelength",readUnit:"nm",readMin:500,readMax:5000,res:5,scatter:0.003,
 samples:[
  {key:"a",b:2898,nameAr:"التجويف أ",nameEn:"Cavity A"},
  {key:"b",b:2898,nameAr:"التجويف ب",nameEn:"Cavity B"},
  {key:"c",b:2898,nameAr:"التجويف ج",nameEn:"Cavity C"}],
 trueRead:function(sm,x){return sm.b*1000/x;},
 pt:function(r){return{x:1000/r.x,y:r.read};},
 graph:{xAr:"مقلوب الحرارة 1000/T (1000/K)",xEn:"Reciprocal temperature 1000/T (1000/K)",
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
   s+=disp(p,300,318,280,104,"PEAK · λmax",st.on?st.read.toFixed(0):"- -","nm · LC 5 nm");
   s+=H.box(p,50,318,220,64,L("أحمر، برتقالي، أصفر مبيض","RED, ORANGE, YELLOW-WHITE"),L("القمة تزحف نحو الأزرق","peak slides toward blue"));
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"b",value:fit.slope,unit:"µm·K",accepted:sm.b};},
 xrows:function(fit,out,sm){return[
   ["ميل خط طول موجي القمة ضد مقلوب الحرارة","The slope of peak wavelength against reciprocal temperature","slope = "+fit.slope.toFixed(0)+" µm·K"],
   ["مقطع الخط، ويقترب من الصفر عند حرارة لا نهائية","The intercept, approaching zero at infinite temperature","intercept = "+fit.inter.toFixed(0)+" nm"],
   ["التعويض: ثابت فين من الميل مباشرة","Substituting: Wien's constant is the slope itself","b = "+out.value.toFixed(0)+" µm·K"]];},
 explainAr:function(out,err,sm){return "سخّنت "+sm.nameAr+" عند ست حرارات مختلفة على الأقل وقرأت طول موجي قمة طيفه وكتبته بنفسك. رسم طول موجي القمة ضد مقلوب الحرارة أعطى خطًا ميله ثابت فين "+out.value.toFixed(0)+" µm·K ضد المقبول 2898 بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: قمة الإشعاع تزحف نحو الأطوال القصيرة كلما سخن الجسم، فمن لون التوهج وحده تُقرأ حرارة النجوم والأفران.";},
 explainEn:function(out,err,sm){return "You heated "+sm.nameEn+" at six different temperatures at least, reading and typing its spectrum peak wavelength yourself. Plotting peak wavelength against reciprocal temperature gave a line whose slope is Wien's constant "+out.value.toFixed(0)+" µm K against the accepted 2898, an error of "+err.toFixed(2)+" percent. The lesson: the radiation peak slides to shorter wavelengths as a body heats, so from glow colour alone the temperature of stars and furnaces is read.";},
 reportCols:{x:["الحرارة T (K)","Temperature T (K)"],read:["طول موجي القمة (nm)","Peak wavelength (nm)"]},
 instr:{
  aimAr:"استخراج ثابت فين من ميل خط طول موجي قمة الإشعاع ضد مقلوب الحرارة المطلقة.",
  aimEn:"To extract Wien's constant from the slope of peak wavelength against reciprocal absolute temperature.",
  ideaAr:"كل جسم ساخن يشع طيفًا متصلًا له قمة عند طول موجي يحدده قانون فين: حاصل ضرب طول موجي القمة في الحرارة المطلقة ثابت عالمي. عند 800 كلفن القمة في تحت الحمراء والتوهج أحمر خافت، وعند 2000 كلفن تزحف القمة نحو المرئي فيبيضّ التوهج.",
  ideaEn:"Every hot body radiates a continuous spectrum with a peak at a wavelength set by Wien's law: peak wavelength times absolute temperature is a universal constant. At 800 kelvin the peak is infrared and the glow dull red; at 2000 kelvin the peak slides toward the visible and the glow whitens.",
  worksAr:"التجويف قريب من الجسم الأسود فطيفه طيف بلانك مضروبًا في انبعاثيته، والمطياف يعرض طول موجي القمة لأقرب 5 nm. عند كل حرارة تقرأ القمة وتكتبها، وترى منحنى الطيف وقمته تزحف في المشهد مع لون التوهج.",
  worksEn:"The cavity is near-blackbody, its spectrum the Planck spectrum scaled by its emissivity, and the spectrometer shows the peak wavelength to the nearest 5 nm. At each temperature you read the peak and type it, watching the spectrum curve and its peak slide in the scene with the glow colour.",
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
  dAr:"الحرارة بالكلفن على درجات المنصة من 800 إلى 2000، وطول موجي القمة يُقرأ لأقرب 5 nm. التجاويف الثلاثة قريبة من الجسم الأسود فثابتها واحد مقبول 2898 µm·K، والاختلاف بينها في الانبعاثية وشدة الطيف لا في موضع قمته، وإكمال أي تجويف واحد يحقق الهدف. هذه نقطة فيزيائية مقصودة: موضع القمة خاصية حرارة وحدها لا مادة.",
  dEn:"Temperature in kelvin on the bench steps from 800 to 2000, and peak wavelength read to the nearest 5 nm. The three cavities are near-blackbody, so their constant is one accepted 2898 µm K, differing in emissivity and spectrum intensity, not peak position, and completing any one cavity meets the goal. This is an intended physical point: peak position is a property of temperature alone, not material.",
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
  ["ليه قمة إشعاع جسم الإنسان في تحت الحمراء؟",["لأن حرارته 310 كلفن فقمته نحو 9.3 ميكرومتر","لأن الجلد يمتص المرئي","لأنه لا يشع أصلًا"],0,"قانون فين: 2898/310 يساوي نحو 9.3 ميكرومتر في تحت الحمراء."],
  ["عند مضاعفة حرارة الجسم الأسود، الطول الموجي للقمة؟", ["ينتصف", "يتضاعف", "يبقى ثابتًا"], 0, "λmax × T ثابت، فمضاعفة T تنصف λmax."],
  ["قمة طيف عند 966 nm. حرارة الجسم؟", ["3000 K", "1500 K", "6000 K"], 0, "T = 2898/0.966 ≈ 3000 K."]],
 quizEn:[
  ["A blackbody at 1450 kelvin. Its peak wavelength?",["About 2000 nm","About 1000 nm","About 500 nm"],0,"2898/1450 is about 2.0 micrometres, that is 2000 nanometres."],
  ["A star peaks at 500 nm. Its surface temperature about?",["5800 kelvin","2900 kelvin","1450 kelvin"],0,"Temperature = 2898/0.5 is about 5800 kelvin like the Sun."],
  ["Why is human body radiation peak in the infrared?",["Its temperature is 310 kelvin so its peak is about 9.3 micrometres","Skin absorbs visible","It does not radiate at all"],0,"Wien's law: 2898/310 is about 9.3 micrometres in the infrared."],
  ["Doubling a blackbody temperature makes the peak wavelength?", ["Halve", "Double", "Stay the same"], 0, "λmax × T is constant, so doubling T halves λmax."],
  ["A spectrum peaks at 966 nm. The temperature is?", ["3000 K", "1500 K", "6000 K"], 0, "T = 2898/0.966 ≈ 3000 K."]],
 choice:{q:"فرن قمته عند 966 nm. حرارته المطلقة تقريبًا؟",opts:["3000 كلفن","1500 كلفن","6000 كلفن"],ans:0,
  ex:"الحرارة = 2898/0.966 تساوي نحو 3000 كلفن."},
 choiceEn:{q:"A furnace peaks at 966 nm. Its absolute temperature about?",opts:["3000 kelvin","1500 kelvin","6000 kelvin"],ans:0,
  ex:"Temperature = 2898/0.966 is about 3000 kelvin."}
});
})();
