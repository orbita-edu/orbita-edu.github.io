
"use strict";
(function(){
var O=window.__ORB101,L=O.L,H=O.H,disp=O.disp,psuBox=O.psuBox;
var WK=window.ORB_WAVE_KIT;
window.__ORB101_EXPS=window.__ORB101_EXPS||[];
var EXPS=window.__ORB101_EXPS;

/* ================= 107: Counters and flip-flops ================= */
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
   xMin:0,xMax:100,yMin:-100,yMax:1000,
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
  ["ليه لا تكفي معايرة عند حرارة واحدة؟",["لأن الحمام يسخن ببطء","لأن الحساسية والإزاحة مجهولان لا ينفصلان بمعادلة واحدة","لأن الفولتميتر يخطئ"],1,"نقطة واحدة معادلة واحدة بمجهولين؛ النقاط المتباعدة تفصل الميل عن المقطع."],
  ["حساسية حساس 10 mV/°C وارتفعت الحرارة 30 °C. تغير الخرج؟", ["300 mV", "30 mV", "3.0 V"], 0, "ΔV = الحساسية × ΔT = 10×30 = 300 mV."],
  ["تقاطع خط المعايرة مع محور الجهد يمثل؟", ["جهد الخرج عند صفر درجة مئوية", "الحساسية", "أقصى حرارة"], 0, "الميل هو الحساسية والتقاطع هو خرج الصفر."]],
 quizEn:[
  ["A sensor of sensitivity 10 mV per degree and zero offset gives output at 25 degrees?",["250 mV","25 mV","10 mV"],0,"Output = 10×25 = 250 mV."],
  ["A sensor outputs 207 mV at 20 degrees and 783 mV at 80 degrees; its sensitivity is?",["9.6 mV per degree","10.35 mV per degree","15 mV per degree"],0,"Slope = (783−207)/(80−20) = 9.6 mV per degree."],
  ["Why does calibration at one temperature not suffice?",["The bath heats slowly","Sensitivity and offset are two unknowns inseparable by one equation","The voltmeter errs"],1,"One point is one equation in two unknowns; spread points separate slope from intercept."],
  ["Sensitivity 10 mV/°C and temperature rises 30 °C. Output change?", ["300 mV", "30 mV", "3.0 V"], 0, "ΔV = sensitivity × ΔT = 10×30 = 300 mV."],
  ["The calibration line intercept on the voltage axis is?", ["The output at 0 °C", "The sensitivity", "The maximum temperature"], 0, "Slope is sensitivity; intercept is the zero-degree output."]],
 choice:{q:"حساس حساسيته 10.4 mV/°C وإزاحته −10 mV. خرجه عند 50 درجة؟",opts:["510 mV","520 mV","500 mV"],ans:0,
  ex:"الخرج = 10.4×50 − 10 = 510 mV."},
 choiceEn:{q:"A sensor of sensitivity 10.4 mV per degree and offset −10 mV gives output at 50 degrees?",opts:["510 mV","520 mV","500 mV"],ans:0,
  ex:"Output = 10.4×50 − 10 = 510 mV."}
});
})();
