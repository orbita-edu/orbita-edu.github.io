
"use strict";
(function(){
var W2=window.__ORB_W2,L=W2.L;
var EXAMPLES=[
{id:"blink",t:L("وميض الليد","Blink LED"),comps:[["led",13]],
 code:"// Blink: أول برنامج في عالم أردوينو\nvoid setup() {\n  pinMode(13, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(500);\n  digitalWrite(13, LOW);\n  delay(500);\n}\n"},
{id:"fade",t:L("خفتان PWM","PWM fade"),comps:[["led",9]],
 code:"// PWM: سطوع تدريجي\nvoid setup() {\n  pinMode(9, OUTPUT);\n}\nvoid loop() {\n  for (int b = 0; b <= 255; b += 5) {\n    analogWrite(9, b);\n    delay(30);\n  }\n  for (int b = 255; b >= 0; b -= 5) {\n    analogWrite(9, b);\n    delay(30);\n  }\n}\n"},
{id:"button",t:L("زر يتحكم في ليد","Button controls LED"),comps:[["led",13],["button",2]],
 code:"// INPUT_PULLUP: الزر المفتوح HIGH، والمضغوط LOW\nvoid setup() {\n  pinMode(13, OUTPUT);\n  pinMode(2, INPUT_PULLUP);\n}\nvoid loop() {\n  int pressed = digitalRead(2) == LOW;\n  digitalWrite(13, pressed ? HIGH : LOW);\n  delay(20);\n}\n"},
{id:"servo",t:L("مقاومة متغيرة تحرك سيرفو","Potentiometer moves servo"),comps:[["pot","A0"],["servo",9]],
 code:"#include <Servo.h>\nServo arm;\nvoid setup() {\n  arm.attach(9);\n  Serial.begin(9600);\n}\nvoid loop() {\n  int raw = analogRead(A0);\n  int angle = map(raw, 0, 1023, 0, 180);\n  arm.write(angle);\n  Serial.println(angle);\n  delay(50);\n}\n"},
{id:"night",t:L("مصباح ليلي بحساس ضوء","LDR night light"),comps:[["ldr","A1"],["led",13]],
 code:"void setup() {\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  int light = analogRead(A1);\n  Serial.println(light);\n  if (light < 400) {\n    digitalWrite(13, HIGH);\n  } else {\n    digitalWrite(13, LOW);\n  }\n  delay(100);\n}\n"},
{id:"ultra",t:L("إنذار مسافة بالموجات فوق الصوتية","Ultrasonic distance alarm"),comps:[["ultrasonic",7],["buzzer",10]],
 code:"const int trigPin = 7;\nconst int echoPin = 8;\nconst int buzzerPin = 10;\nvoid setup() {\n  pinMode(trigPin, OUTPUT);\n  pinMode(echoPin, INPUT);\n  pinMode(buzzerPin, OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  digitalWrite(trigPin, LOW);\n  delayMicroseconds(2);\n  digitalWrite(trigPin, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(trigPin, LOW);\n  long echoUs = pulseIn(echoPin, HIGH);\n  long distCm = echoUs / 58;\n  Serial.println(distCm);\n  if (distCm > 0 && distCm < 30) {\n    tone(buzzerPin, 880);\n  } else {\n    noTone(buzzerPin);\n  }\n  delay(100);\n}\n"},
{id:"robot",t:L("محركا روبوت: أمام ودوران","Robot motors: forward and turn"),comps:[["motor",5],["motor",6]],
 code:"// D5 وD6 إشارتا PWM إلى سائق المحرك، والمحركان يأخذان قدرتهما من تغذية مناسبة عبر السائق\nconst int leftEnable = 5;\nconst int rightEnable = 6;\nvoid setup() {\n  pinMode(leftEnable, OUTPUT);\n  pinMode(rightEnable, OUTPUT);\n}\nvoid loop() {\n  analogWrite(leftEnable, 180);\n  analogWrite(rightEnable, 180);\n  delay(1500);\n  analogWrite(leftEnable, 60);\n  analogWrite(rightEnable, 200);\n  delay(700);\n}\n"}
];
var UNITS=[
{t:L("أساسيات أردوينو","Arduino basics"),src:"Arduino Starter Kit · Monk, Programming Arduino",
 lessons:[L("اللوحة والأطراف الرقمية والتناظرية","Board, digital and analog pins"),
  L("setup وloop وبنية الاسكتش","setup, loop and sketch structure"),
  L("الإخراج الرقمي ووميض الليد","Digital output and blinking")],ex:"blink"},
{t:L("الإدخال والتحكم","Input and control"),src:"Arduino Starter Kit",
 lessons:[L("الأزرار والمقاومات الساحبة","Buttons and pull resistors"),
  L("PWM والتحكم في السطوع والسرعة","PWM, brightness and speed control"),
  L("القراءة التناظرية والمقاومة المتغيرة","Analog reading and potentiometers")],ex:"servo"},
{t:L("الحساسات","Sensors"),src:"Monk: Programming Arduino",
 lessons:[L("حساس الضوء LDR","LDR light sensor"),
  L("حساس المسافة بالموجات فوق الصوتية","Ultrasonic distance sensor"),
  L("الشاشة التسلسلية وتصحيح الأخطاء","Serial monitor and debugging")],ex:"ultra"},
{t:L("المحركات والروبوتات","Motors and robotics"),src:"Arduino Robotics",
 lessons:[L("محرك السيرفو وزاويته","Servo motors and angle"),
  L("محركات DC والتحكم التفاضلي","DC motors and differential drive"),
  L("تتبع الخط بحساسين","Line following with two sensors")],ex:"robot"}
,
{t:L("الاتصال والمكتبات وحفظ البيانات","Communication, libraries and data storage"),src:"Monk: Programming Arduino, Ch. 8–11",
 lessons:[L("الاتصال التسلسلي وسرعة البود","Serial communication and baud rate"),
  L("بروتوكول I2C والحساسات الرقمية","I2C protocol and digital sensors"),
  L("ذاكرة EEPROM وحفظ البيانات","EEPROM memory and data storage")],ex:"blink"},
{t:L("الطاقة والمقاطعات واللاسلكي","Power, interrupts and wireless"),src:"Monk: Programming Arduino, Ch. 12–15",
 lessons:[L("استهلاك الطاقة وعمر البطارية","Power consumption and battery life"),
  L("المقاطعات وارتداد المفاتيح","Interrupts and switch bounce"),
  L("الإشارة اللاسلكية RSSI والمسافة","Wireless RSSI and distance")],ex:"robot"}
];
var COMPDEF={
 led:{ar:"ليد LED",en:"LED",pins:"d"},servo:{ar:"محرك سيرفو",en:"Servo",pins:"d"},
 buzzer:{ar:"جرس",en:"Buzzer",pins:"d"},motor:{ar:"محرك DC",en:"DC motor",pins:"d"},
 button:{ar:"زر ضغط",en:"Pushbutton",pins:"d"},ultrasonic:{ar:"حساس مسافة",en:"Ultrasonic",pins:"d"},
 ldr:{ar:"حساس ضوء LDR",en:"LDR sensor",pins:"a"},pot:{ar:"مقاومة متغيرة",en:"Potentiometer",pins:"a"}
};
var ARD_QUIZZES=
[[{q:L("طرف تناظري على 2.5V من مرجع 5V قراءة ADC تقريبًا؟","Analog pin 2.5 V of 5 V ref: ADC about?"),o:[L("255","255"),L("512","512"),L("1023","1023"),L("128","128")],a:1,why:L("نصف المدى يعني نحو 512.","Half scale means about 512.")},{q:L("setup تعمل؟","setup() runs?"),o:[L("كل حلقة","Every loop"),L("مرة واحدة عند البدء","Once at start"),L("عند الضغط فقط","Only on press"),L("أبدًا","Never")],a:1,why:L("setup للتهيئة مرة واحدة.","setup initializes once.")},{q:L("digitalWrite HIGH على Uno يعني تقريبًا؟","digitalWrite HIGH on Uno is about?"),o:[L("0 V","0 V"),L("3.3 V","3.3 V"),L("5 V","5 V"),L("12 V","12 V")],a:2,why:L("منطق Uno خمسة فولت.","Uno logic is 5 V.")},{q:L("pinMode قبل digitalWrite وظيفتها؟","pinMode before digitalWrite does what?"),o:[L("تحدد اتجاه الطرف","Sets pin direction"),L("تزيد الجهد","Raises voltage"),L("توقف الكود","Stops code"),L("تمسح الذاكرة","Clears memory")],a:0,why:L("الطرف يجب أن يعلن خرجًا.","Pin must be declared output.")}],[{q:L("مقاومة سحب لأعلى تجعل الزر المفتوح يقرأ؟","Pull-up makes open button read?"),o:[L("LOW","LOW"),L("HIGH","HIGH"),L("عائمًا","Floating"),L("تناظريًا","Analog")],a:1,why:L("السحب يثبت العقدة عند 5V.","Pull-up holds node at 5 V.")},{q:L("analogWrite بقيمة 255 يعني دورة؟","analogWrite 255 means duty?"),o:[L("0%","0%"),L("50%","50%"),L("100%","100%"),L("25%","25%")],a:2,why:L("255 هو الكامل.","255 is full scale.")},{q:L("مقاومة متغيرة في منتصفها على 5V تعطي ADC؟","Potentiometer mid-way on 5 V gives ADC?"),o:[L("0","0"),L("512 تقريبًا","About 512"),L("1023","1023"),L("255","255")],a:1,why:L("نصف الجهد نصف العدات.","Half voltage, half counts.")},{q:L("analogRead يرجع مدى؟","analogRead returns range?"),o:[L("0–255","0–255"),L("0–1023","0–1023"),L("0–5","0–5"),L("0–100","0–100")],a:1,why:L("ADC عشر بتات.","10-bit ADC.")}],[{q:L("LDR في ضوء أقوى مقاومته؟","LDR in stronger light: resistance?"),o:[L("أكبر","Higher"),L("أصغر","Lower"),L("ثابتة","Constant"),L("لا نهائية","Infinite")],a:1,why:L("حاملات أكثر تعني مقاومة أقل.","More carriers, less resistance.")},{q:L("صدى فوق صوتي 580µs يعني بعدًا تقريبًا؟","580 µs echo means distance about?"),o:[L("1 cm","1 cm"),L("10 cm","10 cm"),L("100 cm","100 cm"),L("580 cm","580 cm")],a:1,why:L("58µs لكل سنتيمتر ذهابًا وعودة.","58 µs per cm round trip.")},{q:L("Serial.begin(9600) تحدد؟","Serial.begin(9600) sets?"),o:[L("سرعة الباود","Baud rate"),L("جهد الطرف","Pin voltage"),L("حجم الذاكرة","Memory size"),L("سرعة المحرك","Motor speed")],a:0,why:L("9600 بت في الثانية.","9600 bits per second.")},{q:L("حساس مسافة يقيس مباشرة؟","Ultrasonic sensor directly measures?"),o:[L("المسافة","Distance"),L("زمن الصدى","Echo time"),L("الحرارة","Temperature"),L("الضوء","Light")],a:1,why:L("المسافة تحسب من الزمن.","Distance is computed from time.")}],[{q:L("نبضة سيرفو 1500µs تعني زاوية تقريبًا؟","1500 µs servo pulse means angle about?"),o:[L("0°","0°"),L("90°","90°"),L("180°","180°"),L("45°","45°")],a:1,why:L("المنتصف بين 1000 و2000.","Midpoint of 1000–2000.")},{q:L("محركان بسرعتين مختلفتين يجعلان الروبوت؟","Two motors at different speeds make robot?"),o:[L("يقف","Stop"),L("يدور نحو الأبطأ","Turn toward slower"),L("يطير","Fly"),L("يستقيم دائمًا","Always straight")],a:1,why:L("القيادة التفاضلية تدير بالفرق.","Differential drive turns by difference.")},{q:L("متتبع خط بانحراف أكبر يحتاج تصحيحًا؟","Larger line offset needs correction?"),o:[L("أصغر","Smaller"),L("أكبر","Larger"),L("صفرًا","Zero"),L("عكسيًا دائمًا","Always reversed")],a:1,why:L("التصحيح يتناسب مع الخطأ.","Correction follows error.")},{q:L("PWM لمحرك DC يتحكم أساسًا في؟","DC motor PWM mainly controls?"),o:[L("المتوسط والسرعة","Average voltage and speed"),L("القطبية فقط","Polarity only"),L("الكتلة","Mass"),L("المقاومة","Resistance")],a:0,why:L("الدورة تحدد متوسط الجهد.","Duty sets average voltage.")}],
[{q:L("عند 9600 بود، إرسال 96 بايت يستغرق تقريبًا؟","At 9600 baud, sending 96 bytes takes about?"),o:[L("100 ms","100 ms"),L("10 ms","10 ms"),L("1 s","1 s"),L("960 ms","960 ms")],a:0,why:L("كل بايت 10 بتات: 960 بت ÷ 9600 = 0.1 s.","Each byte is 10 bits: 960 bits ÷ 9600 = 0.1 s.")},
 {q:L("كم سلك إشارة يحتاج ناقل I2C؟","How many signal wires does I2C need?"),o:[L("سلكان: SDA وSCL","Two: SDA and SCL"),L("أربعة","Four"),L("سلك واحد","One"),L("ثمانية","Eight")],a:0,why:L("بيانات وساعة مشتركتان بين كل الأجهزة.","Shared data and clock lines for every device.")}],
[{q:L("بطارية 2000 mAh وحمل 20 mA، العمر النظري؟","2000 mAh battery, 20 mA load: theoretical life?"),o:[L("100 ساعة","100 hours"),L("10 ساعات","10 hours"),L("1000 ساعة","1000 hours"),L("ساعة واحدة","1 hour")],a:0,why:L("t=C/I=2000/20=100 ساعة.","t=C/I=2000/20=100 hours.")},
 {q:L("داخل دالة مقاطعة، ما الذي يجب تجنبه؟","Inside an interrupt routine, what must be avoided?"),o:[L("delay والطباعة التسلسلية","delay and serial printing"),L("زيادة عدّاد","Incrementing a counter"),L("قراءة طرف","Reading a pin"),L("ضبط علم flag","Setting a flag")],a:0,why:L("المقاطعة يجب أن تكون قصيرة حتى لا تفقد أحداثًا.","Interrupts must stay short so events are not lost.")}]
];
UNITS.forEach(function(u,i){u.quiz=ARD_QUIZZES[i];});
W2.buildArduino=function(){
 var scr=W2.makeScreen("scr-arduino");
 scr.innerHTML='<div class="w2-wrap">'+W2.head(
  L("العالم الثالث: أردوينو والروبوتات","World 3: Arduino and Robotics"),
  L("لوحة أردوينو افتراضية بمكونات توصلها بالأطراف، ومحرر كود يفسر اسكتشاتك فعليًا، وشاشة تسلسلية، وروبوت متتبع خط، من الوميض الأول إلى الروبوت.",
    "A virtual Arduino board with components you assign to pins, a code editor that truly interprets your sketches, a serial monitor, and a line-follower robot."))+
 '<div class="bookrow">'+W2.bookCover("bk-arduino","Orbita Book World 3","Programming Arduino",
   L("برمجة أردوينو: من أول وميض إلى الروبوتات","Programming Arduino: from first blink to robotics"),
   "Simon Monk · Arduino Starter Kit")+
 '<div class="bookinfo"><h3>Programming Arduino: Simon Monk</h3><p>'+
  L("الكود الذي تكتبه هنا يُنفذ بمفسر حقيقي: pinMode وdigitalWrite وanalogWrite وdelay وSerial والسيرفو والحساسات كلها تعمل، والأخطاء تظهر لك كما تظهر في بيئة أردوينو. غيّر قيمة ولاحظ أثرها فورًا على المكونات والروبوت.",
    "Code you write here runs on a real interpreter: pinMode, digitalWrite, analogWrite, delay, Serial, servo and sensors all work, and errors surface as they would in the Arduino IDE.")+'</p>'+
 '<div class="flowsteps"><span>'+L("وصّل المكون","Connect")+'</span><span class="flowarrow">←</span><span>'+L("اكتب الكود","Code")+'</span><span class="flowarrow">←</span>'+
 '<span>'+L("شغّل","Run")+'</span><span class="flowarrow">←</span><span>'+L("لاحظ وصحّح","Observe and fix")+'</span></div>'+
 '<p class="small">'+L("الكتاب كاملًا في ٦ وحدات · ١٨ تجربة قياس وعالم حر ختامي · ٧ أمثلة جاهزة · ٨ أنواع مكونات · روبوت متتبع خط تفاعلي.",
    "The whole book in 6 units · 18 measurement benches plus a final free world · 7 ready examples · 8 component types · interactive line-follower robot.")+'</p></div></div>'+
 '<div class="w2-sec"><h3>'+L("وحدات الكتاب","Book units")+'</h3><div class="b-labs">'+
 UNITS.map(function(u,i){
   return '<div class="b-lab" data-unit-card="1" data-book-screen="scr-arduino" data-unit-index="'+i+'" data-quiz-uid="ar'+i+'"><h4>'+L("الوحدة ","Unit ")+(i+1)+": "+u.t+'</h4><div class="src">'+u.src+'</div>'+
    '<ul class="lessons">'+u.lessons.map(function(x){return "<li>"+x+"</li>";}).join("")+'</ul>'+
    '<button type="button" data-ex="'+u.ex+'">'+L("افتح مثال الوحدة","Open unit example")+'</button>'+
    '<button type="button" class="btn" data-chpdf="'+i+'" style="min-height:44px;margin:8px 0">'+
    L("نزّل PDF نظريات دروس الوحدة (بدون الأسئلة)","Download unit lesson-theories PDF (no questions)")+'</button>'+
    W2.quizHTML("ar"+i,u.quiz)+'</div>';
 }).join("")+'</div></div></div>';
 W2.wireBack(scr);W2.wireQuiz(scr,UNITS,"ar");
 /* The Arduino board, code editor and robot live in their own
    Virtual World workspace screen (2026-12-16, Mohamed): entered
    alone, never embedded in the book page. */
 var lab=W2.makeScreen("scr-vworld-arduino");
 lab.innerHTML='<div class="w2-wrap">'+W2.head(
   L("العالم الافتراضي: منضدة أردوينو والروبوتات","The Virtual World: Arduino and robotics bench"),
   L("وصّل أي مكون على طرفه، افحص التوصيل قبل التشغيل، اكتب أي اسكتش وشغّله بمفسر حقيقي، وشاهد النتيجة تعمل أو تخطئ أمامك على اللوحة والشاشة التسلسلية والروبوت.",
     "Connect any component to its pin, check wiring before power, write any sketch and run it on a real interpreter, and watch it work or fail in front of you on the board, serial monitor and robot."),"scr-vworld")+
  '<div class="bench"><div class="b-tools">'+
 '<button type="button" class="run" id="ardRun">'+L("تشغيل الكود","Run code")+'</button>'+
 '<button type="button" id="ardStop">'+L("إيقاف","Stop")+'</button>'+
 EXAMPLES.map(function(e){return '<button type="button" data-ex="'+e.id+'">'+e.t+'</button>';}).join("")+
 '</div><div class="b-msg" id="ardMsg"></div>'+
 '<div class="ard-grid"><div><h3>'+L("اللوحة والمكونات","Board and components")+'</h3>'+
 '<svg id="ardBoard" viewBox="0 0 640 300" style="width:100%;height:auto;background:#073b3f;border-radius:16px" role="img" aria-label="Arduino board"></svg>'+
 '<div class="b-tools" style="margin-top:10px">'+
 Object.keys(COMPDEF).map(function(k){return '<button type="button" data-addcomp="'+k+'">+ '+L(COMPDEF[k].ar,COMPDEF[k].en)+'</button>';}).join("")+
 '</div><div id="ardComps"></div></div>'+
 '<div><h3>'+L("محرر الكود","Code editor")+'</h3>'+
 '<textarea class="ard-code" id="ardCode" spellcheck="false" aria-label="Arduino code"></textarea>'+
 '<h3 style="margin-top:14px">'+L("الشاشة التسلسلية","Serial monitor")+'</h3>'+
 '<div class="ard-serial" id="ardSerial"></div></div></div></div>'+
 '<div class="bench" style="margin-top:16px"><h3>'+L("الروبوت متتبع الخط","Line-follower robot")+'</h3>'+
 '<p class="small">'+L("حساسا خط يقرآن السواد تحت الروبوت، والتحكم التفاضلي يصحح المسار لحظيًا. غيّر السرعة وقوة التصحيح وشاهد الاستقرار أو التذبذب، هذا هو قلب التحكم في الروبوتات.",
   "Two line sensors read the track beneath the robot and differential drive corrects its path live. Change speed and correction gain to see stability or oscillation.")+'</p>'+
 '<canvas id="robotCanvas" width="920" height="420" style="width:100%;height:auto;background:#0a1a1e;border-radius:16px"></canvas>'+
 '<div class="b-tools" style="margin-top:10px">'+
 '<button type="button" id="robotRun" class="run">'+L("تشغيل الروبوت","Run robot")+'</button>'+
 '<span class="small">'+L("السرعة: اسحب بالإيد","Speed: drag by hand")+' <span id="robotSpeed" role="slider" tabindex="0" aria-label="Robot speed" aria-valuemin="20" aria-valuemax="140" aria-valuenow="70" data-value="70" style="display:inline-block;width:130px;height:34px;vertical-align:middle;border:1px solid #2fd4a7;border-radius:17px;background:linear-gradient(90deg,#2fd4a7 42%,#12262a 42%);cursor:ew-resize;touch-action:none"></span> <b id="robotSpeedVal" dir="ltr">70</b></span>'+
 '<span class="small">'+L("قوة التصحيح: اسحب بالإيد","Correction gain: drag by hand")+' <span id="robotGain" role="slider" tabindex="0" aria-label="Correction gain" aria-valuemin="0" aria-valuemax="300" aria-valuenow="130" data-value="130" style="display:inline-block;width:130px;height:34px;vertical-align:middle;border:1px solid #e8a33d;border-radius:17px;background:linear-gradient(90deg,#e8a33d 43%,#12262a 43%);cursor:ew-resize;touch-action:none"></span> <b id="robotGainVal" dir="ltr">1.30</b></span>'+
 '<span class="small" id="robotOut" dir="ltr"></span></div></div>'+'</div>';
 W2.wireBack(lab);
 scr.querySelectorAll("[data-chpdf]").forEach(function(b){
   b.onclick=function(){var i=+b.dataset.chpdf;
     window.__ORB_LOAD_BOOK_BENCH().then(function(ok){
       if(ok)window.__ORB_BOOK_BENCH.printBook("scr-arduino",i,"Programming Arduino: Simon Monk",UNITS[i].t);});};
 });
 /* free world at the very end of the book: units first, then the
    open board, code editor and robot */
 (function(){var wrap=scr.querySelector(".w2-wrap");if(!wrap)return;
   var fh=document.createElement("div");
   fh.innerHTML='<div class="vw-gate"><h3>'+L("العالم الافتراضي: منضدة أردوينو والروبوتات","The Virtual World: Arduino and robotics bench")+'</h3><p>'+
     L("اللوحة والكود والروبوت لك: وصّل أي مكون على طرفه، افحص التوصيل قبل التشغيل، اكتب أي اسكتش، وشاهد النتيجة تعمل أو تخطئ أمامك. الورشة بتفتح لوحدها في شاشتها، مش مفتوحة جوه صفحة الكتاب. وبعد ما توصل منظومتك، ادخل ورشة القياس الختامية وقِس ثابت محرك الروبوت وسرعته القصوى بنفسك وخذ درجتك من 100.",
       "The board, code and robot are yours: connect any component to its pin, check wiring before power, write any sketch, and watch it work or fail in front of you. The workspace opens on its own screen, never embedded in the book page. Then enter the final measurement workspace, measure the robot motor constant and full speed yourself, and take your grade out of 100.")+'</p>'+
     '<div class="vw-gate-btns"><button type="button" class="go" data-vw-gate-extra="scr-vworld-arduino" data-vw-book="scr-arduino">'+
     L("ادخل العالم الافتراضي","Enter the Virtual World")+'</button>'+
     '<button type="button" class="alt" data-arduino-freebench>'+
     L("ورشة القياس الختامية ودرجتها","Final measurement workspace and its grade")+'</button></div></div>';
   var fb=fh.querySelector("[data-arduino-freebench]");
   if(fb)fb.onclick=function(){
     if(window.__ORB_BOOK_GATE&&!window.__ORB_BOOK_GATE.isUnlocked("scr-arduino")){
       window.__ORB_BOOK_GATE.openGate("scr-arduino","");return;}
     window.__ORB_LOAD_BOOK_BENCH().then(function(ok){
       if(ok)window.__ORB_BOOK_BENCH.open("scr-arduino",9,0);});};
   wrap.appendChild(fh);})();
 /* ----- state ----- */
 var comps=[],pinState={},pinModes={},running=false,gen=null,virtualMs=0,waitUntil=0,lastFrame=0;
 var serialBegun=false,serialBaud=0,eepromCells={},wireRx=[],wireTx=[],interruptReg=null,pendingInterrupt=false;
 var PWM_PINS=[3,5,6,9,10,11];
 function pinKey(p){return String(p);}
 function compForPin(p){return comps.find(function(c){return pinKey(c.pin)===pinKey(p);});}
 function analogValue(pin){
   var key=pinKey(pin);
   if(/^A[0-5]$/.test(key))key=key;
   else if(typeof pin==="number"&&pin>=14&&pin<=19)key="A"+(pin-14);
   else throw new Error("analogRead needs an analog pin A0-A5, got "+pin);
   var c=compForPin(key);
   if(c&&(c.type==="ldr"||c.type==="pot"))return Math.round(c.slider*10.23);
   if(c)throw new Error("analogRead("+key+") has no analog sensor wired there");
   return 0;
 }
 function digitalValue(pin){
   var c=compForPin(pin),mode=pinModes[pinKey(pin)];
   if(c&&c.type==="button"){
     if(mode===2)return c.pressed?0:1; /* INPUT_PULLUP */
     if(mode===1)return pinState[pinKey(pin)]?1:0;
     return c.pressed?0:(Math.floor(virtualMs/137)%2); /* floating INPUT */
   }
   return pinState[pinKey(pin)]?1:0;
 }
 function setPin(pin,val,pwm){
   if(pinModes[pinKey(pin)]!==1)
     throw new Error("pin "+pin+" is not OUTPUT: call pinMode("+pin+", OUTPUT) first");
   if(pwm&&PWM_PINS.indexOf(+pin)<0)val=val<128?0:255; /* non-PWM pin: threshold */
   pinState[pinKey(pin)]=pwm?val:(val?255:0);
   var c=compForPin(pin);
   if(c){c.level=pinState[pinKey(pin)]/255;if(c.type==="servo"&&pwm)c.angle=Math.round(val/255*180);}
   renderComps();drawBoard();
 }
 function fmtSerial(v,digits){
   if(typeof v==="string")return v;
   if(typeof v!=="number")return String(v);
   if(digits!=null)return v.toFixed(Math.max(0,Math.min(10,digits)));
   return Number.isInteger(v)?String(v):v.toFixed(2);
 }
 function serialPrint(s){
   var el=lab.querySelector("#ardSerial");
   el.textContent=(el.textContent+s).slice(-3000);
   el.scrollTop=el.scrollHeight;
 }
 /* ----- executor ----- */
 var CONSTS={HIGH:1,LOW:0,OUTPUT:1,INPUT:0,INPUT_PULLUP:2,true:1,false:0,
   RISING:3,FALLING:2,CHANGE:1,DEC:10,HEX:16,BIN:2,
   A0:"A0",A1:"A1",A2:"A2",A3:"A3",A4:"A4",A5:"A5",LED_BUILTIN:13};
 function makeEnv(prog){
   var env={vars:{},fns:prog.fns};
   Object.keys(CONSTS).forEach(function(k){env.vars[k]=CONSTS[k];});
   return env;
 }
 function* evalExpr(e,env){
   switch(e.k){
    case "num":case "str":return e.v;
    case "id":return env.vars[e.name]!=null?env.vars[e.name]:0;
    case "cond":return (yield* evalExpr(e.c,env))?(yield* evalExpr(e.a,env)):(yield* evalExpr(e.b,env));
    case "un":{var v=yield* evalExpr(e.e,env);
      if(e.op==="!")return v?0:1;if(e.op==="-")return -v;if(e.op==="+")return +v;
      if(e.op==="~")return ~v;
      if(e.op==="++"){env.vars[e.e.name]=v+1;return v+1;}
      env.vars[e.e.name]=v-1;return v-1;}
    case "post":{var v2=yield* evalExpr(e.e,env);
      env.vars[e.e.name]=v2+(e.op==="++"?1:-1);return v2;}
    case "assign":{var val=yield* evalExpr(e.value,env);
      var cur=env.vars[e.target.name]||0;
      if(e.op==="+=")val=cur+val;else if(e.op==="-=")val=cur-val;
      else if(e.op==="*=")val=cur*val;else if(e.op==="/=")val=cur/val;
      else if(e.op==="%=")val=cur%val;else if(e.op==="&=")val=cur&val;
      else if(e.op==="|=")val=cur|val;else if(e.op==="^=")val=cur^val;
      else if(e.op==="<<=")val=cur<<val;else if(e.op===">>=")val=cur>>val;
      env.vars[e.target.name]=val;return val;}
    case "bin":{
      if(e.op==="&&"){var l=yield* evalExpr(e.l,env);if(!l)return 0;
        return (yield* evalExpr(e.r,env))?1:0;}
      if(e.op==="||"){var l2=yield* evalExpr(e.l,env);if(l2)return 1;
        return (yield* evalExpr(e.r,env))?1:0;}
      var a=yield* evalExpr(e.l,env),b=yield* evalExpr(e.r,env);
      switch(e.op){
        case "+":return (typeof a==="string"||typeof b==="string")?String(a)+String(b):a+b;
        case "-":return a-b;case "*":return a*b;
        case "/":return b===0?0:a/b;case "%":return b===0?0:a%b;
        case "==":return a==b?1:0;case "!=":return a!=b?1:0;
        case "<":return a<b?1:0;case ">":return a>b?1:0;
        case "<=":return a<=b?1:0;case ">=":return a>=b?1:0;
        case "&":return a&b;case "|":return a|b;case "^":return a^b;
        case "<<":return a<<b;case ">>":return a>>b;
      }return 0;}
    case "call":{
      var args=[];
      for(var i=0;i<e.args.length;i++){
        if(e.name==="attachInterrupt"&&i===1&&e.args[i].k==="id")args.push(e.args[i].name);
        else args.push(yield* evalExpr(e.args[i],env));}
      return yield* callBuiltin(e.name,args,env);}
    case "mcall":{
      var args2=[];
      for(var j=0;j<e.args.length;j++)args2.push(yield* evalExpr(e.args[j],env));
      if(e.obj.name==="Serial"){
        if(e.method==="begin"){serialBegun=true;serialBaud=args2[0]||9600;return 0;}
        if(e.method==="end"){serialBegun=false;return 0;}
        if(e.method==="available")return 0;
        if(e.method==="read")return -1;
        if(!serialBegun)throw new Error("Serial."+e.method+" before Serial.begin(9600)");
        if(e.method==="println")serialPrint(fmtSerial(args2[0]==null?"":args2[0],args2[1])+String.fromCharCode(10));
        else if(e.method==="print")serialPrint(fmtSerial(args2[0]==null?"":args2[0],args2[1]));
        else if(e.method==="write")serialPrint(String.fromCharCode(args2[0]&255));
        return 0;
      }
      if(e.obj.name==="Wire"){
        if(e.method==="begin")return 0;
        if(e.method==="setClock")return 0;
        if(e.method==="beginTransmission"){wireTx=[];return 0;}
        if(e.method==="write"){wireTx.push(args2[0]&255);return 1;}
        if(e.method==="endTransmission")return 0;
        if(e.method==="requestFrom"){
          var n=Math.max(0,Math.min(32,args2[1]||0));wireRx=[];
          for(var wi=0;wi<n;wi++)wireRx.push((args2[0]+wi*7)&255);
          return n;}
        if(e.method==="available")return wireRx.length;
        if(e.method==="read")return wireRx.length?wireRx.shift():-1;
        return 0;
      }
      if(e.obj.name==="EEPROM"){
        var addr=Math.max(0,Math.min(1023,Math.round(args2[0]||0)));
        if(e.method==="read")return eepromCells[addr]==null?255:eepromCells[addr];
        if(e.method==="write"||e.method==="update"){eepromCells[addr]=args2[1]&255;return 0;}
        if(e.method==="length")return 1024;
        return 0;
      }
      /* servo object */
      var servo=env.vars[e.obj.name];
      if(servo&&servo.__servo){
        if(e.method==="attach"){servo.pin=args2[0];pinModes[pinKey(servo.pin)]=1;drawBoard();}
        if(e.method==="write"||e.method==="writeMicroseconds"){
          var us=e.method==="writeMicroseconds"?args2[0]
            :(args2[0]>180?args2[0]:1000+Math.max(0,Math.min(180,args2[0]))/180*1000);
          us=Math.max(544,Math.min(2400,us));servo.us=us;
          servo.angle=Math.round(Math.max(0,Math.min(180,(us-1000)/1000*180)));
          var c=compForPin(servo.pin);
          if(c){c.angle=servo.angle;renderComps();}
          pinState[pinKey(servo.pin)]=Math.round(servo.angle/180*255);drawBoard();}
        if(e.method==="read")return servo.angle||0;
        if(e.method==="detach")servo.pin=null;
        return 0;
      }
      return 0;}
   }
   return 0;
 }
 function* callBuiltin(name,args,env){
   switch(name){
    case "pinMode":pinModes[pinKey(args[0])]=args[1];drawBoard();return 0;
    case "pulseIn":{
      var ultra=comps.find(function(c){return c.type==="ultrasonic";});
      if(!ultra)return 0;
      if(pinModes[pinKey(ultra.pin)]!==1||pinModes[pinKey(args[0])]===1)return 0;
      return Math.round(ultra.slider*58);}
    case "digitalPinToInterrupt":return args[0]===2?0:args[0]===3?1:-1;
    case "attachInterrupt":
      interruptReg={num:args[0],handler:args[1],mode:args[2],env:env};return 0;
    case "detachInterrupt":interruptReg=null;return 0;
    case "digitalWrite":setPin(args[0],args[1],false);return 0;
    case "analogWrite":setPin(args[0],Math.max(0,Math.min(255,args[1])),true);return 0;
    case "digitalRead":return digitalValue(args[0]);
    case "analogRead":return analogValue(args[0]);
    case "delay":yield Math.max(0,args[0]||0);return 0;
    case "delayMicroseconds":yield Math.max(0,(args[0]||0)/1000);return 0;
    case "millis":return Math.round(virtualMs);
    case "micros":return Math.round(virtualMs*1000);
    case "map":return Math.trunc((args[0]-args[1])*(args[4]-args[3])/(args[2]-args[1])+args[3]);
    case "constrain":return Math.max(args[1],Math.min(args[2],args[0]));
    case "min":return Math.min(args[0],args[1]);
    case "max":return Math.max(args[0],args[1]);
    case "abs":return Math.abs(args[0]);
    case "tone":{var c=compForPin(args[0]);if(c){c.freq=args[1];c.level=1;renderComps();}return 0;}
    case "noTone":{var c2=compForPin(args[0]);if(c2){c2.freq=0;c2.level=0;renderComps();}return 0;}
    default:{
      var fn=env.fns[name];
      if(fn){
        var local={vars:Object.create(env.vars),fns:env.fns};
        fn.params.forEach(function(p,i){local.vars[p]=args[i];});
        var r=yield* execBlock(fn.body,local);
        return r&&r.__return!=null?r.__return:0;
      }
      throw new Error("Unknown function: "+name+"()");
    }
   }
 }
 function* execBlock(block,env){
   for(var i=0;i<block.stmts.length;i++){
     var r=yield* execStmt(block.stmts[i],env);
     if(r)return r;
   }
   return null;
 }
 function* execStmt(s,env){
   switch(s.k){
    case "block":return yield* execBlock(s,env);
    case "decl":{
      if(s.type==="Servo")env.vars[s.name]={__servo:true,pin:null};
      else env.vars[s.name]=s.init?(yield* evalExpr(s.init,env)):0;
      return null;}
    case "expr":yield* evalExpr(s.e,env);return null;
    case "if":{
      if(yield* evalExpr(s.c,env))return yield* execStmt(s.then,env);
      if(s.els)return yield* execStmt(s.els,env);
      return null;}
    case "for":{
      if(s.init)yield* execStmt(s.init,env);
      var guard=0;
      while(!s.cond||(yield* evalExpr(s.cond,env))){
        var r=yield* execStmt(s.body,env);
        if(r&&r.__break)break;
        if(r&&r.__return!=null)return r;
        if(s.step)yield* evalExpr(s.step,env);
        if(++guard>100000)throw new Error("Loop too long");
        if(guard%200===0)yield 0;
      }
      return null;}
    case "while":{
      var g2=0;
      while(yield* evalExpr(s.c,env)){
        var r2=yield* execStmt(s.body,env);
        if(r2&&r2.__break)break;
        if(r2&&r2.__return!=null)return r2;
        if(++g2>100000)throw new Error("Loop too long");
        if(g2%200===0)yield 0;
      }
      return null;}
    case "return":return{__return:s.v?(yield* evalExpr(s.v,env)):0};
    case "break":return{__break:true};
    case "continue":return{__continue:true};
   }
   return null;
 }
 function* programGen(prog){
   var env=makeEnv(prog);
   for(var i=0;i<prog.globals.length;i++){
     var g=prog.globals[i];
     if(g.type==="Servo")env.vars[g.name]={__servo:true,pin:null};
     else env.vars[g.name]=g.init?(yield* evalExpr(g.init,env)):0;
   }
   if(prog.fns.setup)yield* execBlock(prog.fns.setup.body,env);
   if(prog.fns.loop){
     for(;;){yield* execBlock(prog.fns.loop.body,env);yield 1;}
   }
 }
 function stopRun(){running=false;gen=null;
   lab.querySelector("#ardRun").textContent=L("تشغيل الكود","Run code");}
 function startRun(){
   var msg=lab.querySelector("#ardMsg");
   try{
     var prog=W2.parseSketch(lab.querySelector("#ardCode").value);
     if(!prog.fns.setup&&!prog.fns.loop)throw new Error("setup() / loop() not found");
     lab.querySelector("#ardSerial").textContent="";
     pinState={};pinModes={};serialBegun=false;serialBaud=0;wireRx=[];wireTx=[];
     interruptReg=null;pendingInterrupt=false;virtualMs=0;waitUntil=0;
     comps.forEach(function(c){c.level=0;c.freq=0;});
     gen=programGen(prog);running=true;
     msg.className="b-msg";msg.textContent="";
     lab.querySelector("#ardRun").textContent=L("الكود يعمل…","Running…");
     renderComps();drawBoard();
   }catch(err){
     running=false;
     msg.textContent=L("خطأ في الكود: ","Code error: ")+err.message;
     msg.className="b-msg show warn";
   }
 }
 (function loop(ts){
   requestAnimationFrame(loop);
   if(!lab.classList.contains("on"))return; /* workshop screen, not the book page */
   var dt=lastFrame?Math.min(50,ts-lastFrame):16;lastFrame=ts;
   if(running&&gen){
     virtualMs+=dt;
     if(pendingInterrupt&&interruptReg){
       pendingInterrupt=false;
       try{
         var hfn=interruptReg.env.fns[interruptReg.handler];
         if(hfn){var hg=execBlock(hfn.body,interruptReg.env),hs=0;
           while(hs++<2000&&!hg.next().done){}}
       }catch(err2){
         var msg2=lab.querySelector("#ardMsg");
         msg2.textContent=L("خطأ أثناء التشغيل: ","Runtime error: ")+err2.message;
         msg2.className="b-msg show warn";stopRun();
       }
     }
     var steps=0;
     while(virtualMs>=waitUntil&&steps<400){
       try{
         var r=gen.next();
         if(r.done){stopRun();break;}
         waitUntil=virtualMs+(r.value||0);
         if(r.value>0)break;
       }catch(err){
         var msg=lab.querySelector("#ardMsg");
         msg.textContent=L("خطأ أثناء التشغيل: ","Runtime error: ")+err.message;
         msg.className="b-msg show warn";stopRun();break;
       }
       steps++;
     }
   }
   drawRobot(dt/1000);
 })(0);
 /* ----- board + components UI ----- */
 function drawBoard(){
   var svg=lab.querySelector("#ardBoard");if(!svg)return;
   var h='<rect x="30" y="40" width="580" height="220" rx="18" fill="#0a6d74" stroke="#2fd4a7" stroke-width="2"/>'+
    '<rect x="250" y="110" width="140" height="80" rx="8" fill="#12262a" stroke="#9fc4ba"/>'+
    '<text x="320" y="145" text-anchor="middle" fill="#eafff6" font-weight="800" font-size="17">ORBita Uno</text>'+
    '<text x="320" y="170" text-anchor="middle" fill="#9fc4ba" font-size="12">ATmega328P</text>'+
    '<circle cx="90" cy="200" r="16" fill="#c0c8cc"/><text x="90" y="235" text-anchor="middle" fill="#c9f5e6" font-size="11">USB</text>';
   for(var d=2;d<=13;d++){
     var x=120+(d-2)*42,on=(pinState[String(d)]||0)>0;
     h+='<circle cx="'+x+'" cy="62" r="11" fill="'+(on?"#f5c542":"#12262a")+'" stroke="#eafff6" stroke-width="1.6"/>'+
        '<text x="'+x+'" y="90" text-anchor="middle" fill="#eafff6" font-size="11" font-weight="700">'+d+'</text>';
   }
   for(var a2=0;a2<=5;a2++){
     var x2=170+a2*52;
     h+='<circle cx="'+x2+'" cy="238" r="11" fill="#12262a" stroke="#6db3f2" stroke-width="1.6"/>'+
        '<text x="'+x2+'" y="226" text-anchor="middle" fill="#c9e6ff" font-size="11" font-weight="700">A'+a2+'</text>';
   }
   var led13=(pinState["13"]||0)/255;
   h+='<circle cx="560" cy="110" r="'+(9+7*led13)+'" fill="'+(led13>0.03?"#ffd75e":"#335")+'"/>'+
      '<text x="560" y="140" text-anchor="middle" fill="#eafff6" font-size="11">L</text>';
   svg.innerHTML=h;
 }
 function pinOptions(type,cur){
   var pins=COMPDEF[type].pins==="a"?["A0","A1","A2","A3","A4","A5"]
     :[2,3,4,5,6,7,8,9,10,11,12,13];
   return pins.map(function(p){return '<option value="'+p+'"'+(String(p)===String(cur)?" selected":"")+'>'+
     (typeof p==="number"?"D"+p:p)+'</option>';}).join("");
 }
 function renderComps(){
   var box=lab.querySelector("#ardComps");if(!box)return;
   box.innerHTML=comps.map(function(c,i){
     var visual="";
     if(c.type==="led")visual='<span class="ard-led" style="background:rgba(255,215,94,'+(0.08+0.92*(c.level||0))+');box-shadow:0 0 '+(34*(c.level||0))+'px rgba(245,197,66,.9)"></span>';
     else if(c.type==="servo")visual='<b dir="ltr">'+Math.round(c.angle||0)+'°</b>';
     else if(c.type==="motor")visual='<b dir="ltr">'+Math.round((c.level||0)*100)+'%</b>';
     else if(c.type==="buzzer")visual='<b dir="ltr">'+(c.freq?c.freq+" Hz":"-")+'</b>';
     else if(c.type==="button")visual='<button type="button" data-press="'+i+'" class="b-btn">'+
       (c.pressed?L("مضغوط","Pressed"):L("اضغط واستمر","Press and hold"))+'</button>';
     else if(c.type==="ldr"||c.type==="pot"||c.type==="ultrasonic"){
       var dmax=c.type==="ultrasonic"?200:100,dpct=Math.round(c.slider/dmax*100);
       visual='<span role="slider" tabindex="0" data-drag="'+i+'" aria-label="'+
         L("اسحب بالإيد","Drag by hand")+'" aria-valuemin="0" aria-valuemax="'+dmax+
         '" aria-valuenow="'+Math.round(c.slider)+'" style="display:inline-block;width:130px;height:34px;vertical-align:middle;border:1px solid #2fd4a7;border-radius:17px;background:linear-gradient(90deg,#2fd4a7 '+
         dpct+'%,#12262a '+dpct+'%);cursor:ew-resize;touch-action:none"></span>'+
         '<b dir="ltr" data-drag-val="'+i+'">'+Math.round(c.slider)+
         (c.type==="ultrasonic"?" cm":"%")+'</b>'+
         '<span class="small">'+L("اسحب بالإيد","drag by hand")+'</span>';}
     var pinLabel=c.type==="ultrasonic"?"Trig":c.type==="motor"?L("إشارة السائق","Driver signal"):L("الطرف","Pin");
     var pinNote=c.type==="ultrasonic"?'<span class="small">Echo '+(+c.pin+1)+'</span>'
       :c.type==="motor"?'<span class="small">'+L("المحرك عبر سائق وتغذية مناسبة","motor via driver and suitable supply")+'</span>'
       :c.type==="led"?'<span class="small">220 Ω</span>':"";
     return '<div class="ard-comp">'+visual+'<b>'+L(COMPDEF[c.type].ar,COMPDEF[c.type].en)+'</b>'+
       '<label class="small">'+pinLabel+' <select data-pin="'+i+'">'+pinOptions(c.type,c.pin)+'</select></label>'+pinNote+
       '<button type="button" data-delcomp="'+i+'" class="b-btn" aria-label="delete">✕</button></div>';
   }).join("")||'<p class="small">'+L("أضف مكونات من الأزرار أعلاه.","Add components from the buttons above.")+'</p>';
   box.querySelectorAll("[data-pin]").forEach(function(sel){
     sel.onchange=function(){var c=comps[+sel.dataset.pin];
       c.pin=isNaN(+sel.value)?sel.value:+sel.value;drawBoard();};});
   box.querySelectorAll("[data-delcomp]").forEach(function(b){
     b.onclick=function(){comps.splice(+b.dataset.delcomp,1);renderComps();drawBoard();};});
   box.querySelectorAll("[data-drag]").forEach(function(el){
     var idx=+el.dataset.drag,c=comps[idx],dmax=c.type==="ultrasonic"?200:100;
     function setDrag(v){
       c.slider=Math.max(0,Math.min(dmax,Math.round(v)));
       el.setAttribute("aria-valuenow",c.slider);
       el.style.background="linear-gradient(90deg,#2fd4a7 "+(c.slider/dmax*100)+"%,#12262a "+(c.slider/dmax*100)+"%)";
       var out=box.querySelector('[data-drag-val="'+idx+'"]');
       if(out)out.textContent=c.slider+(c.type==="ultrasonic"?" cm":"%");
     }
     el.onpointerdown=function(ev){
       el.setPointerCapture(ev.pointerId);
       var rect=el.getBoundingClientRect();
       setDrag((ev.clientX-rect.left)/rect.width*dmax);
       el.onpointermove=function(ev2){
         if(ev2.buttons)setDrag((ev2.clientX-rect.left)/rect.width*dmax);};
     };
     el.onkeydown=function(ev){
       if(ev.key==="ArrowRight"||ev.key==="ArrowUp"){setDrag(c.slider+(dmax>100?2:1));ev.preventDefault();}
       if(ev.key==="ArrowLeft"||ev.key==="ArrowDown"){setDrag(c.slider-(dmax>100?2:1));ev.preventDefault();}
     };
   });
   box.querySelectorAll("[data-press]").forEach(function(b){
     var c=comps[+b.dataset.press];
     b.onpointerdown=function(){c.pressed=true;
       if(interruptReg&&(pinKey(c.pin)==="2"||pinKey(c.pin)==="3"))pendingInterrupt=true;
       renderComps();};
     b.onpointerup=b.onpointerleave=function(){c.pressed=false;renderComps();};});
 }
 function loadExample(id){
   var ex=EXAMPLES.find(function(e){return e.id===id;});if(!ex)return;
   stopRun();
   lab.querySelector("#ardCode").value=ex.code;
   comps=ex.comps.map(function(pair){
     return{type:pair[0],pin:pair[1],level:0,angle:0,freq:0,pressed:false,
       slider:pair[0]==="ultrasonic"?80:50};});
   pinState={};renderComps();drawBoard();
   lab.querySelector("#ardSerial").textContent="";
 }
 lab.querySelectorAll("[data-ex]").forEach(function(b){
   b.onclick=function(){loadExample(b.dataset.ex);
     lab.querySelector("#ardCode").scrollIntoView({behavior:"smooth",block:"center"});};});
 scr.querySelectorAll("[data-ex]").forEach(function(b){
   b.onclick=function(){
     if(window.__ORB_BOOK_GATE&&!window.__ORB_BOOK_GATE.isUnlocked("scr-arduino")){
       window.__ORB_BOOK_GATE.openGate("scr-arduino","");return;}
     loadExample(b.dataset.ex);
     if(typeof showScreen==="function")showScreen("scr-vworld-arduino");};});
 lab.querySelectorAll("[data-addcomp]").forEach(function(b){
   b.onclick=function(){var type=b.dataset.addcomp;
     comps.push({type:type,pin:COMPDEF[type].pins==="a"?"A0":9,level:0,angle:0,freq:0,
       pressed:false,slider:type==="ultrasonic"?80:50});
     renderComps();};});
 lab.querySelector("#ardRun").onclick=startRun;
 lab.querySelector("#ardStop").onclick=stopRun;
 /* ----- robot ----- */
 var robot={x:460,y:120,th:0,on:false,trail:[]};
 lab.querySelector("#robotRun").onclick=function(){
   robot.on=!robot.on;
   this.textContent=robot.on?L("إيقاف الروبوت","Stop robot"):L("تشغيل الروبوت","Run robot");
   if(robot.on&&Math.hypot(robot.x-460,robot.y-120)>400){robot.x=460;robot.y=120;robot.th=0;}
 };
 function trackDist(x,y){
   /* distance to oval track centreline (approx) */
   var dx=(x-460)/330,dy=(y-210)/130;
   var r=Math.sqrt(dx*dx+dy*dy);
   return Math.abs(r-1)*150;
 }
 function drawRobot(dt){
   var cv=lab.querySelector("#robotCanvas");if(!cv)return;
   var ctx=cv.getContext("2d");
   ctx.fillStyle="#0a1a1e";ctx.fillRect(0,0,920,420);
   ctx.strokeStyle="#e9f3f0";ctx.lineWidth=26;
   ctx.beginPath();ctx.ellipse(460,210,330,130,0,0,7);ctx.stroke();
   ctx.strokeStyle="rgba(47,212,167,.5)";ctx.lineWidth=2;ctx.setLineDash([8,8]);
   ctx.beginPath();ctx.ellipse(460,210,330,130,0,0,7);ctx.stroke();ctx.setLineDash([]);
   if(robot.on&&dt>0&&dt<0.1){
     var speed=+lab.querySelector("#robotSpeed").dataset.value;
     var gain=+lab.querySelector("#robotGain").dataset.value/100;
     var fx=Math.cos(robot.th),fy=Math.sin(robot.th);
     var lx=robot.x+fx*26-fy*16,ly=robot.y+fy*26+fx*16;
     var rx=robot.x+fx*26+fy*16,ry=robot.y+fy*26-fx*16;
     var dl=trackDist(lx,ly),dr=trackDist(rx,ry);
     var sl=Math.max(0,1-dl/26),sr=Math.max(0,1-dr/26);
     var err=sl-sr;
     var vl=speed*(1-gain*err),vr=speed*(1+gain*err);
     var v=(vl+vr)/2,om=(vr-vl)/44;
     robot.th+=om*dt;robot.x+=Math.cos(robot.th)*v*dt;robot.y+=Math.sin(robot.th)*v*dt;
     lab.querySelector("#robotOut").textContent=
       "L="+sl.toFixed(2)+" R="+sr.toFixed(2)+" · vL="+Math.round(vl)+" vR="+Math.round(vr);
   }
   ctx.save();ctx.translate(robot.x,robot.y);ctx.rotate(robot.th);
   ctx.fillStyle="#0e5a4a";ctx.strokeStyle="#2fd4a7";ctx.lineWidth=2;
   ctx.beginPath();ctx.roundRect(-30,-22,60,44,10);ctx.fill();ctx.stroke();
   ctx.fillStyle="#12262a";ctx.fillRect(-24,-30,34,10);ctx.fillRect(-24,20,34,10);
   ctx.fillStyle="#f5c542";ctx.beginPath();ctx.arc(26,-16,5,0,7);ctx.arc(26,16,5,0,7);ctx.fill();
   ctx.fillStyle="#eafff6";ctx.font="800 13px sans-serif";ctx.textAlign="center";
   ctx.fillText("ORB",0,5);
   ctx.restore();
 }
 function wireRobotDrag(id,valId,min,max,format){
   var el=lab.querySelector(id),out=lab.querySelector(valId);if(!el)return;
   function setV(v){
     v=Math.max(min,Math.min(max,Math.round(v)));el.dataset.value=v;
     el.setAttribute("aria-valuenow",v);
     var pct=(v-min)/(max-min)*100;
     el.style.background="linear-gradient(90deg,#2fd4a7 "+pct+"%,#12262a "+pct+"%)";
     if(out)out.textContent=format(v);
   }
   el.onpointerdown=function(ev){
     el.setPointerCapture(ev.pointerId);var rect=el.getBoundingClientRect();
     setV(min+(ev.clientX-rect.left)/rect.width*(max-min));
     el.onpointermove=function(ev2){
       if(ev2.buttons)setV(min+(ev2.clientX-rect.left)/rect.width*(max-min));};
   };
   el.onkeydown=function(ev){
     var cur=+el.dataset.value;
     if(ev.key==="ArrowRight"||ev.key==="ArrowUp"){setV(cur+2);ev.preventDefault();}
     if(ev.key==="ArrowLeft"||ev.key==="ArrowDown"){setV(cur-2);ev.preventDefault();}
   };
   setV(+el.dataset.value);
 }
 wireRobotDrag("#robotSpeed","#robotSpeedVal",20,140,function(v){return v;});
 wireRobotDrag("#robotGain","#robotGainVal",0,300,function(v){return (v/100).toFixed(2);});
 loadExample("blink");
 drawRobot(0);
 W2.arduino={loadExample:loadExample,start:startRun,state:function(){
   return{comps:comps,pinState:pinState,running:running};}};
};
})();
