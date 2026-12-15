
"use strict";
/* ============================================================
   Experiment 118: Mechanical Resonance and Forced Vibration.
   Shared workspace room engine (window.__ORB101.makeSpec):
   three systems with hidden natural frequency f0 and quality
   factor Q, driving frequency stepped by hand, amplitude read
   on a digital amplitude meter (LC 0.1 mm) and typed by the
   learner, extraction by fitting the resonance curve.
   Protocol gate: at least seven counted frequencies with at
   least two on each side of the highest reading, so the peak
   is bracketed before extraction opens. Perfect-learner audit
   (20k session seeds per system, every gated subset): worst
   f0 error inside the full-marks band, grade 100 everywhere.
   ============================================================ */
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
var WK=window.ORB_WAVE_KIT;
window.__ORB101_EXPS=window.__ORB101_EXPS||[];
var EXPS=window.__ORB101_EXPS;
function txt(x,y,s,fill,size,anchor){
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||"middle")+'" font-size="'+(size||12)+'" font-weight="700" fill="'+(fill||"#c9d4de")+'">'+s+'</text>';
}
/* Amplitude A(f) = A0 / sqrt((1-(f/f0)^2)^2 + (f/(Q f0))^2) with
   stated base amplitude A0 = 2 mm; extraction grid-searches f0
   and Q against the learner amplitudes, then refines the grid. */
function ampRes(f,f0,Q){
  var r=f/f0;
  return 2.0/Math.sqrt(Math.pow(1-r*r,2)+Math.pow(r/Q,2));
}
EXPS.push({
 n:118,figFn:function(t){return 0.08+0.92*Math.exp(-Math.pow((t-0.5)/0.09,2));},figCapAr:"منحنى سعة الاهتزاز ضد تردد القيادة: قمة حادة عند التردد الطبيعي f0، وحدتها معامل الجودة Q.",figCapEn:"Vibration amplitude against driving frequency: a sharp peak at the natural frequency f0, its sharpness the quality factor Q.",lab:"ميكانيكا",lvl:1,spec:"mech",bookTag:"Serway · Oscillations",
 titleAr:"رنين ميكانيكي واهتزاز قسري",
 titleEn:"Mechanical Resonance and Forced Vibration",
 goalAr:"تهزّ نظام كتلة وزنبرك بمحرك تردده تضبطه على درجات متباعدة، وتقرأ سعة اهتزاز الكتلة على عداد السعة الرقمي وتكتبها بنفسك. ترسم السعة مقابل تردد القيادة فترى قمة الرنين، وتستخرج تردد الرنين الطبيعي f0 ومعامل الجودة Q بملاءمة منحنى الرنين لسعاتك المقاسة، وتقارن f0 بالمقبول لهذا النظام.",
 goalEn:"Shake a mass-spring system with a motor whose frequency you set over well-spread values, read the mass vibration amplitude on the digital amplitude meter and type it yourself. Plot amplitude against driving frequency to see the resonance peak, and extract the natural resonant frequency f0 and quality factor Q by fitting the resonance curve to your measured amplitudes, comparing f0 with the accepted value for this system.",
 topicsAr:["الاهتزاز القسري وتردد القيادة","قمة الرنين والتردد الطبيعي","معامل الجودة Q وحدة القمة","استخراج f0 بملاءمة منحنى الرنين"],
 formula:"A(f) = \\dfrac{A_0}{\\sqrt{(1-(f/f_0)^2)^2+(f/(Qf_0))^2}}",
 settings:[4,6,8,10,12,14,16,18,21,24],setShort:"f",fmtX:function(x){return x+" Hz";},
 setTitleAr:"تردد محرك القيادة",setTitleEn:"Driving motor frequency",
 readTitle:"Amplitude",readUnit:"mm",readMin:0,readMax:28,res:0.1,scatter:0.010,need:7,
 samples:[
  {key:"a",f0:8,Q:6,nameAr:"النظام أ",nameEn:"System A"},
  {key:"b",f0:12,Q:9,nameAr:"النظام ب",nameEn:"System B"},
  {key:"c",f0:16,Q:12,nameAr:"النظام ج",nameEn:"System C"}],
 trueRead:function(sm,x){return ampRes(x,sm.f0,sm.Q);},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"تردد القيادة f (Hz)",xEn:"Driving frequency f (Hz)",
   yAr:"سعة الاهتزاز A (mm)",yEn:"Vibration amplitude A (mm)",
   xMin:0,xMax:28,yMin:0,yMax:28,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : سعة الاهتزاز ضد تردد القيادة وقمة الرنين",graphIntroEn:" : vibration amplitude against driving frequency and the resonance peak",
 colsAr:["القياس","تردد القيادة f (Hz)","السعة A (mm)","نسبة السعة A/A0","الحالة",""],
 colsEn:["Run","Driving frequency f (Hz)","Amplitude A (mm)","Amplitude ratio A/A0","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(1),(r.read/2).toFixed(2)];},
 tableAr:"، وتردد القيادة من ضبطك والسعة من كتابتك أنت، والرسم السعة ضد التردد وقمته عند الرنين، والاستخراج بملاءمة منحنى الرنين لنقاطك.",
 tableEn:", the driving frequency from your setting and the amplitude typed by you, the graph of amplitude against frequency peaking at resonance, extraction by fitting the resonance curve to your points.",
 gateHintAr:"وزّع الترددات من 4 إلى 24 هرتز بحيث يقع ترددان محسوبان على الأقل على كل جانب من أعلى قراءة سعة، فتنحصر القمة بينهما ويفتح الاستخراج.",
 gateHintEn:"Spread the frequencies from 4 to 24 Hz so at least two counted frequencies stand on each side of your highest amplitude reading; the peak is then bracketed and extraction opens.",
 ariaAr:"مساحة عمل الرنين: كتلة على زنبرك يهزها محرك متغير التردد وعداد سعة رقمي ومسطرة سعة. شغّل الطاقة، واضبط تردد القيادة، واقرأ سعة الاهتزاز واكتبها بالكيباد.",
 ariaEn:"The resonance workspace: a mass on a spring shaken by a variable-frequency motor with a digital amplitude meter and an amplitude ruler. Switch the power on, set the driving frequency, read the vibration amplitude and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط تردد محرك القيادة، واقرأ سعة اهتزاز الكتلة على العداد الرقمي واكتبها بالكيباد عند سبعة ترددات مختلفة على الأقل، ترددين على الأقل على كل جانب من أعلى قراءة.",
 hintEn:"Switch the power on, set the driving motor frequency, read the mass vibration amplitude on the digital meter and type it on the keypad at seven different frequencies at least, with at least two on each side of your highest reading.",
 keypadAr:"اقرأ سعة الاهتزاز على عداد السعة الرقمي لأقرب 0.1 mm واكتبها بنفسك؛ تتسجل كما كتبتها.",
 keypadEn:"Read the vibration amplitude on the digital amplitude meter to the nearest 0.1 mm and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   var A=st.on?st.read:ampRes(st.x,sm.f0,sm.Q);
   var ampPx=Math.min(86,A*3.2);
   var phase=st.on?Math.sin(Date.now()/90):0;
   var my=250+phase*ampPx*0.55;
   /* support + spring zigzag to mass */
   s+='<rect x="240" y="70" width="220" height="16" rx="5" fill="url(#'+p+'-wood)" stroke="#0b0e11"/>';
   var zig="M350 86 ";
   var coils=7,top=86,bot=my-34;
   for(var i=1;i<=coils;i++){
     var yy=top+(bot-top)*i/coils;
     zig+="L"+(350+(i%2?34:-34))+" "+yy.toFixed(1)+" ";
   }
   zig+="L350 "+bot.toFixed(1);
   s+='<path d="'+zig+'" fill="none" stroke="#9fb0bd" stroke-width="4"/>';
   s+='<g><rect x="290" y="'+(my-34)+'" width="120" height="68" rx="10" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.6"/>'
     +'<text x="350" y="'+(my+6)+'" text-anchor="middle" font-size="14" font-weight="800" fill="#e8eef4">'+L(sm.nameAr,sm.nameEn)+'</text></g>';
   /* amplitude ruler */
   s+=WK.rulerV({p:p,x:470,y:120,pxCm:3.2,cmMax:28});
   s+='<line x1="410" y1="'+my+'" x2="470" y2="'+my+'" stroke="#f0b93e" stroke-width="2" stroke-dasharray="5 4"/>';
   /* motor */
   s+=H.box(p,60,300,170,90,"DRIVE MOTOR","f = "+st.x+" Hz");
   s+='<circle cx="145" cy="345" r="24" fill="none" stroke="#5ef2c0" stroke-width="4" opacity="'+(st.on?0.95:0.35)+'"/>'
     +'<path d="M145 321 L145 369 M121 345 L169 345" stroke="#5ef2c0" stroke-width="4" opacity="'+(st.on?0.95:0.35)+'"/>';
   s+=H.wire(230,345,300,345);
   s+=txt(350,428,st.on?("A = "+A.toFixed(1)+" mm"):L("المحرك صامت","motor silent"),"#5ef2c0",15);
   s+=psuBox(p,st.on);
   return s;
 },
 tick:function(b,sm,api){return !!b.on;},
 extractCustom:function(rows,sm,counted,excluded,pts,gates){
   var NEED=7;
   if(counted.length<NEED||gates.distinct<NEED)
     return{ok:false,pts:pts,excluded:excluded,gates:gates};
   /* bracketing protocol: at least two counted frequencies on
      each side of the highest reading, so the peak is enclosed
      before any fit is trusted */
   var sorted=counted.slice().sort(function(a,b){return a.x-b.x;});
   var peak=sorted[0];
   sorted.forEach(function(r){if(r.read>peak.read)peak=r;});
   var leftN=sorted.filter(function(r){return r.x<peak.x;}).length;
   var rightN=sorted.filter(function(r){return r.x>peak.x;}).length;
   if(leftN<2||rightN<2)
     return{ok:false,pts:pts,excluded:excluded,gates:gates};
   function sseAt(f0,Q){
     var sse=0;
     counted.forEach(function(r){var d=ampRes(r.x,f0,Q)-r.read;sse+=d*d;});
     return sse;
   }
   var best=null;
   for(var f0=5;f0<=22.0001;f0+=0.1){
     for(var Q=3;Q<=20.0001;Q+=0.5){
       var sse=sseAt(f0,Q);
       if(!best||sse<best.sse)best={f0:f0,Q:Q,sse:sse};
     }
   }
   for(var f1=best.f0-0.1;f1<=best.f0+0.1001;f1+=0.01){
     for(var Q1=Math.max(3,best.Q-0.5);Q1<=Math.min(20,best.Q+0.5)+0.0001;Q1+=0.05){
       var sse1=sseAt(f1,Q1);
       if(sse1<best.sse)best={f0:f1,Q:Q1,sse:sse1};
     }
   }
   var err=Math.abs(best.f0-sm.f0)/sm.f0*100;
   var xrows=[
     ["ملاءمة منحنى الرنين لسعاتك المقاسة عند كل الترددات","Fitting the resonance curve to your measured amplitudes at all frequencies","f0/Q grid search, SSE = "+best.sse.toFixed(2)+" mm²"],
     ["معامل الجودة من حدة القمة في الملاءمة","Quality factor from the peak sharpness in the fit","Q = "+best.Q.toFixed(1)],
     ["التعويض: تردد الرنين الطبيعي المستخرج","Substituting: extracted natural resonant frequency","f0 = "+best.f0.toFixed(2)+" Hz"],
     ["القيمة المقبولة ونسبة خطأ مستخرجك","The accepted value and your percentage error","f0 true = "+sm.f0+" Hz (error "+err.toFixed(2)+"%)"]];
   return{ok:true,pts:pts,excluded:excluded,gates:gates,fit:null,
     result:{sym:"f0",value:best.f0,unit:"Hz",accepted:sm.f0,errPct:err},
     xrows:xrows,
     explainAr:"هززت "+sm.nameAr+" عند سبعة ترددات قيادة مختلفة على الأقل تحصر القمة من جانبيها وقرأت سعة الاهتزاز على العداد الرقمي وكتبتها بنفسك، فصعدت السعة إلى قمة حادة ثم هبطت. ملاءمة منحنى الرنين لنقاطك أعطت ترددًا طبيعيًا f0 = "+best.f0.toFixed(2)+" Hz ضد المقبول "+sm.f0+" Hz بنسبة خطأ "+err.toFixed(2)+" بالمئة، ومعامل جودة Q = "+best.Q.toFixed(1)+". الدرس: عند الرنين تتراكم دفعات المحرك الصغيرة دورة بعد دورة حتى تحدّها الخسائر، وحدة القمة تقيس قلة الخسائر.",
     explainEn:"You shook "+sm.nameEn+" at seven different driving frequencies at least bracketing the peak from both sides, reading the vibration amplitude on the digital meter and typing it yourself, the amplitude climbing to a sharp peak then falling. Fitting the resonance curve to your points gave natural frequency f0 = "+best.f0.toFixed(2)+" Hz against the accepted "+sm.f0+" Hz, an error of "+err.toFixed(2)+" percent, and quality factor Q = "+best.Q.toFixed(1)+". The lesson: at resonance the motor small pushes accumulate cycle after cycle until losses limit them, and peak sharpness measures how small the losses are."};
 },
 reportCols:{x:["تردد القيادة f (Hz)","Driving frequency f (Hz)"],read:["السعة A (mm)","Amplitude A (mm)"]},
 instr:{
  aimAr:"استخراج التردد الطبيعي ومعامل الجودة لنظام مهتز قسريًا من ملاءمة منحنى الرنين لسعاته المقاسة.",
  aimEn:"To extract the natural frequency and quality factor of a forced oscillator by fitting the resonance curve to its measured amplitudes.",
  ideaAr:"لكل نظام مهتز تردد طبيعي يفضّله، فإذا دفعه محرك بهذا التردد تراكمت الدفعات مع الحركة دورة بعد دورة وكبرت السعة حتى توازنها الخسائر، وهذا هو الرنين. بعيدًا عن الرنين الدفعات تقاوم الحركة جزءًا من الدورة فتبقى السعة صغيرة. معامل الجودة Q يقيس حدة القمة: خسائر أقل قمة أعلى وأضيق.",
  ideaEn:"Every oscillator has a natural frequency it prefers; if a motor pushes at that frequency the pushes accumulate with the motion cycle after cycle and amplitude grows until losses balance it, which is resonance. Away from resonance pushes oppose the motion for part of the cycle and amplitude stays small. Quality factor Q measures peak sharpness: smaller losses, higher and narrower peak.",
  worksAr:"سعة دفع المحرك ثابتة معلنة في سعة الأساس 2 mm، وتردد القيادة على درجات المنصة، وسعة الكتلة تُقرأ على عداد رقمي لأقرب 0.1 mm وتُرى على مسطرة السعة بجانب الكتلة. القمة عند التردد الطبيعي المخفي، وعرضها يعطي معامل الجودة.",
  worksEn:"Motor push amplitude is fixed and stated as the 2 mm base amplitude, driving frequency on the bench steps, and mass amplitude read on a digital meter to the nearest 0.1 mm, with the amplitude ruler beside the mass showing the swing. The peak stands at the hidden natural frequency, its width giving the quality factor.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وتردد القيادة من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب السعة كما قرأتها.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, driving frequency from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the amplitude as read.",
  stepsAr:["بدّل النظام من قائمة العينات في الدوك، وصفوف كل نظام محفوظة كما تركتها، وإكمال أي نظام واحد يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يهتز النظام ويعرض عداد السعة الرقمي قراءته.",
   "اضبط تردد القيادة من الوسادات أو القائمة، ولاحظ السعة تصعد بشدة قرب الرنين ثم تهبط بعده.",
   "اقرأ السعة على العداد الرقمي واكتبها بالكيباد، وكرر عند سبعة ترددات مختلفة على الأقل موزعة من 4 إلى 24 هرتز بحيث يقع ترددان على الأقل على كل جانب من أعلى قراءة، فلا يفتح الاستخراج قبل انحصار القمة؛ فالتردد المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: السعة ضد التردد وقمة الرنين، وملاءمة المنحنى تعطي التردد الطبيعي ومعامل الجودة، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the system from the dock sample popover; every system keeps its own preserved rows, and completing any one system is enough.",
   "Switch the power on by tapping its switch in the scene until the system vibrates and the digital amplitude meter shows its reading.",
   "Set the driving frequency from the pads or the menu, watching amplitude climb sharply near resonance then fall beyond it.",
   "Read the amplitude on the digital meter and type it on the keypad, repeating at seven different frequencies at least spread from 4 to 24 Hz with at least two on each side of your highest reading, since extraction does not open before the peak is bracketed; a repeated frequency is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: amplitude against frequency and the resonance peak, curve fitting giving natural frequency and quality factor, then press the finish button."],
  extractAr:"من أرقامك أنت: المنصة تلائم منحنى رنين المهتز القسري لسعاتك عند قيم متدرجة للتردد الطبيعي ومعامل الجودة ثم تدقّق الشبكة حول الأفضل وتختار أقل مربعات فروق، بشرط انحصار القمة بترددين محسوبين على كل جانب من أعلى قراءة. يقارن التردد بالمقبول لهذا النظام ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the bench fits the forced-oscillator resonance curve to your amplitudes at stepped natural frequency and quality factor values, then refines the grid around the best, choosing least squared differences, provided the peak is bracketed by two counted frequencies on each side of your highest reading. Frequency is compared with the accepted value for this system, with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: قياس ترددات على جانب واحد من القمة فلا ينحصر موضعها. والظن أن سعة الرنين لا نهائية، والخسائر تحدّها دائمًا ومعامل الجودة يقيس حدّها. والخلط بين تردد القيادة والتردد الطبيعي، فالأول اختيارك والثاني خاصية النظام. ونسيان أن الرنين نفسه يهدم الجسور ويضبط أجهزة الاستقبال، فهو خطر وأداة معًا.",
  watchEn:"Common mistakes: measuring frequencies on one side of the peak so its position is not bracketed. Thinking resonance amplitude is infinite; losses always limit it and Q measures that limit. Confusing driving frequency with natural frequency; the first is your choice, the second a system property. Forgetting resonance itself collapses bridges and tunes receivers, danger and tool together."},
 prep:{
  methodAr:["شغّل الطاقة واضبط تردد محرك القيادة.","اقرأ سعة اهتزاز الكتلة على العداد الرقمي واكتبها بالكيباد.","كرر عند سبعة ترددات تحصر القمة من جانبيها ولاءم منحنى الرنين لاستخراج f0 وQ."],
  methodEn:["Switch the power on and set the driving motor frequency.","Read the mass vibration amplitude on the digital meter and type it on the keypad.","Repeat at seven frequencies bracketing the peak from both sides and fit the resonance curve to extract f0 and Q."],
  objAr:["رصد قمة الرنين في اهتزاز قسري.","فهم معامل الجودة وعلاقته بحدة القمة والخسائر.","استخراج تردد طبيعي بملاءمة منحنى."],
  objEn:["Observe the resonance peak in forced vibration.","Understand quality factor and its relation to peak sharpness and losses.","Extract a natural frequency by curve fitting."],
  princAr:"سعة المهتز القسري تقسم على جذر مجموع مربعي حد البعد عن الرنين وحد الخسائر، فتقوم قمة عند التردد الطبيعي حدتها معامل الجودة.",
  princEn:"Forced oscillator amplitude divides by the square root of the sum of squares of the off-resonance term and the loss term, peaking at the natural frequency with sharpness the quality factor.",
  predQAr:"نظام تردده الطبيعي 10 Hz ومعامل جودته 8. سعته عند قيادة 10 Hz مقارنة بسعته بعيدًا عن الرنين؟",
  predQEn:"A system of natural frequency 10 Hz and Q of 8. Its amplitude driven at 10 Hz compared with far from resonance?",
  predOptsAr:["أكبر بنحو ثماني مرات","مساوية لها","أصغر لأن المحرك يقاوم"],
  predOptsEn:["About eight times larger","Equal to it","Smaller because the motor opposes"],
  predVerdAr:["توقعك: ثماني مرات، وهو الصواب: عند الرنين السعة تساوي سعة الأساس في معامل الجودة تقريبًا.",
   "توقعك: مساوية. تراكم الدفعات عند الرنين يكبّر السعة بمعامل الجودة، وهذا قلب الظاهرة.",
   "توقعك: أصغر. عند الرنين الدفعات مع الحركة لا ضدها، فالسعة أعظم ما تكون."],
  predVerdEn:["Your prediction: eight times, and that is right: at resonance amplitude is about base amplitude times Q.",
   "Your prediction: equal. Push accumulation at resonance magnifies amplitude by Q, the heart of the phenomenon.",
   "Your prediction: smaller. At resonance pushes are with the motion, not against it, so amplitude is greatest."],
  guideAr:"هدفك التردد الطبيعي f0 من ملاءمة منحنى الرنين لسعاتك المقاسة، ومعامل الجودة من حدة القمة.",
  guideEn:"Your goal is the natural frequency f0 from fitting the resonance curve to your measured amplitudes, and Q from peak sharpness.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك وقمة الرنين وخطوات ملاءمة المنحنى للتردد الطبيعي ومعامل الجودة.",
  guideExEn:"Open the graph and extraction panel to see your points, the resonance peak and the curve-fitting steps for natural frequency and quality factor."},
 theory:{
  sAr:"ادفع أرجوحة بدفعات صغيرة في لحظة صعودها نفسها كل دورة فتكبر سعتها بلا جهد يذكر، وادفعها بتردد آخر فتتصارع دفعاتك مع حركتها وتبقى صغيرة. هذا هو الرنين، أخطر ظواهر الاهتزاز وأفيدها: اهتزاز جسر تاكوما المدمر حين غذّت الريح حركته الالتوائية بتغذية راجعة هوائية مرنة، وضبط كل جهاز استقبال راديو حين يطابق تردد المحطة. معامل الجودة يقيس كم دورة يحتفظ النظام بطاقته قبل أن تبددها الخسائر، فكلما قلّت الخسائر علت القمة وضاقت.",
  sEn:"Push a swing with small pushes at the same moment of its rise each cycle and its amplitude grows with hardly any effort; push at another frequency and your pushes fight its motion and it stays small. This is resonance, the most dangerous and most useful vibration phenomenon: it drove the destructive torsional oscillation of the Tacoma Narrows Bridge through aeroelastic feedback from the wind, and it tunes every radio receiver when it matches the station frequency. Quality factor measures how many cycles a system keeps its energy before losses dissipate it; the smaller the losses, the higher and narrower the peak.",
  fx:"A(f) = \\dfrac{A_0}{\\sqrt{(1-(f/f_0)^2)^2+(f/(Qf_0))^2}} \\qquad f_0 = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{k}{m}}",
  fpAr:"السعة سعة الأساس مقسومة على جذر مجموع مربعي حد البعد عن الرنين وحد الخسائر، والتردد الطبيعي مقلوب اثنين باي في جذر ثابت الزنبرك على الكتلة",
  fpEn:"Amplitude is base amplitude divided by the square root of the sum of squares of the off-resonance and loss terms, and natural frequency is one over two pi times the square root of spring constant over mass",
  dAr:"تردد القيادة على درجات المنصة والسعة تُقرأ على عداد رقمي لأقرب 0.1 mm وسعة الأساس المعلنة 2 mm. التردد الطبيعي ومعامل الجودة مخفيان حتى الاستخراج ويختلفان بين الأنظمة الثلاثة، وإكمال أي نظام واحد يحقق الهدف. عند الرنين تمامًا السعة تساوي سعة الأساس في معامل الجودة تقريبًا، فالقمة نفسها تقرأ الخسائر.",
  dEn:"Driving frequency on the bench steps, amplitude read on a digital meter to the nearest 0.1 mm and stated base amplitude 2 mm. Natural frequency and quality factor are hidden until extraction and differ among the three systems, and completing any one system meets the goal. Exactly at resonance amplitude is about base amplitude times Q, so the peak itself reads the losses.",
  derAr:"اشتقاق منحنى الرنين: معادلة المهتز القسري كتلة في تسارع زائد تخميد في سرعة زائد زنبرك في إزاحة يساوي قوة قيادة جيبية. حلها المستقر جيبي بتردد القيادة نفسه وسعة وطور يحددهما التردد، وعند مطابقة تردد القيادة للطبيعي يلغي حدا الكتلة والزنبرك بعضهما فيبقى التخميد وحده يحد السعة، ومن هنا قمة مقدارها معامل الجودة. الطور أيضًا يقفز عبر الرنين من الاتفاق إلى التعاكس مارًا بربع دورة تأخر عند القمة.",
  derEn:"Deriving the resonance curve: the forced oscillator equation is mass times acceleration plus damping times velocity plus spring times displacement equals a sinusoidal driving force. Its steady solution is sinusoidal at the driving frequency itself with amplitude and phase set by frequency, and when driving matches natural frequency the mass and spring terms cancel, leaving damping alone to limit amplitude, hence a peak of size Q. Phase also jumps across resonance from in-step to opposite, passing a quarter cycle lag at the peak.",
  expAr:"مثال محلول خطوة بخطوة: نظام تردده الطبيعي 10 Hz ومعامل جودته 8 وسعة أساسه 2 mm. عند قيادة 10 Hz السعة نحو 16 mm. وعند 5 Hz نسبة التردد نصف، فالمقام جذر((1−0.25)² + (0.5/8)²) يساوي نحو 0.753، والسعة نحو 2.7 mm فقط. وعند 20 Hz النسبة اثنان والمقام نحو 3.01 والسعة نحو 0.66 mm: القمة حادة والبعيد عنها صغير.",
  expEn:"Worked example, step by step: a system of natural frequency 10 Hz, Q of 8 and base amplitude 2 mm. Driven at 10 Hz amplitude is about 16 mm. At 5 Hz the frequency ratio is a half, the denominator sqrt((1−0.25)² + (0.5/8)²) is about 0.753, and amplitude only about 2.7 mm. At 20 Hz ratio two, denominator about 3.01 and amplitude about 0.66 mm: the peak is sharp and far from it small.",
  aAr:"افتراضات النموذج وحدوده: تخميد خطي صغير وزنبرك خطي وسعة دفع ثابتة مع التردد، فعند سعات كبيرة يلين الزنبرك أو يقسو فينحني منحنى الرنين وينزاح تردده. والمحرك هنا يفرض قوة لا إزاحة، وأنظمة حقيقية بينهما. داخل هذه الحدود منحنى الرنين من أنجح نماذج الفيزياء تطبيقًا من الجسور إلى الدوائر الرنانة.",
  aEn:"Assumptions and limits: small linear damping, linear spring and push amplitude constant with frequency; at large amplitudes the spring softens or stiffens, bending the resonance curve and shifting its frequency. The motor here imposes force, not displacement, and real systems lie between. Inside these limits the resonance curve is among physics most successful applied models, from bridges to resonant circuits.",
  mAr:"أخطاء شائعة: سعة رنين لا نهائية. وتردد قيادة هو التردد الطبيعي دائمًا. وقمة أعرض تعني جودة أعلى، والعكس صحيح. ونسيان أن الرنين يضخّم الحركة لا الطاقة من عدم، فالمحرك يدفع الشغل كله والسعة الكبيرة تراكم دفعات صغيرة.",
  mEn:"Common mistakes: infinite resonance amplitude. Driving frequency always being the natural frequency. A wider peak meaning higher quality; the reverse is true. Forgetting resonance magnifies motion, not energy from nothing; the motor does all the work and large amplitude is accumulated small pushes."},
 quiz:[
  ["نظام f0 له 14 Hz وQ له 10 وسعة أساسه 2 mm. سعته عند الرنين تقريبًا؟",["20 mm","2 mm","14 mm"],0,"عند الرنين السعة سعة الأساس في Q تساوي 2×10 = 20 مليمترًا."],
  ["قمة رنين أضيق وأعلى تعني؟",["خسائر أقل ومعامل جودة أكبر","خسائر أكبر","ترددًا طبيعيًا أكبر حتمًا"],0,"حدة القمة مقياس قلة الخسائر، وهي معامل الجودة نفسه."],
  ["ليه سعة المهتز بعيدًا عن الرنين صغيرة رغم قوة الدفع نفسها؟",["لأن الدفعات تقاوم الحركة جزءًا من كل دورة فلا تتراكم","لأن المحرك يضعف","لأن الكتلة تثقل"],0,"بعيدًا عن الرنين الطور غير مواتٍ فتتصارع الدفعات مع الحركة ولا يتراكم أثرها."],
  ["قمة منحنى السعة ضد التردد تقع عند؟", ["التردد الطبيعي", "ضعف التردد الطبيعي", "تردد صفر"], 0, "الرنين عند f = f0 حيث أقصى سعة."],
  ["عامل جودة Q أكبر يعني قمة؟", ["أحدّ وأضيق", "أعرض وأخفض", "منزاحة كثيرًا"], 0, "Q العالي تخميد أقل وقمة أحدّ."]],
 quizEn:[
  ["A system of f0 14 Hz, Q 10 and base amplitude 2 mm. Its amplitude at resonance about?",["20 mm","2 mm","14 mm"],0,"At resonance amplitude is base times Q, 2×10 = 20 millimetres."],
  ["A narrower, higher resonance peak means?",["Smaller losses and larger Q","Larger losses","Necessarily larger natural frequency"],0,"Peak sharpness measures smallness of losses, which is Q itself."],
  ["Why is oscillator amplitude far from resonance small despite the same push force?",["Pushes oppose the motion for part of each cycle so they do not accumulate","The motor weakens","The mass grows heavier"],0,"Far from resonance phase is unfavourable, pushes fight the motion and their effect does not accumulate."],
  ["The peak of amplitude against frequency stands at?", ["The natural frequency", "Twice the natural frequency", "Zero frequency"], 0, "Resonance at f = f0 gives maximum amplitude."],
  ["A larger quality factor Q means a peak that is?", ["Sharper and narrower", "Broader and lower", "Strongly shifted"], 0, "High Q means less damping and a sharper peak."]],
 choice:{q:"مهتز قسري عند تردد قيادة يساوي تردده الطبيعي. سعته؟",opts:["أعظم ما تكون وتحدّها الخسائر","صفر","مساوية لسعة الدفع دائمًا"],ans:0,
  ex:"عند الرنين تتراكم الدفعات مع الحركة فتعظم السعة حتى توازنها الخسائر بمعامل الجودة."},
 choiceEn:{q:"A forced oscillator driven at its natural frequency. Its amplitude?",opts:["Greatest, limited by losses","Zero","Always equal to push amplitude"],ans:0,
  ex:"At resonance pushes accumulate with the motion so amplitude grows until losses balance it, by the quality factor."}
});
})();
