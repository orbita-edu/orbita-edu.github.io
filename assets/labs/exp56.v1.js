/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 56 (superconductivity
   and the Meissner effect, modern physics retrofit, 2026-12-12).
   Three samples with hidden critical temperatures 92, 39 and
   9.2 K and stated normal resistances. The student switches
   the cryostat controller on, sets the temperature with its
   knob, reads the thermometer, the ohmmeter and the field
   probe, and types all three readings on the custom keypad;
   wrong-but-plausible typed values are recorded as typed,
   impossible values outside an instrument range are rejected
   by name. Displayed readings carry seeded scatter at
   instrument granularity. Aim: at least eight counted
   temperatures spanning the transition, with rows well below
   and well above it; the midpoint of the resistance drop on
   the student's own curve is the critical temperature, and
   the field-probe drop shows Meissner expulsion, compared
   with the accepted Tc at extraction. Samples in the
   hamburger menu only. Workspace labels English in both
   modes. Grading out of 100 by deviation bands.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT,MK=window.ORB_MODERN_KIT;
var SAMPLES=[
 {key:"a",Tc:92,Rn:12,B0:40,nameAr:"عينة أ",nameEn:"Sample A · Rn = 12 ohm"},
 {key:"b",Tc:39,Rn:8,B0:35,nameAr:"عينة ب",nameEn:"Sample B · Rn = 8 ohm"},
 {key:"c",Tc:9.2,Rn:5,B0:30,nameAr:"عينة ج",nameEn:"Sample C · Rn = 5 ohm"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function frac(sm,T){
  var w=sm.Tc*0.02+0.3;
  return 1/(1+Math.exp(-(T-sm.Tc)/w));
}
function state(b,sm){
  var T=b.T==null?120:b.T,on=!!b.on;
  var f=frac(sm,T),R=sm.Rn*f,B=sm.B0*f;
  var dT=Math.round((T+sc("56t|"+sm.key+"|"+T,sm.Tc*0.001+0.01))/0.1)*0.1;
  var dR=Math.max(0,Math.round((R+sc("56r|"+sm.key+"|"+T,sm.Rn*0.008))/0.1)*0.1);
  var dB=Math.max(0,Math.round((B+sc("56b|"+sm.key+"|"+T,0.4))/0.5)*0.5);
  return{T:T,on:on,f:f,R:R,B:B,dT:on?dT:0,dR:on?dR:0,dB:on?dB:0,
    cold:on&&f<0.1};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.T,y:r.R};})
    .sort(function(a,b){return a.x-b.x;});
  var low=counted.filter(function(r){return r.R<0.2*sm.Rn;}).length;
  var high=counted.filter(function(r){return r.R>0.8*sm.Rn;}).length;
  var sortedAll=counted.slice().sort(function(a,b){return a.T-b.T;});
  var bracketW=null;
  for(var bi=1;bi<sortedAll.length;bi++){
    if(sortedAll[bi-1].R<=sm.Rn/2&&sortedAll[bi].R>=sm.Rn/2){
      bracketW=sortedAll[bi].T-sortedAll[bi-1].T;break;}}
  var bracketMax=Math.max(1.5,0.12*sm.Tc);
  var gates={rows:counted.length,low:low,high:high,
    bracketW:bracketW,bracketMax:bracketMax};
  if(counted.length<8||low<2||high<2||bracketW==null||bracketW>bracketMax)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sorted=counted.slice().sort(function(a,b){return a.T-b.T;});
  var half=sm.Rn/2,Tc=null,segSlope=null;
  for(var i=1;i<sorted.length;i++){
    if(sorted[i-1].R<=half&&sorted[i].R>=half&&sorted[i].R>sorted[i-1].R){
      Tc=sorted[i-1].T+(half-sorted[i-1].R)
        *(sorted[i].T-sorted[i-1].T)/(sorted[i].R-sorted[i-1].R);
      segSlope=(sorted[i].R-sorted[i-1].R)/(sorted[i].T-sorted[i-1].T);
      break;
    }
  }
  if(Tc==null)return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var err=Math.abs(Tc-sm.Tc)/sm.Tc*100;
  var Blow=Math.min.apply(null,counted.map(function(r){return r.B;}));
  var Bhigh=Math.max.apply(null,counted.map(function(r){return r.B;}));
  var xrows=[
   ["ميل قطعة قراءتيك المحيطتين بمنتصف الانتقال R = Rn/2","Slope of your two readings bracketing the transition midpoint R = Rn/2",
    "slope = "+segSlope.toFixed(3)+" ohm/K from your bracketing rows"],
   ["التعويض: درجة الحرارة الحرجة من منتصف الهبوط","Substituting: the critical temperature from the drop midpoint",
    "Tc = "+Tc.toFixed(1)+" K (accepted "+sm.Tc+" K, deviation "+err.toFixed(2)+"%)"],
   ["طرد المجال (مايسنر) من مجس المجال","Field expulsion (Meissner) from the field probe",
    "B falls from "+Bhigh.toFixed(1)+" mT to "+Blow.toFixed(1)+" mT below Tc"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:null,Tc:Tc,err:err,xrows:xrows,
    result:{sym:"Tc",value:+Tc.toFixed(1),unit:"K",accepted:sm.Tc,errPct:err},
    explainAr:"شغّلت الكريوستات وضبطت الحرارة بيدك وقرأت الترمومتر والأوميتر ومجس المجال وكتبت قراءاتك بنفسك عند ثماني درجات على الأقل عبر الانتقال، فرسمت المقاومة ضد الحرارة وخرج منتصف هبوطها بدرجة الحرارة الحرجة Tc = "+Tc.toFixed(1)+" K ضد المقبولة "+sm.Tc+" K، وطرد المجال تحتها هو تأثير مايسنر. الدرس: تحت Tc تختفي المقاومة ويُطرد المجال المغناطيسي معًا.",
    explainEn:"You switched the cryostat on, set the temperature by hand, read the thermometer, ohmmeter and field probe and typed your readings yourself at at least eight temperatures across the transition, plotted resistance against temperature, and the midpoint of its drop gave the critical temperature Tc = "+Tc.toFixed(1)+" K against the accepted "+sm.Tc+" K, with the field expelled below it, the Meissner effect. The lesson: below Tc the resistance vanishes and the magnetic field is expelled together."};
}
var KNOB={cx:104,cy:392,r:40};
function scene(b,sm,st){
  var s=EK.room("m56");
  s+=EK.counter({p:"m56",x:252,y:16,w:196,h:92,
    value:st.on?st.dT.toFixed(1)+" K":"—",label:"THERMOMETER",
    sub:"Cryostat temperature"});
  s+=EK.meterAnalog({p:"m56",x:472,y:16,w:196,h:146,value:st.dR,max:15,
    label:"OHMMETER",sub:"0-15 ohm · least count 0.1 ohm",
    fmt:function(v){return v.toFixed(0);}});
  s+=EK.counter({p:"m56",x:30,y:16,w:196,h:92,
    value:st.on?st.dB.toFixed(1)+" mT":"—",label:"FIELD PROBE",
    sub:st.cold?"Field expelled · Meissner":"Field inside sample"});
  s+=MK.cryostat({p:"m56",x:292,y:186,w:220,h:240,cold:st.cold,
    lev:st.cold?1:0,label:"CRYOSTAT · "+sm.nameEn.split(" ·")[0].toUpperCase()});
  s+=EK.psu({p:"m56",x:28,y:196,w:152,h:92,on:st.on,label:"CRYO CONTROLLER"});
  s+=EK.knob({p:"m56",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:-135+270*Math.min(1,st.T/130),label:"DRAG: TEMPERATURE SETPOINT",labelW:210});
  s+=EK.capturePad({p:"m56",x:566,y:330,w:124,h:46,
    label:st.on?"POWER: ON":"POWER: OFF",on:st.on});
  s+=EK.plate({p:"m56",x:566,y:384,w:124,text:"TAP TO SWITCH"});
  s+=EK.pads({p:"m56",minus:{x:566,y:420,w:52,h:42},plus:{x:638,y:420,w:52,h:42}});
  s+=EK.plate({p:"m56",x:556,y:468,w:144,text:"FINE STEP 1 K"});
  return s;
}
function setT(b,v,api){
  var nv=Math.max(4,Math.min(130,Math.round(v*2)/2));
  if(Math.abs(nv-(b.T||0))<1e-9)return;b.T=nv;api.paintAll();
}
var spec={
 n:56,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.T=120;b.on=false;},
 onSwitch:function(b){b.T=120;b.on=false;},
 sceneAria:function(){return T("مساحة عمل الموصلية الفائقة: اضبط حرارة الكريوستات، واقرأ الترمومتر والأوميتر ومجس المجال، واكتب القراءات بنفسك عند التسجيل",
  "The superconductivity workspace: set the cryostat temperature, read the thermometer, ohmmeter and field probe, and type the readings yourself when recording");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Temperature T (K)","Resistance R (ohm)","Field B (mT)","Status",""],
 tableIntroEn:function(){return ", your typed thermometer, ohmmeter and field-probe readings. At least eight counted temperatures spanning the transition are required, with two readings close together bracketing the midpoint of the drop.";},
 graphIntroEn:function(){return " : resistance against temperature, the drop midpoint is the critical temperature";},
 graph:{prefix:"m56G",xAr:"Temperature T (K)",xEn:"Temperature T (K)",
   yAr:"Resistance R (ohm)",yEn:"Resistance R (ohm)",
   xMin:0,xMax:130,yMin:0,yMax:14,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){return[i+1,r.T.toFixed(1),r.R.toFixed(1),
   r.B.toFixed(1)];},
 causeText:function(c){
   if(c==="repeat")return "repeated temperature, already counted";
   return "excluded";},
 gateText:function(sm,ex){
   return T("الاستخراج يفتح بعد ثماني درجات محسوبة على الأقل فيها صفان تحت الانتقال وصفان فوقه وقراءتان متقاربتان تحيطان بمنتصف الهبوط: درجاتك الآن "+ex.gates.rows+" من 8.",
     "The extraction opens after at least eight counted temperatures with two rows below and two above the transition and two close readings bracketing the drop midpoint: your temperatures now are "+ex.gates.rows+" of 8.");},
 gatesList:function(ex){return[
   [T("درجات محسوبة ","Counted temperatures ")+ex.gates.rows+"/8",ex.gates.rows>=8],
   [T("صفان تحت الانتقال","Two rows below the transition"),ex.gates.low>=2],
   [T("صفان فوق الانتقال","Two rows above the transition"),ex.gates.high>=2],
   [T("قراءتان متقاربتان حول منتصف الهبوط","Two close readings bracketing the drop midpoint"),
    ex.gates.bracketW!=null&&ex.gates.bracketW<=ex.gates.bracketMax],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("درجات ","temps ")+ex.gates.rows+"/8";},
 recLabel:function(){return "Record reading";},
 readout:function(b,sm,st){return "T set "+st.T.toFixed(1)+" K · "
   +(st.on?(st.cold?"SUPERCONDUCTING":"NORMAL"):"OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: منحنى الانتقال كامل ودرجة الحرارة الحرجة جاهزة.","Step: the transition curve is complete and the critical temperature is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء، أو سجّل درجات أخرى لتثبيت المنتصف.","Open Graph and extraction and press Finish, or record more temperatures to firm up the midpoint.");}
   else if(!st.on){step=T("الخطوة: وحدة تحكم الكريوستات مطفأة.","Step: the cryostat controller is off.");
     next=T("المس وسادة الطاقة لتشغيلها، ثم اضبط الحرارة بالبكرة.","Tap the power pad to switch it on, then set the temperature with the knob.");}
   else{step=T("الخطوة: العينة "+(st.cold?"في الحالة فائقة التوصيل والمغناطيس يطفو.":"في الحالة العادية ومقاومتها ظاهرة."),"Step: the sample is "+(st.cold?"superconducting and the magnet levitates.":"in the normal state with its resistance showing."));
     next=T("اقرأ الترمومتر والأوميتر ومجس المجال وسجّل واكتب القراءات كما تراها، ثم غيّر الحرارة عبر الانتقال.","Read the thermometer, ohmmeter and field probe, record and type the readings as you see them, then change the temperature across the transition.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/8.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل الكريوستات، واضبط الحرارة بيدك عبر الانتقال، واقرأ الترمومتر والأوميتر ومجس المجال واكتب قراءاتك بنفسك عند كل درجة.",
   "Switch the cryostat on, set the temperature by hand across the transition, read the thermometer, ohmmeter and field probe and type your own readings at every temperature.");},
 keypad:function(b,sm,st){
   if(!st.on)return null;
   return[
    {title:"Thermometer reading",unit:"K",min:0,max:130,
     hint:T("اقرأ حرارة الكريوستات على الترمومتر واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the cryostat temperature on the thermometer and type it yourself; it is recorded as typed.")},
    {title:"Ohmmeter reading",unit:"ohm",min:0,max:15,
     hint:T("اقرأ إبرة الأوميتر على تدريج 0-15 ohm لأقرب 0.1 ohm واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the ohmmeter needle on the 0-15 ohm scale to the nearest 0.1 ohm and type it yourself; it is recorded as typed.")},
    {title:"Field probe reading",unit:"mT",min:0,max:50,
     hint:T("اقرأ مجس المجال واكتبه بنفسك؛ يتسجل كما كتبته.","Read the field probe and type it yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: وحدة التحكم مطفأة فلا قراءة تُقاس. شغّل وسادة الطاقة أولًا.","Recording refused now: the controller is off, so there is no reading to measure. Switch the power pad on first.")};
   var T=vals?vals[0]:st.dT,R=vals?vals[1]:st.dR,B=vals?vals[2]:st.dB;
   var cause=null;
   if(sm.rows.some(function(r){return r.counted&&Math.abs(r.Tset-st.T)<1e-9;}))cause="repeat";
   return{row:{Tset:st.T,T:T,R:R,B:B,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت قراءاتك كما كتبتها: T = "+row.T.toFixed(1)+" K و R = "+row.R.toFixed(1)+" ohm و B = "+row.B.toFixed(1)+" mT، وهي محسوبة في المنحنى. درجات محسوبة "+ex.gates.rows+" من 8.",
     "You recorded your typed readings: T = "+row.T.toFixed(1)+" K, R = "+row.R.toFixed(1)+" ohm and B = "+row.B.toFixed(1)+" mT, counted in the curve. Counted temperatures "+ex.gates.rows+" of 8.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد من المنحنى: هذه الدرجة محسوبة في جدولك من قبل. المطلوب: درجة حرارة أخرى بالبكرة.",
     "You recorded the row but it is excluded from the curve: this temperature is already counted in your table. Required: another temperature with the knob.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var steps=sm.Tc>50?[70,80,86,89,92,95,98,105,115]
    :(sm.Tc>20?[25,32,36,37.5,39,40.5,42,48,55]:[5,7,8,8.5,9.5,10,11,14,20]);
   return[
    {title:"Temperature setpoint",options:steps.map(function(v){
       return{label:v+" K",on:Math.abs(st.T-v)<0.01,
         sub:Math.abs(st.T-v)<0.01?"Knob now":""};}).concat([
       {label:st.on?"Power ON":"Power OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===steps.length){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       setT(b,steps[i],api);api.snd("tap");}},
    {title:"Sample in use",lines:[sm.nameEn,
      "Counted temperatures "+ex.gates.rows+"/8",
      "Field probe 0-50 mT"]}];
 },
 dragStart:function(b,sm,st,p){
   if(Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16){b._drag="knob";return true;}
   return false;},
 dragMove:function(b,sm,st,p,api){
   if(b._drag==="knob"){
     var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
     ang=Math.max(-135,Math.min(135,ang));
     setT(b,4+(ang+135)/270*126,api);
   }},
 tap:function(b,sm,st,p,api){
   if(p.x>=566&&p.x<=690&&p.y>=330&&p.y<=376){
     b.on=!b.on;api.paintAll();api.snd("tap");return;}
   if(p.x>=566&&p.x<=618&&p.y>=420&&p.y<=462){setT(b,(b.T||120)-1,api);return;}
   if(p.x>=638&&p.x<=690&&p.y>=420&&p.y<=462){setT(b,(b.T||120)+1,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setT(b,(b.T||120)+1,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setT(b,(b.T||120)-1,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.T-b.T;});},
 reportRows:function(rows){return rows.map(function(r){return[r.T,r.R,r.B];});},
 reportCols:{T:["الحرارة T (K)","Temperature T (K)"],
   R:["المقاومة R (ohm)","Resistance R (ohm)"],
   B:["المجال B (mT)","Field B (mT)"]},
 meta:function(sm,ex){return{sample:sm.key,counted:ex.gates.rows,
   TcExt:+ex.Tc.toFixed(1)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
