/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 49 (the Earth's
   magnetic field, Magnetism Specialty Batch 2 conversion to the
   optics standard). Two passive measurements, so this bench has
   no power supply and no power switch. Stage one: a dip circle
   on a rotating base. In the magnetic meridian the needle rests
   at the true dip delta; turned through an azimuth phi away
   from the meridian the apparent dip obeys
   tan(delta') = tan(delta) / cos(phi), so cot(delta') plotted
   against cos(phi) is a line through the origin whose slope is
   cot(delta). The student rotates the base by hand to at least
   six azimuths including the meridian and 45 degrees or more,
   reads the apparent dip on the printed scale and records it.
   Stage two: a small magnet of stated magnetic moment and
   moment of inertia suspended to oscillate in the horizontal
   plane, timed with a scaled stopwatch in the student's own
   hands over chosen counts of oscillations; time plotted
   against count is a line whose slope is the period T, and
   Bh = 4 pi^2 I / (m T^2). The total field B = Bh / cos(delta)
   is built from the student's own two slopes and compared
   with the accepted session field. Three magnets are the
   samples, each with its own timing rows; the dip rows are
   shared, and completing the dip graph with any one magnet
   satisfies the goal. A timing whose recorded time does not
   match its stated count of oscillations is excluded by name
   as a miscount, and repeating an azimuth or a count is
   excluded by name.
   Aim audit and plausibility (2026-12-11): the shipped bench
   read one dip angle and timed twenty oscillations once, so
   neither quantity came from a graph. The redesign authorised
   for this batch makes both quantities slope extractions over
   many readings. Constants verified: session total fields 40,
   42 and 44 microtesla with dip 41 to 45 degrees are the
   Egyptian range (total field in Egypt about 40 to 45
   microtesla, dip in the low-to-mid forties, horizontal
   component about 28 to 33 microtesla); the stated magnets
   (moments 0.60, 0.90 and 1.35 A m^2, moment of inertia
   7.5 x 10^-6 kg m^2, a bar of about 10 cm and 9 g) then
   oscillate with periods 2.6 to 4.2 s, so counts of 6 to 24
   oscillations span the timing graph well. The stopwatch runs
   at twice real time (experiment seconds), halving the real
   duration while the learner's reaction error, about
   +-0.12 s per press in real time, is audited in the scatter
   simulation: over every session field, dip and magnet with
   200 seeds each, the worst total-field error is 3.18 percent
   with that harsh reaction model and 0.63 percent for a
   perfect learner, inside the standing 3.5 percent rule.
   Per-session seeded scatter at instrument granularity: the
   apparent-dip reading carries orbScatter amp 0.35 degrees on
   its half-degree grid.
   Registration: LAB_BENCH_BUILDERS[49] = buildEf3Bench and
   window.ORB_LAB_49. Descriptor, theory and quiz stay in
   index.html; the fs49 shell reads this module at run time.
   Apparatus drawn with ORB_MAG_KIT; samples in the dock popover
   only, stage, azimuth and count stations in the glass side
   menu, the dip base, the stopwatch and the pads in the scene
   as the same hand controls. No in-scene panels or permanent
   text: values live on the instruments, the dock, the menu
   and the drawers.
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
/* ---------- Exp 49 constants and the Earth-field physics ---------- */
const LAB_EF3={
  BSET:[40,42,44],DIPSET:[41,42,43,44,45],SCALE:2,
  AZ:[-60,-45,-30,-15,0,15,30,45,60],
  COUNTS:[4,6,8,10,12,14,16,18,20,22,24],
  DIPNEED:6,TIMENEED:6,TIMESPAN:12,TIMEHIGH:18,MAXROWS:28,
  SAMPLES:[
    {key:"a",m:0.90,I:7.5e-6,nameAr:"المغناطيس أ · m = 0.90 A·m²",nameEn:"Magnet A · m = 0.90 A·m²"},
    {key:"b",m:0.60,I:7.5e-6,nameAr:"المغناطيس ب · m = 0.60 A·m²",nameEn:"Magnet B · m = 0.60 A·m²"},
    {key:"c",m:1.35,I:7.5e-6,nameAr:"المغناطيس ج · m = 1.35 A·m²",nameEn:"Magnet C · m = 1.35 A·m²"}
  ]
};
function ef3Fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function ef3Fmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function ef3GenSamples(){
  return LAB_EF3.SAMPLES.map((def,i)=>({key:def.key,ix0:i,m:def.m,I:def.I,rows:[]}));
}
function ef3Smp(b){return b.samples[b.ix];}
function ef3BhAcc(b){return b.Bacc*Math.cos(b.dip*Math.PI/180);}
function ef3Period(b,sm){
  return 2*Math.PI*Math.sqrt(sm.I/(sm.m*ef3BhAcc(b)*1e-6));
}
/* Standing apparent-dip reading at the chosen azimuth, on the
   half-degree grid of the printed scale with seeded scatter. */
function ef3DipDisp(b){
  const phi=LAB_EF3.AZ[b.azIx];
  const ap=Math.atan(Math.tan(b.dip*Math.PI/180)
    /Math.cos(phi*Math.PI/180))*180/Math.PI;
  const sc=(typeof orbScatter==="function")
    ?orbScatter("ef49dip:"+phi,0.35):0;
  return Math.round((ap+sc)*2)/2;
}
function ef3NextAz(b){
  const counted=b.dipRows.filter(r=>r.counted).map(r=>r.phi);
  for(const v of [0,-45,45,-60,60,-15,30,-30,15])
    if(counted.indexOf(v)<0)return v;
  return 0;
}
function ef3NextCount(sm){
  const counted=sm.rows.filter(r=>r.counted).map(r=>r.N);
  for(const v of [6,12,18,24,8,14,20,22,10,16,4])
    if(counted.indexOf(v)<0)return v;
  return 24;
}
function ef3State(b,sm){
  return {stage:b.stage,phi:LAB_EF3.AZ[b.azIx],dipDisp:ef3DipDisp(b),
    N:LAB_EF3.COUNTS[b.nIx],watch:b.watchT,running:!!b.watchRun,
    nextPhi:ef3NextAz(b),nextN:ef3NextCount(sm)};
}
/* The extraction, pure: dip slope cot(delta) from cot(delta')
   against cos(phi) through the origin, period slope T from
   time against count with a free intercept, then Bh and the
   total field from the student's own two slopes. */
function ef3Extract(b,sm){
  const dipCounted=[],dipExcluded=[];
  (b.dipRows||[]).forEach(r=>{
    const row={phi:r.phi,dip:r.dip,cos:r.cos,cot:r.cot,
      counted:r.counted,cause:r.cause||null};
    if(r.counted)dipCounted.push(row);else dipExcluded.push(row);
  });
  const timeCounted=[],timeExcluded=[];
  (sm.rows||[]).forEach(r=>{
    const row={N:r.N,t:r.t,counted:r.counted,cause:r.cause||null};
    if(r.counted)timeCounted.push(row);else timeExcluded.push(row);
  });
  const dpts=dipCounted.slice().sort((a,b2)=>a.phi-b2.phi);
  const tpts=timeCounted.slice().sort((a,b2)=>a.N-b2.N);
  const dipDistinct=new Set(dpts.map(p=>p.phi)).size;
  const timeDistinct=new Set(tpts.map(p=>p.N)).size;
  const timeSpan=tpts.length?Math.max.apply(null,tpts.map(p=>p.N))
    -Math.min.apply(null,tpts.map(p=>p.N)):0;
  const gates={dipDistinct:dipDistinct,dipNeed:LAB_EF3.DIPNEED,
    dipHasZero:dpts.some(p=>p.phi===0),
    dipHasFar:dpts.some(p=>Math.abs(p.phi)>=45),
    timeDistinct:timeDistinct,timeNeed:LAB_EF3.TIMENEED,
    timeSpan:timeSpan,
    timeHasHigh:tpts.some(p=>p.N>=LAB_EF3.TIMEHIGH),
    dipRepeat:dipExcluded.some(r=>r.cause==="repeat"),
    timeRepeat:timeExcluded.some(r=>r.cause==="repeat"),
    miscount:timeExcluded.some(r=>r.cause==="miscount")};
  const dipOk=dipDistinct>=LAB_EF3.DIPNEED&&gates.dipHasZero&&gates.dipHasFar;
  const timeOk=timeDistinct>=LAB_EF3.TIMENEED&&timeSpan>=LAB_EF3.TIMESPAN
    &&gates.timeHasHigh;
  if(!dipOk||!timeOk)
    return {ok:false,dipOk:dipOk,timeOk:timeOk,dpts:dpts,tpts:tpts,
      dipExcluded:dipExcluded,timeExcluded:timeExcluded,gates:gates};
  let sxx=0,sxy=0;
  dpts.forEach(p=>{sxx+=p.cos*p.cos;sxy+=p.cos*p.cot;});
  const cotSlope=sxy/sxx;
  const dipEst=Math.atan(1/cotSlope)*180/Math.PI;
  const n=tpts.length;
  let sx=0,sy=0,sxx2=0,sxy2=0;
  tpts.forEach(p=>{sx+=p.N;sy+=p.t;sxx2+=p.N*p.N;sxy2+=p.N*p.t;});
  const T=(n*sxy2-sx*sy)/(n*sxx2-sx*sx);
  const inter=(sy-T*sx)/n;
  const Bh=4*Math.PI*Math.PI*sm.I/(sm.m*T*T)*1e6;
  const B=Bh/Math.cos(dipEst*Math.PI/180);
  const err=Math.abs(B-b.Bacc)/b.Bacc*100;
  const bhErr=Math.abs(Bh-ef3BhAcc(b))/ef3BhAcc(b)*100;
  return {ok:true,dipOk:true,timeOk:true,dpts:dpts,tpts:tpts,
    dipExcluded:dipExcluded,timeExcluded:timeExcluded,gates:gates,
    dipSumXX:sxx,dipSumXY:sxy,cotSlope:cotSlope,dipEst:dipEst,
    timeSumX:sx,timeSumY:sy,T:T,inter:inter,Bh:Bh,B:B,err:err,
    bhAcc:ef3BhAcc(b),bhErr:bhErr};
}
function ef3StateOf(b,sm){return ef3State(b,sm);}
/* ---------- Exp 49 scene geometry (720 x 500) ---------- */
const EF3G={dip:{cx:196,cy:216,r:118},mag:{cx:496,cy:64,w:216,h:252},
  watch:{cx:496,cy:404,r:54},
  pads:{y:432,h:40,minus:{x:120,w:46},plus:{x:216,w:46}}};
function ef3SceneInner(b){
  const MK=window.ORB_MAG_KIT,sm=ef3Smp(b),sd=LAB_EF3.SAMPLES[sm.ix0];
  const st=ef3State(b,sm);
  const settle=b.dipSettleT
    ?6*Math.exp(-(Date.now()-b.dipSettleT)/700)
      *Math.cos((Date.now()-b.dipSettleT)/160):0;
  const magAngle=38*Math.sin(2*Math.PI*(b.expClock||0)/ef3Period(b,sm));
  return MK.defs("ef3")+MK.room({p:"ef3"})
   +MK.dipCircle({p:"ef3",cx:EF3G.dip.cx,cy:EF3G.dip.cy,r:EF3G.dip.r,
      angleDeg:st.dipDisp+settle,azimuthDeg:st.phi,
      label:T("دائرة الميل · سمت "+st.phi+"°","DIP CIRCLE · AZIMUTH "+st.phi+"°"),labelW:190})
   +MK.suspendedMagnet({p:"ef3",cx:EF3G.mag.cx,y:EF3G.mag.cy,
      w:EF3G.mag.w,h:EF3G.mag.h,angleDeg:magAngle,
      label:T(sd.nameAr,sd.nameEn),labelW:200})
   +MK.stopwatch({p:"ef3",cx:EF3G.watch.cx,cy:EF3G.watch.cy,r:EF3G.watch.r,
      valueText:ef3Fmt1(b.watchT||0),running:b.watchRun,
      label:T("ساعة الإيقاف","STOPWATCH"),
      sub:T("الهدف "+st.N+" ذبذبة","TARGET "+st.N+" OSC"),subW:130})
   +MK.pads({p:"ef3",minus:{x:EF3G.pads.minus.x,y:EF3G.pads.y,w:EF3G.pads.minus.w,h:EF3G.pads.h},
      plus:{x:EF3G.pads.plus.x,y:EF3G.pads.y,w:EF3G.pads.plus.w,h:EF3G.pads.h}})
   +(b.stage==="dip"
     ?`<rect x="52" y="52" width="288" height="372" rx="16" fill="none" stroke="#2fd4a7" stroke-opacity=".55" stroke-width="2"/>`
     :`<rect x="380" y="40" width="232" height="428" rx="16" fill="none" stroke="#2fd4a7" stroke-opacity=".55" stroke-width="2"/>`);
}
function buildEf3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=ef3GenSamples();
    b.ix=0;b.stage="dip";b.azIx=4;b.nIx=2;
    b.dipRows=[];b.watchT=0;b.watchRun=false;b.watchStart=0;
    b.expClock=0;b.clock0=Date.now();b.dipSettleT=0;b.tblOpen=false;
    if(typeof b.Bacc!=="number")b.Bacc=42;
    if(typeof b.dip!=="number")b.dip=43;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="ef3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="ef3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل مجال الأرض: أدر قاعدة دائرة الميل بيدك بين سمتاتها واقرأ الميل الظاهري، والمس ساعة الإيقاف لتشغيلها وإيقافها بيدك أثناء عد ذبذبات المغناطيس المعلّق، وبدّل المغناطيسات من قائمة العينات في الدوك","The Earth-field workspace: rotate the dip-circle base by hand between its azimuths and read the apparent dip, tap the stopwatch to start and stop it by hand while counting the suspended magnet's oscillations, and switch magnets from the dock sample popover")}"><svg id="ef3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة واقعية: دائرة ميل على قاعدة دوّارة ومغناطيس معلّق في علبة زجاجية وساعة إيقاف بيد المتعلم","A realistic bench: a dip circle on a rotating base, a suspended magnet in a glass case and a stopwatch in the learner's hand")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="ef3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="ef3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs49-ctl" id="ef3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="ef3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="ef3Hint"></p>
   <div id="ef3TblPanel" style="display:none"></div>
   <div id="ef3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#ef3Hint"),svg=q("#ef3Svg");
  const smp=()=>ef3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=ef3SceneInner(b);};
  /* one experiment clock drives the magnet swing and the
     stopwatch, so motion and watch share a time base */
  let rafId=null,lastPaint=0;
  const tickClock=now=>{
    if(!document.getElementById("ef3Svg")){rafId=null;return;}
    b.expClock=(Date.now()-b.clock0)*LAB_EF3.SCALE/1000;
    if(b.watchRun)b.watchT=b.expClock-b.watchStart;
    if(now-lastPaint>50){lastPaint=now;paintScene();
      const ro=q("#ef3Readout");
      if(ro&&b.stage==="time")ro.textContent="N = "+LAB_EF3.COUNTS[b.nIx]
        +" · "+T("اقرأ ساعة الإيقاف واكتب عند التسجيل","Read the stopwatch · type on Record");}
    rafId=requestAnimationFrame(tickClock);
  };
  rafId=requestAnimationFrame(tickClock);
  const paintState=()=>{
    const sm=smp(),sd=LAB_EF3.SAMPLES[sm.ix0],ex=ef3Extract(b,sm),st=ef3State(b,sm);
    const done=b.samples.filter(s2=>ef3Extract(b,s2).ok).length;
    const tb=q("#ef3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")
      +" ("+(b.dipRows.length+sm.rows.length)+")";
    const rb=q("#ef3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :b.stage==="dip"
      ?T("تسجيل الميل عند سمت "+st.phi+"°","Record the dip at azimuth "+st.phi+"°")
      :T("تسجيل زمن "+st.N+" ذبذبة","Record the time of "+st.N+" oscillations");
    const ro=q("#ef3Readout");
    if(ro)ro.textContent=b.stage==="dip"
      ?"φ = "+st.phi+"° · "+T("اقرأ المنقلة واكتب عند التسجيل","Read the protractor · type on Record")
      :"N = "+st.N+" · "+T("اقرأ ساعة الإيقاف واكتب عند التسجيل","Read the stopwatch · type on Record");
    const stx=q("#ef3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id49=T(sd.nameAr,sd.nameEn)+" ("+(b.ix+1)+"/3)";
        const rec49=T("اتسجل: سمتات ميل محسوبة ","Recorded: counted dip azimuths ")
          +ex.gates.dipDistinct+T(" من "," of ")+LAB_EF3.DIPNEED
          +(ex.gates.dipHasZero?T(" · خط الزوال محسوب"," · the meridian is counted"):T(" · لا خط زوال بعد"," · no meridian yet"))
          +(ex.gates.dipHasFar?T(" · سمت بعيد محسوب"," · a far azimuth is counted"):T(" · لا سمت بعيد بعد"," · no far azimuth yet"))
          +T(" · أعداد توقيت محسوبة لهذا المغناطيس "," · counted timing counts for this magnet ")
          +ex.gates.timeDistinct+T(" من "," of ")+LAB_EF3.TIMENEED
          +T(" · مدى العدد "," · count span ")+ex.gates.timeSpan+" / "+LAB_EF3.TIMESPAN
          +(ex.gates.timeHasHigh?T(" · عدد عالٍ محسوب"," · a high count is counted"):T(" · لا عدد عالٍ بعد"," · no high count yet"))
          +T(" · مغناطيسات مكتملة "," · completed magnets ")+done+"/3.";
        let step49,nxt49;
        if(b.stage==="dip"){
          step49=T("الخطوة: ","Step: ")+id49+T(": مرحلة الميل، القاعدة عند سمت "+st.phi+"° من خط الزوال والإبرة مستقرة عند ميل ظاهري على التدريج.",": the dip stage, the base at azimuth "+st.phi+"° from the meridian and the needle at rest at an apparent dip on the scale.");
          nxt49=ex.dipOk
            ?T("رسم الميل اكتمل. انتقل إلى مرحلة التوقيت بلمس المغناطيس المعلّق أو من القائمة الجانبية.","The dip graph is complete. Move to the timing stage by tapping the suspended magnet or from the side menu.")
            :T("اقرأ طرف الإبرة على التدريج وسجّل الصف، ثم أدر القاعدة إلى السمت التالي المقترح "+st.nextPhi+"°.","Read the needle tip on the scale and record the row, then rotate the base to the next suggested azimuth "+st.nextPhi+"°.");
        }else if(b.watchRun){
          step49=T("الخطوة: ","Step: ")+id49+T(": مرحلة التوقيت، ساعة الإيقاف تعمل والمغناطيس يتذبذب حول خط الزوال. عدّ ذبذبة كاملة كل عودة إلى العبور نفسه.",": the timing stage, the stopwatch is running and the magnet oscillates about the meridian. Count one full oscillation at each return to the same crossing.");
          nxt49=T("عند إتمام الذبذبة "+st.N+" المس ساعة الإيقاف لإيقافها في اللحظة نفسها، ثم سجّل الزمن.","At the completion of oscillation "+st.N+", tap the stopwatch to stop it at that same instant, then record the time.");
        }else if(ex.ok){
          step49=T("الخطوة: ","Step: ")+id49+T(": رسما الميل والتوقيت اكتملا والاستخراج مفتوح.",": the dip and timing graphs are complete and the extraction is open.");
          nxt49=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس سمتًا أو عددًا آخر لتقوية الميلين.","Open the graph and extraction panel and press the finish button, or measure another azimuth or count to strengthen the slopes.");
        }else{
          step49=T("الخطوة: ","Step: ")+id49+T(": مرحلة التوقيت، الهدف "+st.N+" ذبذبة وساعة الإيقاف واقفة عند "+ef3Fmt1(b.watchT||0)+" ثانية تجربة.",": the timing stage, the target is "+st.N+" oscillations and the stopwatch stands at "+ef3Fmt1(b.watchT||0)+" experiment seconds.");
          nxt49=b.watchT>0
            ?T("سجّل هذا الزمن لعدد "+st.N+" ذبذبة، ثم انتقل إلى العدد التالي المقترح "+st.nextN+".","Record this time for "+st.N+" oscillations, then move to the next suggested count "+st.nextN+".")
            :T("المس ساعة الإيقاف لحظة عبور المغناطيس خط الزوال لتبدأ التوقيت بيدك، وعدّ حتى "+st.N+" ذبذبة.","Tap the stopwatch at the instant the magnet crosses the meridian to start timing by hand, and count to "+st.N+" oscillations.");
        }
        stx.textContent=step49+"\n"+rec49+"\n"+T("اللي جاي: ","Next: ")+nxt49;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintEf3Data(session);};
  session._ef3Paint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;b.watchRun=false;b.watchT=0;
    paintAll();
    const sd=LAB_EF3.SAMPLES[smp().ix0];
    hint.textContent=T("بدّلت المغناطيس المعلّق إلى "+sd.nameAr+": أزمنته محفوظة كما تركتها وصفوف الميل مشتركة، وبيانات المغناطيسات الأخرى محفوظة ولا تتداخل أبدًا.",
      "You switched the suspended magnet to "+sd.nameEn+": its timings are preserved exactly as you left them and the dip rows are shared, and the data of the other magnets are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const setStage=s2=>{
    if(b.stage===s2){paintAll();return;}
    b.stage=s2;paintAll();
    hint.textContent=s2==="dip"
      ?T("انتقلت إلى مرحلة الميل: أدر قاعدة دائرة الميل بيدك بين السمتات واقرأ الميل الظاهري عند كل سمت وسجّله.","You moved to the dip stage: rotate the dip-circle base by hand between the azimuths, read the apparent dip at each azimuth and record it.")
      :T("انتقلت إلى مرحلة التوقيت: اختر عدد الذبذبات ووقّته بساعة الإيقاف بيدك من عبور خط الزوال إلى العودة نفسها.","You moved to the timing stage: choose a count of oscillations and time it with the stopwatch by hand from a meridian crossing to the same return.");
  };
  const setAzIx=v=>{
    const nv=Math.max(0,Math.min(LAB_EF3.AZ.length-1,Math.round(v)));
    if(nv===b.azIx){paintAll();return;}
    b.azIx=nv;b.dipSettleT=Date.now();paintAll();
    const st=ef3State(b,smp());
    hint.textContent=T("أدرت قاعدة دائرة الميل بيدك إلى سمت "+st.phi+"° من خط الزوال: استقرت الإبرة عند ميل ظاهري على التدريج. اقرأ طرفها على التدريج وسجّل الصف.",
      "You rotated the dip-circle base by hand to azimuth "+st.phi+"° from the meridian: the needle settled at an apparent dip of "+ef3Fmt1(st.dipDisp)+"°. Read its tip on the scale and record the row.");
  };
  const setNIx=v=>{
    const nv=Math.max(0,Math.min(LAB_EF3.COUNTS.length-1,Math.round(v)));
    if(nv===b.nIx){paintAll();return;}
    b.nIx=nv;b.watchRun=false;b.watchT=0;paintAll();
    hint.textContent=T("اخترت هدف "+LAB_EF3.COUNTS[b.nIx]+" ذبذبة: المس ساعة الإيقاف لحظة عبور المغناطيس خط الزوال وعدّ حتى هذا العدد ثم أوقفها وسجّل.",
      "You chose a target of "+LAB_EF3.COUNTS[b.nIx]+" oscillations: tap the stopwatch at the instant the magnet crosses the meridian, count to this number, then stop it and record.");
  };
  const toggleWatch=()=>{
    if(b.watchRun){
      b.watchRun=false;
      b.watchT=b.expClock-b.watchStart;
      paintAll();
      hint.textContent=T("أوقفت ساعة الإيقاف بيدك عند "+ef3Fmt1(b.watchT)+" ثانية تجربة لهدف "+LAB_EF3.COUNTS[b.nIx]+" ذبذبة. سجّل هذا الزمن إن كان عدّك كاملًا، أو أعد التوقيت بلمس الساعة من جديد.",
        "You stopped the stopwatch by hand at "+ef3Fmt1(b.watchT)+" experiment seconds for a target of "+LAB_EF3.COUNTS[b.nIx]+" oscillations. Record this time if your count was complete, or time again by tapping the watch anew.");
    }else{
      b.watchRun=true;b.watchStart=b.expClock;b.watchT=0;
      paintAll();
      hint.textContent=T("شغّلت ساعة الإيقاف بيدك: عدّ ذبذبة كاملة كل عودة للمغناطيس إلى عبور خط الزوال في الاتجاه نفسه، وأوقفها عند إتمام الذبذبة "+LAB_EF3.COUNTS[b.nIx]+".",
        "You started the stopwatch by hand: count one full oscillation at each return of the magnet to the meridian crossing in the same direction, and stop it at the completion of oscillation "+LAB_EF3.COUNTS[b.nIx]+".");
    }
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_EF3.SAMPLES[sm.ix0],ex=ef3Extract(b,sm);
    return [
      {title:T("مرحلة القياس","Measurement stage"),
       options:[
         {label:T("مرحلة الميل","Dip stage"),sub:T("سمتات دائرة الميل","Dip-circle azimuths"),on:b.stage==="dip"},
         {label:T("مرحلة التوقيت","Timing stage"),sub:T("ذبذبات المغناطيس المعلّق","Suspended-magnet oscillations"),on:b.stage==="time"}],
       pick:i=>{if(!session.finished)setStage(i===0?"dip":"time");}},
      {title:T("سمت دائرة الميل φ","Dip-circle azimuth φ"),
       options:LAB_EF3.AZ.map((v,i)=>({label:"φ = "+v+"°",
         sub:i===b.azIx?T("السمت الآن","Azimuth now"):(ex.dpts.some(p=>p.phi===v)?T("محسوب في جدولك","Counted in your table"):T("لم يُقَس بعد","Not measured yet")),
         on:i===b.azIx})),
       pick:i=>{if(!session.finished){setStage("dip");setAzIx(i);}}},
      {title:T("عدد الذبذبات المستهدف N","Target oscillation count N"),
       options:LAB_EF3.COUNTS.map((v,i)=>({label:"N = "+v,
         sub:i===b.nIx?T("الهدف الآن","Target now"):(ex.tpts.some(p=>p.N===v)?T("محسوب في جدولك","Counted in your table"):T("لم يُوقَّت بعد","Not timed yet")),
         on:i===b.nIx})),
       pick:i=>{if(!session.finished){setStage("time");setNIx(i);}}},
      {title:T("المغناطيس قيد القياس","Magnet in use"),
       lines:[T(sd.nameAr,sd.nameEn),
         T("عزم القصور المعلن I = 7.5×10⁻⁶ kg·m²","Stated moment of inertia I = 7.5×10⁻⁶ kg·m²"),
         T("ساعة الإيقاف بضعف الزمن الحقيقي","The stopwatch runs at twice real time")]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#ef3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#ef3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  let drag=null;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),PD=EF3G.pads;
    if(Math.hypot(p.x-EF3G.watch.cx,p.y-EF3G.watch.cy)<=EF3G.watch.r+18){
      setStage("time");toggleWatch();e.preventDefault();return;
    }
    if(p.x>=380&&p.x<=612&&p.y>=40&&p.y<=340){
      setStage("time");e.preventDefault();return;
    }
    if(p.x>=52&&p.x<=340&&p.y>=52&&p.y<=424){
      if(b.stage!=="dip"){setStage("dip");e.preventDefault();return;}
      drag={kind:"az",id:e.pointerId,x0:p.x,az0:b.azIx};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.minus.x&&p.x<=PD.minus.x+PD.minus.w){
      if(b.stage==="dip")setAzIx(b.azIx-1);else setNIx(b.nIx-1);return;
    }
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.plus.x&&p.x<=PD.plus.x+PD.plus.w){
      if(b.stage==="dip")setAzIx(b.azIx+1);else setNIx(b.nIx+1);return;
    }
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const p=svgPt(e);
    const nv=Math.max(0,Math.min(LAB_EF3.AZ.length-1,
      Math.round(drag.az0+(p.x-drag.x0)/46)));
    if(nv!==b.azIx){b.azIx=nv;b.dipSettleT=Date.now();paintScene();paintState();}
  });
  const endDrag=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    drag=null;paintAll();
    const st=ef3State(b,smp());
    hint.textContent=T("أدرت قاعدة دائرة الميل بيدك إلى سمت "+st.phi+"° من خط الزوال: استقرت الإبرة عند ميل ظاهري على التدريج. اقرأ طرفها على التدريج وسجّل الصف.",
      "You rotated the dip-circle base by hand to azimuth "+st.phi+"° from the meridian: the needle settled at an apparent dip of "+ef3Fmt1(st.dipDisp)+"°. Read its tip on the scale and record the row.");
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#ef3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    if(e.key==="ArrowRight"||e.key==="ArrowUp"){
      e.preventDefault();
      if(b.stage==="dip")setAzIx(b.azIx+1);else setNIx(b.nIx+1);
    }else if(e.key==="ArrowLeft"||e.key==="ArrowDown"){
      e.preventDefault();
      if(b.stage==="dip")setAzIx(b.azIx-1);else setNIx(b.nIx-1);
    }else if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.stage==="time")toggleWatch();
      else setStage("time");
    }
  });
  q("#ef3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),st=ef3State(b,sm);
    if(b.stage==="dip"){
      if(b.dipRows.length>=LAB_EF3.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لصفوف الميل: أكمل من الرسم والاستخراج أو احذف صفًا من الجدول.","You reached the maximum number of dip rows: continue from the graph and extraction, or delete a row from the table.");return;}
      typeRec([{title:"Apparent dip δ′",unit:"°",min:1,max:89,_true:st.dipDisp,
        hint:T("اقرأ طرف الإبرة على تدريج دائرة الميل واكتب الميل الظاهري بنفسك؛ يتسجل كما كتبته.","Read the needle tip on the dip circle scale and type the apparent dip yourself; recorded as typed.")}],
      function(vals){
      const dipv=vals[0];
      const cause=b.dipRows.some(r=>r.counted&&r.phi===st.phi)?"repeat":null;
      const rowN=b.dipRows.length+1;
      b.dipRows.push({phi:st.phi,dip:dipv,
        cos:Math.cos(st.phi*Math.PI/180),
        cot:1/Math.tan(dipv*Math.PI/180),
        counted:!cause,cause:cause});
      if(cause)hint.textContent=T("سجّلت صف الميل "+rowN+"، لكنه مستبعد من الاستخراج: السمت "+st.phi+"° محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: سمتات مختلفة بينها خط الزوال وسمت بعيد، والسمت التالي المقترح "+ef3NextAz(b)+"°.",
        "You recorded dip row "+rowN+", but it is excluded from the extraction: the azimuth "+st.phi+"° is already counted in your table, and repeating it adds no new point to the line. What is required: different azimuths including the meridian and a far azimuth, the next suggested being "+ef3NextAz(b)+"°.");
      else hint.textContent=T("سجّلت صف الميل "+rowN+": سمت "+st.phi+"° وميل ظاهري "+ef3Fmt1(dipv)+"°، وهو محسوب في الاستخراج. السمت التالي المقترح "+ef3NextAz(b)+"°.",
        "You recorded dip row "+rowN+": azimuth "+st.phi+"° and apparent dip "+ef3Fmt1(dipv)+"°, and it counts in the extraction. The next azimuth suggested is "+ef3NextAz(b)+"°.");
      paintAll();
      });
      return;
    }
    if(b.watchRun){
      hint.textContent=T("التسجيل مرفوض الآن: ساعة الإيقاف ما زالت تعمل فلا زمن واقف تقرؤه. أوقفها بلمسها عند إتمام الذبذبة "+st.N+" ثم سجّل.",
        "Recording is refused now: the stopwatch is still running, so there is no standing time to read. Stop it by tapping it at the completion of oscillation "+st.N+", then record.");
      return;
    }
    if(!(b.watchT>0)){
      hint.textContent=T("التسجيل مرفوض الآن: لم توقّت بعد فلا زمن على ساعة الإيقاف. المس الساعة لحظة عبور المغناطيس خط الزوال وعدّ حتى "+st.N+" ذبذبة ثم أوقفها وسجّل.",
        "Recording is refused now: you have not timed yet, so there is no time on the stopwatch. Tap the watch at the instant the magnet crosses the meridian, count to "+st.N+" oscillations, then stop it and record.");
      return;
    }
    if(sm.rows.length>=LAB_EF3.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لصفوف هذا المغناطيس: أكمل من الرسم والاستخراج أو احذف صفًا من جدوله.","You reached the maximum number of rows for this magnet: continue from the graph and extraction, or delete a row from its table.");return;}
    const tTrue=Math.round(b.watchT*10)/10;
    typeRec([{title:"Time t",unit:"s",min:0.1,max:200,_true:tTrue,
      hint:T("اقرأ ساعة الإيقاف الواقفة واكتب الزمن بنفسك؛ يتسجل كما كتبته.","Read the stopped stopwatch and type the time yourself; recorded as typed.")}],
    function(vals){
    const tRec=vals[0];
    const Ttrue=ef3Period(b,sm);
    const cause=Math.abs(tRec-st.N*Ttrue)>0.45*Ttrue?"miscount"
      :sm.rows.some(r=>r.counted&&r.N===st.N)?"repeat":null;
    const rowN=sm.rows.length+1;
    sm.rows.push({N:st.N,t:tRec,counted:!cause,cause:cause});
    if(cause==="miscount")hint.textContent=T("سجّلت صف التوقيت "+rowN+" لهذا المغناطيس، لكنه مستبعد من الاستخراج: زمنك "+ef3Fmt1(tRec)+" ثانية لا يناسب "+st.N+" ذبذبة كاملة، فالعدّ على الأرجح ناقص أو زائد ذبذبة. المطلوب: عدّ كامل من عبور خط الزوال إلى العودة نفسها، والعدد التالي المقترح "+ef3NextCount(sm)+".",
      "You recorded timing row "+rowN+" for this magnet, but it is excluded from the extraction: your time "+ef3Fmt1(tRec)+" seconds does not match "+st.N+" full oscillations, so the count is most likely one short or one over. What is required: a complete count from a meridian crossing to the same return, the next suggested count being "+ef3NextCount(sm)+".");
    else if(cause)hint.textContent=T("سجّلت صف التوقيت "+rowN+" لهذا المغناطيس، لكنه مستبعد من الاستخراج: عدد "+st.N+" ذبذبة محسوب في جدولك من قبل وتكراره لا يضيف نقطة جديدة للخط. المطلوب: أعداد مختلفة بمدى واسع، والعدد التالي المقترح "+ef3NextCount(sm)+".",
      "You recorded timing row "+rowN+" for this magnet, but it is excluded from the extraction: the count of "+st.N+" oscillations is already counted in your table, and repeating it adds no new point to the line. What is required: different counts over a wide span, the next suggested being "+ef3NextCount(sm)+".");
    else hint.textContent=T("سجّلت صف التوقيت "+rowN+" لهذا المغناطيس: "+st.N+" ذبذبة في "+ef3Fmt1(tRec)+" ثانية تجربة، وهو محسوب في الاستخراج. العدد التالي المقترح "+ef3NextCount(sm)+".",
      "You recorded timing row "+rowN+" for this magnet: "+st.N+" oscillations in "+ef3Fmt1(tRec)+" experiment seconds, and it counts in the extraction. The next count suggested is "+ef3NextCount(sm)+".");
    b.watchT=0;
    paintAll();
    });
  };
  paintAll();
}
/* ---------- Exp 49 readings table, graphs and extraction ---------- */
function paintEf3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#ef3TblPanel"),pD=stage.querySelector("#ef3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=ef3Smp(b),sd=LAB_EF3.SAMPLES[smp.ix0];
  const ex=ef3Extract(b,smp),g=ex.gates;
  const causeTxt=c=>c==="miscount"
    ?T("مستبعد: الزمن لا يناسب العدد، عدّ ناقص أو زائد","Excluded: time does not match the count")
    :c==="repeat"?T("مستبعد: محسوب من قبل","Excluded: already counted")
    :T("محسوب","Counted");
  let th=`<p class="small" style="margin:8px 0 0"><b>${T("جدول الميل المشترك","Shared dip table")}</b></p>`;
  th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>φ (°)</th><th>${T("الميل الظاهري δ′ (°)","Apparent dip δ′ (°)")}</th><th>cos φ</th><th>cot δ′</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    b.dipRows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.phi}</td><td dir="ltr">${ef3Fmt1(r.dip)}</td><td dir="ltr">${r.cos.toFixed(3)}</td><td dir="ltr">${r.cot.toFixed(3)}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delef3d="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  th+=`<p class="small" style="margin:10px 0 0">${T("جدول توقيت ","Timing table of ")}<b>${T(sd.nameAr,"the "+sd.nameEn.toLowerCase())}</b>${T(" · عزم القصور المعلن I = 7.5×10⁻⁶ kg·m²"," · stated moment of inertia I = 7.5×10⁻⁶ kg·m²")}</p>`;
  th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("العدد N","Count N")}</th><th>${T("الزمن t (s)","Time t (s)")}</th><th>t/N (s)</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.N}</td><td dir="ltr">${ef3Fmt1(r.t)}</td><td dir="ltr">${ef3Fmt2(r.t/r.N)}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delef3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  if((b.dipRows.length||smp.rows.length)&&!session.finished)
    th+=`<button type="button" class="btn ghost sm" id="ef3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل الصفوف والبدء من جديد","Clear all rows and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delef3d]").forEach(bt=>bt.onclick=()=>{b.dipRows.splice(+bt.dataset.delef3d,1);if(session._ef3Paint)session._ef3Paint();});
  pT.querySelectorAll("button[data-delef3]").forEach(bt=>bt.onclick=()=>{smp.rows.splice(+bt.dataset.delef3,1);if(session._ef3Paint)session._ef3Paint();});
  const clr=pT.querySelector("#ef3ClearSmp");
  if(clr)clr.onclick=()=>{b.dipRows=[];smp.rows=[];if(session._ef3Paint)session._ef3Paint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : ميلان يبنيان مجال الأرض كاملًا"," : two slopes build the whole Earth field")}</h3>`;
  out+=labPlot12(ex.dpts.map(p=>({x:p.cos,y:p.cot})),{prefix:"ef3D",
    aria:T("رسم ظل تمام الميل الظاهري ضد جيب تمام السمت من صفوفك","Graph of the cotangent of the apparent dip against the cosine of the azimuth from your rows"),
    xTitle:T("cos φ","cos φ"),
    yTitle:T("cot δ′","cot δ′"),
    xMin:0,yMin:0,xMax:1.1,yMax:1.1,
    fit:ex.ok?{slope:ex.cotSlope,inter:0}:null,
    xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(1)});
  out+=labPlot12(ex.tpts.map(p=>({x:p.N,y:p.t})),{prefix:"ef3T",
    aria:T("رسم زمن التوقيت ضد عدد الذبذبات من صفوفك","Graph of the timing time against the oscillation count from your rows"),
    xTitle:T("العدد N","Count N"),
    yTitle:T("الزمن t (s)","Time t (s)"),
    xMin:0,yMin:0,xMax:26,yMax:95,
    fit:ex.ok?{slope:ex.T,inter:ex.inter}:null,
    xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد ستة سمتات ميل محسوبة بينها خط الزوال وسمت عند 45° أو أكثر، وستة أعداد توقيت محسوبة لهذا المغناطيس بمدى 12 على الأقل وبينها عدد عند 18 أو أكثر: سمتاتك المحسوبة الآن ","The extraction opens after six counted dip azimuths including the meridian and an azimuth at 45° or more, and six counted timing counts for this magnet spanning at least 12 with a count at 18 or more among them: your counted azimuths now are ")}${AR(g.dipDistinct)}${T(" وأعداد توقيتك المحسوبة "," and your counted timing counts ")}${AR(g.timeDistinct)}${T(" بمدى "," spanning ")}${g.timeSpan}${T(". أكمل الرسمين حتى يثبت ميلاهما.",". Complete both graphs so their slopes are pinned down.")}</p>`;
    if(g.dipRepeat||g.timeRepeat)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد لتكراره، فالنقطة الواحدة لا تتكرر على الخط. المطلوب: سمتات وأعداد مختلفة متباعدة.","The honesty gate: your table holds a row excluded for repeating, for one point does not repeat on the line. What is required: different well-spread azimuths and counts.")}</p>`;
    if(g.miscount)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف توقيت مستبعد لعدم مناسبة زمنه لعدده، فالعدّ الناقص أو الزائد ذبذبة يزيح النقطة عن الخط كله. المطلوب: عدّ كامل من عبور خط الزوال إلى العودة نفسها.","The honesty gate: your table holds a timing row excluded because its time does not match its count, for a count one short or one over shifts the point off the whole line. What is required: a complete count from a meridian crossing to the same return.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.dpts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("نقطة الميل ","Dip point ")}${AR(pi+1)}${T(": سمت "," : azimuth ")}${p.phi}°${T(" وميل ظاهري "," and apparent dip ")}${ef3Fmt1(p.dip)}°</span><b dir="ltr">cos φ = ${p.cos.toFixed(3)}, cot δ′ = ${p.cot.toFixed(3)}</b></div>`;
  });
  ex.tpts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("نقطة التوقيت ","Timing point ")}${AR(pi+1)}${T(": عدد "," : count ")}${p.N}${T(" وزمن "," and time ")}${ef3Fmt1(p.t)} s</span><b dir="ltr">t/N = ${ef3Fmt2(p.t/p.N)} s</b></div>`;
  });
  const score=orbGradeB(ex.err);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("ميل خط الميل من نقطة الأصل، وهو cot δ نفسه","The slope of the dip line through the origin, cot delta itself")}</span><b dir="ltr">slope = Σ(cos φ·cot δ′) / Σcos²φ = ${ex.cotSlope.toFixed(4)}</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("التعويض: زاوية الميل الحقيقية من مقلوب الميل","Substituting: the true dip angle from the reciprocal of the slope")}</span><b dir="ltr">δ = atan(1/slope) = ${ex.dipEst.toFixed(1)}°</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("ميل خط التوقيت، وهو الزمن الدوري نفسه","The slope of the timing line, the period itself")}</span><b dir="ltr">slope = T = ${ex.T.toFixed(3)} s</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("التعويض في المركبة الأفقية بالثابتين المعلنين","Substituting into the horizontal component with the two stated constants")}</span><b dir="ltr">Bh = 4π²I/(mT²) = ${ex.Bh.toFixed(1)} µT</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("التعويض في المجال الكلي من قياسيك معًا","Substituting into the total field from your two measurements together")}</span><b dir="ltr">B = Bh/cos δ = ${ex.B.toFixed(1)} µT</b></div>
   <div class="lab-xrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">${T("المجال الكلي المقبول لهذه الجلسة ونسبة خطأ مستخرجك عنه، والمركبة الأفقية المقبولة وخطؤها","The accepted total field of this session and the percentage error of your extraction against it, and the accepted horizontal component with its error")}</span><b dir="ltr">B accepted = ${b.Bacc} µT (error ${ex.err.toFixed(2)}%), Bh accepted = ${ex.bhAcc.toFixed(1)} µT (error ${ex.bhErr.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="ef3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=ef3Extract(b,s2);
    return T("المغناطيس ","Magnet ")+(i2+1)+": "+(e2.ok?T("مكتمل، مجاله الكلي B = ","complete, its total field B = ")+e2.B.toFixed(1)+T(" µT بخطأ "," µT with an error of ")+e2.err.toFixed(2)+"%":T("أعداد توقيت محسوبة ","counted timing counts ")+e2.gates.timeDistinct+"/"+LAB_EF3.TIMENEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#ef3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:49,rows:ex.tpts.map(p=>[p.N,p.t]),
      cols:{N:["العدد N","Count N"],t:["الزمن t (s)","Time t (s)"]},
      meta:{magnet:smp.key,runs:ex.tpts.length,dipRuns:ex.dpts.length,
        dipExt:+ex.dipEst.toFixed(1),periodExt:+ex.T.toFixed(3),
        bhExt:+ex.Bh.toFixed(1),bExt:+ex.B.toFixed(1)},
      graph:{pts:ex.tpts.map(p=>[p.N,+p.t.toFixed(1)])},
      result:{sym:"B",value:+ex.B.toFixed(1),unit:"µT",accepted:b.Bacc,errPct:ex.err}};}catch(e){}
    const explain=T(
      "قست مجال الأرض كاملًا بقياسين سلبيين: أدرت دائرة الميل بين السمتات وقرأت الميل الظاهري عند كل سمت، فرسم cot δ′ ضد cos φ أعطى خطًا من الأصل ميله cot δ فخرجت زاوية الميل δ = "+ex.dipEst.toFixed(1)+"°، ووقّت ذبذبات "+sd.nameAr+" بساعة الإيقاف بيدك عند أعداد متباعدة، فرسم الزمن ضد العدد أعطى الزمن الدوري T = "+ex.T.toFixed(3)+" s من ميله، ومنه المركبة الأفقية Bh = "+ex.Bh.toFixed(1)+" µT، ومن القياسين معًا المجال الكلي B = Bh/cos δ = "+ex.B.toFixed(1)+" µT ضد المقبول "+b.Bacc+" µT بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: مجال الأرض ليس أفقيًا، ومركبتاه تُقاسان بأداتين سلبيتين مختلفتين ثم يُبنى الكلي منهما.",
      "You measured the Earth's field in full with two passive measurements: you rotated the dip circle between azimuths and read the apparent dip at each, so plotting cot delta prime against cos phi gave a line through the origin whose slope is cot delta, yielding the dip angle delta = "+ex.dipEst.toFixed(1)+"°, and you timed the oscillations of the "+sd.nameEn.toLowerCase()+" magnet with the stopwatch by hand at well-spread counts, so plotting time against count gave the period T = "+ex.T.toFixed(3)+" s from its slope, and from it the horizontal component Bh = "+ex.Bh.toFixed(1)+" µT, and from the two measurements together the total field B = Bh/cos delta = "+ex.B.toFixed(1)+" µT against the accepted "+b.Bacc+" µT, an error of "+ex.err.toFixed(2)+" percent. The lesson: the Earth's field is not horizontal, and its two components are measured with two different passive instruments and the total built from them.");
    completeExp(session.exp,score,explain);
    if(session._ef3Paint)session._ef3Paint();
  };
}
/* ---------- Exp 49 registration glue ---------- */
LAB_BENCH_BUILDERS[49]=buildEf3Bench;
window.ORB_LAB_49={meta:{id:49,engine:"1.0"},
  mount:function(session){return buildEf3Bench(session);},
  paintData:function(session){return paintEf3Data(session);},
  extract:ef3Extract,scene:ef3SceneInner,smp:ef3Smp,
  state:ef3StateOf,EF:LAB_EF3,genSamples:ef3GenSamples,
  dipDisp:ef3DipDisp,period:ef3Period};
