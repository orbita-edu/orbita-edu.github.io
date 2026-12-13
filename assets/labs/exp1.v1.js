/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 1 (measurement and
   its instruments, the instruments academy, Measure specialty
   conversion to the optics standard). Seven stations, one
   instrument each, three objects per station, every object with
   its own hidden true value generated fresh per session at the
   instrument's real granularity: length by graduated ruler
   (least count 1 mm), small length by vernier caliper (0.05 mm),
   sheet thickness by micrometer (0.01 mm), mass by dial balance
   (5 g), liquid temperature by glass thermometer (1 C), stone
   volume by displacement in a graduated cylinder (2 mL), and a
   ball's crossing time by hand stopwatch (0.01 s). The student
   moves each instrument by hand (drags the bar to the ruler
   zero, drags the caliper slider to touch, drags the micrometer
   thimble, places the object on the balance pan and waits for
   the needle, immerses the thermometer and waits for the
   column, drops the stone and waits for the level, releases the
   ball and works the stopwatch with their own taps) and Record
   stamps the reading the eye would take from the instrument's
   standing position. Aim audit (2026-12-12): the academy already
   had a real goal and twenty-one readings, so the seven-station
   procedure is kept and carried into the room, the stations
   themselves being the dock samples; each station's graph plots
   your three readings with their mean line at the station
   minimum, and the extraction compares your mean with the true
   mean in substitution steps. The experiment finishes only when
   all seven stations are complete, and the result is the mean
   percentage error across the stations. A reading taken with
   the instrument misaligned, not touching, unsettled, not
   immersed or not dropped is excluded by name; recording with
   nothing measured is refused by name.
   Registration: LAB_BENCH_BUILDERS[1] and window.ORB_LAB_1 via
   ORB_ELEC_ENGINE. Apparatus drawn with ORB_ELEC_KIT; the
   instruments themselves are the hand controls, with the same
   actions in the glass side menu. No in-scene panels or
   permanent text.
   ===================================================================== */
"use strict";
(function(){
var EK=window.ORB_ELEC_KIT;
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
var BENCH=null,CHECKING=false;
var STATIONS=[
 {key:"ruler",unit:"mm",dec:0,lc:"1 mm",tol:1,
  nameAr:"المحطة ١ · المسطرة المدرجة",nameEn:"Station 1 · Graduated ruler",
  objAr:"قضيب معدني",objEn:"metal bar",yMax:150},
 {key:"vernier",unit:"mm",dec:2,lc:"0.05 mm",tol:0.05,
  nameAr:"المحطة ٢ · الفرجار الورني",nameEn:"Station 2 · Vernier caliper",
  objAr:"قطعة صغيرة",objEn:"small block",yMax:60},
 {key:"micro",unit:"mm",dec:2,lc:"0.01 mm",tol:0.01,
  nameAr:"المحطة ٣ · الميكرومتر",nameEn:"Station 3 · Micrometer",
  objAr:"صفيحة معدنية",objEn:"metal sheet",yMax:7},
 {key:"balance",unit:"g",dec:0,lc:"5 g",tol:5,
  nameAr:"المحطة ٤ · الميزان القرصي",nameEn:"Station 4 · Dial balance",
  objAr:"جسم",objEn:"object",yMax:500},
 {key:"thermo",unit:"°C",dec:0,lc:"1 °C",tol:1,
  nameAr:"المحطة ٥ · الترمومتر الزجاجي",nameEn:"Station 5 · Glass thermometer",
  objAr:"كأس سائل",objEn:"beaker of liquid",yMax:110},
 {key:"cyl",unit:"mL",dec:0,lc:"2 mL",tol:2,
  nameAr:"المحطة ٦ · الأسطوانة المدرجة",nameEn:"Station 6 · Graduated cylinder",
  objAr:"حجر غير منتظم",objEn:"irregular stone",yMax:60},
 {key:"watch",unit:"s",dec:2,lc:"0.01 s",tol:0.3,
  nameAr:"المحطة ٧ · ساعة الإيقاف",nameEn:"Station 7 · Stopwatch",
  objAr:"عبور كرة",objEn:"ball crossing",yMax:4}
];
function u01(key){
  if(typeof orbScatter!=="function")return 0.5;
  return (orbScatter(key,1)+1)/2;
}
function genTrue(sm){
  var ranges={ruler:[45,75,105,138],vernier:[12,25,38,52],
    micro:[0.8,2.2,3.8,5.6],balance:[60,190,320,460],
    thermo:[28,48,68,92],cyl:[14,24,34,44],watch:[1.6,2.2,2.8,3.4]};
  var steps={ruler:1,vernier:0.05,micro:0.01,balance:5,
    thermo:1,cyl:2,watch:0.01};
  var rg=ranges[sm.key],st=steps[sm.key];
  return [0,1,2].map(function(i){
    var lo=rg[i],hi=rg[i+1];
    var v=lo+u01("1|"+sm.key+"|"+i)*(hi-lo);
    return Math.round(v/st)*st;
  });
}
function countedRows(sm){
  return sm.rows.filter(function(r){return r.counted;});
}
function curObj(sm){return Math.min(2,countedRows(sm).length);}
function manip(sm){
  if(!sm.manip){
    var t=sm.trueV[0];
    sm.manip={off:9+((t*7)%17),jaw:Math.min(54,t+6.35),
      open:Math.min(6.8,t+1.23),placed:false,placedAt:0,
      immersed:false,immAt:0,fromT:20,dropped:false,dropAt:0,
      releasedAt:0,watchStart:0,watchStop:0,watchVal:0};
  }
  return sm.manip;
}
function resetManip(sm,idx){
  var i=idx==null?curObj(sm):idx,t=sm.trueV[i];
  sm.manip={off:9+((t*7+i*5)%17),jaw:Math.min(54,t+6.35),
    open:Math.min(6.8,t+1.23),placed:false,placedAt:0,
    immersed:false,immAt:0,fromT:20,dropped:false,dropAt:0,
    releasedAt:0,watchStart:0,watchStop:0,watchVal:0};
}
function eyeVernier(jaw){
  var main=Math.floor(jaw+1e-9),k=Math.round((jaw-main)/0.05);
  if(k===20){main+=1;k=0;}
  if(k<0)k=0;
  return +(main+k*0.05).toFixed(2);
}
function eyeMicro(open){
  var mm=Math.floor(open+1e-9),rem=open-mm;
  var half=rem>=0.5?0.5:0,div=Math.round((rem-half)*100);
  if(div===50){div=0;half+=0.5;if(half>=1){mm+=1;half=0;}}
  return +(mm+half+div/100).toFixed(2);
}
function standing(sm){
  var m=manip(sm),i=curObj(sm),t=sm.trueV[i],now=Date.now();
  switch(sm.key){
    case "ruler":return Math.round(m.off+t);
    case "vernier":return eyeVernier(m.jaw);
    case "micro":return eyeMicro(m.open);
    case "balance":{
      if(!m.placed)return 0;
      var dt=Math.max(0,now-m.placedAt);
      var v=t*(1-Math.exp(-dt/450)*Math.cos(2*Math.PI*dt/850));
      return Math.max(0,Math.min(500,Math.round(v/5)*5));}
    case "thermo":{
      if(!m.immersed)return 20;
      var dt2=Math.max(0,now-m.immAt);
      return Math.round(t-(t-m.fromT)*Math.exp(-dt2/800));}
    case "cyl":{
      var v1=42;
      if(!m.dropped)return 0;
      var p=Math.min(1,Math.max(0,(now-m.dropAt)/450));
      return Math.round((v1+t*p)/2)*2-v1;}
    case "watch":
      return m.watchStop?Math.floor(m.watchVal*100)/100:NaN;
  }
  return NaN;
}
function settled(sm){
  var m=manip(sm),now=Date.now();
  switch(sm.key){
    case "balance":return m.placed&&now-m.placedAt>1800;
    case "thermo":return m.immersed&&now-m.immAt>2400;
    case "cyl":return m.dropped&&now-m.dropAt>700;
    default:return true;
  }
}
function stationExtract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){return{x:r.obj+1,y:r.reading};})
    .sort(function(a,b){return a.x-b.x;});
  var gates={counted:counted.length,need:3};
  if(counted.length<3)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var mean=counted.reduce(function(a,r){return a+r.reading;},0)/3;
  var trueMean=sm.trueV.reduce(function(a,v){return a+v;},0)/3;
  var err=Math.abs(mean-trueMean)/trueMean*100;
  var spread=Math.max.apply(null,counted.map(function(r){return r.reading;}))
    -Math.min.apply(null,counted.map(function(r){return r.reading;}));
  var xrows=counted.slice().sort(function(a,b){return a.obj-b.obj;})
    .map(function(r){
      return["قراءتك لل"+sm.objAr+" "+(r.obj+1)+" والقيمة الحقيقية",
        "Your reading of "+sm.objEn+" "+(r.obj+1)+" and the true value",
        r.reading.toFixed(sm.dec)+" "+sm.unit+" (true "
        +sm.trueV[r.obj].toFixed(sm.dec)+" "+sm.unit+")"];});
  xrows.push(["متوسط قراءاتك الثلاث في هذه المحطة",
    "The mean of your three readings at this station",
    "mean = "+mean.toFixed(sm.dec)+" "+sm.unit]);
  xrows.push(["المتوسط الحقيقي ونسبة خطأ محطتك",
    "The true mean and your station percentage error",
    "true mean = "+trueMean.toFixed(sm.dec)+" "+sm.unit
    +" (error "+err.toFixed(2)+"%)"]);
  xrows.push(["مدى قراءاتك، من أصغرها إلى أكبرها",
    "The spread of your readings, smallest to largest",
    "spread = "+spread.toFixed(sm.dec)+" "+sm.unit]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:0,inter:mean},mean:mean,trueMean:trueMean,err:err,
    xrows:xrows,
    result:{sym:"mean",value:+mean.toFixed(sm.dec),unit:sm.unit,
      accepted:+trueMean.toFixed(sm.dec),errPct:err},
    explainAr:"أتممت "+T(sm.nameAr,sm.nameEn)+" بقراءاتك الثلاث ومتوسطها "+mean.toFixed(sm.dec)+" "+sm.unit+" ضد المتوسط الحقيقي "+trueMean.toFixed(sm.dec)+" "+sm.unit+" بنسبة خطأ "+err.toFixed(2)+" بالمئة.",
    explainEn:"You completed "+sm.nameEn+" with your three readings, mean "+mean.toFixed(sm.dec)+" "+sm.unit+" against the true mean "+trueMean.toFixed(sm.dec)+" "+sm.unit+", an error of "+err.toFixed(2)+" percent."};
}
function allDone(){
  if(!BENCH||!BENCH.samples||CHECKING)return false;
  CHECKING=true;
  var ok=BENCH.samples.every(function(s){
    return stationExtract(s.rows,s).ok;});
  CHECKING=false;
  return ok;
}
function extract(rows,sm){
  var ex=stationExtract(rows,sm);
  if(ex.ok&&allDone()){
    var errs=BENCH.samples.map(function(s){
      return stationExtract(s.rows,s).err;});
    var meanErr=errs.reduce(function(a,v){return a+v;},0)/errs.length;
    ex.result={sym:T("متوسط الخطأ","mean error"),
      value:+meanErr.toFixed(2),unit:"%",accepted:0,errPct:meanErr};
    ex.xrows=ex.xrows.concat(BENCH.samples.map(function(s){
      var e2=stationExtract(s.rows,s);
      return["نسبة خطأ "+s.nameAr,"Percentage error of "+s.nameEn,
        e2.err.toFixed(2)+"%"]; }));
    ex.xrows.push(["متوسط نسب خطأ المحطات السبع، وهو نتيجتك",
      "The mean percentage error of the seven stations, your result",
      "mean error = "+meanErr.toFixed(2)+"%"]);
    ex.explainAr="أتممت أكاديمية الأدوات بمحطاتها السبع: قرأت الطول بالمسطرة والفرجار والميكرومتر، والكتلة على الميزان القرصي، والحرارة بالترمومتر الزجاجي، والحجم بالإزاحة، والزمن بساعة الإيقاف في يدك، ومتوسط نسبة خطئك عبر المحطات "+meanErr.toFixed(2)+" بالمئة. الدرس: لكل أداة أصغر تدريج لا تستطيع قراءتك أن تكون أدق منه، والقياس الجيد هو محاذاة ولمس وانتظار استقرار قبل التسجيل.";
    ex.explainEn="You completed the instruments academy with all seven stations: length by ruler, caliper and micrometer, mass on the dial balance, temperature by glass thermometer, volume by displacement, and time by the stopwatch in your hand, with a mean percentage error across the stations of "+meanErr.toFixed(2)+" percent. The lesson: every instrument has a least count your reading can never be finer than, and good measurement is alignment, touch and waiting for settling before recording.";
  }
  return ex;
}
function state(b,sm){
  var m=manip(sm),i=curObj(sm);
  return{obj:i,trueV:sm.trueV[i],m:m,reading:standing(sm),
    done:countedRows(sm).length,settled:settled(sm)};
}
function scene(b,sm,st){
  var p="e1",s=EK.room(p),m=st.m,t=st.trueV;
    if(sm.key==="ruler"){
    var px=3.6,x0=90,bx=x0+m.off*px;
    s+=EK.metalBar({p:p,x:bx,y:200,w:t*px,h:46,
      label:""});
    s+=EK.rulerH({p:p,x:x0,y:262,px:px,from:0,to:150,step:1,
      numEvery:10,unit:"mm"});
    s+='<line x1="'+x0+'" y1="188" x2="'+x0+'" y2="262" stroke="#f0b93e" stroke-width="2.4" stroke-dasharray="5 4"/>';
        s+=EK.pads({p:p,minus:{x:470,y:404,w:56,h:48},
      plus:{x:606,y:404,w:56,h:48}});
  }else if(sm.key==="vernier"){
    s+=EK.caliper({p:p,x:70,y:190,jaw:m.jaw*8.4,block:t*8.4});
        s+=EK.pads({p:p,minus:{x:470,y:404,w:56,h:48},
      plus:{x:606,y:404,w:56,h:48}});
  }else if(sm.key==="micro"){
    s+=EK.micrometer({p:p,x:56,y:140,open:m.open*14,
      rot:(m.open%0.5)/0.5*46,sheet:t*14,
      label:T("الميكرومتر","MICROMETER")});
    s+=EK.pads({p:p,minus:{x:470,y:404,w:56,h:48},
      plus:{x:606,y:404,w:56,h:48}});
  }else if(sm.key==="balance"){
    s+=EK.balanceDial({p:p,cx:300,cy:252,value:st.reading,max:500,
      label:"DIAL BALANCE · g"});
    /* pan + object */
    s+='<rect x="470" y="196" width="150" height="14" rx="5" fill="url(#e1-steel)" stroke="#10141a"/>'
    +'<rect x="536" y="210" width="18" height="120" fill="url(#e1-anod)" stroke="#0b0e11"/>'
    +'<rect x="486" y="330" width="118" height="18" rx="5" fill="url(#e1-anod)" stroke="#0b0e11"/>';
    if(m.placed)
      s+=EK.metalBar({p:p,x:492,y:152,w:106,h:44,
        label:""});
    else
      s+=EK.metalBar({p:p,x:492,y:352,w:106,h:44,
        label:""});
      }else if(sm.key==="thermo"){
    s+=EK.beaker({p:p,x:380,y:210,w:190,h:180,frac:0.66});
    var tx=m.immersed?475:250,ty=m.immersed?120:96;
    s+=EK.thermo({p:p,x:tx,y:ty,h:300,tempC:st.reading,min:-10,max:110});
    s+='<rect x="206" y="396" width="88" height="12" rx="4" fill="url(#e1-anod)" stroke="#0b0e11"/>';
  }else if(sm.key==="cyl"){
    var v1=42,level=m.dropped?v1+st.reading:v1;
    s+=EK.cylinder({p:p,x:300,y:120,w:130,h:280,
      frac:level/100,stone:m.dropped});
    if(!m.dropped)
      s+='<path d="M520 330 q6 -20 28 -18 q22 1 24 16 q1 14 -15 17 l-26 1 q-14 -3 -11 -16 Z" fill="#6e7883" stroke="#39414a" stroke-width="1.3"/>';
  }else if(sm.key==="watch"){
    var now=Date.now();
    var ballX=110,gateX=610;
    if(m.releasedAt){
      var pfrac=Math.min(1,(now-m.releasedAt)/(t*1000));
      ballX=110+pfrac*(gateX-110);
    }
    s+='<rect x="90" y="300" width="560" height="16" rx="5" fill="url(#e1-alu)" stroke="#10141a"/>'
    +'<line x1="110" y1="240" x2="110" y2="316" stroke="#f0b93e" stroke-width="3"/>'
    +'<line x1="'+gateX+'" y1="240" x2="'+gateX+'" y2="316" stroke="#2dd4a7" stroke-width="3"/>'
    +'<circle cx="'+ballX+'" cy="282" r="17" fill="url(#e1-copper)" stroke="#5a3418" stroke-width="1.4"/>'
    +'<circle cx="'+(ballX-6)+'" cy="275" r="5" fill="#ffffff" opacity="0.55"/>';
    var wval=m.watchStart&&!m.watchStop
      ?(now-m.watchStart)/1000:(m.watchVal||0);
    s+=EK.stopwatch({p:p,cx:360,cy:150,r:62,value:wval,
      label:wval.toFixed(2)+" s"});
    s+=EK.capturePad({p:p,x:90,y:404,w:160,h:48,
      label:T("إفلات الكرة","Release the ball"),on:!!m.releasedAt});
    s+=EK.capturePad({p:p,x:280,y:404,w:200,h:48,
      label:m.watchStart&&!m.watchStop
        ?T("إيقاف الساعة","Stop the watch")
        :T("تشغيل الساعة","Start the watch"),
      on:!!(m.watchStart&&!m.watchStop)});
      }
  return s;
}
function nudge(b,sm,dir,api){
  var m=manip(sm);
  if(sm.key==="ruler")m.off=Math.max(-8,Math.min(44,m.off+dir*1));
  else if(sm.key==="vernier")
    m.jaw=Math.max(0,Math.min(56,Math.round((m.jaw+dir*0.05)*100)/100));
  else if(sm.key==="micro")
    m.open=Math.max(0,Math.min(7,Math.round((m.open+dir*0.01)*100)/100));
  else return;
  api.paintAll();
}
function act(b,sm,api){
  var m=manip(sm),now=Date.now();
  if(sm.key==="balance"){
    m.placed=!m.placed;m.placedAt=now;api.paintAll();api.snd("tap");
    api.hint(m.placed?T("وضعت الجسم على الكفة: انتظر حتى تستقر الإبرة تمامًا ثم سجّل كتلته.",
        "You placed the object on the pan: wait until the needle settles completely, then record its mass.")
      :T("رفعت الجسم عن الكفة فعادت الإبرة إلى الصفر.","You lifted the object off the pan and the needle returned to zero."));
  }else if(sm.key==="thermo"){
    m.immersed=!m.immersed;m.immAt=now;m.fromT=20;
    api.paintAll();api.snd("tap");
    api.hint(m.immersed?T("أنزلت الترمومتر في الكأس حتى غمر السائل بصيلته: انتظر استقرار العمود ثم سجّل الحرارة.",
        "You lowered the thermometer into the beaker until the liquid covers its bulb: wait for the column to settle, then record the temperature.")
      :T("رفعت الترمومتر من الكأس فبدأ عموده يعود نحو حرارة الغرفة.","You lifted the thermometer out of the beaker and its column heads back toward room temperature."));
  }else if(sm.key==="cyl"){
    if(!m.dropped){m.dropped=true;m.dropAt=now;api.paintAll();api.snd("tap");
      api.hint(T("أفلتَّ الحجر في الأسطوانة فارتفع مستوى الماء: انتظر استقرار السطح ثم سجّل، فالحجم هو الفرق عن مستوى البدء 42 mL.",
        "You dropped the stone into the cylinder and the water level rose: wait for the surface to settle, then record, for the volume is the rise from the starting level of 42 mL."));}
  }
}
var spec={
 n:1,samples:STATIONS,
 init:function(b,sm){sm.trueV=genTrue(sm);sm.manip=null;},
 initBench:function(b){BENCH=b;},
 onSwitch:function(b,sm){BENCH=b;},
 finishReady:function(){return allDone();},
 sceneAria:function(){return T("أكاديمية الأدوات: سبع محطات قياس تبدّل بينها من قائمة العينات في الدوك، في كل محطة تحرّك الأداة بيدك على ثلاثة أجسام وتسجّل قراءة عينك من تدريجها",
   "The instruments academy: seven measurement stations switched from the dock sample popover, at each station you move the instrument by hand over three objects and record your eye's reading from its scale");},
 state:state,scene:scene,extract:extract,
 colsFn:function(sm){
   return EN()?["Run","Object","Your reading ("+sm.unit+")","Status",""]
     :["القياس","الهدف","قراءتك ("+sm.unit+")","الحالة",""];},
 colsAr:["القياس","الهدف","قراءتك","الحالة",""],
 colsEn:["Run","Object","Your reading","Status",""],
 tableIntro:function(sm){return T("، وقراءاتك الثلاث على "+T(sm.objAr,sm.objEn)+" بأداة هذه المحطة ومتوسطها في الاستخراج. المطلوب ثلاثة أهداف محسوبة في كل محطة من المحطات السبع.",
   ", your three readings on the "+sm.objEn+" with this station's instrument and their mean in the extraction. Three counted objects are required at each of the seven stations.");},
 graphIntro:function(sm){return T(" : قراءاتك وخط متوسطها"," : your readings and their mean line");},
 graphFn:function(sm){
   return{prefix:"e1G",
     xAr:"رقم الهدف",xEn:"Object number",
     yAr:"قراءتك ("+sm.unit+")",yEn:"Your reading ("+sm.unit+")",
     xMin:0,xMax:4,yMin:0,yMax:sm.yMax,
     xFmt:function(v){return v.toFixed(0);},
     yFmt:function(v){return v.toFixed(sm.dec>0?1:0);}};},
 rowCells:function(r,i){
   return[i+1,(r.obj+1),r.reading.toFixed(r.dec)];},
 causeText:function(c){
   if(c==="misalign")return T("الطرف الأيسر غير منطبق على الصفر","left end not on the zero");
   if(c==="notouch")return T("فك الفرجار لا يلامس وجه القطعة بعد","caliper jaw not yet touching the block");
   if(c==="crush")return T("فك الفرجار ضاغط على القطعة","caliper jaw crushing the block");
   if(c==="gap")return T("مغزل الميكرومتر لا يلامس الصفيحة بعد","micrometer spindle not yet touching the sheet");
   if(c==="squeeze")return T("مغزل الميكرومتر ضاغط على الصفيحة","micrometer spindle squeezing the sheet");
   if(c==="unsettled")return T("الأداة لم تستقر بعد","the instrument had not settled yet");
   if(c==="early")return T("أوقفت الساعة قبل عبور الكرة البوابة","you stopped the watch before the ball crossed the gate");
   if(c==="repeat")return T("هدف محسوب من قبل","object already counted");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){
   var done=BENCH?BENCH.samples.filter(function(x){
     return stationExtract(x.rows,x).ok;}).length:0;
   if(ex.ok)return T("هذه المحطة كاملة، والمحطات المكتملة "+done+" من 7. بدّل المحطة من قائمة العينات في الدوك وواصل، فزر الإنهاء يظهر بعد إتمام المحطات السبع كلها.",
     "This station is complete, and completed stations are "+done+" of 7. Switch stations from the dock sample popover and continue, for the finish button appears only after all seven stations are complete.");
   return T("استخراج المحطة يفتح بعد ثلاثة أهداف محسوبة: أهدافك المحسوبة الآن "+ex.gates.counted+" من 3 في "+T(sm.nameAr,sm.nameEn)+".",
     "The station extraction opens after three counted objects: your counted objects now are "+ex.gates.counted+" of 3 at "+sm.nameEn+".");},
 gatesList:function(ex){
   var done=BENCH?BENCH.samples.filter(function(x){
     return stationExtract(x.rows,x).ok;}).length:0;
   return[
   [T("أهداف المحطة ","Station objects ")+ex.gates.counted+"/3",ex.gates.counted>=3],
   [T("محطات مكتملة ","Stations complete ")+done+"/7",done>=7],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok&&done>=7]];},
 progress:function(ex){return T("أهداف ","objects ")+ex.gates.counted+"/3";},
 recLabel:function(b,sm,st){
   return T("تسجيل قراءة الهدف "+(st.obj+1),"Record the reading of object "+(st.obj+1));},
 readout:function(b,sm,st){
   return T(sm.nameAr,sm.nameEn)+" · "
     +T("الهدف ","object ")+(st.obj+1)+"/3 · LC "+sm.lc;},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var done=BENCH?BENCH.samples.filter(function(x){
     return stationExtract(x.rows,x).ok;}).length:0;
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · أهداف محسوبة "," rows · counted objects ")
     +ex.gates.counted+"/3"
     +T(" · محطات مكتملة "," · stations complete ")+done+"/7.";
   var step,next;
   if(ex.ok&&done>=7){
     step=T("الخطوة: ","Step: ")+T("المحطات السبع كاملة ونتيجة الأكاديمية جاهزة.","All seven stations are complete and the academy result is ready.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(" كاملة بمتوسط قراءاتها."," is complete with the mean of its readings.");
     next=T("بدّل إلى محطة لم تكملها من قائمة العينات في الدوك.","Switch to a station you have not completed from the dock sample popover.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T("، الهدف "+(st.obj+1)+" من 3 وأصغر تدريج الأداة "+sm.lc+".",
       ", object "+(st.obj+1)+" of 3 and the instrument least count is "+sm.lc+".");
     var hints={
       ruler:T("اسحب القضيب بيدك حتى ينطبق طرفه الأيسر على صفر المسطرة، واقرأ موضع طرفه الأيمن بعينك ثم سجّل.",
         "Drag the bar by hand until its left end sits on the ruler zero, read its right end position with your eye, then record."),
       vernier:T("اسحب منزلق الفرجار حتى يلامس فكّه وجه القطعة تمامًا، واقرأ التدريج الرئيسي وخط تطابق الورنية ثم سجّل.",
         "Drag the caliper slider until its jaw just touches the block face, read the main scale and the vernier coincidence line, then record."),
       micro:T("اسحب جلبة الميكرومتر عموديًا لتدويرها حتى يلامس المغزل الصفيحة، واقرأ الكم والجلبة ثم سجّل.",
         "Drag the micrometer thimble vertically to rotate it until the spindle touches the sheet, read the sleeve and thimble, then record."),
       balance:T("المس الجسم لوضعه على الكفة، وانتظر استقرار الإبرة، واقرأ قرص الميزان ثم سجّل.",
         "Tap the object onto the pan, wait for the needle to settle, read the balance dial, then record."),
       thermo:T("المس الترمومتر لإنزاله في الكأس، وانتظر استقرار العمود، واقرأ تدريجه ثم سجّل.",
         "Tap the thermometer into the beaker, wait for the column to settle, read its scale, then record."),
       cyl:T("المس الحجر لإفلاته في الأسطوانة، وانتظر استقرار سطح الماء، فالحجم هو ارتفاع المستوى عن 42 mL، ثم سجّل.",
         "Tap the stone into the cylinder, wait for the water surface to settle, for the volume is the level rise from 42 mL, then record."),
       watch:T("اضغط إفلات الكرة وشغّل ساعة الإيقاف بضغطتك لحظة الإفلات وأوقفها بضغطتك لحظة عبور البوابة البعيدة، ثم سجّل.",
         "Press release the ball, start the stopwatch with your tap at the release instant and stop it with your tap at the crossing gate, then record.")};
     next=hints[sm.key];
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(b,sm){
   return T("أنت في "+T(sm.nameAr,sm.nameEn)+": حرّك الأداة بيدك على الهدف الأول واقرأ تدريجها بعينك ثم سجّل، وبدّل المحطات من قائمة العينات في الدوك.",
     "You are at "+sm.nameEn+": move the instrument by hand over the first object, read its scale with your eye, then record, and switch stations from the dock sample popover.");},
 keypad:function(b,sm,st){
   var m=st.m;
   if(st.done>=3)return null;
   if(sm.key==="balance"&&!m.placed)return null;
   if(sm.key==="thermo"&&!m.immersed)return null;
   if(sm.key==="cyl"&&!m.dropped)return null;
   if(sm.key==="watch"&&(!m.releasedAt||!m.watchStop))return null;
   return[{title:T("قراءة "+sm.nameAr,"Reading · "+sm.nameEn),
     unit:sm.unit,min:0,max:sm.yMax,
     hint:T("اقرأ التدريج أو العرض بنفسك واكتب القراءة كما تراها، بأقل تدريج "+sm.lc+".",
       "Read the scale or display yourself and type the reading as you see it, to the least count "+sm.lc+".")}];},
 record:function(b,sm,st,api,vals){
   var m=st.m,t=st.trueV,cause=null;
   if(st.done>=3)return{refuse:T("التسجيل مرفوض الآن: هذه المحطة كاملة بأهدافها الثلاثة. بدّل المحطة من قائمة العينات في الدوك.",
     "Recording refused now: this station is complete with its three objects. Switch stations from the dock sample popover.")};
   if(sm.key==="balance"&&!m.placed)
     return{refuse:T("التسجيل مرفوض الآن: الجسم ليس على كفة الميزان فلا كتلة تُقرأ. المس الجسم لوضعه على الكفة أولًا.",
       "Recording refused now: the object is not on the balance pan, so there is no mass to read. Tap the object onto the pan first.")};
   if(sm.key==="thermo"&&!m.immersed)
     return{refuse:T("التسجيل مرفوض الآن: الترمومتر خارج الكأس فيقرأ حرارة الغرفة لا حرارة السائل. أنزله في الكأس أولًا.",
       "Recording refused now: the thermometer is out of the beaker, reading room temperature, not the liquid. Lower it into the beaker first.")};
   if(sm.key==="cyl"&&!m.dropped)
     return{refuse:T("التسجيل مرفوض الآن: الحجر لم يُفلت في الأسطوانة بعد فلا إزاحة تُقاس. المس الحجر لإفلاته أولًا.",
       "Recording refused now: the stone has not been dropped into the cylinder yet, so there is no displacement to measure. Tap the stone in first.")};
   if(sm.key==="watch"&&(!m.releasedAt||!m.watchStop))
     return{refuse:T("التسجيل مرفوض الآن: لم تُفلت الكرة وتوقف الساعة بعد فلا زمن عبور يُسجّل. أفلت الكرة وشغّل الساعة وأوقفها عند العبور أولًا.",
       "Recording refused now: you have not released the ball and stopped the watch yet, so there is no crossing time to record. Release the ball, start the watch and stop it at the crossing first.")};
   if(sm.key==="ruler"&&Math.abs(m.off)>1)cause="misalign";
   else if(sm.key==="vernier"&&m.jaw>t+0.1)cause="notouch";
   else if(sm.key==="vernier"&&m.jaw<t-0.1)cause="crush";
   else if(sm.key==="micro"&&m.open>t+0.02)cause="gap";
   else if(sm.key==="micro"&&m.open<t-0.02)cause="squeeze";
   else if((sm.key==="balance"||sm.key==="thermo"||sm.key==="cyl")
       &&!st.settled)cause="unsettled";
   else if(sm.key==="watch"&&m.watchStop<m.releasedAt+t*1000-120)
     cause="early";
   var row={obj:st.obj,reading:vals[0],dec:sm.dec,unit:sm.unit,
     counted:!cause,cause:cause};
   return{row:row};
 },
 countedText:function(row,ex,sm){
   var msg=T("سجّلت قراءة الهدف "+(row.obj+1)+" في "+T(sm.nameAr,sm.nameEn)+": "+row.reading.toFixed(sm.dec)+" "+sm.unit+"، وهي محسوبة. أهداف المحطة "+ex.gates.counted+" من 3.",
     "You recorded the reading of object "+(row.obj+1)+" at "+sm.nameEn+": "+row.reading.toFixed(sm.dec)+" "+sm.unit+", counted. Station objects "+ex.gates.counted+" of 3.");
   if(ex.ok)msg+=T(" المحطة كاملة: بدّل المحطة من قائمة العينات في الدوك.",
     " The station is complete: switch stations from the dock sample popover.");
   return msg;
 },
 excludedText:function(row,ex,sm){
   var why={
     misalign:T("طرف القضيب الأيسر غير منطبق على صفر المسطرة، فقراءتك تحمل إزاحة المحاذاة كلها. المطلوب: الطرف الأيسر على الصفر تمامًا قبل التسجيل.",
       "the bar's left end is not on the ruler zero, so your reading carries the whole alignment offset. Required: the left end exactly on zero before recording."),
     notouch:T("فك الفرجار لا يلامس وجه القطعة بعد، فقراءتك أكبر من طولها. المطلوب: لمسة خفيفة تمامًا على الوجه.",
       "the caliper jaw is not yet touching the block face, so your reading is larger than its length. Required: a just-touching contact on the face."),
     crush:T("فك الفرجار ضاغط على القطعة متجاوزًا وجهها، فقراءتك أصغر من طولها. المطلوب: التراجع حتى اللمسة الخفيفة.",
       "the caliper jaw is crushing past the block face, so your reading is smaller than its length. Required: back off to the just-touching contact."),
     gap:T("مغزل الميكرومتر لا يلامس الصفيحة بعد، فقراءتك أكبر من سماكتها. المطلوب: إغلاق المغزل حتى اللمسة.",
       "the micrometer spindle is not yet touching the sheet, so your reading is larger than its thickness. Required: close the spindle to the touch."),
     squeeze:T("مغزل الميكرومتر ضاغط على الصفيحة متجاوزًا وجهها، فقراءتك أصغر من سماكتها. المطلوب: الفتح حتى اللمسة الخفيفة.",
       "the micrometer spindle is squeezing past the sheet face, so your reading is smaller than its thickness. Required: open back to the just-touching contact."),
     unsettled:T("الأداة لم تستقر بعد حين سجّلت، فقراءتك من حركة عابرة لا من قيمة ثابتة. المطلوب: الانتظار حتى يستقر المؤشر أو العمود أو السطح تمامًا.",
       "the instrument had not settled when you recorded, so your reading came from a passing motion, not a steady value. Required: wait until the needle, column or surface is completely steady."),
     early:T("أوقفت ساعة الإيقاف قبل أن تعبر الكرة بوابة العبور، فزمنك أقصر من زمن العبور الحقيقي. المطلوب: الإيقاف لحظة العبور نفسه.",
       "you stopped the stopwatch before the ball crossed the crossing gate, so your time is shorter than the true crossing time. Required: stop at the crossing instant itself.")};
   return T("سجّلت القراءة لكنها مستبعدة من الاستخراج: ","You recorded the reading but it is excluded from the extraction: ")
     +(why[row.cause]||row.cause);
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   var groups=[{title:T("المحطة الحالية","Current station"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("أهداف محسوبة ","Counted objects ")+ex.gates.counted+"/3",
       T("أصغر تدريج ","Least count ")+sm.lc,
       T("تبديل المحطات من قائمة العينات في الدوك","Switch stations from the dock sample popover")]}];
   if(sm.key==="ruler"||sm.key==="vernier"||sm.key==="micro"){
     groups.push({title:T("ضبط الأداة بيدك","Adjust the instrument by hand"),
      options:[
        {label:T("نقرة للخلف","Nudge back"),sub:T("خطوة أصغر تدريج","One least-count step"),on:false},
        {label:T("نقرة للأمام","Nudge forward"),sub:T("خطوة أصغر تدريج","One least-count step"),on:false}],
      pick:function(i){nudge(b,sm,i===0?-1:1,api);api.snd("tap");}});
   }else if(sm.key==="balance"||sm.key==="thermo"||sm.key==="cyl"){
     groups.push({title:T("فعل المحطة","Station action"),
      options:[{label:sm.key==="balance"
          ?T("وضع الجسم على الكفة أو رفعه","Place or lift the object")
          :sm.key==="thermo"
          ?T("إنزال الترمومتر أو رفعه","Lower or lift the thermometer")
          :T("إفلات الحجر في الأسطوانة","Drop the stone into the cylinder"),
        sub:T("نفس لمس الجهاز في المشهد","The same tap on the apparatus in the scene"),on:false}],
      pick:function(){act(b,sm,api);}});
   }else if(sm.key==="watch"){
     groups.push({title:T("الكرة وساعة الإيقاف","Ball and stopwatch"),
      options:[
        {label:T("إفلات الكرة","Release the ball"),sub:T("من بوابة البدء","From the start gate"),on:false},
        {label:T("تشغيل أو إيقاف الساعة","Start or stop the watch"),sub:T("بضغطتك أنت","With your own tap"),on:false}],
      pick:function(i){
        var m=manip(sm),now=Date.now();
        if(i===0){m.releasedAt=now;m.watchStart=0;m.watchStop=0;m.watchVal=0;}
        else if(!m.watchStart){m.watchStart=now;m.watchStop=0;}
        else if(!m.watchStop){m.watchStop=now;m.watchVal=(now-m.watchStart)/1000;}
        api.paintAll();api.snd("tap");}});
   }
   return groups;
 },
 dragStart:function(b,sm,st,p){
   if(sm.key==="ruler")return p.y>=180&&p.y<=270;
   if(sm.key==="vernier")return p.y>=170&&p.y<=330;
   if(sm.key==="micro")return p.x>=330&&p.y>=120&&p.y<=280;
   return false;
 },
 dragMove:function(b,sm,st,p,api){
   var m=manip(sm);
   if(sm.key==="ruler"){
     m.off=Math.max(-8,Math.min(44,Math.round((p.x-90)/3.6)));
     api.paintAll();
   }else if(sm.key==="vernier"){
     m.jaw=Math.max(0,Math.min(56,
       Math.round(((p.x-70)/8.4)/0.05)*0.05));
     m.jaw=Math.round(m.jaw*100)/100;
     api.paintAll();
   }else if(sm.key==="micro"){
     if(b._dragY==null)b._dragY=p.y;
     var dy=p.y-b._dragY;b._dragY=p.y;
     m.open=Math.max(0,Math.min(7,
       Math.round((m.open+dy*0.004)/0.01)*0.01));
     m.open=Math.round(m.open*100)/100;
     api.paintAll();
   }
 },
 tap:function(b,sm,st,p,api){
   var m=manip(sm),now=Date.now();
   if(p.x>=470&&p.x<=526&&p.y>=404&&p.y<=452){nudge(b,sm,-1,api);return;}
   if(p.x>=606&&p.x<=662&&p.y>=404&&p.y<=452){nudge(b,sm,1,api);return;}
   if(sm.key==="balance"&&p.x>=460&&p.x<=640&&p.y>=130&&p.y<=420){
     act(b,sm,api);return;}
   if(sm.key==="thermo"&&p.x>=200&&p.x<=620&&p.y>=80&&p.y<=420){
     act(b,sm,api);return;}
   if(sm.key==="cyl"&&p.x>=280&&p.x<=620&&p.y>=100&&p.y<=420){
     act(b,sm,api);return;}
   if(sm.key==="watch"){
     if(p.x>=90&&p.x<=250&&p.y>=404&&p.y<=452){
       m.releasedAt=now;m.watchStart=0;m.watchStop=0;m.watchVal=0;
       api.paintAll();api.snd("tap");
       api.hint(T("أفلتَّ الكرة: شغّل ساعة الإيقاف بضغطتك الآن وأوقفها لحظة عبور البوابة البعيدة.",
         "You released the ball: start the stopwatch with your tap now and stop it at the crossing gate."));
       return;}
     if(p.x>=280&&p.x<=480&&p.y>=404&&p.y<=452){
       if(!m.watchStart){m.watchStart=now;m.watchStop=0;}
       else if(!m.watchStop){m.watchStop=now;
         m.watchVal=(now-m.watchStart)/1000;}
       api.paintAll();api.snd("tap");return;}
   }
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){nudge(b,sm,1,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){nudge(b,sm,-1,api);return true;}
   return false;
 },
 tick:function(b,sm,api){
   var m=manip(sm),now=Date.now(),active=false;
   if(sm.key==="balance"&&m.placed&&now-m.placedAt<2600)active=true;
   if(sm.key==="thermo"&&m.immersed&&now-m.immAt<3400)active=true;
   if(sm.key==="cyl"&&m.dropped&&now-m.dropAt<900)active=true;
   if(sm.key==="watch"&&m.releasedAt
       &&now-m.releasedAt<st0(sm)*1000+600)active=true;
   if(active){api.paintState();return true;}
   return false;
   function st0(s){return s.trueV[curObj(s)];}
 },
 sortRows:function(rows){rows.sort(function(a,b){return a.obj-b.obj;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.obj+1,r.reading];});},
 reportCols:{obj:["الهدف","Object"],
   reading:["القراءة","Reading"]},
 meta:function(sm,ex){return{station:sm.key,
   objects:ex.gates.counted,meanExt:ex.mean!=null?+ex.mean.toFixed(2):null};}
};
/* after a counted row the next object starts with its own
   instrument position; the engine pushes the row, so wrap the
   record to reset the manipulation for the next object */
var baseRecord=spec.record;
spec.record=function(b,sm,st,api,vals){
  var res=baseRecord(b,sm,st,api,vals);
  if(res.row&&res.row.counted&&res.row.obj<2)
    resetManip(sm,res.row.obj+1);
  return res;
};
window.ORB_ELEC_ENGINE(spec);
})();
