
"use strict";
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
var WK=window.ORB_WAVE_KIT;
window.__ORB101_EXPS=window.__ORB101_EXPS||[];
var EXPS=window.__ORB101_EXPS;

/* ================= 107: Counters and flip-flops ================= */
EXPS.push({
 n:109,lab:"أساسيات إضافية",lvl:1,spec:"electronics",bookTag:"Arduino · Robotics",
 titleAr:"روبوت تجنب عوائق بالموجات فوق الصوتية",
 titleEn:"Ultrasonic Obstacle-Avoidance Robot",
 goalAr:"تضع عائقًا أمام روبوت على مسافات معلنة متباعدة على مسطرة المنصة، فيرسل حساسه نبضة فوق صوتية ويعرض زمن رجوع صداها، وتقرأ الزمن وتكتبه بنفسك. ترسم زمن الصدى مقابل المسافة فيخرج ميل الخط بسرعة الصوت في هواء المنصة، وهي المعايرة التي يقيس بها الروبوت مسافاته.",
 goalEn:"Place an obstacle before a robot at well-spread stated distances on the bench ruler; its sensor sends an ultrasonic pulse and shows the echo return time, which you read and type yourself. Plot echo time against distance so the slope gives the speed of sound in the bench air, the calibration by which the robot measures its distances.",
 topicsAr:["زمن الصدى وقياس المسافة","سرعة الصوت واعتمادها على الحرارة","حساس HC-SR04 ومبدأ عمله","استخراج سرعة صوت من ميل خط"],
 formula:"t_{echo} = \\dfrac{2d}{v} \\qquad d = \\dfrac{v\\,t_{echo}}{2}",
 settings:[20,40,60,80,100,130,160,200],setShort:"d",fmtX:function(x){return x+" cm";},
 setTitleAr:"مسافة العائق المعلنة على المسطرة",setTitleEn:"Stated obstacle distance on the ruler",
 readTitle:"Echo time",readUnit:"µs",readMin:100,readMax:20000,res:1,scatter:0.003,
 samples:[
  {key:"a",temp:20,nameAr:"هواء المنصة أ",nameEn:"Bench air A"},
  {key:"b",temp:30,nameAr:"هواء المنصة ب",nameEn:"Bench air B"},
  {key:"c",temp:10,nameAr:"هواء المنصة ج",nameEn:"Bench air C"}],
 trueRead:function(sm,x){var v=331.3+0.606*sm.temp;
   return 2*(x/100)/v*1e6;},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"مسافة العائق d (cm)",xEn:"Obstacle distance d (cm)",
   yAr:"زمن الصدى t (µs)",yEn:"Echo time t (µs)",
   xMin:0,xMax:220,yMin:0,yMax:13000,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : زمن الصدى ضد مسافة العائق",graphIntroEn:" : echo time against obstacle distance",
 colsAr:["القياس","المسافة d (cm)","زمن الصدى t (µs)","سرعة ظاهرة (m/s)","الحالة",""],
 colsEn:["Run","Distance d (cm)","Echo time t (µs)","Apparent speed (m/s)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,Math.round(r.read),r.read?(20000*r.x/r.read).toFixed(0):"-"];},
 tableAr:"، ومسافة العائق معلنة على مسطرة المنصة وزمن الصدى من كتابتك أنت، والرسم زمن الصدى ضد المسافة وميله ضعف مقلوب سرعة الصوت.",
 tableEn:", the obstacle distance stated on the bench ruler and echo time typed by you, the graph of echo time against distance whose slope is twice the reciprocal speed of sound.",
 gateHintAr:"وزّع المسافات من 20 إلى 200 سم حتى يتسع مدى زمن الصدى ويظهر ميل الخط بوضوح.",
 gateHintEn:"Spread distances from 20 to 200 cm so the echo-time range widens and the line's slope shows clearly.",
 ariaAr:"مساحة عمل الروبوت: روبوت بعجلات وحساس فوق صوتي بعينين، وعائق على مسطرة مدرجة أمام الروبوت، وشاشة تعرض زمن الصدى. شغّل الطاقة، واضبط مسافة العائق، واقرأ زمن الصدى واكتبه بالكيباد.",
 ariaEn:"The robot workspace: a wheeled robot with a two-eyed ultrasonic sensor, an obstacle on a graduated ruler before it, and a display showing echo time. Switch the power on, set the obstacle distance, read the echo time and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط مسافة العائق المعلنة على المسطرة، واقرأ زمن الصدى على الشاشة واكتبه بالكيباد عند ست مسافات مختلفة على الأقل.",
 hintEn:"Switch the power on, set the stated obstacle distance on the ruler, read the echo time on the display and type it on the keypad at six different distances at least.",
 keypadAr:"اقرأ زمن الصدى على شاشة الحساس لأقرب 1 µs واكتبه بنفسك؛ يتسجل كما كتبته.",
 keypadEn:"Read the echo time on the sensor display to the nearest 1 µs and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var rx=120,ox=200+st.x*2.1;
   var s="";
   /* ruler */
   var ticks="";for(var d=0;d<=220;d+=20){var tx=200+d*2.1;
     ticks+='<line x1="'+tx.toFixed(0)+'" y1="392" x2="'+tx.toFixed(0)+'" y2="408" stroke="#9fb0bd" stroke-width="2"/>'
       +'<text x="'+tx.toFixed(0)+'" y="426" text-anchor="middle" font-size="11" fill="#c9d4de">'+d+'</text>';}
   s+='<rect x="190" y="392" width="472" height="8" fill="url(#'+p+'-alu)"/>'+ticks
     +'<text x="430" y="446" text-anchor="middle" font-size="11" font-weight="700" fill="#c9d4de">cm</text>';
   /* robot */
   s+='<g><rect x="'+(rx-58)+'" y="268" width="116" height="74" rx="14" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.6"/>'
     +'<circle cx="'+(rx-34)+'" cy="356" r="24" fill="#14191e" stroke="#3a434d" stroke-width="3"/>'
     +'<circle cx="'+(rx+38)+'" cy="356" r="24" fill="#14191e" stroke="#3a434d" stroke-width="3"/>'
     +'<circle cx="'+(rx-34)+'" cy="356" r="8" fill="#9fb0bd"/><circle cx="'+(rx+38)+'" cy="356" r="8" fill="#9fb0bd"/>'
     +'<rect x="'+(rx+18)+'" y="216" width="76" height="46" rx="9" fill="#14191e" stroke="#3a434d" stroke-width="1.6"/>'
     +'<circle cx="'+(rx+40)+'" cy="239" r="14" fill="url(#'+p+'-steel)" stroke="#0b0e11"/>'
     +'<circle cx="'+(rx+72)+'" cy="239" r="14" fill="url(#'+p+'-steel)" stroke="#0b0e11"/>'
     +'<circle cx="'+(rx+40)+'" cy="239" r="6" fill="#0b0e11"/><circle cx="'+(rx+72)+'" cy="239" r="6" fill="#0b0e11"/>'
     +'<text x="'+rx+'" y="306" text-anchor="middle" font-size="12" font-weight="800" fill="#e8eef4">ROBOT</text>'
     +'<text x="'+rx+'" y="326" text-anchor="middle" font-size="11" fill="#9fb0bd">'+L(sm.nameAr,sm.nameEn)+'</text></g>';
   /* sound waves to obstacle */
   if(st.on){
     var waves="";for(var i=1;i<=4;i++){var wx=rx+110+i*((ox-rx-130)/4);
       waves+='<path d="M'+wx.toFixed(0)+' 204 A 42 42 0 0 1 '+wx.toFixed(0)+' 274" fill="none" stroke="#5ef2c0" stroke-width="3" opacity="'+(1-i*0.18)+'"/>';}
     s+=waves;
   }
   /* obstacle */
   s+='<g><rect x="'+ox.toFixed(0)+'" y="196" width="34" height="196" rx="6" fill="url(#'+p+'-wood)" stroke="#0b0e11" stroke-width="1.4"/>'
     +'<text x="'+(ox+17).toFixed(0)+'" y="186" text-anchor="middle" font-size="12" font-weight="800" fill="#f0b93e">d = '+st.x+' cm</text></g>';
   s+=disp(p,44,64,250,104,"ECHO TIME",st.on?String(Math.round(st.read)):"- -","µs · LC 1 µs");
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){
   /* t(µs)=20000*d(cm)/v -> slope=20000/v */
   var v=20000/fit.slope;
   return{sym:"v",value:v,unit:"m/s",accepted:+(331.3+0.606*sm.temp).toFixed(1)};},
 xrows:function(fit,out,sm){return[
   ["ميل خط زمن الصدى ضد المسافة، وهو ضعف مقلوب سرعة الصوت","The slope of echo time against distance, twice the reciprocal speed of sound",
    "slope = "+fit.slope.toFixed(2)+" µs/cm"],
   ["مقطع الخط، ويقترب من الصفر كما يفرض صدًى من مسافة صفر","The intercept, near zero as echo from zero distance demands",
    "intercept = "+fit.inter.toFixed(0)+" µs"],
   ["التعويض: سرعة الصوت من ضعف مقلوب الميل بتوحيد الوحدات","Substituting: speed of sound from twice the reciprocal slope with units unified",
    "v = 20000/slope = "+out.value.toFixed(1)+" m/s"]];},
 explainAr:function(out,err,sm){return "وضعت العائق على مسافات معلنة متباعدة أمام الروبوت في "+sm.nameAr+"، وقرأت زمن الصدى وكتبته بنفسك عند ست مسافات مختلفة على الأقل. رسم زمن الصدى ضد المسافة أعطى خطًا من الأصل ميله ضعف مقلوب سرعة الصوت، فالسرعة المستخرجة "+out.value.toFixed(1)+" m/s ضد المقبولة "+out.accepted+" m/s بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الحساس يقيس زمنًا لا مسافة، والمسافة نصف حاصل ضرب السرعة في زمن الذهاب والعودة، وسرعة الصوت نفسها تتغير مع حرارة الهواء.";},
 explainEn:function(out,err,sm){return "You placed the obstacle at well-spread stated distances before the robot in "+sm.nameEn+", reading and typing the echo time yourself at six different distances at least. Plotting echo time against distance gave a line through the origin of slope twice the reciprocal speed of sound, so the extracted speed is "+out.value.toFixed(1)+" m/s against the accepted "+out.accepted+" m/s, an error of "+err.toFixed(2)+" percent. The lesson: the sensor measures time, not distance; distance is half the product of speed and round-trip time, and the speed itself changes with air temperature.";},
 reportCols:{x:["المسافة d (cm)","Distance d (cm)"],read:["زمن الصدى t (µs)","Echo time t (µs)"]},
 instr:{
  aimAr:"معايرة حساس روبوت فوق صوتي باستخراج سرعة الصوت في هواء المنصة من ميل خط زمن الصدى ضد مسافة عائق معلنة.",
  aimEn:"To calibrate a robot ultrasonic sensor by extracting the speed of sound in the bench air from the slope of echo time against stated obstacle distance.",
  ideaAr:"الحساس فوق الصوتي يرسل نبضة صوت لا تسمعها الأذن ويقيس زمن رجوع صداها من العائق. النبضة تقطع المسافة ذهابًا وعودة، فالمسافة نصف حاصل ضرب سرعة الصوت في زمن الصدى، وسرعة الصوت نفسها تزيد مع حرارة الهواء بنحو 0.6 متر/ثانية لكل درجة.",
  ideaEn:"The ultrasonic sensor sends a sound pulse the ear cannot hear and measures its echo return time from the obstacle. The pulse travels the distance there and back, so distance is half the product of sound speed and echo time, and sound speed itself rises with air temperature by about 0.6 metres per second per degree.",
  worksAr:"مسافة العائق معلنة على مسطرة المنصة بالسنتيمتر، والحساس يعرض زمن الصدى بالميكروثانية لأقرب 1 µs. عند كل مسافة تقرأ الزمن وتكتبه بنفسك، والمنصة ترسمه ضد المسافة وتستخرج سرعة الصوت من الميل.",
  worksEn:"Obstacle distance is stated on the bench ruler in centimetres, and the sensor shows echo time in microseconds to the nearest 1 µs. At each distance you read the time and type it yourself; the bench plots it against distance and extracts the speed of sound from the slope.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، ومسافة العائق من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب زمن الصدى كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, obstacle distance from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the echo time as read.",
  stepsAr:["بدّل حرارة الهواء من قائمة العينات في الدوك، وصفوف كل حرارة محفوظة كما تركتها، وإكمال أي حرارة واحدة يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يرسل الحساس نبضاته ويعرض زمن الصدى.",
   "اضبط مسافة العائق المعلنة على المسطرة من الوسادات أو القائمة، ولاحظ موجات الصوت بين الروبوت والعائق.",
   "اقرأ زمن الصدى واكتبه بالكيباد، وكرر عند ست مسافات مختلفة على الأقل موزعة من 20 إلى 200 سم؛ فالمسافة المكررة مستبعدة وسببها مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: زمن الصدى ضد المسافة وخط ميله ضعف مقلوب سرعة الصوت، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the air temperature from the dock sample popover; every temperature keeps its own preserved rows, and completing any one temperature is enough.",
   "Switch the power on by tapping its switch in the scene until the sensor sends its pulses and shows echo time.",
   "Set the stated obstacle distance on the ruler from the pads or the menu, watching the sound waves between robot and obstacle.",
   "Read the echo time and type it on the keypad, repeating at six different distances at least spread from 20 to 200 cm; a repeated distance is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: echo time against distance with a line of slope twice the reciprocal speed of sound, then press the finish button."],
  extractAr:"من أرقامك أنت: خط أفضل مطابقة لزمن صداك ضد المسافات المعلنة، ميله ضعف مقلوب سرعة الصوت ومقطعه يقترب من الصفر، فالسرعة من ضعف مقلوب الميل بتوحيد الوحدات، وتقارن بالمقبولة عند حرارة الهواء ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the best-fit line of your echo time against stated distances, its slope twice the reciprocal speed of sound and intercept near zero, so speed comes from twice the reciprocal slope with units unified, compared with the accepted value at the air temperature with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: نسيان قسمة زمن الذهاب والعودة على اثنين فيخرج ضعف المسافة. واستعمال سرعة صوت ثابتة 340 في كل حرارة رغم تغيرها مع الحرارة. والظن أن الحساس يقيس المسافة مباشرة، وهو يقيس زمنًا والمسافة حساب. ووضع العائق أقرب من حد الحساس الأدنى حيث يختلط الصدى بالنبضة المرسلة.",
  watchEn:"Common mistakes: forgetting to halve the round-trip time, giving twice the distance. Using a fixed 340 sound speed at every temperature although it changes with temperature. Thinking the sensor measures distance directly; it measures time and distance is arithmetic. Placing the obstacle closer than the sensor minimum where echo mixes with the sent pulse."},
 prep:{
  methodAr:["شغّل الطاقة واضبط مسافة العائق المعلنة على المسطرة.","اقرأ زمن الصدى على الشاشة واكتبه بالكيباد.","كرر عند ست مسافات متباعدة وارسم زمن الصدى ضد المسافة واستخرج سرعة الصوت من الميل."],
  methodEn:["Switch the power on and set the stated obstacle distance on the ruler.","Read the echo time on the display and type it on the keypad.","Repeat at six spread distances, plot echo time against distance and extract the speed of sound from the slope."],
  objAr:["فهم قياس المسافة بزمن الصدى فوق الصوتي.","ربط سرعة الصوت بحرارة الهواء.","معايرة حساس روبوت من ميل خط."],
  objEn:["Understand distance measurement by ultrasonic echo time.","Link speed of sound to air temperature.","Calibrate a robot sensor from a line's slope."],
  princAr:"زمن الصدى يساوي ضعف المسافة على سرعة الصوت لأن النبضة تذهب وتعود، فرسم زمن الصدى ضد المسافة خط من الأصل ميله ضعف مقلوب السرعة.",
  princEn:"Echo time equals twice the distance over the speed of sound because the pulse goes and returns, so echo time against distance is a line through the origin of slope twice the reciprocal speed.",
  predQAr:"لو ضاعفت مسافة العائق عن الروبوت، زمن الصدى؟",
  predQEn:"If you double the obstacle distance from the robot, the echo time?",
  predOptsAr:["يتضاعف","يتربع","يبقى كما هو"],
  predOptsEn:["Doubles","Quadruples","Stays the same"],
  predVerdAr:["توقعك: يتضاعف، وهو الصواب: الزمن يتناسب طرديًا مع المسافة ذهابًا وعودة بسرعة ثابتة.",
   "توقعك: يتربع. التربيع شأن الطاقة والمساحة؛ زمن قطع مسافة بسرعة ثابتة خطي في المسافة.",
   "توقعك: يبقى. بقاء الزمن يعني أن الصدى لا يسافر، وهو يسافر ضعف المسافة كل مرة."],
  predVerdEn:["Your prediction: doubles, and that is right: time is proportional to distance there and back at constant speed.",
   "Your prediction: quadruples. Squaring belongs to energy and area; time to cover distance at constant speed is linear in distance.",
   "Your prediction: stays. Constant time would mean the echo does not travel, yet it travels twice the distance every time."],
  guideAr:"هدفك سرعة الصوت في هواء المنصة من ميل رسم زمن الصدى ضد مسافة العائق المعلنة، وهي معايرة قياس الروبوت لمسافاته.",
  guideEn:"Your goal is the speed of sound in the bench air from the slope of echo time against stated obstacle distance, the calibration of the robot's distance measurement.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض لسرعة الصوت.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for the speed of sound."},
 theory:{
  sAr:"روبوت تجنب العوائق لا يرى بعينه بل يسمع بصداه: حساسه فوق الصوتي، كحساس HC-SR04 الشهير بعينيه، يرسل نبضة صوت عند 40 kHz لا تسمعها الأذن البشرية، ويقيس زمن رجوع صداها من العائق بالميكروثانية. المسافة نصف حاصل ضرب سرعة الصوت في زمن الذهاب والعودة، وسرعة الصوت ليست ثابتًا كونيًا بل تزيد مع حرارة الهواء، فمعايرة الحساس هي قياس هذه السرعة في هواء عمله. في هذه التجربة تستخرج سرعة الصوت من ميل خط زمن الصدى ضد مسافات معلنة.",
  sEn:"An obstacle-avoidance robot does not see with eyes but hears by echo: its ultrasonic sensor, like the famous two-eyed HC-SR04, sends a sound pulse at 40 kHz the human ear cannot hear and measures its echo return time from the obstacle in microseconds. Distance is half the product of sound speed and round-trip time, and sound speed is no universal constant but rises with air temperature, so calibrating the sensor is measuring this speed in its working air. In this experiment you extract the speed of sound from the slope of echo time against stated distances.",
  fx:"d = \\dfrac{v\\,t_{echo}}{2} \\qquad v \\approx 331.3 + 0.606\\,T_{C} \\ \\text{m/s}",
  fpAr:"المسافة نصف سرعة الصوت في زمن الصدى، وسرعة الصوت في الهواء تقريبًا 331.3 زائد 0.606 في الحرارة بالدرجة المئوية",
  fpEn:"Distance is half the speed of sound times echo time, and sound speed in air is about 331.3 plus 0.606 times temperature in Celsius",
  dAr:"مسافة العائق معلنة على مسطرة المنصة بالسنتيمتر، وزمن الصدى يُقرأ على شاشة الحساس بالميكروثانية لأقرب 1 µs. سرعة الصوت بالمتر/ثانية عند حرارة هواء العينة المخفية حتى الاستخراج. عينات الهواء الثلاث تختلف في حرارتها وسرعتها هي المستخرجة، وإكمال أي عينة هواء واحدة يحقق الهدف.",
  dEn:"Obstacle distance is stated on the bench ruler in centimetres; echo time is read on the sensor display in microseconds to the nearest 1 µs. Speed of sound is in metres per second at the sample air temperature, hidden until extraction. The three air samples differ in temperature and their speed is what is extracted; completing any one air sample meets the goal.",
  derAr:"اشتقاق الخط: النبضة تقطع المسافة d ذهابًا وd عودة بسرعة v، فزمن الصدى t = 2d/v، علاقة خطية من الأصل ميلها 2/v بتوحيد الوحدات. سرعة الصوت في غاز مثالي تتناسب مع جذر حرارته المطلقة، وتقريبها الخطي حول حرارة الغرفة v ≈ 331.3 + 0.606T بالدرجة المئوية. لذلك معايرة عند حرارة واستعمال عند أخرى يخطئ المسافة بنسبة تغير السرعة، وهو خطأ منهجي لا يزول بتكرار القياس.",
  derEn:"Deriving the line: the pulse covers distance d out and d back at speed v, so echo time t = 2d/v, a linear relation through the origin of slope 2/v with units unified. Sound speed in an ideal gas is proportional to the square root of absolute temperature, its linear approximation near room temperature v ≈ 331.3 + 0.606T in Celsius. Calibrating at one temperature and using at another therefore errs distance by the speed change ratio, a systematic error repetition never removes.",
  expAr:"مثال محلول خطوة بخطوة: هواء عند 20 درجة سرعته 331.3 + 0.606×20 ≈ 343.4 m/s. عائق على 100 سم يعطي زمن صدى 2×1.00/343.4 ≈ 5824 µs، وعلى 200 سم يعطي 11648 µs. الميل بين النقطتين (11648−5824)/(200−100) = 58.24 µs/cm، والسرعة 20000/58.24 ≈ 343.4 m/s كما بدأت. لو استعمل الروبوت سرعة 331.3 الثابتة عند صفر درجة لقاس مسافة المتر الواحد 96.5 سم، خطأ يقترب من 3.5 بالمئة.",
  expEn:"Worked example, step by step: air at 20 degrees has speed 331.3 + 0.606×20 ≈ 343.4 m/s. An obstacle at 100 cm gives echo time 2×1.00/343.4 ≈ 5824 µs, and at 200 cm gives 11648 µs. The slope between points is (11648−5824)/(200−100) = 58.24 µs/cm, and speed 20000/58.24 ≈ 343.4 m/s as started. Were the robot to use the fixed 331.3 speed of zero degrees, it would measure the one-metre distance as 96.5 cm, an error near 3.5 percent.",
  aAr:"افتراضات النموذج وحدوده: عائق مستوٍ عمودي على اتجاه النبضة يعكسها إلى الحساس، وهواء ساكن متجانس الحرارة، ومسافة داخل مدى الحساس من نحو 2 سم إلى 4 أمتار. الأسطح المائلة أو الناعمة الماصة تضعف الصدى أو تحرفه، والرياح تغير السرعة الفعالة ذهابًا وعودة جزئيًا. زاوية مخروط الحساس واسعة فأقرب عائق في المخروط هو المقاس لا ما في المنتصف بالضبط.",
  aEn:"Assumptions and limits: a flat obstacle perpendicular to the pulse reflecting it back to the sensor, still air of uniform temperature, and distance inside the sensor range of about 2 cm to 4 metres. Angled or soft absorbing surfaces weaken or deflect the echo, and wind changes effective speed partly out and back. The sensor cone angle is wide, so the nearest obstacle in the cone is what is measured, not exactly what is centred.",
  mAr:"أخطاء شائعة: نسيان قسمة زمن الذهاب والعودة على اثنين. واستعمال سرعة ثابتة في كل حرارة. والظن أن الحساس يقيس مسافة مباشرة. ووضع العائق أقرب من الحد الأدنى حيث يختلط الصدى بالنبضة المرسلة فتفسد القراءة.",
  mEn:"Common mistakes: forgetting to halve round-trip time. Using a fixed speed at every temperature. Thinking the sensor measures distance directly. Placing the obstacle closer than the minimum where echo mixes with the sent pulse and corrupts the reading."},
 quiz:[
  ["زمن صدى 5824 µs وسرعة صوت 343 m/s، مسافة العائق تقريبًا؟",["1.00 m","2.00 m","0.50 m"],0,"المسافة = السرعة × الزمن / 2 = 343×0.005824/2 ≈ 1.00 m."],
  ["ليه تزيد سرعة الصوت مع حرارة الهواء؟",["لأن الهواء يتمدد فيخف","لأن جزيئات أسرع تنقل الاضطراب أسرع","لأن الضغط يزيد"],1,"سرعة الصوت تتناسب مع جذر الحرارة المطلقة لسرعة الجزيئات نفسها."],
  ["روبوت عاير سرعته عند 10 درجات واستعملها عند 30 درجة، مسافاته المقاسة؟",["أكبر من الحقيقة","أصغر من الحقيقة","صحيحة"],1,"السرعة الحقيقية عند 30 أكبر، فاستعمال سرعة أصغر في الحساب يعطي مسافة أصغر من الحقيقة."],
  ["زمن صدى 1000 µs وسرعة صوت 343 m/s. المسافة؟", ["17.2 cm", "34.3 cm", "8.6 cm"], 0, "d = v t/2 = 343×0.001/2 ≈ 0.172 m، والقسمة على 2 لرحلة الذهاب والعودة."],
  ["عند ارتفاع حرارة الهواء، سرعة الصوت؟", ["تزداد", "تنقص", "تبقى ثابتة"], 0, "v = 331.3 + 0.606 T تزداد مع الحرارة."]],
 quizEn:[
  ["Echo time 5824 µs and sound speed 343 m/s: obstacle distance about?",["1.00 m","2.00 m","0.50 m"],0,"Distance = speed × time / 2 = 343×0.005824/2 ≈ 1.00 m."],
  ["Why does sound speed rise with air temperature?",["Air expands and lightens","Faster molecules carry the disturbance faster","Pressure rises"],1,"Sound speed is proportional to the square root of absolute temperature, the molecules' own speed."],
  ["A robot calibrated speed at 10 degrees and used it at 30 degrees: its measured distances are?",["Larger than truth","Smaller than truth","Correct"],1,"True speed at 30 is larger, so using a smaller speed in the arithmetic gives distances smaller than truth."],
  ["Echo time 1000 µs, sound speed 343 m/s. The distance is?", ["17.2 cm", "34.3 cm", "8.6 cm"], 0, "d = v t/2 = 343×0.001/2 ≈ 0.172 m; the half is the round trip."],
  ["When air temperature rises, the speed of sound?", ["Increases", "Decreases", "Stays the same"], 0, "v = 331.3 + 0.606 T grows with temperature."]],
 choice:{q:"زمن صدى عائق 11648 µs وسرعة الصوت 343 m/s. مسافته؟",opts:["نحو 2.00 m","نحو 4.00 m","نحو 1.00 m"],ans:0,
  ex:"المسافة = 343×0.011648/2 ≈ 2.00 m، والقسمة على اثنين لزمن الذهاب والعودة."},
 choiceEn:{q:"An obstacle echo time is 11648 µs and sound speed 343 m/s. Its distance is?",opts:["About 2.00 m","About 4.00 m","About 1.00 m"],ans:0,
  ex:"Distance = 343×0.011648/2 ≈ 2.00 m, halving for the round trip."}
});
})();
