/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 73 (Joule's law,
   electrical heating and the mechanical equivalent of heat,
   Heat Specialty Batch 2 conversion to the optics standard).
   The student first determines the water equivalent W of the
   calorimeter by mixing 100 g of cold water with 100 g of
   warm water, then heats water electrically in two runs at
   two different supply voltages (coil resistance 3 ohm,
   stated), recording the thermometer (0.5 deg C) at the
   stated 60 s marks of the stopwatch (experiment time runs
   at the stated x20 scale). Each run's graph of temperature
   rise against time is a straight line through the origin
   whose slope is the heating rate, and J = P/((m+W) x rate)
   with P = V x I from the meters; the two runs must agree.
   The two stages are the samples in the dock popover, each
   keeping its own setup, rows and extraction, and both are
   required because the unknown J is a universal constant.
   Aim audit (2026-12-11): the shipped procedure already
   demanded a measured W, at least six mark rows in each stage
   and a 10 deg C rise in each run with graph and slope, so
   it stands. Constants honest: J accepted 4.186 J/cal,
   R = 3 ohm. Per-session seeded scatter at instrument
   granularity: the mark thermometer reading carries
   orbScatter amp 0.12 deg C on its 0.5 deg C grid (the
   calibration mixture temperature is generated exactly on
   the grid, as shipped, so W recovers exactly), and the
   water masses and initial temperatures are drawn per
   session, so no two students record identical stamped
   readings while the extraction stays inside tolerance
   (200-seed audit).
   Registration: LAB_BENCH_BUILDERS[73] = buildJl3Bench and
   window.ORB_LAB_73. Descriptor, theory and quiz stay in
   index.html; the fs73 shell reads this module at run time.
   Apparatus drawn with ORB_HEAT_KIT (calorimeter, heater
   power supply with analog meters and rocker, thermometer
   with magnified strip, dial balance, stopwatch) extended
   in-scene (beaker, voltage knob unit); stages in the dock
   popover only, pour, stir, voltage stations and heater
   switch in the glass side menu and as hand controls in the
   scene. No in-scene panels or permanent text.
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
/* ---------- Exp 73 constants and the Joule heating physics ---------- */
const LAB_JL3={
  J:4.186,           /* accepted mechanical equivalent of heat, J/cal */
  R:3,               /* stated heating coil resistance, ohm */
  VS:[6,9,12],       /* supply voltages, V; currents exactly 2, 3, 4 A */
  INT:60,            /* stated interval between time marks, s */
  MAXR:10,           /* most intervals in one run */
  SPEED:20,          /* stated experiment-time scale */
  GATE:10,           /* minimum total rise per run, deg C */
  NEED1:6,NEED2:6,   /* stated mark rows per stage */
  CALS:[]
};
(function(){
  for(let t1h=40;t1h<=50;t1h++)for(let t2h=116;t2h<=136;t2h++)for(let W=10;W<=24;W++){
    const num=100*t1h+100*t2h+W*t1h,den=200+W;
    if(num%den===0)LAB_JL3.CALS.push({T1:t1h/2,T2:t2h/2,W:W,Tm:(num/den)/2});
  }
})();
function jl3Fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function jl3Fmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function jl3Fmt3(v){return (Math.round(v*1000)/1000).toFixed(3);}
function jl3WatchText(t){
  const c=Math.max(0,Math.floor(t*100)),m=Math.floor(c/6000),
    s=Math.floor((c-m*6000)/100),cc=c%100;
  return String(m).padStart(2,"0")+":"+String(s).padStart(2,"0")+"."+String(cc).padStart(2,"0");
}
function jl3Gen(W){
  for(let guard=0;guard<500;guard++){
    const mw=[100,120,140][ri(0,2)],T0=[20,21,22,23,24,25][ri(0,5)];
    const mw2=[100,120,140][ri(0,2)],T02=[20,21,22,23,24,25][ri(0,5)];
    const r6a=12/(LAB_JL3.J*(mw+W)),r6b=12/(LAB_JL3.J*(mw2+W));
    if(r6a*LAB_JL3.INT*LAB_JL3.MAXR<10.5)continue;
    if(r6b*LAB_JL3.INT*LAB_JL3.MAXR<10.5)continue;
    return {mw:mw,T0:T0,mw2:mw2,T02:T02};
  }
  return {mw:120,T0:22,mw2:120,T02:22};
}
function jl3GenBench(){
  const cal=LAB_JL3.CALS[ri(0,LAB_JL3.CALS.length-1)];
  const g=jl3Gen(cal.W);
  return {calTrue:cal,cal:null,W:null,phase:"calA",Tcur:cal.T1,stirs:0,
    samples:[
      {key:"stage1",ix0:0,need:LAB_JL3.NEED1,mwTrue:g.mw,T0true:g.T0,
       V:null,setup:null,rows:[],heatT:0,markK:1,atMark:false,stirs:0},
      {key:"stage2",ix0:1,need:LAB_JL3.NEED2,mwTrue:g.mw2,T0true:g.T02,
       V:null,setup:null,rows:[],heatT:0,markK:1,atMark:false,stirs:0}
    ]};
}
function jl3Smp(b){return b.samples[b.ix];}
function jl3Rate(b,sm){
  if(sm.V==null||b.W==null)return 0;
  return sm.V*(sm.V/LAB_JL3.R)/(LAB_JL3.J*(sm.mwTrue+b.W));
}
function jl3DispT(b,sm){
  let t=b.Tcur;
  if(b.phase==="run"&&sm.atMark)
    t+=((typeof orbScatter==="function")
      ?orbScatter("jl73t:"+sm.key+":"+sm.markK,0.03):0);
  return Math.round(t*2)/2;
}
function jl3Balance(b,sm){
  if(b.phase==="calA"||b.phase==="calB")return 100;
  if(b.phase==="calMix")return 200;
  return sm.mwTrue;
}
function jl3State(b,sm){
  return {phase:b.phase,stage:b.ix+1,V:sm.V,swOn:!!b.swOn,
    dispT:jl3DispT(b,sm),bal:jl3Balance(b,sm),W:b.W,
    heatT:sm.heatT,atMark:sm.atMark,stirs:sm.stirs,
    moving:!!b.moving,settled:!!b.settled};
}
/* The extraction of one stage, pure: rise against time fit
   through the origin, J from the slope. Opens with a setup,
   the stage's stated mark rows and a rise of at least
   10 deg C. */
function jl3Extract(rows,sm){
  const counted=(rows||[]).filter(r=>r.counted);
  const excluded=(rows||[]).filter(r=>!r.counted);
  const gates={counted:counted.length,distinct:counted.length,
    need:sm?sm.need:6,rise:0,hasSetup:!!(sm&&sm.setup&&sm.W!=null),
    repeat:false};
  if(!sm||!sm.setup||sm.W==null)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:[]};
  const pts=counted.map(r=>({t:r.t,T:r.T,dT:r.T-sm.setup.T0}))
    .sort((a,b2)=>a.t-b2.t);
  if(pts.length)gates.rise=pts[pts.length-1].dT;
  if(pts.length<sm.need||gates.rise<LAB_JL3.GATE)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts};
  let sxx=0,sxy=0;
  pts.forEach(p=>{sxx+=p.t*p.t;sxy+=p.t*p.dT;});
  const slope=sxy/sxx;                    /* deg C per s */
  const P=sm.setup.I!=null?sm.setup.V*sm.setup.I:sm.setup.V*(sm.setup.V/LAB_JL3.R);
  const J=P/((sm.setup.mw+sm.W)*slope);
  const err=Math.abs(J-LAB_JL3.J)/LAB_JL3.J*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,
    n:pts.length,sumXX:sxx,sumXY:sxy,slope:slope,P:P,J:J,err:err};
}
function jl3StateOf(b,sm){return jl3State(b,sm);}
/* ---------- Exp 73 flagship scene: calorimeter with immersion
   coil on the dial balance, thermometer with magnified strip,
   heater power supply, voltage knob, stopwatch or beaker.
   720 x 500, ORB_HEAT_KIT. */
const JL3G={cal:{x:84,y:186,w:204,h:184},bal:{cx:186,cy:394,R:50},
  psu:{x:462,y:104,w:238,h:152},watch:{x:462,y:286,w:238,h:132},
  beaker:{x:496,y:286,w:130,h:118},knob:{cx:352,cy:402,r:28},
  pads:{y:380,h:42,minus:{x:398,w:40},plus:{x:446,w:40}}};
function jl3KnobAngle(V){return -120+120*(V-6)/3;}
function jl3SceneInner(b){
  const HK=ORB_HEAT_KIT,P="jl3";
  const sm=jl3Smp(b),st=jl3State(b,sm);
  const tempF=Math.max(0,Math.min(1,st.dispT/100));
  const knobTicks=LAB_JL3.VS.map(V=>({a:jl3KnobAngle(V),label:V}));
  const calPhase=b.phase==="calA"||b.phase==="calB"||b.phase==="calMix";
  const right=calPhase
    ?(b.phase==="calMix"
      ?`<text x="581" y="330" text-anchor="middle" font-size="10" fill="#d7dee6">${T("خليط المعايرة في المسعر","The calibration mixture in the calorimeter")}</text>`
      :`<g>
         <path d="M ${JL3G.beaker.x} ${JL3G.beaker.y} h ${JL3G.beaker.w} l -12 ${JL3G.beaker.h} a 8 8 0 0 1 -8 7 h -90 a 8 8 0 0 1 -8 -7 z" fill="url(#${P}-glass)" stroke="#5d6b78" stroke-width="1.8"/>
         <path d="M ${JL3G.beaker.x+14} ${JL3G.beaker.y+42} h ${JL3G.beaker.w-28} l -8 64 h -86 z" fill="#e8a33d" opacity=".55"/>
         <text x="${JL3G.beaker.x+65}" y="${JL3G.beaker.y-14}" text-anchor="middle" font-size="10" fill="#d7dee6">${T("ماء دافئ 100 g · المس للسكب","Warm water 100 g · tap to pour")}</text>
        </g>`)
    :HK.stopwatch({p:P,x:JL3G.watch.x,y:JL3G.watch.y,w:JL3G.watch.w,h:JL3G.watch.h,
       text:jl3WatchText(sm.heatT),running:!!b.swOn,
       state:b.swOn?T("زمن التسخين يمرّ (×٢٠)","HEATING TIME RUNNING (x20)")
         :(sm.atMark?T("علامة 60 s · متجمدة للقراءة","60 s MARK · HELD FOR READING"):T("زمن التسخين متوقف (×٢٠)","HEATING TIME HELD (x20)")),
       startLabel:b.swOn?T("إيقاف","Stop"):(sm.heatT>0?T("استئناف","Resume"):T("بدء","Start")),
       resetLabel:T("تصفير","Reset")});
  return `
   ${HK.defs(P)}
   ${HK.room({p:P,benchY:448})}
   ${HK.balance({p:P,cx:JL3G.bal.cx,cy:JL3G.bal.cy,R:JL3G.bal.R,maxG:400,massG:st.bal})}
   ${HK.calorimeter({p:P,x:JL3G.cal.x,y:JL3G.cal.y,w:JL3G.cal.w,h:JL3G.cal.h,
     tempF:tempF,on:!!b.swOn&&b.phase==="run",stirY:(sm.stirs%2)?7:0,
     label:T("مسعر بسخّان غاطس","CALORIMETER · COIL 3 Ω"),labelW:190})}
   <text x="186" y="164" text-anchor="middle" font-size="10" fill="#d7dee6">${T("المقلّب · المسه للتقليب","Stirrer · tap to stir")}</text>
   ${HK.thermometer({p:P,x:330,top:64,bot:252,tMin:-10,tMax:100,
     value:st.dispT,label:"T °C",step:0.5,numEvery:10,
     strip:{x:366,w:40,win:6,label:T("مكبّر","Magnified")}})}
   ${HK.cable({p:P,x1:250,y1:230,x2:500,y2:230,sag:34})}
   ${HK.heaterPSU({p:P,x:JL3G.psu.x,y:JL3G.psu.y,w:JL3G.psu.w,h:JL3G.psu.h,
     on:!!b.swOn,heating:!!b.swOn&&b.phase==="run",
     volts:sm.V||0,amps:sm.V?sm.V/LAB_JL3.R:0,vMax:15,aMax:5,
     label:T("مصدر قدرة السخّان","HEATER POWER SUPPLY"),labelW:190})}
   <rect x="300" y="348" width="196" height="104" rx="12" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.4"/>
   <rect x="300" y="348" width="196" height="4" rx="2" fill="#ffffff" opacity=".16"/>
   ${HK.plate({x:398,y:364,w:170,h:17,label:T("جهد المصدر (V)","SUPPLY VOLTAGE (V)"),fs:9})}
   ${HK.knob({p:P,cx:JL3G.knob.cx,cy:JL3G.knob.cy,r:JL3G.knob.r,
     angle:jl3KnobAngle(sm.V||6),ticks:knobTicks})}
   ${HK.pad({x:JL3G.pads.minus.x,y:JL3G.pads.y,w:JL3G.pads.minus.w,h:JL3G.pads.h,label:"−",fs:20})}
   ${HK.pad({x:JL3G.pads.plus.x,y:JL3G.pads.y,w:JL3G.pads.plus.w,h:JL3G.pads.h,label:"+",fs:20})}
   ${right}`;
}
/* ---------- Exp 73 bench builder ---------- */
function buildJl3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    const gen=jl3GenBench();
    Object.keys(gen).forEach(k=>{b[k]=gen[k];});
    b.ix=0;b.swOn=false;b.moving=false;b.settled=true;b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="jl3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="jl3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل قانون جول: المس كأس الماء الدافئ لسكبه في المعايرة، والمس المقلّب للتقليب، وأدر قرص جهد المصدر بسحبه دائريًا أو بوسادتي الخطوة، والمس مفتاح مصدر القدرة لبدء التسخين واستئنافه، وبدّل مرحلتي الجهد من قائمة العينات في الدوك","The Joule law workspace: tap the warm-water beaker to pour it in the calibration, tap the stirrer to stir, turn the supply voltage knob by dragging it round or with its step pads, tap the power supply rocker to start and resume the heating, and switch the two voltage stages from the dock sample popover")}"><svg id="jl3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة تسخين كهربائي واقعية: مسعر بسخّان غاطس على ميزان قرصي وترمومتر بشريط مكبر ومصدر قدرة بعدّادين تناظريين وقرص جهد وساعة إيقاف","A realistic electrical heating bench: a calorimeter with immersion coil on a dial balance, a thermometer with magnified strip, a power supply with analog meters, a voltage knob and a stopwatch")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="jl3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="jl3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs73-ctl" id="jl3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="jl3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="jl3Hint"></p>
   <div id="jl3TblPanel" style="display:none"></div>
   <div id="jl3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#jl3Hint"),svg=q("#jl3Svg");
  const smp=()=>jl3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=jl3SceneInner(b);};
  const phaseName=()=>b.phase==="calA"?T("معايرة: الماء البارد","Calibration: the cold water")
    :b.phase==="calB"?T("معايرة: الماء الدافئ في الكأس","Calibration: the warm water in the beaker")
    :b.phase==="calMix"?T("معايرة: الخليط","Calibration: the mixture")
    :b.phase==="elec"?T("إعداد المرحلة ","Stage setup ")+(b.ix+1)
    :T("تشغيل المرحلة ","Stage run ")+(b.ix+1);
  const paintState=()=>{
    const sm=smp(),ex=jl3Extract(sm.rows,sm),st=jl3State(b,sm);
    const done=b.samples.filter(s2=>jl3Extract(s2.rows,s2).ok).length;
    const tb=q("#jl3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#jl3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :b.phase==="calA"?T("تسجيل الماء البارد","Record the cold water")
      :b.phase==="calB"?T("تسجيل الماء الدافئ ثم السكب","Record the warm water, then pour")
      :b.phase==="calMix"?T("تسجيل الخليط وحساب المكافئ","Record the mixture and compute W")
      :b.phase==="elec"?T("تسجيل إعداد المرحلة "+(b.ix+1),"Record the stage "+(b.ix+1)+" setup")
      :T("تسجيل صف علامة "+jl3WatchText(sm.heatT),"Record the "+jl3WatchText(sm.heatT)+" mark row");
    const ro=q("#jl3Readout");
    if(ro)ro.textContent="t = "+jl3WatchText(sm.heatT)+" · "+T("اقرأ التدريج واكتب عند التسجيل","Read the scale · type on Record");
    const stx=q("#jl3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id73=T("المرحلة ","Stage ")+(b.ix+1)+"/2 · "+phaseName();
        const rec73=T("اتسجل: ","Recorded: ")+(b.W!=null?T("المكافئ المائي W = ","water equivalent W = ")+b.W+" g · ":T("لا مكافئ بعد · ","no water equivalent yet · "))
          +sm.rows.length+T(" صفوف علامات محسوبة من "," counted mark rows of ")+sm.need
          +T(" · ارتفاع الحرارة "," · temperature rise ")+jl3Fmt1(ex.gates.rise)+" °C / "+LAB_JL3.GATE+" °C"
          +T(" · مراحل مكتملة "," · completed stages ")+done+"/2.";
        let step73,nxt73;
        if(b.phase==="calA"){
          step73=T("الخطوة: ","Step: ")+id73+T(": 100 g ماء بارد في المسعر وحرارته واقفة على الترمومتر.",": 100 g of cold water stands in the calorimeter and its temperature stands on the thermometer.");
          nxt73=T("اقرأ الميزان والترمومتر وسجّل الماء البارد، ثم اقرأ حرارة الماء الدافئ في الكأس واسكبه.","Read the balance and thermometer and record the cold water, then read the warm water temperature in the beaker and pour it in.");
        }else if(b.phase==="calB"){
          step73=T("الخطوة: ","Step: ")+id73+T(": سجّلت الماء البارد، والماء الدافئ في الكأس بجانب المسعر.",": you recorded the cold water, and the warm water stands in the beaker beside the calorimeter.");
          nxt73=T("سجّل حرارة الماء الدافئ ثم اسكبه في المسعر بلمس الكأس أو من القائمة الجانبية.","Record the warm water temperature, then pour it into the calorimeter by tapping the beaker or from the side menu.");
        }else if(b.phase==="calMix"&&(b.moving||b.stirs<3)){
          step73=T("الخطوة: ","Step: ")+id73+T(": الخليط يتحرك نحو اتزانه وتقليبك "+b.stirs+" من 3.",": the mixture is moving toward its equilibrium and your stirring stands at "+b.stirs+" of 3.");
          nxt73=T("قلّب بيدك ثلاث مرات على الأقل وانتظر استقرار الترمومتر، ثم سجّل الخليط.","Stir by hand at least three times and wait for the thermometer to settle, then record the mixture.");
        }else if(b.phase==="calMix"){
          step73=T("الخطوة: ","Step: ")+id73+T(": الخليط متجانس ومستقر على الترمومتر.",": the mixture is uniform and settled on the thermometer.");
          nxt73=T("اقرأ الميزان والترمومتر وسجّل الخليط ليُحسب المكافئ المائي W من أرقامك.","Read the balance and thermometer and record the mixture so the water equivalent W is computed from your numbers.");
        }else if(b.phase==="elec"){
          const other=b.samples[1-b.ix];
          step73=T("الخطوة: ","Step: ")+id73+T(": المكافئ W = "+b.W+" g، وماء المرحلة "+sm.mwTrue+" g عند "+sm.T0true+" °C، والجهد المختار "+(sm.V?sm.V+" V":"لم يُختر بعد")+".",": the water equivalent is W = "+b.W+" g, the stage water is "+sm.mwTrue+" g at "+sm.T0true+" °C, and the chosen voltage is "+(sm.V?sm.V+" V":"not chosen yet")+".");
          nxt73=T("أدر قرص الجهد بيدك إلى جهد"+(other.V?" مختلف عن جهد المرحلة الأخرى "+other.V+" V":"")+" أو اختره من القائمة الجانبية، واقرأ العدّادين وسجّل الإعداد.","Turn the voltage knob by hand to a voltage"+(other.V?" different from the other stage's "+other.V+" V":"")+" or choose it in the side menu, read the two meters, and record the setup.");
        }else if(ex.ok&&done>=2){
          step73=T("الخطوة: ","Step: ")+id73+T(": المرحلتان مكتملتان والاستخراج مفتوح.",": both stages are complete and the extraction is open.");
          nxt73=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else if(ex.ok){
          step73=T("الخطوة: ","Step: ")+id73+T(": هذه المرحلة مكتملة وبقيت المرحلة الأخرى.",": this stage is complete and the other stage remains.");
          nxt73=T("بدّل إلى المرحلة الأخرى من قائمة العينات في الدوك وكرر بجهد مختلف.","Switch to the other stage from the dock sample popover and repeat at a different voltage.");
        }else if(b.swOn){
          step73=T("الخطوة: ","Step: ")+id73+T(": السخّان يعمل والحرارة تصعد وساعة الإيقاف تمرّ بمقياس ×٢٠.",": the heater is on, the temperature is climbing, and the stopwatch runs at the x20 scale.");
          nxt73=T("انتظر علامة 60 s التالية حيث تتجمد الساعة والترمومتر، ثم قلّب واقرأ وسجّل الصف.","Wait for the next 60 s mark, where the watch and thermometer freeze, then stir, read, and record the row.");
        }else if(sm.atMark){
          step73=T("الخطوة: ","Step: ")+id73+T(": علامة "+jl3WatchText(sm.heatT)+" متجمدة وتقليبك "+sm.stirs+" من 3.",": the "+jl3WatchText(sm.heatT)+" mark is held and your stirring stands at "+sm.stirs+" of 3.");
          nxt73=T("قلّب بيدك ثلاث مرات واقرأ الترمومتر على الشريط المكبر وسجّل الصف، ثم استأنف التسخين من مفتاح المصدر.","Stir by hand three times, read the thermometer on the magnified strip, record the row, then resume the heating at the supply rocker.");
        }else{
          step73=T("الخطوة: ","Step: ")+id73+T(": إعداد المرحلة مسجّل والسخّان مطفأ عند "+jl3WatchText(sm.heatT)+".",": the stage setup is recorded and the heater is off at "+jl3WatchText(sm.heatT)+".");
          nxt73=T("شغّل مصدر القدرة من مفاتيح المنصة في القائمة الجانبية أو مفتاحه في المشهد وانتظر علامة 60 s.","Switch the power supply on at the bench switches in the side menu or its rocker in the scene and wait for the 60 s mark.");
        }
        stx.textContent=step73+"\n"+rec73+"\n"+T("اللي جاي: ","Next: ")+nxt73;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintJl3Data(session);};
  session._jl3Paint=paintAll;
  const moveTo=target=>{
    if(Math.abs(target-b.Tcur)<0.05){b.Tcur=target;b.settled=true;b.moving=false;paintAll();return;}
    b.moving=true;b.settled=false;paintAll();
    const t0=performance.now(),from=b.Tcur;
    const stepFn=now=>{
      if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
      const p=Math.min(1,(now-t0)/1200);
      b.Tcur=from+(target-from)*(1-Math.pow(1-p,2));
      paintScene();paintState();
      if(p<1)window.__raf=requestAnimationFrame(stepFn);
      else{b.moving=false;b.settled=true;b.Tcur=target;paintAll();}
    };
    window.__raf=requestAnimationFrame(stepFn);
  };
  const fitSample=ix=>{
    if(ix===b.ix||b.moving||b.swOn)return;
    b.ix=ix;
    const sm=smp();
    if(b.phase==="run"||b.phase==="elec"){
      b.phase=sm.setup?"run":"elec";
      b.Tcur=sm.setup?sm.setup.T0+jl3Rate(b,sm)*sm.heatT:sm.T0true;
    }
    paintAll();
    hint.textContent=T("انتقلت إلى المرحلة "+(ix+1)+": إعدادها وصفوفها محفوظة كما تركتها، وبيانات المرحلة الأخرى محفوظة ولا تتداخل أبدًا.",
      "You moved to stage "+(ix+1)+": its setup and rows are preserved exactly as you left them, and the data of the other stage are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const stir=()=>{
    const sm=smp();
    if(b.phase==="calMix")b.stirs++;else sm.stirs++;
    paintAll();
    hint.textContent=T("قلّبت الخليط بيدك: التقليب يجانس الحرارة حتى يقرأ الترمومتر حرارة الماء كله لا طبقة حول السخّان.",
      "You stirred the mixture by hand: stirring makes the temperature uniform so the thermometer reads the whole water, not the layer around the coil.");
  };
  const pour=()=>{
    if(b.phase!=="calB"){
      hint.textContent=T("لا سكب في هذه الخطوة: الماء الدافئ يُسكب بعد تسجيل الماء البارد وحرارة الماء الدافئ في خطوة المعايرة فقط.",
        "There is no pouring in this step: the warm water is poured only after recording the cold water and the warm water temperature in the calibration step.");
      return;
    }
    if(!b.cal||b.cal.T2==null){
      hint.textContent=T("السكب مرفوض الآن: لم تسجّل حرارة الماء الدافئ في الكأس بعد، وبعد السكب لا تعود قراءتها ممكنة. سجّلها أولًا بزر التسجيل ثم اسكب.",
        "Pouring is refused now: you have not recorded the warm water temperature in the beaker yet, and after pouring it can never be read again. Record it first with the record button, then pour.");
      return;
    }
    b.phase="calMix";b.stirs=0;
    hint.textContent=T("سكبت الماء الدافئ في المسعر: قلّب بيدك ثلاث مرات على الأقل وانتظر استقرار الترمومتر عند حرارة الخليط ثم سجّل.",
      "You poured the warm water into the calorimeter: stir by hand at least three times, wait for the thermometer to settle at the mixture temperature, then record.");
    moveTo(b.calTrue.Tm);
  };
  const setVoltage=V=>{
    const sm=smp();
    if(b.phase!=="elec"){
      hint.textContent=T("جهد المصدر يُختار في خطوة إعداد المرحلة فقط ويبقى ثابتًا طوال تشغيلها، فتغيّره في منتصف التشغيل يفسد معدل التسخين الواحد الذي يقيسه ميلك.",
        "The supply voltage is chosen in the stage setup step only and stays fixed through its run, for changing it mid-run would spoil the single heating rate your slope measures.");
      return;
    }
    sm.V=V;paintAll();
    hint.textContent=T("اخترت جهد المصدر بقرص الجهد: اقرأ الفولتميتر والأميتر بنفسك عند تسجيل إعداد المرحلة، ثم شغّل التسخين.",
      "You chose the supply voltage with the knob: read the voltmeter and ammeter yourself when recording the stage setup, then start the heating.");
  };
  const heatLoop=()=>{
    const sm=smp();
    let last=performance.now();
    const stepFn=now=>{
      if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
      if(!b.swOn||b.phase!=="run")return;
      const dt=Math.min(0.25,(now-last)/1000);last=now;
      sm.heatT+=dt*LAB_JL3.SPEED;
      const mark=LAB_JL3.INT*sm.markK;
      if(sm.heatT>=mark){
        sm.heatT=mark;b.swOn=false;sm.atMark=true;sm.stirs=0;
        b.Tcur=sm.setup.T0+jl3Rate(b,sm)*sm.heatT;
        paintAll();
        hint.textContent=T("بلغت علامة "+jl3WatchText(sm.heatT)+" وتجمدت الساعة والترمومتر عند قيمتي العلامة: قلّب بيدك ثلاث مرات واقرأ الترمومتر وسجّل الصف.",
          "The "+jl3WatchText(sm.heatT)+" mark is reached and the watch and thermometer are frozen at the mark values: stir by hand three times, read the thermometer, and record the row.");
        return;
      }
      b.Tcur=sm.setup.T0+jl3Rate(b,sm)*sm.heatT;
      paintScene();paintState();
      window.__raf=requestAnimationFrame(stepFn);
    };
    window.__raf=requestAnimationFrame(stepFn);
  };
  const toggleSwitch=()=>{
    const sm=smp();
    if(b.phase!=="run"){
      hint.textContent=T("مفتاح مصدر القدرة يعمل في خطوة تشغيل المرحلة فقط: أكمل المعايرة وتسجيل إعداد المرحلة أولًا.",
        "The power supply rocker works in the stage run step only: complete the calibration and record the stage setup first.");
      return;
    }
    if(b.swOn){
      b.swOn=false;paintAll();
      hint.textContent=T("أوقفت التسخين قبل العلامة: الصفوف تُسجَّل عند علامات 60 s المعلنة فقط، فاستأنف من المفتاح حتى العلامة التالية.",
        "You stopped the heating before the mark: rows are recorded at the stated 60 s marks only, so resume at the rocker until the next mark.");
      return;
    }
    if(sm.atMark){
      hint.textContent=T("استئناف التسخين مرفوض الآن: علامة "+jl3WatchText(sm.heatT)+" متجمدة وصفها لم يُسجَّل بعد. قلّب واقرأ الترمومتر وسجّل الصف أولًا ثم استأنف.",
        "Resuming the heating is refused now: the "+jl3WatchText(sm.heatT)+" mark is held and its row has not been recorded yet. Stir, read the thermometer, and record the row first, then resume.");
      return;
    }
    if(sm.markK>LAB_JL3.MAXR){
      hint.textContent=T("بلغت آخر علامة في هذا التشغيل: أكمل من لوحة الرسم والاستخراج أو بدّل المرحلة من قائمة العينات في الدوك.",
        "You reached the last mark of this run: continue from the graph and extraction panel, or switch stage from the dock sample popover.");
      return;
    }
    b.swOn=true;paintAll();heatLoop();
    hint.textContent=T("يعمل السخّان وساعة الإيقاف تمرّ بمقياس ×٢٠: انتظر علامة 60 s التالية حيث تتجمد الساعة والترمومتر للقراءة.",
      "The heater is on and the stopwatch runs at the x20 scale: wait for the next 60 s mark, where the watch and thermometer freeze for reading.");
  };
  session._orbMenuControls=()=>{
    const sm=smp(),ex=jl3Extract(sm.rows,sm);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("مصدر قدرة السخّان","Heater power supply"),sub:b.swOn?T("يسخّن","Heating"):T("مطفأ","OFF"),on:!!b.swOn},
         {label:T("سكب الماء الدافئ","Pour the warm water"),sub:b.phase==="calB"?T("جاهز بعد تسجيل حرارته","Ready once its temperature is recorded"):T("في خطوة المعايرة فقط","Calibration step only"),on:b.phase==="calMix"},
         {label:T("تقليب الخليط","Stir the mixture"),sub:T("تقليبك ","Your stirring ")+((b.phase==="calMix"?b.stirs:sm.stirs))+" / 3",on:(b.phase==="calMix"?b.stirs:sm.stirs)>=3}],
       pick:i=>{if(session.finished)return;if(i===0)toggleSwitch();else if(i===1)pour();else stir();}},
      {title:T("جهد المصدر","Supply voltage"),
       options:LAB_JL3.VS.map(V=>({label:"V = "+V+" V",
         sub:V===sm.V?T("الجهد المختار الآن","Voltage chosen now"):T("تيار "+jl3Fmt1(V/LAB_JL3.R)+" A","Current "+jl3Fmt1(V/LAB_JL3.R)+" A"),
         on:V===sm.V})),
       pick:i=>{if(!session.finished)setVoltage(LAB_JL3.VS[i]);}},
      {title:T("المرحلة قيد القياس","Stage in use"),
       lines:[T("المرحلة ","Stage ")+(b.ix+1)+" / 2 · "+phaseName(),
         b.W!=null?"W = "+b.W+" g":T("المكافئ المائي لم يُقَس بعد","Water equivalent not measured yet"),
         T("صفوف علامات محسوبة ","Counted mark rows ")+ex.gates.counted+"/"+sm.need]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#jl3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#jl3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  let drag=null;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),KB=JL3G.knob,PD=JL3G.pads;
    if(Math.hypot(p.x-KB.cx,p.y-KB.cy)<=KB.r+14){
      drag={id:e.pointerId,last:Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI,
        acc:0,start:smp().V||6};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.minus.x&&p.x<=PD.minus.x+PD.minus.w){
      const cur=smp().V||9;setVoltage(Math.max(6,cur-3));return;}
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.plus.x&&p.x<=PD.plus.x+PD.plus.w){
      const cur=smp().V||6;setVoltage(Math.min(12,cur+3));return;}
    if(p.x>=JL3G.psu.x+JL3G.psu.w-58&&p.x<=JL3G.psu.x+JL3G.psu.w-10
      &&p.y>=JL3G.psu.y+44&&p.y<=JL3G.psu.y+112){toggleSwitch();e.preventDefault();return;}
    if((b.phase==="calA"||b.phase==="calB")
      &&p.x>=JL3G.beaker.x-10&&p.x<=JL3G.beaker.x+JL3G.beaker.w+10
      &&p.y>=JL3G.beaker.y-30&&p.y<=JL3G.beaker.y+JL3G.beaker.h+20){pour();e.preventDefault();return;}
    if(p.x>=84&&p.x<=300&&p.y>=120&&p.y<=400){stir();e.preventDefault();return;}
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const p=svgPt(e),KB=JL3G.knob;
    const a=Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI;
    let d=a-drag.last;
    if(d>180)d-=360;else if(d<-180)d+=360;
    drag.last=a;drag.acc+=d;
    const V=Math.max(6,Math.min(12,Math.round((drag.start+drag.acc*6/240)/3)*3));
    if(V!==smp().V&&b.phase==="elec"){smp().V=V;paintScene();paintState();}
  });
  const endDrag=e=>{
    if(drag&&e.pointerId===drag.id){drag=null;paintAll();}
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#jl3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleSwitch();}
    else if(e.key==="ArrowRight"||e.key==="ArrowUp"){e.preventDefault();setVoltage(Math.min(12,(smp().V||6)+3));}
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown"){e.preventDefault();setVoltage(Math.max(6,(smp().V||9)-3));}
  });
  q("#jl3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),st=jl3State(b,sm);
    if(b.phase==="calA"){
      typeRec([{title:"Cold water T1",unit:"°C",min:-10,max:100,_true:st.dispT,
        hint:T("اقرأ الترمومتر واكتب حرارة الماء البارد بنفسك؛ تتسجل كما كتبتها.","Read the thermometer and type the cold water temperature yourself; recorded as typed.")}],
      function(vals){
      b.cal={T1:vals[0],T2:null,Tm:null};
      b.phase="calB";
      hint.textContent=T("سجّلت الماء البارد كما كتبته: 100 g عند "+jl3Fmt1(vals[0])+" °C في المسعر. الآن اقرأ حرارة الماء الدافئ في الكأس وسجّلها ثم اسكبه.",
        "You recorded the cold water as typed: 100 g at "+jl3Fmt1(vals[0])+" °C in the calorimeter. Now read the warm water temperature in the beaker, record it, then pour.");
      paintAll();moveTo(b.calTrue.T2);
      });
      return;
    }
    if(b.phase==="calB"){
      if(b.cal&&b.cal.T2!=null){pour();return;}
      typeRec([{title:"Warm water T2",unit:"°C",min:-10,max:100,_true:b.calTrue.T2,
        hint:T("اقرأ ترمومتر الكأس واكتب حرارة الماء الدافئ بنفسك؛ تتسجل كما كتبتها.","Read the beaker thermometer and type the warm water temperature yourself; recorded as typed.")}],
      function(vals){
      b.cal.T2=vals[0];
      hint.textContent=T("سجّلت حرارة الماء الدافئ في الكأس كما كتبتها: "+jl3Fmt1(vals[0])+" °C. اسكبه الآن في المسعر بلمس الكأس أو من القائمة الجانبية، وقلّب وانتظر الاتزان.",
        "You recorded the warm water temperature in the beaker as typed: "+jl3Fmt1(vals[0])+" °C. Pour it into the calorimeter now by tapping the beaker or from the side menu, stir, and wait for equilibrium.");
      paintAll();
      });
      return;
    }
    if(b.phase==="calMix"){
      if(b.moving){hint.textContent=T("التسجيل مرفوض الآن: حرارة الخليط ما زالت تتحرك نحو اتزانها فلا قراءة واقفة تُختم. قلّب وانتظر استقرار الترمومتر ثم سجّل.","Recording is refused now: the mixture temperature is still moving toward its equilibrium, so there is no standing reading to stamp. Stir, wait for the thermometer to settle, then record.");return;}
      if(b.stirs<3){hint.textContent=T("التسجيل مرفوض الآن: الخليط لم يُقلَّب بما يكفي ("+b.stirs+" من 3) فحرارته غير متجانسة. قلّب بالمقلّب بيدك حتى ثلاث مرات ثم سجّل.","Recording is refused now: the mixture has not been stirred enough ("+b.stirs+" of 3), so its temperature is not uniform. Stir with the stirrer by hand up to three times, then record.");return;}
      typeRec([{title:"Mixture temperature Tm",unit:"°C",min:-10,max:100,_true:st.dispT,
        hint:T("اقرأ الترمومتر واكتب حرارة الخليط بنفسك؛ تتسجل كما كتبتها.","Read the thermometer and type the mixture temperature yourself; recorded as typed.")}],
      function(vals){
      if(!(vals[0]>b.cal.T1&&vals[0]<b.cal.T2)){hint.textContent=T("قراءة مستحيلة: حرارة الخليط التي كتبتها ليست بين الحرارتين الباردة والدافئة اللتين كتبتهما، فلا مكافئ مائي يخرج منها. اقرأ الترمومتر واكتب قيمته الحقيقية.","Impossible reading: the mixture temperature you typed is not between the cold and warm temperatures you typed, so no water equivalent comes from it. Read the thermometer and type its true value.");return;}
      b.cal.Tm=vals[0];
      b.W=Math.round(100*(b.cal.T2-b.cal.Tm)/(b.cal.Tm-b.cal.T1)-100);
      b.samples.forEach(s2=>{s2.W=b.W;});
      b.phase="elec";b.Tcur=sm.T0true;
      hint.textContent=T("سجّلت الخليط كما كتبته عند "+jl3Fmt1(b.cal.Tm)+" °C، ومن أرقامك المكافئ المائي W = "+b.W+" g. اختر جهد المرحلة الأولى بقرص الجهد واقرأ العدّادين وسجّل الإعداد.",
        "You recorded the mixture as typed at "+jl3Fmt1(b.cal.Tm)+" °C, and from your numbers the water equivalent is W = "+b.W+" g. Choose the stage one voltage with the voltage knob, read the two meters, and record the setup.");
      paintAll();
      });
      return;
    }
    if(b.phase==="elec"){
      if(sm.V==null){
        hint.textContent=T("التسجيل مرفوض الآن: لم تختر جهد المصدر بعد. أدر قرص الجهد بيدك إلى 6 أو 9 أو 12 V أو اختره من القائمة الجانبية، واقرأ الفولتميتر والأميتر ثم سجّل الإعداد.",
          "Recording is refused now: you have not chosen the supply voltage yet. Turn the voltage knob by hand to 6, 9 or 12 V or choose it in the side menu, read the voltmeter and ammeter, then record the setup.");
        return;
      }
      const other=b.samples[1-b.ix];
      if(other.V!=null&&other.V===sm.V){
        hint.textContent=T("التسجيل مرفوض الآن: جهد هذه المرحلة "+sm.V+" V يساوي جهد المرحلة الأخرى، والمطلوب مرحلتان بجهدين مختلفين حتى يختبر اتفاقهما قانون جول لا يكرره. اختر جهدًا مختلفًا ثم سجّل الإعداد.",
          "Recording is refused now: this stage's voltage of "+sm.V+" V equals the other stage's voltage, and two stages at different voltages are required so their agreement tests Joule's law rather than repeating it. Choose a different voltage, then record the setup.");
        return;
      }
      typeRec([
        {title:"Water mass",unit:"g",min:1,max:400,_true:sm.mwTrue,
         hint:T("اقرأ الميزان واكتب كتلة الماء بنفسك.","Read the balance and type the water mass yourself.")},
        {title:"Initial temperature T0",unit:"°C",min:-10,max:100,_true:st.dispT,
         hint:T("اقرأ الترمومتر واكتب الحرارة الابتدائية بنفسك.","Read the thermometer and type the initial temperature yourself.")},
        {title:"Voltage V",unit:"V",min:0,max:15,_true:sm.V,
         hint:T("اقرأ الفولتميتر واكتب الجهد بنفسك.","Read the voltmeter and type the voltage yourself.")},
        {title:"Current I",unit:"A",min:0,max:5,_true:Math.round(sm.V/LAB_JL3.R*10)/10,
         hint:T("اقرأ الأميتر واكتب التيار بنفسك؛ تتسجل كلها كما كتبتها.","Read the ammeter and type the current yourself; all recorded as typed.")}],
      function(vals){
      sm.setup={mw:vals[0],T0:vals[1],V:vals[2],I:vals[3]};
      b.phase="run";b.Tcur=sm.T0true;
      hint.textContent=T("سجّلت إعداد المرحلة "+(b.ix+1)+" كما كتبته: ماء "+vals[0]+" g عند "+jl3Fmt1(vals[1])+" °C وجهد "+vals[2]+" V وتيار "+jl3Fmt1(vals[3])+" A. شغّل مصدر القدرة وانتظر علامات 60 s وسجّل صفًا عند كل علامة.",
        "You recorded the stage "+(b.ix+1)+" setup as typed: water "+vals[0]+" g at "+jl3Fmt1(vals[1])+" °C, voltage "+vals[2]+" V and current "+jl3Fmt1(vals[3])+" A. Switch the power supply on, wait for the 60 s marks, and record a row at each mark.");
      paintAll();
      });
      return;
    }
    /* phase run */
    if(b.swOn){
      hint.textContent=T("التسجيل مرفوض الآن: السخّان يعمل والساعة تمرّ فلا علامة واقفة تُختم. انتظر علامة 60 s التالية حيث تتجمد الساعة والترمومتر ثم سجّل الصف.",
        "Recording is refused now: the heater is on and the watch is running, so there is no standing mark to stamp. Wait for the next 60 s mark, where the watch and thermometer freeze, then record the row.");
      return;
    }
    if(!sm.atMark){
      hint.textContent=T("التسجيل مرفوض الآن: الصفوف تُسجَّل عند علامات 60 s المعلنة فقط. شغّل مصدر القدرة من مفتاحه وانتظر العلامة التالية ثم سجّل.",
        "Recording is refused now: rows are recorded at the stated 60 s marks only. Switch the power supply on at its rocker, wait for the next mark, then record.");
      return;
    }
    if(sm.stirs<3){
      hint.textContent=T("التسجيل مرفوض الآن: الماء لم يُقلَّب بما يكفي عند هذه العلامة ("+sm.stirs+" من 3) فحرارته غير متجانسة حول السخّان. قلّب بالمقلّب بيدك حتى ثلاث مرات ثم سجّل الصف.",
        "Recording is refused now: the water has not been stirred enough at this mark ("+sm.stirs+" of 3), so its temperature is not uniform around the coil. Stir with the stirrer by hand up to three times, then record the row.");
      return;
    }
    typeRec([{title:"Temperature T",unit:"°C",min:-10,max:100,_true:st.dispT,
      hint:T("اقرأ الترمومتر عند العلامة واكتب الحرارة بنفسك؛ تتسجل كما كتبتها، والزمن من علامة ساعة الإيقاف.","Read the thermometer at the mark and type the temperature yourself; recorded as typed, with the time from the stopwatch mark.")}],
    function(vals){
    sm.rows.push({t:sm.heatT,T:vals[0],counted:true,cause:null});
    sm.atMark=false;sm.markK++;sm.stirs=0;
    const ex=jl3Extract(sm.rows,sm);
    hint.textContent=T("سجّلت صف علامة "+jl3WatchText(sm.heatT)+" للمرحلة "+(b.ix+1)+" كما كتبته: الحرارة "+jl3Fmt1(vals[0])+" °C وارتفاعها "+jl3Fmt1(vals[0]-sm.setup.T0)+" °C، وهو محسوب في الاستخراج. "+(ex.ok?"هذه المرحلة مكتملة.":"استأنف التسخين من مفتاح المصدر حتى العلامة التالية."),
      "You recorded the "+jl3WatchText(sm.heatT)+" mark row of stage "+(b.ix+1)+" as typed: temperature "+jl3Fmt1(vals[0])+" °C and rise "+jl3Fmt1(vals[0]-sm.setup.T0)+" °C, and it counts in the extraction. "+(ex.ok?"This stage is complete.":"Resume the heating at the supply rocker until the next mark."));
    paintAll();
    });
  };
  paintAll();
}
/* ---------- Exp 73 readings table, graph and extraction ---------- */
function paintJl3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#jl3TblPanel"),pD=stage.querySelector("#jl3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=jl3Smp(b);
  const ex=jl3Extract(smp.rows,smp),g=ex.gates;
  const ex1=jl3Extract(b.samples[0].rows,b.samples[0]);
  const ex2=jl3Extract(b.samples[1].rows,b.samples[1]);
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T("المرحلة "+AR(b.ix+1),"stage "+(b.ix+1))}</b>${b.W!=null?T(" · المكافئ المائي المقاس "," · measured water equivalent ")+`<b dir="ltr">W = ${b.W} g</b>`:T(" · المكافئ المائي لم يُقَس بعد"," · water equivalent not measured yet")}${smp.setup?T(" · الإعداد "," · setup ")+`<b dir="ltr">${smp.setup.mw} g · ${jl3Fmt1(smp.setup.T0)} °C · ${smp.setup.V} V</b>`:""}${T(" · مقاومة السخّان المعلنة "," · stated coil resistance ")}<b dir="ltr">R = 3 Ω</b></p>`;
  th+=`<table class="tt"><thead><tr><th>${T("الصف","Row")}</th><th>${T("الزمن t (s)","Time t (s)")}</th><th>${T("الحرارة T (°C)","Temperature T (°C)")}</th><th>${T("الارتفاع ΔT (K)","Rise ΔT (K)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.t}</td><td dir="ltr">${jl3Fmt1(r.T)}</td><td dir="ltr">${smp.setup?jl3Fmt1(r.T-smp.setup.T0):"·"}</td><td>${T("محسوب","Counted")}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-deljl3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="jl3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل صفوف هذه المرحلة والبدء من جديد","Clear all rows of this stage and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-deljl3]").forEach(bt=>bt.onclick=()=>{const di=+bt.dataset.deljl3,wasLast=di===smp.rows.length-1;smp.rows.splice(di,1);if(wasLast&&smp.markK>LAB_JL3.MAXR){smp.markK=LAB_JL3.MAXR;smp.heatT=LAB_JL3.INT*LAB_JL3.MAXR;smp.atMark=true;}if(session._jl3Paint)session._jl3Paint();});
  const clr=pT.querySelector("#jl3ClearSmp");
  if(clr)clr.onclick=()=>{
    smp.rows=[];smp.setup=null;smp.V=null;smp.heatT=0;smp.markK=1;smp.atMark=false;
    if(b.phase==="run")b.phase="elec";
    b.Tcur=smp.T0true;
    if(session._jl3Paint)session._jl3Paint();
  };
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T("المرحلة "+AR(b.ix+1),"stage "+(b.ix+1))}${T(" : ارتفاع الحرارة ضد الزمن، والمكافئ الميكانيكي من ميل الخط"," : the temperature rise against time, and the mechanical equivalent from the slope")}</h3>`;
  const fit=ex.ok?{slope:ex.slope,inter:0}:null;
  out+=labPlot12(ex.pts.map(p=>({x:p.t,y:p.dT})),{prefix:"jl3G",
    aria:T("رسم ارتفاع الحرارة ضد الزمن من صفوف علاماتك","Graph of the temperature rise against time from your mark rows"),
    xTitle:T("زمن التسخين t (s)","Heating time t (s)"),
    yTitle:T("ارتفاع الحرارة ΔT (K)","Temperature rise ΔT (K)"),
    xMin:0,yMin:0,xMax:620,yMax:70,fit:fit,
    xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  if(!(ex1.ok&&ex2.ok)){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد مرحلتين بجهدين مختلفين: ستة صفوف علامات على الأقل في كل مرحلة، وارتفاع كل منهما 10 °C على الأقل. صفوف هذه المرحلة المحسوبة الآن ","The extraction opens after two stages at different voltages: at least six mark rows in each stage, each with a rise of at least 10 °C. This stage's counted rows now are ")}${AR(g.counted)}${T(" وارتفاعها "," with a rise of ")}${jl3Fmt1(g.rise)} °C${T(". أكمل علامات 60 s والتقليب والتسجيل حتى يثبت ميل الخط، وبدّل المرحلة من قائمة العينات في الدوك.",". Complete the 60 s marks, stirring and recording so the slope of the line is pinned down, and switch stage from the dock sample popover.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  const stageRows=(e2,si)=>{
    let s="";
    e2.pts.forEach((p,pi)=>{
      s+=`<div class="lab-xrow"><span>${T("المرحلة ","Stage ")}${AR(si+1)}${T(" نقطة "," point ")}${AR(pi+1)}${T(": زمن "," : time ")}${p.t} s${T(" وارتفاع "," and rise ")}${jl3Fmt1(p.dT)} K</span><b dir="ltr">t·ΔT = ${jl3Fmt1(p.t*p.dT)}, t² = ${p.t*p.t}</b></div>`;
    });
    s+=`<div class="lab-xrow"><span>${T("ميل خط المرحلة ","The slope of the stage ")}${AR(si+1)}${T(" ومكافئها"," line and its equivalent")}</span><b dir="ltr">slope = Σ(t·ΔT)/Σt² = ${e2.slope.toFixed(5)} K/s, J = P/((m+W)·slope) = ${jl3Fmt2(e2.P)}/(${(si===0?b.samples[0]:b.samples[1]).setup.mw+b.W} × ${e2.slope.toFixed(5)}) = ${jl3Fmt3(e2.J)} J/cal</b></div>`;
    return s;
  };
  const Jmean=(ex1.J+ex2.J)/2;
  const err=Math.abs(Jmean-LAB_JL3.J)/LAB_JL3.J*100;
  const agree=Math.abs(ex1.J-ex2.J)/Jmean*100;
  const scoreErr=Math.max(err,ex1.err,ex2.err);
  const score=orbGradeB(scoreErr);
  out+=`<div class="lab-extract">
   ${stageRows(ex1,0)}
   ${stageRows(ex2,1)}
   <div class="lab-xrow"><span>${T("التعويض: متوسط مكافئي المرحلتين واتفاقهما","Substituting: the mean of the two stage equivalents and their agreement")}</span><b dir="ltr">J = (${jl3Fmt3(ex1.J)} + ${jl3Fmt3(ex2.J)})/2 = ${jl3Fmt3(Jmean)} J/cal, agreement ${agree.toFixed(2)}%</b></div>
   <div class="lab-xrow"><span>${T("القيمة المقبولة للمكافئ الميكانيكي للحرارة ونسبة خطأ متوسطك عنها","The accepted mechanical equivalent of heat and the percentage error of your mean against it")}</span><b dir="ltr">J accepted = 4.186 J/cal (error ${err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="jl3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#jl3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:73,rows:b.samples[0].rows.map(r=>[r.t,r.T]),
      cols:{t:["الزمن t (s)","Time t (s)"],T:["الحرارة T (°C)","Temperature T (°C)"]},
      meta:{W:b.W,V1:b.samples[0].setup.V,V2:b.samples[1].setup.V,
        slope1:+ex1.slope.toFixed(5),slope2:+ex2.slope.toFixed(5),Jmean:+Jmean.toFixed(3)},
      graph:{pts:ex1.pts.map(p=>[p.t,+p.dT.toFixed(1)])},
      result:{sym:"J",value:+Jmean.toFixed(3),unit:"J/cal",accepted:4.186,errPct:scoreErr}};}catch(e){}
    const explain=T(
      "قست المكافئ الميكانيكي للحرارة بقانون جول: عايرت المكافئ المائي للمسعر بخلط ماء بارد ودافئ فخرج W = "+b.W+" g من أرقامك، ثم سخّنت الماء كهربائيًا في مرحلتين بجهدين مختلفين "+b.samples[0].setup.V+" V و"+b.samples[1].setup.V+" V وسجّلت الترمومتر عند علامات 60 s بعد التقليب بيدك. رسمت ارتفاع الحرارة ضد الزمن في كل مرحلة فجاء ميلا الخطين "+ex1.slope.toFixed(5)+" و"+ex2.slope.toFixed(5)+" K/s، وعوّضت J = P/((m+W)·slope) فخرج مكافئا المرحلتين "+jl3Fmt3(ex1.J)+" و"+jl3Fmt3(ex2.J)+" J/cal ومتوسطهما "+jl3Fmt3(Jmean)+" ضد المقبول 4.186 بنسبة خطأ "+err.toFixed(2)+" بالمئة. الدرس: الطاقة الكهربائية تتحول إلى حرارة بمعدل ثابت، وميل خطك هو سعر السعرة الواحدة بالجول.",
      "You measured the mechanical equivalent of heat by Joule's law: you calibrated the calorimeter water equivalent by mixing cold and warm water and W = "+b.W+" g came out of your numbers, then heated water electrically in two stages at different voltages of "+b.samples[0].setup.V+" V and "+b.samples[1].setup.V+" V and recorded the thermometer at the 60 s marks after stirring by hand. You plotted the temperature rise against time in each stage and the two slopes came out "+ex1.slope.toFixed(5)+" and "+ex2.slope.toFixed(5)+" K/s, and substituting J = P/((m+W) slope) gave the stage equivalents "+jl3Fmt3(ex1.J)+" and "+jl3Fmt3(ex2.J)+" J/cal with a mean of "+jl3Fmt3(Jmean)+" against the accepted 4.186, an error of "+err.toFixed(2)+" percent. The lesson: electrical energy becomes heat at a fixed rate, and the slope of your line is the price of one calorie in joules.");
    completeExp(session.exp,score,explain);
    if(session._jl3Paint)session._jl3Paint();
  };
}
/* ---------- Exp 73 registration glue ---------- */
LAB_BENCH_BUILDERS[73]=buildJl3Bench;
window.ORB_LAB_73={meta:{id:73,engine:"1.0"},
  mount:function(session){return buildJl3Bench(session);},
  paintData:function(session){return paintJl3Data(session);},
  extract:jl3Extract,scene:jl3SceneInner,smp:jl3Smp,
  state:jl3StateOf,JL:LAB_JL3,genBench:jl3GenBench};
