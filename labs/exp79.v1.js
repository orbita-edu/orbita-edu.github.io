/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 79 (resistance
   measurement with the avometer, electricity retrofit,
   2026-12-12). One bench sample carries six unknown resistors
   whose colour-code nominal values stay HIDDEN until extraction
   (stating them on the bench would hand the student the answer
   to type); their true values lie within a few percent of
   nominal, inside the usual tolerance band. The student short-circuits
   the probes and zero-adjusts the ohms scale, then chooses a
   multiplier range (x1, x10, x100, x1000) for each unknown,
   reads the reversed nonlinear ohms scale and types the scale
   reading on the custom keypad; the measured value is the
   typed reading times the multiplier. A wrong-but-plausible
   typed value is recorded as typed; only impossible values
   off the scale are rejected. Rows taken where the needle
   crowds either end of the scale (outside 15-85 percent of
   full deflection) are excluded with the cause named, because
   the nonlinear scale cannot be read there. Aim: all six
   unknowns plus at least two repeats on another suitable
   range; extraction reveals the nominal values, fits measured
   against nominal with relative-error weights (w = 1/x^2, so
   the 2200 ohm point cannot dominate the 47 ohm one), forms a
   per-unknown weighted mean with weights from the needle
   position on the nonlinear scale, and the mean deviation
   from the true values grades the work. Workspace labels English; grading out of 100.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var NOM=[47,100,220,470,1000,2200];
var TRUE=[45.8,102.4,214.6,481.3,972.5,2264];
var SAMPLES=[{key:"a",nameAr:"صندوق المقاومات المجهولة",
  nameEn:"Unknown resistor box"}];
var RANGES=[1,10,100,1000];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function frac(Rx,mult){return 15/(15+Rx/mult);}
function state(b,sm){
  var ix=b.uix==null?0:b.uix,mult=b.mult==null?10:b.mult;
  var zeroed=!!b.zeroed,zeroing=!!b.zeroing;
  var f=zeroing?1:frac(TRUE[ix],mult);
  var scale=(15*(1-f)/f); /* ohms-scale reading at centre model */
  var dScale=zeroing?0:Math.round((scale+sc("79s|"+ix+"|"+mult,
    Math.max(0.15,scale*0.012)))*10)/10;
  return{ix:ix,mult:mult,zeroed:zeroed,zeroing:zeroing,
    frac:f,scale:scale,dScale:Math.max(0,dScale),
    suitable:f>=0.15&&f<=0.85};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.nom,y:r.meas};})
    .sort(function(a,b){return a.x-b.x;});
  var seen={};counted.forEach(function(r){seen[r.ix]=1;});
  var gates={rows:counted.length,unknowns:Object.keys(seen).length};
  if(gates.unknowns<6||counted.length<8)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  /* relative-error weighted fit through the origin: w = 1/x^2 */
  var swxy=0,swxx=0;
  pts.forEach(function(p){var w=1/(p.x*p.x);swxy+=w*p.x*p.y;swxx+=w*p.x*p.x;});
  var slope=swxy/swxx;
  /* per-unknown weighted mean: on the nonlinear ohms scale the
     relative reading uncertainty grows as 1/(f(1-f)) with needle
     fraction f, so the weight is (f(1-f))^2 */
  var per=[];
  for(var u=0;u<6;u++){
    var sw=0,sv=0;
    counted.forEach(function(r){if(r.ix!==u)return;
      var fr=(typeof r.f==="number")?r.f:0.5;
      var w=Math.pow(fr*(1-fr),2);sw+=w;sv+=w*r.meas;});
    per.push(sw?sv/sw:NaN);
  }
  var devs=counted.map(function(r){
    return Math.abs(r.meas-TRUE[r.ix])/TRUE[r.ix]*100;});
  var meanDev=devs.reduce(function(a,v){return a+v;},0)/devs.length;
  var err=meanDev;
  var xrows=[
   ["ميل خط المقاسة ضد الاسمية بملاءمة موزونة بالخطأ النسبي","Slope of the measured against nominal line, relative-error weighted",
    "slope = "+slope.toFixed(3)],
   ["المتوسط الموزون لكل مجهولة مقابل اسميتها المعلنة الآن","Per-unknown weighted mean against its nominal, revealed now",
    per.map(function(v,i){return "R"+(i+1)+" "+v.toFixed(0)+"/"+NOM[i]+" Ω";}).join(" · ")],
   ["متوسط انحراف قراءاتك عن القيم الحقيقية","Mean deviation of your readings from the true values",
    "mean deviation = "+meanDev.toFixed(2)+"% over "+counted.length+" readings"]];
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},slope:slope,per:per,meanDev:meanDev,err:err,
    xrows:xrows,
    result:{sym:"mean deviation",value:+meanDev.toFixed(2),unit:"%",
      accepted:0,errPct:err},
    explainAr:"صفّرت تدريج الأوم بالمجسين مقصّرين، ثم اخترت مدى المضاعف المناسب لكل مجهولة وقرأت التدريج المعكوس غير الخطي وكتبت القراءة بنفسك، مع إعادتين على مدى آخر، فجاء خط المقاسة ضد الاسمية بميل "+slope.toFixed(3)+" ومتوسط انحراف عن القيم الحقيقية "+meanDev.toFixed(2)+"%. الدرس: دقة الأفوميتر تسكن وسط التدريج، واختيار المدى نصف القياس.",
    explainEn:"You zeroed the ohms scale with the probes shorted, then chose a suitable multiplier range for each unknown, read the reversed nonlinear scale and typed the reading yourself, with two repeats on another range. The measured against nominal line came out with slope "+slope.toFixed(3)+" and a mean deviation from the true values of "+meanDev.toFixed(2)+" percent. The lesson: an avometer's accuracy lives at mid-scale, and choosing the range is half the measurement."};
}
function scene(b,sm,st){
  var s=EK.room("e79");
  s+=EK.avometer({p:"e79",x:238,y:16,w:272,h:210,frac:st.frac,
    label:"AVOMETER",sub:"Ohms scale reversed · centre 15 Ω"});
  s+=EK.counter({p:"e79",x:532,y:18,w:164,h:96,
    value:"×"+st.mult,label:"MULTIPLIER RANGE",
    sub:st.zeroed?"Zero adjusted":"Zero not adjusted"});
  s+=EK.counter({p:"e79",x:36,y:18,w:186,h:96,
    value:"R"+(st.ix+1),
    label:"UNKNOWN UNDER TEST",sub:"Nominal hidden until extraction"});
  s+=EK.board({p:"e79",x:238,y:240,w:452,h:96});
  s+=EK.resistor({p:"e79",x:400,y:286,w:130,
    label:"R"+(st.ix+1)+" · unknown"});
  s+=EK.cable({x1:380,y1:230,x2:420,y2:286,sag:6,col:"#c0392b"});
  s+=EK.cable({x1:500,y1:230,x2:510,y2:286,sag:6,col:"#22262b"});
  s+=EK.plate({p:"e79",x:354,y:346,w:220,
    text:"PROBES ACROSS THE UNKNOWN"});
  s+=EK.capturePad({p:"e79",x:250,y:386,w:200,h:50,
    label:st.zeroing?"PROBES SHORTED · ZEROING":"SHORT PROBES: ZERO ADJUST",
    on:st.zeroing||st.zeroed});
  s+=EK.capturePad({p:"e79",x:462,y:386,w:200,h:50,
    label:"RANGE ×"+st.mult+" · MENU TO CHANGE",on:false});
  s+=EK.plate({p:"e79",x:354,y:446,w:220,
    text:"TYPE THE OHMS SCALE READING"});
  s+=EK.psu({p:"e79",x:28,y:196,w:152,h:92,on:st.zeroed,
    label:"INTERNAL CELL 1.5 V"});
  return s;
}
var spec={
 n:79,samples:SAMPLES,enLabels:true,
 initBench:function(b){b.uix=0;b.mult=10;b.zeroed=false;b.zeroing=false;},
 onSwitch:function(b){b.uix=0;b.mult=10;b.zeroed=false;b.zeroing=false;},
 sceneAria:function(){return T("مساحة عمل الأفوميتر: قصّر المجسين وصفّر تدريج الأوم، ثم اختر مدى المضاعف لكل مجهولة واقرأ التدريج المعكوس واكتب القراءة بنفسك",
  "The avometer workspace: short the probes and zero the ohms scale, then choose the multiplier range for each unknown, read the reversed scale and type the reading yourself");},
 state:state,scene:scene,extract:extract,
 colsEn:["Run","Unknown","Range","Scale typed","Measured (Ω)","Status",""],
 tableIntroEn:function(){return ", your typed scale readings. All six unknowns plus at least two repeats on another suitable range; mid-scale rows only count.";},
 graphIntroEn:function(){return " : measured resistance against nominal with the best-fit line";},
 graph:{prefix:"e79G",xAr:"القيمة الاسمية (Ω)",xEn:"Nominal value (Ω)",
   yAr:"القيمة المقاسة (Ω)",yEn:"Measured value (Ω)",
   xMin:0,xMax:2400,yMin:0,yMax:2400,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){return[i+1,"R"+(r.ix+1),"×"+r.mult,
   r.scale.toFixed(1),r.meas.toFixed(0)];},
 causeText:function(c){
   if(c==="crowded")return "needle crowded at a scale end, unsuitable range";
   if(c==="repeat")return "same unknown on the same range, already counted";
   return "excluded";},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد قياس المجهولات الست كلها وثمانية صفوف محسوبة على الأقل: مجهولات "+g.unknowns+" من 6 وصفوف "+g.rows+" من 8.",
     "The extraction opens after all six unknowns are measured and at least eight rows are counted: unknowns "+g.unknowns+" of 6 and rows "+g.rows+" of 8.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("مجهولات مقاسة ","Unknowns measured ")+g.unknowns+"/6",g.unknowns>=6],
   [T("صفوف محسوبة ","Counted rows ")+g.rows+"/8",g.rows>=8],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("مجهولات ","unknowns ")+ex.gates.unknowns+"/6";},
 recLabel:function(){return "Record scale reading";},
 readout:function(b,sm,st){return "R"+(st.ix+1)
   +" · range ×"+st.mult;},
 stateText:function(b,sm,st,ex){
   var step,next;
   if(ex.ok){step=T("الخطوة: المجهولات والإعادات كاملة والخط جاهز.","Step: the unknowns and repeats are complete and the line is ready.");
     next=T("افتح الرسم والاستخراج واضغط الإنهاء.","Open Graph and extraction and press Finish.");}
   else if(!st.zeroed){step=T("الخطوة: تدريج الأوم غير مصفّر بعد.","Step: the ohms scale is not zeroed yet.");
     next=T("قصّر المجسين من اللوحة واضبط الصفر قبل أي قياس.","Short the probes from the pad and adjust zero before any measurement.");}
   else{step=T("الخطوة: المجهولة R"+(st.ix+1)+" على مدى ×"+st.mult+" والإبرة "+(st.suitable?"في وسط التدريج الصالح للقراءة.":"مزدحمة عند طرف التدريج."),"Step: unknown R"+(st.ix+1)+" is on the x"+st.mult+" range and the needle is "+(st.suitable?"in the readable mid-scale region.":"crowded at a scale end."));
     next=st.suitable
       ?T("اقرأ تدريج الأوم المعكوس وسجّل واكتب القراءة بنفسك.","Read the reversed ohms scale, record and type the reading yourself.")
       :T("غيّر مدى المضاعف من القائمة حتى تستقر الإبرة قرب وسط التدريج.","Change the multiplier range from the menu until the needle rests near mid-scale.");}
   return step+"\n"+T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · مجهولات "," rows · unknowns ")+ex.gates.unknowns+"/6.\n"
     +T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("صفّر تدريج الأوم بالمجسين مقصّرين، ثم قس المجهولات الست على مديات مناسبة كاتبًا قراءة التدريج بنفسك، مع إعادتين على مدى آخر.",
   "Zero the ohms scale with the probes shorted, then measure the six unknowns on suitable ranges typing the scale reading yourself, with two repeats on another range.");},
 keypad:function(b,sm,st){
   if(!st.zeroed||st.zeroing)return null;
   return[{title:"Ohms scale reading",unit:"Ω scale",min:0,max:1000,
     hint:T("اقرأ تدريج الأوم المعكوس أعلى العداد واكتب قيمته بنفسك؛ المقاسة = قراءتك × المضاعف ×"+st.mult+".","Read the reversed ohms scale at the top of the meter and type its value yourself; measured = your reading x the x"+st.mult+" multiplier.")}];},
 record:function(b,sm,st,api,vals){
   if(st.zeroing||!st.zeroed)
     return{refuse:T("التسجيل مرفوض الآن: تدريج الأوم غير مصفّر، فأي قراءة منحازة. قصّر المجسين واضبط الصفر أولًا.","Recording refused now: the ohms scale is not zeroed, so any reading is biased. Short the probes and adjust zero first.")};
   var scale=vals?vals[0]:st.dScale,cause=null;
   if(!st.suitable)cause="crowded";
   else if(sm.rows.some(function(r){return r.counted&&r.ix===st.ix
     &&r.mult===st.mult;}))cause="repeat";
   return{row:{ix:st.ix,nom:NOM[st.ix],mult:st.mult,scale:scale,
     f:st.frac,meas:scale*st.mult,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت قراءتك المكتوبة "+row.scale.toFixed(1)+" على مدى ×"+row.mult+" فالمقاسة "+row.meas.toFixed(0)+" Ω للمجهولة R"+(row.ix+1)+". مجهولات "+ex.gates.unknowns+" من 6.",
     "You recorded your typed reading "+row.scale.toFixed(1)+" on the x"+row.mult+" range, so the measured value is "+row.meas.toFixed(0)+" ohm for unknown R"+(row.ix+1)+". Unknowns "+ex.gates.unknowns+" of 6.");},
 excludedText:function(row){
   return row.cause==="crowded"
     ?T("سجّلت الصف لكنه مستبعد: الإبرة مزدحمة عند طرف التدريج على هذا المدى فالقراءة غير موثوقة. المطلوب: مدى يجعل الإبرة قرب الوسط.",
       "You recorded the row but it is excluded: the needle is crowded at a scale end on this range, so the reading is unreliable. Required: a range that puts the needle near mid-scale.")
     :T("سجّلت الصف لكنه مستبعد: هذه المجهولة محسوبة على هذا المدى من قبل. المطلوب: مجهولة أخرى أو مدى آخر مناسب.",
       "You recorded the row but it is excluded: this unknown is already counted on this range. Required: another unknown or another suitable range.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:"Unknown resistor",options:NOM.map(function(v,i){
       return{label:"R"+(i+1),on:st.ix===i,
         sub:st.ix===i?"Under test":""};}),
     pick:function(i){b.uix=i;api.paintAll();api.snd("tap");}},
    {title:"Multiplier range",options:RANGES.map(function(v){
       return{label:"×"+v,on:st.mult===v,sub:st.mult===v?"Range now":""};})
       .concat([{label:st.zeroed?"Zero adjusted":"Zero adjust (short probes)",
         on:st.zeroed,sub:"Tap to zero"}]),
     pick:function(i){
       if(i===4){b.zeroing=true;api.paintAll();api.snd("tap");
         setTimeout(function(){b.zeroing=false;b.zeroed=true;
           api.paintAll();api.snd("record");},900);return;}
       b.mult=RANGES[i];api.paintAll();api.snd("tap");}},
    {title:"Bench sample",lines:[sm.nameEn,
      "Unknowns measured "+ex.gates.unknowns+"/6"]}];
 },
 tap:function(b,sm,st,p,api){
   if(p.y>=386&&p.y<=436&&p.x>=250&&p.x<=450){
     b.zeroing=true;api.paintAll();api.snd("tap");
     setTimeout(function(){b.zeroing=false;b.zeroed=true;
       api.paintAll();api.snd("record");},900);return;}
 },
 sortRows:function(rows){rows.sort(function(a,b){
   return a.nom-b.nom||a.mult-b.mult;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.ix+1,r.mult,r.scale];});},
 reportCols:{ix:["المجهولة","Unknown"],
   mult:["المضاعف","Multiplier"],scale:["قراءة التدريج","Scale reading"]},
 meta:function(sm,ex){return{unknowns:ex.gates.unknowns,
   rows:ex.gates.rows,meanDev:+ex.meanDev.toFixed(2)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
