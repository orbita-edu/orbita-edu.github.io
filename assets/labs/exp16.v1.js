/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 16 (capacitor
   charge and discharge, electricity retrofit, 2026-12-12).
   A capacitor sample is charged to the stated 12 V supply, then
   discharged through the stated 10 kohm resistor while the
   experiment stopwatch runs (experiment time, stated on the
   bench). The student reads the falling voltage on the analogue
   voltmeter (0-15 V, 0.1 V least count) at moments they choose
   and types it on the custom keypad; the stopwatch time is
   captured by the instrument itself, as a timer capture is
   named. A wrong-but-plausible typed voltage is recorded as
   typed; only impossible values outside the meter range are
   rejected. The needle carries seeded scatter at granularity.
   Aim: at least eight counted rows spanning at least 15 s of
   discharge; ln V against t is a straight line whose slope is
   -1/tau, and C = tau/R is compared with the accepted
   capacitance. Three capacitors in the hamburger sample list.
   Workspace labels English; grading out of 100 by deviation.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var R=10000,V0=12;
var SAMPLES=[
 {key:"a",C:470,nameAr:"المكثف أ",nameEn:"Capacitor A"},
 {key:"b",C:1000,nameAr:"المكثف ب",nameEn:"Capacitor B"},
 {key:"c",C:2200,nameAr:"المكثف ج",nameEn:"Capacitor C"}];
function tauOf(sm){return R*sm.C*1e-6;}
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function state(b,sm){
  var mode=b.mode||"idle"; /* idle | charged | discharging */
  var t=b.t||0,range=b.range==null?15:b.range,lc=range===15?0.1:0.02;
  var V=mode==="charged"?V0:mode==="discharging"?V0*Math.exp(-t/tauOf(sm)):0;
  var dV=Math.max(0,Math.round((V+sc("16v|"+sm.key+"|"+Math.round(t*2)/2+"|"+range,lc/2))/lc)*lc);
  return{mode:mode,t:t,range:range,lc:lc,V:V,dV:mode==="idle"?0:dV};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.t,y:Math.log(r.V)};})
    .sort(function(a,b){return a.x-b.x;});
  var span=counted.length?Math.max.apply(null,counted.map(function(r){return r.t;})):0;
  var gates={rows:counted.length,span:span};
  if(counted.length<8||span<15)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var n=pts.length,sx=0,sy=0,sxx=0,sxy=0;
  pts.forEach(function(p){sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y;});
  var d=n*sxx-sx*sx,slope=(n*sxy-sx*sy)/d,inter=(sy-slope*sx)/n;
  var tau=-1/slope,C=tau/R*1e6;
  var err=Math.abs(C-sm.C)/sm.C*100;
  var xrows=[
   ["ميل خط ln V ضد t","Slope of the ln V against t line",
    "slope = "+slope.toFixed(4)+" /s"],
   ["التعويض: ثابت الزمن من مقلوب الميل","Substituting: the time constant from the reciprocal slope",
    "tau = -1/slope = "+tau.toFixed(2)+" s"],
   ["السعة من tau = R C","Capacitance from tau = R C",
    "C = tau/R = "+C.toFixed(0)+" µF (accepted "+sm.C+" µF, deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:inter},tau:tau,C:C,err:err,xrows:xrows,
    result:{sym:"C",value:+C.toFixed(0),unit:"µF",accepted:sm.C,errPct:err},
    explainAr:"شحنت المكثف إلى 12 V ثم فرّغته عبر مقاومة 10 kΩ المعلنة، وكتبت جهد الفولتميتر بنفسك عند ثماني لحظات على الأقل من زمن ساعة الإيقاف، فاستقام رسم ln V ضد t وخرج ثابت الزمن من مقلوب ميله والسعة C = "+C.toFixed(0)+" µF ضد المقبولة "+sm.C+" µF. الدرس: التفريغ أسي، واللوغاريتم يحوله إلى خط مستقيم ميله يقيس الزمن المميز للدائرة.",
    explainEn:"You charged the capacitor to 12 V, discharged it through the stated 10 kohm resistor and typed the voltmeter voltage yourself at at least eight stopwatch moments. The ln V against t plot straightened, the time constant came from the reciprocal slope and the capacitance C = "+C.toFixed(0)+" uF against the accepted "+sm.C+" uF. The lesson: discharge is exponential, and the logarithm turns it into a straight line whose slope measures the circuit's characteristic time."};
}
function scene(b,sm,st){
  var s=EK.room("e16");
  s+=EK.meterAnalog({p:"e16",x:250,y:18,w:200,h:152,value:st.dV,max:st.range,
    label:"VOLTMETER",sub:"Across capacitor · 0-"+st.range+" V range",
    fmt:function(v){return v.toFixed(0);}});
  s+=EK.stopwatch({p:"e16",cx:576,cy:96,r:64,value:st.t,
    label:st.t.toFixed(1)+" s"});
  s+=EK.counter({p:"e16",x:36,y:18,w:186,h:96,
    value:st.mode==="idle"?"-":V0.toFixed(1)+" V",
    label:"CHARGE SUPPLY",sub:"Discharge resistor 10 kΩ stated"});
  s+=EK.board({p:"e16",x:238,y:196,w:452,h:118});
  s+=EK.capacitor({p:"e16",x:360,y:252,label:sm.nameEn+" · C = ?"});
  s+=EK.resistor({p:"e16",x:560,y:252,w:110,label:"10 kΩ"});
  s+=EK.cable({x1:150,y1:330,x2:320,y2:220,sag:14,col:"#a34a38"});
  s+=EK.psu({p:"e16",x:28,y:196,w:152,h:92,on:st.mode!=="idle",
    label:"DC SUPPLY 12 V"});
  s+=EK.capturePad({p:"e16",x:238,y:340,w:140,h:50,label:"CHARGE",
    on:st.mode==="charged"});
  s+=EK.capturePad({p:"e16",x:390,y:340,w:140,h:50,label:"DISCHARGE",
    on:st.mode==="discharging"});
  s+=EK.capturePad({p:"e16",x:542,y:340,w:140,h:50,label:"RESET",
    on:false});
  s+=EK.plate({p:"e16",x:364,y:402,w:200,text:"TAP CHARGE, THEN DISCHARGE"});
  s+=EK.plate({p:"e16",x:36,y:330,w:180,
    text:st.mode==="discharging"?"DISCHARGING · t = "+st.t.toFixed(1)+" s"
      :st.mode==="charged"?"CHARGED TO 12 V":"NOT CHARGED"});
  return s;
}
var spec={
 n:16,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.mode="idle";b.t=0;},
 onSwitch:function(b){b.mode="idle";b.t=0;},
 sceneAria:function(){return T("مساحة عمل المكثف: اشحن المكثف ثم فرّغه عبر المقاومة المعلنة، واقرأ الفولتميتر التناظري أثناء هبوط الجهد واكتب قراءتك بنفسك مع زمن ساعة الإيقاف",
  "The capacitor workspace: charge the capacitor then discharge it through the stated resistor, read the analogue voltmeter as the voltage falls and type your reading with the stopwatch time");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Stopwatch t (s)","Voltage V (V)","ln V","Status",""],
 tableIntroEn:function(){return ", your typed voltmeter readings paired with the captured stopwatch time. At least eight counted rows spanning at least 15 s.";},
 graphIntroEn:function(){return " : ln V against time with the best-fit line";},
 graph:{prefix:"e16G",xAr:"الزمن t (s)",xEn:"Time t (s)",
   yAr:"ln V",yEn:"ln V",xMin:0,xMax:60,yMin:-4,yMax:2.7,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);}},
 rowCells:function(r,i){return[i+1,r.t.toFixed(1),r.V.toFixed(2),
   Math.log(r.V).toFixed(3)];},
 causeText:function(c){
   if(c==="close")return "too close to the previous moment";
   return "excluded";},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ثماني قراءات محسوبة على الأقل تمتد 15 s على الأقل من التفريغ: قراءاتك الآن "+g.rows+" من 8 ومداك "+g.span.toFixed(1)+" s.",
     "The extraction opens after at least eight counted readings spanning at least 15 s of discharge: your readings now are "+g.rows+" of 8 spanning "+g.span.toFixed(1)+" s.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("قراءات محسوبة ","Counted readings ")+g.rows+"/8",g.rows>=8],
   [T("مدى الزمن ","Time span ")+g.span.toFixed(0)+" s / 15 s",g.span>=15],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("قراءات ","readings ")+ex.gates.rows+"/8";},
 recLabel:function(b,sm,st){
   return st.mode==="discharging"?"Record voltage now":"Record reading";},
 readout:function(b,sm,st){return "t = "+st.t.toFixed(1)+" s · "
   +st.mode.toUpperCase();},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: قراءاتك كاملة والميل جاهز.","Step: your readings are complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء.","Open Graph and extraction and press Finish.");}
   else if(st.mode==="idle"){step=T("الخطوة: المكثف غير مشحون.","Step: the capacitor is not charged.");
     next=T("المس وسادة الشحن لشحنه إلى 12 V.","Tap the CHARGE pad to charge it to 12 V.");}
   else if(st.mode==="charged"){step=T("الخطوة: المكثف مشحون إلى 12 V وساعة الإيقاف عند الصفر.","Step: the capacitor is charged to 12 V and the stopwatch stands at zero.");
     next=T("المس وسادة التفريغ، ثم سجّل الجهد الهابط عند لحظات متباعدة.","Tap the DISCHARGE pad, then record the falling voltage at well-separated moments.");}
   else{step=T("الخطوة: التفريغ جارٍ وزمن ساعة الإيقاف "+st.t.toFixed(1)+" s.","Step: discharge is running and the stopwatch reads "+st.t.toFixed(1)+" s.");
     next=T("اقرأ إبرة الفولتميتر وسجّل واكتب الجهد كما تراه؛ الزمن تلتقطه الساعة نفسها.","Read the voltmeter needle, record and type the voltage as you see it; the stopwatch captures the time itself.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/8.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("اشحن المكثف إلى 12 V، ثم فرّغه عبر 10 kΩ وسجّل الجهد الهابط بكتابة قراءتك بنفسك عند ثماني لحظات متباعدة على الأقل.",
   "Charge the capacitor to 12 V, then discharge it through 10 kohm and record the falling voltage by typing your own reading at at least eight well-separated moments.");},
 keypad:function(b,sm,st){
   if(st.mode!=="discharging")return null;
   return[{title:"Voltmeter reading",unit:"V",min:0.02,max:st.range,
     hint:T("اقرأ إبرة الفولتميتر الآن على مداها الحالي لأقرب "+st.lc+" V واكتبها بنفسك؛ زمن ساعة الإيقاف يُلتقط معها. بدّل للمدى الأصغر حين يهبط الجهد.","Read the voltmeter needle now on its current range to the nearest "+st.lc+" V and type it yourself; the stopwatch time is captured with it. Switch to the smaller range as the voltage falls.")}];},
 record:function(b,sm,st,api,vals){
   if(st.mode==="idle")return{refuse:T("التسجيل مرفوض الآن: المكثف غير مشحون. اشحنه أولًا ثم فرّغه.","Recording refused now: the capacitor is not charged. Charge it first, then discharge it.")};
   if(st.mode==="charged")return{refuse:T("التسجيل مرفوض الآن: المكثف مشحون ولم يبدأ التفريغ. المس وسادة التفريغ أولًا.","Recording refused now: the capacitor is charged but discharge has not started. Tap the DISCHARGE pad first.")};
   var V=vals?vals[0]:st.dV;
   if(V<=0)return{refuse:T("التسجيل مرفوض الآن: جهد صفر لا لوغاريتم له. سجّل قبل أن يفرغ المكثف تمامًا أو أعد الشحن.","Recording refused now: a zero voltage has no logarithm. Record before the capacitor empties completely, or recharge it.")};
   var cause=null;
   if(sm.rows.some(function(r){return r.counted&&Math.abs(r.t-st.t)<1.5;}))cause="close";
   return{row:{t:+st.t.toFixed(1),V:V,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت جهدك المكتوب "+row.V.toFixed(2)+" V عند زمن الساعة "+row.t.toFixed(1)+" s. محسوبة "+ex.gates.rows+" من 8.",
     "You recorded your typed voltage "+row.V.toFixed(2)+" V at the stopwatch time "+row.t.toFixed(1)+" s. Counted "+ex.gates.rows+" of 8.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد: هذه اللحظة قريبة جدًا من لحظة محسوبة قبلها. المطلوب: لحظة أبعد على منحنى التفريغ.",
     "You recorded the row but it is excluded: this moment is too close to a previously counted moment. Required: a later moment on the discharge curve.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:"Capacitor control",options:[
       {label:"Charge to 12 V",on:st.mode==="charged",sub:""},
       {label:"Start discharge",on:st.mode==="discharging",sub:"Stopwatch runs"},
       {label:"Reset",on:false,sub:"Rows are kept"}],
     pick:function(i){
       if(i===0){b.mode="charged";b.t=0;}
       else if(i===1){if(b.mode==="charged"){b.mode="discharging";b.t=0;}}
       else{b.mode="idle";b.t=0;}
       api.paintAll();api.snd("tap");}},
    {title:"Voltmeter range",options:[
       {label:"0-15 V (least count 0.1 V)",on:st.range===15,sub:"Early discharge"},
       {label:"0-3 V (least count 0.02 V)",on:st.range===3,sub:"Late discharge"}],
     pick:function(i){b.range=i===0?15:3;api.paintAll();api.snd("tap");}},
    {title:"Capacitor in use",lines:[sm.nameEn+" · R = 10 kΩ stated",
      "Counted readings "+ex.gates.rows+"/8"]}];
 },
 tap:function(b,sm,st,p,api){
   if(p.y>=340&&p.y<=390){
     if(p.x>=238&&p.x<=378){b.mode="charged";b.t=0;api.paintAll();api.snd("tap");
       api.hint(T("شحنت المكثف إلى 12 V. المس التفريغ لبدء ساعة الإيقاف.","You charged the capacitor to 12 V. Tap DISCHARGE to start the stopwatch."));return;}
     if(p.x>=390&&p.x<=530){
       if(b.mode!=="charged"){api.hint(T("اشحن المكثف أولًا قبل التفريغ.","Charge the capacitor first, before discharging."));api.snd("reject");return;}
       b.mode="discharging";b.t=0;api.paintAll();api.snd("tap");
       api.hint(T("بدأ التفريغ وساعة الإيقاف تجري: سجّل الجهد الهابط عند لحظات متباعدة.","Discharge started and the stopwatch is running: record the falling voltage at well-separated moments."));return;}
     if(p.x>=542&&p.x<=682){b.mode="idle";b.t=0;api.paintAll();api.snd("tap");
       api.hint(T("صفّرت المنصة وقراءاتك محفوظة كما هي.","You reset the bench and your readings are kept as they are."));return;}
   }},
 tick:function(b,sm,api){
   if(b.mode!=="discharging")return false;
   b.t=(b.t||0)+0.35; /* experiment seconds per animation tick */
   if(b.t>60){b.t=60;b.mode="idle";}
   return true;},
 sortRows:function(rows){rows.sort(function(a,b){return a.t-b.t;});},
 reportRows:function(rows){return rows.map(function(r){return[r.t,r.V];});},
 reportCols:{t:["زمن ساعة الإيقاف (s)","Stopwatch t (s)"],
   V:["الجهد V (V)","Voltage V (V)"]},
 meta:function(sm,ex){return{capacitor:sm.key,counted:ex.gates.rows,
   Cext:+ex.C.toFixed(0),tau:+ex.tau.toFixed(2)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
