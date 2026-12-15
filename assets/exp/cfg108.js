
"use strict";
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
var WK=window.ORB_WAVE_KIT;
window.__ORB101_EXPS=window.__ORB101_EXPS||[];
var EXPS=window.__ORB101_EXPS;

/* ================= 107: Counters and flip-flops ================= */
EXPS.push({
 n:108,lab:"أساسيات إضافية",lvl:1,spec:"electronics",bookTag:"Arduino · Robotics",
 titleAr:"محرك خطوي وتحكم بالموضع",
 titleEn:"Stepper Motor and Position Control",
 goalAr:"تأمر محركًا خطويًا مخفي زاوية الخطوة بعدد نبضات تضبطه على درجات متباعدة، وتقرأ زاوية عموده على شاشة مشفر الزاوية، ومؤشره يقف على منقلة مدرجة، وتكتبها بنفسك. ترسم الزاوية مقابل عدد النبضات فيخرج ميل الخط بزاوية الخطوة الواحدة، وهي بصمة المحرك التي يُبنى عليها كل تحكم بالموضع.",
 goalEn:"Command a stepper motor of hidden step angle with a pulse count you step over well-spread values, read its shaft angle on the angle encoder display, its pointer over a graduated protractor, and type it yourself. Plot angle against pulse count so the slope gives the single step angle, the motor fingerprint on which all position control is built.",
 topicsAr:["زاوية خطوة المحرك الخطوي","التحكم بالموضع بعدّ النبضات","الخطوات لكل دورة كاملة","استخراج زاوية خطوة من ميل خط"],
 formula:"\\theta = N\\,\\theta_{step} \\qquad \\text{steps/rev} = \\dfrac{360^\\circ}{\\theta_{step}}",
 settings:[10,20,30,40,50,60,70,80,90],setShort:"N",fmtX:function(x){return x+" pulses";},
 setTitleAr:"عدد نبضات الأمر",setTitleEn:"Commanded pulse count",
 readTitle:"Shaft angle",readUnit:"°",readMin:0,readMax:360,res:0.1,scatterAbs:0.25,
 samples:[
  {key:"a",step:1.8,nameAr:"المحرك أ",nameEn:"Motor A"},
  {key:"b",step:0.9,nameAr:"المحرك ب",nameEn:"Motor B"},
  {key:"c",step:3.6,nameAr:"المحرك ج",nameEn:"Motor C"}],
 trueRead:function(sm,x){return sm.step*x;},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"عدد النبضات N",xEn:"Pulse count N",
   yAr:"زاوية العمود θ (°)",yEn:"Shaft angle theta (degrees)",
   xMin:0,xMax:100,yMin:0,yMax:340,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : زاوية العمود ضد عدد النبضات",graphIntroEn:" : shaft angle against pulse count",
 colsAr:["القياس","النبضات N","الزاوية θ (°)","الزاوية لكل نبضة","الحالة",""],
 colsEn:["Run","Pulses N","Angle theta (degrees)","Angle per pulse","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(1),(r.read/r.x).toFixed(2)];},
 tableAr:"، وعدد النبضات من أمرك والزاوية من كتابتك أنت كما قرأتها على شاشة المشفر، والرسم الزاوية ضد النبضات وميله زاوية الخطوة.",
 tableEn:", the pulse count from your command and the angle typed by you as read on the angle encoder, the graph of angle against pulses whose slope is the step angle.",
 gateHintAr:"وزّع أعداد النبضات من 10 إلى 90 حتى تتسع الزاوية ويظهر ميل الخط بوضوح.",
 gateHintEn:"Spread pulse counts from 10 to 90 so the angle widens and the line's slope shows clearly.",
 ariaAr:"مساحة عمل المحرك الخطوي: محرك مخفي زاوية الخطوة عموده يحمل مؤشرًا على منقلة مدرجة بالدرجات، وشاشة مشفر زاوية ولوحة تحكم تأمر بعدد النبضات. شغّل الطاقة، واضبط عدد النبضات، واقرأ الزاوية على شاشة المشفر واكتبها بالكيباد.",
 ariaEn:"The stepper workspace: a motor of hidden step angle whose shaft carries a pointer over a protractor graduated in degrees, an angle encoder display, and a controller commanding the pulse count. Switch the power on, set the pulse count, read the angle on the encoder display and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط عدد نبضات الأمر، واقرأ زاوية العمود على شاشة المشفر واكتبها بالكيباد عند ستة أعداد نبضات مختلفة على الأقل.",
 hintEn:"Switch the power on, set the commanded pulse count, read the shaft angle on the encoder display and type it on the keypad at six different pulse counts at least.",
 keypadAr:"اقرأ زاوية العمود على شاشة مشفر الزاوية لأقرب 0.1 درجة واكتبها بنفسك؛ تتسجل كما كتبتها.",
 keypadEn:"Read the shaft angle on the angle encoder display to the nearest 0.1 degree and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var cx=360,cy=230,R=150;
   var ang=st.on?(st.read||0):0;
   var ticks="";
   for(var d=0;d<360;d+=10){
     var t=(d-90)*Math.PI/180,big=d%30===0;
     ticks+='<line x1="'+(cx+Math.cos(t)*(R-(big?20:11))).toFixed(1)+'" y1="'+(cy+Math.sin(t)*(R-(big?20:11))).toFixed(1)
       +'" x2="'+(cx+Math.cos(t)*R).toFixed(1)+'" y2="'+(cy+Math.sin(t)*R).toFixed(1)
       +'" stroke="#9fb0bd" stroke-width="'+(big?2.4:1.2)+'"/>';
     if(big)ticks+='<text x="'+(cx+Math.cos(t)*(R-36)).toFixed(1)+'" y="'+(cy+Math.sin(t)*(R-36)+4).toFixed(1)
       +'" text-anchor="middle" font-size="12" font-weight="700" fill="#c9d4de">'+d+'</text>';
   }
   var pt=(ang-90)*Math.PI/180;
   var s="";
   s+=H.box(p,44,96,170,120,"CONTROLLER","N = "+st.x+" pulses");
   s+=WK.knob({p:p,cx:129,cy:168,r:30,angle:-120+st.x/90*240,label:"PULSES"});
   s+='<g><circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.6"/>'+ticks
     +'<circle cx="'+cx+'" cy="'+cy+'" r="58" fill="url(#'+p+'-alu)" stroke="#10141a" stroke-width="1.4"/>'
     +'<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+Math.cos(pt)*(R-24)).toFixed(1)+'" y2="'+(cy+Math.sin(pt)*(R-24)).toFixed(1)
     +'" stroke="#e0655a" stroke-width="5" stroke-linecap="round"/>'
     +'<circle cx="'+cx+'" cy="'+cy+'" r="10" fill="#39414a" stroke="#0b0e11"/>'
     +'<text x="'+cx+'" y="'+(cy+86)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#e8eef4">'
     +L(sm.nameAr,sm.nameEn)+" · θstep = ?</text></g>";
   s+='<text x="360" y="432" text-anchor="middle" font-size="13" font-weight="700" fill="#c9d4de">'
     +(st.on?("N = "+st.x+" · θ = "+ang.toFixed(1)+"°")
       :L("المنصة مطفأة: المؤشر عند الصفر","bench off: pointer at zero"))+'</text>';
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"θstep",value:fit.slope,unit:"°",accepted:sm.step};},
 xrows:function(fit,out,sm){return[
   ["ميل خط الزاوية ضد عدد النبضات، وهو زاوية الخطوة الواحدة","The slope of angle against pulse count, the single step angle",
    "slope = "+fit.slope.toFixed(3)+" °/pulse"],
   ["مقطع الخط، ويقترب من الصفر كما يفرض عدّ النبضات من الصفر","The intercept, near zero as counting pulses from zero demands",
    "intercept = "+fit.inter.toFixed(2)+"°"],
   ["التعويض: خطوات الدورة الكاملة من زاوية الخطوة","Substituting: steps per full revolution from the step angle",
    "360/θstep = "+(360/out.value).toFixed(0)+" steps/rev"]];},
 explainAr:function(out,err,sm){return "أمرت "+sm.nameAr+" بأعداد نبضات متباعدة، وقرأت زاوية عموده على شاشة المشفر وكتبتها بنفسك عند ستة أعداد مختلفة على الأقل. رسم الزاوية ضد النبضات أعطى خطًا من الأصل ميله زاوية الخطوة "+out.value.toFixed(2)+" درجة ضد المقبولة "+out.accepted+" درجة بنسبة خطأ "+err.toFixed(2)+" بالمئة، أي "+Math.round(360/out.value)+" خطوة في الدورة الكاملة. الدرس: المحرك الخطوي يحوّل عدّ النبضات إلى موضع مضبوط بلا حساس، ما دامت الخطوات لا تُفوّت تحت الحمل.";},
 explainEn:function(out,err,sm){return "You commanded "+sm.nameEn+" with well-spread pulse counts, reading its shaft angle on the encoder display and typing it yourself at six different counts at least. Plotting angle against pulses gave a line through the origin of slope the step angle "+out.value.toFixed(2)+" degrees against the accepted "+out.accepted+" degrees, an error of "+err.toFixed(2)+" percent, that is "+Math.round(360/out.value)+" steps per full revolution. The lesson: the stepper turns pulse counting into precise position without a sensor, while steps are not missed under load.";},
 reportCols:{x:["النبضات N","Pulses N"],read:["الزاوية θ (°)","Angle theta (degrees)"]},
 instr:{
  aimAr:"استخراج زاوية خطوة محرك خطوي مخفية من ميل خط زاوية العمود ضد عدد نبضات الأمر.",
  aimEn:"To extract the hidden step angle of a stepper motor from the slope of shaft angle against commanded pulse count.",
  ideaAr:"المحرك الخطوي لا يدور بحرية كمحرك التيار المستمر، بل يقفز بعموده خطوة زاوية ثابتة عند كل نبضة أمر، ويقف ممسكًا بموضعه بين النبضات. لذلك الموضع عدّ نبضات مضروب في زاوية الخطوة، والتحكم بالموضع حساب مفتوح الحلقة بلا حساس ما دامت الخطوات لا تُفوّت.",
  ideaEn:"A stepper motor does not spin freely like a DC motor; it jumps its shaft by a fixed angular step at every command pulse and holds position between pulses. Position is therefore pulse count times step angle, and position control is open-loop arithmetic without a sensor while steps are not missed.",
  worksAr:"لوحة التحكم تأمر بعدد النبضات، والمحرك مخفي زاوية الخطوة، ومؤشر عموده يقف على منقلة مدرجة بالدرجات. عند كل عدد نبضات تقرأ الزاوية على شاشة مشفر الزاوية لأقرب 0.1 درجة وتكتبها بنفسك.",
  worksEn:"The controller commands the pulse count, the motor step angle is hidden, and its shaft pointer stands over a protractor graduated in degrees. At each pulse count you read the angle on the angle encoder display to the nearest 0.1 degree and type it yourself.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وعدد النبضات من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب الزاوية كما قرأتها.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, pulse count from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the angle as read.",
  stepsAr:["بدّل المحرك من قائمة العينات في الدوك، وصفوف كل محرك محفوظة كما تركتها، وإكمال أي محرك واحد يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يستجيب المحرك لأوامر النبضات.",
   "اضبط عدد نبضات الأمر من الوسادات أو القائمة، ولاحظ وقوف المؤشر عند زاوية جديدة على المنقلة.",
   "اقرأ زاوية المؤشر واكتبها بالكيباد، وكرر عند ستة أعداد نبضات مختلفة على الأقل موزعة من 10 إلى 90؛ فالعدد المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: الزاوية ضد النبضات وخط ميله زاوية الخطوة، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the motor from the dock sample popover; every motor keeps its own preserved rows, and completing any one motor is enough.",
   "Switch the power on by tapping its switch in the scene until the motor answers pulse commands.",
   "Set the commanded pulse count from the pads or the menu, and watch the pointer stand at a new angle on the protractor.",
   "Read the pointer angle and type it on the keypad, repeating at six different pulse counts at least spread from 10 to 90; a repeated count is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: angle against pulses with a line of slope the step angle, then press the finish button."],
  extractAr:"من أرقامك أنت: خط أفضل مطابقة لزاويتك ضد أعداد نبضاتك، ميله زاوية الخطوة الواحدة ومقطعه يقترب من الصفر، وخطوات الدورة الكاملة 360 على زاوية الخطوة، وتقارن بالمقبولة ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the best-fit line of your angle against pulse counts, its slope the single step angle and intercept near zero, steps per revolution 360 over step angle, compared with the accepted value with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: الظن أن سرعة النبضات تغير زاوية الخطوة، وهي تغير سرعة الدوران لا مقدار الخطوة. ونسيان أن الخطوات قد تُفوّت تحت حمل ثقيل أو تسارع مفاجئ فيضيع الموضع بلا علم المتحكم. وقراءة الزاوية من اتجاه المؤشر المعاكس. وتجميع أعداد النبضات متقاربة فلا يثبت الميل.",
  watchEn:"Common mistakes: thinking pulse rate changes step angle; it changes rotation speed, not step size. Forgetting steps can be missed under heavy load or sudden acceleration, losing position unknown to the controller. Reading the angle from the pointer's opposite direction. Crowding pulse counts so the slope never settles."},
 prep:{
  methodAr:["شغّل الطاقة واضبط عدد نبضات الأمر.","اقرأ زاوية العمود على شاشة المشفر واكتبها بالكيباد.","كرر عند ستة أعداد متباعدة وارسم الزاوية ضد النبضات واستخرج زاوية الخطوة من الميل."],
  methodEn:["Switch the power on and set the commanded pulse count.","Read the shaft angle on the encoder display and type it on the keypad.","Repeat at six spread counts, plot angle against pulses and extract the step angle from the slope."],
  objAr:["فهم زاوية الخطوة وخطوات الدورة الكاملة.","التحكم بالموضع بعدّ النبضات بلا حساس.","استخراج زاوية خطوة من ميل خط."],
  objEn:["Understand step angle and steps per revolution.","Control position by pulse counting without a sensor.","Extract a step angle from a line's slope."],
  princAr:"زاوية عمود المحرك الخطوي تساوي عدد النبضات في زاوية الخطوة الثابتة، فرسم الزاوية ضد النبضات خط من الأصل ميله زاوية الخطوة.",
  princEn:"Stepper shaft angle equals pulse count times the fixed step angle, so angle against pulses is a line through the origin of slope the step angle.",
  predQAr:"محرك خطوي زاوية خطوته 1.8 درجة، كم خطوة في الدورة الكاملة؟",
  predQEn:"A stepper motor of step angle 1.8 degrees takes how many steps per full revolution?",
  predOptsAr:["180 خطوة","200 خطوة","360 خطوة"],
  predOptsEn:["180 steps","200 steps","360 steps"],
  predVerdAr:["توقعك: 180. خطوات الدورة 360 مقسومة على زاوية الخطوة لا نصفها.",
   "توقعك: 200، وهو الصواب: 360/1.8 = 200 خطوة، وهي بصمة المحرك الأشهر في الطابعات والروبوتات.",
   "توقعك: 360. هذا شأن خطوة بدرجة واحدة؛ خطوة 1.8 درجة تحتاج مئتي خطوة فقط."],
  predVerdEn:["Your prediction: 180. Steps per revolution is 360 divided by step angle, not half of it.",
   "Your prediction: 200, and that is right: 360/1.8 = 200 steps, the fingerprint of the commonest printer and robot motor.",
   "Your prediction: 360. That belongs to a one-degree step; a 1.8-degree step needs only two hundred steps."],
  guideAr:"هدفك زاوية خطوة المحرك من ميل رسم زاوية العمود ضد عدد النبضات، وخطوات الدورة 360 عليها.",
  guideEn:"Your goal is the motor step angle from the slope of shaft angle against pulse count, steps per revolution being 360 over it.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض لزاوية الخطوة وخطوات الدورة.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for step angle and steps per revolution."},
 theory:{
  sAr:"المحرك الخطوي محرك موضع لا محرك سرعة: ملفاته تُغذّى بنبضات مرتبة فيقفز عموده خطوة زاوية ثابتة عند كل نبضة ويقف ممسكًا بموضعه بعزم إمساك بين النبضات. لذلك يعرف المتحكم موضع العمود بعدّ النبضات وحده بلا حساس ولا تغذية راجعة، وهو سر انتشار المحرك في الطابعات ثلاثية الأبعاد وآلات CNC والروبوتات. زاوية الخطوة بصمة المحرك: 1.8 درجة تعني 200 خطوة في الدورة، وهي الأشهر. في هذه التجربة تستخرج زاوية خطوة مخفية من ميل خط الزاوية ضد النبضات.",
  sEn:"The stepper motor is a position motor, not a speed motor: its coils are fed ordered pulses and its shaft jumps a fixed angular step at each pulse, holding position with holding torque between pulses. The controller therefore knows shaft position by pulse counting alone, without sensor or feedback, the secret of the motor's spread through 3D printers, CNC machines and robots. Step angle is the motor fingerprint: 1.8 degrees means 200 steps per revolution, the commonest. In this experiment you extract a hidden step angle from the slope of angle against pulses.",
  fx:"\\theta = N\\,\\theta_{step} \\qquad \\text{steps/rev} = \\dfrac{360^\\circ}{\\theta_{step}}",
  fpAr:"زاوية العمود عدد النبضات في زاوية الخطوة، وخطوات الدورة الكاملة 360 درجة على زاوية الخطوة",
  fpEn:"Shaft angle is pulse count times step angle, and steps per full revolution is 360 degrees over step angle",
  dAr:"عدد النبضات أمر معلن من لوحة التحكم، وزاوية العمود تُقرأ على شاشة مشفر الزاوية لأقرب 0.1 درجة، ومؤشرها على منقلة مدرجة يبين موضعها. زاوية الخطوة بالدرجة لكل نبضة، وخطوات الدورة عدد صحيح يميز المحرك. محركات العينات الثلاثة زاويتها مخفية حتى الاستخراج، وإكمال أي محرك واحد يحقق الهدف.",
  dEn:"Pulse count is a stated command from the controller; shaft angle is read on the angle encoder display to the nearest 0.1 degree, its pointer over a graduated protractor showing the position. Step angle is degrees per pulse, and steps per revolution an integer distinguishing the motor. The three sample motors hide their angle until extraction, and completing any one motor meets the goal.",
  derAr:"اشتقاق الخط: كل نبضة تضيف زاوية الخطوة الثابتة نفسها إلى موضع العمود، فبعد N نبضة الزاوية N في زاوية الخطوة، علاقة خطية من الأصل ميلها زاوية الخطوة. ثبات الخطوة يأتي من هندسة أسنان الدوار والملفات: كل ترتيب تيارات يشد الدوار إلى موضع توازن مغناطيسي جديد يبعد خطوة واحدة. سرعة النبضات تحدد سرعة الدوران لا مقدار الخطوة، حتى حد يبدأ عنده تفويت الخطوات.",
  derEn:"Deriving the line: every pulse adds the same fixed step angle to shaft position, so after N pulses the angle is N times step angle, a linear relation through the origin of slope the step angle. Step constancy comes from rotor tooth and coil geometry: each current arrangement pulls the rotor to a new magnetic equilibrium one step away. Pulse rate sets rotation speed, not step size, up to a limit where steps begin to be missed.",
  expAr:"مثال محلول خطوة بخطوة: محرك خطوته 1.8 درجة. عشر نبضات تديره 18 درجة، وخمسون نبضة 90 درجة ربع دورة، ومئتا نبضة دورة كاملة 360 درجة. الميل بين نقطتي 10 و50 نبضة: (90−18)/(50−10) = 72/40 = 1.8 درجة لكل نبضة. لو أردت تدوير ذراع روبوت 45 درجة بهذا المحرك لأمرت بخمس وعشرين نبضة بالضبط، بلا أي حساس موضع.",
  expEn:"Worked example, step by step: a motor of 1.8-degree step. Ten pulses turn it 18 degrees, fifty pulses 90 degrees a quarter revolution, and two hundred pulses a full 360-degree revolution. The slope between 10 and 50 pulses is (90−18)/(50−10) = 72/40 = 1.8 degrees per pulse. To turn a robot arm 45 degrees with this motor you would command exactly twenty-five pulses, with no position sensor at all.",
  aAr:"افتراضات النموذج وحدوده: حمل خفيف لا يفوّت خطوات، وتسارع نبضات تدريجي، وتيار ملفات كافٍ لعزم الإمساك. تحت حمل ثقيل أو بدء مفاجئ بسرعة عالية تُفوّت خطوات فيضيع الموضع الحقيقي عن المعدود بلا علم المتحكم، وهو ثمن الحلقة المفتوحة. الخطوات الدقيقة بتقسيم التيار تنعّم الحركة لكنها لا تضيف دقة موضع حقيقية تحت الحمل.",
  aEn:"Assumptions and limits: light load missing no steps, gradual pulse acceleration, and coil current sufficient for holding torque. Under heavy load or sudden high-speed start, steps are missed and true position drifts from counted position unknown to the controller, the price of open loop. Microstepping by current division smooths motion but adds no true position accuracy under load.",
  mAr:"أخطاء شائعة: الظن أن سرعة النبضات تغير زاوية الخطوة. ونسيان تفويت الخطوات تحت الحمل. وقراءة الزاوية من الطرف المعاكس للمؤشر. والخلط بين خطوات الدورة وزاوية الخطوة فهما مقلوبان بمعامل 360.",
  mEn:"Common mistakes: thinking pulse rate changes step angle. Forgetting missed steps under load. Reading angle from the pointer's opposite end. Confusing steps per revolution with step angle; they are reciprocals up to the factor 360."},
 quiz:[
  ["محرك خطوته 0.9 درجة، زاوية عموده بعد 50 نبضة؟",["45 درجة","90 درجة","0.9 درجة"],0,"الزاوية = 50×0.9 = 45 درجة."],
  ["كم خطوة في دورة محرك خطوته 3.6 درجة؟",["100","200","36"],0,"خطوات الدورة = 360/3.6 = 100 خطوة."],
  ["ليه قد يضيع موضع المحرك الخطوي دون علم المتحكم؟",["لأن النبضات تتوقف","لأن خطوات تُفوّت تحت حمل ثقيل ولا حساس يبلغ عنها","لأن المنقلة تنزلق"],1,"الحلقة المفتوحة تعدّ النبضات لا الموضع الحقيقي، فتفويت خطوة يضيع الحساب."],
  ["محرك خطوة زاويته 1.8° يحتاج كم نبضة لدورة كاملة؟", ["200", "100", "360"], 0, "360/1.8 = 200 نبضة للدورة."],
  ["50 نبضة وزاوية خطوة 0.9° تدير المحور؟", ["45°", "90°", "22.5°"], 0, "θ = N×θstep = 50×0.9 = 45°."]],
 quizEn:[
  ["A motor of 0.9-degree step: shaft angle after 50 pulses?",["45 degrees","90 degrees","0.9 degrees"],0,"Angle = 50×0.9 = 45 degrees."],
  ["Steps per revolution of a 3.6-degree step motor?",["100","200","36"],0,"Steps per revolution = 360/3.6 = 100 steps."],
  ["Why can stepper position be lost unknown to the controller?",["Pulses stop","Steps are missed under heavy load and no sensor reports them","The protractor slips"],1,"Open loop counts pulses, not true position, so a missed step loses the account."],
  ["A stepper with 1.8° step angle needs how many pulses per revolution?", ["200", "100", "360"], 0, "360/1.8 = 200 pulses per revolution."],
  ["50 pulses at 0.9° per step turn the shaft by?", ["45°", "90°", "22.5°"], 0, "θ = N×θstep = 50×0.9 = 45°."]],
 choice:{q:"محرك خطوي دار 162 درجة بعد 90 نبضة. زاوية خطوته؟",opts:["1.8 درجة","0.9 درجة","3.6 درجة"],ans:0,
  ex:"زاوية الخطوة = الزاوية على النبضات = 162/90 = 1.8 درجة."},
 choiceEn:{q:"A stepper turned 162 degrees after 90 pulses. Its step angle is?",opts:["1.8 degrees","0.9 degrees","3.6 degrees"],ans:0,
  ex:"Step angle = angle over pulses = 162/90 = 1.8 degrees."}
});
})();
