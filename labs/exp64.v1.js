/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 64 (Kundt's tube:
   the speed of sound in air and in a metal rod, Waves specialty
   conversion to the optics standard). A loudspeaker drives the
   air column at a generator frequency the learner sets; at
   resonance the lycopodium dust gathers in sharp heaps at the
   displacement nodes, spaced lambda/2 apart. The learner drags
   the reflector piston to resonance, puts two cursors on heaps
   several intervals apart and reads their span, so lambda/2 =
   span/intervals; plotting lambda against 1/f over many
   frequencies gives a line through the origin whose slope is
   the speed of sound in air. Then a metal rod clamped at its
   centre is rubbed into longitudinal resonance and drives the
   column at its own frequency; from the air wavelength it
   makes and the learner's own air speed, f = v/lambda and the
   metal speed is vm = 2 Lrod f. Aim audit (2026-12-12): the
   shipped bench needed three generator frequencies and one
   session metal; the redesign authorised for this batch makes
   the three rods (steel, aluminium and copper, lengths stated
   on the rod plate) the samples and demands six counted
   generator frequencies plus the rod row, so both speeds come
   from many readings. Constants honest: bench temperature
   24 degrees C stated on the thermometer, v = 331.3 + 0.606 T,
   generator stations 600 to 1800 Hz, tube 100 cm, piston 30 to
   100 cm, cursor span at least 25 cm, a cursor counts as on a
   heap within 2 mm, resonance half-width 8 mm of piston travel
   (the shipped values). Drawn heap positions carry seeded
   scatter of 1.5 mm (200-seed audit over all three rods,
   worst metal-speed error 0.36 percent).
   Gates as shipped, all named: recording with the generator
   off or before sprinkling the dust is refused; a piston off
   the resonance peak, a cursor between heaps, or a span under
   25 cm is refused with its cause; a repeated frequency is
   excluded by name.
   Registration: LAB_BENCH_BUILDERS[64] and window.ORB_LAB_64
   via ORB_WAVE_ENGINE. Apparatus drawn with ORB_WAVE_KIT;
   samples in the dock popover only, mode, frequency and switch
   stations in the glass side menu, the piston, cursors, dust
   tray, generator rocker and rod in the scene as the same hand
   controls. No in-scene panels or permanent text.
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
var TEMPC=24;
var FREQS=[600,800,1000,1200,1500,1800];
var LMIN=30,LMAX=100,MINSPAN=25,CURTOL=0.2,NEED=6;
var SAMPLES=[
 {key:"a",v:5000,Lrod:1000,nameAr:"قضيب الفولاذ · طوله 100 cm",nameEn:"Steel rod · length 100 cm",metalAr:"الفولاذ",metalEn:"steel"},
 {key:"b",v:5100,Lrod:1100,nameAr:"قضيب الألومنيوم · طوله 110 cm",nameEn:"Aluminium rod · length 110 cm",metalAr:"الألومنيوم",metalEn:"aluminium"},
 {key:"c",v:3900,Lrod:950,nameAr:"قضيب النحاس · طوله 95 cm",nameEn:"Copper rod · length 95 cm",metalAr:"النحاس",metalEn:"copper"}];
function vAir(){return 331.3+0.606*TEMPC;}
function rodF(sm){return sm.v*1000/(2*sm.Lrod);}
function freqOf(b,sm){return b.mode==="rod"?rodF(sm):(b.freq||1000);}
function halfLam(b,sm){return vAir()*100/(2*freqOf(b,sm));} /* cm */
function resp(b,sm){
  var h=halfLam(b,sm),r=0,n0=Math.round(b.L/h);
  for(var n=Math.max(1,n0-1);n<=n0+1;n++){
    var d=(b.L-n*h)/0.8,v=1/(1+d*d);if(v>r)r=v;
  }
  return r;
}
function atPeak(b,sm){
  var save=b.L,r=resp(b,sm);
  b.L=Math.max(LMIN,save-0.1);var rl=resp(b,sm);
  b.L=Math.min(LMAX,save+0.1);var rr=resp(b,sm);
  b.L=save;
  return r>=0.5&&r>=rl&&r>=rr;
}
/* heap positions in cm from the speaker face, anchored at the
   piston face and spaced lambda/2; drawn positions carry the
   seeded scatter, the spacing itself is the physics */
function heaps(b,sm){
  var h=halfLam(b,sm),xs=[];
  for(var k=0;;k++){var x=b.L-k*h;if(x<-1e-9)break;xs.push(x);}
  return xs.reverse();
}
function heapDrawn(b,sm,i,x){
  var sc=(typeof orbScatter==="function")
    ?orbScatter("64|"+sm.key+"|"+freqOf(b,sm)+"|"+i,0.15):0;
  return x+sc;
}
function heapAt(b,sm,pos){
  var xs=heaps(b,sm),bi=0,bd=1e9;
  xs.forEach(function(x,i){
    var dx=heapDrawn(b,sm,i,x),d=Math.abs(dx-pos);
    if(d<bd){bd=d;bi=i;}
  });
  return{i:bi,x:heapDrawn(b,sm,bi,xs[bi]),d:bd};
}
function extract(rows,sm){
  var counted=[],excluded=[];
  (rows||[]).forEach(function(r){(r.counted?counted:excluded).push(r);});
  var gen=counted.filter(function(r){return r.mode==="gen";});
  var rod=counted.filter(function(r){return r.mode==="rod";})[0]||null;
  var pts=gen.map(function(r){
    return{x:1/r.f,y:r.lam/100,f:r.f};})
    .sort(function(a,b){return a.x-b.x;});
  var distinct=new Set(gen.map(function(r){return r.f;})).size;
  var gates={distinct:distinct,need:NEED,rod:!!rod,
    repeat:excluded.some(function(r){return r.cause==="repeat";})};
  if(distinct<NEED||!rod)
    return{ok:false,pts:pts,excluded:excluded,gates:gates};
  var sxy=0,sxx=0;
  pts.forEach(function(p){sxy+=p.x*p.y;sxx+=p.x*p.x;});
  var vSlope=sxy/sxx;
  var vErr=Math.abs(vSlope-vAir())/vAir()*100;
  var fRod=vSlope/(rod.lam/100);
  var vm=2*(sm.Lrod/1000)*fRod;
  var err=Math.abs(vm-sm.v)/sm.v*100;
  var xrows=pts.map(function(p){
    var r=gen.filter(function(q){return q.f===p.f;})[0];
    return["نقطة تردد "+p.f+" Hz: الطول الموجي من مدى مؤشريك",
      "Frequency "+p.f+" Hz point: wavelength from your cursor span",
      "λ = 2×("+r.span.toFixed(1)+"/"+r.intervals+") = "+r.lam.toFixed(1)+" cm"];
  });
  xrows.push(["ميل خط λ ضد 1/f من نقطة الأصل، وهو سرعة الصوت في الهواء",
    "The slope of the lambda against 1/f line through the origin, the speed of sound in air",
    "slope = Σ((1/f)·λ)/Σ(1/f)² = "+vSlope.toFixed(1)+" m/s"]);
  xrows.push(["التعويض: سرعة الهواء المستخرجة والمقبولة عند "+TEMPC+" °C",
    "Substituting: your extracted air speed and the accepted value at "+TEMPC+" °C",
    "v = "+vSlope.toFixed(1)+" m/s, accepted "+vAir().toFixed(1)+" m/s (error "+vErr.toFixed(2)+"%)"]);
  xrows.push(["تردد القضيب من سرعتك وطول موجته في الهواء",
    "The rod frequency from your speed and its air wavelength",
    "f = v/λ = "+vSlope.toFixed(1)+"/"+(rod.lam/100).toFixed(3)+" = "+fRod.toFixed(0)+" Hz"]);
  xrows.push(["التعويض: سرعة الصوت في "+sm.metalAr+" من طول القضيب",
    "Substituting: the speed of sound in "+sm.metalEn+" from the rod length",
    "vm = 2×"+(sm.Lrod/1000).toFixed(2)+"×"+fRod.toFixed(0)+" = "+vm.toFixed(0)+" m/s"]);
  xrows.push(["السرعة المقبولة في "+sm.metalAr+" ونسبة خطأ مستخرجك",
    "The accepted speed in "+sm.metalEn+" and your percentage error",
    "vm true = "+sm.v+" m/s (error "+err.toFixed(2)+"%)"]);
  return{ok:true,pts:pts,excluded:excluded,gates:gates,
    fit:{slope:vSlope,inter:0},vSlope:vSlope,vErr:vErr,
    fRod:fRod,vm:vm,err:err,xrows:xrows,
    result:{sym:"vm",value:+vm.toFixed(0),unit:"m/s",
      accepted:sm.v,errPct:err},
    explainAr:"ضبطت مولد الإشارات بنفسك على ستة ترددات على الأقل، ورششت غبار الليكوبوديوم، وزحلقت المكبس العاكس بيدك حتى رن عمود الهواء وتجمع الغبار في أكوام حادة، ووضعت مؤشريك على كومتين بينهما عدة فترات وقرأت مداهما، فرسم λ ضد 1/f أعطى سرعة الصوت في الهواء "+vSlope.toFixed(1)+" m/s من ميله. ثم فركت "+sm.nameAr+" المثبت من منتصفه فرن طوليًا وقاد العمود بتردده، وقست طول موجته في الهواء من أكوامه، فخرج تردده "+fRod.toFixed(0)+" Hz وسرعة الصوت في "+sm.metalAr+" هي "+vm.toFixed(0)+" m/s ضد المقبولة "+sm.v+" m/s بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الأنبوبة نفسها مسطرة للهواء والمعدن معًا، والميل يجمع الترددات كلها في سرعة واحدة.",
    explainEn:"You set the signal generator yourself to at least six frequencies, sprinkled the lycopodium dust, slid the reflector piston by hand until the air column resonated and the dust gathered in sharp heaps, and placed your two cursors on heaps several intervals apart and read their span, so plotting lambda against 1/f gave the speed of sound in air, "+vSlope.toFixed(1)+" m/s, from its slope. Then you rubbed the "+sm.nameEn.toLowerCase()+", clamped at its centre, into longitudinal resonance driving the column at its own frequency, measured its air wavelength from its heaps, and its frequency came out "+fRod.toFixed(0)+" Hz and the speed of sound in "+sm.metalEn+" "+vm.toFixed(0)+" m/s against the accepted "+sm.v+" m/s, an error of "+err.toFixed(2)+" percent. The lesson: the same tube is a ruler for air and metal together, and the slope gathers every frequency into one speed."};
}
function state(b,sm){
  var f=freqOf(b,sm);
  return{mode:b.mode||"gen",f:f,L:b.L==null?72:b.L,
    on:!!b.on,dust:!!b.dust,resp:resp(b,sm),
    curA:b.curA==null?18:b.curA,curB:b.curB==null?54:b.curB,
    sel:b.sel||"piston",
    ringing:!!(b.rubAt&&Date.now()-b.rubAt<6000)};
}
/* scene geometry: speaker face x=150, tube 5.0 px per cm */
var TX=150,PX=5.0,TY=196,TH=74;
function xOf(cm){return TX+cm*PX;}
function scene(b,sm,st){
  var s=WK.room("w64");
  var sounding=st.mode==="rod"?st.ringing:st.on;
  s+=WK.psu({p:"w64",x:24,y:24,w:168,h:96,on:st.on,
    label:T("مولد الإشارات","SIGNAL GENERATOR")});
  s+=WK.counter({p:"w64",x:212,y:24,w:196,h:96,
    value:st.mode==="rod"?T("قضيب","ROD"):String(st.f),
    label:T("تردد القيادة","DRIVING FREQUENCY"),
    sub:st.mode==="rod"
      ?T("القضيب يقود العمود","rod drives the column")
      :"Hz · "+TEMPC+" °C"});
  s+=WK.thermometer({p:"w64",x:664,y:24,h:118,tempC:TEMPC,
    label:T("حرارة المنصة","BENCH TEMP")});
  s+=WK.rodBar({p:"w64",x:252,y:150,w:330,
    label:T(sm.nameAr,sm.nameEn),ringing:st.ringing});
  s+=WK.speaker({p:"w64",x:44,y:TY-8,w:96,h:96,on:sounding&&st.mode==="gen",
    label:T("مكبر الصوت","LOUDSPEAKER")});
  var heapPx=[];
  if(st.dust&&sounding)
    heaps(b,sm).forEach(function(x,i){
      heapPx.push(xOf(heapDrawn(b,sm,i,x)));});
  s+=WK.kundtTube({p:"w64",x:TX,y:TY,w:520,h:TH,
    pistonX:xOf(st.L),heaps:heapPx,dust:st.dust,
    resp:sounding?st.resp:0});
  s+=WK.rulerH({p:"w64",x:TX,y:TY+TH+16,px:PX,from:0,to:100,
    step:2,numEvery:10,unit:"cm"});
  s+=WK.cursor({p:"w64",x:xOf(st.curA),yTop:TY-16,yBot:TY+TH+12,
    col:"#f0b93e",label:"A",selected:st.sel==="curA"});
  s+=WK.cursor({p:"w64",x:xOf(st.curB),yTop:TY-16,yBot:TY+TH+12,
    col:"#2dd4a7",label:"B",selected:st.sel==="curB"});
  s+=WK.dustTray({p:"w64",x:44,y:356,w:120,used:st.dust,
    label:T("غبار الليكوبوديوم","LYCOPODIUM DUST")});
  s+=WK.pads({p:"w64",minus:{x:452,y:356,w:52,h:44},
    plus:{x:584,y:356,w:52,h:44}});
  s+=WK.plate({p:"w64",x:452,y:408,w:184,
    text:st.sel==="piston"?T("المكبس العاكس بيدك","REFLECTOR PISTON BY HAND")
      :st.sel==="curA"?T("المؤشر A بيدك","CURSOR A BY HAND")
      :T("المؤشر B بيدك","CURSOR B BY HAND")});
  s+=WK.plate({p:"w64",x:196,y:408,w:220,
    text:T("المؤشران على مسطرة الأنبوبة","CURSORS ON THE TUBE RULER")});
  return s;
}
function setVal(b,key,v,api){
  var lo=key==="L"?LMIN:0,hi=key==="L"?LMAX:100;
  var nv=Math.max(lo,Math.min(hi,Math.round(v*10)/10));
  if(nv===b[key])return;
  b[key]=nv;api.paintAll();
}
function rub(b,sm,api){
  b.mode="rod";b.rubAt=Date.now();
  api.tone(rodF(sm),2.4);api.paintAll();
  api.hint(T("فركت "+sm.nameAr+" بيدك فرن طوليًا وقاد عمود الهواء بتردده هو. زحلق المكبس حتى تتجمع الأكوام حادة، وضع مؤشريك على كومتين متباعدتين وسجّل صف القضيب.",
    "You rubbed the "+sm.nameEn.toLowerCase()+" by hand; it rings longitudinally and drives the air column at its own frequency. Slide the piston until the heaps gather sharp, place your cursors on two well-separated heaps and record the rod row."));
}
var spec={
 n:64,samples:SAMPLES,
 initBench:function(b){b.mode="gen";b.freq=1000;b.L=72;b.on=false;
   b.dust=false;b.curA=18;b.curB=54;b.sel="piston";b.rubAt=0;},
 onSwitch:function(b,sm){b.mode="gen";b.rubAt=0;},
 sceneAria:function(){return T("مساحة عمل أنبوبة كوندت: شغّل مولد الإشارات بمفتاحه، والمس صينية الغبار لرشه، واسحب المكبس العاكس بيدك حتى رنين عمود الهواء، واسحب المؤشرين A وB على كومتين متباعدتين وسجّل، والمس القضيب المعدني لفركه في مرحلة المعدن، وبدّل القضبان من قائمة العينات في الدوك",
   "The Kundt tube workspace: switch the signal generator on with its rocker, tap the dust tray to sprinkle it, drag the reflector piston by hand to the air column resonance, drag cursors A and B onto two well-separated heaps and record, tap the metal rod to rub it in the metal stage, and switch rods from the dock sample popover");},
 state:state,scene:scene,extract:extract,
 colsAr:["القياس","النوع","التردد f (Hz)","مدى المؤشرين (cm)","الفترات","λ/2 (cm)","λ (cm)","الحالة",""],
 colsEn:["Run","Kind","Frequency f (Hz)","Cursor span (cm)","Intervals","lambda/2 (cm)","lambda (cm)","Status",""],
 tableIntro:function(sm){return T("، ومدى مؤشريك وعدد الفترات بين كومتيهما من قياسك أنت، والرسم λ ضد 1/f وميله سرعة الصوت في الهواء، وصف القضيب يعطي سرعة المعدن. المطلوب ستة ترددات مولد محسوبة وصف قضيب محسوب.",
   ", your cursor span and the intervals between its two heaps from your own measurement, the graph lambda against 1/f whose slope is the speed of sound in air, and the rod row giving the metal speed. Six counted generator frequencies and a counted rod row are required.");},
 graphIntro:function(){return T(" : الطول الموجي ضد مقلوب التردد"," : wavelength against reciprocal frequency");},
 graph:{prefix:"w64G",xAr:"مقلوب التردد 1/f (ms)",xEn:"Reciprocal frequency 1/f (ms)",
   yAr:"الطول الموجي λ (m)",yEn:"Wavelength lambda (m)",
   xMin:0,xMax:0.0018,yMin:0,yMax:0.62,
   xFmt:function(v){return (v*1000).toFixed(1);},
   yFmt:function(v){return v.toFixed(2);}},
 rowCells:function(r,i){return[i+1,
   r.mode==="rod"?T("قضيب","Rod"):T("مولد","Generator"),
   r.mode==="rod"?"—":r.f+" Hz",r.span.toFixed(1),r.intervals,
   (r.lam/2).toFixed(2),r.lam.toFixed(1)];},
 causeText:function(c){
   if(c==="repeat")return T("تردد مكرر محسوب من قبل","repeated frequency, already counted");
   return T("مستبعد","excluded");},
 gateText:function(sm,ex){var g=ex.gates;
   return T("الاستخراج يفتح بعد ستة ترددات مولد محسوبة على الأقل وصف قضيب محسوب: تردداتك المحسوبة الآن "+g.distinct+" من "+NEED+" وصف القضيب "+(g.rod?"محسوب":"غير محسوب بعد")+". أكمل القياس عند ترددات متباعدة ثم افرك القضيب وقِس أكوامه.",
     "The extraction opens after at least six counted generator frequencies and a counted rod row: your counted frequencies now are "+g.distinct+" of "+NEED+" and the rod row is "+(g.rod?"counted":"not counted yet")+". Complete the measurement at well-spread frequencies, then rub the rod and measure its heaps.");},
 gatesList:function(ex){var g=ex.gates;return[
   [T("ترددات مولد محسوبة ","Counted generator frequencies ")+g.distinct+"/"+NEED,g.distinct>=NEED],
   [T("صف القضيب محسوب","Rod row counted"),g.rod],
   [T("الاستخراج والإنهاء","Extraction and finishing"),ex.ok]];},
 progress:function(ex){return T("ترددات محسوبة ","counted frequencies ")+ex.gates.distinct+"/"+NEED+(ex.gates.rod?T(" · قضيب ✓"," · rod ✓"):"");},
 recLabel:function(b,sm,st){
   return st.mode==="rod"
     ?T("تسجيل صف القضيب من أكوامه","Record the rod row from its heaps")
     :T("تسجيل القياس عند "+st.f+" Hz","Record the run at "+st.f+" Hz");},
 readout:function(b,sm,st){
   return (st.mode==="rod"?"ROD":"f = "+st.f+" Hz");},
 stateText:function(b,sm,st,ex){
   var id=T(sm.nameAr,sm.nameEn);
   var rec=T("اتسجل: ","Recorded: ")+sm.rows.length
     +T(" صفوف · ترددات محسوبة "," rows · counted frequencies ")
     +ex.gates.distinct+"/"+NEED
     +(ex.gates.rod?T(" · صف القضيب محسوب"," · rod row counted")
       :T(" · لا صف قضيب بعد"," · no rod row yet"))+".";
   var step,next;
   if(ex.ok){
     step=T("الخطوة: ","Step: ")+id+T(": رسم الهواء وصف القضيب اكتملا والاستخراج مفتوح.",
       ": the air graph and the rod row are complete and the extraction is open.");
     next=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس ترددًا آخر لتقوية الميل.",
       "Open the graph and extraction panel and press the finish button, or measure another frequency to strengthen the slope.");
   }else if(!st.dust){
     step=T("الخطوة: ","Step: ")+id+T(": لا غبار في الأنبوبة بعد فلا أكوام تُقاس، والتسجيل مرفوض الآن.",
       ": no dust in the tube yet, so there are no heaps to measure, and recording is refused now.");
     next=T("المس صينية غبار الليكوبوديوم لرشه داخل الأنبوبة، ثم شغّل المولد وزحلق المكبس حتى الرنين.",
       "Tap the lycopodium dust tray to sprinkle it inside the tube, then switch the generator on and slide the piston to resonance.");
   }else if(st.mode==="gen"&&!st.on){
     step=T("الخطوة: ","Step: ")+id+T(": مولد الإشارات مطفأ فلا مجال صوتي ولا أكوام، والتسجيل مرفوض الآن.",
       ": the signal generator is off, so there is no sound field and no heaps, and recording is refused now.");
     next=T("شغّل المولد بمفتاحه أو من القائمة الجانبية، ثم زحلق المكبس بيدك حتى تتجمع الأكوام حادة.",
       "Switch the generator on with its rocker or from the side menu, then slide the piston by hand until the heaps gather sharp.");
   }else if(st.mode==="rod"&&!st.ringing){
     step=T("الخطوة: ","Step: ")+id+T(": مرحلة المعدن والقضيب صامت، فلا أكوام يقودها، والتسجيل مرفوض الآن.",
       ": the metal stage with the rod silent, so it drives no heaps, and recording is refused now.");
     next=T("المس القضيب لفركه بيدك فيرن طوليًا ويقود العمود، ثم زحلق المكبس وضع مؤشريك وسجّل صف القضيب.",
       "Tap the rod to rub it by hand so it rings longitudinally and drives the column, then slide the piston, place your cursors and record the rod row.");
   }else{
     step=T("الخطوة: ","Step: ")+id+T(": "+(st.mode==="rod"?"القضيب يرن ويقود العمود":"المولد عند "+st.f+" Hz")+".",
       ": "+(st.mode==="rod"?"the rod rings and drives the column":"the generator at "+st.f+" Hz")+".");
     next=T("زحلق المكبس ملليمترًا بملليمتر حتى تتجمع الأكوام حادة عند قمة الرنين، وضع كل مؤشر على كومة بمدى 25 cm على الأقل، ثم سجّل.",
       "Slide the piston millimetre by millimetre until the heaps gather sharp at the resonance peak, place each cursor on a heap with a span of at least 25 cm, then record.");
   }
   return step+"\n"+rec+"\n"+T("اللي جاي: ","Next: ")+next;
 },
 hint0:function(){return T("المس صينية الغبار لرشه، وشغّل مولد الإشارات، واسحب المكبس بيدك حتى رنين العمود وتجمع الأكوام، وضع مؤشريك على كومتين متباعدتين وسجّل.",
   "Tap the dust tray to sprinkle it, switch the signal generator on, drag the piston by hand to the column resonance where the heaps gather, place your cursors on two well-separated heaps and record.");},
 keypad:function(b,sm,st){
   if(!st.dust)return null;
   if(st.mode==="gen"&&!st.on)return null;
   if(st.mode==="rod"&&!st.ringing)return null;
   if(!atPeak(b,sm))return null;
   var hA=heapAt(b,sm,st.curA),hB=heapAt(b,sm,st.curB);
   if(hA.d>CURTOL||hB.d>CURTOL)return null;
   if(Math.abs(st.curB-st.curA)<MINSPAN||Math.abs(hB.i-hA.i)<1)return null;
   return[
    {title:"Cursor A position",unit:"cm",min:0,max:100,
     hint:T("اقرأ موضع المؤشر A على مسطرة الأنبوبة لأقرب 0.1 cm واكتبه بنفسك؛ يتسجل كما كتبته.","Read cursor A on the tube ruler to the nearest 0.1 cm and type it yourself; recorded as typed.")},
    {title:"Cursor B position",unit:"cm",min:0,max:100,
     hint:T("اقرأ موضع المؤشر B على مسطرة الأنبوبة لأقرب 0.1 cm واكتبه بنفسك؛ المدى يُشتق من قراءتيك.","Read cursor B on the tube ruler to the nearest 0.1 cm and type it yourself; the span is derived from your two readings.")}];},
 record:function(b,sm,st,api,vals){
   if(!st.dust)return{refuse:T("التسجيل مرفوض الآن: لم ترش غبار الليكوبوديوم بعد، فلا أكوام عقد تُقاس. المس صينية الغبار لرشه داخل الأنبوبة ثم قِس وسجّل.",
     "Recording refused now: you have not sprinkled the lycopodium dust yet, so there are no node heaps to measure. Tap the dust tray to sprinkle it inside the tube, then measure and record.")};
   if(st.mode==="gen"&&!st.on)return{refuse:T("التسجيل مرفوض الآن: مولد الإشارات مطفأ فلا مجال صوتي ولا أكوام. شغّل المولد بمفتاحه ثم زحلق المكبس حتى الرنين وسجّل.",
     "Recording refused now: the signal generator is off, so there is no sound field and no heaps. Switch the generator on with its rocker, then slide the piston to resonance and record.")};
   if(st.mode==="rod"&&!st.ringing)return{refuse:T("التسجيل مرفوض الآن: القضيب صامت فلا يقود العمود ولا أكوام له. المس القضيب لفركه بيدك ثم قِس أكوامه وسجّل.",
     "Recording refused now: the rod is silent, so it does not drive the column and has no heaps. Tap the rod to rub it by hand, then measure its heaps and record.")};
   if(!atPeak(b,sm))return{refuse:T("التسجيل مرفوض الآن: المكبس خارج قمة رنين العمود، فالأكوام مبعثرة غير حادة ومواضعها لا تُقرأ. زحلق المكبس ملليمترًا بملليمتر حتى تتجمع الأكوام حادة حيث تهبط الحدة في الاتجاهين، ثم سجّل.",
     "Recording refused now: the piston stands off the column resonance peak, so the heaps are scattered and unsharp and their positions cannot be read. Slide the piston millimetre by millimetre until the heaps gather sharp, where the sharpness falls in both directions, then record.")};
   var hA=heapAt(b,sm,st.curA),hB=heapAt(b,sm,st.curB);
   if(hA.d>CURTOL||hB.d>CURTOL){
     var bad=hA.d>CURTOL?"A":"B";
     return{refuse:T("التسجيل مرفوض الآن: المؤشر "+bad+" واقف بين الأكوام لا على كومة، فالمدى لا يساوي عددًا صحيحًا من الفترات. حرّك المؤشر "+bad+" بيدك حتى يقف على قمة كومة بالضبط ثم سجّل.",
       "Recording refused now: cursor "+bad+" stands between heaps, not on a heap, so the span is not a whole number of intervals. Move cursor "+bad+" by hand until it stands exactly on a heap top, then record.")};
   }
   var span=vals?Math.abs(vals[1]-vals[0]):Math.abs(st.curB-st.curA);
   var intervals=Math.abs(hB.i-hA.i);
   if(Math.abs(st.curB-st.curA)<MINSPAN||intervals<1)return{refuse:T("التسجيل مرفوض الآن: مدى المؤشرين "+span.toFixed(1)+" cm وهو أقصر من الحد الأدنى 25 cm، فخطأ الملليمتر الواحد يقع كله في مدى قصير فيكبر أثره النسبي. وسّع المدى إلى كومة أبعد حتى يتجاوز 25 cm ثم سجّل.",
     "Recording refused now: the cursor span is "+span.toFixed(1)+" cm, shorter than the 25 cm minimum, so the one millimetre reading error falls entirely within a short span and its relative effect grows. Widen the span to a farther heap beyond 25 cm, then record.")};
   var lam=2*span/intervals;
   var cause=null;
   if(st.mode==="gen"&&sm.rows.some(function(r){
     return r.counted&&r.mode==="gen"&&r.f===st.f;}))cause="repeat";
   if(st.mode==="rod"&&sm.rows.some(function(r){
     return r.counted&&r.mode==="rod";}))cause="repeat";
   return{row:{mode:st.mode,f:st.mode==="gen"?st.f:null,
     span:span,intervals:intervals,lam:lam,
     counted:!cause,cause:cause}};
 },
 countedText:function(row,ex){
   return row.mode==="rod"
     ?T("سجّلت صف القضيب: مدى مؤشريك "+row.span.toFixed(1)+" cm على "+row.intervals+" فترات فالطول الموجي في الهواء "+row.lam.toFixed(1)+" cm، وهو محسوب في الاستخراج.",
        "You recorded the rod row: your cursor span "+row.span.toFixed(1)+" cm over "+row.intervals+" intervals, so the air wavelength is "+row.lam.toFixed(1)+" cm, counted in the extraction.")
     :T("سجّلت قياس "+row.f+" Hz: مدى مؤشريك "+row.span.toFixed(1)+" cm على "+row.intervals+" فترات فالطول الموجي "+row.lam.toFixed(1)+" cm، وهو محسوب في الاستخراج. ترددات محسوبة "+ex.gates.distinct+" من "+NEED+".",
        "You recorded the "+row.f+" Hz run: your cursor span "+row.span.toFixed(1)+" cm over "+row.intervals+" intervals, so the wavelength is "+row.lam.toFixed(1)+" cm, counted in the extraction. Counted frequencies "+ex.gates.distinct+" of "+NEED+".");
 },
 excludedText:function(row){
   return T("سجّلت الصف لكنه مستبعد من الاستخراج: "+(row.mode==="rod"?"صف القضيب محسوب في جدولك من قبل":"تردد "+row.f+" Hz محسوب في جدولك من قبل")+" وتكراره لا يضيف نقطة جديدة للخط. المطلوب: تردد آخر متباعد.",
     "You recorded the row but it is excluded from the extraction: "+(row.mode==="rod"?"the rod row is already counted in your table":"the "+row.f+" Hz frequency is already counted in your table")+" and repeating it adds no new point to the line. Required: another well-spread frequency.");
 },
 menu:function(b,sm,st,api){
   var ex=extract(sm.rows,sm);
   return[
    {title:T("مرحلة القياس","Measurement stage"),
     options:[
       {label:T("مرحلة الهواء: المولد","Air stage: generator"),
        sub:T("ترددات المولد الستة","The six generator frequencies"),
        on:st.mode==="gen"},
       {label:T("مرحلة المعدن: القضيب","Metal stage: the rod"),
        sub:T(sm.nameAr,sm.nameEn),on:st.mode==="rod"}],
     pick:function(i){
       if(i===0){b.mode="gen";api.paintAll();api.snd("tap");
         api.hint(T("انتقلت إلى مرحلة الهواء: اضبط تردد المولد وشغّله وزحلق المكبس حتى رنين العمود عند كل تردد.",
           "You moved to the air stage: set the generator frequency, switch it on and slide the piston to the column resonance at each frequency."));}
       else rub(b,sm,api);}},
    {title:T("تردد مولد الإشارات","Generator frequency"),
     options:FREQS.map(function(f){return{label:f+" Hz",
       sub:f===b.freq&&st.mode==="gen"?T("التردد الآن","Frequency now")
         :(sm.rows.some(function(r){return r.counted&&r.mode==="gen"&&r.f===f;})
           ?T("محسوب في جدولك","Counted in your table")
           :T("لم يُقَس بعد","Not measured yet")),
       on:f===b.freq&&st.mode==="gen"};}),
     pick:function(i){b.mode="gen";b.freq=FREQS[i];api.paintAll();api.snd("tap");
       api.hint(T("ضبطت مولد الإشارات على "+b.freq+" Hz. شغّله إن كان مطفأ، وزحلق المكبس بيدك حتى تتجمع الأكوام حادة، وضع مؤشريك وسجّل.",
         "You set the signal generator to "+b.freq+" Hz. Switch it on if it is off, slide the piston by hand until the heaps gather sharp, place your cursors and record."));}},
    {title:T("مفاتيح المنصة","Bench switches"),
     options:[
       {label:T("مولد الإشارات","Signal generator"),
        sub:st.on?T("يعمل","ON"):T("مطفأ","OFF"),on:st.on},
       {label:T("رش غبار الليكوبوديوم","Sprinkle the lycopodium dust"),
        sub:st.dust?T("الغبار في الأنبوبة","Dust in the tube"):T("لا غبار بعد","No dust yet"),
        on:st.dust},
       {label:T("التحكم المحدد: المكبس","Selected control: piston"),
        sub:T("الوسادات والأسهم تحركه","Pads and arrows move it"),
        on:st.sel==="piston"},
       {label:T("التحكم المحدد: المؤشر A","Selected control: cursor A"),
        sub:T("على كومة عقدة","On a node heap"),on:st.sel==="curA"},
       {label:T("التحكم المحدد: المؤشر B","Selected control: cursor B"),
        sub:T("على كومة عقدة","On a node heap"),on:st.sel==="curB"}],
     pick:function(i){
       if(i===0){b.on=!b.on;api.paintAll();api.snd("tap");
         api.hint(b.on
           ?T("شغّلت مولد الإشارات: مكبر الصوت يقود عمود الهواء الآن. زحلق المكبس حتى تتجمع الأكوام حادة.",
              "You switched the signal generator on: the loudspeaker drives the air column now. Slide the piston until the heaps gather sharp.")
           :T("أطفأت مولد الإشارات: لا مجال صوتي ولا أكوام ولا تسجيل والمولد مطفأ.",
              "You switched the signal generator off: no sound field, no heaps, and no recording with the generator off."));}
       else if(i===1){b.dust=true;api.paintAll();api.snd("tap");
         api.hint(T("رششت غبار الليكوبوديوم داخل الأنبوبة: عند رنين العمود سيتجمع في أكوام حادة عند العقد. زحلق المكبس حتى تراها.",
           "You sprinkled the lycopodium dust inside the tube: at the column resonance it will gather in sharp heaps at the nodes. Slide the piston until you see them."));}
       else{b.sel=["piston","curA","curB"][i-2];api.paintAll();api.snd("tap");
         api.hint(T("اخترت التحكم المحدد: الوسادات في المشهد والأسهم تحركه وحده الآن، والسحب بيدك يعمل على كل تحكم دائمًا.",
           "You chose the selected control: the scene pads and arrow keys move it alone now, and dragging by hand always works on every control."));}}},
    {title:T("القضيب قيد القياس","Rod in use"),
     lines:[T(sm.nameAr,sm.nameEn),
       T("ترددات محسوبة ","Counted frequencies ")+ex.gates.distinct+"/"+NEED,
       T("حرارة المنصة "+TEMPC+" °C على الترمومتر","Bench temperature "+TEMPC+" °C on the thermometer")]}
   ];
 },
 dragStart:function(b,sm,st,p){
   if(Math.abs(p.x-xOf(st.L))<=40&&p.y>=TY-24&&p.y<=TY+TH+24){
     b.sel="piston";return true;}
   if(Math.abs(p.x-xOf(st.curA))<=26&&p.y>=TY-30&&p.y<=TY+TH+30){
     b.sel="curA";return true;}
   if(Math.abs(p.x-xOf(st.curB))<=26&&p.y>=TY-30&&p.y<=TY+TH+30){
     b.sel="curB";return true;}
   return false;
 },
 dragMove:function(b,sm,st,p,api){
   var cm=(p.x-TX)/PX;
   if(b.sel==="piston")setVal(b,"L",cm,api);
   else if(b.sel==="curA")setVal(b,"curA",cm,api);
   else setVal(b,"curB",cm,api);
 },
 tap:function(b,sm,st,p,api){
   if(Math.hypot(p.x-368,p.y-156)<=52){rub(b,sm,api);return;}
   if(p.x>=44&&p.x<=164&&p.y>=340&&p.y<=400){
     if(!b.dust){b.dust=true;api.paintAll();api.snd("tap");
       api.hint(T("رششت غبار الليكوبوديوم بيدك داخل الأنبوبة: عند رنين العمود سيتجمع في أكوام حادة عند العقد.",
         "You sprinkled the lycopodium dust by hand inside the tube: at the column resonance it will gather in sharp heaps at the nodes."));}
     return;
   }
   if(Math.hypot(p.x-154,p.y-84)<=34){
     b.on=!b.on;api.paintAll();api.snd("tap");
     api.hint(b.on
       ?T("شغّلت مولد الإشارات بمفتاحه: مكبر الصوت يقود العمود الآن. زحلق المكبس حتى تتجمع الأكوام حادة.",
          "You switched the signal generator on with its rocker: the loudspeaker drives the column now. Slide the piston until the heaps gather sharp.")
       :T("أطفأت مولد الإشارات بمفتاحه: لا أكوام ولا تسجيل والمولد مطفأ.",
          "You switched the signal generator off with its rocker: no heaps and no recording with the generator off."));
     return;
   }
   var key=b.sel==="piston"?"L":b.sel;
   if(p.x>=452&&p.x<=504&&p.y>=356&&p.y<=400){setVal(b,key,b[key]-0.1,api);return;}
   if(p.x>=584&&p.x<=636&&p.y>=356&&p.y<=400){setVal(b,key,b[key]+0.1,api);return;}
 },
 keys:function(b,sm,st,e,api){
   var key=b.sel==="piston"?"L":b.sel;
   if(e.key==="ArrowRight"||e.key==="ArrowUp"){setVal(b,key,b[key]+0.1,api);return true;}
   if(e.key==="ArrowLeft"||e.key==="ArrowDown"){setVal(b,key,b[key]-0.1,api);return true;}
   return false;
 },
 tick:function(b,sm,api){
   if(b.rubAt&&Date.now()-b.rubAt<6000){api.paintState();return true;}
   return false;
 },
 sortRows:function(rows){rows.sort(function(a,b){
   return (a.mode===b.mode)?((a.f||0)-(b.f||0)):(a.mode==="gen"?-1:1);});},
 reportRows:function(rows){return rows.map(function(r){
   return[r.mode,r.f,r.span,r.intervals,r.lam];});},
 reportCols:{mode:["النوع","Kind"],f:["التردد f (Hz)","Frequency f (Hz)"],
   span:["مدى المؤشرين (cm)","Cursor span (cm)"],
   intervals:["الفترات","Intervals"],lam:["λ (cm)","lambda (cm)"]},
 meta:function(sm,ex){return{rod:sm.key,freqs:ex.gates.distinct,
   vAirExt:+ex.vSlope.toFixed(1),vmExt:+ex.vm.toFixed(0)};}
};
window.ORB_WAVE_ENGINE(spec);
})();
