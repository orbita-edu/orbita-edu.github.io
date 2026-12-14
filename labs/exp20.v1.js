/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 20 (the simple
   electric motor, Magnetism Specialty Batch 1 conversion to the
   optics standard). A small DC motor with stator magnets, a
   rotating coil and a commutator is fed from a supply whose
   voltage the student sets with a knob (2 to 12 V in 1 V
   stations); a tachometer reads the speed in rpm. Above a
   friction threshold voltage V0 the speed follows n = km (V -
   V0), so n plotted against V is a straight line whose slope is
   the motor constant km and whose voltage intercept is V0. The
   student records at least six distinct voltages spanning 6 V
   with one at 10 V or more and at least one reversed-direction
   row; a voltage at or below the threshold leaves the motor
   stalled and recording is refused by name. Three motors are
   the samples, each with its own hidden km and V0 and its own
   rows; completing one motor is enough. Aim audit (2026-12-11):
   the shipped bench already fitted speed against voltage with a
   threshold; the redesign authorised for this batch makes the
   motor itself the sample axis, adds the reversed-direction row
   as a sign gate, and names the stall refusal. Constants
   honest: km in rpm per volt and V0 in volts are the measured
   motor parameters, extracted from slope and intercept.
   Per-session seeded scatter at instrument granularity: the
   voltmeter reading carries orbScatter amp 0.03 V on its 0.1 V
   grid and the tachometer orbScatter amp 0.004 relative on its
   10 rpm grid, so no two students record identical stamped
   readings while the extraction stays inside tolerance
   (200-seed audit). Registration: LAB_BENCH_BUILDERS[20] =
   buildMt3Bench and window.ORB_LAB_20. Descriptor, theory and
   quiz stay in index.html; the fs20 shell reads this module at
   run time. Apparatus drawn with ORB_MAG_KIT; samples in the
   dock popover only, power, direction and voltage stations in
   the glass side menu, rocker, bridge switch, knob and pads in
   the scene as the same hand controls. No in-scene panels or
   permanent text: values live on the instruments, the dock, the
   menu and the drawers.
   ===================================================================== */
"use strict";
/* Typed readings (keypad campaign, heat and magnetism batch):
   Record opens the Orbita keypad; the student reads the scale,
   thermometer, meter or display and types the value, recorded
   exactly as typed into table, graph, extraction and the
   score out of 100 by deviation bands. Only impossible
   entries outside the instrument range are rejected, named
   by the pad. _true is only the no-keypad fallback. Timer
   marks and set stations remain instrument capture, named. */
var orbGradeB=function(e){e=Math.abs(+e||0);
  return typeof orbGrade==="function"?orbGrade(e):
    e<=1.5?100:e<=2.5?95:e<=3.5?90:e<=5?80:e<=7.5?65:
    e<=10?50:e<=15?35:e<=25?20:10;};
var orbGradeTextB=function(e){
  return typeof orbGradeText==="function"?orbGradeText(e):
    "Deviation "+Math.abs(+e||0).toFixed(2)+"% · Marks "+
    orbGradeB(e)+"/100";};
var typeRec=function(fields,fn){
  if(typeof orbKeypad==="function")
    orbKeypad({fields:fields,onDone:fn});
  else fn(fields.map(function(f){return f._true;}));};
/* ---------- Exp 20 constants and the motor physics ---------- */
const LAB_MT3={
  VOLTS:[2,3,4,5,6,7,8,9,10,11,12],
  NEED:6,SPAN:6,HIGH:10,MAXROWS:24,
  SAMPLES:[
    {key:"motA",km:620,V0:1.8,nameAr:"محرك أ",nameEn:"Motor A"},
    {key:"motB",km:760,V0:2.2,nameAr:"محرك ب",nameEn:"Motor B"},
    {key:"motC",km:900,V0:1.5,nameAr:"محرك ج",nameEn:"Motor C"}
  ]
};
function mt3Fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function mt3GenSamples(){
  return LAB_MT3.SAMPLES.map((def,i)=>({key:def.key,ix0:i,km:def.km,V0:def.V0,rows:[]}));
}
function mt3Smp(b){return b.samples[b.ix];}
/* Standing instrument readings: voltmeter on its 0.1 V grid and
   tachometer on its 10 rpm grid, each with the seeded scatter
   of this motor, voltage station and direction. At or below
   the threshold the motor is stalled and the tachometer reads
   zero. */
function mt3Vdisp(b,sm){
  if(!b.power)return 0;
  const sc=(typeof orbScatter==="function")
    ?orbScatter("mt20v:"+sm.key+":"+b.vst,0.03):0;
  return Math.round((LAB_MT3.VOLTS[b.vst]+sc)*10)/10;
}
function mt3Running(b,sm){
  return b.power&&LAB_MT3.VOLTS[b.vst]>sm.V0;
}
function mt3Ndisp(b,sm){
  if(!mt3Running(b,sm))return 0;
  const sc=(typeof orbScatter==="function")
    ?orbScatter("mt20n:"+sm.key+":"+b.vst+":"+(b.rev?1:0),0.004):0;
  const n=sm.km*(LAB_MT3.VOLTS[b.vst]-sm.V0)*(1+sc);
  return Math.max(10,Math.round(n/10)*10);
}
function mt3NextVst(sm){
  const counted=sm.rows.filter(r=>r.counted).map(r=>r.vst);
  for(const v of [2,5,8,10,3,6,9,4,7,1,0])if(counted.indexOf(v)<0)return v;
  return 10;
}
function mt3State(b,sm){
  return {power:!!b.power,rev:!!b.rev,vst:b.vst,
    V:mt3Vdisp(b,sm),n:mt3Ndisp(b,sm),running:mt3Running(b,sm),
    nextVst:mt3NextVst(sm)};
}
/* The extraction, pure: counted rows, free-intercept least
   squares fit of n against V, km = slope and V0 = -inter/slope.
   Opens with six distinct counted voltages spanning 6 V, one at
   10 V or more, and one reversed-direction row. */
function mt3Extract(rows,sm){
  const counted=[],excluded=[];
  (rows||[]).forEach(r=>{
    const row={vst:r.vst,V:r.V,n:r.n,rev:r.rev,counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const pts=counted.slice().sort((a,b2)=>a.V-b2.V);
  const distinct=new Set(pts.map(p=>p.vst)).size;
  const span=pts.length?Math.max.apply(null,pts.map(p=>p.V))
    -Math.min.apply(null,pts.map(p=>p.V)):0;
  const gates={counted:counted.length,distinct:distinct,need:LAB_MT3.NEED,
    span:span,hasHigh:pts.some(p=>p.V>=LAB_MT3.HIGH),
    hasRev:pts.some(p=>p.rev),
    repeat:excluded.some(r=>r.cause==="repeat")};
  if(distinct<LAB_MT3.NEED||span<LAB_MT3.SPAN||!gates.hasHigh||!gates.hasRev)
    return {ok:false,pts:pts,excluded:excluded,gates:gates};
  const n=pts.length;
  let sx=0,sy=0,sxx=0,sxy=0;
  pts.forEach(p=>{sx+=p.V;sy+=p.n;sxx+=p.V*p.V;sxy+=p.V*p.n;});
  const den=n*sxx-sx*sx;
  const slope=(n*sxy-sx*sy)/den;
  const inter=(sy-slope*sx)/n;
  const V0=-inter/slope;
  const err=Math.abs(slope-sm.km)/sm.km*100;
  return {ok:true,pts:pts,excluded:excluded,gates:gates,n:n,
    sumX:sx,sumY:sy,sumXX:sxx,sumXY:sxy,
    slope:slope,inter:inter,km:slope,V0:V0,err:err};
}
function mt3StateOf(b,sm){return mt3State(b,sm);}
/* ---------- Exp 20 scene geometry (720 x 500) ---------- */
const MT3G={motor:{cx:330,cy:206,r:92},psu:{x:20,y:262,w:178,h:140},
  volt:{x:528,y:84,w:172,h:96},tach:{cx:614,cy:288,r:58},
  bridge:{cx:614,cy:404},knob:{cx:150,cy:150,r:30},
  pads:{y:426,h:40,minus:{x:252,w:46},plus:{x:362,w:46}}};
function mt3KnobAngle(v){return -135+270*v/(LAB_MT3.VOLTS.length-1);}
function mt3SceneInner(b){
  const MK=window.ORB_MAG_KIT,sm=mt3Smp(b),sd=LAB_MT3.SAMPLES[sm.ix0];
  const st=mt3State(b,sm);
  return MK.defs("mt3")+MK.room({p:"mt3"})
   +MK.cable({pts:[[MT3G.psu.x+34,MT3G.psu.y+MT3G.psu.h-36],[MT3G.knob.cx-40,MT3G.knob.cy+70],[MT3G.knob.cx-30,MT3G.knob.cy+20]]})
   +MK.cable({pts:[[MT3G.knob.cx+30,MT3G.knob.cy+20],[MT3G.motor.cx-MT3G.motor.r-10,MT3G.motor.cy+30]]})
   +MK.cable({pts:[[MT3G.motor.cx+MT3G.motor.r+10,MT3G.motor.cy+30],[MT3G.bridge.cx-56,MT3G.bridge.cy-20]]})
   +MK.cable({pts:[[MT3G.bridge.cx-56,MT3G.bridge.cy+16],[MT3G.psu.x+MT3G.psu.w+16,MT3G.bridge.cy+16],[MT3G.psu.x+MT3G.psu.w+16,MT3G.psu.y+MT3G.psu.h-36],[MT3G.psu.x+74,MT3G.psu.y+MT3G.psu.h-36]]})
   +MK.cable({pts:[[MT3G.motor.cx+40,MT3G.motor.cy-MT3G.motor.r-6],[MT3G.volt.x+50,MT3G.volt.y+MT3G.volt.h]]})
   +MK.motor({p:"mt3",cx:MT3G.motor.cx,cy:MT3G.motor.cy,r:MT3G.motor.r,
      angleDeg:b.angle||0,on:st.running,dir:b.rev?-1:1,
      label:T(sd.nameAr,sd.nameEn),labelW:104})
   +MK.digitalMeter({p:"mt3",x:MT3G.volt.x,y:MT3G.volt.y,
      w:MT3G.volt.w,h:MT3G.volt.h,valueText:mt3Fmt1(st.V),
      label:T("الفولتميتر","VOLTMETER"),unit:"V"})
   +MK.dialMeter({p:"mt3",cx:MT3G.tach.cx,cy:MT3G.tach.cy,r:MT3G.tach.r,
      value:st.n/1000,min:0,max:10,major:10,fmt:v=>String(Math.round(v)),
      label:T("مقياس السرعة","TACHOMETER"),unit:"×1000 rpm"})
   +MK.psu({p:"mt3",x:MT3G.psu.x,y:MT3G.psu.y,w:MT3G.psu.w,h:MT3G.psu.h,
      on:b.power,label:T("مصدر التيار","DC SUPPLY")})
   +MK.knob({p:"mt3",cx:MT3G.knob.cx,cy:MT3G.knob.cy,r:MT3G.knob.r,
      angle:mt3KnobAngle(b.vst),label:T("مقبض الجهد","VOLTAGE KNOB"),labelW:116})
   +MK.bridgeSwitch({p:"mt3",cx:MT3G.bridge.cx,cy:MT3G.bridge.cy,rev:b.rev,
      labelF:T("أمامي","FWD"),labelR:T("عكسي","REV")})
   +MK.pads({p:"mt3",minus:{x:MT3G.pads.minus.x,y:MT3G.pads.y,w:MT3G.pads.minus.w,h:MT3G.pads.h},
      plus:{x:MT3G.pads.plus.x,y:MT3G.pads.y,w:MT3G.pads.plus.w,h:MT3G.pads.h}});
}
function buildMt3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=mt3GenSamples();
    b.ix=1;b.power=true;b.rev=false;b.vst=4;b.angle=0;b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="mt3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="mt3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل المحرك: أدر مقبض الجهد بسحبه دائريًا أو وسادتي الخطوة، والمس مفتاح طاقة المصدر وجسر عكس الاتجاه، وبدّل المحركات من قائمة العينات في الدوك، والأسهم تضبط الجهد","The motor workspace: turn the voltage knob by dragging it round or with its step pads, tap the supply rocker and the direction bridge, switch motors from the dock sample popover, and the arrow keys set the voltage")}"><svg id="mt3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة واقعية: محرك تيار مستمر بمغناطيسي ساكن وملف دوّار ومبدّل ومصدر تيار ومقبض جهد وفولتميتر رقمي ومقياس سرعة ومفتاح عكس اتجاه","A realistic bench: a DC motor with stator magnets, a rotating coil and commutator, a DC supply, a voltage knob, a digital voltmeter, a tachometer and a direction switch")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="mt3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="mt3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs20-ctl" id="mt3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="mt3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="mt3Hint"></p>
   <div id="mt3TblPanel" style="display:none"></div>
   <div id="mt3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#mt3Hint"),svg=q("#mt3Svg");
  const smp=()=>mt3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=mt3SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),sd=LAB_MT3.SAMPLES[sm.ix0],ex=mt3Extract(sm.rows,sm),st=mt3State(b,sm);
    const done=b.samples.filter(s2=>mt3Extract(s2.rows,s2).ok).length;
    const tb=q("#mt3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#mt3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل صف "+mt3Fmt1(st.V)+" V","Record the "+mt3Fmt1(st.V)+" V row");
    const ro=q("#mt3Readout");
    if(ro)ro.textContent=T("اقرأ التدريج واكتب عند التسجيل","Read the scale · type on Record");
    const stx=q("#mt3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id20=T(sd.nameAr,sd.nameEn)+" ("+(b.ix+1)+"/3)";
        const rec20=T("اتسجل: ","Recorded: ")+sm.rows.length
          +T(" صفوف · جهود محسوبة "," rows · counted voltages ")
          +ex.gates.distinct+T(" من "," of ")+LAB_MT3.NEED
          +T(" · مدى الجهد "," · voltage span ")+mt3Fmt1(ex.gates.span)+" V / "+LAB_MT3.SPAN+" V"
          +(ex.gates.hasHigh?T(" · صف عالٍ محسوب"," · a high row is counted"):T(" · لا صف عالٍ بعد"," · no high row yet"))
          +(ex.gates.hasRev?T(" · صف اتجاه عكسي محسوب"," · a reversed-direction row is counted"):T(" · لا صف اتجاه عكسي بعد"," · no reversed-direction row yet"))
          +(ex.excluded.length?T(" · مستبعدة "," · excluded ")+ex.excluded.length+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · محركات مكتملة "," · completed motors ")+done+"/3.";
        let step20,nxt20;
        if(!b.power){
          step20=T("الخطوة: ","Step: ")+id20+T(": المصدر مطفأ فالمحرك واقف ومقياس السرعة على الصفر، والتسجيل مرفوض الآن.",": the supply is off, so the motor stands still and the tachometer reads zero, and recording is refused now.");
          nxt20=T("شغّل المصدر من مفاتيح المنصة في القائمة الجانبية أو مفتاحه في المشهد، ثم اقرأ وسجّل.","Switch the supply on at the bench switches in the side menu or its rocker in the scene, then read and record.");
        }else if(!st.running){
          step20=T("الخطوة: ","Step: ")+id20+T(": الجهد على الفولتميتر عند عتبة الاحتكاك أو دونها فالمحرك متعثّر لا يدور، والتسجيل مرفوض الآن.",": the voltage on the voltmeter is at or below the friction threshold, so the motor is stalled and does not turn, and recording is refused now.");
          nxt20=T("ارفع الجهد بمقبضه أو من القائمة الجانبية حتى يدور المحرك، ثم اقرأ وسجّل.","Raise the voltage with its knob or from the side menu until the motor turns, then read and record.");
        }else if(ex.ok){
          step20=T("الخطوة: ","Step: ")+id20+T(": ستة جهود محسوبة بمدى واسع وصف اتجاه عكسي والاستخراج مفتوح.",": six counted voltages over a wide span with a reversed-direction row, and the extraction is open.");
          nxt20=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس جهدًا آخر لتقوية الميل.","Open the graph and extraction panel and press the finish button, or measure another voltage to strengthen the slope.");
        }else{
          step20=T("الخطوة: ","Step: ")+id20+T(": الجهد على الفولتميتر والمحرك يدور "+(b.rev?"عكسيًا":"أماميًا")+" بسرعة على مقياس السرعة.",": the voltage on the voltmeter and the motor turns "+(b.rev?"in reverse":"forward")+" on the tachometer.");
          nxt20=T("اقرأ الفولتميتر ومقياس السرعة وسجّل الصف، ثم انتقل إلى الجهد التالي المقترح "+LAB_MT3.VOLTS[st.nextVst]+" V"+(ex.gates.hasRev?".":" واقلب جسر الاتجاه لصف عكسي واحد على الأقل."),"Read the voltmeter and the tachometer and record the row, then move to the next suggested voltage "+LAB_MT3.VOLTS[st.nextVst]+" V"+(ex.gates.hasRev?".":" and flip the direction bridge for at least one reversed row."));
        }
        stx.textContent=step20+"\n"+rec20+"\n"+T("اللي جاي: ","Next: ")+nxt20;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintMt3Data(session);};
  session._mt3Paint=paintAll;
  /* Rotor animation: visual speed follows the tachometer,
     capped for the eye; direction follows the bridge. */
  let spinning=false,lastT=0;
  const spinStep=now=>{
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench"){spinning=false;return;}
    const st=mt3State(b,smp());
    if(st.running){
      const dt=Math.min(50,now-lastT||16);
      b.angle=((b.angle||0)+(b.rev?-1:1)*Math.min(540,st.n*0.09)*dt/1000)%360;
      paintScene();
      lastT=now;
      window.__raf=requestAnimationFrame(spinStep);
    }else spinning=false;
  };
  const kickSpin=()=>{
    if(spinning)return;
    if(!mt3State(b,smp()).running)return;
    spinning=true;lastT=performance.now();
    window.__raf=requestAnimationFrame(spinStep);
  };
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;
    paintAll();kickSpin();
    const sd=LAB_MT3.SAMPLES[smp().ix0];
    hint.textContent=T("ركّبت "+sd.nameAr+" على المنصة: صفوفه محفوظة كما تركتها، وبيانات المحركات الأخرى محفوظة ولا تتداخل أبدًا.",
      "You fitted "+sd.nameEn+" on the bench: its rows are preserved exactly as you left them, and the data of the other motors are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const announce=()=>{
    const st=mt3State(b,smp());
    hint.textContent=!b.power
      ?T("المصدر مطفأ فالمحرك واقف بعد. شغّل المصدر ليدور وتقرأ سرعته.","The supply is off, so the motor still stands. Switch the supply on for it to turn and read its speed.")
      :!st.running
      ?T("الجهد على الفولتميتر عند عتبة الاحتكاك أو دونها فالمحرك متعثّر لا يدور. ارفع الجهد حتى يدور.","The voltage on the voltmeter is at or below the friction threshold, so the motor is stalled and does not turn. Raise the voltage until it turns.")
      :T("الجهد "+mt3Fmt1(st.V)+" V والمحرك يدور بسرعة "+st.n+" rpm. اقرأ الفولتميتر ومقياس السرعة وسجّل الصف.","The voltage is "+mt3Fmt1(st.V)+" V and the motor turns at "+st.n+" rpm. Read the voltmeter and the tachometer and record the row.");
  };
  const setVst=v=>{
    const nv=Math.max(0,Math.min(LAB_MT3.VOLTS.length-1,Math.round(v)));
    if(nv===b.vst){paintAll();return;}
    b.vst=nv;paintAll();kickSpin();announce();
  };
  const togglePower=()=>{
    b.power=!b.power;paintAll();kickSpin();
    const st=mt3State(b,smp());
    hint.textContent=b.power
      ?(st.running
        ?T("يعمل المصدر: جهد على الفولتميتر فدار المحرك بسرعة على مقياس السرعة. اقرأ الفولتميتر ومقياس السرعة وسجّل.","The supply is on: the voltage on the voltmeter turns the motor. Read the voltmeter and the tachometer and record.")
        :T("يعمل المصدر لكن الجهد "+mt3Fmt1(st.V)+" V عند عتبة الاحتكاك أو دونها فالمحرك متعثّر. ارفع الجهد حتى يدور.","The supply is on but the voltage "+mt3Fmt1(st.V)+" V is at or below the friction threshold, so the motor is stalled. Raise the voltage until it turns."))
      :T("أطفأت المصدر: انقطع الجهد فتوقف المحرك وعاد مقياس السرعة إلى الصفر، ولا تسجيل والمصدر مطفأ.","You switched the supply off: the voltage stopped, the motor halted and the tachometer returned to zero, and there is no recording with the supply off.");
  };
  const toggleRev=()=>{
    b.rev=!b.rev;paintAll();kickSpin();
    const st=mt3State(b,smp());
    hint.textContent=st.running
      ?T("قلبت جسر الاتجاه بيدك: انعكس التيار في ملف المحرك فانعكس دورانه وبقيت سرعته على مقياس السرعة عند الجهد نفسه. سجّل صفًا عكسيًا.","You flipped the direction bridge by hand: the current in the motor coil reversed, so its rotation reversed while its speed stayed on the tachometer at the same voltage. Record a reversed row.")
      :T("قلبت جسر الاتجاه والمحرك واقف: سيدور عكسيًا عند التشغيل فوق العتبة.","You flipped the direction bridge with the motor standing: it will turn in reverse when run above the threshold.");
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_MT3.SAMPLES[sm.ix0],ex=mt3Extract(sm.rows,sm);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة المصدر","Supply power"),sub:b.power?T("يعمل","ON"):T("مطفأ","OFF"),on:b.power},
         {label:T("اتجاه الدوران","Rotation direction"),sub:b.rev?T("عكسي","Reverse"):T("أمامي","Forward"),on:b.rev}],
       pick:i=>{if(session.finished)return;if(i===0)togglePower();else toggleRev();}},
      {title:T("جهد المصدر","Supply voltage"),
       options:LAB_MT3.VOLTS.map((v,i)=>({label:v+" V",
         sub:i===b.vst?T("الجهد الآن","Voltage now"):(ex.pts.some(p=>p.vst===i)?T("محسوب في جدولك","Counted in your table"):T("لم يُقَس بعد","Not measured yet")),
         on:i===b.vst})),
       pick:i=>{if(!session.finished)setVst(i);}},
      {title:T("المحرك قيد القياس","Motor in use"),
       lines:[T(sd.nameAr,sd.nameEn),
         T("جهود محسوبة ","Counted voltages ")+ex.gates.distinct+"/"+LAB_MT3.NEED,
         ex.gates.hasRev?T("صف اتجاه عكسي محسوب","A reversed-direction row is counted"):T("لا صف اتجاه عكسي بعد","No reversed-direction row yet")]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#mt3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#mt3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  let drag=null;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),KB=MT3G.knob,PD=MT3G.pads;
    if(Math.hypot(p.x-KB.cx,p.y-KB.cy)<=KB.r+16){
      drag={id:e.pointerId,last:Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI,acc:0,start:b.vst};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.minus.x&&p.x<=PD.minus.x+PD.minus.w){setVst(b.vst-1);return;}
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.plus.x&&p.x<=PD.plus.x+PD.plus.w){setVst(b.vst+1);return;}
    if(Math.hypot(p.x-(MT3G.psu.x+MT3G.psu.w-38),p.y-(MT3G.psu.y+MT3G.psu.h-36))<40){togglePower();e.preventDefault();return;}
    if(Math.abs(p.x-MT3G.bridge.cx)<=60&&Math.abs(p.y-MT3G.bridge.cy)<=44){toggleRev();e.preventDefault();return;}
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const p=svgPt(e),KB=MT3G.knob;
    const a=Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI;
    let d=a-drag.last;
    if(d>180)d-=360;else if(d<-180)d+=360;
    drag.last=a;drag.acc+=d;
    const v=Math.max(0,Math.min(LAB_MT3.VOLTS.length-1,
      Math.round(drag.start+drag.acc*(LAB_MT3.VOLTS.length-1)/270)));
    if(v!==b.vst){b.vst=v;paintScene();paintState();kickSpin();}
  });
  const endDrag=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    drag=null;paintAll();announce();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#mt3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    if(e.key==="ArrowRight"||e.key==="ArrowUp"){e.preventDefault();setVst(b.vst+1);}
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown"){e.preventDefault();setVst(b.vst-1);}
    else if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleRev();}
  });
  q("#mt3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),st=mt3State(b,sm);
    if(!b.power){
      hint.textContent=T("التسجيل مرفوض الآن: المصدر مطفأ فالمحرك واقف ولا سرعة تُقاس، وأي صف الآن بلا دوران ويُفسد خطك. شغّل المصدر بمفتاحه أو من القائمة الجانبية ثم اقرأ وسجّل.",
        "Recording is refused now: the supply is off, so the motor stands still and there is no speed to measure, and any row now carries no rotation and would spoil your line. Switch the supply on with its rocker or from the side menu, then read and record.");
      return;
    }
    if(!st.running){
      hint.textContent=T("التسجيل مرفوض الآن: الجهد على الفولتميتر عند عتبة الاحتكاك أو دونها فالمحرك متعثّر وسرعته صفر، وصف الصفر لا يقع على خط السرعة. ارفع الجهد بمقبضه حتى يدور المحرك ثم اقرأ وسجّل.",
        "Recording is refused now: the voltage "+mt3Fmt1(st.V)+" V is at or below the friction threshold, so the motor is stalled and its speed is zero, and a zero row does not lie on the speed line. Raise the voltage with its knob until the motor turns, then read and record.");
      return;
    }
    if(sm.rows.length>=LAB_MT3.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لصفوف هذا المحرك: أكمل من الرسم والاستخراج أو احذف صفًا من جدوله.","You reached the maximum number of rows for this motor: continue from the graph and extraction, or delete a row from its table.");return;}
    typeRec([
      {title:"Voltage V",unit:"V",min:0,max:15,_true:st.V,
       hint:T("اقرأ الفولتميتر لأقرب 0.1 V واكتب الجهد بنفسك.","Read the voltmeter to the nearest 0.1 V and type the voltage yourself.")},
      {title:"Speed n",unit:"rpm",min:0,max:10000,_true:st.n,
       hint:T("اقرأ مقياس السرعة لأقرب 10 rpm واكتب السرعة بنفسك؛ تتسجل كما كتبتها.","Read the tachometer to the nearest 10 rpm and type the speed yourself; recorded as typed.")}],
    function(vals){
    const Vv=vals[0],nv=vals[1];
    const cause=sm.rows.some(r=>r.counted&&r.vst===b.vst&&r.rev===b.rev)?"repeat":null;
    const rowN=sm.rows.length+1;
    sm.rows.push({vst:b.vst,V:Vv,n:nv,rev:b.rev,counted:!cause,cause:cause});
    if(cause)hint.textContent=T("سجّلت الصف "+rowN+" لهذا المحرك، لكنه مستبعد من الاستخراج: الجهد "+mt3Fmt1(Vv)+" V في الاتجاه نفسه محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: جهود مختلفة بمدى واسع، والجهد التالي المقترح "+LAB_MT3.VOLTS[mt3NextVst(sm)]+" V.",
      "You recorded row "+rowN+" for this motor, but it is excluded from the extraction: the voltage "+mt3Fmt1(Vv)+" V in the same direction is already counted in your table, and repeating it adds no new point to the line. What is required: different voltages over a wide span, the next suggested being "+LAB_MT3.VOLTS[mt3NextVst(sm)]+" V.");
    else hint.textContent=T("سجّلت الصف "+rowN+" لهذا المحرك: الجهد "+mt3Fmt1(Vv)+" V "+(b.rev?"عكسيًا":"أماميًا")+" والسرعة "+nv+" rpm، وهو محسوب في الاستخراج. الجهد التالي المقترح "+LAB_MT3.VOLTS[mt3NextVst(sm)]+" V.",
      "You recorded row "+rowN+" for this motor: voltage "+mt3Fmt1(Vv)+" V "+(b.rev?"in reverse":"forward")+" and speed "+nv+" rpm, and it counts in the extraction. The next voltage suggested is "+LAB_MT3.VOLTS[mt3NextVst(sm)]+" V.");
    paintAll();
    });
  };
  paintAll();kickSpin();
}
/* ---------- Exp 20 readings table, graph and extraction ---------- */
function paintMt3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#mt3TblPanel"),pD=stage.querySelector("#mt3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=mt3Smp(b),sd=LAB_MT3.SAMPLES[smp.ix0];
  const ex=mt3Extract(smp.rows,smp),g=ex.gates;
  const causeTxt=c=>c==="repeat"
    ?T("مستبعد: جهد واتجاه محسوبان من قبل","Excluded: a voltage and direction already counted")
    :T("محسوب","Counted");
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T(sd.nameAr,"the "+sd.nameEn.toLowerCase())}</b>${T(" · السرعة تتناسب مع الجهد فوق عتبة الاحتكاك"," · the speed is proportional to the voltage above the friction threshold")}</p>`;
  th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("الجهد V (V)","Voltage V (V)")}</th><th>${T("السرعة n (rpm)","Speed n (rpm)")}</th><th>${T("الاتجاه","Direction")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${mt3Fmt1(r.V)}</td><td dir="ltr">${r.n}</td><td>${r.rev?T("عكسي","Reverse"):T("أمامي","Forward")}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delmt3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="mt3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل صفوف هذا المحرك والبدء من جديد","Clear all rows of this motor and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delmt3]").forEach(bt=>bt.onclick=()=>{smp.rows.splice(+bt.dataset.delmt3,1);if(session._mt3Paint)session._mt3Paint();});
  const clr=pT.querySelector("#mt3ClearSmp");
  if(clr)clr.onclick=()=>{smp.rows=[];if(session._mt3Paint)session._mt3Paint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : السرعة ضد الجهد، وثابت المحرك وعتبة الاحتكاك من ميل الخط وقاطعه"," : the speed against the voltage, and the motor constant and friction threshold from the slope and intercept")}</h3>`;
  const fit=ex.ok?{slope:ex.slope,inter:ex.inter}:null;
  out+=labPlot12(ex.pts.map(p=>({x:p.V,y:p.n})),{prefix:"mt3G",
    aria:T("رسم السرعة ضد الجهد من صفوفك","Graph of the speed against the voltage from your rows"),
    xTitle:T("الجهد V (V)","Voltage V (V)"),
    yTitle:T("السرعة n (rpm)","Speed n (rpm)"),
    xMin:0,yMin:0,xMax:13,yMax:10000,fit:fit,
    xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد ستة جهود محسوبة مختلفة بمدى 6 V على الأقل وبينها جهد عند 10 V أو أكثر وصف اتجاه عكسي: جهودك المحسوبة الآن ","The extraction opens after six different counted voltages spanning at least 6 V with a voltage at 10 V or more and a reversed-direction row among them: your counted voltages now are ")}${AR(g.distinct)}${T(" ومداها "," with a span of ")}${mt3Fmt1(g.span)} V${g.hasHigh?T(" وبينها جهد عالٍ"," and a high voltage among them"):T(" ولا جهد عالٍ بينها بعد"," and no high voltage among them yet")}${g.hasRev?T(" وبينها صف عكسي"," and a reversed row among them"):T(" ولا صف عكسي بينها بعد"," and no reversed row among them yet")}${T(". أكمل القياس عند جهود ناقصة موزعة على المدى كله حتى يثبت ميل الخط وقاطعه.",". Complete the measurement at the missing voltages, spread over the whole range, so the slope and intercept of the line are pinned down.")}</p>`;
    if(g.repeat)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد لتكرار جهده واتجاهه، فالجهد الواحد يعطي نقطة واحدة على الخط وتكراره لا يوسّع المدى. المطلوب: جهود مختلفة من الواطي إلى العالي.","The honesty gate: your table holds a row excluded for repeating its voltage and direction, for one voltage gives one point on the line and repeating it does not widen the span. What is required: different voltages from low to high.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("النقطة ","Point ")}${AR(pi+1)}${T(": جهد "," : voltage ")}${mt3Fmt1(p.V)} V${T(" وسرعة "," and speed ")}${p.n} rpm</span><b dir="ltr">V·n = ${Math.round(p.V*p.n)}, V² = ${mt3Fmt1(p.V*p.V)}</b></div>`;
  });
  const score=orbGradeB(ex.err);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("المجاميع عبر نقاطك كلها","The sums across all your points")}</span><b dir="ltr">n = ${ex.n}, ΣV = ${mt3Fmt1(ex.sumX)}, Σn = ${ex.sumY}, ΣV² = ${mt3Fmt1(ex.sumXX)}, Σ(V·n) = ${Math.round(ex.sumXY)}</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("ميل خط أفضل مطابقة وقاطعه","The slope and intercept of the best fit line")}</span><b dir="ltr">slope = (nΣVn − ΣVΣn)/(nΣV² − (ΣV)²) = ${ex.slope.toFixed(1)} rpm/V, intercept = ${Math.round(ex.inter)} rpm</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("التعويض: ثابت المحرك هو الميل، والعتبة من قاطع الجهد","Substituting: the motor constant is the slope, and the threshold from the voltage intercept")}</span><b dir="ltr">km = slope = ${ex.km.toFixed(1)} rpm/V, V0 = −intercept/slope = ${ex.V0.toFixed(2)} V</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("القيمتان الحقيقيتان لهذا المحرك ونسبة خطأ ثابتك المستخرج","The true values of this motor and the percentage error of your extracted constant")}</span><b dir="ltr">km true = ${smp.km} rpm/V, V0 true = ${smp.V0.toFixed(1)} V (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="mt3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=mt3Extract(s2.rows,s2);
    return T("المحرك ","Motor ")+(i2+1)+": "+(e2.ok?T("مكتمل، مستخرجه km = ","complete, its extraction km = ")+e2.km.toFixed(0)+" rpm/V"+T(" بخطأ "," with an error of ")+e2.err.toFixed(2)+"%":T("جهود محسوبة ","counted voltages ")+e2.gates.distinct+"/"+LAB_MT3.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#mt3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:20,rows:smp.rows.filter(r=>r.counted).map(r=>[r.V,r.n,r.rev?1:0]),
      cols:{V:["الجهد V (V)","Voltage V (V)"],n:["السرعة n (rpm)","Speed n (rpm)"],rev:["عكسي","Reversed"]},
      meta:{motor:smp.key,runs:ex.n,slope:+ex.slope.toFixed(1),kmExt:+ex.km.toFixed(1),v0Ext:+ex.V0.toFixed(2)},
      graph:{pts:ex.pts.map(p=>[+p.V.toFixed(1),p.n])},
      result:{sym:"km",value:+ex.km.toFixed(0),unit:"rpm/V",accepted:smp.km,errPct:ex.err}};}catch(e){}
    const explain=T(
      "قست ثابت "+sd.nameAr+" وعتبة احتكاكه: بدّلت جهد المصدر بمقبضه وقرأت الجهد على الفولتميتر والسرعة على مقياس السرعة، وقلبت الاتجاه لصف عكسي بقيت سرعته كما هي. رسمت n ضد V فجاءت نقاطك على خط ميله "+ex.slope.toFixed(1)+" rpm لكل فولت وقاطعه "+Math.round(ex.inter)+" rpm، فثابت المحرك km = "+ex.km.toFixed(1)+" rpm/V ضد الحقيقي "+smp.km+" بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة، وعتبة الاحتكاك V0 = "+ex.V0.toFixed(2)+" V من قاطع الجهد. الدرس: عزم المحرك من قوة المجال على ملفه، والمبدّل يقلب التيار كل نصف دورة ليبقى العزم في جهة الدوران، والاحتكاك يفرض عتبة قبل أن يدور أصلًا.",
      "You measured the constant of "+sd.nameEn+" and its friction threshold: you changed the supply voltage with its knob and read the voltage on the voltmeter and the speed on the tachometer, reversing the direction for a reversed row whose speed stayed the same. You plotted n against V and your points fell on a line whose slope is "+ex.slope.toFixed(1)+" rpm per volt and whose intercept is "+Math.round(ex.inter)+" rpm, so the motor constant km = "+ex.km.toFixed(1)+" rpm/V against the true "+smp.km+", an error of "+ex.err.toFixed(2)+" percent, and the friction threshold V0 = "+ex.V0.toFixed(2)+" V from the voltage intercept. The lesson: the motor torque comes from the field force on its coil, the commutator flips the current every half turn to keep the torque in the direction of rotation, and friction imposes a threshold before it turns at all.");
    completeExp(session.exp,score,explain);
    if(session._mt3Paint)session._mt3Paint();
  };
}
/* ---------- Exp 20 registration glue ---------- */
LAB_BENCH_BUILDERS[20]=buildMt3Bench;
window.ORB_LAB_20={meta:{id:20,engine:"1.0"},
  mount:function(session){return buildMt3Bench(session);},
  paintData:function(session){return paintMt3Data(session);},
  extract:mt3Extract,scene:mt3SceneInner,smp:mt3Smp,
  state:mt3StateOf,MT:LAB_MT3,genSamples:mt3GenSamples,
  vdisp:mt3Vdisp,ndisp:mt3Ndisp};
