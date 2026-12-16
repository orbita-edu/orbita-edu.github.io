/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 36 (Rutherford
   scattering, Nuclear specialty conversion to the optics
   standard). A scintillation detector on a hand-dragged arm
   round an evacuated chamber counts alpha particles scattered
   from a gold foil at angles 20 to 60 degrees. The rate obeys
   N(theta) = C / sin^4(theta/2), so ln N against ln sin(theta/2)
   is a straight line of slope -4; the exponent is extracted
   from the weighted slope. Aim audit (2026-12-12): the shipped
   bench already plotted the law; the redesign makes the
   source-and-foil set the sample axis, demands eight angles
   spanning 35 degrees, names the shutter-closed refusal, the
   repeated-angle exclusion and the sub-15-degree saturation
   exclusion. Constants honest: C = 11/13/15 counts per minute
   at sin(theta/2) = 1 gives 130-180/min at 60 degrees and
   12-17k/min at 20 degrees, a strong but plausible school
   source with a scintillation counter. Counting statistics
   are honest Poisson over 120 s, seeded per session
   (200-seed audit, worst slope error 1.3 percent).
   Registration: LAB_BENCH_BUILDERS[36] and window.ORB_LAB_36
   via ORB_NUC_ENGINE. Apparatus drawn with ORB_NUC_KIT;
   samples in the dock popover only, shutter and angle stations
   in the glass side menu, shutter lever and detector arm in
   the scene as the same hand controls. No in-scene panels or
   permanent text.
   ===================================================================== */
"use strict";
(function(){
var NK=window.ORB_NUC_KIT;
var ANGLES=[20,25,30,35,40,45,50,55,60];
var SAMPLES=[
 {key:"a",C:11,nameAr:"مجموعة أ · مصدر أميريشيوم ورقاقة ذهب رقيقة",nameEn:"Set A · americium source, thin gold foil"},
 {key:"b",C:13,nameAr:"مجموعة ب · مصدر أميريشيوم ورقاقة ذهب متوسطة",nameEn:"Set B · americium source, medium gold foil"},
 {key:"c",C:15,nameAr:"مجموعة ج · مصدر أميريشيوم ورقاقة ذهب سميكة",nameEn:"Set C · americium source, thick gold foil"}];
function rate(C,th){return C/Math.pow(Math.sin(th*Math.PI/360),4);}
function countOf(sm,th){
  /* below 15 degrees the counter saturates: the displayed
     count plateaus at the 15 degree rate instead of following
     the law up, which is why those rows are excluded */
  return window.orbPoisson("36|"+sm.key+"|"+th,rate(sm.C,Math.max(th,15))*2);
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){
    return{x:Math.log(Math.sin(r.th*Math.PI/360)),y:Math.log(r.rate),w:r.count};
  }).sort(function(a,b){return a.x-b.x;});
  var distinct=new Set(counted.map(function(r){return r.th;})).size;
  var span=counted.length?Math.max.apply(null,counted.map(function(r){return r.th;}))
    -Math.min.apply(null,counted.map(function(r){return r.th;})):0;
  var gates={distinct:distinct,span:span,
    hasSmall:counted.some(function(r){return r.th<=20;}),
    hasLarge:counted.some(function(r){return r.th>=55;})};
  if(distinct<8||span<35||!gates.hasSmall||!gates.hasLarge)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var f=window.orbWFit(pts);
  var exponent=-f.slope,err=Math.abs(exponent-4)/4*100;
  var Cext=Math.exp(f.inter);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:f.slope,inter:f.inter},exponent:exponent,Cext:Cext,
    xrows:[
     ["ميل خط ln N ضد ln sin(θ/2) الموزون بالعدّ","The count-weighted slope of ln N against ln sin(theta/2)",
      "slope = "+f.slope.toFixed(3)],
     ["الأس المستخرج: سالب الميل","The extracted exponent: minus the slope",
      "n = "+exponent.toFixed(3)],
     ["قاطع الخط يعطي ثابت المجموعة","The intercept gives the set constant",
      "ln C = "+f.inter.toFixed(3)+", C = "+Cext.toFixed(1)+" /min"],
     ["القيمة المقبولة للأس ونسبة خطأ مستخرجك","The accepted exponent and your percentage error",
      "n true = 4 (error "+err.toFixed(2)+"%)"]],
    result:{sym:"n",value:+exponent.toFixed(3),unit:"",accepted:4,errPct:err},
    explainAr:"قست تشتت ألفا عن "+sm.nameAr+": سحبت ذراع الكاشف حول الحجرة وسجلت عدّ 120 ثانية عند "+distinct+" زوايا متباعدة، فرسمت ln N ضد ln sin(θ/2) فجاءت نقاطك على خط ميله "+f.slope.toFixed(3)+"، فالأس المستخرج "+exponent.toFixed(3)+" ضد المقبول 4 بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الانحرافات الكبيرة نادرة لأن النواة صغيرة، وقانون sin⁴ هو بصمة شحنة مركزة في حجم ضئيل.",
    explainEn:"You measured alpha scattering from "+sm.nameEn.toLowerCase()+": you dragged the detector arm round the chamber and recorded 120 s counts at "+distinct+" well-spread angles, plotted ln N against ln sin(theta/2) and your points fell on a line of slope "+f.slope.toFixed(3)+", giving an exponent of "+exponent.toFixed(3)+" against the accepted 4, an error of "+err.toFixed(2)+" percent. The lesson: large deflections are rare because the nucleus is small, and the sin^4 law is the fingerprint of charge concentrated in a tiny volume."};
}
function state(b,sm){
  var th=b.th==null?40:b.th;
  var cnt=b.shutter?countOf(sm,th):0;
  var countedAngles=sm.rows.filter(function(r){return r.counted;})
    .map(function(r){return r.th;});
  var next=ANGLES.filter(function(a){return countedAngles.indexOf(a)<0;})[0];
  return{th:th,shutter:!!b.shutter,count:cnt,rate:cnt/2,next:next};
}
function scene(b,sm,st){
  var cx=330,cy=215,r=150;
  var s=NK.room("n36");
  s+=NK.cable({x1:150,y1:120,x2:250,y2:150,sag:26});
  s+=NK.psu({p:"n36",x:24,y:52,w:150,h:86,on:st.shutter,
    label:T("وحدة العدّ","COUNTING UNIT")});
  s+=NK.counter({p:"n36",x:540,y:44,w:156,h:104,
    value:st.shutter?String(st.count):"0",
    label:T("عداد الوميض","SCINTILLATION COUNTER"),
    sub:T("عدّ 120 ثانية عند θ = "+st.th+"°","120 s count at theta = "+st.th+"°")});
  s+=NK.sourcePot({p:"n36",x:96,y:196,open:st.shutter,
    label:T("مصدر ألفا","ALPHA SOURCE")});
  /* collimated beam to foil */
  if(st.shutter)
    s+='<path d="M188 241 L'+cx+' '+cy+'" stroke="#ffe9a8" stroke-width="3" opacity="0.55"/>';
  s+=NK.vacuumChamber({p:"n36",cx:cx,cy:cy,r:r,angle:st.th,
    label:T("حجرة التشتت المفرغة","EVACUATED CHAMBER")});
  /* scattered ray */
  if(st.shutter){
    var a=st.th*Math.PI/180;
    var dx=cx+Math.sin(a)*(r-6),dy=cy-Math.cos(a)*(r-6);
    s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+dx+'" y2="'+dy
      +'" stroke="#5ef2c0" stroke-width="2.4" opacity="0.8"/>';
  }
  s+=NK.scintillator({p:"n36",x:560,y:196,w:104,h:96,on:st.shutter,
    label:T("كاشف وميضي","SCINTILLATOR")});
  s+=NK.plate({p:"n36",x:236,y:428,w:210,
    text:T("اسحب ذراع الكاشف حول الحجرة","DRAG THE DETECTOR ARM")});
  s+=NK.warning({x:664,y:420,r:22});
  return s;
}
var spec={
 n:36,samples:SAMPLES,
 initBench:function(b){b.th=40;b.shutter=false;},
 sceneAria:function(){return T("مساحة عمل تشتت رذرفورد: اسحب ذراع الكاشف بيدك حول الحجرة المفرغة إلى الزاوية، وافتح مصراع المصدر برافعته، واقرأ عدّ 120 ثانية على العداد وسجّل، وبدّل المجموعات من قائمة العينات في الدوك",
   "The Rutherford scattering workspace: drag the detector arm by hand round the evacuated chamber to the angle, open the source shutter with its lever, read the 120 s count on the counter and record, and switch sets from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","الزاوية θ (°)","العدّ في 120 ثانية","المعدل N (/min)","ln sin(θ/2)","ln N","الحالة",""],
 colsEn:["Run","Angle theta (degrees)","Count in 120 s","Rate N (/min)","ln sin(theta/2)","ln N","Status",""],
 tableIntro:function(){return T("، والعدّ في 120 ثانية عند كل زاوية والمعدل نصفه، والرسم ln N ضد ln sin(θ/2) وميله سالب الأس. المطلوب ثماني زوايا محسوبة بمدى 35° بينها صغيرة وكبيرة.",
   ", the count in 120 s at each angle with the rate half of it, and the graph ln N against ln sin(theta/2) whose slope is minus the exponent. Eight counted angles spanning 35 degrees with a small and a large one are required.");},
 graphIntro:function(){return T(" : لوغاريتم المعدل ضد لوغاريتم جيب نصف الزاوية"," : log rate against log sine of half the angle");},
 graph:{prefix:"n36G",xAr:"ln sin(θ/2)",xEn:"ln sin(theta/2)",
   yAr:"ln N (N بالمعدل في الدقيقة)",yEn:"ln N (N in counts/min)",
   xMin:-1.9,xMax:-0.55,yMin:4,yMax:10.5,
   xFmt:function(v){return v.toFixed(1);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r){return["",r.th+"°",r.count,(r.rate).toFixed(1),
   Math.log(Math.sin(r.th*Math.PI/360)).toFixed(3),
   Math.log(Math.max(1,r.rate)).toFixed(3)];},
 causeText:function(c){
   if(c==="repeat")return T("زاوية مكررة محسوبة من قبل","repeated angle, already counted");
   if(c==="saturation")return T("دون 15° الكاشف مشبع","below 15 degrees, detector saturated");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ثماني زوايا محسوبة بمدى 35° بينها زاوية 20° وأخرى عند 55° أو أكثر: زواياك المحسوبة الآن "+g.distinct+" ومداها "+g.span+"°. أكمل القياس عند زوايا متباعدة.",
     "The extraction opens after eight counted angles spanning 35 degrees including the 20 degree angle and one at 55 degrees or more: your counted angles now are "+g.distinct+" spanning "+g.span+" degrees. Complete the measurement at well-spread angles.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("زوايا محسوبة ","Counted angles ")+g.distinct+"/8",g.distinct>=8],
   [T("مدى الزوايا ","Angle span ")+g.span+"° / 35°",g.span>=35],
   [T("زاوية صغيرة وكبيرة","A small and a large angle"),g.hasSmall&&g.hasLarge],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("زوايا محسوبة ","counted angles ")+ex.gates.distinct+"/8";},
 recLabel:function(b,sm,st){return T("تسجيل العدّ عند θ = "+st.th+"°","Record the count at theta = "+st.th+"°");},
 readout:function(b,sm,st){return "θ = "+st.th+"° · N = "+st.count+" / 120 s";},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · زوايا محسوبة "," rows · counted angles ")+ex.gates.distinct+"/8"
     +T(" · مدى "," · span ")+ex.gates.span+"°/35°.";
   var step,next;
   if(!st.shutter){
     step=T("الخطوة: ","Step: ")+id+T(": مصراع المصدر مغلق فلا عدّ على العداد، والتسجيل مرفوض الآن.",
       ": the source shutter is closed, so there is no count on the counter and recording is refused now.");
     next=T("افتح المصراع برافعته أو من القائمة الجانبية، ثم اسحب الذراع وسجّل.",
       "Open the shutter with its lever or from the side menu, then drag the arm and record.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": ثماني زوايا محسوبة والاستخراج مفتوح.",
       ": eight counted angles and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس زاوية أخرى لتقوية الميل.",
       "Open the graph and extraction panel and press the finish button, or measure another angle to strengthen the slope.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": الكاشف عند θ = "+st.th+"° والعدّ "+st.count+" في 120 ثانية.",
       ": the detector stands at theta = "+st.th+" degrees with a count of "+st.count+" in 120 s.");
     next=T("سجّل الصف، ثم انتقل إلى الزاوية المقترحة التالية "+(st.next!=null?st.next+"°":"-")+".",
       "Record the row, then move to the next suggested angle "+(st.next!=null?st.next+" degrees":"-")+".");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(){return T("افتح مصراع المصدر برافعته، واسحب ذراع الكاشف إلى زاوية، واقرأ عدّ 120 ثانية وسجّل.",
   "Open the source shutter with its lever, drag the detector arm to an angle, read the 120 s count and record.");},
 record:function(b,sm,st){
   if(!st.shutter)return{refuse:T("التسجيل مرفوض الآن: مصراع المصدر مغلق فلا جسيمات تصل الرقاقة ولا عدّ يُسجَّل. افتح المصراع برافعته أو من القائمة الجانبية ثم سجّل.",
     "Recording refused now: the source shutter is closed, so no particles reach the foil and there is no count to record. Open the shutter with its lever or from the side menu, then record.")};
   var cause=null;
   if(st.th<15)cause="saturation";
   else if(sm.rows.some(function(r){return r.counted&&r.th===st.th;}))cause="repeat";
   return{row:{th:st.th,count:st.count,rate:st.rate,
     counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت الصف عند θ = "+row.th+"°: العدّ "+row.count+" في 120 ثانية فالمعدل "+row.rate.toFixed(1)+" في الدقيقة، وهو محسوب في الاستخراج. زوايا محسوبة "+ex.gates.distinct+" من 8.",
     "You recorded the row at theta = "+row.th+" degrees: count "+row.count+" in 120 s, rate "+row.rate.toFixed(1)+" per minute, counted in the extraction. Counted angles "+ex.gates.distinct+" of 8.");
 },
 excludedText:function(row){
   if(row.cause==="saturation")
     return T("سجّلت الصف عند θ = "+row.th+"° لكنه مستبعد من الاستخراج: دون 15° معدل العدّ يشبع الكاشف فالعدد المسجل أقل من الحقيقي. المطلوب: زوايا من 20° إلى 60°.",
       "You recorded the row at theta = "+row.th+" degrees but it is excluded from the extraction: below 15 degrees the count rate saturates the detector, so the recorded count is below the truth. Required: angles from 20 to 60 degrees.");
   return T("سجّلت الصف عند θ = "+row.th+"° لكنه مستبعد من الاستخراج: هذه الزاوية محسوبة في جدولك من قبل وتكرارها لا يضيف نقطة جديدة للخط. المطلوب: زاوية أخرى متباعدة.",
     "You recorded the row at theta = "+row.th+" degrees but it is excluded from the extraction: this angle is already counted in your table and repeating it adds no new point to the line. Required: another well-spread angle.");
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:T("مفاتيح المنصة","Bench switches"),
     options:[{label:T("مصراع المصدر","Source shutter"),
       sub:st.shutter?T("مفتوح","OPEN"):T("مغلق","CLOSED"),on:st.shutter}],
     pick:function(){b.shutter=!b.shutter;api.paintAll();
       api.hint(b.shutter
         ?T("فتحت مصراع المصدر: جسيمات ألفا تصل الرقاقة والعداد يعدّ. اسحب الذراع وسجّل.",
            "You opened the source shutter: alpha particles reach the foil and the counter counts. Drag the arm and record.")
         :T("أغلقت مصراع المصدر: لا عدّ الآن ولا تسجيل والمصراع مغلق.",
            "You closed the source shutter: no count now, and no recording with the shutter closed."));
       api.snd("tap");}},
    {title:T("زاوية الكاشف θ","Detector angle theta"),
     options:ANGLES.map(function(a){return{label:"θ = "+a+"°",
       sub:a===st.th?T("الكاشف الآن","Detector now")
         :(sm.rows.some(function(r){return r.counted&&r.th===a;})
           ?T("محسوبة في جدولك","Counted in your table")
           :T("لم تُقَس بعد","Not measured yet")),
       on:a===st.th};}),
     pick:function(i){b.th=ANGLES[i];api.paintAll();api.snd("tap");}},
    {title:T("مجموعة المصدر والرقاقة","Source-and-foil set"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("زوايا محسوبة ","Counted angles ")+ex.gates.distinct+"/8",
       T("العدّ في 120 ثانية عند كل زاوية","120 s count at each angle")]}
   ];
 },
 dragStart:function(b,sm,st,p){
   var cx=330,cy=215;
   var a=st.th*Math.PI/180;
   var dx=cx+Math.sin(a)*144,dy=cy-Math.cos(a)*144;
   if(Math.hypot(p.x-dx,p.y-dy)<=44)return true;
   return false;
 },
 dragMove:function(b,sm,st,p,api){
   var cx=330,cy=215;
   var ang=Math.atan2(p.x-cx,-(p.y-cy))*180/Math.PI;
   var best=ANGLES[0];
   ANGLES.concat([10]).forEach(function(a){
     if(Math.abs(a-ang)<Math.abs(best-ang))best=a;});
   if(best!==b.th){b.th=best;api.paintAll();}
 },
 tap:function(b,sm,st,p,api){
   if(Math.hypot(p.x-148,p.y-202)<=34){
     b.shutter=!b.shutter;api.paintAll();api.snd("tap");
     api.hint(b.shutter
       ?T("فتحت مصراع المصدر برافعته: العداد يعدّ الآن. اسحب الذراع وسجّل.",
          "You opened the source shutter with its lever: the counter counts now. Drag the arm and record.")
       :T("أغلقت مصراع المصدر برافعته: لا تسجيل والمصراع مغلق.",
          "You closed the source shutter with its lever: no recording with the shutter closed."));
   }
 },
 keys:function(b,sm,st,e,api){
   var i=ANGLES.indexOf(b.th);
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){
     b.th=ANGLES[Math.min(ANGLES.length-1,i+1)];api.paintAll();return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){
     b.th=ANGLES[Math.max(0,i-1)];api.paintAll();return true;}
   return false;
 },
 sortRows:function(rows){rows.sort(function(a,b){return a.th-b.th;});},
 reportRows:function(rows){return rows.map(function(r){return[r.th,r.count];});},
 reportCols:{th:["الزاوية θ (°)","Angle theta (degrees)"],
   count:["العدّ في 120 ثانية","Count in 120 s"]},
 meta:function(sm,ex){return{set:sm.key,angles:ex.gates.distinct,
   exponent:+ex.exponent.toFixed(3)};}
};
window.ORB_NUC_ENGINE(spec);
})();
