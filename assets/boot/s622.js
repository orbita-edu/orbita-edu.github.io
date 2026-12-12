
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
   var ang=st.on?(Date.now()/900)%(2*Math.PI):-0.7;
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
   s+=disp(p,470,300,210,104,"FORCE SENSOR",st.on?st.read.toFixed(2):"— —","N · LC 0.01 N");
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
 explainEn:function(out,err,sm){return "You rotated "+sm.nameEn.toLowerCase()+" on a 0.60 m arm at six different speeds at least, typing the centripetal force yourself each time. Plotting force against speed squared gave a line whose slope is mass over radius, yielding a mass of "+out.value.toFixed(3)+" kg against the accepted "+out.accepted.toFixed(2)+" kg with an error of "+err.toFixed(2)+" percent. The lesson: centripetal force does not push the body outward; it pulls it inward continuously so its velocity bends into a circle, growing with speed squared, not with speed itself.";},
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
  ["انقطعت الذراع فجأة أثناء الدوران. الجسم ينطلق؟",["شعاعيًا للخارج","على المماس في اتجاه سرعته","نحو المركز"],1,"لا قوة بعد الانقطاع، فيكمل الجسم بسرعته المماسية في خط مستقيم."]],
 quizEn:[
  ["A 0.30 kg body circles at radius 0.60 m with speed 2.0 m/s. The centripetal force is?",["2.00 N","1.00 N","4.00 N"],0,"F = mv²/r = 0.30×4.0/0.60 = 2.00 N."],
  ["Why is force against speed squared a straight line but against speed itself a curve?",["Force is proportional to v², not v","The sensor is nonlinear","The radius changes"],0,"The law F = mv²/r: the square makes the plot against v² a line of slope m/r."],
  ["The arm snaps suddenly during rotation. The body flies off?",["Radially outward","Along the tangent in its velocity direction","Toward the centre"],1,"With no force after the snap, the body continues with its tangential velocity in a straight line."]],
 choice:{q:"جسم كتلته 0.40 kg على نصف قطر 0.60 m بسرعة 3.0 m/s. القوة المركزية؟",opts:["6.00 N","2.00 N","12.00 N"],ans:0,
  ex:"F = mv²/r = 0.40×9.0/0.60 = 6.00 N."},
 choiceEn:{q:"A 0.40 kg body at radius 0.60 m with speed 3.0 m/s. The centripetal force is?",opts:["6.00 N","2.00 N","12.00 N"],ans:0,
  ex:"F = mv²/r = 0.40×9.0/0.60 = 6.00 N."}
});

/* ================= 102: AC circuits — impedance and phase ================= */
EXPS.push({
 n:102,lab:"كهربية ومغناطيسية",lvl:1,spec:"elec",bookTag:"Floyd · AC",
 titleAr:"دوائر التيار المتردد: الممانعة والطور",
 titleEn:"AC Circuits: Impedance and Phase",
 goalAr:"تغذّي ملفًا مخفي الحث على التوالي مع مقاومة معلنة 100 Ω من مولد سعته المعلنة 5.0 V، وتغيّر التردد على درجات متباعدة وتقرأ سعة التيار على الأميتر وتكتبها بنفسك. ترسم مربع الممانعة الكلية مقابل مربع التردد فيخرج ميل الخط بحت الملف، وتلاحظ على الأوسيلوسكوب طور التيار متأخرًا عن الجهد.",
 goalEn:"Feed a coil of hidden inductance in series with a stated 100 ohm resistor from a generator of stated amplitude 5.0 V, step the frequency over well-spread values, read the current amplitude on the ammeter and type it yourself. Plot squared total impedance against squared frequency so the slope gives the coil inductance, watching on the oscilloscope the current phase lagging the voltage.",
 topicsAr:["المفاعلة الحثية XL = 2πfL","الممانعة الكلية في دائرة RL","طور التيار المتأخر عن الجهد","استخراج الحث من ميل خط"],
 formula:"Z^2 = R^2 + (2\\pi f L)^2 \\qquad \\tan\\varphi = \\dfrac{2\\pi f L}{R}",
 settings:[100,200,350,500,750,1000,1400,2000],setShort:"f",fmtX:function(x){return x+" Hz";},
 setTitleAr:"تردد المولد",setTitleEn:"Generator frequency",
 readTitle:"Current amplitude",readUnit:"mA",readMin:0,readMax:80,res:0.1,scatter:0.004,
 samples:[
  {key:"a",Lmh:10,nameAr:"الملف أ",nameEn:"Coil A"},
  {key:"b",Lmh:22,nameAr:"الملف ب",nameEn:"Coil B"},
  {key:"c",Lmh:47,nameAr:"الملف ج",nameEn:"Coil C"}],
 trueRead:function(sm,x){var XL=2*Math.PI*x*sm.Lmh/1000;
   return 5.0/Math.sqrt(100*100+XL*XL)*1000;},
 pt:function(r){var Z=5.0/(r.read/1000);return{x:r.x*r.x/1e6,y:Z*Z/1000};},
 graph:{xAr:"مربع التردد f² (10⁶ Hz²)",xEn:"Frequency squared f² (10⁶ Hz²)",
   yAr:"مربع الممانعة Z² (10³ Ω²)",yEn:"Impedance squared Z² (10³ Ω²)",
   xMin:0,xMax:4.2,yMin:0,yMax:380,
   xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : مربع الممانعة ضد مربع التردد",graphIntroEn:" : squared impedance against squared frequency",
 colsAr:["القياس","التردد f (Hz)","التيار I (mA)","الممانعة Z (Ω)","الحالة",""],
 colsEn:["Run","Frequency f (Hz)","Current I (mA)","Impedance Z (Ω)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(1),(5.0/(r.read/1000)).toFixed(0)];},
 tableAr:"، والتردد من ضبطك والتيار من كتابتك أنت، والرسم مربع الممانعة ضد مربع التردد وميله مربع 2πL ومقطعه مربع المقاومة المعلنة.",
 tableEn:", the frequency from your setting and the current typed by you, the graph of squared impedance against squared frequency whose slope is (2 pi L) squared and intercept the stated resistance squared.",
 gateHintAr:"وزّع الترددات من 100 إلى 2000 هرتز حتى تكبر المفاعلة بوضوح فوق المقاومة.",
 gateHintEn:"Spread the frequencies from 100 to 2000 Hz so the reactance grows clearly above the resistance.",
 ariaAr:"مساحة عمل التيار المتردد: مولد دوال يغذّي مقاومة معلنة وملفًا مخفي الحث على التوالي، وأميتر يعرض سعة التيار، وأوسيلوسكوب يرسم الجهد والتيار وطورهما. شغّل الطاقة، واضبط التردد، واقرأ التيار واكتبه بالكيباد.",
 ariaEn:"The AC workspace: a function generator feeding a stated resistor and a coil of hidden inductance in series, an ammeter showing the current amplitude, and an oscilloscope drawing voltage, current and their phase. Switch the power on, set the frequency, read the current and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط تردد المولد، واقرأ سعة التيار على الأميتر واكتبها بالكيباد عند ستة ترددات مختلفة على الأقل، ولاحظ تأخر التيار عن الجهد على الأوسيلوسكوب.",
 hintEn:"Switch the power on, set the generator frequency, read the current amplitude on the ammeter and type it on the keypad at six different frequencies at least, watching the current lag the voltage on the oscilloscope.",
 keypadAr:"اقرأ سعة التيار على الأميتر الرقمي لأقرب 0.1 mA واكتبها بنفسك؛ تتسجل كما كتبتها.",
 keypadEn:"Read the current amplitude on the digital ammeter to the nearest 0.1 mA and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var XL=2*Math.PI*st.x*sm.Lmh/1000,phi=Math.atan2(XL,100);
   var amp=st.on?Math.min(1,(st.read||0)/50):0;
   var s="";
   s+=H.box(p,44,96,170,120,"GENERATOR","5.0 V · f = "+st.x+" Hz");
   s+=WK.knob({p:p,cx:129,cy:168,r:30,angle:-120+Math.log10(st.x/100)/Math.log10(20)*240,label:"FREQUENCY"});
   /* resistor + coil */
   s+=H.wire(214,140,258,140);
   s+='<g><rect x="258" y="126" width="74" height="28" rx="6" fill="url(#'+p+'-wood)" stroke="#0b0e11"/>'
     +'<text x="295" y="144" text-anchor="middle" font-size="12" font-weight="800" fill="#2b1d0e">100 Ω</text></g>';
   s+=H.wire(332,140,362,140);
   var coils="";for(var i=0;i<5;i++)coils+='<path d="M'+(362+i*22)+' 140 a11 11 0 0 1 22 0" fill="none" stroke="#e0a06a" stroke-width="4"/>';
   s+=coils+'<text x="417" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="#c9d4de">'+L(sm.nameAr,sm.nameEn)+" · L = ?</text>";
   s+=H.wire(472,140,520,140)+H.wire(520,140,520,250)+H.wire(520,250,129,250)+H.wire(129,250,129,216);
   s+=disp(p,44,286,210,104,"AMMETER · I",st.on?(st.read).toFixed(1):"— —","mA · LC 0.1 mA");
   s+=H.scope(p,286,262,300,150,"OSCILLOSCOPE · V / I",
     st.on?function(t){return Math.sin(t*4*Math.PI);}:null,"#f0b93e",
     st.on?function(t){return amp*Math.sin(t*4*Math.PI-phi);}:null,"#5ef2c0");
   s+='<text x="436" y="432" text-anchor="middle" font-size="12" font-weight="700" fill="#c9d4de">'
     +(st.on?("φ = "+(phi*180/Math.PI).toFixed(0)+"° "+L("التيار متأخر","current lags")):L("الأوسيلوسكوب صامت","scope silent"))+'</text>';
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){
   /* y=Z²/1000, x=f²/1e6 -> slope = (2πL)² *1e6/1000 = (2πL)²*1000, L in H */
   var Lmh=Math.sqrt(Math.max(0,fit.slope)/1000)/(2*Math.PI)*1000;
   return{sym:"L",value:Lmh,unit:"mH",accepted:sm.Lmh};},
 xrows:function(fit,out,sm){return[
   ["ميل خط مربع الممانعة ضد مربع التردد","The slope of squared impedance against squared frequency",
    "slope = "+fit.slope.toFixed(2)+" (scaled)"],
   ["مقطع الخط، وهو مربع المقاومة المعلنة 100 Ω","The intercept, the stated 100 ohm resistance squared",
    "intercept = "+fit.inter.toFixed(2)+" ×10³ Ω²"],
   ["التعويض: الحث من جذر الميل على 2π","Substituting: inductance from the square root of the slope over 2 pi",
    "L = "+out.value.toFixed(2)+" mH"]];},
 explainAr:function(out,err,sm){return "غذّيت "+sm.nameAr+" على التوالي مع مقاومة معلنة 100 Ω من مولد 5.0 V، وقرأت سعة التيار وكتبتها بنفسك عند ستة ترددات مختلفة على الأقل. رسم مربع الممانعة ضد مربع التردد أعطى خطًا ميله مربع 2πL، فالحث المستخرج "+out.value.toFixed(2)+" mH ضد المقبول "+out.accepted+" mH بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: المفاعلة الحثية تكبر مع التردد، والتيار يتأخر عن الجهد بطور يكبر معها.";},
 explainEn:function(out,err,sm){return "You fed "+sm.nameEn.toLowerCase()+" in series with a stated 100 ohm resistor from a 5.0 V generator, reading and typing the current amplitude yourself at six different frequencies at least. Plotting squared impedance against squared frequency gave a line of slope (2 pi L) squared, so the extracted inductance is "+out.value.toFixed(2)+" mH against the accepted "+out.accepted+" mH, an error of "+err.toFixed(2)+" percent. The lesson: inductive reactance grows with frequency, and the current lags the voltage by a phase that grows with it.";},
 reportCols:{x:["التردد f (Hz)","Frequency f (Hz)"],read:["التيار I (mA)","Current I (mA)"]},
 instr:{
  aimAr:"استخراج حث ملف مخفي من ميل خط مربع الممانعة ضد مربع التردد في دائرة RL على التوالي، وملاحظة طور التيار المتأخر.",
  aimEn:"To extract the inductance of a hidden coil from the slope of squared impedance against squared frequency in a series RL circuit, observing the lagging current phase.",
  ideaAr:"الملف يقاوم تغير التيار بمفاعلة حثية XL = 2πfL تكبر مع التردد، وتجتمع مع المقاومة بفيثاغورس لا بالجمع المباشر لأن جهديهما متعامدان في الطور. لذلك مربع الممانعة خط مستقيم في مربع التردد، والتيار يتأخر عن الجهد بزاوية ظلها XL/R.",
  ideaEn:"A coil opposes current change with inductive reactance XL = 2 pi f L growing with frequency, combining with resistance by Pythagoras, not direct addition, because their voltages are in quadrature. Hence squared impedance is a straight line in squared frequency, and the current lags the voltage by an angle whose tangent is XL/R.",
  worksAr:"المولد سعته المعلنة 5.0 V والمقاومة المعلنة 100 Ω، والملف مخفي الحث. عند كل تردد تقرأ سعة التيار على الأميتر لأقرب 0.1 mA وتكتبها، والأوسيلوسكوب يرسم الجهد والتيار وطورهما حيًا.",
  worksEn:"The generator amplitude is stated 5.0 V and the resistor stated 100 ohm, the coil inductance hidden. At each frequency you read the current amplitude on the ammeter to the nearest 0.1 mA and type it, while the oscilloscope draws voltage, current and their phase live.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، والتردد من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب التيار كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, frequency from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the current as read.",
  stepsAr:["بدّل الملف من قائمة العينات في الدوك، وصفوف كل ملف محفوظة كما تركتها، وإكمال أي ملف واحد يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يعمل المولد والأميتر والأوسيلوسكوب.",
   "اضبط تردد المولد من الوسادات أو القائمة، ولاحظ على الأوسيلوسكوب تأخر موجة التيار عن موجة الجهد.",
   "اقرأ سعة التيار على الأميتر واكتبها بالكيباد، وكرر عند ستة ترددات مختلفة على الأقل موزعة من 100 إلى 2000 هرتز؛ فالتردد المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: مربع الممانعة ضد مربع التردد وخط ميله مربع 2πL، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the coil from the dock sample popover; every coil keeps its own preserved rows, and completing any one coil is enough.",
   "Switch the power on by tapping its switch in the scene until generator, ammeter and oscilloscope run.",
   "Set the generator frequency from the pads or the menu, and watch on the oscilloscope the current wave lagging the voltage wave.",
   "Read the current amplitude on the ammeter and type it on the keypad, repeating at six different frequencies at least spread from 100 to 2000 Hz; a repeated frequency is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: squared impedance against squared frequency with a line of slope (2 pi L) squared, then press the finish button."],
  extractAr:"من أرقامك أنت: الممانعة عند كل تردد هي 5.0 V مقسومة على تيارك، ومربعها ضد مربع التردد خط ميله مربع 2πL ومقطعه مربع المقاومة المعلنة، فالحث من جذر الميل، ويقارن بالمقبول ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: impedance at each frequency is 5.0 V divided by your current, its square against squared frequency a line of slope (2 pi L) squared and intercept the stated resistance squared, so inductance comes from the square root of the slope, compared with the accepted value with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: جمع المقاومة والمفاعلة جمعًا مباشرًا بدل فيثاغورس. ونسيان أن التيار يتأخر في الملف ويتقدم في المكثف. وقراءة التيار الفعال مكان السعة أو العكس دون انتباه، فالنسبة بينهما ثابتة لكن الخلط يفسد الممانعة. وتجميع الترددات في أول المدى حيث المفاعلة صغيرة بجانب المقاومة فلا يظهر الميل.",
  watchEn:"Common mistakes: adding resistance and reactance directly instead of by Pythagoras. Forgetting current lags in a coil and leads in a capacitor. Reading RMS current in place of amplitude or the reverse unnoticed; their ratio is fixed but mixing them corrupts the impedance. Crowding frequencies at the low end where reactance is small beside resistance so the slope never shows."},
 prep:{
  methodAr:["شغّل الطاقة واضبط تردد المولد.","اقرأ سعة التيار على الأميتر واكتبها بالكيباد، ولاحظ الطور على الأوسيلوسكوب.","كرر عند ستة ترددات متباعدة وارسم مربع الممانعة ضد مربع التردد واستخرج الحث من الميل."],
  methodEn:["Switch the power on and set the generator frequency.","Read the current amplitude on the ammeter and type it on the keypad, watching the phase on the oscilloscope.","Repeat at six spread frequencies, plot squared impedance against squared frequency and extract the inductance from the slope."],
  objAr:["فهم المفاعلة الحثية ونموها مع التردد.","جمع المقاومة والمفاعلة بفيثاغورس في الممانعة.","قراءة طور التيار المتأخر على الأوسيلوسكوب."],
  objEn:["Understand inductive reactance and its growth with frequency.","Combine resistance and reactance by Pythagoras into impedance.","Read the lagging current phase on the oscilloscope."],
  princAr:"مربع الممانعة في دائرة RL يساوي مربع المقاومة زائد مربع المفاعلة الحثية، والمفاعلة تتناسب مع التردد، فرسم مربع الممانعة ضد مربع التردد خط ميله مربع 2πL.",
  princEn:"Squared impedance in an RL circuit equals resistance squared plus inductive reactance squared, and reactance is proportional to frequency, so squared impedance against squared frequency is a line of slope (2 pi L) squared.",
  predQAr:"لو ضاعفت تردد المولد في دائرة RL، سعة التيار؟",
  predQEn:"If you double the generator frequency in an RL circuit, the current amplitude?",
  predOptsAr:["تتضاعف","تنقص لأن المفاعلة الحثية تكبر","تبقى كما هي"],
  predOptsEn:["Doubles","Falls because inductive reactance grows","Stays the same"],
  predVerdAr:["توقعك: تتضاعف. الملف يعاكس التغير الأسرع بمفاعلة أكبر، فالتيار ينقص لا يزيد.",
   "توقعك: تنقص، وهو الصواب: XL = 2πfL تتضاعف مع التردد فتكبر الممانعة وينقص التيار.",
   "توقعك: تبقى. ثبات التيار شأن المقاومة وحدها؛ الملف يجعل الدائرة حساسة للتردد."],
  predVerdEn:["Your prediction: doubles. The coil opposes faster change with larger reactance, so current falls, not rises.",
   "Your prediction: falls, and that is right: XL = 2 pi f L doubles with frequency, impedance grows and current falls.",
   "Your prediction: stays. Constant current belongs to resistance alone; the coil makes the circuit frequency-sensitive."],
  guideAr:"هدفك حث الملف من ميل رسم مربع الممانعة ضد مربع التردد، والتيار المتأخر على الأوسيلوسكوب شاهد الطور.",
  guideEn:"Your goal is the coil inductance from the slope of squared impedance against squared frequency, the lagging current on the oscilloscope witnessing the phase.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض للحث من جذر الميل.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for inductance from the square root of the slope."},
 theory:{
  sAr:"الملف لا يقاوم التيار نفسه بل تغيّره: كلما حاول التيار أن يتغير أسرع، دفع الملف بجهد معاكس أكبر، وهذا هو معنى المفاعلة الحثية XL = 2πfL التي تكبر مع التردد. في دائرة RL على التوالي يجتمع جهد المقاومة المتفق في الطور مع التيار وجهد الملف المتقدم عليه بربع دورة، فتكون الممانعة الكلية وتر مثلث قائم ضلعاه R وXL. في هذه التجربة تقيس التيار عند ترددات متباعدة وتستخرج حث ملف مخفي من ميل خط مربع الممانعة ضد مربع التردد، وترى طور التيار المتأخر على الأوسيلوسكوب.",
  sEn:"A coil resists not current itself but its change: the faster the current tries to change, the harder the coil pushes back, which is the meaning of inductive reactance XL = 2 pi f L growing with frequency. In a series RL circuit the resistor voltage, in phase with the current, combines with the coil voltage, a quarter cycle ahead, so total impedance is the hypotenuse of a right triangle of sides R and XL. In this experiment you measure current at spread frequencies and extract a hidden coil's inductance from the slope of squared impedance against squared frequency, watching the lagging current phase on the oscilloscope.",
  fx:"Z = \\sqrt{R^2 + (2\\pi f L)^2} \\qquad I = \\dfrac{V}{Z} \\qquad \\tan\\varphi = \\dfrac{2\\pi f L}{R}",
  fpAr:"الممانعة جذر مجموع مربعي المقاومة والمفاعلة الحثية، والتيار الجهد على الممانعة، وظل زاوية الطور المفاعلة على المقاومة",
  fpEn:"Impedance is the square root of resistance squared plus inductive reactance squared, current is voltage over impedance, and the tangent of the phase angle is reactance over resistance",
  dAr:"سعة جهد المولد معلنة 5.0 V والمقاومة معلنة 100 Ω، وحث الملف مخفي حتى الاستخراج. التيار يُقرأ سعةً على الأميتر لأقرب 0.1 mA. زاوية الطور φ هي تأخر التيار عن الجهد، صفر عند تردد صفر وتقترب من 90 درجة حين تهيمن المفاعلة. ملفات العينات الثلاثة حثها مخفي، وإكمال أي ملف واحد يحقق الهدف.",
  dEn:"Generator voltage amplitude is stated 5.0 V and the resistor stated 100 ohm, the coil inductance hidden until extraction. Current is read as amplitude on the ammeter to the nearest 0.1 mA. The phase angle phi is the current lag behind voltage, zero at zero frequency and approaching 90 degrees when reactance dominates. The three sample coils hide their inductance, and completing any one coil meets the goal.",
  derAr:"اشتقاق الخط: من قانون أوم للمتردد Z = V/I، وبتربيع طرفي علاقة الممانعة Z² = R² + (2πL)²f². هذه معادلة خط مستقيم في المتغير f²: المقطع R² معلوم من المقاومة المعلنة فيصلح شاهدًا على سلامة القياس، والميل (2πL)² فيخرج الحث من جذره مقسومًا على 2π. التربيع هنا ليس حيلة رسم بل نتيجة تعامد الطورين، وهو ما يجعل الجمع فيثاغورسيًا لا حسابيًا.",
  derEn:"Deriving the line: from the AC Ohm law Z = V/I, and squaring the impedance relation gives Z squared = R squared + (2 pi L) squared f squared. This is a straight line in the variable f squared: the intercept R squared is known from the stated resistor and witnesses the measurement's soundness, and the slope is (2 pi L) squared, so inductance comes from its square root over 2 pi. The squaring is no plotting trick but the result of quadrature phases, which makes the combination Pythagorean, not arithmetic.",
  expAr:"مثال محلول خطوة بخطوة: ملف حثه 22 mH مع مقاومة 100 Ω ومولد 5.0 V. عند 1000 Hz المفاعلة XL = 2π×1000×0.022 ≈ 138 Ω، والممانعة جذر(100² + 138²) ≈ 170 Ω، والتيار 5.0/170 ≈ 29.4 mA، وزاوية الطور ظلها 138/100 فتساوي نحو 54 درجة تأخرًا. وعند 100 Hz المفاعلة 13.8 Ω فقط فالتيار نحو 49.5 mA والطور نحو 8 درجات: الملف شبه غائب عند التردد المنخفض ومهيمن عند العالي.",
  expEn:"Worked example, step by step: a 22 mH coil with a 100 ohm resistor and 5.0 V generator. At 1000 Hz the reactance XL = 2 pi ×1000×0.022 ≈ 138 ohm, impedance sqrt(100² + 138²) ≈ 170 ohm, current 5.0/170 ≈ 29.4 mA, and the phase angle has tangent 138/100, about 54 degrees of lag. At 100 Hz the reactance is only 13.8 ohm, so current is about 49.5 mA and phase about 8 degrees: the coil is nearly absent at low frequency and dominant at high.",
  aAr:"افتراضات النموذج وحدوده: الملف مثالي بلا مقاومة أومية في سلكه ولا سعة شاردة بين لفاته، والمولد جيبي نقي سعته ثابتة مع التردد. عند ترددات عالية جدًا تظهر السعة الشاردة ويرن الملف معها فينهار النموذج، وعند تيارات كبيرة يسخن السلك وتتغير مقاومته. مدى التجربة 100 إلى 2000 هرتز داخل منطقة صدق النموذج.",
  aEn:"Assumptions and limits: the coil is ideal, with no ohmic resistance in its wire and no stray capacitance between turns, and the generator is a pure sine of frequency-independent amplitude. At very high frequencies stray capacitance appears and resonates with the coil, collapsing the model, and at large currents the wire heats and its resistance changes. The experiment range 100 to 2000 Hz lies inside the model's honest region.",
  mAr:"أخطاء شائعة: جمع R وXL جمعًا مباشرًا فيخرج تيار أصغر من الحقيقة. والظن أن التيار يتقدم في الملف كما في المكثف، والصحيح أنه يتأخر. وخلط السعة بالقيمة الفعالة. وتجميع الترددات عند الطرف المنخفض حيث لا تكاد المفاعلة تُرى بجانب المقاومة.",
  mEn:"Common mistakes: adding R and XL directly, giving a current smaller than truth. Thinking current leads in a coil as in a capacitor; it lags. Mixing amplitude with RMS value. Crowding frequencies at the low end where reactance is barely visible beside resistance."},
 quiz:[
  ["ملف حثه 22 mH عند تردد 1000 Hz، مفاعلته الحثية تقريبًا؟",["138 Ω","22 Ω","1000 Ω"],0,"XL = 2πfL = 2π×1000×0.022 ≈ 138 Ω."],
  ["في دائرة RL، التيار بالنسبة لجهد المصدر؟",["متقدم عليه","متأخر عنه","متفق معه دائمًا"],1,"جهد الملف يتقدم على التيار بربع دورة، فيتأخر التيار عن جهد المصدر بزاوية ظلها XL/R."],
  ["مقاومة 100 Ω ومفاعلة 138 Ω على التوالي، الممانعة الكلية؟",["238 Ω","170 Ω","38 Ω"],1,"الممانعة وتر مثلث قائم: جذر(100²+138²) ≈ 170 Ω، لا الجمع المباشر."]],
 quizEn:[
  ["A 22 mH coil at 1000 Hz has inductive reactance about?",["138 ohm","22 ohm","1000 ohm"],0,"XL = 2 pi f L = 2 pi ×1000×0.022 ≈ 138 ohm."],
  ["In an RL circuit, the current relative to the source voltage?",["Leads it","Lags it","Always in phase with it"],1,"Coil voltage leads current by a quarter cycle, so current lags source voltage by an angle of tangent XL/R."],
  ["A 100 ohm resistance and 138 ohm reactance in series give total impedance?",["238 ohm","170 ohm","38 ohm"],1,"Impedance is the hypotenuse: sqrt(100²+138²) ≈ 170 ohm, not direct addition."]],
 choice:{q:"دائرة RL مقاومتها 100 Ω ومفاعلتها 100 Ω. زاوية طور التيار المتأخر؟",opts:["45 درجة","90 درجة","0 درجة"],ans:0,
  ex:"ظل زاوية الطور = XL/R = 1، فالزاوية 45 درجة تأخرًا."},
 choiceEn:{q:"An RL circuit has resistance 100 ohm and reactance 100 ohm. The current lag angle is?",opts:["45 degrees","90 degrees","0 degrees"],ans:0,
  ex:"Tangent of the phase angle = XL/R = 1, so the angle is 45 degrees of lag."}
});

/* ================= 103: RC, RL and RLC filters ================= */
EXPS.push({
 n:103,lab:"كهربية ومغناطيسية",lvl:1,spec:"elec",bookTag:"Floyd · Filters",
 titleAr:"مرشح التمرير المنخفض RC وتردد القطع",
 titleEn:"RC Low-Pass Filter and Cutoff Frequency",
 goalAr:"تمرّر إشارة مولد سعتها المعلنة 5000 mV عبر مرشح تمرير منخفض RC مقاومته المعلنة 1.0 kΩ ومكثفه مخفي السعة، وتغيّر التردد على درجات متباعدة وتقرأ سعة الخرج وتكتبها بنفسك. ترسم مربع نسبة الدخل إلى الخرج ناقص واحد مقابل مربع التردد فيخرج ميل الخط بتردد القطع، ومنه سعة المكثف.",
 goalEn:"Pass a generator signal of stated amplitude 5000 mV through an RC low-pass filter of stated resistance 1.0 kohm and hidden capacitance, step the frequency over well-spread values, read the output amplitude and type it yourself. Plot squared input-to-output ratio minus one against squared frequency so the slope gives the cutoff frequency, and from it the capacitance.",
 topicsAr:["مرشح التمرير المنخفض RC","تردد القطع ونقطة نصف القدرة","نسبة الخرج إلى الدخل مع التردد","استخراج السعة من ميل خط"],
 formula:"\\dfrac{V_{out}}{V_{in}} = \\dfrac{1}{\\sqrt{1+(f/f_c)^2}} \\qquad f_c = \\dfrac{1}{2\\pi R C}",
 settings:[100,200,400,700,1000,1500,2200,3300,5000],setShort:"f",fmtX:function(x){return x+" Hz";},
 setTitleAr:"تردد المولد",setTitleEn:"Generator frequency",
 readTitle:"Output amplitude",readUnit:"mV",readMin:0,readMax:6000,res:1,scatter:0.004,
 samples:[
  {key:"a",Cuf:0.10,nameAr:"المرشح أ",nameEn:"Filter A"},
  {key:"b",Cuf:0.22,nameAr:"المرشح ب",nameEn:"Filter B"},
  {key:"c",Cuf:0.47,nameAr:"المرشح ج",nameEn:"Filter C"}],
 trueRead:function(sm,x){var fc=1/(2*Math.PI*1000*sm.Cuf*1e-6);
   return 5000/Math.sqrt(1+(x/fc)*(x/fc));},
 pt:function(r){var ratio=5000/r.read;return{x:r.x*r.x/1e6,y:ratio*ratio-1};},
 graph:{xAr:"مربع التردد f² (10⁶ Hz²)",xEn:"Frequency squared f² (10⁶ Hz²)",
   yAr:"(Vin/Vout)² − 1",yEn:"(Vin/Vout)² − 1",
   xMin:0,xMax:26,yMin:0,yMax:220,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : نسبة الدخل إلى الخرج ضد مربع التردد",graphIntroEn:" : input-to-output ratio against squared frequency",
 colsAr:["القياس","التردد f (Hz)","الخرج Vout (mV)","النسبة Vin/Vout","الحالة",""],
 colsEn:["Run","Frequency f (Hz)","Output Vout (mV)","Ratio Vin/Vout","Status",""],
 rowCells:function(r,i){return[i+1,r.x,Math.round(r.read),(5000/r.read).toFixed(2)];},
 tableAr:"، والتردد من ضبطك وسعة الخرج من كتابتك أنت، والرسم مربع نسبة الدخل إلى الخرج ناقص واحد ضد مربع التردد وميله مقلوب مربع تردد القطع.",
 tableEn:", the frequency from your setting and the output amplitude typed by you, the graph of squared input-to-output ratio minus one against squared frequency whose slope is the reciprocal squared cutoff frequency.",
 gateHintAr:"وزّع الترددات من 100 إلى 5000 هرتز عابرًا منطقة القطع حتى ينحني الخرج بوضوح.",
 gateHintEn:"Spread the frequencies from 100 to 5000 Hz across the cutoff region so the output bends clearly.",
 ariaAr:"مساحة عمل المرشح: مولد دوال يغذّي مرشح تمرير منخفض مقاومته معلنة ومكثفه مخفي، وأوسيلوسكوب يرسم الدخل والخرج، وفولتميتر يعرض سعة الخرج. شغّل الطاقة، واضبط التردد، واقرأ الخرج واكتبه بالكيباد.",
 ariaEn:"The filter workspace: a function generator feeding a low-pass filter of stated resistance and hidden capacitor, an oscilloscope drawing input and output, and a voltmeter showing the output amplitude. Switch the power on, set the frequency, read the output and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط تردد المولد، واقرأ سعة الخرج على الفولتميتر واكتبها بالكيباد عند ستة ترددات مختلفة على الأقل، ولاحظ انكماش موجة الخرج على الأوسيلوسكوب كلما علا التردد.",
 hintEn:"Switch the power on, set the generator frequency, read the output amplitude on the voltmeter and type it on the keypad at six different frequencies at least, watching the output wave shrink on the oscilloscope as frequency rises.",
 keypadAr:"اقرأ سعة الخرج على الفولتميتر الرقمي لأقرب 1 mV واكتبها بنفسك؛ تتسجل كما كتبتها.",
 keypadEn:"Read the output amplitude on the digital voltmeter to the nearest 1 mV and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var fc=1/(2*Math.PI*1000*sm.Cuf*1e-6);
   var ratio=st.on?1/Math.sqrt(1+(st.x/fc)*(st.x/fc)):0;
   var phi=-Math.atan(st.x/fc);
   var s="";
   s+=H.box(p,44,96,170,120,"GENERATOR","5000 mV · f = "+st.x+" Hz");
   s+=WK.knob({p:p,cx:129,cy:168,r:30,angle:-120+Math.log10(st.x/100)/Math.log10(50)*240,label:"FREQUENCY"});
   s+=H.wire(214,140,252,140);
   s+='<g><rect x="252" y="126" width="80" height="28" rx="6" fill="url(#'+p+'-wood)" stroke="#0b0e11"/>'
     +'<text x="292" y="144" text-anchor="middle" font-size="12" font-weight="800" fill="#2b1d0e">1.0 kΩ</text></g>';
   s+=H.wire(332,140,392,140);
   s+='<g><line x1="392" y1="140" x2="392" y2="176" stroke="#9fb0bd" stroke-width="3"/>'
     +'<line x1="368" y1="176" x2="416" y2="176" stroke="#5ef2c0" stroke-width="5"/>'
     +'<line x1="368" y1="188" x2="416" y2="188" stroke="#5ef2c0" stroke-width="5"/>'
     +'<line x1="392" y1="188" x2="392" y2="250" stroke="#9fb0bd" stroke-width="3"/>'
     +'<text x="392" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="#c9d4de">'+L(sm.nameAr,sm.nameEn)+" · C = ?</text>"
     +'<text x="452" y="150" font-size="12" font-weight="800" fill="#f0b93e">Vout</text></g>';
   s+=H.wire(392,250,129,250)+H.wire(129,250,129,216);
   s+=disp(p,44,286,210,104,"VOLTMETER · Vout",st.on?String(Math.round(st.read)):"— —","mV · LC 1 mV");
   s+=H.scope(p,286,262,300,150,"OSCILLOSCOPE · Vin / Vout",
     st.on?function(t){return Math.sin(t*4*Math.PI);}:null,"#f0b93e",
     st.on?function(t){return ratio*Math.sin(t*4*Math.PI+phi);}:null,"#5ef2c0");
   s+='<text x="436" y="432" text-anchor="middle" font-size="12" font-weight="700" fill="#c9d4de">'
     +(st.on?("Vout/Vin = "+ratio.toFixed(2)):L("الأوسيلوسكوب صامت","scope silent"))+'</text>';
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){
   /* y=(f/fc)², x=f²/1e6 -> slope=1e6/fc² -> fc=1000/sqrt(slope) */
   var fc=1000/Math.sqrt(Math.max(1e-9,fit.slope));
   var Cuf=1/(2*Math.PI*1000*fc)*1e6;
   return{sym:"C",value:Cuf,unit:"µF",accepted:sm.Cuf,fc:fc};},
 xrows:function(fit,out,sm){return[
   ["ميل خط مربع النسبة ناقص واحد ضد مربع التردد، وهو مقلوب مربع تردد القطع","The slope of squared ratio minus one against squared frequency, the reciprocal squared cutoff",
    "slope = "+fit.slope.toFixed(3)+" (scaled)"],
   ["تردد القطع من مقلوب جذر الميل","The cutoff frequency from the reciprocal square root of the slope",
    "fc = "+out.fc.toFixed(0)+" Hz"],
   ["التعويض: السعة من تردد القطع والمقاومة المعلنة","Substituting: capacitance from cutoff frequency and the stated resistance",
    "C = 1/(2πR·fc) = "+out.value.toFixed(3)+" µF"]];},
 explainAr:function(out,err,sm){return "مرّرت إشارة 5000 mV عبر "+sm.nameAr+" مقاومته المعلنة 1.0 kΩ، وقرأت سعة الخرج وكتبتها بنفسك عند ستة ترددات مختلفة على الأقل. رسم مربع نسبة الدخل إلى الخرج ناقص واحد ضد مربع التردد أعطى خطًا من الأصل ميله مقلوب مربع تردد القطع، فتردد القطع "+out.fc.toFixed(0)+" Hz والسعة المستخرجة "+out.value.toFixed(3)+" µF ضد المقبولة "+out.accepted+" µF بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: عند تردد القطع يهبط الخرج إلى 0.707 من الدخل وتنتصف القدرة.";},
 explainEn:function(out,err,sm){return "You passed a 5000 mV signal through "+sm.nameEn.toLowerCase()+" of stated resistance 1.0 kohm, reading and typing the output amplitude yourself at six different frequencies at least. Plotting squared input-to-output ratio minus one against squared frequency gave a line through the origin of slope the reciprocal squared cutoff, so the cutoff is "+out.fc.toFixed(0)+" Hz and the extracted capacitance "+out.value.toFixed(3)+" uF against the accepted "+out.accepted+" uF, an error of "+err.toFixed(2)+" percent. The lesson: at cutoff the output falls to 0.707 of the input and the power halves.";},
 reportCols:{x:["التردد f (Hz)","Frequency f (Hz)"],read:["الخرج Vout (mV)","Output Vout (mV)"]},
 instr:{
  aimAr:"استخراج سعة مكثف مرشح تمرير منخفض مخفي من تردد قطعه، المستخرج من ميل خط مربع نسبة الدخل إلى الخرج ضد مربع التردد.",
  aimEn:"To extract the hidden capacitance of a low-pass filter from its cutoff frequency, itself extracted from the slope of squared input-to-output ratio against squared frequency.",
  ideaAr:"المكثف مفاعلته تنقص مع التردد، فعند التردد المنخفض يقف شبه مفتوح فيمر الخرج كاملًا، وعند العالي يقصر الخرج إلى الأرض فيخنقه. نقطة التحول هي تردد القطع حيث تتساوى المفاعلة مع المقاومة فيهبط الخرج إلى 0.707 من الدخل وتنتصف القدرة.",
  ideaEn:"Capacitor reactance falls with frequency, so at low frequency it stands nearly open and the output passes whole, while at high frequency it shorts the output to ground and chokes it. The turning point is the cutoff frequency, where reactance equals resistance, output falls to 0.707 of input and power halves.",
  worksAr:"المولد سعته المعلنة 5000 mV والمقاومة المعلنة 1.0 kΩ والمكثف مخفي السعة. عند كل تردد تقرأ سعة الخرج على الفولتميتر لأقرب 1 mV وتكتبها، والأوسيلوسكوب يرسم الدخل والخرج حيًا.",
  worksEn:"The generator amplitude is stated 5000 mV, the resistor stated 1.0 kohm, the capacitance hidden. At each frequency you read the output amplitude on the voltmeter to the nearest 1 mV and type it, while the oscilloscope draws input and output live.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، والتردد من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب الخرج كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, frequency from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the output as read.",
  stepsAr:["بدّل المرشح من قائمة العينات في الدوك، وصفوف كل مرشح محفوظة كما تركتها، وإكمال أي مرشح واحد يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يعمل المولد والفولتميتر والأوسيلوسكوب.",
   "اضبط تردد المولد من الوسادات أو القائمة، ولاحظ على الأوسيلوسكوب انكماش موجة الخرج كلما علا التردد.",
   "اقرأ سعة الخرج على الفولتميتر واكتبها بالكيباد، وكرر عند ستة ترددات مختلفة على الأقل موزعة من 100 إلى 5000 هرتز؛ فالتردد المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: مربع النسبة ناقص واحد ضد مربع التردد وخط ميله مقلوب مربع تردد القطع، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the filter from the dock sample popover; every filter keeps its own preserved rows, and completing any one filter is enough.",
   "Switch the power on by tapping its switch in the scene until generator, voltmeter and oscilloscope run.",
   "Set the generator frequency from the pads or the menu, and watch on the oscilloscope the output wave shrink as frequency rises.",
   "Read the output amplitude on the voltmeter and type it on the keypad, repeating at six different frequencies at least spread from 100 to 5000 Hz; a repeated frequency is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: squared ratio minus one against squared frequency with a line of slope the reciprocal squared cutoff, then press the finish button."],
  extractAr:"من أرقامك أنت: مربع نسبة الدخل المعلن إلى خرجك ناقص واحد يساوي مربع التردد على مربع تردد القطع، فرسمه ضد مربع التردد خط من الأصل ميله مقلوب مربع القطع، ومن القطع والمقاومة المعلنة تخرج السعة، وتقارن بالمقبولة ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: squared stated-input to your-output ratio minus one equals squared frequency over squared cutoff, so plotting it against squared frequency is a line through the origin of slope the reciprocal squared cutoff, and from cutoff and the stated resistance the capacitance comes out, compared with the accepted value with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: الظن أن الخرج ينقطع فجأة عند تردد القطع، والصحيح أنه يهبط تدريجيًا بميل 20 dB لكل عقد. وخلط مرشح التمرير المنخفض بالعالي بتبديل موضعي المقاومة والمكثف. وقراءة الخرج عند ترددات كلها دون القطع حيث النسبة شبه ثابتة فلا يظهر الميل. ونسيان أن 0.707 في الجهد تعني نصف القدرة لا نصف الجهد.",
  watchEn:"Common mistakes: thinking output cuts off suddenly at the cutoff frequency; it falls gradually at 20 dB per decade. Confusing low-pass with high-pass by swapping resistor and capacitor positions. Reading output only below cutoff where the ratio is nearly constant so no slope shows. Forgetting 0.707 in voltage means half power, not half voltage."},
 prep:{
  methodAr:["شغّل الطاقة واضبط تردد المولد.","اقرأ سعة الخرج على الفولتميتر واكتبها بالكيباد، ولاحظ انكماش الخرج على الأوسيلوسكوب.","كرر عند ستة ترددات متباعدة وارسم مربع النسبة ناقص واحد ضد مربع التردد واستخرج السعة."],
  methodEn:["Switch the power on and set the generator frequency.","Read the output amplitude on the voltmeter and type it on the keypad, watching the output shrink on the oscilloscope.","Repeat at six spread frequencies, plot squared ratio minus one against squared frequency and extract the capacitance."],
  objAr:["فهم مرشح التمرير المنخفض وتردد القطع.","ربط نقطة 0.707 بنصف القدرة.","استخراج سعة مخفية من استجابة ترددية."],
  objEn:["Understand the low-pass filter and cutoff frequency.","Link the 0.707 point to half power.","Extract a hidden capacitance from a frequency response."],
  princAr:"نسبة خرج مرشح RC المنخفض إلى دخله تساوي واحدًا على جذر واحد زائد مربع نسبة التردد إلى تردد القطع، فمربع مقلوب النسبة ناقص واحد خط مستقيم في مربع التردد.",
  princEn:"The output-to-input ratio of an RC low-pass equals one over the square root of one plus squared frequency-to-cutoff ratio, so squared reciprocal ratio minus one is a straight line in squared frequency.",
  predQAr:"عند تردد القطع لمرشح تمرير منخفض، سعة الخرج بالنسبة للدخل؟",
  predQEn:"At the cutoff frequency of a low-pass filter, the output amplitude relative to input is?",
  predOptsAr:["النصف تمامًا","0.707 من الدخل","صفر"],
  predOptsEn:["Exactly half","0.707 of the input","Zero"],
  predVerdAr:["توقعك: النصف. النصف في القدرة لا في الجهد؛ الجهد عند القطع 0.707 من الدخل لأن القدرة تتناسب مع مربع الجهد.",
   "توقعك: 0.707، وهو الصواب: عند القطع تتساوى المفاعلة والمقاومة فينقسم الجهد فيثاغورسيًا إلى 0.707 وتنتصف القدرة.",
   "توقعك: صفر. الخرج لا ينقطع فجأة؛ يهبط تدريجيًا وعند القطع ما زال 0.707 من الدخل."],
  predVerdEn:["Your prediction: half. Half is in power, not voltage; voltage at cutoff is 0.707 of input because power goes as voltage squared.",
   "Your prediction: 0.707, and that is right: at cutoff reactance equals resistance, voltage divides Pythagoreanly to 0.707 and power halves.",
   "Your prediction: zero. Output does not cut suddenly; it falls gradually and at cutoff is still 0.707 of input."],
  guideAr:"هدفك سعة المكثف المخفي من تردد قطع المرشح، المستخرج من ميل رسم مربع النسبة ناقص واحد ضد مربع التردد.",
  guideEn:"Your goal is the hidden capacitance from the filter cutoff frequency, extracted from the slope of squared ratio minus one against squared frequency.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض لتردد القطع ثم السعة.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for cutoff frequency then capacitance."},
 theory:{
  sAr:"المرشح بوابة ترددية: يمرر ما دون تردد قطعه ويخنق ما فوقه تدريجيًا. في مرشح RC للتمرير المنخفض يقف المكثف على الخرج إلى الأرض، فعند التردد المنخفض مفاعلته ضخمة فلا يسحب شيئًا ويمر الخرج كاملًا، وعند العالي مفاعلته صغيرة فيقصر الخرج ويخنقه. تردد القطع هو حيث تتساوى المفاعلة مع المقاومة، فيهبط الخرج إلى 0.707 من الدخل وتنتصف القدرة، وهي النقطة التي تُبنى عليها كل تصميمات المرشحات. في هذه التجربة تستخرج سعة مكثف مخفي من استجابة المرشح الترددية نفسها.",
  sEn:"A filter is a frequency gate: it passes what lies below its cutoff and gradually chokes what lies above. In an RC low-pass the capacitor stands from output to ground; at low frequency its reactance is huge, drawing nothing so output passes whole, and at high frequency its reactance is small, shorting and choking the output. Cutoff is where reactance equals resistance, output falls to 0.707 of input and power halves, the point on which all filter design is built. In this experiment you extract a hidden capacitance from the filter's own frequency response.",
  fx:"\\dfrac{V_{out}}{V_{in}} = \\dfrac{1}{\\sqrt{1+(f/f_c)^2}} \\qquad f_c = \\dfrac{1}{2\\pi R C} \\qquad \\left(\\dfrac{V_{in}}{V_{out}}\\right)^2 - 1 = \\left(\\dfrac{f}{f_c}\\right)^2",
  fpAr:"نسبة الخرج إلى الدخل واحد على جذر واحد زائد مربع نسبة التردد إلى القطع، وتردد القطع مقلوب 2π في المقاومة في السعة",
  fpEn:"Output-to-input ratio is one over the square root of one plus squared frequency-to-cutoff ratio, and cutoff is the reciprocal of 2 pi times resistance times capacitance",
  dAr:"سعة الدخل معلنة 5000 mV والمقاومة معلنة 1.0 kΩ والسعة مخفية حتى الاستخراج. الخرج يُقرأ سعةً على الفولتميتر لأقرب 1 mV. تردد القطع بالهرتز، وعنده طور الخرج متأخر 45 درجة عن الدخل. مرشحات العينات الثلاثة سعتها مخفية، وإكمال أي مرشح واحد يحقق الهدف. مرشح RL المنخفض ومرشح RLC الرنيني من العائلة نفسها: الأول يستبدل الملف بالمكثف، والثاني يضيف رنينًا حادًا حول تردده الطبيعي.",
  dEn:"Input amplitude is stated 5000 mV, resistance stated 1.0 kohm, capacitance hidden until extraction. Output is read as amplitude on the voltmeter to the nearest 1 mV. Cutoff is in hertz, and there the output phase lags input by 45 degrees. The three sample filters hide their capacitance, and completing any one filter meets the goal. The RL low-pass and resonant RLC filter are of the same family: the first swaps coil for capacitor, the second adds sharp resonance around its natural frequency.",
  derAr:"اشتقاق الاستجابة: الخرج هو جهد المكثف في مقسم جهد بين المقاومة والمفاعلة السعوية XC = 1/(2πfC)، وبفيثاغورس نسبة الخرج إلى الدخل تساوي XC على جذر(R² + XC²). بقسمة البسط والمقام على XC تظهر الصورة بدلالة f/fc حيث fc هو التردد الذي تتساوى عنده XC مع R. تربيع مقلوب النسبة وطرح واحد يعزل مربع نسبة التردد إلى القطع، فالرسم ضد مربع التردد خط من الأصل ميله مقلوب مربع القطع.",
  derEn:"Deriving the response: output is the capacitor voltage in a divider between resistance and capacitive reactance XC = 1/(2 pi f C), and by Pythagoras the output-to-input ratio equals XC over sqrt(R² + XC²). Dividing top and bottom by XC gives the form in f/fc, where fc is the frequency at which XC equals R. Squaring the reciprocal ratio and subtracting one isolates squared frequency-to-cutoff ratio, so plotting against squared frequency is a line through the origin of slope the reciprocal squared cutoff.",
  expAr:"مثال محلول خطوة بخطوة: مقاومة 1.0 kΩ ومكثف 0.22 µF، تردد القطع fc = 1/(2π×1000×0.22×10⁻⁶) ≈ 723 Hz. عند هذا التردد الخرج 0.707×5000 ≈ 3536 mV. وعند 5000 Hz النسبة 1/جذر(1+(5000/723)²) ≈ 0.143 فالخرج نحو 717 mV. وعند 100 Hz النسبة 0.99 فالخرج نحو 4953 mV شبه كامل: المرشح يمرر المنخفض ويخنق العالي كما وعد.",
  expEn:"Worked example, step by step: resistance 1.0 kohm and capacitance 0.22 uF give cutoff fc = 1/(2 pi ×1000×0.22×10⁻⁶) ≈ 723 Hz. At this frequency output is 0.707×5000 ≈ 3536 mV. At 5000 Hz the ratio is 1/sqrt(1+(5000/723)²) ≈ 0.143, output about 717 mV. At 100 Hz the ratio is 0.99, output about 4953 mV nearly whole: the filter passes low and chokes high as promised.",
  aAr:"افتراضات النموذج وحدوده: المكثف مثالي بلا مقاومة تسلسلية ولا تسرب، والمولد مقاومته الداخلية صفر، وحمل الخرج لا يسحب تيارًا يغير المقسم. مرشح RC الأحادي ميله 20 dB لكل عقد فقط، فمن أراد قطعًا أحدّ ركّب مراحل أو انتقل إلى RLC. عند ترددات عالية جدًا تظهر حثية أسلاك المكثف فينهار سلوكه السعوي.",
  aEn:"Assumptions and limits: the capacitor is ideal with no series resistance or leakage, the generator internal resistance is zero, and the output load draws no current disturbing the divider. A single RC stage slopes only 20 dB per decade; sharper cutoff needs cascaded stages or RLC. At very high frequencies capacitor lead inductance appears and its capacitive behaviour collapses.",
  mAr:"أخطاء شائعة: الظن أن القطع جدار فجائي. وخلط 0.707 جهدًا بنصف الجهد. وتبديل موضعي المقاومة والمكثف فينقلب المرشح إلى تمرير عالٍ دون انتباه. وقياس الخرج كله دون منطقة القطع حيث لا تتغير النسبة فلا يظهر ميل.",
  mEn:"Common mistakes: thinking cutoff is a sudden wall. Confusing 0.707 in voltage with half voltage. Swapping resistor and capacitor positions so the filter flips to high-pass unnoticed. Measuring output only below the cutoff region where the ratio barely changes and no slope shows."},
 quiz:[
  ["مقاومة 1.0 kΩ ومكثف 0.22 µF، تردد قطع مرشح RC المنخفض تقريبًا؟",["723 Hz","220 Hz","4400 Hz"],0,"fc = 1/(2πRC) = 1/(2π×1000×0.22×10⁻⁶) ≈ 723 Hz."],
  ["عند تردد القطع، قدرة الخرج بالنسبة لقدرة الدخل؟",["النصف","0.707","الربع"],0,"الجهد 0.707 والقدرة تتناسب مع مربع الجهد فتنتصف."],
  ["لو بدّلت موضعي المقاومة والمكثف في المرشح، يصبح؟",["مرشح تمرير عالٍ","مرشح تمرير منخفض أحدّ","مضخمًا"],0,"المكثف على التوالي والمقاومة إلى الأرض يمرران العالي ويخنقان المنخفض."]],
 quizEn:[
  ["Resistance 1.0 kohm and capacitance 0.22 uF: the RC low-pass cutoff is about?",["723 Hz","220 Hz","4400 Hz"],0,"fc = 1/(2 pi R C) = 1/(2 pi ×1000×0.22×10⁻⁶) ≈ 723 Hz."],
  ["At cutoff, output power relative to input power is?",["Half","0.707","A quarter"],0,"Voltage is 0.707 and power goes as voltage squared, so it halves."],
  ["Swapping resistor and capacitor positions in the filter makes it?",["A high-pass filter","A sharper low-pass","An amplifier"],0,"Capacitor in series and resistor to ground pass high frequencies and choke low ones."]],
 choice:{q:"مرشح RC منخفض تردد قطعه 1000 Hz ودخله 5000 mV. خرجه عند 1000 Hz؟",opts:["نحو 3536 mV","2500 mV","5000 mV"],ans:0,
  ex:"عند القطع الخرج 0.707 من الدخل: 0.707×5000 ≈ 3536 mV."},
 choiceEn:{q:"An RC low-pass has cutoff 1000 Hz and input 5000 mV. Its output at 1000 Hz is?",opts:["About 3536 mV","2500 mV","5000 mV"],ans:0,
  ex:"At cutoff output is 0.707 of input: 0.707×5000 ≈ 3536 mV."}
});
})();
