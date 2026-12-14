/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 39 (sensors and the
   light-dependent resistor, Electronics specialty conversion to
   the optics standard). A lamp carriage rides a centimetre rail
   toward the LDR; the student drags the lamp by hand, reads the
   illuminance on the light meter and the resistance on the
   ohmmeter, and records the pair at many distances. The power
   law R = 2000 (E/100)^(-gamma) ohm makes log R against log E a
   straight line whose slope is minus gamma, and the illuminance
   itself obeys the inverse square law E = K/d^2, checked from
   the student's own rows.
   Aim audit (2026-12-12): the shipped bench already had a real
   goal and many readings, so the procedure is kept and carried
   into the room with an explicit gate: at least eight distances
   spanning at least 30 cm. Constants honest, as audited before:
   distances 10 to 60 cm on the rail ruler, light meter 0 to
   2000 lux at 1 lux granularity, ohmmeter auto-ranging 1 ohm
   steps below 2000 ohm and 10 ohm steps above, room ambient
   12 lux behind the closed shutter, reference resistance
   2000 ohm at 100 lux stated. Three LDR samples (gamma 0.6, 0.75
   and 0.9 with lamp constants 135000, 150000 and 165000
   lux cm^2) in the dock popover only. Displayed illuminance and
   resistance carry seeded scatter of plus or minus 1 percent at
   instrument granularity (200-seed audit over all three samples,
   worst gamma error reported with the build). Recording behind
   the closed shutter is refused by name; a repeated distance is
   excluded by name.
   Registration: LAB_BENCH_BUILDERS[39] and window.ORB_LAB_39 via
   ORB_ELEC_ENGINE. Apparatus drawn with ORB_ELEC_KIT; the lamp
   carriage, shutter and fine pads in the scene are the same hand
   controls as the glass side menu. No in-scene panels or
   permanent text.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
var EAMB=12,RREF=2000,EREF=100,DMIN=10,DMAX=60,NEED=8;
var SAMPLES=[
 {key:"a",gamma:0.6,K:135000,nameAr:"المقاومة الضوئية أ",nameEn:"LDR A"},
 {key:"b",gamma:0.75,K:150000,nameAr:"المقاومة الضوئية ب",nameEn:"LDR B"},
 {key:"c",gamma:0.9,K:165000,nameAr:"المقاومة الضوئية ج",nameEn:"LDR C"}
];
function ohmRound(R){return R<2000?Math.round(R):Math.round(R/10)*10;}
function trueE(sm,d,shutter){return shutter?EAMB:sm.K/(d*d)+EAMB;}
function trueR(sm,d,shutter){
  return RREF*Math.pow(trueE(sm,d,shutter)/EREF,-sm.gamma);}
function dispE(sm,d,shutter){
  var sc=(typeof orbScatter==="function")
    ?orbScatter("39e|"+sm.key+"|"+d,0.01):0;
  return Math.max(0,Math.min(2000,Math.round(trueE(sm,d,shutter)*(1+sc))));
}
function dispR(sm,d,shutter){
  var sc=(typeof orbScatter==="function")
    ?orbScatter("39r|"+sm.key+"|"+d,0.01):0;
  return ohmRound(trueR(sm,d,shutter)*(1+sc));
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var span=counted.length
    ?Math.max.apply(null,counted.map(function(r){return r.d;}))
     -Math.min.apply(null,counted.map(function(r){return r.d;})):0;
  var pts=counted.map(function(r){
    return{x:Math.log10(r.E),y:Math.log10(r.R),d:r.d,E:r.E,R:r.R};})
    .sort(function(a,b){return a.x-b.x;});
  var dMin=counted.length?Math.min.apply(null,counted.map(function(r){return r.d;})):null;
  var dMax=counted.length?Math.max.apply(null,counted.map(function(r){return r.d;})):null;
  var gates={counted:counted.length,need:NEED,span:span,dMin:dMin,dMax:dMax};
  if(counted.length<NEED||span<30||dMin>10||dMax<45)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var n=pts.length,sx=0,sy=0,sxx=0,sxy=0;
  pts.forEach(function(p){sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y;});
  var d=n*sxx-sx*sx;
  var slope=(n*sxy-sx*sy)/d,inter=(sy-slope*sx)/n;
  var gamma=-slope;
  var err=Math.abs(gamma-sm.gamma)/sm.gamma*100;
  /* inverse square check from the student's own rows */
  var Ks=counted.map(function(r){return (r.E-EAMB)*r.d*r.d;});
  var Kmean=Ks.reduce(function(a,v){return a+v;},0)/Ks.length;
  var errK=Math.abs(Kmean-sm.K)/sm.K*100;
  var xrows=[];
  pts.forEach(function(p){
    xrows.push(["نقطة بعد "+p.d+" cm: لوغاريتما قراءتيك",
      "Distance "+p.d+" cm point: the logarithms of your two readings",
      "log E = log "+p.E+" = "+p.x.toFixed(3)+", log R = log "+p.R+" = "+p.y.toFixed(3)]);});
  xrows.push(["ميل خط log R ضد log E، وهو سالب أس قانون القوى",
    "The slope of the log R against log E line, the negative of the power-law exponent",
    "slope = "+slope.toFixed(3)]);
  xrows.push(["التعويض: أس المقاومة الضوئية من الميل",
    "Substituting: the LDR exponent from the slope",
    "γ = −slope = "+gamma.toFixed(3)+" (true "+sm.gamma.toFixed(2)+", error "+err.toFixed(2)+"%)"]);
  xrows.push(["فحص قانون التربيع العكسي من صفوفك: متوسط (E−12)·d² بعد طرح إضاءة الغرفة المحيطة المعلنة، وهو ثابت المصباح",
    "The inverse square check from your rows: the mean of (E-12) d squared after subtracting the stated room ambient, the lamp constant",
    "K = "+Math.round(Kmean)+" lux·cm² (true "+sm.K+", error "+errK.toFixed(2)+"%)"]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:inter},gamma:gamma,err:err,xrows:xrows,
    result:{sym:"γ",value:+gamma.toFixed(3),unit:"",
      accepted:sm.gamma,errPct:err},
    explainAr:"سحبت عربة المصباح بيدك على السكة نحو "+T(sm.nameAr,sm.nameEn)+" وسجلت شدة الإضاءة والمقاومة عند "+counted.length+" أبعاد، فخرج رسم log R ضد log E خطًا مستقيمًا ميله "+slope.toFixed(3)+" فالأس γ = "+gamma.toFixed(3)+" ضد المقبول "+sm.gamma.toFixed(2)+"، ومتوسط (E−12)·d² من صفوفك بعد طرح إضاءة الغرفة المحيطة أعطى ثابت المصباح "+Math.round(Kmean)+" lux·cm² محققًا قانون التربيع العكسي. الدرس: الضوء يحرر حاملات في شبه الموصل فتنهار مقاومته بقانون قوى، وهذا قلب كل مستشعر ضوئي.",
    explainEn:"You dragged the lamp carriage by hand along the rail toward "+sm.nameEn+" and recorded the illuminance and resistance at "+counted.length+" distances, so the log R against log E graph came out a straight line of slope "+slope.toFixed(3)+", giving the exponent gamma = "+gamma.toFixed(3)+" against the accepted "+sm.gamma.toFixed(2)+", and the mean of (E-12) d squared from your rows, after subtracting the room ambient, gave the lamp constant "+Math.round(Kmean)+" lux cm squared, verifying the inverse square law. The lesson: light frees carriers in the semiconductor so its resistance collapses by a power law, and that is the heart of every light sensor."};
}
function state(b,sm){
  var d=b.d==null?35:b.d,shutter=!!b.shutter;
  return{d:d,shutter:shutter,E:dispE(sm,d,shutter),
    R:dispR(sm,d,shutter)};
}
/* rail geometry: LDR face x=612, 8 px per cm of distance */
var LDRX=612,PX=8,RAILY=330;
function lampX(d){return LDRX-d*PX;}
function scene(b,sm,st){
  var s=EK.room("e39");
  s+=EK.counter({p:"e39",x:40,y:22,w:200,h:96,
    value:st.E+" lux",
    label:T("مقياس شدة الإضاءة","LIGHT METER"),
    sub:T("البعد ","Distance ")+st.d+" cm · 0–2000 lux"});
  s+=EK.counter({p:"e39",x:476,y:22,w:204,h:96,
    value:st.R+" Ω",
    label:T("الأومميتر على LDR","OHMMETER ON LDR"),
    sub:T("مدى تلقائي 1 Ω / 10 Ω","Auto range 1 Ω / 10 Ω")});
  /* beam */
  var lx=lampX(st.d);
  if(!st.shutter)
    s+='<polygon points="'+(lx+44)+',196 '+(LDRX-40)+',168 '+(LDRX-40)+',252 '+(lx+44)+',244" fill="#f5c542" opacity="'+(0.05+0.13*Math.min(1,st.E/1800)).toFixed(2)+'"/>';
  else
    s+='<rect x="30" y="140" width="660" height="150" fill="#0b1220" opacity="0.18"/>';
  /* lamp carriage on the rail */
  s+=EK.lampHead({p:"e39",x:lx,y:220,on:true,shutter:st.shutter});
  s+='<rect x="'+(lx-40)+'" y="286" width="86" height="16" rx="4" fill="url(#e39-anod)" stroke="#0b0e11"/>'
  +'<circle cx="'+(lx-24)+'" cy="310" r="9" fill="url(#e39-steel)" stroke="#10141a"/>'
  +'<circle cx="'+(lx+30)+'" cy="310" r="9" fill="url(#e39-steel)" stroke="#10141a"/>'
  +'<line x1="'+lx+'" y1="302" x2="'+lx+'" y2="330" stroke="#c0392b" stroke-width="2.6"/>';
  s+=EK.plate({p:"e39",x:Math.max(36,lx-70),y:140,w:140,
    text:T("المصباح على عربته","LAMP ON ITS CARRIAGE")});
  /* LDR at the rail end */
  s+=EK.ldrComp({p:"e39",x:LDRX,y:210,r:36,label:"LDR"});
  s+=EK.plate({p:"e39",x:LDRX-86,y:140,w:172,text:T(sm.nameAr,sm.nameEn)});
  /* graduated rail: ruler reads distance from the LDR */
  s+='<rect x="96" y="'+RAILY+'" width="560" height="12" rx="4" fill="url(#e39-alu)" stroke="#10141a"/>';
  for(var v=10;v<=60;v+=1){
    var x=lampX(v),big=v%10===0,mid=v%5===0;
    s+='<line x1="'+x+'" y1="'+RAILY+'" x2="'+x+'" y2="'+(RAILY+(big?16:(mid?12:8)))+'" stroke="#d7dee6" stroke-width="'+(big?1.6:0.9)+'"/>';
    if(big)s+='<text x="'+x+'" y="'+(RAILY+32)+'" text-anchor="middle" font-size="11" font-weight="700" fill="#d7dee6" font-family="ui-monospace,Menlo,Consolas,monospace">'+v+'</text>';}
  s+=EK.plate({p:"e39",x:300,y:368,w:220,
    text:T("تدريج السكة: البعد عن LDR بالسنتيمتر","RAIL SCALE: DISTANCE FROM LDR IN cm")});
  /* shutter pad + fine pads */
  s+=EK.capturePad({p:"e39",x:40,y:404,w:210,h:48,
    label:st.shutter?T("المصراع مغلق: 12 lux محيطة","Shutter closed: 12 lux ambient")
      :T("المصراع مفتوح","Shutter open"),on:st.shutter});
  s+=EK.pads({p:"e39",minus:{x:470,y:404,w:56,h:48},
    plus:{x:606,y:404,w:56,h:48}});
  s+=EK.plate({p:"e39",x:470,y:458,w:192,
    text:T("حرّك المصباح 1 cm","MOVE THE LAMP 1 cm")});
  return s;
}
function setD(b,v,api){
  var nv=Math.max(DMIN,Math.min(DMAX,Math.round(v)));
  if(nv===b.d)return;
  b.d=nv;api.paintAll();
}
var spec={
 n:39,samples:SAMPLES,
 initBench:function(b){b.d=35;b.shutter=false;},
 onSwitch:function(b){b.d=35;b.shutter=false;},
 sceneAria:function(){return T("مساحة عمل المقاومة الضوئية: اسحب عربة المصباح بيدك على السكة المدرجة نحو LDR، واقرأ مقياس شدة الإضاءة والأومميتر، وسجّل الزوج عند أبعاد متباعدة، والمس وسادة المصراع لإغلاقه أو فتحه، وبدّل المقاومات من قائمة العينات في الدوك",
   "The LDR workspace: drag the lamp carriage by hand along the graduated rail toward the LDR, read the light meter and the ohmmeter, record the pair at well-spread distances, tap the shutter pad to close or open it, and switch LDRs from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","البعد d (cm)","شدة الإضاءة E (lux)","المقاومة R (Ω)","log E","log R","الحالة",""],
 colsEn:["Run","Distance d (cm)","Illuminance E (lux)","Resistance R (ohm)","log E","log R","Status",""],
 tableIntro:function(sm){return T("، ورسم log R ضد log E خط مستقيم ميله سالب أس قانون القوى جاما. المطلوب ثمانية أبعاد محسوبة على الأقل بينها بعد 10 cm وبعد عند 45 cm فأكثر.",
   ", and the log R against log E graph is a straight line whose slope is the negative of the power-law exponent gamma. At least eight counted distances including 10 cm and one at 45 cm or more are required.");},
 graphIntro:function(){return T(" : لوغاريتم المقاومة ضد لوغاريتم الإضاءة"," : log resistance against log illuminance");},
 graph:{prefix:"e39G",xAr:"log E (E باللوكس)",xEn:"log E (E in lux)",
   yAr:"log R (R بالأوم)",yEn:"log R (R in ohm)",
   xMin:1.4,xMax:3.4,yMin:2,yMax:3.9,
   xFmt:function(v){return v.toFixed(1);},
   yFmt:function(v){return v.toFixed(1);}},
 rowCells:function(r,i){
   return[i+1,r.d,r.E,r.R,Math.log10(r.E).toFixed(2),
     Math.log10(r.R).toFixed(2)];},
 causeText:function(c){
   if(c==="repeat")return T("بعد مكرر محسوب من قبل","repeated distance, already counted");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ثمانية أبعاد محسوبة على الأقل بينها 10 cm وبعد عند 45 cm فأكثر: أبعادك المحسوبة الآن "+g.counted+" من "+NEED+" بمدى "+g.span+" cm. أكمل القياس عند أبعاد متباعدة حتى يثبت ميل الخط.",
     "The extraction opens after at least eight counted distances including 10 cm and one at 45 cm or more: your counted distances now are "+g.counted+" of "+NEED+" spanning "+g.span+" cm. Complete the measurement at well-spread distances so the line's slope is pinned down.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("أبعاد محسوبة ","Counted distances ")+g.counted+"/"+NEED,g.counted>=NEED],
   [T("قريب 10 cm وبعيد 45 cm فأكثر","Near 10 cm and far 45 cm or more"),
     g.dMin!=null&&g.dMin<=10&&g.dMax>=45],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("أبعاد محسوبة ","counted distances ")
   +ex.gates.counted+"/"+NEED;},
 recLabel:function(b,sm,st){
   return T("تسجيل الزوج عند d = "+st.d+" cm","Record the pair at d = "+st.d+" cm");},
 readout:function(b,sm,st){
   return "d = "+st.d+" cm · "+(st.shutter?"SHUTTER CLOSED":"SHUTTER OPEN");},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · أبعاد محسوبة "," rows · counted distances ")
     +ex.gates.counted+"/"+NEED
     +T(" · المدى "," · span ")+ex.gates.span+" cm.";
   var step,next;
   if(st.shutter){
     step=T("الخطوة: ","Step: ")+id+T(": المصراع مغلق فلا يصل إلى LDR إلا نور الغرفة المحيط، والتسجيل مرفوض الآن.",
       ": the shutter is closed, so only the room ambient reaches the LDR, and recording is refused now.");
     next=T("المس وسادة المصراع لفتحه ثم واصل القياس عند أبعاد متباعدة.","Tap the shutter pad to open it, then continue measuring at well-spread distances.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": ثمانية أبعاد محسوبة على الأقل والاستخراج مفتوح."," : at least eight counted distances and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس بعدًا آخر لتقوية الميل.",
       "Open the graph and extraction panel and press the finish button, or measure another distance to strengthen the slope.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": المصباح على بعد "+st.d+" cm. اقرأ شدة الإضاءة والمقاومة من العرضين بنفسك.",
       ": the lamp stands "+st.d+" cm away. Read the illuminance and resistance from the two displays yourself.");
     next=T("سجّل الزوج ثم اسحب عربة المصباح بيدك إلى بعد متباعد آخر حتى ثمانية أبعاد بينها 10 cm وبعد عند 45 cm فأكثر.",
       "Record the pair, then drag the lamp carriage by hand to another well-spread distance, up to at least eight distances including 10 cm and one at 45 cm or more.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(){return T("اسحب عربة المصباح بيدك على السكة وسجّل شدة الإضاءة والمقاومة عند أبعاد متباعدة، وجرّب إغلاق المصراع لترى مقاومة الظلام.",
   "Drag the lamp carriage by hand along the rail and record the illuminance and resistance at well-spread distances, and try closing the shutter to see the dark resistance.");},
 keypad:function(b,sm,st){
   if(st.shutter)return null;
   return[{title:T("شدة الإضاءة من مقياس الضوء","Illuminance from the light meter"),
     unit:"lux",min:1,max:2000,
     hint:T("اقرأ عرض مقياس شدة الإضاءة واكتبه كما تراه.",
       "Read the light meter display and type it as you see it.")},
    {title:T("المقاومة من الأومميتر","Resistance from the ohmmeter"),
     unit:"ohm",min:1,max:20000,
     hint:T("اقرأ عرض الأومميتر على المقاومة الضوئية واكتبه كما تراه.",
       "Read the ohmmeter display on the LDR and type it as you see it.")}];},
 record:function(b,sm,st,api,vals){
   if(st.shutter)return{refuse:T("التسجيل مرفوض الآن: المصراع مغلق فالإضاءة المقاسة نور الغرفة المحيط لا ضوء المصباح، ونقطتها لا تنتمي لقانون القوى. افتح المصراع أولًا ثم سجّل.",
     "Recording refused now: the shutter is closed, so the measured illuminance is the room ambient, not the lamp light, and its point does not belong to the power law. Open the shutter first, then record.")};
   var cause=null;
   if(sm.rows.some(function(r){return r.counted&&r.d===st.d;}))
     cause="repeat";
   return{row:{d:st.d,E:vals[0],R:vals[1],counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت بعد "+row.d+" cm: شدة الإضاءة "+row.E+" lux والمقاومة "+row.R+" Ω، وهي محسوبة في الاستخراج. أبعاد محسوبة "+ex.gates.counted+" من "+NEED+".",
     "You recorded distance "+row.d+" cm: illuminance "+row.E+" lux and resistance "+row.R+" ohm, counted in the extraction. Counted distances "+ex.gates.counted+" of "+NEED+".");
 },
 excludedText:function(){
   return T("سجّلت البعد لكنه مستبعد من الاستخراج: هذا البعد محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: بعد آخر متباعد.",
     "You recorded the distance but it is excluded from the extraction: this distance is already counted in your table and repeating it adds no new point to the line. Required: another well-spread distance.");
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var ds=[10,15,20,25,30,35,40,45,50,55,60];
   return[
    {title:T("بعد المصباح عن LDR","Lamp distance from the LDR"),
     options:ds.map(function(v){return{label:v+" cm",
       sub:v===st.d?T("البعد الآن","Distance now")
         :(sm.rows.some(function(r){return r.counted&&r.d===v;})
           ?T("له صف محسوب","Has a counted row"):T("بلا صف بعد","No row yet")),
       on:v===st.d};}),
     pick:function(i){setD(b,ds[i],api);api.snd("tap");
       api.hint(T("حرّكت عربة المصباح إلى بعد "+ds[i]+" cm. اقرأ العدادين وسجّل الزوج.",
         "You moved the lamp carriage to "+ds[i]+" cm. Read the two meters and record the pair."));}},
    {title:T("مصراع المصباح","Lamp shutter"),
     options:[
       {label:T("مفتوح","Open"),sub:!st.shutter?T("الآن","Now"):T("ضوء المصباح يصل","Lamp light reaches"),on:!st.shutter},
       {label:T("مغلق","Closed"),sub:st.shutter?T("الآن","Now"):T("نور الغرفة فقط","Room ambient only"),on:st.shutter}],
     pick:function(i){b.shutter=i===1;api.paintAll();api.snd("tap");
       api.hint(b.shutter?T("أغلقت المصراع: لاحظ هبوط الإضاءة إلى 12 lux وقفز المقاومة إلى قيمة الظلام، والتسجيل مرفوض والمصراع مغلق.",
           "You closed the shutter: note the illuminance falling to 12 lux and the resistance jumping to its dark value, and recording is refused with the shutter closed.")
         :T("فتحت المصراع فعاد ضوء المصباح إلى LDR.","You opened the shutter and the lamp light reaches the LDR again."));}},
    {title:T("المقاومة قيد القياس","LDR in use"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("المقاومة المرجعية 2000 Ω عند 100 lux معلنة","Reference resistance 2000 Ω at 100 lux, stated"),
       T("أبعاد محسوبة ","Counted distances ")+ex.gates.counted+"/"+NEED]}
   ];
 },
 dragStart:function(b,sm,st,p){
   return Math.abs(p.x-lampX(st.d))<=52&&p.y>=150&&p.y<=330;
 },
 dragMove:function(b,sm,st,p,api){setD(b,(LDRX-p.x)/PX,api);},
 tap:function(b,sm,st,p,api){
   if(p.x>=40&&p.x<=250&&p.y>=404&&p.y<=452){
     b.shutter=!st.shutter;api.paintAll();api.snd("tap");
     api.hint(b.shutter?T("أغلقت المصراع بلمس وسادته: الإضاءة 12 lux محيطة والمقاومة قيمة الظلام.","You closed the shutter by tapping its pad: illuminance is the 12 lux ambient and the resistance its dark value.")
       :T("فتحت المصراع بلمس وسادته فعاد ضوء المصباح.","You opened the shutter by tapping its pad and the lamp light is back."));
     return;}
   if(p.x>=470&&p.x<=526&&p.y>=404&&p.y<=452){setD(b,b.d+1,api);return;}
   if(p.x>=606&&p.x<=662&&p.y>=404&&p.y<=452){setD(b,b.d-1,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"){setD(b,b.d-1,api);return true;}
   if(e.key==="ArrowLeft"){setD(b,b.d+1,api);return true;}
   return false;
 },
 sortRows:function(rows){rows.sort(function(a,b){return a.d-b.d;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.d,r.E,r.R];});},
 reportCols:{d:["البعد d (cm)","Distance d (cm)"],
   E:["شدة الإضاءة E (lux)","Illuminance E (lux)"],
   R:["المقاومة R (Ω)","Resistance R (ohm)"]},
 meta:function(sm,ex){return{ldr:sm.key,distances:ex.gates.counted,
   gammaExt:+ex.gamma.toFixed(3)};}
};
window.ORB_ELEC_ENGINE(spec);
})();
