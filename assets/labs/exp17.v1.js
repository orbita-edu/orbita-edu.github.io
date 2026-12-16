/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 17 (Kirchhoff's
   laws, electricity retrofit with a slope-extraction redesign,
   2026-12-12). A two-loop network: variable supply E1 in series
   with R1 feeding node X, R2 from X to the common rail, and the
   stated 9 V supply E2 in series with R3 from X to the common
   rail; the three resistor values are stated per set. Stage A:
   the student sweeps E1 from 4 to 14 V, reads the main-branch
   analogue ammeter (0-0.7 A, 0.005 A least count) and types the
   current at at least six settings; I1 against E1 is a straight
   line whose slope is the network conductance
   (1 - (1/R1)/G)/R1 with G = 1/R1+1/R2+1/R3, compared with the
   value computed from the stated resistors. Stage B: at
   E1 = 12 V the student types the two branch currents and the
   three resistor voltages from the meters, and the junction
   rule and both loop rules are checked as closure percentages
   from the typed readings alone. Wrong-but-plausible typed
   values are recorded as typed; only impossible values outside
   a meter range are rejected. Needles carry seeded scatter at
   instrument granularity. Three sets in the hamburger list.
   Workspace labels English; grading out of 100 by deviation.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var E2=9;
var SAMPLES=[
 {key:"a",R1:10,R2:20,R3:30,nameAr:"المجموعة أ",nameEn:"Set A"},
 {key:"b",R1:12,R2:24,R3:48,nameAr:"المجموعة ب",nameEn:"Set B"},
 {key:"c",R1:15,R2:10,R3:25,nameAr:"المجموعة ج",nameEn:"Set C"}];
function solve(sm,E1){
  var G=1/sm.R1+1/sm.R2+1/sm.R3;
  var X=(E1/sm.R1+E2/sm.R3)/G;
  return{X:X,I1:(E1-X)/sm.R1,I2:X/sm.R2,I3:(X-E2)/sm.R3,
    slope:(1-(1/sm.R1)/G)/sm.R1};}
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function disp(v,gran,key,amp){
  return Math.max(0,Math.round((v+sc(key,amp))/gran)*gran);}
function state(b,sm){
  var E1=b.E1==null?4:b.E1,stage=b.stage||"sweep",on=!!b.on;
  var sol=solve(sm,on?E1:0);
  var k="17|"+sm.key+"|"+E1;
  return{E1:E1,stage:stage,on:on,sol:sol,
    dI1:on?disp(sol.I1,0.005,k+"i1",0.0025):0,
    dI2:on?disp(Math.abs(sol.I2),0.005,k+"i2",0.0025):0,
    dI3:on?disp(Math.abs(sol.I3),0.005,k+"i3",0.0025):0,
    dV1:on?disp(Math.abs(sol.I1*sm.R1),0.1,k+"v1",0.05):0,
    dV2:on?disp(Math.abs(sol.X),0.1,k+"v2",0.05):0,
    dV3:on?disp(Math.abs(sol.I3*sm.R3),0.1,k+"v3",0.05):0};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var sweep=counted.filter(function(r){return r.kind==="sweep";});
  var closure=counted.filter(function(r){return r.kind==="closure";});
  var pts=sweep.map(function(r){return{x:r.E1,y:r.I1};})
    .sort(function(a,b){return a.x-b.x;});
  var span=sweep.length?Math.max.apply(null,sweep.map(function(r){return r.E1;}))
    -Math.min.apply(null,sweep.map(function(r){return r.E1;})):0;
  var gates={sweep:sweep.length,span:span,closure:closure.length};
  if(sweep.length<6||span<8||closure.length<1)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var n=pts.length,sx=0,sy=0,sxx=0,sxy=0;
  pts.forEach(function(p){sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y;});
  var d=n*sxx-sx*sx,slope=(n*sxy-sx*sy)/d,inter=(sy-slope*sx)/n;
  var trueSlope=solve(sm,12).slope;
  var errSlope=Math.abs(slope-trueSlope)/trueSlope*100;
  var c=closure[closure.length-1];
  var sol12=solve(sm,12);
  var i3signed=sol12.I3<0?-c.I3:c.I3;
  var junc=Math.abs(c.I1-(c.I2+i3signed))/Math.max(0.01,c.I1)*100;
  var loop1=Math.abs(12-(c.V1+c.V2))/12*100;
  /* Second loop, from the typed magnitudes: at E1 = 12 V the
     node sits below E2 for every set, so V2 plus the magnitude
     V3 closes on E2 = 9 V. */
  var loop2=Math.abs(E2-(c.V2+c.V3))/E2*100;
  var err=Math.max(errSlope,junc,loop1,loop2);
  var xrows=[
   ["ميل خط I1 ضد E1","Slope of the I1 against E1 line",
    "slope = "+slope.toFixed(4)+" A/V"],
   ["موصلية الشبكة من المقاومات المعلنة","Network conductance from the stated resistors",
    "(1-(1/R1)/G)/R1 = "+trueSlope.toFixed(4)+" A/V · deviation "+errSlope.toFixed(2)+"%"],
   ["إغلاق الوصلة من قراءاتك، وI3 يدخل العقدة فيُطرح مقداره","Junction closure from your readings, with I3 entering the node so its magnitude is subtracted",
    "I1 = "+c.I1.toFixed(3)+" A · I2+I3 = "+(c.I2+i3signed).toFixed(3)+" A · "+junc.toFixed(2)+"%"],
   ["إغلاق الحلقة الأولى","First loop closure",
    "V1+V2 = "+(c.V1+c.V2).toFixed(1)+" V against E1 = 12 V · "+loop1.toFixed(2)+"%"],
   ["إغلاق الحلقة الثانية","Second loop closure",
    "V2+V3 = "+(c.V2+c.V3).toFixed(1)+" V against E2 = 9 V · "+loop2.toFixed(2)+"%"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:inter},slope:slope,err:err,xrows:xrows,
    result:{sym:"slope",value:+slope.toFixed(4),unit:"A/V",
      accepted:+trueSlope.toFixed(4),errPct:err},
    explainAr:"مسحت جهد المصدر E1 من 4 إلى 14 V وكتبت تيار الفرع الرئيسي بنفسك عند ست درجات على الأقل، فخرج ميل خط I1 ضد E1 بموصلية الشبكة "+slope.toFixed(4)+" A/V مقابل المحسوبة من المقاومات المعلنة "+trueSlope.toFixed(4)+" A/V، ثم أغلقت الوصلة والحلقة بقراءاتك عند 12 V. الدرس: قانونا كيرشوف ليسا حفظًا بل محاسبة: التيار لا يضيع عند وصلة والجهد لا يضيع حول حلقة.",
    explainEn:"You swept the supply E1 from 4 to 14 V and typed the main-branch current yourself at at least six settings. The slope of I1 against E1 gave the network conductance "+slope.toFixed(4)+" A/V against "+trueSlope.toFixed(4)+" A/V computed from the stated resistors, and your readings at 12 V closed the junction and the loop. The lesson: Kirchhoff's laws are accounting, not memorisation: current is not lost at a junction and voltage is not lost around a loop."};
}
var KNOB={cx:104,cy:330,r:42};
function scene(b,sm,st){
  var s=EK.room("e17");
  s+=EK.meterAnalog({p:"e17",x:250,y:18,w:200,h:152,value:st.dI1,max:0.7,
    label:"AMMETER I1",sub:"Main branch · 0-0.7 A",
    fmt:function(v){return v.toFixed(1);}});
  var m2=b.meter2||"V2";
  var m2map={I2:[st.dI2,0.7,"AMMETER I2","Branch R2 · 0-0.7 A",1],
    I3:[st.dI3,0.7,"AMMETER I3","Branch R3 · 0-0.7 A",1],
    V1:[st.dV1,15,"VOLTMETER V1","Across R1 · 0-15 V",0],
    V2:[st.dV2,15,"VOLTMETER V2","Across R2 · 0-15 V",0],
    V3:[st.dV3,15,"VOLTMETER V3","Across R3 · 0-15 V",0]};
  var mm=st.stage==="closure"?(m2map[m2]||m2map.V2):m2map.I2;
  s+=EK.meterAnalog({p:"e17",x:478,y:18,w:200,h:152,
    value:mm[0],max:mm[1],label:mm[2],sub:mm[3],
    fmt:function(v){return v.toFixed(mm[4]);}});
  s+=EK.counter({p:"e17",x:36,y:18,w:186,h:96,value:st.E1.toFixed(0)+" V",
    label:"SUPPLY E1 SETTING",sub:"E2 = 9 V stated"});
  s+=EK.board({p:"e17",x:238,y:196,w:452,h:118});
  s+=EK.resistor({p:"e17",x:330,y:232,w:96,label:"R1 = "+sm.R1+" Ω"});
  s+=EK.resistor({p:"e17",x:500,y:232,w:96,label:"R2 = "+sm.R2+" Ω"});
  s+=EK.resistor({p:"e17",x:500,y:292,w:96,label:"R3 = "+sm.R3+" Ω"});
  s+='<circle cx="430" cy="232" r="7" fill="#f5c542" stroke="#7a5510"/>'
    +'<text x="430" y="214" text-anchor="middle" font-size="12" font-weight="800" fill="#f5c542">X</text>'
    +'<line x1="430" y1="232" x2="430" y2="292" stroke="#9fb0bd" stroke-width="2.6"/>';
  s+=EK.psu({p:"e17",x:28,y:196,w:152,h:92,on:st.on,label:"SUPPLY E1"});
  s+=EK.knob({p:"e17",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:-135+270*(st.E1-4)/10,label:"DRAG: E1 4-14 V",labelW:180});
  s+=EK.capturePad({p:"e17",x:250,y:340,w:170,h:50,
    label:"STAGE A: SWEEP",on:st.stage==="sweep"});
  s+=EK.capturePad({p:"e17",x:432,y:340,w:170,h:50,
    label:"STAGE B: CLOSURE",on:st.stage==="closure"});
  s+=EK.capturePad({p:"e17",x:614,y:340,w:76,h:50,
    label:st.on?"ON":"OFF",on:st.on});
  s+=EK.plate({p:"e17",x:364,y:402,w:220,
    text:st.stage==="sweep"?"SWEEP E1 · TYPE I1":"AT E1 = 12 V · TYPE 5 READINGS"});
  s+=EK.pads({p:"e17",minus:{x:250,y:430,w:52,h:44},plus:{x:382,y:430,w:52,h:44}});
  s+=EK.plate({p:"e17",x:250,y:480,w:184,text:"E1 STEP 1 V"});
  return s;
}
function setE1(b,v,api){
  var nv=Math.max(4,Math.min(14,Math.round(v)));
  if(nv===b.E1)return;b.E1=nv;api.paintAll();
}
var spec={
 n:17,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.E1=4;b.stage="sweep";b.on=false;},
 onSwitch:function(b){b.E1=4;b.stage="sweep";b.on=false;},
 sceneAria:function(){return T("مساحة عمل كيرشوف: امسح جهد المصدر E1 واكتب تيار الفرع الرئيسي بنفسك، ثم عند 12 V اكتب تياري الفرعين وجهود المقاومات الثلاث لإغلاق الوصلة والحلقات",
  "The Kirchhoff workspace: sweep supply E1 and type the main-branch current yourself, then at 12 V type the two branch currents and three resistor voltages to close the junction and loops");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Stage","E1 (V)","I1 (A)","I2 (A)","I3 (A)","V1 (V)","V2 (V)","V3 (V)","Status",""],
 tableIntroEn:function(){return ", your typed meter readings. Stage A needs at least six sweep rows spanning at least 8 V; stage B one closure row at E1 = 12 V.";},
 graphIntroEn:function(){return " : main-branch current against supply E1 with the best-fit line";},
 graph:{prefix:"e17G",xAr:"جهد المصدر E1 (V)",xEn:"Supply E1 (V)",
   yAr:"تيار الفرع الرئيسي I1 (A)",yEn:"Main-branch current I1 (A)",
   xMin:0,xMax:15,yMin:0,yMax:0.6,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(1);}},
 rowCells:function(r,i){
   if(r.kind==="sweep")return[i+1,"A sweep",r.E1.toFixed(0),
     r.I1.toFixed(3),"-","-","-","-","-"];
   return[i+1,"B closure","12",r.I1.toFixed(3),r.I2.toFixed(3),
     r.I3.toFixed(3),r.V1.toFixed(1),r.V2.toFixed(1),r.V3.toFixed(1)];},
 causeText:function(c){
   if(c==="repeat")return "repeated E1 setting, already counted";
   return "excluded";},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ست قراءات مسح على الأقل بمدى 8 V على الأقل وصف إغلاق واحد عند 12 V: مسحك الآن "+g.sweep+" من 6 بمدى "+g.span.toFixed(0)+" V والإغلاق "+g.closure+" من 1.",
     "The extraction opens after at least six sweep readings spanning at least 8 V plus one closure row at 12 V: your sweep now is "+g.sweep+" of 6 spanning "+g.span.toFixed(0)+" V and closure "+g.closure+" of 1.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("قراءات المسح ","Sweep readings ")+g.sweep+"/6",g.sweep>=6],
   [T("مدى E1 ","E1 span ")+g.span.toFixed(0)+" V / 8 V",g.span>=8],
   [T("صف الإغلاق ","Closure row ")+g.closure+"/1",g.closure>=1],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("مسح ","sweep ")+ex.gates.sweep+"/6";},
 recLabel:function(b,sm,st){
   return st.stage==="sweep"?"Record I1":"Record closure readings";},
 readout:function(b,sm,st){return "E1 = "+st.E1.toFixed(0)
   +" V · E2 = 9 V · "+(st.on?"ON":"OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: المسح والإغلاق كاملان والميل جاهز.","Step: the sweep and closure are complete and the slope is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء.","Open Graph and extraction and press Finish.");}
   else if(!st.on){step=T("الخطوة: المصدر مطفأ.","Step: the supply is off.");
     next=T("شغّله من وسادة ON ثم امسح E1 بالبكرة.","Switch it on from the ON pad, then sweep E1 with the knob.");}
   else if(st.stage==="sweep"){step=T("الخطوة: E1 مضبوط على "+st.E1.toFixed(0)+" V وإبرة I1 تستجيب.","Step: E1 is set to "+st.E1.toFixed(0)+" V and the I1 needle responds.");
     next=T("اقرأ الأميتر وسجّل واكتب التيار بنفسك، من 4 إلى 14 V.","Read the ammeter, record and type the current yourself, from 4 to 14 V.");}
   else{step=T("الخطوة: مرحلة الإغلاق عند E1 = 12 V.","Step: the closure stage at E1 = 12 V.");
     next=T("سجّل واكتب قراءات I1 وI2 وI3 وV1 وV2 وV3 كما تراها على العدادات.","Record and type I1, I2, I3, V1, V2 and V3 as you see them on the meters.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · مسح "," rows · sweep ")+ex.gates.sweep+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل المصدر وامسح E1 من 4 إلى 14 V كاتبًا تيار الفرع الرئيسي بنفسك، ثم انتقل للإغلاق عند 12 V.",
   "Switch the supply on and sweep E1 from 4 to 14 V typing the main-branch current yourself, then move to the closure at 12 V.");},
 keypad:function(b,sm,st){
   if(!st.on)return null;
   if(st.stage==="sweep")return[{title:"Ammeter I1 reading",unit:"A",
     min:0,max:0.7,
     hint:T("اقرأ إبرة أميتر الفرع الرئيسي لأقرب 0.005 A واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the main-branch ammeter needle to the nearest 0.005 A and type it yourself; it is recorded as typed.")}];
   return[
    {title:"I1 reading",unit:"A",min:0,max:0.7,hint:T("تيار الفرع الرئيسي من أميتره.","Main-branch current from its ammeter.")},
    {title:"I2 reading",unit:"A",min:0,max:0.7,hint:T("تيار فرع R2 من أميتره.","Current of the R2 branch from its ammeter.")},
    {title:"I3 reading",unit:"A",min:0,max:0.7,hint:T("تيار فرع R3 من أميتره، بالمقدار.","Current of the R3 branch from its ammeter, as a magnitude.")},
    {title:"V1 reading",unit:"V",min:0,max:15,hint:T("جهد R1 من الفولتميتر عبرها.","Voltage of R1 from the voltmeter across it.")},
    {title:"V2 reading",unit:"V",min:0,max:15,hint:T("جهد R2 من الفولتميتر عبرها.","Voltage of R2 from the voltmeter across it.")},
    {title:"V3 reading",unit:"V",min:0,max:15,hint:T("جهد R3 من الفولتميتر عبرها، بالمقدار.","Voltage of R3 from the voltmeter across it, as a magnitude.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: المصدر مطفأ فلا تيارات تُقاس. شغّله أولًا.","Recording refused now: the supply is off, so there are no currents to measure. Switch it on first.")};
   if(st.stage==="sweep"){
     var I1=vals?vals[0]:st.dI1,cause=null;
     if(sm.rows.some(function(r){return r.counted&&r.kind==="sweep"&&r.E1===st.E1;}))cause="repeat";
     return{row:{kind:"sweep",E1:st.E1,I1:I1,counted:!cause,cause:cause}};
   }
   if(st.E1!==12)return{refuse:T("التسجيل مرفوض الآن: صف الإغلاق يُقاس عند E1 = 12 V بالضبط. اضبط البكرة على 12 V أولًا.","Recording refused now: the closure row is measured at exactly E1 = 12 V. Set the knob to 12 V first.")};
   var v=vals||[st.dI1,st.dI2,st.dI3,st.dV1,st.dV2,st.dV3];
   return{row:{kind:"closure",E1:12,I1:v[0],I2:v[1],I3:v[2],
     V1:v[3],V2:v[4],V3:v[5],counted:true,cause:null}};
 },
 countedText:function(row,ex){
   return row.kind==="sweep"
     ?T("سجّلت تيارك المكتوب I1 = "+row.I1.toFixed(3)+" A عند E1 = "+row.E1.toFixed(0)+" V. مسح "+ex.gates.sweep+" من 6.",
       "You recorded your typed current I1 = "+row.I1.toFixed(3)+" A at E1 = "+row.E1.toFixed(0)+" V. Sweep "+ex.gates.sweep+" of 6.")
     :T("سجّلت قراءات الإغلاق الست كما كتبتها عند 12 V؛ الوصلة والحلقتان تُفحصان منها.",
       "You recorded the six closure readings as typed at 12 V; the junction and both loops are checked from them.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد: درجة E1 هذه محسوبة في المسح من قبل. المطلوب: درجة أخرى.",
     "You recorded the row but it is excluded: this E1 setting is already counted in the sweep. Required: another setting.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:"Stage",options:[
       {label:"A: Sweep E1",on:st.stage==="sweep",sub:ex.gates.sweep+"/6"},
       {label:"B: Closure at 12 V",on:st.stage==="closure",sub:ex.gates.closure+"/1"}],
     pick:function(i){b.stage=i===0?"sweep":"closure";
       if(i===1)b.E1=12;api.paintAll();api.snd("tap");}},
    {title:"Supply E1",options:[4,6,8,10,12,14].map(function(v){
       return{label:v+" V",on:st.E1===v,sub:st.E1===v?"Setting now":""};})
       .concat([{label:st.on?"Power ON":"Power OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===6){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       setE1(b,[4,6,8,10,12,14][i],api);api.snd("tap");}},
    {title:"Right meter (closure)",options:["I2","I3","V1","V2","V3"].map(function(k){
       return{label:k+" meter",on:(b.meter2||"V2")===k,
         sub:(b.meter2||"V2")===k?"Showing now":"Tap to show"};}),
     pick:function(i){b.meter2=["I2","I3","V1","V2","V3"][i];api.paintAll();api.snd("tap");}},
    {title:"Set in use",lines:[sm.nameEn+" · R1 "+sm.R1+" Ω · R2 "
      +sm.R2+" Ω · R3 "+sm.R3+" Ω · E2 9 V"]}];
 },
 dragStart:function(b,sm,st,p){
   return Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16;},
 dragMove:function(b,sm,st,p,api){
   var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
   ang=Math.max(-135,Math.min(135,ang));
   setE1(b,4+(ang+135)/270*10,api);},
 tap:function(b,sm,st,p,api){
   if(p.y>=340&&p.y<=390){
     if(p.x>=250&&p.x<=420){b.stage="sweep";api.paintAll();api.snd("tap");return;}
     if(p.x>=432&&p.x<=602){b.stage="closure";b.E1=12;api.paintAll();api.snd("tap");
       api.hint(T("انتقلت للإغلاق وضبطت E1 على 12 V: سجّل القراءات الست.","You moved to the closure with E1 set to 12 V: record the six readings."));return;}
     if(p.x>=614&&p.x<=690){b.on=!b.on;api.paintAll();api.snd("tap");return;}
   }
   if(p.x>=250&&p.x<=302&&p.y>=430&&p.y<=474){setE1(b,b.E1-1,api);return;}
   if(p.x>=382&&p.x<=434&&p.y>=430&&p.y<=474){setE1(b,b.E1+1,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setE1(b,b.E1+1,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setE1(b,b.E1-1,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){
   return (a.kind===b.kind?a.E1-b.E1:(a.kind==="sweep"?-1:1));});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.kind,r.E1,r.I1];});},
 reportCols:{kind:["المرحلة","Stage"],E1:["E1 (V)","E1 (V)"],
   I1:["I1 (A)","I1 (A)"]},
 meta:function(sm,ex){return{set:sm.key,sweep:ex.gates.sweep,
   slopeExt:+ex.slope.toFixed(4)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
