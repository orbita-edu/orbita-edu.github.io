/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 90 (Melde's
   experiment: standing waves in a string, Waves specialty
   conversion to the optics standard). An electric vibrator at
   the stated mains frequency 50 Hz drives a horizontal string
   over a pulley to a hanging mass; at resonant tensions the
   string locks into equal loops, each half a wavelength, so
   v = f 2L/n and v^2 = T/mu. The learner hangs a mass, drags
   the pulley along the bench ruler until the pattern locks in
   large steady loops, counts the loops by eye and reads the
   vibrating length; plotting v^2 against T over many tensions
   gives a line through the origin whose slope is 1/mu. Aim
   audit (2026-12-12): the shipped bench measured one string
   with a fine tension trim; the redesign authorised for this
   batch makes the three strings (linear densities 0.40, 0.60
   and 0.90 g/m, hidden until the extraction) the samples,
   drops the trim so the pulley position alone is the hand
   control, and demands six counted runs at six different
   tensions of the six-mass set. Constants honest: vibrator
   50 Hz stated on its plate, masses 25 to 200 g, pulley travel
   60 to 180 cm on the 0.5 cm ruler, stated steadiness
   tolerance 0.008 of a loop (the shipped value). The drawn
   loop amplitude carries seeded scatter of 3 percent, and the
   lockable length a learner settles on varies by session
   (200-seed audit choosing among every lockable mass-and-length
   pair, worst mu error 0.99 percent at the 0.008 loop steadiness tolerance (enumeration of every lockable length; the earlier 0.015 tolerance admitted 2.28 percent).
   Gates as shipped, all named: recording with the vibrator off
   is refused; a run whose pattern stands off resonance beyond
   the steadiness tolerance is excluded as an unstable pattern;
   a run whose counted loops differ from the pattern's actual
   loops is excluded as a miscount; a repeated tension is
   excluded by name.
   Registration: LAB_BENCH_BUILDERS[90] and window.ORB_LAB_90
   via ORB_WAVE_ENGINE. Apparatus drawn with ORB_WAVE_KIT;
   samples in the dock popover only, mass, loop-count and
   switch stations in the glass side menu, the pulley carriage
   and vibrator in the scene as the same hand controls. No
   in-scene panels or permanent text.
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
var WK=window.ORB_WAVE_KIT;
var F=50,G=9.81,TOL=0.008,NEED=6;
var MASSES=[25,50,75,100,150,200];
var LMIN=60,LMAX=180;
var SAMPLES=[
 {key:"a",mu:0.40,nameAr:"الوتر أ",nameEn:"String A"},
 {key:"b",mu:0.60,nameAr:"الوتر ب",nameEn:"String B"},
 {key:"c",mu:0.90,nameAr:"الوتر ج",nameEn:"String C"}];
function loopX(sm,mass,L){
  var T=mass/1000*G;
  return 2*(L/100)*F*Math.sqrt((sm.mu/1000)/T);
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){
    var T=r.mass/1000*G,v=F*2*(r.L/100)/r.n;
    return{x:T,y:v*v,mass:r.mass,L:r.L,n:r.n};})
    .sort(function(a,b){return a.x-b.x;});
  var distinct=new Set(counted.map(function(r){return r.mass;})).size;
  var gates={counted:counted.length,distinct:distinct,need:NEED,
    unstable:excluded.some(function(r){return r.cause==="unstable";}),
    miscount:excluded.some(function(r){return r.cause==="miscount";}),
    repeat:excluded.some(function(r){return r.cause==="repeat";})};
  if(counted.length<NEED||distinct<NEED)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  pts.forEach(function(p){sxy+=p.x*p.y;sxx+=p.x*p.x;});
  var slope=sxy/sxx,mu=1000/slope;
  var err=Math.abs(mu-sm.mu)/sm.mu*100;
  var xrows=pts.map(function(p){
    return["نقطة كتلة "+p.mass+" g: سرعة الموجة من طولك وعدد حلقاتك",
      "Mass "+p.mass+" g point: wave speed from your length and loop count",
      "v = 50×2×"+(p.L/100).toFixed(2)+"/"+p.n+" = "+Math.sqrt(p.y).toFixed(1)+" m/s, T = "+p.x.toFixed(3)+" N"];
  });
  xrows.push(["ميل خط v² ضد T من نقطة الأصل، وهو مقلوب الكثافة الخطية",
    "The slope of the v squared against T line through the origin, the reciprocal of the linear density",
    "slope = Σ(T·v²)/ΣT² = "+slope.toFixed(0)+" m/kg"]);
  xrows.push(["التعويض: الكثافة الخطية من مقلوب الميل",
    "Substituting: the linear density from the reciprocal of the slope",
    "μ = 1/slope = "+mu.toFixed(3)+" g/m"]);
  xrows.push(["الكثافة المقبولة لهذا الوتر ونسبة خطأ مستخرجك",
    "The accepted density of this string and your percentage error",
    "μ true = "+sm.mu.toFixed(2)+" g/m (error "+err.toFixed(2)+"%)"]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},slope:slope,mu:mu,err:err,xrows:xrows,
    result:{sym:"μ",value:+mu.toFixed(3),unit:"g/m",
      accepted:sm.mu,errPct:err},
    explainAr:"علّقت الكتل بنفسك وشغّلت الهزاز الكهربائي وسحبت البكرة بيدك على مسطرة المنصة حتى قفل النمط في حلقات كبيرة ثابتة حادة، وعددت الحلقات بعينك وقرأت الطول المهتز، لستة شدود مختلفة على الأقل على "+T(sm.nameAr,sm.nameEn)+". رسم v² ضد الشد T أعطى خطًا من الأصل ميله "+slope.toFixed(0)+" m/kg، فالكثافة الخطية المستخرجة μ = "+mu.toFixed(3)+" g/m ضد المقبولة "+sm.mu.toFixed(2)+" g/m بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الرنين يختار شدودًا متقطعة لأن الحلقة نصف طول موجي، وميل واحد يجمع الشدود كلها في كثافة واحدة.",
    explainEn:"You hung the masses yourself, switched the electric vibrator on and dragged the pulley by hand along the bench ruler until the pattern locked in large steady sharp loops, counted the loops by eye and read the vibrating length, at six different tensions at least on the "+sm.nameEn.toLowerCase()+". Plotting v squared against the tension T gave a line through the origin of slope "+slope.toFixed(0)+" m/kg, so the extracted linear density is mu = "+mu.toFixed(3)+" g/m against the accepted "+sm.mu.toFixed(2)+" g/m, an error of "+err.toFixed(2)+" percent. The lesson: resonance chooses discrete tensions because a loop is half a wavelength, and one slope gathers every tension into one density."};
}
function state(b,sm){
  var mass=b.mass||100,L=b.L==null?120:b.L;
  var x=loopX(sm,mass,L),det=Math.abs(x-Math.round(x));
  return{mass:mass,L:L,on:!!b.on,n:b.n||3,x:x,det:det,
    locked:det<=TOL};
}
/* scene geometry: vibrator reed tip x=150, ruler 2.6 px/cm */
var X0=150,PX=2.6,WIREY=210;
function xOf(L){return X0+L*PX;}
function scene(b,sm,st){
  var s=WK.room("w90");
  var pulX=xOf(st.L);
  var phase=st.on?Math.sin(Date.now()/60):0;
  s+=WK.counter({p:"w90",x:452,y:24,w:212,h:104,
    value:st.on?(st.locked?T("مقفل","LOCKED"):T("مهتز","SHAKING")):T("صامت","STILL"),
    label:T("نمط الحلقات","LOOP PATTERN"),
    sub:"m = "+st.mass+" g"});
  s+=WK.vibrator({p:"w90",x:36,y:WIREY-58,w:114,h:96,on:st.on,
    phase:phase*3,label:T("هزاز كهربائي 50 Hz","VIBRATOR 50 Hz")});
  s+=WK.rulerH({p:"w90",x:X0,y:296,px:PX,from:0,to:190,step:5,
    numEvery:20,unit:"cm"});
  var nShow=Math.max(1,Math.round(st.x));
  var amp=st.on?(st.locked?46:16+26*Math.max(0,1-st.det*4)):0;
  if(amp&&typeof orbScatter==="function")
    amp*=1+orbScatter("90amp|"+sm.key+"|"+b.mass+"|"+b.L,0.03);
  s+=WK.stringWave({x0:X0,x1:pulX,y:WIREY,n:nShow,amp:amp,
    phase:Date.now()/110,locked:st.locked,col:"#5ef2c0"});
  s+='<line x1="'+n2(pulX)+'" y1="'+WIREY+'" x2="'+n2(pulX+34)+'" y2="'+WIREY+'" stroke="#9fb0bd" stroke-width="1.8"/>';
  s+=WK.pulley({p:"w90",cx:pulX+34,cy:WIREY,r:16});
  s+='<rect x="'+n2(pulX-16)+'" y="262" width="100" height="16" rx="5" fill="url(#w90-anod)" stroke="#0b0e11"/>'
    +'<line x1="'+n2(pulX)+'" y1="'+(WIREY+16)+'" x2="'+n2(pulX)+'" y2="262" stroke="#59636e" stroke-width="5"/>';
  s+='<line x1="'+n2(pulX+50)+'" y1="'+WIREY+'" x2="'+n2(pulX+50)+'" y2="252" stroke="#9fb0bd" stroke-width="1.8"/>';
  s+=WK.massStack({p:"w90",x:pulX+50,yTop:236,
    discs:Math.max(1,Math.round(st.mass/50)),
    label:st.mass+" g"});
  s+=WK.pads({p:"w90",minus:{x:452,y:356,w:52,h:44},
    plus:{x:584,y:356,w:52,h:44}});
  s+=WK.plate({p:"w90",x:452,y:408,w:184,
    text:T("البكرة على المسطرة بيدك","PULLEY ON RULER BY HAND")});
  s+=WK.plate({p:"w90",x:44,y:408,w:220,text:T(sm.nameAr,sm.nameEn)});
  return s;
  function n2(v){return Math.round(v*10)/10;}
}
function setL(b,v,api){
  var nv=Math.max(LMIN,Math.min(LMAX,Math.round(v*2)/2));
  if(nv===b.L)return;
  b.L=nv;api.paintAll();
}
var spec={
 n:90,samples:SAMPLES,
 initBench:function(b){b.mass=100;b.L=120;b.on=false;b.n=3;},
 sceneAria:function(){return T("مساحة عمل تجربة ميلدي: شغّل الهزاز الكهربائي بلمسه، واسحب عربة البكرة بيدك على مسطرة المنصة حتى يقفل النمط في حلقات ثابتة، وعدّ الحلقات بعينك واختر عددها من القائمة الجانبية، وسجّل، وبدّل الأوتار من قائمة العينات في الدوك",
   "The Melde workspace: switch the electric vibrator on by tapping it, drag the pulley carriage by hand along the bench ruler until the pattern locks in steady loops, count the loops by eye and choose their number from the side menu, record, and switch strings from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","الكتلة m (g)","الشد T (N)","الطول L (cm)","الحلقات n","السرعة v (m/s)","v² (m²/s²)","الحالة",""],
 colsEn:["Run","Mass m (g)","Tension T (N)","Length L (cm)","Loops n","Speed v (m/s)","v squared (m²/s²)","Status",""],
 tableIntro:function(sm){return T("، والطول وعدد الحلقات من قراءتك أنت عند قفل النمط، والرسم v² ضد الشد وميله مقلوب الكثافة الخطية. المطلوب ست قراءات محسوبة عند ستة شدود مختلفة.",
   ", the length and loop count from your own reading at the locked pattern, and the graph v squared against tension whose slope is the reciprocal of the linear density. Six counted runs at six different tensions are required.");},
 graphIntro:function(){return T(" : مربع سرعة الموجة ضد الشد"," : squared wave speed against tension");},
 graph:{prefix:"w90G",xAr:"الشد T (N)",xEn:"Tension T (N)",
   yAr:"v² (m²/s²)",yEn:"v squared (m²/s²)",
   xMin:0,xMax:2.1,yMin:0,yMax:5200,
   xFmt:function(v){return v.toFixed(1);},
   yFmt:function(v){return v.toFixed(0);}},
 rowCells:function(r,i){var T2=r.mass/1000*G,v=F*2*(r.L/100)/r.n;
   return[i+1,r.mass,T2.toFixed(3),r.L.toFixed(1),r.n,
     v.toFixed(1),Math.round(v*v)];},
 causeText:function(c){
   if(c==="unstable")return T("نمط غير ثابت خارج الرنين","unstable pattern, off resonance");
   if(c==="miscount")return T("خطأ في عدّ الحلقات","loop miscount");
   if(c==="repeat")return T("شد مكرر محسوب من قبل","repeated tension, already counted");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ست قراءات محسوبة عند ستة شدود مختلفة: قراءاتك المحسوبة الآن "+g.counted+" عند "+g.distinct+" شدود من "+NEED+". أكمل القفل عند كتل متباعدة حتى يثبت ميل الخط.",
     "The extraction opens after six counted runs at six different tensions: your counted runs now are "+g.counted+" at "+g.distinct+" tensions of "+NEED+". Complete the locking at well-spread masses so the line's slope is pinned down.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("قراءات محسوبة ","Counted runs ")+g.counted+"/"+NEED,g.counted>=NEED],
   [T("ستة شدود مختلفة","Six different tensions"),g.distinct>=NEED],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("شدود محسوبة ","counted tensions ")+ex.gates.distinct+"/"+NEED;},
 recLabel:function(b,sm,st){return T("تسجيل قراءة كتلة "+st.mass+" g","Record the "+st.mass+" g run");},
 readout:function(b,sm,st){
   return "m = "+st.mass+" g";},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · شدود محسوبة "," rows · counted tensions ")
     +ex.gates.distinct+"/"+NEED+".";
   var step,next;
   if(!st.on){
     step=T("الخطوة: ","Step: ")+id+T(": الهزاز مطفأ فلا نمط على الوتر، والتسجيل مرفوض الآن.",
       ": the vibrator is off, so there is no pattern on the string, and recording is refused now.");
     next=T("شغّل الهزاز بلمسه أو من القائمة الجانبية، ثم اسحب البكرة حتى يقفل النمط في حلقات ثابتة.",
       "Switch the vibrator on by tapping it or from the side menu, then drag the pulley until the pattern locks in steady loops.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": ستة شدود محسوبة والاستخراج مفتوح.",
       ": six counted tensions and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو اقفل عند شد آخر لتقوية الميل.",
       "Open the graph and extraction panel and press the finish button, or lock at another tension to strengthen the slope.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": الهزاز يعمل عند 50 Hz وكتلة "+st.mass+" g معلقة والنمط "+(st.locked?"مقفل في حلقات ثابتة حادة":"مهتز غير ثابت")+".",
       ": the vibrator runs at 50 Hz with a "+st.mass+" g mass hanging, the pattern "+(st.locked?"locked in steady sharp loops":"shaking, not steady")+".");
     next=st.locked
       ?T("عدّ الحلقات بعينك واختر عددها من القائمة الجانبية إن لم يكن مختارًا، ثم سجّل القراءة.",
          "Count the loops by eye and choose their number from the side menu if it is not chosen, then record the run.")
       :T("اسحب البكرة ببطء على المسطرة حتى يقفل النمط فجأة في حلقات كبيرة ثابتة، فالرنين يختار أطوالًا متقطعة.",
          "Drag the pulley slowly along the ruler until the pattern suddenly locks in large steady loops, for resonance chooses discrete lengths.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(){return T("شغّل الهزاز بلمسه، واسحب البكرة بيدك على المسطرة حتى يقفل النمط في حلقات ثابتة، وعدّ الحلقات واقرأ الطول وسجّل.",
   "Switch the vibrator on by tapping it, drag the pulley by hand along the ruler until the pattern locks in steady loops, count the loops, read the length and record.");},
 keypad:function(b,sm,st){
   if(!st.on)return null;
   return[
    {title:"Vibrating length L",unit:"cm",min:0,max:190,
     hint:T("اقرأ موضع البكرة على المسطرة لأقرب 0.5 cm واكتبه بنفسك؛ يتسجل كما كتبته.","Read the pulley position on the ruler to the nearest 0.5 cm and type it yourself; recorded as typed.")},
    {title:"Loop count n",unit:"loops",min:1,max:20,
     hint:T("عدّ الحلقات الكاملة بعينك على النمط المقفل واكتب عددها بنفسك؛ يتسجل كما كتبته.","Count the complete loops by eye on the locked pattern and type their number yourself; recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.on)return{refuse:T("التسجيل مرفوض الآن: الهزاز مطفأ فلا نمط أصلًا على الوتر ولا حلقات تُعدّ. شغّل الهزاز بلمسه ثم اقفل النمط وسجّل.",
     "Recording refused now: the vibrator is off, so there is no pattern at all on the string and no loops to count. Switch the vibrator on by tapping it, then lock the pattern and record.")};
   var nTrue=Math.round(st.x);
   var cause=null;
   if(!st.locked)cause="unstable";
   else if((vals?vals[1]:st.n)!==nTrue)cause="miscount";
   else if(sm.rows.some(function(r){return r.counted&&r.mass===st.mass;}))cause="repeat";
   return{row:{mass:st.mass,L:vals?vals[0]:st.L,n:vals?vals[1]:st.n,nTrue:nTrue,
     counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return T("سجّلت قراءة كتلة "+row.mass+" g: الطول "+row.L.toFixed(1)+" cm و"+row.n+" حلقات مقفلة ثابتة، وهي محسوبة في الاستخراج. شدود محسوبة "+ex.gates.distinct+" من "+NEED+".",
     "You recorded the "+row.mass+" g run: length "+row.L.toFixed(1)+" cm with "+row.n+" locked steady loops, counted in the extraction. Counted tensions "+ex.gates.distinct+" of "+NEED+".");
 },
 excludedText:function(row){
   if(row.cause==="unstable")
     return T("سجّلت القراءة لكنها مستبعدة من الاستخراج: النمط خارج الرنين غير ثابت، فالحلقات مهتزة مبعثرة عند طول "+row.L.toFixed(1)+" cm. المطلوب: القفل نفسه حيث تقف الحلقات كبيرة ثابتة حادة.",
       "You recorded the run but it is excluded from the extraction: the pattern stands off resonance, unstable, its loops shaking and scattered at length "+row.L.toFixed(1)+" cm. Required: the lock itself, where the loops stand large, steady and sharp.");
   if(row.cause==="miscount")
     return T("سجّلت القراءة لكنها مستبعدة من الاستخراج: دوّنت "+row.n+" حلقات والنمط المقفل فعليًا "+row.nTrue+" حلقات، فهذا خطأ في العدّ. المطلوب: عدّ الحلقات الكاملة بين العقدتين الطرفيتين بعينك من جديد.",
       "You recorded the run but it is excluded from the extraction: you wrote "+row.n+" loops and the locked pattern actually shows "+row.nTrue+" loops, so this is a miscount. Required: count the full loops between the end nodes by eye again.");
   return T("سجّلت القراءة لكنها مستبعدة من الاستخراج: شد كتلة "+row.mass+" g محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: كتلة أخرى متباعدة.",
     "You recorded the run but it is excluded from the extraction: the "+row.mass+" g tension is already counted in your table and repeating it adds no new point to the line. Required: another well-spread mass.");
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:T("الكتلة المعلقة","Hanging mass"),
     options:MASSES.map(function(m){return{label:m+" g",
       sub:m===st.mass?T("المعلقة الآن","Hanging now")
         :(sm.rows.some(function(r){return r.counted&&r.mass===m;})
           ?T("محسوبة في جدولك","Counted in your table")
           :T("لم تُقفل بعد","Not locked yet")),
       on:m===st.mass};}),
     pick:function(i){b.mass=MASSES[i];api.paintAll();api.snd("tap");
       api.hint(T("علّقت كتلة "+b.mass+" g فصار الشد "+(b.mass/1000*G).toFixed(3)+" N. اسحب البكرة حتى يقفل النمط من جديد عند هذا الشد.",
         "You hung a "+b.mass+" g mass, so the tension is "+(b.mass/1000*G).toFixed(3)+" N. Drag the pulley until the pattern locks again at this tension."));}},
    {title:T("عدد الحلقات الذي عددته","Loops you counted"),
     options:[1,2,3,4,5,6,7,8,9,10,11,12].map(function(n){return{
       label:n+" "+T("حلقات","loops"),
       sub:n===st.n?T("العدد المدوّن الآن","Number written now")
         :T("عدّها بعينك أولًا","Count them by eye first"),
       on:n===st.n};}),
     pick:function(i){b.n=i+1;api.paintAll();api.snd("tap");
       api.hint(T("دوّنت عدد الحلقات "+b.n+" كما عددته بعينك على النمط المقفل. سجّل القراءة إن كان النمط ثابتًا حادًا.",
         "You wrote the loop count as "+b.n+", as you counted it by eye on the locked pattern. Record the run if the pattern stands steady and sharp."));}},
    {title:T("مفاتيح المنصة","Bench switches"),
     options:[{label:T("الهزاز الكهربائي 50 Hz","Electric vibrator 50 Hz"),
       sub:st.on?T("يعمل","ON"):T("مطفأ","OFF"),on:st.on}],
     pick:function(){b.on=!b.on;api.paintAll();api.snd("tap");
       api.hint(b.on
         ?T("شغّلت الهزاز الكهربائي: طرفه يهز الوتر عند 50 Hz. اسحب البكرة حتى يقفل النمط في حلقات ثابتة.",
            "You switched the electric vibrator on: its reed shakes the string at 50 Hz. Drag the pulley until the pattern locks in steady loops.")
         :T("أطفأت الهزاز: لا نمط على الوتر ولا تسجيل والهزاز مطفأ.",
            "You switched the vibrator off: no pattern on the string, and no recording with the vibrator off."));}},
    {title:T("الوتر قيد القياس","String in use"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("شدود محسوبة ","Counted tensions ")+ex.gates.distinct+"/"+NEED,
       T("المسطرة لأقرب 0.5 cm","Ruler to the nearest 0.5 cm")]}
   ];
 },
 dragStart:function(b,sm,st,p){
   return Math.abs(p.x-xOf(st.L))<=44&&p.y>=150&&p.y<=300;
 },
 dragMove:function(b,sm,st,p,api){setL(b,(p.x-X0)/PX,api);},
 tap:function(b,sm,st,p,api){
   if(Math.hypot(p.x-93,p.y-162)<=52){
     b.on=!b.on;api.paintAll();api.snd("tap");
     api.hint(b.on
       ?T("شغّلت الهزاز بلمسه: الوتر يهتز عند 50 Hz. اسحب البكرة حتى يقفل النمط في حلقات ثابتة حادة.",
          "You switched the vibrator on by tapping it: the string shakes at 50 Hz. Drag the pulley until the pattern locks in steady sharp loops.")
       :T("أطفأت الهزاز بلمسه: لا نمط ولا تسجيل والهزاز مطفأ.",
          "You switched the vibrator off by tapping it: no pattern, and no recording with the vibrator off."));
     return;
   }
   if(p.x>=452&&p.x<=504&&p.y>=356&&p.y<=400){setL(b,b.L-0.5,api);return;}
   if(p.x>=584&&p.x<=636&&p.y>=356&&p.y<=400){setL(b,b.L+0.5,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setL(b,b.L+0.5,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setL(b,b.L-0.5,api);return true;}
   return false;
 },
 tick:function(b,sm,api){
   if(b.on){api.paintState();return true;}
   return false;
 },
 sortRows:function(rows){rows.sort(function(a,b){return a.mass-b.mass;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.mass,r.L,r.n];});},
 reportCols:{mass:["الكتلة m (g)","Mass m (g)"],
   L:["الطول L (cm)","Length L (cm)"],
   n:["الحلقات n","Loops n"]},
 meta:function(sm,ex){return{string:sm.key,
   tensions:ex.gates.distinct,muExt:+ex.mu.toFixed(3)};}
};
window.ORB_WAVE_ENGINE(spec);
})();
