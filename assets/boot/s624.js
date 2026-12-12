
"use strict";
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
var WK=window.ORB_WAVE_KIT;
var EXPS=window.__ORB101_EXPS;

/* ================= 107: Counters and flip-flops ================= */
EXPS.push({
 n:107,lab:"كهربية ومغناطيسية",lvl:1,spec:"electronics",bookTag:"Floyd · Digital",
 titleAr:"العدادات والقلابات الرقمية",
 titleEn:"Counters and Flip-Flops",
 goalAr:"تغذّي سلسلة قلابات مخفية نسبة القسمة بإشارة ساعة تضبط ترددها على درجات متباعدة، وتقرأ تردد الخرج على عداد التردد وتكتبه بنفسك. ترسم تردد الخرج مقابل تردد الدخل فيخرج ميل الخط بمقلوب نسبة القسمة، فتعرف كم قلابًا في السلسلة.",
 goalEn:"Feed a flip-flop chain of hidden division ratio with a clock signal whose frequency you step over well-spread values, read the output frequency on the frequency counter and type it yourself. Plot output frequency against input frequency so the slope gives the reciprocal division ratio, telling you how many flip-flops the chain holds.",
 topicsAr:["القلاب يقسم التردد على اثنين","سلاسل القلابات ونسبة القسمة","العداد الثنائي وخرجه","استخراج نسبة قسمة من ميل خط"],
 formula:"f_{out} = \\dfrac{f_{in}}{2^n} \\qquad \\text{slope} = \\dfrac{1}{2^n}",
 settings:[100,200,300,400,600,800,1000,1200],setShort:"fin",fmtX:function(x){return x+" Hz";},
 setTitleAr:"تردد ساعة الدخل",setTitleEn:"Input clock frequency",
 readTitle:"Output frequency",readUnit:"Hz",readMin:0,readMax:1500,res:0.1,scatter:0.003,
 samples:[
  {key:"a",div:2,nameAr:"السلسلة أ",nameEn:"Chain A"},
  {key:"b",div:4,nameAr:"السلسلة ب",nameEn:"Chain B"},
  {key:"c",div:8,nameAr:"السلسلة ج",nameEn:"Chain C"}],
 trueRead:function(sm,x){return x/sm.div;},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"تردد الدخل fin (Hz)",xEn:"Input frequency fin (Hz)",
   yAr:"تردد الخرج fout (Hz)",yEn:"Output frequency fout (Hz)",
   xMin:0,xMax:1300,yMin:0,yMax:650,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : تردد الخرج ضد تردد الدخل",graphIntroEn:" : output frequency against input frequency",
 colsAr:["القياس","الدخل fin (Hz)","الخرج fout (Hz)","النسبة fin/fout","الحالة",""],
 colsEn:["Run","Input fin (Hz)","Output fout (Hz)","Ratio fin/fout","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(1),(r.x/r.read).toFixed(2)];},
 tableAr:"، وتردد الدخل من ضبطك وتردد الخرج من كتابتك أنت، والرسم الخرج ضد الدخل وميله مقلوب نسبة القسمة.",
 tableEn:", the input frequency from your setting and output frequency typed by you, the graph of output against input whose slope is the reciprocal division ratio.",
 gateHintAr:"وزّع ترددات الدخل من 100 إلى 1200 هرتز حتى يثبت ميل الخط بوضوح.",
 gateHintEn:"Spread input frequencies from 100 to 1200 Hz so the line's slope settles clearly.",
 ariaAr:"مساحة عمل العدادات: مولد ساعة يغذّي سلسلة قلابات مخفية نسبة القسمة، وعداد تردد يعرض تردد الخرج، وأوسيلوسكوب يرسم موجتي الدخل والخرج المربعتين. شغّل الطاقة، واضبط تردد الدخل، واقرأ الخرج واكتبه بالكيباد.",
 ariaEn:"The counters workspace: a clock generator feeding a flip-flop chain of hidden division ratio, a frequency counter showing output frequency, and an oscilloscope drawing input and output square waves. Switch the power on, set the input frequency, read the output and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط تردد ساعة الدخل، واقرأ تردد الخرج على العداد واكتبه بالكيباد عند ستة ترددات مختلفة على الأقل، ولاحظ اتساع موجة الخرج على الأوسيلوسكوب.",
 hintEn:"Switch the power on, set the input clock frequency, read the output frequency on the counter and type it on the keypad at six different frequencies at least, watching the output wave widen on the oscilloscope.",
 keypadAr:"اقرأ تردد الخرج على عداد التردد لأقرب 0.1 Hz واكتبه بنفسك؛ يتسجل كما كتبته.",
 keypadEn:"Read the output frequency on the frequency counter to the nearest 0.1 Hz and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   s+=H.box(p,44,96,170,120,"CLOCK GEN","fin = "+st.x+" Hz");
   s+=WK.knob({p:p,cx:129,cy:168,r:30,angle:-120+st.x/1200*240,label:"fin STEP"});
   s+=H.wire(214,156,252,156);
   var boxes="";for(var i=0;i<3;i++){
     boxes+=H.chip(p,262+i*86,118,66,76,"FF");
     if(i<2)boxes+=H.wire(328+i*86,156,348+i*86,156);
   }
   s+=boxes;
   s+='<text x="391" y="222" text-anchor="middle" font-size="12" font-weight="700" fill="#c9d4de">'
     +L(sm.nameAr,sm.nameEn)+" · ÷ ?</text>";
   s+=disp(p,44,286,230,104,"FREQ COUNTER · fout",st.on?st.read.toFixed(1):"— —","Hz · LC 0.1 Hz");
   var div=sm.div;
   s+=H.scope(p,300,262,286,150,"OSCILLOSCOPE · fin / fout",
     st.on?function(t){return Math.sin(t*8*Math.PI)>=0?0.8:-0.8;}:null,"#f0b93e",
     st.on?function(t){return Math.sin(t*8*Math.PI/div)>=0?0.8:-0.8;}:null,"#5ef2c0");
   s+='<text x="443" y="432" text-anchor="middle" font-size="12" font-weight="700" fill="#c9d4de">'
     +(st.on?L("موجة الخرج أوسع من الدخل","output wave wider than input")
       :L("الأوسيلوسكوب صامت","scope silent"))+'</text>';
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"÷N",value:1/fit.slope,unit:"",accepted:sm.div};},
 xrows:function(fit,out,sm){return[
   ["ميل خط تردد الخرج ضد تردد الدخل، وهو مقلوب نسبة القسمة","The slope of output against input frequency, the reciprocal division ratio",
    "slope = "+fit.slope.toFixed(4)],
   ["مقطع الخط، ويقترب من الصفر كما يفرض القسم النقي","The intercept, near zero as pure division demands",
    "intercept = "+fit.inter.toFixed(2)+" Hz"],
   ["التعويض: نسبة القسمة من مقلوب الميل","Substituting: division ratio from the reciprocal slope",
    "N = "+out.value.toFixed(2)+" → ÷"+Math.round(out.value)]];},
 explainAr:function(out,err,sm){return "غذّيت "+sm.nameAr+" بساعة دخل متباعدة الترددات، وقرأت تردد الخرج وكتبته بنفسك عند ستة ترددات مختلفة على الأقل. رسم الخرج ضد الدخل أعطى خطًا من الأصل ميله مقلوب نسبة القسمة، فنسبة القسمة المستخرجة "+out.value.toFixed(2)+" أي ÷"+Math.round(out.value)+" ضد المقبولة ÷"+out.accepted+" بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: كل قلاب في السلسلة يقسم التردد على اثنين، وعدد القلابات هو لوغاريتم نسبة القسمة للأساس اثنين.";},
 explainEn:function(out,err,sm){return "You fed "+sm.nameEn.toLowerCase()+" with a well-spread clock, reading and typing the output frequency yourself at six different frequencies at least. Plotting output against input gave a line through the origin of slope the reciprocal division ratio, so the extracted ratio is "+out.value.toFixed(2)+", that is divide by "+Math.round(out.value)+", against the accepted divide by "+out.accepted+", an error of "+err.toFixed(2)+" percent. The lesson: every flip-flop in the chain halves the frequency, and the flip-flop count is the base-two logarithm of the division ratio.";},
 reportCols:{x:["الدخل fin (Hz)","Input fin (Hz)"],read:["الخرج fout (Hz)","Output fout (Hz)"]},
 instr:{
  aimAr:"استخراج نسبة قسمة سلسلة قلابات مخفية من ميل خط تردد الخرج ضد تردد الدخل.",
  aimEn:"To extract the division ratio of a hidden flip-flop chain from the slope of output against input frequency.",
  ideaAr:"القلاب ذاكرة من بت واحد يبدّل حالته عند كل حافة ساعة، فيحتاج حافتين ليكمل دورة خرج كاملة: يقسم التردد على اثنين بالضبط. سلسلة من n قلابًا تقسم على 2 أس n، وهي في الوقت نفسه عداد ثنائي يعدّ النبضات.",
  ideaEn:"A flip-flop is a one-bit memory toggling at every clock edge, needing two edges to complete one output cycle: it divides frequency by exactly two. A chain of n flip-flops divides by 2 to the n, and is at the same time a binary counter counting pulses.",
  worksAr:"مولد الساعة يضبط تردد الدخل، والسلسلة مخفية نسبة القسمة، وعداد التردد يعرض تردد الخرج لأقرب 0.1 Hz. عند كل تردد دخل تقرأ الخرج وتكتبه بنفسك، والأوسيلوسكوب يرسم الموجتين المربعتين حيًا.",
  worksEn:"The clock generator sets input frequency, the chain division ratio is hidden, and the frequency counter shows output frequency to the nearest 0.1 Hz. At each input frequency you read the output and type it yourself, while the oscilloscope draws both square waves live.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وتردد الدخل من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب الخرج كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, input frequency from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the output as read.",
  stepsAr:["بدّل السلسلة من قائمة العينات في الدوك، وصفوف كل سلسلة محفوظة كما تركتها، وإكمال أي سلسلة واحدة يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يعمل المولد والعداد والأوسيلوسكوب.",
   "اضبط تردد ساعة الدخل من الوسادات أو القائمة، ولاحظ على الأوسيلوسكوب موجة خرج أوسع من موجة الدخل.",
   "اقرأ تردد الخرج على العداد واكتبه بالكيباد، وكرر عند ستة ترددات دخل مختلفة على الأقل موزعة من 100 إلى 1200 هرتز؛ فالتردد المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: الخرج ضد الدخل وخط ميله مقلوب نسبة القسمة، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the chain from the dock sample popover; every chain keeps its own preserved rows, and completing any one chain is enough.",
   "Switch the power on by tapping its switch in the scene until generator, counter and oscilloscope run.",
   "Set the input clock frequency from the pads or the menu, and watch on the oscilloscope an output wave wider than the input wave.",
   "Read the output frequency on the counter and type it on the keypad, repeating at six different input frequencies at least spread from 100 to 1200 Hz; a repeated frequency is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: output against input with a line of slope the reciprocal division ratio, then press the finish button."],
  extractAr:"من أرقامك أنت: خط أفضل مطابقة لخرجك ضد دخلك، ميله مقلوب نسبة القسمة ومقطعه يقترب من الصفر، فنسبة القسمة من مقلوب الميل وتقارن بالمقبولة ونسبة الخطأ والتصحيح من 100، وعدد القلابات لوغاريتم النسبة للأساس اثنين.",
  extractEn:"From your own numbers: the best-fit line of your output against input, its slope the reciprocal division ratio and intercept near zero, so the ratio comes from the reciprocal slope, compared with the accepted value with percentage error and grading out of 100, the flip-flop count being the base-two logarithm of the ratio.",
  watchAr:"أخطاء شائعة: الظن أن قلابًا واحدًا يقسم على عشرة كالعداد العشري، والصحيح أنه يقسم على اثنين وسلسلة أربعة قلابات تعدّ حتى ستة عشر. وخلط تردد الخرج بزمنه الدوري. وتجميع ترددات الدخل متقاربة فلا يثبت الميل.",
  watchEn:"Common mistakes: thinking one flip-flop divides by ten like a decade counter; it divides by two, and four flip-flops count to sixteen. Confusing output frequency with its period. Crowding input frequencies so the slope never settles."},
 prep:{
  methodAr:["شغّل الطاقة واضبط تردد ساعة الدخل.","اقرأ تردد الخرج على العداد واكتبه بالكيباد، ولاحظ اتساع موجة الخرج.","كرر عند ستة ترددات متباعدة وارسم الخرج ضد الدخل واستخرج نسبة القسمة من مقلوب الميل."],
  methodEn:["Switch the power on and set the input clock frequency.","Read the output frequency on the counter and type it on the keypad, watching the output wave widen.","Repeat at six spread frequencies, plot output against input and extract the division ratio from the reciprocal slope."],
  objAr:["فهم القلاب كذاكرة بت واحد ومقسم تردد.","ربط نسبة القسمة بعدد القلابات.","استخراج نسبة قسمة من ميل خط."],
  objEn:["Understand the flip-flop as one-bit memory and frequency divider.","Link division ratio to flip-flop count.","Extract a division ratio from a line's slope."],
  princAr:"كل قلاب يبدّل حالته عند كل حافة ساعة فيقسم التردد على اثنين، وسلسلة n قلابًا تقسم على 2 أس n، فرسم الخرج ضد الدخل خط ميله مقلوب نسبة القسمة.",
  princEn:"Every flip-flop toggles at each clock edge, halving frequency, and a chain of n flip-flops divides by 2 to the n, so output against input is a line of slope the reciprocal division ratio.",
  predQAr:"سلسلة من ثلاثة قلابات، تردد خرجها بالنسبة لدخلها؟",
  predQEn:"A chain of three flip-flops gives output frequency relative to input of?",
  predOptsAr:["الثالث","الثمن","النصف"],
  predOptsEn:["One third","One eighth","One half"],
  predVerdAr:["توقعك: الثالث. القسمة ضرب متكرر في النصف لا جمع: ثلاثة قلابات تقسم على 2×2×2.",
   "توقعك: الثمن، وهو الصواب: كل قلاب ينصّف، فثلاثة تنصيفات متتالية تعطي الثمن.",
   "توقعك: النصف. النصف شأن قلاب واحد؛ كل قلاب إضافي ينصّف من جديد."],
  predVerdEn:["Your prediction: one third. Division is repeated halving, not addition: three flip-flops divide by 2×2×2.",
   "Your prediction: one eighth, and that is right: each flip-flop halves, so three successive halvings give an eighth.",
   "Your prediction: one half. Half belongs to one flip-flop; each extra flip-flop halves again."],
  guideAr:"هدفك نسبة قسمة السلسلة من مقلوب ميل رسم تردد الخرج ضد تردد الدخل، وعدد القلابات لوغاريتمها للأساس اثنين.",
  guideEn:"Your goal is the chain division ratio from the reciprocal slope of output against input frequency, the flip-flop count its base-two logarithm.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض لنسبة القسمة.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for the division ratio."},
 theory:{
  sAr:"القلاب أول ذاكرة في الإلكترونيات الرقمية: بت واحد يحتفظ بحالته ويبدّلها عند كل حافة ساعة إذا وُصّل خرجه المنفي إلى دخله. التبديل المنتظم يعني أن دورة خرج كاملة تحتاج حافتي دخل، فيقسم القلاب التردد على اثنين بالضبط، وسلسلة من n قلابًا تقسم على 2 أس n وتعدّ في الوقت نفسه النبضات عدًا ثنائيًا من صفر إلى 2 أس n ناقص واحد. هكذا تُبنى العدادات ومقسمات الساعة في كل شريحة. في هذه التجربة تستخرج نسبة قسمة سلسلة مخفية من ميل خط الخرج ضد الدخل.",
  sEn:"The flip-flop is the first memory in digital electronics: one bit holding its state and toggling at every clock edge when its negated output feeds its input. Regular toggling means one full output cycle needs two input edges, so the flip-flop divides frequency by exactly two, and a chain of n flip-flops divides by 2 to the n while counting pulses in binary from zero to 2 to the n minus one. So are counters and clock dividers built in every chip. In this experiment you extract a hidden chain's division ratio from the slope of output against input.",
  fx:"f_{out} = \\dfrac{f_{in}}{2^n} \\qquad T_{out} = 2^n\\,T_{in}",
  fpAr:"تردد الخرج تردد الدخل مقسومًا على اثنين أس عدد القلابات، وزمنه الدوري مضروبًا في النسبة نفسها",
  fpEn:"Output frequency is input frequency divided by two to the flip-flop count, and its period multiplied by the same ratio",
  dAr:"تردد الدخل بالهرتز من مولد الساعة، وتردد الخرج يُقرأ على عداد التردد لأقرب 0.1 Hz. نسبة القسمة عدد بلا وحدة وهي قوة للاثنين دائمًا في سلسلة قلابات نقية. سلاسل العينات الثلاث نسبتها مخفية حتى الاستخراج، وإكمال أي سلسلة واحدة يحقق الهدف.",
  dEn:"Input frequency is in hertz from the clock generator; output frequency is read on the frequency counter to the nearest 0.1 Hz. Division ratio is dimensionless and always a power of two in a pure flip-flop chain. The three sample chains hide their ratio until extraction, and completing any one chain meets the goal.",
  derAr:"اشتقاق القسمة: قلاب موصّل خرجه المنفي إلى دخله يبدّل حالته عند كل حافة صاعدة، فتتابع خرجه 0,1,0,1 مع الحافات، ودورة خرجه الكاملة حافتان، فتردده نصف تردد الدخل بالضبط لا تقريبًا، لأن العدّ رقمي لا تناظري. القلاب الثاني يبدّل عند حافات خرج الأول فينصّف من جديد، وبالتكرار n مرة تكون النسبة 2 أس n. حالات السلسلة مجتمعة هي العدد الثنائي للنبضات المعدودة، فالعداد والمقسم وجهان لدائرة واحدة.",
  derEn:"Deriving division: a flip-flop with negated output fed to its input toggles at every rising edge, its output sequence running 0,1,0,1 with the edges, one full output cycle spanning two edges, so its frequency is exactly half the input, not approximately, because counting is digital, not analogue. The second flip-flop toggles on edges of the first's output, halving again, and repeating n times gives ratio 2 to the n. The chain's combined states are the binary count of pulses counted, so counter and divider are two faces of one circuit.",
  expAr:"مثال محلول خطوة بخطوة: سلسلة قسمة على أربعة بدخل 800 Hz تعطي خرجًا 200 Hz، وبدخل 1200 Hz تعطي 300 Hz. الميل بين النقطتين (300−200)/(1200−800) = 0.25 ومقلوبه 4 وهي نسبة القسمة، وعدد القلابات لوغاريتم 4 للأساس اثنين يساوي قلابين. لو كانت القسمة على ثمانية لكان خرج 800 Hz هو 100 Hz فقط وموجته على الأوسيلوسكوب أعرض بثماني مرات من موجة الدخل.",
  expEn:"Worked example, step by step: a divide-by-four chain with 800 Hz input gives 200 Hz output, and with 1200 Hz input gives 300 Hz. The slope between points is (300−200)/(1200−800) = 0.25, its reciprocal 4 the division ratio, and flip-flop count the base-two logarithm of 4, two flip-flops. Were division by eight, 800 Hz input would give only 100 Hz output, its oscilloscope wave eight times wider than the input wave.",
  aAr:"افتراضات النموذج وحدوده: ساعة نظيفة الحواف، وقلابات تبدّل بلا تأخير يظهر عند هذه الترددات، وعداد تردد بوابة قياسه كافية للدقة المعلنة. عند ترددات عالية جدًا يقترب زمن انتشار القلاب من زمن الدورة فتضيع حافات وتنهار القسمة النقية. العدادات العشرية تضيف منطق إعادة ضبط يقصّ العدّ عند عشرة بدل قوة الاثنين.",
  aEn:"Assumptions and limits: a clean-edged clock, flip-flops toggling with no delay showing at these frequencies, and a frequency counter whose gate time suffices for the stated resolution. At very high frequencies flip-flop propagation time approaches the period, edges are lost and pure division collapses. Decade counters add reset logic truncating the count at ten instead of a power of two.",
  mAr:"أخطاء شائعة: الظن أن كل قلاب يقسم على عشرة. وخلط نسبة القسمة بعدد القلابات نفسه. وقراءة الزمن الدوري مكان التردد. وتجميع ترددات الدخل متقاربة فلا يثبت الميل.",
  mEn:"Common mistakes: thinking every flip-flop divides by ten. Confusing division ratio with flip-flop count itself. Reading period in place of frequency. Crowding input frequencies so the slope never settles."},
 quiz:[
  ["سلسلة قسمة على ثمانية دخلها 1200 Hz، خرجها؟",["150 Hz","400 Hz","9600 Hz"],0,"الخرج = 1200/8 = 150 Hz."],
  ["كم قلابًا في سلسلة قسمة على ستة عشر؟",["16","4","8"],1,"2 أس 4 يساوي 16، فالقلابات أربعة."],
  ["ليه قسمة القلاب دقيقة تمامًا لا تقريبية؟",["لأن مقاوماته دقيقة","لأنها عدّ رقمي للحافات لا قياس تناظري","لأن الساعة ثابتة"],1,"الخرج يبدّل عند كل حافة عدًا، فالنسبة عدد صحيح مضبوط بالبناء."]],
 quizEn:[
  ["A divide-by-eight chain with 1200 Hz input gives output?",["150 Hz","400 Hz","9600 Hz"],0,"Output = 1200/8 = 150 Hz."],
  ["How many flip-flops in a divide-by-sixteen chain?",["16","4","8"],1,"2 to the 4 is 16, so four flip-flops."],
  ["Why is flip-flop division exact, not approximate?",["Its resistors are precise","It is digital edge counting, not analogue measurement","The clock is stable"],1,"Output toggles at every edge by count, so the ratio is an exact integer by construction."]],
 choice:{q:"سلسلة قلابات خرجها 100 Hz ودخلها 800 Hz. نسبة قسمتها؟",opts:["8","7","800"],ans:0,
  ex:"نسبة القسمة = الدخل على الخرج = 800/100 = 8، أي ثلاثة قلابات."},
 choiceEn:{q:"A flip-flop chain has output 100 Hz and input 800 Hz. Its division ratio is?",opts:["8","7","800"],ans:0,
  ex:"Division ratio = input over output = 800/100 = 8, three flip-flops."}
});

/* ================= 108: Stepper motor and position control ================= */
EXPS.push({
 n:108,lab:"أساسيات إضافية",lvl:1,spec:"electronics",bookTag:"Arduino · Robotics",
 titleAr:"محرك خطوي وتحكم بالموضع",
 titleEn:"Stepper Motor and Position Control",
 goalAr:"تأمر محركًا خطويًا مخفي زاوية الخطوة بعدد نبضات تضبطه على درجات متباعدة، وتقرأ زاوية عموده على منقلة مدرجة وتكتبها بنفسك. ترسم الزاوية مقابل عدد النبضات فيخرج ميل الخط بزاوية الخطوة الواحدة، وهي بصمة المحرك التي يُبنى عليها كل تحكم بالموضع.",
 goalEn:"Command a stepper motor of hidden step angle with a pulse count you step over well-spread values, read its shaft angle on a graduated protractor and type it yourself. Plot angle against pulse count so the slope gives the single step angle, the motor fingerprint on which all position control is built.",
 topicsAr:["زاوية خطوة المحرك الخطوي","التحكم بالموضع بعدّ النبضات","الخطوات لكل دورة كاملة","استخراج زاوية خطوة من ميل خط"],
 formula:"\\theta = N\\,\\theta_{step} \\qquad \\text{steps/rev} = \\dfrac{360^\\circ}{\\theta_{step}}",
 settings:[10,20,30,40,50,60,70,80,90],setShort:"N",fmtX:function(x){return x+" pulses";},
 setTitleAr:"عدد نبضات الأمر",setTitleEn:"Commanded pulse count",
 readTitle:"Shaft angle",readUnit:"°",readMin:0,readMax:360,res:0.5,scatterAbs:0.4,
 samples:[
  {key:"a",step:1.8,nameAr:"المحرك أ",nameEn:"Motor A"},
  {key:"b",step:0.9,nameAr:"المحرك ب",nameEn:"Motor B"},
  {key:"c",step:3.6,nameAr:"المحرك ج",nameEn:"Motor C"}],
 trueRead:function(sm,x){return sm.step*x;},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"عدد النبضات N",xEn:"Pulse count N",
   yAr:"زاوية العمود θ (°)",yEn:"Shaft angle theta (degrees)",
   xMin:0,xMax:100,yMin:0,yMax:340,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : زاوية العمود ضد عدد النبضات",graphIntroEn:" : shaft angle against pulse count",
 colsAr:["القياس","النبضات N","الزاوية θ (°)","الزاوية لكل نبضة","الحالة",""],
 colsEn:["Run","Pulses N","Angle theta (degrees)","Angle per pulse","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(1),(r.read/r.x).toFixed(2)];},
 tableAr:"، وعدد النبضات من أمرك والزاوية من كتابتك أنت كما قرأتها على المنقلة، والرسم الزاوية ضد النبضات وميله زاوية الخطوة.",
 tableEn:", the pulse count from your command and the angle typed by you as read on the protractor, the graph of angle against pulses whose slope is the step angle.",
 gateHintAr:"وزّع أعداد النبضات من 10 إلى 90 حتى تتسع الزاوية ويظهر ميل الخط بوضوح.",
 gateHintEn:"Spread pulse counts from 10 to 90 so the angle widens and the line's slope shows clearly.",
 ariaAr:"مساحة عمل المحرك الخطوي: محرك مخفي زاوية الخطوة عموده يحمل مؤشرًا على منقلة مدرجة بالدرجات، ولوحة تحكم تأمر بعدد النبضات. شغّل الطاقة، واضبط عدد النبضات، واقرأ الزاوية على المنقلة واكتبها بالكيباد.",
 ariaEn:"The stepper workspace: a motor of hidden step angle whose shaft carries a pointer over a protractor graduated in degrees, and a controller commanding the pulse count. Switch the power on, set the pulse count, read the angle on the protractor and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط عدد نبضات الأمر، واقرأ زاوية المؤشر على المنقلة واكتبها بالكيباد عند ستة أعداد نبضات مختلفة على الأقل.",
 hintEn:"Switch the power on, set the commanded pulse count, read the pointer angle on the protractor and type it on the keypad at six different pulse counts at least.",
 keypadAr:"اقرأ زاوية المؤشر على المنقلة المدرجة لأقرب 0.5 درجة واكتبها بنفسك؛ تتسجل كما كتبتها.",
 keypadEn:"Read the pointer angle on the graduated protractor to the nearest 0.5 degree and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var cx=360,cy=230,R=150;
   var ang=st.on?(st.read||0):0;
   var ticks="";
   for(var d=0;d<360;d+=10){
     var t=(d-90)*Math.PI/180,big=d%30===0;
     ticks+='<line x1="'+(cx+Math.cos(t)*(R-(big?20:11))).toFixed(1)+'" y1="'+(cy+Math.sin(t)*(R-(big?20:11))).toFixed(1)
       +'" x2="'+(cx+Math.cos(t)*R).toFixed(1)+'" y2="'+(cy+Math.sin(t)*R).toFixed(1)
       +'" stroke="#9fb0bd" stroke-width="'+(big?2.4:1.2)+'"/>';
     if(big)ticks+='<text x="'+(cx+Math.cos(t)*(R-36)).toFixed(1)+'" y="'+(cy+Math.sin(t)*(R-36)+4).toFixed(1)
       +'" text-anchor="middle" font-size="12" font-weight="700" fill="#c9d4de">'+d+'</text>';
   }
   var pt=(ang-90)*Math.PI/180;
   var s="";
   s+=H.box(p,44,96,170,120,"CONTROLLER","N = "+st.x+" pulses");
   s+=WK.knob({p:p,cx:129,cy:168,r:30,angle:-120+st.x/90*240,label:"PULSES"});
   s+='<g><circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.6"/>'+ticks
     +'<circle cx="'+cx+'" cy="'+cy+'" r="58" fill="url(#'+p+'-alu)" stroke="#10141a" stroke-width="1.4"/>'
     +'<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+Math.cos(pt)*(R-24)).toFixed(1)+'" y2="'+(cy+Math.sin(pt)*(R-24)).toFixed(1)
     +'" stroke="#e0655a" stroke-width="5" stroke-linecap="round"/>'
     +'<circle cx="'+cx+'" cy="'+cy+'" r="10" fill="#39414a" stroke="#0b0e11"/>'
     +'<text x="'+cx+'" y="'+(cy+86)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#e8eef4">'
     +L(sm.nameAr,sm.nameEn)+" · θstep = ?</text></g>";
   s+='<text x="360" y="432" text-anchor="middle" font-size="13" font-weight="700" fill="#c9d4de">'
     +(st.on?("N = "+st.x+" · θ = "+ang.toFixed(1)+"°")
       :L("المنصة مطفأة: المؤشر عند الصفر","bench off: pointer at zero"))+'</text>';
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"θstep",value:fit.slope,unit:"°",accepted:sm.step};},
 xrows:function(fit,out,sm){return[
   ["ميل خط الزاوية ضد عدد النبضات، وهو زاوية الخطوة الواحدة","The slope of angle against pulse count, the single step angle",
    "slope = "+fit.slope.toFixed(3)+" °/pulse"],
   ["مقطع الخط، ويقترب من الصفر كما يفرض عدّ النبضات من الصفر","The intercept, near zero as counting pulses from zero demands",
    "intercept = "+fit.inter.toFixed(2)+"°"],
   ["التعويض: خطوات الدورة الكاملة من زاوية الخطوة","Substituting: steps per full revolution from the step angle",
    "360/θstep = "+(360/out.value).toFixed(0)+" steps/rev"]];},
 explainAr:function(out,err,sm){return "أمرت "+sm.nameAr+" بأعداد نبضات متباعدة، وقرأت زاوية عموده على المنقلة وكتبتها بنفسك عند ستة أعداد مختلفة على الأقل. رسم الزاوية ضد النبضات أعطى خطًا من الأصل ميله زاوية الخطوة "+out.value.toFixed(2)+" درجة ضد المقبولة "+out.accepted+" درجة بنسبة خطأ "+err.toFixed(2)+" بالمئة، أي "+Math.round(360/out.value)+" خطوة في الدورة الكاملة. الدرس: المحرك الخطوي يحوّل عدّ النبضات إلى موضع مضبوط بلا حساس، ما دامت الخطوات لا تُفوّت تحت الحمل.";},
 explainEn:function(out,err,sm){return "You commanded "+sm.nameEn.toLowerCase()+" with well-spread pulse counts, reading its shaft angle on the protractor and typing it yourself at six different counts at least. Plotting angle against pulses gave a line through the origin of slope the step angle "+out.value.toFixed(2)+" degrees against the accepted "+out.accepted+" degrees, an error of "+err.toFixed(2)+" percent, that is "+Math.round(360/out.value)+" steps per full revolution. The lesson: the stepper turns pulse counting into precise position without a sensor, while steps are not missed under load.";},
 reportCols:{x:["النبضات N","Pulses N"],read:["الزاوية θ (°)","Angle theta (degrees)"]},
 instr:{
  aimAr:"استخراج زاوية خطوة محرك خطوي مخفية من ميل خط زاوية العمود ضد عدد نبضات الأمر.",
  aimEn:"To extract the hidden step angle of a stepper motor from the slope of shaft angle against commanded pulse count.",
  ideaAr:"المحرك الخطوي لا يدور بحرية كمحرك التيار المستمر، بل يقفز بعموده خطوة زاوية ثابتة عند كل نبضة أمر، ويقف ممسكًا بموضعه بين النبضات. لذلك الموضع عدّ نبضات مضروب في زاوية الخطوة، والتحكم بالموضع حساب مفتوح الحلقة بلا حساس ما دامت الخطوات لا تُفوّت.",
  ideaEn:"A stepper motor does not spin freely like a DC motor; it jumps its shaft by a fixed angular step at every command pulse and holds position between pulses. Position is therefore pulse count times step angle, and position control is open-loop arithmetic without a sensor while steps are not missed.",
  worksAr:"لوحة التحكم تأمر بعدد النبضات، والمحرك مخفي زاوية الخطوة، ومؤشر عموده يقف على منقلة مدرجة بالدرجات. عند كل عدد نبضات تقرأ الزاوية لأقرب 0.5 درجة وتكتبها بنفسك.",
  worksEn:"The controller commands the pulse count, the motor step angle is hidden, and its shaft pointer stands over a protractor graduated in degrees. At each pulse count you read the angle to the nearest 0.5 degree and type it yourself.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وعدد النبضات من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب الزاوية كما قرأتها.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, pulse count from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the angle as read.",
  stepsAr:["بدّل المحرك من قائمة العينات في الدوك، وصفوف كل محرك محفوظة كما تركتها، وإكمال أي محرك واحد يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يستجيب المحرك لأوامر النبضات.",
   "اضبط عدد نبضات الأمر من الوسادات أو القائمة، ولاحظ وقوف المؤشر عند زاوية جديدة على المنقلة.",
   "اقرأ زاوية المؤشر واكتبها بالكيباد، وكرر عند ستة أعداد نبضات مختلفة على الأقل موزعة من 10 إلى 90؛ فالعدد المكرر مستبعد وسببه مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: الزاوية ضد النبضات وخط ميله زاوية الخطوة، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the motor from the dock sample popover; every motor keeps its own preserved rows, and completing any one motor is enough.",
   "Switch the power on by tapping its switch in the scene until the motor answers pulse commands.",
   "Set the commanded pulse count from the pads or the menu, and watch the pointer stand at a new angle on the protractor.",
   "Read the pointer angle and type it on the keypad, repeating at six different pulse counts at least spread from 10 to 90; a repeated count is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: angle against pulses with a line of slope the step angle, then press the finish button."],
  extractAr:"من أرقامك أنت: خط أفضل مطابقة لزاويتك ضد أعداد نبضاتك، ميله زاوية الخطوة الواحدة ومقطعه يقترب من الصفر، وخطوات الدورة الكاملة 360 على زاوية الخطوة، وتقارن بالمقبولة ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the best-fit line of your angle against pulse counts, its slope the single step angle and intercept near zero, steps per revolution 360 over step angle, compared with the accepted value with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: الظن أن سرعة النبضات تغير زاوية الخطوة، وهي تغير سرعة الدوران لا مقدار الخطوة. ونسيان أن الخطوات قد تُفوّت تحت حمل ثقيل أو تسارع مفاجئ فيضيع الموضع بلا علم المتحكم. وقراءة الزاوية من اتجاه المؤشر المعاكس. وتجميع أعداد النبضات متقاربة فلا يثبت الميل.",
  watchEn:"Common mistakes: thinking pulse rate changes step angle; it changes rotation speed, not step size. Forgetting steps can be missed under heavy load or sudden acceleration, losing position unknown to the controller. Reading the angle from the pointer's opposite direction. Crowding pulse counts so the slope never settles."},
 prep:{
  methodAr:["شغّل الطاقة واضبط عدد نبضات الأمر.","اقرأ زاوية المؤشر على المنقلة واكتبها بالكيباد.","كرر عند ستة أعداد متباعدة وارسم الزاوية ضد النبضات واستخرج زاوية الخطوة من الميل."],
  methodEn:["Switch the power on and set the commanded pulse count.","Read the pointer angle on the protractor and type it on the keypad.","Repeat at six spread counts, plot angle against pulses and extract the step angle from the slope."],
  objAr:["فهم زاوية الخطوة وخطوات الدورة الكاملة.","التحكم بالموضع بعدّ النبضات بلا حساس.","استخراج زاوية خطوة من ميل خط."],
  objEn:["Understand step angle and steps per revolution.","Control position by pulse counting without a sensor.","Extract a step angle from a line's slope."],
  princAr:"زاوية عمود المحرك الخطوي تساوي عدد النبضات في زاوية الخطوة الثابتة، فرسم الزاوية ضد النبضات خط من الأصل ميله زاوية الخطوة.",
  princEn:"Stepper shaft angle equals pulse count times the fixed step angle, so angle against pulses is a line through the origin of slope the step angle.",
  predQAr:"محرك خطوي زاوية خطوته 1.8 درجة، كم خطوة في الدورة الكاملة؟",
  predQEn:"A stepper motor of step angle 1.8 degrees takes how many steps per full revolution?",
  predOptsAr:["180 خطوة","200 خطوة","360 خطوة"],
  predOptsEn:["180 steps","200 steps","360 steps"],
  predVerdAr:["توقعك: 180. خطوات الدورة 360 مقسومة على زاوية الخطوة لا نصفها.",
   "توقعك: 200، وهو الصواب: 360/1.8 = 200 خطوة، وهي بصمة المحرك الأشهر في الطابعات والروبوتات.",
   "توقعك: 360. هذا شأن خطوة بدرجة واحدة؛ خطوة 1.8 درجة تحتاج مئتي خطوة فقط."],
  predVerdEn:["Your prediction: 180. Steps per revolution is 360 divided by step angle, not half of it.",
   "Your prediction: 200, and that is right: 360/1.8 = 200 steps, the fingerprint of the commonest printer and robot motor.",
   "Your prediction: 360. That belongs to a one-degree step; a 1.8-degree step needs only two hundred steps."],
  guideAr:"هدفك زاوية خطوة المحرك من ميل رسم زاوية العمود ضد عدد النبضات، وخطوات الدورة 360 عليها.",
  guideEn:"Your goal is the motor step angle from the slope of shaft angle against pulse count, steps per revolution being 360 over it.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض لزاوية الخطوة وخطوات الدورة.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for step angle and steps per revolution."},
 theory:{
  sAr:"المحرك الخطوي محرك موضع لا محرك سرعة: ملفاته تُغذّى بنبضات مرتبة فيقفز عموده خطوة زاوية ثابتة عند كل نبضة ويقف ممسكًا بموضعه بعزم إمساك بين النبضات. لذلك يعرف المتحكم موضع العمود بعدّ النبضات وحده بلا حساس ولا تغذية راجعة، وهو سر انتشار المحرك في الطابعات ثلاثية الأبعاد وآلات CNC والروبوتات. زاوية الخطوة بصمة المحرك: 1.8 درجة تعني 200 خطوة في الدورة، وهي الأشهر. في هذه التجربة تستخرج زاوية خطوة مخفية من ميل خط الزاوية ضد النبضات.",
  sEn:"The stepper motor is a position motor, not a speed motor: its coils are fed ordered pulses and its shaft jumps a fixed angular step at each pulse, holding position with holding torque between pulses. The controller therefore knows shaft position by pulse counting alone, without sensor or feedback, the secret of the motor's spread through 3D printers, CNC machines and robots. Step angle is the motor fingerprint: 1.8 degrees means 200 steps per revolution, the commonest. In this experiment you extract a hidden step angle from the slope of angle against pulses.",
  fx:"\\theta = N\\,\\theta_{step} \\qquad \\text{steps/rev} = \\dfrac{360^\\circ}{\\theta_{step}}",
  fpAr:"زاوية العمود عدد النبضات في زاوية الخطوة، وخطوات الدورة الكاملة 360 درجة على زاوية الخطوة",
  fpEn:"Shaft angle is pulse count times step angle, and steps per full revolution is 360 degrees over step angle",
  dAr:"عدد النبضات أمر معلن من لوحة التحكم، وزاوية العمود تُقرأ على منقلة مدرجة لأقرب 0.5 درجة. زاوية الخطوة بالدرجة لكل نبضة، وخطوات الدورة عدد صحيح يميز المحرك. محركات العينات الثلاثة زاويتها مخفية حتى الاستخراج، وإكمال أي محرك واحد يحقق الهدف.",
  dEn:"Pulse count is a stated command from the controller; shaft angle is read on a graduated protractor to the nearest 0.5 degree. Step angle is degrees per pulse, and steps per revolution an integer distinguishing the motor. The three sample motors hide their angle until extraction, and completing any one motor meets the goal.",
  derAr:"اشتقاق الخط: كل نبضة تضيف زاوية الخطوة الثابتة نفسها إلى موضع العمود، فبعد N نبضة الزاوية N في زاوية الخطوة، علاقة خطية من الأصل ميلها زاوية الخطوة. ثبات الخطوة يأتي من هندسة أسنان الدوار والملفات: كل ترتيب تيارات يشد الدوار إلى موضع توازن مغناطيسي جديد يبعد خطوة واحدة. سرعة النبضات تحدد سرعة الدوران لا مقدار الخطوة، حتى حد يبدأ عنده تفويت الخطوات.",
  derEn:"Deriving the line: every pulse adds the same fixed step angle to shaft position, so after N pulses the angle is N times step angle, a linear relation through the origin of slope the step angle. Step constancy comes from rotor tooth and coil geometry: each current arrangement pulls the rotor to a new magnetic equilibrium one step away. Pulse rate sets rotation speed, not step size, up to a limit where steps begin to be missed.",
  expAr:"مثال محلول خطوة بخطوة: محرك خطوته 1.8 درجة. عشر نبضات تديره 18 درجة، وخمسون نبضة 90 درجة ربع دورة، ومئتا نبضة دورة كاملة 360 درجة. الميل بين نقطتي 10 و50 نبضة: (90−18)/(50−10) = 72/40 = 1.8 درجة لكل نبضة. لو أردت تدوير ذراع روبوت 45 درجة بهذا المحرك لأمرت بخمس وعشرين نبضة بالضبط، بلا أي حساس موضع.",
  expEn:"Worked example, step by step: a motor of 1.8-degree step. Ten pulses turn it 18 degrees, fifty pulses 90 degrees a quarter revolution, and two hundred pulses a full 360-degree revolution. The slope between 10 and 50 pulses is (90−18)/(50−10) = 72/40 = 1.8 degrees per pulse. To turn a robot arm 45 degrees with this motor you would command exactly twenty-five pulses, with no position sensor at all.",
  aAr:"افتراضات النموذج وحدوده: حمل خفيف لا يفوّت خطوات، وتسارع نبضات تدريجي، وتيار ملفات كافٍ لعزم الإمساك. تحت حمل ثقيل أو بدء مفاجئ بسرعة عالية تُفوّت خطوات فيضيع الموضع الحقيقي عن المعدود بلا علم المتحكم، وهو ثمن الحلقة المفتوحة. الخطوات الدقيقة بتقسيم التيار تنعّم الحركة لكنها لا تضيف دقة موضع حقيقية تحت الحمل.",
  aEn:"Assumptions and limits: light load missing no steps, gradual pulse acceleration, and coil current sufficient for holding torque. Under heavy load or sudden high-speed start, steps are missed and true position drifts from counted position unknown to the controller, the price of open loop. Microstepping by current division smooths motion but adds no true position accuracy under load.",
  mAr:"أخطاء شائعة: الظن أن سرعة النبضات تغير زاوية الخطوة. ونسيان تفويت الخطوات تحت الحمل. وقراءة الزاوية من الطرف المعاكس للمؤشر. والخلط بين خطوات الدورة وزاوية الخطوة فهما مقلوبان بمعامل 360.",
  mEn:"Common mistakes: thinking pulse rate changes step angle. Forgetting missed steps under load. Reading angle from the pointer's opposite end. Confusing steps per revolution with step angle; they are reciprocals up to the factor 360."},
 quiz:[
  ["محرك خطوته 0.9 درجة، زاوية عموده بعد 50 نبضة؟",["45 درجة","90 درجة","0.9 درجة"],0,"الزاوية = 50×0.9 = 45 درجة."],
  ["كم خطوة في دورة محرك خطوته 3.6 درجة؟",["100","200","36"],0,"خطوات الدورة = 360/3.6 = 100 خطوة."],
  ["ليه قد يضيع موضع المحرك الخطوي دون علم المتحكم؟",["لأن النبضات تتوقف","لأن خطوات تُفوّت تحت حمل ثقيل ولا حساس يبلغ عنها","لأن المنقلة تنزلق"],1,"الحلقة المفتوحة تعدّ النبضات لا الموضع الحقيقي، فتفويت خطوة يضيع الحساب."]],
 quizEn:[
  ["A motor of 0.9-degree step: shaft angle after 50 pulses?",["45 degrees","90 degrees","0.9 degrees"],0,"Angle = 50×0.9 = 45 degrees."],
  ["Steps per revolution of a 3.6-degree step motor?",["100","200","36"],0,"Steps per revolution = 360/3.6 = 100 steps."],
  ["Why can stepper position be lost unknown to the controller?",["Pulses stop","Steps are missed under heavy load and no sensor reports them","The protractor slips"],1,"Open loop counts pulses, not true position, so a missed step loses the account."]],
 choice:{q:"محرك خطوي دار 162 درجة بعد 90 نبضة. زاوية خطوته؟",opts:["1.8 درجة","0.9 درجة","3.6 درجة"],ans:0,
  ex:"زاوية الخطوة = الزاوية على النبضات = 162/90 = 1.8 درجة."},
 choiceEn:{q:"A stepper turned 162 degrees after 90 pulses. Its step angle is?",opts:["1.8 degrees","0.9 degrees","3.6 degrees"],ans:0,
  ex:"Step angle = angle over pulses = 162/90 = 1.8 degrees."}
});

/* ================= 109: Ultrasonic obstacle-avoidance robot ================= */
EXPS.push({
 n:109,lab:"أساسيات إضافية",lvl:1,spec:"electronics",bookTag:"Arduino · Robotics",
 titleAr:"روبوت تجنب عوائق بالموجات فوق الصوتية",
 titleEn:"Ultrasonic Obstacle-Avoidance Robot",
 goalAr:"تضع عائقًا أمام روبوت على مسافات معلنة متباعدة على مسطرة المنصة، فيرسل حساسه نبضة فوق صوتية ويعرض زمن رجوع صداها، وتقرأ الزمن وتكتبه بنفسك. ترسم زمن الصدى مقابل المسافة فيخرج ميل الخط بسرعة الصوت في هواء المنصة، وهي المعايرة التي يقيس بها الروبوت مسافاته.",
 goalEn:"Place an obstacle before a robot at well-spread stated distances on the bench ruler; its sensor sends an ultrasonic pulse and shows the echo return time, which you read and type yourself. Plot echo time against distance so the slope gives the speed of sound in the bench air, the calibration by which the robot measures its distances.",
 topicsAr:["زمن الصدى وقياس المسافة","سرعة الصوت واعتمادها على الحرارة","حساس HC-SR04 ومبدأ عمله","استخراج سرعة صوت من ميل خط"],
 formula:"t_{echo} = \\dfrac{2d}{v} \\qquad d = \\dfrac{v\\,t_{echo}}{2}",
 settings:[20,40,60,80,100,130,160,200],setShort:"d",fmtX:function(x){return x+" cm";},
 setTitleAr:"مسافة العائق المعلنة على المسطرة",setTitleEn:"Stated obstacle distance on the ruler",
 readTitle:"Echo time",readUnit:"µs",readMin:0,readMax:20000,res:1,scatter:0.003,
 samples:[
  {key:"a",temp:20,nameAr:"هواء 20°م",nameEn:"Air at 20°C"},
  {key:"b",temp:30,nameAr:"هواء 30°م",nameEn:"Air at 30°C"},
  {key:"c",temp:10,nameAr:"هواء 10°م",nameEn:"Air at 10°C"}],
 trueRead:function(sm,x){var v=331.3+0.606*sm.temp;
   return 2*(x/100)/v*1e6;},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"مسافة العائق d (cm)",xEn:"Obstacle distance d (cm)",
   yAr:"زمن الصدى t (µs)",yEn:"Echo time t (µs)",
   xMin:0,xMax:220,yMin:0,yMax:13000,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : زمن الصدى ضد مسافة العائق",graphIntroEn:" : echo time against obstacle distance",
 colsAr:["القياس","المسافة d (cm)","زمن الصدى t (µs)","سرعة ظاهرة (m/s)","الحالة",""],
 colsEn:["Run","Distance d (cm)","Echo time t (µs)","Apparent speed (m/s)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,Math.round(r.read),(20000*r.x/r.read).toFixed(0)];},
 tableAr:"، ومسافة العائق معلنة على مسطرة المنصة وزمن الصدى من كتابتك أنت، والرسم زمن الصدى ضد المسافة وميله ضعف مقلوب سرعة الصوت.",
 tableEn:", the obstacle distance stated on the bench ruler and echo time typed by you, the graph of echo time against distance whose slope is twice the reciprocal speed of sound.",
 gateHintAr:"وزّع المسافات من 20 إلى 200 سم حتى يتسع مدى زمن الصدى ويظهر ميل الخط بوضوح.",
 gateHintEn:"Spread distances from 20 to 200 cm so the echo-time range widens and the line's slope shows clearly.",
 ariaAr:"مساحة عمل الروبوت: روبوت بعجلات وحساس فوق صوتي بعينين، وعائق على مسطرة مدرجة أمام الروبوت، وشاشة تعرض زمن الصدى. شغّل الطاقة، واضبط مسافة العائق، واقرأ زمن الصدى واكتبه بالكيباد.",
 ariaEn:"The robot workspace: a wheeled robot with a two-eyed ultrasonic sensor, an obstacle on a graduated ruler before it, and a display showing echo time. Switch the power on, set the obstacle distance, read the echo time and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط مسافة العائق المعلنة على المسطرة، واقرأ زمن الصدى على الشاشة واكتبه بالكيباد عند ست مسافات مختلفة على الأقل.",
 hintEn:"Switch the power on, set the stated obstacle distance on the ruler, read the echo time on the display and type it on the keypad at six different distances at least.",
 keypadAr:"اقرأ زمن الصدى على شاشة الحساس لأقرب 1 µs واكتبه بنفسك؛ يتسجل كما كتبته.",
 keypadEn:"Read the echo time on the sensor display to the nearest 1 µs and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var rx=120,ox=200+st.x*2.1;
   var s="";
   /* ruler */
   var ticks="";for(var d=0;d<=220;d+=20){var tx=200+d*2.1;
     ticks+='<line x1="'+tx.toFixed(0)+'" y1="392" x2="'+tx.toFixed(0)+'" y2="408" stroke="#9fb0bd" stroke-width="2"/>'
       +'<text x="'+tx.toFixed(0)+'" y="426" text-anchor="middle" font-size="11" fill="#c9d4de">'+d+'</text>';}
   s+='<rect x="190" y="392" width="472" height="8" fill="url(#'+p+'-alu)"/>'+ticks
     +'<text x="430" y="446" text-anchor="middle" font-size="11" font-weight="700" fill="#c9d4de">cm</text>';
   /* robot */
   s+='<g><rect x="'+(rx-58)+'" y="268" width="116" height="74" rx="14" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.6"/>'
     +'<circle cx="'+(rx-34)+'" cy="356" r="24" fill="#14191e" stroke="#3a434d" stroke-width="3"/>'
     +'<circle cx="'+(rx+38)+'" cy="356" r="24" fill="#14191e" stroke="#3a434d" stroke-width="3"/>'
     +'<circle cx="'+(rx-34)+'" cy="356" r="8" fill="#9fb0bd"/><circle cx="'+(rx+38)+'" cy="356" r="8" fill="#9fb0bd"/>'
     +'<rect x="'+(rx+18)+'" y="216" width="76" height="46" rx="9" fill="#14191e" stroke="#3a434d" stroke-width="1.6"/>'
     +'<circle cx="'+(rx+40)+'" cy="239" r="14" fill="url(#'+p+'-steel)" stroke="#0b0e11"/>'
     +'<circle cx="'+(rx+72)+'" cy="239" r="14" fill="url(#'+p+'-steel)" stroke="#0b0e11"/>'
     +'<circle cx="'+(rx+40)+'" cy="239" r="6" fill="#0b0e11"/><circle cx="'+(rx+72)+'" cy="239" r="6" fill="#0b0e11"/>'
     +'<text x="'+rx+'" y="306" text-anchor="middle" font-size="12" font-weight="800" fill="#e8eef4">ROBOT</text>'
     +'<text x="'+rx+'" y="326" text-anchor="middle" font-size="11" fill="#9fb0bd">'+L(sm.nameAr,sm.nameEn)+'</text></g>';
   /* sound waves to obstacle */
   if(st.on){
     var waves="";for(var i=1;i<=4;i++){var wx=rx+110+i*((ox-rx-130)/4);
       waves+='<path d="M'+wx.toFixed(0)+' 204 A 42 42 0 0 1 '+wx.toFixed(0)+' 274" fill="none" stroke="#5ef2c0" stroke-width="3" opacity="'+(1-i*0.18)+'"/>';}
     s+=waves;
   }
   /* obstacle */
   s+='<g><rect x="'+ox.toFixed(0)+'" y="196" width="34" height="196" rx="6" fill="url(#'+p+'-wood)" stroke="#0b0e11" stroke-width="1.4"/>'
     +'<text x="'+(ox+17).toFixed(0)+'" y="186" text-anchor="middle" font-size="12" font-weight="800" fill="#f0b93e">d = '+st.x+' cm</text></g>';
   s+=disp(p,44,64,250,104,"ECHO TIME",st.on?String(Math.round(st.read)):"— —","µs · LC 1 µs");
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){
   /* t(µs)=20000*d(cm)/v -> slope=20000/v */
   var v=20000/fit.slope;
   return{sym:"v",value:v,unit:"m/s",accepted:+(331.3+0.606*sm.temp).toFixed(1)};},
 xrows:function(fit,out,sm){return[
   ["ميل خط زمن الصدى ضد المسافة، وهو ضعف مقلوب سرعة الصوت","The slope of echo time against distance, twice the reciprocal speed of sound",
    "slope = "+fit.slope.toFixed(2)+" µs/cm"],
   ["مقطع الخط، ويقترب من الصفر كما يفرض صدًى من مسافة صفر","The intercept, near zero as echo from zero distance demands",
    "intercept = "+fit.inter.toFixed(0)+" µs"],
   ["التعويض: سرعة الصوت من ضعف مقلوب الميل بتوحيد الوحدات","Substituting: speed of sound from twice the reciprocal slope with units unified",
    "v = 20000/slope = "+out.value.toFixed(1)+" m/s"]];},
 explainAr:function(out,err,sm){return "وضعت العائق على مسافات معلنة متباعدة أمام الروبوت في "+sm.nameAr+"، وقرأت زمن الصدى وكتبته بنفسك عند ست مسافات مختلفة على الأقل. رسم زمن الصدى ضد المسافة أعطى خطًا من الأصل ميله ضعف مقلوب سرعة الصوت، فالسرعة المستخرجة "+out.value.toFixed(1)+" m/s ضد المقبولة "+out.accepted+" m/s بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الحساس يقيس زمنًا لا مسافة، والمسافة نصف حاصل ضرب السرعة في زمن الذهاب والعودة، وسرعة الصوت نفسها تتغير مع حرارة الهواء.";},
 explainEn:function(out,err,sm){return "You placed the obstacle at well-spread stated distances before the robot in "+sm.nameEn.toLowerCase()+", reading and typing the echo time yourself at six different distances at least. Plotting echo time against distance gave a line through the origin of slope twice the reciprocal speed of sound, so the extracted speed is "+out.value.toFixed(1)+" m/s against the accepted "+out.accepted+" m/s, an error of "+err.toFixed(2)+" percent. The lesson: the sensor measures time, not distance; distance is half the product of speed and round-trip time, and the speed itself changes with air temperature.";},
 reportCols:{x:["المسافة d (cm)","Distance d (cm)"],read:["زمن الصدى t (µs)","Echo time t (µs)"]},
 instr:{
  aimAr:"معايرة حساس روبوت فوق صوتي باستخراج سرعة الصوت في هواء المنصة من ميل خط زمن الصدى ضد مسافة عائق معلنة.",
  aimEn:"To calibrate a robot ultrasonic sensor by extracting the speed of sound in the bench air from the slope of echo time against stated obstacle distance.",
  ideaAr:"الحساس فوق الصوتي يرسل نبضة صوت لا تسمعها الأذن ويقيس زمن رجوع صداها من العائق. النبضة تقطع المسافة ذهابًا وعودة، فالمسافة نصف حاصل ضرب سرعة الصوت في زمن الصدى، وسرعة الصوت نفسها تزيد مع حرارة الهواء بنحو 0.6 متر/ثانية لكل درجة.",
  ideaEn:"The ultrasonic sensor sends a sound pulse the ear cannot hear and measures its echo return time from the obstacle. The pulse travels the distance there and back, so distance is half the product of sound speed and echo time, and sound speed itself rises with air temperature by about 0.6 metres per second per degree.",
  worksAr:"مسافة العائق معلنة على مسطرة المنصة بالسنتيمتر، والحساس يعرض زمن الصدى بالميكروثانية لأقرب 1 µs. عند كل مسافة تقرأ الزمن وتكتبه بنفسك، والمنصة ترسمه ضد المسافة وتستخرج سرعة الصوت من الميل.",
  worksEn:"Obstacle distance is stated on the bench ruler in centimetres, and the sensor shows echo time in microseconds to the nearest 1 µs. At each distance you read the time and type it yourself; the bench plots it against distance and extracts the speed of sound from the slope.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، ومسافة العائق من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب زمن الصدى كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, obstacle distance from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the echo time as read.",
  stepsAr:["بدّل حرارة الهواء من قائمة العينات في الدوك، وصفوف كل حرارة محفوظة كما تركتها، وإكمال أي حرارة واحدة يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يرسل الحساس نبضاته ويعرض زمن الصدى.",
   "اضبط مسافة العائق المعلنة على المسطرة من الوسادات أو القائمة، ولاحظ موجات الصوت بين الروبوت والعائق.",
   "اقرأ زمن الصدى واكتبه بالكيباد، وكرر عند ست مسافات مختلفة على الأقل موزعة من 20 إلى 200 سم؛ فالمسافة المكررة مستبعدة وسببها مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: زمن الصدى ضد المسافة وخط ميله ضعف مقلوب سرعة الصوت، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the air temperature from the dock sample popover; every temperature keeps its own preserved rows, and completing any one temperature is enough.",
   "Switch the power on by tapping its switch in the scene until the sensor sends its pulses and shows echo time.",
   "Set the stated obstacle distance on the ruler from the pads or the menu, watching the sound waves between robot and obstacle.",
   "Read the echo time and type it on the keypad, repeating at six different distances at least spread from 20 to 200 cm; a repeated distance is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: echo time against distance with a line of slope twice the reciprocal speed of sound, then press the finish button."],
  extractAr:"من أرقامك أنت: خط أفضل مطابقة لزمن صداك ضد المسافات المعلنة، ميله ضعف مقلوب سرعة الصوت ومقطعه يقترب من الصفر، فالسرعة من ضعف مقلوب الميل بتوحيد الوحدات، وتقارن بالمقبولة عند حرارة الهواء ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the best-fit line of your echo time against stated distances, its slope twice the reciprocal speed of sound and intercept near zero, so speed comes from twice the reciprocal slope with units unified, compared with the accepted value at the air temperature with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: نسيان قسمة زمن الذهاب والعودة على اثنين فيخرج ضعف المسافة. واستعمال سرعة صوت ثابتة 340 في كل حرارة رغم تغيرها مع الحرارة. والظن أن الحساس يقيس المسافة مباشرة، وهو يقيس زمنًا والمسافة حساب. ووضع العائق أقرب من حد الحساس الأدنى حيث يختلط الصدى بالنبضة المرسلة.",
  watchEn:"Common mistakes: forgetting to halve the round-trip time, giving twice the distance. Using a fixed 340 sound speed at every temperature although it changes with temperature. Thinking the sensor measures distance directly; it measures time and distance is arithmetic. Placing the obstacle closer than the sensor minimum where echo mixes with the sent pulse."},
 prep:{
  methodAr:["شغّل الطاقة واضبط مسافة العائق المعلنة على المسطرة.","اقرأ زمن الصدى على الشاشة واكتبه بالكيباد.","كرر عند ست مسافات متباعدة وارسم زمن الصدى ضد المسافة واستخرج سرعة الصوت من الميل."],
  methodEn:["Switch the power on and set the stated obstacle distance on the ruler.","Read the echo time on the display and type it on the keypad.","Repeat at six spread distances, plot echo time against distance and extract the speed of sound from the slope."],
  objAr:["فهم قياس المسافة بزمن الصدى فوق الصوتي.","ربط سرعة الصوت بحرارة الهواء.","معايرة حساس روبوت من ميل خط."],
  objEn:["Understand distance measurement by ultrasonic echo time.","Link speed of sound to air temperature.","Calibrate a robot sensor from a line's slope."],
  princAr:"زمن الصدى يساوي ضعف المسافة على سرعة الصوت لأن النبضة تذهب وتعود، فرسم زمن الصدى ضد المسافة خط من الأصل ميله ضعف مقلوب السرعة.",
  princEn:"Echo time equals twice the distance over the speed of sound because the pulse goes and returns, so echo time against distance is a line through the origin of slope twice the reciprocal speed.",
  predQAr:"لو ضاعفت مسافة العائق عن الروبوت، زمن الصدى؟",
  predQEn:"If you double the obstacle distance from the robot, the echo time?",
  predOptsAr:["يتضاعف","يتربع","يبقى كما هو"],
  predOptsEn:["Doubles","Quadruples","Stays the same"],
  predVerdAr:["توقعك: يتضاعف، وهو الصواب: الزمن يتناسب طرديًا مع المسافة ذهابًا وعودة بسرعة ثابتة.",
   "توقعك: يتربع. التربيع شأن الطاقة والمساحة؛ زمن قطع مسافة بسرعة ثابتة خطي في المسافة.",
   "توقعك: يبقى. بقاء الزمن يعني أن الصدى لا يسافر، وهو يسافر ضعف المسافة كل مرة."],
  predVerdEn:["Your prediction: doubles, and that is right: time is proportional to distance there and back at constant speed.",
   "Your prediction: quadruples. Squaring belongs to energy and area; time to cover distance at constant speed is linear in distance.",
   "Your prediction: stays. Constant time would mean the echo does not travel, yet it travels twice the distance every time."],
  guideAr:"هدفك سرعة الصوت في هواء المنصة من ميل رسم زمن الصدى ضد مسافة العائق المعلنة، وهي معايرة قياس الروبوت لمسافاته.",
  guideEn:"Your goal is the speed of sound in the bench air from the slope of echo time against stated obstacle distance, the calibration of the robot's distance measurement.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض لسرعة الصوت.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for the speed of sound."},
 theory:{
  sAr:"روبوت تجنب العوائق لا يرى بعينه بل يسمع بصداه: حساسه فوق الصوتي، كحساس HC-SR04 الشهير بعينيه، يرسل نبضة صوت عند 40 kHz لا تسمعها الأذن البشرية، ويقيس زمن رجوع صداها من العائق بالميكروثانية. المسافة نصف حاصل ضرب سرعة الصوت في زمن الذهاب والعودة، وسرعة الصوت ليست ثابتًا كونيًا بل تزيد مع حرارة الهواء، فمعايرة الحساس هي قياس هذه السرعة في هواء عمله. في هذه التجربة تستخرج سرعة الصوت من ميل خط زمن الصدى ضد مسافات معلنة.",
  sEn:"An obstacle-avoidance robot does not see with eyes but hears by echo: its ultrasonic sensor, like the famous two-eyed HC-SR04, sends a sound pulse at 40 kHz the human ear cannot hear and measures its echo return time from the obstacle in microseconds. Distance is half the product of sound speed and round-trip time, and sound speed is no universal constant but rises with air temperature, so calibrating the sensor is measuring this speed in its working air. In this experiment you extract the speed of sound from the slope of echo time against stated distances.",
  fx:"d = \\dfrac{v\\,t_{echo}}{2} \\qquad v \\approx 331.3 + 0.606\\,T_{C} \\ \\text{m/s}",
  fpAr:"المسافة نصف سرعة الصوت في زمن الصدى، وسرعة الصوت في الهواء تقريبًا 331.3 زائد 0.606 في الحرارة بالدرجة المئوية",
  fpEn:"Distance is half the speed of sound times echo time, and sound speed in air is about 331.3 plus 0.606 times temperature in Celsius",
  dAr:"مسافة العائق معلنة على مسطرة المنصة بالسنتيمتر، وزمن الصدى يُقرأ على شاشة الحساس بالميكروثانية لأقرب 1 µs. سرعة الصوت بالمتر/ثانية عند حرارة الهواء المعلنة على العينة. عينات الهواء الثلاث حرارتها معلنة وسرعتها هي المستخرجة، وإكمال أي حرارة واحدة يحقق الهدف.",
  dEn:"Obstacle distance is stated on the bench ruler in centimetres; echo time is read on the sensor display in microseconds to the nearest 1 µs. Speed of sound is in metres per second at the air temperature stated on the sample. The three air samples state their temperature and their speed is what is extracted; completing any one temperature meets the goal.",
  derAr:"اشتقاق الخط: النبضة تقطع المسافة d ذهابًا وd عودة بسرعة v، فزمن الصدى t = 2d/v، علاقة خطية من الأصل ميلها 2/v بتوحيد الوحدات. سرعة الصوت في غاز مثالي تتناسب مع جذر حرارته المطلقة، وتقريبها الخطي حول حرارة الغرفة v ≈ 331.3 + 0.606T بالدرجة المئوية. لذلك معايرة عند حرارة واستعمال عند أخرى يخطئ المسافة بنسبة تغير السرعة، وهو خطأ منهجي لا يزول بتكرار القياس.",
  derEn:"Deriving the line: the pulse covers distance d out and d back at speed v, so echo time t = 2d/v, a linear relation through the origin of slope 2/v with units unified. Sound speed in an ideal gas is proportional to the square root of absolute temperature, its linear approximation near room temperature v ≈ 331.3 + 0.606T in Celsius. Calibrating at one temperature and using at another therefore errs distance by the speed change ratio, a systematic error repetition never removes.",
  expAr:"مثال محلول خطوة بخطوة: هواء عند 20 درجة سرعته 331.3 + 0.606×20 ≈ 343.4 m/s. عائق على 100 سم يعطي زمن صدى 2×1.00/343.4 ≈ 5824 µs، وعلى 200 سم يعطي 11648 µs. الميل بين النقطتين (11648−5824)/(200−100) = 58.24 µs/cm، والسرعة 20000/58.24 ≈ 343.4 m/s كما بدأت. لو استعمل الروبوت سرعة 331.3 الثابتة عند صفر درجة لقاس مسافة المتر الواحد 96.5 سم، خطأ يقترب من 3.5 بالمئة.",
  expEn:"Worked example, step by step: air at 20 degrees has speed 331.3 + 0.606×20 ≈ 343.4 m/s. An obstacle at 100 cm gives echo time 2×1.00/343.4 ≈ 5824 µs, and at 200 cm gives 11648 µs. The slope between points is (11648−5824)/(200−100) = 58.24 µs/cm, and speed 20000/58.24 ≈ 343.4 m/s as started. Were the robot to use the fixed 331.3 speed of zero degrees, it would measure the one-metre distance as 96.5 cm, an error near 3.5 percent.",
  aAr:"افتراضات النموذج وحدوده: عائق مستوٍ عمودي على اتجاه النبضة يعكسها إلى الحساس، وهواء ساكن متجانس الحرارة، ومسافة داخل مدى الحساس من نحو 2 سم إلى 4 أمتار. الأسطح المائلة أو الناعمة الماصة تضعف الصدى أو تحرفه، والرياح تغير السرعة الفعالة ذهابًا وعودة جزئيًا. زاوية مخروط الحساس واسعة فأقرب عائق في المخروط هو المقاس لا ما في المنتصف بالضبط.",
  aEn:"Assumptions and limits: a flat obstacle perpendicular to the pulse reflecting it back to the sensor, still air of uniform temperature, and distance inside the sensor range of about 2 cm to 4 metres. Angled or soft absorbing surfaces weaken or deflect the echo, and wind changes effective speed partly out and back. The sensor cone angle is wide, so the nearest obstacle in the cone is what is measured, not exactly what is centred.",
  mAr:"أخطاء شائعة: نسيان قسمة زمن الذهاب والعودة على اثنين. واستعمال سرعة ثابتة في كل حرارة. والظن أن الحساس يقيس مسافة مباشرة. ووضع العائق أقرب من الحد الأدنى حيث يختلط الصدى بالنبضة المرسلة فتفسد القراءة.",
  mEn:"Common mistakes: forgetting to halve round-trip time. Using a fixed speed at every temperature. Thinking the sensor measures distance directly. Placing the obstacle closer than the minimum where echo mixes with the sent pulse and corrupts the reading."},
 quiz:[
  ["زمن صدى 5824 µs وسرعة صوت 343 m/s، مسافة العائق تقريبًا؟",["1.00 m","2.00 m","0.50 m"],0,"المسافة = السرعة × الزمن / 2 = 343×0.005824/2 ≈ 1.00 m."],
  ["ليه تزيد سرعة الصوت مع حرارة الهواء؟",["لأن الهواء يتمدد فيخف","لأن جزيئات أسرع تنقل الاضطراب أسرع","لأن الضغط يزيد"],1,"سرعة الصوت تتناسب مع جذر الحرارة المطلقة لسرعة الجزيئات نفسها."],
  ["روبوت عاير سرعته عند 10 درجات واستعملها عند 30 درجة، مسافاته المقاسة؟",["أكبر من الحقيقة","أصغر من الحقيقة","صحيحة"],1,"السرعة الحقيقية عند 30 أكبر، فاستعمال سرعة أصغر في الحساب يعطي مسافة أصغر من الحقيقة."]],
 quizEn:[
  ["Echo time 5824 µs and sound speed 343 m/s: obstacle distance about?",["1.00 m","2.00 m","0.50 m"],0,"Distance = speed × time / 2 = 343×0.005824/2 ≈ 1.00 m."],
  ["Why does sound speed rise with air temperature?",["Air expands and lightens","Faster molecules carry the disturbance faster","Pressure rises"],1,"Sound speed is proportional to the square root of absolute temperature, the molecules' own speed."],
  ["A robot calibrated speed at 10 degrees and used it at 30 degrees: its measured distances are?",["Larger than truth","Smaller than truth","Correct"],1,"True speed at 30 is larger, so using a smaller speed in the arithmetic gives distances smaller than truth."]],
 choice:{q:"زمن صدى عائق 11648 µs وسرعة الصوت 343 m/s. مسافته؟",opts:["نحو 2.00 m","نحو 4.00 m","نحو 1.00 m"],ans:0,
  ex:"المسافة = 343×0.011648/2 ≈ 2.00 m، والقسمة على اثنين لزمن الذهاب والعودة."},
 choiceEn:{q:"An obstacle echo time is 11648 µs and sound speed 343 m/s. Its distance is?",opts:["About 2.00 m","About 4.00 m","About 1.00 m"],ans:0,
  ex:"Distance = 343×0.011648/2 ≈ 2.00 m, halving for the round trip."}
});

/* ================= 110: Temperature, pressure and humidity sensors ================= */
EXPS.push({
 n:110,lab:"أساسيات إضافية",lvl:1,spec:"electronics",bookTag:"Arduino · Sensors",
 titleAr:"معايرة حساس حرارة في حمام مائي",
 titleEn:"Calibrating a Temperature Sensor in a Water Bath",
 goalAr:"تغمر حساس حرارة تناظريًا مخفي الحساسية في حمام ماء تضبط حرارته المعلنة على درجات متباعدة، وتقرأ جهد خرج الحساس وتكتبه بنفسك. ترسم جهد الخرج مقابل الحرارة فيخرج ميل الخط بحساسية الحساس بالميللي فولت لكل درجة ومقطعه بإزاحته، وهي معايرة كل حساس تناظري قبل استعماله.",
 goalEn:"Immerse an analogue temperature sensor of hidden sensitivity in a water bath whose stated temperature you step over well-spread values, read the sensor output voltage and type it yourself. Plot output voltage against temperature so the slope gives the sensor sensitivity in millivolts per degree and the intercept its offset, the calibration of every analogue sensor before use.",
 topicsAr:["حساسية الحساس التناظري وإزاحته","معايرة حساس حرارة في حمام مائي","حساسات الضغط والرطوبة التناظرية","استخراج حساسية من ميل خط"],
 formula:"V_{out} = S\\,T + V_0 \\qquad S = \\dfrac{\\Delta V_{out}}{\\Delta T}",
 settings:[0,10,20,30,40,50,60,70,80,90],setShort:"T",fmtX:function(x){return x+" °C";},
 setTitleAr:"حرارة الحمام المعلنة",setTitleEn:"Stated bath temperature",
 readTitle:"Sensor output",readUnit:"mV",readMin:-200,readMax:1500,res:1,scatter:0.003,
 samples:[
  {key:"a",sens:10.0,off:0,nameAr:"الحساس أ",nameEn:"Sensor A"},
  {key:"b",sens:9.6,off:15,nameAr:"الحساس ب",nameEn:"Sensor B"},
  {key:"c",sens:10.4,off:-10,nameAr:"الحساس ج",nameEn:"Sensor C"}],
 trueRead:function(sm,x){return sm.sens*x+sm.off;},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"حرارة الحمام T (°C)",xEn:"Bath temperature T (Celsius)",
   yAr:"جهد خرج الحساس (mV)",yEn:"Sensor output voltage (mV)",
   xMin:0,xMax:100,yMin:0,yMax:1000,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : جهد خرج الحساس ضد الحرارة",graphIntroEn:" : sensor output voltage against temperature",
 colsAr:["القياس","الحرارة T (°C)","الخرج (mV)","الحساسية الظاهرة","الحالة",""],
 colsEn:["Run","Temperature T (Celsius)","Output (mV)","Apparent sensitivity","Status",""],
 rowCells:function(r,i){return[i+1,r.x,Math.round(r.read),r.x?(r.read/r.x).toFixed(2):"—"];},
 tableAr:"، وحرارة الحمام معلنة على منظمها وجهد الخرج من كتابتك أنت، والرسم الخرج ضد الحرارة وميله حساسية الحساس ومقطعه إزاحته.",
 tableEn:", the bath temperature stated on its controller and output voltage typed by you, the graph of output against temperature whose slope is the sensor sensitivity and intercept its offset.",
 gateHintAr:"وزّع حرارات الحمام من 0 إلى 90 درجة حتى ينفصل ميل الحساسية عن مقطع الإزاحة بوضوح.",
 gateHintEn:"Spread bath temperatures from 0 to 90 degrees so the sensitivity slope separates cleanly from the offset intercept.",
 ariaAr:"مساحة عمل الحساسات: حمام ماء بمنظم حرارة معلنة وحساس تناظري مغمور فيه وترمومتر مرجعي وفولتميتر يعرض جهد خرج الحساس. شغّل الطاقة، واضبط حرارة الحمام، واقرأ الخرج واكتبه بالكيباد.",
 ariaEn:"The sensors workspace: a water bath with stated temperature controller, an analogue sensor immersed in it, a reference thermometer, and a voltmeter showing sensor output voltage. Switch the power on, set the bath temperature, read the output and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط حرارة الحمام المعلنة، واقرأ جهد خرج الحساس واكتبه بالكيباد عند ست حرارات مختلفة على الأقل.",
 hintEn:"Switch the power on, set the stated bath temperature, read the sensor output voltage and type it on the keypad at six different temperatures at least.",
 keypadAr:"اقرأ جهد خرج الحساس على الفولتميتر الرقمي لأقرب 1 mV بإشارته إن وجدت بمفتاح ± واكتبه بنفسك؛ يتسجل كما كتبته.",
 keypadEn:"Read the sensor output voltage on the digital voltmeter to the nearest 1 mV with its sign if any and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   /* bath */
   var waterY=210;
   s+='<g><path d="M250 150 L250 380 Q250 396 266 396 L520 396 Q536 396 536 380 L536 150" fill="none" stroke="#7fb6cc" stroke-width="4"/>'
     +'<path d="M254 '+waterY+' L532 '+waterY+' L532 380 Q532 392 520 392 L266 392 Q254 392 254 380 Z" fill="url(#'+p+'-water)" opacity="0.75"/>'
     +'<rect x="254" y="'+(waterY-2)+'" width="278" height="3" fill="#dff3ff" opacity="0.9"/>'
     +'<text x="393" y="140" text-anchor="middle" font-size="13" font-weight="800" fill="#e8eef4">'
     +L("حمام ماء · ","Water bath · ")+st.x+" °C</text></g>";
   /* thermometer */
   var tFrac=Math.max(0,Math.min(1,st.x/100));
   s+='<g><rect x="292" y="176" width="16" height="180" rx="8" fill="#eef1f3" stroke="#39414a"/>'
     +'<rect x="296" y="'+(176+180*(1-tFrac)).toFixed(0)+'" width="8" height="'+(180*tFrac).toFixed(0)+'" fill="#e0655a"/>'
     +'<circle cx="300" cy="368" r="17" fill="#e0655a" stroke="#39414a"/></g>';
   /* sensor probe */
   s+='<g><rect x="430" y="176" width="34" height="150" rx="10" fill="#14191e" stroke="#3a434d" stroke-width="1.6"/>'
     +'<rect x="438" y="300" width="18" height="52" rx="8" fill="url(#'+p+'-steel)" stroke="#0b0e11"/>'
     +'<text x="447" y="240" text-anchor="middle" font-size="11" font-weight="800" fill="#5ef2c0" transform="rotate(-90 447 240)">SENSOR</text>'
     +'<text x="447" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#c9d4de">'
     +L(sm.nameAr,sm.nameEn)+'</text></g>';
   s+=H.wire(464,190,540,190)+H.wire(540,190,540,250);
   s+=disp(p,44,96,240,104,"VOLTMETER · Vout",st.on?String(Math.round(st.read)):"— —","mV · LC 1 mV");
   s+=H.box(p,44,240,200,110,L("منظم الحمام","BATH CONTROL"),"T = "+st.x+" °C "+L("معلنة","stated"));
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"S",value:fit.slope,unit:"mV/°C",accepted:sm.sens};},
 xrows:function(fit,out,sm){return[
   ["ميل خط جهد الخرج ضد الحرارة، وهو حساسية الحساس","The slope of output voltage against temperature, the sensor sensitivity",
    "slope = "+fit.slope.toFixed(3)+" mV/°C"],
   ["مقطع الخط، وهو إزاحة الحساس عند صفر درجة","The intercept, the sensor offset at zero degrees",
    "V0 = "+fit.inter.toFixed(1)+" mV"],
   ["التعويض: الحساسية المستخرجة من الميل مباشرة","Substituting: the extracted sensitivity is the slope itself",
    "S = "+out.value.toFixed(2)+" mV/°C"]];},
 explainAr:function(out,err,sm){return "غمرت "+sm.nameAr+" في حمام ماء حرارته معلنة، وقرأت جهد خرجه وكتبته بنفسك عند ست حرارات مختلفة على الأقل. رسم الخرج ضد الحرارة أعطى خطًا ميله حساسية الحساس "+out.value.toFixed(2)+" mV/°C ضد المقبولة "+out.accepted+" mV/°C بنسبة خطأ "+err.toFixed(2)+" بالمئة، ومقطعه إزاحته عند الصفر. الدرس: كل حساس تناظري، حرارة أو ضغط أو رطوبة، يُلخّص في رقمين: حساسية وإزاحة، والمعايرة عند نقاط متباعدة تفصل بينهما.";},
 explainEn:function(out,err,sm){return "You immersed "+sm.nameEn.toLowerCase()+" in a water bath of stated temperature, reading and typing its output voltage yourself at six different temperatures at least. Plotting output against temperature gave a line of slope the sensor sensitivity "+out.value.toFixed(2)+" mV per degree against the accepted "+out.accepted+" mV per degree, an error of "+err.toFixed(2)+" percent, its intercept the offset at zero. The lesson: every analogue sensor, temperature, pressure or humidity, summarises in two numbers, sensitivity and offset, and calibration at spread points separates them.";},
 reportCols:{x:["الحرارة T (°C)","Temperature T (Celsius)"],read:["الخرج (mV)","Output (mV)"]},
 instr:{
  aimAr:"معايرة حساس حرارة تناظري مخفي الحساسية والإزاحة في حمام ماء معلن الحرارة، واستخراج حساسيته من ميل خط الخرج ضد الحرارة.",
  aimEn:"To calibrate an analogue temperature sensor of hidden sensitivity and offset in a water bath of stated temperature, extracting its sensitivity from the slope of output against temperature.",
  ideaAr:"الحساس التناظري يحوّل كمية فيزيائية إلى جهد بعلاقة خطية تقريبًا: خرجه حساسيته في الكمية زائد إزاحة ثابتة. حساس الحرارة الشهير LM35 حساسيته 10 mV لكل درجة، وحساسات الضغط والرطوبة على النمط نفسه بوحداتها. المعايرة عند نقاط متباعدة تفصل الحساسية عن الإزاحة.",
  ideaEn:"An analogue sensor converts a physical quantity to voltage by a near-linear relation: output is sensitivity times quantity plus a constant offset. The famous LM35 temperature sensor has sensitivity 10 mV per degree, and pressure and humidity sensors follow the same pattern in their units. Calibration at spread points separates sensitivity from offset.",
  worksAr:"حرارة الحمام معلنة على منظمها، والحساس مغمور فيه مخفي الحساسية والإزاحة. عند كل حرارة تقرأ جهد الخرج على الفولتميتر لأقرب 1 mV وتكتبه بنفسك، والمنصة ترسمه ضد الحرارة وتستخرج الحساسية من الميل.",
  worksEn:"Bath temperature is stated on its controller, the sensor immersed in it with hidden sensitivity and offset. At each temperature you read output voltage on the voltmeter to the nearest 1 mV and type it yourself; the bench plots it against temperature and extracts sensitivity from the slope.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، وحرارة الحمام من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب الخرج كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, bath temperature from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the output as read.",
  stepsAr:["بدّل الحساس من قائمة العينات في الدوك، وصفوف كل حساس محفوظة كما تركتها، وإكمال أي حساس واحد يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يعرض الفولتميتر جهد خرج الحساس.",
   "اضبط حرارة الحمام المعلنة من الوسادات أو القائمة، وانتظر استقرار عمود الترمومتر المرجعي.",
   "اقرأ جهد خرج الحساس واكتبه بالكيباد، وكرر عند ست حرارات مختلفة على الأقل موزعة من 0 إلى 90 درجة؛ فالحرارة المكررة مستبعدة وسببها مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببه مسمّى.",
   "افتح لوحة الرسم والاستخراج: الخرج ضد الحرارة وخط ميله الحساسية ومقطعه الإزاحة، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the sensor from the dock sample popover; every sensor keeps its own preserved rows, and completing any one sensor is enough.",
   "Switch the power on by tapping its switch in the scene until the voltmeter shows the sensor output voltage.",
   "Set the stated bath temperature from the pads or the menu, and wait for the reference thermometer column to settle.",
   "Read the sensor output voltage and type it on the keypad, repeating at six different temperatures at least spread from 0 to 90 degrees; a repeated temperature is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: output against temperature with a line of slope the sensitivity and intercept the offset, then press the finish button."],
  extractAr:"من أرقامك أنت: خط أفضل مطابقة لخرجك ضد حرارات الحمام المعلنة، ميله حساسية الحساس بالميللي فولت لكل درجة ومقطعه إزاحته عند الصفر، وتقارن الحساسية بالمقبولة لهذا الحساس ونسبة الخطأ والتصحيح من 100.",
  extractEn:"From your own numbers: the best-fit line of your output against stated bath temperatures, its slope the sensor sensitivity in millivolts per degree and intercept its offset at zero, the sensitivity compared with the accepted value for this sensor with percentage error and grading out of 100.",
  watchAr:"أخطاء شائعة: المعايرة عند حرارة واحدة وافتراض إزاحة صفر، فتختلط الحساسية بالإزاحة. وقراءة الخرج قبل استقرار الحمام والحساس حراريًا. وتجميع الحرارات متقاربة فلا ينفصل الميل عن المقطع. ونسيان أن حساسية حساس الضغط أو الرطوبة تُعاير بالطريقة نفسها بوحدات كميتها.",
  watchEn:"Common mistakes: calibrating at one temperature assuming zero offset, mixing sensitivity with offset. Reading output before bath and sensor thermally settle. Crowding temperatures so slope and intercept never separate. Forgetting pressure or humidity sensor sensitivity is calibrated the same way in its quantity's units."},
 prep:{
  methodAr:["شغّل الطاقة واضبط حرارة الحمام المعلنة.","اقرأ جهد خرج الحساس واكتبه بالكيباد.","كرر عند ست حرارات متباعدة وارسم الخرج ضد الحرارة واستخرج الحساسية من الميل."],
  methodEn:["Switch the power on and set the stated bath temperature.","Read the sensor output voltage and type it on the keypad.","Repeat at six spread temperatures, plot output against temperature and extract the sensitivity from the slope."],
  objAr:["فهم حساسية الحساس التناظري وإزاحته.","معايرة حساس في حمام مرجعي عند نقاط متباعدة.","تعميم المعايرة على حساسات الضغط والرطوبة."],
  objEn:["Understand analogue sensor sensitivity and offset.","Calibrate a sensor in a reference bath at spread points.","Generalise calibration to pressure and humidity sensors."],
  princAr:"خرج الحساس التناظري يساوي حساسيته في الكمية المقاسة زائد إزاحة ثابتة، فرسم الخرج ضد الحرارة المعلنة خط ميله الحساسية ومقطعه الإزاحة.",
  princEn:"Analogue sensor output equals sensitivity times measured quantity plus a constant offset, so output against stated temperature is a line of slope the sensitivity and intercept the offset.",
  predQAr:"حساس حرارة حساسيته 10 mV/°C وإزاحته صفر، خرجه عند 35 درجة؟",
  predQEn:"A temperature sensor of sensitivity 10 mV per degree and zero offset gives output at 35 degrees of?",
  predOptsAr:["350 mV","35 mV","10 mV"],
  predOptsEn:["350 mV","35 mV","10 mV"],
  predVerdAr:["توقعك: 350 mV، وهو الصواب: الخرج الحساسية في الحرارة، 10×35، وهي بصمة حساس LM35 الشهير.",
   "توقعك: 35 mV. هذا خرج حساسية 1 mV/°C؛ حساسنا يعطي عشرة أضعاف ذلك.",
   "توقعك: 10 mV. هذه الحساسية نفسها لا الخرج؛ الخرج يكبر مع الحرارة بمقدار الحساسية كل درجة."],
  predVerdEn:["Your prediction: 350 mV, and that is right: output is sensitivity times temperature, 10×35, the fingerprint of the famous LM35 sensor.",
   "Your prediction: 35 mV. That is output of a 1 mV per degree sensitivity; ours gives ten times that.",
   "Your prediction: 10 mV. That is the sensitivity itself, not output; output grows with temperature by the sensitivity each degree."],
  guideAr:"هدفك حساسية الحساس من ميل رسم جهد خرجه ضد حرارة الحمام المعلنة، ومقطع الخط إزاحته.",
  guideEn:"Your goal is the sensor sensitivity from the slope of its output voltage against stated bath temperature, the intercept being its offset.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض للحساسية والإزاحة.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for sensitivity and offset."},
 theory:{
  sAr:"كل حساس تناظري مترجم بين عالمين: كمية فيزيائية وجهد كهربائي، وترجمته الخطية تتلخص في رقمين: الحساسية، كم ميللي فولت لكل وحدة من الكمية، والإزاحة، خرجه عند صفر الكمية. حساس الحرارة LM35 حساسيته 10 mV لكل درجة مئوية فيقرأ الخرج الحرارة مباشرة، وحساسات الضغط والرطوبة على النمط نفسه بوحداتها: ميللي فولت لكل كيلوباسكال أو لكل بالمئة رطوبة نسبية. المعايرة في حمام مرجعي عند نقاط متباعدة تفصل الرقمين، وهي أول ما يفعله مهندس قبل أن يثق بأي حساس. في هذه التجربة تعاير حساس حرارة مخفي الرقمين.",
  sEn:"Every analogue sensor is a translator between two worlds: a physical quantity and an electrical voltage, its linear translation summarised in two numbers: sensitivity, how many millivolts per unit of quantity, and offset, its output at zero quantity. The LM35 temperature sensor has sensitivity 10 mV per Celsius degree so output reads temperature directly, and pressure and humidity sensors follow the same pattern in their units: millivolts per kilopascal or per percent relative humidity. Calibration in a reference bath at spread points separates the two numbers, the first thing an engineer does before trusting any sensor. In this experiment you calibrate a temperature sensor of hidden numbers.",
  fx:"V_{out} = S\\,T + V_0 \\qquad T = \\dfrac{V_{out} - V_0}{S}",
  fpAr:"خرج الحساس حساسيته في الحرارة زائد إزاحته، والحرارة المستنتجة الخرج ناقص الإزاحة على الحساسية",
  fpEn:"Sensor output is sensitivity times temperature plus offset, and inferred temperature is output minus offset over sensitivity",
  dAr:"حرارة الحمام معلنة على منظمها بالدرجة المئوية، وجهد الخرج يُقرأ على الفولتميتر لأقرب 1 mV. الحساسية بالميللي فولت لكل درجة والإزاحة بالميللي فولت عند صفر درجة. حساسات العينات الثلاثة رقماها مخفيان حتى الاستخراج، وإكمال أي حساس واحد يحقق الهدف.",
  dEn:"Bath temperature is stated on its controller in Celsius; output voltage is read on the voltmeter to the nearest 1 mV. Sensitivity is millivolts per degree and offset millivolts at zero degrees. The three sample sensors hide both numbers until extraction, and completing any one sensor meets the goal.",
  derAr:"اشتقاق فصل الرقمين: عند حرارة واحدة يعطي الخرج معادلة واحدة بمجهولين فلا ينفصلان، أما عند حرارات متباعدة فرسم الخرج ضد الحرارة خط ميله الحساسية ومقطعه الإزاحة، تمامًا كما في معايرة الفولتميتر حيث الكسب وخطأ الصفر. استنتاج حرارة لاحقة يعكس العلاقة: الحرارة تساوي الخرج ناقص الإزاحة مقسومًا على الحساسية. إهمال الإزاحة الصغيرة يخطئ القراءات المنخفضة بنسبة كبيرة والعالية بنسبة صغيرة، وهو توقيع خطأ الإزاحة المعروف.",
  derEn:"Deriving the separation: at one temperature output gives one equation in two unknowns, inseparable, but at spread temperatures output against temperature is a line of slope sensitivity and intercept offset, exactly as in voltmeter calibration with gain and zero error. Inferring a later temperature inverts the relation: temperature equals output minus offset over sensitivity. Neglecting a small offset errs low readings by a large ratio and high readings by a small one, the known signature of offset error.",
  expAr:"مثال محلول خطوة بخطوة: حساس حساسيته 9.6 mV/°C وإزاحته +15 mV. عند 20 درجة خرجه 9.6×20+15 = 207 mV، وعند 80 درجة خرجه 9.6×80+15 = 783 mV. الميل بين النقطتين (783−207)/(80−20) = 576/60 = 9.6 mV/°C وهي الحساسية، والمقطع 207−9.6×20 = 15 mV وهي الإزاحة. لو افترضت إزاحة صفرًا وحساسية 10 لقرأت حرارة العشرين درجة 20.7 درجة، خطأ صغير هنا ويكبر نسبيًا عند الحرارات المنخفضة.",
  expEn:"Worked example, step by step: a sensor of sensitivity 9.6 mV per degree and offset +15 mV. At 20 degrees output is 9.6×20+15 = 207 mV, and at 80 degrees output is 9.6×80+15 = 783 mV. The slope between points is (783−207)/(80−20) = 576/60 = 9.6 mV per degree, the sensitivity, and intercept 207−9.6×20 = 15 mV, the offset. Assuming zero offset and sensitivity 10 would read the twenty-degree bath as 20.7 degrees, a small error here growing relatively at low temperatures.",
  aAr:"افتراضات النموذج وحدوده: خطية الحساس في مدى المعايرة، واستقرار حراري بين الحمام والحساس عند كل قراءة، وتغذية ثابتة للحساس لأن حساسيته قد تعتمد عليها في بعض الأنواع. خارج المدى قد تنحني الاستجابة أو يتشبع الخرج عند حد التغذية. حساسات الرطوبة بطيئة الاستجابة وحساسات الضغط حساسة لحرارة جسمها، ولكل منها تعويضاته في الأنظمة الحقيقية.",
  aEn:"Assumptions and limits: sensor linearity over the calibration range, thermal equilibrium between bath and sensor at each reading, and constant sensor supply because sensitivity may depend on it in some types. Outside the range response may bend or output saturate at the supply limit. Humidity sensors respond slowly and pressure sensors are sensitive to their own body temperature, each with compensations in real systems.",
  mAr:"أخطاء شائعة: المعايرة عند نقطة واحدة وافتراض إزاحة صفر. وقراءة الخرج قبل الاستقرار الحراري. وتجميع الحرارات متقاربة. والخلط بين الحساسية والإزاحة عند تصحيح قراءة لاحقة، فالأولى قسمة والثانية طرح وبترتيب لا يتبدل.",
  mEn:"Common mistakes: calibrating at one point assuming zero offset. Reading output before thermal settling. Crowding temperatures. Confusing sensitivity with offset when correcting a later reading; one is division, the other subtraction, in an order that does not commute."},
 quiz:[
  ["حساس حساسيته 10 mV/°C وإزاحته صفر، خرجه عند 25 درجة؟",["250 mV","25 mV","10 mV"],0,"الخرج = 10×25 = 250 mV."],
  ["حساس خرجه 207 mV عند 20 درجة و783 mV عند 80 درجة، حساسيته؟",["9.6 mV/°C","10.35 mV/°C","15 mV/°C"],0,"الميل = (783−207)/(80−20) = 9.6 mV/°C."],
  ["ليه لا تكفي معايرة عند حرارة واحدة؟",["لأن الحمام يسخن ببطء","لأن الحساسية والإزاحة مجهولان لا ينفصلان بمعادلة واحدة","لأن الفولتميتر يخطئ"],1,"نقطة واحدة معادلة واحدة بمجهولين؛ النقاط المتباعدة تفصل الميل عن المقطع."]],
 quizEn:[
  ["A sensor of sensitivity 10 mV per degree and zero offset gives output at 25 degrees?",["250 mV","25 mV","10 mV"],0,"Output = 10×25 = 250 mV."],
  ["A sensor outputs 207 mV at 20 degrees and 783 mV at 80 degrees; its sensitivity is?",["9.6 mV per degree","10.35 mV per degree","15 mV per degree"],0,"Slope = (783−207)/(80−20) = 9.6 mV per degree."],
  ["Why does calibration at one temperature not suffice?",["The bath heats slowly","Sensitivity and offset are two unknowns inseparable by one equation","The voltmeter errs"],1,"One point is one equation in two unknowns; spread points separate slope from intercept."]],
 choice:{q:"حساس حساسيته 10.4 mV/°C وإزاحته −10 mV. خرجه عند 50 درجة؟",opts:["510 mV","520 mV","500 mV"],ans:0,
  ex:"الخرج = 10.4×50 − 10 = 510 mV."},
 choiceEn:{q:"A sensor of sensitivity 10.4 mV per degree and offset −10 mV gives output at 50 degrees?",opts:["510 mV","520 mV","500 mV"],ans:0,
  ex:"Output = 10.4×50 − 10 = 510 mV."}
});
})();
