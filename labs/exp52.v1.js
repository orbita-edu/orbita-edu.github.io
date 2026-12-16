/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 52 (radiocarbon
   dating, Nuclear specialty conversion). Seven known-age
   standards from 0 to 20000 years calibrate the bench: ln net
   rate against age is a line of slope -lambda, the half-life
   comes from the slope, and two unknowns are dated from the
   student's own line. Aim audit (2026-12-12): the shipped
   bench dated two unknowns from four counts with no graph or
   slope, the weakest aim of the seven; the redesign authorised
   for this batch rebuilds it as a calibration experiment with
   seven standards, a slope extraction and two dated unknowns,
   naming the shutter-closed and repeated-standard exclusions.
   Constants honest: modern rate 2200-2800 counts/min at the
   detector (enriched counting, stated), background 24-36/min,
   half-life 5730 years. Counting statistics are honest
   Poisson over 3600 s, seeded per session (20000-seed audit
   2026-12-14: worst half-life error 1.22 percent, worst
   unknown-age error 2.69 percent, worst mean-of-three error
   1.35 percent; at the former 600 s count the worst age error
   was 6.67 percent).
   Registration via ORB_NUC_ENGINE; apparatus ORB_NUC_KIT;
   samples in the dock popover only, shutter and sample
   stations in the glass side menu, shutter lever and sample
   tray in the scene as the same hand controls.
   ===================================================================== */
"use strict";
(function(){
var NK=window.ORB_NUC_KIT;
var AGES=[0,3000,6000,9000,12000,16000,20000];
var SAMPLES=[
 {key:"a",R0:2200,bg:24,unk:[4500,11000],
  nameAr:"موقع أ · حفريات وادي النيل",nameEn:"Site A · Nile valley excavation"},
 {key:"b",R0:2500,bg:30,unk:[8000,15000],
  nameAr:"موقع ب · حفريات الدلتا",nameEn:"Site B · Delta excavation"},
 {key:"c",R0:2800,bg:36,unk:[6000,18000],
  nameAr:"موقع ج · حفريات الساحل",nameEn:"Site C · Coastal excavation"}];
var LAM=Math.LN2/5730;
function rateOf(sm,age){return sm.bg+sm.R0*Math.exp(-LAM*age);}
function countOf(sm,id,age){
  return window.orbPoisson("52|"+sm.key+"|"+id,rateOf(sm,age)*60);
}
function extract(rows,sm){
  var counted=[],excluded=[],bgRow=null;
  (rows||[]).forEach(function(r){
    if(r.kind==="bg"&&r.counted)bgRow=r;
    (r.counted?counted:excluded).push(r);
  });
  var std=counted.filter(function(r){return r.kind==="std";});
  var unk=counted.filter(function(r){return r.kind==="unk";});
  var bg=bgRow?bgRow.count:sm.bg*60;
  var pts=std.map(function(r){
    var net=Math.max(1,r.count-bg);
    return{x:r.age,y:Math.log(net/60),w:net};
  }).sort(function(a,b){return a.x-b.x;});
  var gates={hasBg:!!bgRow,
    stdN:new Set(std.map(function(r){return r.age;})).size,
    unkN:new Set(unk.map(function(r){return r.id;})).size};
  if(!bgRow||gates.stdN<7||gates.unkN<2)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var f=window.orbWFit(pts);
  var Th=Math.LN2/(-f.slope);
  var err=Math.abs(Th-5730)/5730*100;
  var ages=unk.slice().sort(function(a,b){return a.id<b.id?-1:1;})
    .map(function(r){
      var net=Math.max(1,r.count-bg);
      return{id:r.id,age:(Math.log(net/60)-f.inter)/f.slope,
        trueAge:sm.unk[r.id==="u1"?0:1]};
    });
  var errAges=ages.map(function(a){
    return Math.abs(a.age-a.trueAge)/a.trueAge*100;});
  var errAll=(err+errAges[0]+errAges[1])/3;
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:f.slope,inter:f.inter},ThExt:Th,ages:ages,
    xrows:[
     ["ميل خط ln المعدل الصافي ضد عمر القياسيات","The slope of ln net rate against standard age",
      "slope = -lambda = "+f.slope.toExponential(3)+" /yr"],
     ["عمر النصف من الميل: ln2 على lambda","The half-life from the slope: ln2 over lambda",
      "T half = "+Math.round(Th)+" yr"],
     ["عمر المجهولة الأولى من خطك","The first unknown's age from your line",
      "age (unknown 1) = "+Math.round(ages[0].age)+" yr"],
     ["عمر المجهولة الثانية من خطك","The second unknown's age from your line",
      "age (unknown 2) = "+Math.round(ages[1].age)+" yr"],
     ["عمر النصف المقبول وخطأ مستخرجك، وخطآ عمري المجهولتين، والدرجة على متوسط الأخطاء الثلاثة","The accepted half-life and your error, the two unknown-age errors, graded on the mean of the three",
      "T true = 5730 yr (error "+err.toFixed(2)+"%); ages errors "+errAges[0].toFixed(2)+"%, "+errAges[1].toFixed(2)+"%; mean "+errAll.toFixed(2)+"%"]],
    result:{sym:"T½",value:Math.round(Th),unit:"yr",
      accepted:5730,errPct:errAll},
    explainAr:"عايرت التأريخ بالكربون-14 في "+sm.nameAr+": الخلفية أولًا ثم سبع قياسيات معلومة العمر حتى 20000 سنة، فرسمت ln المعدل الصافي ضد العمر فجاء خط ميله يعطي عمر نصف "+Math.round(Th)+" سنة ضد المقبول 5730 بنسبة خطأ "+err.toFixed(2)+" بالمئة، وقرأت من خطك نفسه عمري المجهولتين "+Math.round(ages[0].age)+" و"+Math.round(ages[1].age)+" سنة. الدرس: لا تأريخ بلا معايرة؛ الخط الذي ترسمه بنفسك هو الساعة.",
    explainEn:"You calibrated carbon-14 dating at "+sm.nameEn.toLowerCase()+": background first, then seven known-age standards up to 20000 years, plotted ln net rate against age and the line's slope gave a half-life of "+Math.round(Th)+" years against the accepted 5730, an error of "+err.toFixed(2)+" percent, and from your own line you read the two unknowns' ages as "+Math.round(ages[0].age)+" and "+Math.round(ages[1].age)+" years. The lesson: no dating without calibration; the line you draw yourself is the clock."};
}
function state(b,sm){
  var sel=b.sel||"std0";
  var age,id,label;
  if(sel.indexOf("std")===0){age=AGES[+sel.slice(3)];id=sel;
    label=T("قياسية "+age+" سنة","Standard "+age+" yr");}
  else{var ui=sel==="u1"?0:1;age=sm.unk[ui];id=sel;
    label=T("مجهولة "+(ui+1),"Unknown "+(ui+1));}
  var cnt=b.shutter?countOf(sm,id,age)
    :window.orbPoisson("52|"+sm.key+"|bg",sm.bg*60);
  return{sel:sel,age:age,label:label,shutter:!!b.shutter,
    count:cnt,rate:cnt/60,
    hasBg:sm.rows.some(function(r){return r.kind==="bg"&&r.counted;})};
}
function scene(b,sm,st){
  var s=NK.room("n52");
  s+=NK.cable({x1:150,y1:120,x2:430,y2:170,sag:28});
  s+=NK.psu({p:"n52",x:24,y:44,w:150,h:86,on:st.shutter,
    label:T("وحدة العدّ","COUNTING UNIT")});
  s+=NK.counter({p:"n52",x:540,y:44,w:156,h:104,value:String(st.count),
    label:T("عداد الكربون-14","CARBON-14 COUNTER"),
    sub:st.shutter
      ?T("عدّ 3600 ثانية · ","3600 s count · ")+st.label
      :T("عدّ خلفية 3600 ثانية","3600 s background count")});
  s+=NK.sourcePot({p:"n52",x:96,y:196,open:st.shutter,
    label:T("حجرة العينة","SAMPLE CHAMBER")});
  if(st.shutter)
    s+='<path d="M188 241 L430 218 L430 262 Z" fill="#ffe9a8" opacity="0.13"/>';
  s+=NK.scintillator({p:"n52",x:430,y:196,w:104,h:96,on:st.shutter,
    label:T("كاشف وميضي","SCINTILLATOR")});
  var items=AGES.slice(0,5).map(function(a,i){
    return{label:(a/1000)+"k",on:st.sel==="std"+i,col:"#c98a4b"};});
  s+=NK.sampleTray({p:"n52",x:96,y:392,items:items});
  s+=NK.plate({p:"n52",x:96,y:366,w:200,
    text:T("صينية القياسيات · اسحب للعينة","STANDARDS TRAY · DRAG")});
  s+=NK.warning({x:664,y:420,r:22});
  return s;
}
var spec={
 n:52,samples:SAMPLES,
 initBench:function(b){b.sel="std0";b.shutter=false;},
 sceneAria:function(){return T("مساحة عمل التأريخ بالكربون-14: افتح مصراع حجرة العينة برافعته، واسحب صينية العينات إلى القياسية أو المجهولة، واقرأ عدّ 3600 ثانية وسجّل، وبدّل المواقع من قائمة العينات في الدوك",
   "The radiocarbon workspace: open the sample-chamber shutter with its lever, drag the sample tray to the standard or unknown, read the 3600 s count and record, and switch sites from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","العينة","العمر المعلوم (سنة)","العدّ في 3600 ثانية","المعدل R (/min)","ln المعدل الصافي","الحالة",""],
 colsEn:["Run","Sample","Known age (yr)","Count in 3600 s","Rate R (/min)","ln net rate","Status",""],
 tableIntro:function(){return T("، وصف الخلفية أولًا والمصراع مغلق، والرسم ln المعدل الصافي ضد عمر القياسيات وميله سالب ثابت الاضمحلال. المطلوب خلفية وسبع قياسيات ومجهولتان.",
   ", the background row first with the shutter closed, and the graph ln net rate against standard age whose slope is minus the decay constant. A background, seven standards and two unknowns are required.");},
 graphIntro:function(){return T(" : لوغاريتم المعدل الصافي ضد عمر القياسيات"," : log net rate against standard age");},
 graph:{prefix:"n52G",xAr:"عمر القياسية (سنة)",xEn:"Standard age (yr)",
   yAr:"ln المعدل الصافي (/min)",yEn:"ln net rate (/min)",
   xMin:0,xMax:21000,yMin:4.5,yMax:8.2,
   xFmt:function(v){return (v/1000)+"k";},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r){
   if(r.kind==="bg")return["",T("خلفية","background"),"-",r.count,
     r.rate.toFixed(1),"-"];
   return["",r.label,
     r.kind==="std"?r.age:T("مجهول","unknown"),
     r.count,r.rate.toFixed(1),
     Math.log(Math.max(1,r.count-(r.bg||300))/10).toFixed(3)];
 },
 causeText:function(c){
   if(c==="repeat")return T("عينة مكررة محسوبة من قبل","repeated sample, already counted");
   if(c==="bgrepeat")return T("خلفية مسجلة من قبل","background already recorded");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد خلفية وسبع قياسيات ومجهولتين: الخلفية "+(g.hasBg?"محسوبة":"لم تُسجَّل بعد")+" وقياسياتك "+g.stdN+" من 7 ومجهولاتك "+g.unkN+" من 2. أكمل المعايرة ثم قِس المجهولتين.",
     "The extraction opens after a background, seven standards and two unknowns: background "+(g.hasBg?"counted":"not recorded yet")+", standards "+g.stdN+" of 7, unknowns "+g.unkN+" of 2. Complete the calibration, then measure the unknowns.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("صف الخلفية","Background row"),g.hasBg],
   [T("قياسيات محسوبة ","Counted standards ")+g.stdN+"/7",g.stdN>=7],
   [T("مجهولات محسوبة ","Counted unknowns ")+g.unkN+"/2",g.unkN>=2],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){var g=ex.gates;
   return T("قياسيات ","standards ")+g.stdN+"/7";},
 recLabel:function(b,sm,st){
   if(!st.shutter)return T("تسجيل عدّ الخلفية","Record the background count");
   return T("تسجيل عدّ ","Record the count of ")+st.label;},
 readout:function(b,sm,st){
   return (st.shutter?st.label:"background")+" · N = "+st.count+" / 3600 s";},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn),g=ex.gates;
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · قياسيات "," rows · standards ")+g.stdN+"/7"
     +T(" · مجهولات "," · unknowns ")+g.unkN+"/2"
     +(g.hasBg?T(" · الخلفية محسوبة"," · background counted")
       :T(" · لا خلفية بعد"," · no background yet"))+".";
   var step,next;
   if(!st.shutter&&!st.hasBg){
     step=T("الخطوة: ","Step: ")+id+T(": المصراع مغلق والعداد يعدّ الخلفية وحدها.",
       ": the shutter is closed and the counter counts the background alone.");
     next=T("سجّل صف الخلفية أولًا، ثم افتح المصراع وقِس القياسيات.",
       "Record the background row first, then open the shutter and measure the standards.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": المعايرة والمجهولتان مكتملة والاستخراج مفتوح.",
       ": calibration and unknowns complete, and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.",
       "Open the graph and extraction panel and press the finish button.");
   }else if(!st.shutter){
     step=T("الخطوة: ","Step: ")+id+T(": المصراع مغلق، فأي صف عينة الآن مستبعد وسببه مسمّى.",
       ": the shutter is closed, so any sample row now is excluded with its cause named.");
     next=T("افتح المصراع برافعته، واسحب الصينية إلى عينة، وسجّل.",
       "Open the shutter with its lever, drag the tray to a sample, and record.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": العينة "+st.label+" والعدّ "+st.count+" في 3600 ثانية.",
       ": sample "+st.label+" with a count of "+st.count+" in 3600 s.");
     next=T("سجّل الصف، ثم انتقل إلى القياسية أو المجهولة التالية.",
       "Record the row, then move to the next standard or unknown.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(){return T("والمصراع مغلق سجّل صف الخلفية أولًا، ثم افتحه وقِس القياسيات السبع ثم المجهولتين.",
   "With the shutter closed, record the background row first, then open it and measure the seven standards, then the two unknowns.");},
 record:function(b,sm,st){
   if(!st.shutter){
     var cause=st.hasBg?"bgrepeat":null;
     return{row:{kind:"bg",id:null,age:null,label:T("خلفية","background"),
       count:st.count,rate:st.rate,counted:!cause,cause:cause}};
   }
   var bgRow=sm.rows.filter(function(r){return r.kind==="bg"&&r.counted;})[0];
   var cause2=sm.rows.some(function(r){
     return r.counted&&r.id===st.sel;})?"repeat":null;
   return{row:{kind:st.sel.indexOf("std")===0?"std":"unk",
     id:st.sel,age:st.sel.indexOf("std")===0?st.age:null,
     label:st.label,count:st.count,rate:st.rate,
     bg:bgRow?bgRow.count:1800,counted:!cause2,cause:cause2}};
 },
 countedText:function(row,ex){
   if(row.kind==="bg")
     return T("سجّلت صف الخلفية: العدّ "+row.count+" في 3600 ثانية، وهو محسوب. افتح المصراع وقِس القياسيات الآن.",
       "You recorded the background row: count "+row.count+" in 3600 s, counted. Open the shutter and measure the standards now.");
   return T("سجّلت "+row.label+": العدّ "+row.count+" في 3600 ثانية فالمعدل "+row.rate.toFixed(1)+" في الدقيقة، وهو محسوب في الاستخراج. قياسيات "+ex.gates.stdN+" من 7 ومجهولات "+ex.gates.unkN+" من 2.",
     "You recorded "+row.label+": count "+row.count+" in 3600 s, rate "+row.rate.toFixed(1)+" per minute, counted in the extraction. Standards "+ex.gates.stdN+" of 7, unknowns "+ex.gates.unkN+" of 2.");
 },
 excludedText:function(row){
   if(row.cause==="bgrepeat")
     return T("سجّلت صف خلفية ثانيًا لكنه مستبعد من الاستخراج: الخلفية محسوبة في جدولك من قبل. المطلوب: افتح المصراع وقِس القياسيات والمجهولتين.",
       "You recorded a second background row but it is excluded from the extraction: the background is already counted in your table. Required: open the shutter and measure the standards and unknowns.");
   return T("سجّلت "+row.label+" لكنه مستبعد من الاستخراج: هذه العينة محسوبة في جدولك من قبل وتكرارها لا يضيف نقطة جديدة لخط المعايرة. المطلوب: عينة أخرى.",
     "You recorded "+row.label+" but it is excluded from the extraction: this sample is already counted in your table and repeating it adds no new point to the calibration line. Required: another sample.");
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var sels=AGES.map(function(a,i){return{id:"std"+i,
     label:T("قياسية "+a+" سنة","Standard "+a+" yr")};})
     .concat([{id:"u1",label:T("مجهولة 1","Unknown 1")},
              {id:"u2",label:T("مجهولة 2","Unknown 2")}]);
   return[
    {title:T("مفاتيح المنصة","Bench switches"),
     options:[{label:T("مصراع حجرة العينة","Sample-chamber shutter"),
       sub:st.shutter?T("مفتوح","OPEN"):T("مغلق: خلفية","CLOSED: background"),
       on:st.shutter}],
     pick:function(){b.shutter=!b.shutter;api.paintAll();api.snd("tap");
       api.hint(b.shutter
         ?T("فتحت مصراع الحجرة: العداد يعدّ العينة الآن.",
            "You opened the chamber shutter: the counter counts the sample now.")
         :T("أغلقت مصراع الحجرة: العداد يعدّ الخلفية وحدها.",
            "You closed the chamber shutter: the counter counts the background alone."));}},
    {title:T("العينة قيد القياس","Sample in use"),
     options:sels.map(function(s){return{label:s.label,
       sub:s.id===st.sel?T("العينة الآن","Sample now")
         :(sm.rows.some(function(r){return r.counted&&r.id===s.id;})
           ?T("محسوبة في جدولك","Counted in your table")
           :T("لم تُقَس بعد","Not measured yet")),
       on:s.id===st.sel};}),
     pick:function(i){b.sel=sels[i].id;api.paintAll();api.snd("tap");}},
    {title:T("موقع الحفريات","Excavation site"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("قياسيات ","Standards ")+ex.gates.stdN+"/7 · "
       +T("مجهولات ","Unknowns ")+ex.gates.unkN+"/2",
       T("العدّ في 3600 ثانية","3600 s count")]}
   ];
 },
 dragStart:function(b,sm,st,p){
   return p.y>=366&&p.y<=500&&p.x>=80&&p.x<=420;
 },
 dragMove:function(b,sm,st,p,api){
   var sels=AGES.map(function(a,i){return"std"+i;}).concat(["u1","u2"]);
   var i=Math.max(0,Math.min(sels.length-1,Math.floor((p.x-80)/38)));
   if(sels[i]!==b.sel){b.sel=sels[i];api.paintAll();}
 },
 tap:function(b,sm,st,p,api){
   if(Math.hypot(p.x-148,p.y-202)<=34){
     b.shutter=!b.shutter;api.paintAll();api.snd("tap");
     api.hint(b.shutter
       ?T("فتحت مصراع الحجرة برافعته: العداد يعدّ العينة الآن.",
          "You opened the chamber shutter with its lever: the counter counts the sample now.")
       :T("أغلقت مصراع الحجرة برافعته: العداد يعدّ الخلفية وحدها.",
          "You closed the chamber shutter with its lever: the counter counts the background alone."));
   }
 },
 keys:function(b,sm,st,e,api){
   var sels=AGES.map(function(a,i){return"std"+i;}).concat(["u1","u2"]);
   var i=sels.indexOf(b.sel);
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){
     b.sel=sels[Math.min(sels.length-1,i+1)];api.paintAll();return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){
     b.sel=sels[Math.max(0,i-1)];api.paintAll();return true;}
   return false;
 },
 sortRows:function(rows){
   rows.sort(function(a,b){
     var ka=a.kind==="bg"?-1:(a.kind==="std"?a.age:30000);
     var kb=b.kind==="bg"?-1:(b.kind==="std"?b.age:30000);
     return ka-kb;});},
 reportRows:function(rows){
   return rows.filter(function(r){return r.kind==="std";})
     .map(function(r){return[r.age,r.count];});},
 reportCols:{age:["عمر القياسية (سنة)","Standard age (yr)"],
   count:["العدّ في 3600 ثانية","Count in 3600 s"]},
 meta:function(sm,ex){return{site:sm.key,ThExt:Math.round(ex.ThExt),
   ages:ex.ages.map(function(a){return Math.round(a.age);})};}
};
window.ORB_NUC_ENGINE(spec);
})();
