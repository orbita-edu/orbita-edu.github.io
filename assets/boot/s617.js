
"use strict";
(function(){
var W2=window.__ORB_W2,L=W2.L,fmtSI=W2.fmtSI;
/* ============ Measurement Academy (exp.1 extended to every instrument) ============ */
W2.buildMeasure=function(){
 var scr=W2.makeScreen("scr-measure");
 scr.innerHTML='<div class="w2-wrap">'+W2.head(
  L("أكاديمية أدوات القياس","Measurement Instruments Academy"),
  L("امتداد تجربة «القياس وأدواته» إلى كل أدوات المنصة: الأميتر والفولتميتر التناظري والرقمي، الملتيميتر، معايرة الأوسيلوسكوب، المطياف، والقدمة والميكرومتر.",
    "Experiment 1 extended to every instrument: analog and digital meters, multimeter, oscilloscope calibration, spectrometer, vernier and micrometer."),"scr-floyd")+
 '<div class="expchips"><button type="button" data-openexp="1">'+L("تجربة ١: القياس وأدواته — أكاديمية الأدوات","Experiment 1: Measurement and its tools")+'</button>'+
 '<button type="button" data-openexp="79">'+L("تجربة ٧٩: قياس المقاومة بالملتيميتر","Experiment 79: Resistance with a multimeter")+'</button>'+
 '<button type="button" data-openexp="100">'+L("تجربة ١٠٠: المطياف والمعايرة","Experiment 100: Spectrometer calibration")+'</button>'+
 '<button type="button" data-openexp="50">'+L("تجربة ٥٠: الجلفانومتر","Experiment 50: Galvanometer")+'</button></div>'+
 '<div class="ms-tabs">'+
 [[L("تناظري أم رقمي؟","Analog or digital?")],[L("الملتيميتر","Multimeter")],
  [L("معايرة الأوسيلوسكوب","Oscilloscope calibration")],[L("المطياف","Spectrometer")],
  [L("القدمة والميكرومتر","Vernier and micrometer")]]
 .map(function(t,i){return '<button type="button" data-mstab="'+i+'"'+(i===0?' class="on"':'')+'>'+t[0]+'</button>';}).join("")+
 '</div>'+
 /* pane 0 analog vs digital */
 '<div class="ms-pane on" data-mspane="0"><div class="ms-card"><h3>'+
  L("الأميتر التناظري والرقمي: نفس التيار، قراءتان","Analog and digital ammeter: same current, two readings")+'</h3>'+
  '<p>'+L("حرّك التيار الحقيقي ولاحظ: الإبرة التناظرية تُقرأ بتقدير بين التدريجات وتتأثر بزاوية النظر، بينما الرقمي يعطي أرقامًا ثابتة بدقة معلنة. في المقابل الإبرة أسرع في إظهار الاتجاه والتذبذب.",
          "Move the true current: the analog needle is estimated between graduations and suffers parallax, while digital gives fixed digits with stated accuracy. The needle is faster at showing trend and oscillation.")+'</p>'+
  '<label>'+L("التيار الحقيقي (مللي أمبير)","True current (mA)")+' <b id="msIv">62</b></label>'+
  '<input type="range" id="msI" min="0" max="100" step="0.5" value="62">'+
  '<div class="ms-two"><div><svg viewBox="0 0 300 190" style="width:100%;height:auto;background:#f7f3e8;border-radius:14px">'+
  '<path d="M40 160 A120 120 0 0 1 260 160" fill="none" stroke="#333" stroke-width="2"/>'+
  [0,20,40,60,80,100].map(function(v){var a=Math.PI-(v/100)*Math.PI;
    var x=150+112*Math.cos(a),y=160-112*Math.sin(a);
    var x2=150+96*Math.cos(a),y2=160-96*Math.sin(a);
    return '<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" stroke="#333" stroke-width="2"/>'+
      '<text x="'+(150+80*Math.cos(a))+'" y="'+(160-80*Math.sin(a)+4)+'" text-anchor="middle" font-size="13" font-weight="700">'+v+'</text>';}).join("")+
  '<line id="msNeedle" x1="150" y1="160" x2="150" y2="58" stroke="#c0392b" stroke-width="3.4" stroke-linecap="round"/>'+
  '<circle cx="150" cy="160" r="8" fill="#333"/><text x="150" y="186" text-anchor="middle" font-weight="800">mA</text></svg>'+
  '<p class="small">'+L("تناظري: أصغر تدريج ٢ مللي أمبير، والقراءة تقديرية بين خطين.","Analog: least count 2 mA, reading estimated between marks.")+'</p></div>'+
  '<div><div class="ms-digi" id="msDigi">62.0 mA</div>'+
  '<p class="small">'+L("رقمي: دقة نموذجية ±(0.5% + رقمين) — الرقم الأخير نفسه غير مؤكد.","Digital: typical accuracy ±(0.5% + 2 digits) — the last digit itself is uncertain.")+'</p>'+
  '<div class="ms-note" id="msLoadNote"></div></div></div></div></div>'+
 /* pane 1 multimeter */
 '<div class="ms-pane" data-mspane="1"><div class="ms-card"><h3>'+L("الملتيميتر: الوضع والمدى والدقة","Multimeter: mode, range and accuracy")+'</h3>'+
  '<p>'+L("اختر وضع القياس وغيّر القيمة الحقيقية: لاحظ اختيار المدى تلقائيًا وكيف تتغير الدقة المعلنة مع المدى. الأميتر يوصل على التوالي بمقاومة شبه صفرية، والفولتميتر على التوازي بمقاومة ضخمة، والأوميتر لا يعمل أبدًا على دائرة موصلة بالطاقة.",
          "Choose a mode and vary the true value: watch auto-ranging and how stated accuracy changes. Ammeter in series near zero resistance, voltmeter in parallel huge resistance, ohmmeter never on a powered circuit.")+'</p>'+
  '<div class="ms-tabs" id="msModes">'+
  [["V",L("جهد V","Voltage V")],["A",L("تيار A","Current A")],["Ω",L("مقاومة Ω","Resistance Ω")]]
   .map(function(m,i){return '<button type="button" data-mode="'+m[0]+'"'+(i===0?' class="on"':'')+'>'+m[1]+'</button>';}).join("")+'</div>'+
  '<label>'+L("القيمة الحقيقية","True value")+' <b id="msMv"></b></label>'+
  '<input type="range" id="msM" min="0" max="1000" step="1" value="482">'+
  '<div class="ms-digi" id="msMeter">—</div><p class="small" id="msMeterNote"></p></div></div>'+
 /* pane 2 scope calibration */
 '<div class="ms-pane" data-mspane="2"><div class="ms-card"><h3>'+
  L("معايرة مجس الأوسيلوسكوب","Oscilloscope probe compensation")+'</h3>'+
  '<p>'+L("كل أوسيلوسكوب يخرج إشارة معايرة مربعة 1kHz. وصّل المجس بها وعدّل مكثف التعويض في المجس حتى تصبح القمة مسطحة تمامًا: قمة مدببة تعني تعويضًا زائدًا، وقمة مستديرة تعني تعويضًا ناقصًا. حرّك المنزلق حتى تستقيم الموجة ثم افحص.",
          "Every oscilloscope outputs a 1 kHz square calibration signal. Connect the probe and adjust its compensation capacitor until the top is perfectly flat: a spike means over-compensated, a rounded top under-compensated.")+'</p>'+
  '<canvas id="msScope" width="920" height="300" style="width:100%;height:auto;background:#050d0f;border-radius:14px"></canvas>'+
  '<label>'+L("مكثف تعويض المجس","Probe compensation trimmer")+'</label>'+
  '<input type="range" id="msComp" min="0" max="100" step="1" value="18">'+
  '<button type="button" id="msCompCheck" style="background:var(--teal);color:#fff;border:none;border-radius:12px;padding:11px 20px;font:inherit;font-weight:800;cursor:pointer;min-height:48px">'+
  L("افحص المعايرة","Check calibration")+'</button> <span id="msCompResult" style="font-weight:800"></span>'+
  '<div class="ms-note">'+L("قراءة الأوسيلوسكوب: الجهد = عدد المربعات الرأسية × V/div، والزمن = المربعات الأفقية × time/div، والتردد مقلوب الدورة. جرّب ذلك على أوسيلوسكوب عالم الدوائر بقناتيه.",
    "Reading a scope: voltage = vertical divisions × V/div, time = horizontal divisions × time/div, frequency is the inverse of period. Practise on the Circuit World dual-channel scope.")+'</div></div></div>'+
 /* pane 3 spectrometer */
 '<div class="ms-pane" data-mspane="3"><div class="ms-card"><h3>'+L("المطياف: بصمة كل عنصر","Spectrometer: each element's fingerprint")+'</h3>'+
  '<p>'+L("المطياف يفصل الضوء إلى خطوط طيفية مميزة لكل عنصر. عايره أولًا بخطوط الزئبق المعلومة، ثم عرّف أي مصباح مجهول من مواضع خطوطه — كما في تجربة ١٠٠.",
          "The spectrometer separates light into lines unique to each element. Calibrate with known mercury lines, then identify any unknown lamp — as in experiment 100.")+'</p>'+
  '<div class="ms-tabs" id="msElems">'+
  [["Hg",L("زئبق (معايرة)","Mercury (calibration)")],["H",L("هيدروجين","Hydrogen")],
   ["He",L("هيليوم","Helium")],["Na",L("صوديوم","Sodium")]]
   .map(function(m,i){return '<button type="button" data-elem="'+m[0]+'"'+(i===0?' class="on"':'')+'>'+m[1]+'</button>';}).join("")+'</div>'+
  '<canvas id="msSpec" width="920" height="240" style="width:100%;height:auto;background:#050d0f;border-radius:14px"></canvas>'+
  '<p class="small" id="msSpecNote" dir="ltr" style="text-align:left"></p></div></div>'+
 /* pane 4 vernier */
 '<div class="ms-pane" data-mspane="4"><div class="ms-card"><h3>'+L("القدمة ذات الورنية والميكرومتر","Vernier caliper and micrometer")+'</h3>'+
  '<p>'+L("حرّك الفك: القراءة = قراءة المقياس الرئيسي قبل الصفر الورني + خط التطابق × 0.02 مم. الميكرومتر أدق: كمّ ثابت وجلبة دوارة بأصغر تدريج 0.01 مم. تدرب هنا ثم طبّق في تجربة ١.",
          "Move the jaw: reading = main scale before vernier zero + coinciding line × 0.02 mm. The micrometer is finer at 0.01 mm. Practise here, then apply in experiment 1.")+'</p>'+
  '<label>'+L("فتحة الفك (مم)","Jaw opening (mm)")+' <b id="msVv">23.46</b></label>'+
  '<input type="range" id="msV" min="0" max="60" step="0.02" value="23.46">'+
  '<svg id="msVernier" viewBox="0 0 920 190" style="width:100%;height:auto;background:#f7f3e8;border-radius:14px"></svg>'+
  '<p class="small" id="msVernierNote"></p></div></div>'+
 '</div>';
 W2.wireBack(scr);W2.wireExps(scr);
 scr.querySelectorAll("[data-mstab]").forEach(function(b){
   b.onclick=function(){
     scr.querySelectorAll("[data-mstab]").forEach(function(x){x.classList.toggle("on",x===b);});
     scr.querySelectorAll("[data-mspane]").forEach(function(p){
       p.classList.toggle("on",p.dataset.mspane===b.dataset.mstab);});
   };});
 /* analog vs digital */
 var msI=scr.querySelector("#msI");
 function drawMeters(){
   var v=parseFloat(msI.value);
   scr.querySelector("#msIv").textContent=v;
   var a=Math.PI-(v/100)*Math.PI;
   var needle=scr.querySelector("#msNeedle");
   needle.setAttribute("x2",150+102*Math.cos(a));
   needle.setAttribute("y2",160-102*Math.sin(a));
   scr.querySelector("#msDigi").textContent=v.toFixed(1)+" mA";
   scr.querySelector("#msLoadNote").innerHTML=
     L("تحميل الفولتميتر: على مقسم 1MΩ+1MΩ بجهد 12V، الفولتميتر الرقمي (10MΩ) يقرأ ","Voltmeter loading: on a 1 MΩ+1 MΩ divider at 12 V, a digital meter (10 MΩ) reads ")+
     "<b dir='ltr'>5.71 V</b>"+L(" بينما التناظري (20kΩ/V على مدى 10V) يقرأ "," while an analog meter (20 kΩ/V on 10 V range) reads ")+
     "<b dir='ltr'>2.00 V</b>"+L(" — الأداة نفسها تغيّر الدائرة التي تقيسها."," — the instrument itself changes the circuit it measures.");
 }
 msI.addEventListener("input",drawMeters);drawMeters();
 /* multimeter */
 var mode="V",msM=scr.querySelector("#msM");
 function drawMeter(){
   var raw=+msM.value,val,unit,range,acc;
   if(mode==="V"){val=raw/100;unit="V";range=val<=2?"2 V":val<=20?"20 V":"200 V";
     acc="±(0.5% + 2 digits)";}
   else if(mode==="A"){val=raw/10;unit="mA";range=val<=20?"20 mA":val<=200?"200 mA":"10 A";
     acc="±(1.0% + 3 digits)";}
   else{val=raw*10;unit="Ω";range=val<=2000?"2 kΩ":"20 kΩ";acc="±(0.8% + 2 digits)";}
   scr.querySelector("#msMv").textContent=val.toFixed(mode==="V"?2:0)+" "+unit;
   scr.querySelector("#msMeter").textContent=val.toFixed(mode==="V"?2:1)+" "+unit;
   scr.querySelector("#msMeterNote").textContent=
     L("المدى المختار تلقائيًا: ","Auto-selected range: ")+range+" · "+L("الدقة: ","Accuracy: ")+acc;
 }
 scr.querySelectorAll("#msModes button").forEach(function(b){
   b.onclick=function(){mode=b.dataset.mode;
     scr.querySelectorAll("#msModes button").forEach(function(x){x.classList.toggle("on",x===b);});
     drawMeter();};});
 msM.addEventListener("input",drawMeter);drawMeter();
 /* scope compensation */
 var comp=scr.querySelector("#msComp");
 function drawComp(){
   var cv=scr.querySelector("#msScope"),ctx=cv.getContext("2d");
   var k=(+comp.value-50)/50; /* -1 under, +1 over */
   ctx.fillStyle="#050d0f";ctx.fillRect(0,0,920,300);
   ctx.strokeStyle="rgba(140,210,198,.16)";
   for(var i=0;i<=10;i++){ctx.beginPath();ctx.moveTo(i*92,0);ctx.lineTo(i*92,300);ctx.stroke();}
   for(var j=0;j<=6;j++){ctx.beginPath();ctx.moveTo(0,j*50);ctx.lineTo(920,j*50);ctx.stroke();}
   ctx.strokeStyle="#2fd4a7";ctx.lineWidth=3.4;ctx.beginPath();
   for(var x=0;x<=920;x+=2){
     var ph=(x%368)/368;
     var target=ph<0.5?1:-1;
     var edge=ph<0.5?ph:ph-0.5;
     var settle=1-Math.exp(-edge*22);
     var yv=target*(settle+k*0.55*Math.exp(-edge*16)*(target>0?1:-1)*target);
     var y=150-yv*92;
     if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
   }
   ctx.stroke();
   ctx.fillStyle="#9fc4ba";ctx.font="700 15px sans-serif";ctx.textAlign="left";
   ctx.fillText("CAL 1 kHz · 3 Vpp",16,26);
 }
 comp.addEventListener("input",drawComp);drawComp();
 scr.querySelector("#msCompCheck").onclick=function(){
   var ok=Math.abs(+comp.value-50)<=6;
   var r=scr.querySelector("#msCompResult");
   r.textContent=ok?L("معايرة صحيحة: القمة مسطحة.","Correctly compensated: flat top.")
     :(+comp.value>50?L("تعويض زائد: القمة مدببة، قلّل المكثف.","Over-compensated: spiky top, reduce the trimmer.")
                     :L("تعويض ناقص: القمة مستديرة، زِد المكثف.","Under-compensated: rounded top, increase the trimmer."));
   r.style.color=ok?"var(--good)":"var(--amber)";
 };
 /* spectrometer */
 var LINES={Hg:[404.7,435.8,491.6,546.1,577.0,579.1],
   H:[410.2,434.0,486.1,656.3],He:[447.1,471.3,492.2,501.6,587.6,667.8],
   Na:[568.8,589.0,589.6,616.1]};
 var elem="Hg";
 function drawSpec(){
   var cv=scr.querySelector("#msSpec"),ctx=cv.getContext("2d");
   ctx.fillStyle="#050d0f";ctx.fillRect(0,0,920,240);
   for(var x=40;x<880;x++){
     var lam=380+(x-40)/840*340;
     var hue=270-(lam-380)/340*270;
     ctx.fillStyle="hsla("+hue+",90%,10%,1)";ctx.fillRect(x,30,1,150);
   }
   LINES[elem].forEach(function(lam){
     var x=40+(lam-380)/340*840;
     var hue=270-(lam-380)/340*270;
     ctx.fillStyle="hsla("+hue+",100%,68%,1)";ctx.fillRect(x-2,30,4,150);
     ctx.save();ctx.translate(x,196);ctx.rotate(-0.5);
     ctx.fillStyle="#c9f5e6";ctx.font="700 12px sans-serif";ctx.textAlign="right";
     ctx.fillText(lam.toFixed(1),0,0);ctx.restore();
   });
   ctx.fillStyle="#9fc4ba";ctx.font="700 14px sans-serif";ctx.textAlign="left";
   ctx.fillText("λ (nm) →",800,226);
   scr.querySelector("#msSpecNote").textContent=elem+" lines (nm): "+LINES[elem].join(", ");
 }
 scr.querySelectorAll("#msElems button").forEach(function(b){
   b.onclick=function(){elem=b.dataset.elem;
     scr.querySelectorAll("#msElems button").forEach(function(x){x.classList.toggle("on",x===b);});
     drawSpec();};});
 drawSpec();
 /* vernier */
 var msV=scr.querySelector("#msV");
 function drawVernier(){
   var v=parseFloat(msV.value);
   scr.querySelector("#msVv").textContent=v.toFixed(2);
   var svg=scr.querySelector("#msVernier"),x0=60,scale=13;
   var h='<rect x="40" y="40" width="840" height="46" rx="8" fill="#e8e0c8" stroke="#999"/>';
   for(var mm=0;mm<=60;mm++){
     var x=x0+mm*scale,len=mm%10===0?30:mm%5===0?22:14;
     h+='<line x1="'+x+'" y1="86" x2="'+x+'" y2="'+(86-len)+'" stroke="#333" stroke-width="1.6"/>';
     if(mm%10===0)h+='<text x="'+x+'" y="66" text-anchor="middle" font-size="13" font-weight="700">'+mm+'</text>';
   }
   var vx=x0+v*scale;
   h+='<rect x="'+(vx-6)+'" y="96" width="330" height="52" rx="8" fill="#d8cfb2" stroke="#999"/>';
   for(var k=0;k<=50;k++){
     var x2=vx+k*(scale*0.98),len2=k%10===0?28:k%5===0?20:12;
     var coinc=Math.abs((v%1)-k*0.02)<0.011;
     h+='<line x1="'+x2+'" y1="96" x2="'+x2+'" y2="'+(96+len2)+'" stroke="'+
       (coinc?"#c0392b":"#333")+'" stroke-width="'+(coinc?3:1.4)+'"/>';
   }
   h+='<text x="'+vx+'" y="168" text-anchor="middle" font-size="13" font-weight="800" fill="#c0392b">0</text>';
   svg.innerHTML=h;
   var main=Math.floor(v),frac=Math.round((v-main)/0.02);
   scr.querySelector("#msVernierNote").textContent=
     L("القراءة = ","Reading = ")+main+" mm + "+frac+" × 0.02 mm = "+v.toFixed(2)+" mm";
 }
 msV.addEventListener("input",drawVernier);drawVernier();
};
})();
