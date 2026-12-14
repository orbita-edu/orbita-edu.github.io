
"use strict";
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
var WK=window.ORB_WAVE_KIT;
window.__ORB101_EXPS=window.__ORB101_EXPS||[];
var EXPS=window.__ORB101_EXPS;

/* ================= 101: Centripetal force and circular motion ================= */
function txt(x,y,str,fill,size,anchor){
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||"middle")+'" font-size="'+(size||13)
    +'" font-weight="700" fill="'+(fill||"#c9d4de")+'">'+str+'</text>';
}
EXPS.push({
 n:101,lab:"ميكانيكا",lvl:1,spec:"mech",bookTag:"Serway · Circular motion",
 titleAr:"القوة المركزية والحركة الدائرية",
 titleEn:"Centripetal Force and Circular Motion",
 goalAr:"تدير كتلة مخفية القيمة على ذراع نصف قطرها المعلن 0.60 m، وتضبط سرعة الدوران المماسية على درجات متباعدة وتقرأ القوة المركزية على حساس القوة وتكتبها بنفسك. ترسم القوة مقابل مربع السرعة فيخرج ميل الخط بالكتلة مقسومة على نصف القطر، فتستخرج الكتلة المخفية وتقارنها بالمقبولة لهذا الجسم.",
 goalEn:"Rotate a mass of hidden value on an arm of stated radius 0.60 m, set the tangential speed at well-spread steps, read the centripetal force on the force sensor and type it yourself. Plot force against speed squared so the slope gives mass over radius, extracting the hidden mass and comparing it with the accepted value for this body.",
 topicsAr:["التسارع المركزي نحو المركز","القوة المركزية F = mv²/r","لماذا تتناسب القوة مع مربع السرعة","استخراج كتلة مخفية من ميل خط"],
 formula:"F = \\dfrac{m v^2}{r} \\qquad a_c = \\dfrac{v^2}{r}",
 settings:[1,1.5,2,2.5,3,3.5,4],setShort:"v",fmtX:function(x){return x.toFixed(1)+" m/s";},
 setTitleAr:"السرعة المماسية",setTitleEn:"Tangential speed",
 readTitle:"Centripetal force",readUnit:"N",readMin:0,readMax:14,res:0.01,scatter:0.004,
 samples:[
  {key:"a",m:0.20,nameAr:"الجسم أ",nameEn:"Body A"},
  {key:"b",m:0.30,nameAr:"الجسم ب",nameEn:"Body B"},
  {key:"c",m:0.40,nameAr:"الجسم ج",nameEn:"Body C"}],
 trueRead:function(sm,x){return sm.m*x*x/0.60;},
 pt:function(r){return{x:r.x*r.x,y:r.read};},
 graph:{xAr:"مربع السرعة v² (m²/s²)",xEn:"Speed squared v² (m²/s²)",
   yAr:"القوة المركزية F (N)",yEn:"Centripetal force F (N)",
   xMin:0,xMax:17,yMin:0,yMax:12,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : القوة المركزية ضد مربع السرعة",graphIntroEn:" : centripetal force against speed squared",
 colsAr:["القياس","السرعة v (m/s)","القوة F (N)","v² (m²/s²)","الحالة",""],
 colsEn:["Run","Speed v (m/s)","Force F (N)","v² (m²/s²)","Status",""],
 rowCells:function(r,i){return[i+1,r.x.toFixed(1),r.read.toFixed(2),(r.x*r.x).toFixed(2)];},
 tableAr:"، ونصف قطر الذراع معلن 0.60 m والقوة من كتابتك أنت، والرسم القوة ضد مربع السرعة وميله الكتلة على نصف القطر.",
 tableEn:", the arm radius stated at 0.60 m and the force typed by you, the graph of force against speed squared whose slope is mass over radius.",
 gateHintAr:"وزّع السرعات من 1.0 إلى 4.0 m/s حتى يمتد خط القوة ضد مربع السرعة بوضوح.",
 gateHintEn:"Spread the speeds from 1.0 to 4.0 m/s so the force against speed-squared line stretches out clearly.",
 ariaAr:"مساحة عمل الحركة الدائرية: ذراع دوّارة نصف قطرها المعلن 0.60 متر تحمل جسمًا مجهول الكتلة وحساس قوة، شغّل الطاقة بلمس مفتاحها، واضبط السرعة المماسية من الوسادات أو القائمة، واقرأ القوة المركزية واكتبها بالكيباد.",
 ariaEn:"The circular motion workspace: a rotating arm of stated radius 0.60 m carrying a body of unknown mass and a force sensor; tap the power switch on, set the tangential speed from the pads or menu, read the centripetal force and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط السرعة المماسية، واقرأ القوة المركزية على الحساس بعينك وسجّلها بالكيباد كما قرأتها عند ست سرعات مختلفة على الأقل.",
 hintEn:"Switch the power on, set the tangential speed, read the centripetal force on the sensor by eye and record it on the keypad exactly as read at six different speeds at least.",
 keypadAr:"اقرأ حساس القوة لأقرب 0.01 N واكتبه بنفسك؛ يتسجل كما كتبته ويدخل الجدول والرسم والاستخراج.",
 keypadEn:"Read the force sensor to the nearest 0.01 N and type it yourself; it is recorded exactly as typed into table, graph and extraction.",
 tick:function(b,sm,api){return !!b.on;},
 scene:function(p,b,sm,st){
   var s="";
   var cx=300,cy=250,R=150;
   var ang=st.on?((Date.now()/1000)*(st.x/0.60))%(2*Math.PI):-0.7;
   var bx=cx+R*Math.cos(ang),by=cy+R*Math.sin(ang)*0.62;
   s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+R+'" ry="'+(R*0.62)+'" fill="none" stroke="#3d5a73" stroke-width="2" stroke-dasharray="7 6"/>';
   s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+bx.toFixed(1)+'" y2="'+by.toFixed(1)+'" stroke="#c9d4de" stroke-width="7" stroke-linecap="round"/>';
   s+='<circle cx="'+cx+'" cy="'+cy+'" r="30" fill="#22303d" stroke="#5b7a94" stroke-width="2.5"/>';
   s+=txt(cx,cy-4,"MOTOR","#c9d4de",12);
   s+=txt(cx,cy+14,"r = 0.60 m","#8fb6d9",11);
   var tx=-Math.sin(ang),ty=Math.cos(ang)*0.62;
   var tl=Math.sqrt(tx*tx+ty*ty);tx/=tl;ty/=tl;
   if(st.on){
     s+='<line x1="'+bx.toFixed(1)+'" y1="'+by.toFixed(1)+'" x2="'+(bx+tx*64).toFixed(1)+'" y2="'+(by+ty*64).toFixed(1)+'" stroke="#5ef2c0" stroke-width="4"/>';
     s+=txt(bx+tx*84,by+ty*84,"v","#5ef2c0",16);
     var ix=(cx-bx),iy=(cy-by),il=Math.sqrt(ix*ix+iy*iy);ix/=il;iy/=iy;
     s+='<line x1="'+bx.toFixed(1)+'" y1="'+by.toFixed(1)+'" x2="'+(bx+ix*58).toFixed(1)+'" y2="'+(by+iy*58).toFixed(1)+'" stroke="#ffb454" stroke-width="4"/>';
     s+=txt(bx+ix*78,by+iy*78,"F","#ffb454",16);
   }
   s+='<circle cx="'+bx.toFixed(1)+'" cy="'+by.toFixed(1)+'" r="24" fill="#2e6f8e" stroke="#9fd4ef" stroke-width="2.5"/>';
   s+=txt(bx,by+5,"m","#ffffff",17);
   s+=H.box(p,60,86,230,58,L(sm.nameAr,sm.nameEn),L("كتلة مخفية تستخرج من الميل","hidden mass from the slope"));
   s+=disp(p,470,300,210,104,"FORCE SENSOR",st.on?st.read.toFixed(2):"- -","N · LC 0.01 N");
   s+=txt(180,404,st.on?("v = "+st.x.toFixed(1)+" m/s"):L("المحرك صامت","motor silent"),"#5ef2c0",15);
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"m",value:fit.slope*0.60,unit:"kg",accepted:sm.m};},
 xrows:function(fit,out,sm){return[
   ["ميل خط القوة ضد مربع السرعة، وهو الكتلة على نصف القطر","The slope of force against speed squared, mass over radius",
    "slope = "+fit.slope.toFixed(4)+" kg/m"],
   ["التعويض: الكتلة تساوي الميل في نصف القطر المعلن 0.60 m","Substituting: mass equals slope times the stated radius 0.60 m",
    "m = "+fit.slope.toFixed(4)+" × 0.60 = "+out.value.toFixed(3)+" kg"],
   ["مقطع الخط قريب من الصفر كما يجب: لا قوة مركزية بلا دوران","The intercept is near zero as it must be: no centripetal force without rotation",
    "intercept = "+fit.inter.toFixed(3)+" N"]];},
 explainAr:function(out,err,sm){return "أدرت "+sm.nameAr+" على ذراع نصف قطرها 0.60 m عند ست سرعات مختلفة على الأقل، وكتبت القوة المركزية بنفسك في كل مرة. رسم القوة ضد مربع السرعة أعطى خطًا ميله الكتلة على نصف القطر، فخرجت الكتلة "+out.value.toFixed(3)+" kg ضد المقبولة "+out.accepted.toFixed(2)+" kg بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: القوة المركزية لا تدفع الجسم للخارج، بل تشدّه للداخل باستمرار فتنحني سرعته في دائرة، وتكبر مع مربع السرعة لا مع السرعة نفسها.";},
 explainEn:function(out,err,sm){return "You rotated "+sm.nameEn+" on a 0.60 m arm at six different speeds at least, typing the centripetal force yourself each time. Plotting force against speed squared gave a line whose slope is mass over radius, yielding a mass of "+out.value.toFixed(3)+" kg against the accepted "+out.accepted.toFixed(2)+" kg with an error of "+err.toFixed(2)+" percent. The lesson: centripetal force does not push the body outward; it pulls it inward continuously so its velocity bends into a circle, growing with speed squared, not with speed itself.";},
 reportCols:{x:["السرعة v (m/s)","Speed v (m/s)"],read:["القوة F (N)","Force F (N)"]},
 instr:{
  aimAr:"استخراج كتلة جسم مخفية من ميل خط القوة المركزية ضد مربع السرعة عند نصف قطر معلن.",
  aimEn:"To extract a body's hidden mass from the slope of centripetal force against speed squared at a stated radius.",
  ideaAr:"الجسم الذي يدور بسرعة ثابتة المقدار يتسارع رغم ذلك، لأن اتجاه سرعته يتغير كل لحظة نحو المركز. هذا التسارع المركزي v²/r يحتاج قوة صافية نحو المركز F = mv²/r، فإذا ثبت نصف القطر تناسبت القوة مع مربع السرعة، وميل خطها ضد v² هو الكتلة على نصف القطر.",
  ideaEn:"A body circling at constant speed still accelerates, because its velocity direction changes every instant toward the centre. This centripetal acceleration v²/r needs a net inward force F = mv²/r, so at fixed radius force is proportional to speed squared, and its line against v² has slope mass over radius.",
  worksAr:"محرك يدير ذراعًا نصف قطرها المعلن 0.60 m تحمل الجسم، وحساس قوة في الذراع يقرأ الشد المركزي لأقرب 0.01 N. عند كل سرعة مماسية تقرأ الحساس وتكتبه بنفسك، والمنصة ترسم القوة ضد مربع السرعة وتستخرج الكتلة من الميل.",
  worksEn:"A motor turns an arm of stated radius 0.60 m carrying the body, and a force sensor in the arm reads the inward pull to the nearest 0.01 N. At each tangential speed you read the sensor and type it yourself; the bench plots force against speed squared and extracts the mass from the slope.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة الجانبية، والسرعة المماسية من وسادتي + و− أسفل المشهد أو بسحب المشهد أو من القائمة، والتسجيل يفتح الكيباد لتكتب القوة كما قرأتها.",
  movesEn:"Everything is by hand: power from its switch in the scene or the side menu, the tangential speed from the + and − pads at the foot of the scene, by dragging the scene, or from the menu, and recording opens the keypad to type the force as read.",
  stepsAr:["بدّل الجسم من قائمة العينات في الدوك، وصفوف كل جسم محفوظة كما تركتها، وإكمال أي جسم واحد يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى تدور الذراع ويعرض الحساس القوة.",
   "اضبط السرعة المماسية من الوسادات أو القائمة، واقرأ حساس القوة بعينك.",
   "سجّل القوة بالكيباد كما قرأتها، وكرر عند ست سرعات مختلفة على الأقل موزعة من 1.0 إلى 4.0 m/s؛ فالسرعة المكررة مستبعدة وسببها مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: القوة ضد مربع السرعة وخط ميله الكتلة على نصف القطر، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the body from the dock sample popover; every body keeps its own preserved rows, and completing any one body is enough.",
   "Switch the power on by tapping its switch in the scene until the arm rotates and the sensor shows the force.",
   "Set the tangential speed from the pads or the menu, and read the force sensor by eye.",
   "Record the force on the keypad exactly as read, and repeat at six different speeds at least spread from 1.0 to 4.0 m/s; a repeated speed is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: force against speed squared with a line whose slope is mass over radius, then press the finish button."],
  extractAr:"من أرقامك أنت: خط أفضل مطابقة لقواك ضد مربعات السرعات، ميله الكتلة على نصف القطر، فالكتلة هي الميل في 0.60 m، وتقارن بالمقبولة لهذا الجسم ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the best-fit line of your forces against speed squares, its slope mass over radius, so mass is the slope times 0.60 m, compared with the accepted value for this body with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: رسم القوة ضد السرعة نفسها لا مربعها فيخرج منحنى لا خط. والاعتقاد أن قوة طاردة تدفع الجسم للخارج، والحقيقة أن الشد للداخل هو وحده الموجود، وانقطاعه يطلق الجسم مماسيًا لا شعاعيًا. ونسيان ضرب الميل في نصف القطر عند استخراج الكتلة.",
  watchEn:"Common mistakes: plotting force against speed itself instead of its square, giving a curve not a line. Believing an outward centrifugal force pushes the body out, when the inward pull is the only real force and cutting it releases the body tangentially, not radially. Forgetting to multiply the slope by the radius when extracting the mass."},
 prep:{
  methodAr:["شغّل الطاقة واضبط السرعة المماسية.","اقرأ حساس القوة واكتبه بالكيباد كما قرأته.","كرر عند ست سرعات متباعدة وارسم القوة ضد مربع السرعة واستخرج الكتلة من الميل."],
  methodEn:["Switch the power on and set the tangential speed.","Read the force sensor and type it on the keypad as read.","Repeat at six spread speeds, plot force against speed squared and extract the mass from the slope."],
  objAr:["فهم التسارع المركزي رغم ثبات مقدار السرعة.","التحقق أن القوة تتناسب مع مربع السرعة.","استخراج كتلة مخفية من ميل خط."],
  objEn:["Understand centripetal acceleration despite constant speed magnitude.","Verify force proportional to speed squared.","Extract a hidden mass from a line slope."],
  princAr:"القوة المركزية تساوي الكتلة في مربع السرعة على نصف القطر، فرسمها ضد مربع السرعة عند نصف قطر ثابت خط مستقيم ميله الكتلة على نصف القطر.",
  princEn:"Centripetal force equals mass times speed squared over radius, so plotting it against speed squared at fixed radius is a straight line whose slope is mass over radius.",
  predQAr:"ضاعفنا سرعة دوران الجسم على الذراع نفسها. القوة المركزية؟",
  predQEn:"We double the body's rotation speed on the same arm. The centripetal force?",
  predOptsAr:["تتضاعف مرتين","تتضاعف أربع مرات","تبقى كما هي"],
  predOptsEn:["Doubles","Quadruples","Stays the same"],
  predVerdAr:["توقعك: تتضاعف مرتين. القوة تتناسب مع مربع السرعة، فمضاعفة السرعة تضرب القوة في أربعة لا في اثنين.",
   "توقعك: تتضاعف أربع مرات، وهو الصواب: F تتناسب مع v²، فسرعة مضاعفة تعني قوة أربعة أضعاف.",
   "توقعك: تبقى كما هي. ثبات مقدار السرعة لا يعني انعدام التسارع؛ اتجاهها يتغير نحو المركز ويحتاج قوة تكبر مع مربع السرعة."],
  predVerdEn:["Your prediction: doubles. Force is proportional to speed squared, so doubling speed multiplies force by four, not two.",
   "Your prediction: quadruples, and that is right: F is proportional to v², so double speed means four times the force.",
   "Your prediction: stays the same. Constant speed magnitude does not mean zero acceleration; its direction turns toward the centre, needing a force growing with speed squared."],
  guideAr:"هدفك كتلة الجسم المخفية من ميل رسم القوة المركزية ضد مربع السرعة، مضروبًا في نصف القطر المعلن 0.60 m.",
  guideEn:"Your goal is the body's hidden mass from the slope of centripetal force against speed squared, times the stated radius 0.60 m.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك وخط القوة ضد مربع السرعة وخطوات التعويض للكتلة.",
  guideExEn:"Open the graph and extraction panel to see your points, the force against speed-squared line and the substitution steps for the mass."},
 theory:{
  sAr:"الحركة الدائرية المنتظمة خادعة في بساطتها: مقدار السرعة ثابت، ومع ذلك الجسم يتسارع كل لحظة لأن اتجاه سرعته يدور نحو مركز الدائرة. هذا التسارع المركزي يحتاج قوة صافية نحو المركز، هي في تجربتنا شد الذراع الدوّارة المقاس بحساس قوة. القانون F = mv²/r يربط القوة بالكتلة ومربع السرعة ونصف القطر، وهو القانون نفسه الذي يحكم انعطاف سيارة ودوران قمر حول كوكب. في هذه التجربة نصف القطر معلن 0.60 m والكتلة مخفية، وتستخرجها من ميل خط القوة ضد مربع السرعة.",
  sEn:"Uniform circular motion is deceptively simple: the speed magnitude is constant, yet the body accelerates every instant because its velocity direction turns toward the circle's centre. This centripetal acceleration needs a net inward force, here the rotating arm's pull measured by a force sensor. The law F = mv²/r links force to mass, speed squared and radius, the same law governing a turning car and a moon orbiting a planet. In this experiment the radius is stated at 0.60 m and the mass is hidden, extracted from the slope of force against speed squared.",
  fx:"F = \\dfrac{m v^2}{r} \\qquad a_c = \\dfrac{v^2}{r} = \\omega^2 r",
  fpAr:"القوة المركزية = الكتلة × مربع السرعة ÷ نصف القطر، والتسارع المركزي نحو المركز",
  fpEn:"Centripetal force = mass × speed squared ÷ radius, the centripetal acceleration pointing to the centre",
  dAr:"السرعة المماسية v بالمتر لكل ثانية على طول المماس، ونصف القطر r معلن على الذراع 0.60 m، والقوة F بالنيوتن يقرأها الحساس لأقرب 0.01 N. الكتلة m بالكيلوجرام مخفية حتى الاستخراج. سهم السرعة في المشهد مماسي دائمًا، وسهم القوة شعاعي للداخل دائمًا، والتعامد بينهما هو سر ثبات مقدار السرعة مع تغير اتجاهها: القوة لا تبذل شغلًا لأنها عمودية على الحركة.",
  dEn:"Tangential speed v in metres per second along the tangent, radius r stated on the arm at 0.60 m, and force F in newtons read by the sensor to the nearest 0.01 N. Mass m in kilograms stays hidden until extraction. The velocity arrow in the scene is always tangential and the force arrow always radially inward, and their perpendicularity is why speed magnitude stays constant while direction changes: the force does no work because it is perpendicular to the motion.",
  derAr:"اشتقاق التسارع المركزي: في زمن قصير يدور متجه السرعة بزاوية صغيرة، ويكون تغيره متجهًا نحو المركز مقداره v في الزاوية. والزاوية نفسها هي طول القوس على نصف القطر، والقوس هو السرعة في الزمن، فيخرج التسارع v²/r نحو المركز. بضربه في الكتلة من قانون نيوتن الثاني تخرج القوة المركزية mv²/r. لاحظ التربيع: مضاعفة السرعة تربّع القوة، ولهذا تكون المنعطفات السريعة خطرة بغير تناسب مع السرعة.",
  derEn:"Deriving centripetal acceleration: in a short time the velocity vector turns through a small angle, and its change points toward the centre with magnitude v times the angle. The angle itself is arc length over radius, and the arc is speed times time, giving acceleration v²/r toward the centre. Multiplying by mass through Newton's second law gives the centripetal force mv²/r. Note the square: doubling speed quadruples the force, which is why fast turns are dangerous out of proportion to speed.",
  expAr:"مثال محلول خطوة بخطوة: جسم كتلته 0.30 kg على ذراع نصف قطرها 0.60 m بسرعة 2.0 m/s. القوة = 0.30×4.0/0.60 = 2.00 N. عند سرعة 4.0 m/s تصبح 0.30×16/0.60 = 8.00 N، أربعة أضعاف لمضاعفة واحدة في السرعة. ميل خط القوة ضد مربع السرعة بين النقطتين (8.00−2.00)/(16−4) = 0.50 kg/m، وضربه في نصف القطر 0.60 يعيد الكتلة 0.30 kg كما يجب.",
  expEn:"Worked example, step by step: a 0.30 kg body on a 0.60 m arm at 2.0 m/s. Force = 0.30×4.0/0.60 = 2.00 N. At 4.0 m/s it becomes 0.30×16/0.60 = 8.00 N, four times for one doubling of speed. The slope of force against speed squared between the points is (8.00−2.00)/(16−4) = 0.50 kg/m, and times the radius 0.60 returns the mass 0.30 kg as it must.",
  aAr:"افتراضات النموذج وحدوده: الذراع صلبة ونصف قطرها ثابت لا يتمدد مع القوة، والاحتكاك في المحور مهمل فلا قوة مماسية تسرّع الجسم أو تبطئه، والجسم نقطة مادية كتلتها مركزة عند نصف القطر المعلن. عند سرعات أعلى بكثير يتمدد الذراع ويتغير نصف القطر الفعلي، وعندها ينحني خط القوة ضد مربع السرعة عن استقامته.",
  aEn:"Assumptions and limits: the arm is rigid with constant radius that does not stretch under force, axle friction is negligible so no tangential force speeds or slows the body, and the body is a point mass concentrated at the stated radius. At much higher speeds the arm stretches and the effective radius changes, bending the force against speed-squared line away from straight.",
  mAr:"أخطاء شائعة: اختراع قوة طاردة مركزية تدفع الجسم للخارج في إطار المختبر، والحقيقة أن الإحساس بالانضغاط للخارج هو قصور الجسم الذاتي بينما القوة الحقيقية الوحيدة للداخل. ورسم القوة ضد السرعة لا مربعها. والخلط بين السرعة المماسية والسرعة الزاوية في التعويض. ونسيان أن انقطاع الذراع يطلق الجسم على المماس لا على امتداد نصف القطر.",
  mEn:"Common mistakes: inventing a centrifugal force pushing the body outward in the laboratory frame, when the outward-pressed feeling is the body's inertia while the only real force points inward. Plotting force against speed instead of its square. Confusing tangential speed with angular speed in substitution. Forgetting that a snapped arm releases the body along the tangent, not along the radius."},
 quiz:[
  ["جسم كتلته 0.30 kg يدور على نصف قطر 0.60 m بسرعة 2.0 m/s. القوة المركزية؟",["2.00 N","1.00 N","4.00 N"],0,"F = mv²/r = 0.30×4.0/0.60 = 2.00 N."],
  ["ليه القوة ضد مربع السرعة خط مستقيم وضد السرعة نفسها منحنى؟",["لأن القوة تتناسب مع v² لا مع v","لأن الحساس غير خطي","لأن نصف القطر يتغير"],0,"القانون F = mv²/r: التربيع في السرعة يجعل الرسم ضد v² خطًا ميله m/r."],
  ["انقطعت الذراع فجأة أثناء الدوران. الجسم ينطلق؟",["شعاعيًا للخارج","على المماس في اتجاه سرعته","نحو المركز"],1,"لا قوة بعد الانقطاع، فيكمل الجسم بسرعته المماسية في خط مستقيم."],
  ["ميل خط القوة ضد مربع السرعة 0.50 N·s²/m² ونصف القطر 0.60 m. الكتلة؟", ["0.30 kg", "0.83 kg", "1.20 kg"], 0, "الميل = m/r، فالكتلة = الميل × r = 0.50×0.60 = 0.30 kg."],
  ["جسم سرعته المماسية 3.0 m/s على نصف قطر 0.60 m. سرعته الزاوية؟", ["5.0 rad/s", "1.8 rad/s", "0.20 rad/s"], 0, "ω = v/r = 3.0/0.60 = 5.0 rad/s."]],
 quizEn:[
  ["A 0.30 kg body circles at radius 0.60 m with speed 2.0 m/s. The centripetal force is?",["2.00 N","1.00 N","4.00 N"],0,"F = mv²/r = 0.30×4.0/0.60 = 2.00 N."],
  ["Why is force against speed squared a straight line but against speed itself a curve?",["Force is proportional to v², not v","The sensor is nonlinear","The radius changes"],0,"The law F = mv²/r: the square makes the plot against v² a line of slope m/r."],
  ["The arm snaps suddenly during rotation. The body flies off?",["Radially outward","Along the tangent in its velocity direction","Toward the centre"],1,"With no force after the snap, the body continues with its tangential velocity in a straight line."],
  ["The slope of force against speed squared is 0.50 N·s²/m² and the radius is 0.60 m. The mass is?", ["0.30 kg", "0.83 kg", "1.20 kg"], 0, "Slope = m/r, so m = slope × r = 0.50×0.60 = 0.30 kg."],
  ["A body moves tangentially at 3.0 m/s on a 0.60 m radius. Its angular speed is?", ["5.0 rad/s", "1.8 rad/s", "0.20 rad/s"], 0, "ω = v/r = 3.0/0.60 = 5.0 rad/s."]],
 choice:{q:"جسم كتلته 0.40 kg على نصف قطر 0.60 m بسرعة 3.0 m/s. القوة المركزية؟",opts:["6.00 N","2.00 N","12.00 N"],ans:0,
  ex:"F = mv²/r = 0.40×9.0/0.60 = 6.00 N."},
 choiceEn:{q:"A 0.40 kg body at radius 0.60 m with speed 3.0 m/s. The centripetal force is?",opts:["6.00 N","2.00 N","12.00 N"],ans:0,
  ex:"F = mv²/r = 0.40×9.0/0.60 = 6.00 N."}
});
})();
