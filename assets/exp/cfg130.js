"use strict";
/* Book-course experiment 130 (added 2026-12-13): full bench on the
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
 n:130,lab:"أساسيات إضافية",lvl:1,spec:"electronics",bookTag:"Arduino · DC Motor",
 titleAr:"محرك تيار مستمر: PWM والسرعة ومنطقة الموت",
 titleEn:"DC Motor: PWM, Speed and Dead Zone",
 goalAr:"تقود محرك تيار مستمر بإشارة PWM دورة عملها تضبطها على نسب معلنة متباعدة، وتقرأ سرعة دورانه على مقياس سرعة وتكتبها بنفسك. ترسم السرعة مقابل دورة العمل فيخرج ميل الخط بثابت سرعة المحرك ومقطعه بمنطقة الموت المعلنة، وتقارن الثابت بالمقبول.",
 goalEn:"Drive a DC motor with a PWM signal whose duty cycle you set over well-spread stated percentages, read its rotational speed on a tachometer and type it yourself. Plot speed against duty cycle: the slope is the motor speed constant and the intercept reveals the stated dead zone; compare the constant with the accepted value.",
 topicsAr:["قيادة المحرك بـPWM", "متوسط الجهد يحدد السرعة", "منطقة الموت والاحتكاك الساكن", "استخراج ثابت السرعة من ميل خط"],
 formula:"n = k_n\\,(D - D_0) \\qquad D_0 = 12\\%",
 settings:[20, 30, 40, 50, 60, 70, 80, 90, 100],setShort:"D",fmtX:function(x){return x.toFixed(0)+" %";},
 setTitleAr:"دورة عمل PWM",setTitleEn:"PWM duty cycle",
 readTitle:"Rotational speed",readUnit:"rpm",readMin:0,readMax:4500,res:1,scatter:0.004,
 samples:[
  {key:"a",v:28,nameAr:"المحرك أ",nameEn:"Motor A"},
  {key:"b",v:36,nameAr:"المحرك ب",nameEn:"Motor B"},
  {key:"c",v:45,nameAr:"المحرك ج",nameEn:"Motor C"},
 ],
 trueRead:function(sm,x){return sm.v*Math.max(x-12,0);},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"دورة العمل D (%)",xEn:"Duty cycle D (%)",yAr:"السرعة n (rpm)",yEn:"Speed n (rpm)",xMin:0,xMax:105,yMin:0,yMax:4200,xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : سرعة الدوران ضد دورة العمل",graphIntroEn:" : rotational speed against duty cycle",
 colsAr:["القياس", "دورة العمل D (%)", "السرعة n (rpm)", "n/(D−12)", "الحالة", ""],colsEn:["Run", "Duty cycle D (%)", "Speed n (rpm)", "n/(D−12)", "Status", ""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(0),(r.read/Math.max(r.x-12,1)).toFixed(2)];},
 tableAr:"، والدورة من ضبطك والسرعة من كتابتك أنت، والرسم السرعة ضد الدورة وميله ثابت السرعة ومقطعه منطقة الموت.",tableEn:", duty cycle from your setting and speed typed by you, the graph of speed against duty whose slope is the speed constant and intercept the dead zone.",
 gateHintAr:"وزّع دورة العمل من 20 إلى 100 بالمئة حتى يظهر الخط ومقطعه السالب بوضوح.",gateHintEn:"Spread duty cycle from 20 to 100 percent so the line and its negative intercept show clearly.",
 ariaAr:"مساحة عمل محرك التيار المستمر: لوحة قيادة ومحرك ومقياس سرعة. شغّل الطاقة، واضبط دورة العمل، واقرأ السرعة واكتبها.",ariaEn:"The DC motor workspace: driver board, motor and tachometer. Switch on, set duty cycle, read speed and type it.",
 hintAr:"شغّل الطاقة، واضبط دورة العمل، واقرأ سرعة الدوران واكتبها عند ست نسب مختلفة على الأقل.",hintEn:"Switch the power on, set the duty cycle, read the rotational speed and type it at six different percentages at least.",
 keypadAr:"اقرأ السرعة على مقياس السرعة لأقرب 1 rpm واكتبها بنفسك.",keypadEn:"Read the speed on the tachometer to the nearest 1 rpm and type it yourself.",
 scene:function(p,b,sm,st){
   var s="";var spd=st.on?st.read:0;
   s+=H.box(p,30,110,180,120,"PWM DRIVER","H-bridge");s+=H.led(120,206,st.on,"#5ef2c0");
   s+='<rect x="30" y="248" width="220" height="14" fill="#20262d" stroke="#9fb0bd"/>'
     +'<rect x="30" y="248" width="'+(st.x*2.2)+'" height="14" fill="#5ef2c0" opacity="'+(st.on?0.95:0.25)+'"/>'
     +txt(140,286,"duty = "+st.x+" % · dead zone 12 %","#f0b93e",12);
   s+='<circle cx="440" cy="185" r="78" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.6"/>';
   for(var i=0;i<3;i++){var aa=i*2.094+spd*0.004;
     s+='<line x1="440" y1="185" x2="'+(440+66*Math.cos(aa))+'" y2="'+(185+66*Math.sin(aa))+'" stroke="#5ef2c0" stroke-width="8" stroke-linecap="round" opacity="'+(st.on?0.9:0.3)+'"/>';}
   s+='<circle cx="440" cy="185" r="18" fill="#20262d" stroke="#9fb0bd"/>'+txt(440,292,"DC MOTOR","#c9d4de",12.5);
   s+=disp(p,540,120,150,104,"TACHOMETER",st.on?st.read.toFixed(0):"— —","rpm · LC 1");
   s+=H.box(p,30,330,380,56,L("تحت 12 بالمئة لا يدور المحرك","BELOW 12 PERCENT IT WILL NOT TURN"),L("الاحتكاك الساكن يبتلع العزم الصغير","static friction swallows small torque"));
   s+=psuBox(p,st.on);return s;
 },
 fromFit:function(fit,sm){return{sym:"kn",value:fit.slope,unit:"rpm/%",accepted:sm.v};},
 xrows:function(fit,out,sm){return[
   ["ميل خط السرعة ضد دورة العمل","The slope of speed against duty cycle","slope = "+fit.slope.toFixed(3)+" rpm/%"],
   ["مقطع الخط السالب، ومنه منطقة الموت","The negative intercept, giving the dead zone","intercept = "+fit.inter.toFixed(1)],
   ["التعويض: ثابت سرعة المحرك من الميل","Substituting: motor speed constant from the slope","kn = "+out.value.toFixed(2)+" rpm/%"]];},
 explainAr:function(out,err,sm){return "غيّرت دورة العمل وقرأت سرعة الدوران وكتبتها بنفسك عند ست نسب مختلفة على الأقل. رسم السرعة ضد الدورة أعطى خطًا ميله ثابت السرعة "+out.value.toFixed(2)+" rpm لكل بالمئة ضد المقبول "+out.accepted+" بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: متوسط جهد PWM يقود السرعة خطيًا بعد تجاوز منطقة الموت.";},
 explainEn:function(out,err,sm){return "You varied the duty cycle and read and typed the rotational speed yourself at six different percentages at least. Plotting speed against duty gave a line whose slope is the speed constant "+out.value.toFixed(2)+" rpm per percent against the accepted "+out.accepted+", an error of "+err.toFixed(2)+" percent. The lesson: average PWM voltage drives speed linearly once the dead zone is passed.";},
 reportCols:{x:["دورة العمل D (%)","Duty cycle D (%)"],read:["السرعة n (rpm)","Speed n (rpm)"]},
 instr:{
  aimAr:"استخراج ثابت سرعة محرك تيار مستمر من ميل خط السرعة ضد دورة عمل PWM.",
  aimEn:"To extract a DC motor's speed constant from the slope of speed against PWM duty cycle.",
  ideaAr:"إشارة PWM تقطع التغذية بسرعة فيرى المحرك متوسط جهد يتناسب مع دورة العمل، وسرعته تتناسب مع المتوسط بعد أن يتغلب العزم على الاحتكاك الساكن.",
  ideaEn:"PWM chops the supply rapidly so the motor sees an average voltage proportional to duty cycle, and its speed follows that average once torque overcomes static friction.",
  worksAr:"منطقة الموت معلنة 12 بالمئة لا يدور تحتها المحرك، والدورة معلنة بالنسبة، ومقياس السرعة يعرض الدوران لأقرب دورة بالدقيقة.",
  worksEn:"The dead zone is stated 12 percent below which the motor will not turn, duty is stated in percent, and the tachometer shows speed to the nearest rpm.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها، والدورة من الوسادات أو القائمة، والقراءة بالكيباد.",
  movesEn:"Everything is by hand: power from its switch, duty cycle from pads or menu, reading on the keypad.",
  extractAr:"من أرقامك أنت: السرعة ضد الدورة خط ميله ثابت السرعة ومقطعه السالب يكشف منطقة الموت، ودرجة من مئة.",
  extractEn:"From your own numbers: speed against duty is a line of slope the speed constant whose negative intercept reveals the dead zone, out of 100.",
  watchAr:"أخطاء شائعة: توقع دوران عند أي دورة صغيرة، والخلط بين دورة عمل القدرة ونبضة موضع السيرفو.",
  watchEn:"Common mistakes: expecting rotation at any small duty, and confusing power duty cycle with the servo position pulse.",
  stepsAr:["شغّل الطاقة ولاحظ المحرك يدور فوق منطقة الموت.", "اضبط دورة العمل على نسب من 20 إلى 100 بالمئة.", "اقرأ السرعة واكتبها عند كل نسبة.", "افتح الرسم: السرعة ضد الدورة وميله ثابت السرعة، ثم أنهِ."],
  stepsEn:["Switch on and watch the motor turn above the dead zone.", "Set duty cycle over percentages from 20 to 100.", "Read the speed and type it at each percentage.", "Open the graph: speed against duty, slope the speed constant, then finish."]},
 prep:{
  methodAr:["شغّل الطاقة واضبط دورة العمل.", "اقرأ السرعة واكتبها.", "كرر عند ست نسب متباعدة ثم استخرج ثابت السرعة من الميل."],methodEn:["Switch on and set the duty cycle.", "Read the speed and type it.", "Repeat at six spread percentages, then extract the speed constant from the slope."],
  objAr:["فهم قيادة المحرك بمتوسط جهد PWM.", "قياس خطية السرعة ومنطقة الموت واستخراج الثابت."],objEn:["Understand motor drive by average PWM voltage.", "Measure speed linearity and dead zone, extracting the constant."],
  princAr:"السرعة تساوي ثابت السرعة مضروبًا في دورة العمل فوق منطقة الموت، فرسمها ضد الدورة خط ميله الثابت.",princEn:"Speed equals the speed constant times duty cycle above the dead zone, so plotting it against duty gives a line of slope the constant.",
  predQAr:"محرك منطقة موته 12 بالمئة ودورته 10 بالمئة. يدور؟",predQEn:"Motor dead zone 12 percent, duty 10 percent. Does it turn?",
  predOptsAr:["لا يدور", "يدور ببطء", "يدور بأقصى سرعة"],predOptsEn:["It does not turn", "It turns slowly", "It turns at full speed"],
  predVerdAr:["توقعك: لا يدور، وهو الصواب فالعزم دون الاحتكاك الساكن.", "توقعك: يدور ببطء، لكن تحت منطقة الموت العزم لا يكسر السكون.", "توقعك: أقصى سرعة، ولا علاقة لها بدورة صغيرة."],predVerdEn:["Your prediction: it does not turn, right since torque is below static friction.", "Your prediction: turns slowly, but below the dead zone torque cannot break rest.", "Your prediction: full speed, unrelated to a small duty."],
  guideAr:"هدفك ثابت سرعة المحرك من ميل رسم السرعة ضد دورة العمل، والمقطع يكشف منطقة الموت.",guideEn:"Your goal is the motor speed constant from the slope of speed against duty; the intercept reveals the dead zone.",
  guideExAr:"افتح لوحة الرسم لترى الخط وخطوات تعويض الثابت.",guideExEn:"Open the graph panel to see the line and constant substitution."},
 theory:{
  sAr:"محرك التيار المستمر سرعته ابنة جهده: كلما زاد متوسط الجهد زادت السرعة خطيًا تقريبًا. وPWM يصنع متوسطًا قابلًا للضبط دون حرق قدرة في مقاومة متغيرة.",
  sEn:"A DC motor's speed is the child of its voltage: the higher the average voltage, the higher the speed, near-linearly. PWM makes an adjustable average without burning power in a variable resistor.",
  fx:"n = k_n\\,(D - D_0) \\qquad D_0 = 12\\%",
  fpAr:"السرعة تساوي ثابت سرعة المحرك مضروبًا في دورة العمل فوق منطقة الموت، فكل بالمئة إضافية تضيف مقدارًا ثابتًا من الدورات بالدقيقة.",
  fpEn:"Speed equals the motor speed constant times duty cycle above the dead zone, so each extra percent adds a fixed number of revolutions per minute.",
  dAr:"ثابت كل محرك مخفي وتستخرجه من الميل، ومنطقة الموت معلنة 12 بالمئة، والسرعة تقرأ لأقرب دورة بالدقيقة.",
  dEn:"Each motor's constant is hidden and extracted from the slope; dead zone is stated 12 percent and speed read to the nearest rpm.",
  derAr:"الاشتقاق: القوة الدافعة العكسية تتناسب مع السرعة وتوازن متوسط الجهد مطروحًا منه هبوط المقاومة، فيخرج تناسب خطي بين السرعة والدورة بعد عتبة الاحتكاك.",
  derEn:"Derivation: back EMF is proportional to speed and balances average voltage minus resistance drop, giving linear proportionality between speed and duty after the friction threshold.",
  expAr:"مثال محلول: ثابت 36 دورة بالدقيقة لكل بالمئة ودورة 62 بالمئة فوق موت 12 تعطي سرعة 36 في 50 تساوي 1800 دورة بالدقيقة.",
  expEn:"Worked example: constant 36 rpm per percent and duty 62 percent above a 12 percent dead zone give speed 36 times 50, that is 1800 rpm.",
  aAr:"افتراضات النموذج: حمل ثابت، وتغذية مستقرة، وتردد PWM عالٍ بحيث لا يتموّج التيار كثيرًا.",
  aEn:"Model assumptions: constant load, stable supply, and PWM frequency high enough that current ripple is small.",
  mAr:"أخطاء شائعة: تجاهل منطقة الموت فيتوقع دوران عند دورات صغيرة، والخلط بين ثابت السرعة وثابت العزم فهما وجهان لنفس المحرك بوحدات مختلفة.",
  mEn:"Common mistakes: ignoring the dead zone and expecting rotation at small duties, and confusing speed constant with torque constant, two faces of one motor in different units."},
 quiz:[["منطقة الموت سببها؟", ["الاحتكاك الساكن", "ضعف المغناطيس", "تردد PWM"], 0, "العزم الصغير لا يكسر السكون."], ["ثابت 30 ودورة 52 وموت 12. السرعة؟", ["1200 rpm", "1560 rpm", "400 rpm"], 0, "30 في 40 يساوي 1200."], ["متوسط جهد PWM يتناسب مع؟", ["دورة العمل", "التردد وحده", "الحمل"], 0, "المتوسط الدورة في التغذية."], ["ميل خط السرعة ضد الدورة هو؟", ["ثابت السرعة", "منطقة الموت", "العزم"], 0, "الميل دورات لكل بالمئة."], ["القوة الدافعة العكسية تتناسب مع؟", ["السرعة", "الحمل وحده", "الحرارة"], 0, "هي مولد المحرك الداخلي."]],
 quizEn:[["Dead zone is caused by?", ["Static friction", "Weak magnet", "PWM frequency"], 0, "Small torque cannot break rest."], ["Constant 30, duty 52, dead zone 12. Speed?", ["1200 rpm", "1560 rpm", "400 rpm"], 0, "30 times 40 is 1200."], ["Average PWM voltage is proportional to?", ["Duty cycle", "Frequency alone", "Load"], 0, "Average is duty times supply."], ["Slope of speed against duty is?", ["Speed constant", "Dead zone", "Torque"], 0, "Slope is rpm per percent."], ["Back EMF is proportional to?", ["Speed", "Load alone", "Temperature"], 0, "It is the motor's internal generator."]],
 choice:{"q": "محرك ثابت سرعته 45 وموت 12 ودورته 100 بالمئة. السرعة؟", "opts": ["3960 rpm", "4500 rpm", "540 rpm"], "ans": 0, "ex": "45 في 88 يساوي 3960 دورة بالدقيقة."},
 choiceEn:{"q": "Motor constant 45, dead zone 12, duty 100 percent. Speed?", "opts": ["3960 rpm", "4500 rpm", "540 rpm"], "ans": 0, "ex": "45 times 88 is 3960 rpm."}
});
})();
