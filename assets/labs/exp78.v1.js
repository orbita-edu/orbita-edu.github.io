/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 78 (the lead-acid
   accumulator, electricity retrofit, 2026-12-12). The student
   draws electrolyte into the hydrometer and types the density
   read off its scale (0.01 g/cm3 least count), then types the
   open-circuit terminal voltage; the empirical relation
   E = 0.84 + density predicts the EMF. Then a rheostat load
   draws stated currents and the student types the terminal
   voltage and load current from the analogue meters at at
   least six currents spanning at least 3 A. Terminal voltage
   against current is a straight line whose slope is the
   negative internal resistance and whose intercept is the EMF,
   compared with the density prediction. Wrong-but-plausible
   typed readings are recorded as typed; only impossible
   values outside an instrument range are rejected. Meters
   carry seeded scatter at granularity. Three cells at
   different states of charge in the hamburger sample list.
   Workspace labels English; grading out of 100 by deviation.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var SAMPLES=[
 {key:"a",dens:1.28,r:0.02,nameAr:"الخلية أ: مشحونة",nameEn:"Cell A: charged"},
 {key:"b",dens:1.22,r:0.035,nameAr:"الخلية ب: نصف مشحونة",nameEn:"Cell B: half charged"},
 {key:"c",dens:1.16,r:0.05,nameAr:"الخلية ج: فارغة",nameEn:"Cell C: discharged"}];
function emf(sm){return 0.84+sm.dens;}
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function state(b,sm){
  var stage=b.stage||"dens"; /* dens | load */
  var Iset=b.Iset==null?0:b.Iset,on=!!b.on&&stage==="load";
  var E=emf(sm),V=E-Iset*sm.r;
  var k="78|"+sm.key+"|"+Iset;
  var dDens=Math.round((sm.dens+sc("78d|"+sm.key,0.005))*100)/100;
  var dV=Math.max(0,Math.round((V+sc(k+"v",0.0005))/0.001)*0.001);
  var dI=Math.max(0,Math.round((Iset+sc(k+"i",0.01))/0.05)*0.05);
  return{stage:stage,Iset:Iset,on:on,E:E,V:V,dDens:dDens,
    dV:on||stage==="dens"?dV:0,dI:on?dI:0};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var dens=counted.filter(function(r){return r.kind==="dens";});
  var load=counted.filter(function(r){return r.kind==="load";});
  var pts=load.map(function(r){return{x:r.I,y:r.V};})
    .sort(function(a,b){return a.x-b.x;});
  var span=load.length?Math.max.apply(null,load.map(function(r){return r.I;}))
    -Math.min.apply(null,load.map(function(r){return r.I;})):0;
  var gates={dens:dens.length,load:load.length,span:span};
  if(!dens.length||load.length<6||span<3)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var n=pts.length,sx=0,sy=0,sxx=0,sxy=0;
  pts.forEach(function(p){sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y;});
  var d=n*sxx-sx*sx,slope=(n*sxy-sx*sy)/d,inter=(sy-slope*sx)/n;
  var rExt=-slope,Eext=inter;
  var pred=0.84+dens[dens.length-1].dens;
  var errR=Math.abs(rExt-sm.r)/sm.r*100;
  var errE=Math.abs(Eext-pred)/pred*100;
  var err=Math.max(errR,errE);
  var xrows=[
   ["ميل خط جهد الطرفين ضد التيار","Slope of the terminal voltage against current line",
    "slope = "+slope.toFixed(3)+" V/A"],
   ["التعويض: المقاومة الداخلية","Substituting: the internal resistance",
    "r = -slope = "+rExt.toFixed(3)+" Ω (accepted "+sm.r.toFixed(3)+" Ω, deviation "+errR.toFixed(2)+"%)"],
   ["القوة الدافعة من قطع الخط ضد تنبؤ الكثافة","EMF from the intercept against the density prediction",
    "E = "+Eext.toFixed(2)+" V · 0.84 + density = "+pred.toFixed(2)+" V (deviation "+errE.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:inter},rExt:rExt,Eext:Eext,err:err,xrows:xrows,
    result:{sym:"r",value:+rExt.toFixed(3),unit:"Ω",
      accepted:sm.r,errPct:err},
    explainAr:"قرأت كثافة الحمض بالهيدروميتر وكتبتها بنفسك، ثم حمّلت الخلية بتيارات متدرجة وكتبت جهد الطرفين والتيار عند ستة تيارات على الأقل، فاستقام رسم V ضد I وخرجت المقاومة الداخلية من ميله r = "+rExt.toFixed(3)+" Ω والقوة الدافعة من قطعه E = "+Eext.toFixed(2)+" V موافقة تنبؤ الكثافة "+pred.toFixed(2)+" V. الدرس: حالة شحن المركم تُقرأ من كثافة حمضه، وجهده تحت الحمل يكشف مقاومته الداخلية.",
    explainEn:"You read the acid density with the hydrometer and typed it yourself, then loaded the cell with stepped currents, typing the terminal voltage and current at at least six currents. The V against I plot straightened: the internal resistance came from its slope as r = "+rExt.toFixed(3)+" ohm and the EMF from its intercept as E = "+Eext.toFixed(2)+" V, agreeing with the density prediction of "+pred.toFixed(2)+" V. The lesson: an accumulator's state of charge is read from its acid density, and its voltage under load reveals its internal resistance."};
}
var KNOB={cx:104,cy:330,r:42};
function scene(b,sm,st){
  var s=EK.room("e78");
  s+=EK.hydrometer({p:"e78",x:286,y:14,w:96,h:196,value:st.dDens,
    label:"HYDROMETER"});
  s+=EK.counter({p:"e78",x:400,y:18,w:200,h:110,
    value:st.dV.toFixed(3)+" V",label:"DIGITAL VOLTMETER",
    sub:"Terminal voltage · least count 0.001 V"});
  s+=EK.meterAnalog({p:"e78",x:512,y:186,w:168,h:128,value:st.dI,max:6,
    label:"AMMETER",sub:"Load current · 0-6 A",
    fmt:function(v){return v.toFixed(0);}});
  s+=EK.counter({p:"e78",x:36,y:18,w:186,h:96,
    value:st.stage==="dens"?"OPEN CIRCUIT":st.Iset.toFixed(1)+" A",
    label:"LOAD CURRENT SETTING",sub:sm.nameEn});
  s+=EK.board({p:"e78",x:238,y:222,w:260,h:118});
  s+='<rect x="300" y="238" width="136" height="88" rx="8" fill="rgba(120,160,190,0.28)" stroke="#9fb0bd" stroke-width="2"/>'
    +'<rect x="306" y="262" width="124" height="58" rx="5" fill="rgba(190,170,90,0.35)"/>'
    +'<rect x="330" y="226" width="16" height="92" rx="3" fill="#6d4a2f" stroke="#0b0e11"/>'
    +'<rect x="392" y="226" width="16" height="92" rx="3" fill="#8a939c" stroke="#0b0e11"/>'
    +'<circle cx="338" cy="222" r="8" fill="#c0392b"/><circle cx="400" cy="222" r="8" fill="#2e5f8a"/>';
  s+=EK.plate({p:"e78",x:268,y:346,w:200,
    text:"LEAD-ACID CELL · Pb / PbO2"});
  s+=EK.psu({p:"e78",x:28,y:196,w:152,h:92,on:st.on,label:"RHEOSTAT LOAD"});
  s+=EK.knob({p:"e78",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:-135+270*st.Iset/5,label:"DRAG: LOAD CURRENT",labelW:190});
  s+=EK.capturePad({p:"e78",x:250,y:386,w:200,h:50,
    label:"1 DENSITY + OPEN V",on:st.stage==="dens"});
  s+=EK.capturePad({p:"e78",x:462,y:386,w:200,h:50,
    label:"2 LOAD READINGS",on:st.stage==="load"});
  s+=EK.pads({p:"e78",minus:{x:36,y:406,w:52,h:44},plus:{x:128,y:406,w:52,h:44}});
  s+=EK.plate({p:"e78",x:28,y:456,w:160,text:"CURRENT STEP 0.5 A"});
  return s;
}
function setI(b,v,api){
  var nv=Math.max(0.5,Math.min(5,Math.round(v*2)/2));
  if(nv===b.Iset)return;b.Iset=nv;api.paintAll();
}
var spec={
 n:78,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.stage="dens";b.Iset=0.5;b.on=false;},
 onSwitch:function(b){b.stage="dens";b.Iset=0.5;b.on=false;},
 sceneAria:function(){return T("مساحة عمل المركم الرصاصي: اقرأ كثافة الحمض بالهيدروميتر واكتبها، ثم حمّل الخلية بتيارات متدرجة واكتب جهد الطرفين والتيار بنفسك",
  "The lead-acid accumulator workspace: read the acid density with the hydrometer and type it, then load the cell with stepped currents and type the terminal voltage and current yourself");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Stage","Density (g/cm³)","Current I (A)","Terminal V (V)","Status",""],
 tableIntroEn:function(){return ", your typed density, voltages and currents. One density row, then at least six load rows spanning at least 3 A.";},
 graphIntroEn:function(){return " : terminal voltage against load current with the best-fit line";},
 graph:{prefix:"e78G",xAr:"تيار الحمل I (A)",xEn:"Load current I (A)",
   yAr:"جهد الطرفين V (V)",yEn:"Terminal voltage V (V)",
   xMin:0,xMax:5.5,yMin:1.6,yMax:2.3,
   xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(2);}},
 rowCells:function(r,i){return[i+1,r.kind==="dens"?"Density":"Load",
   r.kind==="dens"?r.dens.toFixed(2):"·",
   r.kind==="load"?r.I.toFixed(2):"0.00",r.V.toFixed(2)];},
 causeText:function(c){
   if(c==="repeat")return "repeated current, already counted";
   return "excluded";},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد صف كثافة واحد وستة صفوف حمل على الأقل بمدى 3 A على الأقل: كثافة "+g.dens+" من 1 وحمل "+g.load+" من 6.",
     "The extraction opens after one density row and at least six load rows spanning at least 3 A: density "+g.dens+" of 1 and load "+g.load+" of 6.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("صف الكثافة ","Density row ")+g.dens+"/1",g.dens>=1],
   [T("صفوف الحمل ","Load rows ")+g.load+"/6",g.load>=6],
   [T("مدى التيار ","Current span ")+g.span.toFixed(1)+" A / 3 A",g.span>=3],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("حمل ","load ")+ex.gates.load+"/6";},
 recLabel:function(b,sm,st){
   return st.stage==="dens"?"Record density + V":"Record load reading";},
 readout:function(b,sm,st){return st.stage==="dens"
   ?"Open circuit":"Load setting "+st.Iset.toFixed(1)+" A";},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: الكثافة وصفوف الحمل كاملة والخط جاهز.","Step: the density and load rows are complete and the line is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء.","Open Graph and extraction and press Finish.");}
   else if(st.stage==="dens"){step=T("الخطوة: الهيدروميتر في الحمض والدائرة مفتوحة.","Step: the hydrometer stands in the acid and the circuit is open.");
     next=T("اقرأ تدريج الكثافة والفولتميتر وسجّل واكتب القراءتين بنفسك.","Read the density scale and the voltmeter, record and type both readings yourself.");}
   else if(!st.on){step=T("الخطوة: الحمل مفصول.","Step: the load is disconnected.");
     next=T("وصّله من القائمة ثم درّج التيار بالبكرة.","Connect it from the menu, then step the current with the knob.");}
   else{step=T("الخطوة: تيار الحمل المضبوط "+st.Iset.toFixed(1)+" A.","Step: the load current setting is "+st.Iset.toFixed(1)+" A.");
     next=T("اقرأ الأميتر والفولتميتر وسجّل واكتب قراءتيك، من 0.5 إلى 5 A.","Read the ammeter and voltmeter, record and type your readings, from 0.5 to 5 A.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · حمل "," rows · load ")+ex.gates.load+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("اقرأ كثافة الحمض وجهد الدائرة المفتوحة واكتبهما، ثم حمّل الخلية بستة تيارات على الأقل كاتبًا الجهد والتيار بنفسك.",
   "Read the acid density and open-circuit voltage and type them, then load the cell at at least six currents typing the voltage and current yourself.");},
 keypad:function(b,sm,st){
   if(st.stage==="dens")return[
    {title:"Hydrometer density",unit:"g/cm³",min:1.1,max:1.3,
     hint:T("اقرأ تدريج الهيدروميتر عند سطح الحمض لأقرب 0.01 واكتبه بنفسك.","Read the hydrometer scale at the acid surface to the nearest 0.01 and type it yourself.")},
    {title:"Open-circuit voltage",unit:"V",min:0,max:3,
     hint:T("اقرأ الفولتميتر الرقمي لأقرب 0.001 V واكتبه بنفسك.","Read the digital voltmeter to the nearest 0.001 V and type it yourself.")}];
   if(!st.on)return null;
   return[
    {title:"Terminal voltage",unit:"V",min:0,max:3,
     hint:T("اقرأ الفولتميتر الرقمي لأقرب 0.001 V واكتبه بنفسك؛ يتسجل كما كتبته.","Read the digital voltmeter to the nearest 0.001 V and type it yourself; it is recorded as typed.")},
    {title:"Load current",unit:"A",min:0,max:6,
     hint:T("اقرأ إبرة الأميتر لأقرب 0.05 A واكتبها بنفسك.","Read the ammeter needle to the nearest 0.05 A and type it yourself.")}];},
 record:function(b,sm,st,api,vals){
   if(st.stage==="dens"){
     var dens=vals?vals[0]:st.dDens,V=vals?vals[1]:st.dV;
     b.stage="load";
     return{row:{kind:"dens",dens:dens,V:V,counted:true,cause:null}};
   }
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: الحمل مفصول فلا تيار يُقاس. وصّله أولًا.","Recording refused now: the load is disconnected, so there is no current to measure. Connect it first.")};
   var V2=vals?vals[0]:st.dV,I=vals?vals[1]:st.dI,cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.kind==="load"
     &&Math.abs(r.I-I)<0.26;}))cause="repeat";
   return{row:{kind:"load",I:I,V:V2,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return row.kind==="dens"
     ?T("سجّلت كثافتك المكتوبة "+row.dens.toFixed(2)+" g/cm³ وجهدك المكتوب "+row.V.toFixed(2)+" V. انتقل الآن لصفوف الحمل.",
       "You recorded your typed density "+row.dens.toFixed(2)+" g/cm3 and typed voltage "+row.V.toFixed(2)+" V. Move to the load rows now.")
     :T("سجّلت قراءتيك المكتوبتين V = "+row.V.toFixed(2)+" V عند I = "+row.I.toFixed(2)+" A. حمل محسوب "+ex.gates.load+" من 6.",
       "You recorded your typed readings V = "+row.V.toFixed(2)+" V at I = "+row.I.toFixed(2)+" A. Counted load "+ex.gates.load+" of 6.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد: هذا التيار قريب من تيار محسوب قبلها. المطلوب: تيار آخر أبعد.",
     "You recorded the row but it is excluded: this current is close to a previously counted current. Required: a more distant current.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:"Stage",options:[
       {label:"1 Density + open V",on:st.stage==="dens",sub:ex.gates.dens+"/1"},
       {label:"2 Load readings",on:st.stage==="load",sub:ex.gates.load+"/6"}],
     pick:function(i){b.stage=i===0?"dens":"load";
       api.paintAll();api.snd("tap");}},
    {title:"Load current setting",options:[0.5,1.5,2.5,3.5,4.5,5].map(function(v){
       return{label:v.toFixed(1)+" A",on:st.Iset===v,sub:st.Iset===v?"Setting now":""};})
       .concat([{label:st.on?"Load CONNECTED":"Load OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===6){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       setI(b,[0.5,1.5,2.5,3.5,4.5,5][i],api);api.snd("tap");}},
    {title:"Cell in use",lines:[sm.nameEn,
      "Counted load rows "+ex.gates.load+"/6"]}];
 },
 dragStart:function(b,sm,st,p){
   return Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16;},
 dragMove:function(b,sm,st,p,api){
   var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
   ang=Math.max(-135,Math.min(135,ang));
   setI(b,ang<=-135?0.5:(ang+135)/270*5,api);},
 tap:function(b,sm,st,p,api){
   if(p.y>=386&&p.y<=436){
     if(p.x>=250&&p.x<=450){b.stage="dens";api.paintAll();api.snd("tap");return;}
     if(p.x>=462&&p.x<=662){b.stage="load";api.paintAll();api.snd("tap");return;}
   }
   if(p.x>=36&&p.x<=88&&p.y>=406&&p.y<=450){setI(b,b.Iset-0.5,api);return;}
   if(p.x>=128&&p.x<=180&&p.y>=406&&p.y<=450){setI(b,b.Iset+0.5,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setI(b,b.Iset+0.5,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setI(b,b.Iset-0.5,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){
   return (a.kind===b.kind?(a.I||0)-(b.I||0):(a.kind==="dens"?-1:1));});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.kind,r.dens||"",r.I||0,r.V];});},
 reportCols:{kind:["المرحلة","Stage"],dens:["الكثافة (g/cm³)","Density (g/cm3)"],
   I:["التيار (A)","Current (A)"],V:["الجهد (V)","Voltage (V)"]},
 meta:function(sm,ex){return{cell:sm.key,load:ex.gates.load,
   rExt:+ex.rExt.toFixed(3),Eext:+ex.Eext.toFixed(2)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
