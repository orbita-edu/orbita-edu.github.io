/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 18 (electric field
   lines as equipotential mapping, electricity retrofit with a
   slope-extraction redesign, 2026-12-12). A conductive sheet
   with a centimetre grid carries two parallel plate electrodes
   fed by a stated supply; the plate separation is stated per
   configuration. The student drags the probe by hand over the
   sheet, reads the point potential on the analogue voltmeter
   (0-15 V, 0.1 V least count) and types it on the custom
   keypad at at least eight positions spread over the
   separation, including points near both plates. A
   wrong-but-plausible typed potential is recorded as typed;
   only impossible values outside the meter range are rejected.
   The needle carries seeded scatter at granularity. V against
   position x is a straight line whose slope is -E, so the
   uniform field between the plates comes from the slope and is
   compared with Vs/d; points at the same x but different y
   share one potential, the equipotential lines themselves.
   Three configurations in the hamburger sample list.
   Workspace labels English; grading out of 100 by deviation.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var SAMPLES=[
 {key:"a",Vs:12,d:10,nameAr:"التشكيلة أ",nameEn:"Configuration A"},
 {key:"b",Vs:9,d:6,nameAr:"التشكيلة ب",nameEn:"Configuration B"},
 {key:"c",Vs:10,d:8,nameAr:"التشكيلة ج",nameEn:"Configuration C"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function state(b,sm){
  var x=b.x==null?sm.d/2:b.x,y=b.y==null?0.5:b.y,on=!!b.on;
  var V=on?sm.Vs*(1-x/sm.d):0;
  var dV=Math.max(0,Math.round((V+sc("18v|"+sm.key+"|"+x.toFixed(1),0.05))/0.1)*0.1);
  return{x:x,y:y,on:on,V:V,dV:on?dV:0};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.x,y:r.V};})
    .sort(function(a,b){return a.x-b.x;});
  var nearL=counted.some(function(r){return r.x<=0.15*sm.d;});
  var nearR=counted.some(function(r){return r.x>=0.85*sm.d;});
  var gates={rows:counted.length,nearL:nearL,nearR:nearR};
  if(counted.length<8||!nearL||!nearR)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var n=pts.length,sx=0,sy=0,sxx=0,sxy=0;
  pts.forEach(function(p){sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y;});
  var d=n*sxx-sx*sx,slope=(n*sxy-sx*sy)/d,inter=(sy-slope*sx)/n;
  var E=-slope*100,trueE=sm.Vs/(sm.d/100);
  var err=Math.abs(E-trueE)/trueE*100;
  var xrows=[
   ["ميل خط V ضد x","Slope of the V against x line",
    "slope = "+slope.toFixed(3)+" V/cm"],
   ["التعويض: شدة المجال من سالب الميل","Substituting: the field strength from the negative slope",
    "E = -slope = "+E.toFixed(1)+" V/m (accepted Vs/d = "+trueE.toFixed(1)+" V/m, deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:inter},E:E,err:err,xrows:xrows,
    result:{sym:"E",value:+E.toFixed(1),unit:"V/m",
      accepted:+trueE.toFixed(1),errPct:err},
    explainAr:"حرّكت المجس بيدك على الورقة الموصلة بين اللوحين وكتبت جهد كل نقطة بنفسك عند ثمانية مواضع على الأقل، فاستقام رسم V ضد x وخرجت شدة المجال من سالب ميله E = "+E.toFixed(1)+" V/m مقابل Vs/d = "+trueE.toFixed(1)+" V/m. الدرس: بين لوحين متوازيين المجال منتظم، وخطوط تساوي الجهد مستقيمات موازية للوحين، والميل نفسه هو المجال.",
    explainEn:"You moved the probe by hand over the conductive sheet between the plates and typed each point's potential yourself at at least eight positions. The V against x plot straightened and the field strength came from the negative slope as E = "+E.toFixed(1)+" V/m against Vs/d = "+trueE.toFixed(1)+" V/m. The lesson: between parallel plates the field is uniform, the equipotentials are straight lines parallel to the plates, and the slope itself is the field."};
}
var SHEET={x:238,y:196,w:452,h:220};
function scene(b,sm,st){
  var s=EK.room("e18");
  s+=EK.meterAnalog({p:"e18",x:250,y:18,w:200,h:152,value:st.dV,max:15,
    label:"VOLTMETER",sub:"Probe potential · 0-15 V",
    fmt:function(v){return v.toFixed(0);}});
  s+=EK.counter({p:"e18",x:478,y:18,w:200,h:96,
    value:st.x.toFixed(1)+" cm",label:"PROBE POSITION x",
    sub:"From the + plate · d = "+sm.d+" cm"});
  s+=EK.counter({p:"e18",x:36,y:18,w:186,h:96,value:sm.Vs.toFixed(0)+" V",
    label:"PLATE SUPPLY Vs",sub:"Separation d = "+sm.d+" cm stated"});
  var marks=sm.rows.filter(function(r){return r.counted;})
    .map(function(r){return[0.06+0.88*r.x/sm.d,r.y];});
  s+=EK.sheet({p:"e18",x:SHEET.x,y:SHEET.y,w:SHEET.w,h:SHEET.h,
    fx:0.06+0.88*st.x/sm.d,fy:st.y,marks:marks});
  s+=EK.plate({p:"e18",x:364,y:426,w:220,text:"DRAG THE PROBE ON THE SHEET"});
  s+=EK.psu({p:"e18",x:28,y:196,w:152,h:92,on:st.on,label:"DC SUPPLY"});
  s+=EK.capturePad({p:"e18",x:36,y:312,w:152,h:50,
    label:st.on?"SUPPLY: ON":"SUPPLY: OFF",on:st.on});
  s+=EK.pads({p:"e18",minus:{x:250,y:456,w:52,h:40},plus:{x:626,y:456,w:52,h:40}});
  s+=EK.plate({p:"e18",x:364,y:464,w:200,text:"x STEP 0.5 cm"});
  return s;
}
function setX(b,sm,v,api){
  var nv=Math.max(0,Math.min(sm.d,Math.round(v*2)/2));
  if(nv===b.x)return;b.x=nv;api.paintAll();
}
var spec={
 n:18,samples:SAMPLES,enLabels:true,
 initBench:function(b,sm){b.x=5;b.y=0.5;b.on=false;},
 onSwitch:function(b,sm){b.x=sm.d/2;b.y=0.5;b.on=false;},
 sceneAria:function(){return T("مساحة عمل المجال الكهربائي: اسحب المجس بيدك على الورقة الموصلة بين اللوحين، واقرأ جهد النقطة على الفولتميتر التناظري واكتبه بنفسك عند مواضع موزعة على البعد بين اللوحين",
  "The electric field workspace: drag the probe by hand over the conductive sheet between the plates, read the point potential on the analogue voltmeter and type it yourself at positions spread over the separation");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Position x (cm)","Potential V (V)","Status",""],
 tableIntroEn:function(sm){return ", your typed probe potentials. At least eight counted positions including one near each plate (d = "+sm.d+" cm).";},
 graphIntroEn:function(){return " : potential against position with the best-fit line";},
 graph:{prefix:"e18G",xAr:"الموضع x (cm)",xEn:"Position x (cm)",
   yAr:"الجهد V (V)",yEn:"Potential V (V)",xMin:0,xMax:10,yMin:0,yMax:13,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){return[i+1,r.x.toFixed(1),r.V.toFixed(1)];},
 causeText:function(c){
   if(c==="repeat")return "repeated position, already counted";
   return "excluded";},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ثمانية مواضع محسوبة على الأقل منها موضع قرب كل لوح: مواضعك الآن "+g.rows+" من 8.",
     "The extraction opens after at least eight counted positions including one near each plate: your positions now are "+g.rows+" of 8.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("مواضع محسوبة ","Counted positions ")+g.rows+"/8",g.rows>=8],
   [T("موضع قرب اللوح الموجب","Position near the + plate"),g.nearL],
   [T("موضع قرب اللوح السالب","Position near the − plate"),g.nearR],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("مواضع ","positions ")+ex.gates.rows+"/8";},
 recLabel:function(){return "Record potential";},
 readout:function(b,sm,st){return "x = "+st.x.toFixed(1)+" cm · Vs = "
   +sm.Vs+" V · "+(st.on?"ON":"OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: مواضعك كاملة والميل جاهز.","Step: your positions are complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء.","Open Graph and extraction and press Finish.");}
   else if(!st.on){step=T("الخطوة: مصدر اللوحين مطفأ.","Step: the plate supply is off.");
     next=T("شغّله من وسادته ثم حرّك المجس على الورقة.","Switch it on from its pad, then move the probe over the sheet.");}
   else{step=T("الخطوة: المجس عند x = "+st.x.toFixed(1)+" cm من اللوح الموجب.","Step: the probe stands at x = "+st.x.toFixed(1)+" cm from the positive plate.");
     next=T("اقرأ الفولتميتر وسجّل واكتب الجهد بنفسك، وجرّب نفس x عند ارتفاع آخر لترى تساوي الجهد.","Read the voltmeter, record and type the potential yourself, and try the same x at another height to see the equipotential.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/8.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل مصدر اللوحين واسحب المجس على الورقة من اللوح الموجب إلى السالب، كاتبًا جهد كل موضع بنفسك.",
   "Switch the plate supply on and drag the probe over the sheet from the positive plate to the negative, typing each position's potential yourself.");},
 keypad:function(b,sm,st){
   if(!st.on)return null;
   return[{title:"Probe potential",unit:"V",min:0,max:15,
     hint:T("اقرأ إبرة الفولتميتر لأقرب 0.1 V واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the voltmeter needle to the nearest 0.1 V and type it yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: مصدر اللوحين مطفأ فلا مجال يُقاس. شغّله أولًا.","Recording refused now: the plate supply is off, so there is no field to measure. Switch it on first.")};
   var V=vals?vals[0]:st.dV,cause=null;
   if(sm.rows.some(function(r){return r.counted&&Math.abs(r.x-st.x)<0.26;}))cause="repeat";
   return{row:{x:st.x,y:st.y,V:V,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت جهدك المكتوب "+row.V.toFixed(1)+" V عند x = "+row.x.toFixed(1)+" cm. مواضع محسوبة "+ex.gates.rows+" من 8.",
     "You recorded your typed potential "+row.V.toFixed(1)+" V at x = "+row.x.toFixed(1)+" cm. Counted positions "+ex.gates.rows+" of 8.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد: هذا الموضع محسوب من قبل. المطلوب: موضع آخر على الورقة.",
     "You recorded the row but it is excluded: this position is already counted. Required: another position on the sheet.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var steps=[];for(var v=0;v<=sm.d;v+=sm.d/5)steps.push(+v.toFixed(1));
   return[
    {title:"Probe position x",options:steps.map(function(v){
       return{label:v.toFixed(1)+" cm",on:Math.abs(st.x-v)<0.01,
         sub:Math.abs(st.x-v)<0.01?"Probe now":""};})
       .concat([{label:st.on?"Supply ON":"Supply OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===steps.length){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       setX(b,sm,steps[i],api);api.snd("tap");}},
    {title:"Configuration in use",lines:[sm.nameEn+" · Vs "+sm.Vs
      +" V · d "+sm.d+" cm","Counted positions "+ex.gates.rows+"/8"]}];
 },
 dragStart:function(b,sm,st,p){
   return p.x>=SHEET.x&&p.x<=SHEET.x+SHEET.w&&p.y>=SHEET.y&&p.y<=SHEET.y+SHEET.h;},
 dragMove:function(b,sm,st,p,api){
   var fx=(p.x-SHEET.x)/SHEET.w;
   b.y=Math.max(0.08,Math.min(0.92,(p.y-SHEET.y)/SHEET.h));
   setX(b,sm,(fx-0.06)/0.88*sm.d,api);api.paintAll();},
 tap:function(b,sm,st,p,api){
   if(p.x>=36&&p.x<=188&&p.y>=312&&p.y<=362){
     b.on=!b.on;api.paintAll();api.snd("tap");return;}
   if(p.x>=250&&p.x<=302&&p.y>=456&&p.y<=496){setX(b,sm,b.x-0.5,api);return;}
   if(p.x>=626&&p.x<=678&&p.y>=456&&p.y<=496){setX(b,sm,b.x+0.5,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"){setX(b,sm,b.x+0.5,api);return true;}
   if(e.key==="ArrowLeft"){setX(b,sm,b.x-0.5,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.x-b.x;});},
 reportRows:function(rows){return rows.map(function(r){return[r.x,r.V];});},
 reportCols:{x:["الموضع x (cm)","Position x (cm)"],
   V:["الجهد V (V)","Potential V (V)"]},
 meta:function(sm,ex){return{config:sm.key,counted:ex.gates.rows,
   Eext:+ex.E.toFixed(1)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
