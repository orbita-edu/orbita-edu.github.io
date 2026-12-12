/* =====================================================================
   ORBITA module: Experiment 7 (surface tension by capillary rise,
   Fluids conversion to the optics standard). Aim audit
   (2026-12-12): the shipped bench read the rise in five tubes of
   one liquid; the redesign authorised for this batch keeps that
   honest core and widens it to seven capillary radii (0.25 to
   1.10 mm) over three liquids with handbook constants stated on
   the bench (water rho 1000 kg/m3 gamma 0.0728 N/m, ethanol 789
   and 0.0223, glycerol 1260 and 0.0630, wetting glass so
   cos theta = 1), so plotting the rise h against 1/r for at
   least five tubes gives a line through the origin whose slope
   is 2 gamma/(rho g). Ruler granularity 0.5 mm, seeded scatter
   amplitude 0.25 mm at that granularity. Gates: recording before
   lowering the tube is refused by name; a repeated tube is
   excluded by name. Registration via ORB_FM_ENGINE; apparatus
   ORB_FLUID_KIT; samples in the dock popover only, tube stations
   in the glass side menu and the rack, dish in the scene as the
   same hand control. No in-scene panels or permanent text.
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
var RADII=[0.25,0.30,0.45,0.60,0.80,0.95,1.10],NEED=6,G=9.81;
var SAMPLES=[
 {key:"a",rho:1000,gamma:0.0728,col:"#4a90c2",
  nameAr:"الماء · الكثافة 1000 kg/m³",nameEn:"Water · density 1000 kg/m³"},
 {key:"b",rho:789,gamma:0.0223,col:"#7fc4a8",
  nameAr:"الإيثانول · الكثافة 789 kg/m³",nameEn:"Ethanol · density 789 kg/m³"},
 {key:"c",rho:1260,gamma:0.0630,col:"#c98a2d",
  nameAr:"الجلسرين · الكثافة 1260 kg/m³",nameEn:"Glycerol · density 1260 kg/m³"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function hTrue(sm,r){return 2*sm.gamma/(sm.rho*G*(r/1000))*1000;}
function hDisp(sm,r){
  return Math.round((hTrue(sm,r)+sc("7|"+sm.key+"|"+r,0.25))*2)/2;}
function state(b,sm){
  var r=b.r||0.45;
  return{r:r,lowered:!!b.lowered,h:b.lowered?hDisp(sm,r):null};}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:1/r.r,y:r.h,r:r.r};})
    .sort(function(a,b){return a.x-b.x;});
  var gates={counted:counted.length,need:NEED,
    repeat:excluded.some(function(r){return r.cause==="repeat";})};
  if(counted.length<NEED)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  pts.forEach(function(p){sxy+=p.x*p.y;sxx+=p.x*p.x;});
  var slope=sxy/sxx;
  var gamma=slope/1e6*sm.rho*G/2;
  var err=Math.abs(gamma-sm.gamma)/sm.gamma*100;
  var xrows=pts.map(function(p){
    return["نقطة أنبوبة نصف قطرها "+p.r.toFixed(2)+" mm: ارتفاع عمودها المقاس",
      "Tube radius "+p.r.toFixed(2)+" mm point: its measured column height",
      "1/r = "+p.x.toFixed(2)+" mm⁻¹, h = "+p.y.toFixed(1)+" mm"];});
  xrows.push(["ميل خط h ضد 1/r من نقطة الأصل، وهو 2γ/(ρg)",
    "The slope of the h against 1/r line through the origin, which is 2 gamma/(rho g)",
    "slope = Σ((1/r)·h)/Σ(1/r)² = "+slope.toFixed(2)+" mm²"]);
  xrows.push(["التعويض: التوتر السطحي من الميل وكثافة السائل المعلنة",
    "Substituting: the surface tension from the slope and the stated liquid density",
    "γ = slope × ρg/2 = "+gamma.toFixed(4)+" N/m"]);
  xrows.push(["التوتر السطحي المقبول لهذا السائل ونسبة خطأ مستخرجك",
    "The accepted surface tension of this liquid and your percentage error",
    "γ true = "+sm.gamma.toFixed(4)+" N/m (error "+err.toFixed(2)+"%)"]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},slope:slope,gamma:gamma,err:err,xrows:xrows,
    result:{sym:"γ",value:+gamma.toFixed(4),unit:"N/m",
      accepted:sm.gamma,errPct:err},
    explainAr:"أنزلت الأنابيب الشعرية بنفسك في السائل وقرأت ارتفاع عمود كل واحدة على المسطرة لست أنابيب مختلفة أنصاف الأقطار على الأقل من "+T(sm.nameAr,sm.nameEn)+". رسم h ضد 1/r أعطى خطًا من الأصل ميله "+slope.toFixed(2)+" mm²، فالتوتر السطحي المستخرج γ = "+gamma.toFixed(4)+" N/m ضد المقبول "+sm.gamma.toFixed(4)+" N/m بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الأنبوبة الأضيق ترفع العمود أعلى لأن شد التوتر السطحي يغلب وزن العمود كلما ضاق المقطع.",
    explainEn:"You lowered the capillary tubes into the liquid yourself and read each column height on the ruler for at least six tubes of different radii in the "+sm.nameEn.toLowerCase()+". Plotting h against 1/r gave a line through the origin of slope "+slope.toFixed(2)+" mm2, so the extracted surface tension is gamma = "+gamma.toFixed(4)+" N/m against the accepted "+sm.gamma.toFixed(4)+" N/m, an error of "+err.toFixed(2)+" percent. The lesson: the narrower tube raises the column higher because the surface-tension pull beats the column's weight as the section narrows."};}
function scene(b,sm,st){
  var s=FK.defs("f7")+FK.room("f7");
  s+=FK.tray({p:"f7",x:40,y:52,w:420,items:RADII.map(function(r){
    return{label:r.toFixed(2),on:r===st.r,col:"#9fc4d8"};})});
  s+=FK.plate({p:"f7",x:250,y:148,w:300,
    label:T("حامل الأنابيب الشعرية · نصف القطر mm","CAPILLARY RACK · RADIUS mm")});
  var risePx=st.h==null?0:Math.min(215,st.h*3.4);
  s+=FK.capillary({p:"f7",cx:330,yTop:150,yDish:330,risePx:risePx,
    liquidCol:sm.col,
    label:T("الأنبوبة في الطبق","TUBE IN THE DISH")});
  s+='<g><rect x="504" y="126" width="34" height="224" rx="3" fill="#e8e2d2" stroke="#8a7f63"/>';
  for(var mm=0;mm<=60;mm+=5){
    var ry=338-mm*3.4,big=mm%10===0;
    s+='<line x1="'+(big?506:514)+'" y1="'+ry+'" x2="536" y2="'+ry+'" stroke="#4a4232" stroke-width="'+(big?1.4:0.8)+'"/>'
     +(big?'<text x="521" y="'+(ry-4)+'" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4a4232" font-family="ui-monospace,Menlo,Consolas,monospace">'+mm+'</text>':"");}
  s+='</g>'+FK.plate({p:"f7",x:521,y:368,w:110,label:"h (mm)"});
  if(st.h!=null)
    s+='<line x1="374" y1="'+(338-risePx)+'" x2="520" y2="'+(338-risePx)
      +'" stroke="#f0b93e" stroke-width="1.6" stroke-dasharray="5 4"/>';
  s+=FK.counter({p:"f7",x:480,y:44,w:210,h:96,
    value:st.h==null?"—":st.h.toFixed(1),
    label:T("ارتفاع العمود h","COLUMN HEIGHT h"),sub:"mm"});
  return s;}
function pick(b,r,api){
  b.r=r;b.lowered=false;api.paintAll();api.snd("tap");
  api.hint(T("أخذت أنبوبة نصف قطرها "+r.toFixed(2)+" mm. المس الطبق لإنزالها في السائل وقراءة ارتفاع عمودها.",
    "You took the tube of radius "+r.toFixed(2)+" mm. Tap the dish to lower it into the liquid and read its column height."));}
var spec={
 n:7,samples:SAMPLES,
 initBench:function(b){b.r=0.45;b.lowered=false;},
 onSwitch:function(b){b.lowered=false;},
 sceneAria:function(){return T("مساحة عمل التوتر السطحي: اختر الأنبوبة الشعرية من الحامل أو القائمة الجانبية، والمس الطبق لإنزالها في السائل وقراءة ارتفاع عمودها على المسطرة، وسجّل الصف، وبدّل السائل من قائمة العينات في الدوك",
   "The surface tension workspace: choose the capillary tube from the rack or side menu, tap the dish to lower it into the liquid and read its column height on the ruler, record the row, and switch the liquid from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","نصف القطر r (mm)","1/r (mm⁻¹)","الارتفاع h (mm)","الحالة",""],
 colsEn:["Run","Radius r (mm)","1/r (mm⁻¹)","Height h (mm)","Status",""],
 tableIntro:function(sm){return T("، وارتفاع عمود كل أنبوبة من إنزالك وقراءتك أنت، والرسم h ضد 1/r وميله 2γ/(ρg). المطلوب ست أنابيب محسوبة على الأقل.",
   ", each tube's column height from your own lowering and reading, and the graph h against 1/r whose slope is 2 gamma/(rho g). At least six counted tubes are required.");},
 graphIntro:function(){return T(" : الارتفاع ضد مقلوب نصف القطر"," : height against reciprocal radius");},
 graph:{prefix:"f7G",xAr:"مقلوب نصف القطر 1/r (mm⁻¹)",xEn:"Reciprocal radius 1/r (mm⁻¹)",
   yAr:"الارتفاع h (mm)",yEn:"Height h (mm)",
   xMin:0,xMax:4.5,yMin:0,yMax:65,
   xFmt:function(v){return v.toFixed(1);},
   yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){
   return[i+1,r.r.toFixed(2),(1/r.r).toFixed(2),r.h.toFixed(1)];},
 causeText:function(c){
   if(c==="repeat")return T("أنبوبة مكررة محسوبة من قبل","repeated tube, already counted");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ست أنابيب محسوبة على الأقل مختلفة أنصاف الأقطار: أنابيبك المحسوبة الآن "+g.counted+" من "+NEED+". أكمل الإنزال والقراءة عند أنصاف أقطار متباعدة حتى يثبت ميل الخط.",
     "The extraction opens after at least six counted tubes of different radii: your counted tubes now are "+g.counted+" of "+NEED+". Complete lowering and reading at well-spread radii so the line's slope is pinned down.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("أنابيب محسوبة ","Counted tubes ")+g.counted+"/"+NEED,g.counted>=NEED],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("أنابيب محسوبة ","counted tubes ")+ex.gates.counted+"/"+NEED;},
 recLabel:function(b,sm,st){return T("تسجيل أنبوبة "+st.r.toFixed(2)+" mm","Record the "+st.r.toFixed(2)+" mm tube");},
 readout:function(b,sm,st){
   return "r = "+st.r.toFixed(2)+" mm · "+(st.lowered?"lowered":"not lowered");},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · أنابيب محسوبة "," rows · counted tubes ")
     +ex.gates.counted+"/"+NEED+".";
   var step,next;
   if(!st.lowered){
     step=T("الخطوة: ","Step: ")+id+T(": أنبوبة نصف قطرها "+st.r.toFixed(2)+" mm فوق الطبق ولم تنزل بعد، والتسجيل مرفوض الآن.",
       ": the tube of radius "+st.r.toFixed(2)+" mm stands over the dish unlowered, and recording is refused now.");
     next=T("المس الطبق لإنزال الأنبوبة في السائل حتى يستقر عمودها.",
       "Tap the dish to lower the tube into the liquid until its column settles.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": ست أنابيب محسوبة على الأقل والاستخراج مفتوح.",
       ": at least six counted tubes and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو أنزل أنبوبة أخرى لتقوية الميل.",
       "Open the graph and extraction panel and press the finish button, or lower another tube to strengthen the slope.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": عمود الأنبوبة مستقر، اقرأ ارتفاعه على المسطرة وسجّل.",
       ": the column has settled; read its height on the ruler and record.");
     next=T("سجّل الصف، ثم خذ أنبوبة أخرى مختلفة نصف القطر وكرر الإنزال والقراءة.",
       "Record the row, then take another tube of different radius and repeat lowering and reading.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("اختر أنبوبة شعرية من الحامل، والمس الطبق لإنزالها في السائل وقراءة ارتفاع عمودها، ثم سجّل الصف.",
   "Choose a capillary tube from the rack, tap the dish to lower it into the liquid and read its column height, then record the row.");},
 keypad:function(b,sm,st){
   if(!st.lowered)return null;
   return[{title:"Column height h",unit:"mm",min:0,max:60,
     hint:T("اقرأ ارتفاع العمود على المسطرة لأقرب 0.5 mm واكتبه بنفسك؛ يتسجل كما كتبته.","Read the column height on the ruler to the nearest 0.5 mm and type it yourself; recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.lowered)return{refuse:T("التسجيل مرفوض الآن: الأنبوبة لم تنزل في السائل بعد فلا عمود يُقرأ. المس الطبق لإنزالها حتى يستقر عمودها أولًا.",
     "Recording refused now: the tube is not lowered into the liquid yet, so there is no column to read. Tap the dish to lower it until its column settles first.")};
   var cause=sm.rows.some(function(r){return r.counted&&r.r===st.r;})?"repeat":null;
   return{row:{r:st.r,h:vals?vals[0]:st.h,counted:!cause,cause:cause}};},
 countedText:function(row,ex){
   return T("سجّلت أنبوبة نصف قطرها "+row.r.toFixed(2)+" mm: ارتفاع عمودها "+row.h.toFixed(1)+" mm، وهي محسوبة في الاستخراج. أنابيب محسوبة "+ex.gates.counted+" من "+NEED+".",
     "You recorded the tube of radius "+row.r.toFixed(2)+" mm: column height "+row.h.toFixed(1)+" mm, counted in the extraction. Counted tubes "+ex.gates.counted+" of "+NEED+".");},
 excludedText:function(row){
   return T("سجّلت الأنبوبة لكنها مستبعدة من الاستخراج: أنبوبة نصف قطرها "+row.r.toFixed(2)+" mm محسوبة في جدولك من قبل وتكرارها لا يضيف نقطة جديدة للخط. المطلوب: أنبوبة أخرى مختلفة نصف القطر.",
     "You recorded the tube but it is excluded from the extraction: the tube of radius "+row.r.toFixed(2)+" mm is already counted in your table and repeating it adds no new point to the line. Required: another tube of different radius.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:T("الأنبوبة الشعرية","Capillary tube"),
     options:RADII.map(function(r){return{label:r.toFixed(2)+" mm",
       sub:r===st.r?T("فوق الطبق الآن","Over the dish now")
         :(sm.rows.some(function(x){return x.counted&&x.r===r;})
           ?T("لها صف محسوب","Has a counted row"):T("بلا صف بعد","No row yet")),
       on:r===st.r};}),
     pick:function(i){pick(b,RADII[i],api);}},
    {title:T("السائل قيد القياس","Liquid in use"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("أنابيب محسوبة ","Counted tubes ")+ex.gates.counted+"/"+NEED,
       T("المسطرة لأقرب 0.5 mm","Ruler to the nearest 0.5 mm")]}
   ];},
 tap:function(b,sm,st,p,api){
   if(p.x>=40&&p.x<=460&&p.y>=52&&p.y<=126){
     var i=Math.min(6,Math.max(0,Math.floor((p.x-48)/57.7)));
     pick(b,RADII[i],api);return;}
   if(p.x>=200&&p.x<=460&&p.y>=140&&p.y<=420){
     if(!b.lowered){b.lowered=true;api.paintAll();api.snd("tap");
       api.hint(T("أنزلت الأنبوبة فصعد عمودها واستقر: اقرأ ارتفاعه على المسطرة وسجّل الصف واكتب قراءتك.",
         "You lowered the tube and its column rose and settled: read its height on the ruler, record the row and type your reading."));}
     return;}
 },
 keys:function(b,sm,st,e,api){
   var i=RADII.indexOf(st.r);
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){pick(b,RADII[Math.min(6,i+1)],api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){pick(b,RADII[Math.max(0,i-1)],api);return true;}
   if(e.key==="Enter"||e.key===" "){
     if(!b.lowered)b.lowered=true;api.paintAll();api.snd("tap");return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.r-b.r;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.r,r.h];});},
 reportCols:{r:["نصف القطر r (mm)","Radius r (mm)"],
   h:["الارتفاع h (mm)","Height h (mm)"]},
 meta:function(sm,ex){return{liquid:sm.key,tubes:ex.gates.counted,
   gammaExt:+ex.gamma.toFixed(4)};}
};
window.ORB_FM_ENGINE(spec);
})();
