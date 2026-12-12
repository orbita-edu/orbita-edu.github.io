
"use strict";
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
var WK=window.ORB_WAVE_KIT;
window.__ORB101_EXPS=window.__ORB101_EXPS||[];
var EXPS=window.__ORB101_EXPS;

/* ================= 104: Single-stage transistor amplifier ================= */
EXPS.push({
 n:105,lab:"كهربية ومغناطيسية",lvl:1,spec:"electronics",bookTag:"Floyd · Op-Amps",
 titleAr:"مضخم العمليات العاكس والأرض الافتراضية",
 titleEn:"Inverting Op-Amp and the Virtual Earth",
 goalAr:"توصّل مضخم عمليات بتوصيلة عاكسة دخلها المعلن +0.50 V ومقاومة دخلها مخفية، وتبدّل مقاومة التغذية الراجعة على قيم معلنة متباعدة وتقرأ جهد الخرج السالب وتكتبه بنفسك. ترسم جهد الخرج مقابل مقاومة التغذية الراجعة فيخرج ميل الخط بسالب جهد الدخل على مقاومة الدخل المخفية فيعطيها، وتنتبه لتشبع الخرج عند حد التغذية.",
 goalEn:"Wire an op-amp in inverting connection with stated input +0.50 V and hidden input resistor, step the feedback resistor over well-spread stated values, read the negative output voltage and type it yourself. Plot output voltage against feedback resistance so the slope is minus input voltage over the hidden input resistance, giving that resistance, noting output saturation at the supply limit.",
 topicsAr:["الأرض الافتراضية في مضخم العمليات","كسب التوصيلة العاكسة −Rf/R1","كسب غير العاكسة 1+Rf/R1","التشبع عند حد التغذية"],
 formula:"V_{out} = -\\dfrac{R_f}{R_1}\\,V_{in} \\qquad A_v = -\\dfrac{R_f}{R_1}",
 settings:[10,22,33,47,68,100,150,220],setShort:"Rf",fmtX:function(x){return x+" kΩ";},
 setTitleAr:"مقاومة التغذية الراجعة المعلنة",setTitleEn:"Stated feedback resistor",
 readTitle:"Output voltage",readUnit:"V",readMin:-12,readMax:12,res:0.01,scatter:0.003,
 samples:[
  {key:"a",R1:10,nameAr:"المضخم أ",nameEn:"Amplifier A"},
  {key:"b",R1:22,nameAr:"المضخم ب",nameEn:"Amplifier B"},
  {key:"c",R1:47,nameAr:"المضخم ج",nameEn:"Amplifier C"}],
 trueRead:function(sm,x){return Math.max(-10,-0.50*x/sm.R1);},
 cause:function(b,sm,st){return 0.50*st.x/sm.R1>9.5?"sat":null;},
 causeText:{sat:["خرج مشبع عند حد التغذية","output saturated at the supply limit"]},
 excludedText:{sat:["سجّلت القراءة لكنها مستبعدة من الاستخراج: الخرج مشبع عند حد تغذية مضخم العمليات، فلا يعود متناسبًا مع مقاومة التغذية الراجعة ولا ينتمي لخط الكسب. المطلوب: مقاومة تغذية أصغر.",
   "You recorded the reading but it is excluded from the extraction: the output is saturated at the op-amp supply limit, no longer proportional to the feedback resistor and not belonging to the gain line. Required: a smaller feedback resistor."]},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"مقاومة التغذية الراجعة Rf (kΩ)",xEn:"Feedback resistance Rf (kΩ)",
   yAr:"جهد الخرج Vout (V)",yEn:"Output voltage Vout (V)",
   xMin:0,xMax:240,yMin:-11,yMax:1,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : جهد الخرج ضد مقاومة التغذية الراجعة",graphIntroEn:" : output voltage against feedback resistance",
 colsAr:["القياس","Rf (kΩ)","الخرج Vout (V)","الكسب الظاهر","الحالة",""],
 colsEn:["Run","Rf (kΩ)","Output Vout (V)","Apparent gain","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(2),(r.read/0.50).toFixed(1)];},
 tableAr:"، ومقاومة التغذية الراجعة معلنة على عينتها وجهد الخرج من كتابتك أنت، والرسم الخرج ضد Rf وميله سالب الدخل المعلن على مقاومة الدخل المخفية، وقراءات التشبع مستبعدة بسببها المسمّى.",
 tableEn:", the feedback resistor stated on its sample and output voltage typed by you, the graph of output against Rf whose slope is minus stated input over the hidden input resistance, saturated readings excluded with their cause named.",
 gateHintAr:"وزّع Rf على مدى واسع قبل حد التشبع حتى يستقيم الخط ويظهر ميله بوضوح.",
 gateHintEn:"Spread Rf over a wide range before the saturation limit so the line stands straight and its slope shows clearly.",
 ariaAr:"مساحة عمل مضخم العمليات: دخل معلن موجب عبر مقاومة دخل مخفية إلى عقدة الأرض الافتراضية، ومقاومة تغذية راجعة معلنة قابلة للتبديل، وفولتميتر يعرض جهد الخرج السالب. شغّل الطاقة، وبدّل Rf، واقرأ الخرج واكتبه بالكيباد.",
 ariaEn:"The op-amp workspace: a stated positive input through a hidden input resistor to the virtual-earth node, a switchable stated feedback resistor, and a voltmeter showing the negative output voltage. Switch the power on, step Rf, read the output and type it on the keypad.",
 hintAr:"شغّل الطاقة، وبدّل مقاومة التغذية الراجعة المعلنة، واقرأ جهد الخرج السالب واكتبه بالكيباد عند ست قيم مختلفة على الأقل قبل حد التشبع.",
 hintEn:"Switch the power on, step the stated feedback resistor, read the negative output voltage and type it on the keypad at six different values at least before the saturation limit.",
 keypadAr:"اقرأ جهد الخرج على الفولتميتر الرقمي لأقرب 0.01 V بإشارته السالبة بمفتاح ± واكتبه بنفسك؛ يتسجل كما كتبته.",
 keypadEn:"Read the output voltage on the digital voltmeter to the nearest 0.01 V with its negative sign using the ± key and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var raw=-0.50*st.x/sm.R1,sat=raw<-9.5;
   var s="";
   s+=H.box(p,44,110,160,110,"Vin = +0.50 V",L("دخل معلن","stated input"));
   s+=H.wire(204,165,238,165);
   s+='<g><rect x="238" y="151" width="70" height="28" rx="6" fill="url(#'+p+'-wood)" stroke="#0b0e11"/>'
     +'<text x="273" y="169" text-anchor="middle" font-size="12" font-weight="800" fill="#2b1d0e">R1 = ?</text></g>';
   s+=H.wire(308,165,340,165);
   s+='<circle cx="340" cy="165" r="5" fill="#5ef2c0"/>'
     +'<text x="340" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#c9d4de">0 V virtual</text>';
   /* op-amp triangle */
   s+='<g><path d="M340 105 L340 225 L470 165 Z" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.6"/>'
     +'<text x="356" y="140" font-size="20" font-weight="800" fill="#e0655a">−</text>'
     +'<text x="356" y="212" font-size="20" font-weight="800" fill="#5ef2c0">+</text>'
     +'<text x="398" y="172" text-anchor="middle" font-size="12" font-weight="800" fill="#e8eef4">OP-AMP</text></g>';
   s+=H.wire(340,205,340,262)+H.wire(340,262,392,262);
   s+='<text x="400" y="268" font-size="12" fill="#c9d4de">GND</text>';
   /* feedback resistor over the top */
   s+=H.wire(340,165,340,66)+H.wire(340,66,372,66);
   s+='<g><rect x="372" y="52" width="96" height="28" rx="6" fill="url(#'+p+'-wood)" stroke="#0b0e11"/>'
     +'<text x="420" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#2b1d0e">Rf = '+st.x+' kΩ</text></g>';
   s+=H.wire(468,66,520,66)+H.wire(520,66,520,165)+H.wire(470,165,520,165);
   s+='<text x="532" y="170" font-size="12" font-weight="800" fill="#f0b93e">Vout</text>';
   s+=disp(p,44,286,230,104,"VOLTMETER · Vout",st.on?st.read.toFixed(2):"— —","V · LC 0.01 V");
   s+='<text x="436" y="340" text-anchor="middle" font-size="13" font-weight="700" fill="'+(sat&&st.on?"#e0655a":"#c9d4de")+'">'
     +(st.on?(sat?L("الخرج مشبع عند حد التغذية","output saturated at the supply limit")
       :L(sm.nameAr,sm.nameEn)+" · Av = "+(raw/0.50).toFixed(1))
       :L("المنصة مطفأة","bench off"))+'</text>';
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"R1",value:-0.50/fit.slope,unit:"kΩ",accepted:sm.R1};},
 xrows:function(fit,out,sm){return[
   ["ميل خط جهد الخرج ضد مقاومة التغذية الراجعة","The slope of output voltage against feedback resistance",
    "slope = "+fit.slope.toFixed(4)+" V/kΩ"],
   ["مقطع الخط، ويقترب من الصفر كما تفرض الأرض الافتراضية","The intercept, near zero as virtual earth demands",
    "intercept = "+fit.inter.toFixed(3)+" V"],
   ["التعويض: مقاومة الدخل من سالب الدخل المعلن على الميل","Substituting: input resistance from minus stated input over the slope",
    "R1 = −0.50/slope = "+out.value.toFixed(1)+" kΩ"]];},
 explainAr:function(out,err,sm){return "وصّلت "+sm.nameAr+" بتوصيلة عاكسة دخلها المعلن +0.50 V، وبدّلت مقاومة التغذية الراجعة المعلنة وقرأت جهد الخرج السالب وكتبته بنفسك عند ست قيم مختلفة على الأقل قبل التشبع. رسم الخرج ضد Rf أعطى خطًا ميله سالب الدخل على مقاومة الدخل، فمقاومة الدخل المستخرجة "+out.value.toFixed(1)+" kΩ ضد المقبولة "+out.accepted+" kΩ بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الأرض الافتراضية تجعل الكسب نسبة مقاومتين فقط، −Rf/R1، لا صفة للشريحة نفسها.";},
 explainEn:function(out,err,sm){return "You wired "+sm.nameEn.toLowerCase()+" in inverting connection with stated input +0.50 V, stepping the stated feedback resistor and reading and typing the negative output voltage yourself at six different values at least before saturation. Plotting output against Rf gave a line of slope minus input over input resistance, so the extracted input resistance is "+out.value.toFixed(1)+" kohm against the accepted "+out.accepted+" kohm, an error of "+err.toFixed(2)+" percent. The lesson: virtual earth makes gain a ratio of two resistors only, −Rf/R1, not a property of the chip itself.";},
 reportCols:{x:["Rf (kΩ)","Rf (kΩ)"],read:["الخرج Vout (V)","Output Vout (V)"]},
 instr:{
  aimAr:"استخراج مقاومة دخل مخفية في توصيلة مضخم عمليات عاكسة من ميل خط جهد الخرج ضد مقاومة التغذية الراجعة المعلنة.",
  aimEn:"To extract a hidden input resistance in an inverting op-amp connection from the slope of output voltage against the stated feedback resistance.",
  ideaAr:"مضخم العمليات المثالي بكسب مفتوح هائل وتغذية راجعة سالبة يفرض جهدي دخليه متساويين وتيار دخليه صفرًا، فتصبح عقدة الدخل العاكس أرضًا افتراضية. عندها يمر تيار الدخل كله في مقاومة التغذية الراجعة، فيخرج الكسب نسبة مقاومتين فقط بإشارة سالبة.",
  ideaEn:"An ideal op-amp of huge open-loop gain with negative feedback forces its two input voltages equal and input currents zero, making the inverting node a virtual earth. Then all input current flows through the feedback resistor, and gain comes out as a ratio of two resistors only, with a negative sign.",
  worksAr:"الدخل المعلن +0.50 V ومقاومة الدخل مخفية ومقاومة التغذية الراجعة معلنة على عينتها قابلة للتبديل. عند كل Rf تقرأ جهد الخرج السالب على الفولتميتر لأقرب 0.01 V وتكتبه بإشارته، وحد التشبع عند خرج −10 V تقريبًا.",
  worksEn:"Input is stated +0.50 V, input resistance hidden, feedback resistor stated on its sample and switchable. At each Rf you read the negative output voltage on the voltmeter to the nearest 0.01 V and type it with its sign; the saturation limit is near −10 V output.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، ومقاومة التغذية الراجعة من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب الخرج بإشارته كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, feedback resistance from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the output with its sign as read.",
  stepsAr:["بدّل المضخم من قائمة العينات في الدوك، وصفوف كل مضخم محفوظة كما تركتها، وإكمال أي مضخم واحد يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يعرض الفولتميتر جهد الخرج السالب.",
   "بدّل مقاومة التغذية الراجعة المعلنة من الوسادات أو القائمة، ولاحظ أن الخرج سالب ويكبر مقداره مع Rf.",
   "اقرأ جهد الخرج بإشارته واكتبه بالكيباد، وكرر عند ست قيم Rf مختلفة على الأقل قبل التشبع؛ فالقيمة المكررة مستبعدة، وقراءة التشبع مستبعدة، وكلاهما سببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: الخرج ضد Rf وخط ميله سالب الدخل على مقاومة الدخل، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the amplifier from the dock sample popover; every amplifier keeps its own preserved rows, and completing any one amplifier is enough.",
   "Switch the power on by tapping its switch in the scene until the voltmeter shows the negative output voltage.",
   "Step the stated feedback resistor from the pads or the menu, noting output is negative and grows in magnitude with Rf.",
   "Read the output voltage with its sign and type it on the keypad, repeating at six different Rf values at least before saturation; a repeated value is excluded, a saturated reading is excluded, both causes named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: output against Rf with a line of slope minus input over input resistance, then press the finish button."],
  extractAr:"من أرقامك أنت: خط أفضل مطابقة لخرجك ضد Rf، ميله يساوي سالب الدخل المعلن على مقاومة الدخل المخفية ومقطعه يقترب من الصفر، فمقاومة الدخل من سالب الدخل على الميل، وتقارن بالمقبولة ونسبة الخطأ والتصحيح من 100. قراءات التشبع لا تدخل الخط.",
  extractEn:"From your own numbers: the best-fit line of your output against Rf, its slope minus stated input over the hidden input resistance and intercept near zero, so input resistance comes from minus input over slope, compared with the accepted value with percentage error and grading out of 100. Saturated readings never enter the line.",
  watchAr:"أخطاء شائعة: نسيان الإشارة السالبة في الكسب العاكس أو في كتابة القراءة. والخلط بين كسب العاكس −Rf/R1 وكسب غير العاكس 1+Rf/R1. وإدخال قراءات التشبع في الخط. والظن أن الأرض الافتراضية أرض حقيقية تسحب تيارًا، وهي عقدة جهدها صفر وتيارها يمر في Rf.",
  watchEn:"Common mistakes: forgetting the negative sign in inverting gain or in typing the reading. Confusing inverting gain −Rf/R1 with non-inverting 1+Rf/R1. Feeding saturated readings into the line. Thinking virtual earth is a real earth sinking current; it is a node at zero voltage whose current flows through Rf."},
 prep:{
  methodAr:["شغّل الطاقة وبدّل مقاومة التغذية الراجعة المعلنة.","اقرأ جهد الخرج السالب بإشارته واكتبه بالكيباد.","كرر عند ست قيم قبل التشبع وارسم الخرج ضد Rf واستخرج مقاومة الدخل من الميل."],
  methodEn:["Switch the power on and step the stated feedback resistor.","Read the negative output voltage with its sign and type it on the keypad.","Repeat at six values before saturation, plot output against Rf and extract the input resistance from the slope."],
  objAr:["فهم الأرض الافتراضية وقاعدتي مضخم العمليات المثالي.","حساب كسب العاكس وغير العاكس من مقاومتين.","استخراج مقاومة مخفية من ميل خط."],
  objEn:["Understand virtual earth and the two ideal op-amp rules.","Compute inverting and non-inverting gain from two resistors.","Extract a hidden resistance from a line's slope."],
  princAr:"التغذية الراجعة السالبة تفرض عقدة الدخل العاكس أرضًا افتراضية، فيمر تيار الدخل كله في مقاومة التغذية الراجعة ويخرج الكسب سالب نسبة Rf إلى R1.",
  princEn:"Negative feedback forces the inverting node to virtual earth, so all input current flows through the feedback resistor and gain comes out as minus the ratio Rf to R1.",
  predQAr:"لو ضاعفت مقاومة التغذية الراجعة في توصيلة عاكسة، مقدار الخرج؟",
  predQEn:"If you double the feedback resistor in an inverting connection, the output magnitude?",
  predOptsAr:["ينتصف","يتضاعف","يبقى كما هو"],
  predOptsEn:["Halves","Doubles","Stays the same"],
  predVerdAr:["توقعك: ينتصف. الكسب نسبة Rf إلى R1، فمضاعفة Rf تضاعف الكسب والخرج لا تنصفه.",
   "توقعك: يتضاعف، وهو الصواب: Av = −Rf/R1 يتناسب طرديًا مع Rf ما لم يبلغ الخرج حد التشبع.",
   "توقعك: يبقى. ثبات الخرج شأن تابع الجهد؛ هنا Rf هي التي تحدد الكسب نفسه."],
  predVerdEn:["Your prediction: halves. Gain is the ratio Rf to R1, so doubling Rf doubles gain and output, not halves it.",
   "Your prediction: doubles, and that is right: Av = −Rf/R1 is proportional to Rf until output reaches saturation.",
   "Your prediction: stays. Constant output belongs to the voltage follower; here Rf sets the gain itself."],
  guideAr:"هدفك مقاومة الدخل المخفية من ميل رسم جهد الخرج ضد مقاومة التغذية الراجعة المعلنة، وقراءات التشبع مستبعدة بسببه.",
  guideEn:"Your goal is the hidden input resistance from the slope of output voltage against the stated feedback resistance, saturated readings excluded by their cause.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض لمقاومة الدخل.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for the input resistance."},
 theory:{
  sAr:"مضخم العمليات شريحة كسبها المفتوح هائل، لكن سحره الحقيقي في التغذية الراجعة السالبة: الشريحة تحرك خرجها بلا كلل حتى يتساوى جهدا دخليها، فتصبح عقدة الدخل العاكس أرضًا افتراضية جهدها صفر ولا تسحب تيارًا. عندها يمر تيار الدخل كله في مقاومة التغذية الراجعة، ويصبح كسب التوصيلة العاكسة نسبة مقاومتين فقط بإشارة سالبة، دقيقًا ومستقرًا مهما تغيرت الشريحة. في هذه التجربة تستخرج مقاومة دخل مخفية من ميل خط الخرج ضد مقاومة التغذية الراجعة المعلنة.",
  sEn:"The op-amp is a chip of huge open-loop gain, but its real magic is negative feedback: the chip drives its output tirelessly until its two input voltages are equal, making the inverting node a virtual earth at zero voltage drawing no current. Then all input current flows through the feedback resistor, and inverting gain becomes a ratio of two resistors only, with a negative sign, precise and stable whatever the chip. In this experiment you extract a hidden input resistance from the slope of output against the stated feedback resistance.",
  fx:"V_{out} = -\\dfrac{R_f}{R_1}\\,V_{in} \\qquad A_v^{\\text{non-inv}} = 1 + \\dfrac{R_f}{R_1}",
  fpAr:"خرج العاكس سالب نسبة مقاومة التغذية إلى مقاومة الدخل في الدخل، وكسب غير العاكس واحد زائد النسبة نفسها",
  fpEn:"Inverting output is minus the feedback-to-input resistance ratio times input, and non-inverting gain is one plus the same ratio",
  dAr:"الدخل المعلن +0.50 V ومقاومة التغذية الراجعة معلنة على عينتها بالكيلو أوم، ومقاومة الدخل مخفية حتى الاستخراج. الخرج يُقرأ على الفولتميتر لأقرب 0.01 V بإشارته السالبة. حد التشبع عند خرج −10 V تقريبًا تفرضه تغذية الشريحة، وما تجاوزه مستبعد. مضخمات العينات الثلاثة مقاومتها مخفية، وإكمال أي مضخم واحد يحقق الهدف.",
  dEn:"Input is stated +0.50 V, feedback resistor stated on its sample in kohm, input resistance hidden until extraction. Output is read on the voltmeter to the nearest 0.01 V with its negative sign using the ± key. The saturation limit near −10 V output is imposed by the chip supply, and beyond it is excluded. The three sample amplifiers hide their resistance, and completing any one amplifier meets the goal.",
  derAr:"اشتقاق الكسب من الأرض الافتراضية: عقدة الدخل العاكس جهدها صفر ولا تسحب الشريحة تيارًا، فتيار مقاومة الدخل Vin/R1 يساوي تيار مقاومة التغذية الراجعة (0 − Vout)/Rf، وبمساواتهما يخرج Vout = −(Rf/R1)Vin. في التوصيلة غير العاكسة يدخل الإشارة على الطرف الموجب فتفرض التغذية الراجعة عقدة السالب عند جهد الدخل نفسه، ويخرج الكسب 1+Rf/R1 موجبًا لا يقل عن واحد. القاعدتان الذهبيتان: لا فرق جهد بين الدخلين، ولا تيار يدخلهما، ما دامت التغذية الراجعة سالبة والخرج غير مشبع.",
  derEn:"Deriving gain from virtual earth: the inverting node sits at zero voltage and the chip draws no current, so input-resistor current Vin/R1 equals feedback-resistor current (0 − Vout)/Rf, and equating them gives Vout = −(Rf/R1)Vin. In the non-inverting connection the signal enters the positive terminal, feedback forces the negative node to the input voltage itself, and gain comes out 1+Rf/R1, positive and never below one. The two golden rules: no voltage difference between inputs, and no current into them, while feedback is negative and output unsaturated.",
  expAr:"مثال محلول خطوة بخطوة: دخل +0.50 V ومقاومة دخل 22 kΩ. عند Rf = 47 kΩ الخرج −(47/22)×0.50 ≈ −1.07 V، وعند Rf = 150 kΩ الخرج −(150/22)×0.50 ≈ −3.41 V. الميل بين النقطتين (−3.41 + 1.07)/(150 − 47) ≈ −0.0227 V/kΩ، ومقاومة الدخل −0.50/الميل ≈ 22 kΩ كما بدأت. لو طلبت Rf = 470 kΩ خرجًا −10.7 V لتشبع عند حد التغذية وقُصّ.",
  expEn:"Worked example, step by step: input +0.50 V and input resistance 22 kohm. At Rf = 47 kohm output is −(47/22)×0.50 ≈ −1.07 V, and at Rf = 150 kohm output is −(150/22)×0.50 ≈ −3.41 V. The slope between points is (−3.41 + 1.07)/(150 − 47) ≈ −0.0227 V/kohm, and input resistance −0.50/slope ≈ 22 kohm as started. Demanding Rf = 470 kohm would ask −10.7 V and saturate at the supply limit.",
  aAr:"افتراضات النموذج وحدوده: شريحة مثالية بكسب مفتوح لا نهائي وعرض نطاق لا نهائي وتيار دخل صفر، وتغذية راجعة سالبة مستقرة وخرج غير مشبع. الشريحة الحقيقية لها جهد إزاحة دخل وتيار انحياز ومعدل انحدار أقصى لسرعة الخرج، وكلها تظهر عند الإشارات الصغيرة جدًا أو الترددات العالية. الأرض الافتراضية تنهار فور التشبع لأن الشريحة تعجز عن مساواة الدخلين.",
  aEn:"Assumptions and limits: an ideal chip of infinite open-loop gain and bandwidth and zero input current, stable negative feedback and unsaturated output. A real chip has input offset voltage, bias current and a maximum output slew rate, all appearing at very small signals or high frequencies. Virtual earth collapses the moment saturation hits because the chip can no longer equalise its inputs.",
  mAr:"أخطاء شائعة: نسيان الإشارة السالبة. والخلط بين كسب العاكس وغير العاكس. والظن أن الأرض الافتراضية توصيلة أرض حقيقية. وإدخال قراءات التشبع في خط الكسب. والظن أن الكسب صفة الشريحة، وهو في الحقيقة صفة مقاومتين خارجيتين.",
  mEn:"Common mistakes: forgetting the negative sign. Confusing inverting with non-inverting gain. Thinking virtual earth is a real ground connection. Feeding saturated readings into the gain line. Thinking gain is a property of the chip, when it is truly a property of two external resistors."},
 quiz:[
  ["توصيلة عاكسة Rf = 100 kΩ وR1 = 10 kΩ ودخلها +0.50 V، خرجها؟",["−5.0 V","+5.0 V","−0.05 V"],0,"الخرج = −(100/10)×0.50 = −5.0 V."],
  ["كسب التوصيلة غير العاكسة بنفس المقاومتين؟",["−10","11","10"],1,"كسب غير العاكس = 1 + Rf/R1 = 1 + 10 = 11 موجبًا."],
  ["الأرض الافتراضية تعني أن عقدة الدخل العاكس؟",["موصولة بالأرض فعلًا","جهدها صفر ولا تسحب الشريحة منها تيارًا","جهدها يساوي التغذية"],1,"التغذية الراجعة تفرض جهدها صفرًا، وتيار الدخل يمر كله في مقاومة التغذية الراجعة."],
  ["Rf = 22 kΩ وR1 = 10 kΩ ودخل ‎+0.50 V. الخرج؟", ["‎-1.10 V", "‎+1.10 V", "‎-0.23 V"], 0, "Av = ‎-Rf/R1 = ‎-2.2، فالخرج = ‎-2.2×0.50 = ‎-1.10 V."],
  ["الأرض الافتراضية عند المدخل العاكس تعني؟", ["جهده صفر تقريبًا رغم عدم توصيله بالأرض مباشرة", "تياره صفر دائمًا", "جهده يساوي جهد التغذية"], 0, "التغذية الراجعة تبقي المدخل العاكس عند صفر فولت تقريبًا."]],
 quizEn:[
  ["An inverting connection with Rf = 100 kohm, R1 = 10 kohm and input +0.50 V gives output?",["−5.0 V","+5.0 V","−0.05 V"],0,"Output = −(100/10)×0.50 = −5.0 V."],
  ["Non-inverting gain with the same resistors?",["−10","11","10"],1,"Non-inverting gain = 1 + Rf/R1 = 1 + 10 = 11, positive."],
  ["Virtual earth means the inverting node?",["Is truly wired to ground","Sits at zero voltage and the chip draws no current from it","Sits at supply voltage"],1,"Feedback forces its voltage to zero, and all input current flows through the feedback resistor."],
  ["Rf = 22 kΩ, R1 = 10 kΩ, input +0.50 V. The output is?", ["−1.10 V", "+1.10 V", "−0.23 V"], 0, "Av = −Rf/R1 = −2.2, so Vout = −2.2×0.50 = −1.10 V."],
  ["The virtual earth at the inverting input means?", ["Its voltage stays near zero without a direct earth connection", "Its current is always zero", "Its voltage equals the supply"], 0, "Feedback holds the inverting input at about zero volts."]],
 choice:{q:"توصيلة عاكسة Rf = 220 kΩ وR1 = 22 kΩ ودخلها +0.50 V. خرجها؟",opts:["−5.0 V","+5.0 V","−10 V"],ans:0,
  ex:"الخرج = −(220/22)×0.50 = −5.0 V."},
 choiceEn:{q:"An inverting connection with Rf = 220 kohm, R1 = 22 kohm and input +0.50 V gives output?",opts:["−5.0 V","+5.0 V","−10 V"],ans:0,
  ex:"Output = −(220/22)×0.50 = −5.0 V."}
});
})();
