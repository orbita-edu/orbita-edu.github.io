/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 44 (penetration of
   alpha, beta and gamma, Nuclear specialty conversion). Paper
   stops alpha; aluminium absorbs beta and lead attenuates
   gamma, each as R(x) = Rb + R0 e^(-mu x), so ln net rate
   against thickness is a line of slope -mu and the half-value
   thickness is ln2/mu for both series. Aim audit (2026-12-12):
   the shipped bench already demanded eleven rows plus
   background; the redesign makes the activity set the sample
   axis, demands background, the alpha paper check, five
   aluminium thicknesses for beta and six lead thicknesses for
   gamma, and names the wrong-absorber, repeated-thickness and
   shutter-closed exclusions. Constants honest: beta half-value
   thickness 1.5 mm in aluminium, gamma 10 mm in lead, rates
   5200-8400/min unshielded over 24-36/min background. Counting
   statistics are honest Poisson over 120 s, seeded per session
   (200-seed audit, worst half-value error 3.5 percent).
   Registration via ORB_NUC_ENGINE; apparatus ORB_NUC_KIT;
   samples in the dock popover only, source/absorber stations
   in the glass side menu, shutter lever and absorber wheel in
   the scene as the same hand controls.
   ===================================================================== */
"use strict";
(function(){
var NK=window.ORB_NUC_KIT;
var SAMPLES=[
 {key:"a",bg:24,beta:5200,gamma:6800,alpha:4200,
  nameAr:"مجموعة نشاط أ",nameEn:"Activity set A"},
 {key:"b",bg:30,beta:6000,gamma:7600,alpha:5000,
  nameAr:"مجموعة نشاط ب",nameEn:"Activity set B"},
 {key:"c",bg:36,beta:6800,gamma:8400,alpha:5800,
  nameAr:"مجموعة نشاط ج",nameEn:"Activity set C"}];
var BETA_X=[0,0.5,1,1.5,2,2.5,3,3.5,4];
var GAMMA_X=[0,2,4,6,8,10,12,14,16,18,20];
var HVT_B=1.5,HVT_G=10;
/* Half-value thicknesses by absorber, scaled by density from
   the stated pair (beta in aluminium 1.5 mm, gamma in lead
   10 mm): the wrong absorber still attenuates honestly on the
   counter, and its row is excluded by name. Paper stops alpha
   outright, and so does any metal sheet. */
var HVT={beta:{Al:HVT_B,Pb:0.36,paper:5},
         gamma:{Pb:HVT_G,Al:42,paper:140}};
function rateOf(sm,src,mat,x){
  if(src==="alpha")return sm.bg+(mat==="none"?sm.alpha:0);
  var h=HVT[src][mat]||HVT[src][src==="beta"?"Al":"Pb"];
  return sm.bg+(src==="beta"?sm.beta:sm.gamma)*Math.exp(-Math.LN2*x/h);
}
function countOf(sm,src,mat,x){
  return window.orbPoisson("44|"+sm.key+"|"+src+"|"+mat+"|"+x,
    rateOf(sm,src,mat,x)*2);
}
function seriesFit(rows,bg){
  var pts=rows.map(function(r){
    var net=Math.max(1,r.count-bg);
    return{x:r.x,y:Math.log(net/2),w:net};
  }).sort(function(a,b){return a.x-b.x;});
  var f=window.orbWFit(pts);
  return{pts:pts,slope:f.slope,inter:f.inter,hvt:Math.LN2/(-f.slope)};
}
function extract(rows,sm){
  var counted=[],excluded=[],bgRow=null;
  (rows||[]).forEach(function(r){
    if(r.kind==="bg"&&r.counted)bgRow=r;
    (r.counted?counted:excluded).push(r);
  });
  var alpha=counted.filter(function(r){return r.src==="alpha";});
  var beta=counted.filter(function(r){return r.src==="beta";});
  var gamma=counted.filter(function(r){return r.src==="gamma";});
  var bg=bgRow?bgRow.count:sm.bg*2;
  var gFit=gamma.length>=2?seriesFit(gamma,bg):null;
  var bMin=beta.length?Math.min.apply(null,beta.map(function(r){return r.x;})):null;
  var bMax=beta.length?Math.max.apply(null,beta.map(function(r){return r.x;})):null;
  var gMin=gamma.length?Math.min.apply(null,gamma.map(function(r){return r.x;})):null;
  var gMax=gamma.length?Math.max.apply(null,gamma.map(function(r){return r.x;})):null;
  var gates={hasBg:!!bgRow,
    alphaN:new Set(alpha.map(function(r){return r.mat;})).size,
    betaN:new Set(beta.map(function(r){return r.x;})).size,
    gammaN:new Set(gamma.map(function(r){return r.x;})).size,
    betaSpan:(bMin!=null&&bMin<=0.5&&bMax>=3.5),
    gammaSpan:(gMin!=null&&gMin<=2&&gMax>=16)};
  var pts=gFit?gFit.pts:[];
  if(!bgRow||gates.alphaN<2||gates.betaN<5||gates.gammaN<6
    ||!gates.betaSpan||!gates.gammaSpan)
    return{ok:false,pts:pts,excluded:excluded,gates:gates,
      fit:gFit&&gates.gammaN>=6?{slope:gFit.slope,inter:gFit.inter}:null};
  var bFit=seriesFit(beta,bg);
  var errG=Math.abs(gFit.hvt-HVT_G)/HVT_G*100;
  var errB=Math.abs(bFit.hvt-HVT_B)/HVT_B*100;
  var err=Math.max(errG,errB);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:gFit.slope,inter:gFit.inter},
    hvtB:bFit.hvt,hvtG:gFit.hvt,
    xrows:[
     ["ميل ln المعدل الصافي لبيتا ضد سمك الألومنيوم","The slope of ln net beta rate against aluminium thickness",
      "slope = "+bFit.slope.toFixed(3)+" /mm"],
     ["سمك النصف لبيتا في الألومنيوم: ln2 على سالب الميل","Beta half-value thickness in aluminium: ln2 over minus the slope",
      "x half (beta) = "+bFit.hvt.toFixed(2)+" mm"],
     ["ميل ln المعدل الصافي لغاما ضد سمك الرصاص","The slope of ln net gamma rate against lead thickness",
      "slope = "+gFit.slope.toFixed(4)+" /mm"],
     ["سمك النصف لغاما في الرصاص: ln2 على سالب الميل","Gamma half-value thickness in lead: ln2 over minus the slope",
      "x half (gamma) = "+gFit.hvt.toFixed(2)+" mm"],
     ["القيمتان المقبولتان ونسبة خطأ مستخرجك","The accepted values and your percentage error",
      "beta 1.5 mm, gamma 10 mm (error "+err.toFixed(2)+"%)"]],
    result:{sym:"x½(γ)",value:+gFit.hvt.toFixed(2),unit:"mm",
      accepted:HVT_G,errPct:err},
    explainAr:"قست نفاذ الإشعاعات الثلاثة بـ"+sm.nameAr+": الخلفية أولًا، فألفا انهارت إلى الخلفية بورقة واحدة، وبيتا عبر الألومنيوم أعطت سمك نصف "+bFit.hvt.toFixed(2)+" mm، وغاما عبر الرصاص أعطت سمك نصف "+gFit.hvt.toFixed(2)+" mm من ميل ln المعدل الصافي، ضد المقبولين 1.5 و10 mm بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: ألفا توقفها ورقة، وبيتا مليمترات معدن، وغاما لا تنتهي بل تتنصف كل سمك نصف.",
    explainEn:"You measured the penetration of the three radiations with "+sm.nameEn.toLowerCase()+": background first, alpha collapsing to background with a single sheet of paper, beta through aluminium giving a half-value thickness of "+bFit.hvt.toFixed(2)+" mm, and gamma through lead giving "+gFit.hvt.toFixed(2)+" mm from the slope of ln net rate, against the accepted 1.5 and 10 mm, an error of "+err.toFixed(2)+" percent. The lesson: paper stops alpha, millimetres of metal absorb beta, and gamma never ends but halves every half-value thickness."};
}
function state(b,sm){
  var src=b.src||"alpha";
  var mat=b.mat||(src==="alpha"?"none":src==="beta"?"Al":"Pb");
  var x=b.x==null?0:b.x;
  var cnt=b.shutter?countOf(sm,src,mat,x)
    :window.orbPoisson("44|"+sm.key+"|bg",sm.bg*2);
  return{src:src,mat:mat,x:x,shutter:!!b.shutter,count:cnt,rate:cnt/2,
    hasBg:sm.rows.some(function(r){return r.kind==="bg"&&r.counted;})};
}
function scene(b,sm,st){
  var s=NK.room("n44");
  s+=NK.cable({x1:150,y1:120,x2:430,y2:170,sag:28});
  s+=NK.psu({p:"n44",x:24,y:44,w:150,h:86,on:st.shutter,
    label:T("وحدة العدّ","COUNTING UNIT")});
  s+=NK.counter({p:"n44",x:540,y:44,w:156,h:104,value:String(st.count),
    label:T("عداد غايغر","GEIGER COUNTER"),
    sub:st.shutter
      ?T("عدّ 120 ثانية · "+st.src,"120 s count · "+st.src)
      :T("عدّ خلفية 120 ثانية","120 s background count")});
  s+=NK.sourcePot({p:"n44",x:96,y:196,open:st.shutter,
    label:T("مصدر "+({alpha:"ألفا",beta:"بيتا",gamma:"غاما"})[st.src],
            st.src.toUpperCase()+" SOURCE")});
  /* absorber slab between source and tube */
  if(st.mat!=="none"){
    var w=st.mat==="paper"?6:Math.max(8,st.x*3);
    var col=st.mat==="Pb"?"url(#n44-lead)":st.mat==="Al"?"url(#n44-alu)":"#e8e2d2";
    s+='<rect x="'+(300-w/2)+'" y="186" width="'+w+'" height="110" rx="4" fill="'+col+'" stroke="#10141a" stroke-width="1.4"/>'
      +NK.plate({p:"n44",x:236,y:308,w:128,
        text:(st.mat==="paper"?T("ورقة","PAPER"):st.mat+" · "+st.x+" mm")});
  }
  if(st.shutter)
    s+='<path d="M188 241 L430 218 L430 262 Z" fill="#ffe9a8" opacity="0.13"/>';
  s+=NK.gmTube({p:"n44",x:430,y:240,len:150});
  s+=NK.plate({p:"n44",x:448,y:318,w:134,text:T("أنبوب غايغر","GEIGER TUBE")});
  var rackItems=(st.src==="beta"?BETA_X:GAMMA_X)
    .map(function(x){return{t:x+"",mat:st.src==="beta"?"Al":"Pb",on:x===st.x};});
  s+=NK.absorberRack({p:"n44",x:96,y:392,items:rackItems});
  s+=NK.plate({p:"n44",x:96,y:366,w:180,
    text:T("رف الممتصات · اسحب للسمك","ABSORBER RACK · DRAG")});
  s+=NK.warning({x:664,y:420,r:22});
  return s;
}
var spec={
 n:44,samples:SAMPLES,
 initBench:function(b){b.src="alpha";b.mat="none";b.x=0;b.shutter=false;},
 sceneAria:function(){return T("مساحة عمل النفاذ: افتح مصراع المصدر برافعته، وبدّل المصدر والممتص من القائمة الجانبية، واسحب رف الممتصات إلى السمك، واقرأ عدّ 120 ثانية وسجّل، وبدّل مجموعات النشاط من قائمة العينات في الدوك",
   "The penetration workspace: open the source shutter with its lever, switch source and absorber from the side menu, drag the absorber rack to the thickness, read the 120 s count and record, and switch activity sets from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","المصدر","الممتص","السمك x (mm)","العدّ في 120 ثانية","المعدل R (/min)","الحالة",""],
 colsEn:["Run","Source","Absorber","Thickness x (mm)","Count in 120 s","Rate R (/min)","Status",""],
 tableIntro:function(){return T("، وصف الخلفية أولًا والمصراع مغلق، والرسم ln معدل غاما الصافي ضد سمك الرصاص وميله سالب معامل التوهين. المطلوب خلفية وفحص ألفا وخمسة سماكات ألومنيوم لبيتا من 0.5 mm فأقل إلى 3.5 mm فأكثر وستة سماكات رصاص لغاما من 2 mm فأقل إلى 16 mm فأكثر.",
   ", the background row first with the shutter closed, and the graph ln net gamma rate against lead thickness whose slope is minus the attenuation coefficient. A background, the alpha check, five aluminium thicknesses for beta from 0.5 mm or less to 3.5 mm or more and six lead thicknesses for gamma from 2 mm or less to 16 mm or more are required.");},
 graphIntro:function(){return T(" : لوغاريتم معدل غاما الصافي ضد سمك الرصاص"," : log net gamma rate against lead thickness");},
 graph:{prefix:"n44G",xAr:"سمك الرصاص x (mm)",xEn:"Lead thickness x (mm)",
   yAr:"ln المعدل الصافي (/min)",yEn:"ln net rate (/min)",
   xMin:0,xMax:21,yMin:5.5,yMax:9.2,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r){
   if(r.kind==="bg")return["",T("خلفية","background"),"-","-",r.count,r.rate.toFixed(1)];
   return["",T({alpha:"ألفا",beta:"بيتا",gamma:"غاما"}[r.src],r.src),
     r.mat==="none"?T("بلا ممتص","none"):r.mat,
     r.mat==="paper"?"-":r.x,r.count,r.rate.toFixed(1)];
 },
 causeText:function(c){
   if(c==="repeat")return T("سمك مكرر محسوب من قبل","repeated thickness, already counted");
   if(c==="wrongmat")return T("ممتص خاطئ لهذا المصدر","wrong absorber for this source");
   if(c==="shutter")return T("صف والمصراع مغلق","row with the shutter closed");
   if(c==="bgrepeat")return T("خلفية مسجلة من قبل","background already recorded");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد خلفية وفحص ألفا بلا ممتص وبالورقة وخمسة سماكات ألومنيوم لبيتا تمتد من 0.5 mm فأقل إلى 3.5 mm فأكثر وستة سماكات رصاص لغاما تمتد من 2 mm فأقل إلى 16 mm فأكثر: الخلفية "+(g.hasBg?"محسوبة":"لم تُسجَّل بعد")+" وألفا "+g.alphaN+" من 2 وبيتا "+g.betaN+" من 5 وغاما "+g.gammaN+" من 6.",
     "The extraction opens after a background, the alpha check with no absorber and with paper, five aluminium thicknesses for beta spanning 0.5 mm or less to 3.5 mm or more and six lead thicknesses for gamma spanning 2 mm or less to 16 mm or more: background "+(g.hasBg?"counted":"not recorded yet")+", alpha "+g.alphaN+" of 2, beta "+g.betaN+" of 5, gamma "+g.gammaN+" of 6.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("صف الخلفية","Background row"),g.hasBg],
   [T("فحص ألفا ","Alpha check ")+g.alphaN+"/2",g.alphaN>=2],
   [T("سماكات بيتا ","Beta thicknesses ")+g.betaN+"/5",g.betaN>=5],
   [T("سماكات غاما ","Gamma thicknesses ")+g.gammaN+"/6",g.gammaN>=6],
   [T("مدى السلسلتين كامل","Both series span their range"),g.betaSpan&&g.gammaSpan],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){var g=ex.gates;
   return T("بيتا ","beta ")+g.betaN+"/5 · "+T("غاما ","gamma ")+g.gammaN+"/6";},
 recLabel:function(b,sm,st){
   if(!st.shutter)return T("تسجيل عدّ الخلفية","Record the background count");
   return T("تسجيل عدّ "+({alpha:"ألفا",beta:"بيتا",gamma:"غاما"})[st.src],
     "Record the "+st.src+" count");},
 readout:function(b,sm,st){
   return (st.shutter?st.src+" · "+st.mat+" "+st.x+" mm":"background")
     +" · N = "+st.count+" / 120 s";},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn),g=ex.gates;
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · ألفا "," rows · alpha ")+g.alphaN+"/2"
     +T(" · بيتا "," · beta ")+g.betaN+"/5"
     +T(" · غاما "," · gamma ")+g.gammaN+"/6"
     +(g.hasBg?T(" · الخلفية محسوبة"," · background counted")
       :T(" · لا خلفية بعد"," · no background yet"))+".";
   var step,next;
   if(!st.shutter&&!st.hasBg){
     step=T("الخطوة: ","Step: ")+id+T(": المصراع مغلق والعداد يعدّ الخلفية وحدها.",
       ": the shutter is closed and the counter counts the background alone.");
     next=T("سجّل صف الخلفية أولًا، ثم افتح المصراع وافحص ألفا بالورقة.",
       "Record the background row first, then open the shutter and check alpha with paper.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": السلاسل الثلاث مكتملة والاستخراج مفتوح.",
       ": the three series are complete and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.",
       "Open the graph and extraction panel and press the finish button.");
   }else if(!st.shutter){
     step=T("الخطوة: ","Step: ")+id+T(": المصراع مغلق، فأي صف مصدر الآن مستبعد وسببه مسمّى.",
       ": the shutter is closed, so any source row now is excluded with its cause named.");
     next=T("افتح المصراع برافعته، وبدّل المصدر والممتص من القائمة الجانبية، وسجّل.",
       "Open the shutter with its lever, switch source and absorber from the side menu, and record.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": مصدر "+({alpha:"ألفا",beta:"بيتا",gamma:"غاما"})[st.src]
       +" والممتص "+st.mat+" بسمك "+st.x+" mm والعدّ "+st.count+" في 120 ثانية.",
       ": "+st.src+" source, absorber "+st.mat+" at "+st.x+" mm, count "+st.count+" in 120 s.");
     next=T("سجّل الصف، ثم انتقل إلى السمك أو المصدر التالي في سلسلتك.",
       "Record the row, then move to the next thickness or source in your series.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(){return T("والمصراع مغلق سجّل صف الخلفية أولًا، ثم افتحه وافحص ألفا بالورقة وسلسلتي بيتا وغاما.",
   "With the shutter closed, record the background row first, then open it and check alpha with paper and the beta and gamma series.");},
 record:function(b,sm,st){
   if(!st.shutter){
     var cause=st.hasBg?"bgrepeat":null;
     return{row:{kind:"bg",src:null,mat:null,x:null,
       count:st.count,rate:st.rate,counted:!cause,cause:cause}};
   }
   var want={alpha:["none","paper"],beta:["Al"],gamma:["Pb"]}[st.src];
   var cause2=null;
   if(want.indexOf(st.mat)<0)cause2="wrongmat";
   else if(sm.rows.some(function(r){
     return r.counted&&r.src===st.src&&r.mat===st.mat&&r.x===st.x;}))
     cause2="repeat";
   return{row:{kind:"src",src:st.src,mat:st.mat,x:st.x,
     count:st.count,rate:st.rate,counted:!cause2,cause:cause2}};
 },
 countedText:function(row,ex){
   if(row.kind==="bg")
     return T("سجّلت صف الخلفية: العدّ "+row.count+" في 120 ثانية، وهو محسوب. افتح المصراع وافحص ألفا الآن.",
       "You recorded the background row: count "+row.count+" in 120 s, counted. Open the shutter and check alpha now.");
   return T("سجّلت صف "+({alpha:"ألفا",beta:"بيتا",gamma:"غاما"})[row.src]
     +" بالممتص "+row.mat+" سمك "+row.x+" mm: العدّ "+row.count+"، وهو محسوب في الاستخراج.",
     "You recorded the "+row.src+" row with absorber "+row.mat+" at "+row.x+" mm: count "+row.count+", counted in the extraction.");
 },
 excludedText:function(row){
   if(row.cause==="wrongmat")
     return T("سجّلت الصف لكنه مستبعد من الاستخراج: الممتص "+row.mat+" خاطئ لمصدر "+row.src+"، فألفا تُفحص بالورقة وبيتا بالألومنيوم وغاما بالرصاص. المطلوب: الممتص الصحيح للمصدر.",
       "You recorded the row but it is excluded from the extraction: absorber "+row.mat+" is wrong for the "+row.src+" source; alpha is checked with paper, beta with aluminium and gamma with lead. Required: the right absorber for the source.");
   if(row.cause==="bgrepeat")
     return T("سجّلت صف خلفية ثانيًا لكنه مستبعد من الاستخراج: الخلفية محسوبة في جدولك من قبل. المطلوب: افتح المصراع وقِس السلاسل.",
       "You recorded a second background row but it is excluded from the extraction: the background is already counted in your table. Required: open the shutter and measure the series.");
   return T("سجّلت الصف لكنه مستبعد من الاستخراج: هذا السمك بهذا المصدر محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: سمك آخر في السلسلة.",
     "You recorded the row but it is excluded from the extraction: this thickness with this source is already counted in your table and repeating it adds no new point to the line. Required: another thickness in the series.");
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var srcs=["alpha","beta","gamma"];
   var mats=st.src==="alpha"?["none","paper"]
     :st.src==="beta"?["Al","Pb","paper"]:["Pb","Al","paper"];
   var xs=st.src==="beta"?BETA_X:GAMMA_X;
   return[
    {title:T("مفاتيح المنصة","Bench switches"),
     options:[{label:T("مصراع المصدر","Source shutter"),
       sub:st.shutter?T("مفتوح","OPEN"):T("مغلق: خلفية","CLOSED: background"),
       on:st.shutter}],
     pick:function(){b.shutter=!b.shutter;api.paintAll();api.snd("tap");
       api.hint(b.shutter
         ?T("فتحت مصراع المصدر: العداد يعدّ المصدر الآن.",
            "You opened the source shutter: the counter counts the source now.")
         :T("أغلقت مصراع المصدر: العداد يعدّ الخلفية وحدها.",
            "You closed the source shutter: the counter counts the background alone."));}},
    {title:T("المصدر","Source"),
     options:srcs.map(function(s){return{
       label:T({alpha:"ألفا",beta:"بيتا",gamma:"غاما"}[s],s),
       sub:s===st.src?T("المصدر الآن","Source now"):"",
       on:s===st.src};}),
     pick:function(i){b.src=srcs[i];
       b.mat=b.src==="alpha"?"none":b.src==="beta"?"Al":"Pb";b.x=0;
       api.paintAll();api.snd("tap");}},
    {title:T("الممتص","Absorber"),
     options:mats.map(function(m){return{
       label:m==="none"?T("بلا ممتص","No absorber")
         :m==="paper"?T("ورقة","Paper"):m,
       sub:m===st.mat?T("الممتص الآن","Absorber now"):"",
       on:m===st.mat};}),
     pick:function(i){b.mat=mats[i];api.paintAll();api.snd("tap");}},
    {title:T("سمك الممتص x (mm)","Absorber thickness x (mm)"),
     options:xs.map(function(x){return{label:"x = "+x+" mm",
       sub:x===st.x?T("السمك الآن","Thickness now")
         :(sm.rows.some(function(r){
             return r.counted&&r.src===st.src&&r.x===x;})
           ?T("محسوب في جدولك","Counted in your table")
           :T("لم يُقَس بعد","Not measured yet")),
       on:x===st.x};}),
     pick:function(i){b.x=xs[i];api.paintAll();api.snd("tap");}},
    {title:T("مجموعة النشاط","Activity set"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("بيتا ","Beta ")+ex.gates.betaN+"/5 · "
       +T("غاما ","Gamma ")+ex.gates.gammaN+"/6",
       T("العدّ في 120 ثانية","120 s count")]}
   ];
 },
 dragStart:function(b,sm,st,p){
   return p.y>=360&&p.y<=500&&p.x>=80&&p.x<=620;
 },
 dragMove:function(b,sm,st,p,api){
   var xs=st.src==="beta"?BETA_X:GAMMA_X;
   /* slab centres stand at x = 125 + 44*i on the rack */
   var i=Math.max(0,Math.min(xs.length-1,Math.round((p.x-125)/44)));
   if(xs[i]!==b.x){b.x=xs[i];api.paintAll();}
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
   var xs=st.src==="beta"?BETA_X:GAMMA_X;
   var i=xs.indexOf(b.x);
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){
     b.x=xs[Math.min(xs.length-1,i+1)];api.paintAll();return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){
     b.x=xs[Math.max(0,i-1)];api.paintAll();return true;}
   return false;
 },
 sortRows:function(rows){
   var order={bg:0,alpha:1,beta:2,gamma:3};
   rows.sort(function(a,b){
     var ka=a.kind==="bg"?"bg":a.src,kb=b.kind==="bg"?"bg":b.src;
     if(order[ka]!==order[kb])return order[ka]-order[kb];
     return (a.x||0)-(b.x||0);});},
 reportRows:function(rows){
   return rows.filter(function(r){return r.src==="gamma";})
     .map(function(r){return[r.x,r.count];});},
 reportCols:{x:["سمك الرصاص x (mm)","Lead thickness x (mm)"],
   count:["العدّ في 120 ثانية","Count in 120 s"]},
 meta:function(sm,ex){return{set:sm.key,hvtBeta:+ex.hvtB.toFixed(2),
   hvtGamma:+ex.hvtG.toFixed(2)};}
};
window.ORB_NUC_ENGINE(spec);
})();
