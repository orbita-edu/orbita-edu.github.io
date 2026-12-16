/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 63 (the sonometer:
   standing waves in a stretched wire, Waves specialty conversion
   to the optics standard). A struck tuning fork drives the wire
   and the paper rider jumps when the vibrating length makes the
   wire's fundamental equal the fork: f = (1/2L) sqrt(T/mu), so
   (2fL)^2 = T/mu and plotting (2fL)^2 against the tension T for
   many fork-and-load combinations gives a line through the
   origin whose slope is 1/mu. Aim audit (2026-12-12): the
   shipped bench plotted f against 1/L at one fixed load for
   four forks, then checked the tension law with one more row;
   the redesign authorised for this batch folds both laws into
   one slope over at least six counted combinations spanning at
   least three loads and three forks, with the three calibrated
   steel wires (diameters 0.22, 0.24 and 0.26 mm stated on the
   sample card, mu from the steel density 7850 kg/m^3 exactly as
   audited before) as the samples. Constants honest: forks 256
   to 512 Hz, loads 1 to 5 kg, bridge 12 to 90 cm on the 1 mm
   ruler, resonance half-width 1.5 Hz in the detuning, fork
   decay time constant 12 s (raised from 4 s in the
   core-specialty tour, 2026-12-16: at 4 s the fork faded
   before a student could hunt the peak millimetre by
   millimetre, and the decaying amplitude percent made
   positions incomparable; a real fork rings far longer). The displayed amplitude carries
   seeded scatter of 0.02 at the percent granularity (200-seed
   audit over all three wires, worst mu error 0.11 percent).
   Gates as shipped: recording with the fork faded to silence
   is refused by name; a row off the amplitude peak on the 1 mm
   grid is excluded by name; a repeated fork-and-load
   combination is excluded by name.
   Registration: LAB_BENCH_BUILDERS[63] and window.ORB_LAB_63
   via ORB_WAVE_ENGINE. Apparatus drawn with ORB_WAVE_KIT;
   samples in the dock popover only, fork and load stations in
   the glass side menu, the bridge, fork and rider in the scene
   as the same hand controls. No in-scene panels or permanent
   text.
   ===================================================================== */
"use strict";
/* Typed readings (keypad campaign, final batch): Record opens
   the Orbita keypad; the student reads the scale, meter or
   display and types the value, recorded exactly as typed into
   table, graph, extraction and the score out of 100 by
   deviation bands. Only impossible entries outside the
   instrument range are rejected, named by the pad. Readout and
   hint text never disclose the value before entry; the
   instrument itself is the reading source. */
(function(){
var WK=window.ORB_WAVE_KIT;
var G=9.81,GAMMA=1.5,TAU=12000,SND=0.15;
var FORKS=[256,288,320,384,440,512];
var LOADS=[1,2,3,4,5];
var LMIN=12,LMAX=90,NEED=6;
var SAMPLES=[0.22,0.24,0.26].map(function(dmm,i){
  var d=dmm/1000,mu=7850*Math.PI*(d/2)*(d/2);
  var names=[["أ","A"],["ب","B"],["ج","C"]][i];
  return{key:"abc"[i],d:dmm,mu:mu,
    nameAr:"السلك "+names[0]+" · قطر "+dmm.toFixed(2)+" mm",
    nameEn:"Wire "+names[1]+" · diameter "+dmm.toFixed(2)+" mm"};
});
function f0(sm,load,Lcm){
  return Math.sqrt(load*G/sm.mu)/(2*(Lcm/100));
}
function resp(sm,fork,load,Lcm){
  var dF=f0(sm,load,Lcm)-fork;
  return GAMMA/Math.sqrt(dF*dF+GAMMA*GAMMA);
}
function ampDisp(sm,fork,load,Lcm){
  var sc=(typeof orbScatter==="function")
    ?orbScatter("63|"+sm.key+"|"+fork+"|"+load+"|"+Math.round(Lcm*10),0.02):0;
  return Math.max(0,Math.min(1,resp(sm,fork,load,Lcm)+sc));
}
function atPeak(sm,fork,load,Lcm){
  var r=ampDisp(sm,fork,load,Lcm);
  /* Near the true peak (displayed amplitude at least half its
     resonance value, where the rider jumps) AND a local maximum
     on the 1 mm grid: a scatter bump far from resonance, where
     the amplitude stands near zero, is not a peak. */
  /* Scatter tolerance (tour repair, 2026-12-16): the displayed
     amplitude carries 0.02 seeded scatter, so a strict local
     maximum on the 1 mm grid excluded rows the student had
     hunted to a 93 percent peak with the rider jumping. The
     peak test now allows one scatter band against neighbours. */
  return r>=0.5
    &&r>=ampDisp(sm,fork,load,Math.max(LMIN,Lcm-0.1))-0.021
    &&r>=ampDisp(sm,fork,load,Math.min(LMAX,Lcm+0.1))-0.021;
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){
    var T=r.load*G,v=2*r.f*(r.L/100);
    return{x:T,y:v*v,f:r.f,load:r.load,L:r.L};})
    .sort(function(a,b){return a.x-b.x;});
  var loads=new Set(counted.map(function(r){return r.load;})).size;
  var forks=new Set(counted.map(function(r){return r.f;})).size;
  var gates={counted:counted.length,need:NEED,loads:loads,forks:forks,
    offpeak:excluded.some(function(r){return r.cause==="offpeak";}),
    repeat:excluded.some(function(r){return r.cause==="repeat";})};
  if(counted.length<NEED||loads<3||forks<3)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  pts.forEach(function(p){sxy+=p.x*p.y;sxx+=p.x*p.x;});
  var slope=sxy/sxx,mu=1000/slope,muAcc=sm.mu*1000;
  var err=Math.abs(mu-muAcc)/muAcc*100;
  var xrows=pts.map(function(p){
    return["نقطة شوكة "+p.f+" Hz وكتلة "+p.load+" kg: مربع سرعة الموجة من طولك",
      "Fork "+p.f+" Hz, load "+p.load+" kg point: squared wave speed from your length",
      "(2fL)² = (2×"+p.f+"×"+(p.L/100).toFixed(3)+")² = "+p.y.toFixed(0)+" m²/s², T = "+p.x.toFixed(1)+" N"];
  });
  xrows.push(["ميل خط (2fL)² ضد T من نقطة الأصل، وهو مقلوب الكثافة الخطية",
    "The slope of the (2fL) squared against T line through the origin, the reciprocal of the linear density",
    "slope = Σ(T·(2fL)²)/ΣT² = "+slope.toFixed(0)+" m/kg"]);
  xrows.push(["التعويض: الكثافة الخطية من مقلوب الميل",
    "Substituting: the linear density from the reciprocal of the slope",
    "μ = 1/slope = "+mu.toFixed(3)+" g/m"]);
  xrows.push(["الكثافة المقبولة لهذا السلك ونسبة خطأ مستخرجك",
    "The accepted density of this wire and your percentage error",
    "μ true = "+muAcc.toFixed(3)+" g/m (error "+err.toFixed(2)+"%)"]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},slope:slope,mu:mu,err:err,xrows:xrows,
    result:{sym:"μ",value:+mu.toFixed(3),unit:"g/m",
      accepted:+muAcc.toFixed(3),errPct:err},
    explainAr:"ضربت الشوكات بنفسك وحركت الجسر المتحرك بيدك على المسطرة حتى قفز الراكب الورقي عند قمة سعة الاهتزاز، وسجلت طول الرنين لست تركيبات على الأقل من الشوكة والكتلة المعلقة على "+T(sm.nameAr,sm.nameEn)+". رسم (2fL)² ضد الشد T أعطى خطًا من الأصل ميله "+slope.toFixed(0)+" m/kg، فالكثافة الخطية المستخرجة μ = "+mu.toFixed(3)+" g/m ضد المقبولة "+muAcc.toFixed(3)+" g/m بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: سرعة الموجة في الوتر يحددها صراع الشد والكتلة الخطية، وميل واحد يجمع قانوني التردد والشد معًا.",
    explainEn:"You struck the forks yourself and moved the movable bridge by hand along the ruler until the paper rider jumped at the peak of the vibration amplitude, recording the resonant length for at least six fork-and-load combinations on the "+sm.nameEn.toLowerCase()+". Plotting (2fL) squared against the tension T gave a line through the origin of slope "+slope.toFixed(0)+" m/kg, so the extracted linear density is mu = "+mu.toFixed(3)+" g/m against the accepted "+muAcc.toFixed(3)+" g/m, an error of "+err.toFixed(2)+" percent. The lesson: the wave speed on a string is set by the contest of tension and linear density, and one slope gathers the frequency law and the tension law together."};
}
function env(b){
  if(!b.struckAt)return 0;
  var e=Math.exp(-(Date.now()-b.struckAt)/TAU);
  return e<0.01?0:e;
}
function state(b,sm){
  var fork=b.fork||288,load=b.load||3,L=b.L==null?45:b.L;
  var e=env(b),amp=ampDisp(sm,fork,load,L)*e;
  return{fork:fork,load:load,L:L,env:e,sounding:e>=SND,amp:amp,
    resp:resp(sm,fork,load,L),riderOff:!!b.riderOff};
}
/* scene geometry: fixed bridge x=92, ruler 5.6 px per cm */
var X0=92,PX=5.6,WIREY=196;
function xOf(L){return X0+L*PX;}
function scene(b,sm,st){
  var s=WK.room("w63");
  var bx=xOf(st.L),pulX=648;
  s+=WK.counter({p:"w63",x:496,y:24,w:200,h:104,
    value:Math.round(st.amp*100)+" %",
    label:T("سعة اهتزاز الوتر","WIRE AMPLITUDE"),
    sub:"T = "+(st.load*G).toFixed(1)+" N"});
  s+=WK.board({p:"w63",x:44,y:228,w:560,h:52});
  s+=WK.rulerH({p:"w63",x:X0,y:288,px:PX,from:0,to:95,step:1,
    numEvery:10,unit:"cm"});
  s+='<line x1="52" y1="'+WIREY+'" x2="'+X0+'" y2="'+WIREY+'" stroke="#9fb0bd" stroke-width="2"/>';
  var ampPx=st.sounding?34*st.amp:0;
  s+=WK.stringWave({x0:X0,x1:bx,y:WIREY,n:1,amp:ampPx,
    phase:Date.now()/90,locked:st.resp>0.92,col:"#5ef2c0"});
  s+='<line x1="'+n2(bx)+'" y1="'+WIREY+'" x2="'+pulX+'" y2="'+WIREY+'" stroke="#9fb0bd" stroke-width="1.8"/>';
  s+=WK.bridge({p:"w63",x:X0,y:WIREY,selected:false});
  s+=WK.bridge({p:"w63",x:bx,y:WIREY,selected:true});
  s+=WK.plate({p:"w63",x:40,y:150,w:104,text:T("الجسر الثابت","FIXED BRIDGE")});
  s+=WK.pulley({p:"w63",cx:pulX,cy:WIREY,r:17});
  s+='<line x1="'+(pulX+17)+'" y1="'+WIREY+'" x2="'+(pulX+17)+'" y2="252" stroke="#9fb0bd" stroke-width="1.8"/>';
  s+=WK.massStack({p:"w63",x:pulX+17,yTop:252,discs:Math.min(5,st.load),
    label:st.load+" kg"});
  var mid=(X0+bx)/2;
  var vib=st.sounding?1.5*Math.sin(Date.now()/24):0;
  s+=WK.fork({p:"w63",x:mid,y:52,h:76,vib:vib,label:st.fork+" Hz"});
  if(st.riderOff)s+=WK.rider({x:mid+30,y:222,off:true});
  else s+=WK.rider({x:mid,y:WIREY-ampPx*Math.abs(Math.sin(Date.now()/90))-2,off:false});
  s+=WK.pads({p:"w63",minus:{x:452,y:352,w:52,h:44},
    plus:{x:584,y:352,w:52,h:44}});
  s+=WK.plate({p:"w63",x:452,y:404,w:184,
    text:T("الجسر المتحرك بيدك","MOVABLE BRIDGE BY HAND")});
  s+=WK.plate({p:"w63",x:44,y:404,w:250,text:T(sm.nameAr,sm.nameEn)});
  return s;
  function n2(v){return Math.round(v*10)/10;}
}
function setL(b,v,api){
  var nv=Math.max(LMIN,Math.min(LMAX,Math.round(v*10)/10));
  if(nv===b.L)return;
  b.L=nv;api.paintAll();
}
function strike(b,sm,api){
  var st=state(b,sm);
  b.struckAt=Date.now();b.riderOff=false;
  api.tone(st.fork,2.6);api.paintAll();
  api.hint(T("ضربت شوكة "+st.fork+" Hz فطنّت فوق الوتر ووضعت الراكب الورقي على منتصفه. حرّك الجسر بيدك حتى تبلغ السعة أقصاها ويقفز الراكب، ثم سجّل قبل أن يخفت الصوت.",
    "You struck the "+st.fork+" Hz fork; it rings over the wire and you placed the paper rider at its midpoint. Move the bridge by hand until the amplitude peaks and the rider jumps, then record before the sound fades."));
}
var spec={
 n:63,samples:SAMPLES,
 initBench:function(b){b.fork=288;b.load=3;b.L=45;b.struckAt=0;b.riderOff=false;},
 onSwitch:function(b,sm){b.struckAt=0;b.riderOff=false;},
 sceneAria:function(){return T("مساحة عمل السونوميتر: المس الشوكة لضربها، واسحب الجسر المتحرك بيدك على المسطرة حتى قمة سعة الاهتزاز وقفز الراكب الورقي، وسجّل طول الرنين، وبدّل الشوكة والكتلة المعلقة من القائمة الجانبية والسلك من قائمة العينات في الدوك",
   "The sonometer workspace: tap the fork to strike it, drag the movable bridge by hand along the ruler to the peak of the vibration amplitude where the paper rider jumps, record the resonant length, and switch the fork and hanging load from the side menu and the wire from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","الشوكة f (Hz)","الكتلة m (kg)","الشد T (N)","طول الرنين L (cm)","(2fL)² (m²/s²)","الحالة",""],
 colsEn:["Run","Fork f (Hz)","Load m (kg)","Tension T (N)","Resonant length L (cm)","(2fL) squared (m²/s²)","Status",""],
 tableIntro:function(sm){return T("، وطول الرنين لكل تركيبة من صيدك أنت لقمة السعة وقفز الراكب، والرسم (2fL)² ضد الشد وميله مقلوب الكثافة الخطية. المطلوب ست تركيبات محسوبة على الأقل بينها ثلاث كتل وثلاث شوكات.",
   ", the resonant length of each combination from your own hunt for the amplitude peak and the rider's jump, and the graph (2fL) squared against tension whose slope is the reciprocal of the linear density. At least six counted combinations spanning three loads and three forks are required.");},
 graphIntro:function(){return T(" : مربع سرعة الموجة ضد الشد"," : squared wave speed against tension");},
 graph:{prefix:"w63G",xAr:"الشد T (N)",xEn:"Tension T (N)",
   yAr:"(2fL)² (m²/s²)",yEn:"(2fL) squared (m²/s²)",
   xMin:0,xMax:52,yMin:0,yMax:175000,
   xFmt:function(v){return v.toFixed(0);},
   yFmt:function(v){return (v/1000).toFixed(0)+"k";}},
 rowCells:function(r,i){var T2=r.load*G,v=2*r.f*(r.L/100);
   return[i+1,r.f+" Hz",r.load,T2.toFixed(1),r.L.toFixed(1),
     Math.round(v*v)];},
 causeText:function(c){
   if(c==="offpeak")return T("خارج قمة الرنين","off the resonance peak");
   if(c==="repeat")return T("تركيبة مكررة محسوبة من قبل","repeated combination, already counted");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ست تركيبات محسوبة على الأقل بينها ثلاث كتل معلقة وثلاث شوكات مختلفة: تركيباتك المحسوبة الآن "+g.counted+" من "+NEED+" عند "+g.loads+" كتل و"+g.forks+" شوكات. أكمل الصيد عند تركيبات متباعدة حتى يثبت ميل الخط.",
     "The extraction opens after at least six counted combinations spanning three hanging loads and three different forks: your counted combinations now are "+g.counted+" of "+NEED+" at "+g.loads+" loads and "+g.forks+" forks. Complete the hunt at well-spread combinations so the line's slope is pinned down.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("تركيبات محسوبة ","Counted combinations ")+g.counted+"/"+NEED,g.counted>=NEED],
   [T("ثلاث كتل وثلاث شوكات","Three loads and three forks"),g.loads>=3&&g.forks>=3],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("تركيبات محسوبة ","counted combinations ")+ex.gates.counted+"/"+NEED;},
 recLabel:function(b,sm,st){return T("تسجيل طول رنين "+st.fork+" Hz وكتلة "+st.load+" kg","Record the resonant length, "+st.fork+" Hz and "+st.load+" kg");},
 readout:function(b,sm,st){
   return "f = "+st.fork+" Hz · m = "+st.load+" kg · "
     +Math.round(st.amp*100)+" %";},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · تركيبات محسوبة "," rows · counted combinations ")
     +ex.gates.counted+"/"+NEED
     +T(" · كتل "," · loads ")+ex.gates.loads+"/3"
     +T(" · شوكات "," · forks ")+ex.gates.forks+"/3.";
   var step,next;
   if(!st.sounding){
     step=T("الخطوة: ","Step: ")+id+T(": الشوكة صامتة والوتر غير مدفوع، والتسجيل مرفوض الآن.",
       ": the fork is silent and the wire undriven, and recording is refused now.");
     next=T("المس الشوكة لضربها، ثم حرّك الجسر بيدك حتى قمة السعة وسجّل قبل أن يخفت الصوت.",
       "Tap the fork to strike it, then move the bridge by hand to the amplitude peak and record before the sound fades.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": ست تركيبات محسوبة على الأقل والاستخراج مفتوح.",
       ": at least six counted combinations and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو اصطد تركيبة أخرى لتقوية الميل.",
       "Open the graph and extraction panel and press the finish button, or hunt another combination to strengthen the slope.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": شوكة "+st.fork+" Hz تطنّ وكتلة "+st.load+" kg معلقة وسعة الاهتزاز "+Math.round(st.amp*100)+" بالمئة.",
       ": the "+st.fork+" Hz fork rings with a "+st.load+" kg load hanging, the vibration amplitude "+Math.round(st.amp*100)+" percent.");
     next=T("حرّك الجسر ملليمترًا بملليمتر حتى تبلغ السعة أقصاها ويقفز الراكب الورقي، ثم سجّل الطول.",
       "Move the bridge millimetre by millimetre until the amplitude peaks and the paper rider jumps, then record the length.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(){return T("المس الشوكة لضربها، واسحب الجسر المتحرك بيدك على المسطرة حتى قمة سعة الاهتزاز وقفز الراكب، ثم سجّل طول الرنين.",
   "Tap the fork to strike it, drag the movable bridge by hand along the ruler to the peak of the vibration amplitude where the rider jumps, then record the resonant length.");},
 keypad:function(b,sm,st){
   if(!st.sounding)return null;
   return[{title:"Resonant length L",unit:"cm",min:12,max:90,
     hint:T("اقرأ موضع الجسر على المسطرة لأقرب 0.1 cm واكتبه بنفسك؛ يتسجل كما كتبته.","Read the bridge position on the ruler to the nearest 0.1 cm and type it yourself; recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.sounding)return{refuse:T("التسجيل مرفوض الآن: الشوكة خفتت إلى الصمت فالوتر غير مدفوع ولا رنين يُصطاد. المس الشوكة لضربها من جديد ثم اصطد وسجّل.",
     "Recording refused now: the fork has faded to silence, so the wire is undriven and there is no resonance to hunt. Tap the fork to strike it again, then hunt and record.")};
   var cause=null;
   if(!atPeak(sm,st.fork,st.load,st.L))cause="offpeak";
   else if(sm.rows.some(function(r){return r.counted&&r.f===st.fork&&r.load===st.load;}))cause="repeat";
   return{row:{f:st.fork,load:st.load,L:vals?vals[0]:st.L,
     counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت تركيبة شوكة "+row.f+" Hz وكتلة "+row.load+" kg: طول الرنين "+row.L.toFixed(1)+" cm عند قمة السعة، وهي محسوبة في الاستخراج. تركيبات محسوبة "+ex.gates.counted+" من "+NEED+".",
     "You recorded the "+row.f+" Hz fork and "+row.load+" kg load combination: resonant length "+row.L.toFixed(1)+" cm at the amplitude peak, counted in the extraction. Counted combinations "+ex.gates.counted+" of "+NEED+".");
 },
 excludedText:function(row){
   if(row.cause==="offpeak")
     return T("سجّلت التركيبة لكنها مستبعدة من الاستخراج: الجسر خارج قمة الرنين، فالسعة عند طول "+row.L.toFixed(1)+" cm ليست أقصاها والراكب لم يقفز. المطلوب: القمة نفسها حيث تهبط السعة في الاتجاهين عند خطوة الملليمتر.",
       "You recorded the combination but it is excluded from the extraction: the bridge stands off the resonance peak, so the amplitude at length "+row.L.toFixed(1)+" cm is not its maximum and the rider did not jump. Required: the peak itself, where the amplitude falls in both directions at the millimetre step.");
   return T("سجّلت التركيبة لكنها مستبعدة من الاستخراج: شوكة "+row.f+" Hz وكتلة "+row.load+" kg محسوبة في جدولك من قبل وتكرارها لا يضيف نقطة جديدة للخط. المطلوب: تركيبة أخرى متباعدة.",
     "You recorded the combination but it is excluded from the extraction: the "+row.f+" Hz fork and "+row.load+" kg load are already counted in your table and repeating them adds no new point to the line. Required: another well-spread combination.");
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:T("الشوكة الرنانة","Tuning fork"),
     options:FORKS.map(function(f){return{label:f+" Hz",
       sub:f===st.fork?T("الشوكة الآن","Fork now"):T("اضربها بعد الاختيار","Strike it after choosing"),
       on:f===st.fork};}),
     pick:function(i){b.fork=FORKS[i];b.struckAt=0;api.paintAll();api.snd("tap");
       api.hint(T("وضعت شوكة "+b.fork+" Hz فوق الوتر. المسها لضربها ثم اصطد قمة السعة بالجسر.",
         "You placed the "+b.fork+" Hz fork over the wire. Tap it to strike it, then hunt the amplitude peak with the bridge."));}},
    {title:T("الكتلة المعلقة","Hanging load"),
     options:LOADS.map(function(m){return{label:m+" kg",
       sub:m===st.load?T("المعلقة الآن","Hanging now")
         :(sm.rows.some(function(r){return r.counted&&r.load===m;})
           ?T("لها صفوف محسوبة","Has counted rows"):T("بلا صفوف بعد","No rows yet")),
       on:m===st.load};}),
     pick:function(i){b.load=LOADS[i];api.paintAll();api.snd("tap");
       api.hint(T("علّقت كتلة "+b.load+" kg فصار الشد "+(b.load*G).toFixed(1)+" N. اضرب الشوكة واصطد طول الرنين الجديد بالجسر.",
         "You hung a "+b.load+" kg load, so the tension is "+(b.load*G).toFixed(1)+" N. Strike the fork and hunt the new resonant length with the bridge."));}},
    {title:T("السلك قيد القياس","Wire in use"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("تركيبات محسوبة ","Counted combinations ")+ex.gates.counted+"/"+NEED,
       T("المسطرة لأقرب 1 mm","Ruler to the nearest 1 mm")]}
   ];
 },
 dragStart:function(b,sm,st,p){
   return Math.abs(p.x-xOf(st.L))<=34&&p.y>=150&&p.y<=300;
 },
 dragMove:function(b,sm,st,p,api){setL(b,(p.x-X0)/PX,api);},
 tap:function(b,sm,st,p,api){
   var mid=(X0+xOf(st.L))/2;
   if(Math.hypot(p.x-mid,p.y-90)<=46){strike(b,sm,api);return;}
   if(p.x>=452&&p.x<=504&&p.y>=352&&p.y<=396){setL(b,b.L-0.1,api);return;}
   if(p.x>=584&&p.x<=636&&p.y>=352&&p.y<=396){setL(b,b.L+0.1,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setL(b,b.L+0.1,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setL(b,b.L-0.1,api);return true;}
   if(e.key==="Enter"||e.key===" "){strike(b,sm,api);return true;}
   return false;
 },
 tick:function(b,sm,api){
   var st=state(b,sm),changed=false;
   if(st.sounding){
     if(st.resp>0.92&&!b.riderOff){b.riderOff=true;}
     api.paintState();changed=true;
   }
   return changed;
 },
 sortRows:function(rows){rows.sort(function(a,b){
   return a.load-b.load||a.f-b.f;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.f,r.load,r.L];});},
 reportCols:{f:["الشوكة f (Hz)","Fork f (Hz)"],
   load:["الكتلة m (kg)","Load m (kg)"],
   L:["طول الرنين L (cm)","Resonant length L (cm)"]},
 meta:function(sm,ex){return{wire:sm.key,d:sm.d,
   combos:ex.gates.counted,muExt:+ex.mu.toFixed(3)};}
};
window.ORB_WAVE_ENGINE(spec);
})();
