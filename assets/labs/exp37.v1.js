/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 37 (the Bohr model
   and line spectra, modern physics retrofit, 2026-12-12). The
   hydrogen discharge tube feeds a stated 600 lines/mm grating
   spectrometer. The student switches the tube on, chooses a
   Balmer line and diffraction order, drags the telescope arm
   by hand until the line sits on the crosshair, reads the
   vernier angle scale and types the angle on the custom
   keypad; wrong-but-plausible typed values are recorded as
   typed, impossible values outside the scale are rejected by
   name. The standing arm angle carries seeded scatter at
   instrument granularity. Aim: at least six counted line/order
   readings of the eight available; the slope of inverse
   wavelength against the Balmer factor is the Rydberg
   constant, compared with the accepted value at extraction.
   Three grating samples in the hamburger menu only. Workspace
   labels English in both modes. Grading out of 100 by
   deviation bands.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT,MK=window.ORB_MODERN_KIT;
var LINES=[
 {n:3,lam:656.3,col:"#ff5e5e",name:"H-alpha"},
 {n:4,lam:486.1,col:"#2ee6c8",name:"H-beta"},
 {n:5,lam:434.0,col:"#7d8cff",name:"H-gamma"},
 {n:6,lam:410.2,col:"#b07dff",name:"H-delta"}];
var SAMPLES=[
 {key:"a",lines:600,nameAr:"محزوز 600 خط/mm",nameEn:"Grating 600 lines/mm"},
 {key:"b",lines:500,nameAr:"محزوز 500 خط/mm",nameEn:"Grating 500 lines/mm"},
 {key:"c",lines:600,nameAr:"محزوز 600 خط/mm ب",nameEn:"Grating 600 lines/mm B"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function trueAngle(sm,li,m){
  var d=1e6/sm.lines; /* nm */
  return Math.asin(m*LINES[li].lam/d)*180/Math.PI;
}
function state(b,sm){
  var li=b.line==null?0:b.line,m=b.order==null?1:b.order,on=!!b.on;
  var arm=b.arm==null?0:b.arm;
  var target=trueAngle(sm,li,m);
  var dArm=Math.min(80,Math.max(0,Math.round((arm+sc("37a|"+sm.key+"|"+li+"|"+m+"|"+arm.toFixed(1),0.06))/0.1)*0.1));
  return{li:li,m:m,on:on,arm:arm,target:target,dArm:on?dArm:0,
    aligned:on&&Math.abs(arm-target)<=0.3};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.factor,y:1e7/r.lam};})
    .sort(function(a,b){return a.x-b.x;});
  var gates={rows:counted.length};
  if(counted.length<6)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  counted.forEach(function(r){sxy+=r.factor*(1e7/r.lam);sxx+=r.factor*r.factor;});
  var slope=sxy/sxx; /* cm^-1 */
  var R=slope/1e5,err=Math.abs(R-1.097)/1.097*100;
  var xrows=[
   ["ميل خط مقلوب الطول الموجي ضد عامل بالمر","Slope of the inverse-wavelength against Balmer-factor line",
    "slope = "+Math.round(slope)+" cm^-1"],
   ["التعويض: ثابت ريدبرج هو الميل نفسه","Substituting: the Rydberg constant is the slope itself",
    "R = "+R.toFixed(4)+" x10^7 /m (accepted 1.097, deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},R:R,err:err,xrows:xrows,
    result:{sym:"R",value:+R.toFixed(4),unit:"x10^7 /m",accepted:1.097,errPct:err},
    explainAr:"شغّلت أنبوب الهيدروجين وحرّكت ذراع التلسكوب بيدك حتى وقع كل خط بالمر على الشعرة وقرأت تدريج الزاوية وكتبتها بنفسك عند ستة خطوط ورتب على الأقل، فرسمت مقلوب الطول الموجي ضد عامل بالمر وخرج ميل خطك بثابت ريدبرج R = "+R.toFixed(4)+" x10^7 /m ضد المقبول 1.097. الدرس: خطوط الهيدروجين ليست عشوائية؛ مقلوبات أطوالها تقع على خط مستقيم واحد ميله ثابت ريدبرج.",
    explainEn:"You switched the hydrogen tube on, moved the telescope arm by hand until each Balmer line sat on the crosshair, read the angle scale and typed it yourself for at least six line/order readings, plotted inverse wavelength against the Balmer factor, and your line's slope gave the Rydberg constant R = "+R.toFixed(4)+" x10^7 /m against the accepted 1.097. The lesson: hydrogen's lines are not random; their inverse wavelengths fall on one straight line whose slope is the Rydberg constant."};
}
function scene(b,sm,st){
  var s=EK.room("m37");
  s+=MK.dischargeTube({p:"m37",x:36,y:26,w:300,on:st.on});
  s+=EK.counter({p:"m37",x:472,y:16,w:196,h:92,
    value:st.on?st.dArm.toFixed(1)+" deg":"—",label:"TELESCOPE ANGLE",
    sub:"Vernier scale · least count 0.1 deg"});
  s+=EK.counter({p:"m37",x:252,y:16,w:196,h:92,
    value:LINES[st.li].name,label:"LINE · ORDER "+st.m,
    sub:"Balmer n = "+LINES[st.li].n+" · "+sm.lines+" lines/mm"});
  var lines=[];
  LINES.forEach(function(ln,li){
    [1,2].forEach(function(m){
      lines.push({angle:trueAngle(sm,li,m),col:ln.col,
        on:st.on&&li===st.li&&m===st.m});
    });
  });
  s+=MK.gratingTable({p:"m37",cx:360,cy:300,r:150,angle:st.arm,
    lines:st.on?lines:[],label:"GRATING TABLE · DRAG TELESCOPE"});
  s+=EK.capturePad({p:"m37",x:586,y:150,w:112,h:46,
    label:st.on?"TUBE: ON":"TUBE: OFF",on:st.on});
  s+=EK.plate({p:"m37",x:586,y:204,w:112,text:"TAP TO SWITCH"});
  s+=EK.pads({p:"m37",minus:{x:586,y:330,w:52,h:42},plus:{x:650,y:330,w:52,h:42}});
  s+=EK.plate({p:"m37",x:576,y:380,w:136,text:"FINE STEP 0.1 deg"});
  s+=EK.plate({p:"m37",x:36,y:150,w:210,text:st.aligned?"LINE ON CROSSHAIR":"HUNT THE LINE"});
  return s;
}
function setArm(b,v,api){
  var nv=Math.max(0,Math.min(80,Math.round(v/0.1)*0.1));
  if(Math.abs(nv-(b.arm||0))<1e-9)return;b.arm=nv;api.paintAll();
}
var spec={
 n:37,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.line=0;b.order=1;b.arm=0;b.on=false;},
 onSwitch:function(b){b.line=0;b.order=1;b.arm=0;b.on=false;},
 sceneAria:function(){return T("مساحة عمل نموذج بور: حرّك ذراع التلسكوب حتى يقع خط بالمر على الشعرة، واقرأ تدريج الزاوية واكتبها بنفسك عند التسجيل",
  "The Bohr model workspace: move the telescope arm until the Balmer line sits on the crosshair, read the angle scale and type it yourself when recording");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Line","Order m","Angle theta (deg)","Wavelength (nm)","Status",""],
 tableIntroEn:function(){return ", your typed telescope angles. At least six counted line/order readings are required; the slope of 1/lambda against the Balmer factor is the Rydberg constant.";},
 graphIntroEn:function(){return " : inverse wavelength against the Balmer factor with the best-fit line through the origin";},
 graph:{prefix:"m37G",xAr:"Balmer factor (1/4 - 1/n²)",xEn:"Balmer factor (1/4 - 1/n²)",
   yAr:"1/lambda (cm^-1)",yEn:"1/lambda (cm^-1)",
   xMin:0,xMax:0.24,yMin:0,yMax:26000,
   xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return (v/1000).toFixed(0)+"k";}},
 rowCells:function(r,i){return[i+1,r.lineName,r.m,r.theta.toFixed(1),
   r.lam.toFixed(1)];},
 causeText:function(c){
   if(c==="repeat")return "repeated line and order, already counted";
   if(c==="off")return "line off the crosshair";
   return "excluded";},
 gateText:function(sm,ex){
   return T("الاستخراج يفتح بعد ست قراءات خط ورتبة محسوبة على الأقل: قراءاتك المحسوبة الآن "+ex.gates.rows+" من 6.",
     "The extraction opens after at least six counted line/order readings: your counted readings now are "+ex.gates.rows+" of 6.");},
 gatesList:function(ex){return[
   [T("قراءات محسوبة ","Counted readings ")+ex.gates.rows+"/6",ex.gates.rows>=6],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("قراءات ","readings ")+ex.gates.rows+"/6";},
 recLabel:function(){return "Record angle";},
 readout:function(b,sm,st){return LINES[st.li].name+" · order "+st.m
   +" · "+(st.on?(st.aligned?"ON CROSSHAIR":"HUNTING"):"TUBE OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: خط بالمر كامل والميل جاهز.","Step: the Balmer line is complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء، أو سجّل خطوطًا أخرى لتقوية الميل.","Open Graph and extraction and press Finish, or record more lines to strengthen the slope.");}
   else if(!st.on){step=T("الخطوة: أنبوب الهيدروجين مطفأ ولا خطوط في المطياف.","Step: the hydrogen tube is off and there are no lines in the spectrometer.");
     next=T("المس وسادة الأنبوب لتشغيله، ثم اختر خطًا ورتبة من القائمة.","Tap the tube pad to switch it on, then choose a line and order from the menu.");}
   else if(st.aligned){step=T("الخطوة: الخط واقع على شعرة التلسكوب.","Step: the line sits on the telescope crosshair.");
     next=T("اقرأ تدريج الزاوية وسجّل واكتب الزاوية كما تراها.","Read the angle scale, record and type the angle as you see it.");}
   else{step=T("الخطوة: ذراع التلسكوب تبحث عن الخط.","Step: the telescope arm is hunting for the line.");
     next=T("اسحب الذراع بيدك حول الطاولة حتى يقع الخط الملون على الشعرة.","Drag the arm by hand around the table until the coloured line sits on the crosshair.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل أنبوب الهيدروجين، واختر خط بالمر ورتبة، واسحب ذراع التلسكوب حتى يقع الخط على الشعرة، واكتب الزاوية بنفسك عند كل خط.",
   "Switch the hydrogen tube on, choose a Balmer line and order, drag the telescope arm until the line sits on the crosshair, and type the angle yourself at every line.");},
 keypad:function(b,sm,st){
   if(!st.on)return null;
   return[{title:"Telescope angle",unit:"deg",min:0,max:80,
     hint:T("اقرأ تدريج زاوية التلسكوب لأقرب 0.1 درجة واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the telescope angle scale to the nearest 0.1 degree and type it yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: الأنبوب مطفأ فلا خط يُقاس. شغّل وسادة الأنبوب أولًا.","Recording refused now: the tube is off, so there is no line to measure. Switch the tube pad on first.")};
   var theta=vals?vals[0]:st.dArm;
   var d=1e6/sm.lines;
   var lam=d*Math.sin(theta*Math.PI/180)/st.m;
   var cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.li===st.li&&r.m===st.m;}))cause="repeat";
   else if(!st.aligned)cause="off";
   return{row:{li:st.li,m:st.m,lineName:LINES[st.li].name,theta:theta,
     lam:lam,factor:0.25-1/(LINES[st.li].n*LINES[st.li].n),
     counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت الزاوية كما كتبتها: "+row.theta.toFixed(1)+" درجة لخط "+row.lineName+" رتبة "+row.m+"، وهي محسوبة في الميل. قراءات محسوبة "+ex.gates.rows+" من 6.",
     "You recorded your typed angle: "+row.theta.toFixed(1)+" degrees for "+row.lineName+" order "+row.m+", counted in the slope. Counted readings "+ex.gates.rows+" of 6.");},
 excludedText:function(row){
   if(row.cause==="off")
     return T("سجّلت الصف لكنه مستبعد من الميل: الخط لم يكن على الشعرة عند التسجيل. المطلوب: حاذِ الذراع على الخط أولًا ثم سجّل.",
       "You recorded the row but it is excluded from the slope: the line was not on the crosshair when you recorded. Required: align the arm on the line first, then record.");
   return T("سجّلت الصف لكنه مستبعد من الميل: هذا الخط والرتبة محسوبان في جدولك من قبل. المطلوب: خط أو رتبة أخرى.",
     "You recorded the row but it is excluded from the slope: this line and order are already counted in your table. Required: another line or order.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:"Balmer line",options:LINES.map(function(ln,i){
       return{label:ln.name+" (n = "+ln.n+")",on:st.li===i,
         sub:st.li===i?"Chosen now":""};}).concat([
       {label:st.on?"Tube ON":"Tube OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===LINES.length){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       b.line=i;api.paintAll();api.snd("tap");}},
    {title:"Diffraction order",options:[1,2].map(function(m){
       return{label:"Order "+m,on:st.m===m,sub:st.m===m?"Chosen now":""};}),
     pick:function(i){b.order=[1,2][i];api.paintAll();api.snd("tap");}},
    {title:"Sample in use",lines:[sm.nameEn,
      "Counted readings "+ex.gates.rows+"/6",
      "Angle scale 0-80 deg"]}];
 },
 dragStart:function(b,sm,st,p){
   if(Math.hypot(p.x-360,p.y-300)<=168){b._drag="arm";return true;}
   return false;},
 dragMove:function(b,sm,st,p,api){
   if(b._drag==="arm"){
     var ang=Math.atan2(p.x-360,-(p.y-300))*180/Math.PI;
     if(ang<0)ang=0;
     setArm(b,ang,api);
   }},
 tap:function(b,sm,st,p,api){
   if(p.x>=586&&p.x<=698&&p.y>=150&&p.y<=196){
     b.on=!b.on;api.paintAll();api.snd("tap");return;}
   if(p.x>=586&&p.x<=638&&p.y>=330&&p.y<=372){setArm(b,(b.arm||0)-0.1,api);return;}
   if(p.x>=650&&p.x<=702&&p.y>=330&&p.y<=372){setArm(b,(b.arm||0)+0.1,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setArm(b,(b.arm||0)+0.1,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setArm(b,(b.arm||0)-0.1,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.factor-b.factor||a.m-b.m;});},
 reportRows:function(rows){return rows.map(function(r){return[r.lineName,r.m,r.theta];});},
 reportCols:{line:["الخط","Line"],m:["الرتبة m","Order m"],
   theta:["الزاوية (درجة)","Angle (degrees)"]},
 meta:function(sm,ex){return{sample:sm.key,counted:ex.gates.rows,
   Rext:+ex.R.toFixed(4)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
