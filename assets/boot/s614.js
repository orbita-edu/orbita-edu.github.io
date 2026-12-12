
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
];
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
  '<p class="small">'+L("١٧ مكونًا · محرك MNA ونيوتن وTransient مثل SPICE · أوسيلوسكوب قناتان بقياسات Vpp وVrms والتردد · ٦ وحدات · ١١ مختبرًا موجهًا.",
     "17 components · MNA + Newton + transient engine like SPICE · dual-channel scope with Vpp/Vrms/frequency · 6 units · 11 guided labs.")+'</p>'+
  '<div class="expchips"><button type="button" data-goto="scr-measure">'+
   L("أكاديمية أدوات القياس ومعايرة الأوسيلوسكوب","Measurement academy and oscilloscope calibration")+'</button></div>'+
  '</div></div>'+
  '<div class="bench" id="floydBench"></div>'+
  '<div class="b-task" id="floydTask"></div>'+
  '<div class="w2-sec"><h3>'+L("وحدات الكتاب ومختبراتها","Book units and their labs")+'</h3>'+
  '<p>'+L("افتح مختبر الوحدة على المنضدة، نفّذ المهمة بيدك، ثم اضغط فحص: النتيجة تُحسب من قراءات دائرتك الحقيقية.",
          "Open the unit lab on the bench, do the task with your hands, then check: the result is computed from your real circuit readings.")+'</p>'+
  UNITS.map(function(u,i){
    var labs=LABS.filter(function(x){return x.unit===i;});
    return '<div class="b-lab" style="margin-bottom:14px"><h4>'+L("الوحدة ","Unit ")+(i+1)+": "+u.t+
     '<span class="unitdone" data-labdone="'+i+'"></span></h4><div class="src">'+u.src+'</div>'+
     '<ul class="lessons">'+u.lessons.map(function(x){return "<li>"+x+"</li>";}).join("")+'</ul>'+
     W2.expChips(u.exps)+
     labs.map(function(lab){return '<button type="button" data-lab="'+lab.id+'" style="margin:4px 4px 0 0">'+
       L("مختبر: ","Lab: ")+lab.t+'</button>';}).join("")+'</div>';
  }).join("")+'</div></div>';
 W2.wireBack(scr);W2.wireExps(scr);
 scr.querySelectorAll("[data-goto]").forEach(function(b){
   b.onclick=function(){if(typeof showScreen==="function")showScreen(b.dataset.goto);};});
 var bench=W2.createBench(scr.querySelector("#floydBench"),{id:"floyd"});
 W2.floydBench=bench;
 /* free world at the very end of the book: units and exams first,
    then the open bench where the learner designs anything */
 (function(){var wrap=scr.querySelector(".w2-wrap");if(!wrap)return;
   var fh=document.createElement("div");fh.className="w2-sec";
   fh.innerHTML="<h3>"+L("العالم الحر في نهاية الكتاب","The free world at the end of the book")+"</h3><p>"+
     L("بعد وحدات الكتاب ومختبراتها الموجهة، هذه منضدتك الحرة: صمّم أي دائرة، وصّل الأوسيلوسكوب، واقرأ الخطأ لحظيًا من محرك الفيزياء نفسه.",
       "After the book units and their guided labs, this is your free bench: design any circuit, attach the oscilloscope, and read errors live from the physics engine itself.")+"</p>";
   wrap.appendChild(fh);
   wrap.appendChild(scr.querySelector("#floydBench"));
   wrap.appendChild(scr.querySelector("#floydTask"));})();
 var currentLab=null,done={};
 function openLab(id){
   currentLab=LABS.find(function(x){return x.id===id;});
   bench.load(currentLab.build);
   var t=scr.querySelector("#floydTask");
   t.innerHTML='<b>'+L("مهمة المختبر: ","Lab task: ")+currentLab.t+'</b><br>'+currentLab.task+
     '<br><button type="button" id="labCheck">'+L("افحص نتيجتي","Check my result")+'</button>'+
     ' <span id="labResult" style="font-weight:800"></span>';
   t.classList.add("show");
   scr.querySelector("#floydBench").scrollIntoView({behavior:"smooth",block:"start"});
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
