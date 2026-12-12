
"use strict";
(function(){
var W2=window.__ORB_W2,L=W2.L;
var EXAMPLES=[
{id:"blink",t:L("وميض الليد","Blink LED"),comps:[["led",13]],
 code:"// Blink: أول برنامج في عالم أردوينو\nvoid setup() {\n  pinMode(13, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(500);\n  digitalWrite(13, LOW);\n  delay(500);\n}\n"},
{id:"fade",t:L("خفتان PWM","PWM fade"),comps:[["led",9]],
 code:"// PWM: سطوع تدريجي\nvoid setup() {\n  pinMode(9, OUTPUT);\n}\nvoid loop() {\n  for (int b = 0; b <= 255; b += 5) {\n    analogWrite(9, b);\n    delay(30);\n  }\n  for (int b = 255; b >= 0; b -= 5) {\n    analogWrite(9, b);\n    delay(30);\n  }\n}\n"},
{id:"button",t:L("زر يتحكم في ليد","Button controls LED"),comps:[["led",13],["button",2]],
 code:"void setup() {\n  pinMode(13, OUTPUT);\n  pinMode(2, INPUT);\n}\nvoid loop() {\n  int pressed = digitalRead(2);\n  digitalWrite(13, pressed);\n  delay(20);\n}\n"},
{id:"servo",t:L("مقاومة متغيرة تحرك سيرفو","Potentiometer moves servo"),comps:[["pot","A0"],["servo",9]],
 code:"#include <Servo.h>\nServo arm;\nvoid setup() {\n  arm.attach(9);\n  Serial.begin(9600);\n}\nvoid loop() {\n  int raw = analogRead(A0);\n  int angle = map(raw, 0, 1023, 0, 180);\n  arm.write(angle);\n  Serial.println(angle);\n  delay(50);\n}\n"},
{id:"night",t:L("مصباح ليلي بحساس ضوء","LDR night light"),comps:[["ldr","A1"],["led",13]],
 code:"void setup() {\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  int light = analogRead(A1);\n  Serial.println(light);\n  if (light < 400) {\n    digitalWrite(13, HIGH);\n  } else {\n    digitalWrite(13, LOW);\n  }\n  delay(100);\n}\n"},
{id:"ultra",t:L("إنذار مسافة بالموجات فوق الصوتية","Ultrasonic distance alarm"),comps:[["ultrasonic",7],["buzzer",8]],
 code:"void setup() {\n  pinMode(8, OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  int dist = analogRead(7);\n  Serial.println(dist);\n  if (dist < 30) {\n    tone(8, 880);\n  } else {\n    noTone(8);\n  }\n  delay(100);\n}\n"},
{id:"robot",t:L("محركا روبوت: أمام ودوران","Robot motors: forward and turn"),comps:[["motor",5],["motor",6]],
 code:"// محرك أيسر على 5 وأيمن على 6\nvoid setup() {\n  pinMode(5, OUTPUT);\n  pinMode(6, OUTPUT);\n}\nvoid loop() {\n  analogWrite(5, 180);\n  analogWrite(6, 180);\n  delay(1500);\n  analogWrite(5, 60);\n  analogWrite(6, 200);\n  delay(700);\n}\n"}
];
var UNITS=[
{t:L("أساسيات أردوينو","Arduino basics"),src:"Arduino Starter Kit · Monk — Programming Arduino",
 lessons:[L("اللوحة والأطراف الرقمية والتناظرية","Board, digital and analog pins"),
  L("setup وloop وبنية الاسكتش","setup, loop and sketch structure"),
  L("الإخراج الرقمي ووميض الليد","Digital output and blinking")],ex:"blink"},
{t:L("الإدخال والتحكم","Input and control"),src:"Arduino Starter Kit",
 lessons:[L("الأزرار والمقاومات الساحبة","Buttons and pull resistors"),
  L("PWM والتحكم في السطوع والسرعة","PWM, brightness and speed control"),
  L("القراءة التناظرية والمقاومة المتغيرة","Analog reading and potentiometers")],ex:"servo"},
{t:L("الحساسات","Sensors"),src:"Monk — Programming Arduino",
 lessons:[L("حساس الضوء LDR","LDR light sensor"),
  L("حساس المسافة بالموجات فوق الصوتية","Ultrasonic distance sensor"),
  L("الشاشة التسلسلية وتصحيح الأخطاء","Serial monitor and debugging")],ex:"ultra"},
{t:L("المحركات والروبوتات","Motors and robotics"),src:"Arduino Robotics",
 lessons:[L("محرك السيرفو وزاويته","Servo motors and angle"),
  L("محركات DC والتحكم التفاضلي","DC motors and differential drive"),
  L("تتبع الخط بحساسين","Line following with two sensors")],ex:"robot"}
];
var COMPDEF={
 led:{ar:"ليد LED",en:"LED",pins:"d"},servo:{ar:"محرك سيرفو",en:"Servo",pins:"d"},
 buzzer:{ar:"جرس",en:"Buzzer",pins:"d"},motor:{ar:"محرك DC",en:"DC motor",pins:"d"},
 button:{ar:"زر ضغط",en:"Pushbutton",pins:"d"},ultrasonic:{ar:"حساس مسافة",en:"Ultrasonic",pins:"d"},
 ldr:{ar:"حساس ضوء LDR",en:"LDR sensor",pins:"a"},pot:{ar:"مقاومة متغيرة",en:"Potentiometer",pins:"a"}
};
W2.buildArduino=function(){
 var scr=W2.makeScreen("scr-arduino");
 scr.innerHTML='<div class="w2-wrap">'+W2.head(
  L("العالم الثالث: أردوينو والروبوتات","World 3: Arduino and Robotics"),
  L("لوحة أردوينو افتراضية بمكونات توصلها بالأطراف، ومحرر كود يفسر اسكتشاتك فعليًا، وشاشة تسلسلية، وروبوت متتبع خط — من الوميض الأول إلى الروبوت.",
    "A virtual Arduino board with components you assign to pins, a code editor that truly interprets your sketches, a serial monitor, and a line-follower robot."))+
 '<div class="bookrow">'+W2.bookCover("bk-arduino","Orbita Book World 3","Programming Arduino",
   L("برمجة أردوينو: من أول وميض إلى الروبوتات","Programming Arduino: from first blink to robotics"),
   "Simon Monk · Arduino Starter Kit")+
 '<div class="bookinfo"><h3>Programming Arduino — Simon Monk</h3><p>'+
  L("الكود الذي تكتبه هنا يُنفذ بمفسر حقيقي: pinMode وdigitalWrite وanalogWrite وdelay وSerial والسيرفو والحساسات كلها تعمل، والأخطاء تظهر لك كما تظهر في بيئة أردوينو. غيّر قيمة ولاحظ أثرها فورًا على المكونات والروبوت.",
    "Code you write here runs on a real interpreter: pinMode, digitalWrite, analogWrite, delay, Serial, servo and sensors all work, and errors surface as they would in the Arduino IDE.")+'</p>'+
 '<div class="flowsteps"><span>'+L("وصّل المكون","Connect")+'</span><span class="flowarrow">←</span><span>'+L("اكتب الكود","Code")+'</span><span class="flowarrow">←</span>'+
 '<span>'+L("شغّل","Run")+'</span><span class="flowarrow">←</span><span>'+L("لاحظ وصحّح","Observe and fix")+'</span></div>'+
 '<p class="small">'+L("٤ وحدات · ٧ أمثلة جاهزة · ٨ أنواع مكونات · روبوت متتبع خط تفاعلي.",
    "4 units · 7 ready examples · 8 component types · interactive line-follower robot.")+'</p></div></div>'+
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
 '<p class="small">'+L("حساسا خط يقرآن السواد تحت الروبوت، والتحكم التفاضلي يصحح المسار لحظيًا. غيّر السرعة وقوة التصحيح وشاهد الاستقرار أو التذبذب — هذا هو قلب التحكم في الروبوتات.",
   "Two line sensors read the track beneath the robot and differential drive corrects its path live. Change speed and correction gain to see stability or oscillation.")+'</p>'+
 '<canvas id="robotCanvas" width="920" height="420" style="width:100%;height:auto;background:#0a1a1e;border-radius:16px"></canvas>'+
 '<div class="b-tools" style="margin-top:10px">'+
 '<button type="button" id="robotRun" class="run">'+L("تشغيل الروبوت","Run robot")+'</button>'+
 '<label class="small">'+L("السرعة","Speed")+' <input type="range" id="robotSpeed" min="20" max="140" value="70"></label>'+
 '<label class="small">'+L("قوة التصحيح","Correction gain")+' <input type="range" id="robotGain" min="0" max="300" value="130"></label>'+
 '<span class="small" id="robotOut" dir="ltr"></span></div></div>'+
 '<div class="w2-sec"><h3>'+L("وحدات الكتاب","Book units")+'</h3><div class="b-labs">'+
 UNITS.map(function(u,i){
   return '<div class="b-lab"><h4>'+L("الوحدة ","Unit ")+(i+1)+": "+u.t+'</h4><div class="src">'+u.src+'</div>'+
    '<ul class="lessons">'+u.lessons.map(function(x){return "<li>"+x+"</li>";}).join("")+'</ul>'+
    '<button type="button" data-ex="'+u.ex+'">'+L("افتح مثال الوحدة","Open unit example")+'</button></div>';
 }).join("")+'</div></div></div>';
 W2.wireBack(scr);
 /* free world at the very end of the book: units first, then the
    open board, code editor and robot */
 (function(){var wrap=scr.querySelector(".w2-wrap");if(!wrap)return;
   var units=wrap.querySelector(".w2-sec"),bench=wrap.querySelector(".bench");
   if(units&&bench)wrap.insertBefore(units,bench);
   var fh=document.createElement("div");fh.className="w2-sec";
   fh.innerHTML="<h3>"+L("العالم الحر في نهاية الكتاب","The free world at the end of the book")+"</h3><p>"+
     L("بعد وحدات الكتاب، اللوحة والكود والروبوت لك: وصّل أي مكون، اكتب أي اسكتش، وشاهد النتيجة تعمل أو تخطئ أمامك.",
       "After the book units, the board, code and robot are yours: connect any component, write any sketch, and watch it work or fail in front of you.")+"</p>";
   if(bench)wrap.insertBefore(fh,bench);})();
 /* ----- state ----- */
 var comps=[],pinState={},running=false,gen=null,virtualMs=0,waitUntil=0,lastFrame=0;
 function pinKey(p){return String(p);}
 function compForPin(p){return comps.find(function(c){return pinKey(c.pin)===pinKey(p);});}
 function analogValue(pin){
   var c=compForPin(pin);
   if(c){
     if(c.type==="ldr")return Math.round(c.slider*10.23);
     if(c.type==="pot")return Math.round(c.slider*10.23);
     if(c.type==="ultrasonic")return Math.round(c.slider); /* distance cm */
     if(c.type==="button")return c.pressed?1023:0;
   }
   return 0;
 }
 function digitalValue(pin){
   var c=compForPin(pin);
   if(c&&c.type==="button")return c.pressed?1:0;
   return pinState[pinKey(pin)]?1:0;
 }
 function setPin(pin,val,pwm){
   pinState[pinKey(pin)]=pwm?val:(val?255:0);
   var c=compForPin(pin);
   if(c){c.level=pinState[pinKey(pin)]/255;if(c.type==="servo"&&pwm)c.angle=Math.round(val/255*180);}
   renderComps();drawBoard();
 }
 function serialPrint(s){
   var el=scr.querySelector("#ardSerial");
   el.textContent=(el.textContent+s).slice(-3000);
   el.scrollTop=el.scrollHeight;
 }
 /* ----- executor ----- */
 var CONSTS={HIGH:1,LOW:0,OUTPUT:1,INPUT:0,INPUT_PULLUP:2,true:1,false:0,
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
    case "un":{var v=yield* evalExpr(e.e,env);
      if(e.op==="!")return v?0:1;if(e.op==="-")return -v;
      if(e.op==="++"){env.vars[e.e.name]=v+1;return v+1;}
      env.vars[e.e.name]=v-1;return v-1;}
    case "post":{var v2=yield* evalExpr(e.e,env);
      env.vars[e.e.name]=v2+(e.op==="++"?1:-1);return v2;}
    case "assign":{var val=yield* evalExpr(e.value,env);
      var cur=env.vars[e.target.name]||0;
      if(e.op==="+=")val=cur+val;else if(e.op==="-=")val=cur-val;
      else if(e.op==="*=")val=cur*val;else if(e.op==="/=")val=cur/val;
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
      }return 0;}
    case "call":{
      var args=[];
      for(var i=0;i<e.args.length;i++)args.push(yield* evalExpr(e.args[i],env));
      return yield* callBuiltin(e.name,args,env);}
    case "mcall":{
      var args2=[];
      for(var j=0;j<e.args.length;j++)args2.push(yield* evalExpr(e.args[j],env));
      if(e.obj.name==="Serial"){
        if(e.method==="println")serialPrint(args2.join(" ")+"\n");
        else if(e.method==="print")serialPrint(args2.join(" "));
        return 0;
      }
      /* servo object */
      var servo=env.vars[e.obj.name];
      if(servo&&servo.__servo){
        if(e.method==="attach")servo.pin=args2[0];
        if(e.method==="write"){var c=compForPin(servo.pin);
          if(c){c.angle=args2[0];renderComps();}
          pinState[pinKey(servo.pin)]=Math.round(args2[0]/180*255);drawBoard();}
        return 0;
      }
      return 0;}
   }
   return 0;
 }
 function* callBuiltin(name,args,env){
   switch(name){
    case "pinMode":return 0;
    case "digitalWrite":setPin(args[0],args[1],false);return 0;
    case "analogWrite":setPin(args[0],Math.max(0,Math.min(255,args[1])),true);return 0;
    case "digitalRead":return digitalValue(args[0]);
    case "analogRead":return analogValue(args[0]);
    case "delay":yield args[0];return 0;
    case "delayMicroseconds":yield args[0]/1000;return 0;
    case "millis":return Math.round(virtualMs);
    case "map":return (args[0]-args[1])*(args[4]-args[3])/(args[2]-args[1])+args[3];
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
   scr.querySelector("#ardRun").textContent=L("تشغيل الكود","Run code");}
 function startRun(){
   var msg=scr.querySelector("#ardMsg");
   try{
     var prog=W2.parseSketch(scr.querySelector("#ardCode").value);
     if(!prog.fns.setup&&!prog.fns.loop)throw new Error("setup() / loop() not found");
     scr.querySelector("#ardSerial").textContent="";
     pinState={};virtualMs=0;waitUntil=0;
     comps.forEach(function(c){c.level=0;c.freq=0;});
     gen=programGen(prog);running=true;
     msg.className="b-msg";msg.textContent="";
     scr.querySelector("#ardRun").textContent=L("الكود يعمل…","Running…");
     renderComps();drawBoard();
   }catch(err){
     running=false;
     msg.textContent=L("خطأ في الكود: ","Code error: ")+err.message;
     msg.className="b-msg show warn";
   }
 }
 (function loop(ts){
   requestAnimationFrame(loop);
   if(!scr.classList.contains("on"))return;
   var dt=lastFrame?Math.min(50,ts-lastFrame):16;lastFrame=ts;
   if(running&&gen){
     virtualMs+=dt;
     var steps=0;
     while(virtualMs>=waitUntil&&steps<400){
       try{
         var r=gen.next();
         if(r.done){stopRun();break;}
         waitUntil=virtualMs+(r.value||0);
         if(r.value>0)break;
       }catch(err){
         var msg=scr.querySelector("#ardMsg");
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
   var svg=scr.querySelector("#ardBoard");if(!svg)return;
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
   var box=scr.querySelector("#ardComps");if(!box)return;
   box.innerHTML=comps.map(function(c,i){
     var visual="";
     if(c.type==="led")visual='<span class="ard-led" style="background:rgba(255,215,94,'+(0.08+0.92*(c.level||0))+');box-shadow:0 0 '+(34*(c.level||0))+'px rgba(245,197,66,.9)"></span>';
     else if(c.type==="servo")visual='<b dir="ltr">'+Math.round(c.angle||0)+'°</b>';
     else if(c.type==="motor")visual='<b dir="ltr">'+Math.round((c.level||0)*100)+'%</b>';
     else if(c.type==="buzzer")visual='<b dir="ltr">'+(c.freq?c.freq+" Hz":"—")+'</b>';
     else if(c.type==="button")visual='<button type="button" data-press="'+i+'" class="b-btn">'+
       (c.pressed?L("مضغوط","Pressed"):L("اضغط واستمر","Press and hold"))+'</button>';
     else if(c.type==="ldr"||c.type==="pot"||c.type==="ultrasonic")
       visual='<input type="range" data-slider="'+i+'" min="0" max="'+(c.type==="ultrasonic"?200:100)+
         '" value="'+c.slider+'"><b dir="ltr">'+Math.round(c.slider)+
         (c.type==="ultrasonic"?" cm":"%")+'</b>';
     return '<div class="ard-comp">'+visual+'<b>'+L(COMPDEF[c.type].ar,COMPDEF[c.type].en)+'</b>'+
       '<label class="small">'+L("الطرف","Pin")+' <select data-pin="'+i+'">'+pinOptions(c.type,c.pin)+'</select></label>'+
       '<button type="button" data-delcomp="'+i+'" class="b-btn" aria-label="delete">✕</button></div>';
   }).join("")||'<p class="small">'+L("أضف مكونات من الأزرار أعلاه.","Add components from the buttons above.")+'</p>';
   box.querySelectorAll("[data-pin]").forEach(function(sel){
     sel.onchange=function(){var c=comps[+sel.dataset.pin];
       c.pin=isNaN(+sel.value)?sel.value:+sel.value;drawBoard();};});
   box.querySelectorAll("[data-delcomp]").forEach(function(b){
     b.onclick=function(){comps.splice(+b.dataset.delcomp,1);renderComps();drawBoard();};});
   box.querySelectorAll("[data-slider]").forEach(function(s){
     s.oninput=function(){comps[+s.dataset.slider].slider=+s.value;renderComps();};});
   box.querySelectorAll("[data-press]").forEach(function(b){
     var c=comps[+b.dataset.press];
     b.onpointerdown=function(){c.pressed=true;renderComps();};
     b.onpointerup=b.onpointerleave=function(){c.pressed=false;renderComps();};});
 }
 function loadExample(id){
   var ex=EXAMPLES.find(function(e){return e.id===id;});if(!ex)return;
   stopRun();
   scr.querySelector("#ardCode").value=ex.code;
   comps=ex.comps.map(function(pair){
     return{type:pair[0],pin:pair[1],level:0,angle:0,freq:0,pressed:false,
       slider:pair[0]==="ultrasonic"?80:50};});
   pinState={};renderComps();drawBoard();
   scr.querySelector("#ardSerial").textContent="";
 }
 scr.querySelectorAll("[data-ex]").forEach(function(b){
   b.onclick=function(){loadExample(b.dataset.ex);
     scr.querySelector("#ardCode").scrollIntoView({behavior:"smooth",block:"center"});};});
 scr.querySelectorAll("[data-addcomp]").forEach(function(b){
   b.onclick=function(){var type=b.dataset.addcomp;
     comps.push({type:type,pin:COMPDEF[type].pins==="a"?"A0":9,level:0,angle:0,freq:0,
       pressed:false,slider:type==="ultrasonic"?80:50});
     renderComps();};});
 scr.querySelector("#ardRun").onclick=startRun;
 scr.querySelector("#ardStop").onclick=stopRun;
 /* ----- robot ----- */
 var robot={x:460,y:120,th:0,on:false,trail:[]};
 scr.querySelector("#robotRun").onclick=function(){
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
   var cv=scr.querySelector("#robotCanvas");if(!cv)return;
   var ctx=cv.getContext("2d");
   ctx.fillStyle="#0a1a1e";ctx.fillRect(0,0,920,420);
   ctx.strokeStyle="#e9f3f0";ctx.lineWidth=26;
   ctx.beginPath();ctx.ellipse(460,210,330,130,0,0,7);ctx.stroke();
   ctx.strokeStyle="rgba(47,212,167,.5)";ctx.lineWidth=2;ctx.setLineDash([8,8]);
   ctx.beginPath();ctx.ellipse(460,210,330,130,0,0,7);ctx.stroke();ctx.setLineDash([]);
   if(robot.on&&dt>0&&dt<0.1){
     var speed=+scr.querySelector("#robotSpeed").value;
     var gain=+scr.querySelector("#robotGain").value/100;
     var fx=Math.cos(robot.th),fy=Math.sin(robot.th);
     var lx=robot.x+fx*26-fy*16,ly=robot.y+fy*26+fx*16;
     var rx=robot.x+fx*26+fy*16,ry=robot.y+fy*26-fx*16;
     var dl=trackDist(lx,ly),dr=trackDist(rx,ry);
     var sl=Math.max(0,1-dl/26),sr=Math.max(0,1-dr/26);
     var err=sl-sr;
     var vl=speed*(1-gain*err),vr=speed*(1+gain*err);
     var v=(vl+vr)/2,om=(vr-vl)/44;
     robot.th+=om*dt;robot.x+=Math.cos(robot.th)*v*dt;robot.y+=Math.sin(robot.th)*v*dt;
     scr.querySelector("#robotOut").textContent=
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
 loadExample("blink");
 drawRobot(0);
 W2.arduino={loadExample:loadExample,start:startRun,state:function(){
   return{comps:comps,pinState:pinState,running:running};}};
};
})();
