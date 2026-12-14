/* =====================================================================
   ORBITA module: Experiment 67 (Young's modulus by flexure of a
   rod on two supports, Matter conversion to the optics standard).
   Aim audit (2026-12-12): the shipped bench already measured
   deflection against load with a dial gauge; the redesign
   authorised for this batch keeps that honest core, adds a
   caliper measurement of the section by the student's own hand
   before any load, and widens to six loads (0.5 to 3.0 kg) over
   three rods with handbook moduli (aluminium 70, brass 100,
   steel 200 GPa), span L = 0.80 m, section b = 25 mm d = 6 mm,
   so plotting centre deflection against load W for at least six
   loads gives a line through the origin whose slope is
   L cubed/(48 E I). Dial gauge granularity 0.01 mm, seeded
   scatter amplitude 0.005 mm; caliper reads b and d to 0.05 mm
   with seeded scatter. Gates: recording before measuring the
   section is refused by name; a repeated load is excluded by
   name. Registration via ORB_FM_ENGINE; apparatus
   ORB_MATTER_KIT; samples in the dock popover only, load stations
   in the glass side menu, caliper and hanger in the scene as the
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
var MK=window.ORB_MATTER_KIT;
var LOADS=[0.5,1.0,1.5,2.0,2.5,3.0],NEED=6,G=9.81,L=0.80;
var B=25,D=6;
var SAMPLES=[
 {key:"a",E:70,col:"#c7ced6",nameAr:"قضيب الألومنيوم",nameEn:"Aluminium rod"},
 {key:"b",E:100,col:"#c98a2d",nameAr:"قضيب النحاس الأصفر",nameEn:"Brass rod"},
 {key:"c",E:200,col:"#6e7883",nameAr:"قضيب الفولاذ",nameEn:"Steel rod"}];
function sc(key,amp){return (typeof orbScatter==="function")?orbScatter(key,amp):0;}
function Iof(bmm,dmm){return (bmm/1000)*Math.pow(dmm/1000,3)/12;}
function bDisp(sm){return Math.round((B+sc("67b|"+sm.key,0.025))*20)/20;}
function dDisp(sm){return Math.round((D+sc("67d|"+sm.key,0.025))*20)/20;}
function deflTrue(sm,m){
  return (m*G)*Math.pow(L,3)/(48*(sm.E*1e9)*Iof(B,D))*1000;}
function deflDisp(sm,m){
  return Math.round((deflTrue(sm,m)+sc("67|"+sm.key+"|"+m,0.005))*100)/100;}
function state(b,sm){
  var m=b.m||1.5;
  return{m:m,measured:!!b.measured,
    b:b.measured?bDisp(sm):null,d:b.measured?dDisp(sm):null,
    defl:deflDisp(sm,m),W:m*G};}
function extract(rows,sm,sec){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.W,y:r.defl,m:r.m};})
    .sort(function(a,b){return a.x-b.x;});
  var gates={counted:counted.length,need:NEED,
    repeat:excluded.some(function(r){return r.cause==="repeat";})};
  if(counted.length<NEED||!sec)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  pts.forEach(function(p){sxy+=p.x*p.y;sxx+=p.x*p.x;});
  var slope=sxy/sxx;
  var I=Iof(sec.b,sec.d);
  var E=Math.pow(L,3)/(48*I*(slope/1000))/1e9;
  var err=Math.abs(E-sm.E)/sm.E*100;
  var xrows=pts.map(function(p){
    return["نقطة كتلة "+p.m.toFixed(1)+" kg: انحراف المنتصف من قراءتك",
      "Mass "+p.m.toFixed(1)+" kg point: centre deflection from your reading",
      "W = "+p.x.toFixed(2)+" N, δ = "+p.y.toFixed(2)+" mm"];});
  xrows.push(["ميل خط δ ضد W من نقطة الأصل، وهو L³/(48EI)",
    "The slope of the delta against W line through the origin, which is L cubed/(48 E I)",
    "slope = Σ(W·δ)/ΣW² = "+slope.toFixed(3)+" mm/N, I = bd³/12 = "
    +(I*1e12).toFixed(0)+" mm⁴"]);
  xrows.push(["التعويض: معامل يونج من الميل ومقطعك المقاس بالقدمة",
    "Substituting: Young's modulus from the slope and your caliper-measured section",
    "E = L³/(48·I·slope) = "+E.toFixed(1)+" GPa"]);
  xrows.push(["معامل يونج المقبول لهذه المادة ونسبة خطأ مستخرجك",
    "The accepted Young's modulus of this material and your percentage error",
    "E true = "+sm.E+" GPa (error "+err.toFixed(2)+"%)"]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},slope:slope,E:E,err:err,xrows:xrows,
    result:{sym:"E",value:+E.toFixed(1),unit:"GPa",
      accepted:sm.E,errPct:err},
    explainAr:"قست مقطع القضيب بنفسك بالقدمة وعلّقت كتلًا متزايدة في منتصفه وقرأت انحراف المنتصف بمؤشر القياس لستة أحمال متباعدة على الأقل على "+T(sm.nameAr,sm.nameEn)+". رسم δ ضد W أعطى خطًا من الأصل ميله "+slope.toFixed(3)+" mm/N، فمعامل يونج المستخرج E = "+E.toFixed(1)+" GPa ضد المقبول "+sm.E+" GPa بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: سمك القضيب في اتجاه الانحناء أقوى أثرًا بكثير من عرضه لأن عزم قصور المقطع يتناسب مع مكعب السمك.",
    explainEn:"You measured the rod section yourself with the caliper, hung growing masses at its centre and read the centre deflection on the dial gauge for at least six well-spread loads on the "+sm.nameEn.toLowerCase()+". Plotting delta against W gave a line through the origin of slope "+slope.toFixed(3)+" mm/N, so the extracted Young's modulus is E = "+E.toFixed(1)+" GPa against the accepted "+sm.E+" GPa, an error of "+err.toFixed(2)+" percent. The lesson: the rod's thickness in the bending direction matters far more than its width because the section's second moment goes with thickness cubed."};}
function scene(b,sm,st){
  var s=MK.defs("m67")+MK.room("m67");
  var sag=Math.min(26,st.defl*3.2);
  s+=MK.beam({p:"m67",x1:90,x2:630,y:210,sagPx:sag,col:sm.col,
    label:T(sm.nameAr+" · المسافة بين المسندين 0.80 m",
      sm.nameEn+" · span 0.80 m")});
  s+='<line x1="360" y1="'+(210+sag)+'" x2="360" y2="262" stroke="#c7ced6" stroke-width="4"/>';
  s+=MK.massStack({p:"m67",x:360,yTop:262,discs:Math.max(1,Math.round(st.m*2)),
    label:st.m.toFixed(1)+" kg"});
  s+=MK.dialGauge({p:"m67",cx:598,cy:344,r:52,
    frac:Math.min(1,st.defl/10),valueText:st.defl.toFixed(2),unit:"mm",
    label:T("مؤشر قياس الانحراف","DEFLECTION GAUGE")});
  s+='<line x1="600" y1="420" x2="600" y2="452" stroke="#39414a" stroke-width="6"/>';
  s+=MK.caliper({p:"m67",x:56,y:330,
    valueText:st.measured?("b "+st.b.toFixed(2)+" · d "+st.d.toFixed(2)):"—",
    label:T("القدمة · العرض والسمك mm","CALIPER · WIDTH AND THICKNESS mm")});
  s+=MK.counter({p:"m67",x:430,y:36,w:220,h:96,
    value:st.defl.toFixed(2),
    label:T("انحراف المنتصف δ","CENTRE DEFLECTION δ"),sub:"mm"});
  return s;}
function pick(b,m,api){
  b.m=m;api.paintAll();api.snd("tap");
  api.hint(T("علّقت كتلة "+m.toFixed(1)+" kg في منتصف القضيب. اقرأ انحراف المنتصف بمؤشر القياس ثم سجّل الصف.",
    "You hung a "+m.toFixed(1)+" kg mass at the rod's centre. Read the centre deflection on the dial gauge, then record the row."));}
var spec={
 n:67,samples:SAMPLES,
 initBench:function(b){b.m=1.5;b.measured=false;},
 onSwitch:function(b){b.measured=false;},
 sceneAria:function(){return T("مساحة عمل انحناء القضيب: المس القدمة لقياس عرض القضيب وسمكه، واختر الكتلة من القائمة الجانبية أو المس حامل الكتل لتعليقها في منتصف القضيب، واقرأ انحراف المنتصف بمؤشر القياس، وسجّل الصف، وبدّل القضيب من قائمة العينات في الدوك",
   "The rod flexure workspace: tap the caliper to measure the rod's width and thickness, choose the mass from the side menu or tap the mass hanger to hang it at the rod's centre, read the centre deflection on the dial gauge, record the row, and switch the rod from the dock sample popover");},
 state:state,scene:scene,
 extract:function(rows,sm){
   var sec=sm&&sm._sec?sm._sec:null;
   return extract(rows,sm,sec);},
 colsAr:["القياس","الكتلة m (kg)","الحمل W (N)","الانحراف δ (mm)","الحالة",""],
 colsEn:["Run","Mass m (kg)","Load W (N)","Deflection δ (mm)","Status",""],
 tableIntro:function(sm){return T("، وانحراف كل حمل من قراءتك أنت ومقطع القضيب من قدمتك، والرسم δ ضد W وميله يحمل معامل يونج. المطلوب ستة أحمال محسوبة على الأقل.",
   ", each load's deflection from your own reading and the rod section from your caliper, and the graph delta against W whose slope carries Young's modulus. At least six counted loads are required.");},
 graphIntro:function(){return T(" : الانحراف ضد الحمل"," : deflection against load");},
 graph:{prefix:"m67G",xAr:"الحمل W (N)",xEn:"Load W (N)",
   yAr:"الانحراف δ (mm)",yEn:"Deflection δ (mm)",
   xMin:0,xMax:32,yMin:0,yMax:12,
   xFmt:function(v){return v.toFixed(0);},
   yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){
   return[i+1,r.m.toFixed(1),r.W.toFixed(2),r.defl.toFixed(2)];},
 causeText:function(c){
   if(c==="repeat")return T("حمل مكرر محسوب من قبل","repeated load, already counted");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد قياس المقطع بالقدمة وستة أحمال محسوبة على الأقل متباعدة: أحمالك المحسوبة الآن "+g.counted+" من "+NEED+". أكمل التعليق والقراءة عند أحمال متباعدة حتى يثبت ميل الخط.",
     "The extraction opens after measuring the section with the caliper and at least six counted well-spread loads: your counted loads now are "+g.counted+" of "+NEED+". Complete hanging and reading at well-spread loads so the line's slope is pinned down.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("أحمال محسوبة ","Counted loads ")+g.counted+"/"+NEED,g.counted>=NEED],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("أحمال محسوبة ","counted loads ")+ex.gates.counted+"/"+NEED;},
 recLabel:function(b,sm,st){return T("تسجيل حمل "+st.m.toFixed(1)+" kg","Record the "+st.m.toFixed(1)+" kg load");},
 readout:function(b,sm,st){
   return "m = "+st.m.toFixed(1)+" kg · W = "+st.W.toFixed(2)+" N";},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · أحمال محسوبة "," rows · counted loads ")
     +ex.gates.counted+"/"+NEED+".";
   var step,next;
   if(!st.measured){
     step=T("الخطوة: ","Step: ")+id+T(": مقطع القضيب لم يقس بالقدمة بعد، والتسجيل مرفوض الآن.",
       ": the rod section is not measured with the caliper yet, and recording is refused now.");
     next=T("المس القدمة لقياس عرض القضيب وسمكه قبل أي حمل.",
       "Tap the caliper to measure the rod's width and thickness before any load.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": ستة أحمال محسوبة على الأقل والاستخراج مفتوح.",
       ": at least six counted loads and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو علّق حملًا آخر لتقوية الميل.",
       "Open the graph and extraction panel and press the finish button, or hang another load to strengthen the slope.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": كتلة "+st.m.toFixed(1)+" kg معلقة ، اقرأ انحراف المنتصف على مؤشر القياس وسجّل.",
       ": a "+st.m.toFixed(1)+" kg mass hangs ; read the centre deflection on the dial gauge and record.");
     next=T("سجّل الصف، ثم علّق كتلة أخرى متباعدة وكرر القراءة.",
       "Record the row, then hang another well-spread mass and repeat the reading.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;},
 hint0:function(){return T("المس القدمة لقياس عرض القضيب وسمكه، ثم علّق كتلًا متزايدة في منتصفه واقرأ الانحراف بمؤشر القياس وسجّل كل صف.",
   "Tap the caliper to measure the rod's width and thickness, then hang growing masses at its centre, read the deflection on the dial gauge and record each row.");},
 keypad:function(b,sm,st){
   if(!st.measured)return null;
   var f=[];
   if(!sm._sec){
     f.push({title:"Section width b",unit:"mm",min:0.1,max:100,
       hint:T("اكتب عرض المقطع كما قرأته على القدمة لأقرب 0.05 mm؛ يتسجل كما كتبته ويدخل عزم القصور.","Type the section width as you read it on the caliper to the nearest 0.05 mm; recorded as typed and enters the second moment.")});
     f.push({title:"Section thickness d",unit:"mm",min:0.1,max:100,
       hint:T("اكتب سمك المقطع كما قرأته على القدمة لأقرب 0.05 mm؛ يتسجل كما كتبته ويدخل عزم القصور.","Type the section thickness as you read it on the caliper to the nearest 0.05 mm; recorded as typed and enters the second moment.")});
   }
   f.push({title:"Deflection δ",unit:"mm",min:0,max:10,
     hint:T("اقرأ الانحراف على مؤشر القياس لأقرب 0.01 mm واكتبه بنفسك؛ يتسجل كما كتبته.","Read the deflection on the dial gauge to the nearest 0.01 mm and type it yourself; recorded as typed.")});
   return f;},
 record:function(b,sm,st,api,vals){
   if(!st.measured)return{refuse:T("التسجيل مرفوض الآن: مقطع القضيب لم يقس بالقدمة بعد فلا عزم قصور يُحسب. المس القدمة لقياس العرض والسمك أولًا.",
     "Recording refused now: the rod section is not measured with the caliper yet, so no second moment can be computed. Tap the caliper to measure width and thickness first.")};
   if(vals&&vals.length>1)sm._sec={b:vals[0],d:vals[1]};
   else if(!sm._sec)sm._sec={b:st.b,d:st.d};
   var cause=sm.rows.some(function(r){return r.counted&&r.m===st.m;})?"repeat":null;
   return{row:{m:st.m,W:st.W,defl:vals?vals[vals.length-1]:st.defl,counted:!cause,cause:cause}};},
 countedText:function(row,ex){
   return T("سجّلت حمل "+row.m.toFixed(1)+" kg: انحراف المنتصف "+row.defl.toFixed(2)+" mm، وهو محسوب في الاستخراج. أحمال محسوبة "+ex.gates.counted+" من "+NEED+".",
     "You recorded the "+row.m.toFixed(1)+" kg load: centre deflection "+row.defl.toFixed(2)+" mm, counted in the extraction. Counted loads "+ex.gates.counted+" of "+NEED+".");},
 excludedText:function(row){
   return T("سجّلت الحمل لكنه مستبعد من الاستخراج: حمل "+row.m.toFixed(1)+" kg محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: حمل آخر متباعد.",
     "You recorded the load but it is excluded from the extraction: the "+row.m.toFixed(1)+" kg load is already counted in your table and repeating it adds no new point to the line. Required: another well-spread load.");},
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm,sm._sec);
   return[
    {title:T("الكتلة المعلقة","Hanging mass"),
     options:LOADS.map(function(m){return{label:m.toFixed(1)+" kg",
       sub:m===st.m?T("معلقة الآن","Hanging now")
         :(sm.rows.some(function(x){return x.counted&&x.m===m;})
           ?T("لها صف محسوب","Has a counted row"):T("بلا صف بعد","No row yet")),
       on:m===st.m};}),
     pick:function(i){pick(b,LOADS[i],api);}},
    {title:T("القضيب قيد القياس","Rod in use"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("أحمال محسوبة ","Counted loads ")+ex.gates.counted+"/"+NEED,
       T("مؤشر القياس لأقرب 0.01 mm","Dial gauge to the nearest 0.01 mm")]}
   ];},
 tap:function(b,sm,st,p,api){
   if(p.x>=40&&p.x<=320&&p.y>=310&&p.y<=460){
     if(!b.measured){b.measured=true;api.paintAll();api.snd("tap");
       api.hint(T("قست المقطع بالقدمة: اقرأ العرض والسمك على تدريجها ودوّنهما، ستكتبهما عند أول تسجيل. علّق كتلة واقرأ الانحراف.",
        "You measured the section with the caliper: read and note the width and thickness on its scale; you will type them at the first recording. Hang a mass and read the deflection."));}
     return;}
   if(p.x>=290&&p.x<=430&&p.y>=200&&p.y<=420){
     var i=LOADS.indexOf(st.m);
     pick(b,LOADS[Math.min(5,i+1)],api);return;}
 },
 keys:function(b,sm,st,e,api){
   var i=LOADS.indexOf(st.m);
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){pick(b,LOADS[Math.min(5,i+1)],api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){pick(b,LOADS[Math.max(0,i-1)],api);return true;}
   if(e.key==="Enter"||e.key===" "){
     if(!b.measured)b.measured=true;api.paintAll();api.snd("tap");return true;}
   return false;},
 sortRows:function(rows){rows.sort(function(a,b){return a.m-b.m;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.m,r.W,r.defl];});},
 reportCols:{m:["الكتلة m (kg)","Mass m (kg)"],
   W:["الحمل W (N)","Load W (N)"],
   defl:["الانحراف δ (mm)","Deflection δ (mm)"]},
 meta:function(sm,ex){return{rod:sm.key,loads:ex.gates.counted,
   EExt:+ex.E.toFixed(1)};}
};
window.ORB_FM_ENGINE(spec);
})();
