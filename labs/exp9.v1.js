/* =====================================================================
   ORBITA module: Experiment 9 (pressure in liquids, Fluids
   conversion to the optics standard). Aim audit (2026-12-12): the
   shipped bench read a mercury manometer at depths in a named
   liquid; the redesign authorised for this batch makes the liquid
   unknown (oil 800, water 1000, brine 1150 kg/m3, honest values)
   with eleven depth stations 0.10 to 0.60 m, the probe dragged by
   hand down the tank and the manometer mercury difference read to
   1 mm (mercury density 13600 kg/m3 stated), so plotting pressure
   P against depth h for at least seven depths spanning at least
   0.35 m gives a line through the origin whose slope is rho g.
   Seeded scatter amplitude 0.5 mm at the manometer granularity.
   Gates: a repeated depth is excluded by name; depths crowded
   into a narrow span keep the extraction locked by name.
   Registration via ORB_FM_ENGINE; apparatus ORB_FLUID_KIT;
   samples in the dock popover only, depth stations in the glass
   side menu, probe drag in the scene as the same hand control.
   No in-scene panels or permanent text.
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
var DEPTHS=[0.10,0.15,0.20,0.25,0.30,0.35,0.40,0.45,0.50,0.55,0.60];
var NEED=7,SPAN=0.35,G=9.81,RHOHG=13600;
var SAMPLES=[
 {key:"a",rho:800,col:"#c98a2d",nameAr:"السائل المجهول أ",nameEn:"Unknown liquid A"},
 {key:"b",rho:1000,col:"#4a90c2",nameAr:"السائل المجهول ب",nameEn:"Unknown liquid B"},
 {key:"c",rho:1150,col:"#7fc4a8",nameAr:"السائل المجهول ج",nameEn:"Unknown liquid C"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function dhDisp(sm,h){
  var dh=sm.rho*h/RHOHG*1000;
  return Math.round(dh+sc("9|"+sm.key+"|"+h,0.5));}
function state(b,sm){
  var h=b.h==null?0.30:b.h,dh=dhDisp(sm,h);
  return{h:h,dh:dh,P:RHOHG*G*(dh/1000)};}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.h,y:r.P/1000,h:r.h};})
    .sort(function(a,b){return a.x-b.x;});
  var span=pts.length?pts[pts.length-1].x-pts[0].x:0;
  var gates={counted:counted.length,need:NEED,span:span,
    repeat:excluded.some(function(r){return r.cause==="repeat";})};
  if(counted.length<NEED||span<SPAN)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  pts.forEach(function(p){sxy+=p.x*p.y;sxx+=p.x*p.x;});
  var slope=sxy/sxx,rho=slope*1000/G;
  var err=Math.abs(rho-sm.rho)/sm.rho*100;
  var xrows=pts.map(function(p){
    return["نقطة عمق "+p.h.toFixed(2)+" m: ضغطها من فرق زئبقك",
      "Depth "+p.h.toFixed(2)+" m point: its pressure from your mercury difference",
      "P = ρHg·g·Δh = "+p.y.toFixed(2)+" kPa at h = "+p.x.toFixed(2)+" m"];});
  xrows.push(["ميل خط P ضد h من نقطة الأصل، وهو ρg",
    "The slope of the P against h line through the origin, which is rho g",
    "slope = Σ(h·P)/Σh² = "+slope.toFixed(2)+" kPa/m"]);
  xrows.push(["التعويض: كثافة السائل من الميل",
    "Substituting: the liquid density from the slope",
    "ρ = slope/g = "+rho.toFixed(0)+" kg/m³"]);
  xrows.push(["الكثافة المقبولة لهذا السائل ونسبة خطأ مستخرجك",
    "The accepted density of this liquid and your percentage error",
    "ρ true = "+sm.rho+" kg/m³ (error "+err.toFixed(2)+"%)"]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},slope:slope,rho:rho,err:err,xrows:xrows,
    result:{sym:"ρ",value:+rho.toFixed(0),unit:"kg/m³",
      accepted:sm.rho,errPct:err},
    explainAr:"أنزلت مجس الضغط بنفسك في الخزان إلى سبعة أعماق متباعدة على الأقل وقرأت فرق ارتفاعي الزئبق في المانومتر عند كل عمق في "+T(sm.nameAr,sm.nameEn)+". رسم الضغط P ضد العمق h أعطى خطًا من الأصل ميله "+slope.toFixed(2)+" kPa/m، فالكثافة المستخرجة ρ = "+rho.toFixed(0)+" kg/m³ ضد المقبولة "+sm.rho+" kg/m³ بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: ضغط السائل يزيد خطيًا مع العمق ومعدل زيادته يقيس كثافته مباشرة.",
    explainEn:"You lowered the pressure probe into the tank yourself to at least seven well-spread depths and read the mercury height difference in the manometer at each depth in the "+sm.nameEn.toLowerCase()+". Plotting pressure P against depth h gave a line through the origin of slope "+slope.toFixed(2)+" kPa/m, so the extracted density is rho = "+rho.toFixed(0)+" kg/m3 against the accepted "+sm.rho+" kg/m3, an error of "+err.toFixed(2)+" percent. The lesson: liquid pressure grows linearly with depth and its rate of growth measures the density directly."};}
function scene(b,sm,st){
  var s=FK.defs("f9")+FK.room("f9");
  var tankX=70,tankY=110,tankW=300,tankH=310,surfY=tankY+26;
  s+=FK.tank({p:"f9",x:tankX,y:tankY,w:tankW,h:tankH,waterY:surfY});
  s+='<rect x="'+(tankX+3)+'" y="'+surfY+'" width="'+(tankW-6)
    +'" height="'+(tankH-30)+'" fill="'+sm.col+'" opacity=".38"/>';
  DEPTHS.forEach(function(h,i){
    if(i%2)return;
    var y=surfY+h*430;
    s+='<line x1="'+(tankX+tankW-34)+'" y1="'+y+'" x2="'+(tankX+tankW-8)
      +'" y2="'+y+'" stroke="#d7dee6" stroke-width="1.4"/>'
     +'<text x="'+(tankX+tankW-40)+'" y="'+(y+3.5)+'" text-anchor="end" font-size="10" font-weight="700" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">'
     +h.toFixed(2)+'</text>';});
  var probeY=surfY+st.h*430;
  s+='<line x1="220" y1="60" x2="220" y2="'+probeY+'" stroke="#c7ced6" stroke-width="5"/>'
   +'<rect x="196" y="'+(probeY-16)+'" width="48" height="32" rx="9" fill="url(#f9-anod)" stroke="#0b0e11"/>'
   +'<circle cx="220" cy="'+probeY+'" r="7" fill="#2fd4a7"/>'
   +'<path d="M244 '+(probeY-8)+' Q330 '+(probeY-40)+' 470 150" fill="none" stroke="#39414a" stroke-width="5"/>';
  s+=FK.plate({p:"f9",x:220,y:tankY+tankH+24,w:260,
    label:T("خزان السائل · العمق m","LIQUID TANK · DEPTH m")});
  s+=FK.manometer({p:"f9",x:460,y:110,w:140,h:300,
    diffPx:st.dh*3.6,
    label:T("المانومتر الزئبقي","MERCURY MANOMETER")});
  /* dh scale beside the right arm: the arm level falls 1.8 px per
     mm of dh from the zero line at y=275; ticks every 2 mm,
     labelled every 10 mm, read against the dashed arm line.
     The deepest brine row reads 51 mm, inside the 54 mm scale
     and inside the manometer tube at both arms. */
  s+='<g><line x1="612" y1="176" x2="612" y2="385" stroke="#8a97a3" stroke-width="1.4"/>';
  for(var dh9=0;dh9<=54;dh9+=2){
    var y9=275-dh9*1.8,big9=dh9%10===0;
    s+='<line x1="612" y1="'+y9+'" x2="'+(big9?630:622)+'" y2="'+y9
      +'" stroke="#d7dee6" stroke-width="'+(big9?1.6:1)+'"/>'
      +(big9?'<text x="634" y="'+(y9+3.5)+'" font-size="10" font-weight="700" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">'+dh9+'</text>':"");}
  s+='</g>'+FK.plate({p:"f9",x:612,y:138,w:104,label:"Δh (mm)"});
  s+=FK.counter({p:"f9",x:420,y:16,w:230,h:88,
    value:"-",label:T("اقرأ فرق الزئبق على التدريج","READ Δh ON THE SCALE"),
    sub:"mm"});
  return s;}
function pick(b,h,api){
  b.h=h;api.paintAll();api.snd("tap");
  api.hint(T("أنزلت المجس إلى عمق "+h.toFixed(2)+" m. اقرأ فرق ارتفاعي الزئبق في المانومتر ثم سجّل الصف.",
    "You lowered the probe to depth "+h.toFixed(2)+" m. Read the mercury height difference in the manometer, then record the row."));}
var spec={
 n:9,samples:SAMPLES,
 initBench:function(b){b.h=0.30;},
 sceneAria:function(){return T("مساحة عمل ضغط السوائل: اسحب مجس الضغط بيدك على الخزان أو اختر العمق من القائمة الجانبية، واقرأ فرق ارتفاعي الزئبق في المانومتر، وسجّل الصف، وبدّل السائل المجهول من قائمة العينات في الدوك",
   "The liquid pressure workspace: drag the pressure probe by hand on the tank or choose the depth from the side menu, read the mercury height difference in the manometer, record the row, and switch the unknown liquid from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","العمق h (m)","فرق الزئبق Δh (mm)","الضغط P (kPa)","الحالة",""],
 colsEn:["Run","Depth h (m)","Mercury difference Δh (mm)","Pressure P (kPa)","Status",""],
 tableIntro:function(sm){return T("، وفرق زئبق كل عمق من قراءتك أنت، والرسم P ضد h وميله ρg. المطلوب سبعة أعماق محسوبة على الأقل بمدى 0.35 m على الأقل.",
   ", each depth's mercury difference from your own reading, and the graph P against h whose slope is rho g. At least seven counted depths spanning at least 0.35 m are required.");},
 graphIntro:function(){return T(" : الضغط ضد العمق"," : pressure against depth");},
 graph:{prefix:"f9G",xAr:"العمق h (m)",xEn:"Depth h (m)",
   yAr:"الضغط P (kPa)",yEn:"Pressure P (kPa)",
   xMin:0,xMax:0.65,yMin:0,yMax:7.5,
   xFmt:function(v){return v.toFixed(2);},
   yFmt:function(v){return v.toFixed(1);}},
 rowCells:function(r,i){
   return[i+1,r.h.toFixed(2),r.dh,(r.P/1000).toFixed(2)];},
 causeText:function(c){
   if(c==="repeat")return T("عمق مكرر محسوب من قبل","repeated depth, already counted");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد سبعة أعماق محسوبة على الأقل بمدى 0.35 m على الأقل بين أضحلها وأعمقها: أعماقك المحسوبة الآن "+g.counted+" من "+NEED+" بمدى "+g.span.toFixed(2)+" m. أكمل القراءة عند أعماق متباعدة حتى يثبت ميل الخط.",
     "The extraction opens after at least seven counted depths spanning at least 0.35 m from shallowest to deepest: your counted depths now are "+g.counted+" of "+NEED+" spanning "+g.span.toFixed(2)+" m. Complete reading at well-spread depths so the line's slope is pinned down.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("أعماق محسوبة ","Counted depths ")+g.counted+"/"+NEED,g.counted>=NEED],
   [T("مدى الأعماق ","Depth span ")+g.span.toFixed(2)+"/"+SPAN.toFixed(2)+" m",g.span>=SPAN],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("أعماق محسوبة ","counted depths ")+ex.gates.counted+"/"+NEED;},
 recLabel:function(b,sm,st){return T("تسجيل عمق "+st.h.toFixed(2)+" m","Record depth "+st.h.toFixed(2)+" m");},
 readout:function(b,sm,st){
   return "h = "+st.h.toFixed(2)+" m";},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · أعماق محسوبة "," rows · counted depths ")
     +ex.gates.counted+"/"+NEED
     +T(" · مدى "," · span ")+ex.gates.span.toFixed(2)+" m.";
   var step,next;
   if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": سبعة أعماق محسوبة على الأقل بمدى كافٍ والاستخراج مفتوح.",
       ": at least seven counted depths with enough span and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو اقرأ عمقًا آخر لتقوية الميل.",
       "Open the graph and extraction panel and press the finish button, or read another depth to strengthen the slope.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": المجس عند عمق "+st.h.toFixed(2)+" m، اقرأ فرق الزئبق في المانومتر وسجّل.",
       ": the probe stands at depth "+st.h.toFixed(2)+" m; read the mercury difference in the manometer and record.");
     next=T("سجّل الصف، ثم اسحب المجس إلى عمق آخر متباعد وكرر القراءة.",
       "Record the row, then drag the probe to another well-spread depth and repeat the reading.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("اسحب مجس الضغط بيدك على الخزان إلى عمق، واقرأ فرق ارتفاعي الزئبق في المانومتر، ثم سجّل الصف.",
   "Drag the pressure probe by hand on the tank to a depth, read the mercury height difference in the manometer, then record the row.");},
 keypad:function(b,sm,st){
   return[{title:"Mercury difference Δh",unit:"mm",min:0,max:54,
     hint:T("اقرأ فرق ارتفاعي الزئبق في المانومتر لأقرب 1 mm واكتبه بنفسك؛ يتسجل كما كتبته والضغط يُشتق منه.","Read the mercury height difference in the manometer to the nearest 1 mm and type it yourself; recorded as typed, and the pressure is derived from it.")}];},
 record:function(b,sm,st,api,vals){
   var cause=sm.rows.some(function(r){return r.counted&&r.h===st.h;})?"repeat":null;
   var dhv=vals?vals[0]:st.dh;
   return{row:{h:st.h,dh:dhv,P:RHOHG*G*(dhv/1000),counted:!cause,cause:cause}};},
 countedText:function(row,ex){
   return T("سجّلت عمق "+row.h.toFixed(2)+" m: فرق الزئبق "+row.dh+" mm والضغط "+(row.P/1000).toFixed(2)+" kPa، وهو محسوب في الاستخراج. أعماق محسوبة "+ex.gates.counted+" من "+NEED+".",
     "You recorded depth "+row.h.toFixed(2)+" m: mercury difference "+row.dh+" mm and pressure "+(row.P/1000).toFixed(2)+" kPa, counted in the extraction. Counted depths "+ex.gates.counted+" of "+NEED+".");},
 excludedText:function(row){
   return T("سجّلت العمق لكنه مستبعد من الاستخراج: عمق "+row.h.toFixed(2)+" m محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: عمق آخر متباعد.",
     "You recorded the depth but it is excluded from the extraction: depth "+row.h.toFixed(2)+" m is already counted in your table and repeating it adds no new point to the line. Required: another well-spread depth.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:T("عمق المجس","Probe depth"),
     options:DEPTHS.map(function(h){return{label:h.toFixed(2)+" m",
       sub:h===st.h?T("المجس هنا الآن","Probe here now")
         :(sm.rows.some(function(x){return x.counted&&x.h===h;})
           ?T("له صف محسوب","Has a counted row"):T("بلا صف بعد","No row yet")),
       on:h===st.h};}),
     pick:function(i){pick(b,DEPTHS[i],api);}},
    {title:T("السائل قيد القياس","Liquid in use"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("أعماق محسوبة ","Counted depths ")+ex.gates.counted+"/"+NEED,
       T("المانومتر لأقرب 1 mm زئبق","Manometer to the nearest 1 mm Hg")]}
   ];},
 dragStart:function(b,sm,st,p){
   return p.x>=60&&p.x<=380&&p.y>=100&&p.y<=430;},
 dragMove:function(b,sm,st,p,api){
   var h=(p.y-136)/430;
   var best=DEPTHS[0];
   DEPTHS.forEach(function(d){
     if(Math.abs(d-h)<Math.abs(best-h))best=d;});
   if(best!==b.h){b.h=best;api.paintAll();api.snd("tick");}},
 tap:function(b,sm,st,p,api){
   if(p.x>=60&&p.x<=380&&p.y>=100&&p.y<=430){
     var h=(p.y-136)/430,best=DEPTHS[0];
     DEPTHS.forEach(function(d){
       if(Math.abs(d-h)<Math.abs(best-h))best=d;});
     pick(b,best,api);return;}
 },
 keys:function(b,sm,st,e,api){
   var i=DEPTHS.indexOf(st.h);
   if(e.key==="ArrowDown"||e.key==="ArrowRight"){pick(b,DEPTHS[Math.min(10,i+1)],api);return true;}
   if(e.key==="ArrowUp"||e.key==="ArrowLeft"){pick(b,DEPTHS[Math.max(0,i-1)],api);return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.h-b.h;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.h,r.dh,r.P];});},
 reportCols:{h:["العمق h (m)","Depth h (m)"],
   dh:["فرق الزئبق Δh (mm)","Mercury difference Δh (mm)"],
   P:["الضغط P (Pa)","Pressure P (Pa)"]},
 meta:function(sm,ex){return{liquid:sm.key,depths:ex.gates.counted,
   rhoExt:+ex.rho.toFixed(0)};}
};
window.ORB_FM_ENGINE(spec);
})();
