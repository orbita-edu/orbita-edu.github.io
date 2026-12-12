/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 54 (electron
   diffraction, modern physics retrofit, 2026-12-12). Three
   polycrystalline foils with hidden main-ring spacings, stated
   screen distance 135 mm. The student switches the gun on,
   sets the accelerating voltage with its knob, reads the
   kilovoltmeter and the main diffraction ring diameter on the
   screen ruler, and types both readings on the custom keypad;
   wrong-but-plausible typed values are recorded as typed,
   impossible values outside an instrument range are rejected
   by name. Displayed readings carry seeded scatter at
   instrument granularity. Aim: at least six counted voltages
   spanning at least 2 kV; the slope of diameter squared
   against inverse voltage gives the lattice spacing, compared
   with the accepted value at extraction. Samples in the
   hamburger menu only. Workspace labels English in both
   modes. Grading out of 100 by deviation bands.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT,MK=window.ORB_MODERN_KIT;
var L=135; /* mm */
var SAMPLES=[
 {key:"a",d:0.213,nameAr:"رقاقة أ",nameEn:"Foil A"},
 {key:"b",d:0.234,nameAr:"رقاقة ب",nameEn:"Foil B"},
 {key:"c",d:0.203,nameAr:"رقاقة ج",nameEn:"Foil C"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function diameter(sm,VkV){
  var lam=1.227/Math.sqrt(VkV*1000); /* nm, de Broglie */
  return 2*L*lam/sm.d; /* mm */
}
function state(b,sm){
  var V=b.V==null?0:b.V,on=!!b.on;
  var D=on&&V>0?diameter(sm,V):0;
  var dV=Math.max(0,Math.round((V+sc("54v|"+sm.key+"|"+V,0.04))/0.1)*0.1);
  var dD=Math.max(0,Math.round((D+sc("54d|"+sm.key+"|"+V,0.18))/0.2)*0.2);
  return{V:V,on:on,D:D,dV:on?dV:0,dD:on?dD:0};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:1/r.V,y:r.D*r.D};})
    .sort(function(a,b){return a.x-b.x;});
  var span=counted.length?Math.max.apply(null,counted.map(function(r){return r.V;}))
    -Math.min.apply(null,counted.map(function(r){return r.V;})):0;
  var gates={rows:counted.length,span:span};
  if(counted.length<6||span<2)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  counted.forEach(function(r){var x=1/r.V;sxy+=x*r.D*r.D;sxx+=x*x;});
  var slope=sxy/sxx; /* mm^2 kV */
  var d=2*L*1.227/Math.sqrt(1000*slope);
  var err=Math.abs(d-sm.d)/sm.d*100;
  var xrows=[
   ["ميل خط مربع القطر ضد مقلوب الجهد","Slope of the diameter-squared against inverse-voltage line",
    "slope = "+Math.round(slope)+" mm^2 kV"],
   ["التعويض: المسافة بين المستويات من الميل","Substituting: the lattice spacing from the slope",
    "d = "+d.toFixed(3)+" nm (accepted "+sm.d.toFixed(3)+" nm, deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},d:d,err:err,xrows:xrows,
    result:{sym:"d",value:+d.toFixed(3),unit:"nm",accepted:sm.d,errPct:err},
    explainAr:"شغّلت المدفع وضبطت جهد التسريع بيدك وقرأت عداد الكيلوفولت وقطر حلقة الحيود الرئيسية على المسطرة وكتبت قراءتيك بنفسك عند ستة جهود على الأقل، فرسمت مربع القطر ضد مقلوب الجهد وخرج ميل خطك بالمسافة بين المستويات d = "+d.toFixed(3)+" nm ضد المقبولة "+sm.d.toFixed(3)+" nm. الدرس: الإلكترونات موجات طولها يقصر كلما زاد جهد التسريع، وحلقاتها تقيس البلورة.",
    explainEn:"You switched the gun on, set the accelerating voltage by hand, read the kilovoltmeter and the main diffraction ring diameter on the ruler and typed both readings yourself at at least six voltages, plotted diameter squared against inverse voltage, and your line's slope gave the lattice spacing d = "+d.toFixed(3)+" nm against the accepted "+sm.d.toFixed(3)+" nm. The lesson: electrons are waves whose wavelength shortens as the voltage rises, and their rings measure the crystal."};
}
var KNOB={cx:104,cy:392,r:40};
function scene(b,sm,st){
  var s=EK.room("m54");
  s+=EK.meterAnalog({p:"m54",x:252,y:16,w:196,h:146,value:st.dV,max:6,
    label:"KILOVOLTMETER",sub:"0-6 kV · least count 0.1 kV",
    fmt:function(v){return v.toFixed(0);}});
  s+=EK.counter({p:"m54",x:472,y:16,w:196,h:92,
    value:st.on?st.dD.toFixed(1)+" mm":"—",label:"MAIN RING DIAMETER",
    sub:"Read it on the screen ruler"});
  s+=EK.counter({p:"m54",x:30,y:16,w:196,h:92,
    value:"135 mm",label:"SCREEN DISTANCE",sub:sm.nameEn+" · d = ?"});
  s+=MK.ringScreen({p:"m54",cx:440,cy:300,r:128,on:st.on,
    rings:[{r:st.D*2.6,w:3.4},{r:st.D*2.6*1.35,w:2.2}],
    label:"FLUORESCENT SCREEN · RINGS"});
  s+=EK.rulerH({p:"m54",x:330,y:448,px:2.2,from:0,to:100,step:5,numEvery:20,unit:"mm"});
  s+=EK.psu({p:"m54",x:28,y:196,w:152,h:92,on:st.on,label:"HV SUPPLY"});
  s+=EK.knob({p:"m54",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:-135+270*st.V/6,label:"DRAG: ACCELERATING VOLTAGE",labelW:210});
  s+=EK.capturePad({p:"m54",x:586,y:150,w:112,h:46,
    label:st.on?"GUN: ON":"GUN: OFF",on:st.on});
  s+=EK.plate({p:"m54",x:586,y:204,w:112,text:"TAP TO SWITCH"});
  s+=EK.pads({p:"m54",minus:{x:196,y:404,w:52,h:42},plus:{x:258,y:404,w:52,h:42}});
  s+=EK.plate({p:"m54",x:186,y:452,w:134,text:"FINE STEP 0.25 kV"});
  return s;
}
function setV(b,v,api){
  var nv=Math.max(0,Math.min(6,Math.round(v/0.25)*0.25));
  if(Math.abs(nv-(b.V||0))<1e-9)return;b.V=nv;api.paintAll();
}
var spec={
 n:54,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.V=0;b.on=false;},
 onSwitch:function(b){b.V=0;b.on=false;},
 sceneAria:function(){return T("مساحة عمل حيود الإلكترونات: اضبط جهد التسريع، واقرأ عداد الكيلوفولت وقطر الحلقة على المسطرة، واكتب القراءتين بنفسك عند التسجيل",
  "The electron diffraction workspace: set the accelerating voltage, read the kilovoltmeter and the ring diameter on the ruler, and type both readings yourself when recording");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Voltage V (kV)","Ring diameter D (mm)","D² (mm²)","1/V (1/kV)","Status",""],
 tableIntroEn:function(){return ", your typed kilovoltmeter and ruler readings. At least six counted voltages spanning at least 2 kV are required; the slope of D² against 1/V gives the lattice spacing.";},
 graphIntroEn:function(){return " : diameter squared against inverse voltage with the best-fit line through the origin";},
 graph:{prefix:"m54G",xAr:"1/V (1/kV)",xEn:"1/V (1/kV)",
   yAr:"Diameter squared D² (mm²)",yEn:"Diameter squared D² (mm²)",
   xMin:0,xMax:0.55,yMin:0,yMax:1400,
   xFmt:function(v){return v.toFixed(2);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){return[i+1,r.V.toFixed(2),r.D.toFixed(1),
   (r.D*r.D).toFixed(0),(1/r.V).toFixed(3)];},
 causeText:function(c){
   if(c==="repeat")return "repeated voltage, already counted";
   return "excluded";},
 gateText:function(sm,ex){
   return T("الاستخراج يفتح بعد ستة جهود محسوبة على الأقل تمتد 2 kV على الأقل: قراءاتك المحسوبة الآن "+ex.gates.rows+" من 6 بمدى "+ex.gates.span.toFixed(2)+" kV.",
     "The extraction opens after at least six counted voltages spanning at least 2 kV: your counted readings now are "+ex.gates.rows+" of 6 spanning "+ex.gates.span.toFixed(2)+" kV.");},
 gatesList:function(ex){return[
   [T("جهود محسوبة ","Counted voltages ")+ex.gates.rows+"/6",ex.gates.rows>=6],
   [T("مدى الجهد 2 kV على الأقل","Voltage span at least 2 kV"),ex.gates.span>=2],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("قراءات ","readings ")+ex.gates.rows+"/6";},
 recLabel:function(){return "Record reading";},
 readout:function(b,sm,st){return "V = "+st.V.toFixed(2)+" kV · "
   +(st.on?"GUN ON":"GUN OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: خط مربع القطر كامل والميل جاهز.","Step: the diameter-squared line is complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء، أو سجّل جهودًا أخرى لتقوية الميل.","Open Graph and extraction and press Finish, or record more voltages to strengthen the slope.");}
   else if(!st.on){step=T("الخطوة: المدفع مطفأ ولا حلقات على الشاشة.","Step: the gun is off and there are no rings on the screen.");
     next=T("المس وسادة المدفع لتشغيله، ثم ارفع جهد التسريع بالبكرة.","Tap the gun pad to switch it on, then raise the accelerating voltage with the knob.");}
   else{step=T("الخطوة: حلقات الحيود ظاهرة على الشاشة الفلورية.","Step: the diffraction rings show on the fluorescent screen.");
     next=T("اقرأ عداد الكيلوفولت وقطر الحلقة الرئيسية على المسطرة وسجّل واكتب القراءتين كما تراهما.","Read the kilovoltmeter and the main ring diameter on the ruler, record and type both readings as you see them.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل المدفع، واضبط جهد التسريع بيدك، واقرأ عداد الكيلوفولت وقطر الحلقة الرئيسية على المسطرة واكتب قراءتيك بنفسك عند كل جهد.",
   "Switch the gun on, set the accelerating voltage by hand, read the kilovoltmeter and the main ring diameter on the ruler and type your own readings at every voltage.");},
 keypad:function(b,sm,st){
   if(!st.on||st.V<=0)return null;
   return[
    {title:"Kilovoltmeter reading",unit:"kV",min:0,max:6,
     hint:T("اقرأ إبرة عداد الكيلوفولت على تدريج 0-6 kV لأقرب 0.1 kV واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the kilovoltmeter needle on the 0-6 kV scale to the nearest 0.1 kV and type it yourself; it is recorded as typed.")},
    {title:"Main ring diameter",unit:"mm",min:0,max:100,
     hint:T("اقرأ قطر الحلقة الرئيسية على مسطرة الشاشة لأقرب 0.2 mm واكتبه بنفسك؛ يتسجل كما كتبته.","Read the main ring diameter on the screen ruler to the nearest 0.2 mm and type it yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: المدفع مطفأ فلا حلقات تُقاس. شغّل وسادة المدفع أولًا.","Recording refused now: the gun is off, so there are no rings to measure. Switch the gun pad on first.")};
   if(st.V<=0)return{refuse:T("التسجيل مرفوض الآن: جهد التسريع صفر. ارفع البكرة أولًا ثم اقرأ وسجّل.","Recording refused now: the accelerating voltage is zero. Raise the knob first, then read and record.")};
   var V=vals?vals[0]:st.dV,D=vals?vals[1]:st.dD,cause=null;
   if(sm.rows.some(function(r){return r.counted&&Math.abs(r.Vset-st.V)<1e-9;}))cause="repeat";
   return{row:{Vset:st.V,V:V,D:D,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت قراءتيك كما كتبتهما: V = "+row.V.toFixed(2)+" kV و D = "+row.D.toFixed(1)+" mm، وهي محسوبة في الميل. قراءات محسوبة "+ex.gates.rows+" من 6.",
     "You recorded your typed readings: V = "+row.V.toFixed(2)+" kV and D = "+row.D.toFixed(1)+" mm, counted in the slope. Counted readings "+ex.gates.rows+" of 6.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد من الميل: هذا الجهد محسوب في جدولك من قبل. المطلوب: جهد آخر بالبكرة.",
     "You recorded the row but it is excluded from the slope: this voltage is already counted in your table. Required: another voltage with the knob.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var steps=[2,2.75,3.5,4.25,5,5.75];
   return[
    {title:"Accelerating voltage",options:steps.map(function(v){
       return{label:v.toFixed(2)+" kV",on:Math.abs(st.V-v)<0.01,
         sub:Math.abs(st.V-v)<0.01?"Knob now":""};}).concat([
       {label:st.on?"Gun ON":"Gun OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===steps.length){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       setV(b,steps[i],api);api.snd("tap");}},
    {title:"Sample in use",lines:[sm.nameEn,
      "Counted readings "+ex.gates.rows+"/6",
      "Screen distance 135 mm"]}];
 },
 dragStart:function(b,sm,st,p){
   if(Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16){b._drag="knob";return true;}
   return false;},
 dragMove:function(b,sm,st,p,api){
   if(b._drag==="knob"){
     var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
     ang=Math.max(-135,Math.min(135,ang));
     setV(b,(ang+135)/270*6,api);
   }},
 tap:function(b,sm,st,p,api){
   if(p.x>=586&&p.x<=698&&p.y>=150&&p.y<=196){
     b.on=!b.on;api.paintAll();api.snd("tap");return;}
   if(p.x>=196&&p.x<=248&&p.y>=404&&p.y<=446){setV(b,(b.V||0)-0.25,api);return;}
   if(p.x>=258&&p.x<=310&&p.y>=404&&p.y<=446){setV(b,(b.V||0)+0.25,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setV(b,(b.V||0)+0.25,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setV(b,(b.V||0)-0.25,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.V-b.V;});},
 reportRows:function(rows){return rows.map(function(r){return[r.V,r.D];});},
 reportCols:{V:["الجهد V (kV)","Voltage V (kV)"],
   D:["قطر الحلقة D (mm)","Ring diameter D (mm)"]},
 meta:function(sm,ex){return{sample:sm.key,counted:ex.gates.rows,
   dExt:+ex.d.toFixed(3)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
