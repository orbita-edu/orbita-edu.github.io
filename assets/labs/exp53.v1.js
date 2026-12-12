/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 53 (single-photon
   self-interference, modern physics retrofit, 2026-12-12).
   Three photon sources with hidden wavelengths 450, 532 and
   633 nm, stated slit separation 0.25 mm and screen distance
   1.00 m. The student switches the source on and accumulates
   photons run by run on the detector screen (the counter
   itself captures each batch, named as instrument capture),
   then measures the bright-peak positions for orders -3 to
   +3 on the screen ruler and types each position on the
   custom keypad; wrong-but-plausible typed values are
   recorded as typed, impossible values outside the ruler are
   rejected by name. Peak positions carry seeded scatter at
   instrument granularity. Aim: at least three accumulation
   runs and at least six counted peak positions; the slope of
   position against order is the fringe spacing and gives the
   wavelength, compared with the accepted value at extraction.
   Samples in the hamburger menu only. Workspace labels
   English in both modes. Grading out of 100 by deviation
   bands.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT,MK=window.ORB_MODERN_KIT;
var D=0.25,L=1.00; /* mm, m */
var SAMPLES=[
 {key:"a",lam:450,nameAr:"مصدر أ",nameEn:"Source A"},
 {key:"b",lam:532,nameAr:"مصدر ب",nameEn:"Source B"},
 {key:"c",lam:633,nameAr:"مصدر ج",nameEn:"Source C"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function beta(sm){return sm.lam*1e-3*L/D;} /* mm */
function state(b,sm){
  var m=b.order==null?0:b.order,on=!!b.on;
  var runs=b.runs||0;
  var pos=50+m*beta(sm);
  var dPos=Math.round((pos+sc("53p|"+sm.key+"|"+m,0.07))/0.1)*0.1;
  return{m:m,on:on,runs:runs,pos:pos,dPos:on?dPos:0,
    photons:runs*300};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.m,y:r.pos};})
    .sort(function(a,b){return a.x-b.x;});
  var gates={rows:counted.length};
  if(counted.length<6)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var n=counted.length,sx=0,sy=0,sxx=0,sxy=0;
  counted.forEach(function(r){sx+=r.m;sy+=r.pos;sxx+=r.m*r.m;sxy+=r.m*r.pos;});
  var slope=(n*sxy-sx*sy)/(n*sxx-sx*sx);
  var lam=slope*D/L*1000,err=Math.abs(lam-sm.lam)/sm.lam*100;
  var xrows=[
   ["ميل خط موضع القمة ضد الرتبة","Slope of the peak-position against order line",
    "slope = "+slope.toFixed(3)+" mm per order (fringe spacing)"],
   ["التعويض: الطول الموجي من تباعد الهدب","Substituting: the wavelength from the fringe spacing",
    "lambda = slope x d / L = "+lam.toFixed(1)+" nm (accepted "+sm.lam+" nm, deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:(sy-slope*sx)/n},lam:lam,err:err,xrows:xrows,
    result:{sym:"lambda",value:+lam.toFixed(1),unit:"nm",accepted:sm.lam,errPct:err},
    explainAr:"شغّلت المصدر وجمعت الفوتونات جولة بعد جولة حتى ظهر نمط التداخل من فوتونات منفردة، ثم قست مواضع القمم المضيئة على مسطرة الشاشة وكتبتها بنفسك لست رتب على الأقل، فرسمت الموضع ضد الرتبة وخرج ميل خطك بالطول الموجي "+lam.toFixed(1)+" nm ضد المقبول "+sm.lam+" nm. الدرس: كل فوتون يتداخل مع نفسه، والنمط يبنى نقطة نقطة.",
    explainEn:"You switched the source on and accumulated photons run by run until the interference pattern built up from single photons, then measured the bright-peak positions on the screen ruler and typed them yourself for at least six orders, plotted position against order, and your line's slope gave the wavelength "+lam.toFixed(1)+" nm against the accepted "+sm.lam+" nm. The lesson: each photon interferes with itself, and the pattern builds dot by dot."};
}
function scene(b,sm,st){
  var s=EK.room("m53");
  s+=EK.counter({p:"m53",x:30,y:16,w:196,h:92,
    value:String(st.photons),label:"PHOTONS COUNTED",
    sub:"Counter capture · 300 per run"});
  s+=EK.counter({p:"m53",x:252,y:16,w:196,h:92,
    value:"m = "+(st.m>0?"+":"")+st.m,label:"PEAK ORDER",
    sub:"d = 0.25 mm · L = 1.00 m"});
  s+=EK.counter({p:"m53",x:472,y:16,w:196,h:92,
    value:st.on?st.dPos.toFixed(1)+" mm":"—",label:"PEAK POSITION",
    sub:"Read it on the screen ruler"});
  s+=EK.lampHead({p:"m53",x:86,y:250,on:st.on,shutter:!st.on});
  s+=EK.plate({p:"m53",x:30,y:322,w:150,text:sm.nameEn.toUpperCase()+" · SINGLE PHOTONS"});
  s+=EK.board({p:"m53",x:196,y:196,w:26,h:150});
  s+=EK.plate({p:"m53",x:160,y:356,w:100,text:"DOUBLE SLIT"});
  s+=MK.dotScreen({p:"m53",x:300,y:150,w:360,h:230,
    dots:st.photons,seed:sm.lam,fringes:7,label:"DETECTOR SCREEN"});
  s+=EK.rulerH({p:"m53",x:300,y:404,px:3.6,from:0,to:100,step:5,numEvery:20,unit:"mm"});
  s+=EK.capturePad({p:"m53",x:30,y:404,w:150,h:46,
    label:st.on?"SOURCE: ON":"SOURCE: OFF",on:st.on});
  s+=EK.plate({p:"m53",x:30,y:458,w:150,text:"TAP TO SWITCH"});
  return s;
}
var spec={
 n:53,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.order=0;b.runs=0;b.on=false;},
 onSwitch:function(b){b.order=0;b.runs=0;b.on=false;},
 sceneAria:function(){return T("مساحة عمل تداخل الفوتون المنفرد: اجمع الفوتونات جولة بعد جولة، ثم قس مواضع القمم على مسطرة الشاشة واكتبها بنفسك عند التسجيل",
  "The single-photon workspace: accumulate photons run by run, then measure the peak positions on the screen ruler and type them yourself when recording");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Order m","Peak position (mm)","Status",""],
 tableIntroEn:function(){return ", your typed peak positions. At least three accumulation runs and six counted peak positions are required; the slope of position against order gives the wavelength.";},
 graphIntroEn:function(){return " : peak position against order with the best-fit line";},
 graph:{prefix:"m53G",xAr:"Order m",xEn:"Order m",
   yAr:"Peak position (mm)",yEn:"Peak position (mm)",
   xMin:-3.5,xMax:3.5,yMin:38,yMax:62,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){return[i+1,(r.m>0?"+":"")+r.m,r.pos.toFixed(1)];},
 causeText:function(c){
   if(c==="repeat")return "repeated order, already counted";
   return "excluded";},
 gateText:function(sm,ex){
   return T("الاستخراج يفتح بعد ستة مواضع قمم محسوبة على الأقل: مواضعك المحسوبة الآن "+ex.gates.rows+" من 6.",
     "The extraction opens after at least six counted peak positions: your counted positions now are "+ex.gates.rows+" of 6.");},
 gatesList:function(ex){return[
   [T("مواضع قمم محسوبة ","Counted peak positions ")+ex.gates.rows+"/6",ex.gates.rows>=6],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("قمم ","peaks ")+ex.gates.rows+"/6";},
 recLabel:function(b,sm,st){
   return st.runs<3?"Accumulate photons (run "+(st.runs+1)+"/3)"
     :"Record peak position";},
 readout:function(b,sm,st){return "Runs "+st.runs+"/3 · Photons "
   +st.photons+" · "+(st.on?"SOURCE ON":"SOURCE OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: خط مواضع القمم كامل والميل جاهز.","Step: the peak-position line is complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء، أو سجّل قممًا أخرى لتقوية الميل.","Open Graph and extraction and press Finish, or record more peaks to strengthen the slope.");}
   else if(!st.on){step=T("الخطوة: المصدر مطفأ والشاشة مظلمة.","Step: the source is off and the screen is dark.");
     next=T("المس وسادة المصدر لتشغيله، ثم اجمع الفوتونات جولة بعد جولة.","Tap the source pad to switch it on, then accumulate photons run by run.");}
   else if(st.runs<3){step=T("الخطوة: النمط يبنى نقطة نقطة على الشاشة.","Step: the pattern is building dot by dot on the screen.");
     next=T("اضغط زر التجميع حتى تكمل ثلاث جولات على الأقل فيظهر النمط بوضوح.","Press the accumulate button until at least three runs are complete and the pattern stands clear.");}
   else{step=T("الخطوة: نمط التداخل واضح وقممه قابلة للقياس.","Step: the interference pattern is clear and its peaks can be measured.");
     next=T("اختر رتبة قمة، واقرأ موضعها على مسطرة الشاشة وسجّل واكتبه كما تراه.","Choose a peak order, read its position on the screen ruler, record and type it as you see it.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل المصدر واجمع الفوتونات ثلاث جولات على الأقل حتى يظهر النمط، ثم قس مواضع القمم على المسطرة واكتبها بنفسك عند كل رتبة.",
   "Switch the source on and accumulate photons for at least three runs until the pattern appears, then measure the peak positions on the ruler and type them yourself at every order.");},
 keypad:function(b,sm,st){
   if(!st.on||st.runs<3)return null;
   return[{title:"Peak position",unit:"mm",min:0,max:100,
     hint:T("اقرأ موضع مركز القمة على مسطرة الشاشة لأقرب 0.1 mm واكتبه بنفسك؛ يتسجل كما كتبته.","Read the peak centre position on the screen ruler to the nearest 0.1 mm and type it yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: المصدر مطفأ فلا فوتونات تُجمع. شغّل وسادة المصدر أولًا.","Recording refused now: the source is off, so no photons accumulate. Switch the source pad on first.")};
   if(st.runs<3){
     b.runs=(b.runs||0)+1;
     return{action:T("جمعت جولة فوتونات: العداد التقط 300 فوتون وازداد النمط وضوحًا. جولاتك الآن "+b.runs+" من 3.",
       "You accumulated a photon run: the counter captured 300 photons and the pattern grew clearer. Your runs now are "+b.runs+" of 3.")};
   }
   var pos=vals?vals[0]:st.dPos,cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.m===st.m;}))cause="repeat";
   return{row:{m:st.m,pos:pos,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت موضع القمة كما كتبته: "+row.pos.toFixed(1)+" mm للرتبة "+row.m+"، وهو محسوب في الميل. قمم محسوبة "+ex.gates.rows+" من 6.",
     "You recorded your typed peak position: "+row.pos.toFixed(1)+" mm for order "+row.m+", counted in the slope. Counted peaks "+ex.gates.rows+" of 6.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد من الميل: هذه الرتبة محسوبة في جدولك من قبل. المطلوب: رتبة قمة أخرى.",
     "You recorded the row but it is excluded from the slope: this order is already counted in your table. Required: another peak order.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var orders=[-3,-2,-1,0,1,2,3];
   return[
    {title:"Peak order",options:orders.map(function(m){
       return{label:"m = "+(m>0?"+":"")+m,on:st.m===m,
         sub:st.m===m?"Chosen now":""};}).concat([
       {label:st.on?"Source ON":"Source OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===orders.length){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       b.order=orders[i];api.paintAll();api.snd("tap");}},
    {title:"Sample in use",lines:[sm.nameEn,
      "Runs "+st.runs+"/3 · Photons "+st.photons,
      "Counted peaks "+ex.gates.rows+"/6"]}];
 },
 tap:function(b,sm,st,p,api){
   if(p.x>=30&&p.x<=180&&p.y>=404&&p.y<=450){
     b.on=!b.on;api.paintAll();api.snd("tap");return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){
     b.order=Math.min(3,(b.order||0)+1);api.paintAll();return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){
     b.order=Math.max(-3,(b.order||0)-1);api.paintAll();return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.m-b.m;});},
 reportRows:function(rows){return rows.map(function(r){return[r.m,r.pos];});},
 reportCols:{m:["الرتبة m","Order m"],
   pos:["موضع القمة (mm)","Peak position (mm)"]},
 meta:function(sm,ex){return{sample:sm.key,counted:ex.gates.rows,
   lamExt:+ex.lam.toFixed(1)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
