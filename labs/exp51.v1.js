/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 51 (X-ray
   diffraction, modern physics retrofit, 2026-12-12). Three FCC
   powder samples with hidden lattice constants, Cu K-alpha
   wavelength stated at 0.154 nm. The student switches the
   X-ray tube on, chooses a diffraction ring, drags the
   detector arm by hand around the goniometer until the
   intensity meter peaks, reads the 2-theta scale and types it
   on the custom keypad; wrong-but-plausible typed values are
   recorded as typed, impossible values outside the scale are
   rejected by name. The standing arm angle carries seeded
   scatter at instrument granularity. Aim: all six FCC rings
   counted; the slope of sin squared theta against h squared
   plus k squared plus l squared gives the lattice constant,
   compared with the accepted value at extraction. Samples in
   the hamburger menu only. Workspace labels English in both
   modes. Grading out of 100 by deviation bands.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT,MK=window.ORB_MODERN_KIT;
var LAM=0.154;
var RINGS=[
 {hkl:"111",N:3},{hkl:"200",N:4},{hkl:"220",N:8},
 {hkl:"311",N:11},{hkl:"222",N:12},{hkl:"400",N:16}];
var SAMPLES=[
 {key:"a",a:0.405,nameAr:"مسحوق أ",nameEn:"Powder A"},
 {key:"b",a:0.361,nameAr:"مسحوق ب",nameEn:"Powder B"},
 {key:"c",a:0.352,nameAr:"مسحوق ج",nameEn:"Powder C"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function trueTwoTheta(sm,ri){
  return 2*Math.asin(LAM*Math.sqrt(RINGS[ri].N)/(2*sm.a))*180/Math.PI;
}
function state(b,sm){
  var ri=b.ring==null?0:b.ring,on=!!b.on;
  var arm=b.arm==null?20:b.arm;
  var target=trueTwoTheta(sm,ri);
  var inten=on?Math.round(1000*Math.exp(-Math.pow((arm-target)/1.6,2))+40):0;
  var dArm=Math.max(0,Math.round((arm+sc("51a|"+sm.key+"|"+ri+"|"+arm.toFixed(1),0.07))/0.1)*0.1);
  return{ri:ri,on:on,arm:arm,target:target,inten:inten,
    dArm:on?dArm:0,aligned:on&&Math.abs(arm-target)<=0.4};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.N,y:r.sin2};})
    .sort(function(a,b){return a.x-b.x;});
  var gates={rows:counted.length};
  if(counted.length<6)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  counted.forEach(function(r){sxy+=r.N*r.sin2;sxx+=r.N*r.N;});
  var slope=sxy/sxx;
  var a=LAM/(2*Math.sqrt(slope)),err=Math.abs(a-sm.a)/sm.a*100;
  var xrows=[
   ["ميل خط مربع جيب الزاوية ضد مجموع مربعات ميلر","Slope of the sin-squared-theta against Miller-index line",
    "slope = "+slope.toFixed(5)+" per unit N"],
   ["التعويض: ثابت الشبكة من الميل","Substituting: the lattice constant from the slope",
    "a = lambda/(2 sqrt(slope)) = "+a.toFixed(4)+" nm (accepted "+sm.a.toFixed(3)+" nm, deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},a:a,err:err,xrows:xrows,
    result:{sym:"a",value:+a.toFixed(4),unit:"nm",accepted:sm.a,errPct:err},
    explainAr:"شغّلت أنبوب الأشعة السينية وحرّكت ذراع الكاشف بيدك حتى بلغت شدة كل حلقة قمتها وقرأت تدريج 2-theta وكتبته بنفسك للحلقات الست، فرسمت مربع جيب الزاوية ضد مجموع مربعات مؤشرات ميلر وخرج ميل خطك بثابت الشبكة a = "+a.toFixed(4)+" nm ضد المقبول "+sm.a.toFixed(3)+" nm. الدرس: مواقع حلقات الحيود وحدها تكشف ترتيب الذرات داخل البلورة.",
    explainEn:"You switched the X-ray tube on, moved the detector arm by hand until each ring's intensity peaked, read the 2-theta scale and typed it yourself for all six rings, plotted sin squared theta against the Miller-index sum, and your line's slope gave the lattice constant a = "+a.toFixed(4)+" nm against the accepted "+sm.a.toFixed(3)+" nm. The lesson: the positions of the diffraction rings alone reveal how the atoms are arranged inside the crystal."};
}
function scene(b,sm,st){
  var s=EK.room("m51");
  s+=MK.xrayUnit({p:"m51",x:30,y:24,w:170,h:150,on:st.on,label:"X-RAY TUBE · Cu K-alpha"});
  s+=EK.counter({p:"m51",x:252,y:16,w:196,h:92,
    value:st.on?st.dArm.toFixed(1)+" deg":"—",label:"DETECTOR 2-THETA",
    sub:"Goniometer scale · least count 0.1 deg"});
  s+=EK.meterAnalog({p:"m51",x:472,y:16,w:196,h:146,value:st.inten,max:1100,
    label:"INTENSITY",sub:"counts/s · peak at ring centre",
    fmt:function(v){return (v/100).toFixed(0);}});
  s+=MK.arcScale({p:"m51",cx:360,cy:404,r:178,from:0,to:120,step:5});
  s+=MK.targetBlock({p:"m51",x:318,y:398,w:84,h:34,label:sm.nameEn.toUpperCase()});
  s+=MK.detectorArm({p:"m51",cx:360,cy:404,r:166,angle:st.arm,
    on:st.aligned,label:"DETECTOR · DRAG"});
  s+=EK.capturePad({p:"m51",x:586,y:330,w:112,h:46,
    label:st.on?"TUBE: ON":"TUBE: OFF",on:st.on});
  s+=EK.plate({p:"m51",x:586,y:384,w:112,text:"TAP TO SWITCH"});
  s+=EK.pads({p:"m51",minus:{x:36,y:330,w:52,h:42},plus:{x:100,y:330,w:52,h:42}});
  s+=EK.plate({p:"m51",x:26,y:380,w:136,text:"FINE STEP 0.1 deg"});
  s+=EK.plate({p:"m51",x:252,y:120,w:196,text:"RING ("+RINGS[st.ri].hkl+") · N = "+RINGS[st.ri].N});
  return s;
}
function setArm(b,v,api){
  var nv=Math.max(10,Math.min(120,Math.round(v/0.1)*0.1));
  if(Math.abs(nv-(b.arm||0))<1e-9)return;b.arm=nv;api.paintAll();
}
var spec={
 n:51,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.ring=0;b.arm=20;b.on=false;},
 onSwitch:function(b){b.ring=0;b.arm=20;b.on=false;},
 sceneAria:function(){return T("مساحة عمل حيود الأشعة السينية: حرّك ذراع الكاشف حتى تبلغ شدة الحلقة قمتها، واقرأ تدريج 2-theta واكتبه بنفسك عند التسجيل",
  "The X-ray diffraction workspace: move the detector arm until the ring intensity peaks, read the 2-theta scale and type it yourself when recording");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Ring (hkl)","N = h²+k²+l²","2-theta (deg)","sin²(theta)","Status",""],
 tableIntroEn:function(){return ", your typed detector angles. All six FCC rings counted are required; the slope of sin²(theta) against N gives the lattice constant.";},
 graphIntroEn:function(){return " : sin squared theta against the Miller-index sum with the best-fit line through the origin";},
 graph:{prefix:"m51G",xAr:"N = h² + k² + l²",xEn:"N = h² + k² + l²",
   yAr:"sin²(theta)",yEn:"sin²(theta)",
   xMin:0,xMax:17,yMin:0,yMax:0.62,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(2);}},
 rowCells:function(r,i){return[i+1,"("+r.hkl+")",r.N,r.two.toFixed(1),
   r.sin2.toFixed(4)];},
 causeText:function(c){
   if(c==="repeat")return "repeated ring, already counted";
   if(c==="off")return "detector off the ring peak";
   return "excluded";},
 gateText:function(sm,ex){
   return T("الاستخراج يفتح بعد الحلقات الست محسوبة كلها: قراءاتك المحسوبة الآن "+ex.gates.rows+" من 6.",
     "The extraction opens after all six rings are counted: your counted readings now are "+ex.gates.rows+" of 6.");},
 gatesList:function(ex){return[
   [T("حلقات محسوبة ","Counted rings ")+ex.gates.rows+"/6",ex.gates.rows>=6],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("حلقات ","rings ")+ex.gates.rows+"/6";},
 recLabel:function(){return "Record 2-theta";},
 readout:function(b,sm,st){return "Ring ("+RINGS[st.ri].hkl+") · "
   +(st.on?(st.aligned?"ON PEAK":"HUNTING"):"TUBE OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: حلقات الحيود الست كاملة والميل جاهز.","Step: all six diffraction rings are complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء.","Open Graph and extraction and press Finish.");}
   else if(!st.on){step=T("الخطوة: أنبوب الأشعة السينية مطفأ.","Step: the X-ray tube is off.");
     next=T("المس وسادة الأنبوب لتشغيله، ثم اختر حلقة من القائمة.","Tap the tube pad to switch it on, then choose a ring from the menu.");}
   else if(st.aligned){step=T("الخطوة: الكاشف على قمة شدة الحلقة.","Step: the detector stands on the ring intensity peak.");
     next=T("اقرأ تدريج 2-theta وسجّل واكتب الزاوية كما تراها.","Read the 2-theta scale, record and type the angle as you see it.");}
   else{step=T("الخطوة: ذراع الكاشف تبحث عن قمة الحلقة.","Step: the detector arm is hunting for the ring peak.");
     next=T("اسحب الذراع بيدك حول الجونيومتر حتى يبلغ عداد الشدة قمته.","Drag the arm by hand around the goniometer until the intensity meter peaks.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل أنبوب الأشعة السينية، واختر حلقة حيود، واسحب ذراع الكاشف حتى تبلغ الشدة قمتها، واكتب زاوية 2-theta بنفسك عند كل حلقة.",
   "Switch the X-ray tube on, choose a diffraction ring, drag the detector arm until the intensity peaks, and type the 2-theta angle yourself at every ring.");},
 keypad:function(b,sm,st){
   if(!st.on)return null;
   return[{title:"Detector 2-theta",unit:"deg",min:0,max:120,
     hint:T("اقرأ تدريج الجونيومتر لأقرب 0.1 درجة واكتبه بنفسك؛ يتسجل كما كتبته.","Read the goniometer scale to the nearest 0.1 degree and type it yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: الأنبوب مطفأ فلا حيود يُقاس. شغّل وسادة الأنبوب أولًا.","Recording refused now: the tube is off, so there is no diffraction to measure. Switch the tube pad on first.")};
   var two=vals?vals[0]:st.dArm;
   var sin2=Math.pow(Math.sin(two/2*Math.PI/180),2);
   var cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.ri===st.ri;}))cause="repeat";
   else if(!st.aligned)cause="off";
   return{row:{ri:st.ri,hkl:RINGS[st.ri].hkl,N:RINGS[st.ri].N,two:two,
     sin2:sin2,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت الزاوية كما كتبتها: 2-theta = "+row.two.toFixed(1)+" درجة لحلقة ("+row.hkl+")، وهي محسوبة في الميل. حلقات محسوبة "+ex.gates.rows+" من 6.",
     "You recorded your typed angle: 2-theta = "+row.two.toFixed(1)+" degrees for ring ("+row.hkl+"), counted in the slope. Counted rings "+ex.gates.rows+" of 6.");},
 excludedText:function(row){
   if(row.cause==="off")
     return T("سجّلت الصف لكنه مستبعد من الميل: الكاشف لم يكن على قمة الحلقة عند التسجيل. المطلوب: حاذِ الذراع على القمة أولًا ثم سجّل.",
       "You recorded the row but it is excluded from the slope: the detector was not on the ring peak when you recorded. Required: align the arm on the peak first, then record.");
   return T("سجّلت الصف لكنه مستبعد من الميل: هذه الحلقة محسوبة في جدولك من قبل. المطلوب: حلقة أخرى.",
     "You recorded the row but it is excluded from the slope: this ring is already counted in your table. Required: another ring.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:"Diffraction ring",options:RINGS.map(function(rg,i){
       return{label:"Ring ("+rg.hkl+") · N = "+rg.N,on:st.ri===i,
         sub:st.ri===i?"Chosen now":""};}).concat([
       {label:st.on?"Tube ON":"Tube OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===RINGS.length){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       b.ring=i;api.paintAll();api.snd("tap");}},
    {title:"Sample in use",lines:[sm.nameEn,
      "Counted rings "+ex.gates.rows+"/6",
      "lambda = 0.154 nm (Cu K-alpha)"]}];
 },
 dragStart:function(b,sm,st,p){
   if(Math.hypot(p.x-360,p.y-404)<=205){b._drag="arm";return true;}
   return false;},
 dragMove:function(b,sm,st,p,api){
   if(b._drag==="arm"){
     var ang=Math.atan2(p.x-360,-(p.y-404))*180/Math.PI;
     setArm(b,ang,api);
   }},
 tap:function(b,sm,st,p,api){
   if(p.x>=586&&p.x<=698&&p.y>=330&&p.y<=376){
     b.on=!b.on;api.paintAll();api.snd("tap");return;}
   if(p.x>=36&&p.x<=88&&p.y>=330&&p.y<=372){setArm(b,(b.arm||20)-0.1,api);return;}
   if(p.x>=100&&p.x<=152&&p.y>=330&&p.y<=372){setArm(b,(b.arm||20)+0.1,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setArm(b,(b.arm||20)+0.1,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setArm(b,(b.arm||20)-0.1,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.N-b.N;});},
 reportRows:function(rows){return rows.map(function(r){return[r.hkl,r.two];});},
 reportCols:{hkl:["الحلقة","Ring"],two:["2-theta (درجة)","2-theta (degrees)"]},
 meta:function(sm,ex){return{sample:sm.key,counted:ex.gates.rows,
   aExt:+ex.a.toFixed(4)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
