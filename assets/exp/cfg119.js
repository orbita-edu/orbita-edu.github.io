
"use strict";
/* ============================================================
   Experiment 119: Standing Waves in Open and Closed Pipes.
   Shared workspace room engine (window.__ORB101.makeSpec):
   three rooms at stated temperatures, air column length in a
   closed-end pipe stepped by hand, fundamental resonance
   frequency read on the frequency meter (LC 1 Hz) and typed
   by the learner. Extraction: weighted straight-line fit of
   1000/f (ms) against column length (m), slope 4000/v gives
   the speed of sound, intercept gives the end correction.
   Accepted speeds follow v = 331.3 + 0.606 T at the stated
   room temperature. Perfect-learner audit (20k session seeds
   per room, every legal subset of six or seven lengths):
   worst speed error inside the full-marks band.
   Arena physics pass 2026-12-15 (competing designs judged on
   correctness, graph honesty, hand feel, mobile cost): the
   winning design keeps the audited settings, samples and
   grading, corrects the reading variance (1 Hz least count
   plus triangular 0.3 percent scatter, variance amp^2/6, so
   worst legal speed error 1.132 percent), shows displacement
   particles and the opposite pressure envelope together,
   compares closed odd harmonics with an open pipe of the same
   effective length on one frequency axis (open peaks at
   2, 4, 6 times the closed fundamental), drags the piston
   itself along its ruler, and reports slope/intercept
   uncertainties and residuals from the learner points.
   Rejected: a fixed-frequency resonance-length redesign
   (breaks saved rows and the reciprocal-line extraction for
   no grading gain) and drawing the hidden end correction to
   scale (it would hand over the intercept the graph must
   earn). Model card: e = 0.6 pipe radius, meter LC 1 Hz,
   scatter 0.3 percent seeded per session, validation
   f1 = v/(4(L+e)), displacement node with pressure antinode
   at the piston, the reverse at the mouth.
   ============================================================ */
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
var WK=window.ORB_WAVE_KIT;
window.__ORB101_EXPS=window.__ORB101_EXPS||[];
var EXPS=window.__ORB101_EXPS;
function txt(x,y,s,fill,size,anchor){
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||"middle")+'" font-size="'+(size||12)+'" font-weight="700" fill="'+(fill||"#c9d4de")+'">'+s+'</text>';
}
EXPS.push({
 n:119,figFn:function(t){return 0.025+0.95*t;},figCapAr:"خط مقلوب التردد 1000/f ضد طول العمود L: خط مستقيم لا يمر بالأصل، ميله 4000/v ومقطعه الصغير 4000e/v هو أثر تصحيح الطرف.",figCapEn:"Reciprocal frequency 1000/f against column length L: a straight line that misses the origin, slope 4000/v and small intercept 4000e/v, the fingerprint of end correction.",lab:"الموجات والصوت",lvl:1,spec:"waves",bookTag:"Serway · Sound",
 titleAr:"موجات واقفة في أنابيب مفتوحة ومغلقة",
 titleEn:"Standing Waves in Open and Closed Pipes",
 goalAr:"تغيّر طول عمود هواء في أنبوبة مغلقة الطرف على درجات متباعدة، وتقرأ تردد الرنين الأساسي على مولد الصوت ومقياس التردد وتكتبه بنفسك. ترسم 1000/f مقابل طول العمود فيكون ميل الخط 4000/v ومنه سرعة الصوت v = 4000/الميل في هواء الغرفة، ومقطعه بتصحيح الطرف، وتقارن السرعة بالمقبولة لحرارة غرفتك.",
 goalEn:"Change the air column length in a closed-end pipe over well-spread values, read the fundamental resonance frequency on the sound generator frequency meter and type it yourself. Plot 1000/f against column length so the slope is 4000/v and v = 4000/slope gives the speed of sound in room air, the intercept giving the end correction, comparing the speed with the accepted value for your room temperature.",
 topicsAr:["عقدة وبطن في عمود الهواء","رنين الأنبوبة المغلقة والمفتوحة","تصحيح الطرف وسرعة الصوت","استخراج سرعة الصوت من ميل خط"],
 formula:"f_1 = \\dfrac{v}{4(L+e)} \\qquad \\dfrac{1}{f_1} = \\dfrac{4}{v}(L+e)",
 settings:[20,30,40,50,60,70,80],setShort:"L",fmtX:function(x){return x+" cm";},
 setTitleAr:"طول عمود الهواء",setTitleEn:"Air column length",
 readTitle:"Resonance frequency",readUnit:"Hz",readMin:90,readMax:430,res:1,scatter:0.003,
 samples:[
  {key:"a",v:343.42,e:1.2,temp:20,diam:4,nameAr:"الغرفة أ · 20 °C",nameEn:"Room A · 20 °C"},
  {key:"b",v:346.45,e:1.8,temp:25,diam:6,nameAr:"الغرفة ب · 25 °C",nameEn:"Room B · 25 °C"},
  {key:"c",v:349.48,e:2.4,temp:30,diam:8,nameAr:"الغرفة ج · 30 °C",nameEn:"Room C · 30 °C"}],
 trueRead:function(sm,x){return sm.v/(4*(x+sm.e)/100);},
 pt:function(r){return{x:r.x/100,y:1000/r.read};},
 graph:{xAr:"طول العمود L (m)",xEn:"Column length L (m)",
   yAr:"مقلوب التردد 1000/f (ms)",yEn:"Reciprocal frequency 1000/f (ms)",
   xMin:0,xMax:0.9,yMin:0,yMax:10,
   xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(1);}},
 graphIntroAr:" : مقلوب تردد الرنين ضد طول عمود الهواء",graphIntroEn:" : reciprocal resonance frequency against air column length",
 colsAr:["القياس","طول العمود L (cm)","تردد الرنين f (Hz)","مقلوب التردد 1000/f (ms)","الحالة",""],
 colsEn:["Run","Column length L (cm)","Resonance frequency f (Hz)","Reciprocal frequency 1000/f (ms)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(0),(1000/r.read).toFixed(2)];},
 tableAr:"، وطول العمود من ضبطك وتردد الرنين من كتابتك أنت، وعمود 1000/f هو قيمة كل نقطة في الرسم نفسه: مقلوب التردد بالميلي ثانية ضد الطول بالمتر، وميله 4000 على سرعة الصوت ومقطعه يعطي تصحيح الطرف.",
 tableEn:", the column length from your setting and the resonance frequency typed by you, and the 1000/f column is each plotted point itself: reciprocal frequency in milliseconds against length in metres, slope 4000 over sound speed and intercept giving the end correction.",
 gateHintAr:"وزّع أطوال العمود من 20 إلى 80 سنتيمترًا حتى ينفصل ميل السرعة عن مقطع تصحيح الطرف.",
 gateHintEn:"Spread the column lengths from 20 to 80 centimetres so the speed slope separates from the end-correction intercept.",
 ariaAr:"مساحة عمل الأنابيب: أنبوبة مغلقة الطرف بمكبس تسحبه بيدك وسماعة عند فمها ومقياس تردد رنين، وجسيمات إزاحة وغلاف ضغط وطيف توافقيات يقارن المغلقة بالمفتوحة. شغّل الطاقة، واسحب المكبس، واقرأ تردد الرنين واكتبه بالكيباد.",
 ariaEn:"The pipes workspace: a closed-end pipe with a piston you drag by hand, a speaker at its mouth and a resonance frequency meter, displacement particles, a pressure envelope and a harmonic spectrum comparing closed with open. Switch the power on, drag the piston, read the resonance frequency and type it on the keypad.",
 hintAr:"شغّل الطاقة، واسحب المكبس نفسه على المسطرة أو اضبطه بالوسادات، واقرأ تردد الرنين الأساسي واكتبه بالكيباد عند ستة أطوال مختلفة على الأقل. لاحظ: بطن الإزاحة عند الفم عقدة ضغط، وعقدة الإزاحة عند المكبس بطن ضغط.",
 hintEn:"Switch the power on, drag the piston itself along the ruler or set it with the pads, and read and type the fundamental resonance frequency at six different lengths at least. Notice: the displacement antinode at the mouth is a pressure node, and the displacement node at the piston is a pressure antinode.",
 keypadAr:"اقرأ تردد الرنين الأساسي على مقياس التردد لأقرب 1 Hz واكتبه بنفسك؛ يتسجل كما كتبته.",
 keypadEn:"Read the fundamental resonance frequency on the frequency meter to the nearest 1 Hz and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   /* The full Arena scene lives in scene119.js, which loads
      after this config and replaces this fallback. The fallback
      still shows the pipe, piston and meter honestly if the
      scene layer ever fails to arrive. */
   if(window.__ORB119_SCENE)return window.__ORB119_SCENE(p,b,sm,st);
   var s="",x0=170,px=5.2,pistonX=x0+st.x*px;
   s+=WK.speaker({p:p,x:44,y:196,w:92,h:112,on:st.on});
   s+='<rect x="'+x0+'" y="206" width="440" height="92" fill="rgba(126,200,255,0.10)" stroke="#9fb0bd" stroke-width="2.4"/>'
     +'<rect x="'+pistonX+'" y="198" width="22" height="108" rx="5" fill="url(#'+p+'-wood)" stroke="#0b0e11" stroke-width="1.6"/>';
   if(st.on){
     var d="",d2="";
     for(var i=0;i<=50;i++){var t=i/50,yy=252-Math.cos(t*Math.PI/2)*40,y2=252+Math.cos(t*Math.PI/2)*40;
       d+=(i?"L":"M")+(x0+t*(pistonX-x0)).toFixed(1)+" "+yy.toFixed(1)+" ";
       d2+=(i?"L":"M")+(x0+t*(pistonX-x0)).toFixed(1)+" "+y2.toFixed(1)+" ";}
     s+='<path d="'+d+'" fill="none" stroke="#5ef2c0" stroke-width="3"/>'
       +'<path d="'+d2+'" fill="none" stroke="#5ef2c0" stroke-width="3" opacity="0.55"/>';
   }
   s+=txt(x0+8,190,L("بطن إزاحة · عقدة ضغط","ξ antinode · p node"),"#5ef2c0",11,"start");
   s+=txt(pistonX+11,190,L("عقدة إزاحة · بطن ضغط","ξ node · p antinode"),"#f0b93e",11);
   s+=WK.rulerH({p:p,x:x0,y:322,px:px,from:0,to:80,step:5,numEvery:20,unit:"cm"});
   s+=disp(p,386,44,196,96,"RESONANCE · f1",st.on?st.read.toFixed(0):"- -","Hz · LC 1 Hz");
   s+=txt(150,66,L(sm.nameAr,sm.nameEn),"#c9d4de",14);
   s+=txt(150,92,"L = "+st.x+" cm","#f0b93e",13);
   s+=txt(390,392,L("الأساسي: ربع طول موجي في العمود الفعال","fundamental: quarter wavelength in the effective column"),"#9fb0bd",12);
   s+=psuBox(p,st.on);
   return s;
 },
 tick:function(b,sm,api){return !!b.on;},
 /* Direct piston drag: geometry shared with scene119.js
    (mouth x = 170, ruler 5.2 px per cm). Grabbing the piston
    or its handle and moving snaps L to the bench steps. */
 dragStart:function(b,sm,st,p){
   var pistonX=170+st.x*5.2;
   if(p.x>=pistonX-24&&p.x<=pistonX+96&&p.y>=178&&p.y<=330){
     b._pistonGrab=p.x-pistonX;b._pistonDrag=true;return true;
   }
   b._pistonDrag=false;return false;
 },
 dragMove:function(b,sm,st,p,api){
   if(!b._pistonDrag)return false;
   var cm=(p.x-(b._pistonGrab||0)-170)/5.2;
   var best=this.settings[0],bd=1e9;
   this.settings.forEach(function(x){var d=Math.abs(x-cm);if(d<bd){bd=d;best=x;}});
   if(best!==b.x){b.x=best;api.paintAll();api.snd("tick");}
   return true;
 },
 extractCustom:function(rows,sm,counted,excluded,pts,gates){
   var NEED=6;
   if(counted.length<NEED||gates.distinct<NEED)
     return{ok:false,pts:pts,excluded:excluded,gates:gates};
   /* Weighted fit of 1000/f against L: each reciprocal point
      carries the frequency meter least count (uniform, variance
      1/12 Hz^2) and the seeded reading scatter (triangular,
      amplitude 0.3 percent, relative variance amp^2/6), so its
      weight follows its own variance. Short columns (high f)
      and long columns (low f) then contribute in proportion to
      what they actually know, and the same variances give the
      slope and intercept uncertainties reported below. */
   var sw=0,sx=0,sy=0,sxx=0,sxy=0;
   counted.forEach(function(r){
     var x=r.x/100,y=1000/r.read;
     var sf2=1/12+Math.pow(0.003*r.read,2)/6;
     var sy2=y*y*sf2/(r.read*r.read);
     var w=1/sy2;
     sw+=w;sx+=w*x;sy+=w*y;sxx+=w*x*x;sxy+=w*x*y;
   });
   var den=sw*sxx-sx*sx;
   if(!den)return{ok:false,pts:pts,excluded:excluded,gates:gates};
   var slope=(sw*sxy-sx*sy)/den;
   var fit={slope:slope,inter:(sy-slope*sx)/sw};
   var varSlope=sw/den,varInter=sxx/den,covSI=-sx/den;
   var sigSlope=Math.sqrt(Math.max(0,varSlope));
   var sigInter=Math.sqrt(Math.max(0,varInter));
   var out={sym:"v",value:4000/slope,unit:"m/s",accepted:sm.v};
   var sigV=out.value*sigSlope/Math.abs(slope);
   var eCm=fit.inter/slope*100;
   var deDinter=100/slope,deDslope=-100*fit.inter/(slope*slope);
   var sigE=Math.sqrt(Math.max(0,deDinter*deDinter*varInter
     +deDslope*deDslope*varSlope+2*deDinter*deDslope*covSI));
   var ssMs=0,ssHz=0;
   counted.forEach(function(r){
     var yFit=fit.inter+slope*(r.x/100);
     var dMs=1000/r.read-yFit;ssMs+=dMs*dMs;
     var dHz=r.read-1000/yFit;ssHz+=dHz*dHz;
   });
   var rmsMs=Math.sqrt(ssMs/counted.length);
   var rmsHz=Math.sqrt(ssHz/counted.length);
   var err=Math.abs(out.value-out.accepted)/Math.abs(out.accepted)*100;
   var xrows=this.xrows(fit,out,sm);
   xrows.push(["عدم يقين الميل والمقطع من تباين قراءاتك نفسها","Slope and intercept uncertainty from your own reading variances",
     "slope ± "+sigSlope.toFixed(3)+" ms/m · intercept ± "+sigInter.toFixed(3)+" ms"]);
   xrows.push(["سرعة الصوت وتصحيح الطرف بعدم يقينهما","Sound speed and end correction with their uncertainties",
     "v = "+out.value.toFixed(1)+" ± "+sigV.toFixed(1)+" m/s · e = "+eCm.toFixed(2)+" ± "+sigE.toFixed(2)+" cm"]);
   xrows.push(["جذر متوسط مربع بواقي نقاطك عن الخط الملائم","Root-mean-square residual of your points from the fitted line",
     "RMS = "+rmsMs.toFixed(3)+" ms ("+rmsHz.toFixed(1)+" Hz)"]);
   xrows.push(["تحقق الحرارة: السرعة المقبولة من حرارة الغرفة المعلنة","Temperature check: accepted speed from the stated room temperature",
     "v("+sm.temp+" °C) = 331.3 + 0.606×"+sm.temp+" = "+(331.3+0.606*sm.temp).toFixed(2)+" m/s"]);
   xrows.push(["القيمة المقبولة ونسبة خطأ مستخرجك","The accepted value and your percentage error",
     out.sym+" true = "+out.accepted+" "+out.unit+" (error "+err.toFixed(2)+"%)"]);
   return{ok:true,pts:pts,excluded:excluded,gates:gates,fit:fit,mark:{x:0,y:fit.inter},
     result:{sym:out.sym,value:out.value,unit:out.unit,accepted:out.accepted,errPct:err},
     xrows:xrows,
     explainAr:this.explainAr(out,err,sm),explainEn:this.explainEn(out,err,sm)};
 },
 xrows:function(fit,out,sm){return[
   ["ميل خط مقلوب التردد ضد طول العمود بملاءمة موزونة بأخطاء القراءة","The slope of reciprocal frequency against column length, weighted by reading errors","slope = "+fit.slope.toFixed(2)+" ms/m"],
   ["مقطع الخط، ومنه تصحيح الطرف e","The intercept, giving the end correction e","e = "+(fit.inter/fit.slope*100).toFixed(1)+" cm"],
   ["التعويض: سرعة الصوت من الميل","Substituting: speed of sound from the slope","v = 4000/slope = "+out.value.toFixed(0)+" m/s"]];},
 explainAr:function(out,err,sm){return "غيّرت طول عمود الهواء في الأنبوبة المغلقة عند ستة أطوال مختلفة على الأقل وقرأت تردد الرنين الأساسي وكتبته بنفسك. رسم مقلوب التردد ضد الطول أعطى خطًا ميله أربعة على سرعة الصوت، فالسرعة المستخرجة "+out.value.toFixed(0)+" m/s ضد المقبولة "+out.accepted+" m/s لحرارة غرفتك بنسبة خطأ "+err.toFixed(2)+" بالمئة، ومقطع الخط أعطى تصحيح الطرف. الدرس: الأنبوبة المغلقة ترن عند ربع طول موجي وتوافقيات فردية فقط، وبطن الموجة يقف خارج الفم قليلًا لا عنده بالضبط.";},
 explainEn:function(out,err,sm){return "You changed the air column length in the closed pipe at six different lengths at least, reading and typing the fundamental resonance frequency yourself. Plotting reciprocal frequency against length gave a line of slope four over sound speed, so the extracted speed is "+out.value.toFixed(0)+" m/s against the accepted "+out.accepted+" m/s for your room temperature, an error of "+err.toFixed(2)+" percent, the intercept giving the end correction. The lesson: a closed pipe resonates at a quarter wavelength and odd harmonics only, and the wave antinode stands slightly outside the mouth, not exactly at it.";},
 reportCols:{x:["طول العمود L (cm)","Column length L (cm)"],read:["تردد الرنين f (Hz)","Resonance frequency f (Hz)"]},
 instr:{
  aimAr:"استخراج سرعة الصوت في هواء الغرفة وتصحيح طرف أنبوبة مغلقة من ميل ومقطع خط مقلوب تردد الرنين ضد طول العمود.",
  aimEn:"To extract the speed of sound in room air and a closed pipe end correction from the slope and intercept of reciprocal resonance frequency against column length.",
  ideaAr:"عمود الهواء في أنبوبة مغلقة الطرف يقف فيه بطن إزاحة عند الفم المفتوح وعقدة إزاحة عند الطرف المغلق، فأقصر موجة واقفة تناسبه ربع طول موجي، وتوافقياته فردية فقط: الأساسي وثلاثة أمثاله وخمسة. الضغط يعكس الإزاحة: عقدة ضغط عند الفم وبطن ضغط عند المكبس، ولهذا ترى في المشهد جسيمات الإزاحة وغلاف الضغط معًا. البطن الحقيقي يقف خارج الفم بمسافة تصحيح طرف صغيرة تتناسب مع قطر الأنبوبة. أنبوبة مفتوحة الطرفين بالطول الفعال نفسه أساسيها ضعف أساسي المغلقة وتوافقياتها كلها، فتقع قممها عند ضعفين وأربعة وستة أمثال أساسي المغلقة.",
  ideaEn:"The air column in a closed-end pipe stands with a displacement antinode at the open mouth and a displacement node at the closed end, so the shortest standing wave fitting it is a quarter wavelength, and its harmonics are odd only: fundamental, three times, five times. Pressure mirrors displacement: a pressure node at the mouth and a pressure antinode at the piston, which is why the scene shows displacement particles and the pressure envelope together. The true antinode stands outside the mouth by a small end correction proportional to pipe diameter. An open-open pipe of the same effective length has twice the closed fundamental and all harmonics, so its peaks stand at two, four and six times the closed fundamental.",
  worksAr:"المكبس يضبط طول العمود على درجات المنصة وتسحبه بيدك على المسطرة، والسماعة عند الفم تقود العمود عند رنينه الأساسي، وتردد الرنين يُقرأ لأقرب 1 Hz. الحركة في المشهد بطيئة بمعدل واحد على 160 من التردد الحقيقي حتى ترى الجسيمات، وقطر الأنبوبة يكبر من غرفة لأخرى فيكبر تصحيح الطرف معه. حرارة الغرفة معلنة في اسم العينة والسرعة المقبولة هي سرعة الصوت عند تلك الحرارة، وتصحيح الطرف مخفي لا يُرسم بمقياسه ويخرج من مقطع الخط.",
  worksEn:"The piston sets the column length on the bench steps and you drag it by hand along the ruler; the speaker at the mouth drives the column at its fundamental resonance, and resonance frequency is read to the nearest 1 Hz. Scene motion runs at one one-hundred-and-sixtieth of the real frequency so the particles can be seen, and pipe diameter grows from room to room so end correction grows with it. Room temperature is stated in the sample name and the accepted speed is the speed of sound at that temperature, while the hidden end correction is not drawn to scale and comes out of the line intercept.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وطول العمود بسحب المكبس نفسه أو مقبضه على المسطرة أو من وسادتي + و− أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب تردد الرنين كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, column length by dragging the piston itself or its handle along the ruler, from the + and − pads, or from the side menu, and recording opens the keypad to type the resonance frequency as read.",
  stepsAr:["بدّل الغرفة من قائمة العينات في الدوك، وصفوف كل غرفة محفوظة كما تركتها، وإكمال أي غرفة واحدة يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى ترن الأنبوبة وتتحرك جسيمات الإزاحة ويظهر غلاف الضغط المعاكس لها وطيف التوافقيات.",
   "اسحب المكبس نفسه على المسطرة أو اضبطه بالوسادات أو القائمة، ولاحظ تردد الرنين ينقص كلما طال العمود، وقمم الطيف المغلقة عند الأساسي وثلاثة وخمسة أمثاله وبينها قمم المفتوحة عند ضعفين وأربعة وستة.",
   "اقرأ تردد الرنين واكتبه بالكيباد، وكرر عند ستة أطوال مختلفة على الأقل موزعة من 20 إلى 80 سنتيمترًا؛ فالطول المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: مقلوب التردد ضد الطول وخط ميله يعطي سرعة الصوت ومقطعه المميز تصحيح الطرف، مع عدم يقينهما وبواقي نقاطك، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the room from the dock sample popover; every room keeps its own preserved rows, and completing any one room is enough.",
   "Switch the power on by tapping its switch in the scene until the pipe resonates, the displacement particles move, the opposite pressure envelope appears and the harmonic spectrum stands.",
   "Drag the piston itself along the ruler or set it from the pads or the menu, watching resonance frequency fall as the column lengthens, with closed spectrum peaks at the fundamental, three and five times, and open peaks between them at two, four and six.",
   "Read the resonance frequency and type it on the keypad, repeating at six different lengths at least spread from 20 to 80 centimetres; a repeated length is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: reciprocal frequency against length with a line whose slope gives sound speed and marked intercept the end correction, with their uncertainties and your point residuals, then press the finish button."],
  extractAr:"من أرقامك أنت: خط مقلوب التردد بالميلي ثانية ضد طول العمود بالمتر، بملاءمة موزونة بتباين قراءة كل نقطة من أصغر تدريج 1 Hz وتشتت قراءة 0.3 بالمئة، ميله 4000/v ومقطعه 4000e/v حيث e بالمتر، فسرعة الصوت من الميل وتصحيح الطرف من نسبة المقطع إلى الميل، وعدم يقينهما من تباين الميل والمقطع نفسه، وبواقي نقاطك عن الخط معلنة. تقارن السرعة بالمقبولة لحرارة غرفتك ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the reciprocal frequency in milliseconds against column length in metres line, fitted with weights from each point reading variance, the 1 Hz least count and 0.3 percent reading scatter, has slope 4000/v and intercept 4000e/v with e in metres, so sound speed comes from the slope and end correction from intercept over slope, their uncertainties from the slope and intercept variances themselves, and your point residuals from the line are reported. Speed is compared with the accepted value for your room temperature, with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: استعمال نصف طول موجي للأنبوبة المغلقة وهو للمفتوحة الطرفين. والخلط بين عقدة الإزاحة وعقدة الضغط فهما متعاكستان دائمًا. وإهمال تصحيح الطرف فتخرج السرعة أقل من الحقيقة خاصة عند الأعمدة القصيرة. والظن أن التوافقية الثانية موجودة في المغلقة، وهي غائبة لأن شرط العقدة والبطن لا يسمح إلا بالفردية، بينما مفتوحة بالطول نفسه قممها عند مضاعفات زوجية لأساسي المغلقة. ونسيان أن سرعة الصوت تتغير مع حرارة الهواء لا مع ضغطه عمليًا.",
  watchEn:"Common mistakes: using half a wavelength for the closed pipe, which belongs to the open-open pipe. Confusing displacement nodes with pressure nodes; they are always opposite. Neglecting end correction so speed comes out below truth, especially at short columns. Thinking the second harmonic exists in the closed pipe; it is absent because node-antinode conditions allow odd only, while an open pipe of the same length peaks at even multiples of the closed fundamental. Forgetting sound speed changes with air temperature, practically not with its pressure."},
 prep:{
  methodAr:["شغّل الطاقة واسحب المكبس على المسطرة لضبط طول عمود الهواء.","اقرأ تردد الرنين الأساسي واكتبه بالكيباد، ولاحظ تعاكس عقد الإزاحة والضغط.","كرر عند ستة أطوال متباعدة وارسم مقلوب التردد ضد الطول واستخرج سرعة الصوت من الميل وتصحيح الطرف من المقطع."],
  methodEn:["Switch the power on and drag the piston along the ruler to set the air column length.","Read the fundamental resonance frequency and type it on the keypad, noticing displacement and pressure nodes are opposite.","Repeat at six spread lengths, plot reciprocal frequency against length and extract sound speed from the slope and end correction from the intercept."],
  objAr:["تمييز رنين الأنبوبة المغلقة عن المفتوحة.","فهم تصحيح الطرف وبطن خارج الفم.","استخراج سرعة صوت من ميل خط مقلوب."],
  objEn:["Distinguish closed-pipe resonance from open-pipe.","Understand end correction and the antinode outside the mouth.","Extract sound speed from a reciprocal line slope."],
  princAr:"تردد رنين الأنبوبة المغلقة الأساسي يساوي سرعة الصوت على أربعة أمثال طول العمود زائد تصحيح الطرف، فمقلوبه خط مستقيم في الطول.",
  princEn:"Closed-pipe fundamental resonance frequency equals sound speed over four times column length plus end correction, so its reciprocal is a straight line in length.",
  predQAr:"أنبوبة مغلقة طول عمودها 0.25 m وسرعة الصوت 344 m/s بلا تصحيح طرف. ترددها الأساسي؟",
  predQEn:"A closed pipe of column length 0.25 m and sound speed 344 m/s with no end correction. Its fundamental frequency?",
  predOptsAr:["344 Hz","688 Hz","172 Hz"],
  predOptsEn:["344 Hz","688 Hz","172 Hz"],
  predVerdAr:["توقعك: 344 Hz، وهو الصواب: السرعة على أربعة أمثال الطول تساوي 344/1.0.",
   "توقعك: 688 Hz. هذا قانون الأنبوبة المفتوحة نصف الطول الموجي، والمغلقة ربع طول موجي.",
   "توقعك: 172 Hz. هذا نصف الصواب، كأن العمود طول موجي كامل وهو ربع فقط."],
  predVerdEn:["Your prediction: 344 Hz, and that is right: speed over four times length is 344/1.0.",
   "Your prediction: 688 Hz. That is the open-pipe half-wavelength law; the closed pipe is quarter wavelength.",
   "Your prediction: 172 Hz. That is half the truth, as if the column were a whole wavelength while it is a quarter only."],
  guideAr:"هدفك سرعة الصوت في هواء الغرفة من ميل رسم مقلوب تردد الرنين ضد طول العمود، وتصحيح الطرف من المقطع. اسحب المكبس نفسه، وانتبه أن بطن الإزاحة عند الفم عقدة ضغط وعقدة الإزاحة عند المكبس بطن ضغط، وأن طيف المغلقة فردي وبين قممه قمم مفتوحة بالطول نفسه عند مضاعفات زوجية.",
  guideEn:"Your goal is the speed of sound in room air from the slope of reciprocal resonance frequency against column length, and end correction from the intercept. Drag the piston itself, and notice the displacement antinode at the mouth is a pressure node while the displacement node at the piston is a pressure antinode, and the closed spectrum is odd with open peaks of the same length between them at even multiples.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط ومقطعه المميز وخطوات التعويض لسرعة الصوت وتصحيح الطرف وعدم يقينهما وبواقي النقاط.",
  guideExEn:"Open the graph and extraction panel to see your points, the line, its marked intercept, and the substitution steps for sound speed, end correction, their uncertainties and the point residuals."},
 theory:{
  sAr:"كل آلة نفخ أنبوبة هواء ترن: الكلارينيت أنبوبة مغلقة الطرف عمليًا فتوافقياتها فردية وصوتها أجوف دافئ، والفلوت أنبوبة مفتوحة فتوافقياتها كلها وصوتها أصفى. الفرق كله في شرطي الطرفين: عقدة إزاحة عند المغلق وبطن عند المفتوح. وسرعة الصوت في الهواء ليست ثابتًا كونيًا بل خاصية حرارة الغرفة، تزيد نحو 0.6 متر في الثانية لكل درجة مئوية، ولهذا تعاير آلات النفخ في قاعة دافئة غير ما في باردة.",
  sEn:"Every wind instrument is a resonating air pipe: the clarinet is practically a closed-end pipe so its harmonics are odd and its sound hollow and warm, the flute an open pipe so all its harmonics exist and its sound is purer. The whole difference is the two end conditions: displacement node at the closed end, antinode at the open. And sound speed in air is no universal constant but a room-temperature property, rising about 0.6 metres per second per degree Celsius, which is why wind instruments tune differently in a warm hall than a cold one.",
  fx:"f_1 = \\dfrac{v}{4(L+e)} \\qquad f_n = (2n-1)f_1 \\qquad v \\approx 331 + 0.6\\,T_C",
  fpAr:"التردد الأساسي سرعة الصوت على أربعة أمثال طول العمود زائد تصحيح الطرف، والتوافقيات فردية المضاعفات، وسرعة الصوت تقريبًا 331 زائد 0.6 في الحرارة المئوية",
  fpEn:"Fundamental frequency is sound speed over four times column length plus end correction, harmonics are odd multiples, and sound speed is about 331 plus 0.6 times Celsius temperature",
  dAr:"طول العمود على درجات المنصة بالسنتيمتر وتردد الرنين يُقرأ لأقرب 1 Hz. حرارة الغرفة معلنة في اسم العينة والسرعة المقبولة سرعة الصوت عند تلك الحرارة، وتصحيح الطرف مخفي يخرج من مقطع الخط ويكبر مع قطر الأنبوبة. الغرف الثلاث تختلف في الحرارة وقطر الأنبوبة معًا، وإكمال أي غرفة واحدة يحقق الهدف.",
  dEn:"Column length on the bench steps in centimetres and resonance frequency read to the nearest 1 Hz. Room temperature is stated in the sample name and the accepted speed is the speed of sound at that temperature, while the hidden end correction comes out of the line intercept, growing with pipe diameter. The three rooms differ in temperature and pipe diameter together, and completing any one room meets the goal.",
  derAr:"اشتقاق شرط الرنين: موجة واقفة في عمود مغلق يجب أن تنعدم إزاحتها عند المكبس وتبلغ أعظمها عند الفم، وأقصر موجة تحقق ذلك ربعها داخل العمود الفعال، والتالية ثلاثة أرباع ثم خمسة، فالتوافقيات فردية فقط. سعة الإزاحة تتناسب مع جيب تمام المسافة من البطن الافتراضي خارج الفم، وسعة الضغط مع جيبها، فحيث تنعدم إحداهما تبلغ الأخرى أعظمها. تصحيح الطرف لأن الهواء خارج الفم يتحرك مع العمود كتلة إضافية صغيرة، فالطول الفعال أطول من المقاس بنحو 0.6 من نصف قطر الأنبوبة، وخط المقلوب يفصل هذا الثابت مقطعًا عن ميل السرعة. مفتوحة الطرفين بالطول الفعال نفسه بطن إزاحة عند طرفيها فأقصر موجة نصف طول موجي وأساسيها ضعف أساسي المغلقة.",
  derEn:"Deriving the resonance condition: a standing wave in a closed column must have zero displacement at the piston and maximum at the mouth, and the shortest wave doing that has a quarter inside the effective column, the next three quarters then five, so harmonics are odd only. Displacement amplitude follows the cosine of distance from the virtual antinode outside the mouth and pressure amplitude its sine, so where one vanishes the other is greatest. End correction arises because air outside the mouth moves with the column as a small extra mass, so effective length exceeds measured by about 0.6 of the pipe radius, and the reciprocal line separates this constant as intercept from the speed slope. An open-open pipe of the same effective length has displacement antinodes at both ends, so its shortest wave is half a wavelength and its fundamental is twice the closed fundamental.",
  expAr:"مثال محلول خطوة بخطوة: غرفة حرارتها 22 درجة سرعة الصوت فيها نحو 345 m/s وأنبوبة تصحيح طرفها 1.5 cm. عند عمود 50 cm الطول الفعال 51.5 cm والتردد الأساسي 345/(4×0.515) يساوي نحو 167 Hz. وعند عمود 25 cm الفعال 26.5 cm والتردد نحو 325 Hz. مقلوبا الترددين 5.97 و3.07 ميلي ثانية، والميل بينهما على فرق طول 0.25 m يساوي نحو 11.59 ms/m، وأربعة آلاف على الميل تعطي نحو 345 m/s وهي السرعة نفسها.",
  expEn:"Worked example, step by step: a room at 22 degrees with sound speed about 345 m/s and pipe end correction 1.5 cm. At a 50 cm column effective length is 51.5 cm and fundamental frequency 345/(4×0.515) is about 167 Hz. At a 25 cm column effective length is 26.5 cm and frequency about 325 Hz. Reciprocals are 5.97 and 3.07 milliseconds, slope between them over a length difference of 0.25 m is about 11.59 ms/m, and four thousand over the slope gives about 345 m/s, the speed itself.",
  aAr:"افتراضات النموذج وحدوده: أنبوبة ضيقة بجانب الطول الموجي فالموجة مستوية، وحرارة منتظمة على طول العمود، وسماعة لا تسد الفم فتغير شرط البطن. عند أطوال قصيرة جدًا يصبح تصحيح الطرف جزءًا كبيرًا من الطول الفعال وتضعف دقة النموذج. داخل هذه الحدود قانون الأنبوبة المغلقة يصف آلات النفخ وأعمدة الرنين المعملية وصفًا ممتازًا.",
  aEn:"Assumptions and limits: a pipe narrow beside the wavelength so the wave is plane, temperature uniform along the column, and a speaker not blocking the mouth and changing the antinode condition. At very short lengths end correction becomes a large share of effective length and model precision weakens. Inside these limits the closed-pipe law describes wind instruments and laboratory resonance columns excellently.",
  mAr:"أخطاء شائعة: نصف طول موجي للمغلقة. وتوافقية ثانية في كلارينيت. واعتبار بطن الإزاحة بطن ضغط وهما متعاكسان. وإهمال تصحيح الطرف عند الأعمدة القصيرة. والظن أن سرعة الصوت تتغير مع ضغط الهواء أو تردد الصوت، وهي عمليًا خاصية حرارة وتركيب غاز فقط.",
  mEn:"Common mistakes: half a wavelength for the closed pipe. A second harmonic in a clarinet. Taking a displacement antinode for a pressure antinode; they are opposite. Neglecting end correction at short columns. Thinking sound speed changes with air pressure or sound frequency; practically it is a property of temperature and gas composition only."},
 quiz:[
  ["أنبوبة مغلقة عمودها 0.50 m وسرعة الصوت 344 m/s بلا تصحيح. ترددها الأساسي؟",["172 Hz","344 Hz","86 Hz"],0,"السرعة على أربعة أمثال الطول تساوي 344/2.0 = 172 هرتز."],
  ["توافقيات الأنبوبة المغلقة؟",["فردية فقط: الأساسي وثلاثة وخمسة أمثاله","كل المضاعفات","زوجية فقط"],0,"شرطا العقدة والبطن لا يسمحان إلا بأرباع فردية من الطول الموجي."],
  ["ليه سرعة الصوت في غرفة 30 درجة أكبر منها في غرفة 20 درجة؟",["لأن جزيئات الهواء الأسخن أسرع فتنقل الاضطراب أسرع","لأن ضغط الغرفة أكبر","لأن الأنبوبة تتمدد"],0,"سرعة الصوت تتناسب مع جذر الحرارة المطلقة، فالهواء الأسخن ينقل الصوت أسرع."],
  ["الطول الموجي الأساسي لأنبوب مغلق من طرف؟", ["λ = 4(L+e)", "λ = 2(L+e)", "λ = (L+e)"], 0, "ربع طول موجي داخل العمود: L+e = λ/4."],
  ["عند مضاعفة طول العمود، التردد الأساسي؟", ["ينتصف تقريبًا", "يتضاعف", "يبقى ثابتًا"], 0, "f1 = v/(4(L+e)) يتناسب عكسيًا مع الطول."]],
 quizEn:[
  ["A closed pipe of column 0.50 m and sound speed 344 m/s with no correction. Its fundamental?",["172 Hz","344 Hz","86 Hz"],0,"Speed over four times length is 344/2.0 = 172 hertz."],
  ["Harmonics of the closed pipe?",["Odd only: fundamental, three and five times","All multiples","Even only"],0,"Node and antinode conditions allow only odd quarters of a wavelength."],
  ["Why is sound speed in a 30 degree room greater than in a 20 degree room?",["Hotter air molecules are faster and carry the disturbance faster","Room pressure is greater","The pipe expands"],0,"Sound speed is proportional to the square root of absolute temperature, so hotter air carries sound faster."],
  ["The fundamental wavelength of a pipe closed at one end is?", ["λ = 4(L+e)", "λ = 2(L+e)", "λ = (L+e)"], 0, "A quarter wavelength fits the column: L+e = λ/4."],
  ["Doubling the column length makes the fundamental frequency?", ["About half", "Double", "Stay the same"], 0, "f1 = v/(4(L+e)) is inversely proportional to length."]],
 choice:{q:"أنبوبة مغلقة ترددها الأساسي 215 Hz وسرعة الصوت 344 m/s. طول عمودها الفعال؟",opts:["0.40 m","0.80 m","0.20 m"],ans:0,
  ex:"الطول الفعال السرعة على أربعة أمثال التردد تساوي 344/860 = 0.40 متر."},
 choiceEn:{q:"A closed pipe of fundamental 215 Hz and sound speed 344 m/s. Its effective column length?",opts:["0.40 m","0.80 m","0.20 m"],ans:0,
  ex:"Effective length is speed over four times frequency, 344/860 = 0.40 metres."}
});
})();
