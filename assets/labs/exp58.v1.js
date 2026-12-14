/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 58 (nanoparticle
   sizing by dynamic light scattering, modern physics retrofit,
   2026-12-12). Three suspensions with hidden particle radii
   50, 100 and 200 nm, stated laser 532 nm, refractive index
   1.33, temperature 298 K and viscosity 0.89 mPa s. The
   student switches the laser on, drags the detector arm by
   hand to a scattering angle, reads the correlation decay
   rate on the correlator display and types it on the custom
   keypad; wrong-but-plausible typed values are recorded as
   typed, impossible values outside the display range are
   rejected by name. The displayed rate carries seeded scatter
   at instrument granularity. Aim: at least six counted angles
   spanning at least 60 degrees; the slope of decay rate
   against q squared is the diffusion coefficient and gives
   the particle radius by Stokes-Einstein, compared with the
   accepted value at extraction. Samples in the hamburger
   menu only. Workspace labels English in both modes. Grading
   out of 100 by deviation bands.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT,MK=window.ORB_MODERN_KIT;
var SAMPLES=[
 {key:"a",r:50,nameAr:"معلق أ",nameEn:"Suspension A"},
 {key:"b",r:100,nameAr:"معلق ب",nameEn:"Suspension B"},
 {key:"c",r:200,nameAr:"معلق ج",nameEn:"Suspension C"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function diffusion(sm){ /* m^2/s */
  return 1.380649e-23*298/(6*Math.PI*0.89e-3*sm.r*1e-9);
}
function qOf(theta){ /* per metre */
  return 4*Math.PI*1.33*Math.sin(theta/2*Math.PI/180)/532e-9;
}
function state(b,sm){
  var th=b.theta==null?90:b.theta,on=!!b.on;
  var q=qOf(th),gamma=diffusion(sm)*q*q;
  var dG=Math.round(gamma*Math.exp(sc("58g|"+sm.key+"|"+th,0.012))/5)*5;
  return{theta:th,on:on,q:q,gamma:gamma,dG:on?dG:0};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.q2,y:r.gamma};})
    .sort(function(a,b){return a.x-b.x;});
  var span=counted.length?Math.max.apply(null,counted.map(function(r){return r.theta;}))
    -Math.min.apply(null,counted.map(function(r){return r.theta;})):0;
  var gates={rows:counted.length,span:span};
  if(counted.length<6||span<60)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  counted.forEach(function(r){sxy+=r.q2*r.gamma;sxx+=r.q2*r.q2;});
  var slope=sxy/sxx; /* gamma per (10^14 /m^2) */
  var D=slope*1e-14;
  var r=1.380649e-23*298/(6*Math.PI*0.89e-3*D)*1e9;
  var err=Math.abs(r-sm.r)/sm.r*100;
  var xrows=[
   ["ميل خط معدل الاضمحلال ضد مربع متجه التشتت","Slope of the decay-rate against q-squared line",
    "slope = "+slope.toFixed(1)+" /s per 10^14 /m^2, D = "+D.toExponential(2)+" m^2/s"],
   ["التعويض: نصف قطر الجسيم من ستوكس-أينشتاين","Substituting: the particle radius from Stokes-Einstein",
    "r = "+r.toFixed(1)+" nm (accepted "+sm.r+" nm, deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},r:r,err:err,xrows:xrows,
    result:{sym:"r",value:+r.toFixed(1),unit:"nm",accepted:sm.r,errPct:err},
    explainAr:"شغّلت الليزر وحرّكت ذراع الكاشف بيدك حول الكوفيت وقرأت معدل اضمحلال الارتباط على شاشة المترابط وكتبته بنفسك عند ست زوايا على الأقل، فرسمت المعدل ضد مربع متجه التشتت وخرج ميل خطك بمعامل الانتشار ومنه نصف قطر الجسيم "+r.toFixed(1)+" nm ضد المقبول "+sm.r+" nm. الدرس: حركة براون للجسيمات النانوية ترجف الضوء المشتت بسرعة تكشف حجمها.",
    explainEn:"You switched the laser on, moved the detector arm by hand around the cuvette, read the correlation decay rate on the correlator display and typed it yourself at at least six angles, plotted the rate against q squared, and your line's slope gave the diffusion coefficient and from it the particle radius "+r.toFixed(1)+" nm against the accepted "+sm.r+" nm. The lesson: the Brownian motion of nanoparticles makes the scattered light flicker at a rate that reveals their size."};
}
function scene(b,sm,st){
  var s=EK.room("m58");
  s+=EK.counter({p:"m58",x:30,y:16,w:196,h:92,
    value:st.theta.toFixed(0)+" deg",label:"SCATTERING ANGLE",
    sub:"Goniometer scale"});
  s+=EK.counter({p:"m58",x:252,y:16,w:196,h:92,
    value:st.on?st.dG.toFixed(0)+" /s":"—",label:"DECAY RATE",
    sub:"Correlator display"});
  s+=EK.counter({p:"m58",x:472,y:16,w:196,h:92,
    value:"532 nm",label:"LASER",sub:sm.nameEn+" · r = ?"});
  s+=EK.lampHead({p:"m58",x:96,y:300,on:st.on,shutter:!st.on});
  s+=EK.plate({p:"m58",x:36,y:372,w:140,text:"LASER 532 nm"});
  s+=MK.cuvette({p:"m58",x:330,y:230,w:84,h:150,on:st.on,
    label:"NANOPARTICLE CUVETTE"});
  s+=MK.arcScale({p:"m58",cx:372,cy:305,r:185,from:0,to:160,step:10});
  s+=MK.detectorArm({p:"m58",cx:372,cy:305,r:172,angle:st.theta,
    on:st.on,label:"DETECTOR · DRAG"});
  s+=EK.capturePad({p:"m58",x:586,y:420,w:112,h:46,
    label:st.on?"LASER: ON":"LASER: OFF",on:st.on});
  s+=EK.pads({p:"m58",minus:{x:36,y:420,w:52,h:42},plus:{x:100,y:420,w:52,h:42}});
  s+=EK.plate({p:"m58",x:26,y:468,w:136,text:"FINE STEP 5 deg"});
  return s;
}
function setTh(b,v,api){
  var nv=Math.max(20,Math.min(160,Math.round(v/5)*5));
  if(nv===b.theta)return;b.theta=nv;api.paintAll();
}
var spec={
 n:58,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.theta=90;b.on=false;},
 onSwitch:function(b){b.theta=90;b.on=false;},
 sceneAria:function(){return T("مساحة عمل قياس الجسيمات النانوية: حرّك ذراع الكاشف حول الكوفيت، واقرأ معدل الاضمحلال على شاشة المترابط واكتبه بنفسك عند التسجيل",
  "The nanoparticle sizing workspace: move the detector arm around the cuvette, read the decay rate on the correlator display and type it yourself when recording");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Angle theta (deg)","q² (10^14 /m²)","Decay rate (1/s)","Status",""],
 tableIntroEn:function(){return ", your typed correlator decay rates. At least six counted angles spanning at least 60 degrees are required; the slope of rate against q² gives the particle radius.";},
 graphIntroEn:function(){return " : decay rate against q squared with the best-fit line through the origin";},
 graph:{prefix:"m58G",xAr:"q² (10^14 /m²)",xEn:"q² (10^14 /m²)",
   yAr:"Decay rate (1/s)",yEn:"Decay rate (1/s)",
   xMin:0,xMax:10,yMin:0,yMax:5200,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){return[i+1,r.theta.toFixed(0),r.q2.toFixed(2),
   r.gamma.toFixed(0)];},
 causeText:function(c){
   if(c==="repeat")return "repeated angle, already counted";
   return "excluded";},
 gateText:function(sm,ex){
   return T("الاستخراج يفتح بعد ست زوايا محسوبة على الأقل تمتد 60 درجة على الأقل: زواياك المحسوبة الآن "+ex.gates.rows+" من 6 بمدى "+Math.round(ex.gates.span)+" درجة.",
     "The extraction opens after at least six counted angles spanning at least 60 degrees: your counted angles now are "+ex.gates.rows+" of 6 spanning "+Math.round(ex.gates.span)+" degrees.");},
 gatesList:function(ex){return[
   [T("زوايا محسوبة ","Counted angles ")+ex.gates.rows+"/6",ex.gates.rows>=6],
   [T("مدى الزاوية 60 درجة على الأقل","Angle span at least 60 degrees"),ex.gates.span>=60],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("زوايا ","angles ")+ex.gates.rows+"/6";},
 recLabel:function(){return "Record decay rate";},
 readout:function(b,sm,st){return "theta = "+st.theta.toFixed(0)
   +" deg · "+(st.on?"LASER ON":"LASER OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: خط معدل الاضمحلال كامل والميل جاهز.","Step: the decay-rate line is complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء، أو سجّل زوايا أخرى لتقوية الميل.","Open Graph and extraction and press Finish, or record more angles to strengthen the slope.");}
   else if(!st.on){step=T("الخطوة: الليزر مطفأ ولا ضوء مشتت.","Step: the laser is off and there is no scattered light.");
     next=T("المس وسادة الليزر لتشغيله، ثم حرّك ذراع الكاشف لزاوية تشتت.","Tap the laser pad to switch it on, then move the detector arm to a scattering angle.");}
   else{step=T("الخطوة: الضوء المشتت يرجف بحركة براون والمترابط يقرأ معدله.","Step: the scattered light flickers with Brownian motion and the correlator reads its rate.");
     next=T("اقرأ معدل الاضمحلال على الشاشة وسجّل واكتبه كما تراه، ثم غيّر الزاوية.","Read the decay rate on the display, record and type it as you see it, then change the angle.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل الليزر، وحرّك ذراع الكاشف بيدك لزوايا متباعدة، واقرأ معدل الاضمحلال على شاشة المترابط واكتبه بنفسك عند كل زاوية.",
   "Switch the laser on, move the detector arm by hand to well-spaced angles, read the decay rate on the correlator display and type it yourself at every angle.");},
 keypad:function(b,sm,st){
   if(!st.on)return null;
   return[{title:"Decay rate",unit:"/s",min:5,max:6000,
     hint:T("اقرأ معدل الاضمحلال على شاشة المترابط لأقرب 5 /s واكتبه بنفسك؛ يتسجل كما كتبته.","Read the decay rate on the correlator display to the nearest 5 /s and type it yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: الليزر مطفأ فلا تشتت يُقاس. شغّل وسادة الليزر أولًا.","Recording refused now: the laser is off, so there is no scattering to measure. Switch the laser pad on first.")};
   var gamma=vals?vals[0]:st.dG,cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.theta===st.theta;}))cause="repeat";
   return{row:{theta:st.theta,q2:st.q*st.q/1e14,gamma:gamma,
     counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت معدل الاضمحلال كما كتبته: "+row.gamma.toFixed(0)+" /s عند زاوية "+row.theta.toFixed(0)+" درجة، وهو محسوب في الميل. زوايا محسوبة "+ex.gates.rows+" من 6.",
     "You recorded your typed decay rate: "+row.gamma.toFixed(0)+" /s at "+row.theta.toFixed(0)+" degrees, counted in the slope. Counted angles "+ex.gates.rows+" of 6.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد من الميل: هذه الزاوية محسوبة في جدولك من قبل. المطلوب: زاوية تشتت أخرى.",
     "You recorded the row but it is excluded from the slope: this angle is already counted in your table. Required: another scattering angle.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var steps=[30,55,80,105,130,155];
   return[
    {title:"Scattering angle",options:steps.map(function(v){
       return{label:v+" deg",on:st.theta===v,
         sub:st.theta===v?"Arm now":""};}).concat([
       {label:st.on?"Laser ON":"Laser OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===steps.length){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       setTh(b,steps[i],api);api.snd("tap");}},
    {title:"Sample in use",lines:[sm.nameEn,
      "Counted angles "+ex.gates.rows+"/6",
      "T = 298 K · eta = 0.89 mPa s"]}];
 },
 dragStart:function(b,sm,st,p){
   if(Math.hypot(p.x-372,p.y-305)<=205){b._drag="arm";return true;}
   return false;},
 dragMove:function(b,sm,st,p,api){
   if(b._drag==="arm"){
     var ang=Math.atan2(p.x-372,-(p.y-305))*180/Math.PI;
     setTh(b,ang,api);
   }},
 tap:function(b,sm,st,p,api){
   if(p.x>=586&&p.x<=698&&p.y>=420&&p.y<=466){
     b.on=!b.on;api.paintAll();api.snd("tap");return;}
   if(p.x>=36&&p.x<=88&&p.y>=420&&p.y<=462){setTh(b,(b.theta||90)-5,api);return;}
   if(p.x>=100&&p.x<=152&&p.y>=420&&p.y<=462){setTh(b,(b.theta||90)+5,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setTh(b,(b.theta||90)+5,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setTh(b,(b.theta||90)-5,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.theta-b.theta;});},
 reportRows:function(rows){return rows.map(function(r){return[r.theta,r.gamma];});},
 reportCols:{theta:["الزاوية (درجة)","Angle (degrees)"],
   gamma:["معدل الاضمحلال (1/s)","Decay rate (1/s)"]},
 meta:function(sm,ex){return{sample:sm.key,counted:ex.gates.rows,
   rExt:+ex.r.toFixed(1)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
