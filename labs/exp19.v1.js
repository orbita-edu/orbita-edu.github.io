/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 19 (electrical
   power, electricity retrofit, 2026-12-12). A small lamp of
   hidden resistance and stated rated voltage 12 V on a variable
   DC supply behind a knife switch, analogue voltmeter across
   the lamp alone (0-15 V, 0.1 V) and analogue ammeter in series
   (0-1 A, 0.01 A). The student closes the switch, sets the
   supply step by step with the knob, reads both needles and
   types the readings on the custom keypad; wrong-but-plausible
   typed values are recorded as typed, only impossible values
   outside a meter range are rejected. Needles carry seeded
   scatter at instrument granularity, and the bulb glow follows
   the true power. The tungsten filament is NOT a fixed resistor:
   at working temperature it cools mainly by radiation, so the
   dissipated power follows the Stefan-Boltzmann law P ~ T^4
   while tungsten resistivity grows as about T^1.2. Combining
   V^2 = P R gives I proportional to V^0.54, the measured law of
   real tungsten lamps, and a hot-to-cold resistance ratio of
   about 14 (2700 K against 293 K). Aim: at least six counted
   rows spread over the range (V <= 4 V and V >= 10 V); log I
   against log V from the typed readings is a straight line of
   slope about 0.54, and reading it at the rated 12 V gives the
   rated current, the hot resistance and the rated power.
   Three lamps
   in the hamburger sample list. Labels English; grading /100.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
/* R is the HOT resistance at the rated 12 V. Radiation cooling
   P ~ T^4 with tungsten resistivity ~ T^1.2 gives, with
   theta = T/Thot, V^2 = 144 theta^5.2 and R = Rhot theta^1.2,
   hence I ~ V^0.54 as in a real lamp. The cold floor theta0 =
   293/2700 keeps the true cold resistance Rhot/14 at tiny V. */
var SAMPLES=[
 {key:"a",R:24,nameAr:"المصباح أ",nameEn:"Lamp A"},
 {key:"b",R:36,nameAr:"المصباح ب",nameEn:"Lamp B"},
 {key:"c",R:48,nameAr:"المصباح ج",nameEn:"Lamp C"}];
function filament(sm){return{Pr:144/sm.R};}
function lampR(sm,Vs){
  var th=Vs>0?Math.pow(Vs/12,2/5.2):0;
  th=Math.max(th,293/2700);
  return sm.R*Math.pow(th,1.2);}
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function state(b,sm){
  var Vs=b.Vs==null?0:b.Vs,on=!!b.on;
  var Rnow=lampR(sm,Vs);
  var I=on?Vs/Rnow:0,V=on?Vs:0;
  var dV=Math.max(0,Math.round((V+sc("19v|"+sm.key+"|"+Vs,0.05))/0.1)*0.1);
  var dI=Math.max(0,Math.round((I+sc("19i|"+sm.key+"|"+Vs,0.005))/0.01)*0.01);
  return{Vs:Vs,on:on,V:V,I:I,dV:on?dV:0,dI:on?dI:0,
    glow:on?Math.min(1,(Vs*I)/filament(sm).Pr):0,Rnow:Rnow};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.filter(function(r){return r.I>0&&r.V>0;})
    .map(function(r){return{x:Math.log10(r.V),y:Math.log10(r.I)};})
    .sort(function(a,b){return a.x-b.x;});
  var low=counted.some(function(r){return r.V<=4;});
  var high=counted.some(function(r){return r.V>=10;});
  var gates={rows:counted.length,low:low,high:high};
  if(counted.length<6||!low||!high)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var n=pts.length,sx=0,sy=0,sxy=0,sxx=0;
  pts.forEach(function(p){sx+=p.x;sy+=p.y;sxy+=p.x*p.y;sxx+=p.x*p.x;});
  var den=n*sxx-sx*sx,slope=den?(n*sxy-sx*sy)/den:0;
  var inter=(sy-slope*sx)/n;
  /* read the log-log line at the rated 12 V */
  var Irated=Math.pow(10,inter+slope*Math.log10(12));
  var R=12/Irated;
  var Prated=12*Irated;
  var err=Math.abs(R-sm.R)/sm.R*100;
  var xrows=[
   ["ميل خط log I ضد log V: أس قانون المصباح","Slope of the log I against log V line: the lamp-law exponent",
    "slope = "+slope.toFixed(3)+" (radiation model 0.54, fixed resistor 1.00)"],
   ["قراءة الخط عند الجهد المقنن 12 V","Reading the line at the rated voltage 12 V",
    "I(rated) = "+Irated.toFixed(3)+" A, R(hot) = 12/I = "+R.toFixed(1)+" Ω (accepted "+sm.R+" Ω, deviation "+err.toFixed(2)+"%)"],
   ["القدرة المقننة عند 12 V","Rated power at 12 V",
    "P = 12 x I(rated) = "+Prated.toFixed(2)+" W"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:inter},R:R,Irated:Irated,Prated:Prated,err:err,xrows:xrows,
    result:{sym:"R",value:+R.toFixed(1),unit:"Ω",accepted:sm.R,errPct:err},
    explainAr:"أغلقت المفتاح ورفعت المصدر درجة درجة وكتبت قراءتي العدادين بنفسك عند ست درجات على الأقل، فاستقام رسم log I ضد log V بميل "+slope.toFixed(2)+"، وقراءته عند 12 V أعطت التيار المقنن "+Irated.toFixed(3)+" A والمقاومة الساخنة "+R.toFixed(1)+" Ω والقدرة المقننة "+Prated.toFixed(2)+" W. الدرس: فتيلة التنجستن ليست مقاومة ثابتة؛ تبرد بالإشعاع فتتبع قدرتها T⁴ وتزيد مقاومتها نحو 14 ضعفا من البارد إلى الساخن، فينمو التيار كـ V^0.54 لا كـ V كما في المقاومة الثابتة.",
    explainEn:"You closed the switch, raised the supply step by step and typed both meter readings yourself at at least six settings. The log I against log V plot straightened with slope "+slope.toFixed(2)+", and reading it at 12 V gave the rated current "+Irated.toFixed(3)+" A, the hot resistance "+R.toFixed(1)+" ohm and the rated power "+Prated.toFixed(2)+" W. The lesson: a tungsten filament is not a fixed resistor; it cools by radiation, its power following T^4, and its resistance climbs about fourteenfold from cold to hot, so current grows as V^0.54, not as V as it would for a fixed resistor."};
}
var KNOB={cx:104,cy:330,r:42};
function scene(b,sm,st){
  var s=EK.room("e19");
  s+=EK.meterAnalog({p:"e19",x:250,y:18,w:200,h:152,value:st.dV,max:15,
    label:"VOLTMETER",sub:"Across lamp · 0-15 V",
    fmt:function(v){return v.toFixed(0);}});
  s+=EK.meterAnalog({p:"e19",x:478,y:18,w:200,h:152,value:st.dI,max:1,
    label:"AMMETER",sub:"In series · 0-1 A",
    fmt:function(v){return v.toFixed(1);}});
  s+=EK.counter({p:"e19",x:36,y:18,w:186,h:96,value:st.Vs.toFixed(1)+" V",
    label:"SUPPLY SETTING",sub:"Lamp rated voltage 12 V"});
  s+=EK.board({p:"e19",x:238,y:196,w:452,h:118});
  s+=EK.bulb({p:"e19",x:464,y:248,glow:st.glow,
    label:sm.nameEn+" · filament R rises as it heats"});
  s+=EK.cable({x1:150,y1:330,x2:400,y2:270,sag:14,col:"#a34a38"});
  s+=EK.cable({x1:530,y1:270,x2:640,y2:330,sag:14,col:"#3d4650"});
  s+=EK.psu({p:"e19",x:28,y:196,w:152,h:92,on:st.on,label:"DC SUPPLY"});
  s+=EK.knob({p:"e19",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:-135+270*st.Vs/15,label:"DRAG: SUPPLY VOLTAGE",labelW:180});
  s+=EK.capturePad({p:"e19",x:566,y:340,w:124,h:48,
    label:st.on?"SWITCH: CLOSED":"SWITCH: OPEN",on:st.on});
  s+=EK.plate({p:"e19",x:566,y:396,w:124,text:"TAP THE SWITCH"});
  s+=EK.pads({p:"e19",minus:{x:250,y:406,w:52,h:44},plus:{x:382,y:406,w:52,h:44}});
  s+=EK.plate({p:"e19",x:250,y:456,w:184,text:"FINE STEP 0.5 V"});
  return s;
}
function setVs(b,v,api){
  var nv=Math.max(0,Math.min(15,Math.round(v/0.5)*0.5));
  if(nv===b.Vs)return;b.Vs=nv;api.paintAll();
}
var spec={
 n:19,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.Vs=0;b.on=false;},
 onSwitch:function(b){b.Vs=0;b.on=false;},
 sceneAria:function(){return T("مساحة عمل القدرة: أغلق مفتاح السكين، واسحب بكرة المصدر، واقرأ الفولتميتر والأميتر التناظريين واكتب قراءتيك بنفسك، ولاحظ سطوع المصباح",
  "The power workspace: close the knife switch, drag the supply knob, read the analogue voltmeter and ammeter and type your own readings, watching the lamp brightness");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Supply setting (V)","Voltage V (V)","Current I (A)","P = V·I (W)","R = V/I (Ω)","Status",""],
 tableIntroEn:function(){return ", your typed readings; power and filament resistance are computed from them. At least six counted rows including V at most 4 V and V at least 10 V.";},
 graphIntroEn:function(){return " : log current against log voltage with the best-fit line";},
 graph:{prefix:"e19G",xAr:"log₁₀ V (V بالفولت)",xEn:"log10 V (V in volts)",
   yAr:"log₁₀ I (I بالأمبير)",yEn:"log10 I (I in amperes)",xMin:-0.5,xMax:1.2,yMin:-1.5,yMax:0,
   xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(1);}},
 rowCells:function(r,i){return[i+1,r.Vs.toFixed(1),r.V.toFixed(1),
   r.I.toFixed(2),(r.V*r.I).toFixed(2),r.I>0?(r.V/r.I).toFixed(1):"—"];},
 causeText:function(c){
   if(c==="repeat")return "repeated setting, already counted";
   return "excluded";},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ست قراءات محسوبة على الأقل منها واحدة عند 4 V أو أقل وأخرى عند 10 V أو أكثر: قراءاتك الآن "+g.rows+" من 6.",
     "The extraction opens after at least six counted readings including one at V at most 4 V and one at V at least 10 V: your readings now are "+g.rows+" of 6.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("قراءات محسوبة ","Counted readings ")+g.rows+"/6",g.rows>=6],
   [T("قراءة واطية V ≤ 4 V","Low reading V ≤ 4 V"),g.low],
   [T("قراءة عالية V ≥ 10 V","High reading V ≥ 10 V"),g.high],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("قراءات ","readings ")+ex.gates.rows+"/6";},
 recLabel:function(){return "Record reading";},
 readout:function(b,sm,st){return "Supply "+st.Vs.toFixed(1)
   +" V · Switch "+(st.on?"CLOSED":"OPEN");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: قراءاتك كاملة وخط الفتيلة جاهز.","Step: your readings are complete and the filament line is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء.","Open Graph and extraction and press Finish.");}
   else if(!st.on){step=T("الخطوة: المفتاح مفتوح والمصباح مطفأ.","Step: the switch is open and the lamp is dark.");
     next=T("المس وسادة المفتاح لإغلاقه، ثم ارفع المصدر بالبكرة.","Tap the switch pad to close it, then raise the supply with the knob.");}
   else{step=T("الخطوة: المصدر "+st.Vs.toFixed(1)+" V والمصباح يضيء بقدرته الحالية.","Step: the supply is "+st.Vs.toFixed(1)+" V and the lamp glows at its present power.");
     next=T("اقرأ العدادين وسجّل واكتب قراءتيك، ووزّع درجاتك على المدى كله.","Read both meters, record and type your readings, spreading your settings over the whole range.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.rows+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("أغلق المفتاح وارفع المصدر درجة درجة من 2 V إلى 12 V، كاتبًا قراءتي الفولتميتر والأميتر بنفسك عند كل درجة.",
   "Close the switch and raise the supply step by step from 2 V to 12 V, typing the voltmeter and ammeter readings yourself at every step.");},
 keypad:function(b,sm,st){
   if(!st.on||st.Vs<=0)return null;
   return[
    {title:"Voltmeter reading",unit:"V",min:0,max:15,
     hint:T("اقرأ إبرة الفولتميتر لأقرب 0.1 V واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the voltmeter needle to the nearest 0.1 V and type it yourself; it is recorded as typed.")},
    {title:"Ammeter reading",unit:"A",min:0,max:1,
     hint:T("اقرأ إبرة الأميتر لأقرب 0.01 A واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the ammeter needle to the nearest 0.01 A and type it yourself; it is recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: المفتاح مفتوح فلا تيار في المصباح. أغلقه أولًا.","Recording refused now: the switch is open, so no current flows in the lamp. Close it first.")};
   if(st.Vs<=0)return{refuse:T("التسجيل مرفوض الآن: جهد المصدر صفر. ارفع البكرة أولًا.","Recording refused now: the supply voltage is zero. Raise the knob first.")};
   if(st.Vs>12)return{refuse:T("التسجيل مرفوض الآن: تجاوزت الجهد المقنن للمصباح 12 V. اخفض المصدر إلى 12 V أو أقل قبل التسجيل.","Recording refused now: you passed the lamp's rated voltage of 12 V. Lower the supply to 12 V or less before recording.")};
   var V=vals?vals[0]:st.dV,I=vals?vals[1]:st.dI;
   var cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.Vs===st.Vs;}))cause="repeat";
   return{row:{Vs:st.Vs,V:V,I:I,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت قراءتيك: V = "+row.V.toFixed(1)+" V و I = "+row.I.toFixed(2)+" A فالقدرة "+(row.V*row.I).toFixed(2)+" W. محسوبة "+ex.gates.rows+" من 6.",
     "You recorded your typed readings: V = "+row.V.toFixed(1)+" V and I = "+row.I.toFixed(2)+" A, so the power is "+(row.V*row.I).toFixed(2)+" W. Counted "+ex.gates.rows+" of 6.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد: هذه الدرجة محسوبة من قبل. المطلوب: درجة مصدر أخرى.",
     "You recorded the row but it is excluded: this setting is already counted. Required: another supply setting.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:"Supply voltage",options:[2,4,6,8,10,12].map(function(v){
       return{label:v.toFixed(1)+" V",on:st.Vs===v,sub:st.Vs===v?"Setting now":""};})
       .concat([{label:st.on?"Switch CLOSED":"Switch OPEN",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===6){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       setVs(b,[2,4,6,8,10,12][i],api);api.snd("tap");}},
    {title:"Lamp in use",lines:[sm.nameEn+" · rated 12 V",
      "Counted readings "+ex.gates.rows+"/6"]}];
 },
 dragStart:function(b,sm,st,p){
   return Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16;},
 dragMove:function(b,sm,st,p,api){
   var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
   ang=Math.max(-135,Math.min(135,ang));
   setVs(b,(ang+135)/270*15,api);},
 tap:function(b,sm,st,p,api){
   if(p.x>=566&&p.x<=690&&p.y>=340&&p.y<=388){
     b.on=!b.on;api.paintAll();api.snd("tap");
     api.hint(b.on?T("أغلقت المفتاح: المصباح يضيء والإبرتان تستجيبان.","You closed the switch: the lamp glows and both needles respond.")
       :T("فتحت المفتاح: انطفأ المصباح وقراءاتك محفوظة.","You opened the switch: the lamp went dark and your readings are kept."));
     return;}
   if(p.x>=250&&p.x<=302&&p.y>=406&&p.y<=450){setVs(b,b.Vs-0.5,api);return;}
   if(p.x>=382&&p.x<=434&&p.y>=406&&p.y<=450){setVs(b,b.Vs+0.5,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setVs(b,b.Vs+0.5,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setVs(b,b.Vs-0.5,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.V-b.V;});},
 reportRows:function(rows){return rows.map(function(r){return[r.Vs,r.V,r.I];});},
 reportCols:{Vs:["إعداد المصدر (V)","Supply setting (V)"],
   V:["الجهد V (V)","Voltage V (V)"],I:["التيار I (A)","Current I (A)"]},
 meta:function(sm,ex){return{lamp:sm.key,counted:ex.gates.rows,
   Rext:+ex.R.toFixed(1),Prated:+ex.Prated.toFixed(2)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
