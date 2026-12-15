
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
 n:119,lab:"الموجات والصوت",lvl:1,spec:"waves",bookTag:"Serway · Sound",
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
  {key:"a",v:343.42,e:1.2,nameAr:"الغرفة أ · 20 °C",nameEn:"Room A · 20 °C"},
  {key:"b",v:346.45,e:1.8,nameAr:"الغرفة ب · 25 °C",nameEn:"Room B · 25 °C"},
  {key:"c",v:349.48,e:2.4,nameAr:"الغرفة ج · 30 °C",nameEn:"Room C · 30 °C"}],
 trueRead:function(sm,x){return sm.v/(4*(x+sm.e)/100);},
 pt:function(r){return{x:r.x/100,y:1000/r.read};},
 graph:{xAr:"طول العمود L (m)",xEn:"Column length L (m)",
   yAr:"مقلوب التردد 1000/f (ms)",yEn:"Reciprocal frequency 1000/f (ms)",
   xMin:0,xMax:1.0,yMin:0,yMax:10,
   xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(1);}},
 graphIntroAr:" : مقلوب تردد الرنين ضد طول عمود الهواء",graphIntroEn:" : reciprocal resonance frequency against air column length",
 colsAr:["القياس","طول العمود L (cm)","تردد الرنين f (Hz)","أربعة أمثال الطول 4L (m)","الحالة",""],
 colsEn:["Run","Column length L (cm)","Resonance frequency f (Hz)","Four times length 4L (m)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(0),(4*(r.x)/100).toFixed(2)];},
 tableAr:"، وطول العمود من ضبطك وتردد الرنين من كتابتك أنت، والرسم مقلوب التردد بالميلي ثانية ضد الطول بالمتر وميله 4000 على سرعة الصوت ومقطعه يعطي تصحيح الطرف، وعمود 4L طول مرجعي لا الطول الموجي نفسه لأن الطول الموجي أربعة أمثال الطول الفعال L+e.",
 tableEn:", the column length from your setting and the resonance frequency typed by you, the graph of reciprocal frequency in milliseconds against length in metres whose slope is 4000 over sound speed and whose intercept gives the end correction; the 4L column is a reference length, not the wavelength itself, since wavelength is four times the effective length L+e.",
 gateHintAr:"وزّع أطوال العمود من 20 إلى 80 سنتيمترًا حتى ينفصل ميل السرعة عن مقطع تصحيح الطرف.",
 gateHintEn:"Spread the column lengths from 20 to 80 centimetres so the speed slope separates from the end-correction intercept.",
 ariaAr:"مساحة عمل الأنابيب: أنبوبة مغلقة الطرف بمكبس وسماعة عند فمها ومقياس تردد رنين. شغّل الطاقة، واضبط طول العمود، واقرأ تردد الرنين واكتبه بالكيباد.",
 ariaEn:"The pipes workspace: a closed-end pipe with piston, a speaker at its mouth and a resonance frequency meter. Switch the power on, set the column length, read the resonance frequency and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط طول عمود الهواء بالمكبس، واقرأ تردد الرنين الأساسي واكتبه بالكيباد عند ستة أطوال مختلفة على الأقل.",
 hintEn:"Switch the power on, set the air column length with the piston, read the fundamental resonance frequency and type it on the keypad at six different lengths at least.",
 keypadAr:"اقرأ تردد الرنين الأساسي على مقياس التردد لأقرب 1 Hz واكتبه بنفسك؛ يتسجل كما كتبته.",
 keypadEn:"Read the fundamental resonance frequency on the frequency meter to the nearest 1 Hz and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   var x0=150,px=6.2,Lpx=st.x*px;
   /* speaker at mouth */
   s+=WK.speaker({p:p,x:52,y:190,w:84,h:110,on:st.on});
   /* pipe: open mouth left, piston at L */
   s+='<g><rect x="'+x0+'" y="196" width="520" height="98" rx="8" fill="rgba(126,200,255,0.10)" stroke="#9fb0bd" stroke-width="2.4"/>'
     +'<rect x="'+(x0+Lpx)+'" y="190" width="26" height="110" rx="5" fill="url(#'+p+'-wood)" stroke="#0b0e11" stroke-width="1.6"/>'
     +'<rect x="'+(x0+Lpx+26)+'" y="190" width="'+Math.max(0,520-Lpx-26)+'" height="110" fill="rgba(20,26,32,0.55)"/></g>';
   /* standing wave: antinode at mouth, node at piston */
   if(st.on){
     var d="",d2="";
     for(var i=0;i<=50;i++){var t=i/50;
       var yy=245-Math.cos(t*Math.PI/2)*40;
       d+=(i?"L":"M")+(x0+t*Lpx).toFixed(1)+" "+yy.toFixed(1)+" ";
       var y2=245+Math.cos(t*Math.PI/2)*40;
       d2+=(i?"L":"M")+(x0+t*Lpx).toFixed(1)+" "+y2.toFixed(1)+" ";}
     s+='<path d="'+d+'" fill="none" stroke="#5ef2c0" stroke-width="3"/>'
       +'<path d="'+d2+'" fill="none" stroke="#5ef2c0" stroke-width="3" opacity="0.55"/>';
   }
   s+=txt(x0+10,182,L("بطن عند الفم","antinode at mouth"),"#5ef2c0",11,"start");
   s+=txt(x0+Lpx+13,182,L("عقدة عند المكبس","node at piston"),"#f0b93e",11);
   s+=WK.rulerH({p:p,x:x0,y:322,px:px,from:0,to:84,step:4,numEvery:20,unit:"cm"});
   s+=disp(p,330,64,250,100,"RESONANCE · f1",st.on?st.read.toFixed(0):"- -","Hz · LC 1 Hz");
   s+=txt(180,84,L(sm.nameAr,sm.nameEn),"#c9d4de",13);
   s+=txt(180,108,"L = "+st.x+" cm","#f0b93e",13);
   s+=txt(410,392,L("الأساسي: ربع طول موجي في العمود","fundamental: quarter wavelength in the column"),"#9fb0bd",12);
   s+=psuBox(p,st.on);
   return s;
 },
 extractCustom:function(rows,sm,counted,excluded,pts,gates){
   var NEED=6;
   if(counted.length<NEED||gates.distinct<NEED)
     return{ok:false,pts:pts,excluded:excluded,gates:gates};
   /* Weighted fit of 1000/f against L: each reciprocal point
      carries the frequency meter least count and the relative
      reading scatter, so its weight follows its own variance.
      Short columns (high f) and long columns (low f) then
      contribute in proportion to what they actually know. */
   var sw=0,sx=0,sy=0,sxx=0,sxy=0;
   counted.forEach(function(r){
     var x=r.x/100,y=1000/r.read;
     var sf2=1/12+Math.pow(0.003*r.read,2);
     var sy2=y*y*sf2/(r.read*r.read);
     var w=1/sy2;
     sw+=w;sx+=w*x;sy+=w*y;sxx+=w*x*x;sxy+=w*x*y;
   });
   var den=sw*sxx-sx*sx;
   if(!den)return{ok:false,pts:pts,excluded:excluded,gates:gates};
   var slope=(sw*sxy-sx*sy)/den;
   var fit={slope:slope,inter:(sy-slope*sx)/sw};
   var out={sym:"v",value:4000/slope,unit:"m/s",accepted:sm.v};
   var err=Math.abs(out.value-out.accepted)/Math.abs(out.accepted)*100;
   var xrows=this.xrows(fit,out,sm);
   xrows.push(["القيمة المقبولة ونسبة خطأ مستخرجك","The accepted value and your percentage error",
     out.sym+" true = "+out.accepted+" "+out.unit+" (error "+err.toFixed(2)+"%)"]);
   return{ok:true,pts:pts,excluded:excluded,gates:gates,fit:fit,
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
  ideaAr:"عمود الهواء في أنبوبة مغلقة الطرف يقف فيه بطن إزاحة عند الفم المفتوح وعقدة عند الطرف المغلق، فأقصر موجة واقفة تناسبه ربع طول موجي، وتوافقياته فردية فقط: الأساسي وثلاثة أمثاله وخمسة. البطن الحقيقي يقف خارج الفم بمسافة تصحيح طرف صغيرة تتناسب مع قطر الأنبوبة.",
  ideaEn:"The air column in a closed-end pipe stands with a displacement antinode at the open mouth and a node at the closed end, so the shortest standing wave fitting it is a quarter wavelength, and its harmonics are odd only: fundamental, three times, five times. The true antinode stands outside the mouth by a small end correction proportional to pipe diameter.",
  worksAr:"المكبس يضبط طول العمود على درجات المنصة، والسماعة عند الفم تقود العمود عند رنينه الأساسي، وتردد الرنين يُقرأ لأقرب 1 Hz. حرارة الغرفة معلنة في اسم العينة والسرعة المقبولة هي سرعة الصوت عند تلك الحرارة، وتصحيح الطرف مخفي يخرج من مقطع الخط.",
  worksEn:"The piston sets the column length on the bench steps, the speaker at the mouth drives the column at its fundamental resonance, and resonance frequency is read to the nearest 1 Hz. Room temperature is stated in the sample name and the accepted speed is the speed of sound at that temperature, while the hidden end correction comes out of the line intercept.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وطول العمود من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب تردد الرنين كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, column length from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the resonance frequency as read.",
  stepsAr:["بدّل الغرفة من قائمة العينات في الدوك، وصفوف كل غرفة محفوظة كما تركتها، وإكمال أي غرفة واحدة يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى ترن الأنبوبة وتظهر الموجة الواقفة ببطنها وعقدتها.",
   "اضبط طول عمود الهواء بالمكبس من الوسادات أو القائمة، ولاحظ تردد الرنين ينقص كلما طال العمود.",
   "اقرأ تردد الرنين واكتبه بالكيباد، وكرر عند ستة أطوال مختلفة على الأقل موزعة من 20 إلى 80 سنتيمترًا؛ فالطول المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: مقلوب التردد ضد الطول وخط ميله يعطي سرعة الصوت ومقطعه تصحيح الطرف، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the room from the dock sample popover; every room keeps its own preserved rows, and completing any one room is enough.",
   "Switch the power on by tapping its switch in the scene until the pipe resonates and the standing wave shows its antinode and node.",
   "Set the air column length with the piston from the pads or the menu, watching resonance frequency fall as the column lengthens.",
   "Read the resonance frequency and type it on the keypad, repeating at six different lengths at least spread from 20 to 80 centimetres; a repeated length is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: reciprocal frequency against length with a line whose slope gives sound speed and intercept the end correction, then press the finish button."],
  extractAr:"من أرقامك أنت: خط مقلوب التردد بالميلي ثانية ضد طول العمود بالمتر، بملاءمة موزونة بأخطاء قراءة كل نقطة، ميله 4000/v ومقطعه 4000e/v حيث e بالمتر، فسرعة الصوت من الميل وتصحيح الطرف من نسبة المقطع إلى الميل، وتقارن السرعة بالمقبولة لحرارة غرفتك ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the reciprocal frequency in milliseconds against column length in metres line, fitted with weights from each point reading error, has slope 4000/v and intercept 4000e/v with e in metres, so sound speed comes from the slope and end correction from intercept over slope; speed is compared with the accepted value for your room temperature, with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: استعمال نصف طول موجي للأنبوبة المغلقة وهو للمفتوحة الطرفين. وإهمال تصحيح الطرف فتخرج السرعة أقل من الحقيقة خاصة عند الأعمدة القصيرة. والظن أن التوافقية الثانية موجودة في المغلقة، وهي غائبة لأن شرط العقدة والبطن لا يسمح إلا بالفردية. ونسيان أن سرعة الصوت تتغير مع حرارة الهواء لا مع ضغطه عمليًا.",
  watchEn:"Common mistakes: using half a wavelength for the closed pipe, which belongs to the open-open pipe. Neglecting end correction so speed comes out below truth, especially at short columns. Thinking the second harmonic exists in the closed pipe; it is absent because node-antinode conditions allow odd only. Forgetting sound speed changes with air temperature, practically not with its pressure."},
 prep:{
  methodAr:["شغّل الطاقة واضبط طول عمود الهواء بالمكبس.","اقرأ تردد الرنين الأساسي واكتبه بالكيباد.","كرر عند ستة أطوال متباعدة وارسم مقلوب التردد ضد الطول واستخرج سرعة الصوت من الميل."],
  methodEn:["Switch the power on and set the air column length with the piston.","Read the fundamental resonance frequency and type it on the keypad.","Repeat at six spread lengths, plot reciprocal frequency against length and extract sound speed from the slope."],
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
  guideAr:"هدفك سرعة الصوت في هواء الغرفة من ميل رسم مقلوب تردد الرنين ضد طول العمود، وتصحيح الطرف من المقطع.",
  guideEn:"Your goal is the speed of sound in room air from the slope of reciprocal resonance frequency against column length, and end correction from the intercept.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض لسرعة الصوت وتصحيح الطرف.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for sound speed and end correction."},
 theory:{
  sAr:"كل آلة نفخ أنبوبة هواء ترن: الكلارينيت أنبوبة مغلقة الطرف عمليًا فتوافقياتها فردية وصوتها أجوف دافئ، والفلوت أنبوبة مفتوحة فتوافقياتها كلها وصوتها أصفى. الفرق كله في شرطي الطرفين: عقدة إزاحة عند المغلق وبطن عند المفتوح. وسرعة الصوت في الهواء ليست ثابتًا كونيًا بل خاصية حرارة الغرفة، تزيد نحو 0.6 متر في الثانية لكل درجة مئوية، ولهذا تعاير آلات النفخ في قاعة دافئة غير ما في باردة.",
  sEn:"Every wind instrument is a resonating air pipe: the clarinet is practically a closed-end pipe so its harmonics are odd and its sound hollow and warm, the flute an open pipe so all its harmonics exist and its sound is purer. The whole difference is the two end conditions: displacement node at the closed end, antinode at the open. And sound speed in air is no universal constant but a room-temperature property, rising about 0.6 metres per second per degree Celsius, which is why wind instruments tune differently in a warm hall than a cold one.",
  fx:"f_1 = \\dfrac{v}{4(L+e)} \\qquad f_n = (2n-1)f_1 \\qquad v \\approx 331 + 0.6\\,T_C",
  fpAr:"التردد الأساسي سرعة الصوت على أربعة أمثال طول العمود زائد تصحيح الطرف، والتوافقيات فردية المضاعفات، وسرعة الصوت تقريبًا 331 زائد 0.6 في الحرارة المئوية",
  fpEn:"Fundamental frequency is sound speed over four times column length plus end correction, harmonics are odd multiples, and sound speed is about 331 plus 0.6 times Celsius temperature",
  dAr:"طول العمود على درجات المنصة بالسنتيمتر وتردد الرنين يُقرأ لأقرب 1 Hz. حرارة الغرفة معلنة في اسم العينة والسرعة المقبولة سرعة الصوت عند تلك الحرارة، وتصحيح الطرف مخفي يخرج من مقطع الخط ويكبر مع قطر الأنبوبة. الغرف الثلاث تختلف في الحرارة وقطر الأنبوبة معًا، وإكمال أي غرفة واحدة يحقق الهدف.",
  dEn:"Column length on the bench steps in centimetres and resonance frequency read to the nearest 1 Hz. Room temperature is stated in the sample name and the accepted speed is the speed of sound at that temperature, while the hidden end correction comes out of the line intercept, growing with pipe diameter. The three rooms differ in temperature and pipe diameter together, and completing any one room meets the goal.",
  derAr:"اشتقاق شرط الرنين: موجة واقفة في عمود مغلق يجب أن تنعدم إزاحتها عند المكبس وتبلغ أعظمها عند الفم، وأقصر موجة تحقق ذلك ربعها داخل العمود، والتالية ثلاثة أرباع ثم خمسة، فالتوافقيات فردية فقط. تصحيح الطرف لأن الهواء خارج الفم يتحرك مع العمود كتلة إضافية صغيرة، فالطول الفعال أطول من المقاس بنحو 0.6 من نصف قطر الأنبوبة، وخط المقلوب يفصل هذا الثابت مقطعًا عن ميل السرعة.",
  derEn:"Deriving the resonance condition: a standing wave in a closed column must have zero displacement at the piston and maximum at the mouth, and the shortest wave doing that has a quarter inside the column, the next three quarters then five, so harmonics are odd only. End correction arises because air outside the mouth moves with the column as a small extra mass, so effective length exceeds measured by about 0.6 of the pipe radius, and the reciprocal line separates this constant as intercept from the speed slope.",
  expAr:"مثال محلول خطوة بخطوة: غرفة حرارتها 22 درجة سرعة الصوت فيها نحو 345 m/s وأنبوبة تصحيح طرفها 1.5 cm. عند عمود 50 cm الطول الفعال 51.5 cm والتردد الأساسي 345/(4×0.515) يساوي نحو 167 Hz. وعند عمود 25 cm الفعال 26.5 cm والتردد نحو 325 Hz. مقلوبا الترددين 5.97 و3.07 ميلي ثانية، والميل بينهما على فرق طول 0.25 m يساوي نحو 11.59 ms/m، وأربعة آلاف على الميل تعطي نحو 345 m/s وهي السرعة نفسها.",
  expEn:"Worked example, step by step: a room at 22 degrees with sound speed about 345 m/s and pipe end correction 1.5 cm. At a 50 cm column effective length is 51.5 cm and fundamental frequency 345/(4×0.515) is about 167 Hz. At a 25 cm column effective length is 26.5 cm and frequency about 325 Hz. Reciprocals are 5.97 and 3.07 milliseconds, slope between them over a length difference of 0.25 m is about 11.59 ms/m, and four thousand over the slope gives about 345 m/s, the speed itself.",
  aAr:"افتراضات النموذج وحدوده: أنبوبة ضيقة بجانب الطول الموجي فالموجة مستوية، وحرارة منتظمة على طول العمود، وسماعة لا تسد الفم فتغير شرط البطن. عند أطوال قصيرة جدًا يصبح تصحيح الطرف جزءًا كبيرًا من الطول الفعال وتضعف دقة النموذج. داخل هذه الحدود قانون الأنبوبة المغلقة يصف آلات النفخ وأعمدة الرنين المعملية وصفًا ممتازًا.",
  aEn:"Assumptions and limits: a pipe narrow beside the wavelength so the wave is plane, temperature uniform along the column, and a speaker not blocking the mouth and changing the antinode condition. At very short lengths end correction becomes a large share of effective length and model precision weakens. Inside these limits the closed-pipe law describes wind instruments and laboratory resonance columns excellently.",
  mAr:"أخطاء شائعة: نصف طول موجي للمغلقة. وتوافقية ثانية في كلارينيت. وإهمال تصحيح الطرف عند الأعمدة القصيرة. والظن أن سرعة الصوت تتغير مع ضغط الهواء أو تردد الصوت، وهي عمليًا خاصية حرارة وتركيب غاز فقط.",
  mEn:"Common mistakes: half a wavelength for the closed pipe. A second harmonic in a clarinet. Neglecting end correction at short columns. Thinking sound speed changes with air pressure or sound frequency; practically it is a property of temperature and gas composition only."},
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
