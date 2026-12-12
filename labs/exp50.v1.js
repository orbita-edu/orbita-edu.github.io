/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 50 (galvanometer
   characterisation, electricity retrofit, 2026-12-12).
   A centre-zero moving-coil galvanometer of hidden figure of
   merit k (microampere per division) and stated coil resistance
   100 ohm. Stage 1: the student sets stated source currents
   from 10 to 60 uA, reads the needle deflection on the
   50-division scale to 0.5 div and types it on the custom
   keypad at at least six currents spanning at least 50 uA; the
   slope of current against deflection is k. Stage 2: from the
   measured k the student sets a shunt dial for a 1 A ammeter
   range and a multiplier dial for a 10 V voltmeter range, then
   tests each conversion at a stated test value and types the
   deflection; the deviation of each test from its expected
   deflection enters the result. Wrong-but-plausible typed
   deflections are recorded as typed; only impossible values
   off the scale are rejected. The needle carries seeded
   scatter at granularity. Three galvanometers in the hamburger
   sample list. Workspace labels English; grading out of 100.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var RG=100;
var SAMPLES=[
 {key:"a",k:1.25,nameAr:"الجلفانومتر أ",nameEn:"Galvanometer A"},
 {key:"b",k:2,nameAr:"الجلفانومتر ب",nameEn:"Galvanometer B"},
 {key:"c",k:2.5,nameAr:"الجلفانومتر ج",nameEn:"Galvanometer C"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function state(b,sm){
  var stage=b.stage||"sens",Iset=b.Iset==null?10:b.Iset,on=!!b.on;
  var shunt=b.shunt==null?0.01:b.shunt,mult=b.mult==null?100000:b.mult;
  var defl=0;
  if(on&&stage==="sens")defl=Iset/sm.k;
  else if(on&&stage==="shunt"){
    var Ig=0.8*shunt/(shunt+RG);defl=Ig*1e6/sm.k;}
  else if(on&&stage==="mult"){
    var Ig2=8/(mult+RG);defl=Ig2*1e6/sm.k;}
  var dDefl=Math.max(0,Math.round((defl+sc("50d|"+sm.key+"|"+stage+"|"+Iset+"|"+shunt+"|"+mult,0.25))/0.5)*0.5);
  return{stage:stage,Iset:Iset,on:on,shunt:shunt,mult:mult,
    defl:defl,dDefl:on?dDefl:0};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var sens=counted.filter(function(r){return r.kind==="sens";});
  var shuntRow=counted.filter(function(r){return r.kind==="shunt";});
  var multRow=counted.filter(function(r){return r.kind==="mult";});
  var pts=sens.map(function(r){return{x:r.defl,y:r.Iset};})
    .sort(function(a,b){return a.x-b.x;});
  var span=sens.length?Math.max.apply(null,sens.map(function(r){return r.Iset;}))
    -Math.min.apply(null,sens.map(function(r){return r.Iset;})):0;
  var gates={sens:sens.length,span:span,shunt:shuntRow.length,
    mult:multRow.length};
  if(sens.length<6||span<40||!shuntRow.length||!multRow.length)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  sens.forEach(function(r){sxy+=r.defl*r.Iset;sxx+=r.defl*r.defl;});
  var k=sxy/sxx,errK=Math.abs(k-sm.k)/sm.k*100;
  var IgFull=k*50; /* uA */
  var shuntIdeal=(IgFull*1e-6*RG)/(1-IgFull*1e-6);
  var multIdeal=10/(IgFull*1e-6)-RG;
  var sr=shuntRow[shuntRow.length-1],mr=multRow[multRow.length-1];
  var expShunt=40,expMult=40; /* 0.8 of full scale at test values */
  var devS=Math.abs(sr.defl-expShunt)/expShunt*100;
  var devM=Math.abs(mr.defl-expMult)/expMult*100;
  var err=Math.max(errK,devS,devM);
  var xrows=[
   ["ميل خط التيار ضد الانحراف","Slope of the current against deflection line",
    "slope = k = "+k.toFixed(3)+" µA/div"],
   ["المجزئ المحسوب لمدى 1 A","Computed shunt for the 1 A range",
    "Rs = Ig·Rg/(1-Ig) = "+shuntIdeal.toFixed(4)+" Ω · test deviation "+devS.toFixed(2)+"%"],
   ["المضاعف المحسوب لمدى 10 V","Computed multiplier for the 10 V range",
    "Rm = 10/Ig - Rg = "+(multIdeal/1000).toFixed(1)+" kΩ · test deviation "+devM.toFixed(2)+"%"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:k,inter:0},k:k,err:err,xrows:xrows,
    result:{sym:"k",value:+k.toFixed(3),unit:"µA/div",
      accepted:sm.k,errPct:err},
    explainAr:"درّجت تيارات معلومة وكتبت انحراف الإبرة بنفسك عند ستة تيارات على الأقل، فخرج معامل الجدارة من ميل خط التيار ضد الانحراف k = "+k.toFixed(3)+" µA/div، ثم حوّلت الجلفانومتر بمجزئ إلى أميتر 1 A وبمضاعف إلى فولتميتر 10 V واختبرت التحويلين بقراءتيك. الدرس: الجلفانومتر قلب كل عداد تناظري، والمجزئ والمضاعف يوسعان مداه بحساب واحد.",
    explainEn:"You stepped known currents and typed the needle deflection yourself at at least six currents, so the figure of merit came from the slope of current against deflection as k = "+k.toFixed(3)+" uA/div. You then converted the galvanometer with a shunt into a 1 A ammeter and with a multiplier into a 10 V voltmeter and tested both conversions with your own readings. The lesson: the galvanometer is the heart of every analogue meter, and shunt and multiplier widen its range by one calculation."};
}
var KNOB={cx:104,cy:330,r:42};
function scene(b,sm,st){
  var s=EK.room("e50");
  s+=EK.galv({p:"e50",x:250,y:16,w:260,h:190,value:st.dDefl,max:50,
    label:"GALVANOMETER",sub:"Scale 0-50 div · least count 0.5 div"});
  s+=EK.counter({p:"e50",x:532,y:18,w:164,h:96,
    value:st.stage==="sens"?st.Iset+" µA":st.stage==="shunt"?"0.80 A":"8.0 V",
    label:st.stage==="sens"?"SOURCE CURRENT":st.stage==="shunt"?"TEST CURRENT":"TEST VOLTAGE",
    sub:"Coil resistance 100 Ω stated"});
  s+=EK.counter({p:"e50",x:36,y:18,w:186,h:96,
    value:st.stage==="shunt"?st.shunt.toFixed(4)+" Ω"
      :st.stage==="mult"?(st.mult/1000).toFixed(1)+" kΩ":"—",
    label:st.stage==="shunt"?"SHUNT DIAL":st.stage==="mult"?"MULTIPLIER DIAL":"CONVERSION",
    sub:st.stage==="sens"?"Stage 1: sensitivity":"Set from your measured k"});
  s+=EK.board({p:"e50",x:238,y:222,w:452,h:92});
  s+=EK.resistor({p:"e50",x:464,y:268,w:120,
    label:st.stage==="sens"?"Source resistor":st.stage==="shunt"?"Shunt Rs":"Multiplier Rm"});
  s+=EK.cable({x1:150,y1:330,x2:380,y2:268,sag:12,col:"#a34a38"});
  s+=EK.psu({p:"e50",x:28,y:196,w:152,h:92,on:st.on,label:"DC SOURCE"});
  s+=EK.knob({p:"e50",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:-135+270*(st.Iset-10)/50,label:"DRAG: SOURCE CURRENT",labelW:190});
  s+=EK.capturePad({p:"e50",x:250,y:340,w:140,h:50,
    label:"1 SENSITIVITY",on:st.stage==="sens"});
  s+=EK.capturePad({p:"e50",x:402,y:340,w:140,h:50,
    label:"2 SHUNT 1 A",on:st.stage==="shunt"});
  s+=EK.capturePad({p:"e50",x:554,y:340,w:140,h:50,
    label:"3 MULTIPLIER 10 V",on:st.stage==="mult"});
  s+=EK.plate({p:"e50",x:354,y:402,w:220,
    text:st.stage==="sens"?"TYPE THE DEFLECTION IN DIVISIONS"
      :"SET THE DIAL · TYPE TEST DEFLECTION"});
  s+=EK.pads({p:"e50",minus:{x:36,y:406,w:52,h:44},plus:{x:128,y:406,w:52,h:44}});
  s+=EK.plate({p:"e50",x:28,y:456,w:160,text:"CURRENT STEP 10 µA"});
  return s;
}
function setI(b,v,api){
  var nv=Math.max(10,Math.min(60,Math.round(v/10)*10));
  if(nv===b.Iset)return;b.Iset=nv;api.paintAll();
}
var spec={
 n:50,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.stage="sens";b.Iset=10;b.on=false;
   b.shunt=0.01;b.mult=100000;},
 onSwitch:function(b){b.stage="sens";b.Iset=10;b.on=false;
   b.shunt=0.01;b.mult=100000;},
 sceneAria:function(){return T("مساحة عمل الجلفانومتر: درّج تيارات معلومة واقرأ انحراف الإبرة على التدريج واكتبه بنفسك، ثم اضبط المجزئ والمضاعف واختبر التحويلين",
  "The galvanometer workspace: step known currents, read the needle deflection on the scale and type it yourself, then set the shunt and multiplier and test both conversions");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Stage","Setting","Deflection (div)","Status",""],
 tableIntroEn:function(){return ", your typed deflections. Stage 1 needs at least six currents spanning at least 40 µA; stages 2 and 3 one test row each.";},
 graphIntroEn:function(){return " : current against deflection with the best-fit line";},
 graph:{prefix:"e50G",xAr:"الانحراف (قسم)",xEn:"Deflection (div)",
   yAr:"التيار I (µA)",yEn:"Current I (µA)",
   xMin:0,xMax:55,yMin:0,yMax:110,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){
   var set=r.kind==="sens"?r.Iset+" µA":r.kind==="shunt"
     ?"Rs "+r.shunt.toFixed(4)+" Ω · test 0.80 A"
     :"Rm "+(r.mult/1000).toFixed(1)+" kΩ · test 8.0 V";
   return[i+1,r.kind==="sens"?"Sensitivity":r.kind==="shunt"?"Shunt":"Multiplier",
     set,r.defl.toFixed(1)];},
 causeText:function(c){
   if(c==="repeat")return "repeated current, already counted";
   return "excluded";},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ستة تيارات حساسية على الأقل بمدى 40 µA على الأقل وصف اختبار للمجزئ وصف للمضاعف: حساسية "+g.sens+" من 6، مجزئ "+g.shunt+" من 1، مضاعف "+g.mult+" من 1.",
     "The extraction opens after at least six sensitivity currents spanning at least 50 uA plus one shunt test row and one multiplier test row: sensitivity "+g.sens+" of 6, shunt "+g.shunt+" of 1, multiplier "+g.mult+" of 1.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("تيارات الحساسية ","Sensitivity currents ")+g.sens+"/6",g.sens>=6],
   [T("مدى التيار ","Current span ")+g.span+" µA / 40 µA",g.span>=50],
   [T("اختبار المجزئ ","Shunt test ")+g.shunt+"/1",g.shunt>=1],
   [T("اختبار المضاعف ","Multiplier test ")+g.mult+"/1",g.mult>=1],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("حساسية ","sensitivity ")+ex.gates.sens+"/6";},
 recLabel:function(b,sm,st){
   return st.stage==="sens"?"Record deflection":"Record test deflection";},
 readout:function(b,sm,st){return st.stage==="sens"
   ?"Source "+st.Iset+" µA":st.stage==="shunt"
   ?"Shunt "+st.shunt.toFixed(4)+" Ω · test 0.80 A"
   :"Multiplier "+(st.mult/1000).toFixed(1)+" kΩ · test 8.0 V";},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: الحساسية والتحويلان كاملة والميل جاهز.","Step: the sensitivity and both conversions are complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء.","Open Graph and extraction and press Finish.");}
   else if(!st.on){step=T("الخطوة: المصدر مطفأ والإبرة عند الصفر.","Step: the source is off and the needle stands at zero.");
     next=T("شغّله من القائمة ثم درّج التيار بالبكرة.","Switch it on from the menu, then step the current with the knob.");}
   else if(st.stage==="sens"){step=T("الخطوة: تيار المصدر "+st.Iset+" µA والإبرة تستجيب.","Step: the source current is "+st.Iset+" uA and the needle responds.");
     next=T("اقرأ الانحراف بالأقسام وسجّل واكتبه بنفسك، من 10 إلى 60 µA.","Read the deflection in divisions, record and type it yourself, from 10 to 60 uA.");}
   else{step=T("الخطوة: اختبار التحويل عند القيمة المعلنة.","Step: the conversion test at the stated test value.");
     next=T("اضبط القرص من k المقاسة في جدولك، ثم اقرأ الانحراف وسجّل واكتبه بنفسك.","Set the dial from your measured k in the table, then read the deflection, record and type it yourself.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · حساسية "," rows · sensitivity ")+ex.gates.sens+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل المصدر ودرّج التيار من 10 إلى 60 µA كاتبًا انحراف الإبرة بنفسك، ثم حوّل الجلفانومتر بمجزئ ومضاعف واختبرهما.",
   "Switch the source on and step the current from 10 to 60 uA typing the needle deflection yourself, then convert the galvanometer with a shunt and a multiplier and test them.");},
 keypad:function(b,sm,st){
   if(!st.on)return null;
   return[{title:"Needle deflection",unit:"div",min:0,max:50,
     hint:T("اقرأ إبرة الجلفانومتر على تدريج 0-50 قسمًا لأقرب 0.5 قسم واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the galvanometer needle on the 0-50 division scale to the nearest 0.5 div and type it yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: المصدر مطفأ فلا انحراف يُقاس. شغّله أولًا.","Recording refused now: the source is off, so there is no deflection to measure. Switch it on first.")};
   var defl=vals?vals[0]:st.dDefl;
   if(st.stage==="sens"){
     var cause=null;
     if(sm.rows.some(function(r){return r.counted&&r.kind==="sens"&&r.Iset===st.Iset;}))cause="repeat";
     return{row:{kind:"sens",Iset:st.Iset,defl:defl,
       counted:!cause,cause:cause}};
   }
   if(st.stage==="shunt")
     return{row:{kind:"shunt",shunt:st.shunt,defl:defl,
       counted:true,cause:null}};
   return{row:{kind:"mult",mult:st.mult,defl:defl,
     counted:true,cause:null}};
 },
 countedText:function(row,ex){
   return T("سجّلت انحرافك المكتوب "+row.defl.toFixed(1)+" قسمًا. حساسية "+ex.gates.sens+" من 6.",
     "You recorded your typed deflection of "+row.defl.toFixed(1)+" divisions. Sensitivity "+ex.gates.sens+" of 6.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد: هذا التيار محسوب في الحساسية من قبل. المطلوب: تيار آخر.",
     "You recorded the row but it is excluded: this current is already counted in the sensitivity. Required: another current.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var shunts=[0.0025,0.005,0.0063,0.008,0.01,0.0125,0.016,0.02];
   var mults=[40000,60000,80000,100000,125000,160000,200000];
   return[
    {title:"Stage",options:[
       {label:"1 Sensitivity",on:st.stage==="sens",sub:ex.gates.sens+"/6"},
       {label:"2 Shunt for 1 A",on:st.stage==="shunt",sub:ex.gates.shunt+"/1"},
       {label:"3 Multiplier for 10 V",on:st.stage==="mult",sub:ex.gates.mult+"/1"}],
     pick:function(i){b.stage=["sens","shunt","mult"][i];
       api.paintAll();api.snd("tap");}},
    {title:"Source current",options:[10,20,30,40,50,60].map(function(v){
       return{label:v+" µA",on:st.Iset===v,sub:st.Iset===v?"Setting now":""};})
       .concat([{label:st.on?"Source ON":"Source OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===6){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       setI(b,[10,20,30,40,50,60][i],api);api.snd("tap");}},
    {title:"Shunt dial (Ω)",options:shunts.map(function(v){
       return{label:v.toFixed(4)+" Ω",on:st.shunt===v,sub:st.shunt===v?"Dial now":""};}),
     pick:function(i){b.shunt=shunts[i];api.paintAll();api.snd("tap");}},
    {title:"Multiplier dial",options:mults.map(function(v){
       return{label:(v/1000)+" kΩ",on:st.mult===v,sub:st.mult===v?"Dial now":""};}),
     pick:function(i){b.mult=mults[i];api.paintAll();api.snd("tap");}},
    {title:"Galvanometer in use",lines:[sm.nameEn+" · coil 100 Ω stated"]}];
 },
 dragStart:function(b,sm,st,p){
   return Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16;},
 dragMove:function(b,sm,st,p,api){
   var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
   ang=Math.max(-135,Math.min(135,ang));
   setI(b,10+(ang+135)/270*50,api);},
 tap:function(b,sm,st,p,api){
   var pads=[[250,"sens"],[402,"shunt"],[554,"mult"]];
   for(var i=0;i<pads.length;i++){
     if(p.x>=pads[i][0]&&p.x<=pads[i][0]+140&&p.y>=340&&p.y<=390){
       b.stage=pads[i][1];api.paintAll();api.snd("tap");return;}}
   if(p.x>=36&&p.x<=88&&p.y>=406&&p.y<=450){setI(b,b.Iset-10,api);return;}
   if(p.x>=128&&p.x<=180&&p.y>=406&&p.y<=450){setI(b,b.Iset+10,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setI(b,b.Iset+10,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setI(b,b.Iset-10,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){
   var o={sens:0,shunt:1,mult:2};
   return o[a.kind]-o[b.kind]||(a.Iset||0)-(b.Iset||0);});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.kind,r.Iset||"",r.defl];});},
 reportCols:{kind:["المرحلة","Stage"],Iset:["التيار (µA)","Current (uA)"],
   defl:["الانحراف (قسم)","Deflection (div)"]},
 meta:function(sm,ex){return{galv:sm.key,sens:ex.gates.sens,
   kExt:+ex.k.toFixed(3)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
