"use strict";
/* Book-course experiment 129 (added 2026-12-13): full bench on the
   shared workspace room engine, three samples with hidden true
   values, typed readings, graph + extraction, grading /100. */
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
window.__ORB101_EXPS=window.__ORB101_EXPS||[];
var EXPS=window.__ORB101_EXPS;
function txt(x,y,s,fill,size,anchor){
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||"middle")+'" font-size="'+(size||12)+'" font-weight="700" fill="'+(fill||"#c9d4de")+'">'+s+'</text>';
}
EXPS.push({
 n:129,lab:"أساسيات إضافية",lvl:1,spec:"electronics",bookTag:"Arduino · Servo",
 titleAr:"محرك سيرفو: عرض النبضة وزاوية العمود",
 titleEn:"Servo Motor: Pulse Width and Shaft Angle",
 goalAr:"ترسل لمحرك سيرفو نبضات تحكم عرضها تضبطه على قيم معلنة متباعدة، وتقرأ زاوية عموده على منقلة مدرجة وتكتبها بنفسك. ترسم الزاوية مقابل عرض النبضة فيخرج ميل الخط بحساسية السيرفو بالدرجة لكل ميكروثانية، وتقارنها بالمقبولة لهذا المحرك.",
 goalEn:"Send a servo motor control pulses whose width you set over well-spread stated values, read its shaft angle on a graduated protractor and type it yourself. Plot angle against pulse width: the slope is the servo sensitivity in degrees per microsecond, compared with the accepted value for this motor.",
 topicsAr:["نبضة التحكم في السيرفو", "الموضع يحدده عرض النبضة لا الجهد", "حساسية الدرجة لكل ميكروثانية", "استخراج الحساسية من ميل خط"],
 formula:"\\theta = \\theta_0 + s\\,(t_p - 600\\,\\mu s)",
 settings:[600, 900, 1200, 1500, 1800, 2100, 2400],setShort:"tp",fmtX:function(x){return x.toFixed(0)+" µs";},
 setTitleAr:"عرض النبضة",setTitleEn:"Pulse width",
 readTitle:"Shaft angle",readUnit:"°",readMin:-20,readMax:220,res:0.5,scatterAbs:0.35,
 samples:[
  {key:"a",v:0.09,nameAr:"السيرفو أ",nameEn:"Servo A"},
  {key:"b",v:0.1,nameAr:"السيرفو ب",nameEn:"Servo B"},
  {key:"c",v:0.11,nameAr:"السيرفو ج",nameEn:"Servo C"},
 ],
 trueRead:function(sm,x){return sm.v*(x-600);},
 pt:function(r){return{x:r.x-600,y:r.read};},
 graph:{xAr:"عرض النبضة ناقص 600 (µs)",xEn:"Pulse width minus 600 (µs)",yAr:"الزاوية θ (°)",yEn:"Angle θ (°)",xMin:0,xMax:1900,yMin:0,yMax:210,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : الزاوية ضد عرض النبضة فوق الحد الأدنى",graphIntroEn:" : angle against pulse width above the minimum",
 colsAr:["القياس", "عرض النبضة (µs)", "الزاوية θ (°)", "الزاوية/الزيادة", "الحالة", ""],colsEn:["Run", "Pulse width (µs)", "Angle θ (°)", "Angle/increment", "Status", ""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(1),(r.read/Math.max(r.x-600,1)).toFixed(4)];},
 tableAr:"، وعرض النبضة من ضبطك والزاوية من كتابتك أنت، والرسم الزاوية ضد الزيادة فوق 600 وميله الحساسية.",tableEn:", pulse width from your setting and angle typed by you, the graph of angle against increment above 600 whose slope is the sensitivity.",
 gateHintAr:"وزّع عرض النبضة من 600 إلى 2400 µs حتى يمسح العمود مداه كاملًا.",gateHintEn:"Spread pulse width from 600 to 2400 µs so the shaft sweeps its full range.",
 ariaAr:"مساحة عمل السيرفو: لوحة تحكم ومحرك ومنقلة. شغّل الطاقة، واضبط عرض النبضة، واقرأ الزاوية واكتبها.",ariaEn:"The servo workspace: controller board, motor and protractor. Switch on, set pulse width, read angle and type it.",
 hintAr:"شغّل الطاقة، واضبط عرض النبضة، واقرأ زاوية العمود واكتبها عند ست قيم مختلفة على الأقل.",hintEn:"Switch the power on, set the pulse width, read the shaft angle and type it at six different values at least.",
 keypadAr:"اقرأ الزاوية على المنقلة لأقرب 0.5 درجة واكتبها بنفسك.",keypadEn:"Read the angle on the protractor to the nearest 0.5 degree and type it yourself.",
 scene:function(p,b,sm,st){
   var s="";var ang=st.on?st.read:0,rad=(ang-90)*Math.PI/180;
   s+=H.box(p,30,110,170,120,"CONTROLLER","50 Hz pulses");s+=H.led(115,206,st.on,"#5ef2c0");
   s+='<rect x="230" y="248" width="180" height="14" fill="#20262d" stroke="#9fb0bd"/>'
     +'<rect x="230" y="248" width="'+(st.x/2400*180)+'" height="14" fill="#f0b93e" opacity="'+(st.on?0.95:0.25)+'"/>'
     +txt(320,286,"pulse = "+st.x+" µs","#f0b93e",12.5);
   s+='<circle cx="520" cy="190" r="86" fill="none" stroke="#39414a" stroke-width="10"/>';
   for(var i=0;i<=6;i++){var aa=(i*30-90)*Math.PI/180;
     s+='<line x1="'+(520+72*Math.cos(aa))+'" y1="'+(190+72*Math.sin(aa))+'" x2="'+(520+86*Math.cos(aa))+'" y2="'+(190+86*Math.sin(aa))+'" stroke="#9fb0bd" stroke-width="2"/>';}
   s+='<line x1="520" y1="190" x2="'+(520+78*Math.cos(rad))+'" y2="'+(190+78*Math.sin(rad))+'" stroke="#5ef2c0" stroke-width="7" stroke-linecap="round"/>'
     +'<circle cx="520" cy="190" r="16" fill="url(#'+p+'-anod)" stroke="#0b0e11"/>';
   s+=txt(520,306,"SERVO SHAFT · θ = "+(st.on?st.read.toFixed(1):"-")+"°","#c9d4de",12.5);
   s+=disp(p,430,330,240,92,"ANGLE · θ",st.on?st.read.toFixed(1):"- -","° · LC 0.5°");
   s+=H.box(p,30,330,350,56,L("الموضع من زمن النبضة","POSITION FROM PULSE TIME"),L("لا من جهد التغذية","not from supply voltage"));
   s+=psuBox(p,st.on);return s;
 },
 fromFit:function(fit,sm){return{sym:"s",value:fit.slope,unit:"°/µs",accepted:sm.v};},
 xrows:function(fit,out,sm){return[
   ["ميل خط الزاوية ضد زيادة عرض النبضة","The slope of angle against pulse increment","slope = "+fit.slope.toFixed(4)+" °/µs"],
   ["مقطع الخط، وهو صفر نظريًا عند 600 µs","The intercept, theoretically zero at 600 µs","intercept = "+fit.inter.toFixed(2)],
   ["التعويض: حساسية السيرفو من الميل","Substituting: servo sensitivity from the slope","s = "+out.value.toFixed(4)+" °/µs"]];},
 explainAr:function(out,err,sm){return "غيّرت عرض النبضة وقرأت زاوية العمود وكتبتها بنفسك عند ست قيم مختلفة على الأقل. رسم الزاوية ضد الزيادة فوق 600 أعطى خطًا ميله حساسية السيرفو "+out.value.toFixed(4)+" درجة لكل ميكروثانية ضد المقبولة "+out.accepted+" بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: حلقة تغذية راجعة داخل السيرفو تجعل الموضع تابعًا لزمن النبضة وحده.";},
 explainEn:function(out,err,sm){return "You varied the pulse width and read and typed the shaft angle yourself at six different values at least. Plotting angle against increment above 600 gave a line whose slope is servo sensitivity "+out.value.toFixed(4)+" degrees per microsecond against the accepted "+out.accepted+", an error of "+err.toFixed(2)+" percent. The lesson: a feedback loop inside the servo makes position follow pulse time alone.";},
 reportCols:{x:["عرض النبضة (µs)","Pulse width (µs)"],read:["الزاوية θ (°)","Angle θ (°)"]},
 instr:{
  aimAr:"استخراج حساسية محرك سيرفو من ميل خط الزاوية ضد عرض نبضة التحكم.",
  aimEn:"To extract a servo motor's sensitivity from the slope of angle against control pulse width.",
  ideaAr:"داخل السيرفو مقاومة متغيرة على العمود وحلقة مقارنة: يقارن عرض نبضة التحكم بموضع العمود ويدير المحرك حتى يتطابقا، فالموضع دالة خطية في عرض النبضة.",
  ideaEn:"Inside the servo a potentiometer on the shaft and a comparison loop match control pulse width against shaft position and drive the motor until they agree, so position is linear in pulse width.",
  worksAr:"النبضات تتكرر خمسين مرة بالثانية وعرضها معلن بالميكروثانية، والزاوية تقرأ على منقلة لأقرب نصف درجة.",
  worksEn:"Pulses repeat fifty times per second with width stated in microseconds, and angle is read on a protractor to the nearest half degree.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها، وعرض النبضة من الوسادات أو القائمة، والقراءة بالكيباد.",
  movesEn:"Everything is by hand: power from its switch, pulse width from pads or menu, reading on the keypad.",
  extractAr:"من أرقامك أنت: الزاوية ضد زيادة العرض فوق 600 خط يمر بالأصل ميله الحساسية، تقارنها بالمقبولة ودرجة من مئة.",
  extractEn:"From your own numbers: angle against increment above 600 is a line through the origin of slope the sensitivity, compared out of 100.",
  watchAr:"أخطاء شائعة: الخلط بين عرض النبضة ودورة عمل PWM للقدرة، وتجاوز مدى النبضة فيصطدم العمود بحدوده الميكانيكية.",
  watchEn:"Common mistakes: confusing pulse width with power PWM duty cycle, and exceeding the pulse range so the shaft hits its mechanical limits.",
  stepsAr:["شغّل الطاقة ولاحظ ذراع السيرفو على المنقلة.", "اضبط عرض النبضة على قيم من 600 إلى 2400 µs.", "اقرأ الزاوية واكتبها عند كل قيمة.", "افتح الرسم: الزاوية ضد الزيادة وميله الحساسية، ثم أنهِ."],
  stepsEn:["Switch on and watch the servo arm on the protractor.", "Set pulse width over values from 600 to 2400 µs.", "Read the angle and type it at each value.", "Open the graph: angle against increment, slope the sensitivity, then finish."]},
 prep:{
  methodAr:["شغّل الطاقة واضبط عرض النبضة.", "اقرأ الزاوية واكتبها.", "كرر عند ست قيم متباعدة ثم استخرج الحساسية من الميل."],methodEn:["Switch on and set the pulse width.", "Read the angle and type it.", "Repeat at six spread values, then extract sensitivity from the slope."],
  objAr:["فهم حلقة التغذية الراجعة في السيرفو.", "قياس خطية الموضع مع عرض النبضة واستخراج الحساسية."],objEn:["Understand the servo feedback loop.", "Measure position linearity with pulse width and extract sensitivity."],
  princAr:"الزاوية تتناسب مع زيادة عرض النبضة فوق حدها الأدنى، فرسمها ضد الزيادة خط ميله الحساسية بالدرجة لكل ميكروثانية.",princEn:"Angle is proportional to pulse-width increment above its minimum, so plotting it against increment gives a line of slope sensitivity in degrees per microsecond.",
  predQAr:"سيرفو حساسيته 0.10 درجة لكل ميكروثانية. زيادة نبضة 900 µs تديره؟",predQEn:"Servo sensitivity 0.10 degrees per microsecond. A 900 µs pulse increase turns it?",
  predOptsAr:["90 درجة", "9 درجات", "900 درجة"],predOptsEn:["90 degrees", "9 degrees", "900 degrees"],
  predVerdAr:["توقعك: 90 درجة، وهو الصواب من ضرب الحساسية في الزيادة.", "توقعك: 9 درجات، وأخطأت موضع العلامة العشرية.", "توقعك: 900 درجة، وخلطت وحدة الزمن بالزاوية."],predVerdEn:["Your prediction: 90 degrees, right from sensitivity times increment.", "Your prediction: 9 degrees; decimal place error.", "Your prediction: 900 degrees, confusing time unit with angle."],
  guideAr:"هدفك حساسية السيرفو من ميل رسم الزاوية ضد زيادة عرض النبضة.",guideEn:"Your goal is servo sensitivity from the slope of angle against pulse increment.",
  guideExAr:"افتح لوحة الرسم لترى الخط وخطوات تعويض الحساسية.",guideExEn:"Open the graph panel to see the line and sensitivity substitution."},
 theory:{
  sAr:"محرك السيرفو هو عضلة الروبوتات الصغيرة: لا تأمره بجهد بل بموضع، عبر نبضة يتكرر إرسالها خمسين مرة بالثانية ويحمل عرضها الأمر كاملًا.",
  sEn:"The servo motor is the muscle of small robots: you command it not with voltage but with position, through a pulse repeated fifty times per second whose width carries the whole command.",
  fx:"\\theta = \\theta_0 + s\\,(t_p - 600\\,\\mu s)",
  fpAr:"زاوية العمود تساوي الحساسية مضروبة في زيادة عرض النبضة فوق حدها الأدنى، فكل ميكروثانية إضافية تدير العمود كسرًا ثابتًا من الدرجة.",
  fpEn:"Shaft angle equals sensitivity times pulse-width increment above its minimum, so each extra microsecond turns the shaft a fixed fraction of a degree.",
  dAr:"حساسية كل سيرفو مخفية وتستخرجها من الميل، وعرض النبضة معلن بالميكروثانية، والزاوية تقرأ لأقرب نصف درجة.",
  dEn:"Each servo's sensitivity is hidden and extracted from the slope; pulse width is stated in microseconds and angle read to the nearest half degree.",
  derAr:"الاشتقاق: حلقة التغذية الراجعة تصفّر الفرق بين نبضة الأمر ونبضة الموضع المقاس بالمقاومة المتغيرة، فيستقر العمود حيث تتناسب زاويته خطيًا مع العرض.",
  derEn:"Derivation: the feedback loop nulls the difference between command pulse and position pulse from the potentiometer, so the shaft settles where its angle is linear in width.",
  expAr:"مثال محلول: حساسية 0.10 درجة لكل ميكروثانية ونبضة 1500 µs بزيادة 900 فوق الأدنى تعطي زاوية 90 درجة وهي وضع المنتصف الشهير.",
  expEn:"Worked example: sensitivity 0.10 degrees per microsecond and a 1500 µs pulse, increment 900 above minimum, give 90 degrees, the famous centre position.",
  aAr:"افتراضات النموذج: حمل خفيف لا يزيح العمود، وتغذية مستقرة، ونبضات ضمن المدى الميكانيكي الآمن.",
  aEn:"Model assumptions: a light load that does not deflect the shaft, stable supply, and pulses within the safe mechanical range.",
  mAr:"أخطاء شائعة: قيادة السيرفو بجهد متغير كمحرك عادي، والخلط بين تردد النبضات وعرضها فالأمر في العرض وحده.",
  mEn:"Common mistakes: driving a servo with varying voltage like an ordinary motor, and confusing pulse frequency with width when the command is in width alone."},
 quiz:[["أمر الموضع في السيرفو يحمله؟", ["عرض النبضة", "جهد التغذية", "تردد النبضات"], 0, "العرض وحده يحدد الموضع."], ["حساسية 0.09 وزيادة 1000 µs. الزاوية؟", ["90 درجة", "9 درجات", "0.09 درجة"], 0, "0.09 في 1000 يساوي 90."], ["داخل السيرفو يقيس الموضع؟", ["مقاومة متغيرة على العمود", "حساس حرارة", "عدّاد نبضات"], 0, "المقاومة المتغيرة تغذية راجعة."], ["ميل خط الزاوية ضد الزيادة هو؟", ["الحساسية", "عرض النبضة", "الزاوية القصوى"], 0, "الميل درجة لكل ميكروثانية."], ["نبضة المنتصف الشهيرة؟", ["1500 µs", "600 µs", "2400 µs"], 0, "المنتصف عند 1.5 ms."]],
 quizEn:[["Servo position command is carried by?", ["Pulse width", "Supply voltage", "Pulse frequency"], 0, "Width alone sets position."], ["Sensitivity 0.09, increment 1000 µs. Angle?", ["90 degrees", "9 degrees", "0.09 degrees"], 0, "0.09 times 1000 is 90."], ["Inside the servo, position is measured by?", ["A potentiometer on the shaft", "A temperature sensor", "A pulse counter"], 0, "The potentiometer is the feedback."], ["Slope of angle against increment is?", ["Sensitivity", "Pulse width", "Maximum angle"], 0, "Slope is degrees per microsecond."], ["The famous centre pulse?", ["1500 µs", "600 µs", "2400 µs"], 0, "Centre at 1.5 ms."]],
 choice:{"q": "سيرفو حساسيته 0.11 درجة لكل ميكروثانية ونبضته 2400 µs بزيادة 1800. الزاوية؟", "opts": ["198 درجة", "180 درجة", "110 درجات"], "ans": 0, "ex": "0.11 في 1800 يساوي 198 درجة."},
 choiceEn:{"q": "Servo sensitivity 0.11 deg/µs, pulse 2400 µs, increment 1800. Angle?", "opts": ["198 degrees", "180 degrees", "110 degrees"], "ans": 0, "ex": "0.11 times 1800 is 198 degrees."}
});
})();
