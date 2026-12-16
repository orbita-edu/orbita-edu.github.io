"use strict";
/* Book-course experiment 124 (added 2026-12-13): full bench on the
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
 n:124,lab:"كهربية ومغناطيسية",lvl:1,spec:"electronics",bookTag:"Floyd · 555 Timer",
 titleAr:"مؤقت 555: مذبذب لا مستقر وسعة مخفية",
 titleEn:"555 Timer: Astable Oscillator",
 goalAr:"توصّل مؤقت 555 مذبذبًا لا مستقر بمقاومتين متساويتين معلنتين القيمة تضبطهما معًا، وتقرأ تردد الخرج على عداد التردد وتكتبه بنفسك. ترسم التردد مقابل مقلوب المقاومة فيخرج ميل الخط بسعة المكثف المخفية، وتقارنها بالمقبولة.",
 goalEn:"Wire a 555 timer as an astable oscillator with two equal stated resistors you set together, read the output frequency on the counter and type it yourself. Plot frequency against reciprocal resistance: the slope gives the hidden capacitance, which you compare with the accepted value.",
 topicsAr:["المذبذب اللا مستقر 555", "شحن المكثف بين ثلثي التغذية وثلثها", "التردد ومقلوب المقاومة", "استخراج السعة من ميل خط"],
 formula:"f = \\frac{1.44}{(R_1+2R_2)C} = \\frac{0.48}{RC}",
 settings:[10, 15, 22, 33, 47, 68, 100],setShort:"R",fmtX:function(x){return x.toFixed(0)+" kΩ";},
 setTitleAr:"المقاومة R1=R2",setTitleEn:"Resistance R1=R2",
 readTitle:"Output frequency",readUnit:"Hz",readMin:0,readMax:12,res:0.01,scatter:0.0015,
 samples:[
  {key:"a",v:8.2,nameAr:"المكثف أ",nameEn:"Capacitor A"},
  {key:"b",v:10,nameAr:"المكثف ب",nameEn:"Capacitor B"},
  {key:"c",v:15,nameAr:"المكثف ج",nameEn:"Capacitor C"},
 ],
 trueRead:function(sm,x){return 0.48/((x*1000)*(sm.v*1e-6));},
 pt:function(r){return{x:1/(r.x*1000),y:r.read};},
 graph:{xAr:"1/R (1/Ω)",xEn:"1/R (1/Ω)",yAr:"التردد f (Hz)",yEn:"Frequency f (Hz)",xMin:0,xMax:0.00011,yMin:0,yMax:7,xFmt:function(v){return v.toFixed(5);},yFmt:function(v){return v.toFixed(1);}},
 graphIntroAr:" : التردد ضد مقلوب المقاومة",graphIntroEn:" : frequency against reciprocal resistance",
 colsAr:["القياس", "المقاومة R (kΩ)", "التردد f (Hz)", "1/R (1/Ω)", "الحالة", ""],colsEn:["Run", "Resistance R (kΩ)", "Frequency f (Hz)", "1/R (1/Ω)", "Status", ""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(2),(1/(r.x*1000)).toExponential(2)];},
 tableAr:"، والمقاومة من ضبطك والتردد من كتابتك أنت، والرسم التردد ضد 1/R وميله يعطي السعة.",tableEn:", resistance from your setting and frequency typed by you, the graph of frequency against 1/R whose slope gives capacitance.",
 gateHintAr:"وزّع المقاومة من 10 إلى 100 kΩ حتى يتغير التردد عشر مرات.",gateHintEn:"Spread resistance from 10 to 100 kohm so frequency changes tenfold.",
 ariaAr:"مساحة عمل مؤقت 555: شريحة ومكثف وعداد تردد وموجة مربعة. شغّل الطاقة، واضبط المقاومة، واقرأ التردد واكتبه.",ariaEn:"The 555 workspace: chip, capacitor, frequency counter and square wave. Switch on, set resistance, read frequency and type it.",
 hintAr:"شغّل الطاقة، واضبط المقاومة، واقرأ التردد واكتبه عند ست قيم مختلفة على الأقل.",hintEn:"Switch the power on, set the resistance, read the frequency and type it at six different values at least.",
 keypadAr:"اقرأ التردد على العداد لأقرب 0.01 Hz واكتبه بنفسك.",keypadEn:"Read the frequency on the counter to the nearest 0.01 Hz and type it yourself.",
 scene:function(p,b,sm,st){
   var s="";
   s+=H.chip(p,60,110,190,150,"555 TIMER");
   s+=txt(155,292,"astable · R1 = R2 = "+st.x+" kΩ","#f0b93e",12.5);
   s+=H.box(p,300,110,170,84,"CAPACITOR C","hidden value");
   s+=H.wire(250,150,300,150,"#5ef2c0")+H.wire(250,215,470,215,"#5ef2c0");
   var per=st.on?Math.max(26,Math.min(120,st.x*1.4)):120,wv="M300 215";
   for(var i=0;i<4;i++){wv+=" h"+(per/2)+" v-44 h"+(per/2)+" v44";}
   s+='<path d="'+wv+'" fill="none" stroke="#5ef2c0" stroke-width="3" opacity="'+(st.on?0.95:0.25)+'"/>';
   s+=disp(p,430,286,240,104,"FREQUENCY · f",st.on?st.read.toFixed(2):"- -","Hz · LC 0.01 Hz");
   s+=H.box(p,30,318,350,64,L("المكثف يشحن ويفرغ بين حدين","CAPACITOR CHARGES BETWEEN LIMITS"),L("بين ثلث التغذية وثلثيها","between one third and two thirds of supply"));
   s+=psuBox(p,st.on);return s;
 },
 fromFit:function(fit,sm){return{sym:"C",value:0.48/fit.slope*1e6,unit:"µF",accepted:sm.v};},
 xrows:function(fit,out,sm){return[
   ["ميل خط التردد ضد 1/R","The slope of frequency against 1/R","slope = "+fit.slope.toFixed(0)+" Hz·Ω"],
   ["مقطع الخط، وهو صفر نظريًا","The intercept, theoretically zero","intercept = "+fit.inter.toFixed(1)],
   ["التعويض: السعة من الميل C = 0.48/slope","Substituting: capacitance C = 0.48/slope","C = "+out.value.toFixed(2)+" µF"]];},
 explainAr:function(out,err,sm){return "غيّرت المقاومة وقرأت التردد وكتبته بنفسك عند ست قيم مختلفة على الأقل. رسم التردد ضد 1/R أعطى خطًا ميله يعطي السعة "+out.value.toFixed(2)+" µF ضد المقبولة "+out.accepted+" µF بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: زمن الشحن يتناسب مع RC فالتردد يتناسب مع مقلوبهما.";},
 explainEn:function(out,err,sm){return "You varied the resistance and read and typed the frequency yourself at six different values at least. Plotting frequency against 1/R gave a line whose slope yields capacitance "+out.value.toFixed(2)+" µF against the accepted "+out.accepted+" µF, an error of "+err.toFixed(2)+" percent. The lesson: charging time is proportional to RC, so frequency follows its reciprocal.";},
 reportCols:{x:["المقاومة R (kΩ)","Resistance R (kΩ)"],read:["التردد f (Hz)","Frequency f (Hz)"]},
 instr:{
  aimAr:"استخراج سعة مكثف مخفية من ميل خط تردد مؤقت 555 ضد مقلوب المقاومة.",
  aimEn:"To extract a hidden capacitance from the slope of 555 frequency against reciprocal resistance.",
  ideaAr:"في الوضع اللا مستقر يشحن المكثف عبر R1+R2 ويفرغ عبر R2 بين ثلث التغذية وثلثيها، فتتحدد فترة الموجة المربعة بثابت RC.",
  ideaEn:"In astable mode the capacitor charges through R1+R2 and discharges through R2 between one third and two thirds of supply, so the square-wave period is set by RC.",
  worksAr:"المقاومتان متساويتان دائمًا بقيمة معلنة واحدة، والسعة مخفية، وعداد التردد يعرض الخرج لأقرب هرتز.",
  worksEn:"The two resistors are always equal at one stated value, capacitance is hidden, and the counter shows output to the nearest hertz.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها، والمقاومة من الوسادات أو القائمة، والقراءة بالكيباد.",
  movesEn:"Everything is by hand: power from its switch, resistance from pads or menu, reading on the keypad.",
  extractAr:"من أرقامك أنت: التردد ضد 1/R خط يمر بالأصل ميله 0.48/C، فالسعة 0.48 مقسومة على الميل، ودرجة من مئة.",
  extractEn:"From your own numbers: frequency against 1/R is a line through the origin of slope 0.48/C, so capacitance is 0.48 over the slope, out of 100.",
  watchAr:"أخطاء شائعة: نسيان أن R1 تساوي R2 في هذا التوصيل فيتغير الثابت، والخلط بين الفترة والتردد.",
  watchEn:"Common mistakes: forgetting R1 equals R2 in this wiring so the constant changes, and confusing period with frequency.",
  stepsAr:["شغّل الطاقة ولاحظ الموجة المربعة على الخرج.", "اضبط المقاومة على قيم من 10 إلى 100 kΩ.", "اقرأ التردد واكتبه عند كل قيمة.", "افتح الرسم: التردد ضد 1/R وميله يعطي السعة، ثم أنهِ."],
  stepsEn:["Switch on and watch the square wave at the output.", "Set resistance over values from 10 to 100 kohm.", "Read the frequency and type it at each value.", "Open the graph: frequency against 1/R, slope giving capacitance, then finish."]},
 prep:{
  methodAr:["شغّل الطاقة واضبط المقاومة.", "اقرأ التردد واكتبه.", "كرر عند ست قيم متباعدة ثم استخرج السعة من الميل."],methodEn:["Switch on and set the resistance.", "Read the frequency and type it.", "Repeat at six spread values, then extract capacitance from the slope."],
  objAr:["فهم المذبذب اللا مستقر وشحن المكثف.", "قياس علاقة التردد بالمقاومة واستخراج السعة."],objEn:["Understand the astable oscillator and capacitor charging.", "Measure frequency against resistance and extract capacitance."],
  princAr:"عند تساوي المقاومتين التردد يساوي 0.48 مقسومًا على RC، فرسمه ضد 1/R خط ميله 0.48/C.",princEn:"With equal resistors frequency equals 0.48 over RC, so plotting it against 1/R gives a line of slope 0.48/C.",
  predQAr:"ضاعفت مقاومة مذبذب 555. التردد؟",predQEn:"You double the resistance of a 555 oscillator. Frequency?",
  predOptsAr:["ينخفض للنصف", "يتضاعف", "يبقى ثابتًا"],predOptsEn:["Halves", "Doubles", "Stays constant"],
  predVerdAr:["توقعك: النصف، وهو الصواب فالتردد مقلوب RC.", "توقعك: يتضاعف، والعلاقة عكسية لا طردية.", "توقعك: ثابت، والمقاومة تحدد زمن الشحن فلا بد أن يتغير."],predVerdEn:["Your prediction: halves, right since frequency is reciprocal RC.", "Your prediction: doubles; the relation is inverse, not direct.", "Your prediction: constant, but resistance sets charging time so it must change."],
  guideAr:"هدفك السعة المخفية من ميل رسم التردد ضد 1/R.",guideEn:"Your goal is the hidden capacitance from the slope of frequency against 1/R.",
  guideExAr:"افتح لوحة الرسم لترى الخط وخطوات تعويض السعة.",guideExEn:"Open the graph panel to see the line and capacitance substitution."},
 theory:{
  sAr:"مؤقت 555 شريحة تاريخية ما تزال في كل مختبر: مقارنان وقلاب يقسمان التغذية أثلاثًا، والمكثف الخارجي يشحن ويفرغ بين الحدين فيولد موجة مربعة مستقرة.",
  sEn:"The 555 timer is a historic chip still in every lab: two comparators and a flip-flop divide the supply in thirds, and the external capacitor charges and discharges between the limits, generating a stable square wave.",
  fx:"f = \\frac{1.44}{(R_1+2R_2)C} = \\frac{0.48}{RC}",
  fpAr:"تردد المذبذب اللا مستقر يساوي 1.44 مقسومًا على حاصل ضرب مجموع R1 و2R2 في السعة، وعند تساوي المقاومتين يصبح 0.48 على RC.",
  fpEn:"Astable frequency equals 1.44 divided by (R1+2R2) times capacitance; with equal resistors it becomes 0.48 over RC.",
  dAr:"السعة مخفية لكل عينة وتستخرجها من الميل، والمقاومة معلنة بالكيلو أوم، والتردد يقرأ لأقرب هرتز.",
  dEn:"Each sample's capacitance is hidden and extracted from the slope; resistance is stated in kilohms and frequency read to the nearest hertz.",
  derAr:"الاشتقاق: زمن الشحن من ثلث التغذية إلى ثلثيها عبر R1+R2 يساوي 0.693 في حاصل الضرب، والتفريغ عبر R2 مثله، ومجموعهما الفترة ومقلوبها التردد.",
  derEn:"Derivation: charging from one third to two thirds of supply through R1+R2 takes 0.693 times that product times C, discharge through R2 likewise; their sum is the period and its reciprocal the frequency.",
  expAr:"مثال محلول: مقاومة 47 kΩ وسعة 10 µF يعطيان ترددًا 0.48 مقسومًا على 0.47 يساوي نحو 1.02 Hz في هذا المثال البطيء، وفي منضدتنا القيم أصغر فالتردد بالكيلوهرتز.",
  expEn:"Worked example: 47 kohm and 10 µF give frequency 0.48 over 0.47, about 1.02 Hz in this slow example; on our bench values are smaller so frequency is in kilohertz range steps.",
  aAr:"افتراضات النموذج: مكثف مثالي بلا تسرب، وحدا مقارنة دقيقان عند الثلث والثلثين، وتغذية ثابتة.",
  aEn:"Model assumptions: an ideal leak-free capacitor, exact comparator thresholds at one third and two thirds, and a constant supply.",
  mAr:"أخطاء شائعة: استعمال صيغة المقاومة الواحدة لتوصيل المقاومتين، ونسيان تحويل الكيلو أوم والميكرو فاراد للوحدات الأساسية.",
  mEn:"Common mistakes: using the single-resistor formula for the two-resistor wiring, and forgetting to convert kilohms and microfarads to base units."},
 quiz:[["بين أي حدين يشحن مكثف 555؟", ["ثلث التغذية وثلثيها", "صفر والتغذية كاملة", "النصف والكامل"], 0, "المقارنان عند الثلث والثلثين."], ["ضاعفت السعة. التردد؟", ["ينخفض للنصف", "يتضاعف", "ثابت"], 0, "التردد مقلوب RC."], ["R تساوي 10 kΩ وC تساوي 10 µF وR1=R2. التردد؟", ["4.8 Hz", "48 Hz", "0.48 Hz"], 0, "0.48 على 0.1 يساوي 4.8."], ["ميل خط f ضد 1/R هو؟", ["0.48/C", "RC", "C/0.48"], 0, "الميل ثابت مقسوم على السعة."], ["وظيفة R2 وحدها في التفريغ؟", ["تحدد زمن التفريغ", "تثبت التغذية", "تعكس الخرج"], 0, "التفريغ عبر R2 فقط."]],
 quizEn:[["Between which limits does the 555 capacitor charge?", ["One third and two thirds of supply", "Zero and full supply", "Half and full"], 0, "Comparators at one third and two thirds."], ["Double the capacitance. Frequency?", ["Halves", "Doubles", "Constant"], 0, "Frequency is reciprocal RC."], ["R 10 kohm, C 10 µF, R1=R2. Frequency?", ["4.8 Hz", "48 Hz", "0.48 Hz"], 0, "0.48 over 0.1 is 4.8."], ["Slope of f against 1/R is?", ["0.48/C", "RC", "C/0.48"], 0, "Slope is the constant over capacitance."], ["R2 alone sets what?", ["Discharge time", "Supply stability", "Output inversion"], 0, "Discharge is through R2 only."]],
 choice:{"q": "مذبذب 555 بمقاومتين متساويتين 22 kΩ وسعة 10 µF. التردد تقريبًا؟", "opts": ["2.18 Hz", "21.8 Hz", "0.218 Hz"], "ans": 0, "ex": "0.48 على حاصل 22000 في 10 أس سالب خمسة يساوي نحو 2.18 Hz."},
 choiceEn:{"q": "555 astable, equal resistors 22 kohm, C 10 µF. Frequency about?", "opts": ["2.18 Hz", "21.8 Hz", "0.218 Hz"], "ans": 0, "ex": "0.48 over 22000 times 1e-5 is about 2.18 Hz."}
});
})();
