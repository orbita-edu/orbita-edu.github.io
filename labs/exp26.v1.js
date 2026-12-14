/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 26 (alternating
   current and impedance, electricity retrofit, 2026-12-12).
   A function generator of stated amplitude 6.0 V drives a pure
   inductor of hidden inductance in series with a stated 10 ohm
   sense resistor. The oscilloscope shows the generator wave on
   CH1 at a fixed stated 2 V/div and the sense-resistor wave on
   CH2 at a student-chosen scale (0.05, 0.1 or 0.5 V/div). At each
   of at least six frequencies from 200 to 900 Hz the student
   reads both amplitudes in divisions to the 0.05 div least count
   and types them on the custom keypad; wrong-but-plausible
   typed amplitudes are recorded as typed, only impossible
   values off the screen are rejected. Traces carry seeded
   scatter at the least count. The current comes from the sense
   resistor, Z = V1/I, and Z squared against f squared is a
   straight line of slope (2 pi L) squared, so L comes from the
   slope. Three coils in the hamburger sample list. Workspace
   labels English; grading out of 100 by deviation bands.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var RS=10,VG=6;
var SAMPLES=[
 {key:"a",L:30,nameAr:"الملف أ",nameEn:"Coil A"},
 {key:"b",L:50,nameAr:"الملف ب",nameEn:"Coil B"},
 {key:"c",L:80,nameAr:"الملف ج",nameEn:"Coil C"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function state(b,sm){
  var f=b.f==null?200:b.f,scale=b.scale==null?0.5:b.scale,on=!!b.on;
  var XL=2*Math.PI*f*sm.L/1000,Z=Math.sqrt(RS*RS+XL*XL),I=VG/Z;
  var a1=VG/2,a2=I*RS/scale;
  var d1=Math.max(0,Math.round((a1+sc("26a|"+sm.key+"|"+f,0.025))/0.05)*0.05);
  var d2=Math.max(0,Math.round((a2+sc("26b|"+sm.key+"|"+f+"|"+scale,0.025))/0.05)*0.05);
  return{f:f,scale:scale,on:on,XL:XL,Z:Z,I:I,
    d1:on?d1:0,d2:on?d2:0,phase:Math.atan2(XL,RS)};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.f*r.f/10000,y:r.Z*r.Z};})
    .sort(function(a,b){return a.x-b.x;});
  var span=counted.length?Math.max.apply(null,counted.map(function(r){return r.f;}))
    -Math.min.apply(null,counted.map(function(r){return r.f;})):0;
  var gates={rows:counted.length,span:span};
  if(counted.length<6||span<600)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var n=pts.length,sx=0,sy=0,sxx=0,sxy=0;
  pts.forEach(function(p){sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y;});
  var d=n*sxx-sx*sx,slope=(n*sxy-sx*sy)/d,inter=(sy-slope*sx)/n;
  /* slope is per (f^2/1e4): Z^2 = slope*f^2/1e4 + Rs^2,
     slope/1e4 = (2 pi L)^2 with L in henry */
  var L=Math.sqrt(Math.max(0,slope)/10000)/(2*Math.PI)*1000;
  var err=Math.abs(L-sm.L)/sm.L*100;
  var xrows=[
   ["ميل خط Z² ضد f²","Slope of the Z squared against f squared line",
    "slope = "+slope.toFixed(1)+" Ω²/(10⁴ Hz²)"],
   ["التعويض: الحث من جذر الميل","Substituting: the inductance from the square root of the slope",
    "L = sqrt(slope/10⁴)/(2π) = "+L.toFixed(1)+" mH (accepted "+sm.L+" mH, deviation "+err.toFixed(2)+"%)"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:inter},L:L,err:err,xrows:xrows,
    result:{sym:"L",value:+L.toFixed(1),unit:"mH",accepted:sm.L,errPct:err},
    explainAr:"غذّيت الملف من مولد الدوال وقرأت سعتي الموجتين على راسم الإشارات وكتبتهما بنفسك عند ستة ترددات على الأقل، فحسبت التيار من مقاومة الاستشعار والمعاوقة عند كل تردد، واستقام رسم Z² ضد f² وخرج الحث من جذر ميله L = "+L.toFixed(1)+" mH ضد المقبول "+sm.L+" mH. الدرس: ممانعة الملف تنمو مع التردد نفسه، وتربيع المحورين يحول القانون إلى خط مستقيم.",
    explainEn:"You drove the coil from the function generator, read both wave amplitudes on the oscilloscope and typed them yourself at at least six frequencies, worked the current out from the sense resistor and the impedance at each frequency, and the Z squared against f squared plot straightened so the inductance came from the square root of its slope as L = "+L.toFixed(1)+" mH against the accepted "+sm.L+" mH. The lesson: an inductor's reactance grows with frequency itself, and squaring both axes turns the law into a straight line."};
}
var KNOB={cx:104,cy:330,r:42};
function scene(b,sm,st){
  var s=EK.room("e26");
  s+=EK.scope({p:"e26",x:238,y:16,w:452,h:230,
    ch1:st.on?st.d1:0,ch2:st.on?st.d2:0,phase:-st.phase,
    label:"OSCILLOSCOPE · CH1 GENERATOR · CH2 SENSE",
    sub:"CH1 2 V/div · CH2 "+st.scale+" V/div"});
  s+=EK.counter({p:"e26",x:36,y:18,w:186,h:96,value:st.f+" Hz",
    label:"GENERATOR FREQUENCY",sub:"Amplitude 6.0 V stated"});
  s+=EK.board({p:"e26",x:238,y:262,w:452,h:104});
  s+=EK.coil({p:"e26",x:380,y:314,label:sm.nameEn+" · L = ?"});
  s+=EK.resistor({p:"e26",x:580,y:314,w:100,label:"Sense 10 Ω"});
  s+=EK.cable({x1:150,y1:330,x2:290,y2:314,sag:12,col:"#a34a38"});
  s+=EK.psu({p:"e26",x:28,y:196,w:152,h:92,on:st.on,
    label:"GENERATOR"});
  s+=EK.knob({p:"e26",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:-135+270*(st.f-200)/700,label:"DRAG: FREQUENCY",labelW:180});
  s+=EK.capturePad({p:"e26",x:250,y:386,w:130,h:48,
    label:"CH2 0.1 V/div",on:st.scale===0.1});
  s+=EK.capturePad({p:"e26",x:390,y:386,w:130,h:48,
    label:"CH2 0.5 V/div",on:st.scale===0.5});
  s+=EK.capturePad({p:"e26",x:530,y:386,w:130,h:48,
    label:"CH2 0.05 V/div",on:st.scale===0.05});
  s+=EK.plate({p:"e26",x:364,y:442,w:220,text:"CHOOSE CH2 SCALE · READ DIVISIONS"});
  s+=EK.pads({p:"e26",minus:{x:36,y:406,w:52,h:44},plus:{x:128,y:406,w:52,h:44}});
  s+=EK.plate({p:"e26",x:36,y:456,w:144,text:"STEP 100 Hz"});
  return s;
}
function setF(b,v,api){
  var nv=Math.max(200,Math.min(900,Math.round(v/100)*100));
  if(nv===b.f)return;b.f=nv;api.paintAll();
}
var spec={
 n:26,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.f=200;b.scale=0.5;b.on=false;},
 onSwitch:function(b){b.f=200;b.scale=0.5;b.on=false;},
 sceneAria:function(){return T("مساحة عمل التيار المتردد: اضبط تردد مولد الدوال ببكرته، واختر مقياس القناة الثانية، واقرأ سعتي الموجتين بالأقسام على راسم الإشارات واكتبهما بنفسك",
  "The AC workspace: set the generator frequency with its knob, choose the CH2 scale, read both wave amplitudes in divisions on the oscilloscope and type them yourself");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Frequency f (Hz)","CH1 amplitude (div)","CH2 amplitude (div)","CH2 scale (V/div)","Current I (mA)","Impedance Z (Ω)","Status",""],
 tableIntroEn:function(){return ", your typed scope amplitudes; current and impedance are computed from them. At least six counted frequencies spanning at least 600 Hz.";},
 graphIntroEn:function(){return " : Z squared against f squared with the best-fit line";},
 graph:{prefix:"e26G",xAr:"مربع التردد f² (10⁴ Hz²)",xEn:"Frequency squared f² (10⁴ Hz²)",
   yAr:"مربع المعاوقة Z² (Ω²)",yEn:"Impedance squared Z² (Ω²)",
   xMin:0,xMax:85,yMin:0,yMax:240000,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return (v/1000).toFixed(0)+"k";}},
 rowCells:function(r,i){return[i+1,r.f,r.a1.toFixed(2),r.a2.toFixed(2),
   r.scale,(r.I*1000).toFixed(1),r.Z.toFixed(1)];},
 causeText:function(c){
   if(c==="repeat")return "repeated frequency, already counted";
   return "excluded";},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ستة ترددات محسوبة على الأقل بمدى 600 Hz على الأقل: تردداتك الآن "+g.rows+" من 6 بمدى "+g.span+" Hz.",
     "The extraction opens after at least six counted frequencies spanning at least 600 Hz: your frequencies now are "+g.rows+" of 6 spanning "+g.span+" Hz.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("ترددات محسوبة ","Counted frequencies ")+g.rows+"/6",g.rows>=6],
   [T("مدى التردد ","Frequency span ")+g.span+" Hz / 600 Hz",g.span>=600],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("ترددات ","frequencies ")+ex.gates.rows+"/6";},
 recLabel:function(){return "Record amplitudes";},
 readout:function(b,sm,st){return "f = "+st.f+" Hz · CH2 "+st.scale
   +" V/div · "+(st.on?"ON":"OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: تردداتك كاملة والميل جاهز.","Step: your frequencies are complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء.","Open Graph and extraction and press Finish.");}
   else if(!st.on){step=T("الخطوة: مولد الدوال مطفأ والشاشة خالية.","Step: the generator is off and the screen is blank.");
     next=T("شغّله من القائمة ثم اضبط التردد بالبكرة.","Switch it on from the menu, then set the frequency with the knob.");}
   else{step=T("الخطوة: التردد "+st.f+" Hz والموجتان على الشاشة.","Step: the frequency is "+st.f+" Hz and both waves stand on the screen.");
     next=T("اقرأ سعة كل موجة بالأقسام وسجّل واكتبهما بنفسك، واختر مقياس CH2 الذي يملأ الشاشة.","Read each wave's amplitude in divisions, record and type them yourself, choosing the CH2 scale that fills the screen.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل المولد وامسح التردد من 200 إلى 900 Hz، كاتبًا سعتي الموجتين بالأقسام بنفسك عند كل تردد.",
   "Switch the generator on and sweep the frequency from 200 to 900 Hz, typing both wave amplitudes in divisions yourself at every frequency.");},
 keypad:function(b,sm,st){
   if(!st.on)return null;
   return[
    {title:"CH1 amplitude",unit:"div",min:0,max:4,
     hint:T("اقرأ سعة موجة المولد الخضراء بالأقسام لأقرب 0.05 قسم واكتبها بنفسك.","Read the green generator wave amplitude in divisions to the nearest 0.05 div and type it yourself.")},
    {title:"CH2 amplitude",unit:"div",min:0,max:4,
     hint:T("اقرأ سعة موجة مقاومة الاستشعار الصفراء بالأقسام لأقرب 0.05 قسم واكتبها بنفسك.","Read the yellow sense-resistor wave amplitude in divisions to the nearest 0.05 div and type it yourself.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: المولد مطفأ فلا موجات على الشاشة. شغّله أولًا.","Recording refused now: the generator is off, so there are no waves on the screen. Switch it on first.")};
   var a1=vals?vals[0]:st.d1,a2=vals?vals[1]:st.d2;
   if(a1<=0)return{refuse:T("التسجيل مرفوض الآن: سعة CH1 صفر فلا جهد مولد يُقاس. اكتب سعة الموجة الخضراء كما تراها على الشاشة.","Recording refused now: a zero CH1 amplitude gives no generator voltage. Type the green wave amplitude as you see it on the screen.")};
   if(a2<=0)return{refuse:T("التسجيل مرفوض الآن: سعة CH2 صفر فلا تيار يُحسب. اختر مقياس CH2 أصغر حتى تظهر الموجة.","Recording refused now: a zero CH2 amplitude gives no current. Choose a smaller CH2 scale until the wave shows.")};
   var V1=a1*2,I=a2*st.scale/RS,Z=V1/I,cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.f===st.f;}))cause="repeat";
   return{row:{f:st.f,a1:a1,a2:a2,scale:st.scale,I:I,Z:Z,
     counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت سعتيك المكتوبتين عند "+row.f+" Hz فالتيار "+(row.I*1000).toFixed(1)+" mA والمعاوقة "+row.Z.toFixed(1)+" Ω. محسوبة "+ex.gates.rows+" من 6.",
     "You recorded your typed amplitudes at "+row.f+" Hz, giving current "+(row.I*1000).toFixed(1)+" mA and impedance "+row.Z.toFixed(1)+" ohm. Counted "+ex.gates.rows+" of 6.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد: هذا التردد محسوب من قبل. المطلوب: تردد آخر.",
     "You recorded the row but it is excluded: this frequency is already counted. Required: another frequency.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:"Frequency",options:[200,300,400,500,600,700,800,900].map(function(v){
       return{label:v+" Hz",on:st.f===v,sub:st.f===v?"Setting now":""};})
       .concat([{label:st.on?"Generator ON":"Generator OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===8){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       setF(b,[200,300,400,500,600,700,800,900][i],api);api.snd("tap");}},
    {title:"CH2 scale",options:[0.05,0.1,0.5].map(function(v){
       return{label:v+" V/div",on:st.scale===v,sub:st.scale===v?"Scale now":""};}),
     pick:function(i){b.scale=[0.05,0.1,0.5][i];api.paintAll();api.snd("tap");}},
    {title:"Coil in use",lines:[sm.nameEn+" · sense 10 Ω stated",
      "Counted frequencies "+ex.gates.rows+"/6"]}];
 },
 dragStart:function(b,sm,st,p){
   return Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16;},
 dragMove:function(b,sm,st,p,api){
   var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
   ang=Math.max(-135,Math.min(135,ang));
   setF(b,200+(ang+135)/270*700,api);},
 tap:function(b,sm,st,p,api){
   var pads=[[250,0.1],[390,0.5],[530,0.05]];
   for(var i=0;i<pads.length;i++){
     if(p.x>=pads[i][0]&&p.x<=pads[i][0]+130&&p.y>=386&&p.y<=434){
       b.scale=pads[i][1];api.paintAll();api.snd("tap");return;}}
   if(p.x>=36&&p.x<=88&&p.y>=406&&p.y<=450){setF(b,b.f-100,api);return;}
   if(p.x>=128&&p.x<=180&&p.y>=406&&p.y<=450){setF(b,b.f+100,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setF(b,b.f+100,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setF(b,b.f-100,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.f-b.f;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.f,r.a1,r.a2,r.scale];});},
 reportCols:{f:["التردد (Hz)","Frequency (Hz)"],
   a1:["سعة CH1 (قسم)","CH1 amplitude (div)"],
   a2:["سعة CH2 (قسم)","CH2 amplitude (div)"],
   scale:["مقياس CH2 (V/div)","CH2 scale (V/div)"]},
 meta:function(sm,ex){return{coil:sm.key,counted:ex.gates.rows,
   Lext:+ex.L.toFixed(1)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
