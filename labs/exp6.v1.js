/* =====================================================================
   ORBITA module: Experiment 6 (density: mass and volume, Fluids
   and matter conversion to the optics standard). Aim audit
   (2026-12-12): the shipped bench weighed three pieces of a named
   material and guessed it; the redesign authorised for this batch
   makes the material unknown (aluminium 2.70, iron 7.87, copper
   8.96 g/cm3, honest handbook densities) with six pieces of
   volumes 20 to 70 cm3, each weighed on the digital balance
   (0.1 g) and volumed by displacement in the graduated cylinder
   (0.5 cm3), so plotting mass against volume for at least five
   pieces gives a line through the origin whose slope is the
   density, and the material is named from the nearest known
   density. Reading scatter is the shared per-session seeded
   orbScatter at instrument granularity (mass amplitude 0.09 g,
   volume 0.45 cm3, just under one graduation each). Gates: recording before weighing or immersing
   is refused by name; a repeated piece is excluded by name.
   Registration via ORB_FM_ENGINE; apparatus ORB_FLUID_KIT;
   samples in the dock popover only, piece stations in the glass
   side menu and the tray, balance and cylinder in the scene as
   the same hand controls. No in-scene panels or permanent text.
   ===================================================================== */
"use strict";
(function(){
var FK=window.ORB_FLUID_KIT;
var VOLS=[20,30,40,50,60,70],NEED=5;
var KNOWN=[[2.70,"الألومنيوم","aluminium"],[7.87,"الحديد","iron"],[8.96,"النحاس","copper"]];
var SAMPLES=KNOWN.map(function(k,i){
  var names=[["أ","A"],["ب","B"],["ج","C"]][i];
  return{key:"abc"[i],rho:k[0],matAr:k[1],matEn:k[2],
    nameAr:"المادة المجهولة "+names[0],nameEn:"Unknown material "+names[1]};});
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function massDisp(sm,V){
  return Math.round((sm.rho*V+sc("6m|"+sm.key+"|"+V,0.09))*10)/10;}
function volDisp(sm,V){
  return Math.round((V+sc("6v|"+sm.key+"|"+V,0.45))*2)/2;}
function state(b,sm){
  var V=b.V||40;
  return{V:V,weighed:!!b.weighed,immersed:!!b.immersed,
    mass:b.weighed?massDisp(sm,V):null,
    vol:b.immersed?volDisp(sm,V):null};}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.vol,y:r.mass,V:r.V};})
    .sort(function(a,b){return a.x-b.x;});
  var gates={counted:counted.length,need:NEED,
    repeat:excluded.some(function(r){return r.cause==="repeat";})};
  if(counted.length<NEED)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  pts.forEach(function(p){sxy+=p.x*p.y;sxx+=p.x*p.x;});
  var slope=sxy/sxx,err=Math.abs(slope-sm.rho)/sm.rho*100;
  var near=KNOWN.reduce(function(a,k){
    return Math.abs(k[0]-slope)<Math.abs(a[0]-slope)?k:a;},KNOWN[0]);
  var xrows=pts.map(function(p){
    return["نقطة قطعة "+p.V+" cm³: كتلتها وحجمها المقاسان",
      "Piece "+p.V+" cm3 point: its measured mass and volume",
      "V = "+p.x.toFixed(1)+" cm³, m = "+p.y.toFixed(1)+" g"];});
  xrows.push(["ميل خط الكتلة ضد الحجم من نقطة الأصل، وهو الكثافة",
    "The slope of the mass against volume line through the origin, the density",
    "slope = Σ(V·m)/ΣV² = "+slope.toFixed(2)+" g/cm³"]);
  xrows.push(["التعويض: الكثافة وتسمية المادة من أقرب كثافة معروفة",
    "Substituting: the density and naming the material from the nearest known density",
    "ρ = "+slope.toFixed(2)+" g/cm³ ≈ "+near[0].toFixed(2)+" g/cm³"]);
  xrows.push(["الكثافة المقبولة لهذه المادة ونسبة خطأ مستخرجك",
    "The accepted density of this material and your percentage error",
    "ρ true = "+sm.rho.toFixed(2)+" g/cm³ (error "+err.toFixed(2)+"%)"]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},slope:slope,rho:slope,err:err,xrows:xrows,
    result:{sym:"ρ",value:+slope.toFixed(2),unit:"g/cm³",
      accepted:sm.rho,errPct:err},
    explainAr:"وزنت القطع بنفسك على الميزان وغمرتها في المخبار المدرج وقرأت حجومها بالإزاحة لخمس قطع مختلفة الأحجام على الأقل من "+T(sm.nameAr,sm.nameEn)+". رسم الكتلة ضد الحجم أعطى خطًا من الأصل ميله "+slope.toFixed(2)+" g/cm³، فالكثافة المستخرجة ρ = "+slope.toFixed(2)+" g/cm³ ضد المقبولة "+sm.rho.toFixed(2)+" g/cm³ بنسبة خطأ "+err.toFixed(2)+" بالمئة، وأقرب مادة معروفة هي "+near[1]+" فمادتك هي "+sm.matAr+". الدرس: الكثافة خاصية للمادة لا للقطعة، وميل واحد من قطع كثيرة أدق من قسمة واحدة.",
    explainEn:"You weighed the pieces yourself on the balance, immersed them in the graduated cylinder and read their volumes by displacement for at least five different-sized pieces of the "+sm.nameEn.toLowerCase()+". Plotting mass against volume gave a line through the origin of slope "+slope.toFixed(2)+" g/cm3, so the extracted density is rho = "+slope.toFixed(2)+" g/cm3 against the accepted "+sm.rho.toFixed(2)+" g/cm3, an error of "+err.toFixed(2)+" percent, and the nearest known material is "+near[2]+", so your material is "+sm.matEn+". The lesson: density is a property of the material, not the piece, and one slope from many pieces beats a single division."};}
function scene(b,sm,st){
  var col=sm.key==="a"?"#c7ced6":(sm.key==="b"?"#6e7883":"#c97e4a");
  var s=FK.defs("f6")+FK.room("f6");
  s+=FK.tray({p:"f6",x:56,y:56,w:330,items:VOLS.map(function(V){
    return{label:V+"",on:V===st.V,col:col};})});
  s+=FK.plate({p:"f6",x:221,y:152,w:240,
    label:T("صينية القطع · الحجم الاسمي cm³","PIECE TRAY · NOMINAL cm³")});
  s+=FK.balance({p:"f6",x:70,y:250,w:230,h:130,
    valueText:st.mass==null?"0.0":st.mass.toFixed(1),unit:"g",
    label:T("الميزان الرقمي","DIGITAL BALANCE")});
  if(st.weighed)
    s+='<rect x="155" y="238" width="60" height="34" rx="6" fill="'+col+'" stroke="#0b0e11"/>'
      +'<rect x="155" y="238" width="60" height="13" rx="6" fill="#ffffff" opacity=".2"/>';
  var frac=0.34+(st.immersed?st.vol/260:0);
  s+=FK.cylinder({p:"f6",x:470,y:120,w:130,h:300,levelFrac:frac,
    marks:[[0.34,"100"],[0.53,"150"],[0.72,"200"],[0.91,"250"]],
    label:T("المخبار المدرج cm³","GRADUATED CYLINDER cm³")});
  if(st.immersed)
    s+='<rect x="505" y="352" width="60" height="42" rx="6" fill="'+col+'" stroke="#0b0e11" opacity=".92"/>';
  s+=FK.counter({p:"f6",x:430,y:44,w:230,h:96,
    value:st.vol==null?"—":st.vol.toFixed(1),
    label:T("حجم القطعة بالإزاحة","PIECE VOLUME BY DISPLACEMENT"),sub:"cm³"});
  return s;}
function pick(b,V,api){
  b.V=V;b.weighed=false;b.immersed=false;api.paintAll();api.snd("tap");
  api.hint(T("أخذت قطعة الحجم الاسمي "+V+" cm³. المس الميزان لوزنها ثم المخبار لغمرها وقراءة حجمها.",
    "You took the nominal "+V+" cm3 piece. Tap the balance to weigh it, then the cylinder to immerse it and read its volume."));}
var spec={
 n:6,samples:SAMPLES,
 initBench:function(b){b.V=40;b.weighed=false;b.immersed=false;},
 onSwitch:function(b){b.weighed=false;b.immersed=false;},
 sceneAria:function(){return T("مساحة عمل الكثافة: اختر القطعة من الصينية أو القائمة الجانبية، والمس الميزان لوزنها والمخبار لغمرها وقراءة حجمها بالإزاحة، وسجّل الصف، وبدّل المادة المجهولة من قائمة العينات في الدوك",
   "The density workspace: choose the piece from the tray or side menu, tap the balance to weigh it and the cylinder to immerse it and read its volume by displacement, record the row, and switch the unknown material from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","القطعة (cm³)","الكتلة m (g)","الحجم V (cm³)","m/V (g/cm³)","الحالة",""],
 colsEn:["Run","Piece (cm³)","Mass m (g)","Volume V (cm³)","m/V (g/cm³)","Status",""],
 tableIntro:function(sm){return T("، وكتلة كل قطعة وحجمها من وزنك وغمرك أنت، والرسم الكتلة ضد الحجم وميله الكثافة. المطلوب خمس قطع محسوبة على الأقل.",
   ", each piece's mass and volume from your own weighing and immersion, and the graph mass against volume whose slope is the density. At least five counted pieces are required.");},
 graphIntro:function(){return T(" : الكتلة ضد الحجم"," : mass against volume");},
 graph:{prefix:"f6G",xAr:"الحجم V (cm³)",xEn:"Volume V (cm³)",
   yAr:"الكتلة m (g)",yEn:"Mass m (g)",
   xMin:0,xMax:80,yMin:0,yMax:700,
   xFmt:function(v){return v.toFixed(0);},
   yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){
   return[i+1,r.V,r.mass.toFixed(1),r.vol.toFixed(1),
     (r.mass/r.vol).toFixed(2)];},
 causeText:function(c){
   if(c==="repeat")return T("قطعة مكررة محسوبة من قبل","repeated piece, already counted");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد خمس قطع محسوبة على الأقل مختلفة الأحجام: قطعك المحسوبة الآن "+g.counted+" من "+NEED+". أكمل الوزن والغمر عند قطع متباعدة الأحجام حتى يثبت ميل الخط.",
     "The extraction opens after at least five counted pieces of different sizes: your counted pieces now are "+g.counted+" of "+NEED+". Complete weighing and immersion at well-spread sizes so the line's slope is pinned down.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("قطع محسوبة ","Counted pieces ")+g.counted+"/"+NEED,g.counted>=NEED],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("قطع محسوبة ","counted pieces ")+ex.gates.counted+"/"+NEED;},
 recLabel:function(b,sm,st){return T("تسجيل قطعة "+st.V+" cm³","Record the "+st.V+" cm³ piece");},
 readout:function(b,sm,st){
   return "V = "+st.V+" cm³ · m = "+(st.mass==null?"—":st.mass.toFixed(1)+" g")
     +" · V disp = "+(st.vol==null?"—":st.vol.toFixed(1)+" cm³");},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · قطع محسوبة "," rows · counted pieces ")
     +ex.gates.counted+"/"+NEED+".";
   var step,next;
   if(!st.weighed){
     step=T("الخطوة: ","Step: ")+id+T(": قطعة "+st.V+" cm³ في يدك ولم توزن بعد، والتسجيل مرفوض الآن.",
       ": the "+st.V+" cm3 piece is in your hand unweighed, and recording is refused now.");
     next=T("المس الميزان الرقمي لوضع القطعة عليه وقراءة كتلتها.",
       "Tap the digital balance to place the piece on it and read its mass.");
   }else if(!st.immersed){
     step=T("الخطوة: ","Step: ")+id+T(": كتلة القطعة "+st.mass.toFixed(1)+" g على الميزان، وحجمها لم يقس بعد.",
       ": the piece's mass is "+st.mass.toFixed(1)+" g on the balance, and its volume is not measured yet.");
     next=T("المس المخبار المدرج لغمر القطعة وقراءة حجمها من ارتفاع مستوى الماء.",
       "Tap the graduated cylinder to immerse the piece and read its volume from the water level rise.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": خمس قطع محسوبة على الأقل والاستخراج مفتوح.",
       ": at least five counted pieces and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو زن قطعة أخرى لتقوية الميل.",
       "Open the graph and extraction panel and press the finish button, or weigh another piece to strengthen the slope.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": كتلة القطعة "+st.mass.toFixed(1)+" g وحجمها "+st.vol.toFixed(1)+" cm³ جاهزان للتسجيل.",
       ": the piece's mass "+st.mass.toFixed(1)+" g and volume "+st.vol.toFixed(1)+" cm3 are ready to record.");
     next=T("سجّل الصف، ثم خذ قطعة أخرى مختلفة الحجم وكرر الوزن والغمر.",
       "Record the row, then take another different-sized piece and repeat weighing and immersion.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("اختر قطعة من الصينية، والمس الميزان لوزنها والمخبار لغمرها وقراءة حجمها بالإزاحة، ثم سجّل الصف.",
   "Choose a piece from the tray, tap the balance to weigh it and the cylinder to immerse it and read its volume by displacement, then record the row.");},
 record:function(b,sm,st){
   if(!st.weighed)return{refuse:T("التسجيل مرفوض الآن: القطعة لم توزن بعد فلا كتلة تُسجَّل. المس الميزان الرقمي لوضعها عليه وقراءة كتلتها أولًا.",
     "Recording refused now: the piece is not weighed yet, so there is no mass to record. Tap the digital balance to place it there and read its mass first.")};
   if(!st.immersed)return{refuse:T("التسجيل مرفوض الآن: القطعة موزونة لكن حجمها لم يقس بعد. المس المخبار المدرج لغمرها وقراءة حجمها بالإزاحة أولًا.",
     "Recording refused now: the piece is weighed but its volume is not measured yet. Tap the graduated cylinder to immerse it and read its volume by displacement first.")};
   var cause=sm.rows.some(function(r){return r.counted&&r.V===st.V;})?"repeat":null;
   return{row:{V:st.V,mass:st.mass,vol:st.vol,counted:!cause,cause:cause}};},
 countedText:function(row,ex){
   return T("سجّلت قطعة "+row.V+" cm³: كتلتها "+row.mass.toFixed(1)+" g وحجمها "+row.vol.toFixed(1)+" cm³، وهي محسوبة في الاستخراج. قطع محسوبة "+ex.gates.counted+" من "+NEED+".",
     "You recorded the "+row.V+" cm3 piece: mass "+row.mass.toFixed(1)+" g and volume "+row.vol.toFixed(1)+" cm3, counted in the extraction. Counted pieces "+ex.gates.counted+" of "+NEED+".");},
 excludedText:function(row){
   return T("سجّلت القطعة لكنها مستبعدة من الاستخراج: قطعة "+row.V+" cm³ محسوبة في جدولك من قبل وتكرارها لا يضيف نقطة جديدة للخط. المطلوب: قطعة أخرى مختلفة الحجم.",
     "You recorded the piece but it is excluded from the extraction: the "+row.V+" cm3 piece is already counted in your table and repeating it adds no new point to the line. Required: another different-sized piece.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:T("القطعة","Piece"),
     options:VOLS.map(function(V){return{label:V+" cm³",
       sub:V===st.V?T("في يدك الآن","In your hand now")
         :(sm.rows.some(function(r){return r.counted&&r.V===V;})
           ?T("لها صف محسوب","Has a counted row"):T("بلا صف بعد","No row yet")),
       on:V===st.V};}),
     pick:function(i){pick(b,VOLS[i],api);}},
    {title:T("المادة قيد القياس","Material in use"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("قطع محسوبة ","Counted pieces ")+ex.gates.counted+"/"+NEED,
       T("الميزان لأقرب 0.1 g والمخبار لأقرب 0.5 cm³","Balance to 0.1 g, cylinder to 0.5 cm³")]}
   ];},
 tap:function(b,sm,st,p,api){
   if(p.x>=56&&p.x<=386&&p.y>=56&&p.y<=130){
     var i=Math.min(5,Math.max(0,Math.floor((p.x-64)/53.6)));
     pick(b,VOLS[i],api);return;}
   if(p.x>=70&&p.x<=300&&p.y>=220&&p.y<=400){
     if(!b.weighed){b.weighed=true;api.paintAll();api.snd("tap");
       api.hint(T("وضعت القطعة على الميزان فقرأ "+massDisp(sm,st.V).toFixed(1)+" g. المس المخبار لغمرها وقراءة حجمها.",
         "You placed the piece on the balance and it reads "+massDisp(sm,st.V).toFixed(1)+" g. Tap the cylinder to immerse it and read its volume."));}
     return;}
   if(p.x>=450&&p.x<=620&&p.y>=110&&p.y<=440){
     if(!b.weighed){api.hint(T("زن القطعة على الميزان أولًا وهي جافة، ثم اغمرها في المخبار.",
       "Weigh the piece on the balance first while it is dry, then immerse it in the cylinder."));api.snd("reject");return;}
     if(!b.immersed){b.immersed=true;api.paintAll();api.snd("tap");
       api.hint(T("غمرت القطعة فارتفع مستوى الماء وقرأت حجمها "+volDisp(sm,st.V).toFixed(1)+" cm³. سجّل الصف.",
         "You immersed the piece, the water level rose and you read its volume "+volDisp(sm,st.V).toFixed(1)+" cm3. Record the row."));}
     return;}
 },
 keys:function(b,sm,st,e,api){
   var i=VOLS.indexOf(st.V);
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){pick(b,VOLS[Math.min(5,i+1)],api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){pick(b,VOLS[Math.max(0,i-1)],api);return true;}
   if(e.key==="Enter"||e.key===" "){
     if(!b.weighed)b.weighed=true;else if(!b.immersed)b.immersed=true;
     api.paintAll();api.snd("tap");return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.V-b.V;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.V,r.mass,r.vol];});},
 reportCols:{V:["القطعة (cm³)","Piece (cm³)"],
   mass:["الكتلة m (g)","Mass m (g)"],
   vol:["الحجم V (cm³)","Volume V (cm³)"]},
 meta:function(sm,ex){return{material:sm.key,pieces:ex.gates.counted,
   rhoExt:+ex.rho.toFixed(2)};}
};
window.ORB_FM_ENGINE(spec);
})();
