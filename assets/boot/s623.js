
"use strict";
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
var WK=window.ORB_WAVE_KIT;
var EXPS=window.__ORB101_EXPS;

/* ================= 104: Single-stage transistor amplifier ================= */
EXPS.push({
 n:104,lab:"كهربية ومغناطيسية",lvl:1,spec:"electronics",bookTag:"Floyd · Amplifiers",
 titleAr:"مضخم الترانزستور أحادي المرحلة",
 titleEn:"Single-Stage Transistor Amplifier",
 goalAr:"تغذّي مرحلة مضخم باعث مشترك مخفية الكسب بإشارة دخل صغيرة تضبط سعتها على درجات متباعدة، وتقرأ سعة الخرج على الفولتميتر وتكتبها بنفسك. ترسم سعة الخرج مقابل سعة الدخل فيخرج ميل الخط بكسب الجهد، وتنتبه أن الخرج يتشبع ويُقصّ إذا كبر الدخل عن حد المرحلة فتُستبعد تلك القراءة بسببها المسمّى.",
 goalEn:"Feed a common-emitter amplifier stage of hidden gain with a small input signal whose amplitude you step over well-spread values, read the output amplitude on the voltmeter and type it yourself. Plot output amplitude against input amplitude so the slope gives the voltage gain, noting that the output saturates and clips if the input exceeds the stage limit, that reading excluded with its cause named.",
 topicsAr:["كسب الجهد في الباعث المشترك","الخطية والتشبع والقصّ","انعكاس الطور في المضخم","استخراج الكسب من ميل خط"],
 formula:"A_v = \\dfrac{V_{out}}{V_{in}} \\qquad V_{out} = A_v\\,V_{in}",
 settings:[5,10,15,20,30,40,60,80,100],setShort:"Vin",fmtX:function(x){return x+" mV";},
 setTitleAr:"سعة إشارة الدخل",setTitleEn:"Input signal amplitude",
 readTitle:"Output amplitude",readUnit:"V",readMin:0,readMax:12,res:0.01,scatter:0.004,
 samples:[
  {key:"a",gain:45,nameAr:"المرحلة أ",nameEn:"Stage A"},
  {key:"b",gain:80,nameAr:"المرحلة ب",nameEn:"Stage B"},
  {key:"c",gain:120,nameAr:"المرحلة ج",nameEn:"Stage C"}],
 trueRead:function(sm,x){return Math.min(9.0,sm.gain*x/1000);},
 cause:function(b,sm,st){return sm.gain*st.x/1000>8.5?"clip":null;},
 causeText:{clip:["خرج مشبع مقصوص عند حد التغذية","saturated output clipped at the supply limit"]},
 excludedText:{clip:["سجّلت القراءة لكنها مستبعدة من الاستخراج: الخرج مشبع مقصوص عند حد تغذية المرحلة، فلا يعود متناسبًا مع الدخل ولا ينتمي لخط الكسب. المطلوب: دخل أصغر داخل المنطقة الخطية.",
   "You recorded the reading but it is excluded from the extraction: the output is saturated and clipped at the stage supply limit, no longer proportional to the input and not belonging to the gain line. Required: a smaller input inside the linear region."]},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"سعة الدخل Vin (mV)",xEn:"Input amplitude Vin (mV)",
   yAr:"سعة الخرج Vout (V)",yEn:"Output amplitude Vout (V)",
   xMin:0,xMax:110,yMin:0,yMax:10,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : سعة الخرج ضد سعة الدخل",graphIntroEn:" : output amplitude against input amplitude",
 colsAr:["القياس","الدخل Vin (mV)","الخرج Vout (V)","الكسب الظاهر","الحالة",""],
 colsEn:["Run","Input Vin (mV)","Output Vout (V)","Apparent gain","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(2),(r.read*1000/r.x).toFixed(0)];},
 tableAr:"، وسعة الدخل من ضبطك وسعة الخرج من كتابتك أنت، والرسم الخرج ضد الدخل وميله كسب الجهد، والقراءات المقصوصة مستبعدة بسببها المسمّى.",
 tableEn:", the input amplitude from your setting and output amplitude typed by you, the graph of output against input whose slope is the voltage gain, clipped readings excluded with their cause named.",
 gateHintAr:"وزّع الدخل داخل المنطقة الخطية قبل حد القصّ حتى يستقيم الخط على مدى واسع.",
 gateHintEn:"Spread the input inside the linear region before the clipping limit so the line stands straight over a wide range.",
 ariaAr:"مساحة عمل المضخم: مولد إشارة صغيرة يغذّي مرحلة باعث مشترك مخفية الكسب، وأوسيلوسكوب يرسم الدخل والخرج المعكوس الطور، وفولتميتر يعرض سعة الخرج. شغّل الطاقة، واضبط سعة الدخل، واقرأ الخرج واكتبه بالكيباد.",
 ariaEn:"The amplifier workspace: a small-signal generator feeding a common-emitter stage of hidden gain, an oscilloscope drawing input and phase-inverted output, and a voltmeter showing output amplitude. Switch the power on, set the input amplitude, read the output and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط سعة الدخل، واقرأ سعة الخرج واكتبها بالكيباد عند ست سعات دخل مختلفة على الأقل داخل المنطقة الخطية، ولاحظ انعكاس طور الخرج وقصّه عند الدخل الكبير على الأوسيلوسكوب.",
 hintEn:"Switch the power on, set the input amplitude, read the output amplitude and type it on the keypad at six different input amplitudes at least inside the linear region, watching the output phase inversion and its clipping at large input on the oscilloscope.",
 keypadAr:"اقرأ سعة الخرج على الفولتميتر الرقمي لأقرب 0.01 V واكتبها بنفسك؛ تتسجل كما كتبتها.",
 keypadEn:"Read the output amplitude on the digital voltmeter to the nearest 0.01 V and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var raw=sm.gain*st.x/1000,clipped=raw>8.5;
   var ampOut=st.on?Math.min(1,Math.min(9,raw)/9):0;
   var s="";
   s+=H.box(p,44,96,170,120,"SIGNAL GEN","Vin = "+st.x+" mV");
   s+=WK.knob({p:p,cx:129,cy:168,r:30,angle:-120+st.x/100*240,label:"Vin STEP"});
   s+=H.wire(214,156,300,156);
   /* transistor symbol */
   s+='<g><circle cx="360" cy="156" r="52" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.6"/>'
     +'<line x1="300" y1="156" x2="344" y2="156" stroke="#9fb0bd" stroke-width="3"/>'
     +'<line x1="344" y1="120" x2="344" y2="192" stroke="#e8eef4" stroke-width="5"/>'
     +'<line x1="344" y1="132" x2="386" y2="106" stroke="#9fb0bd" stroke-width="3"/>'
     +'<line x1="344" y1="180" x2="386" y2="206" stroke="#9fb0bd" stroke-width="3"/>'
     +'<path d="M378 196 L392 210 L374 212 Z" fill="#5ef2c0"/>'
     +'<text x="360" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#c9d4de">'
     +L(sm.nameAr,sm.nameEn)+" · Av = ?</text></g>";
   s+=H.wire(386,106,386,70)+H.wire(386,70,470,70);
   s+='<text x="486" y="76" font-size="12" font-weight="800" fill="#f0b93e">Vout</text>';
   s+=disp(p,44,286,210,104,"VOLTMETER · Vout",st.on?st.read.toFixed(2):"— —","V · LC 0.01 V");
   s+=H.scope(p,286,262,300,150,"OSCILLOSCOPE · Vin / Vout",
     st.on?function(t){return 0.25*Math.sin(t*4*Math.PI);}:null,"#f0b93e",
     st.on?function(t){var v=-ampOut*Math.sin(t*4*Math.PI);
       return clipped?Math.max(-0.92,Math.min(0.92,v*1.25)):v;}:null,"#5ef2c0");
   s+='<text x="436" y="432" text-anchor="middle" font-size="12" font-weight="700" fill="'+(clipped&&st.on?"#e0655a":"#c9d4de")+'">'
     +(st.on?(clipped?L("الخرج مقصوص: تشبع","output clipped: saturation")
       :L("الخرج معكوس الطور 180°","output inverted 180°"))
       :L("الأوسيلوسكوب صامت","scope silent"))+'</text>';
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"Av",value:fit.slope*1000,unit:"",accepted:sm.gain};},
 xrows:function(fit,out,sm){return[
   ["ميل خط سعة الخرج ضد سعة الدخل","The slope of output amplitude against input amplitude",
    "slope = "+fit.slope.toFixed(4)+" V/mV"],
   ["مقطع الخط، ويقترب من الصفر في المنطقة الخطية","The intercept, near zero in the linear region",
    "intercept = "+fit.inter.toFixed(3)+" V"],
   ["التعويض: كسب الجهد من الميل بتوحيد الوحدات","Substituting: voltage gain from the slope with units unified",
    "Av = "+out.value.toFixed(1)]];},
 explainAr:function(out,err,sm){return "غذّيت "+sm.nameAr+" بإشارات دخل صغيرة متباعدة، وقرأت سعة الخرج وكتبتها بنفسك عند ست سعات مختلفة على الأقل داخل المنطقة الخطية. رسم الخرج ضد الدخل أعطى خطًا ميله كسب الجهد "+out.value.toFixed(1)+" ضد المقبول "+out.accepted+" بنسبة خطأ "+err.toFixed(2)+" بالمئة، والخرج معكوس الطور عن الدخل. الدرس: الكسب ثابت ما دامت المرحلة خطية، فإذا كبر الدخل تشبع الخرج وقُصّ عند حد التغذية.";},
 explainEn:function(out,err,sm){return "You fed "+sm.nameEn.toLowerCase()+" with well-spread small input signals, reading and typing the output amplitude yourself at six different amplitudes at least inside the linear region. Plotting output against input gave a line of slope the voltage gain "+out.value.toFixed(1)+" against the accepted "+out.accepted+", an error of "+err.toFixed(2)+" percent, the output phase-inverted from the input. The lesson: gain is constant while the stage stays linear; grow the input and the output saturates and clips at the supply limit.";},
 reportCols:{x:["الدخل Vin (mV)","Input Vin (mV)"],read:["الخرج Vout (V)","Output Vout (V)"]},
 instr:{
  aimAr:"استخراج كسب جهد مرحلة باعث مشترك مخفية الكسب من ميل خط سعة الخرج ضد سعة الدخل، مع تمييز منطقة التشبع والقصّ.",
  aimEn:"To extract the voltage gain of a common-emitter stage of hidden gain from the slope of output against input amplitude, distinguishing the saturation and clipping region.",
  ideaAr:"الترانزستور في الباعث المشترك يحوّل تغيرًا صغيرًا في جهد القاعدة إلى تغير كبير معكوس الطور في جهد المجمع، ونسبة التغيرين هي كسب الجهد. الخطية مشروطة: الخرج لا يستطيع تجاوز حد التغذية، فإذا طلب الدخل الكبير خرجًا فوق الحد قُصّت قمم الموجة وتشوهت.",
  ideaEn:"The common-emitter transistor turns a small base-voltage change into a large phase-inverted collector-voltage change, their ratio the voltage gain. Linearity is conditional: output cannot exceed the supply limit, so a large input demanding output above the limit clips the wave peaks and distorts them.",
  worksAr:"المولد يضبط سعة الدخل بالميللي فولت، والمرحلة مخفية الكسب وحد تشبعها عند خرج 9 V تقريبًا. عند كل دخل تقرأ سعة الخرج على الفولتميتر لأقرب 0.01 V وتكتبها، والأوسيلوسكوب يرسم الدخل والخرج والقصّ حيًا.",
  worksEn:"The generator sets input amplitude in millivolts, the stage gain hidden and its saturation limit near 9 V output. At each input you read output amplitude on the voltmeter to the nearest 0.01 V and type it, while the oscilloscope draws input, output and clipping live.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وسعة الدخل من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب الخرج كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, input amplitude from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the output as read.",
  stepsAr:["بدّل المرحلة من قائمة العينات في الدوك، وصفوف كل مرحلة محفوظة كما تركتها، وإكمال أي مرحلة واحدة يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يعمل المولد والفولتميتر والأوسيلوسكوب.",
   "اضبط سعة الدخل من الوسادات أو القائمة، ولاحظ على الأوسيلوسكوب خرجًا معكوس الطور أكبر من الدخل بكثير.",
   "اقرأ سعة الخرج واكتبها بالكيباد، وكرر عند ست سعات دخل مختلفة على الأقل داخل المنطقة الخطية؛ فالدخل المكرر مستبعد، والخرج المقصوص المشبع مستبعد، وكلاهما سببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: الخرج ضد الدخل وخط ميله كسب الجهد، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the stage from the dock sample popover; every stage keeps its own preserved rows, and completing any one stage is enough.",
   "Switch the power on by tapping its switch in the scene until generator, voltmeter and oscilloscope run.",
   "Set the input amplitude from the pads or the menu, and watch on the oscilloscope an output phase-inverted and far larger than the input.",
   "Read the output amplitude and type it on the keypad, repeating at six different input amplitudes at least inside the linear region; a repeated input is excluded, a clipped saturated output is excluded, both causes named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: output against input with a line of slope the voltage gain, then press the finish button."],
  extractAr:"من أرقامك أنت: خط أفضل مطابقة لخرجك ضد دخلك في المنطقة الخطية، ميله بتوحيد الوحدات هو كسب الجهد ومقطعه يقترب من الصفر، ويقارن الكسب بالمقبول لهذه المرحلة ونسبة الخطأ والتصحيح من 100. القراءات المقصوصة لا تدخل الخط لأنها ليست من قانون الكسب.",
  extractEn:"From your own numbers: the best-fit line of your output against input in the linear region, its slope with units unified the voltage gain and intercept near zero, the gain compared with the accepted value for this stage with percentage error and grading out of 100. Clipped readings never enter the line because they are not of the gain law.",
  watchAr:"أخطاء شائعة: إدخال قراءات القصّ في خط الكسب فينحني الميل ويصغر الكسب المستخرج. ونسيان انعكاس الطور 180 درجة في الباعث المشترك. وخلط كسب الجهد بكسب التيار β. وتجميع سعات الدخل صغيرة متقاربة فلا يثبت الميل.",
  watchEn:"Common mistakes: feeding clipped readings into the gain line so the slope bends and extracted gain shrinks. Forgetting the 180-degree phase inversion of the common emitter. Confusing voltage gain with current gain beta. Crowding small input amplitudes so the slope never settles."},
 prep:{
  methodAr:["شغّل الطاقة واضبط سعة الدخل الصغيرة.","اقرأ سعة الخرج واكتبها بالكيباد، ولاحظ انعكاس الطور والقصّ على الأوسيلوسكوب.","كرر عند ست سعات داخل المنطقة الخطية وارسم الخرج ضد الدخل واستخرج الكسب من الميل."],
  methodEn:["Switch the power on and set the small input amplitude.","Read the output amplitude and type it on the keypad, watching phase inversion and clipping on the oscilloscope.","Repeat at six amplitudes inside the linear region, plot output against input and extract the gain from the slope."],
  objAr:["فهم كسب الجهد في الباعث المشترك وانعكاس الطور.","تمييز المنطقة الخطية من التشبع والقصّ.","استخراج كسب من ميل خط."],
  objEn:["Understand common-emitter voltage gain and phase inversion.","Distinguish the linear region from saturation and clipping.","Extract a gain from a line's slope."],
  princAr:"في المنطقة الخطية سعة الخرج تساوي كسب الجهد في سعة الدخل مع انعكاس الطور، فرسم الخرج ضد الدخل خط من الأصل ميله الكسب، حتى يبلغ الخرج حد التغذية فيُقصّ.",
  princEn:"In the linear region output amplitude equals voltage gain times input amplitude with phase inversion, so output against input is a line through the origin of slope the gain, until output reaches the supply limit and clips.",
  predQAr:"لو كبرت إشارة دخل مضخم باعث مشترك أكثر من اللازم، الخرج؟",
  predQEn:"If a common-emitter amplifier input grows too large, the output?",
  predOptsAr:["يكبر بلا حد بنفس الكسب","يُقصّ عند حد التغذية ويتشوه","ينعكس طوره مرتين"],
  predOptsEn:["Grows without limit at the same gain","Clips at the supply limit and distorts","Inverts phase twice"],
  predVerdAr:["توقعك: يكبر بلا حد. التغذية تضع سقفًا صلبًا للخرج، فما فوقه يُقصّ ولا يكبر.",
   "توقعك: يُقصّ ويتشوه، وهو الصواب: قمم الموجة تصطدم بحد التغذية فتتسطح، وهذا هو التشبع.",
   "توقعك: ينعكس مرتين. الانعكاس واحد ثابت في الباعث المشترك؛ الذي يتغير مع الدخل الكبير هو القصّ لا الطور."],
  predVerdEn:["Your prediction: grows without limit. The supply sets a hard ceiling on output; above it clips, not grows.",
   "Your prediction: clips and distorts, and that is right: wave peaks hit the supply limit and flatten, which is saturation.",
   "Your prediction: inverts twice. Inversion is single and fixed in the common emitter; what changes at large input is clipping, not phase."],
  guideAr:"هدفك كسب جهد المرحلة من ميل رسم سعة الخرج ضد سعة الدخل داخل المنطقة الخطية، والقصّ مستبعد بسببه.",
  guideEn:"Your goal is the stage voltage gain from the slope of output against input amplitude inside the linear region, clipping excluded by its cause.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض للكسب.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for the gain."},
 theory:{
  sAr:"المضخم أحادي المرحلة هو لبنة كل إلكترونيات تناظرية: ترانزستور واحد في توصيلة الباعث المشترك يحوّل إشارة دخل بالميللي فولت إلى خرج بالفولت، معكوس الطور، بنسبة ثابتة هي كسب الجهد ما دامت الإشارة صغيرة. الكسب يأتي من مقاومة المجمع ومقاومة الباعث الداخلية، وحدّه العملي هو تغذية المرحلة: خرج يطلب تجاوزها يُقصّ ويتشوه. في هذه التجربة تستخرج كسب مرحلة مخفية من ميل خط الخرج ضد الدخل، وترى بعينك حدود الخطية على الأوسيلوسكوب.",
  sEn:"The single-stage amplifier is the brick of all analogue electronics: one transistor in common-emitter connection turns a millivolt input signal into a volt-level output, phase-inverted, at a fixed ratio, the voltage gain, while the signal stays small. Gain comes from collector resistance over the emitter's internal resistance, and its practical limit is the stage supply: output demanding beyond it clips and distorts. In this experiment you extract a hidden stage's gain from the slope of output against input, seeing linearity's limits with your own eyes on the oscilloscope.",
  fx:"A_v = \\dfrac{V_{out}}{V_{in}} \\approx -\\dfrac{R_C}{r_e} \\qquad V_{out} = A_v\\,V_{in}",
  fpAr:"كسب الجهد نسبة الخرج إلى الدخل وتقريبًا سالب مقاومة المجمع على مقاومة الباعث الداخلية، والإشارة السالبة انعكاس الطور",
  fpEn:"Voltage gain is output over input, approximately minus collector resistance over internal emitter resistance, the minus sign being phase inversion",
  dAr:"سعة الدخل بالميللي فولت من المولد، وسعة الخرج بالفولت تُقرأ على الفولتميتر لأقرب 0.01 V. الكسب عدد بلا وحدة، وإشارته السالبة تعني انعكاس الطور 180 درجة. حد التشبع في هذه المنصة عند خرج 9 V تقريبًا، وما فوق 8.5 V يُعد مقصوصًا مستبعدًا. مراحل العينات الثلاث كسبها مخفي، وإكمال أي مرحلة واحدة يحقق الهدف.",
  dEn:"Input amplitude is in millivolts from the generator; output amplitude in volts is read on the voltmeter to the nearest 0.01 V. Gain is dimensionless, its negative sign meaning 180-degree phase inversion. The saturation limit on this bench is near 9 V output, and above 8.5 V counts as clipped and excluded. The three sample stages hide their gain, and completing any one stage meets the goal.",
  derAr:"اشتقاق الكسب: تغير جهد القاعدة ΔVb يغير تيار المجمع بمقدار gmΔVb حيث gm موصلية الترانزستور التبادلية، فيتغير جهد المجمع بمقدار −gmΔVbRC لأن زيادة التيار تزيد هبوط مقاومة المجمع فينقص جهد المجمع، ومن هنا الانعكاس. النسبة Av = −gmRC وتقرب بـ −RC/re. ما دامت التغيرات صغيرة بقيت gm ثابتة فالعلاقة خطية، فإذا كبرت الإشارة اصطدم الخرج بحدي التغذية وقُصّ.",
  derEn:"Deriving gain: a base-voltage change ΔVb changes collector current by gmΔVb, gm being the transistor transconductance, so collector voltage changes by −gmΔVbRC because more current drops more across the collector resistor and collector voltage falls, hence inversion. The ratio Av = −gmRC, approximated by −RC/re. While changes stay small gm is constant and the relation linear; grow the signal and output hits the supply rails and clips.",
  expAr:"مثال محلول خطوة بخطوة: مرحلة كسبها 80. دخل 20 mV يعطي خرجًا 80×0.020 = 1.60 V معكوس الطور، ودخل 60 mV يعطي 4.80 V، ودخل 100 mV يطلب 8.00 V ما زال دون حد القصّ 8.5 V فيمر. أما مرحلة كسبها 120 فدخل 80 mV يطلب 9.60 V فوق الحد فيُقصّ الخرج عند نحو 9 V وتُستبعد القراءة، لأنها لم تعد من قانون الكسب الخطي.",
  expEn:"Worked example, step by step: a stage of gain 80. A 20 mV input gives output 80×0.020 = 1.60 V phase-inverted, 60 mV gives 4.80 V, and 100 mV demands 8.00 V still below the 8.5 V clipping limit so it passes. A stage of gain 120 with 80 mV input demands 9.60 V above the limit, so output clips near 9 V and the reading is excluded, no longer of the linear gain law.",
  aAr:"افتراضات النموذج وحدوده: إشارة صغيرة حول نقطة تشغيل ثابتة، وتردد متوسط لا تؤثر فيه مكثفات الربط ولا سعات الترانزستور الداخلية، وحمل خرج لا يحمّل المرحلة. عند الترددات العالية يهبط الكسب، وعند الإشارات الكبيرة يظهر التشوه التوافقي قبل القصّ الصريح. كسب المرحلة الواحدة محدود عمليًا بمئات، وما فوقه يحتاج مراحل متعاقبة.",
  aEn:"Assumptions and limits: small signal about a fixed operating point, midband frequency where coupling capacitors and transistor internal capacitances do not matter, and an output load not loading the stage. At high frequencies gain falls, and at large signals harmonic distortion appears before outright clipping. Single-stage gain is practically limited to hundreds; beyond needs cascaded stages.",
  mAr:"أخطاء شائعة: إدخال قراءات القصّ في خط الكسب. ونسيان انعكاس الطور. وخلط كسب الجهد Av بكسب التيار β فهما كميتان مختلفتان. والظن أن رفع الدخل دائمًا يرفع الخرج بنفس النسبة مهما كبر.",
  mEn:"Common mistakes: feeding clipped readings into the gain line. Forgetting phase inversion. Confusing voltage gain Av with current gain beta, two different quantities. Thinking raising input always raises output at the same ratio however large."},
 quiz:[
  ["مرحلة كسبها 80 ودخلها 30 mV، خرجها في المنطقة الخطية؟",["2.40 V معكوس الطور","0.38 V","80 V"],0,"الخرج = 80×0.030 = 2.40 V، ومعكوس الطور عن الدخل."],
  ["ليه تُستبعد قراءة الخرج المقصوص من خط الكسب؟",["لأنها كبيرة","لأنها لم تعد متناسبة مع الدخل فليست من قانون الكسب الخطي","لأن الفولتميتر لا يقرؤها"],1,"القصّ يكسر التناسب، وإدخاله يحني الخط ويصغّر الكسب المستخرج."],
  ["إشارة السالب في كسب الباعث المشترك تعني؟",["كسبًا ضعيفًا","انعكاس طور الخرج 180 درجة عن الدخل","خطأ في القياس"],1,"زيادة جهد القاعدة تنقص جهد المجمع، فالخرج معكوس الطور."]],
 quizEn:[
  ["A stage of gain 80 with 30 mV input gives output in the linear region?",["2.40 V phase-inverted","0.38 V","80 V"],0,"Output = 80×0.030 = 2.40 V, phase-inverted from input."],
  ["Why is a clipped output reading excluded from the gain line?",["Because it is large","Because it is no longer proportional to input, not of the linear gain law","Because the voltmeter cannot read it"],1,"Clipping breaks proportionality; including it bends the line and shrinks extracted gain."],
  ["The negative sign in common-emitter gain means?",["Weak gain","Output phase inverted 180 degrees from input","A measurement error"],1,"Raising base voltage lowers collector voltage, so output is phase-inverted."]],
 choice:{q:"مضخم كسبه 120 ودخله 100 mV وحد قصّه 9 V. خرجه؟",opts:["مقصوص عند نحو 9 V ومشوه","12 V نظيف","1.2 V"],ans:0,
  ex:"الكسب يطلب 120×0.100 = 12 V فوق حد التغذية، فيُقصّ الخرج عند نحو 9 V ويتشوه."},
 choiceEn:{q:"An amplifier of gain 120 with 100 mV input and 9 V clipping limit gives output?",opts:["Clipped near 9 V and distorted","A clean 12 V","1.2 V"],ans:0,
  ex:"Gain demands 120×0.100 = 12 V above the supply limit, so output clips near 9 V and distorts."}
});

/* ================= 105: Op-amp inverting and non-inverting ================= */
EXPS.push({
 n:105,lab:"كهربية ومغناطيسية",lvl:1,spec:"electronics",bookTag:"Floyd · Op-Amps",
 titleAr:"مضخم العمليات العاكس والأرض الافتراضية",
 titleEn:"Inverting Op-Amp and the Virtual Earth",
 goalAr:"توصّل مضخم عمليات بتوصيلة عاكسة دخلها المعلن +0.50 V ومقاومة دخلها مخفية، وتبدّل مقاومة التغذية الراجعة على قيم معلنة متباعدة وتقرأ جهد الخرج السالب وتكتبه بنفسك. ترسم جهد الخرج مقابل مقاومة التغذية الراجعة فيخرج ميل الخط بمقاومة الدخل المخفية، وتنتبه لتشبع الخرج عند حد التغذية.",
 goalEn:"Wire an op-amp in inverting connection with stated input +0.50 V and hidden input resistor, step the feedback resistor over well-spread stated values, read the negative output voltage and type it yourself. Plot output voltage against feedback resistance so the slope gives the hidden input resistance, noting output saturation at the supply limit.",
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
  ["الأرض الافتراضية تعني أن عقدة الدخل العاكس؟",["موصولة بالأرض فعلًا","جهدها صفر ولا تسحب الشريحة منها تيارًا","جهدها يساوي التغذية"],1,"التغذية الراجعة تفرض جهدها صفرًا، وتيار الدخل يمر كله في مقاومة التغذية الراجعة."]],
 quizEn:[
  ["An inverting connection with Rf = 100 kohm, R1 = 10 kohm and input +0.50 V gives output?",["−5.0 V","+5.0 V","−0.05 V"],0,"Output = −(100/10)×0.50 = −5.0 V."],
  ["Non-inverting gain with the same resistors?",["−10","11","10"],1,"Non-inverting gain = 1 + Rf/R1 = 1 + 10 = 11, positive."],
  ["Virtual earth means the inverting node?",["Is truly wired to ground","Sits at zero voltage and the chip draws no current from it","Sits at supply voltage"],1,"Feedback forces its voltage to zero, and all input current flows through the feedback resistor."]],
 choice:{q:"توصيلة عاكسة Rf = 220 kΩ وR1 = 22 kΩ ودخلها +0.50 V. خرجها؟",opts:["−5.0 V","+5.0 V","−10 V"],ans:0,
  ex:"الخرج = −(220/22)×0.50 = −5.0 V."},
 choiceEn:{q:"An inverting connection with Rf = 220 kohm, R1 = 22 kohm and input +0.50 V gives output?",opts:["−5.0 V","+5.0 V","−10 V"],ans:0,
  ex:"Output = −(220/22)×0.50 = −5.0 V."}
});

/* ================= 106: Logic gates and truth tables ================= */
(function(){
var GATES=["AND","OR","NAND","NOR","XOR"];
function gateOut(g,a,b){
  if(g==="AND")return a&b; if(g==="OR")return a|b;
  if(g==="NAND")return 1-(a&b); if(g==="NOR")return 1-(a|b);
  return a^b;
}
EXPS.push({
 n:106,lab:"كهربية ومغناطيسية",lvl:0,spec:"electronics",bookTag:"Floyd · Digital",
 titleAr:"بوابات منطقية وجداول حقيقة",
 titleEn:"Logic Gates and Truth Tables",
 goalAr:"أمامك صندوق بوابة مخفية النوع على تغذية معلنة 5 V: تضبط مفتاحي الدخل A وB على التركيبات الأربع كلها، وتقرأ خرج المصباح وتكتبه بنفسك 0 أو 1 في كل تركيبة، ثم تبني جدول الحقيقة كاملًا وتعرّف البوابة من بصمة جدولها وتتحقق من تعريفك.",
 goalEn:"Before you is a gate box of hidden type on a stated 5 V supply: set input switches A and B through all four combinations, read the lamp output and type it yourself as 0 or 1 for each combination, then build the complete truth table and identify the gate from its table fingerprint and verify your identification.",
 topicsAr:["جدول الحقيقة للبوابات الخمس","AND وOR وXOR ونفياهما","تعريف بوابة مخفية من بصمتها","المستويان المنطقيان 0 و1"],
 formula:"Y = f(A,B) \\qquad A,B,Y \\in \\{0,1\\}",
 settings:[0,1,2,3],setShort:"AB",need:4,
 fmtX:function(x){return "A="+(x>>1)+" B="+(x&1);},
 setTitleAr:"تركيبة الدخلين A وB",setTitleEn:"Input combination A and B",
 readTitle:"Lamp output Y",readUnit:"",readMin:0,readMax:1,res:1,scatter:0,
 samples:[
  {key:"a",gate:"XOR",nameAr:"الصندوق أ",nameEn:"Box A"},
  {key:"b",gate:"NAND",nameAr:"الصندوق ب",nameEn:"Box B"},
  {key:"c",gate:"NOR",nameAr:"الصندوق ج",nameEn:"Box C"}],
 trueRead:function(sm,x){return gateOut(sm.gate,x>>1,x&1);},
 cause:function(b,sm,st,typed){return typed!==gateOut(sm.gate,st.x>>1,st.x&1)?"misread":null;},
 causeText:{misread:["خرج مكتوب لا يطابق المصباح","typed output does not match the lamp"]},
 excludedText:{misread:["سجّلت القراءة لكنها مستبعدة من جدول الحقيقة: الخرج الذي كتبته لا يطابق حالة المصباح عند هذه التركيبة. المطلوب: انظر إلى المصباح، مضيء يعني 1 ومطفأ يعني 0، واكتب ما تراه.",
   "You recorded the reading but it is excluded from the truth table: the output you typed does not match the lamp state at this combination. Required: look at the lamp, lit means 1 and dark means 0, and type what you see."]},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"تركيبة الدخل AB (0 إلى 3)",xEn:"Input combination AB (0 to 3)",
   yAr:"الخرج Y",yEn:"Output Y",
   xMin:0,xMax:3,yMin:0,yMax:1,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : بصمة جدول الحقيقة",graphIntroEn:" : the truth-table fingerprint",
 colsAr:["القياس","A","B","الخرج Y","الحالة",""],
 colsEn:["Run","A","B","Output Y","Status",""],
 rowCells:function(r,i){return[i+1,r.x>>1,r.x&1,r.read];},
 tableAr:"، وتركيبة الدخلين من ضبطك والخرج من كتابتك أنت كما رأيته على المصباح، والرسم بصمة جدول الحقيقة التي تعرّف البوابة.",
 tableEn:", the input combination from your setting and the output typed by you as seen on the lamp, the graph being the truth-table fingerprint that identifies the gate.",
 gateHintAr:"جرّب التركيبات الأربع كلها: 00 و01 و10 و11، فبصمة البوابة لا تكتمل إلا بها جميعًا، ثم عرّف البوابة من القائمة الجانبية.",
 gateHintEn:"Try all four combinations: 00, 01, 10 and 11, for the gate fingerprint completes only with them all, then identify the gate from the side menu.",
 ariaAr:"مساحة عمل البوابات: صندوق بوابة مخفية النوع بمفتاحي دخل A وB ومصباح خرج على تغذية معلنة 5 فولت. شغّل الطاقة، واضبط التركيبة، واقرأ المصباح واكتب خرجه 0 أو 1 بالكيباد.",
 ariaEn:"The gates workspace: a gate box of hidden type with input switches A and B and an output lamp on a stated 5 V supply. Switch the power on, set the combination, read the lamp and type its output as 0 or 1 on the keypad.",
 hintAr:"شغّل الطاقة، واضبط مفتاحي A وB على كل تركيبة من الأربع، واقرأ المصباح واكتب خرجه 0 أو 1 بالكيباد، ثم عرّف البوابة من القائمة الجانبية.",
 hintEn:"Switch the power on, set switches A and B through each of the four combinations, read the lamp and type its output as 0 or 1 on the keypad, then identify the gate from the side menu.",
 keypadAr:"انظر إلى مصباح الخرج: مضيء اكتب 1 ومطفأ اكتب 0، بنفسك كما تراه؛ يتسجل كما كتبته.",
 keypadEn:"Look at the output lamp: lit type 1, dark type 0, yourself as you see it; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var a=st.x>>1,bb=st.x&1,out=st.on?gateOut(sm.gate,a,bb):0;
   function sw(x,label,val){
     return '<g><rect x="'+x+'" y="150" width="86" height="104" rx="10" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.4"/>'
     +'<text x="'+(x+43)+'" y="176" text-anchor="middle" font-size="16" font-weight="800" fill="#e8eef4">'+label+'</text>'
     +'<rect x="'+(x+23)+'" y="188" width="40" height="52" rx="7" fill="#0b0e11"/>'
     +'<rect x="'+(x+27)+'" y="'+(val?192:212)+'" width="32" height="24" rx="5" fill="'+(val?"#2dd4a7":"#59636e")+'"/>'
     +'<text x="'+(x+43)+'" y="'+(val?208:228)+'" text-anchor="middle" font-size="14" font-weight="800" fill="#0b0e11">'+val+'</text></g>';
   }
   var s="";
   s+=sw(52,"A",a)+sw(164,"B",bb);
   s+=H.wire(138,202,300,182)+H.wire(250,202,300,222);
   s+=H.chip(p,316,128,150,150,"? ? ?");
   s+='<text x="391" y="306" text-anchor="middle" font-size="12" font-weight="700" fill="#c9d4de">'
     +L(sm.nameAr,sm.nameEn)+" · 5 V</text>";
   s+=H.wire(466,203,532,203);
   s+=H.led(566,203,!!out,"#ffcf5e");
   s+='<text x="566" y="248" text-anchor="middle" font-size="13" font-weight="800" fill="#e8eef4">Y = '+(st.on?out:"—")+'</text>';
   s+='<text x="360" y="356" text-anchor="middle" font-size="13" font-weight="700" fill="#c9d4de">'
     +(st.on?("A="+a+" · B="+bb+" · "+L("المصباح ","lamp ")+(out?L("مضيء","lit"):L("مطفأ","dark")))
       :L("المنصة مطفأة: لا خرج يُقرأ","bench off: no output to read"))+'</text>';
   s+=psuBox(p,st.on);
   return s;
 },
 extractCustom:function(rows,sm,counted,excluded,pts,gates){
   var id=sm.idChoice||null;
   if(counted.length<4||gates.distinct<4||!id)
     return{ok:false,pts:pts,excluded:excluded,gates:gates};
   var right=id===sm.gate;
   var table=[0,1,2,3].map(function(c){
     return "A="+(c>>1)+" B="+(c&1)+" → Y="+gateOut(sm.gate,c>>1,c&1);}).join(" · ");
   return{ok:true,pts:pts,excluded:excluded,gates:gates,fit:null,
     result:{sym:"gate",value:GATES.indexOf(id),unit:"",accepted:GATES.indexOf(sm.gate),
       errPct:right?0:25},
     xrows:[
       ["جدول الحقيقة الكامل من قراءاتك الأربع","The complete truth table from your four readings",table],
       ["تعريفك للبوابة من بصمة جدولها","Your identification of the gate from its table fingerprint",id],
       ["البوابة الحقيقية في الصندوق","The true gate in the box",sm.gate+(right?" ✓":" ✗")]],
     explainAr:"جرّبت التركيبات الأربع كلها على "+sm.nameAr+" وكتبت خرج المصباح بنفسك في كل تركيبة، فاكتمل جدول الحقيقة: "+table+". عرّفت البوابة بأنها "+id+" والحقيقية "+sm.gate+(right?"، تعريف صحيح من بصمة الجدول وحدها.":"، فالتعريف غير مطابق؛ قارن جدولك بجداول البوابات الخمس صفًا صفًا لترى أين اختلف.")+" الدرس: لكل بوابة بصمة جدول لا تشاركها فيها أخرى، وأربع قراءات صادقة تكفي لتعريف أي بوابة من مدخلين.",
     explainEn:"You tried all four combinations on "+sm.nameEn.toLowerCase()+" and typed the lamp output yourself at each, completing the truth table: "+table+". You identified the gate as "+id+" and the true gate is "+sm.gate+(right?", a correct identification from the table fingerprint alone.":", so the identification does not match; compare your table with the five gates' tables row by row to see where it differed.")+" The lesson: every gate has a table fingerprint no other shares, and four honest readings suffice to identify any two-input gate."};
 },
 menuExtra:function(b,sm,st,api){
   return[{title:L("عرّف البوابة من جدولك","Identify the gate from your table"),
     options:GATES.map(function(g){return{label:g,
       sub:sm.idChoice===g?L("تعريفك الحالي","Your current identification")
         :L("اختر بعد إكمال التركيبات الأربع","Choose after completing all four combinations"),
       on:sm.idChoice===g};}),
     pick:function(i){sm.idChoice=GATES[i];api.paintAll();api.snd("tap");
       api.hint(L("عرّفت البوابة بأنها "+GATES[i]+" من بصمة جدول الحقيقة الذي بنيته. أكمل التركيبات الأربع ثم افتح لوحة الرسم والاستخراج للإنهاء.",
         "You identified the gate as "+GATES[i]+" from the truth-table fingerprint you built. Complete all four combinations, then open the graph and extraction panel to finish."));}}];
 },
 reportCols:{x:["تركيبة AB","Combination AB"],read:["الخرج Y","Output Y"]},
 instr:{
  aimAr:"بناء جدول حقيقة كامل لبوابة مخفية النوع من أربع قراءات مصباح تكتبها بنفسك، وتعريف البوابة من بصمة جدولها.",
  aimEn:"To build the complete truth table of a gate of hidden type from four lamp readings you type yourself, and identify the gate from its table fingerprint.",
  ideaAr:"البوابة المنطقية دالة في مدخلين لا تأخذ إلا قيمتين: 0 و1. أربع تركيبات فقط ممكنة، فجدول الحقيقة الكامل بصمة فريدة لكل بوابة: AND لا تضيء إلا عند 11، وOR تطفأ فقط عند 00، وXOR تضيء عند اختلاف الدخلين، وNAND وNOR نفياهما.",
  ideaEn:"A logic gate is a function of two inputs taking only two values: 0 and 1. Only four combinations exist, so the complete truth table is a unique fingerprint for each gate: AND lights only at 11, OR darkens only at 00, XOR lights when inputs differ, and NAND and NOR are their negations.",
  worksAr:"الصندوق مخفي النوع على تغذية معلنة 5 V، ومفتاحا الدخل A وB ومصباح الخرج Y. عند كل تركيبة تقرأ المصباح وتكتب خرجه 0 أو 1 بنفسك، والمنصة تبني جدولك وترسم بصمته، ثم تعرّف البوابة من القائمة الجانبية.",
  worksEn:"The box is of hidden type on a stated 5 V supply, with input switches A and B and output lamp Y. At each combination you read the lamp and type its output as 0 or 1 yourself; the bench builds your table and draws its fingerprint, then you identify the gate from the side menu.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وتركيبة الدخلين من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب الخرج كما رأيته، والتعريف من القائمة الجانبية.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, the input combination from the + and − pads, by dragging the scene, or from the side menu, recording opens the keypad to type the output as seen, and identification is from the side menu.",
  stepsAr:["بدّل الصندوق من قائمة العينات في الدوك، وصفوف كل صندوق محفوظة كما تركتها، وإكمال أي صندوق واحد يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يعمل المصباح مع المفاتيح.",
   "اضبط تركيبة الدخلين A وB من الوسادات أو القائمة، وانظر إلى مصباح الخرج.",
   "اكتب الخرج بالكيباد كما رأيته، مضيء 1 ومطفأ 0، وكرر للتركيبات الأربع كلها 00 و01 و10 و11؛ فالتركيبة المكررة مستبعدة، والخرج غير المطابق للمصباح مستبعد، وكلاهما سببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "عرّف البوابة من القائمة الجانبية بمقارنة جدولك ببصمات البوابات الخمس، ثم افتح لوحة الرسم والاستخراج واضغط زر الإنهاء."],
  stepsEn:["Switch the box from the dock sample popover; every box keeps its own preserved rows, and completing any one box is enough.",
   "Switch the power on by tapping its switch in the scene until the lamp answers the switches.",
   "Set the input combination A and B from the pads or the menu, and look at the output lamp.",
   "Type the output on the keypad as seen, lit 1 and dark 0, repeating for all four combinations 00, 01, 10 and 11; a repeated combination is excluded, an output not matching the lamp is excluded, both causes named, and recording with the power off is refused with its cause named.",
   "Identify the gate from the side menu by comparing your table with the five gates' fingerprints, then open the graph and extraction panel and press the finish button."],
  extractAr:"من قراءاتك أنت: جدول الحقيقة الكامل بأربع تركيبات، وبصمته مرسومة نقطة لكل تركيبة، وتعريفك للبوابة يقارن بالحقيقية في الصندوق، والتصحيح من 100 على صحة التعريف بعد جدول كامل صادق.",
  extractEn:"From your own readings: the complete truth table of four combinations, its fingerprint drawn a point per combination, and your gate identification compared with the true gate in the box, grading out of 100 on correct identification after a complete honest table.",
  watchAr:"أخطاء شائعة: الحكم على البوابة من تركيبتين وتخمين الباقي، فبوابات كثيرة تتفق في صفوف وتختلف في صف واحد حاسم. وخلط NAND بـAND المنفية المداخل. وكتابة الخرج من التوقع لا من المصباح. ونسيان تركيبة 00 وهي التي تفضح NOR وNAND.",
  watchEn:"Common mistakes: judging the gate from two combinations and guessing the rest; many gates agree on rows and differ on one decisive row. Confusing NAND with AND of negated inputs. Typing output from expectation, not from the lamp. Forgetting the 00 combination, the one that exposes NOR and NAND."},
 prep:{
  methodAr:["شغّل الطاقة واضبط تركيبة الدخلين A وB.","اقرأ المصباح واكتب خرجه 0 أو 1 بالكيباد كما رأيته.","كرر للتركيبات الأربع وعرّف البوابة من بصمة جدولها."],
  methodEn:["Switch the power on and set the input combination A and B.","Read the lamp and type its output as 0 or 1 on the keypad as seen.","Repeat for all four combinations and identify the gate from its table fingerprint."],
  objAr:["بناء جدول حقيقة كامل من قياس مباشر.","تمييز بصمات AND وOR وXOR وNAND وNOR.","تعريف مكون مخفي من سلوكه وحده."],
  objEn:["Build a complete truth table from direct measurement.","Distinguish the fingerprints of AND, OR, XOR, NAND and NOR.","Identify a hidden component from its behaviour alone."],
  princAr:"لبوابة من مدخلين أربع تركيبات فقط، وجدول حقيقتها الكامل بصمة فريدة لا تشاركها فيها بوابة أخرى من الخمس.",
  princEn:"A two-input gate has only four combinations, and its complete truth table is a unique fingerprint no other of the five gates shares.",
  predQAr:"بوابة خرجها 1 عند تركيبتي 01 و10 فقط، وصفر عند 00 و11. هي؟",
  predQEn:"A gate whose output is 1 only at combinations 01 and 10, zero at 00 and 11, is?",
  predOptsAr:["AND","XOR","NOR"],
  predOptsEn:["AND","XOR","NOR"],
  predVerdAr:["توقعك: AND. بوابة AND لا تضيء إلا عند 11 وحدها، فجدولك ليس جدولها.",
   "توقعك: XOR، وهو الصواب: تضيء عند اختلاف الدخلين فقط وتطفأ عند اتفاقهما.",
   "توقعك: NOR. بوابة NOR تضيء عند 00 وحدها وتطفأ فيما عداها، عكس جدولك."],
  predVerdEn:["Your prediction: AND. AND lights only at 11 alone, so your table is not its table.",
   "Your prediction: XOR, and that is right: it lights only when inputs differ and darkens when they agree.",
   "Your prediction: NOR. NOR lights at 00 alone and darkens elsewhere, the opposite of your table."],
  guideAr:"هدفك جدول الحقيقة الكامل بأربع تركيبات ثم تعريف البوابة المخفية من بصمته.",
  guideEn:"Your goal is the complete truth table of four combinations, then identifying the hidden gate from its fingerprint.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى بصمة جدولك وتعريفك مقارنة بالبوابة الحقيقية.",
  guideExEn:"Open the graph and extraction panel to see your table fingerprint and your identification against the true gate."},
 theory:{
  sAr:"كل الحوسبة الرقمية مبنية على سؤال واحد: هل الإشارة 0 أم 1؟ البوابة المنطقية دالة في مدخلين لا تعرف إلا هاتين القيمتين، ولها أربع تركيبات دخل فقط، فجدول حقيقتها الكامل أربع قراءات تصنع بصمة فريدة لا تشاركها فيها بوابة أخرى. AND تشترط اتفاق الدخلين على 1، وOR تكتفي بواحد منهما، وXOR تكافئ الاختلاف، وNAND وNOR نفيا الأوليين وهما لبنتا بناء كل دائرة رقمية. في هذه التجربة تعرّف بوابة مخفية من سلوكها وحده كما يفعل مهندس يفحص شريحة مجهولة.",
  sEn:"All digital computing is built on one question: is the signal 0 or 1? A logic gate is a function of two inputs knowing only these two values, with only four input combinations, so its complete truth table is four readings making a unique fingerprint no other gate shares. AND demands both inputs 1, OR is satisfied with either, XOR rewards difference, and NAND and NOR negate the first two and are the building bricks of every digital circuit. In this experiment you identify a hidden gate from its behaviour alone, as an engineer probing an unknown chip.",
  fx:"Y_{AND}=A\\cdot B \\qquad Y_{OR}=A+B \\qquad Y_{XOR}=A\\oplus B \\qquad Y_{NAND}=\\overline{A\\cdot B} \\qquad Y_{NOR}=\\overline{A+B}",
  fpAr:"خرج AND حاصل ضرب الدخلين منطقيًا، وOR مجموعهما، وXOR اختلافهما، وNAND وNOR نفيا AND وOR",
  fpEn:"AND output is the logical product of inputs, OR their sum, XOR their difference, and NAND and NOR negate AND and OR",
  dAr:"الدخلان A وB والخرج Y مستويات منطقية 0 أو 1 على تغذية معلنة 5 V، والمصباح مضيء يعني 1 ومطفأ يعني 0. التركيبات الأربع هي 00 و01 و10 و11 بهذا الترتيب. صناديق العينات الثلاثة نوع بوابتها مخفي حتى الاستخراج، وإكمال أي صندوق واحد يحقق الهدف. التعريف الصحيح بعد جدول كامل هو الدرجة الكاملة.",
  dEn:"Inputs A and B and output Y are logic levels 0 or 1 on a stated 5 V supply; lamp lit means 1 and dark means 0. The four combinations are 00, 01, 10 and 11 in that order. The three sample boxes hide their gate type until extraction, and completing any one box meets the goal. Correct identification after a complete table is full marks.",
  derAr:"اشتقاق البصمات: AND تضيء عند 11 فقط فجدولها 0,0,0,1. وOR تطفأ عند 00 فقط فجدولها 0,1,1,1. وXOR تضيء عند الاختلاف فجدولها 0,1,1,0. ونفي كل خرج يعطي NAND بجدول 1,1,1,0 وNOR بجدول 1,0,0,0. لا جدولان متماثلان بين الخمسة، وأقربها اختلافًا يفترق في صف واحد على الأقل، لذلك لا يكفي اختبار ناقص: صف واحد غير مقاس قد يكون هو الفاصل بين بوابتين مرشحتين.",
  derEn:"Deriving the fingerprints: AND lights only at 11, table 0,0,0,1. OR darkens only at 00, table 0,1,1,1. XOR lights on difference, table 0,1,1,0. Negating each output gives NAND with table 1,1,1,0 and NOR with 1,0,0,0. No two of the five tables match, and the closest differ in at least one row, so an incomplete test never suffices: one unmeasured row may be the very separator between two candidate gates.",
  expAr:"مثال محلول خطوة بخطوة: صندوق قرأت مصباحه فوجدت 00 تعطي 1، و01 تعطي 1، و10 تعطي 1، و11 تعطي 0. الجدول 1,1,1,0 هو نفي جدول AND صفًا صفًا، فالبوابة NAND. لو توقفت عند ثلاث تركيبات أولى لبقي احتمال أنها بوابة ثابتة الخرج 1، والتركيبة الرابعة 11 هي التي حسمت. هكذا يعمل التعريف بالبصمة: كل صف يقصي مرشحين حتى يبقى واحد.",
  expEn:"Worked example, step by step: a box whose lamp you read as 00 giving 1, 01 giving 1, 10 giving 1, and 11 giving 0. The table 1,1,1,0 is the negation of AND's table row by row, so the gate is NAND. Stopping at the first three combinations would leave open a constant-1 output; the fourth combination 11 decided it. So fingerprint identification works: each row eliminates candidates until one remains.",
  aAr:"افتراضات النموذج وحدوده: مستويات منطقية مثالية نظيفة بلا منطقة محظورة بين 0 و1، وبوابة واحدة من الخمس بلا ذاكرة ولا تأخير انتشار يظهر في القياس الساكن. الدوائر الحقيقية لها عتبات جهد وهوامش ضوضاء وتأخيرات نانوثانية، والبوابات المتعاقبة تبني الجامعات والعدادات والذواكر. جدول الحقيقة يصف السلوك الساكن فقط، لا التوقيت.",
  aEn:"Assumptions and limits: ideal clean logic levels with no forbidden zone between 0 and 1, and one gate of the five with no memory and no propagation delay showing in static measurement. Real circuits have voltage thresholds, noise margins and nanosecond delays, and cascaded gates build adders, counters and memories. The truth table describes static behaviour only, not timing.",
  mAr:"أخطاء شائعة: الحكم من تركيبتين وتخمين الباقي. وخلط NAND ببوابة AND مدخلاها منفيان، وجدولاهما مختلفان. وكتابة الخرج المتوقع بدل المقروء على المصباح. ونسيان أن XOR تطفأ عند اتفاق الدخلين على 1 كما تطفأ عند اتفاقهما على 0.",
  mEn:"Common mistakes: judging from two combinations and guessing the rest. Confusing NAND with AND of negated inputs; their tables differ. Typing expected output instead of lamp-read output. Forgetting XOR darkens when inputs agree at 1 just as when they agree at 0."},
 quiz:[
  ["بوابة جدولها 0,1,1,1 بالترتيب 00,01,10,11 هي؟",["OR","AND","XOR"],0,"OR تطفأ عند 00 فقط وتضيء فيما عداها."],
  ["خرج NAND عند الدخلين 1 و1؟",["1","0","غير معرف"],1,"NAND نفي AND، وAND عند 11 تعطي 1 فنفيها 0."],
  ["ليه لازم التركيبات الأربع كلها لتعريف بوابة مخفية؟",["لأن المصباح يحتاج تسخينًا","لأن بوابات تتفق في صفوف وتختلف في صف واحد حاسم","لأن التغذية تنقص"],1,"صف واحد غير مقاس قد يكون الفاصل بين بوابتين مرشحتين."]],
 quizEn:[
  ["A gate with table 0,1,1,1 in order 00,01,10,11 is?",["OR","AND","XOR"],0,"OR darkens only at 00 and lights elsewhere."],
  ["NAND output with inputs 1 and 1?",["1","0","Undefined"],1,"NAND negates AND, and AND at 11 gives 1, so its negation is 0."],
  ["Why are all four combinations needed to identify a hidden gate?",["The lamp needs warming up","Gates agree on rows and differ on one decisive row","The supply runs down"],1,"One unmeasured row may be the separator between two candidate gates."]],
 choice:{q:"بوابة خرجها 1 عند 00 فقط وصفر فيما عداها. هي؟",opts:["NOR","NAND","XOR"],ans:0,
  ex:"NOR نفي OR: تضيء فقط حين يكون الدخلان صفرين، جدولها 1,0,0,0."},
 choiceEn:{q:"A gate whose output is 1 only at 00 and zero elsewhere is?",opts:["NOR","NAND","XOR"],ans:0,
  ex:"NOR negates OR: it lights only when both inputs are zero, table 1,0,0,0."}
});
})();
})();
