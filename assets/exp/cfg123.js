"use strict";
/* Book-course experiment 123 (added 2026-12-13): full bench on the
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
 n:123,lab:"كهربية ومغناطيسية",lvl:1,spec:"electronics",bookTag:"Floyd · Zener",
 titleAr:"منظم زينر: تثبيت الجهد والمقاومة الديناميكية",
 titleEn:"Zener Regulator: Voltage Stabilization",
 goalAr:"تغذّي منظم زينر بتيار دخل تضبطه على درجات متباعدة، وتقرأ جهد الخرج المثبّت على الفولتميتر وتكتبه بنفسك. ترسم جهد الخرج مقابل تيار الدخل فيخرج مقطع الخط بجهد زينر وميله الصغير بالمقاومة الديناميكية، وتقارن جهد زينر بالمقبول.",
 goalEn:"Feed a Zener regulator with an input current you step over well-spread values, read the stabilized output voltage and type it yourself. Plot output voltage against input current: the intercept is the Zener voltage and the small slope the dynamic resistance; compare the Zener voltage with the accepted value.",
 topicsAr:["انهيار زينر العكسي", "تثبيت الجهد بالزينر", "المقاومة الديناميكية الصغيرة", "استخراج جهد زينر من مقطع خط"],
 formula:"V_{out} = V_Z + r_z I",
 settings:[5, 10, 15, 20, 25, 30, 35, 40],setShort:"I",fmtX:function(x){return x.toFixed(0)+" mA";},
 setTitleAr:"تيار الدخل",setTitleEn:"Input current",
 readTitle:"Output voltage",readUnit:"V",readMin:0,readMax:15,res:0.01,scatter:0.0012,
 samples:[
  {key:"a",v:5.1,nameAr:"الزينر أ",nameEn:"Zener A"},
  {key:"b",v:6.2,nameAr:"الزينر ب",nameEn:"Zener B"},
  {key:"c",v:9.1,nameAr:"الزينر ج",nameEn:"Zener C"},
 ],
 trueRead:function(sm,x){return sm.v+8*(x/1000);},
 pt:function(r){return{x:r.x/1000,y:r.read};},
 graph:{xAr:"تيار الدخل I (A)",xEn:"Input current I (A)",yAr:"جهد الخرج V (V)",yEn:"Output voltage V (V)",xMin:0,xMax:0.045,yMin:4,yMax:10,xFmt:function(v){return v.toFixed(3);},yFmt:function(v){return v.toFixed(1);}},
 graphIntroAr:" : جهد الخرج ضد تيار الدخل",graphIntroEn:" : output voltage against input current",
 colsAr:["القياس", "تيار الدخل I (mA)", "جهد الخرج V (V)", "الميل التقريبي", "الحالة", ""],colsEn:["Run", "Input current I (mA)", "Output voltage V (V)", "Approx. slope", "Status", ""],
 rowCells:function(r,i){return[i+1,r.x,r.read.toFixed(2),(r.read/Math.max(r.x,1)).toFixed(3)];},
 tableAr:"، والتيار من ضبطك والجهد من كتابتك أنت، والرسم الجهد ضد التيار ومقطعه جهد زينر.",tableEn:", the current from your setting and voltage typed by you, the graph of voltage against current whose intercept is the Zener voltage.",
 gateHintAr:"وزّع التيار من 5 إلى 40 mA حتى يظهر ثبات الجهد رغم تغير التيار ثمانية أضعاف.",gateHintEn:"Spread current from 5 to 40 mA so voltage constancy shows despite an eightfold current change.",
 ariaAr:"مساحة عمل منظم زينر: مصدر ومقاومة سلسلة وزينر وفولتميتر. شغّل الطاقة، واضبط التيار، واقرأ الجهد واكتبه.",ariaEn:"The Zener regulator workspace: source, series resistor, Zener and voltmeter. Switch on, set current, read voltage and type it.",
 hintAr:"شغّل الطاقة، واضبط تيار الدخل، واقرأ جهد الخرج واكتبه عند ستة تيارات مختلفة على الأقل.",hintEn:"Switch the power on, set the input current, read the output voltage and type it at six different currents at least.",
 keypadAr:"اقرأ جهد الخرج لأقرب 0.01 V واكتبه بنفسك.",keypadEn:"Read the output voltage to the nearest 0.01 V and type it yourself.",
 scene:function(p,b,sm,st){
   var s="";
   s+=H.box(p,30,120,150,110,"DC SOURCE","variable");s+=H.led(105,196,st.on,"#5ef2c0");
   s+=H.wire(180,160,250,160,"#5ef2c0")+H.wire(180,210,250,210,"#9fb0bd");
   s+=H.box(p,250,118,150,84,"SERIES R","drops the excess");
   s+=H.chip(p,280,250,90,64,"ZENER");
   s+=txt(325,240,"reverse breakdown","#f0b93e",11.5);
   s+=H.wire(400,160,470,160,"#5ef2c0")+H.wire(470,160,470,250,"#5ef2c0");
   s+=disp(p,430,286,240,104,"VOLTMETER · Vout",st.on?st.read.toFixed(2):"— —","V · LC 0.01 V");
   s+=H.box(p,30,318,350,64,L("الجهد ثابت والتيار يتغير","VOLTAGE HOLDS, CURRENT VARIES"),"I = "+st.x+" mA");
   s+=psuBox(p,st.on);return s;
 },
 fromFit:function(fit,sm){return{sym:"VZ",value:fit.inter,unit:"V",accepted:sm.v};},
 xrows:function(fit,out,sm){return[
   ["ميل الخط، وهو المقاومة الديناميكية","The slope, the dynamic resistance","slope = "+fit.slope.toFixed(2)+" Ω"],
   ["مقطع الخط عند تيار صفر","The intercept at zero current","intercept = "+fit.inter.toFixed(3)],
   ["التعويض: جهد زينر من المقطع","Substituting: Zener voltage from the intercept","VZ = "+out.value.toFixed(2)+" V"]];},
 explainAr:function(out,err,sm){return "غيّرت تيار الدخل وقرأت جهد الخرج وكتبته بنفسك عند ستة تيارات مختلفة على الأقل. رسم الجهد ضد التيار أعطى خطًا شبه أفقي مقطعه جهد زينر "+out.value.toFixed(2)+" V ضد المقبول "+out.accepted+" V بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: انهيار زينر يثبّت الجهد وميله الصغير مقاومته الديناميكية.";},
 explainEn:function(out,err,sm){return "You varied the input current and read and typed the output voltage yourself at six different currents at least. Plotting voltage against current gave a near-horizontal line whose intercept is the Zener voltage "+out.value.toFixed(2)+" V against the accepted "+out.accepted+" V, an error of "+err.toFixed(2)+" percent. The lesson: Zener breakdown holds the voltage and its small slope is the dynamic resistance.";},
 reportCols:{x:["تيار الدخل I (mA)","Input current I (mA)"],read:["جهد الخرج V (V)","Output voltage V (V)"]},
 instr:{
  aimAr:"استخراج جهد زينر من مقطع خط الجهد ضد التيار وفهم تثبيت الجهد.",
  aimEn:"To extract the Zener voltage from the intercept of voltage against current and understand stabilization.",
  ideaAr:"الدايود العادي يحجب العكسي، لكن زينر مصمم لينهار عكسيًا عند جهد محدد فيمرر تيارًا متغيرًا بجهد شبه ثابت، وهو أساس منظمات الجهد البسيطة.",
  ideaEn:"An ordinary diode blocks reverse bias, but a Zener is designed to break down in reverse at a set voltage, passing varying current at near-constant voltage: the basis of simple regulators.",
  worksAr:"مقاومة السلسلة تسقط فائض جهد المصدر، وتيار الدخل معلن بالميللي أمبير، والفولتميتر يعرض جهد الخرج لأقرب جزء من مئة فولت.",
  worksEn:"The series resistor drops the excess source voltage, input current is stated in milliamps, and the voltmeter shows output voltage to the nearest hundredth of a volt.",
  movesAr:"كل شيء بيدك: الطاقة من مفتاحها، والتيار من الوسادات أو القائمة، والقراءة بالكيباد.",
  movesEn:"Everything is by hand: power from its switch, current from pads or menu, reading on the keypad.",
  extractAr:"من أرقامك أنت: خط شبه أفقي مقطعه جهد زينر وميله المقاومة الديناميكية، تقارن الجهد بالمقبول ودرجة من مئة.",
  extractEn:"From your own numbers: a near-horizontal line whose intercept is the Zener voltage and slope the dynamic resistance, compared out of 100.",
  watchAr:"أخطاء شائعة: الظن أن الجهد ثابت تمامًا فالميل الصغير حقيقي، وتشغيل الزينر أماميًا فيتصرف كدايود عادي.",
  watchEn:"Common mistakes: thinking voltage is perfectly constant when the small slope is real, and forward-biasing the Zener so it acts as an ordinary diode.",
  stepsAr:["شغّل الطاقة ولاحظ جهد الخرج يستقر قرب قيمة ثابتة.", "اضبط تيار الدخل على درجات من 5 إلى 40 mA.", "اقرأ جهد الخرج واكتبه عند كل تيار.", "افتح الرسم: الجهد ضد التيار ومقطعه جهد زينر، ثم أنهِ."],
  stepsEn:["Switch the power on and watch output voltage settle near a constant.", "Set input current over steps from 5 to 40 mA.", "Read the output voltage and type it at each current.", "Open the graph: voltage against current, intercept the Zener voltage, then finish."]},
 prep:{
  methodAr:["شغّل الطاقة واضبط تيار الدخل.", "اقرأ جهد الخرج واكتبه.", "كرر عند ستة تيارات متباعدة ثم استخرج جهد زينر من المقطع."],methodEn:["Switch on and set the input current.", "Read the output voltage and type it.", "Repeat at six spread currents, then extract Zener voltage from the intercept."],
  objAr:["فهم انهيار زينر العكسي.", "قياس تثبيت الجهد واستخراج جهد زينر."],objEn:["Understand reverse Zener breakdown.", "Measure stabilization and extract the Zener voltage."],
  princAr:"جهد الخرج يساوي جهد زينر زائد المقاومة الديناميكية في التيار، فرسمه ضد التيار خط مقطعه جهد زينر.",princEn:"Output voltage equals Zener voltage plus dynamic resistance times current, so plotting it against current gives a line with intercept the Zener voltage.",
  predQAr:"ضاعفت تيار منظم زينر مثالي. جهد الخرج؟",predQEn:"You double the current of an ideal Zener regulator. Output voltage?",
  predOptsAr:["يبقى ثابتًا تقريبًا", "يتضاعف", "ينخفض للنصف"],predOptsEn:["Stays nearly constant", "Doubles", "Halves"],
  predVerdAr:["توقعك: ثابت تقريبًا، وهو الصواب فهذا عمل المنظم.", "توقعك: يتضاعف، وهذا مقاومة عادية لا زينر.", "توقعك: ينخفض للنصف، ولا سبب فيزيائي لذلك."],predVerdEn:["Your prediction: nearly constant, right; that is the regulator's job.", "Your prediction: doubles; that is an ordinary resistor, not a Zener.", "Your prediction: halves, with no physical reason."],
  guideAr:"هدفك جهد زينر من مقطع رسم الجهد ضد التيار، والميل الصغير مقاومته الديناميكية.",guideEn:"Your goal is the Zener voltage from the intercept of voltage against current; the small slope is its dynamic resistance.",
  guideExAr:"افتح لوحة الرسم لترى الخط شبه الأفقي وخطوات تعويض جهد زينر.",guideExEn:"Open the graph panel to see the near-horizontal line and Zener substitution."},
 theory:{
  sAr:"أشباه الموصلات تسمح بتصميم دايود ينهار عكسيًا عند جهد دقيق دون أن يتلف، ما دام التيار محدودًا بمقاومة سلسلة. هذا الانهيار المضبوط هو قلب منظم الجهد.",
  sEn:"Semiconductors allow a diode designed to break down in reverse at a precise voltage without damage, provided current is limited by a series resistor. This controlled breakdown is the heart of the voltage regulator.",
  fx:"V_{out} = V_Z + r_z I",
  fpAr:"جهد الخرج يساوي جهد زينر زائد حاصل ضرب المقاومة الديناميكية الصغيرة في تيار الزينر، فكلما صغرت المقاومة كان التثبيت أحسن.",
  fpEn:"Output voltage equals Zener voltage plus the small dynamic resistance times Zener current; the smaller that resistance, the better the stabilization.",
  dAr:"جهد زينر مخفي لكل عينة وتستخرجه من المقطع، والتيار معلن بالميللي أمبير، والجهد يقرأ لأقرب جزء من مئة فولت.",
  dEn:"Each sample's Zener voltage is hidden and extracted from the intercept; current is stated in milliamps and voltage read to the nearest hundredth of a volt.",
  derAr:"الاشتقاق: قرب نقطة التشغيل يقرب منحنى الزينر بخط مستقيم ميله المقاومة الديناميكية ومقطعه عند التيار صفر جهد الانهيار نفسه.",
  derEn:"Derivation: near the operating point the Zener curve is approximated by a straight line whose slope is the dynamic resistance and whose zero-current intercept is the breakdown voltage itself.",
  expAr:"مثال محلول: زينر 6.2 V بمقاومة ديناميكية 8 Ω عند تيار 25 mA يعطي خرجًا 6.2 زائد 0.20 يساوي 6.40 V.",
  expEn:"Worked example: a 6.2 V Zener with 8 ohm dynamic resistance at 25 mA gives output 6.2 plus 0.20, that is 6.40 V.",
  aAr:"افتراضات النموذج: تيار فوق تيار الركبة دائمًا، وحرارة ثابتة، ومقاومة ديناميكية ثابتة في مدى القياس.",
  aEn:"Model assumptions: current always above the knee current, constant temperature, and constant dynamic resistance over the measurement range.",
  mAr:"أخطاء شائعة: إهمال مقاومة السلسلة فيحترق الزينر، والخلط بين جهد الانهيار وجهد التشغيل الأمامي 0.7 V.",
  mEn:"Common mistakes: omitting the series resistor so the Zener burns, and confusing breakdown voltage with the 0.7 V forward voltage."},
 quiz:[["وظيفة مقاومة السلسلة مع الزينر؟", ["تحديد التيار وإسقاط الفائض", "رفع الجهد", "عكس القطبية"], 0, "تحمي الزينر وتسقط فائض المصدر."], ["ميل خط الجهد ضد التيار هو؟", ["المقاومة الديناميكية", "جهد زينر", "القدرة"], 0, "الميل وحدته أوم."], ["زينر 5.1 V ومقاومة ديناميكية 10 Ω عند 20 mA. الخرج؟", ["5.30 V", "5.10 V", "7.10 V"], 0, "5.1 زائد 0.20 يساوي 5.30."], ["الزينر يعمل في أي انحياز للتنظيم؟", ["العكسي عند الانهيار", "الأمامي", "بلا انحياز"], 0, "الانهيار العكسي المضبوط."], ["مقطع الخط عند تيار صفر هو؟", ["جهد زينر", "المقاومة", "تيار الركبة"], 0, "المقطع هو جهد الانهيار."]],
 quizEn:[["Role of the series resistor with a Zener?", ["Limit current and drop excess", "Raise voltage", "Reverse polarity"], 0, "It protects the Zener and drops source excess."], ["Slope of voltage against current is?", ["Dynamic resistance", "Zener voltage", "Power"], 0, "Slope has units of ohms."], ["5.1 V Zener, 10 ohm dynamic, at 20 mA. Output?", ["5.30 V", "5.10 V", "7.10 V"], 0, "5.1 plus 0.20 is 5.30."], ["A regulating Zener works in which bias?", ["Reverse breakdown", "Forward", "No bias"], 0, "Controlled reverse breakdown."], ["Intercept at zero current is?", ["Zener voltage", "Resistance", "Knee current"], 0, "The intercept is breakdown voltage."]],
 choice:{"q": "زينر 9.1 V بمقاومة ديناميكية 5 Ω عند 40 mA. الخرج؟", "opts": ["9.30 V", "9.10 V", "11.10 V"], "ans": 0, "ex": "9.1 زائد 0.20 يساوي 9.30 V."},
 choiceEn:{"q": "9.1 V Zener, 5 ohm dynamic, at 40 mA. Output?", "opts": ["9.30 V", "9.10 V", "11.10 V"], "ans": 0, "ex": "9.1 plus 0.20 is 9.30 V."}
});
})();
