/* =====================================================================
   ORBITA module: Experiment 8 (viscosity by Stokes' falling ball,
   Fluids conversion to the optics standard). Aim audit
   (2026-12-12): the shipped bench timed four ball diameters in
   castor oil; the redesign authorised for this batch widens it to
   six steel balls (diameter 1.5 to 3.0 mm, steel density 7800
   kg/m3 stated) over three oils with honest constants (castor
   rho 961 eta 0.68 Pa s, glycerol 1260 and 1.41, silicone oil 970
   and 0.50, a standard 500 cSt grade; launch hardening
   2026-12-15 raised it from 0.35 so the largest ball stays
   at Reynolds number 0.39, inside the creeping-flow regime
   Stokes law requires, and its terminal speed 67.0 mm/s
   sits inside the 120 mm/s graph), photogates 0.40 m apart in a wide tube so the wall
   correction is neglected as stated, so plotting terminal speed
   v against r squared for at least six balls gives a line
   through the origin whose slope is 2g(rho_s-rho_o)/(9 eta).
   Photogate timer granularity 0.01 s, seeded scatter amplitude
   0.4 percent of the fall time. Gates: recording before dropping
   is refused by name; a repeated ball is excluded by name.
   Registration via ORB_FM_ENGINE; apparatus ORB_FLUID_KIT;
   samples in the dock popover only, ball stations in the glass
   side menu and the tray, release gate in the scene as the same
   hand control. No in-scene panels or permanent text.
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
var DIAMS=[1.5,1.8,2.1,2.4,2.7,3.0],NEED=6,G=9.81,RHOS=7800,DIST=0.40;
var SAMPLES=[
 {key:"a",rho:961,eta:0.68,col:"#c98a2d",
  nameAr:"زيت الخروع · الكثافة 961 kg/m³",nameEn:"Castor oil · density 961 kg/m³"},
 {key:"b",rho:1260,eta:1.41,col:"#7fc4a8",
  nameAr:"الجلسرين · الكثافة 1260 kg/m³",nameEn:"Glycerol · density 1260 kg/m³"},
 {key:"c",rho:970,eta:0.50,col:"#4a90c2",
  nameAr:"زيت السيليكون · الكثافة 970 kg/m³",nameEn:"Silicone oil · density 970 kg/m³"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function vTrue(sm,d){var r=d/2000;
  return 2*r*r*G*(RHOS-sm.rho)/(9*sm.eta);}
function tDisp(sm,d){
  var t=DIST/vTrue(sm,d);
  return Math.round((t+sc("8|"+sm.key+"|"+d,t*0.004))*100)/100;}
function state(b,sm){
  var d=b.d||3.0;
  var t=b.dropped?tDisp(sm,d):null;
  return{d:d,dropped:!!b.dropped,t:t,v:t?DIST/t:null};}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){
    var rm=r.d/2000;return{x:rm*rm*1e6,y:r.v*1000,d:r.d};})
    .sort(function(a,b){return a.x-b.x;});
  var gates={counted:counted.length,need:NEED,
    repeat:excluded.some(function(r){return r.cause==="repeat";})};
  if(counted.length<NEED)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  pts.forEach(function(p){sxy+=p.x*p.y;sxx+=p.x*p.x;});
  var slope=sxy/sxx;
  var eta=2*G*(RHOS-sm.rho)/(9000*slope);
  var err=Math.abs(eta-sm.eta)/sm.eta*100;
  var xrows=pts.map(function(p){
    return["نقطة كرة قطرها "+p.d.toFixed(1)+" mm: سرعتها الحدية من زمنك",
      "Ball diameter "+p.d.toFixed(1)+" mm point: its terminal speed from your time",
      "r² = "+p.x.toFixed(2)+" mm², v = "+p.y.toFixed(1)+" mm/s"];});
  xrows.push(["ميل خط v ضد r² من نقطة الأصل، وهو 2g(ρs−ρo)/(9η)",
    "The slope of the v against r squared line through the origin, which is 2g(rho_s-rho_o)/(9 eta)",
    "slope = Σ(r²·v)/Σ(r²)² = "+slope.toFixed(2)+" 1/(mm·s)"]);
  xrows.push(["التعويض: اللزوجة من الميل وكثافتي الفولاذ والزيت المعلنتين",
    "Substituting: the viscosity from the slope and the stated steel and oil densities",
    "η = 2g(ρs−ρo)/(9·slope) = "+eta.toFixed(3)+" Pa·s"]);
  xrows.push(["اللزوجة المقبولة لهذا الزيت ونسبة خطأ مستخرجك",
    "The accepted viscosity of this oil and your percentage error",
    "η true = "+sm.eta.toFixed(2)+" Pa·s (error "+err.toFixed(2)+"%)"]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},slope:slope,eta:eta,err:err,xrows:xrows,
    result:{sym:"η",value:+eta.toFixed(3),unit:"Pa·s",
      accepted:sm.eta,errPct:err},
    explainAr:"أسقطت الكرات الفولاذية بنفسك في الزيت وقرأت زمن عبور كل واحدة بين الحاجزين الضوئيين لست كرات مختلفة أنصاف الأقطار على الأقل في "+T(sm.nameAr,sm.nameEn)+". رسم السرعة الحدية v ضد r² أعطى خطًا من الأصل ميله "+slope.toFixed(2)+" لكل مليمتر ثانية، فاللزوجة المستخرجة η = "+eta.toFixed(3)+" Pa·s ضد المقبولة "+sm.eta.toFixed(2)+" Pa·s بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الكرة الأكبر تسقط أسرع بمربع نصف قطرها لأن وزنها يكبر بالحجم ودفع اللزوجة بنصف القطر فقط.",
    explainEn:"You dropped the steel balls into the oil yourself and read each crossing time between the photogates for at least six balls of different radii in the "+sm.nameEn.toLowerCase()+". Plotting terminal speed v against r squared gave a line through the origin of slope "+slope.toFixed(2)+" per millimetre-second, so the extracted viscosity is eta = "+eta.toFixed(3)+" Pa s against the accepted "+sm.eta.toFixed(2)+" Pa s, an error of "+err.toFixed(2)+" percent. The lesson: the bigger ball falls faster with radius squared because its weight grows with volume while viscous drag grows only with radius."};}
function scene(b,sm,st){
  var s=FK.defs("f8")+FK.room("f8");
  s+=FK.tray({p:"f8",x:36,y:52,w:300,items:DIAMS.map(function(d){
    return{label:d.toFixed(1),on:d===st.d,col:"#c7ced6"};})});
  s+=FK.plate({p:"f8",x:205,y:148,w:300,
    label:T("صينية الكرات الفولاذية · القطر mm","STEEL BALL TRAY · DIAMETER mm")});
  s+=FK.fallTube({p:"f8",x:352,y:96,w:124,h:330,
    ballY:st.dropped?340:null,ballR:6+st.d*2.2,
    gate1Y:190,gate2Y:400,liquidCol:sm.col,
    label:T("أنبوبة السقوط · الحاجزان 0.40 m","FALL TUBE · GATES 0.40 m")});
  s+='<text x="492" y="194" font-size="12" font-weight="700" fill="#f0b93e">A</text>'
   +'<text x="492" y="404" font-size="12" font-weight="700" fill="#f0b93e">B</text>';
  s+=FK.capturePad({p:"f8",x:70,y:250,w:190,h:64,
    label:T("بوابة الإطلاق","RELEASE GATE")});
  s+=FK.stopBox({p:"f8",x:500,y:120,w:190,h:104,
    valueText:st.t==null?"0.00":st.t.toFixed(2),unit:"s",
    label:T("زمن العبور بين الحاجزين","GATE CROSSING TIME")});
  s+=FK.counter({p:"f8",x:500,y:270,w:190,h:96,
    value:"—",
    label:T("السرعة الحدية v","TERMINAL SPEED v"),sub:"mm/s"});
  return s;}
function pick(b,d,api){
  b.d=d;b.dropped=false;api.paintAll();api.snd("tap");
  api.hint(T("أخذت كرة قطرها "+d.toFixed(1)+" mm. المس بوابة الإطلاق لإسقاطها في الزيت وقراءة زمن عبورها.",
    "You took the ball of diameter "+d.toFixed(1)+" mm. Tap the release gate to drop it into the oil and read its crossing time."));}
var spec={
 n:8,samples:SAMPLES,
 initBench:function(b){b.d=3.0;b.dropped=false;},
 onSwitch:function(b){b.dropped=false;},
 sceneAria:function(){return T("مساحة عمل اللزوجة: اختر الكرة الفولاذية من الصينية أو القائمة الجانبية، والمس بوابة الإطلاق لإسقاطها في الزيت وقراءة زمن عبورها بين الحاجزين الضوئيين، وسجّل الصف، وبدّل الزيت من قائمة العينات في الدوك",
   "The viscosity workspace: choose the steel ball from the tray or side menu, tap the release gate to drop it into the oil and read its crossing time between the photogates, record the row, and switch the oil from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","قطر الكرة d (mm)","r² (mm²)","الزمن t (s)","السرعة v (mm/s)","الحالة",""],
 colsEn:["Run","Ball diameter d (mm)","r² (mm²)","Time t (s)","Speed v (mm/s)","Status",""],
 tableIntro:function(sm){return T("، وزمن عبور كل كرة من إسقاطك وقراءتك أنت، والرسم v ضد r² وميله يحمل اللزوجة. المطلوب ست كرات محسوبة على الأقل.",
   ", each ball's crossing time from your own drop and reading, and the graph v against r squared whose slope carries the viscosity. At least six counted balls are required.");},
 graphIntro:function(){return T(" : السرعة الحدية ضد مربع نصف القطر"," : terminal speed against radius squared");},
 graph:{prefix:"f8G",xAr:"مربع نصف القطر r² (mm²)",xEn:"Radius squared r² (mm²)",
   yAr:"السرعة الحدية v (mm/s)",yEn:"Terminal speed v (mm/s)",
   xMin:0,xMax:2.5,yMin:0,yMax:120,
   xFmt:function(v){return v.toFixed(1);},
   yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){var rm=r.d/2;
   return[i+1,r.d.toFixed(1),(rm*rm).toFixed(2),r.t.toFixed(2),
     (r.v*1000).toFixed(1)];},
 causeText:function(c){
   if(c==="repeat")return T("كرة مكررة محسوبة من قبل","repeated ball, already counted");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ست كرات محسوبة على الأقل مختلفة أنصاف الأقطار: كراتك المحسوبة الآن "+g.counted+" من "+NEED+". أكمل الإسقاط والقراءة عند أنصاف أقطار متباعدة حتى يثبت ميل الخط.",
     "The extraction opens after at least six counted balls of different radii: your counted balls now are "+g.counted+" of "+NEED+". Complete dropping and reading at well-spread radii so the line's slope is pinned down.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("كرات محسوبة ","Counted balls ")+g.counted+"/"+NEED,g.counted>=NEED],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("كرات محسوبة ","counted balls ")+ex.gates.counted+"/"+NEED;},
 recLabel:function(b,sm,st){return T("تسجيل كرة "+st.d.toFixed(1)+" mm","Record the "+st.d.toFixed(1)+" mm ball");},
 readout:function(b,sm,st){
   return "d = "+st.d.toFixed(1)+" mm · "+(st.dropped?"dropped":"at the gate");},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · كرات محسوبة "," rows · counted balls ")
     +ex.gates.counted+"/"+NEED+".";
   var step,next;
   if(!st.dropped){
     step=T("الخطوة: ","Step: ")+id+T(": كرة قطرها "+st.d.toFixed(1)+" mm عند بوابة الإطلاق ولم تسقط بعد، والتسجيل مرفوض الآن.",
       ": the ball of diameter "+st.d.toFixed(1)+" mm stands at the release gate undropped, and recording is refused now.");
     next=T("المس بوابة الإطلاق لإسقاط الكرة في الزيت حتى تعبر الحاجزين الضوئيين.",
       "Tap the release gate to drop the ball into the oil until it crosses the photogates.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": ست كرات محسوبة على الأقل والاستخراج مفتوح.",
       ": at least six counted balls and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو أسقط كرة أخرى لتقوية الميل.",
       "Open the graph and extraction panel and press the finish button, or drop another ball to strengthen the slope.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": عبرت الكرة الحاجزين، اقرأ زمن العبور على المؤقت وسجّل.",
       ": the ball has crossed the gates; read the crossing time on the timer and record.");
     next=T("سجّل الصف، ثم خذ كرة أخرى مختلفة نصف القطر وكرر الإسقاط والقراءة.",
       "Record the row, then take another ball of different radius and repeat dropping and reading.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("اختر كرة فولاذية من الصينية، والمس بوابة الإطلاق لإسقاطها في الزيت وقراءة زمن عبورها بين الحاجزين، ثم سجّل الصف.",
   "Choose a steel ball from the tray, tap the release gate to drop it into the oil and read its crossing time between the gates, then record the row.");},
 keypad:function(b,sm,st){
   if(!st.dropped)return null;
   return[{title:"Crossing time t",unit:"s",min:0,max:120,
     hint:T("اقرأ زمن العبور على مؤقت الحاجزين لأقرب 0.01 s واكتبه بنفسك؛ يتسجل كما كتبته والسرعة تُشتق منه.","Read the crossing time on the gate timer to the nearest 0.01 s and type it yourself; recorded as typed, and the speed is derived from it.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.dropped)return{refuse:T("التسجيل مرفوض الآن: الكرة لم تسقط بعد فلا زمن عبور يُسجَّل. المس بوابة الإطلاق لإسقاطها في الزيت حتى تعبر الحاجزين أولًا.",
     "Recording refused now: the ball is not dropped yet, so there is no crossing time to record. Tap the release gate to drop it into the oil until it crosses the gates first.")};
   var cause=sm.rows.some(function(r){return r.counted&&r.d===st.d;})?"repeat":null;
   var tv=vals?vals[0]:st.t;
   return{row:{d:st.d,t:tv,v:tv>0?DIST/tv:0,counted:!cause,cause:cause}};},
 countedText:function(row,ex){
   return T("سجّلت كرة قطرها "+row.d.toFixed(1)+" mm: زمن عبورها "+row.t.toFixed(2)+" s وسرعتها "+(row.v*1000).toFixed(1)+" mm/s، وهي محسوبة في الاستخراج. كرات محسوبة "+ex.gates.counted+" من "+NEED+".",
     "You recorded the ball of diameter "+row.d.toFixed(1)+" mm: crossing time "+row.t.toFixed(2)+" s and speed "+(row.v*1000).toFixed(1)+" mm/s, counted in the extraction. Counted balls "+ex.gates.counted+" of "+NEED+".");},
 excludedText:function(row){
   return T("سجّلت الكرة لكنها مستبعدة من الاستخراج: كرة قطرها "+row.d.toFixed(1)+" mm محسوبة في جدولك من قبل وتكرارها لا يضيف نقطة جديدة للخط. المطلوب: كرة أخرى مختلفة نصف القطر.",
     "You recorded the ball but it is excluded from the extraction: the ball of diameter "+row.d.toFixed(1)+" mm is already counted in your table and repeating it adds no new point to the line. Required: another ball of different radius.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:T("الكرة الفولاذية","Steel ball"),
     options:DIAMS.map(function(d){return{label:d.toFixed(1)+" mm",
       sub:d===st.d?T("عند البوابة الآن","At the gate now")
         :(sm.rows.some(function(x){return x.counted&&x.d===d;})
           ?T("لها صف محسوب","Has a counted row"):T("بلا صف بعد","No row yet")),
       on:d===st.d};}),
     pick:function(i){pick(b,DIAMS[i],api);}},
    {title:T("الزيت قيد القياس","Oil in use"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("كرات محسوبة ","Counted balls ")+ex.gates.counted+"/"+NEED,
       T("الحاجزان على 0.40 m والمؤقت لأقرب 0.01 s","Gates 0.40 m apart, timer to 0.01 s")]}
   ];},
 tap:function(b,sm,st,p,api){
   if(p.x>=40&&p.x<=370&&p.y>=52&&p.y<=126){
     var i=Math.min(5,Math.max(0,Math.floor((p.x-48)/53.6)));
     pick(b,DIAMS[i],api);return;}
   if((p.x>=70&&p.x<=260&&p.y>=250&&p.y<=314)
     ||(p.x>=290&&p.x<=440&&p.y>=60&&p.y<=430)){
     if(!b.dropped){b.dropped=true;api.paintAll();api.snd("tap");
       api.hint(T("أسقطت الكرة فعبرت الحاجزين: اقرأ زمن العبور على المؤقت وسجّل الصف واكتب قراءتك.",
         "You dropped the ball and it crossed the gates: read the crossing time on the timer, record the row and type your reading."));}
     return;}
 },
 keys:function(b,sm,st,e,api){
   var i=DIAMS.indexOf(st.d);
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){pick(b,DIAMS[Math.min(5,i+1)],api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){pick(b,DIAMS[Math.max(0,i-1)],api);return true;}
   if(e.key==="Enter"||e.key===" "){
     if(!b.dropped)b.dropped=true;api.paintAll();api.snd("tap");return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.d-b.d;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.d,r.t,r.v];});},
 reportCols:{d:["قطر الكرة d (mm)","Ball diameter d (mm)"],
   t:["الزمن t (s)","Time t (s)"],
   v:["السرعة v (m/s)","Speed v (m/s)"]},
 meta:function(sm,ex){return{oil:sm.key,balls:ex.gates.counted,
   etaExt:+ex.eta.toFixed(3)};}
};
window.ORB_FM_ENGINE(spec);
})();
