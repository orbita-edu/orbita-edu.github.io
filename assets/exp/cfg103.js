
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
  ["لو بدّلت موضعي المقاومة والمكثف في المرشح، يصبح؟",["مرشح تمرير عالٍ","مرشح تمرير منخفض أحدّ","مضخمًا"],0,"المكثف على التوالي والمقاومة إلى الأرض يمرران العالي ويخنقان المنخفض."],
  ["عند تردد القطع بالضبط، نسبة Vout/Vin في مرشح RC تمرير منخفض؟", ["0.707", "0.500", "1.000"], 0, "عند f = fc تكون النسبة 1/√2 ≈ 0.707، أي ‎-3 dB."],
  ["إذا تضاعفت سعة المكثف وبقيت المقاومة، تردد القطع؟", ["ينتصف", "يتضاعف", "يبقى ثابتًا"], 0, "fc = 1/(2πRC) يتناسب عكسيًا مع C."]],
 quizEn:[
  ["Resistance 1.0 kohm and capacitance 0.22 uF: the RC low-pass cutoff is about?",["723 Hz","220 Hz","4400 Hz"],0,"fc = 1/(2 pi R C) = 1/(2 pi ×1000×0.22×10⁻⁶) ≈ 723 Hz."],
  ["At cutoff, output power relative to input power is?",["Half","0.707","A quarter"],0,"Voltage is 0.707 and power goes as voltage squared, so it halves."],
  ["Swapping resistor and capacitor positions in the filter makes it?",["A high-pass filter","A sharper low-pass","An amplifier"],0,"Capacitor in series and resistor to ground pass high frequencies and choke low ones."],
  ["Exactly at the cutoff frequency, Vout/Vin for an RC low-pass filter is?", ["0.707", "0.500", "1.000"], 0, "At f = fc the ratio is 1/√2 ≈ 0.707, the −3 dB point."],
  ["If the capacitance doubles with R fixed, the cutoff frequency?", ["Halves", "Doubles", "Stays the same"], 0, "fc = 1/(2πRC) is inversely proportional to C."]],
 choice:{q:"مرشح RC منخفض تردد قطعه 1000 Hz ودخله 5000 mV. خرجه عند 1000 Hz؟",opts:["نحو 3536 mV","2500 mV","5000 mV"],ans:0,
  ex:"عند القطع الخرج 0.707 من الدخل: 0.707×5000 ≈ 3536 mV."},
 choiceEn:{q:"An RC low-pass has cutoff 1000 Hz and input 5000 mV. Its output at 1000 Hz is?",opts:["About 3536 mV","2500 mV","5000 mV"],ans:0,
  ex:"At cutoff output is 0.707 of input: 0.707×5000 ≈ 3536 mV."}
});
})();
