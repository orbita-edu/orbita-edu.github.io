/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 76 (the
   electrochemical equivalent of copper, electricity retrofit,
   2026-12-12). The student weighs a copper cathode on the dial
   balance (0.001 g least count) and types the mass, fits it in
   the copper voltameter, sets the current with the rheostat,
   reads the analogue ammeter (0-1 A, 0.01 A) and types the
   current, closes the knife switch so current and experiment
   stopwatch start together for a chosen duration, then washes,
   dries and reweighs the cathode, typing the second mass. A
   wrong-but-plausible typed value is recorded as typed; only
   impossible values outside an instrument range are rejected.
   Instruments carry seeded scatter at granularity. Aim: at
   least six runs of well-spread charge Q = I t; mass gain
   against charge is a straight line through the origin whose
   slope is the electrochemical equivalent z, compared with the
   accepted 0.329 mg/C. Three cathodes in the hamburger list.
   Workspace labels English; grading out of 100 by deviation.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var ZTRUE=0.329; /* mg/C */
var SAMPLES=[
 {key:"a",m0:12.345,nameAr:"الكاثود أ",nameEn:"Cathode A"},
 {key:"b",m0:9.876,nameAr:"الكاثود ب",nameEn:"Cathode B"},
 {key:"c",m0:15.432,nameAr:"الكاثود ج",nameEn:"Cathode C"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function state(b,sm){
  var stage=b.stage||"weigh1"; /* weigh1|set|running|weigh2 */
  var Iset=b.Iset==null?0.5:b.Iset,dur=b.dur==null?600:b.dur;
  var t=b.t||0,on=stage==="running";
  var gainMg=ZTRUE*Iset*dur;
  var mBefore=sm.m0+Math.min(b.runIx||0,30)*0.11;
  var mAfter=mBefore+gainMg/1000;
  var k="76|"+sm.key+"|"+(b.runIx||0);
  var dMass=Math.round(((stage==="weigh2"?mAfter:mBefore)
    +sc(k+"m"+stage,0.0005))*1000)/1000;
  var dI=Math.max(0,Math.round((Iset+sc(k+"i"+Iset,0.002))/0.01)*0.01);
  return{stage:stage,Iset:Iset,dur:dur,t:t,on:on,
    mBefore:mBefore,mAfter:mAfter,dMass:dMass,dI:on||stage==="set"?dI:0,
    gainMg:gainMg};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.Q,y:r.dmMg};})
    .sort(function(a,b){return a.x-b.x;});
  var span=counted.length?Math.max.apply(null,counted.map(function(r){return r.Q;}))
    -Math.min.apply(null,counted.map(function(r){return r.Q;})):0;
  var gates={rows:counted.length,span:span};
  if(counted.length<6||span<200)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  pts.forEach(function(p){sxy+=p.x*p.y;sxx+=p.x*p.x;});
  var z=sxy/sxx,err=Math.abs(z-ZTRUE)/ZTRUE*100;
  var xrows=[
   ["ميل خط زيادة الكتلة ضد الشحنة","Slope of the mass gain against charge line",
    "slope = "+z.toFixed(3)+" mg/C"],
   ["التعويض: المكافئ الكهروكيميائي هو الميل","Substituting: the electrochemical equivalent is the slope",
    "z = "+z.toFixed(3)+" mg/C (accepted "+ZTRUE+" mg/C, deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:z,inter:0},z:z,err:err,xrows:xrows,
    result:{sym:"z",value:+z.toFixed(3),unit:"mg/C",
      accepted:ZTRUE,errPct:err},
    explainAr:"وزنت الكاثود وكتبت كتلته بنفسك، وضبطت التيار وقرأته وكتبته، ومرّرت الشحنة زمنًا معلومًا ثم أعدت الوزن، عند ست جولات على الأقل بشحنات متباعدة، فاستقام رسم زيادة الكتلة ضد الشحنة وخرج المكافئ الكهروكيميائي من ميله z = "+z.toFixed(3)+" mg/C ضد المقبول "+ZTRUE+" mg/C. الدرس: قانون فاراداي الأول محاسبة شحنة: كل كولوم يرسّب كتلة ثابتة من النحاس.",
    explainEn:"You weighed the cathode and typed its mass yourself, set and read and typed the current, passed the charge for a known time and reweighed, over at least six runs of well-spread charge. The mass gain against charge plot straightened and the electrochemical equivalent came from its slope as z = "+z.toFixed(3)+" mg/C against the accepted "+ZTRUE+" mg/C. The lesson: Faraday's first law is charge accounting: every coulomb deposits a fixed mass of copper."};
}
var KNOB={cx:104,cy:330,r:42};
function scene(b,sm,st){
  var s=EK.room("e76");
  s+=EK.balanceDial({p:"e76",cx:330,cy:104,value:st.dMass,max:20,
    label:"BALANCE · g"});
  s+=EK.meterAnalog({p:"e76",x:478,y:18,w:200,h:152,value:st.dI,max:1,
    label:"AMMETER",sub:"Voltameter current · 0-1 A",
    fmt:function(v){return v.toFixed(1);}});
  s+=EK.counter({p:"e76",x:36,y:18,w:186,h:96,
    value:st.stage==="running"?st.t.toFixed(0)+" s":st.dur+" s",
    label:"EXPERIMENT TIME",sub:"Current setting "+st.Iset.toFixed(2)+" A"});
  s+=EK.board({p:"e76",x:238,y:222,w:452,h:118});
  s+='<g><rect x="252" y="238" width="140" height="44" rx="8" fill="#10181d" stroke="#0b0e11"/>'
    +'<text x="322" y="255" text-anchor="middle" font-size="9" font-weight="700" fill="#9fb2ba">BALANCE READOUT</text>'
    +'<text x="322" y="276" text-anchor="middle" font-size="17" font-weight="700" fill="#dfe7ea" font-family="ui-monospace,Menlo,Consolas,monospace">'
    +((st.stage==="weigh1"||st.stage==="weigh2")?st.dMass.toFixed(3)+" g":"IN CELL")+'</text></g>';
  s+=EK.beaker({p:"e76",x:400,y:238,w:130,h:92,frac:0.72});
  s+='<rect x="424" y="226" width="10" height="86" rx="3" fill="url(#e76-copper)" stroke="#5e3410"/>'
    +'<rect x="496" y="226" width="10" height="86" rx="3" fill="url(#e76-copper)" stroke="#5e3410"/>'
    +(st.on?'<circle cx="452" cy="300" r="4" fill="#dff3ff" opacity="0.8"/><circle cx="478" cy="282" r="3" fill="#dff3ff" opacity="0.8"/><circle cx="466" cy="262" r="2.6" fill="#dff3ff" opacity="0.8"/>':"");
  s+=EK.plate({p:"e76",x:364,y:346,w:200,
    text:sm.nameEn.toUpperCase()+" · COPPER VOLTAMETER"});
  s+=EK.psu({p:"e76",x:28,y:196,w:152,h:92,on:st.on,label:"DC SUPPLY"});
  s+=EK.knob({p:"e76",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:-135+270*(st.Iset-0.2)/0.7,label:"DRAG: CURRENT",labelW:180});
  s+=EK.capturePad({p:"e76",x:250,y:386,w:200,h:50,
    label:st.stage==="weigh1"?"STEP 1: WEIGH CATHODE"
      :st.stage==="set"?"STEP 2: SET + TYPE CURRENT"
      :st.stage==="running"?"RUNNING · t = "+st.t.toFixed(0)+" s"
      :"STEP 3: REWEIGH CATHODE",on:st.on});
  s+=EK.plate({p:"e76",x:474,y:402,w:200,
    text:"DURATION "+st.dur+" s · MENU TO CHANGE"});
  s+=EK.pads({p:"e76",minus:{x:36,y:406,w:52,h:44},plus:{x:128,y:406,w:52,h:44}});
  s+=EK.plate({p:"e76",x:28,y:456,w:160,text:"CURRENT STEP 0.1 A"});
  return s;
}
function setI(b,v,api){
  var nv=Math.max(0.2,Math.min(0.9,Math.round(v*10)/10));
  if(nv===b.Iset)return;b.Iset=nv;api.paintAll();
}
var spec={
 n:76,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.stage="weigh1";b.Iset=0.5;b.dur=600;b.t=0;
   b.runIx=0;b.m1=null;b.Ityped=null;},
 onSwitch:function(b){b.stage="weigh1";b.Iset=0.5;b.dur=600;b.t=0;
   b.runIx=0;b.m1=null;b.Ityped=null;},
 sceneAria:function(){return T("مساحة عمل المكافئ الكهروكيميائي: زن الكاثود على الميزان واكتب كتلته، واضبط التيار واقرأ الأميتر واكتبه، ومرّر الشحنة ثم أعد الوزن واكتب الكتلة الثانية",
  "The electrochemical equivalent workspace: weigh the cathode on the balance and type its mass, set the current, read the ammeter and type it, pass the charge, then reweigh and type the second mass");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Mass before (g)","Current I (A)","Time t (s)","Charge Q (C)","Mass after (g)","Gain Δm (mg)","Status",""],
 tableIntroEn:function(){return ", your typed masses and currents. At least six runs with charge span at least 200 C; the slope of mass gain against charge is z.";},
 graphIntroEn:function(){return " : mass gain against charge with the best-fit line";},
 graph:{prefix:"e76G",xAr:"الشحنة Q (C)",xEn:"Charge Q (C)",
   yAr:"زيادة الكتلة Δm (mg)",yEn:"Mass gain Δm (mg)",
   xMin:0,xMax:850,yMin:0,yMax:300,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){return[i+1,r.m1.toFixed(3),r.I.toFixed(2),r.t,
   r.Q.toFixed(0),r.m2.toFixed(3),r.dmMg.toFixed(1)];},
 causeText:function(c){
   if(c==="repeat")return "repeated charge, already counted";
   return "excluded";},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ست جولات محسوبة على الأقل بمدى شحنة 200 C على الأقل: جولاتك الآن "+g.rows+" من 6 بمدى "+g.span.toFixed(0)+" C.",
     "The extraction opens after at least six counted runs with a charge span of at least 200 C: your runs now are "+g.rows+" of 6 spanning "+g.span.toFixed(0)+" C.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("جولات محسوبة ","Counted runs ")+g.rows+"/6",g.rows>=6],
   [T("مدى الشحنة ","Charge span ")+g.span.toFixed(0)+" C / 200 C",g.span>=200],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("جولات ","runs ")+ex.gates.rows+"/6";},
 recLabel:function(b,sm,st){
   return st.stage==="weigh1"?"Weigh cathode"
     :st.stage==="set"?"Type current + start"
     :st.stage==="running"?"Running…":"Reweigh + record run";},
 readout:function(b,sm,st){return "I setting "+st.Iset.toFixed(2)
   +" A · duration "+st.dur+" s";},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: جولاتك كاملة والميل جاهز.","Step: your runs are complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء.","Open Graph and extraction and press Finish.");}
   else if(st.stage==="weigh1"){step=T("الخطوة: الكاثود على الميزان قبل الجولة.","Step: the cathode stands on the balance before the run.");
     next=T("اقرأ الميزان لأقرب 0.001 g واضغط الوزن واكتب الكتلة بنفسك.","Read the balance to the nearest 0.001 g, press Weigh and type the mass yourself.");}
   else if(st.stage==="set"){step=T("الخطوة: الكاثود في الفولتامتر والتيار مضبوط على "+st.Iset.toFixed(2)+" A لمدة "+st.dur+" s.","Step: the cathode is in the voltameter with the current set to "+st.Iset.toFixed(2)+" A for "+st.dur+" s.");
     next=T("اقرأ الأميتر واضغط البدء واكتب التيار بنفسك؛ يبدأ الزمن معه.","Read the ammeter, press Start and type the current yourself; the time starts with it.");}
   else if(st.stage==="running"){step=T("الخطوة: التيار يمر وزمن التجربة "+st.t.toFixed(0)+" s من "+st.dur+" s.","Step: the current is passing and the experiment time is "+st.t.toFixed(0)+" s of "+st.dur+" s.");
     next=T("انتظر اكتمال المدة ثم اغسل الكاثود وجفّفه وأعد وزنه.","Wait for the duration to complete, then wash, dry and reweigh the cathode.");}
   else{step=T("الخطوة: الجولة انتهت والكاثود على الميزان من جديد.","Step: the run has ended and the cathode is on the balance again.");
     next=T("اقرأ الميزان واضغط إعادة الوزن واكتب الكتلة الثانية بنفسك لتسجيل الجولة.","Read the balance, press Reweigh and type the second mass yourself to record the run.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("زن الكاثود واكتب كتلته، واضبط التيار واكتبه، ومرّر الشحنة مدة معلومة، ثم أعد الوزن واكتب الكتلة الثانية؛ ست جولات بشحنات متباعدة.",
   "Weigh the cathode and type its mass, set and type the current, pass the charge for a known duration, then reweigh and type the second mass; six runs of well-spread charge.");},
 keypad:function(b,sm,st){
   if(st.stage==="weigh1"||st.stage==="weigh2")
     return[{title:st.stage==="weigh1"?"Cathode mass before":"Cathode mass after",
       unit:"g",min:1,max:20,
       hint:T("اقرأ الميزان لأقرب 0.001 g واكتب الكتلة بنفسك؛ تتسجل كما كتبتها.","Read the balance to the nearest 0.001 g and type the mass yourself; it is recorded as typed.")}];
   if(st.stage==="set")
     return[{title:"Ammeter reading",unit:"A",min:0,max:1,
       hint:T("اقرأ إبرة الأميتر لأقرب 0.01 A واكتبها بنفسك؛ يبدأ تمرير الشحنة بعدها.","Read the ammeter needle to the nearest 0.01 A and type it yourself; the charge then starts passing.")}];
   return null;},
 record:function(b,sm,st,api,vals){
   if(st.stage==="weigh1"){
     b.m1=vals?vals[0]:st.dMass;b.stage="set";api.paintAll();
     return{action:T("كتبت كتلة الكاثود قبل الجولة "+b.m1.toFixed(3)+" g. اضبط التيار والمدة ثم اكتب قراءة الأميتر لبدء تمرير الشحنة.",
       "You typed the cathode mass before the run as "+b.m1.toFixed(3)+" g. Set the current and duration, then type the ammeter reading to start passing the charge.")};}
   if(st.stage==="set"){
     b.Ityped=vals?vals[0]:st.dI;b.stage="running";b.t=0;api.paintAll();
     api.snd("tap");
     return{action:T("أغلقت المفتاح بتيارك المكتوب "+b.Ityped.toFixed(2)+" A وبدأ زمن التجربة "+st.dur+" s.",
       "You closed the switch at your typed current "+b.Ityped.toFixed(2)+" A and the experiment time of "+st.dur+" s started.")};}
   if(st.stage==="running")
     return{refuse:T("التسجيل مرفوض الآن: الشحنة ما زالت تمر وزمن التجربة "+st.t.toFixed(0)+" s من "+st.dur+" s. انتظر اكتمال المدة.","Recording refused now: the charge is still passing and the experiment time is "+st.t.toFixed(0)+" s of "+st.dur+" s. Wait for the duration to complete.")};
   var m2=vals?vals[0]:st.dMass;
   var Q=b.Ityped*st.dur,dmMg=(m2-b.m1)*1000,cause=null;
   if(sm.rows.some(function(r){return r.counted&&Math.abs(r.Q-Q)<20;}))cause="repeat";
   var row={m1:b.m1,I:b.Ityped,t:st.dur,Q:Q,m2:m2,dmMg:dmMg,
     counted:!cause,cause:cause};
   b.stage="weigh1";b.runIx=(b.runIx||0)+1;b.m1=null;b.Ityped=null;b.t=0;
   return{row:row};
 },
 countedText:function(row,ex){
   return T("سجّلت الجولة: شحنة "+row.Q.toFixed(0)+" C وزيادة كتلة "+row.dmMg.toFixed(1)+" mg من كتلتيك المكتوبتين. محسوبة "+ex.gates.rows+" من 6.",
     "You recorded the run: charge "+row.Q.toFixed(0)+" C and mass gain "+row.dmMg.toFixed(1)+" mg from your typed masses. Counted "+ex.gates.rows+" of 6.");},
 excludedText:function(){
   return T("سجّلت الجولة لكنها مستبعدة: شحنتها قريبة من شحنة محسوبة قبلها. المطلوب: تيار أو مدة مختلفة بوضوح.",
     "You recorded the run but it is excluded: its charge is close to a previously counted charge. Required: a clearly different current or duration.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:"Current setting",options:[0.2,0.3,0.5,0.7,0.8,0.9].map(function(v){
       return{label:v.toFixed(2)+" A",on:st.Iset===v,sub:st.Iset===v?"Setting now":""};}),
     pick:function(i){setI(b,[0.2,0.3,0.5,0.7,0.8,0.9][i],api);api.snd("tap");}},
    {title:"Duration",options:[300,450,600,750,900].map(function(v){
       return{label:v+" s",on:st.dur===v,sub:st.dur===v?"Duration now":""};}),
     pick:function(i){b.dur=[300,450,600,750,900][i];api.paintAll();api.snd("tap");}},
    {title:"Cathode in use",lines:[sm.nameEn,
      "Counted runs "+ex.gates.rows+"/6"]}];
 },
 dragStart:function(b,sm,st,p){
   return Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16;},
 dragMove:function(b,sm,st,p,api){
   var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
   ang=Math.max(-135,Math.min(135,ang));
   setI(b,0.2+(ang+135)/270*0.7,api);},
 tap:function(b,sm,st,p,api){
   if(p.x>=36&&p.x<=88&&p.y>=406&&p.y<=450){setI(b,b.Iset-0.1,api);return;}
   if(p.x>=128&&p.x<=180&&p.y>=406&&p.y<=450){setI(b,b.Iset+0.1,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setI(b,b.Iset+0.1,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setI(b,b.Iset-0.1,api);return true;}
   return false;},
 tick:function(b,sm,api){
   if(b.stage!=="running")return false;
   b.t=(b.t||0)+15; /* experiment seconds per animation tick */
   if(b.t>=b.dur){b.t=b.dur;b.stage="weigh2";api.snd("record");if(api.paintAll)api.paintAll();}
   return true;},
 sortRows:function(rows){rows.sort(function(a,b){return a.Q-b.Q;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.m1,r.I,r.t,r.m2];});},
 reportCols:{m1:["الكتلة قبل (g)","Mass before (g)"],
   I:["التيار (A)","Current (A)"],t:["الزمن (s)","Time (s)"],
   m2:["الكتلة بعد (g)","Mass after (g)"]},
 meta:function(sm,ex){return{cathode:sm.key,counted:ex.gates.rows,
   zExt:+ex.z.toFixed(3)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
