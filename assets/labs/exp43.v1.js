/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 43 (binding energy,
   Nuclear specialty conversion). A mass spectrometer reads the
   atomic mass of nuclei from deuterium to uranium; B and B/A
   follow by substitution, the B/A against A curve peaks at
   iron-56, and B against A over the iron region is a line
   through the origin whose slope is the binding energy per
   nucleon there. Aim audit (2026-12-12): the shipped bench
   plotted B/A and asked for the peak with no slope; the
   redesign adds the iron-region slope extraction, makes the
   nucleus tray the sample axis, demands eight nuclei including
   light, heavy, iron-56 and three iron-region nuclei, and
   names the power-off refusal, the off-nominal magnet-current
   exclusion and the repeated-nucleus exclusion. Constants
   honest: real atomic masses, m(H atom) = 1.007825 u,
   m(n) = 1.008665 u, 1 u c^2 = 931.5 MeV; mass reading
   scatter 0.001 u seeded per session (200-seed audit, worst
   iron B/A error 0.7 percent).
   Registration via ORB_NUC_ENGINE; apparatus ORB_NUC_KIT;
   samples in the dock popover only, nucleus and magnet-current
   stations in the glass side menu, selector carriage and
   rocker in the scene as the same hand controls.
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
var NK=window.ORB_NUC_KIT;
var MH=1.007825,MN=1.008665,CONV=931.5;
/* sym, Z, A, atomic mass u (real values) */
var NUCLEI={
 "2H":[1,2,2.014102],"4He":[2,4,4.002603],"6Li":[3,6,6.015122],
 "12C":[6,12,12.000000],"16O":[8,16,15.994915],"28Si":[14,28,27.976927],
 "40Ca":[20,40,39.962591],"52Cr":[24,52,51.940508],"54Fe":[26,54,53.939610],
 "56Fe":[26,56,55.934937],"57Fe":[26,57,56.935394],"58Fe":[26,58,57.933276],
 "58Ni":[28,58,57.935343],"60Ni":[28,60,59.930786],"120Sn":[50,120,119.902199],
 "197Au":[79,197,196.966569],"238U":[92,238,238.050788]};
var TRAYS=[
 {key:"a",nameAr:"صينية أنوية أ",nameEn:"Nucleus tray A",
  list:["2H","4He","12C","16O","40Ca","54Fe","56Fe","58Ni","120Sn","238U"]},
 {key:"b",nameAr:"صينية أنوية ب",nameEn:"Nucleus tray B",
  list:["4He","6Li","16O","28Si","52Cr","56Fe","57Fe","60Ni","197Au","238U"]},
 {key:"c",nameAr:"صينية أنوية ج",nameEn:"Nucleus tray C",
  list:["2H","12C","28Si","40Ca","54Fe","56Fe","58Fe","58Ni","120Sn","197Au"]}];
function binding(sym,mass){
  var d=NUCLEI[sym],Z=d[0],A=d[1],N=A-Z;
  var B=(Z*MH+N*MN-mass)*CONV;
  return{B:B,BA:B/A,Z:Z,A:A,N:N};
}
function massRead(sm,sym,offNominal){
  var m=NUCLEI[sym][2]+0.001*window.orbGauss("43|"+sm.key+"|"+sym);
  if(offNominal)m+=0.004;
  return Math.round(m*10000)/10000;
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.A,y:r.BA};})
    .sort(function(a,b){return a.x-b.x;});
  var distinct=new Set(counted.map(function(r){return r.sym;})).size;
  var iron=counted.filter(function(r){return r.A>=52&&r.A<=60;});
  var gates={distinct:distinct,
    hasLight:counted.some(function(r){return r.A<=16;}),
    hasHeavy:counted.some(function(r){return r.A>=120;}),
    hasFe:counted.some(function(r){return r.sym==="56Fe";}),
    ironN:iron.length};
  if(distinct<8||!gates.hasLight||!gates.hasHeavy||!gates.hasFe||iron.length<3)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var peak=counted.slice().sort(function(a,b){return b.BA-a.BA;})[0];
  var sxx=0,sxy=0;
  iron.forEach(function(r){sxx+=r.A*r.A;sxy+=r.A*r.B;});
  var slope=sxy/sxx;
  var fe=counted.filter(function(r){return r.sym==="56Fe";})[0];
  var err=Math.abs(fe.BA-8.790)/8.790*100;
  var fitPts=iron.map(function(r){return{x:r.A,y:r.B};});
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    mark:{x:peak.A,y:peak.BA},peak:peak,slope:slope,feBA:fe.BA,
    xrows:[
     ["ذروة منحنى B/A ضد A من نقاطك","The peak of your B/A against A curve",
      "peak = "+peak.sym+", B/A = "+peak.BA.toFixed(3)+" MeV"],
     ["ميل B ضد A في منطقة الحديد من الأصل","The slope of B against A in the iron region, through the origin",
      "slope = "+slope.toFixed(3)+" MeV/nucleon"],
     ["طاقة ربط الحديد-56 لكل نوية من كتلتك المقروءة","Iron-56 binding energy per nucleon from your read mass",
      "B/A (56Fe) = "+fe.BA.toFixed(3)+" MeV"],
     ["القيمة المقبولة ونسبة خطأ مستخرجك","The accepted value and your percentage error",
      "B/A true = 8.790 MeV (error "+err.toFixed(2)+"%)"]],
    result:{sym:"B/A",value:+fe.BA.toFixed(3),unit:"MeV",
      accepted:8.790,errPct:err},
    explainAr:"قست كتل أنوية "+sm.nameAr+" بالمطياف وحسبت B وB/A لكل نواة بالتعويض، فرسمت B/A ضد A فصعد المنحنى إلى ذروته عند "+peak.sym+" بقيمة "+peak.BA.toFixed(3)+" MeV لكل نوية ثم هبط نحو الأنوية الثقيلة، وميل B ضد A في منطقة الحديد "+slope.toFixed(3)+" MeV لكل نوية. طاقة ربط الحديد-56 لكل نوية من كتلتك "+fe.BA.toFixed(3)+" MeV ضد المقبولة 8.790 بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الحديد قمة الربط، فالاندماج يصعد إليه من الخفيف والانشطار يهبط إليه من الثقيل.",
    explainEn:"You measured the masses of "+sm.nameEn.toLowerCase()+" nuclei with the spectrometer and computed B and B/A for each by substitution, plotted B/A against A and the curve climbed to its peak at "+peak.sym+" with "+peak.BA.toFixed(3)+" MeV per nucleon then fell toward the heavy nuclei, the slope of B against A in the iron region being "+slope.toFixed(3)+" MeV per nucleon. Iron-56 binding energy per nucleon from your mass is "+fe.BA.toFixed(3)+" MeV against the accepted 8.790, an error of "+err.toFixed(2)+" percent. The lesson: iron is the summit of binding, so fusion climbs to it from the light side and fission descends to it from the heavy side."};
}
function state(b,sm){
  var ix=b.nix==null?0:b.nix;
  var sym=sm.list[ix];
  var off=b.current!==1;
  var mass=b.power?massRead(sm,sym,off):0;
  var bd=binding(sym,mass||NUCLEI[sym][2]);
  var countedSyms=sm.rows.filter(function(r){return r.counted;})
    .map(function(r){return r.sym;});
  var next=sm.list.filter(function(s){return countedSyms.indexOf(s)<0;})[0];
  return{nix:ix,sym:sym,power:!!b.power,offNominal:off,
    current:[0.9,1.0,1.1][b.current==null?1:b.current],
    mass:mass,B:bd.B,BA:bd.BA,A:bd.A,Z:bd.Z,next:next};
}
function scene(b,sm,st){
  var s=NK.room("n43");
  s+=NK.cable({x1:150,y1:120,x2:280,y2:150,sag:26});
  s+=NK.psu({p:"n43",x:24,y:44,w:150,h:86,on:st.power,
    label:T("مطياف الكتلة","MASS SPECTROMETER")});
  s+=NK.counter({p:"n43",x:540,y:44,w:156,h:104,
    value:st.power?st.mass.toFixed(4):"0.0000",
    label:T("الكتلة الذرية","ATOMIC MASS"),
    sub:st.sym+" · u"});
  s+=NK.massSpec({p:"n43",x:210,y:150,w:300,h:210,label:""});
  s+=NK.plate({p:"n43",x:270,y:122,w:180,text:T("قطاع الانحراف المغناطيسي","MAGNETIC SECTOR")});
  /* ion beam arc */
  if(st.power)
    s+='<path d="M236 360 L236 210 A124 124 0 0 1 484 360" fill="none" stroke="#5ef2c0" stroke-width="3" opacity="0.85"/>'
      +'<circle cx="236" cy="360" r="7" fill="#ffe9a8"/>'
      +'<circle cx="484" cy="360" r="7" fill="#5ef2c0"/>';
  s+=NK.plate({p:"n43",x:224,y:366,w:140,text:T("مصدر الأيونات","ION SOURCE")});
  s+=NK.plate({p:"n43",x:420,y:366,w:140,text:T("الكاشف","DETECTOR")});
  /* nucleus selector carriage */
  var items=sm.list.map(function(sym){
    return{label:sym,on:sym===st.sym,
      col:sym==="56Fe"?"#e0a06a":"#7fb6cc"};});
  s+=NK.sampleTray({p:"n43",x:60,y:404,items:items.slice(0,5)});
  s+=NK.plate({p:"n43",x:44,y:378,w:150,
    text:T("اسحب العربة إلى النواة","DRAG TO THE NUCLEUS")});
  s+=NK.knob({p:"n43",cx:640,cy:300,r:26,
    angle:-60+(b.current==null?1:b.current)*60,
    label:T("تيار المغناطيس","MAGNET CURRENT"),labelW:140});
  s+=NK.warning({x:664,y:420,r:22});
  return s;
}
var spec={
 n:43,samples:TRAYS,
 initBench:function(b){b.nix=0;b.power=false;b.current=1;},
 sceneAria:function(){return T("مساحة عمل طاقة الربط: شغّل مطياف الكتلة بمفتاحه، واسحب عربة الاختيار إلى النواة، واقرأ كتلتها الذرية وسجّل، واضبط تيار المغناطيس عند قيمته الاسمية، وبدّل الصواني من قائمة العينات في الدوك",
   "The binding-energy workspace: switch the mass spectrometer on with its rocker, drag the selector carriage to the nucleus, read its atomic mass and record, keep the magnet current at its nominal value, and switch trays from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","النواة","Z","A","الكتلة الذرية M (u)","B (MeV)","B/A (MeV)","الحالة",""],
 colsEn:["Run","Nucleus","Z","A","Atomic mass M (u)","B (MeV)","B/A (MeV)","Status",""],
 tableIntro:function(){return T("، وB من [Z·mp + N·mn − M]c² بثوابت معلنة، والرسم B/A ضد A وذروته عند الحديد. المطلوب ثماني أنوية محسوبة بينها خفيفة وثقيلة والحديد-56 وثلاث من منطقة الحديد.",
   ", B from [Z mp + N mn - M] c squared with stated constants, and the graph B/A against A peaking at iron. Eight counted nuclei including light, heavy, iron-56 and three iron-region nuclei are required.");},
 graphIntro:function(){return T(" : طاقة الربط لكل نوية ضد العدد الكتلي"," : binding energy per nucleon against mass number");},
 graph:{prefix:"n43G",xAr:"العدد الكتلي A",xEn:"Mass number A",
   yAr:"B/A (MeV لكل نوية)",yEn:"B/A (MeV per nucleon)",
   xMin:0,xMax:250,yMin:0,yMax:9.5,
   xFmt:function(v){return v.toFixed(0);},yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r){return["",r.sym,r.Z,r.A,r.mass.toFixed(4),
   r.B.toFixed(1),r.BA.toFixed(3)];},
 causeText:function(c){
   if(c==="repeat")return T("نواة مكررة محسوبة من قبل","repeated nucleus, already counted");
   if(c==="current")return T("تيار مغناطيس منحرف عن الاسمي","magnet current off nominal");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ثماني أنوية محسوبة بينها خفيفة وثقيلة والحديد-56 وثلاث من منطقة الحديد: أنويتك المحسوبة "+g.distinct+" ومنطقة الحديد "+g.ironN+" من 3"+(g.hasFe?" والحديد-56 محسوب":" والحديد-56 لم يُحسب بعد")+". أكمل القياس عند أنوية متباعدة.",
     "The extraction opens after eight counted nuclei including light, heavy, iron-56 and three iron-region nuclei: your counted nuclei are "+g.distinct+", iron region "+g.ironN+" of 3"+(g.hasFe?", iron-56 counted":", iron-56 not counted yet")+". Complete the measurement at well-spread nuclei.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("أنوية محسوبة ","Counted nuclei ")+g.distinct+"/8",g.distinct>=8],
   [T("خفيفة وثقيلة والحديد-56","Light, heavy and iron-56"),
     g.hasLight&&g.hasHeavy&&g.hasFe],
   [T("منطقة الحديد ","Iron region ")+g.ironN+"/3",g.ironN>=3],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("أنوية محسوبة ","counted nuclei ")+ex.gates.distinct+"/8";},
 recLabel:function(b,sm,st){
   return T("تسجيل كتلة "+st.sym,"Record the mass of "+st.sym);},
 readout:function(b,sm,st){
   return st.sym+" · "+(st.power?"spectrometer on":"spectrometer off");},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · أنوية محسوبة "," rows · counted nuclei ")
     +ex.gates.distinct+"/8"
     +T(" · منطقة الحديد "," · iron region ")+ex.gates.ironN+"/3.";
   var step,next;
   if(!st.power){
     step=T("الخطوة: ","Step: ")+id+T(": المطياف مطفأ فلا قراءة كتلة، والتسجيل مرفوض الآن.",
       ": the spectrometer is off, so there is no mass reading and recording is refused now.");
     next=T("شغّل المطياف بمفتاحه أو من القائمة الجانبية، ثم اسحب العربة وسجّل.",
       "Switch the spectrometer on with its rocker or from the side menu, then drag the carriage and record.");
   }else if(st.offNominal){
     step=T("الخطوة: ","Step: ")+id+T(": تيار المغناطيس منحرف عن قيمته الاسمية فالكتلة المقروءة مزاحة، وأي صف الآن مستبعد وسببه مسمّى.",
       ": the magnet current is off its nominal value, so the read mass is shifted and any row now is excluded with its cause named.");
     next=T("أعد تيار المغناطيس إلى الاسمي بمقبضه أو من القائمة الجانبية، ثم اقرأ وسجّل.",
       "Return the magnet current to nominal with its knob or from the side menu, then read and record.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": ثماني أنوية محسوبة والاستخراج مفتوح.",
       ": eight counted nuclei and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس نواة أخرى لتقوية المنحنى.",
       "Open the graph and extraction panel and press the finish button, or measure another nucleus to strengthen the curve.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": العربة عند "+st.sym+"، اقرأ الكتلة على شاشة المطياف وسجّل.",
       ": the carriage stands at "+st.sym+"; read the mass on the spectrometer display and record.");
     next=T("سجّل الصف، ثم انتقل إلى النواة المقترحة التالية "+(st.next||"—")+".",
       "Record the row, then move to the next suggested nucleus "+(st.next||"—")+".");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(){return T("شغّل مطياف الكتلة، واسحب العربة إلى نواة، واقرأ كتلتها الذرية وسجّل.",
   "Switch the mass spectrometer on, drag the carriage to a nucleus, read its atomic mass and record.");},
 keypad:function(b,sm,st){
   if(!st.power)return null;
   return[{title:"Atomic mass M",unit:"u",min:0,max:300,
     hint:T("اقرأ الكتلة الذرية على شاشة مطياف الكتلة لأقرب 0.0001 u واكتبها بنفسك؛ تتسجل كما كتبتها وطاقة الربط تُشتق منها.","Read the atomic mass on the mass spectrometer display to the nearest 0.0001 u and type it yourself; recorded as typed, and the binding energy is derived from it.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.power)
     return{refuse:T("التسجيل مرفوض الآن: مطياف الكتلة مطفأ فلا قراءة كتلة تُسجَّل. شغّله بمفتاحه أو من القائمة الجانبية ثم سجّل.",
       "Recording refused now: the mass spectrometer is off, so there is no mass reading to record. Switch it on with its rocker or from the side menu, then record.")};
   var cause=null;
   if(st.offNominal)cause="current";
   else if(sm.rows.some(function(r){return r.counted&&r.sym===st.sym;}))
     cause="repeat";
   var mv=vals?vals[0]:st.mass,bd=binding(st.sym,mv);
   return{row:{sym:st.sym,Z:st.Z,A:st.A,mass:mv,
     B:bd.B,BA:bd.BA,counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت "+row.sym+": الكتلة "+row.mass.toFixed(4)+" u فطاقة الربط B = "+row.B.toFixed(1)+" MeV ولكل نوية "+row.BA.toFixed(3)+" MeV، وهو محسوب في الاستخراج. أنوية محسوبة "+ex.gates.distinct+" من 8.",
     "You recorded "+row.sym+": mass "+row.mass.toFixed(4)+" u, so binding energy B = "+row.B.toFixed(1)+" MeV and per nucleon "+row.BA.toFixed(3)+" MeV, counted in the extraction. Counted nuclei "+ex.gates.distinct+" of 8.");
 },
 excludedText:function(row){
   if(row.cause==="current")
     return T("سجّلت "+row.sym+" لكنه مستبعد من الاستخراج: تيار المغناطيس منحرف عن الاسمي فالكتلة المقروءة مزاحة عن الحقيقية. المطلوب: أعد التيار إلى الاسمي واقرأ من جديد.",
       "You recorded "+row.sym+" but it is excluded from the extraction: the magnet current is off nominal, so the read mass is shifted from the truth. Required: return the current to nominal and read again.");
   return T("سجّلت "+row.sym+" لكنه مستبعد من الاستخراج: هذه النواة محسوبة في جدولك من قبل وتكرارها لا يضيف نقطة جديدة للمنحنى. المطلوب: نواة أخرى متباعدة.",
     "You recorded "+row.sym+" but it is excluded from the extraction: this nucleus is already counted in your table and repeating it adds no new point to the curve. Required: another well-spread nucleus.");
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:T("مفاتيح المنصة","Bench switches"),
     options:[
      {label:T("طاقة المطياف","Spectrometer power"),
       sub:st.power?T("يعمل","ON"):T("مطفأ","OFF"),on:st.power},
      {label:T("تيار المغناطيس","Magnet current"),
       sub:st.current.toFixed(1)+(st.offNominal
         ?T(" · منحرف"," · OFF NOMINAL"):T(" · اسمي"," · nominal")),
       on:st.offNominal}],
     pick:function(i){
       if(i===0){b.power=!b.power;api.paintAll();api.snd("tap");
         api.hint(b.power
           ?T("يعمل المطياف: اقرأ الكتلة الذرية وسجّل.",
              "The spectrometer is on: read the atomic mass and record.")
           :T("أطفأت المطياف: لا قراءة كتلة ولا تسجيل وهو مطفأ.",
              "You switched the spectrometer off: no mass reading and no recording while it is off."));
       }else{
         b.current=((b.current==null?1:b.current)+1)%3;
         api.paintAll();api.snd("tap");
         api.hint(b.current===1
           ?T("تيار المغناطيس عند قيمته الاسمية: قراءة الكتلة صادقة الآن.",
              "The magnet current stands at its nominal value: the mass reading is honest now.")
           :T("تيار المغناطيس منحرف عن الاسمي: الكتلة المقروءة مزاحة وأي صف الآن مستبعد.",
              "The magnet current is off nominal: the read mass is shifted and any row now is excluded."));
       }}},
    {title:T("النواة قيد القياس","Nucleus in use"),
     options:sm.list.map(function(sym,i){return{label:sym,
       sub:i===st.nix?T("العربة الآن","Carriage now")
         :(sm.rows.some(function(r){return r.counted&&r.sym===sym;})
           ?T("محسوبة في جدولك","Counted in your table")
           :T("لم تُقَس بعد","Not measured yet")),
       on:i===st.nix};}),
     pick:function(i){b.nix=i;api.paintAll();api.snd("tap");}},
    {title:T("صينية الأنوية","Nucleus tray"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("أنوية محسوبة ","Counted nuclei ")+ex.gates.distinct+"/8",
       T("ذروة B/A عند الحديد-56","B/A peaks at iron-56")]}
   ];
 },
 dragStart:function(b,sm,st,p){
   return p.y>=378&&p.y<=500&&p.x>=40&&p.x<=380;
 },
 dragMove:function(b,sm,st,p,api){
   var i=Math.max(0,Math.min(sm.list.length-1,
     Math.floor((p.x-40)/34)));
   if(i!==b.nix){b.nix=i;api.paintAll();}
 },
 tap:function(b,sm,st,p,api){
   if(Math.hypot(p.x-(24+150-38),p.y-(44+86-36))<=40){
     b.power=!b.power;api.paintAll();api.snd("tap");
     api.hint(b.power
       ?T("يعمل المطياف: اقرأ الكتلة وسجّل.","The spectrometer is on: read the mass and record.")
       :T("أطفأت المطياف: لا تسجيل وهو مطفأ.","You switched the spectrometer off: no recording while it is off."));
     return;
   }
   if(Math.hypot(p.x-640,p.y-300)<=44){
     b.current=((b.current==null?1:b.current)+1)%3;
     api.paintAll();api.snd("tap");
   }
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){
     b.nix=Math.min(sm.list.length-1,(b.nix||0)+1);api.paintAll();return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){
     b.nix=Math.max(0,(b.nix||0)-1);api.paintAll();return true;}
   return false;
 },
 sortRows:function(rows){rows.sort(function(a,b){return a.A-b.A;});},
 reportRows:function(rows){
   return rows.map(function(r){return[r.A,+r.BA.toFixed(3)];});},
 reportCols:{A:["العدد الكتلي A","Mass number A"],
   BA:["B/A (MeV)","B/A (MeV)"]},
 meta:function(sm,ex){return{tray:sm.key,nuclei:ex.gates.distinct,
   peak:ex.peak.sym,slope:+ex.slope.toFixed(3)};}
};
window.ORB_NUC_ENGINE(spec);
})();
