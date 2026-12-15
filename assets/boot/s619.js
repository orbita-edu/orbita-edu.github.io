
"use strict";
(function(){
var W2=window.__ORB_W2,L=W2.L;
/* ===== 1) Units: click to open, every lesson with its experiment + explanation ===== */
function bookGateRefresh(){
  ["scr-serway","scr-hecht","scr-cengel","scr-floyd","scr-arduino"].forEach(function(id){
    var cards=Array.from(document.querySelectorAll("#"+id+" [data-unit-card]"));
    cards.forEach(function(card,i){
      var prev=cards[i-1];
      var locked=i>0&&!(prev&&window.__ORB_BOOK_PASS&&
        window.__ORB_BOOK_PASS[prev.dataset.quizUid]);
      card.classList.toggle("unit-locked",locked);
      var btn=card.querySelector(".unit-toggle");
      if(btn){btn.disabled=locked;btn.setAttribute("aria-disabled",locked?"true":"false");
        btn.setAttribute("aria-expanded",card.classList.contains("unit-open")?"true":"false");}
      var note=card.querySelector(".unit-lock-note");
      if(locked&&!note){
        note=document.createElement("p");note.className="unit-lock-note small";
        note.textContent=L("مقفلة: اجتز امتحان الوحدة السابقة بنسبة 75% على الأقل لتفتح هذه الوحدة.",
          "Locked: pass the previous unit exam with at least 75% to open this unit.");
        card.appendChild(note);
      }else if(!locked&&note)note.remove();
      if(locked)card.classList.remove("unit-open");
      var doneBadge=card.querySelector("[data-unitdone]");
      if(doneBadge)doneBadge.textContent=(window.__ORB_BOOK_PASS&&
        window.__ORB_BOOK_PASS[card.dataset.quizUid])?" \u2713 "+L("مكتملة","Complete"):"";
    });
  });
  /* lesson badges: saved bench progress is visible on the lesson
     itself — best grade when extracted, readings count while working */
  var st=window.__ORB_BOOK_BENCH_STATE||{};
  document.querySelectorAll("[data-lesson-badge]").forEach(function(el){
    var e=st[el.dataset.lessonBadge];
    if(!e){el.textContent="";return;}
    var nd=e.rows?new Set(e.rows.map(function(r){return r[0];})).size:0;
    el.textContent=(typeof e.best==="number")
      ?" \u2713 "+L("درجتك ","Grade ")+e.best+"/100"
      :(nd?" \u00b7 "+nd+"/6 "+L("قراءات محفوظة","saved readings"):"");
  });
}
window.__ORB_BOOK_GATE_REFRESH=bookGateRefresh;
function enhanceUnits(){
  document.querySelectorAll("#scr-serway [data-unit-card],#scr-hecht [data-unit-card],#scr-cengel [data-unit-card],#scr-floyd [data-unit-card],#scr-arduino [data-unit-card]")
  .forEach(function(card){
    if(card.dataset.unitEnhanced)return;
    var h4=card.querySelector("h4");if(!h4)return;
    card.dataset.unitEnhanced="1";
    var scrId=card.dataset.bookScreen||card.closest(".screen").id;
    var unitIx=+card.dataset.unitIndex||0;
    var body=document.createElement("div");body.className="unit-body";
    while(h4.nextSibling)body.appendChild(h4.nextSibling);
    card.appendChild(body);
    var btn=document.createElement("button");
    btn.type="button";btn.className="unit-toggle";
    btn.innerHTML='<span>'+h4.innerHTML+'</span><span class="chev">▾</span>';
    card.replaceChild(btn,h4);
    btn.setAttribute("aria-expanded","false");
    btn.onclick=function(){if(!btn.disabled){card.classList.toggle("unit-open");
      btn.setAttribute("aria-expanded",card.classList.contains("unit-open")?"true":"false");}};
    var ul=body.querySelector("ul.lessons");
    if(ul){
      var wrap=document.createElement("div");
      Array.from(ul.querySelectorAll("li")).forEach(function(li,i){
        var row=document.createElement("button");
        row.type="button";row.className="lesson-row";
        row.innerHTML='<span class="lesson-num">'+(i+1)+'</span><span class="lesson-title">'
          +li.textContent.replace(/</g,"&lt;")+'</span>'
          +'<span class="lesson-badge" data-lesson-badge="'+scrId+":"+unitIx+":"+i+'"></span>'
          +'<span class="lesson-chev" aria-hidden="true">▾</span>';
        var detail=document.createElement("div");detail.className="lesson-detail";
        detail.innerHTML=/* calm: no paragraph wall — bench + Orbi */""+
          '<button type="button" data-book-lesson="'+scrId+":"+unitIx+":"+i+'">'+
            L("افتح تجربة الدرس","Open the lesson experiment")+'</button>'+
          '<button type="button" data-lesson-orbi="'+li.textContent.replace(/"/g,"")+'">'+
            L("اسأل أوربي عن الدرس","Ask Orbi about this lesson")+'</button>';
        row.setAttribute("aria-expanded","false");
        row.onclick=function(){detail.classList.toggle("show");
          row.setAttribute("aria-expanded",detail.classList.contains("show")?"true":"false");};
        wrap.appendChild(row);wrap.appendChild(detail);
      });
      ul.replaceWith(wrap);
      wrap.querySelectorAll("[data-book-lesson]").forEach(function(b){
        b.onclick=function(){
          var parts=b.dataset.bookLesson.split(":");
          b.disabled=true;
          window.__ORB_LOAD_BOOK_BENCH().then(function(ok){
            b.disabled=false;
            if(ok)window.__ORB_BOOK_BENCH.open(parts[0],+parts[1],+parts[2]);
          });
        };});
      wrap.querySelectorAll("[data-lesson-orbi]").forEach(function(b){
        b.onclick=function(){
          var fab=document.getElementById("orbiFab");
          if(fab&&fab.style.display!=="none")fab.click();
          var input=document.getElementById("orbiInput");
          if(input){input.value=L("اشرح لي درس: ","Explain this lesson: ")+b.dataset.lessonOrbi;
            var send=document.getElementById("orbiSend");if(send)send.click();}
        };});
    }
  });
  ["scr-serway","scr-hecht","scr-cengel","scr-floyd","scr-arduino"].forEach(function(id){
    var cards=Array.from(document.querySelectorAll("#"+id+" [data-unit-card]"));
    var current=cards.find(function(card,i){
      var passed=window.__ORB_BOOK_PASS&&window.__ORB_BOOK_PASS[card.dataset.quizUid];
      var prevPassed=i===0||(window.__ORB_BOOK_PASS&&window.__ORB_BOOK_PASS[cards[i-1].dataset.quizUid]);
      return prevPassed&&!passed;
    })||cards[cards.length-1];
    if(current&&!cards.some(function(c){return c.classList.contains("unit-open");}))
      current.classList.add("unit-open");
  });
  bookGateRefresh();
}
/* ===== 2) Free Virtual World: design anything, errors + scope ===== */
function buildFree(){
  if(document.getElementById("scr-free"))return;
  var scr=W2.makeScreen("scr-free");
  scr.innerHTML='<div class="w2-wrap">'+W2.head(
   L("العالم الحر: صمّم أي دائرة","Free World: design any circuit"),
   L("منضدة حرة بلا مهمة مفروضة: ابنِ أي دائرة تخطر ببالك، والمنضدة تفحص أخطاءك لحظيًا — قصر، ليد بلا حماية، فيوز محترق، عقدة عائمة — وتريك إشارة أي عقدة على الأوسيلوسكوب.",
     "A free bench with no imposed task: build any circuit you imagine; the bench checks your errors live — shorts, unprotected LEDs, blown fuses, floating nodes — and shows any node's signal on the oscilloscope."),"scr-worlds")+
  '<div class="bench" id="freeBench"></div>'+
  '<div class="b-task show" id="freeDiag"><b>'+L("فحص المنضدة قبل وأثناء التشغيل","Bench check before and during power")+'</b>'+
  '<div id="freeDiagBody" style="margin-top:8px"></div></div></div>';
  W2.wireBack(scr);
  var bench=W2.createBench(scr.querySelector("#freeBench"),{id:"free"});
  bench.load(function(a){
    var b=a.add("battery",170,320,9,90),r=a.add("resistor",470,140,220),
        led=a.add("led",740,140),am=a.add("ammeter",740,380,0,90),g=a.add("ground",170,500);
    a.wire(b.id,0,r.id,0);a.wire(r.id,1,led.id,0);a.wire(led.id,1,am.id,0);
    a.wire(am.id,1,b.id,1);a.wire(b.id,1,g.id,0);a.probe(led.id,0,1);
  });
  function diagnose(){
    var st=bench.state(),issues=[];
    if(!st.comps.length)issues.push(L("اللوحة فارغة: أضف مكونات من المكتبة.","Board is empty: add components from the library."));
    var hasSrc=st.comps.some(function(c){return c.type==="battery"||c.type==="funcgen"||c.type==="currentsrc";});
    if(st.comps.length&&!hasSrc)issues.push(L("لا يوجد مصدر طاقة في الدائرة.","No power source in the circuit."));
    if(st.comps.length&&!st.comps.some(function(c){return c.type==="ground";}))
      issues.push(L("لا يوجد أرضي: أضف أرضيًا حتى تكون جهود العقد مرجعية واضحة على الأوسيلوسكوب.","No ground: add one so node voltages have a clear reference on the scope."));
    st.comps.forEach(function(c){
      var I=Math.abs(st.sol?st.sol.I[c.id]||0:0);
      if(c.type==="led"&&I>0.06)issues.push(L("ليد بتيار أعلى من ٦٠ مللي أمبير: أضف مقاومة حماية على التوالي.","LED above 60 mA: add a series protection resistor."));
      if(c.type==="fuse"&&c.blown)issues.push(L("فيوز محترق: أصلح سبب التيار الزائد ثم استبدله.","Blown fuse: fix the overcurrent cause, then replace it."));
      if((c.type==="battery"||c.type==="funcgen")&&I>10)
        issues.push(L("قصر محتمل على المصدر: التيار أعلى من ١٠ أمبير.","Possible short across the source: current above 10 A."));
      if(c.type==="resistor"&&st.sol&&Math.abs((st.sol.V[c.id]||0)*I)>2)
        issues.push(L("مقاومة تتبدد فيها قدرة أعلى من ٢ واط: ستسخن بشدة في الحقيقة.","A resistor dissipating over 2 W: it would overheat in reality."));
    });
    var wired={};
    st.wires.forEach(function(w){wired[w.a]=1;wired[w.b]=1;});
    var floating=st.comps.filter(function(c){return !wired[c.id];});
    if(floating.length)issues.push(L("مكونات غير موصلة: ","Unconnected components: ")+floating.length);
    var body=scr.querySelector("#freeDiagBody");
    body.innerHTML=issues.length?issues.map(function(x){return "• "+x;}).join("<br>")
      :"<span class='unitdone'>✓ "+L("لا أخطاء: الدائرة سليمة فيزيائيًا. جرّب تغيير القيم وراقب الموجة.",
        "No errors: the circuit is physically sound. Change values and watch the waveform.")+"</span>";
  }
  setInterval(function(){if(scr.classList.contains("on"))diagnose();},900);
  diagnose();
  W2.freeBench=bench;
}
/* ===== 3) Arduino: boards gallery, missions with pre-power check, find-the-part, assembly tray ===== */
var BOARDS=[
["Arduino Uno R3","ATmega328P · 16 MHz · 5 V · 14 digital / 6 analog",5],
["Arduino Nano","ATmega328P · 16 MHz · 5 V · breadboard friendly",5],
["Arduino Mega 2560","ATmega2560 · 16 MHz · 5 V · 54 digital / 16 analog",5],
["ESP32 DevKit V1","Dual-core 240 MHz · Wi-Fi + Bluetooth · 3.3 V",3.3],
["NodeMCU ESP8266","80 MHz · Wi-Fi · 3.3 V",3.3],
["STM32 Blue Pill","ARM Cortex-M3 · 72 MHz · 3.3 V",3.3],
["Raspberry Pi Pico","RP2040 dual-core · 133 MHz · 3.3 V",3.3],
["Raspberry Pi 4","Quad-core Linux computer · 3.3 V GPIO",3.3]
];
function enhanceArduino(){
  var scr=document.getElementById("scr-arduino");
  if(!scr||document.getElementById("ardBoards"))return;
  var bench=scr.querySelector(".bench");
  var sec=document.createElement("div");
  sec.className="bench";sec.id="ardBoards";sec.style.marginTop="16px";
  sec.innerHTML='<h3>'+L("معرض اللوحات الثماني","The eight boards gallery")+'</h3>'+
   '<p class="small">'+L("كل لوحة يقابلها بنّاء الروبوتات: اختر لوحة لترى منطق جهدها ومواصفاتها. انتبه: لوحات 3.3V لا تتحمل إشارات 5V على أطرافها.",
     "Every board a robot builder meets: pick one to see its logic voltage and specs. Note: 3.3 V boards cannot tolerate 5 V signals on their pins.")+'</p>'+
   '<div class="boardgrid">'+BOARDS.map(function(b,i){
     return '<button type="button" class="boardcard'+(i===0?" on":"")+'" data-board="'+i+'"><b>'+b[0]+
       '</b><span>'+b[1]+'</span></button>';}).join("")+'</div>'+
   '<p class="small" id="boardNote"></p>'+
   '<h3 style="margin-top:18px">'+L("مهمة التوصيل: فحص قبل التشغيل","Wiring mission: check before power")+'</h3>'+
   '<p class="small">'+L("المهمة الحالية من مثال الكود المفتوح: وصّل كل مكون على طرفه الصحيح كما في الكود، ثم اضغط فحص التوصيل قبل تشغيل الكود. المنضدة تتحقق من كل وصلة قبل الطاقة.",
     "The current mission comes from the open code example: connect each component to its correct pin as in the code, then check wiring before running. The bench verifies every connection before power.")+'</p>'+
   '<div id="missionSteps"></div>'+
   '<div class="b-tools"><button type="button" id="missionCheck" class="run">'+
   L("افحص التوصيل قبل التشغيل","Check wiring before power")+'</button>'+
   '<span class="small" id="missionResult"></span></div>'+
   '<h3 style="margin-top:18px">'+L("ابحث عن الجزء","Find the part")+'</h3>'+
   '<p class="small" id="findPrompt"></p>'+
   '<svg id="findBoard" viewBox="0 0 640 300" style="width:100%;height:auto;background:#073b3f;border-radius:16px" role="img" aria-label="Find the part board"></svg>'+
   '<p class="small" id="findResult"></p>'+
   '<h3 style="margin-top:18px">'+L("صينية التجميع: ركّب اللوحة بنفسك","Assembly tray: build the board yourself")+'</h3>'+
   '<p class="small">'+L("اضغط كل جزء لتركيبه ولحامه على اللوحة بالترتيب الصحيح: منفذ USB، المتحكم، منظم الجهد، الكريستالة، المكثفات، ثم صفوف الأطراف.",
     "Tap each part to place and solder it in the right order: USB port, microcontroller, voltage regulator, crystal, capacitors, then pin headers.")+'</p>'+
   '<div id="trayParts"></div><p class="small" id="trayResult"></p>';
  bench.parentNode.insertBefore(sec,bench.nextSibling);
  /* boards */
  function boardNote(i){
    var b=BOARDS[i];
    sec.querySelector("#boardNote").textContent=b[0]+" — "+b[1]+" · "+
      L("منطق الجهد ","Logic voltage ")+b[2]+" V"+
      (b[2]===3.3?L(" — يحتاج محول مستوى لإشارات 5V، والمحركات دائمًا عبر سائق وتغذية مناسبة."," — needs a level shifter for 5 V signals, and motors always need a driver and suitable supply.")
                 :L(" — منطق 5V للحساسات المتوافقة، لكن المحرك لا يوصل بطرف إشارة: سائق وتغذية مناسبة دائمًا."," — 5 V logic for compatible sensors, but a motor never connects to a signal pin: driver and suitable supply always."));
  }
  sec.querySelectorAll("[data-board]").forEach(function(btn){
    btn.onclick=function(){
      sec.querySelectorAll("[data-board]").forEach(function(x){x.classList.toggle("on",x===btn);});
      boardNote(+btn.dataset.board);};});
  boardNote(0);
  /* mission steps from current components */
  function missionSteps(){
    var box=sec.querySelector("#missionSteps");
    if(!W2.arduino){box.innerHTML="";return;}
    var comps=W2.arduino.state().comps;
    box.innerHTML=comps.map(function(c,i){
      return '<div class="mission-step" data-step="'+i+'"><span class="dot">'+(i+1)+'</span><span>'+
       L("وصّل ","Connect ")+"<b>"+c.type+"</b>"+L(" على الطرف "," to pin ")+"<b>"+c.pin+"</b>"+
       L(" كما هو مكتوب في الكود، ولا تنسَ الأرضي المشترك GND."," as written in the code, and do not forget the common GND.")+
       '</span></div>';}).join("")+
     '<div class="mission-step"><span class="dot">✓</span><span>'+
     L("راجع القطبية: الليد والسيرفو والمحرك لهم اتجاه، والجهد الزائد يحرق الحساسات 3.3V.",
       "Check polarity: LED, servo and motor have direction, and overvoltage burns 3.3 V sensors.")+'</span></div>';
  }
  missionSteps();
  sec.querySelector("#missionCheck").onclick=function(){
    missionSteps();
    var code=(document.getElementById("ardCode")||{}).value||"";
    var comps=W2.arduino?W2.arduino.state().comps:[];
    var consts={},m;
    var constRe=/(?:const\s+)?(?:int|byte|long)\s+(\w+)\s*=\s*(A[0-5]|\d+)\s*;/g;
    while((m=constRe.exec(code)))consts[m[1]]=m[2];
    function resolve(tok){return consts[tok]!=null?String(consts[tok]):String(tok);}
    var used={},modes={};
    var callRe=/(pinMode|digitalWrite|digitalRead|analogWrite|analogRead|pulseIn|tone|noTone|attach)\s*\(\s*([A-Za-z_]\w*|A[0-5]|\d+)\s*(?:,\s*([A-Za-z_]\w*|\d+))?/g;
    while((m=callRe.exec(code))){
      var pin=resolve(m[2]);used[pin]=used[pin]||[];used[pin].push(m[1]);
      if(m[1]==="pinMode")modes[pin]=m[3];
    }
    if(code.indexOf("LED_BUILTIN")>=0)used["13"]=(used["13"]||[]).concat(["digitalWrite"]);
    var bad=[],warn=[],seen={};
    comps.forEach(function(c,i){
      var pin=String(c.pin),problems=[];
      var pins=[pin];
      if(c.type==="ultrasonic")pins.push(String(+pin+1));
      pins.forEach(function(pp){
        if(seen[pp])problems.push(L("طرف مكرر مع مكون آخر","pin shared with another component"));
        seen[pp]=c.type;
      });
      var analogComp=(c.type==="ldr"||c.type==="pot");
      if(analogComp&&!/^A[0-5]$/.test(pin))problems.push(L("حساس تناظري لازم على A0 إلى A5","analog sensor must sit on A0-A5"));
      if(!analogComp&&/^A/.test(pin))problems.push(L("مكون رقمي على طرف تناظري","digital component on an analog pin"));
      if(c.type==="ultrasonic"){
        if(!used[pin]||used[pin].indexOf("digitalWrite")<0)
          problems.push(L("Trig غير مكتوب في الكود","Trig is not driven in code"));
        var echo=String(+pin+1);
        if(!used[echo]||used[echo].indexOf("pulseIn")<0)
          problems.push(L("Echo لازم يقرأ بـ pulseIn على الطرف ","Echo must be read with pulseIn on pin ")+echo);
        if(modes[pin]!=="OUTPUT")problems.push(L("Trig لازم OUTPUT","Trig must be OUTPUT"));
        if(modes[echo]!=="INPUT")problems.push(L("Echo لازم INPUT","Echo must be INPUT"));
      }else if(!used[pin]){
        problems.push(L("الطرف لا يستخدمه الكود فعليًا","pin is not actually used by the code"));
      }
      if(c.type==="button"&&modes[pin]!=="INPUT_PULLUP")
        problems.push(L("الزر يحتاج INPUT_PULLUP أو مقاومة سحب خارجية","button needs INPUT_PULLUP or an external pull resistor"));
      if((c.type==="led"||c.type==="buzzer"||c.type==="motor")&&modes[pin]!=="OUTPUT")
        problems.push(L("المخرج يحتاج pinMode OUTPUT","output needs pinMode OUTPUT"));
      if(c.type==="motor")warn.push(L("المحرك عبر سائق وتغذية مناسبة، لا من طرف الإشارة","motor through a driver and suitable supply, never from the signal pin"));
      if(c.type==="led")warn.push(L("الليد بمقاومة 220Ω وقطبية صحيحة","LED with a 220 ohm resistor and correct polarity"));
      if(c.type==="servo")warn.push(L("السيرفو الكبير يحتاج تغذية خارجية مناسبة مع GND مشترك","a large servo needs a suitable external supply with common GND"));
      var step=sec.querySelector('[data-step="'+i+'"]');
      if(step)step.classList.toggle("done",!problems.length);
      if(problems.length)bad.push(c.type+" → "+pin+": "+problems.join("، "));
    });
    var r=sec.querySelector("#missionResult");
    r.textContent=bad.length?
      L("قبل التشغيل، صلّح: ","Before power, fix: ")+bad.join(" | ")
      :L("التوصيل سليم: كل مكون على طرفه في الكود وباتجاهه الصحيح. ","Wiring is sound: every component is on its code pin with the right direction. ")
       +(warn.length?L("تنبيه: ","Note: ")+warn.join("، "):L("شغّل بأمان.","Power up safely."));
    r.style.color=bad.length?"#f0ad4e":"#2fd4a7";
  };
  /* find the part */
  var PARTS=[
    ["USB",90,200,L("منفذ USB: البرمجة والطاقة","USB port: programming and power")],
    ["MCU",320,150,L("المتحكم ATmega328P: عقل اللوحة","ATmega328P microcontroller: the board's brain")],
    ["Crystal",320,96,L("الكريستالة 16MHz: نبض التوقيت","16 MHz crystal: the timing heartbeat")],
    ["Regulator",150,110,L("منظم الجهد: يحول الدخل إلى 5V ثابتة","Voltage regulator: makes a steady 5 V")],
    ["Reset",560,80,L("زر إعادة التشغيل","Reset button")],
    ["Headers",320,62,L("صفوف الأطراف الرقمية D2–D13","Digital pin headers D2–D13")]
  ];
  var target=0,found=0;
  function drawFind(){
    var svg=sec.querySelector("#findBoard");
    var h='<rect x="30" y="40" width="580" height="220" rx="18" fill="#0a6d74" stroke="#2fd4a7" stroke-width="2"/>';
    PARTS.forEach(function(p,i){
      h+='<g data-part="'+i+'" style="cursor:pointer">'+
        (p[0]==="MCU"?'<rect x="250" y="110" width="140" height="80" rx="8" fill="#12262a" stroke="#9fc4ba"/>':
         p[0]==="USB"?'<rect x="58" y="172" width="64" height="56" rx="8" fill="#c0c8cc"/>':
         p[0]==="Headers"?'<rect x="110" y="50" width="420" height="24" rx="6" fill="#12262a"/>':
         '<circle cx="'+p[1]+'" cy="'+p[2]+'" r="17" fill="#12262a" stroke="#9fc4ba" stroke-width="2"/>')+
        '<text x="'+p[1]+'" y="'+(p[2]+5)+'" text-anchor="middle" fill="#eafff6" font-weight="800" font-size="13">'+p[0]+'</text></g>';
    });
    svg.innerHTML=h;
    sec.querySelector("#findPrompt").textContent=
      L("اضغط على: ","Tap on: ")+PARTS[target][3]+"  ("+found+"/"+PARTS.length+")";
    svg.querySelectorAll("[data-part]").forEach(function(g){
      g.onclick=function(){
        var r=sec.querySelector("#findResult");
        if(+g.dataset.part===target){
          found++;target=(target+1)%PARTS.length;
          r.textContent=found>=PARTS.length?
            L("أحسنت: عرفت أجزاء اللوحة كلها.","Excellent: you know every part of the board.")
            :L("صحيح. التالي…","Correct. Next…");
          if(found>=PARTS.length){found=0;target=0;}
        }else r.textContent=L("ليس هذا الجزء — جرّب مرة أخرى.","Not that part — try again.");
        drawFind();
      };});
  }
  drawFind();
  /* assembly tray */
  var TRAY=[L("منفذ USB","USB port"),L("المتحكم ATmega328P","ATmega328P MCU"),
    L("منظم الجهد","Voltage regulator"),L("الكريستالة","Crystal"),
    L("المكثفات","Capacitors"),L("صفوف الأطراف","Pin headers")];
  var placed=0;
  var tray=sec.querySelector("#trayParts");
  tray.innerHTML=TRAY.map(function(p,i){
    return '<button type="button" class="tray-part" data-tray="'+i+'">'+p+'</button>';}).join("");
  tray.querySelectorAll("[data-tray]").forEach(function(b){
    b.onclick=function(){
      var r=sec.querySelector("#trayResult");
      if(+b.dataset.tray===placed){
        b.classList.add("placed");placed++;
        r.textContent=placed>=TRAY.length?
          L("اللوحة اكتملت ولُحمت: جاهزة لأول اسكتش.","Board complete and soldered: ready for its first sketch.")
          :L("رُكّب ولُحم. التالي في الترتيب…","Placed and soldered. Next in order…");
        if(placed>=TRAY.length)placed=0;
      }else r.textContent=L("هذا الجزء يأتي لاحقًا في ترتيب التجميع.","That part comes later in the assembly order.");
    };});
}
/* ===== 4) Chemistry world base (future world 6, global platform) ===== */
function buildChem(){
  if(document.getElementById("scr-chem"))return;
  var scr=W2.makeScreen("scr-chem");
  scr.innerHTML='<div class="w2-wrap">'+W2.head(
   L("عالم الكيمياء: الأساس","Chemistry World: the foundation"),
   L("أساس عالم الكيمياء القادم في أوربيتا: تفاعلات بألوان حقيقية — كاشف حمض وقاعدة، إحلال معدني، اختبار لهب، وترسيب — مبني على كتاب Brown & LeMay بنفس نظام العوالم الخمسة.",
     "The foundation of Orbita's coming chemistry world: reactions with real colours — acid–base indicator, metal displacement, flame tests and precipitation — built on Brown & LeMay in the same worlds system."),"scr-worlds")+
  '<div class="bookrow">'+W2.bookCover("bk-measure","Orbita Future World","Chemistry: The Central Science",
    L("الكيمياء: العلم المركزي","Chemistry: the central science"),"Brown · LeMay · Bursten")+
  '<div class="bookinfo"><h3>Chemistry: The Central Science</h3><p>'+
   L("أوربيتا تتوسع من الفيزياء إلى العلوم كلها: هذا أساس عالم الكيمياء بوحدات الكتاب وتفاعلات تفاعلية ملوّنة، وسيكتمل بنفس نظام الوحدات والدروس والتجارب والامتحانات.",
     "Orbita grows from physics to all sciences: this is the chemistry world's foundation with book units and colourful interactive reactions.")+'</p>'+
  '<div class="flowsteps"><span>'+L("وحدات كتاب","Book units")+'</span><span class="flowarrow">←</span><span>'+
   L("تفاعلات ملوّنة","Coloured reactions")+'</span><span class="flowarrow">←</span><span>'+L("تجارب وامتحانات","Experiments and exams")+'</span></div></div></div>'+
  '<div class="ms-two">'+
  '<div class="ms-card"><h3>'+L("كاشف الحمض والقاعدة","Acid–base indicator")+'</h3>'+
  '<p>'+L("حرّك الأس الهيدروجيني pH وشاهد لون الكاشف العام يتدرج من الأحمر الحمضي إلى البنفسجي القاعدي.",
    "Move the pH and watch universal indicator sweep from acidic red to alkaline violet.")+'</p>'+
  '<div class="chem-flask"><svg viewBox="0 0 150 190" style="width:100%;height:auto">'+
  '<path d="M60 10 h30 v45 l38 95 a14 14 0 0 1 -13 20 H35 a14 14 0 0 1 -13 -20 L60 55 Z" fill="none" stroke="#7d99a3" stroke-width="4"/>'+
  '<path id="chemLiquid" d="M42 105 L108 105 L128 150 a14 14 0 0 1 -13 20 H35 a14 14 0 0 1 -13 -20 Z" fill="#e74c3c" opacity=".85"/></svg></div>'+
  '<label>pH <b id="chemPhV">1</b></label><input type="range" id="chemPh" min="0" max="14" step="0.5" value="1">'+
  '<p class="small" id="chemPhNote"></p></div>'+
  '<div class="ms-card"><h3>'+L("اختبار اللهب وإحلال المعادن","Flame tests and metal displacement")+'</h3>'+
  '<p>'+L("اختر ملحًا معدنيًا لترى لون لهبه المميز، وتذكر سلسلة النشاط: المعدن الأنشط يحل محل الأقل نشاطًا في محلوله — الزنك في كبريتات النحاس الزرقاء يرسب نحاسًا أحمر ويبهت اللون.",
    "Pick a metal salt to see its flame colour, and recall the reactivity series: a more reactive metal displaces a less reactive one — zinc in blue copper sulfate deposits red copper as the blue fades.")+'</p>'+
  '<div class="ms-tabs" id="chemFlames">'+
  [["Na","#f5c542",L("صوديوم: أصفر","Sodium: yellow")],["K","#b388ff",L("بوتاسيوم: بنفسجي","Potassium: lilac")],
   ["Cu","#2fd4a7",L("نحاس: أخضر مزرق","Copper: blue-green")],["Ca","#e0655a",L("كالسيوم: أحمر قرميدي","Calcium: brick red")],
   ["Li","#e74c3c",L("ليثيوم: قرمزي","Lithium: crimson")]]
   .map(function(f,i){return '<button type="button" data-flame="'+f[1]+'" data-name="'+f[2]+'"'+(i===0?' class="on"':'')+'>'+f[0]+'</button>';}).join("")+'</div>'+
  '<svg viewBox="0 0 300 190" style="width:100%;height:auto;background:#071114;border-radius:14px">'+
  '<path id="chemFlame" d="M150 165 C110 120 128 70 150 25 C172 70 190 120 150 165 Z" fill="#f5c542" opacity=".92"/>'+
  '<rect x="70" y="165" width="160" height="10" rx="5" fill="#456"/></svg>'+
  '<p class="small" id="chemFlameNote"></p></div></div>'+
  '<div class="w2-sec"><h3>'+L("وحدات الكتاب المخططة","Planned book units")+'</h3><div class="w2-units">'+
  [[L("المادة والقياس","Matter and measurement")],[L("الذرات والجزيئات والأيونات","Atoms, molecules and ions")],
   [L("التفاعلات الكيميائية والحسابات","Chemical reactions and stoichiometry")],
   [L("الأحماض والقواعد والاتزان","Acids, bases and equilibrium")],
   [L("الكيمياء الحرارية","Thermochemistry")],[L("الكيمياء الكهربائية","Electrochemistry")]]
   .map(function(u,i){return '<div class="w2-unit"><h4>'+L("الوحدة ","Unit ")+(i+1)+": "+u[0]+
     '</h4><div class="src">Brown & LeMay — Chemistry: The Central Science</div></div>';}).join("")+
  '</div></div></div>';
  W2.wireBack(scr);
  var ph=scr.querySelector("#chemPh");
  function drawPh(){
    var v=parseFloat(ph.value);
    scr.querySelector("#chemPhV").textContent=v;
    var colors=["#c0392b","#e74c3c","#e67e22","#f39c12","#f5c542","#d4e157","#7ac74f",
      "#2ecc71","#1abc9c","#16a085","#2471a3","#2e5fa3","#5b3ea8","#7d3c98","#8e44ad"];
    scr.querySelector("#chemLiquid").setAttribute("fill",colors[Math.round(v)]);
    scr.querySelector("#chemPhNote").textContent=
      v<7?L("وسط حمضي: أيونات هيدروجين زائدة.","Acidic: excess hydrogen ions."):
      v>7?L("وسط قاعدي: أيونات هيدروكسيد زائدة.","Alkaline: excess hydroxide ions."):
          L("متعادل تمامًا عند pH=7.","Perfectly neutral at pH 7.");
  }
  ph.addEventListener("input",drawPh);drawPh();
  scr.querySelectorAll("[data-flame]").forEach(function(b){
    b.onclick=function(){
      scr.querySelectorAll("[data-flame]").forEach(function(x){x.classList.toggle("on",x===b);});
      scr.querySelector("#chemFlame").setAttribute("fill",b.dataset.flame);
      scr.querySelector("#chemFlameNote").textContent=b.dataset.name;
    };});
  scr.querySelector("#chemFlameNote").textContent=L("صوديوم: أصفر","Sodium: yellow");
}
/* ===== hub extra cards: free world + chemistry ===== */
function hubCards(){
  var grid=document.querySelector("#scr-worlds .w2-grid");
  if(!grid||document.getElementById("hubChemCard"))return;
  [["hubChemCard","scr-chem",L("عالم الكيمياء — الأساس","Chemistry World — foundation"),
    L("تفاعلات ملوّنة وكاشف pH واختبار لهب: بداية توسع أوربيتا لكل العلوم.",
      "Coloured reactions, pH indicator and flame tests: Orbita expanding to all sciences.")]]
  .forEach(function(c){
    var b=document.createElement("button");
    b.type="button";b.className="w2-card";b.id=c[0];
    b.innerHTML='<div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg></div>'+
      '<h3>'+c[2]+'</h3><p>'+c[3]+'</p>';
    b.onclick=function(){if(typeof showScreen==="function")showScreen(c[1]);};
    grid.appendChild(b);
  });
}
/* ===== language switch rebuilds worlds in the new language ===== */
function wireLangRebuild(){
  if(typeof applyLang!=="function"||window.__w2LangWired)return;
  window.__w2LangWired=true;
  var prev=applyLang,last=(typeof LANG!=="undefined")?LANG:"en";
  applyLang=function(l){
    prev(l);
    if(l===last)return;
    last=l;
    ["scr-serway","scr-floyd","scr-arduino","scr-hecht","scr-cengel","scr-measure","scr-worlds","scr-free","scr-chem"]
      .forEach(function(id){var el=document.getElementById(id);if(el)el.remove();});
    var bc=document.getElementById("bookCourses");if(bc)bc.remove();
    var ln=document.getElementById("launchNote");if(ln)ln.remove();
    if(W2.launchGate)W2.launchGate();
    if(W2.homeCards)W2.homeCards();
    var qa=document.getElementById("qaWorldsCard");if(qa)qa.remove();
    try{W2.buildSerway();W2.buildFloyd();W2.buildArduino();W2.buildHecht();
        W2.buildCengel();W2.buildMeasure();if(W2.buildHub)W2.buildHub();}catch(e){console.error(e);}
    enhanceAll();
    if(W2.injectBookCourses)W2.injectBookCourses();
    var cur=(typeof currentScreen!=="undefined")?currentScreen:"scr-home";
    if(document.getElementById(cur)&&typeof showScreen==="function")showScreen(cur);
  };
}
function enhanceAll(){
  try{enhanceUnits();}catch(e){console.error("units",e);}
  try{buildFree();}catch(e){console.error("free",e);}
  try{enhanceArduino();}catch(e){console.error("ardEnh",e);}
  try{buildChem();}catch(e){console.error("chem",e);}
  try{hubCards();}catch(e){console.error("hubCards",e);}
}
function init2(){enhanceAll();wireLangRebuild();
  new MutationObserver(function(){hubCards();}).observe(document.body,{childList:true,subtree:true});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(init2,50);});
else setTimeout(init2,50);
})();
