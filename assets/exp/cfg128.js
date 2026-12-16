"use strict";
/* Book-course experiment 128 (added 2026-12-13): full bench on the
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
 n:128,lab:"كهربية ومغناطيسية",lvl:1,spec:"electronics",bookTag:"Power Electronics · Buck",
 titleAr:"محول خافض Buck: دورة العمل وجهد الخرج",
 titleEn:"Buck Converter: Duty Cycle and Output Voltage",
 goalAr:"تشغّل محولًا خافضًا بمصدر مخفي الجهد وتضبط دورة عمل المفتاح على نسب معلنة متباعدة، وتقرأ جهد الخرج على الفولتميتر وتكتبه بنفسك. ترسم جهد الخرج مقابل دورة العمل ككسر فيخرج ميل الخط بجهد المصدر المخفي، وتقارنه بالمقبول.",
 goalEn:"Run a buck converter from a source of hidden voltage and set the switch duty cycle over well-spread stated percentages, read the output voltage and type it yourself. Plot output voltage against duty cycle as a fraction: the slope is the hidden source voltage, compared with the accepted value.",
 topicsAr:["التحويل بالتبديل ودورة العمل", "المحث والمكثف يرشحان النبضات", "جهد الخرج يساوي الدورة في الدخل", "استخراج جهد المصدر من ميل خط"],
 formula:"V_{out} = D\\,V_{in}",
 settings:[10, 20, 30, 40, 50, 60, 70, 80, 90],setShort:"D",fmtX:function(x){return x.toFixed(0)+" %";},
 setTitleAr:"دورة العمل",setTitleEn:"Duty cycle",
 readTitle:"Output voltage",readUnit:"V",readMin:0,readMax:30,res:0.01,scatter:0.003,
 samples:[
  {key:"a",v:12,nameAr:"المصدر أ",nameEn:"Source A"},
  {key:"b",v:18,nameAr:"المصدر ب",nameEn:"Source B"},
  {key:"c",v:24,nameAr:"المصدر ج",nameEn:"Source C"},
 ],
 trueRead:function(sm,x){return sm.v*(x/100);},
 pt:function(r){return{x:r.x/100,y:r.read};},
 graph:{xAr:"دورة العمل D",xEn:"Duty cycle D",yAr:"جهد الخرج V (V)",yEn:"Output voltage V (V)",xMin:0,xMax:1,yMin:0,yMax:24,xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(0);}},
 graphIntroAr:" : جهد الخرج ضد دورة العمل",graphIntroEn:" : output voltage against duty cycle",
 colsAr:["القياس", "دورة العمل D (%)", "جهد الخرج V (V)", "V/D (V)", "الحالة", ""],colsEn:["Run", "Duty cycle D (%)", "Output voltage V (V)", "V/D (V)", "Status", ""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(2),(r.read/Math.max(r.x/100,0.01)).toFixed(2)];},
 tableAr:"، والدورة من ضبطك والجهد من كتابتك أنت، والرسم الجهد ضد الدورة ككسر وميله جهد المصدر.",tableEn:", duty cycle from your setting and voltage typed by you, the graph of voltage against duty fraction whose slope is the source voltage.",
 gateHintAr:"وزّع دورة العمل من 10 إلى 90 بالمئة حتى تظهر خطية الخرج كاملة.",gateHintEn:"Spread duty cycle from 10 to 90 percent so output linearity shows fully.",
 ariaAr:"مساحة عمل المحول الخافض: مفتاح ومحث ومكثف وحمل وفولتميتر. شغّل الطاقة، واضبط دورة العمل، واقرأ الجهد واكتبه.",ariaEn:"The buck converter workspace: switch, inductor, capacitor, load and voltmeter. Switch on, set duty cycle, read voltage and type it.",
 hintAr:"شغّل الطاقة، واضبط دورة العمل، واقرأ جهد الخرج واكتبه عند ست نسب مختلفة على الأقل.",hintEn:"Switch the power on, set the duty cycle, read the output voltage and type it at six different percentages at least.",
 keypadAr:"اقرأ جهد الخرج لأقرب 0.01 V واكتبه بنفسك.",keypadEn:"Read the output voltage to the nearest 0.01 V and type it yourself.",
 scene:function(p,b,sm,st){
   var s="";var onw=st.x*2.2;
   s+=H.box(p,30,110,150,110,"DC SOURCE","hidden Vin");s+=H.led(105,196,st.on,"#5ef2c0");
   s+=H.chip(p,230,110,120,84,"SWITCH");
   s+=txt(290,222,"D = "+st.x+" %","#f0b93e",13);
   s+='<rect x="230" y="240" width="220" height="16" fill="#20262d" stroke="#9fb0bd"/>'
     +'<rect x="230" y="240" width="'+onw+'" height="16" fill="#5ef2c0" opacity="'+(st.on?0.95:0.25)+'"/>';
   s+=H.box(p,400,110,150,84,"L + C FILTER","smooths pulses");
   s+=H.wire(180,150,230,150,"#5ef2c0")+H.wire(350,150,400,150,"#5ef2c0")+H.wire(550,150,600,150,"#5ef2c0");
   s+=H.box(p,560,110,110,110,"LOAD","R");
   s+=disp(p,430,318,240,104,"VOLTMETER · Vout",st.on?st.read.toFixed(2):"- -","V · LC 0.01 V");
   s+=H.box(p,30,318,350,64,L("المفتاح يقطع والمحث ينعّم","SWITCH CHOPS, INDUCTOR SMOOTHS"),L("المتوسط يساوي الدورة في الدخل","average equals duty times input"));
   s+=psuBox(p,st.on);return s;
 },
 fromFit:function(fit,sm){return{sym:"Vin",value:fit.slope,unit:"V",accepted:sm.v};},
 xrows:function(fit,out,sm){return[
   ["ميل خط جهد الخرج ضد دورة العمل","The slope of output voltage against duty cycle","slope = "+fit.slope.toFixed(3)+" V"],
   ["مقطع الخط، وهو صفر نظريًا","The intercept, theoretically zero","intercept = "+fit.inter.toFixed(3)],
   ["التعويض: جهد المصدر من الميل","Substituting: source voltage from the slope","Vin = "+out.value.toFixed(2)+" V"]];},
 explainAr:function(out,err,sm){return "غيّرت دورة العمل وقرأت جهد الخرج وكتبته بنفسك عند ست نسب مختلفة على الأقل. رسم الجهد ضد الدورة ككسر أعطى خطًا ميله جهد المصدر "+out.value.toFixed(2)+" V ضد المقبول "+out.accepted+" V بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: التبديل السريع مع الترشيح يصنع جهدًا متوسطًا يتحكم فيه زمن التوصيل.";},
 explainEn:function(out,err,sm){return "You varied the duty cycle and read and typed the output voltage yourself at six different percentages at least. Plotting voltage against duty fraction gave a line whose slope is the source voltage "+out.value.toFixed(2)+" V against the accepted "+out.accepted+" V, an error of "+err.toFixed(2)+" percent. The lesson: fast switching with filtering makes an average voltage controlled by on-time.";},
 reportCols:{x:["دورة العمل D (%)","Duty cycle D (%)"],read:["جهد الخرج V (V)","Output voltage V (V)"]},
 instr:{
  aimAr:"استخراج جهد مصدر مخفي من ميل خط جهد خرج محول خافض ضد دورة العمل.",
  aimEn:"To extract a hidden source voltage from the slope of buck output voltage against duty cycle.",
  ideaAr:"المفتاح يصل المصدر بالحمل جزءًا D من كل دورة، والمحث والمكثف ينعّمان النبضات، فيصبح متوسط جهد الخرج D مضروبًا في جهد الدخل.",
  ideaEn:"The switch connects the source to the load for a fraction D of each cycle, and inductor and capacitor smooth the pulses, so average output voltage is D times input voltage.",
  worksAr:"دورة العمل معلنة بالنسبة المئوية وتحوّلها لكسر في الرسم، وجهد المصدر مخفي، والفولتميتر يعرض الخرج لأقرب جزء من مئة فولت.",
  worksEn:"Duty cycle is stated in percent and converted to a fraction for the graph, source voltage is hidden, and the voltmeter shows output to the nearest hundredth of a volt.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها، والدورة من الوسادات أو القائمة، والقراءة بالكيباد.",
  movesEn:"Everything is by hand: power from its switch, duty cycle from pads or menu, reading on the keypad.",
  extractAr:"من أرقامك أنت: الجهد ضد الدورة ككسر خط يمر بالأصل ميله جهد المصدر، تقارنه بالمقبول ودرجة من مئة.",
  extractEn:"From your own numbers: voltage against duty fraction is a line through the origin of slope the source voltage, compared out of 100.",
  watchAr:"أخطاء شائعة: رسم الجهد ضد النسبة المئوية مباشرة فيخرج الميل أصغر بمئة مرة، والظن أن الخافض يرفع الجهد.",
  watchEn:"Common mistakes: plotting voltage against percent directly so the slope is a hundred times too small, and thinking a buck converter raises voltage.",
  stepsAr:["شغّل الطاقة ولاحظ شريط دورة العمل يمتلئ بقدر النسبة.", "اضبط دورة العمل على نسب من 10 إلى 90 بالمئة.", "اقرأ جهد الخرج واكتبه عند كل نسبة.", "افتح الرسم: الجهد ضد الدورة ككسر وميله جهد المصدر، ثم أنهِ."],
  stepsEn:["Switch on and watch the duty bar fill by the percentage.", "Set duty cycle over percentages from 10 to 90.", "Read the output voltage and type it at each percentage.", "Open the graph: voltage against duty fraction, slope the source voltage, then finish."]},
 prep:{
  methodAr:["شغّل الطاقة واضبط دورة العمل.", "اقرأ جهد الخرج واكتبه.", "كرر عند ست نسب متباعدة ثم استخرج جهد المصدر من الميل."],methodEn:["Switch on and set the duty cycle.", "Read the output voltage and type it.", "Repeat at six spread percentages, then extract source voltage from the slope."],
  objAr:["فهم التحويل بالتبديل ودورة العمل.", "قياس خطية الخرج مع الدورة واستخراج جهد المصدر."],objEn:["Understand switching conversion and duty cycle.", "Measure output linearity with duty and extract source voltage."],
  princAr:"جهد خرج المحول الخافض المثالي يساوي دورة العمل ككسر مضروبة في جهد الدخل، فرسمه ضد الدورة خط ميله جهد الدخل.",princEn:"Ideal buck output voltage equals duty fraction times input voltage, so plotting it against duty gives a line of slope the input voltage.",
  predQAr:"محول خافض دخله 20 V ودورته 25 بالمئة. الخرج المثالي؟",predQEn:"Buck converter input 20 V, duty 25 percent. Ideal output?",
  predOptsAr:["5 V", "15 V", "25 V"],predOptsEn:["5 V", "15 V", "25 V"],
  predVerdAr:["توقعك: 5 V، وهو الصواب ربع الدخل.", "توقعك: 15 V، وهذا ثلاثة أرباع الدخل أي دورة 75 بالمئة.", "توقعك: 25 V، والخافض لا يتجاوز دخله أبدًا."],predVerdEn:["Your prediction: 5 V, right, a quarter of input.", "Your prediction: 15 V; that is three quarters, duty 75 percent.", "Your prediction: 25 V, but a buck never exceeds its input."],
  guideAr:"هدفك جهد المصدر المخفي من ميل رسم الخرج ضد دورة العمل ككسر.",guideEn:"Your goal is the hidden source voltage from the slope of output against duty fraction.",
  guideExAr:"افتح لوحة الرسم لترى الخط وخطوات تعويض جهد المصدر.",guideExEn:"Open the graph panel to see the line and source substitution."},
 theory:{
  sAr:"إلكترونيات القدرة لا تحرق الفائض في مقاومة كما المنظم الخطي، بل تقطع الجهد بسرعة عالية وترشح النبضات، فتصل الكفاءة فوق تسعين بالمئة ويتحكم زمن التوصيل في الخرج.",
  sEn:"Power electronics does not burn excess in a resistor like a linear regulator; it chops voltage at high speed and filters the pulses, reaching efficiency above ninety percent with on-time controlling the output.",
  fx:"V_{out} = D\\,V_{in}",
  fpAr:"جهد خرج المحول الخافض المثالي في التوصيل المستمر يساوي دورة العمل مضروبة في جهد الدخل، فالدورة ربع تعني خرجًا ربع الدخل.",
  fpEn:"Ideal buck output voltage in continuous conduction equals duty cycle times input voltage, so quarter duty means quarter input at the output.",
  dAr:"جهد كل مصدر مخفي وتستخرجه من الميل، والدورة معلنة بالنسبة وتحوّل لكسر، والخرج يقرأ لأقرب جزء من مئة فولت.",
  dEn:"Each source voltage is hidden and extracted from the slope; duty is stated in percent and converted to a fraction, output read to the nearest hundredth of a volt.",
  derAr:"الاشتقاق: توازن فولت-ثانية المحث عبر الدورة يفرض أن متوسط جهده صفر، فيساوي الخرج متوسط جهد عقدة التبديل وهو D في الدخل.",
  derEn:"Derivation: inductor volt-second balance over a cycle forces its average voltage to zero, so output equals the average switch-node voltage, D times input.",
  expAr:"مثال محلول: دخل 24 V ودورة 50 بالمئة يعطيان خرجًا 12 V، ودورة 25 بالمئة تعطي 6 V بنفس المصدر.",
  expEn:"Worked example: 24 V input at 50 percent duty gives 12 V output, and 25 percent duty gives 6 V from the same source.",
  aAr:"افتراضات النموذج: مفتاح ودايود مثاليان، وتوصيل مستمر لتيار المحث، وتموّج خرج مهمل بعد الترشيح.",
  aEn:"Model assumptions: ideal switch and diode, continuous inductor current conduction, and negligible output ripple after filtering.",
  mAr:"أخطاء شائعة: الخلط بين الخافض والرافع Boost، واستعمال النسبة المئوية بدل الكسر في القانون فيكبر الخرج مئة مرة.",
  mEn:"Common mistakes: confusing buck with boost, and using percent instead of fraction in the law making output a hundred times too large."},
 quiz:[["دورة عمل تعني؟", ["كسر زمن التوصيل من الدورة", "تردد التبديل", "جهد الخرج"], 0, "زمن التوصيل على الفترة الكلية."], ["دخل 18 V ودورة ثلث. الخرج المثالي؟", ["6 V", "12 V", "54 V"], 0, "ثلث 18 يساوي 6."], ["وظيفة المحث والمكثف؟", ["تنعيم النبضات لمتوسط ثابت", "رفع الجهد", "عكس القطبية"], 0, "مرشح تمرير منخفض للقدرة."], ["ميل خط الخرج ضد الدورة ككسر هو؟", ["جهد الدخل", "جهد الخرج", "التردد"], 0, "الميل جهد المصدر نفسه."], ["كفاءة المحول الخافض عادة؟", ["فوق 90 بالمئة", "نحو 50 بالمئة", "أقل من الخطي"], 0, "التبديل لا يحرق الفائض."]],
 quizEn:[["Duty cycle means?", ["Fraction of period switched on", "Switching frequency", "Output voltage"], 0, "On-time over total period."], ["Input 18 V, duty one third. Ideal output?", ["6 V", "12 V", "54 V"], 0, "A third of 18 is 6."], ["Inductor and capacitor do what?", ["Smooth pulses to a steady average", "Raise voltage", "Reverse polarity"], 0, "A low-pass power filter."], ["Slope of output against duty fraction is?", ["Input voltage", "Output voltage", "Frequency"], 0, "Slope is the source voltage itself."], ["Typical buck efficiency?", ["Above 90 percent", "About 50 percent", "Below linear"], 0, "Switching does not burn the excess."]],
 choice:{"q": "محول خافض دخله 12 V ودورته 75 بالمئة. الخرج المثالي؟", "opts": ["9 V", "3 V", "16 V"], "ans": 0, "ex": "ثلاثة أرباع 12 يساوي 9 V."},
 choiceEn:{"q": "Buck input 12 V, duty 75 percent. Ideal output?", "opts": ["9 V", "3 V", "16 V"], "ans": 0, "ex": "Three quarters of 12 is 9 V."}
});
})();
