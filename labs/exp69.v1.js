/* =====================================================================
   ORBITA module: Experiment 69 (rigidity modulus by torsional
   oscillations, Matter conversion to the optics standard). Aim
   audit (2026-12-12): the shipped bench timed ten oscillations
   with rings added and used the delta T squared method; the
   redesign authorised for this batch keeps that honest core, adds
   a micrometer measurement of the wire radius by the student's
   own hand before any oscillation, and widens to six ring
   combinations (0 to 5 rings, each adding 8.0e-4 kg m2) over
   three wires with handbook rigidity moduli (brass 37, copper
   48, steel 79 GPa), wire length L = 0.80 m radius 0.50 mm, disc
   moment of inertia 2.0e-3 kg m2 unknown to the student, so
   plotting T squared against added moment of inertia for at
   least six combinations gives a straight line whose slope is
   4 pi squared/c and whose intercept carries the disc itself.
   Stopwatch granularity 0.1 s over ten oscillations, seeded
   scatter amplitude 0.05 s; micrometer reads radius to 0.01 mm
   with seeded scatter. Gates: recording before measuring the
   radius or twisting is refused by name; a repeated combination
   is excluded by name. Registration via ORB_FM_ENGINE; apparatus
   ORB_MATTER_KIT; samples in the dock popover only, ring stations
   in the glass side menu, micrometer and disc in the scene as
   the same hand controls. No in-scene panels or permanent text.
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
var MK=window.ORB_MATTER_KIT;
var RINGS=[0,1,2,3,4,5],NEED=6,L=0.80,R=0.50,DI=8.0e-4,IDISC=2.0e-3;
var SAMPLES=[
 {key:"a",eta:37,nameAr:"سلك النحاس الأصفر",nameEn:"Brass wire"},
 {key:"b",eta:48,nameAr:"سلك النحاس",nameEn:"Copper wire"},
 {key:"c",eta:79,nameAr:"سلك الفولاذ",nameEn:"Steel wire"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function cOf(etaGPa,rmm){
  return Math.PI*(etaGPa*1e9)*Math.pow(rmm/1000,4)/(2*L);}
function rDisp(sm){return Math.round((R+sc("69r|"+sm.key,0.005))*100)/100;}
function t10Disp(sm,n){
  var T=2*Math.PI*Math.sqrt((IDISC+n*DI)/cOf(sm.eta,R));
  return Math.round((10*T+sc("69|"+sm.key+"|"+n,0.05))*10)/10;}
function state(b,sm){
  var n=b.n||0;
  var t10=b.twisted?t10Disp(sm,n):null;
  return{n:n,measured:!!b.measured,twisted:!!b.twisted,
    r:b.measured?rDisp(sm):null,t10:t10,T:t10?t10/10:null};}
function extract(rows,sm,rad){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){
    return{x:r.n*DI*1e3,y:r.T*r.T,n:r.n};})
    .sort(function(a,b){return a.x-b.x;});
  var gates={counted:counted.length,need:NEED,
    repeat:excluded.some(function(r){return r.cause==="repeat";})};
  if(counted.length<NEED||!rad)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var N=pts.length,sx=0,sy=0,sxx=0,sxy=0;
  pts.forEach(function(p){sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y;});
  var slope=(N*sxy-sx*sy)/(N*sxx-sx*sx);
  var inter=(sy-slope*sx)/N;
  var c=4*Math.PI*Math.PI/(slope*1000);
  var eta=2*L*c/(Math.PI*Math.pow(rad/1000,4))/1e9;
  var err=Math.abs(eta-sm.eta)/sm.eta*100;
  var xrows=pts.map(function(p){
    return["نقطة "+p.n+" حلقات: مربع زمنها الدوري من توقيتك",
      p.n+" rings point: its period squared from your timing",
      "ΔI = "+p.x.toFixed(1)+"×10⁻³ kg·m², T² = "+p.y.toFixed(2)+" s²"];});
  xrows.push(["ميل خط T² ضد ΔI، وهو 4π²/c، وقاطعه يحمل عزم قصور القرص",
    "The slope of the T squared against added inertia line, which is 4 pi squared/c, its intercept carrying the disc's own inertia",
    "slope = "+slope.toFixed(0)+" s²/(10⁻³ kg·m²), intercept = "
    +inter.toFixed(2)+" s²"]);
  xrows.push(["التعويض: ثابت الالتواء ثم معامل الجساءة من نصف قطرك المقاس",
    "Substituting: the torsion constant, then the rigidity modulus from your measured radius",
    "c = 4π²/slope = "+c.toFixed(4)+" N·m/rad, η = 2Lc/(πr⁴) = "
    +eta.toFixed(1)+" GPa"]);
  xrows.push(["معامل الجساءة المقبول لهذه المادة ونسبة خطأ مستخرجك",
    "The accepted rigidity modulus of this material and your percentage error",
    "η true = "+sm.eta+" GPa (error "+err.toFixed(2)+"%)"]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:inter},slope:slope,eta:eta,err:err,xrows:xrows,
    result:{sym:"η",value:+eta.toFixed(1),unit:"GPa",
      accepted:sm.eta,errPct:err},
    explainAr:"قست نصف قطر السلك بنفسك بالميكرومتر وأضفت الحلقات فوق القرص ولويته بيدك ووقّت عشر ذبذبات بساعة الإيقاف لست تركيبات حلقات متباعدة على الأقل على "+T(sm.nameAr,sm.nameEn)+". رسم T² ضد عزم القصور المضاف أعطى خطًا مستقيمًا ميله "+slope.toFixed(0)+" s² لكل 10⁻³ kg·m²، فمعامل الجساءة المستخرج η = "+eta.toFixed(1)+" GPa ضد المقبول "+sm.eta+" GPa بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: طريقة الميل تلغي جهلك بعزم قصور القرص نفسه، ومعامل الجساءة مقاومة المادة للقص لا للشد.",
    explainEn:"You measured the wire radius yourself with the micrometer, added the rings on the disc, twisted it by hand and timed ten oscillations with the stopwatch for at least six well-spread ring combinations on the "+sm.nameEn.toLowerCase()+". Plotting T squared against added moment of inertia gave a straight line of slope "+slope.toFixed(0)+" s2 per 10^-3 kg m2, so the extracted rigidity modulus is eta = "+eta.toFixed(1)+" GPa against the accepted "+sm.eta+" GPa, an error of "+err.toFixed(2)+" percent. The lesson: the slope method cancels your ignorance of the disc's own moment of inertia, and the rigidity modulus is the material's resistance to shear, not to stretching."};}
function scene(b,sm,st){
  var s=MK.defs("m69")+MK.room("m69");
  s+=MK.torsion({p:"m69",cx:366,yTop:96,yDisc:330,rDisc:110,
    rings:st.n,angle:st.twisted?24:0,
    label:T(sm.nameAr+" · طول السلك 0.80 m",sm.nameEn+" · wire length 0.80 m")});
  s+=MK.caliper({p:"m69",x:36,y:170,
    valueText:st.measured?("r "+st.r.toFixed(2)):"-",
    label:T("الميكرومتر · نصف القطر mm","MICROMETER · RADIUS mm")});
  s+=MK.stopBox({p:"m69",x:500,y:120,w:190,h:104,
    valueText:st.t10==null?"0.0":st.t10.toFixed(1),unit:"s · 10 osc",
    label:T("ساعة الإيقاف · عشر ذبذبات","STOPWATCH · TEN OSCILLATIONS")});
  s+=MK.counter({p:"m69",x:500,y:280,w:190,h:96,
    value:"-",
    label:T("الزمن الدوري T","PERIOD T"),sub:"s"});
  s+=MK.plate({p:"m69",x:150,y:430,w:260,
    label:T("الحلقات فوق القرص: "+st.n,"RINGS ON THE DISC: "+st.n)});
  return s;}
function pick(b,n,api){
  b.n=n;b.twisted=false;api.paintAll();api.snd("tap");
  api.hint(T("وضعت "+n+" حلقات فوق القرص. المس القرص لليّه وتوقيت عشر ذبذبات.",
    "You placed "+n+" rings on the disc. Tap the disc to twist it and time ten oscillations."));}
var spec={
 n:69,samples:SAMPLES,
 initBench:function(b){b.n=0;b.measured=false;b.twisted=false;},
 onSwitch:function(b){b.measured=false;b.twisted=false;},
 sceneAria:function(){return T("مساحة عمل الالتواء: المس الميكرومتر لقياس نصف قطر السلك، واختر عدد الحلقات من القائمة الجانبية أو المس الحلقات لإضافتها فوق القرص، والمس القرص لليّه وتوقيت عشر ذبذبات بساعة الإيقاف، وسجّل الصف، وبدّل السلك من قائمة العينات في الدوك",
   "The torsion workspace: tap the micrometer to measure the wire radius, choose the ring count from the side menu or tap the rings to add them on the disc, tap the disc to twist it and time ten oscillations with the stopwatch, record the row, and switch the wire from the dock sample popover");},
 state:state,scene:scene,
 extract:function(rows,sm){
   return extract(rows,sm,sm&&sm._rad?sm._rad:null);},
 colsAr:["القياس","الحلقات","ΔI (10⁻³ kg·m²)","زمن عشر ذبذبات (s)","الزمن الدوري T (s)","T² (s²)","الحالة",""],
 colsEn:["Run","Rings","ΔI (10⁻³ kg·m²)","Ten oscillations (s)","Period T (s)","T² (s²)","Status",""],
 tableIntro:function(sm){return T("، وزمن كل تركيبة من ليّك وتوقيتك أنت ونصف قطر السلك من ميكرومترك، والرسم T² ضد ΔI وميله يحمل معامل الجساءة. المطلوب ست تركيبات محسوبة على الأقل.",
   ", each combination's time from your own twisting and timing and the wire radius from your micrometer, and the graph T squared against added inertia whose slope carries the rigidity modulus. At least six counted combinations are required.");},
 graphIntro:function(){return T(" : مربع الزمن الدوري ضد عزم القصور المضاف"," : period squared against added moment of inertia");},
 graph:{prefix:"m69G",xAr:"عزم القصور المضاف ΔI (10⁻³ kg·m²)",xEn:"Added moment of inertia ΔI (10⁻³ kg·m²)",
   yAr:"مربع الزمن الدوري T² (s²)",yEn:"Period squared T² (s²)",
   xMin:0,xMax:4.4,yMin:0,yMax:56,
   xFmt:function(v){return v.toFixed(1);},
   yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){
   return[i+1,r.n,(r.n*DI*1e3).toFixed(1),r.t10.toFixed(1),
     r.T.toFixed(2),(r.T*r.T).toFixed(2)];},
 causeText:function(c){
   if(c==="repeat")return T("تركيبة مكررة محسوبة من قبل","repeated combination, already counted");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد قياس نصف القطر بالميكرومتر وست تركيبات حلقات محسوبة على الأقل متباعدة: تركيباتك المحسوبة الآن "+g.counted+" من "+NEED+". أكمل الليّ والتوقيت عند تركيبات متباعدة حتى يثبت ميل الخط.",
     "The extraction opens after measuring the radius with the micrometer and at least six counted well-spread ring combinations: your counted combinations now are "+g.counted+" of "+NEED+". Complete twisting and timing at well-spread combinations so the line's slope is pinned down.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("تركيبات محسوبة ","Counted combinations ")+g.counted+"/"+NEED,g.counted>=NEED],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("تركيبات محسوبة ","counted combinations ")+ex.gates.counted+"/"+NEED;},
 recLabel:function(b,sm,st){return T("تسجيل تركيبة "+st.n+" حلقات","Record the "+st.n+" rings combination");},
 readout:function(b,sm,st){
   return "rings = "+st.n;},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · تركيبات محسوبة "," rows · counted combinations ")
     +ex.gates.counted+"/"+NEED+".";
   var step,next;
   if(!st.measured){
     step=T("الخطوة: ","Step: ")+id+T(": نصف قطر السلك لم يقس بالميكرومتر بعد، والتسجيل مرفوض الآن.",
       ": the wire radius is not measured with the micrometer yet, and recording is refused now.");
     next=T("المس الميكرومتر لقياس نصف قطر السلك قبل أي ذبذبة.",
       "Tap the micrometer to measure the wire radius before any oscillation.");
   }else if(!st.twisted){
     step=T("الخطوة: ","Step: ")+id+T(": "+st.n+" حلقات فوق القرص ولم يلوَ بعد، والتسجيل مرفوض الآن.",
       ": "+st.n+" rings stand on the disc untwisted, and recording is refused now.");
     next=T("المس القرص لليّه بيدك وتوقيت عشر ذبذبات كاملة بساعة الإيقاف.",
       "Tap the disc to twist it by hand and time ten full oscillations with the stopwatch.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": ست تركيبات محسوبة على الأقل والاستخراج مفتوح.",
       ": at least six counted combinations and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو وقّت تركيبة أخرى لتقوية الميل.",
       "Open the graph and extraction panel and press the finish button, or time another combination to strengthen the slope.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": تركيبة "+st.n+" حلقات، اقرأ زمن عشر ذبذبات على ساعة الإيقاف وسجّل.",
       ": the "+st.n+" rings combination; read the ten-oscillation time on the stopwatch and record.");
     next=T("سجّل الصف، ثم غيّر عدد الحلقات وكرر الليّ والتوقيت.",
       "Record the row, then change the ring count and repeat twisting and timing.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("المس الميكرومتر لقياس نصف قطر السلك، ثم أضف الحلقات فوق القرص والوِه ووقّت عشر ذبذبات وسجّل كل صف.",
   "Tap the micrometer to measure the wire radius, then add the rings on the disc, twist it, time ten oscillations and record each row.");},
 keypad:function(b,sm,st){
   if(!st.measured||!st.twisted)return null;
   var f=[];
   if(sm._rad==null)f.push({title:"Wire radius r",unit:"mm",min:0.01,max:5,
     hint:T("اكتب نصف قطر السلك كما قرأته على الميكرومتر لأقرب 0.01 mm؛ يتسجل كما كتبته ويدخل معامل الجساءة.","Type the wire radius as you read it on the micrometer to the nearest 0.01 mm; recorded as typed and enters the rigidity modulus.")});
   f.push({title:"Time of 10 oscillations",unit:"s",min:0,max:120,
     hint:T("اقرأ زمن عشر ذبذبات على ساعة الإيقاف لأقرب 0.1 s واكتبه بنفسك؛ يتسجل كما كتبته.","Read the ten-oscillation time on the stopwatch to the nearest 0.1 s and type it yourself; recorded as typed.")});
   return f;},
 record:function(b,sm,st,api,vals){
   if(!st.measured)return{refuse:T("التسجيل مرفوض الآن: نصف قطر السلك لم يقس بالميكرومتر بعد فلا معامل جساءة يُحسب. المس الميكرومتر لقياسه أولًا.",
     "Recording refused now: the wire radius is not measured with the micrometer yet, so no rigidity modulus can be computed. Tap the micrometer to measure it first.")};
   if(!st.twisted)return{refuse:T("التسجيل مرفوض الآن: القرص لم يلوَ بعد فلا زمن ذبذبات يُسجَّل. المس القرص لليّه وتوقيت عشر ذبذبات أولًا.",
     "Recording refused now: the disc is not twisted yet, so there is no oscillation time to record. Tap the disc to twist it and time ten oscillations first.")};
   if(vals&&vals.length>1)sm._rad=vals[0];
   else if(sm._rad==null)sm._rad=st.r;
   var cause=sm.rows.some(function(r){return r.counted&&r.n===st.n;})?"repeat":null;
   var tv=vals?vals[vals.length-1]:st.t10;
   return{row:{n:st.n,t10:tv,T:tv/10,counted:!cause,cause:cause}};},
 countedText:function(row,ex){
   return T("سجّلت تركيبة "+row.n+" حلقات: زمن عشر ذبذبات "+row.t10.toFixed(1)+" s والزمن الدوري "+row.T.toFixed(2)+" s، وهي محسوبة في الاستخراج. تركيبات محسوبة "+ex.gates.counted+" من "+NEED+".",
     "You recorded the "+row.n+" rings combination: ten-oscillation time "+row.t10.toFixed(1)+" s and period "+row.T.toFixed(2)+" s, counted in the extraction. Counted combinations "+ex.gates.counted+" of "+NEED+".");},
 excludedText:function(row){
   return T("سجّلت التركيبة لكنها مستبعدة من الاستخراج: تركيبة "+row.n+" حلقات محسوبة في جدولك من قبل وتكرارها لا يضيف نقطة جديدة للخط. المطلوب: تركيبة أخرى متباعدة.",
     "You recorded the combination but it is excluded from the extraction: the "+row.n+" rings combination is already counted in your table and repeating it adds no new point to the line. Required: another well-spread combination.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm,sm._rad);
   return[
    {title:T("عدد الحلقات","Ring count"),
     options:RINGS.map(function(n){return{label:n+" "+T("حلقات","rings"),
       sub:n===st.n?T("فوق القرص الآن","On the disc now")
         :(sm.rows.some(function(x){return x.counted&&x.n===n;})
           ?T("لها صف محسوب","Has a counted row"):T("بلا صف بعد","No row yet")),
       on:n===st.n};}),
     pick:function(i){pick(b,RINGS[i],api);}},
    {title:T("السلك قيد القياس","Wire in use"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("تركيبات محسوبة ","Counted combinations ")+ex.gates.counted+"/"+NEED,
       T("ساعة الإيقاف لأقرب 0.1 s على عشر ذبذبات","Stopwatch to 0.1 s over ten oscillations")]}
   ];},
 tap:function(b,sm,st,p,api){
   if(p.x>=30&&p.x<=300&&p.y>=100&&p.y<=260){
     if(!b.measured){b.measured=true;api.paintAll();api.snd("tap");
       api.hint(T("قست نصف القطر بالميكرومتر: اقرأه على تدريجه ودوّنه، ستكتبه عند أول تسجيل. أضف الحلقات والوِ القرص ووقّت عشر ذبذبات.",
        "You measured the radius with the micrometer: read and note it on its scale; you will type it at the first recording. Add the rings, twist the disc and time ten oscillations."));}
     return;}
   if(p.x>=210&&p.x<=450&&p.y>=240&&p.y<=420){
     if(!b.measured){api.hint(T("قس نصف قطر السلك بالميكرومتر أولًا، ثم الوِ القرص ووقّت الذبذبات.",
       "Measure the wire radius with the micrometer first, then twist the disc and time the oscillations."));api.snd("reject");return;}
     if(!b.twisted){b.twisted=true;api.paintAll();api.snd("tap");
       api.hint(T("لويت القرص فذبذب: اقرأ زمن عشر ذبذبات على ساعة الإيقاف وسجّل الصف واكتب قراءتك.",
         "You twisted the disc and it oscillated: read the ten-oscillation time on the stopwatch, record the row and type your reading."));}
     return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){pick(b,Math.min(5,st.n+1),api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){pick(b,Math.max(0,st.n-1),api);return true;}
   if(e.key==="Enter"||e.key===" "){
     if(!b.measured)b.measured=true;else if(!b.twisted)b.twisted=true;
     api.paintAll();api.snd("tap");return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.n-b.n;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.n,r.t10,r.T];});},
 reportCols:{n:["الحلقات","Rings"],
   t10:["زمن عشر ذبذبات (s)","Ten oscillations (s)"],
   T:["الزمن الدوري T (s)","Period T (s)"]},
 meta:function(sm,ex){return{wire:sm.key,combos:ex.gates.counted,
   etaExt:+ex.eta.toFixed(1)};}
};
window.ORB_FM_ENGINE(spec);
})();
