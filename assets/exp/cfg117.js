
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
/* Quadratic drag a = -k|v|v integrated numerically (RK4, dt=2ms);
   extraction grid-searches k against the learner's own ranges. */
var rangeDragCache={};
function rangeDrag(v0,k){
  var ckey=v0+"|"+k.toFixed(5);
  if(rangeDragCache[ckey]!=null)return rangeDragCache[ckey];
  var th=Math.PI/4,x=0,y=0,vx=v0*Math.cos(th),vy=v0*Math.sin(th),dt=0.002,g=9.81;
  function acc(vx,vy){var v=Math.hypot(vx,vy);return[-k*v*vx,-g-k*v*vy];}
  for(var i=0;i<20000;i++){
    var a1=acc(vx,vy);
    var a2=acc(vx+a1[0]*dt/2,vy+a1[1]*dt/2);
    var a3=acc(vx+a2[0]*dt/2,vy+a2[1]*dt/2);
    var a4=acc(vx+a3[0]*dt,vy+a3[1]*dt);
    var nvx=vx+dt*(a1[0]+2*a2[0]+2*a3[0]+a4[0])/6;
    var nvy=vy+dt*(a1[1]+2*a2[1]+2*a3[1]+a4[1])/6;
    var nx=x+dt*(vx+nvx)/2,ny=y+dt*(vy+nvy)/2;
    if(ny<0&&vy<0){var f=y/(y-ny);var rr=x+f*(nx-x);rangeDragCache[ckey]=rr;return rr;}
    x=nx;y=ny;vx=nvx;vy=nvy;
  }
  rangeDragCache[ckey]=x;return x;
}
EXPS.push({
 n:117,lab:"ميكانيكا",lvl:1,spec:"mech",bookTag:"Serway · Momentum",
 titleAr:"تصادمات ومركز كتلة",
 titleEn:"Collisions and Centre of Mass",
 goalAr:"على مسار هوائي شبه عديم الاحتكاك تصدم عربة مخفية الكتلة سرعتها المعلنة 1.20 m/s بعربة ساكنة كتلتها تضبطها على درجات متباعدة، فتلتصقان وتتحركان معًا بسرعة مركز الكتلة. تقرأ السرعة المشتركة على بوابة ضوئية وتكتبها بنفسك، وترسم مقلوب السرعة مقابل كتلة العربة الساكنة فيكون ميل الخط مقلوب زخم العربة المتحركة الابتدائي ومنه كتلتها m1 = 1/(الميل × 1.20)، وتقارنها بالمقبولة.",
 goalEn:"On a near-frictionless air track, a cart of hidden mass at stated speed 1.20 m/s collides with a stationary cart whose mass you set over well-spread values; they stick and move together at the centre-of-mass speed. Read the common speed on a photogate and type it yourself, plot reciprocal speed against stationary cart mass so the slope is the reciprocal of the moving cart initial momentum and m1 = 1/(slope x 1.20) gives its mass, compared with the accepted value.",
 topicsAr:["حفظ الزخم في التصادم","سرعة مركز الكتلة لا تتغير بالتصادم","التصادم غير المرن وفقد الطاقة الحركية","استخراج كتلة مخفية من ميل خط"],
 formula:"m_1 u = (m_1+m_2) v \\qquad v_{cm} = \\dfrac{m_1 u}{m_1+m_2}",
 settings:[200,300,400,500,600,700,800,900],setShort:"m2",fmtX:function(x){return x+" g";},
 setTitleAr:"كتلة العربة الساكنة",setTitleEn:"Stationary cart mass",
 readTitle:"Common speed",readUnit:"m/s",readMin:0.05,readMax:2,res:0.001,scatter:0.002,
 samples:[
  {key:"a",m1:0.40,nameAr:"العربة أ",nameEn:"Cart A"},
  {key:"b",m1:0.55,nameAr:"العربة ب",nameEn:"Cart B"},
  {key:"c",m1:0.70,nameAr:"العربة ج",nameEn:"Cart C"}],
 trueRead:function(sm,x){return sm.m1*1.20/(sm.m1+x/1000);},
 pt:function(r){return{x:r.x/1000,y:1/r.read};},
 graph:{xAr:"كتلة العربة الساكنة m2 (kg)",xEn:"Stationary cart mass m2 (kg)",
   yAr:"مقلوب السرعة المشتركة 1/v (s/m)",yEn:"Reciprocal common speed 1/v (s/m)",
   xMin:0,xMax:1.0,yMin:0,yMax:3,
   xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);}},
 graphIntroAr:" : مقلوب السرعة المشتركة ضد كتلة العربة الساكنة",graphIntroEn:" : reciprocal common speed against stationary cart mass",
 colsAr:["القياس","كتلة الساكنة m2 (g)","السرعة المشتركة v (m/s)","زخم الساكنة بعد التصادم (kg·m/s)","الحالة",""],
 colsEn:["Run","Stationary mass m2 (g)","Common speed v (m/s)","Stationary-cart momentum after (kg m/s)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(3),((r.x/1000)*r.read).toFixed(3)];},
 tableAr:"، وكتلة العربة الساكنة من ضبطك والسرعة المشتركة من كتابتك أنت، والرسم مقلوب السرعة ضد كتلة الساكنة وميله مقلوب زخم العربة المتحركة الابتدائي.",
 tableEn:", the stationary cart mass from your setting and the common speed typed by you, the graph of reciprocal speed against stationary mass whose slope is the reciprocal of the moving cart initial momentum.",
 gateHintAr:"وزّع كتل العربة الساكنة من 200 إلى 900 غرام حتى يثبت ميل خط المقلوب.",
 gateHintEn:"Spread the stationary cart masses from 200 to 900 grams so the reciprocal line slope is pinned.",
 ariaAr:"مساحة عمل التصادمات: مسار هوائي وعربة متحركة تصدم عربة ساكنة فتلتصقان، وبوابة ضوئية تقيس السرعة المشتركة. شغّل الطاقة، واضبط كتلة الساكنة، واقرأ السرعة المشتركة واكتبها بالكيباد.",
 ariaEn:"The collisions workspace: an air track, a moving cart colliding with a stationary cart and sticking, and a photogate measuring the common speed. Switch the power on, set the stationary mass, read the common speed and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط كتلة العربة الساكنة، واقرأ السرعة المشتركة بعد الالتصاق على البوابة الضوئية واكتبها بالكيباد عند ست كتل مختلفة على الأقل.",
 hintEn:"Switch the power on, set the stationary cart mass, read the common speed after sticking on the photogate and type it on the keypad at six different masses at least.",
 keypadAr:"اقرأ السرعة المشتركة على شاشة البوابة الضوئية لأقرب 0.001 m/s واكتبها بنفسك؛ تتسجل كما كتبتها.",
 keypadEn:"Read the common speed on the photogate display to the nearest 0.001 m/s and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   var v=st.on?st.read:sm.m1*1.20/(sm.m1+st.x/1000);
   s+=WK.track({p:p,x:60,y:330,w:600});
   /* moving cart + stationary cart stuck, sizes by mass */
   var w1=114,w2=70+st.x/1000*90; /* fixed width: size must not leak m1 */
   var cx=300;
   s+='<g><rect x="'+(cx-w1)+'" y="'+(330-64)+'" width="'+w1+'" height="56" rx="8" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.6"/>'
     +'<rect x="'+cx+'" y="'+(330-64)+'" width="'+w2+'" height="56" rx="8" fill="url(#'+p+'-wood)" stroke="#0b0e11" stroke-width="1.6"/>'
     +'<rect x="'+(cx-7)+'" y="'+(330-52)+'" width="14" height="32" fill="#f0b93e"/></g>';
   s+=txt(cx-w1/2,300,L(sm.nameAr,sm.nameEn)+" · m1 = ?","#e8eef4",12);
   s+=txt(cx+w2/2,300,"m2 = "+st.x+" g","#2b1d0e",12);
   /* velocity arrows before/after */
   s+='<path d="M90 220 L210 220" stroke="#7ec8ff" stroke-width="4"/><path d="M210 220 l-14 -7 l0 14 Z" fill="#7ec8ff"/>';
   s+=txt(150,204,"u = 1.20 m/s","#7ec8ff",13);
   var alen=40+v*90;
   s+='<path d="M'+cx+' 220 L'+(cx+alen)+' 220" stroke="#5ef2c0" stroke-width="4"/><path d="M'+(cx+alen)+' 220 l-14 -7 l0 14 Z" fill="#5ef2c0"/>';
   s+=txt(cx+alen/2,204,st.on?("v = "+v.toFixed(3)+" m/s"):L("سرعة مشتركة","common speed"),"#5ef2c0",13);
   s+=txt(360,392,L("مركز الكتلة يتحرك بالسرعة نفسها قبل التصادم وبعده","centre of mass moves at the same speed before and after"),"#9fb0bd",12);
   s+=disp(p,330,64,250,100,"PHOTOGATE · v",st.on?st.read.toFixed(3):"- -","m/s · LC 0.001 m/s");
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"m1",value:1/(fit.slope*1.20),unit:"kg",accepted:sm.m1};},
 xrows:function(fit,out,sm){return[
   ["ميل خط مقلوب السرعة ضد كتلة العربة الساكنة","The slope of reciprocal speed against stationary cart mass","slope = "+fit.slope.toFixed(3)+" s/(m·kg)"],
   ["مقطع الخط، وهو مقلوب سرعة الإطلاق المعلنة","The intercept, the reciprocal of the stated launch speed","intercept = "+fit.inter.toFixed(3)+" s/m = 1/1.20"],
   ["التعويض: كتلة العربة المتحركة من الميل","Substituting: moving cart mass from the slope","m1 = 1/(slope×1.20) = "+out.value.toFixed(3)+" kg"]];},
 explainAr:function(out,err,sm){return "صدمت "+sm.nameAr+" بسرعة معلنة 1.20 m/s بعربات ساكنة عند ست كتل مختلفة على الأقل وقرأت السرعة المشتركة بعد الالتصاق وكتبتها بنفسك. رسم مقلوب السرعة ضد كتلة الساكنة أعطى خطًا ميله مقلوب الزخم الابتدائي، فالكتلة المستخرجة "+out.value.toFixed(3)+" kg ضد المقبولة "+out.accepted.toFixed(2)+" kg بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الزخم محفوظ وسرعة مركز الكتلة لا يغيرها التصادم، أما الطاقة الحركية فتضيع منها حصة في الالتصاق.";},
 explainEn:function(out,err,sm){return "You collided "+sm.nameEn+" at the stated 1.20 m/s with stationary carts at six different masses at least, reading and typing the common speed after sticking yourself. Plotting reciprocal speed against stationary mass gave a line whose slope is the reciprocal initial momentum, so the extracted mass is "+out.value.toFixed(3)+" kg against the accepted "+out.accepted.toFixed(2)+" kg, an error of "+err.toFixed(2)+" percent. The lesson: momentum is conserved and centre-of-mass speed is unchanged by the collision, while a share of kinetic energy is lost in the sticking.";},
 reportCols:{x:["كتلة الساكنة m2 (g)","Stationary mass m2 (g)"],read:["السرعة المشتركة v (m/s)","Common speed v (m/s)"]},
 instr:{
  aimAr:"استخراج كتلة عربة مخفية من ميل خط مقلوب السرعة المشتركة ضد كتلة العربة الساكنة في تصادم ملتصق.",
  aimEn:"To extract a hidden cart mass from the slope of reciprocal common speed against stationary cart mass in a sticking collision.",
  ideaAr:"في التصادم القصير على مسار شبه عديم الاحتكاك لا دفع خارجي يذكر، فالزخم الكلي محفوظ وسرعة مركز الكتلة ثابتة قبل التصادم وبعده. حين تلتصق العربتان تتحركان بسرعة مركز الكتلة نفسها، وهي زخم المتحركة الابتدائي مقسومًا على مجموع الكتلتين.",
  ideaEn:"In a short collision on a near-frictionless track there is negligible external impulse, so total momentum is conserved and centre-of-mass speed is constant before and after. When the carts stick they move at the centre-of-mass speed itself, the moving cart initial momentum divided by the total mass.",
  worksAr:"سرعة إطلاق العربة المتحركة معلنة 1.20 m/s وكتلتها مخفية، وكتلة الساكنة على درجات المنصة، والسرعة المشتركة تُقرأ على بوابة ضوئية لأقرب 0.001 m/s. مقلوب السرعة خط مستقيم في كتلة الساكنة ميله مقلوب الزخم الابتدائي ومقطعه مقلوب سرعة الإطلاق.",
  worksEn:"The moving cart launch speed is stated 1.20 m/s and its mass hidden, the stationary mass on the bench steps, and the common speed read on a photogate to the nearest 0.001 m/s. Reciprocal speed is a straight line in stationary mass of slope reciprocal initial momentum and intercept reciprocal launch speed.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وكتلة العربة الساكنة من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب السرعة المشتركة كما قرأتها.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, stationary cart mass from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the common speed as read.",
  stepsAr:["بدّل العربة المتحركة من قائمة العينات في الدوك، وصفوف كل عربة محفوظة كما تركتها، وإكمال أي عربة واحدة يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى تظهر العربتان ملتصقتين وسهم السرعة المشتركة.",
   "اضبط كتلة العربة الساكنة من الوسادات أو القائمة، ولاحظ السرعة المشتركة تنقص كلما ثقلت الساكنة.",
   "اقرأ السرعة المشتركة واكتبها بالكيباد، وكرر عند ست كتل مختلفة على الأقل موزعة من 200 إلى 900 غرام؛ فالكتلة المكررة مستبعدة وسببها مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببها مسمّى.",
   "افتح لوحة الرسم والاستخراج: مقلوب السرعة ضد كتلة الساكنة وخط ميله يعطي الكتلة المخفية، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the moving cart from the dock sample popover; every cart keeps its own preserved rows, and completing any one cart is enough.",
   "Switch the power on by tapping its switch in the scene until the carts show stuck with the common speed arrow.",
   "Set the stationary cart mass from the pads or the menu, watching the common speed fall as the stationary cart grows heavier.",
   "Read the common speed and type it on the keypad, repeating at six different masses at least spread from 200 to 900 grams; a repeated mass is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: reciprocal speed against stationary mass with a line whose slope gives the hidden mass, then press the finish button."],
  extractAr:"من أرقامك أنت: خط مقلوب السرعة ضد كتلة الساكنة ميله 1/(m1×1.20) ومقطعه 1/1.20 شاهد على سرعة الإطلاق المعلنة، فالكتلة المخفية من الميل، وتقارن بالمقبولة ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the reciprocal speed against stationary mass line has slope 1/(m1×1.20) and intercept 1/1.20 witnessing the stated launch speed, so the hidden mass comes from the slope, compared with the accepted value with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: حفظ الطاقة الحركية في تصادم ملتصق، وهي تنقص دائمًا وحصتها الضائعة أكبر كلما ثقلت الساكنة. والظن أن سرعة مركز الكتلة تتغير بالتصادم، وهي ثابتة ما دام لا دفع خارجي. ونسيان تحويل الغرام إلى كيلوغرام في الميل. واعتبار التصادم المرن والملتصق قانونين مختلفين للزخم، والزخم محفوظ في كليهما والفرق في الطاقة فقط.",
  watchEn:"Common mistakes: conserving kinetic energy in a sticking collision; it always falls, the lost share growing as the stationary cart heavies. Thinking centre-of-mass speed changes in the collision; it is constant while no external impulse acts. Forgetting to convert grams to kilograms in the slope. Taking elastic and sticking collisions as different momentum laws; momentum is conserved in both, the difference is energy only."},
 prep:{
  methodAr:["شغّل الطاقة واضبط كتلة العربة الساكنة.","اقرأ السرعة المشتركة بعد الالتصاق واكتبها بالكيباد.","كرر عند ست كتل متباعدة وارسم مقلوب السرعة ضد الكتلة واستخرج الكتلة المخفية من الميل."],
  methodEn:["Switch the power on and set the stationary cart mass.","Read the common speed after sticking and type it on the keypad.","Repeat at six spread masses, plot reciprocal speed against mass and extract the hidden mass from the slope."],
  objAr:["تطبيق حفظ الزخم في تصادم ملتصق.","فهم سرعة مركز الكتلة وثباتها عبر التصادم.","استخراج كتلة مخفية من ميل خط مقلوب."],
  objEn:["Apply momentum conservation in a sticking collision.","Understand centre-of-mass speed and its constancy across the collision.","Extract a hidden mass from a reciprocal line slope."],
  princAr:"السرعة المشتركة تساوي زخم العربة المتحركة الابتدائي على مجموع الكتلتين، فمقلوبها خط مستقيم في كتلة العربة الساكنة.",
  princEn:"Common speed equals the moving cart initial momentum over the total mass, so its reciprocal is a straight line in stationary cart mass.",
  predQAr:"عربة كتلتها 0.5 kg بسرعة 1.2 m/s تلتصق بساكنة كتلتها 0.5 kg. السرعة المشتركة؟",
  predQEn:"A 0.5 kg cart at 1.2 m/s sticks to a stationary 0.5 kg cart. Common speed?",
  predOptsAr:["0.6 m/s","1.2 m/s","0.3 m/s"],
  predOptsEn:["0.6 m/s","1.2 m/s","0.3 m/s"],
  predVerdAr:["توقعك: 0.6 m/s، وهو الصواب: الزخم 0.6 يقسم على كتلة كلية 1.0 فيعطي نصف السرعة.",
   "توقعك: السرعة نفسها. الكتلة الكلية تضاعفت والزخم ثابت فالسرعة تنتصف.",
   "توقعك: 0.3 m/s. هذا ربع السرعة، أما تساوي الكتلتين فيعطي النصف بالضبط."],
  predVerdEn:["Your prediction: 0.6 m/s, and that is right: momentum 0.6 over total mass 1.0 gives half the speed.",
   "Your prediction: same speed. Total mass doubled at constant momentum, so speed halves.",
   "Your prediction: 0.3 m/s. That is a quarter; equal masses give exactly half."],
  guideAr:"هدفك كتلة العربة المتحركة المخفية من ميل رسم مقلوب السرعة المشتركة ضد كتلة العربة الساكنة.",
  guideEn:"Your goal is the hidden moving cart mass from the slope of reciprocal common speed against stationary cart mass.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض للكتلة المخفية من الميل.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for the hidden mass from the slope."},
 theory:{
  sAr:"مركز كتلة أي نظام يتحرك كأن كتلة النظام كلها مركزة فيه وقوى الخارج وحدها تؤثر فيه، وقوى الداخل بين أجزائه تلغي بعضها بعضًا. لذلك في تصادم عربتين على مسار هوائي لا يغير التصادم سرعة مركز الكتلة مهما كان عنيفًا أو ملتصقًا أو مرنًا، وهذا هو وجه حفظ الزخم الآخر. الطاقة الحركية قصة أخرى: في الالتصاق تضيع حصة منها حرارة وصوتًا وتشوهًا، وحصتها الضائعة هي بالضبط ما كان فوق طاقة حركة مركز الكتلة نفسه.",
  sEn:"The centre of mass of any system moves as if all its mass were concentrated there and only external forces acted on it, internal forces between its parts cancelling each other. So in a collision of two carts on an air track the collision does not change centre-of-mass speed however violent, sticking or elastic it is, which is the other face of momentum conservation. Kinetic energy is another story: in sticking a share is lost as heat, sound and deformation, exactly the share that was above the kinetic energy of the centre of mass itself.",
  fx:"\\vec p = m_1\\vec u = (m_1+m_2)\\vec v_{cm} \\qquad \\dfrac{1}{v} = \\dfrac{1}{u} + \\dfrac{m_2}{m_1 u}",
  fpAr:"الزخم الكلي كتلة المتحركة في سرعتها الابتدائية ويساوي مجموع الكتلتين في سرعة مركز الكتلة، ومقلوب السرعة المشتركة مقلوب سرعة الإطلاق زائد كتلة الساكنة على زخم المتحركة الابتدائي",
  fpEn:"Total momentum is moving mass times its initial speed, equal to total mass times centre-of-mass speed, and reciprocal common speed is reciprocal launch speed plus stationary mass over moving cart initial momentum",
  dAr:"سرعة الإطلاق معلنة 1.20 m/s وكتلة العربة المتحركة مخفية حتى الاستخراج، وكتلة الساكنة على درجات المنصة بالغرام وتُحوّل إلى كيلوغرام في الرسم. السرعة المشتركة تُقرأ لأقرب 0.001 m/s. العربات الثلاث تختلف في الكتلة المخفية، وإكمال أي عربة واحدة يحقق الهدف. مقطع خط المقلوب شاهد مستقل على سرعة الإطلاق المعلنة.",
  dEn:"Launch speed is stated 1.20 m/s and moving cart mass hidden until extraction, stationary mass on the bench steps in grams converted to kilograms in the graph. Common speed is read to the nearest 0.001 m/s. The three carts differ in hidden mass, and completing any one cart meets the goal. The reciprocal line intercept independently witnesses the stated launch speed.",
  derAr:"اشتقاق خط المقلوب: من حفظ الزخم v = m1u/(m1+m2)، وقلب الطرفين يعطي 1/v = (m1+m2)/(m1u) = 1/u + m2/(m1u)، خط مستقيم في m2 ميله مقلوب الزخم الابتدائي ومقطعه مقلوب سرعة الإطلاق. وفقد الطاقة الحركية في الالتصاق نسبته m2/(m1+m2) من الابتدائية، فكلما ثقلت الساكنة ضاع أكثر وبقيت طاقة مركز الكتلة وحدها.",
  derEn:"Deriving the reciprocal line: from momentum conservation v = m1u/(m1+m2), inverting gives 1/v = (m1+m2)/(m1u) = 1/u + m2/(m1u), a straight line in m2 of slope reciprocal initial momentum and intercept reciprocal launch speed. Kinetic energy lost in sticking is the fraction m2/(m1+m2) of the initial, so the heavier the stationary cart the more is lost, leaving only centre-of-mass kinetic energy.",
  expAr:"مثال محلول خطوة بخطوة: عربة كتلتها 0.55 kg بسرعة 1.20 m/s زخمها 0.66 kg·m/s. تصدم ساكنة 0.45 kg فالسرعة المشتركة 0.66/1.00 = 0.66 m/s، ومقلوبها 1.515 s/m. وتصدم ساكنة 0.85 kg فالسرعة 0.66/1.40 = 0.471 m/s ومقلوبها 2.121. الميل بين النقطتين (2.121−1.515)/0.40 = 1.515، ومقلوبه على 1.20 يعطي 0.55 kg وهي الكتلة المخفية نفسها.",
  expEn:"Worked example, step by step: a cart of mass 0.55 kg at 1.20 m/s has momentum 0.66 kg m/s. Hitting a stationary 0.45 kg cart, common speed is 0.66/1.00 = 0.66 m/s, reciprocal 1.515 s/m. Hitting 0.85 kg, speed is 0.66/1.40 = 0.471 m/s, reciprocal 2.121. Slope between the points (2.121−1.515)/0.40 = 1.515, and its reciprocal over 1.20 gives 0.55 kg, the hidden mass itself.",
  aAr:"افتراضات النموذج وحدوده: مسار عديم الاحتكاك عمليًا وزمن تصادم قصير فلا دفع خارجي أثناءه، والالتصاق تام بلا ارتداد، والحركة على خط واحد بلا دوران. احتكاك صغير يبطئ العربتين بعد التصادم فيجعل السرعة المقاسة بعيدًا عن نقطة التصادم أقل، ولهذا تُقاس السرعة المشتركة قريبًا منها. داخل هذه الحدود حفظ الزخم من أدق قوانين الفيزياء اختبارًا.",
  aEn:"Assumptions and limits: a practically frictionless track and short collision time so no external impulse during it, complete sticking with no rebound, and motion on one line without rotation. Small friction slows the carts after collision, making speed measured far from the collision point lower, so common speed is measured near it. Inside these limits momentum conservation is among the most precisely tested laws of physics.",
  mAr:"أخطاء شائعة: حفظ الطاقة الحركية في الالتصاق. وسرعة مركز كتلة تتغير بالتصادم. وكتلة ساكنة أثقل تعني سرعة مشتركة أكبر، والعكس صحيح. ونسيان أن الزخم متجه، فتصادم عربتين متقابلتين زخمهما يطرح لا يجمع.",
  mEn:"Common mistakes: conserving kinetic energy in sticking. Centre-of-mass speed changing in the collision. A heavier stationary cart meaning larger common speed; the reverse is true. Forgetting momentum is a vector, so head-on carts momenta subtract, not add."},
 quiz:[
  ["عربة 0.4 kg بسرعة 1.2 m/s تلتصق بساكنة 0.8 kg. السرعة المشتركة؟",["0.4 m/s","0.8 m/s","0.6 m/s"],0,"الزخم 0.48 على كتلة كلية 1.2 يساوي 0.4 متر في الثانية."],
  ["في تصادم ملتصق، المحفوظ دائمًا والضائع جزئيًا؟",["الزخم محفوظ والطاقة الحركية تنقص","الطاقة الحركية محفوظة والزخم ينقص","كلاهما محفوظ"],0,"لا دفع خارجي فيحفظ الزخم، والالتصاق يبدد حصة من الطاقة الحركية."],
  ["سرعة مركز كتلة نظام عربتين قبل تصادمهما 0.5 m/s. بعد تصادم ملتصق عنيف؟",["0.5 m/s نفسها","صفر","أقل بحسب العنف"],0,"قوى التصادم داخلية فلا تغير سرعة مركز الكتلة ما دام لا دفع خارجي."],
  ["عربتان متساويتا الكتلة تلتصقان بعد التصادم. السرعة المشتركة؟", ["نصف سرعة القادمة", "نفس سرعة القادمة", "ربع سرعة القادمة"], 0, "حفظ كمية الحركة: m u = 2m v فتكون v = u/2."],
  ["في التصادم غير المرن تمامًا، المحفوظ هو؟", ["كمية الحركة لا طاقة الحركة", "طاقة الحركة لا كمية الحركة", "كلاهما"], 0, "الالتصاق يبدد جزءًا من طاقة الحركة وكمية الحركة محفوظة."]],
 quizEn:[
  ["A 0.4 kg cart at 1.2 m/s sticks to a stationary 0.8 kg cart. Common speed?",["0.4 m/s","0.8 m/s","0.6 m/s"],0,"Momentum 0.48 over total mass 1.2 equals 0.4 metres per second."],
  ["In a sticking collision, always conserved and partly lost?",["Momentum conserved, kinetic energy falls","Kinetic energy conserved, momentum falls","Both conserved"],0,"No external impulse so momentum is conserved; sticking dissipates a share of kinetic energy."],
  ["Centre-of-mass speed of two carts before collision is 0.5 m/s. After a violent sticking collision?",["The same 0.5 m/s","Zero","Less according to violence"],0,"Collision forces are internal and do not change centre-of-mass speed while no external impulse acts."],
  ["Two equal-mass carts stick after colliding. Their common speed is?", ["Half the incoming speed", "The incoming speed", "A quarter of it"], 0, "Momentum: m u = 2m v, so v = u/2."],
  ["In a perfectly inelastic collision, what is conserved?", ["Momentum, not kinetic energy", "Kinetic energy, not momentum", "Both"], 0, "Sticking dissipates kinetic energy; momentum is conserved."]],
 choice:{q:"عربة 0.7 kg بسرعة 1.2 m/s تلتصق بساكنة 0.5 kg. السرعة المشتركة تقريبًا؟",opts:["0.7 m/s","1.2 m/s","0.5 m/s"],ans:0,
  ex:"الزخم 0.84 على كتلة كلية 1.2 يساوي 0.7 متر في الثانية."},
 choiceEn:{q:"A 0.7 kg cart at 1.2 m/s sticks to a stationary 0.5 kg cart. Common speed about?",opts:["0.7 m/s","1.2 m/s","0.5 m/s"],ans:0,
  ex:"Momentum 0.84 over total mass 1.2 equals 0.7 metres per second."}
});
})();
