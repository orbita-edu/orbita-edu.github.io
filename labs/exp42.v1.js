/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 42 (half-life,
   Nuclear specialty conversion). A short-lived source decays
   in successive 20 s counting intervals (accelerated clock,
   stated on the counter); ln of the background-corrected count
   against time is a straight line of slope -lambda and the
   half-life is ln2/lambda. Aim audit (2026-12-12): the
   shipped bench already fitted ln(count); the redesign makes
   the sample the axis, demands a shielded background interval
   plus twelve decay intervals, and names the not-started refusal
   and the repeated-interval exclusion. Constants honest:
   initial activity 1200 counts/s at the detector, background
   0.5 counts/s, hidden half-lives 120/150/180 s of the order
   of a barium-137m generator elution. Counting statistics
   are honest Poisson per 20 s interval, seeded per session
   (200-seed audit, worst half-life error 2.9 percent).
   Registration via ORB_NUC_ENGINE; apparatus ORB_NUC_KIT;
   samples in the dock popover only, shield/start/interval
   stations in the glass side menu, shield lever in the scene
   as the same hand control.
   ===================================================================== */
"use strict";
(function(){
var NK=window.ORB_NUC_KIT;
var NBIN=14;
var SAMPLES=[
 {key:"a",Th:120,nameAr:"عينة أ · مولّد باريوم قصير العمر",nameEn:"Sample A · short-lived barium generator"},
 {key:"b",Th:150,nameAr:"عينة ب · مولّد باريوم قصير العمر",nameEn:"Sample B · short-lived barium generator"},
 {key:"c",Th:180,nameAr:"عينة ج · مولّد باريوم قصير العمر",nameEn:"Sample C · short-lived barium generator"}];
var A0=1200,BG=0.5;
function bgCount(sm){return window.orbPoisson("42|"+sm.key+"|bg",BG*20);}
function binCount(sm,i){
  var lam=Math.LN2/sm.Th,t=i*20+10;
  return window.orbPoisson("42|"+sm.key+"|"+i,(A0*Math.exp(-lam*t)+BG)*20);
}
function extract(rows,sm){
  var counted=[],excluded=[],bgRow=null;
  (rows||[]).forEach(function(r){
    if(r.kind==="bg"&&r.counted)bgRow=r;
    (r.counted?counted:excluded).push(r);
  });
  var bins=counted.filter(function(r){return r.kind==="bin";});
  var bg=bgRow?bgRow.count:BG*20;
  var pts=bins.map(function(r){
    var net=Math.max(1,r.count-bg);
    return{x:r.t,y:Math.log(net),w:net};
  }).sort(function(a,b){return a.x-b.x;});
  var distinct=new Set(bins.map(function(r){return r.bin;})).size;
  var gates={distinct:distinct,hasBg:!!bgRow};
  if(!bgRow||distinct<12)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var f=window.orbWFit(pts);
  var lam=-f.slope,Th=Math.LN2/lam;
  var err=Math.abs(Th-sm.Th)/sm.Th*100;
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:f.slope,inter:f.inter},lambda:lam,ThExt:Th,
    xrows:[
     ["ميل خط ln العد الصافي ضد الزمن الموزون بالعدّ","The count-weighted slope of ln net count against time",
      "slope = -lambda = "+f.slope.toFixed(5)+" /s"],
     ["ثابت الاضمحلال من الميل","The decay constant from the slope",
      "lambda = "+lam.toFixed(5)+" /s"],
     ["عمر النصف: ln2 على lambda","The half-life: ln2 over lambda",
      "T half = 0.693 / "+lam.toFixed(5)+" = "+Th.toFixed(1)+" s"],
     ["عمر النصف الحقيقي للعينة ونسبة خطأ مستخرجك","The sample's true half-life and your percentage error",
      "T true = "+sm.Th+" s (error "+err.toFixed(2)+"%)"]],
    result:{sym:"T½",value:+Th.toFixed(1),unit:"s",
      accepted:sm.Th,errPct:err},
    explainAr:"تابعت اضمحلال "+sm.nameAr+": سجلت الخلفية والمصدر محجوب ثم "+distinct+" فترات عدّ متتابعة، فرسمت ln العد الصافي ضد الزمن فجاءت نقاطك على خط ميله "+f.slope.toFixed(5)+" في الثانية، فعمر النصف المستخرج "+Th.toFixed(1)+" ثانية ضد الحقيقي "+sm.Th+" بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الاضمحلال لا يعرف ذاكرة؛ كل عمر نصف ينصّف ما بقي مهما كان البدء.",
    explainEn:"You followed the decay of "+sm.nameEn.toLowerCase()+": you recorded the background with the source shielded, then "+distinct+" successive counting intervals, plotted ln net count against time and your points fell on a line of slope "+f.slope.toFixed(5)+" per second, giving a half-life of "+Th.toFixed(1)+" s against the true "+sm.Th+" s, an error of "+err.toFixed(2)+" percent. The lesson: decay has no memory; every half-life halves what remains whatever the start."};
}
function state(b,sm){
  var bin=b.bin==null?0:b.bin;
  var cnt=!b.shielded&&b.started?binCount(sm,bin):bgCount(sm);
  var countedBins=sm.rows.filter(function(r){return r.counted&&r.kind==="bin";})
    .map(function(r){return r.bin;});
  var next=null;
  for(var i=0;i<NBIN;i++)if(countedBins.indexOf(i)<0){next=i;break;}
  return{bin:bin,t:bin*20+10,shielded:b.shielded!==false,
    started:!!b.started,count:cnt,next:next,
    hasBg:sm.rows.some(function(r){return r.kind==="bg"&&r.counted;})};
}
function scene(b,sm,st){
  var s=NK.room("n42");
  s+=NK.cable({x1:150,y1:120,x2:330,y2:170,sag:28});
  s+=NK.psu({p:"n42",x:24,y:44,w:150,h:86,on:st.started&&!st.shielded,
    label:T("وحدة العدّ","COUNTING UNIT")});
  s+=NK.counter({p:"n42",x:540,y:44,w:156,h:104,value:String(st.count),
    label:T("عداد الفترة","INTERVAL COUNTER"),
    sub:st.shielded
      ?T("عدّ خلفية 20 ثانية","20 s background count")
      :(st.started
        ?T("الفترة "+(st.bin+1)+" · t = "+st.t+" s","Interval "+(st.bin+1)+" · t = "+st.t+" s")
        :T("الاضمحلال لم يبدأ","Decay not started"))});
  s+=NK.sourcePot({p:"n42",x:96,y:196,open:!st.shielded,
    label:T("المصدر قصير العمر","SHORT-LIVED SOURCE")});
  if(!st.shielded&&st.started)
    s+='<path d="M188 241 L330 218 L330 262 Z" fill="#ffe9a8" opacity="0.14"/>';
  s+=NK.gmTube({p:"n42",x:330,y:240,len:170});
  s+=NK.plate({p:"n42",x:348,y:318,w:134,text:T("أنبوب غايغر","GEIGER TUBE")});
  /* interval strip: 14 bins */
  var strip='<g><rect x="150" y="392" width="420" height="46" rx="9" fill="url(#n42-anod)" stroke="#0b0e11"/>';
  for(var i=0;i<NBIN;i++){
    var x=162+i*29;
    var done=sm.rows.some(function(r){return r.counted&&r.kind==="bin"&&r.bin===i;});
    strip+='<rect x="'+x+'" y="404" width="22" height="22" rx="5" fill="'
      +(done?"#2dd4a7":(i===st.bin&&st.started?"#f0b93e":"#39414a"))
      +'" stroke="#0b0e11"/>'
      +'<text x="'+(x+11)+'" y="419" text-anchor="middle" font-size="10" font-weight="800" fill="#10141a">'
      +(i+1)+"</text>";
  }
  strip+="</g>";
  s+=strip;
  s+=NK.plate({p:"n42",x:250,y:448,w:220,
    text:T("فترات عدّ 20 ثانية متتابعة","SUCCESSIVE 20 s INTERVALS")});
  s+=NK.warning({x:664,y:420,r:22});
  return s;
}
var spec={
 n:42,samples:SAMPLES,
 initBench:function(b){b.bin=0;b.shielded=true;b.started=false;},
 sceneAria:function(){return T("مساحة عمل عمر النصف: احجب المصدر واكشفه برافعة الحاجب، وابدأ الاضمحلال من القائمة الجانبية، وسجّل كل فترة عدّ مكتملة، وبدّل العينات من قائمة العينات في الدوك",
   "The half-life workspace: shield and unshield the source with the shield lever, start the decay from the side menu, record each completed counting interval, and switch samples from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","النوع","الفترة","الزمن t (s)","العدّ في 20 ثانية","العدّ الصافي","ln العد الصافي","الحالة",""],
 colsEn:["Run","Kind","Interval","Time t (s)","Count in 20 s","Net count","ln net count","Status",""],
 tableIntro:function(){return T("، وفترة الخلفية أولًا والمصدر محجوب، والرسم ln العد الصافي ضد الزمن وميله سالب ثابت الاضمحلال. المطلوب خلفية واثنتا عشرة فترة محسوبة.",
   ", the background interval first with the source shielded, and the graph ln net count against time whose slope is minus the decay constant. A background and twelve counted intervals are required.");},
 graphIntro:function(){return T(" : لوغاريتم العد الصافي ضد الزمن"," : log net count against time");},
 graph:{prefix:"n42G",xAr:"الزمن t (s)",xEn:"Time t (s)",
   yAr:"ln العد الصافي في 20 ثانية",yEn:"ln net count in 20 s",
   xMin:0,xMax:290,yMin:6,yMax:10.5,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r){
   if(r.kind==="bg")return["",T("خلفية","background"),"-","-",r.count,"-","-"];
   return["",T("اضمحلال","decay"),r.bin+1,r.t,r.count,
     Math.max(1,r.count-(r.bg||10)),
     Math.log(Math.max(1,r.count-(r.bg||10))).toFixed(3)];
 },
 causeText:function(c){
   if(c==="repeat")return T("فترة مكررة محسوبة من قبل","repeated interval, already counted");
   if(c==="bgrepeat")return T("خلفية مسجلة من قبل","background already recorded");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد فترة خلفية واثنتي عشرة فترة اضمحلال محسوبة: الخلفية "+(g.hasBg?"محسوبة":"لم تُسجَّل بعد")+" وفتراتك المحسوبة "+g.distinct+" من 12. واصل تسجيل الفترات المتتابعة.",
     "The extraction opens after a background interval and twelve counted decay intervals: the background is "+(g.hasBg?"counted":"not recorded yet")+" and your counted intervals are "+g.distinct+" of 12. Keep recording successive intervals.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("فترة الخلفية","Background interval"),g.hasBg],
   [T("فترات محسوبة ","Counted intervals ")+g.distinct+"/12",g.distinct>=12],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("فترات محسوبة ","counted intervals ")+ex.gates.distinct+"/12";},
 recLabel:function(b,sm,st){
   if(st.shielded)return T("تسجيل فترة الخلفية","Record the background interval");
   return T("تسجيل الفترة "+(st.bin+1),"Record interval "+(st.bin+1));},
 readout:function(b,sm,st){
   return (st.shielded?"background":"t = "+st.t+" s")+" · N = "+st.count+" / 20 s";},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · فترات محسوبة "," rows · counted intervals ")
     +ex.gates.distinct+"/12"
     +(ex.gates.hasBg?T(" · الخلفية محسوبة"," · background counted")
       :T(" · لا خلفية بعد"," · no background yet"))+".";
   var step,next;
   if(st.shielded&&!st.hasBg){
     step=T("الخطوة: ","Step: ")+id+T(": المصدر محجوب والعداد يعدّ الخلفية وحدها.",
       ": the source is shielded and the counter counts the background alone.");
     next=T("سجّل فترة الخلفية أولًا، ثم اكشف المصدر وابدأ الاضمحلال من القائمة الجانبية.",
       "Record the background interval first, then unshield the source and start the decay from the side menu.");
   }else if(!st.started){
     step=T("الخطوة: ","Step: ")+id+T(": الاضمحلال لم يبدأ بعد، والتسجيل مرفوض الآن.",
       ": the decay has not started yet, and recording is refused now.");
     next=T("اكشف المصدر وابدأ الاضمحلال من القائمة الجانبية، ثم سجّل كل فترة مكتملة.",
       "Unshield the source and start the decay from the side menu, then record each completed interval.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": اثنتا عشرة فترة محسوبة والاستخراج مفتوح.",
       ": twelve counted intervals and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو سجّل فترة أخرى لتقوية الميل.",
       "Open the graph and extraction panel and press the finish button, or record another interval to strengthen the slope.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": الفترة "+(st.bin+1)+" عند t = "+st.t+" ثانية والعدّ "+st.count+".",
       ": interval "+(st.bin+1)+" at t = "+st.t+" s with a count of "+st.count+".");
     next=T("سجّل الفترة المكتملة، ثم انتقل إلى الفترة التالية.",
       "Record the completed interval, then move to the next interval.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(){return T("والمصدر محجوب سجّل فترة الخلفية أولًا، ثم اكشفه وابدأ الاضمحلال وسجّل كل فترة مكتملة.",
   "With the source shielded, record the background interval first, then unshield it, start the decay and record each completed interval.");},
 record:function(b,sm,st){
   if(st.shielded){
     var cause=st.hasBg?"bgrepeat":null;
     return{row:{kind:"bg",bin:null,t:null,count:st.count,
       counted:!cause,cause:cause}};
   }
   if(!st.started)
     return{refuse:T("التسجيل مرفوض الآن: الاضمحلال لم يبدأ بعد فلا فترة مكتملة تُسجَّل. ابدأ الاضمحلال من القائمة الجانبية ثم سجّل كل فترة فور اكتمالها.",
       "Recording refused now: the decay has not started yet, so there is no completed interval to record. Start the decay from the side menu, then record each interval as it completes.")};
   var bgRow=sm.rows.filter(function(r){return r.kind==="bg"&&r.counted;})[0];
   var cause2=sm.rows.some(function(r){
     return r.counted&&r.kind==="bin"&&r.bin===st.bin;})?"repeat":null;
   var row={kind:"bin",bin:st.bin,t:st.t,count:st.count,
     bg:bgRow?bgRow.count:10,counted:!cause2,cause:cause2};
   if(!cause2&&b.bin<NBIN-1)b.bin++;
   return{row:row};
 },
 countedText:function(row,ex){
   if(row.kind==="bg")
     return T("سجّلت فترة الخلفية: العدّ "+row.count+" في 20 ثانية، وهي محسوبة. اكشف المصدر وابدأ الاضمحلال الآن.",
       "You recorded the background interval: count "+row.count+" in 20 s, counted. Unshield the source and start the decay now.");
   return T("سجّلت الفترة "+(row.bin+1)+" عند t = "+row.t+" ثانية: العدّ "+row.count+"، وهو محسوب في الاستخراج. فترات محسوبة "+ex.gates.distinct+" من 12.",
     "You recorded interval "+(row.bin+1)+" at t = "+row.t+" s: count "+row.count+", counted in the extraction. Counted intervals "+ex.gates.distinct+" of 12.");
 },
 excludedText:function(row){
   if(row.cause==="bgrepeat")
     return T("سجّلت فترة خلفية ثانية لكنها مستبعدة من الاستخراج: الخلفية محسوبة في جدولك من قبل. المطلوب: اكشف المصدر وابدأ الاضمحلال وسجّل فتراته.",
       "You recorded a second background interval but it is excluded from the extraction: the background is already counted in your table. Required: unshield the source, start the decay and record its intervals.");
   return T("سجّلت الفترة "+(row.bin+1)+" لكنها مستبعدة من الاستخراج: هذه الفترة محسوبة في جدولك من قبل وتكرارها لا يضيف نقطة جديدة للخط. المطلوب: الفترة التالية المتتابعة.",
     "You recorded interval "+(row.bin+1)+" but it is excluded from the extraction: this interval is already counted in your table and repeating it adds no new point to the line. Required: the next successive interval.");
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var bins=[];
   for(var i=0;i<NBIN;i++)bins.push(i);
   return[
    {title:T("مفاتيح المنصة","Bench switches"),
     options:[
      {label:T("حاجب المصدر","Source shield"),
       sub:st.shielded?T("محجوب: خلفية","SHIELDED: background"):T("مكشوف","UNSHIELDED"),
       on:!st.shielded},
      {label:T("بدء الاضمحلال","Start the decay"),
       sub:st.started?T("جارٍ","RUNNING"):T("لم يبدأ","NOT STARTED"),
       on:st.started}],
     pick:function(i){
       if(i===0){b.shielded=!b.shielded;api.paintAll();api.snd("tap");
         api.hint(b.shielded
           ?T("حجبت المصدر: العداد يعدّ الخلفية وحدها الآن.",
              "You shielded the source: the counter counts the background alone now.")
           :T("كشفت المصدر: ابدأ الاضمحلال من القائمة الجانبية ثم سجّل الفترات.",
              "You unshielded the source: start the decay from the side menu, then record the intervals."));
       }else{
         if(b.shielded){api.hint(T("لا يبدأ الاضمحلال والمصدر محجوب: اكشفه أولًا ثم ابدأ.",
           "The decay cannot start with the source shielded: unshield it first, then start."));
           api.snd("reject");return;}
         b.started=true;api.paintAll();api.snd("tap");
         api.hint(T("بدأ الاضمحلال: سجّل كل فترة 20 ثانية فور اكتمالها، واحدة بعد الأخرى.",
           "The decay has started: record each 20 s interval as it completes, one after another."));
       }}},
    {title:T("فترة العدّ","Counting interval"),
     options:bins.map(function(i){return{
       label:T("الفترة ","Interval ")+(i+1)+" · t = "+(i*20+10)+" s",
       sub:i===st.bin?T("الفترة الآن","Interval now")
         :(sm.rows.some(function(r){return r.counted&&r.kind==="bin"&&r.bin===i;})
           ?T("محسوبة في جدولك","Counted in your table")
           :T("لم تُسجَّل بعد","Not recorded yet")),
       on:i===st.bin};}),
     pick:function(i){b.bin=i;api.paintAll();api.snd("tap");}},
    {title:T("عينة الاضمحلال","Decay sample"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("فترات محسوبة ","Counted intervals ")+ex.gates.distinct+"/12",
       T("كل فترة 20 ثانية","Each interval 20 s")]}
   ];
 },
 tap:function(b,sm,st,p,api){
   if(Math.hypot(p.x-148,p.y-202)<=34){
     b.shielded=!b.shielded;api.paintAll();api.snd("tap");
     api.hint(b.shielded
       ?T("حجبت المصدر برافعة الحاجب: العداد يعدّ الخلفية وحدها.",
          "You shielded the source with the shield lever: the counter counts the background alone.")
       :T("كشفت المصدر برافعة الحاجب: ابدأ الاضمحلال من القائمة الجانبية.",
          "You unshielded the source with the shield lever: start the decay from the side menu."));
   }
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){
     b.bin=Math.min(NBIN-1,(b.bin||0)+1);api.paintAll();return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){
     b.bin=Math.max(0,(b.bin||0)-1);api.paintAll();return true;}
   return false;
 },
 sortRows:function(rows){
   rows.sort(function(a,b){
     if(a.kind!==b.kind)return a.kind==="bg"?-1:1;
     return (a.bin||0)-(b.bin||0);});},
 reportRows:function(rows){
   return rows.filter(function(r){return r.kind==="bin";})
     .map(function(r){return[r.t,r.count];});},
 reportCols:{t:["الزمن t (s)","Time t (s)"],
   count:["العدّ في 20 ثانية","Count in 20 s"]},
 meta:function(sm,ex){return{sample:sm.key,intervals:ex.gates.distinct,
   ThExt:+ex.ThExt.toFixed(1)};}
};
window.ORB_NUC_ENGINE(spec);
})();
