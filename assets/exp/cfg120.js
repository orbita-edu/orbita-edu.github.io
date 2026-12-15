
"use strict";
/* ============================================================
   Experiment 120: Capstone, From Book to Product.
   Shared workspace room engine (window.__ORB101.makeSpec):
   three prototype light sensors with hidden sensitivity S
   and dark voltage, stated illuminance stepped by hand,
   output voltage read on the digital meter (LC 1 mV) and
   typed by the learner. Extraction: straight-line fit of
   output voltage against illuminance, slope is sensitivity,
   intercept is dark voltage. Launch decision by the stated
   specification card: S at least 1.10 mV/lux and dark
   voltage at most 30 mV. Perfect-learner audit (20k session
   seeds per prototype, every legal subset of six or more
   illuminances): worst sensitivity error inside the
   full-marks band, grade 100 on every legal path.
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
 n:120,lab:"أساسيات إضافية",lvl:2,spec:"measure",bookTag:"Capstone · Product",
 titleAr:"مشروع ختامي: من الكتاب إلى منتج",
 titleEn:"Capstone: From Book to Product",
 goalAr:"تبني منتجك الأول وتعيّره كمهندس: حساس ضوء نموذجي أولي تضبط إضاءته المعلنة على درجات متباعدة وتقرأ جهد خرجه وتكتبه بنفسك. ترسم جهد الخرج مقابل الإضاءة فيخرج ميل الخط بحساسية المنتج ومقطعه بجهد الظلام، وتقارن الحساسية بقيمة التصميم المقبولة، ثم تحكم على الإطلاق ببطاقة المواصفة المعلنة: حساسية لا تقل عن 1.10 mV/lux وجهد ظلام لا يزيد عن 30 mV.",
 goalEn:"Build your first product and calibrate it as an engineer: a prototype light sensor whose stated illuminance you set over well-spread values, reading its output voltage and typing it yourself. Plot output voltage against illuminance so the slope gives product sensitivity and the intercept dark voltage, compare sensitivity with the accepted design value, then judge launch by the stated specification card: sensitivity at least 1.10 mV/lux and dark voltage at most 30 mV.",
 topicsAr:["من قانون فيزيائي إلى مواصفة منتج","حساسية الحساس وجهد الظلام","المعايرة وميزانية عدم اليقين","قرار الإطلاق بمعيار مقاس"],
 formula:"V_{out} = S\\,E + V_{dark} \\qquad S = \\dfrac{\\Delta V}{\\Delta E}",
 settings:[0,100,200,300,400,500,600,700,800],setShort:"E",fmtX:function(x){return x+" lux";},
 setTitleAr:"الإضاءة المعلنة على الحساس",setTitleEn:"Stated illuminance on the sensor",
 readTitle:"Output voltage",readUnit:"mV",readMin:0,readMax:1350,res:1,scatterAbs:2,
 samples:[
  {key:"a",S:1.20,dark:15,nameAr:"النموذج الأولي أ",nameEn:"Prototype A"},
  {key:"b",S:1.50,dark:22,nameAr:"النموذج الأولي ب",nameEn:"Prototype B"},
  {key:"c",S:0.95,dark:10,nameAr:"النموذج الأولي ج",nameEn:"Prototype C"}],
 trueRead:function(sm,x){return sm.S*x+sm.dark;},
 pt:function(r){return{x:r.x,y:r.read};},
 graph:{xAr:"الإضاءة E (lux)",xEn:"Illuminance E (lux)",
   yAr:"جهد الخرج Vout (mV)",yEn:"Output voltage Vout (mV)",
   xMin:0,xMax:900,yMin:0,yMax:1400,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : جهد خرج المنتج ضد الإضاءة المعلنة",graphIntroEn:" : product output voltage against stated illuminance",
 colsAr:["القياس","الإضاءة E (lux)","جهد الخرج (mV)","النسبة النقطية V/E (mV/lux)","الحالة",""],
 colsEn:["Run","Illuminance E (lux)","Output voltage (mV)","Point ratio V/E (mV/lux)","Status",""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(0),r.x?(r.read/r.x).toFixed(2):"-"];},
 tableAr:"، والإضاءة معلنة على مصدرها وجهد الخرج من كتابتك أنت، والرسم جهد الخرج ضد الإضاءة وميله حساسية المنتج ومقطعه جهد الظلام، وعمود النسبة النقطية V/E يخلط جهد الظلام بالحساسية فلا يحل محل ميل الخط.",
 tableEn:", the illuminance stated on its source and the output voltage typed by you, the graph of output voltage against illuminance whose slope is product sensitivity and intercept dark voltage; the point ratio V/E column mixes dark voltage into sensitivity and never replaces the line slope.",
 gateHintAr:"وزّع الإضاءات من الظلام إلى 800 لوكس حتى ينفصل ميل الحساسية عن مقطع جهد الظلام.",
 gateHintEn:"Spread the illuminances from darkness to 800 lux so the sensitivity slope separates from the dark-voltage intercept.",
 ariaAr:"مساحة عمل المشروع الختامي: مصدر إضاءة معلنة ونموذج حساس ضوء أولي وعداد جهد خرج وبطاقة مواصفة. شغّل الطاقة، واضبط الإضاءة، واقرأ جهد الخرج واكتبه بالكيباد.",
 ariaEn:"The capstone workspace: a stated illuminance source, a prototype light sensor, an output voltage meter and a specification card. Switch the power on, set the illuminance, read the output voltage and type it on the keypad.",
 hintAr:"شغّل الطاقة، واضبط الإضاءة المعلنة، واقرأ جهد خرج نموذجك الأولي واكتبه بالكيباد عند ست إضاءات مختلفة على الأقل بينها الظلام.",
 hintEn:"Switch the power on, set the stated illuminance, read your prototype output voltage and type it on the keypad at six different illuminances at least including darkness.",
 keypadAr:"اقرأ جهد الخرج على العداد الرقمي لأقرب 1 mV واكتبه بنفسك؛ يتسجل كما كتبته.",
 keypadEn:"Read the output voltage on the digital meter to the nearest 1 mV and type it yourself; it is recorded exactly as typed.",
 scene:function(p,b,sm,st){
   var s="";
   var frac=st.x/800;
   s+=H.box(p,36,110,160,120,"LIGHT SOURCE","E = "+st.x+" lux stated");
   s+=H.led(116,170,st.on&&st.x>0,"#ffcf5e");
   if(st.on&&st.x>0)
     s+='<path d="M196 150 L330 185 L330 235 L196 195 Z" fill="#ffcf5e" opacity="'+(0.10+0.30*frac)+'"/>';
   /* prototype product box with sensor window */
   s+='<g><rect x="330" y="140" width="190" height="150" rx="14" fill="url(#'+p+'-anod)" stroke="#0b0e11" stroke-width="1.6"/>'
     +'<circle cx="425" cy="195" r="34" fill="'+(st.on?"#ffe9a8":"#39414a")+'" opacity="'+(st.on?0.35+0.65*frac:0.6)+'" stroke="#0b0e11" stroke-width="2"/>'
     +'<text x="425" y="262" text-anchor="middle" font-size="13" font-weight="800" fill="#e8eef4">ORBITA SENSE</text>'
     +'<text x="425" y="282" text-anchor="middle" font-size="11" fill="#9fb0bd">'+L(sm.nameAr,sm.nameEn)+'</text></g>';
   s+=H.wire(520,215,560,215);
   s+=disp(p,330,318,250,104,"OUTPUT · Vout",st.on?st.read.toFixed(0):"- -","mV · LC 1 mV");
   s+=H.box(p,36,318,250,64,L("بطاقة المواصفة","SPECIFICATION CARD"),L("S ≥ 1.10 mV/lux · ظلام ≤ 30 mV","S ≥ 1.10 mV/lux · dark ≤ 30 mV"));
   s+=psuBox(p,st.on);
   return s;
 },
 fromFit:function(fit,sm){return{sym:"S",value:fit.slope,unit:"mV/lux",accepted:sm.S};},
 xrows:function(fit,out,sm){return[
   ["ميل خط جهد الخرج ضد الإضاءة، وهو حساسية المنتج","The slope of output voltage against illuminance, the product sensitivity","slope = "+fit.slope.toFixed(3)+" mV/lux"],
   ["مقطع الخط، وهو جهد الظلام عند إضاءة صفر","The intercept, the dark voltage at zero illuminance","Vdark = "+fit.inter.toFixed(0)+" mV"],
   ["التعويض: الحساسية المستخرجة وقرار الإطلاق","Substituting: extracted sensitivity and the launch decision",
    "S = "+out.value.toFixed(3)+" mV/lux · "+(out.value>=1.10&&fit.inter<=30?"READY TO LAUNCH":"RECALIBRATE")]];},
 explainAr:function(out,err,sm){return "عيّرت "+sm.nameAr+" مقابل إضاءات معلنة عند ست درجات مختلفة على الأقل وقرأت جهد الخرج وكتبته بنفسك. رسم الجهد ضد الإضاءة أعطى خطًا ميله حساسية المنتج "+out.value.toFixed(3)+" mV/lux ضد قيمة التصميم المقبولة "+out.accepted.toFixed(2)+" بنسبة خطأ "+err.toFixed(2)+" بالمئة، ومقطعه جهد الظلام. قرار الإطلاق ببطاقة المواصفة المعلنة قبل القياس: حساسية لا تقل عن 1.10 mV/lux وجهد ظلام لا يزيد عن 30 mV، فالنموذج الذي لا يبلغ حد الحساسية يحتاج إعادة تصميم مهما دقّت معايرته. الدرس الختامي: المنتج قانون فيزيائي مضافًا إليه معايرة ومواصفة وقرار إطلاق بمعيار مقاس، وهو ما بنيته عبر مئة وعشرين تجربة من الكتاب إلى السوق.";},
 explainEn:function(out,err,sm){return "You calibrated "+sm.nameEn+" against stated illuminances at six different values at least, reading and typing the output voltage yourself. Plotting voltage against illuminance gave a line whose slope is product sensitivity "+out.value.toFixed(3)+" mV/lux against the accepted design value "+out.accepted.toFixed(2)+", an error of "+err.toFixed(2)+" percent, its intercept the dark voltage. The launch decision follows the specification card stated before measurement: sensitivity at least 1.10 mV/lux and dark voltage at most 30 mV, so a prototype below the sensitivity limit needs redesign however precise its calibration. The capstone lesson: a product is a physical law plus calibration, a specification and a launch decision by measured criterion, which is what you built across one hundred and twenty experiments from book to market.";},
 reportCols:{x:["الإضاءة E (lux)","Illuminance E (lux)"],read:["جهد الخرج (mV)","Output voltage (mV)"]},
 instr:{
  aimAr:"معايرة نموذج حساس ضوء أولي واستخراج حساسيته وجهد ظلامه من خط جهد الخرج ضد الإضاءة، والحكم على جاهزيته للإطلاق.",
  aimEn:"To calibrate a prototype light sensor, extracting its sensitivity and dark voltage from the output voltage against illuminance line, and judge its launch readiness.",
  ideaAr:"المنتج الحقيقي ليس قانونًا في كتاب بل قانونًا مضافًا إليه حساسية مقاسة وجهد ظلام معروف ومواصفة مكتوبة وحد قبول. حساس الضوء يحوّل الإضاءة إلى جهد خطيًا في مدى عمله، والمعايرة مقابل مصدر معلن تفصل الحساسية ميلًا عن جهد الظلام مقطعًا، كما تعلمت في أكاديمية أدوات القياس في أول الطريق.",
  ideaEn:"A real product is not a law in a book but a law plus measured sensitivity, known dark voltage, a written specification and an acceptance limit. The light sensor converts illuminance to voltage linearly in its working range, and calibration against a stated source separates sensitivity as slope from dark voltage as intercept, as you learned in the measuring instruments academy at the road start.",
  worksAr:"الإضاءة معلنة على مصدرها من الظلام إلى 800 لوكس، وجهد الخرج يُقرأ لأقرب 1 mV. حساسية التصميم الحقيقية وجهد الظلام مخفيان حتى الاستخراج، وبطاقة المواصفة معلنة في المشهد قبل القياس: حساسية لا تقل عن 1.10 mV/lux وجهد ظلام لا يزيد عن 30 mV، وبها قرار الإطلاق.",
  worksEn:"Illuminance is stated on its source from darkness to 800 lux, and output voltage read to the nearest 1 mV. The true design sensitivity and dark voltage are hidden until extraction, and the specification card is stated in the scene before measurement: sensitivity at least 1.10 mV/lux and dark voltage at most 30 mV, which decides launch.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها في المشهد أو القائمة، والإضاءة من وسادتي + و− أو بسحب المشهد أو من القائمة الجانبية، والتسجيل يفتح الكيباد لتكتب جهد الخرج كما قرأته.",
  movesEn:"Everything is by hand: power from its switch in the scene or the menu, illuminance from the + and − pads, by dragging the scene, or from the side menu, and recording opens the keypad to type the output voltage as read.",
  stepsAr:["بدّل النموذج الأولي من قائمة العينات في الدوك، وصفوف كل نموذج محفوظة كما تركتها، وإكمال أي نموذج واحد يكفي.",
   "شغّل الطاقة بلمس مفتاحها في المشهد حتى يعرض عداد الخرج جهد نموذجك الأولي.",
   "اضبط الإضاءة المعلنة من الوسادات أو القائمة بدءًا من الظلام، ولاحظ نافذة الحساس تسطع مع الإضاءة.",
   "اقرأ جهد الخرج واكتبه بالكيباد، وكرر عند ست إضاءات مختلفة على الأقل موزعة من الظلام إلى 800 لوكس؛ فالإضاءة المكررة مستبعدة وسببها مسمّى، والتسجيل والطاقة مطفأة مرفوض وسببها مسمّى.",
   "افتح لوحة الرسم والاستخراج: جهد الخرج ضد الإضاءة وخط ميله الحساسية ومقطعه جهد الظلام وقرار الإطلاق، ثم اضغط زر الإنهاء."],
  stepsEn:["Switch the prototype from the dock sample popover; every prototype keeps its own preserved rows, and completing any one prototype is enough.",
   "Switch the power on by tapping its switch in the scene until the output meter shows your prototype voltage.",
   "Set the stated illuminance from the pads or the menu starting from darkness, watching the sensor window brighten with illuminance.",
   "Read the output voltage and type it on the keypad, repeating at six different illuminances at least spread from darkness to 800 lux; a repeated illuminance is excluded with its cause named, and recording with the power off is refused with its cause named.",
   "Open the graph and extraction panel: output voltage against illuminance with a line whose slope is sensitivity, intercept dark voltage and the launch decision, then press the finish button."],
  extractAr:"من أرقامك أنت: خط جهد الخرج ضد الإضاءة ميله حساسية المنتج ومقطعه جهد الظلام، وتقارن الحساسية بقيمة التصميم المقبولة ونسبة الخطأ والتصحيح من 100، وقرار الإطلاق بحدّي بطاقة المواصفة المعلنة: حساسية 1.10 mV/lux على الأقل وجهد ظلام 30 mV على الأكثر.",
  extractEn:"From your own numbers: the output voltage against illuminance line has slope product sensitivity and intercept dark voltage; sensitivity is compared with the accepted design value, with percentage error, grading out of 100 and the launch decision by the two stated specification card limits: sensitivity at least 1.10 mV/lux and dark voltage at most 30 mV.",
  watchAr:"أخطاء شائعة: إطلاق منتج بلا معايرة مقابل مرجع معلن. والحكم على الحساسية من نقطة واحدة تخلط جهد الظلام بالميل. ونسيان قياس الظلام نفسه فلا يعرف المقطع. وكتابة مواصفة بلا حد قبول مقاس، فقرار الإطلاق يصبح رأيًا لا قياسًا. وتجاوز مدى الخطية فيتشبع الحساس وينحني الخط.",
  watchEn:"Common mistakes: launching a product with no calibration against a stated reference. Judging sensitivity from one point mixing dark voltage with slope. Forgetting to measure darkness itself so the intercept is unknown. Writing a specification with no measured acceptance limit, making the launch decision an opinion not a measurement. Exceeding the linear range so the sensor saturates and the line bends."},
 prep:{
  methodAr:["شغّل الطاقة واضبط الإضاءة المعلنة بدءًا من الظلام.","اقرأ جهد خرج النموذج الأولي واكتبه بالكيباد.","كرر عند ست إضاءات متباعدة وارسم الجهد ضد الإضاءة واستخرج الحساسية من الميل وقرر الإطلاق."],
  methodEn:["Switch the power on and set the stated illuminance starting from darkness.","Read the prototype output voltage and type it on the keypad.","Repeat at six spread illuminances, plot voltage against illuminance, extract sensitivity from the slope and decide launch."],
  objAr:["تحويل قانون فيزيائي إلى مواصفة منتج قابلة للقياس.","فصل حساسية الحساس عن جهد ظلامه بالمعايرة.","اتخاذ قرار إطلاق بمعيار مقاس لا بانطباع."],
  objEn:["Turn a physical law into a measurable product specification.","Separate sensor sensitivity from its dark voltage by calibration.","Make a launch decision by measured criterion, not impression."],
  princAr:"جهد خرج حساس الضوء يساوي حساسيته في الإضاءة زائد جهد ظلامه، فرسمه ضد الإضاءة المعلنة خط ميله الحساسية ومقطعه جهد الظلام.",
  princEn:"Light sensor output voltage equals its sensitivity times illuminance plus its dark voltage, so plotting it against stated illuminance is a line of slope sensitivity and intercept dark voltage.",
  predQAr:"حساس حساسيته 1.4 mV/lux وجهد ظلامه 18 mV. خرجه عند إضاءة 400 لوكس؟",
  predQEn:"A sensor of sensitivity 1.4 mV/lux and dark voltage 18 mV. Its output at 400 lux?",
  predOptsAr:["578 mV","560 mV بإهمال الظلام","418 mV"],
  predOptsEn:["578 mV","560 mV neglecting darkness","418 mV"],
  predVerdAr:["توقعك: 578 mV، وهو الصواب: 1.4×400 + 18 يساوي 578 مليفولت.",
   "توقعك: إهمال الظلام. جهد الظلام جزء من كل قراءة، وإهماله يفسد قياسات الإضاءة الخافتة خاصة.",
   "توقعك: 418 mV. هذا جمع الإضاءة والجهد بلا ضرب في الحساسية، والوحدات تفضح الخطأ."],
  predVerdEn:["Your prediction: 578 mV, and that is right: 1.4×400 + 18 equals 578 millivolts.",
   "Your prediction: neglecting darkness. Dark voltage is part of every reading, and neglecting it corrupts dim-light measurements especially.",
   "Your prediction: 418 mV. That adds illuminance and voltage without multiplying by sensitivity, and the units expose the error."],
  guideAr:"هدفك حساسية منتجك من ميل رسم جهد الخرج ضد الإضاءة المعلنة، وجهد الظلام من المقطع، وقرار الإطلاق ببطاقة المواصفة المعلنة في المشهد.",
  guideEn:"Your goal is your product sensitivity from the slope of output voltage against stated illuminance, dark voltage from the intercept, and the launch decision by the specification card stated in the scene.",
  guideExAr:"افتح لوحة الرسم والاستخراج لترى نقاطك والخط وخطوات التعويض للحساسية وجهد الظلام وقرار الإطلاق.",
  guideExEn:"Open the graph and extraction panel to see your points, the line and the substitution steps for sensitivity, dark voltage and the launch decision."},
 theory:{
  sAr:"بين قانون في كتاب ومنتج في سوق مسافة اسمها الهندسة: مواصفة مكتوبة بأرقام، ونموذج أولي يقاس مقابل مرجع معلن، وميزانية عدم يقين تقول كم تثق برقمك، وحد قبول يقرر الإطلاق أو إعادة التصميم. حساس الضوء في هذه التجربة يلخص الرحلة كلها: فيزياؤه من تجارب الضوء والاستشعار، ومعايرته من أكاديمية القياس أول الطريق، وقراره من عادة المنصة كلها أن النتيجة ميل خط من قراءاتك أنت لا رقم جاهز. مئة وعشرون تجربة صنعت هذا الحكم، والمنتج الآن منتجك.",
  sEn:"Between a law in a book and a product in a market lies a distance called engineering: a specification written in numbers, a prototype measured against a stated reference, an uncertainty budget saying how much you trust your number, and an acceptance limit deciding launch or redesign. The light sensor in this experiment summarises the whole journey: its physics from the light and sensing experiments, its calibration from the measurement academy at the road start, and its decision from the platform whole habit that the result is a line slope from your own readings, not a ready number. One hundred and twenty experiments built this judgement, and the product is now yours.",
  fx:"V_{out} = S\\,E + V_{dark} \\qquad S = \\dfrac{\\Delta V_{out}}{\\Delta E}",
  fpAr:"جهد الخرج حساسية المنتج في الإضاءة زائد جهد الظلام، والحساسية تغير جهد الخرج على تغير الإضاءة",
  fpEn:"Output voltage is product sensitivity times illuminance plus dark voltage, and sensitivity is change in output voltage over change in illuminance",
  dAr:"الإضاءة معلنة على مصدرها باللوكس من الظلام إلى 800، وجهد الخرج يُقرأ لأقرب 1 mV. حساسية التصميم الحقيقية وجهد الظلام مخفيان حتى الاستخراج ويختلفان بين النماذج الثلاثة، وإكمال أي نموذج واحد يحقق الهدف. بطاقة المواصفة معلنة قبل القياس لا بعده: حساسية لا تقل عن 1.10 mV/lux وجهد ظلام لا يزيد عن 30 mV، فمن لم يبلغ الحدّين يحتاج إعادة معايرة أو تصميم ولو كانت معايرته دقيقة.",
  dEn:"Illuminance is stated on its source in lux from darkness to 800, and output voltage read to the nearest 1 mV. True design sensitivity and dark voltage are hidden until extraction and differ among the three prototypes, and completing any one prototype meets the goal. The specification card is stated before measurement, not after it: sensitivity at least 1.10 mV/lux and dark voltage at most 30 mV, so a prototype missing either limit needs recalibration or redesign however precise its calibration.",
  derAr:"اشتقاق فصل الحساسية عن الظلام: خرج الحساس مجموع إشارة ضوئية تتناسب مع الإضاءة وتيار ظلام حراري ثابت لا يعرف الضوء. عند إضاءة صفر يبقى جهد الظلام وحده، وعند إضاءات متباعدة ميل الخط هو الحساسية وحدها، فالمعايرة بخط كامل تفصل ما تخلطه نقطة واحدة. ميزانية عدم اليقين تجمع أصغر تدريج العداد وتشتت القراءات وعدم يقين مصدر الإضاءة المعلن، وميل خط نقاط متباعدة أصغر عدم يقين من أي نسبة نقطية.",
  derEn:"Deriving the separation of sensitivity from darkness: sensor output is a light signal proportional to illuminance plus a constant thermal dark current that knows no light. At zero illuminance dark voltage alone remains, and at spread illuminances the line slope is sensitivity alone, so full-line calibration separates what one point mixes. The uncertainty budget gathers meter least count, reading scatter and stated illuminance source uncertainty, and a spread-points line slope carries smaller uncertainty than any point ratio.",
  expAr:"مثال محلول خطوة بخطوة: نموذج حساسيته 1.35 mV/lux وجهد ظلامه 18 mV. عند الظلام خرجه 18 mV، وعند 800 لوكس خرجه 1.35×800 + 18 = 1098 mV. الميل بين النقطتين (1098−18)/800 = 1.35 وهو الحساسية نفسها، والمقطع 18 mV جهد الظلام. لو حكمت من نقطة 100 لوكس وحدها لوجدت الخرج 153 mV ونسبة نقطية 1.53 تبالغ في الحساسية بخلط الظلام فيها.",
  expEn:"Worked example, step by step: a prototype of sensitivity 1.35 mV/lux and dark voltage 18 mV. In darkness its output is 18 mV, and at 800 lux output is 1.35×800 + 18 = 1098 mV. Slope between the points (1098−18)/800 = 1.35, the sensitivity itself, and intercept 18 mV the dark voltage. Judging from the 100 lux point alone you would find output 153 mV and a point ratio 1.53 overstating sensitivity by mixing darkness into it.",
  aAr:"افتراضات النموذج وحدوده: خطية الحساس في مدى المعايرة، فخارجه يتشبع الخرج وينحني الخط. وجهد ظلام ثابت مع الحرارة، وهو في الحقيقة يتضاعف تقريبًا كل عشر درجات، فمواصفة منتج حقيقي تذكر حرارة الاختبار. ومصدر إضاءة معلن بدقة أعلى من المنتج المُعايَر. داخل هذه الحدود قرار الإطلاق بمعيار مقاس هو ما يميز منتجًا من نموذج عرض.",
  aEn:"Assumptions and limits: sensor linearity in the calibration range; outside it output saturates and the line bends. Dark voltage constant with temperature, while in truth it roughly doubles every ten degrees, so a real product specification states test temperature. An illuminance source stated more accurately than the product being calibrated. Inside these limits a launch decision by measured criterion is what distinguishes a product from a display model.",
  mAr:"أخطاء شائعة: إطلاق بلا معايرة مرجعية. وحساسية من نقطة واحدة. ومواصفة بلا حد قبول. ونسيان جهد الظلام عند الإضاءة الخافتة حيث يهيمن. واعتبار نجاح نموذج واحد نجاح خط إنتاج، والمنتج الحقيقي يحتاج تكرارية عبر وحدات كثيرة لا بطلًا واحدًا.",
  mEn:"Common mistakes: launching with no reference calibration. Sensitivity from one point. A specification with no acceptance limit. Forgetting dark voltage at dim illuminance where it dominates. Taking one prototype success as production-line success; a real product needs repeatability across many units, not one hero."},
 quiz:[
  ["حساس حساسيته 1.1 mV/lux وجهد ظلامه 12 mV. خرجه عند 500 لوكس؟",["562 mV","550 mV","512 mV"],0,"الخرج 1.1×500 + 12 = 562 مليفولت."],
  ["ليه قرار الإطلاق بحد قبول معلن قبل القياس؟",["لأن المعيار بعد رؤية النتيجة يتحرك ليناسبها فيفسد الحكم","لأن المواصفة سرية","لأن القياس يخاف المعايير"],0,"حد القبول المسبق يجعل القرار قياسًا، أما تحريكه بعد النتيجة فيجعله تبريرًا."],
  ["جهد ظلام حساس كبير نسبيًا. أين يفسد قياسه أكثر؟",["عند الإضاءة الخافتة حيث يقارن بالإشارة","عند الإضاءة الساطعة","لا يفسد أبدًا"],0,"عند الخفوت إشارة الضوء صغيرة وجهد الظلام الثابت يهيمن على القراءة."],
  ["ميل خط خرج الحساس ضد الإضاءة يمثل؟", ["الحساسية بوحدة mV/lux", "جهد الظلام", "أقصى إضاءة"], 0, "الميل تغير الخرج لكل وحدة إضاءة."],
  ["خرج الحساس في الظلام التام يمثل؟", ["جهد الظلام، تقاطع الخط", "الحساسية", "صفرًا دائمًا"], 0, "عند E = 0 يبقى جهد الظلام وهو التقاطع."]],
 quizEn:[
  ["A sensor of sensitivity 1.1 mV/lux and dark voltage 12 mV. Its output at 500 lux?",["562 mV","550 mV","512 mV"],0,"Output 1.1×500 + 12 = 562 millivolts."],
  ["Why a launch decision by an acceptance limit stated before measurement?",["A criterion after seeing the result moves to suit it and corrupts the judgement","The specification is secret","Measurement fears criteria"],0,"A prior acceptance limit makes the decision a measurement; moving it after the result makes it a justification."],
  ["A sensor dark voltage is relatively large. Where does it corrupt measurement most?",["At dim illuminance where it rivals the signal","At bright illuminance","It never corrupts"],0,"In dim light the light signal is small and constant dark voltage dominates the reading."],
  ["The slope of sensor output against illuminance is?", ["Sensitivity in mV/lux", "Dark voltage", "Maximum illuminance"], 0, "Slope is output change per unit illuminance."],
  ["Sensor output in complete darkness is?", ["The dark voltage, the line intercept", "The sensitivity", "Always zero"], 0, "At E = 0 only the dark voltage remains, the intercept."]],
 choice:{q:"نموذج حساسيته 0.85 mV/lux وجهد ظلامه 14 mV. خرجه عند 800 لوكس؟",opts:["694 mV","680 mV","810 mV"],ans:0,
  ex:"الخرج 0.85×800 + 14 = 694 مليفولت."},
 choiceEn:{q:"A prototype of sensitivity 0.85 mV/lux and dark voltage 14 mV. Its output at 800 lux?",opts:["694 mV","680 mV","810 mV"],ans:0,
  ex:"Output 0.85×800 + 14 = 694 millivolts."}
});
})();
