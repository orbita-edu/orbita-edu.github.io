/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 57 (the scanning
   tunnelling microscope, modern physics retrofit, 2026-12-12).
   Three surfaces with hidden barrier heights 4.0, 4.5 and
   5.0 eV at a stated fixed bias. The student switches the
   controller on, approaches the tip and sets its gap in
   picometres by hand, reads the tunnelling current on the
   current display and types it on the custom keypad;
   wrong-but-plausible typed values are recorded as typed,
   impossible values outside the display range are rejected
   by name. The displayed current carries seeded scatter at
   instrument granularity. Aim: at least six counted gaps
   spanning at least 100 pm; the slope of ln I against gap
   gives the decay constant and the barrier height, compared
   with the accepted value at extraction. Samples in the
   hamburger menu only. Workspace labels English in both
   modes. Grading out of 100 by deviation bands.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT,MK=window.ORB_MODERN_KIT;
var SAMPLES=[
 {key:"a",phi:4.0,nameAr:"سطح أ",nameEn:"Surface A"},
 {key:"b",phi:4.5,nameAr:"سطح ب",nameEn:"Surface B"},
 {key:"c",phi:5.0,nameAr:"سطح ج",nameEn:"Surface C"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function kappa(sm){return 0.01025*Math.sqrt(sm.phi);} /* per pm */
function state(b,sm){
  var z=b.z==null?500:b.z,on=!!b.on;
  var I=on?50*Math.exp(-2*kappa(sm)*(z-500)):0; /* nA */
  var dI=I>0?Math.round(I*Math.exp(sc("57i|"+sm.key+"|"+z,0.03))*100)/100:0;
  return{z:z,on:on,I:I,dI:on?dI:0};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.z,y:Math.log(r.I)};})
    .sort(function(a,b){return a.x-b.x;});
  var span=counted.length?Math.max.apply(null,counted.map(function(r){return r.z;}))
    -Math.min.apply(null,counted.map(function(r){return r.z;})):0;
  var gates={rows:counted.length,span:span};
  if(counted.length<6||span<100)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var n=counted.length,sx=0,sy=0,sxx=0,sxy=0;
  counted.forEach(function(r){var y=Math.log(r.I);
    sx+=r.z;sy+=y;sxx+=r.z*r.z;sxy+=r.z*y;});
  var slope=(n*sxy-sx*sy)/(n*sxx-sx*sx);
  var kap=Math.abs(slope)/2;
  var phi=Math.pow(kap/0.01025,2);
  var err=Math.abs(phi-sm.phi)/sm.phi*100;
  var xrows=[
   ["ميل خط لوغاريتم التيار ضد الفجوة","Slope of the ln I against gap line",
    "slope = "+slope.toFixed(4)+" per pm, kappa = "+kap.toFixed(4)+" per pm"],
   ["التعويض: ارتفاع الحاجز من ثابت الاضمحلال","Substituting: the barrier height from the decay constant",
    "phi = "+phi.toFixed(2)+" eV (accepted "+sm.phi.toFixed(1)+" eV, deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:(sy-slope*sx)/n},phi:phi,err:err,xrows:xrows,
    result:{sym:"phi",value:+phi.toFixed(2),unit:"eV",accepted:sm.phi,errPct:err},
    explainAr:"شغّلت وحدة التحكم وقرّبت الطرف وضبطت فجوته بيدك وقرأت تيار النفق على الشاشة وكتبته بنفسك عند ست فجوات على الأقل، فرسمت لوغاريتم التيار ضد الفجوة وخرج ميل خطك بارتفاع الحاجز "+phi.toFixed(2)+" eV ضد المقبول "+sm.phi.toFixed(1)+" eV. الدرس: تيار النفق ينهار أسيًا مع الفجوة، وحساسيته الذرية هي ما يرسم الذرات.",
    explainEn:"You switched the controller on, approached the tip and set its gap by hand, read the tunnelling current on the display and typed it yourself at at least six gaps, plotted ln I against gap, and your line's slope gave the barrier height "+phi.toFixed(2)+" eV against the accepted "+sm.phi.toFixed(1)+" eV. The lesson: the tunnelling current collapses exponentially with the gap, and that atomic sensitivity is what images atoms."};
}
function scene(b,sm,st){
  var s=EK.room("m57");
  s+=EK.counter({p:"m57",x:252,y:16,w:196,h:92,
    value:st.z.toFixed(0)+" pm",label:"TIP GAP",
    sub:"Stated bias 0.5 V"});
  s+=EK.counter({p:"m57",x:472,y:16,w:196,h:92,
    value:st.on?st.dI.toFixed(2)+" nA":"—",label:"TUNNELLING CURRENT",
    sub:"Current display"});
  s+=EK.counter({p:"m57",x:30,y:16,w:196,h:92,
    value:sm.nameEn,label:"SURFACE",sub:"Barrier phi = ?"});
  s+=MK.stmHead({p:"m57",x:226,y:150,gap:26+(st.z-450)/4,scan:0,
    on:st.on,label:"STM TIP · SURFACE ATOMS"});
  s+=EK.psu({p:"m57",x:28,y:196,w:152,h:92,on:st.on,label:"STM CONTROLLER"});
  s+=EK.capturePad({p:"m57",x:586,y:330,w:112,h:46,
    label:st.on?"POWER: ON":"POWER: OFF",on:st.on});
  s+=EK.plate({p:"m57",x:586,y:384,w:112,text:"TAP TO SWITCH"});
  s+=EK.pads({p:"m57",minus:{x:300,y:420,w:52,h:42},plus:{x:392,y:420,w:52,h:42}});
  s+=EK.plate({p:"m57",x:286,y:468,w:172,text:"GAP STEP 10 pm · DRAG TIP"});
  return s;
}
function setZ(b,v,api){
  var nv=Math.max(450,Math.min(700,Math.round(v/10)*10));
  if(nv===b.z)return;b.z=nv;api.paintAll();
}
var spec={
 n:57,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.z=500;b.on=false;},
 onSwitch:function(b){b.z=500;b.on=false;},
 sceneAria:function(){return T("مساحة عمل المجهر النفقي: اضبط فجوة الطرف بيدك، واقرأ تيار النفق على الشاشة واكتبه بنفسك عند التسجيل",
  "The STM workspace: set the tip gap by hand, read the tunnelling current on the display and type it yourself when recording");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Gap z (pm)","Current I (nA)","ln I","Status",""],
 tableIntroEn:function(){return ", your typed tunnelling currents. At least six counted gaps spanning at least 100 pm are required; the slope of ln I against z gives the barrier height.";},
 graphIntroEn:function(){return " : ln I against tip gap with the best-fit line";},
 graph:{prefix:"m57G",xAr:"Gap z (pm)",xEn:"Gap z (pm)",
   yAr:"ln I (I in nA)",yEn:"ln I (I in nA)",
   xMin:440,xMax:710,yMin:-4,yMax:4.5,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){return[i+1,r.z.toFixed(0),r.I.toFixed(2),
   Math.log(r.I).toFixed(2)];},
 causeText:function(c){
   if(c==="repeat")return "repeated gap, already counted";
   return "excluded";},
 gateText:function(sm,ex){
   return T("الاستخراج يفتح بعد ست فجوات محسوبة على الأقل تمتد 100 pm على الأقل: فجواتك المحسوبة الآن "+ex.gates.rows+" من 6 بمدى "+Math.round(ex.gates.span)+" pm.",
     "The extraction opens after at least six counted gaps spanning at least 100 pm: your counted gaps now are "+ex.gates.rows+" of 6 spanning "+Math.round(ex.gates.span)+" pm.");},
 gatesList:function(ex){return[
   [T("فجوات محسوبة ","Counted gaps ")+ex.gates.rows+"/6",ex.gates.rows>=6],
   [T("مدى الفجوة 100 pm على الأقل","Gap span at least 100 pm"),ex.gates.span>=100],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("فجوات ","gaps ")+ex.gates.rows+"/6";},
 recLabel:function(){return "Record current";},
 readout:function(b,sm,st){return "Gap "+st.z.toFixed(0)+" pm · "
   +(st.on?"CONTROLLER ON":"OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: خط لوغاريتم التيار كامل والميل جاهز.","Step: the ln I line is complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء، أو سجّل فجوات أخرى لتقوية الميل.","Open Graph and extraction and press Finish, or record more gaps to strengthen the slope.");}
   else if(!st.on){step=T("الخطوة: وحدة تحكم المجهر مطفأة والطرف بعيد.","Step: the STM controller is off and the tip is retracted.");
     next=T("المس وسادة الطاقة لتشغيلها وتقريب الطرف من السطح.","Tap the power pad to switch it on and approach the tip to the surface.");}
   else{step=T("الخطوة: الطرف يقترب وتيار النفق ظاهر على الشاشة.","Step: the tip is approached and the tunnelling current shows on the display.");
     next=T("اقرأ التيار وسجّل واكتبه كما تراه، ثم غيّر الفجوة بخطوات متباعدة.","Read the current, record and type it as you see it, then change the gap in well-spaced steps.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل وحدة التحكم، واضبط فجوة الطرف بيدك بخطوات متباعدة، واقرأ تيار النفق على الشاشة واكتبه بنفسك عند كل فجوة.",
   "Switch the controller on, set the tip gap by hand in well-spaced steps, read the tunnelling current on the display and type it yourself at every gap.");},
 keypad:function(b,sm,st){
   if(!st.on)return null;
   return[{title:"Tunnelling current",unit:"nA",min:0,max:100,
     hint:T("اقرأ تيار النفق على الشاشة واكتبه بنفسك؛ يتسجل كما كتبته.","Read the tunnelling current on the display and type it yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: وحدة التحكم مطفأة فلا تيار نفق يُقاس. شغّل وسادة الطاقة أولًا.","Recording refused now: the controller is off, so there is no tunnelling current to measure. Switch the power pad on first.")};
   var I=vals?vals[0]:st.dI,cause=null;
   if(I<=0)return{refuse:T("التسجيل مرفوض الآن: تيار صفر لا لوغاريتم له. اقرأ التيار على الشاشة واكتبه كما تراه.","Recording refused now: a zero current has no logarithm. Read the current on the display and type it as you see it.")};
   if(sm.rows.some(function(r){return r.counted&&r.z===st.z;}))cause="repeat";
   return{row:{z:st.z,I:I,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت التيار كما كتبته: I = "+row.I.toFixed(2)+" nA عند فجوة "+row.z.toFixed(0)+" pm، وهو محسوب في الميل. فجوات محسوبة "+ex.gates.rows+" من 6.",
     "You recorded your typed current: I = "+row.I.toFixed(2)+" nA at a gap of "+row.z.toFixed(0)+" pm, counted in the slope. Counted gaps "+ex.gates.rows+" of 6.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد من الميل: هذه الفجوة محسوبة في جدولك من قبل. المطلوب: فجوة أخرى.",
     "You recorded the row but it is excluded from the slope: this gap is already counted in your table. Required: another gap.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var steps=[470,500,530,560,590,620,650];
   return[
    {title:"Tip gap",options:steps.map(function(v){
       return{label:v+" pm",on:st.z===v,sub:st.z===v?"Tip now":""};}).concat([
       {label:st.on?"Power ON":"Power OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===steps.length){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       setZ(b,steps[i],api);api.snd("tap");}},
    {title:"Sample in use",lines:[sm.nameEn,
      "Counted gaps "+ex.gates.rows+"/6",
      "Bias 0.5 V stated"]}];
 },
 dragStart:function(b,sm,st,p){
   if(p.x>=300&&p.x<=560&&p.y>=130&&p.y<=330){b._drag="tip";return true;}
   return false;},
 dragMove:function(b,sm,st,p,api){
   if(b._drag==="tip")setZ(b,450+(330-p.y)*1.25,api);
 },
 tap:function(b,sm,st,p,api){
   if(p.x>=586&&p.x<=698&&p.y>=330&&p.y<=376){
     b.on=!b.on;api.paintAll();api.snd("tap");return;}
   if(p.x>=300&&p.x<=352&&p.y>=420&&p.y<=462){setZ(b,(b.z||500)-10,api);return;}
   if(p.x>=392&&p.x<=444&&p.y>=420&&p.y<=462){setZ(b,(b.z||500)+10,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setZ(b,(b.z||500)+10,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setZ(b,(b.z||500)-10,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.z-b.z;});},
 reportRows:function(rows){return rows.map(function(r){return[r.z,r.I];});},
 reportCols:{z:["الفجوة z (pm)","Gap z (pm)"],
   I:["التيار I (nA)","Current I (nA)"]},
 meta:function(sm,ex){return{sample:sm.key,counted:ex.gates.rows,
   phiExt:+ex.phi.toFixed(2)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
