/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 12 (series and
   parallel connections, electricity retrofit, 2026-12-12).
   A pair of hidden resistors is measured four ways on one board:
   R1 alone, R2 alone, the pair in series and the pair in
   parallel, the brass link position being the connection. At
   every setting the student reads the analogue voltmeter across
   the measured combination (0-15 V, 0.1 V) and the analogue
   ammeter in the main line (0-1 A, 0.01 A) and types both
   readings on the custom keypad; wrong-but-plausible typed
   values are recorded as typed, only impossible values outside
   a meter range are rejected. Needles carry seeded scatter at
   instrument granularity. Aim: at least three counted rows in
   each of the four connections (twelve readings), each
   connection's resistance from the slope of its V against I
   line, and the measured series and parallel totals compared
   with R1+R2 and R1 R2/(R1+R2) computed from the student's own
   individual slopes. Three pairs in the hamburger sample list.
   Workspace labels English in both modes; grading out of 100.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var SAMPLES=[
 {key:"a",R1:22,R2:33,nameAr:"الزوج أ",nameEn:"Pair A"},
 {key:"b",R1:47,R2:68,nameAr:"الزوج ب",nameEn:"Pair B"},
 {key:"c",R1:33,R2:100,nameAr:"الزوج ج",nameEn:"Pair C"}];
var MODES=["r1","r2","series","parallel"];
var MODE_EN={r1:"R1 alone",r2:"R2 alone",series:"Series",parallel:"Parallel"};
function req(sm,mode){
  if(mode==="r1")return sm.R1;if(mode==="r2")return sm.R2;
  if(mode==="series")return sm.R1+sm.R2;
  return sm.R1*sm.R2/(sm.R1+sm.R2);}
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function state(b,sm){
  var Vs=b.Vs==null?0:b.Vs,mode=b.mode||"r1",on=!!b.on;
  var range=b.range==null?1:b.range,lc=range/100;
  var R=req(sm,mode),I=on?Vs/R:0,V=on?Vs:0;
  var dV=Math.max(0,Math.round((V+sc("12v|"+sm.key+"|"+mode+"|"+Vs,0.05))/0.1)*0.1);
  var dI=Math.max(0,Math.round((I+sc("12i|"+sm.key+"|"+mode+"|"+Vs+"|"+range,lc/2))/lc)*lc);
  return{Vs:Vs,mode:mode,on:on,range:range,lc:lc,V:V,I:I,dV:on?dV:0,dI:on?dI:0};
}
function slopeOf(rows){
  var sxy=0,sxx=0;rows.forEach(function(r){sxy+=r.I*r.V;sxx+=r.I*r.I;});
  return sxx>0?sxy/sxx:0;}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var by={};MODES.forEach(function(m){
    by[m]=counted.filter(function(r){return r.mode===m;});});
  var gates={r1:by.r1.length,r2:by.r2.length,series:by.series.length,
    parallel:by.parallel.length,total:counted.length};
  var pts=by.series.map(function(r){return{x:r.I,y:r.V};})
    .sort(function(a,b){return a.x-b.x;});
  if(MODES.some(function(m){return by[m].length<3;}))
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var R1=slopeOf(by.r1),R2=slopeOf(by.r2),
      Rs=slopeOf(by.series),Rp=slopeOf(by.parallel);
  var predS=R1+R2,predP=R1*R2/(R1+R2);
  var errS=Math.abs(Rs-predS)/predS*100,
      errP=Math.abs(Rp-predP)/predP*100,
      err1=Math.abs(R1-sm.R1)/sm.R1*100,
      err2=Math.abs(R2-sm.R2)/sm.R2*100;
  var err=Math.max(errS,errP,err1,err2);
  var xrows=[
   ["ميل R1 وحدها وميل R2 وحدها","Slopes of R1 alone and R2 alone",
    "R1 = "+R1.toFixed(1)+" Ω · R2 = "+R2.toFixed(1)+" Ω"],
   ["ميل التوالي مقابل R1+R2 من ميلَيك","Series slope against R1+R2 from your own slopes",
    "slope = "+Rs.toFixed(1)+" Ω · R1+R2 = "+predS.toFixed(1)+" Ω · deviation "+errS.toFixed(2)+"%"],
   ["ميل التوازي مقابل R1R2/(R1+R2)","Parallel slope against R1R2/(R1+R2)",
    "slope = "+Rp.toFixed(1)+" Ω · predicted = "+predP.toFixed(1)+" Ω · deviation "+errP.toFixed(2)+"%"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:Rs,inter:0},R1:R1,R2:R2,Rs:Rs,Rp:Rp,err:err,xrows:xrows,
    result:{sym:"Rs",value:+Rs.toFixed(1),unit:"Ω",
      accepted:sm.R1+sm.R2,errPct:err},
    explainAr:"قست كل مقاومة وحدها ثم الزوج على التوالي والتوازي، وكتبت قراءات العدادين بنفسك عند ثلاث درجات على الأقل في كل توصيلة، فجاء ميل التوالي "+Rs.toFixed(1)+" Ω مقابل مجموع ميلَيك "+predS.toFixed(1)+" Ω، وميل التوازي "+Rp.toFixed(1)+" Ω مقابل المتوقع "+predP.toFixed(1)+" Ω. الدرس: التوالي يجمع المقاومات والتوازي يجمع مقلوباتها، وقراءاتك نفسها أثبتت القانونين.",
    explainEn:"You measured each resistor alone, then the pair in series and in parallel, typing both meter readings yourself at at least three settings in each connection. The series slope came to "+Rs.toFixed(1)+" ohm against the sum of your own slopes "+predS.toFixed(1)+" ohm, and the parallel slope to "+Rp.toFixed(1)+" ohm against the predicted "+predP.toFixed(1)+" ohm. The lesson: series adds resistances, parallel adds reciprocals, and your own readings proved both laws."};
}
var KNOB={cx:104,cy:330,r:42};
function scene(b,sm,st){
  var s=EK.room("e12");
  s+=EK.meterAnalog({p:"e12",x:250,y:18,w:200,h:152,value:st.dV,max:15,
    label:"VOLTMETER",sub:"Across combination · 0-15 V",
    fmt:function(v){return v.toFixed(0);}});
  s+=EK.meterAnalog({p:"e12",x:478,y:18,w:200,h:152,value:st.dI,max:st.range,
    label:"AMMETER",sub:"Main line · 0-"+st.range+" A range",
    fmt:function(v){return v.toFixed(1);}});
  s+=EK.counter({p:"e12",x:36,y:18,w:186,h:96,value:st.Vs.toFixed(1)+" V",
    label:"SUPPLY SETTING",sub:"Connection: "+MODE_EN[st.mode]});
  s+=EK.board({p:"e12",x:238,y:196,w:452,h:118});
  var dim1=(st.mode==="r2")?0.35:1,dim2=(st.mode==="r1")?0.35:1;
  s+='<g opacity="'+dim1+'">'+EK.resistor({p:"e12",x:360,y:240,w:110,label:"R1 = ?"})+'</g>';
  s+='<g opacity="'+dim2+'">'+EK.resistor({p:"e12",x:566,y:240,w:110,label:"R2 = ?"})+'</g>';
  if(st.mode==="series")
    s+='<line x1="415" y1="240" x2="511" y2="240" stroke="#f5c542" stroke-width="4" stroke-linecap="round"/>';
  if(st.mode==="parallel"){
    s+='<path d="M305 240 L305 292 L621 292 L621 240" fill="none" stroke="#f5c542" stroke-width="3.4"/>';
  }
  s+=EK.plate({p:"e12",x:364,y:326,w:200,text:"LINK: "+MODE_EN[st.mode].toUpperCase()});
  s+=EK.cable({x1:150,y1:330,x2:300,y2:240,sag:14,col:"#a34a38"});
  s+=EK.psu({p:"e12",x:28,y:196,w:152,h:92,on:st.on,label:"DC SUPPLY"});
  s+=EK.knob({p:"e12",cx:KNOB.cx,cy:KNOB.cy,r:KNOB.r,
    angle:-135+270*st.Vs/15,label:"DRAG: SUPPLY VOLTAGE",labelW:180});
  s+=EK.capturePad({p:"e12",x:250,y:368,w:104,h:46,label:"R1 ALONE",on:st.mode==="r1"});
  s+=EK.capturePad({p:"e12",x:362,y:368,w:104,h:46,label:"R2 ALONE",on:st.mode==="r2"});
  s+=EK.capturePad({p:"e12",x:474,y:368,w:104,h:46,label:"SERIES",on:st.mode==="series"});
  s+=EK.capturePad({p:"e12",x:586,y:368,w:104,h:46,label:"PARALLEL",on:st.mode==="parallel"});
  s+=EK.plate({p:"e12",x:364,y:422,w:200,text:"TAP A LINK POSITION"});
  s+=EK.pads({p:"e12",minus:{x:250,y:446,w:48,h:40},plus:{x:642,y:446,w:48,h:40}});
  return s;
}
function setVs(b,v,api){
  var nv=Math.max(0,Math.min(15,Math.round(v/0.5)*0.5));
  if(nv===b.Vs)return;b.Vs=nv;api.paintAll();
}
var spec={
 n:12,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.Vs=0;b.mode="r1";b.on=false;},
 onSwitch:function(b){b.Vs=0;b.mode="r1";b.on=false;},
 sceneAria:function(){return T("مساحة عمل التوالي والتوازي: بدّل وصلة الربط بين R1 وحدها وR2 وحدها والتوالي والتوازي، واسحب بكرة المصدر، واقرأ العدادين التناظريين واكتب قراءتيك بنفسك",
  "The series and parallel workspace: move the link between R1 alone, R2 alone, series and parallel, drag the supply knob, read the two analogue meters and type your own readings");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Connection","Supply setting (V)","Voltage V (V)","Current I (A)","V/I (Ω)","Status",""],
 tableIntroEn:function(){return ", your typed readings in the four connections. At least three counted rows in each connection are required; each connection's slope is its resistance.";},
 graphIntroEn:function(){return " : the series connection, voltage against current with its best-fit line";},
 graph:{prefix:"e12G",xAr:"التيار I (A)",xEn:"Current I (A)",
   yAr:"الجهد V (V)",yEn:"Voltage V (V)",xMin:0,xMax:0.7,yMin:0,yMax:15,
   xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){return[i+1,MODE_EN[r.mode],r.Vs.toFixed(1),
   r.V.toFixed(1),r.I.toFixed(2),r.I>0?(r.V/r.I).toFixed(1):"—"];},
 causeText:function(c){
   if(c==="repeat")return "repeated setting in this connection";
   return "excluded";},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ثلاث قراءات محسوبة على الأقل في كل توصيلة من الأربع: R1 الآن "+g.r1+" وR2 "+g.r2+" والتوالي "+g.series+" والتوازي "+g.parallel+".",
     "The extraction opens after at least three counted readings in each of the four connections: R1 now "+g.r1+", R2 "+g.r2+", series "+g.series+" and parallel "+g.parallel+".");},
 gatesList:function(ex){var g=ex.gates;return[
   ["R1 alone "+g.r1+"/3",g.r1>=3],["R2 alone "+g.r2+"/3",g.r2>=3],
   ["Series "+g.series+"/3",g.series>=3],
   ["Parallel "+g.parallel+"/3",g.parallel>=3],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("قراءات ","readings ")+ex.gates.total+"/12";},
 recLabel:function(b,sm,st){return "Record "+MODE_EN[st.mode];},
 readout:function(b,sm,st){return MODE_EN[st.mode]+" · Supply "
   +st.Vs.toFixed(1)+" V · "+(st.on?"ON":"OFF");},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: التوصيلات الأربع كاملة والميول جاهزة.","Step: all four connections are complete and the slopes are ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء.","Open Graph and extraction and press Finish.");}
   else if(!st.on){step=T("الخطوة: المصدر مطفأ.","Step: the supply is off.");
     next=T("شغّل المصدر من القائمة أو بلمس مفتاحه في المشهد، ثم قِس التوصيلة الحالية.","Switch the supply on from the menu or its switch in the scene, then measure the current connection.");}
   else{step=T("الخطوة: الوصلة على "+MODE_EN[st.mode]+" والمصدر "+st.Vs.toFixed(1)+" V.","Step: the link is on "+MODE_EN[st.mode]+" with the supply at "+st.Vs.toFixed(1)+" V.");
     next=T("اقرأ العدادين وسجّل واكتب قراءتيك، وبدّل الوصلة بعد ثلاث قراءات محسوبة.","Read both meters, record and type your readings, and move the link after three counted readings.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · محسوبة "," rows · counted ")+ex.gates.total+"/12.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("شغّل المصدر، وقِس R1 وحدها عند ثلاث درجات، ثم R2 وحدها، ثم التوالي، ثم التوازي، كاتبًا قراءتي العدادين بنفسك في كل مرة.",
   "Switch the supply on and measure R1 alone at three settings, then R2 alone, then series, then parallel, typing both meter readings yourself each time.");},
 keypad:function(b,sm,st){
   if(!st.on||st.Vs<=0)return null;
   return[
    {title:"Voltmeter reading",unit:"V",min:0,max:15,
     hint:T("اقرأ إبرة الفولتميتر لأقرب 0.1 V واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the voltmeter needle to the nearest 0.1 V and type it yourself; it is recorded as typed.")},
    {title:"Ammeter reading",unit:"A",min:0,max:st.range,
     hint:T("اقرأ إبرة الأميتر على مداه الحالي لأقرب "+st.lc+" A واكتبها بنفسك؛ تتسجل كما كتبتها. اختر المدى الأصغر للتيارات الصغيرة.","Read the ammeter needle on its current range to the nearest "+st.lc+" A and type it yourself; it is recorded as typed. Choose the smaller range for small currents.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: المصدر مطفأ فلا قراءة تُقاس. شغّله أولًا.","Recording refused now: the supply is off, so there is no reading to measure. Switch it on first.")};
   if(st.Vs<=0)return{refuse:T("التسجيل مرفوض الآن: جهد المصدر صفر. ارفع البكرة أولًا.","Recording refused now: the supply voltage is zero. Raise the knob first.")};
   var V=vals?vals[0]:st.dV,I=vals?vals[1]:st.dI;
   var cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.mode===st.mode&&r.Vs===st.Vs;}))cause="repeat";
   return{row:{mode:st.mode,Vs:st.Vs,V:V,I:I,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت قراءتيك في توصيلة "+MODE_EN[row.mode]+": V = "+row.V.toFixed(1)+" V و I = "+row.I.toFixed(2)+" A. محسوبة "+ex.gates.total+" من 12.",
     "You recorded your typed readings in the "+MODE_EN[row.mode]+" connection: V = "+row.V.toFixed(1)+" V and I = "+row.I.toFixed(2)+" A. Counted "+ex.gates.total+" of 12.");},
 excludedText:function(){
   return T("سجّلت الصف لكنه مستبعد: هذه الدرجة محسوبة في هذه التوصيلة من قبل. المطلوب: درجة مصدر أخرى أو توصيلة أخرى.",
     "You recorded the row but it is excluded: this setting is already counted in this connection. Required: another supply setting or another connection.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:"Connection (link)",options:MODES.map(function(m){
       return{label:MODE_EN[m],on:st.mode===m,
         sub:ex.gates[m]+"/3 counted"};}),
     pick:function(i){b.mode=MODES[i];api.paintAll();api.snd("tap");}},
    {title:"Supply voltage",options:[3,6,9,12,15].map(function(v){
       return{label:v.toFixed(1)+" V",on:st.Vs===v,sub:st.Vs===v?"Setting now":""};})
       .concat([{label:st.on?"Power ON":"Power OFF",on:st.on,sub:"Tap to switch"}]),
     pick:function(i){
       if(i===5){b.on=!b.on;api.paintAll();api.snd("tap");return;}
       setVs(b,[3,6,9,12,15][i],api);api.snd("tap");}},
    {title:"Ammeter range",options:[
       {label:"0-0.2 A (least count 0.002 A)",on:st.range===0.2,sub:"For small currents"},
       {label:"0-1 A (least count 0.01 A)",on:st.range===1,sub:"For large currents"}],
     pick:function(i){b.range=i===0?0.2:1;api.paintAll();api.snd("tap");}},
    {title:"Pair in use",lines:[sm.nameEn,
      "Counted readings "+ex.gates.total+"/12"]}];
 },
 dragStart:function(b,sm,st,p){
   return Math.hypot(p.x-KNOB.cx,p.y-KNOB.cy)<=KNOB.r+16;},
 dragMove:function(b,sm,st,p,api){
   var ang=Math.atan2(p.x-KNOB.cx,-(p.y-KNOB.cy))*180/Math.PI;
   ang=Math.max(-135,Math.min(135,ang));
   setVs(b,(ang+135)/270*15,api);},
 tap:function(b,sm,st,p,api){
   var pads=[[250,"r1"],[362,"r2"],[474,"series"],[586,"parallel"]];
   for(var i=0;i<pads.length;i++){
     if(p.x>=pads[i][0]&&p.x<=pads[i][0]+104&&p.y>=368&&p.y<=414){
       b.mode=pads[i][1];api.paintAll();api.snd("tap");
       api.hint(T("نقلت الوصلة إلى "+MODE_EN[b.mode]+". قِس عند ثلاث درجات مصدر على الأقل.",
         "You moved the link to "+MODE_EN[b.mode]+". Measure at at least three supply settings."));
       return;}}
   if(p.x>=250&&p.x<=298&&p.y>=446&&p.y<=486){setVs(b,b.Vs-0.5,api);return;}
   if(p.x>=642&&p.x<=690&&p.y>=446&&p.y<=486){setVs(b,b.Vs+0.5,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setVs(b,b.Vs+0.5,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setVs(b,b.Vs-0.5,api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){
   return MODES.indexOf(a.mode)-MODES.indexOf(b.mode)||a.V-b.V;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.mode,r.Vs,r.V,r.I];});},
 reportCols:{mode:["التوصيلة","Connection"],Vs:["إعداد المصدر (V)","Supply setting (V)"],
   V:["الجهد V (V)","Voltage V (V)"],I:["التيار I (A)","Current I (A)"]},
 meta:function(sm,ex){return{pair:sm.key,counted:ex.gates.total,
   RsExt:+ex.Rs.toFixed(1),RpExt:+ex.Rp.toFixed(1)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
