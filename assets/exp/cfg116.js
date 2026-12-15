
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
 n:116,figFn:function(t){return Math.pow(t,0.72);},figCapAr:"منحنى المدى ضد مربع سرعة الإطلاق ينحني تحت خط الفراغ المستقيم، والانحناء يزداد عند السرعات العالية لأن مقاومة الهواء تربيعية.",figCapEn:"Range against launch speed squared bends below the straight vacuum line, and the bending grows at high speeds because air drag is quadratic.",lab:"ميكانيكا",lvl:1,spec:"mech",bookTag:"Serway · Projectile",
 titleAr:"حركة مقذوفات بمقاومة هواء",
 titleEn:"Projectile Motion with Air Drag",
 goalAr:"تطلق كرة بمدفع زنبركي بزاوية معلنة 45 درجة وسرعات إطلاق متباعدة، وتقرأ مدى سقوطها على شريط القياس وتكتبه بنفسك. تقارن مداك بالمدى الفراغي v0²/g فتراه أقصر منه دائمًا، وتستخرج معامل مقاومة الهواء التربيعية k بملاءمة نموذج السحب لمداك المقاس، وتقارنه بالمقبول لهذه الكرة.",
 goalEn:"Launch a ball from a spring cannon at a stated 45 degree angle and well-spread launch speeds, read its landing range on the measuring tape and type it yourself. Compare your range with the vacuum range v0 squared over g, always shorter, and extract the quadratic air-drag coefficient k by fitting the drag model to your measured ranges, compared with the accepted value for this ball.",
 topicsAr:["المدى الفراغي وزاوية 45 درجة","مقاومة الهواء التربيعية ومعاملها","لماذا يقصر المدى مع السرعة نسبيًا","استخراج معامل السحب بملاءمة نموذج"],
 formula:"R_{vac} = \\dfrac{v_0^2}{g} \\qquad \\vec a_{drag} = -k|\\vec v|\\,\\vec v",
 settings:[8,11,14,17,20,23,26,29],setShort:"v0",fmtX:function(x){return x+" m/s";},
 setTitleAr:"سرعة الإطلاق",setTitleEn:"Launch speed",
 readTitle:"Range",readUnit:"m",readMin:0,readMax:100,res:0.1,scatter:0.0016,
 samples:[
  {key:"a",k:0.004,nameAr:"الكرة أ",nameEn:"Ball A"},
  {key:"b",k:0.008,nameAr:"الكرة ب",nameEn:"Ball B"},
  {key:"c",k:0.014,nameAr:"الكرة ج",nameEn:"Ball C"}],
 trueRead:function(sm,x){return rangeDrag(x,sm.k);},
 pt:function(r){return{x:r.x*r.x,y:r.read};},
 graph:{xAr:"مربع سرعة الإطلاق v0² ((m/s)²)",xEn:"Launch speed squared v0² ((m/s)²)",
   yAr:"المدى R (m)",yEn:"Range R (m)",
   xMin:0,xMax:900,yMin:0,yMax:90,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : المدى ضد مربع سرعة الإطلاق، منحنيًا تحت خط الفراغ",graphIntroEn:" : range against launch speed squared, curving below the vacuum line",
 colsAr:["القياس","سرعة الإطلاق (m/s)","المدى المقاس (m)","المدى الفراغي (m)","الحالة",""],
 colsEn:["Run","Launch speed (m/s)","Measured range (m)","Vacuum range (m)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(1),(r.x*r.x/9.81).toFixed(1)];},
 tableAr:"، وسرعة الإطلاق من ضبطك والمدى من كتابتك أنت، والرسم المدى ضد مربع السرعة منحنيًا تحت خط الفراغ، والاستخراج بملاءمة نموذج السحب التربيعي لنقاطك.",
 tableEn:", the launch speed from your setting and the range typed by you, the graph of range against speed squared curving below the vacuum line, extraction by fitting the quadratic drag model to your points.",
 gateHintAr:"وزّع سرعات الإطلاق من 8 إلى 29 مترًا في الثانية حتى يظهر انحناء السحب بوضوح عند السرعات العالية.",
 gateHintEn:"Spread the launch speeds from 8 to 29 metres per second so drag curvature shows clearly at high speeds.",
 ariaAr:"مساحة عمل المقذوفات: مدفع زنبركي بزاوية 45 درجة ومسار كرة منحني بمقاومة الهواء وشريط قياس مدى. شغّل الطاقة، واضبط سرعة الإطلاق، واقرأ المدى واكتبه بالكيباد.",
 ariaEn:"The projectile workspace: a spring cannon at 45 degrees, a ball trajectory curved by air drag and a range measuring tape. Switch the power on, set the launch speed, read the range and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط سرعة الإطلاق، واقرأ مدى سقوط الكرة على شريط القياس واكتبه بالكيباد عند ست سرعات مختلفة على الأقل.",
 hintEn:"Switch the power on, set the launch speed, read the ball landing range on the measuring tape and type it on the keypad at six different speeds at least.",
 keypadAr:"اقرأ مدى السقوط على شريط القياس لأقرب 0.1 m واكتبه بنفسك؛ يتسجل كما كتبته.",
 keypadEn:"Read the landing range on the measuring tape to the nearest 0.1 m and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   var R=st.on?st.read:rangeDrag(st.x,sm.k);
   var Rv=st.x*st.x/9.81;
   var ox=110,oy=360,scale=Math.min(7.2,520/Math.max(Rv,10));
   /* vacuum parabola dashed */
   var d1="",d2="";
   for(var i=0;i<=40;i++){var t=i/40;
     var xv=ox+Rv*t*scale,yv=oy-4*(Rv/4)*t*(1-t)*scale*0.62;
     d1+=(i?"L":"M")+xv.toFixed(1)+" "+yv.toFixed(1)+" ";
     var xd=ox+R*Math.pow(t,0.92)*scale,yd=oy-4*(R/4)*Math.pow(t,0.85)*(1-t)*scale*0.62;
     d2+=(i?"L":"M")+xd.toFixed(1)+" "+yd.toFixed(1)+" ";}
   s+='<path d="'+d1+'" fill="none" stroke="#7d99a3" stroke-width="2" stroke-dasharray="6 5" opacity="0.7"/>';
   if(st.on)s+='<path d="'+d2+'" fill="none" stroke="#5ef2c0" stroke-width="3.5"/>';
   s+=txt(ox+Rv*scale*0.72,oy-Rv*scale*0.34,L("فراغ","vacuum"),"#7d99a3",11);
   s+=txt(ox+R*scale*0.55,oy-R*scale*0.30,L("بهواء","with air"),"#5ef2c0",11);
   /* cannon at 45 degrees */
   s+='<g transform="rotate(-45 '+ox+' '+oy+')"><rect x="'+(ox-14)+'" y="'+(oy-16)+'" width="86" height="32" rx="8" fill="url(#'+p+'-anod)" stroke="#0b0e11"/></g>'
     +'<circle cx="'+ox+'" cy="'+oy+'" r="17" fill="#39414a" stroke="#0b0e11" stroke-width="2"/>'
     +'<rect x="'+(ox-44)+'" y="'+oy+'" width="88" height="14" rx="5" fill="url(#'+p+'-wood)" stroke="#0b0e11"/>';
   s+=txt(ox,oy+38,"45° · v0 = "+st.x+" m/s","#f0b93e",13);
   /* landing marker + tape */
   s+='<line x1="'+ox+'" y1="'+(oy+58)+'" x2="660" y2="'+(oy+58)+'" stroke="#9fb0bd" stroke-width="3"/>';
   for(var m=0;m<=8;m++)s+='<line x1="'+(ox+m*68)+'" y1="'+(oy+50)+'" x2="'+(ox+m*68)+'" y2="'+(oy+66)+'" stroke="#9fb0bd" stroke-width="2"/>';
   if(st.on)s+='<circle cx="'+(ox+R*scale)+'" cy="'+oy+'" r="10" fill="#f0b93e" stroke="#0b0e11" stroke-width="2"/>'
     +'<line x1="'+(ox+R*scale)+'" y1="'+oy+'" x2="'+(ox+R*scale)+'" y2="'+(oy+58)+'" stroke="#f0b93e" stroke-width="2" stroke-dasharray="4 3"/>';
   s+=disp(p,356,64,220,100,"RANGE · R",st.on?st.read.toFixed(1):"- -","m · LC 0.1 m");
   s+=txt(180,80,L(sm.nameAr,sm.nameEn),"#c9d4de",13);
   s+=txt(180,104,L("المنحنى المتقطع: بلا هواء","dashed curve: no air"),"#9fb0bd",12);
   s+=psuBox(p,st.on);
   return s;
 },
 extractCustom:function(rows,sm,counted,excluded,pts,gates){
   var NEED=6;
   if(counted.length<NEED||gates.distinct<NEED)
     return{ok:false,pts:pts,excluded:excluded,gates:gates};
   /* two-stage grid: the coarse 0.00025 step alone quantises k
      by 6 percent for the lightest-drag ball, so refine around
      the coarse best to 0.00001 before grading */
   function sseAt(k){var sse=0;
     counted.forEach(function(r){var d=rangeDrag(r.x,k)-r.read;sse+=d*d;});
     return sse;}
   var best=null;
   for(var k=0.0005;k<=0.030001;k+=0.00025){
     var sse=sseAt(k);
     if(!best||sse<best.sse)best={k:k,sse:sse};
   }
   var lo=Math.max(0.0001,best.k-0.00025),hi=best.k+0.00025;
   for(var k2=lo;k2<=hi+1e-9;k2+=0.00001){
     var sse2=sseAt(k2);
     if(sse2<best.sse)best={k:k2,sse:sse2};
   }
   var err=Math.abs(best.k-sm.k)/sm.k*100;
   var top=counted.reduce(function(a,r){return r.x>a.x?r:a;},counted[0]);
   var xrows=[
     ["ملاءمة نموذج السحب التربيعي لمداك المقاس عند كل السرعات","Fitting the quadratic drag model to your measured ranges at all speeds","k grid search, SSE = "+best.sse.toFixed(3)+" m²"],
     ["المدى الفراغي عند أعلى سرعة قستها مقابل مداك المقاس عندها","Vacuum range at the highest speed you measured against your measured range there",
      "v0 = "+top.x+" m/s: Rvac = "+(top.x*top.x/9.81).toFixed(1)+" m, R = "+top.read.toFixed(1)+" m"],
     ["التعويض: معامل السحب المستخرج من الملاءمة","Substituting: drag coefficient extracted from the fit","k = "+best.k.toFixed(4)+" /m"],
     ["القيمة المقبولة ونسبة خطأ مستخرجك","The accepted value and your percentage error","k true = "+sm.k.toFixed(3)+" /m (error "+err.toFixed(2)+"%)"]];
   /* fit:null - the points curve below the vacuum line; a
      straight best-fit line through them would misstate the model */
   return{ok:true,pts:pts,excluded:excluded,gates:gates,fit:null,
     result:{sym:"k",value:best.k,unit:"/m",accepted:sm.k,errPct:err},
     xrows:xrows,
     explainAr:"أطلقت "+sm.nameAr+" بزاوية 45 درجة عند ست سرعات مختلفة على الأقل وقرأت مدى السقوط وكتبته بنفسك، فجاء مداك أقصر من الفراغي دائمًا وبفارق يكبر مع السرعة. ملاءمة نموذج السحب التربيعي لنقاطك أعطت معامل مقاومة k = "+best.k.toFixed(4)+" لكل متر ضد المقبول "+sm.k.toFixed(3)+" بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: مقاومة الهواء تربيعية في السرعة، فمضاعفة سرعة الإطلاق لا تضاعف المدى أربع مرات كما في الفراغ.",
     explainEn:"You launched "+sm.nameEn+" at 45 degrees at six different speeds at least, reading and typing the landing range yourself, your range always shorter than vacuum by a gap growing with speed. Fitting the quadratic drag model to your points gave drag coefficient k = "+best.k.toFixed(4)+" per metre against the accepted "+sm.k.toFixed(3)+", an error of "+err.toFixed(2)+" percent. The lesson: air drag is quadratic in speed, so doubling launch speed does not quadruple range as in vacuum."};
 },
 reportCols:{x:["سرعة الإطلاق (m/s)","Launch speed (m/s)"],read:["المدى المقاس (m)","Measured range (m)"]},
 instr:{
  aimAr:"استخراج معامل مقاومة الهواء التربيعية لكرة من ملاءمة نموذج السحب لمداها المقاس عند سرعات إطلاق متباعدة.",
  aimEn:"To extract a ball quadratic air-drag coefficient by fitting the drag model to its measured range at well-spread launch speeds.",
  ideaAr:"في الفراغ المدى عند 45 درجة يساوي مربع سرعة الإطلاق على g، والمسار قطع مكافئ متماثل. الهواء يضيف قوة سحب تعاكس السرعة وتتناسب مع مربعها، فتقصر المدى وتشوه التماثل: النزول أشد انحدارًا من الصعود. معامل السحب k يلخص كتلة الكرة وحجمها وشكلها في رقم واحد بوحدة مقلوب الطول.",
  ideaEn:"In vacuum the range at 45 degrees equals launch speed squared over g, and the trajectory is a symmetric parabola. Air adds a drag force opposing velocity and proportional to its square, shortening the range and breaking symmetry: descent is steeper than ascent. The drag coefficient k summarises the ball mass, size and shape in one number of reciprocal length units.",
  worksAr:"زاوية الإطلاق معلنة 45 درجة ثابتة، وسرعة الإطلاق على درجات المنصة، والمدى يُقرأ على شريط قياس لأقرب 0.1 m. المسار المتقطع في المشهد هو الفراغي والمتصل هو بهواء، والفارق بينهما يكبر مع السرعة.",
  worksEn:"Launch angle is stated fixed 45 degrees, launch speed on the bench steps, and range read on a measuring tape to the nearest 0.1 m. The dashed trajectory in the scene is vacuum and the solid is with air, the gap between them growing with speed.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وسرعة الإطلاق من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب المدى كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, launch speed from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the range as read.",
  stepsAr:["بدّل الكرة من قائمة العينات في الدوك، وصفوف كل كرة محفوظة كما تركتها، وإكمال أي كرة واحدة يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يظهر مسار الكرة وعلامة سقوطها على شريط القياس.",
   "اضبط سرعة الإطلاق من الوسادات أو القائمة، وقارن مسار الهواء المتصل بمسار الفراغ المتقطع.",
   "اقرأ المدى واكتبه بالكيباد، وكرر عند ست سرعات مختلفة على الأقل موزعة من 8 إلى 29 مترًا في الثانية؛ فالسرعة المكررة مستبعدة وسببها مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: المدى ضد مربع السرعة منحنيًا تحت خط الفراغ، وملاءمة النموذج تعطي معامل السحب، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the ball from the dock sample popover; every ball keeps its own preserved rows, and completing any one ball is enough.",
   "Switch the power on by tapping its switch in the scene until the ball trajectory and landing marker show on the measuring tape.",
   "Set the launch speed from the pads or the menu, comparing the solid air trajectory with the dashed vacuum one.",
   "Read the range and type it on the keypad, repeating at six different speeds at least spread from 8 to 29 metres per second; a repeated speed is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: range against speed squared curving below the vacuum line, model fitting giving the drag coefficient, then press the finish button."],
  extractAr:"من أرقامك أنت: المنصة تدمج معادلات الحركة بسحب تربيعي عدديًا عند قيم k متدرجة وتختار ما يطابق مداك المقاس بأقل مربعات فروق، ويقارن المعامل بالمقبول لهذه الكرة ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the bench integrates the equations of motion with quadratic drag numerically at stepped k values and chooses what matches your measured ranges with least squared differences; the coefficient is compared with the accepted value for this ball, with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: استعمال قانون المدى الفراغي في الهواء ثم لوم القياس. والظن أن السحب خطي في السرعة دائمًا، وهو تربيعي عند سرعات الكرة المعتادة وخطي فقط للجسيمات الدقيقة البطيئة. ونسيان أن زاوية أقصى مدى في الهواء أقل من 45 درجة لأن البقاء الطويل في الهواء يكلف سحبًا. والخلط بين معامل السحب k هنا ومعامل السحب اللابعدي في هندسة الطيران.",
  watchEn:"Common mistakes: using the vacuum range law in air then blaming the measurement. Thinking drag is always linear in speed; it is quadratic at ordinary ball speeds and linear only for tiny slow particles. Forgetting the maximum-range angle in air is below 45 degrees because long airtime costs drag. Confusing the drag coefficient k here with the dimensionless drag coefficient of aeronautical engineering."},
 prep:{
  methodAr:["شغّل الطاقة واضبط سرعة الإطلاق بزاوية 45 درجة.","اقرأ مدى السقوط على شريط القياس واكتبه بالكيباد.","كرر عند ست سرعات متباعدة ولاءم نموذج السحب التربيعي لاستخراج k."],
  methodEn:["Switch the power on and set the launch speed at 45 degrees.","Read the landing range on the measuring tape and type it on the keypad.","Repeat at six spread speeds and fit the quadratic drag model to extract k."],
  objAr:["مقارنة المدى الحقيقي بالمدى الفراغي.","فهم السحب التربيعي وتشويهه تماثل المسار.","استخراج معامل سحب بملاءمة نموذج عددي."],
  objEn:["Compare real range with vacuum range.","Understand quadratic drag and its breaking of trajectory symmetry.","Extract a drag coefficient by fitting a numerical model."],
  princAr:"تسارع السحب يساوي سالب k في مقدار السرعة في متجه السرعة، فالمدى أقصر من الفراغي دائمًا وبفارق يكبر مع سرعة الإطلاق.",
  princEn:"Drag acceleration equals minus k times speed magnitude times the velocity vector, so range is always shorter than vacuum by a gap growing with launch speed.",
  predQAr:"كرة أُطلقت بسرعة مضاعفة في الهواء. مداها مقارنة بالمدى الأصلي؟",
  predQEn:"A ball launched at double speed in air. Its range compared with the original?",
  predOptsAr:["أقل من أربعة أمثال بسبب السحب التربيعي","أربعة أمثال بالضبط كما في الفراغ","ضعفان بالضبط"],
  predOptsEn:["Less than four times because of quadratic drag","Exactly four times as in vacuum","Exactly twice"],
  predVerdAr:["توقعك: أقل من أربعة أمثال، وهو الصواب: السحب يكبر مع مربع السرعة فيأكل جزءًا أكبر من المدى الفراغي عند السرعة العالية.",
   "توقعك: أربعة أمثال. هذا قانون الفراغ، والهواء يخصم نسبة أكبر كلما زادت السرعة.",
   "توقعك: ضعفان. حتى مع السحب المدى يكبر بأكثر من الضعف، لكنه لا يبلغ أربعة الأمثال الفراغية."],
  predVerdEn:["Your prediction: less than four times, and that is right: drag grows with speed squared, eating a larger share of vacuum range at high speed.",
   "Your prediction: four times. That is the vacuum law; air deducts a larger fraction as speed rises.",
   "Your prediction: twice. Even with drag range grows by more than double, but never reaches the vacuum fourfold."],
  guideAr:"هدفك معامل مقاومة الهواء k من ملاءمة نموذج السحب التربيعي لمداك المقاس عند سرعات متباعدة.",
  guideEn:"Your goal is the air-drag coefficient k from fitting the quadratic drag model to your measured ranges at spread speeds.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك منحنية تحت خط الفراغ وخطوات ملاءمة النموذج لمعامل السحب.",
  guideExEn:"Open the graph and extraction panel to see your points curving below the vacuum line and the model-fitting steps for the drag coefficient."},
 theory:{
  sAr:"كتب الفيزياء تبدأ بالمقذوف في الفراغ لأنه يحل بورقة وقلم: مدى يساوي مربع السرعة على g عند 45 درجة ومسار متماثل. لكن كل كرة حقيقية تطير في هواء يقاومها بقوة تتناسب مع مربع سرعتها، فتقصر مداها وتجعل نزولها أشد من صعودها. الفرق بين النموذجين ليس تصحيحًا صغيرًا عند السرعات العالية: كرة تنس سريعة تخسر جزءًا كبيرًا من مداها الفراغي. في هذه التجربة تقيس المدى عند سرعات متباعدة وتستخرج معامل السحب بملاءمة النموذج العددي لقياساتك، وهي طريقة الفيزياء الحديثة حين لا يوجد حل مغلق.",
  sEn:"Physics books start with the vacuum projectile because it solves with paper and pencil: range equals speed squared over g at 45 degrees and a symmetric trajectory. But every real ball flies in air resisting it with a force proportional to speed squared, shortening its range and making descent steeper than ascent. The difference between the models is no small correction at high speeds: a fast tennis ball loses a large share of its vacuum range. In this experiment you measure range at spread speeds and extract the drag coefficient by fitting the numerical model to your measurements, the modern physics method when no closed solution exists.",
  fx:"m\\dfrac{d\\vec v}{dt} = m\\vec g - k m |\\vec v|\\,\\vec v \\qquad R_{vac} = \\dfrac{v_0^2}{g}",
  fpAr:"الكتلة في التسارع تساوي الوزن ناقص قوة سحب تربيعية معاملها k في الكتلة في مقدار السرعة في متجه السرعة، والمدى الفراغي مربع سرعة الإطلاق على تسارع الجاذبية",
  fpEn:"Mass times acceleration equals weight minus a quadratic drag force of coefficient k times mass times speed magnitude times velocity vector, and vacuum range is launch speed squared over gravitational acceleration",
  dAr:"زاوية الإطلاق معلنة 45 درجة وسرعة الإطلاق على درجات المنصة والمدى يُقرأ لأقرب 0.1 m. معامل السحب k بوحدة مقلوب المتر مخفي حتى الاستخراج ويختلف بين الكرات الثلاث بحسب كتلتها وحجمها، وإكمال أي كرة واحدة يحقق الهدف. سرعة حدية الكرة عند سقوطها الرأسي هي جذر g على k، فكلما كبر k صغرت السرعة الحدية وقصر المدى.",
  dEn:"Launch angle is stated 45 degrees, launch speed on the bench steps and range read to the nearest 0.1 m. Drag coefficient k in reciprocal metres is hidden until extraction and differs among the three balls by mass and size, and completing any one ball meets the goal. The ball terminal speed in vertical fall is the square root of g over k, so larger k means smaller terminal speed and shorter range.",
  derAr:"اشتقاق النموذج: قوة السحب عند سرعات الكرة تتناسب مع كثافة الهواء ومساحة مقطع الكرة ومربع السرعة، وقسمتها على الكتلة تعطي تسارعًا معامله k يجمع هذه كلها. المعادلتان الأفقي والرأسي مقترنتان بمقدار السرعة المشترك فلا حل مغلق بسيط، والتكامل العددي خطوة خطوة هو الحل العملي. ملاءمة k لقياسات مدى عند سرعات متباعدة تفصله عن أخطاء قياس المدى لأن أثره يكبر مع السرعة بنمط مميز لا يشبه خطأ ثابتًا.",
  derEn:"Deriving the model: drag force at ball speeds is proportional to air density, ball cross-section and speed squared, and dividing by mass gives an acceleration whose coefficient k gathers all of these. The horizontal and vertical equations are coupled by the shared speed magnitude so no simple closed solution exists, and step-by-step numerical integration is the practical solution. Fitting k to range measurements at spread speeds separates it from range measurement errors because its effect grows with speed in a distinctive pattern unlike a constant error.",
  expAr:"مثال محلول خطوة بخطوة: كرة معاملها 0.008 لكل متر أُطلقت بسرعة 20 مترًا في الثانية بزاوية 45 درجة. المدى الفراغي 400/9.81 يساوي 40.8 مترًا، أما بالتكامل العددي مع السحب فالمدى نحو 32.8 مترًا، أي خسارة نحو خمس المدى. وعند 10 أمتار في الثانية المدى الفراغي 10.2 مترًا والمقاس نحو 9.6 مترًا، خسارة أصغر نسبيًا لأن السحب التربيعي يضعف سريعًا عند السرعات الصغيرة.",
  expEn:"Worked example, step by step: a ball of coefficient 0.008 per metre launched at 20 metres per second at 45 degrees. Vacuum range 400/9.81 is 40.8 metres, while numerical integration with drag gives range about 32.8 metres, a loss of about a fifth. At 10 metres per second vacuum range is 10.2 metres and measured about 9.6 metres, a smaller relative loss because quadratic drag weakens fast at small speeds.",
  aAr:"افتراضات النموذج وحدوده: هواء ساكن بلا رياح، وكرة لا تدور فلا قوة ماغنوس ترفعها أو تخفضها، ومعامل سحب ثابت مع السرعة وهو يتغير قليلًا عند أزمة السحب للكرات الملساء. والإطلاق والسقوط على الارتفاع نفسه. داخل هذه الحدود النموذج التربيعي يصف كرات الرياضة وصفًا ممتازًا، وهو ما تستعمله محاكيات المقذوفات الحقيقية.",
  aEn:"Assumptions and limits: still air with no wind, a non-spinning ball so no Magnus force lifts or drops it, and drag coefficient constant with speed, though it changes somewhat at the drag crisis for smooth balls. Launch and landing at the same height. Inside these limits the quadratic model describes sports balls excellently, which is what real projectile simulators use.",
  mAr:"أخطاء شائعة: مدى فراغي في هواء. وسحب خطي عند سرعات الكرة. وزاوية أقصى مدى 45 درجة في الهواء، وهي أقل لأن زمن الطيران الطويل يكلف سحبًا. والظن أن الكرة الأثقل تسقط أسرع بالجاذبية، وفرقها الحقيقي أن k أصغر فتقاوم السحب بزخمها.",
  mEn:"Common mistakes: vacuum range in air. Linear drag at ball speeds. Maximum-range angle 45 degrees in air; it is less because long flight time costs drag. Thinking a heavier ball falls faster by gravity; its real difference is smaller k, resisting drag with its momentum."},
 quiz:[
  ["كرة أُطلقت بسرعة 20 m/s بزاوية 45 درجة في الفراغ. مداها؟",["نحو 40.8 m","نحو 20.4 m","نحو 81.6 m"],0,"المدى الفراغي مربع السرعة على g يساوي 400/9.81 نحو 40.8 مترًا."],
  ["ليه نزول الكرة في الهواء أشد انحدارًا من صعودها؟",["لأن السحب أكل سرعتها الأفقية طوال الطيران فتقدمها يبطأ وهي تهبط","لأن الجاذبية تكبر عند النزول","لأن الهواء يدفعها لأسفل"],0,"السحب ينقص المركبة الأفقية باستمرار، فعند النزول تتقدم ببطء وتهبط بسرعة فيشتد الميل."],
  ["كرة معامل سحبها 0.008 لكل متر. سرعتها الحدية في سقوط رأسي تقريبًا؟",["35 m/s","12 m/s","1225 m/s"],0,"السرعة الحدية جذر g على k يساوي جذر 9.81/0.008 نحو 35 مترًا في الثانية."],
  ["مقاومة الهواء مقارنة بمدى الفراغ عند السرعة نفسها؟", ["تنقص المدى", "تزيد المدى", "لا تؤثر"], 0, "المقاومة تبدد الطاقة فتقصر المدى."],
  ["مدى الفراغ عند v0 = 10 m/s وزاوية 45°؟", ["10.2 m", "5.1 m", "20.4 m"], 0, "R = v0²/g = 100/9.81 ≈ 10.2 m عند 45°."]],
 quizEn:[
  ["A ball launched at 20 m/s at 45 degrees in vacuum. Its range?",["About 40.8 m","About 20.4 m","About 81.6 m"],0,"Vacuum range is speed squared over g, 400/9.81 about 40.8 metres."],
  ["Why is a ball descent in air steeper than its ascent?",["Drag ate its horizontal speed throughout flight so it advances slowly while falling","Gravity grows on descent","Air pushes it downward"],0,"Drag continually reduces the horizontal component, so on descent it advances slowly and falls fast, steepening the slope."],
  ["A ball of drag coefficient 0.008 per metre. Its terminal speed in vertical fall about?",["35 m/s","12 m/s","1225 m/s"],0,"Terminal speed is square root of g over k, sqrt(9.81/0.008) about 35 metres per second."],
  ["Air drag compared with the vacuum range at the same speed?", ["Shortens the range", "Lengthens the range", "Has no effect"], 0, "Drag dissipates energy, shortening the range."],
  ["Vacuum range at v0 = 10 m/s and 45° is?", ["10.2 m", "5.1 m", "20.4 m"], 0, "R = v0²/g = 100/9.81 ≈ 10.2 m at 45°."]],
 choice:{q:"مدى كرة في الهواء عند سرعة إطلاق عالية مقارنة بمداها الفراغي؟",opts:["أقصر دائمًا وبفارق يكبر مع السرعة","أطول لأن الهواء يحملها","مساوٍ له"],ans:0,
  ex:"السحب التربيعي يعاكس الحركة دائمًا فيقصر المدى، وأثره النسبي يكبر مع سرعة الإطلاق."},
 choiceEn:{q:"A ball range in air at high launch speed compared with its vacuum range?",opts:["Always shorter, by a gap growing with speed","Longer because air carries it","Equal to it"],ans:0,
  ex:"Quadratic drag always opposes motion, shortening range, its relative effect growing with launch speed."}
});
})();
