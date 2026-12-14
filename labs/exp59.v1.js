/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 59 (magnetic
   rigidity, Nuclear specialty conversion). Electrons from a
   gun at fixed voltage circle in a Helmholtz field; r = p/(qB)
   so r against 1/B is a line through the origin of slope
   p/q, compared with the relativistic momentum from the
   voltage. Aim audit (2026-12-12): the shipped bench already
   swept B at fixed V; the redesign makes the gun the sample
   axis, demands eight fields, and names the shutter-closed
   refusal, the repeated-field and off-grid-diameter
   exclusions and the voltmeter-range refusal. Constants
   honest: V = 150/200/250 V, eight field stations per gun
   (A 0.6 to 2.0, B 0.7 to 2.1, C 0.8 to 2.2 mT), path
   diameters on the 2.2 to 15 cm tube grid, read to 0.1 cm
   with seeded Gaussian scatter of 0.05 cm standard
   deviation (20000-seed audit, worst p/q error about
   1.1 percent).
   Registration via ORB_NUC_ENGINE; apparatus ORB_NUC_KIT;
   samples in the dock popover only, shutter/voltage/field/
   range stations in the glass side menu, knobs and diameter
   marker in the scene as the same hand controls.
   ===================================================================== */
"use strict";
/* Typed readings (keypad campaign, final batch): Record opens
   the Orbita keypad; the student reads the scale, meter or
   display and types the value, recorded exactly as typed into
   table, graph, extraction and the score out of 100 by
   deviation bands. Only impossible entries outside the
   instrument range are rejected, named by the pad. Readout and
   hint text never disclose the value before entry; the
   instrument itself is the reading source. */
(function(){
var NK=window.ORB_NUC_KIT;
function fieldsOf(sm){var base=sm.key==="a"?0.6:(sm.key==="b"?0.7:0.8);
  return [0,1,2,3,4,5,6,7].map(function(i){return +(base+i*0.2).toFixed(1);});}
var SAMPLES=[
 {key:"a",V:150,nameAr:"بندقية إلكترونات أ · 150 V",nameEn:"Electron gun A · 150 V"},
 {key:"b",V:200,nameAr:"بندقية إلكترونات ب · 200 V",nameEn:"Electron gun B · 200 V"},
 {key:"c",V:250,nameAr:"بندقية إلكترونات ج · 250 V",nameEn:"Electron gun C · 250 V"}];
var ME=9.109e-31,E=1.602e-19,C=3e8;
function pqTrue(V){
  var p=Math.sqrt(2*ME*E*V*(1+E*V/(2*ME*C*C)));
  return p/E;
}
function diamOf(sm,BmT){
  var r=pqTrue(sm.V)/(BmT*1e-3)*100;
  var d=2*r+0.05*window.orbGauss("59|"+sm.key+"|"+BmT);
  return Math.round(d*10)/10;
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:1/r.B,y:r.r};})
    .sort(function(a,b){return a.x-b.x;});
  var distinct=new Set(counted.map(function(r){return r.B;})).size;
  var gates={distinct:distinct,
    span:counted.length
      ?Math.max.apply(null,counted.map(function(r){return r.B;}))
       -Math.min.apply(null,counted.map(function(r){return r.B;})):0};
  if(distinct<8)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxx=0,sxy=0;
  pts.forEach(function(p){sxx+=p.x*p.x;sxy+=p.x*p.y;});
  var slope=sxy/sxx;
  var pqExt=slope*1e-2*1e-3;
  var pq=pqTrue(sm.V);
  var err=Math.abs(pqExt-pq)/pq*100;
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},pqExt:pqExt,pqTrue:pq,
    xrows:[
     ["ميل خط r ضد 1/B من الأصل","The slope of r against 1/B through the origin",
      "slope = "+slope.toFixed(3)+" cm·mT"],
     ["الصلابة المغناطيسية من الميل","The magnetic rigidity from the slope",
      "p/q = "+pqExt.toExponential(3)+" T·m"],
     ["الصلابة النسبية من جهد البندقية","The relativistic rigidity from the gun voltage",
      "p/q = sqrt(2 m e V (1+eV/2mc²))/e = "+pq.toExponential(3)+" T·m"],
     ["نسبة خطأ مستخرجك عن القيمة النسبية","Your percentage error against the relativistic value",
      "error = "+err.toFixed(2)+"%"]],
    result:{sym:"p/q",value:+pqExt.toExponential(3),unit:"T·m",
      accepted:+pq.toExponential(3),errPct:err},
    explainAr:"قست صلابة إلكترونات "+sm.nameAr+": ثبّت الجهد وغيّرت المجال عند "+distinct+" قيم وقست قطر المسار المضيء بعلامة القطر، فرسمت r ضد 1/B فجاءت نقاطك على خط من الأصل ميله يعطي p/q = "+pqExt.toExponential(3)+" T·m ضد القيمة النسبية من الجهد "+pq.toExponential(3)+" بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: حاصل Br ثابت عند جهد ثابت، وهو ما تصمَّم به مغناطيسات المسرّعات.",
    explainEn:"You measured the rigidity of electrons from "+sm.nameEn.toLowerCase()+": you fixed the voltage, varied the field at "+distinct+" values and measured the glowing path's diameter with the marker, plotted r against 1/B and your points fell on a line through the origin whose slope gives p/q = "+pqExt.toExponential(3)+" T m against the relativistic value from the voltage "+pq.toExponential(3)+", an error of "+err.toFixed(2)+" percent. The lesson: the product Br is constant at fixed voltage, which is how accelerator magnets are designed."};
}
function state(b,sm){
  var B=b.B==null?fieldsOf(sm)[2]:b.B;
  var d=b.shutter?diamOf(sm,B):0;
  var countedB=sm.rows.filter(function(r){return r.counted;})
    .map(function(r){return r.B;});
  var next=fieldsOf(sm).filter(function(x){return countedB.indexOf(x)<0;})[0];
  return{B:B,shutter:!!b.shutter,diam:d,r:d/2,next:next,
    range:b.range==null?300:b.range,V:sm.V};
}
function scene(b,sm,st){
  var s=NK.room("n59");
  s+=NK.magnet({p:"n59",x:170,y:60,w:380,h:300,
    label:T("ملفا هلمهولتز","HELMHOLTZ COILS")});
  var beamR=st.shutter?Math.min(118,st.r*9):0;
  s+=NK.electronTube({p:"n59",cx:360,cy:225,r:128,
    beamR:beamR,on:st.shutter});
  /* diameter marker at far edge */
  if(st.shutter){
    var mx=360+beamR;
    s+='<line x1="'+mx+'" y1="110" x2="'+mx+'" y2="340" stroke="#f0b93e" stroke-width="2.4" stroke-dasharray="6 4"/>'
      +'<circle cx="'+mx+'" cy="225" r="11" fill="#f0b93e" stroke="#10141a" stroke-width="1.6"/>';
  }
  s+=NK.cable({x1:150,y1:120,x2:240,y2:200,sag:26});
  s+=NK.psu({p:"n59",x:24,y:44,w:150,h:86,on:st.shutter,
    label:T("مصدر الجهد العالي","HV SUPPLY")});
  s+=NK.counter({p:"n59",x:540,y:44,w:156,h:104,
    value:"—",
    label:T("قطر المسار","PATH DIAMETER"),
    sub:T("cm · B = "+st.B.toFixed(1)+" mT","cm · B = "+st.B.toFixed(1)+" mT")});
  s+=NK.knob({p:"n59",cx:96,cy:300,r:26,
    angle:-60+fieldsOf(sm).indexOf(st.B)*17,
    label:T("مقبض المجال B","FIELD KNOB B"),labelW:130});
  s+=NK.knob({p:"n59",cx:640,cy:300,r:26,
    angle:st.range===150?-50:50,
    label:T("مدى الفولتميتر","VOLTMETER RANGE"),labelW:140});
  s+=NK.plate({p:"n59",x:250,y:428,w:220,
    text:T("اسحب علامة القطر إلى الحافة البعيدة","DRAG THE DIAMETER MARKER")});
  s+=NK.warning({x:664,y:420,r:22});
  return s;
}
var spec={
 n:59,samples:SAMPLES,
 initBench:function(b){b.B=null;b.shutter=false;b.range=300;},
 sceneAria:function(){return T("مساحة عمل الصلابة المغناطيسية: افتح مصراع البندقية، واضبط المجال بمقبضه، واسحب علامة القطر إلى الحافة البعيدة للمسار المضيء، واقرأ القطر وسجّل، وبدّل البنادق من قائمة العينات في الدوك",
   "The magnetic-rigidity workspace: open the gun shutter, set the field with its knob, drag the diameter marker to the far edge of the glowing path, read the diameter and record, and switch guns from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","المجال B (mT)","1/B (mT⁻¹)","القطر 2r (cm)","نصف القطر r (cm)","الحالة",""],
 colsEn:["Run","Field B (mT)","1/B (per mT)","Diameter 2r (cm)","Radius r (cm)","Status",""],
 tableIntro:function(){return T("، والجهد ثابت عند قيمة البندقية المعلنة، والرسم r ضد 1/B وخطه من الأصل وميله الصلابة p/q. المطلوب ثمانية مجالات محسوبة.",
   ", the voltage fixed at the gun's stated value, and the graph r against 1/B with its line through the origin whose slope is the rigidity p/q. Eight counted fields are required.");},
 graphIntro:function(){return T(" : نصف قطر المسار ضد مقلوب المجال"," : path radius against inverse field");},
 graph:{prefix:"n59G",xAr:"1/B (mT⁻¹)",xEn:"1/B (per mT)",
   yAr:"نصف القطر r (cm)",yEn:"Radius r (cm)",
   xMin:0,xMax:2.2,yMin:0,yMax:8,
   xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r){return["",r.B.toFixed(1),(1/r.B).toFixed(3),
   r.diam.toFixed(1),r.r.toFixed(2)];},
 causeText:function(c){
   if(c==="repeat")return T("مجال مكرر محسوب من قبل","repeated field, already counted");
   if(c==="offgrid")return T("قطر خارج شبكة القياس","diameter outside the measuring grid");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){
   return T("الاستخراج يفتح بعد ثمانية مجالات محسوبة عند جهد ثابت: مجالاتك المحسوبة "+ex.gates.distinct+" من 8. أكمل القياس عند مجالات المحطات الثماني لمسدسك، من 0.6 إلى 2.2 mT بحسب البندقية.",
     "The extraction opens after eight counted fields at fixed voltage: your counted fields are "+ex.gates.distinct+" of 8. Complete the measurement at the eight field stations of your gun, spanning 0.6 to 2.2 mT depending on the gun.");},
 gatesList:function(ex){return[
   [T("مجالات محسوبة ","Counted fields ")+ex.gates.distinct+"/8",
     ex.gates.distinct>=8],
   [T("مدى المجالات ","Field span ")+ex.gates.span.toFixed(1)+" mT",
     ex.gates.span>=1.2],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("مجالات محسوبة ","counted fields ")+ex.gates.distinct+"/8";},
 recLabel:function(b,sm,st){
   return T("تسجيل القطر عند B = "+st.B.toFixed(1)+" mT",
     "Record the diameter at B = "+st.B.toFixed(1)+" mT");},
 readout:function(b,sm,st){
   return "V = "+st.V+" V · B = "+st.B.toFixed(1)+" mT";},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · مجالات محسوبة "," rows · counted fields ")
     +ex.gates.distinct+"/8.";
   var step,next;
   if(!st.shutter){
     step=T("الخطوة: ","Step: ")+id+T(": مصراع البندقية مغلق فلا مسار مضيء، والتسجيل مرفوض الآن.",
       ": the gun shutter is closed, so there is no glowing path and recording is refused now.");
     next=T("افتح المصراع من القائمة الجانبية، واضبط المجال بمقبضه، وسجّل.",
       "Open the shutter from the side menu, set the field with its knob, and record.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": ثمانية مجالات محسوبة والاستخراج مفتوح.",
       ": eight counted fields and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.",
       "Open the graph and extraction panel and press the finish button.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": المجال B = "+st.B.toFixed(1)+" mT عند جهد ثابت "+st.V+" V، اقرأ قطر المسار على شبكة الأنبوبة وسجّل.",
       ": field B = "+st.B.toFixed(1)+" mT at fixed voltage "+st.V+" V; read the path diameter on the tube grid and record.");
     next=T("سجّل الصف، ثم انتقل إلى المجال المقترح التالي "+(st.next!=null?st.next.toFixed(1)+" mT":"—")+".",
       "Record the row, then move to the next suggested field "+(st.next!=null?st.next.toFixed(1)+" mT":"—")+".");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(){return T("افتح مصراع البندقية، واضبط المجال بمقبضه، واسحب علامة القطر إلى الحافة البعيدة وسجّل.",
   "Open the gun shutter, set the field with its knob, drag the diameter marker to the far edge and record.");},
 keypad:function(b,sm,st){
   if(!st.shutter||st.V>st.range)return null;
   return[{title:"Path diameter 2r",unit:"cm",min:2.2,max:15,
     hint:T("اقرأ قطر المسار المضيء على شبكة الأنبوبة لأقرب 0.1 cm واكتبه بنفسك؛ يتسجل كما كتبته.","Read the glowing path diameter on the tube grid to the nearest 0.1 cm and type it yourself; recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.shutter)
     return{refuse:T("التسجيل مرفوض الآن: مصراع البندقية مغلق فلا مسار مضيء يُقاس. افتح المصراع من القائمة الجانبية ثم سجّل.",
       "Recording refused now: the gun shutter is closed, so there is no glowing path to measure. Open the shutter from the side menu, then record.")};
   if(st.V>st.range)
     return{refuse:T("التسجيل مرفوض الآن: جهد البندقية "+st.V+" V يتجاوز مدى الفولتميتر "+st.range+" V فالقراءة غير موثوقة. بدّل مدى الفولتميتر إلى 300 V من مقبضه أو القائمة الجانبية ثم سجّل.",
       "Recording refused now: the gun voltage "+st.V+" V exceeds the voltmeter range "+st.range+" V, so the reading is not trustworthy. Switch the voltmeter range to 300 V with its knob or from the side menu, then record.")};
   var cause=null;
   if(st.diam<2.2||st.diam>15)cause="offgrid";
   else if(sm.rows.some(function(r){return r.counted&&r.B===st.B;}))
     cause="repeat";
   var dv=vals?vals[0]:st.diam;
   return{row:{B:st.B,diam:dv,r:dv/2,
     counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت الصف عند B = "+row.B.toFixed(1)+" mT: القطر "+row.diam.toFixed(1)+" cm فنصف القطر "+row.r.toFixed(2)+" cm، وهو محسوب في الاستخراج. مجالات محسوبة "+ex.gates.distinct+" من 8.",
     "You recorded the row at B = "+row.B.toFixed(1)+" mT: diameter "+row.diam.toFixed(1)+" cm, radius "+row.r.toFixed(2)+" cm, counted in the extraction. Counted fields "+ex.gates.distinct+" of 8.");
 },
 excludedText:function(row){
   if(row.cause==="offgrid")
     return T("سجّلت الصف عند B = "+row.B.toFixed(1)+" mT لكنه مستبعد من الاستخراج: القطر "+row.diam.toFixed(1)+" cm خارج شبكة قياس الأنبوب من 2.2 إلى 15 cm. المطلوب: مجال يجعل المسار داخل الشبكة.",
       "You recorded the row at B = "+row.B.toFixed(1)+" mT but it is excluded from the extraction: the diameter "+row.diam.toFixed(1)+" cm lies outside the tube measuring grid of 2.2 to 15 cm. Required: a field that keeps the path inside the grid.");
   return T("سجّلت الصف عند B = "+row.B.toFixed(1)+" mT لكنه مستبعد من الاستخراج: هذا المجال محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: مجال آخر متباعد.",
     "You recorded the row at B = "+row.B.toFixed(1)+" mT but it is excluded from the extraction: this field is already counted in your table and repeating it adds no new point to the line. Required: another well-spread field.");
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:T("مفاتيح المنصة","Bench switches"),
     options:[
      {label:T("مصراع البندقية","Gun shutter"),
       sub:st.shutter?T("مفتوح","OPEN"):T("مغلق","CLOSED"),on:st.shutter},
      {label:T("مدى الفولتميتر","Voltmeter range"),
       sub:st.range+" V",on:st.range===150}],
     pick:function(i){
       if(i===0){b.shutter=!b.shutter;api.paintAll();api.snd("tap");
         api.hint(b.shutter
           ?T("فتحت مصراع البندقية: المسار المضيء ظاهر الآن. اضبط المجال وسجّل.",
              "You opened the gun shutter: the glowing path stands now. Set the field and record.")
           :T("أغلقت مصراع البندقية: لا مسار ولا تسجيل والمصراع مغلق.",
              "You closed the gun shutter: no path and no recording with the shutter closed."));
       }else{
         b.range=b.range===150?300:150;api.paintAll();api.snd("tap");
         api.hint(T("مدى الفولتميتر الآن "+b.range+" V.",
           "The voltmeter range is now "+b.range+" V."));
       }}},
    {title:T("المجال B (mT)","Field B (mT)"),
     options:fieldsOf(sm).map(function(B){return{label:"B = "+B.toFixed(1)+" mT",
       sub:B===st.B?T("المجال الآن","Field now")
         :(sm.rows.some(function(r){return r.counted&&r.B===B;})
           ?T("محسوب في جدولك","Counted in your table")
           :T("لم يُقَس بعد","Not measured yet")),
       on:B===st.B};}),
     pick:function(i){b.B=fieldsOf(sm)[i];api.paintAll();api.snd("tap");}},
    {title:T("بندقية الإلكترونات","Electron gun"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("مجالات محسوبة ","Counted fields ")+ex.gates.distinct+"/8",
       T("الجهد ثابت طوال السلسلة","Voltage fixed through the series")]}
   ];
 },
 dragStart:function(b,sm,st,p){
   if(!st.shutter)return false;
   var mx=360+Math.min(118,st.r*9);
   return Math.abs(p.x-mx)<=40&&p.y>=100&&p.y<=350;
 },
 dragMove:function(b,sm,st,p,api){
   /* dragging the marker re-reads the diameter at the nearest
      field station whose far edge the marker now touches */
   var best=fieldsOf(sm)[0],bd=1e9;
   fieldsOf(sm).forEach(function(B){
     var mx=360+Math.min(118,(diamOf(sm,B)/2)*9);
     if(Math.abs(mx-p.x)<bd){bd=Math.abs(mx-p.x);best=B;}
   });
   if(best!==b.B){b.B=best;api.paintAll();}
 },
 tap:function(b,sm,st,p,api){
   if(Math.hypot(p.x-96,p.y-300)<=44){
     var i=fieldsOf(sm).indexOf(b.B);
     b.B=fieldsOf(sm)[(i+1)%8];api.paintAll();api.snd("tap");
     return;
   }
   if(Math.hypot(p.x-640,p.y-300)<=44){
     b.range=b.range===150?300:150;api.paintAll();api.snd("tap");
   }
 },
 keys:function(b,sm,st,e,api){
   var i=fieldsOf(sm).indexOf(b.B);
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){
     b.B=fieldsOf(sm)[Math.min(7,i+1)];api.paintAll();return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){
     b.B=fieldsOf(sm)[Math.max(0,i-1)];api.paintAll();return true;}
   return false;
 },
 sortRows:function(rows){rows.sort(function(a,b){return a.B-b.B;});},
 reportRows:function(rows){
   return rows.map(function(r){return[r.B,r.r];});},
 reportCols:{B:["المجال B (mT)","Field B (mT)"],
   r:["نصف القطر r (cm)","Radius r (cm)"]},
 meta:function(sm,ex){return{gun:sm.key,V:sm.V,
   pqExt:+ex.pqExt.toExponential(3)};}
};
window.ORB_NUC_ENGINE(spec);
})();
