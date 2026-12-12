/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 34 (the electron
   charge-to-mass ratio e/m, modern physics retrofit, 2026-12-12).
   Three Helmholtz coil-current samples 1.20, 1.50 and 1.80 A
   with the stated bench constant 0.80 mT/A, so the field is
   known. The student switches the gun on, sets the accelerating
   voltage with its knob, reads the voltmeter and the glowing
   beam circle diameter on the tube ruler, and types both
   readings on the custom keypad; wrong-but-plausible typed
   values are recorded as typed, impossible values outside an
   instrument range are rejected by name. Displayed readings
   carry seeded scatter at instrument granularity. Aim: at
   least six counted voltages spanning at least 120 V; the
   slope of radius squared against voltage at the fixed field
   gives e/m, compared with the accepted value at extraction.
   Samples in the hamburger menu only. Workspace labels English
   in both modes. Grading out of 100 by deviation bands.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT,MK=window.ORB_MODERN_KIT;
var EM=1.7588; /* x10^11 C/kg */
var SAMPLES=[
 {key:"a",I:1.20,nameAr:"تيار ملفات 1.20 A",nameEn:"Coil current 1.20 A"},
 {key:"b",I:1.50,nameAr:"تيار ملفات 1.50 A",nameEn:"Coil current 1.50 A"},
 {key:"c",I:1.80,nameAr:"تيار ملفات 1.80 A",nameEn:"Coil current 1.80 A"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function field(sm){return 0.80*sm.I;} /* mT */
function state(b,sm){
  var V=b.V==null?0:b.V,on=!!b.on,B=field(sm)/1000;
  var r=on&&V>0?Math.sqrt(2*V/(EM*1e11*B*B))*1000:0; /* mm */
  var D=2*r;
  var dV=Math.max(0,Math.round((V+sc("34v|"+sm.key+"|"+V,2.5))/5)*5);
  var dD=Math.max(0,Math.round((D+sc("34d|"+sm.key+"|"+V,0.35))/0.5)*0.5);
  return{V:V,on:on,BmT:field(sm),r:r,D:D,dV:on?dV:0,dD:on?dD:0};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.V,y:r.r*r.r};})
    .sort(function(a,b){return a.x-b.x;});
  var span=counted.length?Math.max.apply(null,counted.map(function(r){return r.V;}))
    -Math.min.apply(null,counted.map(function(r){return r.V;})):0;
  var gates={rows:counted.length,span:span};
  if(counted.length<6||span<120)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  counted.forEach(function(r){sxy+=r.V*r.r*r.r;sxx+=r.V*r.V;});
  var slope=sxy/sxx; /* mm^2/V */
  var B=field(sm)/1000;
  var em=2/(slope*1e-6*B*B)/1e11,err=Math.abs(em-EM)/EM*100;
  var xrows=[
   ["ميل خط مربع نصف القطر ضد الجهد","Slope of the radius-squared against voltage line",
    "slope = "+slope.toFixed(3)+" mm^2/V at B = "+field(sm).toFixed(2)+" mT"],
   ["التعويض: نسبة الشحنة إلى الكتلة من الميل","Substituting: the charge-to-mass ratio from the slope",
    "e/m = 2/(slope x B^2) = "+em.toFixed(3)+" x10^11 C/kg (accepted 1.759, deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},em:em,err:err,xrows:xrows,
    result:{sym:"e/m",value:+em.toFixed(3),unit:"x10^11 C/kg",accepted:1.759,errPct:err},
    explainAr:"شغّلت المدفع وضبطت جهد التسريع بيدك وقرأت الفولتميتر وقطر دائرة الشعاع على المسطرة وكتبت قراءتيك بنفسك عند ستة جهود على الأقل، فرسمت مربع نصف القطر ضد الجهد وخرج ميل خطك بنسبة e/m = "+em.toFixed(3)+" x10^11 C/kg ضد المقبولة 1.759. الدرس: المجال المغناطيسي يثني الشعاع في دائرة نصف قطرها يكشف نسبة شحنة الإلكترون إلى كتلته.",
    explainEn:"You switched the gun on, set the accelerating voltage by hand, read the voltmeter and the beam circle diameter on the ruler and typed both readings yourself at at least six voltages, plotted radius squared against voltage, and your line's slope gave e/m = "+em.toFixed(3)+" x10^11 C/kg against the accepted 1.759. The lesson: the magnetic field bends the beam into a circle whose radius reveals the electron's charge-to-mass ratio."};
}
var KNOB={cx:104,cy:392,r:40};
function scene(b,sm,st){
  var s=EK.room("m34");
  s+=EK.meterAnalog({p:"m34",x:252,y:16,w:196,h:146,value:st.dV,max:300,
    label:"VOLTMETER",sub:"0-300 V · least count 5 V",
    fmt:function(v){return v.toFixed(0);}});
  s+=EK.counter({p:"m34",x:472,y:16,w:196,h:92,
    value:st.BmT.toFixed(2)+" mT",label:"HELMHOLTZ FIELD",
    sub:"Coil current "+sm.I.toFixed(2)+" A · 0.80 mT/A"});
  s+=EK.counter({p:"m34",x:30,y:16,w:196,h:92,
    value:st.on?st.dD.toFixed(1)+" mm":"—",label:"BEAM DIAMETER",
    sub:"Read it on the ruler below"});
  s+=MK.coilPair({p:"m34",cx:392,cy:300,r:104});
  s+=MK.beamTube({p:"m34",cx:392,cy:300,r:104,on:st.on,
    beamR:st.r*1.55,label:sm.nameEn});
  s+=EK.rulerH({p:"m34",x:252,y:438,px:2.0,from:0,to:140,step:5,numEvery:20,unit:"mm"});
  s+=EK.psu({p:"m34",x:28,y:196,w:152,h:92,on:st.on,label:"GUN SUPPLY"});
  s+=EK.knob({p:"m34",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:-135+270*st.V/300,label:"DRAG: ACCELERATING VOLTAGE",labelW:210});
  s+=EK.capturePad({p:"m34",x:566,y:330,w:124,h:46,
    label:st.on?"GUN: ON":"GUN: OFF",on:st.on});
  s+=EK.plate({p:"m34",x:566,y:384,w:124,text:"TAP TO SWITCH"});
  s+=EK.pads({p:"m34",minus:{x:566,y:420,w:52,h:42},plus:{x:638,y:420,w:52,h:42}});
  s+=EK.plate({p:"m34",x:556,y:468,w:144,text:"FINE STEP 10 V"});
  return s;
}
function setV(b,v,api){
  var nv=Math.max(0,Math.min(300,Math.round(v/10)*10));
  if(nv===b.V)return;b.V=nv;api.paintAll();
}
var spec={
 n:34,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.V=0;b.on=false;},
 onSwitch:function(b){b.V=0;b.on=false;},
 sceneAria:function(){return T("مساحة عمل نسبة الشحنة إلى الكتلة: اضبط جهد التسريع، واقرأ الفولتميتر وقطر دائرة الشعاع على المسطرة، واكتب القراءتين بنفسك عند التسجيل",
  "The e/m workspace: set the accelerating voltage, read the voltmeter and the beam circle diameter on the ruler, and type both readings yourself when recording");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Voltage V (V)","Diameter D (mm)","Radius r (mm)","r² (mm²)","Status",""],
 tableIntroEn:function(){return ", your typed voltmeter and ruler readings. At least six counted voltages spanning at least 120 V are required; the slope of r² against V gives e/m.";},
 graphIntroEn:function(){return " : radius squared against voltage with the best-fit line through the origin";},
 graph:{prefix:"m34G",xAr:"Voltage V (V)",xEn:"Voltage V (V)",
   yAr:"Radius squared r² (mm²)",yEn:"Radius squared r² (mm²)",
   xMin:0,xMax:320,yMin:0,yMax:4200,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){return[i+1,r.V.toFixed(0),r.D.toFixed(1),
   r.r.toFixed(1),(r.r*r.r).toFixed(0)];},
 causeText:function(c){
   if(c==="repeat")return "repeated voltage, already counted";
   return "excluded";},
 gateText:function(sm,ex){
   return T("الاستخراج يفتح بعد ستة جهود محسوبة على الأقل تمتد 120 V على الأقل: قراءاتك المحسوبة الآن "+ex.gates.rows+" من 6 بمدى "+Math.round(ex.gates.span)+" V.",
     "The extraction opens after at least six counted voltages spanning at least 120 V: your counted readings now are "+ex.gates.rows+" of 6 spanning "+Math.round(ex.gates.span)+" V.");},
 gatesList:function(ex){return[
   [T("جهود محسوبة ","Counted voltages ")+ex.gates.rows+"/6",ex.gates.rows>=6],
   [T("مدى الجهد 120 V على الأقل","Voltage span at least 120 V"),ex.gates.span>=120],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("قراءات ","readings ")+ex.gates.rows+"/6";},
 recLabel:function(){return "Record reading";},
 readout:function(b,sm,st){return "B = "+st.BmT.toFixed(2)+" mT · "
   +(st.on?"GUN ON":"GUN OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: خط مربع نصف القطر كامل والميل جاهز.","Step: the radius-squared line is complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء، أو سجّل جهودًا أخرى لتقوية الميل.","Open Graph and extraction and press Finish, or record more voltages to strengthen the slope.");}
   else if(!st.on){step=T("الخطوة: المدفع مطفأ ولا شعاع في الأنبوب.","Step: the gun is off and there is no beam in the tube.");
     next=T("المس وسادة المدفع لتشغيله، ثم ارفع جهد التسريع بالبكرة.","Tap the gun pad to switch it on, then raise the accelerating voltage with the knob.");}
   else{step=T("الخطوة: الشعاع يرسم دائرة مضيئة في الأنبوب.","Step: the beam draws a glowing circle in the tube.");
     next=T("اقرأ الفولتميتر وقطر الدائرة على المسطرة وسجّل واكتب القراءتين كما تراهما.","Read the voltmeter and the circle diameter on the ruler, record and type both readings as you see them.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل المدفع، واضبط جهد التسريع بيدك، واقرأ الفولتميتر وقطر دائرة الشعاع على المسطرة واكتب قراءتيك بنفسك عند كل جهد.",
   "Switch the gun on, set the accelerating voltage by hand, read the voltmeter and the beam circle diameter on the ruler and type your own readings at every voltage.");},
 keypad:function(b,sm,st){
   if(!st.on||st.V<=0)return null;
   return[
    {title:"Voltmeter reading",unit:"V",min:0,max:300,
     hint:T("اقرأ إبرة الفولتميتر على تدريج 0-300 V لأقرب 5 V واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the voltmeter needle on the 0-300 V scale to the nearest 5 V and type it yourself; it is recorded as typed.")},
    {title:"Beam diameter",unit:"mm",min:0,max:140,
     hint:T("اقرأ قطر دائرة الشعاع على مسطرة الأنبوب لأقرب 0.5 mm واكتبه بنفسك؛ يتسجل كما كتبته.","Read the beam circle diameter on the tube ruler to the nearest 0.5 mm and type it yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: المدفع مطفأ فلا شعاع يُقاس. شغّل وسادة المدفع أولًا.","Recording refused now: the gun is off, so there is no beam to measure. Switch the gun pad on first.")};
   if(st.V<=0)return{refuse:T("التسجيل مرفوض الآن: جهد التسريع صفر. ارفع البكرة أولًا ثم اقرأ وسجّل.","Recording refused now: the accelerating voltage is zero. Raise the knob first, then read and record.")};
   var V=vals?vals[0]:st.dV,D=vals?vals[1]:st.dD,cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.Vset===st.V;}))cause="repeat";
   return{row:{Vset:st.V,V:V,D:D,r:D/2,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت قراءتيك كما كتبتهما: V = "+row.V.toFixed(0)+" V و D = "+row.D.toFixed(1)+" mm، وهي محسوبة في الميل. قراءات محسوبة "+ex.gates.rows+" من 6.",
     "You recorded your typed readings: V = "+row.V.toFixed(0)+" V and D = "+row.D.toFixed(1)+" mm, counted in the slope. Counted readings "+ex.gates.rows+" of 6.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد من الميل: هذا الجهد محسوب في جدولك من قبل. المطلوب: جهد آخر بالبكرة.",
     "You recorded the row but it is excluded from the slope: this voltage is already counted in your table. Required: another voltage with the knob.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var steps=[100,140,180,220,260,300];
   return[
    {title:"Accelerating voltage",options:steps.map(function(v){
       return{label:v+" V",on:st.V===v,sub:st.V===v?"Knob now":""};}).concat([
       {label:st.on?"Gun ON":"Gun OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===steps.length){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       setV(b,steps[i],api);api.snd("tap");}},
    {title:"Sample in use",lines:[sm.nameEn,
      "Field B = "+st.BmT.toFixed(2)+" mT",
      "Counted readings "+ex.gates.rows+"/6"]}];
 },
 dragStart:function(b,sm,st,p){
   if(Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16){b._drag="knob";return true;}
   return false;},
 dragMove:function(b,sm,st,p,api){
   if(b._drag==="knob"){
     var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
     ang=Math.max(-135,Math.min(135,ang));
     setV(b,(ang+135)/270*300,api);
   }},
 tap:function(b,sm,st,p,api){
   if(p.x>=566&&p.x<=690&&p.y>=330&&p.y<=376){
     b.on=!b.on;api.paintAll();api.snd("tap");return;}
   if(p.x>=566&&p.x<=618&&p.y>=420&&p.y<=462){setV(b,(b.V||0)-10,api);return;}
   if(p.x>=638&&p.x<=690&&p.y>=420&&p.y<=462){setV(b,(b.V||0)+10,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setV(b,(b.V||0)+10,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setV(b,(b.V||0)-10,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.V-b.V;});},
 reportRows:function(rows){return rows.map(function(r){return[r.V,r.D];});},
 reportCols:{V:["الجهد V (V)","Voltage V (V)"],
   D:["القطر D (mm)","Diameter D (mm)"]},
 meta:function(sm,ex){return{sample:sm.key,counted:ex.gates.rows,
   emExt:+ex.em.toFixed(3)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
