
"use strict";
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
var WK=window.ORB_WAVE_KIT;
window.__ORB101_EXPS=window.__ORB101_EXPS||[];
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
  ["إشارة السالب في كسب الباعث المشترك تعني؟",["كسبًا ضعيفًا","انعكاس طور الخرج 180 درجة عن الدخل","خطأ في القياس"],1,"زيادة جهد القاعدة تنقص جهد المجمع، فالخرج معكوس الطور."],
  ["كسب مرحلة 80 ودخل 10 mV. سعة الخرج؟", ["0.80 V", "0.08 V", "8.0 V"], 0, "Vout = Av×Vin = 80×0.010 = 0.80 V، وبطور معكوس."],
  ["قصّ الخرج عند كبر الدخل سببه؟", ["وصول الخرج لحد التغذية فلا يستطيع تجاوزه", "تلف الترانزستور", "انخفاض كسب التيار"], 0, "الخرج محصور بين حدي التغذية، فتُقصّ القمم وتُستبعد القراءة."]],
 quizEn:[
  ["A stage of gain 80 with 30 mV input gives output in the linear region?",["2.40 V phase-inverted","0.38 V","80 V"],0,"Output = 80×0.030 = 2.40 V, phase-inverted from input."],
  ["Why is a clipped output reading excluded from the gain line?",["Because it is large","Because it is no longer proportional to input, not of the linear gain law","Because the voltmeter cannot read it"],1,"Clipping breaks proportionality; including it bends the line and shrinks extracted gain."],
  ["The negative sign in common-emitter gain means?",["Weak gain","Output phase inverted 180 degrees from input","A measurement error"],1,"Raising base voltage lowers collector voltage, so output is phase-inverted."],
  ["A stage gain of 80 with 10 mV input gives an output amplitude of?", ["0.80 V", "0.08 V", "8.0 V"], 0, "Vout = Av×Vin = 80×0.010 = 0.80 V, inverted in phase."],
  ["Output clipping at large input happens because?", ["The output reaches the supply limit and cannot pass it", "The transistor is damaged", "Current gain falls"], 0, "The output is bounded by the supply rails, so peaks flatten and the reading is excluded."]],
 choice:{q:"مضخم كسبه 120 ودخله 100 mV وحد قصّه 9 V. خرجه؟",opts:["مقصوص عند نحو 9 V ومشوه","12 V نظيف","1.2 V"],ans:0,
  ex:"الكسب يطلب 120×0.100 = 12 V فوق حد التغذية، فيُقصّ الخرج عند نحو 9 V ويتشوه."},
 choiceEn:{q:"An amplifier of gain 120 with 100 mV input and 9 V clipping limit gives output?",opts:["Clipped near 9 V and distorted","A clean 12 V","1.2 V"],ans:0,
  ex:"Gain demands 120×0.100 = 12 V above the supply limit, so output clips near 9 V and distorts."}
});
})();
