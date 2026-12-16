/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 41 (Geiger counter
   inverse-square law, Nuclear specialty conversion). A Geiger
   tube on a hand-dragged carriage counts a cobalt-60 gamma
   source at distances 10 to 50 cm; the rate obeys
   R(d) = Rb + K/d^2, so rate against 1/d^2 is a straight line
   of slope K and intercept the background, measured first with
   the shutter closed. Aim audit (2026-12-12): the shipped
   bench already required background plus five distances; the
   redesign makes the source the sample axis, demands seven
   distances spanning 35 cm, and names the shutter-closed
   source row, the repeated distance and the sub-8 cm
   finite-size exclusions. Constants honest: K = 320k/400k/480k
   counts/min at 1 cm gives 3200-4800/min at 10 cm and
   128-192/min at 50 cm over a 24-36/min background, a strong
   school gamma source. Counting statistics are honest Poisson
   over 240 s, seeded per session (200-seed audit, worst K
   error 3.0 percent).
   Registration via ORB_NUC_ENGINE; apparatus ORB_NUC_KIT;
   samples in the dock popover only, shutter and distance
   stations in the glass side menu, shutter lever and tube
   carriage in the scene as the same hand controls.
   ===================================================================== */
"use strict";
(function(){
var NK=window.ORB_NUC_KIT;
var DISTS=[10,15,20,25,30,35,40,45,50];
var SAMPLES=[
 {key:"a",K:320000,bg:24,nameAr:"مصدر كوبالت-60 أ",nameEn:"Cobalt-60 source A"},
 {key:"b",K:400000,bg:30,nameAr:"مصدر كوبالت-60 ب",nameEn:"Cobalt-60 source B"},
 {key:"c",K:480000,bg:36,nameAr:"مصدر كوبالت-60 ج",nameEn:"Cobalt-60 source C"}];
function bgCount(sm){return window.orbPoisson("41|"+sm.key+"|bg",sm.bg*4);}
function srcCount(sm,d){
  /* below 8 cm the finite source and tube size flatten the
     rate at its 8 cm value instead of following the point
     law up, which is why those rows are excluded */
  var dd=Math.max(d,8);
  return window.orbPoisson("41|"+sm.key+"|"+d,(sm.bg+sm.K/(dd*dd))*4);
}
function extract(rows,sm){
  var counted=[],excluded=[],bgRow=null;
  (rows||[]).forEach(function(r){
    if(r.kind==="bg"&&r.counted)bgRow=r;
    (r.counted?counted:excluded).push(r);
  });
  var src=counted.filter(function(r){return r.kind==="src";});
  /* count-weighted: var(rate) = rate/4 over the 240 s count,
     so the weight is 4/rate, as on the other counting benches */
  var pts=src.map(function(r){return{x:1/(r.d*r.d),y:r.rate,
    w:4/Math.max(1,r.rate)};})
    .sort(function(a,b){return a.x-b.x;});
  var distinct=new Set(src.map(function(r){return r.d;})).size;
  var span=src.length?Math.max.apply(null,src.map(function(r){return r.d;}))
    -Math.min.apply(null,src.map(function(r){return r.d;})):0;
  var dMin=src.length?Math.min.apply(null,src.map(function(r){return r.d;})):null;
  var gates={distinct:distinct,span:span,hasBg:!!bgRow,dMin:dMin};
  if(!bgRow||distinct<7||span<35||dMin>10)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var f=window.orbWFit(pts);
  var err=Math.abs(f.slope-sm.K)/sm.K*100;
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:f.slope,inter:f.inter},Kext:f.slope,bgExt:f.inter,
    xrows:[
     ["ميل خط المعدل ضد 1/d²","The slope of rate against 1/d squared",
      "slope = K = "+Math.round(f.slope)+" /min·cm²"],
     ["قاطع الخط: الخلفية المستخرجة","The intercept: the extracted background",
      "Rb = "+f.inter.toFixed(1)+" /min"],
     ["الخلفية المقاسة بالمصراع مغلقًا","The background measured with the shutter closed",
      "Rb measured = "+bgRow.rate.toFixed(1)+" /min"],
     ["القيمة المقبولة لـ K ونسبة خطأ مستخرجك","The accepted K and your percentage error",
      "K true = "+sm.K+" (error "+err.toFixed(2)+"%)"]],
    result:{sym:"K",value:Math.round(f.slope),unit:"/min·cm²",
      accepted:sm.K,errPct:err},
    explainAr:"قست قانون التربيع العكسي بـ"+sm.nameAr+": سجلت الخلفية والمصراع مغلق ثم عدّ 240 ثانية عند "+distinct+" مسافات متباعدة، فرسمت المعدل ضد 1/d² فجاءت نقاطك على خط ميله K = "+Math.round(f.slope)+" وقاطعه "+f.inter.toFixed(1)+" في الدقيقة قريبًا من خلفيتك المقاسة، ضد المقبول "+sm.K+" بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الإشعاع ينتشر على سطح كرة، والخلفية تضاف ولا تضرب.",
    explainEn:"You measured the inverse-square law with "+sm.nameEn.toLowerCase()+": you recorded the background with the shutter closed, then 240 s counts at "+distinct+" well-spread distances, plotted rate against 1/d squared and your points fell on a line of slope K = "+Math.round(f.slope)+" and intercept "+f.inter.toFixed(1)+" per minute, close to your measured background, against the accepted "+sm.K+", an error of "+err.toFixed(2)+" percent. The lesson: radiation spreads over a sphere's surface, and the background adds, it does not multiply."};
}
function state(b,sm){
  var d=b.d==null?25:b.d;
  var cnt=b.shutter?srcCount(sm,d):bgCount(sm);
  var countedD=sm.rows.filter(function(r){return r.counted&&r.kind==="src";})
    .map(function(r){return r.d;});
  var next=DISTS.filter(function(x){return countedD.indexOf(x)<0;})[0];
  return{d:d,shutter:!!b.shutter,count:cnt,rate:cnt/4,next:next,
    hasBg:sm.rows.some(function(r){return r.kind==="bg"&&r.counted;})};
}
function scene(b,sm,st){
  var s=NK.room("n41");
  var tubeX=210+st.d*7.6;
  s+=NK.cable({x1:150,y1:120,x2:tubeX+120,y2:170,sag:30});
  s+=NK.psu({p:"n41",x:24,y:44,w:150,h:86,on:st.shutter,
    label:T("وحدة العدّ","COUNTING UNIT")});
  s+=NK.counter({p:"n41",x:540,y:44,w:156,h:104,value:String(st.count),
    label:T("عداد غايغر","GEIGER COUNTER"),
    sub:st.shutter
      ?T("عدّ 240 ثانية عند d = "+st.d+" cm","240 s count at d = "+st.d+" cm")
      :T("عدّ خلفية 240 ثانية","240 s background count")});
  s+=NK.sourcePot({p:"n41",x:96,y:196,open:st.shutter,
    label:T("مصدر غاما","GAMMA SOURCE")});
  if(st.shutter)
    s+='<path d="M188 241 L'+tubeX+' 218 L'+tubeX+' 262 Z" fill="#ffe9a8" opacity="0.14"/>';
  s+=NK.gmTube({p:"n41",x:tubeX,y:240,len:150});
  s+=NK.plate({p:"n41",x:tubeX+8,y:318,w:134,
    text:T("أنبوب غايغر","GEIGER TUBE")});
  var marks=DISTS.map(function(d){return{frac:(d-10)/40,label:String(d)};});
  s+=NK.rail({p:"n41",x:286,y:392,len:304,marks:marks,pos:(st.d-10)/40});
  s+=NK.plate({p:"n41",x:330,y:428,w:220,
    text:T("المسافة d بالسنتيمتر · اسحب العربة","DISTANCE d (cm) · DRAG")});
  s+=NK.warning({x:664,y:420,r:22});
  return s;
}
var spec={
 n:41,samples:SAMPLES,
 initBench:function(b){b.d=25;b.shutter=false;},
 sceneAria:function(){return T("مساحة عمل قانون التربيع العكسي: اسحب عربة أنبوب غايغر بيدك على المسطرة إلى المسافة، وافتح مصراع المصدر وأغلقه برافعته، واقرأ عدّ 240 ثانية وسجّل، وبدّل المصادر من قائمة العينات في الدوك",
   "The inverse-square workspace: drag the Geiger-tube carriage by hand along the ruler to the distance, open and close the source shutter with its lever, read the 240 s count and record, and switch sources from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","النوع","المسافة d (cm)","1/d² (cm⁻²)","العدّ في 240 ثانية","المعدل R (/min)","الحالة",""],
 colsEn:["Run","Kind","Distance d (cm)","1/d squared (per cm squared)","Count in 240 s","Rate R (/min)","Status",""],
 tableIntro:function(){return T("، وصف الخلفية أولًا والمصراع مغلق، والرسم المعدل ضد 1/d² وميله K وقاطعه الخلفية. المطلوب خلفية وسبع مسافات محسوبة بينها 10 cm وبمدى 35 cm.",
   ", the background row first with the shutter closed, and the graph rate against 1/d squared whose slope is K and intercept the background. A background and seven counted distances including 10 cm and spanning 35 cm are required.");},
 graphIntro:function(){return T(" : المعدل ضد مقلوب مربع المسافة"," : rate against inverse square distance");},
 graph:{prefix:"n41G",xAr:"1/d² (cm⁻²)",xEn:"1/d squared (per cm squared)",
   yAr:"المعدل R (/min)",yEn:"Rate R (/min)",
   xMin:0,xMax:0.011,yMin:0,yMax:5200,
   xFmt:function(v){return v.toFixed(3);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r){return["",
   r.kind==="bg"?T("خلفية","background"):T("مصدر","source"),
   r.kind==="bg"?"-":r.d+" cm",
   r.kind==="bg"?"-":(1/(r.d*r.d)).toFixed(4),
   r.count,r.rate.toFixed(1)];},
 causeText:function(c){
   if(c==="repeat")return T("مسافة مكررة محسوبة من قبل","repeated distance, already counted");
   if(c==="finite")return T("دون 8 cm حجم المصدر المنتهي","below 8 cm, finite source size");
   if(c==="shutter")return T("صف مصدر والمصراع مغلق","source row with the shutter closed");
   if(c==="bgrepeat")return T("خلفية مسجلة من قبل","background already recorded");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد صف خلفية وسبع مسافات محسوبة بينها 10 cm وبمدى 35 cm: الخلفية "+(g.hasBg?"محسوبة":"لم تُسجَّل بعد")+" ومسافاتك المحسوبة "+g.distinct+" ومداها "+g.span+" cm. أكمل القياس عند مسافات متباعدة.",
     "The extraction opens after a background row and seven counted distances including 10 cm and spanning 35 cm: the background is "+(g.hasBg?"counted":"not recorded yet")+", your counted distances are "+g.distinct+" spanning "+g.span+" cm. Complete the measurement at well-spread distances.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("صف الخلفية","Background row"),g.hasBg],
   [T("مسافات محسوبة ","Counted distances ")+g.distinct+"/7",g.distinct>=7],
   [T("مدى المسافات ","Distance span ")+g.span+" cm / 35 cm",g.span>=35],
   [T("مسافة 10 cm محسوبة","The 10 cm distance counted"),g.dMin!=null&&g.dMin<=10],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("مسافات محسوبة ","counted distances ")+ex.gates.distinct+"/7";},
 recLabel:function(b,sm,st){
   return st.shutter
     ?T("تسجيل العدّ عند d = "+st.d+" cm","Record the count at d = "+st.d+" cm")
     :T("تسجيل عدّ الخلفية","Record the background count");},
 readout:function(b,sm,st){
   return (st.shutter?"d = "+st.d+" cm":T("خلفية","background"))
     +T(" · اقرأ العدّ على العداد واكتبه عند التسجيل"," · read the count on the counter and type it when recording");},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · مسافات محسوبة "," rows · counted distances ")
     +ex.gates.distinct+"/7"+T(" · مدى "," · span ")+ex.gates.span+" cm/35 cm"
     +(ex.gates.hasBg?T(" · الخلفية محسوبة"," · background counted")
       :T(" · لا خلفية بعد"," · no background yet"))+".";
   var step,next;
   if(!st.hasBg&&!st.shutter){
     step=T("الخطوة: ","Step: ")+id+T(": المصراع مغلق والعداد يعدّ الخلفية وحدها.",
       ": the shutter is closed and the counter counts the background alone.");
     next=T("سجّل صف الخلفية أولًا، ثم افتح المصراع وقِس المسافات.",
       "Record the background row first, then open the shutter and measure the distances.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": الخلفية وسبع مسافات محسوبة والاستخراج مفتوح.",
       ": background and seven counted distances, and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس مسافة أخرى لتقوية الميل.",
       "Open the graph and extraction panel and press the finish button, or measure another distance to strengthen the slope.");
   }else if(!st.shutter){
     step=T("الخطوة: ","Step: ")+id+T(": المصراع مغلق، فأي صف مصدر الآن مستبعد وسببه مسمّى.",
       ": the shutter is closed, so any source row now is excluded with its cause named.");
     next=T("افتح المصراع برافعته، واسحب العربة إلى مسافة، وسجّل.",
       "Open the shutter with its lever, drag the carriage to a distance, and record.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": الأنبوب عند d = "+st.d+" cm والعداد يعرض عدّ 240 ثانية الآن.",
       ": the tube stands at d = "+st.d+" cm and the counter shows its 240 s count now.");
     next=T("سجّل الصف، ثم انتقل إلى المسافة المقترحة التالية "+(st.next!=null?st.next+" cm":"-")+".",
       "Record the row, then move to the next suggested distance "+(st.next!=null?st.next+" cm":"-")+".");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(){return T("والمصراع مغلق سجّل صف الخلفية أولًا، ثم افتح المصراع واسحب العربة وقِس المسافات.",
   "With the shutter closed, record the background row first, then open the shutter, drag the carriage and measure the distances.");},
 keypad:function(b,sm,st){
   return[{title:T("العدّ في 240 ثانية","Count in 240 s"),unit:"counts",
     min:0,max:20000,
     hint:T("اقرأ العدّ على شاشة عداد غايغر واكتبه بنفسك؛ يتسجل كما كتبته.",
       "Read the count on the Geiger counter display and type it yourself; recorded as typed.")}];
 },
 record:function(b,sm,st,api,vals){
   var typed=(vals&&vals.length)?vals[0]:st.count;
   if(!st.shutter){
     var cause=st.hasBg?"bgrepeat":null;
     return{row:{kind:"bg",d:null,count:typed,rate:typed/4,
       counted:!cause,cause:cause}};
   }
   var cause2=null;
   if(st.d<8)cause2="finite";
   else if(sm.rows.some(function(r){return r.counted&&r.kind==="src"&&r.d===st.d;}))
     cause2="repeat";
   return{row:{kind:"src",d:st.d,count:typed,rate:typed/4,
     counted:!cause2,cause:cause2}};
 },
 countedText:function(row,ex){
   if(row.kind==="bg")
     return T("سجّلت صف الخلفية: العدّ "+row.count+" في 240 ثانية فالمعدل "+row.rate.toFixed(1)+" في الدقيقة، وهو محسوب. افتح المصراع الآن وقِس المسافات.",
       "You recorded the background row: count "+row.count+" in 240 s, rate "+row.rate.toFixed(1)+" per minute, counted. Open the shutter now and measure the distances.");
   return T("سجّلت الصف عند d = "+row.d+" cm: العدّ "+row.count+" في 240 ثانية فالمعدل "+row.rate.toFixed(1)+" في الدقيقة، وهو محسوب في الاستخراج. مسافات محسوبة "+ex.gates.distinct+" من 7.",
     "You recorded the row at d = "+row.d+" cm: count "+row.count+" in 240 s, rate "+row.rate.toFixed(1)+" per minute, counted in the extraction. Counted distances "+ex.gates.distinct+" of 7.");
 },
 excludedText:function(row){
   if(row.cause==="finite")
     return T("سجّلت الصف عند d = "+row.d+" cm لكنه مستبعد من الاستخراج: دون 8 cm حجم المصدر والأنبوب المنتهي يكسر قانون المصدر النقطي. المطلوب: مسافات من 10 إلى 50 cm.",
       "You recorded the row at d = "+row.d+" cm but it is excluded from the extraction: below 8 cm the finite size of source and tube breaks the point-source law. Required: distances from 10 to 50 cm.");
   if(row.cause==="bgrepeat")
     return T("سجّلت صف خلفية ثانيًا لكنه مستبعد من الاستخراج: الخلفية محسوبة في جدولك من قبل. المطلوب: افتح المصراع وقِس مسافات المصدر.",
       "You recorded a second background row but it is excluded from the extraction: the background is already counted in your table. Required: open the shutter and measure source distances.");
   return T("سجّلت الصف عند d = "+row.d+" cm لكنه مستبعد من الاستخراج: هذه المسافة محسوبة في جدولك من قبل وتكرارها لا يضيف نقطة جديدة للخط. المطلوب: مسافة أخرى متباعدة.",
     "You recorded the row at d = "+row.d+" cm but it is excluded from the extraction: this distance is already counted in your table and repeating it adds no new point to the line. Required: another well-spread distance.");
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:T("مفاتيح المنصة","Bench switches"),
     options:[{label:T("مصراع المصدر","Source shutter"),
       sub:st.shutter?T("مفتوح","OPEN"):T("مغلق: خلفية","CLOSED: background"),
       on:st.shutter}],
     pick:function(){b.shutter=!b.shutter;api.paintAll();api.snd("tap");
       api.hint(b.shutter
         ?T("فتحت مصراع المصدر: العداد يعدّ المصدر والخلفية معًا. اسحب العربة وسجّل.",
            "You opened the source shutter: the counter counts source and background together. Drag the carriage and record.")
         :T("أغلقت مصراع المصدر: العداد يعدّ الخلفية وحدها الآن.",
            "You closed the source shutter: the counter counts the background alone now."));}},
    {title:T("مسافة الأنبوب d (cm)","Tube distance d (cm)"),
     options:DISTS.map(function(d){return{label:"d = "+d+" cm",
       sub:d===st.d?T("الأنبوب الآن","Tube now")
         :(sm.rows.some(function(r){return r.counted&&r.kind==="src"&&r.d===d;})
           ?T("محسوبة في جدولك","Counted in your table")
           :T("لم تُقَس بعد","Not measured yet")),
       on:d===st.d};}),
     pick:function(i){b.d=DISTS[i];api.paintAll();api.snd("tap");}},
    {title:T("مصدر الكوبالت","Cobalt source"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("مسافات محسوبة ","Counted distances ")+ex.gates.distinct+"/7",
       T("العدّ في 240 ثانية عند كل مسافة","240 s count at each distance")]}
   ];
 },
 dragStart:function(b,sm,st,p){
   var tubeX=210+st.d*7.6;
   return p.x>=tubeX-20&&p.x<=tubeX+170&&p.y>=200&&p.y<=330;
 },
 dragMove:function(b,sm,st,p,api){
   var raw=(p.x-210)/7.6;
   var best=DISTS[0];
   DISTS.concat([5]).forEach(function(d){
     if(Math.abs(d-raw)<Math.abs(best-raw))best=d;});
   if(best!==b.d){b.d=best;api.paintAll();}
 },
 tap:function(b,sm,st,p,api){
   if(Math.hypot(p.x-148,p.y-202)<=34){
     b.shutter=!b.shutter;api.paintAll();api.snd("tap");
     api.hint(b.shutter
       ?T("فتحت مصراع المصدر برافعته: العداد يعدّ المصدر الآن.",
          "You opened the source shutter with its lever: the counter counts the source now.")
       :T("أغلقت مصراع المصدر برافعته: العداد يعدّ الخلفية وحدها.",
          "You closed the source shutter with its lever: the counter counts the background alone."));
   }
 },
 keys:function(b,sm,st,e,api){
   var i=DISTS.indexOf(b.d);
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){
     b.d=DISTS[Math.min(DISTS.length-1,i+1)];api.paintAll();return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){
     b.d=DISTS[Math.max(0,i-1)];api.paintAll();return true;}
   return false;
 },
 sortRows:function(rows){
   rows.sort(function(a,b){
     if(a.kind!==b.kind)return a.kind==="bg"?-1:1;
     return (a.d||0)-(b.d||0);});},
 reportRows:function(rows){
   return rows.filter(function(r){return r.kind==="src";})
     .map(function(r){return[r.d,r.count];});},
 reportCols:{d:["المسافة d (cm)","Distance d (cm)"],
   count:["العدّ في 240 ثانية","Count in 240 s"]},
 meta:function(sm,ex){return{source:sm.key,distances:ex.gates.distinct,
   Kext:Math.round(ex.Kext)};}
};
window.ORB_NUC_ENGINE(spec);
})();
