/* =====================================================================
   ORBITA module: Experiment 24 (buoyancy: Archimedes' principle,
   Fluids conversion to the optics standard). Label verified
   2026-12-12: the catalogue title and formula Fb = rho g V are
   correct; the bench sat in the extra-basics category while the
   other fluids benches sit in heat and properties of matter, so
   its category is corrected to match. Aim audit: the shipped
   bench weighed one object in air and in liquid; the redesign
   authorised for this batch makes the liquid unknown (oil 800,
   water 1000, brine 1150 kg/m3, honest values) with six bodies
   of volumes 50 to 300 cm3, each weighed in air and fully
   immersed on the spring balance (0.01 N) with volume read by
   displacement in the graduated tank (5 cm3), so plotting
   upthrust Fb against immersed volume V for at least six bodies
   gives a line through the origin whose slope is rho g. Seeded
   scatter at instrument granularity (weight amplitude 0.005 N,
   volume 2.5 cm3). Gates: recording before hanging or immersing
   is refused by name; a repeated body is excluded by name.
   Registration via ORB_FM_ENGINE; apparatus ORB_FLUID_KIT;
   samples in the dock popover only, body stations in the glass
   side menu and the tray, balance and tank in the scene as the
   same hand controls. No in-scene panels or permanent text.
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
var FK=window.ORB_FLUID_KIT;
var VOLS=[50,100,150,200,250,300],NEED=6,G=9.81,RHOBODY=2700;
var SAMPLES=[
 {key:"a",rho:800,col:"#c98a2d",nameAr:"السائل المجهول أ",nameEn:"Unknown liquid A"},
 {key:"b",rho:1000,col:"#4a90c2",nameAr:"السائل المجهول ب",nameEn:"Unknown liquid B"},
 {key:"c",rho:1150,col:"#7fc4a8",nameAr:"السائل المجهول ج",nameEn:"Unknown liquid C"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function wAir(sm,V){
  return Math.round((RHOBODY*(V*1e-6)*G+sc("24a|"+sm.key+"|"+V,0.005))*100)/100;}
function wApp(sm,V){
  var w=(RHOBODY-sm.rho)*(V*1e-6)*G;
  return Math.round((w+sc("24b|"+sm.key+"|"+V,0.005))*100)/100;}
function volDisp(sm,V){
  return Math.round((V+sc("24v|"+sm.key+"|"+V,2.5))/5)*5;}
function state(b,sm){
  var V=b.V||150;
  var wa=b.hung?wAir(sm,V):null;
  var wb=b.immersed?wApp(sm,V):null;
  return{V:V,hung:!!b.hung,immersed:!!b.immersed,wa:wa,wb:wb,
    fb:(wa!=null&&wb!=null)?Math.round((wa-wb)*100)/100:null,
    vol:b.immersed?volDisp(sm,V):null};}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.vol,y:r.fb,V:r.V};})
    .sort(function(a,b){return a.x-b.x;});
  var gates={counted:counted.length,need:NEED,
    repeat:excluded.some(function(r){return r.cause==="repeat";})};
  if(counted.length<NEED)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  pts.forEach(function(p){sxy+=p.x*p.y;sxx+=p.x*p.x;});
  var slope=sxy/sxx,rho=slope*1e6/G;
  var err=Math.abs(rho-sm.rho)/sm.rho*100;
  var xrows=pts.map(function(p){
    return["نقطة جسم "+p.V+" cm³: قوة دفعه من فرق وزنيك",
      "Body "+p.V+" cm3 point: its upthrust from your weights' difference",
      "V = "+p.x+" cm³, Fb = "+p.y.toFixed(2)+" N"];});
  xrows.push(["ميل خط Fb ضد V من نقطة الأصل، وهو ρg",
    "The slope of the Fb against V line through the origin, which is rho g",
    "slope = Σ(V·Fb)/ΣV² = "+slope.toFixed(5)+" N/cm³"]);
  xrows.push(["التعويض: كثافة السائل من الميل",
    "Substituting: the liquid density from the slope",
    "ρ = slope×10⁶/g = "+slope.toFixed(5)+"×10⁶/"+G+" = "+rho.toFixed(0)+" kg/m³"]);
  xrows.push(["الكثافة المقبولة لهذا السائل ونسبة خطأ مستخرجك",
    "The accepted density of this liquid and your percentage error",
    "ρ true = "+sm.rho+" kg/m³ (error "+err.toFixed(2)+"%)"]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},slope:slope,rho:rho,err:err,xrows:xrows,
    result:{sym:"ρ",value:+rho.toFixed(0),unit:"kg/m³",
      accepted:sm.rho,errPct:err},
    explainAr:"علّقت الأجسام بنفسك في الميزان الزنبركي وقرأت وزن كل واحد في الهواء ثم أنزلته مغمورًا كاملًا وقرأت وزنه الظاهري وحجمه بالإزاحة لستة أجسام مختلفة الحجوم على الأقل في "+T(sm.nameAr,sm.nameEn)+". رسم قوة الدفع Fb ضد الحجم المغمور V أعطى خطًا من الأصل ميله "+slope.toFixed(5)+" N/cm³، فالكثافة المستخرجة ρ = "+rho.toFixed(0)+" kg/m³ ضد المقبولة "+sm.rho+" kg/m³ بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: قوة الدفع تساوي وزن السائل المزاح، فتتناسب مع الحجم المغمور ومعدلها يقيس كثافة السائل.",
    explainEn:"You hung the bodies from the spring balance yourself, read each weight in air, then lowered it fully immersed and read its apparent weight and volume by displacement for at least six different-volume bodies in the "+sm.nameEn.toLowerCase()+". Plotting upthrust Fb against immersed volume V gave a line through the origin of slope "+slope.toFixed(5)+" N/cm3, so the extracted density is rho = "+rho.toFixed(0)+" kg/m3 against the accepted "+sm.rho+" kg/m3, an error of "+err.toFixed(2)+" percent. The lesson: upthrust equals the weight of displaced liquid, so it is proportional to immersed volume and its rate measures the liquid's density."};}
function scene(b,sm,st){
  var s=FK.defs("f24")+FK.room("f24");
  s+=FK.tray({p:"f24",x:40,y:44,w:330,items:VOLS.map(function(V){
    return{label:V+"",on:V===st.V,col:"#c7ced6"};})});
  s+=FK.plate({p:"f24",x:205,y:140,w:300,
    label:T("صينية الأجسام · الحجم الاسمي cm³","BODY TRAY · NOMINAL cm³")});
  var shown=st.immersed?st.wb:st.wa;
  s+=FK.springBal({p:"f24",x:90,y:170,w:96,h:180,
    valueText:shown==null?"0.00":shown.toFixed(2),unit:"N",
    label:T("الميزان الزنبركي","SPRING BALANCE")});
  if(st.hung&&!st.immersed)
    s+='<line x1="138" y1="382" x2="138" y2="404" stroke="#c7ced6" stroke-width="3"/>'
     +'<rect x="108" y="404" width="60" height="44" rx="7" fill="#c7ced6" stroke="#0b0e11"/>'
     +'<rect x="108" y="404" width="60" height="16" rx="7" fill="#ffffff" opacity=".2"/>';
  var tankX=330,tankY=150,tankW=250,tankH=270;
  var rise=st.immersed?st.vol*0.104:0,surfY=tankY+54-rise;
  s+=FK.tank({p:"f24",x:tankX,y:tankY,w:tankW,h:tankH,waterY:surfY});
  s+='<rect x="'+(tankX+3)+'" y="'+surfY+'" width="'+(tankW-6)
    +'" height="'+(tankY+tankH-6-surfY)+'" fill="'+sm.col+'" opacity=".38"/>';
  [500,1000,1500].forEach(function(m){
    var y=tankY+54-(m-1000)*0.104;
    s+='<line x1="'+(tankX+tankW-36)+'" y1="'+y+'" x2="'+(tankX+tankW-8)
      +'" y2="'+y+'" stroke="#d7dee6" stroke-width="1.4"/>'
     +'<text x="'+(tankX+tankW-42)+'" y="'+(y+3.5)+'" text-anchor="end" font-size="10" font-weight="700" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">'
     +m+'</text>';});
  if(st.immersed)
    s+='<line x1="455" y1="120" x2="455" y2="330" stroke="#c7ced6" stroke-width="3"/>'
     +'<rect x="420" y="330" width="70" height="52" rx="7" fill="#c7ced6" stroke="#0b0e11" opacity=".94"/>';
  s+=FK.plate({p:"f24",x:455,y:tankY+tankH+24,w:280,
    label:T("الخزان المدرج cm³","GRADUATED TANK cm³")});
  s+=FK.counter({p:"f24",x:470,y:30,w:220,h:96,
    value:(1000+(st.immersed?st.vol:0))+" cm³",
    label:T("مستوى السائل في الخزان","TANK LIQUID LEVEL"),
    sub:T("قبل الغمر 1000 cm³ · أصغر تدريج 5 cm³","1000 cm³ before immersion · LC 5 cm³")});
  return s;}
function pick(b,V,api){
  b.V=V;b.hung=false;b.immersed=false;api.paintAll();api.snd("tap");
  api.hint(T("أخذت جسم الحجم الاسمي "+V+" cm³. المس الميزان الزنبركي لتعليقه وقراءة وزنه في الهواء.",
    "You took the nominal "+V+" cm3 body. Tap the spring balance to hang it and read its weight in air."));}
var spec={
 n:24,samples:SAMPLES,
 initBench:function(b){b.V=150;b.hung=false;b.immersed=false;},
 onSwitch:function(b){b.hung=false;b.immersed=false;},
 sceneAria:function(){return T("مساحة عمل قوة الطفو: اختر الجسم من الصينية أو القائمة الجانبية، والمس الميزان الزنبركي لتعليقه وقراءة وزنه في الهواء، والمس الخزان لإنزاله مغمورًا كاملًا وقراءة وزنه الظاهري وحجمه، وسجّل الصف، وبدّل السائل المجهول من قائمة العينات في الدوك",
   "The buoyancy workspace: choose the body from the tray or side menu, tap the spring balance to hang it and read its weight in air, tap the tank to lower it fully immersed and read its apparent weight and volume, record the row, and switch the unknown liquid from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","الجسم (cm³)","الوزن في الهواء (N)","الوزن الظاهري (N)","قوة الدفع Fb (N)","الحجم V (cm³)","الحالة",""],
 colsEn:["Run","Body (cm³)","Weight in air (N)","Apparent weight (N)","Upthrust Fb (N)","Volume V (cm³)","Status",""],
 tableIntro:function(sm){return T("، ووزنا كل جسم وحجمه من تعليقك وغمرك أنت، والرسم Fb ضد V وميله ρg. المطلوب ستة أجسام محسوبة على الأقل.",
   ", each body's two weights and volume from your own hanging and immersion, and the graph Fb against V whose slope is rho g. At least six counted bodies are required.");},
 graphIntro:function(){return T(" : قوة الدفع ضد الحجم المغمور"," : upthrust against immersed volume");},
 graph:{prefix:"f24G",xAr:"الحجم المغمور V (cm³)",xEn:"Immersed volume V (cm³)",
   yAr:"قوة الدفع Fb (N)",yEn:"Upthrust Fb (N)",
   xMin:0,xMax:330,yMin:0,yMax:3.8,
   xFmt:function(v){return v.toFixed(0);},
   yFmt:function(v){return v.toFixed(1);}},
 rowCells:function(r,i){
   return[i+1,r.V,r.wa.toFixed(2),r.wb.toFixed(2),r.fb.toFixed(2),r.vol];},
 causeText:function(c){
   if(c==="repeat")return T("جسم مكرر محسوب من قبل","repeated body, already counted");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ستة أجسام محسوبة على الأقل مختلفة الحجوم: أجسامك المحسوبة الآن "+g.counted+" من "+NEED+". أكمل التعليق والغمر عند حجوم متباعدة حتى يثبت ميل الخط.",
     "The extraction opens after at least six counted bodies of different volumes: your counted bodies now are "+g.counted+" of "+NEED+". Complete hanging and immersion at well-spread volumes so the line's slope is pinned down.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("أجسام محسوبة ","Counted bodies ")+g.counted+"/"+NEED,g.counted>=NEED],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("أجسام محسوبة ","counted bodies ")+ex.gates.counted+"/"+NEED;},
 recLabel:function(b,sm,st){return T("تسجيل جسم "+st.V+" cm³","Record the "+st.V+" cm³ body");},
 readout:function(b,sm,st){
   return "Body "+st.V+" cm³ · "+(st.hung?"hung":"not hung")
     +" · "+(st.immersed?"immersed":"not immersed");},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · أجسام محسوبة "," rows · counted bodies ")
     +ex.gates.counted+"/"+NEED+".";
   var step,next;
   if(!st.hung){
     step=T("الخطوة: ","Step: ")+id+T(": جسم "+st.V+" cm³ في يدك ولم يعلّق بعد، والتسجيل مرفوض الآن.",
       ": the "+st.V+" cm3 body is in your hand unhung, and recording is refused now.");
     next=T("المس الميزان الزنبركي لتعليق الجسم وقراءة وزنه في الهواء.",
       "Tap the spring balance to hang the body and read its weight in air.");
   }else if(!st.immersed){
     step=T("الخطوة: ","Step: ")+id+T(": الجسم معلّق في الميزان، ووزنه الظاهري لم يقس بعد. دوّن قراءة وزنه في الهواء قبل الغمر.",
       ": the body hangs on the balance and its apparent weight is not measured yet. Note its weight-in-air reading before immersing.");
     next=T("المس الخزان لإنزال الجسم مغمورًا كاملًا وقراءة وزنه الظاهري وحجمه بالإزاحة.",
       "Tap the tank to lower the body fully immersed and read its apparent weight and volume by displacement.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": ستة أجسام محسوبة على الأقل والاستخراج مفتوح.",
       ": at least six counted bodies and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو علّق جسمًا آخر لتقوية الميل.",
       "Open the graph and extraction panel and press the finish button, or hang another body to strengthen the slope.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": الجسم مغمور كاملًا، اقرأ وزنه الظاهري وحجمه وسجّل.",
       ": the body is fully immersed; read its apparent weight and volume and record.");
     next=T("سجّل الصف، ثم خذ جسمًا آخر مختلف الحجم وكرر التعليق والغمر.",
       "Record the row, then take another different-volume body and repeat hanging and immersion.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("اختر جسمًا من الصينية، والمس الميزان الزنبركي لتعليقه وقراءة وزنه في الهواء، والمس الخزان لإنزاله مغمورًا، ثم سجّل الصف.",
   "Choose a body from the tray, tap the spring balance to hang it and read its weight in air, tap the tank to lower it immersed, then record the row.");},
 keypad:function(b,sm,st){
   if(!st.hung||!st.immersed)return null;
   return[
    {title:"Weight in air W",unit:"N",min:0,max:20,
     hint:T("اكتب وزن الجسم في الهواء كما قرأته على الميزان قبل الغمر لأقرب 0.01 N؛ يتسجل كما كتبته.","Type the body weight in air as you read it on the balance before immersing, to the nearest 0.01 N; recorded as typed.")},
    {title:"Apparent weight W'",unit:"N",min:0,max:20,
     hint:T("اقرأ الوزن الظاهري على الميزان والجسم مغمور لأقرب 0.01 N واكتبه بنفسك؛ يتسجل كما كتبته.","Read the apparent weight on the balance with the body immersed, to the nearest 0.01 N, and type it yourself; recorded as typed.")},
    {title:"Tank level after immersion",unit:"cm³",min:0,max:2000,
     hint:T("اقرأ مستوى السائل في الخزان بعد الغمر لأقرب 5 cm³ واكتبه بنفسك؛ كان المستوى 1000 cm³ قبل الغمر فالحجم هو الفرق.","Read the tank liquid level after immersion to the nearest 5 cm3 and type it yourself; the level was 1000 cm3 before immersion, so the volume is the difference.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.hung)return{refuse:T("التسجيل مرفوض الآن: الجسم لم يعلّق بعد فلا وزن في الهواء يُسجَّل. المس الميزان الزنبركي لتعليقه وقراءة وزنه أولًا.",
     "Recording refused now: the body is not hung yet, so there is no weight in air to record. Tap the spring balance to hang it and read its weight first.")};
   if(!st.immersed)return{refuse:T("التسجيل مرفوض الآن: الجسم معلّق لكنه لم يغمر بعد فلا وزن ظاهري يُسجَّل. المس الخزان لإنزاله مغمورًا كاملًا أولًا.",
     "Recording refused now: the body is hung but not immersed yet, so there is no apparent weight to record. Tap the tank to lower it fully immersed first.")};
   var vol=vals?vals[2]-1000:st.vol;
   if(!(vol>0))return{refuse:T("التسجيل مرفوض الآن: مستوى الخزان الذي كتبته لا يتجاوز مستوى البدء 1000 cm³ فلا حجم إزاحة يُحسب. اقرأ المستوى بعد الغمر واكتبه كما تراه.","Recording refused now: the tank level you typed does not pass the 1000 cm3 starting level, so no displaced volume follows. Read the level after immersion and type it as you see it.")};
   var cause=sm.rows.some(function(r){return r.counted&&r.V===st.V;})?"repeat":null;
   var wa=vals?vals[0]:st.wa,wb=vals?vals[1]:st.wb;
   return{row:{V:st.V,wa:wa,wb:wb,fb:Math.round((wa-wb)*100)/100,
     vol:vol,counted:!cause,cause:cause}};},
 countedText:function(row,ex){
   return T("سجّلت جسم "+row.V+" cm³: قوة دفعه "+row.fb.toFixed(2)+" N وحجمه "+row.vol+" cm³، وهو محسوب في الاستخراج. أجسام محسوبة "+ex.gates.counted+" من "+NEED+".",
     "You recorded the "+row.V+" cm3 body: upthrust "+row.fb.toFixed(2)+" N and volume "+row.vol+" cm3, counted in the extraction. Counted bodies "+ex.gates.counted+" of "+NEED+".");},
 excludedText:function(row){
   return T("سجّلت الجسم لكنه مستبعد من الاستخراج: جسم "+row.V+" cm³ محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: جسم آخر مختلف الحجم.",
     "You recorded the body but it is excluded from the extraction: the "+row.V+" cm3 body is already counted in your table and repeating it adds no new point to the line. Required: another different-volume body.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:T("الجسم","Body"),
     options:VOLS.map(function(V){return{label:V+" cm³",
       sub:V===st.V?T("في يدك الآن","In your hand now")
         :(sm.rows.some(function(r){return r.counted&&r.V===V;})
           ?T("له صف محسوب","Has a counted row"):T("بلا صف بعد","No row yet")),
       on:V===st.V};}),
     pick:function(i){pick(b,VOLS[i],api);}},
    {title:T("السائل قيد القياس","Liquid in use"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("أجسام محسوبة ","Counted bodies ")+ex.gates.counted+"/"+NEED,
       T("الميزان لأقرب 0.01 N والخزان لأقرب 5 cm³","Balance to 0.01 N, tank to 5 cm³")]}
   ];},
 tap:function(b,sm,st,p,api){
   if(p.x>=40&&p.x<=370&&p.y>=44&&p.y<=118){
     var i=Math.min(5,Math.max(0,Math.floor((p.x-48)/53.6)));
     pick(b,VOLS[i],api);return;}
   if(p.x>=80&&p.x<=200&&p.y>=160&&p.y<=460){
     if(!b.hung){b.hung=true;api.paintAll();api.snd("tap");
       api.hint(T("علّقت الجسم: اقرأ وزنه في الهواء على الميزان ودوّنه، ثم المس الخزان لإنزاله مغمورًا كاملًا.",
         "You hung the body: read and note its weight in air on the balance, then tap the tank to lower it fully immersed."));}
     return;}
   if(p.x>=320&&p.x<=590&&p.y>=140&&p.y<=440){
     if(!b.hung){api.hint(T("علّق الجسم في الميزان الزنبركي أولًا وقرأ وزنه في الهواء، ثم أنزله في الخزان.",
       "Hang the body from the spring balance first and read its weight in air, then lower it into the tank."));api.snd("reject");return;}
     if(!b.immersed){b.immersed=true;api.paintAll();api.snd("tap");
       api.hint(T("أنزلت الجسم مغمورًا كاملًا: اقرأ وزنه الظاهري وحجمه بالإزاحة وسجّل الصف واكتب قراءاتك.",
         "You lowered the body fully immersed: read its apparent weight and volume by displacement, record the row and type your readings."));}
     return;}
 },
 keys:function(b,sm,st,e,api){
   var i=VOLS.indexOf(st.V);
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){pick(b,VOLS[Math.min(5,i+1)],api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){pick(b,VOLS[Math.max(0,i-1)],api);return true;}
   if(e.key==="Enter"||e.key===" "){
     if(!b.hung)b.hung=true;else if(!b.immersed)b.immersed=true;
     api.paintAll();api.snd("tap");return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.V-b.V;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.V,r.wa,r.wb,r.fb,r.vol];});},
 reportCols:{V:["الجسم (cm³)","Body (cm³)"],
   wa:["الوزن في الهواء (N)","Weight in air (N)"],
   wb:["الوزن الظاهري (N)","Apparent weight (N)"],
   fb:["قوة الدفع Fb (N)","Upthrust Fb (N)"],
   vol:["الحجم V (cm³)","Volume V (cm³)"]},
 meta:function(sm,ex){return{liquid:sm.key,bodies:ex.gates.counted,
   rhoExt:+ex.rho.toFixed(0)};}
};
window.ORB_FM_ENGINE(spec);
})();
