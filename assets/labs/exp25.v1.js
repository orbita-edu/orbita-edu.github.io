/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 25 (Waves and Sound:
   the resonance tube, Waves specialty conversion to the optics
   standard). A tuning fork held over a closed-end air column
   resonates when the column length is an odd multiple of a
   quarter wavelength, so the first two resonance lengths obey
   L2 - L1 = lambda/2 and lambda = 2(L2 - L1); plotting lambda
   against 1/f for many forks gives a line through the origin
   whose slope is the speed of sound in air at the bench
   temperature. Aim audit (2026-12-12): the shipped bench hunted
   two lengths for three forks and averaged; the redesign
   authorised for this batch makes the three bench temperatures
   (20, 25 and 30 degrees C, stated on the thermometer) the
   samples, demands six counted forks of the six on the tray
   (ten hunted lengths), and extracts the speed from the slope.
   Constants honest: v = 331.3 + 0.606 T (the Kundt bench's own
   relation), forks 256 to 512 Hz, column 5 to 110 cm on a
   0.5 cm grid, sound level meter 52 dB background peaking near
   88 dB at the resonances with seeded scatter of 0.5 dB at the
   1 dB granularity (200-seed audit over all three temperatures, worst slope
   error 0.37 percent; see the batch report).
   PEAK GATE: unchanged from the shipped bench, by Mohamed's
   pending decision - captures count wherever the learner takes
   them, no peak-validity exclusion is added or removed. The
   only refusals are the shipped ones: recording or capturing
   while the drain tap is open and the level is moving, and
   recording before both lengths are captured; a repeated fork
   is excluded by name, as on every converted bench.
   Registration: LAB_BENCH_BUILDERS[25] and window.ORB_LAB_25
   via ORB_WAVE_ENGINE. Apparatus drawn with ORB_WAVE_KIT;
   samples in the dock popover only, fork and capture stations
   in the glass side menu, the water level, drain tap, fork and
   capture pads in the scene as the same hand controls. No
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
var FORKS=[256,288,320,384,440,512];
var LMIN=5,LMAX=110,NEED=6;
var SAMPLES=[
 {key:"a",tempC:20,nameAr:"حرارة المنصة 20 °C",nameEn:"Bench temperature 20 °C"},
 {key:"b",tempC:25,nameAr:"حرارة المنصة 25 °C",nameEn:"Bench temperature 25 °C"},
 {key:"c",tempC:30,nameAr:"حرارة المنصة 30 °C",nameEn:"Bench temperature 30 °C"}];
function vAcc(sm){return 331.3+0.606*sm.tempC;}
function trueLengths(sm,f){var lam=vAcc(sm)/f*100;return{L1:lam/4,L2:3*lam/4};}
function levelDb(sm,f,L){
  var t=trueLengths(sm,f);
  var base=52+36*Math.exp(-Math.pow((L-t.L1)/2.2,2))
    +34*Math.exp(-Math.pow((L-t.L2)/2.2,2));
  var sc=(typeof orbScatter==="function")
    ?orbScatter("25|"+sm.key+"|"+f+"|"+L,0.5):0;
  return Math.round(base+sc);
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var pts=counted.map(function(r){
    return{x:1/r.f,y:2*(r.L2-r.L1)/100,f:r.f};})
    .sort(function(a,b){return a.x-b.x;});
  var distinct=new Set(counted.map(function(r){return r.f;})).size;
  var gates={distinct:distinct,need:NEED,
    repeat:excluded.some(function(r){return r.cause==="repeat";})};
  if(distinct<NEED)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  pts.forEach(function(p){sxy+=p.x*p.y;sxx+=p.x*p.x;});
  var slope=sxy/sxx,err=Math.abs(slope-vAcc(sm))/vAcc(sm)*100;
  var xrows=pts.map(function(p,i){
    var r=counted.filter(function(q){return q.f===p.f;})[0];
    return["نقطة الشوكة "+p.f+" Hz: الطول الموجي من فرق طوليك",
      "Fork "+p.f+" Hz point: wavelength from your length difference",
      "λ = 2("+r.L2.toFixed(1)+" − "+r.L1.toFixed(1)+") cm = "+p.y.toFixed(3)+" m"];
  });
  xrows.push(["ميل خط λ ضد 1/f من نقطة الأصل، وهو سرعة الصوت نفسها",
    "The slope of the lambda against 1/f line through the origin, the speed of sound itself",
    "slope = Σ((1/f)·λ)/Σ(1/f)² = "+slope.toFixed(1)+" m/s"]);
  xrows.push(["التعويض: سرعتك المستخرجة عند حرارة "+sm.tempC+" °C",
    "Substituting: your extracted speed at "+sm.tempC+" °C",
    "v = slope = "+slope.toFixed(1)+" m/s"]);
  xrows.push(["السرعة المقبولة عند هذه الحرارة ونسبة خطأ مستخرجك",
    "The accepted speed at this temperature and your percentage error",
    "v = 331.3 + 0.606×"+sm.tempC+" = "+vAcc(sm).toFixed(1)+" m/s (error "+err.toFixed(2)+"%)"]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:slope,inter:0},slope:slope,err:err,xrows:xrows,
    result:{sym:"v",value:+slope.toFixed(1),unit:"m/s",
      accepted:+vAcc(sm).toFixed(1),errPct:err},
    explainAr:"اصطدت بنفسك طولي الرنين الأول والثاني لست شوكات على الأقل عند حرارة "+sm.tempC+" °C بمراقبة قمة مقياس مستوى الصوت وأنت تحرك مستوى الماء بيدك، وحسبت لكل شوكة الطول الموجي من ضعف الفرق بين طوليك، فرسم λ ضد 1/f أعطى خطًا من الأصل ميله "+slope.toFixed(1)+" m/s وهو سرعة الصوت المستخرجة، ضد المقبولة "+vAcc(sm).toFixed(1)+" m/s بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الفرق بين رنينين متتاليين نصف طول موجي دائمًا، فطريقة الفرق تلغي أي خطأ ثابت في موضع الصفر، وميل الخط يجمع الشوكات كلها في قياس واحد.",
    explainEn:"You hunted the first and second resonance lengths of at least six forks yourself at "+sm.tempC+" °C, watching the sound level meter peak as you moved the water level by hand, computed each fork's wavelength as twice the difference of your two lengths, and plotting lambda against 1/f gave a line through the origin whose slope, "+slope.toFixed(1)+" m/s, is your extracted speed of sound, against the accepted "+vAcc(sm).toFixed(1)+" m/s, an error of "+err.toFixed(2)+" percent. The lesson: successive resonances always differ by half a wavelength, so the difference method cancels any fixed zero error, and the slope gathers every fork into one measurement."};
}
function state(b,sm){
  var f=b.fork||288,L=b.L==null?30:b.L;
  var countedF=sm.rows.filter(function(r){return r.counted;})
    .map(function(r){return r.f;});
  var next=FORKS.filter(function(x){return countedF.indexOf(x)<0;})[0];
  return{f:f,L:L,db:levelDb(sm,f,L),tapOpen:!!b.tapOpen,
    cap1:sm.cap1,cap2:sm.cap2,next:next,
    sounding:!!(b.struckAt&&Date.now()-b.struckAt<6000)};
}
/* scene geometry: tube mouth datum y=64, 3.0 px per cm */
var GY=64,PX=3.0;
function yOf(L){return GY+L*PX;}
function scene(b,sm,st){
  var s=WK.room("w25");
  var wy=yOf(st.L);
  s+=WK.meterAnalog({p:"w25",x:486,y:26,w:208,h:150,
    value:Math.max(40,Math.min(100,st.db))-40,max:60,
    label:T("مقياس مستوى الصوت","SOUND LEVEL"),
    sub:st.db+" dB"});
  s+=WK.thermometer({p:"w25",x:672,y:206,h:150,tempC:sm.tempC,
    label:sm.tempC+" °C"});
  s+=WK.stand({p:"w25",x:392,y:52,h:342});
  s+='<rect x="300" y="86" width="94" height="8" rx="3" fill="url(#w25-anod)" stroke="#0b0e11"/>';
  s+=WK.tank({p:"w25",x:196,y:96,w:150,h:298,waterY:wy});
  s+=WK.glassTubeV({p:"w25",x:238,y:GY,w:66,h:330,waterY:wy});
  s+=WK.rulerV({p:"w25",x:166,y:GY,pxCm:PX,cmMax:110});
  s+='<line x1="182" y1="'+n2(wy)+'" x2="238" y2="'+n2(wy)+'" stroke="#f0b93e" stroke-width="2"/>';
  s+='<text x="196" y="'+n2(wy-7)+'" font-size="11" font-weight="800" fill="#f0b93e" stroke="#14181d" stroke-width="3" paint-order="stroke" dir="ltr">L</text>';
  if(st.cap1!=null)s+='<line x1="304" y1="'+n2(yOf(st.cap1))+'" x2="330" y2="'+n2(yOf(st.cap1))+'" stroke="#2dd4a7" stroke-width="2.4"/><text x="334" y="'+n2(yOf(st.cap1)+4)+'" font-size="11" font-weight="800" fill="#2dd4a7" stroke="#14181d" stroke-width="3" paint-order="stroke" dir="ltr">L1</text>';
  if(st.cap2!=null)s+='<line x1="304" y1="'+n2(yOf(st.cap2))+'" x2="330" y2="'+n2(yOf(st.cap2))+'" stroke="#f0b93e" stroke-width="2.4"/><text x="334" y="'+n2(yOf(st.cap2)+4)+'" font-size="11" font-weight="800" fill="#f0b93e" stroke="#14181d" stroke-width="3" paint-order="stroke" dir="ltr">L2</text>';
  var vib=st.sounding?1.6*Math.sin(Date.now()/28):0;
  s+=WK.fork({p:"w25",x:271,y:6,h:52,vib:vib,
    label:st.f+" Hz"});
  s+=WK.tapValve({p:"w25",x:368,y:330,open:st.tapOpen});
  s+=WK.plate({p:"w25",x:316,y:404,w:104,text:T("صنبور التصريف","DRAIN TAP")});
  s+=WK.capturePad({p:"w25",x:428,y:300,w:104,h:44,
    label:T("التقاط L1","Capture L1"),on:st.cap1!=null});
  s+=WK.capturePad({p:"w25",x:540,y:300,w:104,h:44,
    label:T("التقاط L2","Capture L2"),on:st.cap2!=null});
  s+=WK.pads({p:"w25",minus:{x:440,y:362,w:52,h:44},
    plus:{x:560,y:362,w:52,h:44}});
  s+=WK.plate({p:"w25",x:428,y:414,w:184,
    text:T("مستوى الماء بيدك","WATER LEVEL BY HAND")});
  return s;
  function n2(v){return Math.round(v*10)/10;}
}
function setL(b,v,api){
  var nv=Math.max(LMIN,Math.min(LMAX,Math.round(v*2)/2));
  if(nv===b.L)return;
  b.L=nv;api.paintAll();
}
function capture(b,sm,which,api){
  var st=state(b,sm);
  if(st.tapOpen){
    api.hint(T("الالتقاط مرفوض الآن: الصنبور مفتوح ومستوى الماء يهبط، فالطول الواقف متحرك وليس طول رنين. أغلق الصنبور بلمس مقبضه عند القمة ليثبت المستوى ثم التقط.",
      "Capture refused now: the tap is open and the water level is falling, so the standing length is moving and is not a resonance length. Close the tap by tapping its handle at the peak to hold the level, then capture."));
    api.snd("reject");return;
  }
  if(which===1)sm.cap1=st.L;else sm.cap2=st.L;
  api.paintAll();api.snd("tap");
  api.hint(T("التقطت "+(which===1?"L1":"L2")+" عند علامته على المسطرة لشوكة "+st.f+" Hz. "+
    (sm.cap1!=null&&sm.cap2!=null?"الطولان ملتقطان: سجّل صف الشوكة واكتب الطولين كما قرأتهما على المسطرة."
      :"اصطد الرنين الآخر والتقطه ثم سجّل الصف."),
    "You captured "+(which===1?"L1":"L2")+" at its mark on the ruler for the "+st.f+" Hz fork. "+
    (sm.cap1!=null&&sm.cap2!=null?"Both lengths are captured: record the fork row and type both lengths as you read them on the ruler."
      :"Hunt the other resonance, capture it, then record the row.")));
}
var spec={
 n:25,samples:SAMPLES,
 init:function(b,sm){sm.cap1=null;sm.cap2=null;},
 initBench:function(b){b.fork=288;b.L=30;b.tapOpen=false;b.struckAt=0;},
 onSwitch:function(b,sm){b.tapOpen=false;},
 sceneAria:function(){return T("مساحة عمل أنبوبة الرنين: اسحب مستوى الماء بيدك على الأنبوبة أو افتح صنبور التصريف ليراقب المقياس القمم، والمس الشوكة لضربها، والتقط طولي الرنين من وسادتي الالتقاط أو القائمة الجانبية، وسجّل صف الشوكة، وبدّل حرارة المنصة من قائمة العينات في الدوك",
   "The resonance tube workspace: drag the water level by hand on the tube or open the drain tap and watch the meter for the peaks, tap the fork to strike it, capture the two resonance lengths from the capture pads or the side menu, record the fork row, and switch the bench temperature from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","الشوكة f (Hz)","الرنين الأول L1 (cm)","الرنين الثاني L2 (cm)","الفرق L2−L1 (cm)","λ = 2(L2−L1) (m)","1/f (ms)","الحالة",""],
 colsEn:["Run","Fork f (Hz)","First resonance L1 (cm)","Second resonance L2 (cm)","Difference L2-L1 (cm)","lambda = 2(L2-L1) (m)","1/f (ms)","Status",""],
 tableIntro:function(sm){return T("، وطولا الرنين لكل شوكة من صيدك أنت لقمتي مقياس الصوت، والرسم λ ضد 1/f وميله سرعة الصوت عند "+sm.tempC+" °C. المطلوب ست شوكات محسوبة على الأقل من الست.",
   ", the two resonance lengths of each fork from your own hunt for the sound meter peaks, and the graph lambda against 1/f whose slope is the speed of sound at "+sm.tempC+" °C. At least six counted forks of the six are required.");},
 graphIntro:function(){return T(" : الطول الموجي ضد مقلوب التردد"," : wavelength against reciprocal frequency");},
 graph:{prefix:"w25G",xAr:"مقلوب التردد 1/f (ms)",xEn:"Reciprocal frequency 1/f (ms)",
   yAr:"الطول الموجي λ (m)",yEn:"Wavelength lambda (m)",
   xMin:0,xMax:0.0042,yMin:0,yMax:1.45,
   xFmt:function(v){return (v*1000).toFixed(1);},
   yFmt:function(v){return v.toFixed(2);}},
 rowCells:function(r,i){return[i+1,r.f+" Hz",r.L1.toFixed(1),r.L2.toFixed(1),
   (r.L2-r.L1).toFixed(1),(2*(r.L2-r.L1)/100).toFixed(3),
   (1000/r.f).toFixed(2)];},
 causeText:function(c){
   if(c==="repeat")return T("شوكة مكررة محسوبة من قبل","repeated fork, already counted");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ست شوكات محسوبة على الأقل من الست عند هذه الحرارة: شوكاتك المحسوبة الآن "+g.distinct+" من "+NEED+". أكمل صيد الرنينين لشوكات متباعدة حتى يثبت ميل الخط.",
     "The extraction opens after at least six counted forks of the six at this temperature: your counted forks now are "+g.distinct+" of "+NEED+". Complete the two-resonance hunt for well-spread forks so the line's slope is pinned down.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("شوكات محسوبة ","Counted forks ")+g.distinct+"/"+NEED,g.distinct>=NEED],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("شوكات محسوبة ","counted forks ")+ex.gates.distinct+"/"+NEED;},
 recLabel:function(b,sm,st){return T("تسجيل صف شوكة "+st.f+" Hz","Record the "+st.f+" Hz fork row");},
 readout:function(b,sm,st){
   return "f = "+st.f+" Hz · "+st.db+" dB"
     +" · L1 "+(st.cap1==null?"—":"captured")
     +" · L2 "+(st.cap2==null?"—":"captured");},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · شوكات محسوبة "," rows · counted forks ")
     +ex.gates.distinct+"/"+NEED+".";
   var step,next;
   if(st.tapOpen){
     step=T("الخطوة: ","Step: ")+id+T(": الصنبور مفتوح والماء ينساب ومستوى الماء يهبط والمقياس عند "+st.db+" dB.",
       ": the tap is open, the water is draining, the level is falling, the meter stands at "+st.db+" dB.");
     next=T("راقب المقياس وهو يعبر القمم، وأغلق الصنبور بلمس مقبضه عند قمة الرنين ليثبت المستوى، ثم التقط.",
       "Watch the meter sweep through the peaks, close the tap by tapping its handle at a resonance peak to hold the level, then capture.");
   }else if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": ست شوكات محسوبة على الأقل والاستخراج مفتوح.",
       ": at least six counted forks and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو اصطد شوكة أخرى لتقوية الميل.",
       "Open the graph and extraction panel and press the finish button, or hunt another fork to strengthen the slope.");
   }else if(st.cap1!=null&&st.cap2!=null){
     step=T("الخطوة: ","Step: ")+id+T(": شوكة "+st.f+" Hz وطولاها ملتقطان على المسطرة.",
       ": the "+st.f+" Hz fork with both lengths captured on the ruler.");
     next=T("سجّل صف الشوكة الآن، ثم انتقل إلى الشوكة المقترحة التالية "+(st.next||"—")+" Hz.",
       "Record the fork row now, then move to the next suggested fork, "+(st.next||"—")+" Hz.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": شوكة "+st.f+" Hz فوق فوهة الأنبوبة والمقياس عند "+st.db+" dB.",
       ": the "+st.f+" Hz fork over the tube mouth and the meter at "+st.db+" dB.");
     next=T("اسحب مستوى الماء بيدك ببطء وراقب المقياس حتى قمة الرنين الأولى فالتقط L1، ثم واصل إلى القمة الثانية فالتقط L2 وسجّل.",
       "Drag the water level slowly by hand and watch the meter to the first resonance peak and capture L1, then continue to the second peak, capture L2 and record.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(){return T("المس الشوكة لضربها، واسحب مستوى الماء بيدك وراقب مقياس الصوت حتى قمتي الرنين، والتقط L1 وL2 ثم سجّل صف الشوكة.",
   "Tap the fork to strike it, drag the water level by hand and watch the sound meter to the two resonance peaks, capture L1 and L2, then record the fork row.");},
 keypad:function(b,sm,st){
   if(st.tapOpen||sm.cap1==null||sm.cap2==null)return null;
   return[
    {title:"First resonance L1",unit:"cm",min:0,max:110,
     hint:T("اقرأ علامة L1 على مسطرة الأنبوبة لأقرب 0.5 cm واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the L1 mark on the tube ruler to the nearest 0.5 cm and type it yourself; recorded as typed.")},
    {title:"Second resonance L2",unit:"cm",min:0,max:110,
     hint:T("اقرأ علامة L2 على مسطرة الأنبوبة لأقرب 0.5 cm واكتبها بنفسك؛ تتسجل كما كتبتها.","Read the L2 mark on the tube ruler to the nearest 0.5 cm and type it yourself; recorded as typed.")}];},
 record:function(b,sm,st,api,vals){
   if(st.tapOpen)return{refuse:T("التسجيل مرفوض الآن: الصنبور مفتوح ومستوى الماء يهبط، فلا طول واقف ثابت يُسجَّل. أغلق الصنبور بلمس مقبضه عند القمة ثم التقط وسجّل.",
     "Recording refused now: the tap is open and the water level is falling, so there is no fixed standing length to record. Close the tap by tapping its handle at the peak, then capture and record.")};
   if(sm.cap1==null||sm.cap2==null)
     return{refuse:T("التسجيل مرفوض الآن: لم تلتقط طولي الرنين بعد لهذه الشوكة. اصطد القمة الأولى والتقط L1 والقمة الثانية والتقط L2 ثم سجّل.",
       "Recording refused now: you have not captured both resonance lengths for this fork yet. Hunt the first peak and capture L1 and the second peak and capture L2, then record.")};
   var cause=sm.rows.some(function(r){return r.counted&&r.f===st.f;})
     ?"repeat":null;
   var row={f:st.f,L1:vals?vals[0]:sm.cap1,L2:vals?vals[1]:sm.cap2,counted:!cause,cause:cause};
   sm.cap1=null;sm.cap2=null;
   return{row:row};
 },
 countedText:function(row,ex){
   return T("سجّلت صف شوكة "+row.f+" Hz: L1 = "+row.L1.toFixed(1)+" cm وL2 = "+row.L2.toFixed(1)+" cm فالطول الموجي "+(2*(row.L2-row.L1)/100).toFixed(3)+" m، وهو محسوب في الاستخراج. شوكات محسوبة "+ex.gates.distinct+" من "+NEED+".",
     "You recorded the "+row.f+" Hz fork row: L1 = "+row.L1.toFixed(1)+" cm and L2 = "+row.L2.toFixed(1)+" cm, so the wavelength is "+(2*(row.L2-row.L1)/100).toFixed(3)+" m, counted in the extraction. Counted forks "+ex.gates.distinct+" of "+NEED+".");
 },
 excludedText:function(row){
   return T("سجّلت صف شوكة "+row.f+" Hz لكنه مستبعد من الاستخراج: هذه الشوكة محسوبة في جدولك من قبل وتكرارها لا يضيف نقطة جديدة للخط. المطلوب: شوكة أخرى متباعدة.",
     "You recorded the "+row.f+" Hz fork row but it is excluded from the extraction: this fork is already counted in your table and repeating it adds no new point to the line. Required: another well-spread fork.");
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:T("الشوكة الرنانة","Tuning fork"),
     options:FORKS.map(function(f){return{label:f+" Hz",
       sub:f===st.f?T("الشوكة الآن","Fork now")
         :(sm.rows.some(function(r){return r.counted&&r.f===f;})
           ?T("محسوبة في جدولك","Counted in your table")
           :T("لم تُصطد بعد","Not hunted yet")),
       on:f===st.f};}),
     pick:function(i){b.fork=FORKS[i];sm.cap1=null;sm.cap2=null;
       api.paintAll();api.snd("tap");
       api.hint(T("وضعت شوكة "+b.fork+" Hz فوق فوهة الأنبوبة. المسها لضربها ثم اسحب مستوى الماء وراقب المقياس حتى القمتين.",
         "You placed the "+b.fork+" Hz fork over the tube mouth. Tap it to strike it, then drag the water level and watch the meter to the two peaks."));}},
    {title:T("الالتقاط والصنبور","Capture and tap"),
     options:[
       {label:T("التقاط L1 عند الطول الواقف","Capture L1 at the standing length"),
        sub:st.cap1==null?T("غير ملتقط","Not captured"):T("ملتقط على المسطرة","Captured on the ruler"),
        on:st.cap1!=null},
       {label:T("التقاط L2 عند الطول الواقف","Capture L2 at the standing length"),
        sub:st.cap2==null?T("غير ملتقط","Not captured"):T("ملتقط على المسطرة","Captured on the ruler"),
        on:st.cap2!=null},
       {label:T("صنبور التصريف","Drain tap"),
        sub:st.tapOpen?T("مفتوح والمستوى يهبط","OPEN, level falling"):T("مغلق والمستوى ثابت","CLOSED, level held"),
        on:st.tapOpen}],
     pick:function(i){
       if(i===0)capture(b,sm,1,api);
       else if(i===1)capture(b,sm,2,api);
       else{b.tapOpen=!b.tapOpen;api.paintAll();api.snd("tap");
         api.hint(b.tapOpen
           ?T("فتحت صنبور التصريف: الماء ينساب والمستوى يهبط والمقياس يعبر الرنينات أمامك. أغلقه عند القمة ليثبت المستوى.",
              "You opened the drain tap: the water runs, the level falls and the meter sweeps through the resonances before you. Close it at the peak to hold the level.")
           :T("أغلقت صنبور التصريف: ثبت مستوى الماء، اقرأ طوله على المسطرة. التقط الآن إن كنت عند قمة.",
              "You closed the drain tap: the water level holds; read its length on the ruler. Capture now if you stand at a peak."));}}},
    {title:T("حرارة المنصة","Bench temperature"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("شوكات محسوبة ","Counted forks ")+ex.gates.distinct+"/"+NEED,
       T("الطول على تدريج 0.5 cm والمقياس بديسيبل واحد","Length on a 0.5 cm grid, meter to 1 dB")]}
   ];
 },
 dragStart:function(b,sm,st,p){
   return p.x>=180&&p.x<=360&&p.y>=60&&p.y<=400;
 },
 dragMove:function(b,sm,st,p,api){
   if(b.tapOpen)return;
   setL(b,(p.y-GY)/PX,api);
 },
 tap:function(b,sm,st,p,api){
   if(Math.hypot(p.x-368,p.y-330)<=34){
     b.tapOpen=!b.tapOpen;api.paintAll();api.snd("tap");
     api.hint(b.tapOpen
       ?T("فتحت صنبور التصريف بيدك: الماء ينساب والمستوى يهبط. راقب المقياس وأغلق الصنبور عند قمة الرنين.",
          "You opened the drain tap by hand: the water runs and the level falls. Watch the meter and close the tap at a resonance peak.")
       :T("أغلقت صنبور التصريف بيدك: ثبت المستوى، اقرأ طوله على المسطرة. التقط الآن إن كنت عند قمة.",
          "You closed the drain tap by hand: the level holds; read its length on the ruler. Capture now if you stand at a peak."));
     return;
   }
   if(Math.hypot(p.x-271,p.y-34)<=40){
     b.struckAt=Date.now();api.tone(st.f,2.2);api.paintAll();
     api.hint(T("ضربت شوكة "+st.f+" Hz فطنّت فوق الفوهة. اسحب مستوى الماء ببطء وراقب مقياس الصوت حتى القمتين والتقطهما.",
       "You struck the "+st.f+" Hz fork and it rings over the mouth. Drag the water level slowly and watch the sound meter to the two peaks and capture them."));
     return;
   }
   if(p.x>=428&&p.x<=532&&p.y>=300&&p.y<=344){capture(b,sm,1,api);return;}
   if(p.x>=540&&p.x<=644&&p.y>=300&&p.y<=344){capture(b,sm,2,api);return;}
   if(p.x>=440&&p.x<=492&&p.y>=362&&p.y<=406){if(!b.tapOpen)setL(b,b.L-0.5,api);return;}
   if(p.x>=560&&p.x<=612&&p.y>=362&&p.y<=406){if(!b.tapOpen)setL(b,b.L+0.5,api);return;}
 },
 keys:function(b,sm,st,e,api){
   if(e.key==="ArrowDown"||e.key==="ArrowRight"){
     if(!b.tapOpen)setL(b,b.L+0.5,api);return true;}
   if(e.key==="ArrowUp"||e.key==="ArrowLeft"){
     if(!b.tapOpen)setL(b,b.L-0.5,api);return true;}
   return false;
 },
 tick:function(b,sm,api){
   var changed=false;
   if(b.tapOpen&&b.L>LMIN){
     if(!b._drainAt||Date.now()-b._drainAt>130){
       b._drainAt=Date.now();b.L=Math.max(LMIN,b.L-0.5);
       api.paintState();changed=true;
     }
   }
   if(b.struckAt&&Date.now()-b.struckAt<6000)changed=true;
   return changed;
 },
 sortRows:function(rows){rows.sort(function(a,b){return a.f-b.f;});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.f,r.L1,r.L2];});},
 reportCols:{f:["الشوكة f (Hz)","Fork f (Hz)"],
   L1:["الرنين الأول L1 (cm)","First resonance L1 (cm)"],
   L2:["الرنين الثاني L2 (cm)","Second resonance L2 (cm)"]},
 meta:function(sm,ex){return{tempC:sm.tempC,forks:ex.gates.distinct,
   vExt:+ex.slope.toFixed(1)};}
};
window.ORB_WAVE_ENGINE(spec);
})();
