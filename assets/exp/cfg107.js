
"use strict";
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
var WK=window.ORB_WAVE_KIT;
window.__ORB101_EXPS=window.__ORB101_EXPS||[];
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
  ["ليه قسمة القلاب دقيقة تمامًا لا تقريبية؟",["لأن مقاوماته دقيقة","لأنها عدّ رقمي للحافات لا قياس تناظري","لأن الساعة ثابتة"],1,"الخرج يبدّل عند كل حافة عدًا، فالنسبة عدد صحيح مضبوط بالبناء."],
  ["سلسلة من ثلاث مراحل فليب فلوب تقسم التردد على؟", ["8", "6", "3"], 0, "كل مرحلة تقسم على 2، فثلاث مراحل تقسم على 2³ = 8."],
  ["تردد دخل 800 Hz ونسبة قسمة 4. تردد الخرج؟", ["200 Hz", "3200 Hz", "400 Hz"], 0, "fout = fin/4 = 800/4 = 200 Hz."]],
 quizEn:[
  ["A divide-by-eight chain with 1200 Hz input gives output?",["150 Hz","400 Hz","9600 Hz"],0,"Output = 1200/8 = 150 Hz."],
  ["How many flip-flops in a divide-by-sixteen chain?",["16","4","8"],1,"2 to the 4 is 16, so four flip-flops."],
  ["Why is flip-flop division exact, not approximate?",["Its resistors are precise","It is digital edge counting, not analogue measurement","The clock is stable"],1,"Output toggles at every edge by count, so the ratio is an exact integer by construction."],
  ["A chain of three flip-flop stages divides frequency by?", ["8", "6", "3"], 0, "Each stage divides by 2, so three stages divide by 2³ = 8."],
  ["Input 800 Hz with division ratio 4 gives an output of?", ["200 Hz", "3200 Hz", "400 Hz"], 0, "fout = fin/4 = 800/4 = 200 Hz."]],
 choice:{q:"سلسلة قلابات خرجها 100 Hz ودخلها 800 Hz. نسبة قسمتها؟",opts:["8","7","800"],ans:0,
  ex:"نسبة القسمة = الدخل على الخرج = 800/100 = 8، أي ثلاثة قلابات."},
 choiceEn:{q:"A flip-flop chain has output 100 Hz and input 800 Hz. Its division ratio is?",opts:["8","7","800"],ans:0,
  ex:"Division ratio = input over output = 800/100 = 8, three flip-flops."}
});
})();
