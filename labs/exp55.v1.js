/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 55 (the Compton
   effect, modern physics retrofit, 2026-12-12). Three X-ray
   sources with stated incident wavelengths 0.056, 0.071 and
   0.089 nm scattering from a graphite target. The student
   switches the source on, drags the detector arm by hand to
   a scattering angle on the printed degree scale, reads the
   scattered wavelength on the crystal analyser display and
   types it on the custom keypad; wrong-but-plausible typed
   values are recorded as typed, impossible values outside the
   display range are rejected by name. The displayed wavelength
   carries seeded scatter at instrument granularity. Aim: at
   least six counted angles spanning at least 1.2 in
   (1 - cos theta); the slope of wavelength shift against
   (1 - cos theta) is the Compton wavelength, compared with
   the accepted 2.43 pm at extraction. Samples in the
   hamburger menu only. Workspace labels English in both
   modes. Grading out of 100 by deviation bands.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT,MK=window.ORB_MODERN_KIT;
var LC=0.00243; /* nm */
var SAMPLES=[
 {key:"a",lam0:0.056,nameAr:"مصدر أ",nameEn:"Source A · 0.056 nm"},
 {key:"b",lam0:0.071,nameAr:"مصدر ب",nameEn:"Source B · 0.071 nm"},
 {key:"c",lam0:0.089,nameAr:"مصدر ج",nameEn:"Source C · 0.089 nm"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function state(b,sm){
  var th=b.theta==null?45:b.theta,on=!!b.on;
  var lam=sm.lam0+LC*(1-Math.cos(th*Math.PI/180));
  var dLam=Math.round((lam+sc("55l|"+sm.key+"|"+th,0.00005))/0.0001)*0.0001;
  return{theta:th,on:on,lam:lam,dLam:on?dLam:0,
    x:1-Math.cos(th*Math.PI/180)};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.x,y:(r.lam-sm.lam0)*1000};})
    .sort(function(a,b){return a.x-b.x;});
  var span=counted.length?Math.max.apply(null,counted.map(function(r){return r.x;}))
    -Math.min.apply(null,counted.map(function(r){return r.x;})):0;
  var high=counted.filter(function(r){return r.x>=0.8;}).length;
  var gates={rows:counted.length,span:span,high:high};
  if(counted.length<6||span<1.2||high<3)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  counted.forEach(function(r){sxy+=r.x*(r.lam-sm.lam0)*1000;sxx+=r.x*r.x;});
  var slope=sxy/sxx; /* pm */
  var err=Math.abs(slope-2.43)/2.43*100;
  var xrows=[
   ["ميل خط إزاحة الطول الموجي ضد (1 - cos theta)","Slope of the wavelength-shift against (1 - cos theta) line",
    "slope = "+slope.toFixed(3)+" pm"],
   ["التعويض: طول موجة كومبتون هو الميل نفسه","Substituting: the Compton wavelength is the slope itself",
    "lambda_C = "+slope.toFixed(3)+" pm (accepted 2.43 pm, deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},lc:slope,err:err,xrows:xrows,
    result:{sym:"lambda_C",value:+slope.toFixed(3),unit:"pm",accepted:2.43,errPct:err},
    explainAr:"شغّلت مصدر الأشعة السينية وحرّكت ذراع الكاشف بيدك حول هدف الجرافيت وقرأت الطول الموجي المشتت على شاشة المحلل البلوري وكتبته بنفسك عند ست زوايا على الأقل، فرسمت إزاحة الطول الموجي ضد (1 - cos theta) وخرج ميل خطك بطول موجة كومبتون "+slope.toFixed(3)+" pm ضد المقبول 2.43 pm. الدرس: الفوتون يصطدم بالإلكترون كجسيم ويخسر طاقة تظهر إزاحة في طوله الموجي.",
    explainEn:"You switched the X-ray source on, moved the detector arm by hand around the graphite target, read the scattered wavelength on the crystal analyser display and typed it yourself at at least six angles, plotted the wavelength shift against (1 - cos theta), and your line's slope gave the Compton wavelength "+slope.toFixed(3)+" pm against the accepted 2.43 pm. The lesson: the photon collides with the electron like a particle and loses energy that appears as a wavelength shift."};
}
function scene(b,sm,st){
  var s=EK.room("m55");
  s+=MK.xrayUnit({p:"m55",x:30,y:24,w:170,h:150,on:st.on,label:"X-RAY SOURCE"});
  s+=EK.counter({p:"m55",x:252,y:16,w:196,h:92,
    value:st.theta.toFixed(0)+" deg",label:"SCATTERING ANGLE",
    sub:"Printed degree scale"});
  s+=EK.counter({p:"m55",x:472,y:16,w:196,h:92,
    value:st.on?st.dLam.toFixed(4)+" nm":"—",label:"ANALYSER WAVELENGTH",
    sub:"Crystal analyser display"});
  s+=MK.arcScale({p:"m55",cx:360,cy:430,r:210,from:0,to:160,step:10});
  s+=MK.targetBlock({p:"m55",x:318,y:398,w:84,h:34,label:"GRAPHITE TARGET"});
  if(st.on)s+='<line x1="200" y1="99" x2="352" y2="408" stroke="#7dd3fc" stroke-width="2.4" opacity="0.55"/>';
  s+=MK.detectorArm({p:"m55",cx:360,cy:430,r:196,angle:st.theta,
    on:st.on,label:"DETECTOR · DRAG"});
  s+=EK.capturePad({p:"m55",x:586,y:330,w:112,h:46,
    label:st.on?"SOURCE: ON":"SOURCE: OFF",on:st.on});
  s+=EK.plate({p:"m55",x:586,y:384,w:112,text:"TAP TO SWITCH"});
  s+=EK.pads({p:"m55",minus:{x:36,y:330,w:52,h:42},plus:{x:100,y:330,w:52,h:42}});
  s+=EK.plate({p:"m55",x:26,y:380,w:136,text:"FINE STEP 5 deg"});
  return s;
}
function setTh(b,v,api){
  var nv=Math.max(15,Math.min(160,Math.round(v/5)*5));
  if(nv===b.theta)return;b.theta=nv;api.paintAll();
}
var spec={
 n:55,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.theta=45;b.on=false;},
 onSwitch:function(b){b.theta=45;b.on=false;},
 sceneAria:function(){return T("مساحة عمل تأثير كومبتون: حرّك ذراع الكاشف حول هدف الجرافيت، واقرأ الطول الموجي المشتت على شاشة المحلل واكتبه بنفسك عند التسجيل",
  "The Compton workspace: move the detector arm around the graphite target, read the scattered wavelength on the analyser display and type it yourself when recording");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Angle theta (deg)","1 - cos(theta)","Scattered lambda (nm)","Shift (pm)","Status",""],
 tableIntroEn:function(){return ", your typed analyser wavelengths. At least six counted angles spanning at least 1.2 in (1 - cos theta), with at least three of them at (1 - cos theta) of 0.8 or more, are required; the slope of the shift gives the Compton wavelength.";},
 graphIntroEn:function(){return " : wavelength shift against (1 - cos theta) with the best-fit line through the origin";},
 graph:{prefix:"m55G",xAr:"1 - cos(theta)",xEn:"1 - cos(theta)",
   yAr:"Wavelength shift (pm)",yEn:"Wavelength shift (pm)",
   xMin:0,xMax:2.1,yMin:0,yMax:5.2,
   xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);}},
 rowCells:function(r,i){return[i+1,r.theta.toFixed(0),r.x.toFixed(3),
   r.lam.toFixed(4),((r.lam-r.lam0)*1000).toFixed(2)];},
 causeText:function(c){
   if(c==="repeat")return "repeated angle, already counted";
   return "excluded";},
 gateText:function(sm,ex){
   return T("الاستخراج يفتح بعد ست زوايا محسوبة على الأقل تمتد 1.2 على الأقل في (1 - cos theta) وبينها ثلاث على الأقل عند (1 - cos theta) تساوي 0.8 أو أكثر: زواياك المحسوبة الآن "+ex.gates.rows+" من 6 بمدى "+ex.gates.span.toFixed(2)+".",
     "The extraction opens after at least six counted angles spanning at least 1.2 in (1 - cos theta), at least three of them at (1 - cos theta) of 0.8 or more: your counted angles now are "+ex.gates.rows+" of 6 spanning "+ex.gates.span.toFixed(2)+".");},
 gatesList:function(ex){return[
   [T("زوايا محسوبة ","Counted angles ")+ex.gates.rows+"/6",ex.gates.rows>=6],
   [T("مدى (1 - cos theta) لا يقل عن 1.2","(1 - cos theta) span at least 1.2"),ex.gates.span>=1.2],
   [T("ثلاث زوايا عند (1 - cos theta) ≥ 0.8: ","Three angles at (1 - cos theta) >= 0.8: ")+ex.gates.high+"/3",ex.gates.high>=3],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("زوايا ","angles ")+ex.gates.rows+"/6";},
 recLabel:function(){return "Record wavelength";},
 readout:function(b,sm,st){return "theta = "+st.theta.toFixed(0)
   +" deg · "+(st.on?"SOURCE ON":"SOURCE OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: خط إزاحة كومبتون كامل والميل جاهز.","Step: the Compton shift line is complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء، أو سجّل زوايا أخرى لتقوية الميل.","Open Graph and extraction and press Finish, or record more angles to strengthen the slope.");}
   else if(!st.on){step=T("الخطوة: مصدر الأشعة السينية مطفأ.","Step: the X-ray source is off.");
     next=T("المس وسادة المصدر لتشغيله، ثم حرّك ذراع الكاشف لزاوية تشتت.","Tap the source pad to switch it on, then move the detector arm to a scattering angle.");}
   else{step=T("الخطوة: الأشعة تتشتت عن الجرافيت والمحلل يقرأ طولها الموجي.","Step: the X-rays scatter from the graphite and the analyser reads their wavelength.");
     next=T("اقرأ الطول الموجي على شاشة المحلل وسجّل واكتبه كما تراه، ثم غيّر الزاوية.","Read the wavelength on the analyser display, record and type it as you see it, then change the angle.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل المصدر، وحرّك ذراع الكاشف بيدك لزوايا تشتت متباعدة، واقرأ الطول الموجي المشتت على شاشة المحلل واكتبه بنفسك عند كل زاوية.",
   "Switch the source on, move the detector arm by hand to well-spaced scattering angles, read the scattered wavelength on the analyser display and type it yourself at every angle.");},
 keypad:function(b,sm,st){
   if(!st.on)return null;
   return[{title:"Scattered wavelength",unit:"nm",min:0.03,max:0.15,
     hint:T("اقرأ الطول الموجي على شاشة المحلل البلوري لأقرب 0.0001 nm واكتبه بنفسك؛ يتسجل كما كتبته.","Read the wavelength on the crystal analyser display to the nearest 0.0001 nm and type it yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: المصدر مطفأ فلا تشتت يُقاس. شغّل وسادة المصدر أولًا.","Recording refused now: the source is off, so there is no scattering to measure. Switch the source pad on first.")};
   var lam=vals?vals[0]:st.dLam,cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.theta===st.theta;}))cause="repeat";
   return{row:{theta:st.theta,x:st.x,lam:lam,lam0:sm.lam0,
     counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت الطول الموجي كما كتبته: "+row.lam.toFixed(4)+" nm عند زاوية "+row.theta.toFixed(0)+" درجة، وهو محسوب في الميل. زوايا محسوبة "+ex.gates.rows+" من 6.",
     "You recorded your typed wavelength: "+row.lam.toFixed(4)+" nm at "+row.theta.toFixed(0)+" degrees, counted in the slope. Counted angles "+ex.gates.rows+" of 6.");},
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
       {label:st.on?"Source ON":"Source OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===steps.length){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       setTh(b,steps[i],api);api.snd("tap");}},
    {title:"Sample in use",lines:[sm.nameEn,
      "Counted angles "+ex.gates.rows+"/6",
      "Graphite target"]}];
 },
 dragStart:function(b,sm,st,p){
   if(Math.hypot(p.x-360,p.y-430)<=230){b._drag="arm";return true;}
   return false;},
 dragMove:function(b,sm,st,p,api){
   if(b._drag==="arm"){
     var ang=Math.atan2(p.x-360,-(p.y-430))*180/Math.PI;
     setTh(b,ang,api);
   }},
 tap:function(b,sm,st,p,api){
   if(p.x>=586&&p.x<=698&&p.y>=330&&p.y<=376){
     b.on=!b.on;api.paintAll();api.snd("tap");return;}
   if(p.x>=36&&p.x<=88&&p.y>=330&&p.y<=372){setTh(b,(b.theta||45)-5,api);return;}
   if(p.x>=100&&p.x<=152&&p.y>=330&&p.y<=372){setTh(b,(b.theta||45)+5,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setTh(b,(b.theta||45)+5,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setTh(b,(b.theta||45)-5,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.theta-b.theta;});},
 reportRows:function(rows){return rows.map(function(r){return[r.theta,r.lam];});},
 reportCols:{theta:["الزاوية (درجة)","Angle (degrees)"],
   lam:["الطول الموجي المشتت (nm)","Scattered wavelength (nm)"]},
 meta:function(sm,ex){return{sample:sm.key,counted:ex.gates.rows,
   lcExt:+ex.lc.toFixed(3)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
