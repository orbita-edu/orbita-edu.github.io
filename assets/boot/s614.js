
"use strict";
(function(){
var W2=window.__ORB_W2,L=W2.L,fmtSI=W2.fmtSI;
function findT(st,type){return st.byType(type);}
function cur(st,type,i){var c=findT(st,type)[i||0];return c?Math.abs(st.sol.I[c.id]||0):0;}
function volt(st,type,i){var c=findT(st,type)[i||0];return c?Math.abs(st.sol.V[c.id]||0):0;}
var LABS=[
{id:"ohm",unit:0,t:L("قانون أوم بيدك","Ohm's law by hand"),
 task:L("غيّر قيمة المقاومة إلى 470 أوم، وتوقع التيار قبل أن تنظر: I=V/R. ثم اضغط فحص.","Set the resistor to 470 Ω and predict I=V/R before looking, then check."),
 build:function(a){var b=a.add("battery",170,320,9,90),s=a.add("switch",170,130),
   r=a.add("resistor",470,130,220),am=a.add("ammeter",740,130),g=a.add("ground",170,500);
   a.wire(b.id,0,s.id,0);a.wire(s.id,1,r.id,0);a.wire(r.id,1,am.id,0);a.wire(am.id,1,b.id,1);a.wire(b.id,1,g.id,0);},
 check:function(st){var i=cur(st,"ammeter");return i>0.017&&i<0.0215;},
 hint:L("التيار المتوقع 9/470 ≈ 19.1 مللي أمبير.","Expected current 9/470 ≈ 19.1 mA.")},
{id:"parallel",unit:0,t:L("فرعان على التوازي وقانون كيرشوف للتيار","Parallel branches and Kirchhoff's current law"),
 task:L("أغلق مفتاح الفرع الثاني ولاحظ التيار الكلي: إنه مجموع تياري الفرعين. افحص أن التيار الكلي تجاوز 55 مللي أمبير.","Close the second branch switch: total current is the sum of branch currents. Check it exceeds 55 mA."),
 build:function(a){var b=a.add("battery",170,320,9,90),r1=a.add("resistor",470,130,220),
   s=a.add("switch",330,290),r2=a.add("resistor",590,290,470),
   am=a.add("ammeter",470,480),g=a.add("ground",170,500);s.on=false;
   a.wire(b.id,0,r1.id,0);a.wire(b.id,0,s.id,0);a.wire(s.id,1,r2.id,0);
   a.wire(r1.id,1,am.id,0);a.wire(r2.id,1,am.id,0);a.wire(am.id,1,b.id,1);a.wire(b.id,1,g.id,0);},
 check:function(st){return cur(st,"ammeter")>0.055;},
 hint:L("9/220 + 9/470 ≈ 60 مللي أمبير.","9/220 + 9/470 ≈ 60 mA.")},
{id:"divider",unit:1,t:L("مقسم الجهد","Voltage divider"),
 task:L("عدّل المقاومتين حتى يقرأ الفولتميتر 6 فولت تقريبًا (نصف جهد المصدر).","Adjust the resistors until the voltmeter reads about 6 V (half the source)."),
 build:function(a){var b=a.add("battery",170,320,12,90),r1=a.add("resistor",470,150,1000),
   r2=a.add("resistor",470,360,2000,90),vm=a.add("voltmeter",730,360,0,90),g=a.add("ground",170,500);
   a.wire(b.id,0,r1.id,0);a.wire(r1.id,1,r2.id,0);a.wire(r2.id,1,b.id,1);
   a.wire(r1.id,1,vm.id,0);a.wire(vm.id,1,b.id,1);a.wire(b.id,1,g.id,0);a.probe(r1.id,1,1);},
 check:function(st){var v=volt(st,"voltmeter");return v>5.6&&v<6.4;},
 hint:L("Vout=Vin×R2/(R1+R2): اجعل R1=R2.","Vout=Vin×R2/(R1+R2): make R1=R2.")},
{id:"rc",unit:2,t:L("شحن المكثف وثابت الزمن RC","Capacitor charging and the RC time constant"),
 task:L("شاهد موجة جهد المكثف على الأوسيلوسكوب (CH1)، ثم كبّر المكثف إلى 1000 ميكروفاراد على الأقل ولاحظ بطء الشحن: τ=RC.","Watch capacitor voltage on CH1, then raise it to at least 1000 µF and see charging slow: τ=RC."),
 build:function(a){var f=a.add("funcgen",170,320,5,90,2);f.wave="square";
   var r=a.add("resistor",470,150,1000),c=a.add("capacitor",730,340,100,90),g=a.add("ground",170,500);
   a.wire(f.id,0,r.id,0);a.wire(r.id,1,c.id,0);a.wire(c.id,1,f.id,1);a.wire(f.id,1,g.id,0);
   a.probe(c.id,0,1);a.scope(2,0.05);},
 check:function(st){var c=findT(st,"capacitor")[0];return c&&c.v>=900;},
 hint:L("τ=1000×1000µF=1 ثانية كاملة.","τ=1000×1000µF=1 full second.")},
{id:"rectifier",unit:2,t:L("تقويم نصف موجة وتنعيمه","Half-wave rectification and smoothing"),
 task:L("شاهد موجة الحمل على CH1، ثم أضف مكثفًا 470 ميكروفاراد على التوازي مع مقاومة الحمل ووصّله، ولاحظ اختفاء النبضات تقريبًا.","Watch the load wave on CH1, then add a 470 µF capacitor in parallel with the load and wire it: ripple nearly vanishes."),
 build:function(a){var f=a.add("funcgen",170,320,10,90,50),d=a.add("diode",450,150),
   r=a.add("resistor",730,340,1000,90),g=a.add("ground",170,500);
   a.wire(f.id,0,d.id,0);a.wire(d.id,1,r.id,0);a.wire(r.id,1,f.id,1);a.wire(f.id,1,g.id,0);
   a.probe(r.id,0,1);a.scope(5,0.005);},
 check:function(st){return findT(st,"capacitor").some(function(c){return c.v>=100;});},
 hint:L("المكثف يشحن عند القمة ويفرغ ببطء في الحمل بين القمم.","The capacitor charges at the peak and discharges slowly into the load between peaks.")},
{id:"transistor",unit:3,t:L("الترانزستور كمفتاح","Transistor as a switch"),
 task:L("أغلق مفتاح القاعدة فيضيء الليد: تيار قاعدة صغير يتحكم في تيار مجمع أكبر بكثير. افحص أن تيار الليد تجاوز 4 مللي أمبير.","Close the base switch: a small base current controls a much larger collector current. Check LED current exceeds 4 mA."),
 build:function(a){var b=a.add("battery",170,340,9,90),s=a.add("switch",170,130);s.on=false;
   var rb=a.add("resistor",420,130,47000),q=a.add("transistor",650,300,0,0,150),
   rc=a.add("resistor",650,120,470,90),led=a.add("led",650,215,2,90),g=a.add("ground",170,520);
   a.wire(b.id,0,s.id,0);a.wire(s.id,1,rb.id,0);a.wire(rb.id,1,q.id,0);
   a.wire(b.id,0,rc.id,0);a.wire(rc.id,1,led.id,0);a.wire(led.id,1,q.id,1);
   a.wire(q.id,2,b.id,1);a.wire(b.id,1,g.id,0);},
 check:function(st){return cur(st,"led")>0.004;},
 hint:L("Ib≈(9−0.8)/47k≈0.17mA وIc=β·Ib حتى التشبع.","Ib≈(9−0.8)/47k≈0.17 mA and Ic=β·Ib up to saturation.")},
{id:"zener",unit:3,t:L("منظم جهد بالزينر","Zener voltage regulator"),
 task:L("غيّر مقاومة الحمل إلى 470 أوم ولاحظ أن جهد الخرج يبقى قريبًا من 5.1 فولت رغم تغير الحمل. افحص بقاءه بين 4.8 و5.5 فولت.","Change the load to 470 Ω: output stays near 5.1 V despite the load change. Check it stays between 4.8 and 5.5 V."),
 build:function(a){var b=a.add("battery",170,340,12,90),r=a.add("resistor",450,140,1000),
   z=a.add("zener",680,340,5.1,270),load=a.add("resistor",830,340,1000,90),
   vm=a.add("voltmeter",680,140,0,0),g=a.add("ground",170,520);
   a.wire(b.id,0,r.id,0);a.wire(r.id,1,z.id,1);a.wire(z.id,0,b.id,1);
   a.wire(r.id,1,load.id,0);a.wire(load.id,1,b.id,1);
   a.wire(r.id,1,vm.id,0);a.wire(vm.id,1,b.id,1);a.wire(b.id,1,g.id,0);a.probe(z.id,1,1);},
 check:function(st){var v=volt(st,"voltmeter");return v>4.8&&v<5.5;},
 hint:L("الزينر في الانهيار العكسي يثبت الجهد ويمتص فرق التيار.","The zener in reverse breakdown clamps voltage and absorbs the current difference.")},
{id:"fuse",unit:4,t:L("الحماية بالفيوز","Fuse protection"),
 task:L("أغلق مفتاح القصر الموازي للمصباح وشاهد الفيوز يحترق لحماية الدائرة، ثم استبدله من لوحته بعد فتح المفتاح.","Close the shorting switch across the lamp and watch the fuse blow to protect the circuit, then replace it after opening the switch."),
 build:function(a){var b=a.add("battery",170,340,12,90),fu=a.add("fuse",420,140,1),
   lamp=a.add("lamp",700,340,60,90),s=a.add("switch",830,340,0,90),g=a.add("ground",170,520);s.on=false;
   a.wire(b.id,0,fu.id,0);a.wire(fu.id,1,lamp.id,0);a.wire(lamp.id,1,b.id,1);
   a.wire(fu.id,1,s.id,0);a.wire(s.id,1,b.id,1);a.wire(b.id,1,g.id,0);},
 check:function(st){var f=findT(st,"fuse")[0];return f&&f.blown;},
 hint:L("القصر يسحب تيارًا هائلًا فينصهر سلك الفيوز قبل أن تحترق الأسلاك.","A short draws huge current; the fuse wire melts before the wiring burns.")},
{id:"pwm",unit:4,t:L("التحكم في محرك بـ PWM","Motor control with PWM"),
 task:L("المحرك يعمل بموجة مربعة. ارفع تردد مولد الإشارة إلى 500 هرتز على الأقل: هذا هو مبدأ PWM في التحكم بالسرعة والقدرة.","The motor runs on a square wave. Raise the generator to at least 500 Hz: this is the PWM principle of speed and power control."),
 build:function(a){var f=a.add("funcgen",170,340,12,90,50);f.wave="square";
   var m=a.add("motor",560,160,20),d=a.add("diode",560,360,0.7,180),g=a.add("ground",170,520);
   a.wire(f.id,0,m.id,0);a.wire(m.id,1,f.id,1);
   a.wire(m.id,1,d.id,0);a.wire(d.id,1,m.id,0);a.wire(f.id,1,g.id,0);
   a.probe(m.id,0,1);a.scope(5,0.005);},
 check:function(st){var f=findT(st,"funcgen")[0];return f&&f.wave==="square"&&(f.v2||0)>=400;},
 hint:L("الدايود الموازي للمحرك يحمي من جهد الحث العكسي عند القطع.","The diode across the motor protects against inductive kickback at switch-off.")},
{id:"andgate",unit:5,t:L("بوابة AND بالمفاتيح","AND gate with switches"),
 task:L("أغلق المفتاحين معًا فيضيء الليد: هذا هو منطق AND. جرّب فتح أحدهما ولاحظ الانطفاء.","Close both switches to light the LED: that is AND logic. Open either one and it goes out."),
 build:function(a){var b=a.add("battery",150,340,9,90),s1=a.add("switch",330,140),
   s2=a.add("switch",520,140),r=a.add("resistor",700,140,220),
   led=a.add("led",820,320,2,90),g=a.add("ground",150,520);s1.on=false;s2.on=false;
   a.wire(b.id,0,s1.id,0);a.wire(s1.id,1,s2.id,0);a.wire(s2.id,1,r.id,0);
   a.wire(r.id,1,led.id,0);a.wire(led.id,1,b.id,1);a.wire(b.id,1,g.id,0);},
 check:function(st){return cur(st,"led")>0.005;},
 hint:L("التوالي يعني: لا تيار إلا باكتمال الطريق كله.","Series means: no current unless the whole path is complete.")},
{id:"orgate",unit:5,t:L("بوابة OR بالمفاتيح","OR gate with switches"),
 task:L("أغلق أي مفتاح من الاثنين فيضيء الليد: هذا هو منطق OR، أساس الإلكترونيات الرقمية.","Close either switch to light the LED: that is OR logic, the basis of digital electronics."),
 build:function(a){var b=a.add("battery",150,340,9,90),s1=a.add("switch",420,140),
   s2=a.add("switch",420,300),r=a.add("resistor",680,220,220),
   led=a.add("led",830,380,2,90),g=a.add("ground",150,520);s1.on=false;s2.on=false;
   a.wire(b.id,0,s1.id,0);a.wire(b.id,0,s2.id,0);
   a.wire(s1.id,1,r.id,0);a.wire(s2.id,1,r.id,0);
   a.wire(r.id,1,led.id,0);a.wire(led.id,1,b.id,1);a.wire(b.id,1,g.id,0);},
 check:function(st){return cur(st,"led")>0.005;},
 hint:L("التوازي يعني: أي طريق مكتمل يكفي لمرور التيار.","Parallel means: any complete path is enough for current.")}
];
var UNITS=[
{t:L("أساسيات الكهرباء والدوائر","Electricity and circuit basics"),src:"Grob's Basic Electronics · Floyd Ch. 1",
 lessons:[L("الجهد والتيار والمقاومة","Voltage, current and resistance"),L("قانون أوم والقدرة","Ohm's law and power"),
  L("التوالي والتوازي","Series and parallel"),L("قانونا كيرشوف","Kirchhoff's laws")],exps:[11,12,17,19]},
{t:L("تحليل الدوائر ومقسمات الجهد","Circuit analysis and dividers"),src:"Floyd — Electronic Devices, Ch. 1",
 lessons:[L("مقسم الجهد ومقسم التيار","Voltage and current dividers"),L("المقاومة المتغيرة والحساسات","Potentiometers and sensors"),
  L("قنطرة ويتستون","Wheatstone bridge"),L("تحميل الفولتميتر وأثره","Voltmeter loading")],exps:[61,79,39]},
{t:L("المكثفات والملفات والدايودات","Capacitors, inductors and diodes"),src:"Floyd — Electronic Devices, Ch. 2",
 lessons:[L("شحن وتفريغ المكثف وثابت الزمن","RC charging and time constant"),L("الملف والحث الذاتي","Inductors and self-inductance"),
  L("خاصية الدايود وجهد الركبة","Diode characteristic and knee voltage"),L("التقويم والتنعيم","Rectification and smoothing")],exps:[16,26,27,29]},
{t:L("الترانزستور والتنظيم","Transistors and regulation"),src:"Floyd — Electronic Devices, Ch. 4–7",
 lessons:[L("الترانزستور كمفتاح","Transistor as a switch"),L("الترانزستور كمضخم","Transistor as an amplifier"),
  L("الزينر ومنظمات الجهد","Zener and voltage regulators"),L("نقطة التشغيل والتشبع والقطع","Operating point, saturation and cutoff")],exps:[38,29]},
{t:L("إلكترونيات القدرة والحماية","Power electronics and protection"),src:"Rashid — Power Electronics · Floyd",
 lessons:[L("الفيوز وحماية الدوائر من القصر","Fuses and short-circuit protection"),L("PWM والتحكم في المحركات","PWM and motor control"),
  L("المحولات والتيار المتردد","Transformers and AC"),L("قياس القدرة والكفاءة","Power and efficiency measurement")],exps:[28,20,19,26]},
{t:L("الإلكترونيات الرقمية","Digital electronics"),src:"Floyd — Digital Fundamentals",
 lessons:[L("المنطق الثنائي وبوابات AND وOR وNOT","Binary logic and AND/OR/NOT gates"),L("جداول الحقيقة","Truth tables"),
  L("من المفاتيح إلى الترانزستورات","From switches to transistors"),L("المختبر الرقمي المتكامل","The integrated digital lab")],exps:[30,38]}
,
{t:L("المضخمات والترانزستورات المتقدمة","Amplifiers and advanced transistors"),src:"Floyd — Electronic Devices, Ch. 7–12",
 lessons:[L("كسب مضخم الترانزستور ومقاومة المجمع","BJT amplifier gain and collector resistance"),
  L("خاصية نقل الترانزستور الحقلي FET","FET transfer characteristic"),
  L("مضخم العمليات العاكس","Inverting operational amplifier"),
  L("المرشح النشط وتردد القطع","Active filter and cutoff frequency")],exps:[38,61]},
{t:L("المذبذبات والمؤقتات والثايرستور والتنظيم","Oscillators, timers, thyristors and regulation"),src:"Floyd — Electronic Devices, Ch. 13–16",
 lessons:[L("مذبذب RC وجسر فين","RC oscillator and Wien bridge"),
  L("مؤقت 555 والوضع المستقر","555 timer in astable mode"),
  L("الثايرستور SCR والتحكم في الطور","SCR thyristor and phase control"),
  L("منظم الجهد تحت الحمل","Voltage regulator under load")],exps:[29,28]}
];
var FLOYD_QUIZZES=
[[{q:L("مقاومة 100Ω على 5V، التيار؟","100 Ω across 5 V: current?"),o:[L("50 mA","50 mA"),L("0.5 A","0.5 A"),L("20 mA","20 mA"),L("5 A","5 A")],a:0,why:L("I=V/R=5/100=0.05 A.","I=V/R=5/100=0.05 A.")},{q:L("قدرة مقاومة يمر بها 2A وجهدها 6V؟","Power at 2 A and 6 V?"),o:[L("3 W","3 W"),L("12 W","12 W"),L("8 W","8 W"),L("36 W","36 W")],a:1,why:L("P=VI=12 W.","P=VI=12 W.")},{q:L("مقاومتان 6 و3 أوم توازي، المكافئة؟","6 Ω and 3 Ω in parallel?"),o:[L("9 Ω","9 Ω"),L("4.5 Ω","4.5 Ω"),L("2 Ω","2 Ω"),L("18 Ω","18 Ω")],a:2,why:L("1/Req=1/6+1/3=1/2.","1/Req=1/6+1/3=1/2.")},{q:L("قانون كيرشوف للتيار يقول مجموع التيارات عند عقدة؟","KCL: currents at a node sum to?"),o:[L("أكبر تيار","Largest current"),L("صفر","Zero"),L("جهد المصدر","Supply voltage"),L("المقاومة","Resistance")],a:1,why:L("الشحنة لا تتراكم عند العقدة.","Charge does not pile up at a node.")}],[{q:L("مقسم بمقاومتين متساويتين يخرج؟","Equal-resistor divider output?"),o:[L("كل الدخل","All input"),L("نصف الدخل","Half input"),L("صفر","Zero"),L("ضعف الدخل","Double input")],a:1,why:L("النسبة R/(R+R)=1/2.","Ratio R/(R+R)=1/2.")},{q:L("حساس LDR مع زيادة الضوء مقاومته؟","LDR resistance as light rises?"),o:[L("تزيد","Rises"),L("تقل","Falls"),L("ثابتة","Constant"),L("تصفر فورًا","Zero at once")],a:1,why:L("الضوء يحرر حاملات أكثر.","Light frees more carriers.")},{q:L("قنطرة ويتستون متزنة عندما؟","Wheatstone bridge balances when?"),o:[L("التيار أكبر ما يمكن","Current max"),L("جهد الكاشف صفر","Detector voltage zero"),L("المصدر صفر","Supply zero"),L("المقاومات صفر","Resistances zero")],a:1,why:L("الاتزان يعني لا فرق جهد على الكاشف.","Balance means no detector voltage.")},{q:L("فولتميتر مقاومته صغيرة على مصدر عالي المقاومة يقرأ؟","Low-resistance voltmeter on high-resistance source reads?"),o:[L("أعلى من الحقيقي","Above true"),L("أقل من الحقيقي","Below true"),L("الحقيقي دائمًا","Always true"),L("صفر دائمًا","Always zero")],a:1,why:L("التحميل يسحب تيارًا ويهبط الجهد.","Loading draws current and drops voltage.")}],[{q:L("ثابت زمن RC لمقاومة 1kΩ ومكثف 100µF؟","RC time constant, 1 kΩ and 100 µF?"),o:[L("0.1 s","0.1 s"),L("1 s","1 s"),L("10 s","10 s"),L("0.01 s","0.01 s")],a:0,why:L("τ=RC=1000×0.0001=0.1 s.","τ=RC=1000×0.0001=0.1 s.")},{q:L("مفاعلة ملف تزيد مع؟","Inductive reactance rises with?"),o:[L("التردد","Frequency"),L("الجهد فقط","Voltage only"),L("الزمن","Time"),L("الحرارة","Heat")],a:0,why:L("XL=2πfL.","XL=2πfL.")},{q:L("جهد ركبة دايود سيليكون تقريبًا؟","Silicon diode knee voltage about?"),o:[L("0.1 V","0.1 V"),L("0.7 V","0.7 V"),L("2 V","2 V"),L("5 V","5 V")],a:1,why:L("التيار يصعد بشدة قرب 0.7V.","Current climbs steeply near 0.7 V.")},{q:L("مكثف تنعيم أكبر يعني تموج؟","Larger smoothing capacitor means ripple?"),o:[L("أكبر","Larger"),L("أصغر","Smaller"),L("ثابت","Same"),L("متناوب أكثر","More AC")],a:1,why:L("Vr≈I/(fC).","Vr≈I/(fC).")}],[{q:L("ترانزستور كمفتاح مشبع يعني؟","Saturated transistor switch means?"),o:[L("مفتوح تمامًا","Fully off"),L("موصل بأقصى تيار الدائرة","On with circuit-limited current"),L("في القطع","Cut off"),L("بلا قاعدة","No base")],a:1,why:L("التشبع توصيل كامل يحدده الحمل.","Saturation is full on, load-limited.")},{q:L("كسب مضخم 40 ودخل 50mV، الخرج؟","Gain 40, input 50 mV: output?"),o:[L("0.5 V","0.5 V"),L("2 V","2 V"),L("90 mV","90 mV"),L("40 V","40 V")],a:1,why:L("Vout=40×0.05=2 V.","Vout=40×0.05=2 V.")},{q:L("زينر في التنظيم يعمل في؟","Regulating Zener works in?"),o:[L("الانحياز الأمامي","Forward bias"),L("الانهيار العكسي المضبوط","Controlled reverse breakdown"),L("القطع","Cutoff"),L("التشبع","Saturation")],a:1,why:L("الانهيار العكسي يثبت الجهد.","Reverse breakdown holds voltage.")},{q:L("نقطة تشغيل في القطع تعني تيار مجمع؟","Cutoff operating point: collector current?"),o:[L("أقصى","Maximum"),L("تقريبًا صفر","About zero"),L("يساوي القاعدة","Equals base"),L("متردد","AC")],a:1,why:L("لا انحياز قاعدة فلا تيار.","No base bias, no current.")}],[{q:L("فيوز يحترق أساسًا بسبب؟","A fuse blows mainly from?"),o:[L("الجهد وحده","Voltage alone"),L("حرارة I²R من تيار زائد","I²R heat from excess current"),L("الضوء","Light"),L("المغناطيس","Magnetism")],a:1,why:L("التسخين يتناسب مع مربع التيار.","Heating follows current squared.")},{q:L("PWM بدورة 25% على 12V متوسطه؟","25% PWM on 12 V averages?"),o:[L("12 V","12 V"),L("6 V","6 V"),L("3 V","3 V"),L("0 V","0 V")],a:2,why:L("Vavg=0.25×12=3 V.","Vavg=0.25×12=3 V.")},{q:L("محول لفاته 100 إلى 50 وجهد ابتدائي 20V، الثانوي؟","100:50 turns, 20 V primary: secondary?"),o:[L("40 V","40 V"),L("10 V","10 V"),L("20 V","20 V"),L("5 V","5 V")],a:1,why:L("النسبة نصف.","Ratio is one half.")},{q:L("كفاءة 80% ودخل 50W، الخرج؟","80% efficiency, 50 W in: output?"),o:[L("40 W","40 W"),L("62.5 W","62.5 W"),L("10 W","10 W"),L("50 W","50 W")],a:0,why:L("Pout=0.8×50=40 W.","Pout=0.8×50=40 W.")}],[{q:L("بوابة AND خرجها عالٍ عندما؟","AND output is high when?"),o:[L("أي دخل عالٍ","Any input high"),L("كل الدخول عالية","All inputs high"),L("كل الدخول منخفضة","All inputs low"),L("دخل واحد منخفض","One input low")],a:1,why:L("AND يشترط الكل.","AND requires all.")},{q:L("XOR لدخلين متماثلين خرجه؟","XOR with equal inputs gives?"),o:[L("1","1"),L("0","0"),L("متردد","AC"),L("عالي دائمًا","Always high")],a:1,why:L("XOR عالٍ عند الاختلاف فقط.","XOR is high only when different.")},{q:L("ترانزستور MOSFET يتحكم فيه أساسًا؟","MOSFET is controlled mainly by?"),o:[L("تيار البوابة","Gate current"),L("جهد البوابة","Gate voltage"),L("الضوء","Light"),L("الحرارة","Heat")],a:1,why:L("البوابة معزولة والجهد يصنع القناة.","Insulated gate; voltage makes the channel.")},{q:L("جدول حقيقة لبوابة بدخلين له صفوف؟","Two-input truth table rows?"),o:[L("2","2"),L("3","3"),L("4","4"),L("8","8")],a:2,why:L("2²=4 تركيبات.","2²=4 combinations.")}],
[{q:L("مضخم باعث مشترك gm=20 mS وRc=2 kΩ، الكسب؟","Common-emitter gm=20 mS, Rc=2 kΩ: gain?"),o:[L("40","40"),L("10","10"),L("0.04","0.04"),L("400","400")],a:0,why:L("Av=gm·Rc=0.02×2000=40.","Av=gm·Rc=0.02×2000=40.")},
 {q:L("مضخم عاكس Rf=47 kΩ وRin=10 kΩ، الكسب؟","Inverting amp Rf=47 kΩ, Rin=10 kΩ: gain?"),o:[L("−4.7","−4.7"),L("4.7","4.7"),L("−0.21","−0.21"),L("−47","−47")],a:0,why:L("الكسب −Rf/Rin=−4.7 والإشارة السالبة قلب طور.","Gain −Rf/Rin=−4.7; the minus is phase inversion.")}],
[{q:L("مذبذب جسر فين R=10 kΩ وC=0.01 µF، التردد تقريبًا؟","Wien oscillator R=10 kΩ, C=0.01 µF: frequency about?"),o:[L("1590 Hz","1590 Hz"),L("159 Hz","159 Hz"),L("15.9 kHz","15.9 kHz"),L("60 Hz","60 Hz")],a:0,why:L("f=1/(2πRC)=1/(2π×10⁴×10⁻⁸)≈1590 Hz.","f=1/(2πRC)≈1590 Hz.")},
 {q:L("ثايرستور SCR أُشعل، كيف ينطفئ؟","An SCR has fired; how does it turn off?"),o:[L("حين يصفر تياره","When its current zeros"),L("بنبضة بوابة سالبة","By a negative gate pulse"),L("برفع جهد البوابة","By raising gate voltage"),L("لا ينطفئ أبدًا","It never turns off")],a:0,why:L("SCR يلتصق موصلًا حتى يهبط تياره تحت تيار الإمساك.","An SCR latches until current falls below holding current.")}]
];
UNITS.forEach(function(u,i){u.quiz=FLOYD_QUIZZES[i];});
W2.buildFloyd=function(){
 var scr=W2.makeScreen("scr-floyd");
 scr.innerHTML='<div class="w2-wrap">'+W2.head(
   L("العالم الثاني: الدوائر والإلكترونيات","World 2: Circuits and Electronics"),
   L("منضدة بناء دوائر كاملة بمحرك فيزيائي حقيقي: مكتبة مكونات، أسلاك، أميتر وفولتميتر، وأوسيلوسكوب بقناتين — ووحدات كتاب فلويد بمختبرات موجهة تُفحص من المحرك نفسه.",
     "A complete circuit bench with a real physics engine: component library, wiring, meters and a dual-channel oscilloscope — with Floyd book units and guided labs checked by the engine itself."))+
  '<div class="bookrow">'+W2.bookCover("bk-floyd","Orbita Book World 2","Electronic Devices",
    L("الأجهزة الإلكترونية: الدايود والترانزستور والدوائر","Electronic devices: diodes, transistors and circuits"),
    "Thomas L. Floyd")+
  '<div class="bookinfo"><h3>Electronic Devices — Thomas L. Floyd</h3><p>'+
   L("فلويد هو الكتاب الذي يتعلم منه فنيو ومهندسو الإلكترونيات حول العالم، ومعه Grob's Basic Electronics للأساسيات. هنا لا تقرأ عن الدائرة فقط: تبنيها بسلك ومكونات، وتقيسها بأدوات، وترى موجتها، ويفحص المختبر نتيجتك من فيزياء المحرك لا من إجابة محفوظة.",
     "Floyd is how electronics technicians and engineers learn worldwide, with Grob's Basic Electronics for foundations. Here you build the circuit, measure it, see its waveform, and the lab checks you from engine physics.")+'</p>'+
  '<div class="flowsteps"><span>'+L("ابنِ","Build")+'</span><span class="flowarrow">←</span><span>'+L("وصّل","Wire")+'</span><span class="flowarrow">←</span>'+
  '<span>'+L("قِس","Measure")+'</span><span class="flowarrow">←</span><span>'+L("شاهد الموجة","See the wave")+'</span><span class="flowarrow">←</span>'+
  '<span>'+L("افحص فهمك","Check yourself")+'</span></div>'+
  '<p class="small">'+L("١٧ مكونًا · محرك MNA ونيوتن وTransient مثل SPICE · أوسيلوسكوب قناتان بقياسات Vpp وVrms والتردد · الكتاب كاملًا في ٨ وحدات · ٣٢ تجربة قياس وعالم حر ختامي · ١١ مختبرًا موجهًا.",
     "17 components · MNA + Newton + transient engine like SPICE · dual-channel scope with Vpp/Vrms/frequency · the whole book in 8 units · 32 measurement benches plus a final free world · 11 guided labs.")+'</p>'+
  '<div class="expchips"><button type="button" data-goto="scr-measure">'+
   L("أكاديمية أدوات القياس ومعايرة الأوسيلوسكوب","Measurement academy and oscilloscope calibration")+'</button></div>'+
  '</div></div>'+
  '<div class="w2-sec"><h3>'+L("وحدات الكتاب ومختبراتها","Book units and their labs")+'</h3>'+
  '<p>'+L("افتح مختبر الوحدة على المنضدة، نفّذ المهمة بيدك، ثم اضغط فحص: النتيجة تُحسب من قراءات دائرتك الحقيقية.",
          "Open the unit lab on the bench, do the task with your hands, then check: the result is computed from your real circuit readings.")+'</p>'+
  UNITS.map(function(u,i){
    var labs=LABS.filter(function(x){return x.unit===i;});
    return '<div class="b-lab" data-unit-card="1" data-book-screen="scr-floyd" data-unit-index="'+i+'" data-quiz-uid="fl'+i+'" style="margin-bottom:14px"><h4>'+L("الوحدة ","Unit ")+(i+1)+": "+u.t+
     '<span class="unitdone" data-labdone="'+i+'"></span></h4><div class="src">'+u.src+'</div>'+
     '<ul class="lessons">'+u.lessons.map(function(x){return "<li>"+x+"</li>";}).join("")+'</ul>'+
     labs.map(function(lab){return '<button type="button" data-lab="'+lab.id+'" style="margin:4px 4px 0 0">'+
       L("مختبر: ","Lab: ")+lab.t+'</button>';}).join("")+
     '<button type="button" class="btn" data-chpdf="'+i+'" style="min-height:44px;margin:8px 0">'+
     L("نزّل PDF نظريات دروس الوحدة (بدون الأسئلة)","Download unit lesson-theories PDF (no questions)")+'</button>'+
     W2.quizHTML("fl"+i,u.quiz)+'</div>';
  }).join("")+'</div></div>';
 W2.wireBack(scr);W2.wireQuiz(scr,UNITS,"fl");
 scr.querySelectorAll("[data-chpdf]").forEach(function(b){
   b.onclick=function(){var i=+b.dataset.chpdf;
     window.__ORB_LOAD_BOOK_BENCH().then(function(ok){
       if(ok)window.__ORB_BOOK_BENCH.printBook("scr-floyd",i,"Electronic Devices — Thomas L. Floyd",UNITS[i].t);});};
 });
 scr.querySelectorAll("[data-goto]").forEach(function(b){
   b.onclick=function(){if(typeof showScreen==="function")showScreen(b.dataset.goto);};});
 /* The circuit bench lives in its own Virtual World workspace
    screen (2026-12-16, Mohamed): entered alone, never embedded
    in the book page. Guided labs open there too. */
 var lab=W2.makeScreen("scr-vworld-floyd");
 lab.innerHTML='<div class="w2-wrap">'+W2.head(
   L("العالم الافتراضي: منضدة الدوائر والإلكترونيات","The Virtual World: circuits and electronics bench"),
   L("ركّب أي دائرة من مكتبة المكونات، وصّلها بالأسلاك، قِس بالأميتر والفولتميتر ومجسات الأوسيلوسكوب، واقرأ التشخيص لحظيًا. المختبرات الموجهة من وحدات الكتاب بتفتح هنا وتتفحص من محرك الفيزياء نفسه.",
     "Build any circuit from the component library, wire it, measure with ammeter, voltmeter and scope probes, and read diagnostics live. Guided unit labs open here and are checked by the physics engine itself."),"scr-vworld")+
  '<div class="bench" id="floydBench"></div>'+
  '<div class="b-task" id="floydTask"></div>'+
  '<div class="b-task show" id="floydDiag"><b>'+L("فحص المنضدة قبل وأثناء التشغيل","Bench check before and during power")+'</b>'+
  '<div id="floydDiagBody" style="margin-top:8px;line-height:1.85"></div></div></div>';
 W2.wireBack(lab);
 var bench=W2.createBench(lab.querySelector("#floydBench"),{id:"floyd"});
 W2.floydBench=bench;
 function floydDiagnose(){
   if(!lab.classList.contains("on"))return;
   var st=bench.state(),issues=[];
   if(!st.comps.length)issues.push(L("اللوحة فارغة: أضف مكونات من المكتبة.","Board is empty: add components from the library."));
   var hasSrc=st.comps.some(function(c){return c.type==="battery"||c.type==="funcgen"||c.type==="currentsrc";});
   if(st.comps.length&&!hasSrc)issues.push(L("لا يوجد مصدر طاقة في الدائرة.","No power source in the circuit."));
   if(st.comps.length&&!st.comps.some(function(c){return c.type==="ground";}))
     issues.push(L("لا يوجد أرضي: أضف أرضيًا حتى تكون جهود العقد مرجعية واضحة على الأوسيلوسكوب.","No ground: add one so node voltages have a clear reference on the scope."));
   st.comps.forEach(function(c){
     var I=Math.abs(st.sol?st.sol.I[c.id]||0:0);
     if(c.type==="led"&&I>0.06)issues.push(L("ليد بتيار أعلى من 60 مللي أمبير: أضف مقاومة حماية على التوالي.","LED above 60 mA: add a series protection resistor."));
     if(c.type==="fuse"&&c.blown)issues.push(L("فيوز محترق: أصلح سبب التيار الزائد ثم استبدله.","Blown fuse: fix the overcurrent cause, then replace it."));
     if((c.type==="battery"||c.type==="funcgen")&&I>10)
       issues.push(L("قصر محتمل على المصدر: التيار أعلى من 10 أمبير.","Possible short across the source: current above 10 A."));
     if(c.type==="resistor"&&st.sol&&Math.abs((st.sol.V[c.id]||0)*I)>2)
       issues.push(L("مقاومة تتبدد فيها قدرة أعلى من 2 واط: ستسخن بشدة في الحقيقة.","A resistor dissipating over 2 W: it would overheat in reality."));
   });
   var wired={};
   st.wires.forEach(function(w){wired[w.a]=1;wired[w.b]=1;});
   var floating=st.comps.filter(function(c){return !wired[c.id];});
   if(floating.length)issues.push(L("مكونات غير موصلة: ","Unconnected components: ")+floating.length);
   var body=lab.querySelector("#floydDiagBody");
   if(body)body.innerHTML=issues.length?issues.map(function(x){return "• "+x;}).join("<br>")
     :"<span class='unitdone'>✓ "+L("لا أخطاء: الدائرة سليمة فيزيائيًا. غيّر القيم وراقب الموجة.","No errors: the circuit is physically sound. Change values and watch the waveform.")+"</span>";
 }
 setInterval(floydDiagnose,900);
 /* free world at the very end of the book: units and exams first,
    then the open bench where the learner designs anything */
 (function(){var wrap=scr.querySelector(".w2-wrap");if(!wrap)return;
   var fh=document.createElement("div");fh.className="w2-sec";
   fh.innerHTML='<div class="vw-gate"><h3>'+L("العالم الافتراضي: منضدة الدوائر والإلكترونيات","The Virtual World: circuits and electronics bench")+'</h3><p>'+
     L("صمّم أي دائرة من مكتبة المكونات، وصّل الأوسيلوسكوب، واقرأ الخطأ لحظيًا من محرك الفيزياء نفسه. الورشة بتفتح لوحدها في شاشتها، مش مفتوحة جوه صفحة الكتاب. وبعد ما توصل دائرتك، ادخل ورشة القياس الختامية وقِس مقاومتها الكلية بنفسك وخذ درجتك من 100.",
       "Design any circuit from the component library, attach the oscilloscope, and read errors live from the physics engine itself. The workspace opens on its own screen, never embedded in the book page. Then enter the final measurement workspace, measure your circuit total resistance yourself, and take your grade out of 100.")+'</p>'+
     '<div class="vw-gate-btns"><button type="button" class="go" data-vw-gate-extra="scr-vworld-floyd" data-vw-book="scr-floyd">'+
     L("ادخل العالم الافتراضي","Enter the Virtual World")+'</button>'+
     '<button type="button" class="alt" data-floyd-freebench>'+
     L("ورشة القياس الختامية ودرجتها","Final measurement workspace and its grade")+'</button></div></div>';
   var fb=fh.querySelector("[data-floyd-freebench]");
   if(fb)fb.onclick=function(){
     if(window.__ORB_BOOK_GATE&&!window.__ORB_BOOK_GATE.isUnlocked("scr-floyd")){
       window.__ORB_BOOK_GATE.openGate("scr-floyd","");return;}
     window.__ORB_LOAD_BOOK_BENCH().then(function(ok){
       if(ok)window.__ORB_BOOK_BENCH.open("scr-floyd",9,0);});};
   wrap.appendChild(fh);})();
 var currentLab=null,done={};
 function openLab(id){
   if(window.__ORB_BOOK_GATE&&!window.__ORB_BOOK_GATE.isUnlocked("scr-floyd")){
     window.__ORB_BOOK_GATE.openGate("scr-floyd","");return;}
   currentLab=LABS.find(function(x){return x.id===id;});
   if(!currentLab)return;
   bench.load(currentLab.build);
   if(typeof showScreen==="function")showScreen("scr-vworld-floyd");
   var t=lab.querySelector("#floydTask");
   t.innerHTML='<b>'+L("مهمة المختبر: ","Lab task: ")+currentLab.t+'</b><br>'+currentLab.task+
     '<br><button type="button" id="labCheck">'+L("افحص نتيجتي","Check my result")+'</button>'+
     ' <span id="labResult" style="font-weight:800"></span>';
   t.classList.add("show");
   lab.querySelector("#floydBench").scrollIntoView({behavior:"smooth",block:"start"});
   t.querySelector("#labCheck").onclick=function(){
     bench.refresh();
     var ok=false;try{ok=!!currentLab.check(bench.state());}catch(e){ok=false;}
     var r=t.querySelector("#labResult");
     if(ok){r.textContent=L("أحسنت — النتيجة صحيحة فيزيائيًا.","Excellent — physically correct.");
       r.style.color="var(--good)";done[currentLab.id]=true;
       var unitLabs=LABS.filter(function(x){return x.unit===currentLab.unit;});
       if(unitLabs.every(function(x){return done[x.id];})){
         var badge=scr.querySelector('[data-labdone="'+currentLab.unit+'"]');
         if(badge)badge.textContent=" ✓ "+L("مكتملة","Complete");}
     }else{r.textContent=L("لسه — ","Not yet — ")+currentLab.hint;r.style.color="var(--amber)";}
   };
 }
 scr.querySelectorAll("[data-lab]").forEach(function(b){
   b.onclick=function(){openLab(b.dataset.lab);};});
 bench.load(LABS[0].build);
 W2.openFloydLab=openLab;
};
})();
